/**
 * 패스홈(PASS HOME) 2026년 12월 분양 공고 18건 실조사 입지가치 데이터 (infra_data.js)
 * - data.js 분양·무순위 공고 18건 ID와 1:1 매칭 (sub_overlays) + 동적 폴백용 layers 포함
 * - 주변 실거래 비교가(2026년 하반기 기준) · 반경 500m/1km/3km 인프라·교통호재 반영
 * - 도보 시간·일부 중학교 배정 지표는 참고 추정치이며, 향후 자동 수집 스크립트(카카오맵/학교알리미)로 교체 가능
 */
window.INFRA_DATA = {
  "updated_at": "2026-12-22 12:15",
  "criteria": {
    "target_full_sido": [
      "서울",
      "경기",
      "인천",
      "부산",
      "대구",
      "대전",
      "광주",
      "울산"
    ],
    "target_major_cities": {
      "충남": [
        "천안"
      ],
      "경남": [
        "창원"
      ],
      "충북": [
        "청주"
      ]
    },
    "infra_radius_km": 1.0,
    "caution_zone_radius_km": 0.5,
    "transit_radius_km": 3.0,
    "academy_large_min": 100,
    "academy_small_min": 40,
    "min_households_filter": {
      "서울": 100,
      "경기": 200,
      "인천": 200,
      "부산": 300,
      "대구": 300,
      "대전": 300,
      "광주": 300,
      "울산": 300,
      "충남": 300,
      "충북": 300,
      "경남": 300
    },
    "metro_core_districts": {
      "부산": [
        "해운대구",
        "수영구",
        "동래구"
      ],
      "대구": [
        "수성구"
      ],
      "대전": [
        "서구",
        "유성구"
      ],
      "광주": [
        "남구"
      ],
      "울산": [
        "남구"
      ]
    },
    "major_city_core_areas": {
      "천안시": [
        "불당동",
        "불당1동",
        "불당2동"
      ],
      "창원시": [
        "성산구"
      ],
      "청주시": [
        "복대동",
        "가경동",
        "산남동",
        "분평동",
        "개신동",
        "율량동"
      ]
    },
    "nearby_apt_count": 3,
    "price_trend_months": 18,
    "route_provider": "researched_est"
  },
  "layers": {
    "subways": [
      {
        "name": "남부터미널역",
        "sido": "서울",
        "lines": [
          "3호선"
        ],
        "is_transfer": false,
        "lat": 37.485,
        "lng": 127.0162
      },
      {
        "name": "서울대벤처타운역",
        "sido": "서울",
        "lines": [
          "신림선"
        ],
        "is_transfer": false,
        "lat": 37.4721,
        "lng": 126.9344
      },
      {
        "name": "서원역",
        "sido": "서울",
        "lines": [
          "신림선"
        ],
        "is_transfer": false,
        "lat": 37.4785,
        "lng": 126.9331
      },
      {
        "name": "남한산성입구역",
        "sido": "경기",
        "lines": [
          "8호선"
        ],
        "is_transfer": false,
        "lat": 37.4516,
        "lng": 127.1597
      },
      {
        "name": "단대오거리역",
        "sido": "경기",
        "lines": [
          "8호선"
        ],
        "is_transfer": false,
        "lat": 37.4452,
        "lng": 127.1568
      },
      {
        "name": "신천역",
        "sido": "경기",
        "lines": [
          "서해선"
        ],
        "is_transfer": false,
        "lat": 37.4402,
        "lng": 126.7875
      },
      {
        "name": "테크노파크역",
        "sido": "인천",
        "lines": [
          "인천1호선"
        ],
        "is_transfer": false,
        "lat": 37.3822,
        "lng": 126.6565
      },
      {
        "name": "원동역",
        "sido": "부산",
        "lines": [
          "동해선"
        ],
        "is_transfer": false,
        "lat": 35.1962,
        "lng": 129.1158
      },
      {
        "name": "재송역",
        "sido": "부산",
        "lines": [
          "동해선"
        ],
        "is_transfer": false,
        "lat": 35.1892,
        "lng": 129.121
      },
      {
        "name": "서대신역",
        "sido": "부산",
        "lines": [
          "부산1호선"
        ],
        "is_transfer": false,
        "lat": 35.1109,
        "lng": 129.0122
      },
      {
        "name": "동대신역",
        "sido": "부산",
        "lines": [
          "부산1호선"
        ],
        "is_transfer": false,
        "lat": 35.1104,
        "lng": 129.0177
      },
      {
        "name": "양정역",
        "sido": "부산",
        "lines": [
          "부산1호선"
        ],
        "is_transfer": false,
        "lat": 35.1731,
        "lng": 129.0715
      },
      {
        "name": "장림역",
        "sido": "부산",
        "lines": [
          "부산1호선"
        ],
        "is_transfer": false,
        "lat": 35.0809,
        "lng": 128.9776
      },
      {
        "name": "신장림역",
        "sido": "부산",
        "lines": [
          "부산1호선"
        ],
        "is_transfer": false,
        "lat": 35.0744,
        "lng": 128.9772
      },
      {
        "name": "남춘천역",
        "sido": "강원",
        "lines": [
          "경춘선",
          "ITX-청춘"
        ],
        "is_transfer": false,
        "lat": 37.8641,
        "lng": 127.7238
      }
    ],
    "academies": [
      {
        "id": "acad_seocho",
        "sido": "서울",
        "sigungu": "서초구",
        "tier": "대형",
        "name": "교대·서초 학원가",
        "count": 165,
        "lat": 37.4912,
        "lng": 127.0155
      },
      {
        "id": "acad_sillim",
        "sido": "서울",
        "sigungu": "관악구",
        "tier": "소규모",
        "name": "신림·대학동 학원가",
        "count": 58,
        "lat": 37.4702,
        "lng": 126.9371
      },
      {
        "id": "acad_godeok",
        "sido": "경기",
        "sigungu": "평택시",
        "tier": "소규모",
        "name": "고덕 중심상가 학원가",
        "count": 64,
        "lat": 37.0448,
        "lng": 127.0445
      },
      {
        "id": "acad_dandae",
        "sido": "경기",
        "sigungu": "성남시 중원구",
        "tier": "소규모",
        "name": "단대오거리·금광 학원가",
        "count": 54,
        "lat": 37.4465,
        "lng": 127.1578
      },
      {
        "id": "acad_eungye",
        "sido": "경기",
        "sigungu": "시흥시",
        "tier": "소규모",
        "name": "은행·은계 중심 학원가",
        "count": 62,
        "lat": 37.4418,
        "lng": 126.8021
      },
      {
        "id": "acad_songdo5",
        "sido": "인천",
        "sigungu": "연수구",
        "tier": "소규모",
        "name": "송도 글로벌캠퍼스·5공구 학원가",
        "count": 72,
        "lat": 37.3768,
        "lng": 126.6538
      },
      {
        "id": "acad_doan",
        "sido": "대전",
        "sigungu": "서구",
        "tier": "소규모",
        "name": "도안·가수원 학원가",
        "count": 68,
        "lat": 36.3135,
        "lng": 127.3485
      },
      {
        "id": "acad_seongseong",
        "sido": "충남",
        "sigungu": "천안시 서북구",
        "tier": "소규모",
        "name": "성성지구 중심 학원가",
        "count": 48,
        "lat": 36.8415,
        "lng": 127.1235
      },
      {
        "id": "acad_banyeo",
        "sido": "부산",
        "sigungu": "해운대구",
        "tier": "소규모",
        "name": "반여·재송 학원가",
        "count": 46,
        "lat": 35.1968,
        "lng": 129.1265
      },
      {
        "id": "acad_daeshin",
        "sido": "부산",
        "sigungu": "서구",
        "tier": "소규모",
        "name": "대신동 학원가",
        "count": 45,
        "lat": 35.1142,
        "lng": 129.0162
      },
      {
        "id": "acad_yangjeong",
        "sido": "부산",
        "sigungu": "부산진구",
        "tier": "소규모",
        "name": "양정·시청 학원가",
        "count": 52,
        "lat": 35.1745,
        "lng": 129.0728
      },
      {
        "id": "acad_cheomdan2",
        "sido": "광주",
        "sigungu": "북구",
        "tier": "소규모",
        "name": "첨단2지구·신용동 학원가",
        "count": 58,
        "lat": 35.2172,
        "lng": 126.8648
      },
      {
        "id": "acad_hyeonggok",
        "sido": "경북",
        "sigungu": "구미시",
        "tier": "소규모",
        "name": "형곡동 구미 대표 학원가",
        "count": 78,
        "lat": 36.1128,
        "lng": 128.3375
      },
      {
        "id": "acad_toegye",
        "sido": "강원",
        "sigungu": "춘천시",
        "tier": "소규모",
        "name": "퇴계·남춘천 학원가",
        "count": 56,
        "lat": 37.8592,
        "lng": 127.7295
      }
    ],
    "elementary_schools": [
      {
        "name": "서울서초초등학교",
        "sido": "서울",
        "lat": 37.4879,
        "lng": 127.0176
      },
      {
        "name": "서울신중초등학교",
        "sido": "서울",
        "lat": 37.4822,
        "lng": 127.0112
      },
      {
        "name": "서울신우초등학교",
        "sido": "서울",
        "lat": 37.4705,
        "lng": 126.9332
      },
      {
        "name": "서울신성초등학교",
        "sido": "서울",
        "lat": 37.4765,
        "lng": 126.9378
      },
      {
        "name": "평택함박초등학교",
        "sido": "경기",
        "lat": 37.0451,
        "lng": 127.0482
      },
      {
        "name": "고덕초등학교",
        "sido": "경기",
        "lat": 37.0489,
        "lng": 127.0458
      },
      {
        "name": "성남동초등학교",
        "sido": "경기",
        "lat": 37.4526,
        "lng": 127.1618
      },
      {
        "name": "단남초등학교",
        "sido": "경기",
        "lat": 37.4488,
        "lng": 127.1628
      },
      {
        "name": "검바위초등학교",
        "sido": "경기",
        "lat": 37.4398,
        "lng": 126.7962
      },
      {
        "name": "은빛초등학교",
        "sido": "경기",
        "lat": 37.4435,
        "lng": 126.8038
      },
      {
        "name": "인천송명초등학교",
        "sido": "인천",
        "lat": 37.3772,
        "lng": 126.6552
      },
      {
        "name": "송도11공구 초교(예정)",
        "sido": "인천",
        "lat": 37.3752,
        "lng": 126.6648
      },
      {
        "name": "대전도솔초등학교",
        "sido": "대전",
        "lat": 36.3176,
        "lng": 127.3464
      },
      {
        "name": "대전흥도초등학교",
        "sido": "대전",
        "lat": 36.3212,
        "lng": 127.3422
      },
      {
        "name": "합강초등학교(5-1 신설예정)",
        "sido": "세종",
        "lat": 36.5168,
        "lng": 127.3242
      },
      {
        "name": "천안부대초등학교",
        "sido": "충남",
        "lat": 36.8482,
        "lng": 127.1332
      },
      {
        "name": "무정초등학교",
        "sido": "부산",
        "lat": 35.1964,
        "lng": 129.1258
      },
      {
        "name": "반여초등학교",
        "sido": "부산",
        "lat": 35.2012,
        "lng": 129.1268
      },
      {
        "name": "대신초등학교",
        "sido": "부산",
        "lat": 35.1168,
        "lng": 129.0148
      },
      {
        "name": "화랑초등학교",
        "sido": "부산",
        "lat": 35.1158,
        "lng": 129.0195
      },
      {
        "name": "양정초등학교",
        "sido": "부산",
        "lat": 35.1718,
        "lng": 129.0725
      },
      {
        "name": "양동초등학교",
        "sido": "부산",
        "lat": 35.1748,
        "lng": 129.0742
      },
      {
        "name": "효림초등학교",
        "sido": "부산",
        "lat": 35.0772,
        "lng": 128.9742
      },
      {
        "name": "장림초등학교",
        "sido": "부산",
        "lat": 35.0815,
        "lng": 128.9748
      },
      {
        "name": "삼남초등학교(인근)",
        "sido": "울산",
        "lat": 35.5478,
        "lng": 129.1415
      },
      {
        "name": "용두초등학교",
        "sido": "광주",
        "lat": 35.2212,
        "lng": 126.8688
      },
      {
        "name": "빛고을초등학교",
        "sido": "광주",
        "lat": 35.2178,
        "lng": 126.8615
      },
      {
        "name": "형곡초등학교",
        "sido": "경북",
        "lat": 36.1135,
        "lng": 128.3362
      },
      {
        "name": "형일초등학교",
        "sido": "경북",
        "lat": 36.1095,
        "lng": 128.3392
      },
      {
        "name": "남춘천초등학교",
        "sido": "강원",
        "lat": 37.8618,
        "lng": 127.7278
      },
      {
        "name": "남부초등학교",
        "sido": "강원",
        "lat": 37.8675,
        "lng": 127.7262
      }
    ],
    "middle_schools": [
      {
        "name": "서일중학교",
        "sido": "서울",
        "sigungu": "서초구",
        "lat": 37.4902,
        "lng": 127.0221,
        "achievement_avg": 92.4,
        "grads": 295,
        "sci_cnt": 3,
        "foreign_cnt": 14,
        "jasago_cnt": 11,
        "special_total": 28
      },
      {
        "name": "광신중학교",
        "sido": "서울",
        "sigungu": "관악구",
        "lat": 37.4718,
        "lng": 126.9298,
        "achievement_avg": 78.2,
        "grads": 185,
        "sci_cnt": 0,
        "foreign_cnt": 3,
        "jasago_cnt": 5,
        "special_total": 8
      },
      {
        "name": "민세중학교",
        "sido": "경기",
        "sigungu": "평택시",
        "lat": 37.0462,
        "lng": 127.0475,
        "achievement_avg": null,
        "grads": 220,
        "sci_cnt": 1,
        "foreign_cnt": 3,
        "jasago_cnt": 1,
        "special_total": 5
      },
      {
        "name": "성남동중학교",
        "sido": "경기",
        "sigungu": "성남시 중원구",
        "lat": 37.4534,
        "lng": 127.1626,
        "achievement_avg": 74.5,
        "grads": 198,
        "sci_cnt": 0,
        "foreign_cnt": 4,
        "jasago_cnt": 2,
        "special_total": 6
      },
      {
        "name": "은행중학교",
        "sido": "경기",
        "sigungu": "시흥시",
        "lat": 37.4375,
        "lng": 126.7998,
        "achievement_avg": 76.8,
        "grads": 212,
        "sci_cnt": 0,
        "foreign_cnt": 4,
        "jasago_cnt": 2,
        "special_total": 6
      },
      {
        "name": "인천박문중학교",
        "sido": "인천",
        "sigungu": "연수구",
        "lat": 37.3788,
        "lng": 126.6542,
        "achievement_avg": 89.5,
        "grads": 248,
        "sci_cnt": 2,
        "foreign_cnt": 11,
        "jasago_cnt": 8,
        "special_total": 21
      },
      {
        "name": "대전도안중학교",
        "sido": "대전",
        "sigungu": "서구",
        "lat": 36.3145,
        "lng": 127.3498,
        "achievement_avg": 85.4,
        "grads": 265,
        "sci_cnt": 1,
        "foreign_cnt": 6,
        "jasago_cnt": 4,
        "special_total": 11
      },
      {
        "name": "합강중학교(5-1 신설예정)",
        "sido": "세종",
        "sigungu": "세종시",
        "lat": 36.5162,
        "lng": 127.3235,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "장산중학교",
        "sido": "부산",
        "sigungu": "해운대구",
        "lat": 35.1986,
        "lng": 129.1228,
        "achievement_avg": 81.2,
        "grads": 195,
        "sci_cnt": 1,
        "foreign_cnt": 4,
        "jasago_cnt": 2,
        "special_total": 7
      },
      {
        "name": "대신중학교",
        "sido": "부산",
        "sigungu": "서구",
        "lat": 35.1172,
        "lng": 129.0172,
        "achievement_avg": 82.6,
        "grads": 188,
        "sci_cnt": 1,
        "foreign_cnt": 4,
        "jasago_cnt": 2,
        "special_total": 7
      },
      {
        "name": "동의중학교",
        "sido": "부산",
        "sigungu": "부산진구",
        "lat": 35.1682,
        "lng": 129.0738,
        "achievement_avg": 79.4,
        "grads": 175,
        "sci_cnt": 0,
        "foreign_cnt": 3,
        "jasago_cnt": 2,
        "special_total": 5
      },
      {
        "name": "장림여자중학교",
        "sido": "부산",
        "sigungu": "사하구",
        "lat": 35.0762,
        "lng": 128.9752,
        "achievement_avg": 73.1,
        "grads": 148,
        "sci_cnt": 0,
        "foreign_cnt": 2,
        "jasago_cnt": 1,
        "special_total": 3
      },
      {
        "name": "언양중학교(인근)",
        "sido": "울산",
        "sigungu": "울주군",
        "lat": 35.5592,
        "lng": 129.1335,
        "achievement_avg": 76.5,
        "grads": 190,
        "sci_cnt": 0,
        "foreign_cnt": 2,
        "jasago_cnt": 2,
        "special_total": 4
      },
      {
        "name": "용두중학교",
        "sido": "광주",
        "sigungu": "북구",
        "lat": 35.2205,
        "lng": 126.8698,
        "achievement_avg": 81.0,
        "grads": 215,
        "sci_cnt": 1,
        "foreign_cnt": 3,
        "jasago_cnt": 2,
        "special_total": 6
      },
      {
        "name": "형곡중학교",
        "sido": "경북",
        "sigungu": "구미시",
        "lat": 36.1148,
        "lng": 128.3385,
        "achievement_avg": 83.2,
        "grads": 225,
        "sci_cnt": 1,
        "foreign_cnt": 3,
        "jasago_cnt": 3,
        "special_total": 7
      },
      {
        "name": "남춘천중학교",
        "sido": "강원",
        "sigungu": "춘천시",
        "lat": 37.8612,
        "lng": 127.7292,
        "achievement_avg": 80.5,
        "grads": 218,
        "sci_cnt": 1,
        "foreign_cnt": 3,
        "jasago_cnt": 2,
        "special_total": 6
      }
    ],
    "hospitals": [
      {
        "name": "송도세브란스병원(공사중)",
        "grade": "상급종합예정",
        "sido": "인천",
        "lat": 37.3792,
        "lng": 126.6668
      },
      {
        "name": "동아대학교병원",
        "grade": "상급종합",
        "sido": "부산",
        "lat": 35.1198,
        "lng": 129.0178
      },
      {
        "name": "서울산보람병원(인근)",
        "grade": "종합병원",
        "sido": "울산",
        "lat": 35.5458,
        "lng": 129.1462
      },
      {
        "name": "차의과학대 구미차병원(인근)",
        "grade": "종합병원",
        "sido": "경북",
        "lat": 36.1138,
        "lng": 128.3432
      }
    ],
    "marts": [
      {
        "name": "세이브존 성남점",
        "brand": "세이브존",
        "sido": "경기",
        "lat": 37.4449,
        "lng": 127.1561
      },
      {
        "name": "롯데마트 시흥점",
        "brand": "롯데마트",
        "sido": "경기",
        "lat": 37.4395,
        "lng": 126.7932
      },
      {
        "name": "홈플러스 인천송도점",
        "brand": "홈플러스",
        "sido": "인천",
        "lat": 37.3818,
        "lng": 126.6578
      },
      {
        "name": "롯데마트 서대전점(인근)",
        "brand": "롯데마트",
        "sido": "대전",
        "lat": 36.3112,
        "lng": 127.349
      },
      {
        "name": "홈플러스 부산장림점",
        "brand": "홈플러스",
        "sido": "부산",
        "lat": 35.0752,
        "lng": 128.9768
      },
      {
        "name": "이마트 춘천점",
        "brand": "이마트",
        "sido": "강원",
        "lat": 37.8642,
        "lng": 127.7175
      },
      {
        "name": "롯데마트 춘천점",
        "brand": "롯데마트",
        "sido": "강원",
        "lat": 37.8615,
        "lng": 127.7248
      }
    ],
    "department_stores": [
      {
        "name": "현대프리미엄아울렛 송도점",
        "brand": "현대아울렛",
        "sido": "인천",
        "lat": 37.3816,
        "lng": 126.6584
      }
    ],
    "large_parks": [
      {
        "name": "우면산도시자연공원(예술의전당)",
        "sido": "서울",
        "area_sqm": 510000,
        "lat": 37.4786,
        "lng": 127.0132
      },
      {
        "name": "관악산생태공원·도림천",
        "sido": "서울",
        "area_sqm": 280000,
        "lat": 37.4668,
        "lng": 126.9422
      },
      {
        "name": "함박산중앙공원",
        "sido": "경기",
        "area_sqm": 671000,
        "lat": 37.0402,
        "lng": 127.048
      },
      {
        "name": "단대공원",
        "sido": "경기",
        "area_sqm": 135000,
        "lat": 37.4545,
        "lng": 127.1566
      },
      {
        "name": "희망대공원",
        "sido": "경기",
        "area_sqm": 115000,
        "lat": 37.4495,
        "lng": 127.1508
      },
      {
        "name": "은계호수공원",
        "sido": "경기",
        "area_sqm": 170000,
        "lat": 37.4465,
        "lng": 126.8065
      },
      {
        "name": "송도11공구 워터프론트(조성중)",
        "sido": "인천",
        "area_sqm": 320000,
        "lat": 37.3758,
        "lng": 126.6612
      },
      {
        "name": "도안갑천생태호수공원(인근)",
        "sido": "대전",
        "area_sqm": 431000,
        "lat": 36.3238,
        "lng": 127.3515
      },
      {
        "name": "금강·미호강 합강생태공원",
        "sido": "세종",
        "area_sqm": 380000,
        "lat": 36.5142,
        "lng": 127.3315
      },
      {
        "name": "성성호수공원",
        "sido": "충남",
        "area_sqm": 528140,
        "lat": 36.8462,
        "lng": 127.127
      },
      {
        "name": "수영강 수변공원",
        "sido": "부산",
        "area_sqm": 250000,
        "lat": 35.1955,
        "lng": 129.1172
      },
      {
        "name": "대신공원(구덕산)",
        "sido": "부산",
        "area_sqm": 340000,
        "lat": 35.1218,
        "lng": 129.0138
      },
      {
        "name": "태화강 상류 수변공원",
        "sido": "울산",
        "area_sqm": 180000,
        "lat": 35.5542,
        "lng": 129.1425
      },
      {
        "name": "금오산도립공원(금오지)",
        "sido": "경북",
        "area_sqm": 450000,
        "lat": 36.1145,
        "lng": 128.3238
      },
      {
        "name": "공지천 의암공원",
        "sido": "강원",
        "area_sqm": 290000,
        "lat": 37.8698,
        "lng": 127.7155
      }
    ],
    "caution_zones": [],
    "caution_single": [
      {
        "name": "신평장림일반산업단지(인접)",
        "category": "산업단지",
        "sido": "부산",
        "lat": 35.0785,
        "lng": 128.9632
      }
    ],
    "transit_projects": [
      {
        "line": "GTX-C",
        "station": "양재역",
        "sido": "서울",
        "status": "착공확정",
        "target_open": "2028년 이후",
        "note": "삼성·수원 광역급행 환승",
        "lat": 37.4841,
        "lng": 127.0341
      },
      {
        "line": "경부간선도로 지하화",
        "station": "양재~한남 구간",
        "sido": "서울",
        "status": "추진확정",
        "target_open": "2030년대 목표",
        "note": "상부 공원화 및 교통 분산",
        "lat": 37.492,
        "lng": 127.0265
      },
      {
        "line": "서부선 경전철",
        "station": "서울대입구역(연계)",
        "sido": "서울",
        "status": "실시협약추진",
        "target_open": "2030년대 목표",
        "note": "신촌·여의도 직결 노선",
        "lat": 37.4812,
        "lng": 126.9527
      },
      {
        "line": "난곡선 경전철",
        "station": "보라매공원역(환승)",
        "sido": "서울",
        "status": "예타추진",
        "target_open": "일정미정",
        "note": "신림선 환승 연계",
        "lat": 37.4932,
        "lng": 126.9182
      },
      {
        "line": "수원발 KTX·GTX-A/C 연장",
        "station": "평택지제역(인근)",
        "sido": "경기",
        "status": "공사중",
        "target_open": "2026~2028년 단계",
        "note": "SRT·1호선·KTX 복합환승센터",
        "lat": 37.0188,
        "lng": 127.0702
      },
      {
        "line": "위례신사선·위례삼동선",
        "station": "을지대·신구대역(추진)",
        "sido": "경기",
        "status": "예타·추진중",
        "target_open": "2030년대 목표",
        "note": "위례~성남 원도심~광주 삼동",
        "lat": 37.4608,
        "lng": 127.1642
      },
      {
        "line": "제2경인선·신구로선",
        "station": "은계역(추진)",
        "sido": "경기",
        "status": "예타·추진중",
        "target_open": "2030년대 목표",
        "note": "구로·목동 방향 서울 직결 추진",
        "lat": 37.446,
        "lng": 126.8045
      },
      {
        "line": "GTX-B",
        "station": "인천대입구역",
        "sido": "인천",
        "status": "착공확정",
        "target_open": "2030년 목표",
        "note": "여의도 20분대·서울역 30분대 직결",
        "lat": 37.386,
        "lng": 126.6395
      },
      {
        "line": "송도 내부순환 트램",
        "station": "송도11공구 정거장(계획)",
        "sido": "인천",
        "status": "계획추진",
        "target_open": "2030년대 목표",
        "note": "송도 11공구~인천대입구역 순환",
        "lat": 37.3762,
        "lng": 126.6645
      },
      {
        "line": "대전도시철도 2호선(트램)",
        "station": "도안·가수원 정거장(착공)",
        "sido": "대전",
        "status": "공사중",
        "target_open": "2028년 목표",
        "note": "대전 순환 수소트램",
        "lat": 36.3105,
        "lng": 127.3512
      },
      {
        "line": "세종 5·6생활권 외곽순환도로",
        "station": "합강~6생활권 연결(공사중)",
        "sido": "세종",
        "status": "공사중",
        "target_open": "2027년 하반기",
        "note": "오송역·세종정부청사 BRT 연계",
        "lat": 36.5235,
        "lng": 127.3112
      },
      {
        "line": "1호선 신설역",
        "station": "부성역(가칭)",
        "sido": "충남",
        "status": "착공확정",
        "target_open": "2029년 목표",
        "note": "천안 북부·부성지구 신설역",
        "lat": 36.8548,
        "lng": 127.1455
      },
      {
        "line": "만덕~센텀 도시고속화도로",
        "station": "센텀IC(공사중)",
        "sido": "부산",
        "status": "공사중",
        "target_open": "2026년 개통목표",
        "note": "대심도 지하도로 · 서부산~해운대 10분대",
        "lat": 35.1785,
        "lng": 129.1252
      },
      {
        "line": "센텀2지구 도시첨단산단",
        "station": "반여·반송권역(착공)",
        "sido": "부산",
        "status": "공사중",
        "target_open": "단계별 조성",
        "note": "해운대 첨단 일자리 배후지",
        "lat": 35.2145,
        "lng": 129.1365
      },
      {
        "line": "부산도시철도 송도선(트램)",
        "station": "자갈치~서대신 연계(추진)",
        "sido": "부산",
        "status": "계획추진",
        "target_open": "2030년대 목표",
        "note": "서부산 원도심 순환 노선",
        "lat": 35.0975,
        "lng": 129.0268
      },
      {
        "line": "부전~마산 복선전철",
        "station": "부전역(환승)",
        "sido": "부산",
        "status": "공사중",
        "target_open": "개통준비중",
        "note": "서면·창원·김해 광역철도 허브",
        "lat": 35.1645,
        "lng": 129.0601
      },
      {
        "line": "KTX·SRT 울산역 & 복합특화단지",
        "station": "KTX울산역",
        "sido": "울산",
        "status": "운영·개발중",
        "target_open": "복합환승·광역철도 추진",
        "note": "부산~양산~울산 광역철도(예타통과/추진)",
        "lat": 35.5515,
        "lng": 129.1385
      },
      {
        "line": "광주도시철도 2호선",
        "station": "첨단2·양산역(2단계 착공)",
        "sido": "광주",
        "status": "공사중",
        "target_open": "2029년 목표",
        "note": "광주 순환선 북구 첨단권역",
        "lat": 35.2138,
        "lng": 126.8685
      },
      {
        "line": "대경선(대구권 광역철도)",
        "station": "구미역",
        "sido": "경북",
        "status": "개통운영중",
        "target_open": "운영중",
        "note": "구미~대구~경산 40분대 광역철도",
        "lat": 36.1285,
        "lng": 128.3308
      },
      {
        "line": "동서고속화철도(춘천~속초)",
        "station": "춘천역(연계)",
        "sido": "강원",
        "status": "공사중",
        "target_open": "2027년 말 목표",
        "note": "용산~춘천~속초 KTX 직결",
        "lat": 37.8848,
        "lng": 127.7172
      },
      {
        "line": "GTX-B 춘천 연장",
        "station": "남춘천역(추진)",
        "sido": "강원",
        "status": "연장추진",
        "target_open": "2030년 이후",
        "note": "강원·춘천 수도권 급행 연계",
        "lat": 37.8641,
        "lng": 127.7238
      }
    ]
  },
  "sub_overlays": {
    "seocho-artpalace": {
      "apt_id": "seocho-artpalace",
      "apt_name": "서초 롯데캐슬 아트팰리스",
      "sido": "서울",
      "sigungu": "서초구",
      "dong": "서초동",
      "addr": "서울 서초구 서초동 1448번지",
      "sale_price_84": 117300,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 31,
          "transfers": 1,
          "straight_km": 9.7,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 29,
          "transfers": 1,
          "straight_km": 9.3,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 12,
          "transfers": 0,
          "straight_km": 1.7,
          "source": "estimated"
        }
      },
      "nearby_apts": [
        {
          "name": "서초그랑자이 (59㎡ 참고)",
          "build_year": 2021,
          "lat": 37.4882,
          "lng": 127.0246,
          "straight_m": 671,
          "walk_m": 839,
          "walk_min": 13,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 315000,
            "latest_jeonse": 145000,
            "latest_jeonse_ratio": 46.0,
            "sale_change_pct": 9.2,
            "jeonse_change_pct": 6.5,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -197700,
            "diff_pct": -62.8,
            "label": "주변 대비 저렴"
          }
        },
        {
          "name": "래미안리더스원 (59㎡ 참고)",
          "build_year": 2020,
          "lat": 37.4903,
          "lng": 127.0248,
          "straight_m": 843,
          "walk_m": 1054,
          "walk_min": 16,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 310000,
            "latest_jeonse": 140000,
            "latest_jeonse_ratio": 45.2,
            "sale_change_pct": 8.8,
            "jeonse_change_pct": 5.9,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -192700,
            "diff_pct": -62.2,
            "label": "주변 대비 저렴"
          }
        },
        {
          "name": "서초롯데캐슬프레지던트 (59㎡ 참고)",
          "build_year": 2014,
          "lat": 37.4865,
          "lng": 127.0132,
          "straight_m": 513,
          "walk_m": 641,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 205000,
            "latest_jeonse": 108000,
            "latest_jeonse_ratio": 52.7,
            "sale_change_pct": 6.4,
            "jeonse_change_pct": 5.1,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -87700,
            "diff_pct": -42.8,
            "label": "주변 대비 저렴"
          }
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "남부터미널역",
            "sido": "서울",
            "lines": [
              "3호선"
            ],
            "is_transfer": false,
            "lat": 37.485,
            "lng": 127.0162,
            "straight_m": 208,
            "walk_m": 260,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_seocho",
              "sido": "서울",
              "sigungu": "서초구",
              "tier": "대형",
              "name": "교대·서초 학원가",
              "count": 165,
              "lat": 37.4912,
              "lng": 127.0155,
              "straight_m": 780,
              "walk_m": 975,
              "walk_min": 15,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울서초초등학교",
            "sido": "서울",
            "lat": 37.4879,
            "lng": 127.0176,
            "straight_m": 375,
            "walk_m": 469,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "서울신중초등학교",
            "sido": "서울",
            "lat": 37.4822,
            "lng": 127.0112,
            "straight_m": 697,
            "walk_m": 871,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "서일중학교",
            "sido": "서울",
            "sigungu": "서초구",
            "lat": 37.4902,
            "lng": 127.0221,
            "achievement_avg": 92.4,
            "grads": 295,
            "sci_cnt": 3,
            "foreign_cnt": 14,
            "jasago_cnt": 11,
            "special_total": 28,
            "straight_m": 699,
            "walk_m": 874,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "우면산도시자연공원(예술의전당)",
            "sido": "서울",
            "area_sqm": 510000,
            "lat": 37.4786,
            "lng": 127.0132,
            "straight_m": 815,
            "walk_m": 1019,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-C",
            "station": "양재역",
            "sido": "서울",
            "status": "착공확정",
            "target_open": "2028년 이후",
            "note": "삼성·수원 광역급행 환승",
            "lat": 37.4841,
            "lng": 127.0341,
            "straight_km": 1.38
          },
          {
            "line": "경부간선도로 지하화",
            "station": "양재~한남 구간",
            "sido": "서울",
            "status": "추진확정",
            "target_open": "2030년대 목표",
            "note": "상부 공원화 및 교통 분산",
            "lat": 37.492,
            "lng": 127.0265,
            "straight_km": 1.08
          }
        ]
      }
    },
    "seouldae-prugio-unranked": {
      "apt_id": "seouldae-prugio-unranked",
      "apt_name": "서울대벤처타운역 푸르지오 (임의공급)",
      "sido": "서울",
      "sigungu": "관악구",
      "dong": "신림동",
      "addr": "서울 관악구 신림동 일원",
      "sale_price_84": 93796,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 38,
          "transfers": 1,
          "straight_km": 11.0,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 24,
          "transfers": 0,
          "straight_km": 5.5,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 32,
          "transfers": 1,
          "straight_km": 8.6,
          "source": "estimated"
        }
      },
      "nearby_apts": [
        {
          "name": "서울대벤처타운역푸르지오 (동단지 84㎡)",
          "build_year": 2025,
          "lat": 37.4728,
          "lng": 126.9358,
          "straight_m": 29,
          "walk_m": 36,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 118000,
            "latest_jeonse": 71000,
            "latest_jeonse_ratio": 60.2,
            "sale_change_pct": 7.8,
            "jeonse_change_pct": 5.4,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -24204,
            "diff_pct": -20.5,
            "label": "주변 대비 저렴"
          }
        },
        {
          "name": "신림푸르지오1차 (84㎡)",
          "build_year": 2005,
          "lat": 37.482,
          "lng": 126.9255,
          "straight_m": 1359,
          "walk_m": 1699,
          "walk_min": 26,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 115000,
            "latest_jeonse": 67000,
            "latest_jeonse_ratio": 58.3,
            "sale_change_pct": 5.5,
            "jeonse_change_pct": 4.8,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -21204,
            "diff_pct": -18.4,
            "label": "주변 대비 저렴"
          }
        },
        {
          "name": "관악산휴먼시아2단지 (84㎡)",
          "build_year": 2008,
          "lat": 37.4692,
          "lng": 126.9296,
          "straight_m": 650,
          "walk_m": 812,
          "walk_min": 13,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 86000,
            "latest_jeonse": 54000,
            "latest_jeonse_ratio": 62.8,
            "sale_change_pct": 4.2,
            "jeonse_change_pct": 4.1,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 7796,
            "diff_pct": 9.1,
            "label": "주변 대비 높음"
          }
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "서울대벤처타운역",
            "sido": "서울",
            "lines": [
              "신림선"
            ],
            "is_transfer": false,
            "lat": 37.4721,
            "lng": 126.9344,
            "straight_m": 118,
            "walk_m": 148,
            "walk_min": 3,
            "walk_source": "estimated"
          },
          {
            "name": "서원역",
            "sido": "서울",
            "lines": [
              "신림선"
            ],
            "is_transfer": false,
            "lat": 37.4785,
            "lng": 126.9331,
            "straight_m": 679,
            "walk_m": 849,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_sillim",
              "sido": "서울",
              "sigungu": "관악구",
              "tier": "소규모",
              "name": "신림·대학동 학원가",
              "count": 58,
              "lat": 37.4702,
              "lng": 126.9371,
              "straight_m": 312,
              "walk_m": 390,
              "walk_min": 6,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "서울신우초등학교",
            "sido": "서울",
            "lat": 37.4705,
            "lng": 126.9332,
            "straight_m": 318,
            "walk_m": 398,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "서울신성초등학교",
            "sido": "서울",
            "lat": 37.4765,
            "lng": 126.9378,
            "straight_m": 469,
            "walk_m": 586,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "광신중학교",
            "sido": "서울",
            "sigungu": "관악구",
            "lat": 37.4718,
            "lng": 126.9298,
            "achievement_avg": 78.2,
            "grads": 185,
            "sci_cnt": 0,
            "foreign_cnt": 3,
            "jasago_cnt": 5,
            "special_total": 8,
            "straight_m": 513,
            "walk_m": 641,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "관악산생태공원·도림천",
            "sido": "서울",
            "area_sqm": 280000,
            "lat": 37.4668,
            "lng": 126.9422,
            "straight_m": 883,
            "walk_m": 1104,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "서부선 경전철",
            "station": "서울대입구역(연계)",
            "sido": "서울",
            "status": "실시협약추진",
            "target_open": "2030년대 목표",
            "note": "신촌·여의도 직결 노선",
            "lat": 37.4812,
            "lng": 126.9527,
            "straight_km": 1.79
          },
          {
            "line": "난곡선 경전철",
            "station": "보라매공원역(환승)",
            "sido": "서울",
            "status": "예타추진",
            "target_open": "일정미정",
            "note": "신림선 환승 연계",
            "lat": 37.4932,
            "lng": 126.9182,
            "straight_km": 2.74
          }
        ]
      }
    },
    "godeok-ellist-a31": {
      "apt_id": "godeok-ellist-a31",
      "apt_name": "힐스테이트 고덕엘리스트 A31BL",
      "sido": "경기",
      "sigungu": "평택시",
      "dong": "고덕동",
      "addr": "경기 평택시 고덕국제화계획지구 A31BL",
      "sale_price_84": 57146,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 92,
          "transfers": 1,
          "straight_km": 58.4,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 88,
          "transfers": 1,
          "straight_km": 54.3,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 68,
          "transfers": 1,
          "straight_km": 50.6,
          "source": "estimated"
        }
      },
      "nearby_apts": [
        {
          "name": "호반써밋고덕신도시 (84㎡)",
          "build_year": 2021,
          "lat": 37.0416,
          "lng": 127.0462,
          "straight_m": 476,
          "walk_m": 595,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 68500,
            "latest_jeonse": 38000,
            "latest_jeonse_ratio": 55.5,
            "sale_change_pct": -3.5,
            "jeonse_change_pct": 4.2,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -11354,
            "diff_pct": -16.6,
            "label": "주변 대비 저렴"
          }
        },
        {
          "name": "고덕국제신도시파라곤 (84㎡)",
          "build_year": 2019,
          "lat": 37.0472,
          "lng": 127.0441,
          "straight_m": 738,
          "walk_m": 922,
          "walk_min": 14,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 61000,
            "latest_jeonse": 36000,
            "latest_jeonse_ratio": 59.0,
            "sale_change_pct": -5.2,
            "jeonse_change_pct": 3.8,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -3854,
            "diff_pct": -6.3,
            "label": "주변 대비 저렴"
          }
        },
        {
          "name": "고덕국제신도시제일풍경채 (84㎡)",
          "build_year": 2019,
          "lat": 37.0488,
          "lng": 127.0492,
          "straight_m": 611,
          "walk_m": 764,
          "walk_min": 12,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 58000,
            "latest_jeonse": 35000,
            "latest_jeonse_ratio": 60.3,
            "sale_change_pct": -4.8,
            "jeonse_change_pct": 3.5,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -854,
            "diff_pct": -1.5,
            "label": "주변 시세 수준"
          }
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_godeok",
              "sido": "경기",
              "sigungu": "평택시",
              "tier": "소규모",
              "name": "고덕 중심상가 학원가",
              "count": 64,
              "lat": 37.0448,
              "lng": 127.0445,
              "straight_m": 595,
              "walk_m": 744,
              "walk_min": 12,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "평택함박초등학교",
            "sido": "경기",
            "lat": 37.0451,
            "lng": 127.0482,
            "straight_m": 306,
            "walk_m": 382,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "고덕초등학교",
            "sido": "경기",
            "lat": 37.0489,
            "lng": 127.0458,
            "straight_m": 757,
            "walk_m": 946,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "민세중학교",
            "sido": "경기",
            "sigungu": "평택시",
            "lat": 37.0462,
            "lng": 127.0475,
            "achievement_avg": null,
            "grads": 220,
            "sci_cnt": 1,
            "foreign_cnt": 3,
            "jasago_cnt": 1,
            "special_total": 5,
            "straight_m": 432,
            "walk_m": 540,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "함박산중앙공원",
            "sido": "경기",
            "area_sqm": 671000,
            "lat": 37.0402,
            "lng": 127.048,
            "straight_m": 453,
            "walk_m": 566,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "godeok-ellist-a34": {
      "apt_id": "godeok-ellist-a34",
      "apt_name": "힐스테이트 고덕엘리스트 A34BL",
      "sido": "경기",
      "sigungu": "평택시",
      "dong": "고덕동",
      "addr": "경기 평택시 고덕국제화계획지구 A34BL",
      "sale_price_84": 45398,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 90,
          "transfers": 1,
          "straight_km": 58.9,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 86,
          "transfers": 1,
          "straight_km": 54.9,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 66,
          "transfers": 1,
          "straight_km": 51.0,
          "source": "estimated"
        }
      },
      "nearby_apts": [
        {
          "name": "고덕국제신도시자연앤자이 (59㎡ 환산)",
          "build_year": 2019,
          "lat": 37.0456,
          "lng": 127.0512,
          "straight_m": 914,
          "walk_m": 1142,
          "walk_min": 18,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 46500,
            "latest_jeonse": 29000,
            "latest_jeonse_ratio": 62.4,
            "sale_change_pct": -3.2,
            "jeonse_change_pct": 4.0,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -1102,
            "diff_pct": -2.4,
            "label": "주변 시세 수준"
          }
        },
        {
          "name": "고덕국제신도시파라곤 (59㎡ 환산)",
          "build_year": 2019,
          "lat": 37.0472,
          "lng": 127.0441,
          "straight_m": 1520,
          "walk_m": 1900,
          "walk_min": 29,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 45500,
            "latest_jeonse": 28000,
            "latest_jeonse_ratio": 61.5,
            "sale_change_pct": -4.1,
            "jeonse_change_pct": 3.6,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -102,
            "diff_pct": -0.2,
            "label": "주변 시세 수준"
          }
        },
        {
          "name": "호반써밋고덕신도시 (84㎡ 참고)",
          "build_year": 2021,
          "lat": 37.0416,
          "lng": 127.0462,
          "straight_m": 1110,
          "walk_m": 1388,
          "walk_min": 21,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 68500,
            "latest_jeonse": 38000,
            "latest_jeonse_ratio": 55.5,
            "sale_change_pct": -3.5,
            "jeonse_change_pct": 4.2,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -23102,
            "diff_pct": -33.7,
            "label": "주변 대비 저렴"
          }
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": []
        },
        "elementary": [],
        "middle": [],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "함박산중앙공원",
            "sido": "경기",
            "area_sqm": 671000,
            "lat": 37.0402,
            "lng": 127.048,
            "straight_m": 933,
            "walk_m": 1166,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "수원발 KTX·GTX-A/C 연장",
            "station": "평택지제역(인근)",
            "sido": "경기",
            "status": "공사중",
            "target_open": "2026~2028년 단계",
            "note": "SRT·1호선·KTX 복합환승센터",
            "lat": 37.0188,
            "lng": 127.0702,
            "straight_km": 2.56
          }
        ]
      }
    },
    "seongnam-arkel": {
      "apt_id": "seongnam-arkel",
      "apt_name": "남한산성입구역 한신더휴 아르크엘",
      "sido": "경기",
      "sigungu": "성남시 중원구",
      "dong": "금광동",
      "addr": "경기 성남시 중원구 금광동 4071번지",
      "sale_price_84": 140400,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 52,
          "transfers": 1,
          "straight_km": 20.6,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 56,
          "transfers": 1,
          "straight_km": 22.3,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 33,
          "transfers": 1,
          "straight_km": 12.8,
          "source": "estimated"
        }
      },
      "nearby_apts": [
        {
          "name": "e편한세상금빛그랑메종1단지 (84㎡)",
          "build_year": 2022,
          "lat": 37.4458,
          "lng": 127.1618,
          "straight_m": 635,
          "walk_m": 794,
          "walk_min": 12,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 134000,
            "latest_jeonse": 66500,
            "latest_jeonse_ratio": 49.6,
            "sale_change_pct": 9.6,
            "jeonse_change_pct": 7.1,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 6400,
            "diff_pct": 4.8,
            "label": "주변 시세 수준"
          }
        },
        {
          "name": "산성역포레스티아 (84㎡)",
          "build_year": 2020,
          "lat": 37.4562,
          "lng": 127.1489,
          "straight_m": 1147,
          "walk_m": 1434,
          "walk_min": 22,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 162000,
            "latest_jeonse": 79000,
            "latest_jeonse_ratio": 48.8,
            "sale_change_pct": 8.4,
            "jeonse_change_pct": 6.2,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -21600,
            "diff_pct": -13.3,
            "label": "주변 대비 저렴"
          }
        },
        {
          "name": "하늘채랜더스원 (84㎡)",
          "build_year": 2022,
          "lat": 37.4408,
          "lng": 127.1525,
          "straight_m": 1370,
          "walk_m": 1712,
          "walk_min": 26,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 132000,
            "latest_jeonse": 68000,
            "latest_jeonse_ratio": 51.5,
            "sale_change_pct": 7.2,
            "jeonse_change_pct": 5.8,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 8400,
            "diff_pct": 6.4,
            "label": "주변 대비 높음"
          }
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "남한산성입구역",
            "sido": "경기",
            "lines": [
              "8호선"
            ],
            "is_transfer": false,
            "lat": 37.4516,
            "lng": 127.1597,
            "straight_m": 66,
            "walk_m": 82,
            "walk_min": 2,
            "walk_source": "estimated"
          },
          {
            "name": "단대오거리역",
            "sido": "경기",
            "lines": [
              "8호선"
            ],
            "is_transfer": false,
            "lat": 37.4452,
            "lng": 127.1568,
            "straight_m": 759,
            "walk_m": 949,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_dandae",
              "sido": "경기",
              "sigungu": "성남시 중원구",
              "tier": "소규모",
              "name": "단대오거리·금광 학원가",
              "count": 54,
              "lat": 37.4465,
              "lng": 127.1578,
              "straight_m": 591,
              "walk_m": 739,
              "walk_min": 12,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "성남동초등학교",
            "sido": "경기",
            "lat": 37.4526,
            "lng": 127.1618,
            "straight_m": 182,
            "walk_m": 228,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "단남초등학교",
            "sido": "경기",
            "lat": 37.4488,
            "lng": 127.1628,
            "straight_m": 358,
            "walk_m": 448,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "성남동중학교",
            "sido": "경기",
            "sigungu": "성남시 중원구",
            "lat": 37.4534,
            "lng": 127.1626,
            "achievement_avg": 74.5,
            "grads": 198,
            "sci_cnt": 0,
            "foreign_cnt": 4,
            "jasago_cnt": 2,
            "special_total": 6,
            "straight_m": 295,
            "walk_m": 369,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "세이브존 성남점",
            "brand": "세이브존",
            "sido": "경기",
            "lat": 37.4449,
            "lng": 127.1561,
            "straight_m": 816,
            "walk_m": 1020,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "단대공원",
            "sido": "경기",
            "area_sqm": 135000,
            "lat": 37.4545,
            "lng": 127.1566,
            "straight_m": 481,
            "walk_m": 601,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "희망대공원",
            "sido": "경기",
            "area_sqm": 115000,
            "lat": 37.4495,
            "lng": 127.1508,
            "straight_m": 873,
            "walk_m": 1091,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "위례신사선·위례삼동선",
            "station": "을지대·신구대역(추진)",
            "sido": "경기",
            "status": "예타·추진중",
            "target_open": "2030년대 목표",
            "note": "위례~성남 원도심~광주 삼동",
            "lat": 37.4608,
            "lng": 127.1642,
            "straight_km": 1.1
          }
        ]
      }
    },
    "siheung-eungye-epite": {
      "apt_id": "siheung-eungye-epite",
      "apt_name": "시흥 은계 에피트 (조합원 취소분 2회차)",
      "sido": "경기",
      "sigungu": "시흥시",
      "dong": "은행동",
      "addr": "경기 시흥시 은행동 289-31번지",
      "sale_price_84": 44600,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 58,
          "transfers": 1,
          "straight_km": 21.0,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 44,
          "transfers": 1,
          "straight_km": 14.3,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 62,
          "transfers": 2,
          "straight_km": 21.2,
          "source": "estimated"
        }
      },
      "nearby_apts": [
        {
          "name": "시흥은계호반써밋플레이스 (84㎡ 참고)",
          "build_year": 2019,
          "lat": 37.4426,
          "lng": 126.8032,
          "straight_m": 447,
          "walk_m": 559,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 67000,
            "latest_jeonse": 41000,
            "latest_jeonse_ratio": 61.2,
            "sale_change_pct": 2.8,
            "jeonse_change_pct": 5.2,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -22400,
            "diff_pct": -33.4,
            "label": "주변 대비 저렴"
          }
        },
        {
          "name": "은계센트럴타운 (59㎡)",
          "build_year": 2017,
          "lat": 37.4452,
          "lng": 126.8025,
          "straight_m": 577,
          "walk_m": 721,
          "walk_min": 11,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 43500,
            "latest_jeonse": 31000,
            "latest_jeonse_ratio": 71.3,
            "sale_change_pct": 1.9,
            "jeonse_change_pct": 4.5,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 1100,
            "diff_pct": 2.5,
            "label": "주변 시세 수준"
          }
        },
        {
          "name": "은행대우푸르지오3차 (59㎡)",
          "build_year": 2002,
          "lat": 37.4388,
          "lng": 126.7972,
          "straight_m": 280,
          "walk_m": 350,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 36500,
            "latest_jeonse": 26500,
            "latest_jeonse_ratio": 72.6,
            "sale_change_pct": 1.2,
            "jeonse_change_pct": 3.8,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 8100,
            "diff_pct": 22.2,
            "label": "주변 대비 높음"
          }
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "신천역",
            "sido": "경기",
            "lines": [
              "서해선"
            ],
            "is_transfer": false,
            "lat": 37.4402,
            "lng": 126.7875,
            "straight_m": 976,
            "walk_m": 1220,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_eungye",
              "sido": "경기",
              "sigungu": "시흥시",
              "tier": "소규모",
              "name": "은행·은계 중심 학원가",
              "count": 62,
              "lat": 37.4418,
              "lng": 126.8021,
              "straight_m": 327,
              "walk_m": 409,
              "walk_min": 7,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "검바위초등학교",
            "sido": "경기",
            "lat": 37.4398,
            "lng": 126.7962,
            "straight_m": 249,
            "walk_m": 311,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "은빛초등학교",
            "sido": "경기",
            "lat": 37.4435,
            "lng": 126.8038,
            "straight_m": 539,
            "walk_m": 674,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "은행중학교",
            "sido": "경기",
            "sigungu": "시흥시",
            "lat": 37.4375,
            "lng": 126.7998,
            "achievement_avg": 76.8,
            "grads": 212,
            "sci_cnt": 0,
            "foreign_cnt": 4,
            "jasago_cnt": 2,
            "special_total": 6,
            "straight_m": 416,
            "walk_m": 520,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "롯데마트 시흥점",
            "brand": "롯데마트",
            "sido": "경기",
            "lat": 37.4395,
            "lng": 126.7932,
            "straight_m": 501,
            "walk_m": 626,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "은계호수공원",
            "sido": "경기",
            "area_sqm": 170000,
            "lat": 37.4465,
            "lng": 126.8065,
            "straight_m": 927,
            "walk_m": 1159,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "제2경인선·신구로선",
            "station": "은계역(추진)",
            "sido": "경기",
            "status": "예타·추진중",
            "target_open": "2030년대 목표",
            "note": "구로·목동 방향 서울 직결 추진",
            "lat": 37.446,
            "lng": 126.8045,
            "straight_km": 0.76
          }
        ]
      }
    },
    "songdo-daekwang": {
      "apt_id": "songdo-daekwang",
      "apt_name": "송도 대광로제비앙 모아엘가 (11공구)",
      "sido": "인천",
      "sigungu": "연수구",
      "dong": "송도동",
      "addr": "인천 연수구 송도동 544 (RC2BL)",
      "sale_price_84": 88800,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 78,
          "transfers": 1,
          "straight_km": 34.8,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 68,
          "transfers": 1,
          "straight_km": 28.1,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 72,
          "transfers": 1,
          "straight_km": 34.9,
          "source": "estimated"
        }
      },
      "nearby_apts": [
        {
          "name": "송도자이풍경채그라노블2단지 (84㎡)",
          "build_year": 2027,
          "lat": 37.3742,
          "lng": 126.6665,
          "straight_m": 388,
          "walk_m": 485,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 85300,
            "latest_jeonse": 44000,
            "latest_jeonse_ratio": 51.6,
            "sale_change_pct": 3.2,
            "jeonse_change_pct": 4.1,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 3500,
            "diff_pct": 4.1,
            "label": "주변 시세 수준"
          }
        },
        {
          "name": "송도자이풍경채그라노블3단지 (84㎡)",
          "build_year": 2028,
          "lat": 37.3728,
          "lng": 126.6682,
          "straight_m": 604,
          "walk_m": 755,
          "walk_min": 12,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 85500,
            "latest_jeonse": 44000,
            "latest_jeonse_ratio": 51.5,
            "sale_change_pct": 3.4,
            "jeonse_change_pct": 4.0,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 3300,
            "diff_pct": 3.9,
            "label": "주변 시세 수준"
          }
        },
        {
          "name": "송도더샵그린스퀘어 (84㎡)",
          "build_year": 2014,
          "lat": 37.3812,
          "lng": 126.6558,
          "straight_m": 837,
          "walk_m": 1046,
          "walk_min": 16,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 79000,
            "latest_jeonse": 46000,
            "latest_jeonse_ratio": 58.2,
            "sale_change_pct": 2.5,
            "jeonse_change_pct": 4.9,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 9800,
            "diff_pct": 12.4,
            "label": "주변 대비 높음"
          }
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "테크노파크역",
            "sido": "인천",
            "lines": [
              "인천1호선"
            ],
            "is_transfer": false,
            "lat": 37.3822,
            "lng": 126.6565,
            "straight_m": 867,
            "walk_m": 1084,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_songdo5",
              "sido": "인천",
              "sigungu": "연수구",
              "tier": "소규모",
              "name": "송도 글로벌캠퍼스·5공구 학원가",
              "count": 72,
              "lat": 37.3768,
              "lng": 126.6538,
              "straight_m": 831,
              "walk_m": 1039,
              "walk_min": 16,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "인천송명초등학교",
            "sido": "인천",
            "lat": 37.3772,
            "lng": 126.6552,
            "straight_m": 711,
            "walk_m": 889,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "송도11공구 초교(예정)",
            "sido": "인천",
            "lat": 37.3752,
            "lng": 126.6648,
            "straight_m": 202,
            "walk_m": 252,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "인천박문중학교",
            "sido": "인천",
            "sigungu": "연수구",
            "lat": 37.3788,
            "lng": 126.6542,
            "achievement_avg": 89.5,
            "grads": 248,
            "sci_cnt": 2,
            "foreign_cnt": 11,
            "jasago_cnt": 8,
            "special_total": 21,
            "straight_m": 835,
            "walk_m": 1044,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "송도세브란스병원(공사중)",
            "grade": "상급종합예정",
            "sido": "인천",
            "lat": 37.3792,
            "lng": 126.6668,
            "straight_m": 437,
            "walk_m": 546,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "홈플러스 인천송도점",
            "brand": "홈플러스",
            "sido": "인천",
            "lat": 37.3818,
            "lng": 126.6578,
            "straight_m": 758,
            "walk_m": 948,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "현대프리미엄아울렛 송도점",
            "brand": "현대아울렛",
            "sido": "인천",
            "lat": 37.3816,
            "lng": 126.6584,
            "straight_m": 708,
            "walk_m": 885,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "송도11공구 워터프론트(조성중)",
            "sido": "인천",
            "area_sqm": 320000,
            "lat": 37.3758,
            "lng": 126.6612,
            "straight_m": 193,
            "walk_m": 241,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-B",
            "station": "인천대입구역",
            "sido": "인천",
            "status": "착공확정",
            "target_open": "2030년 목표",
            "note": "여의도 20분대·서울역 30분대 직결",
            "lat": 37.386,
            "lng": 126.6395,
            "straight_km": 2.35
          },
          {
            "line": "송도 내부순환 트램",
            "station": "송도11공구 정거장(계획)",
            "sido": "인천",
            "status": "계획추진",
            "target_open": "2030년대 목표",
            "note": "송도 11공구~인천대입구역 순환",
            "lat": 37.3762,
            "lng": 126.6645,
            "straight_km": 0.12
          }
        ]
      }
    },
    "daejeon-doan-raon": {
      "apt_id": "daejeon-doan-raon",
      "apt_name": "대전도안 라온프라이빗",
      "sido": "대전",
      "sigungu": "서구",
      "dong": "도안동",
      "addr": "대전 서구 도안동 1573번지 일원",
      "sale_price_84": 70060,
      "cbd_commute": null,
      "nearby_apts": [
        {
          "name": "도안신도시5블록트리풀시티 (84㎡)",
          "build_year": 2014,
          "lat": 36.3228,
          "lng": 127.3418,
          "straight_m": 733,
          "walk_m": 916,
          "walk_min": 14,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 62500,
            "latest_jeonse": 37400,
            "latest_jeonse_ratio": 59.8,
            "sale_change_pct": 4.1,
            "jeonse_change_pct": 5.2,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 7560,
            "diff_pct": 12.1,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "도안아이파크 (84㎡)",
          "build_year": 2014,
          "lat": 36.3192,
          "lng": 127.3472,
          "straight_m": 321,
          "walk_m": 401,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 55000,
            "latest_jeonse": 34500,
            "latest_jeonse_ratio": 62.7,
            "sale_change_pct": 2.8,
            "jeonse_change_pct": 4.4,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 15060,
            "diff_pct": 27.4,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "도안리슈빌 (84㎡)",
          "build_year": 2014,
          "lat": 36.3138,
          "lng": 127.3468,
          "straight_m": 363,
          "walk_m": 454,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 46000,
            "latest_jeonse": 31000,
            "latest_jeonse_ratio": 67.4,
            "sale_change_pct": 1.5,
            "jeonse_change_pct": 3.6,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 24060,
            "diff_pct": 52.3,
            "label": "주변 대비 높음"
          }
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_doan",
              "sido": "대전",
              "sigungu": "서구",
              "tier": "소규모",
              "name": "도안·가수원 학원가",
              "count": 68,
              "lat": 36.3135,
              "lng": 127.3485,
              "straight_m": 471,
              "walk_m": 589,
              "walk_min": 9,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "대전도솔초등학교",
            "sido": "대전",
            "lat": 36.3176,
            "lng": 127.3464,
            "straight_m": 140,
            "walk_m": 175,
            "walk_min": 3,
            "walk_source": "estimated"
          },
          {
            "name": "대전흥도초등학교",
            "sido": "대전",
            "lat": 36.3212,
            "lng": 127.3422,
            "straight_m": 558,
            "walk_m": 698,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "대전도안중학교",
            "sido": "대전",
            "sigungu": "서구",
            "lat": 36.3145,
            "lng": 127.3498,
            "achievement_avg": 85.4,
            "grads": 265,
            "sci_cnt": 1,
            "foreign_cnt": 6,
            "jasago_cnt": 4,
            "special_total": 11,
            "straight_m": 485,
            "walk_m": 606,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "롯데마트 서대전점(인근)",
            "brand": "롯데마트",
            "sido": "대전",
            "lat": 36.3112,
            "lng": 127.349,
            "straight_m": 710,
            "walk_m": 888,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "도안갑천생태호수공원(인근)",
            "sido": "대전",
            "area_sqm": 431000,
            "lat": 36.3238,
            "lng": 127.3515,
            "straight_m": 961,
            "walk_m": 1201,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "대전도시철도 2호선(트램)",
            "station": "도안·가수원 정거장(착공)",
            "sido": "대전",
            "status": "공사중",
            "target_open": "2028년 목표",
            "note": "대전 순환 수소트램",
            "lat": 36.3105,
            "lng": 127.3512,
            "straight_km": 0.88
          }
        ]
      }
    },
    "sejong-sujain-l11": {
      "apt_id": "sejong-sujain-l11",
      "apt_name": "세종스마트시티 엘 수자인 (5-1 L11 · 28단지)",
      "sido": "세종",
      "sigungu": "세종시",
      "dong": "합강동",
      "addr": "세종특별자치시 합강동 40번지 (꽃나루 28단지)",
      "sale_price_84": 65790,
      "cbd_commute": null,
      "nearby_apts": [
        {
          "name": "산울6단지세종리첸시아파밀리에 (84㎡)",
          "build_year": 2024,
          "lat": 36.5262,
          "lng": 127.2742,
          "straight_m": 4764,
          "walk_m": 5955,
          "walk_min": 89,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 63400,
            "latest_jeonse": 32000,
            "latest_jeonse_ratio": 50.5,
            "sale_change_pct": 4.5,
            "jeonse_change_pct": 5.1,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 2390,
            "diff_pct": 3.8,
            "label": "주변 시세 수준"
          }
        },
        {
          "name": "해밀마을2단지마스터힐스 (84㎡)",
          "build_year": 2020,
          "lat": 36.5268,
          "lng": 127.2665,
          "straight_m": 5452,
          "walk_m": 6815,
          "walk_min": 102,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 68500,
            "latest_jeonse": 34000,
            "latest_jeonse_ratio": 49.6,
            "sale_change_pct": 3.8,
            "jeonse_change_pct": 4.8,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -2710,
            "diff_pct": -4.0,
            "label": "주변 시세 수준"
          }
        },
        {
          "name": "해밀마을1단지마스터힐스 (84㎡)",
          "build_year": 2020,
          "lat": 36.5295,
          "lng": 127.269,
          "straight_m": 5300,
          "walk_m": 6625,
          "walk_min": 99,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 66000,
            "latest_jeonse": 33000,
            "latest_jeonse_ratio": 50.0,
            "sale_change_pct": 3.2,
            "jeonse_change_pct": 4.6,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -210,
            "diff_pct": -0.3,
            "label": "주변 시세 수준"
          }
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": []
        },
        "elementary": [
          {
            "name": "합강초등학교(5-1 신설예정)",
            "sido": "세종",
            "lat": 36.5168,
            "lng": 127.3242,
            "straight_m": 211,
            "walk_m": 264,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "합강중학교(5-1 신설예정)",
            "sido": "세종",
            "sigungu": "세종시",
            "lat": 36.5162,
            "lng": 127.3235,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 297,
            "walk_m": 371,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "금강·미호강 합강생태공원",
            "sido": "세종",
            "area_sqm": 380000,
            "lat": 36.5142,
            "lng": 127.3315,
            "straight_m": 585,
            "walk_m": 731,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "세종 5·6생활권 외곽순환도로",
            "station": "합강~6생활권 연결(공사중)",
            "sido": "세종",
            "status": "공사중",
            "target_open": "2027년 하반기",
            "note": "오송역·세종정부청사 BRT 연계",
            "lat": 36.5235,
            "lng": 127.3112,
            "straight_km": 1.51
          }
        ]
      }
    },
    "cheonan-lakwon": {
      "apt_id": "cheonan-lakwon",
      "apt_name": "더샵 천안라크원",
      "sido": "충남",
      "sigungu": "천안시 서북구",
      "dong": "부대동",
      "addr": "충남 천안시 서북구 부대동 354번지",
      "sale_price_84": 67870,
      "cbd_commute": null,
      "nearby_apts": [
        {
          "name": "천안푸르지오레이크사이드 (84㎡)",
          "build_year": 2023,
          "lat": 36.8408,
          "lng": 127.1221,
          "straight_m": 895,
          "walk_m": 1119,
          "walk_min": 17,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 56000,
            "latest_jeonse": 42000,
            "latest_jeonse_ratio": 75.0,
            "sale_change_pct": 5.2,
            "jeonse_change_pct": 7.1,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 11870,
            "diff_pct": 21.2,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "천안레이크타운3차푸르지오 (84㎡)",
          "build_year": 2020,
          "lat": 36.8375,
          "lng": 127.123,
          "straight_m": 1143,
          "walk_m": 1429,
          "walk_min": 22,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 48500,
            "latest_jeonse": 35000,
            "latest_jeonse_ratio": 72.2,
            "sale_change_pct": 2.1,
            "jeonse_change_pct": 4.8,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 19370,
            "diff_pct": 39.9,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "천안시티자이 (84㎡)",
          "build_year": 2018,
          "lat": 36.8398,
          "lng": 127.1165,
          "straight_m": 1354,
          "walk_m": 1692,
          "walk_min": 26,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 45500,
            "latest_jeonse": 32000,
            "latest_jeonse_ratio": 70.3,
            "sale_change_pct": 1.1,
            "jeonse_change_pct": 3.2,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 22370,
            "diff_pct": 49.2,
            "label": "주변 대비 높음"
          }
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_seongseong",
              "sido": "충남",
              "sigungu": "천안시 서북구",
              "tier": "소규모",
              "name": "성성지구 중심 학원가",
              "count": 48,
              "lat": 36.8415,
              "lng": 127.1235,
              "straight_m": 753,
              "walk_m": 941,
              "walk_min": 15,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "천안부대초등학교",
            "sido": "충남",
            "lat": 36.8482,
            "lng": 127.1332,
            "straight_m": 403,
            "walk_m": 504,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "middle": [],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "성성호수공원",
            "sido": "충남",
            "area_sqm": 528140,
            "lat": 36.8462,
            "lng": 127.127,
            "straight_m": 199,
            "walk_m": 249,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "1호선 신설역",
            "station": "부성역(가칭)",
            "sido": "충남",
            "status": "착공확정",
            "target_open": "2029년 목표",
            "note": "천안 북부·부성지구 신설역",
            "lat": 36.8548,
            "lng": 127.1455,
            "straight_km": 1.72
          }
        ]
      }
    },
    "busan-centum-riverluce": {
      "apt_id": "busan-centum-riverluce",
      "apt_name": "e편한세상 센텀 리버루체",
      "sido": "부산",
      "sigungu": "해운대구",
      "dong": "반여동",
      "addr": "부산 해운대구 반여동 668-1번지",
      "sale_price_84": 89000,
      "cbd_commute": null,
      "nearby_apts": [
        {
          "name": "아시아선수촌 (84㎡)",
          "build_year": 2002,
          "lat": 35.1976,
          "lng": 129.1202,
          "straight_m": 402,
          "walk_m": 502,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 51500,
            "latest_jeonse": 32000,
            "latest_jeonse_ratio": 62.1,
            "sale_change_pct": 2.4,
            "jeonse_change_pct": 4.1,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 37500,
            "diff_pct": 72.8,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "센텀롯데캐슬1차 (84㎡)",
          "build_year": 2004,
          "lat": 35.1965,
          "lng": 129.1288,
          "straight_m": 389,
          "walk_m": 486,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 42200,
            "latest_jeonse": 29000,
            "latest_jeonse_ratio": 68.7,
            "sale_change_pct": 1.8,
            "jeonse_change_pct": 3.9,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 46800,
            "diff_pct": 110.9,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "센텀롯데캐슬3차 (84㎡)",
          "build_year": 2005,
          "lat": 35.1992,
          "lng": 129.1292,
          "straight_m": 473,
          "walk_m": 591,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 40000,
            "latest_jeonse": 28000,
            "latest_jeonse_ratio": 70.0,
            "sale_change_pct": 1.5,
            "jeonse_change_pct": 3.6,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 49000,
            "diff_pct": 122.5,
            "label": "주변 대비 높음"
          }
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "원동역",
            "sido": "부산",
            "lines": [
              "동해선"
            ],
            "is_transfer": false,
            "lat": 35.1962,
            "lng": 129.1158,
            "straight_m": 807,
            "walk_m": 1009,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "재송역",
            "sido": "부산",
            "lines": [
              "동해선"
            ],
            "is_transfer": false,
            "lat": 35.1892,
            "lng": 129.121,
            "straight_m": 948,
            "walk_m": 1185,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_banyeo",
              "sido": "부산",
              "sigungu": "해운대구",
              "tier": "소규모",
              "name": "반여·재송 학원가",
              "count": 46,
              "lat": 35.1968,
              "lng": 129.1265,
              "straight_m": 178,
              "walk_m": 222,
              "walk_min": 4,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "무정초등학교",
            "sido": "부산",
            "lat": 35.1964,
            "lng": 129.1258,
            "straight_m": 141,
            "walk_m": 176,
            "walk_min": 3,
            "walk_source": "estimated"
          },
          {
            "name": "반여초등학교",
            "sido": "부산",
            "lat": 35.2012,
            "lng": 129.1268,
            "straight_m": 488,
            "walk_m": 610,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "장산중학교",
            "sido": "부산",
            "sigungu": "해운대구",
            "lat": 35.1986,
            "lng": 129.1228,
            "achievement_avg": 81.2,
            "grads": 195,
            "sci_cnt": 1,
            "foreign_cnt": 4,
            "jasago_cnt": 2,
            "special_total": 7,
            "straight_m": 226,
            "walk_m": 282,
            "walk_min": 5,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "수영강 수변공원",
            "sido": "부산",
            "area_sqm": 250000,
            "lat": 35.1955,
            "lng": 129.1172,
            "straight_m": 698,
            "walk_m": 872,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "만덕~센텀 도시고속화도로",
            "station": "센텀IC(공사중)",
            "sido": "부산",
            "status": "공사중",
            "target_open": "2026년 개통목표",
            "note": "대심도 지하도로 · 서부산~해운대 10분대",
            "lat": 35.1785,
            "lng": 129.1252,
            "straight_km": 2.08
          },
          {
            "line": "센텀2지구 도시첨단산단",
            "station": "반여·반송권역(착공)",
            "sido": "부산",
            "status": "공사중",
            "target_open": "단계별 조성",
            "note": "해운대 첨단 일자리 배후지",
            "lat": 35.2145,
            "lng": 129.1365,
            "straight_km": 2.21
          }
        ]
      }
    },
    "busan-daeshin-haemoro": {
      "apt_id": "busan-daeshin-haemoro",
      "apt_name": "대신 해모로 클래시움",
      "sido": "부산",
      "sigungu": "서구",
      "dong": "서대신동3가",
      "addr": "부산 서구 서대신동3가 662번지",
      "sale_price_84": 77400,
      "cbd_commute": null,
      "nearby_apts": [
        {
          "name": "대신푸르지오 (84㎡)",
          "build_year": 2018,
          "lat": 35.1145,
          "lng": 129.0172,
          "straight_m": 440,
          "walk_m": 550,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 56800,
            "latest_jeonse": 36000,
            "latest_jeonse_ratio": 63.4,
            "sale_change_pct": 2.2,
            "jeonse_change_pct": 4.1,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 20600,
            "diff_pct": 36.3,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "대신더샵 (84㎡)",
          "build_year": 2017,
          "lat": 35.1152,
          "lng": 129.0128,
          "straight_m": 414,
          "walk_m": 518,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 59500,
            "latest_jeonse": 38000,
            "latest_jeonse_ratio": 63.9,
            "sale_change_pct": 2.5,
            "jeonse_change_pct": 4.3,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 17900,
            "diff_pct": 30.1,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "대신롯데캐슬 (84㎡)",
          "build_year": 2014,
          "lat": 35.1195,
          "lng": 129.0168,
          "straight_m": 187,
          "walk_m": 234,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 44000,
            "latest_jeonse": 30000,
            "latest_jeonse_ratio": 68.2,
            "sale_change_pct": 1.4,
            "jeonse_change_pct": 3.5,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 33400,
            "diff_pct": 75.9,
            "label": "주변 대비 높음"
          }
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "서대신역",
            "sido": "부산",
            "lines": [
              "부산1호선"
            ],
            "is_transfer": false,
            "lat": 35.1109,
            "lng": 129.0122,
            "straight_m": 865,
            "walk_m": 1081,
            "walk_min": 17,
            "walk_source": "estimated"
          },
          {
            "name": "동대신역",
            "sido": "부산",
            "lines": [
              "부산1호선"
            ],
            "is_transfer": false,
            "lat": 35.1104,
            "lng": 129.0177,
            "straight_m": 890,
            "walk_m": 1112,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_daeshin",
              "sido": "부산",
              "sigungu": "서구",
              "tier": "소규모",
              "name": "대신동 학원가",
              "count": 45,
              "lat": 35.1142,
              "lng": 129.0162,
              "straight_m": 449,
              "walk_m": 561,
              "walk_min": 9,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "대신초등학교",
            "sido": "부산",
            "lat": 35.1168,
            "lng": 129.0148,
            "straight_m": 168,
            "walk_m": 210,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "화랑초등학교",
            "sido": "부산",
            "lat": 35.1158,
            "lng": 129.0195,
            "straight_m": 451,
            "walk_m": 564,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "대신중학교",
            "sido": "부산",
            "sigungu": "서구",
            "lat": 35.1172,
            "lng": 129.0172,
            "achievement_avg": 82.6,
            "grads": 188,
            "sci_cnt": 1,
            "foreign_cnt": 4,
            "jasago_cnt": 2,
            "special_total": 7,
            "straight_m": 190,
            "walk_m": 238,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "동아대학교병원",
            "grade": "상급종합",
            "sido": "부산",
            "lat": 35.1198,
            "lng": 129.0178,
            "straight_m": 275,
            "walk_m": 344,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "대신공원(구덕산)",
            "sido": "부산",
            "area_sqm": 340000,
            "lat": 35.1218,
            "lng": 129.0138,
            "straight_m": 429,
            "walk_m": 536,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "부산도시철도 송도선(트램)",
            "station": "자갈치~서대신 연계(추진)",
            "sido": "부산",
            "status": "계획추진",
            "target_open": "2030년대 목표",
            "note": "서부산 원도심 순환 노선",
            "lat": 35.0975,
            "lng": 129.0268,
            "straight_km": 2.52
          }
        ]
      }
    },
    "busan-yangjeong-elion": {
      "apt_id": "busan-yangjeong-elion",
      "apt_name": "양정엘리온",
      "sido": "부산",
      "sigungu": "부산진구",
      "dong": "양정동",
      "addr": "부산 부산진구 양정동 320-1번지",
      "sale_price_84": 50145,
      "cbd_commute": null,
      "nearby_apts": [
        {
          "name": "양정포레힐즈스위첸 (59㎡)",
          "build_year": 2023,
          "lat": 35.1742,
          "lng": 129.0762,
          "straight_m": 609,
          "walk_m": 761,
          "walk_min": 12,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 63800,
            "latest_jeonse": 34700,
            "latest_jeonse_ratio": 54.4,
            "sale_change_pct": 3.1,
            "jeonse_change_pct": 4.8,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -13655,
            "diff_pct": -21.4,
            "label": "주변 대비 저렴"
          }
        },
        {
          "name": "양정자이더샵SK뷰 (59㎡ 환산)",
          "build_year": 2025,
          "lat": 35.1728,
          "lng": 129.0738,
          "straight_m": 341,
          "walk_m": 426,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 69000,
            "latest_jeonse": 39000,
            "latest_jeonse_ratio": 56.5,
            "sale_change_pct": 5.4,
            "jeonse_change_pct": 6.2,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -18855,
            "diff_pct": -27.3,
            "label": "주변 대비 저렴"
          }
        },
        {
          "name": "시청역비스타동원 (59㎡ 환산)",
          "build_year": 2019,
          "lat": 35.1795,
          "lng": 129.0748,
          "straight_m": 999,
          "walk_m": 1249,
          "walk_min": 19,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 54000,
            "latest_jeonse": 33000,
            "latest_jeonse_ratio": 61.1,
            "sale_change_pct": 2.0,
            "jeonse_change_pct": 4.1,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -3855,
            "diff_pct": -7.1,
            "label": "주변 대비 저렴"
          }
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "양정역",
            "sido": "부산",
            "lines": [
              "부산1호선"
            ],
            "is_transfer": false,
            "lat": 35.1731,
            "lng": 129.0715,
            "straight_m": 227,
            "walk_m": 284,
            "walk_min": 5,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_yangjeong",
              "sido": "부산",
              "sigungu": "부산진구",
              "tier": "소규모",
              "name": "양정·시청 학원가",
              "count": 52,
              "lat": 35.1745,
              "lng": 129.0728,
              "straight_m": 418,
              "walk_m": 522,
              "walk_min": 8,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "양정초등학교",
            "sido": "부산",
            "lat": 35.1718,
            "lng": 129.0725,
            "straight_m": 185,
            "walk_m": 231,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "양동초등학교",
            "sido": "부산",
            "lat": 35.1748,
            "lng": 129.0742,
            "straight_m": 517,
            "walk_m": 646,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "동의중학교",
            "sido": "부산",
            "sigungu": "부산진구",
            "lat": 35.1682,
            "lng": 129.0738,
            "achievement_avg": 79.4,
            "grads": 175,
            "sci_cnt": 0,
            "foreign_cnt": 3,
            "jasago_cnt": 2,
            "special_total": 5,
            "straight_m": 443,
            "walk_m": 554,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "부전~마산 복선전철",
            "station": "부전역(환승)",
            "sido": "부산",
            "status": "공사중",
            "target_open": "개통준비중",
            "note": "서면·창원·김해 광역철도 허브",
            "lat": 35.1645,
            "lng": 129.0601,
            "straight_km": 1.21
          }
        ]
      }
    },
    "busan-saha-unranked": {
      "apt_id": "busan-saha-unranked",
      "apt_name": "두산위브더제니스 센트럴 사하 (무순위 1차)",
      "sido": "부산",
      "sigungu": "사하구",
      "dong": "장림동",
      "addr": "부산 사하구 장림로 199 (장림동 1154)",
      "sale_price_84": 46000,
      "cbd_commute": null,
      "nearby_apts": [
        {
          "name": "두산위브더제니스센트럴사하 (동단지 84㎡)",
          "build_year": 2024,
          "lat": 35.0788,
          "lng": 128.9725,
          "straight_m": 43,
          "walk_m": 54,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 53000,
            "latest_jeonse": 33600,
            "latest_jeonse_ratio": 63.4,
            "sale_change_pct": -2.5,
            "jeonse_change_pct": 3.2,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -7000,
            "diff_pct": -13.2,
            "label": "주변 대비 저렴"
          }
        },
        {
          "name": "힐스테이트사하역 (84㎡)",
          "build_year": 2022,
          "lat": 35.1002,
          "lng": 128.9838,
          "straight_m": 2634,
          "walk_m": 3292,
          "walk_min": 50,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 58800,
            "latest_jeonse": 43500,
            "latest_jeonse_ratio": 74.0,
            "sale_change_pct": -1.8,
            "jeonse_change_pct": 4.1,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -12800,
            "diff_pct": -21.8,
            "label": "주변 대비 저렴"
          }
        },
        {
          "name": "사하역비스타동원 (84㎡)",
          "build_year": 2021,
          "lat": 35.0992,
          "lng": 128.9845,
          "straight_m": 2559,
          "walk_m": 3199,
          "walk_min": 48,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 51500,
            "latest_jeonse": 35000,
            "latest_jeonse_ratio": 68.0,
            "sale_change_pct": -2.1,
            "jeonse_change_pct": 3.6,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -5500,
            "diff_pct": -10.7,
            "label": "주변 대비 저렴"
          }
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "장림역",
            "sido": "부산",
            "lines": [
              "부산1호선"
            ],
            "is_transfer": false,
            "lat": 35.0809,
            "lng": 128.9776,
            "straight_m": 559,
            "walk_m": 699,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "신장림역",
            "sido": "부산",
            "lines": [
              "부산1호선"
            ],
            "is_transfer": false,
            "lat": 35.0744,
            "lng": 128.9772,
            "straight_m": 644,
            "walk_m": 805,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": []
        },
        "elementary": [
          {
            "name": "효림초등학교",
            "sido": "부산",
            "lat": 35.0772,
            "lng": 128.9742,
            "straight_m": 232,
            "walk_m": 290,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "장림초등학교",
            "sido": "부산",
            "lat": 35.0815,
            "lng": 128.9748,
            "straight_m": 409,
            "walk_m": 511,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "장림여자중학교",
            "sido": "부산",
            "sigungu": "사하구",
            "lat": 35.0762,
            "lng": 128.9752,
            "achievement_avg": 73.1,
            "grads": 148,
            "sci_cnt": 0,
            "foreign_cnt": 2,
            "jasago_cnt": 1,
            "special_total": 3,
            "straight_m": 374,
            "walk_m": 468,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "홈플러스 부산장림점",
            "brand": "홈플러스",
            "sido": "부산",
            "lat": 35.0752,
            "lng": 128.9768,
            "straight_m": 557,
            "walk_m": 696,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [],
        "caution_single": [
          {
            "name": "신평장림일반산업단지(인접)",
            "category": "산업단지",
            "sido": "부산",
            "lat": 35.0785,
            "lng": 128.9632,
            "straight_m": 819,
            "walk_m": 1024,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "ulsan-riverfore": {
      "apt_id": "ulsan-riverfore",
      "apt_name": "힐스테이트 울산역리버포레",
      "sido": "울산",
      "sigungu": "울주군",
      "dong": "삼남읍",
      "addr": "울산 울주군 삼남읍 신화리 1625번지",
      "sale_price_84": 71000,
      "cbd_commute": null,
      "nearby_apts": [
        {
          "name": "울산역신도시동문굿모닝힐 (84㎡)",
          "build_year": 2019,
          "lat": 35.5535,
          "lng": 129.1362,
          "straight_m": 331,
          "walk_m": 414,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 42800,
            "latest_jeonse": 30500,
            "latest_jeonse_ratio": 71.3,
            "sale_change_pct": -1.8,
            "jeonse_change_pct": 3.2,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 28200,
            "diff_pct": 65.9,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "e편한세상울산역어반스퀘어 (84㎡)",
          "build_year": 2022,
          "lat": 35.5625,
          "lng": 129.1245,
          "straight_m": 1788,
          "walk_m": 2235,
          "walk_min": 34,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 37000,
            "latest_jeonse": 26000,
            "latest_jeonse_ratio": 70.3,
            "sale_change_pct": -4.5,
            "jeonse_change_pct": 2.8,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 34000,
            "diff_pct": 91.9,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "우성스마트시티뷰 (84㎡)",
          "build_year": 2018,
          "lat": 35.5528,
          "lng": 129.1342,
          "straight_m": 444,
          "walk_m": 555,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 31500,
            "latest_jeonse": 23000,
            "latest_jeonse_ratio": 73.0,
            "sale_change_pct": -3.2,
            "jeonse_change_pct": 2.4,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 39500,
            "diff_pct": 125.4,
            "label": "주변 대비 높음"
          }
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": []
        },
        "elementary": [
          {
            "name": "삼남초등학교(인근)",
            "sido": "울산",
            "lat": 35.5478,
            "lng": 129.1415,
            "straight_m": 469,
            "walk_m": 586,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "언양중학교(인근)",
            "sido": "울산",
            "sigungu": "울주군",
            "lat": 35.5592,
            "lng": 129.1335,
            "achievement_avg": 76.5,
            "grads": 190,
            "sci_cnt": 0,
            "foreign_cnt": 2,
            "jasago_cnt": 2,
            "special_total": 4,
            "straight_m": 991,
            "walk_m": 1239,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "서울산보람병원(인근)",
            "grade": "종합병원",
            "sido": "울산",
            "lat": 35.5458,
            "lng": 129.1462,
            "straight_m": 914,
            "walk_m": 1142,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "태화강 상류 수변공원",
            "sido": "울산",
            "area_sqm": 180000,
            "lat": 35.5542,
            "lng": 129.1425,
            "straight_m": 457,
            "walk_m": 571,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "KTX·SRT 울산역 & 복합특화단지",
            "station": "KTX울산역",
            "sido": "울산",
            "status": "운영·개발중",
            "target_open": "복합환승·광역철도 추진",
            "note": "부산~양산~울산 광역철도(예타통과/추진)",
            "lat": 35.5515,
            "lng": 129.1385,
            "straight_km": 0.03
          }
        ]
      }
    },
    "gwangju-lunas535": {
      "apt_id": "gwangju-lunas535",
      "apt_name": "더루나스535",
      "sido": "광주",
      "sigungu": "북구",
      "dong": "용두동",
      "addr": "광주 북구 용두동 296-1번지",
      "sale_price_84": 72310,
      "cbd_commute": null,
      "nearby_apts": [
        {
          "name": "광주첨단2지구호반베르디움2단지 (84㎡)",
          "build_year": 2014,
          "lat": 35.2175,
          "lng": 126.8632,
          "straight_m": 679,
          "walk_m": 849,
          "walk_min": 13,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 52500,
            "latest_jeonse": 35000,
            "latest_jeonse_ratio": 66.7,
            "sale_change_pct": -2.4,
            "jeonse_change_pct": 3.8,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 19810,
            "diff_pct": 37.7,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "첨단2지구제일풍경채 (84㎡ 환산)",
          "build_year": 2014,
          "lat": 35.2188,
          "lng": 126.8655,
          "straight_m": 450,
          "walk_m": 562,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 49500,
            "latest_jeonse": 32500,
            "latest_jeonse_ratio": 65.7,
            "sale_change_pct": -1.9,
            "jeonse_change_pct": 3.5,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 22810,
            "diff_pct": 46.1,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "신용동 용두주공 (59㎡ 참고)",
          "build_year": 1998,
          "lat": 35.2202,
          "lng": 126.8672,
          "straight_m": 257,
          "walk_m": 321,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 14700,
            "latest_jeonse": 11500,
            "latest_jeonse_ratio": 78.2,
            "sale_change_pct": -3.1,
            "jeonse_change_pct": 1.2,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 57610,
            "diff_pct": 391.9,
            "label": "주변 대비 높음"
          }
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_cheomdan2",
              "sido": "광주",
              "sigungu": "북구",
              "tier": "소규모",
              "name": "첨단2지구·신용동 학원가",
              "count": 58,
              "lat": 35.2172,
              "lng": 126.8648,
              "straight_m": 638,
              "walk_m": 798,
              "walk_min": 12,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "용두초등학교",
            "sido": "광주",
            "lat": 35.2212,
            "lng": 126.8688,
            "straight_m": 187,
            "walk_m": 234,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "빛고을초등학교",
            "sido": "광주",
            "lat": 35.2178,
            "lng": 126.8615,
            "straight_m": 755,
            "walk_m": 944,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "용두중학교",
            "sido": "광주",
            "sigungu": "북구",
            "lat": 35.2205,
            "lng": 126.8698,
            "achievement_avg": 81.0,
            "grads": 215,
            "sci_cnt": 1,
            "foreign_cnt": 3,
            "jasago_cnt": 2,
            "special_total": 6,
            "straight_m": 305,
            "walk_m": 381,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "광주도시철도 2호선",
            "station": "첨단2·양산역(2단계 착공)",
            "sido": "광주",
            "status": "공사중",
            "target_open": "2029년 목표",
            "note": "광주 순환선 북구 첨단권역",
            "lat": 35.2138,
            "lng": 126.8685,
            "straight_km": 0.97
          }
        ]
      }
    },
    "gumi-hyeonggok-atera": {
      "apt_id": "gumi-hyeonggok-atera",
      "apt_name": "형곡 센트럴 아테라 (무순위)",
      "sido": "경북",
      "sigungu": "구미시",
      "dong": "형곡동",
      "addr": "경북 구미시 형곡동 일원",
      "sale_price_84": 38000,
      "cbd_commute": null,
      "nearby_apts": [
        {
          "name": "형곡금호어울림포레2차 (84㎡ 참고)",
          "build_year": 2018,
          "lat": 36.1142,
          "lng": 128.3328,
          "straight_m": 227,
          "walk_m": 284,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 37000,
            "latest_jeonse": 26500,
            "latest_jeonse_ratio": 71.6,
            "sale_change_pct": 1.8,
            "jeonse_change_pct": 3.4,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 1000,
            "diff_pct": 2.7,
            "label": "주변 시세 수준"
          }
        },
        {
          "name": "형곡금호어울림포레1차 (84㎡ 참고)",
          "build_year": 2017,
          "lat": 36.1152,
          "lng": 128.3315,
          "straight_m": 386,
          "walk_m": 482,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 36000,
            "latest_jeonse": 25500,
            "latest_jeonse_ratio": 70.8,
            "sale_change_pct": 1.5,
            "jeonse_change_pct": 3.1,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 2000,
            "diff_pct": 5.6,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "형곡풍림아이원 (84㎡ 참고)",
          "build_year": 2006,
          "lat": 36.1105,
          "lng": 128.3368,
          "straight_m": 323,
          "walk_m": 404,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 25500,
            "latest_jeonse": 19500,
            "latest_jeonse_ratio": 76.5,
            "sale_change_pct": 0.8,
            "jeonse_change_pct": 2.5,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 12500,
            "diff_pct": 49.0,
            "label": "주변 대비 높음"
          }
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_hyeonggok",
              "sido": "경북",
              "sigungu": "구미시",
              "tier": "소규모",
              "name": "형곡동 구미 대표 학원가",
              "count": 78,
              "lat": 36.1128,
              "lng": 128.3375,
              "straight_m": 298,
              "walk_m": 372,
              "walk_min": 6,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "형곡초등학교",
            "sido": "경북",
            "lat": 36.1135,
            "lng": 128.3362,
            "straight_m": 211,
            "walk_m": 264,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "형일초등학교",
            "sido": "경북",
            "lat": 36.1095,
            "lng": 128.3392,
            "straight_m": 559,
            "walk_m": 699,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "형곡중학교",
            "sido": "경북",
            "sigungu": "구미시",
            "lat": 36.1148,
            "lng": 128.3385,
            "achievement_avg": 83.2,
            "grads": 225,
            "sci_cnt": 1,
            "foreign_cnt": 3,
            "jasago_cnt": 3,
            "special_total": 7,
            "straight_m": 463,
            "walk_m": 579,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "차의과학대 구미차병원(인근)",
            "grade": "종합병원",
            "sido": "경북",
            "lat": 36.1138,
            "lng": 128.3432,
            "straight_m": 821,
            "walk_m": 1026,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "금오산도립공원(금오지)",
            "sido": "경북",
            "area_sqm": 450000,
            "lat": 36.1145,
            "lng": 128.3238,
            "straight_m": 960,
            "walk_m": 1200,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "대경선(대구권 광역철도)",
            "station": "구미역",
            "sido": "경북",
            "status": "개통운영중",
            "target_open": "운영중",
            "note": "구미~대구~경산 40분대 광역철도",
            "lat": 36.1285,
            "lng": 128.3308,
            "straight_km": 1.8
          }
        ]
      }
    },
    "chuncheon-centreville-unranked": {
      "apt_id": "chuncheon-centreville-unranked",
      "apt_name": "남춘천 센트레빌 (무순위)",
      "sido": "강원",
      "sigungu": "춘천시",
      "dong": "온의동",
      "addr": "강원 춘천시 (남춘천역 생활권)",
      "sale_price_84": 63000,
      "cbd_commute": null,
      "nearby_apts": [
        {
          "name": "춘천센트럴파크푸르지오 (84㎡)",
          "build_year": 2021,
          "lat": 37.8618,
          "lng": 127.7188,
          "straight_m": 492,
          "walk_m": 615,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 58700,
            "latest_jeonse": 36000,
            "latest_jeonse_ratio": 61.3,
            "sale_change_pct": 2.4,
            "jeonse_change_pct": 4.2,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 4300,
            "diff_pct": 7.3,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "온의롯데캐슬스카이클래스 (84㎡)",
          "build_year": 2015,
          "lat": 37.8655,
          "lng": 127.7178,
          "straight_m": 560,
          "walk_m": 700,
          "walk_min": 11,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 53500,
            "latest_jeonse": 34000,
            "latest_jeonse_ratio": 63.6,
            "sale_change_pct": 1.8,
            "jeonse_change_pct": 3.8,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 9500,
            "diff_pct": 17.8,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "춘천센트럴타워푸르지오 (84㎡)",
          "build_year": 2022,
          "lat": 37.8662,
          "lng": 127.7195,
          "straight_m": 462,
          "walk_m": 578,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 61000,
            "latest_jeonse": 37500,
            "latest_jeonse_ratio": 61.5,
            "sale_change_pct": 2.9,
            "jeonse_change_pct": 4.5,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 2000,
            "diff_pct": 3.3,
            "label": "주변 시세 수준"
          }
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "남춘천역",
            "sido": "강원",
            "lines": [
              "경춘선",
              "ITX-청춘"
            ],
            "is_transfer": false,
            "lat": 37.8641,
            "lng": 127.7238,
            "straight_m": 33,
            "walk_m": 41,
            "walk_min": 1,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_toegye",
              "sido": "강원",
              "sigungu": "춘천시",
              "tier": "소규모",
              "name": "퇴계·남춘천 학원가",
              "count": 56,
              "lat": 37.8592,
              "lng": 127.7295,
              "straight_m": 716,
              "walk_m": 895,
              "walk_min": 14,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "남춘천초등학교",
            "sido": "강원",
            "lat": 37.8618,
            "lng": 127.7278,
            "straight_m": 416,
            "walk_m": 520,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "남부초등학교",
            "sido": "강원",
            "lat": 37.8675,
            "lng": 127.7262,
            "straight_m": 462,
            "walk_m": 578,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "남춘천중학교",
            "sido": "강원",
            "sigungu": "춘천시",
            "lat": 37.8612,
            "lng": 127.7292,
            "achievement_avg": 80.5,
            "grads": 218,
            "sci_cnt": 1,
            "foreign_cnt": 3,
            "jasago_cnt": 2,
            "special_total": 6,
            "straight_m": 555,
            "walk_m": 694,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "이마트 춘천점",
            "brand": "이마트",
            "sido": "강원",
            "lat": 37.8642,
            "lng": 127.7175,
            "straight_m": 555,
            "walk_m": 694,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "롯데마트 춘천점",
            "brand": "롯데마트",
            "sido": "강원",
            "lat": 37.8615,
            "lng": 127.7248,
            "straight_m": 270,
            "walk_m": 338,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "공지천 의암공원",
            "sido": "강원",
            "area_sqm": 290000,
            "lat": 37.8698,
            "lng": 127.7155,
            "straight_m": 988,
            "walk_m": 1235,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "동서고속화철도(춘천~속초)",
            "station": "춘천역(연계)",
            "sido": "강원",
            "status": "공사중",
            "target_open": "2027년 말 목표",
            "note": "용산~춘천~속초 KTX 직결",
            "lat": 37.8848,
            "lng": 127.7172,
            "straight_km": 2.41
          },
          {
            "line": "GTX-B 춘천 연장",
            "station": "남춘천역(추진)",
            "sido": "강원",
            "status": "연장추진",
            "target_open": "2030년 이후",
            "note": "강원·춘천 수도권 급행 연계",
            "lat": 37.8641,
            "lng": 127.7238,
            "straight_km": 0.03
          }
        ]
      }
    }
  }
};
