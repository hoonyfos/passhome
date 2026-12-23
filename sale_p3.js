// PassHome rev 2026-12-23
    /**
     * =====================================================================
     * [3 PAGE] 지원가능 공고 선택 · 월 저축 현실성 진단 · 계약~입주 로드맵 엔진
     * =====================================================================
     */
    function parseMaxPriceManwon(priceStr) {
      if (!priceStr) return 0;
      const cleaned = String(priceStr).replace(/,/g, '');
      const parts = cleaned.split('~');
      const target = parts[parts.length - 1].trim();
      const eokMatch = target.match(/([\d.]+)\s*억/);
      if (eokMatch) return Math.round(parseFloat(eokMatch[1]) * 10000);
      const manMatch = target.match(/([\d.]+)\s*만/);
      if (manMatch) return Math.round(parseFloat(manMatch[1]));
      return 0;
    }

    function parseMoveInInfo(moveInStr) {
      const [ty, tm] = TODAY_STR.split('-').map(Number);
      if (!moveInStr || moveInStr.includes('즉시')) {
        return { year: 2027, month: 2, monthsFromToday: 2, label: '즉시 입주 (약 2개월 내 잔금)', isImmediate: true };
      }
      if (moveInStr.includes('예비')) {
        return { year: 2027, month: 6, monthsFromToday: 6, label: '예비 순번 대기 (약 6개월 가정)', isImmediate: false };
      }
      const match = moveInStr.match(/(\d{4})년\s*(\d{1,2})월/);
      if (match) {
        const y = parseInt(match[1], 10);
        const m = parseInt(match[2], 10);
        const diff = Math.max(1, (y - ty) * 12 + (m - tm));
        return { year: y, month: m, monthsFromToday: diff, label: `${y}년 ${m}월 예정`, isImmediate: false };
      }
      return { year: 2029, month: 6, monthsFromToday: 30, label: moveInStr, isImmediate: false };
    }

    function addMonthsLabel(baseYear, baseMonth, offsetMonths) {
      const totalM = (baseYear * 12 + (baseMonth - 1)) + offsetMonths;
      const y = Math.floor(totalM / 12);
      const m = (totalM % 12) + 1;
      return `${y}.${pad2(m)}`;
    }

    function estimateOptionBudget(areaStr) {
      const areaNum = parseInt(areaStr, 10) || 84;
      if (areaNum <= 60) return 1500;
      if (areaNum <= 85) return 2200;
      return 2800;
    }

    function ensureRoadmapSelection() {
      const sc = calculateSubscriptionScores(state.profile);
      if (state.roadmapAnnouncementId && ANNOUNCEMENTS.some(a => a.id === state.roadmapAnnouncementId)) {
        const cur = ANNOUNCEMENTS.find(a => a.id === state.roadmapAnnouncementId);
        if (state.roadmapTypeIndex >= cur.types.length) state.roadmapTypeIndex = 0;
        return;
      }
      const eligible = ANNOUNCEMENTS
        .map(ann => ({ ann, diag: getDetailedAnnouncementDiagnosis(ann, state.profile, sc) }))
        .filter(x => x.diag.overall.code !== 'STOP')
        .sort((a, b) => b.diag.overall.priority - a.diag.overall.priority);
      const pick = eligible[0]?.ann || ANNOUNCEMENTS[0];
      state.roadmapAnnouncementId = pick.id;
      state.roadmapTypeIndex = 0;
    }

    function setRoadmapFilter(mode) {
      state.roadmapFilterMode = mode;
      renderPage3();
    }

    function selectRoadmapAnnouncement(annId) {
      state.roadmapAnnouncementId = annId;
      state.roadmapTypeIndex = 0;
      const ann = ANNOUNCEMENTS.find(a => a.id === annId);
      if (ann && ann.keywords.some(k => k.text.includes('실거주의무') && !k.text.includes('없음'))) {
        state.profile.fundingMode = 'live';
        saveProfile();
      }
      syncRoadmapInputs();
      renderPage3();
    }

    function selectRoadmapType(typeIdx) {
      state.roadmapTypeIndex = typeIdx;
      renderPage3();
    }

    function setMonthlySavePreset(amount) {
      state.profile.monthlySave = amount;
      saveProfile();
      syncRoadmapInputs();
      renderPage3();
    }

    function applyRecommendedMonthlySave(amount) {
      state.profile.monthlySave = Math.max(0, Math.round(amount / 10) * 10);
      saveProfile();
      syncRoadmapInputs();
      renderPage3();
      showToast(`권장 월 저축액(${state.profile.monthlySave.toLocaleString()}만원)으로 시뮬레이션을 맞췄어요!`, 'blue');
    }

    function setRoadmapFundingMode(mode) {
      const ann = ANNOUNCEMENTS.find(a => a.id === state.roadmapAnnouncementId);
      const kwTexts = ann ? ann.keywords.map(k => k.text).join(' ') : '';
      const mustLive = kwTexts.includes('실거주의무') && !kwTexts.includes('실거주의무없음');
      if (mode === 'jeonse' && mustLive) {
        showToast('이 단지는 실거주 의무가 적용돼 전세 전환이 불가능해요.', 'amber');
        return;
      }
      state.profile.fundingMode = mode;
      saveProfile();
      syncRoadmapInputs();
      renderPage3();
    }

    function syncRoadmapInputs() {
      const p = state.profile;
      const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
      setVal('rm-cash', p.cash);
      setVal('rm-monthlySave', p.monthlySave);
      setVal('rm-monthlySave-slider', Math.min(600, Math.max(0, Number(p.monthlySave) || 0)));
      setVal('rm-extraFund', p.extraFund || 0);
      setVal('rm-savingRate', p.savingRatePct ?? 3.0);
      setVal('rm-loanRate', p.loanRatePct ?? 3.9);
      setVal('rm-loanTerm', p.loanTermYears ?? 30);
      setVal('rm-jeonseRatio', p.jeonseRatioPct ?? 58);
      const rCash = document.getElementById('rm-cash-readable');
      if (rCash) rCash.textContent = formatManwonReadable(p.cash);
      if (typeof syncQuickBudgetInputs === 'function') syncQuickBudgetInputs();
    }

    function bindRoadmapInputs() {
      const onChange = (fn) => {
        fn();
        saveProfile();
        syncProfileInputs();
        if (typeof syncQuickBudgetInputs === 'function') syncQuickBudgetInputs();
        updateHeaderScorePill();
        renderPage3();
        renderAll();
      };

      const bindNum = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', e => onChange(() => fn(e.target.value)));
      };

      bindNum('rm-cash', v => {
        state.profile.cash = Math.max(0, parseInt(v, 10) || 0);
        const rCash = document.getElementById('rm-cash-readable');
        if (rCash) rCash.textContent = formatManwonReadable(state.profile.cash);
      });
      bindNum('rm-monthlySave', v => {
        const val = Math.max(0, Math.min(2000, parseInt(v, 10) || 0));
        state.profile.monthlySave = val;
        const sl = document.getElementById('rm-monthlySave-slider');
        if (sl) sl.value = Math.min(600, val);
      });
      bindNum('rm-monthlySave-slider', v => {
        const val = Math.max(0, parseInt(v, 10) || 0);
        state.profile.monthlySave = val;
        const inp = document.getElementById('rm-monthlySave');
        if (inp) inp.value = val;
      });
      bindNum('rm-extraFund', v => {
        state.profile.extraFund = Math.max(0, parseInt(v, 10) || 0);
      });
      bindNum('rm-savingRate', v => {
        state.profile.savingRatePct = Math.max(0, Math.min(10, parseFloat(v) || 0));
      });
      bindNum('rm-loanRate', v => {
        state.profile.loanRatePct = parseFloat(v) || 3.9;
      });
      bindNum('rm-loanTerm', v => {
        state.profile.loanTermYears = parseInt(v, 10) || 30;
      });
      bindNum('rm-jeonseRatio', v => {
        state.profile.jeonseRatioPct = parseInt(v, 10) || 58;
      });
    }

    /**
     * [3페이지 핵심 계산 엔진: 계약금~중도금~입주 잔금 & 월 저축 현실성 산출]
     */
    function calculateContractRoadmap(ann, typeIdx, p, sc) {
      const unitType = ann.types[typeIdx] || ann.types[0];
      const kwTexts = ann.keywords.map(k => k.text).join(' ');
      const isRegulated = ann.supplyCategory.includes('투기과열') || kwTexts.includes('투기과열');
      const mustLive = kwTexts.includes('실거주의무') && !kwTexts.includes('실거주의무없음');
      const explicitlyNoLive = kwTexts.includes('실거주의무없음');
      const isMidInterestFree = kwTexts.includes('중도금무이자');
      const isUnranked = ann.supplyCategory.includes('무순위');
      const isSplit5Pct = kwTexts.includes('계약금5%분납');
      const isTotalDown5 = !isSplit5Pct && kwTexts.includes('계약금5%');
      const isContract20 = kwTexts.includes('계약금20%') || String(unitType.down).includes('20%');

      const price = parseMaxPriceManwon(unitType.price);
      const areaNum = parseInt(unitType.area, 10) || 84;
      const optionBudget = estimateOptionBudget(unitType.area);

      // 계약금 비율 및 1차/2차 분납·단일 5% 조건 반영
      const parsedDown = parseDownPaymentManwon(unitType.down);
      const totalDownRatio = isContract20 ? 0.20 : isTotalDown5 ? 0.05 : 0.10;
      const totalDownPayment = isSplit5Pct ? Math.round(price * 0.10) : (parsedDown || Math.round(price * totalDownRatio));
      const down1st = isSplit5Pct ? (parsedDown || Math.round(price * 0.05)) : totalDownPayment;
      const down2nd = isSplit5Pct ? Math.max(0, totalDownPayment - down1st) : 0;

      // 중도금 / 잔금 (무순위 즉시입주는 잔금 80~90%, 계약금 5% 단지는 잔금 35%)
      const midTotal = isUnranked ? 0 : Math.round(price * 0.60);
      const balancePayment = Math.max(0, price - totalDownPayment - midTotal);

      // 취득세 (생애최초 감면 최대 200만원 반영)
      let acqTaxRate = 0.011;
      if (price > 90000) acqTaxRate = 0.033;
      else if (price > 60000) {
        const pct = ((price / 10000) * (2 / 3) - 3) / 100;
        acqTaxRate = Math.max(0.011, pct * 1.1);
      }
      let acqTax = Math.round(price * acqTaxRate);
      if (p.firstHome && price <= 120000) {
        acqTax = Math.max(0, acqTax - 200);
      }

      // 입주 시점 및 계약 시점 계산 (TODAY_STR 동적 기준)
      const todayParts = getTodayParts();
      const baseYear = todayParts.year;
      const baseMonth = todayParts.month;
      const baseShortLabel = `${String(baseYear).slice(-2)}.${pad2(baseMonth)}`;
      const baseYmLabel = `${baseYear}.${pad2(baseMonth)}`;

      const moveIn = parseMoveInInfo(ann.moveIn);
      const winnerSch = ann.schedules.find(s => s.phase === 'winner');
      let contractMonthIdx = 1;
      let contractDateLabel = `${addMonthsLabel(baseYear, baseMonth, 1)} 중순`;
      if (winnerSch) {
        const [wy, wm, wd] = winnerSch.date.split('-').map(Number);
        const dt = new Date(wy, wm - 1, wd + 14);
        const cy = dt.getFullYear();
        const cm = dt.getMonth() + 1;
        const cd = dt.getDate();
        contractDateLabel = `${cy}년 ${cm}월 ${cd}일경`;
        contractMonthIdx = Math.max(1, Math.min(moveIn.monthsFromToday, (cy - baseYear) * 12 + (cm - baseMonth)));
      }
      const secondDownMonthIdx = isSplit5Pct ? Math.min(moveIn.monthsFromToday, contractMonthIdx + 2) : null;

      // 중도금 후불이자 추산
      const midInterest = (isUnranked || isMidInterestFree)
        ? 0
        : Math.round(midTotal * 0.042 * (moveIn.monthsFromToday / 24));

      // 총 필요 자금
      const totalNeeded = price + optionBudget + acqTax + midInterest;

      // 소득 분석 (2P 계산기 연동)
      const incAnalysis = calculateIncomeAnalysis(p);
      const grossMonthlyMan = Math.round(incAnalysis.totalMonthlyMan);
      const annualIncomeMan = Math.round(grossMonthlyMan * 12);
      const netMonthlyMan = Math.round(grossMonthlyMan * 0.82); // 4대보험·소득세 제외 실수령 추정치

      // 주담대 한도 산출 (LTV vs 스트레스 DSR 40%)
      const loanRate = Number(p.loanRatePct) || 3.9;
      const loanTerm = Number(p.loanTermYears) || 30;
      const nMonths = loanTerm * 12;
      const monthlyRate = (loanRate / 100) / 12;
      const stressMonthlyRate = ((loanRate + 0.75) / 100) / 12;

      const calcDsrMax = (dsrRatio) => {
        const availMonthly = (annualIncomeMan * dsrRatio) / 12;
        if (availMonthly <= 0) return 0;
        if (stressMonthlyRate === 0) return Math.floor(availMonthly * nMonths);
        return Math.floor(availMonthly * ((1 - Math.pow(1 + stressMonthlyRate, -nMonths)) / stressMonthlyRate));
      };
      const calcMonthlyPay = (principal) => {
        if (principal <= 0) return 0;
        if (monthlyRate === 0) return Math.round(principal / nMonths);
        return Math.round(principal * (monthlyRate * Math.pow(1 + monthlyRate, nMonths)) / (Math.pow(1 + monthlyRate, nMonths) - 1));
      };

      const youthCap = p.maritalStatus === 'single' ? 30000 : 40000;
      const youthIncomeLimit = p.maritalStatus === 'single' ? 7000 : 10000;
      const youthOk = p.age !== '' && Number(p.age) > 0 && Number(p.age) <= 39 && p.isHomeless === true && price <= 60000 && areaNum <= 85 && annualIncomeMan <= youthIncomeLimit;
      const youthLimit = youthOk ? Math.min(youthCap, Math.floor(price * 0.80), calcDsrMax(0.45)) : 0;

      const fnOk = p.isHomeless === true && (p.firstHome || p.hasNewborn);
      const fnLimit = fnOk ? Math.min(p.hasNewborn ? 50000 : 60000, Math.floor(price * (isRegulated ? 0.70 : 0.80)), calcDsrMax(0.40)) : 0;

      const genLtv = isRegulated ? 0.50 : 0.70;
      const genLimit = Math.min(Math.floor(price * genLtv), calcDsrMax(0.40));

      let bestLoanName = '일반 시중 주담대';
      let bestLoanLimit = genLimit;
      if (youthLimit > bestLoanLimit) { bestLoanName = '청년주택드림 대출'; bestLoanLimit = youthLimit; }
      if (fnLimit > bestLoanLimit) { bestLoanName = p.hasNewborn ? '신생아 특례 주담대' : '생애최초 주담대'; bestLoanLimit = fnLimit; }

      const fundingMode = mustLive ? 'live' : (p.fundingMode || 'live');
      const jeonseRatio = Number(p.jeonseRatioPct) || 58;
      const jeonseDeposit = Math.round(price * (jeonseRatio / 100));
      const fundingOffset = fundingMode === 'jeonse' ? jeonseDeposit : bestLoanLimit;
      const monthlyLoanPay = fundingMode === 'live' ? calcMonthlyPay(bestLoanLimit) : 0;

      // 입주까지 내가 직접 모아야 하는 총 자기자본
      const totalSelfEquityNeeded = Math.max(0, totalNeeded - fundingOffset);

      // 월별 누적 현금 시뮬레이션 (이자 반영)
      const currentCash = Number(p.cash) || 0;
      const extraFund = Number(p.extraFund) || 0;
      const monthlySave = Number(p.monthlySave) || 0;
      const saveMonthlyRate = ((Number(p.savingRatePct) || 0) / 100) / 12;

      const totalMonths = moveIn.monthsFromToday;
      const series = [];
      let bal = currentCash + extraFund;
      let totalPrincipalSaved = 0;
      let totalInterestEarned = 0;

      series.push({
        monthIdx: 0,
        label: baseShortLabel,
        cumSaved: 0,
        cumInterest: 0,
        totalWealth: Math.round(bal)
      });

      for (let m = 1; m <= totalMonths; m++) {
        const interest = bal * saveMonthlyRate;
        bal = bal + interest + monthlySave;
        totalPrincipalSaved += monthlySave;
        totalInterestEarned += interest;
        series.push({
          monthIdx: m,
          label: addMonthsLabel(baseYear, baseMonth, m),
          cumSaved: Math.round(totalPrincipalSaved),
          cumInterest: Math.round(totalInterestEarned),
          totalWealth: Math.round(bal)
        });
      }

      const finalTotalWealth = series[series.length - 1].totalWealth;
      const totalAvailableFunds = finalTotalWealth + fundingOffset;
      const moveInSurplus = finalTotalWealth - totalSelfEquityNeeded; // >= 0이면 완납 가능!

      // 계약금 1차 시점 검증 (계약금 + 확장 계약금 10%)
      const stage1Needed = down1st + Math.round(optionBudget * 0.10);
      const wealthAtContract = (series[Math.min(contractMonthIdx, series.length - 1)] || series[0]).totalWealth;
      const stage1BalanceAfter = wealthAtContract - stage1Needed;

      // 2차 계약금(5% 분납 단지만 해당)
      const stage2DownNeeded = isSplit5Pct ? down2nd : 0;
      const wealthAt2ndDown = secondDownMonthIdx != null
        ? (series[Math.min(secondDownMonthIdx, series.length - 1)] || series[0]).totalWealth
        : wealthAtContract;
      const stage2DownBalanceAfter = wealthAt2ndDown - stage1Needed - stage2DownNeeded;

      // 입주 잔금일 시점 순수 지출액
      const stage3Needed = balancePayment + Math.round(optionBudget * 0.90) + acqTax + midInterest;

      // ★ 입주까지 부족분을 메우기 위한 "권장 월 저축액" 역산
      const existingGrowthAtMoveIn = (currentCash + extraFund) * Math.pow(1 + saveMonthlyRate, totalMonths);
      const gapFromExisting = totalSelfEquityNeeded - existingGrowthAtMoveIn;
      let requiredMonthlySave = 0;
      if (gapFromExisting > 0) {
        if (saveMonthlyRate > 0) {
          const factor = (Math.pow(1 + saveMonthlyRate, totalMonths) - 1) / saveMonthlyRate;
          requiredMonthlySave = Math.ceil(gapFromExisting / factor);
        } else {
          requiredMonthlySave = Math.ceil(gapFromExisting / totalMonths);
        }
      }

      // 소득 대비 현실성 지표
      const saveRateOfNet = netMonthlyMan > 0 ? (monthlySave / netMonthlyMan) * 100 : (monthlySave > 0 ? 100 : 0);
      const reqSaveRateOfNet = netMonthlyMan > 0 ? (requiredMonthlySave / netMonthlyMan) * 100 : (requiredMonthlySave > 0 ? 100 : 0);
      const loanPayRateOfNet = netMonthlyMan > 0 ? (monthlyLoanPay / netMonthlyMan) * 100 : 0;

      // 종합 현실성 판정 ('REALISTIC' | 'TIGHT' | 'HARD')
      let verdict = {};
      if (moveInSurplus >= 0 && stage1BalanceAfter >= 0 && stage2DownBalanceAfter >= 0 && saveRateOfNet <= 50 && loanPayRateOfNet <= 45) {
        verdict = {
          code: 'REALISTIC',
          badge: '감당 가능 예상 (참고)',
          headline: `모의 계산상 월 ${monthlySave.toLocaleString()}만원 저축으로 입주까지 감당 예상돼요`,
          subline: `계약금부터 입주 잔금까지 흑자 예상이며, 입주 시점 약 ${formatManwonReadable(moveInSurplus)}의 여유가 남습니다. (실제 대출 한도는 은행 심사 필수)`,
          score: 95
        };
      } else if (
        (moveInSurplus >= 0 && (stage1BalanceAfter >= -3000)) ||
        (requiredMonthlySave <= netMonthlyMan * 0.62 && stage1BalanceAfter >= -3000)
      ) {
        const reasons = [];
        if (stage1BalanceAfter < 0) reasons.push(`계약금 단기 ${formatManwonReadable(Math.abs(stage1BalanceAfter))} 부족 예상`);
        if (moveInSurplus < 0) reasons.push(`입주 잔금 ${formatManwonReadable(Math.abs(moveInSurplus))} 부족 예상`);
        if (saveRateOfNet > 50) reasons.push(`월 저축률 ${saveRateOfNet.toFixed(0)}%로 빠듯`);
        if (loanPayRateOfNet > 45) reasons.push(`월 원리금 부담 높음(${loanPayRateOfNet.toFixed(0)}%)`);

        verdict = {
          code: 'TIGHT',
          badge: '조정 필요 예상 (참고)',
          headline: `감당 검토권이지만 자금 조정이 필요해 보여요 (${reasons[0] || '저축률 점검'})`,
          subline: moveInSurplus < 0
            ? `월 저축액을 약 ${requiredMonthlySave.toLocaleString()}만원(세후 추정소득의 ${Math.round(reqSaveRateOfNet)}%)으로 조정하거나 ${mustLive ? '추가 자금을' : '전세 전환 전략을'} 비교해 보세요.`
            : `총량은 맞지만 ${reasons.join(' · ')} 부분을 미리 대비하는 것이 안전합니다.`,
          score: 68
        };
      } else {
        verdict = {
          code: 'HARD',
          badge: '부담 높음 예상 (참고)',
          headline: stage1BalanceAfter < -3000
            ? `당장 계약금부터 약 ${formatManwonReadable(Math.abs(stage1BalanceAfter))} 부족 예상돼 부담이 커요`
            : `입주까지 월 ${requiredMonthlySave.toLocaleString()}만원(소득의 ${Math.round(reqSaveRateOfNet)}%) 저축이 필요해 버거워요`,
          subline: mustLive
            ? '실거주 의무가 적용되는 단지라 전세 전환이 어렵습니다. 계약금 5% 단지나 더 작은 평형을 함께 비교해 보세요.'
            : '현금 부담을 줄이려면 전세 전환 모드, 작은 평형, 또는 계약금 5% 단지를 함께 검토해 보세요.',
          score: 30
        };
      }

      return {
        ann, unitType, areaNum, price, optionBudget, acqTax, midInterest, totalNeeded,
        isRegulated, mustLive, explicitlyNoLive, isMidInterestFree, isUnranked, isSplit5Pct, isTotalDown5, isContract20,
        down1st, down2nd, totalDownPayment, midTotal, balancePayment,
        baseYmLabel, moveIn, contractDateLabel, contractMonthIdx, secondDownMonthIdx,
        grossMonthlyMan, netMonthlyMan, annualIncomeMan,
        fundingMode, bestLoanName, bestLoanLimit, monthlyLoanPay, jeonseRatio, jeonseDeposit, fundingOffset,
        totalSelfEquityNeeded, currentCash, extraFund, monthlySave, totalMonths,
        series, totalPrincipalSaved: Math.round(totalPrincipalSaved), totalInterestEarned: Math.round(totalInterestEarned),
        finalTotalWealth, totalAvailableFunds, moveInSurplus,
        stage1Needed, wealthAtContract, stage1BalanceAfter,
        stage2DownNeeded, stage2DownBalanceAfter, stage3Needed,
        requiredMonthlySave, saveRateOfNet, reqSaveRateOfNet, loanPayRateOfNet,
        verdict
      };
    }

    /**
     * [3페이지 전체 렌더링] (현금 성장 곡선 그래프 제거 · 조달 막대 & 세부 금액 표 중심)
     */
    function renderPage3() {
      ensureRoadmapSelection();
      const p = state.profile;
      const sc = calculateSubscriptionScores(p);

      // 1) 상단 지원가능 공고 선택기 데이터 준비
      const allEvaluated = ANNOUNCEMENTS.map(ann => {
        const diag = getDetailedAnnouncementDiagnosis(ann, p, sc);
        const rmPreview = calculateContractRoadmap(ann, 0, p, sc);
        return { ann, diag, rmPreview };
      });

      const listForSelector = (state.roadmapFilterMode === 'eligible'
        ? allEvaluated.filter(x => x.diag.overall.code !== 'STOP')
        : allEvaluated
      ).sort((a, b) => {
        const eligDiff = (b.diag.overall.code !== 'STOP' ? 1 : 0) - (a.diag.overall.code !== 'STOP' ? 1 : 0);
        if (eligDiff !== 0) return eligDiff;
        return b.rmPreview.verdict.score - a.rmPreview.verdict.score || b.diag.overall.priority - a.diag.overall.priority;
      });

      const fEligBtn = document.getElementById('rm-filter-eligible');
      const fAllBtn = document.getElementById('rm-filter-all');
      if (fEligBtn && fAllBtn) {
        const onCls = 'px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition whitespace-nowrap bg-white text-emerald-700 shadow-xs';
        const offCls = 'px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition whitespace-nowrap text-slate-600 hover:text-slate-900';
        fEligBtn.className = state.roadmapFilterMode === 'eligible' ? onCls : offCls;
        fAllBtn.className = state.roadmapFilterMode === 'all' ? onCls : offCls;
      }

      const selectorEl = document.getElementById('p3-complex-selector');
      if (selectorEl) {
        if (listForSelector.length === 0) {
          selectorEl.innerHTML = `<div class="w-full rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-800 font-bold">현재 자격으로 지원 가능한 공고가 없어요. '전체 공고'를 눌러 미리 자금을 시뮬레이션하거나 2페이지에서 조건을 확인해 보세요.</div>`;
        } else {
          selectorEl.innerHTML = listForSelector.map(({ ann, diag, rmPreview }) => {
            const isActive = ann.id === state.roadmapAnnouncementId;
            const eligBadge = diag.overall.code === 'GO'
              ? 'bg-emerald-100 text-emerald-700'
              : diag.overall.code === 'WARN'
                ? 'bg-amber-100 text-amber-800'
                : 'bg-rose-100 text-rose-700';
            const cashBadge = rmPreview.verdict.code === 'REALISTIC'
              ? 'bg-emerald-600 text-white'
              : rmPreview.verdict.code === 'TIGHT'
                ? 'bg-amber-500 text-white'
                : 'bg-rose-600 text-white';
            const cashLabel = rmPreview.verdict.code === 'REALISTIC' ? '자금 충분' : rmPreview.verdict.code === 'TIGHT' ? '타이트' : '부족';
            return `
              <button
                onclick="selectRoadmapAnnouncement('${ann.id}')"
                class="min-w-[188px] max-w-[215px] text-left rounded-xl border-2 px-2.5 py-2 transition shrink-0 flex flex-col justify-between gap-1.5 ${
                  isActive
                    ? 'border-blue-600 bg-blue-50/50 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-blue-300'
                }"
              >
                <div class="space-y-0.5">
                  <div class="flex items-center justify-between gap-1">
                    <span class="text-[10px] font-bold px-1.5 py-px rounded ${eligBadge}">${diag.overall.shortLabel.replace(/\s*\([O△✕]\)/, '')}</span>
                    <span class="text-[10px] font-extrabold px-1.5 py-px rounded ${cashBadge}">${cashLabel}</span>
                  </div>
                  <div class="text-xs font-extrabold text-slate-900 truncate">${ann.shortName}</div>
                  <div class="text-[10px] text-slate-500 truncate">${ann.region} · ${ann.moveIn}</div>
                </div>
                <div class="text-[11px] font-bold text-blue-700 tabular-nums">
                  계약금 ${formatManwonReadable(rmPreview.stage1Needed)}
                </div>
              </button>
            `;
          }).join('');
        }
      }

      // 2) 선택된 공고 + 평형 기준 상세 로드맵 계산
      const ann = ANNOUNCEMENTS.find(a => a.id === state.roadmapAnnouncementId) || ANNOUNCEMENTS[0];
      const diag = getDetailedAnnouncementDiagnosis(ann, p, sc);
      const rm = calculateContractRoadmap(ann, state.roadmapTypeIndex, p, sc);

      // 평형 선택 바 + 이 아파트 예상 납부 금액(계약금·중도금·입주 시·총 필요자금) 최상단 즉시 표시
      const typeBar = document.getElementById('p3-selected-type-bar');
      if (typeBar) {
        const downRatioLabel = rm.isSplit5Pct ? '1차 5%+2차 5%' : rm.isContract20 ? '20%' : rm.isTotalDown5 ? '5%' : '10%';
        const moveInCashOutOfPocket = Math.max(0, rm.totalSelfEquityNeeded - rm.stage1Needed - rm.stage2DownNeeded);
        typeBar.innerHTML = `
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
            <div class="space-y-1 min-w-0">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700">${ann.region} · ${ann.supplyCategory}</span>
                ${rm.isSplit5Pct ? '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">1차 계약금 5% 분납</span>' : rm.isTotalDown5 ? '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">계약금 5% · 잔금 35%</span>' : ''}
                ${rm.isMidInterestFree ? '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">중도금 무이자</span>' : ''}
                ${rm.mustLive ? '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">실거주의무 (전세불가)</span>' : rm.explicitlyNoLive ? '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">전세 전환 가능</span>' : ''}
              </div>
              <div class="text-sm sm:text-base font-black text-slate-900">${ann.name} <span class="text-xs font-semibold text-slate-500">· ${rm.moveIn.label} (${rm.totalMonths}개월 남음)</span></div>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 shrink-0">
              <span class="text-[11px] font-bold text-slate-500 mr-0.5">평형:</span>
              ${ann.types.map((t, idx) => {
                const active = idx === state.roadmapTypeIndex;
                return `
                  <button
                    onclick="selectRoadmapType(${idx})"
                    class="px-2.5 py-1.5 rounded-xl border text-xs font-extrabold transition tabular-nums whitespace-nowrap ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                    }"
                  >
                    ${t.area} <span class="font-semibold opacity-80">(${t.price})</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <!-- ★ 이 아파트 시기별 예상 납부 금액 4칸 강조 요약 (음영·색상 대비 강화) -->
          <div class="pt-3 border-t border-slate-200/90 space-y-2">
            <div class="flex items-center justify-between text-[11px]">
              <span class="font-extrabold text-slate-800">💳 이 아파트 시기별 예상 납부 금액</span>
              <span class="text-slate-500 font-semibold">평형 변경 시 즉시 재계산</span>
            </div>
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 tabular-nums">
              <!-- ① 계약금 (선명한 블루 음영) -->
              <div class="rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100/70 border-2 border-blue-300 px-3.5 py-2.5 shadow-sm space-y-1">
                <div class="flex items-center justify-between gap-1">
                  <span class="text-[11px] font-extrabold text-blue-900">① 계약 시 (계약금)</span>
                  <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-blue-600 text-white">${downRatioLabel}</span>
                </div>
                <div class="text-base sm:text-lg font-black text-blue-950 tracking-tight">약 ${formatManwonReadable(rm.stage1Needed)}</div>
                <div class="text-[10.5px] font-semibold text-blue-800/85 truncate">${rm.isSplit5Pct ? `1차+확장10% · 2차 +${formatManwonReadable(rm.down2nd)}` : `계약금 ${formatManwonReadable(rm.totalDownPayment)} + 확장10%`}</div>
              </div>

              <!-- ② 중도금 (선명한 앰버/골드 음영) -->
              <div class="rounded-2xl bg-gradient-to-br from-amber-50 to-amber-100/70 border-2 border-amber-300 px-3.5 py-2.5 shadow-sm space-y-1">
                <div class="flex items-center justify-between gap-1">
                  <span class="text-[11px] font-extrabold text-amber-900">② 중도금 (공사 중)</span>
                  <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-amber-600 text-white">${rm.isUnranked ? '없음' : rm.isMidInterestFree ? '무이자' : '집단대출'}</span>
                </div>
                <div class="text-base sm:text-lg font-black text-amber-950 tracking-tight">${rm.isUnranked ? '0원' : `약 ${formatManwonReadable(rm.midTotal)}`}</div>
                <div class="text-[10.5px] font-semibold text-amber-900/85 truncate">${rm.isUnranked ? '무순위 즉시입주 · 중도금 없음' : rm.isMidInterestFree ? '60% 집단대출 · 이자 0원' : `60% 집단대출 · 후불이자 약 ${formatManwonReadable(rm.midInterest)}`}</div>
              </div>

              <!-- ③ 입주 시 (선명한 인디고/바이올렛 음영) -->
              <div class="rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-100/75 border-2 border-indigo-300 px-3.5 py-2.5 shadow-sm space-y-1">
                <div class="flex items-center justify-between gap-1">
                  <span class="text-[11px] font-extrabold text-indigo-900">③ 입주 시 (잔금+부대비)</span>
                  <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-indigo-600 text-white">${rm.moveIn.label.split(' ')[0]}</span>
                </div>
                <div class="text-base sm:text-lg font-black text-indigo-950 tracking-tight">약 ${formatManwonReadable(rm.stage3Needed)}</div>
                <div class="text-[10.5px] font-semibold text-indigo-900/85 truncate">잔금 ${formatManwonReadable(rm.balancePayment)} + 옵션·취득세${rm.midInterest > 0 ? '·이자' : ''}</div>
              </div>

              <!-- ④ 총 필요 자금 (진한 다크 네이비 + 에메랄드 강조) -->
              <div class="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-slate-700 text-white px-3.5 py-2.5 shadow-md space-y-1">
                <div class="flex items-center justify-between gap-1">
                  <span class="text-[11px] font-extrabold text-slate-200">총 필요 (분양+부대비)</span>
                  <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-emerald-500/25 text-emerald-300 border border-emerald-400/30">분양 ${formatManwonReadable(rm.price)}</span>
                </div>
                <div class="text-base sm:text-lg font-black text-white tracking-tight">약 ${formatManwonReadable(rm.totalNeeded)}</div>
                <div class="text-[10.5px] font-semibold text-slate-200 truncate">${rm.fundingMode === 'jeonse' ? '전세' : '대출'} 제외 실현금 약 <strong class="text-emerald-300 font-black">${formatManwonReadable(rm.totalSelfEquityNeeded)}</strong>${moveInCashOutOfPocket > 0 ? '' : ' (계약금 충분)'}</div>
              </div>
            </div>
          </div>
        `;
      }

      // 3) 최상단 현실성 판정 히어로 배너
      const heroTheme = {
        REALISTIC: {
          card: 'bg-white border-emerald-300 ring-2 ring-emerald-100/80',
          bg: 'bg-gradient-to-r from-emerald-50 via-emerald-50/50 to-white',
          iconBg: 'bg-emerald-600 text-white',
          icon: '✓',
          pill: 'bg-emerald-600 text-white',
          title: 'text-emerald-950'
        },
        TIGHT: {
          card: 'bg-white border-amber-300 ring-2 ring-amber-100/80',
          bg: 'bg-gradient-to-r from-amber-50 via-amber-50/50 to-white',
          iconBg: 'bg-amber-500 text-white',
          icon: '△',
          pill: 'bg-amber-500 text-white',
          title: 'text-amber-950'
        },
        HARD: {
          card: 'bg-white border-rose-300 ring-2 ring-rose-100/80',
          bg: 'bg-gradient-to-r from-rose-50 via-rose-50/50 to-white',
          iconBg: 'bg-rose-600 text-white',
          icon: '!',
          pill: 'bg-rose-600 text-white',
          title: 'text-rose-950'
        }
      }[rm.verdict.code];

      const heroEl = document.getElementById('p3-verdict-hero');
      if (heroEl) {
        const line1Ok = rm.stage1BalanceAfter >= 0;
        const line2Ok = rm.moveInSurplus >= 0;
        const line3Tone = rm.fundingMode === 'jeonse'
          ? 'emerald'
          : rm.loanPayRateOfNet <= 35
            ? 'emerald'
            : rm.loanPayRateOfNet <= 45
              ? 'amber'
              : 'rose';
        const line3StatusLabel = rm.fundingMode === 'jeonse'
          ? '월 대출이자 0원 (전세)'
          : rm.loanPayRateOfNet <= 35
            ? '안정권'
            : rm.loanPayRateOfNet <= 45
              ? '약간 빠듯'
              : '상환 부담 주의';

        heroEl.className = `rounded-3xl border-2 shadow-panel overflow-hidden ${heroTheme.card}`;
        heroEl.innerHTML = `
          <div class="p-3.5 sm:p-4 ${heroTheme.bg} space-y-3">
            <div class="flex items-start gap-3.5 min-w-0">
              <div class="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center text-xl font-black shadow-sm shrink-0 ${heroTheme.iconBg}">
                ${heroTheme.icon}
              </div>
              <div class="space-y-1.5 min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${heroTheme.pill}">${rm.verdict.badge}</span>
                  <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700">${rm.fundingMode === 'jeonse' ? `전세 전환 (전세가율 ${rm.jeonseRatio}%)` : `실거주 (${rm.bestLoanName})`}</span>
                  <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">2P 자격: ${diag.overall.shortLabel}</span>
                </div>
                <h2 class="text-base sm:text-lg font-black tracking-tight ${heroTheme.title}">${rm.verdict.headline}</h2>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${rm.verdict.subline}</p>
              </div>
            </div>

            <!-- ★ 3줄 현실 성적표 (핵심 차별화 요약) -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 tabular-nums">
              <div class="rounded-2xl bg-white border ${line1Ok ? 'border-emerald-200' : 'border-rose-200'} p-3.5 space-y-1 shadow-xs">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[11px] font-extrabold text-slate-500">1. 당장 낼 계약금</span>
                  <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full ${line1Ok ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">${line1Ok ? '통과 예상' : '부족 예상'}</span>
                </div>
                <div class="text-sm sm:text-base font-black ${line1Ok ? 'text-emerald-700' : 'text-rose-600'}">
                  ${line1Ok ? `납부 후 ${formatManwonReadable(rm.stage1BalanceAfter)} 남음` : `약 ${formatManwonReadable(Math.abs(rm.stage1BalanceAfter))} 부족`}
                </div>
                <div class="text-[11px] text-slate-500">필요 ${formatManwonReadable(rm.stage1Needed)} vs 가용 ${formatManwonReadable(rm.wealthAtContract)}</div>
              </div>

              <div class="rounded-2xl bg-white border ${line2Ok ? 'border-emerald-200' : 'border-amber-200'} p-3.5 space-y-1 shadow-xs">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[11px] font-extrabold text-slate-500">2. 입주 때까지 저축 (${rm.totalMonths}개월)</span>
                  <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full ${line2Ok ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}">${line2Ok ? '충분 예상' : '증액 필요'}</span>
                </div>
                <div class="text-sm sm:text-base font-black ${line2Ok ? 'text-slate-900' : 'text-amber-700'}">
                  월 ${rm.monthlySave.toLocaleString()}만 · 입주 ${rm.moveInSurplus >= 0 ? `+${formatManwonReadable(rm.moveInSurplus)}` : `-${formatManwonReadable(Math.abs(rm.moveInSurplus))}`}
                </div>
                <div class="text-[11px] text-slate-500">${rm.requiredMonthlySave === 0 ? '추가 저축 없이도 목표 달성 예상' : `목표 완납 권장: 월 ${rm.requiredMonthlySave.toLocaleString()}만원`}</div>
              </div>

              <div class="rounded-2xl bg-white border ${line3Tone === 'emerald' ? 'border-emerald-200' : line3Tone === 'amber' ? 'border-amber-200' : 'border-rose-200'} p-3.5 space-y-1 shadow-xs">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[11px] font-extrabold text-slate-500">3. 입주 후 매달 대출금</span>
                  <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full ${line3Tone === 'emerald' ? 'bg-emerald-100 text-emerald-700' : line3Tone === 'amber' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-700'}">${line3StatusLabel}</span>
                </div>
                <div class="text-sm sm:text-base font-black ${line3Tone === 'rose' ? 'text-rose-600' : 'text-slate-900'}">
                  ${rm.fundingMode === 'jeonse' ? '월 0원 (전세 보증금 충당)' : `월 약 ${rm.monthlyLoanPay.toLocaleString()}만원`}
                </div>
                <div class="text-[11px] text-slate-500">
                  ${rm.fundingMode === 'jeonse'
                    ? `예상 전세 ${formatManwonReadable(rm.jeonseDeposit)} · 만기 반환 계획 필요`
                    : `추정 실수령(월 ${rm.netMonthlyMan.toLocaleString()}만)의 ${rm.loanPayRateOfNet.toFixed(0)}%`}
                </div>
              </div>
            </div>
          </div>

          <div class="px-4 sm:px-6 py-2.5 bg-white border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-bold text-slate-500">⚡ 빠른 조정:</span>
              ${rm.requiredMonthlySave > 0 && rm.requiredMonthlySave <= 1500
                ? `<button onclick="applyRecommendedMonthlySave(${rm.requiredMonthlySave})" class="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 font-bold transition">
                    권장 월 저축액(${rm.requiredMonthlySave.toLocaleString()}만원) 대입
                  </button>`
                : ''
              }
              ${!rm.mustLive && rm.fundingMode === 'live'
                ? `<button onclick="setRoadmapFundingMode('jeonse')" class="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 font-bold transition">
                    전세 전환으로 비교
                  </button>`
                : ''
              }
              <button onclick="openPage2ForAnnouncement('${ann.id}')" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-bold transition">
                2P 자격 상세
              </button>
            </div>
            ${ann.sourceUrl ? `
              <a href="${ann.sourceUrl}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold transition whitespace-nowrap">
                공식 모집공고 원문 확인 ↗
              </a>
            ` : ''}
          </div>
        `;
      }

      // 4) 좌측 컨트롤 내부 보조 텍스트 & 실거주/전세 토글 상태 갱신
      const saveRatioEl = document.getElementById('rm-save-income-ratio');
      if (saveRatioEl) {
        const rateCls = rm.saveRateOfNet <= 40 ? 'text-emerald-700' : rm.saveRateOfNet <= 55 ? 'text-amber-700' : 'text-rose-600';
        const rateMsg = rm.saveRateOfNet <= 40 ? '현실적·건전한 저축률' : rm.saveRateOfNet <= 55 ? '조금 타이트한 저축률' : '생활비 압박 주의 (비현실적 위험)';
        saveRatioEl.innerHTML = `
          <div class="flex items-center justify-between font-bold tabular-nums">
            <span class="text-slate-600">세후 추정 월소득 (약 ${rm.netMonthlyMan.toLocaleString()}만) 대비</span>
            <span class="${rateCls}">${rm.saveRateOfNet.toFixed(0)}% · ${rateMsg}</span>
          </div>
          <div class="w-full h-1.5 rounded-full bg-white border border-blue-200/80 overflow-hidden mt-1.5">
            <div class="h-full rounded-full ${rm.saveRateOfNet <= 40 ? 'bg-emerald-500' : rm.saveRateOfNet <= 55 ? 'bg-amber-500' : 'bg-rose-500'} bar-animate" style="width: ${Math.min(100, rm.saveRateOfNet).toFixed(1)}%"></div>
          </div>
        `;
      }

      const modeLiveBtn = document.getElementById('rm-mode-live');
      const modeJeonseBtn = document.getElementById('rm-mode-jeonse');
      const liveBox = document.getElementById('rm-live-controls');
      const jeonseBox = document.getElementById('rm-jeonse-controls');
      const lockNote = document.getElementById('rm-jeonse-lock-note');

      if (lockNote) {
        if (rm.mustLive) {
          lockNote.textContent = '실거주 의무로 전세 불가';
          lockNote.className = 'text-[10px] font-bold text-rose-600';
        } else if (rm.explicitlyNoLive) {
          lockNote.textContent = '전세 전환 가능 단지';
          lockNote.className = 'text-[10px] font-bold text-emerald-600';
        } else {
          lockNote.textContent = '전세 여부 공고 원문 확인';
          lockNote.className = 'text-[10px] font-bold text-amber-600';
        }
      }

      if (modeLiveBtn && modeJeonseBtn) {
        if (rm.fundingMode === 'live') {
          modeLiveBtn.className = 'py-2.5 px-2.5 rounded-xl border border-blue-600 bg-blue-600 text-white text-xs font-bold transition shadow-xs';
          modeJeonseBtn.className = rm.mustLive
            ? 'py-2.5 px-2.5 rounded-xl border border-slate-200 bg-slate-100 text-slate-400 text-xs font-bold cursor-not-allowed'
            : 'py-2.5 px-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-emerald-50 text-xs font-bold transition';
          liveBox.classList.remove('hidden');
          jeonseBox.classList.add('hidden');
        } else {
          modeJeonseBtn.className = 'py-2.5 px-2.5 rounded-xl border border-emerald-600 bg-emerald-600 text-white text-xs font-bold transition shadow-xs';
          modeLiveBtn.className = 'py-2.5 px-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-blue-50 text-xs font-bold transition';
          jeonseBox.classList.remove('hidden');
          liveBox.classList.add('hidden');
        }
      }

      const setTxt = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
      const setHtm = (id, h) => { const el = document.getElementById(id); if (el) el.innerHTML = h; };
      setTxt('rm-loanRate-label', `${(Number(p.loanRatePct) || 3.9).toFixed(1)}%`);
      setTxt('rm-loanTerm-label', `${Number(p.loanTermYears) || 30}년`);
      setHtm('rm-loan-summary-line', `
        적용 상품: <strong class="text-slate-900">${rm.bestLoanName}</strong> · 최대 한도 <strong class="text-blue-700">${formatManwonReadable(rm.bestLoanLimit)}</strong><br/>
        입주 후 예상 월 원리금: <strong class="${rm.loanPayRateOfNet > 45 ? 'text-rose-600' : 'text-slate-900'}">약 ${rm.monthlyLoanPay.toLocaleString()}만원</strong> (세후 추정소득의 ${rm.loanPayRateOfNet.toFixed(0)}%)
      `);

      setTxt('rm-jeonseRatio-label', `${rm.jeonseRatio}%`);
      setHtm('rm-jeonse-summary-line', `
        예상 전세보증금: <strong>${formatManwonReadable(rm.jeonseDeposit)}</strong> (분양가 ${formatManwonReadable(rm.price)} × ${rm.jeonseRatio}%)<br/>
        입주 시 대출이자 <strong>0원</strong> · 단, 만기 시 보증금 반환 계획 필요
      `);

      // 5) 우측: 총 소요 자금 vs 조달 구조 누적 막대 비교 + 핵심 금액 요약 표 (성장 곡선 제거)
      const barsCard = document.getElementById('p3-funding-bars-card');
      if (barsCard) {
        const maxBar = Math.max(rm.totalNeeded, rm.totalAvailableFunds, 1);
        const wNeeded = (rm.totalNeeded / maxBar) * 100;
        const wCash = ((rm.currentCash + rm.extraFund) / maxBar) * 100;
        const wSave = ((rm.totalPrincipalSaved + rm.totalInterestEarned) / maxBar) * 100;
        const wOff = (rm.fundingOffset / maxBar) * 100;
        const coveragePct = Math.round((rm.totalAvailableFunds / Math.max(1, rm.totalNeeded)) * 100);

        barsCard.innerHTML = `
          <div class="space-y-4">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span class="text-[11px] font-extrabold text-slate-400">${rm.baseYmLabel} ~ ${rm.moveIn.label} (${rm.totalMonths}개월 기준)</span>
                <h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">총 소요 자금 vs 조달 구조 한눈 비교</h3>
              </div>
              <span class="text-xs font-extrabold px-2.5 py-1 rounded-full border tabular-nums ${coveragePct >= 100 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200'}">
                총 충당률 ${coveragePct}%
              </span>
            </div>

            <!-- 누적 비교 막대 -->
            <div class="space-y-3 text-xs tabular-nums">
              <div>
                <div class="flex justify-between font-bold mb-1.5">
                  <span class="text-slate-700">총 소요 (분양+옵션+취득세+이자)</span>
                  <strong class="text-slate-900">${formatManwonReadable(rm.totalNeeded)}</strong>
                </div>
                <div class="h-7 rounded-xl bg-slate-100 overflow-hidden">
                  <div class="h-full bg-slate-800 bar-animate flex items-center justify-end pr-3 text-[10px] font-bold text-white" style="width: ${wNeeded.toFixed(1)}%">
                    분양 ${formatManwonReadable(rm.price)} · 부대 ${formatManwonReadable(rm.optionBudget + rm.acqTax + rm.midInterest)}
                  </div>
                </div>
              </div>
              <div>
                <div class="flex justify-between font-bold mb-1.5">
                  <span class="text-blue-700">조달 (현금 + 월저축·이자 + ${rm.fundingMode === 'jeonse' ? '전세' : '대출'})</span>
                  <strong class="${rm.moveInSurplus >= 0 ? 'text-emerald-700' : 'text-rose-600'}">${formatManwonReadable(rm.totalAvailableFunds)}</strong>
                </div>
                <div class="h-7 rounded-xl bg-slate-100 overflow-hidden flex">
                  <div class="h-full bg-emerald-500 bar-animate" style="width: ${wCash.toFixed(1)}%" title="현재현금+추가자금"></div>
                  <div class="h-full bg-teal-400 bar-animate" style="width: ${wSave.toFixed(1)}%" title="월저축+예적금이자"></div>
                  <div class="h-full bg-blue-600 bar-animate" style="width: ${wOff.toFixed(1)}%" title="${rm.fundingMode === 'jeonse' ? '전세보증금' : '주담대'}"></div>
                </div>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-slate-600 tabular-nums">
              <span class="inline-flex items-center gap-1.5"><i class="w-2.5 h-2.5 rounded-xs bg-emerald-500"></i>현금·추가 ${formatManwonReadable(rm.currentCash + rm.extraFund)}</span>
              <span class="inline-flex items-center gap-1.5"><i class="w-2.5 h-2.5 rounded-xs bg-teal-400"></i>저축·이자 ${formatManwonReadable(rm.totalPrincipalSaved + rm.totalInterestEarned)}</span>
              <span class="inline-flex items-center gap-1.5"><i class="w-2.5 h-2.5 rounded-xs bg-blue-600"></i>${rm.fundingMode === 'jeonse' ? '전세보증금' : '주담대'} ${formatManwonReadable(rm.fundingOffset)}</span>
            </div>
          </div>

          <!-- 세부 소요 / 조달 항목 표 -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs tabular-nums pt-3 border-t border-slate-100">
            <div class="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2">
              <div class="text-[11px] font-extrabold text-slate-800">지출 구성 (입주까지 총액)</div>
              <div class="flex justify-between text-slate-600"><span>공급 분양가</span><strong class="text-slate-900">${formatManwonReadable(rm.price)}</strong></div>
              <div class="flex justify-between text-slate-600"><span>발코니·옵션(추정)</span><strong class="text-slate-900">${formatManwonReadable(rm.optionBudget)}</strong></div>
              <div class="flex justify-between text-slate-600"><span>취득세(생애최초 반영)</span><strong class="text-slate-900">${formatManwonReadable(rm.acqTax)}</strong></div>
              <div class="flex justify-between text-slate-600"><span>중도금 후불이자</span><strong class="text-slate-900">${rm.midInterest === 0 ? '0원 (무이자)' : formatManwonReadable(rm.midInterest)}</strong></div>
              <div class="pt-1.5 border-t border-slate-200 flex justify-between font-extrabold text-slate-900">
                <span>총 필요 자금</span><span>${formatManwonReadable(rm.totalNeeded)}</span>
              </div>
            </div>

            <div class="rounded-2xl bg-blue-50/40 border border-blue-200/80 p-3.5 space-y-2">
              <div class="text-[11px] font-extrabold text-blue-900">조달 구성 (입주 시점 예상)</div>
              <div class="flex justify-between text-slate-600"><span>보유 현금 + 추가자금</span><strong class="text-slate-900">${formatManwonReadable(rm.currentCash + rm.extraFund)}</strong></div>
              <div class="flex justify-between text-slate-600"><span>월 저축 원금(${rm.totalMonths}개월)</span><strong class="text-blue-700">+${formatManwonReadable(rm.totalPrincipalSaved)}</strong></div>
              <div class="flex justify-between text-slate-600"><span>예적금 세후 이자</span><strong class="text-emerald-700">+${formatManwonReadable(rm.totalInterestEarned)}</strong></div>
              <div class="flex justify-between text-slate-600"><span>${rm.fundingMode === 'jeonse' ? '예상 전세보증금' : rm.bestLoanName}</span><strong class="text-blue-800">${formatManwonReadable(rm.fundingOffset)}</strong></div>
              <div class="pt-1.5 border-t border-blue-200 flex justify-between font-extrabold text-blue-900">
                <span>목표 자기자본</span><span>${formatManwonReadable(rm.totalSelfEquityNeeded)}</span>
              </div>
            </div>
          </div>

          <!-- 핵심 3지표 요약 타일 -->
          <div class="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-center text-xs tabular-nums">
            <div class="rounded-xl bg-slate-50 p-2.5 border border-slate-100">
              <span class="block text-[10px] font-bold text-slate-400">출발 현금(+추가)</span>
              <strong class="text-sm font-black text-slate-900">${formatManwonReadable(rm.currentCash + rm.extraFund)}</strong>
            </div>
            <div class="rounded-xl bg-blue-50/70 p-2.5 border border-blue-100">
              <span class="block text-[10px] font-bold text-blue-600">입주 전 저축·이자</span>
              <strong class="text-sm font-black text-blue-800">+${formatManwonReadable(rm.totalPrincipalSaved + rm.totalInterestEarned)}</strong>
            </div>
            <div class="rounded-xl ${rm.moveInSurplus >= 0 ? 'bg-emerald-50 border border-emerald-200' : 'bg-rose-50 border border-rose-200'} p-2.5">
              <span class="block text-[10px] font-bold ${rm.moveInSurplus >= 0 ? 'text-emerald-600' : 'text-rose-600'}">목표 대비 최종</span>
              <strong class="text-sm font-black ${rm.moveInSurplus >= 0 ? 'text-emerald-700' : 'text-rose-700'}">${rm.moveInSurplus >= 0 ? '+' : '-'}${formatManwonReadable(Math.abs(rm.moveInSurplus))}</strong>
            </div>
          </div>
        `;
      }

    }
