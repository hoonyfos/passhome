/**
 * 패스홈(PASS HOME) 입지가치 분석 데이터 (infra_data.js)
 * - 자동 갱신 시각: 2027-01-02 07:29 KST
 * - 신규 분양 공고는 scripts/update_infra_data.py가 매일 자동 증분 추가합니다.
 */
window.INFRA_DATA = {
  "updated_at": "2027-01-02 07:29",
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
      },
      {
        "name": "천안역",
        "sido": "충남",
        "lines": [
          "1호선"
        ],
        "is_transfer": false,
        "lat": 36.810523,
        "lng": 127.146489
      },
      {
        "name": "봉명역",
        "sido": "충남",
        "lines": [
          "1호선"
        ],
        "is_transfer": false,
        "lat": 36.80142,
        "lng": 127.136038
      },
      {
        "name": "양평역",
        "sido": "서울",
        "lines": [
          "5호선"
        ],
        "is_transfer": false,
        "lat": 37.52558,
        "lng": 126.886419
      },
      {
        "name": "영등포구청역",
        "sido": "서울",
        "lines": [
          "5호선",
          "2호선"
        ],
        "is_transfer": true,
        "lat": 37.524229,
        "lng": 126.895322
      },
      {
        "name": "문래역",
        "sido": "서울",
        "lines": [
          "2호선"
        ],
        "is_transfer": false,
        "lat": 37.517976,
        "lng": 126.894779
      },
      {
        "name": "구반포역",
        "sido": "서울",
        "lines": [
          "9호선"
        ],
        "is_transfer": false,
        "lat": 37.50144,
        "lng": 126.987465
      },
      {
        "name": "동작역",
        "sido": "서울",
        "lines": [
          "4호선",
          "9호선"
        ],
        "is_transfer": true,
        "lat": 37.50298,
        "lng": 126.980315
      },
      {
        "name": "신반포역",
        "sido": "서울",
        "lines": [
          "9호선"
        ],
        "is_transfer": false,
        "lat": 37.503509,
        "lng": 126.996082
      },
      {
        "name": "덕계역",
        "sido": "경기",
        "lines": [
          "1호선"
        ],
        "is_transfer": false,
        "lat": 37.818753,
        "lng": 127.056692
      },
      {
        "name": "괴정역",
        "sido": "부산",
        "lines": [
          "부산1호선"
        ],
        "is_transfer": false,
        "lat": 35.099936,
        "lng": 128.992487
      },
      {
        "name": "사하역",
        "sido": "부산",
        "lines": [
          "부산1호선"
        ],
        "is_transfer": false,
        "lat": 35.099768,
        "lng": 128.983395
      },
      {
        "name": "검단사거리역",
        "sido": "인천",
        "lines": [
          "인천2호선"
        ],
        "is_transfer": false,
        "lat": 37.60166,
        "lng": 126.656438
      },
      {
        "name": "금사역",
        "sido": "부산",
        "lines": [
          "부산4호선"
        ],
        "is_transfer": false,
        "lat": 35.215786,
        "lng": 129.115121
      },
      {
        "name": "반여농산물시장역",
        "sido": "부산",
        "lines": [
          "부산4호선"
        ],
        "is_transfer": false,
        "lat": 35.21775,
        "lng": 129.123996
      },
      {
        "name": "거제해맞이역",
        "sido": "부산",
        "lines": [
          "동해선"
        ],
        "is_transfer": false,
        "lat": 35.181207,
        "lng": 129.069007
      },
      {
        "name": "시청역",
        "sido": "부산",
        "lines": [
          "부산1호선"
        ],
        "is_transfer": false,
        "lat": 35.179679,
        "lng": 129.076559
      },
      {
        "name": "교대역",
        "sido": "서울",
        "lines": [
          "3호선",
          "2호선"
        ],
        "is_transfer": true,
        "lat": 37.492743,
        "lng": 127.013868
      },
      {
        "name": "의왕역",
        "sido": "경기",
        "lines": [
          "1호선"
        ],
        "is_transfer": false,
        "lat": 37.320342,
        "lng": 126.947977
      },
      {
        "name": "일광역",
        "sido": "부산",
        "lines": [
          "동해선"
        ],
        "is_transfer": false,
        "lat": 35.267581,
        "lng": 129.233093
      },
      {
        "name": "보라매역",
        "sido": "서울",
        "lines": [
          "7호선",
          "신림선"
        ],
        "is_transfer": true,
        "lat": 37.499921,
        "lng": 126.920612
      },
      {
        "name": "보라매공원역",
        "sido": "서울",
        "lines": [
          "신림선"
        ],
        "is_transfer": false,
        "lat": 37.495446,
        "lng": 126.918141
      },
      {
        "name": "보라매병원역",
        "sido": "서울",
        "lines": [
          "신림선"
        ],
        "is_transfer": false,
        "lat": 37.492964,
        "lng": 126.92355
      },
      {
        "name": "신대방삼거리역",
        "sido": "서울",
        "lines": [
          "7호선"
        ],
        "is_transfer": false,
        "lat": 37.499757,
        "lng": 126.928211
      },
      {
        "name": "서울지방병무청역",
        "sido": "서울",
        "lines": [
          "신림선"
        ],
        "is_transfer": false,
        "lat": 37.506055,
        "lng": 126.922714
      },
      {
        "name": "영등포시장역",
        "sido": "서울",
        "lines": [
          "5호선"
        ],
        "is_transfer": false,
        "lat": 37.522709,
        "lng": 126.90518
      },
      {
        "name": "영등포역",
        "sido": "서울",
        "lines": [
          "1호선"
        ],
        "is_transfer": false,
        "lat": 37.515673,
        "lng": 126.90755
      },
      {
        "name": "지게골역",
        "sido": "부산",
        "lines": [
          "부산2호선"
        ],
        "is_transfer": false,
        "lat": 35.135563,
        "lng": 129.074424
      },
      {
        "name": "못골역",
        "sido": "부산",
        "lines": [
          "부산2호선"
        ],
        "is_transfer": false,
        "lat": 35.134725,
        "lng": 129.084381
      },
      {
        "name": "한대앞역",
        "sido": "경기",
        "lines": [
          "수인분당선",
          "4호선"
        ],
        "is_transfer": true,
        "lat": 37.310207,
        "lng": 126.853246
      },
      {
        "name": "초량역",
        "sido": "부산",
        "lines": [
          "부산1호선"
        ],
        "is_transfer": false,
        "lat": 35.12053,
        "lng": 129.042661
      },
      {
        "name": "부산역",
        "sido": "부산",
        "lines": [
          "부산1호선"
        ],
        "is_transfer": false,
        "lat": 35.114541,
        "lng": 129.039344
      },
      {
        "name": "동매역",
        "sido": "부산",
        "lines": [
          "부산1호선"
        ],
        "is_transfer": false,
        "lat": 35.089756,
        "lng": 128.973526
      },
      {
        "name": "천왕역",
        "sido": "서울",
        "lines": [
          "7호선"
        ],
        "is_transfer": false,
        "lat": 37.486856,
        "lng": 126.838605
      },
      {
        "name": "오류동역",
        "sido": "서울",
        "lines": [
          "1호선"
        ],
        "is_transfer": false,
        "lat": 37.494397,
        "lng": 126.844807
      },
      {
        "name": "서정리역",
        "sido": "경기",
        "lines": [
          "1호선"
        ],
        "is_transfer": false,
        "lat": 37.056564,
        "lng": 127.052882
      },
      {
        "name": "박촌역",
        "sido": "인천",
        "lines": [
          "인천1호선"
        ],
        "is_transfer": false,
        "lat": 37.553661,
        "lng": 126.745067
      },
      {
        "name": "시흥능곡역",
        "sido": "경기",
        "lines": [
          "서해선"
        ],
        "is_transfer": false,
        "lat": 37.369947,
        "lng": 126.808721
      },
      {
        "name": "신당역",
        "sido": "서울",
        "lines": [
          "2호선",
          "6호선"
        ],
        "is_transfer": true,
        "lat": 37.565673,
        "lng": 127.019478
      },
      {
        "name": "동묘앞역",
        "sido": "서울",
        "lines": [
          "6호선",
          "1호선"
        ],
        "is_transfer": true,
        "lat": 37.572172,
        "lng": 127.015726
      },
      {
        "name": "신설동역",
        "sido": "서울",
        "lines": [
          "2호선",
          "1호선",
          "우이신설선"
        ],
        "is_transfer": true,
        "lat": 37.574805,
        "lng": 127.024918
      },
      {
        "name": "동대문역",
        "sido": "서울",
        "lines": [
          "1호선",
          "4호선"
        ],
        "is_transfer": true,
        "lat": 37.571669,
        "lng": 127.010634
      },
      {
        "name": "상왕십리역",
        "sido": "서울",
        "lines": [
          "2호선"
        ],
        "is_transfer": false,
        "lat": 37.564437,
        "lng": 127.029272
      },
      {
        "name": "선유도역",
        "sido": "서울",
        "lines": [
          "9호선"
        ],
        "is_transfer": false,
        "lat": 37.538159,
        "lng": 126.893334
      },
      {
        "name": "신목동역",
        "sido": "서울",
        "lines": [
          "9호선"
        ],
        "is_transfer": false,
        "lat": 37.544288,
        "lng": 126.883096
      },
      {
        "name": "왕십리역",
        "sido": "서울",
        "lines": [
          "5호선",
          "2호선",
          "경의중앙선",
          "수인분당선"
        ],
        "is_transfer": true,
        "lat": 37.56204,
        "lng": 127.037331
      },
      {
        "name": "마장역",
        "sido": "서울",
        "lines": [
          "5호선"
        ],
        "is_transfer": false,
        "lat": 37.566139,
        "lng": 127.042985
      },
      {
        "name": "행당역",
        "sido": "서울",
        "lines": [
          "5호선"
        ],
        "is_transfer": false,
        "lat": 37.557364,
        "lng": 127.029512
      },
      {
        "name": "산성역",
        "sido": "경기",
        "lines": [
          "8호선"
        ],
        "is_transfer": false,
        "lat": 37.456881,
        "lng": 127.149942
      },
      {
        "name": "남위례역",
        "sido": "경기",
        "lines": [
          "8호선"
        ],
        "is_transfer": false,
        "lat": 37.462723,
        "lng": 127.139351
      },
      {
        "name": "마천역",
        "sido": "경기",
        "lines": [
          "5호선"
        ],
        "is_transfer": false,
        "lat": 37.495038,
        "lng": 127.15286
      },
      {
        "name": "망우역",
        "sido": "서울",
        "lines": [
          "경의중앙선",
          "경춘선"
        ],
        "is_transfer": true,
        "lat": 37.599296,
        "lng": 127.092367
      },
      {
        "name": "상봉역",
        "sido": "서울",
        "lines": [
          "7호선",
          "경의중앙선",
          "경춘선"
        ],
        "is_transfer": true,
        "lat": 37.595585,
        "lng": 127.085754
      },
      {
        "name": "면목역",
        "sido": "서울",
        "lines": [
          "7호선"
        ],
        "is_transfer": false,
        "lat": 37.588715,
        "lng": 127.087504
      },
      {
        "name": "시청역",
        "sido": "서울",
        "lines": [
          "2호선",
          "1호선"
        ],
        "is_transfer": true,
        "lat": 37.563682,
        "lng": 126.975598
      },
      {
        "name": "서대문역",
        "sido": "서울",
        "lines": [
          "5호선"
        ],
        "is_transfer": false,
        "lat": 37.565752,
        "lng": 126.966638
      },
      {
        "name": "서울역",
        "sido": "서울",
        "lines": [
          "경의중앙선",
          "1호선",
          "GTX-A"
        ],
        "is_transfer": true,
        "lat": 37.556933,
        "lng": 126.971318
      },
      {
        "name": "충정로역",
        "sido": "서울",
        "lines": [
          "2호선",
          "5호선"
        ],
        "is_transfer": true,
        "lat": 37.559763,
        "lng": 126.964492
      },
      {
        "name": "회현역",
        "sido": "서울",
        "lines": [
          "4호선"
        ],
        "is_transfer": false,
        "lat": 37.558761,
        "lng": 126.978437
      },
      {
        "name": "광화문역",
        "sido": "서울",
        "lines": [
          "5호선"
        ],
        "is_transfer": false,
        "lat": 37.571648,
        "lng": 126.976497
      },
      {
        "name": "을지로입구역",
        "sido": "서울",
        "lines": [
          "2호선"
        ],
        "is_transfer": false,
        "lat": 37.566036,
        "lng": 126.982195
      },
      {
        "name": "경복궁역",
        "sido": "서울",
        "lines": [
          "3호선"
        ],
        "is_transfer": false,
        "lat": 37.575806,
        "lng": 126.973691
      },
      {
        "name": "종각역",
        "sido": "서울",
        "lines": [
          "1호선"
        ],
        "is_transfer": false,
        "lat": 37.570228,
        "lng": 126.983151
      },
      {
        "name": "매교역",
        "sido": "경기",
        "lines": [
          "수인분당선"
        ],
        "is_transfer": false,
        "lat": 37.265483,
        "lng": 127.01589
      },
      {
        "name": "안산역",
        "sido": "경기",
        "lines": [
          "수인분당선"
        ],
        "is_transfer": false,
        "lat": 37.327401,
        "lng": 126.788019
      },
      {
        "name": "수원역",
        "sido": "경기",
        "lines": [
          "수인분당선",
          "1호선"
        ],
        "is_transfer": true,
        "lat": 37.266283,
        "lng": 127.000248
      },
      {
        "name": "양천향교역",
        "sido": "서울",
        "lines": [
          "9호선"
        ],
        "is_transfer": false,
        "lat": 37.568081,
        "lng": 126.841979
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
      },
      {
        "id": "acad_apt-2026000652",
        "sido": "서울",
        "sigungu": "서대문구",
        "tier": "대형",
        "name": "홍은동 대형학원가",
        "count": 183,
        "lat": 37.584218,
        "lng": 126.924676
      },
      {
        "id": "acad_apt-2026000534",
        "sido": "충남",
        "sigungu": "천안시 서북구",
        "tier": "소규모",
        "name": "성정동 소규모학원가",
        "count": 64,
        "lat": 36.808798,
        "lng": 127.141991
      },
      {
        "id": "acad_apt-2026000651",
        "sido": "서울",
        "sigungu": "영등포구",
        "tier": "대형",
        "name": "영등포구 대형학원가",
        "count": 204,
        "lat": 37.524995,
        "lng": 126.888171
      },
      {
        "id": "acad_apt-2026000608",
        "sido": "서울",
        "sigungu": "서초구",
        "tier": "대형",
        "name": "반포동 대형학원가",
        "count": 127,
        "lat": 37.50213,
        "lng": 126.986909
      },
      {
        "id": "acad_apt-2026000613",
        "sido": "서울",
        "sigungu": "동대문구",
        "tier": "대형",
        "name": "장안동 대형학원가",
        "count": 273,
        "lat": 37.572698,
        "lng": 127.073344
      },
      {
        "id": "acad_apt-2026000648",
        "sido": "경기",
        "sigungu": "수원시 권선구",
        "tier": "대형",
        "name": "금곡동 대형학원가",
        "count": 211,
        "lat": 37.273417,
        "lng": 126.953783
      },
      {
        "id": "acad_apt-2026000642",
        "sido": "경기",
        "sigungu": "양주시",
        "tier": "소규모",
        "name": "덕계동 소규모학원가",
        "count": 64,
        "lat": 37.8186,
        "lng": 127.055514
      },
      {
        "id": "acad_apt-2026000641",
        "sido": "경남",
        "sigungu": "진주시",
        "tier": "대형",
        "name": "판문동 대형학원가",
        "count": 103,
        "lat": 35.167033,
        "lng": 128.045509
      },
      {
        "id": "acad_apt-2026000620",
        "sido": "부산",
        "sigungu": "사하구",
        "tier": "대형",
        "name": "괴정동 대형학원가",
        "count": 119,
        "lat": 35.094862,
        "lng": 128.991402
      },
      {
        "id": "acad_apt-2026000569",
        "sido": "충북",
        "sigungu": "청주시 청원구",
        "tier": "소규모",
        "name": "오창읍 소규모학원가",
        "count": 57,
        "lat": 36.713047,
        "lng": 127.429327
      },
      {
        "id": "acad_apt-2026000646",
        "sido": "경기",
        "sigungu": "평택시",
        "tier": "소규모",
        "name": "고덕동 소규모학원가",
        "count": 45,
        "lat": 37.039764,
        "lng": 127.023982
      },
      {
        "id": "acad_apt-2026000645",
        "sido": "경기",
        "sigungu": "평택시",
        "tier": "소규모",
        "name": "고덕동 소규모학원가",
        "count": 45,
        "lat": 37.039764,
        "lng": 127.023982
      },
      {
        "id": "acad_apt-2026000640",
        "sido": "경기",
        "sigungu": "평택시",
        "tier": "소규모",
        "name": "고덕동 소규모학원가",
        "count": 45,
        "lat": 37.039764,
        "lng": 127.023982
      },
      {
        "id": "acad_apt-2026000623",
        "sido": "대전",
        "sigungu": "서구",
        "tier": "대형",
        "name": "도안동 대형학원가",
        "count": 105,
        "lat": 36.309927,
        "lng": 127.346957
      },
      {
        "id": "acad_apt-2026000634",
        "sido": "전북",
        "sigungu": "익산시",
        "tier": "대형",
        "name": "영등동 대형학원가",
        "count": 163,
        "lat": 35.952275,
        "lng": 126.969861
      },
      {
        "id": "acad_apt-2026000635",
        "sido": "경기",
        "sigungu": "시흥시",
        "tier": "대형",
        "name": "은행동 대형학원가",
        "count": 128,
        "lat": 37.43219,
        "lng": 126.794125
      },
      {
        "id": "acad_apt-2026000624",
        "sido": "부산",
        "sigungu": "해운대구",
        "tier": "소규모",
        "name": "반여동 소규모학원가",
        "count": 68,
        "lat": 35.205705,
        "lng": 129.119801
      },
      {
        "id": "acad_apt-2026000610",
        "sido": "경기",
        "sigungu": "성남시 중원구",
        "tier": "대형",
        "name": "금광동 대형학원가",
        "count": 178,
        "lat": 37.450045,
        "lng": 127.159504
      },
      {
        "id": "acad_apt-2026000609",
        "sido": "부산",
        "sigungu": "서구",
        "tier": "대형",
        "name": "서구 대형학원가",
        "count": 129,
        "lat": 35.1137,
        "lng": 129.012093
      },
      {
        "id": "acad_apt-2026000606",
        "sido": "부산",
        "sigungu": "부산진구",
        "tier": "대형",
        "name": "양정동 대형학원가",
        "count": 157,
        "lat": 35.173971,
        "lng": 129.069598
      },
      {
        "id": "acad_apt-2026000621",
        "sido": "경기",
        "sigungu": "의정부시",
        "tier": "소규모",
        "name": "고산동 소규모학원가",
        "count": 44,
        "lat": 37.72634,
        "lng": 127.105812
      },
      {
        "id": "acad_apt-2026000447",
        "sido": "광주",
        "sigungu": "북구",
        "tier": "대형",
        "name": "용두동 대형학원가",
        "count": 139,
        "lat": 35.213301,
        "lng": 126.875077
      },
      {
        "id": "acad_apt-2026000617",
        "sido": "경기",
        "sigungu": "의정부시",
        "tier": "소규모",
        "name": "고산동 소규모학원가",
        "count": 72,
        "lat": 37.726078,
        "lng": 127.105962
      },
      {
        "id": "acad_apt-2026000547",
        "sido": "서울",
        "sigungu": "서초구",
        "tier": "대형",
        "name": "서초동 대형학원가",
        "count": 414,
        "lat": 37.490282,
        "lng": 127.01972
      },
      {
        "id": "acad_apt-2026000618",
        "sido": "경기",
        "sigungu": "의왕시",
        "tier": "소규모",
        "name": "삼동 소규모학원가",
        "count": 46,
        "lat": 37.320596,
        "lng": 126.956189
      },
      {
        "id": "acad_apt-2026000589",
        "sido": "경북",
        "sigungu": "영주시",
        "tier": "소규모",
        "name": "가흥동 소규모학원가",
        "count": 68,
        "lat": 36.818218,
        "lng": 128.604116
      },
      {
        "id": "acad_rem-2026930054",
        "sido": "서울",
        "sigungu": "동작구",
        "tier": "대형",
        "name": "신대방동 대형학원가",
        "count": 325,
        "lat": 37.499454,
        "lng": 126.920769
      },
      {
        "id": "acad_rem-2026930052",
        "sido": "경기",
        "sigungu": "평택시",
        "tier": "소규모",
        "name": "평택시 소규모학원가",
        "count": 68,
        "lat": 37.019609,
        "lng": 127.082039
      },
      {
        "id": "acad_rem-2026910327",
        "sido": "서울",
        "sigungu": "영등포구",
        "tier": "대형",
        "name": "영등포구 대형학원가",
        "count": 212,
        "lat": 37.519034,
        "lng": 126.900873
      },
      {
        "id": "acad_rem-2026910325",
        "sido": "부산",
        "sigungu": "남구",
        "tier": "대형",
        "name": "문현동 대형학원가",
        "count": 126,
        "lat": 35.133774,
        "lng": 129.075163
      },
      {
        "id": "acad_rem-2026910326",
        "sido": "경기",
        "sigungu": "안산시 상록구",
        "tier": "소규모",
        "name": "성포동 소규모학원가",
        "count": 60,
        "lat": 37.318971,
        "lng": 126.845099
      },
      {
        "id": "acad_rem-2026910330",
        "sido": "부산",
        "sigungu": "동구",
        "tier": "소규모",
        "name": "초량3동 소규모학원가",
        "count": 70,
        "lat": 35.122532,
        "lng": 129.039668
      },
      {
        "id": "acad_rem-2026910324",
        "sido": "부산",
        "sigungu": "사하구",
        "tier": "소규모",
        "name": "장림동 소규모학원가",
        "count": 46,
        "lat": 35.080911,
        "lng": 128.972231
      },
      {
        "id": "acad_rem-2026910319",
        "sido": "강원",
        "sigungu": "춘천시",
        "tier": "소규모",
        "name": "효자동 소규모학원가",
        "count": 83,
        "lat": 37.872147,
        "lng": 127.72272
      },
      {
        "id": "acad_rem-2026910317",
        "sido": "경북",
        "sigungu": "구미시",
        "tier": "대형",
        "name": "형곡동 대형학원가",
        "count": 151,
        "lat": 36.113531,
        "lng": 128.332163
      },
      {
        "id": "acad_rem-2026910316",
        "sido": "부산",
        "sigungu": "연제구",
        "tier": "대형",
        "name": "연산동 대형학원가",
        "count": 178,
        "lat": 35.186859,
        "lng": 129.105619
      },
      {
        "id": "acad_rem-2026910314",
        "sido": "서울",
        "sigungu": "구로구",
        "tier": "대형",
        "name": "구로구 대형학원가",
        "count": 101,
        "lat": 37.488782,
        "lng": 126.839536
      },
      {
        "id": "acad_rem-2026910321",
        "sido": "인천",
        "sigungu": "서해구",
        "tier": "소규모",
        "name": "청라동 소규모학원가",
        "count": 56,
        "lat": 37.538734,
        "lng": 126.622483
      },
      {
        "id": "acad_rem-2026910315",
        "sido": "경기",
        "sigungu": "용인시 기흥구",
        "tier": "대형",
        "name": "마북동 대형학원가",
        "count": 158,
        "lat": 37.294879,
        "lng": 127.117204
      },
      {
        "id": "acad_rem-2026910320",
        "sido": "경기",
        "sigungu": "평택시",
        "tier": "소규모",
        "name": "평택시 소규모학원가",
        "count": 96,
        "lat": 37.05131,
        "lng": 127.053684
      },
      {
        "id": "acad_rem-2026930049",
        "sido": "경기",
        "sigungu": "시흥시",
        "tier": "소규모",
        "name": "시흥시 소규모학원가",
        "count": 77,
        "lat": 37.367782,
        "lng": 126.805415
      },
      {
        "id": "acad_rem-2026910313",
        "sido": "경기",
        "sigungu": "화성시 동탄구",
        "tier": "대형",
        "name": "반송동 대형학원가",
        "count": 426,
        "lat": 37.202392,
        "lng": 127.071255
      },
      {
        "id": "acad_rem-2026910312",
        "sido": "경기",
        "sigungu": "화성시 동탄구",
        "tier": "대형",
        "name": "반송동 대형학원가",
        "count": 387,
        "lat": 37.20477,
        "lng": 127.071573
      },
      {
        "id": "acad_rem-2026910322",
        "sido": "서울",
        "sigungu": "중구",
        "tier": "대형",
        "name": "황학동 대형학원가",
        "count": 153,
        "lat": 37.569795,
        "lng": 127.02151
      },
      {
        "id": "acad_rem-2026910329",
        "sido": "경북",
        "sigungu": "구미시",
        "tier": "소규모",
        "name": "도량동 소규모학원가",
        "count": 88,
        "lat": 36.15009,
        "lng": 128.330765
      },
      {
        "id": "acad_urb-2026950104",
        "sido": "서울",
        "sigungu": "영등포구",
        "tier": "대형",
        "name": "영등포구 대형학원가",
        "count": 116,
        "lat": 37.539535,
        "lng": 126.892647
      },
      {
        "id": "acad_urb-2026950102",
        "sido": "서울",
        "sigungu": "성동구",
        "tier": "대형",
        "name": "도선동 대형학원가",
        "count": 263,
        "lat": 37.562342,
        "lng": 127.034308
      },
      {
        "id": "acad_urb-2026950101",
        "sido": "경기",
        "sigungu": "성남시 수정구",
        "tier": "소규모",
        "name": "복정동 소규모학원가",
        "count": 43,
        "lat": 37.45466,
        "lng": 127.148561
      },
      {
        "id": "acad_urb-2026950100",
        "sido": "경기",
        "sigungu": "하남시",
        "tier": "소규모",
        "name": "학암동 소규모학원가",
        "count": 93,
        "lat": 37.487838,
        "lng": 127.158266
      },
      {
        "id": "acad_urb-2026950099",
        "sido": "서울",
        "sigungu": "중랑구",
        "tier": "대형",
        "name": "상봉동 대형학원가",
        "count": 184,
        "lat": 37.596861,
        "lng": 127.0926
      },
      {
        "id": "acad_urb-2026950089",
        "sido": "인천",
        "sigungu": "서해구",
        "tier": "소규모",
        "name": "청라동 소규모학원가",
        "count": 56,
        "lat": 37.538734,
        "lng": 126.622483
      },
      {
        "id": "acad_urb-2026950097",
        "sido": "충북",
        "sigungu": "청주시 흥덕구",
        "tier": "소규모",
        "name": "오송읍 소규모학원가",
        "count": 48,
        "lat": 36.631066,
        "lng": 127.329231
      },
      {
        "id": "acad_urb-2026950098",
        "sido": "경기",
        "sigungu": "안산시 상록구",
        "tier": "소규모",
        "name": "성포동 소규모학원가",
        "count": 60,
        "lat": 37.318971,
        "lng": 126.845099
      },
      {
        "id": "acad_lh-sale-0000061239",
        "sido": "경기",
        "sigungu": "",
        "tier": "대형",
        "name": "경기 대형학원가",
        "count": 193,
        "lat": 37.274651,
        "lng": 127.010427
      },
      {
        "id": "acad_sh-sale-20261228-1",
        "sido": "서울",
        "sigungu": "",
        "tier": "소규모",
        "name": "서울 소규모학원가",
        "count": 96,
        "lat": 37.563429,
        "lng": 126.97218
      },
      {
        "id": "acad_sh-sale-20261228-2",
        "sido": "서울",
        "sigungu": "",
        "tier": "대형",
        "name": "서울 대형학원가",
        "count": 123,
        "lat": 37.566024,
        "lng": 126.970735
      },
      {
        "id": "acad_sh-sale-20261228-3",
        "sido": "서울",
        "sigungu": "",
        "tier": "대형",
        "name": "서울 대형학원가",
        "count": 140,
        "lat": 37.569436,
        "lng": 126.972693
      },
      {
        "id": "acad_sh-sale-20261228-4",
        "sido": "서울",
        "sigungu": "",
        "tier": "대형",
        "name": "서울 대형학원가",
        "count": 148,
        "lat": 37.571385,
        "lng": 126.972809
      },
      {
        "id": "acad_sh-sale-20261228-5",
        "sido": "서울",
        "sigungu": "",
        "tier": "소규모",
        "name": "서울 소규모학원가",
        "count": 74,
        "lat": 37.562522,
        "lng": 126.975638
      },
      {
        "id": "acad_sh-sale-20261229-1",
        "sido": "서울",
        "sigungu": "",
        "tier": "소규모",
        "name": "서울 소규모학원가",
        "count": 96,
        "lat": 37.563429,
        "lng": 126.97218
      },
      {
        "id": "acad_sh-sale-20261229-2",
        "sido": "서울",
        "sigungu": "",
        "tier": "대형",
        "name": "서울 대형학원가",
        "count": 123,
        "lat": 37.566024,
        "lng": 126.970735
      },
      {
        "id": "acad_sh-sale-20261228-6",
        "sido": "서울",
        "sigungu": "",
        "tier": "대형",
        "name": "서울 대형학원가",
        "count": 101,
        "lat": 37.56366,
        "lng": 126.97582
      },
      {
        "id": "acad_sh-sale-20261228-7",
        "sido": "서울",
        "sigungu": "",
        "tier": "대형",
        "name": "서울 대형학원가",
        "count": 137,
        "lat": 37.566297,
        "lng": 126.976478
      },
      {
        "id": "acad_apt-2026000656",
        "sido": "경기",
        "sigungu": "고양시 덕양구",
        "tier": "소규모",
        "name": "도내동 소규모학원가",
        "count": 82,
        "lat": 37.628479,
        "lng": 126.868266
      },
      {
        "id": "acad_apt-2026000655",
        "sido": "경기",
        "sigungu": "고양시 덕양구",
        "tier": "소규모",
        "name": "도내동 소규모학원가",
        "count": 82,
        "lat": 37.628479,
        "lng": 126.868266
      },
      {
        "id": "acad_lh-sale-0000061242",
        "sido": "경기",
        "sigungu": "",
        "tier": "대형",
        "name": "경기 대형학원가",
        "count": 100,
        "lat": 37.645156,
        "lng": 126.887045
      },
      {
        "id": "acad_lh-sale-0000061241",
        "sido": "경기",
        "sigungu": "",
        "tier": "대형",
        "name": "경기 대형학원가",
        "count": 116,
        "lat": 37.279376,
        "lng": 127.003499
      },
      {
        "id": "acad_lh-sale-0000061243",
        "sido": "경기",
        "sigungu": "",
        "tier": "대형",
        "name": "경기 대형학원가",
        "count": 208,
        "lat": 37.271256,
        "lng": 127.005994
      },
      {
        "id": "acad_lh-sale-0000061244",
        "sido": "경기",
        "sigungu": "",
        "tier": "대형",
        "name": "경기 대형학원가",
        "count": 100,
        "lat": 37.645156,
        "lng": 126.887045
      },
      {
        "id": "acad_sh-sale-20261230-1",
        "sido": "서울",
        "sigungu": "",
        "tier": "소규모",
        "name": "가양동 소규모학원가",
        "count": 88,
        "lat": 37.569249,
        "lng": 126.847182
      },
      {
        "id": "acad_sh-sale-20261229-3",
        "sido": "서울",
        "sigungu": "",
        "tier": "대형",
        "name": "서울 대형학원가",
        "count": 139,
        "lat": 37.569436,
        "lng": 126.972693
      },
      {
        "id": "acad_lh-sale-0000061227",
        "sido": "세종",
        "sigungu": "세종시",
        "tier": "대형",
        "name": "세종시 대형학원가",
        "count": 166,
        "lat": 36.476352,
        "lng": 127.288364
      },
      {
        "id": "acad_sh-sale-20261228-8",
        "sido": "서울",
        "sigungu": "",
        "tier": "대형",
        "name": "서울 대형학원가",
        "count": 164,
        "lat": 37.569867,
        "lng": 126.975808
      },
      {
        "id": "acad_sh-sale-20261231-2",
        "sido": "서울",
        "sigungu": "",
        "tier": "대형",
        "name": "서울 대형학원가",
        "count": 123,
        "lat": 37.566024,
        "lng": 126.970735
      },
      {
        "id": "acad_sh-sale-20270101-1",
        "sido": "서울",
        "sigungu": "",
        "tier": "소규모",
        "name": "서울 소규모학원가",
        "count": 96,
        "lat": 37.563429,
        "lng": 126.97218
      },
      {
        "id": "acad_sh-sale-20261231-3",
        "sido": "서울",
        "sigungu": "",
        "tier": "대형",
        "name": "서울 대형학원가",
        "count": 139,
        "lat": 37.569436,
        "lng": 126.972693
      },
      {
        "id": "acad_sh-sale-20261229-6",
        "sido": "서울",
        "sigungu": "",
        "tier": "대형",
        "name": "서울 대형학원가",
        "count": 101,
        "lat": 37.56366,
        "lng": 126.97582
      },
      {
        "id": "acad_sh-sale-20261229-5",
        "sido": "서울",
        "sigungu": "",
        "tier": "소규모",
        "name": "서울 소규모학원가",
        "count": 74,
        "lat": 37.562522,
        "lng": 126.975638
      },
      {
        "id": "acad_sh-sale-20261230-4",
        "sido": "서울",
        "sigungu": "",
        "tier": "소규모",
        "name": "가양동 소규모학원가",
        "count": 89,
        "lat": 37.569249,
        "lng": 126.847182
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
      },
      {
        "name": "명지초등학교",
        "sido": "서울",
        "lat": 37.58364,
        "lng": 126.928239,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "충암초등학교",
        "sido": "서울",
        "lat": 37.585428,
        "lng": 126.9225,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울홍연초등학교",
        "sido": "서울",
        "lat": 37.581962,
        "lng": 126.930813,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울응암초등학교",
        "sido": "서울",
        "lat": 37.588426,
        "lng": 126.921826,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "천안와촌초등학교",
        "sido": "충남",
        "lat": 36.806304,
        "lng": 127.144716,
        "students_per_class": 23.2,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "천안성정초등학교",
        "sido": "충남",
        "lat": 36.815605,
        "lng": 127.140528,
        "students_per_class": 23.2,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "천안봉명초등학교",
        "sido": "충남",
        "lat": 36.805382,
        "lng": 127.135023,
        "students_per_class": 23.2,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "천안봉서초등학교",
        "sido": "충남",
        "lat": 36.812505,
        "lng": 127.131216,
        "students_per_class": 23.2,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "서울당중초등학교",
        "sido": "서울",
        "lat": 37.52643,
        "lng": 126.890233,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울영문초등학교",
        "sido": "서울",
        "lat": 37.51962,
        "lng": 126.887632,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울문래초등학교",
        "sido": "서울",
        "lat": 37.518216,
        "lng": 126.893217,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울경인초등학교",
        "sido": "서울",
        "lat": 37.533072,
        "lng": 126.886354,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울반포초등학교",
        "sido": "서울",
        "lat": 37.503163,
        "lng": 126.991025,
        "students_per_class": 25.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "서울서래초등학교",
        "sido": "서울",
        "lat": 37.496268,
        "lng": 126.989334,
        "students_per_class": 25.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "계성초등학교",
        "sido": "서울",
        "lat": 37.504691,
        "lng": 126.996734,
        "students_per_class": 25.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "서울잠원초등학교",
        "sido": "서울",
        "lat": 37.501974,
        "lng": 126.997928,
        "students_per_class": 25.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "서울장평초등학교",
        "sido": "서울",
        "lat": 37.573784,
        "lng": 127.073316,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "은석초등학교",
        "sido": "서울",
        "lat": 37.578585,
        "lng": 127.07575,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울안평초등학교",
        "sido": "서울",
        "lat": 37.565936,
        "lng": 127.072124,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울동답초등학교",
        "sido": "서울",
        "lat": 37.57191,
        "lng": 127.064387,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "칠보초등학교",
        "sido": "경기",
        "lat": 37.269869,
        "lng": 126.955353,
        "students_per_class": 23.8,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "수원중촌초등학교",
        "sido": "경기",
        "lat": 37.272434,
        "lng": 126.94465,
        "students_per_class": 23.8,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "호매실초등학교",
        "sido": "경기",
        "lat": 37.267328,
        "lng": 126.956471,
        "students_per_class": 23.8,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "수원금곡초등학교",
        "sido": "경기",
        "lat": 37.279801,
        "lng": 126.952704,
        "students_per_class": 23.8,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "회천새봄초등학교",
        "sido": "경기",
        "lat": 37.825838,
        "lng": 127.058127,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "도둔초등학교",
        "sido": "경기",
        "lat": 37.813747,
        "lng": 127.057498,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "평거초등학교",
        "sido": "경남",
        "lat": 35.169341,
        "lng": 128.044945,
        "students_per_class": 21.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "수정초등학교",
        "sido": "경남",
        "lat": 35.165603,
        "lng": 128.048704,
        "students_per_class": 21.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "옥천초등학교",
        "sido": "부산",
        "lat": 35.09352,
        "lng": 128.993577,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "사하초등학교",
        "sido": "부산",
        "lat": 35.100048,
        "lng": 128.987389,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "사남초등학교",
        "sido": "부산",
        "lat": 35.096016,
        "lng": 128.982432,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "구평초등학교",
        "sido": "부산",
        "lat": 35.087235,
        "lng": 128.989485,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "인천왕길초등학교",
        "sido": "인천",
        "lat": 37.601761,
        "lng": 126.651011,
        "students_per_class": 22.3,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "인천금곡초등학교",
        "sido": "인천",
        "lat": 37.605649,
        "lng": 126.650889,
        "students_per_class": 22.3,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "인천완정초등학교",
        "sido": "인천",
        "lat": 37.598336,
        "lng": 126.664362,
        "students_per_class": 22.3,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "양청초등학교",
        "sido": "충북",
        "lat": 36.719985,
        "lng": 127.425274,
        "students_per_class": 22.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "청원초등학교",
        "sido": "충북",
        "lat": 36.709591,
        "lng": 127.431318,
        "students_per_class": 22.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "해창초등학교",
        "sido": "경기",
        "lat": 37.035708,
        "lng": 127.023657,
        "students_per_class": 24.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "대전관저초등학교",
        "sido": "대전",
        "lat": 36.306555,
        "lng": 127.339764,
        "students_per_class": 22.5,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "대전원앙초등학교",
        "sido": "대전",
        "lat": 36.311276,
        "lng": 127.337163,
        "students_per_class": 22.5,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "이리동북초등학교",
        "sido": "전북",
        "lat": 35.949755,
        "lng": 126.968761,
        "students_per_class": 18.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "이리영등초등학교",
        "sido": "전북",
        "lat": 35.953249,
        "lng": 126.972258,
        "students_per_class": 18.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "이리북초등학교",
        "sido": "전북",
        "lat": 35.952608,
        "lng": 126.960837,
        "students_per_class": 18.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "시흥신일초등학교",
        "sido": "경기",
        "lat": 37.433075,
        "lng": 126.79145,
        "students_per_class": 24.0,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "삼어초등학교",
        "sido": "부산",
        "lat": 35.208639,
        "lng": 129.115852,
        "students_per_class": 23.8,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "반석초등학교",
        "sido": "부산",
        "lat": 35.211385,
        "lng": 129.124985,
        "students_per_class": 23.8,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "반안초등학교",
        "sido": "부산",
        "lat": 35.203024,
        "lng": 129.113143,
        "students_per_class": 23.8,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "중부초등학교",
        "sido": "경기",
        "lat": 37.451637,
        "lng": 127.164855,
        "students_per_class": 23.5,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "단대초등학교",
        "sido": "경기",
        "lat": 37.453618,
        "lng": 127.157771,
        "students_per_class": 23.5,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "상원초등학교",
        "sido": "경기",
        "lat": 37.453838,
        "lng": 127.163061,
        "students_per_class": 23.5,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "동신초등학교",
        "sido": "부산",
        "lat": 35.11413,
        "lng": 129.017632,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "구덕초등학교",
        "sido": "부산",
        "lat": 35.12045,
        "lng": 129.012545,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "거제초등학교",
        "sido": "부산",
        "lat": 35.178039,
        "lng": 129.066876,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "양성초등학교",
        "sido": "부산",
        "lat": 35.170239,
        "lng": 129.066213,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "고산초등학교",
        "sido": "경기",
        "lat": 37.726313,
        "lng": 127.107018,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "본촌초등학교",
        "sido": "광주",
        "lat": 35.215007,
        "lng": 126.881387,
        "students_per_class": 21.1,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "광주양지초등학교",
        "sido": "광주",
        "lat": 35.20855,
        "lng": 126.881001,
        "students_per_class": 21.1,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "광주양산초등학교",
        "sido": "광주",
        "lat": 35.207462,
        "lng": 126.871395,
        "students_per_class": 21.1,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "원삼초등학교",
        "sido": "경기",
        "lat": 37.163455,
        "lng": 127.315457,
        "students_per_class": 24.2,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "양지초등학교",
        "sido": "경기",
        "lat": 37.237095,
        "lng": 127.284448,
        "students_per_class": 24.2,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "서울교육대학교 부설초등학교",
        "sido": "서울",
        "lat": 37.490725,
        "lng": 127.01555,
        "students_per_class": 25.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "서울서이초등학교",
        "sido": "서울",
        "lat": 37.491599,
        "lng": 127.026008,
        "students_per_class": 25.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "서울서일초등학교",
        "sido": "서울",
        "lat": 37.485139,
        "lng": 127.022297,
        "students_per_class": 25.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "의왕덕성초등학교",
        "sido": "경기",
        "lat": 37.32159,
        "lng": 126.958179,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "의왕부곡초등학교",
        "sido": "경기",
        "lat": 37.315841,
        "lng": 126.950105,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울보라매초등학교",
        "sido": "서울",
        "lat": 37.495915,
        "lng": 126.916079,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울대방초등학교",
        "sido": "서울",
        "lat": 37.502324,
        "lng": 126.919378,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울대림초등학교",
        "sido": "서울",
        "lat": 37.500613,
        "lng": 126.925383,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울대길초등학교",
        "sido": "서울",
        "lat": 37.498179,
        "lng": 126.913018,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "평택영신초등학교",
        "sido": "경기",
        "lat": 37.017496,
        "lng": 127.085036,
        "students_per_class": 24.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "지제초등학교",
        "sido": "경기",
        "lat": 37.023556,
        "lng": 127.077778,
        "students_per_class": 24.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "평택모산초등학교",
        "sido": "경기",
        "lat": 37.019923,
        "lng": 127.089889,
        "students_per_class": 24.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "서울영중초등학교",
        "sido": "서울",
        "lat": 37.523854,
        "lng": 126.903934,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울영등포초등학교",
        "sido": "서울",
        "lat": 37.512908,
        "lng": 126.898274,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울영원초등학교",
        "sido": "서울",
        "lat": 37.510767,
        "lng": 126.902249,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "신연초등학교",
        "sido": "부산",
        "lat": 35.12931,
        "lng": 129.07792,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "성천초등학교",
        "sido": "부산",
        "lat": 35.13109,
        "lng": 129.072051,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "우암초등학교",
        "sido": "부산",
        "lat": 35.125733,
        "lng": 129.075899,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "연포초등학교",
        "sido": "부산",
        "lat": 35.137297,
        "lng": 129.084087,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "학현초등학교",
        "sido": "경기",
        "lat": 37.310841,
        "lng": 126.846918,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "경일초등학교",
        "sido": "경기",
        "lat": 37.324112,
        "lng": 126.847582,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "동일중앙초등학교",
        "sido": "부산",
        "lat": 35.124748,
        "lng": 129.037118,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "초량초등학교",
        "sido": "부산",
        "lat": 35.116425,
        "lng": 129.036197,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "다올초등학교",
        "sido": "경기",
        "lat": 37.175764,
        "lng": 127.138002,
        "students_per_class": 25.6,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "화성신동초등학교",
        "sido": "경기",
        "lat": 37.174506,
        "lng": 127.130276,
        "students_per_class": 25.6,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "화성바른초등학교",
        "sido": "경기",
        "lat": 37.18207,
        "lng": 127.139033,
        "students_per_class": 25.6,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "보림초등학교",
        "sido": "부산",
        "lat": 35.083984,
        "lng": 128.966919,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "춘천초등학교",
        "sido": "강원",
        "lat": 37.874617,
        "lng": 127.721999,
        "students_per_class": 18.5,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "춘천교육대학교 부설초등학교",
        "sido": "강원",
        "lat": 37.869317,
        "lng": 127.731469,
        "students_per_class": 18.5,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "봉의초등학교",
        "sido": "강원",
        "lat": 37.87601,
        "lng": 127.729273,
        "students_per_class": 18.5,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "춘천중앙초등학교",
        "sido": "강원",
        "lat": 37.879226,
        "lng": 127.723845,
        "students_per_class": 18.5,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "과정초등학교",
        "sido": "부산",
        "lat": 35.187192,
        "lng": 129.109874,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "연천초등학교",
        "sido": "부산",
        "lat": 35.186195,
        "lng": 129.100492,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "안남초등학교",
        "sido": "부산",
        "lat": 35.191883,
        "lng": 129.108349,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "토현초등학교",
        "sido": "부산",
        "lat": 35.181949,
        "lng": 129.11207,
        "students_per_class": 21.7,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울오류남초등학교",
        "sido": "서울",
        "lat": 37.489685,
        "lng": 126.838499,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울하늘숲초등학교",
        "sido": "서울",
        "lat": 37.484317,
        "lng": 126.841677,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울천왕초등학교",
        "sido": "서울",
        "lat": 37.481603,
        "lng": 126.836996,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "구성초등학교",
        "sido": "경기",
        "lat": 37.295757,
        "lng": 127.114809,
        "students_per_class": 24.2,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "마성초등학교",
        "sido": "경기",
        "lat": 37.297312,
        "lng": 127.11307,
        "students_per_class": 24.2,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "교동초등학교",
        "sido": "경기",
        "lat": 37.299884,
        "lng": 127.122467,
        "students_per_class": 24.2,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "용인신릉초등학교",
        "sido": "경기",
        "lat": 37.290142,
        "lng": 127.11485,
        "students_per_class": 24.2,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "장당초등학교",
        "sido": "경기",
        "lat": 37.050077,
        "lng": 127.057599,
        "students_per_class": 24.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "종덕초등학교",
        "sido": "경기",
        "lat": 37.053232,
        "lng": 127.046336,
        "students_per_class": 24.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "율포초등학교",
        "sido": "경기",
        "lat": 37.042668,
        "lng": 127.043479,
        "students_per_class": 24.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "인천당산초등학교",
        "sido": "인천",
        "lat": 37.558737,
        "lng": 126.759686,
        "students_per_class": 22.3,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "인천양촌초등학교",
        "sido": "인천",
        "lat": 37.550805,
        "lng": 126.744195,
        "students_per_class": 22.3,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "인천소양초등학교",
        "sido": "인천",
        "lat": 37.556031,
        "lng": 126.742411,
        "students_per_class": 22.3,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "한여울초등학교",
        "sido": "경기",
        "lat": 37.365614,
        "lng": 126.805365,
        "students_per_class": 24.0,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "시흥능곡초등학교",
        "sido": "경기",
        "lat": 37.365372,
        "lng": 126.812838,
        "students_per_class": 24.0,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "학동초등학교",
        "sido": "경기",
        "lat": 37.205373,
        "lng": 127.066134,
        "students_per_class": 25.6,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "화성금곡초등학교",
        "sido": "경기",
        "lat": 37.198557,
        "lng": 127.066276,
        "students_per_class": 25.6,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "솔빛초등학교",
        "sido": "경기",
        "lat": 37.196783,
        "lng": 127.073858,
        "students_per_class": 25.6,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "석우초등학교",
        "sido": "경기",
        "lat": 37.20934,
        "lng": 127.068278,
        "students_per_class": 25.6,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "예당초등학교",
        "sido": "경기",
        "lat": 37.210613,
        "lng": 127.07524,
        "students_per_class": 25.6,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "서울광희초등학교",
        "sido": "서울",
        "lat": 37.567587,
        "lng": 127.015023,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울신당초등학교",
        "sido": "서울",
        "lat": 37.564056,
        "lng": 127.02386,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울숭신초등학교",
        "sido": "서울",
        "lat": 37.56774,
        "lng": 127.027963,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울창신초등학교",
        "sido": "서울",
        "lat": 37.576014,
        "lng": 127.014295,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "갈곶초등학교",
        "sido": "경기",
        "lat": 37.12563,
        "lng": 127.072033,
        "students_per_class": 24.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "오산대원초등학교",
        "sido": "경기",
        "lat": 37.130373,
        "lng": 127.071272,
        "students_per_class": 24.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "문장초등학교",
        "sido": "경북",
        "lat": 36.148702,
        "lng": 128.332735,
        "students_per_class": 19.6,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "원호초등학교",
        "sido": "경북",
        "lat": 36.154352,
        "lng": 128.331884,
        "students_per_class": 19.6,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "도산초등학교",
        "sido": "경북",
        "lat": 36.142736,
        "lng": 128.332758,
        "students_per_class": 19.6,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "야은초등학교",
        "sido": "경북",
        "lat": 36.148466,
        "lng": 128.321518,
        "students_per_class": 19.6,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울당산초등학교",
        "sido": "서울",
        "lat": 37.539601,
        "lng": 126.896468,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울목원초등학교",
        "sido": "서울",
        "lat": 37.542943,
        "lng": 126.882455,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울선유초등학교",
        "sido": "서울",
        "lat": 37.532876,
        "lng": 126.892776,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울무학초등학교",
        "sido": "서울",
        "lat": 37.563263,
        "lng": 127.029645,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울동명초등학교",
        "sido": "서울",
        "lat": 37.568873,
        "lng": 127.035584,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울행당초등학교",
        "sido": "서울",
        "lat": 37.556548,
        "lng": 127.034636,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "위례해솔초등학교",
        "sido": "경기",
        "lat": 37.460464,
        "lng": 127.139784,
        "students_per_class": 23.5,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "성남북초등학교",
        "sido": "경기",
        "lat": 37.45155,
        "lng": 127.151379,
        "students_per_class": 23.5,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "위례한빛초등학교",
        "sido": "경기",
        "lat": 37.465831,
        "lng": 127.147144,
        "students_per_class": 23.5,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "성남신흥초등학교",
        "sido": "경기",
        "lat": 37.450613,
        "lng": 127.143422,
        "students_per_class": 23.5,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "위례숲초등학교",
        "sido": "경기",
        "lat": 37.485234,
        "lng": 127.158034,
        "students_per_class": 25.2,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "서울면목초등학교",
        "sido": "서울",
        "lat": 37.590971,
        "lng": 127.088073,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울상봉초등학교",
        "sido": "서울",
        "lat": 37.59842,
        "lng": 127.083701,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울면일초등학교",
        "sido": "서울",
        "lat": 37.592053,
        "lng": 127.099779,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울중화초등학교",
        "sido": "서울",
        "lat": 37.602949,
        "lng": 127.094519,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "만수초등학교",
        "sido": "충북",
        "lat": 36.627097,
        "lng": 127.329133,
        "students_per_class": 22.4,
        "students_per_class_source": "district_avg"
      },
      {
        "name": "매산초등학교",
        "sido": "경기",
        "lat": 37.272155,
        "lng": 127.010711,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "수원초등학교",
        "sido": "경기",
        "lat": 37.277788,
        "lng": 127.004273,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "남창초등학교",
        "sido": "경기",
        "lat": 37.27831,
        "lng": 127.014106,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "세류초등학교",
        "sido": "경기",
        "lat": 37.266583,
        "lng": 127.010002,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "당수초등학교",
        "sido": "경기",
        "lat": 37.289812,
        "lng": 126.941596,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울미동초등학교",
        "sido": "서울",
        "lat": 37.563421,
        "lng": 126.965913,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울덕수초등학교",
        "sido": "서울",
        "lat": 37.568634,
        "lng": 126.974586,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "경기초등학교",
        "sido": "서울",
        "lat": 37.565182,
        "lng": 126.962784,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울금화초등학교",
        "sido": "서울",
        "lat": 37.568837,
        "lng": 126.963054,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울매동초등학교",
        "sido": "서울",
        "lat": 37.577538,
        "lng": 126.966844,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "매교초등학교",
        "sido": "경기",
        "lat": 37.269006,
        "lng": 127.018372,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "신길초등학교",
        "sido": "경기",
        "lat": 37.33586,
        "lng": 126.78043,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "안산대월초등학교",
        "sido": "경기",
        "lat": 37.33584,
        "lng": 126.787196,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "도림초등학교",
        "sido": "경기",
        "lat": 37.593285,
        "lng": 127.130007,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "교문초등학교",
        "sido": "경기",
        "lat": 37.598204,
        "lng": 127.133602,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "흥도초등학교",
        "sido": "경기",
        "lat": 37.628123,
        "lng": 126.871926,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "고양동산초등학교",
        "sido": "경기",
        "lat": 37.646262,
        "lng": 126.886431,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "창릉초등학교",
        "sido": "경기",
        "lat": 37.648142,
        "lng": 126.893199,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "화서초등학교",
        "sido": "경기",
        "lat": 37.281194,
        "lng": 127.000598,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "화홍초등학교",
        "sido": "경기",
        "lat": 37.287285,
        "lng": 127.002887,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "화양초등학교",
        "sido": "경기",
        "lat": 37.28357,
        "lng": 126.99507,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울탑산초등학교",
        "sido": "서울",
        "lat": 37.567096,
        "lng": 126.852453,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울등양초등학교",
        "sido": "서울",
        "lat": 37.565036,
        "lng": 126.844747,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울양천초등학교",
        "sido": "서울",
        "lat": 37.570362,
        "lng": 126.839814,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "서울등현초등학교",
        "sido": "서울",
        "lat": 37.561375,
        "lng": 126.847657,
        "students_per_class": 21.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "금남초등학교",
        "sido": "세종",
        "lat": 36.472372,
        "lng": 127.287926,
        "students_per_class": 22.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "여울초등학교",
        "sido": "세종",
        "lat": 36.476121,
        "lng": 127.284704,
        "students_per_class": 22.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "보람초등학교",
        "sido": "세종",
        "lat": 36.479658,
        "lng": 127.293291,
        "students_per_class": 22.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "권선초등학교",
        "sido": "경기",
        "lat": 37.263334,
        "lng": 127.021731,
        "students_per_class": 23.4,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "글벗초등학교",
        "sido": "세종",
        "lat": 36.487359,
        "lng": 127.298195,
        "students_per_class": 22.8,
        "students_per_class_source": "sido_avg"
      },
      {
        "name": "소담초등학교",
        "sido": "세종",
        "lat": 36.483181,
        "lng": 127.30146,
        "students_per_class": 22.8,
        "students_per_class_source": "sido_avg"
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
      },
      {
        "name": "명지중학교",
        "sido": "서울",
        "sigungu": "서대문구",
        "lat": 37.584655,
        "lng": 126.926748,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "충암중학교",
        "sido": "서울",
        "sigungu": "서대문구",
        "lat": 37.585247,
        "lng": 126.921934,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "정원여자중학교",
        "sido": "서울",
        "sigungu": "서대문구",
        "lat": 37.585391,
        "lng": 126.933423,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "천안계광중학교",
        "sido": "충남",
        "sigungu": "천안시 서북구",
        "lat": 36.808022,
        "lng": 127.133634,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "천안서여자중학교",
        "sido": "충남",
        "sigungu": "천안시 서북구",
        "lat": 36.80406,
        "lng": 127.134117,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "문래중학교",
        "sido": "서울",
        "sigungu": "영등포구",
        "lat": 37.520517,
        "lng": 126.884192,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "양화중학교",
        "sido": "서울",
        "sigungu": "영등포구",
        "lat": 37.519801,
        "lng": 126.896179,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "세화여자중학교",
        "sido": "서울",
        "sigungu": "서초구",
        "lat": 37.502006,
        "lng": 126.994237,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "신반포중학교",
        "sido": "서울",
        "sigungu": "서초구",
        "lat": 37.506021,
        "lng": 126.995788,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "동국대학교사범대학 부속중학교",
        "sido": "서울",
        "sigungu": "동대문구",
        "lat": 37.578008,
        "lng": 127.075668,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "장평중학교",
        "sido": "서울",
        "sigungu": "동대문구",
        "lat": 37.566645,
        "lng": 127.070767,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "호매실중학교",
        "sido": "경기",
        "sigungu": "수원시 권선구",
        "lat": 37.26851,
        "lng": 126.95548,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "칠보중학교",
        "sido": "경기",
        "sigungu": "수원시 권선구",
        "lat": 37.273721,
        "lng": 126.944365,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "덕계중학교",
        "sido": "경기",
        "sigungu": "양주시",
        "lat": 37.816244,
        "lng": 127.049957,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "경해여자중학교",
        "sido": "경남",
        "sigungu": "진주시",
        "lat": 35.165068,
        "lng": 128.042577,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "장평중학교",
        "sido": "부산",
        "sigungu": "사하구",
        "lat": 35.094029,
        "lng": 128.9944,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "삼성중학교",
        "sido": "부산",
        "sigungu": "사하구",
        "lat": 35.094548,
        "lng": 128.999093,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "감천중학교",
        "sido": "부산",
        "sigungu": "사하구",
        "lat": 35.09309,
        "lng": 128.999943,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "검단중학교",
        "sido": "인천",
        "sigungu": "검단구",
        "lat": 37.603939,
        "lng": 126.657565,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "양청중학교",
        "sido": "충북",
        "sigungu": "청주시 청원구",
        "lat": 36.7202,
        "lng": 127.424044,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "생명초중학교",
        "sido": "충북",
        "sigungu": "청주시 청원구",
        "lat": 36.711929,
        "lng": 127.438834,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "해창중학교",
        "sido": "경기",
        "sigungu": "평택시",
        "lat": 37.036573,
        "lng": 127.022699,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "대전관저중학교",
        "sido": "대전",
        "sigungu": "서구",
        "lat": 36.305519,
        "lng": 127.339886,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "이리남성여자중학교",
        "sido": "전북",
        "sigungu": "익산시",
        "lat": 35.95509,
        "lng": 126.966449,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "남성중학교",
        "sido": "전북",
        "sigungu": "익산시",
        "lat": 35.956449,
        "lng": 126.965974,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "소래중학교",
        "sido": "경기",
        "sigungu": "시흥시",
        "lat": 37.437321,
        "lng": 126.796586,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "인지중학교",
        "sido": "부산",
        "sigungu": "해운대구",
        "lat": 35.203883,
        "lng": 129.125462,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "혜화여자중학교",
        "sido": "부산",
        "sigungu": "해운대구",
        "lat": 35.204631,
        "lng": 129.110729,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "반안중학교",
        "sido": "부산",
        "sigungu": "해운대구",
        "lat": 35.203337,
        "lng": 129.112387,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "성남서중학교",
        "sido": "경기",
        "sigungu": "성남시 중원구",
        "lat": 37.449193,
        "lng": 127.154475,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "상원여자중학교",
        "sido": "경기",
        "sigungu": "성남시 중원구",
        "lat": 37.457027,
        "lng": 127.158077,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "부산중앙여자중학교",
        "sido": "부산",
        "sigungu": "서구",
        "lat": 35.11661,
        "lng": 129.011082,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "부산대신중학교",
        "sido": "부산",
        "sigungu": "서구",
        "lat": 35.118298,
        "lng": 129.013414,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "부산여자중학교",
        "sido": "부산",
        "sigungu": "서구",
        "lat": 35.120416,
        "lng": 129.01462,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "거성중학교",
        "sido": "부산",
        "sigungu": "부산진구",
        "lat": 35.183172,
        "lng": 129.067103,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "지산중학교",
        "sido": "광주",
        "sigungu": "북구",
        "lat": 35.217245,
        "lng": 126.881555,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "원삼중학교",
        "sido": "경기",
        "sigungu": "용인시 처인구",
        "lat": 37.168171,
        "lng": 127.309185,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "용동중학교",
        "sido": "경기",
        "sigungu": "용인시 처인구",
        "lat": 37.231519,
        "lng": 127.283088,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "서운중학교",
        "sido": "서울",
        "sigungu": "서초구",
        "lat": 37.493992,
        "lng": 127.024624,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "의왕부곡중학교",
        "sido": "경기",
        "sigungu": "의왕시",
        "lat": 37.314781,
        "lng": 126.956676,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "문창중학교",
        "sido": "서울",
        "sigungu": "동작구",
        "lat": 37.495908,
        "lng": 126.922248,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "강남중학교",
        "sido": "서울",
        "sigungu": "동작구",
        "lat": 37.502706,
        "lng": 126.922807,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "신길중학교",
        "sido": "서울",
        "sigungu": "동작구",
        "lat": 37.501991,
        "lng": 126.915503,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "세교중학교",
        "sido": "경기",
        "sigungu": "평택시",
        "lat": 37.013547,
        "lng": 127.088615,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "대연중학교",
        "sido": "부산",
        "sigungu": "남구",
        "lat": 35.132361,
        "lng": 129.084119,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "부산중학교",
        "sido": "부산",
        "sigungu": "동구",
        "lat": 35.122228,
        "lng": 129.036868,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "부산서중학교",
        "sido": "부산",
        "sigungu": "동구",
        "lat": 35.125413,
        "lng": 129.036338,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "경남여자중학교",
        "sido": "부산",
        "sigungu": "동구",
        "lat": 35.123873,
        "lng": 129.042591,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "화성신동중학교",
        "sido": "경기",
        "sigungu": "화성시 동탄구",
        "lat": 37.174717,
        "lng": 127.131436,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "바른중학교",
        "sido": "경기",
        "sigungu": "화성시 동탄구",
        "lat": 37.181891,
        "lng": 127.13785,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "춘천중학교",
        "sido": "강원",
        "sigungu": "춘천시",
        "lat": 37.875225,
        "lng": 127.719227,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "연천중학교",
        "sido": "부산",
        "sigungu": "연제구",
        "lat": 35.184361,
        "lng": 129.10145,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "안락중학교",
        "sido": "부산",
        "sigungu": "연제구",
        "lat": 35.191404,
        "lng": 129.109346,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "토현중학교",
        "sido": "부산",
        "sigungu": "연제구",
        "lat": 35.181466,
        "lng": 129.111538,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "오남중학교",
        "sido": "서울",
        "sigungu": "구로구",
        "lat": 37.487179,
        "lng": 126.83707,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "천왕중학교",
        "sido": "서울",
        "sigungu": "구로구",
        "lat": 37.482725,
        "lng": 126.837564,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "인천경연초중학교",
        "sido": "인천",
        "sigungu": "서해구",
        "lat": 37.538397,
        "lng": 126.626114,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "구성중학교",
        "sido": "경기",
        "sigungu": "용인시 기흥구",
        "lat": 37.299974,
        "lng": 127.114454,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "용인신릉중학교",
        "sido": "경기",
        "sigungu": "용인시 기흥구",
        "lat": 37.290335,
        "lng": 127.116036,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "효명중학교",
        "sido": "경기",
        "sigungu": "평택시",
        "lat": 37.04947,
        "lng": 127.054878,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "인천양촌중학교",
        "sido": "인천",
        "sigungu": "계양구",
        "lat": 37.550378,
        "lng": 126.745065,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "인천동양중학교",
        "sido": "인천",
        "sigungu": "계양구",
        "lat": 37.562535,
        "lng": 126.760783,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "석우중학교",
        "sido": "경기",
        "sigungu": "화성시 동탄구",
        "lat": 37.208171,
        "lng": 127.070259,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "솔빛중학교",
        "sido": "경기",
        "sigungu": "화성시 동탄구",
        "lat": 37.196153,
        "lng": 127.072312,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "예당중학교",
        "sido": "경기",
        "sigungu": "화성시 동탄구",
        "lat": 37.208117,
        "lng": 127.0791,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "한양중학교",
        "sido": "서울",
        "sigungu": "중구",
        "lat": 37.565735,
        "lng": 127.010862,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "구미중학교",
        "sido": "경북",
        "sigungu": "구미시",
        "lat": 36.147623,
        "lng": 128.329948,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "도송중학교",
        "sido": "경북",
        "sigungu": "구미시",
        "lat": 36.147697,
        "lng": 128.320638,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "양정중학교",
        "sido": "서울",
        "sigungu": "영등포구",
        "lat": 37.535401,
        "lng": 126.886911,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "월촌중학교",
        "sido": "서울",
        "sigungu": "영등포구",
        "lat": 37.537924,
        "lng": 126.882884,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "선유중학교",
        "sido": "서울",
        "sigungu": "영등포구",
        "lat": 37.533062,
        "lng": 126.894477,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "동마중학교",
        "sido": "서울",
        "sigungu": "성동구",
        "lat": 37.562702,
        "lng": 127.039936,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "무학중학교",
        "sido": "서울",
        "sigungu": "성동구",
        "lat": 37.557626,
        "lng": 127.032052,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "한양대학교사범대학부속중학교",
        "sido": "서울",
        "sigungu": "성동구",
        "lat": 37.561702,
        "lng": 127.043245,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "창성중학교",
        "sido": "경기",
        "sigungu": "성남시 수정구",
        "lat": 37.460734,
        "lng": 127.153539,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "성남문원중학교",
        "sido": "경기",
        "sigungu": "성남시 수정구",
        "lat": 37.461144,
        "lng": 127.157267,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "혜원여자중학교",
        "sido": "서울",
        "sigungu": "중랑구",
        "lat": 37.592593,
        "lng": 127.096725,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "상봉중학교",
        "sido": "서울",
        "sigungu": "중랑구",
        "lat": 37.601424,
        "lng": 127.090286,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "신현중학교",
        "sido": "서울",
        "sigungu": "중랑구",
        "lat": 37.604385,
        "lng": 127.091626,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "오송중학교",
        "sido": "충북",
        "sigungu": "청주시 흥덕구",
        "lat": 36.626621,
        "lng": 127.330383,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "창덕여자중학교",
        "sido": "서울",
        "sigungu": "",
        "lat": 37.566388,
        "lng": 126.969335,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "인창중학교",
        "sido": "서울",
        "sigungu": "",
        "lat": 37.56533,
        "lng": 126.964205,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "동명여자중학교",
        "sido": "서울",
        "sigungu": "",
        "lat": 37.568664,
        "lng": 126.962279,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "대신중학교",
        "sido": "서울",
        "sigungu": "",
        "lat": 37.573731,
        "lng": 126.962177,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "수원중학교",
        "sido": "경기",
        "sigungu": "",
        "lat": 37.267454,
        "lng": 127.018769,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "신길중학교",
        "sido": "경기",
        "sigungu": "안산시 단원구",
        "lat": 37.337088,
        "lng": 126.787572,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "서울삼육중학교",
        "sido": "경기",
        "sigungu": "구리시",
        "lat": 37.595839,
        "lng": 127.124852,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "도래울중학교",
        "sido": "경기",
        "sigungu": "고양시 덕양구",
        "lat": 37.632095,
        "lng": 126.868765,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "천안부성중학교",
        "sido": "충남",
        "sigungu": "천안시 서북구",
        "lat": 36.847421,
        "lng": 127.149753,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "고양중학교",
        "sido": "경기",
        "sigungu": "",
        "lat": 37.6495,
        "lng": 126.88459,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "영복여자중학교",
        "sido": "경기",
        "sigungu": "",
        "lat": 37.285754,
        "lng": 127.002752,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "수원제일중학교부설방송통신중학교",
        "sido": "경기",
        "sigungu": "",
        "lat": 37.287131,
        "lng": 127.000875,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "수원제일중학교",
        "sido": "경기",
        "sigungu": "",
        "lat": 37.287145,
        "lng": 127.00078,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "성재중학교",
        "sido": "서울",
        "sigungu": "",
        "lat": 37.569541,
        "lng": 126.845286,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "보람중학교",
        "sido": "세종",
        "sigungu": "세종시",
        "lat": 36.477669,
        "lng": 127.293343,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "금호중학교",
        "sido": "세종",
        "sigungu": "세종시",
        "lat": 36.470292,
        "lng": 127.280287,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "삼일중학교",
        "sido": "경기",
        "sigungu": "",
        "lat": 37.284275,
        "lng": 127.019026,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "글벗중학교",
        "sido": "세종",
        "sigungu": "세종시",
        "lat": 36.488588,
        "lng": 127.298901,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "소담중학교",
        "sido": "세종",
        "sigungu": "세종시",
        "lat": 36.482093,
        "lng": 127.301576,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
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
      },
      {
        "name": "동신병원 본관",
        "grade": "종합병원",
        "sido": "서울",
        "lat": 37.5813,
        "lng": 126.936472
      },
      {
        "name": "온누리병원",
        "grade": "종합병원",
        "sido": "인천",
        "lat": 37.602855,
        "lng": 126.654299
      },
      {
        "name": "건양대학교병원",
        "grade": "상급종합",
        "sido": "대전",
        "lat": 36.306711,
        "lng": 127.34263
      },
      {
        "name": "성남중앙병원",
        "grade": "종합병원",
        "sido": "경기",
        "lat": 37.452783,
        "lng": 127.162091
      },
      {
        "name": "삼육부산병원",
        "grade": "종합병원",
        "sido": "부산",
        "lat": 35.112814,
        "lng": 129.011098
      },
      {
        "name": "동의병원",
        "grade": "종합병원",
        "sido": "부산",
        "lat": 35.1699,
        "lng": 129.076749
      },
      {
        "name": "광주희망병원",
        "grade": "종합병원",
        "sido": "광주",
        "lat": 35.213422,
        "lng": 126.874716
      },
      {
        "name": "기쁨병원",
        "grade": "종합병원",
        "sido": "서울",
        "lat": 37.482707,
        "lng": 127.018056
      },
      {
        "name": "영주적십자병원",
        "grade": "종합병원",
        "sido": "경북",
        "lat": 36.825257,
        "lng": 128.604005
      },
      {
        "name": "송도세브란스병원 (2028년 예정)",
        "grade": "상급종합",
        "sido": "인천",
        "lat": 37.383601,
        "lng": 126.678521
      },
      {
        "name": "서울특별시 보라매병원",
        "grade": "종합병원",
        "sido": "서울",
        "lat": 37.49378,
        "lng": 126.924174
      },
      {
        "name": "CM병원",
        "grade": "종합병원",
        "sido": "서울",
        "lat": 37.518816,
        "lng": 126.903876
      },
      {
        "name": "한림대학교 한강성심병원",
        "grade": "상급종합",
        "sido": "서울",
        "lat": 37.523177,
        "lng": 126.909692
      },
      {
        "name": "차의과학대학교부속 구미차병원",
        "grade": "상급종합",
        "sido": "경북",
        "lat": 36.114564,
        "lng": 128.340514
      },
      {
        "name": "의료법인갈렌 의료재단",
        "grade": "종합병원",
        "sido": "경기",
        "lat": 37.048264,
        "lng": 127.057004
      },
      {
        "name": "PMC박병원",
        "grade": "종합병원",
        "sido": "경기",
        "lat": 37.048267,
        "lng": 127.057006
      },
      {
        "name": "베스티안서울병원",
        "grade": "종합병원",
        "sido": "서울",
        "lat": 37.565102,
        "lng": 127.028014
      },
      {
        "name": "베스티안병원",
        "grade": "종합병원",
        "sido": "충북",
        "lat": 36.636422,
        "lng": 127.321626
      },
      {
        "name": "서울적십자병원",
        "grade": "종합병원",
        "sido": "서울",
        "lat": 37.567146,
        "lng": 126.966999
      },
      {
        "name": "강북삼성병원",
        "grade": "종합병원",
        "sido": "서울",
        "lat": 37.568509,
        "lng": 126.967919
      },
      {
        "name": "한양대학교 구리병원",
        "grade": "상급종합",
        "sido": "경기",
        "lat": 37.601305,
        "lng": 127.132381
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
      },
      {
        "name": "천안농협 하나로마트",
        "brand": "하나로마트",
        "sido": "충남",
        "lat": 36.813025,
        "lng": 127.148607
      },
      {
        "name": "롯데마트 양평점",
        "brand": "롯데마트",
        "sido": "서울",
        "lat": 37.526096,
        "lng": 126.891577
      },
      {
        "name": "코스트코코리아 양평점",
        "brand": "코스트코",
        "sido": "서울",
        "lat": 37.527719,
        "lng": 126.892154
      },
      {
        "name": "영등포농협하나로마트 문래점",
        "brand": "하나로마트",
        "sido": "서울",
        "lat": 37.519159,
        "lng": 126.889031
      },
      {
        "name": "동서울농협하나로마트 장안점",
        "brand": "하나로마트",
        "sido": "서울",
        "lat": 37.578161,
        "lng": 127.067893
      },
      {
        "name": "홈플러스 서수원점",
        "brand": "홈플러스",
        "sido": "경기",
        "lat": 37.274591,
        "lng": 126.956151
      },
      {
        "name": "검단농협하나로마트&로컬푸드",
        "brand": "하나로마트",
        "sido": "인천",
        "lat": 37.603014,
        "lng": 126.659358
      },
      {
        "name": "홈플러스 오창점",
        "brand": "홈플러스",
        "sido": "충북",
        "lat": 36.712991,
        "lng": 127.428316
      },
      {
        "name": "대전축산농협하나로마트 도안점",
        "brand": "하나로마트",
        "sido": "대전",
        "lat": 36.312831,
        "lng": 127.350554
      },
      {
        "name": "제이마트",
        "brand": "이마트",
        "sido": "전북",
        "lat": 35.946665,
        "lng": 126.967067
      },
      {
        "name": "익산원예농협 하나로마트 로컬푸드직매장",
        "brand": "하나로마트",
        "sido": "전북",
        "lat": 35.954262,
        "lng": 126.973397
      },
      {
        "name": "북시흥농협 하나로마트",
        "brand": "하나로마트",
        "sido": "경기",
        "lat": 37.438492,
        "lng": 126.791448
      },
      {
        "name": "트레이더스 홀세일클럽 의정부점",
        "brand": "트레이더스",
        "sido": "경기",
        "lat": 37.719427,
        "lng": 127.104738
      },
      {
        "name": "노브랜드 의정부트레이더스점",
        "brand": "트레이더스",
        "sido": "경기",
        "lat": 37.719379,
        "lng": 127.104768
      },
      {
        "name": "원삼농협하나로마트 본점",
        "brand": "하나로마트",
        "sido": "경기",
        "lat": 37.164758,
        "lng": 127.309765
      },
      {
        "name": "의왕농협하나로마트 부곡점",
        "brand": "하나로마트",
        "sido": "경기",
        "lat": 37.319514,
        "lng": 126.949945
      },
      {
        "name": "하나로마트 안정농협 로컬푸드직매장",
        "brand": "하나로마트",
        "sido": "경북",
        "lat": 36.820875,
        "lng": 128.605693
      },
      {
        "name": "영등포농협 하나로마트 병무청역점",
        "brand": "하나로마트",
        "sido": "서울",
        "lat": 37.505368,
        "lng": 126.921989
      },
      {
        "name": "이마트 평택점",
        "brand": "이마트",
        "sido": "경기",
        "lat": 37.021118,
        "lng": 127.075535
      },
      {
        "name": "이마트 영등포점",
        "brand": "이마트",
        "sido": "서울",
        "lat": 37.517425,
        "lng": 126.90332
      },
      {
        "name": "홈플러스 영등포점",
        "brand": "홈플러스",
        "sido": "서울",
        "lat": 37.51824,
        "lng": 126.895892
      },
      {
        "name": "영등포농협 하나로마트 영등포시장역점",
        "brand": "하나로마트",
        "sido": "서울",
        "lat": 37.523102,
        "lng": 126.906186
      },
      {
        "name": "롯데마트 안산점",
        "brand": "롯데마트",
        "sido": "경기",
        "lat": 37.317991,
        "lng": 126.846737
      },
      {
        "name": "롯데마트 사하점",
        "brand": "롯데마트",
        "sido": "부산",
        "lat": 35.084799,
        "lng": 128.971479
      },
      {
        "name": "트레이더스 홀세일 클럽 연산점",
        "brand": "트레이더스",
        "sido": "부산",
        "lat": 35.184929,
        "lng": 129.111999
      },
      {
        "name": "코스트코코리아 청라점",
        "brand": "코스트코",
        "sido": "인천",
        "lat": 37.539697,
        "lng": 126.617501
      },
      {
        "name": "구성농협하나로마트",
        "brand": "하나로마트",
        "sido": "경기",
        "lat": 37.294251,
        "lng": 127.114026
      },
      {
        "name": "홈플러스 송탄점",
        "brand": "홈플러스",
        "sido": "경기",
        "lat": 37.045027,
        "lng": 127.05943
      },
      {
        "name": "계양농협하나로마트",
        "brand": "하나로마트",
        "sido": "인천",
        "lat": 37.553708,
        "lng": 126.744774
      },
      {
        "name": "이마트 청계천점",
        "brand": "이마트",
        "sido": "서울",
        "lat": 37.571348,
        "lng": 127.0218
      },
      {
        "name": "고아농협하나로마트 원호점",
        "brand": "하나로마트",
        "sido": "경북",
        "lat": 36.152059,
        "lng": 128.329363
      },
      {
        "name": "이마트 왕십리점",
        "brand": "이마트",
        "sido": "서울",
        "lat": 37.561704,
        "lng": 127.038736
      },
      {
        "name": "롯데마트 행당역점",
        "brand": "롯데마트",
        "sido": "서울",
        "lat": 37.55656,
        "lng": 127.028769
      },
      {
        "name": "코스트코코리아 상봉점",
        "brand": "코스트코",
        "sido": "서울",
        "lat": 37.596865,
        "lng": 127.090213
      },
      {
        "name": "홈플러스 서울상봉점",
        "brand": "홈플러스",
        "sido": "서울",
        "lat": 37.597804,
        "lng": 127.08982
      },
      {
        "name": "오송농협 하나로마트 의료단지점",
        "brand": "하나로마트",
        "sido": "충북",
        "lat": 36.630036,
        "lng": 127.331284
      },
      {
        "name": "하나로마트 서대문점",
        "brand": "하나로마트",
        "sido": "서울",
        "lat": 37.565681,
        "lng": 126.967515
      },
      {
        "name": "롯데마트 제타플렉스 서울역점",
        "brand": "롯데마트",
        "sido": "서울",
        "lat": 37.556009,
        "lng": 126.970218
      },
      {
        "name": "서서울농협하나로마트 사직점",
        "brand": "하나로마트",
        "sido": "서울",
        "lat": 37.574707,
        "lng": 126.969991
      },
      {
        "name": "트레이더스홀세일클럽 안산점",
        "brand": "트레이더스",
        "sido": "경기",
        "lat": 37.331059,
        "lng": 126.784895
      },
      {
        "name": "천안농협하나로마트 성성점",
        "brand": "하나로마트",
        "sido": "충남",
        "lat": 36.847335,
        "lng": 127.140286
      },
      {
        "name": "트레이더스 홀세일 클럽 고양점",
        "brand": "트레이더스",
        "sido": "경기",
        "lat": 37.646234,
        "lng": 126.892896
      },
      {
        "name": "세종강남농협 하나로마트 보람점",
        "brand": "하나로마트",
        "sido": "세종",
        "lat": 36.477361,
        "lng": 127.287919
      }
    ],
    "department_stores": [
      {
        "name": "현대프리미엄아울렛 송도점",
        "brand": "현대아울렛",
        "sido": "인천",
        "lat": 37.3816,
        "lng": 126.6584
      },
      {
        "name": "마인드브릿지 NC백화점괴정점",
        "brand": "NC백화점",
        "sido": "부산",
        "lat": 35.098975,
        "lng": 128.994054
      },
      {
        "name": "롯데백화점관악점 주차장",
        "brand": "롯데백화점",
        "sido": "서울",
        "lat": 37.490749,
        "lng": 126.924624
      },
      {
        "name": "샤틴 롯데백화점관악점",
        "brand": "롯데백화점",
        "sido": "서울",
        "lat": 37.49067,
        "lng": 126.924623
      },
      {
        "name": "몽슈슈 신세계백화점 타임스퀘어점",
        "brand": "신세계백화점",
        "sido": "서울",
        "lat": 37.517159,
        "lng": 126.90293
      },
      {
        "name": "히프노스 신세계백화점 영등포타임스퀘어점",
        "brand": "신세계백화점",
        "sido": "서울",
        "lat": 37.517119,
        "lng": 126.90306
      },
      {
        "name": "G car zone 롯데백화점 본점",
        "brand": "롯데백화점",
        "sido": "서울",
        "lat": 37.563877,
        "lng": 126.980398
      },
      {
        "name": "롯데백화점 주차타워",
        "brand": "롯데백화점",
        "sido": "서울",
        "lat": 37.563769,
        "lng": 126.9804
      },
      {
        "name": "롯데문화센터 롯데백화점 본점",
        "brand": "롯데백화점",
        "sido": "서울",
        "lat": 37.565779,
        "lng": 126.980552
      },
      {
        "name": "보비움 롯데백화점본점",
        "brand": "롯데백화점",
        "sido": "서울",
        "lat": 37.565518,
        "lng": 126.980633
      },
      {
        "name": "신세계백화점 본점 팝콘홀",
        "brand": "신세계백화점",
        "sido": "서울",
        "lat": 37.560376,
        "lng": 126.979593
      },
      {
        "name": "신세계백화점부문",
        "brand": "신세계백화점",
        "sido": "서울",
        "lat": 37.560389,
        "lng": 126.979627
      },
      {
        "name": "미쏘 신세계백화점스타필드고양점",
        "brand": "신세계백화점",
        "sido": "경기",
        "lat": 37.647047,
        "lng": 126.895915
      },
      {
        "name": "빈폴레이디스 AK플라자백화점 수원점",
        "brand": "AK플라자",
        "sido": "경기",
        "lat": 37.265782,
        "lng": 127.00067
      },
      {
        "name": "빈폴골프 AK플라자백화점 수원점",
        "brand": "AK플라자",
        "sido": "경기",
        "lat": 37.265513,
        "lng": 127.000673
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
      },
      {
        "name": "백련산근린공원",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.584594,
        "lng": 126.931386
      },
      {
        "name": "백련근린공원 개방화장실",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.594224,
        "lng": 126.926118
      },
      {
        "name": "양평유수지 생태공원",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.528462,
        "lng": 126.889764
      },
      {
        "name": "당산근린공원 공영주차장 전기차충전소",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.525177,
        "lng": 126.895134
      },
      {
        "name": "반포근린공원",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.498609,
        "lng": 126.991239
      },
      {
        "name": "장안2수변공원",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.57502,
        "lng": 127.077607
      },
      {
        "name": "장안근린공원지하 공영주차장",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.57677,
        "lng": 127.071839
      },
      {
        "name": "옥정배수지체육공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.815498,
        "lng": 127.067198
      },
      {
        "name": "호수공원",
        "sido": "인천",
        "area_sqm": 100000,
        "lat": 37.480013,
        "lng": 126.509222
      },
      {
        "name": "왕길근린공원",
        "sido": "인천",
        "area_sqm": 100000,
        "lat": 37.600658,
        "lng": 126.651533
      },
      {
        "name": "타이어테크 오창호수공원점",
        "sido": "충북",
        "area_sqm": 100000,
        "lat": 36.714776,
        "lng": 127.431538
      },
      {
        "name": "더참맛수육국밥&보쌈 오창호수공원점",
        "sido": "충북",
        "area_sqm": 100000,
        "lat": 36.716838,
        "lng": 127.428953
      },
      {
        "name": "디아르떼휴이엠 대전도안호수공원점",
        "sido": "대전",
        "area_sqm": 100000,
        "lat": 36.312911,
        "lng": 127.350845
      },
      {
        "name": "CU 대전호수공원점",
        "sido": "대전",
        "area_sqm": 100000,
        "lat": 36.314016,
        "lng": 127.350969
      },
      {
        "name": "소라근린공원",
        "sido": "전북",
        "area_sqm": 100000,
        "lat": 35.956565,
        "lng": 126.964264
      },
      {
        "name": "영등근린공원",
        "sido": "전북",
        "area_sqm": 100000,
        "lat": 35.956454,
        "lng": 126.974203
      },
      {
        "name": "근린공원 운동장6",
        "sido": "부산",
        "area_sqm": 100000,
        "lat": 35.216804,
        "lng": 129.111949
      },
      {
        "name": "근린공원 어린이놀이터",
        "sido": "부산",
        "area_sqm": 100000,
        "lat": 35.216653,
        "lng": 129.111695
      },
      {
        "name": "성남제1공단 근린공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.44623,
        "lng": 127.15424
      },
      {
        "name": "제1공단 근린공원 주차장",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.44591,
        "lng": 127.153786
      },
      {
        "name": "근린공원",
        "sido": "부산",
        "area_sqm": 100000,
        "lat": 35.179826,
        "lng": 129.073086
      },
      {
        "name": "창평시장국밥 양산호수공원점",
        "sido": "광주",
        "area_sqm": 100000,
        "lat": 35.204965,
        "lng": 126.873332
      },
      {
        "name": "더벤티 광주양산호수공원점",
        "sido": "광주",
        "area_sqm": 100000,
        "lat": 35.204468,
        "lng": 126.873871
      },
      {
        "name": "산꽃근린공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.723526,
        "lng": 127.112544
      },
      {
        "name": "양지근린공원 전기차충전소",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.234613,
        "lng": 127.28688
      },
      {
        "name": "양지근린공원 축구장",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.235334,
        "lng": 127.28739
      },
      {
        "name": "용허리근린공원",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.494255,
        "lng": 127.022942
      },
      {
        "name": "부곡체육공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.314292,
        "lng": 126.95914
      },
      {
        "name": "어울숲근린공원",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.504224,
        "lng": 126.914332
      },
      {
        "name": "원동근린공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.018231,
        "lng": 127.089987
      },
      {
        "name": "세교1근린공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.010526,
        "lng": 127.079367
      },
      {
        "name": "문래근린공원",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.516742,
        "lng": 126.893944
      },
      {
        "name": "메가MGC커피 문래근린공원점",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.51476,
        "lng": 126.894315
      },
      {
        "name": "형곡근린공원",
        "sido": "경북",
        "area_sqm": 100000,
        "lat": 36.113895,
        "lng": 128.335893
      },
      {
        "name": "송정체육공원",
        "sido": "경북",
        "area_sqm": 100000,
        "lat": 36.119478,
        "lng": 128.341108
      },
      {
        "name": "토곡근린공원",
        "sido": "부산",
        "area_sqm": 100000,
        "lat": 35.179797,
        "lng": 129.108967
      },
      {
        "name": "봉화대근린공원",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.486162,
        "lng": 126.842337
      },
      {
        "name": "천왕근린공원 천왕골지구",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.48261,
        "lng": 126.834671
      },
      {
        "name": "GS더프레시 청라호수공원점",
        "sido": "인천",
        "area_sqm": 100000,
        "lat": 37.539149,
        "lng": 126.622139
      },
      {
        "name": "본죽&비빔밥cafe 인천청라호수공원점",
        "sido": "인천",
        "area_sqm": 100000,
        "lat": 37.533693,
        "lng": 126.627723
      },
      {
        "name": "마북근린공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.298044,
        "lng": 127.114493
      },
      {
        "name": "마북2호근린공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.303327,
        "lng": 127.118439
      },
      {
        "name": "인천동양근린공원",
        "sido": "인천",
        "area_sqm": 100000,
        "lat": 37.561359,
        "lng": 126.760339
      },
      {
        "name": "근린공원 출입구",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.365738,
        "lng": 126.809378
      },
      {
        "name": "근린공원 출입구2",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.367726,
        "lng": 126.812768
      },
      {
        "name": "노작호수공원 생태통로",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.205434,
        "lng": 127.078859
      },
      {
        "name": "반석산근린공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.201379,
        "lng": 127.07935
      },
      {
        "name": "노작호수공원 관리사무소",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.206674,
        "lng": 127.078929
      },
      {
        "name": "숭인근린공원 입구",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.575558,
        "lng": 127.016964
      },
      {
        "name": "숭인근린공원",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.577156,
        "lng": 127.018
      },
      {
        "name": "진위제2산단근린공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.124757,
        "lng": 127.077816
      },
      {
        "name": "원동제2근린공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.132641,
        "lng": 127.074536
      },
      {
        "name": "원호근린공원",
        "sido": "경북",
        "area_sqm": 100000,
        "lat": 36.14964,
        "lng": 128.332158
      },
      {
        "name": "행당근린공원",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.557493,
        "lng": 127.036237
      },
      {
        "name": "무학봉근린공원",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.562547,
        "lng": 127.026164
      },
      {
        "name": "위례호수공원 다목적광장",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.490928,
        "lng": 127.150979
      },
      {
        "name": "위례호수공원 실버마당",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.490596,
        "lng": 127.150526
      },
      {
        "name": "오송호수공원 주차장1",
        "sido": "충북",
        "area_sqm": 100000,
        "lat": 36.632529,
        "lng": 127.325342
      },
      {
        "name": "오송호수공원파크골프장",
        "sido": "충북",
        "area_sqm": 100000,
        "lat": 36.63269,
        "lng": 127.324168
      },
      {
        "name": "당수체육공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.292337,
        "lng": 126.94288
      },
      {
        "name": "서소문근린공원 출입구5",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.560614,
        "lng": 126.969581
      },
      {
        "name": "서소문 근린공원 출입구6",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.560625,
        "lng": 126.969486
      },
      {
        "name": "월암근린공원",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.571065,
        "lng": 126.96567
      },
      {
        "name": "사직근린공원",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.575837,
        "lng": 126.967234
      },
      {
        "name": "서소문근린공원 출입구1",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.559692,
        "lng": 126.970161
      },
      {
        "name": "CU 이문안호수공원점",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.595426,
        "lng": 127.131406
      },
      {
        "name": "이문안호수공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.594559,
        "lng": 127.132034
      },
      {
        "name": "엘리프성성호수공원1단지아파트 (2029년03월예정)",
        "sido": "충남",
        "area_sqm": 100000,
        "lat": 36.851933,
        "lng": 127.134558
      },
      {
        "name": "덕수근린공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.645549,
        "lng": 126.879266
      },
      {
        "name": "삼송근린공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.645659,
        "lng": 126.893993
      },
      {
        "name": "공암나루근린공원",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.570635,
        "lng": 126.849087
      },
      {
        "name": "공암나루 근린공원 개방화장실",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.570649,
        "lng": 126.849109
      },
      {
        "name": "보람뜰근린공원",
        "sido": "세종",
        "area_sqm": 100000,
        "lat": 36.472982,
        "lng": 127.284617
      },
      {
        "name": "새숨뜰근린공원",
        "sido": "세종",
        "area_sqm": 100000,
        "lat": 36.478913,
        "lng": 127.291546
      },
      {
        "name": "호려울뜰근린공원",
        "sido": "세종",
        "area_sqm": 100000,
        "lat": 36.483721,
        "lng": 127.294704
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
      },
      {
        "name": "오창과학산업단지 혁신지원센터",
        "category": "산업단지",
        "sido": "충북",
        "lat": 36.713581,
        "lng": 127.433064
      },
      {
        "name": "익산귀금속보석 공업단지",
        "category": "산업단지",
        "sido": "전북",
        "lat": 35.947893,
        "lng": 126.97406
      },
      {
        "name": "제1산업단지",
        "category": "산업단지",
        "sido": "경기",
        "lat": 37.445456,
        "lng": 127.153577
      },
      {
        "name": "본촌산단어린이공원",
        "category": "산업단지",
        "sido": "광주",
        "lat": 35.205879,
        "lng": 126.874481
      },
      {
        "name": "평택일반산업단지",
        "category": "산업단지",
        "sido": "경기",
        "lat": 37.013259,
        "lng": 127.081954
      },
      {
        "name": "신평장림산업단지 공영주차장",
        "category": "산업단지",
        "sido": "부산",
        "lat": 35.088743,
        "lng": 128.973329
      },
      {
        "name": "수영하수처리장",
        "category": "환경기초시설",
        "sido": "부산",
        "lat": 35.188651,
        "lng": 129.113231
      },
      {
        "name": "세븐일레븐 평택고덕산업단지점",
        "category": "산업단지",
        "sido": "경기",
        "lat": 37.044597,
        "lng": 127.052774
      },
      {
        "name": "굴포천 하수종말처리장",
        "category": "환경기초시설",
        "sido": "인천",
        "lat": 37.551024,
        "lng": 126.768436
      },
      {
        "name": "대한산업개발주식회사/새강마을휴먼시아5-2단지아파트 전기차충전소",
        "category": "산업단지",
        "sido": "경기",
        "lat": 37.19495,
        "lng": 127.067612
      },
      {
        "name": "평택진위2일반산업단지",
        "category": "산업단지",
        "sido": "경기",
        "lat": 37.122371,
        "lng": 127.072736
      },
      {
        "name": "스타벅스 오송바이오산업단지점",
        "category": "산업단지",
        "sido": "충북",
        "lat": 36.63262,
        "lng": 127.327236
      },
      {
        "name": "IBK기업은행 천안산단",
        "category": "산업단지",
        "sido": "충남",
        "lat": 36.857281,
        "lng": 127.135874
      },
      {
        "name": "마곡일반산업단지",
        "category": "산업단지",
        "sido": "서울",
        "lat": 37.568922,
        "lng": 126.837608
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
      },
      {
        "line": "GTX-B",
        "station": "신도림역",
        "sido": "서울",
        "status": "착공확정",
        "target_open": "2030년 목표",
        "note": "1·2호선 환승",
        "lat": 37.5089,
        "lng": 126.8912
      },
      {
        "line": "GTX-B",
        "station": "청량리역",
        "sido": "서울",
        "status": "착공확정",
        "target_open": "2030년 목표",
        "note": "동북권 광역환승 허브",
        "lat": 37.5802,
        "lng": 127.0468
      },
      {
        "line": "부산도시철도 사상~하단선",
        "station": "하단역(환승)",
        "sido": "부산",
        "status": "공사중",
        "target_open": "2026~2027년 목표",
        "note": "서부산 환승축",
        "lat": 35.1062,
        "lng": 128.9668
      },
      {
        "line": "대전도시철도 2호선(트램)",
        "station": "도안·가수원 정거장",
        "sido": "대전",
        "status": "공사중",
        "target_open": "2028년 목표",
        "note": "대전 순환 수소트램",
        "lat": 36.3105,
        "lng": 127.3512
      },
      {
        "line": "광주도시철도 2호선",
        "station": "첨단2·양산역",
        "sido": "광주",
        "status": "공사중",
        "target_open": "2029년 목표",
        "note": "광주 순환선 2단계",
        "lat": 35.2138,
        "lng": 126.8685
      },
      {
        "line": "GTX-B",
        "station": "여의도역",
        "sido": "서울",
        "status": "착공확정",
        "target_open": "2030년 목표",
        "note": "5·9호선 금융업무지구",
        "lat": 37.5216,
        "lng": 126.9242
      },
      {
        "line": "수원발 KTX",
        "station": "평택지제역",
        "sido": "경기",
        "status": "공사중",
        "target_open": "2026~2028년 단계",
        "note": "SRT·1호선·KTX 복합환승",
        "lat": 37.0188,
        "lng": 127.0702
      },
      {
        "line": "신안산선",
        "station": "여의도~안산·시흥 구간",
        "sido": "경기",
        "status": "공사중",
        "target_open": "2026~2027년 목표",
        "note": "서남권 여의도 직결",
        "lat": 37.3175,
        "lng": 126.8385
      },
      {
        "line": "만덕~센텀 도시고속화도로",
        "station": "센텀IC",
        "sido": "부산",
        "status": "공사중",
        "target_open": "2026년 개통목표",
        "note": "대심도 지하도로",
        "lat": 35.1785,
        "lng": 129.1252
      },
      {
        "line": "GTX-C",
        "station": "수원역",
        "sido": "경기",
        "status": "착공확정",
        "target_open": "2028년 이후",
        "note": "강남 20분대 직결",
        "lat": 37.2659,
        "lng": 126.9999
      },
      {
        "line": "GTX-A",
        "station": "서울역",
        "sido": "서울",
        "status": "운영·연장중",
        "target_open": "삼성역 2028년",
        "note": "운정~동탄 광역급행",
        "lat": 37.5547,
        "lng": 126.9707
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
    },
    "apt-2026000652": {
      "apt_id": "apt-2026000652",
      "apt_name": "서대문포레스트힐 중앙하이츠",
      "center_lat": 37.5855,
      "center_lng": 126.9269,
      "coord_source": "kakao_addr",
      "sido": "서울",
      "sigungu": "서대문구",
      "dong": "홍은동",
      "addr": "서울특별시 서대문구 홍은동 322-1 일원",
      "sale_price_84": 53900,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 20,
          "transfers": 0,
          "straight_km": 4.9,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 24,
          "transfers": 1,
          "straight_km": 7.1,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 36,
          "transfers": 1,
          "straight_km": 13.2,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서대문구",
          "note": "서대문구 약 12만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 36분 · 부도심 약 20분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "코오롱",
          "build_year": null,
          "lat": 37.585585,
          "lng": 126.926656,
          "straight_m": 23,
          "walk_m": 29,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "힐스테이트서대문포레스트아파트",
          "build_year": null,
          "lat": 37.586624,
          "lng": 126.92468,
          "straight_m": 232,
          "walk_m": 290,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "백련산힐스테이트3차아파트",
          "build_year": null,
          "lat": 37.587988,
          "lng": 126.924091,
          "straight_m": 371,
          "walk_m": 464,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000652",
              "sido": "서울",
              "sigungu": "서대문구",
              "tier": "대형",
              "name": "홍은동 대형학원가",
              "count": 183,
              "lat": 37.584218,
              "lng": 126.924676,
              "straight_m": 242,
              "walk_m": 302,
              "walk_min": 5,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "명지초등학교",
            "sido": "서울",
            "lat": 37.58364,
            "lng": 126.928239,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 238,
            "walk_m": 298,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "충암초등학교",
            "sido": "서울",
            "lat": 37.585428,
            "lng": 126.9225,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 388,
            "walk_m": 485,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "서울홍연초등학교",
            "sido": "서울",
            "lat": 37.581962,
            "lng": 126.930813,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 523,
            "walk_m": 654,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울응암초등학교",
            "sido": "서울",
            "lat": 37.588426,
            "lng": 126.921826,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 553,
            "walk_m": 691,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "명지중학교",
            "sido": "서울",
            "sigungu": "서대문구",
            "lat": 37.584655,
            "lng": 126.926748,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 95,
            "walk_m": 119,
            "walk_min": 2,
            "walk_source": "estimated"
          },
          {
            "name": "충암중학교",
            "sido": "서울",
            "sigungu": "서대문구",
            "lat": 37.585247,
            "lng": 126.921934,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 439,
            "walk_m": 549,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "정원여자중학교",
            "sido": "서울",
            "sigungu": "서대문구",
            "lat": 37.585391,
            "lng": 126.933423,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 575,
            "walk_m": 719,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "동신병원 본관",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.5813,
            "lng": 126.936472,
            "straight_m": 964,
            "walk_m": 1205,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "백련산근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.584594,
            "lng": 126.931386,
            "straight_m": 408,
            "walk_m": 510,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "백련근린공원 개방화장실",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.594224,
            "lng": 126.926118,
            "straight_m": 972,
            "walk_m": 1215,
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
        "transit_projects": []
      }
    },
    "apt-2026000534": {
      "apt_id": "apt-2026000534",
      "apt_name": "천안역 파크드림 리센트",
      "center_lat": 36.80955,
      "center_lng": 127.14086,
      "coord_source": "kakao_addr",
      "sido": "충남",
      "sigungu": "천안시 서북구",
      "dong": "성정동",
      "addr": "충청남도 천안시 서북구 성정동 212-1번지 일원",
      "sale_price_84": 59000,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "중앙산업단지공인중개사사무소",
        "drive_min": 7,
        "straight_km": 1.8,
        "lat": 36.818378,
        "lng": 127.157327,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "중앙산업단지공인중개사사무소",
        "drive_min": 7,
        "straight_km": 1.8,
        "lat": 36.818378,
        "lng": 127.157327,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "B",
          "workers": 235000,
          "district": "서북구",
          "note": "서북구 약 24만명"
        },
        "transit": {
          "grade": "A",
          "note": "중앙산업단지공인중개사사무소 자차 약 7분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "힐스테이트천안역스카이움아파트 (2027년08월예정)",
          "build_year": null,
          "lat": 36.808045,
          "lng": 127.141956,
          "straight_m": 194,
          "walk_m": 242,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "공작아파트",
          "build_year": null,
          "lat": 36.810039,
          "lng": 127.138425,
          "straight_m": 224,
          "walk_m": 280,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "천안역사동아라이크텐아파트",
          "build_year": 2021,
          "lat": 36.808732,
          "lng": 127.144031,
          "straight_m": 297,
          "walk_m": 371,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 39000,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 20000,
            "diff_pct": 51.3,
            "label": "주변 대비 높음"
          }
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "천안역",
            "sido": "충남",
            "lines": [
              "1호선"
            ],
            "is_transfer": false,
            "lat": 36.810523,
            "lng": 127.146489,
            "straight_m": 513,
            "walk_m": 641,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "봉명역",
            "sido": "충남",
            "lines": [
              "1호선"
            ],
            "is_transfer": false,
            "lat": 36.80142,
            "lng": 127.136038,
            "straight_m": 1001,
            "walk_m": 1251,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_apt-2026000534",
              "sido": "충남",
              "sigungu": "천안시 서북구",
              "tier": "소규모",
              "name": "성정동 소규모학원가",
              "count": 64,
              "lat": 36.808798,
              "lng": 127.141991,
              "straight_m": 131,
              "walk_m": 164,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "천안와촌초등학교",
            "sido": "충남",
            "lat": 36.806304,
            "lng": 127.144716,
            "students_per_class": 23.2,
            "students_per_class_source": "district_avg",
            "straight_m": 498,
            "walk_m": 622,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "천안성정초등학교",
            "sido": "충남",
            "lat": 36.815605,
            "lng": 127.140528,
            "students_per_class": 23.2,
            "students_per_class_source": "district_avg",
            "straight_m": 674,
            "walk_m": 842,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "천안봉명초등학교",
            "sido": "충남",
            "lat": 36.805382,
            "lng": 127.135023,
            "students_per_class": 23.2,
            "students_per_class_source": "district_avg",
            "straight_m": 696,
            "walk_m": 870,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "천안봉서초등학교",
            "sido": "충남",
            "lat": 36.812505,
            "lng": 127.131216,
            "students_per_class": 23.2,
            "students_per_class_source": "district_avg",
            "straight_m": 919,
            "walk_m": 1149,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "천안계광중학교",
            "sido": "충남",
            "sigungu": "천안시 서북구",
            "lat": 36.808022,
            "lng": 127.133634,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 665,
            "walk_m": 831,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "천안서여자중학교",
            "sido": "충남",
            "sigungu": "천안시 서북구",
            "lat": 36.80406,
            "lng": 127.134117,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 856,
            "walk_m": 1070,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "천안농협 하나로마트",
            "brand": "하나로마트",
            "sido": "충남",
            "lat": 36.813025,
            "lng": 127.148607,
            "straight_m": 791,
            "walk_m": 989,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "성정동 숙박·유흥 밀집구역",
            "count": 93,
            "lat": 36.810182,
            "lng": 127.14045,
            "straight_m": 79,
            "walk_m": 99,
            "walk_min": 2,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "apt-2026000651": {
      "apt_id": "apt-2026000651",
      "apt_name": "영등포자이 디그니티(조합원 취소분)",
      "center_lat": 37.52437,
      "center_lng": 126.88804,
      "coord_source": "kakao_kw",
      "sido": "서울",
      "sigungu": "영등포구",
      "dong": "",
      "addr": "서울특별시 영등포구 양평동1가 265-1 일원",
      "sale_price_84": 239400,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 28,
          "transfers": 1,
          "straight_km": 9.1,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 16,
          "transfers": 0,
          "straight_km": 3.2,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 35,
          "transfers": 1,
          "straight_km": 12.7,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "A",
          "workers": 435000,
          "district": "영등포구",
          "note": "영등포구 약 44만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 35분 · 부도심 약 16분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 3"
        }
      },
      "nearby_apts": [
        {
          "name": "이너스삼성아파트",
          "build_year": null,
          "lat": 37.524101,
          "lng": 126.888856,
          "straight_m": 78,
          "walk_m": 98,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "창건애드웰아파트",
          "build_year": null,
          "lat": 37.524915,
          "lng": 126.889112,
          "straight_m": 112,
          "walk_m": 140,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "삼환아파트",
          "build_year": 1994,
          "lat": 37.523014,
          "lng": 126.887283,
          "straight_m": 165,
          "walk_m": 206,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 90000,
            "latest_jeonse": 47000,
            "latest_jeonse_ratio": 52.2,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 149400,
            "diff_pct": 166.0,
            "label": "주변 대비 높음"
          }
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "양평역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.52558,
            "lng": 126.886419,
            "straight_m": 196,
            "walk_m": 245,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "영등포구청역",
            "sido": "서울",
            "lines": [
              "5호선",
              "2호선"
            ],
            "is_transfer": true,
            "lat": 37.524229,
            "lng": 126.895322,
            "straight_m": 642,
            "walk_m": 802,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "문래역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.517976,
            "lng": 126.894779,
            "straight_m": 927,
            "walk_m": 1159,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000651",
              "sido": "서울",
              "sigungu": "영등포구",
              "tier": "대형",
              "name": "영등포구 대형학원가",
              "count": 204,
              "lat": 37.524995,
              "lng": 126.888171,
              "straight_m": 70,
              "walk_m": 88,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울당중초등학교",
            "sido": "서울",
            "lat": 37.52643,
            "lng": 126.890233,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 300,
            "walk_m": 375,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "서울영문초등학교",
            "sido": "서울",
            "lat": 37.51962,
            "lng": 126.887632,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 529,
            "walk_m": 661,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울문래초등학교",
            "sido": "서울",
            "lat": 37.518216,
            "lng": 126.893217,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 823,
            "walk_m": 1029,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "서울경인초등학교",
            "sido": "서울",
            "lat": 37.533072,
            "lng": 126.886354,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 979,
            "walk_m": 1224,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "문래중학교",
            "sido": "서울",
            "sigungu": "영등포구",
            "lat": 37.520517,
            "lng": 126.884192,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 547,
            "walk_m": 684,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "양화중학교",
            "sido": "서울",
            "sigungu": "영등포구",
            "lat": 37.519801,
            "lng": 126.896179,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 879,
            "walk_m": 1099,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "롯데마트 양평점",
            "brand": "롯데마트",
            "sido": "서울",
            "lat": 37.526096,
            "lng": 126.891577,
            "straight_m": 366,
            "walk_m": 458,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "코스트코코리아 양평점",
            "brand": "코스트코",
            "sido": "서울",
            "lat": 37.527719,
            "lng": 126.892154,
            "straight_m": 520,
            "walk_m": 650,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "영등포농협하나로마트 문래점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.519159,
            "lng": 126.889031,
            "straight_m": 586,
            "walk_m": 732,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "양평유수지 생태공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.528462,
            "lng": 126.889764,
            "straight_m": 480,
            "walk_m": 600,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "당산근린공원 공영주차장 전기차충전소",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.525177,
            "lng": 126.895134,
            "straight_m": 632,
            "walk_m": 790,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "영등포구 숙박·유흥 밀집구역",
            "count": 11,
            "lat": 37.52285,
            "lng": 126.890279,
            "straight_m": 260,
            "walk_m": 325,
            "walk_min": 5,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-B",
            "station": "신도림역",
            "sido": "서울",
            "status": "착공확정",
            "target_open": "2030년 목표",
            "note": "1·2호선 환승",
            "lat": 37.5089,
            "lng": 126.8912,
            "straight_km": 1.74
          }
        ]
      }
    },
    "apt-2026000608": {
      "apt_id": "apt-2026000608",
      "apt_name": "디에이치 반포124",
      "center_lat": 37.50329,
      "center_lng": 126.98744,
      "coord_source": "kakao_addr",
      "sido": "서울",
      "sigungu": "서초구",
      "dong": "반포동",
      "addr": "서울특별시 서초구 반포동 810번지 일대",
      "sale_price_84": 346800,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 24,
          "transfers": 1,
          "straight_km": 7.0,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 22,
          "transfers": 0,
          "straight_km": 5.9,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 17,
          "transfers": 0,
          "straight_km": 3.6,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "A",
          "workers": 490000,
          "district": "서초구",
          "note": "서초구 약 49만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 17분 · 부도심 약 22분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "한신아파트",
          "build_year": 1999,
          "lat": 37.502171,
          "lng": 126.987727,
          "straight_m": 127,
          "walk_m": 159,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 142000,
            "latest_jeonse": 100000,
            "latest_jeonse_ratio": 70.4,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 204800,
            "diff_pct": 144.2,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "반포래미안트리니원아파트",
          "build_year": null,
          "lat": 37.50048,
          "lng": 126.988878,
          "straight_m": 337,
          "walk_m": 421,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "아크로리버파크아파트",
          "build_year": 2016,
          "lat": 37.506198,
          "lng": 126.992996,
          "straight_m": 587,
          "walk_m": 734,
          "walk_min": 11,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 542000,
            "latest_jeonse": 200000,
            "latest_jeonse_ratio": 36.9,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -195200,
            "diff_pct": -36.0,
            "label": "주변 대비 저렴"
          }
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "구반포역",
            "sido": "서울",
            "lines": [
              "9호선"
            ],
            "is_transfer": false,
            "lat": 37.50144,
            "lng": 126.987465,
            "straight_m": 206,
            "walk_m": 258,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "동작역",
            "sido": "서울",
            "lines": [
              "4호선",
              "9호선"
            ],
            "is_transfer": true,
            "lat": 37.50298,
            "lng": 126.980315,
            "straight_m": 629,
            "walk_m": 786,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "신반포역",
            "sido": "서울",
            "lines": [
              "9호선"
            ],
            "is_transfer": false,
            "lat": 37.503509,
            "lng": 126.996082,
            "straight_m": 763,
            "walk_m": 954,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000608",
              "sido": "서울",
              "sigungu": "서초구",
              "tier": "대형",
              "name": "반포동 대형학원가",
              "count": 127,
              "lat": 37.50213,
              "lng": 126.986909,
              "straight_m": 137,
              "walk_m": 171,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울반포초등학교",
            "sido": "서울",
            "lat": 37.503163,
            "lng": 126.991025,
            "students_per_class": 25.4,
            "students_per_class_source": "district_avg",
            "straight_m": 317,
            "walk_m": 396,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "서울서래초등학교",
            "sido": "서울",
            "lat": 37.496268,
            "lng": 126.989334,
            "students_per_class": 25.4,
            "students_per_class_source": "district_avg",
            "straight_m": 798,
            "walk_m": 998,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "계성초등학교",
            "sido": "서울",
            "lat": 37.504691,
            "lng": 126.996734,
            "students_per_class": 25.4,
            "students_per_class_source": "district_avg",
            "straight_m": 835,
            "walk_m": 1044,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "서울잠원초등학교",
            "sido": "서울",
            "lat": 37.501974,
            "lng": 126.997928,
            "students_per_class": 25.4,
            "students_per_class_source": "district_avg",
            "straight_m": 937,
            "walk_m": 1171,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "세화여자중학교",
            "sido": "서울",
            "sigungu": "서초구",
            "lat": 37.502006,
            "lng": 126.994237,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 616,
            "walk_m": 770,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "신반포중학교",
            "sido": "서울",
            "sigungu": "서초구",
            "lat": 37.506021,
            "lng": 126.995788,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 797,
            "walk_m": 996,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "반포근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.498609,
            "lng": 126.991239,
            "straight_m": 619,
            "walk_m": 774,
            "walk_min": 12,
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
    "apt-2026000613": {
      "apt_id": "apt-2026000613",
      "apt_name": "장안 솔렌시아 아파트",
      "center_lat": 37.57275,
      "center_lng": 127.07343,
      "coord_source": "kakao_addr",
      "sido": "서울",
      "sigungu": "동대문구",
      "dong": "장안동",
      "addr": "서울특별시 동대문구 장안동 330.-6,10번지",
      "sale_price_84": 80700,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 27,
          "transfers": 1,
          "straight_km": 8.5,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 38,
          "transfers": 1,
          "straight_km": 14.3,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 28,
          "transfers": 1,
          "straight_km": 9.3,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 145000,
          "district": "동대문구",
          "note": "동대문구 약 14만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 28분 · 부도심 약 27분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "래미안장안2차아파트",
          "build_year": null,
          "lat": 37.573217,
          "lng": 127.074199,
          "straight_m": 85,
          "walk_m": 106,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "태솔4차아파트",
          "build_year": null,
          "lat": 37.571743,
          "lng": 127.07299,
          "straight_m": 119,
          "walk_m": 149,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "장안타운르메이에르5차아파트",
          "build_year": null,
          "lat": 37.571696,
          "lng": 127.073642,
          "straight_m": 119,
          "walk_m": 149,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000613",
              "sido": "서울",
              "sigungu": "동대문구",
              "tier": "대형",
              "name": "장안동 대형학원가",
              "count": 273,
              "lat": 37.572698,
              "lng": 127.073344,
              "straight_m": 10,
              "walk_m": 12,
              "walk_min": 1,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울장평초등학교",
            "sido": "서울",
            "lat": 37.573784,
            "lng": 127.073316,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 115,
            "walk_m": 144,
            "walk_min": 3,
            "walk_source": "estimated"
          },
          {
            "name": "은석초등학교",
            "sido": "서울",
            "lat": 37.578585,
            "lng": 127.07575,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 680,
            "walk_m": 850,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "서울안평초등학교",
            "sido": "서울",
            "lat": 37.565936,
            "lng": 127.072124,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 766,
            "walk_m": 958,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "서울동답초등학교",
            "sido": "서울",
            "lat": 37.57191,
            "lng": 127.064387,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 802,
            "walk_m": 1002,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "동국대학교사범대학 부속중학교",
            "sido": "서울",
            "sigungu": "동대문구",
            "lat": 37.578008,
            "lng": 127.075668,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 617,
            "walk_m": 771,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "장평중학교",
            "sido": "서울",
            "sigungu": "동대문구",
            "lat": 37.566645,
            "lng": 127.070767,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 718,
            "walk_m": 898,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "동서울농협하나로마트 장안점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.578161,
            "lng": 127.067893,
            "straight_m": 775,
            "walk_m": 969,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "장안2수변공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.57502,
            "lng": 127.077607,
            "straight_m": 446,
            "walk_m": 558,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "장안근린공원지하 공영주차장",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.57677,
            "lng": 127.071839,
            "straight_m": 468,
            "walk_m": 585,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "장안동 숙박·유흥 밀집구역",
            "count": 30,
            "lat": 37.570721,
            "lng": 127.071058,
            "straight_m": 308,
            "walk_m": 385,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-B",
            "station": "청량리역",
            "sido": "서울",
            "status": "착공확정",
            "target_open": "2030년 목표",
            "note": "동북권 광역환승 허브",
            "lat": 37.5802,
            "lng": 127.0468,
            "straight_km": 2.49
          }
        ]
      }
    },
    "apt-2026000648": {
      "apt_id": "apt-2026000648",
      "apt_name": "수원당수지구 B-3블록 공공분양주택",
      "center_lat": 37.27279,
      "center_lng": 126.95232,
      "coord_source": "kakao_dong",
      "sido": "경기",
      "sigungu": "수원시 권선구",
      "dong": "금곡동",
      "addr": "경기도 수원시 권선구 금곡동, 당수동 일원 수원당수 공공주택지구 내 B-3블록",
      "sale_price_84": 72500,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 74,
          "transfers": 1,
          "straight_km": 32.6,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 64,
          "transfers": 1,
          "straight_km": 27.8,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 61,
          "transfers": 1,
          "straight_km": 25.9,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 138000,
          "district": "권선구",
          "note": "권선구 약 14만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 61분 · 부도심 약 64분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "호반써밋수원아파트",
          "build_year": null,
          "lat": 37.271564,
          "lng": 126.953827,
          "straight_m": 191,
          "walk_m": 239,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "호반베르디움더센트럴아파트",
          "build_year": null,
          "lat": 37.270579,
          "lng": 126.95157,
          "straight_m": 255,
          "walk_m": 319,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "신미주아파트",
          "build_year": null,
          "lat": 37.269601,
          "lng": 126.952927,
          "straight_m": 359,
          "walk_m": 449,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000648",
              "sido": "경기",
              "sigungu": "수원시 권선구",
              "tier": "대형",
              "name": "금곡동 대형학원가",
              "count": 211,
              "lat": 37.273417,
              "lng": 126.953783,
              "straight_m": 147,
              "walk_m": 184,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "칠보초등학교",
            "sido": "경기",
            "lat": 37.269869,
            "lng": 126.955353,
            "students_per_class": 23.8,
            "students_per_class_source": "district_avg",
            "straight_m": 421,
            "walk_m": 526,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "수원중촌초등학교",
            "sido": "경기",
            "lat": 37.272434,
            "lng": 126.94465,
            "students_per_class": 23.8,
            "students_per_class_source": "district_avg",
            "straight_m": 680,
            "walk_m": 850,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "호매실초등학교",
            "sido": "경기",
            "lat": 37.267328,
            "lng": 126.956471,
            "students_per_class": 23.8,
            "students_per_class_source": "district_avg",
            "straight_m": 710,
            "walk_m": 888,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "수원금곡초등학교",
            "sido": "경기",
            "lat": 37.279801,
            "lng": 126.952704,
            "students_per_class": 23.8,
            "students_per_class_source": "district_avg",
            "straight_m": 780,
            "walk_m": 975,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "호매실중학교",
            "sido": "경기",
            "sigungu": "수원시 권선구",
            "lat": 37.26851,
            "lng": 126.95548,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 552,
            "walk_m": 690,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "칠보중학교",
            "sido": "경기",
            "sigungu": "수원시 권선구",
            "lat": 37.273721,
            "lng": 126.944365,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 712,
            "walk_m": 890,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "홈플러스 서수원점",
            "brand": "홈플러스",
            "sido": "경기",
            "lat": 37.274591,
            "lng": 126.956151,
            "straight_m": 394,
            "walk_m": 492,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "금곡동 숙박·유흥 밀집구역",
            "count": 17,
            "lat": 37.274177,
            "lng": 126.951757,
            "straight_m": 162,
            "walk_m": 202,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "apt-2026000642": {
      "apt_id": "apt-2026000642",
      "apt_name": "지웰 엘리움 양주 덕계역(2회차)",
      "center_lat": 37.82084,
      "center_lng": 127.05926,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "양주시",
      "dong": "덕계동",
      "addr": "경기도 양주시 덕계동 152번지 일원(양주 덕계공업지구 특별계획구역 복합용지2BL)",
      "sale_price_84": 35100,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 67,
          "transfers": 1,
          "straight_km": 29.3,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 79,
          "transfers": 2,
          "straight_km": 35.3,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 80,
          "transfers": 2,
          "straight_km": 36.0,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 112000,
          "district": "양주시",
          "note": "양주시 약 11만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 80분 · 부도심 약 67분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "현대아파트",
          "build_year": null,
          "lat": 37.820922,
          "lng": 127.056957,
          "straight_m": 203,
          "walk_m": 254,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "양주윤중아파트",
          "build_year": null,
          "lat": 37.821844,
          "lng": 127.05718,
          "straight_m": 214,
          "walk_m": 268,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "양주회천한양수자인아파트",
          "build_year": null,
          "lat": 37.81827,
          "lng": 127.058451,
          "straight_m": 295,
          "walk_m": 369,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "덕계역",
            "sido": "경기",
            "lines": [
              "1호선"
            ],
            "is_transfer": false,
            "lat": 37.818753,
            "lng": 127.056692,
            "straight_m": 324,
            "walk_m": 405,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_apt-2026000642",
              "sido": "경기",
              "sigungu": "양주시",
              "tier": "소규모",
              "name": "덕계동 소규모학원가",
              "count": 64,
              "lat": 37.8186,
              "lng": 127.055514,
              "straight_m": 413,
              "walk_m": 516,
              "walk_min": 8,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "회천새봄초등학교",
            "sido": "경기",
            "lat": 37.825838,
            "lng": 127.058127,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 565,
            "walk_m": 706,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "도둔초등학교",
            "sido": "경기",
            "lat": 37.813747,
            "lng": 127.057498,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 804,
            "walk_m": 1005,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "덕계중학교",
            "sido": "경기",
            "sigungu": "양주시",
            "lat": 37.816244,
            "lng": 127.049957,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 964,
            "walk_m": 1205,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "옥정배수지체육공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.815498,
            "lng": 127.067198,
            "straight_m": 916,
            "walk_m": 1145,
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
        "transit_projects": []
      }
    },
    "apt-2026000641": {
      "apt_id": "apt-2026000641",
      "apt_name": "엘리프 진주",
      "center_lat": 35.17082,
      "center_lng": 128.04337,
      "coord_source": "kakao_addr",
      "sido": "경남",
      "sigungu": "진주시",
      "dong": "판문동",
      "addr": "경상남도 진주시 판문동 242-1 일원",
      "sale_price_84": 55200,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "상평산단1소공원",
        "drive_min": 16,
        "straight_km": 6.1,
        "lat": 35.174014,
        "lng": 128.110414,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "상평산단1소공원",
        "drive_min": 16,
        "straight_km": 6.1,
        "lat": 35.174014,
        "lng": 128.110414,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 155000,
          "district": "진주시",
          "note": "진주시 약 16만명"
        },
        "transit": {
          "grade": "B",
          "note": "상평산단1소공원 자차 약 16분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "진주판문지구레이크써밋웰가아파트 (2029년09월예정)",
          "build_year": null,
          "lat": 35.172115,
          "lng": 128.042815,
          "straight_m": 153,
          "walk_m": 191,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "현대아파트",
          "build_year": null,
          "lat": 35.168094,
          "lng": 128.04615,
          "straight_m": 395,
          "walk_m": 494,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "한보타운아파트",
          "build_year": null,
          "lat": 35.169398,
          "lng": 128.049803,
          "straight_m": 606,
          "walk_m": 758,
          "walk_min": 12,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000641",
              "sido": "경남",
              "sigungu": "진주시",
              "tier": "대형",
              "name": "판문동 대형학원가",
              "count": 103,
              "lat": 35.167033,
              "lng": 128.045509,
              "straight_m": 464,
              "walk_m": 580,
              "walk_min": 9,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "평거초등학교",
            "sido": "경남",
            "lat": 35.169341,
            "lng": 128.044945,
            "students_per_class": 21.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 218,
            "walk_m": 272,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "수정초등학교",
            "sido": "경남",
            "lat": 35.165603,
            "lng": 128.048704,
            "students_per_class": 21.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 756,
            "walk_m": 945,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "경해여자중학교",
            "sido": "경남",
            "sigungu": "진주시",
            "lat": 35.165068,
            "lng": 128.042577,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 644,
            "walk_m": 805,
            "walk_min": 13,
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
        "transit_projects": []
      }
    },
    "apt-2026000628": {
      "apt_id": "apt-2026000628",
      "apt_name": "영종에테르자이르네",
      "center_lat": 37.47537,
      "center_lng": 126.51762,
      "coord_source": "kakao_addr",
      "sido": "인천",
      "sigungu": "영종구",
      "dong": "운남동",
      "addr": "인천광역시 영종구 운남동 1695-1번지 (영종하늘도시 A18BL)",
      "sale_price_84": 59400,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 91,
          "transfers": 2,
          "straight_km": 41.7,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 81,
          "transfers": 2,
          "straight_km": 36.2,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 98,
          "transfers": 2,
          "straight_km": 45.1,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "영종구",
          "note": "영종구 약 12만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 98분 · 부도심 약 81분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "영종국제도시신일비아프크레스트1단지아파트(A19) (2028년08월예정)",
          "build_year": null,
          "lat": 37.477035,
          "lng": 126.519564,
          "straight_m": 252,
          "walk_m": 315,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "영종국제도시신일비아프크레스트2단지아파트(A20) (2028년08월예정)",
          "build_year": null,
          "lat": 37.47537,
          "lng": 126.520541,
          "straight_m": 258,
          "walk_m": 322,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "e편한세상영종하늘도시아파트",
          "build_year": null,
          "lat": 37.47776,
          "lng": 126.513855,
          "straight_m": 425,
          "walk_m": 531,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
            "name": "호수공원",
            "sido": "인천",
            "area_sqm": 100000,
            "lat": 37.480013,
            "lng": 126.509222,
            "straight_m": 903,
            "walk_m": 1129,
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
        "transit_projects": []
      }
    },
    "apt-2026000620": {
      "apt_id": "apt-2026000620",
      "apt_name": "괴정역 푸르지오 더 센트럴",
      "center_lat": 35.09555,
      "center_lng": 128.99024,
      "coord_source": "kakao_addr",
      "sido": "부산",
      "sigungu": "사하구",
      "dong": "괴정동",
      "addr": "부산광역시 사하구 괴정동 530-13번지 일원",
      "sale_price_84": 56300,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "신평장림산업단지사거리",
        "drive_min": 8,
        "straight_km": 2.6,
        "lat": 35.085457,
        "lng": 128.965002,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "신평장림산업단지사거리",
        "drive_min": 8,
        "straight_km": 2.6,
        "lat": 35.085457,
        "lng": 128.965002,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 130000,
          "district": "사하구",
          "note": "사하구 약 13만명"
        },
        "transit": {
          "grade": "A",
          "note": "신평장림산업단지사거리 자차 약 8분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "B",
          "note": "1km 백화점 1 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "협진태양아파트",
          "build_year": null,
          "lat": 35.095741,
          "lng": 128.990214,
          "straight_m": 21,
          "walk_m": 26,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "영신목화맨션",
          "build_year": null,
          "lat": 35.095242,
          "lng": 128.990335,
          "straight_m": 35,
          "walk_m": 44,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "남정해바라기맨션",
          "build_year": null,
          "lat": 35.096142,
          "lng": 128.990723,
          "straight_m": 79,
          "walk_m": 99,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "괴정역",
            "sido": "부산",
            "lines": [
              "부산1호선"
            ],
            "is_transfer": false,
            "lat": 35.099936,
            "lng": 128.992487,
            "straight_m": 529,
            "walk_m": 661,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "사하역",
            "sido": "부산",
            "lines": [
              "부산1호선"
            ],
            "is_transfer": false,
            "lat": 35.099768,
            "lng": 128.983395,
            "straight_m": 780,
            "walk_m": 975,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000620",
              "sido": "부산",
              "sigungu": "사하구",
              "tier": "대형",
              "name": "괴정동 대형학원가",
              "count": 119,
              "lat": 35.094862,
              "lng": 128.991402,
              "straight_m": 130,
              "walk_m": 162,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "옥천초등학교",
            "sido": "부산",
            "lat": 35.09352,
            "lng": 128.993577,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 378,
            "walk_m": 472,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "사하초등학교",
            "sido": "부산",
            "lat": 35.100048,
            "lng": 128.987389,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 563,
            "walk_m": 704,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "사남초등학교",
            "sido": "부산",
            "lat": 35.096016,
            "lng": 128.982432,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 712,
            "walk_m": 890,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "구평초등학교",
            "sido": "부산",
            "lat": 35.087235,
            "lng": 128.989485,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 927,
            "walk_m": 1159,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "장평중학교",
            "sido": "부산",
            "sigungu": "사하구",
            "lat": 35.094029,
            "lng": 128.9944,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 415,
            "walk_m": 519,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "삼성중학교",
            "sido": "부산",
            "sigungu": "사하구",
            "lat": 35.094548,
            "lng": 128.999093,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 813,
            "walk_m": 1016,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "감천중학교",
            "sido": "부산",
            "sigungu": "사하구",
            "lat": 35.09309,
            "lng": 128.999943,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 924,
            "walk_m": 1155,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [
          {
            "name": "마인드브릿지 NC백화점괴정점",
            "brand": "NC백화점",
            "sido": "부산",
            "lat": 35.098975,
            "lng": 128.994054,
            "straight_m": 515,
            "walk_m": 644,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "괴정동 숙박·유흥 밀집구역",
            "count": 17,
            "lat": 35.098937,
            "lng": 128.991478,
            "straight_m": 393,
            "walk_m": 491,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "부산도시철도 사상~하단선",
            "station": "하단역(환승)",
            "sido": "부산",
            "status": "공사중",
            "target_open": "2026~2027년 목표",
            "note": "서부산 환승축",
            "lat": 35.1062,
            "lng": 128.9668,
            "straight_km": 2.44
          }
        ]
      }
    },
    "apt-2026000616": {
      "apt_id": "apt-2026000616",
      "apt_name": "검단 서해그랑블 라비에",
      "center_lat": 37.59851,
      "center_lng": 126.65316,
      "coord_source": "kakao_addr",
      "sido": "인천",
      "sigungu": "검단구",
      "dong": "왕길동",
      "addr": "인천광역시 검단구 왕길동 산136번지 일원",
      "sale_price_84": 60000,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 66,
          "transfers": 1,
          "straight_km": 28.8,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 60,
          "transfers": 1,
          "straight_km": 25.4,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 78,
          "transfers": 1,
          "straight_km": 34.9,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "검단구",
          "note": "검단구 약 12만명"
        },
        "transit": {
          "grade": "C",
          "note": "강남 약 78분 · 부도심 약 60분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "검단e편한세상아파트",
          "build_year": null,
          "lat": 37.600106,
          "lng": 126.655771,
          "straight_m": 291,
          "walk_m": 364,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "원흥아파트",
          "build_year": null,
          "lat": 37.600088,
          "lng": 126.650853,
          "straight_m": 269,
          "walk_m": 336,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "왕길역로열파크씨티푸르지오아파트",
          "build_year": null,
          "lat": 37.596415,
          "lng": 126.65043,
          "straight_m": 335,
          "walk_m": 419,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "검단사거리역",
            "sido": "인천",
            "lines": [
              "인천2호선"
            ],
            "is_transfer": false,
            "lat": 37.60166,
            "lng": 126.656438,
            "straight_m": 454,
            "walk_m": 568,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": []
        },
        "elementary": [
          {
            "name": "인천왕길초등학교",
            "sido": "인천",
            "lat": 37.601761,
            "lng": 126.651011,
            "students_per_class": 22.3,
            "students_per_class_source": "sido_avg",
            "straight_m": 408,
            "walk_m": 510,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "인천금곡초등학교",
            "sido": "인천",
            "lat": 37.605649,
            "lng": 126.650889,
            "students_per_class": 22.3,
            "students_per_class_source": "sido_avg",
            "straight_m": 819,
            "walk_m": 1024,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "인천완정초등학교",
            "sido": "인천",
            "lat": 37.598336,
            "lng": 126.664362,
            "students_per_class": 22.3,
            "students_per_class_source": "sido_avg",
            "straight_m": 987,
            "walk_m": 1234,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "검단중학교",
            "sido": "인천",
            "sigungu": "검단구",
            "lat": 37.603939,
            "lng": 126.657565,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 718,
            "walk_m": 898,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "온누리병원",
            "grade": "종합병원",
            "sido": "인천",
            "lat": 37.602855,
            "lng": 126.654299,
            "straight_m": 493,
            "walk_m": 616,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "검단농협하나로마트&로컬푸드",
            "brand": "하나로마트",
            "sido": "인천",
            "lat": 37.603014,
            "lng": 126.659358,
            "straight_m": 741,
            "walk_m": 926,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "왕길근린공원",
            "sido": "인천",
            "area_sqm": 100000,
            "lat": 37.600658,
            "lng": 126.651533,
            "straight_m": 279,
            "walk_m": 349,
            "walk_min": 6,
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
    "apt-2026000569": {
      "apt_id": "apt-2026000569",
      "apt_name": "에르노 클래식 청주",
      "center_lat": 36.71735,
      "center_lng": 127.43229,
      "coord_source": "kakao_addr",
      "sido": "충북",
      "sigungu": "청주시 청원구",
      "dong": "오창읍",
      "addr": "충청북도 청주시 청원구 오창읍 양청리 801번지 일원",
      "sale_price_84": 56100,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "오창과학산업단지 혁신지원센터",
        "drive_min": 4,
        "straight_km": 0.4,
        "lat": 36.713581,
        "lng": 127.433064,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "오창과학산업단지 혁신지원센터",
        "drive_min": 4,
        "straight_km": 0.4,
        "lat": 36.713581,
        "lng": 127.433064,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "D",
          "workers": 92000,
          "district": "청원구",
          "note": "청원구 약 9만명"
        },
        "transit": {
          "grade": "A",
          "note": "오창과학산업단지 혁신지원센터 자차 약 4분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "더샵오창프레스티지아파트 (2027년08월예정)",
          "build_year": null,
          "lat": 36.711401,
          "lng": 127.432562,
          "straight_m": 662,
          "walk_m": 828,
          "walk_min": 13,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "오창롯데캐슬더하이스트아파트",
          "build_year": null,
          "lat": 36.710117,
          "lng": 127.43634,
          "straight_m": 882,
          "walk_m": 1102,
          "walk_min": 17,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "우림필유1차아파트",
          "build_year": null,
          "lat": 36.709241,
          "lng": 127.428483,
          "straight_m": 963,
          "walk_m": 1204,
          "walk_min": 18,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_apt-2026000569",
              "sido": "충북",
              "sigungu": "청주시 청원구",
              "tier": "소규모",
              "name": "오창읍 소규모학원가",
              "count": 57,
              "lat": 36.713047,
              "lng": 127.429327,
              "straight_m": 546,
              "walk_m": 682,
              "walk_min": 11,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "양청초등학교",
            "sido": "충북",
            "lat": 36.719985,
            "lng": 127.425274,
            "students_per_class": 22.4,
            "students_per_class_source": "district_avg",
            "straight_m": 691,
            "walk_m": 864,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "청원초등학교",
            "sido": "충북",
            "lat": 36.709591,
            "lng": 127.431318,
            "students_per_class": 22.4,
            "students_per_class_source": "district_avg",
            "straight_m": 867,
            "walk_m": 1084,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "양청중학교",
            "sido": "충북",
            "sigungu": "청주시 청원구",
            "lat": 36.7202,
            "lng": 127.424044,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 800,
            "walk_m": 1000,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "생명초중학교",
            "sido": "충북",
            "sigungu": "청주시 청원구",
            "lat": 36.711929,
            "lng": 127.438834,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 839,
            "walk_m": 1049,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "홈플러스 오창점",
            "brand": "홈플러스",
            "sido": "충북",
            "lat": 36.712991,
            "lng": 127.428316,
            "straight_m": 600,
            "walk_m": 750,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "타이어테크 오창호수공원점",
            "sido": "충북",
            "area_sqm": 100000,
            "lat": 36.714776,
            "lng": 127.431538,
            "straight_m": 294,
            "walk_m": 368,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "더참맛수육국밥&보쌈 오창호수공원점",
            "sido": "충북",
            "area_sqm": 100000,
            "lat": 36.716838,
            "lng": 127.428953,
            "straight_m": 303,
            "walk_m": 379,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ],
        "caution_single": [
          {
            "name": "오창과학산업단지 혁신지원센터",
            "category": "산업단지",
            "sido": "충북",
            "lat": 36.713581,
            "lng": 127.433064,
            "straight_m": 425,
            "walk_m": 531,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "오창읍 숙박·유흥 밀집구역",
            "count": 24,
            "lat": 36.714794,
            "lng": 127.429435,
            "straight_m": 382,
            "walk_m": 478,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "apt-2026000646": {
      "apt_id": "apt-2026000646",
      "apt_name": "힐스테이트 고덕엘리스트 A35BL",
      "center_lat": 37.04233,
      "center_lng": 127.01776,
      "coord_source": "kakao_kw",
      "sido": "경기",
      "sigungu": "평택시",
      "dong": "고덕동",
      "addr": "경기도 평택시 고덕동 고덕면 일원(평택고덕국제화계획지구  A35BL)",
      "sale_price_84": 57900,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 124,
          "transfers": 2,
          "straight_km": 58.3,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 115,
          "transfers": 2,
          "straight_km": 53.9,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 109,
          "transfers": 2,
          "straight_km": 50.7,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "A",
          "workers": 345000,
          "district": "평택시",
          "note": "평택시 약 34만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 109분 · 부도심 약 115분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "고덕국제신도시아너스아파트",
          "build_year": null,
          "lat": 37.044115,
          "lng": 127.023521,
          "straight_m": 548,
          "walk_m": 685,
          "walk_min": 11,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "고덕국제신도시파라곤에듀포레아파트",
          "build_year": null,
          "lat": 37.042006,
          "lng": 127.025252,
          "straight_m": 666,
          "walk_m": 832,
          "walk_min": 13,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "고덕국제신도시로제비앙&엘가에듀센트럴아파트",
          "build_year": null,
          "lat": 37.037063,
          "lng": 127.020831,
          "straight_m": 646,
          "walk_m": 808,
          "walk_min": 13,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_apt-2026000646",
              "sido": "경기",
              "sigungu": "평택시",
              "tier": "소규모",
              "name": "고덕동 소규모학원가",
              "count": 45,
              "lat": 37.039764,
              "lng": 127.023982,
              "straight_m": 622,
              "walk_m": 778,
              "walk_min": 12,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "해창초등학교",
            "sido": "경기",
            "lat": 37.035708,
            "lng": 127.023657,
            "students_per_class": 24.4,
            "students_per_class_source": "district_avg",
            "straight_m": 903,
            "walk_m": 1129,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "해창중학교",
            "sido": "경기",
            "sigungu": "평택시",
            "lat": 37.036573,
            "lng": 127.022699,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 776,
            "walk_m": 970,
            "walk_min": 15,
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
        "transit_projects": []
      }
    },
    "apt-2026000645": {
      "apt_id": "apt-2026000645",
      "apt_name": "힐스테이트 고덕엘리스트 A34BL",
      "center_lat": 37.04233,
      "center_lng": 127.01776,
      "coord_source": "kakao_kw",
      "sido": "경기",
      "sigungu": "평택시",
      "dong": "고덕동",
      "addr": "경기도 평택시 고덕동 고덕면 일원(평택고덕구제화계획지구 34BL)",
      "sale_price_84": 45400,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 124,
          "transfers": 2,
          "straight_km": 58.3,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 115,
          "transfers": 2,
          "straight_km": 53.9,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 109,
          "transfers": 2,
          "straight_km": 50.7,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "A",
          "workers": 345000,
          "district": "평택시",
          "note": "평택시 약 34만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 109분 · 부도심 약 115분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "고덕국제신도시아너스아파트",
          "build_year": null,
          "lat": 37.044115,
          "lng": 127.023521,
          "straight_m": 548,
          "walk_m": 685,
          "walk_min": 11,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "고덕국제신도시파라곤에듀포레아파트",
          "build_year": null,
          "lat": 37.042006,
          "lng": 127.025252,
          "straight_m": 666,
          "walk_m": 832,
          "walk_min": 13,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "고덕국제신도시로제비앙&엘가에듀센트럴아파트",
          "build_year": null,
          "lat": 37.037063,
          "lng": 127.020831,
          "straight_m": 646,
          "walk_m": 808,
          "walk_min": 13,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_apt-2026000645",
              "sido": "경기",
              "sigungu": "평택시",
              "tier": "소규모",
              "name": "고덕동 소규모학원가",
              "count": 45,
              "lat": 37.039764,
              "lng": 127.023982,
              "straight_m": 622,
              "walk_m": 778,
              "walk_min": 12,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "해창초등학교",
            "sido": "경기",
            "lat": 37.035708,
            "lng": 127.023657,
            "students_per_class": 24.4,
            "students_per_class_source": "district_avg",
            "straight_m": 903,
            "walk_m": 1129,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "해창중학교",
            "sido": "경기",
            "sigungu": "평택시",
            "lat": 37.036573,
            "lng": 127.022699,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 776,
            "walk_m": 970,
            "walk_min": 15,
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
        "transit_projects": []
      }
    },
    "apt-2026000640": {
      "apt_id": "apt-2026000640",
      "apt_name": "힐스테이트 고덕엘리스트 A31BL",
      "center_lat": 37.04233,
      "center_lng": 127.01776,
      "coord_source": "kakao_kw",
      "sido": "경기",
      "sigungu": "평택시",
      "dong": "고덕동",
      "addr": "경기도 평택시 고덕동 고덕면 일원(평택고덕국제화계획지구 A31BL)",
      "sale_price_84": 57100,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 124,
          "transfers": 2,
          "straight_km": 58.3,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 115,
          "transfers": 2,
          "straight_km": 53.9,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 109,
          "transfers": 2,
          "straight_km": 50.7,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "A",
          "workers": 345000,
          "district": "평택시",
          "note": "평택시 약 34만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 109분 · 부도심 약 115분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "고덕국제신도시아너스아파트",
          "build_year": null,
          "lat": 37.044115,
          "lng": 127.023521,
          "straight_m": 548,
          "walk_m": 685,
          "walk_min": 11,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "고덕국제신도시파라곤에듀포레아파트",
          "build_year": null,
          "lat": 37.042006,
          "lng": 127.025252,
          "straight_m": 666,
          "walk_m": 832,
          "walk_min": 13,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "고덕국제신도시로제비앙&엘가에듀센트럴아파트",
          "build_year": null,
          "lat": 37.037063,
          "lng": 127.020831,
          "straight_m": 646,
          "walk_m": 808,
          "walk_min": 13,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_apt-2026000640",
              "sido": "경기",
              "sigungu": "평택시",
              "tier": "소규모",
              "name": "고덕동 소규모학원가",
              "count": 45,
              "lat": 37.039764,
              "lng": 127.023982,
              "straight_m": 622,
              "walk_m": 778,
              "walk_min": 12,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "해창초등학교",
            "sido": "경기",
            "lat": 37.035708,
            "lng": 127.023657,
            "students_per_class": 24.4,
            "students_per_class_source": "district_avg",
            "straight_m": 903,
            "walk_m": 1129,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "해창중학교",
            "sido": "경기",
            "sigungu": "평택시",
            "lat": 37.036573,
            "lng": 127.022699,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 776,
            "walk_m": 970,
            "walk_min": 15,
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
        "transit_projects": []
      }
    },
    "apt-2026000623": {
      "apt_id": "apt-2026000623",
      "apt_name": "대전도안 라온프라이빗",
      "center_lat": 36.31055,
      "center_lng": 127.346,
      "coord_source": "kakao_addr",
      "sido": "대전",
      "sigungu": "서구",
      "dong": "도안동",
      "addr": "대전광역시 서구 도안동 1573 번지 일원",
      "sale_price_84": 70000,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "대전문화산업단지협동조합",
        "drive_min": 15,
        "straight_km": 5.7,
        "lat": 36.36128,
        "lng": 127.336477,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "대전문화산업단지협동조합",
        "drive_min": 15,
        "straight_km": 5.7,
        "lat": 36.36128,
        "lng": 127.336477,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "B",
          "workers": 225000,
          "district": "서구",
          "note": "서구 약 22만명"
        },
        "transit": {
          "grade": "A",
          "note": "대전문화산업단지협동조합 자차 약 15분"
        },
        "school": {
          "grade": "C",
          "note": "1km 중학교 최고 85.4%"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "도안린풀하우스18단지아파트",
          "build_year": null,
          "lat": 36.310077,
          "lng": 127.349143,
          "straight_m": 287,
          "walk_m": 359,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "도안베르디움아파트",
          "build_year": null,
          "lat": 36.3133,
          "lng": 127.347946,
          "straight_m": 352,
          "walk_m": 440,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "도안리슈빌아파트",
          "build_year": null,
          "lat": 36.315545,
          "lng": 127.347007,
          "straight_m": 563,
          "walk_m": 704,
          "walk_min": 11,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000623",
              "sido": "대전",
              "sigungu": "서구",
              "tier": "대형",
              "name": "도안동 대형학원가",
              "count": 105,
              "lat": 36.309927,
              "lng": 127.346957,
              "straight_m": 110,
              "walk_m": 138,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "대전도솔초등학교",
            "sido": "대전",
            "lat": 36.311259,
            "lng": 127.347318,
            "students_per_class": 22.5,
            "students_per_class_source": "district_avg",
            "straight_m": 142,
            "walk_m": 178,
            "walk_min": 3,
            "walk_source": "estimated"
          },
          {
            "name": "대전관저초등학교",
            "sido": "대전",
            "lat": 36.306555,
            "lng": 127.339764,
            "students_per_class": 22.5,
            "students_per_class_source": "district_avg",
            "straight_m": 714,
            "walk_m": 892,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "대전원앙초등학교",
            "sido": "대전",
            "lat": 36.311276,
            "lng": 127.337163,
            "students_per_class": 22.5,
            "students_per_class_source": "district_avg",
            "straight_m": 796,
            "walk_m": 995,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "대전관저중학교",
            "sido": "대전",
            "sigungu": "서구",
            "lat": 36.305519,
            "lng": 127.339886,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 783,
            "walk_m": 979,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "대전도안중학교",
            "sido": "대전",
            "sigungu": "서구",
            "lat": 36.317964,
            "lng": 127.345666,
            "achievement_avg": 85.4,
            "grads": 265,
            "sci_cnt": 1,
            "foreign_cnt": 6,
            "jasago_cnt": 4,
            "special_total": 11,
            "straight_m": 825,
            "walk_m": 1031,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "건양대학교병원",
            "grade": "상급종합",
            "sido": "대전",
            "lat": 36.306711,
            "lng": 127.34263,
            "straight_m": 523,
            "walk_m": 654,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "대전축산농협하나로마트 도안점",
            "brand": "하나로마트",
            "sido": "대전",
            "lat": 36.312831,
            "lng": 127.350554,
            "straight_m": 480,
            "walk_m": 600,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "디아르떼휴이엠 대전도안호수공원점",
            "sido": "대전",
            "area_sqm": 100000,
            "lat": 36.312911,
            "lng": 127.350845,
            "straight_m": 507,
            "walk_m": 634,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "CU 대전호수공원점",
            "sido": "대전",
            "area_sqm": 100000,
            "lat": 36.314016,
            "lng": 127.350969,
            "straight_m": 589,
            "walk_m": 736,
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
            "line": "대전도시철도 2호선(트램)",
            "station": "도안·가수원 정거장(착공)",
            "sido": "대전",
            "status": "공사중",
            "target_open": "2028년 목표",
            "note": "대전 순환 수소트램",
            "lat": 36.3105,
            "lng": 127.3512,
            "straight_km": 0.47
          },
          {
            "line": "대전도시철도 2호선(트램)",
            "station": "도안·가수원 정거장",
            "sido": "대전",
            "status": "공사중",
            "target_open": "2028년 목표",
            "note": "대전 순환 수소트램",
            "lat": 36.3105,
            "lng": 127.3512,
            "straight_km": 0.47
          }
        ]
      }
    },
    "apt-2026000634": {
      "apt_id": "apt-2026000634",
      "apt_name": "영등 해모로 에클라임",
      "center_lat": 35.95047,
      "center_lng": 126.96716,
      "coord_source": "kakao_addr",
      "sido": "전북",
      "sigungu": "익산시",
      "dong": "영등동",
      "addr": "전북특별자치도 익산시 영등동 530-1번지",
      "sale_price_84": 50700,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "익산귀금속보석 공업단지",
        "drive_min": 4,
        "straight_km": 0.7,
        "lat": 35.947893,
        "lng": 126.97406,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "익산귀금속보석 공업단지",
        "drive_min": 4,
        "straight_km": 0.7,
        "lat": 35.947893,
        "lng": 126.97406,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 125000,
          "district": "익산시",
          "note": "익산시 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "익산귀금속보석 공업단지 자차 약 4분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "영등유원소라아파트",
          "build_year": null,
          "lat": 35.950292,
          "lng": 126.968708,
          "straight_m": 141,
          "walk_m": 176,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "익산소라지구B1블록아파트 (예정)",
          "build_year": null,
          "lat": 35.952125,
          "lng": 126.967413,
          "straight_m": 185,
          "walk_m": 231,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "영등주공2단지아파트",
          "build_year": null,
          "lat": 35.949723,
          "lng": 126.970104,
          "straight_m": 278,
          "walk_m": 348,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000634",
              "sido": "전북",
              "sigungu": "익산시",
              "tier": "대형",
              "name": "영등동 대형학원가",
              "count": 163,
              "lat": 35.952275,
              "lng": 126.969861,
              "straight_m": 315,
              "walk_m": 394,
              "walk_min": 6,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "이리동북초등학교",
            "sido": "전북",
            "lat": 35.949755,
            "lng": 126.968761,
            "students_per_class": 18.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 165,
            "walk_m": 206,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "이리영등초등학교",
            "sido": "전북",
            "lat": 35.953249,
            "lng": 126.972258,
            "students_per_class": 18.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 553,
            "walk_m": 691,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "이리북초등학교",
            "sido": "전북",
            "lat": 35.952608,
            "lng": 126.960837,
            "students_per_class": 18.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 617,
            "walk_m": 771,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "이리남성여자중학교",
            "sido": "전북",
            "sigungu": "익산시",
            "lat": 35.95509,
            "lng": 126.966449,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 518,
            "walk_m": 648,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "남성중학교",
            "sido": "전북",
            "sigungu": "익산시",
            "lat": 35.956449,
            "lng": 126.965974,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 673,
            "walk_m": 841,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "제이마트",
            "brand": "이마트",
            "sido": "전북",
            "lat": 35.946665,
            "lng": 126.967067,
            "straight_m": 423,
            "walk_m": 529,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "익산원예농협 하나로마트 로컬푸드직매장",
            "brand": "하나로마트",
            "sido": "전북",
            "lat": 35.954262,
            "lng": 126.973397,
            "straight_m": 702,
            "walk_m": 878,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "소라근린공원",
            "sido": "전북",
            "area_sqm": 100000,
            "lat": 35.956565,
            "lng": 126.964264,
            "straight_m": 726,
            "walk_m": 908,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "영등근린공원",
            "sido": "전북",
            "area_sqm": 100000,
            "lat": 35.956454,
            "lng": 126.974203,
            "straight_m": 919,
            "walk_m": 1149,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "caution_single": [
          {
            "name": "익산귀금속보석 공업단지",
            "category": "산업단지",
            "sido": "전북",
            "lat": 35.947893,
            "lng": 126.97406,
            "straight_m": 684,
            "walk_m": 855,
            "walk_min": 13,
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
    "apt-2026000644": {
      "apt_id": "apt-2026000644",
      "apt_name": "시흥거모지구 A-10블록 공공분양주택(본청약)",
      "center_lat": 37.3567,
      "center_lng": 126.77417,
      "coord_source": "kakao_dong",
      "sido": "경기",
      "sigungu": "시흥시",
      "dong": "거모동",
      "addr": "경기도 시흥시 거모동, 군자동 일원 시흥거모 공공주택지구내 A-10블록",
      "sale_price_84": 40500,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 67,
          "transfers": 1,
          "straight_km": 29.3,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 54,
          "transfers": 1,
          "straight_km": 22.6,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 63,
          "transfers": 1,
          "straight_km": 27.3,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "B",
          "workers": 265000,
          "district": "시흥시",
          "note": "시흥시 약 26만명"
        },
        "transit": {
          "grade": "C",
          "note": "강남 약 63분 · 부도심 약 54분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "동보아파트",
          "build_year": null,
          "lat": 37.357883,
          "lng": 126.773819,
          "straight_m": 135,
          "walk_m": 169,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "시흥거모A4아파트 (예정)",
          "build_year": null,
          "lat": 37.350259,
          "lng": 126.7741,
          "straight_m": 716,
          "walk_m": 895,
          "walk_min": 14,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "시흥거모B1호반써밋아파트 (2028년11월예정)",
          "build_year": null,
          "lat": 37.35007,
          "lng": 126.777096,
          "straight_m": 781,
          "walk_m": 976,
          "walk_min": 15,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "apt-2026000635": {
      "apt_id": "apt-2026000635",
      "apt_name": "시흥 은계 에피트(조합원 취소분)(2회차)",
      "center_lat": 37.43079,
      "center_lng": 126.79518,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "시흥시",
      "dong": "은행동",
      "addr": "경기도 시흥시 은행동 289-31번지 일원",
      "sale_price_84": 31000,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 53,
          "transfers": 1,
          "straight_km": 22.0,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 40,
          "transfers": 1,
          "straight_km": 15.2,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 53,
          "transfers": 1,
          "straight_km": 21.8,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "B",
          "workers": 265000,
          "district": "시흥시",
          "note": "시흥시 약 26만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 53분 · 부도심 약 40분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "연희아파트",
          "build_year": null,
          "lat": 37.431641,
          "lng": 126.795643,
          "straight_m": 103,
          "walk_m": 129,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "은행마을녹원아파트",
          "build_year": null,
          "lat": 37.430662,
          "lng": 126.796301,
          "straight_m": 100,
          "walk_m": 125,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "삼성홈타운아파트",
          "build_year": null,
          "lat": 37.431173,
          "lng": 126.79399,
          "straight_m": 113,
          "walk_m": 141,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000635",
              "sido": "경기",
              "sigungu": "시흥시",
              "tier": "대형",
              "name": "은행동 대형학원가",
              "count": 128,
              "lat": 37.43219,
              "lng": 126.794125,
              "straight_m": 181,
              "walk_m": 226,
              "walk_min": 4,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "검바위초등학교",
            "sido": "경기",
            "lat": 37.432747,
            "lng": 126.798444,
            "students_per_class": 24.0,
            "students_per_class_source": "district_avg",
            "straight_m": 361,
            "walk_m": 451,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "시흥신일초등학교",
            "sido": "경기",
            "lat": 37.433075,
            "lng": 126.79145,
            "students_per_class": 24.0,
            "students_per_class_source": "district_avg",
            "straight_m": 416,
            "walk_m": 520,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "은빛초등학교",
            "sido": "경기",
            "lat": 37.434281,
            "lng": 126.805182,
            "students_per_class": 24.0,
            "students_per_class_source": "district_avg",
            "straight_m": 965,
            "walk_m": 1206,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "소래중학교",
            "sido": "경기",
            "sigungu": "시흥시",
            "lat": 37.437321,
            "lng": 126.796586,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 737,
            "walk_m": 921,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "북시흥농협 하나로마트",
            "brand": "하나로마트",
            "sido": "경기",
            "lat": 37.438492,
            "lng": 126.791448,
            "straight_m": 918,
            "walk_m": 1148,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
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
            "line": "제2경인선·신구로선",
            "station": "은계역(추진)",
            "sido": "경기",
            "status": "예타·추진중",
            "target_open": "2030년대 목표",
            "note": "구로·목동 방향 서울 직결 추진",
            "lat": 37.446,
            "lng": 126.8045,
            "straight_km": 1.88
          }
        ]
      }
    },
    "apt-2026000629": {
      "apt_id": "apt-2026000629",
      "apt_name": "힐스테이트 울산역리버포레",
      "center_lat": 35.54933,
      "center_lng": 129.14377,
      "coord_source": "kakao_addr",
      "sido": "울산",
      "sigungu": "울주군",
      "dong": "삼남읍",
      "addr": "울산광역시 울주군 삼남읍 신화리 1625번지 일원",
      "sale_price_84": 71400,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "반천산단1번교차로",
        "drive_min": 5,
        "straight_km": 1.1,
        "lat": 35.556461,
        "lng": 129.151825,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "반천산단1번교차로",
        "drive_min": 5,
        "straight_km": 1.1,
        "lat": 35.556461,
        "lng": 129.151825,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 128000,
          "district": "울주군",
          "note": "울주군 약 13만명"
        },
        "transit": {
          "grade": "A",
          "note": "반천산단1번교차로 자차 약 5분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "KTX울산역금아드림팰리스R아파트",
          "build_year": null,
          "lat": 35.546036,
          "lng": 129.140476,
          "straight_m": 472,
          "walk_m": 590,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "울산역폴리시아아이유쉘아파트 (2029년01월예정)",
          "build_year": null,
          "lat": 35.553806,
          "lng": 129.139277,
          "straight_m": 643,
          "walk_m": 804,
          "walk_min": 12,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "KTX울산역복합특화단지A3블록아파트 (예정)",
          "build_year": null,
          "lat": 35.549497,
          "lng": 129.131826,
          "straight_m": 1081,
          "walk_m": 1351,
          "walk_min": 21,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "삼남읍 숙박·유흥 밀집구역",
            "count": 5,
            "lat": 35.547579,
            "lng": 129.140203,
            "straight_m": 377,
            "walk_m": 471,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ]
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
            "straight_km": 0.53
          }
        ]
      }
    },
    "apt-2026000624": {
      "apt_id": "apt-2026000624",
      "apt_name": "e편한세상 센텀 리버루체",
      "center_lat": 35.21054,
      "center_lng": 129.11892,
      "coord_source": "kakao_addr",
      "sido": "부산",
      "sigungu": "해운대구",
      "dong": "반여동",
      "addr": "부산광역시 해운대구 반여동 668-1번지 일원",
      "sale_price_84": 85800,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "부산석대2도시첨단산업단지",
        "drive_min": 6,
        "straight_km": 1.3,
        "lat": 35.222063,
        "lng": 129.119167,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "부산석대2도시첨단산업단지",
        "drive_min": 6,
        "straight_km": 1.3,
        "lat": 35.222063,
        "lng": 129.119167,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 185000,
          "district": "해운대구",
          "note": "해운대구 약 18만명"
        },
        "transit": {
          "grade": "A",
          "note": "부산석대2도시첨단산업단지 자차 약 6분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "센텀SD아파트",
          "build_year": null,
          "lat": 35.210868,
          "lng": 129.119504,
          "straight_m": 64,
          "walk_m": 80,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "트리븐센텀2단지아파트 (2031년02월예정)",
          "build_year": null,
          "lat": 35.211282,
          "lng": 129.116621,
          "straight_m": 225,
          "walk_m": 281,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "반여",
          "build_year": null,
          "lat": 35.209246,
          "lng": 129.119523,
          "straight_m": 154,
          "walk_m": 192,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "금사역",
            "sido": "부산",
            "lines": [
              "부산4호선"
            ],
            "is_transfer": false,
            "lat": 35.215786,
            "lng": 129.115121,
            "straight_m": 678,
            "walk_m": 848,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "반여농산물시장역",
            "sido": "부산",
            "lines": [
              "부산4호선"
            ],
            "is_transfer": false,
            "lat": 35.21775,
            "lng": 129.123996,
            "straight_m": 925,
            "walk_m": 1156,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_apt-2026000624",
              "sido": "부산",
              "sigungu": "해운대구",
              "tier": "소규모",
              "name": "반여동 소규모학원가",
              "count": 68,
              "lat": 35.205705,
              "lng": 129.119801,
              "straight_m": 544,
              "walk_m": 680,
              "walk_min": 11,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "삼어초등학교",
            "sido": "부산",
            "lat": 35.208639,
            "lng": 129.115852,
            "students_per_class": 23.8,
            "students_per_class_source": "district_avg",
            "straight_m": 350,
            "walk_m": 438,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "반석초등학교",
            "sido": "부산",
            "lat": 35.211385,
            "lng": 129.124985,
            "students_per_class": 23.8,
            "students_per_class_source": "district_avg",
            "straight_m": 559,
            "walk_m": 699,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "반안초등학교",
            "sido": "부산",
            "lat": 35.203024,
            "lng": 129.113143,
            "students_per_class": 23.8,
            "students_per_class_source": "district_avg",
            "straight_m": 987,
            "walk_m": 1234,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "인지중학교",
            "sido": "부산",
            "sigungu": "해운대구",
            "lat": 35.203883,
            "lng": 129.125462,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 949,
            "walk_m": 1186,
            "walk_min": 18,
            "walk_source": "estimated"
          },
          {
            "name": "혜화여자중학교",
            "sido": "부산",
            "sigungu": "해운대구",
            "lat": 35.204631,
            "lng": 129.110729,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 993,
            "walk_m": 1241,
            "walk_min": 19,
            "walk_source": "estimated"
          },
          {
            "name": "반안중학교",
            "sido": "부산",
            "sigungu": "해운대구",
            "lat": 35.203337,
            "lng": 129.112387,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 997,
            "walk_m": 1246,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "근린공원 운동장6",
            "sido": "부산",
            "area_sqm": 100000,
            "lat": 35.216804,
            "lng": 129.111949,
            "straight_m": 941,
            "walk_m": 1176,
            "walk_min": 18,
            "walk_source": "estimated"
          },
          {
            "name": "근린공원 어린이놀이터",
            "sido": "부산",
            "area_sqm": 100000,
            "lat": 35.216653,
            "lng": 129.111695,
            "straight_m": 945,
            "walk_m": 1181,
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
            "line": "센텀2지구 도시첨단산단",
            "station": "반여·반송권역(착공)",
            "sido": "부산",
            "status": "공사중",
            "target_open": "단계별 조성",
            "note": "해운대 첨단 일자리 배후지",
            "lat": 35.2145,
            "lng": 129.1365,
            "straight_km": 1.66
          }
        ]
      }
    },
    "apt-2026000610": {
      "apt_id": "apt-2026000610",
      "apt_name": "남한산성입구역 한신더휴 아르크엘",
      "center_lat": 37.45024,
      "center_lng": 127.16055,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "성남시 중원구",
      "dong": "금광동",
      "addr": "경기도 성남시 중원구 금광동 4071번지 일원",
      "sale_price_84": 138400,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 50,
          "transfers": 1,
          "straight_km": 20.7,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 53,
          "transfers": 1,
          "straight_km": 22.3,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 35,
          "transfers": 1,
          "straight_km": 12.9,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 128000,
          "district": "중원구",
          "note": "중원구 약 13만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 35분 · 부도심 약 50분"
        },
        "school": {
          "grade": "D",
          "note": "1km 중학교 1곳 (85%↑ 0곳)"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "금광아파트",
          "build_year": null,
          "lat": 37.449946,
          "lng": 127.160015,
          "straight_m": 57,
          "walk_m": 71,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "삼익금광아파트",
          "build_year": null,
          "lat": 37.449421,
          "lng": 127.161523,
          "straight_m": 125,
          "walk_m": 156,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "금광동4022번지가로주택정비아파트 (예정)",
          "build_year": null,
          "lat": 37.451045,
          "lng": 127.161385,
          "straight_m": 116,
          "walk_m": 145,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
            "lat": 37.451669,
            "lng": 127.159883,
            "straight_m": 169,
            "walk_m": 211,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "단대오거리역",
            "sido": "경기",
            "lines": [
              "8호선"
            ],
            "is_transfer": false,
            "lat": 37.445022,
            "lng": 127.15677,
            "straight_m": 669,
            "walk_m": 836,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000610",
              "sido": "경기",
              "sigungu": "성남시 중원구",
              "tier": "대형",
              "name": "금광동 대형학원가",
              "count": 178,
              "lat": 37.450045,
              "lng": 127.159504,
              "straight_m": 95,
              "walk_m": 119,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "성남동초등학교",
            "sido": "경기",
            "lat": 37.449251,
            "lng": 127.162192,
            "students_per_class": 23.5,
            "students_per_class_source": "district_avg",
            "straight_m": 182,
            "walk_m": 228,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "중부초등학교",
            "sido": "경기",
            "lat": 37.451637,
            "lng": 127.164855,
            "students_per_class": 23.5,
            "students_per_class_source": "district_avg",
            "straight_m": 411,
            "walk_m": 514,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "단대초등학교",
            "sido": "경기",
            "lat": 37.453618,
            "lng": 127.157771,
            "students_per_class": 23.5,
            "students_per_class_source": "district_avg",
            "straight_m": 449,
            "walk_m": 561,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "상원초등학교",
            "sido": "경기",
            "lat": 37.453838,
            "lng": 127.163061,
            "students_per_class": 23.5,
            "students_per_class_source": "district_avg",
            "straight_m": 457,
            "walk_m": 571,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "성남동중학교",
            "sido": "경기",
            "sigungu": "성남시 중원구",
            "lat": 37.448689,
            "lng": 127.164324,
            "achievement_avg": 74.5,
            "grads": 198,
            "sci_cnt": 0,
            "foreign_cnt": 4,
            "jasago_cnt": 2,
            "special_total": 6,
            "straight_m": 375,
            "walk_m": 469,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "성남서중학교",
            "sido": "경기",
            "sigungu": "성남시 중원구",
            "lat": 37.449193,
            "lng": 127.154475,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 549,
            "walk_m": 686,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "상원여자중학교",
            "sido": "경기",
            "sigungu": "성남시 중원구",
            "lat": 37.457027,
            "lng": 127.158077,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 786,
            "walk_m": 982,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "성남중앙병원",
            "grade": "종합병원",
            "sido": "경기",
            "lat": 37.452783,
            "lng": 127.162091,
            "straight_m": 314,
            "walk_m": 392,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "성남제1공단 근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.44623,
            "lng": 127.15424,
            "straight_m": 714,
            "walk_m": 892,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "제1공단 근린공원 주차장",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.44591,
            "lng": 127.153786,
            "straight_m": 767,
            "walk_m": 959,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "caution_single": [
          {
            "name": "제1산업단지",
            "category": "산업단지",
            "sido": "경기",
            "lat": 37.445456,
            "lng": 127.153577,
            "straight_m": 814,
            "walk_m": 1018,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "금광동 숙박·유흥 밀집구역",
            "count": 6,
            "lat": 37.453229,
            "lng": 127.16028,
            "straight_m": 333,
            "walk_m": 416,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ]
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
            "straight_km": 1.22
          }
        ]
      }
    },
    "apt-2026000609": {
      "apt_id": "apt-2026000609",
      "apt_name": "대신 해모로 클래시움",
      "center_lat": 35.11419,
      "center_lng": 129.01138,
      "coord_source": "kakao_addr",
      "sido": "부산",
      "sigungu": "서구",
      "dong": "",
      "addr": "부산광역시 서구 서대신동3가 662번지 일원",
      "sale_price_84": 76200,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "부산경제진흥원 산단관리 사상지소",
        "drive_min": 13,
        "straight_km": 4.8,
        "lat": 35.145165,
        "lng": 128.97396,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "부산경제진흥원 산단관리 사상지소",
        "drive_min": 13,
        "straight_km": 4.8,
        "lat": 35.145165,
        "lng": 128.97396,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "D",
          "workers": 58000,
          "district": "서구",
          "note": "서구 약 6만명"
        },
        "transit": {
          "grade": "A",
          "note": "부산경제진흥원 산단관리 사상지소 자차 약 13분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "대신롯데캐슬아파트",
          "build_year": null,
          "lat": 35.115547,
          "lng": 129.009758,
          "straight_m": 211,
          "walk_m": 264,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "구덕자유아파트",
          "build_year": null,
          "lat": 35.113576,
          "lng": 129.012538,
          "straight_m": 126,
          "walk_m": 158,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "서대신협성르네상스타운아파트",
          "build_year": null,
          "lat": 35.113042,
          "lng": 129.010003,
          "straight_m": 179,
          "walk_m": 224,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
            "lat": 35.110912,
            "lng": 129.012133,
            "straight_m": 371,
            "walk_m": 464,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "동대신역",
            "sido": "부산",
            "lines": [
              "부산1호선"
            ],
            "is_transfer": false,
            "lat": 35.110321,
            "lng": 129.017733,
            "straight_m": 720,
            "walk_m": 900,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000609",
              "sido": "부산",
              "sigungu": "서구",
              "tier": "대형",
              "name": "서구 대형학원가",
              "count": 129,
              "lat": 35.1137,
              "lng": 129.012093,
              "straight_m": 85,
              "walk_m": 106,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "대신초등학교",
            "sido": "부산",
            "lat": 35.115706,
            "lng": 129.011875,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 174,
            "walk_m": 218,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "동신초등학교",
            "sido": "부산",
            "lat": 35.11413,
            "lng": 129.017632,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 569,
            "walk_m": 711,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "구덕초등학교",
            "sido": "부산",
            "lat": 35.12045,
            "lng": 129.012545,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 704,
            "walk_m": 880,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "부산중앙여자중학교",
            "sido": "부산",
            "sigungu": "서구",
            "lat": 35.11661,
            "lng": 129.011082,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 271,
            "walk_m": 339,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "부산대신중학교",
            "sido": "부산",
            "sigungu": "서구",
            "lat": 35.118298,
            "lng": 129.013414,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 493,
            "walk_m": 616,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "부산여자중학교",
            "sido": "부산",
            "sigungu": "서구",
            "lat": 35.120416,
            "lng": 129.01462,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 752,
            "walk_m": 940,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "삼육부산병원",
            "grade": "종합병원",
            "sido": "부산",
            "lat": 35.112814,
            "lng": 129.011098,
            "straight_m": 155,
            "walk_m": 194,
            "walk_min": 3,
            "walk_source": "estimated"
          },
          {
            "name": "동아대학교병원",
            "grade": "상급종합",
            "sido": "부산",
            "lat": 35.120087,
            "lng": 129.017595,
            "straight_m": 866,
            "walk_m": 1082,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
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
            "line": "부산도시철도 송도선(트램)",
            "station": "자갈치~서대신 연계(추진)",
            "sido": "부산",
            "status": "계획추진",
            "target_open": "2030년대 목표",
            "note": "서부산 원도심 순환 노선",
            "lat": 35.0975,
            "lng": 129.0268,
            "straight_km": 2.33
          }
        ]
      }
    },
    "apt-2026000606": {
      "apt_id": "apt-2026000606",
      "apt_name": "양정엘리온",
      "center_lat": 35.17464,
      "center_lng": 129.06904,
      "coord_source": "kakao_addr",
      "sido": "부산",
      "sigungu": "부산진구",
      "dong": "양정동",
      "addr": "부산광역시 부산진구 양정동 320-1번지 일원(양정1가로구역가로주택정비사업)",
      "sale_price_84": 50100,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "부산강서산업단지",
        "drive_min": 9,
        "straight_km": 2.8,
        "lat": 35.199571,
        "lng": 129.069969,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "부산강서산업단지",
        "drive_min": 9,
        "straight_km": 2.8,
        "lat": 35.199571,
        "lng": 129.069969,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 182000,
          "district": "부산진구",
          "note": "부산진구 약 18만명"
        },
        "transit": {
          "grade": "A",
          "note": "부산강서산업단지 자차 약 9분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "수목하우스아파트",
          "build_year": null,
          "lat": 35.175014,
          "lng": 129.068755,
          "straight_m": 49,
          "walk_m": 61,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "청보빌아파트",
          "build_year": null,
          "lat": 35.174631,
          "lng": 129.069577,
          "straight_m": 49,
          "walk_m": 61,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "피렌체아파트",
          "build_year": null,
          "lat": 35.17484,
          "lng": 129.069754,
          "straight_m": 69,
          "walk_m": 86,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
            "lat": 35.172795,
            "lng": 129.071094,
            "straight_m": 277,
            "walk_m": 346,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "거제해맞이역",
            "sido": "부산",
            "lines": [
              "동해선"
            ],
            "is_transfer": false,
            "lat": 35.181207,
            "lng": 129.069007,
            "straight_m": 730,
            "walk_m": 912,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "시청역",
            "sido": "부산",
            "lines": [
              "부산1호선"
            ],
            "is_transfer": false,
            "lat": 35.179679,
            "lng": 129.076559,
            "straight_m": 884,
            "walk_m": 1105,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000606",
              "sido": "부산",
              "sigungu": "부산진구",
              "tier": "대형",
              "name": "양정동 대형학원가",
              "count": 157,
              "lat": 35.173971,
              "lng": 129.069598,
              "straight_m": 90,
              "walk_m": 112,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "양정초등학교",
            "sido": "부산",
            "lat": 35.175148,
            "lng": 129.071338,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 216,
            "walk_m": 270,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "거제초등학교",
            "sido": "부산",
            "lat": 35.178039,
            "lng": 129.066876,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 426,
            "walk_m": 532,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "양성초등학교",
            "sido": "부산",
            "lat": 35.170239,
            "lng": 129.066213,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 553,
            "walk_m": 691,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "거성중학교",
            "sido": "부산",
            "sigungu": "부산진구",
            "lat": 35.183172,
            "lng": 129.067103,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 965,
            "walk_m": 1206,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "동의병원",
            "grade": "종합병원",
            "sido": "부산",
            "lat": 35.1699,
            "lng": 129.076749,
            "straight_m": 877,
            "walk_m": 1096,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "근린공원",
            "sido": "부산",
            "area_sqm": 100000,
            "lat": 35.179826,
            "lng": 129.073086,
            "straight_m": 684,
            "walk_m": 855,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "양정동 숙박·유흥 밀집구역",
            "count": 20,
            "lat": 35.17199,
            "lng": 129.070079,
            "straight_m": 309,
            "walk_m": 386,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ]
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
            "straight_km": 1.39
          }
        ]
      }
    },
    "apt-2026000621": {
      "apt_id": "apt-2026000621",
      "apt_name": "의정부법조타운지구 S1블록 공공분양주택",
      "center_lat": 37.72714,
      "center_lng": 127.09868,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "의정부시",
      "dong": "고산동",
      "addr": "경기도 의정부시 고산동 698번지 일원 의정부법조타운 공공주택지구 내 S1블록",
      "sale_price_84": 61600,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 51,
          "transfers": 1,
          "straight_km": 20.9,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 64,
          "transfers": 1,
          "straight_km": 27.5,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 61,
          "transfers": 1,
          "straight_km": 26.2,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 145000,
          "district": "의정부시",
          "note": "의정부시 약 14만명"
        },
        "transit": {
          "grade": "C",
          "note": "강남 약 61분 · 부도심 약 51분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "의정부법조타운S1블록아파트 (2030년08월예정)",
          "build_year": null,
          "lat": 37.727222,
          "lng": 127.098575,
          "straight_m": 13,
          "walk_m": 16,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "의정부법조타운S2아파트 (예정)",
          "build_year": null,
          "lat": 37.725101,
          "lng": 127.098906,
          "straight_m": 228,
          "walk_m": 285,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "고산수자인디에스티지아트포레아파트",
          "build_year": null,
          "lat": 37.726434,
          "lng": 127.104228,
          "straight_m": 494,
          "walk_m": 618,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_apt-2026000621",
              "sido": "경기",
              "sigungu": "의정부시",
              "tier": "소규모",
              "name": "고산동 소규모학원가",
              "count": 44,
              "lat": 37.72634,
              "lng": 127.105812,
              "straight_m": 633,
              "walk_m": 791,
              "walk_min": 12,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "고산초등학교",
            "sido": "경기",
            "lat": 37.726313,
            "lng": 127.107018,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 739,
            "walk_m": 924,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "middle": [],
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
        "transit_projects": []
      }
    },
    "apt-2026000447": {
      "apt_id": "apt-2026000447",
      "apt_name": "더루나스535",
      "center_lat": 35.21247,
      "center_lng": 126.8759,
      "coord_source": "kakao_addr",
      "sido": "광주",
      "sigungu": "북구",
      "dong": "용두동",
      "addr": "전남광주통합특별시 북구 용두동 296-1 번지 일원",
      "sale_price_84": 72300,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "본촌산단어린이공원",
        "drive_min": 4,
        "straight_km": 0.7,
        "lat": 35.205879,
        "lng": 126.874481,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "본촌산단어린이공원",
        "drive_min": 4,
        "straight_km": 0.7,
        "lat": 35.205879,
        "lng": 126.874481,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 172000,
          "district": "북구",
          "note": "북구 약 17만명"
        },
        "transit": {
          "grade": "A",
          "note": "본촌산단어린이공원 자차 약 4분"
        },
        "school": {
          "grade": "D",
          "note": "1km 중학교 최고 81.0%"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "동남2차아파트",
          "build_year": null,
          "lat": 35.212591,
          "lng": 126.876843,
          "straight_m": 87,
          "walk_m": 109,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "양산남양휴튼아파트 (예정)",
          "build_year": null,
          "lat": 35.211456,
          "lng": 126.87488,
          "straight_m": 146,
          "walk_m": 182,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "우미아파트",
          "build_year": null,
          "lat": 35.211571,
          "lng": 126.877732,
          "straight_m": 194,
          "walk_m": 242,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000447",
              "sido": "광주",
              "sigungu": "북구",
              "tier": "대형",
              "name": "용두동 대형학원가",
              "count": 139,
              "lat": 35.213301,
              "lng": 126.875077,
              "straight_m": 119,
              "walk_m": 149,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "용두초등학교",
            "sido": "광주",
            "lat": 35.215061,
            "lng": 126.870696,
            "students_per_class": 21.1,
            "students_per_class_source": "sido_avg",
            "straight_m": 554,
            "walk_m": 692,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "본촌초등학교",
            "sido": "광주",
            "lat": 35.215007,
            "lng": 126.881387,
            "students_per_class": 21.1,
            "students_per_class_source": "sido_avg",
            "straight_m": 573,
            "walk_m": 716,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "광주양지초등학교",
            "sido": "광주",
            "lat": 35.20855,
            "lng": 126.881001,
            "students_per_class": 21.1,
            "students_per_class_source": "sido_avg",
            "straight_m": 636,
            "walk_m": 795,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "광주양산초등학교",
            "sido": "광주",
            "lat": 35.207462,
            "lng": 126.871395,
            "students_per_class": 21.1,
            "students_per_class_source": "sido_avg",
            "straight_m": 691,
            "walk_m": 864,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "용두중학교",
            "sido": "광주",
            "sigungu": "북구",
            "lat": 35.215805,
            "lng": 126.875121,
            "achievement_avg": 81.0,
            "grads": 215,
            "sci_cnt": 1,
            "foreign_cnt": 3,
            "jasago_cnt": 2,
            "special_total": 6,
            "straight_m": 378,
            "walk_m": 472,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "지산중학교",
            "sido": "광주",
            "sigungu": "북구",
            "lat": 35.217245,
            "lng": 126.881555,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 739,
            "walk_m": 924,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "광주희망병원",
            "grade": "종합병원",
            "sido": "광주",
            "lat": 35.213422,
            "lng": 126.874716,
            "straight_m": 151,
            "walk_m": 189,
            "walk_min": 3,
            "walk_source": "estimated"
          }
        ],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "창평시장국밥 양산호수공원점",
            "sido": "광주",
            "area_sqm": 100000,
            "lat": 35.204965,
            "lng": 126.873332,
            "straight_m": 867,
            "walk_m": 1084,
            "walk_min": 17,
            "walk_source": "estimated"
          },
          {
            "name": "더벤티 광주양산호수공원점",
            "sido": "광주",
            "area_sqm": 100000,
            "lat": 35.204468,
            "lng": 126.873871,
            "straight_m": 909,
            "walk_m": 1136,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "caution_single": [
          {
            "name": "본촌산단어린이공원",
            "category": "산업단지",
            "sido": "광주",
            "lat": 35.205879,
            "lng": 126.874481,
            "straight_m": 744,
            "walk_m": 930,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "용두동 숙박·유흥 밀집구역",
            "count": 9,
            "lat": 35.212188,
            "lng": 126.875184,
            "straight_m": 72,
            "walk_m": 90,
            "walk_min": 2,
            "walk_source": "estimated"
          }
        ]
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
            "straight_km": 0.69
          },
          {
            "line": "광주도시철도 2호선",
            "station": "첨단2·양산역",
            "sido": "광주",
            "status": "공사중",
            "target_open": "2029년 목표",
            "note": "광주 순환선 2단계",
            "lat": 35.2138,
            "lng": 126.8685,
            "straight_km": 0.69
          }
        ]
      }
    },
    "apt-2026000617": {
      "apt_id": "apt-2026000617",
      "apt_name": "의정부법조타운지구 S3블록 공공분양주택",
      "center_lat": 37.72459,
      "center_lng": 127.10204,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "의정부시",
      "dong": "고산동",
      "addr": "경기도 의정부시 고산동 536번지 일원 의정부법조타운 공공주택지구 내 S3블록",
      "sale_price_84": 59400,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 51,
          "transfers": 1,
          "straight_km": 20.8,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 64,
          "transfers": 1,
          "straight_km": 27.5,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 61,
          "transfers": 1,
          "straight_km": 26.0,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 145000,
          "district": "의정부시",
          "note": "의정부시 약 14만명"
        },
        "transit": {
          "grade": "C",
          "note": "강남 약 61분 · 부도심 약 51분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "의정부법조타운S3아파트 (2030년01월예정)",
          "build_year": null,
          "lat": 37.724616,
          "lng": 127.101985,
          "straight_m": 6,
          "walk_m": 8,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "고산수자인디에스티지아트포레아파트",
          "build_year": null,
          "lat": 37.726434,
          "lng": 127.104228,
          "straight_m": 281,
          "walk_m": 351,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "의정부고산복합M2블록아파트 (예정)",
          "build_year": null,
          "lat": 37.723422,
          "lng": 127.100493,
          "straight_m": 188,
          "walk_m": 235,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_apt-2026000617",
              "sido": "경기",
              "sigungu": "의정부시",
              "tier": "소규모",
              "name": "고산동 소규모학원가",
              "count": 72,
              "lat": 37.726078,
              "lng": 127.105962,
              "straight_m": 383,
              "walk_m": 479,
              "walk_min": 8,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "고산초등학교",
            "sido": "경기",
            "lat": 37.726313,
            "lng": 127.107018,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 478,
            "walk_m": 598,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "middle": [],
        "hospitals": [],
        "marts": [
          {
            "name": "트레이더스 홀세일클럽 의정부점",
            "brand": "트레이더스",
            "sido": "경기",
            "lat": 37.719427,
            "lng": 127.104738,
            "straight_m": 621,
            "walk_m": 776,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "노브랜드 의정부트레이더스점",
            "brand": "트레이더스",
            "sido": "경기",
            "lat": 37.719379,
            "lng": 127.104768,
            "straight_m": 627,
            "walk_m": 784,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "산꽃근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.723526,
            "lng": 127.112544,
            "straight_m": 931,
            "walk_m": 1164,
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
        "transit_projects": []
      }
    },
    "apt-2026000595": {
      "apt_id": "apt-2026000595",
      "apt_name": "용인반도체클러스터 라온프라이빗 파크원",
      "center_lat": 37.16661,
      "center_lng": 127.31321,
      "coord_source": "kakao_dong",
      "sido": "경기",
      "sigungu": "용인시 처인구",
      "dong": "원삼면",
      "addr": "경기도 용인시 처인구 원삼면 용인반도체클러스터 일반산업단지 D2BL",
      "sale_price_84": 56100,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 114,
          "transfers": 2,
          "straight_km": 53.4,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 112,
          "transfers": 2,
          "straight_km": 52.4,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 97,
          "transfers": 2,
          "straight_km": 44.7,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 165000,
          "district": "처인구",
          "note": "처인구 약 16만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 97분 · 부도심 약 112분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "용인반도체클러스터동일하이빌파크밸리아파트 (2029년01월예정)",
          "build_year": null,
          "lat": 37.163057,
          "lng": 127.312513,
          "straight_m": 400,
          "walk_m": 500,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "용인반도체클러스터동일하이빌파크밸리2단지아파트 (2029년05월예정)",
          "build_year": null,
          "lat": 37.161995,
          "lng": 127.313388,
          "straight_m": 513,
          "walk_m": 641,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
            "name": "원삼초등학교",
            "sido": "경기",
            "lat": 37.163455,
            "lng": 127.315457,
            "students_per_class": 24.2,
            "students_per_class_source": "district_avg",
            "straight_m": 403,
            "walk_m": 504,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "원삼중학교",
            "sido": "경기",
            "sigungu": "용인시 처인구",
            "lat": 37.168171,
            "lng": 127.309185,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 397,
            "walk_m": 496,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "원삼농협하나로마트 본점",
            "brand": "하나로마트",
            "sido": "경기",
            "lat": 37.164758,
            "lng": 127.309765,
            "straight_m": 368,
            "walk_m": 460,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "apt-2026000619": {
      "apt_id": "apt-2026000619",
      "apt_name": "용인 양지 서희스타힐스 하이뷰(조합원취소분)(2회차)",
      "center_lat": 37.23677,
      "center_lng": 127.28022,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "용인시 처인구",
      "dong": "양지읍",
      "addr": "경기도 용인시 처인구 양지읍 양지리 산105-8번지 일원",
      "sale_price_84": 56200,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 98,
          "transfers": 2,
          "straight_km": 45.3,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 97,
          "transfers": 2,
          "straight_km": 44.6,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 81,
          "transfers": 2,
          "straight_km": 36.6,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 165000,
          "district": "처인구",
          "note": "처인구 약 16만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 81분 · 부도심 약 97분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "용인양지세영리첼아파트",
          "build_year": null,
          "lat": 37.2358,
          "lng": 127.280855,
          "straight_m": 122,
          "walk_m": 152,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "클러스터용인경남아너스빌아파트 (2028년12월예정)",
          "build_year": null,
          "lat": 37.237147,
          "lng": 127.277374,
          "straight_m": 255,
          "walk_m": 319,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "양지아파트",
          "build_year": null,
          "lat": 37.235252,
          "lng": 127.283835,
          "straight_m": 362,
          "walk_m": 452,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
            "name": "양지초등학교",
            "sido": "경기",
            "lat": 37.237095,
            "lng": 127.284448,
            "students_per_class": 24.2,
            "students_per_class_source": "district_avg",
            "straight_m": 376,
            "walk_m": 470,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "용동중학교",
            "sido": "경기",
            "sigungu": "용인시 처인구",
            "lat": 37.231519,
            "lng": 127.283088,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 637,
            "walk_m": 796,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "양지근린공원 전기차충전소",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.234613,
            "lng": 127.28688,
            "straight_m": 637,
            "walk_m": 796,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "양지근린공원 축구장",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.235334,
            "lng": 127.28739,
            "straight_m": 654,
            "walk_m": 818,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "양지읍 숙박·유흥 밀집구역",
            "count": 5,
            "lat": 37.234253,
            "lng": 127.284167,
            "straight_m": 448,
            "walk_m": 560,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "apt-2026000547": {
      "apt_id": "apt-2026000547",
      "apt_name": "서초 롯데캐슬 아트팰리스",
      "center_lat": 37.49009,
      "center_lng": 127.01953,
      "coord_source": "kakao_dong",
      "sido": "서울",
      "sigungu": "서초구",
      "dong": "서초동",
      "addr": "서울특별시 서초구 서초동 1448번지",
      "sale_price_84": 88400,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 28,
          "transfers": 1,
          "straight_km": 9.2,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 28,
          "transfers": 1,
          "straight_km": 9.1,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 12,
          "transfers": 0,
          "straight_km": 1.1,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "A",
          "workers": 490000,
          "district": "서초구",
          "note": "서초구 약 49만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 12분 · 부도심 약 28분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "서초현대아파트",
          "build_year": 1999,
          "lat": 37.490987,
          "lng": 127.020164,
          "straight_m": 114,
          "walk_m": 142,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": 105000,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "끄레메빌아파트",
          "build_year": null,
          "lat": 37.489862,
          "lng": 127.020486,
          "straight_m": 88,
          "walk_m": 110,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "서초프라임헤센아파트",
          "build_year": 2002,
          "lat": 37.489541,
          "lng": 127.020941,
          "straight_m": 139,
          "walk_m": 174,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 110000,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -21600,
            "diff_pct": -19.6,
            "label": "주변 대비 저렴"
          }
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "교대역",
            "sido": "서울",
            "lines": [
              "3호선",
              "2호선"
            ],
            "is_transfer": true,
            "lat": 37.492743,
            "lng": 127.013868,
            "straight_m": 580,
            "walk_m": 725,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "남부터미널역",
            "sido": "서울",
            "lines": [
              "3호선"
            ],
            "is_transfer": false,
            "lat": 37.4852,
            "lng": 127.0162,
            "straight_m": 618,
            "walk_m": 772,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000547",
              "sido": "서울",
              "sigungu": "서초구",
              "tier": "대형",
              "name": "서초동 대형학원가",
              "count": 414,
              "lat": 37.490282,
              "lng": 127.01972,
              "straight_m": 27,
              "walk_m": 34,
              "walk_min": 1,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울교육대학교 부설초등학교",
            "sido": "서울",
            "lat": 37.490725,
            "lng": 127.01555,
            "students_per_class": 25.4,
            "students_per_class_source": "district_avg",
            "straight_m": 358,
            "walk_m": 448,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "서울서이초등학교",
            "sido": "서울",
            "lat": 37.491599,
            "lng": 127.026008,
            "students_per_class": 25.4,
            "students_per_class_source": "district_avg",
            "straight_m": 596,
            "walk_m": 745,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "서울서일초등학교",
            "sido": "서울",
            "lat": 37.485139,
            "lng": 127.022297,
            "students_per_class": 25.4,
            "students_per_class_source": "district_avg",
            "straight_m": 602,
            "walk_m": 752,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "서운중학교",
            "sido": "서울",
            "sigungu": "서초구",
            "lat": 37.493992,
            "lng": 127.024624,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 625,
            "walk_m": 781,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "기쁨병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.482707,
            "lng": 127.018056,
            "straight_m": 831,
            "walk_m": 1039,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "용허리근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.494255,
            "lng": 127.022942,
            "straight_m": 552,
            "walk_m": 690,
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
            "line": "경부간선도로 지하화",
            "station": "양재~한남 구간",
            "sido": "서울",
            "status": "추진확정",
            "target_open": "2030년대 목표",
            "note": "상부 공원화 및 교통 분산",
            "lat": 37.492,
            "lng": 127.0265,
            "straight_km": 0.65
          },
          {
            "line": "GTX-C",
            "station": "양재역",
            "sido": "서울",
            "status": "착공확정",
            "target_open": "2028년 이후",
            "note": "삼성·수원 광역급행 환승",
            "lat": 37.4841,
            "lng": 127.0341,
            "straight_km": 1.45
          }
        ]
      }
    },
    "apt-2026000618": {
      "apt_id": "apt-2026000618",
      "apt_name": "의왕역 한신더휴(조합원 취소분)",
      "center_lat": 37.32088,
      "center_lng": 126.95583,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "의왕시",
      "dong": "삼동",
      "addr": "경기도 의왕시 삼동 244-1번지 일원",
      "sale_price_84": 96200,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 63,
          "transfers": 1,
          "straight_km": 27.3,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 54,
          "transfers": 1,
          "straight_km": 22.5,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 50,
          "transfers": 1,
          "straight_km": 20.7,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "D",
          "workers": 65000,
          "district": "의왕시",
          "note": "의왕시 약 6만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 50분 · 부도심 약 54분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "우성4차아파트",
          "build_year": null,
          "lat": 37.320882,
          "lng": 126.955828,
          "straight_m": 0,
          "walk_m": 0,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "장안마을주공아파트",
          "build_year": null,
          "lat": 37.319886,
          "lng": 126.955797,
          "straight_m": 111,
          "walk_m": 139,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "장미아파트",
          "build_year": null,
          "lat": 37.322774,
          "lng": 126.955814,
          "straight_m": 211,
          "walk_m": 264,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "의왕역",
            "sido": "경기",
            "lines": [
              "1호선"
            ],
            "is_transfer": false,
            "lat": 37.320342,
            "lng": 126.947977,
            "straight_m": 697,
            "walk_m": 871,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_apt-2026000618",
              "sido": "경기",
              "sigungu": "의왕시",
              "tier": "소규모",
              "name": "삼동 소규모학원가",
              "count": 46,
              "lat": 37.320596,
              "lng": 126.956189,
              "straight_m": 45,
              "walk_m": 56,
              "walk_min": 1,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "의왕덕성초등학교",
            "sido": "경기",
            "lat": 37.32159,
            "lng": 126.958179,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 222,
            "walk_m": 278,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "의왕부곡초등학교",
            "sido": "경기",
            "lat": 37.315841,
            "lng": 126.950105,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 755,
            "walk_m": 944,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "의왕부곡중학교",
            "sido": "경기",
            "sigungu": "의왕시",
            "lat": 37.314781,
            "lng": 126.956676,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 682,
            "walk_m": 852,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "의왕농협하나로마트 부곡점",
            "brand": "하나로마트",
            "sido": "경기",
            "lat": 37.319514,
            "lng": 126.949945,
            "straight_m": 542,
            "walk_m": 678,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "부곡체육공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.314292,
            "lng": 126.95914,
            "straight_m": 789,
            "walk_m": 986,
            "walk_min": 15,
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
    "apt-2026000612": {
      "apt_id": "apt-2026000612",
      "apt_name": "용인반도체클러스터 동일하이빌 파크밸리 2단지(D1-2블록)",
      "center_lat": 37.16661,
      "center_lng": 127.31321,
      "coord_source": "kakao_dong",
      "sido": "경기",
      "sigungu": "용인시 처인구",
      "dong": "원삼면",
      "addr": "경기도 용인시 처인구 원삼면 용인 반도체 클러스터 일반산업단지 D1-2BL",
      "sale_price_84": 56800,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 114,
          "transfers": 2,
          "straight_km": 53.4,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 112,
          "transfers": 2,
          "straight_km": 52.4,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 97,
          "transfers": 2,
          "straight_km": 44.7,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 165000,
          "district": "처인구",
          "note": "처인구 약 16만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 97분 · 부도심 약 112분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "용인반도체클러스터동일하이빌파크밸리아파트 (2029년01월예정)",
          "build_year": null,
          "lat": 37.163057,
          "lng": 127.312513,
          "straight_m": 400,
          "walk_m": 500,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "용인반도체클러스터라온프라이빗파크원아파트 (2029년08월예정)",
          "build_year": null,
          "lat": 37.161502,
          "lng": 127.316629,
          "straight_m": 644,
          "walk_m": 805,
          "walk_min": 13,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
            "name": "원삼초등학교",
            "sido": "경기",
            "lat": 37.163455,
            "lng": 127.315457,
            "students_per_class": 24.2,
            "students_per_class_source": "district_avg",
            "straight_m": 403,
            "walk_m": 504,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "원삼중학교",
            "sido": "경기",
            "sigungu": "용인시 처인구",
            "lat": 37.168171,
            "lng": 127.309185,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 397,
            "walk_m": 496,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "원삼농협하나로마트 본점",
            "brand": "하나로마트",
            "sido": "경기",
            "lat": 37.164758,
            "lng": 127.309765,
            "straight_m": 368,
            "walk_m": 460,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "apt-2026000592": {
      "apt_id": "apt-2026000592",
      "apt_name": "경북도청 푸르지오 퍼스티온",
      "center_lat": 36.59433,
      "center_lng": 128.46838,
      "coord_source": "kakao_dong",
      "sido": "경북",
      "sigungu": "예천군",
      "dong": "호명읍",
      "addr": "경상북도 예천군 호명읍 경북도청신도시 2단계 B-10BL",
      "sale_price_84": 44600,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "안동풍산농공단지",
        "drive_min": 16,
        "straight_km": 6.2,
        "lat": 36.599114,
        "lng": 128.537909,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "안동풍산농공단지",
        "drive_min": 16,
        "straight_km": 6.2,
        "lat": 36.599114,
        "lng": 128.537909,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "D",
          "workers": 95000,
          "district": "예천군",
          "note": "예천군 약 10만명"
        },
        "transit": {
          "grade": "B",
          "note": "안동풍산농공단지 자차 약 16분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [],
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
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "apt-2026000589": {
      "apt_id": "apt-2026000589",
      "apt_name": "트리븐 가흥",
      "center_lat": 36.82054,
      "center_lng": 128.6015,
      "coord_source": "kakao_addr",
      "sido": "경북",
      "sigungu": "영주시",
      "dong": "가흥동",
      "addr": "경상북도 영주시 가흥동 1059-10 일원",
      "sale_price_84": 52700,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "가흥일반산업단지",
        "drive_min": 5,
        "straight_km": 1.1,
        "lat": 36.825267,
        "lng": 128.590191,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "가흥일반산업단지",
        "drive_min": 5,
        "straight_km": 1.1,
        "lat": 36.825267,
        "lng": 128.590191,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "D",
          "workers": 95000,
          "district": "영주시",
          "note": "영주시 약 10만명"
        },
        "transit": {
          "grade": "A",
          "note": "가흥일반산업단지 자차 약 5분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "영주가흥코아루노블아파트",
          "build_year": null,
          "lat": 36.818267,
          "lng": 128.601174,
          "straight_m": 254,
          "walk_m": 318,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "영주가흥사랑으로부영아파트",
          "build_year": null,
          "lat": 36.817465,
          "lng": 128.602232,
          "straight_m": 348,
          "walk_m": 435,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "영주가흥더리브스위트엠아파트",
          "build_year": null,
          "lat": 36.823522,
          "lng": 128.606019,
          "straight_m": 521,
          "walk_m": 651,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_apt-2026000589",
              "sido": "경북",
              "sigungu": "영주시",
              "tier": "소규모",
              "name": "가흥동 소규모학원가",
              "count": 68,
              "lat": 36.818218,
              "lng": 128.604116,
              "straight_m": 348,
              "walk_m": 435,
              "walk_min": 7,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [],
        "middle": [],
        "hospitals": [
          {
            "name": "영주적십자병원",
            "grade": "종합병원",
            "sido": "경북",
            "lat": 36.825257,
            "lng": 128.604005,
            "straight_m": 570,
            "walk_m": 712,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "하나로마트 안정농협 로컬푸드직매장",
            "brand": "하나로마트",
            "sido": "경북",
            "lat": 36.820875,
            "lng": 128.605693,
            "straight_m": 375,
            "walk_m": 469,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "apt-2026000588": {
      "apt_id": "apt-2026000588",
      "apt_name": "일광 THE S",
      "center_lat": 35.26729,
      "center_lng": 129.24231,
      "coord_source": "kakao_addr",
      "sido": "부산",
      "sigungu": "기장군",
      "dong": "일광읍",
      "addr": "부산광역시 기장군 일광읍 이천리 345-1번지 일원",
      "sale_price_84": 97000,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "동남권 방사선의과학산업단지",
        "drive_min": 16,
        "straight_km": 6.2,
        "lat": 35.322659,
        "lng": 129.250158,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "동남권 방사선의과학산업단지",
        "drive_min": 16,
        "straight_km": 6.2,
        "lat": 35.322659,
        "lng": 129.250158,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "D",
          "workers": 82000,
          "district": "기장군",
          "note": "기장군 약 8만명"
        },
        "transit": {
          "grade": "B",
          "note": "동남권 방사선의과학산업단지 자차 약 16분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "일광더에스아파트 (2029년07월예정)",
          "build_year": null,
          "lat": 35.267294,
          "lng": 129.242307,
          "straight_m": 0,
          "walk_m": 0,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "삼보맨션",
          "build_year": null,
          "lat": 35.266248,
          "lng": 129.239424,
          "straight_m": 286,
          "walk_m": 358,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "스카이빌리지아파트",
          "build_year": null,
          "lat": 35.268077,
          "lng": 129.238286,
          "straight_m": 376,
          "walk_m": 470,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "일광역",
            "sido": "부산",
            "lines": [
              "동해선"
            ],
            "is_transfer": false,
            "lat": 35.267581,
            "lng": 129.233093,
            "straight_m": 837,
            "walk_m": 1046,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": []
        },
        "elementary": [],
        "middle": [],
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
        "transit_projects": []
      }
    },
    "apt-2026000574": {
      "apt_id": "apt-2026000574",
      "apt_name": "송도 대광로제비앙 모아엘가",
      "center_lat": 37.37659,
      "center_lng": 126.6844,
      "coord_source": "kakao_addr",
      "sido": "인천",
      "sigungu": "연수구",
      "dong": "송도동",
      "addr": "인천광역시 연수구 송도동 544 (송도국제도시 11공구 RC2BL)",
      "sale_price_84": 88800,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 75,
          "transfers": 1,
          "straight_km": 33.3,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 62,
          "transfers": 1,
          "straight_km": 26.6,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 75,
          "transfers": 1,
          "straight_km": 33.2,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "B",
          "workers": 215000,
          "district": "연수구",
          "note": "연수구 약 22만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 75분 · 부도심 약 62분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "송도한내들센트럴리버아파트 (2029년03월예정)",
          "build_year": null,
          "lat": 37.375105,
          "lng": 126.682972,
          "straight_m": 208,
          "walk_m": 260,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "송도자이풍경채그라노블2단지아파트 (2027년06월예정)",
          "build_year": null,
          "lat": 37.378781,
          "lng": 126.680844,
          "straight_m": 398,
          "walk_m": 498,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "송도자이풍경채그라노블1단지아파트 (2027년06월예정)",
          "build_year": null,
          "lat": 37.377157,
          "lng": 126.679282,
          "straight_m": 457,
          "walk_m": 571,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
        "hospitals": [
          {
            "name": "송도세브란스병원 (2028년 예정)",
            "grade": "상급종합",
            "sido": "인천",
            "lat": 37.383601,
            "lng": 126.678521,
            "straight_m": 937,
            "walk_m": 1171,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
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
            "line": "송도 내부순환 트램",
            "station": "송도11공구 정거장(계획)",
            "sido": "인천",
            "status": "계획추진",
            "target_open": "2030년대 목표",
            "note": "송도 11공구~인천대입구역 순환",
            "lat": 37.3762,
            "lng": 126.6645,
            "straight_km": 1.76
          }
        ]
      }
    },
    "apt-2026000573": {
      "apt_id": "apt-2026000573",
      "apt_name": "세종스마트시티 엘 수자인(행정중심복합도시 5-1생활권 L11블록, 꽃나루마을 28단지)",
      "center_lat": 36.52984,
      "center_lng": 127.33328,
      "coord_source": "kakao_addr",
      "sido": "세종",
      "sigungu": "세종시",
      "dong": "합강동",
      "addr": "세종특별자치시 합강동 40번지 일원(행정중심복합도시 5-1생활권 L11BL)",
      "sale_price_84": 65800,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "명학일반산업단지",
        "drive_min": 7,
        "straight_km": 1.8,
        "lat": 36.545823,
        "lng": 127.331053,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "명학일반산업단지",
        "drive_min": 7,
        "straight_km": 1.8,
        "lat": 36.545823,
        "lng": 127.331053,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 155000,
          "district": "세종시",
          "note": "세종시 약 16만명"
        },
        "transit": {
          "grade": "A",
          "note": "명학일반산업단지 자차 약 7분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "세종5-1양우내안애아스펜아파트 (2028년03월예정)",
          "build_year": null,
          "lat": 36.531737,
          "lng": 127.33326,
          "straight_m": 211,
          "walk_m": 264,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "엘리프세종스마트시티아파트",
          "build_year": null,
          "lat": 36.529212,
          "lng": 127.335129,
          "straight_m": 179,
          "walk_m": 224,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
        "large_parks": [],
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
            "straight_km": 2.1
          }
        ]
      }
    },
    "apt-2026000572": {
      "apt_id": "apt-2026000572",
      "apt_name": "세종스마트시티 엘 수자인(행정중심복합도시 5-1생활권 L8블록, 꽃나루마을 26단지)",
      "center_lat": 36.52984,
      "center_lng": 127.32993,
      "coord_source": "kakao_addr",
      "sido": "세종",
      "sigungu": "세종시",
      "dong": "합강동",
      "addr": "세종특별자치시 합강동 산74-1번지 일원(행정중심복합도시 5-1생활권 L8BL)",
      "sale_price_84": 66400,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "명학일반산업단지",
        "drive_min": 7,
        "straight_km": 1.8,
        "lat": 36.545823,
        "lng": 127.331053,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "명학일반산업단지",
        "drive_min": 7,
        "straight_km": 1.8,
        "lat": 36.545823,
        "lng": 127.331053,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 155000,
          "district": "세종시",
          "note": "세종시 약 16만명"
        },
        "transit": {
          "grade": "A",
          "note": "명학일반산업단지 자차 약 7분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "세종5-1양우내안애아스펜아파트 (2028년03월예정)",
          "build_year": null,
          "lat": 36.531737,
          "lng": 127.33326,
          "straight_m": 365,
          "walk_m": 456,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
        "large_parks": [],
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
            "straight_km": 1.82
          }
        ]
      }
    },
    "apt-2026000571": {
      "apt_id": "apt-2026000571",
      "apt_name": "세종스마트시티 엘 수자인(행정중심복합도시 5-1생활권 L7블록, 꽃나루마을 24단지)",
      "center_lat": 36.52984,
      "center_lng": 127.32993,
      "coord_source": "kakao_addr",
      "sido": "세종",
      "sigungu": "세종시",
      "dong": "합강동",
      "addr": "세종특별자치시 합강동 산74-1번지 일원(행정중심복합도시 5-1생활권 L7BL)",
      "sale_price_84": 65700,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "명학일반산업단지",
        "drive_min": 7,
        "straight_km": 1.8,
        "lat": 36.545823,
        "lng": 127.331053,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "명학일반산업단지",
        "drive_min": 7,
        "straight_km": 1.8,
        "lat": 36.545823,
        "lng": 127.331053,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 155000,
          "district": "세종시",
          "note": "세종시 약 16만명"
        },
        "transit": {
          "grade": "A",
          "note": "명학일반산업단지 자차 약 7분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "세종5-1양우내안애아스펜아파트 (2028년03월예정)",
          "build_year": null,
          "lat": 36.531737,
          "lng": 127.33326,
          "straight_m": 365,
          "walk_m": 456,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
        "large_parks": [],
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
            "straight_km": 1.82
          }
        ]
      }
    },
    "apt-2026000570": {
      "apt_id": "apt-2026000570",
      "apt_name": "세종스마트시티 엘 수자인(행정중심복합도시 5-1생활권 L6블록, 꽃나루마을 16단지)",
      "center_lat": 36.52806,
      "center_lng": 127.32821,
      "coord_source": "kakao_addr",
      "sido": "세종",
      "sigungu": "세종시",
      "dong": "합강동",
      "addr": "세종특별자치시 합강동 171-3번지 일원 (행정중심복합도시 5-1생활권 L6BL)",
      "sale_price_84": 68100,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "명학일반산업단지",
        "drive_min": 7,
        "straight_km": 2.0,
        "lat": 36.545823,
        "lng": 127.331053,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "명학일반산업단지",
        "drive_min": 7,
        "straight_km": 2.0,
        "lat": 36.545823,
        "lng": 127.331053,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 155000,
          "district": "세종시",
          "note": "세종시 약 16만명"
        },
        "transit": {
          "grade": "A",
          "note": "명학일반산업단지 자차 약 7분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "행정중심복합도시5-1L1블록아파트",
          "build_year": null,
          "lat": 36.525053,
          "lng": 127.324254,
          "straight_m": 487,
          "walk_m": 609,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "엘리프세종스마트시티아파트",
          "build_year": null,
          "lat": 36.528279,
          "lng": 127.334041,
          "straight_m": 522,
          "walk_m": 652,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "세종5-1양우내안애아스펜아파트",
          "build_year": null,
          "lat": 36.531516,
          "lng": 127.332226,
          "straight_m": 526,
          "walk_m": 658,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
        "large_parks": [],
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
            "straight_km": 1.6
          }
        ]
      }
    },
    "rem-2026930054": {
      "apt_id": "rem-2026930054",
      "apt_name": "동작 보라매역 프리센트 (무순위)",
      "center_lat": 37.498,
      "center_lng": 126.92073,
      "coord_source": "kakao_addr",
      "sido": "서울",
      "sigungu": "동작구",
      "dong": "신대방동",
      "addr": "서울특별시 동작구 신대방동 377-1",
      "sale_price_84": 66100,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 28,
          "transfers": 1,
          "straight_km": 9.0,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 15,
          "transfers": 0,
          "straight_km": 2.6,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 28,
          "transfers": 1,
          "straight_km": 9.4,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 112000,
          "district": "동작구",
          "note": "동작구 약 11만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 28분 · 부도심 약 15분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "벽산아파트",
          "build_year": null,
          "lat": 37.497389,
          "lng": 126.921704,
          "straight_m": 110,
          "walk_m": 138,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "샤틀레아파트",
          "build_year": null,
          "lat": 37.499049,
          "lng": 126.91916,
          "straight_m": 181,
          "walk_m": 226,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "보라매코오롱하늘채아파트",
          "build_year": null,
          "lat": 37.498532,
          "lng": 126.923119,
          "straight_m": 219,
          "walk_m": 274,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "보라매역",
            "sido": "서울",
            "lines": [
              "7호선",
              "신림선"
            ],
            "is_transfer": true,
            "lat": 37.499921,
            "lng": 126.920612,
            "straight_m": 214,
            "walk_m": 268,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "보라매공원역",
            "sido": "서울",
            "lines": [
              "신림선"
            ],
            "is_transfer": false,
            "lat": 37.495446,
            "lng": 126.918141,
            "straight_m": 364,
            "walk_m": 455,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "보라매병원역",
            "sido": "서울",
            "lines": [
              "신림선"
            ],
            "is_transfer": false,
            "lat": 37.492964,
            "lng": 126.92355,
            "straight_m": 613,
            "walk_m": 766,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "신대방삼거리역",
            "sido": "서울",
            "lines": [
              "7호선"
            ],
            "is_transfer": false,
            "lat": 37.499757,
            "lng": 126.928211,
            "straight_m": 688,
            "walk_m": 860,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "서울지방병무청역",
            "sido": "서울",
            "lines": [
              "신림선"
            ],
            "is_transfer": false,
            "lat": 37.506055,
            "lng": 126.922714,
            "straight_m": 913,
            "walk_m": 1141,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_rem-2026930054",
              "sido": "서울",
              "sigungu": "동작구",
              "tier": "대형",
              "name": "신대방동 대형학원가",
              "count": 325,
              "lat": 37.499454,
              "lng": 126.920769,
              "straight_m": 162,
              "walk_m": 202,
              "walk_min": 4,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울보라매초등학교",
            "sido": "서울",
            "lat": 37.495915,
            "lng": 126.916079,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 471,
            "walk_m": 589,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "서울대방초등학교",
            "sido": "서울",
            "lat": 37.502324,
            "lng": 126.919378,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 495,
            "walk_m": 619,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울대림초등학교",
            "sido": "서울",
            "lat": 37.500613,
            "lng": 126.925383,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 503,
            "walk_m": 629,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울대길초등학교",
            "sido": "서울",
            "lat": 37.498179,
            "lng": 126.913018,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 681,
            "walk_m": 851,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "문창중학교",
            "sido": "서울",
            "sigungu": "동작구",
            "lat": 37.495908,
            "lng": 126.922248,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 268,
            "walk_m": 335,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "강남중학교",
            "sido": "서울",
            "sigungu": "동작구",
            "lat": 37.502706,
            "lng": 126.922807,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 554,
            "walk_m": 692,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "신길중학교",
            "sido": "서울",
            "sigungu": "동작구",
            "lat": 37.501991,
            "lng": 126.915503,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 640,
            "walk_m": 800,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "서울특별시 보라매병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.49378,
            "lng": 126.924174,
            "straight_m": 559,
            "walk_m": 699,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "영등포농협 하나로마트 병무청역점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.505368,
            "lng": 126.921989,
            "straight_m": 827,
            "walk_m": 1034,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "롯데백화점관악점 주차장",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.490749,
            "lng": 126.924624,
            "straight_m": 876,
            "walk_m": 1095,
            "walk_min": 17,
            "walk_source": "estimated"
          },
          {
            "name": "샤틴 롯데백화점관악점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.49067,
            "lng": 126.924623,
            "straight_m": 884,
            "walk_m": 1105,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "어울숲근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.504224,
            "lng": 126.914332,
            "straight_m": 893,
            "walk_m": 1116,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "신대방동 숙박·유흥 밀집구역",
            "count": 8,
            "lat": 37.498688,
            "lng": 126.918996,
            "straight_m": 171,
            "walk_m": 214,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "난곡선 경전철",
            "station": "보라매공원역(환승)",
            "sido": "서울",
            "status": "예타추진",
            "target_open": "일정미정",
            "note": "신림선 환승 연계",
            "lat": 37.4932,
            "lng": 126.9182,
            "straight_km": 0.58
          },
          {
            "line": "GTX-B",
            "station": "여의도역",
            "sido": "서울",
            "status": "착공확정",
            "target_open": "2030년 목표",
            "note": "5·9호선 금융업무지구",
            "lat": 37.5216,
            "lng": 126.9242,
            "straight_km": 2.64
          },
          {
            "line": "GTX-B",
            "station": "신도림역",
            "sido": "서울",
            "status": "착공확정",
            "target_open": "2030년 목표",
            "note": "1·2호선 환승",
            "lat": 37.5089,
            "lng": 126.8912,
            "straight_km": 2.87
          }
        ]
      }
    },
    "rem-2026930052": {
      "apt_id": "rem-2026930052",
      "apt_name": "평택지제역자이 (무순위)",
      "center_lat": 37.01768,
      "center_lng": 127.08167,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "평택시",
      "dong": "",
      "addr": "경기도 평택시 지제동삭3로 11(영신지구 도시개발사업구역 A3BL)",
      "sale_price_84": 48700,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 130,
          "transfers": 2,
          "straight_km": 61.6,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 123,
          "transfers": 2,
          "straight_km": 57.7,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 115,
          "transfers": 2,
          "straight_km": 53.6,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "A",
          "workers": 345000,
          "district": "평택시",
          "note": "평택시 약 34만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 115분 · 부도심 약 123분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "힐스테이트지제역퍼스티움아파트",
          "build_year": null,
          "lat": 37.017871,
          "lng": 127.083507,
          "straight_m": 165,
          "walk_m": 206,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "힐스테이트지제역아파트",
          "build_year": null,
          "lat": 37.022937,
          "lng": 127.080513,
          "straight_m": 594,
          "walk_m": 742,
          "walk_min": 12,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "e편한세상지제역아파트",
          "build_year": null,
          "lat": 37.01535,
          "lng": 127.087596,
          "straight_m": 586,
          "walk_m": 732,
          "walk_min": 11,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_rem-2026930052",
              "sido": "경기",
              "sigungu": "평택시",
              "tier": "소규모",
              "name": "평택시 소규모학원가",
              "count": 68,
              "lat": 37.019609,
              "lng": 127.082039,
              "straight_m": 217,
              "walk_m": 271,
              "walk_min": 5,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "평택영신초등학교",
            "sido": "경기",
            "lat": 37.017496,
            "lng": 127.085036,
            "students_per_class": 24.4,
            "students_per_class_source": "district_avg",
            "straight_m": 300,
            "walk_m": 375,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "지제초등학교",
            "sido": "경기",
            "lat": 37.023556,
            "lng": 127.077778,
            "students_per_class": 24.4,
            "students_per_class_source": "district_avg",
            "straight_m": 739,
            "walk_m": 924,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "평택모산초등학교",
            "sido": "경기",
            "lat": 37.019923,
            "lng": 127.089889,
            "students_per_class": 24.4,
            "students_per_class_source": "district_avg",
            "straight_m": 771,
            "walk_m": 964,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "세교중학교",
            "sido": "경기",
            "sigungu": "평택시",
            "lat": 37.013547,
            "lng": 127.088615,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 769,
            "walk_m": 961,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "이마트 평택점",
            "brand": "이마트",
            "sido": "경기",
            "lat": 37.021118,
            "lng": 127.075535,
            "straight_m": 665,
            "walk_m": 831,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "원동근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.018231,
            "lng": 127.089987,
            "straight_m": 741,
            "walk_m": 926,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "세교1근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.010526,
            "lng": 127.079367,
            "straight_m": 821,
            "walk_m": 1026,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "caution_single": [
          {
            "name": "평택일반산업단지",
            "category": "산업단지",
            "sido": "경기",
            "lat": 37.013259,
            "lng": 127.081954,
            "straight_m": 492,
            "walk_m": 615,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ]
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
            "straight_km": 1.03
          },
          {
            "line": "수원발 KTX",
            "station": "평택지제역",
            "sido": "경기",
            "status": "공사중",
            "target_open": "2026~2028년 단계",
            "note": "SRT·1호선·KTX 복합환승",
            "lat": 37.0188,
            "lng": 127.0702,
            "straight_km": 1.03
          }
        ]
      }
    },
    "rem-2026910327": {
      "apt_id": "rem-2026910327",
      "apt_name": "해링턴 플레이스 문래 (무순위)",
      "center_lat": 37.51899,
      "center_lng": 126.9001,
      "coord_source": "kakao_addr",
      "sido": "서울",
      "sigungu": "영등포구",
      "dong": "",
      "addr": "서울특별시 영등포구 문래동3가 27-1번지 일원",
      "sale_price_84": 182700,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 27,
          "transfers": 1,
          "straight_km": 8.5,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 14,
          "transfers": 0,
          "straight_km": 2.1,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 32,
          "transfers": 1,
          "straight_km": 11.5,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "A",
          "workers": 435000,
          "district": "영등포구",
          "note": "영등포구 약 44만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 32분 · 부도심 약 14분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 3"
        }
      },
      "nearby_apts": [
        {
          "name": "당산신동아파밀리에아파트",
          "build_year": null,
          "lat": 37.520013,
          "lng": 126.900165,
          "straight_m": 114,
          "walk_m": 142,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "태양씨티하우스아파트",
          "build_year": null,
          "lat": 37.51895,
          "lng": 126.901456,
          "straight_m": 120,
          "walk_m": 150,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "당산코오롱아파트",
          "build_year": 1998,
          "lat": 37.519958,
          "lng": 126.899242,
          "straight_m": 132,
          "walk_m": 165,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": 50000,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "문래역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.517976,
            "lng": 126.894779,
            "straight_m": 483,
            "walk_m": 604,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "영등포시장역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.522709,
            "lng": 126.90518,
            "straight_m": 610,
            "walk_m": 762,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "영등포구청역",
            "sido": "서울",
            "lines": [
              "5호선",
              "2호선"
            ],
            "is_transfer": true,
            "lat": 37.524229,
            "lng": 126.895322,
            "straight_m": 719,
            "walk_m": 899,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "영등포역",
            "sido": "서울",
            "lines": [
              "1호선"
            ],
            "is_transfer": false,
            "lat": 37.515673,
            "lng": 126.90755,
            "straight_m": 754,
            "walk_m": 942,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_rem-2026910327",
              "sido": "서울",
              "sigungu": "영등포구",
              "tier": "대형",
              "name": "영등포구 대형학원가",
              "count": 212,
              "lat": 37.519034,
              "lng": 126.900873,
              "straight_m": 68,
              "walk_m": 85,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울문래초등학교",
            "sido": "서울",
            "lat": 37.518216,
            "lng": 126.893217,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 613,
            "walk_m": 766,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "서울영중초등학교",
            "sido": "서울",
            "lat": 37.523854,
            "lng": 126.903934,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 638,
            "walk_m": 798,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "서울영등포초등학교",
            "sido": "서울",
            "lat": 37.512908,
            "lng": 126.898274,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 695,
            "walk_m": 869,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "서울영원초등학교",
            "sido": "서울",
            "lat": 37.510767,
            "lng": 126.902249,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 934,
            "walk_m": 1168,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "양화중학교",
            "sido": "서울",
            "sigungu": "영등포구",
            "lat": 37.519801,
            "lng": 126.896179,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 357,
            "walk_m": 446,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "CM병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.518816,
            "lng": 126.903876,
            "straight_m": 334,
            "walk_m": 418,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "한림대학교 한강성심병원",
            "grade": "상급종합",
            "sido": "서울",
            "lat": 37.523177,
            "lng": 126.909692,
            "straight_m": 966,
            "walk_m": 1208,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "이마트 영등포점",
            "brand": "이마트",
            "sido": "서울",
            "lat": 37.517425,
            "lng": 126.90332,
            "straight_m": 333,
            "walk_m": 416,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "홈플러스 영등포점",
            "brand": "홈플러스",
            "sido": "서울",
            "lat": 37.51824,
            "lng": 126.895892,
            "straight_m": 380,
            "walk_m": 475,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "영등포농협 하나로마트 영등포시장역점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.523102,
            "lng": 126.906186,
            "straight_m": 705,
            "walk_m": 881,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "몽슈슈 신세계백화점 타임스퀘어점",
            "brand": "신세계백화점",
            "sido": "서울",
            "lat": 37.517159,
            "lng": 126.90293,
            "straight_m": 322,
            "walk_m": 402,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "히프노스 신세계백화점 영등포타임스퀘어점",
            "brand": "신세계백화점",
            "sido": "서울",
            "lat": 37.517119,
            "lng": 126.90306,
            "straight_m": 334,
            "walk_m": 418,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "문래근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.516742,
            "lng": 126.893944,
            "straight_m": 598,
            "walk_m": 748,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "메가MGC커피 문래근린공원점",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.51476,
            "lng": 126.894315,
            "straight_m": 694,
            "walk_m": 868,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "영등포구 숙박·유흥 밀집구역",
            "count": 19,
            "lat": 37.521072,
            "lng": 126.90168,
            "straight_m": 270,
            "walk_m": 338,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-B",
            "station": "신도림역",
            "sido": "서울",
            "status": "착공확정",
            "target_open": "2030년 목표",
            "note": "1·2호선 환승",
            "lat": 37.5089,
            "lng": 126.8912,
            "straight_km": 1.37
          },
          {
            "line": "GTX-B",
            "station": "여의도역",
            "sido": "서울",
            "status": "착공확정",
            "target_open": "2030년 목표",
            "note": "5·9호선 금융업무지구",
            "lat": 37.5216,
            "lng": 126.9242,
            "straight_km": 2.15
          }
        ]
      }
    },
    "rem-2026910325": {
      "apt_id": "rem-2026910325",
      "apt_name": "더샵 트리센트(조합원 자격상실 세대분) (무순위)",
      "center_lat": 35.13228,
      "center_lng": 129.07614,
      "coord_source": "kakao_addr",
      "sido": "부산",
      "sigungu": "남구",
      "dong": "문현동",
      "addr": "부산광역시 남구 문현동 334번지 일원",
      "sale_price_84": 82300,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "부산 첨단산업단지개발",
        "drive_min": 15,
        "straight_km": 5.7,
        "lat": 35.168586,
        "lng": 129.120144,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "부산 첨단산업단지개발",
        "drive_min": 15,
        "straight_km": 5.7,
        "lat": 35.168586,
        "lng": 129.120144,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 110000,
          "district": "남구",
          "note": "남구 약 11만명"
        },
        "transit": {
          "grade": "A",
          "note": "부산 첨단산업단지개발 자차 약 15분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "우성아파트",
          "build_year": null,
          "lat": 35.132496,
          "lng": 129.077747,
          "straight_m": 148,
          "walk_m": 185,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "문현아파트",
          "build_year": null,
          "lat": 35.133135,
          "lng": 129.074986,
          "straight_m": 142,
          "walk_m": 178,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "동양아파트",
          "build_year": null,
          "lat": 35.133717,
          "lng": 129.074993,
          "straight_m": 191,
          "walk_m": 239,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "지게골역",
            "sido": "부산",
            "lines": [
              "부산2호선"
            ],
            "is_transfer": false,
            "lat": 35.135563,
            "lng": 129.074424,
            "straight_m": 397,
            "walk_m": 496,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "못골역",
            "sido": "부산",
            "lines": [
              "부산2호선"
            ],
            "is_transfer": false,
            "lat": 35.134725,
            "lng": 129.084381,
            "straight_m": 797,
            "walk_m": 996,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_rem-2026910325",
              "sido": "부산",
              "sigungu": "남구",
              "tier": "대형",
              "name": "문현동 대형학원가",
              "count": 126,
              "lat": 35.133774,
              "lng": 129.075163,
              "straight_m": 188,
              "walk_m": 235,
              "walk_min": 4,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "신연초등학교",
            "sido": "부산",
            "lat": 35.12931,
            "lng": 129.07792,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 368,
            "walk_m": 460,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "성천초등학교",
            "sido": "부산",
            "lat": 35.13109,
            "lng": 129.072051,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 395,
            "walk_m": 494,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "우암초등학교",
            "sido": "부산",
            "lat": 35.125733,
            "lng": 129.075899,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 728,
            "walk_m": 910,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "연포초등학교",
            "sido": "부산",
            "lat": 35.137297,
            "lng": 129.084087,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 913,
            "walk_m": 1141,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "대연중학교",
            "sido": "부산",
            "sigungu": "남구",
            "lat": 35.132361,
            "lng": 129.084119,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 726,
            "walk_m": 908,
            "walk_min": 14,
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
        "transit_projects": []
      }
    },
    "rem-2026910326": {
      "apt_id": "rem-2026910326",
      "apt_name": "아르뮤제자이 (무순위)",
      "center_lat": 37.3172,
      "center_lng": 126.85007,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "안산시 상록구",
      "dong": "성포동",
      "addr": "경기도 안산시 상록구 성포동 586번지 일원",
      "sale_price_84": 110500,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 68,
          "transfers": 1,
          "straight_km": 29.8,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 56,
          "transfers": 1,
          "straight_km": 23.7,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 60,
          "transfers": 1,
          "straight_km": 25.5,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 115000,
          "district": "상록구",
          "note": "상록구 약 12만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 60분 · 부도심 약 56분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "신우(585-4)",
          "build_year": null,
          "lat": 37.318548,
          "lng": 126.850305,
          "straight_m": 151,
          "walk_m": 189,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "삼환",
          "build_year": null,
          "lat": 37.319041,
          "lng": 126.850431,
          "straight_m": 207,
          "walk_m": 259,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "안산파크푸르지오아파트",
          "build_year": null,
          "lat": 37.319359,
          "lng": 126.847492,
          "straight_m": 331,
          "walk_m": 414,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "한대앞역",
            "sido": "경기",
            "lines": [
              "수인분당선",
              "4호선"
            ],
            "is_transfer": true,
            "lat": 37.310207,
            "lng": 126.853246,
            "straight_m": 827,
            "walk_m": 1034,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_rem-2026910326",
              "sido": "경기",
              "sigungu": "안산시 상록구",
              "tier": "소규모",
              "name": "성포동 소규모학원가",
              "count": 60,
              "lat": 37.318971,
              "lng": 126.845099,
              "straight_m": 482,
              "walk_m": 602,
              "walk_min": 9,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "학현초등학교",
            "sido": "경기",
            "lat": 37.310841,
            "lng": 126.846918,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 760,
            "walk_m": 950,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "경일초등학교",
            "sido": "경기",
            "lat": 37.324112,
            "lng": 126.847582,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 799,
            "walk_m": 999,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [],
        "hospitals": [],
        "marts": [
          {
            "name": "롯데마트 안산점",
            "brand": "롯데마트",
            "sido": "경기",
            "lat": 37.317991,
            "lng": 126.846737,
            "straight_m": 308,
            "walk_m": 385,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ],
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
            "line": "신안산선",
            "station": "여의도~안산·시흥 구간",
            "sido": "경기",
            "status": "공사중",
            "target_open": "2026~2027년 목표",
            "note": "서남권 여의도 직결",
            "lat": 37.3175,
            "lng": 126.8385,
            "straight_km": 1.02
          }
        ]
      }
    },
    "rem-2026910330": {
      "apt_id": "rem-2026910330",
      "apt_name": "호반써밋 초량 (무순위)",
      "center_lat": 35.12247,
      "center_lng": 129.03867,
      "coord_source": "kakao_addr",
      "sido": "부산",
      "sigungu": "동구",
      "dong": "초량3동",
      "addr": "부산광역시 동구 초량3동 659번지 일원",
      "sale_price_84": 56300,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "부산경제진흥원 산단관리 사상지소",
        "drive_min": 16,
        "straight_km": 6.4,
        "lat": 35.145165,
        "lng": 128.97396,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "부산경제진흥원 산단관리 사상지소",
        "drive_min": 16,
        "straight_km": 6.4,
        "lat": 35.145165,
        "lng": 128.97396,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "D",
          "workers": 90000,
          "district": "동구",
          "note": "동구 약 9만명"
        },
        "transit": {
          "grade": "B",
          "note": "부산경제진흥원 산단관리 사상지소 자차 약 16분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "동이라메르아파트",
          "build_year": null,
          "lat": 35.122191,
          "lng": 129.039309,
          "straight_m": 66,
          "walk_m": 82,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "북항월드메르디앙그랑블루아파트",
          "build_year": null,
          "lat": 35.122051,
          "lng": 129.039503,
          "straight_m": 89,
          "walk_m": 111,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "초량베스티움센트럴베이아파트",
          "build_year": null,
          "lat": 35.123837,
          "lng": 129.038822,
          "straight_m": 153,
          "walk_m": 191,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "초량역",
            "sido": "부산",
            "lines": [
              "부산1호선"
            ],
            "is_transfer": false,
            "lat": 35.12053,
            "lng": 129.042661,
            "straight_m": 422,
            "walk_m": 528,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "부산역",
            "sido": "부산",
            "lines": [
              "부산1호선"
            ],
            "is_transfer": false,
            "lat": 35.114541,
            "lng": 129.039344,
            "straight_m": 884,
            "walk_m": 1105,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_rem-2026910330",
              "sido": "부산",
              "sigungu": "동구",
              "tier": "소규모",
              "name": "초량3동 소규모학원가",
              "count": 70,
              "lat": 35.122532,
              "lng": 129.039668,
              "straight_m": 91,
              "walk_m": 114,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "동일중앙초등학교",
            "sido": "부산",
            "lat": 35.124748,
            "lng": 129.037118,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 290,
            "walk_m": 362,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "초량초등학교",
            "sido": "부산",
            "lat": 35.116425,
            "lng": 129.036197,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 709,
            "walk_m": 886,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "부산중학교",
            "sido": "부산",
            "sigungu": "동구",
            "lat": 35.122228,
            "lng": 129.036868,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 166,
            "walk_m": 208,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "부산서중학교",
            "sido": "부산",
            "sigungu": "동구",
            "lat": 35.125413,
            "lng": 129.036338,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 390,
            "walk_m": 488,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "경남여자중학교",
            "sido": "부산",
            "sigungu": "동구",
            "lat": 35.123873,
            "lng": 129.042591,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 389,
            "walk_m": 486,
            "walk_min": 8,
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
        "caution_zones": [
          {
            "name": "초량3동 숙박·유흥 밀집구역",
            "count": 24,
            "lat": 35.11956,
            "lng": 129.040187,
            "straight_m": 352,
            "walk_m": 440,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ]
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
            "straight_km": 2.98
          }
        ]
      }
    },
    "rem-2026910323": {
      "apt_id": "rem-2026910323",
      "apt_name": "동탄신도시 금강펜테리움 6차 센트럴파크(A59BL)(4차) (무순위)",
      "center_lat": 37.17398,
      "center_lng": 127.13897,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "화성시 동탄구",
      "dong": "",
      "addr": "경기도 화성시 동탄구 동탄신리천로8길 46, 동탄신도시 금강펜테리움 6차 센트럴파크",
      "sale_price_84": 47000,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 100,
          "transfers": 2,
          "straight_km": 45.9,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 94,
          "transfers": 2,
          "straight_km": 43.1,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 83,
          "transfers": 2,
          "straight_km": 37.3,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "B",
          "workers": 225000,
          "district": "동탄구",
          "note": "동탄구 약 22만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 83분 · 부도심 약 94분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "금강펜테리움6차센트럴파크아파트",
          "build_year": null,
          "lat": 37.173411,
          "lng": 127.138977,
          "straight_m": 63,
          "walk_m": 79,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "제일풍경채퍼스티어아파트",
          "build_year": null,
          "lat": 37.176374,
          "lng": 127.139923,
          "straight_m": 279,
          "walk_m": 349,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "동탄파라곤3차아파트 (2027년02월예정)",
          "build_year": null,
          "lat": 37.171575,
          "lng": 127.140842,
          "straight_m": 315,
          "walk_m": 394,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
            "name": "다올초등학교",
            "sido": "경기",
            "lat": 37.175764,
            "lng": 127.138002,
            "students_per_class": 25.6,
            "students_per_class_source": "district_avg",
            "straight_m": 216,
            "walk_m": 270,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "화성신동초등학교",
            "sido": "경기",
            "lat": 37.174506,
            "lng": 127.130276,
            "students_per_class": 25.6,
            "students_per_class_source": "district_avg",
            "straight_m": 773,
            "walk_m": 966,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "화성바른초등학교",
            "sido": "경기",
            "lat": 37.18207,
            "lng": 127.139033,
            "students_per_class": 25.6,
            "students_per_class_source": "district_avg",
            "straight_m": 900,
            "walk_m": 1125,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "화성신동중학교",
            "sido": "경기",
            "sigungu": "화성시 동탄구",
            "lat": 37.174717,
            "lng": 127.131436,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 673,
            "walk_m": 841,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "바른중학교",
            "sido": "경기",
            "sigungu": "화성시 동탄구",
            "lat": 37.181891,
            "lng": 127.13785,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 885,
            "walk_m": 1106,
            "walk_min": 17,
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
        "transit_projects": []
      }
    },
    "rem-2026910324": {
      "apt_id": "rem-2026910324",
      "apt_name": "두산위브더제니스 센트럴 사하 (무순위)",
      "center_lat": 35.0829,
      "center_lng": 128.9721,
      "coord_source": "kakao_addr",
      "sido": "부산",
      "sigungu": "사하구",
      "dong": "장림동",
      "addr": "부산광역시 사하구 장림로 199 (장림동 1154번지)",
      "sale_price_84": 46000,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "신평장림산업단지사거리",
        "drive_min": 4,
        "straight_km": 0.7,
        "lat": 35.085457,
        "lng": 128.965002,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "신평장림산업단지사거리",
        "drive_min": 4,
        "straight_km": 0.7,
        "lat": 35.085457,
        "lng": 128.965002,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 130000,
          "district": "사하구",
          "note": "사하구 약 13만명"
        },
        "transit": {
          "grade": "A",
          "note": "신평장림산업단지사거리 자차 약 4분"
        },
        "school": {
          "grade": "D",
          "note": "1km 중학교 최고 73.1%"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "향나타워아파트",
          "build_year": null,
          "lat": 35.081299,
          "lng": 128.970993,
          "straight_m": 205,
          "walk_m": 256,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "나산리버빌아파트",
          "build_year": null,
          "lat": 35.080908,
          "lng": 128.971217,
          "straight_m": 236,
          "walk_m": 295,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "장림동일스위트아파트 (예정)",
          "build_year": null,
          "lat": 35.080559,
          "lng": 128.971333,
          "straight_m": 269,
          "walk_m": 336,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
            "lat": 35.081962,
            "lng": 128.977351,
            "straight_m": 489,
            "walk_m": 611,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "동매역",
            "sido": "부산",
            "lines": [
              "부산1호선"
            ],
            "is_transfer": false,
            "lat": 35.089756,
            "lng": 128.973526,
            "straight_m": 773,
            "walk_m": 966,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "신장림역",
            "sido": "부산",
            "lines": [
              "부산1호선"
            ],
            "is_transfer": false,
            "lat": 35.074743,
            "lng": 128.976593,
            "straight_m": 995,
            "walk_m": 1244,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_rem-2026910324",
              "sido": "부산",
              "sigungu": "사하구",
              "tier": "소규모",
              "name": "장림동 소규모학원가",
              "count": 46,
              "lat": 35.080911,
              "lng": 128.972231,
              "straight_m": 222,
              "walk_m": 278,
              "walk_min": 5,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "장림초등학교",
            "sido": "부산",
            "lat": 35.081897,
            "lng": 128.97581,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 356,
            "walk_m": 445,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "보림초등학교",
            "sido": "부산",
            "lat": 35.083984,
            "lng": 128.966919,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 487,
            "walk_m": 609,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "효림초등학교",
            "sido": "부산",
            "lat": 35.076126,
            "lng": 128.97375,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 768,
            "walk_m": 960,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "장림여자중학교",
            "sido": "부산",
            "sigungu": "사하구",
            "lat": 35.078576,
            "lng": 128.981391,
            "achievement_avg": 73.1,
            "grads": 148,
            "sci_cnt": 0,
            "foreign_cnt": 2,
            "jasago_cnt": 1,
            "special_total": 3,
            "straight_m": 973,
            "walk_m": 1216,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "롯데마트 사하점",
            "brand": "롯데마트",
            "sido": "부산",
            "lat": 35.084799,
            "lng": 128.971479,
            "straight_m": 219,
            "walk_m": 274,
            "walk_min": 5,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [],
        "caution_single": [
          {
            "name": "신평장림산업단지 공영주차장",
            "category": "산업단지",
            "sido": "부산",
            "lat": 35.088743,
            "lng": 128.973329,
            "straight_m": 659,
            "walk_m": 824,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "장림동 숙박·유흥 밀집구역",
            "count": 16,
            "lat": 35.080847,
            "lng": 128.968741,
            "straight_m": 381,
            "walk_m": 476,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "부산도시철도 사상~하단선",
            "station": "하단역(환승)",
            "sido": "부산",
            "status": "공사중",
            "target_open": "2026~2027년 목표",
            "note": "서부산 환승축",
            "lat": 35.1062,
            "lng": 128.9668,
            "straight_km": 2.63
          }
        ]
      }
    },
    "rem-2026910319": {
      "apt_id": "rem-2026910319",
      "apt_name": "남춘천 센트레빌 (무순위)",
      "center_lat": 37.87113,
      "center_lng": 127.72426,
      "coord_source": "kakao_addr",
      "sido": "강원",
      "sigungu": "춘천시",
      "dong": "효자동",
      "addr": "강원특별자치도 춘천시 효자동 681-12 일원",
      "sale_price_84": 62500,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "남춘천산업단지개발",
        "drive_min": 6,
        "straight_km": 1.5,
        "lat": 37.882279,
        "lng": 127.733509,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "남춘천산업단지개발",
        "drive_min": 6,
        "straight_km": 1.5,
        "lat": 37.882279,
        "lng": 127.733509,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 138000,
          "district": "춘천시",
          "note": "춘천시 약 14만명"
        },
        "transit": {
          "grade": "A",
          "note": "남춘천산업단지개발 자차 약 6분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "춘천롯데캐슬위너클래스아파트",
          "build_year": null,
          "lat": 37.87188,
          "lng": 127.722021,
          "straight_m": 213,
          "walk_m": 266,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "약사지구모아엘가센텀뷰아파트",
          "build_year": null,
          "lat": 37.873087,
          "lng": 127.724215,
          "straight_m": 218,
          "walk_m": 272,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "춘천쌍용더플래티넘스카이아파트 (2028년03월예정)",
          "build_year": null,
          "lat": 37.872447,
          "lng": 127.72501,
          "straight_m": 161,
          "walk_m": 201,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "남춘천역",
            "sido": "강원",
            "lines": [
              "경춘선"
            ],
            "is_transfer": false,
            "lat": 37.864047,
            "lng": 127.723851,
            "straight_m": 788,
            "walk_m": 985,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_rem-2026910319",
              "sido": "강원",
              "sigungu": "춘천시",
              "tier": "소규모",
              "name": "효자동 소규모학원가",
              "count": 83,
              "lat": 37.872147,
              "lng": 127.72272,
              "straight_m": 176,
              "walk_m": 220,
              "walk_min": 4,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "춘천초등학교",
            "sido": "강원",
            "lat": 37.874617,
            "lng": 127.721999,
            "students_per_class": 18.5,
            "students_per_class_source": "sido_avg",
            "straight_m": 436,
            "walk_m": 545,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "춘천교육대학교 부설초등학교",
            "sido": "강원",
            "lat": 37.869317,
            "lng": 127.731469,
            "students_per_class": 18.5,
            "students_per_class_source": "sido_avg",
            "straight_m": 664,
            "walk_m": 830,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "봉의초등학교",
            "sido": "강원",
            "lat": 37.87601,
            "lng": 127.729273,
            "students_per_class": 18.5,
            "students_per_class_source": "sido_avg",
            "straight_m": 699,
            "walk_m": 874,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "춘천중앙초등학교",
            "sido": "강원",
            "lat": 37.879226,
            "lng": 127.723845,
            "students_per_class": 18.5,
            "students_per_class_source": "sido_avg",
            "straight_m": 901,
            "walk_m": 1126,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "춘천중학교",
            "sido": "강원",
            "sigungu": "춘천시",
            "lat": 37.875225,
            "lng": 127.719227,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 634,
            "walk_m": 792,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "롯데마트 춘천점",
            "brand": "롯데마트",
            "sido": "강원",
            "lat": 37.868612,
            "lng": 127.718081,
            "straight_m": 610,
            "walk_m": 762,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "이마트 춘천점",
            "brand": "이마트",
            "sido": "강원",
            "lat": 37.86383,
            "lng": 127.718571,
            "straight_m": 953,
            "walk_m": 1191,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "효자동 숙박·유흥 밀집구역",
            "count": 20,
            "lat": 37.869618,
            "lng": 127.725491,
            "straight_m": 200,
            "walk_m": 250,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-B 춘천 연장",
            "station": "남춘천역(추진)",
            "sido": "강원",
            "status": "연장추진",
            "target_open": "2030년 이후",
            "note": "강원·춘천 수도권 급행 연계",
            "lat": 37.8641,
            "lng": 127.7238,
            "straight_km": 0.78
          },
          {
            "line": "동서고속화철도(춘천~속초)",
            "station": "춘천역(연계)",
            "sido": "강원",
            "status": "공사중",
            "target_open": "2027년 말 목표",
            "note": "용산~춘천~속초 KTX 직결",
            "lat": 37.8848,
            "lng": 127.7172,
            "straight_km": 1.64
          }
        ]
      }
    },
    "rem-2026910317": {
      "apt_id": "rem-2026910317",
      "apt_name": "형곡 센트럴 아테라 (무순위)",
      "center_lat": 36.11342,
      "center_lng": 128.33323,
      "coord_source": "kakao_addr",
      "sido": "경북",
      "sigungu": "구미시",
      "dong": "형곡동",
      "addr": "경상북도 구미시 형곡동 141-11번지 외 3필지",
      "sale_price_84": 38200,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "경북구미스마트그린산단 통합관제센터",
        "drive_min": 9,
        "straight_km": 2.9,
        "lat": 36.119192,
        "lng": 128.364348,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "경북구미스마트그린산단 통합관제센터",
        "drive_min": 9,
        "straight_km": 2.9,
        "lat": 36.119192,
        "lng": 128.364348,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "B",
          "workers": 225000,
          "district": "구미시",
          "note": "구미시 약 22만명"
        },
        "transit": {
          "grade": "A",
          "note": "경북구미스마트그린산단 통합관제센터 자차 약 9분"
        },
        "school": {
          "grade": "D",
          "note": "1km 중학교 최고 83.2%"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "우방타운3차아파트",
          "build_year": null,
          "lat": 36.114352,
          "lng": 128.33326,
          "straight_m": 104,
          "walk_m": 130,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "신화오페라하우스아파트",
          "build_year": null,
          "lat": 36.113421,
          "lng": 128.332169,
          "straight_m": 95,
          "walk_m": 119,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "정우16차아파트",
          "build_year": null,
          "lat": 36.114324,
          "lng": 128.331865,
          "straight_m": 159,
          "walk_m": 199,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_rem-2026910317",
              "sido": "경북",
              "sigungu": "구미시",
              "tier": "대형",
              "name": "형곡동 대형학원가",
              "count": 151,
              "lat": 36.113531,
              "lng": 128.332163,
              "straight_m": 97,
              "walk_m": 121,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "형일초등학교",
            "sido": "경북",
            "lat": 36.114538,
            "lng": 128.329963,
            "students_per_class": 19.6,
            "students_per_class_source": "sido_avg",
            "straight_m": 319,
            "walk_m": 399,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "형곡초등학교",
            "sido": "경북",
            "lat": 36.109414,
            "lng": 128.337703,
            "students_per_class": 19.6,
            "students_per_class_source": "sido_avg",
            "straight_m": 600,
            "walk_m": 750,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "형곡중학교",
            "sido": "경북",
            "sigungu": "구미시",
            "lat": 36.10639,
            "lng": 128.330945,
            "achievement_avg": 83.2,
            "grads": 225,
            "sci_cnt": 1,
            "foreign_cnt": 3,
            "jasago_cnt": 3,
            "special_total": 7,
            "straight_m": 808,
            "walk_m": 1010,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "차의과학대학교부속 구미차병원",
            "grade": "상급종합",
            "sido": "경북",
            "lat": 36.114564,
            "lng": 128.340514,
            "straight_m": 667,
            "walk_m": 834,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "형곡근린공원",
            "sido": "경북",
            "area_sqm": 100000,
            "lat": 36.113895,
            "lng": 128.335893,
            "straight_m": 245,
            "walk_m": 306,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "송정체육공원",
            "sido": "경북",
            "area_sqm": 100000,
            "lat": 36.119478,
            "lng": 128.341108,
            "straight_m": 977,
            "walk_m": 1221,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "형곡동 숙박·유흥 밀집구역",
            "count": 9,
            "lat": 36.112608,
            "lng": 128.337036,
            "straight_m": 354,
            "walk_m": 442,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ]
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
            "straight_km": 1.69
          }
        ]
      }
    },
    "rem-2026910316": {
      "apt_id": "rem-2026910316",
      "apt_name": "연산 센텀 월드메르디앙 (무순위)",
      "center_lat": 35.18694,
      "center_lng": 129.10652,
      "coord_source": "kakao_addr",
      "sido": "부산",
      "sigungu": "연제구",
      "dong": "연산동",
      "addr": "부산광역시 연제구 연산동 418-8(외1필지)",
      "sale_price_84": 42300,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "부산 첨단산업단지개발",
        "drive_min": 8,
        "straight_km": 2.4,
        "lat": 35.168586,
        "lng": 129.120144,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "부산 첨단산업단지개발",
        "drive_min": 8,
        "straight_km": 2.4,
        "lat": 35.168586,
        "lng": 129.120144,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 108000,
          "district": "연제구",
          "note": "연제구 약 11만명"
        },
        "transit": {
          "grade": "A",
          "note": "부산 첨단산업단지개발 자차 약 8분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "금광타워아파트",
          "build_year": null,
          "lat": 35.186531,
          "lng": 129.106871,
          "straight_m": 56,
          "walk_m": 70,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "센텀포시즌아파트",
          "build_year": null,
          "lat": 35.187439,
          "lng": 129.106855,
          "straight_m": 63,
          "walk_m": 79,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "동광아파트",
          "build_year": null,
          "lat": 35.187022,
          "lng": 129.105648,
          "straight_m": 80,
          "walk_m": 100,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_rem-2026910316",
              "sido": "부산",
              "sigungu": "연제구",
              "tier": "대형",
              "name": "연산동 대형학원가",
              "count": 178,
              "lat": 35.186859,
              "lng": 129.105619,
              "straight_m": 82,
              "walk_m": 102,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "과정초등학교",
            "sido": "부산",
            "lat": 35.187192,
            "lng": 129.109874,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 306,
            "walk_m": 382,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "연천초등학교",
            "sido": "부산",
            "lat": 35.186195,
            "lng": 129.100492,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 554,
            "walk_m": 692,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "안남초등학교",
            "sido": "부산",
            "lat": 35.191883,
            "lng": 129.108349,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 574,
            "walk_m": 718,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "토현초등학교",
            "sido": "부산",
            "lat": 35.181949,
            "lng": 129.11207,
            "students_per_class": 21.7,
            "students_per_class_source": "sido_avg",
            "straight_m": 750,
            "walk_m": 938,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "연천중학교",
            "sido": "부산",
            "sigungu": "연제구",
            "lat": 35.184361,
            "lng": 129.10145,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 543,
            "walk_m": 679,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "안락중학교",
            "sido": "부산",
            "sigungu": "연제구",
            "lat": 35.191404,
            "lng": 129.109346,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 559,
            "walk_m": 699,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "토현중학교",
            "sido": "부산",
            "sigungu": "연제구",
            "lat": 35.181466,
            "lng": 129.111538,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 761,
            "walk_m": 951,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "트레이더스 홀세일 클럽 연산점",
            "brand": "트레이더스",
            "sido": "부산",
            "lat": 35.184929,
            "lng": 129.111999,
            "straight_m": 546,
            "walk_m": 682,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "토곡근린공원",
            "sido": "부산",
            "area_sqm": 100000,
            "lat": 35.179797,
            "lng": 129.108967,
            "straight_m": 825,
            "walk_m": 1031,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "caution_single": [
          {
            "name": "수영하수처리장",
            "category": "환경기초시설",
            "sido": "부산",
            "lat": 35.188651,
            "lng": 129.113231,
            "straight_m": 639,
            "walk_m": 799,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "연산동 숙박·유흥 밀집구역",
            "count": 14,
            "lat": 35.185833,
            "lng": 129.106537,
            "straight_m": 123,
            "walk_m": 154,
            "walk_min": 3,
            "walk_source": "estimated"
          }
        ]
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
            "straight_km": 1.94
          },
          {
            "line": "만덕~센텀 도시고속화도로",
            "station": "센텀IC",
            "sido": "부산",
            "status": "공사중",
            "target_open": "2026년 개통목표",
            "note": "대심도 지하도로",
            "lat": 35.1785,
            "lng": 129.1252,
            "straight_km": 1.94
          }
        ]
      }
    },
    "rem-2026910314": {
      "apt_id": "rem-2026910314",
      "apt_name": "천왕역 모아엘가 트레뷰(12차) (무순위)",
      "center_lat": 37.48753,
      "center_lng": 126.83755,
      "coord_source": "kakao_addr",
      "sido": "서울",
      "sigungu": "구로구",
      "dong": "",
      "addr": "서울특별시 구로구 오리로 1165",
      "sale_price_84": 107600,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 39,
          "transfers": 1,
          "straight_km": 15.1,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 27,
          "transfers": 1,
          "straight_km": 8.5,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 43,
          "transfers": 1,
          "straight_km": 16.8,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "B",
          "workers": 242000,
          "district": "구로구",
          "note": "구로구 약 24만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 43분 · 부도심 약 27분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "우남빌라",
          "build_year": null,
          "lat": 37.488091,
          "lng": 126.838158,
          "straight_m": 82,
          "walk_m": 102,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "천왕이펜하우스1단지아파트",
          "build_year": null,
          "lat": 37.486099,
          "lng": 126.837387,
          "straight_m": 160,
          "walk_m": 200,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "남부아파트",
          "build_year": null,
          "lat": 37.488094,
          "lng": 126.838656,
          "straight_m": 116,
          "walk_m": 145,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "천왕역",
            "sido": "서울",
            "lines": [
              "7호선"
            ],
            "is_transfer": false,
            "lat": 37.486856,
            "lng": 126.838605,
            "straight_m": 120,
            "walk_m": 150,
            "walk_min": 3,
            "walk_source": "estimated"
          },
          {
            "name": "오류동역",
            "sido": "서울",
            "lines": [
              "1호선"
            ],
            "is_transfer": false,
            "lat": 37.494397,
            "lng": 126.844807,
            "straight_m": 997,
            "walk_m": 1246,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_rem-2026910314",
              "sido": "서울",
              "sigungu": "구로구",
              "tier": "대형",
              "name": "구로구 대형학원가",
              "count": 101,
              "lat": 37.488782,
              "lng": 126.839536,
              "straight_m": 224,
              "walk_m": 280,
              "walk_min": 5,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울오류남초등학교",
            "sido": "서울",
            "lat": 37.489685,
            "lng": 126.838499,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 254,
            "walk_m": 318,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "서울하늘숲초등학교",
            "sido": "서울",
            "lat": 37.484317,
            "lng": 126.841677,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 510,
            "walk_m": 638,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울천왕초등학교",
            "sido": "서울",
            "lat": 37.481603,
            "lng": 126.836996,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 661,
            "walk_m": 826,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "오남중학교",
            "sido": "서울",
            "sigungu": "구로구",
            "lat": 37.487179,
            "lng": 126.83707,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 58,
            "walk_m": 72,
            "walk_min": 2,
            "walk_source": "estimated"
          },
          {
            "name": "천왕중학교",
            "sido": "서울",
            "sigungu": "구로구",
            "lat": 37.482725,
            "lng": 126.837564,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 534,
            "walk_m": 668,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "봉화대근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.486162,
            "lng": 126.842337,
            "straight_m": 449,
            "walk_m": 561,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "천왕근린공원 천왕골지구",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.48261,
            "lng": 126.834671,
            "straight_m": 603,
            "walk_m": 754,
            "walk_min": 12,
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
    "rem-2026910321": {
      "apt_id": "rem-2026910321",
      "apt_name": "청라 아크원 푸르지오 (무순위)",
      "center_lat": 37.53657,
      "center_lng": 126.62005,
      "coord_source": "kakao_addr",
      "sido": "인천",
      "sigungu": "서해구",
      "dong": "청라동",
      "addr": "인천광역시 서해구 청라동 86-1번지 (청라국제업무단지 M5BL)",
      "sale_price_84": 92100,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 72,
          "transfers": 1,
          "straight_km": 31.6,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 62,
          "transfers": 1,
          "straight_km": 26.9,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 81,
          "transfers": 2,
          "straight_km": 36.2,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서해구",
          "note": "서해구 약 12만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 81분 · 부도심 약 62분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "청라모아미래도아파트",
          "build_year": null,
          "lat": 37.538603,
          "lng": 126.62059,
          "straight_m": 231,
          "walk_m": 289,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "청라국제업무단지센텀대광로제비앙아파트",
          "build_year": null,
          "lat": 37.538706,
          "lng": 126.622363,
          "straight_m": 313,
          "walk_m": 391,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "청라호반써밋아파트",
          "build_year": null,
          "lat": 37.537247,
          "lng": 126.625552,
          "straight_m": 491,
          "walk_m": 614,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_rem-2026910321",
              "sido": "인천",
              "sigungu": "서해구",
              "tier": "소규모",
              "name": "청라동 소규모학원가",
              "count": 56,
              "lat": 37.538734,
              "lng": 126.622483,
              "straight_m": 322,
              "walk_m": 402,
              "walk_min": 6,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [],
        "middle": [
          {
            "name": "인천경연초중학교",
            "sido": "인천",
            "sigungu": "서해구",
            "lat": 37.538397,
            "lng": 126.626114,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 572,
            "walk_m": 715,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "코스트코코리아 청라점",
            "brand": "코스트코",
            "sido": "인천",
            "lat": 37.539697,
            "lng": 126.617501,
            "straight_m": 414,
            "walk_m": 518,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "GS더프레시 청라호수공원점",
            "sido": "인천",
            "area_sqm": 100000,
            "lat": 37.539149,
            "lng": 126.622139,
            "straight_m": 341,
            "walk_m": 426,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "본죽&비빔밥cafe 인천청라호수공원점",
            "sido": "인천",
            "area_sqm": 100000,
            "lat": 37.533693,
            "lng": 126.627723,
            "straight_m": 748,
            "walk_m": 935,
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
        "transit_projects": []
      }
    },
    "rem-2026910315": {
      "apt_id": "rem-2026910315",
      "apt_name": "중앙하이츠 구성 플랫폼시티 (무순위)",
      "center_lat": 37.29659,
      "center_lng": 127.11775,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "용인시 기흥구",
      "dong": "마북동",
      "addr": "경기도 용인시 기흥구 마북동 298-1번지 일원",
      "sale_price_84": 85200,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 73,
          "transfers": 1,
          "straight_km": 32.4,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 69,
          "transfers": 1,
          "straight_km": 30.3,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 56,
          "transfers": 1,
          "straight_km": 23.8,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 178000,
          "district": "기흥구",
          "note": "기흥구 약 18만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 56분 · 부도심 약 69분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "구성역효성해링턴플레이스아파트",
          "build_year": null,
          "lat": 37.296923,
          "lng": 127.116355,
          "straight_m": 129,
          "walk_m": 161,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "힐스테이트구성아파트",
          "build_year": null,
          "lat": 37.297867,
          "lng": 127.119435,
          "straight_m": 206,
          "walk_m": 258,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "준아트빌366아파트",
          "build_year": null,
          "lat": 37.295181,
          "lng": 127.118085,
          "straight_m": 159,
          "walk_m": 199,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_rem-2026910315",
              "sido": "경기",
              "sigungu": "용인시 기흥구",
              "tier": "대형",
              "name": "마북동 대형학원가",
              "count": 158,
              "lat": 37.294879,
              "lng": 127.117204,
              "straight_m": 196,
              "walk_m": 245,
              "walk_min": 4,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "구성초등학교",
            "sido": "경기",
            "lat": 37.295757,
            "lng": 127.114809,
            "students_per_class": 24.2,
            "students_per_class_source": "district_avg",
            "straight_m": 276,
            "walk_m": 345,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "마성초등학교",
            "sido": "경기",
            "lat": 37.297312,
            "lng": 127.11307,
            "students_per_class": 24.2,
            "students_per_class_source": "district_avg",
            "straight_m": 422,
            "walk_m": 528,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "교동초등학교",
            "sido": "경기",
            "lat": 37.299884,
            "lng": 127.122467,
            "students_per_class": 24.2,
            "students_per_class_source": "district_avg",
            "straight_m": 555,
            "walk_m": 694,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "용인신릉초등학교",
            "sido": "경기",
            "lat": 37.290142,
            "lng": 127.11485,
            "students_per_class": 24.2,
            "students_per_class_source": "district_avg",
            "straight_m": 762,
            "walk_m": 952,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "구성중학교",
            "sido": "경기",
            "sigungu": "용인시 기흥구",
            "lat": 37.299974,
            "lng": 127.114454,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 476,
            "walk_m": 595,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "용인신릉중학교",
            "sido": "경기",
            "sigungu": "용인시 기흥구",
            "lat": 37.290335,
            "lng": 127.116036,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 712,
            "walk_m": 890,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "구성농협하나로마트",
            "brand": "하나로마트",
            "sido": "경기",
            "lat": 37.294251,
            "lng": 127.114026,
            "straight_m": 420,
            "walk_m": 525,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "마북근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.298044,
            "lng": 127.114493,
            "straight_m": 330,
            "walk_m": 412,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "마북2호근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.303327,
            "lng": 127.118439,
            "straight_m": 752,
            "walk_m": 940,
            "walk_min": 15,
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
    "rem-2026910320": {
      "apt_id": "rem-2026910320",
      "apt_name": "평택 고덕 우미 린 더 프리미어 (무순위)",
      "center_lat": 37.0435,
      "center_lng": 127.054,
      "coord_source": "fallback_district",
      "sido": "경기",
      "sigungu": "평택시",
      "dong": "",
      "addr": "경기도 평택시 고덕 국제화계획지구 내 Abc-33블록",
      "sale_price_84": 66800,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 124,
          "transfers": 2,
          "straight_km": 58.5,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 116,
          "transfers": 2,
          "straight_km": 54.4,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 109,
          "transfers": 2,
          "straight_km": 50.6,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "A",
          "workers": 345000,
          "district": "평택시",
          "note": "평택시 약 34만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 109분 · 부도심 약 116분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "제일풍경채장당센트럴아파트",
          "build_year": null,
          "lat": 37.0476,
          "lng": 127.055752,
          "straight_m": 482,
          "walk_m": 602,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "평택고덕어울림스퀘어아파트",
          "build_year": null,
          "lat": 37.04405,
          "lng": 127.04566,
          "straight_m": 743,
          "walk_m": 929,
          "walk_min": 14,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "제일하이빌1차아파트",
          "build_year": null,
          "lat": 37.048401,
          "lng": 127.058857,
          "straight_m": 695,
          "walk_m": 869,
          "walk_min": 13,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_rem-2026910320",
              "sido": "경기",
              "sigungu": "평택시",
              "tier": "소규모",
              "name": "평택시 소규모학원가",
              "count": 57,
              "lat": 37.046577,
              "lng": 127.05391,
              "straight_m": 342,
              "walk_m": 428,
              "walk_min": 7,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "장당초등학교",
            "sido": "경기",
            "lat": 37.050077,
            "lng": 127.057599,
            "students_per_class": 24.4,
            "students_per_class_source": "district_avg",
            "straight_m": 798,
            "walk_m": 998,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "율포초등학교",
            "sido": "경기",
            "lat": 37.042668,
            "lng": 127.043479,
            "students_per_class": 24.4,
            "students_per_class_source": "district_avg",
            "straight_m": 938,
            "walk_m": 1172,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "효명중학교",
            "sido": "경기",
            "sigungu": "평택시",
            "lat": 37.04947,
            "lng": 127.054878,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 668,
            "walk_m": 835,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "의료법인갈렌 의료재단",
            "grade": "종합병원",
            "sido": "경기",
            "lat": 37.048264,
            "lng": 127.057004,
            "straight_m": 593,
            "walk_m": 741,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "PMC박병원",
            "grade": "종합병원",
            "sido": "경기",
            "lat": 37.048267,
            "lng": 127.057006,
            "straight_m": 593,
            "walk_m": 741,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "홈플러스 송탄점",
            "brand": "홈플러스",
            "sido": "경기",
            "lat": 37.045027,
            "lng": 127.05943,
            "straight_m": 511,
            "walk_m": 639,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [],
        "caution_single": [
          {
            "name": "세븐일레븐 평택고덕산업단지점",
            "category": "산업단지",
            "sido": "경기",
            "lat": 37.044597,
            "lng": 127.052774,
            "straight_m": 163,
            "walk_m": 204,
            "walk_min": 4,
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
    "rem-2026910310": {
      "apt_id": "rem-2026910310",
      "apt_name": "계양신도시 카이브 유보라(AC3BL) (무순위)",
      "center_lat": 37.55469,
      "center_lng": 126.75302,
      "coord_source": "kakao_addr",
      "sido": "인천",
      "sigungu": "계양구",
      "dong": "동양동",
      "addr": "인천광역시 계양구 동양동 458-3번지 일원 (인천계양 테크노밸리 공공주택지구 AC3블록)",
      "sale_price_84": 82600,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 49,
          "transfers": 1,
          "straight_km": 19.8,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 40,
          "transfers": 1,
          "straight_km": 15.5,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 59,
          "transfers": 1,
          "straight_km": 25.0,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 105000,
          "district": "계양구",
          "note": "계양구 약 10만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 59분 · 부도심 약 40분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "계양신도시루시안트아파트 (2026년12월예정)",
          "build_year": null,
          "lat": 37.556132,
          "lng": 126.754699,
          "straight_m": 218,
          "walk_m": 272,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "인천계양테크노밸리A5블록아파트 (예정)",
          "build_year": null,
          "lat": 37.552637,
          "lng": 126.753559,
          "straight_m": 233,
          "walk_m": 291,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "인천계양A6블록아파트 (2029년06월예정)",
          "build_year": null,
          "lat": 37.552654,
          "lng": 126.756199,
          "straight_m": 360,
          "walk_m": 450,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "박촌역",
            "sido": "인천",
            "lines": [
              "인천1호선"
            ],
            "is_transfer": false,
            "lat": 37.553661,
            "lng": 126.745067,
            "straight_m": 710,
            "walk_m": 888,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": []
        },
        "elementary": [
          {
            "name": "인천당산초등학교",
            "sido": "인천",
            "lat": 37.558737,
            "lng": 126.759686,
            "students_per_class": 22.3,
            "students_per_class_source": "sido_avg",
            "straight_m": 740,
            "walk_m": 925,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "인천양촌초등학교",
            "sido": "인천",
            "lat": 37.550805,
            "lng": 126.744195,
            "students_per_class": 22.3,
            "students_per_class_source": "sido_avg",
            "straight_m": 890,
            "walk_m": 1112,
            "walk_min": 17,
            "walk_source": "estimated"
          },
          {
            "name": "인천소양초등학교",
            "sido": "인천",
            "lat": 37.556031,
            "lng": 126.742411,
            "students_per_class": 22.3,
            "students_per_class_source": "sido_avg",
            "straight_m": 947,
            "walk_m": 1184,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "인천양촌중학교",
            "sido": "인천",
            "sigungu": "계양구",
            "lat": 37.550378,
            "lng": 126.745065,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 850,
            "walk_m": 1062,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "계양농협하나로마트",
            "brand": "하나로마트",
            "sido": "인천",
            "lat": 37.553708,
            "lng": 126.744774,
            "straight_m": 735,
            "walk_m": 919,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "인천동양근린공원",
            "sido": "인천",
            "area_sqm": 100000,
            "lat": 37.561359,
            "lng": 126.760339,
            "straight_m": 983,
            "walk_m": 1229,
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
        "transit_projects": []
      }
    },
    "rem-2026910309": {
      "apt_id": "rem-2026910309",
      "apt_name": "계양신도시 카이브 유보라(AC4BL) (무순위)",
      "center_lat": 37.55405,
      "center_lng": 126.76171,
      "coord_source": "kakao_addr",
      "sido": "인천",
      "sigungu": "계양구",
      "dong": "동양동",
      "addr": "인천광역시 계양구 동양동 420-3번지 일원 (인천계양 테크노밸리 공공주택지구 AC4블록)",
      "sale_price_84": 82200,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 47,
          "transfers": 1,
          "straight_km": 19.0,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 39,
          "transfers": 1,
          "straight_km": 14.8,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 57,
          "transfers": 1,
          "straight_km": 24.3,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 105000,
          "district": "계양구",
          "note": "계양구 약 10만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 57분 · 부도심 약 39분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "인천계양지구A7아파트 (예정)",
          "build_year": null,
          "lat": 37.553065,
          "lng": 126.758193,
          "straight_m": 329,
          "walk_m": 411,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "인천계양A9아파트 (2029년02월예정)",
          "build_year": null,
          "lat": 37.556998,
          "lng": 126.765477,
          "straight_m": 467,
          "walk_m": 584,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "인천계양A4아파트 (예정)",
          "build_year": null,
          "lat": 37.55671,
          "lng": 126.759653,
          "straight_m": 347,
          "walk_m": 434,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
            "name": "인천당산초등학교",
            "sido": "인천",
            "lat": 37.558737,
            "lng": 126.759686,
            "students_per_class": 22.3,
            "students_per_class_source": "sido_avg",
            "straight_m": 551,
            "walk_m": 689,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "인천동양중학교",
            "sido": "인천",
            "sigungu": "계양구",
            "lat": 37.562535,
            "lng": 126.760783,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 947,
            "walk_m": 1184,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "인천동양근린공원",
            "sido": "인천",
            "area_sqm": 100000,
            "lat": 37.561359,
            "lng": 126.760339,
            "straight_m": 822,
            "walk_m": 1028,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "caution_single": [
          {
            "name": "굴포천 하수종말처리장",
            "category": "환경기초시설",
            "sido": "인천",
            "lat": 37.551024,
            "lng": 126.768436,
            "straight_m": 682,
            "walk_m": 852,
            "walk_min": 13,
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
    "rem-2026930049": {
      "apt_id": "rem-2026930049",
      "apt_name": "e편한세상 시흥장현 퍼스트베뉴 (무순위)",
      "center_lat": 37.36643,
      "center_lng": 126.80292,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "시흥시",
      "dong": "",
      "addr": "경기도 시흥시 장현천로155(시흥장현 공공주택지구 B-10블록)",
      "sale_price_84": 45700,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 63,
          "transfers": 1,
          "straight_km": 27.0,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 50,
          "transfers": 1,
          "straight_km": 20.3,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 58,
          "transfers": 1,
          "straight_km": 24.6,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "B",
          "workers": 265000,
          "district": "시흥시",
          "note": "시흥시 약 26만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 58분 · 부도심 약 50분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "시흥장현금강펜테리움센트럴파크아파트",
          "build_year": null,
          "lat": 37.367446,
          "lng": 126.803982,
          "straight_m": 147,
          "walk_m": 184,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "장현동원로얄듀크메트로포레아파트",
          "build_year": null,
          "lat": 37.366253,
          "lng": 126.800923,
          "straight_m": 178,
          "walk_m": 222,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "시흥장현제일풍경채센텀아파트",
          "build_year": null,
          "lat": 37.369614,
          "lng": 126.804682,
          "straight_m": 387,
          "walk_m": 484,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "시흥능곡역",
            "sido": "경기",
            "lines": [
              "서해선"
            ],
            "is_transfer": false,
            "lat": 37.369947,
            "lng": 126.808721,
            "straight_m": 645,
            "walk_m": 806,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_rem-2026930049",
              "sido": "경기",
              "sigungu": "시흥시",
              "tier": "소규모",
              "name": "시흥시 소규모학원가",
              "count": 77,
              "lat": 37.367782,
              "lng": 126.805415,
              "straight_m": 267,
              "walk_m": 334,
              "walk_min": 5,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "한여울초등학교",
            "sido": "경기",
            "lat": 37.365614,
            "lng": 126.805365,
            "students_per_class": 24.0,
            "students_per_class_source": "district_avg",
            "straight_m": 234,
            "walk_m": 292,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "시흥능곡초등학교",
            "sido": "경기",
            "lat": 37.365372,
            "lng": 126.812838,
            "students_per_class": 24.0,
            "students_per_class_source": "district_avg",
            "straight_m": 884,
            "walk_m": 1105,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "근린공원 출입구",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.365738,
            "lng": 126.809378,
            "straight_m": 576,
            "walk_m": 720,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "근린공원 출입구2",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.367726,
            "lng": 126.812768,
            "straight_m": 882,
            "walk_m": 1102,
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
        "transit_projects": []
      }
    },
    "rem-2026910313": {
      "apt_id": "rem-2026910313",
      "apt_name": "아크메르 동탄 99 (무순위)",
      "center_lat": 37.20268,
      "center_lng": 127.07002,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "화성시 동탄구",
      "dong": "반송동",
      "addr": "경기도 화성특례시 동탄구 반송동 99번지[동탄(1) M1-2-2블록]",
      "sale_price_84": 171400,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 90,
          "transfers": 2,
          "straight_km": 41.2,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 84,
          "transfers": 2,
          "straight_km": 37.7,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 74,
          "transfers": 1,
          "straight_km": 33.0,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "B",
          "workers": 225000,
          "district": "동탄구",
          "note": "동탄구 약 22만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 74분 · 부도심 약 84분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "동탄시범다은마을메타역롯데캐슬아파트",
          "build_year": null,
          "lat": 37.200959,
          "lng": 127.070045,
          "straight_m": 191,
          "walk_m": 239,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "동탄현대하이페리온아파트",
          "build_year": null,
          "lat": 37.202331,
          "lng": 127.071556,
          "straight_m": 141,
          "walk_m": 176,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "시범다은마을동탄삼성래미안아파트",
          "build_year": null,
          "lat": 37.200845,
          "lng": 127.068491,
          "straight_m": 245,
          "walk_m": 306,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_rem-2026910313",
              "sido": "경기",
              "sigungu": "화성시 동탄구",
              "tier": "대형",
              "name": "반송동 대형학원가",
              "count": 426,
              "lat": 37.202392,
              "lng": 127.071255,
              "straight_m": 114,
              "walk_m": 142,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "학동초등학교",
            "sido": "경기",
            "lat": 37.205373,
            "lng": 127.066134,
            "students_per_class": 25.6,
            "students_per_class_source": "district_avg",
            "straight_m": 456,
            "walk_m": 570,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "화성금곡초등학교",
            "sido": "경기",
            "lat": 37.198557,
            "lng": 127.066276,
            "students_per_class": 25.6,
            "students_per_class_source": "district_avg",
            "straight_m": 566,
            "walk_m": 708,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "솔빛초등학교",
            "sido": "경기",
            "lat": 37.196783,
            "lng": 127.073858,
            "students_per_class": 25.6,
            "students_per_class_source": "district_avg",
            "straight_m": 739,
            "walk_m": 924,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "석우초등학교",
            "sido": "경기",
            "lat": 37.20934,
            "lng": 127.068278,
            "students_per_class": 25.6,
            "students_per_class_source": "district_avg",
            "straight_m": 756,
            "walk_m": 945,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "석우중학교",
            "sido": "경기",
            "sigungu": "화성시 동탄구",
            "lat": 37.208171,
            "lng": 127.070259,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 611,
            "walk_m": 764,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "솔빛중학교",
            "sido": "경기",
            "sigungu": "화성시 동탄구",
            "lat": 37.196153,
            "lng": 127.072312,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 754,
            "walk_m": 942,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "노작호수공원 생태통로",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.205434,
            "lng": 127.078859,
            "straight_m": 841,
            "walk_m": 1051,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "반석산근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.201379,
            "lng": 127.07935,
            "straight_m": 839,
            "walk_m": 1049,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "caution_single": [
          {
            "name": "대한산업개발주식회사/새강마을휴먼시아5-2단지아파트 전기차충전소",
            "category": "산업단지",
            "sido": "경기",
            "lat": 37.19495,
            "lng": 127.067612,
            "straight_m": 886,
            "walk_m": 1108,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "반송동 숙박·유흥 밀집구역",
            "count": 54,
            "lat": 37.20201,
            "lng": 127.072786,
            "straight_m": 256,
            "walk_m": 320,
            "walk_min": 5,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "rem-2026910312": {
      "apt_id": "rem-2026910312",
      "apt_name": "아크메르 동탄 95 (무순위)",
      "center_lat": 37.20472,
      "center_lng": 127.07045,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "화성시 동탄구",
      "dong": "반송동",
      "addr": "경기도 화성특례시 동탄구 반송동 95번지[동탄(1) M1-1-2블록]",
      "sale_price_84": 171200,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 90,
          "transfers": 2,
          "straight_km": 41.0,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 83,
          "transfers": 2,
          "straight_km": 37.5,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 74,
          "transfers": 1,
          "straight_km": 32.8,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "B",
          "workers": 225000,
          "district": "동탄구",
          "note": "동탄구 약 22만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 74분 · 부도심 약 83분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "동탄위버폴리스아파트",
          "build_year": null,
          "lat": 37.204623,
          "lng": 127.07204,
          "straight_m": 141,
          "walk_m": 176,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "시범한빛마을동탄아이파크아파트",
          "build_year": null,
          "lat": 37.206578,
          "lng": 127.070312,
          "straight_m": 207,
          "walk_m": 259,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "동탄파라곤아파트",
          "build_year": null,
          "lat": 37.204,
          "lng": 127.072094,
          "straight_m": 166,
          "walk_m": 208,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_rem-2026910312",
              "sido": "경기",
              "sigungu": "화성시 동탄구",
              "tier": "대형",
              "name": "반송동 대형학원가",
              "count": 387,
              "lat": 37.20477,
              "lng": 127.071573,
              "straight_m": 100,
              "walk_m": 125,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "학동초등학교",
            "sido": "경기",
            "lat": 37.205373,
            "lng": 127.066134,
            "students_per_class": 25.6,
            "students_per_class_source": "district_avg",
            "straight_m": 389,
            "walk_m": 486,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "석우초등학교",
            "sido": "경기",
            "lat": 37.20934,
            "lng": 127.068278,
            "students_per_class": 25.6,
            "students_per_class_source": "district_avg",
            "straight_m": 549,
            "walk_m": 686,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "화성금곡초등학교",
            "sido": "경기",
            "lat": 37.198557,
            "lng": 127.066276,
            "students_per_class": 25.6,
            "students_per_class_source": "district_avg",
            "straight_m": 779,
            "walk_m": 974,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "예당초등학교",
            "sido": "경기",
            "lat": 37.210613,
            "lng": 127.07524,
            "students_per_class": 25.6,
            "students_per_class_source": "district_avg",
            "straight_m": 781,
            "walk_m": 976,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "석우중학교",
            "sido": "경기",
            "sigungu": "화성시 동탄구",
            "lat": 37.208171,
            "lng": 127.070259,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 384,
            "walk_m": 480,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "예당중학교",
            "sido": "경기",
            "sigungu": "화성시 동탄구",
            "lat": 37.208117,
            "lng": 127.0791,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 854,
            "walk_m": 1068,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "솔빛중학교",
            "sido": "경기",
            "sigungu": "화성시 동탄구",
            "lat": 37.196153,
            "lng": 127.072312,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 967,
            "walk_m": 1209,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "노작호수공원 생태통로",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.205434,
            "lng": 127.078859,
            "straight_m": 749,
            "walk_m": 936,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "노작호수공원 관리사무소",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.206674,
            "lng": 127.078929,
            "straight_m": 782,
            "walk_m": 978,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "반송동 숙박·유흥 밀집구역",
            "count": 61,
            "lat": 37.20473,
            "lng": 127.073316,
            "straight_m": 254,
            "walk_m": 318,
            "walk_min": 5,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "rem-2026910322": {
      "apt_id": "rem-2026910322",
      "apt_name": "청계 노르웨이숲(15차) (무순위)",
      "center_lat": 37.56954,
      "center_lng": 127.02042,
      "coord_source": "kakao_addr",
      "sido": "서울",
      "sigungu": "중구",
      "dong": "황학동",
      "addr": "서울특별시 중구 황학동 1756번지 일원",
      "sale_price_84": 74800,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 18,
          "transfers": 0,
          "straight_km": 3.9,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 30,
          "transfers": 1,
          "straight_km": 10.0,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 26,
          "transfers": 1,
          "straight_km": 8.0,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "A",
          "workers": 388000,
          "district": "중구",
          "note": "중구 약 39만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 26분 · 부도심 약 18분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "골드캐슬II아파트",
          "build_year": null,
          "lat": 37.569855,
          "lng": 127.020505,
          "straight_m": 36,
          "walk_m": 45,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "청계리버팰리스아파트",
          "build_year": null,
          "lat": 37.569745,
          "lng": 127.020742,
          "straight_m": 36,
          "walk_m": 45,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "청계랜드힐아파트",
          "build_year": null,
          "lat": 37.569888,
          "lng": 127.021204,
          "straight_m": 79,
          "walk_m": 99,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "신당역",
            "sido": "서울",
            "lines": [
              "2호선",
              "6호선"
            ],
            "is_transfer": true,
            "lat": 37.565673,
            "lng": 127.019478,
            "straight_m": 438,
            "walk_m": 548,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "동묘앞역",
            "sido": "서울",
            "lines": [
              "6호선",
              "1호선"
            ],
            "is_transfer": true,
            "lat": 37.572172,
            "lng": 127.015726,
            "straight_m": 507,
            "walk_m": 634,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "신설동역",
            "sido": "서울",
            "lines": [
              "2호선",
              "1호선",
              "우이신설선"
            ],
            "is_transfer": true,
            "lat": 37.574805,
            "lng": 127.024918,
            "straight_m": 707,
            "walk_m": 884,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "동대문역",
            "sido": "서울",
            "lines": [
              "1호선",
              "4호선"
            ],
            "is_transfer": true,
            "lat": 37.571669,
            "lng": 127.010634,
            "straight_m": 894,
            "walk_m": 1118,
            "walk_min": 17,
            "walk_source": "estimated"
          },
          {
            "name": "상왕십리역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.564437,
            "lng": 127.029272,
            "straight_m": 965,
            "walk_m": 1206,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_rem-2026910322",
              "sido": "서울",
              "sigungu": "중구",
              "tier": "대형",
              "name": "황학동 대형학원가",
              "count": 153,
              "lat": 37.569795,
              "lng": 127.02151,
              "straight_m": 100,
              "walk_m": 125,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울광희초등학교",
            "sido": "서울",
            "lat": 37.567587,
            "lng": 127.015023,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 523,
            "walk_m": 654,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울신당초등학교",
            "sido": "서울",
            "lat": 37.564056,
            "lng": 127.02386,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 681,
            "walk_m": 851,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "서울숭신초등학교",
            "sido": "서울",
            "lat": 37.56774,
            "lng": 127.027963,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 694,
            "walk_m": 868,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "서울창신초등학교",
            "sido": "서울",
            "lat": 37.576014,
            "lng": 127.014295,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 900,
            "walk_m": 1125,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "한양중학교",
            "sido": "서울",
            "sigungu": "중구",
            "lat": 37.565735,
            "lng": 127.010862,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 943,
            "walk_m": 1179,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "베스티안서울병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.565102,
            "lng": 127.028014,
            "straight_m": 832,
            "walk_m": 1040,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "이마트 청계천점",
            "brand": "이마트",
            "sido": "서울",
            "lat": 37.571348,
            "lng": 127.0218,
            "straight_m": 235,
            "walk_m": 294,
            "walk_min": 5,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "숭인근린공원 입구",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.575558,
            "lng": 127.016964,
            "straight_m": 735,
            "walk_m": 919,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "숭인근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.577156,
            "lng": 127.018,
            "straight_m": 873,
            "walk_m": 1091,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "황학동 숙박·유흥 밀집구역",
            "count": 33,
            "lat": 37.569229,
            "lng": 127.019086,
            "straight_m": 123,
            "walk_m": 154,
            "walk_min": 3,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-B",
            "station": "청량리역",
            "sido": "서울",
            "status": "착공확정",
            "target_open": "2030년 목표",
            "note": "동북권 광역환승 허브",
            "lat": 37.5802,
            "lng": 127.0468,
            "straight_km": 2.61
          }
        ]
      }
    },
    "apt-2026000636": {
      "apt_id": "apt-2026000636",
      "apt_name": "진위역 서희스타힐스 더 파크뷰(조합원 취소분)",
      "center_lat": 37.12549,
      "center_lng": 127.0686,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "평택시",
      "dong": "진위면",
      "addr": "경기도 평택시 진위면 갈곶리 239-60번지 일원",
      "sale_price_84": 64100,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 107,
          "transfers": 2,
          "straight_km": 49.6,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 100,
          "transfers": 2,
          "straight_km": 45.9,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 91,
          "transfers": 2,
          "straight_km": 41.6,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "A",
          "workers": 345000,
          "district": "평택시",
          "note": "평택시 약 34만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 91분 · 부도심 약 100분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "한일아파트",
          "build_year": 1996,
          "lat": 37.126405,
          "lng": 127.070073,
          "straight_m": 166,
          "walk_m": 208,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 19000,
            "latest_jeonse": 15000,
            "latest_jeonse_ratio": 78.9,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 45100,
            "diff_pct": 237.4,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "힐스테이트오산더퍼스트아파트",
          "build_year": null,
          "lat": 37.127829,
          "lng": 127.071299,
          "straight_m": 353,
          "walk_m": 441,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "동부아파트",
          "build_year": null,
          "lat": 37.129123,
          "lng": 127.06906,
          "straight_m": 406,
          "walk_m": 508,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
            "name": "갈곶초등학교",
            "sido": "경기",
            "lat": 37.12563,
            "lng": 127.072033,
            "students_per_class": 24.4,
            "students_per_class_source": "district_avg",
            "straight_m": 305,
            "walk_m": 381,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "오산대원초등학교",
            "sido": "경기",
            "lat": 37.130373,
            "lng": 127.071272,
            "students_per_class": 24.4,
            "students_per_class_source": "district_avg",
            "straight_m": 592,
            "walk_m": 740,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "middle": [],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "진위제2산단근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.124757,
            "lng": 127.077816,
            "straight_m": 821,
            "walk_m": 1026,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "원동제2근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.132641,
            "lng": 127.074536,
            "straight_m": 954,
            "walk_m": 1192,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "caution_single": [
          {
            "name": "평택진위2일반산업단지",
            "category": "산업단지",
            "sido": "경기",
            "lat": 37.122371,
            "lng": 127.072736,
            "straight_m": 505,
            "walk_m": 631,
            "walk_min": 10,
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
    "rem-2026910329": {
      "apt_id": "rem-2026910329",
      "apt_name": "구미 파크원 데시앙 (무순위)",
      "center_lat": 36.14851,
      "center_lng": 128.32956,
      "coord_source": "kakao_addr",
      "sido": "경북",
      "sigungu": "구미시",
      "dong": "도량동",
      "addr": "경상북도 구미시 도량동 산40-4번지 일원",
      "sale_price_84": 59800,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "금오테크노밸리",
        "drive_min": 12,
        "straight_km": 4.5,
        "lat": 36.119982,
        "lng": 128.364569,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "금오테크노밸리",
        "drive_min": 12,
        "straight_km": 4.5,
        "lat": 36.119982,
        "lng": 128.364569,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "B",
          "workers": 225000,
          "district": "구미시",
          "note": "구미시 약 22만명"
        },
        "transit": {
          "grade": "A",
          "note": "금오테크노밸리 자차 약 12분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "대경하이츠아파트",
          "build_year": null,
          "lat": 36.147654,
          "lng": 128.331944,
          "straight_m": 234,
          "walk_m": 292,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "원호한누리타운3단지아파트",
          "build_year": 1997,
          "lat": 36.151288,
          "lng": 128.331583,
          "straight_m": 358,
          "walk_m": 448,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 10000,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 49800,
            "diff_pct": 498.0,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "길우맨션",
          "build_year": null,
          "lat": 36.145468,
          "lng": 128.33059,
          "straight_m": 351,
          "walk_m": 439,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_rem-2026910329",
              "sido": "경북",
              "sigungu": "구미시",
              "tier": "소규모",
              "name": "도량동 소규모학원가",
              "count": 88,
              "lat": 36.15009,
              "lng": 128.330765,
              "straight_m": 206,
              "walk_m": 258,
              "walk_min": 4,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "문장초등학교",
            "sido": "경북",
            "lat": 36.148702,
            "lng": 128.332735,
            "students_per_class": 19.6,
            "students_per_class_source": "sido_avg",
            "straight_m": 286,
            "walk_m": 358,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "원호초등학교",
            "sido": "경북",
            "lat": 36.154352,
            "lng": 128.331884,
            "students_per_class": 19.6,
            "students_per_class_source": "sido_avg",
            "straight_m": 682,
            "walk_m": 852,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "도산초등학교",
            "sido": "경북",
            "lat": 36.142736,
            "lng": 128.332758,
            "students_per_class": 19.6,
            "students_per_class_source": "sido_avg",
            "straight_m": 703,
            "walk_m": 879,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "야은초등학교",
            "sido": "경북",
            "lat": 36.148466,
            "lng": 128.321518,
            "students_per_class": 19.6,
            "students_per_class_source": "sido_avg",
            "straight_m": 722,
            "walk_m": 902,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "구미중학교",
            "sido": "경북",
            "sigungu": "구미시",
            "lat": 36.147623,
            "lng": 128.329948,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 105,
            "walk_m": 131,
            "walk_min": 2,
            "walk_source": "estimated"
          },
          {
            "name": "도송중학교",
            "sido": "경북",
            "sigungu": "구미시",
            "lat": 36.147697,
            "lng": 128.320638,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 806,
            "walk_m": 1008,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "고아농협하나로마트 원호점",
            "brand": "하나로마트",
            "sido": "경북",
            "lat": 36.152059,
            "lng": 128.329363,
            "straight_m": 395,
            "walk_m": 494,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "원호근린공원",
            "sido": "경북",
            "area_sqm": 100000,
            "lat": 36.14964,
            "lng": 128.332158,
            "straight_m": 265,
            "walk_m": 331,
            "walk_min": 5,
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
            "straight_km": 2.23
          }
        ]
      }
    },
    "urb-2026950104": {
      "apt_id": "urb-2026950104",
      "apt_name": "선유 노블레르",
      "center_lat": 37.54063,
      "center_lng": 126.89028,
      "coord_source": "kakao_addr",
      "sido": "서울",
      "sigungu": "영등포구",
      "dong": "",
      "addr": "서울특별시 영등포구 양평동6가 2-1",
      "sale_price_84": 59700,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 26,
          "transfers": 1,
          "straight_km": 8.1,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 17,
          "transfers": 0,
          "straight_km": 3.7,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 35,
          "transfers": 1,
          "straight_km": 13.0,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "A",
          "workers": 435000,
          "district": "영등포구",
          "note": "영등포구 약 44만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 35분 · 부도심 약 17분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "양평동한신아파트",
          "build_year": null,
          "lat": 37.540116,
          "lng": 126.892105,
          "straight_m": 171,
          "walk_m": 214,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "동양아파트",
          "build_year": null,
          "lat": 37.542529,
          "lng": 126.889675,
          "straight_m": 218,
          "walk_m": 272,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "동보아파트",
          "build_year": null,
          "lat": 37.537944,
          "lng": 126.890796,
          "straight_m": 302,
          "walk_m": 378,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "선유도역",
            "sido": "서울",
            "lines": [
              "9호선"
            ],
            "is_transfer": false,
            "lat": 37.538159,
            "lng": 126.893334,
            "straight_m": 385,
            "walk_m": 481,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "신목동역",
            "sido": "서울",
            "lines": [
              "9호선"
            ],
            "is_transfer": false,
            "lat": 37.544288,
            "lng": 126.883096,
            "straight_m": 753,
            "walk_m": 941,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_urb-2026950104",
              "sido": "서울",
              "sigungu": "영등포구",
              "tier": "대형",
              "name": "영등포구 대형학원가",
              "count": 116,
              "lat": 37.539535,
              "lng": 126.892647,
              "straight_m": 242,
              "walk_m": 302,
              "walk_min": 5,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울당산초등학교",
            "sido": "서울",
            "lat": 37.539601,
            "lng": 126.896468,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 557,
            "walk_m": 696,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "서울목원초등학교",
            "sido": "서울",
            "lat": 37.542943,
            "lng": 126.882455,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 736,
            "walk_m": 920,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "서울선유초등학교",
            "sido": "서울",
            "lat": 37.532876,
            "lng": 126.892776,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 890,
            "walk_m": 1112,
            "walk_min": 17,
            "walk_source": "estimated"
          },
          {
            "name": "서울경인초등학교",
            "sido": "서울",
            "lat": 37.533072,
            "lng": 126.886354,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 909,
            "walk_m": 1136,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "양정중학교",
            "sido": "서울",
            "sigungu": "영등포구",
            "lat": 37.535401,
            "lng": 126.886911,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 653,
            "walk_m": 816,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "월촌중학교",
            "sido": "서울",
            "sigungu": "영등포구",
            "lat": 37.537924,
            "lng": 126.882884,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 718,
            "walk_m": 898,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "선유중학교",
            "sido": "서울",
            "sigungu": "영등포구",
            "lat": 37.533062,
            "lng": 126.894477,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 919,
            "walk_m": 1149,
            "walk_min": 18,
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
        "transit_projects": []
      }
    },
    "urb-2026950102": {
      "apt_id": "urb-2026950102",
      "apt_name": "왕십리역 어반홈스 A동",
      "center_lat": 37.56335,
      "center_lng": 127.03485,
      "coord_source": "kakao_addr",
      "sido": "서울",
      "sigungu": "성동구",
      "dong": "도선동",
      "addr": "서울특별시 성동구 도선동 114,115번지",
      "sale_price_84": 57000,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 20,
          "transfers": 0,
          "straight_km": 5.1,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 31,
          "transfers": 1,
          "straight_km": 10.8,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 24,
          "transfers": 1,
          "straight_km": 7.3,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "B",
          "workers": 205000,
          "district": "성동구",
          "note": "성동구 약 20만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 24분 · 부도심 약 20분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "성동삼성쉐르빌아파트",
          "build_year": null,
          "lat": 37.564394,
          "lng": 127.034939,
          "straight_m": 116,
          "walk_m": 145,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "THE청아진아파트",
          "build_year": null,
          "lat": 37.565112,
          "lng": 127.034795,
          "straight_m": 196,
          "walk_m": 245,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "상왕십리역청년주택아파트 (2027년05월예정)",
          "build_year": null,
          "lat": 37.563553,
          "lng": 127.032328,
          "straight_m": 223,
          "walk_m": 279,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "왕십리역",
            "sido": "서울",
            "lines": [
              "5호선",
              "2호선",
              "경의중앙선",
              "수인분당선"
            ],
            "is_transfer": true,
            "lat": 37.56204,
            "lng": 127.037331,
            "straight_m": 263,
            "walk_m": 329,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "상왕십리역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.564437,
            "lng": 127.029272,
            "straight_m": 506,
            "walk_m": 632,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "마장역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.566139,
            "lng": 127.042985,
            "straight_m": 781,
            "walk_m": 976,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "행당역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.557364,
            "lng": 127.029512,
            "straight_m": 815,
            "walk_m": 1019,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_urb-2026950102",
              "sido": "서울",
              "sigungu": "성동구",
              "tier": "대형",
              "name": "도선동 대형학원가",
              "count": 263,
              "lat": 37.562342,
              "lng": 127.034308,
              "straight_m": 122,
              "walk_m": 152,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울무학초등학교",
            "sido": "서울",
            "lat": 37.563263,
            "lng": 127.029645,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 459,
            "walk_m": 574,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "서울동명초등학교",
            "sido": "서울",
            "lat": 37.568873,
            "lng": 127.035584,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 618,
            "walk_m": 772,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "서울행당초등학교",
            "sido": "서울",
            "lat": 37.556548,
            "lng": 127.034636,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 757,
            "walk_m": 946,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "서울숭신초등학교",
            "sido": "서울",
            "lat": 37.56774,
            "lng": 127.027963,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 779,
            "walk_m": 974,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "동마중학교",
            "sido": "서울",
            "sigungu": "성동구",
            "lat": 37.562702,
            "lng": 127.039936,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 454,
            "walk_m": 568,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "무학중학교",
            "sido": "서울",
            "sigungu": "성동구",
            "lat": 37.557626,
            "lng": 127.032052,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 683,
            "walk_m": 854,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "한양대학교사범대학부속중학교",
            "sido": "서울",
            "sigungu": "성동구",
            "lat": 37.561702,
            "lng": 127.043245,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 762,
            "walk_m": 952,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "베스티안서울병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.565102,
            "lng": 127.028014,
            "straight_m": 633,
            "walk_m": 791,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "이마트 왕십리점",
            "brand": "이마트",
            "sido": "서울",
            "lat": 37.561704,
            "lng": 127.038736,
            "straight_m": 388,
            "walk_m": 485,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "롯데마트 행당역점",
            "brand": "롯데마트",
            "sido": "서울",
            "lat": 37.55656,
            "lng": 127.028769,
            "straight_m": 926,
            "walk_m": 1158,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "행당근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.557493,
            "lng": 127.036237,
            "straight_m": 663,
            "walk_m": 829,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "무학봉근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.562547,
            "lng": 127.026164,
            "straight_m": 771,
            "walk_m": 964,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "도선동 숙박·유흥 밀집구역",
            "count": 44,
            "lat": 37.562996,
            "lng": 127.034682,
            "straight_m": 42,
            "walk_m": 52,
            "walk_min": 1,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-B",
            "station": "청량리역",
            "sido": "서울",
            "status": "착공확정",
            "target_open": "2030년 목표",
            "note": "동북권 광역환승 허브",
            "lat": 37.5802,
            "lng": 127.0468,
            "straight_km": 2.15
          }
        ]
      }
    },
    "urb-2026950101": {
      "apt_id": "urb-2026950101",
      "apt_name": "에르노 플레이스 위례",
      "center_lat": 37.45836,
      "center_lng": 127.14799,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "성남시 수정구",
      "dong": "복정동",
      "addr": "경기도 성남시 수정구 복정1 공공주택지구 업무1-2BL(복정동 195, 196, 197번지 일원)",
      "sale_price_84": 139100,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 47,
          "transfers": 1,
          "straight_km": 19.2,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 51,
          "transfers": 1,
          "straight_km": 21.0,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 32,
          "transfers": 1,
          "straight_km": 11.5,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 102000,
          "district": "수정구",
          "note": "수정구 약 10만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 32분 · 부도심 약 47분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "남위례역수자인더퍼스트아파트",
          "build_year": null,
          "lat": 37.459417,
          "lng": 127.144083,
          "straight_m": 364,
          "walk_m": 455,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "위례포레스트사랑으로부영아파트",
          "build_year": null,
          "lat": 37.461945,
          "lng": 127.14554,
          "straight_m": 454,
          "walk_m": 568,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "산성역포레스티아아파트",
          "build_year": null,
          "lat": 37.455152,
          "lng": 127.148816,
          "straight_m": 364,
          "walk_m": 455,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "산성역",
            "sido": "경기",
            "lines": [
              "8호선"
            ],
            "is_transfer": false,
            "lat": 37.456881,
            "lng": 127.149942,
            "straight_m": 238,
            "walk_m": 298,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "남위례역",
            "sido": "경기",
            "lines": [
              "8호선"
            ],
            "is_transfer": false,
            "lat": 37.462723,
            "lng": 127.139351,
            "straight_m": 904,
            "walk_m": 1130,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_urb-2026950101",
              "sido": "경기",
              "sigungu": "성남시 수정구",
              "tier": "소규모",
              "name": "복정동 소규모학원가",
              "count": 43,
              "lat": 37.45466,
              "lng": 127.148561,
              "straight_m": 414,
              "walk_m": 518,
              "walk_min": 8,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "위례해솔초등학교",
            "sido": "경기",
            "lat": 37.460464,
            "lng": 127.139784,
            "students_per_class": 23.5,
            "students_per_class_source": "district_avg",
            "straight_m": 761,
            "walk_m": 951,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "성남북초등학교",
            "sido": "경기",
            "lat": 37.45155,
            "lng": 127.151379,
            "students_per_class": 23.5,
            "students_per_class_source": "district_avg",
            "straight_m": 814,
            "walk_m": 1018,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "위례한빛초등학교",
            "sido": "경기",
            "lat": 37.465831,
            "lng": 127.147144,
            "students_per_class": 23.5,
            "students_per_class_source": "district_avg",
            "straight_m": 834,
            "walk_m": 1042,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "성남신흥초등학교",
            "sido": "경기",
            "lat": 37.450613,
            "lng": 127.143422,
            "students_per_class": 23.5,
            "students_per_class_source": "district_avg",
            "straight_m": 951,
            "walk_m": 1189,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창성중학교",
            "sido": "경기",
            "sigungu": "성남시 수정구",
            "lat": 37.460734,
            "lng": 127.153539,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 556,
            "walk_m": 695,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "성남문원중학교",
            "sido": "경기",
            "sigungu": "성남시 수정구",
            "lat": 37.461144,
            "lng": 127.157267,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 875,
            "walk_m": 1094,
            "walk_min": 17,
            "walk_source": "estimated"
          },
          {
            "name": "상원여자중학교",
            "sido": "경기",
            "sigungu": "성남시 수정구",
            "lat": 37.457027,
            "lng": 127.158077,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 903,
            "walk_m": 1129,
            "walk_min": 17,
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
            "line": "위례신사선·위례삼동선",
            "station": "을지대·신구대역(추진)",
            "sido": "경기",
            "status": "예타·추진중",
            "target_open": "2030년대 목표",
            "note": "위례~성남 원도심~광주 삼동",
            "lat": 37.4608,
            "lng": 127.1642,
            "straight_km": 1.46
          }
        ]
      }
    },
    "urb-2026950100": {
      "apt_id": "urb-2026950100",
      "apt_name": "호반써밋 에디션 위례",
      "center_lat": 37.48855,
      "center_lng": 127.15755,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "하남시",
      "dong": "학암동",
      "addr": "경기도 하남시 학암동 648, 648-1 일원 (위례택지개발지구 일반상업용지 9-1, 9-2BL)",
      "sale_price_84": 175200,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 45,
          "transfers": 1,
          "straight_km": 18.1,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 51,
          "transfers": 1,
          "straight_km": 20.9,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 32,
          "transfers": 1,
          "straight_km": 11.5,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 145000,
          "district": "하남시",
          "note": "하남시 약 14만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 32분 · 부도심 약 45분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "위례로제비앙아파트",
          "build_year": null,
          "lat": 37.486839,
          "lng": 127.158522,
          "straight_m": 209,
          "walk_m": 261,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "힐스테이트센트럴위례아파트",
          "build_year": null,
          "lat": 37.486405,
          "lng": 127.154581,
          "straight_m": 354,
          "walk_m": 442,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "위례포레자이아파트",
          "build_year": null,
          "lat": 37.486771,
          "lng": 127.161089,
          "straight_m": 370,
          "walk_m": 462,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "마천역",
            "sido": "경기",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.495038,
            "lng": 127.15286,
            "straight_m": 832,
            "walk_m": 1040,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_urb-2026950100",
              "sido": "경기",
              "sigungu": "하남시",
              "tier": "소규모",
              "name": "학암동 소규모학원가",
              "count": 93,
              "lat": 37.487838,
              "lng": 127.158266,
              "straight_m": 101,
              "walk_m": 126,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "위례숲초등학교",
            "sido": "경기",
            "lat": 37.485234,
            "lng": 127.158034,
            "students_per_class": 25.2,
            "students_per_class_source": "district_avg",
            "straight_m": 371,
            "walk_m": 464,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ],
        "middle": [],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "위례호수공원 다목적광장",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.490928,
            "lng": 127.150979,
            "straight_m": 637,
            "walk_m": 796,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "위례호수공원 실버마당",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.490596,
            "lng": 127.150526,
            "straight_m": 660,
            "walk_m": 825,
            "walk_min": 13,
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
    "urb-2026950099": {
      "apt_id": "urb-2026950099",
      "apt_name": "더샵 퍼스트월드",
      "center_lat": 37.59589,
      "center_lng": 127.09203,
      "coord_source": "kakao_addr",
      "sido": "서울",
      "sigungu": "중랑구",
      "dong": "상봉동",
      "addr": "서울특별시 중랑구 상봉동 83-1번지 일대",
      "sale_price_84": 98000,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 31,
          "transfers": 1,
          "straight_km": 10.7,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 43,
          "transfers": 1,
          "straight_km": 16.9,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 34,
          "transfers": 1,
          "straight_km": 12.3,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 112000,
          "district": "중랑구",
          "note": "중랑구 약 11만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 34분 · 부도심 약 31분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "상봉센트럴아이파크아파트 (2030년03월예정)",
          "build_year": null,
          "lat": 37.596382,
          "lng": 127.093627,
          "straight_m": 151,
          "walk_m": 189,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "한일써너스빌아파트",
          "build_year": null,
          "lat": 37.597102,
          "lng": 127.091182,
          "straight_m": 154,
          "walk_m": 192,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "상봉7재정비촉진구역아파트 (예정)",
          "build_year": null,
          "lat": 37.595853,
          "lng": 127.090372,
          "straight_m": 146,
          "walk_m": 182,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "망우역",
            "sido": "서울",
            "lines": [
              "경의중앙선",
              "경춘선"
            ],
            "is_transfer": true,
            "lat": 37.599296,
            "lng": 127.092367,
            "straight_m": 380,
            "walk_m": 475,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "상봉역",
            "sido": "서울",
            "lines": [
              "7호선",
              "경의중앙선",
              "경춘선"
            ],
            "is_transfer": true,
            "lat": 37.595585,
            "lng": 127.085754,
            "straight_m": 554,
            "walk_m": 692,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "면목역",
            "sido": "서울",
            "lines": [
              "7호선"
            ],
            "is_transfer": false,
            "lat": 37.588715,
            "lng": 127.087504,
            "straight_m": 892,
            "walk_m": 1115,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_urb-2026950099",
              "sido": "서울",
              "sigungu": "중랑구",
              "tier": "대형",
              "name": "상봉동 대형학원가",
              "count": 184,
              "lat": 37.596861,
              "lng": 127.0926,
              "straight_m": 119,
              "walk_m": 149,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울면목초등학교",
            "sido": "서울",
            "lat": 37.590971,
            "lng": 127.088073,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 649,
            "walk_m": 811,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "서울상봉초등학교",
            "sido": "서울",
            "lat": 37.59842,
            "lng": 127.083701,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 786,
            "walk_m": 982,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "서울면일초등학교",
            "sido": "서울",
            "lat": 37.592053,
            "lng": 127.099779,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 805,
            "walk_m": 1006,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "서울중화초등학교",
            "sido": "서울",
            "lat": 37.602949,
            "lng": 127.094519,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 815,
            "walk_m": 1019,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "혜원여자중학교",
            "sido": "서울",
            "sigungu": "중랑구",
            "lat": 37.592593,
            "lng": 127.096725,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 553,
            "walk_m": 691,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "상봉중학교",
            "sido": "서울",
            "sigungu": "중랑구",
            "lat": 37.601424,
            "lng": 127.090286,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 634,
            "walk_m": 792,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "신현중학교",
            "sido": "서울",
            "sigungu": "중랑구",
            "lat": 37.604385,
            "lng": 127.091626,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 945,
            "walk_m": 1181,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "코스트코코리아 상봉점",
            "brand": "코스트코",
            "sido": "서울",
            "lat": 37.596865,
            "lng": 127.090213,
            "straight_m": 193,
            "walk_m": 241,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "홈플러스 서울상봉점",
            "brand": "홈플러스",
            "sido": "서울",
            "lat": 37.597804,
            "lng": 127.08982,
            "straight_m": 288,
            "walk_m": 360,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "상봉동 숙박·유흥 밀집구역",
            "count": 37,
            "lat": 37.59586,
            "lng": 127.091314,
            "straight_m": 63,
            "walk_m": 79,
            "walk_min": 2,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "urb-2026950089": {
      "apt_id": "urb-2026950089",
      "apt_name": "청라 아크원 푸르지오",
      "center_lat": 37.53657,
      "center_lng": 126.62005,
      "coord_source": "kakao_addr",
      "sido": "인천",
      "sigungu": "서해구",
      "dong": "청라동",
      "addr": "인천광역시 서해구 청라동 86-1번지(인천경제자유구역 청라국제도시 M5BL)",
      "sale_price_84": 104400,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 72,
          "transfers": 1,
          "straight_km": 31.6,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 62,
          "transfers": 1,
          "straight_km": 26.9,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 81,
          "transfers": 2,
          "straight_km": 36.2,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서해구",
          "note": "서해구 약 12만명"
        },
        "transit": {
          "grade": "D",
          "note": "강남 약 81분 · 부도심 약 62분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "청라모아미래도아파트",
          "build_year": null,
          "lat": 37.538603,
          "lng": 126.62059,
          "straight_m": 231,
          "walk_m": 289,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "청라국제업무단지센텀대광로제비앙아파트",
          "build_year": null,
          "lat": 37.538706,
          "lng": 126.622363,
          "straight_m": 313,
          "walk_m": 391,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "청라호반써밋아파트",
          "build_year": null,
          "lat": 37.537247,
          "lng": 126.625552,
          "straight_m": 491,
          "walk_m": 614,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_urb-2026950089",
              "sido": "인천",
              "sigungu": "서해구",
              "tier": "소규모",
              "name": "청라동 소규모학원가",
              "count": 56,
              "lat": 37.538734,
              "lng": 126.622483,
              "straight_m": 322,
              "walk_m": 402,
              "walk_min": 6,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [],
        "middle": [
          {
            "name": "인천경연초중학교",
            "sido": "인천",
            "sigungu": "서해구",
            "lat": 37.538397,
            "lng": 126.626114,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 572,
            "walk_m": 715,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "코스트코코리아 청라점",
            "brand": "코스트코",
            "sido": "인천",
            "lat": 37.539697,
            "lng": 126.617501,
            "straight_m": 414,
            "walk_m": 518,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "GS더프레시 청라호수공원점",
            "sido": "인천",
            "area_sqm": 100000,
            "lat": 37.539149,
            "lng": 126.622139,
            "straight_m": 341,
            "walk_m": 426,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "본죽&비빔밥cafe 인천청라호수공원점",
            "sido": "인천",
            "area_sqm": 100000,
            "lat": 37.533693,
            "lng": 126.627723,
            "straight_m": 748,
            "walk_m": 935,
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
        "transit_projects": []
      }
    },
    "urb-2026950097": {
      "apt_id": "urb-2026950097",
      "apt_name": "힐스테이트 오송레이크센트럴 2단지",
      "center_lat": 36.63309,
      "center_lng": 127.32923,
      "coord_source": "kakao_addr",
      "sido": "충북",
      "sigungu": "청주시 흥덕구",
      "dong": "오송읍",
      "addr": "충청북도 청주시 흥덕구 오송읍 연제리 664-8",
      "sale_price_84": 37900,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "스타벅스 오송바이오산업단지점",
        "drive_min": 4,
        "straight_km": 0.2,
        "lat": 36.63262,
        "lng": 127.327236,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "스타벅스 오송바이오산업단지점",
        "drive_min": 4,
        "straight_km": 0.2,
        "lat": 36.63262,
        "lng": 127.327236,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 185000,
          "district": "흥덕구",
          "note": "흥덕구 약 18만명"
        },
        "transit": {
          "grade": "A",
          "note": "스타벅스 오송바이오산업단지점 자차 약 4분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "오송상록롯데캐슬아파트",
          "build_year": null,
          "lat": 36.629322,
          "lng": 127.328547,
          "straight_m": 423,
          "walk_m": 529,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "모아미래도아파트",
          "build_year": null,
          "lat": 36.630466,
          "lng": 127.326759,
          "straight_m": 366,
          "walk_m": 458,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "오송경남아너스빌아파트",
          "build_year": null,
          "lat": 36.628929,
          "lng": 127.33017,
          "straight_m": 470,
          "walk_m": 588,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_urb-2026950097",
              "sido": "충북",
              "sigungu": "청주시 흥덕구",
              "tier": "소규모",
              "name": "오송읍 소규모학원가",
              "count": 48,
              "lat": 36.631066,
              "lng": 127.329231,
              "straight_m": 225,
              "walk_m": 281,
              "walk_min": 5,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "만수초등학교",
            "sido": "충북",
            "lat": 36.627097,
            "lng": 127.329133,
            "students_per_class": 22.4,
            "students_per_class_source": "district_avg",
            "straight_m": 666,
            "walk_m": 832,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "오송중학교",
            "sido": "충북",
            "sigungu": "청주시 흥덕구",
            "lat": 36.626621,
            "lng": 127.330383,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 727,
            "walk_m": 909,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "베스티안병원",
            "grade": "종합병원",
            "sido": "충북",
            "lat": 36.636422,
            "lng": 127.321626,
            "straight_m": 773,
            "walk_m": 966,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "오송농협 하나로마트 의료단지점",
            "brand": "하나로마트",
            "sido": "충북",
            "lat": 36.630036,
            "lng": 127.331284,
            "straight_m": 386,
            "walk_m": 482,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "오송호수공원 주차장1",
            "sido": "충북",
            "area_sqm": 100000,
            "lat": 36.632529,
            "lng": 127.325342,
            "straight_m": 353,
            "walk_m": 441,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "오송호수공원파크골프장",
            "sido": "충북",
            "area_sqm": 100000,
            "lat": 36.63269,
            "lng": 127.324168,
            "straight_m": 454,
            "walk_m": 568,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "caution_single": [
          {
            "name": "스타벅스 오송바이오산업단지점",
            "category": "산업단지",
            "sido": "충북",
            "lat": 36.63262,
            "lng": 127.327236,
            "straight_m": 185,
            "walk_m": 231,
            "walk_min": 4,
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
    "urb-2026950098": {
      "apt_id": "urb-2026950098",
      "apt_name": "아르뮤제자이",
      "center_lat": 37.3172,
      "center_lng": 126.85007,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "안산시 상록구",
      "dong": "성포동",
      "addr": "경기도 안산시 상록구 성포동 586번지",
      "sale_price_84": 75800,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 68,
          "transfers": 1,
          "straight_km": 29.8,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 56,
          "transfers": 1,
          "straight_km": 23.7,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 60,
          "transfers": 1,
          "straight_km": 25.5,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 115000,
          "district": "상록구",
          "note": "상록구 약 12만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 60분 · 부도심 약 56분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "신우(585-4)",
          "build_year": null,
          "lat": 37.318548,
          "lng": 126.850305,
          "straight_m": 151,
          "walk_m": 189,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "삼환",
          "build_year": null,
          "lat": 37.319041,
          "lng": 126.850431,
          "straight_m": 207,
          "walk_m": 259,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "안산파크푸르지오아파트",
          "build_year": null,
          "lat": 37.319359,
          "lng": 126.847492,
          "straight_m": 331,
          "walk_m": 414,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "한대앞역",
            "sido": "경기",
            "lines": [
              "수인분당선",
              "4호선"
            ],
            "is_transfer": true,
            "lat": 37.310207,
            "lng": 126.853246,
            "straight_m": 827,
            "walk_m": 1034,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_urb-2026950098",
              "sido": "경기",
              "sigungu": "안산시 상록구",
              "tier": "소규모",
              "name": "성포동 소규모학원가",
              "count": 60,
              "lat": 37.318971,
              "lng": 126.845099,
              "straight_m": 482,
              "walk_m": 602,
              "walk_min": 9,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "학현초등학교",
            "sido": "경기",
            "lat": 37.310841,
            "lng": 126.846918,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 760,
            "walk_m": 950,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "경일초등학교",
            "sido": "경기",
            "lat": 37.324112,
            "lng": 126.847582,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 799,
            "walk_m": 999,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [],
        "hospitals": [],
        "marts": [
          {
            "name": "롯데마트 안산점",
            "brand": "롯데마트",
            "sido": "경기",
            "lat": 37.317991,
            "lng": 126.846737,
            "straight_m": 308,
            "walk_m": 385,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ],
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
            "line": "신안산선",
            "station": "여의도~안산·시흥 구간",
            "sido": "경기",
            "status": "공사중",
            "target_open": "2026~2027년 목표",
            "note": "서남권 여의도 직결",
            "lat": 37.3175,
            "lng": 126.8385,
            "straight_km": 1.02
          }
        ]
      }
    },
    "lh-sale-0000061239": {
      "apt_id": "lh-sale-0000061239",
      "apt_name": "[정정공고]수원당수 B-3블록 공공분양주택 입주자모집공고",
      "center_lat": 37.27,
      "center_lng": 127.0124,
      "coord_source": "fallback_region",
      "sido": "경기",
      "sigungu": "",
      "dong": "",
      "addr": "경기도 [정정공고]수원당수 B-3블록 공공분양주택 입주자모집공고",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 74,
          "transfers": 1,
          "straight_km": 33.0,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 67,
          "transfers": 1,
          "straight_km": 29.0,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 60,
          "transfers": 1,
          "straight_km": 25.4,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "경기",
          "note": "경기 약 12만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 60분 · 부도심 약 67분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "풍림아이원아파트",
          "build_year": null,
          "lat": 37.270082,
          "lng": 127.012244,
          "straight_m": 17,
          "walk_m": 21,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "로얄팰리스아파트",
          "build_year": null,
          "lat": 37.269917,
          "lng": 127.011621,
          "straight_m": 70,
          "walk_m": 88,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "힐스테이트푸르지오수원아파트",
          "build_year": null,
          "lat": 37.268192,
          "lng": 127.012198,
          "straight_m": 202,
          "walk_m": 252,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "매교역",
            "sido": "경기",
            "lines": [
              "수인분당선"
            ],
            "is_transfer": false,
            "lat": 37.265483,
            "lng": 127.01589,
            "straight_m": 590,
            "walk_m": 738,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_lh-sale-0000061239",
              "sido": "경기",
              "sigungu": "",
              "tier": "대형",
              "name": "경기 대형학원가",
              "count": 211,
              "lat": 37.270006,
              "lng": 127.012849,
              "straight_m": 40,
              "walk_m": 50,
              "walk_min": 1,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "매산초등학교",
            "sido": "경기",
            "lat": 37.272155,
            "lng": 127.010711,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 282,
            "walk_m": 352,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "세류초등학교",
            "sido": "경기",
            "lat": 37.266583,
            "lng": 127.010002,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 435,
            "walk_m": 544,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "매교초등학교",
            "sido": "경기",
            "lat": 37.269006,
            "lng": 127.018372,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 540,
            "walk_m": 675,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "남창초등학교",
            "sido": "경기",
            "lat": 37.27831,
            "lng": 127.014106,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 936,
            "walk_m": 1170,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "수원중학교",
            "sido": "경기",
            "sigungu": "",
            "lat": 37.267454,
            "lng": 127.018769,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 631,
            "walk_m": 789,
            "walk_min": 12,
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
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 17,
            "lat": 37.269495,
            "lng": 127.010894,
            "straight_m": 145,
            "walk_m": 181,
            "walk_min": 3,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-C",
            "station": "수원역",
            "sido": "경기",
            "status": "착공확정",
            "target_open": "2028년 이후",
            "note": "강남 20분대 직결",
            "lat": 37.2659,
            "lng": 126.9999,
            "straight_km": 1.2
          }
        ]
      }
    },
    "lh-sale-0000061235": {
      "apt_id": "lh-sale-0000061235",
      "apt_name": "수원당수 B-3블록 공공분양주택 입주자모집공고",
      "center_lat": 37.28872,
      "center_lng": 126.94022,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "",
      "dong": "",
      "addr": "경기도 수원당수 B-3블록 공공분양주택 입주자모집공고",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 70,
          "transfers": 1,
          "straight_km": 31.0,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 61,
          "transfers": 1,
          "straight_km": 25.9,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 58,
          "transfers": 1,
          "straight_km": 24.5,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "경기",
          "note": "경기 약 12만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 58분 · 부도심 약 61분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "서수원한라비발디3단지아파트",
          "build_year": null,
          "lat": 37.287595,
          "lng": 126.940936,
          "straight_m": 140,
          "walk_m": 175,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "한라비발디1단지아파트",
          "build_year": null,
          "lat": 37.290441,
          "lng": 126.938722,
          "straight_m": 233,
          "walk_m": 291,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "삼정아파트",
          "build_year": null,
          "lat": 37.290512,
          "lng": 126.942764,
          "straight_m": 301,
          "walk_m": 376,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
            "name": "당수초등학교",
            "sido": "경기",
            "lat": 37.289812,
            "lng": 126.941596,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 172,
            "walk_m": 215,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ],
        "middle": [],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "당수체육공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.292337,
            "lng": 126.94288,
            "straight_m": 466,
            "walk_m": 582,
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
    "sh-sale-20261228-1": {
      "apt_id": "sh-sale-20261228-1",
      "apt_name": "2026년 3차 청년안심주택(공공임대) 입주자 모집공고",
      "center_lat": 37.564,
      "center_lng": 126.972,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 2026년 3차 청년안심주택(공공임대) 입주자 모집공고",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 11,
          "transfers": 0,
          "straight_km": 0.5,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 22,
          "transfers": 1,
          "straight_km": 6.3,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 27,
          "transfers": 1,
          "straight_km": 8.8,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 27분 · 부도심 약 11분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "덕수궁롯데캐슬아파트",
          "build_year": null,
          "lat": 37.563619,
          "lng": 126.970314,
          "straight_m": 155,
          "walk_m": 194,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "바비엥3아파트",
          "build_year": null,
          "lat": 37.563152,
          "lng": 126.969653,
          "straight_m": 227,
          "walk_m": 284,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "서소문아파트",
          "build_year": null,
          "lat": 37.562823,
          "lng": 126.968107,
          "straight_m": 367,
          "walk_m": 459,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "2호선",
              "1호선"
            ],
            "is_transfer": true,
            "lat": 37.563682,
            "lng": 126.975598,
            "straight_m": 319,
            "walk_m": 399,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "서대문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.565752,
            "lng": 126.966638,
            "straight_m": 511,
            "walk_m": 639,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울역",
            "sido": "서울",
            "lines": [
              "경의중앙선",
              "1호선",
              "GTX-A"
            ],
            "is_transfer": true,
            "lat": 37.556933,
            "lng": 126.971318,
            "straight_m": 788,
            "walk_m": 985,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "충정로역",
            "sido": "서울",
            "lines": [
              "2호선",
              "5호선"
            ],
            "is_transfer": true,
            "lat": 37.559763,
            "lng": 126.964492,
            "straight_m": 812,
            "walk_m": 1015,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "회현역",
            "sido": "서울",
            "lines": [
              "4호선"
            ],
            "is_transfer": false,
            "lat": 37.558761,
            "lng": 126.978437,
            "straight_m": 813,
            "walk_m": 1016,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_sh-sale-20261228-1",
              "sido": "서울",
              "sigungu": "",
              "tier": "소규모",
              "name": "서울 소규모학원가",
              "count": 96,
              "lat": 37.563429,
              "lng": 126.97218,
              "straight_m": 65,
              "walk_m": 81,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "서울미동초등학교",
            "sido": "서울",
            "lat": 37.563421,
            "lng": 126.965913,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 540,
            "walk_m": 675,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 563,
            "walk_m": 704,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "경기초등학교",
            "sido": "서울",
            "lat": 37.565182,
            "lng": 126.962784,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 823,
            "walk_m": 1029,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "서울금화초등학교",
            "sido": "서울",
            "lat": 37.568837,
            "lng": 126.963054,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 954,
            "walk_m": 1192,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 355,
            "walk_m": 444,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "인창중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.56533,
            "lng": 126.964205,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 703,
            "walk_m": 879,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 563,
            "walk_m": 704,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 617,
            "walk_m": 771,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 437,
            "walk_m": 546,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "롯데마트 제타플렉스 서울역점",
            "brand": "롯데마트",
            "sido": "서울",
            "lat": 37.556009,
            "lng": 126.970218,
            "straight_m": 902,
            "walk_m": 1128,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "G car zone 롯데백화점 본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.563877,
            "lng": 126.980398,
            "straight_m": 740,
            "walk_m": 925,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "롯데백화점 주차타워",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.563769,
            "lng": 126.9804,
            "straight_m": 741,
            "walk_m": 926,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "서소문근린공원 출입구5",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560614,
            "lng": 126.969581,
            "straight_m": 433,
            "walk_m": 541,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "서소문 근린공원 출입구6",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560625,
            "lng": 126.969486,
            "straight_m": 436,
            "walk_m": 545,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 8,
            "lat": 37.562548,
            "lng": 126.976,
            "straight_m": 388,
            "walk_m": 485,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 1.04
          }
        ]
      }
    },
    "sh-sale-20261228-2": {
      "apt_id": "sh-sale-20261228-2",
      "apt_name": "2026년 신정도시마을 잔여세대 입주자모집공고(26. 9. 23.) 당첨자 발표 및 계약 안내",
      "center_lat": 37.5665,
      "center_lng": 126.972,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 2026년 신정도시마을 잔여세대 입주자모집공고(26. 9. 23.) 당첨자 발표 및 계약 안내",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 11,
          "transfers": 0,
          "straight_km": 0.4,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 23,
          "transfers": 1,
          "straight_km": 6.5,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 28,
          "transfers": 1,
          "straight_km": 9.1,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 28분 · 부도심 약 11분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "정동아파트",
          "build_year": null,
          "lat": 37.567286,
          "lng": 126.970344,
          "straight_m": 170,
          "walk_m": 212,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "정동상림원아파트",
          "build_year": null,
          "lat": 37.568291,
          "lng": 126.970774,
          "straight_m": 227,
          "walk_m": 284,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "디팰리스아파트",
          "build_year": null,
          "lat": 37.568611,
          "lng": 126.971785,
          "straight_m": 236,
          "walk_m": 295,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "2호선",
              "1호선"
            ],
            "is_transfer": true,
            "lat": 37.563682,
            "lng": 126.975598,
            "straight_m": 446,
            "walk_m": 558,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "서대문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.565752,
            "lng": 126.966638,
            "straight_m": 480,
            "walk_m": 600,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "광화문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.571648,
            "lng": 126.976497,
            "straight_m": 696,
            "walk_m": 870,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "을지로입구역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.566036,
            "lng": 126.982195,
            "straight_m": 900,
            "walk_m": 1125,
            "walk_min": 17,
            "walk_source": "estimated"
          },
          {
            "name": "충정로역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.559763,
            "lng": 126.964492,
            "straight_m": 1000,
            "walk_m": 1250,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_sh-sale-20261228-2",
              "sido": "서울",
              "sigungu": "",
              "tier": "대형",
              "name": "서울 대형학원가",
              "count": 123,
              "lat": 37.566024,
              "lng": 126.970735,
              "straight_m": 123,
              "walk_m": 154,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 329,
            "walk_m": 411,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "서울미동초등학교",
            "sido": "서울",
            "lat": 37.563421,
            "lng": 126.965913,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 636,
            "walk_m": 795,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "경기초등학교",
            "sido": "서울",
            "lat": 37.565182,
            "lng": 126.962784,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 825,
            "walk_m": 1031,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "서울금화초등학교",
            "sido": "서울",
            "lat": 37.568837,
            "lng": 126.963054,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 830,
            "walk_m": 1038,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 235,
            "walk_m": 294,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "인창중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.56533,
            "lng": 126.964205,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 699,
            "walk_m": 874,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "동명여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.568664,
            "lng": 126.962279,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 890,
            "walk_m": 1112,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 423,
            "walk_m": 529,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 447,
            "walk_m": 559,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 406,
            "walk_m": 508,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "서서울농협하나로마트 사직점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.574707,
            "lng": 126.969991,
            "straight_m": 930,
            "walk_m": 1162,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "롯데문화센터 롯데백화점 본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565779,
            "lng": 126.980552,
            "straight_m": 758,
            "walk_m": 948,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "보비움 롯데백화점본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565518,
            "lng": 126.980633,
            "straight_m": 769,
            "walk_m": 961,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "서소문근린공원 출입구5",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560614,
            "lng": 126.969581,
            "straight_m": 688,
            "walk_m": 860,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "서소문 근린공원 출입구6",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560625,
            "lng": 126.969486,
            "straight_m": 690,
            "walk_m": 862,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 5,
            "lat": 37.566192,
            "lng": 126.975282,
            "straight_m": 291,
            "walk_m": 364,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 1.32
          }
        ]
      }
    },
    "sh-sale-20261228-3": {
      "apt_id": "sh-sale-20261228-3",
      "apt_name": "2026년 2차 장기미임대 매입임대주택(2026.8.28.) 당첨자 및 예비자 발표",
      "center_lat": 37.569,
      "center_lng": 126.972,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 2026년 2차 장기미임대 매입임대주택(2026.8.28.) 당첨자 및 예비자 발표",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 11,
          "transfers": 0,
          "straight_km": 0.6,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 23,
          "transfers": 1,
          "straight_km": 6.7,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 28,
          "transfers": 1,
          "straight_km": 9.3,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 28분 · 부도심 약 11분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "디팰리스아파트",
          "build_year": null,
          "lat": 37.568611,
          "lng": 126.971785,
          "straight_m": 47,
          "walk_m": 59,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "정동상림원아파트",
          "build_year": null,
          "lat": 37.568291,
          "lng": 126.970774,
          "straight_m": 134,
          "walk_m": 168,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "정동아파트",
          "build_year": null,
          "lat": 37.567286,
          "lng": 126.970344,
          "straight_m": 240,
          "walk_m": 300,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "광화문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.571648,
            "lng": 126.976497,
            "straight_m": 494,
            "walk_m": 618,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서대문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.565752,
            "lng": 126.966638,
            "straight_m": 595,
            "walk_m": 744,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "1호선",
              "2호선"
            ],
            "is_transfer": true,
            "lat": 37.565345,
            "lng": 126.977198,
            "straight_m": 612,
            "walk_m": 765,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "경복궁역",
            "sido": "서울",
            "lines": [
              "3호선"
            ],
            "is_transfer": false,
            "lat": 37.575806,
            "lng": 126.973691,
            "straight_m": 771,
            "walk_m": 964,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "을지로입구역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.566036,
            "lng": 126.982195,
            "straight_m": 957,
            "walk_m": 1196,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_sh-sale-20261228-3",
              "sido": "서울",
              "sigungu": "",
              "tier": "대형",
              "name": "서울 대형학원가",
              "count": 140,
              "lat": 37.569436,
              "lng": 126.972693,
              "straight_m": 78,
              "walk_m": 98,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 232,
            "walk_m": 290,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "서울금화초등학교",
            "sido": "서울",
            "lat": 37.568837,
            "lng": 126.963054,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 789,
            "walk_m": 986,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "서울미동초등학교",
            "sido": "서울",
            "lat": 37.563421,
            "lng": 126.965913,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 820,
            "walk_m": 1025,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "경기초등학교",
            "sido": "서울",
            "lat": 37.565182,
            "lng": 126.962784,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 917,
            "walk_m": 1146,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 374,
            "walk_m": 468,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "인창중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.56533,
            "lng": 126.964205,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 799,
            "walk_m": 999,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "동명여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.568664,
            "lng": 126.962279,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 858,
            "walk_m": 1072,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 364,
            "walk_m": 455,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 487,
            "walk_m": 609,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 541,
            "walk_m": 676,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "서서울농협하나로마트 사직점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.574707,
            "lng": 126.969991,
            "straight_m": 659,
            "walk_m": 824,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "롯데문화센터 롯데백화점 본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565779,
            "lng": 126.980552,
            "straight_m": 834,
            "walk_m": 1042,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "보비움 롯데백화점본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565518,
            "lng": 126.980633,
            "straight_m": 854,
            "walk_m": 1068,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "월암근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.571065,
            "lng": 126.96567,
            "straight_m": 603,
            "walk_m": 754,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 7,
            "lat": 37.571277,
            "lng": 126.974399,
            "straight_m": 330,
            "walk_m": 412,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 1.59
          }
        ]
      }
    },
    "sh-sale-20261228-4": {
      "apt_id": "sh-sale-20261228-4",
      "apt_name": "2026-2차 신내의료안심주택 잔여세대 모집공고(26. 11. 30.) 서류심사대상자 발표 및 서류제출 안내",
      "center_lat": 37.5715,
      "center_lng": 126.972,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 2026-2차 신내의료안심주택 잔여세대 모집공고(26. 11. 30.) 서류심사대상자 발표 및 서류제출 안내",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 12,
          "transfers": 0,
          "straight_km": 0.8,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 24,
          "transfers": 1,
          "straight_km": 7.0,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 29,
          "transfers": 1,
          "straight_km": 9.5,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 29분 · 부도심 약 12분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "B",
          "note": "1km 백화점 1 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "신문로아파트",
          "build_year": null,
          "lat": 37.571323,
          "lng": 126.972959,
          "straight_m": 87,
          "walk_m": 109,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "세종아파트",
          "build_year": null,
          "lat": 37.571863,
          "lng": 126.973317,
          "straight_m": 123,
          "walk_m": 154,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "경희궁의아침4단지아파트",
          "build_year": null,
          "lat": 37.57262,
          "lng": 126.972244,
          "straight_m": 126,
          "walk_m": 158,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "광화문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.571648,
            "lng": 126.976497,
            "straight_m": 397,
            "walk_m": 496,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "경복궁역",
            "sido": "서울",
            "lines": [
              "3호선"
            ],
            "is_transfer": false,
            "lat": 37.575806,
            "lng": 126.973691,
            "straight_m": 501,
            "walk_m": 626,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서대문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.565752,
            "lng": 126.966638,
            "straight_m": 795,
            "walk_m": 994,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "1호선",
              "2호선"
            ],
            "is_transfer": true,
            "lat": 37.565345,
            "lng": 126.977198,
            "straight_m": 824,
            "walk_m": 1030,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "종각역",
            "sido": "서울",
            "lines": [
              "1호선"
            ],
            "is_transfer": false,
            "lat": 37.570228,
            "lng": 126.983151,
            "straight_m": 993,
            "walk_m": 1241,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_sh-sale-20261228-4",
              "sido": "서울",
              "sigungu": "",
              "tier": "대형",
              "name": "서울 대형학원가",
              "count": 148,
              "lat": 37.571385,
              "lng": 126.972809,
              "straight_m": 72,
              "walk_m": 90,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 392,
            "walk_m": 490,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "서울매동초등학교",
            "sido": "서울",
            "lat": 37.577538,
            "lng": 126.966844,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 811,
            "walk_m": 1014,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "서울금화초등학교",
            "sido": "서울",
            "lat": 37.568837,
            "lng": 126.963054,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 842,
            "walk_m": 1052,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 615,
            "walk_m": 769,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "대신중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.573731,
            "lng": 126.962177,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 901,
            "walk_m": 1126,
            "walk_min": 17,
            "walk_source": "estimated"
          },
          {
            "name": "동명여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.568664,
            "lng": 126.962279,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 913,
            "walk_m": 1141,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 490,
            "walk_m": 612,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 655,
            "walk_m": 819,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "서서울농협하나로마트 사직점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.574707,
            "lng": 126.969991,
            "straight_m": 398,
            "walk_m": 498,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 758,
            "walk_m": 948,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "롯데문화센터 롯데백화점 본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565779,
            "lng": 126.980552,
            "straight_m": 986,
            "walk_m": 1232,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "월암근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.571065,
            "lng": 126.96567,
            "straight_m": 560,
            "walk_m": 700,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "사직근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.575837,
            "lng": 126.967234,
            "straight_m": 640,
            "walk_m": 800,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 8,
            "lat": 37.571545,
            "lng": 126.974256,
            "straight_m": 199,
            "walk_m": 249,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 1.87
          }
        ]
      }
    },
    "sh-sale-20261228-5": {
      "apt_id": "sh-sale-20261228-5",
      "apt_name": "2026년 2차 청년 매입임대주택 입주자 모집공고(2026. 12. 28.)",
      "center_lat": 37.5615,
      "center_lng": 126.975,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 2026년 2차 청년 매입임대주택 입주자 모집공고(2026. 12. 28.)",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 11,
          "transfers": 0,
          "straight_km": 0.5,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 22,
          "transfers": 1,
          "straight_km": 6.3,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 27,
          "transfers": 1,
          "straight_km": 8.5,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 27분 · 부도심 약 11분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "순화더샵아파트",
          "build_year": null,
          "lat": 37.560179,
          "lng": 126.972067,
          "straight_m": 297,
          "walk_m": 371,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "덕수궁롯데캐슬아파트",
          "build_year": null,
          "lat": 37.563619,
          "lng": 126.970314,
          "straight_m": 476,
          "walk_m": 595,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "바비엥3아파트",
          "build_year": null,
          "lat": 37.563152,
          "lng": 126.969653,
          "straight_m": 506,
          "walk_m": 632,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "2호선",
              "1호선"
            ],
            "is_transfer": true,
            "lat": 37.563682,
            "lng": 126.975598,
            "straight_m": 248,
            "walk_m": 310,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "회현역",
            "sido": "서울",
            "lines": [
              "4호선"
            ],
            "is_transfer": false,
            "lat": 37.558761,
            "lng": 126.978437,
            "straight_m": 430,
            "walk_m": 538,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "서울역",
            "sido": "서울",
            "lines": [
              "경의중앙선",
              "1호선",
              "GTX-A",
              "4호선"
            ],
            "is_transfer": true,
            "lat": 37.556933,
            "lng": 126.971318,
            "straight_m": 603,
            "walk_m": 754,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "을지로입구역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.566036,
            "lng": 126.982195,
            "straight_m": 810,
            "walk_m": 1012,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "서대문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.565752,
            "lng": 126.966638,
            "straight_m": 876,
            "walk_m": 1095,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_sh-sale-20261228-5",
              "sido": "서울",
              "sigungu": "",
              "tier": "소규모",
              "name": "서울 소규모학원가",
              "count": 74,
              "lat": 37.562522,
              "lng": 126.975638,
              "straight_m": 127,
              "walk_m": 159,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 794,
            "walk_m": 992,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "서울미동초등학교",
            "sido": "서울",
            "lat": 37.563421,
            "lng": 126.965913,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 829,
            "walk_m": 1036,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 738,
            "walk_m": 922,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 944,
            "walk_m": 1180,
            "walk_min": 18,
            "walk_source": "estimated"
          },
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 999,
            "walk_m": 1249,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "롯데마트 제타플렉스 서울역점",
            "brand": "롯데마트",
            "sido": "서울",
            "lat": 37.556009,
            "lng": 126.970218,
            "straight_m": 742,
            "walk_m": 928,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 807,
            "walk_m": 1009,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "신세계백화점 본점 팝콘홀",
            "brand": "신세계백화점",
            "sido": "서울",
            "lat": 37.560376,
            "lng": 126.979593,
            "straight_m": 424,
            "walk_m": 530,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "신세계백화점부문",
            "brand": "신세계백화점",
            "sido": "서울",
            "lat": 37.560389,
            "lng": 126.979627,
            "straight_m": 426,
            "walk_m": 532,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "서소문근린공원 출입구1",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.559692,
            "lng": 126.970161,
            "straight_m": 472,
            "walk_m": 590,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "서소문근린공원 출입구5",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560614,
            "lng": 126.969581,
            "straight_m": 488,
            "walk_m": 610,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 26,
            "lat": 37.561353,
            "lng": 126.976708,
            "straight_m": 151,
            "walk_m": 189,
            "walk_min": 3,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 0.85
          }
        ]
      }
    },
    "sh-sale-20261229-1": {
      "apt_id": "sh-sale-20261229-1",
      "apt_name": "2026년 일반주택형 미리내집(공공한옥) 잔여세대 입주자 모집공고(2026. 8. 24.) 예비 2차 당첨자 발표",
      "center_lat": 37.564,
      "center_lng": 126.972,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 2026년 일반주택형 미리내집(공공한옥) 잔여세대 입주자 모집공고(2026. 8. 24.) 예비 2차 당첨자 발표",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 11,
          "transfers": 0,
          "straight_km": 0.5,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 22,
          "transfers": 1,
          "straight_km": 6.3,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 27,
          "transfers": 1,
          "straight_km": 8.8,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 27분 · 부도심 약 11분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "덕수궁롯데캐슬아파트",
          "build_year": null,
          "lat": 37.563619,
          "lng": 126.970314,
          "straight_m": 155,
          "walk_m": 194,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "바비엥3아파트",
          "build_year": null,
          "lat": 37.563152,
          "lng": 126.969653,
          "straight_m": 227,
          "walk_m": 284,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "서소문아파트",
          "build_year": null,
          "lat": 37.562823,
          "lng": 126.968107,
          "straight_m": 367,
          "walk_m": 459,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "2호선",
              "1호선"
            ],
            "is_transfer": true,
            "lat": 37.563682,
            "lng": 126.975598,
            "straight_m": 319,
            "walk_m": 399,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "서대문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.565752,
            "lng": 126.966638,
            "straight_m": 511,
            "walk_m": 639,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울역",
            "sido": "서울",
            "lines": [
              "경의중앙선",
              "1호선",
              "GTX-A"
            ],
            "is_transfer": true,
            "lat": 37.556933,
            "lng": 126.971318,
            "straight_m": 788,
            "walk_m": 985,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "충정로역",
            "sido": "서울",
            "lines": [
              "2호선",
              "5호선"
            ],
            "is_transfer": true,
            "lat": 37.559763,
            "lng": 126.964492,
            "straight_m": 812,
            "walk_m": 1015,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "회현역",
            "sido": "서울",
            "lines": [
              "4호선"
            ],
            "is_transfer": false,
            "lat": 37.558761,
            "lng": 126.978437,
            "straight_m": 813,
            "walk_m": 1016,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_sh-sale-20261229-1",
              "sido": "서울",
              "sigungu": "",
              "tier": "소규모",
              "name": "서울 소규모학원가",
              "count": 96,
              "lat": 37.563429,
              "lng": 126.97218,
              "straight_m": 65,
              "walk_m": 81,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "서울미동초등학교",
            "sido": "서울",
            "lat": 37.563421,
            "lng": 126.965913,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 540,
            "walk_m": 675,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 563,
            "walk_m": 704,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "경기초등학교",
            "sido": "서울",
            "lat": 37.565182,
            "lng": 126.962784,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 823,
            "walk_m": 1029,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "서울금화초등학교",
            "sido": "서울",
            "lat": 37.568837,
            "lng": 126.963054,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 954,
            "walk_m": 1192,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 355,
            "walk_m": 444,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "인창중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.56533,
            "lng": 126.964205,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 703,
            "walk_m": 879,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 563,
            "walk_m": 704,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 617,
            "walk_m": 771,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 437,
            "walk_m": 546,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "롯데마트 제타플렉스 서울역점",
            "brand": "롯데마트",
            "sido": "서울",
            "lat": 37.556009,
            "lng": 126.970218,
            "straight_m": 902,
            "walk_m": 1128,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "G car zone 롯데백화점 본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.563877,
            "lng": 126.980398,
            "straight_m": 740,
            "walk_m": 925,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "롯데백화점 주차타워",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.563769,
            "lng": 126.9804,
            "straight_m": 741,
            "walk_m": 926,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "서소문근린공원 출입구5",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560614,
            "lng": 126.969581,
            "straight_m": 433,
            "walk_m": 541,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "서소문 근린공원 출입구6",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560625,
            "lng": 126.969486,
            "straight_m": 436,
            "walk_m": 545,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 8,
            "lat": 37.562548,
            "lng": 126.976,
            "straight_m": 388,
            "walk_m": 485,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 1.04
          }
        ]
      }
    },
    "sh-sale-20261229-2": {
      "apt_id": "sh-sale-20261229-2",
      "apt_name": "[청년형] 특화형 매입임대주택 입주자 모집 공고(운영기관 : 유니버설하우징협동조합)",
      "center_lat": 37.5665,
      "center_lng": 126.972,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 [청년형] 특화형 매입임대주택 입주자 모집 공고(운영기관 : 유니버설하우징협동조합)",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 11,
          "transfers": 0,
          "straight_km": 0.4,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 23,
          "transfers": 1,
          "straight_km": 6.5,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 28,
          "transfers": 1,
          "straight_km": 9.1,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 28분 · 부도심 약 11분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "정동아파트",
          "build_year": null,
          "lat": 37.567286,
          "lng": 126.970344,
          "straight_m": 170,
          "walk_m": 212,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "정동상림원아파트",
          "build_year": null,
          "lat": 37.568291,
          "lng": 126.970774,
          "straight_m": 227,
          "walk_m": 284,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "디팰리스아파트",
          "build_year": null,
          "lat": 37.568611,
          "lng": 126.971785,
          "straight_m": 236,
          "walk_m": 295,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "2호선",
              "1호선"
            ],
            "is_transfer": true,
            "lat": 37.563682,
            "lng": 126.975598,
            "straight_m": 446,
            "walk_m": 558,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "서대문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.565752,
            "lng": 126.966638,
            "straight_m": 480,
            "walk_m": 600,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "광화문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.571648,
            "lng": 126.976497,
            "straight_m": 696,
            "walk_m": 870,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "을지로입구역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.566036,
            "lng": 126.982195,
            "straight_m": 900,
            "walk_m": 1125,
            "walk_min": 17,
            "walk_source": "estimated"
          },
          {
            "name": "충정로역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.559763,
            "lng": 126.964492,
            "straight_m": 1000,
            "walk_m": 1250,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_sh-sale-20261229-2",
              "sido": "서울",
              "sigungu": "",
              "tier": "대형",
              "name": "서울 대형학원가",
              "count": 123,
              "lat": 37.566024,
              "lng": 126.970735,
              "straight_m": 123,
              "walk_m": 154,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 329,
            "walk_m": 411,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "서울미동초등학교",
            "sido": "서울",
            "lat": 37.563421,
            "lng": 126.965913,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 636,
            "walk_m": 795,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "경기초등학교",
            "sido": "서울",
            "lat": 37.565182,
            "lng": 126.962784,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 825,
            "walk_m": 1031,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "서울금화초등학교",
            "sido": "서울",
            "lat": 37.568837,
            "lng": 126.963054,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 830,
            "walk_m": 1038,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 235,
            "walk_m": 294,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "인창중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.56533,
            "lng": 126.964205,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 699,
            "walk_m": 874,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "동명여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.568664,
            "lng": 126.962279,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 890,
            "walk_m": 1112,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 423,
            "walk_m": 529,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 447,
            "walk_m": 559,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 406,
            "walk_m": 508,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "서서울농협하나로마트 사직점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.574707,
            "lng": 126.969991,
            "straight_m": 930,
            "walk_m": 1162,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "롯데문화센터 롯데백화점 본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565779,
            "lng": 126.980552,
            "straight_m": 758,
            "walk_m": 948,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "보비움 롯데백화점본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565518,
            "lng": 126.980633,
            "straight_m": 769,
            "walk_m": 961,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "서소문근린공원 출입구5",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560614,
            "lng": 126.969581,
            "straight_m": 688,
            "walk_m": 860,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "서소문 근린공원 출입구6",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560625,
            "lng": 126.969486,
            "straight_m": 690,
            "walk_m": 862,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 5,
            "lat": 37.566192,
            "lng": 126.975282,
            "straight_m": 291,
            "walk_m": 364,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 1.32
          }
        ]
      }
    },
    "sh-sale-20261228-6": {
      "apt_id": "sh-sale-20261228-6",
      "apt_name": "2026-2차 신내의료안심주택 잔여세대 모집공고(26. 11. 30.) 서류심사대상자 발표 및 서류제출 안내",
      "center_lat": 37.564,
      "center_lng": 126.975,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 2026-2차 신내의료안심주택 잔여세대 모집공고(26. 11. 30.) 서류심사대상자 발표 및 서류제출 안내",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 11,
          "transfers": 0,
          "straight_km": 0.3,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 23,
          "transfers": 1,
          "straight_km": 6.5,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 27,
          "transfers": 1,
          "straight_km": 8.7,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 27분 · 부도심 약 11분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "덕수궁롯데캐슬아파트",
          "build_year": null,
          "lat": 37.563619,
          "lng": 126.970314,
          "straight_m": 415,
          "walk_m": 519,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "바비엥3아파트",
          "build_year": null,
          "lat": 37.563152,
          "lng": 126.969653,
          "straight_m": 481,
          "walk_m": 601,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "순화더샵아파트",
          "build_year": null,
          "lat": 37.560179,
          "lng": 126.972067,
          "straight_m": 497,
          "walk_m": 621,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "2호선",
              "1호선"
            ],
            "is_transfer": true,
            "lat": 37.563682,
            "lng": 126.975598,
            "straight_m": 64,
            "walk_m": 80,
            "walk_min": 2,
            "walk_source": "estimated"
          },
          {
            "name": "회현역",
            "sido": "서울",
            "lines": [
              "4호선"
            ],
            "is_transfer": false,
            "lat": 37.558761,
            "lng": 126.978437,
            "straight_m": 657,
            "walk_m": 821,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "을지로입구역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.566036,
            "lng": 126.982195,
            "straight_m": 673,
            "walk_m": 841,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "서대문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.565752,
            "lng": 126.966638,
            "straight_m": 762,
            "walk_m": 952,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "서울역",
            "sido": "서울",
            "lines": [
              "경의중앙선",
              "1호선",
              "GTX-A"
            ],
            "is_transfer": true,
            "lat": 37.556933,
            "lng": 126.971318,
            "straight_m": 850,
            "walk_m": 1062,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_sh-sale-20261228-6",
              "sido": "서울",
              "sigungu": "",
              "tier": "대형",
              "name": "서울 대형학원가",
              "count": 101,
              "lat": 37.56366,
              "lng": 126.97582,
              "straight_m": 82,
              "walk_m": 102,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 517,
            "walk_m": 646,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울미동초등학교",
            "sido": "서울",
            "lat": 37.563421,
            "lng": 126.965913,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 804,
            "walk_m": 1005,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 566,
            "walk_m": 708,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "인창중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.56533,
            "lng": 126.964205,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 963,
            "walk_m": 1204,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 787,
            "walk_m": 984,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 801,
            "walk_m": 1001,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 686,
            "walk_m": 858,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "롯데마트 제타플렉스 서울역점",
            "brand": "롯데마트",
            "sido": "서울",
            "lat": 37.556009,
            "lng": 126.970218,
            "straight_m": 984,
            "walk_m": 1230,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "G car zone 롯데백화점 본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.563877,
            "lng": 126.980398,
            "straight_m": 476,
            "walk_m": 595,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "롯데백화점 주차타워",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.563769,
            "lng": 126.9804,
            "straight_m": 477,
            "walk_m": 596,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "서소문근린공원 출입구5",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560614,
            "lng": 126.969581,
            "straight_m": 608,
            "walk_m": 760,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "서소문 근린공원 출입구6",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560625,
            "lng": 126.969486,
            "straight_m": 614,
            "walk_m": 768,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 21,
            "lat": 37.562537,
            "lng": 126.977142,
            "straight_m": 249,
            "walk_m": 311,
            "walk_min": 5,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 1.1
          }
        ]
      }
    },
    "sh-sale-20261228-7": {
      "apt_id": "sh-sale-20261228-7",
      "apt_name": "2026년 2차 청년 매입임대주택 입주자 모집공고(2026. 12. 28.)",
      "center_lat": 37.5665,
      "center_lng": 126.975,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 2026년 2차 청년 매입임대주택 입주자 모집공고(2026. 12. 28.)",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 10,
          "transfers": 0,
          "straight_km": 0.2,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 23,
          "transfers": 1,
          "straight_km": 6.7,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 27,
          "transfers": 1,
          "straight_km": 8.9,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 27분 · 부도심 약 10분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "디팰리스아파트",
          "build_year": null,
          "lat": 37.568611,
          "lng": 126.971785,
          "straight_m": 368,
          "walk_m": 460,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "정동상림원아파트",
          "build_year": null,
          "lat": 37.568291,
          "lng": 126.970774,
          "straight_m": 422,
          "walk_m": 528,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "정동아파트",
          "build_year": null,
          "lat": 37.567286,
          "lng": 126.970344,
          "straight_m": 420,
          "walk_m": 525,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "1호선",
              "2호선"
            ],
            "is_transfer": true,
            "lat": 37.565345,
            "lng": 126.977198,
            "straight_m": 232,
            "walk_m": 290,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "광화문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.571648,
            "lng": 126.976497,
            "straight_m": 587,
            "walk_m": 734,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "을지로입구역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.566036,
            "lng": 126.982195,
            "straight_m": 636,
            "walk_m": 795,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "서대문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.565752,
            "lng": 126.966638,
            "straight_m": 742,
            "walk_m": 928,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "종각역",
            "sido": "서울",
            "lines": [
              "1호선"
            ],
            "is_transfer": false,
            "lat": 37.570228,
            "lng": 126.983151,
            "straight_m": 829,
            "walk_m": 1036,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_sh-sale-20261228-7",
              "sido": "서울",
              "sigungu": "",
              "tier": "대형",
              "name": "서울 대형학원가",
              "count": 137,
              "lat": 37.566297,
              "lng": 126.976478,
              "straight_m": 132,
              "walk_m": 165,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 240,
            "walk_m": 300,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "서울미동초등학교",
            "sido": "서울",
            "lat": 37.563421,
            "lng": 126.965913,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 871,
            "walk_m": 1089,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 499,
            "walk_m": 624,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "인창중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.56533,
            "lng": 126.964205,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 960,
            "walk_m": 1200,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 663,
            "walk_m": 829,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 709,
            "walk_m": 886,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 666,
            "walk_m": 832,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "롯데문화센터 롯데백화점 본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565779,
            "lng": 126.980552,
            "straight_m": 496,
            "walk_m": 620,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "보비움 롯데백화점본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565518,
            "lng": 126.980633,
            "straight_m": 508,
            "walk_m": 635,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 13,
            "lat": 37.565779,
            "lng": 126.977357,
            "straight_m": 223,
            "walk_m": 279,
            "walk_min": 5,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 1.37
          }
        ]
      }
    },
    "apt-2026820016": {
      "apt_id": "apt-2026820016",
      "apt_name": "안산신길2 A-1블록 신혼희망타운(공공분양)(본청약)",
      "center_lat": 37.33485,
      "center_lng": 126.78317,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "안산시 단원구",
      "dong": "신길동",
      "addr": "경기도 안산시 단원구 신길동 일원 안산신길2 공공주택지구 내 A-1블록",
      "sale_price_84": 45900,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 70,
          "transfers": 1,
          "straight_km": 30.8,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 57,
          "transfers": 1,
          "straight_km": 24.2,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 65,
          "transfers": 1,
          "straight_km": 28.2,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "B",
          "workers": 242000,
          "district": "단원구",
          "note": "단원구 약 24만명"
        },
        "transit": {
          "grade": "C",
          "note": "강남 약 65분 · 부도심 약 57분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "휴먼시아3단지아파트",
          "build_year": null,
          "lat": 37.336124,
          "lng": 126.782673,
          "straight_m": 148,
          "walk_m": 185,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "안산아이파크아파트",
          "build_year": null,
          "lat": 37.33437,
          "lng": 126.785621,
          "straight_m": 223,
          "walk_m": 279,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "휴먼시아4단지아파트",
          "build_year": null,
          "lat": 37.336699,
          "lng": 126.785804,
          "straight_m": 311,
          "walk_m": 389,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "안산역",
            "sido": "경기",
            "lines": [
              "수인분당선"
            ],
            "is_transfer": false,
            "lat": 37.327401,
            "lng": 126.788019,
            "straight_m": 933,
            "walk_m": 1166,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": []
        },
        "elementary": [
          {
            "name": "신길초등학교",
            "sido": "경기",
            "lat": 37.33586,
            "lng": 126.78043,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 267,
            "walk_m": 334,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "안산대월초등학교",
            "sido": "경기",
            "lat": 37.33584,
            "lng": 126.787196,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 373,
            "walk_m": 466,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "신길중학교",
            "sido": "경기",
            "sigungu": "안산시 단원구",
            "lat": 37.337088,
            "lng": 126.787572,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 462,
            "walk_m": 578,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "트레이더스홀세일클럽 안산점",
            "brand": "트레이더스",
            "sido": "경기",
            "lat": 37.331059,
            "lng": 126.784895,
            "straight_m": 448,
            "walk_m": 560,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": []
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "apt-2026000647": {
      "apt_id": "apt-2026000647",
      "apt_name": "구리갈매역세권 S-1블록 우미 린 더 시그니처",
      "center_lat": 37.5968,
      "center_lng": 127.1236,
      "coord_source": "fallback_district",
      "sido": "경기",
      "sigungu": "구리시",
      "dong": "",
      "addr": "경기도 구리시 구리갈매역세권 공공주택지구 S1BL",
      "sale_price_84": 80400,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 36,
          "transfers": 1,
          "straight_km": 13.4,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 48,
          "transfers": 1,
          "straight_km": 19.5,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 37,
          "transfers": 1,
          "straight_km": 13.9,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "D",
          "workers": 75000,
          "district": "구리시",
          "note": "구리시 약 8만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 37분 · 부도심 약 36분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "중흥S-클래스힐더포레아파트",
          "build_year": null,
          "lat": 37.599538,
          "lng": 127.120481,
          "straight_m": 410,
          "walk_m": 512,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "아차산어울림아파트",
          "build_year": 2010,
          "lat": 37.597283,
          "lng": 127.129448,
          "straight_m": 518,
          "walk_m": 648,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 77000,
            "latest_jeonse": 55500,
            "latest_jeonse_ratio": 72.1,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 3400,
            "diff_pct": 4.4,
            "label": "주변 시세 수준"
          }
        },
        {
          "name": "교문금호어울림아파트",
          "build_year": null,
          "lat": 37.599503,
          "lng": 127.12903,
          "straight_m": 565,
          "walk_m": 706,
          "walk_min": 11,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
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
            "name": "도림초등학교",
            "sido": "경기",
            "lat": 37.593285,
            "lng": 127.130007,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 687,
            "walk_m": 859,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "교문초등학교",
            "sido": "경기",
            "lat": 37.598204,
            "lng": 127.133602,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 895,
            "walk_m": 1119,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "서울삼육중학교",
            "sido": "경기",
            "sigungu": "구리시",
            "lat": 37.595839,
            "lng": 127.124852,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 154,
            "walk_m": 192,
            "walk_min": 3,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "한양대학교 구리병원",
            "grade": "상급종합",
            "sido": "경기",
            "lat": 37.601305,
            "lng": 127.132381,
            "straight_m": 922,
            "walk_m": 1152,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "CU 이문안호수공원점",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.595426,
            "lng": 127.131406,
            "straight_m": 704,
            "walk_m": 880,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "이문안호수공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.594559,
            "lng": 127.132034,
            "straight_m": 784,
            "walk_m": 980,
            "walk_min": 15,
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
    "apt-2026000656": {
      "apt_id": "apt-2026000656",
      "apt_name": "고양창릉지구 S-2블록 공공분양주택",
      "center_lat": 37.62515,
      "center_lng": 126.86238,
      "coord_source": "kakao_dong",
      "sido": "경기",
      "sigungu": "고양시 덕양구",
      "dong": "도내동",
      "addr": "경기도 고양시 덕양구 도내동 일원 고양창릉 공공주택지구내 S-2블록",
      "sale_price_84": 84600,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 34,
          "transfers": 1,
          "straight_km": 12.1,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 35,
          "transfers": 1,
          "straight_km": 12.7,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 50,
          "transfers": 1,
          "straight_km": 20.3,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 158000,
          "district": "덕양구",
          "note": "덕양구 약 16만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 50분 · 부도심 약 34분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "고양창릉S4아파트 (2030년03월예정)",
          "build_year": null,
          "lat": 37.625915,
          "lng": 126.863207,
          "straight_m": 112,
          "walk_m": 140,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "고양창릉S3아파트 (2030년02월예정)",
          "build_year": null,
          "lat": 37.62443,
          "lng": 126.858905,
          "straight_m": 316,
          "walk_m": 395,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "원흥호반베르디움더퍼스트아파트",
          "build_year": 2017,
          "lat": 37.627916,
          "lng": 126.864462,
          "straight_m": 358,
          "walk_m": 448,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 96500,
            "latest_jeonse": 51000,
            "latest_jeonse_ratio": 52.8,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -11900,
            "diff_pct": -12.3,
            "label": "주변 대비 저렴"
          }
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_apt-2026000656",
              "sido": "경기",
              "sigungu": "고양시 덕양구",
              "tier": "소규모",
              "name": "도내동 소규모학원가",
              "count": 82,
              "lat": 37.628479,
              "lng": 126.868266,
              "straight_m": 637,
              "walk_m": 796,
              "walk_min": 12,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "흥도초등학교",
            "sido": "경기",
            "lat": 37.628123,
            "lng": 126.871926,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 903,
            "walk_m": 1129,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "도래울중학교",
            "sido": "경기",
            "sigungu": "고양시 덕양구",
            "lat": 37.632095,
            "lng": 126.868765,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 955,
            "walk_m": 1194,
            "walk_min": 18,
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
        "transit_projects": []
      }
    },
    "apt-2026000655": {
      "apt_id": "apt-2026000655",
      "apt_name": "고양창릉지구 S-2블록 지분적립형 분양주택",
      "center_lat": 37.62515,
      "center_lng": 126.86238,
      "coord_source": "kakao_dong",
      "sido": "경기",
      "sigungu": "고양시 덕양구",
      "dong": "도내동",
      "addr": "경기도 고양시 덕양구 도내동 일원 고양창릉 공공주택지구내 S-2블록",
      "sale_price_84": 84200,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 34,
          "transfers": 1,
          "straight_km": 12.1,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 35,
          "transfers": 1,
          "straight_km": 12.7,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 50,
          "transfers": 1,
          "straight_km": 20.3,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 158000,
          "district": "덕양구",
          "note": "덕양구 약 16만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 50분 · 부도심 약 34분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "고양창릉S4아파트 (2030년03월예정)",
          "build_year": null,
          "lat": 37.625915,
          "lng": 126.863207,
          "straight_m": 112,
          "walk_m": 140,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "고양창릉S3아파트 (2030년02월예정)",
          "build_year": null,
          "lat": 37.62443,
          "lng": 126.858905,
          "straight_m": 316,
          "walk_m": 395,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "원흥호반베르디움더퍼스트아파트",
          "build_year": 2017,
          "lat": 37.627916,
          "lng": 126.864462,
          "straight_m": 358,
          "walk_m": 448,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 96500,
            "latest_jeonse": 51000,
            "latest_jeonse_ratio": 52.8,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -12300,
            "diff_pct": -12.7,
            "label": "주변 대비 저렴"
          }
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_apt-2026000655",
              "sido": "경기",
              "sigungu": "고양시 덕양구",
              "tier": "소규모",
              "name": "도내동 소규모학원가",
              "count": 82,
              "lat": 37.628479,
              "lng": 126.868266,
              "straight_m": 637,
              "walk_m": 796,
              "walk_min": 12,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "흥도초등학교",
            "sido": "경기",
            "lat": 37.628123,
            "lng": 126.871926,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 903,
            "walk_m": 1129,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "도래울중학교",
            "sido": "경기",
            "sigungu": "고양시 덕양구",
            "lat": 37.632095,
            "lng": 126.868765,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 955,
            "walk_m": 1194,
            "walk_min": 18,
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
        "transit_projects": []
      }
    },
    "rem-2026910333": {
      "apt_id": "rem-2026910333",
      "apt_name": "더샵 천안라크원 (무순위)",
      "center_lat": 36.85065,
      "center_lng": 127.14101,
      "coord_source": "kakao_addr",
      "sido": "충남",
      "sigungu": "천안시 서북구",
      "dong": "부대동",
      "addr": "충청남도 천안시 서북구 부대동 354번지 일원",
      "sale_price_84": 67900,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "천안지방산업단지 근린공원운동장",
        "drive_min": 7,
        "straight_km": 1.7,
        "lat": 36.855141,
        "lng": 127.122233,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "천안지방산업단지 근린공원운동장",
        "drive_min": 7,
        "straight_km": 1.7,
        "lat": 36.855141,
        "lng": 127.122233,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "B",
          "workers": 235000,
          "district": "서북구",
          "note": "서북구 약 24만명"
        },
        "transit": {
          "grade": "A",
          "note": "천안지방산업단지 근린공원운동장 자차 약 7분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "천안아이파크시티5단지아파트 (2029년01월예정)",
          "build_year": null,
          "lat": 36.848632,
          "lng": 127.141297,
          "straight_m": 226,
          "walk_m": 282,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "천안아이파크시티4단지아파트 (2029년06월예정)",
          "build_year": null,
          "lat": 36.848633,
          "lng": 127.143899,
          "straight_m": 341,
          "walk_m": 426,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "천안아이파크시티3단지아파트 (2029년06월예정)",
          "build_year": null,
          "lat": 36.846682,
          "lng": 127.144309,
          "straight_m": 530,
          "walk_m": 662,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [],
          "small": []
        },
        "elementary": [],
        "middle": [
          {
            "name": "천안부성중학교",
            "sido": "충남",
            "sigungu": "천안시 서북구",
            "lat": 36.847421,
            "lng": 127.149753,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 857,
            "walk_m": 1071,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "천안농협하나로마트 성성점",
            "brand": "하나로마트",
            "sido": "충남",
            "lat": 36.847335,
            "lng": 127.140286,
            "straight_m": 374,
            "walk_m": 468,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "성성호수공원",
            "sido": "충남",
            "area_sqm": 100000,
            "lat": 36.847881,
            "lng": 127.135925,
            "straight_m": 547,
            "walk_m": 684,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "엘리프성성호수공원1단지아파트 (2029년03월예정)",
            "sido": "충남",
            "area_sqm": 100000,
            "lat": 36.851933,
            "lng": 127.134558,
            "straight_m": 592,
            "walk_m": 740,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "caution_single": [
          {
            "name": "IBK기업은행 천안산단",
            "category": "산업단지",
            "sido": "충남",
            "lat": 36.857281,
            "lng": 127.135874,
            "straight_m": 868,
            "walk_m": 1085,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ]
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
            "straight_km": 0.61
          }
        ]
      }
    },
    "lh-sale-0000061242": {
      "apt_id": "lh-sale-0000061242",
      "apt_name": "고양창릉 S-2블록 지분적립형 분양주택 입주자모집공고",
      "center_lat": 37.64553,
      "center_lng": 126.88661,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "",
      "dong": "",
      "addr": "경기도 고양창릉 S-2블록 지분적립형 분양주택 입주자모집공고",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 33,
          "transfers": 1,
          "straight_km": 11.9,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 38,
          "transfers": 1,
          "straight_km": 14.2,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 50,
          "transfers": 1,
          "straight_km": 20.6,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "경기",
          "note": "경기 약 12만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 50분 · 부도심 약 33분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "B",
          "note": "1km 백화점 1 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "동산마을호반베르디움21단지아파트",
          "build_year": null,
          "lat": 37.645356,
          "lng": 126.884819,
          "straight_m": 159,
          "walk_m": 199,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "창릉호반써밋아파트",
          "build_year": null,
          "lat": 37.64637,
          "lng": 126.889753,
          "straight_m": 292,
          "walk_m": 365,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "동산마을화성파크드림파티오",
          "build_year": null,
          "lat": 37.644136,
          "lng": 126.882913,
          "straight_m": 360,
          "walk_m": 450,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_lh-sale-0000061242",
              "sido": "경기",
              "sigungu": "",
              "tier": "대형",
              "name": "경기 대형학원가",
              "count": 100,
              "lat": 37.645156,
              "lng": 126.887045,
              "straight_m": 57,
              "walk_m": 71,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "고양동산초등학교",
            "sido": "경기",
            "lat": 37.646262,
            "lng": 126.886431,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 83,
            "walk_m": 104,
            "walk_min": 2,
            "walk_source": "estimated"
          },
          {
            "name": "창릉초등학교",
            "sido": "경기",
            "lat": 37.648142,
            "lng": 126.893199,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 649,
            "walk_m": 811,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "고양중학교",
            "sido": "경기",
            "sigungu": "",
            "lat": 37.6495,
            "lng": 126.88459,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 476,
            "walk_m": 595,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "트레이더스 홀세일 클럽 고양점",
            "brand": "트레이더스",
            "sido": "경기",
            "lat": 37.646234,
            "lng": 126.892896,
            "straight_m": 559,
            "walk_m": 699,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "미쏘 신세계백화점스타필드고양점",
            "brand": "신세계백화점",
            "sido": "경기",
            "lat": 37.647047,
            "lng": 126.895915,
            "straight_m": 836,
            "walk_m": 1045,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "덕수근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.645549,
            "lng": 126.879266,
            "straight_m": 647,
            "walk_m": 809,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "삼송근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.645659,
            "lng": 126.893993,
            "straight_m": 650,
            "walk_m": 812,
            "walk_min": 13,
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
    "lh-sale-0000061241": {
      "apt_id": "lh-sale-0000061241",
      "apt_name": "병점복합타운 주복1블록 오피스텔 분양광고",
      "center_lat": 37.2775,
      "center_lng": 127.0124,
      "coord_source": "fallback_region",
      "sido": "경기",
      "sigungu": "",
      "dong": "",
      "addr": "경기도 병점복합타운 주복1블록 오피스텔 분양광고",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 73,
          "transfers": 1,
          "straight_km": 32.2,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 65,
          "transfers": 1,
          "straight_km": 28.2,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 58,
          "transfers": 1,
          "straight_km": 24.5,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "경기",
          "note": "경기 약 12만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 58분 · 부도심 약 65분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "소라",
          "build_year": null,
          "lat": 37.278937,
          "lng": 127.0181,
          "straight_m": 529,
          "walk_m": 661,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "이지빌아파트",
          "build_year": null,
          "lat": 37.272376,
          "lng": 127.013803,
          "straight_m": 583,
          "walk_m": 729,
          "walk_min": 11,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "스카이빌1",
          "build_year": null,
          "lat": 37.272595,
          "lng": 127.017261,
          "straight_m": 695,
          "walk_m": 869,
          "walk_min": 13,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_lh-sale-0000061241",
              "sido": "경기",
              "sigungu": "",
              "tier": "대형",
              "name": "경기 대형학원가",
              "count": 139,
              "lat": 37.277277,
              "lng": 127.016292,
              "straight_m": 345,
              "walk_m": 431,
              "walk_min": 7,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "남창초등학교",
            "sido": "경기",
            "lat": 37.27831,
            "lng": 127.014106,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 176,
            "walk_m": 220,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "매산초등학교",
            "sido": "경기",
            "lat": 37.272155,
            "lng": 127.010711,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 613,
            "walk_m": 766,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "수원초등학교",
            "sido": "경기",
            "lat": 37.277788,
            "lng": 127.004273,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 720,
            "walk_m": 900,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "삼일중학교",
            "sido": "경기",
            "sigungu": "",
            "lat": 37.284275,
            "lng": 127.019026,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 955,
            "walk_m": 1194,
            "walk_min": 18,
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
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 15,
            "lat": 37.278411,
            "lng": 127.016422,
            "straight_m": 370,
            "walk_m": 462,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-C",
            "station": "수원역",
            "sido": "경기",
            "status": "착공확정",
            "target_open": "2028년 이후",
            "note": "강남 20분대 직결",
            "lat": 37.2659,
            "lng": 126.9999,
            "straight_km": 1.7
          }
        ]
      }
    },
    "lh-sale-0000061243": {
      "apt_id": "lh-sale-0000061243",
      "apt_name": "안산신길2 A-1블록 신혼희망타운(공공분양) 입주자모집공고",
      "center_lat": 37.27,
      "center_lng": 127.0154,
      "coord_source": "fallback_region",
      "sido": "경기",
      "sigungu": "",
      "dong": "",
      "addr": "경기도 안산신길2 A-1블록 신혼희망타운(공공분양) 입주자모집공고",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 75,
          "transfers": 1,
          "straight_km": 33.1,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 67,
          "transfers": 1,
          "straight_km": 29.1,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 60,
          "transfers": 1,
          "straight_km": 25.4,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "경기",
          "note": "경기 약 12만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 60분 · 부도심 약 67분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "아이제이빌아파트",
          "build_year": null,
          "lat": 37.269419,
          "lng": 127.01536,
          "straight_m": 65,
          "walk_m": 81,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "만강아파트",
          "build_year": null,
          "lat": 37.270575,
          "lng": 127.016009,
          "straight_m": 84,
          "walk_m": 105,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "블루오션아파트",
          "build_year": null,
          "lat": 37.269261,
          "lng": 127.014185,
          "straight_m": 135,
          "walk_m": 169,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "매교역",
            "sido": "경기",
            "lines": [
              "수인분당선"
            ],
            "is_transfer": false,
            "lat": 37.265483,
            "lng": 127.01589,
            "straight_m": 504,
            "walk_m": 630,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_lh-sale-0000061243",
              "sido": "경기",
              "sigungu": "",
              "tier": "대형",
              "name": "경기 대형학원가",
              "count": 215,
              "lat": 37.269554,
              "lng": 127.014828,
              "straight_m": 71,
              "walk_m": 89,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "매교초등학교",
            "sido": "경기",
            "lat": 37.269006,
            "lng": 127.018372,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 285,
            "walk_m": 356,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "매산초등학교",
            "sido": "경기",
            "lat": 37.272155,
            "lng": 127.010711,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 479,
            "walk_m": 599,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "세류초등학교",
            "sido": "경기",
            "lat": 37.266583,
            "lng": 127.010002,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 610,
            "walk_m": 762,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "권선초등학교",
            "sido": "경기",
            "lat": 37.263334,
            "lng": 127.021731,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 929,
            "walk_m": 1161,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "수원중학교",
            "sido": "경기",
            "sigungu": "",
            "lat": 37.267454,
            "lng": 127.018769,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 411,
            "walk_m": 514,
            "walk_min": 8,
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
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 10,
            "lat": 37.270816,
            "lng": 127.016125,
            "straight_m": 111,
            "walk_m": 139,
            "walk_min": 3,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-C",
            "station": "수원역",
            "sido": "경기",
            "status": "착공확정",
            "target_open": "2028년 이후",
            "note": "강남 20분대 직결",
            "lat": 37.2659,
            "lng": 126.9999,
            "straight_km": 1.45
          }
        ]
      }
    },
    "lh-sale-0000061244": {
      "apt_id": "lh-sale-0000061244",
      "apt_name": "고양창릉 S-2블록 공공분양주택 입주자모집공고",
      "center_lat": 37.64553,
      "center_lng": 126.88661,
      "coord_source": "kakao_addr",
      "sido": "경기",
      "sigungu": "",
      "dong": "",
      "addr": "경기도 고양창릉 S-2블록 공공분양주택 입주자모집공고",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 33,
          "transfers": 1,
          "straight_km": 11.9,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 38,
          "transfers": 1,
          "straight_km": 14.2,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 50,
          "transfers": 1,
          "straight_km": 20.6,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "경기",
          "note": "경기 약 12만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 50분 · 부도심 약 33분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "B",
          "note": "1km 백화점 1 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "동산마을호반베르디움21단지아파트",
          "build_year": null,
          "lat": 37.645356,
          "lng": 126.884819,
          "straight_m": 159,
          "walk_m": 199,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "창릉호반써밋아파트",
          "build_year": null,
          "lat": 37.64637,
          "lng": 126.889753,
          "straight_m": 292,
          "walk_m": 365,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "동산마을화성파크드림파티오",
          "build_year": null,
          "lat": 37.644136,
          "lng": 126.882913,
          "straight_m": 360,
          "walk_m": 450,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_lh-sale-0000061244",
              "sido": "경기",
              "sigungu": "",
              "tier": "대형",
              "name": "경기 대형학원가",
              "count": 100,
              "lat": 37.645156,
              "lng": 126.887045,
              "straight_m": 57,
              "walk_m": 71,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "고양동산초등학교",
            "sido": "경기",
            "lat": 37.646262,
            "lng": 126.886431,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 83,
            "walk_m": 104,
            "walk_min": 2,
            "walk_source": "estimated"
          },
          {
            "name": "창릉초등학교",
            "sido": "경기",
            "lat": 37.648142,
            "lng": 126.893199,
            "students_per_class": 23.4,
            "students_per_class_source": "sido_avg",
            "straight_m": 649,
            "walk_m": 811,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "고양중학교",
            "sido": "경기",
            "sigungu": "",
            "lat": 37.6495,
            "lng": 126.88459,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 476,
            "walk_m": 595,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "트레이더스 홀세일 클럽 고양점",
            "brand": "트레이더스",
            "sido": "경기",
            "lat": 37.646234,
            "lng": 126.892896,
            "straight_m": 559,
            "walk_m": 699,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "미쏘 신세계백화점스타필드고양점",
            "brand": "신세계백화점",
            "sido": "경기",
            "lat": 37.647047,
            "lng": 126.895915,
            "straight_m": 836,
            "walk_m": 1045,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "덕수근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.645549,
            "lng": 126.879266,
            "straight_m": 647,
            "walk_m": 809,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "삼송근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.645659,
            "lng": 126.893993,
            "straight_m": 650,
            "walk_m": 812,
            "walk_min": 13,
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
    "sh-sale-20261230-1": {
      "apt_id": "sh-sale-20261230-1",
      "apt_name": "2026년 가양동 육아 협동조합주택(이음채) 잔여세대 입주자 모집공고(2026. 6. 23.) 예비 4차 당첨자 발표",
      "center_lat": 37.56937,
      "center_lng": 126.84732,
      "coord_source": "kakao_dong",
      "sido": "서울",
      "sigungu": "",
      "dong": "가양동",
      "addr": "서울 2026년 가양동 육아 협동조합주택(이음채) 잔여세대 입주자 모집공고(2026. 6. 23.) 예비 4차 당첨자 발표",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 32,
          "transfers": 1,
          "straight_km": 11.4,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 27,
          "transfers": 1,
          "straight_km": 8.6,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 45,
          "transfers": 1,
          "straight_km": 17.8,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 45분 · 부도심 약 27분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "가양2단지성지아파트",
          "build_year": null,
          "lat": 37.570417,
          "lng": 126.84714,
          "straight_m": 117,
          "walk_m": 146,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "한보구암마을아파트",
          "build_year": null,
          "lat": 37.568097,
          "lng": 126.848965,
          "straight_m": 203,
          "walk_m": 254,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "가양중앙하이츠아파트",
          "build_year": null,
          "lat": 37.569791,
          "lng": 126.849265,
          "straight_m": 178,
          "walk_m": 222,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "양천향교역",
            "sido": "서울",
            "lines": [
              "9호선"
            ],
            "is_transfer": false,
            "lat": 37.568081,
            "lng": 126.841979,
            "straight_m": 492,
            "walk_m": 615,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_sh-sale-20261230-1",
              "sido": "서울",
              "sigungu": "",
              "tier": "소규모",
              "name": "가양동 소규모학원가",
              "count": 88,
              "lat": 37.569249,
              "lng": 126.847182,
              "straight_m": 18,
              "walk_m": 22,
              "walk_min": 1,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "서울탑산초등학교",
            "sido": "서울",
            "lat": 37.567096,
            "lng": 126.852453,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 518,
            "walk_m": 648,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울등양초등학교",
            "sido": "서울",
            "lat": 37.565036,
            "lng": 126.844747,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 533,
            "walk_m": 666,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울양천초등학교",
            "sido": "서울",
            "lat": 37.570362,
            "lng": 126.839814,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 671,
            "walk_m": 839,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "서울등현초등학교",
            "sido": "서울",
            "lat": 37.561375,
            "lng": 126.847657,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 889,
            "walk_m": 1111,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "성재중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.569541,
            "lng": 126.845286,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 180,
            "walk_m": 225,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "공암나루근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.570635,
            "lng": 126.849087,
            "straight_m": 210,
            "walk_m": 262,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "공암나루 근린공원 개방화장실",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.570649,
            "lng": 126.849109,
            "straight_m": 212,
            "walk_m": 265,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ],
        "caution_single": [
          {
            "name": "마곡일반산업단지",
            "category": "산업단지",
            "sido": "서울",
            "lat": 37.568922,
            "lng": 126.837608,
            "straight_m": 857,
            "walk_m": 1071,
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
    "sh-sale-20261229-3": {
      "apt_id": "sh-sale-20261229-3",
      "apt_name": "[청년형] 특화형 매입임대주택 입주자 모집 공고(운영기관 : 유니버설하우징협동조합)",
      "center_lat": 37.569,
      "center_lng": 126.972,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 [청년형] 특화형 매입임대주택 입주자 모집 공고(운영기관 : 유니버설하우징협동조합)",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 11,
          "transfers": 0,
          "straight_km": 0.6,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 23,
          "transfers": 1,
          "straight_km": 6.7,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 28,
          "transfers": 1,
          "straight_km": 9.3,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 28분 · 부도심 약 11분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "디팰리스아파트",
          "build_year": null,
          "lat": 37.568611,
          "lng": 126.971785,
          "straight_m": 47,
          "walk_m": 59,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "정동상림원아파트",
          "build_year": null,
          "lat": 37.568291,
          "lng": 126.970774,
          "straight_m": 134,
          "walk_m": 168,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "정동아파트",
          "build_year": null,
          "lat": 37.567286,
          "lng": 126.970344,
          "straight_m": 240,
          "walk_m": 300,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "광화문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.571648,
            "lng": 126.976497,
            "straight_m": 494,
            "walk_m": 618,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서대문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.565752,
            "lng": 126.966638,
            "straight_m": 595,
            "walk_m": 744,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "1호선",
              "2호선"
            ],
            "is_transfer": true,
            "lat": 37.565345,
            "lng": 126.977198,
            "straight_m": 612,
            "walk_m": 765,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "경복궁역",
            "sido": "서울",
            "lines": [
              "3호선"
            ],
            "is_transfer": false,
            "lat": 37.575806,
            "lng": 126.973691,
            "straight_m": 771,
            "walk_m": 964,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "을지로입구역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.566036,
            "lng": 126.982195,
            "straight_m": 957,
            "walk_m": 1196,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_sh-sale-20261229-3",
              "sido": "서울",
              "sigungu": "",
              "tier": "대형",
              "name": "서울 대형학원가",
              "count": 139,
              "lat": 37.569436,
              "lng": 126.972693,
              "straight_m": 78,
              "walk_m": 98,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 232,
            "walk_m": 290,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "서울금화초등학교",
            "sido": "서울",
            "lat": 37.568837,
            "lng": 126.963054,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 789,
            "walk_m": 986,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "서울미동초등학교",
            "sido": "서울",
            "lat": 37.563421,
            "lng": 126.965913,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 820,
            "walk_m": 1025,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "경기초등학교",
            "sido": "서울",
            "lat": 37.565182,
            "lng": 126.962784,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 917,
            "walk_m": 1146,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 374,
            "walk_m": 468,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "인창중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.56533,
            "lng": 126.964205,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 799,
            "walk_m": 999,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "동명여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.568664,
            "lng": 126.962279,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 858,
            "walk_m": 1072,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 364,
            "walk_m": 455,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 487,
            "walk_m": 609,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 541,
            "walk_m": 676,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "서서울농협하나로마트 사직점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.574707,
            "lng": 126.969991,
            "straight_m": 659,
            "walk_m": 824,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "롯데문화센터 롯데백화점 본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565779,
            "lng": 126.980552,
            "straight_m": 834,
            "walk_m": 1042,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "보비움 롯데백화점본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565518,
            "lng": 126.980633,
            "straight_m": 854,
            "walk_m": 1068,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "월암근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.571065,
            "lng": 126.96567,
            "straight_m": 603,
            "walk_m": 754,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 7,
            "lat": 37.571277,
            "lng": 126.974399,
            "straight_m": 330,
            "walk_m": 412,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 1.59
          }
        ]
      }
    },
    "lh-sale-0000061227": {
      "apt_id": "lh-sale-0000061227",
      "apt_name": "행정중심복합도시 5-1L1BL 단지내 오피스텔 잔여호실 분양광고",
      "center_lat": 36.4826,
      "center_lng": 127.295,
      "coord_source": "fallback_district",
      "sido": "세종",
      "sigungu": "세종시",
      "dong": "",
      "addr": "세종특별자치시 행정중심복합도시 5-1L1BL 단지내 오피스텔 잔여호실 분양광고",
      "sale_price_84": null,
      "cbd_commute": null,
      "regional_cbd_drive": {
        "label": "세종국책연구단지",
        "drive_min": 6,
        "straight_km": 1.6,
        "lat": 36.495011,
        "lng": 127.304649,
        "source": "kakao_industrial"
      },
      "regional_industrial_drive": {
        "label": "세종국책연구단지",
        "drive_min": 6,
        "straight_km": 1.6,
        "lat": 36.495011,
        "lng": 127.304649,
        "source": "kakao_industrial"
      },
      "location_grades": {
        "scope": "regional",
        "work": {
          "grade": "C",
          "workers": 155000,
          "district": "세종시",
          "note": "세종시 약 16만명"
        },
        "transit": {
          "grade": "A",
          "note": "세종국책연구단지 자차 약 6분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "C",
          "note": "1km 백화점 0 · 대형마트 1"
        }
      },
      "nearby_apts": [
        {
          "name": "호려울마을10단지중흥S클래스리버뷰2차아파트",
          "build_year": null,
          "lat": 36.482441,
          "lng": 127.294399,
          "straight_m": 57,
          "walk_m": 71,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "새샘마을3단지세종모아미래도리버시티아파트",
          "build_year": null,
          "lat": 36.483946,
          "lng": 127.296837,
          "straight_m": 222,
          "walk_m": 278,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "호려울마을9단지한양수자인와이즈시티아파트",
          "build_year": null,
          "lat": 36.480466,
          "lng": 127.295713,
          "straight_m": 246,
          "walk_m": 308,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_lh-sale-0000061227",
              "sido": "세종",
              "sigungu": "세종시",
              "tier": "대형",
              "name": "세종시 대형학원가",
              "count": 282,
              "lat": 36.482207,
              "lng": 127.294512,
              "straight_m": 62,
              "walk_m": 78,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "보람초등학교",
            "sido": "세종",
            "lat": 36.479658,
            "lng": 127.293291,
            "students_per_class": 22.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 361,
            "walk_m": 451,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "소담초등학교",
            "sido": "세종",
            "lat": 36.483181,
            "lng": 127.30146,
            "students_per_class": 22.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 581,
            "walk_m": 726,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "글벗초등학교",
            "sido": "세종",
            "lat": 36.487359,
            "lng": 127.298195,
            "students_per_class": 22.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 601,
            "walk_m": 751,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "보람중학교",
            "sido": "세종",
            "sigungu": "세종시",
            "lat": 36.477669,
            "lng": 127.293343,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 568,
            "walk_m": 710,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "소담중학교",
            "sido": "세종",
            "sigungu": "세종시",
            "lat": 36.482093,
            "lng": 127.301576,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 591,
            "walk_m": 739,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "글벗중학교",
            "sido": "세종",
            "sigungu": "세종시",
            "lat": 36.488588,
            "lng": 127.298901,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 752,
            "walk_m": 940,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "세종강남농협 하나로마트 보람점",
            "brand": "하나로마트",
            "sido": "세종",
            "lat": 36.477361,
            "lng": 127.287919,
            "straight_m": 860,
            "walk_m": 1075,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "호려울뜰근린공원",
            "sido": "세종",
            "area_sqm": 100000,
            "lat": 36.483721,
            "lng": 127.294704,
            "straight_m": 127,
            "walk_m": 159,
            "walk_min": 3,
            "walk_source": "estimated"
          },
          {
            "name": "새숨뜰근린공원",
            "sido": "세종",
            "area_sqm": 100000,
            "lat": 36.478913,
            "lng": 127.291546,
            "straight_m": 513,
            "walk_m": 641,
            "walk_min": 10,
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
    "sh-sale-20261228-8": {
      "apt_id": "sh-sale-20261228-8",
      "apt_name": "2026년 2차 청년 매입임대주택 입주자 모집공고(2026. 12. 28.)",
      "center_lat": 37.569,
      "center_lng": 126.975,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 2026년 2차 청년 매입임대주택 입주자 모집공고(2026. 12. 28.)",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 11,
          "transfers": 0,
          "straight_km": 0.4,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 23,
          "transfers": 1,
          "straight_km": 6.9,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 28,
          "transfers": 1,
          "straight_km": 9.2,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 28분 · 부도심 약 11분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "디팰리스아파트",
          "build_year": null,
          "lat": 37.568611,
          "lng": 126.971785,
          "straight_m": 287,
          "walk_m": 359,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "미도파아파트",
          "build_year": null,
          "lat": 37.571434,
          "lng": 126.973676,
          "straight_m": 295,
          "walk_m": 369,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "신문로아파트",
          "build_year": null,
          "lat": 37.571323,
          "lng": 126.972959,
          "straight_m": 315,
          "walk_m": 394,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "광화문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.571648,
            "lng": 126.976497,
            "straight_m": 323,
            "walk_m": 404,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "1호선",
              "2호선"
            ],
            "is_transfer": true,
            "lat": 37.565345,
            "lng": 126.977198,
            "straight_m": 450,
            "walk_m": 562,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "을지로입구역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.566036,
            "lng": 126.982195,
            "straight_m": 715,
            "walk_m": 894,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "종각역",
            "sido": "서울",
            "lines": [
              "1호선"
            ],
            "is_transfer": false,
            "lat": 37.570228,
            "lng": 126.983151,
            "straight_m": 731,
            "walk_m": 914,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "경복궁역",
            "sido": "서울",
            "lines": [
              "3호선"
            ],
            "is_transfer": false,
            "lat": 37.575806,
            "lng": 126.973691,
            "straight_m": 766,
            "walk_m": 958,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_sh-sale-20261228-8",
              "sido": "서울",
              "sigungu": "",
              "tier": "대형",
              "name": "서울 대형학원가",
              "count": 164,
              "lat": 37.569867,
              "lng": 126.975808,
              "straight_m": 120,
              "walk_m": 150,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 55,
            "walk_m": 69,
            "walk_min": 2,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 578,
            "walk_m": 722,
            "walk_min": 11,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 626,
            "walk_m": 782,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 735,
            "walk_m": 919,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 756,
            "walk_m": 945,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "서서울농협하나로마트 사직점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.574707,
            "lng": 126.969991,
            "straight_m": 773,
            "walk_m": 966,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "롯데문화센터 롯데백화점 본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565779,
            "lng": 126.980552,
            "straight_m": 606,
            "walk_m": 758,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "보비움 롯데백화점본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565518,
            "lng": 126.980633,
            "straight_m": 630,
            "walk_m": 788,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "월암근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.571065,
            "lng": 126.96567,
            "straight_m": 854,
            "walk_m": 1068,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 12,
            "lat": 37.569571,
            "lng": 126.976467,
            "straight_m": 144,
            "walk_m": 180,
            "walk_min": 3,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 1.64
          }
        ]
      }
    },
    "sh-sale-20261231-2": {
      "apt_id": "sh-sale-20261231-2",
      "apt_name": "장기안심주택 2027년 4월 재계약 대상자 입주자격 심사결과",
      "center_lat": 37.5665,
      "center_lng": 126.972,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 장기안심주택 2027년 4월 재계약 대상자 입주자격 심사결과",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 11,
          "transfers": 0,
          "straight_km": 0.4,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 23,
          "transfers": 1,
          "straight_km": 6.5,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 28,
          "transfers": 1,
          "straight_km": 9.1,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 28분 · 부도심 약 11분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "정동아파트",
          "build_year": null,
          "lat": 37.567286,
          "lng": 126.970344,
          "straight_m": 170,
          "walk_m": 212,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "정동상림원아파트",
          "build_year": null,
          "lat": 37.568291,
          "lng": 126.970774,
          "straight_m": 227,
          "walk_m": 284,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "디팰리스아파트",
          "build_year": null,
          "lat": 37.568611,
          "lng": 126.971785,
          "straight_m": 236,
          "walk_m": 295,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "2호선",
              "1호선"
            ],
            "is_transfer": true,
            "lat": 37.563682,
            "lng": 126.975598,
            "straight_m": 446,
            "walk_m": 558,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "서대문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.565752,
            "lng": 126.966638,
            "straight_m": 480,
            "walk_m": 600,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "광화문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.571648,
            "lng": 126.976497,
            "straight_m": 696,
            "walk_m": 870,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "을지로입구역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.566036,
            "lng": 126.982195,
            "straight_m": 900,
            "walk_m": 1125,
            "walk_min": 17,
            "walk_source": "estimated"
          },
          {
            "name": "충정로역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.559763,
            "lng": 126.964492,
            "straight_m": 1000,
            "walk_m": 1250,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_sh-sale-20261231-2",
              "sido": "서울",
              "sigungu": "",
              "tier": "대형",
              "name": "서울 대형학원가",
              "count": 123,
              "lat": 37.566024,
              "lng": 126.970735,
              "straight_m": 123,
              "walk_m": 154,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 329,
            "walk_m": 411,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "서울미동초등학교",
            "sido": "서울",
            "lat": 37.563421,
            "lng": 126.965913,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 636,
            "walk_m": 795,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "경기초등학교",
            "sido": "서울",
            "lat": 37.565182,
            "lng": 126.962784,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 825,
            "walk_m": 1031,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "서울금화초등학교",
            "sido": "서울",
            "lat": 37.568837,
            "lng": 126.963054,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 830,
            "walk_m": 1038,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 235,
            "walk_m": 294,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "인창중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.56533,
            "lng": 126.964205,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 699,
            "walk_m": 874,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "동명여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.568664,
            "lng": 126.962279,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 890,
            "walk_m": 1112,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 423,
            "walk_m": 529,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 447,
            "walk_m": 559,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 406,
            "walk_m": 508,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "서서울농협하나로마트 사직점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.574707,
            "lng": 126.969991,
            "straight_m": 930,
            "walk_m": 1162,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "롯데문화센터 롯데백화점 본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565779,
            "lng": 126.980552,
            "straight_m": 758,
            "walk_m": 948,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "보비움 롯데백화점본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565518,
            "lng": 126.980633,
            "straight_m": 769,
            "walk_m": 961,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "서소문근린공원 출입구5",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560614,
            "lng": 126.969581,
            "straight_m": 688,
            "walk_m": 860,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "서소문 근린공원 출입구6",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560625,
            "lng": 126.969486,
            "straight_m": 690,
            "walk_m": 862,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 5,
            "lat": 37.566192,
            "lng": 126.975282,
            "straight_m": 291,
            "walk_m": 364,
            "walk_min": 6,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 1.32
          }
        ]
      }
    },
    "sh-sale-20270101-1": {
      "apt_id": "sh-sale-20270101-1",
      "apt_name": "NEW 2027년도 건설사업관리 건설엔지니어링 상호 공동도급 제한 시행 안내",
      "center_lat": 37.564,
      "center_lng": 126.972,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 NEW 2027년도 건설사업관리 건설엔지니어링 상호 공동도급 제한 시행 안내",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 11,
          "transfers": 0,
          "straight_km": 0.5,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 22,
          "transfers": 1,
          "straight_km": 6.3,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 27,
          "transfers": 1,
          "straight_km": 8.8,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 27분 · 부도심 약 11분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "덕수궁롯데캐슬아파트",
          "build_year": null,
          "lat": 37.563619,
          "lng": 126.970314,
          "straight_m": 155,
          "walk_m": 194,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "바비엥3아파트",
          "build_year": null,
          "lat": 37.563152,
          "lng": 126.969653,
          "straight_m": 227,
          "walk_m": 284,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "서소문아파트",
          "build_year": null,
          "lat": 37.562823,
          "lng": 126.968107,
          "straight_m": 367,
          "walk_m": 459,
          "walk_min": 7,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "2호선",
              "1호선"
            ],
            "is_transfer": true,
            "lat": 37.563682,
            "lng": 126.975598,
            "straight_m": 319,
            "walk_m": 399,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "서대문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.565752,
            "lng": 126.966638,
            "straight_m": 511,
            "walk_m": 639,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울역",
            "sido": "서울",
            "lines": [
              "경의중앙선",
              "1호선",
              "GTX-A"
            ],
            "is_transfer": true,
            "lat": 37.556933,
            "lng": 126.971318,
            "straight_m": 788,
            "walk_m": 985,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "충정로역",
            "sido": "서울",
            "lines": [
              "2호선",
              "5호선"
            ],
            "is_transfer": true,
            "lat": 37.559763,
            "lng": 126.964492,
            "straight_m": 812,
            "walk_m": 1015,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "회현역",
            "sido": "서울",
            "lines": [
              "4호선"
            ],
            "is_transfer": false,
            "lat": 37.558761,
            "lng": 126.978437,
            "straight_m": 813,
            "walk_m": 1016,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_sh-sale-20270101-1",
              "sido": "서울",
              "sigungu": "",
              "tier": "소규모",
              "name": "서울 소규모학원가",
              "count": 96,
              "lat": 37.563429,
              "lng": 126.97218,
              "straight_m": 65,
              "walk_m": 81,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "서울미동초등학교",
            "sido": "서울",
            "lat": 37.563421,
            "lng": 126.965913,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 540,
            "walk_m": 675,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 563,
            "walk_m": 704,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "경기초등학교",
            "sido": "서울",
            "lat": 37.565182,
            "lng": 126.962784,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 823,
            "walk_m": 1029,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "서울금화초등학교",
            "sido": "서울",
            "lat": 37.568837,
            "lng": 126.963054,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 954,
            "walk_m": 1192,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 355,
            "walk_m": 444,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "인창중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.56533,
            "lng": 126.964205,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 703,
            "walk_m": 879,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 563,
            "walk_m": 704,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 617,
            "walk_m": 771,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 437,
            "walk_m": 546,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "롯데마트 제타플렉스 서울역점",
            "brand": "롯데마트",
            "sido": "서울",
            "lat": 37.556009,
            "lng": 126.970218,
            "straight_m": 902,
            "walk_m": 1128,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "G car zone 롯데백화점 본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.563877,
            "lng": 126.980398,
            "straight_m": 740,
            "walk_m": 925,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "롯데백화점 주차타워",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.563769,
            "lng": 126.9804,
            "straight_m": 741,
            "walk_m": 926,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "서소문근린공원 출입구5",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560614,
            "lng": 126.969581,
            "straight_m": 433,
            "walk_m": 541,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "서소문 근린공원 출입구6",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560625,
            "lng": 126.969486,
            "straight_m": 436,
            "walk_m": 545,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 8,
            "lat": 37.562548,
            "lng": 126.976,
            "straight_m": 388,
            "walk_m": 485,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 1.04
          }
        ]
      }
    },
    "sh-sale-20261231-3": {
      "apt_id": "sh-sale-20261231-3",
      "apt_name": "2027년도 서울주택도시개발공사 건설사업관리용역사업자 사업수행능력평가위원 후보자 명단 공고",
      "center_lat": 37.569,
      "center_lng": 126.972,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 2027년도 서울주택도시개발공사 건설사업관리용역사업자 사업수행능력평가위원 후보자 명단 공고",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 11,
          "transfers": 0,
          "straight_km": 0.6,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 23,
          "transfers": 1,
          "straight_km": 6.7,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 28,
          "transfers": 1,
          "straight_km": 9.3,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 28분 · 부도심 약 11분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "디팰리스아파트",
          "build_year": null,
          "lat": 37.568611,
          "lng": 126.971785,
          "straight_m": 47,
          "walk_m": 59,
          "walk_min": 1,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "정동상림원아파트",
          "build_year": null,
          "lat": 37.568291,
          "lng": 126.970774,
          "straight_m": 134,
          "walk_m": 168,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "정동아파트",
          "build_year": null,
          "lat": 37.567286,
          "lng": 126.970344,
          "straight_m": 240,
          "walk_m": 300,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "광화문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.571648,
            "lng": 126.976497,
            "straight_m": 494,
            "walk_m": 618,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서대문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.565752,
            "lng": 126.966638,
            "straight_m": 595,
            "walk_m": 744,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "1호선",
              "2호선"
            ],
            "is_transfer": true,
            "lat": 37.565345,
            "lng": 126.977198,
            "straight_m": 612,
            "walk_m": 765,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "경복궁역",
            "sido": "서울",
            "lines": [
              "3호선"
            ],
            "is_transfer": false,
            "lat": 37.575806,
            "lng": 126.973691,
            "straight_m": 771,
            "walk_m": 964,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "을지로입구역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.566036,
            "lng": 126.982195,
            "straight_m": 957,
            "walk_m": 1196,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_sh-sale-20261231-3",
              "sido": "서울",
              "sigungu": "",
              "tier": "대형",
              "name": "서울 대형학원가",
              "count": 139,
              "lat": 37.569436,
              "lng": 126.972693,
              "straight_m": 78,
              "walk_m": 98,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 232,
            "walk_m": 290,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "서울금화초등학교",
            "sido": "서울",
            "lat": 37.568837,
            "lng": 126.963054,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 789,
            "walk_m": 986,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "서울미동초등학교",
            "sido": "서울",
            "lat": 37.563421,
            "lng": 126.965913,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 820,
            "walk_m": 1025,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "경기초등학교",
            "sido": "서울",
            "lat": 37.565182,
            "lng": 126.962784,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 917,
            "walk_m": 1146,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 374,
            "walk_m": 468,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "인창중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.56533,
            "lng": 126.964205,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 799,
            "walk_m": 999,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "동명여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.568664,
            "lng": 126.962279,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 858,
            "walk_m": 1072,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 364,
            "walk_m": 455,
            "walk_min": 7,
            "walk_source": "estimated"
          },
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 487,
            "walk_m": 609,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 541,
            "walk_m": 676,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "서서울농협하나로마트 사직점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.574707,
            "lng": 126.969991,
            "straight_m": 659,
            "walk_m": 824,
            "walk_min": 13,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "롯데문화센터 롯데백화점 본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565779,
            "lng": 126.980552,
            "straight_m": 834,
            "walk_m": 1042,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "보비움 롯데백화점본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.565518,
            "lng": 126.980633,
            "straight_m": 854,
            "walk_m": 1068,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "월암근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.571065,
            "lng": 126.96567,
            "straight_m": 603,
            "walk_m": 754,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 7,
            "lat": 37.571277,
            "lng": 126.974399,
            "straight_m": 330,
            "walk_m": 412,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 1.59
          }
        ]
      }
    },
    "sh-sale-20261229-6": {
      "apt_id": "sh-sale-20261229-6",
      "apt_name": "[청년형] 특화형 매입임대주택 입주자 모집 공고(운영기관 : 유니버설하우징협동조합)",
      "center_lat": 37.564,
      "center_lng": 126.975,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 [청년형] 특화형 매입임대주택 입주자 모집 공고(운영기관 : 유니버설하우징협동조합)",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 11,
          "transfers": 0,
          "straight_km": 0.3,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 23,
          "transfers": 1,
          "straight_km": 6.5,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 27,
          "transfers": 1,
          "straight_km": 8.7,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 27분 · 부도심 약 11분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "덕수궁롯데캐슬아파트",
          "build_year": null,
          "lat": 37.563619,
          "lng": 126.970314,
          "straight_m": 415,
          "walk_m": 519,
          "walk_min": 8,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "바비엥3아파트",
          "build_year": null,
          "lat": 37.563152,
          "lng": 126.969653,
          "straight_m": 481,
          "walk_m": 601,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "순화더샵아파트",
          "build_year": null,
          "lat": 37.560179,
          "lng": 126.972067,
          "straight_m": 497,
          "walk_m": 621,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "2호선",
              "1호선"
            ],
            "is_transfer": true,
            "lat": 37.563682,
            "lng": 126.975598,
            "straight_m": 64,
            "walk_m": 80,
            "walk_min": 2,
            "walk_source": "estimated"
          },
          {
            "name": "회현역",
            "sido": "서울",
            "lines": [
              "4호선"
            ],
            "is_transfer": false,
            "lat": 37.558761,
            "lng": 126.978437,
            "straight_m": 657,
            "walk_m": 821,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "을지로입구역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.566036,
            "lng": 126.982195,
            "straight_m": 673,
            "walk_m": 841,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "서대문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.565752,
            "lng": 126.966638,
            "straight_m": 762,
            "walk_m": 952,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "서울역",
            "sido": "서울",
            "lines": [
              "경의중앙선",
              "1호선",
              "GTX-A"
            ],
            "is_transfer": true,
            "lat": 37.556933,
            "lng": 126.971318,
            "straight_m": 850,
            "walk_m": 1062,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_sh-sale-20261229-6",
              "sido": "서울",
              "sigungu": "",
              "tier": "대형",
              "name": "서울 대형학원가",
              "count": 101,
              "lat": 37.56366,
              "lng": 126.97582,
              "straight_m": 82,
              "walk_m": 102,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 517,
            "walk_m": 646,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울미동초등학교",
            "sido": "서울",
            "lat": 37.563421,
            "lng": 126.965913,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 804,
            "walk_m": 1005,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 566,
            "walk_m": 708,
            "walk_min": 11,
            "walk_source": "estimated"
          },
          {
            "name": "인창중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.56533,
            "lng": 126.964205,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 963,
            "walk_m": 1204,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 787,
            "walk_m": 984,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 801,
            "walk_m": 1001,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 686,
            "walk_m": 858,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "롯데마트 제타플렉스 서울역점",
            "brand": "롯데마트",
            "sido": "서울",
            "lat": 37.556009,
            "lng": 126.970218,
            "straight_m": 984,
            "walk_m": 1230,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "G car zone 롯데백화점 본점",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.563877,
            "lng": 126.980398,
            "straight_m": 476,
            "walk_m": 595,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "롯데백화점 주차타워",
            "brand": "롯데백화점",
            "sido": "서울",
            "lat": 37.563769,
            "lng": 126.9804,
            "straight_m": 477,
            "walk_m": 596,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "서소문근린공원 출입구5",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560614,
            "lng": 126.969581,
            "straight_m": 608,
            "walk_m": 760,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "서소문 근린공원 출입구6",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560625,
            "lng": 126.969486,
            "straight_m": 614,
            "walk_m": 768,
            "walk_min": 12,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 21,
            "lat": 37.562537,
            "lng": 126.977142,
            "straight_m": 249,
            "walk_m": 311,
            "walk_min": 5,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 1.1
          }
        ]
      }
    },
    "sh-sale-20261229-5": {
      "apt_id": "sh-sale-20261229-5",
      "apt_name": "2026년 일반주택형 미리내집(공공한옥) 잔여세대 입주자 모집공고(2026. 8. 24.) 예비 2차 당첨자 발표",
      "center_lat": 37.5615,
      "center_lng": 126.975,
      "coord_source": "fallback_region",
      "sido": "서울",
      "sigungu": "",
      "dong": "",
      "addr": "서울 2026년 일반주택형 미리내집(공공한옥) 잔여세대 입주자 모집공고(2026. 8. 24.) 예비 2차 당첨자 발표",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 11,
          "transfers": 0,
          "straight_km": 0.5,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 22,
          "transfers": 1,
          "straight_km": 6.3,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 27,
          "transfers": 1,
          "straight_km": 8.5,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "A",
          "note": "강남 약 27분 · 부도심 약 11분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "A",
          "note": "1km 백화점 2 · 대형마트 2"
        }
      },
      "nearby_apts": [
        {
          "name": "순화더샵아파트",
          "build_year": null,
          "lat": 37.560179,
          "lng": 126.972067,
          "straight_m": 297,
          "walk_m": 371,
          "walk_min": 6,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "덕수궁롯데캐슬아파트",
          "build_year": null,
          "lat": 37.563619,
          "lng": 126.970314,
          "straight_m": 476,
          "walk_m": 595,
          "walk_min": 9,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "바비엥3아파트",
          "build_year": null,
          "lat": 37.563152,
          "lng": 126.969653,
          "straight_m": 506,
          "walk_m": 632,
          "walk_min": 10,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "시청역",
            "sido": "서울",
            "lines": [
              "2호선",
              "1호선"
            ],
            "is_transfer": true,
            "lat": 37.563682,
            "lng": 126.975598,
            "straight_m": 248,
            "walk_m": 310,
            "walk_min": 5,
            "walk_source": "estimated"
          },
          {
            "name": "회현역",
            "sido": "서울",
            "lines": [
              "4호선"
            ],
            "is_transfer": false,
            "lat": 37.558761,
            "lng": 126.978437,
            "straight_m": 430,
            "walk_m": 538,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "서울역",
            "sido": "서울",
            "lines": [
              "경의중앙선",
              "1호선",
              "GTX-A",
              "4호선"
            ],
            "is_transfer": true,
            "lat": 37.556933,
            "lng": 126.971318,
            "straight_m": 603,
            "walk_m": 754,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "을지로입구역",
            "sido": "서울",
            "lines": [
              "2호선"
            ],
            "is_transfer": false,
            "lat": 37.566036,
            "lng": 126.982195,
            "straight_m": 810,
            "walk_m": 1012,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "서대문역",
            "sido": "서울",
            "lines": [
              "5호선"
            ],
            "is_transfer": false,
            "lat": 37.565752,
            "lng": 126.966638,
            "straight_m": 876,
            "walk_m": 1095,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_sh-sale-20261229-5",
              "sido": "서울",
              "sigungu": "",
              "tier": "소규모",
              "name": "서울 소규모학원가",
              "count": 74,
              "lat": 37.562522,
              "lng": 126.975638,
              "straight_m": 127,
              "walk_m": 159,
              "walk_min": 3,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "서울덕수초등학교",
            "sido": "서울",
            "lat": 37.568634,
            "lng": 126.974586,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 794,
            "walk_m": 992,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "서울미동초등학교",
            "sido": "서울",
            "lat": 37.563421,
            "lng": 126.965913,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 829,
            "walk_m": 1036,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "창덕여자중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.566388,
            "lng": 126.969335,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 738,
            "walk_m": 922,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "서울적십자병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.567146,
            "lng": 126.966999,
            "straight_m": 944,
            "walk_m": 1180,
            "walk_min": 18,
            "walk_source": "estimated"
          },
          {
            "name": "강북삼성병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.568509,
            "lng": 126.967919,
            "straight_m": 999,
            "walk_m": 1249,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "롯데마트 제타플렉스 서울역점",
            "brand": "롯데마트",
            "sido": "서울",
            "lat": 37.556009,
            "lng": 126.970218,
            "straight_m": 742,
            "walk_m": 928,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "하나로마트 서대문점",
            "brand": "하나로마트",
            "sido": "서울",
            "lat": 37.565681,
            "lng": 126.967515,
            "straight_m": 807,
            "walk_m": 1009,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "신세계백화점 본점 팝콘홀",
            "brand": "신세계백화점",
            "sido": "서울",
            "lat": 37.560376,
            "lng": 126.979593,
            "straight_m": 424,
            "walk_m": 530,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "신세계백화점부문",
            "brand": "신세계백화점",
            "sido": "서울",
            "lat": 37.560389,
            "lng": 126.979627,
            "straight_m": 426,
            "walk_m": 532,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "서소문근린공원 출입구1",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.559692,
            "lng": 126.970161,
            "straight_m": 472,
            "walk_m": 590,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "서소문근린공원 출입구5",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.560614,
            "lng": 126.969581,
            "straight_m": 488,
            "walk_m": 610,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "인근 숙박·유흥 밀집구역",
            "count": 26,
            "lat": 37.561353,
            "lng": 126.976708,
            "straight_m": 151,
            "walk_m": 189,
            "walk_min": 3,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": [
          {
            "line": "GTX-A",
            "station": "서울역",
            "sido": "서울",
            "status": "운영·연장중",
            "target_open": "삼성역 2028년",
            "note": "운정~동탄 광역급행",
            "lat": 37.5547,
            "lng": 126.9707,
            "straight_km": 0.85
          }
        ]
      }
    },
    "sh-sale-20261230-4": {
      "apt_id": "sh-sale-20261230-4",
      "apt_name": "2026년 가양동 육아 협동조합주택(이음채) 잔여세대 입주자 모집공고(2026. 6. 23.) 예비 4차 당첨자 발표",
      "center_lat": 37.56937,
      "center_lng": 126.84732,
      "coord_source": "kakao_dong",
      "sido": "서울",
      "sigungu": "",
      "dong": "가양동",
      "addr": "서울 2026년 가양동 육아 협동조합주택(이음채) 잔여세대 입주자 모집공고(2026. 6. 23.) 예비 4차 당첨자 발표",
      "sale_price_84": null,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 32,
          "transfers": 1,
          "straight_km": 11.4,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 27,
          "transfers": 1,
          "straight_km": 8.6,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 45,
          "transfers": 1,
          "straight_km": 17.8,
          "source": "estimated"
        }
      },
      "regional_cbd_drive": null,
      "regional_industrial_drive": null,
      "location_grades": {
        "scope": "capital",
        "work": {
          "grade": "C",
          "workers": 120000,
          "district": "서울",
          "note": "서울 약 12만명"
        },
        "transit": {
          "grade": "B",
          "note": "강남 약 45분 · 부도심 약 27분"
        },
        "school": {
          "grade": "-",
          "note": "1km 내 성취도 공시 중학교 미확인"
        },
        "env": {
          "grade": "D",
          "note": "1km 백화점 0 · 대형마트 0"
        }
      },
      "nearby_apts": [
        {
          "name": "가양2단지성지아파트",
          "build_year": null,
          "lat": 37.570417,
          "lng": 126.84714,
          "straight_m": 117,
          "walk_m": 146,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "한보구암마을아파트",
          "build_year": null,
          "lat": 37.568097,
          "lng": 126.848965,
          "straight_m": 203,
          "walk_m": 254,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        },
        {
          "name": "가양중앙하이츠아파트",
          "build_year": null,
          "lat": 37.569791,
          "lng": 126.849265,
          "straight_m": 178,
          "walk_m": 222,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": null,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": null
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "양천향교역",
            "sido": "서울",
            "lines": [
              "9호선"
            ],
            "is_transfer": false,
            "lat": 37.568081,
            "lng": 126.841979,
            "straight_m": 492,
            "walk_m": 615,
            "walk_min": 10,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": [
            {
              "id": "acad_sh-sale-20261230-4",
              "sido": "서울",
              "sigungu": "",
              "tier": "소규모",
              "name": "가양동 소규모학원가",
              "count": 89,
              "lat": 37.569249,
              "lng": 126.847182,
              "straight_m": 18,
              "walk_m": 22,
              "walk_min": 1,
              "walk_source": "estimated"
            }
          ]
        },
        "elementary": [
          {
            "name": "서울탑산초등학교",
            "sido": "서울",
            "lat": 37.567096,
            "lng": 126.852453,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 518,
            "walk_m": 648,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울등양초등학교",
            "sido": "서울",
            "lat": 37.565036,
            "lng": 126.844747,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 533,
            "walk_m": 666,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "서울양천초등학교",
            "sido": "서울",
            "lat": 37.570362,
            "lng": 126.839814,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 671,
            "walk_m": 839,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "서울등현초등학교",
            "sido": "서울",
            "lat": 37.561375,
            "lng": 126.847657,
            "students_per_class": 21.8,
            "students_per_class_source": "sido_avg",
            "straight_m": 889,
            "walk_m": 1111,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "성재중학교",
            "sido": "서울",
            "sigungu": "",
            "lat": 37.569541,
            "lng": 126.845286,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 180,
            "walk_m": 225,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "공암나루근린공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.570635,
            "lng": 126.849087,
            "straight_m": 210,
            "walk_m": 262,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "공암나루 근린공원 개방화장실",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.570649,
            "lng": 126.849109,
            "straight_m": 212,
            "walk_m": 265,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ],
        "caution_single": [
          {
            "name": "마곡일반산업단지",
            "category": "산업단지",
            "sido": "서울",
            "lat": 37.568922,
            "lng": 126.837608,
            "straight_m": 857,
            "walk_m": 1071,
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
    }
  }
};
