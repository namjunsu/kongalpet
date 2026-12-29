// 한 뼘 마을: 작은 섬에 타일을 하나씩 놓아 마을을 만든다. 규칙과 숫자만 있다(화면은 villui.js)
// 점수는 「지금 섬의 값」이다. 타일마다 이웃을 보고 값이 정해지고, 새로 놓으면 이웃의 값도 같이 오른다
export const BW = 6, BH = 6, N = BW * BH, HAND = 3
/** 타일: [이름, 한 줄 규칙] */
export const KIND = {
  h: ['집', '서로 다른 이웃마다 +1'], t: ['숲', '붙어 있는 숲마다 +1'], f: ['밭', '물가면 +2, 붙은 밭마다 +1'], w: ['연못', '붙어 있는 연못마다 +1'],
  g: ['꽃밭', '붙은 집마다 +1, 물가면 +1'], s: ['붕어빵 가게', '둘레 여덟 칸의 집마다 +2'],
  m: ['풍차', '둘레 여덟 칸의 밭마다 +2'], c: ['시계탑', '같은 줄(가로·세로)의 집마다 +1'], p: ['동상', '둘레 여덟 칸의 서로 다른 것마다 +2'], r: ['바위', '']
}
export const SPECIAL = ['m', 'c', 'p'], BAG = { h: 9, t: 7, f: 5, w: 3, g: 4, s: 2 }
/** 주민의 부탁: [이름, 설명, 덤] */
export const QUEST = {
  forest: ['깊은 숲', '숲 다섯 칸을 한 덩어리로', 8], lake: ['큰 연못', '연못 세 칸을 한 덩어리로', 6], cozy: ['살기 좋은 집', '집 한 채의 네 이웃이 모두 다르게', 7],
  market: ['줄 서는 가게', '가게 하나 둘레에 집 다섯 채', 8], farm: ['물 댄 밭', '밭 네 칸을 한 덩어리로, 물가에', 7], row: ['골목', '한 줄에 집 네 채', 6]
}
export const STARS = [92, 112, 128]
export const stars = n => STARS.filter(v => n >= v).length
const X = c => c % BW, Y = c => c / BW | 0, at = (x, y) => x < 0 || y < 0 || x >= BW || y >= BH ? -1 : y * BW + x
export const near4 = c => [at(X(c), Y(c) - 1), at(X(c) + 1, Y(c)), at(X(c), Y(c) + 1), at(X(c) - 1, Y(c))].filter(v => v >= 0)
export const near8 = c => { const L = []; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) if (i || j) { const v = at(X(c) + i, Y(c) + j); if (v >= 0) L.push(v) } return L }
const N4 = Array.from({ length: N }, (_, c) => near4(c)), N8 = Array.from({ length: N }, (_, c) => near8(c))
/** 한 칸의 값 */
export function worth(b, c) {
  const k = b[c]; if (!k || k === 'r') return 0; const A = N4[c].map(v => b[v]), R = N8[c].map(v => b[v]), n = (L, q) => L.filter(v => v === q).length
  if (k === 'h') return 1 + new Set(A.filter(v => v && v !== 'h' && v !== 'r').map(v => SPECIAL.includes(v) ? 'x' : v)).size
  if (k === 't') return 1 + n(A, 't')
  if (k === 'f') return 1 + (A.includes('w') ? 2 : 0) + n(A, 'f')
  if (k === 'w') return 1 + n(A, 'w')
  if (k === 'g') return 1 + n(A, 'h') + (A.includes('w') ? 1 : 0)
  if (k === 's') return 2 * n(R, 'h')
  if (k === 'm') return 2 * n(R, 'f')
  if (k === 'c') return b.filter((v, i) => v === 'h' && i !== c && (X(i) === X(c) || Y(i) === Y(c))).length
  if (k === 'p') return 2 * new Set(R.filter(v => v && v !== 'r')).size
  return 0
}
/** 같은 것끼리 붙은 덩어리들 */
export function groups(b, k) { const seen = new Set, G = []; for (let c = 0; c < N; c++) if (b[c] === k && !seen.has(c)) { const g = [c]; seen.add(c); for (let i = 0; i < g.length; i++) for (const v of N4[g[i]]) if (b[v] === k && !seen.has(v)) { seen.add(v); g.push(v) } G.push(g) } return G }
const MET = {
  forest: b => groups(b, 't').some(g => g.length >= 5), lake: b => groups(b, 'w').some(g => g.length >= 3),
  cozy: b => b.some((k, c) => k === 'h' && N4[c].length === 4 && new Set(N4[c].map(v => b[v])).size === 4 && N4[c].every(v => b[v] && b[v] !== 'h' && b[v] !== 'r')),
  market: b => b.some((k, c) => k === 's' && N8[c].filter(v => b[v] === 'h').length >= 5),
  farm: b => groups(b, 'f').some(g => g.length >= 4 && g.some(c => N4[c].some(v => b[v] === 'w'))),
  row: b => { for (let i = 0; i < BW; i++) { let a = 0, d = 0; for (let j = 0; j < BW; j++) { if (b[at(j, i)] === 'h') a++; if (b[at(i, j)] === 'h') d++ } if (a >= 4 || d >= 4) return true } return false }
}
/** 섬 전체의 값: { n, per[칸], met[부탁] } */
export function total(S, b = S.b) { const per = b.map((_, c) => worth(b, c)), met = S.q.map(id => MET[id](b) ? 1 : 0); return { n: per.reduce((a, v) => a + v, 0) + S.q.reduce((a, id, i) => a + (met[i] ? QUEST[id][2] : 0), 0), per, met } }
const pick = (L, rnd) => L.splice(Math.floor(rnd() * L.length), 1)[0]
export function newVill(rnd = Math.random) {
  const b = Array(N).fill(''), free = b.map((_, i) => i)
  // 바위 셋은 서로 떨어져 있고, 연못 하나가 처음부터 있다
  for (let i = 0; i < 3; i++) { const ok = free.filter(c => N8[c].every(v => b[v] !== 'r')); const c = ok[Math.floor(rnd() * ok.length)]; b[c] = 'r'; free.splice(free.indexOf(c), 1) }
  { const ok = free.filter(c => N4[c].length === 4 && N4[c].every(v => !b[v])), c = (ok.length ? ok : free)[Math.floor(rnd() * (ok.length || free.length))]; b[c] = 'w'; free.splice(free.indexOf(c), 1) }
  const sp = [...SPECIAL]; pick(sp, rnd); const src = [...Object.entries(BAG).flatMap(([k, n]) => Array(n).fill(k)), ...sp], bag = []; while (src.length) bag.push(pick(src, rnd))
  const ql = Object.keys(QUEST), q = [pick(ql, rnd), pick(ql, rnd)], S = { b, bag, hand: bag.splice(0, HAND), q, n: 0, turn: 0, over: 0, ev: [] }; S.n = total(S).n; return S
}
/** 손의 i번째를 c에 놓으면: { ok, d(늘어나는 점수), parts[[칸, 늘어난 값]], q[새로 이룬 부탁] } */
export function peek(S, i, c) {
  const k = S.hand[i]; if (S.over || !k || !(c >= 0 && c < N) || S.b[c]) return { ok: false, d: 0, parts: [], q: [] }
  const A = total(S), b = [...S.b]; b[c] = k; const B = total(S, b)
  return { ok: true, d: B.n - A.n, parts: B.per.map((v, j) => [j, v - A.per[j]]).filter(([, v]) => v), q: S.q.filter((_, j) => B.met[j] && !A.met[j]) }
}
export function put(S, i, c) {
  const P = peek(S, i, c); if (!P.ok) return false; const k = S.hand[i]; S.b[c] = k; S.hand.splice(i, 1); if (S.bag.length) S.hand.push(S.bag.shift()); S.turn++; S.n += P.d
  S.ev.push(['put', c, k, P.d, P.parts]); for (const id of P.q) S.ev.push(['quest', id, QUEST[id][2]])
  if (!S.hand.length || !S.b.includes('')) { S.over = 1; S.ev.push(['over', S.n, stars(S.n)]) } return true
}
/** 종류별 점수(끝난 뒤 보여 줄 것) */
export function tally(S) { const T = total(S), o = {}; S.b.forEach((k, c) => { if (k && k !== 'r') { o[k] ??= [0, 0]; o[k][0]++; o[k][1] += T.per[c] } }); return { by: o, met: T.met, n: T.n } }
export const pack = S => ({ b: S.b.join(','), bag: S.bag.join(''), hand: S.hand.join(''), q: S.q, turn: S.turn })
export function unpack(o) {
  try { const b = String(o.b).split(','), bag = [...String(o.bag)], hand = [...String(o.hand)], ok = k => Object.hasOwn(KIND, k)
    if (b.length !== N || !b.every(k => k === '' || ok(k)) || ![...bag, ...hand].every(k => ok(k) && k !== 'r') || hand.length > HAND || !hand.length || !Array.isArray(o.q) || o.q.length !== 2 || !o.q.every(id => Object.hasOwn(QUEST, id)) || !b.includes('')) return null
    const S = { b, bag, hand, q: [...o.q], n: 0, turn: o.turn | 0, over: 0, ev: [] }; S.n = total(S).n; return S } catch { return null }
}
