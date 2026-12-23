// PassHome rev 2026-12-23
    /**
     * [기준 날짜] 자동 갱신(live_data.js)이 존재하면 최신 갱신일 기준, 없으면 기본 시드 날짜 사용
     */
    const PASSHOME_LIVE = (typeof window !== 'undefined' && window.PASSHOME_LIVE_DATA && typeof window.PASSHOME_LIVE_DATA === 'object')
      ? window.PASSHOME_LIVE_DATA
      : null;
    const TODAY_STR = (PASSHOME_LIVE && typeof PASSHOME_LIVE.updatedDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(PASSHOME_LIVE.updatedDate))
      ? PASSHOME_LIVE.updatedDate
      : '2026-12-18';
    const INIT_DATE_PARTS = TODAY_STR.split('-').map(Number);
    const BOOKMARK_STORAGE_KEY = 'cheongyak_kok_page1_bookmarks_v1';
    const PROFILE_STORAGE_KEY = 'cheongyak_kok_profile_v2';
    const RENTAL_PROFILE_STORAGE_KEY = 'cheongyak_kok_rental_profile_v1';
    const FONT_SCALE_STORAGE_KEY = 'cheongyak_kok_font_scale_v1';

    /**
     * [2P 공공임대 탭 기본 자격 프로필 상태]
     */
    const DEFAULT_RENTAL_PROFILE = {
      tier: 'youth',
      age: 29,
      selfHomeless: true,
      hhHomeless: true,
      hhSize: 1,
      children: 0,
      newbornAfter2023: 0,
      dualIncome: false,
      isBenefit: false,
      region: '서울',
      workRegion: 'same',
      subPayCount: 24,
      monthlyIncomeMan: 300,
      assetRealEstate: 0,
      assetFinancial: 5000,
      assetDebt: 0,
      hasCar: false,
      carValue: 0,
      cash: 3500,
      monthlySave: 120,
    };

    /**
     * [2026년 LH 공식 적용 기준: 전년도(2025) 도시근로자 가구원수별 월평균소득 100% (원)]
     * ※ 공공임대는 1인/2인 별도 기준 적용 + 행복주택 1인 +20%p, 2인 +10%p 가산!
     */
    const URBAN_WORKER_INCOME_2026_RENTAL = {
      1: 3813363,
      2: 5866270,
      3: 8168429,
      4: 8802202,
      5: 9326985,
      6: 9906263,
    };

    /**
     * [2026년 LH 기준 중위소득 100% 참고 (통합공공임대 일반 150% 기준용, 원)]
     */
    const MEDIAN_INCOME_2026 = {
      1: 2564238,
      2: 4199292,
      3: 5359036,
      4: 6494738,
      5: 7556719,
      6: 8555952,
    };

    /**
     * [2026년 공공임대 계층별 총자산·자동차 기준 (만원)]
     */
    const RENTAL_TIER_META = {
      student:      { label: '대학생', maxAsset: 10800, maxCar: 0, carForbidden: true, stayHappy: '최장 10년' },
      youth:        { label: '청년(사회초년생)', maxAsset: 25100, maxCar: 4542, carForbidden: false, stayHappy: '최장 10년' },
      newlywed:     { label: '신혼부부', maxAsset: 34500, maxCar: 4542, carForbidden: false, stayHappy: '무자녀 10년 / 자녀 14년' },
      singleParent: { label: '한부모가족', maxAsset: 34500, maxCar: 4542, carForbidden: false, stayHappy: '최장 10~14년' },
      senior:       { label: '고령자(65세↑)', maxAsset: 34500, maxCar: 4542, carForbidden: false, stayHappy: '최장 20년' },
      benefit:      { label: '주거급여수급자', maxAsset: 34500, maxCar: 4542, carForbidden: false, stayHappy: '최장 20년' },
      general:      { label: '일반 무주택세대', maxAsset: 34500, maxCar: 4542, carForbidden: false, stayHappy: '최장 30년 (국민·통합)' },
    };

    /**
     * [2페이지 기본 자격 프로필 상태]
     */
    const DEFAULT_PROFILE = {
      isHomeless: '',        // 미선택 (필수)
      age: '',               // 미입력 (무주택 시 필수)
      homelessYears: '',     // 미선택 (무주택 시 필수)
      maritalStatus: '',     // 미선택 (필수)
      parents: 0,
      children: 0,
      fetusCount: 0,
      infantCount: 0,
      subBracket: '',        // 미선택 (필수 · -1=미가입 0점)
      spouseSubYears: 0,
      deposit: '',
      payCount: '',
      recognizedTotal: '',
      region: '',
      resYears: '',
      isHead: false,
      recentWin: false,
      cash: '',
      firstHome: false,
      hasNewborn: false,
      oldParent: false,
      incomeTax5y: false,
      threeGenOrSingleParent: false,
      agencyRec: false,
      incomeBracket: '',
      incomeMode: 'annual',
      myIncome: '',
      spouseIncome: '',
      otherAdultIncome: '',
      householdSizeOverride: 'auto',
      // 3페이지 계약·자금 로드맵 전용 필드
      monthlySave: '',
      savingRatePct: 3.0,
      extraFund: 0,
      fundingMode: 'live',
      jeonseRatioPct: 58,
      loanRatePct: 3.9,
      loanTermYears: 30,
    };

    /**
     * [2026년 청약 적용 · 전년도(2025년) 도시근로자 가구원수별 월평균소득 100% 기준 (LH 공식, 원)]
     */
    const URBAN_WORKER_INCOME_2026 = {
      3: 7533763,
      4: 8802202,
      5: 9326985,
      6: 9906263,
      7: 10485541,
      8: 11064819,
    };
    const URBAN_WORKER_EXTRA_PER_PERSON = 579278;

    /**
     * [지역별 전용 85㎡ 이하 민영주택 최소 청약예치금 (만원 · 전국 17개 시/도 기준)]
     * - 서울특별시 · 부산광역시: 300만원
     * - 기타 광역시 (인천 · 대구 · 광주 · 대전 · 울산): 250만원
     * - 기타 시·군 (경기 · 세종 · 강원 · 충북 · 충남 · 전북 · 전남 · 경북 · 경남 · 제주): 200만원
     */
    const REGION_DEPOSIT_85 = {
      '서울': 300, '부산': 300,
      '인천': 250, '대구': 250, '광주': 250, '대전': 250, '울산': 250,
      '경기': 200, '세종': 200, '강원': 200, '충북': 200, '충남': 200,
      '전북': 200, '전남': 200, '경북': 200, '경남': 200, '제주': 200,
      // 이전 저장 프로필 호환용
      '대전·세종': 250, '강원·제주': 200,
    };

    const ALL_SIDO_LIST = [
      '서울', '경기', '인천',
      '부산', '대구', '광주', '대전', '울산', '세종',
      '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주',
    ];

    /**
     * [주택공급에 관한 규칙 광역 청약권역 (1순위 기타지역 공동권역)]
     */
    const SHARED_SUBSCRIPTION_ZONES = [
      { label: '수도권(서울·경기·인천)', members: ['서울', '경기', '인천'] },
      { label: '대전·세종·충남', members: ['대전', '세종', '충남'] },
      { label: '부산·울산·경남', members: ['부산', '울산', '경남'] },
      { label: '대구·경북', members: ['대구', '경북'] },
      { label: '광주·전남', members: ['광주', '전남'] },
    ];

    function normalizeUserRegion(val, allowEmpty = false) {
      if (!val) return allowEmpty ? '' : '서울';
      if (val === '대전·세종') return '대전';
      if (val === '강원·제주') return '강원';
      return ALL_SIDO_LIST.includes(val) ? val : (allowEmpty ? '' : '서울');
    }

    function getAnnouncementExactSido(ann) {
      const dist = String((ann && ann.district) || '').trim();
      const sidoPatterns = [
        ['서울', /^서울/], ['경기', /^경기/], ['인천', /^인천/],
        ['부산', /^부산/], ['대구', /^대구/], ['광주', /^광주/],
        ['대전', /^대전/], ['울산', /^울산/], ['세종', /^세종/],
        ['강원', /^강원/], ['충북', /^(충북|충청북도)/], ['충남', /^(충남|충청남도)/],
        ['전북', /^(전북|전라북도)/], ['전남', /^(전남|전라남도)/],
        ['경북', /^(경북|경상북도)/], ['경남', /^(경남|경상남도)/], ['제주', /^제주/],
      ];
      for (const [sido, re] of sidoPatterns) {
        if (re.test(dist)) return sido;
      }
      // 주소 앞부분이 아닌 본문에 시/도명이 있는 경우 (LH 공고 등)
      for (const [sido, _] of sidoPatterns) {
        if (dist.includes(sido)) return sido;
      }
      return normalizeUserRegion(ann && ann.region);
    }

    function getSubscriptionZoneForSido(sido) {
      return SHARED_SUBSCRIPTION_ZONES.find(z => z.members.includes(sido)) || null;
    }

    function isSameSubscriptionZone(sidoA, sidoB) {
      if (!sidoA || !sidoB) return false;
      if (sidoA === sidoB) return true;
      const z = getSubscriptionZoneForSido(sidoB);
      return Boolean(z && z.members.includes(sidoA));
    }

    /**
     * [2025~2026 청약홈 주요 단지 당첨 가점 참고 기준선 (0~84점)]
     */
    const CUTOFF_BENCHMARKS = [
      { score: 34, label: '인천 중앙', color: 'bg-teal-500' },
      { score: 45, label: '경기 중앙', color: 'bg-blue-500' },
      { score: 55, label: '인기 신도시', color: 'bg-indigo-500' },
      { score: 65, label: '서울 평균', color: 'bg-violet-600' },
      { score: 72, label: '강남·분상제', color: 'bg-rose-500' },
    ];

    /**
     * [지역 목록 정의]
     */
    const REGIONS = [
      { id: '서울', label: '서울', group: 'capital' },
      { id: '경기', label: '경기', group: 'capital' },
      { id: '인천', label: '인천', group: 'capital' },
      { id: '대전·세종', label: '대전·세종', group: 'noncapital' },
      { id: '충남', label: '충남', group: 'noncapital' },
      { id: '부산', label: '부산·울산경남', group: 'noncapital' },
      { id: '대구', label: '대구·경북', group: 'noncapital' },
      { id: '광주', label: '광주', group: 'noncapital' },
      { id: '강원·제주', label: '강원·제주', group: 'noncapital' },
    ];

    /**
     * [일정 종류 / 순위별 스타일 토큰 정의]
     */
    const PHASES = {
      notice:   { id: 'notice',   label: '모집공고', short: '공고', dot: 'bg-slate-500',  chip: 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200/80',   badge: 'bg-slate-700 text-white' },
      special:  { id: 'special',  label: '특별공급', short: '특공', dot: 'bg-violet-600', chip: 'bg-violet-50 text-violet-700 border-violet-200 hover:bg-violet-100',   badge: 'bg-violet-600 text-white' },
      rank1:    { id: 'rank1',    label: '1순위',   short: '1순위', dot: 'bg-blue-600',   chip: 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100',           badge: 'bg-blue-600 text-white' },
      rank2:    { id: 'rank2',    label: '2순위',   short: '2순위', dot: 'bg-teal-600',   chip: 'bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100',           badge: 'bg-teal-600 text-white' },
      unranked: { id: 'unranked', label: '무순위',  short: '줍줍', dot: 'bg-rose-500',   chip: 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100',           badge: 'bg-rose-500 text-white' },
      rental:   { id: 'rental',   label: '임대접수', short: '임대', dot: 'bg-cyan-600',   chip: 'bg-cyan-50 text-cyan-800 border-cyan-200 hover:bg-cyan-100',           badge: 'bg-cyan-600 text-white' },
      winner:   { id: 'winner',   label: '당첨발표', short: '발표', dot: 'bg-amber-500',  chip: 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100',       badge: 'bg-amber-500 text-white' },
    };

    /**
     * [2026년 12월 실제 LH 청약플러스 공공임대(행복주택·국민임대·장기전세) 공고 데이터]
     * ※ 2026-12-18 기준 공개된 실제 모집공고 반영 (세부 호별 조건·갱신 금액은 원문 확인 필수)
     */
    const PUBLIC_RENTAL_ANNOUNCEMENTS = [
      {
        id: 'lh-gwacheon-juam-c2',
        supplyKind: 'rental',
        rentalType: '행복주택',
        provider: 'LH 경기남부지역본부',
        sourceLabel: '실공고 · LH청약플러스',
        sourceUrl: 'https://www.realhouse.co.kr/cyk/article/8946',
        name: '과천주암 C2블록 신혼희망타운 행복주택',
        shortName: '과천주암 C2 행복',
        region: '경기',
        district: '경기 과천시 주암동·과천동 일원',
        supplyCategory: '공공임대 · 신혼희망 행복주택',
        totalUnits: 1030,
        generalUnits: 342,
        moveIn: '2028년 6월 예정',
        priceHeadline: '보증금 1.99~2.41억 / 월 79.8~96.5만',
        eligibleTiers: ['newlywed', 'singleParent'],
        incomeStandardType: 'urban',
        incomeLimitPct: 100,
        downRatio: 0.20,
        stayPeriodText: '무자녀 최장 10년 · 자녀 있음 14년 (24년↑ 출산 시 성년)',
        allowWorkRegion: true,
        requireSubAccount: false,
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '신혼·한부모전용', tone: 'violet' },
          { text: '서초우면인접', tone: 'blue' },
          { text: '증액연6.0%', tone: 'emerald' },
          { text: '과천·서울·안양1순위', tone: 'blue' },
        ],
        summaryLines: [
          '서초구 우면동 맞은편 과천주암 C2(총 1,030세대) 행복주택 342호 실공고로, 55㎡ 월세 환산 전세가 우면동 전세의 60~70% 수준이에요.',
          '신혼부부(혼인 7년내·예비)·6세 이하 자녀 둔 한부모가족 전용이며, 1순위는 과천·서울·안양·의왕·성남 거주 또는 소득근거지예요.',
          '보증금 증액 시 연 6.0%(최대 55형 3억 5,620만 / 월 39.0만), 감액 시 연 3.5% 전환이율이 100만원 단위로 적용돼요.'
        ],
        types: [
          { area: '46㎡', label: '46A (방2·욕1)', tiers: ['newlywed', 'singleParent'], units: 30, baseDeposit: 19960, down: '약 3,992만 (20%)', price: '보 1.996억 / 월 79.8만' },
          { area: '55㎡', label: '55A (4베이·209호)', tiers: ['newlywed', 'singleParent'], units: 209, baseDeposit: 24120, down: '약 4,824만 (20%)', price: '보 2.412억 / 월 96.5만' },
          { area: '55㎡', label: '55B (4베이·51호)', tiers: ['newlywed', 'singleParent'], units: 51, baseDeposit: 24120, down: '약 4,824만 (20%)', price: '보 2.412억 / 월 96.5만' },
          { area: '55㎡', label: '55C (24호)', tiers: ['newlywed', 'singleParent'], units: 24, baseDeposit: 24120, down: '약 4,824만 (20%)', price: '보 2.412억 / 월 96.5만' },
        ],
        schedules: [
          { phase: 'notice', date: '2026-12-16', note: '입주자모집공고 게재 (LH)' },
          { phase: 'rental', date: '2026-12-28', note: 'LH 청약 접수 (12/28~30)' },
          { phase: 'winner', date: '2027-01-12', note: '서류제출 대상자 발표 (당첨 4/27)' },
        ]
      },
      {
        id: 'lh-bucheon-happy-202612',
        supplyKind: 'rental',
        rentalType: '행복주택',
        provider: 'LH 한국토지주택공사',
        sourceLabel: '실공고 · LH청약플러스',
        sourceUrl: 'https://www.realhouse.co.kr/cyk/article/8553',
        name: '부천시 행복주택 5개단지 예비입주자 (420명)',
        shortName: '부천 행복 5단지',
        region: '경기',
        district: '경기 부천시 옥길·상동·도당·중동·원종',
        supplyCategory: '공공임대 · 행복주택 예비모집',
        totalUnits: 420,
        generalUnits: 420,
        moveIn: '예비 순번 대기 (상동26A 등 즉시가능)',
        priceHeadline: '중동16A 보 2,638만 / 월 11만 외',
        eligibleTiers: ['student', 'youth', 'newlywed', 'singleParent'],
        incomeStandardType: 'urban',
        incomeLimitPct: 100,
        downRatio: 0.20,
        stayPeriodText: '대학생·청년 10년 · 신혼 무자녀10/유자녀14년',
        allowWorkRegion: true,
        requireSubAccount: false,
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '서울·인천1순위', tone: 'blue' },
          { text: '중동역130m', tone: 'violet' },
          { text: '송내역211m', tone: 'violet' },
          { text: '예비420명', tone: 'slate' },
        ],
        summaryLines: [
          '부천옥길(90)·부천상동(285)·부천도당(10)·부천중동(30)·브라운스톤 원종(5) 5개 단지 예비입주자 420명 실공고예요.',
          '부천 거주·재직자 외에 연접한 서울·인천·시흥·광명 거주자(대학생은 대학 소재지)도 1순위 지원이 가능해요.',
          '중동 16A형은 월 10.99만원(주변 원룸 1/5 수준), 상동 26A·36A(신혼)·중동 36A는 대기자가 없어 빠른 계약 가능성이 있어요.'
        ],
        types: [
          { area: '16㎡', label: '중동 16A (청년)', tiers: ['student', 'youth'], units: 30, baseDeposit: 2638, down: '약 528만 (20%)', price: '보 2,638만 / 월 11.0만' },
          { area: '26㎡', label: '상동 26A (대학생·청년·추정)', tiers: ['student', 'youth'], units: 120, baseDeposit: 4500, down: '약 900만 (추정)', price: '공고문 확인 (송내역 211m)' },
          { area: '36㎡', label: '옥길 36A·B (신혼·한부모)', tiers: ['newlywed', 'singleParent'], units: 90, baseDeposit: 6962, down: '약 1,392만 (20%)', price: '보 6,962만 / 월세 원문확인' },
          { area: '44㎡', label: '상동 44 (신혼·환산2.25억)', tiers: ['newlywed', 'singleParent'], units: 165, baseDeposit: 11200, down: '약 2,240만 (추정)', price: '환산 2.25억 (원문확인)' },
        ],
        schedules: [
          { phase: 'notice', date: '2026-12-07', note: '입주자모집공고 (정정 12/10)' },
          { phase: 'rental', date: '2026-12-21', note: 'LH 청약플러스 접수 (12/21~23)' },
          { phase: 'winner', date: '2027-01-07', note: '서류제출 대상자 발표 (당첨 5/14)' },
        ]
      },
      {
        id: 'lh-hanam-longjeonse',
        supplyKind: 'rental',
        rentalType: '장기전세',
        provider: 'LH 한국토지주택공사',
        sourceLabel: '실공고 · LH청약플러스',
        sourceUrl: 'https://www.realhouse.co.kr/cyk/article/8781',
        name: '하남 미사26·감일2 장기전세 예비입주자 (50명)',
        shortName: '하남 장기전세',
        region: '경기',
        district: '경기 하남시 망월동·감일동',
        supplyCategory: '공공임대 · 장기전세 (월세 0원)',
        totalUnits: 50,
        generalUnits: 50,
        moveIn: '예비 순번 대기 (월세 0원)',
        priceHeadline: '전세 2.01억~3.72억 / 월세 0원',
        eligibleTiers: ['newlywed', 'singleParent', 'general', 'senior'],
        incomeStandardType: 'urban',
        incomeLimitPct: 70,
        downRatio: 0.10,
        stayPeriodText: '최장 20년 (2년 갱신 · 분양전환 없음)',
        allowWorkRegion: false,
        requireSubAccount: true,
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '월세0원장기전세', tone: 'blue' },
          { text: '시세37~50%', tone: 'emerald' },
          { text: '청약통장24회↑', tone: 'amber' },
          { text: '총자산4.17억이하', tone: 'slate' },
        ],
        summaryLines: [
          '하남에서 5년 만에 나온 LH 장기전세 실공고로 미사26(51㎡, 30명) 보증금이 인근 신규 전세의 37% 수준이에요.',
          '월 임대료가 0원이며 월세 전환은 불가능합니다. 총자산 4.17억·자동차 4,542만원 이하, 청약통장 2년·24회 이상이 사실상 필수예요.',
          '12/21 우선공급 1순위(미사51 소득 70%↓ / 감일74·84 소득 100%↓)에서 마감되면 22·23일 접수는 열리지 않아요.'
        ],
        types: [
          { area: '51㎡', label: '미사26단지 51㎡ (30명)', tiers: ['newlywed', 'singleParent', 'general', 'senior'], units: 30, baseDeposit: 20143, down: '약 2,014만 (10% 추정)', price: '보 2억 143만 / 월 0원' },
          { area: '74㎡', label: '감일2단지 74㎡ (15명)', tiers: ['newlywed', 'singleParent', 'general'], units: 15, baseDeposit: 32878, down: '약 3,288만 (10% 추정)', price: '보 3억 2,878만 / 월 0원' },
          { area: '84㎡', label: '감일2단지 84㎡ (5명)', tiers: ['newlywed', 'singleParent', 'general'], units: 5, baseDeposit: 37245, down: '약 3,725만 (10% 추정)', price: '보 3억 7,245만 / 월 0원' },
        ],
        schedules: [
          { phase: 'notice', date: '2026-12-11', note: '입주자모집공고 게재 (LH)' },
          { phase: 'rental', date: '2026-12-21', note: '우선공급 1순위 접수 (12/21~23)' },
          { phase: 'winner', date: '2027-01-04', note: '서류제출 대상자 발표 (당첨 4/8)' },
        ]
      },
      {
        id: 'lh-hanam-pungsan3',
        supplyKind: 'rental',
        rentalType: '국민임대',
        provider: 'LH 한국토지주택공사',
        sourceLabel: '실공고 · LH청약플러스',
        sourceUrl: 'https://www.realhouse.co.kr/cyk/article/8536',
        name: '하남풍산3단지 국민임대 예비입주자 (20명)',
        shortName: '하남풍산3 국민임대',
        region: '경기',
        district: '경기 하남시 덕풍동 (5호선 하남풍산역 510m)',
        supplyCategory: '공공임대 · 국민임대 (접수마감)',
        totalUnits: 401,
        generalUnits: 20,
        moveIn: '예비 순번 대기 (기대기자 5명)',
        priceHeadline: '보 2,569만 / 월 22만 (최대 4,947만 / 9만)',
        eligibleTiers: ['youth', 'newlywed', 'singleParent', 'senior', 'benefit', 'general'],
        incomeStandardType: 'urban',
        incomeLimitPct: 70,
        downRatio: 0.10,
        stayPeriodText: '최초 임대(2008)로부터 최장 30년 (~2038년)',
        allowWorkRegion: false,
        requireSubAccount: false,
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '접수마감(12/15)', tone: 'slate' },
          { text: '월9만~22만', tone: 'emerald' },
          { text: '5호선역세권', tone: 'blue' },
          { text: '소득70%이하', tone: 'violet' },
        ],
        summaryLines: [
          '주변 구축 아파트 월세(63~106만원)의 3분의 1 수준인 전용 39.48㎡ 국민임대 실공고예요 (12/15 1순위 마감).',
          '기본 보증금 2,568.8만원·월 21.98만원이며, 보증금 최대 증액 시 4,946.5만원·월 8.98만원까지 내려가요.',
          '전용 50㎡ 미만이라 청약통장은 필수가 아니라 배점 항목이며, 서류대상자 발표는 12/29(당첨 27.05.07)입니다.'
        ],
        types: [
          { area: '39㎡', label: '39T형 (1~2인·복도식)', tiers: ['youth', 'newlywed', 'singleParent', 'senior', 'benefit', 'general'], units: 20, baseDeposit: 2569, down: '약 257만 (10%)', price: '보 2,569만 / 월 22.0만' },
        ],
        schedules: [
          { phase: 'notice', date: '2026-12-04', note: '예비입주자 모집공고 (LH)' },
          { phase: 'rental', date: '2026-12-15', note: '1순위 접수 완료 (2·3순위 12/16)' },
          { phase: 'winner', date: '2026-12-29', note: '서류제출 대상자 발표 (당첨 5/7)' },
        ]
      },
      {
        id: 'lh-seoul-gajwa-hwigyeong',
        supplyKind: 'rental',
        rentalType: '행복주택',
        provider: 'LH 서울중부권주거복지지사',
        sourceLabel: '실공고 · LH청약플러스',
        sourceUrl: 'https://apply.lh.or.kr/lhapply/apply/wt/wrtanc/selectWrtancInfo.do?panId=2015122300021145&ccrCnntSysDsCd=03&uppAisTpCd=06&aisTpCd=10&mi=1026',
        name: '서울가좌·휘경 행복주택 예비입주자 (300호)',
        shortName: '서울가좌·휘경 행복',
        region: '서울',
        district: '서울 서대문구 가좌역 · 동대문구 휘경동',
        supplyCategory: '공공임대 · 행복주택 (접수마감)',
        totalUnits: 300,
        generalUnits: 300,
        moveIn: '예비 순번 대기 (27.03.31 발표)',
        priceHeadline: '임대조건 공고문 확인 (대학생 14A·B 등)',
        eligibleTiers: ['student', 'youth', 'newlywed', 'singleParent', 'senior'],
        incomeStandardType: 'urban',
        incomeLimitPct: 100,
        downRatio: 0.20,
        stayPeriodText: '대학생·청년 10년 · 신혼 10~14년',
        allowWorkRegion: true,
        requireSubAccount: false,
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '접수마감(12/15)', tone: 'slate' },
          { text: '서류12/22~24', tone: 'amber' },
          { text: '서울역세권', tone: 'blue' },
          { text: '원문보증금확인', tone: 'slate' },
        ],
        summaryLines: [
          'LH 서울중부권주거복지지사가 11/30 공고한 서울가좌·휘경 행복주택 300호 예비입주자 실공고예요 (접수 12/14~15 완료).',
          '14A(100호)·14B(20호) 대학생 물량 등 상세 임대보증금과 월세는 LH청약플러스 원문 공고문에서 확인해야 해요.',
          '서류제출 기간은 2026-12-22~24, 최종 당첨자 발표는 2027-03-31 예정이에요.'
        ],
        types: [
          { area: '14㎡', label: '14A·14B (대학생·참고추정)', tiers: ['student'], units: 120, baseDeposit: 3800, down: '공고문 확인', price: '공고문 확인 (참고 보3,800 추정)' },
          { area: '26㎡', label: '청년·신혼형 (참고추정)', tiers: ['youth', 'newlywed', 'singleParent', 'senior'], units: 180, baseDeposit: 6500, down: '공고문 확인', price: '공고문 확인 (참고 보6,500 추정)' },
        ],
        schedules: [
          { phase: 'notice', date: '2026-11-30', note: '입주자모집공고 (LH)' },
          { phase: 'rental', date: '2026-12-14', note: '접수 완료 (12/14~15)' },
          { phase: 'winner', date: '2026-12-22', note: '서류접수 시작 (발표 27.03.31)' },
        ]
      },
      {
        id: 'lh-yangsan-sasong-a8',
        supplyKind: 'rental',
        rentalType: '행복주택',
        provider: 'LH 한국토지주택공사',
        sourceLabel: '실공고 · LH청약플러스',
        sourceUrl: 'https://apply.lh.or.kr/lhapply/apply/wt/wrtanc/selectWrtancList.do?mi=1026',
        name: '양산사송 A-8BL 행복주택 자격완화 추가모집',
        shortName: '양산사송 행복(완화)',
        region: '부산',
        district: '경남 양산시 동면 사송리 (부산 생활권)',
        supplyCategory: '공공임대 · 행복주택 (자격완화)',
        totalUnits: 200,
        generalUnits: 200,
        moveIn: '예비 순번 대기 (원문 일정 확인)',
        priceHeadline: '임대조건·세부일정 LH 원문 공고문 확인',
        eligibleTiers: ['student', 'youth', 'newlywed', 'singleParent', 'senior', 'general'],
        incomeStandardType: 'urban',
        incomeLimitPct: 120,
        downRatio: 0.15,
        stayPeriodText: '최대 10~20년 (자격완화 조건 원문 확인)',
        allowWorkRegion: true,
        requireSubAccount: false,
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '오늘(12/18)공고', tone: 'blue' },
          { text: '입주자격완화', tone: 'violet' },
          { text: '부울경권역', tone: 'slate' },
        ],
        summaryLines: [
          '오늘(2026-12-18) LH청약플러스에 신규 게시된 양산사송 A-8BL 행복주택 입주자격완화 추가모집 실공고예요.',
          '자격완화 모집으로 통상 소득·기간 요건이 기존보다 넓어지는 만큼, 정확한 보증금·접수일은 아래 원문 링크에서 꼭 확인하세요.'
        ],
        types: [
          { area: '26㎡', label: '청년·일반 (원문확인·추정)', tiers: ['student', 'youth', 'general'], units: 120, baseDeposit: 2800, down: '공고문 확인', price: '공고문 확인 (참고 보2,800 추정)' },
          { area: '36㎡', label: '신혼·고령자 (원문확인·추정)', tiers: ['newlywed', 'singleParent', 'senior'], units: 80, baseDeposit: 4800, down: '공고문 확인', price: '공고문 확인 (참고 보4,800 추정)' },
        ],
        schedules: [
          { phase: 'notice', date: '2026-12-18', note: '오늘(12/18) LH 추가모집 공고!' },
        ]
      }
    ];

    /**
     * [2026년 12월 실제 청약홈 분양·무순위 공고 데이터 (18건)]
     * ※ 2026-12-18 기준 공개된 실제 모집공고 반영 (세부 층별 분양가·계약금 비율은 원문 확인 필수)
     */
    const ANNOUNCEMENTS = [
      {
        id: 'seocho-artpalace',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://www.lottecastle.co.kr/cmm/fms/FileDown.do?fileId=FILE_000000000028133&saveFileNm=202612020441472750.pdf&fileSn=0',
        name: '서초 롯데캐슬 아트팰리스',
        shortName: '서초 아트팰리스',
        region: '서울',
        district: '서울 서초구 서초동 1448번지',
        supplyCategory: '민영 · 분상제 (후분양 · 마감)',
        totalUnits: 146,
        generalUnits: 92,
        moveIn: '2027년 2월 예정',
        priceHeadline: '35㎡ 8.37~8.84억 / 46㎡ 11.73억',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '분상제적용', tone: 'blue' },
          { text: '전매제한3년', tone: 'amber' },
          { text: '재당첨제한10년', tone: 'amber' },
          { text: '후분양(27.02)', tone: 'violet' },
          { text: '1순위24.5대1', tone: 'rose' },
          { text: '청약마감', tone: 'slate' },
        ],
        summaryLines: [
          '서초동 분양가상한제 적용 후분양 소형 단지로(롯데건설), 일반 92세대에 2,257건이 몰려 평균 24.53대 1로 마감됐어요.',
          '발코니 확장·추가설치품목이 필수 계약(약 1,070~1,280만 별도)이며, 청년안심주택 내 임대세대와 혼합 구성돼요.',
          '당첨자 발표는 12/23, 정당계약은 2027-01-04~06, 입주는 2027년 2월로 매우 빠릅니다.'
        ],
        types: [
          { area: '35㎡', units: 24, price: '8.37~8.84억', down: '약 8,835만' },
          { area: '37㎡A', units: 24, price: '10.18억', down: '약 1.02억' },
          { area: '37㎡B', units: 31, price: '10.20억', down: '약 1.02억' },
          { area: '37㎡C', units: 22, price: '10.05억', down: '약 1.00억' },
          { area: '39㎡B', units: 31, price: '10.93억', down: '약 1.09억' },
          { area: '46㎡', units: 14, price: '11.73억', down: '약 1.17억' },
        ],
        schedules: [
          { phase: 'notice',  date: '2026-12-03', note: '입주자모집공고 게재' },
          { phase: 'special', date: '2026-12-14', note: '특별공급 접수 완료' },
          { phase: 'rank1',   date: '2026-12-15', note: '1순위 마감 (평균 24.53:1)' },
          { phase: 'rank2',   date: '2026-12-17', note: '2순위 일정 종료' },
          { phase: 'winner',  date: '2026-12-23', note: '당첨자 발표 (계약 1/4~6)' },
        ]
      },
      {
        id: 'seouldae-prugio-unranked',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://www.daviya.co.kr/apt/subscription/2026940273',
        name: '서울대벤처타운역 푸르지오 (임의공급)',
        shortName: '서울대벤처 무순위',
        region: '서울',
        district: '서울 관악구 신림동 일원',
        supplyCategory: '무순위 임의공급 (마감)',
        totalUnits: 1,
        generalUnits: 1,
        moveIn: '공고문 확인',
        priceHeadline: '84A 9억 3,796만원 (1세대)',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '무순위줍줍', tone: 'rose' },
          { text: '경쟁률3535대1', tone: 'rose' },
          { text: '청약통장불필요', tone: 'emerald' },
          { text: '발표완료', tone: 'slate' },
        ],
        summaryLines: [
          '12/14 단 1세대 임의공급 무순위로 진행돼 무려 3,535대 1의 경쟁률을 기록한 서울 핵심 화제 공고예요.',
          '전용 84A 분양가 9억 3,796만원이며, 12/17 당첨자 발표까지 완료된 마감 공고입니다.'
        ],
        types: [
          { area: '84A㎡', units: 1, price: '9.38억', down: '약 9,380만' },
        ],
        schedules: [
          { phase: 'unranked', date: '2026-12-14', note: '임의공급 무순위 마감 (3,535:1)' },
          { phase: 'winner',   date: '2026-12-17', note: '당첨자 발표 완료' },
        ]
      },
      {
        id: 'godeok-ellist-a31',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://estateinsight.co.kr/property-subscription-detail/%ED%9E%90%EC%8A%A4%ED%85%8C%EC%9D%B4%ED%8A%B8-%EA%B3%A0%EB%8D%95%EC%97%98%EB%A6%AC%EC%8A%A4%ED%8A%B8-a31bl-2026000640-2026000640/',
        name: '힐스테이트 고덕엘리스트 A31BL',
        shortName: '고덕엘리스트 A31',
        region: '경기',
        district: '경기 평택시 고덕국제화계획지구 A31BL',
        supplyCategory: '공공분양 · 분상제 (민간참여)',
        totalUnits: 690,
        generalUnits: 179,
        moveIn: '2029년 7월 예정',
        priceHeadline: '84㎡ 5억 672만 ~ 5억 7,146만원',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '분상제적용', tone: 'blue' },
          { text: '6억이하', tone: 'emerald' },
          { text: '실거주의무3년', tone: 'rose' },
          { text: '전매제한3년', tone: 'amber' },
          { text: '재당첨제한10년', tone: 'amber' },
          { text: '삼성평택배후', tone: 'violet' },
        ],
        summaryLines: [
          '현대건설 컨소시엄·LH가 공급하는 평택 고덕국제신도시 공공분양 3개 블록(총 2,122세대) 중 A31BL(690세대, 특공 511·일반 179) 실공고예요.',
          '전용 84㎡ 최고 5.71억원으로 6억원 이하라 청년주택드림·신생아 특례 대출 검토가 가능해요.',
          'A31BL은 전매제한 3년·재당첨제한 10년·실거주 의무 3년이 적용되며 정당계약은 2027-02-15~18입니다.'
        ],
        types: [
          { area: '84A㎡', units: 462, price: '5.07~5.71억', down: '약 5,715만' },
          { area: '84B㎡', units: 153, price: '5.66억', down: '약 5,658만' },
          { area: '84C㎡', units: 75, price: '5.67억', down: '약 5,666만' },
        ],
        schedules: [
          { phase: 'notice',  date: '2026-12-17', note: '입주자모집공고 게재 (청약홈)' },
          { phase: 'special', date: '2026-12-22', note: '특별공급 접수 (511세대)' },
          { phase: 'rank1',   date: '2026-12-23', note: '일반공급 1순위 접수' },
          { phase: 'rank2',   date: '2026-12-24', note: '일반공급 2순위 접수' },
          { phase: 'winner',  date: '2027-01-06', note: '당첨자 발표 (계약 2/15~18)' },
        ]
      },
      {
        id: 'godeok-ellist-a34',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://homedubu.com/13373/',
        name: '힐스테이트 고덕엘리스트 A34BL',
        shortName: '고덕엘리스트 A34',
        region: '경기',
        district: '경기 평택시 고덕국제화계획지구 A34BL',
        supplyCategory: '공공분양 · 분상제 (민간참여)',
        totalUnits: 679,
        generalUnits: 182,
        moveIn: '2030년 6월 예정',
        priceHeadline: '58㎡ 3억 9,950만 ~ 4억 5,398만원',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '분상제적용', tone: 'blue' },
          { text: '실거주의무없음', tone: 'emerald' },
          { text: '전세가능', tone: 'blue' },
          { text: '청년드림가능', tone: 'emerald' },
          { text: '전매제한3년', tone: 'amber' },
          { text: '재당첨제한10년', tone: 'amber' },
        ],
        summaryLines: [
          '고덕엘리스트 3개 블록 중 유일하게 실거주 의무가 없고 전용 58㎡(최고 4.54억)로 구성된 단지예요 (A35BL 84㎡ 753세대 최고 5.79억도 동시 청약).',
          '전용 58㎡라 미혼 1인가구 생애최초 추첨제 및 청년주택드림 대출 조건에 딱 맞는 수도권 실공고예요.',
          '2030년 6월 입주로 약 42개월 여유가 있어 3P 계약·입주 로드맵으로 월 저축 계획을 세우기 좋아요.'
        ],
        types: [
          { area: '58A·B·C㎡', units: 679, price: '4.00~4.54억', down: '약 4,540만' },
        ],
        schedules: [
          { phase: 'notice',  date: '2026-12-17', note: '입주자모집공고 게재 (청약홈)' },
          { phase: 'special', date: '2026-12-22', note: '특별공급 접수 시작' },
          { phase: 'rank1',   date: '2026-12-23', note: '일반공급 1순위 접수' },
          { phase: 'rank2',   date: '2026-12-24', note: '일반공급 2순위 접수' },
          { phase: 'winner',  date: '2027-01-06', note: '당첨자 발표' },
        ]
      },
      {
        id: 'seongnam-arkel',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://estateinsight.co.kr/property-subscription-detail/%EB%82%A8%ED%95%9C%EC%82%B0%EC%84%B1%EC%9E%85%EA%B5%AC%EC%97%AD-%ED%95%9C%EC%8B%A0%EB%8D%94%ED%9C%B4-%EC%95%84%EB%A5%B4%ED%81%AC%EC%97%98-2026000610-2026000610/',
        name: '남한산성입구역 한신더휴 아르크엘',
        shortName: '성남 한신 아르크엘',
        region: '경기',
        district: '경기 성남시 중원구 금광동 4071번지',
        supplyCategory: '민영 · 일반분양',
        totalUnits: 236,
        generalUnits: 140,
        moveIn: '2030년 5월 예정',
        priceHeadline: '59㎡ 11.63억 / 84㎡ 13.84~14.04억',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '8호선초역세권', tone: 'blue' },
          { text: '초품아(182m)', tone: 'emerald' },
          { text: '입주2030.05', tone: 'violet' },
          { text: '성남원도심', tone: 'slate' },
        ],
        summaryLines: [
          '8호선 남한산성입구역 170m, 성남동초 182m 거리의 가로주택정비사업 실공고예요 (전체 236 중 일반 72·특공 68 = 140세대 공급).',
          '전용 15㎡ 소형(1세대, 1.95억)부터 59·75·84·104㎡(최고 14.93억)까지 다양하게 구성돼 있어요.',
          '2030년 5월 입주로 기간이 넉넉하며 정당계약은 2027-01-12~14 진행됩니다.'
        ],
        types: [
          { area: '59㎡', units: 21, price: '11.63억', down: '약 1.16억' },
          { area: '75B㎡', units: 40, price: '12.67억', down: '약 1.27억' },
          { area: '75A㎡', units: 17, price: '12.93억', down: '약 1.29억' },
          { area: '84A㎡', units: 7, price: '13.84억', down: '약 1.38억' },
          { area: '84B㎡', units: 38, price: '14.04억', down: '약 1.40억' },
          { area: '104㎡', units: 16, price: '14.93억', down: '약 1.49억' },
        ],
        schedules: [
          { phase: 'notice',  date: '2026-12-11', note: '입주자모집공고 게재' },
          { phase: 'special', date: '2026-12-21', note: '특별공급 접수 (68세대)' },
          { phase: 'rank1',   date: '2026-12-22', note: '1순위 접수 (12/22~23)' },
          { phase: 'rank2',   date: '2026-12-24', note: '2순위 접수' },
          { phase: 'winner',  date: '2026-12-31', note: '당첨자 발표 (계약 1/12~14)' },
        ]
      },
      {
        id: 'siheung-eungye-epite',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://static.applyhome.co.kr/ai/aia/getAtchmnfl.do?houseManageNo=2026000635&pblancNo=2026000635&atchmnflSeqNo=2048067&atchmnflSn=5',
        name: '시흥 은계 에피트 (조합원 취소분 2회차)',
        shortName: '시흥 은계 에피트',
        region: '경기',
        district: '경기 시흥시 은행동 289-31번지',
        supplyCategory: '민영 · 조합원 취소분 (3세대)',
        totalUnits: 3,
        generalUnits: 3,
        moveIn: '2027년 1월 예정',
        priceHeadline: '39㎡ 3.10억 / 48㎡ 3.65억 / 59B 4.46억',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '즉시입주(27.01)', tone: 'amber' },
          { text: '분양가4.5억이하', tone: 'emerald' },
          { text: '청년드림가능', tone: 'blue' },
          { text: '소량3세대', tone: 'violet' },
        ],
        summaryLines: [
          '시흥 은행동 조합원 취소분 3세대(39·48·59B㎡) 2회차 실공고로 분양가가 3.1억~4.46억으로 부담이 낮아요.',
          '2027년 1월 바로 입주 예정 단지라 단기 내 잔금 조달 능력을 반드시 먼저 확인하고 지원해야 해요.'
        ],
        types: [
          { area: '39㎡', units: 1, price: '3.10억', down: '약 3,098만' },
          { area: '48㎡', units: 1, price: '3.65억', down: '약 3,650만' },
          { area: '59B㎡', units: 1, price: '4.46억', down: '약 4,460만' },
        ],
        schedules: [
          { phase: 'notice', date: '2026-12-11', note: '입주자모집공고 게재' },
          { phase: 'rank1',  date: '2026-12-21', note: '일반공급 접수 시작 (12/21)' },
          { phase: 'rank2',  date: '2026-12-22', note: '일반공급 2순위 (12/22)' },
          { phase: 'winner', date: '2026-12-29', note: '당첨자 발표 (계약 1/9~11)' },
        ]
      },
      {
        id: 'songdo-daekwang',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://homedubu.com/13131/',
        name: '송도 대광로제비앙 모아엘가 (11공구)',
        shortName: '송도 대광로제비앙',
        region: '인천',
        district: '인천 연수구 송도동 544 (RC2BL)',
        supplyCategory: '민영 · 비규제 (청약마감)',
        totalUnits: 592,
        generalUnits: 194,
        moveIn: '2030년 1월 예정',
        priceHeadline: '84㎡ 8억 8,200만 ~ 8억 8,800만원',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '계약금5%', tone: 'violet' },
          { text: '발코니확장무상', tone: 'emerald' },
          { text: '실거주의무없음', tone: 'emerald' },
          { text: '전매제한6개월', tone: 'blue' },
          { text: '전세가능', tone: 'blue' },
          { text: '청약마감(0.1:1)', tone: 'slate' },
        ],
        summaryLines: [
          '송도국제도시 11공구 비규제 민영 실공고로, 전 세대 발코니 무상 확장 + 계약금 5%(4,440만)·중도금 60%·잔금 35% 조건이에요.',
          '전매제한 6개월·실거주 의무 없음·재당첨 제한 없음으로 12/8~9 청약 마감(경쟁률 0.1:1) 및 12/15 발표 완료됐어요.'
        ],
        types: [
          { area: '84A~E㎡', units: 592, price: '8.82~8.88억', down: '약 4,440만 (5%)' },
        ],
        schedules: [
          { phase: 'notice',  date: '2026-11-27', note: '입주자모집공고 게재' },
          { phase: 'special', date: '2026-12-07', note: '특별공급 접수 완료' },
          { phase: 'rank1',   date: '2026-12-08', note: '1순위 마감 (0.1:1)' },
          { phase: 'rank2',   date: '2026-12-09', note: '2순위 마감' },
          { phase: 'winner',  date: '2026-12-15', note: '당첨자 발표 (계약 12/28~30)' },
        ]
      },
      {
        id: 'daejeon-doan-raon',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://estateinsight.co.kr/property-subscription-detail/2026000623_2026000623/',
        name: '대전도안 라온프라이빗',
        shortName: '대전도안 라온',
        region: '대전·세종',
        district: '대전 서구 도안동 1573번지 일원',
        supplyCategory: '민영 · 일반분양',
        totalUnits: 264,
        generalUnits: 122,
        moveIn: '2029년 12월 예정',
        priceHeadline: '84㎡ 6억 9,440만 ~ 7억 60만원',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '오늘견본주택오픈', tone: 'blue' },
          { text: '도솔초142m', tone: 'emerald' },
          { text: '전세대84㎡', tone: 'violet' },
          { text: '도안·관저생활권', tone: 'slate' },
        ],
        summaryLines: [
          '오늘(12/18) 견본주택을 연 대전 서구 도안동 264세대(특공 142·일반 122) 실공고로, 대전도솔초 142m 인접 단지예요.',
          '전 세대 전용 84㎡(A/B/C) 단일 구성, 최고 분양가 6.94억~7.01억원이며 12/28 특공·12/29 1순위 접수를 진행해요.'
        ],
        types: [
          { area: '84C㎡', units: 33, price: '6.94억', down: '약 6,944만' },
          { area: '84A㎡', units: 173, price: '7.00억', down: '약 6,998만' },
          { area: '84B㎡', units: 58, price: '7.01억', down: '약 7,006만' },
        ],
        schedules: [
          { phase: 'notice',  date: '2026-12-17', note: '입주자모집공고 (12/18 오픈)' },
          { phase: 'special', date: '2026-12-28', note: '특별공급 접수 (142세대)' },
          { phase: 'rank1',   date: '2026-12-29', note: '일반공급 1순위 접수' },
          { phase: 'rank2',   date: '2026-12-30', note: '일반공급 2순위 접수' },
          { phase: 'winner',  date: '2027-01-06', note: '당첨자 발표 (계약 1/18~20)' },
        ]
      },
      {
        id: 'sejong-sujain-l11',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://realty.daangn.com/subscriptions/10832',
        name: '세종스마트시티 엘 수자인 (5-1 L11 · 28단지)',
        shortName: '세종 5-1 엘수자인',
        region: '대전·세종',
        district: '세종특별자치시 합강동 40번지 (꽃나루 28단지)',
        supplyCategory: '민영 · 5-1생활권 (청약마감)',
        totalUnits: 507,
        generalUnits: 185,
        moveIn: '2029년 11월 예정',
        priceHeadline: '84㎡ 6억 3,830만 ~ 6억 5,790만원',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '청약마감(10.8:1)', tone: 'slate' },
          { text: '세종5-1생활권', tone: 'blue' },
          { text: '전국청약가능', tone: 'violet' },
        ],
        summaryLines: [
          '세종 행정중심복합도시 5-1생활권 4개 블록 동시 분양 중 꽃나루마을 28단지(L11BL, 507세대) 실공고로 10.8대 1로 마감됐어요.',
          '전용 84㎡ A·B·C 타입 최고 분양가 6.38~6.58억원, 2029년 11월 입주 예정이에요.'
        ],
        types: [
          { area: '84C㎡', units: 79, price: '6.38억', down: '약 6,383만' },
          { area: '84B㎡', units: 113, price: '6.58억', down: '약 6,578만' },
          { area: '84A㎡', units: 315, price: '6.58억', down: '약 6,579만' },
        ],
        schedules: [
          { phase: 'special', date: '2026-12-07', note: '특별공급 접수 완료' },
          { phase: 'rank1',   date: '2026-12-08', note: '1순위 마감 (10.8:1)' },
          { phase: 'rank2',   date: '2026-12-09', note: '2순위 마감' },
        ]
      },
      {
        id: 'cheonan-lakwon',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://xn--9m1bw2f3rksoeb6bl4oj1g.kr/data/gongo02.pdf',
        name: '더샵 천안라크원',
        shortName: '더샵 천안라크원',
        region: '충남',
        district: '충남 천안시 서북구 부대동 354번지',
        supplyCategory: '민영 · 비규제 (청약마감)',
        totalUnits: 1290,
        generalUnits: 1032,
        moveIn: '2030년 2월 예정',
        priceHeadline: '84~118㎡ 6.62억 ~ 9.36억원',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '대단지1290세대', tone: 'violet' },
          { text: '청약마감(5.42:1)', tone: 'slate' },
          { text: '84A(26.7:1)', tone: 'blue' },
          { text: '성성호수인접', tone: 'emerald' },
        ],
        summaryLines: [
          '천안 부성2지구 1,290세대(분양 1,032: 일반 724·특공 308) 실공고로 1순위 평균 5.42대 1(84A 26.72대 1)을 기록했어요.',
          '12/09 당첨자 발표가 완료된 12월 주요 분양 마감 단지이며, 입주는 2030년 2월 예정이에요.'
        ],
        types: [
          { area: '84A·B㎡', units: 705, price: '6.62~6.79억', down: '약 6,790만' },
          { area: '102·118㎡', units: 327, price: '8.20~9.36억', down: '약 9,356만' },
        ],
        schedules: [
          { phase: 'notice',  date: '2026-11-18', note: '입주자모집공고 승인' },
          { phase: 'special', date: '2026-11-30', note: '특별공급 완료' },
          { phase: 'rank1',   date: '2026-12-01', note: '1순위 마감 (5.42:1)' },
          { phase: 'rank2',   date: '2026-12-02', note: '2순위 마감' },
          { phase: 'winner',  date: '2026-12-09', note: '당첨자 발표 완료' },
        ]
      },
      {
        id: 'busan-centum-riverluce',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://www.elife.co.kr/Popo_list01.action?commonMap.CD_BIZ_LND=180237',
        name: 'e편한세상 센텀 리버루체',
        shortName: '센텀 리버루체',
        region: '부산',
        district: '부산 해운대구 반여동 668-1번지',
        supplyCategory: '민영 · 비규제 (DL이앤씨)',
        totalUnits: 259,
        generalUnits: 143,
        moveIn: '2029년 7월 예정',
        priceHeadline: '47㎡ 5.0억 / 59㎡ 6.5~6.6억 / 84㎡ 8.6~8.9억',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '계약금5%', tone: 'violet' },
          { text: '비규제지역', tone: 'emerald' },
          { text: '해운대신축', tone: 'blue' },
          { text: '60㎡이하청약가능', tone: 'slate' },
        ],
        summaryLines: [
          'DL이앤씨가 부산 해운대구 반여동에 짓는 259세대(특공 116·일반 143) 실공고로 공식 계약금 5%·중도금 60%·잔금 35% 조건이에요!',
          '전용 47㎡(5.0억)·59㎡(6.5~6.6억) 초기 계약금이 2,500~3,300만원 수준이라 초기 현금 부담이 매우 적어요.',
          '12/21 특공 → 12/22 1순위 → 12/23 2순위 → 12/30 발표 → 2027-01-11~13 정당계약입니다.'
        ],
        types: [
          { area: '47㎡', units: 46, price: '5.00억', down: '약 2,500만 (5%)' },
          { area: '59B㎡', units: 84, price: '6.50억', down: '약 3,250만 (5%)' },
          { area: '59A㎡', units: 36, price: '6.60억', down: '약 3,300만 (5%)' },
          { area: '84A·C㎡', units: 61, price: '8.60억', down: '약 4,300만 (5%)' },
          { area: '84B㎡', units: 32, price: '8.90억', down: '약 4,450만 (5%)' },
        ],
        schedules: [
          { phase: 'notice',  date: '2026-12-11', note: '입주자모집공고 게재' },
          { phase: 'special', date: '2026-12-21', note: '특별공급 접수 (116세대)' },
          { phase: 'rank1',   date: '2026-12-22', note: '일반공급 1순위 접수' },
          { phase: 'rank2',   date: '2026-12-23', note: '일반공급 2순위 접수' },
          { phase: 'winner',  date: '2026-12-30', note: '당첨자 발표 (계약 1/11~13)' },
        ]
      },
      {
        id: 'busan-daeshin-haemoro',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://estateinsight.co.kr/property-subscription-detail/2026000609_2026000609/',
        name: '대신 해모로 클래시움',
        shortName: '대신 해모로',
        region: '부산',
        district: '부산 서구 서대신동3가 662번지',
        supplyCategory: '민영 · 재개발 (HJ중공업)',
        totalUnits: 542,
        generalUnits: 258,
        moveIn: '2029년 3월 예정',
        priceHeadline: '59㎡ 5.82억 / 73㎡ 6.68억 / 84㎡ 7.62~7.74억',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '1호선서대신역', tone: 'blue' },
          { text: '대신초174m', tone: 'emerald' },
          { text: '59㎡청년드림', tone: 'violet' },
          { text: '비규제지역', tone: 'slate' },
        ],
        summaryLines: [
          '서대신4구역 재개발 542세대 중 258세대(특공 138·일반 120)를 공급하는 부산 1호선 서대신역(371m) 역세권 실공고예요.',
          '전용 59㎡(5.82억)가 6억 이하라 정책대출 기준 안에 들어오며, 대신초 174m·부경고 173m 학세권이에요.'
        ],
        types: [
          { area: '59㎡', units: 33, price: '5.82억', down: '약 5,820만' },
          { area: '73㎡', units: 23, price: '6.68억', down: '약 6,680만' },
          { area: '84A㎡', units: 136, price: '7.62억', down: '약 7,620만' },
          { area: '84B·C㎡', units: 66, price: '7.74억', down: '약 7,740만' },
        ],
        schedules: [
          { phase: 'notice',  date: '2026-12-11', note: '입주자모집공고 게재' },
          { phase: 'special', date: '2026-12-21', note: '특별공급 접수 (138세대)' },
          { phase: 'rank1',   date: '2026-12-22', note: '일반공급 1순위 접수' },
          { phase: 'rank2',   date: '2026-12-23', note: '일반공급 2순위 접수' },
          { phase: 'winner',  date: '2026-12-30', note: '당첨자 발표 (계약 1/11~13)' },
        ]
      },
      {
        id: 'busan-yangjeong-elion',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://estateinsight.co.kr/property-subscription-detail/2026000606_2026000606/',
        name: '양정엘리온',
        shortName: '부산 양정엘리온',
        region: '부산',
        district: '부산 부산진구 양정동 320-1번지',
        supplyCategory: '민영 · 가로주택 (후분양)',
        totalUnits: 70,
        generalUnits: 70,
        moveIn: '2027년 3월 예정',
        priceHeadline: '59A·B 4억 8,963만 ~ 5억 145만원',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '양정역278m', tone: 'blue' },
          { text: '양정초217m', tone: 'emerald' },
          { text: '청년드림가능', tone: 'emerald' },
          { text: '입주2027.03', tone: 'amber' },
        ],
        summaryLines: [
          '부산 1호선 양정역 278m·양정초 217m 초역세권 소규모 70세대(일반 35·특공 35) 실공고로 분양가가 4.9~5.01억 수준이에요.',
          '2027년 3월 초단기 입주 단지이므로 잔금 대출 한도를 미리 계산해 두고 지원하세요.'
        ],
        types: [
          { area: '59A㎡', units: 18, price: '4.90~5.01억', down: '약 5,015만' },
          { area: '59B㎡', units: 52, price: '4.90~5.01억', down: '약 5,015만' },
        ],
        schedules: [
          { phase: 'notice',  date: '2026-12-11', note: '입주자모집공고 게재' },
          { phase: 'special', date: '2026-12-21', note: '특별공급 접수 (35세대)' },
          { phase: 'rank1',   date: '2026-12-22', note: '일반공급 1순위 접수' },
          { phase: 'rank2',   date: '2026-12-23', note: '일반공급 2순위 접수' },
          { phase: 'winner',  date: '2026-12-31', note: '당첨자 발표 (계약 1/11~13)' },
        ]
      },
      {
        id: 'busan-saha-unranked',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://static.applyhome.co.kr/ai/aia/getAtchmnfl.do?houseManageNo=2026910324&pblancNo=2026910324&atchmnflSeqNo=2059056&atchmnflSn=1',
        name: '두산위브더제니스 센트럴 사하 (무순위 1차)',
        shortName: '센트럴 사하 줍줍',
        region: '부산',
        district: '부산 사하구 장림로 199 (장림동 1154)',
        supplyCategory: '무순위 사후접수 (줍줍 · 전국)',
        totalUnits: 1,
        generalUnits: 1,
        moveIn: '2027년 1월 예정',
        priceHeadline: '84B 4억 6,000만 (옵션포함 4.85억)',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '무순위줍줍', tone: 'rose' },
          { text: '전국무주택', tone: 'blue' },
          { text: '청약통장불필요', tone: 'emerald' },
          { text: '즉시입주(27.01)', tone: 'amber' },
          { text: '1세대추첨', tone: 'violet' },
        ],
        summaryLines: [
          '12/17 공고된 전국 무주택세대구성원 대상 사후 무순위 1세대(84B, 분양가 4.6억·옵션 포함 4.85억) 실공고예요!',
          '청약통장·가점 없이 12/22 단 하루 추첨 접수하며, 12/28 발표 후 2027-01-05 계약·즉시 입주 일정이에요.'
        ],
        types: [
          { area: '84B㎡', units: 1, price: '4.60억', down: '약 4,600만 (옵션별도)' },
        ],
        schedules: [
          { phase: 'notice',   date: '2026-12-17', note: '무순위(사후) 1차 공고' },
          { phase: 'unranked', date: '2026-12-22', note: '무순위 접수 (전국 무주택·단 하루!)' },
          { phase: 'winner',   date: '2026-12-28', note: '당첨자 발표 (계약 27.01.05)' },
        ]
      },
      {
        id: 'ulsan-riverfore',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://www.realhouse.co.kr/silv26/complex/SLV202601867/%EB%8B%B9%EC%B2%A8%EC%9E%90%EB%B0%9C%ED%91%9C',
        name: '힐스테이트 울산역리버포레',
        shortName: '울산역 리버포레',
        region: '부산',
        district: '울산 울주군 삼남읍 신화리 1625번지',
        supplyCategory: '민영 · 비규제 (울산)',
        totalUnits: 436,
        generalUnits: 436,
        moveIn: '2030년 4월 예정',
        priceHeadline: '84A~D 최고 7.1억원',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '울산KTX권역', tone: 'blue' },
          { text: '전세대84㎡', tone: 'violet' },
          { text: '입주2030.04', tone: 'slate' },
        ],
        summaryLines: [
          '울산 울주군 삼남읍 KTX울산역 인근 436세대(전 세대 전용 84㎡ A~D) 실공고예요.',
          '12/21 특공 → 12/22 1순위 → 12/30 발표 → 2027-01-11~13 정당계약, 입주는 2030년 4월 예정이에요.'
        ],
        types: [
          { area: '84A㎡', units: 148, price: '7.10억', down: '약 7,100만' },
          { area: '84B㎡', units: 74, price: '7.10억', down: '약 7,100만' },
          { area: '84C㎡', units: 148, price: '7.10억', down: '약 7,100만' },
          { area: '84D㎡', units: 66, price: '7.10억', down: '약 7,100만' },
        ],
        schedules: [
          { phase: 'notice',  date: '2026-12-11', note: '입주자모집공고 게재' },
          { phase: 'special', date: '2026-12-21', note: '특별공급 접수 시작' },
          { phase: 'rank1',   date: '2026-12-22', note: '일반공급 1순위 접수' },
          { phase: 'winner',  date: '2026-12-30', note: '당첨자 발표 (계약 1/11~13)' },
        ]
      },
      {
        id: 'gwangju-lunas535',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://moducheongyak.co.kr/cheongyak-2026000447-2026000447/',
        name: '더루나스535',
        shortName: '광주 더루나스535',
        region: '광주',
        district: '광주 북구 용두동 296-1번지',
        supplyCategory: '민영 · 비규제 (에스지씨이앤씨)',
        totalUnits: 173,
        generalUnits: 173,
        moveIn: '2029년 12월 예정',
        priceHeadline: '59㎡ 5.21억 / 74㎡ 6.46억 / 84㎡ 7.20~7.23억',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '비규제지역', tone: 'emerald' },
          { text: '59㎡청년드림', tone: 'blue' },
          { text: '세대원1순위가능', tone: 'violet' },
          { text: '규제해당없음', tone: 'slate' },
        ],
        summaryLines: [
          '광주 북구 용두동 173세대(일반 79·특공 94) 민영 실공고로, 59·74·84A/B 4개 타입을 공급해요.',
          '전용 59㎡는 5억 2,080만원으로 6억 이하 정책금융 대상에 들어오며, 별도 규제 표시 없는 비규제 단지예요.',
          '12/21 특공 → 12/22 1순위 → 12/23 2순위 → 12/30 당첨발표 → 2027-01-11~13 계약 일정이에요.'
        ],
        types: [
          { area: '59㎡', units: 14, price: '5.21억', down: '약 5,208만' },
          { area: '74㎡', units: 76, price: '6.46억', down: '약 6,457만' },
          { area: '84B㎡', units: 12, price: '7.20억', down: '약 7,203만' },
          { area: '84A㎡', units: 71, price: '7.23억', down: '약 7,231만' },
        ],
        schedules: [
          { phase: 'notice',  date: '2026-12-11', note: '입주자모집공고 게재' },
          { phase: 'special', date: '2026-12-21', note: '특별공급 접수 (94세대)' },
          { phase: 'rank1',   date: '2026-12-22', note: '일반공급 1순위 접수' },
          { phase: 'rank2',   date: '2026-12-23', note: '일반공급 2순위 접수' },
          { phase: 'winner',  date: '2026-12-30', note: '당첨자 발표 (계약 1/11~13)' },
        ]
      },
      {
        id: 'gumi-hyeonggok-atera',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://www.daviya.co.kr/apt/subscription/2026910317',
        name: '형곡 센트럴 아테라 (무순위)',
        shortName: '구미 형곡 아테라',
        region: '대구',
        district: '경북 구미시 형곡동 일원',
        supplyCategory: '무순위 사후접수 (마감)',
        totalUnits: 72,
        generalUnits: 72,
        moveIn: '공고문 확인',
        priceHeadline: '59A 3.8억원 (총 72세대)',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '무순위줍줍', tone: 'rose' },
          { text: '경북구미', tone: 'slate' },
          { text: '분양가3억대', tone: 'emerald' },
        ],
        summaryLines: [
          '경북 구미시 형곡동 무순위 72세대 실공고로 12/16 접수가 끝났고 12/21 당첨자 발표를 앞두고 있어요.',
          '전용 59A 기준 3.8억원대로 초기 진입 비용 부담이 낮은 비규제 지역 공고입니다.'
        ],
        types: [
          { area: '59A㎡', units: 72, price: '3.80억', down: '약 3,800만' },
        ],
        schedules: [
          { phase: 'unranked', date: '2026-12-16', note: '무순위 접수 완료 (72세대)' },
          { phase: 'winner',   date: '2026-12-21', note: '당첨자 발표 예정' },
        ]
      },
      {
        id: 'chuncheon-centreville-unranked',
        sourceLabel: '실공고 · 청약홈',
        sourceUrl: 'https://www.daviya.co.kr/apt/subscription/2026910319',
        name: '남춘천 센트레빌 (무순위)',
        shortName: '남춘천 센트레빌',
        region: '강원·제주',
        district: '강원 춘천시 (남춘천역 생활권)',
        supplyCategory: '무순위 사후접수 (오늘 발표)',
        totalUnits: 119,
        generalUnits: 119,
        moveIn: '2030년 10월 예정',
        priceHeadline: '59~84㎡ 4.24억 ~ 6.30억원',
        keywords: [
          { text: '실공고', tone: 'emerald' },
          { text: '무순위줍줍', tone: 'rose' },
          { text: '오늘(12/18)발표', tone: 'amber' },
          { text: '청약통장불필요', tone: 'emerald' },
          { text: '입주2030.10', tone: 'slate' },
        ],
        summaryLines: [
          '강원 남춘천 센트레빌 무순위 119세대 실공고로, 12/15 접수 마감 후 오늘(12/18) 당첨자 발표일이에요.',
          '전용 59~84㎡ 분양가 4.24억~6.30억(84A 6.2억), 입주는 2030년 10월 예정이에요.'
        ],
        types: [
          { area: '59㎡', units: 40, price: '4.24억', down: '약 4,241만' },
          { area: '84A㎡', units: 79, price: '6.20~6.30억', down: '약 6,200만' },
        ],
        schedules: [
          { phase: 'notice',   date: '2026-12-10', note: '무순위 모집공고 게재' },
          { phase: 'unranked', date: '2026-12-15', note: '무순위 접수 완료 (119세대)' },
          { phase: 'winner',   date: '2026-12-18', note: '오늘(12/18) 당첨자 발표!' },
        ]
      }
    ];

    /**
     * [앱 상태 관리]
     */
    const state = {
      currentPage: 'calendar', // 'calendar' | 'profile' | 'roadmap'
      profileTab: 'sale', // 'sale' | 'rental' (2P 통합 탭)
      focusAnnouncementId: null,
      profile: { ...DEFAULT_PROFILE },
      rentalProfile: { ...DEFAULT_RENTAL_PROFILE },
      focusRentalId: null,
      rentalIncomeTableOpen: false,
      incomeCalcOpen: true,
      incomeTableOpen: false,
      incomeManualOverride: false,
      // 3페이지 분양 계약 로드맵 상태
      roadmapAnnouncementId: null,
      roadmapTypeIndex: 0,
      roadmapFilterMode: 'eligible', // 'eligible' | 'all'
      currentYear: INIT_DATE_PARTS[0] || 2026,
      currentMonth: (INIT_DATE_PARTS[1] ? INIT_DATE_PARTS[1] - 1 : 11),
      supplyTypeFilter: 'all', // 'all' | 'sale' | 'rental'
      selectedRegions: new Set(),
      selectedPhases: new Set(), // 비어있으면 전체(기본: 당첨발표 제외)
      showWinnerPhase: false,    // 기본 숨김: '발표단계도 함께보기' 토글 시 노출
      eligibleFilterMode: 'off', // 'off' | 'eligible'(O·△) | 'go_only'(O)
      bookmarkOnly: false,
      bookmarks: new Set(),
      searchQuery: '',
      selectedDate: TODAY_STR,
      selectedAnnouncementId: null,
      selectedEventPhase: null,
    };

    function getAllAnnouncements() {
      return [...ANNOUNCEMENTS, ...PUBLIC_RENTAL_ANNOUNCEMENTS];
    }

    function findAnyAnnouncement(id) {
      return ANNOUNCEMENTS.find(a => a.id === id) || PUBLIC_RENTAL_ANNOUNCEMENTS.find(a => a.id === id) || null;
    }

    function getAnnouncementDiagnosisAny(ann) {
      if (ann.supplyKind === 'rental') {
        return getRentalDiagnosis(ann, state.rentalProfile);
      }
      return getDetailedAnnouncementDiagnosis(ann, state.profile, calculateSubscriptionScores(state.profile));
    }

    const KEYWORD_TONE = {
      blue:    'bg-blue-50 text-blue-700 border-blue-200',
      emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      violet:  'bg-violet-50 text-violet-700 border-violet-200',
      amber:   'bg-amber-50 text-amber-800 border-amber-200',
      rose:    'bg-rose-50 text-rose-700 border-rose-200',
      slate:   'bg-slate-100 text-slate-700 border-slate-200',
    };
    /**
     * [매일 자동 갱신 데이터(live_data.js) 안전 병합]
     * - 파이프라인이 생성한 최신 공고가 1건 이상 있으면 기존 시드 배열을 대체합니다.
     * - 데이터가 없거나 오류 시에는 기존 내장 공고(24건)를 그대로 유지합니다.
     */
    (function applyPasshomeLiveData() {
      if (!PASSHOME_LIVE) return;
      if (Array.isArray(PASSHOME_LIVE.announcements) && PASSHOME_LIVE.announcements.length > 0) {
        ANNOUNCEMENTS.splice(0, ANNOUNCEMENTS.length, ...PASSHOME_LIVE.announcements);
      }
      if (Array.isArray(PASSHOME_LIVE.rentals) && PASSHOME_LIVE.rentals.length > 0) {
        PUBLIC_RENTAL_ANNOUNCEMENTS.splice(0, PUBLIC_RENTAL_ANNOUNCEMENTS.length, ...PASSHOME_LIVE.rentals);
      }
      const syncFooter = () => {
        const totalCnt = ANNOUNCEMENTS.length + PUBLIC_RENTAL_ANNOUNCEMENTS.length;
        const bannerEl = document.getElementById('data-updated-banner');
        const dateEl = document.getElementById('data-updated-date');
        if (bannerEl) {
          bannerEl.innerHTML = `※ <strong>청약홈(분양·무순위·오피스텔·민간임대) · LH · SH · GH 자동 갱신 공고(${totalCnt}건)</strong> 기준 반영 (매일 자동 수집 · 원문 확인 필수)`;
        }
        if (dateEl) {
          dateEl.textContent = `자동갱신 ${PASSHOME_LIVE.updatedAt || TODAY_STR}`;
        }
      };
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', syncFooter);
      } else {
        syncFooter();
      }
    })();
