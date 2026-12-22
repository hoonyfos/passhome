    /**
     * [계약금 텍스트(예: "약 3.3억", "1차 약 3,700만") → 만원 단위 정수 변환]
     */
    function parseDownPaymentManwon(downStr) {
      if (!downStr) return 0;
      const cleaned = String(downStr).replace(/,/g, '');
      const eokMatch = cleaned.match(/([\d.]+)\s*억/);
      if (eokMatch) return Math.round(parseFloat(eokMatch[1]) * 10000);
      const manMatch = cleaned.match(/([\d.]+)\s*만/);
      if (manMatch) return Math.round(parseFloat(manMatch[1]));
      return 0;
    }

    function formatManwonReadable(val) {
      const abs = Math.abs(Math.round(val));
      const eok = Math.floor(abs / 10000);
      const man = abs % 10000;
      if (eok > 0 && man > 0) return `${eok}억 ${man.toLocaleString()}만원`;
      if (eok > 0) return `${eok}억원`;
      return `${man.toLocaleString()}만원`;
    }

    /**
     * [공고 × 내 자격 프로필 정밀 진단기 (O/△/X 판정 · 전형별 요약 · 체크리스트)]
     */
    function getDetailedAnnouncementDiagnosis(ann, p, sc) {
      const kwTexts = ann.keywords.map(k => k.text).join(' ');
      const isUnranked = ann.supplyCategory.includes('무순위');
      const isRegulated = ann.supplyCategory.includes('투기과열') || kwTexts.includes('투기과열');
      const isPriceCap = kwTexts.includes('분상제');
      const isLocalRestrictedUnranked = kwTexts.includes('해당지역한정');
      const isWideNonCap = kwTexts.includes('전국청약가능') || kwTexts.includes('전국무주택');
      const hasSmallArea = ann.types.some(t => parseInt(t.area, 10) <= 60);
      const minAreaType = ann.types.length > 0
        ? ann.types.reduce((min, cur) =>
            parseDownPaymentManwon(cur.down) < parseDownPaymentManwon(min.down) ? cur : min,
            ann.types[0]
          )
        : { area: '-', down: '0' };
      const minDownManwon = parseDownPaymentManwon(minAreaType?.down || '');
      const cashDiffManwon = (Number(p.cash) || 0) - minDownManwon;

      const reqDeposit = REGION_DEPOSIT_85[p.region] || 200;
      const depositOk = p.deposit >= reqDeposit;

      const checks = [];
      let tracks = [];
      const cutoffScore = ann.region === '서울' ? (isRegulated ? 70 : 62) : ann.region === '경기' ? 48 : ann.region === '인천' ? 35 : 40;
      let overall = {};

      if (isUnranked) {
        const housingOk = p.isHomeless;
        const regionStatus = !isLocalRestrictedUnranked
          ? 'pass'
          : p.region === ann.region
            ? 'warn'
            : 'fail';
        const winStatus = p.recentWin ? 'warn' : 'pass';
        const cashStatus = cashDiffManwon >= 0 ? 'pass' : 'warn';

        checks.push({
          title: '무주택 여부',
          status: housingOk ? 'pass' : 'fail',
          badgeText: housingOk ? '충족' : '불가',
          reqText: '무주택세대구성원 필수',
          myText: p.isHomeless ? '무주택' : '유주택',
          tip: housingOk ? '무순위 무주택 요건을 통과했어요.' : '유주택자는 이 무순위 공고에 지원할 수 없어요.'
        });
        checks.push({
          title: '청약통장 조건',
          status: 'pass',
          badgeText: '불필요',
          reqText: '통장 가입·예치금 무관',
          myText: `보유 중 (${p.deposit.toLocaleString()}만원)`,
          tip: '청약통장을 쓰지 않고 100% 추첨으로 당첨자를 뽑아요.'
        });
        checks.push({
          title: '거주지역 제한',
          status: regionStatus,
          badgeText: regionStatus === 'pass' ? '충족' : regionStatus === 'warn' ? '확인필요' : '불가',
          reqText: isLocalRestrictedUnranked ? `${ann.district.split(' ').slice(0, 2).join(' ')} 거주자 한정` : '전국 거주자 가능',
          myText: `${p.region} 거주 중`,
          tip: regionStatus === 'warn'
            ? `${p.region} 거주 중으로 확인됐어요. 주민등록지가 ${ann.district.split(' ').slice(0, 2).join(' ')}인지 꼭 확인하세요!`
            : regionStatus === 'fail'
              ? '해당 지역 거주자만 신청 가능한 무순위 공고예요.'
              : '거주지역 제한 없이 신청할 수 있어요.'
        });
        checks.push({
          title: '재당첨 제한 이력',
          status: winStatus,
          badgeText: winStatus === 'pass' ? '충족' : '주의',
          reqText: '공고문상 제한 여부 확인',
          myText: p.recentWin ? '최근 5년 내 당첨 있음' : '최근 5년 내 당첨 없음',
          tip: p.recentWin ? '계약취소·사후접수 유형에 따라 제한 여부가 다르므로 원문을 확인하세요.' : '당첨 이력 제한 우려가 없어요.'
        });
        checks.push({
          title: '초기 계약금 여력',
          status: cashStatus,
          badgeText: cashStatus === 'pass' ? '여유' : '부족',
          reqText: `약 ${formatManwonReadable(minDownManwon)} (즉시 입주)`,
          myText: `보유 ${formatManwonReadable(p.cash)}`,
          tip: cashDiffManwon >= 0
            ? `계약금 납부 후 약 ${formatManwonReadable(cashDiffManwon)}이 남아요. 단, 즉시 입주 잔금 일정도 챙기세요.`
            : `계약금만 약 ${formatManwonReadable(Math.abs(cashDiffManwon))} 부족해요. 단기 자금 계획을 먼저 점검하세요.`
        });

        tracks = [
          {
            label: '무순위 사후접수',
            status: !housingOk || regionStatus === 'fail' ? 'fail' : (regionStatus === 'warn' || winStatus === 'warn') ? 'warn' : 'pass',
            badgeText: !housingOk || regionStatus === 'fail' ? '불가' : regionStatus === 'warn' ? '조건부' : '도전 가능',
            note: !housingOk ? '무주택자 전용' : regionStatus === 'fail' ? '해당 시 거주 한정' : '100% 추첨제'
          },
          {
            label: '청약통장 사용',
            status: 'pass',
            badgeText: '통장 불필요',
            note: '가입기간·가점 미반영'
          },
          {
            label: '자격 검증',
            status: !housingOk ? 'fail' : winStatus === 'warn' ? 'warn' : 'pass',
            badgeText: !housingOk ? '유주택 불가' : winStatus === 'warn' ? '원문 확인' : '무주택 통과',
            note: p.recentWin ? '재당첨 제한 확인' : '제한 이력 없음'
          },
          {
            label: '초기 자금 여건',
            status: cashStatus,
            badgeText: cashStatus === 'pass' ? '계약금 가능' : '현금 부족',
            note: cashDiffManwon >= 0 ? '즉시입주 잔금 체크' : `${formatManwonReadable(Math.abs(cashDiffManwon))} 부족`
          }
        ];

        const passCount = checks.filter(c => c.status === 'pass').length;
        const warnCount = checks.filter(c => c.status === 'warn').length;
        const failCount = checks.filter(c => c.status === 'fail').length;

        if (failCount > 0) {
          overall = {
            code: 'STOP',
            shortLabel: '미달 예상 (✕)',
            headline: '모의 계산상 기준에 미달할 수 있어요 (원문 확인)',
            shortSummary: !housingOk ? '무주택 조건 미충족 예상' : '거주지역 제한 미충족 예상',
            subline: !housingOk
              ? '무주택세대구성원 대상 무순위 공고로 안내되어 있습니다. 예외 사항은 공고 원문을 확인하세요.'
              : '해당 지역(시·군) 거주자 한정 무순위 공고로 안내되어 있습니다. 세부 조건은 원문을 확인하세요.',
            passCount, warnCount, failCount, priority: 20
          };
        } else if (warnCount > 0) {
          overall = {
            code: 'WARN',
            shortLabel: '조건 확인 (△)',
            headline: '도전 검토권 — 아래 주의 항목을 원문으로 확인하세요',
            shortSummary: '세부 거주지·자금 확인 필요',
            subline: '청약통장 없이 추첨 도전이 예상되지만, 세부 거주지(시·군)·당첨 이력·계약금을 원문에서 꼭 확인하세요.',
            passCount, warnCount, failCount, priority: 75
          };
        } else {
          overall = {
            code: 'GO',
            shortLabel: '충족 예상 (O)',
            headline: '모의 계산상 무순위 요건에 부합해요 (원문 최종 확인)',
            shortSummary: '무주택·자금 충족 예상 · 추첨',
            subline: '입력 기준으로는 무순위 추첨 요건에 부합합니다. 접수 전 청약홈 모집공고 원문을 반드시 확인하세요.',
            passCount, warnCount, failCount, priority: 92
          };
        }

        return {
          overall, tracks, checks, cutoffScore: null, isUnranked: true,
          isRegulated, minDownManwon, cashDiffManwon, minAreaType, hasSmallArea, reqDeposit
        };
      }

      // [일반 민영주택 정밀 진단]
      const isSameRegion = p.region === ann.region;
      const isCapitalShared = ['서울', '경기', '인천'].includes(p.region) && ['서울', '경기', '인천'].includes(ann.region);
      const isChungcheongShared = ['대전·세종', '충남'].includes(p.region) && ['대전·세종', '충남'].includes(ann.region);
      const region1stOk = isSameRegion || isCapitalShared || isChungcheongShared;
      const minResYears = (ann.region === '서울' && isRegulated) ? 2 : 1;
      const isLocalPriority = isSameRegion && p.resYears >= minResYears;
      const headOk = isRegulated ? p.isHead : true;
      const minSubMonths = isRegulated ? 24 : ['서울', '경기', '인천'].includes(ann.region) ? 12 : 6;
      const subPeriodOk = sc.subMonthsEst >= minSubMonths;
      const housing1stStatus = p.isHomeless ? 'pass' : isRegulated ? 'fail' : 'warn';
      const winCheckStatus = !p.recentWin ? 'pass' : (isRegulated || isPriceCap) ? 'fail' : 'warn';

      checks.push({
        title: '청약 권역 (거주지)',
        status: region1stOk ? 'pass' : isWideNonCap ? 'warn' : 'fail',
        badgeText: isLocalPriority ? '당해 우선' : region1stOk ? '기타 가능' : isWideNonCap ? '2순위 가능' : '권역 상이',
        reqText: isWideNonCap
          ? `${ann.region} 1순위 · 전국 2순위`
          : isCapitalShared || ann.region === '서울' || ann.region === '경기' || ann.region === '인천'
            ? `${ann.region} 우선 · 수도권 기타`
            : isChungcheongShared || ann.region === '충남' || ann.region === '대전·세종'
              ? `${ann.region} 우선 · 충남·대전·세종`
              : `${ann.region} 거주자 권역`,
        myText: `${p.region} (${p.resYears}년 거주)`,
        tip: isLocalPriority
          ? `${ann.region} ${minResYears}년 이상 계속 거주해 당해 우선공급 자격이 있어요!`
          : region1stOk
            ? isSameRegion
              ? `${minResYears}년 미만 거주라 1순위 기타지역으로 접수됩니다.`
              : `같은 생활권이라 1순위 기타지역으로 지원할 수 있어요.`
            : isWideNonCap
              ? `1순위는 ${ann.region} 거주자 우선이며, 기타·2순위는 전국에서 도전할 수 있어요.`
              : `현재 거주지(${p.region})로는 이 단지의 1순위 권역에 포함되지 않아요.`
      });

      checks.push({
        title: '무주택 여부',
        status: housing1stStatus,
        badgeText: housing1stStatus === 'pass' ? '충족' : housing1stStatus === 'warn' ? '추첨만' : '불가',
        reqText: isRegulated ? '무주택 필수 (가점·특공)' : '무주택 우선 (유주택은 추첨제)',
        myText: p.isHomeless ? '무주택세대구성원' : '유주택자',
        tip: p.isHomeless
          ? '가점제·추첨제·특별공급 기본 자격을 모두 갖췄어요.'
          : isRegulated
            ? '투기과열지구에서는 유주택자의 가점제·특공 지원이 제한됩니다.'
            : '특별공급·가점제는 불가하지만, 비규제 추첨제 물량은 조건 확인 후 도전 가능해요.'
      });

      checks.push({
        title: '세대주 요건',
        status: headOk ? 'pass' : 'fail',
        badgeText: headOk ? '충족' : '미충족',
        reqText: isRegulated ? '세대주 필수 (투기과열지구)' : '세대주·세대원 모두 가능',
        myText: p.isHead ? '세대주' : '세대원',
        tip: headOk
          ? (isRegulated ? '투기과열지구 세대주 요건을 충족했어요.' : '비규제 단지라 세대원도 1순위로 신청 가능해요.')
          : '모집공고일 전까지 세대주로 변경해야 1순위 지원이 가능해요.'
      });

      checks.push({
        title: '통장 가입기간',
        status: subPeriodOk ? 'pass' : 'fail',
        badgeText: subPeriodOk ? '충족' : '미충족',
        reqText: `${minSubMonths}개월 이상`,
        myText: `약 ${sc.subMonthsEst}개월 가입`,
        tip: subPeriodOk
          ? `1순위 최소 가입기간(${minSubMonths}개월)을 넉넉히 넘겼어요.`
          : `1순위까지 약 ${minSubMonths - sc.subMonthsEst}개월 부족해요. 현재는 2순위 또는 특공 여부를 확인하세요.`
      });

      checks.push({
        title: '청약 예치금',
        status: depositOk ? 'pass' : 'fail',
        badgeText: depositOk ? '충족' : '부족',
        reqText: `${reqDeposit.toLocaleString()}만원↑ (${p.region}·85㎡↓)`,
        myText: `${p.deposit.toLocaleString()}만원 보유`,
        tip: depositOk
          ? `내 거주지(${p.region}) 전용 85㎡ 이하 기준 예치금을 충족했어요.`
          : `모집공고 전날까지 ${(reqDeposit - p.deposit).toLocaleString()}만원을 추가 납입하면 즉시 충족돼요!`
      });

      checks.push({
        title: '당첨·재당첨 이력',
        status: winCheckStatus,
        badgeText: winCheckStatus === 'pass' ? '충족' : winCheckStatus === 'fail' ? '제한주의' : '확인필요',
        reqText: isRegulated || isPriceCap ? '재당첨 제한(7~10년) 대상' : '가점제 제한 여부 확인',
        myText: p.recentWin ? '최근 5년 내 당첨 있음' : '최근 5년 내 당첨 없음',
        tip: !p.recentWin
          ? '과거 당첨 이력으로 인한 청약 제한이 없어요.'
          : (isRegulated || isPriceCap)
            ? '분상제/투기과열 단지는 과거 당첨자의 재당첨 제한 기간이 끝났는지 꼭 확인해야 해요.'
            : '가점제는 제한될 수 있으나 추첨제·재당첨 제한 없는 비규제 단지인지 원문을 확인하세요.'
      });

      const scoreDiff = sc.totalScore - cutoffScore;
      const scoreStatus = !sc.gajeomEligible
        ? 'warn'
        : scoreDiff >= 0
          ? 'pass'
          : 'warn';
      checks.push({
        title: '가점 vs 참고 컷',
        status: scoreStatus,
        badgeText: !sc.gajeomEligible ? '가점제한' : scoreDiff >= 0 ? '유력' : '추첨병행',
        reqText: `참고 커트라인 약 ${cutoffScore}점`,
        myText: `내 가점 ${sc.totalScore}점 (${scoreDiff >= 0 ? '+' : ''}${scoreDiff}점)`,
        tip: !sc.gajeomEligible
          ? '가점제 제한 상태이므로 추첨제 물량 위주로 전략을 세워야 해요.'
          : scoreDiff >= 0
            ? `참고 커트라인을 ${scoreDiff}점 상회해 가점제 정면 승부가 유력해요!`
            : isRegulated
              ? `참고 컷보다 ${Math.abs(scoreDiff)}점 낮아 가점제 당첨 경쟁이 빡빡해요. 특공/추첨을 함께 노리세요.`
              : `가점 컷보다 ${Math.abs(scoreDiff)}점 낮지만, 비규제 추첨제(60%)·특공으로 기회가 열려 있어요!`
      });

      const cashStatus = cashDiffManwon >= 0 ? 'pass' : 'warn';
      checks.push({
        title: '초기 계약금 자금',
        status: cashStatus,
        badgeText: cashStatus === 'pass' ? '여유' : '부족',
        reqText: `최소 약 ${formatManwonReadable(minDownManwon)} (${minAreaType.area})`,
        myText: `보유 현금 ${formatManwonReadable(p.cash)}`,
        tip: cashDiffManwon >= 0
          ? `${minAreaType.area} 계약금 납부 후에도 약 ${formatManwonReadable(cashDiffManwon)}의 여유가 있어요.`
          : `최소 평형 계약금 대비 약 ${formatManwonReadable(Math.abs(cashDiffManwon))} 부족해요. 당첨 전 자금 계획을 점검하세요.`
      });

      const rank1BaseOk = region1stOk && headOk && subPeriodOk && depositOk && housing1stStatus !== 'fail' && winCheckStatus !== 'fail';
      const rank1Track = {
        label: '일반 1순위',
        status: rank1BaseOk ? (isLocalPriority || scoreDiff >= 0 || !isRegulated ? 'pass' : 'warn') : 'fail',
        badgeText: !rank1BaseOk ? '불가' : isLocalPriority ? '당해 가능' : '기타 가능',
        note: !region1stOk
          ? '거주 권역 상이'
          : !headOk
            ? '세대주 필수'
            : !subPeriodOk
              ? `통장 ${minSubMonths}개월↑ 필요`
              : !depositOk
                ? `예치금 ${reqDeposit}만↑ 필요`
                : housing1stStatus === 'fail'
                  ? '무주택자 전용'
                  : winCheckStatus === 'fail'
                    ? '재당첨 제한 확인'
                    : isRegulated
                      ? (scoreDiff >= 0 ? '가점 유력' : '가점 컷 하회')
                      : '가점40+추첨60'
      };

      const rank2Eligible = (region1stOk || isWideNonCap) && (isRegulated ? p.isHomeless && p.isHead : true);
      const rank2Track = {
        label: '일반 2순위',
        status: rank2Eligible ? 'pass' : 'fail',
        badgeText: rank2Eligible ? '도전 가능' : '불가',
        note: rank2Eligible
          ? (isWideNonCap && !isSameRegion ? '전국 2순위 가능' : '1순위 미달 시 기회')
          : '권역/자격 제한'
      };

      const spIncomeHigh = Number(p.incomeBracket) >= 200;
      const firstHomeBaseOk = sc.specialTracks.firstHome && region1stOk && depositOk && winCheckStatus !== 'fail';
      const firstHomeSingleBlocked = p.maritalStatus === 'single' && !hasSmallArea;
      const firstHomeTrack = !sc.specialTracks.firstHome
        ? { label: '생애최초 특공', status: 'fail', badgeText: '불가', note: !p.isHomeless ? '유주택 불가' : !p.firstHome ? '미해당 체크' : !p.incomeTax5y ? '소득세 5년↑ 필요' : '통장 6개월↑ 필요' }
        : firstHomeSingleBlocked
          ? { label: '생애최초 특공', status: 'fail', badgeText: '면적 불가', note: '1인가구는 60㎡↓만' }
          : !region1stOk || !depositOk || winCheckStatus === 'fail'
            ? { label: '생애최초 특공', status: 'fail', badgeText: '조건 미달', note: !region1stOk ? '권역 상이' : !depositOk ? '예치금 부족' : '재당첨 제한 확인' }
            : spIncomeHigh
              ? { label: '생애최초 특공', status: 'warn', badgeText: '추첨 가능', note: '소득160%↑ 자산확인' }
              : { label: '생애최초 특공', status: 'pass', badgeText: '지원 가능', note: p.maritalStatus === 'single' ? '60㎡↓ 추첨 도전' : '우선·추첨 동시' };

      const newlyOrNbEligible = (sc.specialTracks.newborn || sc.specialTracks.newlywed) && region1stOk && depositOk && winCheckStatus !== 'fail';
      const newlyTrack = newlyOrNbEligible
        ? {
            label: '신혼·신생아 특공',
            status: spIncomeHigh ? 'warn' : 'pass',
            badgeText: spIncomeHigh ? '추첨 가능' : '지원 가능',
            note: sc.specialTracks.newborn ? '신생아 최우선 트랙' : '신혼부부 트랙'
          }
        : {
            label: '신혼·신생아 특공',
            status: 'fail',
            badgeText: '불가',
            note: !p.isHomeless ? '무주택 전용' : (!sc.specialTracks.newborn && !sc.specialTracks.newlywed) ? '대상 미해당' : !region1stOk ? '권역 상이' : !depositOk ? '예치금 부족' : '당첨 제한 확인'
          };

      const multiOrOldOk = (sc.specialTracks.multichild || sc.specialTracks.oldParent) && region1stOk && depositOk && winCheckStatus !== 'fail';
      const multiOldTrack = multiOrOldOk
        ? {
            label: '다자녀·노부모 특공',
            status: 'pass',
            badgeText: '지원 가능',
            note: sc.specialTracks.multichild ? '다자녀 특공 해당' : '노부모 부양 해당'
          }
        : {
            label: '다자녀·노부모 특공',
            status: 'fail',
            badgeText: '불가',
            note: !p.isHomeless ? '무주택 전용' : (!region1stOk ? '권역 상이' : !depositOk ? '예치금 부족' : '자녀2↑/노부모 미해당')
          };

      tracks = [rank1Track, rank2Track, firstHomeTrack, newlyTrack, multiOldTrack];

      const passCount = checks.filter(c => c.status === 'pass').length;
      const warnCount = checks.filter(c => c.status === 'warn').length;
      const failCount = checks.filter(c => c.status === 'fail').length;
      const anySpecialOpen = [firstHomeTrack, newlyTrack, multiOldTrack].some(t => t.status === 'pass' || t.status === 'warn');

      if (rank1BaseOk && sc.gajeomEligible && scoreDiff >= 0 && cashDiffManwon >= 0) {
        overall = {
          code: 'GO',
          shortLabel: '충족 예상 (O)',
          headline: isLocalPriority ? '모의 계산상 당해 1순위 유력권이에요 (참고)' : '모의 계산상 기타 1순위 유력권이에요 (참고)',
          shortSummary: `${isLocalPriority ? '당해' : '기타'} 1순위 유력 예상 (컷 +${scoreDiff}점)`,
          subline: `입력 기준 필수 요건과 계약금 여력이 충족 예상되며 참고 컷(~${cutoffScore}점)보다 ${scoreDiff}점 높습니다. 공고 원문을 최종 확인하세요.`,
          passCount, warnCount, failCount,
          priority: isLocalPriority ? 100 : 90
        };
      } else if (rank1BaseOk && cashDiffManwon < 0) {
        overall = {
          code: 'WARN',
          shortLabel: '자격예상·자금주의',
          headline: '자격은 충족 예상되지만 계약금 현금이 부족할 수 있어요',
          shortSummary: `자격 충족 예상 · 계약금 ${formatManwonReadable(Math.abs(cashDiffManwon))} 부족`,
          subline: `1순위 기본 요건은 충족 예상입니다. 다만 최소 계약금(${formatManwonReadable(minDownManwon)}) 대비 보유 현금을 먼저 점검하세요.`,
          passCount, warnCount, failCount,
          priority: 72
        };
      } else if (rank1BaseOk && !isRegulated) {
        overall = {
          code: 'GO',
          shortLabel: '충족 예상 (O)',
          headline: anySpecialOpen ? '모의 계산상 특공 + 1순위 추첨 도전권이에요 (참고)' : '모의 계산상 비규제 1순위 추첨 도전권이에요 (참고)',
          shortSummary: anySpecialOpen ? '특공+추첨 검토 추천' : `비규제 1순위 예상 (${isLocalPriority ? '당해' : '기타'})`,
          subline: `입력 기준 주요 요건을 충족합니다. 가점이 낮아도 비규제 추첨제(60%)${anySpecialOpen ? '와 특별공급' : ''} 검토가 가능합니다. 원문에서 최종 확인하세요.`,
          passCount, warnCount, failCount,
          priority: isLocalPriority ? 86 : 76
        };
      } else if (rank1BaseOk && isRegulated) {
        overall = {
          code: 'WARN',
          shortLabel: '조건 확인 (△)',
          headline: anySpecialOpen ? '1순위 가점은 빡빡 예상 — 특공 병행을 검토하세요' : '1순위 요건 충족 예상 — 단, 가점 경쟁이 높을 수 있어요',
          shortSummary: `1순위 예상 · 참고컷 대비 ${scoreDiff}점`,
          subline: `투기과열지구 기본 요건은 충족 예상이나 참고 컷(~${cutoffScore}점)보다 ${Math.abs(scoreDiff)}점 낮습니다. 원문에서 추첨·특공 비율을 확인하세요.`,
          passCount, warnCount, failCount,
          priority: anySpecialOpen ? 78 : 55
        };
      } else if (anySpecialOpen) {
        overall = {
          code: 'WARN',
          shortLabel: '특공 검토 (△)',
          headline: '일반 1순위는 미달 예상 — 특별공급 트랙을 검토해 보세요',
          shortSummary: '1순위 미달 예상 · 특공 검토',
          subline: '아래 ✕ 항목으로 1순위는 어렵게 계산되지만, 특별공급 해당 여부를 공고 원문에서 확인해 보세요.',
          passCount, warnCount, failCount,
          priority: 68
        };
      } else if (rank2Track.status === 'pass') {
        overall = {
          code: 'WARN',
          shortLabel: '2순위 검토 (△)',
          headline: '1순위는 미달 예상 — 2순위 접수를 검토해 볼 수 있어요',
          shortSummary: '1순위 미달 예상 · 2순위 대기',
          subline: '아래 체크리스트의 ✕ 항목을 채우면 1순위 조건에 가까워집니다. 1순위 미달 시 2순위 기회가 열립니다.',
          passCount, warnCount, failCount,
          priority: 42
        };
      } else {
        overall = {
          code: 'STOP',
          shortLabel: '미달 예상 (✕)',
          headline: '모의 계산상 이 공고 기준에 미달할 수 있어요 (원문 확인)',
          shortSummary: `미충족 예상 ${failCount}건`,
          subline: '아래 빨간색(✕) 항목이 기준과 다릅니다. 예외 규정 여부는 청약홈 공식 모집공고 원문에서 확인하세요.',
          passCount, warnCount, failCount,
          priority: 12
        };
      }

      return {
        overall, tracks, checks, cutoffScore, isUnranked: false,
        isRegulated, minDownManwon, cashDiffManwon, minAreaType, hasSmallArea, reqDeposit
      };
    }

    /**
     * [1페이지 공고 객체 vs 내 자격 프로필 적합도 자동 판독]
     */
    function evaluateAnnouncementFit(ann, p, sc) {
      const diag = getDetailedAnnouncementDiagnosis(ann, p, sc);
      const tone = diag.overall.code === 'GO' ? 'emerald' : diag.overall.code === 'WARN' ? 'amber' : 'rose';
      return {
        status: diag.overall.shortLabel.replace(/\s*\([O△✕]\)/, ''),
        tone,
        reason: diag.overall.shortSummary,
        priority: diag.overall.priority
      };
    }

    /**
     * [2페이지 최상단: 가독성 강화 공고 자격 판독 리포트 카드 렌더링]
     */
    function renderLinkedAnnouncementCard(ann, p, sc) {
      const linkedBanner = document.getElementById('p2-linked-announcement-banner');
      if (!ann) {
        linkedBanner.className = 'hidden';
        return;
      }

      const d = getDetailedAnnouncementDiagnosis(ann, p, sc);
      const themeMap = {
        GO: {
          card: 'bg-white border-emerald-300 ring-2 ring-emerald-100/80',
          heroBg: 'bg-gradient-to-r from-emerald-50 via-emerald-50/60 to-white border-b border-emerald-200/80',
          iconBg: 'bg-emerald-600 text-white shadow-sm',
          iconChar: 'O',
          pill: 'bg-emerald-600 text-white',
          titleText: 'text-emerald-950'
        },
        WARN: {
          card: 'bg-white border-amber-300 ring-2 ring-amber-100/80',
          heroBg: 'bg-gradient-to-r from-amber-50 via-amber-50/60 to-white border-b border-amber-200/80',
          iconBg: 'bg-amber-500 text-white shadow-sm',
          iconChar: '△',
          pill: 'bg-amber-500 text-white',
          titleText: 'text-amber-950'
        },
        STOP: {
          card: 'bg-white border-rose-300 ring-2 ring-rose-100/80',
          heroBg: 'bg-gradient-to-r from-rose-50 via-rose-50/60 to-white border-b border-rose-200/80',
          iconBg: 'bg-rose-600 text-white shadow-sm',
          iconChar: '✕',
          pill: 'bg-rose-600 text-white',
          titleText: 'text-rose-950'
        }
      }[d.overall.code];

      const statusBadgeMap = {
        pass: { circle: 'bg-emerald-100 text-emerald-700 border-emerald-300', char: 'O', pill: 'bg-emerald-600 text-white', box: 'bg-emerald-50/60 border-emerald-200' },
        warn: { circle: 'bg-amber-100 text-amber-800 border-amber-300', char: '△', pill: 'bg-amber-500 text-white', box: 'bg-amber-50/60 border-amber-200' },
        fail: { circle: 'bg-rose-100 text-rose-700 border-rose-300', char: '✕', pill: 'bg-rose-600 text-white', box: 'bg-rose-50/60 border-rose-200' },
      };

      const myScorePct = Math.min(100, Math.max(3, (sc.totalScore / 84) * 100));
      const cutScorePct = d.cutoffScore ? Math.min(100, Math.max(3, (d.cutoffScore / 84) * 100)) : 0;

      const maxCashScale = Math.max(Number(p.cash) || 0, d.minDownManwon || 1, 1);
      const myCashPct = Math.min(100, Math.max(2, ((Number(p.cash) || 0) / maxCashScale) * 100));
      const downPct = Math.min(100, Math.max(2, (d.minDownManwon / maxCashScale) * 100));

      linkedBanner.className = `rounded-3xl border-2 overflow-hidden shadow-panel page-enter ${themeMap.card}`;
      linkedBanner.innerHTML = `
        <!-- ① 최상단 신호등 판정 헤더 -->
        <div class="p-4 sm:p-6 ${themeMap.heroBg}">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div class="flex items-start gap-3.5 sm:gap-4 min-w-0">
              <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl font-black shrink-0 ${themeMap.iconBg}">
                ${themeMap.iconChar}
              </div>

              <div class="space-y-1.5 min-w-0">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${themeMap.pill}">${d.overall.shortLabel}</span>
                  <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/90 border border-slate-200 text-slate-700">${ann.region} · ${ann.supplyCategory}</span>
                </div>
                <h2 class="text-lg sm:text-xl font-black tracking-tight ${themeMap.titleText}">${d.overall.headline}</h2>
                <p class="text-xs sm:text-sm font-bold text-slate-800">
                  ${ann.name} <span class="text-slate-500 font-semibold">(${ann.priceHeadline})</span>
                </p>
                <p class="text-xs text-slate-600 leading-relaxed">${d.overall.subline}</p>
              </div>
            </div>

            <div class="flex flex-col sm:items-end gap-2.5 shrink-0">
              <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold tabular-nums">
                <span class="px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-200">O 충족 ${d.overall.passCount}</span>
                <span class="px-2.5 py-1 rounded-xl bg-amber-100 text-amber-800 border border-amber-200">△ 주의 ${d.overall.warnCount}</span>
                <span class="px-2.5 py-1 rounded-xl bg-rose-100 text-rose-800 border border-rose-200">✕ 미충족 ${d.overall.failCount}</span>
              </div>

              <div class="flex flex-wrap items-center gap-1.5">
                <select
                  onchange="switchFocusAnnouncement(this.value)"
                  aria-label="비교할 공고 선택"
                  class="px-2.5 py-1.5 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 focus:border-blue-500 outline-none max-w-[180px]"
                >
                  ${ANNOUNCEMENTS.map(a => `<option value="${a.id}" ${a.id === ann.id ? 'selected' : ''}>[${a.region}] ${a.shortName}</option>`).join('')}
                </select>
                <button onclick="openAnnouncementInCalendar('${ann.id}')" class="px-3 py-1.5 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 transition whitespace-nowrap">
                  일정 보기
                </button>
                <button onclick="clearFocusAnnouncement()" class="p-1.5 rounded-xl bg-white border border-slate-300 text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition" title="판독 리포트 닫기">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
              </div>
              ${d.overall.code !== 'STOP'
                ? `<button
                    onclick="openPage3ForAnnouncement('${ann.id}')"
                    class="w-full sm:w-auto px-4 py-2.5 rounded-xl ${d.overall.code === 'GO' ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20'} text-white text-xs sm:text-sm font-extrabold shadow-md transition flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <span>💰 계약금 준비하러가기</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
                  </button>`
                : `<button
                    onclick="openPage3BestEligible()"
                    class="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition whitespace-nowrap"
                  >
                    지원 가능한 다른 공고 로드맵 보기 →
                  </button>`
              }
            </div>
          </div>
        </div>

        <!-- ② 본문: 전형별 판정 카드 + 가점/자금 비교 + 조건별 O/△/X 체크리스트 -->
        <div class="p-4 sm:p-6 space-y-5 bg-white">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-xs sm:text-sm font-extrabold text-slate-900">어디로 지원할 수 있나요? <span class="text-slate-400 font-semibold">(전형별 한눈 판정)</span></h3>
              <span class="text-[11px] font-semibold text-slate-400">특공 + 일반 중복청약 가능</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 ${d.tracks.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-5'} gap-2.5">
              ${d.tracks.map(tr => {
                const st = statusBadgeMap[tr.status];
                return `
                  <div class="rounded-2xl border p-3 flex flex-col justify-between gap-2 ${st.box}">
                    <div class="flex items-center justify-between gap-1.5">
                      <span class="text-xs font-extrabold text-slate-900 leading-tight">${tr.label}</span>
                      <span class="w-5 h-5 rounded-full border text-[10px] font-black flex items-center justify-center shrink-0 ${st.circle}">${st.char}</span>
                    </div>
                    <div class="space-y-1">
                      <span class="inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-md ${st.pill}">${tr.badgeText}</span>
                      <p class="text-[11px] font-semibold text-slate-600 leading-snug">${tr.note}</p>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2.5 tabular-nums">
              <div class="flex items-center justify-between text-xs">
                <span class="font-extrabold text-slate-800">내 가점 vs 이 단지 참고 커트라인</span>
                ${d.isUnranked
                  ? `<span class="font-extrabold text-emerald-700">가점 무관 (추첨)</span>`
                  : `<span class="font-extrabold ${sc.totalScore >= d.cutoffScore ? 'text-emerald-700' : 'text-amber-700'}">
                      ${sc.totalScore - d.cutoffScore >= 0 ? '+' : ''}${sc.totalScore - d.cutoffScore}점
                    </span>`
                }
              </div>
              ${d.isUnranked
                ? `<div class="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-[11px] font-bold text-emerald-800">무순위 공고는 청약 가점과 무관하게 100% 추첨으로 당첨자를 선정해요!</div>`
                : `
                  <div class="space-y-1.5 text-[11px]">
                    <div class="flex items-center gap-2">
                      <span class="w-14 font-bold text-slate-500 shrink-0">내 가점</span>
                      <div class="flex-1 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                        <div class="h-full bg-blue-600 rounded-full bar-animate" style="width: ${myScorePct.toFixed(1)}%"></div>
                      </div>
                      <strong class="w-11 text-right text-blue-700 shrink-0">${sc.totalScore}점</strong>
                    </div>
                    <div class="flex items-center gap-2">
                      <span class="w-14 font-bold text-slate-500 shrink-0">참고 컷</span>
                      <div class="flex-1 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                        <div class="h-full bg-slate-500 rounded-full bar-animate" style="width: ${cutScorePct.toFixed(1)}%"></div>
                      </div>
                      <strong class="w-11 text-right text-slate-700 shrink-0">~${d.cutoffScore}점</strong>
                    </div>
                  </div>
                `
              }
            </div>

            <div class="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2.5 tabular-nums">
              <div class="flex items-center justify-between text-xs">
                <span class="font-extrabold text-slate-800">보유 현금 vs 최소 계약금 (${d.minAreaType?.area || ''})</span>
                <span class="font-extrabold ${d.cashDiffManwon >= 0 ? 'text-emerald-700' : 'text-rose-600'}">
                  ${d.cashDiffManwon >= 0 ? `+${formatManwonReadable(d.cashDiffManwon)} 여유` : `-${formatManwonReadable(Math.abs(d.cashDiffManwon))} 부족`}
                </span>
              </div>
              <div class="space-y-1.5 text-[11px]">
                <div class="flex items-center gap-2">
                  <span class="w-14 font-bold text-slate-500 shrink-0">보유현금</span>
                  <div class="flex-1 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div class="h-full ${d.cashDiffManwon >= 0 ? 'bg-emerald-500' : 'bg-amber-500'} rounded-full bar-animate" style="width: ${myCashPct.toFixed(1)}%"></div>
                  </div>
                  <strong class="w-20 text-right text-slate-900 shrink-0">${formatManwonReadable(p.cash)}</strong>
                </div>
                <div class="flex items-center gap-2">
                  <span class="w-14 font-bold text-slate-500 shrink-0">최소계약</span>
                  <div class="flex-1 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div class="h-full bg-slate-600 rounded-full bar-animate" style="width: ${downPct.toFixed(1)}%"></div>
                  </div>
                  <strong class="w-20 text-right text-slate-700 shrink-0">${formatManwonReadable(d.minDownManwon)}</strong>
                </div>
              </div>
            </div>
          </div>

          <div class="space-y-2.5">
            <h3 class="text-xs sm:text-sm font-extrabold text-slate-900">왜 이런 결과가 나왔나요? <span class="text-slate-400 font-semibold">(조건별 O / △ / X 체크리스트)</span></h3>

            <div class="divide-y divide-slate-100 rounded-2xl border border-slate-200 overflow-hidden bg-white">
              ${d.checks.map(chk => {
                const st = statusBadgeMap[chk.status];
                return `
                  <div class="p-3 sm:px-4 sm:py-3 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-3 items-start lg:items-center ${chk.status === 'fail' ? 'bg-rose-50/35' : chk.status === 'warn' ? 'bg-amber-50/25' : ''}">
                    <div class="lg:col-span-3 flex items-center gap-2.5">
                      <span class="w-7 h-7 rounded-full border text-xs font-black flex items-center justify-center shrink-0 ${st.circle}">${st.char}</span>
                      <div class="min-w-0">
                        <div class="flex items-center gap-1.5 flex-wrap">
                          <span class="text-xs font-extrabold text-slate-900">${chk.title}</span>
                          <span class="text-[10px] font-bold px-1.5 py-px rounded ${st.pill}">${chk.badgeText}</span>
                        </div>
                      </div>
                    </div>

                    <div class="lg:col-span-4 grid grid-cols-2 gap-2 text-[11px] tabular-nums pl-9 lg:pl-0">
                      <div class="rounded-lg bg-slate-100/80 px-2.5 py-1.5">
                        <span class="block text-[9px] font-bold text-slate-400">공고 기준</span>
                        <span class="font-bold text-slate-700">${chk.reqText}</span>
                      </div>
                      <div class="rounded-lg bg-blue-50/60 border border-blue-100 px-2.5 py-1.5">
                        <span class="block text-[9px] font-bold text-blue-500">내 상태</span>
                        <span class="font-extrabold text-slate-900">${chk.myText}</span>
                      </div>
                    </div>

                    <div class="lg:col-span-5 pl-9 lg:pl-0 text-[11px] sm:text-xs font-semibold ${chk.status === 'fail' ? 'text-rose-700' : chk.status === 'warn' ? 'text-amber-800' : 'text-slate-600'} leading-snug">
                      ${chk.tip}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- 부적격 단골 실수 3가지 체크리스트 -->
          <div class="rounded-2xl bg-amber-50/75 border border-amber-200/90 p-3.5 space-y-1.5 text-[11px] text-amber-950 leading-relaxed">
            <div class="font-extrabold text-amber-900">⚠️ 신청 전 부적격 단골 실수 3가지 (본인 직접 확인 필수)</div>
            <div>1. <strong>청약 예치금:</strong> 모집공고일 <u>당일이 아닌 전날까지</u> 거주지 기준 금액 입금 완료 여부</div>
            <div>2. <strong>세대원 주택 소유:</strong> 배우자(분리세대 포함)·동거 직계존속의 주택·분양권·소형저가주택 예외 여부</div>
            <div>3. <strong>거주기간·당첨이력:</strong> 주민등록 초본 기준 해당지역 계속 거주기간 및 과거 재당첨·가점제 제한 기간 만료 여부</div>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-slate-100">
            <span class="text-[11px] text-slate-500">
              ※ 입력값 기반 <strong>참고용 모의 계산</strong>이며, 최종 자격 확인과 신청 책임은 본인에게 있습니다.
            </span>
            <div class="flex flex-wrap items-center gap-2 self-start sm:self-center">
              ${ann.sourceUrl ? `
                <a
                  href="${ann.sourceUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-extrabold transition whitespace-nowrap"
                >
                  공식 모집공고 원문 확인 ↗
                </a>
              ` : ''}
              <button
                onclick="scrollToProfileInputs()"
                class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-bold transition whitespace-nowrap"
              >
                조건 수정 ↓
              </button>
              ${d.overall.code !== 'STOP'
                ? `<button
                    onclick="openPage3ForAnnouncement('${ann.id}')"
                    class="px-4 py-2 rounded-xl ${d.overall.code === 'GO' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700'} text-white text-xs font-extrabold shadow-xs transition whitespace-nowrap flex items-center gap-1"
                  >
                    <span>3P 자금 로드맵 계산 →</span>
                  </button>`
                : `<button
                    onclick="openPage3BestEligible()"
                    class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition whitespace-nowrap"
                  >
                    감당 가능한 공고 보기 →
                  </button>`
              }
            </div>
          </div>
        </div>
      `;
    }

    /**
     * [내 점수·조건 기반 맞춤 청약 전략 의견 생성기]
     */
    function generateStrategyAdvice(p, sc) {
      const tips = [];
      let headline = '';
      let tierTag = '';

      if (!p.isHomeless) {
        tierTag = '유주택자 · 추첨제 전략';
        headline = '비규제지역 추첨제와 줍줍(무순위 조건 확인) 위주로 공략하세요';
        tips.push('유주택자는 가점제와 특별공급이 제한되므로 비규제 민영주택의 추첨제 물량(전용 85㎡ 초과 또는 85㎡ 이하 60% 추첨)을 우선 살펴보세요.');
        tips.push('실거주 의무가 없는 단지는 입주 시 전세 세입자를 활용해 잔금 부담을 조절할 수 있습니다.');
      } else if (sc.totalScore >= 65) {
        tierTag = '고가점 · 정면승부 가능권';
        headline = `가점 ${sc.totalScore}점! 서울·인기 신도시 분상제 단지 가점제 정면 승부가 유력합니다`;
        tips.push('핵심지 분양가상한제 단지의 전용 84㎡ 당해지역 1순위 가점제 경쟁력이 높습니다.');
        tips.push('계약금(10~20%) 및 실거주 의무 여부를 먼저 확인하고, 중도금·잔금 자금 계획과 맞춰 지원 단지를 압축하세요.');
      } else if (sc.totalScore >= 48) {
        tierTag = '중고가점 · 수도권 전략권';
        headline = `가점 ${sc.totalScore}점! 수도권 인기 택지지구 + 특별공급 병행이 핵심입니다`;
        tips.push('서울 핵심지는 다소 빡빡할 수 있지만 경기·인천 신도시 분상제 단지는 충분히 가점제 승부를 걸어볼 수 있습니다.');
        tips.push('배우자 통장 가입기간 합산(최대 +3점)과 비규제 추첨제 물량을 함께 활용해 당첨 확률을 높이세요.');
      } else {
        tierTag = '저가점 · 추첨·특공 집중권';
        headline = `가점 ${sc.totalScore}점! 가점 경쟁 대신 특별공급 + 추첨제 + 무순위 3트랙을 노리세요`;
        tips.push('전용 85㎡ 이하 비규제지역 일반공급은 추첨제 비중이 60%라 가점이 낮아도 통장 기간·예치금만 맞으면 동등한 추첨 기회를 얻습니다.');
        tips.push('1인가구·신혼·신생아·생애최초 특별공급 중 열린 트랙을 일반 1순위와 중복 청약하는 것이 가장 유리합니다.');
      }

      if (sc.specialTracks.newborn) {
        tips.push('신생아·태아 혜택이 활성화되어 있어요! 신생아 우선공급은 가점제보다 경쟁 문턱이 크게 낮으니 최우선으로 활용하세요.');
      } else if (sc.specialTracks.firstHome) {
        tips.push(`생애최초 특별공급 지원 가능 상태입니다.${p.maritalStatus === 'single' ? ' (미혼 1인가구는 전용 60㎡ 이하 추첨제 대상)' : ' (우선·추첨 동시 공략 가능)'}`);
      }
      if (sc.specialTracks.multichild) {
        tips.push('다자녀 특별공급 자격이 열려 있습니다. 자녀 수·무주택·거주기간 배점을 고려해 우선 검토해 보세요.');
      }
      if (p.recentWin) {
        tips.push('최근 5년 내 당첨 이력이 체크되어 있습니다. 재당첨 제한 및 가점제 제한이 없는 비규제 단지인지 반드시 공고 원문을 대조하세요.');
      }

      return { tierTag, headline, tips };
    }

    /**
     * [2페이지 전체 대시보드 & 입력 힌트 렌더링]
     */
    function renderPage2() {
      const p = state.profile;
      const sc = calculateSubscriptionScores(p);

      // 1) 1페이지에서 클릭해 넘어온 특정 공고 연동 판독 리포트 카드
      const focusAnn = state.focusAnnouncementId
        ? ANNOUNCEMENTS.find(a => a.id === state.focusAnnouncementId)
        : null;
      renderLinkedAnnouncementCard(focusAnn, p, sc);

      // 2) 좌측: SVG 반원 게이지 그래프 (84점 만점 대비)
      const gaugeCard = document.getElementById('p2-gauge-card');
      const arcLen = 282.74; // Math.PI * 90
      const ratio = Math.min(1, Math.max(0, sc.totalScore / 84));
      const offset = arcLen * (1 - ratio);
      const strokeColor = !p.isHomeless ? '#F59E0B' : sc.totalScore >= 65 ? '#059669' : sc.totalScore >= 48 ? '#2563EB' : '#6366F1';
      const tierLabel = !p.isHomeless ? '유주택 (가점 불가)' : sc.totalScore >= 68 ? '최상위 고가점' : sc.totalScore >= 55 ? '상위 경쟁권' : sc.totalScore >= 40 ? '중위 전략권' : '추첨·특공 집중';
      const tierBadgeCls = !p.isHomeless ? 'bg-amber-100 text-amber-800' : sc.totalScore >= 65 ? 'bg-emerald-100 text-emerald-700' : sc.totalScore >= 48 ? 'bg-blue-100 text-blue-700' : 'bg-indigo-100 text-indigo-700';

      gaugeCard.innerHTML = `
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="text-[11px] font-extrabold text-slate-400">청약 가점 84점 만점 기준</span>
            <h2 class="text-lg font-extrabold text-slate-900 mt-0.5">내 청약 가점 종합</h2>
          </div>
          <span class="text-[11px] font-extrabold px-2.5 py-1 rounded-full ${tierBadgeCls}">${tierLabel}</span>
        </div>

        <div class="my-3 flex flex-col items-center">
          <svg viewBox="0 0 220 132" class="w-full max-w-[280px] h-auto overflow-visible">
            <!-- 배경 반원 트랙 -->
            <path d="M 20 112 A 90 90 0 0 1 200 112" fill="none" stroke="#E2E8F0" stroke-width="18" stroke-linecap="round" />
            <!-- 진행 반원 -->
            <path
              d="M 20 112 A 90 90 0 0 1 200 112"
              fill="none"
              stroke="${strokeColor}"
              stroke-width="18"
              stroke-linecap="round"
              stroke-dasharray="${arcLen}"
              stroke-dashoffset="${offset.toFixed(2)}"
              class="gauge-progress"
            />
            <!-- 중앙 점수 숫자 -->
            <text x="110" y="92" text-anchor="middle" class="fill-slate-900 font-black tabular-nums" style="font-size: 40px;">${sc.totalScore}</text>
            <text x="110" y="114" text-anchor="middle" class="fill-slate-400 font-bold tabular-nums" style="font-size: 13px;">/ 84점 만점 (${Math.round(ratio * 100)}%)</text>
            <text x="20" y="130" text-anchor="middle" class="fill-slate-400 font-bold" style="font-size: 10px;">0</text>
            <text x="200" y="130" text-anchor="middle" class="fill-slate-400 font-bold" style="font-size: 10px;">84</text>
          </svg>
        </div>

        <div class="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-center tabular-nums">
          <div class="rounded-xl bg-blue-50/70 p-2.5">
            <span class="block text-[10px] font-bold text-blue-600">무주택</span>
            <strong class="text-sm font-black text-slate-900">${sc.homelessScore}<span class="text-[10px] text-slate-400 font-semibold">/32</span></strong>
          </div>
          <div class="rounded-xl bg-indigo-50/70 p-2.5">
            <span class="block text-[10px] font-bold text-indigo-600">부양가족</span>
            <strong class="text-sm font-black text-slate-900">${sc.depScore}<span class="text-[10px] text-slate-400 font-semibold">/35</span></strong>
          </div>
          <div class="rounded-xl bg-emerald-50/70 p-2.5">
            <span class="block text-[10px] font-bold text-emerald-600">통장기간</span>
            <strong class="text-sm font-black text-slate-900">${sc.subScore}<span class="text-[10px] text-slate-400 font-semibold">/17</span></strong>
          </div>
        </div>
      `;

      // 3) 우측: 지역별 커트라인 대비 내 가점 수준 그래프 + 항목별 구성 바
      const benchmarkCard = document.getElementById('p2-benchmark-card');
      const myPinPct = Math.min(100, Math.max(0, (sc.totalScore / 84) * 100));
      const hBarPct = (sc.homelessScore / 84) * 100;
      const dBarPct = (sc.depScore / 84) * 100;
      const sBarPct = (sc.subScore / 84) * 100;

      benchmarkCard.innerHTML = `
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-[11px] font-extrabold text-slate-400">2025~2026 주요 단지 참고 기준선</span>
              <h2 class="text-lg font-extrabold text-slate-900 mt-0.5">주요 지역 커트라인 대비 내 위치</h2>
            </div>
            <span class="text-xs font-extrabold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full tabular-nums">
              내 점수 ${sc.totalScore}점
            </span>
          </div>

          <!-- 기준선 & 내 위치 핀 그래프 -->
          <div class="pt-7 pb-6 px-1">
            <div class="relative h-4 rounded-full bg-gradient-to-r from-teal-100 via-blue-100 via-indigo-100 to-rose-100 border border-slate-200">
              ${CUTOFF_BENCHMARKS.map((bm, idx) => {
                const leftPct = (bm.score / 84) * 100;
                const isTop = idx % 2 === 0;
                return `
                  <div class="absolute top-0 bottom-0 w-0.5 bg-slate-500/60" style="left: ${leftPct.toFixed(1)}%">
                    <div class="absolute ${isTop ? 'bottom-5' : 'top-5'} left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold text-slate-600 tabular-nums flex flex-col items-center">
                      <span>${bm.label}</span>
                      <span class="text-[9px] text-slate-400">${bm.score}점</span>
                    </div>
                  </div>
                `;
              }).join('')}

              <!-- 내 점수 핀 -->
              <div class="absolute -top-2 score-pin z-10" style="left: ${myPinPct.toFixed(1)}%; transform: translateX(-50%);">
                <div class="w-8 h-8 rounded-full bg-slate-900 text-white border-2 border-white shadow-lg flex items-center justify-center text-[11px] font-black tabular-nums">
                  ${sc.totalScore}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 항목별 가점 구성 누적 막대 -->
        <div class="space-y-2.5 pt-4 border-t border-slate-100">
          <div class="flex items-center justify-between text-xs">
            <span class="font-extrabold text-slate-800">84점 만점 대비 항목별 채움 비율</span>
            <span class="text-[11px] font-bold text-slate-500 tabular-nums">잔여 상승 여력 ${Math.max(0, 84 - sc.totalScore)}점</span>
          </div>
          <div class="w-full h-5 rounded-xl bg-slate-100 overflow-hidden flex border border-slate-200/80">
            <div class="h-full bg-blue-600 bar-animate" style="width: ${hBarPct.toFixed(1)}%" title="무주택 ${sc.homelessScore}점"></div>
            <div class="h-full bg-indigo-500 bar-animate" style="width: ${dBarPct.toFixed(1)}%" title="부양가족 ${sc.depScore}점"></div>
            <div class="h-full bg-emerald-500 bar-animate" style="width: ${sBarPct.toFixed(1)}%" title="통장기간 ${sc.subScore}점"></div>
          </div>
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-slate-600 tabular-nums">
            <span class="inline-flex items-center gap-1.5"><i class="w-2.5 h-2.5 rounded-xs bg-blue-600"></i>무주택 ${sc.homelessScore}/32</span>
            <span class="inline-flex items-center gap-1.5"><i class="w-2.5 h-2.5 rounded-xs bg-indigo-500"></i>부양가족 ${sc.depScore}/35</span>
            <span class="inline-flex items-center gap-1.5"><i class="w-2.5 h-2.5 rounded-xs bg-emerald-500"></i>통장기간 ${sc.subScore}/17${sc.spouseBonus > 0 ? ` (배우자+${sc.spouseBonus})` : ''}</span>
            <span class="inline-flex items-center gap-1.5 text-slate-400"><i class="w-2.5 h-2.5 rounded-xs bg-slate-200"></i>미충족 ${Math.max(0, 84 - sc.totalScore)}점</span>
          </div>
        </div>
      `;

      // 3-1) 가점 높이는 방법 & 저가점 현실 돌파구 (현 가점·상황 대시보드 바로 아래)
      renderScoreBoosterSection(p, sc);

      // 4) 맞춤 전략 의견 & 추천 단지
      const adv = generateStrategyAdvice(p, sc);
      const strategyEl = document.getElementById('p2-strategy-content');
      if (strategyEl) {
        strategyEl.innerHTML = `
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span class="self-start text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
              ${adv.tierTag}
            </span>
            <span class="text-[11px] text-slate-400 tabular-nums">거주: ${p.region} (${p.resYears}년) · 예치금 ${p.deposit.toLocaleString()}만 · 보유현금 ${formatManwonReadable(p.cash)}</span>
          </div>
          <h3 class="text-lg sm:text-xl font-black tracking-tight text-white leading-snug">${adv.headline}</h3>
          <ul class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-slate-200 leading-relaxed">
            ${adv.tips.map(t => `
              <li class="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 flex items-start gap-2">
                <span class="text-blue-400 font-black mt-0.5 shrink-0">✓</span>
                <span>${t}</span>
              </li>
            `).join('')}
          </ul>
        `;
      }

      const recContainer = document.getElementById('p2-recommended-complexes');
      if (recContainer) {
        const ranked = ANNOUNCEMENTS.map(ann => ({
          ann,
          fit: evaluateAnnouncementFit(ann, p, sc),
          diag: getDetailedAnnouncementDiagnosis(ann, p, sc)
        })).sort((a, b) => b.fit.priority - a.fit.priority).slice(0, 3);

        recContainer.innerHTML = ranked.map(({ ann, fit, diag }) => {
          const pillCls = fit.tone === 'emerald'
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
            : fit.tone === 'amber'
              ? 'bg-amber-500/20 text-amber-300 border-amber-400/30'
              : 'bg-rose-500/20 text-rose-300 border-rose-400/30';
          return `
            <div class="rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 p-4 transition flex flex-col justify-between gap-3">
              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-slate-200">${ann.region}</span>
                  <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${pillCls}">${diag.overall.shortLabel}</span>
                </div>
                <div class="text-sm font-extrabold text-white">${ann.shortName}</div>
                <div class="text-[11px] text-slate-300">${ann.priceHeadline}</div>
                <div class="text-[11px] text-blue-200 font-semibold">${diag.overall.shortSummary}</div>
              </div>
              <div class="flex items-center gap-1.5 pt-2 border-t border-white/10">
                <button onclick="openPage2ForAnnouncement('${ann.id}')" class="flex-1 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold transition">
                  O/△/X 상세 판독
                </button>
                ${diag.overall.code !== 'STOP'
                  ? `<button onclick="openPage3ForAnnouncement('${ann.id}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold transition whitespace-nowrap">
                      계약 로드맵
                    </button>`
                  : `<button onclick="openAnnouncementInCalendar('${ann.id}')" class="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] font-bold transition">
                      일정
                    </button>`
                }
              </div>
            </div>
          `;
        }).join('');
      }

      // 5) 개별 입력 카드 점수 배지 & 힌트 갱신
      const setHtml = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
      const setText = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

      setText('score-badge-homeless', `${sc.homelessScore} / 32점`);
      setHtml('pf-homeless-hint', `<strong>판정 안내:</strong> ${sc.homelessReason}`);

      setText('score-badge-dep', `${sc.depScore} / 35점`);
      let depHintParts = [`본인 제외 인정 부양가족 <strong>${sc.totalDependents}명</strong> (배우자 ${sc.spouseCount} + 직계존속 ${sc.recognizedParents} + 자녀 ${sc.childrenCount}) → <strong>${sc.depScore}점</strong>`];
      if (!p.isHead && p.parents > 0) {
        depHintParts.push(`<span class="text-rose-600 font-bold">⚠ 세대주가 아니므로 직계존속 ${p.parents}명은 가점에서 제외됩니다!</span>`);
      }
      setHtml('pf-dep-hint', depHintParts.join('<br/>'));

      setText('score-badge-sub', `${sc.subScore} / 17점`);
      const reqDep = REGION_DEPOSIT_85[p.region] || 200;
      const depOk = p.deposit >= reqDep;
      setHtml('pf-sub-hint', `
        본인 <strong>${sc.mySubScore}점</strong>${sc.spouseBonus > 0 ? ` + 배우자 합산 <strong>+${sc.spouseBonus}점</strong>` : ''}${sc.mySubScore + sc.spouseBonus > 17 ? ' (만점 17점 상한 적용)' : ''} ·
        내 거주지(<strong>${p.region}</strong>) 전용 85㎡↓ 최소 예치금 <strong>${reqDep.toLocaleString()}만원</strong>
        (${depOk ? '<span class="text-emerald-600 font-bold">충족</span>' : `<span class="text-rose-600 font-bold">${(reqDep - p.deposit).toLocaleString()}만원 부족</span>`})
        <br/><span class="text-slate-400">※ 미성년자 시절 가입기간은 최대 5년까지만 인정됩니다.</span>
      `);

      setText('score-badge-region', `${p.region} · ${p.resYears}년${p.isHead ? ' · 세대주' : ' · 세대원'}`);

      // 특별공급 가능 배지
      const spList = [
        { key: 'firstHome', label: '생애최초' },
        { key: 'newborn', label: '신생아·태아' },
        { key: 'newlywed', label: '신혼부부' },
        { key: 'multichild', label: '다자녀' },
        { key: 'oldParent', label: '노부모부양' },
        { key: 'agencyRec', label: '기관추천' },
      ];
      const activeSps = spList.filter(s => sc.specialTracks[s.key]);
      setHtml('pf-special-badges', activeSps.length === 0
        ? `<span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-500">해당 특공 없음 (일반공급 중심)</span>`
        : activeSps.map(s => `<span class="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-violet-100 text-violet-700 border border-violet-200">✓ ${s.label}</span>`).join('')
      );

      // 6) 소득 계산기 렌더링
      renderIncomeCalculator(p);

    }
    /**
     * =====================================================================
     * [2P 가점 레벨업 시뮬레이터 & 저가점 현실 돌파구 엔진]
     * ※ 실제 저장 프로필(state.profile)을 덮어쓰지 않고 가상 미리보기로 계산
     * =====================================================================
     */
    let scoreBoosterOpen = true;
    let boosterSimYears = 0; // 0 | 1 | 3 | 5
    let boosterSim = {
      disposeHome: false,
      marry: false,
      spouseSub3: false,
      becomeHead: false,
      addChild: false,
      addParent: false,
    };

    function toggleScoreBooster() {
      scoreBoosterOpen = !scoreBoosterOpen;
      renderScoreBoosterSection(state.profile, calculateSubscriptionScores(state.profile));
    }

    function setBoosterSimYears(years) {
      boosterSimYears = [0, 1, 3, 5].includes(years) ? years : 0;
      renderScoreBoosterSection(state.profile, calculateSubscriptionScores(state.profile));
    }

    function toggleBoosterSim(key) {
      if (!(key in boosterSim)) return;
      boosterSim[key] = !boosterSim[key];
      if (key === 'marry' && !boosterSim.marry) {
        boosterSim.spouseSub3 = false;
      }
      if (key === 'spouseSub3' && boosterSim.spouseSub3 && state.profile.maritalStatus === 'single') {
        boosterSim.marry = true;
      }
      renderScoreBoosterSection(state.profile, calculateSubscriptionScores(state.profile));
    }

    function resetBoosterSim() {
      boosterSimYears = 0;
      boosterSim = {
        disposeHome: false,
        marry: false,
        spouseSub3: false,
        becomeHead: false,
        addChild: false,
        addParent: false,
      };
      renderScoreBoosterSection(state.profile, calculateSubscriptionScores(state.profile));
    }

    function jumpToProfileField(elId) {
      const el = document.getElementById(elId);
      if (!el) {
        scrollToProfileInputs();
        return;
      }
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.focus({ preventScroll: true });
      el.classList.add('ring-2', 'ring-blue-300');
      setTimeout(() => el.classList.remove('ring-2', 'ring-blue-300'), 1800);
    }

    function openSaleAllInPage1() {
      state.supplyTypeFilter = 'sale';
      state.selectedPhase = 'all';
      state.eligibleFilterMode = 'off';
      goToPage('calendar');
      renderAll();
      showToast('1P에서 분양·무순위 공고를 표시했어요. 추첨제 비중을 함께 확인해 보세요!', 'blue');
    }

    function openSpecialInPage1() {
      state.supplyTypeFilter = 'sale';
      state.selectedPhase = 'special';
      state.eligibleFilterMode = 'off';
      goToPage('calendar');
      renderAll();
      showToast('1P에서 특별공급 일정만 모아 보여드려요!', 'blue');
    }

    function openUnrankedInPage1() {
      state.supplyTypeFilter = 'sale';
      state.selectedPhase = 'unranked';
      state.eligibleFilterMode = 'off';
      goToPage('calendar');
      renderAll();
      showToast('1P에서 무순위·임의공급 일정만 모아 보여드려요!', 'blue');
    }

    function buildSimulatedProfile(baseProfile, simFlags, elapsedYears) {
      const sp = { ...baseProfile };
      if (simFlags.disposeHome && !sp.isHomeless) {
        sp.isHomeless = true;
        sp.homelessYears = 0;
      }
      if (simFlags.marry && sp.maritalStatus === 'single') {
        sp.maritalStatus = 'newlywed';
        if ((Number(sp.age) || 0) < 30 && (Number(sp.homelessYears) || 0) < 0) {
          sp.homelessYears = 0;
        }
      }
      if (simFlags.spouseSub3 && sp.maritalStatus !== 'single') {
        sp.spouseSubYears = 3;
      }
      if (simFlags.becomeHead && !sp.isHead) {
        sp.isHead = true;
      }
      if (simFlags.addChild) {
        sp.children = Math.min(6, (Number(sp.children) || 0) + 1);
      }
      if (simFlags.addParent) {
        sp.parents = Math.min(4, (Number(sp.parents) || 0) + 1);
        if (!sp.isHead) sp.isHead = true;
      }

      const y = Math.max(0, Number(elapsedYears) || 0);
      if (y > 0) {
        const curAge = Number(sp.age) || 30;
        const nextAge = curAge + y;
        if (sp.isHomeless) {
          if (sp.maritalStatus === 'single' && curAge < 30) {
            if (nextAge >= 30) {
              sp.homelessYears = Math.min(15, nextAge - 30);
            } else {
              sp.homelessYears = 0;
            }
          } else {
            sp.homelessYears = Math.min(15, (Number(sp.homelessYears) || 0) + y);
          }
        }
        sp.age = nextAge;

        const sb = Number(sp.subBracket) || 0;
        if (sb === 0) {
          sp.subBracket = Math.min(15, Math.floor(0.25 + y));
        } else if (sb === 0.5) {
          sp.subBracket = Math.min(15, Math.floor(0.75 + y));
        } else {
          sp.subBracket = Math.min(15, Math.floor(sb) + y);
        }
      }

      return sp;
    }

    function computeBoosterLevers(p, sc) {
      const levers = [];

      // 0) 유주택자 처분(무주택 전환)
      if (!p.isHomeless) {
        const disposedSc = calculateSubscriptionScores(buildSimulatedProfile(p, { ...boosterSim, disposeHome: true, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 0));
        levers.push({
          key: 'disposeHome',
          type: 'sim',
          title: '무주택 전환 (기존 주택 처분)',
          badge: `+${disposedSc.totalScore}점 복원`,
          tone: 'amber',
          desc: '처분 완료 시 무주택 가점제가 다시 열립니다. 단, 세대 전원 무주택 유지 및 처분 시점부터 무주택 기간이 새로 산정돼요.',
          active: boosterSim.disposeHome
        });
      }

      // 1) 미혼일 때 결혼 (배우자 부양 +5, 30세 미만 무주택 기산 시작 +2)
      if (p.maritalStatus === 'single') {
        const onlyMarry = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: true, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 0));
        const baseNow = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 0));
        const gain = Math.max(0, onlyMarry.totalScore - baseNow.totalScore);
        levers.push({
          key: 'marry',
          type: 'sim',
          title: '혼인신고 (배우자 가점 · 무주택 기산)',
          badge: gain > 0 ? `+${gain}점` : (p.isHomeless ? '만점 상한' : '무주택 시 반영'),
          tone: 'indigo',
          desc: (Number(p.age) || 30) < 30
            ? '배우자(+5점)에 더해 만 30세 전이라도 무주택 기간이 즉시 시작(+2점)되고 신혼·생애최초 특공 문이 넓어집니다.'
            : '배우자 1명 인정(+5점)과 함께 신혼부부 특공·배우자 통장 합산 자격이 열립니다.',
          active: boosterSim.marry
        });

        const withSpouseSub = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: true, spouseSub3: true, becomeHead: false, addChild: false, addParent: false }, 0));
        const subGain = Math.max(0, withSpouseSub.totalScore - onlyMarry.totalScore);
        if (subGain > 0 || sc.mySubScore < 17) {
          levers.push({
            key: 'spouseSub3',
            type: 'sim',
            title: '배우자 청약통장 기간 합산 (2년↑)',
            badge: subGain > 0 ? `추가 +${subGain}점` : '통장 만점',
            tone: 'emerald',
            desc: '결혼 시 배우자 가입기간(최대 3점)을 합산할 수 있어요. (본인+배우자 합계 17점 상한 적용 · 클릭 시 혼인도 함께 가정)',
            active: boosterSim.spouseSub3
          });
        }
      } else if (sc.spouseBonus < 3 && sc.subScore < 17) {
        // 이미 기혼인데 배우자 통장 합산 여지가 남은 경우
        const baseNow = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 0));
        const withSpouseSub = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: false, spouseSub3: true, becomeHead: false, addChild: false, addParent: false }, 0));
        const gain = Math.max(0, withSpouseSub.totalScore - baseNow.totalScore);
        if (gain > 0) {
          levers.push({
            key: 'spouseSub3',
            type: 'sim',
            title: '배우자 청약통장 합산 최대치 반영',
            badge: `+${gain}점`,
            tone: 'emerald',
            desc: '배우자 통장 가입기간이 2년 이상이면 최대 +3점(총 17점 상한)을 바로 더할 수 있어요.',
            active: boosterSim.spouseSub3
          });
        }
      }

      // 2) 세대주 전환 (세대원이면서 부모님 입력돼 있거나, 투기과열지구 1순위 준비)
      if (!p.isHead) {
        const baseNow = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 0));
        const asHead = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: false, spouseSub3: false, becomeHead: true, addChild: false, addParent: false }, 0));
        const gain = Math.max(0, asHead.totalScore - baseNow.totalScore);
        levers.push({
          key: 'becomeHead',
          type: 'sim',
          title: '세대주로 변경 (등본 분리·대표자 전환)',
          badge: gain > 0 ? `+${gain}점 즉시` : '1순위 요건',
          tone: 'blue',
          desc: gain > 0
            ? `현재 입력하신 직계존속(${p.parents}명)이 세대주 전환 시 인정되어 가점이 올라가요. (3년↑ 동거·무주택 요건 확인)`
            : '가점 자체 변화는 없지만 투기과열지구 1순위·직계존속 부양 인정·노부모 특공의 기본 조건이 됩니다.',
          active: boosterSim.becomeHead
        });
      }

      // 3) 자녀 출산 (+5점)
      if (sc.totalDependents < 6) {
        const baseNow = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 0));
        const withChild = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: false, spouseSub3: false, becomeHead: false, addChild: true, addParent: false }, 0));
        const gain = Math.max(0, withChild.totalScore - baseNow.totalScore);
        if (gain > 0) {
          levers.push({
            key: 'addChild',
            type: 'sim',
            title: '자녀 1명 추가 (출생 시)',
            badge: `+${gain}점`,
            tone: 'violet',
            desc: '출생 신고 후 가점 부양가족(+5점)에 반영돼요. 태아는 일반 가점제에선 제외되지만 신생아·다자녀 특공 기준에는 포함됩니다.',
            active: boosterSim.addChild
          });
        }
      }

      // 4) 직계존속(부모님) 3년↑ 동거 (+5점)
      if (sc.totalDependents < 6) {
        const baseNow = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 0));
        const withParent = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: true }, 0));
        const gain = Math.max(0, withParent.totalScore - baseNow.totalScore);
        if (gain > 0) {
          levers.push({
            key: 'addParent',
            type: 'sim',
            title: '부모님(직계존속) 1인 3년↑ 동거',
            badge: `+${gain}점`,
            tone: 'cyan',
            desc: '세대주 유지 + 부모님 무주택 + 3년 이상 동일 등본 합가 시 인정돼요. (만 65세↑은 노부모 특공도 가능 · 세대주 포함 가정)',
            active: boosterSim.addParent
          });
        }
      }

      // 5) 예치금 부족 체크 (가점은 안 오르지만 추첨제·1순위 자격 해제 필수)
      const reqDep = REGION_DEPOSIT_85[p.region] || 200;
      if (p.deposit < reqDep) {
        levers.push({
          key: 'deposit',
          type: 'jump',
          targetId: 'pf-deposit',
          title: `청약예치금 부족분 채우기 (${p.region} 85㎡↓)`,
          badge: `${(reqDep - p.deposit).toLocaleString()}만 필요`,
          tone: 'rose',
          desc: `입주자모집공고일 전까지 최소 ${reqDep.toLocaleString()}만원 이상 예치해야 1순위·추첨제 지원 자격이 열립니다.`,
          active: false
        });
      }

      return levers;
    }

    function computeBreakthroughCards(p, sc) {
      const unrankedCount = ANNOUNCEMENTS.filter(a =>
        a.supplyCategory.includes('무순위') ||
        a.supplyCategory.includes('임의공급') ||
        a.schedules.some(s => s.phase === 'unranked')
      ).length;
      const rentalCount = PUBLIC_RENTAL_ANNOUNCEMENTS.length;
      const split5Count = ANNOUNCEMENTS.filter(a =>
        a.keywords.some(k => k.text.includes('계약금5%'))
      ).length;
      const reqDep = REGION_DEPOSIT_85[p.region] || 200;
      const depOk = p.deposit >= reqDep;

      const cards = [];

      // 돌파구 1: 민영 추첨제
      cards.push({
        icon: '🎲',
        title: '민영 비규제 · 추첨제 정면 공략',
        badge: depOk ? '예치금 충족' : `예치금 ${reqDep}만 필요`,
        badgeTone: depOk ? 'emerald' : 'amber',
        desc: '비규제지역 전용 85㎡ 이하 일반공급은 통상 추첨 비중이 약 60%(85㎡ 초과는 100%)라 가점이 낮아도 동등한 당첨 기회를 얻습니다. 규제지역도 평형별 일부 추첨 물량이 있어요.',
        btnText: '1P 분양 공고 보기 →',
        btnAction: 'openSaleAllInPage1()'
      });

      // 돌파구 2: 특별공급 (프로필 맞춤형)
      let spBadge = '자격 확인';
      let spTone = 'blue';
      let spDesc = '';
      if (!p.isHomeless) {
        spBadge = '무주택 필요';
        spTone = 'slate';
        spDesc = '특별공급은 원칙적으로 무주택 세대만 신청 가능합니다. 주택 처분 계획이 없다면 아래 무순위(가능 공고)와 비규제 추첨제에 집중하세요.';
      } else if (sc.specialTracks.newborn) {
        spBadge = '신생아 활성 ✓';
        spTone = 'emerald';
        spDesc = '신생아·태아 우선공급 자격이 열려 있어요! 일반 가점제보다 경쟁 문턱이 훨씬 낮으므로 1순위와 중복 지원 가능한 단지를 최우선 확인하세요.';
      } else if (sc.specialTracks.newlywed) {
        spBadge = '신혼 특공 활성 ✓';
        spTone = 'emerald';
        spDesc = '신혼부부 특별공급(우선·추첨)이 가능합니다. 소득 기준을 넘어도 맞벌이 완화나 추첨제 물량이 있으니 공고별 자산·소득표를 확인하세요.';
      } else if (sc.specialTracks.firstHome) {
        spBadge = '생애최초 활성 ✓';
        spTone = 'emerald';
        spDesc = p.maritalStatus === 'single'
          ? '미혼 1인가구도 생애최초 추첨제(통상 전용 60㎡ 이하)로 도전 가능해요! 일반 1순위와 중복 청약이 가능합니다.'
          : '생애최초 특공 우선·추첨제 모두 도전할 수 있어요. 1순위 일반공급과 함께 접수해 확률을 높이세요.';
      } else if (p.firstHome && !p.incomeTax5y) {
        spBadge = '소득세 5년 확인';
        spTone = 'amber';
        spDesc = '생애최초 대상이지만 소득세 5년 납부가 체크되지 않았어요. 실제 납부 이력이 5년 이상이라면 체크 시 특공 트랙이 즉시 열립니다.';
      } else if (p.maritalStatus === 'single') {
        spBadge = '혼인 시 확대';
        spTone = 'violet';
        spDesc = '미혼 상태에선 특공 폭이 좁지만, 추후 결혼 시 신혼부부·생애최초(85㎡ 이하)·신생아 트랙이 차례로 열려 가점 경쟁을 피하기 훨씬 유리해져요.';
      } else {
        spBadge = '조건 체크';
        spTone = 'blue';
        spDesc = '보유 특공(생애최초·신혼·다자녀·노부모 등)은 가점제와 별도 추첨으로 뽑으므로, 2P 하단 체크박스를 한 번 더 점검해 보세요.';
      }
      cards.push({
        icon: '✨',
        title: '특별공급 (가점 경쟁 회피)',
        badge: spBadge,
        badgeTone: spTone,
        desc: spDesc,
        btnText: '1P 특공 일정만 보기 →',
        btnAction: 'openSpecialInPage1()'
      });

      // 돌파구 3: 무순위(줍줍)·임의공급
      cards.push({
        icon: '⚡',
        title: '무순위(줍줍) · 임의공급 공략',
        badge: `현재 일정 ${unrankedCount}곳`,
        badgeTone: unrankedCount > 0 ? 'rose' : 'slate',
        desc: '청약통장과 가점 없이 추첨으로 당첨자를 뽑아요. 다만 공고별로 무주택·거주지역 제한이 다를 수 있고 잔금 일정이 빠르므로 자금 확인이 필수입니다.',
        btnText: '1P 무순위만 보기 →',
        btnAction: 'openUnrankedInPage1()'
      });

      // 돌파구 4: 공공임대 징검다리 (주거비 절감 + 가점·현금 적립)
      cards.push({
        icon: '🏠',
        title: '공공임대 징검다리 → 3~5년 후 분양',
        badge: `임대 일정 ${rentalCount}곳`,
        badgeTone: 'cyan',
        desc: '행복주택·국민임대 등에 거주하며 주거비를 아끼고, 무주택 기간(+2점/년)·통장 기간(+1점/년)과 입주 시드머니를 동시에 쌓는 안정적인 루트입니다.',
        btnText: '2P 공공임대 자격 확인 →',
        btnAction: "setProfileTab('rental')"
      });

      // 돌파구 5: 자금력 기반 틈새 단지
      cards.push({
        icon: '💰',
        title: '자금 여력 · 계약금 완화 단지 선별',
        badge: split5Count > 0 ? `5% 완화 등 ${split5Count}곳` : '자금 비교 추천',
        badgeTone: 'emerald',
        desc: '가점이 높지 않아도 계약금 5% 분납·중도금 무이자 등 내 현금으로 감당 가능한 단지를 고르면 경쟁률 부담과 자금 리스크를 함께 낮출 수 있어요.',
        btnText: '3P 자금 감당 단지 비교 →',
        btnAction: 'openPage3BestEligible()'
      });

      return cards;
    }

    function renderScoreBoosterSection(p, sc) {
      const container = document.getElementById('p2-score-booster-section');
      if (!container) return;

      const t0 = sc;
      const t1 = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: false, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 1));
      const t3 = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: false, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 3));
      const t5 = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: false, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 5));

      const simSc = calculateSubscriptionScores(buildSimulatedProfile(p, boosterSim, boosterSimYears));
      const simDiff = simSc.totalScore - sc.totalScore;
      const hasAnySim = boosterSimYears > 0 || Object.values(boosterSim).some(Boolean);

      const crossed = CUTOFF_BENCHMARKS.filter(b => b.score > sc.totalScore && b.score <= simSc.totalScore);
      const nextBm = CUTOFF_BENCHMARKS.find(b => b.score > simSc.totalScore);

      // 헤더 배지 톤 (현재 점수 구간 연동)
      const hdrBadge = !p.isHomeless
        ? { text: '유주택 · 전략 전환', cls: 'bg-amber-100 text-amber-800 border-amber-200' }
        : sc.totalScore < 40
          ? { text: '저가점 · 집중 돌파', cls: 'bg-indigo-100 text-indigo-700 border-indigo-200' }
          : sc.totalScore < 55
            ? { text: '중위권 · 점프 업', cls: 'bg-blue-100 text-blue-700 border-blue-200' }
            : { text: '고가점 · 완성 체크', cls: 'bg-emerald-100 text-emerald-700 border-emerald-200' };

      const levers = computeBoosterLevers(p, sc);
      const breakthroughs = computeBreakthroughCards(p, sc);

      const toneStyles = {
        emerald: { bg: 'bg-emerald-50 border-emerald-200 text-emerald-700', pill: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
        indigo:  { bg: 'bg-indigo-50 border-indigo-200 text-indigo-700', pill: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
        blue:    { bg: 'bg-blue-50 border-blue-200 text-blue-700', pill: 'bg-blue-100 text-blue-700 border-blue-200' },
        violet:  { bg: 'bg-violet-50 border-violet-200 text-violet-700', pill: 'bg-violet-100 text-violet-700 border-violet-200' },
        cyan:    { bg: 'bg-cyan-50 border-cyan-200 text-cyan-700', pill: 'bg-cyan-100 text-cyan-700 border-cyan-200' },
        amber:   { bg: 'bg-amber-50 border-amber-200 text-amber-800', pill: 'bg-amber-100 text-amber-800 border-amber-200' },
        rose:    { bg: 'bg-rose-50 border-rose-200 text-rose-700', pill: 'bg-rose-100 text-rose-700 border-rose-200' },
        slate:   { bg: 'bg-slate-100 border-slate-200 text-slate-600', pill: 'bg-slate-100 text-slate-600 border-slate-200' },
      };

      const timelineItems = [
        { y: 0, label: '현재', age: p.age, sc: t0 },
        { y: 1, label: '+1년 후', age: p.age + 1, sc: t1 },
        { y: 3, label: '+3년 후', age: p.age + 3, sc: t3 },
        { y: 5, label: '+5년 후', age: p.age + 5, sc: t5 },
      ];

      container.innerHTML = `
        <!-- 섹션 헤더 (클릭 접기/펼치기 지원) -->
        <div class="px-5 py-4 bg-slate-50/70 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
          <div class="space-y-1 min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${hdrBadge.cls}">${hdrBadge.text}</span>
              <h2 class="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">가점 높이는 방법 & 저가점 현실 돌파구</h2>
            </div>
            <p class="text-[11.5px] sm:text-xs text-slate-500">시간이 지나면 얼마나 오르는지, 조건이 바뀌면 몇 점이 되는지 미리 해보고 가점 경쟁을 피하는 우회 트랙을 확인해 보세요.</p>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <span class="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 tabular-nums">
              ${!p.isHomeless ? '처분 전 0점 고정' : `5년 후 예상 ${t5.totalScore}점 (+${Math.max(0, t5.totalScore - t0.totalScore)})`}
            </span>
            <button
              type="button"
              onclick="toggleScoreBooster()"
              class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-bold text-slate-700 transition whitespace-nowrap"
            >
              <span>${scoreBoosterOpen ? '접기' : '펼치기'}</span>
              <svg class="w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${scoreBoosterOpen ? 'rotate-180' : ''}" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
            </button>
          </div>
        </div>

        ${scoreBoosterOpen ? `
        <div class="p-4 sm:p-5 space-y-4">
          ${p.recentWin ? `
            <div class="rounded-2xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-900 flex items-start gap-2">
              <span class="shrink-0 mt-0.5">⚠</span>
              <span><strong>최근 5년 내 당첨 이력 체크됨:</strong> 재당첨 제한 기간이나 가점제 당첨 제한이 적용될 수 있으므로, 아래 돌파구 중 비규제·제한 없는 공고인지 모집공고 원문에서 먼저 확인해 주세요.</span>
            </div>
          ` : ''}

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <!-- 좌측 (6칸): 시간별 자동 상승 + 가상 조건 시뮬레이터 -->
            <div class="lg:col-span-6 rounded-2xl bg-slate-50 border border-slate-200/80 p-4 flex flex-col justify-between gap-4">
              <div class="space-y-4">
                <!-- ① 시간 경과 자동 상승 타임라인 -->
                <div class="space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-1.5">
                    <h3 class="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                      <span>📈</span> 시간별 자연 상승 예상 <span class="text-[10px] font-semibold text-slate-400">(눌러서 시뮬 반영)</span>
                    </h3>
                    ${p.maritalStatus === 'single' && p.age < 30 && p.isHomeless
                      ? '<span class="text-[10px] font-bold text-amber-700">만 30세부터 무주택 +2/년</span>'
                      : p.isHomeless
                        ? '<span class="text-[10px] font-bold text-emerald-700">통상 매년 +3점(무주택2+통장1)</span>'
                        : '<span class="text-[10px] font-bold text-amber-700">무주택 전환 필요</span>'
                    }
                  </div>
                  <div class="grid grid-cols-4 gap-2 tabular-nums">
                    ${timelineItems.map(item => {
                      const delta = item.sc.totalScore - t0.totalScore;
                      const isSel = boosterSimYears === item.y;
                      return `
                        <button
                          type="button"
                          onclick="setBoosterSimYears(${item.y})"
                          class="rounded-xl border px-2 py-2.5 text-center transition flex flex-col items-center justify-center gap-0.5 ${
                            isSel
                              ? 'booster-year-on bg-emerald-50 border-emerald-300'
                              : 'bg-white border-slate-200 hover:border-blue-300'
                          }"
                        >
                          <span class="text-[10px] font-extrabold text-slate-500">${item.label}</span>
                          <span class="text-base sm:text-lg font-black text-slate-900 leading-tight">${item.sc.totalScore}<em class="not-italic text-[10px] font-bold text-slate-400">점</em></span>
                          <span class="text-[10px] font-extrabold ${delta > 0 ? 'text-emerald-700' : 'text-slate-400'}">${item.y === 0 ? `만 ${item.age}세` : delta > 0 ? `+${delta}점` : '변동없음'}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>

                <!-- ② 조건 변경으로 가점 더 올리는 방법 (가상 토글) -->
                <div class="space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <h3 class="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                      <span>🧩</span> 내 조건에서 더 올릴 수 있는 방법
                    </h3>
                    <span class="text-[10px] text-slate-400">저장값 변경 없음 · 미리보기</span>
                  </div>
                  <div class="space-y-2">
                    ${levers.map(lv => {
                      const ts = toneStyles[lv.tone] || toneStyles.blue;
                      return `
                        <div class="rounded-xl bg-white border ${lv.active ? 'border-emerald-300 ring-1 ring-emerald-100/80' : 'border-slate-200'} px-3 py-2.5 flex items-start justify-between gap-2.5">
                          <div class="min-w-0 space-y-1">
                            <div class="flex flex-wrap items-center gap-1.5">
                              <span class="text-xs font-extrabold text-slate-900">${lv.title}</span>
                              <span class="text-[10px] font-black px-1.5 py-0.5 rounded-md border tabular-nums ${ts.pill}">${lv.badge}</span>
                            </div>
                            <p class="text-[11px] text-slate-500 leading-snug">${lv.desc}</p>
                          </div>
                          ${lv.type === 'sim'
                            ? `<button
                                type="button"
                                onclick="toggleBoosterSim('${lv.key}')"
                                class="shrink-0 mt-0.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-extrabold transition whitespace-nowrap ${
                                  lv.active
                                    ? 'booster-sim-on bg-emerald-600 text-white border-emerald-600'
                                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                                }"
                              >
                                ${lv.active ? '적용 중 ✓' : '가상 적용'}
                              </button>`
                            : `<button
                                type="button"
                                onclick="jumpToProfileField('${lv.targetId}')"
                                class="shrink-0 mt-0.5 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-extrabold transition whitespace-nowrap"
                              >
                                입력 이동 →
                              </button>`
                          }
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              </div>

              <!-- ③ 실시간 가상 합산 결과 바 -->
              <div class="rounded-2xl bg-slate-100 border border-slate-200 p-3.5 space-y-1.5 tabular-nums">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <span class="text-[11px] font-bold text-slate-500">가상 시뮬레이션</span>
                    <span class="text-sm sm:text-base font-black text-slate-900">
                      ${sc.totalScore}점 → <strong class="text-emerald-700">${simSc.totalScore}점</strong>
                      <em class="not-italic text-xs font-extrabold ${simDiff > 0 ? 'text-emerald-600' : 'text-slate-400'}">(${simDiff > 0 ? `+${simDiff}` : simDiff}점)</em>
                    </span>
                  </div>
                  ${hasAnySim
                    ? `<button type="button" onclick="resetBoosterSim()" class="text-[11px] font-bold text-slate-400 hover:text-slate-900 transition">선택 초기화</button>`
                    : '<span class="text-[10px] font-semibold text-slate-400">위 버튼으로 조합해 보세요</span>'
                  }
                </div>
                <div class="text-[11px] text-slate-500 flex flex-wrap items-center justify-between gap-1.5">
                  <span>무주택 ${simSc.homelessScore}/32 · 부양가족 ${simSc.depScore}/35 · 통장 ${simSc.subScore}/17${boosterSimYears > 0 ? ` (${boosterSimYears}년 경과 반영)` : ''}</span>
                  ${crossed.length > 0
                    ? `<span class="font-extrabold text-emerald-700">✓ '${crossed[crossed.length - 1].label}(${crossed[crossed.length - 1].score}점)' 참고선 돌파 예상</span>`
                    : nextBm
                      ? `<span class="font-semibold text-blue-700">다음 기준 '${nextBm.label}(${nextBm.score}점)'까지 ${nextBm.score - simSc.totalScore}점</span>`
                      : '<span class="font-extrabold text-emerald-700">최고 기준선 이상 예상</span>'
                  }
                </div>
              </div>
            </div>

            <!-- 우측 (6칸): 가점 경쟁 없이 뚫는 현실 돌파구 5트랙 -->
            <div class="lg:col-span-6 rounded-2xl bg-slate-50 border border-slate-200/80 p-4 flex flex-col gap-3">
              <div class="flex flex-wrap items-center justify-between gap-1.5">
                <h3 class="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                  <span>🎯</span> 가점 없이 뚫는 현실 돌파구 5가지
                </h3>
                <span class="text-[10px] font-semibold text-slate-400">현재 공고 · 내 조건 자동 반영</span>
              </div>

              <div class="space-y-2.5 flex-1">
                ${breakthroughs.map(bt => {
                  const ts = toneStyles[bt.badgeTone] || toneStyles.blue;
                  return `
                    <div class="rounded-xl bg-white border border-slate-200 hover:border-blue-300 px-3.5 py-2.5 transition flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                      <div class="min-w-0 space-y-1 flex-1">
                        <div class="flex flex-wrap items-center gap-1.5">
                          <span class="text-sm leading-none">${bt.icon}</span>
                          <span class="text-xs font-extrabold text-slate-900">${bt.title}</span>
                          <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded-md border ${ts.pill}">${bt.badge}</span>
                        </div>
                        <p class="text-[11px] text-slate-500 leading-snug">${bt.desc}</p>
                      </div>
                      <button
                        type="button"
                        onclick="${bt.btnAction}"
                        class="self-start sm:self-center shrink-0 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-[11px] font-extrabold text-slate-700 transition whitespace-nowrap"
                      >
                        ${bt.btnText}
                      </button>
                    </div>
                  `;
                }).join('')}
              </div>

              <p class="text-[10px] text-slate-400 leading-relaxed pt-1 border-t border-slate-200/70">
                ※ 추첨 비율·특공 자격·재당첨 제한 기준은 주택 유형 및 지역 규제에 따라 달라지므로 신청 전 공식 모집공고문을 최종 확인해 주세요.
              </p>
            </div>
          </div>
        </div>
        ` : ''}
      `;
    }
