// 나들이. 펫이 다른 곳으로 걸어가면 바닥과 소품, 분위기가 그곳 것으로 바뀐다. 값도 벌도 없고, 30분쯤 놀다가 스스로 돌아온다
export const STAY = 30 * 6e4, SOON = 2 * 6e4, DAILY = 3
const FAR = 4e12
/** n: 이름, to: 「○○로」, d: 메뉴에 보이는 한 줄, got: 주워 올 수 있는 것, at: 소품과 자리(0~1), in·idle·out: 펫이 하는 말 */
export const PLACES = {
  forest: {
    n: '숲', to: '숲으로', d: '나무 냄새', got: ['leaf', 'feather', 'chestnut', 'mushroom'], at: [['tree', .08], ['stump', .27], ['shroom', .45], ['log', .88]],
    in: ['숲이에요! 나무 냄새가 나요', '우와, 나무가 엄청 커요', '새소리가 들려요. 쉿!'],
    idle: ['버섯은 눈으로만 볼게요', '나뭇잎이 바스락거려요', '여기서 숨바꼭질하면 못 찾겠죠?', '다람쥐가 지나간 것 같아요', '흙냄새가 좋아요', '통나무 속이 궁금해요'],
    out: ['숲에서 잘 놀고 왔어요', '발에 나뭇잎이 붙어 왔어요'],
  },
  beach: {
    n: '바닷가', to: '바닷가로', d: '파도 소리', got: ['shell', 'stone'], at: [['palm', .08], ['parasol', .27], ['castle', .45], ['tube', .88]],
    in: ['바다다! 파도가 와요', '모래가 따끈따끈해요', '우와, 끝이 안 보여요'],
    idle: ['파도가 발을 간질여요', '모래성은 제가 지킬게요', '게가 옆으로만 걸어요. 신기해요', '짭짤한 냄새가 나요', '조개껍데기에서 바다 소리가 나요', '튜브 타고 둥둥 떠 보고 싶어요'],
    out: ['바닷가에서 잘 놀고 왔어요', '털에 모래가 잔뜩 묻었어요'],
  },
  cave: {
    n: '동굴', to: '동굴로', d: '반짝이는 돌', got: ['stone', 'stardust'], at: [['crystal', .08], ['torch', .27], ['chest', .45], ['pool', .88]],
    in: ['동굴이에요. 조금 어둡지만 괜찮아요', '우와, 돌이 반짝반짝해요', '목소리가 울려요. 아아~'],
    idle: ['똑, 똑. 물방울 소리예요', '저 반짝이는 건 보석일까요?', '박쥐가 자고 있어요. 조용히 해요', '여기는 시원해요', '보물 상자에 뭐가 들었을까요?', '횃불 옆은 따뜻해요'],
    out: ['동굴 탐험 다녀왔어요', '반짝이는 걸 실컷 봤어요'],
  },
}
const has = k => typeof k === 'string' && Object.hasOwn(PLACES, k), fin = v => Number.isFinite(v) && v >= 0 && v <= FAR
/** 저장에서 읽은 것을 믿을 수 있는 모양으로. k가 빈 글자면 집에 있다(오늘 주운 수만 기억한다) */
export const cleanPlace = p => p && typeof p === 'object' && (p.k === '' || has(p.k)) && fin(p.at) && fin(p.till) && p.till - p.at <= STAY
  ? { k: p.k, at: p.at, till: p.till, got: p.got ? 1 : 0, day: typeof p.day === 'string' && /^\d{4}-\d{1,2}-\d{1,2}$/.test(p.day) ? p.day : '', n: Number.isInteger(p.n) && p.n >= 0 && p.n <= DAILY ? p.n : 0 } : null
/** 지금 가 있는 곳. 집이면 null. 알일 때와 돌아올 때가 지났을 때도 집이다 */
export const placeOf = (s, now) => { const p = s?.place; return p && has(p.k) && now < p.till && !s.egg ? p.k : null }
/** 돌아올 때까지 남은 분(올림) */
export const placeLeft = (s, now) => placeOf(s, now) ? Math.max(1, Math.ceil((s.place.till - now) / 6e4)) : 0
