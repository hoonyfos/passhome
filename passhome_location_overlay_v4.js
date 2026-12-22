/**
 * 패스홈(PassHome) 지도 클릭 입지가치 분석 & 오버레이 모듈 (v4 - 천안·창원·청주 포함 최종본)
 * ==========================================================================================
 * [웹 문서 연결 방법]
 *   <script src="infra_data.js"></script>
 *   <script src="passhome_location_overlay_v4.js"></script>
 *
 * [지도에서 분양 아파트 마커 클릭 시 호출]
 *   const info = PassHomeLocation.analyze(apt);
 *   // apt 예시: { id, name, sido, sigungu, dong, addr, lat, lng, sale_price_84 }
 *   // PassHomeLocation.renderPanelHTML(info) -> 다크모드 상세 패널 HTML 반환
 */
(function (global) {
  const CAPITAL_SIDO = new Set(["서울", "경기", "인천"]);
  const METRO_SIDO = new Set(["부산", "대구", "대전", "광주", "울산"]);
  const DEFAULT_MAJOR_CITY_CORE = {
    천안시: ["불당동", "불당1동", "불당2동"],
    창원시: ["성산구"],
    청주시: ["복대동", "가경동", "산남동", "분평동", "개신동", "율량동"],
  };

  function getDistanceKm(lat1, lng1, lat2, lng2) {
    const R = 6371.0088;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatManwonToEok(manwon) {
    if (manwon == null || isNaN(manwon)) return "거래없음";
    const sign = manwon < 0 ? "-" : "";
    const abs = Math.abs(Math.round(manwon));
    const eok = Math.floor(abs / 10000);
    const rem = Math.round((abs % 10000) / 1000);
    if (eok === 0) return `${sign}${abs.toLocaleString()}만`;
    return rem > 0 ? `${sign}${eok}.${rem}억` : `${sign}${eok}억`;
  }

  function getSubwayBadge(distM) {
    if (distM <= 300) return "초역세권";
    if (distM <= 500) return "역세권";
    return "도보권";
  }

  function normalizeSidoJS(sido, addr) {
    const raw = `${sido || ""} ${addr || ""}`;
    if (raw.includes("서울")) return "서울";
    if (raw.includes("경기")) return "경기";
    if (raw.includes("인천")) return "인천";
    if (raw.includes("부산")) return "부산";
    if (raw.includes("대구")) return "대구";
    if (raw.includes("대전")) return "대전";
    if (raw.includes("광주")) return "광주";
    if (raw.includes("울산")) return "울산";
    if (raw.includes("충남") || raw.includes("충청남") || raw.includes("천안")) return "충남";
    if (raw.includes("충북") || raw.includes("충청북") || raw.includes("청주")) return "충북";
    if (raw.includes("경남") || raw.includes("경상남") || raw.includes("창원")) return "경남";
    return sido || "";
  }

  /**
   * 권역별 입지 해석 기준 분기:
   * 1) 서울·경기·인천 -> 수도권
   * 2) 5대 광역시 -> 핵심 학군구(땅의 가치) vs 외곽·일반구(연식·택지)
   * 3) 지방 거점 대도시(천안·창원·청주) -> 핵심 학군지(불당·성산·복대/산남 등) vs 일반·외곽(연식·택지)
   */
  function getRegionEvaluationHint(apt, criteria) {
    const sido = normalizeSidoJS(apt.sido, apt.addr);
    const fullText = `${apt.sigungu || ""} ${apt.dong || ""} ${apt.addr || ""}`;

    // 1) 수도권
    if (CAPITAL_SIDO.has(sido)) {
      return {
        zoneType: "수도권",
        isCoreSchoolArea: false,
        focus: "강남·주요 업무지구 접근성 + 땅의 가치(30평대 학군 / 20평대 환경·역세권)",
      };
    }

    // 2) 5대 광역시
    if (METRO_SIDO.has(sido)) {
      const metroCoreMap = (criteria && criteria.metro_core_districts) || {};
      const coreList = metroCoreMap[sido] || [];
      const isCore = coreList.some((gu) => fullText.includes(gu));
      if (isCore) {
        return {
          zoneType: "광역시 핵심 학군구",
          isCoreSchoolArea: true,
          focus: "학군·학원가·부자 커뮤니티(땅의 가치) 중심 평가",
        };
      }
      return {
        zoneType: "광역시 외곽·일반구",
        isCoreSchoolArea: false,
        focus: "연식(신축)·택지 균일성·중심지 거리 중심 평가 (신규 분양 = 최상위 신축 프리미엄)",
      };
    }

    // 3) 지방 거점 대도시 3곳 (천안·창원·청주 = 광역시급 구조)
    const majorCoreMap = (criteria && criteria.major_city_core_areas) || DEFAULT_MAJOR_CITY_CORE;
    const matchedCity = Object.keys(majorCoreMap).find((city) =>
      fullText.includes(city.replace("시", ""))
    );
    if (matchedCity) {
      const coreAreas = majorCoreMap[matchedCity] || [];
      const isCore = coreAreas.some((area) => fullText.includes(area));
      if (isCore) {
        return {
          zoneType: `${matchedCity} 핵심 학군·중심지 (광역시급)`,
          isCoreSchoolArea: true,
          focus: "광역시 핵심구와 동일하게 학군·학원가·커뮤니티(땅의 가치) 중심 평가",
        };
      }
      return {
        zoneType: `${matchedCity} 일반·외곽 생활권 (광역시급)`,
        isCoreSchoolArea: false,
        focus: "광역시 외곽과 동일하게 연식(신축)·반듯한 택지 균일성·중심지 거리 중심 평가",
      };
    }

    return {
      zoneType: "지방 중소도시",
      isCoreSchoolArea: false,
      focus: "연식(신축)·택지 균일성·중심지 거리 중심 평가",
    };
  }

  function formatSubwayItem(s) {
    const distM = s.walk_m || s.straight_m || 0;
    const walkMin = s.walk_min || Math.max(1, Math.ceil(distM / 67));
    const linesText = s.lines && s.lines.length ? s.lines.join("·") : "지하철";
    return {
      ...s,
      badge: getSubwayBadge(s.straight_m || distM),
      linesText,
      summary: `${s.name} (${linesText}) · 도보 ${walkMin}분 (${distM}m)`,
    };
  }

  function formatMiddleSchool(m) {
    return {
      ...m,
      achievementLabel: m.achievement_avg != null ? `${m.achievement_avg}%` : "신설교(미집계)",
      specialLabel: `특목·자사 ${m.special_total}명 (과고 ${m.sci_cnt} · 외/국제 ${m.foreign_cnt} · 자사 ${m.jasago_cnt})`,
    };
  }

  function formatNearbyApt(a) {
    const t = a.price_trend || {};
    const c = a.vs_sale_price || null;
    return {
      ...a,
      latestSaleText: formatManwonToEok(t.latest_sale),
      latestJeonseText: formatManwonToEok(t.latest_jeonse),
      jeonseRatioText: t.latest_jeonse_ratio != null ? `${t.latest_jeonse_ratio}%` : "-",
      saleTrendText: t.sale_change_pct != null ? `${t.sale_change_pct > 0 ? "+" : ""}${t.sale_change_pct}%` : "-",
      jeonseTrendText: t.jeonse_change_pct != null ? `${t.jeonse_change_pct > 0 ? "+" : ""}${t.jeonse_change_pct}%` : "-",
      vsSaleText: c
        ? `${c.label} (${c.diff_manwon > 0 ? "+" : ""}${formatManwonToEok(c.diff_manwon)}, ${c.diff_pct > 0 ? "+" : ""}${c.diff_pct}%)`
        : "비교 데이터 없음",
    };
  }

  function analyze(apt, customDb) {
    const db = customDb || global.INFRA_DATA;
    if (!db) throw new Error("INFRA_DATA가 로드되지 않았습니다. infra_data.js를 먼저 연결하세요.");

    const criteria = db.criteria || {};
    const infraRadiusKm = criteria.infra_radius_km || 1.0;
    const cautionRadiusKm = criteria.caution_zone_radius_km || 0.5;
    const transitRadiusKm = criteria.transit_radius_km || 3.0;

    const pre = db.sub_overlays && db.sub_overlays[apt.id];
    const mergedApt = {
      ...apt,
      sido: apt.sido || (pre && pre.sido) || "",
      sigungu: apt.sigungu || (pre && pre.sigungu) || "",
      dong: apt.dong || (pre && pre.dong) || "",
      addr: apt.addr || (pre && pre.addr) || "",
    };

    const regionGuide = getRegionEvaluationHint(mergedApt, criteria);
    const mapCircles = {
      caution500m: { radiusM: cautionRadiusKm * 1000, color: "#ef4444", style: "dashed" },
      infra1km: { radiusM: infraRadiusKm * 1000, color: "#3b82f6", style: "solid" },
      transit3km: { radiusM: transitRadiusKm * 1000, color: "#8b5cf6", style: "dotted" },
    };

    if (pre) {
      const r1 = pre.radius_1km || {};
      return {
        aptId: apt.id,
        aptName: apt.name || pre.apt_name,
        salePrice84: pre.sale_price_84 || apt.sale_price_84 || null,
        regionGuide,
        mapCircles,
        cbdCommute: pre.cbd_commute || null,
        nearbyApts: (pre.nearby_apts || []).map(formatNearbyApt),
        radius1km: {
          subways: (r1.subways || []).map(formatSubwayItem),
          academies: r1.academies || { large: [], small: [] },
          elementary: r1.elementary || [],
          middle: (r1.middle || []).map(formatMiddleSchool),
          hospitals: r1.hospitals || [],
          marts: r1.marts || [],
          departmentStores: r1.department_stores || [],
          largeParks: r1.large_parks || [],
          cautionSingle: r1.caution_single || [],
        },
        radius500m: {
          cautionZones: (pre.radius_500m && pre.radius_500m.caution_zones) || [],
        },
        radius3km: {
          transitProjects: (pre.radius_3km && pre.radius_3km.transit_projects) || [],
        },
      };
    }

    // 동적 좌표 폴백 계산
    const layers = db.layers || db;
    const normSido = normalizeSidoJS(mergedApt.sido, mergedApt.addr);
    const filterWalk = (arr, radiusKm, restrictSido = false) =>
      (arr || [])
        .filter((it) => !restrictSido || !normSido || !it.sido || it.sido === normSido)
        .map((it) => {
          const dKm = getDistanceKm(apt.lat, apt.lng, it.lat, it.lng);
          const straightM = Math.round(dKm * 1000);
          const walkM = Math.round(straightM * 1.25);
          return {
            ...it,
            straight_m: straightM,
            walk_m: walkM,
            walk_min: Math.max(1, Math.ceil(walkM / 67)),
            walk_source: "estimated",
          };
        })
        .filter((it) => it.straight_m <= radiusKm * 1000)
        .sort((a, b) => a.walk_min - b.walk_min);

    const academies = filterWalk(layers.academies, infraRadiusKm, false);
    const transitProjects = (layers.transit_projects || [])
      .map((tp) => ({
        ...tp,
        straight_km: Number(getDistanceKm(apt.lat, apt.lng, tp.lat, tp.lng).toFixed(2)),
      }))
      .filter((tp) => tp.straight_km <= transitRadiusKm)
      .sort((a, b) => a.straight_km - b.straight_km);

    return {
      aptId: apt.id,
      aptName: apt.name,
      salePrice84: apt.sale_price_84 || null,
      regionGuide,
      mapCircles,
      cbdCommute: null,
      nearbyApts: [],
      radius1km: {
        subways: filterWalk(layers.subways, infraRadiusKm, false).map(formatSubwayItem),
        academies: {
          large: academies.filter((a) => a.tier === "대형"),
          small: academies.filter((a) => a.tier === "소규모"),
        },
        elementary: filterWalk(layers.elementary_schools, infraRadiusKm, true),
        middle: filterWalk(layers.middle_schools, infraRadiusKm, true).map(formatMiddleSchool),
        hospitals: filterWalk(layers.hospitals, infraRadiusKm, false),
        marts: filterWalk(layers.marts, infraRadiusKm, false),
        departmentStores: filterWalk(layers.department_stores, infraRadiusKm, false),
        largeParks: filterWalk(layers.large_parks, infraRadiusKm, false),
        cautionSingle: filterWalk(layers.caution_single, infraRadiusKm, false),
      },
      radius500m: {
        cautionZones: filterWalk(layers.caution_zones, cautionRadiusKm, false),
      },
      radius3km: {
        transitProjects,
      },
    };
  }

  function renderPanelHTML(info) {
    const r1 = info.radius1km;
    const hasCaution = info.radius500m.cautionZones.length > 0 || r1.cautionSingle.length > 0;

    const cbdHtml = info.cbdCommute
      ? `
      <div style="margin-bottom:12px;">
        <div style="font-size:13px;font-weight:700;color:#93c5fd;margin-bottom:6px;">3대 업무지구 대중교통 (카카오맵)</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
          ${Object.values(info.cbdCommute)
            .map(
              (c) => `
            <div style="background:#1e293b;padding:8px;border-radius:8px;text-align:center;">
              <div style="font-size:11px;color:#94a3b8;">${c.label}</div>
              <div style="font-size:14px;font-weight:800;color:#f8fafc;margin-top:2px;">${c.minutes}분 <span style="font-size:11px;color:#60a5fa;">(${c.transfers}회)</span></div>
            </div>`
            )
            .join("")}
        </div>
      </div>`
      : "";

    const aptsHtml = info.nearbyApts.length
      ? info.nearbyApts
          .map((a) => {
            const diffColor =
              a.vs_sale_price && a.vs_sale_price.diff_pct <= -5
                ? "#34d399"
                : a.vs_sale_price && a.vs_sale_price.diff_pct >= 5
                ? "#f87171"
                : "#93c5fd";
            return `
        <div style="background:#1e293b;padding:9px 10px;border-radius:8px;margin-bottom:6px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;">
            <strong>${a.name}</strong>
            <span style="font-size:11px;color:#94a3b8;">${a.build_year ? `${a.build_year}년식 · ` : ""}도보 ${a.walk_min}분</span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:12px;color:#cbd5e1;margin-top:4px;">
            <span>매매 ${a.latestSaleText} (${a.saleTrendText})</span>
            <span>전세 ${a.latestJeonseText} (${a.jeonseRatioText})</span>
          </div>
          <div style="font-size:11px;font-weight:700;color:${diffColor};margin-top:4px;">분양가 비교: ${a.vsSaleText}</div>
        </div>`;
          })
          .join("")
      : `<div style="font-size:12px;color:#64748b;">근접 비교 단지 데이터 없음</div>`;

    const listOrEmpty = (items, fn, emptyText = "반경 내 없음") =>
      items.length ? items.map(fn).join("") : `<div style="color:#64748b;">${emptyText}</div>`;

    return `
    <div class="ph-loc-panel" style="background:#0f172a;color:#f8fafc;padding:14px;border-radius:12px;font-family:sans-serif;line-height:1.45;">
      <div style="border-bottom:1px solid #1e293b;padding-bottom:10px;margin-bottom:12px;">
        <div style="font-size:12px;color:${info.regionGuide.isCoreSchoolArea ? "#fbbf24" : "#60a5fa"};font-weight:700;">${info.regionGuide.zoneType}</div>
        <div style="font-size:17px;font-weight:800;margin-top:2px;">${info.aptName}</div>
        <div style="font-size:12px;color:#94a3b8;margin-top:4px;">${info.regionGuide.focus}</div>
      </div>

      ${cbdHtml}

      <div style="margin-bottom:12px;">
        <div style="font-size:13px;font-weight:700;color:#93c5fd;margin-bottom:6px;">근접 비교 아파트 3곳 (실거래 추이 · 분양가 비교)</div>
        ${aptsHtml}
      </div>

      <details open style="margin-bottom:10px;background:#1e293b;padding:10px;border-radius:8px;">
        <summary style="font-size:13px;font-weight:700;cursor:pointer;color:#60a5fa;">반경 1km 기존 지하철 (${r1.subways.length})</summary>
        <div style="margin-top:6px;font-size:12px;">
          ${listOrEmpty(r1.subways, (s) => `<div>• [${s.badge}] ${s.summary}</div>`)}
        </div>
      </details>

      <details open style="margin-bottom:10px;background:#1e293b;padding:10px;border-radius:8px;">
        <summary style="font-size:13px;font-weight:700;cursor:pointer;color:#a78bfa;">반경 3km 착공 확정 교통호재 (${info.radius3km.transitProjects.length})</summary>
        <div style="margin-top:6px;font-size:12px;">
          ${listOrEmpty(
            info.radius3km.transitProjects,
            (t) => `<div>• <strong>${t.line} ${t.station}</strong> (${t.status}) · 직선 ${t.straight_km}km</div>`
          )}
        </div>
      </details>

      <details open style="margin-bottom:10px;background:#1e293b;padding:10px;border-radius:8px;">
        <summary style="font-size:13px;font-weight:700;cursor:pointer;color:#60a5fa;">반경 1km 교육 (학원가 · 초 · 중)</summary>
        <div style="margin-top:6px;font-size:12px;">
          <div style="color:#cbd5e1;font-weight:700;margin-top:4px;">학원가 (대형 ${r1.academies.large.length} / 소규모 ${r1.academies.small.length})</div>
          ${listOrEmpty(
            [...r1.academies.large, ...r1.academies.small],
            (a) => `<div>• [${a.tier}] ${a.name} (${a.count}개) · 도보 ${a.walk_min}분</div>`
          )}
          <div style="color:#cbd5e1;font-weight:700;margin-top:8px;">초등학교 (${r1.elementary.length})</div>
          ${listOrEmpty(r1.elementary, (e) => `<div>• ${e.name} · 도보 ${e.walk_min}분 (${e.walk_m}m)</div>`)}
          <div style="color:#cbd5e1;font-weight:700;margin-top:8px;">중학교 (${r1.middle.length})</div>
          ${listOrEmpty(
            r1.middle,
            (m) => `<div>• <strong>${m.name}</strong> (도보 ${m.walk_min}분) — 성취도 ${m.achievementLabel} · ${m.specialLabel}</div>`
          )}
        </div>
      </details>

      <details style="margin-bottom:10px;background:#1e293b;padding:10px;border-radius:8px;">
        <summary style="font-size:13px;font-weight:700;cursor:pointer;color:#60a5fa;">반경 1km 편의시설 · 대규모 공원</summary>
        <div style="margin-top:6px;font-size:12px;">
          <div><strong>백화점:</strong> ${r1.departmentStores.map((x) => `${x.name}(도보 ${x.walk_min}분)`).join(", ") || "없음"}</div>
          <div><strong>대형마트:</strong> ${r1.marts.map((x) => `${x.name}(도보 ${x.walk_min}분)`).join(", ") || "없음"}</div>
          <div><strong>종합병원:</strong> ${r1.hospitals.map((x) => `${x.name}(도보 ${x.walk_min}분)`).join(", ") || "없음"}</div>
          <div><strong>대규모 공원:</strong> ${r1.largeParks.map((x) => `${x.name}(도보 ${x.walk_min}분)`).join(", ") || "없음"}</div>
        </div>
      </details>

      <details ${hasCaution ? "open" : ""} style="background:${hasCaution ? "#2a1215" : "#1e293b"};border:1px solid ${hasCaution ? "#ef4444" : "transparent"};padding:10px;border-radius:8px;">
        <summary style="font-size:13px;font-weight:700;cursor:pointer;color:${hasCaution ? "#f87171" : "#94a3b8"};">
          주변 유의시설 (인허가/공공데이터 기준 · ${info.radius500m.cautionZones.length + r1.cautionSingle.length}건)
        </summary>
        <div style="margin-top:6px;font-size:12px;">
          ${listOrEmpty(
            info.radius500m.cautionZones,
            (z) => `<div style="color:#fca5a5;">• [500m 내] ${z.name} (${z.count}개소) · 도보 ${z.walk_min}분</div>`,
            "반경 500m 내 유흥·모텔 밀집 구역 없음"
          )}
          ${listOrEmpty(
            r1.cautionSingle,
            (s) => `<div style="color:#fca5a5;">• [1km 내] ${s.name} (${s.category}) · 도보 ${s.walk_min}분</div>`,
            "반경 1km 내 단독 기피시설 없음"
          )}
        </div>
      </details>
    </div>`;
  }

  global.PassHomeLocation = {
    analyze,
    renderPanelHTML,
    getDistanceKm,
    formatManwonToEok,
  };
})(window);
