// 한 뼘 마을: 작은 섬에 타일을 하나씩 놓아 마을을 만든다. 규칙과 숫자만 있다(화면은 villui.js)
// 점수는 「지금 섬의 값」이다. 타일마다 이웃을 보고 값이 정해지고, 새로 놓으면 이웃의 값도 같이 오른다
export const BW = 6, BH = 6, N = BW * BH, HAND = 3
/** 타일: [이름, 한 줄 규칙] */
export const KIND = {
  h: ['집', '서로 다른 이웃마다 +1'], t: ['숲', '붙어 있는 숲마다 +1'], f: ['밭', '물가면 +2, 붙은 밭마다 +1'], w: ['연못', '붙어 있는 연못마다 +1'],
  g: ['꽃밭', '붙은 집마다 +1, 물가면 +1'], s: ['붕어빵 가게', '둘레 여덟 칸의 집마다 +2'],
  m: ['풍차', '둘레 여덟 칸의 밭마다 +2'], c: ['시계탑', '같은 줄(가로·세로)의 집마다 +1'], p: ['동상', '둘레 여덟 칸의 서로 다른 것마다 +2'],
  k: ['등대', '같은 줄(가로·세로)의 물마다 +1, 섬 가장자리면 +2'], a: ['채석장', '둘레 여덟 칸의 바위마다 +3'], l: ['오두막', '붙은 숲마다 +2'], r: ['바위', '']
}
export const SPECIAL = ['m', 'c', 'p'], BAG = { h: 9, t: 7, f: 5, w: 3, g: 4, s: 2 }
/** 주민의 부탁: [이름, 설명, 덤] */
export const QUEST = {
  forest: ['깊은 숲', '숲 다섯 칸을 한 덩어리로', 8], lake: ['큰 연못', '연못 세 칸을 한 덩어리로', 6], cozy: ['살기 좋은 집', '집 한 채의 네 이웃이 모두 다르게', 7],
  market: ['줄 서는 가게', '가게 하나 둘레에 집 다섯 채', 8], farm: ['물 댄 밭', '밭 네 칸을 한 덩어리로, 물가에', 7], row: ['골목', '한 줄에 집 네 채', 6],
  bank: ['강가 마을', '물가에 집 다섯 채', 8], garden: ['꽃길', '꽃밭 네 칸을 한 덩어리로', 7], quarry: ['돌 캐는 곳', '채석장 하나 둘레에 바위 셋', 7], cabin: ['숲속 오두막', '오두막 하나에 숲 셋이 붙게', 7]
}
/** 섬: 별을 모으면 다음 섬이 열린다. bag 타일 장 수, sp 특별한 것 몇 가지, rock 바위 수, stars 별 기준, q 나올 수 있는 부탁 */
export const ISLE = {
  first: { name: '첫 섬', d: '처음 닿은 작은 섬이에요', need: 0, bag: { h: 9, t: 7, f: 5, w: 3, g: 4, s: 2 }, sp: 2, rock: 3, stars: [92, 112, 128], q: ['forest', 'lake', 'cozy', 'market', 'farm', 'row'] },
  river: { name: '강이 흐르는 섬', d: '등대는 물과 같은 줄에 세워요', need: 2, bag: { h: 9, t: 5, f: 5, g: 4, s: 1, k: 2 }, sp: 1, rock: 2, river: 1, stars: [94, 114, 130], q: ['forest', 'bank', 'farm', 'row', 'market', 'garden'] },
  rock: { name: '돌이 많은 섬', d: '채석장은 바위 곁에 세워요', need: 4, bag: { h: 8, t: 6, f: 3, w: 3, g: 3, s: 1, a: 2 }, sp: 1, rock: 8, stars: [72, 90, 105], q: ['quarry', 'lake', 'row', 'market', 'forest', 'garden'] },
  wood: { name: '숲이 깊은 섬', d: '오두막은 숲에 붙여 지어요', need: 6, bag: { h: 8, t: 2, f: 4, w: 3, g: 4, s: 1, l: 3 }, sp: 2, rock: 2, wood: 2, stars: [90, 110, 126], q: ['cabin', 'lake', 'cozy', 'row', 'farm', 'garden'] }
}
export const ORDER = Object.keys(ISLE), STARS = ISLE.first.stars
export const stars = (n, isle = 'first') => (ISLE[isle] ?? ISLE.first).stars.filter(v => n >= v).length
/** 섬마다의 기록 { 섬: { n, b } }에서 모은 별 */
export const starSum = rec => ORDER.reduce((a, id) => a + stars(rec?.[id]?.n | 0, id), 0)
export const opened = (id, rec) => starSum(rec) >= (ISLE[id]?.need ?? 99)
/** 글자에서 늘 같은 차례가 나오는 주사위(오늘의 섬은 누구에게나 같다) */
export const seeded = s => { let h = 2166136261; for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); let a = h >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
export const dayOf = (t = Date.now()) => { const d = new Date(t), z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}` }
export const dayIsle = d => ORDER[Math.floor(seeded('isle' + d)() * ORDER.length)]
export const daily = d => newVill(seeded('vill' + d), dayIsle(d), d)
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
  if (k === 'k') return b.filter((v, i) => v === 'w' && (X(i) === X(c) || Y(i) === Y(c))).length + (N4[c].length < 4 ? 2 : 0)
  if (k === 'a') return 3 * n(R, 'r')
  if (k === 'l') return 2 * n(A, 't')
  return 0
}
/** 같은 것끼리 붙은 덩어리들 */
export function groups(b, k) { const seen = new Set, G = []; for (let c = 0; c < N; c++) if (b[c] === k && !seen.has(c)) { const g = [c]; seen.add(c); for (let i = 0; i < g.length; i++) for (const v of N4[g[i]]) if (b[v] === k && !seen.has(v)) { seen.add(v); g.push(v) } G.push(g) } return G }
const MET = {
  forest: b => groups(b, 't').some(g => g.length >= 5), lake: b => groups(b, 'w').some(g => g.length >= 3),
  cozy: b => b.some((k, c) => k === 'h' && N4[c].length === 4 && new Set(N4[c].map(v => b[v])).size === 4 && N4[c].every(v => b[v] && b[v] !== 'h' && b[v] !== 'r')),
  market: b => b.some((k, c) => k === 's' && N8[c].filter(v => b[v] === 'h').length >= 5),
  farm: b => groups(b, 'f').some(g => g.length >= 4 && g.some(c => N4[c].some(v => b[v] === 'w'))),
  bank: b => b.filter((k, c) => k === 'h' && N4[c].some(v => b[v] === 'w')).length >= 5, garden: b => groups(b, 'g').some(g => g.length >= 4),
  quarry: b => b.some((k, c) => k === 'a' && N8[c].filter(v => b[v] === 'r').length >= 3), cabin: b => b.some((k, c) => k === 'l' && N4[c].filter(v => b[v] === 't').length >= 3),
  row: b => { for (let i = 0; i < BW; i++) { let a = 0, d = 0; for (let j = 0; j < BW; j++) { if (b[at(j, i)] === 'h') a++; if (b[at(i, j)] === 'h') d++ } if (a >= 4 || d >= 4) return true } return false }
}
/** 섬 전체의 값: { n, per[칸], met[부탁] } */
export function total(S, b = S.b) { const per = b.map((_, c) => worth(b, c)), met = S.q.map(id => MET[id](b) ? 1 : 0); return { n: per.reduce((a, v) => a + v, 0) + S.q.reduce((a, id, i) => a + (met[i] ? QUEST[id][2] : 0), 0), per, met } }
const pick = (L, rnd) => L.splice(Math.floor(rnd() * L.length), 1)[0]
export function newVill(rnd = Math.random, isle = 'first', day = '') {
  if (!Object.hasOwn(ISLE, isle)) isle = 'first'; const I = ISLE[isle], b = Array(N).fill(''), free = () => b.map((k, i) => k ? -1 : i).filter(i => i >= 0), any = L => L[Math.floor(rnd() * L.length)]
  // 강은 위에서 아래로 흐르다 한 번 꺾인다(일곱 칸)
  if (I.river) { let x = 1 + Math.floor(rnd() * 4); const j = 1 + Math.floor(rnd() * 4), dx = x < 2 ? 1 : x > 3 ? -1 : rnd() < .5 ? 1 : -1; for (let y = 0; y < BH; y++) { b[at(x, y)] = 'w'; if (y === j) { x += dx; b[at(x, y)] = 'w' } } }
  // 바위는 되도록 서로 떨어져 있다
  for (let i = 0; i < I.rock; i++) { const F = free(), a = F.filter(c => N8[c].every(v => b[v] !== 'r')), o = F.filter(c => N4[c].every(v => b[v] !== 'r')); b[any(a.length ? a : o.length ? o : F)] = 'r' }
  // 오래된 숲: 세 그루씩 뭉쳐 있다
  for (let i = 0; i < (I.wood ?? 0); i++) { const g = [any(free())]; b[g[0]] = 't'; for (let k = 0; k < 2; k++) { const L = [...new Set(g.flatMap(c => N4[c]))].filter(c => !b[c]); if (!L.length) break; const c = any(L); b[c] = 't'; g.push(c) } } for (let n = (I.wood ?? 0) * 3 - b.filter(k => k === 't').length; n > 0; n--) { const F = free(), L = F.filter(c => N4[c].some(v => b[v] === 't')); b[any(L.length ? L : F)] = 't' }
  // 연못 하나가 처음부터 있다(강이 있는 섬은 강이 그 몫을 한다)
  if (!I.river) { const F = free(), ok = F.filter(c => N4[c].length === 4 && N4[c].every(v => !b[v])); b[any(ok.length ? ok : F)] = 'w' }
  const sp = [...SPECIAL]; while (sp.length > I.sp) pick(sp, rnd); const src = [...Object.entries(I.bag).flatMap(([k, n]) => Array(n).fill(k)), ...sp], bag = []; while (src.length) bag.push(pick(src, rnd)); bag.length = Math.min(bag.length, free().length)
  const ql = [...I.q], q = [pick(ql, rnd), pick(ql, rnd)], S = { b, bag, hand: bag.splice(0, HAND), q, n: 0, turn: 0, over: 0, ev: [], isle, day }; S.n = total(S).n; return S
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
  if (!S.hand.length || !S.b.includes('')) { S.over = 1; S.ev.push(['over', S.n, stars(S.n, S.isle)]) } return true
}
/** 종류별 점수(끝난 뒤 보여 줄 것) */
export function tally(S) { const T = total(S), o = {}; S.b.forEach((k, c) => { if (k && k !== 'r') { o[k] ??= [0, 0]; o[k][0]++; o[k][1] += T.per[c] } }); return { by: o, met: T.met, n: T.n } }
export const pack = S => ({ b: S.b.join(','), bag: S.bag.join(''), hand: S.hand.join(''), q: S.q, turn: S.turn, i: S.isle, day: S.day })
export function unpack(o) {
  try { const b = String(o.b).split(','), bag = [...String(o.bag)], hand = [...String(o.hand)], ok = k => Object.hasOwn(KIND, k)
    if (b.length !== N || !b.every(k => k === '' || ok(k)) || ![...bag, ...hand].every(k => ok(k) && k !== 'r') || hand.length > HAND || !hand.length || !Array.isArray(o.q) || o.q.length !== 2 || !o.q.every(id => Object.hasOwn(QUEST, id)) || !b.includes('')) return null
    const S = { b, bag, hand, q: [...o.q], n: 0, turn: o.turn | 0, over: 0, ev: [], isle: Object.hasOwn(ISLE, o.i) ? o.i : 'first', day: /^\d{4}-\d\d-\d\d$/.test(o.day) ? o.day : '' }; S.n = total(S).n; return S } catch { return null }
}
