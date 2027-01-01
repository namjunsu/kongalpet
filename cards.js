import { worn } from './wardrobe.js'
// 반짝이 카드. 뽑는 것이 아니라 함께한 순간이 남는 기념이다. 그 아이와 오래 지낼수록 카드가 더 반짝인다.
const C = (n, hint, bg, x, d, f, o = {}) => ({ n, hint, bg, x, d, f, ...o })
/** 아이마다 한 장씩: 이름, 귀띔, 배경, 배경에서 자를 자리, 뒷면 글, 때가 됐나. st 그때 모습, it 옆에 놓인 것, late 며칠째 일인가 */
export const CARD = {
  meet: C('처음 만난 날', '처음 만난 날', 'field-day', 70, '작은 콩알 하나가 왔어요. 여기까지 오는 데 아주 오래 걸렸대요.', () => 1, { st: 0, late: 1 }),
  face: C('짠, 저였어요', '콩알이 누구인지 알게 된 날', 'yard-day', 60, '귀가 나오고 꼬리가 나왔어요. 제일 먼저 집사를 봤어요.', s => s.stage >= 2, { st: 2 }),
  slow: C('차근차근', '우유로 건너뛰지 않고 어른이 된 날', 'room-day', 60, '하루하루 다 기억나요. 콩알이던 날도, 귀가 나온 날도요.', s => s.stage >= 3 && !(s.up > 0), { st: 1 }),
  week: C('일주일', '함께 7일', 'room-day', 24, '이제 발소리만 들어도 알아요. 우리 집 사람이에요.', s => s.days >= 7, { late: 7 }),
  form: C('변신!', '두 재주가 만난 날', 'path-dusk', 80, '거울을 세 번 봤어요. 세 번 다 멋있었어요.', (s, X) => !!X.combo, { it: 'stardust' }),
  grown: C('다 자란 날', '다 자란 날', 'yard-dusk', 70, '이만큼 컸어요. 그래도 무릎에는 올라갈 거예요.', s => s.stage >= 5),
  month: C('한 달', '함께 30일', 'field-day', 20, '한 달 동안 제일 많이 한 일은 기다리기, 제일 좋았던 일은 만나기.', s => s.days >= 30, { late: 30, it: 'clover' }),
  best: C('단짝', '「단짝이에요」가 된 날', 'room-dusk', 60, '비밀인데요, 자는 척하면서 옆에 있던 거예요.', (s, X) => X.bond >= 5),
  heart: C('마음씨', '어떤 마음으로 자랐는지 보이는 날', 'path-dusk', 20, '집사가 대해 준 대로 자랐어요. 거울 같은 거예요.', (s, X) => !!X.lean, { it: 'leaf' }),
  hundred: C('백 일', '함께 100일', 'field-night', 80, '별을 백 개까지 셌어요. 백한 번째도 같이 셀 거죠?', s => s.days >= 100, { late: 100, it: 'moonbit' }),
  two00: C('이백 일', '함께 200일', 'shelter-dusk', 60, '계절이 바뀌어도 자리는 안 바뀌었어요. 집사 옆자리요.', s => s.days >= 200, { late: 200 }),
  year: C('일 년', '함께 365일', 'field-night', 20, '한 바퀴를 다 돌았는데 처음 자리예요. 그래서 좋아요.', s => s.days >= 365, { late: 365, it: 'stardust' }),
  again: C('다시 만난 날', '두고 온 아이가 다 나은 날', 'shelter-snow', 60, '늦어도 괜찮아요. 왔잖아요. 저는 그거면 돼요.', s => s.healed > 0, { it: 'feather' }),
}
/** 우리 집에 한 장씩. 계절은 해마다 새로 생긴다 */
export const CARD2 = {
  spring: C('봄', '봄에 만나면', 'yard-day', 100, '꽃잎이 코에 앉아서 숨을 참았어요.', (s, X) => X.season === 'spring', { yr: 1 }),
  summer: C('여름', '여름에 만나면', 'field-day', 120, '그늘 하나를 둘이 나눠 앉았어요.', (s, X) => X.season === 'summer', { yr: 1 }),
  fall: C('가을', '가을에 만나면', 'path-dusk', 130, '낙엽은 밟으라고 떨어지는 거래요. 바삭.', (s, X) => X.season === 'fall', { yr: 1, it: 'leaf' }),
  winter: C('겨울', '겨울에 만나면', 'alley-snow', 20, '발자국이 두 줄 생겼어요. 나란히요.', (s, X) => X.season === 'winter', { yr: 1 }),
  visit: C('첫 나들이', '친구네 처음 놀러 간 날', 'road-day-car', 110, '친구네 집은 냄새가 달랐어요. 그래도 우리 집이 제일이에요.', s => s.pals.some(p => p.went > 0)),
  guest: C('첫 손님', '친구 펫이 처음 온 날', 'yard-dusk', 20, '제일 아끼는 방석을 내줬어요. 반만요.', s => s.pals.some(p => p.came > 0)),
  focus: C('같이 집중', '열 번 같이 집중하면', 'room-night', 60, '아무 말도 안 했는데 제일 많이 가까워진 시간이에요.', s => s.focused >= 10),
  care: C('챙겨 주는 사이', '알림을 열 번 같이 해내면', 'room-day', 100, '집사는 저를 챙기고, 저는 집사를 챙겨요.', s => (s.rout ?? []).reduce((a, q) => a + q.c, 0) >= 10, { it: 'rice' }),
  three: C('셋이서', '셋이 같이 살면', 'shelter-day', 60, '좁아졌는데 따뜻해졌어요.', (s, X) => X.home >= 3),
  dish: C('첫 요리', '처음 요리한 날', 'room-day', 60, '조금 탔는데 제일 맛있었어요. 집사가 만든 거니까요.', (s, X) => X.dish > 0, { it: 'omurice' }),
  night: C('늦은 밤', '자정이 지나 만나면', 'alley-night', 60, '아직 안 자요? 그럼 저도 조금만 더요.', (s, X) => X.hour < 4, { it: 'moonbit' }),
}
export const CMAX = 200, SHINE = [[0, '종이'], [30, '반짝'], [60, '은빛'], [100, '금빛'], [365, '무지개']], LK = ['coat', 'mark', 'collar', 'hat', 'acc', 'suit']
export const cardOf = id => CARD[id] ?? CARD2[id]
export const shine = d => SHINE.findLastIndex(q => d >= q[0])
const yearOf = t => { const d = new Date(t); return d.getFullYear() + (d.getMonth() === 11 ? 1 : 0) } // 십이월은 다음 해 겨울과 한 장
export const cardKey = c => CARD[c.id] ? c.id + c.pid : c.id + (c.y || '')
/** 지금 모습을 적어 둔다. faceOf로 되돌린다 */
export const faceNow = (s, st = s.stage) => ({ n: s.name, p: s.pet, r: s.rare ?? 0, st, j: st < 3 ? {} : { ...s.jobs }, k: LK.map(k => s.look[k] ?? 0), w: worn(s.look) })
/** 새로 생긴 카드를 넣는다. 이미 한참 지난 날의 것은 날짜를 비운다 */
export function snap(s, now, X) {
  if (s.egg || s.cards.length >= CMAX) return []; const has = new Set(s.cards.map(cardKey)), got = []
  for (const L of [CARD, CARD2]) for (const id in L) {
    const c = L[id], y = c.yr ? yearOf(now) : 0; if (has.has(cardKey({ id, pid: s.pid, y })) || !c.f(s, X) || s.cards.length >= CMAX) continue
    const st = c.st ?? s.stage, old = c.late ? s.days > c.late + 1 : c.st != null && s.stage > c.st + 1
    s.cards.push({ id, y, pid: s.pid, ...faceNow(s, st), d: c.late ?? s.days, t: old ? 0 : now }); got.push(id)
  }
  if (!got.length) return []; s.cardNew = Math.min(99, (s.cardNew ?? 0) + got.length); return [{ k: 'card', id: got[0], n: got.length }]
}
/** 그 아이와 지금까지 함께한 날. 떠난 아이는 카드에 적힌 날까지 */
export const daysOf = (s, c) => s.pid === c.pid ? s.days : Math.max(c.d, s.pets.find(p => p.pid === c.pid)?.days ?? 0)
/** 카드 속 모습 */
export const faceOf = c => ({ pet: c.p, stage: c.st, rare: c.r, jobs: c.j, look: { ...Object.fromEntries(LK.map((k, i) => [k, c.k[i]])), ...c.w } })
/** 밖에서 온 카드 검사. X: 아는 펫·재주·꾸미기인지 보는 것 */
export function cleanFace(c, X) { const n = (v, hi) => Number.isFinite(v) ? Math.min(hi, Math.max(0, Math.floor(v))) : 0; return X.pet(c.p) ? { n: String(c.n ?? '').slice(0, 8), p: c.p, r: n(c.r, 3), st: n(c.st, 5), j: X.jobs(c.j), k: X.look(c.k), w: X.worn(c.w) } : null }
export function cleanCards(b, s, X) {
  const n = (v, hi) => Number.isFinite(v) ? Math.min(hi, Math.max(0, Math.floor(v))) : 0, seen = new Set(), L = Array.isArray(s.cards) ? s.cards.slice(0, CMAX) : []
  b.cards = L.map(c => { if (!c || typeof c.id !== 'string' || !(Object.hasOwn(CARD, c.id) || Object.hasOwn(CARD2, c.id)) || !X.pet(c.p) || typeof c.pid !== 'string' || !/^[\w-]{1,40}$/.test(c.pid)) return null
    const o = { id: c.id, y: cardOf(c.id).yr ? n(c.y, 9999) : 0, pid: c.pid, ...cleanFace(c, X), d: n(c.d, 9999), t: n(c.t, 4e12) }, k = cardKey(o); return seen.has(k) ? null : (seen.add(k), o) }).filter(Boolean)
  b.cardNew = Math.min(b.cards.length, n(s.cardNew, 99))
}
