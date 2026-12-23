    /**
     * =====================================================================
     * [2P · 공공임대 탭] 공공임대(행복·통합·국민·영구) 프로필 · 계산 엔진 · 렌더링
     * =====================================================================
     */
    function loadRentalProfile() {
      try {
        const raw = localStorage.getItem(RENTAL_PROFILE_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            state.rentalProfile = { ...DEFAULT_RENTAL_PROFILE, ...parsed };
            state.rentalProfile.region = normalizeUserRegion(state.rentalProfile.region);
            if (state.rentalProfile.workRegion && state.rentalProfile.workRegion !== 'same') {
              state.rentalProfile.workRegion = normalizeUserRegion(state.rentalProfile.workRegion);
            }
          }
        }
      } catch (err) {
        console.warn('임대 프로필 불러오기 실패:', err);
      }
    }

    function saveRentalProfile() {
      try {
        localStorage.setItem(RENTAL_PROFILE_STORAGE_KEY, JSON.stringify(state.rentalProfile));
      } catch (err) {
        console.warn('임대 프로필 저장 실패:', err);
      }
    }

    function resetRentalProfile() {
      state.rentalProfile = { ...DEFAULT_RENTAL_PROFILE };
      saveRentalProfile();
      syncRentalInputs();
      updateHeaderScorePill();
      renderPage2Rental();
      renderAll();
      showToast('공공임대 프로필을 기본값으로 초기화했어요.');
    }

    function syncIncomeFromSaleProfile() {
      const a = calculateIncomeAnalysis(state.profile);
      state.rentalProfile.monthlyIncomeMan = Math.round(a.totalMonthlyMan);
      state.rentalProfile.region = state.profile.region;
      state.rentalProfile.cash = state.profile.cash;
      state.rentalProfile.monthlySave = state.profile.monthlySave;
      saveRentalProfile();
      syncRentalInputs();
      renderPage2Rental();
      renderAll();
      showToast(`2P 소득(월 ${state.rentalProfile.monthlyIncomeMan.toLocaleString()}만)·현금·지역을 불러왔어요!`, 'blue');
    }

    function toggleRentalIncomeTable() {
      state.rentalIncomeTableOpen = !state.rentalIncomeTableOpen;
      const wrap = document.getElementById('rp-income-table-wrap');
      const btn = document.getElementById('btn-toggle-rp-inc-table');
      if (wrap) wrap.classList.toggle('hidden', !state.rentalIncomeTableOpen);
      if (btn) btn.textContent = state.rentalIncomeTableOpen ? '📊 2026 공공임대 소득 기준표 접기 ↑' : '📊 2026 공공임대 소득 기준표 보기 ↓';
      if (state.rentalIncomeTableOpen) renderRentalIncomeTable();
    }

    function syncRentalInputs() {
      const rp = state.rentalProfile;
      const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
      const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = Boolean(v); };

      setVal('rp-tier', rp.tier);
      setVal('rp-age', rp.age);
      setChk('rp-selfHomeless', rp.selfHomeless);
      setChk('rp-hhHomeless', rp.hhHomeless);
      setVal('rp-hhSize', String(rp.hhSize));
      setVal('rp-children', rp.children);
      setVal('rp-newbornAfter2023', String(rp.newbornAfter2023 || 0));
      setChk('rp-dualIncome', rp.dualIncome);
      setChk('rp-isBenefit', rp.isBenefit);
      setVal('rp-region', rp.region);
      setVal('rp-workRegion', rp.workRegion);
      setVal('rp-subPayCount', rp.subPayCount);
      setVal('rp-monthlySave', rp.monthlySave);
      setVal('rp-monthlyIncomeMan', rp.monthlyIncomeMan);
      setVal('rp-assetRealEstate', rp.assetRealEstate);
      setVal('rp-assetFinancial', rp.assetFinancial);
      setVal('rp-assetDebt', rp.assetDebt);
      setVal('rp-cash', rp.cash);
      setChk('rp-hasCar', rp.hasCar);
      setVal('rp-carValue', rp.hasCar ? rp.carValue : 0);
      const carEl = document.getElementById('rp-carValue');
      if (carEl) carEl.disabled = !rp.hasCar;
    }

    function bindRentalInputs() {
      const onChange = (fn) => {
        fn();
        saveRentalProfile();
        updateHeaderScorePill();
        renderPage2Rental();
        renderAll();
      };
      const bindSel = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('change', e => onChange(() => fn(e.target.value))); };
      const bindNum = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('input', e => onChange(() => fn(e.target.value))); };
      const bindChk = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('change', e => onChange(() => fn(e.target.checked))); };

      bindSel('rp-tier', v => { state.rentalProfile.tier = v; });
      bindNum('rp-age', v => { state.rentalProfile.age = Math.max(18, Math.min(95, parseInt(v, 10) || 18)); });
      bindChk('rp-selfHomeless', c => { state.rentalProfile.selfHomeless = c; });
      bindChk('rp-hhHomeless', c => { state.rentalProfile.hhHomeless = c; });
      bindSel('rp-hhSize', v => { state.rentalProfile.hhSize = parseInt(v, 10) || 1; });
      bindNum('rp-children', v => { state.rentalProfile.children = Math.max(0, Math.min(6, parseInt(v, 10) || 0)); });
      bindSel('rp-newbornAfter2023', v => { state.rentalProfile.newbornAfter2023 = parseInt(v, 10) || 0; });
      bindChk('rp-dualIncome', c => { state.rentalProfile.dualIncome = c; });
      bindChk('rp-isBenefit', c => { state.rentalProfile.isBenefit = c; });
      bindSel('rp-region', v => { state.rentalProfile.region = v; });
      bindSel('rp-workRegion', v => { state.rentalProfile.workRegion = v; });
      bindNum('rp-subPayCount', v => { state.rentalProfile.subPayCount = Math.max(0, parseInt(v, 10) || 0); });
      bindNum('rp-monthlySave', v => { state.rentalProfile.monthlySave = Math.max(0, parseInt(v, 10) || 0); });
      bindNum('rp-monthlyIncomeMan', v => { state.rentalProfile.monthlyIncomeMan = Math.max(0, parseInt(v, 10) || 0); });
      bindNum('rp-assetRealEstate', v => { state.rentalProfile.assetRealEstate = Math.max(0, parseInt(v, 10) || 0); });
      bindNum('rp-assetFinancial', v => { state.rentalProfile.assetFinancial = Math.max(0, parseInt(v, 10) || 0); });
      bindNum('rp-assetDebt', v => { state.rentalProfile.assetDebt = Math.max(0, parseInt(v, 10) || 0); });
      bindNum('rp-cash', v => { state.rentalProfile.cash = Math.max(0, parseInt(v, 10) || 0); });
      bindChk('rp-hasCar', c => {
        state.rentalProfile.hasCar = c;
        if (!c) state.rentalProfile.carValue = 0;
        const carEl = document.getElementById('rp-carValue');
        if (carEl) { carEl.disabled = !c; if (!c) carEl.value = 0; }
      });
      bindNum('rp-carValue', v => { state.rentalProfile.carValue = Math.max(0, parseInt(v, 10) || 0); });
    }

    function getRentalMetrics(rp) {
      const hh = Math.min(6, Math.max(1, Number(rp.hhSize) || 1));
      const urbanBaseWon = URBAN_WORKER_INCOME_2026_RENTAL[hh] || URBAN_WORKER_INCOME_2026_RENTAL[3];
      const medianBaseWon = MEDIAN_INCOME_2026[hh] || MEDIAN_INCOME_2026[3];
      const incWon = (Number(rp.monthlyIncomeMan) || 0) * 10000;
      const urbanRatioPct = urbanBaseWon > 0 ? (incWon / urbanBaseWon) * 100 : 0;
      const medianRatioPct = medianBaseWon > 0 ? (incWon / medianBaseWon) * 100 : 0;

      // 1인 +20%p, 2인 +10%p 가산 (행복·국민 공통 원칙)
      const hhAddonPct = hh === 1 ? 20 : hh === 2 ? 10 : 0;
      const dualAddonPct = (rp.tier === 'newlywed' && rp.dualIncome) ? 20 : 0;
      const happyLimitPct = 100 + hhAddonPct + dualAddonPct;
      const happyLimitWon = Math.round(urbanBaseWon * (happyLimitPct / 100));
      const nationalLimitPct = 70 + hhAddonPct;
      const nationalLimitWon = Math.round(urbanBaseWon * (nationalLimitPct / 100));
      const integratedLimitWon = Math.round(medianBaseWon * 1.50);

      // 총자산 = 부동산 + 금융 + 자동차 - 부채 (만원)
      const carVal = rp.hasCar ? (Number(rp.carValue) || 0) : 0;
      const totalAssetMan = Math.max(0, (Number(rp.assetRealEstate) || 0) + (Number(rp.assetFinancial) || 0) + carVal - (Number(rp.assetDebt) || 0));

      // 출산 자녀 완화 (1명 +10%, 2명↑ +20%)
      const childBonusMult = Number(rp.newbornAfter2023) >= 2 ? 1.2 : Number(rp.newbornAfter2023) === 1 ? 1.1 : 1.0;
      const tMeta = RENTAL_TIER_META[rp.tier] || RENTAL_TIER_META.youth;
      const maxAssetMan = Math.round(tMeta.maxAsset * childBonusMult);
      const maxCarMan = tMeta.carForbidden ? 0 : Math.round(tMeta.maxCar * childBonusMult);

      const assetOk = totalAssetMan <= maxAssetMan;
      const carOk = tMeta.carForbidden ? (!rp.hasCar || carVal === 0) : (!rp.hasCar || carVal <= maxCarMan);

      // 4대 공공임대 유형별 종합 가능 여부 (수급자 계층 선택 또는 수급자 체크 모두 인정)
      const isBenefitUser = Boolean(rp.isBenefit || rp.tier === 'benefit');
      const happyIncOk = isBenefitUser || incWon <= happyLimitWon;
      const happyHomelessOk = (rp.tier === 'student' || rp.tier === 'youth') ? rp.selfHomeless : rp.hhHomeless;
      const happyOk = happyIncOk && happyHomelessOk && assetOk && carOk;

      const integratedOk = rp.hhHomeless && (isBenefitUser || incWon <= integratedLimitWon) && totalAssetMan <= Math.round(34500 * childBonusMult) && (!rp.hasCar || carVal <= Math.round(4542 * childBonusMult));
      const nationalOk = rp.hhHomeless && (isBenefitUser || incWon <= nationalLimitWon) && totalAssetMan <= Math.round(34500 * childBonusMult) && (!rp.hasCar || carVal <= Math.round(4542 * childBonusMult));
      const permanentOk = rp.hhHomeless && (isBenefitUser || medianRatioPct <= 50) && totalAssetMan <= 26000 && (!rp.hasCar || carVal <= 3803);

      return {
        hh, urbanBaseWon, medianBaseWon, incWon, urbanRatioPct, medianRatioPct,
        hhAddonPct, dualAddonPct, happyLimitPct, happyLimitWon,
        nationalLimitPct, nationalLimitWon, integratedLimitWon,
        carVal, totalAssetMan, maxAssetMan, maxCarMan, childBonusMult,
        assetOk, carOk, tMeta,
        typeResults: {
          happy: { ok: happyOk, incOk: happyIncOk, homelessOk: happyHomelessOk },
          integrated: { ok: integratedOk },
          national: { ok: nationalOk },
          permanent: { ok: permanentOk },
        }
      };
    }

    /**
     * [개별 공공임대 공고 × 내 임대 프로필 O/△/X 정밀 판독기]
     */
    function getRentalDiagnosis(ann, rp) {
      const m = getRentalMetrics(rp);
      const isPrivateRental = Boolean(ann.isPrivateRental || (ann.rentalType && ann.rentalType.includes('민간임대')));
      const safeTypes = Array.isArray(ann.types) ? ann.types : [];
      const safeTiers = Array.isArray(ann.eligibleTiers) && ann.eligibleTiers.length > 0 ? ann.eligibleTiers : ['youth', 'newlywed', 'general'];

      if (isPrivateRental) {
        const allowHomeowner = Boolean(ann.allowHomeowner || ann.rentalType === '민간임대');
        const homelessOk = allowHomeowner ? true : rp.hhHomeless;
        const incLimitPct = ann.incomeLimitPct || 120;
        const incLimitWon = Math.round(m.urbanBaseWon * ((incLimitPct + m.hhAddonPct) / 100));
        const spIncOk = allowHomeowner || (rp.tier === 'benefit' || rp.isBenefit) || m.incWon <= incLimitWon;
        const annSido = getAnnouncementExactSido(ann);
        const userResSido = normalizeUserRegion(rp.region);
        const isRank1 = userResSido === annSido;
        const minDownMan = safeTypes.length > 0
          ? Math.min(...safeTypes.map(t => Math.round((t.baseDeposit || 0) * (ann.downRatio || 0.10))))
          : 0;
        const cashDiff = (Number(rp.cash) || 0) - minDownMan;
        const cashStatus = minDownMan === 0 ? 'pass' : (cashDiff >= 0 ? 'pass' : 'warn');

        const checks = [
          {
            title: '주택 소유 여부',
            status: homelessOk ? 'pass' : 'fail',
            badgeText: allowHomeowner ? '유주택 가능' : (homelessOk ? '충족' : '신청 불가'),
            reqText: allowHomeowner ? '만 19세 이상 (주택수 무관)' : '무주택세대구성원 필수',
            myText: rp.hhHomeless ? '무주택 세대' : '유주택 포함',
            tip: allowHomeowner
              ? '일반 민간임대는 유주택자도 만 19세 이상이면 신청할 수 있는 경우가 많아요.'
              : homelessOk
                ? '공공지원 민간임대 무주택 요건을 충족했어요.'
                : '공공지원 민간임대는 무주택세대구성원만 신청할 수 있어요.'
          },
          {
            title: '소득 기준',
            status: allowHomeowner ? 'pass' : (spIncOk ? 'pass' : 'warn'),
            badgeText: allowHomeowner ? '제한 없음' : (spIncOk ? '특공+일반 OK' : '일반공급만'),
            reqText: allowHomeowner ? '소득 기준 없음' : `일반: 소득 무관 / 특공: ${incLimitPct}%↓`,
            myText: `월 ${Math.round(m.incWon / 10000).toLocaleString()}만원`,
            tip: allowHomeowner
              ? '소득 제한 없이 100% 추첨으로 지원할 수 있어요.'
              : spIncOk
                ? '특별공급(청년·신혼·고령자)과 일반공급 모두 도전할 수 있어요!'
                : '특별공급 소득 기준(120%)은 넘지만, 소득 제한이 없는 일반공급 추첨으로 도전할 수 있어요.'
          },
          {
            title: '자산 · 자동차 · 통장',
            status: 'pass',
            badgeText: '심사 없음',
            reqText: '총자산·차량가액·청약통장 무관',
            myText: '모두 면제 (추첨제)',
            tip: '민간임대는 공공임대와 달리 총자산·자동차 가액·청약통장 가입 여부를 보지 않아요.'
          },
          {
            title: '거주지 참고',
            status: isRank1 ? 'pass' : 'warn',
            badgeText: isRank1 ? '해당지역' : '전국 가능',
            reqText: `${annSido} 우선 여부 원문 확인`,
            myText: `${userResSido} 거주 중`,
            tip: isRank1
              ? `${annSido} 거주자라 지역 우선공급이 있는 경우 유리하게 신청할 수 있어요.`
              : '전국 신청 가능한 단지가 많지만, 일부 지역 우선 배정 조건을 원문에서 확인하세요.'
          },
          {
            title: '초기 계약금 여력',
            status: cashStatus,
            badgeText: minDownMan === 0 ? '원문 확인' : (cashDiff >= 0 ? '여유' : '부족'),
            reqText: minDownMan > 0 ? `약 ${formatManwonReadable(minDownMan)}` : '임대보증금 원문 확인',
            myText: `보유 ${formatManwonReadable(rp.cash)}`,
            tip: minDownMan === 0
              ? '정확한 보증금·월세·보증보험 가입 여부는 청약홈 원문에서 확인하세요.'
              : cashDiff >= 0
                ? '초기 계약금 여력이 충분해요. 보증금 반환보증 가입 여부도 함께 체크하세요.'
                : `기본 계약금보다 약 ${formatManwonReadable(Math.abs(cashDiff))} 부족해요.`
          }
        ];

        const passCount = checks.filter(c => c.status === 'pass').length;
        const warnCount = checks.filter(c => c.status === 'warn').length;
        const failCount = checks.filter(c => c.status === 'fail').length;
        let overall = {};
        if (failCount > 0) {
          overall = {
            code: 'STOP',
            shortLabel: '임대 신청 불가 (✕)',
            headline: '공공지원 민간임대는 무주택세대구성원만 신청할 수 있어요',
            shortSummary: '유주택자는 무주택 전용 공공지원 민간임대 신청이 불가해요',
            subline: '공공지원 민간임대는 무주택 요건이 필수입니다. 유주택자라면 일반 민간임대나 비규제 추첨 분양을 살펴보세요.',
            passCount, warnCount, failCount, priority: 18
          };
        } else if (warnCount > 0) {
          const warnMsg = !allowHomeowner && !spIncOk
            ? '특별공급 소득 기준(120%)은 초과하지만, 소득 제한 없는 일반공급 추첨으로 도전 가능해요'
            : (minDownMan > 0 && cashDiff < 0)
              ? `자격은 충족하지만 계약금이 약 ${formatManwonReadable(Math.abs(cashDiff))} 부족해요`
              : `${annSido} 우선공급 여부와 보증금 조건을 청약홈 원문에서 확인하세요`;
          overall = {
            code: 'WARN',
            shortLabel: '도전 가능 (△)',
            headline: `${ann.rentalType} — 자산·통장 심사 없이 추첨 도전 가능해요`,
            shortSummary: warnMsg,
            subline: `${warnMsg}. 접수 전 청약홈 원문 공고문에서 보증금·임대료 조건을 확인하세요.`,
            passCount, warnCount, failCount, priority: 78
          };
        } else {
          overall = {
            code: 'GO',
            shortLabel: '충족 예상 (O)',
            headline: `${ann.rentalType} — 자산·통장 심사 없이 바로 도전 가능해요`,
            shortSummary: allowHomeowner
              ? '주택수·소득·자산·통장 제한 없이 만 19세 이상 누구나 추첨 신청 가능해요'
              : '무주택·소득 요건 충족 예상 · 자산·통장 심사 없이 특공+일반 도전 가능해요',
            subline: '입력 기준 민간임대 핵심 요건에 부합합니다. 접수 전 청약홈 원문에서 보증금과 임대보증금 보증보험 가입 여부를 확인하세요.',
            passCount, warnCount, failCount, priority: 90
          };
        }

        const tracks = allowHomeowner
          ? [
              { label: '일반 민간임대', status: 'pass', badgeText: '도전 가능', note: '유주택·소득 무관 추첨' },
              { label: '청약통장·자산', status: 'pass', badgeText: '심사 없음', note: '통장·차량 미반영' },
            ]
          : [
              { label: '일반공급 (무주택)', status: homelessOk ? 'pass' : 'fail', badgeText: homelessOk ? '도전 가능' : '신청 불가', note: homelessOk ? '소득·자산 무관 추첨' : '무주택 전용' },
              { label: '특별공급 (청년·신혼)', status: !homelessOk ? 'fail' : spIncOk ? 'pass' : 'warn', badgeText: !homelessOk ? '불가' : spIncOk ? '지원 가능' : '소득 초과', note: `도시근로자 ${incLimitPct}%↓` },
            ];

        return { overall, tracks, checks, metrics: m, incLimitWon, incStdLabel: allowHomeowner ? '소득 제한 없음' : `특공 ${incLimitPct}%↓ / 일반 무관`, minDownMan, isRank1 };
      }

      const tierAllowed = safeTiers.includes(rp.tier);

      // 1) 무주택 판정 (행복주택 대학생·청년은 본인 무주택, 나머지는 세대원 전원 무주택)
      const needsAllHhHomeless = !(ann.rentalType === '행복주택' && (rp.tier === 'student' || rp.tier === 'youth'));
      const homelessOk = needsAllHhHomeless ? rp.hhHomeless : rp.selfHomeless;

      // 2) 소득 기준 판정
      let incLimitPct = ann.incomeLimitPct;
      let incLimitWon = 0;
      let incStdLabel = '';
      if (ann.incomeStandardType === 'median') {
        incLimitWon = Math.round(m.medianBaseWon * (incLimitPct / 100));
        incStdLabel = `기준 중위소득 ${incLimitPct}% 이하`;
      } else {
        incLimitPct = ann.incomeLimitPct + m.hhAddonPct + ((ann.rentalType === '행복주택' && rp.tier === 'newlywed' && rp.dualIncome) ? 20 : 0);
        incLimitWon = Math.round(m.urbanBaseWon * (incLimitPct / 100));
        incStdLabel = `도시근로자 ${incLimitPct}% 이하${m.hhAddonPct ? ` (${m.hh}인+${m.hhAddonPct}%p)` : ''}`;
      }
      const incOk = (rp.tier === 'benefit' || rp.isBenefit) ? true : m.incWon <= incLimitWon;

      // 3) 거주지 / 직장·학교 소재지 순위 판정 (전국 17개 시/도 및 광역 권역 기준)
      const annSido = getAnnouncementExactSido(ann);
      const userResSido = normalizeUserRegion(rp.region);
      const effectiveWorkRegion = rp.workRegion === 'same' ? userResSido : normalizeUserRegion(rp.workRegion);
      const localByRes = userResSido === annSido;
      const localByWork = ann.allowWorkRegion && (effectiveWorkRegion === annSido);
      const isRank1 = localByRes || localByWork;
      const isSubRegionOk = isSameSubscriptionZone(userResSido, annSido) || (ann.allowWorkRegion && isSameSubscriptionZone(effectiveWorkRegion, annSido));

      const regionStatus = isRank1 ? 'pass' : isSubRegionOk ? 'warn' : 'fail';

      // 4) 총자산 & 자동차
      const matchedTypes = safeTypes.filter(t => Array.isArray(t.tiers) && t.tiers.includes(rp.tier));
      const targetTypes = matchedTypes.length > 0 ? matchedTypes : safeTypes;
      const minDownMan = targetTypes.length > 0
        ? Math.min(...targetTypes.map(t => Math.round((t.baseDeposit || 0) * ann.downRatio)))
        : 0;
      const cashDiff = (Number(rp.cash) || 0) - minDownMan;
      const cashStatus = cashDiff >= 0 ? 'pass' : 'warn';

      // 5) 청약통장 참고 (국민임대 등)
      const subOk = !ann.requireSubAccount || rp.subPayCount >= 6;

      // 6) 나이 / 계층 정합성 경고
      let ageTierWarn = '';
      if (rp.tier === 'youth' && rp.age > 39) ageTierWarn = '청년 계층은 만 39세 이하(사회초년생 예외 확인) 기준이에요.';
      if (rp.tier === 'senior' && rp.age < 65) ageTierWarn = '고령자 계층은 만 65세 이상이 기준이에요.';

      const checks = [
        {
          title: '공급 계층 적합성',
          status: !tierAllowed ? 'fail' : ageTierWarn ? 'warn' : 'pass',
          badgeText: !tierAllowed ? '미포함' : ageTierWarn ? '나이확인' : '충족',
          reqText: `${safeTiers.map(t => RENTAL_TIER_META[t]?.label.split('(')[0]).join('·')}`,
          myText: `${m.tMeta.label} (${rp.age}세)`,
          tip: !tierAllowed
            ? '이 공고는 현재 선택하신 계층을 모집하지 않아요.'
            : ageTierWarn || '이 공고의 모집 대상 계층에 정확히 포함돼요!'
        },
        {
          title: '무주택 요건',
          status: homelessOk ? 'pass' : 'fail',
          badgeText: homelessOk ? '충족' : '불가',
          reqText: needsAllHhHomeless ? '세대원 전원 무주택' : '신청자 본인 무주택',
          myText: needsAllHhHomeless ? (rp.hhHomeless ? '전원 무주택' : '세대원 유주택') : (rp.selfHomeless ? '본인 무주택' : '본인 유주택'),
          tip: homelessOk
            ? (needsAllHhHomeless ? '세대 무주택 요건을 통과했어요.' : '행복주택 대학생·청년은 부모님 주택 소유와 무관해요!')
            : (needsAllHhHomeless ? '이 유형은 세대원 전원이 무주택이어야 합니다.' : '신청자 본인은 반드시 무주택이어야 해요.')
        },
        {
          title: '소득 기준',
          status: incOk ? 'pass' : 'fail',
          badgeText: (rp.isBenefit || rp.tier === 'benefit') ? '면제' : incOk ? '통과' : '초과',
          reqText: `${incStdLabel} (${Math.round(incLimitWon / 10000).toLocaleString()}만↓)`,
          myText: `월 ${Math.round(m.incWon / 10000).toLocaleString()}만원`,
          tip: (rp.isBenefit || rp.tier === 'benefit')
            ? '주거급여 수급자는 별도 소득 기준 확인 없이 신청할 수 있어요.'
            : incOk
              ? `소득 한도보다 약 ${Math.round((incLimitWon - m.incWon) / 10000).toLocaleString()}만원 여유가 있어요.`
              : `한도를 약 ${Math.round((m.incWon - incLimitWon) / 10000).toLocaleString()}만원 초과했어요. 통합공공임대 등 완화된 유형을 살펴보세요.`
        },
        {
          title: '총자산 기준',
          status: m.assetOk ? 'pass' : 'fail',
          badgeText: m.assetOk ? '통과' : '초과',
          reqText: `${formatManwonReadable(m.maxAssetMan)} 이하`,
          myText: `${formatManwonReadable(m.totalAssetMan)}`,
          tip: m.assetOk
            ? `자산 한도 대비 ${formatManwonReadable(m.maxAssetMan - m.totalAssetMan)} 여유가 있어요.`
            : `한도보다 ${formatManwonReadable(m.totalAssetMan - m.maxAssetMan)} 높아요. 부채(전세·학자금 등) 차감 여부를 점검하세요.`
        },
        {
          title: '자동차 가액 기준',
          status: m.carOk ? 'pass' : 'fail',
          badgeText: m.carOk ? (rp.hasCar ? '통과' : '미보유') : '초과',
          reqText: m.tMeta.carForbidden ? '자동차 소유 불가' : `${formatManwonReadable(m.maxCarMan)} 이하`,
          myText: rp.hasCar ? `${formatManwonReadable(m.carVal)}` : '미보유 (0원)',
          tip: m.carOk
            ? '차량 가액 관문을 통과했어요.'
            : m.tMeta.carForbidden
              ? '대학생 계층은 차량 소유 시 지원 불가합니다.'
              : '보험개발원 기준가액(할부 미차감)이 한도를 넘었어요.'
        },
        {
          title: '거주·직장 순위',
          status: regionStatus,
          badgeText: localByRes ? '1순위(거주)' : localByWork ? '1순위(직장)' : isSubRegionOk ? '2순위권' : '권역상이',
          reqText: ann.allowWorkRegion ? `${annSido} 거주·직장·학교 1순위` : `${annSido} 거주자 1순위`,
          myText: `거주 ${rp.region}${rp.workRegion !== 'same' ? ` / 직장 ${rp.workRegion}` : ''}`,
          tip: isRank1
            ? (localByWork && !localByRes ? '거주지는 달라도 직장·학교 소재지로 1순위 자격을 얻었어요!' : '해당 지역 거주자로 1순위 자격이에요.')
            : isSubRegionOk
              ? '인근 권역 2·3순위로 도전 가능하지만 경쟁이 높을 수 있어요.'
              : '거주·소득근거지가 공고 지역과 달라 지원이 어려워요.'
        },
        {
          title: '초기 계약금 현금',
          status: cashStatus,
          badgeText: cashDiff >= 0 ? '여유' : '전환권장',
          reqText: `기본 계약금 약 ${formatManwonReadable(minDownMan)}`,
          myText: `보유 ${formatManwonReadable(rp.cash)}`,
          tip: cashDiff >= 0
            ? '기본 보증금 계약금 납부가 바로 가능해요! 원문에서 보증금 증액 전환 조건도 확인해 보세요.'
            : `기본 계약금보다 ${formatManwonReadable(Math.abs(cashDiff))} 부족해요. 공고문의 최소 보증금 전환이나 버팀목 대출을 검토해 보세요.`
        }
      ];

      if (ann.requireSubAccount) {
        checks.push({
          title: '청약통장 (참고)',
          status: subOk ? 'pass' : 'warn',
          badgeText: subOk ? '양호' : '확인',
          reqText: '국민임대 납입횟수 가점/50㎡↑ 필수',
          myText: `${rp.subPayCount}회 납입`,
          tip: subOk ? '청약통장 납입 요건을 잘 채우고 있어요.' : '전용 50㎡ 미만은 통장 없이도 가능하지만 50㎡ 이상은 24회↑가 유리해요.'
        });
      }

      const passCount = checks.filter(c => c.status === 'pass').length;
      const warnCount = checks.filter(c => c.status === 'warn').length;
      const failCount = checks.filter(c => c.status === 'fail').length;
      const criticalFails = checks.filter(c => c.status === 'fail' && c.title !== '초기 계약금 현금').length;

      // 미충족·주의 사유를 초보자도 바로 이해하는 쉬운 1줄 문장으로 생성
      const failPlainReasons = [];
      if (!homelessOk) {
        failPlainReasons.push(needsAllHhHomeless
          ? '세대원 중 주택을 보유해 무주택 전용 공공임대 신청이 불가해요'
          : '유주택 상태라 무주택 전용 공공임대 신청이 불가해요');
      }
      if (!tierAllowed) {
        failPlainReasons.push(`현재 선택한 '${m.tMeta.label.split('(')[0]}' 계층은 이 공고 모집 대상에 포함되지 않아요`);
      }
      if (!incOk) {
        const overMan = Math.round((m.incWon - incLimitWon) / 10000);
        failPlainReasons.push(`월 소득이 기준보다 약 ${overMan.toLocaleString()}만원 초과해 지원이 어려워요`);
      }
      if (!m.assetOk) {
        failPlainReasons.push(`총자산이 한도(${formatManwonReadable(m.maxAssetMan)})보다 ${formatManwonReadable(m.totalAssetMan - m.maxAssetMan)} 초과했어요`);
      }
      if (!m.carOk) {
        failPlainReasons.push(m.tMeta.carForbidden
          ? '대학생 계층은 본인 명의 자동차 소유 시 지원이 불가해요'
          : `자동차 기준가액이 한도(${formatManwonReadable(m.maxCarMan)})를 넘었어요`);
      }
      if (regionStatus === 'fail') {
        failPlainReasons.push(`거주지(${userResSido})가 이 공고 지역(${annSido}) 권역 밖이라 지원이 어려워요`);
      }

      const warnPlainReasons = [];
      if (ageTierWarn) warnPlainReasons.push(ageTierWarn);
      if (regionStatus === 'warn') warnPlainReasons.push(`인근 권역 2·3순위권이라 당해(${annSido}) 거주자보다 경쟁이 높아요`);
      if (cashStatus === 'warn') warnPlainReasons.push(`기본 계약금보다 약 ${formatManwonReadable(Math.abs(cashDiff))} 부족해 보증금 전환 확인이 필요해요`);
      if (ann.requireSubAccount && !subOk) warnPlainReasons.push('전용 50㎡ 이상은 청약통장 납입 횟수 요건을 확인하세요');

      let overall = {};
      if (criticalFails > 0) {
        const failNames = checks.filter(c => c.status === 'fail').map(c => c.title).slice(0, 2).join('·');
        const primaryReason = failPlainReasons[0] || '공고의 핵심 자격 기준에 미달합니다';
        const extraCnt = failPlainReasons.length > 1 ? ` (외 ${failPlainReasons.length - 1}건)` : '';
        overall = {
          code: 'STOP',
          shortLabel: !homelessOk ? '임대 신청 불가 (✕)' : '미달 예상 (✕)',
          headline: !homelessOk ? '유주택자는 공공임대 신청이 불가합니다' : `기준 미달 예상 — ${failNames}`,
          shortSummary: `${primaryReason}${extraCnt}`,
          subline: `${failPlainReasons.slice(0, 2).join('. ')}. 예외·완화 조건은 LH/SH 공식 공고 원문에서 확인하세요.`,
          passCount, warnCount, failCount, priority: 15
        };
      } else if (warnCount > 0) {
        const primaryWarn = warnPlainReasons[0] || '세부 자격과 보증금 조건을 원문에서 확인하세요';
        overall = {
          code: 'WARN',
          shortLabel: '조건 확인 (△)',
          headline: '도전 검토권 — 아래 주의 항목만 원문으로 확인하세요',
          shortSummary: primaryWarn,
          subline: `${warnPlainReasons.slice(0, 2).join(' · ')}. 공식 공고문에서 세부 조건을 최종 확인하세요.`,
          passCount, warnCount, failCount, priority: isRank1 ? 78 : 60
        };
      } else {
        overall = {
          code: 'GO',
          shortLabel: '충족 예상 (O)',
          headline: `모의 계산상 ${localByWork && !localByRes ? '직장 소재지 1순위' : '1순위'} 요건에 부합해요 (참고)`,
          shortSummary: `소득·자산·차량·현금 충족 예상`,
          subline: `입력 기준 주요 요건과 초기 계약금이 충족 예상됩니다. 신청 전 공식 모집공고 원문에서 세부 임대조건을 꼭 확인하세요.`,
          passCount, warnCount, failCount, priority: 98
        };
      }

      const tracks = safeTiers.map(tKey => {
        const isMine = tKey === rp.tier;
        return {
          label: RENTAL_TIER_META[tKey]?.label.split('(')[0] || tKey,
          status: isMine ? (criticalFails === 0 ? 'pass' : 'fail') : 'warn',
          badgeText: isMine ? (criticalFails === 0 ? '내 계층(O)' : '내 계층(✕)') : '타 계층',
          note: isMine ? (criticalFails === 0 ? '지원 대상' : '조건 미달') : '계층 변경 시'
        };
      });

      return { overall, tracks, checks, metrics: m, incLimitWon, incStdLabel, minDownMan, isRank1 };
    }

    function renderRentalIncomeTable() {
      const container = document.getElementById('rp-income-table-inner');
      if (!container) return;
      const activeHh = Math.min(6, Math.max(1, Number(state.rentalProfile.hhSize) || 1));
      const rows = [1, 2, 3, 4, 5, 6];
      container.innerHTML = `
        <table class="w-full text-[11px] text-right border-collapse tabular-nums">
          <thead>
            <tr class="bg-slate-100 text-slate-700 border-b border-slate-200">
              <th class="text-left py-2 px-2.5 font-extrabold">가구원수</th>
              <th class="py-2 px-2.5 font-extrabold">행복(100%+가산)</th>
              <th class="py-2 px-2.5 font-extrabold">국민(70%+가산)</th>
              <th class="py-2 px-2.5 font-extrabold">통합(중위150%)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${rows.map(hh => {
              const addon = hh === 1 ? 20 : hh === 2 ? 10 : 0;
              const baseU = URBAN_WORKER_INCOME_2026_RENTAL[hh];
              const baseM = MEDIAN_INCOME_2026[hh];
              const isRow = hh === activeHh;
              return `
                <tr class="${isRow ? 'bg-cyan-50 font-extrabold text-cyan-950' : 'text-slate-600'}">
                  <td class="text-left py-2 px-2.5 font-bold">${hh === 6 ? '6인 이상' : `${hh}인 가구`}${isRow ? ' <span class="ml-1 text-[9px] px-1 py-0.5 rounded bg-cyan-600 text-white">내 가구</span>' : ''}</td>
                  <td class="py-2 px-2.5">월 ${Math.round((baseU * ((100 + addon) / 100)) / 10000).toLocaleString()}만 <span class="text-[9px] text-slate-400">(${100 + addon}%)</span></td>
                  <td class="py-2 px-2.5">월 ${Math.round((baseU * ((70 + addon) / 100)) / 10000).toLocaleString()}만 <span class="text-[9px] text-slate-400">(${70 + addon}%)</span></td>
                  <td class="py-2 px-2.5">월 ${Math.round((baseM * 1.5) / 10000).toLocaleString()}만</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      `;
    }

    function renderPage2Rental() {
      const rp = state.rentalProfile;
      const m = getRentalMetrics(rp);

      // 1) 연동 리포트 카드
      const focusAnn = state.focusRentalId
        ? PUBLIC_RENTAL_ANNOUNCEMENTS.find(a => a.id === state.focusRentalId)
        : null;
      const linkedEl = document.getElementById('p2r-linked-banner');
      if (linkedEl) {
        if (!focusAnn) {
          linkedEl.className = 'hidden';
        } else {
          const d = getRentalDiagnosis(focusAnn, rp);
          const themeMap = {
            GO: { card: 'bg-white border-emerald-300 ring-2 ring-emerald-100/80', heroBg: 'bg-gradient-to-r from-emerald-50 via-cyan-50/40 to-white border-b border-emerald-200/80', iconBg: 'bg-emerald-600 text-white', iconChar: 'O', pill: 'bg-emerald-600 text-white', titleText: 'text-emerald-950' },
            WARN: { card: 'bg-white border-amber-300 ring-2 ring-amber-100/80', heroBg: 'bg-gradient-to-r from-amber-50 via-amber-50/50 to-white border-b border-amber-200/80', iconBg: 'bg-amber-500 text-white', iconChar: '△', pill: 'bg-amber-500 text-white', titleText: 'text-amber-950' },
            STOP: { card: 'bg-white border-rose-300 ring-2 ring-rose-100/80', heroBg: 'bg-gradient-to-r from-rose-50 via-rose-50/50 to-white border-b border-rose-200/80', iconBg: 'bg-rose-600 text-white', iconChar: '✕', pill: 'bg-rose-600 text-white', titleText: 'text-rose-950' }
          }[d.overall.code];
          const stMap = {
            pass: { circle: 'bg-emerald-100 text-emerald-700 border-emerald-300', char: 'O', pill: 'bg-emerald-600 text-white' },
            warn: { circle: 'bg-amber-100 text-amber-800 border-amber-300', char: '△', pill: 'bg-amber-500 text-white' },
            fail: { circle: 'bg-rose-100 text-rose-700 border-rose-300', char: '✕', pill: 'bg-rose-600 text-white' },
          };

          linkedEl.className = `rounded-3xl border-2 overflow-hidden shadow-panel page-enter ${themeMap.card}`;
          linkedEl.innerHTML = `
            <div class="p-4 sm:p-6 ${themeMap.heroBg}">
              <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div class="flex items-start gap-3.5 min-w-0">
                  <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl font-black shrink-0 ${themeMap.iconBg}">${themeMap.iconChar}</div>
                  <div class="space-y-1.5 min-w-0">
                    <div class="flex flex-wrap items-center gap-1.5">
                      <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${themeMap.pill}">${d.overall.shortLabel}</span>
                      <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white border border-cyan-200 text-cyan-800">${focusAnn.provider} · ${focusAnn.rentalType}</span>
                    </div>
                    <h2 class="text-lg sm:text-xl font-black tracking-tight ${themeMap.titleText}">${d.overall.headline}</h2>
                    <p class="text-xs sm:text-sm font-bold text-slate-800">${focusAnn.name} <span class="text-slate-500 font-semibold">(${focusAnn.priceHeadline})</span></p>
                    <p class="text-xs text-slate-600">${d.overall.subline}</p>
                  </div>
                </div>
                <div class="flex flex-col sm:items-end gap-2.5 shrink-0">
                  <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold tabular-nums">
                    <span class="px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-200">O 충족 ${d.overall.passCount}</span>
                    <span class="px-2.5 py-1 rounded-xl bg-amber-100 text-amber-800 border border-amber-200">△ 주의 ${d.overall.warnCount}</span>
                    <span class="px-2.5 py-1 rounded-xl bg-rose-100 text-rose-800 border border-rose-200">✕ 미충족 ${d.overall.failCount}</span>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5">
                    <select onchange="switchFocusRental(this.value)" aria-label="비교할 공공임대 선택" class="px-2.5 py-1.5 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 outline-none max-w-[190px]">
                      ${PUBLIC_RENTAL_ANNOUNCEMENTS.map(a => `<option value="${a.id}" ${a.id === focusAnn.id ? 'selected' : ''}>[${a.region}] ${a.shortName}</option>`).join('')}
                    </select>
                    <button onclick="openAnnouncementInCalendar('${focusAnn.id}')" class="px-3 py-1.5 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 transition whitespace-nowrap">일정 보기</button>
                    <button onclick="clearFocusRental()" class="p-1.5 rounded-xl bg-white border border-slate-300 text-slate-500 hover:text-slate-800 transition" title="닫기">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
                    </button>
                  </div>
                  ${focusAnn.sourceUrl
                    ? `<a href="${focusAnn.sourceUrl}" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs sm:text-sm font-extrabold shadow-md transition whitespace-nowrap text-center">공식 모집공고 원문 확인 ↗</a>`
                    : `<button onclick="openRentalInPage1()" class="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition whitespace-nowrap">1P 공공임대 일정 보기 →</button>`
                  }
                </div>
              </div>
            </div>
            <div class="p-4 sm:p-6 space-y-4 bg-white">
              <div class="divide-y divide-slate-100 rounded-2xl border border-slate-200 overflow-hidden">
                ${d.checks.map(chk => {
                  const st = stMap[chk.status];
                  return `
                    <div class="p-3 sm:px-4 sm:py-3 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-3 items-start lg:items-center ${chk.status === 'fail' ? 'bg-rose-50/35' : chk.status === 'warn' ? 'bg-amber-50/25' : ''}">
                      <div class="lg:col-span-3 flex items-center gap-2.5">
                        <span class="w-7 h-7 rounded-full border text-xs font-black flex items-center justify-center shrink-0 ${st.circle}">${st.char}</span>
                        <div class="flex items-center gap-1.5 flex-wrap">
                          <span class="text-xs font-extrabold text-slate-900">${chk.title}</span>
                          <span class="text-[10px] font-bold px-1.5 py-px rounded ${st.pill}">${chk.badgeText}</span>
                        </div>
                      </div>
                      <div class="lg:col-span-4 grid grid-cols-2 gap-2 text-[11px] tabular-nums pl-9 lg:pl-0">
                        <div class="rounded-lg bg-slate-100/80 px-2.5 py-1.5">
                          <span class="block text-[9px] font-bold text-slate-400">공고 기준</span>
                          <span class="font-bold text-slate-700">${chk.reqText}</span>
                        </div>
                        <div class="rounded-lg bg-cyan-50/70 border border-cyan-100 px-2.5 py-1.5">
                          <span class="block text-[9px] font-bold text-cyan-600">내 상태</span>
                          <span class="font-extrabold text-slate-900">${chk.myText}</span>
                        </div>
                      </div>
                      <div class="lg:col-span-5 pl-9 lg:pl-0 text-[11px] sm:text-xs font-semibold ${chk.status === 'fail' ? 'text-rose-700' : chk.status === 'warn' ? 'text-amber-800' : 'text-slate-600'}">${chk.tip}</div>
                    </div>
                  `;
                }).join('')}
              </div>
              <div class="rounded-2xl bg-amber-50/75 border border-amber-200/90 p-3.5 space-y-1.5 text-[11px] text-amber-950 leading-relaxed">
                <div class="font-extrabold text-amber-900">⚠️ 공공임대 신청 전 단골 실수 3가지 (본인 직접 확인 필수)</div>
                <div>1. <strong>총자산·차량가액:</strong> 자동차는 할부 잔액이 차감되지 않으며, 보험개발원 차량기준가액으로 심사됩니다.</div>
                <div>2. <strong>소득 산정 범위:</strong> 세전 평균 보수월액(상여 포함) 기준이며, 계층에 따라 세대원 전원 소득이 합산됩니다.</div>
                <div>3. <strong>무주택·증빙서류:</strong> 국민·통합·신혼 유형은 세대원 전원 무주택이 필요하며, 직장 1순위는 재직증명서·사업자등록증 등 증빙이 필수입니다.</div>
              </div>
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-100">
                <span class="text-[11px] text-slate-500">※ 참고용 모의 계산이며, 최종 확인과 신청 책임은 본인에게 있습니다.</span>
                <div class="flex flex-wrap items-center gap-2">
                  <button onclick="scrollToRentalInputs()" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-bold text-slate-800 transition">내 임대 조건 수정 ↓</button>
                  <button onclick="openRentalInPage1()" class="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition">1P 공공임대 일정 →</button>
                </div>
              </div>
            </div>
          `;
        }
      }

      // 2) 좌측: 4대 공공임대 유형 지원 가능 매트릭스
      const matrixEl = document.getElementById('p2r-type-matrix-card');
      if (matrixEl) {
        const types = [
          { name: '행복주택', sub: `소득 ${m.happyLimitPct}%↓ · ${m.tMeta.stayHappy}`, ok: m.typeResults.happy.ok },
          { name: '통합공공임대', sub: '중위소득 150%↓ · 최장 30년', ok: m.typeResults.integrated.ok },
          { name: '국민임대 (50㎡↓)', sub: `소득 ${m.nationalLimitPct}%↓ · 초저렴`, ok: m.typeResults.national.ok },
          { name: '영구임대', sub: '수급자 또는 중위 50%↓', ok: m.typeResults.permanent.ok },
        ];
        const openCount = types.filter(t => t.ok).length;
        matrixEl.innerHTML = `
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="text-[11px] font-extrabold text-cyan-700">2026년 LH/SH 기준 자동 판독</span>
              <h2 class="text-lg font-extrabold text-slate-900 mt-0.5">지원 가능 공공임대 유형</h2>
            </div>
            <span class="text-xs font-extrabold px-2.5 py-1 rounded-full ${openCount > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'} tabular-nums">
              ${openCount} / 4개 가능
            </span>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            ${types.map(t => `
              <div class="rounded-2xl border p-3 ${t.ok ? 'bg-emerald-50/70 border-emerald-200' : 'bg-slate-50 border-slate-200'}">
                <div class="flex items-center justify-between gap-1 mb-1">
                  <span class="text-xs font-extrabold text-slate-900">${t.name}</span>
                  <span class="text-[10px] font-black px-1.5 py-0.5 rounded ${t.ok ? 'bg-emerald-600 text-white' : 'bg-slate-300 text-slate-700'}">${t.ok ? '가능' : '초과'}</span>
                </div>
                <p class="text-[10px] font-semibold text-slate-600 leading-snug">${t.sub}</p>
              </div>
            `).join('')}
          </div>
          <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-xs tabular-nums">
            <span class="text-slate-500">내 계층: <strong class="text-slate-900">${m.tMeta.label}</strong></span>
            <button onclick="openRentalInPage1()" class="font-extrabold text-cyan-700 hover:underline">1P 공공임대 일정 보기 →</button>
          </div>
        `;
      }

      // 3) 우측: 소득 · 총자산 · 자동차 3대 관문 시각화 막대
      const thEl = document.getElementById('p2r-threshold-card');
      if (thEl) {
        const incPctBar = Math.min(100, Math.max(2, (m.incWon / Math.max(1, m.happyLimitWon * 1.25)) * 100));
        const incLimitMarker = (1 / 1.25) * 100;
        const assetPctBar = Math.min(100, Math.max(2, (m.totalAssetMan / Math.max(1, m.maxAssetMan * 1.25)) * 100));
        const carLimitDisplay = m.tMeta.carForbidden ? 100 : m.maxCarMan;
        const carPctBar = m.tMeta.carForbidden ? (rp.hasCar && m.carVal > 0 ? 100 : 0) : Math.min(100, Math.max(0, (m.carVal / Math.max(1, carLimitDisplay * 1.25)) * 100));
        const happyIncOk = (rp.isBenefit || rp.tier === 'benefit') || m.incWon <= m.happyLimitWon;

        thEl.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-[11px] font-extrabold text-slate-400">${m.hh}인 가구 · ${m.tMeta.label} 기준</span>
              <h2 class="text-lg font-extrabold text-slate-900 mt-0.5">소득 · 총자산 · 자동차 3대 커트라인</h2>
            </div>
            <span class="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">점선 = 한도 기준선</span>
          </div>

          <div class="space-y-4 text-xs tabular-nums">
            <!-- 소득 -->
            <div class="space-y-1">
              <div class="flex justify-between font-bold">
                <span class="text-slate-700">월평균 소득 (행복 ${m.happyLimitPct}% 기준)</span>
                <span class="${happyIncOk ? 'text-emerald-700' : 'text-rose-600'}">월 ${Math.round(m.incWon / 10000).toLocaleString()}만 / 한도 ${Math.round(m.happyLimitWon / 10000).toLocaleString()}만</span>
              </div>
              <div class="relative h-4 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
                <div class="h-full ${happyIncOk ? 'bg-cyan-600' : 'bg-rose-500'} rounded-full bar-animate" style="width: ${incPctBar.toFixed(1)}%"></div>
                <div class="absolute top-0 bottom-0 w-0.5 border-l-2 border-dashed border-slate-700" style="left: ${incLimitMarker}%"></div>
              </div>
            </div>

            <!-- 총자산 -->
            <div class="space-y-1">
              <div class="flex justify-between font-bold">
                <span class="text-slate-700">총자산 (부동산+금융+차−부채)</span>
                <span class="${m.assetOk ? 'text-emerald-700' : 'text-rose-600'}">${formatManwonReadable(m.totalAssetMan)} / 한도 ${formatManwonReadable(m.maxAssetMan)}</span>
              </div>
              <div class="relative h-4 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
                <div class="h-full ${m.assetOk ? 'bg-emerald-500' : 'bg-rose-500'} rounded-full bar-animate" style="width: ${assetPctBar.toFixed(1)}%"></div>
                <div class="absolute top-0 bottom-0 w-0.5 border-l-2 border-dashed border-slate-700" style="left: 80%"></div>
              </div>
            </div>

            <!-- 자동차 -->
            <div class="space-y-1">
              <div class="flex justify-between font-bold">
                <span class="text-slate-700">자동차 가액 (보험개발원 기준)</span>
                <span class="${m.carOk ? 'text-emerald-700' : 'text-rose-600'}">${rp.hasCar ? formatManwonReadable(m.carVal) : '미보유'} / ${m.tMeta.carForbidden ? '소유 불가' : `한도 ${formatManwonReadable(m.maxCarMan)}`}</span>
              </div>
              <div class="relative h-4 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
                <div class="h-full ${m.carOk ? 'bg-indigo-500' : 'bg-rose-500'} rounded-full bar-animate" style="width: ${carPctBar.toFixed(1)}%"></div>
                ${!m.tMeta.carForbidden ? `<div class="absolute top-0 bottom-0 w-0.5 border-l-2 border-dashed border-slate-700" style="left: 80%"></div>` : ''}
              </div>
            </div>
          </div>
        `;
      }

      // 4) 전략 + 추천 공공임대 3곳
      const stratEl = document.getElementById('p2r-strategy-content');
      if (stratEl) {
        const tips = [];
        if (m.typeResults.happy.ok) tips.push(`행복주택 ${m.tMeta.label} 계층 자격이 열려 있어요! 직장·학교가 있는 지역에도 1순위로 동시 지원해 보세요.`);
        if (m.typeResults.integrated.ok) tips.push(`통합공공임대(최장 30년) 자격도 충족합니다. 장기 거주를 원하면 행복주택보다 통합공공임대·국민임대가 유리해요.`);
        if (!m.typeResults.happy.ok && m.typeResults.integrated.ok) tips.push(`소득·자산 기준으로 행복주택은 초과했지만 통합공공임대(중위소득 150%↓)는 가능해요!`);
        if (!m.assetOk) tips.push(`총자산이 기준(${formatManwonReadable(m.maxAssetMan)})을 넘었어요. 전세자금대출 등 인정 부채 차감 내역을 꼼꼼히 확인해 보세요.`);
        if (rp.cash < 1500) tips.push(`보유 현금이 적다면 공고문의 '최소 보증금' 전환과 '청년 버팀목 전세대출(최대 80%)' 조건을 함께 확인해 보세요.`);
        if (tips.length === 0) tips.push(`임대주택은 매월 공고별 잔여·예비모집이 수시로 열리므로 1P에서 공공임대 필터를 켜고 관심 저장해 두세요.`);

        stratEl.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">${m.tMeta.label} 맞춤 전략</span>
            <span class="text-[11px] text-slate-400 tabular-nums">거주: ${rp.region} · 현금 ${formatManwonReadable(rp.cash)} · 월 저축 ${rp.monthlySave}만</span>
          </div>
          <ul class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-slate-200 leading-relaxed">
            ${tips.map(t => `<li class="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 flex items-start gap-2"><span class="text-cyan-400 font-black shrink-0">✓</span><span>${t}</span></li>`).join('')}
          </ul>
        `;
      }

      const recEl = document.getElementById('p2r-recommended-list');
      if (recEl) {
        const ranked = PUBLIC_RENTAL_ANNOUNCEMENTS
          .map(ann => ({ ann, diag: getRentalDiagnosis(ann, rp) }))
          .sort((a, b) => b.diag.overall.priority - a.diag.overall.priority)
          .slice(0, 3);

        recEl.innerHTML = ranked.map(({ ann, diag }) => {
          const pillCls = diag.overall.code === 'GO' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30' : diag.overall.code === 'WARN' ? 'bg-amber-500/20 text-amber-300 border-amber-400/30' : 'bg-rose-500/20 text-rose-300 border-rose-400/30';
          return `
            <div class="rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 p-4 transition flex flex-col justify-between gap-3">
              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-cyan-200">${ann.region} · ${ann.rentalType}</span>
                  <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${pillCls}">${diag.overall.shortLabel}</span>
                </div>
                <div class="text-sm font-extrabold text-white">${ann.shortName}</div>
                <div class="text-[11px] text-slate-300">${ann.priceHeadline}</div>
                <div class="text-[11px] text-cyan-200 font-semibold">${diag.overall.shortSummary}</div>
              </div>
              <div class="flex items-center gap-1.5 pt-2 border-t border-white/10">
                <button onclick="openPage2RentalForAnnouncement('${ann.id}')" class="flex-1 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-bold transition">O/△/X 판독</button>
                <button onclick="openAnnouncementInCalendar('${ann.id}')" class="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] font-bold transition whitespace-nowrap">일정 보기</button>
              </div>
            </div>
          `;
        }).join('');
      }

      // 배지 & 힌트 갱신
      const setText = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
      setText('rp-badge-tier', m.tMeta.label.split('(')[0]);
      setText('rp-badge-region', `${rp.region}${rp.workRegion !== 'same' ? ` / 직장 ${rp.workRegion}` : ''}`);
      setText('rp-badge-income', `도시 ${m.urbanRatioPct.toFixed(0)}%`);
      setText('rp-income-annual-hint', `연봉 환산 약 ${(Math.round(rp.monthlyIncomeMan * 12)).toLocaleString()}만원 (중위소득 대비 ${m.medianRatioPct.toFixed(0)}%)`);
      setText('rp-badge-asset', `${formatManwonReadable(m.totalAssetMan)}`);
      setText('rp-total-asset-display', `${formatManwonReadable(m.totalAssetMan)} ${m.assetOk ? '(기준 통과)' : '(기준 초과)'}`);

      if (state.rentalIncomeTableOpen) renderRentalIncomeTable();
    }
