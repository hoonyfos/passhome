/**
 * 패스홈(PASS HOME) 입지가치 분석 데이터 (infra_data.js)
 * - 자동 갱신 시각: 2026-12-22 15:32 KST
 * - 신규 분양 공고는 scripts/update_infra_data.py가 3일마다 자동 증분 추가합니다.
 */
window.INFRA_DATA = {
  "updated_at": "2026-12-22 15:32",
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
        "name": "시흥시청역",
        "sido": "경기",
        "lines": [
          "서해선"
        ],
        "is_transfer": false,
        "lat": 37.381562,
        "lng": 126.805948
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
        "name": "명지대역",
        "sido": "경기",
        "lines": [
          "에버라인"
        ],
        "is_transfer": false,
        "lat": 37.238076,
        "lng": 127.190291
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
        "name": "삼가역",
        "sido": "경기",
        "lines": [
          "에버라인"
        ],
        "is_transfer": false,
        "lat": 37.24206,
        "lng": 127.16818
      },
      {
        "name": "대구역",
        "sido": "경북",
        "lines": [
          "대경선",
          "대구1호선"
        ],
        "is_transfer": true,
        "lat": 35.875836,
        "lng": 128.59578
      },
      {
        "name": "중앙로역",
        "sido": "경북",
        "lines": [
          "대구1호선"
        ],
        "is_transfer": false,
        "lat": 35.870855,
        "lng": 128.593975
      },
      {
        "name": "달성공원역",
        "sido": "경북",
        "lines": [
          "대구3호선"
        ],
        "is_transfer": false,
        "lat": 35.875689,
        "lng": 128.5821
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
        "id": "acad_apt-2026000648",
        "sido": "경기",
        "sigungu": "수원시 권선구",
        "tier": "대형",
        "name": "금곡동 대형학원가",
        "count": 117,
        "lat": 37.258075,
        "lng": 127.017196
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
        "tier": "대형",
        "name": "고덕동 대형학원가",
        "count": 244,
        "lat": 36.997354,
        "lng": 127.10704
      },
      {
        "id": "acad_apt-2026000645",
        "sido": "경기",
        "sigungu": "평택시",
        "tier": "대형",
        "name": "고덕동 대형학원가",
        "count": 184,
        "lat": 37.002419,
        "lng": 127.106231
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
        "count": 164,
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
        "lng": 127.159506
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
        "lat": 35.174011,
        "lng": 129.069269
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
        "id": "acad_apt-2026000592",
        "sido": "경북",
        "sigungu": "예천군",
        "tier": "대형",
        "name": "호명읍 대형학원가",
        "count": 194,
        "lat": 35.876301,
        "lng": 128.589736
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
        "name": "회천새봄초등학교",
        "sido": "경기",
        "lat": 37.825838,
        "lng": 127.058127
      },
      {
        "name": "도둔초등학교",
        "sido": "경기",
        "lat": 37.813747,
        "lng": 127.057498
      },
      {
        "name": "수원신곡초등학교",
        "sido": "경기",
        "lat": 37.25808,
        "lng": 127.013261
      },
      {
        "name": "권선초등학교",
        "sido": "경기",
        "lat": 37.263334,
        "lng": 127.021731
      },
      {
        "name": "선행초등학교",
        "sido": "경기",
        "lat": 37.254301,
        "lng": 127.026039
      },
      {
        "name": "세곡초등학교",
        "sido": "경기",
        "lat": 37.256304,
        "lng": 127.028312
      },
      {
        "name": "서울장평초등학교",
        "sido": "서울",
        "lat": 37.573784,
        "lng": 127.073316
      },
      {
        "name": "은석초등학교",
        "sido": "서울",
        "lat": 37.578585,
        "lng": 127.07575
      },
      {
        "name": "서울안평초등학교",
        "sido": "서울",
        "lat": 37.565936,
        "lng": 127.072124
      },
      {
        "name": "서울동답초등학교",
        "sido": "서울",
        "lat": 37.57191,
        "lng": 127.064387
      },
      {
        "name": "평거초등학교",
        "sido": "경남",
        "lat": 35.169341,
        "lng": 128.044945
      },
      {
        "name": "수정초등학교",
        "sido": "경남",
        "lat": 35.165603,
        "lng": 128.048704
      },
      {
        "name": "옥천초등학교",
        "sido": "부산",
        "lat": 35.09352,
        "lng": 128.993577
      },
      {
        "name": "사하초등학교",
        "sido": "부산",
        "lat": 35.100048,
        "lng": 128.987389
      },
      {
        "name": "사남초등학교",
        "sido": "부산",
        "lat": 35.096016,
        "lng": 128.982432
      },
      {
        "name": "구평초등학교",
        "sido": "부산",
        "lat": 35.087235,
        "lng": 128.989485
      },
      {
        "name": "인천왕길초등학교",
        "sido": "인천",
        "lat": 37.601761,
        "lng": 126.651011
      },
      {
        "name": "인천금곡초등학교",
        "sido": "인천",
        "lat": 37.605649,
        "lng": 126.650889
      },
      {
        "name": "인천완정초등학교",
        "sido": "인천",
        "lat": 37.598336,
        "lng": 126.664362
      },
      {
        "name": "양청초등학교",
        "sido": "충북",
        "lat": 36.719985,
        "lng": 127.425274
      },
      {
        "name": "청원초등학교",
        "sido": "충북",
        "lat": 36.709591,
        "lng": 127.431318
      },
      {
        "name": "덕동초등학교",
        "sido": "경기",
        "lat": 36.997607,
        "lng": 127.107295
      },
      {
        "name": "평일초등학교",
        "sido": "경기",
        "lat": 36.989541,
        "lng": 127.107257
      },
      {
        "name": "평택이화초등학교",
        "sido": "경기",
        "lat": 37.003791,
        "lng": 127.108535
      },
      {
        "name": "소사벌초등학교",
        "sido": "경기",
        "lat": 36.995291,
        "lng": 127.11689
      },
      {
        "name": "자란초등학교",
        "sido": "경기",
        "lat": 37.003406,
        "lng": 127.1
      },
      {
        "name": "가내초등학교",
        "sido": "경기",
        "lat": 37.006929,
        "lng": 127.114234
      },
      {
        "name": "대전관저초등학교",
        "sido": "대전",
        "lat": 36.306555,
        "lng": 127.339764
      },
      {
        "name": "대전원앙초등학교",
        "sido": "대전",
        "lat": 36.311276,
        "lng": 127.337163
      },
      {
        "name": "이리동북초등학교",
        "sido": "전북",
        "lat": 35.949755,
        "lng": 126.968761
      },
      {
        "name": "이리영등초등학교",
        "sido": "전북",
        "lat": 35.953249,
        "lng": 126.972258
      },
      {
        "name": "이리북초등학교",
        "sido": "전북",
        "lat": 35.952608,
        "lng": 126.960837
      },
      {
        "name": "시흥장현초등학교",
        "sido": "경기",
        "lat": 37.381791,
        "lng": 126.799173
      },
      {
        "name": "시흥신일초등학교",
        "sido": "경기",
        "lat": 37.433075,
        "lng": 126.79145
      },
      {
        "name": "삼어초등학교",
        "sido": "부산",
        "lat": 35.208639,
        "lng": 129.115852
      },
      {
        "name": "반석초등학교",
        "sido": "부산",
        "lat": 35.211385,
        "lng": 129.124985
      },
      {
        "name": "반안초등학교",
        "sido": "부산",
        "lat": 35.203024,
        "lng": 129.113143
      },
      {
        "name": "중부초등학교",
        "sido": "경기",
        "lat": 37.451637,
        "lng": 127.164855
      },
      {
        "name": "단대초등학교",
        "sido": "경기",
        "lat": 37.453618,
        "lng": 127.157771
      },
      {
        "name": "상원초등학교",
        "sido": "경기",
        "lat": 37.453838,
        "lng": 127.163061
      },
      {
        "name": "동신초등학교",
        "sido": "부산",
        "lat": 35.11413,
        "lng": 129.017632
      },
      {
        "name": "구덕초등학교",
        "sido": "부산",
        "lat": 35.12045,
        "lng": 129.012545
      },
      {
        "name": "거제초등학교",
        "sido": "부산",
        "lat": 35.178039,
        "lng": 129.066876
      },
      {
        "name": "양성초등학교",
        "sido": "부산",
        "lat": 35.170239,
        "lng": 129.066213
      },
      {
        "name": "본촌초등학교",
        "sido": "광주",
        "lat": 35.215007,
        "lng": 126.881387
      },
      {
        "name": "광주양지초등학교",
        "sido": "광주",
        "lat": 35.20855,
        "lng": 126.881001
      },
      {
        "name": "광주양산초등학교",
        "sido": "광주",
        "lat": 35.207462,
        "lng": 126.871395
      },
      {
        "name": "고산초등학교",
        "sido": "경기",
        "lat": 37.726313,
        "lng": 127.107018
      },
      {
        "name": "서룡초등학교",
        "sido": "경기",
        "lat": 37.237856,
        "lng": 127.186915
      },
      {
        "name": "양지초등학교",
        "sido": "경기",
        "lat": 37.237095,
        "lng": 127.284448
      },
      {
        "name": "서울우암초등학교",
        "sido": "서울",
        "lat": 37.47213,
        "lng": 127.02431
      },
      {
        "name": "서울양재초등학교",
        "sido": "서울",
        "lat": 37.474168,
        "lng": 127.031858
      },
      {
        "name": "의왕덕성초등학교",
        "sido": "경기",
        "lat": 37.32159,
        "lng": 126.958179
      },
      {
        "name": "의왕부곡초등학교",
        "sido": "경기",
        "lat": 37.315841,
        "lng": 126.950105
      },
      {
        "name": "삼가초등학교",
        "sido": "경기",
        "lat": 37.236665,
        "lng": 127.170593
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
        "name": "곡선중학교",
        "sido": "경기",
        "sigungu": "수원시 권선구",
        "lat": 37.254536,
        "lng": 127.023433,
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
        "sigungu": "수원시 권선구",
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
        "name": "세류중학교",
        "sido": "경기",
        "sigungu": "수원시 권선구",
        "lat": 37.257883,
        "lng": 127.006926,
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
        "name": "신한중학교",
        "sido": "경기",
        "sigungu": "평택시",
        "lat": 36.99445,
        "lng": 127.103377,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "평택여자중학교",
        "sido": "경기",
        "sigungu": "평택시",
        "lat": 36.993095,
        "lng": 127.103074,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "한광중학교",
        "sido": "경기",
        "sigungu": "평택시",
        "lat": 36.996243,
        "lng": 127.09738,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "소사벌중학교",
        "sido": "경기",
        "sigungu": "평택시",
        "lat": 37.006772,
        "lng": 127.108139,
        "achievement_avg": null,
        "grads": 0,
        "sci_cnt": 0,
        "foreign_cnt": 0,
        "jasago_cnt": 0,
        "special_total": 0
      },
      {
        "name": "비전중학교",
        "sido": "경기",
        "sigungu": "평택시",
        "lat": 37.007354,
        "lng": 127.102738,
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
        "name": "용인솔빛초중학교",
        "sido": "경기",
        "sigungu": "용인시 처인구",
        "lat": 37.244777,
        "lng": 127.194639,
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
        "name": "윌스기념병원 수원",
        "grade": "종합병원",
        "sido": "경기",
        "lat": 37.265323,
        "lng": 127.025544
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
        "name": "곽병원",
        "grade": "종합병원",
        "sido": "경북",
        "lat": 35.87074,
        "lng": 128.588686
      },
      {
        "name": "계명대학교 대구동산병원",
        "grade": "상급종합",
        "sido": "경북",
        "lat": 35.87018,
        "lng": 128.582523
      },
      {
        "name": "영주적십자병원",
        "grade": "종합병원",
        "sido": "경북",
        "lat": 36.825257,
        "lng": 128.604005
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
        "name": "수원농협 하나로마트 세류점",
        "brand": "하나로마트",
        "sido": "경기",
        "lat": 37.25969,
        "lng": 127.00901
      },
      {
        "name": "동서울농협하나로마트 장안점",
        "brand": "하나로마트",
        "sido": "서울",
        "lat": 37.578161,
        "lng": 127.067893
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
        "name": "평택축협하나로마트 본점",
        "brand": "하나로마트",
        "sido": "경기",
        "lat": 36.994836,
        "lng": 127.114526
      },
      {
        "name": "롯데마트 평택점",
        "brand": "롯데마트",
        "sido": "경기",
        "lat": 36.988396,
        "lng": 127.111744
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
        "name": "에스콰이아 NC백화점 수원터미널점",
        "brand": "NC백화점",
        "sido": "경기",
        "lat": 37.250514,
        "lng": 127.019638
      },
      {
        "name": "네이처리퍼블릭 NC백화점수원터미널점",
        "brand": "NC백화점",
        "sido": "경기",
        "lat": 37.250284,
        "lng": 127.01991
      },
      {
        "name": "마인드브릿지 NC백화점괴정점",
        "brand": "NC백화점",
        "sido": "부산",
        "lat": 35.098975,
        "lng": 128.994054
      },
      {
        "name": "하이파킹 NC백화점 평택점 주차장",
        "brand": "NC백화점",
        "sido": "경기",
        "lat": 36.995773,
        "lng": 127.112335
      },
      {
        "name": "하이모레이디 대구롯데백화점",
        "brand": "롯데백화점",
        "sido": "경북",
        "lat": 35.875487,
        "lng": 128.595224
      },
      {
        "name": "키엘 롯데백화점 대구점",
        "brand": "롯데백화점",
        "sido": "경북",
        "lat": 35.875513,
        "lng": 128.595229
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
        "name": "옥정배수지체육공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.815498,
        "lng": 127.067198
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
        "name": "비전근린공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 36.994666,
        "lng": 127.104709
      },
      {
        "name": "다솜 근린공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 36.999593,
        "lng": 127.107886
      },
      {
        "name": "소리수변공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.004176,
        "lng": 127.107186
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
        "name": "우면산자연생태공원",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.469194,
        "lng": 127.01721
      },
      {
        "name": "말죽거리근린공원 치유쉼터",
        "sido": "서울",
        "area_sqm": 100000,
        "lat": 37.478486,
        "lng": 127.029919
      },
      {
        "name": "부곡체육공원",
        "sido": "경기",
        "area_sqm": 100000,
        "lat": 37.314292,
        "lng": 126.95914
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
        "name": "대구도시공사 국가산단사업단",
        "category": "산업단지",
        "sido": "경북",
        "lat": 35.88324,
        "lng": 128.589358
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
    "apt-2026000642": {
      "apt_id": "apt-2026000642",
      "apt_name": "지웰 엘리움 양주 덕계역(2회차)",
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
      "nearby_apts": [
        {
          "name": "현대아파트",
          "build_year": 1997,
          "lat": 37.820922,
          "lng": 127.056957,
          "straight_m": 203,
          "walk_m": 254,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 23400,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 11700,
            "diff_pct": 50.0,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "양주윤중아파트",
          "build_year": 2002,
          "lat": 37.821844,
          "lng": 127.05718,
          "straight_m": 214,
          "walk_m": 268,
          "walk_min": 4,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 21500,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 13600,
            "diff_pct": 63.3,
            "label": "주변 대비 높음"
          }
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
    "apt-2026000648": {
      "apt_id": "apt-2026000648",
      "apt_name": "수원당수지구 B-3블록 공공분양주택",
      "sido": "경기",
      "sigungu": "수원시 권선구",
      "dong": "금곡동",
      "addr": "경기도 수원시 권선구 금곡동, 당수동 일원 수원당수 공공주택지구 내 B-3블록",
      "sale_price_84": 72500,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 77,
          "transfers": 1,
          "straight_km": 34.3,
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
          "minutes": 62,
          "transfers": 1,
          "straight_km": 26.6,
          "source": "estimated"
        }
      },
      "nearby_apts": [
        {
          "name": "현대아파트",
          "build_year": 1990,
          "lat": 37.26048,
          "lng": 127.017293,
          "straight_m": 156,
          "walk_m": 195,
          "walk_min": 3,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 38800,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 33700,
            "diff_pct": 86.9,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "삼익아파트",
          "build_year": 1998,
          "lat": 37.261179,
          "lng": 127.017415,
          "straight_m": 232,
          "walk_m": 290,
          "walk_min": 5,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 51000,
            "latest_jeonse": null,
            "latest_jeonse_ratio": null,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 21500,
            "diff_pct": 42.2,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "매교역팰루시드아파트",
          "build_year": null,
          "lat": 37.261852,
          "lng": 127.018516,
          "straight_m": 317,
          "walk_m": 396,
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
            "name": "매교역",
            "sido": "경기",
            "lines": [
              "수인분당선"
            ],
            "is_transfer": false,
            "lat": 37.265483,
            "lng": 127.01589,
            "straight_m": 726,
            "walk_m": 908,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000648",
              "sido": "경기",
              "sigungu": "수원시 권선구",
              "tier": "대형",
              "name": "금곡동 대형학원가",
              "count": 117,
              "lat": 37.258075,
              "lng": 127.017196,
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
            "name": "수원신곡초등학교",
            "sido": "경기",
            "lat": 37.25808,
            "lng": 127.013261,
            "straight_m": 400,
            "walk_m": 500,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "권선초등학교",
            "sido": "경기",
            "lat": 37.263334,
            "lng": 127.021731,
            "straight_m": 596,
            "walk_m": 745,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "선행초등학교",
            "sido": "경기",
            "lat": 37.254301,
            "lng": 127.026039,
            "straight_m": 918,
            "walk_m": 1148,
            "walk_min": 18,
            "walk_source": "estimated"
          },
          {
            "name": "세곡초등학교",
            "sido": "경기",
            "lat": 37.256304,
            "lng": 127.028312,
            "straight_m": 998,
            "walk_m": 1248,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "곡선중학교",
            "sido": "경기",
            "sigungu": "수원시 권선구",
            "lat": 37.254536,
            "lng": 127.023433,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 724,
            "walk_m": 905,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "수원중학교",
            "sido": "경기",
            "sigungu": "수원시 권선구",
            "lat": 37.267454,
            "lng": 127.018769,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 935,
            "walk_m": 1169,
            "walk_min": 18,
            "walk_source": "estimated"
          },
          {
            "name": "세류중학교",
            "sido": "경기",
            "sigungu": "수원시 권선구",
            "lat": 37.257883,
            "lng": 127.006926,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 954,
            "walk_m": 1192,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [
          {
            "name": "윌스기념병원 수원",
            "grade": "종합병원",
            "sido": "경기",
            "lat": 37.265323,
            "lng": 127.025544,
            "straight_m": 986,
            "walk_m": 1232,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "marts": [
          {
            "name": "수원농협 하나로마트 세류점",
            "brand": "하나로마트",
            "sido": "경기",
            "lat": 37.25969,
            "lng": 127.00901,
            "straight_m": 763,
            "walk_m": 954,
            "walk_min": 15,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "에스콰이아 NC백화점 수원터미널점",
            "brand": "NC백화점",
            "sido": "경기",
            "lat": 37.250514,
            "lng": 127.019638,
            "straight_m": 972,
            "walk_m": 1215,
            "walk_min": 19,
            "walk_source": "estimated"
          },
          {
            "name": "네이처리퍼블릭 NC백화점수원터미널점",
            "brand": "NC백화점",
            "sido": "경기",
            "lat": 37.250284,
            "lng": 127.01991,
            "straight_m": 1001,
            "walk_m": 1251,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "금곡동 숙박·유흥 밀집구역",
            "count": 9,
            "lat": 37.25768,
            "lng": 127.020215,
            "straight_m": 280,
            "walk_m": 350,
            "walk_min": 6,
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
            "straight_km": 1.74
          }
        ]
      }
    },
    "apt-2026000613": {
      "apt_id": "apt-2026000613",
      "apt_name": "장안 솔렌시아 아파트",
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
      "nearby_apts": [
        {
          "name": "래미안장안2차아파트",
          "build_year": 2007,
          "lat": 37.573217,
          "lng": 127.074199,
          "straight_m": 85,
          "walk_m": 106,
          "walk_min": 2,
          "walk_source": "estimated",
          "price_trend": {
            "months": 18,
            "latest_sale": 128000,
            "latest_jeonse": 68250,
            "latest_jeonse_ratio": 53.3,
            "sale_change_pct": null,
            "jeonse_change_pct": null,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -47300,
            "diff_pct": -37.0,
            "label": "주변 대비 저렴"
          }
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
    "apt-2026000641": {
      "apt_id": "apt-2026000641",
      "apt_name": "엘리프 진주",
      "sido": "경남",
      "sigungu": "진주시",
      "dong": "판문동",
      "addr": "경상남도 진주시 판문동 242-1 일원",
      "sale_price_84": 55200,
      "cbd_commute": null,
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
      "sido": "부산",
      "sigungu": "사하구",
      "dong": "괴정동",
      "addr": "부산광역시 사하구 괴정동 530-13번지 일원",
      "sale_price_84": 56300,
      "cbd_commute": null,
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
      "sido": "충북",
      "sigungu": "청주시 청원구",
      "dong": "오창읍",
      "addr": "충청북도 청주시 청원구 오창읍 양청리 801번지 일원",
      "sale_price_84": 56100,
      "cbd_commute": null,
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
      "sido": "경기",
      "sigungu": "평택시",
      "dong": "고덕동",
      "addr": "경기도 평택시 고덕동 고덕면 일원(평택고덕국제화계획지구  A35BL)",
      "sale_price_84": 57900,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 135,
          "transfers": 2,
          "straight_km": 64.3,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 128,
          "transfers": 2,
          "straight_km": 60.6,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 120,
          "transfers": 2,
          "straight_km": 56.2,
          "source": "estimated"
        }
      },
      "nearby_apts": [
        {
          "name": "YM프라젠하우스",
          "build_year": null,
          "lat": 36.996895,
          "lng": 127.106081,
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
          "name": "태산신그린아파트",
          "build_year": null,
          "lat": 36.997602,
          "lng": 127.108931,
          "straight_m": 176,
          "walk_m": 220,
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
          "name": "명진비전파크아파트",
          "build_year": null,
          "lat": 36.995976,
          "lng": 127.109544,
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
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000646",
              "sido": "경기",
              "sigungu": "평택시",
              "tier": "대형",
              "name": "고덕동 대형학원가",
              "count": 244,
              "lat": 36.997354,
              "lng": 127.10704,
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
            "name": "덕동초등학교",
            "sido": "경기",
            "lat": 36.997607,
            "lng": 127.107295,
            "straight_m": 112,
            "walk_m": 140,
            "walk_min": 3,
            "walk_source": "estimated"
          },
          {
            "name": "평일초등학교",
            "sido": "경기",
            "lat": 36.989541,
            "lng": 127.107257,
            "straight_m": 785,
            "walk_m": 981,
            "walk_min": 15,
            "walk_source": "estimated"
          },
          {
            "name": "평택이화초등학교",
            "sido": "경기",
            "lat": 37.003791,
            "lng": 127.108535,
            "straight_m": 806,
            "walk_m": 1008,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "소사벌초등학교",
            "sido": "경기",
            "lat": 36.995291,
            "lng": 127.11689,
            "straight_m": 855,
            "walk_m": 1069,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "신한중학교",
            "sido": "경기",
            "sigungu": "평택시",
            "lat": 36.99445,
            "lng": 127.103377,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 430,
            "walk_m": 538,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "평택여자중학교",
            "sido": "경기",
            "sigungu": "평택시",
            "lat": 36.993095,
            "lng": 127.103074,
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
            "name": "한광중학교",
            "sido": "경기",
            "sigungu": "평택시",
            "lat": 36.996243,
            "lng": 127.09738,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 891,
            "walk_m": 1114,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "평택축협하나로마트 본점",
            "brand": "하나로마트",
            "sido": "경기",
            "lat": 36.994836,
            "lng": 127.114526,
            "straight_m": 663,
            "walk_m": 829,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "롯데마트 평택점",
            "brand": "롯데마트",
            "sido": "경기",
            "lat": 36.988396,
            "lng": 127.111744,
            "straight_m": 990,
            "walk_m": 1238,
            "walk_min": 19,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "하이파킹 NC백화점 평택점 주차장",
            "brand": "NC백화점",
            "sido": "경기",
            "lat": 36.995773,
            "lng": 127.112335,
            "straight_m": 448,
            "walk_m": 560,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "비전근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 36.994666,
            "lng": 127.104709,
            "straight_m": 321,
            "walk_m": 401,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "다솜 근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 36.999593,
            "lng": 127.107886,
            "straight_m": 336,
            "walk_m": 420,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "고덕동 숙박·유흥 밀집구역",
            "count": 7,
            "lat": 36.995232,
            "lng": 127.112028,
            "straight_m": 438,
            "walk_m": 548,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "apt-2026000645": {
      "apt_id": "apt-2026000645",
      "apt_name": "힐스테이트 고덕엘리스트 A34BL",
      "sido": "경기",
      "sigungu": "평택시",
      "dong": "고덕동",
      "addr": "경기도 평택시 고덕동 고덕면 일원(평택고덕구제화계획지구 34BL)",
      "sale_price_84": 45400,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 134,
          "transfers": 2,
          "straight_km": 63.8,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 127,
          "transfers": 2,
          "straight_km": 60.1,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 119,
          "transfers": 2,
          "straight_km": 55.7,
          "source": "estimated"
        }
      },
      "nearby_apts": [
        {
          "name": "평택센트럴해링턴플레이스아파트",
          "build_year": null,
          "lat": 37.000335,
          "lng": 127.10804,
          "straight_m": 102,
          "walk_m": 128,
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
          "name": "태산아파트",
          "build_year": null,
          "lat": 36.998386,
          "lng": 127.106631,
          "straight_m": 309,
          "walk_m": 386,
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
          "name": "엘지덕동아파트",
          "build_year": null,
          "lat": 36.999207,
          "lng": 127.105215,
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
        }
      ],
      "radius_1km": {
        "subways": [],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000645",
              "sido": "경기",
              "sigungu": "평택시",
              "tier": "대형",
              "name": "고덕동 대형학원가",
              "count": 184,
              "lat": 37.002419,
              "lng": 127.106231,
              "straight_m": 180,
              "walk_m": 225,
              "walk_min": 4,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "평택이화초등학교",
            "sido": "경기",
            "lat": 37.003791,
            "lng": 127.108535,
            "straight_m": 316,
            "walk_m": 395,
            "walk_min": 6,
            "walk_source": "estimated"
          },
          {
            "name": "덕동초등학교",
            "sido": "경기",
            "lat": 36.997607,
            "lng": 127.107295,
            "straight_m": 388,
            "walk_m": 485,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "자란초등학교",
            "sido": "경기",
            "lat": 37.003406,
            "lng": 127.1,
            "straight_m": 705,
            "walk_m": 881,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "가내초등학교",
            "sido": "경기",
            "lat": 37.006929,
            "lng": 127.114234,
            "straight_m": 888,
            "walk_m": 1110,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "소사벌중학교",
            "sido": "경기",
            "sigungu": "평택시",
            "lat": 37.006772,
            "lng": 127.108139,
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
            "name": "비전중학교",
            "sido": "경기",
            "sigungu": "평택시",
            "lat": 37.007354,
            "lng": 127.102738,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 809,
            "walk_m": 1011,
            "walk_min": 16,
            "walk_source": "estimated"
          },
          {
            "name": "신한중학교",
            "sido": "경기",
            "sigungu": "평택시",
            "lat": 36.99445,
            "lng": 127.103377,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 821,
            "walk_m": 1026,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "평택축협하나로마트 본점",
            "brand": "하나로마트",
            "sido": "경기",
            "lat": 36.994836,
            "lng": 127.114526,
            "straight_m": 941,
            "walk_m": 1176,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "department_stores": [
          {
            "name": "하이파킹 NC백화점 평택점 주차장",
            "brand": "NC백화점",
            "sido": "경기",
            "lat": 36.995773,
            "lng": 127.112335,
            "straight_m": 737,
            "walk_m": 921,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [
          {
            "name": "다솜 근린공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 36.999593,
            "lng": 127.107886,
            "straight_m": 173,
            "walk_m": 216,
            "walk_min": 4,
            "walk_source": "estimated"
          },
          {
            "name": "소리수변공원",
            "sido": "경기",
            "area_sqm": 100000,
            "lat": 37.004176,
            "lng": 127.107186,
            "straight_m": 343,
            "walk_m": 429,
            "walk_min": 7,
            "walk_source": "estimated"
          }
        ],
        "caution_single": []
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "고덕동 숙박·유흥 밀집구역",
            "count": 6,
            "lat": 37.0007,
            "lng": 127.112512,
            "straight_m": 456,
            "walk_m": 570,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "apt-2026000640": {
      "apt_id": "apt-2026000640",
      "apt_name": "힐스테이트 고덕엘리스트 A31BL",
      "sido": "경기",
      "sigungu": "평택시",
      "dong": "고덕동",
      "addr": "경기도 평택시 고덕동 고덕면 일원(평택고덕국제화계획지구 A31BL)",
      "sale_price_84": 57100,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 139,
          "transfers": 2,
          "straight_km": 65.9,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 131,
          "transfers": 2,
          "straight_km": 62.2,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 123,
          "transfers": 2,
          "straight_km": 57.7,
          "source": "estimated"
        }
      },
      "nearby_apts": [
        {
          "name": "평택뉴비전엘크루아파트",
          "build_year": null,
          "lat": 36.987065,
          "lng": 127.11806,
          "straight_m": 636,
          "walk_m": 795,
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
          "name": "화이트캐슬아파트",
          "build_year": null,
          "lat": 36.987662,
          "lng": 127.113761,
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
        },
        {
          "name": "라임빌홈아파트",
          "build_year": null,
          "lat": 36.989255,
          "lng": 127.112984,
          "straight_m": 684,
          "walk_m": 855,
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
            "name": "평일초등학교",
            "sido": "경기",
            "lat": 36.989541,
            "lng": 127.107257,
            "straight_m": 874,
            "walk_m": 1092,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [],
        "hospitals": [],
        "marts": [
          {
            "name": "롯데마트 평택점",
            "brand": "롯데마트",
            "sido": "경기",
            "lat": 36.988396,
            "lng": 127.111744,
            "straight_m": 598,
            "walk_m": 748,
            "walk_min": 12,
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
    "apt-2026000623": {
      "apt_id": "apt-2026000623",
      "apt_name": "대전도안 라온프라이빗",
      "sido": "대전",
      "sigungu": "서구",
      "dong": "도안동",
      "addr": "대전광역시 서구 도안동 1573 번지 일원",
      "sale_price_84": 70000,
      "cbd_commute": null,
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
      "sido": "전북",
      "sigungu": "익산시",
      "dong": "영등동",
      "addr": "전북특별자치도 익산시 영등동 530-1번지",
      "sale_price_84": 50700,
      "cbd_commute": null,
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
              "count": 164,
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
      "sido": "경기",
      "sigungu": "시흥시",
      "dong": "거모동",
      "addr": "경기도 시흥시 거모동, 군자동 일원 시흥거모 공공주택지구내 A-10블록",
      "sale_price_84": 40500,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 59,
          "transfers": 1,
          "straight_km": 25.3,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 46,
          "transfers": 1,
          "straight_km": 18.6,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 56,
          "transfers": 1,
          "straight_km": 23.5,
          "source": "estimated"
        }
      },
      "nearby_apts": [
        {
          "name": "네이처뷰아파트",
          "build_year": null,
          "lat": 37.382887,
          "lng": 126.799877,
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
          "name": "이즈라이프아파트",
          "build_year": null,
          "lat": 37.382035,
          "lng": 126.802364,
          "straight_m": 280,
          "walk_m": 350,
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
          "name": "드림펠리스아파트",
          "build_year": null,
          "lat": 37.381786,
          "lng": 126.802029,
          "straight_m": 314,
          "walk_m": 392,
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
            "name": "시흥시청역",
            "sido": "경기",
            "lines": [
              "서해선"
            ],
            "is_transfer": false,
            "lat": 37.381562,
            "lng": 126.805948,
            "straight_m": 418,
            "walk_m": 522,
            "walk_min": 8,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": []
        },
        "elementary": [
          {
            "name": "시흥장현초등학교",
            "sido": "경기",
            "lat": 37.381791,
            "lng": 126.799173,
            "straight_m": 453,
            "walk_m": 566,
            "walk_min": 9,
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
    "apt-2026000635": {
      "apt_id": "apt-2026000635",
      "apt_name": "시흥 은계 에피트(조합원 취소분)(2회차)",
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
      "sido": "울산",
      "sigungu": "울주군",
      "dong": "삼남읍",
      "addr": "울산광역시 울주군 삼남읍 신화리 1625번지 일원",
      "sale_price_84": 71400,
      "cbd_commute": null,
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
      "sido": "부산",
      "sigungu": "해운대구",
      "dong": "반여동",
      "addr": "부산광역시 해운대구 반여동 668-1번지 일원",
      "sale_price_84": 85800,
      "cbd_commute": null,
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
              "lng": 127.159506,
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
      "sido": "부산",
      "sigungu": "서구",
      "dong": "",
      "addr": "부산광역시 서구 서대신동3가 662번지 일원",
      "sale_price_84": 76200,
      "cbd_commute": null,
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
      "sido": "부산",
      "sigungu": "부산진구",
      "dong": "양정동",
      "addr": "부산광역시 부산진구 양정동 320-1번지 일원(양정1가로구역가로주택정비사업)",
      "sale_price_84": 50100,
      "cbd_commute": null,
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
              "lat": 35.174011,
              "lng": 129.069269,
              "straight_m": 73,
              "walk_m": 91,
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
    "apt-2026000447": {
      "apt_id": "apt-2026000447",
      "apt_name": "더루나스535",
      "sido": "광주",
      "sigungu": "북구",
      "dong": "용두동",
      "addr": "전남광주통합특별시 북구 용두동 296-1 번지 일원",
      "sale_price_84": 72300,
      "cbd_commute": null,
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
    "apt-2026000621": {
      "apt_id": "apt-2026000621",
      "apt_name": "의정부법조타운지구 S1블록 공공분양주택",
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
    "apt-2026000617": {
      "apt_id": "apt-2026000617",
      "apt_name": "의정부법조타운지구 S3블록 공공분양주택",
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
      "sido": "경기",
      "sigungu": "용인시 처인구",
      "dong": "원삼면",
      "addr": "경기도 용인시 처인구 원삼면 용인반도체클러스터 일반산업단지 D2BL",
      "sale_price_84": 56100,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 88,
          "transfers": 2,
          "straight_km": 40.2,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 85,
          "transfers": 2,
          "straight_km": 38.6,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 71,
          "transfers": 1,
          "straight_km": 31.5,
          "source": "estimated"
        }
      },
      "nearby_apts": [
        {
          "name": "서희스타힐스포레스트아파트",
          "build_year": null,
          "lat": 37.246687,
          "lng": 127.194627,
          "straight_m": 547,
          "walk_m": 684,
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
          "name": "온누리마을아파트",
          "build_year": null,
          "lat": 37.241566,
          "lng": 127.190866,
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
        },
        {
          "name": "역북서희스타힐스프라임시티아파트",
          "build_year": null,
          "lat": 37.249124,
          "lng": 127.194177,
          "straight_m": 630,
          "walk_m": 788,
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
        "subways": [
          {
            "name": "명지대역",
            "sido": "경기",
            "lines": [
              "에버라인"
            ],
            "is_transfer": false,
            "lat": 37.238076,
            "lng": 127.190291,
            "straight_m": 850,
            "walk_m": 1062,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": []
        },
        "elementary": [
          {
            "name": "서룡초등학교",
            "sido": "경기",
            "lat": 37.237856,
            "lng": 127.186915,
            "straight_m": 874,
            "walk_m": 1092,
            "walk_min": 17,
            "walk_source": "estimated"
          }
        ],
        "middle": [
          {
            "name": "용인솔빛초중학교",
            "sido": "경기",
            "sigungu": "용인시 처인구",
            "lat": 37.244777,
            "lng": 127.194639,
            "achievement_avg": null,
            "grads": 0,
            "sci_cnt": 0,
            "foreign_cnt": 0,
            "jasago_cnt": 0,
            "special_total": 0,
            "straight_m": 542,
            "walk_m": 678,
            "walk_min": 11,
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
    "apt-2026000619": {
      "apt_id": "apt-2026000619",
      "apt_name": "용인 양지 서희스타힐스 하이뷰(조합원취소분)(2회차)",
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
      "sido": "서울",
      "sigungu": "서초구",
      "dong": "서초동",
      "addr": "서울특별시 서초구 서초동 1448번지",
      "sale_price_84": 88400,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 31,
          "transfers": 1,
          "straight_km": 10.9,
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
          "minutes": 15,
          "transfers": 0,
          "straight_km": 2.6,
          "source": "estimated"
        }
      },
      "nearby_apts": [
        {
          "name": "대림아파트",
          "build_year": null,
          "lat": 37.472837,
          "lng": 127.023008,
          "straight_m": 251,
          "walk_m": 314,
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
          "name": "동고아파트",
          "build_year": null,
          "lat": 37.471376,
          "lng": 127.02357,
          "straight_m": 416,
          "walk_m": 520,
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
          "name": "우면한라아파트",
          "build_year": null,
          "lat": 37.471551,
          "lng": 127.025893,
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
            "name": "서울우암초등학교",
            "sido": "서울",
            "lat": 37.47213,
            "lng": 127.02431,
            "straight_m": 384,
            "walk_m": 480,
            "walk_min": 8,
            "walk_source": "estimated"
          },
          {
            "name": "서울양재초등학교",
            "sido": "서울",
            "lat": 37.474168,
            "lng": 127.031858,
            "straight_m": 925,
            "walk_m": 1156,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "middle": [],
        "hospitals": [
          {
            "name": "기쁨병원",
            "grade": "종합병원",
            "sido": "서울",
            "lat": 37.482707,
            "lng": 127.018056,
            "straight_m": 938,
            "walk_m": 1172,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "marts": [],
        "department_stores": [],
        "large_parks": [
          {
            "name": "우면산자연생태공원",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.469194,
            "lng": 127.01721,
            "straight_m": 715,
            "walk_m": 894,
            "walk_min": 14,
            "walk_source": "estimated"
          },
          {
            "name": "말죽거리근린공원 치유쉼터",
            "sido": "서울",
            "area_sqm": 100000,
            "lat": 37.478486,
            "lng": 127.029919,
            "straight_m": 862,
            "walk_m": 1078,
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
            "line": "GTX-C",
            "station": "양재역",
            "sido": "서울",
            "status": "착공확정",
            "target_open": "2028년 이후",
            "note": "삼성·수원 광역급행 환승",
            "lat": 37.4841,
            "lng": 127.0341,
            "straight_km": 1.53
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
            "straight_km": 1.98
          }
        ]
      }
    },
    "apt-2026000618": {
      "apt_id": "apt-2026000618",
      "apt_name": "의왕역 한신더휴(조합원 취소분)",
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
      "sido": "경기",
      "sigungu": "용인시 처인구",
      "dong": "원삼면",
      "addr": "경기도 용인시 처인구 원삼면 용인 반도체 클러스터 일반산업단지 D1-2BL",
      "sale_price_84": 56800,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 88,
          "transfers": 2,
          "straight_km": 39.8,
          "source": "estimated"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 84,
          "transfers": 2,
          "straight_km": 37.8,
          "source": "estimated"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 71,
          "transfers": 1,
          "straight_km": 31.1,
          "source": "estimated"
        }
      },
      "nearby_apts": [
        {
          "name": "두산위브더제니스센트럴용인아파트 (2027년02월예정)",
          "build_year": null,
          "lat": 37.242058,
          "lng": 127.166276,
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
          "name": "용인행정타운두산위브2단지아파트",
          "build_year": null,
          "lat": 37.239597,
          "lng": 127.167664,
          "straight_m": 192,
          "walk_m": 240,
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
          "name": "용인행정타운두산위브3단지아파트",
          "build_year": null,
          "lat": 37.239368,
          "lng": 127.1698,
          "straight_m": 343,
          "walk_m": 429,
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
            "name": "삼가역",
            "sido": "경기",
            "lines": [
              "에버라인"
            ],
            "is_transfer": false,
            "lat": 37.24206,
            "lng": 127.16818,
            "straight_m": 176,
            "walk_m": 220,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [],
          "small": []
        },
        "elementary": [
          {
            "name": "삼가초등학교",
            "sido": "경기",
            "lat": 37.236665,
            "lng": 127.170593,
            "straight_m": 607,
            "walk_m": 759,
            "walk_min": 12,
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
    "apt-2026000592": {
      "apt_id": "apt-2026000592",
      "apt_name": "경북도청 푸르지오 퍼스티온",
      "sido": "경북",
      "sigungu": "예천군",
      "dong": "호명읍",
      "addr": "경상북도 예천군 호명읍 경북도청신도시 2단계 B-10BL",
      "sale_price_84": 44600,
      "cbd_commute": null,
      "nearby_apts": [
        {
          "name": "태평2가가로주택정비사업아파트 (예정)",
          "build_year": null,
          "lat": 35.876449,
          "lng": 128.591058,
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
          "name": "건영아파트",
          "build_year": null,
          "lat": 35.876289,
          "lng": 128.591617,
          "straight_m": 118,
          "walk_m": 148,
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
          "name": "지성하이츠아파트",
          "build_year": null,
          "lat": 35.876805,
          "lng": 128.589336,
          "straight_m": 139,
          "walk_m": 174,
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
            "name": "대구역",
            "sido": "경북",
            "lines": [
              "대경선",
              "대구1호선"
            ],
            "is_transfer": true,
            "lat": 35.875836,
            "lng": 128.59578,
            "straight_m": 485,
            "walk_m": 606,
            "walk_min": 10,
            "walk_source": "estimated"
          },
          {
            "name": "중앙로역",
            "sido": "경북",
            "lines": [
              "대구1호선"
            ],
            "is_transfer": false,
            "lat": 35.870855,
            "lng": 128.593975,
            "straight_m": 647,
            "walk_m": 809,
            "walk_min": 13,
            "walk_source": "estimated"
          },
          {
            "name": "달성공원역",
            "sido": "경북",
            "lines": [
              "대구3호선"
            ],
            "is_transfer": false,
            "lat": 35.875689,
            "lng": 128.5821,
            "straight_m": 748,
            "walk_m": 935,
            "walk_min": 14,
            "walk_source": "estimated"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_apt-2026000592",
              "sido": "경북",
              "sigungu": "예천군",
              "tier": "대형",
              "name": "호명읍 대형학원가",
              "count": 194,
              "lat": 35.876301,
              "lng": 128.589736,
              "straight_m": 75,
              "walk_m": 94,
              "walk_min": 2,
              "walk_source": "estimated"
            }
          ],
          "small": []
        },
        "elementary": [],
        "middle": [],
        "hospitals": [
          {
            "name": "곽병원",
            "grade": "종합병원",
            "sido": "경북",
            "lat": 35.87074,
            "lng": 128.588686,
            "straight_m": 594,
            "walk_m": 742,
            "walk_min": 12,
            "walk_source": "estimated"
          },
          {
            "name": "계명대학교 대구동산병원",
            "grade": "상급종합",
            "sido": "경북",
            "lat": 35.87018,
            "lng": 128.582523,
            "straight_m": 953,
            "walk_m": 1191,
            "walk_min": 18,
            "walk_source": "estimated"
          }
        ],
        "marts": [],
        "department_stores": [
          {
            "name": "하이모레이디 대구롯데백화점",
            "brand": "롯데백화점",
            "sido": "경북",
            "lat": 35.875487,
            "lng": 128.595224,
            "straight_m": 437,
            "walk_m": 546,
            "walk_min": 9,
            "walk_source": "estimated"
          },
          {
            "name": "키엘 롯데백화점 대구점",
            "brand": "롯데백화점",
            "sido": "경북",
            "lat": 35.875513,
            "lng": 128.595229,
            "straight_m": 437,
            "walk_m": 546,
            "walk_min": 9,
            "walk_source": "estimated"
          }
        ],
        "large_parks": [],
        "caution_single": [
          {
            "name": "대구도시공사 국가산단사업단",
            "category": "산업단지",
            "sido": "경북",
            "lat": 35.88324,
            "lng": 128.589358,
            "straight_m": 822,
            "walk_m": 1028,
            "walk_min": 16,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_500m": {
        "caution_zones": [
          {
            "name": "호명읍 숙박·유흥 밀집구역",
            "count": 13,
            "lat": 35.874717,
            "lng": 128.591887,
            "straight_m": 188,
            "walk_m": 235,
            "walk_min": 4,
            "walk_source": "estimated"
          }
        ]
      },
      "radius_3km": {
        "transit_projects": []
      }
    },
    "apt-2026000589": {
      "apt_id": "apt-2026000589",
      "apt_name": "트리븐 가흥",
      "sido": "경북",
      "sigungu": "영주시",
      "dong": "가흥동",
      "addr": "경상북도 영주시 가흥동 1059-10 일원",
      "sale_price_84": 52700,
      "cbd_commute": null,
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
    }
  }
};
