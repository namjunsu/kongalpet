// 집 지키기: 낮에는 땅을 파서 광석을 캐고, 밤에는 숲에서 내려오는 밤손님을 막는다. 다섯 밤. 그림과 시계가 없는 규칙만 있다
// 마당은 가로 0~7(칸), 세로 0(숲)~1(집 문). 땅속은 가로 7칸, 세로 ROWS칸. 져도 펫은 다치지 않고 잃는 것도 없다
import { pct, val } from './carry.js'
export const COLS = 7, ROWS = 18, NIGHTS = 5, HOME = 3, LIGHTS = 5, FENCE = .62, DAY = 26
/** 밤손님: hp 버티는 수, v 걷는 빠르기(초마다 마당의 몇 할), b 울타리를 갉는 힘, fly 울타리를 넘는다, n 집에 닿으면 꺼지는 불 */
export const FOES = {
  monday: { name: '월요일', hp: 3, v: .05, b: 1, n: 1 }, ping: { name: '알림 폭탄', hp: 1, v: .085, b: .6, n: 1 }, nag: { name: '잔소리', hp: 2, v: .058, b: 0, fly: 1, n: 1 },
  night: { name: '야근', hp: 5, v: .05, b: 1.3, n: 1 }, meet: { name: '회의', hp: 9, v: .034, b: 2, n: 1 },
  phone: { name: '전화벨', hp: 3, v: .046, b: 1, n: 1, hop: 1 }, dinner: { name: '회식', hp: 7, v: .036, b: 1.4, n: 1, cheer: 1 }, snack: { name: '야식 배달', hp: 1, v: .06, b: 0, fly: 1, n: 0, kind: 1 },
  due: { name: '마감', hp: 60, v: .017, b: 4, n: 3, boss: 1 }, flu: { name: '월요병', hp: 60, v: .018, b: 4, n: 3, boss: 1, shed: 7 },
}
/** 밤마다 오는 손님 [누구, 몇, 첫 등장(초), 사이(초)]. 밤마다 여러 벌이 있고 판마다 하나씩 뽑는다 */
export const WAVES = [
  [[['monday', 5, 0, 2.5]]],
  [[['monday', 6, 0, 2.2], ['ping', 6, 5, 1.3]], [['monday', 5, 0, 2.4], ['phone', 4, 3, 2.8]], [['ping', 14, 0, 1]]],
  [[['monday', 5, 0, 2.2], ['nag', 5, 2, 2.6], ['ping', 6, 9, .9]], [['phone', 6, 0, 2.2], ['ping', 8, 4, 1.2], ['night', 2, 6, 5]], [['dinner', 2, 1, 7], ['monday', 9, 0, 1.6]]],
  [[['meet', 4, 0, 4], ['nag', 6, 3, 2], ['night', 5, 4, 2.6], ['ping', 6, 12, .7]], [['dinner', 3, 1, 5], ['night', 6, 0, 2.4], ['nag', 5, 5, 2.4]], [['phone', 8, 0, 1.9], ['meet', 3, 2, 5], ['ping', 10, 8, .8]]],
  [[['due', 1, 5, 0], ['monday', 6, 0, 2.6], ['nag', 5, 4, 3], ['night', 5, 6, 3.2], ['meet', 1, 14, 0]], [['flu', 1, 4, 0], ['phone', 5, 0, 3.2], ['nag', 5, 5, 3], ['dinner', 2, 9, 7]]],
]
/** 밤이 깊어질수록 [손님 수, 버티는 힘]. 유물이 쌓이는 만큼 세진다 */
export const DEEP = [[1, 1], [1.2, 1.2], [1.4, 1.6], [1.5, 2], [1.5, 2.3]], STEP = .22
/** 밤 소식: 낮에 미리 알려 준다. 나쁜 것만 있는 밤은 없다 */
export const NEWS = {
  rain: { n: '비 오는 밤', d: '울타리가 물러져요. 대신 손님도 느릿느릿 와요' }, fog: { n: '안개 낀 밤', d: '숲 쪽 손님이 잘 안 보여요. 대신 천천히 와요' },
  moon: { n: '보름달 밤', d: '손님이 더 많이 와요. 대신 쫓으면 구리를 떨어뜨려요' }, star: { n: '별똥별 밤', d: '손님이 튼튼해요. 대신 별이 떨어져 손님을 맞혀요' },
  snack: { n: '야식 오는 밤', d: '배달 오리는 맞히지 마세요. 집에 오면 불이 하나 켜져요' }, path: { n: '좁은 길의 밤', d: '모두 한쪽 길로만 몰려와요' }, nap: { n: '졸린 밤', d: '손님이 튼튼해요. 대신 다 같이 꾸벅꾸벅 졸아요' },
}
/** 유물: 한 판 동안만 쓴다. 숫자를 조금 올리는 것이 아니라 하는 방법이 달라지는 것만 둔다. 차례는 도감의 자리라 바꾸지 않는다(새것은 끝에) */
export const RELICS = {
  split: { n: '세쌍둥이 도토리', d: '네 번째 던질 때마다 세 개가 나가요' }, fire: { n: '군밤', d: '떨어진 자리가 잠깐 뜨거워요' }, ice: { n: '고드름 도토리', d: '맞은 손님이 한동안 느려져요' }, hop: { n: '통통 도토리', d: '맞고 나서 옆 손님에게 또 튀어요' }, big: { n: '왕도토리', d: '넓게 맞아요. 대신 조금 천천히 던져요' }, hype: { n: '신바람 북', d: '여덟을 쫓을 때마다 4초 동안 마구 던져요' },
  thorn: { n: '찔레 울타리', d: '울타리를 갉는 손님이 따끔해요' }, candle: { n: '꺼지지 않는 초', d: '지금 하나, 아침마다 하나씩 꺼진 불이 켜져요' },
  mole: { n: '두더지 친구', d: '5초마다 광석을 하나 캐다 줘요' }, magnet: { n: '말굽자석', d: '지나가면 바로 옆 광석이 딸려 와요' }, boom: { n: '폭죽 곡괭이', d: '바위를 깨면 둘레가 한꺼번에 터져요' }, map: { n: '보물 지도', d: '땅속 광석과 상자가 다 보여요' }, boots: { n: '날쌘 장화', d: '굴속을 두 배로 빨리 다녀요' }, deal: { n: '흥정 수첩', d: '가게의 구리와 은이 하나씩 싸져요' }, echo: { n: '메아리 가방', d: '가방을 꽉 채워 오면 제일 좋은 것이 두 개 더 생겨요' },
}
export const RID = Object.keys(RELICS), bit = L => L.reduce((a, k) => a | 1 << RID.indexOf(k), 0)
/** 아침 가게. cost는 단계마다 [구리, 은, 별빛] */
export const SHOP = {
  fence: { n: '튼튼한 울타리', d: '울타리가 더 버텨요. 밤마다 새것이 돼요', cost: [[3, 0, 0], [5, 1, 0], [6, 3, 0]] },
  gun: { n: '도토리 대포', d: '지붕에서 저절로 쏴요', cost: [[4, 0, 0], [5, 2, 0], [4, 4, 1]] },
  arm: { n: '묵직한 도토리', d: '던지는 도토리가 더 아파요', cost: [[4, 0, 0], [4, 3, 0], [4, 4, 1]] },
  dig: { n: '좋은 곡괭이', d: '땅을 빨리 파요', cost: [[2, 0, 0], [4, 1, 0], [4, 3, 0]] },
  bag: { n: '큰 가방', d: '한 번에 두 개 더 들어요', cost: [[2, 0, 0], [3, 1, 0], [4, 2, 0]] },
  bell: { n: '깜짝 종', d: '밤마다 한 번, 모두 3초 동안 굳어요', cost: [[3, 2, 0], [2, 3, 0]] },
  lamp: { n: '별빛 등', d: '밤손님이 천천히 걸어요', cost: [[2, 1, 1], [2, 2, 2]] },
}
export const ORES = ['cu', 'ag', 'st'], KIND = { 0: '', 1: 'dirt', 2: 'stone', 3: 'cu', 4: 'ag', 5: 'st', 6: 'chest', 7: 'lcu', 8: 'lag', 9: 'lst' } // l은 떨어져 있는 광석
const HARD = [0, .3, .95, .55, .8, 1.1, 1.3, 0, 0, 0]
export const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
export const at = (c, r) => r * COLS + c
function soil(rnd) {
  const g = new Uint8Array(COLS * ROWS); for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) g[at(c, r)] = rnd() < .04 + r * .022 ? 2 : 1
  // 광석은 서넛씩 뭉쳐 있다. 깊을수록 좋은 것
  const vein = (k, n, lo, hi, m) => { for (let q = 0; q < n; q++) { let c = rnd() * COLS | 0, r = lo + (rnd() * (hi - lo) | 0); for (let i = 0; i < m; i++) { if (r >= 0 && r < ROWS && c >= 0 && c < COLS && g[at(c, r)] < 3) g[at(c, r)] = k; if (rnd() < .5) c += rnd() < .5 ? 1 : -1; else r += rnd() < .5 ? 1 : -1 } } }
  vein(3, 5, 1, 6, 4); vein(3, 5, 6, ROWS, 4); vein(4, 3, 4, 9, 3); vein(4, 5, 8, ROWS, 4); vein(5, 4, 11, ROWS, 2)
  for (const [lo, hi] of [[4, 8], [9, 13], [14, 18]]) g[at(rnd() * COLS | 0, lo + (rnd() * (hi - lo) | 0))] = 6
  g[at(HOME, 0)] = 0; for (const c of [HOME - 1, HOME + 1]) if (g[at(c, 0)] === 2) g[at(c, 0)] = 1; return g
}
/** 새 판. lv 얼마나 센 밤인지(이길 때마다 하나씩 열린다), help 지난번에 진 만큼 이웃이 보태 주는 구리 */
export function start(seed = 1, lv = 0, help = 0, bag = {}) {
  const rnd = rng(seed), g = soil(rnd), W = WAVES.map(v => v[rnd() * v.length | 0]), N = Object.keys(NEWS), news = Array.from({ length: NIGHTS }, (_, i) => i > 0 && i < 4 || !i && lv ? N.splice(rnd() * N.length | 0, 1)[0] : '')
  const s = { c: bag, block: val(bag, 'cap', 'g'), chill: 0, nb: 2, waves: W, news, rel: {}, pick: null, fires: [], tn: 0, hn: 0, hype: 0, mt: 5, star: 2, stars: 0, side: 0, nap: 0, seed, lv, rnd, day: 1, ph: 'day', t: DAY, g, p: { c: HOME, r: -1, path: [], dig: 0, bag: [], goal: null, w: 0 }, bank: { cu: help + val(bag, 'copper', 'g'), ag: 0, st: val(bag, 'stardust', 'g') }, up: { fence: 0, gun: 0, arm: 0, dig: 0, bag: 0, bell: 0, lamp: 0 }, lights: LIGHTS, fence: Array(COLS).fill(4 + val(bag, 'umbrella', 'g')), foes: [], wait: [], shots: [], cd: 0, gunCd: 0, petCd: 0, bell: 0, froze: 0, id: 0, got: 0, down: 0, chests: 0, ev: [] }
  if (bag.moonbit) offer(s, val(bag, 'moonbit', 'g')); return s
}
export const fenceMax = s => 4 + s.up.fence * 5 + val(s.c, 'umbrella', 'g'), cap = s => 3 + s.up.bag * 2, hurt = s => (1 + s.up.arm * .75) * (1 + pct(s.c, 'stone', 'g')), digV = s => [1, 1.45, 2, 2.7][s.up.dig], pay = (s, k) => { const q = SHOP[k].cost[s.up[k]]; return q && s.rel.deal ? q.map((n, i) => i < 2 ? Math.max(0, n - 1) : n) : q }, can = (s, k) => { const q = pay(s, k); return !!q && ORES.every((o, i) => s.bank[o] >= q[i]) }
/** 가장 빨리 닿는 길(흙은 파는 시간만큼 멀다). 땅 위는 r = -1, 집 앞 한 칸뿐 */
export function route(s, c, r) {
  const N = COLS * ROWS, S = N, id = (c, r) => r < 0 ? S : at(c, r), D = new Float64Array(N + 1).fill(1e9), P = new Int32Array(N + 1).fill(-1), done = new Uint8Array(N + 1), from = id(s.p.c, s.p.r), to = id(c, r); D[from] = 0
  for (;;) { let u = -1; for (let i = 0; i <= N; i++) if (!done[i] && D[i] < 1e9 && (u < 0 || D[i] < D[u])) u = i; if (u < 0 || u === to) break; done[u] = 1; const L = u === S ? [at(HOME, 0)] : [[0, 1], [0, -1], [1, 0], [-1, 0]].flatMap(([a, b]) => { const x = u % COLS + a, y = (u / COLS | 0) + b; return y < 0 ? x === HOME ? [S] : [] : x < 0 || x >= COLS || y >= ROWS ? [] : [at(x, y)] }); for (const v of L) { const w = D[u] + .2 + (v === S ? 0 : HARD[s.g[v]] / digV(s)); if (w < D[v]) { D[v] = w; P[v] = u } } }
  if (D[to] >= 1e9) return []; const L = []; for (let u = to; u !== from; u = P[u]) L.unshift(u === S ? [HOME, -1] : [u % COLS, u / COLS | 0]); return L
}
/** 땅속 한 칸을 고르면 펫이 거기까지 파고 간다. 이미 파는 칸은 마저 판다 */
export function dig(s, c, r) { if (!['day', 'night'].includes(s.ph) || c < 0 || c >= COLS || r >= ROWS) return 0; s.p.goal = [c, r]; s.p.path = route(s, c, r); s.p.dig = 0; return s.p.path.length }
export const goUp = s => dig(s, HOME, -1)
/** 마당에 도토리를 던진다. 날아가는 동안 손님이 걷는다 */
export function toss(s, x, y) { if (s.ph !== 'night' || s.pick || s.cd > 0) return 0; s.cd = (s.rel.big ? .46 : .3) * (1 - pct(s.c, 'feather', 'g')) * (s.hype > 0 ? .5 : 1); s.tn++; const d = hurt(s) * (s.hype > 0 ? 1.3 : 1); for (const o of s.rel.split && s.tn % 4 === 0 ? [0, -1.3, 1.3] : [0]) s.shots.push({ x: x + o, y, t: .22, d }); s.ev.push(['toss', x, y]); return 1 }
/** 아직 없는 유물 셋을 보여 주고 고를 때까지 멈춘다 */
export function offer(s, n = 3 + val(s.c, 'clover', 'g')) { const L = RID.filter(k => !s.rel[k]), o = []; while (L.length && o.length < n) o.push(L.splice(s.rnd() * L.length | 0, 1)[0]); s.pick = o.length ? o : null }
export function choose(s, k) { if (!s.pick?.includes(k)) return 0; s.rel[k] = 1; s.pick = null; if (k === 'candle') s.lights = Math.min(LIGHTS, s.lights + 1); s.ev.push(['relic', k]); return 1 }
export function ring(s) { if (s.ph !== 'night' || !s.bell) return 0; s.bell--; s.froze = Math.max(3, val(s.c, 'remote', 'g')); s.ev.push(['bell']); return 1 }
export function buy(s, k) { if (s.ph !== 'shop' || !can(s, k)) return 0; pay(s, k).forEach((n, i) => { s.bank[ORES[i]] -= n }); s.up[k]++; if (k === 'fence') s.fence.fill(fenceMax(s)); s.ev.push(['buy', k]); return 1 }
/** 가게를 닫고 다음 낮으로 */
export function morning(s) { if (s.ph !== 'shop' || s.pick) return; s.day++; if (s.rel.candle && s.lights < LIGHTS) { s.lights++; s.ev.push(['lit']) } s.ph = 'day'; s.t = DAY; s.fence.fill(fenceMax(s)); s.ev.push(['day', s.day]) }
export const skip = s => { if (s.ph === 'day') s.t = Math.min(s.t, .01) }
const near = s => s.foes.filter(f => f.y > .04 && !FOES[f.k].kind).sort((a, b) => b.y - a.y)[0]
const far = (f, x, y) => Math.hypot(f.x - x, (f.y - y) * 6.5) / (FOES[f.k].boss ? 1.9 : 1), kid = (s, k, x, y) => { const hp = Math.round(FOES[k].hp * grow(s)); s.foes.push({ id: ++s.id, k, x: Math.max(.5, Math.min(6.5, x)), y, hp, max: hp, ph: 0, sp: 9 }) }
const grow = s => DEEP[s.day - 1][1] * (1 + STEP * s.lv)
/** 힘을 깎는다. 스르르 깎이는 것(불씨, 찔레)은 q가 1 */
function hit(s, f, d, q) {
  const F = FOES[f.k], i = s.foes.indexOf(f); if (i < 0) return; if (F.kind) { s.foes.splice(i, 1); return s.ev.push(['flee', f.x, f.y]) }
  f.hp -= d; if (F.shed) { f.sh = (f.sh ?? 0) + d; while (f.sh >= F.shed && f.hp > 0) { f.sh -= F.shed; kid(s, 'monday', f.x + (s.rnd() < .5 ? -1.2 : 1.2), f.y); s.ev.push(['spawn', f.x, f.y]) } }
  if (!q) f.ow = .16; if (f.hp > 0) { if (!q) { s.ev.push(['hit', f.x, f.y]); if (F.hop) { const x = f.x + (f.x < 1.8 ? 1 : f.x > 5.2 ? -1 : s.rnd() < .5 ? -1 : 1) * (1.2 + s.rnd() * .7); s.ev.push(['ring', f.x, f.y, x]); f.x = x } } return }
  s.foes.splice(i, 1); s.down++; s.ev.push(['down', f.k, f.x, f.y]); if (s.rel.hype && s.ph === 'night' && ++s.hn % 8 === 0) { s.hype = 4; s.ev.push(['hype']) }
  if (s.news[s.day - 1] === 'moon' && s.down % 3 === 0) { s.bank.cu++; s.got++; s.ev.push(['drop', f.x, f.y]) }
}
/** 도토리에 제대로 맞은 손님: 유물이 여기서 거든다 */
function struck(s, f, d, n) { const x = f.x, y = f.y; if (s.rel.ice) f.ice = 1.8; hit(s, f, d); if (s.rel.hop && !n) { const o = s.foes.filter(o => o !== f && !FOES[o.k].kind && far(o, x, y) < 2.8).sort((a, b) => far(a, x, y) - far(b, x, y))[0]; if (o) s.shots.push({ x: o.x, y: o.y, ax: x, ay: y, t: .2, d: d * .7, aim: o.id, from: 'hop' }) } }
function pet(s, dt) {
  const p = s.p; if (p.w > 0) { p.w -= dt; return } if (!p.path.length) { if (p.goal && p.r >= 0 && p.bag.length >= cap(s)) goUp(s); return }
  const [c, r] = p.path[0], i = at(c, r), k = r < 0 ? 0 : s.g[i]
  if (k && k < 7) { p.dig += dt * digV(s); if (p.dig < HARD[k]) return; p.dig = 0; if (k === 6) { s.g[i] = 0; s.chests++; const deep = r / ROWS, q = s.rnd() < .25 + deep * .5 ? { ag: 3, st: deep > .6 ? 2 : 0, cu: 2 } : { cu: 5, ag: 1 + (deep > .4), st: 0 }; const more = val(s.c, 'oldkey', 'g'); q.cu += more; q.ag += more; for (const o of ORES) { s.bank[o] += q[o]; s.got += q[o] } s.ev.push(['chest', c, r, q]); offer(s) } else { s.g[i] = k >= 3 ? k + 4 : 0; s.ev.push(['brk', c, r, k]); if (k === 2 && s.rel.boom) { for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const x = c + a, y = r + b, j = at(x, y); if (x < 0 || x >= COLS || y < 0 || y >= ROWS || !(a || b)) continue; if (s.g[j] < 3) s.g[j] = 0; else if (s.g[j] < 6) s.g[j] += 4 } s.ev.push(['boom', c, r]) } } }
  const l = r < 0 ? 0 : s.g[i]; p.c = c; p.r = r; p.path.shift(); p.w = (s.rel.boots ? .1 : .2) * (1 - pct(s.c, 'boot', 'g'))
  if (l >= 7 && p.bag.length < cap(s)) { p.bag.push(ORES[l - 7]); s.g[i] = 0; s.ev.push(['pick', ORES[l - 7], c, r]) }
  if (s.rel.magnet && r >= 0) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = c + a, y = r + b, j = at(x, y), k = x < 0 || x >= COLS || y < 0 || y >= ROWS ? 0 : s.g[j], o = k > 6 ? k - 7 : k - 3; if (k > 2 && k !== 6 && p.bag.length < cap(s)) { p.bag.push(ORES[o]); s.g[j] = 0; s.ev.push(['pick', ORES[o], x, y]) } }
  if (r < 0 && s.rel.echo && p.bag.length >= cap(s)) { const o = ORES[Math.max(...p.bag.map(o => ORES.indexOf(o)))]; p.bag.push(o, o) }
  if (r < 0 && p.bag.length) { for (const o of p.bag) { s.bank[o]++; s.got++ } s.ev.push(['bank', p.bag.slice()]); p.bag = [] }
  if (!p.path.length) { if (p.goal && p.goal[1] >= 0 && p.bag.length >= cap(s)) goUp(s); else p.goal = null }
}
export function step(s, dt) {
  if (s.pick || s.ph !== 'day' && s.ph !== 'night') return s; s.cd = Math.max(0, s.cd - dt); pet(s, dt); if (s.pick) return s
  if (s.rel.mole && (s.mt -= dt) <= 0) { s.mt = 5; const L = []; for (let i = 0; i < s.g.length && L.length < 4; i++) if (s.g[i] > 2 && s.g[i] < 6) L.push(i); const i = L[s.rnd() * L.length | 0]; if (i >= 0) { const o = ORES[s.g[i] - 3]; s.g[i] = 0; s.bank[o]++; s.got++; s.ev.push(['mole', o, i % COLS, i / COLS | 0]) } }
  if (s.ph === 'day') { const was = s.t; s.t -= dt; if (was > 6 && s.t <= 6) s.ev.push(['warn']); if (s.t > 0) return s
    s.ph = 'night'; s.t = 0; s.bell = s.up.bell + (s.c.remote ? 1 : 0); s.froze = 0; s.chill = s.c.icecandy ? 1 : 0; s.hype = 0; s.stars = 0; s.star = 2; s.side = s.rnd() * 3 | 0; const w = s.news[s.day - 1], more = DEEP[s.day - 1][0] * (1 + .1 * s.lv) * (w === 'moon' ? 1.3 : 1); s.wait = s.waves[s.day - 1].flatMap(([k, n, a, gap]) => Array.from({ length: FOES[k].boss ? 1 : Math.round(n * more) }, (_, i) => ({ k, t: a + i * gap / (1 + .1 * s.lv) }))); if (w === 'snack') s.wait.push({ k: 'snack', t: 4 }, { k: 'snack', t: 10 }); s.wait.sort((a, b) => a.t - b.t); s.ev.push(['night', s.day]); return s }
  s.t += dt; if (s.froze > 0) s.froze -= dt; if (s.hype > 0) s.hype -= dt; const news = s.news[s.day - 1], tough = news === 'star' || news === 'nap' ? 1.2 : 1
  while (s.wait[0]?.t <= s.t) { const { k } = s.wait.shift(), F = FOES[k], hp = F.kind ? 1 : Math.round(F.hp * grow(s) * tough * 10) / 10; s.foes.push({ id: ++s.id, k, x: F.boss ? 3.5 : news === 'path' ? .6 + s.side * 2.1 + s.rnd() * 1.6 : .5 + s.rnd() * 6, y: 0, hp, max: hp, ph: s.rnd() * 6, sp: 5, ...(s.c.goldbun && !F.boss && !F.kind && s.rnd() < pct(s.c, 'goldbun', 'g') && { sniff: 1 }) }) }
  if (news === 'star' && (s.star -= dt) <= 0) { s.star = 2.6; const L = s.foes.filter(f => f.y > .06 && !FOES[f.k].kind), f = L[s.rnd() * L.length | 0]; if (f) { s.shots.push({ x: f.x, y: f.y, t: .5, d: 3, aim: f.id, from: 'star' }); if (++s.stars === 3) { s.bank.st++; s.got++; s.ev.push(['wish']) } } }
  for (const o of [...s.fires]) { o.t -= dt; if (o.t <= 0) s.fires.splice(s.fires.indexOf(o), 1) } /* 불씨가 겹쳐도 한 번만 뜨겁다 */
  if (s.fires.length) for (const f of [...s.foes]) if (!FOES[f.k].kind && s.fires.some(o => far(f, o.x, o.y) < .8)) hit(s, f, dt * .75 * hurt(s), 1)
  s.nap = news === 'nap' && s.t % 5 > 3.6 || s.c.catcher && s.t % 12 > 12 - val(s.c, 'catcher', 'g') ? 1 : 0; const cheer = s.foes.filter(f => FOES[f.k].cheer), slow = [1, .8, .66][s.up.lamp] * (news === 'rain' ? .8 : news === 'fog' ? .85 : 1) * (1 - pct(s.c, 'leaf', 'g'))
  for (const f of [...s.foes]) { if (f.ow > 0) f.ow -= dt; if (f.ice > 0) f.ice -= dt; const F = FOES[f.k]; if (s.froze > 0 || s.nap && !F.boss && !F.kind || !s.foes.includes(f)) continue; const c = Math.max(0, Math.min(COLS - 1, f.x | 0)); f.up = !F.kind && !F.cheer && cheer.some(o => far(f, o.x, o.y) < 1.9) ? 1 : 0; const v = F.v * slow * (f.ice > 0 ? .45 : 1) * (f.up ? 1.6 : 1)
    if (!F.fly && f.y >= FENCE - .02 && f.y < FENCE + .03 && s.fence[c] > 0) { f.bite = 1; s.fence[c] -= F.b * dt * (news === 'rain' ? 1.5 : 1); if (s.rel.thorn) hit(s, f, dt * .9, 1); if (s.fence[c] <= 0) { s.fence[c] = 0; s.ev.push(['fence', c]) } continue }
    if (f.sniff && f.y > .34) { s.foes.splice(s.foes.indexOf(f), 1); s.down++; s.ev.push(['sniff', f.x, f.y]); continue }
    f.bite = 0; f.y += v * dt; f.ph += dt; if (f.y > FENCE + .03 || F.fly) f.x += (3.5 - f.x) * Math.min(1, dt * (F.fly ? .12 : .5)); if (F.fly) f.x = Math.max(.4, Math.min(6.6, f.x + Math.sin(f.ph * 2) * dt * .9))
    if (f.k === 'due') { f.sp -= dt; if (f.sp <= 0) { f.sp = 4.2; for (const d of [-1, 1]) kid(s, 'ping', f.x + d, f.y); s.ev.push(['spawn', f.x, f.y]) } }
    if (f.y >= 1) { s.foes.splice(s.foes.indexOf(f), 1); if (F.kind) { if (s.lights < LIGHTS) s.lights++; else { s.bank.cu += 3; s.got += 3 } s.ev.push(['food', s.lights]); continue } if (s.block > 0) { s.block--; s.ev.push(['block', s.block]); continue } s.lights = Math.max(0, s.lights - F.n); s.ev.push(['light', f.k]); if (!s.lights) { s.ph = 'lose'; s.ev.push(['lose']); return s } if (s.lights === 1 && s.chill) { s.chill = 0; s.froze = val(s.c, 'icecandy', 'g'); s.ev.push(['chill']) } } }
  for (const b of [...s.shots]) { b.t -= dt; if (b.t > 0) continue; s.shots.splice(s.shots.indexOf(b), 1); s.ev.push(['land', b.x, b.y]); if (b.aim) { const f = s.foes.find(f => f.id === b.aim); if (f) b.from === 'hop' || b.from === 'help' ? struck(s, f, b.d, 1) : hit(s, f, b.d); continue } if (s.rel.fire) s.fires.push({ x: b.x, y: b.y, t: 2.2 }); const L = s.foes.map(f => [f, far(f, b.x, b.y)]).filter(q => q[1] < (s.rel.big ? 1.7 : .95)).sort((a, b) => a[1] - b[1]).filter(([f], i) => !i || !FOES[f.k].kind).slice(0, s.rel.big ? 5 : 2); L.forEach(([f], i) => struck(s, f, i ? b.d * (s.rel.big ? .7 : .5) : b.d, i)) }
  // 지붕의 대포와, 땅 위에 나와 있는 펫이 거든다
  const auto = (d, from) => { const f = near(s); if (!f) return 0; s.shots.push({ x: f.x, y: f.y, t: .28, d, aim: f.id, from }); s.ev.push([from]); return 1 }
  s.gunCd -= dt; if (s.up.gun && s.gunCd <= 0 && auto(1 + (s.up.gun > 2 ? .5 : 0), 'gun')) s.gunCd = [0, 1.5, 1, .7][s.up.gun]
  s.petCd -= dt; if (s.p.r < 0 && s.petCd <= 0 && auto(hurt(s) * .7, 'help')) s.petCd = 1.1
  if (s.c.stampcard && (s.nb -= dt) <= 0) s.nb = auto(hurt(s) * .7, 'nb') ? val(s.c, 'stampcard', 'g') : .3
  if (!s.wait.length && !s.foes.length) { if (s.day >= NIGHTS) { s.ph = 'win'; s.ev.push(['win']) } else { s.ph = 'shop'; s.shots = []; s.fires = []; if (s.day % 2) offer(s); s.ev.push(['shop']) } }
  return s
}
/** 이 판에서 얻는 물건 */
export const loot = s => { const L = []; if (s.ph === 'win') L.push(s.waves[NIGHTS - 1].some(q => q[0] === 'flu') ? 'mondaypatch' : 'dueseal'); if (s.chests > 1) L.push('nutfossil'); return L }
/** 한 판의 도토리: 버틴 밤, 쫓은 손님, 연 상자 */
export const prize = s => { const n = s.ph === 'win' ? NIGHTS : s.day - 1; return n * 4 + Math.min(12, s.down / 8 | 0) + s.chests * 2 + (s.ph === 'win' ? 10 + s.lv * 3 : 0) }
