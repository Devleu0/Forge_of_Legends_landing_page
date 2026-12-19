// 페이지에 들어가는 문구 데이터. 문구만 고칠 때는 이 파일만 수정한다.

export const concept = [
  { icon: '⚔️', title: '판매한 무기가 이야기로', body: '무기를 산 모험가가 1~3주 뒤 돌아와 원정 결과를 들려줍니다. 대성공하면 그 무기에 이름을 붙이고, 이름 붙은 무기는 심사 실적이 됩니다.' },
  { icon: '🔨', title: '손으로 만드는 4공정', body: '연타, 리듬, 타이밍, 궤적 따라가기. 공정마다 다른 조작이고, 미니게임 점수가 무기 품질로 바로 이어집니다.' },
  { icon: '📜', title: '3년, 단 한 번의 심사', body: '해마다 48주차 길드 심사. 회비·평판·과제 무기·이름 무기, 네 기준을 모두 채워야 대장간이 살아남습니다.' },
  { icon: '🤝', title: '단골 모험가 4명', body: '재료를 의뢰하고 호감도를 쌓으면 개인 이야기와 전용 레시피가 열립니다.' },
  { icon: '🏘️', title: '걸어 다니는 월드', body: '측면 단면 2D 월드에서 장소와 인물이 보입니다. 화로 불빛과 시차 스크롤이 마을의 분위기를 만듭니다.' },
  { icon: '🎨', title: '직접 그린 도트 아트', body: '사람 키를 기준으로 크기를 정하고 같은 정수 배율로 키운 도트. 스탠딩 13명도 직접 그렸습니다.' },
];

export const loopSteps = [
  { title: '재료 확보', body: '마을 상점, 떠돌이 상인, 단골에게 의뢰' },
  { title: '제작', body: '레시피를 고르고 4공정 미니게임, 마지막엔 재료 특성 각인' },
  { title: '장날', body: '손님의 대사에서 단서를 읽고 무기 추천 → 흥정' },
  { title: '의뢰 납품', body: '계절·단골 의뢰를 길드 접수대에 납품' },
  { title: '주 종료', body: '결산, 새 이벤트, 귀환한 모험가의 무용담' },
];

// video: assets/media/<video>.mp4, poster: assets/posters/<video>.jpg
export const craft = [
  {
    id: 'heat', name: '가열', control: 'Space · 클릭으로 풀무질',
    judge: '온도 바늘이 금색 구간에 머문 시간',
    levels: {
      basic: { video: 'craft-0', label: '견습', note: '풀무질로 바늘을 금색 구간에 붙잡아 두세요.' },
      master: { video: 'master-0', label: '장인', note: '구간이 빠르게 흔들리고, 예고 뒤 찬바람이 두 번 불어 온도가 급락합니다.' },
    },
  },
  {
    id: 'forge', name: '단조', control: '망치 표식이 판정선에 닿을 때 Space',
    judge: '완벽(±0.09초) · 좋음(±0.18초) · 놓침',
    levels: {
      basic: { video: 'craft-1', label: '견습', note: '박자에 맞춰 망치를 내리쳐 "완벽!"을 이어 가세요.' },
      master: { video: 'master-1', label: '장인', note: '16타, 판정선이 크게 움직이고 치면 감점인 식은 자리 3개가 나옵니다.' },
    },
  },
  {
    id: 'quench', name: '담금질', control: '쇠 빛이 목표 색에 닿을 때 Space',
    judge: '목표 색과의 차이',
    levels: {
      basic: { video: 'craft-2', label: '견습', note: '달아오르는 쇠의 색이 목표에 닿는 순간을 노립니다.' },
      master: { video: 'master-2', label: '장인', note: '담금 뒤 뜨임 색을 한 번 더 맞추는 두 번 담금.' },
    },
  },
  {
    id: 'polish', name: '연마', control: '마우스 · W/S로 숫돌을 점선 궤적에 맞춤',
    judge: '궤적과의 거리',
    levels: {
      basic: { video: 'craft-3', label: '견습', note: '점선 궤적을 따라 숫돌을 움직입니다.' },
      master: { video: 'master-3', label: '장인', note: '꺾인 곡선, 그리고 앞쪽 궤적만 보입니다.' },
    },
  },
];

export const engrave = { basic: 'craft-engrave', master: 'master-engrave' };

export const tradeCards = [
  { video: 'sale', title: '손님은 답을 말하지 않는다', body: '"산적 떼가 고갯길을 막았다. 무난한 장검 하나면 돼." 의뢰 속 단서를 읽고 무기를 골라 ←/→ 키로 값을 부릅니다. 반응은 ▼ 싸다 · ● 적당 · ▲ 비싸다 · ▲▲ 말도 안 된다 네 단계입니다.' },
  { video: 'return', title: '무용담이 돌아온다', body: '무기를 산 모험가가 1~3주 뒤 돌아와 원정 결과를 들려줍니다. 맞지 않는 무기를 팔면 원정 성공률이 떨어집니다.' },
  { video: 'dungeon', title: '원정의 결과', body: '성공률은 품질 × 적합도 × 모험가 숙련도에 운이 더해집니다. 대성공이면 평판이 오르고 무기에 이름을 붙입니다.' },
];

export const reviewTable = {
  head: ['', '1년차 견습 인가', '2년차 정식 인가', '3년차 마스터 인가'],
  rows: [
    ['길드 회비', '1,200G', '8,000G', '18,000G'],
    ['평판', '150 (마을)', '600 (지역)', '1,500 (왕국)'],
    ['과제 무기', '우수 이상 철 장검', '희귀 이상 미스릴 도끼', '명품 이상 용철 대검'],
    ['이름 무기', '1자루', '4자루', '10자루'],
    ['통과 보상', '2등급 레시피·재료', '3등급 레시피·용철', '마스터 엔딩'],
  ],
};

export const endings = [
  { name: '폐업 엔딩', body: '심사에 탈락하면 대장간 문을 닫습니다. "N년차 봄부터" 다시 도전할 수 있습니다.' },
  { name: '마스터 엔딩', body: '3년차 심사를 통과해 마스터 인가를 받습니다.' },
  { name: '전설의 대장간', body: '품질 90 이상 전설 무기를 만들고, 단골 4명의 2화를 모두 보고, 단골을 한 명도 잃지 않는다면.' },
];

export const gallery = [
  { video: 'opening', title: '오프닝', caption: '스승이 대장간을 물려주는 장면' },
  { video: 'tutorial', title: '튜토리얼', caption: '스승과 함께 따라 하는 22단계' },
  { video: 'review', title: '길드 심사', caption: '심사관 오스왈드의 방문' },
  { video: 'craft-engrave', title: '재료 특성 각인', caption: '제작의 마지막 단계' },
  { video: 'master-engrave', title: '장인 각인', caption: '상위 레시피의 각인' },
  { video: 'walk', title: '잿빛골 거리', caption: '원경이 움직이는 시차 스크롤' },
];

export const spec = [
  ['플랫폼', 'Windows PC (키보드 · 마우스 · 게임패드)'],
  ['장르', '제작 · 상점 경영 시뮬레이션'],
  ['엔진', 'Unity 2022.3, C#'],
  ['플레이 범위', '3년 × 48주 = 144주, 엔딩 3종'],
  ['콘텐츠', '레시피 30 · 재료 12 · 장소 5 · 인물 13 · 스토리 63 · 이벤트 29 · 의뢰 20'],
  ['접근성', '판정 범위·작업 속도 조절, 키·패드 재지정, UI 크기 90~120%'],
];

export const cast = [
  { name: '가렛', role: '인간 전사', story: '고아원을 돕는 용병' },
  { name: '리엔', role: '엘프 궁수', story: '사라진 동생을 찾는 중' },
  { name: '보린', role: '드워프 전사', story: '무너진 고향 광산' },
  { name: '셀린', role: '마법사', story: '고대 룬 단조술 연구' },
];

export const credits = [
  ['아이콘 496종', 'Henrique Lazarini (OpenGameArt)', 'CC0'],
  ['마을 배경·집·주민', 'ansimuz, Gothicvania Town / Cavern Tile Set', 'CC0'],
  ['모험가·몬스터', 'LuizMelo, VEGA', 'CC0'],
  ['주인공 원형', 'chierit, Lively NPC: Blacksmith', 'CC-BY 4.0'],
  ['효과음', 'Kenney Impact · Interface Sounds', 'CC0'],
  ['음악', 'RandomMind, Medieval: The Old Tower Inn', 'CC0'],
  ['글꼴', 'Galmuri11(이민서), Noto Sans KR(Google)', 'SIL OFL 1.1'],
  ['실내·소품·인물 도트, 스탠딩 13명, UI 판', '직접 그림', '프로젝트 자체'],
];
