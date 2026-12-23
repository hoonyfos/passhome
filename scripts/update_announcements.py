#!/usr/bin/env python3
"""
=====================================================================
패스홈(PASS HOME) 3일 자동 공고 갱신 파이프라인 (v4 — 4단계 정밀 지오코딩 · 실시간 로그)
- 수집 대상 1: 공공데이터포털 [한국부동산원 청약홈 분양정보 조회 서비스]
  * APT 분양정보 상세조회 / 주택형별 분양가 / 무순위 상세 / 무순위 주택형별
- 수집 대상 2: 공공데이터포털 [LH 분양임대공고문 조회 서비스]
  * 행복주택 · 국민임대 · 통합공공임대 · 장기전세 · 영구임대 공고
- 좌표 정확도 개선 (v3):
  0순위: scripts/manual_coords.json 수동 확정 좌표 (존재 시 최우선)
  1순위: 주소 정제(외 N필지·일원·블록 제거 + 괄호 지번 추출) → 카카오 주소 검색 API
  2순위: 카카오 키워드 검색 API (단지명 / 지구+블록명, 모델하우스·견본주택·홍보관 자동 제외 + 시/도 검증)
  3순위: 행정동(시도+시군구+읍면동) 중심 카카오 주소 검색
  4순위: (시/도, 시/군/구) 튜플 정밀 폴백 (인천 서구 vs 대전 서구 vs 부산 서구 등 동명 구 충돌 완전 제거)
- 외부 패키지 설치(pip install) 불필요 — Python 3 표준 라이브러리만 사용!
=====================================================================
"""

import json
import os
import re
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timedelta, timezone

try:
    sys.stdout.reconfigure(line_buffering=True)
    sys.stderr.reconfigure(line_buffering=True)
except Exception:
    pass

KST = timezone(timedelta(hours=9))
NOW_KST = datetime.now(KST)
TODAY_STR = NOW_KST.strftime("%Y-%m-%d")
UPDATED_AT_STR = NOW_KST.strftime("%Y-%m-%d %H:%M KST")

DATA_GO_KR_KEY = os.environ.get("DATA_GO_KR_API_KEY", "").strip()
KAKAO_REST_KEY = os.environ.get("KAKAO_REST_API_KEY", "").strip()

LOOKBACK_DAYS = int(os.environ.get("LOOKBACK_DAYS", "45"))
SINCE_STR = (NOW_KST - timedelta(days=LOOKBACK_DAYS)).strftime("%Y-%m-%d")
SINCE_COMPACT = SINCE_STR.replace("-", "")
TODAY_COMPACT = TODAY_STR.replace("-", "")
OUTPUT_PATH = os.environ.get("PASSHOME_OUTPUT_PATH", "live_data.js")
MANUAL_COORDS_PATH = os.environ.get("PASSHOME_MANUAL_COORDS", "scripts/manual_coords.json")
MAX_WORKERS = int(os.environ.get("PASSHOME_MAX_WORKERS", "6"))

# 연속 타임아웃/실패 시 불필요한 대기를 막는 서킷 브레이커 + 첫 에러 진단 출력
_cb_lock = threading.Lock()
_cb_failures = {"mdl_apt": 0, "mdl_rem": 0, "kakao": 0}
_logged_first_err = set()
_geo_stats = {"manual": 0, "kakao_addr": 0, "kakao_kw": 0, "kakao_dong": 0, "fallback_district": 0, "fallback_region": 0}
_fallback_items: list[str] = []
CB_LIMIT = 5

# 모델하우스·분양홍보관·중개소 제외 필터 (키워드 검색 시 실제 단지 대신 홍보관 핀 찍힘 방지)
EXCLUDED_PLACE_WORDS = (
    "모델하우스", "견본주택", "홍보관", "분양사무소", "분양홍보관", "주택전시관",
    "전시관", "부동산", "공인중개", "중개사무소", "분양상담", "시행사", "조합사무실",
)


def log(msg: str):
    print(msg, flush=True)


def cb_is_open(name: str) -> bool:
    with _cb_lock:
        return _cb_failures.get(name, 0) >= CB_LIMIT


def cb_record(name: str, ok: bool, err: Exception | None = None):
    with _cb_lock:
        if ok:
            _cb_failures[name] = 0
        else:
            _cb_failures[name] = _cb_failures.get(name, 0) + 1
            if err and name not in _logged_first_err:
                _logged_first_err.add(name)
                extra = ""
                if name == "kakao" and ("403" in str(err) or "401" in str(err)):
                    extra = " → 카카오 디벨로퍼스 [내 애플리케이션 > 제품 설정 > 카카오맵 > 활성화 설정 ON] 및 REST API 키를 확인하세요!"
                log(f"  [API 오류 진단] '{name}' 실패: {err}{extra}")
            if _cb_failures[name] == CB_LIMIT:
                log(f"  [서킷브레이커] '{name}' 연속 {CB_LIMIT}회 실패/지연 — 남은 건은 폴백 처리합니다.")


def record_geo_stat(source: str):
    with _cb_lock:
        _geo_stats[source] = _geo_stats.get(source, 0) + 1


# 앱 지역 필터 9개 버킷 정규화
REGION_MAP = {
    "서울": "서울", "서울특별시": "서울",
    "경기": "경기", "경기도": "경기",
    "인천": "인천", "인천광역시": "인천",
    "대전": "대전·세종", "대전광역시": "대전·세종",
    "세종": "대전·세종", "세종특별자치시": "대전·세종",
    "충남": "충남", "충청남도": "충남", "충북": "충남", "충청북도": "충남",
    "부산": "부산", "부산광역시": "부산",
    "울산": "부산", "울산광역시": "부산",
    "경남": "부산", "경상남도": "부산",
    "대구": "대구", "대구광역시": "대구",
    "경북": "대구", "경상북도": "대구",
    "광주": "광주", "광주광역시": "광주",
    "전남": "광주", "전라남도": "광주", "전북": "광주", "전북특별자치도": "광주",
    "강원": "강원·제주", "강원특별자치도": "강원·제주", "강원도": "강원·제주",
    "제주": "강원·제주", "제주특별자치도": "강원·제주",
}

# 17개 시/도 정확 정규화 (동명 시·군·구 충돌 방지용)
SIDO_FULL_MAP = {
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

# (시/도, 시/군/구) 튜플 기반 내장 좌표 — 동명 구(서구/남구/북구/중구/동구/강서구) 충돌 0%
DISTRICT_COORDS_BY_SIDO = {
    # 서울
    ("서울", "강남구"): (37.5172, 127.0473, "seoul"), ("서울", "서초구"): (37.4837, 127.0324, "seoul"),
    ("서울", "송파구"): (37.5145, 127.1059, "seoul"), ("서울", "강동구"): (37.5301, 127.1238, "seoul"),
    ("서울", "마포구"): (37.5663, 126.9014, "seoul"), ("서울", "용산구"): (37.5326, 126.9905, "seoul"),
    ("서울", "성동구"): (37.5634, 127.0369, "seoul"), ("서울", "광진구"): (37.5385, 127.0823, "seoul"),
    ("서울", "동대문구"): (37.5744, 127.0396, "seoul"), ("서울", "중랑구"): (37.6066, 127.0927, "seoul"),
    ("서울", "성북구"): (37.5894, 127.0167, "seoul"), ("서울", "강북구"): (37.6396, 127.0257, "seoul"),
    ("서울", "도봉구"): (37.6688, 127.0471, "seoul"), ("서울", "노원구"): (37.6542, 127.0568, "seoul"),
    ("서울", "은평구"): (37.6027, 126.9291, "seoul"), ("서울", "서대문구"): (37.5791, 126.9368, "seoul"),
    ("서울", "양천구"): (37.5169, 126.8664, "seoul"), ("서울", "강서구"): (37.5509, 126.8495, "seoul"),
    ("서울", "구로구"): (37.4954, 126.8874, "seoul"), ("서울", "금천구"): (37.4569, 126.8955, "seoul"),
    ("서울", "영등포구"): (37.5264, 126.8962, "seoul"), ("서울", "동작구"): (37.5124, 126.9393, "seoul"),
    ("서울", "관악구"): (37.4784, 126.9516, "seoul"), ("서울", "종로구"): (37.5730, 126.9794, "seoul"),
    ("서울", "중구"): (37.5641, 126.9979, "seoul"),
    # 경기
    ("경기", "수원시"): (37.2636, 127.0286, "metro_non_seoul"), ("경기", "성남시"): (37.4200, 127.1267, "metro_non_seoul"),
    ("경기", "용인시"): (37.2411, 127.1776, "metro_non_seoul"), ("경기", "화성시"): (37.1995, 126.8312, "metro_non_seoul"),
    ("경기", "평택시"): (36.9921, 127.1129, "metro_non_seoul"), ("경기", "고양시"): (37.6584, 126.8320, "metro_non_seoul"),
    ("경기", "부천시"): (37.5034, 126.7660, "metro_non_seoul"), ("경기", "안양시"): (37.3943, 126.9568, "metro_non_seoul"),
    ("경기", "과천시"): (37.4292, 126.9876, "metro_non_seoul"), ("경기", "하남시"): (37.5393, 127.2148, "metro_non_seoul"),
    ("경기", "남양주시"): (37.6360, 127.2165, "metro_non_seoul"), ("경기", "광명시"): (37.4786, 126.8644, "metro_non_seoul"),
    ("경기", "시흥시"): (37.3800, 126.8030, "metro_non_seoul"), ("경기", "김포시"): (37.6152, 126.7156, "metro_non_seoul"),
    ("경기", "파주시"): (37.7600, 126.7800, "metro_non_seoul"), ("경기", "의정부시"): (37.7381, 127.0337, "metro_non_seoul"),
    ("경기", "광주시"): (37.4294, 127.2550, "metro_non_seoul"), ("경기", "안산시"): (37.3219, 126.8309, "metro_non_seoul"),
    ("경기", "오산시"): (37.1498, 127.0772, "metro_non_seoul"), ("경기", "구리시"): (37.5943, 127.1296, "metro_non_seoul"),
    ("경기", "양주시"): (37.7853, 127.0458, "metro_non_seoul"), ("경기", "이천시"): (37.2723, 127.4350, "metro_non_seoul"),
    ("경기", "군포시"): (37.3617, 126.9352, "metro_non_seoul"), ("경기", "의왕시"): (37.3449, 126.9683, "metro_non_seoul"),
    ("경기", "안성시"): (37.0079, 127.2797, "metro_non_seoul"), ("경기", "포천시"): (37.8949, 127.2003, "metro_non_seoul"),
    ("경기", "여주시"): (37.2983, 127.6374, "metro_non_seoul"), ("경기", "동두천시"): (37.9035, 127.0605, "metro_non_seoul"),
    ("경기", "가평군"): (37.8315, 127.5095, "metro_non_seoul"), ("경기", "양평군"): (37.4917, 127.4876, "metro_non_seoul"),
    ("경기", "연천군"): (38.0965, 127.0749, "metro_non_seoul"),
    # 경기 주요 신도시 · 화성특례시 신설구 (폴백 시에도 성남으로 뭉개지지 않도록 정밀 매핑)
    ("경기", "동탄구"): (37.2006, 127.0764, "metro_non_seoul"), ("경기", "동탄시"): (37.2006, 127.0764, "metro_non_seoul"),
    ("경기", "동탄"): (37.2006, 127.0764, "metro_non_seoul"), ("경기", "병점구"): (37.2072, 127.0332, "metro_non_seoul"),
    ("경기", "만세구"): (37.1995, 126.8312, "metro_non_seoul"), ("경기", "효행구"): (37.2218, 126.9570, "metro_non_seoul"),
    ("경기", "고덕"): (37.0435, 127.0510, "metro_non_seoul"), ("경기", "운정"): (37.7170, 126.7470, "metro_non_seoul"),
    ("경기", "위례"): (37.4750, 127.1420, "metro_non_seoul"), ("경기", "다산"): (37.6240, 127.1520, "metro_non_seoul"),
    ("경기", "미사"): (37.5610, 127.1910, "metro_non_seoul"), ("경기", "광교"): (37.2908, 127.0496, "metro_non_seoul"),
    ("경기", "판교"): (37.3948, 127.1112, "metro_non_seoul"), ("경기", "분당"): (37.3827, 127.1189, "metro_non_seoul"),
    # 인천
    ("인천", "연수구"): (37.4102, 126.6783, "incheon"), ("인천", "서구"): (37.5454, 126.6760, "incheon"),
    ("인천", "미추홀구"): (37.4636, 126.6503, "incheon"), ("인천", "부평구"): (37.5074, 126.7219, "incheon"),
    ("인천", "남동구"): (37.4473, 126.7315, "incheon"), ("인천", "계양구"): (37.5374, 126.7377, "incheon"),
    ("인천", "중구"): (37.4738, 126.6216, "incheon"), ("인천", "동구"): (37.4739, 126.6432, "incheon"),
    ("인천", "송도"): (37.3860, 126.6450, "incheon"), ("인천", "검단"): (37.5960, 126.7120, "incheon"),
    ("인천", "청라"): (37.5340, 126.6520, "incheon"), ("인천", "영종"): (37.4930, 126.5310, "incheon"),
    # 부산
    ("부산", "해운대구"): (35.1631, 129.1636, "busan"), ("부산", "수영구"): (35.1456, 129.1132, "busan"),
    ("부산", "동래구"): (35.2049, 129.0837, "busan"), ("부산", "부산진구"): (35.1628, 129.0531, "busan"),
    ("부산", "연제구"): (35.1762, 129.0798, "busan"), ("부산", "남구"): (35.1365, 129.0843, "busan"),
    ("부산", "서구"): (35.0979, 129.0242, "busan"), ("부산", "사하구"): (35.1045, 128.9748, "busan"),
    ("부산", "북구"): (35.1972, 128.9903, "busan"), ("부산", "강서구"): (35.2122, 128.9806, "busan"),
    ("부산", "금정구"): (35.2429, 129.0924, "busan"), ("부산", "사상구"): (35.1526, 128.9912, "busan"),
    ("부산", "기장군"): (35.2446, 129.2223, "busan"), ("부산", "동구"): (35.1293, 129.0455, "busan"),
    ("부산", "중구"): (35.1066, 129.0323, "busan"), ("부산", "영도구"): (35.0912, 129.0679, "busan"),
    # 울산
    ("울산", "남구"): (35.5441, 129.3301, "ulsan"), ("울산", "중구"): (35.5695, 129.3328, "ulsan"),
    ("울산", "동구"): (35.5049, 129.4166, "ulsan"), ("울산", "북구"): (35.5826, 129.3612, "ulsan"),
    ("울산", "울주군"): (35.5222, 129.2423, "ulsan"),
    # 경남
    ("경남", "양산시"): (35.3350, 129.0372, "busan"), ("경남", "창원시"): (35.2280, 128.6811, "busan"),
    ("경남", "김해시"): (35.2285, 128.8894, "busan"), ("경남", "진주시"): (35.1802, 128.1076, "busan"),
    ("경남", "거제시"): (34.8806, 128.6211, "busan"),
    # 대전·세종
    ("대전", "서구"): (36.3554, 127.3838, "daejeon_sejong"), ("대전", "유성구"): (36.3622, 127.3563, "daejeon_sejong"),
    ("대전", "중구"): (36.3256, 127.4214, "daejeon_sejong"), ("대전", "동구"): (36.3120, 127.4548, "daejeon_sejong"),
    ("대전", "대덕구"): (36.3467, 127.4157, "daejeon_sejong"),
    ("세종", "세종시"): (36.4801, 127.2890, "daejeon_sejong"),
    # 대구·경북
    ("대구", "수성구"): (35.8581, 128.6306, "daegu"), ("대구", "달서구"): (35.8299, 128.5327, "daegu"),
    ("대구", "중구"): (35.8693, 128.6062, "daegu"), ("대구", "동구"): (35.8868, 128.6355, "daegu"),
    ("대구", "서구"): (35.8719, 128.5592, "daegu"), ("대구", "남구"): (35.8460, 128.5977, "daegu"),
    ("대구", "북구"): (35.8858, 128.5829, "daegu"), ("대구", "달성군"): (35.7746, 128.4314, "daegu"),
    ("경북", "구미시"): (36.1195, 128.3446, "daegu"), ("경북", "포항시"): (36.0190, 129.3435, "daegu"),
    ("경북", "경산시"): (35.8251, 128.7414, "daegu"), ("경북", "경주시"): (35.8562, 129.2247, "daegu"),
    ("경북", "안동시"): (36.5684, 128.7294, "daegu"),
    # 광주·전라
    ("광주", "남구"): (35.1329, 126.9024, "gwangju"), ("광주", "서구"): (35.1520, 126.8895, "gwangju"),
    ("광주", "북구"): (35.1742, 126.9120, "gwangju"), ("광주", "광산구"): (35.1396, 126.7936, "gwangju"),
    ("광주", "동구"): (35.1461, 126.9231, "gwangju"),
    ("전북", "전주시"): (35.8242, 127.1480, "gwangju"), ("전북", "군산시"): (35.9676, 126.7369, "gwangju"),
    ("전북", "익산시"): (35.9483, 126.9576, "gwangju"),
    ("전남", "여수시"): (34.7604, 127.6622, "gwangju"), ("전남", "순천시"): (34.9507, 127.4872, "gwangju"),
    ("전남", "광양시"): (34.9407, 127.6959, "gwangju"), ("전남", "목포시"): (34.8118, 126.3922, "gwangju"),
    # 충청·강원·제주
    ("충남", "천안시"): (36.8151, 127.1139, "etc"), ("충남", "아산시"): (36.7898, 127.0018, "etc"),
    ("충남", "서산시"): (36.7845, 126.4503, "etc"), ("충남", "당진시"): (36.8898, 126.6459, "etc"),
    ("충북", "청주시"): (36.6424, 127.4890, "etc"), ("충북", "충주시"): (36.9910, 127.9259, "etc"),
    ("강원", "춘천시"): (37.8813, 127.7298, "etc"), ("강원", "원주시"): (37.3422, 127.9202, "etc"),
    ("강원", "강릉시"): (37.7519, 128.8761, "etc"), ("강원", "속초시"): (38.2070, 128.5918, "etc"),
    ("제주", "제주시"): (33.4996, 126.5312, "etc"), ("제주", "서귀포시"): (33.2541, 126.5601, "etc"),
}

SIDO_DEFAULT_COORDS = {
    "서울": (37.5665, 126.9780, "seoul"),
    "경기": (37.2750, 127.0094, "metro_non_seoul"),
    "인천": (37.4563, 126.7052, "incheon"),
    "부산": (35.1796, 129.0756, "busan"),
    "울산": (35.5384, 129.3114, "ulsan"),
    "경남": (35.2280, 128.6811, "busan"),
    "대전": (36.3504, 127.3845, "daejeon_sejong"),
    "세종": (36.4801, 127.2890, "daejeon_sejong"),
    "대구": (35.8714, 128.6014, "daegu"),
    "경북": (36.1195, 128.3446, "daegu"),
    "광주": (35.1595, 126.8526, "gwangju"),
    "전북": (35.8242, 127.1480, "gwangju"),
    "전남": (34.9507, 127.4872, "gwangju"),
    "충남": (36.8151, 127.1139, "etc"),
    "충북": (36.6424, 127.4890, "etc"),
    "강원": (37.8813, 127.7298, "etc"),
    "제주": (33.4996, 126.5312, "etc"),
}

REGION_DEFAULT_COORDS = {
    "서울": (37.5665, 126.9780, "seoul"),
    "경기": (37.2750, 127.0094, "metro_non_seoul"),
    "인천": (37.4563, 126.7052, "incheon"),
    "대전·세종": (36.3504, 127.3845, "daejeon_sejong"),
    "충남": (36.8151, 127.1139, "etc"),
    "부산": (35.1796, 129.0756, "busan"),
    "대구": (35.8714, 128.6014, "daegu"),
    "광주": (35.1595, 126.8526, "gwangju"),
    "강원·제주": (37.8813, 127.7298, "etc"),
}


def load_manual_coords() -> dict:
    if not os.path.exists(MANUAL_COORDS_PATH):
        return {}
    try:
        with open(MANUAL_COORDS_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
        return data if isinstance(data, dict) else {}
    except Exception as e:
        log(f"  [경고] 수동 좌표 파일({MANUAL_COORDS_PATH}) 로드 실패: {e}")
        return {}


MANUAL_COORDS = load_manual_coords()


def http_get_json(url: str, headers: dict | None = None, timeout: int = 12):
    req = urllib.request.Request(url, headers=headers or {"User-Agent": "PassHomeUpdater/3.0"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read().decode("utf-8", errors="replace")
        return json.loads(raw)
    except urllib.error.HTTPError as e:
        snippet = ""
        try:
            snippet = e.read().decode("utf-8", errors="replace")[:180].replace("\n", " ")
        except Exception:
            pass
        raise RuntimeError(f"HTTP {e.code} {e.reason} {snippet}".strip()) from e


def build_odcloud_url(path: str, params: dict) -> str:
    key = urllib.parse.unquote(DATA_GO_KR_KEY)
    q = dict(params)
    q["serviceKey"] = key
    return f"https://api.odcloud.kr/api/{path}?{urllib.parse.urlencode(q)}"


def norm_date(val: str | None) -> str | None:
    if not val:
        return None
    s = re.sub(r"[^0-9]", "", str(val))
    if len(s) >= 8:
        return f"{s[:4]}-{s[4:6]}-{s[6:8]}"
    return None


def norm_region(raw_area: str, address: str = "") -> str:
    text = f"{raw_area or ''} {address or ''}".strip()
    for k, v in REGION_MAP.items():
        if text.startswith(k) or f" {k}" in text:
            return v
    return "경기"


def detect_exact_sido(address: str, raw_area: str = "", region: str = "") -> str:
    for text in (address, raw_area):
        t = str(text or "").strip()
        if not t:
            continue
        first = t.split()[0]
        if first in SIDO_FULL_MAP:
            return SIDO_FULL_MAP[first]
        for k, v in SIDO_FULL_MAP.items():
            if t.startswith(k):
                return v
    return str(region or "").split("·")[0]


# 2026년 화성특례시 신설구 및 특례시·신도시 별칭 정규화 맵
SIGUNGU_ALIAS_TO_BASE = {
    "동탄시": "화성시",
    "동탄구": "화성시",
    "만세구": "화성시",
    "효행구": "화성시",
    "병점구": "화성시",
}
NEW_GU_NAMES = ("동탄구", "만세구", "효행구", "병점구")


def normalize_admin_text(text: str) -> str:
    """'화성특례시' -> '화성시', 앞쪽 우편번호 제거, '동탄시' -> '화성시' 등 지오코딩용 행정명 정규화."""
    s = str(text or "").strip()
    # 앞쪽 우편번호([18454], (18454), 18454 ) 제거
    s = re.sub(r"^[\[\(]?\d{5}[\]\)]?\s*", "", s)
    # 특례시 -> 시 (화성특례시·수원특례시·용인특례시·고양특례시·창원특례시 등)
    s = re.sub(r"([가-힣]+)특례시", r"\1시", s)
    # '동탄시' 같은 비공식/신설 표기 -> '화성시'
    s = re.sub(r"\b동탄시\b", "화성시", s)
    return s.strip()


def detect_sigungu_dong(address: str, sido: str) -> tuple[str, str]:
    norm_addr = normalize_admin_text(address)
    cleaned = re.sub(r"[(),]", " ", norm_addr)
    tokens = [t for t in cleaned.split() if t]
    start_i = 1 if (tokens and tokens[0] in SIDO_FULL_MAP) else 0
    sigungu = ""
    if sido == "세종":
        sigungu = "세종시"
    elif start_i < len(tokens):
        t1 = tokens[start_i]
        if re.search(r"[시군구]$", t1):
            base_t1 = SIGUNGU_ALIAS_TO_BASE.get(t1, t1)
            sigungu = base_t1
            if base_t1.endswith("시") and start_i + 1 < len(tokens) and tokens[start_i + 1].endswith("구"):
                sigungu = f"{base_t1} {tokens[start_i + 1]}"
    dong = next((t for t in tokens[start_i:] if re.search(r"[동읍면리가]$", t) and not re.search(r"[시군구]$", t)), "")
    return sigungu, dong


def short_complex_name(name: str) -> str:
    s = re.sub(r"\([^)]*\)", "", name or "").strip()
    s = re.sub(r"\s+", " ", s)
    return s[:13] + ("…" if len(s) > 14 else "")


def format_manwon_eok(man: int) -> str:
    if man <= 0:
        return "공고문 확인"
    if man >= 10000:
        return f"{man / 10000:.2f}억"
    return f"{man:,}만"


def format_move_in(ym: str | None) -> str:
    s = re.sub(r"[^0-9]", "", str(ym or ""))
    if len(s) >= 6:
        return f"{s[:4]}년 {int(s[4:6])}월 예정"
    return "공고문 확인"


def infer_bucket(address: str, region: str, exact_sido: str = "") -> str:
    sido = exact_sido or detect_exact_sido(address, "", region)
    if sido == "울산" or "울산" in (address or ""):
        return "ulsan"
    return {
        "서울": "seoul",
        "경기": "metro_non_seoul",
        "인천": "incheon",
        "부산": "busan",
        "경남": "busan",
        "대전": "daejeon_sejong",
        "세종": "daejeon_sejong",
        "대구": "daegu",
        "경북": "daegu",
        "광주": "gwangju",
        "전남": "gwangju",
        "전북": "gwangju",
    }.get(sido, "etc")


def build_clean_address_candidates(address: str, sido: str, sigungu: str, dong: str) -> list[str]:
    """청약홈의 공급위치 문자열에서 카카오 주소 검색 성공률이 높은 후보들을 순서대로 추출."""
    raw = normalize_admin_text(address)
    if not raw:
        return []
    candidates = []

    def add_cand(s: str):
        s = re.sub(r"\s+", " ", s).strip(" ,.-")
        if len(s) >= 5 and s not in candidates:
            candidates.append(s)

    # 화성특례시 신설구(동탄구 등)가 카카오 주소 DB에 아직 구 행정체계(화성시 반송동)로만 남아 있는 경우 대비
    sg_no_new_gu = sigungu
    for ngu in NEW_GU_NAMES:
        sg_no_new_gu = sg_no_new_gu.replace(f" {ngu}", "").replace(ngu, "화성시").strip()

    no_paren = re.sub(r"\([^)]*\)", " ", raw)
    no_tail = re.sub(r"(외\s*\d+\s*필지.*|외\s*\d+\s*건.*|일원.*|일대.*|내\s*.*|번지\s*일원.*)", "", no_paren)
    no_tail = re.sub(r"\b[A-Za-z]{1,3}-?\d{1,3}(BL|블록|블럭)\b.*", "", no_tail, flags=re.IGNORECASE)
    no_tail = re.sub(r"번지\b", "", no_tail)
    add_cand(no_tail)

    # 신설 구명(동탄구·만세구·효행구·병점구) 제거 버전 우선 추가
    no_new_gu_tail = no_tail
    for ngu in NEW_GU_NAMES:
        if ngu in no_new_gu_tail:
            no_new_gu_tail = no_new_gu_tail.replace(ngu, " ")
    add_cand(no_new_gu_tail)

    m_jibun = re.search(r"([가-힣0-9]+(?:동|읍|면|리|가|로|길)\s*(?:산\s*)?\d+(?:-\d+)?)", no_paren)
    if m_jibun:
        prefix = " ".join(p for p in (sido, sg_no_new_gu) if p)
        add_cand(f"{prefix} {m_jibun.group(1)}")
        if sigungu != sg_no_new_gu:
            add_cand(f"{' '.join(p for p in (sido, sigungu) if p)} {m_jibun.group(1)}")

    for grp in re.findall(r"\(([^)]+)\)", raw):
        m_in = re.search(r"([가-힣0-9]+(?:동|읍|면|리|가)\s*(?:산\s*)?\d+(?:-\d+)?)", grp)
        if m_in:
            prefix = " ".join(p for p in (sido, sg_no_new_gu) if p)
            add_cand(f"{prefix} {m_in.group(1)}")

    add_cand(raw)
    return candidates[:6]


def kakao_doc_matches_region(doc: dict, sido: str, sigungu: str, strict_sigungu: bool = True) -> bool:
    if not sido:
        return True
    addr = normalize_admin_text(f"{doc.get('address_name', '')} {doc.get('road_address_name', '')}")
    if not addr.strip():
        return True
    sido_ok = sido in addr or any(k in addr for k, v in SIDO_FULL_MAP.items() if v == sido)
    if not sido_ok:
        return False
    if strict_sigungu and sigungu:
        sg_norm = normalize_admin_text(sigungu)
        sg_first = sg_norm.split()[0]
        sg_base = SIGUNGU_ALIAS_TO_BASE.get(sg_first, sg_first)
        if sg_base and sg_base not in addr:
            sg_short = re.sub(r"(특례시|[시군구])$", "", sg_base)
            if sg_short and sg_short not in addr:
                return False
    return True


def kakao_search_address_once(query: str, sido: str, sigungu: str) -> tuple[float, float] | None:
    if not KAKAO_REST_KEY or not query or cb_is_open("kakao"):
        return None
    try:
        q = urllib.parse.urlencode({"query": query, "size": "5"})
        data = http_get_json(
            f"https://dapi.kakao.com/v2/local/search/address.json?{q}",
            headers={"Authorization": f"KakaoAK {KAKAO_REST_KEY}"},
            timeout=5,
        )
        cb_record("kakao", True)
        docs = data.get("documents") or []
        # 1차: 시/도 + 시/군/구 모두 일치 우선
        for d in docs:
            if kakao_doc_matches_region(d, sido, sigungu, strict_sigungu=True):
                return float(d["y"]), float(d["x"])
        # 2차: 행정구역 개편(특례시·신설구·동탄시 등)으로 시/군/구 표기만 다를 때 시/도 일치 결과 채택
        for d in docs:
            if kakao_doc_matches_region(d, sido, sigungu, strict_sigungu=False):
                return float(d["y"]), float(d["x"])
    except Exception as e:
        cb_record("kakao", False, e)
    return None


def kakao_search_keyword_once(query: str, sido: str, sigungu: str) -> tuple[float, float] | None:
    if not KAKAO_REST_KEY or not query or cb_is_open("kakao"):
        return None
    try:
        q = urllib.parse.urlencode({"query": query, "size": "10"})
        data = http_get_json(
            f"https://dapi.kakao.com/v2/local/search/keyword.json?{q}",
            headers={"Authorization": f"KakaoAK {KAKAO_REST_KEY}"},
            timeout=5,
        )
        cb_record("kakao", True)
        valid_docs = []
        for d in (data.get("documents") or []):
            pname = str(d.get("place_name") or "")
            cat = str(d.get("category_name") or "")
            if any(bad in pname or bad in cat for bad in EXCLUDED_PLACE_WORDS):
                continue
            valid_docs.append(d)
        for d in valid_docs:
            if kakao_doc_matches_region(d, sido, sigungu, strict_sigungu=True):
                return float(d["y"]), float(d["x"])
        for d in valid_docs:
            if kakao_doc_matches_region(d, sido, sigungu, strict_sigungu=False):
                return float(d["y"]), float(d["x"])
    except Exception as e:
        cb_record("kakao", False, e)
    return None


def geocode_address(address: str, region: str, idx: int, name: str = "", raw_area: str = "", ann_id: str = "") -> dict:
    exact_sido = detect_exact_sido(address, raw_area, region)
    sigungu, dong = detect_sigungu_dong(address, exact_sido)
    bucket = infer_bucket(address, region, exact_sido)
    sg_no_new_gu = sigungu
    for ngu in NEW_GU_NAMES:
        sg_no_new_gu = sg_no_new_gu.replace(f" {ngu}", "").replace(ngu, "화성시").strip()

    # 0순위: 수동 확정 좌표 (scripts/manual_coords.json)
    if ann_id and ann_id in MANUAL_COORDS:
        mc = MANUAL_COORDS[ann_id]
        if isinstance(mc, dict) and mc.get("lat") is not None and mc.get("lng") is not None:
            record_geo_stat("manual")
            return {
                "lat": round(float(mc["lat"]), 5),
                "lng": round(float(mc["lng"]), 5),
                "bucket": mc.get("bucket") or bucket,
                "source": "manual",
            }

    if KAKAO_REST_KEY and not cb_is_open("kakao"):
        # 1순위: 정제된 지번/도로명 주소로 카카오 주소 검색
        for cand in build_clean_address_candidates(address, exact_sido, sigungu, dong):
            hit = kakao_search_address_once(cand, exact_sido, sigungu)
            if hit:
                record_geo_stat("kakao_addr")
                return {"lat": round(hit[0], 5), "lng": round(hit[1], 5), "bucket": bucket, "source": "kakao_addr"}

        # 2순위: 단지명 / 택지지구+블록명으로 카카오 키워드 검색 (모델하우스·홍보관 자동 제외 + 시/도 검증)
        clean_name = re.sub(r"\([^)]*\)", "", str(name or "")).strip()
        kw_queries = []
        if clean_name:
            for q in (
                " ".join(p for p in (exact_sido, sg_no_new_gu.split()[0] if sg_no_new_gu else "", clean_name) if p),
                " ".join(p for p in (exact_sido, dong, clean_name) if p),
                " ".join(p for p in (exact_sido, clean_name) if p),
            ):
                if q and q not in kw_queries:
                    kw_queries.append(q)
        if address and any(tag in address.upper() for tag in ("BL", "블록", "블럭", "지구", "공구")):
            q_bl = re.sub(r"\([^)]*\)", " ", normalize_admin_text(address)).replace("일원", "").strip()
            if q_bl and q_bl not in kw_queries:
                kw_queries.append(q_bl)
        for kw in kw_queries:
            hit = kakao_search_keyword_once(kw, exact_sido, sigungu)
            if hit:
                record_geo_stat("kakao_kw")
                return {"lat": round(hit[0], 5), "lng": round(hit[1], 5), "bucket": bucket, "source": "kakao_kw"}

        # 3순위: 행정동(시도 + 시군구 + 동/읍/면) 중심 좌표 (신설구 제거본 포함)
        if dong:
            dong_candidates = [
                " ".join(p for p in (exact_sido, sg_no_new_gu, dong) if p),
                " ".join(p for p in (exact_sido, dong) if p),
            ]
            for dq in dict.fromkeys(dong_candidates):
                hit = kakao_search_address_once(dq, exact_sido, sigungu)
                if hit:
                    record_geo_stat("kakao_dong")
                    return {"lat": round(hit[0], 5), "lng": round(hit[1], 5), "bucket": bucket, "source": "kakao_dong"}

    # 4순위: (시/도, 시/군/구 · 신도시) 튜플 기반 안전 폴백 (동명 구 충돌 원천 차단)
    search_text = f"{address or ''} {name or ''}"
    sg_first = sg_no_new_gu.split()[0] if sg_no_new_gu else ""
    matched = None
    # 신도시/신설구(예: 동탄·고덕·송도·검단)가 명시돼 있으면 시 전체 중심보다 우선 적용
    if exact_sido:
        for (s_key, d_key), coords in DISTRICT_COORDS_BY_SIDO.items():
            if s_key == exact_sido and d_key in ("동탄구", "동탄시", "동탄", "병점구", "고덕", "운정", "위례", "다산", "미사", "광교", "판교", "분당", "송도", "검단", "청라", "영종"):
                if d_key in search_text:
                    matched = coords
                    break
    if not matched and exact_sido and sg_first and (exact_sido, sg_first) in DISTRICT_COORDS_BY_SIDO:
        matched = DISTRICT_COORDS_BY_SIDO[(exact_sido, sg_first)]
    if not matched and exact_sido and search_text:
        norm_search = normalize_admin_text(search_text)
        for (s_key, d_key), coords in DISTRICT_COORDS_BY_SIDO.items():
            if s_key == exact_sido and d_key in norm_search:
                matched = coords
                break

    if matched:
        base_lat, base_lng, bucket = matched
        record_geo_stat("fallback_district")
        src = "fallback_district"
    else:
        base_lat, base_lng, bucket = SIDO_DEFAULT_COORDS.get(
            exact_sido, REGION_DEFAULT_COORDS.get(region, (36.5, 127.8, "etc"))
        )
        record_geo_stat("fallback_region")
        src = "fallback_region"

    with _cb_lock:
        if len(_fallback_items) < 25:
            _fallback_items.append(f"  - [{src}] {ann_id} | {name} | 주소: {address}")

    jitter_lat = ((idx % 5) - 2) * 0.0025
    jitter_lng = (((idx // 5) % 5) - 2) * 0.0030
    return {
        "lat": round(base_lat + jitter_lat, 5),
        "lng": round(base_lng + jitter_lng, 5),
        "bucket": bucket,
        "source": src,
    }


def fetch_cheongyak_apt_models(pblanc_no: str, endpoint: str, cb_name: str) -> list[dict]:
    if cb_is_open(cb_name):
        return []
    try:
        url = build_odcloud_url(
            f"ApplyhomeInfoDetailSvc/v1/{endpoint}",
            {"page": 1, "perPage": 30, "cond[PBLANC_NO::EQ]": pblanc_no},
        )
        res = http_get_json(url, timeout=7)
        cb_record(cb_name, True)
        rows = res.get("data") or []
        out = []
        for r in rows:
            area_raw = str(r.get("HOUSE_TY") or r.get("MODEL_NO") or "84").strip()
            m_area = re.match(r"(\d+)", area_raw)
            area_label = f"{m_area.group(1)}㎡" if m_area else area_raw
            units = int(r.get("SUPLY_HSHLDCO") or 0) + int(r.get("SPSPLY_HSHLDCO") or 0)
            price_man = int(re.sub(r"[^0-9]", "", str(r.get("LTTOT_TOP_AMOUNT") or "0")) or "0")
            down_man = int(round(price_man * 0.1)) if price_man > 0 else 0
            out.append({
                "area": area_label,
                "units": max(1, units),
                "price": format_manwon_eok(price_man),
                "priceMan": price_man,
                "down": f"약 {format_manwon_eok(down_man)}" if down_man > 0 else "공고문 확인",
            })
        return out[:8]
    except Exception as e:
        cb_record(cb_name, False, e)
        return []


def build_apt_record(idx: int, r: dict) -> tuple[dict | None, str, dict | None]:
    pblanc_no = str(r.get("PBLANC_NO") or f"apt-{idx}")
    name = str(r.get("HOUSE_NM") or "분양 단지").strip()
    raw_area = str(r.get("SUBSCRPT_AREA_CODE_NM") or "")
    address = str(r.get("HSSPLY_ADRES") or raw_area).strip()
    region = norm_region(raw_area, address)
    total_units = int(r.get("TOT_SUPLY_HSHLDCO") or 0)
    is_price_cap = str(r.get("PARCPRC_ULS_AT") or "").upper() == "Y"
    is_spec = str(r.get("SPECLT_RDN_EARTH_AT") or "").upper() == "Y"
    move_in = format_move_in(r.get("MVN_PREARNGE_YM"))
    source_url = str(r.get("PBLANC_URL") or "https://www.applyhome.co.kr").strip()

    schedules = []
    d_notice = norm_date(r.get("RCRIT_PBLANC_DE"))
    d_sp = norm_date(r.get("SPSPLY_RCEPT_BGNDE"))
    d_r1 = norm_date(r.get("GNRL_RNK1_CRSPAREA_RCPTDE")) or norm_date(r.get("RCEPT_BGNDE"))
    d_r2 = norm_date(r.get("GNRL_RNK2_CRSPAREA_RCPTDE"))
    d_win = norm_date(r.get("PRZWNER_PRESNATN_DE"))

    if d_notice:
        schedules.append({"phase": "notice", "date": d_notice, "note": "입주자 모집공고"})
    if d_sp:
        schedules.append({"phase": "special", "date": d_sp, "note": "특별공급 접수"})
    if d_r1:
        schedules.append({"phase": "rank1", "date": d_r1, "note": "일반공급 1순위 접수"})
    if d_r2:
        schedules.append({"phase": "rank2", "date": d_r2, "note": "일반공급 2순위 접수"})
    if d_win:
        schedules.append({"phase": "winner", "date": d_win, "note": "당첨자 발표"})
    if not schedules:
        return None, "", None

    models = fetch_cheongyak_apt_models(pblanc_no, "getAPTLttotPblancMdl", "mdl_apt")
    valid_prices = [m["priceMan"] for m in models if m.get("priceMan", 0) > 0]
    if valid_prices:
        lo, hi = min(valid_prices), max(valid_prices)
        price_headline = (
            f"{format_manwon_eok(lo)} ~ {format_manwon_eok(hi)}"
            if lo != hi
            else f"최고 {format_manwon_eok(hi)}"
        )
    else:
        price_headline = "모집공고문 확인"

    types = [
        {"area": m["area"], "units": m["units"], "price": m["price"], "down": m["down"]}
        for m in models
    ] or [{"area": "전용 84㎡", "units": max(1, total_units), "price": "공고문 확인", "down": "공고문 확인"}]

    keywords = [{"text": "자동갱신", "tone": "emerald"}]
    if is_price_cap:
        keywords.append({"text": "분상제적용", "tone": "blue"})
    if is_spec:
        keywords.append({"text": "투기과열지구", "tone": "rose"})
    else:
        keywords.append({"text": "비규제지역", "tone": "blue"})
    if total_units >= 500:
        keywords.append({"text": f"{total_units:,}세대", "tone": "violet"})

    ann_id = f"apt-{pblanc_no}"
    ann = {
        "id": ann_id,
        "sourceLabel": "실공고 · 청약홈 API",
        "sourceUrl": source_url,
        "name": name,
        "shortName": short_complex_name(name),
        "region": region,
        "district": address,
        "supplyCategory": "민영 · 투기과열" if is_spec else ("민영 · 분상제" if is_price_cap else "민영 · 비규제"),
        "totalUnits": total_units,
        "generalUnits": total_units,
        "moveIn": move_in,
        "priceHeadline": price_headline,
        "keywords": keywords,
        "summaryLines": [
            f"{address}에 공급되는 총 {total_units:,}세대 청약홈 공식 공고입니다.",
            f"대표 분양가: {price_headline} · 입주 예정: {move_in}",
            "정확한 전매제한·실거주의무·발코니 확장비 및 세부 자격은 청약홈 원문 모집공고문을 반드시 확인하세요.",
        ],
        "types": types,
        "schedules": schedules,
    }
    coord = geocode_address(address, region, idx, name=name, raw_area=raw_area, ann_id=ann_id)
    return ann, ann_id, coord


def build_rem_record(idx: int, r: dict) -> tuple[dict | None, str, dict | None]:
    pblanc_no = str(r.get("PBLANC_NO") or f"rem-{idx}")
    name = str(r.get("HOUSE_NM") or "무순위 단지").strip()
    address = str(r.get("HSSPLY_ADRES") or "").strip()
    region = norm_region("", address)
    total_units = int(r.get("TOT_SUPLY_HSHLDCO") or 1)
    move_in = format_move_in(r.get("MVN_PREARNGE_YM"))
    source_url = str(r.get("PBLANC_URL") or "https://www.applyhome.co.kr").strip()

    schedules = []
    d_notice = norm_date(r.get("RCRIT_PBLANC_DE"))
    d_unrank = norm_date(r.get("SUBSCRPT_RCEPT_BGNDE")) or norm_date(r.get("GNRL_RCEPT_BGNDE"))
    d_win = norm_date(r.get("PRZWNER_PRESNATN_DE"))
    if d_notice:
        schedules.append({"phase": "notice", "date": d_notice, "note": "무순위 모집공고"})
    if d_unrank:
        schedules.append({"phase": "unranked", "date": d_unrank, "note": "무순위·잔여세대 접수"})
    if d_win:
        schedules.append({"phase": "winner", "date": d_win, "note": "당첨자 발표"})
    if not schedules:
        return None, "", None

    models = fetch_cheongyak_apt_models(pblanc_no, "getRemndrLttotPblancMdl", "mdl_rem")
    valid_prices = [m["priceMan"] for m in models if m.get("priceMan", 0) > 0]
    price_headline = (
        f"{format_manwon_eok(min(valid_prices))} ~ {format_manwon_eok(max(valid_prices))}"
        if len(valid_prices) > 1 and min(valid_prices) != max(valid_prices)
        else (f"{format_manwon_eok(valid_prices[0])} ({total_units}세대)" if valid_prices else f"무순위 {total_units}세대 (원문 확인)")
    )
    types = [
        {"area": m["area"], "units": m["units"], "price": m["price"], "down": m["down"]}
        for m in models
    ] or [{"area": "공고문 확인", "units": max(1, total_units), "price": "원문 확인", "down": "원문 확인"}]

    ann_id = f"rem-{pblanc_no}"
    ann = {
        "id": ann_id,
        "sourceLabel": "실공고 · 청약홈 무순위",
        "sourceUrl": source_url,
        "name": f"{name} (무순위)",
        "shortName": short_complex_name(f"{name} 줍줍"),
        "region": region,
        "district": address or region,
        "supplyCategory": "무순위 · 사후/잔여",
        "totalUnits": total_units,
        "generalUnits": total_units,
        "moveIn": move_in,
        "priceHeadline": price_headline,
        "keywords": [
            {"text": "무순위줍줍", "tone": "rose"},
            {"text": "통장불필요", "tone": "emerald"},
            {"text": "자동갱신", "tone": "blue"},
        ],
        "summaryLines": [
            f"{address} 무순위·잔여세대 {total_units}세대 공식 공고입니다.",
            f"공급 조건: {price_headline} · 입주 예정: {move_in}",
            "무순위 공고별 거주지 제한·무주택 요건·잔금 일정이 다르니 청약홈 원문을 꼭 확인하세요.",
        ],
        "types": types,
        "schedules": schedules,
    }
    coord = geocode_address(address, region, idx + 50, name=name, raw_area="", ann_id=ann_id)
    return ann, ann_id, coord


def fetch_cheongyak_sales() -> tuple[list[dict], dict]:
    announcements = []
    coords = {}

    t0 = time.monotonic()
    log("[1/3] 청약홈 일반 APT 공고 목록 조회 중...")
    try:
        url = build_odcloud_url(
            "ApplyhomeInfoDetailSvc/v1/getAPTLttotPblancDetail",
            {"page": 1, "perPage": 40, "cond[RCRIT_PBLANC_DE::GTE]": SINCE_STR},
        )
        res = http_get_json(url, timeout=12)
        rows = res.get("data") or []
        log(f"[청약홈 APT] {len(rows)}건 수신 ({time.monotonic() - t0:.1f}s)")
    except Exception as e:
        log(f"[경고] 청약홈 APT 조회 실패 ({time.monotonic() - t0:.1f}s): {e}")
        rows = []

    if rows:
        t1 = time.monotonic()
        results_by_idx = {}
        with ThreadPoolExecutor(max_workers=MAX_WORKERS) as ex:
            futs = {ex.submit(build_apt_record, idx, r): idx for idx, r in enumerate(rows)}
            for fut in as_completed(futs):
                idx = futs[fut]
                try:
                    results_by_idx[idx] = fut.result()
                except Exception as e:
                    log(f"  [경고] APT 항목 #{idx} 처리 오류: {e}")
        for idx in sorted(results_by_idx.keys()):
            ann, ann_id, coord = results_by_idx[idx]
            if ann and ann_id and coord:
                announcements.append(ann)
                coords[ann_id] = coord
        log(f"  -> APT 세부 분양가·좌표 병렬 처리 완료: {len(announcements)}건 ({time.monotonic() - t1:.1f}s)")

    t2 = time.monotonic()
    log("[2/3] 청약홈 무순위·잔여 공고 목록 조회 중...")
    try:
        url = build_odcloud_url(
            "ApplyhomeInfoDetailSvc/v1/getRemndrLttotPblancDetail",
            {"page": 1, "perPage": 20, "cond[RCRIT_PBLANC_DE::GTE]": SINCE_STR},
        )
        res = http_get_json(url, timeout=12)
        rem_rows = res.get("data") or []
        log(f"[청약홈 무순위] {len(rem_rows)}건 수신 ({time.monotonic() - t2:.1f}s)")
    except Exception as e:
        log(f"[경고] 청약홈 무순위 조회 실패 ({time.monotonic() - t2:.1f}s): {e}")
        rem_rows = []

    if rem_rows:
        t3 = time.monotonic()
        rem_by_idx = {}
        with ThreadPoolExecutor(max_workers=MAX_WORKERS) as ex:
            futs = {ex.submit(build_rem_record, idx, r): idx for idx, r in enumerate(rem_rows)}
            for fut in as_completed(futs):
                idx = futs[fut]
                try:
                    rem_by_idx[idx] = fut.result()
                except Exception as e:
                    log(f"  [경고] 무순위 항목 #{idx} 처리 오류: {e}")
        rem_added = 0
        for idx in sorted(rem_by_idx.keys()):
            ann, ann_id, coord = rem_by_idx[idx]
            if ann and ann_id and coord:
                announcements.append(ann)
                coords[ann_id] = coord
                rem_added += 1
        log(f"  -> 무순위 세부 분양가·좌표 병렬 처리 완료: {rem_added}건 ({time.monotonic() - t3:.1f}s)")

    return announcements, coords


def build_lh_record(idx: int, r: dict) -> tuple[dict | None, str, dict | None]:
    pan_id = str(r.get("PAN_ID") or f"lh-{idx}")
    title = str(r.get("PAN_NM") or "").strip()
    ais_nm = str(r.get("AIS_TP_CD_NM") or "공공임대").strip()
    if not any(k in f"{title} {ais_nm}" for k in ("행복", "국민임대", "통합공공", "영구임대", "장기전세")):
        return None, "", None
    raw_area = str(r.get("CNP_CD_NM") or "")
    region = norm_region(raw_area, title)
    d_notice = norm_date(r.get("PAN_NT_ST_DT"))
    d_close = norm_date(r.get("CLSG_DT"))
    dtl_url = str(r.get("DTL_URL") or "https://apply.lh.or.kr").strip()

    rental_type = (
        "행복주택" if "행복" in f"{title} {ais_nm}"
        else "국민임대" if "국민임대" in f"{title} {ais_nm}"
        else "장기전세" if "장기전세" in f"{title} {ais_nm}"
        else "통합공공임대" if "통합공공" in f"{title} {ais_nm}"
        else "공공임대"
    )
    schedules = []
    if d_notice:
        schedules.append({"phase": "notice", "date": d_notice, "note": "LH 공고 게시"})
    if d_close:
        schedules.append({"phase": "rental", "date": d_close, "note": "LH 임대 접수 마감"})
    if not schedules:
        return None, "", None

    ann_id = f"lh-{pan_id}"
    rental = {
        "id": ann_id,
        "supplyKind": "rental",
        "rentalType": rental_type,
        "provider": "LH 한국토지주택공사",
        "sourceLabel": "실공고 · LH API",
        "sourceUrl": dtl_url,
        "name": title,
        "shortName": short_complex_name(title),
        "region": region,
        "district": f"{raw_area} (상세 위치 공고문 참조)".strip(),
        "supplyCategory": f"공공임대 · {rental_type}",
        "totalUnits": 0,
        "generalUnits": 0,
        "moveIn": "공고문 확인",
        "priceHeadline": "임대보증금·월임대료 LH 원문 확인",
        "eligibleTiers": ["youth", "newlywed", "singleParent", "general", "senior"],
        "incomeStandardType": "urban",
        "incomeLimitPct": 100 if rental_type == "행복주택" else 70,
        "downRatio": 0.20,
        "stayPeriodText": "행복 최장 10~14년 · 국민/통합 최장 30년",
        "allowWorkRegion": rental_type == "행복주택",
        "requireSubAccount": False,
        "keywords": [
            {"text": rental_type, "tone": "blue"},
            {"text": "자동갱신", "tone": "emerald"},
        ],
        "summaryLines": [
            f"LH청약플러스 공식 등록 {rental_type} 공고({raw_area})입니다.",
            "세부 공급호수·보증금 전환 한도·자격 기준은 LH 원문 공고문을 확인해 주세요.",
        ],
        "types": [{"area": "공고문 확인", "units": 1, "price": "LH 원문 확인", "down": "보증금 20%"}],
        "schedules": schedules,
    }
    coord = geocode_address(f"{raw_area} {title}", region, idx + 100, name=title, raw_area=raw_area, ann_id=ann_id)
    return rental, ann_id, coord


def fetch_lh_rentals() -> tuple[list[dict], dict]:
    rentals = []
    coords = {}
    t0 = time.monotonic()
    log("[3/3] LH 공공임대 공고 목록 조회 중...")
    try:
        key = urllib.parse.unquote(DATA_GO_KR_KEY)
        params = urllib.parse.urlencode({
            "serviceKey": key,
            "PG_SZ": "30",
            "PAGE": "1",
            "PAN_NT_ST_DT": SINCE_COMPACT,
            "CLSG_DT": (NOW_KST + timedelta(days=90)).strftime("%Y%m%d"),
        })
        url = f"https://apis.data.go.kr/B552555/lhLeaseNoticeInfo1/lhLeaseNoticeInfo1?{params}"
        res = http_get_json(url, timeout=12)
        rows = []
        if isinstance(res, list):
            for part in res:
                if isinstance(part, dict) and isinstance(part.get("dsList"), list):
                    rows = part["dsList"]
                    break
        elif isinstance(res, dict):
            rows = res.get("dsList") or res.get("data") or []
        log(f"[LH 임대공고] {len(rows)}건 수신 ({time.monotonic() - t0:.1f}s)")
    except Exception as e:
        log(f"[경고] LH 임대공고 조회 실패 ({time.monotonic() - t0:.1f}s): {e}")
        rows = []

    if rows:
        t1 = time.monotonic()
        lh_by_idx = {}
        with ThreadPoolExecutor(max_workers=MAX_WORKERS) as ex:
            futs = {ex.submit(build_lh_record, idx, r): idx for idx, r in enumerate(rows[:18])}
            for fut in as_completed(futs):
                idx = futs[fut]
                try:
                    lh_by_idx[idx] = fut.result()
                except Exception as e:
                    log(f"  [경고] LH 항목 #{idx} 처리 오류: {e}")
        for idx in sorted(lh_by_idx.keys()):
            rental, ann_id, coord = lh_by_idx[idx]
            if rental and ann_id and coord:
                rentals.append(rental)
                coords[ann_id] = coord
        log(f"  -> LH 임대 좌표 병렬 처리 완료: {len(rentals)}건 ({time.monotonic() - t1:.1f}s)")

    return rentals, coords


def main():
    t_start = time.monotonic()
    if not DATA_GO_KR_KEY:
        log("[안내] DATA_GO_KR_API_KEY 환경변수가 설정되지 않아 갱신을 건너뜁니다.")
        sys.exit(0)

    log(f"=== 패스홈 공고 자동 갱신 시작 ({UPDATED_AT_STR}, 조회 시작일: {SINCE_STR}) ===")
    log(f"  API 키 상태: 공공데이터포털=설정됨 / 카카오REST={'설정됨' if KAKAO_REST_KEY else '미설정'}")
    announcements, sale_coords = fetch_cheongyak_sales()
    rentals, rental_coords = fetch_lh_rentals()

    if len(announcements) == 0 and len(rentals) == 0:
        log("[보호장치] 수집된 공고가 0건이므로 기존 live_data.js를 보존합니다.")
        sys.exit(0)

    merged_coords = {**sale_coords, **rental_coords}
    payload = {
        "updatedDate": TODAY_STR,
        "updatedAt": UPDATED_AT_STR,
        "announcements": announcements,
        "rentals": rentals,
        "coords": merged_coords,
    }

    js_content = (
        f"// Auto-generated by scripts/update_announcements.py at {UPDATED_AT_STR}\n"
        f"window.PASSHOME_LIVE_DATA = {json.dumps(payload, ensure_ascii=False, indent=2)};\n"
    )
    with open(OUTPUT_PATH, "w", encoding="utf-8", newline="\n") as f:
        f.write(js_content)

    log(
        f"[좌표 정확도 요약] 수동={_geo_stats['manual']} / 카카오주소={_geo_stats['kakao_addr']} / "
        f"카카오키워드={_geo_stats['kakao_kw']} / 행정동={_geo_stats['kakao_dong']} / "
        f"시군구폴백={_geo_stats['fallback_district']} / 시도폴백={_geo_stats['fallback_region']}"
    )
    if _fallback_items:
        log(f"[참고위치(폴백) 공고 목록 — {len(_fallback_items)}건]")
        for item_line in _fallback_items:
            log(item_line)
    log(
        f"[완료] {OUTPUT_PATH} 저장 완료 — 분양/무순위 {len(announcements)}건, 공공임대 {len(rentals)}건 "
        f"(총 소요 {time.monotonic() - t_start:.1f}초)"
    )


if __name__ == "__main__":
    main()
