// PassHome rev 2026-12-23
    /**
     * =====================================================================
     * [1P 위치 지도 모듈 v2] 고해상도 레티나(CARTO Dark / Voyager / 위성) +
     * 프롭테크 가격표 말풍선 핀 + 자동 리사이즈(ResizeObserver) + 외부지도 연동
     * ※ data.js를 수정하지 않고 공고 ID별 좌표 매핑 + 권역 자동 폴백 지원
     * =====================================================================
     */
    /**
     * [CARTO 무료 API 키 설정 (선택사항)]
     * - 비워 두셔도 API 키가 필요 없는 Esri 다크/모던/위성 지도로 워터마크 없이 바로 작동합니다!
     * - 더 선명한 CARTO 레티나 지도를 원하시면 https://carto.com/basemaps/apikey/ 에서
     *   이메일로 무료 키(월 500만 건 무료)를 받아 아래 따옴표 안에 붙여넣으세요.
     */
    const CARTO_API_KEY = '';

    const MAP_STYLE_STORAGE_KEY = 'passhome_map_style_v2';
    let current1PView = 'calendar'; // 'calendar' | 'map'
    let activeMapFocus = 'all';     // 'all' | 'seoul' | 'metro_non_seoul' | 'incheon' | 'busan' | 'ulsan' | 'daejeon_sejong' | 'daegu' | 'gwangju' | 'etc'
    let activeMapStyle = 'voyager'; // 기본값: 모던 ('voyager' | 'dark' | 'satellite')
    let leafletMap = null;
    let leafletTileLayer = null;
    let leafletMarkerLayer = null;
    let leafletInfraLayer = null;
    let activeLocationAnalysis = null; // { annId, info }
    let activeMapPanelTab = 'location'; // 'location' | 'summary'
    let mapResizeObserver = null;
    let mapTileErrorCount = 0;

    function getMapTileConfig(styleKey) {
      const hasCartoKey = Boolean(CARTO_API_KEY && CARTO_API_KEY.trim().length > 5);
      const keyParam = hasCartoKey ? `?key=${encodeURIComponent(CARTO_API_KEY.trim())}` : '';

      if (styleKey === 'dark') {
        if (hasCartoKey) {
          return {
            label: '다크',
            tileFilter: '',
            layers: [{
              url: `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png${keyParam}`,
              options: { subdomains: 'abcd', maxNativeZoom: 19, maxZoom: 19, attribution: '&copy; OpenStreetMap &copy; CARTO' }
            }]
          };
        }
        // API 키 불필요 · 한국 전역 줌 19까지 선명한 OpenStreetMap 다크 필터
        return {
          label: '다크',
          tileFilter: 'invert(100%) hue-rotate(180deg) brightness(92%) contrast(92%) saturate(85%)',
          layers: [{
            url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
            options: { maxNativeZoom: 19, maxZoom: 19, attribution: '&copy; OpenStreetMap contributors' }
          }]
        };
      }

      if (styleKey === 'voyager') {
        if (hasCartoKey) {
          return {
            label: '모던',
            tileFilter: '',
            layers: [{
              url: `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png${keyParam}`,
              options: { subdomains: 'abcd', maxNativeZoom: 19, maxZoom: 19, attribution: '&copy; OpenStreetMap &copy; CARTO' }
            }]
          };
        }
        // API 키 불필요 · 한국 전역 한글 도로·아파트·지하철 줌 19까지 끊김 없는 OpenStreetMap 모던
        return {
          label: '모던',
          tileFilter: '',
          layers: [{
            url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
            options: { maxNativeZoom: 19, maxZoom: 19, attribution: '&copy; OpenStreetMap contributors' }
          }]
        };
      }

      return {
        label: '위성',
        tileFilter: '',
        layers: [
          {
            url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            options: { maxNativeZoom: 17, maxZoom: 19, attribution: '&copy; Esri World Imagery' }
          },
          {
            url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
            options: { maxNativeZoom: 14, maxZoom: 19, opacity: 0.85 }
          }
        ]
      };
    }

    // 2026년 12월 실제 공고 24건 정확 좌표 (위도, 경도, 광역시/권역 버킷)
    const ANNOUNCEMENT_COORDS = {
      // 서울
      'seocho-artpalace':               { lat: 37.4846, lng: 127.0185, bucket: 'seoul' },
      'seouldae-prugio-unranked':       { lat: 37.4727, lng: 126.9355, bucket: 'seoul' },
      'lh-seoul-gajwa-hwigyeong':       { lat: 37.5687, lng: 126.9154, bucket: 'seoul' },
      // 서울 제외 수도권 (경기·인천)
      'lh-gwacheon-juam-c2':            { lat: 37.4562, lng: 127.0312, bucket: 'metro_non_seoul' },
      'lh-bucheon-happy-202612':        { lat: 37.4958, lng: 126.7628, bucket: 'metro_non_seoul' },
      'lh-hanam-longjeonse':            { lat: 37.5612, lng: 127.1912, bucket: 'metro_non_seoul' },
      'lh-hanam-pungsan3':              { lat: 37.5518, lng: 127.2042, bucket: 'metro_non_seoul' },
      'godeok-ellist-a31':              { lat: 37.0435, lng: 127.0510, bucket: 'metro_non_seoul' },
      'godeok-ellist-a34':              { lat: 37.0398, lng: 127.0585, bucket: 'metro_non_seoul' },
      'seongnam-arkel':                 { lat: 37.4514, lng: 127.1604, bucket: 'metro_non_seoul' },
      'siheung-eungye-epite':           { lat: 37.4411, lng: 126.7985, bucket: 'metro_non_seoul' },
      'songdo-daekwang':                { lat: 37.3765, lng: 126.6632, bucket: 'incheon' },
      // 대전·세종
      'daejeon-doan-raon':              { lat: 36.3168, lng: 127.3452, bucket: 'daejeon_sejong' },
      'sejong-sujain-l11':              { lat: 36.5175, lng: 127.3264, bucket: 'daejeon_sejong' },
      // 부산
      'busan-centum-riverluce':         { lat: 35.1972, lng: 129.1246, bucket: 'busan' },
      'busan-daeshin-haemoro':          { lat: 35.1182, lng: 129.0155, bucket: 'busan' },
      'busan-yangjeong-elion':          { lat: 35.1712, lng: 129.0706, bucket: 'busan' },
      'busan-saha-unranked':            { lat: 35.0785, lng: 128.9722, bucket: 'busan' },
      'lh-yangsan-sasong-a8':           { lat: 35.3118, lng: 129.0642, bucket: 'busan' },
      // 울산 (광역시 단독 분리)
      'ulsan-riverfore':                { lat: 35.5514, lng: 129.1388, bucket: 'ulsan' },
      // 광주
      'gwangju-lunas535':               { lat: 35.2225, lng: 126.8675, bucket: 'gwangju' },
      // 대구·경북
      'gumi-hyeonggok-atera':           { lat: 36.1125, lng: 128.3342, bucket: 'daegu' },
      // 충남·강원 등 기타 지방
      'cheonan-lakwon':                 { lat: 36.8465, lng: 127.1292, bucket: 'etc' },
      'chuncheon-centreville-unranked': { lat: 37.8638, lng: 127.7238, bucket: 'etc' },
    };

    // 향후 자동 업데이트 공고에 좌표가 없을 때 지역별 기본 좌표 폴백
    const REGION_FALLBACK_COORDS = {
      '서울':       { lat: 37.5665, lng: 126.9780, bucket: 'seoul' },
      '경기':       { lat: 37.3943, lng: 127.1107, bucket: 'metro_non_seoul' },
      '인천':       { lat: 37.4563, lng: 126.7052, bucket: 'incheon' },
      '대전·세종':  { lat: 36.3504, lng: 127.3845, bucket: 'daejeon_sejong' },
      '부산':       { lat: 35.1796, lng: 129.0756, bucket: 'busan' },
      '대구':       { lat: 35.8714, lng: 128.6014, bucket: 'daegu' },
      '광주':       { lat: 35.1595, lng: 126.8526, bucket: 'gwangju' },
      '충남':       { lat: 36.8151, lng: 127.1139, bucket: 'etc' },
      '강원·제주':  { lat: 37.8813, lng: 127.7298, bucket: 'etc' },
    };

    // 지역 포커스 프리셋 (서울 / 서울 제외 수도권 / 각 광역시 따로따로)
    const MAP_FOCUS_PRESETS = [
      { id: 'all',             label: '전국 전체',        center: [36.35, 127.85], zoom: 7 },
      { id: 'seoul',           label: '서울',             center: [37.532, 126.990], zoom: 11 },
      { id: 'metro_non_seoul', label: '서울 제외 수도권',  center: [37.340, 127.020], zoom: 9 },
      { id: 'incheon',         label: '인천광역시',       center: [37.430, 126.680], zoom: 11 },
      { id: 'busan',           label: '부산광역시',       center: [35.175, 129.055], zoom: 11 },
      { id: 'ulsan',           label: '울산광역시',       center: [35.545, 129.240], zoom: 11 },
      { id: 'daejeon_sejong',  label: '대전·세종',        center: [36.420, 127.340], zoom: 10 },
      { id: 'daegu',           label: '대구·경북',        center: [35.980, 128.480], zoom: 10 },
      { id: 'gwangju',         label: '광주광역시',       center: [35.185, 126.860], zoom: 11 },
      { id: 'etc',             label: '충남·강원',        center: [37.350, 127.450], zoom: 8 },
    ];

    if (typeof window !== 'undefined' && window.PASSHOME_LIVE_DATA && window.PASSHOME_LIVE_DATA.coords) {
      Object.assign(ANNOUNCEMENT_COORDS, window.PASSHOME_LIVE_DATA.coords);
    }

    function getAnnouncementCoord(ann) {
      if (ANNOUNCEMENT_COORDS[ann.id]) return ANNOUNCEMENT_COORDS[ann.id];
      const dist = ann.district || '';
      if (dist.includes('울산')) return { lat: 35.5384, lng: 129.3114, bucket: 'ulsan' };
      if (dist.includes('인천')) return REGION_FALLBACK_COORDS['인천'];
      return REGION_FALLBACK_COORDS[ann.region] || { lat: 36.5, lng: 127.8, bucket: 'etc' };
    }

    function matchesMapFocus(ann, focusId) {
      if (focusId === 'all') return true;
      const c = getAnnouncementCoord(ann);
      if (focusId === 'metro_non_seoul') {
        return c.bucket === 'metro_non_seoul' || c.bucket === 'incheon';
      }
      return c.bucket === focusId;
    }

    /**
     * 지도 말풍선 핀 하단에 표시할 깔끔한 대표 가격 문자열 추출 (호갱노노 스타일)
     */
    function getCompactMapPrice(ann) {
      const ph = String(ann.priceHeadline || '');
      const isRental = ann.supplyKind === 'rental';

      if (isRental) {
        const jeonseEok = ph.match(/전세\s*([\d.]+)\s*억/);
        if (jeonseEok) return `전세 ${parseFloat(jeonseEok[1]).toFixed(1)}억~`;
        const depEok = ph.match(/보증금\s*([\d.]+)/);
        if (depEok) return `보 ${parseFloat(depEok[1]).toFixed(1)}억~`;
        const depMan = ph.match(/보\s*([\d,]+)\s*만/);
        if (depMan) return `보 ${depMan[1]}만`;
        return ann.rentalType || '공공임대';
      }

      // 분양/무순위: "N억 M만" 형태 우선
      const eokMan = ph.match(/(\d+)\s*억\s*([\d,]+)\s*만/);
      if (eokMan) {
        const e = parseInt(eokMan[1], 10);
        const m = parseInt(eokMan[2].replace(/,/g, ''), 10) || 0;
        const val = e + m / 10000;
        return `${val.toFixed(1)}억${ph.includes('~') || ph.includes('/') ? '~' : ''}`;
      }
      // "X.XX~Y.YY억" 또는 "X.X억" 형태
      const rangeEok = ph.match(/([\d.]+)\s*~\s*([\d.]+)\s*억/);
      if (rangeEok) {
        return `${parseFloat(rangeEok[1]).toFixed(1)}억~`;
      }
      const singleEok = ph.match(/([\d.]+)\s*억/);
      if (singleEok) {
        return `${parseFloat(singleEok[1]).toFixed(1)}억${ph.includes('/') ? '~' : ''}`;
      }
      return ann.types?.[0]?.price || '가격 확인';
    }

    function loadSavedMapStyle() {
      try {
        const saved = localStorage.getItem(MAP_STYLE_STORAGE_KEY);
        if (saved && ['dark', 'voyager', 'satellite'].includes(saved)) {
          activeMapStyle = saved;
        } else {
          activeMapStyle = 'voyager';
        }
      } catch (err) {
        activeMapStyle = 'voyager';
      }
    }

    function updateMapStyleButtons() {
      ['dark', 'voyager', 'satellite'].forEach(key => {
        const btn = document.getElementById(`btn-map-style-${key}`);
        if (!btn) return;
        const active = activeMapStyle === key;
        btn.className = active
          ? 'map-style-on px-2.5 py-1 rounded-lg border border-emerald-400 text-[11px] font-extrabold text-white transition whitespace-nowrap'
          : 'px-2.5 py-1 rounded-lg border border-transparent text-[11px] font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition whitespace-nowrap';
      });
      const mapEl = document.getElementById('cheongyak-leaflet-map');
      if (mapEl) {
        mapEl.classList.toggle('map-style-dark', activeMapStyle === 'dark');
      }
    }

    function applyTileLayer(styleKey) {
      if (!leafletMap || typeof window.L === 'undefined') return;
      const cfg = getMapTileConfig(styleKey);
      if (leafletTileLayer) {
        leafletMap.removeLayer(leafletTileLayer);
      }
      mapTileErrorCount = 0;
      const group = L.layerGroup();
      cfg.layers.forEach((layerDef, idx) => {
        const tl = L.tileLayer(layerDef.url, layerDef.options);
        if (idx === 0) {
          tl.on('tileerror', () => {
            mapTileErrorCount += 1;
            if (mapTileErrorCount === 6 && activeMapStyle !== 'satellite') {
              showToast('기본 지도 서버 응답이 지연돼 위성 지도로 자동 전환했어요.', 'amber');
              activeMapStyle = 'satellite';
              updateMapStyleButtons();
              applyTileLayer('satellite');
            }
          });
        }
        tl.addTo(group);
      });
      leafletTileLayer = group.addTo(leafletMap);
      const tilePane = leafletMap.getPane && leafletMap.getPane('tilePane');
      if (tilePane) {
        tilePane.style.filter = cfg.tileFilter || '';
      }
      updateMapStyleButtons();
    }

    function setMapTileStyle(styleKey) {
      if (!['dark', 'voyager', 'satellite'].includes(styleKey)) return;
      activeMapStyle = styleKey;
      try {
        localStorage.setItem(MAP_STYLE_STORAGE_KEY, styleKey);
      } catch (err) {
        console.warn('지도 스타일 저장 실패:', err);
      }
      applyTileLayer(styleKey);
    }

    function scheduleMapInvalidate() {
      if (!leafletMap) return;
      requestAnimationFrame(() => {
        if (leafletMap) leafletMap.invalidateSize(true);
      });
      setTimeout(() => {
        if (leafletMap) leafletMap.invalidateSize(true);
      }, 180);
    }

    function retryMapInit() {
      if (leafletMap) {
        applyTileLayer(activeMapStyle);
        scheduleMapInvalidate();
      } else {
        renderMapView(getFilteredAnnouncements(), true);
      }
    }

    function set1PViewMode(mode) {
      current1PView = mode === 'map' ? 'map' : 'calendar';
      const calWrap = document.getElementById('calendar-view-container');
      const mapWrap = document.getElementById('map-view-container');
      const monthNav = document.getElementById('calendar-month-nav');
      const legendBar = document.getElementById('calendar-legend-bar');
      const btnCal = document.getElementById('btn-1p-view-calendar');
      const btnMap = document.getElementById('btn-1p-view-map');

      const onCls = 'px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-extrabold transition whitespace-nowrap bg-white text-blue-700 shadow-xs';
      const offCls = 'px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap text-slate-600 hover:text-slate-900';

      if (current1PView === 'map') {
        if (calWrap) calWrap.classList.add('hidden');
        if (mapWrap) mapWrap.classList.remove('hidden');
        if (monthNav) monthNav.classList.add('hidden');
        if (legendBar) legendBar.classList.add('hidden');
        if (btnCal) btnCal.className = offCls;
        if (btnMap) btnMap.className = onCls;
        renderMapView(getFilteredAnnouncements(), !leafletMap);
        scheduleMapInvalidate();
      } else {
        if (mapWrap) mapWrap.classList.add('hidden');
        if (calWrap) calWrap.classList.remove('hidden');
        if (monthNav) monthNav.classList.remove('hidden');
        if (legendBar) legendBar.classList.remove('hidden');
        if (btnCal) btnCal.className = onCls;
        if (btnMap) btnMap.className = offCls;
        clearLocationOverlay();
      }
    }

    function setMapRegionFocus(focusId) {
      activeMapFocus = focusId;
      renderMapView(getFilteredAnnouncements(), true);
    }

    function initLeafletMapIfNeeded() {
      const mapEl = document.getElementById('cheongyak-leaflet-map');
      const fallbackEl = document.getElementById('map-offline-fallback');
      if (!mapEl) return false;
      if (typeof window.L === 'undefined') {
        if (fallbackEl) fallbackEl.classList.remove('hidden');
        return false;
      }
      if (fallbackEl) fallbackEl.classList.add('hidden');

      if (!leafletMap) {
        loadSavedMapStyle();
        leafletMap = L.map(mapEl, {
          center: [36.35, 127.85],
          zoom: 7,
          zoomControl: false,
          scrollWheelZoom: true,
          preferCanvas: true
        });
        L.control.zoom({ position: 'topleft' }).addTo(leafletMap);
        applyTileLayer(activeMapStyle);
        leafletInfraLayer = L.layerGroup().addTo(leafletMap);
        leafletMarkerLayer = L.layerGroup().addTo(leafletMap);

        // 숨김 → 표시 전환, 2P/3P 왕복, 창 크기 변경 시 자동으로 타일 크기 재계산 (깨짐 완전 방지)
        if (window.ResizeObserver && !mapResizeObserver) {
          mapResizeObserver = new ResizeObserver(() => {
            if (leafletMap && mapEl.offsetWidth > 0 && mapEl.offsetHeight > 0) {
              leafletMap.invalidateSize(false);
            }
          });
          mapResizeObserver.observe(mapEl);
        }
      }
      return true;
    }

    function closeMapSelectedHud() {
      const hud = document.getElementById('map-selected-hud');
      if (hud) hud.classList.add('hidden');
      if (leafletInfraLayer) leafletInfraLayer.clearLayers();
    }

    function renderMapSelectedHud(ann) {
      const hud = document.getElementById('map-selected-hud');
      if (!hud) return;
      if (!ann) {
        hud.classList.add('hidden');
        hud.innerHTML = '';
        return;
      }

      const isRental = ann.supplyKind === 'rental';
      const isPrivRental = isRental && Boolean(ann.isPrivateRental || (ann.rentalType && ann.rentalType.includes('민간임대')));
      const isUnranked = !isRental && ann.supplyCategory.includes('무순위');
      const isNonApt = !isRental && Boolean(ann.isNonApt || ann.supplyCategory.includes('오피스텔') || ann.supplyCategory.includes('도시형'));
      const cr = getCashReadinessForAnnouncement(ann);
      const typeLabel = isRental ? (ann.rentalType || '공공임대') : isUnranked ? '무순위' : isNonApt ? ann.supplyCategory.split('·')[0].trim() : '분양';
      const typeCls = isPrivRental
        ? 'bg-teal-500/20 text-teal-300 border-teal-400/35'
        : isRental
          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/35'
          : isUnranked
            ? 'bg-rose-500/20 text-rose-300 border-rose-400/35'
            : isNonApt
              ? 'bg-violet-500/20 text-violet-300 border-violet-400/35'
              : 'bg-blue-500/20 text-blue-300 border-blue-400/35';
      const cashCls = cr.level === 'good'
        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35'
        : cr.level === 'tight'
          ? 'bg-amber-500/20 text-amber-300 border-amber-400/35'
          : 'bg-rose-500/20 text-rose-300 border-rose-400/35';

      const searchQuery = encodeURIComponent(ann.name.replace(/\([^)]*\)/g, '').trim());
      const naverUrl = `https://map.naver.com/p/search/${searchQuery}`;
      const kakaoUrl = `https://map.kakao.com/?q=${searchQuery}`;

      hud.classList.remove('hidden');
      hud.innerHTML = `
        <div class="rounded-2xl bg-slate-900/95 backdrop-blur-md border border-emerald-400/45 shadow-2xl p-3 space-y-2 text-left">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0 space-y-1">
              <div class="flex flex-wrap items-center gap-1">
                <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded border ${typeCls}">${typeLabel}</span>
                <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded border ${cashCls}">${cr.badgeText}</span>
                ${buildCoordPrecisionBadge(getAnnouncementCoord(ann))}
              </div>
              <div class="text-xs sm:text-sm font-black text-white truncate">${escapeHtml(ann.name)}</div>
              <div class="text-[11px] text-slate-300 truncate">${escapeHtml(ann.district)}</div>
              <div class="text-[11px] font-extrabold text-emerald-300 tabular-nums truncate">${escapeHtml(ann.priceHeadline)}</div>
              ${(!isRental && activeLocationAnalysis && activeLocationAnalysis.annId === ann.id) ? buildLocationHudSummaryLine(activeLocationAnalysis.info) : ''}
            </div>
            <button
              type="button"
              onclick="closeMapSelectedHud()"
              class="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition shrink-0"
              title="닫기"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
          <div class="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-800">
            <a href="${naverUrl}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[10.5px] font-extrabold text-emerald-300 transition whitespace-nowrap">
              네이버지도 ↗
            </a>
            <a href="${kakaoUrl}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[10.5px] font-extrabold text-amber-300 transition whitespace-nowrap">
              카카오맵 ↗
            </a>
            ${(!isRental && activeLocationAnalysis && activeLocationAnalysis.annId === ann.id)
              ? `<button
                  type="button"
                  onclick="scrollToLocationAnalysisPanel()"
                  class="px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[10.5px] font-extrabold transition whitespace-nowrap"
                >
                  📊 입지분석
                </button>`
              : ''
            }
            <button
              type="button"
              onclick="openMobileSheet()"
              class="lg:hidden ml-auto px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10.5px] font-extrabold transition whitespace-nowrap"
            >
              상세·자격 보기 →
            </button>
            ${!isRental
              ? `<button
                  type="button"
                  onclick="openPage3ForAnnouncement('${ann.id}')"
                  class="hidden lg:inline-flex ml-auto px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10.5px] font-extrabold transition whitespace-nowrap"
                >
                  3P 자금 계산 →
                </button>`
              : `<button
                  type="button"
                  onclick="openPage2RentalForAnnouncement('${ann.id}')"
                  class="hidden lg:inline-flex ml-auto px-2.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-[10.5px] font-extrabold transition whitespace-nowrap"
                >
                  2P 임대 판독 →
                </button>`
            }
          </div>
        </div>
      `;
    }

    function selectAnnouncementFromMap(annId, openSheetOnMobile = false) {
      const ann = findAnyAnnouncement(annId);
      if (!ann) return;
      const targetSch =
        ann.schedules.find(s => s.phase === 'rank1') ||
        ann.schedules.find(s => s.phase === 'unranked') ||
        ann.schedules.find(s => s.phase === 'rental') ||
        ann.schedules.find(s => s.phase === 'special') ||
        ann.schedules[0];

      state.selectedAnnouncementId = ann.id;
      if (targetSch) {
        state.selectedDate = targetSch.date;
        state.selectedEventPhase = targetSch.phase;
      }

      const coord = getAnnouncementCoord(ann);
      const isSaleApt = ann.supplyKind !== 'rental';

      // 분양 아파트 클릭 시 입지가치 분석 호출 (PassHomeLocation.analyze)
      if (isSaleApt && typeof window.PassHomeLocation !== 'undefined' && typeof window.INFRA_DATA !== 'undefined') {
        try {
          const apt = buildLocationAptPayload(ann, coord);
          const info = PassHomeLocation.analyze(apt);
          activeLocationAnalysis = { annId: ann.id, info };
          activeMapPanelTab = 'location';
        } catch (err) {
          console.warn('입지가치 분석 실패:', err);
          activeLocationAnalysis = null;
        }
      } else {
        activeLocationAnalysis = null;
      }

      // 선택 핀 위치로 부드럽게 이동 (분양은 반경 500m/1km/3km 시인성을 위해 줌 13)
      if (leafletMap) {
        const curZoom = leafletMap.getZoom();
        leafletMap.flyTo([coord.lat, coord.lng], Math.max(curZoom, isSaleApt ? 13 : 11), { duration: 0.45 });
      }

      renderSidePanels(getFilteredAnnouncements(), getFilteredEvents());
      renderMapView(getFilteredAnnouncements(), false);
      renderMapSelectedHud(ann);
      injectLocationPanelIntoSidebars();

      if (openSheetOnMobile && window.innerWidth < 1024) {
        openMobileSheet();
      }
    }

    function renderMapView(filteredAnns, shouldFly = false) {
      // 캘린더와 동일하게 일정 단계(다중 선택) & '발표단계도 함께보기' 필터를 지도에 적용
      const phaseSyncedAnns = typeof getMapVisibleAnnouncements === 'function'
        ? getMapVisibleAnnouncements(filteredAnns)
        : filteredAnns;

      // 1) 지역별 포커스 버튼 렌더링 (서울 / 서울 제외 수도권 / 각 광역시 따로따로)
      const focusBar = document.getElementById('map-region-focus-bar');
      if (focusBar) {
        focusBar.innerHTML = MAP_FOCUS_PRESETS.map(p => {
          const cnt = phaseSyncedAnns.filter(a => matchesMapFocus(a, p.id)).length;
          const active = activeMapFocus === p.id;
          return `
            <button
              type="button"
              onclick="setMapRegionFocus('${p.id}')"
              class="px-2.5 py-1.5 rounded-xl border text-[11px] font-bold transition whitespace-nowrap inline-flex items-center gap-1 shrink-0 ${
                active
                  ? 'filter-chip-active shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }"
            >
              <span>${p.label}</span>
              <span class="text-[10px] px-1 rounded-full tabular-nums ${active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}">${cnt}</span>
            </button>
          `;
        }).join('');
      }

      const mapAnns = phaseSyncedAnns.filter(a => matchesMapFocus(a, activeMapFocus));

      // 2) Leaflet 지도 프롭테크 말풍선 마커 업데이트
      if (current1PView === 'map' && initLeafletMapIfNeeded()) {
        leafletMarkerLayer.clearLayers();
        updateMapStyleButtons();

        const coordsList = [];
        mapAnns.forEach(ann => {
          const coord = getAnnouncementCoord(ann);
          const isRental = ann.supplyKind === 'rental';
          const isPrivRental = isRental && Boolean(ann.isPrivateRental || (ann.rentalType && ann.rentalType.includes('민간임대')));
          const isUnranked = !isRental && ann.supplyCategory.includes('무순위');
          const isNonApt = !isRental && Boolean(ann.isNonApt || ann.supplyCategory.includes('오피스텔') || ann.supplyCategory.includes('도시형'));
          const isSelected = state.selectedAnnouncementId === ann.id;
          const cr = getCashReadinessForAnnouncement(ann);
          const compactPrice = getCompactMapPrice(ann);

          const headBg = isPrivRental
            ? 'linear-gradient(90deg, #0D9488 0%, #0F766E 100%)'
            : isRental
              ? 'linear-gradient(90deg, #0891B2 0%, #0E7490 100%)'
              : isUnranked
                ? 'linear-gradient(90deg, #E11D48 0%, #BE123C 100%)'
                : isNonApt
                  ? 'linear-gradient(90deg, #7C3AED 0%, #6D28D9 100%)'
                  : 'linear-gradient(90deg, #2563EB 0%, #4F46E5 100%)';

          const cashDot = cr.level === 'good'
            ? '<span title="입주 여유" style="width:7px;height:7px;border-radius:9999px;background:#34D399;display:inline-block;flex-shrink:0;box-shadow:0 0 6px #34D399;"></span>'
            : cr.level === 'tight'
              ? '<span title="계약금 OK" style="width:7px;height:7px;border-radius:9999px;background:#FBBF24;display:inline-block;flex-shrink:0;"></span>'
              : '<span title="현금 부족" style="width:7px;height:7px;border-radius:9999px;background:#FB7185;display:inline-block;flex-shrink:0;"></span>';

          const icon = L.divIcon({
            className: 'custom-cheongyak-pin',
            html: `
              <div class="ph-map-pin-anchor ${isSelected ? 'is-selected' : ''}">
                <div class="ph-map-pin-card">
                  <div class="ph-map-pin-head" style="background:${headBg};">
                    <span>${escapeHtml(ann.shortName)}</span>
                  </div>
                  <div class="ph-map-pin-body">
                    <span>${escapeHtml(compactPrice)}</span>
                    ${cashDot}
                  </div>
                </div>
                <div class="ph-map-pin-tail"></div>
              </div>
            `,
            iconSize: [0, 0],
            iconAnchor: [0, 0]
          });

          const marker = L.marker([coord.lat, coord.lng], {
            icon,
            zIndexOffset: isSelected ? 1000 : 100
          }).addTo(leafletMarkerLayer);

          marker.on('mouseover', () => {
            if (!isSelected) marker.setZIndexOffset(800);
          });
          marker.on('mouseout', () => {
            if (!isSelected) marker.setZIndexOffset(100);
          });
          marker.on('click', () => selectAnnouncementFromMap(ann.id, false));
          coordsList.push([coord.lat, coord.lng]);
        });

        const preset = MAP_FOCUS_PRESETS.find(p => p.id === activeMapFocus) || MAP_FOCUS_PRESETS[0];
        if (shouldFly) {
          if (activeMapFocus !== 'all' && coordsList.length >= 2) {
            leafletMap.fitBounds(coordsList, { padding: [52, 52], maxZoom: 12 });
          } else if (activeMapFocus !== 'all' && coordsList.length === 1) {
            leafletMap.flyTo(coordsList[0], 12, { duration: 0.45 });
          } else {
            leafletMap.flyTo(preset.center, preset.zoom, { duration: 0.45 });
          }
        }

        // 선택된 공고가 현재 권역 안에 있으면 HUD 및 입지가치 반경·마커 유지, 아니면 정리
        const selInView = mapAnns.find(a => a.id === state.selectedAnnouncementId);
        renderMapSelectedHud(selInView || null);
        if (selInView && selInView.supplyKind !== 'rental' && activeLocationAnalysis && activeLocationAnalysis.annId === selInView.id) {
          renderLocationOverlayOnMap(getAnnouncementCoord(selInView), activeLocationAnalysis.info);
        } else if (leafletInfraLayer) {
          leafletInfraLayer.clearLayers();
          if (!selInView) activeLocationAnalysis = null;
        }
      }

      // 3) 지도 하단: 선택 권역 공고 빠른 카드 리스트
      const listEl = document.getElementById('map-region-list');
      if (listEl) {
        const presetLabel = (MAP_FOCUS_PRESETS.find(p => p.id === activeMapFocus) || MAP_FOCUS_PRESETS[0]).label;
        if (mapAnns.length === 0) {
          listEl.innerHTML = `<div class="rounded-xl bg-slate-50 border border-dashed border-slate-200 p-4 text-center text-xs text-slate-500"><strong>${presetLabel}</strong>에 현재 필터 조건에 맞는 공고가 없어요.</div>`;
        } else {
          listEl.innerHTML = `
            <div class="flex items-center justify-between text-[11px] mb-2">
              <span class="font-extrabold text-slate-700">${presetLabel} 공고 위치 목록 (${mapAnns.length}곳)</span>
              <span class="text-slate-400">카드를 누르면 위치 이동 및 상세 요약이 열려요</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${mapAnns.map(ann => {
                const isRental = ann.supplyKind === 'rental';
                const isPrivRental = isRental && Boolean(ann.isPrivateRental || (ann.rentalType && ann.rentalType.includes('민간임대')));
                const isUnranked = !isRental && ann.supplyCategory.includes('무순위');
                const isNonApt = !isRental && Boolean(ann.isNonApt || ann.supplyCategory.includes('오피스텔') || ann.supplyCategory.includes('도시형'));
                const isSel = state.selectedAnnouncementId === ann.id;
                const cr = getCashReadinessForAnnouncement(ann);
                const typePill = isPrivRental
                  ? 'bg-teal-100 text-teal-800'
                  : isRental
                    ? 'bg-cyan-100 text-cyan-800'
                    : isUnranked
                      ? 'bg-rose-100 text-rose-700'
                      : isNonApt
                        ? 'bg-violet-100 text-violet-700'
                        : 'bg-blue-100 text-blue-700';
                const typeTxt = isRental ? (ann.rentalType || '임대') : isUnranked ? '무순위' : isNonApt ? ann.supplyCategory.split('·')[0].trim() : '분양';
                const cashPill = cr.level === 'good'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : cr.level === 'tight'
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200';
                return `
                  <button
                    type="button"
                    onclick="selectAnnouncementFromMap('${ann.id}', true)"
                    class="text-left rounded-xl border p-2.5 transition flex flex-col gap-1 ${isSel ? 'border-emerald-400 bg-emerald-50/60 ring-1 ring-emerald-300' : 'border-slate-200 bg-white hover:border-blue-300'}"
                  >
                    <div class="flex items-center justify-between gap-1.5">
                      <div class="flex items-center gap-1 min-w-0">
                        <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded shrink-0 ${typePill}">${typeTxt}</span>
                        <span class="text-xs font-extrabold text-slate-900 truncate">${ann.shortName}</span>
                      </div>
                      <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded border shrink-0 ${cashPill}">${cr.badgeText}</span>
                    </div>
                    <div class="text-[11px] text-slate-500 truncate">${ann.district}</div>
                    <div class="text-[11px] font-bold text-slate-700 truncate tabular-nums">${ann.priceHeadline}</div>
                  </button>
                `;
              }).join('')}
            </div>
          `;
        }
      }
    }

    /**
     * =====================================================================
     * [1P 위치 지도 입지가치 분석 오버레이 · 반경 아이콘 · 상세 패널 연동]
     * - PassHomeLocation.analyze(apt) / PassHomeLocation.renderPanelHTML(info) 연결
     * - 500m 빨간 계열(유의구역) · 1km 파란 계열(인프라/학교/지하철 등) · 3km 보라 계열(교통호재) · 비교아파트 3곳
     * =====================================================================
     */
    function parsePriceToManwonFallback(priceStr) {
      if (typeof parseMaxPriceManwon === 'function') {
        const v = parseMaxPriceManwon(priceStr);
        if (v > 0) return v;
      }
      if (!priceStr) return null;
      const cleaned = String(priceStr).replace(/,/g, '');
      const parts = cleaned.split('~');
      const target = parts[parts.length - 1].trim();
      const eokMatch = target.match(/([\d.]+)\s*억/);
      if (eokMatch) return Math.round(parseFloat(eokMatch[1]) * 10000);
      const manMatch = target.match(/([\d.]+)\s*만/);
      if (manMatch) return Math.round(parseFloat(manMatch[1]));
      return null;
    }

    function buildLocationAptPayload(ann, coord) {
      const distRaw = String(ann.district || '').trim();
      const tokens = distRaw.replace(/[(),]/g, ' ').split(/\s+/).filter(Boolean);
      const sidoMap = {
        '서울': '서울', '서울특별시': '서울',
        '경기': '경기', '경기도': '경기',
        '인천': '인천', '인천광역시': '인천',
        '부산': '부산', '부산광역시': '부산',
        '대구': '대구', '대구광역시': '대구',
        '대전': '대전', '대전광역시': '대전',
        '광주': '광주', '광주광역시': '광주',
        '울산': '울산', '울산광역시': '울산',
        '세종': '세종', '세종특별자치시': '세종',
        '충남': '충남', '충청남도': '충남',
        '충북': '충북', '충청북도': '충북',
        '경남': '경남', '경상남도': '경남',
        '경북': '경북', '경상북도': '경북',
        '강원': '강원', '강원특별자치도': '강원',
        '전북': '전북', '전북특별자치도': '전북',
        '전남': '전남', '전라남도': '전남',
        '제주': '제주', '제주특별자치도': '제주',
      };

      const sido = sidoMap[tokens[0]] || String(ann.region || '').split('·')[0] || '';
      let sigungu = '';
      if (sido === '세종') {
        sigungu = '세종시';
      } else if (tokens[1]) {
        if (/시$/.test(tokens[1]) && tokens[2] && /구$/.test(tokens[2])) {
          sigungu = `${tokens[1]} ${tokens[2]}`;
        } else if (/[시군구]$/.test(tokens[1])) {
          sigungu = tokens[1];
        }
      }
      const dong = tokens.find((t, idx) => idx >= 1 && /[동읍면]$/.test(t)) || '';

      // 전용 84㎡ 우선 분양가(만원) 추출 (없으면 대표 타입 사용)
      const types = Array.isArray(ann.types) ? ann.types : [];
      const type84 =
        types.find(t => /84/.test(String(t.area || ''))) ||
        types.find(t => {
          const n = parseInt(t.area, 10);
          return n >= 80 && n <= 89;
        }) ||
        types[0] ||
        null;
      const salePrice84 = type84 ? parsePriceToManwonFallback(type84.price) : parsePriceToManwonFallback(ann.priceHeadline);

      return {
        id: ann.id,
        name: ann.name,
        sido,
        sigungu,
        dong,
        addr: distRaw,
        lat: coord.lat,
        lng: coord.lng,
        sale_price_84: salePrice84,
      };
    }

    function clearLocationOverlay() {
      if (leafletInfraLayer) leafletInfraLayer.clearLayers();
      activeLocationAnalysis = null;
      document.querySelectorAll('.ph-location-tabbar, .ph-location-analysis-slot').forEach(el => el.remove());
      ['desktop-panel-body', 'mobile-sheet-body'].forEach(id => {
        const body = document.getElementById(id);
        if (!body) return;
        Array.from(body.children).forEach(ch => ch.classList.remove('ph-loc-tab-hidden', 'hidden'));
      });
    }

    function createInfraMarkerIcon(emoji, label, tone, hasWarningDot = false) {
      const palettes = {
        red:     { bg: 'rgba(220, 38, 38, 0.94)',  border: '#FCA5A5', shadow: 'rgba(220, 38, 38, 0.42)' },
        blue:    { bg: 'rgba(37, 99, 235, 0.94)',  border: '#93C5FD', shadow: 'rgba(37, 99, 235, 0.40)' },
        purple:  { bg: 'rgba(124, 58, 237, 0.94)', border: '#C4B5FD', shadow: 'rgba(124, 58, 237, 0.42)' },
        emerald: { bg: 'rgba(4, 120, 87, 0.95)',   border: '#34D399', shadow: 'rgba(16, 185, 129, 0.42)' },
      };
      const p = palettes[tone] || palettes.blue;
      const shortLabel = label.length > 9 ? `${label.slice(0, 8)}…` : label;
      const warnDotHtml = hasWarningDot
        ? '<span style="width:6px;height:6px;border-radius:9999px;background:#FB7185;border:1px solid #FFF;display:inline-block;margin-left:1px;"></span>'
        : '';

      return L.divIcon({
        className: 'custom-cheongyak-pin',
        html: `
          <div style="transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:3px;padding:3px 7px;border-radius:9999px;background:${p.bg};border:1.5px solid ${p.border};box-shadow:0 4px 12px ${p.shadow};color:#FFFFFF;font-size:10px;font-weight:800;white-space:nowrap;line-height:1.2;backdrop-filter:blur(4px);">
            <span style="font-size:11px;line-height:1;">${emoji}</span>
            <span>${escapeHtml(shortLabel)}</span>
            ${warnDotHtml}
          </div>
        `,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });
    }

    function buildInfraPopupHtml(badge, badgeColor, title, lines) {
      return `
        <div style="min-width:170px;max-width:240px;font-family:Pretendard,sans-serif;line-height:1.4;color:#0F172A;">
          <div style="display:inline-block;font-size:10px;font-weight:800;padding:1px 6px;border-radius:9999px;background:${badgeColor};color:#FFFFFF;margin-bottom:4px;">${escapeHtml(badge)}</div>
          <div style="font-size:12.5px;font-weight:900;color:#0F172A;margin-bottom:3px;">${escapeHtml(title)}</div>
          ${lines.map(l => `<div style="font-size:11px;color:#334155;">${escapeHtml(l)}</div>`).join('')}
        </div>
      `;
    }

    function addInfraPoint(lat, lng, emoji, label, tone, popupHtml, zOffset = 300, hasWarningDot = false) {
      if (!leafletInfraLayer) return;
      const numLat = Number(lat);
      const numLng = Number(lng);
      if (!Number.isFinite(numLat) || !Number.isFinite(numLng)) return;
      const m = L.marker([numLat, numLng], {
        icon: createInfraMarkerIcon(emoji, label, tone, hasWarningDot),
        zIndexOffset: zOffset,
      }).addTo(leafletInfraLayer);
      if (popupHtml) {
        m.bindPopup(popupHtml, { maxWidth: 260, closeButton: true });
      }
    }

    function renderLocationOverlayOnMap(coord, info) {
      if (!leafletMap || !leafletInfraLayer || !coord || !info) return;
      leafletInfraLayer.clearLayers();

      const center = [coord.lat, coord.lng];
      const circles = info.mapCircles || {
        caution500m: { radiusM: 500, color: '#ef4444' },
        infra1km: { radiusM: 1000, color: '#3b82f6' },
        transit3km: { radiusM: 3000, color: '#8b5cf6' },
      };

      // 1) 반경 3km (보라 · 교통호재) / 1km (파랑 · 생활인프라) / 500m (빨강 · 유의구역) 원 표시
      L.circle(center, {
        radius: circles.transit3km?.radiusM || 3000,
        color: '#8b5cf6',
        weight: 1.5,
        dashArray: '3 6',
        fillColor: '#8b5cf6',
        fillOpacity: 0.025,
        interactive: false,
      }).addTo(leafletInfraLayer);

      L.circle(center, {
        radius: circles.infra1km?.radiusM || 1000,
        color: '#3b82f6',
        weight: 1.7,
        fillColor: '#3b82f6',
        fillOpacity: 0.04,
        interactive: false,
      }).addTo(leafletInfraLayer);

      L.circle(center, {
        radius: circles.caution500m?.radiusM || 500,
        color: '#ef4444',
        weight: 1.7,
        dashArray: '6 5',
        fillColor: '#ef4444',
        fillOpacity: 0.06,
        interactive: false,
      }).addTo(leafletInfraLayer);

      // 2) 반경 500m — 빨간 계열 아이콘 (유의시설 밀집 구역)
      const cautionZones = (info.radius500m && info.radius500m.cautionZones) || [];
      cautionZones.forEach(z => {
        addInfraPoint(
          z.lat, z.lng, '⚠️', z.name || '유의구역', 'red',
          buildInfraPopupHtml('500m 유의시설 밀집', '#DC2626', z.name || '유의구역', [
            `${z.count ? `${z.count}개소 밀집 · ` : ''}도보 ${z.walk_min ?? '-'}분 (${z.walk_m ?? z.straight_m ?? '-'}m)`,
          ]),
          420
        );
      });

      // 3) 반경 1km — 파란 계열 아이콘 (지하철·학교·학원가·마트·백화점·병원·공원·단독유의시설)
      const r1 = info.radius1km || {};

      (r1.subways || []).forEach(s => {
        addInfraPoint(
          s.lat, s.lng, '🚇', s.name, 'blue',
          buildInfraPopupHtml(`1km 지하철 · ${s.badge || '도보권'}`, '#2563EB', s.name, [
            `노선: ${s.linesText || (s.lines || []).join('·') || '지하철'}`,
            `도보 ${s.walk_min ?? '-'}분 (${s.walk_m ?? s.straight_m ?? '-'}m)`,
          ]),
          390
        );
      });

      (r1.elementary || []).forEach(e => {
        addInfraPoint(
          e.lat, e.lng, '🏫', e.name, 'blue',
          buildInfraPopupHtml('1km 초등학교', '#2563EB', e.name, [
            `도보 ${e.walk_min ?? '-'}분 (${e.walk_m ?? e.straight_m ?? '-'}m)`,
          ]),
          370
        );
      });

      (r1.middle || []).forEach(m => {
        addInfraPoint(
          m.lat, m.lng, '🎓', m.name, 'blue',
          buildInfraPopupHtml('1km 중학교', '#2563EB', m.name, [
            `도보 ${m.walk_min ?? '-'}분 (${m.walk_m ?? m.straight_m ?? '-'}m)`,
            `학업성취도: ${m.achievementLabel || '-'}`,
            m.specialLabel || '',
          ].filter(Boolean)),
          370
        );
      });

      const allAcademies = [...((r1.academies && r1.academies.large) || []), ...((r1.academies && r1.academies.small) || [])];
      allAcademies.forEach(a => {
        addInfraPoint(
          a.lat, a.lng, '📚', a.name, 'blue',
          buildInfraPopupHtml(`1km ${a.tier || ''} 학원가`, '#2563EB', a.name, [
            `학원 수: ${a.count ?? '-'}개`,
            `도보 ${a.walk_min ?? '-'}분 (${a.walk_m ?? a.straight_m ?? '-'}m)`,
          ]),
          380
        );
      });

      (r1.departmentStores || []).forEach(d => {
        addInfraPoint(
          d.lat, d.lng, '🏬', d.name, 'blue',
          buildInfraPopupHtml('1km 백화점', '#2563EB', d.name, [
            `도보 ${d.walk_min ?? '-'}분 (${d.walk_m ?? d.straight_m ?? '-'}m)`,
          ]),
          360
        );
      });

      (r1.marts || []).forEach(m => {
        addInfraPoint(
          m.lat, m.lng, '🛒', m.name, 'blue',
          buildInfraPopupHtml('1km 대형마트', '#2563EB', m.name, [
            `도보 ${m.walk_min ?? '-'}분 (${m.walk_m ?? m.straight_m ?? '-'}m)`,
          ]),
          360
        );
      });

      (r1.hospitals || []).forEach(h => {
        addInfraPoint(
          h.lat, h.lng, '🏥', h.name, 'blue',
          buildInfraPopupHtml(`1km 병원${h.grade ? ` · ${h.grade}` : ''}`, '#2563EB', h.name, [
            `도보 ${h.walk_min ?? '-'}분 (${h.walk_m ?? h.straight_m ?? '-'}m)`,
          ]),
          360
        );
      });

      (r1.largeParks || []).forEach(pk => {
        addInfraPoint(
          pk.lat, pk.lng, '🌳', pk.name, 'blue',
          buildInfraPopupHtml('1km 대규모 공원', '#2563EB', pk.name, [
            `도보 ${pk.walk_min ?? '-'}분 (${pk.walk_m ?? pk.straight_m ?? '-'}m)`,
          ]),
          350
        );
      });

      (r1.cautionSingle || []).forEach(cs => {
        addInfraPoint(
          cs.lat, cs.lng, '🚧', cs.name, 'blue',
          buildInfraPopupHtml(`1km 단독 유의시설 · ${cs.category || '유의'}`, '#1D4ED8', cs.name, [
            `도보 ${cs.walk_min ?? '-'}분 (${cs.walk_m ?? cs.straight_m ?? '-'}m)`,
          ]),
          395,
          true
        );
      });

      // 4) 반경 3km — 보라 계열 아이콘 (착공 확정 교통호재)
      const transits = (info.radius3km && info.radius3km.transitProjects) || [];
      transits.forEach(t => {
        const label = `${t.line || ''} ${t.station || ''}`.trim() || '교통호재';
        addInfraPoint(
          t.lat, t.lng, '🚄', t.station || label, 'purple',
          buildInfraPopupHtml(`3km 교통호재 · ${t.status || '확정'}`, '#7C3AED', label, [
            `직선거리 ${t.straight_km ?? '-'}km`,
            t.target_open ? `목표: ${t.target_open}` : '',
            t.note || '',
          ].filter(Boolean)),
          340
        );
      });

      // 5) 근접 비교 아파트 3곳 — 에메랄드 계열 아이콘
      (info.nearbyApts || []).forEach(na => {
        const label = na.latestSaleText && na.latestSaleText !== '거래없음'
          ? `${na.name.slice(0, 6)} ${na.latestSaleText}`
          : na.name;
        addInfraPoint(
          na.lat, na.lng, '🏢', label, 'emerald',
          buildInfraPopupHtml('근접 비교 아파트', '#047857', na.name, [
            `${na.build_year ? `${na.build_year}년식 · ` : ''}도보 ${na.walk_min ?? '-'}분`,
            `매매 ${na.latestSaleText} (${na.saleTrendText}) / 전세 ${na.latestJeonseText} (${na.jeonseRatioText})`,
            `분양가 비교: ${na.vsSaleText}`,
          ]),
          410
        );
      });
    }

    function countLocationFacilities(info) {
      const r1 = info.radius1km || {};
      const c500 = ((info.radius500m && info.radius500m.cautionZones) || []).length;
      const c1k =
        (r1.subways || []).length +
        (r1.elementary || []).length +
        (r1.middle || []).length +
        ((r1.academies && r1.academies.large) || []).length +
        ((r1.academies && r1.academies.small) || []).length +
        (r1.marts || []).length +
        (r1.departmentStores || []).length +
        (r1.hospitals || []).length +
        (r1.largeParks || []).length +
        (r1.cautionSingle || []).length;
      const c3k = ((info.radius3km && info.radius3km.transitProjects) || []).length;
      const apts = (info.nearbyApts || []).length;
      return { c500, c1k, c3k, apts };
    }

    function buildLocationHudSummaryLine(info) {
      const cnt = countLocationFacilities(info);
      return `
        <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 pt-0.5 text-[10px] font-bold tabular-nums">
          <span style="color:#FCA5A5;">● 500m 유의 ${cnt.c500}</span>
          <span style="color:#93C5FD;">● 1km 인프라 ${cnt.c1k}</span>
          <span style="color:#C4B5FD;">● 3km 호재 ${cnt.c3k}</span>
          <span style="color:#6EE7B7;">● 비교단지 ${cnt.apts}</span>
        </div>
      `;
    }

    function buildCoordPrecisionBadge(coord) {
      const src = coord && coord.source;
      if (!src) return '';
      if (src === 'manual' || src === 'kakao_addr') {
        return '<span class="text-[9.5px] font-bold px-1.5 py-0.5 rounded border border-emerald-400/35 bg-emerald-500/15 text-emerald-300" title="실제 주소 기반 정밀 좌표">정밀위치</span>';
      }
      if (src === 'kakao_kw') {
        return '<span class="text-[9.5px] font-bold px-1.5 py-0.5 rounded border border-blue-400/35 bg-blue-500/15 text-blue-300" title="카카오 장소 키워드 좌표">단지위치</span>';
      }
      if (src === 'kakao_dong') {
        return '<span class="text-[9.5px] font-bold px-1.5 py-0.5 rounded border border-amber-400/35 bg-amber-500/15 text-amber-300" title="신설 택지 등으로 행정동 중심 표시">동중심</span>';
      }
      if (src === 'fallback_district' || src === 'fallback_region') {
        return '<span class="text-[9.5px] font-bold px-1.5 py-0.5 rounded border border-rose-400/35 bg-rose-500/15 text-rose-300" title="API 폴백 기준 위치(시군구 중심)">참고위치</span>';
      }
      return '';
    }

    function setMapPanelTab(tabName) {
      activeMapPanelTab = tabName === 'summary' ? 'summary' : 'location';
      applyMapPanelTabVisibility();
    }

    function applyMapPanelTabVisibility() {
      ['desktop-panel-body', 'mobile-sheet-body'].forEach(containerId => {
        const body = document.getElementById(containerId);
        if (!body) return;
        const tabBar = body.querySelector('.ph-location-tabbar');
        const locSlot = body.querySelector('.ph-location-analysis-slot');
        if (!tabBar || !locSlot) return;

        const isLoc = activeMapPanelTab === 'location';
        locSlot.classList.toggle('hidden', !isLoc);

        Array.from(body.children).forEach((ch, idx) => {
          if (idx === 0 || ch === tabBar || ch === locSlot) return;
          if (isLoc) {
            ch.classList.add('hidden', 'ph-loc-tab-hidden');
          } else {
            ch.classList.remove('hidden', 'ph-loc-tab-hidden');
          }
        });

        const btnLoc = tabBar.querySelector('[data-ph-tab="location"]');
        const btnSum = tabBar.querySelector('[data-ph-tab="summary"]');
        const onCls = 'flex-1 py-2 px-2.5 rounded-lg text-xs font-extrabold transition bg-emerald-600 text-white shadow-xs';
        const offCls = 'flex-1 py-2 px-2.5 rounded-lg text-xs font-bold transition text-slate-400 hover:text-white';
        if (btnLoc) btnLoc.className = isLoc ? onCls : offCls;
        if (btnSum) btnSum.className = !isLoc ? onCls : offCls;
      });
    }

    function injectLocationPanelIntoSidebars() {
      document.querySelectorAll('.ph-location-tabbar, .ph-location-analysis-slot').forEach(el => el.remove());
      ['desktop-panel-body', 'mobile-sheet-body'].forEach(id => {
        const body = document.getElementById(id);
        if (!body) return;
        Array.from(body.children).forEach(ch => {
          if (ch.classList.contains('ph-loc-tab-hidden')) {
            ch.classList.remove('hidden', 'ph-loc-tab-hidden');
          }
        });
      });

      if (current1PView !== 'map') return;
      if (!activeLocationAnalysis || activeLocationAnalysis.annId !== state.selectedAnnouncementId) return;
      if (typeof window.PassHomeLocation === 'undefined') return;

      const info = activeLocationAnalysis.info;
      const cnt = countLocationFacilities(info);
      const panelInnerHtml = PassHomeLocation.renderPanelHTML(info);
      const annIdSafe = escapeHtml(activeLocationAnalysis.annId);

      const tabBarHtml = `
        <div class="ph-location-tabbar flex items-center gap-1 p-1 rounded-xl bg-slate-900/90 border border-slate-700/80">
          <button type="button" data-ph-tab="location" onclick="setMapPanelTab('location')" class="flex-1 py-2 px-2.5 rounded-lg text-xs font-extrabold transition">
            📍 입지가치 분석
          </button>
          <button type="button" data-ph-tab="summary" onclick="setMapPanelTab('summary')" class="flex-1 py-2 px-2.5 rounded-lg text-xs font-bold transition">
            📋 청약 요약 · 일정
          </button>
        </div>
      `;

      const emptyInfraNotice = (cnt.c1k === 0 && cnt.apts === 0 && cnt.c3k === 0)
        ? `<div class="rounded-xl bg-amber-500/10 border border-amber-400/30 p-2.5 text-[11px] text-amber-200 leading-relaxed">
             이 단지의 반경 내 시설 데이터가 아직 비어 있습니다. GitHub Actions 갱신 로그에서 카카오맵 API 활성화(ON) 상태를 확인해 주세요.
           </div>`
        : '';

      const slotHtml = `
        <div class="ph-location-analysis-slot space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-1.5 rounded-xl bg-slate-900/70 border border-slate-700/70 px-3 py-2 text-[10.5px] font-bold tabular-nums">
            <span style="color:#FCA5A5;">● 500m 유의 ${cnt.c500}</span>
            <span style="color:#93C5FD;">● 1km 인프라 ${cnt.c1k}</span>
            <span style="color:#C4B5FD;">● 3km 호재 ${cnt.c3k}</span>
            <span style="color:#6EE7B7;">● 비교단지 ${cnt.apts}</span>
          </div>
          ${emptyInfraNotice}
          ${panelInnerHtml}
          <div class="grid grid-cols-2 gap-2 pt-1">
            <button type="button" onclick="openPage2ForAnnouncement('${annIdSafe}')" class="py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold transition">
              2P 자격 판독
            </button>
            <button type="button" onclick="openPage3ForAnnouncement('${annIdSafe}')" class="py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black transition">
              3P 자금 계산 →
            </button>
          </div>
        </div>
      `;

      ['desktop-panel-body', 'mobile-sheet-body'].forEach(containerId => {
        const body = document.getElementById(containerId);
        if (!body || body.children.length === 0) return;

        const tabWrap = document.createElement('div');
        tabWrap.innerHTML = tabBarHtml.trim();
        const tabNode = tabWrap.firstElementChild;

        const slotWrap = document.createElement('div');
        slotWrap.innerHTML = slotHtml.trim();
        const slotNode = slotWrap.firstElementChild;

        const insertBeforeTarget = body.children[1] || null;
        if (insertBeforeTarget) {
          body.insertBefore(slotNode, insertBeforeTarget);
          body.insertBefore(tabNode, slotNode);
        } else {
          body.appendChild(tabNode);
          body.appendChild(slotNode);
        }
      });

      applyMapPanelTabVisibility();
    }

    function scrollToLocationAnalysisPanel() {
      setMapPanelTab('location');
      if (window.innerWidth < 1024) {
        if (typeof openMobileSheet === 'function') openMobileSheet();
        setTimeout(() => {
          const el = document.querySelector('#mobile-sheet-body .ph-location-tabbar');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      } else {
        const body = document.getElementById('desktop-panel-body');
        if (body) body.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    // calendar_tour.js의 renderSidePanels 재렌더링(북마크·현금필터 변경 등) 후에도 지도 입지분석 패널 유지
    window.addEventListener('DOMContentLoaded', () => {
      if (typeof window.renderSidePanels === 'function' && !window.renderSidePanels.__phLocWrapped) {
        const prevRenderSidePanels = window.renderSidePanels;
        const wrapped = function () {
          prevRenderSidePanels.apply(this, arguments);
          injectLocationPanelIntoSidebars();
        };
        wrapped.__phLocWrapped = true;
        window.renderSidePanels = wrapped;
      }
    });
