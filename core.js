    const DISCLAIMER_ACK_KEY = 'cheongyak_kok_disclaimer_gate_v1';
    let cashFilterOnly = false;
    let budgetTop3Open = false;

    function initDisclaimerBanner() {
      const modal = document.getElementById('disclaimer-gate-modal');
      if (!modal) return;
      let acked = false;
      try {
        acked = localStorage.getItem(DISCLAIMER_ACK_KEY) === 'true';
      } catch (err) {
        acked = false;
      }
      if (!acked) {
        modal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
      } else {
        modal.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
      }
    }

    const ONBOARDING_DONE_KEY = 'passhome_onboarding_done_v1';
    let onboardingStep = 1;
    let compareIds = new Set();

    function acknowledgeDisclaimer() {
      try {
        localStorage.setItem(DISCLAIMER_ACK_KEY, 'true');
      } catch (err) {
        console.warn('안내 확인 저장 실패:', err);
      }
      const modal = document.getElementById('disclaimer-gate-modal');
      if (modal) modal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');

      let obDone = false;
      try {
        obDone = localStorage.getItem(ONBOARDING_DONE_KEY) === 'true';
      } catch (err) {
        obDone = false;
      }
      if (!obDone) {
        setTimeout(() => openOnboardingModal(false), 120);
      }
    }

    function openPhaseGuideModal() {
      const modal = document.getElementById('phase-guide-modal');
      if (!modal) return;
      modal.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    }

    function closePhaseGuideModal() {
      const modal = document.getElementById('phase-guide-modal');
      if (!modal) return;
      modal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }

    function toggleCashOnlyFilter() {
      cashFilterOnly = !cashFilterOnly;
      if (cashFilterOnly) {
        showToast(`보유 현금(${formatManwonReadable(state.profile.cash)})으로 초기 계약금 감당이 예상되는 공고만 표시해요!`, 'blue');
      } else {
        showToast('계약금 필터를 해제하고 전체 공고를 표시해요.');
      }
      renderAll();
    }

    function toggleBudgetTop3() {
      budgetTop3Open = !budgetTop3Open;
      const wrap = document.getElementById('p1-budget-top3-wrap');
      const icon = document.getElementById('icon-budget-top3');
      if (wrap) wrap.classList.toggle('hidden', !budgetTop3Open);
      if (icon) icon.classList.toggle('rotate-180', budgetTop3Open);
    }

    /**
     * [공고별 내 현금·월 저축 기준 자금 준비도 판정 (1P 뱃지/필터 공용)]
     */
    function getCashReadinessForAnnouncement(ann) {
      if (ann.supplyKind === 'rental') {
        const rd = getRentalDiagnosis(ann, state.rentalProfile);
        const myCash = Number(state.profile.cash) || 0;
        const diff = myCash - rd.minDownMan;
        if (diff >= 0) {
          return {
            ok: true,
            level: 'good',
            badgeText: '계약금 OK',
            detailText: `보증금 계약금 약 ${formatManwonReadable(rd.minDownMan)} (여유 +${formatManwonReadable(diff)})`,
            stage1Needed: rd.minDownMan,
            moveInSurplus: diff
          };
        }
        return {
          ok: false,
          level: 'short',
          badgeText: `현금 ${formatManwonReadable(Math.abs(diff))} 부족`,
          detailText: `기본 계약금 약 ${formatManwonReadable(rd.minDownMan)} (보증금 전환 검토)`,
          stage1Needed: rd.minDownMan,
          moveInSurplus: diff
        };
      }

      const sc = calculateSubscriptionScores(state.profile);
      const rm = calculateContractRoadmap(ann, 0, state.profile, sc);
      if (rm.stage1BalanceAfter >= 0 && rm.moveInSurplus >= 0) {
        return {
          ok: true,
          level: 'good',
          badgeText: '입주까지 여유',
          detailText: `계약금 ${formatManwonReadable(rm.stage1Needed)} 통과 · 입주 잔고 +${formatManwonReadable(rm.moveInSurplus)}`,
          stage1Needed: rm.stage1Needed,
          moveInSurplus: rm.moveInSurplus,
          rm
        };
      }
      if (rm.stage1BalanceAfter >= 0) {
        return {
          ok: true,
          level: 'tight',
          badgeText: '계약금 OK · 저축조정',
          detailText: `계약금 통과 · 입주까지 권장 월 ${rm.requiredMonthlySave.toLocaleString()}만`,
          stage1Needed: rm.stage1Needed,
          moveInSurplus: rm.moveInSurplus,
          rm
        };
      }
      return {
        ok: false,
        level: 'short',
        badgeText: `계약금 ${formatManwonReadable(Math.abs(rm.stage1BalanceAfter))} 부족`,
        detailText: `필요 계약금 약 ${formatManwonReadable(rm.stage1Needed)} · 입주 잔고 ${rm.moveInSurplus >= 0 ? '+' : '-'}${formatManwonReadable(Math.abs(rm.moveInSurplus))}`,
        stage1Needed: rm.stage1Needed,
        moveInSurplus: rm.moveInSurplus,
        rm
      };
    }

    function syncQuickBudgetInputs() {
      const cashEl = document.getElementById('p1-quick-cash');
      const saveEl = document.getElementById('p1-quick-monthlySave');
      const readEl = document.getElementById('p1-cash-readable');
      const cashVal = state.profile.cash === '' || state.profile.cash === null || state.profile.cash === undefined ? '' : state.profile.cash;
      const saveVal = state.profile.monthlySave === '' || state.profile.monthlySave === null || state.profile.monthlySave === undefined ? '' : state.profile.monthlySave;
      if (cashEl && document.activeElement !== cashEl) cashEl.value = cashVal;
      if (saveEl && document.activeElement !== saveEl) saveEl.value = saveVal;
      if (readEl) readEl.textContent = cashVal === '' ? '(미입력)' : `(${formatManwonReadable(cashVal)})`;
    }

    function bindQuickBudgetInputs() {
      const cashEl = document.getElementById('p1-quick-cash');
      const saveEl = document.getElementById('p1-quick-monthlySave');
      if (cashEl) {
        cashEl.addEventListener('input', e => {
          const raw = String(e.target.value || '').trim();
          state.profile.cash = raw === '' ? '' : Math.max(0, parseInt(raw, 10) || 0);
          saveProfile();
          syncProfileInputs();
          syncRoadmapInputs();
          const readEl = document.getElementById('p1-cash-readable');
          if (readEl) readEl.textContent = state.profile.cash === '' ? '(미입력)' : `(${formatManwonReadable(state.profile.cash)})`;
          renderAll();
        });
      }
      if (saveEl) {
        saveEl.addEventListener('input', e => {
          const raw = String(e.target.value || '').trim();
          state.profile.monthlySave = raw === '' ? '' : Math.max(0, Math.min(2000, parseInt(raw, 10) || 0));
          saveProfile();
          syncRoadmapInputs();
          renderAll();
        });
      }
    }

    /**
     * [유틸리티 함수]
     */
    function pad2(n) {
      return String(n).padStart(2, '0');
    }

    function toDateStr(year, monthIdx, day) {
      return `${year}-${pad2(monthIdx + 1)}-${pad2(day)}`;
    }

    function getTodayParts() {
      const base = (typeof TODAY_STR === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(TODAY_STR))
        ? TODAY_STR
        : new Date().toISOString().slice(0, 10);
      const [y, m, d] = base.split('-').map(Number);
      return { year: y, monthIdx: m - 1, month: m, day: d, str: base };
    }

    function formatKoreanDate(dateStr) {
      if (!dateStr) return '';
      const [y, m, d] = dateStr.split('-').map(Number);
      const dayNames = ['일', '월', '화', '수', '목', '금', '토'];
      const wd = dayNames[new Date(y, m - 1, d).getDay()];
      return `${m}월 ${d}일 (${wd})`;
    }

    function formatMonthDay(dateStr) {
      const [, m, d] = dateStr.split('-').map(Number);
      return `${m}/${d}`;
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function showToast(message, tone = 'dark') {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      const bg = tone === 'blue' ? 'bg-blue-600' : tone === 'amber' ? 'bg-amber-500' : 'bg-slate-900';
      toast.className = `${bg} text-white text-xs font-bold px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 transition-all duration-300 translate-y-2 opacity-0`;
      toast.textContent = message;
      container.appendChild(toast);
      requestAnimationFrame(() => toast.classList.remove('translate-y-2', 'opacity-0'));
      setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
      }, 2500);
    }

    /**
     * [로컬스토리지 북마크 로드/저장]
     */
    function loadBookmarks() {
      try {
        const raw = localStorage.getItem(BOOKMARK_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) state.bookmarks = new Set(parsed);
        }
      } catch (err) {
        console.warn('북마크 불러오기 실패:', err);
      }
    }

    function saveBookmarks() {
      try {
        localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify([...state.bookmarks]));
      } catch (err) {
        console.warn('북마크 저장 실패:', err);
      }
    }

    function toggleBookmark(announcementId, event) {
      if (event) event.stopPropagation();
      const target = findAnyAnnouncement(announcementId);
      if (state.bookmarks.has(announcementId)) {
        state.bookmarks.delete(announcementId);
        showToast(`[${target?.shortName || '공고'}] 관심 저장을 해제했어요.`);
      } else {
        state.bookmarks.add(announcementId);
        showToast(`[${target?.shortName || '공고'}] 관심 공고에 저장했어요!`, 'blue');
      }
      saveBookmarks();
      renderAll();
    }

    /**
     * [필터링 로직] (분양 + 공공임대 통합)
     */
    function getFilteredAnnouncements() {
      const q = state.searchQuery.trim().toLowerCase();
      const all = state.supplyTypeFilter === 'sale'
        ? ANNOUNCEMENTS
        : state.supplyTypeFilter === 'rental'
          ? PUBLIC_RENTAL_ANNOUNCEMENTS
          : getAllAnnouncements();

      const sc = state.eligibleFilterMode !== 'off' ? calculateSubscriptionScores(state.profile) : null;
      return all.filter(ann => {
        if (state.selectedRegions.size > 0 && !state.selectedRegions.has(ann.region)) {
          return false;
        }
        if (state.bookmarkOnly && !state.bookmarks.has(ann.id)) {
          return false;
        }
        if (state.eligibleFilterMode !== 'off') {
          const diag = ann.supplyKind === 'rental'
            ? getRentalDiagnosis(ann, state.rentalProfile)
            : getDetailedAnnouncementDiagnosis(ann, state.profile, sc);
          if (state.eligibleFilterMode === 'go_only' && diag.overall.code !== 'GO') return false;
          if (state.eligibleFilterMode === 'eligible' && diag.overall.code === 'STOP') return false;
        }
        if (cashFilterOnly) {
          const cr = getCashReadinessForAnnouncement(ann);
          if (!cr.ok) return false;
        }
        if (q) {
          const haystack = [
            ann.name,
            ann.shortName,
            ann.region,
            ann.district,
            ann.supplyCategory,
            ann.provider || '',
            ann.rentalType || '',
            ...ann.keywords.map(k => k.text),
            ...ann.summaryLines
          ].join(' ').toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      });
    }

    function getFilteredEvents() {
      const anns = getFilteredAnnouncements();
      const events = [];
      anns.forEach(ann => {
        ann.schedules.forEach(sch => {
          // 발표단계(winner)는 기본 숨김: '발표단계도 함께보기' ON이거나 직접 선택한 경우만 표시
          if (sch.phase === 'winner' && !state.showWinnerPhase && !state.selectedPhases.has('winner')) return;
          if (state.selectedPhases.size > 0 && !state.selectedPhases.has(sch.phase)) return;
          events.push({
            announcement: ann,
            phase: sch.phase,
            date: sch.date,
            note: sch.note,
          });
        });
      });
      const phaseOrder = { notice: 1, special: 2, rank1: 3, rank2: 4, unranked: 5, rental: 5.5, winner: 6 };
      events.sort((a, b) => a.date.localeCompare(b.date) || (phaseOrder[a.phase] - phaseOrder[b.phase]));
      return events;
    }

    /**
     * [위치 지도 전용 일정·발표단계 필터 동기화]
     * - 캘린더의 일정 단계 복수 필터(selectedPhases)와 '발표단계도 함께보기'(showWinnerPhase) 상태를 지도에 똑같이 적용합니다.
     * - 기본(발표 숨김)일 때는 ① 발표 일정만 있거나 ② 접수 단계가 모두 끝나고 발표 일정만 남은 공고를 지도에서 숨깁니다.
     */
    function getMapVisibleAnnouncements(filteredAnns) {
      const visibleEvents = getFilteredEvents();
      const visibleIds = new Set(visibleEvents.map(ev => ev.announcement.id));
      const includeWinner = state.showWinnerPhase || state.selectedPhases.has('winner');
      const hasExplicitPhase = state.selectedPhases.size > 0;

      return filteredAnns.filter(ann => {
        if (!visibleIds.has(ann.id)) return false;
        if (!includeWinner && !hasExplicitPhase) {
          const schs = Array.isArray(ann.schedules) ? ann.schedules : [];
          const hasWinner = schs.some(s => s.phase === 'winner');
          const applySchs = schs.filter(s => s.phase !== 'winner' && s.phase !== 'notice');
          // 접수 단계가 이미 모두 종료(TODAY_STR 이전)되어 발표단계만 남은 공고는 기본 숨김
          if (hasWinner && applySchs.length > 0 && applySchs.every(s => s.date < TODAY_STR)) {
            return false;
          }
          // 아예 접수/공고 없이 발표만 있는 경우도 제외
          if (hasWinner && schs.every(s => s.phase === 'winner')) {
            return false;
          }
        }
        return true;
      });
    }

    function setSupplyTypeFilter(type) {
      state.supplyTypeFilter = type;
      state.selectedAnnouncementId = null;
      renderAll();
    }

    function openRentalInPage1() {
      state.supplyTypeFilter = 'rental';
      state.selectedPhases.clear();
      goToPage('calendar');
      renderAll();
    }

    /**
     * [필터 조작 핸들러]
     */
    function toggleRegion(regionId) {
      if (state.selectedRegions.has(regionId)) {
        state.selectedRegions.delete(regionId);
      } else {
        state.selectedRegions.add(regionId);
      }
      renderAll();
    }

    function applyRegionPreset(preset) {
      state.selectedRegions.clear();
      if (preset === 'capital') {
        ['서울', '경기', '인천'].forEach(r => state.selectedRegions.add(r));
      } else if (preset === 'seoul_gyeonggi') {
        ['서울', '경기'].forEach(r => state.selectedRegions.add(r));
      } else if (preset === 'noncapital') {
        REGIONS.filter(r => r.group === 'noncapital').forEach(r => state.selectedRegions.add(r.id));
      }
      renderAll();
    }

    function setPhaseFilter(phaseId) {
      if (phaseId === 'all') {
        state.selectedPhases.clear();
      } else if (state.selectedPhases.has(phaseId)) {
        state.selectedPhases.delete(phaseId);
      } else {
        state.selectedPhases.add(phaseId);
        if (phaseId === 'winner') {
          state.showWinnerPhase = true;
        }
      }
      renderAll();
    }

    function toggleWinnerPhase() {
      state.showWinnerPhase = !state.showWinnerPhase;
      if (!state.showWinnerPhase) {
        state.selectedPhases.delete('winner');
        showToast('당첨발표 일정을 숨겼어요. (신청 일정 중심으로 표시)');
      } else {
        showToast('당첨발표 일정도 캘린더에 함께 표시해요!', 'blue');
      }
      renderAll();
    }

    function toggleBookmarkFilter() {
      state.bookmarkOnly = !state.bookmarkOnly;
      renderAll();
    }

    function toggleEligibleFilter() {
      if (state.eligibleFilterMode === 'off') {
        state.eligibleFilterMode = 'eligible';
        if (state.supplyTypeFilter === 'rental') {
          const tLabel = RENTAL_TIER_META[state.rentalProfile.tier]?.label || '청년';
          showToast(`공공임대(${tLabel}) 조건으로 지원 가능한 공고만 표시해요!`, 'blue');
        } else {
          const sc = calculateSubscriptionScores(state.profile);
          if (!sc.isComplete) {
            showToast('2P에서 필수 가점 항목 3가지를 입력하면 더 정확하게 걸러드려요!', 'amber');
          } else {
            showToast(`내 가점(${sc.totalScore}점) · 임대 자격 기준으로 지원 가능한 공고만 표시해요!`, 'blue');
          }
        }
      } else {
        state.eligibleFilterMode = 'off';
        showToast('전체 공고를 다시 표시합니다.');
      }
      renderAll();
    }

    function setEligibleFilterMode(mode) {
      state.eligibleFilterMode = mode;
      renderAll();
    }

    function clearSearch() {
      state.searchQuery = '';
      document.getElementById('search-input').value = '';
      document.getElementById('search-input-mobile').value = '';
      document.getElementById('search-clear-btn').classList.add('hidden');
      renderAll();
    }

    function resetAllFilters() {
      state.supplyTypeFilter = 'all';
      state.selectedRegions.clear();
      state.selectedPhases.clear();
      state.showWinnerPhase = false;
      state.eligibleFilterMode = 'off';
      cashFilterOnly = false;
      state.bookmarkOnly = false;
      state.searchQuery = '';
      document.getElementById('search-input').value = '';
      document.getElementById('search-input-mobile').value = '';
      document.getElementById('search-clear-btn').classList.add('hidden');
      renderAll();
      showToast('모든 필터를 초기화했어요.');
    }

    /**
     * [캘린더 날짜 이동 및 뷰 전환]
     */
    function changeMonth(delta) {
      let m = state.currentMonth + delta;
      let y = state.currentYear;
      if (m < 0) { m = 11; y -= 1; }
      if (m > 11) { m = 0; y += 1; }
      state.currentYear = y;
      state.currentMonth = m;
      renderAll();
    }

    function toggleAdvancedFilters() {
      const panel = document.getElementById('advanced-filters-panel');
      const icon = document.getElementById('icon-advanced-filters');
      if (!panel) return;
      const isHidden = panel.classList.toggle('hidden');
      if (icon) icon.classList.toggle('rotate-180', !isHidden);
    }

    function resetActiveProfile() {
      if (state.profileTab === 'rental') {
        resetRentalProfile();
      } else {
        resetProfile();
      }
    }

    function goToday() {
      const t = getTodayParts();
      state.currentYear = t.year;
      state.currentMonth = t.monthIdx;
      state.selectedDate = t.str;
      state.selectedAnnouncementId = null;
      state.selectedEventPhase = null;
      renderAll();
    }

    function handleEventClick(announcementId, phase, dateStr, e) {
      if (e) e.stopPropagation();
      state.selectedDate = dateStr;
      state.selectedAnnouncementId = announcementId;
      state.selectedEventPhase = phase;
      renderAll();
      if (window.innerWidth < 1024) {
        openMobileSheet();
      }
    }

    function handleDayClick(dateStr) {
      state.selectedDate = dateStr;
      state.selectedAnnouncementId = null;
      state.selectedEventPhase = null;
      renderAll();
    }

    function clearSelectedAnnouncement() {
      state.selectedAnnouncementId = null;
      state.selectedEventPhase = null;
      renderAll();
      if (window.innerWidth < 1024) {
        closeMobileSheet();
      }
    }

    function openMobileSheet() {
      document.getElementById('mobile-sheet-backdrop').classList.remove('hidden');
      document.getElementById('mobile-sheet').classList.remove('translate-y-full');
      document.body.classList.add('overflow-hidden');
    }

    function closeMobileSheet() {
      document.getElementById('mobile-sheet-backdrop').classList.add('hidden');
      document.getElementById('mobile-sheet').classList.add('translate-y-full');
      document.body.classList.remove('overflow-hidden');
    }

    /**
     * [2P 통합 탭 전환: 분양·무순위 ↔ 공공임대]
     */
    function setProfileTab(tab) {
      state.profileTab = tab === 'rental' ? 'rental' : 'sale';
      const salePanel = document.getElementById('p2-sale-panel');
      const rentalPanel = document.getElementById('p2-rental-panel');
      const tabSale = document.getElementById('p2-tab-sale');
      const tabRental = document.getElementById('p2-tab-rental');
      const badge = document.getElementById('header-page-badge');
      const sub = document.getElementById('header-page-subtitle');

      const activeSale = 'px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition whitespace-nowrap bg-white text-blue-700 shadow-xs';
      const activeRent = 'px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition whitespace-nowrap bg-white text-cyan-700 shadow-xs';
      const inactive = 'px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition whitespace-nowrap text-slate-600 hover:text-slate-900';

      if (state.profileTab === 'rental') {
        if (salePanel) salePanel.classList.add('hidden');
        if (rentalPanel) rentalPanel.classList.remove('hidden');
        if (tabSale) tabSale.className = inactive;
        if (tabRental) tabRental.className = activeRent;
        if (state.currentPage === 'profile') {
          if (badge) {
            badge.textContent = '2P · 공공임대';
            badge.className = 'hidden xl:inline-flex text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-cyan-300 border border-cyan-500/30';
          }
          if (sub) sub.textContent = '행복·통합·국민임대 계층별 소득·총자산·자동차 가액을 판독합니다';
        }
        syncRentalInputs();
        renderPage2Rental();
      } else {
        if (rentalPanel) rentalPanel.classList.add('hidden');
        if (salePanel) salePanel.classList.remove('hidden');
        if (tabSale) tabSale.className = activeSale;
        if (tabRental) tabRental.className = inactive;
        if (state.currentPage === 'profile') {
          if (badge) {
            badge.textContent = '2P · 분양 자격';
            badge.className = 'hidden xl:inline-flex text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-emerald-300 border border-emerald-500/30';
          }
          if (sub) sub.textContent = '모든 가점 항목을 입력해 만점 대비 내 수준과 추천 전략을 확인하세요';
        }
        renderPage2();
      }
      updateHeaderScorePill();
    }

    /**
     * [페이지 전환 및 공고 연동 이동] (1P · 2P[분양+임대 통합] · 3P)
     */
    function goToPage(page) {
      if (page === 'rental') {
        state.profileTab = 'rental';
        page = 'profile';
      }
      state.currentPage = page;
      const p1 = document.getElementById('page-1-calendar');
      const p2 = document.getElementById('page-2-profile');
      const p3 = document.getElementById('page-3-roadmap');

      const nav1 = document.getElementById('nav-page-calendar');
      const nav2 = document.getElementById('nav-page-profile');
      const nav3 = document.getElementById('nav-page-roadmap');
      const mnav1 = document.getElementById('mnav-calendar');
      const mnav2 = document.getElementById('mnav-profile');
      const mnav3 = document.getElementById('mnav-roadmap');

      const searchWrap = document.getElementById('header-search-wrap');
      const mobileSearch = document.getElementById('mobile-search-bar');
      const bmBtn = document.getElementById('bookmark-only-btn');
      const badge = document.getElementById('header-page-badge');
      const sub = document.getElementById('header-page-subtitle');

      const navBase = 'px-3.5 lg:px-4 py-1.5 rounded-xl text-xs lg:text-[13px] font-extrabold transition whitespace-nowrap flex items-center gap-1.5 shrink-0 border';
      const activePassCls = `${navBase} bg-emerald-400 text-slate-950 border-emerald-300 shadow-md shadow-emerald-500/25`;
      const inactivePassCls = `${navBase} bg-slate-800/70 text-slate-200 border-slate-700 hover:border-emerald-400/70 hover:bg-slate-800 hover:text-emerald-300`;

      const mActivePassCls = 'flex flex-col items-center justify-center py-1.5 rounded-xl text-[11px] font-black transition bg-emerald-400 text-slate-950 shadow-sm';
      const mInactiveCls = 'flex flex-col items-center justify-center py-1.5 rounded-xl text-[11px] font-bold transition text-slate-400 hover:text-slate-200';
      [p1, p2, p3].forEach(el => { if (el) el.classList.add('hidden'); });
      [nav1, nav2, nav3].forEach(el => { if (el) el.className = inactivePassCls; });
      [mnav1, mnav2, mnav3].forEach(el => { if (el) el.className = mInactiveCls; });

      if (page === 'calendar') {
        p1.classList.remove('hidden');
        if (nav1) nav1.className = activePassCls;
        if (mnav1) mnav1.className = mActivePassCls;
        searchWrap.classList.remove('md:hidden');
        searchWrap.classList.add('md:flex');
        mobileSearch.classList.remove('hidden');
        bmBtn.classList.remove('hidden');
        badge.textContent = '1P · 청약 일정';
        badge.className = 'hidden xl:inline-flex text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-emerald-300 border border-emerald-500/30';
        sub.textContent = '부적격 없는 청약 · 내 돈으로 통과하는 집';
      } else if (page === 'profile') {
        p2.classList.remove('hidden');
        closeMobileSheet();
        if (nav2) nav2.className = activePassCls;
        if (mnav2) mnav2.className = mActivePassCls;
        searchWrap.classList.remove('md:flex');
        searchWrap.classList.add('md:hidden');
        mobileSearch.classList.add('hidden');
        bmBtn.classList.add('hidden');
        setProfileTab(state.profileTab);
      } else if (page === 'roadmap') {
        p3.classList.remove('hidden');
        closeMobileSheet();
        if (nav3) nav3.className = activePassCls;
        if (mnav3) mnav3.className = mActivePassCls;
        searchWrap.classList.remove('md:flex');
        searchWrap.classList.add('md:hidden');
        mobileSearch.classList.add('hidden');
        bmBtn.classList.add('hidden');
        badge.textContent = '3P · 자금 로드맵';
        badge.className = 'hidden xl:inline-flex text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-emerald-300 border border-emerald-500/30';
        sub.textContent = '월 저축 가능액을 입력하고 계약금부터 입주 잔금까지 현실성을 확인하세요';
        ensureRoadmapSelection();
        syncRoadmapInputs();
        renderPage3();
      }
      updateHeaderScorePill();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /**
     * [1P → 2P(공공임대 탭) 판독기 직행]
     */
    function openPage2RentalForAnnouncement(rentalId) {
      state.focusRentalId = rentalId;
      state.profileTab = 'rental';
      goToPage('profile');
      const target = PUBLIC_RENTAL_ANNOUNCEMENTS.find(a => a.id === rentalId);
      if (target) showToast(`[${target.shortName}] 공공임대 자격 판독을 2P에 열었어요!`, 'blue');
    }

    function clearFocusRental() {
      state.focusRentalId = null;
      renderPage2Rental();
    }

    function switchFocusRental(rentalId) {
      if (!rentalId) return;
      state.focusRentalId = rentalId;
      renderPage2Rental();
    }

    function scrollToRentalInputs() {
      const section = document.getElementById('rp-input-section');
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    /**
     * [2페이지 → 3페이지 계약 로드맵 직행]
     */
    function openPage3ForAnnouncement(announcementId) {
      if (announcementId) {
        state.roadmapAnnouncementId = announcementId;
        state.roadmapTypeIndex = 0;
        const ann = ANNOUNCEMENTS.find(a => a.id === announcementId);
        // 만약 실거주의무 단지라면 실거주 모드로 자동 전환
        if (ann && ann.keywords.some(k => k.text.includes('실거주의무') && !k.text.includes('없음'))) {
          state.profile.fundingMode = 'live';
          saveProfile();
        }
        // 지원 가능 필터로 인해 방금 선택한 공고가 가려지지 않게 방어
        if (ann) {
          const sc = calculateSubscriptionScores(state.profile);
          const diag = getDetailedAnnouncementDiagnosis(ann, state.profile, sc);
          if (diag.overall.code === 'STOP') {
            state.roadmapFilterMode = 'all';
          }
        }
      }
      goToPage('roadmap');
      const target = ANNOUNCEMENTS.find(a => a.id === state.roadmapAnnouncementId);
      if (target) {
        showToast(`[${target.shortName}] 계약금·입주 자금 로드맵을 생성했어요!`, 'blue');
      }
    }

    function openPage3BestEligible() {
      const sc = calculateSubscriptionScores(state.profile);
      const candidates = ANNOUNCEMENTS
        .map(ann => ({ ann, diag: getDetailedAnnouncementDiagnosis(ann, state.profile, sc) }))
        .filter(item => item.diag.overall.code !== 'STOP')
        .sort((a, b) => b.diag.overall.priority - a.diag.overall.priority);
      if (candidates.length > 0) {
        state.roadmapFilterMode = 'eligible';
        openPage3ForAnnouncement(candidates[0].ann.id);
      } else {
        state.roadmapFilterMode = 'all';
        openPage3ForAnnouncement(ANNOUNCEMENTS[0].id);
      }
    }

    function openPage2ForAnnouncement(announcementId) {
      state.focusAnnouncementId = announcementId;
      state.profileTab = 'sale';
      goToPage('profile');
      const target = ANNOUNCEMENTS.find(a => a.id === announcementId);
      if (target) {
        showToast(`[${target.shortName}] 자격 대조 결과를 상단에 띄웠어요!`, 'blue');
      }
    }

    function clearFocusAnnouncement() {
      state.focusAnnouncementId = null;
      renderPage2();
    }

    function switchFocusAnnouncement(announcementId) {
      if (!announcementId) return;
      state.focusAnnouncementId = announcementId;
      renderPage2();
    }

    function scrollToProfileInputs() {
      const section = document.getElementById('pf-input-section');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    /**
     * [2페이지 → 1페이지 캘린더의 해당 단지 주요 일정으로 이동]
     */
    function openAnnouncementInCalendar(announcementId) {
      const ann = findAnyAnnouncement(announcementId);
      if (!ann) return;
      // 접수 핵심 단계(1순위 → 무순위 → 임대접수 → 특공 → 첫 일정) 순으로 우선 이동
      const targetSch =
        ann.schedules.find(s => s.phase === 'rank1') ||
        ann.schedules.find(s => s.phase === 'unranked') ||
        ann.schedules.find(s => s.phase === 'rental') ||
        ann.schedules.find(s => s.phase === 'special') ||
        ann.schedules[0];

      // 만약 해당 지역/공급유형이 현재 필터에서 제외되어 있다면 필터를 풀어 일정을 노출
      if (state.supplyTypeFilter !== 'all' && ((ann.supplyKind === 'rental' && state.supplyTypeFilter === 'sale') || (ann.supplyKind !== 'rental' && state.supplyTypeFilter === 'rental'))) {
        state.supplyTypeFilter = 'all';
      }
      if (state.selectedRegions.size > 0 && !state.selectedRegions.has(ann.region)) {
        state.selectedRegions.clear();
      }
      if (state.selectedPhases.size > 0 && targetSch && !state.selectedPhases.has(targetSch.phase)) {
        state.selectedPhases.clear();
      }
      if (targetSch && targetSch.phase === 'winner') {
        state.showWinnerPhase = true;
      }
      if (state.eligibleFilterMode !== 'off') {
        state.eligibleFilterMode = 'off';
      }
      if (cashFilterOnly) {
        cashFilterOnly = false;
      }

      goToPage('calendar');
      if (targetSch) {
        jumpToSchedule(ann.id, targetSch.phase, targetSch.date);
        if (window.innerWidth < 1024) {
          openMobileSheet();
        }
      }
    }

    /**
     * [2페이지 프로필 로드/저장/초기화]
     */
    function loadProfile() {
      try {
        const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            state.profile = { ...DEFAULT_PROFILE, ...parsed };
            state.profile.region = normalizeUserRegion(state.profile.region, true);
          }
        }
      } catch (err) {
        console.warn('프로필 불러오기 실패:', err);
      }
    }

    function saveProfile() {
      try {
        localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(state.profile));
      } catch (err) {
        console.warn('프로필 저장 실패:', err);
      }
    }

    function resetProfile() {
      state.profile = { ...DEFAULT_PROFILE };
      state.incomeManualOverride = false;
      saveProfile();
      syncProfileInputs();
      syncRoadmapInputs();
      syncQuickBudgetInputs();
      updateHeaderScorePill();
      renderPage2();
      if (state.currentPage === 'roadmap') renderPage3();
      renderAll();
      showToast('내 자격 입력을 기본값으로 초기화했어요.');
    }

    function syncAutoIncomeBracket() {
      if (state.incomeManualOverride) return;
      const analysis = calculateIncomeAnalysis(state.profile);
      state.profile.incomeBracket = analysis.bracket;
      const brSel = document.getElementById('pf-incomeBracket');
      if (brSel) brSel.value = analysis.bracket;
    }

    function setMaritalStatus(status) {
      state.profile.maritalStatus = status;
      if (status === 'single') {
        state.profile.spouseSubYears = 0;
        state.profile.spouseIncome = 0;
      }
      syncAutoIncomeBracket();
      saveProfile();
      syncProfileInputs();
      updateHeaderScorePill();
      renderPage2();
      renderAll();
    }

    function adjustProfileCount(field, delta, min, max) {
      const cur = Number(state.profile[field]) || 0;
      const next = Math.min(max, Math.max(min, cur + delta));
      state.profile[field] = next;
      syncAutoIncomeBracket();
      saveProfile();
      syncProfileInputs();
      updateHeaderScorePill();
      renderPage2();
      renderAll();
    }

    function toggleIncomeCalc() {
      state.incomeCalcOpen = !state.incomeCalcOpen;
      const panel = document.getElementById('income-calc-panel');
      const icon = document.getElementById('icon-income-calc');
      if (panel) panel.classList.toggle('hidden', !state.incomeCalcOpen);
      if (icon) icon.classList.toggle('rotate-180', state.incomeCalcOpen);
    }

    function toggleIncomeTable() {
      state.incomeTableOpen = !state.incomeTableOpen;
      const wrap = document.getElementById('income-table-wrap');
      const icon = document.getElementById('icon-income-table');
      if (wrap) wrap.classList.toggle('hidden', !state.incomeTableOpen);
      if (icon) icon.classList.toggle('rotate-180', state.incomeTableOpen);
      if (state.incomeTableOpen) {
        const hhSize = getHouseholdSizeForIncome(state.profile);
        renderIncomeReferenceTable(hhSize, state.profile.incomeBracket);
      }
    }

    function setIncomeMode(mode) {
      const prevMode = state.profile.incomeMode;
      if (prevMode === mode) return;
      // 연봉 ↔ 월평균 전환 시 기존 입력 금액을 12배/12분의1로 자연스럽게 환산
      if (mode === 'monthly' && prevMode === 'annual') {
        state.profile.myIncome = Math.round((Number(state.profile.myIncome) || 0) / 12);
        state.profile.spouseIncome = Math.round((Number(state.profile.spouseIncome) || 0) / 12);
        state.profile.otherAdultIncome = Math.round((Number(state.profile.otherAdultIncome) || 0) / 12);
      } else if (mode === 'annual' && prevMode === 'monthly') {
        state.profile.myIncome = Math.round((Number(state.profile.myIncome) || 0) * 12);
        state.profile.spouseIncome = Math.round((Number(state.profile.spouseIncome) || 0) * 12);
        state.profile.otherAdultIncome = Math.round((Number(state.profile.otherAdultIncome) || 0) * 12);
      }
      state.profile.incomeMode = mode;
      state.incomeManualOverride = false;
      syncAutoIncomeBracket();
      saveProfile();
      syncProfileInputs();
      renderPage2();
      renderAll();
    }

    /**
     * [2페이지 입력 폼과 state.profile 양방향 동기화]
     */
    function syncProfileInputs() {
      const p = state.profile;
      const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
      const setChk = (id, val) => { const el = document.getElementById(id); if (el) el.checked = Boolean(val); };

      setVal('pf-isHomeless', p.isHomeless === '' ? '' : String(p.isHomeless));
      setVal('pf-age', p.age === '' || p.age === null || p.age === undefined ? '' : p.age);
      setVal('pf-homelessYears', p.homelessYears === '' || p.homelessYears === null || p.homelessYears === undefined ? '' : String(p.homelessYears));
      const hyEl = document.getElementById('pf-homelessYears');
      if (hyEl) hyEl.disabled = (p.isHomeless === false);

      // 혼인 상태 버튼 스타일 갱신 (미선택 시 3개 모두 비활성)
      ['single', 'newlywed', 'married'].forEach(st => {
        const btn = document.getElementById(`btn-marital-${st}`);
        if (!btn) return;
        if (p.maritalStatus === st) {
          btn.className = 'py-2.5 px-2 rounded-xl border border-indigo-600 bg-indigo-600 text-white text-xs font-bold shadow-xs transition';
        } else {
          btn.className = 'py-2.5 px-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 text-xs font-bold transition';
        }
      });

      const parentsValEl = document.getElementById('pf-parents-val');
      const childrenValEl = document.getElementById('pf-children-val');
      if (parentsValEl) parentsValEl.textContent = p.parents;
      if (childrenValEl) childrenValEl.textContent = p.children;

      setVal('pf-subBracket', p.subBracket === '' || p.subBracket === null || p.subBracket === undefined ? '' : String(p.subBracket));
      setVal('pf-spouseSubYears', String(p.spouseSubYears || 0));
      const spouseSubEl = document.getElementById('pf-spouseSubYears');
      if (spouseSubEl) spouseSubEl.disabled = (p.maritalStatus === 'single' || p.maritalStatus === '');

      setVal('pf-deposit', p.deposit === '' || p.deposit === null || p.deposit === undefined ? '' : p.deposit);
      setVal('pf-payCount', p.payCount === '' || p.payCount === null || p.payCount === undefined ? '' : p.payCount);
      setVal('pf-recognizedTotal', p.recognizedTotal === '' || p.recognizedTotal === null || p.recognizedTotal === undefined ? '' : p.recognizedTotal);

      setVal('pf-region', p.region || '');
      setVal('pf-resYears', p.resYears === '' || p.resYears === null || p.resYears === undefined ? '' : String(p.resYears));
      setChk('pf-isHead', p.isHead);
      setChk('pf-recentWin', p.recentWin);
      setVal('pf-cash', p.cash === '' || p.cash === null || p.cash === undefined ? '' : p.cash);
      syncQuickBudgetInputs();

      setChk('pf-firstHome', p.firstHome);
      setChk('pf-hasNewborn', p.hasNewborn);
      setChk('pf-oldParent', p.oldParent);
      setChk('pf-incomeTax5y', p.incomeTax5y);
      setChk('pf-agencyRec', p.agencyRec);

      setVal('pf-incomeBracket', p.incomeBracket === '' || p.incomeBracket === null || p.incomeBracket === undefined ? '' : String(p.incomeBracket));
      setVal('pf-inc-hh-override', String(p.householdSizeOverride || 'auto'));
      setVal('pf-inc-my', p.myIncome === '' ? '' : p.myIncome);
      setVal('pf-inc-spouse', p.spouseIncome === '' ? '' : p.spouseIncome);
      setVal('pf-inc-other', p.otherAdultIncome === '' ? '' : p.otherAdultIncome);

      const spouseIncEl = document.getElementById('pf-inc-spouse');
      if (spouseIncEl) spouseIncEl.disabled = (p.maritalStatus === 'single' || p.maritalStatus === '');

      // 소득 입력 모드 버튼 및 라벨 갱신
      const btnAnn = document.getElementById('btn-inc-mode-annual');
      const btnMon = document.getElementById('btn-inc-mode-monthly');
      if (btnAnn && btnMon) {
        if (p.incomeMode === 'annual') {
          btnAnn.className = 'px-3 py-1.5 rounded-lg border border-violet-600 bg-violet-600 text-white text-[11px] font-bold transition whitespace-nowrap';
          btnMon.className = 'px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 text-[11px] font-bold transition whitespace-nowrap';
        } else {
          btnMon.className = 'px-3 py-1.5 rounded-lg border border-violet-600 bg-violet-600 text-white text-[11px] font-bold transition whitespace-nowrap';
          btnAnn.className = 'px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 text-[11px] font-bold transition whitespace-nowrap';
        }
      }
      document.querySelectorAll('.inc-unit-label').forEach(el => {
        el.textContent = p.incomeMode === 'annual' ? '연봉 (만원)' : '월평균 (만원)';
      });
    }

    function bindProfileInputs() {
      const applyChange = (fn) => {
        fn();
        saveProfile();
        updateHeaderScorePill();
        renderPage2();
        if (state.currentPage === 'roadmap') {
          syncRoadmapInputs();
          renderPage3();
        }
        renderAll();
      };

      const bindSelect = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('change', (e) => applyChange(() => fn(e.target.value)));
      };
      const bindNumber = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', (e) => applyChange(() => fn(e.target.value)));
      };
      const bindCheck = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('change', (e) => applyChange(() => fn(e.target.checked)));
      };

      bindSelect('pf-isHomeless', v => {
        state.profile.isHomeless = v === '' ? '' : (v === 'true');
        syncProfileInputs();
      });
      bindNumber('pf-age', v => {
        const raw = String(v || '').trim();
        state.profile.age = raw === '' ? '' : Math.max(0, Math.min(99, parseInt(raw, 10) || 0));
      });
      bindSelect('pf-homelessYears', v => {
        state.profile.homelessYears = v === '' ? '' : (parseInt(v, 10) || 0);
      });

      bindSelect('pf-subBracket', v => {
        state.profile.subBracket = v === '' ? '' : parseFloat(v);
      });
      bindSelect('pf-spouseSubYears', v => { state.profile.spouseSubYears = parseInt(v, 10) || 0; });
      bindNumber('pf-deposit', v => {
        const raw = String(v || '').trim();
        state.profile.deposit = raw === '' ? '' : Math.max(0, parseInt(raw, 10) || 0);
      });
      bindNumber('pf-payCount', v => {
        const raw = String(v || '').trim();
        state.profile.payCount = raw === '' ? '' : Math.max(0, parseInt(raw, 10) || 0);
      });
      bindNumber('pf-recognizedTotal', v => {
        const raw = String(v || '').trim();
        state.profile.recognizedTotal = raw === '' ? '' : Math.max(0, parseInt(raw, 10) || 0);
      });

      bindSelect('pf-region', v => { state.profile.region = v; });
      bindSelect('pf-resYears', v => { state.profile.resYears = v === '' ? '' : (parseFloat(v) || 0); });
      bindCheck('pf-isHead', c => { state.profile.isHead = c; });
      bindCheck('pf-recentWin', c => { state.profile.recentWin = c; });
      bindNumber('pf-cash', v => {
        const raw = String(v || '').trim();
        state.profile.cash = raw === '' ? '' : Math.max(0, parseInt(raw, 10) || 0);
      });

      bindCheck('pf-firstHome', c => { state.profile.firstHome = c; });
      bindCheck('pf-hasNewborn', c => { state.profile.hasNewborn = c; });
      bindCheck('pf-oldParent', c => { state.profile.oldParent = c; });
      bindCheck('pf-incomeTax5y', c => { state.profile.incomeTax5y = c; });
      bindCheck('pf-agencyRec', c => { state.profile.agencyRec = c; });

      bindSelect('pf-incomeBracket', v => {
        state.profile.incomeBracket = v;
        state.incomeManualOverride = true;
      });

      const syncIncomeAndApply = (fn) => {
        fn();
        state.incomeManualOverride = false;
        const analysis = calculateIncomeAnalysis(state.profile);
        state.profile.incomeBracket = analysis.bracket;
        const brSel = document.getElementById('pf-incomeBracket');
        if (brSel) brSel.value = analysis.bracket;
      };

      bindSelect('pf-inc-hh-override', v => syncIncomeAndApply(() => { state.profile.householdSizeOverride = v; }));
      bindNumber('pf-inc-my', v => syncIncomeAndApply(() => { state.profile.myIncome = Math.max(0, parseFloat(v) || 0); }));
      bindNumber('pf-inc-spouse', v => syncIncomeAndApply(() => { state.profile.spouseIncome = Math.max(0, parseFloat(v) || 0); }));
      bindNumber('pf-inc-other', v => syncIncomeAndApply(() => { state.profile.otherAdultIncome = Math.max(0, parseFloat(v) || 0); }));
    }

    /**
     * [2026년 전년도 도시근로자 월평균 소득 계산 엔진 및 렌더링]
     */
    function getUrbanWorker100Base(hhSize) {
      const key = Math.max(3, Math.round(hhSize));
      if (key <= 8) return URBAN_WORKER_INCOME_2026[key];
      return URBAN_WORKER_INCOME_2026[8] + (key - 8) * URBAN_WORKER_EXTRA_PER_PERSON;
    }

    function getHouseholdSizeForIncome(p) {
      if (p.householdSizeOverride && p.householdSizeOverride !== 'auto') {
        return Math.max(3, parseInt(p.householdSizeOverride, 10) || 3);
      }
      const spouseCount = p.maritalStatus === 'single' ? 0 : 1;
      const raw = 1 + spouseCount + (Number(p.parents) || 0) + (Number(p.children) || 0) + (Number(p.fetusCount) || 0);
      return raw;
    }

    function calculateIncomeAnalysis(p) {
      const rawHhSize = getHouseholdSizeForIncome(p);
      const tableKey = Math.max(3, rawHhSize);
      const base100Won = getUrbanWorker100Base(tableKey);
      const divisor = p.incomeMode === 'annual' ? 12 : 1;

      const myMonthlyMan = (Number(p.myIncome) || 0) / divisor;
      const spouseMonthlyMan = p.maritalStatus === 'single' ? 0 : (Number(p.spouseIncome) || 0) / divisor;
      const otherMonthlyMan = (Number(p.otherAdultIncome) || 0) / divisor;
      const totalMonthlyMan = myMonthlyMan + spouseMonthlyMan + otherMonthlyMan;
      const totalMonthlyWon = totalMonthlyMan * 10000;
      const ratioPct = base100Won > 0 ? (totalMonthlyWon / base100Won) * 100 : 0;

      let bracket = '200';
      let bracketLabel = '160% 초과';
      let bracketTone = 'amber';
      if (ratioPct <= 100) { bracket = '100'; bracketLabel = '100% 이하 (우선공급 최유리)'; bracketTone = 'emerald'; }
      else if (ratioPct <= 120) { bracket = '120'; bracketLabel = '100% 초과 ~ 120% 이하'; bracketTone = 'blue'; }
      else if (ratioPct <= 140) { bracket = '140'; bracketLabel = '120% 초과 ~ 140% 이하'; bracketTone = 'indigo'; }
      else if (ratioPct <= 160) { bracket = '160'; bracketLabel = '140% 초과 ~ 160% 이하'; bracketTone = 'violet'; }

      return {
        rawHhSize, tableKey, base100Won,
        myMonthlyMan, spouseMonthlyMan, otherMonthlyMan,
        totalMonthlyMan, totalMonthlyWon, ratioPct,
        bracket, bracketLabel, bracketTone
      };
    }

    function renderIncomeCalculator(p) {
      const a = calculateIncomeAnalysis(p);
      const syncBadge = document.getElementById('pf-income-sync-badge');
      if (syncBadge) {
        if (state.incomeManualOverride) {
          syncBadge.textContent = '직접 선택됨';
          syncBadge.className = 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0';
        } else {
          syncBadge.textContent = '자동 계산됨';
          syncBadge.className = 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 shrink-0';
        }
      }

      const hhHint = document.getElementById('pf-inc-hh-hint');
      if (hhHint) {
        hhHint.textContent = a.rawHhSize <= 3
          ? `실제 ${a.rawHhSize}인 → '3인 이하' 기준(월 ${Math.round(a.base100Won / 10000).toLocaleString()}만원)`
          : `기준: ${a.tableKey}인 가구 (100%=월 ${Math.round(a.base100Won / 10000).toLocaleString()}만원)`;
      }

      const myHint = document.getElementById('pf-inc-my-hint');
      if (myHint) {
        myHint.textContent = p.incomeMode === 'annual'
          ? `월 환산 약 ${Math.round(a.myMonthlyMan).toLocaleString()}만원`
          : `연 환산 약 ${Math.round(a.myMonthlyMan * 12).toLocaleString()}만원`;
      }

      const spouseHint = document.getElementById('pf-inc-spouse-hint');
      if (spouseHint) {
        spouseHint.textContent = p.maritalStatus === 'single'
          ? '미혼 상태라 합산에서 제외돼요'
          : p.incomeMode === 'annual'
            ? `월 환산 약 ${Math.round(a.spouseMonthlyMan).toLocaleString()}만원`
            : `연 환산 약 ${Math.round(a.spouseMonthlyMan * 12).toLocaleString()}만원`;
      }

      const resultCard = document.getElementById('pf-inc-result-card');
      if (!resultCard) return;

      const badgeColorMap = {
        emerald: 'bg-emerald-600 text-white',
        blue: 'bg-blue-600 text-white',
        indigo: 'bg-indigo-600 text-white',
        violet: 'bg-violet-600 text-white',
        amber: 'bg-amber-500 text-white',
      };
      const barPct = Math.min(100, Math.max(2, (a.ratioPct / 200) * 100));

      resultCard.innerHTML = `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <div class="text-[11px] font-bold text-slate-500">
              ${a.rawHhSize <= 3 ? '3인 이하 통합 기준' : `${a.tableKey}인 가구 기준`} · 합산 세전 월평균 소득
            </div>
            <div class="flex flex-wrap items-baseline gap-2 mt-0.5 tabular-nums">
              <span class="text-xl sm:text-2xl font-black text-slate-900">월 ${Math.round(a.totalMonthlyMan).toLocaleString()}만원</span>
              <span class="text-xs font-extrabold text-violet-700">(= 기준선 대비 ${a.ratioPct.toFixed(1)}%)</span>
            </div>
          </div>
          <span class="self-start sm:self-center text-xs font-extrabold px-3 py-1.5 rounded-xl shrink-0 ${badgeColorMap[a.bracketTone]}">
            ${a.bracketLabel}
          </span>
        </div>

        <!-- 0% ~ 200% 소득 구간 눈금 바 -->
        <div class="space-y-1.5 pt-1 tabular-nums">
          <div class="relative h-3 rounded-full bg-slate-100 border border-slate-200 overflow-visible">
            <div class="h-full rounded-full bg-gradient-to-r from-emerald-500 via-blue-500 to-violet-600 bar-animate" style="width: ${barPct.toFixed(1)}%"></div>
            <!-- 100/120/140/160% 기준선 -->
            <div class="absolute top-0 bottom-0 w-px bg-white/90" style="left: 50%"></div>
            <div class="absolute top-0 bottom-0 w-px bg-white/90" style="left: 60%"></div>
            <div class="absolute top-0 bottom-0 w-px bg-white/90" style="left: 70%"></div>
            <div class="absolute top-0 bottom-0 w-px bg-white/90" style="left: 80%"></div>
            <!-- 내 위치 핀 -->
            <div class="absolute -top-1 w-5 h-5 -ml-2.5 rounded-full bg-slate-900 border-2 border-white shadow-md score-pin" style="left: ${barPct.toFixed(1)}%"></div>
          </div>
          <div class="relative h-4 text-[10px] font-bold text-slate-400">
            <span class="absolute left-0">0%</span>
            <span class="absolute -translate-x-1/2 text-emerald-600" style="left: 50%">100%</span>
            <span class="absolute -translate-x-1/2 text-blue-600" style="left: 60%">120%</span>
            <span class="absolute -translate-x-1/2 text-indigo-600" style="left: 70%">140%</span>
            <span class="absolute -translate-x-1/2 text-violet-600" style="left: 80%">160%</span>
            <span class="absolute right-0">200%↑</span>
          </div>
        </div>
      `;

      if (state.incomeTableOpen) {
        renderIncomeReferenceTable(a.tableKey, p.incomeBracket);
      }
    }

    function renderIncomeReferenceTable(activeHhSize, activeBracket) {
      const container = document.getElementById('income-table-container');
      if (!container) return;

      const cols = [
        { key: '100', label: '100% 이하', mult: 1.0 },
        { key: '120', label: '120% 이하', mult: 1.2 },
        { key: '140', label: '140% 이하', mult: 1.4 },
        { key: '160', label: '160% 이하', mult: 1.6 },
      ];
      const rows = [3, 4, 5, 6, 7, 8];
      const highlightedRow = Math.min(8, Math.max(3, activeHhSize));

      container.innerHTML = `
        <table class="w-full text-[11px] text-right border-collapse tabular-nums">
          <thead>
            <tr class="bg-slate-100 text-slate-700 border-b border-slate-200">
              <th class="text-left py-2.5 px-3 font-extrabold">가구원 수</th>
              ${cols.map(c => `
                <th class="py-2.5 px-3 font-extrabold ${c.key === String(activeBracket) ? 'bg-violet-100 text-violet-800' : ''}">
                  ${c.label}
                </th>
              `).join('')}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${rows.map(r => {
              const base = getUrbanWorker100Base(r);
              const isRow = (r === highlightedRow);
              return `
                <tr class="${isRow ? 'bg-violet-50/70' : 'hover:bg-slate-50'}">
                  <td class="text-left py-2 px-3 font-bold ${isRow ? 'text-violet-800' : 'text-slate-700'}">
                    ${r === 3 ? '3인 이하' : r === 8 ? '8인 가구' : `${r}인 가구`}
                    ${isRow ? '<span class="ml-1 text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-violet-600 text-white">내 가구</span>' : ''}
                  </td>
                  ${cols.map(c => {
                    const won = Math.round(base * c.mult);
                    const man = Math.round(won / 10000);
                    const isCell = isRow && c.key === String(activeBracket);
                    return `
                      <td class="py-2 px-3 ${isCell ? 'bg-violet-600 text-white font-extrabold rounded-md' : isRow ? 'text-slate-900 font-bold' : 'text-slate-600'}">
                        월 ${man.toLocaleString()}만
                        <span class="block text-[9px] ${isCell ? 'text-violet-100' : 'text-slate-400'}">(연 ${Math.round(man * 12).toLocaleString()}만)</span>
                      </td>
                    `;
                  }).join('')}
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      `;
    }

    /**
     * [2026년 최신 청약 가점(84점) · 특별공급 · 다자녀 배점(100점) 계산 엔진]
     */
    function validateScoringProfile(p) {
      const isHomelessMissing = (p.isHomeless !== true && p.isHomeless !== false);
      const ageNum = (p.age === '' || p.age === null || p.age === undefined) ? NaN : Number(p.age);
      const ageMissing = (p.isHomeless === true) && (isNaN(ageNum) || ageNum < 18);
      const isUnder30Single = (p.isHomeless === true && p.maritalStatus === 'single' && !isNaN(ageNum) && ageNum >= 18 && ageNum < 30);
      const homelessYearsMissing = (p.isHomeless === true) && !isUnder30Single && (p.homelessYears === '' || p.homelessYears === null || p.homelessYears === undefined);
      const card1Missing = isHomelessMissing || ageMissing || homelessYearsMissing;

      const maritalMissing = !['single', 'newlywed', 'married'].includes(p.maritalStatus);
      const card2Missing = maritalMissing;

      const subMissing = (p.subBracket === '' || p.subBracket === null || p.subBracket === undefined);
      const card3Missing = subMissing;

      const missingList = [];
      if (isHomelessMissing) missingList.push({ id: 'pf-isHomeless', label: '주택 소유 여부' });
      if (ageMissing) missingList.push({ id: 'pf-age', label: '신청자 만 나이' });
      if (homelessYearsMissing) missingList.push({ id: 'pf-homelessYears', label: '무주택 인정 기간' });
      if (maritalMissing) missingList.push({ id: 'pf-marital-group', label: '혼인 상태(부양가족)' });
      if (subMissing) missingList.push({ id: 'pf-subBracket', label: '청약통장 가입기간' });

      return {
        isHomelessMissing,
        ageMissing,
        homelessYearsMissing,
        maritalMissing,
        subMissing,
        card1Missing,
        card2Missing,
        card3Missing,
        missingCards: (card1Missing ? 1 : 0) + (card2Missing ? 1 : 0) + (card3Missing ? 1 : 0),
        missingList,
        firstMissingId: missingList[0]?.id || 'pf-isHomeless',
        isComplete: !card1Missing && !card2Missing && !card3Missing,
      };
    }

    function calculateSubscriptionScores(p) {
      const v = validateScoringProfile(p);
      const ageNum = (p.age === '' || p.age === null || p.age === undefined) ? 0 : (Number(p.age) || 0);

      // ① 무주택 기간 (최대 32점)
      let homelessScore = 0;
      let homelessReason = '';
      if (v.card1Missing) {
        homelessScore = 0;
        homelessReason = '주택 소유 여부 · 나이 · 무주택 인정 기간을 선택해 주세요.';
      } else if (p.isHomeless === false) {
        homelessScore = 0;
        homelessReason = '유주택자는 무주택 가점(0점)이며, 가점제 대신 비규제 추첨제 위주로 도전할 수 있습니다.';
      } else if (p.maritalStatus === 'single' && ageNum < 30) {
        homelessScore = 0;
        homelessReason = '만 30세 미만 미혼자는 무주택 기간이 0점으로 산정됩니다.';
      } else {
        const hy = Number(p.homelessYears) || 0;
        homelessScore = Math.min(32, hy * 2 + 2);
        homelessReason = hy >= 15
          ? '무주택 기간 15년 이상으로 만점(32점)을 달성했어요!'
          : `1년 늘어날 때마다 +2점씩 상승합니다 (만점까지 ${15 - hy}년 남음).`;
      }

      // ② 부양가족 수 (최대 35점, 본인 제외)
      const spouseCount = (p.maritalStatus === 'newlywed' || p.maritalStatus === 'married') ? 1 : 0;
      const parentsInput = Number(p.parents) || 0;
      const recognizedParents = p.isHead ? parentsInput : 0;
      const childrenCount = Number(p.children) || 0;
      const totalDependents = spouseCount + recognizedParents + childrenCount;
      const depScore = v.card2Missing ? 0 : Math.min(35, 5 + totalDependents * 5);

      // ③ 청약통장 가입기간 (최대 17점, 미가입=0점, 배우자 합산 최대 +3점)
      let mySubScore = 0;
      let subMonthsEst = 0;
      if (!v.card3Missing) {
        const sb = Number(p.subBracket);
        if (sb < 0) { mySubScore = 0; subMonthsEst = 0; }
        else if (sb === 0) { mySubScore = 1; subMonthsEst = 3; }
        else if (sb === 0.5) { mySubScore = 2; subMonthsEst = 9; }
        else if (sb >= 15) { mySubScore = 17; subMonthsEst = 180; }
        else {
          mySubScore = Math.min(17, Math.floor(sb) + 2);
          subMonthsEst = Math.floor(sb) * 12 + 6;
        }
      }
      const spouseBonus = (p.maritalStatus === 'newlywed' || p.maritalStatus === 'married')
        ? Math.min(3, Math.max(0, Number(p.spouseSubYears) || 0))
        : 0;
      const subScore = v.card3Missing ? 0 : Math.min(17, mySubScore + spouseBonus);

      // 총점 (필수 미입력 또는 유주택자는 0점)
      const gajeomEligible = Boolean(v.isComplete && p.isHomeless === true && !p.recentWin);
      const rawSum = homelessScore + depScore + subScore;
      const totalScore = (v.isComplete && p.isHomeless === true) ? rawSum : 0;

      // 특별공급 가능 트랙
      const minorChildrenWithFetus = childrenCount + (Number(p.fetusCount) || 0);
      const isHomelessTrue = p.isHomeless === true;
      const specialTracks = {
        firstHome: Boolean(isHomelessTrue && p.firstHome && p.incomeTax5y && subMonthsEst >= 6),
        newborn: Boolean(isHomelessTrue && p.hasNewborn && subMonthsEst >= 6),
        newlywed: Boolean(isHomelessTrue && p.maritalStatus === 'newlywed' && subMonthsEst >= 6),
        multichild: Boolean(isHomelessTrue && minorChildrenWithFetus >= 2 && subMonthsEst >= 6),
        oldParent: Boolean(isHomelessTrue && p.oldParent && p.isHead && subMonthsEst >= 6),
        agencyRec: Boolean(isHomelessTrue && p.agencyRec),
      };

      return {
        homelessScore,
        homelessReason,
        spouseCount,
        parentsInput,
        recognizedParents,
        childrenCount,
        totalDependents,
        depScore,
        mySubScore,
        spouseBonus,
        subScore,
        subMonthsEst,
        rawSum,
        totalScore,
        gajeomEligible,
        specialTracks,
        validation: v,
        isComplete: v.isComplete,
      };
    }

    /**
     * [헤더 우측 2P 점수 배지 실시간 갱신]
     */
    function updateHeaderScorePill() {
      const pill = document.getElementById('nav-score-pill');
      const mPill = document.getElementById('mnav-score-pill');
      const sc = calculateSubscriptionScores(state.profile);
      const txt = !sc.isComplete
        ? '미입력'
        : state.profile.isHomeless === false
          ? '추첨전용'
          : `${sc.totalScore}점`;
      const toneCls = !sc.isComplete
        ? 'bg-rose-500/25 text-rose-300 border border-rose-400/50'
        : state.profile.isHomeless === false
          ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
          : sc.totalScore >= 65
            ? 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/30'
            : sc.totalScore >= 45
              ? 'bg-sky-400/20 text-sky-300 border border-sky-400/30'
              : 'bg-slate-700 text-slate-200 border border-slate-600';
      const isProfileActive = state.currentPage === 'profile';
      if (pill) {
        pill.textContent = txt;
        pill.className = isProfileActive
          ? (!sc.isComplete
              ? 'inline-flex px-1.5 py-0.5 rounded-full text-[10px] font-black tabular-nums bg-rose-600 text-white border border-rose-400'
              : 'inline-flex px-1.5 py-0.5 rounded-full text-[10px] font-black tabular-nums bg-slate-950/20 text-slate-950 border border-slate-950/20')
          : `inline-flex px-1.5 py-0.5 rounded-full text-[10px] font-black tabular-nums ${toneCls}`;
      }
      if (mPill) {
        mPill.textContent = txt;
        mPill.className = isProfileActive
          ? (!sc.isComplete
              ? 'not-italic text-[9px] px-1 rounded tabular-nums bg-rose-600 text-white'
              : 'not-italic text-[9px] px-1 rounded tabular-nums bg-slate-950/20 text-slate-950')
          : `not-italic text-[9px] px-1 rounded tabular-nums ${toneCls}`;
      }
    }


    function openOnboardingModal(prefillFromCurrent = true) {
      const modal = document.getElementById('onboarding-setup-modal');
      if (!modal) return;
      const p = state.profile;
      const rp = state.rentalProfile;
      const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
      const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = Boolean(v); };

      if (prefillFromCurrent) {
        setVal('ob-isHomeless', p.isHomeless === '' ? '' : String(p.isHomeless));
        setVal('ob-age', p.age === '' ? '' : p.age);
        setVal('ob-homelessYears', p.homelessYears === '' ? '' : String(p.homelessYears));
        setVal('ob-maritalStatus', p.maritalStatus || '');
        setVal('ob-parents', p.parents || 0);
        setVal('ob-children', p.children || 0);
        setVal('ob-subBracket', p.subBracket === '' ? '' : String(p.subBracket));
        setVal('ob-region', p.region || '');
        setVal('ob-deposit', p.deposit === '' ? '' : p.deposit);
        setVal('ob-cash', p.cash === '' ? '' : p.cash);
        setChk('ob-isHead', p.isHead);
        setChk('ob-firstHome', p.firstHome);
        setChk('ob-incomeTax5y', p.incomeTax5y);
        setChk('ob-hasNewborn', p.hasNewborn);
        setChk('ob-oldParent', p.oldParent);
        setChk('ob-agencyRec', p.agencyRec);
        setVal('ob-rentalTier', rp.tier || 'youth');
        setVal('ob-hhSize', String(Math.min(5, Math.max(1, Number(rp.hhSize) || 1))));
        setVal('ob-monthlyIncome', rp.monthlyIncomeMan || '');
        setVal('ob-incomeBracket', p.incomeBracket === '' ? '' : String(p.incomeBracket));
        const curAsset = (Number(rp.assetRealEstate) || 0) + (Number(rp.assetFinancial) || 0) - (Number(rp.assetDebt) || 0);
        setVal('ob-totalAsset', curAsset > 0 ? curAsset : '');
        setChk('ob-hasCar', rp.hasCar);
        setVal('ob-carValue', rp.hasCar ? (rp.carValue || 0) : '');
        const carEl = document.getElementById('ob-carValue');
        if (carEl) carEl.disabled = !rp.hasCar;
      }

      setOnboardingStep(1);
      updateOnboardingPreview();
      modal.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    }

    function closeOnboardingModal() {
      const modal = document.getElementById('onboarding-setup-modal');
      if (modal) modal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }

    function skipOnboardingModal() {
      try { localStorage.setItem(ONBOARDING_DONE_KEY, 'true'); } catch (err) {}
      closeOnboardingModal();
      showToast('나중에 2P [내 자격·가점] 탭에서 언제든 입력할 수 있어요!');
    }

    function setOnboardingStep(step) {
      onboardingStep = Math.max(1, Math.min(3, Number(step) || 1));
      [1, 2, 3].forEach(n => {
        const panel = document.getElementById(`ob-step-${n}`);
        const tab = document.getElementById(`ob-tab-${n}`);
        if (panel) panel.classList.toggle('hidden', n !== onboardingStep);
        if (tab) {
          tab.className = n === onboardingStep
            ? 'py-2 px-2 rounded-xl border border-emerald-400 bg-emerald-600 text-white text-[11px] sm:text-xs font-extrabold transition'
            : 'py-2 px-2 rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-slate-900 text-[11px] sm:text-xs font-bold transition';
        }
      });
      const prevBtn = document.getElementById('ob-prev-btn');
      const nextBtn = document.getElementById('ob-next-btn');
      if (prevBtn) prevBtn.classList.toggle('hidden', onboardingStep === 1);
      if (nextBtn) nextBtn.classList.toggle('hidden', onboardingStep === 3);
    }

    function stepOnboarding(delta) { setOnboardingStep(onboardingStep + delta); }

    function updateOnboardingPreview() {
      const pill = document.getElementById('ob-live-score-pill');
      if (!pill) return;
      const getVal = id => { const el = document.getElementById(id); return el ? el.value : ''; };
      const tmp = { ...state.profile };
      const rawH = getVal('ob-isHomeless');
      tmp.isHomeless = rawH === '' ? '' : rawH === 'true';
      const rawAge = getVal('ob-age');
      tmp.age = rawAge === '' ? '' : Number(rawAge);
      const rawHy = getVal('ob-homelessYears');
      tmp.homelessYears = rawHy === '' ? '' : Number(rawHy);
      tmp.maritalStatus = getVal('ob-maritalStatus') || '';
      tmp.parents = Math.max(0, parseInt(getVal('ob-parents'), 10) || 0);
      tmp.children = Math.max(0, parseInt(getVal('ob-children'), 10) || 0);
      const rawSb = getVal('ob-subBracket');
      tmp.subBracket = rawSb === '' ? '' : Number(rawSb);
      tmp.isHead = Boolean(document.getElementById('ob-isHead')?.checked);

      const sc = calculateSubscriptionScores(tmp);
      if (!sc.isComplete) pill.textContent = '필수 항목 선택 중';
      else if (tmp.isHomeless === false) pill.textContent = '유주택 · 추첨제 대상';
      else pill.textContent = `예상 가점 ${sc.totalScore} / 84점`;
    }

    function completeOnboardingModal() {
      const getVal = id => { const el = document.getElementById(id); return el ? el.value : ''; };
      const getChk = id => Boolean(document.getElementById(id)?.checked);

      const p = state.profile;
      const rawH = getVal('ob-isHomeless');
      if (rawH !== '') p.isHomeless = rawH === 'true';
      const rawAge = getVal('ob-age');
      if (rawAge !== '') p.age = Math.max(18, Math.min(90, parseInt(rawAge, 10) || 18));
      const rawHy = getVal('ob-homelessYears');
      if (rawHy !== '') p.homelessYears = Number(rawHy);
      const rawMs = getVal('ob-maritalStatus');
      if (rawMs !== '') p.maritalStatus = rawMs;
      p.parents = Math.max(0, Math.min(4, parseInt(getVal('ob-parents'), 10) || 0));
      p.children = Math.max(0, Math.min(6, parseInt(getVal('ob-children'), 10) || 0));
      const rawSb = getVal('ob-subBracket');
      if (rawSb !== '') p.subBracket = Number(rawSb);
      const rawReg = getVal('ob-region');
      if (rawReg !== '') p.region = rawReg;
      const rawDep = getVal('ob-deposit');
      if (rawDep !== '') p.deposit = Math.max(0, parseInt(rawDep, 10) || 0);
      const rawCash = getVal('ob-cash');
      if (rawCash !== '') p.cash = Math.max(0, parseInt(rawCash, 10) || 0);

      p.isHead = getChk('ob-isHead');
      p.firstHome = getChk('ob-firstHome');
      p.incomeTax5y = getChk('ob-incomeTax5y');
      p.hasNewborn = getChk('ob-hasNewborn');
      p.oldParent = getChk('ob-oldParent');
      p.agencyRec = getChk('ob-agencyRec');

      const rp = state.rentalProfile;
      const rTier = getVal('ob-rentalTier');
      if (rTier) rp.tier = rTier;
      if (p.age !== '') rp.age = Number(p.age);
      if (p.isHomeless !== '') {
        rp.selfHomeless = p.isHomeless === true;
        rp.hhHomeless = p.isHomeless === true;
      }
      if (p.region) rp.region = p.region;
      if (p.cash !== '') rp.cash = Number(p.cash);
      const hhVal = parseInt(getVal('ob-hhSize'), 10);
      if (hhVal >= 1) rp.hhSize = hhVal;

      const monthlyIncVal = parseInt(getVal('ob-monthlyIncome'), 10);
      if (!isNaN(monthlyIncVal) && monthlyIncVal > 0) {
        rp.monthlyIncomeMan = monthlyIncVal;
        p.incomeMode = 'monthly';
        p.myIncome = monthlyIncVal;
        p.spouseIncome = 0;
        p.otherAdultIncome = 0;
        const rawIb = getVal('ob-incomeBracket');
        if (rawIb !== '') {
          p.incomeBracket = Number(rawIb);
          state.incomeManualOverride = true;
        } else {
          state.incomeManualOverride = false;
          syncAutoIncomeBracket();
        }
      } else {
        const rawIb = getVal('ob-incomeBracket');
        if (rawIb !== '') {
          p.incomeBracket = Number(rawIb);
          state.incomeManualOverride = true;
        }
      }

      const rawAsset = parseInt(getVal('ob-totalAsset'), 10);
      if (!isNaN(rawAsset) && rawAsset >= 0) {
        rp.assetRealEstate = 0;
        rp.assetFinancial = rawAsset;
        rp.assetDebt = 0;
      }
      rp.hasCar = getChk('ob-hasCar');
      rp.carValue = rp.hasCar ? Math.max(0, parseInt(getVal('ob-carValue'), 10) || 0) : 0;

      saveProfile();
      saveRentalProfile();
      try { localStorage.setItem(ONBOARDING_DONE_KEY, 'true'); } catch (err) {}

      syncProfileInputs();
      syncRentalInputs();
      syncQuickBudgetInputs();
      updateHeaderScorePill();
      renderPage2();
      renderPage2Rental();
      closeOnboardingModal();
      goToPage('calendar');
      renderAll();

      const sc = calculateSubscriptionScores(state.profile);
      const msg = sc.isComplete
        ? (state.profile.isHomeless === false
            ? '입력 완료! 2P에 저장됐으며 1P에서 내 조건(유주택·추첨제) 기준으로 바로 판독돼요.'
            : `입력 완료! 내 가점(${sc.totalScore}점)·특공·임대 조건이 2P에 저장됐고 1P에 바로 적용됐어요.`)
        : '입력값이 2P에 저장됐어요! 나머지 항목은 2P [내 자격·가점]에서 언제든 보완할 수 있어요.';
      showToast(msg, 'blue');
    }

    function updateCompareHeaderBadge() {
      const btn = document.getElementById('header-compare-btn');
      const cntEl = document.getElementById('header-compare-count');
      const listBtn = document.getElementById('list-compare-trigger-btn');
      const n = compareIds.size;
      const bmCnt = state.bookmarks ? state.bookmarks.size : 0;
      const show = n > 0 || bmCnt >= 2;
      if (btn) btn.classList.toggle('hidden', !show);
      if (cntEl) cntEl.textContent = n > 0 ? String(n) : `${Math.min(3, bmCnt)}`;
      if (listBtn) {
        listBtn.classList.toggle('hidden', !show);
        listBtn.textContent = n > 0 ? `⚖️ 선택 비교 (${n}/3)` : `⚖️ 관심 비교 (${Math.min(3, bmCnt)})`;
      }
    }

    function toggleCompareAnnouncement(annId, ev) {
      if (ev) ev.stopPropagation();
      if (compareIds.has(annId)) {
        compareIds.delete(annId);
        showToast('비교 목록에서 제외했어요.');
      } else {
        if (compareIds.size >= 3) {
          showToast('최대 3개 단지까지 나란히 비교할 수 있어요. 기존 단지를 빼고 추가해 주세요.', 'amber');
          return;
        }
        compareIds.add(annId);
        const ann = findAnyAnnouncement(annId);
        showToast(`[${ann ? ann.shortName : '단지'}] 비교함에 담았어요 (${compareIds.size}/3)`, 'blue');
      }
      updateCompareHeaderBadge();
      renderAll();
    }

    function clearCompareList() {
      compareIds.clear();
      updateCompareHeaderBadge();
      closeCompareModal();
      renderAll();
      showToast('비교 목록을 비웠어요.');
    }

    function openCompareModal() {
      const modal = document.getElementById('compare-modal');
      const body = document.getElementById('compare-modal-body');
      if (!modal || !body) return;

      let targetIds = Array.from(compareIds).filter(id => findAnyAnnouncement(id));
      if (targetIds.length < 2 && state.bookmarks && state.bookmarks.size >= 2) {
        targetIds = Array.from(state.bookmarks).filter(id => findAnyAnnouncement(id)).slice(0, 3);
      }
      if (targetIds.length < 2) {
        showToast('관심(★) 또는 [비교] 버튼을 눌러 2~3개 단지를 먼저 담아주세요!', 'amber');
        return;
      }

      const items = targetIds.map(id => {
        const ann = findAnyAnnouncement(id);
        const isRental = ann.supplyKind === 'rental';
        const diag = getAnnouncementDiagnosisAny(ann);
        const cr = getCashReadinessForAnnouncement(ann);
        let monthlyPayTxt = '-';
        let needCashTxt = cr.minDownManwon > 0 ? formatManwonReadable(cr.minDownManwon) : '공고문 확인';
        if (!isRental && typeof calculateContractRoadmap === 'function') {
          try {
            const sc = calculateSubscriptionScores(state.profile);
            const rm = calculateContractRoadmap(ann, 0, state.profile, sc);
            monthlyPayTxt = rm.loanAmount > 0 ? `월 약 ${Math.round(rm.monthlyLoanPayment).toLocaleString()}만` : '대출 없음/전세';
            needCashTxt = `계약금 ${formatManwonReadable(rm.downPayment)} / 입주 ${formatManwonReadable(rm.totalCashNeeded)}`;
          } catch (e) {}
        }
        let gradeSummary = '지도에서 확인';
        let infraSummary = '-';
        if (!isRental && typeof computeLocationGradesForAnn === 'function') {
          const g = computeLocationGradesForAnn(ann);
          if (g) {
            gradeSummary = `직장 ${g.work.grade} · 교통 ${g.transit.grade} · 학군 ${g.school.grade} · 환경 ${g.env.grade}`;
            infraSummary = g.infraOneLine || '-';
          }
        }
        const nextSch = ann.schedules.find(s => s.date >= TODAY_STR && s.phase !== 'winner') || ann.schedules[ann.schedules.length - 1];
        return { ann, isRental, diag, cr, monthlyPayTxt, needCashTxt, gradeSummary, infraSummary, nextSch };
      });

      const codeBadge = code => code === 'GO' ? 'bg-emerald-600 text-white' : code === 'WARN' ? 'bg-amber-500 text-white' : 'bg-rose-600 text-white';

      body.innerHTML = `
        <div class="overflow-x-auto rounded-2xl border border-slate-200">
          <table class="w-full text-xs text-left border-collapse min-w-[540px]">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200">
                <th class="py-3 px-3.5 font-extrabold text-slate-500 w-28">비교 항목</th>
                ${items.map(it => `
                  <th class="py-3 px-3.5 align-top">
                    <div class="flex items-start justify-between gap-1.5">
                      <div class="min-w-0">
                        <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700">${it.ann.region} · ${it.isRental ? it.ann.rentalType : it.ann.supplyCategory.split('·')[0]}</span>
                        <div class="text-sm font-black text-slate-900 mt-1 leading-snug">${escapeHtml(it.ann.name)}</div>
                      </div>
                      <button type="button" onclick="toggleCompareAnnouncement('${it.ann.id}'); openCompareModal();" class="text-[10px] text-slate-400 hover:text-rose-500 shrink-0" title="비교에서 제외">✕</button>
                    </div>
                  </th>
                `).join('')}
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 tabular-nums">
              <tr><td class="py-2.5 px-3.5 font-extrabold text-slate-500 bg-slate-50/50">분양가 / 조건</td>${items.map(it => `<td class="py-2.5 px-3.5 font-extrabold text-emerald-600">${escapeHtml(it.ann.priceHeadline)}</td>`).join('')}</tr>
              <tr><td class="py-2.5 px-3.5 font-extrabold text-slate-500 bg-slate-50/50">계약금 · 자금</td>${items.map(it => `<td class="py-2.5 px-3.5 font-semibold text-slate-800">${escapeHtml(it.needCashTxt)}</td>`).join('')}</tr>
              <tr><td class="py-2.5 px-3.5 font-extrabold text-slate-500 bg-slate-50/50">입주 예정</td>${items.map(it => `<td class="py-2.5 px-3.5 font-semibold text-slate-700">${escapeHtml(it.ann.moveIn || '공고문 확인')}</td>`).join('')}</tr>
              <tr><td class="py-2.5 px-3.5 font-extrabold text-slate-500 bg-slate-50/50">주요 일정</td>${items.map(it => `<td class="py-2.5 px-3.5 font-semibold text-slate-700">${it.nextSch ? `${PHASES[it.nextSch.phase]?.label || ''} ${formatMonthDay(it.nextSch.date)}` : '-'}</td>`).join('')}</tr>
              <tr><td class="py-2.5 px-3.5 font-extrabold text-slate-500 bg-slate-50/50">내 자격 판정</td>${items.map(it => `<td class="py-2.5 px-3.5 space-y-1"><span class="inline-block text-[10px] font-black px-2 py-0.5 rounded-full ${codeBadge(it.diag.overall.code)}">${it.diag.overall.shortLabel}</span><div class="text-[11px] text-slate-500 leading-snug">${escapeHtml(it.diag.overall.shortSummary)}</div></td>`).join('')}</tr>
              <tr><td class="py-2.5 px-3.5 font-extrabold text-slate-500 bg-slate-50/50">예상 월 원리금</td>${items.map(it => `<td class="py-2.5 px-3.5 font-bold text-slate-800">${escapeHtml(it.monthlyPayTxt)}</td>`).join('')}</tr>
              <tr><td class="py-2.5 px-3.5 font-extrabold text-slate-500 bg-slate-50/50">입지 등급 (A~D)</td>${items.map(it => `<td class="py-2.5 px-3.5 space-y-0.5"><div class="font-extrabold text-slate-900">${escapeHtml(it.gradeSummary)}</div><div class="text-[10.5px] text-slate-500">${escapeHtml(it.infraSummary)}</div></td>`).join('')}</tr>
              <tr><td class="py-3 px-3.5 font-extrabold text-slate-500 bg-slate-50/50">바로가기</td>${items.map(it => `<td class="py-3 px-3.5"><div class="flex flex-wrap gap-1.5"><button type="button" onclick="closeCompareModal(); ${it.isRental ? `openPage2RentalForAnnouncement('${it.ann.id}')` : `openPage2ForAnnouncement('${it.ann.id}')`}" class="px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] font-bold">2P 판독</button>${!it.isRental ? `<button type="button" onclick="closeCompareModal(); openPage3ForAnnouncement('${it.ann.id}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-extrabold">3P 자금</button>` : ''}</div></td>`).join('')}</tr>
            </tbody>
          </table>
        </div>
      `;

      modal.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    }

    function closeCompareModal() {
      const modal = document.getElementById('compare-modal');
      if (modal) modal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }

    function downloadAnnouncementICS(annId) {
      const ann = findAnyAnnouncement(annId);
      if (!ann || !Array.isArray(ann.schedules) || ann.schedules.length === 0) {
        showToast('등록할 청약 일정이 없어요.', 'amber');
        return;
      }
      const escIcs = s => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
      const nextDayStr = ymd => {
        const [y, m, d] = ymd.split('-').map(Number);
        const dt = new Date(Date.UTC(y, m - 1, d + 1));
        return `${dt.getUTCFullYear()}${pad2(dt.getUTCMonth() + 1)}${pad2(dt.getUTCDate())}`;
      };
      const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

      const events = ann.schedules.map((sch, idx) => {
        const pLabel = PHASES[sch.phase]?.label || sch.phase;
        const dtStart = sch.date.replace(/-/g, '');
        const dtEnd = nextDayStr(sch.date);
        const uid = `passhome-${ann.id}-${sch.phase}-${idx}@passhome.kr`;
        const desc = `${ann.name} (${ann.priceHeadline})\\n${sch.note}\\n원문: ${ann.sourceUrl || 'https://www.applyhome.co.kr'}`;
        return [
          'BEGIN:VEVENT', `UID:${uid}`, `DTSTAMP:${stamp}`,
          `DTSTART;VALUE=DATE:${dtStart}`, `DTEND;VALUE=DATE:${dtEnd}`,
          `SUMMARY:[패스홈 ${pLabel}] ${escIcs(ann.shortName || ann.name)}`,
          `LOCATION:${escIcs(ann.district || ann.region)}`,
          `DESCRIPTION:${escIcs(desc)}`,
          'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY',
          `DESCRIPTION:내일 [${pLabel}] ${escIcs(ann.shortName || ann.name)} 일정이 있습니다.`,
          'END:VALARM', 'END:VEVENT'
        ].join('\r\n');
      });

      const icsContent = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PassHome//Cheongyak Calendar//KO', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', ...events, 'END:VCALENDAR'].join('\r\n') + '\r\n';
      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const safeName = (ann.shortName || ann.id).replace(/[^0-9a-zA-Z가-힣_-]/g, '_');
      a.href = url;
      a.download = `패스홈_${safeName}_일정.ics`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(`[${ann.shortName}] 일정 파일(.ics)을 저장했어요! 열면 스마트폰·PC 캘린더에 자동 등록됩니다.`, 'blue');
    }

    function openIneligibilityCheckModal(annId) {
      const modal = document.getElementById('ineligibility-check-modal');
      const listEl = document.getElementById('inelig-checklist-items');
      const nameEl = document.getElementById('inelig-target-name');
      const linkEl = document.getElementById('inelig-go-official-link');
      if (!modal || !listEl) return;

      const ann = findAnyAnnouncement(annId);
      const isRental = ann && ann.supplyKind === 'rental';
      if (nameEl) nameEl.textContent = ann ? `${ann.name} (${ann.priceHeadline})` : '청약 신청 전 필수 자가점검';
      if (linkEl) linkEl.href = (ann && ann.sourceUrl) ? ann.sourceUrl : (isRental ? 'https://apply.lh.or.kr' : 'https://www.applyhome.co.kr');

      const steps = isRental
        ? [
            { title: '1. 무주택 세대구성원 확인', desc: '행복주택 대학생·청년은 본인 무주택, 그 외(국민·통합·신혼·장기전세)는 세대원 전원(분리세대 배우자 포함) 무주택인지 확인했어요.' },
            { title: '2. 세전 월평균 소득 범위 확인', desc: '건강보험 평균 보수월액(상여 포함 세전) 기준이며, 계층별 세대원 소득 합산 여부를 확인했어요.' },
            { title: '3. 총자산 · 차량기준가액 확인', desc: '자동차는 할부 잔액을 차감하지 않으며 보험개발원 차량기준가액 기준(4,542만원 이하, 대학생 소유 불가)을 확인했어요.' },
            { title: '4. 거주지 · 직장 1순위 증빙 준비', desc: '주민등록 초본 또는 직장·학교 1순위 증빙(재직증명서·사업자등록증 등) 발급 가능 여부를 확인했어요.' },
            { title: '5. 공고문 원문 계약금 · 전환조건 확인', desc: '모집공고 원문에서 기본 보증금, 계약금 비율, 보증금 전환 한도와 서류 제출일을 직접 확인했어요.' },
          ]
        : [
            { title: '1. 청약 예치금 전날 입금 완료', desc: '모집공고일 당일이 아니라 전날까지 거주지 기준 예치금(서울·부산 300만 / 광역시 250만 / 기타 200만)을 입금해 두었어요.' },
            { title: '2. 배우자(분리세대 포함) · 세대원 무주택 확인', desc: '주민등록이 따로 되어 있는 배우자와 동거 직계존속의 주택·분양권·소형저가주택 보유 여부를 확인했어요.' },
            { title: '3. 세대원 중복청약 · 부부 중복청약 규정 확인', desc: '부부 각자 청약은 허용되지만(당첨 시 선접수 유효), 동일인 중복 또는 세대주만 가능한 투기과열지구 제한을 확인했어요.' },
            { title: '4. 과거 2년 가점 당첨 · 재당첨 제한 확인', desc: '최근 2년 내 가점제 당첨 이력과 과거 분상제·투기과열 당첨에 따른 재당첨 제한 기간(7~10년) 만료를 확인했어요.' },
            { title: '5. 초본상 해당지역 계속 거주기간 확인', desc: '당해(해당지역) 우선공급 신청 시 주민등록 초본 기준 계속 거주기간(서울·투기과열 2년 등)을 충족하는지 확인했어요.' },
          ];

      listEl.innerHTML = steps.map(st => `
        <label class="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50 hover:border-emerald-300 cursor-pointer transition">
          <input type="checkbox" class="inelig-step-chk w-4 h-4 mt-0.5 rounded accent-emerald-600 shrink-0" onchange="updateIneligibilityProgress()" />
          <div class="space-y-0.5">
            <div class="font-extrabold text-slate-900">${st.title}</div>
            <div class="text-[11px] text-slate-500 leading-snug">${st.desc}</div>
          </div>
        </label>
      `).join('');

      updateIneligibilityProgress();
      modal.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    }

    function updateIneligibilityProgress() {
      const chks = Array.from(document.querySelectorAll('.inelig-step-chk'));
      const done = chks.filter(c => c.checked).length;
      const total = chks.length || 5;
      const txt = document.getElementById('inelig-progress-text');
      const bar = document.getElementById('inelig-progress-bar');
      if (txt) txt.textContent = done === total ? `${done} / ${total} 모두 확인 완료 ✓` : `${done} / ${total} 확인됨`;
      if (bar) bar.style.width = `${Math.round((done / total) * 100)}%`;
    }

    function closeIneligibilityCheckModal() {
      const modal = document.getElementById('ineligibility-check-modal');
      if (modal) modal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }

    function openGradeGuideModal() {
      const modal = document.getElementById('grade-guide-modal');
      if (!modal) return;
      modal.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    }

    function closeGradeGuideModal() {
      const modal = document.getElementById('grade-guide-modal');
      if (modal) modal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }
