    /**
     * [1페이지: 지역/단계/지원가능 필터 바 및 북마크 카운트 렌더링]
     */
    function renderFilters(filteredAnns, filteredEvents) {
      // 공급 유형 필터 버튼 상태
      ['all', 'sale', 'rental'].forEach(t => {
        const el = document.getElementById(`supply-btn-${t}`);
        if (!el) return;
        const active = state.supplyTypeFilter === t;
        if (active) {
          el.className = t === 'rental'
            ? 'px-3 py-1.5 rounded-lg text-xs font-extrabold transition whitespace-nowrap bg-cyan-600 text-white shadow-xs'
            : 'px-3 py-1.5 rounded-lg text-xs font-extrabold transition whitespace-nowrap bg-white text-blue-700 shadow-xs';
        } else {
          el.className = 'px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap text-slate-600 hover:text-slate-900';
        }
      });

      // 관심 카운트 & 토글 버튼 스타일
      const bmCount = document.getElementById('bookmark-count');
      const bmBtn = document.getElementById('bookmark-only-btn');
      const bmIcon = document.getElementById('bookmark-only-icon');
      if (bmCount) bmCount.textContent = state.bookmarks.size;
      if (bmBtn && bmIcon) {
        if (state.bookmarkOnly) {
          bmBtn.className = 'inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-amber-400/80 bg-amber-400/20 text-xs font-bold text-amber-200 transition';
          bmIcon.setAttribute('fill', 'currentColor');
          bmIcon.className = 'w-4 h-4 text-amber-400';
          if (bmCount) bmCount.className = 'tabular-nums text-[11px] font-extrabold text-amber-200';
        } else {
          bmBtn.className = 'inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-slate-700 bg-slate-800/80 text-xs font-bold text-slate-200 hover:bg-slate-800 hover:border-slate-600 transition';
          bmIcon.setAttribute('fill', 'none');
          bmIcon.className = 'w-4 h-4 text-slate-400';
          if (bmCount) bmCount.className = 'tabular-nums text-[11px] font-extrabold text-slate-200';
        }
      }

      // 권역 프리셋 활성 상태 판별
      const selArr = [...state.selectedRegions].sort().join(',');
      const capitalArr = ['서울', '경기', '인천'].sort().join(',');
      const sgArr = ['서울', '경기'].sort().join(',');
      const nonCapArr = REGIONS.filter(r => r.group === 'noncapital').map(r => r.id).sort().join(',');

      const setPresetStyle = (id, active) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.className = active
          ? 'px-2.5 py-1.5 rounded-xl border text-xs font-bold transition whitespace-nowrap filter-chip-active'
          : 'px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 text-xs font-bold transition whitespace-nowrap';
      };
      setPresetStyle('preset-all', state.selectedRegions.size === 0);
      setPresetStyle('preset-capital', selArr === capitalArr);
      setPresetStyle('preset-seoul-gyeonggi', selArr === sgArr);
      setPresetStyle('preset-noncapital', selArr === nonCapArr);

      // 상세 필터 활성 개수 배지 갱신 (개별 지역 선택 + 다중 일정 단계 선택 개수)
      const advBadge = document.getElementById('advanced-filter-badge');
      if (advBadge) {
        const advCount = state.selectedRegions.size + state.selectedPhases.size;
        advBadge.textContent = String(advCount);
        advBadge.classList.toggle('hidden', advCount === 0);
      }

      // 개별 지역 칩
      const regionChipsEl = document.getElementById('region-chips');
      if (regionChipsEl) {
        regionChipsEl.innerHTML = REGIONS.map(r => {
          const active = state.selectedRegions.has(r.id);
          return `
            <button
              onclick="toggleRegion('${r.id}')"
              class="px-2.5 py-1 rounded-lg border text-xs font-bold transition whitespace-nowrap ${
                active
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-700'
              }"
            >
              ${r.label}
            </button>
          `;
        }).join('');
      }

      // 일정 단계 필터 칩 (복수 선택 지원 · 발표단계는 토글 ON일 때만 노출)
      const phaseChipsEl = document.getElementById('phase-chips');
      if (phaseChipsEl) {
        const visiblePhases = Object.values(PHASES).filter(ph => ph.id !== 'winner' || state.showWinnerPhase);
        const phaseOptions = [{ id: 'all', label: '전체 단계' }, ...visiblePhases];
        const chipsHtml = phaseOptions.map(ph => {
          const active = ph.id === 'all' ? state.selectedPhases.size === 0 : state.selectedPhases.has(ph.id);
          return `
            <button
              onclick="setPhaseFilter('${ph.id}')"
              class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition whitespace-nowrap inline-flex items-center gap-1 ${
                active
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }"
            >
              ${ph.dot ? `<i class="w-1.5 h-1.5 rounded-full ${active ? 'bg-white' : ph.dot}"></i>` : ''}
              ${ph.label}
            </button>
          `;
        }).join('');

        const winnerQuickBtn = !state.showWinnerPhase
          ? `<button
              type="button"
              onclick="toggleWinnerPhase()"
              class="px-2.5 py-1 rounded-lg border border-dashed border-amber-400/70 bg-amber-50/40 hover:bg-amber-50 text-[11px] font-bold text-amber-700 transition whitespace-nowrap inline-flex items-center gap-1"
            >
              <i class="w-1.5 h-1.5 rounded-full bg-amber-500"></i>
              + 발표단계도 함께보기
            </button>`
          : '';
        const multiHint = `<span class="text-[10px] text-slate-400 font-semibold ml-0.5 whitespace-nowrap">복수 선택 가능</span>`;
        phaseChipsEl.innerHTML = chipsHtml + winnerQuickBtn + multiHint;
      }

      // 캘린더 상단 범례의 '발표단계도 함께보기' 토글 버튼 & 당첨발표 범례 표시 갱신
      const winnerLegendItem = document.getElementById('winner-legend-item');
      if (winnerLegendItem) {
        winnerLegendItem.classList.toggle('hidden', !state.showWinnerPhase);
      }
      ['toggle-winner-phase-btn', 'map-toggle-winner-phase-btn'].forEach(btnId => {
        const btn = document.getElementById(btnId);
        if (!btn) return;
        const sizeCls = btnId.startsWith('map-') ? 'text-[10.5px]' : 'text-[11px]';
        if (state.showWinnerPhase) {
          btn.className = `inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-amber-500 bg-amber-500 text-white ${sizeCls} font-extrabold shadow-xs transition whitespace-nowrap`;
          btn.innerHTML = `<i class="w-1.5 h-1.5 rounded-full bg-white"></i><span>✓ 발표단계 함께보는 중</span>`;
        } else {
          btn.className = `inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-amber-50 ${sizeCls} font-bold text-slate-600 transition whitespace-nowrap`;
          btn.innerHTML = `<i class="w-1.5 h-1.5 rounded-full bg-amber-500"></i><span>발표단계도 함께보기</span>`;
        }
      });

      // 내 가점으로 지원 가능한 공고만 보기 토글 상태 업데이트
      const sc = calculateSubscriptionScores(state.profile);
      const eligBtn = document.getElementById('eligible-only-btn');
      const eligScorePill = document.getElementById('eligible-filter-score-pill');
      const subModes = document.getElementById('eligible-sub-modes');
      const modeAllBtn = document.getElementById('eligible-mode-all');
      const modeGoBtn = document.getElementById('eligible-mode-go');

      if (eligScorePill) {
        if (state.supplyTypeFilter === 'rental') {
          const shortT = { student: '대학생', youth: '청년', newlywed: '신혼', singleParent: '한부모', senior: '고령자', benefit: '수급자', general: '일반' }[state.rentalProfile.tier] || '청년';
          eligScorePill.textContent = shortT;
        } else {
          eligScorePill.textContent = !sc.isComplete ? '미입력' : (state.profile.isHomeless === false ? '추첨전용' : `${sc.totalScore}점`);
        }
      }

      if (eligBtn && subModes && modeAllBtn && modeGoBtn) {
        if (state.eligibleFilterMode !== 'off') {
          eligBtn.className = 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-600 bg-emerald-600 text-white text-xs font-extrabold shadow-xs transition whitespace-nowrap';
          subModes.classList.remove('hidden');
          subModes.classList.add('inline-flex');
          const onCls = 'px-2 py-1 rounded-md text-[10px] font-extrabold bg-white text-emerald-700 shadow-xs transition whitespace-nowrap';
          const offCls = 'px-2 py-1 rounded-md text-[10px] font-bold text-slate-500 hover:text-slate-800 transition whitespace-nowrap';
          modeAllBtn.className = state.eligibleFilterMode === 'eligible' ? onCls : offCls;
          modeGoBtn.className = state.eligibleFilterMode === 'go_only' ? onCls : offCls;
        } else {
          eligBtn.className = 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100 text-emerald-800 text-xs font-extrabold transition whitespace-nowrap';
          subModes.classList.add('hidden');
          subModes.classList.remove('inline-flex');
        }
      }

      // 1P 상단 빠른 현금 필터 버튼 스타일 & 입력 동기화
      syncQuickBudgetInputs();
      const cashBtn = document.getElementById('p1-cash-only-btn');
      if (cashBtn) {
        cashBtn.className = cashFilterOnly
          ? 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-blue-600 bg-blue-600 text-white text-xs font-extrabold shadow-xs transition whitespace-nowrap'
          : 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-blue-200 bg-blue-50/70 hover:bg-blue-100 text-blue-800 text-xs font-extrabold transition whitespace-nowrap';
      }

      // 결과 요약
      const summaryEl = document.getElementById('active-filter-summary');
      if (summaryEl) {
        const regionText = state.selectedRegions.size === 0 ? '전체 지역' : `${[...state.selectedRegions].join('·')}`;
        const phaseText = state.selectedPhases.size > 0
          ? ` · <strong class="text-blue-600">${[...state.selectedPhases].map(id => PHASES[id]?.shortLabel || PHASES[id]?.label || id).join('·')}</strong>`
          : '';
        const winnerText = state.showWinnerPhase ? ' · <strong class="text-amber-600">발표포함</strong>' : '';
        const eligText = state.eligibleFilterMode === 'go_only'
          ? ' · <strong class="text-emerald-700">O 예상만</strong>'
          : state.eligibleFilterMode === 'eligible'
            ? ' · <strong class="text-emerald-700">O·△ 검토만</strong>'
            : '';
        const cashText = cashFilterOnly ? ' · <strong class="text-blue-700">계약금 가능만</strong>' : '';
        const qText = state.searchQuery.trim() ? ` · "${escapeHtml(state.searchQuery.trim())}"` : '';
        summaryEl.innerHTML = `<strong>${regionText}</strong>${phaseText}${winnerText}${eligText}${cashText}${qText} · 단지 <strong>${filteredAnns.length}</strong>곳 · 일정 <strong>${filteredEvents.length}</strong>건`;
      }
    }

    /**
     * [1페이지 최상단: 내 현금·월 저축 기준 감당 가능 분양 공고 TOP 3 렌더링]
     */
    function renderBudgetTop3(filteredAnns) {
      const container = document.getElementById('p1-budget-top3');
      if (!container) return;

      const salePool = filteredAnns.filter(a => a.supplyKind !== 'rental');
      const sourceList = salePool.length > 0 ? salePool : ANNOUNCEMENTS;
      const sc = calculateSubscriptionScores(state.profile);

      const okCount = sourceList.filter(a => getCashReadinessForAnnouncement(a).ok).length;
      const okPill = document.getElementById('p1-top3-ok-pill');
      if (okPill) {
        okPill.textContent = `계약금OK ${okCount}곳`;
        okPill.className = okCount > 0
          ? 'text-[10px] font-extrabold px-1.5 py-px rounded-full bg-emerald-100 text-emerald-700 tabular-nums'
          : 'text-[10px] font-extrabold px-1.5 py-px rounded-full bg-slate-200 text-slate-600 tabular-nums';
      }

      const ranked = sourceList.map(ann => {
        const diag = getDetailedAnnouncementDiagnosis(ann, state.profile, sc);
        const rm = calculateContractRoadmap(ann, 0, state.profile, sc);
        const cr = getCashReadinessForAnnouncement(ann);
        // 자금 감당 가능(입주 여유 > 계약금 OK > 부족) + 자격 적합도 우선 정렬
        const rankScore =
          (rm.stage1BalanceAfter >= 0 ? 1000 : 0) +
          (rm.moveInSurplus >= 0 ? 500 : 0) +
          (diag.overall.code === 'GO' ? 200 : diag.overall.code === 'WARN' ? 100 : 0) +
          rm.verdict.score;
        return { ann, diag, rm, cr, rankScore };
      }).sort((a, b) => b.rankScore - a.rankScore || b.rm.moveInSurplus - a.rm.moveInSurplus).slice(0, 3);

      container.innerHTML = ranked.map(({ ann, diag, rm, cr }, idx) => {
        const badgeCls = cr.level === 'good'
          ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
          : cr.level === 'tight'
            ? 'bg-amber-100 text-amber-800 border-amber-200'
            : 'bg-rose-100 text-rose-700 border-rose-200';
        const eligCls = diag.overall.code === 'GO'
          ? 'text-emerald-700'
          : diag.overall.code === 'WARN'
            ? 'text-amber-700'
            : 'text-slate-400';

        return `
          <button
            type="button"
            onclick="openPage3ForAnnouncement('${ann.id}')"
            class="text-left rounded-2xl border border-slate-200 hover:border-blue-400 bg-slate-50/60 hover:bg-blue-50/30 p-3 transition flex flex-col justify-between gap-1.5 group"
          >
            <div class="flex items-center justify-between gap-1.5">
              <div class="flex items-center gap-1.5 min-w-0">
                <span class="w-5 h-5 rounded-md bg-slate-900 text-white text-[10px] font-black flex items-center justify-center shrink-0">${idx + 1}</span>
                <span class="text-xs font-extrabold text-slate-900 truncate group-hover:text-blue-700">${ann.shortName}</span>
                <span class="text-[10px] font-semibold text-slate-400 shrink-0">${ann.region}</span>
              </div>
              <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full border shrink-0 ${badgeCls}">${cr.badgeText}</span>
            </div>
            <div class="flex items-center justify-between gap-2 text-[11px] tabular-nums">
              <span class="text-slate-600 truncate">계약금 ${formatManwonReadable(rm.stage1Needed)} · 입주 ${rm.moveInSurplus >= 0 ? `<strong class="text-emerald-700">+${formatManwonReadable(rm.moveInSurplus)}</strong>` : `<strong class="text-rose-600">-${formatManwonReadable(Math.abs(rm.moveInSurplus))}</strong>`}</span>
              <span class="text-[10px] font-bold shrink-0 ${eligCls}">${diag.overall.shortLabel.replace(/\s*\([O△✕]\)/, '')}</span>
            </div>
          </button>
        `;
      }).join('');
    }

    /**
     * [1페이지: 월간 캘린더 그리드 렌더링]
     */
    function renderCalendar(filteredAnns, filteredEvents) {
      const titleEl = document.getElementById('calendar-title');
      if (titleEl) titleEl.textContent = `${state.currentYear}년 ${state.currentMonth + 1}월`;

      // 날짜별 이벤트 맵 구성
      const eventsByDate = {};
      filteredEvents.forEach(ev => {
        if (!eventsByDate[ev.date]) eventsByDate[ev.date] = [];
        eventsByDate[ev.date].push(ev);
      });

      // [A] 월간 캘린더 그리드 생성
      const gridEl = document.getElementById('calendar-grid');
      if (gridEl) {
        const y = state.currentYear;
        const m = state.currentMonth;
        const firstDayIdx = new Date(y, m, 1).getDay();
        const daysInMonth = new Date(y, m + 1, 0).getDate();
        const prevMonthDays = new Date(y, m, 0).getDate();
        const totalCells = Math.ceil((firstDayIdx + daysInMonth) / 7) * 7;

        let cellsHtml = '';
        for (let i = 0; i < totalCells; i++) {
          let cellY = y;
          let cellM = m;
          let dayNum = 0;
          let inCurrentMonth = true;

          if (i < firstDayIdx) {
            dayNum = prevMonthDays - firstDayIdx + i + 1;
            cellM = m - 1;
            if (cellM < 0) { cellM = 11; cellY -= 1; }
            inCurrentMonth = false;
          } else if (i >= firstDayIdx + daysInMonth) {
            dayNum = i - (firstDayIdx + daysInMonth) + 1;
            cellM = m + 1;
            if (cellM > 11) { cellM = 0; cellY += 1; }
            inCurrentMonth = false;
          } else {
            dayNum = i - firstDayIdx + 1;
          }

          const dateStr = toDateStr(cellY, cellM, dayNum);
          const colIdx = i % 7;
          const isToday = (dateStr === TODAY_STR);
          const isSelected = (dateStr === state.selectedDate);
          const dayEvents = eventsByDate[dateStr] || [];

          const numCls = isToday
            ? 'w-6 h-6 rounded-full bg-blue-600 text-white inline-flex items-center justify-center font-black'
            : !inCurrentMonth
              ? 'text-slate-300 font-semibold'
              : colIdx === 0
                ? 'text-rose-500 font-bold'
                : colIdx === 6
                  ? 'text-blue-600 font-bold'
                  : 'text-slate-800 font-bold';

          const maxVisibleDesktop = 3;
          const visibleChips = dayEvents.slice(0, maxVisibleDesktop);
          const hiddenCount = dayEvents.length - visibleChips.length;

          const chipsHtml = visibleChips.map(ev => {
            const pMeta = PHASES[ev.phase];
            const ann = ev.announcement;
            const isLinked = state.selectedAnnouncementId === ann.id;
            return `
              <button
                onclick="handleEventClick('${ann.id}', '${ev.phase}', '${dateStr}', event)"
                class="cal-chip hidden sm:flex w-full text-left items-center gap-1 px-1.5 py-[2px] rounded-md border text-[10px] font-bold leading-tight truncate ${pMeta.chip} ${isLinked ? 'event-linked-highlight' : ''}"
                title="[${pMeta.label}] ${ann.name}"
              >
                <span class="w-1.5 h-1.5 rounded-full shrink-0 ${pMeta.dot}"></span>
                <span class="truncate"><span class="opacity-80">${pMeta.short}</span> ${ann.shortName}</span>
              </button>
            `;
          }).join('');

          const moreHtml = hiddenCount > 0
            ? `<div class="hidden sm:block text-[10px] font-bold text-slate-400 px-1">+${hiddenCount}건 더보기</div>`
            : '';

          const mobileDotsHtml = dayEvents.length > 0
            ? `<div class="flex sm:hidden flex-wrap gap-1 mt-1">
                ${dayEvents.slice(0, 5).map(ev => {
                  const pMeta = PHASES[ev.phase];
                  const isLinked = state.selectedAnnouncementId === ev.announcement.id;
                  return `<span class="w-2 h-2 rounded-full ${pMeta.dot} ${isLinked ? 'ring-2 ring-blue-500 ring-offset-1' : ''}"></span>`;
                }).join('')}
                ${dayEvents.length > 5 ? `<span class="text-[9px] font-bold text-slate-400">+</span>` : ''}
              </div>`
            : '';

          cellsHtml += `
            <div
              onclick="handleDayClick('${dateStr}')"
              class="min-h-[52px] sm:min-h-[76px] xl:min-h-[82px] p-1 sm:p-1.5 cursor-pointer transition flex flex-col gap-0.5 ${
                inCurrentMonth ? 'bg-white hover:bg-blue-50/30' : 'bg-slate-50/70 hover:bg-slate-100/80'
              } ${isSelected ? 'ring-2 ring-inset ring-blue-500/80 bg-blue-50/25' : ''}"
            >
              <div class="flex items-center justify-between">
                <span class="text-[11px] sm:text-xs tabular-nums ${numCls}">${dayNum}</span>
                ${isToday ? '<span class="hidden sm:inline text-[9px] font-extrabold text-blue-600">오늘</span>' : ''}
              </div>
              <div class="space-y-0.5">
                ${chipsHtml}
                ${moreHtml}
                ${mobileDotsHtml}
              </div>
            </div>
          `;
        }
        gridEl.innerHTML = cellsHtml;
      }

      // 모바일 전용 선택 날짜 일정 카드
      const agendaEl = document.getElementById('mobile-day-agenda');
      if (agendaEl) {
        const dayEvs = eventsByDate[state.selectedDate] || [];
        agendaEl.innerHTML = `
          <div class="flex items-center justify-between">
            <h4 class="text-xs font-extrabold text-slate-800">${formatKoreanDate(state.selectedDate)} 일정</h4>
            <span class="text-[11px] font-bold text-slate-500 tabular-nums">${dayEvs.length}건</span>
          </div>
          ${dayEvs.length === 0
            ? `<p class="text-[11px] text-slate-400 py-2">이 날짜에는 필터 조건에 맞는 청약 일정이 없어요.</p>`
            : `<div class="space-y-2">
                ${dayEvs.map(ev => {
                  const pMeta = PHASES[ev.phase];
                  const ann = ev.announcement;
                  const cr = getCashReadinessForAnnouncement(ann);
                  const crCls = cr.level === 'good'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : cr.level === 'tight'
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : 'bg-rose-50 text-rose-700 border-rose-200';
                  return `
                    <button
                      onclick="handleEventClick('${ann.id}', '${ev.phase}', '${ev.date}', event)"
                      class="w-full text-left bg-white rounded-xl border border-slate-200 p-3 flex items-center justify-between gap-2 shadow-xs"
                    >
                      <div class="min-w-0 flex-1">
                        <div class="flex flex-wrap items-center gap-1 mb-0.5">
                          <span class="text-[10px] font-bold px-1.5 py-0.5 rounded ${pMeta.badge}">${pMeta.label}</span>
                          <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">${ann.region}</span>
                          <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded border ${crCls}">${cr.badgeText}</span>
                        </div>
                        <div class="text-xs font-extrabold text-slate-900 truncate">${ann.name}</div>
                        <div class="text-[10px] text-slate-500 truncate">${ev.note}</div>
                      </div>
                      <span class="text-[11px] font-bold text-blue-600 shrink-0">상세 →</span>
                    </button>
                  `;
                }).join('')}
              </div>`
          }
        `;
      }

    }

    /**
     * [1페이지 우측 패널 / 모바일 시트 콘텐츠 생성]
     */
    function buildPanelContent(filteredAnns, filteredEvents) {
      // 모드 A: 특정 단지 일정 클릭 시 → 분양 / 공공임대 구분하여 핵심 키워드 요약 및 전용 판독기 연결
      if (state.selectedAnnouncementId) {
        const ann = findAnyAnnouncement(state.selectedAnnouncementId);
        if (ann) {
          const isRental = ann.supplyKind === 'rental';
          const isBm = state.bookmarks.has(ann.id);
          const headerHtml = `
            <div class="flex items-center gap-2 min-w-0">
              <button onclick="clearSelectedAnnouncement()" class="p-1 rounded-lg hover:bg-slate-200/70 text-slate-500 transition" title="날짜 브리핑으로 돌아가기">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
              </button>
              <span class="text-xs font-extrabold ${isRental ? 'text-cyan-800' : 'text-slate-800'} truncate">${ann.region} · ${isRental ? '공공임대 요약' : '핵심 키워드 요약'}</span>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onclick="toggleCompareAnnouncement('${ann.id}', event)"
                class="inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-bold transition ${
                  (typeof compareIds !== 'undefined' && compareIds.has(ann.id))
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }"
                title="최대 3개 단지 나란히 비교"
              >
                <span>⚖️</span>
                <span>${(typeof compareIds !== 'undefined' && compareIds.has(ann.id)) ? '비교중' : '비교'}</span>
              </button>
              <button
                onclick="toggleBookmark('${ann.id}', event)"
                class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold transition ${
                  isBm ? 'border-amber-300 bg-amber-50 text-amber-700' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }"
              >
                <svg class="w-3.5 h-3.5" fill="${isBm ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
                </svg>
                <span>${isBm ? '저장됨' : '관심'}</span>
              </button>
            </div>
          `;

          if (isRental) {
            const rd = getRentalDiagnosis(ann, state.rentalProfile);
            const rStyle = rd.overall.code === 'GO'
              ? { soft: 'bg-emerald-50 border-emerald-200 text-emerald-900', badge: 'bg-emerald-600 text-white' }
              : rd.overall.code === 'WARN'
                ? { soft: 'bg-amber-50 border-amber-200 text-amber-900', badge: 'bg-amber-500 text-white' }
                : { soft: 'bg-rose-50 border-rose-200 text-rose-900', badge: 'bg-rose-600 text-white' };

            const bodyHtml = `
              <div class="space-y-1.5">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-100 text-cyan-800 border border-cyan-200">${ann.provider} · ${ann.rentalType}</span>
                  ${ann.sourceLabel ? `<span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">${ann.sourceLabel}</span>` : ''}
                  <span class="text-[10px] font-semibold text-slate-500">${ann.moveIn}</span>
                </div>
                <h3 class="text-base font-black text-slate-900 leading-snug">${ann.name}</h3>
                <p class="text-xs text-slate-500">${ann.district} · 총 ${ann.totalUnits.toLocaleString()}세대 (금회 ${ann.generalUnits.toLocaleString()}호)</p>
                <div class="text-sm font-extrabold text-cyan-700 tabular-nums pt-0.5">${ann.priceHeadline}</div>
                <div class="text-[11px] font-semibold text-slate-600">거주기간: ${ann.stayPeriodText}</div>
              </div>

              <div class="flex flex-wrap gap-1.5">
                ${ann.keywords.map(k => `<span class="text-[11px] font-bold px-2 py-0.5 rounded-lg border ${KEYWORD_TONE[k.tone]}">#${k.text}</span>`).join('')}
              </div>

              <div class="rounded-2xl bg-cyan-50/50 border border-cyan-200/80 p-3.5 space-y-2">
                <div class="text-[11px] font-extrabold text-cyan-900">📌 공공임대 3줄 핵심 요약</div>
                <ul class="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                  ${ann.summaryLines.map(line => `<li class="flex items-start gap-1.5"><span class="text-cyan-600 font-black mt-0.5">•</span><span>${line}</span></li>`).join('')}
                </ul>
              </div>

              <!-- 2P 공공임대 자격 판독 바로가기 (3줄 요약 바로 아래 배치) -->
              <div class="space-y-2">
                <div class="rounded-xl border p-2.5 space-y-1 text-xs ${rStyle.soft}">
                  <div class="flex items-center justify-between gap-2">
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${rStyle.badge}">${rd.overall.shortLabel}</span>
                    <span class="text-[10px] font-bold opacity-80 shrink-0">${RENTAL_TIER_META[state.rentalProfile.tier]?.label.split('(')[0]}</span>
                  </div>
                  <p class="text-[11.5px] font-bold leading-snug">${rd.overall.shortSummary}</p>
                </div>
                <button
                  onclick="openPage2RentalForAnnouncement('${ann.id}')"
                  class="w-full py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs sm:text-sm font-extrabold shadow-xs transition flex items-center justify-center gap-1.5"
                >
                  <span>2P 공공임대 탭에서 자격 판독하기 (O/△/X)</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
                </button>
              </div>

              <div class="space-y-2">
                <div class="text-[11px] font-extrabold text-slate-700">🏠 계층별 공급 평형 · 임대조건</div>
                <div class="rounded-xl border border-slate-200 overflow-hidden">
                  <table class="w-full text-[11px] text-left tabular-nums">
                    <thead class="bg-slate-50 text-slate-500 border-b border-slate-200">
                      <tr>
                        <th class="py-2 px-3 font-bold">평형(계층)</th>
                        <th class="py-2 px-2 font-bold">호수</th>
                        <th class="py-2 px-2 font-bold">기본 보증금/월세</th>
                        <th class="py-2 px-3 font-bold text-right">계약금</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      ${ann.types.map(t => `
                        <tr>
                          <td class="py-2 px-3 font-extrabold text-slate-900">${t.label}</td>
                          <td class="py-2 px-2 text-slate-600">${t.units}</td>
                          <td class="py-2 px-2 font-bold text-slate-800">${t.price}</td>
                          <td class="py-2 px-3 font-bold text-cyan-700 text-right">${t.down}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>

              <div class="space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[11px] font-extrabold text-slate-700">📅 이 공고 전체 일정</span>
                  <button type="button" onclick="downloadAnnouncementICS('${ann.id}')" class="px-2 py-0.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-[10.5px] font-bold text-slate-600 transition whitespace-nowrap">+ 내 캘린더(.ics)</button>
                </div>
                <div class="space-y-1.5">
                  ${ann.schedules.map(sch => {
                    const pMeta = PHASES[sch.phase];
                    const isActive = (state.selectedEventPhase === sch.phase);
                    return `
                      <button onclick="jumpToSchedule('${ann.id}', '${sch.phase}', '${sch.date}')" class="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl border transition ${isActive ? 'bg-cyan-50 border-cyan-400 shadow-xs' : 'bg-white border-slate-200 hover:bg-slate-50'}">
                        <div class="flex items-center gap-1.5 min-w-0">
                          <span class="text-[9px] font-bold px-1.5 py-0.5 rounded ${pMeta.badge}">${pMeta.label}</span>
                          <span class="text-[11px] font-bold text-slate-800 truncate">${sch.note}</span>
                        </div>
                        <span class="text-[11px] font-extrabold tabular-nums shrink-0 text-slate-500">${formatMonthDay(sch.date)}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>

              <div class="grid grid-cols-2 gap-2">
                <button type="button" onclick="openIneligibilityCheckModal('${ann.id}')" class="py-2 px-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-[11px] font-extrabold transition text-center whitespace-nowrap">✅ 부적격 5단계 체크</button>
                ${ann.sourceUrl ? `<a href="${ann.sourceUrl}" target="_blank" rel="noopener noreferrer" class="py-2 px-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-[11px] font-bold transition flex items-center justify-center gap-1 whitespace-nowrap"><span>원문 확인 ↗</span></a>` : '<span></span>'}
              </div>
            `;
            return { headerHtml, bodyHtml };
          }
          // (분양/무순위 기존 상세 패널 유지)
          const scPreview = calculateSubscriptionScores(state.profile);
          const previewDiag = getDetailedAnnouncementDiagnosis(ann, state.profile, scPreview);
          const previewStyle = previewDiag.overall.code === 'GO'
            ? { soft: 'bg-emerald-50 border-emerald-200 text-emerald-900', badge: 'bg-emerald-600 text-white' }
            : previewDiag.overall.code === 'WARN'
              ? { soft: 'bg-amber-50 border-amber-200 text-amber-900', badge: 'bg-amber-500 text-white' }
              : { soft: 'bg-rose-50 border-rose-200 text-rose-900', badge: 'bg-rose-600 text-white' };

          const bodyHtml = `
            <div class="space-y-1.5">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">${ann.supplyCategory}</span>
                ${ann.sourceLabel ? `<span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">${ann.sourceLabel}</span>` : ''}
                <span class="text-[10px] font-semibold text-slate-500">${ann.moveIn}</span>
              </div>
              <h3 class="text-base font-black text-slate-900 leading-snug">${ann.name}</h3>
              <p class="text-xs text-slate-500">${ann.district} · 총 ${ann.totalUnits.toLocaleString()}세대 (공급 ${ann.generalUnits.toLocaleString()}세대)</p>
              <div class="text-sm font-extrabold text-blue-700 tabular-nums pt-0.5">${ann.priceHeadline}</div>
            </div>

            <!-- 핵심 키워드 태그 -->
            <div class="flex flex-wrap gap-1.5">
              ${ann.keywords.map(k => `<span class="text-[11px] font-bold px-2 py-0.5 rounded-lg border ${KEYWORD_TONE[k.tone]}">#${k.text}</span>`).join('')}
            </div>

            <!-- 3줄 핵심 요약 -->
            <div class="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2">
              <div class="text-[11px] font-extrabold text-slate-700">📌 3줄 핵심 요약</div>
              <ul class="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                ${ann.summaryLines.map(line => `<li class="flex items-start gap-1.5"><span class="text-blue-600 font-black mt-0.5">•</span><span>${line}</span></li>`).join('')}
              </ul>
            </div>

            <!-- 2P 자격 & 3P 내 자금 판독 바로가기 (3줄 핵심 요약 바로 아래 배치) -->
            <div class="space-y-2">
              <div class="rounded-xl border p-2.5 space-y-1 text-xs ${previewStyle.soft}">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${previewStyle.badge}">${previewDiag.overall.shortLabel}</span>
                  <span class="text-[10px] font-bold opacity-80 shrink-0 tabular-nums">${!scPreview.isComplete ? '필수 미입력' : state.profile.isHomeless === false ? '유주택(추첨 전용)' : `가점 ${scPreview.totalScore}점`}</span>
                </div>
                <p class="text-[11.5px] font-bold leading-snug">${previewDiag.overall.shortSummary}</p>
              </div>
              ${(() => {
                const cr = getCashReadinessForAnnouncement(ann);
                const crCls = cr.level === 'good'
                  ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                  : cr.level === 'tight'
                    ? 'bg-amber-50/80 border-amber-200 text-amber-900'
                    : 'bg-rose-50/80 border-rose-200 text-rose-900';
                const crPill = cr.level === 'good'
                  ? 'bg-emerald-600 text-white'
                  : cr.level === 'tight'
                    ? 'bg-amber-500 text-white'
                    : 'bg-rose-600 text-white';
                return `
                  <div class="rounded-xl border p-2.5 flex items-center justify-between gap-2 text-xs tabular-nums ${crCls}">
                    <div class="flex items-center gap-2 min-w-0">
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${crPill}">${cr.badgeText}</span>
                      <span class="font-bold truncate text-[11px]">${cr.detailText}</span>
                    </div>
                  </div>
                `;
              })()}
              <div class="grid grid-cols-2 gap-2">
                <button
                  onclick="openPage2ForAnnouncement('${ann.id}')"
                  class="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold shadow-xs transition flex items-center justify-center gap-1"
                >
                  <span>2P 자격 판독</span>
                </button>
                <button
                  onclick="openPage3ForAnnouncement('${ann.id}')"
                  class="py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-black shadow-xs transition flex items-center justify-center gap-1"
                >
                  <span>3P 자금 계산 →</span>
                </button>
              </div>
            </div>

            <!-- 공급 타입별 분양가 & 계약금 -->
            <div class="space-y-2">
              <div class="text-[11px] font-extrabold text-slate-700">🏠 공급 평형 & 계약금</div>
              <div class="rounded-xl border border-slate-200 overflow-hidden">
                <table class="w-full text-[11px] text-left tabular-nums">
                  <thead class="bg-slate-50 text-slate-500 border-b border-slate-200">
                    <tr>
                      <th class="py-2 px-3 font-bold">면적</th>
                      <th class="py-2 px-2 font-bold">세대</th>
                      <th class="py-2 px-2 font-bold">분양가</th>
                      <th class="py-2 px-3 font-bold text-right">계약금</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${ann.types.map(t => `
                      <tr>
                        <td class="py-2 px-3 font-extrabold text-slate-900">${t.area}</td>
                        <td class="py-2 px-2 text-slate-600">${t.units}</td>
                        <td class="py-2 px-2 font-bold text-slate-800">${t.price}</td>
                        <td class="py-2 px-3 font-bold text-rose-600 text-right">${t.down}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- 전체 청약 일정 타임라인 -->
            <div class="space-y-2">
              ${ann.competition ? `
              <div class="rounded-xl bg-indigo-50/70 border border-indigo-200 px-3 py-2 flex flex-wrap items-center justify-between gap-1.5 text-[11px] tabular-nums">
                <span class="font-extrabold text-indigo-800">📊 실제 청약 결과</span>
                <span class="font-bold text-slate-700">${ann.competition.avgRate ? `평균 ${ann.competition.avgRate}:1` : ''}${ann.competition.minScore ? ` · 최저 ${ann.competition.minScore}점` : ''}${ann.competition.avgScore ? ` (평균 ${ann.competition.avgScore}점)` : ''}</span>
              </div>
            ` : ''}
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-extrabold text-slate-700">📅 이 단지 전체 청약 일정</span>
              <button type="button" onclick="downloadAnnouncementICS('${ann.id}')" class="px-2 py-0.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-[10.5px] font-bold text-slate-600 transition whitespace-nowrap">+ 내 캘린더(.ics)</button>
            </div>
              <div class="space-y-1.5">
                ${ann.schedules.map(sch => {
                  const pMeta = PHASES[sch.phase];
                  const isActive = (state.selectedEventPhase === sch.phase);
                  return `
                    <button
                      onclick="jumpToSchedule('${ann.id}', '${sch.phase}', '${sch.date}')"
                      class="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl border transition ${
                        isActive ? 'bg-blue-50 border-blue-400 shadow-xs' : 'bg-white border-slate-200 hover:bg-slate-50'
                      }"
                    >
                      <div class="min-w-0">
                        <div class="flex items-center gap-1.5">
                          <span class="text-[9px] font-bold px-1.5 py-0.5 rounded ${pMeta.badge}">${pMeta.label}</span>
                          <span class="text-[11px] font-bold text-slate-800 truncate">${sch.note}</span>
                        </div>
                      </div>
                      <span class="text-[11px] font-extrabold tabular-nums shrink-0 ${sch.date === TODAY_STR ? 'text-blue-600' : 'text-slate-500'}">
                        ${formatMonthDay(sch.date)}
                      </span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="grid grid-cols-2 gap-2">
              <button type="button" onclick="openIneligibilityCheckModal('${ann.id}')" class="py-2 px-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-[11px] font-extrabold transition text-center whitespace-nowrap">✅ 부적격 5단계 체크</button>
              ${ann.sourceUrl ? `<a href="${ann.sourceUrl}" target="_blank" rel="noopener noreferrer" class="py-2 px-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-bold transition flex items-center justify-center gap-1 whitespace-nowrap"><span>원문 확인 ↗</span></a>` : '<span></span>'}
            </div>
          `;
          return { headerHtml, bodyHtml };
        }
      }

      // 모드 B: 기본 상태 (선택된 날짜의 일정 브리핑 + 다가오는 1순위/특공 요약)
      const dayEvents = filteredEvents.filter(ev => ev.date === state.selectedDate);
      const upcomingRank1 = filteredEvents
        .filter(ev => ev.date >= TODAY_STR && (ev.phase === 'rank1' || ev.phase === 'unranked' || ev.phase === 'special' || ev.phase === 'rental'))
        .slice(0, 6);

      const headerHtml = `
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-blue-600"></span>
          <span class="text-xs font-extrabold text-slate-800">${formatKoreanDate(state.selectedDate)} 브리핑</span>
        </div>
        <span class="text-[11px] font-bold text-slate-500 tabular-nums">${dayEvents.length}건</span>
      `;

      const dayListHtml = dayEvents.length === 0
        ? `<div class="rounded-xl bg-slate-50 border border-dashed border-slate-200 p-5 text-center space-y-1">
             <p class="text-xs font-bold text-slate-600">선택한 날짜에 일정이 없어요</p>
             <p class="text-[11px] text-slate-400">캘린더의 색깔 칩을 클릭하면 키워드 요약이 바로 열려요.</p>
           </div>`
        : dayEvents.map(ev => {
            const pMeta = PHASES[ev.phase];
            const ann = ev.announcement;
            const cr = getCashReadinessForAnnouncement(ann);
            const crBadgeCls = cr.level === 'good'
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : cr.level === 'tight'
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-rose-50 text-rose-700 border-rose-200';
            return `
              <button
                onclick="handleEventClick('${ann.id}', '${ev.phase}', '${ev.date}', event)"
                class="w-full text-left bg-white rounded-xl border border-slate-200 hover:border-blue-400 p-3.5 shadow-xs transition space-y-2"
              >
                <div class="flex items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-1">
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded ${pMeta.badge}">${pMeta.label}</span>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">${ann.region}</span>
                    <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded border ${crBadgeCls}">${cr.badgeText}</span>
                  </div>
                  <span class="text-[11px] font-bold text-blue-600 shrink-0">요약 →</span>
                </div>
                <div>
                  <div class="text-sm font-extrabold text-slate-900">${ann.name}</div>
                  <div class="text-[11px] text-slate-500 mt-0.5">${ev.note}</div>
                </div>
                <div class="flex flex-wrap gap-1">
                  ${ann.keywords.slice(0, 4).map(k => `<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded border ${KEYWORD_TONE[k.tone]}">#${k.text}</span>`).join('')}
                </div>
              </button>
            `;
          }).join('');

      const upcomingHtml = upcomingRank1.length === 0
        ? `<p class="text-xs text-slate-400">선택한 지역 조건에 다가오는 접수 일정이 없어요.</p>`
        : upcomingRank1.map(ev => {
            const pMeta = PHASES[ev.phase];
            const ann = ev.announcement;
            return `
              <button
                onclick="jumpToSchedule('${ann.id}', '${ev.phase}', '${ev.date}')"
                class="w-full text-left flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-slate-50 hover:bg-blue-50/60 border border-slate-100 hover:border-blue-200 transition"
              >
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5">
                    <span class="text-[9px] font-bold px-1.5 py-0.5 rounded ${pMeta.badge}">${pMeta.short}</span>
                    <span class="text-xs font-bold text-slate-800 truncate">${ann.shortName}</span>
                    <span class="text-[10px] text-slate-400 shrink-0">${ann.region}</span>
                  </div>
                </div>
                <span class="text-[11px] font-bold tabular-nums shrink-0 ${ev.date === TODAY_STR ? 'text-blue-600' : 'text-slate-500'}">
                  ${ev.date === TODAY_STR ? '오늘' : formatMonthDay(ev.date)}
                </span>
              </button>
            `;
          }).join('');

      const bodyHtml = `
        <div class="space-y-2.5">
          ${dayListHtml}
        </div>

        <div class="pt-3 border-t border-slate-100 space-y-2.5">
          <div class="flex items-center justify-between">
            <h4 class="text-xs font-extrabold text-slate-800">⚡ 다가오는 주요 접수 일정</h4>
            <span class="text-[10px] text-slate-400">필터 반영</span>
          </div>
          <div class="space-y-1.5">
            ${upcomingHtml}
          </div>
        </div>
      `;
      return { headerHtml, bodyHtml };
    }

    /**
     * 타임라인/다가오는 일정에서 클릭 시 해당 월로 자동 이동하며 하이라이트
     */
    function jumpToSchedule(announcementId, phase, dateStr) {
      const [y, m] = dateStr.split('-').map(Number);
      state.currentYear = y;
      state.currentMonth = m - 1;
      state.selectedDate = dateStr;
      state.selectedAnnouncementId = announcementId;
      state.selectedEventPhase = phase;
      if (phase === 'winner') {
        state.showWinnerPhase = true;
      }
      if (state.selectedPhases.size > 0 && !state.selectedPhases.has(phase)) {
        state.selectedPhases.add(phase);
      }
      renderAll();
    }

    function renderSidePanels(filteredAnns, filteredEvents) {
      const { headerHtml, bodyHtml } = buildPanelContent(filteredAnns, filteredEvents);
      document.getElementById('desktop-panel-header').innerHTML = headerHtml;
      document.getElementById('desktop-panel-body').innerHTML = bodyHtml;
      document.getElementById('mobile-sheet-header').innerHTML = headerHtml;
      document.getElementById('mobile-sheet-body').innerHTML = bodyHtml;
    }

    /**
     * 전체 화면 통합 렌더링 (1페이지 + 공통 요소)
     */

    let activeListSort = 'deadline';

    function setListSortMode(mode) {
      activeListSort = ['deadline', 'price_asc', 'cash_desc', 'fit_desc'].includes(mode) ? mode : 'deadline';
      renderListView(getFilteredAnnouncements());
    }

    function getAnnouncementDeadlineInfo(ann) {
      const applySchs = (ann.schedules || []).filter(s => s.phase !== 'winner' && s.phase !== 'notice');
      const targetList = applySchs.length > 0 ? applySchs : (ann.schedules || []);
      const upcoming = targetList.filter(s => s.date >= TODAY_STR).sort((a, b) => a.date.localeCompare(b.date));
      const chosen = upcoming[0] || targetList[targetList.length - 1] || null;
      if (!chosen) return { date: '9999-12-31', dday: 9999, rawDiff: 9999, label: '일정확인', phaseLabel: '' };
      const [y1, m1, d1] = TODAY_STR.split('-').map(Number);
      const [y2, m2, d2] = chosen.date.split('-').map(Number);
      const diff = Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
      const ddayLabel = diff === 0 ? 'D-Day' : diff > 0 ? `D-${diff}` : '마감';
      return { date: chosen.date, dday: diff >= 0 ? diff : 5000 - diff, rawDiff: diff, label: ddayLabel, phaseLabel: PHASES[chosen.phase]?.short || '' };
    }

    function getAnnouncementMinPriceManwon(ann) {
      if (ann.supplyKind === 'rental') {
        const deps = (ann.types || []).map(t => Number(t.baseDeposit) || 0).filter(v => v > 0);
        return deps.length > 0 ? Math.min(...deps) : 999999;
      }
      const prices = (ann.types || []).map(t => (typeof parseMaxPriceManwon === 'function' ? parseMaxPriceManwon(t.price) : 0)).filter(v => v > 0);
      if (prices.length > 0) return Math.min(...prices);
      const fallback = typeof parseMaxPriceManwon === 'function' ? parseMaxPriceManwon(ann.priceHeadline) : 0;
      return fallback > 0 ? fallback : 999999;
    }

    function selectAnnouncementFromList(annId) {
      const ann = findAnyAnnouncement(annId);
      if (!ann) return;
      const targetSch = ann.schedules.find(s => s.phase === 'rank1') || ann.schedules.find(s => s.phase === 'unranked') || ann.schedules.find(s => s.phase === 'rental') || ann.schedules.find(s => s.phase === 'special') || ann.schedules[0];
      state.selectedAnnouncementId = ann.id;
      if (targetSch) {
        state.selectedDate = targetSch.date;
        state.selectedEventPhase = targetSch.phase;
      }
      renderAll();
      if (window.innerWidth < 1024) openMobileSheet();
    }

    function renderListView(filteredAnns) {
      const wrap = document.getElementById('list-view-items');
      const cntEl = document.getElementById('list-view-count');
      if (!wrap) return;

      document.querySelectorAll('[data-list-sort]').forEach(btn => {
        const active = btn.getAttribute('data-list-sort') === activeListSort;
        btn.className = active
          ? 'px-2.5 py-1 rounded-lg border border-emerald-400 bg-emerald-600 text-white text-[11px] font-extrabold transition whitespace-nowrap'
          : 'px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 text-[11px] font-bold transition whitespace-nowrap';
      });

      const phaseSyncedAnns = typeof getMapVisibleAnnouncements === 'function' ? getMapVisibleAnnouncements(filteredAnns) : filteredAnns;
      const enriched = phaseSyncedAnns.map(ann => ({
        ann,
        dl: getAnnouncementDeadlineInfo(ann),
        diag: getAnnouncementDiagnosisAny(ann),
        cr: getCashReadinessForAnnouncement(ann),
        minPrice: getAnnouncementMinPriceManwon(ann),
      }));

      enriched.sort((a, b) => {
        if (activeListSort === 'price_asc') return a.minPrice - b.minPrice;
        if (activeListSort === 'cash_desc') {
          const lvRank = { good: 3, tight: 2, short: 1 };
          const d = (lvRank[b.cr.level] || 0) - (lvRank[a.cr.level] || 0);
          return d !== 0 ? d : a.minPrice - b.minPrice;
        }
        if (activeListSort === 'fit_desc') {
          const d = (b.diag.overall.priority || 0) - (a.diag.overall.priority || 0);
          return d !== 0 ? d : a.dl.dday - b.dl.dday;
        }
        return a.dl.dday - b.dl.dday;
      });

      if (cntEl) cntEl.textContent = `${enriched.length}건`;
      if (enriched.length === 0) {
        wrap.innerHTML = `<div class="p-8 text-center text-xs text-slate-500">현재 필터 조건에 맞는 공고가 없어요.</div>`;
        return;
      }

      wrap.innerHTML = enriched.map(({ ann, dl, diag, cr }) => {
        const isRental = ann.supplyKind === 'rental';
        const isSel = state.selectedAnnouncementId === ann.id;
        const isCmp = typeof compareIds !== 'undefined' && compareIds.has(ann.id);
        const dCls = dl.rawDiff === 0 ? 'bg-rose-600 text-white' : (dl.rawDiff > 0 && dl.rawDiff <= 7) ? 'bg-amber-500 text-white' : dl.rawDiff > 7 ? 'bg-slate-200 text-slate-700' : 'bg-slate-100 text-slate-400';
        const fitCls = diag.overall.code === 'GO' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : diag.overall.code === 'WARN' ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-rose-100 text-rose-700 border-rose-200';
        const cashCls = cr.level === 'good' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : cr.level === 'tight' ? 'bg-amber-50 text-amber-800 border-amber-200' : 'bg-rose-50 text-rose-700 border-rose-200';

        return `
          <div onclick="selectAnnouncementFromList('${ann.id}')" class="px-3.5 sm:px-4 py-3 cursor-pointer transition flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${isSel ? 'bg-emerald-50/70' : 'hover:bg-slate-50'}">
            <div class="min-w-0 space-y-1 flex-1">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-[10px] font-black px-1.5 py-0.5 rounded tabular-nums ${dCls}">${dl.label}</span>
                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">${ann.region}</span>
                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded ${isRental ? 'bg-cyan-100 text-cyan-800' : 'bg-blue-100 text-blue-700'}">${isRental ? (ann.rentalType || '임대') : ann.supplyCategory.split('·')[0].trim()}</span>
                <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded border ${fitCls}">${diag.overall.shortLabel}</span>
                <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded border ${cashCls}">${cr.badgeText}</span>
                ${ann.competition && ann.competition.avgRate ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700 tabular-nums">${ann.competition.avgRate}:1</span>` : ''}
              </div>
              <div class="text-xs sm:text-sm font-black text-slate-900 truncate">${escapeHtml(ann.name)}</div>
              <div class="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-500">
                <span class="truncate">${escapeHtml(ann.district)}</span>
                <span class="font-extrabold text-emerald-600 tabular-nums">${escapeHtml(ann.priceHeadline)}</span>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="text-[11px] font-bold text-slate-400 tabular-nums mr-1">${dl.phaseLabel} ${formatMonthDay(dl.date)}</span>
              <button type="button" onclick="toggleCompareAnnouncement('${ann.id}', event)" class="px-2 py-1 rounded-lg border text-[10.5px] font-bold transition whitespace-nowrap ${isCmp ? 'border-emerald-400 bg-emerald-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'}">${isCmp ? '비교중 ✓' : '+ 비교'}</button>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderAll() {
      const filteredAnns = getFilteredAnnouncements();
      const filteredEvents = getFilteredEvents();
      renderFilters(filteredAnns, filteredEvents);
      renderBudgetTop3(filteredAnns);
      renderCalendar(filteredAnns, filteredEvents);
      if (typeof current1PView !== 'undefined' && current1PView === 'list') {
        renderListView(filteredAnns);
      }
      if (typeof renderMapView === 'function' && typeof current1PView !== 'undefined' && current1PView === 'map') {
        renderMapView(filteredAnns, false);
      }
      if (typeof updateCompareHeaderBadge === 'function') {
        updateCompareHeaderBadge();
      }
      renderSidePanels(filteredAnns, filteredEvents);
    }

    function bindCalendarSwipe() {
      const grid = document.getElementById('calendar-grid');
      if (!grid) return;
      let startX = 0;
      let startY = 0;
      grid.addEventListener('touchstart', e => {
        if (!e.touches || e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });
      grid.addEventListener('touchend', e => {
        if (!e.changedTouches || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          changeMonth(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }

    /**
     * 검색 입력 이벤트 연결 (데스크톱 & 모바일 동기화)
     */
    function bindSearchInputs() {
      const desktopInput = document.getElementById('search-input');
      const mobileInput = document.getElementById('search-input-mobile');
      const clearBtn = document.getElementById('search-clear-btn');

      function onInput(val) {
        state.searchQuery = val;
        if (desktopInput.value !== val) desktopInput.value = val;
        if (mobileInput.value !== val) mobileInput.value = val;
        clearBtn.classList.toggle('hidden', !val);
        renderAll();
      }

      desktopInput.addEventListener('input', e => onInput(e.target.value));
      mobileInput.addEventListener('input', e => onInput(e.target.value));
    }

    /**
     * =====================================================================
     * [글자 크기 조절 (보통 / 크게 2종류)]
     * =====================================================================
     */
    function applyFontScale(scale, showMsg = false) {
      const valid = scale === 'large' ? 'large' : 'normal';
      const htmlEl = document.documentElement;
      htmlEl.classList.remove('font-scale-normal', 'font-scale-large');
      htmlEl.classList.add(`font-scale-${valid}`);

      document.querySelectorAll('[data-font-scale-btn]').forEach(btn => {
        const isActive = btn.getAttribute('data-font-scale-btn') === valid;
        btn.classList.toggle('font-scale-btn-active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      if (showMsg) {
        showToast(`글자 크기를 '${valid === 'large' ? '크게' : '보통'}'로 바꿨어요.`, 'blue');
      }
    }

    function setFontScale(scale) {
      const valid = scale === 'large' ? 'large' : 'normal';
      try {
        localStorage.setItem(FONT_SCALE_STORAGE_KEY, valid);
      } catch (err) {
        console.warn('글자 크기 저장 실패:', err);
      }
      applyFontScale(valid, true);
    }

    function loadFontScale() {
      try {
        const saved = localStorage.getItem(FONT_SCALE_STORAGE_KEY);
        applyFontScale(saved === 'large' ? 'large' : 'normal', false);
      } catch (err) {
        applyFontScale('normal', false);
      }
    }

    // 앱 초기화
    window.addEventListener('DOMContentLoaded', () => {
      // 2P 초보자 소득 계산기는 가독성을 위해 기본 접힘 상태로 시작 (data.js 미수정)
      state.incomeCalcOpen = false;
      const incPanel = document.getElementById('income-calc-panel');
      const incIcon = document.getElementById('icon-income-calc');
      if (incPanel) incPanel.classList.add('hidden');
      if (incIcon) incIcon.classList.remove('rotate-180');

      const t = getTodayParts();
      state.currentYear = t.year;
      state.currentMonth = t.monthIdx;
      state.selectedDate = t.str;

      initDisclaimerBanner();
      loadFontScale();
      loadBookmarks();
      loadProfile();
      loadRentalProfile();
      bindSearchInputs();
      bindQuickBudgetInputs();
      bindCalendarSwipe();
      bindProfileInputs();
      bindRoadmapInputs();
      bindRentalInputs();
      syncProfileInputs();
      syncRoadmapInputs();
      syncRentalInputs();
      syncQuickBudgetInputs();
      updateHeaderScorePill();
      goToPage('calendar');
      renderAll();
    });

    /**
     * =====================================================================
     * [PC 전용 레이아웃 · 우측 패널 안정화 스크립트]
     * =====================================================================
     */
    (function () {
      function syncHeaderHeight() {
        const header = document.getElementById('app-header');
        if (!header) return;
        const h = Math.ceil(header.getBoundingClientRect().height);
        if (h > 0) {
          document.documentElement.style.setProperty('--app-header-h', h + 'px');
        }
      }

      // 다른 공고/날짜 선택 시에만 우측 패널 맨 위로 스크롤 (관심 저장 등 동일 항목 갱신 시 유지)
      let lastPanelKey = null;
      function getCurrentPanelKey() {
        if (typeof state === 'undefined') return '';
        if (state.selectedAnnouncementId) return 'ann:' + state.selectedAnnouncementId;
        return 'day:' + (state.selectedDate || '');
      }

      function installPanelScrollStabilizer() {
        if (typeof window.renderSidePanels !== 'function') return;
        const origRenderSidePanels = window.renderSidePanels;
        window.renderSidePanels = function (filteredAnns, filteredEvents) {
          const body = document.getElementById('desktop-panel-body');
          const prevScroll = body ? body.scrollTop : 0;
          const nextKey = getCurrentPanelKey();
          const itemChanged = (lastPanelKey !== null && lastPanelKey !== nextKey);
          lastPanelKey = nextKey;

          origRenderSidePanels.apply(this, arguments);

          if (body) {
            body.scrollTop = itemChanged ? 0 : prevScroll;
          }
        };
      }

      function closeSheetIfDesktop() {
        if (window.innerWidth < 1024) return;
        const sheet = document.getElementById('mobile-sheet');
        if (!sheet || sheet.classList.contains('translate-y-full')) return;
        if (typeof closeMobileSheet === 'function') {
          closeMobileSheet();
        }
      }

      installPanelScrollStabilizer();

      function initHeaderObserver() {
        syncHeaderHeight();
        const header = document.getElementById('app-header');
        if (header && window.ResizeObserver) {
          new ResizeObserver(syncHeaderHeight).observe(header);
        }
        window.addEventListener('resize', function () {
          syncHeaderHeight();
          closeSheetIfDesktop();
        });
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHeaderObserver);
      } else {
        initHeaderObserver();
      }
    })();
