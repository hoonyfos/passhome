window.INFRA_DATA = {
  "updated_at": "2026-12-22 10:57",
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
    "route_provider": "kakao_map"
  },
  "layers": {
    "subways": [
      {
        "name": "범계역",
        "sido": "경기",
        "lines": [
          "4호선"
        ],
        "is_transfer": false,
        "lat": 37.389795,
        "lng": 126.950832
      },
      {
        "name": "평촌역",
        "sido": "경기",
        "lines": [
          "4호선"
        ],
        "is_transfer": false,
        "lat": 37.394287,
        "lng": 126.963883
      },
      {
        "name": "두정역",
        "sido": "충남",
        "lines": [
          "1호선"
        ],
        "is_transfer": false,
        "lat": 36.8337,
        "lng": 127.1489
      }
    ],
    "academies": [
      {
        "id": "acad_1",
        "sido": "경기",
        "sigungu": "안양시 동안구",
        "tier": "대형",
        "name": "평촌 대형학원가",
        "rep_addr": "경기 안양시 동안구 귀인로",
        "count": 352,
        "lat": 37.3821,
        "lng": 126.9602
      },
      {
        "id": "acad_2",
        "sido": "충남",
        "sigungu": "천안시 서북구",
        "tier": "대형",
        "name": "천안 불당 대형학원가",
        "rep_addr": "충남 천안시 서북구 불당동",
        "count": 183,
        "lat": 36.8112,
        "lng": 127.1088
      },
      {
        "id": "acad_3",
        "sido": "경남",
        "sigungu": "창원시 성산구",
        "tier": "대형",
        "name": "창원 성산 대형학원가",
        "rep_addr": "경남 창원시 성산구 상남동",
        "count": 145,
        "lat": 35.2245,
        "lng": 128.683
      }
    ],
    "elementary_schools": [
      {
        "name": "신기초등학교",
        "sido": "경기",
        "lat": 37.3812,
        "lng": 126.9548
      },
      {
        "name": "천안가람초등학교",
        "sido": "충남",
        "lat": 36.8404,
        "lng": 127.1192
      }
    ],
    "middle_schools": [
      {
        "name": "범계중학교",
        "sido": "경기",
        "sigungu": "안양시 동안구",
        "lat": 37.3852,
        "lng": 126.9565,
        "achievement_avg": 93.1,
        "grads": 276,
        "sci_cnt": 2,
        "foreign_cnt": 18,
        "jasago_cnt": 0,
        "special_total": 20
      },
      {
        "name": "천안가람중학교",
        "sido": "충남",
        "sigungu": "천안시 서북구",
        "lat": 36.8397,
        "lng": 127.1195,
        "achievement_avg": null,
        "grads": 210,
        "sci_cnt": 1,
        "foreign_cnt": 3,
        "jasago_cnt": 0,
        "special_total": 4
      }
    ],
    "hospitals": [
      {
        "name": "한림대학교성심병원",
        "grade": "상급종합",
        "sido": "경기",
        "addr": "경기 안양시 동안구 관평로170번길 22",
        "lat": 37.3917,
        "lng": 126.9619
      }
    ],
    "marts": [
      {
        "name": "이마트 서북점",
        "brand": "이마트",
        "sido": "충남",
        "addr": "충남 천안시 서북구 삼성대로 20",
        "lat": 36.8348,
        "lng": 127.1172
      }
    ],
    "department_stores": [
      {
        "name": "롯데백화점 평촌점",
        "brand": "롯데백화점",
        "sido": "경기",
        "addr": "경기 안양시 동안구 시민대로 180",
        "lat": 37.3895,
        "lng": 126.9507
      }
    ],
    "large_parks": [
      {
        "name": "평촌중앙공원",
        "sido": "경기",
        "area_sqm": 119853,
        "lat": 37.39112,
        "lng": 126.95851
      },
      {
        "name": "성성호수공원",
        "sido": "충남",
        "area_sqm": 528140,
        "lat": 36.8462,
        "lng": 127.127
      }
    ],
    "caution_zones": [],
    "caution_single": [
      {
        "name": "안양교도소",
        "category": "교정시설",
        "sido": "경기",
        "lat": 37.3679,
        "lng": 126.9585
      }
    ],
    "transit_projects": [
      {
        "line": "인덕원동탄선",
        "station": "호계사거리역(가칭)",
        "sido": "경기",
        "status": "공사중",
        "target_open": "2029년 목표",
        "note": "안양~의왕~수원~동탄",
        "lat": 37.3728,
        "lng": 126.9558
      },
      {
        "line": "GTX-C",
        "station": "인덕원역",
        "sido": "경기",
        "status": "착공확정",
        "target_open": "2028년 이후",
        "note": "강남 삼성역 직결",
        "lat": 37.397681,
        "lng": 126.976734
      },
      {
        "line": "1호선 신설역",
        "station": "부성역(가칭)",
        "sido": "충남",
        "status": "착공확정",
        "target_open": "2029년 목표",
        "note": "천안 북부 신설역",
        "lat": 36.8548,
        "lng": 127.1455
      }
    ]
  },
  "sub_overlays": {
    "sub_001": {
      "apt_id": "sub_001",
      "apt_name": "평촌 샘플 분양단지",
      "sido": "경기",
      "sigungu": "안양시 동안구",
      "dong": "호계동",
      "addr": "경기도 안양시 동안구 호계동 929",
      "sale_price_84": 115000,
      "cbd_commute": {
        "city_hall": {
          "label": "시청역",
          "minutes": 46,
          "transfers": 1,
          "straight_km": 20.4,
          "source": "kakao_api"
        },
        "yeouido": {
          "label": "여의도역",
          "minutes": 40,
          "transfers": 1,
          "straight_km": 15.6,
          "source": "kakao_api"
        },
        "gangnam": {
          "label": "강남역",
          "minutes": 34,
          "transfers": 1,
          "straight_km": 14.3,
          "source": "kakao_api"
        }
      },
      "nearby_apts": [
        {
          "name": "평촌센텀퍼스트",
          "build_year": 2023,
          "lat": 37.3806,
          "lng": 126.9499,
          "straight_m": 369,
          "walk_m": 460,
          "walk_min": 7,
          "walk_source": "kakao_api",
          "price_trend": {
            "months": 18,
            "latest_sale": 124000,
            "latest_jeonse": 73000,
            "latest_jeonse_ratio": 58.9,
            "sale_change_pct": 6.9,
            "jeonse_change_pct": 8.2,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -9000,
            "diff_pct": -7.3,
            "label": "주변 대비 저렴"
          }
        },
        {
          "name": "평촌더샵아이파크",
          "build_year": 2019,
          "lat": 37.3792,
          "lng": 126.9562,
          "straight_m": 552,
          "walk_m": 690,
          "walk_min": 10,
          "walk_source": "kakao_api",
          "price_trend": {
            "months": 18,
            "latest_sale": 114000,
            "latest_jeonse": 68000,
            "latest_jeonse_ratio": 59.6,
            "sale_change_pct": 4.6,
            "jeonse_change_pct": 5.4,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 1000,
            "diff_pct": 0.9,
            "label": "주변 시세 수준"
          }
        },
        {
          "name": "평촌어바인퍼스트",
          "build_year": 2021,
          "lat": 37.3768,
          "lng": 126.9541,
          "straight_m": 726,
          "walk_m": 910,
          "walk_min": 14,
          "walk_source": "kakao_api",
          "price_trend": {
            "months": 18,
            "latest_sale": 106000,
            "latest_jeonse": 65000,
            "latest_jeonse_ratio": 61.3,
            "sale_change_pct": 3.9,
            "jeonse_change_pct": 6.1,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": 9000,
            "diff_pct": 8.5,
            "label": "주변 대비 높음"
          }
        }
      ],
      "radius_1km": {
        "subways": [
          {
            "name": "범계역",
            "sido": "경기",
            "lines": [
              "4호선"
            ],
            "is_transfer": false,
            "lat": 37.389795,
            "lng": 126.950832,
            "straight_m": 748,
            "walk_m": 920,
            "walk_min": 14,
            "walk_source": "kakao_api"
          }
        ],
        "academies": {
          "large": [
            {
              "id": "acad_1",
              "sido": "경기",
              "sigungu": "안양시 동안구",
              "tier": "대형",
              "name": "평촌 대형학원가",
              "count": 352,
              "lat": 37.3821,
              "lng": 126.9602,
              "straight_m": 691,
              "walk_m": 840,
              "walk_min": 13,
              "walk_source": "kakao_api"
            }
          ],
          "small": []
        },
        "elementary": [
          {
            "name": "신기초등학교",
            "sido": "경기",
            "lat": 37.3812,
            "lng": 126.9548,
            "straight_m": 301,
            "walk_m": 390,
            "walk_min": 6,
            "walk_source": "kakao_api"
          }
        ],
        "middle": [
          {
            "name": "범계중학교",
            "sido": "경기",
            "sigungu": "안양시 동안구",
            "lat": 37.3852,
            "lng": 126.9565,
            "achievement_avg": 93.1,
            "grads": 276,
            "sci_cnt": 2,
            "foreign_cnt": 18,
            "jasago_cnt": 0,
            "special_total": 20,
            "straight_m": 417,
            "walk_m": 540,
            "walk_min": 8,
            "walk_source": "kakao_api"
          }
        ],
        "hospitals": [],
        "marts": [],
        "department_stores": [
          {
            "name": "롯데백화점 평촌점",
            "brand": "롯데백화점",
            "sido": "경기",
            "lat": 37.3895,
            "lng": 126.9507,
            "straight_m": 718,
            "walk_m": 880,
            "walk_min": 13,
            "walk_source": "kakao_api"
          }
        ],
        "large_parks": [
          {
            "name": "평촌중앙공원",
            "sido": "경기",
            "area_sqm": 119853,
            "lat": 37.39112,
            "lng": 126.95851,
            "straight_m": 1028,
            "walk_m": 1210,
            "walk_min": 18,
            "walk_source": "kakao_api"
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
            "line": "인덕원동탄선",
            "station": "호계사거리역(가칭)",
            "sido": "경기",
            "status": "공사중",
            "target_open": "2029년 목표",
            "lat": 37.3728,
            "lng": 126.9558,
            "straight_km": 1.19
          },
          {
            "line": "GTX-C",
            "station": "인덕원역",
            "sido": "경기",
            "status": "착공확정",
            "target_open": "2028년 이후",
            "lat": 37.397681,
            "lng": 126.976734,
            "straight_km": 2.68
          }
        ]
      }
    },
    "sub_002": {
      "apt_id": "sub_002",
      "apt_name": "천안 성성호수 샘플 분양단지",
      "sido": "충남",
      "sigungu": "천안시 서북구",
      "dong": "성성동",
      "addr": "충청남도 천안시 서북구 성성동 400",
      "sale_price_84": 54000,
      "cbd_commute": null,
      "nearby_apts": [
        {
          "name": "천안푸르지오레이크사이드",
          "build_year": 2023,
          "lat": 36.8408,
          "lng": 127.1221,
          "straight_m": 226,
          "walk_m": 310,
          "walk_min": 5,
          "walk_source": "kakao_api",
          "price_trend": {
            "months": 18,
            "latest_sale": 57000,
            "latest_jeonse": 36000,
            "latest_jeonse_ratio": 63.2,
            "sale_change_pct": 5.6,
            "jeonse_change_pct": 7.5,
            "monthly": []
          },
          "vs_sale_price": {
            "diff_manwon": -3000,
            "diff_pct": -5.3,
            "label": "주변 대비 저렴"
          }
        },
        {
          "name": "천안레이크타운3차푸르지오",
          "build_year": 2020,
          "lat": 36.8375,
          "lng": 127.123,
          "straight_m": 558,
          "walk_m": 710,
          "walk_min": 11,
          "walk_source": "kakao_api",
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
            "diff_manwon": 5500,
            "diff_pct": 11.3,
            "label": "주변 대비 높음"
          }
        },
        {
          "name": "천안시티자이",
          "build_year": 2018,
          "lat": 36.8398,
          "lng": 127.1165,
          "straight_m": 692,
          "walk_m": 880,
          "walk_min": 13,
          "walk_source": "kakao_api",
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
            "diff_manwon": 8500,
            "diff_pct": 18.7,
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
            "name": "천안가람초등학교",
            "sido": "충남",
            "lat": 36.8404,
            "lng": 127.1192,
            "straight_m": 448,
            "walk_m": 580,
            "walk_min": 9,
            "walk_source": "kakao_api"
          }
        ],
        "middle": [
          {
            "name": "천안가람중학교",
            "sido": "충남",
            "sigungu": "천안시 서북구",
            "lat": 36.8397,
            "lng": 127.1195,
            "achievement_avg": null,
            "grads": 210,
            "sci_cnt": 1,
            "foreign_cnt": 3,
            "jasago_cnt": 0,
            "special_total": 4,
            "straight_m": 473,
            "walk_m": 610,
            "walk_min": 9,
            "walk_source": "kakao_api"
          }
        ],
        "hospitals": [],
        "marts": [
          {
            "name": "이마트 서북점",
            "brand": "이마트",
            "sido": "충남",
            "lat": 36.8348,
            "lng": 127.1172,
            "straight_m": 1024,
            "walk_m": 1250,
            "walk_min": 19,
            "walk_source": "kakao_api"
          }
        ],
        "department_stores": [],
        "large_parks": [
          {
            "name": "성성호수공원",
            "sido": "충남",
            "area_sqm": 528140,
            "lat": 36.8462,
            "lng": 127.127,
            "straight_m": 516,
            "walk_m": 640,
            "walk_min": 10,
            "walk_source": "kakao_api"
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
            "lat": 36.8548,
            "lng": 127.1455,
            "straight_km": 2.39
          }
        ]
      }
    }
  }
};
