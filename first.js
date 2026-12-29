// 첫 일주일의 이야기: 열쇠와 상자. PC에서 하루에 하나씩, 앞에서 고른 것이 뒤로 이어진다. 못 온 날은 기다리고, 안 골라도 잃는 것은 없다
// d 함께한 며칠째부터, hi 시작하는 말, n·t 카드의 제목과 글, a 고를 것 둘, r 고른 뒤의 말, w 한 장에 남는 줄, nut 도토리
export const FST = [
  { k: 'key', d: 2, hi: '잠깐만요. 바닥에 뭐가 있어요', n: '오래된 열쇠', t: '바닥을 팠더니 열쇠가 나왔어요. 맞는 문은 없어요. 아직은요', a: ['목에 걸어 주기', '도로 묻기'], r: ['제가 갖고 있을게요. 저한테 맡겨도 되나 싶지만요', '잘 묻었어요. 어디였는지는 벌써 까먹었어요'], w: ['열쇠를 주워 목에 걸었다', '열쇠를 주워 도로 묻었다'], nut: [0, 0] },
  { k: 'box', d: 4, hi: '달팽이 택배예요. 당일 배송이래요', n: '이름 없는 택배', t: '받는 사람 칸에 「여기」라고만 적혀 있어요. 열쇠 구멍도 있고요', a: ['일단 맡아 두기', '흔들어 보기'], r: ['보관료라면서 도토리 5개를 두고 갔어요. 계산은 정확하네요', '안에서 「살살요」 했어요. 저는 못 들은 걸로 할게요'], w: ['시킨 적 없는 택배를 맡았다', '시킨 적 없는 택배를 흔들었다'], nut: [5, 0] },
  { k: 'post', d: 5, hi: '이 상자, 누가 보냈을까요?', n: '보낸 사람', t: '밑에 주소가 반쯤 남아 있어요. 제가 가 볼까요?', a: ['다녀와', '여기서 같이 보기'], r: ['주소대로 갔더니 우리 집이 나왔어요. 한 바퀴 돌았네요', '글씨가 저랑 똑같아요. 저는 글씨를 못 쓰는데요'], w: ['보낸 사람을 찾다 집으로 왔다', '보낸 사람 글씨가 내 글씨였다'], nut: [0, 0] },
  { k: 'ptl', d: 6, hi: '누가 상자를 지키러 왔어요', n: '작은 순찰대', t: '화면 구석 하나만 빌려주면 밤새 지켜 준대요. 월급은 됐대요', a: ['구석 빌려주기', '마음만 받기'], r: ['오른쪽 구석에서 일 시작했어요. 저 대신 바빠 보여서 좋네요', '마음은 무거워서 놓고 간대요. 열어 보니 도토리 5개예요'], w: ['순찰대에게 구석을 빌려줬다', '순찰대의 마음만 받았다'], nut: [0, 5] },
  { k: 'open', d: 7, hi: '오늘은 열릴 것 같아요. 감이에요', n: '보낸 사람: 저', t: '일주일 동안 있었던 일이 적혀 있어요. 착불이래요', a: ['펼쳐 보기', '나중에 보기'], r: ['제가 쓴 거 맞네요. 오타까지 저예요', '도감의 일기에 끼워 뒀어요. 착불은 제가 냈어요'], w: ['상자를 열었다', '상자를 열었다'], nut: [0, 0] },
]
/** 순찰대를 벌써 켜 둔 사람에게는 인사만 하고 간다 */
export const PTL2 = { t: '벌써 구석에서 일하고 있어요. 상자도 같이 봐 준대요', a: ['고생한다고 하기', '간식 쥐여 주기'], r: ['고개를 끄덕였어요. 셋이 동시에요', '근무 중이라 안 된다면서 다 먹었어요'], w: ['순찰대가 상자를 봐 줬다', '순찰대에게 간식을 줬다'], nut: [0, 0] }
/** 상자를 눌렀을 때. 몇째 이야기까지 했는지에 따라 */
export const KNOCK = { 2: '귀를 대 봤는데 조용해요. 너무 조용해요', 3: '보낸 사람을 알 것도 같고요. 말하면 안 될 것 같고요', 4: '열쇠 구멍에 바람을 불었더니 재채기를 했어요. 제가요' }
export const NEW = 7, fst0 = () => ({ n: 0, d: '', c: [], a: [], t: 0 })
/** 예전 저장에는 이 칸이 없다. 아직 첫 일주일인 사람만 새로 시작하고, 오래 지낸 사람에게는 나오지 않는다 */
export const cleanFst = (q, days, pets) => {
  if (q === undefined) return days <= NEW && !pets ? fst0() : null
  if (!q || typeof q !== 'object' || Array.isArray(q)) return null; const n = Number.isInteger(q.n) && q.n >= 0 ? Math.min(q.n, FST.length) : 0
  const day = v => Number.isInteger(v) && v > 0 && v < 1e4 ? v : 0; return { n, a: Array.from({ length: n }, (_, i) => day(q.a?.[i]) || FST[i].d), t: day(q.t), d: typeof q.d === 'string' && /^\d{4}-\d{1,2}-\d{1,2}$/.test(q.d) ? q.d : '', c: Array.from({ length: n }, (_, i) => Number.isInteger(q.c?.[i]) && q.c[i] >= 0 && q.c[i] < 4 ? q.c[i] : 0) }
}
/** 둘 중 더 나아간 것 */
export const joinFst = (a, b) => !a ? b ?? null : !b ? a : a.n > b.n ? a : b
/** 오늘 할 이야기. 하루에 하나. c의 2·3은 순찰대를 이미 켜 둔 사람의 답이다 */
export function firstNow(s) { const q = s.fst, c = q && FST[q.n]; if (!c || s.egg || s.tips.how < 9 || s.days < c.d || q.d === s.today.day) return null; return c.k === 'ptl' && s.opt.ptl ? { ...c, ...PTL2, on: 2 } : { ...c, on: 0 } }
/** 골랐다 */
export function firstDo(s, k, i) { const c = firstNow(s); if (!c || c.k !== k || i !== 0 && i !== 1) return null; const q = s.fst; q.c.push(i + c.on); q.a.push(s.days); q.n++; q.d = s.today.day; const a = c.nut[i]; s.acorn += a; return { k: 'fst', id: k, i, a, on: c.on } }
/** 한 장에 적을 줄들: [며칠째, 그림, 글] */
export function firstLog(s, trait) {
  const q = s.fst; if (!q) return []; const L = q.c.map((c, i) => { const f = FST[i]; return [q.a[i], f.k, (c > 1 ? PTL2 : f).w[c % 2]] }); if (trait) L.push([q.t || 3, 'trait', trait]); return [[1, 'meet', `${s.name}, 처음 만났다`], ...L].sort((a, b) => a[0] - b[0])
}
/** 첫 버릇의 까닭: 그동안 가장 많이 해 준 일부터 [버릇, 까닭]. 버릇이 하나라도 있으면 빈칸 */
export function whyTrait(s) {
  if (Object.keys(s.traits ?? {}).length) return []; const m = s.mind ?? {}, ate = Object.values(m.ate ?? {}).reduce((a, b) => a + b, 0)
  return [['warm', (s.petted ?? 0) / 12, '자주 쓰다듬어 줘서'], ['belly', ate / 3, '간식을 잘 챙겨 줘서'], ['busy', s.focused ?? 0, '같이 집중해 줘서'], ['owl', m.late ? 1 : 0, '밤늦게 같이 있어서']].filter(q => q[1] >= 1).sort((a, b) => b[1] - a[1]).map(q => [q[0], q[2]])
}
