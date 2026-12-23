// 새 재주·변신·버릇과 거기서만 나오는 물건. 글과 숫자만 있다. 그림은 gear.js
export const JOBS2 = {
  office: { name: '사무', kid: '꼬마 사원', d: ['옆에 책상을 놓고 같이 일해요', '보너스 봉투를 받기 시작해요', '사무 달인. 귀한 것을 더 자주 받아요'] },
  dream: { name: '꿈 줍기', kid: '꼬마 꿈 수집가', d: ['둥둥 떠다니는 꿈을 그물로 잡아요', '무지개 꿈이 걸리기 시작해요', '꿈 줍기 달인. 귀한 꿈을 더 자주 잡아요'] },
  cloud: { name: '구름 치기', kid: '꼬마 구름 목동', d: ['지팡이로 작은 구름을 몰고 다녀요', '무지개 조각을 찾기 시작해요', '구름 치기 달인. 귀한 것을 더 자주 데려와요'] },
  detective: { name: '탐정', kid: '꼬마 탐정', d: ['돋보기를 들고 화면을 살펴요', '사라진 왕관을 쫓기 시작해요', '명탐정. 귀한 것을 더 자주 찾아내요'] },
}
export const COMBOS2 = {
  'cook+office': { id: 'pantry', name: '탕비실 요정', d: '없던 간식이 자꾸 생겨요' }, 'fish+office': { id: 'sales', name: '월척 영업왕', d: '큰 건을 낚아 와요' },
  'office+thief': { id: 'lupin', name: '월급 루팡', d: '일하는 척을 아주 잘해요' }, 'garden+office': { id: 'planter', name: '화분 과장', d: '책상마다 새싹을 키워요' },
  'dream+office': { id: 'napboss', name: '낮잠 부장', d: '회의 시간에도 꿈을 꿔요' }, 'cloud+office': { id: 'sage', name: '재택 신선', d: '구름 위에서 일해요' },
  'detective+office': { id: 'clockout', name: '칼퇴 수사반장', d: '여섯 시를 놓치지 않아요' }, 'cook+dream': { id: 'moonbaker', name: '달빵 장인', d: '달이 뜨면 빵을 구워요' },
  'dream+thief': { id: 'nightmare', name: '악몽 도둑', d: '나쁜 꿈만 몰래 가져가요' }, 'dream+fish': { id: 'moonfisher', name: '달빛 낚시꾼', d: '물에 뜬 달을 낚아요' },
  'dream+garden': { id: 'moonflower', name: '달맞이 정원사', d: '밤에만 피는 꽃을 돌봐요' }, 'cloud+dream': { id: 'starherd', name: '별똥별 목동', d: '잠 못 드는 양을 세어 줘요' },
  'cloud+fish': { id: 'rainship', name: '비구름 선장', d: '구름을 타고 비를 몰아요' }, 'cloud+cook': { id: 'candyman', name: '솜사탕 장수', d: '구름을 돌돌 말아 팔아요' },
  'cloud+garden': { id: 'rainfarm', name: '단비 농부', d: '목마른 꽃에 비를 뿌려요' }, 'cloud+thief': { id: 'fog', name: '안개 도둑', d: '안개처럼 왔다가 사라져요' },
  'cloud+detective': { id: 'weather', name: '날씨 박사', d: '내일 우산이 필요한지 알아요' }, 'detective+thief': { id: 'twoface', name: '두 얼굴 탐정', d: '자기가 숨긴 걸 자기가 찾아요' },
  'cook+detective': { id: 'recipe', name: '비밀 레시피 박사', d: '맛의 비밀을 밝혀내요' }, 'detective+fish': { id: 'explorer', name: '보물섬 탐험가', d: '지도에 없는 섬을 찾아요' },
  'detective+garden': { id: 'tracker', name: '발자국 박사', d: '누가 다녀갔는지 다 알아요' }, 'detective+dream': { id: 'oracle', name: '해몽가', d: '어젯밤 꿈을 풀어 줘요' },
}
export const TRAITS2 = {
  nose: { name: '보물 코', d: ['처음 보는 물건을 더 잘 찾아요', '처음 보는 물건을 훨씬 잘 찾아요'] }, owl: { name: '밤눈', d: ['밤에는 물건을 15% 더 자주 찾아요', '밤에는 물건을 30% 더 자주 찾아요'] },
  leave: { name: '칼퇴 본능', d: ['저녁 6시가 넘으면 물건마다 도토리 +2', '저녁 6시가 넘으면 물건마다 도토리 +4'] }, twin: { name: '두 손 가득', d: ['가끔 같은 물건을 두 개 들고 와요', '자주 같은 물건을 두 개 들고 와요'] },
  warm: { name: '붙임성', d: ['쓰다듬으면 더 빨리 친해져요', '쓰다듬으면 훨씬 빨리 친해져요'] }, belly: { name: '간식 배', d: ['하루에 간식을 한 번 더 먹어요', '하루에 간식을 두 번 더 먹어요'] },
}
export const FINDS3 = {
  snackbar: ['탕비실 과자', 'office', 0], clip: ['도망친 클립', 'office', 0], postit: ['하트 쪽지', 'office', 1], bonus: ['보너스 봉투', 'office', 3],
  starcandy: ['별사탕', 'dream', 0], dreamling: ['졸린 꿈', 'dream', 0], catcher: ['드림캐처', 'dream', 1], rainbowdream: ['무지개 꿈', 'dream', 3],
  cotton: ['솜사탕', 'cloud', 0], raindrop: ['통통 빗방울', 'cloud', 0], umbrella: ['작은 우산', 'cloud', 1], rainbow: ['무지개 조각', 'cloud', 3],
  donut: ['도넛', 'detective', 0], pawprint: ['수상한 발자국', 'detective', 0], oldkey: ['오래된 열쇠', 'detective', 1], lostcrown: ['사라진 왕관', 'detective', 3],
  latte: ['하트 라떼', 'pantry', 2], trophy: ['영업왕 트로피', 'sales', 2], goldpig: ['황금 저금통', 'lupin', 2], deskplant: ['책상 화분', 'planter', 1], eyemask: ['수면 안대', 'napboss', 1], cloudfan: ['구름 부채', 'sage', 2], sixclock: ['여섯 시 시계', 'clockout', 2],
  moonbread: ['달빵', 'moonbaker', 2], tinyghost: ['꼬마 악몽', 'nightmare', 2], moonfish: ['달물고기', 'moonfisher', 2], nightbloom: ['달맞이꽃', 'moonflower', 1], starsheep: ['별똥별 양', 'starherd', 2], cloudjar: ['구름 담은 병', 'rainship', 2], rainbowcandy: ['무지개 사탕', 'candyman', 1],
  sunflower: ['해바라기', 'rainfarm', 1], fogjar: ['안개 담은 병', 'fog', 2], suntemp: ['해님 온도계', 'weather', 1], twomask: ['두 얼굴 가면', 'twoface', 2], secretnote: ['비밀 레시피', 'recipe', 2], compass: ['나침반', 'explorer', 1], fossil: ['공룡 발자국', 'tracker', 2], crystal: ['수정 구슬', 'oracle', 2],
}
export const FOOD3 = ['snackbar', 'starcandy', 'cotton', 'donut', 'latte', 'moonbread', 'rainbowcandy'], EASY3 = ['snackbar', 'starcandy', 'cotton', 'donut']
export const TALK2 = { office: ['저도 일하는 중이에요', '이 메일은 내일 보내도 돼요', '우리 잠깐 쉬었다 해요'], dream: ['방금 좋은 꿈 하나 지나갔어요', '어젯밤 무슨 꿈 꿨어요?'], cloud: ['이 구름은 순해요', '구름아, 이쪽이야'], detective: ['흠, 여기 뭔가 있어요', '범인은 이 화면 안에 있어요'] }
export const LITTLE2 = {
  meeting: ['office', 'letter', '아주 짧은 회의', '회의 끝! 간식 먹기로 했어요', '혼자 회의를 했다. 만장일치로 간식을 먹기로 했다.'], stapler: ['office', null, '결재 도장', '쾅! 오늘도 잘했어요 도장이에요', '집사에게 참 잘했어요 도장을 찍어 줬다.'],
  sheepcount: ['dream', null, '양 백 마리', '양을 세다가 제가 먼저 잠들었어요', '양을 백 마리 세려다 일곱 마리에서 잠들었다.', 1], softdream: ['dream', 'star', '폭신한 꿈', '폭신한 꿈을 하나 잡았어요', '폭신한 꿈을 잡았다. 놓아 주니 웃으며 날아갔다.'],
  cloudnap: ['cloud', null, '구름의 낮잠', '쉿, 구름이 자고 있어요', '구름이 내 옆에서 낮잠을 잤다. 비를 조금 흘렸다.'], tinyrain: ['cloud', 'snail', '손바닥만 한 비', '여기만 비가 와요', '딱 한 뼘만큼 비가 왔다. 달팽이가 좋아했다.'],
  casesnack: ['detective', null, '사라진 간식 사건', '간식이 사라졌어요! ...제가 먹었네요', '사라진 간식 사건을 풀었다. 범인은 나였다.'], cluebug: ['detective', 'ladybug', '말 없는 목격자', '무당벌레가 다 봤대요', '무당벌레에게 물어봤다. 끝까지 말하지 않았다.'],
}
/** 처음부터 고를 수 있는 동물. 나머지는 만나야 알게 된다 */
export const START = ['cat', 'dog', 'rabbit', 'hamster', 'chick', 'fox', 'maltese', 'shiba', 'corgi', 'poodle', 'retriever', 'cheese', 'tuxedo', 'calico', 'russian']
