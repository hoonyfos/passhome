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
      const num = Number(val) || 0;
      const abs = Math.abs(Math.round(num));
      const eok = Math.floor(abs / 10000);
      const man = abs % 10000;
      if (eok > 0 && man > 0) return `${eok}억 ${man.toLocaleString()}만원`;
      if (eok > 0) return `${eok}억원`;
      return `${man.toLocaleString()}만원`;
    }

    /**
     * [공고 × 내 자격 프로필 정밀 진단기 (O/△/X 판정 · 전형별 요약 · 쉬운 1줄 미충족 설명)]
     */
    function getDetailedAnnouncementDiagnosis(ann, p, sc) {
      const kwTexts = ann.keywords.map(k => k.text).join(' ');
      const isUnranked = ann.supplyCategory.includes('무순위');
      const isNonApt = Boolean(ann.isNonApt || ann.supplyCategory.includes('오피스텔') || ann.supplyCategory.includes('도시형') || ann.supplyCategory.includes('생활숙박'));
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
      const cashEntered = !(p.cash === '' || p.cash === null || p.cash === undefined);
      const cashNum = cashEntered ? (Number(p.cash) || 0) : 0;
      const cashDiffManwon = cashNum - minDownManwon;

      const annSido = getAnnouncementExactSido(ann);
      const userSido = normalizeUserRegion(p.region, true);
      const regionEntered = Boolean(userSido);
      const resYearsNum = (p.resYears === '' || p.resYears === null || p.resYears === undefined) ? 0 : (Number(p.resYears) || 0);
      const depositEntered = !(p.deposit === '' || p.deposit === null || p.deposit === undefined);
      const depositNum = depositEntered ? (Number(p.deposit) || 0) : 0;
      const reqDeposit = REGION_DEPOSIT_85[userSido || annSido] || 200;
      const depositOk = depositEntered && depositNum >= reqDeposit;

      const isHomelessTrue = p.isHomeless === true;
      const isHomeowner = p.isHomeless === false;
      const isHomelessUnset = !isHomelessTrue && !isHomeowner;

      const checks = [];
      let tracks = [];
      const realMinScore = (ann.competition && Number(ann.competition.minScore) > 0) ? Math.round(Number(ann.competition.minScore)) : null;
      const cutoffScore = realMinScore || (annSido === '서울' ? (isRegulated ? 70 : 62) : annSido === '경기' ? 48 : annSido === '인천' ? 35 : 40);
      let overall = {};

      if (isNonApt) {
        const kindTxt = ann.supplyCategory.split('·')[0].trim() || '오피스텔·도시형';
        const regionStatus = !regionEntered ? 'warn' : (userSido === annSido ? 'pass' : 'warn');
        const cashStatus = !cashEntered ? 'warn' : (cashDiffManwon >= 0 ? 'pass' : 'warn');

        checks.push({
          title: '신청 자격 (연령·주택)',
          status: 'pass',
          badgeText: '누구나',
          reqText: '만 19세 이상 (유주택자 가능)',
          myText: isHomeowner ? '유주택자 (지원 가능)' : isHomelessTrue ? '무주택자 (지원 가능)' : '성인 기준 가능',
          tip: `${kindTxt} 분양은 주택 소유 여부와 무관하게 만 19세 이상 누구나 신청할 수 있어요.`
        });
        checks.push({
          title: '청약통장 · 가점',
          status: 'pass',
          badgeText: '불필요',
          reqText: '통장·가점 무관 (100% 추첨)',
          myText: '통장 미사용 · 100% 추첨',
          tip: '청약통장을 쓰지 않고 가점도 반영되지 않으며, 당첨돼도 재당첨 제한에 걸리지 않아요.'
        });
        checks.push({
          title: '거주지 우선공급',
          status: regionStatus,
          badgeText: regionStatus === 'pass' ? '거주 우선' : '전국 추첨',
          reqText: `${annSido} 거주자 우선(일부) + 전국`,
          myText: regionEntered ? `${userSido} 거주 중` : '거주지 미선택',
          tip: regionStatus === 'pass'
            ? `${annSido} 거주자라 지역 우선공급 물량(통상 10~20%)이 있는 경우 유리하게 배정돼요.`
            : '타 지역 거주자도 전국 물량으로 신청 가능하지만, 지역 우선공급 비율을 원문에서 확인하세요.'
        });
        checks.push({
          title: '초기 계약금 여력',
          status: cashStatus,
          badgeText: !cashEntered ? '미입력' : (cashStatus === 'pass' ? '여유' : '부족'),
          reqText: minDownManwon > 0 ? `최소 약 ${formatManwonReadable(minDownManwon)}` : '청약신청금·계약금 원문 확인',
          myText: cashEntered ? `보유 ${formatManwonReadable(cashNum)}` : '현금 미입력',
          tip: !cashEntered
            ? '보유 현금을 입력하면 계약금 여력을 바로 계산해 드려요.'
            : minDownManwon === 0
              ? '분양가·청약신청금은 청약홈 원문 공고문에서 확인해 주세요.'
              : cashDiffManwon >= 0
                ? `계약금 납부 후 약 ${formatManwonReadable(cashDiffManwon)}의 여유가 있어요.`
                : `최소 계약금 대비 약 ${formatManwonReadable(Math.abs(cashDiffManwon))} 부족해요.`
        });

        tracks = [
          { label: `${kindTxt} 추첨`, status: 'pass', badgeText: '도전 가능', note: '100% 추첨제' },
          { label: '청약통장 사용', status: 'pass', badgeText: '통장 불필요', note: '가점·재당첨 미적용' },
          { label: '유주택자 자격', status: 'pass', badgeText: '유주택 가능', note: '주택수 제한 없음' },
          {
            label: '초기 자금 여건',
            status: cashStatus,
            badgeText: !cashEntered ? '현금 미입력' : (cashStatus === 'pass' ? '계약금 가능' : '현금 부족'),
            note: !cashEntered ? '보유 현금 입력 필요' : (minDownManwon === 0 ? '원문 분양가 확인' : (cashDiffManwon >= 0 ? '계약금 충족 예상' : `${formatManwonReadable(Math.abs(cashDiffManwon))} 부족`))
          }
        ];

        const passCount = checks.filter(c => c.status === 'pass').length;
        const warnCount = checks.filter(c => c.status === 'warn').length;
        const failCount = 0;

        overall = (cashEntered && minDownManwon > 0 && cashDiffManwon < 0)
          ? {
              code: 'WARN',
              shortLabel: '자격충족·자금주의',
              headline: `${kindTxt} 신청 자격은 충족하지만 초기 계약금이 부족할 수 있어요`,
              shortSummary: `통장·무주택 없이 신청 가능하지만 계약금이 약 ${formatManwonReadable(Math.abs(cashDiffManwon))} 부족해요`,
              subline: `만 19세 이상 누구나 추첨 신청 가능합니다. 다만 계약금(${formatManwonReadable(minDownManwon)})과 청약신청금을 먼저 확인하세요.`,
              passCount, warnCount, failCount, priority: 70
            }
          : {
              code: 'GO',
              shortLabel: '충족 예상 (O)',
              headline: `${kindTxt} 분양 — 통장·가점·주택수 제한 없이 추첨 도전 가능해요`,
              shortSummary: `통장·가점 없이 만 19세 이상 누구나(유주택 포함) 100% 추첨 도전 가능해요`,
              subline: '청약통장과 가점 없이 추첨으로 당첨자를 선정합니다. 청약신청금·전매 조건·중도금 대출은 청약홈 원문에서 꼭 확인하세요.',
              passCount, warnCount, failCount, priority: 84
            };

        return {
          overall, tracks, checks, cutoffScore: null, isUnranked: false, isNonApt: true,
          isRegulated: false, minDownManwon, cashDiffManwon, minAreaType, hasSmallArea, reqDeposit
        };
      }

      if (isUnranked) {
        const housingStatus = isHomelessTrue ? 'pass' : isHomelessUnset ? 'warn' : 'fail';
        const regionStatus = !isLocalRestrictedUnranked
          ? 'pass'
          : !regionEntered
            ? 'warn'
            : userSido === annSido
              ? 'warn'
              : 'fail';
        const winStatus = p.recentWin ? 'warn' : 'pass';
        const cashStatus = !cashEntered ? 'warn' : (cashDiffManwon >= 0 ? 'pass' : 'warn');

        checks.push({
          title: '무주택 여부',
          status: housingStatus,
          badgeText: housingStatus === 'pass' ? '충족' : housingStatus === 'warn' ? '미입력' : '신청 불가',
          reqText: '무주택세대구성원 필수',
          myText: isHomelessTrue ? '무주택' : isHomeowner ? '유주택자' : '미선택',
          tip: housingStatus === 'pass'
            ? '무순위 무주택 요건을 통과했어요.'
            : housingStatus === 'warn'
              ? '2P에서 주택 소유 여부를 먼저 선택해 주세요.'
              : '유주택자는 무주택 전용 무순위 공고에 신청할 수 없어요.'
        });
        checks.push({
          title: '청약통장 조건',
          status: 'pass',
          badgeText: '불필요',
          reqText: '통장 가입·예치금 무관',
          myText: depositEntered ? `예치금 ${depositNum.toLocaleString()}만원` : '통장 미사용',
          tip: '청약통장과 가점을 쓰지 않고 100% 추첨으로 당첨자를 뽑아요.'
        });
        checks.push({
          title: '거주지역 제한',
          status: regionStatus,
          badgeText: regionStatus === 'pass' ? '충족' : regionStatus === 'warn' ? '확인필요' : '권역 상이',
          reqText: isLocalRestrictedUnranked ? `${ann.district.split(' ').slice(0, 2).join(' ')} 거주자 한정` : '전국 거주자 가능',
          myText: regionEntered ? `${userSido} 거주 중` : '거주지 미선택',
          tip: regionStatus === 'warn'
            ? (!regionEntered
                ? '2P에서 거주 시/도를 선택하면 거주지 제한 여부를 바로 확인해 드려요.'
                : `${userSido} 거주 중으로 확인됐어요. 주민등록지가 ${ann.district.split(' ').slice(0, 2).join(' ')}인지 꼭 확인하세요!`)
            : regionStatus === 'fail'
              ? `이 무순위 공고는 ${annSido} 해당 지역 거주자만 신청할 수 있어 현재(${userSido})는 지원이 어려워요.`
              : '거주지역 제한 없이 전국에서 신청할 수 있어요.'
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
          badgeText: !cashEntered ? '미입력' : (cashStatus === 'pass' ? '여유' : '부족'),
          reqText: `약 ${formatManwonReadable(minDownManwon)} (즉시 입주)`,
          myText: cashEntered ? `보유 ${formatManwonReadable(cashNum)}` : '현금 미입력',
          tip: !cashEntered
            ? '보유 현금을 입력하면 계약금 감당 여부를 바로 계산해 드려요.'
            : cashDiffManwon >= 0
              ? `계약금 납부 후 약 ${formatManwonReadable(cashDiffManwon)}이 남아요. 단, 즉시 입주 잔금 일정도 챙기세요.`
              : `계약금만 약 ${formatManwonReadable(Math.abs(cashDiffManwon))} 부족해요. 단기 자금 계획을 먼저 점검하세요.`
        });

        tracks = [
          {
            label: '무순위 사후접수',
            status: housingStatus === 'fail' || regionStatus === 'fail' ? 'fail' : (housingStatus === 'warn' || regionStatus === 'warn' || winStatus === 'warn') ? 'warn' : 'pass',
            badgeText: housingStatus === 'fail' || regionStatus === 'fail' ? '신청 불가' : (housingStatus === 'warn' || regionStatus === 'warn') ? '확인 필요' : '도전 가능',
            note: housingStatus === 'fail' ? '무주택자만 신청 가능' : regionStatus === 'fail' ? `${annSido} 거주자 한정` : '100% 추첨제'
          },
          {
            label: '청약통장 사용',
            status: 'pass',
            badgeText: '통장 불필요',
            note: '가입기간·가점 미반영'
          },
          {
            label: '자격 검증',
            status: housingStatus === 'fail' ? 'fail' : (housingStatus === 'warn' || winStatus === 'warn') ? 'warn' : 'pass',
            badgeText: housingStatus === 'fail' ? '유주택 불가' : housingStatus === 'warn' ? '주택여부 미입력' : winStatus === 'warn' ? '원문 확인' : '무주택 통과',
            note: p.recentWin ? '재당첨 제한 확인' : '제한 이력 없음'
          },
          {
            label: '초기 자금 여건',
            status: cashStatus,
            badgeText: !cashEntered ? '현금 미입력' : (cashStatus === 'pass' ? '계약금 가능' : '현금 부족'),
            note: !cashEntered ? '보유 현금 입력 필요' : (cashDiffManwon >= 0 ? '즉시입주 잔금 체크' : `${formatManwonReadable(Math.abs(cashDiffManwon))} 부족`)
          }
        ];

        const passCount = checks.filter(c => c.status === 'pass').length;
        const warnCount = checks.filter(c => c.status === 'warn').length;
        const failCount = checks.filter(c => c.status === 'fail').length;

        const failPlain = [];
        if (isHomeowner) failPlain.push('유주택자는 무주택 전용 무순위 공고에 신청할 수 없어요');
        if (regionStatus === 'fail') failPlain.push(`이 공고는 ${annSido} 거주자 한정이라 현재(${userSido})는 지원이 불가해요`);

        const warnPlain = [];
        if (isHomelessUnset) warnPlain.push('2P에서 주택 소유 여부를 먼저 선택해 주세요');
        if (regionStatus === 'warn') warnPlain.push(regionEntered ? `주민등록지가 ${ann.district.split(' ').slice(0, 2).join(' ')}인지 원문으로 확인하세요` : '2P에서 거주 시/도를 선택해 주세요');
        if (winStatus === 'warn') warnPlain.push('최근 5년 내 당첨 이력의 재당첨 제한 여부를 확인하세요');
        if (cashEntered && cashDiffManwon < 0) warnPlain.push(`계약금이 약 ${formatManwonReadable(Math.abs(cashDiffManwon))} 부족해요`);
        else if (!cashEntered) warnPlain.push('보유 현금을 입력하면 계약금 여력을 확인할 수 있어요');

        if (failCount > 0) {
          overall = {
            code: 'STOP',
            shortLabel: isHomeowner ? '신청 불가 (✕)' : '미달 예상 (✕)',
            headline: isHomeowner ? '유주택자는 무주택 전용 무순위 청약이 불가합니다' : '거주지역 제한으로 신청이 어렵습니다',
            shortSummary: failPlain[0] + (failPlain.length > 1 ? ` (외 ${failPlain.length - 1}건)` : ''),
            subline: `${failPlain.join('. ')}. 예외 규정이 있는지 청약홈 모집공고 원문을 확인하세요.`,
            passCount, warnCount, failCount, priority: 20
          };
        } else if (warnCount > 0) {
          overall = {
            code: 'WARN',
            shortLabel: isHomelessUnset ? '입력 필요 (△)' : '조건 확인 (△)',
            headline: isHomelessUnset ? '필수 조건을 입력하면 정확한 판독이 열립니다' : '도전 검토권 — 아래 주의 항목만 원문으로 확인하세요',
            shortSummary: warnPlain[0] || '세부 거주지·자금 확인이 필요해요',
            subline: `${warnPlain.slice(0, 2).join(' · ')}. 접수 전 청약홈 원문에서 세부 조건을 꼭 확인하세요.`,
            passCount, warnCount, failCount, priority: isHomelessUnset ? 50 : 75
          };
        } else {
          overall = {
            code: 'GO',
            shortLabel: '충족 예상 (O)',
            headline: '모의 계산상 무순위 요건에 부합해요 (원문 최종 확인)',
            shortSummary: '무주택·자금 모두 충족 예상 · 통장 없이 추첨 도전 가능해요',
            subline: '입력 기준으로는 무순위 추첨 요건에 부합합니다. 접수 전 청약홈 모집공고 원문을 반드시 확인하세요.',
            passCount, warnCount, failCount, priority: 92
          };
        }

        return {
          overall, tracks, checks, cutoffScore: null, isUnranked: true,
          isRegulated, minDownManwon, cashDiffManwon, minAreaType, hasSmallArea, reqDeposit
        };
      }

      // [일반 민영주택 정밀 진단 — 전국 17개 시/도 및 광역 청약권역 기준]
      const isSameRegion = regionEntered && userSido === annSido;
      const sharedZone = getSubscriptionZoneForSido(annSido);
      const isSharedZone = regionEntered && isSameSubscriptionZone(userSido, annSido);
      const region1stOk = isSameRegion || isSharedZone;
      const minResYears = (annSido === '서울' && isRegulated) ? 2 : 1;
      const isLocalPriority = isSameRegion && resYearsNum >= minResYears;
      const headOk = isRegulated ? p.isHead : true;
      const minSubMonths = isRegulated ? 24 : ['서울', '경기', '인천'].includes(annSido) ? 12 : 6;
      const subEntered = !sc.validation.subMissing;
      const subPeriodOk = subEntered && sc.subMonthsEst >= minSubMonths;
      const housing1stStatus = isHomelessTrue ? 'pass' : isHomelessUnset ? 'warn' : (isRegulated ? 'fail' : 'warn');
      const winCheckStatus = !p.recentWin ? 'pass' : (isRegulated || isPriceCap) ? 'fail' : 'warn';

      const regionCheckStatus = !regionEntered ? 'warn' : region1stOk ? 'pass' : isWideNonCap ? 'warn' : 'fail';
      checks.push({
        title: '청약 권역 (거주지)',
        status: regionCheckStatus,
        badgeText: !regionEntered ? '미선택' : isLocalPriority ? '당해 우선' : region1stOk ? '기타 가능' : isWideNonCap ? '2순위 가능' : '권역 상이',
        reqText: isWideNonCap
          ? `${annSido} 1순위 · 전국 2순위`
          : sharedZone
            ? `${annSido} 우선 · ${sharedZone.label} 기타`
            : `${annSido} 거주자 권역`,
        myText: regionEntered ? `${userSido} (${resYearsNum}년 거주)` : '거주지 미선택',
        tip: !regionEntered
          ? '2P에서 현재 거주 시/도를 선택하면 당해·기타 1순위 여부를 바로 알려드려요.'
          : isLocalPriority
            ? `${annSido} ${minResYears}년 이상 계속 거주해 당해 우선공급 자격이 있어요!`
            : region1stOk
              ? isSameRegion
                ? `${minResYears}년 미만 거주라 1순위 기타지역으로 접수됩니다.`
                : `같은 광역 청약권역(${sharedZone ? sharedZone.label : annSido})이라 1순위 기타지역으로 지원할 수 있어요.`
              : isWideNonCap
                ? `1순위는 ${annSido} 거주자 우선이며, 2순위는 전국에서 도전할 수 있어요.`
                : `현재 거주지(${userSido})가 이 단지(${annSido}) 1순위 청약 권역 밖이라 지원이 어려워요.`
      });

      checks.push({
        title: '무주택 여부',
        status: housing1stStatus,
        badgeText: housing1stStatus === 'pass' ? '충족' : isHomelessUnset ? '미선택' : housing1stStatus === 'warn' ? '추첨만' : '신청 불가',
        reqText: isRegulated ? '무주택 필수 (가점·특공)' : '무주택 우선 (유주택은 추첨제)',
        myText: isHomelessTrue ? '무주택세대구성원' : isHomeowner ? '유주택자 (가점·임대 불가)' : '미선택',
        tip: isHomelessTrue
          ? '가점제·추첨제·특별공급 기본 자격을 모두 갖췄어요.'
          : isHomelessUnset
            ? '2P에서 무주택·유주택 여부를 선택해 주세요.'
            : isRegulated
              ? '투기과열지구에서는 유주택자의 가점제·특공·1순위 지원이 제한됩니다.'
              : '유주택자는 가점제·특별공급·공공임대는 불가하지만, 비규제 추첨제 물량은 도전할 수 있어요.'
      });

      checks.push({
        title: '세대주 요건',
        status: headOk ? 'pass' : 'fail',
        badgeText: headOk ? '충족' : '미충족',
        reqText: isRegulated ? '세대주 필수 (투기과열지구)' : '세대주·세대원 모두 가능',
        myText: p.isHead ? '세대주' : '세대원',
        tip: headOk
          ? (isRegulated ? '투기과열지구 세대주 요건을 충족했어요.' : '비규제 단지라 세대원도 1순위로 신청 가능해요.')
          : '투기과열지구 1순위는 세대주만 가능해 모집공고일 전 세대주 변경이 필요해요.'
      });

      const subCheckStatus = !subEntered ? 'warn' : subPeriodOk ? 'pass' : 'fail';
      checks.push({
        title: '통장 가입기간',
        status: subCheckStatus,
        badgeText: !subEntered ? '미선택' : subPeriodOk ? '충족' : '기간 부족',
        reqText: `${minSubMonths}개월 이상`,
        myText: !subEntered ? '미선택' : sc.subMonthsEst === 0 ? '청약통장 미가입' : `약 ${sc.subMonthsEst}개월 가입`,
        tip: !subEntered
          ? '2P에서 청약통장 가입기간을 선택해 주세요.'
          : subPeriodOk
            ? `1순위 최소 가입기간(${minSubMonths}개월)을 충족했어요.`
            : sc.subMonthsEst === 0
              ? '청약통장 미가입 상태라 일반 1순위 신청이 불가해요. 통장 개설 또는 무순위 공고를 검토하세요.'
              : `1순위 기준(${minSubMonths}개월)보다 약 ${minSubMonths - sc.subMonthsEst}개월 부족해 현재는 2순위만 가능해요.`
      });

      const depCheckStatus = !depositEntered ? 'warn' : depositOk ? 'pass' : 'fail';
      checks.push({
        title: '청약 예치금',
        status: depCheckStatus,
        badgeText: !depositEntered ? '미입력' : depositOk ? '충족' : '부족',
        reqText: `${reqDeposit.toLocaleString()}만원↑ (${userSido || annSido}·85㎡↓)`,
        myText: depositEntered ? `${depositNum.toLocaleString()}만원 보유` : '예치금 미입력',
        tip: !depositEntered
          ? `2P에 현재 예치금을 입력하면 기준(${reqDeposit.toLocaleString()}만원) 충족 여부를 확인해 드려요.`
          : depositOk
            ? `거주지(${userSido || annSido}) 전용 85㎡ 이하 기준 예치금을 충족했어요.`
            : `예치금이 기준보다 ${(reqDeposit - depositNum).toLocaleString()}만원 부족해요. 공고 전날까지 채우면 1순위가 돼요!`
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
            ? '분상제·투기과열 단지는 과거 당첨자의 재당첨 제한 기간(7~10년)이 끝났는지 꼭 확인해야 해요.'
            : '가점제는 제한될 수 있으나 추첨제·재당첨 제한 없는 비규제 단지인지 원문을 확인하세요.'
      });

      const scoreDiff = sc.totalScore - cutoffScore;
      const scoreStatus = !sc.isComplete
        ? 'warn'
        : isHomeowner
          ? (isRegulated ? 'fail' : 'warn')
          : !sc.gajeomEligible
            ? 'warn'
            : scoreDiff >= 0
              ? 'pass'
              : 'warn';
      checks.push({
        title: '가점 vs 참고 컷',
        status: scoreStatus,
        badgeText: !sc.isComplete ? '미입력' : isHomeowner ? '가점 제외' : !sc.gajeomEligible ? '가점제한' : scoreDiff >= 0 ? '유력' : '추첨병행',
        reqText: realMinScore ? `실제 최저 ${realMinScore}점${ann.competition.avgScore ? ` (평균 ${ann.competition.avgScore})` : ''}` : `참고 커트라인 약 ${cutoffScore}점`,
        myText: !sc.isComplete
          ? '필수 가점 미입력'
          : isHomeowner
            ? '유주택 (가점제 불가 · 추첨)'
            : `내 가점 ${sc.totalScore}점 (${scoreDiff >= 0 ? '+' : ''}${scoreDiff}점)`,
        tip: !sc.isComplete
          ? '2P에서 가점 필수 항목 3가지를 선택하면 참고 컷과 비교해 드려요.'
          : isHomeowner
            ? '유주택자는 84점 가점제 대상이 아니므로 비규제 추첨제 물량으로만 도전할 수 있어요.'
            : !sc.gajeomEligible
              ? '최근 당첨 이력으로 가점제가 제한될 수 있어 추첨제 물량 위주로 전략을 세워야 해요.'
              : scoreDiff >= 0
                ? `참고 커트라인을 ${scoreDiff}점 상회해 가점제 정면 승부가 유력해요!`
                : isRegulated
                  ? `참고 컷보다 ${Math.abs(scoreDiff)}점 낮아 가점제 당첨 경쟁이 빡빡해요. 특공/추첨을 함께 노리세요.`
                  : `가점 컷보다 ${Math.abs(scoreDiff)}점 낮지만, 비규제 추첨제(60%)·특공으로 기회가 열려 있어요!`
      });

      const cashStatus = !cashEntered ? 'warn' : (cashDiffManwon >= 0 ? 'pass' : 'warn');
      checks.push({
        title: '초기 계약금 자금',
        status: cashStatus,
        badgeText: !cashEntered ? '미입력' : (cashStatus === 'pass' ? '여유' : '부족'),
        reqText: `최소 약 ${formatManwonReadable(minDownManwon)} (${minAreaType.area})`,
        myText: cashEntered ? `보유 현금 ${formatManwonReadable(cashNum)}` : '현금 미입력',
        tip: !cashEntered
          ? '보유 현금을 입력하면 초기 계약금 감당 여부를 바로 알려드려요.'
          : cashDiffManwon >= 0
            ? `${minAreaType.area} 계약금 납부 후에도 약 ${formatManwonReadable(cashDiffManwon)}의 여유가 있어요.`
            : `최소 평형 계약금 대비 약 ${formatManwonReadable(Math.abs(cashDiffManwon))} 부족해요. 당첨 전 자금 계획을 점검하세요.`
      });

      const rank1BaseOk = region1stOk && headOk && subPeriodOk && depositOk && housing1stStatus !== 'fail' && winCheckStatus !== 'fail' && !isHomelessUnset;
      const rank1Track = {
        label: '일반 1순위',
        status: rank1BaseOk
          ? (isHomeowner ? 'warn' : (isLocalPriority || scoreDiff >= 0 || !isRegulated ? 'pass' : 'warn'))
          : (!sc.isComplete || !regionEntered || !depositEntered) ? 'warn' : 'fail',
        badgeText: !rank1BaseOk
          ? ((!sc.isComplete || !regionEntered || !depositEntered) ? '입력 필요' : '1순위 불가')
          : isHomeowner
            ? '추첨제만 가능'
            : isLocalPriority ? '당해 가능' : '기타 가능',
        note: !regionEntered
          ? '2P 거주지 미선택'
          : !region1stOk
            ? `${annSido} 권역 밖`
            : !headOk
              ? '세대주만 가능'
              : !subEntered
                ? '통장기간 미선택'
                : !subPeriodOk
                  ? (sc.subMonthsEst === 0 ? '통장 미가입' : `통장 ${minSubMonths}개월↑ 필요`)
                  : !depositEntered
                    ? '예치금 미입력'
                    : !depositOk
                      ? `예치금 ${(reqDeposit - depositNum).toLocaleString()}만 부족`
                      : housing1stStatus === 'fail'
                        ? '규제지역 유주택 불가'
                        : winCheckStatus === 'fail'
                          ? '재당첨 제한 확인'
                          : isHomeowner
                            ? '가점제 불가 · 추첨만'
                            : isRegulated
                              ? (scoreDiff >= 0 ? '가점 유력' : '가점 컷 하회')
                              : '가점40+추첨60'
      };

      const rank2Eligible = (region1stOk || isWideNonCap) && (subEntered ? sc.subMonthsEst > 0 : true) && (isRegulated ? isHomelessTrue && p.isHead : true);
      const rank2Track = {
        label: '일반 2순위',
        status: rank2Eligible ? 'pass' : 'fail',
        badgeText: rank2Eligible ? '도전 가능' : '불가',
        note: rank2Eligible
          ? (isWideNonCap && !isSameRegion ? '전국 2순위 추첨' : '1순위 미달 시 추첨')
          : sc.subMonthsEst === 0 && subEntered
            ? '청약통장 가입 필요'
            : !region1stOk && !isWideNonCap
              ? `${annSido} 권역 밖`
              : '규제지역 자격 제한'
      };

      const spIncomeHigh = Number(p.incomeBracket) >= 200;
      const firstHomeBaseOk = sc.specialTracks.firstHome && region1stOk && depositOk && winCheckStatus !== 'fail';
      const firstHomeSingleBlocked = p.maritalStatus === 'single' && !hasSmallArea;
      const firstHomeTrack = !sc.specialTracks.firstHome
        ? { label: '생애최초 특공', status: 'fail', badgeText: '불가', note: isHomeowner ? '유주택 신청 불가' : !p.firstHome ? '미해당 체크' : !p.incomeTax5y ? '소득세 5년↑ 필요' : '통장 6개월↑ 필요' }
        : firstHomeSingleBlocked
          ? { label: '생애최초 특공', status: 'fail', badgeText: '면적 불가', note: '1인가구는 60㎡↓만' }
          : !region1stOk || !depositOk || winCheckStatus === 'fail'
            ? { label: '생애최초 특공', status: 'fail', badgeText: '조건 미달', note: !region1stOk ? `${annSido} 권역 밖` : !depositOk ? '예치금 부족' : '재당첨 제한 확인' }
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
            note: isHomeowner ? '유주택 신청 불가' : (!sc.specialTracks.newborn && !sc.specialTracks.newlywed) ? '대상 미해당' : !region1stOk ? `${annSido} 권역 밖` : !depositOk ? '예치금 부족' : '당첨 제한 확인'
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
            note: isHomeowner ? '유주택 신청 불가' : (!region1stOk ? `${annSido} 권역 밖` : !depositOk ? '예치금 부족' : '자녀2↑/노부모 미해당')
          };

      tracks = [rank1Track, rank2Track, firstHomeTrack, newlyTrack, multiOldTrack];

      const passCount = checks.filter(c => c.status === 'pass').length;
      const warnCount = checks.filter(c => c.status === 'warn').length;
      const failCount = checks.filter(c => c.status === 'fail').length;
      const anySpecialOpen = [firstHomeTrack, newlyTrack, multiOldTrack].some(t => t.status === 'pass' || t.status === 'warn');

      // ★ 초보자도 1초 만에 이해하는 쉬운 1줄 미충족 사유 생성
      const failPlainReasons = [];
      if (isHomeowner && isRegulated) {
        failPlainReasons.push('유주택자는 투기과열지구 1순위·가점제·특공 신청이 불가해요');
      }
      if (regionEntered && !region1stOk && !isWideNonCap) {
        failPlainReasons.push(`거주지(${userSido})가 이 단지(${annSido}) 1순위 청약 권역 밖이라 지원이 어려워요`);
      }
      if (!headOk) {
        failPlainReasons.push('투기과열지구 1순위는 세대주만 신청할 수 있어요');
      }
      if (subEntered && !subPeriodOk) {
        failPlainReasons.push(sc.subMonthsEst === 0
          ? '청약통장 미가입 상태라 일반 1순위 신청이 불가해요'
          : `청약통장 가입기간이 기준(${minSubMonths}개월)보다 약 ${minSubMonths - sc.subMonthsEst}개월 부족해요`);
      }
      if (depositEntered && !depositOk) {
        failPlainReasons.push(`예치금이 기준(${reqDeposit.toLocaleString()}만원)보다 ${(reqDeposit - depositNum).toLocaleString()}만원 부족해요 (공고 전날까지 입금 필요)`);
      }
      if (winCheckStatus === 'fail') {
        failPlainReasons.push('최근 5년 내 당첨 이력이 있어 재당첨 제한(7~10년) 대상에 해당할 수 있어요');
      }

      const missingPromptReasons = [];
      if (!sc.isComplete) missingPromptReasons.push('2P 필수 가점 항목 3가지를 먼저 선택해 주세요');
      if (!regionEntered) missingPromptReasons.push('2P에서 현재 거주 시/도를 선택해 주세요');
      if (!depositEntered) missingPromptReasons.push('2P에 청약 예치금을 입력해 주세요');

      if (!sc.isComplete && failCount === 0) {
        overall = {
          code: 'WARN',
          shortLabel: '입력 필요 (△)',
          headline: '2P에서 필수 자격 항목을 선택하면 정확히 판독해 드려요',
          shortSummary: missingPromptReasons[0] || '2P에서 필수 조건을 먼저 입력해 주세요',
          subline: `${missingPromptReasons.slice(0, 2).join(' · ')}. 입력 즉시 O/△/X 판정과 추천 전략이 계산됩니다.`,
          passCount, warnCount, failCount,
          priority: 45
        };
      } else if (rank1BaseOk && isHomeowner && !isRegulated) {
        overall = {
          code: 'WARN',
          shortLabel: '추첨제만 (△)',
          headline: '유주택자는 가점제·특공 불가 — 비규제 1순위 추첨제로만 도전할 수 있어요',
          shortSummary: '유주택자는 가점제·특공·임대 불가 · 비규제 추첨제(60%)만 가능해요',
          subline: `통장·예치금·권역은 충족해 비규제 추첨제 도전이 가능합니다. ${cashEntered && cashDiffManwon < 0 ? `단, 계약금 현금이 약 ${formatManwonReadable(Math.abs(cashDiffManwon))} 부족해요.` : '공고 원문에서 1주택자 추첨 비율을 확인하세요.'}`,
          passCount, warnCount, failCount,
          priority: 64
        };
      } else if (rank1BaseOk && sc.gajeomEligible && scoreDiff >= 0 && (!cashEntered || cashDiffManwon >= 0)) {
        overall = {
          code: 'GO',
          shortLabel: '충족 예상 (O)',
          headline: isLocalPriority ? '모의 계산상 당해 1순위 유력권이에요 (참고)' : '모의 계산상 기타 1순위 유력권이에요 (참고)',
          shortSummary: `${isLocalPriority ? '당해' : '기타'} 1순위 유력 예상 (참고 컷보다 +${scoreDiff}점 높아요)`,
          subline: `입력 기준 필수 요건이 충족 예상되며 참고 컷(~${cutoffScore}점)보다 ${scoreDiff}점 높습니다. 공고 원문을 최종 확인하세요.`,
          passCount, warnCount, failCount,
          priority: isLocalPriority ? 100 : 90
        };
      } else if (rank1BaseOk && cashEntered && cashDiffManwon < 0) {
        overall = {
          code: 'WARN',
          shortLabel: '자격예상·자금주의',
          headline: '1순위 자격은 충족 예상되지만 계약금 현금이 부족할 수 있어요',
          shortSummary: `청약 자격은 충족하지만 초기 계약금이 약 ${formatManwonReadable(Math.abs(cashDiffManwon))} 부족해요`,
          subline: `1순위 기본 요건은 충족 예상입니다. 다만 최소 계약금(${formatManwonReadable(minDownManwon)}) 대비 보유 현금을 먼저 점검하세요.`,
          passCount, warnCount, failCount,
          priority: 72
        };
      } else if (rank1BaseOk && !isRegulated) {
        overall = {
          code: 'GO',
          shortLabel: '충족 예상 (O)',
          headline: anySpecialOpen ? '모의 계산상 특공 + 1순위 추첨 도전권이에요 (참고)' : '모의 계산상 비규제 1순위 추첨 도전권이에요 (참고)',
          shortSummary: anySpecialOpen ? '특별공급 + 비규제 1순위 추첨(60%) 중복 도전을 추천해요' : `비규제 ${isLocalPriority ? '당해' : '기타'} 1순위 추첨제(60%) 도전이 가능해요`,
          subline: `입력 기준 주요 요건을 충족합니다. 가점이 낮아도 비규제 추첨제(60%)${anySpecialOpen ? '와 특별공급' : ''} 검토가 가능합니다. 원문에서 최종 확인하세요.`,
          passCount, warnCount, failCount,
          priority: isLocalPriority ? 86 : 76
        };
      } else if (rank1BaseOk && isRegulated) {
        overall = {
          code: 'WARN',
          shortLabel: '조건 확인 (△)',
          headline: anySpecialOpen ? '1순위 가점은 빡빡 예상 — 특공 병행을 검토하세요' : '1순위 요건 충족 예상 — 단, 가점 경쟁이 높을 수 있어요',
          shortSummary: `1순위 요건은 충족하지만 참고 커트라인(~${cutoffScore}점)보다 ${Math.abs(scoreDiff)}점 낮아요`,
          subline: `투기과열지구 기본 요건은 충족 예상이나 참고 컷(~${cutoffScore}점)보다 ${Math.abs(scoreDiff)}점 낮습니다. 원문에서 추첨·특공 비율을 확인하세요.`,
          passCount, warnCount, failCount,
          priority: anySpecialOpen ? 78 : 55
        };
      } else if (anySpecialOpen) {
        const reason1 = failPlainReasons[0] || '일반 1순위 일부 요건이 미달해요';
        overall = {
          code: 'WARN',
          shortLabel: '특공 검토 (△)',
          headline: '일반 1순위는 미달 예상 — 특별공급 트랙을 검토해 보세요',
          shortSummary: `${reason1} — 대신 특별공급 도전을 검토해 보세요`,
          subline: `${failPlainReasons.slice(0, 2).join('. ')}. 일반 1순위는 어렵지만 열려 있는 특별공급 요건을 원문에서 확인해 보세요.`,
          passCount, warnCount, failCount,
          priority: 68
        };
      } else if (rank2Track.status === 'pass') {
        const reason1 = failPlainReasons[0] || missingPromptReasons[0] || '1순위 요건이 일부 부족해요';
        overall = {
          code: 'WARN',
          shortLabel: '2순위 검토 (△)',
          headline: '1순위는 미달 예상 — 2순위 추첨 접수를 검토해 볼 수 있어요',
          shortSummary: `${reason1} (1순위 미달 시 2순위 추첨 가능)`,
          subline: `${(failPlainReasons.length > 0 ? failPlainReasons : missingPromptReasons).slice(0, 2).join('. ')}. 1순위에서 마감되지 않으면 2순위 추첨 기회가 열립니다.`,
          passCount, warnCount, failCount,
          priority: 42
        };
      } else {
        const primaryFail = failPlainReasons[0] || missingPromptReasons[0] || '핵심 청약 요건(권역·통장·예치금)이 기준에 미달해요';
        const extraTxt = failPlainReasons.length > 1 ? ` (외 ${failPlainReasons.length - 1}건)` : '';
        overall = {
          code: 'STOP',
          shortLabel: (isHomeowner && isRegulated) ? '신청 불가 (✕)' : '미달 예상 (✕)',
          headline: (isHomeowner && isRegulated)
            ? '유주택자는 이 규제지역 1순위·가점제 청약이 불가합니다'
            : '모의 계산상 이 공고 기준에 미달해요 (아래 이유 확인)',
          shortSummary: `${primaryFail}${extraTxt}`,
          subline: `${(failPlainReasons.length > 0 ? failPlainReasons : missingPromptReasons).slice(0, 2).join('. ')}. 예외 규정은 청약홈 공식 모집공고 원문에서 확인하세요.`,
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
                ${(d.isUnranked || d.isNonApt)
                  ? `<span class="font-extrabold text-emerald-700">가점 무관 (100% 추첨)</span>`
                  : !sc.isComplete
                    ? `<span class="font-extrabold text-rose-600">필수 가점 미입력</span>`
                    : p.isHomeless === false
                      ? `<span class="font-extrabold text-amber-700">유주택 · 가점 제외 (추첨)</span>`
                      : `<span class="font-extrabold ${sc.totalScore >= d.cutoffScore ? 'text-emerald-700' : 'text-amber-700'}">
                          ${sc.totalScore - d.cutoffScore >= 0 ? '+' : ''}${sc.totalScore - d.cutoffScore}점
                        </span>`
                }
              </div>
              ${(d.isUnranked || d.isNonApt)
                ? `<div class="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-[11px] font-bold text-emerald-800">${d.isNonApt ? '오피스텔·도시형생활주택 분양은 청약통장·가점·주택수와 무관하게 100% 추첨으로 뽑아요!' : '무순위 공고는 청약 가점과 무관하게 100% 추첨으로 당첨자를 선정해요!'}</div>`
                : !sc.isComplete
                  ? `<div class="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-[11px] font-bold text-rose-700">아래 필수 가점 항목 3가지를 입력하면 참고 커트라인과 바로 비교해 드려요.</div>`
                  : p.isHomeless === false
                    ? `<div class="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-[11px] font-bold text-amber-800">유주택자는 가점제·특공·공공임대 신청이 불가하며, 비규제 민영 추첨제 물량만 도전할 수 있어요.</div>`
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
                  <strong class="w-20 text-right text-slate-900 shrink-0">${formatManwonReadable(Number(p.cash) || 0)}</strong>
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
              <button type="button" onclick="openIneligibilityCheckModal('${ann.id}')" class="px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-800 text-xs font-extrabold transition whitespace-nowrap">✅ 신청 전 부적격 5단계 체크</button>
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
     * [내 점수·조건 기반 맞춤 청약 전략 의견 생성기 (컴팩트 반칸용)]
     */
    function generateStrategyAdvice(p, sc) {
      if (!sc.isComplete) {
        return {
          tierTag: '필수 항목 미입력',
          headline: '가점 필수 항목 3가지를 선택하면 맞춤 청약을 추천해 드려요',
          focusTracks: [
            { label: '무주택·나이 입력', action: "jumpToProfileField('pf-isHomeless')", tone: 'rose' },
            { label: '혼인 상태 선택', action: "jumpToProfileField('pf-marital-group')", tone: 'rose' },
            { label: '통장 기간 선택', action: "jumpToProfileField('pf-subBracket')", tone: 'rose' },
          ]
        };
      }

      if (p.isHomeless === false) {
        return {
          tierTag: '유주택 · 가점제·임대 불가',
          headline: '가점제·특공·공공임대는 불가 — 비규제 추첨제 위주로 공략하세요',
          focusTracks: [
            { label: '🎲 비규제 추첨제 보기', action: 'openSaleAllInPage1()', tone: 'amber' },
            { label: '💰 자금별 단지 비교', action: 'openPage3BestEligible()', tone: 'blue' },
          ]
        };
      }

      const focusTracks = [];
      let headline = '';
      let tierTag = '';

      if (sc.totalScore >= 65) {
        tierTag = `고가점 ${sc.totalScore}점 · 정면승부`;
        headline = '서울·수도권 인기 분상제 1순위 가점제 정면 승부가 유력해요';
        focusTracks.push({ label: '🏆 1순위 분양 공고', action: 'openSaleAllInPage1()', tone: 'emerald' });
      } else if (sc.totalScore >= 48) {
        tierTag = `중고가점 ${sc.totalScore}점 · 전략권`;
        headline = '수도권 택지지구 1순위 + 보유 특별공급 병행이 가장 유리해요';
        focusTracks.push({ label: '🏆 1순위 분양 공고', action: 'openSaleAllInPage1()', tone: 'blue' });
      } else {
        tierTag = `저가점 ${sc.totalScore}점 · 추첨·특공`;
        headline = '가점 경쟁 대신 특별공급 · 비규제 추첨(60%) · 무순위를 노리세요';
        focusTracks.push({ label: '🎲 비규제 추첨 공고', action: 'openSaleAllInPage1()', tone: 'indigo' });
      }

      if (sc.specialTracks.newborn || sc.specialTracks.newlywed || sc.specialTracks.firstHome || sc.specialTracks.multichild) {
        focusTracks.push({ label: '✨ 특별공급 일정', action: 'openSpecialInPage1()', tone: 'violet' });
      }
      focusTracks.push({ label: '⚡ 무순위(줍줍)', action: 'openUnrankedInPage1()', tone: 'rose' });
      if (sc.totalScore < 48) {
        focusTracks.push({ label: '🏠 공공임대 확인', action: "setProfileTab('rental')", tone: 'cyan' });
      }

      return { tierTag, headline, focusTracks };
    }

    /**
     * [2P 3대 필수 가점 항목 빨간색 하이라이트 적용기]
     */
    function applyRequiredFieldHighlights(p, sc) {
      const v = sc.validation;
      const toggleCls = (id, cls, on) => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle(cls, Boolean(on));
      };
      const toggleShow = (id, show) => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('hidden', !show);
      };

      // 카드 1: 무주택 기간
      toggleCls('pf-card-homeless', 'pf-card-missing', v.card1Missing);
      toggleCls('pf-isHomeless', 'pf-field-missing', v.isHomelessMissing);
      toggleCls('pf-age', 'pf-field-missing', v.ageMissing);
      toggleCls('pf-homelessYears', 'pf-field-missing', v.homelessYearsMissing);
      toggleShow('pf-req-isHomeless', v.isHomelessMissing);
      toggleShow('pf-req-age', v.ageMissing);
      toggleShow('pf-req-homelessYears', v.homelessYearsMissing);
      toggleCls('score-badge-homeless', 'pf-badge-missing', v.card1Missing);

      // 카드 2: 부양가족 수 (혼인 상태)
      toggleCls('pf-card-dep', 'pf-card-missing', v.card2Missing);
      toggleCls('pf-marital-group', 'pf-marital-missing', v.maritalMissing);
      toggleShow('pf-req-marital', v.maritalMissing);
      toggleCls('score-badge-dep', 'pf-badge-missing', v.card2Missing);

      // 카드 3: 청약통장 가입기간
      toggleCls('pf-card-sub', 'pf-card-missing', v.card3Missing);
      toggleCls('pf-subBracket', 'pf-field-missing', v.subMissing);
      toggleShow('pf-req-subBracket', v.subMissing);
      toggleCls('score-badge-sub', 'pf-badge-missing', v.card3Missing);
    }

    /**
     * [2페이지 전체 대시보드 & 입력 힌트 렌더링]
     */
    function renderPage2() {
      const p = state.profile;
      const sc = calculateSubscriptionScores(p);
      const v = sc.validation;
      const isHomeowner = p.isHomeless === false;

      // 1) 1페이지에서 클릭해 넘어온 특정 공고 연동 판독 리포트 카드
      const focusAnn = state.focusAnnouncementId
        ? ANNOUNCEMENTS.find(a => a.id === state.focusAnnouncementId)
        : null;
      renderLinkedAnnouncementCard(focusAnn, p, sc);

      // 2) 좌측: SVG 반원 게이지 그래프 (미입력 / 유주택 불가 / 84점 만점 대비)
      const gaugeCard = document.getElementById('p2-gauge-card');
      const arcLen = 282.74; // Math.PI * 90
      const ratio = (sc.isComplete && !isHomeowner) ? Math.min(1, Math.max(0, sc.totalScore / 84)) : 0;
      const offset = arcLen * (1 - ratio);

      let strokeColor = '#6366F1';
      let tierLabel = '추첨·특공 집중';
      let tierBadgeCls = 'bg-indigo-100 text-indigo-700';
      let centerMain = String(sc.totalScore);
      let centerMainSize = '40px';
      let centerSub = `/ 84점 만점 (${Math.round(ratio * 100)}%)`;

      if (!sc.isComplete) {
        strokeColor = '#F43F5E';
        tierLabel = `필수 ${v.missingCards}개 미입력`;
        tierBadgeCls = 'bg-rose-100 text-rose-700 border border-rose-300';
        centerMain = '미입력';
        centerMainSize = '26px';
        centerSub = '아래 빨간색 필수 항목을 선택하세요';
      } else if (isHomeowner) {
        strokeColor = '#F59E0B';
        tierLabel = '유주택 · 추첨제 전용';
        tierBadgeCls = 'bg-amber-100 text-amber-800 border border-amber-300';
        centerMain = '가점 불가';
        centerMainSize = '24px';
        centerSub = '가점제 · 특공 · 공공임대 신청 불가';
      } else if (sc.totalScore >= 68) {
        strokeColor = '#059669';
        tierLabel = '최상위 고가점';
        tierBadgeCls = 'bg-emerald-100 text-emerald-700';
      } else if (sc.totalScore >= 55) {
        strokeColor = '#059669';
        tierLabel = '상위 경쟁권';
        tierBadgeCls = 'bg-emerald-100 text-emerald-700';
      } else if (sc.totalScore >= 40) {
        strokeColor = '#2563EB';
        tierLabel = '중위 전략권';
        tierBadgeCls = 'bg-blue-100 text-blue-700';
      }

      const miniBox1 = v.card1Missing
        ? `<strong class="text-xs font-black text-rose-600">미입력</strong>`
        : isHomeowner
          ? `<strong class="text-xs font-black text-amber-700">가점 제외</strong>`
          : `<strong class="text-sm font-black text-slate-900">${sc.homelessScore}<span class="text-[10px] text-slate-400 font-semibold">/32</span></strong>`;
      const miniBox2 = v.card2Missing
        ? `<strong class="text-xs font-black text-rose-600">미입력</strong>`
        : isHomeowner
          ? `<strong class="text-xs font-black text-amber-700">가점 제외</strong>`
          : `<strong class="text-sm font-black text-slate-900">${sc.depScore}<span class="text-[10px] text-slate-400 font-semibold">/35</span></strong>`;
      const miniBox3 = v.card3Missing
        ? `<strong class="text-xs font-black text-rose-600">미입력</strong>`
        : isHomeowner
          ? `<strong class="text-xs font-black text-emerald-700">추첨 참고</strong>`
          : `<strong class="text-sm font-black text-slate-900">${sc.subScore}<span class="text-[10px] text-slate-400 font-semibold">/17</span></strong>`;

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
            <path d="M 20 112 A 90 90 0 0 1 200 112" fill="none" stroke="#E2E8F0" stroke-width="18" stroke-linecap="round" />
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
            <text x="110" y="92" text-anchor="middle" class="fill-slate-900 font-black tabular-nums" style="font-size: ${centerMainSize};">${centerMain}</text>
            <text x="110" y="114" text-anchor="middle" class="fill-slate-400 font-bold tabular-nums" style="font-size: 11.5px;">${centerSub}</text>
            <text x="20" y="130" text-anchor="middle" class="fill-slate-400 font-bold" style="font-size: 10px;">0</text>
            <text x="200" y="130" text-anchor="middle" class="fill-slate-400 font-bold" style="font-size: 10px;">84</text>
          </svg>
        </div>

        ${!sc.isComplete ? `
          <button
            type="button"
            onclick="jumpToProfileField('${v.firstMissingId}')"
            class="mb-3 w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-300 text-rose-700 text-xs font-extrabold transition flex items-center justify-between gap-2"
          >
            <span>⚠ 필수 가점 항목 ${v.missingList.length}개 미선택 (${v.missingList.map(m => m.label).slice(0, 2).join('·')}${v.missingList.length > 2 ? ' 외' : ''})</span>
            <span class="shrink-0">입력하기 ↓</span>
          </button>
        ` : isHomeowner ? `
          <div class="mb-3 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-[11px] text-amber-800 leading-relaxed">
            <strong>안내:</strong> 유주택자는 <strong>가점제·특별공급·공공임대 신청이 불가</strong>합니다. 다만 <strong>비규제지역 민영 추첨제</strong>는 통장 조건 충족 시 신청할 수 있어요!
          </div>
        ` : ''}

        <div class="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-center tabular-nums">
          <div class="rounded-xl bg-blue-50/70 p-2.5 ${v.card1Missing ? 'border border-rose-300' : ''}">
            <span class="block text-[10px] font-bold ${v.card1Missing ? 'text-rose-600' : 'text-blue-600'}">무주택</span>
            ${miniBox1}
          </div>
          <div class="rounded-xl bg-indigo-50/70 p-2.5 ${v.card2Missing ? 'border border-rose-300' : ''}">
            <span class="block text-[10px] font-bold ${v.card2Missing ? 'text-rose-600' : 'text-indigo-600'}">부양가족</span>
            ${miniBox2}
          </div>
          <div class="rounded-xl bg-emerald-50/70 p-2.5 ${v.card3Missing ? 'border border-rose-300' : ''}">
            <span class="block text-[10px] font-bold ${v.card3Missing ? 'text-rose-600' : 'text-emerald-600'}">통장기간</span>
            ${miniBox3}
          </div>
        </div>
      `;

      // 3) 우측: 지역별 커트라인 대비 내 가점 수준 그래프 + 항목별 구성 바
      const benchmarkCard = document.getElementById('p2-benchmark-card');
      const myPinPct = (sc.isComplete && !isHomeowner) ? Math.min(100, Math.max(0, (sc.totalScore / 84) * 100)) : 0;
      const hBarPct = (!isHomeowner && !v.card1Missing) ? (sc.homelessScore / 84) * 100 : 0;
      const dBarPct = (!isHomeowner && !v.card2Missing) ? (sc.depScore / 84) * 100 : 0;
      const sBarPct = (!isHomeowner && !v.card3Missing) ? (sc.subScore / 84) * 100 : 0;

      const bmRightPill = !sc.isComplete
        ? `<span class="text-xs font-extrabold text-rose-700 bg-rose-50 border border-rose-300 px-2.5 py-1 rounded-full">필수 항목 입력 대기</span>`
        : isHomeowner
          ? `<span class="text-xs font-extrabold text-amber-800 bg-amber-50 border border-amber-300 px-2.5 py-1 rounded-full">가점제·임대 불가 (추첨 전용)</span>`
          : `<span class="text-xs font-extrabold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full tabular-nums">내 점수 ${sc.totalScore}점</span>`;

      benchmarkCard.innerHTML = `
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-[11px] font-extrabold text-slate-400">2025~2026 주요 단지 참고 기준선</span>
              <h2 class="text-lg font-extrabold text-slate-900 mt-0.5">주요 지역 커트라인 대비 내 위치</h2>
            </div>
            ${bmRightPill}
          </div>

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

              ${sc.isComplete && !isHomeowner ? `
                <div class="absolute -top-2 score-pin z-10" style="left: ${myPinPct.toFixed(1)}%; transform: translateX(-50%);">
                  <div class="w-8 h-8 rounded-full bg-slate-900 text-white border-2 border-white shadow-lg flex items-center justify-center text-[11px] font-black tabular-nums">
                    ${sc.totalScore}
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        </div>

        <div class="space-y-2.5 pt-4 border-t border-slate-100">
          ${!sc.isComplete ? `
            <div class="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 font-bold flex items-center justify-between gap-2">
              <span>아래 가점 항목 1·2·3의 빨간색 필수 항목을 선택하면 내 위치 핀이 표시됩니다.</span>
              <button type="button" onclick="jumpToProfileField('${v.firstMissingId}')" class="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-extrabold shrink-0">이동 ↓</button>
            </div>
          ` : isHomeowner ? `
            <div class="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 leading-relaxed">
              <strong>유주택자 청약 구조:</strong> 가점제(84점)·특별공급·공공임대는 신청 불가지만, <strong>비규제 민영 1순위 추첨제</strong>(전용 85㎡↓ 60% · 85㎡↑ 100%)는 가점 없이 추첨으로 도전할 수 있습니다.
            </div>
          ` : `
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
          `}
        </div>
      `;

      // 3-1) 통합 반칸 대시보드: 좌(가점 올리는 시뮬레이터) + 우(맞춤 공략 & 추천 실제 공고)
      renderScoreBoosterSection(p, sc);

      // 4) 개별 입력 카드 점수 배지 & 힌트 갱신 + 필수 미입력 빨간색 하이라이트
      const setHtml = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
      const setText = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

      setText('score-badge-homeless', v.card1Missing ? '필수 미입력' : isHomeowner ? '가점 불가' : `${sc.homelessScore} / 32점`);
      setHtml('pf-homeless-hint', v.card1Missing
        ? `<span class="text-rose-600 font-bold">⚠ 필수 항목:</span> ${sc.homelessReason}`
        : `<strong>판정 안내:</strong> ${sc.homelessReason}`);

      setText('score-badge-dep', v.card2Missing ? '필수 미입력' : isHomeowner ? '가점 제외' : `${sc.depScore} / 35점`);
      if (v.card2Missing) {
        setHtml('pf-dep-hint', `<span class="text-rose-600 font-bold">⚠ 필수 항목:</span> 혼인 상태(미혼·신혼·기혼)를 먼저 선택해 주세요.`);
      } else {
        let depHintParts = [`본인 제외 인정 부양가족 <strong>${sc.totalDependents}명</strong> (배우자 ${sc.spouseCount} + 직계존속 ${sc.recognizedParents} + 자녀 ${sc.childrenCount}) → <strong>${isHomeowner ? '유주택 가점 제외' : `${sc.depScore}점`}</strong>`];
        if (!p.isHead && p.parents > 0) {
          depHintParts.push(`<span class="text-rose-600 font-bold">⚠ 세대주가 아니므로 직계존속 ${p.parents}명은 가점에서 제외됩니다!</span>`);
        }
        if (p.maritalStatus === 'newlywed' || p.maritalStatus === 'married') {
          depHintParts.push(`<span class="text-emerald-600 font-bold">💡 부부 중복청약 허용:</span> 같은 단지에 본인·배우자 각자 청약 가능(당첨자 발표일이 같아도 선접수 유효) · 배우자 통장 기간 합산 최대 +3점`);
        }
        if (p.hasNewborn || (Number(p.children) || 0) >= 2) {
          depHintParts.push(`<span class="text-violet-600 font-bold">💡 출산·다자녀 특례:</span> ${p.hasNewborn ? '출산 2년 내(태아 포함) 신생아 우선공급·신생아 특례대출(9억↓) 대상' : '미성년 자녀 2명 이상부터 다자녀 특별공급 신청 가능'}`);
        }
        setHtml('pf-dep-hint', depHintParts.join('<br/>'));
      }

      setText('score-badge-sub', v.card3Missing ? '필수 미입력' : `${sc.subScore} / 17점`);
      const userRegionLabel = normalizeUserRegion(p.region, true);
      const reqDep = REGION_DEPOSIT_85[userRegionLabel || '서울'] || 200;
      const depositEntered = !(p.deposit === '' || p.deposit === null || p.deposit === undefined);
      const depositNum = depositEntered ? (Number(p.deposit) || 0) : 0;
      const depOk = depositEntered && depositNum >= reqDep;
      if (v.card3Missing) {
        setHtml('pf-sub-hint', `<span class="text-rose-600 font-bold">⚠ 필수 항목:</span> 본인 청약통장 가입기간(미가입 시 '청약통장 미가입 (0점)')을 선택해 주세요.`);
      } else {
        setHtml('pf-sub-hint', `
          본인 <strong>${sc.mySubScore}점</strong>${sc.spouseBonus > 0 ? ` + 배우자 합산 <strong>+${sc.spouseBonus}점</strong>` : ''}${sc.mySubScore + sc.spouseBonus > 17 ? ' (만점 17점 상한 적용)' : ''} ·
          ${userRegionLabel ? `내 거주지(<strong>${userRegionLabel}</strong>)` : '참고(서울)'} 전용 85㎡↓ 최소 예치금 <strong>${reqDep.toLocaleString()}만원</strong>
          (${!depositEntered ? '<span class="text-amber-600 font-bold">예치금 미입력</span>' : depOk ? '<span class="text-emerald-600 font-bold">충족</span>' : `<span class="text-rose-600 font-bold">${(reqDep - depositNum).toLocaleString()}만원 부족</span>`})
          <br/><span class="text-slate-400">※ 미성년자 시절 가입기간은 최대 5년까지만 인정됩니다.</span>
        `);
      }

      const resYearsLabel = (p.resYears === '' || p.resYears === null || p.resYears === undefined) ? '기간 미선택' : `${p.resYears}년`;
      setText('score-badge-region', userRegionLabel ? `${userRegionLabel} · ${resYearsLabel}${p.isHead ? ' · 세대주' : ' · 세대원'}` : '거주지 미선택');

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
      setHtml('pf-special-badges', isHomeowner
        ? `<span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200">유주택자 특별공급 신청 불가</span>`
        : activeSps.length === 0
          ? `<span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-500">해당 특공 없음 (일반공급 중심)</span>`
          : activeSps.map(s => `<span class="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-violet-100 text-violet-700 border border-violet-200">✓ ${s.label}</span>`).join('')
      );

      // 빨간색 필수 항목 하이라이트 반영
      applyRequiredFieldHighlights(p, sc);

      // 5) 소득 계산기 렌더링
      renderIncomeCalculator(p);
    }

    /**
     * =====================================================================
     * [2P 통합 반칸 섹션: 좌(가점 올리는 시뮬레이터) + 우(맞춤 공략 & 추천 청약)]
     * ※ 기존 중복되던 '현실 돌파구 5가지(텍스트)'와 하단 대형 전략 박스를 통합·경량화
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
      if (typeof el.focus === 'function') el.focus({ preventScroll: true });
      el.classList.add('ring-2', 'ring-blue-300');
      setTimeout(() => el.classList.remove('ring-2', 'ring-blue-300'), 1800);
    }

    function openSaleAllInPage1() {
      state.supplyTypeFilter = 'sale';
      state.selectedPhases.clear();
      state.eligibleFilterMode = 'off';
      goToPage('calendar');
      renderAll();
      showToast('1P에서 분양·무순위 공고를 표시했어요. 추첨제 비중을 함께 확인해 보세요!', 'blue');
    }

    function openSpecialInPage1() {
      state.supplyTypeFilter = 'sale';
      state.selectedPhases = new Set(['special']);
      state.eligibleFilterMode = 'off';
      goToPage('calendar');
      renderAll();
      showToast('1P에서 특별공급 일정만 모아 보여드려요!', 'blue');
    }

    function openUnrankedInPage1() {
      state.supplyTypeFilter = 'sale';
      state.selectedPhases = new Set(['unranked']);
      state.eligibleFilterMode = 'off';
      goToPage('calendar');
      renderAll();
      showToast('1P에서 무순위·임의공급 일정만 모아 보여드려요!', 'blue');
    }

    function buildSimulatedProfile(baseProfile, simFlags, elapsedYears) {
      const sp = { ...baseProfile };
      if (simFlags.disposeHome && sp.isHomeless === false) {
        sp.isHomeless = true;
        if (sp.age === '' || sp.age === null || sp.age === undefined) sp.age = 30;
        sp.homelessYears = 0;
      }
      if (simFlags.marry && sp.maritalStatus === 'single') {
        sp.maritalStatus = 'newlywed';
        if (sp.homelessYears === '' || sp.homelessYears === null || sp.homelessYears === undefined) {
          sp.homelessYears = 0;
        }
      }
      if (simFlags.spouseSub3 && (sp.maritalStatus === 'newlywed' || sp.maritalStatus === 'married')) {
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
        if (sp.isHomeless === true) {
          if (sp.maritalStatus === 'single' && curAge < 30) {
            sp.homelessYears = nextAge >= 30 ? Math.min(15, nextAge - 30) : 0;
          } else {
            sp.homelessYears = Math.min(15, (Number(sp.homelessYears) || 0) + y);
          }
        }
        sp.age = nextAge;

        if (sp.subBracket !== '' && sp.subBracket !== null && sp.subBracket !== undefined) {
          const sb = Number(sp.subBracket);
          if (sb < 0) {
            sp.subBracket = Math.min(15, Math.max(0, y - 1));
          } else if (sb === 0) {
            sp.subBracket = Math.min(15, Math.floor(0.25 + y));
          } else if (sb === 0.5) {
            sp.subBracket = Math.min(15, Math.floor(0.75 + y));
          } else {
            sp.subBracket = Math.min(15, Math.floor(sb) + y);
          }
        }
      }

      return sp;
    }

    function computeBoosterLevers(p, sc) {
      const levers = [];

      if (p.isHomeless === false) {
        const disposedSc = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: true, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 0));
        levers.push({
          key: 'disposeHome',
          type: 'sim',
          title: '무주택 전환 (기존 주택 처분 시)',
          badge: disposedSc.isComplete ? `${disposedSc.totalScore}점 복원` : '가점제 해제',
          tone: 'amber',
          desc: '처분 완료 시 가점제·특공·임대 자격이 다시 열리며, 무주택 기간은 처분 시점부터 새로 기산됩니다.',
          active: boosterSim.disposeHome
        });
      }

      if (p.maritalStatus === 'single') {
        const onlyMarry = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: true, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 0));
        const baseNow = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 0));
        const gain = Math.max(0, onlyMarry.totalScore - baseNow.totalScore);
        levers.push({
          key: 'marry',
          type: 'sim',
          title: '혼인신고 (배우자 가점 · 무주택 기산)',
          badge: gain > 0 ? `+${gain}점` : (p.isHomeless === true ? '만점 상한' : '무주택 시 반영'),
          tone: 'indigo',
          desc: (Number(p.age) || 30) < 30
            ? '배우자(+5점) + 만 30세 전이라도 무주택 기간 즉시 시작(+2점) 및 신혼 특공이 열려요.'
            : '배우자 1명 인정(+5점)과 신혼부부 특공·배우자 통장 합산 자격이 열려요.',
          active: boosterSim.marry
        });

        const withSpouseSub = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: true, spouseSub3: true, becomeHead: false, addChild: false, addParent: false }, 0));
        const subGain = Math.max(0, withSpouseSub.totalScore - onlyMarry.totalScore);
        if (subGain > 0 || sc.mySubScore < 17) {
          levers.push({
            key: 'spouseSub3',
            type: 'sim',
            title: '배우자 청약통장 합산 (2년↑)',
            badge: subGain > 0 ? `추가 +${subGain}점` : '통장 만점',
            tone: 'emerald',
            desc: '결혼 시 배우자 통장 기간(최대 +3점, 총 17점 상한)을 합산할 수 있어요.',
            active: boosterSim.spouseSub3
          });
        }
      } else if ((p.maritalStatus === 'newlywed' || p.maritalStatus === 'married') && sc.spouseBonus < 3 && sc.subScore < 17) {
        const baseNow = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 0));
        const withSpouseSub = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: false, spouseSub3: true, becomeHead: false, addChild: false, addParent: false }, 0));
        const gain = Math.max(0, withSpouseSub.totalScore - baseNow.totalScore);
        if (gain > 0) {
          levers.push({
            key: 'spouseSub3',
            type: 'sim',
            title: '배우자 청약통장 합산 반영',
            badge: `+${gain}점`,
            tone: 'emerald',
            desc: '배우자 통장 가입기간이 2년 이상이면 최대 +3점(총 17점 상한)을 더할 수 있어요.',
            active: boosterSim.spouseSub3
          });
        }
      }

      if (!p.isHead) {
        const baseNow = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 0));
        const asHead = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: boosterSim.disposeHome, marry: false, spouseSub3: false, becomeHead: true, addChild: false, addParent: false }, 0));
        const gain = Math.max(0, asHead.totalScore - baseNow.totalScore);
        levers.push({
          key: 'becomeHead',
          type: 'sim',
          title: '세대주로 변경',
          badge: gain > 0 ? `+${gain}점 즉시` : '1순위 요건',
          tone: 'blue',
          desc: gain > 0
            ? `세대주 전환 시 입력한 직계존속(${p.parents}명)이 부양가족으로 인정돼요.`
            : '투기과열지구 1순위·직계존속 부양 인정·노부모 특공의 기본 조건이에요.',
          active: boosterSim.becomeHead
        });
      }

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
            desc: '출생 후 부양가족(+5점)에 반영되며, 신생아·다자녀 특공 자격도 열려요.',
            active: boosterSim.addChild
          });
        }
      }

      const userRegion = normalizeUserRegion(p.region, true);
      const reqDep = REGION_DEPOSIT_85[userRegion || '서울'] || 200;
      const depNum = (p.deposit === '' || p.deposit === null || p.deposit === undefined) ? 0 : (Number(p.deposit) || 0);
      if (depNum < reqDep) {
        levers.push({
          key: 'deposit',
          type: 'jump',
          targetId: 'pf-deposit',
          title: `청약예치금 채우기 (${userRegion || '거주지'} 85㎡↓)`,
          badge: `${(reqDep - depNum).toLocaleString()}만 필요`,
          tone: 'rose',
          desc: `공고 전날까지 최소 ${reqDep.toLocaleString()}만원을 예치해야 1순위·추첨제 지원이 가능해요.`,
          active: false
        });
      }

      return levers.slice(0, 4);
    }

    function pickBestTrackBadge(ann, diag, p) {
      if (diag.isNonApt) return { text: '오피스텔·도시형 추첨', cls: 'bg-violet-50 text-violet-700 border-violet-200' };
      if (diag.isUnranked) return { text: '무순위 추첨', cls: 'bg-rose-50 text-rose-700 border-rose-200' };
      if (ann.supplyCategory && ann.supplyCategory.includes('공공분양')) return { text: '공공분양', cls: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
      if (p.isHomeless === false) return { text: '비규제 추첨제', cls: 'bg-amber-50 text-amber-800 border-amber-200' };
      const spOpen = diag.tracks.slice(2).find(t => t.status === 'pass' || t.status === 'warn');
      if (spOpen) return { text: `${spOpen.label.replace(' 특공', '')} 특공`, cls: 'bg-violet-50 text-violet-700 border-violet-200' };
      const r1 = diag.tracks[0];
      if (r1 && r1.status === 'pass') return { text: diag.isRegulated ? '1순위 가점' : '1순위 추첨(60%)', cls: 'bg-blue-50 text-blue-700 border-blue-200' };
      return { text: '2순위 추첨', cls: 'bg-teal-50 text-teal-700 border-teal-200' };
    }

    function renderScoreBoosterSection(p, sc) {
      const container = document.getElementById('p2-score-booster-section');
      if (!container) return;

      const v = sc.validation;
      const isHomeowner = p.isHomeless === false;
      const adv = generateStrategyAdvice(p, sc);

      const t0 = sc;
      const t1 = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: false, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 1));
      const t3 = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: false, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 3));
      const t5 = calculateSubscriptionScores(buildSimulatedProfile(p, { disposeHome: false, marry: false, spouseSub3: false, becomeHead: false, addChild: false, addParent: false }, 5));

      const simSc = calculateSubscriptionScores(buildSimulatedProfile(p, boosterSim, boosterSimYears));
      const simDiff = simSc.totalScore - sc.totalScore;
      const hasAnySim = boosterSimYears > 0 || Object.values(boosterSim).some(Boolean);

      const crossed = CUTOFF_BENCHMARKS.filter(b => b.score > sc.totalScore && b.score <= simSc.totalScore);
      const nextBm = CUTOFF_BENCHMARKS.find(b => b.score > simSc.totalScore);

      const hdrBadge = !sc.isComplete
        ? { text: '필수 입력 대기', cls: 'bg-rose-100 text-rose-700 border-rose-200' }
        : isHomeowner
          ? { text: '유주택 · 추첨제 공략', cls: 'bg-amber-100 text-amber-800 border-amber-200' }
          : sc.totalScore < 40
            ? { text: '저가점 · 추첨·특공', cls: 'bg-indigo-100 text-indigo-700 border-indigo-200' }
            : sc.totalScore < 55
              ? { text: '중위권 · 전략 공략', cls: 'bg-blue-100 text-blue-700 border-blue-200' }
              : { text: '고가점 · 1순위 유력', cls: 'bg-emerald-100 text-emerald-700 border-emerald-200' };

      const levers = sc.isComplete ? computeBoosterLevers(p, sc) : [];
      const toneStyles = {
        emerald: { pill: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
        indigo:  { pill: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
        blue:    { pill: 'bg-blue-100 text-blue-700 border-blue-200' },
        violet:  { pill: 'bg-violet-100 text-violet-700 border-violet-200' },
        cyan:    { pill: 'bg-cyan-100 text-cyan-700 border-cyan-200' },
        amber:   { pill: 'bg-amber-100 text-amber-800 border-amber-200' },
        rose:    { pill: 'bg-rose-100 text-rose-700 border-rose-200' },
        slate:   { pill: 'bg-slate-100 text-slate-600 border-slate-200' },
      };

      const baseAge = Number(p.age) || 30;
      const timelineItems = [
        { y: 0, label: '현재', age: baseAge, sc: t0 },
        { y: 1, label: '+1년 후', age: baseAge + 1, sc: t1 },
        { y: 3, label: '+3년 후', age: baseAge + 3, sc: t3 },
        { y: 5, label: '+5년 후', age: baseAge + 5, sc: t5 },
      ];

      // 우측 반칸: 지금 일정 중 내 조건에 맞는 실제 청약 3곳 추출
      const rankedComplexes = sc.isComplete
        ? ANNOUNCEMENTS.map(ann => {
            const diag = getDetailedAnnouncementDiagnosis(ann, p, sc);
            return { ann, diag, trackBadge: pickBestTrackBadge(ann, diag, p) };
          }).sort((a, b) => b.diag.overall.priority - a.diag.overall.priority).slice(0, 3)
        : [];

      container.innerHTML = `
        <!-- 섹션 헤더 -->
        <div class="px-5 py-3.5 bg-slate-50/70 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-2 min-w-0">
            <span class="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${hdrBadge.cls}">${hdrBadge.text}</span>
            <h2 class="text-base font-extrabold text-slate-900 tracking-tight">가점 시뮬레이터 & 내 조건 맞춤 추천 청약</h2>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <span class="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 tabular-nums">
              ${!sc.isComplete ? '필수 항목 미입력' : isHomeowner ? '가점제·임대 불가' : `5년 후 예상 ${t5.totalScore}점 (+${Math.max(0, t5.totalScore - t0.totalScore)})`}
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
              <span><strong>최근 5년 내 당첨 이력 체크됨:</strong> 재당첨·가점제 제한이 걸릴 수 있으니, 추천 공고라도 모집공고 원문에서 제한 적용 여부를 꼭 확인해 주세요.</span>
            </div>
          ` : ''}

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <!-- 좌측 반칸 (6칸): 시간별 자연 상승 + 가상 조건 시뮬레이터 -->
            <div class="lg:col-span-6 rounded-2xl bg-slate-50 border border-slate-200/80 p-4 flex flex-col justify-between gap-3.5">
              ${!sc.isComplete ? `
                <div class="flex-1 flex flex-col items-center justify-center text-center p-4 space-y-3">
                  <div class="w-11 h-11 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center text-xl font-black">!</div>
                  <div class="space-y-1">
                    <h3 class="text-sm font-extrabold text-slate-900">가점 필수 항목 3가지를 먼저 선택해 주세요</h3>
                    <p class="text-xs text-slate-500">무주택 여부 · 혼인 상태 · 통장 가입기간을 선택하면 1·3·5년 뒤 예상 가점과 상승 시뮬레이터가 열립니다.</p>
                  </div>
                  <button type="button" onclick="jumpToProfileField('${v.firstMissingId}')" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold transition">
                    미입력 항목 입력하기 ↓
                  </button>
                </div>
              ` : `
                <div class="space-y-3.5">
                  <!-- ① 시간 경과 자동 상승 타임라인 -->
                  <div class="space-y-2">
                    <div class="flex flex-wrap items-center justify-between gap-1.5">
                      <h3 class="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                        <span>📈</span> 시간별 자연 상승 예상
                      </h3>
                      ${isHomeowner
                        ? '<span class="text-[10px] font-bold text-amber-700">유주택은 처분 전 가점 미적용</span>'
                        : p.maritalStatus === 'single' && baseAge < 30
                          ? '<span class="text-[10px] font-bold text-amber-700">만 30세부터 무주택 +2/년</span>'
                          : '<span class="text-[10px] font-bold text-emerald-700">매년 +3점 (무주택2+통장1)</span>'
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
                            class="rounded-xl border px-2 py-2 text-center transition flex flex-col items-center justify-center gap-0.5 ${
                              isSel ? 'booster-year-on bg-emerald-50 border-emerald-300' : 'bg-white border-slate-200 hover:border-blue-300'
                            }"
                          >
                            <span class="text-[10px] font-extrabold text-slate-500">${item.label}</span>
                            <span class="text-sm sm:text-base font-black text-slate-900 leading-tight">${isHomeowner ? '제외' : `${item.sc.totalScore}점`}</span>
                            <span class="text-[10px] font-extrabold ${delta > 0 ? 'text-emerald-700' : 'text-slate-400'}">${item.y === 0 ? (p.age ? `만 ${item.age}세` : '현재') : delta > 0 ? `+${delta}점` : '변동없음'}</span>
                          </button>
                        `;
                      }).join('')}
                    </div>
                  </div>

                  <!-- ② 가상 조건 변경 레버 -->
                  <div class="space-y-2">
                    <div class="flex items-center justify-between gap-2">
                      <h3 class="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                        <span>🧩</span> 조건 변경 미리보기
                      </h3>
                      <span class="text-[10px] text-slate-400">저장값 변경 없음</span>
                    </div>
                    <div class="space-y-1.5">
                      ${levers.map(lv => {
                        const ts = toneStyles[lv.tone] || toneStyles.blue;
                        return `
                          <div class="rounded-xl bg-white border ${lv.active ? 'border-emerald-300 ring-1 ring-emerald-100/80' : 'border-slate-200'} px-3 py-2 flex items-center justify-between gap-2">
                            <div class="min-w-0 space-y-0.5">
                              <div class="flex flex-wrap items-center gap-1.5">
                                <span class="text-xs font-extrabold text-slate-900">${lv.title}</span>
                                <span class="text-[10px] font-black px-1.5 py-0.5 rounded-md border tabular-nums ${ts.pill}">${lv.badge}</span>
                              </div>
                              <p class="text-[10.5px] text-slate-500 leading-snug">${lv.desc}</p>
                            </div>
                            ${lv.type === 'sim'
                              ? `<button
                                  type="button"
                                  onclick="toggleBoosterSim('${lv.key}')"
                                  class="shrink-0 px-2.5 py-1.5 rounded-lg border text-[11px] font-extrabold transition whitespace-nowrap ${
                                    lv.active
                                      ? 'booster-sim-on bg-emerald-600 text-white border-emerald-600'
                                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                                  }"
                                >
                                  ${lv.active ? '적용 ✓' : '미리보기'}
                                </button>`
                              : `<button
                                  type="button"
                                  onclick="jumpToProfileField('${lv.targetId}')"
                                  class="shrink-0 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-extrabold transition whitespace-nowrap"
                                >
                                  이동 →
                                </button>`
                            }
                          </div>
                        `;
                      }).join('')}
                    </div>
                  </div>
                </div>

                <!-- ③ 실시간 가상 합산 바 -->
                <div class="rounded-xl bg-slate-100 border border-slate-200 p-3 space-y-1 tabular-nums">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-xs font-black text-slate-900">
                      시뮬 결과: ${isHomeowner && !boosterSim.disposeHome ? '가점 불가' : `${sc.totalScore}점`} → <strong class="text-emerald-700">${isHomeowner && !boosterSim.disposeHome ? '가점 불가' : `${simSc.totalScore}점`}</strong>
                      ${simDiff > 0 ? `<em class="not-italic text-[11px] font-extrabold text-emerald-600">(+${simDiff}점)</em>` : ''}
                    </span>
                    ${hasAnySim
                      ? `<button type="button" onclick="resetBoosterSim()" class="text-[11px] font-bold text-slate-400 hover:text-slate-900 transition">초기화</button>`
                      : '<span class="text-[10px] text-slate-400">버튼으로 조합해 보세요</span>'
                    }
                  </div>
                  <div class="text-[10.5px] text-slate-500">
                    ${isHomeowner && !boosterSim.disposeHome
                      ? '무주택 전환(처분)을 미리보기로 눌러보면 처분 시 가점을 확인할 수 있어요.'
                      : crossed.length > 0
                        ? `<span class="font-extrabold text-emerald-700">✓ '${crossed[crossed.length - 1].label}(${crossed[crossed.length - 1].score}점)' 참고선 돌파 예상</span>`
                        : nextBm
                          ? `다음 기준선 '${nextBm.label}(${nextBm.score}점)'까지 ${nextBm.score - simSc.totalScore}점 남음`
                          : '최고 참고선 이상 달성 예상'}
                  </div>
                </div>
              `}
            </div>

            <!-- 우측 반칸 (6칸): 어떤 청약을 노릴지 1줄 요약 + 지금 노릴 실제 청약 3곳 -->
            <div class="lg:col-span-6 rounded-2xl bg-slate-50 border border-slate-200/80 p-4 flex flex-col justify-between gap-3">
              <div class="space-y-3">
                <!-- 공략 전략 컴팩트 헤더 -->
                <div class="space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <h3 class="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                      <span>🎯</span> 내 조건 맞춤 공략 & 지금 노릴 청약
                    </h3>
                    <button type="button" onclick="goToPage('calendar')" class="text-[11px] font-bold text-blue-600 hover:underline whitespace-nowrap">
                      1P 전체 보기 →
                    </button>
                  </div>
                  <div class="rounded-xl bg-white border border-slate-200 px-3 py-2.5 space-y-2">
                    <p class="text-xs font-extrabold text-slate-900 leading-snug">${adv.headline}</p>
                    <div class="flex flex-wrap items-center gap-1.5">
                      ${adv.focusTracks.map(ft => {
                        const ts = toneStyles[ft.tone] || toneStyles.blue;
                        return `
                          <button type="button" onclick="${ft.action}" class="px-2.5 py-1 rounded-lg border text-[11px] font-extrabold transition hover:opacity-90 ${ts.pill}">
                            ${ft.label}
                          </button>
                        `;
                      }).join('')}
                    </div>
                  </div>
                </div>

                <!-- 해당 실제 청약 공고 3곳 리스트 -->
                ${!sc.isComplete ? `
                  <div class="rounded-xl bg-white border border-dashed border-rose-300 p-4 text-center space-y-1.5">
                    <p class="text-xs font-extrabold text-slate-800">지금 진행 중인 맞춤 청약 3곳이 여기에 표시돼요</p>
                    <p class="text-[11px] text-slate-500">아래 빨간색 필수 가점 항목 3가지를 선택하면 실제 공고와 바로 매칭해 드립니다.</p>
                  </div>
                ` : `
                  <div class="space-y-2">
                    ${rankedComplexes.map(({ ann, diag, trackBadge }) => {
                      const stCls = diag.overall.code === 'GO'
                        ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                        : diag.overall.code === 'WARN'
                          ? 'bg-amber-100 text-amber-800 border-amber-200'
                          : 'bg-rose-100 text-rose-700 border-rose-200';
                      return `
                        <div class="rounded-xl bg-white border border-slate-200 hover:border-blue-300 px-3 py-2.5 transition space-y-1.5">
                          <div class="flex items-start justify-between gap-2">
                            <div class="min-w-0">
                              <div class="flex flex-wrap items-center gap-1 mb-0.5">
                                <span class="text-[10px] font-bold px-1.5 py-px rounded bg-slate-100 text-slate-600">${ann.region}</span>
                                <span class="text-[10px] font-extrabold px-1.5 py-px rounded border ${trackBadge.cls}">${trackBadge.text}</span>
                                <span class="text-[10px] font-extrabold px-1.5 py-px rounded border ${stCls}">${diag.overall.shortLabel}</span>
                              </div>
                              <div class="text-xs font-extrabold text-slate-900 truncate">${ann.shortName} <span class="font-semibold text-slate-400">· ${ann.priceHeadline}</span></div>
                            </div>
                            <div class="flex items-center gap-1 shrink-0">
                              <button type="button" onclick="openPage2ForAnnouncement('${ann.id}')" class="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-[10.5px] font-extrabold text-slate-700 transition whitespace-nowrap">
                                판독
                              </button>
                              ${diag.overall.code !== 'STOP'
                                ? `<button type="button" onclick="openPage3ForAnnouncement('${ann.id}')" class="px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10.5px] font-extrabold transition whitespace-nowrap">
                                    3P 자금
                                  </button>`
                                : `<button type="button" onclick="openAnnouncementInCalendar('${ann.id}')" class="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10.5px] font-bold transition whitespace-nowrap">
                                    일정
                                  </button>`
                              }
                            </div>
                          </div>
                          <p class="text-[11px] font-semibold text-slate-500 leading-snug">${diag.overall.shortSummary}</p>
                        </div>
                      `;
                    }).join('')}
                  </div>
                `}
              </div>

              <p class="text-[10px] text-slate-400 leading-relaxed pt-1 border-t border-slate-200/70">
                ※ 입력 조건 기준 참고 추천이며, 최종 신청 자격은 각 단지의 공식 모집공고문에서 확인해 주세요.
              </p>
            </div>
          </div>
        </div>
        ` : ''}
      `;
    }
