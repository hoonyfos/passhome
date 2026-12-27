#!/usr/bin/env python3
"""
=====================================================================
패스홈(PASS HOME) 신규 분양 단지 입지가치 자동 최신화 스크립트
- 실행 시점: scripts/update_announcements.py 직후 (매일 자동 갱신 GitHub Actions)
- 동작 방식 (증분 갱신):
  1) live_data.js의 최신 분양·무순위 공고(announcements)와 좌표(coords) 로드
  2) 기존 infra_data.js의 sub_overlays와 대조해 '아직 분석되지 않은 신규 공고'만 선별
  3) 카카오 로컬 REST API(KAKAO_REST_API_KEY) + 내장 착공 교통호재 마스터로
     반경 500m 유의구역 / 1km 인프라(지하철·초·중·학원가·마트·백화점·병원·공원·단독유의)
     / 3km 착공 교통호재 / 근접 비교 아파트 3곳 / 수도권 3대 업무지구 시간 자동 산출
  4) DATA_GO_KR_API_KEY로 국토부 아파트 매매·전월세 실거래가(최근 3개월) 조회 시도
     (API 미신청·지연 시에도 에러 없이 안전 폴백)
  5) 기존 infra_data.js에 신규 결과를 병합 저장 (기존 수동·사전 조사 데이터 보존)
- 외부 패키지 설치(pip install) 불필요 — Python 3 표준 라이브러리만 사용!
=====================================================================
"""

import argparse
import json
import math
import os
import re
import sys
import threading
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timedelta, timezone

try:
    sys.stdout.reconfigure(line_buffering=True)
    sys.stderr.reconfigure(line_buffering=True)
except Exception:
    pass

KST = timezone(timedelta(hours=9))
NOW_KST = datetime.now(KST)
UPDATED_AT_STR = NOW_KST.strftime("%Y-%m-%d %H:%M")

LIVE_DATA_PATH = os.environ.get("PASSHOME_LIVE_PATH", "live_data.js")
INFRA_DATA_PATH = os.environ.get("PASSHOME_INFRA_PATH", "infra_data.js")
DATA_GO_KR_KEY = os.environ.get("DATA_GO_KR_API_KEY", "").strip()
KAKAO_REST_KEY = os.environ.get("KAKAO_REST_API_KEY", "").strip()
MAX_NEW_PER_RUN = int(os.environ.get("PASSHOME_INFRA_MAX_NEW", "60"))
INFRA_WORKERS = int(os.environ.get("PASSHOME_INFRA_WORKERS", "4"))

_lock = threading.Lock()
_kakao_fail_streak = 0
_kakao_disabled = False
_kakao_err_logged = False
_rtms_fail_count = 0
_rtms_disabled = False

# 수도권 3대 업무지구 기준 좌표
CBD_TARGETS = {
    "city_hall": ("시청역", 37.5657, 126.9769),
    "yeouido":   ("여의도역", 37.5216, 126.9242),
    "gangnam":   ("강남역", 37.4979, 127.0276),
}

SIDO_NORMALIZE = {
    "서울": "서울", "서울특별시": "서울",
    "경기": "경기", "경기도": "경기",
    "인천": "인천", "인천광역시": "인천",
    "부산": "부산", "부산광역시": "부산",
    "대구": "대구", "대구광역시": "대구",
    "대전": "대전", "대전광역시": "대전",
    "광주": "광주", "광주광역시": "광주",
    "울산": "울산", "울산광역시": "울산",
    "세종": "세종", "세종특별자치시": "세종",
    "충남": "충남", "충청남도": "충남",
    "충북": "충북", "충청북도": "충북",
    "경남": "경남", "경상남도": "경남",
    "경북": "경북", "경상북도": "경북",
    "강원": "강원", "강원특별자치도": "강원", "강원도": "강원",
    "전북": "전북", "전북특별자치도": "전북", "전라북도": "전북",
    "전남": "전남", "전라남도": "전남",
    "제주": "제주", "제주특별자치도": "제주",
}

# 전국 착공 확정·공사중 주요 교통호재 마스터 (3km 직선 반경 매칭용)
BUILT_IN_TRANSIT_PROJECTS = [
    {"line": "GTX-A", "station": "서울역", "sido": "서울", "status": "운영·연장중", "target_open": "삼성역 2028년", "note": "운정~동탄 광역급행", "lat": 37.5547, "lng": 126.9707},
    {"line": "GTX-A", "station": "삼성역(복합환승)", "sido": "서울", "status": "공사중", "target_open": "2028년 목표", "note": "강남 핵심 광역환승", "lat": 37.5089, "lng": 127.0631},
    {"line": "GTX-B", "station": "인천대입구역", "sido": "인천", "status": "착공확정", "target_open": "2030년 목표", "note": "송도~여의도~서울역~마석", "lat": 37.3860, "lng": 126.6395},
    {"line": "GTX-B", "station": "인천시청역", "sido": "인천", "status": "착공확정", "target_open": "2030년 목표", "note": "여의도·서울역 직결", "lat": 37.4574, "lng": 126.7022},
    {"line": "GTX-B", "station": "부평역", "sido": "인천", "status": "착공확정", "target_open": "2030년 목표", "note": "1호선·인천1호선 환승", "lat": 37.4895, "lng": 126.7245},
    {"line": "GTX-B", "station": "부천종합운동장역", "sido": "경기", "status": "착공확정", "target_open": "2030년 목표", "note": "7호선·서해선 환승", "lat": 37.5055, "lng": 126.7973},
    {"line": "GTX-B", "station": "신도림역", "sido": "서울", "status": "착공확정", "target_open": "2030년 목표", "note": "1·2호선 환승", "lat": 37.5089, "lng": 126.8912},
    {"line": "GTX-B", "station": "여의도역", "sido": "서울", "status": "착공확정", "target_open": "2030년 목표", "note": "5·9호선 금융업무지구", "lat": 37.5216, "lng": 126.9242},
    {"line": "GTX-B", "station": "청량리역", "sido": "서울", "status": "착공확정", "target_open": "2030년 목표", "note": "동북권 광역환승 허브", "lat": 37.5802, "lng": 127.0468},
    {"line": "GTX-B", "station": "별내역", "sido": "경기", "status": "착공확정", "target_open": "2030년 목표", "note": "8호선·경춘선 환승", "lat": 37.6418, "lng": 127.1268},
    {"line": "GTX-C", "station": "양재역", "sido": "서울", "status": "착공확정", "target_open": "2028년 이후", "note": "삼성·수원 광역급행", "lat": 37.4841, "lng": 127.0341},
    {"line": "GTX-C", "station": "과천정부청사역", "sido": "경기", "status": "착공확정", "target_open": "2028년 이후", "note": "4호선 환승·강남 직결", "lat": 37.4265, "lng": 126.9898},
    {"line": "GTX-C", "station": "인덕원역", "sido": "경기", "status": "착공확정", "target_open": "2028년 이후", "note": "4호선·월판선·인동선 환승", "lat": 37.3977, "lng": 126.9767},
    {"line": "GTX-C", "station": "수원역", "sido": "경기", "status": "착공확정", "target_open": "2028년 이후", "note": "강남 20분대 직결", "lat": 37.2659, "lng": 126.9999},
    {"line": "GTX-C", "station": "창동역", "sido": "서울", "status": "착공확정", "target_open": "2028년 이후", "note": "동북권 삼성역 직결", "lat": 37.6532, "lng": 127.0477},
    {"line": "GTX-C", "station": "광운대역", "sido": "서울", "status": "착공확정", "target_open": "2028년 이후", "note": "역세권 개발·강남 직결", "lat": 37.6236, "lng": 127.0618},
    {"line": "GTX-C", "station": "의정부역", "sido": "경기", "status": "착공확정", "target_open": "2028년 이후", "note": "경기북부 강남 직결", "lat": 37.7384, "lng": 127.0460},
    {"line": "인덕원동탄선", "station": "호계사거리역(가칭)", "sido": "경기", "status": "공사중", "target_open": "2029년 목표", "note": "안양~의왕~수원~동탄", "lat": 37.3728, "lng": 126.9558},
    {"line": "인덕원동탄선", "station": "영통역", "sido": "경기", "status": "공사중", "target_open": "2029년 목표", "note": "수인분당선 환승", "lat": 37.2516, "lng": 127.0714},
    {"line": "월곶판교선", "station": "판교역", "sido": "경기", "status": "공사중", "target_open": "2028년 목표", "note": "시흥~광명~안양~판교 직결", "lat": 37.3948, "lng": 127.1112},
    {"line": "월곶판교선", "station": "광명역", "sido": "경기", "status": "공사중", "target_open": "2028년 목표", "note": "KTX·신안산선 환승", "lat": 37.4163, "lng": 126.8848},
    {"line": "신안산선", "station": "여의도~안산·시흥 구간", "sido": "경기", "status": "공사중", "target_open": "2026~2027년 목표", "note": "서남권 여의도 직결", "lat": 37.3175, "lng": 126.8385},
    {"line": "동북선 경전철", "station": "왕십리~상계 구간", "sido": "서울", "status": "공사중", "target_open": "2027년 목표", "note": "강북 동북권~왕십리 직결", "lat": 37.6185, "lng": 127.0410},
    {"line": "수원발 KTX", "station": "평택지제역", "sido": "경기", "status": "공사중", "target_open": "2026~2028년 단계", "note": "SRT·1호선·KTX 복합환승", "lat": 37.0188, "lng": 127.0702},
    {"line": "1호선 신설역", "station": "부성역(가칭)", "sido": "충남", "status": "착공확정", "target_open": "2029년 목표", "note": "천안 북부·부성지구 신설역", "lat": 36.8548, "lng": 127.1455},
    {"line": "대전도시철도 2호선(트램)", "station": "도안·가수원 정거장", "sido": "대전", "status": "공사중", "target_open": "2028년 목표", "note": "대전 순환 수소트램", "lat": 36.3105, "lng": 127.3512},
    {"line": "대전도시철도 2호선(트램)", "station": "정부청사·둔산 정거장", "sido": "대전", "status": "공사중", "target_open": "2028년 목표", "note": "대전 순환 수소트램", "lat": 36.3578, "lng": 127.3815},
    {"line": "광주도시철도 2호선", "station": "첨단2·양산역", "sido": "광주", "status": "공사중", "target_open": "2029년 목표", "note": "광주 순환선 2단계", "lat": 35.2138, "lng": 126.8685},
    {"line": "광주도시철도 2호선", "station": "상무역(환승)", "sido": "광주", "status": "공사중", "target_open": "2026~2027년 1단계", "note": "광주 순환선 1단계", "lat": 35.1531, "lng": 126.8492},
    {"line": "만덕~센텀 도시고속화도로", "station": "센텀IC", "sido": "부산", "status": "공사중", "target_open": "2026년 개통목표", "note": "대심도 지하도로", "lat": 35.1785, "lng": 129.1252},
    {"line": "부전~마산 복선전철", "station": "부전역(환승)", "sido": "부산", "status": "공사중", "target_open": "개통준비중", "note": "부산~김해~창원 광역철도", "lat": 35.1645, "lng": 129.0601},
    {"line": "부산도시철도 사상~하단선", "station": "하단역(환승)", "sido": "부산", "status": "공사중", "target_open": "2026~2027년 목표", "note": "서부산 환승축", "lat": 35.1062, "lng": 128.9668},
    {"line": "동서고속화철도(춘천~속초)", "station": "춘천역(연계)", "sido": "강원", "status": "공사중", "target_open": "2027년 말 목표", "note": "용산~춘천~속초 KTX 직결", "lat": 37.8848, "lng": 127.7172},
    {"line": "대구도시철도 4호선(엑스코선)", "station": "수성구민운동장역(환승)", "sido": "대구", "status": "추진확정", "target_open": "2030년 목표", "note": "수성구~동대구~엑스코", "lat": 35.8452, "lng": 128.6288},
]

# 주요 시군구 법정동 앞 5자리 코드 (국토부 실거래가 API 조회용)
LAWD_CODE_MAP = {
    ("서울", "강남구"): "11680", ("서울", "서초구"): "11650", ("서울", "송파구"): "11710",
    ("서울", "강동구"): "11740", ("서울", "마포구"): "11440", ("서울", "용산구"): "11170",
    ("서울", "성동구"): "11200", ("서울", "광진구"): "11215", ("서울", "동대문구"): "11230",
    ("서울", "중랑구"): "11260", ("서울", "성북구"): "11290", ("서울", "강북구"): "11305",
    ("서울", "도봉구"): "11320", ("서울", "노원구"): "11350", ("서울", "은평구"): "11380",
    ("서울", "서대문구"): "11410", ("서울", "양천구"): "11470", ("서울", "강서구"): "11500",
    ("서울", "구로구"): "11530", ("서울", "금천구"): "11545", ("서울", "영등포구"): "11560",
    ("서울", "동작구"): "11590", ("서울", "관악구"): "11620", ("서울", "종로구"): "11110",
    ("서울", "중구"): "11140",
    ("경기", "수원시 영통구"): "41117", ("경기", "수원시 장안구"): "41111",
    ("경기", "수원시 권선구"): "41113", ("경기", "수원시 팔달구"): "41115",
    ("경기", "성남시 분당구"): "41135", ("경기", "성남시 수정구"): "41131", ("경기", "성남시 중원구"): "41133",
    ("경기", "안양시 동안구"): "41173", ("경기", "안양시 만안구"): "41171",
    ("경기", "용인시 수지구"): "41465", ("경기", "용인시 기흥구"): "41463", ("경기", "용인시 처인구"): "41461",
    ("경기", "고양시 덕양구"): "41281", ("경기", "고양시 일산동구"): "41285", ("경기", "고양시 일산서구"): "41287",
    ("경기", "부천시"): "41190", ("경기", "광명시"): "41210", ("경기", "평택시"): "41220",
    ("경기", "과천시"): "41290", ("경기", "구리시"): "41310", ("경기", "남양주시"): "41360",
    ("경기", "오산시"): "41370", ("경기", "시흥시"): "41390", ("경기", "군포시"): "41410",
    ("경기", "의왕시"): "41430", ("경기", "하남시"): "41450", ("경기", "파주시"): "41480",
    ("경기", "이천시"): "41500", ("경기", "김포시"): "41570", ("경기", "화성시"): "41590",
    ("경기", "광주시"): "41610", ("경기", "양주시"): "41630", ("경기", "의정부시"): "41150",
    ("인천", "연수구"): "28185", ("인천", "남동구"): "28200", ("인천", "부평구"): "28237",
    ("인천", "계양구"): "28245", ("인천", "서구"): "28260", ("인천", "미추홀구"): "28177", ("인천", "중구"): "28110",
    ("부산", "해운대구"): "26350", ("부산", "수영구"): "26500", ("부산", "동래구"): "26260",
    ("부산", "부산진구"): "26230", ("부산", "연제구"): "26470", ("부산", "남구"): "26290",
    ("부산", "서구"): "26140", ("부산", "사하구"): "26380", ("부산", "강서구"): "26440", ("부산", "북구"): "26320",
    ("대구", "수성구"): "27260", ("대구", "달서구"): "27290", ("대구", "중구"): "27110", ("대구", "동구"): "27140",
    ("대전", "서구"): "30170", ("대전", "유성구"): "30200", ("대전", "중구"): "30140",
    ("광주", "남구"): "29155", ("광주", "서구"): "29140", ("광주", "북구"): "29170", ("광주", "광산구"): "29200",
    ("울산", "남구"): "31140", ("울산", "중구"): "31110", ("울산", "북구"): "31200", ("울산", "울주군"): "31710",
    ("세종", "세종시"): "36110",
    ("충남", "천안시 서북구"): "44133", ("충남", "천안시 동남구"): "44131", ("충남", "아산시"): "44200",
    ("충북", "청주시 흥덕구"): "43113", ("충북", "청주시 서원구"): "43112", ("충북", "청주시 청원구"): "43114", ("충북", "청주시 상당구"): "43111",
    ("경남", "창원시 성산구"): "48123", ("경남", "창원시 의창구"): "48121", ("경남", "양산시"): "48330",
    ("경북", "구미시"): "47190", ("경북", "포항시 북구"): "47113", ("경북", "포항시 남구"): "47111",
    ("강원", "춘천시"): "51110", ("강원", "원주시"): "51130",
}

DEFAULT_CRITERIA = {
    "target_full_sido": ["서울", "경기", "인천", "부산", "대구", "대전", "광주", "울산"],
    "target_major_cities": {"충남": ["천안"], "경남": ["창원"], "충북": ["청주"]},
    "infra_radius_km": 1.0,
    "caution_zone_radius_km": 0.5,
    "transit_radius_km": 3.0,
    "academy_large_min": 100,
    "academy_small_min": 40,
    "min_households_filter": {
        "서울": 100, "경기": 200, "인천": 200, "부산": 300, "대구": 300,
        "대전": 300, "광주": 300, "울산": 300, "충남": 300, "충북": 300, "경남": 300,
    },
    "metro_core_districts": {
        "부산": ["해운대구", "수영구", "동래구"],
        "대구": ["수성구"],
        "대전": ["서구", "유성구"],
        "광주": ["남구"],
        "울산": ["남구"],
    },
    "major_city_core_areas": {
        "천안시": ["불당동", "불당1동", "불당2동"],
        "창원시": ["성산구"],
        "청주시": ["복대동", "가경동", "산남동", "분평동", "개신동", "율량동"],
    },
    "nearby_apt_count": 3,
    "price_trend_months": 18,
    "route_provider": "kakao_local_auto",
}



# 행정구(자치구·일반구) 및 시/군 종사자수 참고 테이블 (통계청 전국사업체조사 기반, 단위: 명)
# - 행정구가 있는 대도시(수원·성남·안양·안산·고양·용인·부천·화성·청주·천안·전주·포항·창원)는 구 단위 우선 조회
DISTRICT_WORKERS_MAP = {
    # 서울 (25개 자치구)
    ("서울", "강남구"): 805000, ("서울", "서초구"): 490000, ("서울", "영등포구"): 435000,
    ("서울", "송파구"): 400000, ("서울", "중구"): 388000, ("서울", "강서구"): 292000,
    ("서울", "마포구"): 280000, ("서울", "종로구"): 275000, ("서울", "금천구"): 255000,
    ("서울", "구로구"): 242000, ("서울", "성동구"): 205000, ("서울", "강동구"): 165000,
    ("서울", "용산구"): 155000, ("서울", "동대문구"): 145000, ("서울", "양천구"): 135000,
    ("서울", "광진구"): 130000, ("서울", "노원구"): 130000, ("서울", "관악구"): 128000,
    ("서울", "성북구"): 125000, ("서울", "서대문구"): 120000, ("서울", "동작구"): 112000,
    ("서울", "중랑구"): 112000, ("서울", "은평구"): 110000, ("서울", "강북구"): 82000,
    ("서울", "도봉구"): 78000,
    # 경기 대도시 행정구(일반구) 우선
    ("경기", "성남시 분당구"): 315000, ("경기", "성남시 중원구"): 128000, ("경기", "성남시 수정구"): 102000,
    ("경기", "수원시 영통구"): 188000, ("경기", "수원시 권선구"): 138000, ("경기", "수원시 팔달구"): 105000, ("경기", "수원시 장안구"): 92000,
    ("경기", "용인시 기흥구"): 178000, ("경기", "용인시 처인구"): 165000, ("경기", "용인시 수지구"): 92000,
    ("경기", "안산시 단원구"): 242000, ("경기", "안산시 상록구"): 115000,
    ("경기", "고양시 덕양구"): 158000, ("경기", "고양시 일산동구"): 135000, ("경기", "고양시 일산서구"): 78000,
    ("경기", "안양시 동안구"): 155000, ("경기", "안양시 만안구"): 102000,
    ("경기", "부천시 원미구"): 175000, ("경기", "부천시 오정구"): 78000, ("경기", "부천시 소사구"): 72000,
    ("경기", "화성시 동탄구"): 225000, ("경기", "화성시 만세구"): 155000, ("경기", "화성시 효행구"): 95000, ("경기", "화성시 병점구"): 75000,
    # 경기 일반 시·군 및 구 미표기 폴백
    ("경기", "성남시"): 545000, ("경기", "화성시"): 545000, ("경기", "수원시"): 515000,
    ("경기", "용인시"): 430000, ("경기", "고양시"): 370000, ("경기", "안산시"): 355000,
    ("경기", "평택시"): 345000, ("경기", "부천시"): 320000, ("경기", "시흥시"): 265000,
    ("경기", "안양시"): 255000, ("경기", "남양주시"): 225000, ("경기", "김포시"): 225000,
    ("경기", "파주시"): 215000, ("경기", "광주시"): 175000, ("경기", "하남시"): 145000,
    ("경기", "의정부시"): 145000, ("경기", "이천시"): 142000, ("경기", "광명시"): 125000,
    ("경기", "군포시"): 118000, ("경기", "안성시"): 115000, ("경기", "양주시"): 112000,
    ("경기", "오산시"): 105000, ("경기", "포천시"): 88000, ("경기", "구리시"): 75000,
    ("경기", "의왕시"): 65000, ("경기", "과천시"): 58000, ("경기", "여주시"): 52000,
    # 인천 (자치구·군)
    ("인천", "서구"): 255000, ("인천", "남동구"): 250000, ("인천", "연수구"): 215000,
    ("인천", "부평구"): 180000, ("인천", "미추홀구"): 140000, ("인천", "중구"): 135000,
    ("인천", "계양구"): 105000, ("인천", "동구"): 42000, ("인천", "강화군"): 26000,
    # 부산 (자치구·군)
    ("부산", "해운대구"): 185000, ("부산", "부산진구"): 182000, ("부산", "강서구"): 172000,
    ("부산", "사상구"): 148000, ("부산", "사하구"): 130000, ("부산", "동래구"): 112000,
    ("부산", "남구"): 110000, ("부산", "연제구"): 108000, ("부산", "금정구"): 95000,
    ("부산", "중구"): 92000, ("부산", "동구"): 90000, ("부산", "기장군"): 82000,
    ("부산", "수영구"): 78000, ("부산", "북구"): 78000, ("부산", "서구"): 58000, ("부산", "영도구"): 48000,
    # 대구 (자치구·군)
    ("대구", "달서구"): 235000, ("대구", "수성구"): 175000, ("대구", "북구"): 175000,
    ("대구", "동구"): 145000, ("대구", "중구"): 135000, ("대구", "달성군"): 130000,
    ("대구", "서구"): 82000, ("대구", "남구"): 62000,
    # 대전 (자치구)
    ("대전", "서구"): 225000, ("대전", "유성구"): 215000, ("대전", "중구"): 108000,
    ("대전", "대덕구"): 105000, ("대전", "동구"): 92000,
    # 광주 (자치구)
    ("광주", "광산구"): 215000, ("광주", "북구"): 172000, ("광주", "서구"): 168000,
    ("광주", "남구"): 82000, ("광주", "동구"): 72000,
    # 울산 (자치구·군)
    ("울산", "남구"): 175000, ("울산", "울주군"): 128000, ("울산", "북구"): 118000,
    ("울산", "동구"): 85000, ("울산", "중구"): 72000,
    # 세종
    ("세종", "세종시"): 155000,
    # 지방 대도시 행정구(일반구) 우선
    ("충남", "천안시 서북구"): 235000, ("충남", "천안시 동남구"): 115000,
    ("충북", "청주시 흥덕구"): 185000, ("충북", "청주시 청원구"): 92000, ("충북", "청주시 상당구"): 82000, ("충북", "청주시 서원구"): 78000,
    ("경남", "창원시 성산구"): 165000, ("경남", "창원시 의창구"): 118000, ("경남", "창원시 마산합포구"): 75000, ("경남", "창원시 마산회원구"): 72000, ("경남", "창원시 진해구"): 68000,
    ("경북", "포항시 남구"): 122000, ("경북", "포항시 북구"): 115000,
    ("전북", "전주시 완산구"): 152000, ("전북", "전주시 덕진구"): 135000,
    # 지방 시·군 및 구 미표기 폴백
    ("충남", "천안시"): 345000, ("충남", "아산시"): 215000, ("충남", "당진시"): 95000, ("충남", "서산시"): 92000,
    ("충북", "청주시"): 425000, ("충북", "충주시"): 105000, ("충북", "음성군"): 78000, ("충북", "진천군"): 72000,
    ("경남", "창원시"): 485000, ("경남", "김해시"): 245000, ("경남", "양산시"): 162000, ("경남", "진주시"): 155000, ("경남", "거제시"): 112000,
    ("경북", "포항시"): 235000, ("경북", "구미시"): 225000, ("경북", "경주시"): 128000, ("경북", "경산시"): 122000, ("경북", "안동시"): 72000,
    ("전북", "전주시"): 285000, ("전북", "익산시"): 125000, ("전북", "군산시"): 118000, ("전북", "완주군"): 68000,
    ("전남", "여수시"): 138000, ("전남", "순천시"): 122000, ("전남", "목포시"): 95000, ("전남", "광양시"): 85000, ("전남", "나주시"): 68000,
    ("강원", "원주시"): 168000, ("강원", "춘천시"): 138000, ("강원", "강릉시"): 102000, ("강원", "속초시"): 42000,
    ("제주", "제주시"): 245000, ("제주", "서귀포시"): 88000,
}

# 전국 지방 주요 산업단지 마스터 좌표 (지방 교통 등급: 최인접 산업단지까지 자차 소요시간 기준)
REGIONAL_INDUSTRIAL_COMPLEXES = [
    # 부산
    ("부산", "명지·녹산국가산단", 35.0955, 128.8850),
    ("부산", "신평장림일반산단", 35.0868, 128.9722),
    ("부산", "센텀일반산단", 35.1745, 129.1288),
    ("부산", "정관일반산단", 35.3315, 129.1665),
    ("부산", "화전일반산단", 35.1095, 128.8675),
    ("부산", "사상공업지역", 35.1528, 128.9830),
    # 대구
    ("대구", "성서일반산단", 35.8520, 128.4985),
    ("대구", "대구제3산단", 35.8932, 128.5670),
    ("대구", "이시아폴리스산단", 35.9205, 128.6365),
    ("대구", "대구국가산단", 35.6470, 128.4215),
    ("대구", "대구테크노폴리스", 35.6915, 128.4585),
    ("대구", "달성1차일반산단", 35.7525, 128.4425),
    # 대전
    ("대전", "대덕연구개발특구", 36.3865, 127.3675),
    ("대전", "대덕산업단지", 36.4455, 127.4025),
    ("대전", "대전일반산단", 36.3695, 127.4165),
    ("대전", "국제과학비즈니스벨트", 36.4495, 127.3810),
    # 광주
    ("광주", "하남일반산단", 35.1975, 126.8125),
    ("광주", "광주첨단국가산단", 35.2225, 126.8475),
    ("광주", "평동일반산단", 35.1255, 126.7745),
    ("광주", "본촌일반산단", 35.2115, 126.8905),
    ("광주", "빛그린국가산단", 35.1345, 126.6975),
    # 울산
    ("울산", "울산미포국가산단", 35.5340, 129.3890),
    ("울산", "온산국가산단", 35.4325, 129.3420),
    ("울산", "매곡일반산단", 35.6365, 129.3665),
    ("울산", "길천일반산단", 35.5450, 129.1045),
    ("울산", "울산테크노산단", 35.5150, 129.3025),
    # 세종
    ("세종", "명학일반산단", 36.5355, 127.3505),
    ("세종", "세종스마트국가산단", 36.5780, 127.2950),
    ("세종", "전의일반산단", 36.6875, 127.2065),
    ("세종", "부강일반산단", 36.5265, 127.3680),
    # 충남
    ("충남", "천안제3일반산단", 36.8465, 127.1105),
    ("충남", "천안제2일반산단", 36.8350, 127.1180),
    ("충남", "천안제4일반산단", 36.8755, 127.1295),
    ("충남", "아산탕정디스플레이산단", 36.8050, 127.0580),
    ("충남", "아산테크노밸리", 36.9125, 127.0410),
    ("충남", "서산대산산단", 36.9950, 126.4150),
    ("충남", "당진석문국가산단", 37.0195, 126.5595),
    ("충남", "당진송산2일반산단", 36.9685, 126.6975),
    # 충북
    ("충북", "청주일반산단", 36.6435, 127.4340),
    ("충북", "오창과학산단", 36.7160, 127.4325),
    ("충북", "오송생명과학산단", 36.6335, 127.3285),
    ("충북", "충주첨단산단", 36.9765, 127.8135),
    ("충북", "음성맹동·혁신산단", 36.9165, 127.5475),
    # 경남
    ("경남", "창원국가산단", 35.2115, 128.6850),
    ("경남", "마산자유무역지역", 35.2185, 128.5975),
    ("경남", "김해골든루트산단", 35.2225, 128.8315),
    ("경남", "양산일반산단", 35.3310, 129.0265),
    ("경남", "진주상평일반산단", 35.1765, 128.1115),
    ("경남", "거제옥포·죽도국가산단", 34.8825, 128.6980),
    # 경북
    ("경북", "구미국가산단", 36.1025, 128.3820),
    ("경북", "포항철강국가산단", 36.0110, 129.3830),
    ("경북", "포항블루밸리국가산단", 35.9480, 129.4765),
    ("경북", "경산일반산단", 35.8620, 128.8075),
    ("경북", "경주외동일반산단", 35.7185, 129.3270),
    ("경북", "경북바이오산단", 36.6095, 128.6345),
    # 전북
    ("전북", "전주제1·2일반산단", 35.8535, 127.0995),
    ("전북", "완주테크노밸리산단", 35.9515, 127.1520),
    ("전북", "군산국가산단", 35.9615, 126.6215),
    ("전북", "익산국가산단", 35.9595, 126.9825),
    # 전남
    ("전남", "여수국가산단", 34.8325, 127.6740),
    ("전남", "광양국가산단", 34.9180, 127.7370),
    ("전남", "율촌제1일반산단", 34.8725, 127.6030),
    ("전남", "순천해룡일반산단", 34.9185, 127.5475),
    ("전남", "대불국가산단", 34.7655, 126.4415),
    # 강원
    ("강원", "춘천후평일반산단", 37.8825, 127.7525),
    ("강원", "춘천퇴계농공단지", 37.8525, 127.7325),
    ("강원", "원주문막·기업도시산단", 37.3455, 127.8355),
    ("강원", "원주우산일반산단", 37.3675, 127.9345),
    ("강원", "강릉과학일반산단", 37.8015, 128.8675),
    # 제주
    ("제주", "제주첨단과학기술단지", 33.4505, 126.5705),
]

ELEM_CLASS_SIZE_BY_SIDO = {
    "서울": 21.8, "경기": 23.4, "인천": 22.3, "부산": 21.7, "대구": 22.2,
    "대전": 21.5, "광주": 21.1, "울산": 22.0, "세종": 22.8, "충남": 20.6,
    "충북": 20.8, "경남": 21.4, "경북": 19.6, "전북": 18.8, "전남": 18.2,
    "강원": 18.5, "제주": 22.4,
}
ELEM_CLASS_SIZE_BY_DISTRICT = {
    ("서울", "강남구"): 25.1, ("서울", "서초구"): 25.4, ("서울", "송파구"): 24.3,
    ("서울", "양천구"): 24.0, ("서울", "강동구"): 23.6, ("서울", "마포구"): 22.4,
    ("경기", "화성시"): 25.6, ("경기", "평택시"): 24.4, ("경기", "성남시"): 23.5,
    ("경기", "수원시"): 23.8, ("경기", "용인시"): 24.2, ("경기", "하남시"): 25.2,
    ("경기", "과천시"): 24.5, ("경기", "시흥시"): 24.0, ("경기", "김포시"): 24.6,
    ("인천", "연수구"): 25.4, ("인천", "서구"): 24.8,
    ("부산", "해운대구"): 23.8, ("부산", "강서구"): 24.7, ("부산", "수영구"): 22.4,
    ("대구", "수성구"): 24.1, ("대전", "유성구"): 23.6, ("대전", "서구"): 22.5,
    ("울산", "남구"): 22.8, ("울산", "북구"): 23.5,
    ("충남", "천안시"): 23.2, ("충북", "청주시"): 22.4, ("경남", "창원시"): 22.1,
}


def lookup_district_workers(sido: str, sigungu: str) -> tuple[int, str]:
    """분양 아파트의 행정구(자치구·일반구) 우선 종사자수 조회 -> (종사자수, 표시 구/시명)."""
    norm_sg = re.sub(r"([가-힣]+)특례시", r"\1시", str(sigungu or "").strip())
    norm_sg = re.sub(r"\s+", " ", norm_sg)
    if norm_sg and (sido, norm_sg) in DISTRICT_WORKERS_MAP:
        parts = norm_sg.split()
        label = parts[-1] if len(parts) >= 2 else norm_sg
        return DISTRICT_WORKERS_MAP[(sido, norm_sg)], label
    sg_base = norm_sg.split()[0] if norm_sg else ""
    if sg_base and (sido, sg_base) in DISTRICT_WORKERS_MAP:
        return DISTRICT_WORKERS_MAP[(sido, sg_base)], sg_base
    default_cnt = 120000 if sido in ("서울", "경기", "인천") else 95000
    return default_cnt, (norm_sg.split()[-1] if norm_sg else sido)


def estimate_regional_industrial_drive(sido: str, lat: float, lng: float) -> dict | None:
    """지방 분양 단지: 가장 가까운 산업단지까지 자차 소요시간 산출 (카카오 실시간 검색 + 전국 산단 마스터)."""
    if sido in ("서울", "경기", "인천"):
        return None

    best_catalog = None
    for _sido, label, tlat, tlng in REGIONAL_INDUSTRIAL_COMPLEXES:
        km = round(haversine_m(lat, lng, tlat, tlng) / 1000.0, 1)
        drive_min = max(4, round(km * 2.1 + 3))
        if best_catalog is None or km < best_catalog["straight_km"]:
            best_catalog = {
                "label": label,
                "drive_min": drive_min,
                "straight_km": km,
                "lat": tlat,
                "lng": tlng,
                "source": "catalog_industrial",
            }

    best_kakao = None
    if KAKAO_REST_KEY and not _kakao_disabled:
        docs, _ = kakao_keyword_search("산업단지", lat, lng, 20000, max_pages=1)
        bad_words = ("관리공단", "관리사무소", "식당", "카페", "편의점", "주유소", "아파트", "원룸", "부동산", "은행", "약국", "병원", "교회", "어린이집", "주차장", "버스", "정류장")
        good_suffix = ("산업단지", "산단", "공단", "농공단지", "테크노밸리", "테크노파크", "자유무역지역", "과학단지", "연구단지", "벤처밸리")
        for d in docs:
            pname = str(d.get("place_name") or "").strip()
            cat = str(d.get("category_name") or "")
            if not pname or any(b in pname for b in bad_words):
                continue
            if not (any(pname.endswith(g) or g in pname for g in good_suffix) or "산업단지" in cat or "공단" in cat):
                continue
            dlat, dlng = float(d["y"]), float(d["x"])
            km = round(haversine_m(lat, lng, dlat, dlng) / 1000.0, 1)
            drive_min = max(4, round(km * 2.1 + 3))
            best_kakao = {
                "label": pname,
                "drive_min": drive_min,
                "straight_km": km,
                "lat": round(dlat, 6),
                "lng": round(dlng, 6),
                "source": "kakao_industrial",
            }
            break

    if best_kakao and (best_catalog is None or best_kakao["straight_km"] <= best_catalog["straight_km"] + 1.5):
        return best_kakao
    return best_catalog


def estimate_elem_class_size(sido: str, sigungu: str) -> tuple[float, str]:
    norm_sg = re.sub(r"([가-힣]+)특례시", r"\1시", str(sigungu or "").strip())
    sg_base = norm_sg.split()[0] if norm_sg else ""
    if (sido, norm_sg) in ELEM_CLASS_SIZE_BY_DISTRICT:
        return ELEM_CLASS_SIZE_BY_DISTRICT[(sido, norm_sg)], "district_avg"
    if (sido, sg_base) in ELEM_CLASS_SIZE_BY_DISTRICT:
        return ELEM_CLASS_SIZE_BY_DISTRICT[(sido, sg_base)], "district_avg"
    return ELEM_CLASS_SIZE_BY_SIDO.get(sido, 21.0), "sido_avg"


def compute_location_grades(sido: str, sigungu: str, cbd_commute: dict | None, reg_ind: dict | None, r1: dict) -> dict:
    """입지가치 4대 핵심 등급(직장·교통·학군·환경) A(최상)~D(최하) 산출 (수도권/지방 별도 기준)."""
    is_capital = sido in ("서울", "경기", "인천")

    # 1) 직장 (해당 아파트 행정구 종사자수 기준)
    workers, admin_label = lookup_district_workers(sido, sigungu)
    work_g = "A" if workers >= 300000 else ("B" if workers >= 200000 else ("C" if workers >= 100000 else "D"))
    work_note = f"{admin_label} 약 {round(workers / 10000)}만명" if admin_label else f"약 {round(workers / 10000)}만명"

    # 2) 교통
    #    - 서울·수도권: A=강남 30분↓ / B=강남 1시간↓ 또는(OR) 부도심 30분↓ / C=부도심 1시간↓ / D=초과
    #    - 지방: 최인접 산업단지 자차 A=15분↓ / B=30분↓ / C=40분↓ / D=40분 초과
    if is_capital and cbd_commute:
        gn = cbd_commute.get("gangnam", {}).get("minutes", 99)
        sub_min = min(
            cbd_commute.get("yeouido", {}).get("minutes", 99),
            cbd_commute.get("city_hall", {}).get("minutes", 99),
        )
        if gn <= 30:
            transit_g = "A"
        elif gn <= 60 or sub_min <= 30:
            transit_g = "B"
        elif sub_min <= 60:
            transit_g = "C"
        else:
            transit_g = "D"
        transit_note = f"강남 약 {gn}분 · 부도심 약 {sub_min}분"
    elif reg_ind:
        dm = reg_ind.get("drive_min", 60)
        transit_g = "A" if dm <= 15 else ("B" if dm <= 30 else ("C" if dm <= 40 else "D"))
        transit_note = f"{reg_ind.get('label', '인근 산단')} 자차 약 {dm}분"
    else:
        transit_g = "C"
        transit_note = "인근 산단 접근성 참고"

    # 3) 학군 (반경 1km 이내 중학교 학업성취도)
    mids = [m for m in (r1.get("middle") or []) if m.get("achievement_avg") is not None]
    if not mids:
        school_g = "-"
        school_note = "1km 내 성취도 공시 중학교 미확인"
    elif is_capital:
        c95 = sum(1 for m in mids if float(m["achievement_avg"]) >= 95.0)
        c90 = sum(1 for m in mids if float(m["achievement_avg"]) >= 90.0)
        c85 = sum(1 for m in mids if float(m["achievement_avg"]) >= 85.0)
        school_g = "A" if c95 >= 3 else ("B" if c90 >= 3 else ("C" if c85 >= 3 else "D"))
        school_note = f"1km 중학교 {len(mids)}곳 (85%↑ {c85}곳)"
    else:
        best_ach = max(float(m["achievement_avg"]) for m in mids)
        school_g = "A" if best_ach >= 95.0 else ("B" if best_ach >= 90.0 else ("C" if best_ach >= 85.0 else "D"))
        school_note = f"1km 중학교 최고 {best_ach:.1f}%"

    # 4) 환경 (반경 1km 이내 백화점·대형마트)
    depts = len(r1.get("department_stores") or [])
    marts = len(r1.get("marts") or [])
    env_g = "A" if depts >= 2 else ("B" if depts >= 1 else ("C" if marts >= 1 else "D"))
    env_note = f"1km 백화점 {depts} · 대형마트 {marts}"

    return {
        "scope": "capital" if is_capital else "regional",
        "work": {"grade": work_g, "workers": workers, "district": admin_label, "note": work_note},
        "transit": {"grade": transit_g, "note": transit_note},
        "school": {"grade": school_g, "note": school_note},
        "env": {"grade": env_g, "note": env_note},
    }

# ---------------------------------------------------------------------
# 1. JS 파일 파싱 / 저장 유틸리티
# ---------------------------------------------------------------------
def load_js_assignment(path: str, var_name: str):
    if not os.path.exists(path):
        return None
    with open(path, "r", encoding="utf-8") as f:
        text = f.read()
    m = re.search(rf"window\.{re.escape(var_name)}\s*=\s*", text)
    if not m:
        return None
    body = text[m.end():].strip()
    if body.endswith(";"):
        body = body[:-1].strip()
    if body == "null" or not body:
        return None
    return json.loads(body)


def save_infra_js(path: str, infra_obj: dict):
    header = (
        f"/**\n"
        f" * 패스홈(PASS HOME) 입지가치 분석 데이터 (infra_data.js)\n"
        f" * - 자동 갱신 시각: {UPDATED_AT_STR} KST\n"
        f" * - 신규 분양 공고는 scripts/update_infra_data.py가 매일 자동 증분 추가합니다.\n"
        f" */\n"
    )
    js_content = f"{header}window.INFRA_DATA = {json.dumps(infra_obj, ensure_ascii=False, indent=2)};\n"
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(js_content)


# ---------------------------------------------------------------------
# 2. 거리 · 주소 · 분양가 계산 유틸리티
# ---------------------------------------------------------------------
def haversine_m(lat1: float, lng1: float, lat2: float, lng2: float) -> int:
    R = 6371008.8
    r1, r2 = math.radians(lat1), math.radians(lat2)
    dlat = math.radians(lat2 - lat1)
    dlng = math.radians(lng2 - lng1)
    a = math.sin(dlat / 2) ** 2 + math.cos(r1) * math.cos(r2) * math.sin(dlng / 2) ** 2
    return round(R * 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a)))


def walk_metrics(lat1: float, lng1: float, lat2: float, lng2: float) -> dict:
    sm = haversine_m(lat1, lng1, lat2, lng2)
    wm = round(sm * 1.25)
    wmin = max(1, math.ceil(wm / 67))
    return {"straight_m": sm, "walk_m": wm, "walk_min": wmin, "walk_source": "estimated"}


def parse_address_parts(district: str, region: str) -> tuple[str, str, str]:
    raw = re.sub(r"([가-힣]+)특례시", r"\1시", str(district or "").strip())
    tokens = [t for t in re.sub(r"[(),]", " ", raw).split() if t]
    sido = SIDO_NORMALIZE.get(tokens[0], "") if tokens else ""
    if not sido:
        sido = SIDO_NORMALIZE.get(str(region or "").split("·")[0], str(region or "").split("·")[0])

    sigungu = ""
    if sido == "세종":
        sigungu = "세종시"
    elif len(tokens) >= 2:
        if tokens[1].endswith("시") and len(tokens) >= 3 and tokens[2].endswith("구"):
            sigungu = f"{tokens[1]} {tokens[2]}"
        elif re.search(r"[시군구]$", tokens[1]):
            sigungu = tokens[1]

    dong = next((t for i, t in enumerate(tokens) if i >= 1 and re.search(r"[동읍면]$", t)), "")
    return sido, sigungu, dong


def parse_price_manwon(price_str: str | None) -> int | None:
    if not price_str:
        return None
    cleaned = str(price_str).replace(",", "")
    parts = cleaned.split("~")
    target = parts[-1].strip()
    m_eok = re.search(r"([\d.]+)\s*억", target)
    if m_eok:
        return round(float(m_eok.group(1)) * 10000)
    m_man = re.search(r"([\d.]+)\s*만", target)
    if m_man:
        return round(float(m_man.group(1)))
    return None


def extract_sale_price_84(ann: dict) -> int | None:
    types = ann.get("types") or []
    t84 = next((t for t in types if "84" in str(t.get("area", ""))), None)
    if not t84:
        for t in types:
            m = re.search(r"(\d+)", str(t.get("area", "")))
            if m and 80 <= int(m.group(1)) <= 89:
                t84 = t
                break
    target = t84 or (types[0] if types else None)
    val = parse_price_manwon(target.get("price")) if target else None
    return val or parse_price_manwon(ann.get("priceHeadline"))


def estimate_capital_cbd(sido: str, lat: float, lng: float):
    if sido not in ("서울", "경기", "인천"):
        return None
    out = {}
    for key, (label, tlat, tlng) in CBD_TARGETS.items():
        dist_km = round(haversine_m(lat, lng, tlat, tlng) / 1000.0, 1)
        # 도심 거리 기반 대중교통 소요시간 추정치 (향후 카카오모빌리티/ODsay 실측 교체 가능)
        est_min = max(10, round(10 + dist_km * 1.95))
        est_tr = 0 if dist_km <= 6.0 else (1 if dist_km <= 35.0 else 2)
        out[key] = {
            "label": label,
            "minutes": est_min,
            "transfers": est_tr,
            "straight_km": dist_km,
            "source": "estimated",
        }
    return out


# ---------------------------------------------------------------------
# 3. 카카오 로컬 REST API 헬퍼
# ---------------------------------------------------------------------
def kakao_get(endpoint: str, params: dict) -> dict:
    global _kakao_fail_streak, _kakao_disabled, _kakao_err_logged
    if not KAKAO_REST_KEY or _kakao_disabled:
        return {}
    url = f"https://dapi.kakao.com/v2/local/{endpoint}?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(
        url,
        headers={
            "Authorization": f"KakaoAK {KAKAO_REST_KEY}",
            "User-Agent": "PassHomeInfraUpdater/3.0",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=6) as resp:
            raw = resp.read().decode("utf-8", errors="replace")
        with _lock:
            _kakao_fail_streak = 0
        time.sleep(0.03)
        return json.loads(raw)
    except Exception as e:
        err_msg = str(e)
        if hasattr(e, "read"):
            try:
                err_msg = f"{e} | {e.read().decode('utf-8', errors='replace')[:160]}"
            except Exception:
                pass
        with _lock:
            if not _kakao_err_logged:
                _kakao_err_logged = True
                hint = ""
                if "403" in err_msg or "401" in err_msg:
                    hint = " → 카카오 디벨로퍼스 [내 애플리케이션 > 제품 설정 > 카카오맵 > 활성화 ON] 및 REST API 키를 확인하세요!"
                print(f"  [카카오 API 오류 진단] {endpoint}: {err_msg}{hint}", flush=True)
            _kakao_fail_streak += 1
            streak = _kakao_fail_streak
            if streak >= 6 and not _kakao_disabled:
                _kakao_disabled = True
                print(f"  [서킷브레이커] 카카오 로컬 API 연속 {streak}회 실패 — 남은 조회를 건너뜁니다.", flush=True)
        return {}


def kakao_category_search(code: str, lat: float, lng: float, radius: int, max_pages: int = 1) -> tuple[list[dict], int]:
    docs = []
    total_count = 0
    for page in range(1, max_pages + 1):
        res = kakao_get("search/category.json", {
            "category_group_code": code,
            "x": f"{lng:.6f}",
            "y": f"{lat:.6f}",
            "radius": str(radius),
            "size": "15",
            "page": str(page),
            "sort": "distance",
        })
        batch = res.get("documents") or []
        meta = res.get("meta") or {}
        if page == 1:
            total_count = int(meta.get("total_count") or len(batch))
        docs.extend(batch)
        if meta.get("is_end", True) or not batch:
            break
    return docs, total_count


def kakao_keyword_search(query: str, lat: float, lng: float, radius: int, max_pages: int = 1) -> tuple[list[dict], int]:
    docs = []
    total_count = 0
    for page in range(1, max_pages + 1):
        res = kakao_get("search/keyword.json", {
            "query": query,
            "x": f"{lng:.6f}",
            "y": f"{lat:.6f}",
            "radius": str(radius),
            "size": "15",
            "page": str(page),
            "sort": "distance",
        })
        batch = res.get("documents") or []
        meta = res.get("meta") or {}
        if page == 1:
            total_count = int(meta.get("total_count") or len(batch))
        docs.extend(batch)
        if meta.get("is_end", True) or not batch:
            break
    return docs, total_count


def addr_matches_sido(doc: dict, sido: str) -> bool:
    if not sido:
        return True
    addr = f"{doc.get('address_name', '')} {doc.get('road_address_name', '')}"
    return sido in addr or any(k in addr for k, v in SIDO_NORMALIZE.items() if v == sido)


def parse_subway_name_lines(place_name: str) -> tuple[str, list[str]]:
    # 예: "범계역 4호선" -> ("범계역", ["4호선"])
    tokens = str(place_name or "").strip().split()
    if not tokens:
        return "", ["지하철"]
    station = tokens[0]
    line = " ".join(tokens[1:]).strip()
    return station, ([line] if line else ["지하철"])


# ---------------------------------------------------------------------
# 4. 국토교통부 아파트 매매·전월세 실거래가 조회 (선택 · 안전 폴백)
# ---------------------------------------------------------------------
_rtms_cache: dict[tuple[str, str], dict] = {}


def fetch_rtms_by_lawd(lawd_cd: str) -> dict:
    """특정 시군구(5자리 코드)의 최근 3개월 매매/전세 단지별 최신 실거래가(전용 75~90㎡ 우선) 캐시 조회."""
    global _rtms_fail_count, _rtms_disabled
    cache_key = (lawd_cd, NOW_KST.strftime("%Y%m"))
    with _lock:
        if cache_key in _rtms_cache:
            return _rtms_cache[cache_key]
        if _rtms_disabled:
            return {"sale": {}, "jeonse": {}}
    result = {"sale": {}, "jeonse": {}}
    if not DATA_GO_KR_KEY or not lawd_cd:
        with _lock:
            _rtms_cache[cache_key] = result
        return result

    key = urllib.parse.unquote(DATA_GO_KR_KEY)
    months = []
    y, m = NOW_KST.year, NOW_KST.month
    for _ in range(3):
        months.append(f"{y}{m:02d}")
        m -= 1
        if m == 0:
            m = 12
            y -= 1

    endpoints = [
        ("sale", "https://apis.data.go.kr/1613000/RTMSDataSvcAptTrade/getRTMSDataSvcAptTrade"),
        ("jeonse", "https://apis.data.go.kr/1613000/RTMSDataSvcAptRent/getRTMSDataSvcAptRent"),
    ]

    for kind, base_url in endpoints:
        for ym in months:
            params = urllib.parse.urlencode({
                "serviceKey": key,
                "LAWD_CD": lawd_cd,
                "DEAL_YMD": ym,
                "numOfRows": "300",
                "pageNo": "1",
            })
            if _rtms_disabled:
                break
            try:
                req = urllib.request.Request(f"{base_url}?{params}", headers={"User-Agent": "PassHomeInfraUpdater/2.0"})
                with urllib.request.urlopen(req, timeout=6) as resp:
                    xml_text = resp.read().decode("utf-8", errors="replace")
                root = ET.fromstring(xml_text)
                for item in root.findall(".//item"):
                    apt_nm = (item.findtext("aptNm") or item.findtext("아파트") or "").strip()
                    if not apt_nm:
                        continue
                    area_txt = (item.findtext("excluUseAr") or item.findtext("전용면적") or "0").strip()
                    try:
                        area = float(area_txt)
                    except ValueError:
                        continue
                    if not (74.0 <= area <= 92.0):
                        continue
                    if kind == "sale":
                        amt_txt = (item.findtext("dealAmount") or item.findtext("거래금액") or "0").replace(",", "").strip()
                        amt = int(re.sub(r"[^0-9]", "", amt_txt) or "0")
                    else:
                        monthly = int(re.sub(r"[^0-9]", "", (item.findtext("monthlyRent") or item.findtext("월세금액") or "0")) or "0")
                        if monthly > 0:
                            continue  # 순수 전세만 집계
                        dep_txt = (item.findtext("deposit") or item.findtext("보증금액") or "0").replace(",", "").strip()
                        amt = int(re.sub(r"[^0-9]", "", dep_txt) or "0")
                    if amt <= 0:
                        continue
                    build_yr = int(re.sub(r"[^0-9]", "", (item.findtext("buildYear") or item.findtext("건축년도") or "0")) or "0")
                    norm_nm = re.sub(r"\s+", "", apt_nm)
                    if norm_nm not in result[kind]:
                        result[kind][norm_nm] = {"price": amt, "build_year": build_yr or None}
            except Exception as e:
                # API 미신청(401/403) 또는 해외 지연 타임아웃 시 즉시 차단해 지연 방지
                with _lock:
                    _rtms_fail_count += 1
                    if _rtms_fail_count >= 2 and not _rtms_disabled:
                        _rtms_disabled = True
                        print(f"  [안내] 국토부 실거래가 API 응답 없음/미신청({e}) — 실거래가 조회를 생략하고 빠르게 진행합니다.", flush=True)
                break

    with _lock:
        _rtms_cache[cache_key] = result
    return result


def match_rtms_price(apt_name: str, rtms_bucket: dict) -> tuple[int | None, int | None]:
    norm = re.sub(r"\s+|\([^)]*\)|아파트$", "", apt_name or "")
    if not norm:
        return None, None
    if norm in rtms_bucket:
        v = rtms_bucket[norm]
        return v["price"], v.get("build_year")
    for k, v in rtms_bucket.items():
        if norm in k or k in norm:
            return v["price"], v.get("build_year")
    return None, None


# ---------------------------------------------------------------------
# 5. 개별 분양 공고 입지가치 분석기
# ---------------------------------------------------------------------
def analyze_single_announcement(ann: dict, coord: dict, existing_layers: dict, transit_catalog: list[dict]) -> dict:
    lat = float(coord["lat"])
    lng = float(coord["lng"])
    sido, sigungu, dong = parse_address_parts(ann.get("district", ""), ann.get("region", ""))
    sale_price_84 = extract_sale_price_84(ann)

    # 기존 중학교 지표(학업성취도·특목고) 조회용 인덱스
    known_middle = {
        (m.get("name"), m.get("sido")): m
        for m in (existing_layers.get("middle_schools") or [])
    }

    subways = []
    elementary = []
    middle = []
    academies_large = []
    academies_small = []
    hospitals = []
    marts = []
    dept_stores = []
    large_parks = []
    caution_single = []
    caution_zones = []
    nearby_apts = []

    if KAKAO_REST_KEY:
        # (A) 반경 1km 지하철 (SW8) — 동일 역명 다노선 병합
        sw_docs, _ = kakao_category_search("SW8", lat, lng, 1000, max_pages=1)
        sw_map = {}
        for d in sw_docs:
            st_name, st_lines = parse_subway_name_lines(d.get("place_name", ""))
            if not st_name or not st_name.endswith("역"):
                continue
            dlat, dlng = float(d["y"]), float(d["x"])
            wm = walk_metrics(lat, lng, dlat, dlng)
            if wm["straight_m"] > 1020:
                continue
            if st_name in sw_map:
                for ln in st_lines:
                    if ln not in sw_map[st_name]["lines"]:
                        sw_map[st_name]["lines"].append(ln)
                sw_map[st_name]["is_transfer"] = len(sw_map[st_name]["lines"]) >= 2
            else:
                sw_map[st_name] = {
                    "name": st_name, "sido": sido, "lines": st_lines,
                    "is_transfer": False, "lat": round(dlat, 6), "lng": round(dlng, 6), **wm,
                }
        subways = sorted(sw_map.values(), key=lambda x: x["walk_min"])[:5]

        # (B) 반경 1km 초·중학교 (SC4, 시도 교차검증으로 동명이교 방지)
        sc_docs, _ = kakao_category_search("SC4", lat, lng, 1000, max_pages=2)
        seen_el, seen_md = set(), set()
        for d in sc_docs:
            if not addr_matches_sido(d, sido):
                continue
            pname = str(d.get("place_name") or "").strip()
            dlat, dlng = float(d["y"]), float(d["x"])
            wm = walk_metrics(lat, lng, dlat, dlng)
            if wm["straight_m"] > 1020:
                continue
            if pname.endswith("초등학교") and pname not in seen_el:
                seen_el.add(pname)
                el_cls_sz, el_cls_src = estimate_elem_class_size(sido, sigungu)
                elementary.append({"name": pname, "sido": sido, "lat": round(dlat, 6), "lng": round(dlng, 6), "students_per_class": el_cls_sz, "students_per_class_source": el_cls_src, **wm})
            elif pname.endswith("중학교") and pname not in seen_md:
                seen_md.add(pname)
                km = known_middle.get((pname, sido), {})
                middle.append({
                    "name": pname,
                    "sido": sido,
                    "sigungu": sigungu,
                    "lat": round(dlat, 6),
                    "lng": round(dlng, 6),
                    "achievement_avg": km.get("achievement_avg"),
                    "grads": km.get("grads", 0),
                    "sci_cnt": km.get("sci_cnt", 0),
                    "foreign_cnt": km.get("foreign_cnt", 0),
                    "jasago_cnt": km.get("jasago_cnt", 0),
                    "special_total": km.get("special_total", 0),
                    **wm,
                })
        elementary = sorted(elementary, key=lambda x: x["walk_min"])[:4]
        middle = sorted(middle, key=lambda x: x["walk_min"])[:3]

        # (C) 반경 1km 학원가 밀집도 (AC5: 100개↑ 대형, 40개↑ 소규모)
        ac_docs, ac_total = kakao_category_search("AC5", lat, lng, 1000, max_pages=1)
        if ac_total >= 40 and ac_docs:
            avg_lat = sum(float(d["y"]) for d in ac_docs) / len(ac_docs)
            avg_lng = sum(float(d["x"]) for d in ac_docs) / len(ac_docs)
            tier = "대형" if ac_total >= 100 else "소규모"
            area_tag = dong or sigungu or sido
            acad_item = {
                "id": f"acad_{ann['id']}",
                "sido": sido,
                "sigungu": sigungu,
                "tier": tier,
                "name": f"{area_tag} {tier}학원가",
                "count": ac_total,
                "lat": round(avg_lat, 6),
                "lng": round(avg_lng, 6),
                **walk_metrics(lat, lng, avg_lat, avg_lng),
            }
            if tier == "대형":
                academies_large.append(acad_item)
            else:
                academies_small.append(acad_item)

        # (D) 반경 1km 대형마트 (MT1)
        mt_docs, _ = kakao_category_search("MT1", lat, lng, 1000, max_pages=1)
        mart_brands = ("이마트", "홈플러스", "롯데마트", "코스트코", "트레이더스", "하나로마트")
        seen_mt = set()
        for d in mt_docs:
            pname = str(d.get("place_name") or "").strip()
            brand = next((b for b in mart_brands if b in pname), None)
            if not brand or "에브리데이" in pname or "익스프레스" in pname or "슈퍼" in pname:
                continue
            if pname in seen_mt:
                continue
            seen_mt.add(pname)
            dlat, dlng = float(d["y"]), float(d["x"])
            wm = walk_metrics(lat, lng, dlat, dlng)
            if wm["straight_m"] <= 1020:
                marts.append({"name": pname, "brand": brand, "sido": sido, "lat": round(dlat, 6), "lng": round(dlng, 6), **wm})
        marts = marts[:3]

        # (E) 반경 1km 백화점
        dp_docs, _ = kakao_keyword_search("백화점", lat, lng, 1000, max_pages=1)
        dept_brands = ("롯데백화점", "신세계백화점", "현대백화점", "갤러리아", "AK플라자", "NC백화점", "현대프리미엄아울렛")
        seen_dp = set()
        for d in dp_docs:
            pname = str(d.get("place_name") or "").strip()
            brand = next((b for b in dept_brands if b in pname), None)
            if not brand or pname in seen_dp:
                continue
            seen_dp.add(pname)
            dlat, dlng = float(d["y"]), float(d["x"])
            wm = walk_metrics(lat, lng, dlat, dlng)
            if wm["straight_m"] <= 1020:
                dept_stores.append({"name": pname, "brand": brand, "sido": sido, "lat": round(dlat, 6), "lng": round(dlng, 6), **wm})
        dept_stores = dept_stores[:2]

        # (F) 반경 1km 종합병원·대학병원
        hp_docs, _ = kakao_keyword_search("종합병원", lat, lng, 1000, max_pages=1)
        seen_hp = set()
        for d in hp_docs:
            pname = str(d.get("place_name") or "").strip()
            cat = str(d.get("category_name") or "")
            if not ("종합병원" in cat or "대학병원" in pname or "의료원" in pname or "성모병원" in pname or "세브란스" in pname):
                continue
            if pname in seen_hp:
                continue
            seen_hp.add(pname)
            dlat, dlng = float(d["y"]), float(d["x"])
            wm = walk_metrics(lat, lng, dlat, dlng)
            if wm["straight_m"] <= 1020:
                grade = "상급종합" if ("대학" in pname or "세브란스" in pname or "성모" in pname) else "종합병원"
                hospitals.append({"name": pname, "grade": grade, "sido": sido, "lat": round(dlat, 6), "lng": round(dlng, 6), **wm})
        hospitals = hospitals[:2]

        # (G) 반경 1km 대규모·호수·근린공원
        pk_docs, _ = kakao_keyword_search("근린공원", lat, lng, 1000, max_pages=1)
        pk_docs2, _ = kakao_keyword_search("호수공원", lat, lng, 1000, max_pages=1)
        seen_pk = set()
        for d in (pk_docs2 + pk_docs):
            pname = str(d.get("place_name") or "").strip()
            if not any(k in pname for k in ("호수공원", "중앙공원", "생태공원", "수변공원", "근린공원", "도시자연공원", "체육공원", "시민공원")):
                continue
            if pname in seen_pk:
                continue
            seen_pk.add(pname)
            dlat, dlng = float(d["y"]), float(d["x"])
            wm = walk_metrics(lat, lng, dlat, dlng)
            if wm["straight_m"] <= 1020:
                large_parks.append({"name": pname, "sido": sido, "area_sqm": 100000, "lat": round(dlat, 6), "lng": round(dlng, 6), **wm})
        large_parks = sorted(large_parks, key=lambda x: x["walk_min"])[:2]

        # (H) 반경 500m 유의시설 밀집 구역 (모텔/유흥주점 5개소 이상 밀집)
        motel_docs, motel_total = kakao_keyword_search("모텔", lat, lng, 500, max_pages=1)
        bar_docs, bar_total = kakao_keyword_search("유흥주점", lat, lng, 500, max_pages=1)
        caution_cnt = motel_total + bar_total
        caution_pool = motel_docs + bar_docs
        if caution_cnt >= 5 and caution_pool:
            c_lat = sum(float(d["y"]) for d in caution_pool) / len(caution_pool)
            c_lng = sum(float(d["x"]) for d in caution_pool) / len(caution_pool)
            caution_zones.append({
                "name": f"{dong or sigungu or '인근'} 숙박·유흥 밀집구역",
                "count": caution_cnt,
                "lat": round(c_lat, 6),
                "lng": round(c_lng, 6),
                **walk_metrics(lat, lng, c_lat, c_lng),
            })

        # (I) 반경 1km 단독 유의시설 (교정·소각·하수·변전소·산업단지)
        for kw, cat_lbl in [("교도소", "교정시설"), ("소각장", "폐기물처리"), ("하수처리장", "환경기초시설"), ("산업단지", "산업단지")]:
            cs_docs, _ = kakao_keyword_search(kw, lat, lng, 1000, max_pages=1)
            for d in cs_docs[:1]:
                pname = str(d.get("place_name") or "").strip()
                dlat, dlng = float(d["y"]), float(d["x"])
                wm = walk_metrics(lat, lng, dlat, dlng)
                if wm["straight_m"] <= 1020 and pname and not any(x["name"] == pname for x in caution_single):
                    caution_single.append({"name": pname, "category": cat_lbl, "sido": sido, "lat": round(dlat, 6), "lng": round(dlng, 6), **wm})

        # (J) 근접 비교 아파트 3곳 + 국토부 실거래가 매칭
        apt_docs, _ = kakao_keyword_search("아파트", lat, lng, 1500, max_pages=1)
        lawd_cd = LAWD_CODE_MAP.get((sido, sigungu))
        rtms = fetch_rtms_by_lawd(lawd_cd) if lawd_cd else {"sale": {}, "jeonse": {}}
        self_clean = re.sub(r"\s+|\([^)]*\)", "", ann.get("name", ""))
        seen_apts = set()
        for d in apt_docs:
            pname = str(d.get("place_name") or "").strip()
            cat = str(d.get("category_name") or "")
            if "아파트" not in cat:
                continue
            if any(x in pname for x in ("오피스텔", "상가", "관리사무소", "경비실", "주차장", "어린이집", "경로당", "모델하우스", "견본주택")):
                continue
            # 동/호수 단위 제거해 단지명 정규화
            base_nm = re.sub(r"\s+\d+동$", "", pname).strip()
            if not base_nm or base_nm in seen_apts:
                continue
            if self_clean and (self_clean in re.sub(r"\s+", "", base_nm) or re.sub(r"\s+", "", base_nm) in self_clean):
                continue
            seen_apts.add(base_nm)
            dlat, dlng = float(d["y"]), float(d["x"])
            wm = walk_metrics(lat, lng, dlat, dlng)
            s_price, b_year = match_rtms_price(base_nm, rtms["sale"])
            j_price, b_year2 = match_rtms_price(base_nm, rtms["jeonse"])
            j_ratio = round((j_price / s_price) * 100, 1) if (s_price and j_price) else None
            vs_sale = None
            if sale_price_84 and s_price:
                diff_m = sale_price_84 - s_price
                diff_p = round((diff_m / s_price) * 100, 1)
                lbl = "주변 대비 저렴" if diff_p <= -5 else ("주변 대비 높음" if diff_p >= 5 else "주변 시세 수준")
                vs_sale = {"diff_manwon": diff_m, "diff_pct": diff_p, "label": lbl}
            nearby_apts.append({
                "name": base_nm,
                "build_year": b_year or b_year2,
                "lat": round(dlat, 6),
                "lng": round(dlng, 6),
                **wm,
                "price_trend": {
                    "months": 18,
                    "latest_sale": s_price,
                    "latest_jeonse": j_price,
                    "latest_jeonse_ratio": j_ratio,
                    "sale_change_pct": None,
                    "jeonse_change_pct": None,
                    "monthly": [],
                },
                "vs_sale_price": vs_sale,
            })
            if len(nearby_apts) >= 3:
                break
    else:
        # 카카오 키가 없는 환경: 기존 infra_data.js의 layers에서 좌표 반경 매칭 폴백
        def pick_from_layer(layer_key: str, radius_m: int, restrict_sido: bool = False):
            out = []
            for it in (existing_layers.get(layer_key) or []):
                if restrict_sido and sido and it.get("sido") and it["sido"] != sido:
                    continue
                wm = walk_metrics(lat, lng, float(it["lat"]), float(it["lng"]))
                if wm["straight_m"] <= radius_m:
                    out.append({**it, **wm})
            return sorted(out, key=lambda x: x["walk_min"])

        subways = pick_from_layer("subways", 1020)
        elementary = pick_from_layer("elementary_schools", 1020, True)
        middle = pick_from_layer("middle_schools", 1020, True)
        acads = pick_from_layer("academies", 1020)
        academies_large = [a for a in acads if a.get("tier") == "대형"]
        academies_small = [a for a in acads if a.get("tier") != "대형"]
        hospitals = pick_from_layer("hospitals", 1020)
        marts = pick_from_layer("marts", 1020)
        dept_stores = pick_from_layer("department_stores", 1020)
        large_parks = pick_from_layer("large_parks", 1020)
        caution_single = pick_from_layer("caution_single", 1020)
        caution_zones = pick_from_layer("caution_zones", 500)

    # (K) 반경 3km 착공 확정 교통호재 (내장 마스터 + 기존 layers 병합)
    transit_projects = []
    seen_tr = set()
    for tp in transit_catalog:
        key = (tp.get("line"), tp.get("station"))
        if key in seen_tr:
            continue
        km = round(haversine_m(lat, lng, float(tp["lat"]), float(tp["lng"])) / 1000.0, 2)
        if km <= 3.05:
            seen_tr.add(key)
            transit_projects.append({**tp, "straight_km": km})
    transit_projects.sort(key=lambda x: x["straight_km"])

    cbd_commute = estimate_capital_cbd(sido, lat, lng)
    reg_cbd = estimate_regional_industrial_drive(sido, lat, lng)
    r1_obj = {
        "subways": subways,
        "academies": {"large": academies_large, "small": academies_small},
        "elementary": elementary,
        "middle": middle,
        "hospitals": hospitals,
        "marts": marts,
        "department_stores": dept_stores,
        "large_parks": large_parks,
        "caution_single": caution_single,
    }
    loc_grades = compute_location_grades(sido, sigungu, cbd_commute, reg_cbd, r1_obj)

    return {
        "apt_id": ann["id"],
        "apt_name": ann.get("name", ""),
        "center_lat": round(lat, 5),
        "center_lng": round(lng, 5),
        "coord_source": coord.get("source") or "unknown",
        "sido": sido,
        "sigungu": sigungu,
        "dong": dong,
        "addr": ann.get("district", ""),
        "sale_price_84": sale_price_84,
        "cbd_commute": cbd_commute,
        "regional_cbd_drive": reg_cbd,
        "regional_industrial_drive": reg_cbd,
        "location_grades": loc_grades,
        "nearby_apts": nearby_apts,
        "radius_1km": {
            "subways": subways,
            "academies": {"large": academies_large, "small": academies_small},
            "elementary": elementary,
            "middle": middle,
            "hospitals": hospitals,
            "marts": marts,
            "department_stores": dept_stores,
            "large_parks": large_parks,
            "caution_single": caution_single,
        },
        "radius_500m": {
            "caution_zones": caution_zones,
        },
        "radius_3km": {
            "transit_projects": transit_projects[:4],
        },
    }


def merge_new_layers(layers: dict, overlay: dict):
    """신규 분석된 시설 중 layers에 없는 항목을 중복 없이 추가."""
    def append_unique(key: str, items: list[dict], id_fn):
        arr = layers.setdefault(key, [])
        existing_keys = {id_fn(x) for x in arr}
        for it in items:
            k = id_fn(it)
            if k not in existing_keys:
                existing_keys.add(k)
                clean = {kk: vv for kk, vv in it.items() if kk not in ("straight_m", "walk_m", "walk_min", "walk_source", "straight_km")}
                arr.append(clean)

    r1 = overlay.get("radius_1km") or {}
    append_unique("subways", r1.get("subways") or [], lambda x: (x.get("name"), x.get("sido")))
    append_unique("academies", (r1.get("academies") or {}).get("large", []) + (r1.get("academies") or {}).get("small", []), lambda x: x.get("id") or x.get("name"))
    append_unique("elementary_schools", r1.get("elementary") or [], lambda x: (x.get("name"), x.get("sido")))
    append_unique("middle_schools", r1.get("middle") or [], lambda x: (x.get("name"), x.get("sido")))
    append_unique("hospitals", r1.get("hospitals") or [], lambda x: (x.get("name"), x.get("sido")))
    append_unique("marts", r1.get("marts") or [], lambda x: (x.get("name"), x.get("sido")))
    append_unique("department_stores", r1.get("department_stores") or [], lambda x: (x.get("name"), x.get("sido")))
    append_unique("large_parks", r1.get("large_parks") or [], lambda x: (x.get("name"), x.get("sido")))
    append_unique("caution_single", r1.get("caution_single") or [], lambda x: (x.get("name"), x.get("sido")))
    append_unique("transit_projects", (overlay.get("radius_3km") or {}).get("transit_projects") or [], lambda x: (x.get("line"), x.get("station")))


# ---------------------------------------------------------------------
# 6. 메인 실행부
# ---------------------------------------------------------------------
def main():
    parser = argparse.ArgumentParser(description="패스홈 신규 분양 단지 입지가치 자동 갱신")
    parser.add_argument("--force", action="store_true", help="이미 분석된 공고도 모두 다시 분석")
    parser.add_argument("--dry-run", action="store_true", help="파일을 저장하지 않고 결과만 출력")
    args = parser.parse_args()

    live = load_js_assignment(LIVE_DATA_PATH, "PASSHOME_LIVE_DATA")
    if not live or not isinstance(live, dict):
        print(f"[안내] {LIVE_DATA_PATH}에 자동 갱신 공고가 아직 없어 입지가치 갱신을 건너뜁니다.")
        sys.exit(0)

    announcements = [a for a in (live.get("announcements") or []) if a.get("supplyKind") != "rental"]
    coords = live.get("coords") or {}
    if not announcements:
        print("[안내] 분석 대상 분양·무순위 공고가 0건이므로 기존 infra_data.js를 유지합니다.")
        sys.exit(0)

    infra = load_js_assignment(INFRA_DATA_PATH, "INFRA_DATA")
    if not infra or not isinstance(infra, dict):
        infra = {
            "updated_at": UPDATED_AT_STR,
            "criteria": dict(DEFAULT_CRITERIA),
            "layers": {
                "subways": [], "academies": [], "elementary_schools": [], "middle_schools": [],
                "hospitals": [], "marts": [], "department_stores": [], "large_parks": [],
                "caution_zones": [], "caution_single": [], "transit_projects": [],
            },
            "sub_overlays": {},
        }

    sub_overlays = infra.setdefault("sub_overlays", {})
    layers = infra.setdefault("layers", {})

    # 교통호재 통합 카탈로그 (기존 layers + 내장 착공 마스터)
    transit_catalog = list(layers.get("transit_projects") or [])
    existing_tr_keys = {(t.get("line"), t.get("station")) for t in transit_catalog}
    for tp in BUILT_IN_TRANSIT_PROJECTS:
        if (tp["line"], tp["station"]) not in existing_tr_keys:
            transit_catalog.append(tp)

    def needs_reanalyze(ann_item: dict) -> bool:
        aid = ann_item.get("id")
        if not aid:
            return False
        if args.force or aid not in sub_overlays:
            return True
        prev = sub_overlays[aid]
        new_c = coords.get(aid)
        # 1) 좌표가 150m 이상 보정·이동된 경우 자동 재분석
        if new_c and new_c.get("lat") is not None and new_c.get("lng") is not None:
            plat = prev.get("center_lat")
            plng = prev.get("center_lng")
            if plat is None or plng is None:
                return True
            if haversine_m(float(plat), float(plng), float(new_c["lat"]), float(new_c["lng"])) >= 150:
                return True
        # 2) 이전에 API 실패 등으로 1km 인프라와 비교단지가 모두 0건으로 비어 있는 경우 재시도
        r1 = prev.get("radius_1km") or {}
        c1 = (
            len(r1.get("subways") or []) + len(r1.get("elementary") or []) + len(r1.get("middle") or [])
            + len((r1.get("academies") or {}).get("large") or []) + len((r1.get("academies") or {}).get("small") or [])
            + len(r1.get("marts") or []) + len(r1.get("department_stores") or [])
            + len(r1.get("hospitals") or []) + len(r1.get("large_parks") or [])
        )
        if KAKAO_REST_KEY and c1 == 0 and len(prev.get("nearby_apts") or []) == 0:
            return True
        return False

    targets = [ann for ann in announcements if needs_reanalyze(ann)]

    print(
        f"=== 패스홈 입지가치 증분 갱신 시작 ({UPDATED_AT_STR} KST) ===\n"
        f"  전체 분양공고: {len(announcements)}건 / 기존 캐시: {len(announcements) - len(targets)}건 / 신규 분석 대상: {len(targets)}건\n"
        f"  카카오 REST API: {'활성' if KAKAO_REST_KEY else '미설정(layers 폴백)'} / 국토부 실거래가 키: {'활성' if DATA_GO_KR_KEY else '미설정'}"
    )

    if not targets:
        print("[완료] 새로 추가된 분양 공고가 없어 infra_data.js 변경을 건너뜁니다.")
        sys.exit(0)

    if len(targets) > MAX_NEW_PER_RUN:
        print(f"  [안내] 1회 최대 {MAX_NEW_PER_RUN}건까지 우선 처리하고 나머지는 다음 주기에서 이어서 분석합니다.", flush=True)
        targets = targets[:MAX_NEW_PER_RUN]

    t_start = time.monotonic()
    added = 0
    layers_snapshot = dict(layers)

    def _run_one(ann):
        aid = ann["id"]
        coord = coords.get(aid)
        if not coord or coord.get("lat") is None or coord.get("lng") is None:
            return aid, ann.get("name"), None, "좌표 없음"
        ov = analyze_single_announcement(ann, coord, layers_snapshot, transit_catalog)
        return aid, ann.get("name"), ov, None

    with ThreadPoolExecutor(max_workers=INFRA_WORKERS) as ex:
        futs = [ex.submit(_run_one, ann) for ann in targets]
        for fut in as_completed(futs):
            try:
                aid, aname, ov, skip_reason = fut.result()
                if skip_reason:
                    print(f"  [건너뜀] {aid} ({aname}): {skip_reason}", flush=True)
                    continue
                sub_overlays[aid] = ov
                merge_new_layers(layers, ov)
                r1 = ov["radius_1km"]
                c1 = (
                    len(r1["subways"]) + len(r1["elementary"]) + len(r1["middle"])
                    + len(r1["academies"]["large"]) + len(r1["academies"]["small"])
                    + len(r1["marts"]) + len(r1["department_stores"]) + len(r1["hospitals"])
                    + len(r1["large_parks"]) + len(r1["caution_single"])
                )
                c3 = len(ov["radius_3km"]["transit_projects"])
                apts = len(ov["nearby_apts"])
                print(f"  [완료] {aid} · {aname} -> 1km 인프라 {c1}, 3km 호재 {c3}, 비교단지 {apts}", flush=True)
                added += 1
            except Exception as e:
                print(f"  [오류] 항목 분석 실패(건너뜀): {e}", flush=True)
    print(f"  -> 입지가치 분석 소요: {time.monotonic() - t_start:.1f}초", flush=True)

    if added == 0:
        print("[보호장치] 신규 반영된 단지가 0건이므로 기존 infra_data.js를 보존합니다.")
        sys.exit(0)

    infra["updated_at"] = UPDATED_AT_STR
    if args.dry_run:
        print(f"[DRY-RUN] 신규 {added}건 분석 완료 (파일 미저장)")
    else:
        save_infra_js(INFRA_DATA_PATH, infra)
        print(f"[완료] {INFRA_DATA_PATH} 갱신 완료 — 신규 {added}건 추가 (누적 {len(sub_overlays)}건)")


if __name__ == "__main__":
    main()
