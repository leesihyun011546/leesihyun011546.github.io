'use strict';

// 1. 데이터: 쓰레기 종류마다 정보를 한 묶음으로 저장해요.
const wasteTypes = [
  { id: 'plastic', icon: '🧴', name: '플라스틱류', group: '재활용', color: '#e2862b',
    bin: '플라스틱류 수거함', examples: ['일회용 컵', '샴푸통', '반찬 용기', '세제통'],
    steps: ['내용물을 비워요.', '물로 헹궈요.', '라벨과 뚜껑을 분리해요.', '플라스틱류 수거함에 넣어요.'],
    no: ['음식물이 묻어 지워지지 않는 용기', '다른 재질이 붙은 물건'] },
  { id: 'pet', icon: '🍶', name: '투명 페트병', group: '재활용', color: '#2a9bc4',
    bin: '투명페트병 전용 수거함', examples: ['투명 생수병', '투명 음료수병'],
    steps: ['남은 내용물을 비워요.', '비닐 라벨을 떼요.', '병을 눌러 납작하게 만들어요.', '뚜껑을 닫아 전용 수거함에 넣어요.'],
    no: ['색이 있는 병', '투명해도 컵이나 용기류'] },
  { id: 'vinyl', icon: '🛍️', name: '비닐류', group: '재활용', color: '#8a63c9',
    bin: '비닐류 수거함', examples: ['과자 봉지', '라면 봉지', '택배 비닐'],
    steps: ['안에 든 이물질을 털어요.', '음식물이 묻었다면 씻어요.', '봉투에 담아 비닐류 수거함에 넣어요.'],
    no: ['씻어도 지워지지 않게 오염된 비닐'] },
  { id: 'can', icon: '🥫', name: '캔류', group: '재활용', color: '#c4502b',
    bin: '캔류 수거함', examples: ['음료 캔', '참치 캔', '통조림 캔'],
    steps: ['내용물을 비워요.', '안을 헹궈요.', '캔류 수거함에 넣어요.'],
    no: ['이물질이 가득 든 캔', '내용물이 남은 가스 용기'] },
  { id: 'glass', icon: '🍾', name: '유리병류', group: '재활용', color: '#2c8a6d',
    bin: '유리병류 수거함', examples: ['음료 유리병', '잼 병', '소주병'],
    steps: ['뚜껑을 분리해요.', '내용물을 비우고 헹궈요.', '깨지지 않게 조심히 넣어요.'],
    no: ['깨진 유리', '유리컵·도자기·거울'] },
  { id: 'paper', icon: '📦', name: '종이류', group: '재활용', color: '#a87a3d',
    bin: '종이류 수거함', examples: ['신문', '책', '택배 상자', '종이 박스'],
    steps: ['테이프·송장·스프링을 떼요.', '상자는 펼쳐 납작하게 만들어요.', '젖지 않게 종이류로 배출해요.'],
    no: ['영수증', '기름이나 음식물에 젖은 종이', '코팅된 종이'] },
  { id: 'carton', icon: '🥛', name: '종이팩', group: '재활용', color: '#4a7fb5',
    bin: '종이팩 전용 수거함', examples: ['우유팩', '주스팩'],
    steps: ['내용물을 비워요.', '물로 헹궈요.', '펼쳐서 말려요.', '종이팩 전용 수거함에 넣어요.'],
    no: ['종이류와 섞어서 버리기'] },
  { id: 'styro', icon: '🧊', name: '스티로폼', group: '재활용', color: '#6f8aa0',
    bin: '스티로폼 배출장소', examples: ['과일 포장 받침', '가전 포장 완충재'],
    steps: ['테이프와 송장을 떼요.', '음식물을 씻어 내요.', '스티로폼 배출장소에 넣어요.'],
    no: ['양념이 묻어 지워지지 않는 스티로폼'] },
  { id: 'food', icon: '🍎', name: '음식물쓰레기', group: '음식물·일반', color: '#5a9e32',
    bin: '음식물쓰레기 수거함', examples: ['과일 껍질', '채소 찌꺼기', '밥', '국물 없는 반찬'],
    steps: ['물기를 최대한 짜요.', '포장지·이쑤시개를 빼요.', '음식물 전용 용기에 담아 배출해요.'],
    no: ['뼈', '조개·달걀 껍데기', '딱딱한 씨앗'] },
  { id: 'general', icon: '🗑️', name: '일반쓰레기', group: '음식물·일반', color: '#6b6b6b',
    bin: '종량제봉투 (일반쓰레기)', examples: ['사용한 휴지', '영수증', '담배꽁초', '치킨 뼈', '조개껍데기'],
    steps: ['재활용할 수 없는지 한 번 더 확인해요.', '종량제봉투에 담아요.', '지정된 장소에 배출해요.'],
    no: ['재활용 가능한 깨끗한 포장재', '폐건전지·형광등'] },
  { id: 'special', icon: '🔋', name: '폐건전지·형광등', group: '특수', color: '#d1a21d',
    bin: '전용 수거함 (주민센터·아파트 수거함)', examples: ['폐건전지', '형광등'],
    steps: ['일반 쓰레기와 섞지 않아요.', '깨지지 않게 조심해요.', '전용 수거함에 넣어요.'],
    no: ['종량제봉투에 함께 버리기'] }
];

// 2. 퀴즈 문제: answer에는 wasteTypes의 id를 써요.
const quizItems = [
  { q: '사용한 휴지', answer: 'general' },
  { q: '깨끗이 헹군 우유팩', answer: 'carton' },
  { q: '라벨을 뗀 투명 생수병', answer: 'pet' },
  { q: '다 마신 음료 캔', answer: 'can' },
  { q: '치킨 뼈', answer: 'general' },
  { q: '과일 껍질', answer: 'food' },
  { q: '다 쓴 건전지', answer: 'special' },
  { q: '택배 상자(테이프 제거)', answer: 'paper' },
  { q: '과자 봉지', answer: 'vinyl' },
  { q: '과일 포장 스티로폼', answer: 'styro' }
];

// 3. 자주 쓰는 도구
const $ = id => document.getElementById(id);
const normalize = text => text.replace(/\s+/g, '').toLowerCase();
let currentGroup = '전체';
let currentSearch = '';

// 4. 필터 버튼 만들기
function renderFilters() {
  const groups = ['전체', ...new Set(wasteTypes.map(type => type.group))];
  const buttons = groups.map(group => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = group;
    button.setAttribute('aria-pressed', String(group === currentGroup));
    button.addEventListener('click', () => {
      currentGroup = group;
      renderFilters();
      renderCards();
    });
    return button;
  });
  $('filters').replaceChildren(...buttons);
}

// 5. 카드 만들기: 필터와 검색어에 맞는 종류만 보여요.
function matches(type) {
  const inGroup = currentGroup === '전체' || type.group === currentGroup;
  const words = normalize(type.name + type.examples.join('') + type.bin);
  const inSearch = currentSearch === '' || words.includes(currentSearch);
  return inGroup && inSearch;
}

function makeSpan(className, text) {
  const span = document.createElement('span');
  span.className = className;
  span.textContent = text;
  return span;
}

function renderCards() {
  const found = wasteTypes.filter(matches);
  const cards = found.map(type => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card';
    card.style.setProperty('--accent', type.color);
    card.append(
      makeSpan('icon', type.icon),
      makeSpan('name', type.name),
      makeSpan('where', '→ ' + type.bin),
      makeSpan('examples', type.examples.join(', '))
    );
    card.addEventListener('click', () => showDetail(type));
    return card;
  });
  $('card-list').replaceChildren(...cards);
  $('search-message').textContent = found.length === 0
    ? '찾는 결과가 없어요. 다른 이름으로 검색하거나 지자체 안내를 확인해 보세요.'
    : '';
}

// 6. 상세 설명 보여주기
function fillList(listId, items) {
  const rows = items.map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  });
  $(listId).replaceChildren(...rows);
}

function showDetail(type) {
  $('detail-title').textContent = type.icon + ' ' + type.name;
  $('detail-bin').textContent = '버리는 곳: ' + type.bin;
  fillList('detail-steps', type.steps);
  fillList('detail-no', type.no);
  $('detail').hidden = false;
  $('detail').focus();
  $('detail').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

$('close-detail').addEventListener('click', () => { $('detail').hidden = true; });

// 7. 검색: 글자를 입력할 때마다 카드가 바뀌어요.
$('search').addEventListener('input', event => {
  currentSearch = normalize(event.target.value);
  renderCards();
});
$('search-form').addEventListener('submit', event => event.preventDefault());

// 8. 퀴즈
let score = 0;
let asked = 0;
let currentQuiz = null;

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function nextQuestion() {
  currentQuiz = quizItems[Math.floor(Math.random() * quizItems.length)];
  const right = wasteTypes.find(type => type.id === currentQuiz.answer);
  const others = shuffle(wasteTypes.filter(type => type.id !== right.id)).slice(0, 3);
  const choices = shuffle([right, ...others]);

  $('quiz-question').textContent = '「' + currentQuiz.q + '」은(는) 어디에 버릴까요?';
  $('quiz-feedback').textContent = '';
  $('quiz-next').hidden = true;

  const buttons = choices.map(type => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = type.name;
    button.addEventListener('click', () => checkAnswer(button, type, right));
    return button;
  });
  $('quiz-options').replaceChildren(...buttons);
}

function checkAnswer(button, picked, right) {
  asked += 1;
  const isRight = picked.id === right.id;
  if (isRight) score += 1;
  for (const option of $('quiz-options').children) {
    option.disabled = true;
    if (option.textContent === right.name) option.classList.add('right');
  }
  if (!isRight) button.classList.add('wrong');
  $('quiz-feedback').textContent = isRight
    ? '정답! ' + right.bin + '에 버려요.'
    : '아쉬워요. 정답은 ' + right.name + ' (' + right.bin + ')예요.';
  $('quiz-score').textContent = '점수: ' + score + ' / ' + asked;
  $('quiz-next').hidden = false;
  $('quiz-next').focus();
}

$('quiz-next').addEventListener('click', nextQuestion);

// 9. 처음 화면 그리기
renderFilters();
renderCards();
$('quiz-score').textContent = '점수: 0 / 0';
nextQuestion();
