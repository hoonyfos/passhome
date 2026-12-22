#!/usr/bin/env python3
"""
=====================================================================
패스홈(PASS HOME) 3일 자동 공고 갱신 파이프라인 (v2 — 병렬 고속화 · 실시간 로그)
- 수집 대상 1: 공공데이터포털 [한국부동산원 청약홈 분양정보 조회 서비스]
  * APT 분양정보 상세조회 (getAPTLttotPblancDetail)
  * APT 주택형별 분양가/세대수 (getAPTLttotPblancMdl)
  * APT 무순위/잔여세대 상세조회 (getRemndrLttotPblancDetail)
  * APT 무순위 주택형별 조회 (getRemndrLttotPblancMdl)
- 수집 대상 2: 공공데이터포털 [LH 분양임대공고문 조회 서비스]
  * 행복주택 · 국민임대 · 통합공공임대 · 장기전세 · 영구임대 공고
- 개선 사항:
  * ThreadPoolExecutor 병렬 호출로 실행 시간 대폭 단축 (수 분 → 20~60초)
  * 실시간 로그 출력(flush) + API 오류/타임아웃 연속 발생 시 자동 차단(Circuit Breaker)
- 출력 결과: 저장소 루트의 live_data.js 자동 덮어쓰기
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
MAX_WORKERS = int(os.environ.get("PASSHOME_MAX_WORKERS", "6"))

# 연속 타임아웃/실패 시 불필요한 대기를 막는 서킷 브레이커 상태
_cb_lock = threading.Lock()
_cb_failures = {"mdl_apt": 0, "mdl_rem": 0, "kakao": 0}
CB_LIMIT = 4


def log(msg: str):
    print(msg, flush=True)


def cb_is_open(name: str) -> bool:
    with _cb_lock:
        return _cb_failures.get(name, 0) >= CB_LIMIT


def cb_record(name: str, ok: bool):
    with _cb_lock:
        if ok:
            _cb_failures[name] = 0
        else:
            _cb_failures[name] = _cb_failures.get(name, 0) + 1
            if _cb_failures[name] == CB_LIMIT:
                log(f"  [서킷브레이커] '{name}' 연속 {CB_LIMIT}회 실패/지연 — 남은 건은 빠르게 폴백 처리합니다.")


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

DISTRICT_COORDS = {
    "강남구": (37.5172, 127.0473, "seoul"), "서초구": (37.4837, 127.0324, "seoul"),
    "송파구": (37.5145, 127.1059, "seoul"), "강동구": (37.5301, 127.1238, "seoul"),
    "마포구": (37.5663, 126.9014, "seoul"), "용산구": (37.5326, 126.9905, "seoul"),
    "성동구": (37.5634, 127.0369, "seoul"), "광진구": (37.5385, 127.0823, "seoul"),
    "동대문구": (37.5744, 127.0396, "seoul"), "중랑구": (37.6066, 127.0927, "seoul"),
    "성북구": (37.5894, 127.0167, "seoul"), "노원구": (37.6542, 127.0568, "seoul"),
    "은평구": (37.6027, 126.9291, "seoul"), "서대문구": (37.5791, 126.9368, "seoul"),
    "양천구": (37.5169, 126.8664, "seoul"), "강서구": (37.5509, 126.8495, "seoul"),
    "구로구": (37.4954, 126.8874, "seoul"), "영등포구": (37.5264, 126.8962, "seoul"),
    "동작구": (37.5124, 126.9393, "seoul"), "관악구": (37.4784, 126.9516, "seoul"),
    "수원시": (37.2636, 127.0286, "metro_non_seoul"), "성남시": (37.4200, 127.1267, "metro_non_seoul"),
    "용인시": (37.2411, 127.1776, "metro_non_seoul"), "화성시": (37.1995, 126.8312, "metro_non_seoul"),
    "평택시": (36.9921, 127.1129, "metro_non_seoul"), "고양시": (37.6584, 126.8320, "metro_non_seoul"),
    "부천시": (37.5034, 126.7660, "metro_non_seoul"), "안양시": (37.3943, 126.9568, "metro_non_seoul"),
    "과천시": (37.4292, 126.9876, "metro_non_seoul"), "하남시": (37.5393, 127.2148, "metro_non_seoul"),
    "남양주시": (37.6360, 127.2165, "metro_non_seoul"), "광명시": (37.4786, 126.8644, "metro_non_seoul"),
    "시흥시": (37.3800, 126.8030, "metro_non_seoul"), "김포시": (37.6152, 126.7156, "metro_non_seoul"),
    "파주시": (37.7600, 126.7800, "metro_non_seoul"), "의정부시": (37.7381, 127.0337, "metro_non_seoul"),
    "광주시": (37.4294, 127.2550, "metro_non_seoul"), "안산시": (37.3219, 126.8309, "metro_non_seoul"),
    "오산시": (37.1498, 127.0772, "metro_non_seoul"), "구리시": (37.5943, 127.1296, "metro_non_seoul"),
    "양주시": (37.7853, 127.0458, "metro_non_seoul"), "이천시": (37.2723, 127.4350, "metro_non_seoul"),
    "연수구": (37.4102, 126.6783, "incheon"), "서구": (37.5454, 126.6760, "incheon"),
    "미추홀구": (37.4636, 126.6503, "incheon"), "부평구": (37.5074, 126.7219, "incheon"),
    "남동구": (37.4473, 126.7315, "incheon"), "계양구": (37.5374, 126.7377, "incheon"),
    "해운대구": (35.1631, 129.1636, "busan"), "수영구": (35.1456, 129.1132, "busan"),
    "동래구": (35.2049, 129.0837, "busan"), "부산진구": (35.1628, 129.0531, "busan"),
    "남구": (35.1365, 129.0843, "busan"), "사하구": (35.1045, 128.9748, "busan"),
    "북구": (35.1972, 128.9903, "busan"), "강서구(부산)": (35.2122, 128.9806, "busan"),
    "울산": (35.5384, 129.3114, "ulsan"), "울주군": (35.5222, 129.2423, "ulsan"),
    "양산시": (35.3350, 129.0372, "busan"), "창원시": (35.2280, 128.6811, "busan"),
    "대전": (36.3504, 127.3845, "daejeon_sejong"), "유성구": (36.3622, 127.3563, "daejeon_sejong"),
    "세종": (36.4801, 127.2890, "daejeon_sejong"),
    "수성구": (35.8581, 128.6306, "daegu"), "달서구": (35.8299, 128.5327, "daegu"),
    "구미시": (36.1195, 128.3446, "daegu"), "포항시": (36.0190, 129.3435, "daegu"),
    "천안시": (36.8151, 127.1139, "etc"), "아산시": (36.7898, 127.0018, "etc"),
    "청주시": (36.6424, 127.4890, "etc"), "춘천시": (37.8813, 127.7298, "etc"),
    "원주시": (37.3422, 127.9202, "etc"), "제주시": (33.4996, 126.5312, "etc"),
}

REGION_DEFAULT_COORDS = {
    "서울": (37.5665, 126.9780, "seoul"),
    "경기": (37.3943, 127.1107, "metro_non_seoul"),
    "인천": (37.4563, 126.7052, "incheon"),
    "대전·세종": (36.3504, 127.3845, "daejeon_sejong"),
    "충남": (36.8151, 127.1139, "etc"),
    "부산": (35.1796, 129.0756, "busan"),
    "대구": (35.8714, 128.6014, "daegu"),
    "광주": (35.1595, 126.8526, "gwangju"),
    "강원·제주": (37.8813, 127.7298, "etc"),
}


def http_get_json(url: str, headers: dict | None = None, timeout: int = 12):
    req = urllib.request.Request(url, headers=headers or {"User-Agent": "PassHomeUpdater/2.0"})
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


def infer_bucket(address: str, region: str) -> str:
    if "울산" in (address or ""):
        return "ulsan"
    return {
        "서울": "seoul",
        "경기": "metro_non_seoul",
        "인천": "incheon",
        "부산": "busan",
        "대전·세종": "daejeon_sejong",
        "대구": "daegu",
        "광주": "gwangju",
    }.get(region, "etc")


def geocode_address(address: str, region: str, idx: int) -> dict:
    if KAKAO_REST_KEY and address and not cb_is_open("kakao"):
        cleaned = re.sub(r"\([^)]*\)", "", address).replace("일원", "").strip()
        for q_text in ([address, cleaned] if cleaned and cleaned != address else [address]):
            try:
                q = urllib.parse.urlencode({"query": q_text})
                data = http_get_json(
                    f"https://dapi.kakao.com/v2/local/search/address.json?{q}",
                    headers={"Authorization": f"KakaoAK {KAKAO_REST_KEY}"},
                    timeout=5,
                )
                cb_record("kakao", True)
                docs = data.get("documents") or []
                if docs:
                    lat = float(docs[0]["y"])
                    lng = float(docs[0]["x"])
                    return {"lat": round(lat, 5), "lng": round(lng, 5), "bucket": infer_bucket(address, region)}
            except Exception:
                cb_record("kakao", False)
                break

    base_lat, base_lng, bucket = REGION_DEFAULT_COORDS.get(region, (36.5, 127.8, "etc"))
    if address:
        if "울산" in address:
            base_lat, base_lng, bucket = DISTRICT_COORDS["울산"]
        else:
            for d_key, coords in DISTRICT_COORDS.items():
                if d_key in address:
                    base_lat, base_lng, bucket = coords
                    break
    jitter_lat = ((idx % 5) - 2) * 0.0045
    jitter_lng = (((idx // 5) % 5) - 2) * 0.0055
    return {
        "lat": round(base_lat + jitter_lat, 5),
        "lng": round(base_lng + jitter_lng, 5),
        "bucket": bucket,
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
    except Exception:
        cb_record(cb_name, False)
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
    coord = geocode_address(address, region, idx)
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
    coord = geocode_address(address, region, idx + 50)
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
    coord = geocode_address(f"{raw_area} {title}", region, idx + 100)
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
        f"[완료] {OUTPUT_PATH} 저장 완료 — 분양/무순위 {len(announcements)}건, 공공임대 {len(rentals)}건 "
        f"(총 소요 {time.monotonic() - t_start:.1f}초)"
    )


if __name__ == "__main__":
    main()
