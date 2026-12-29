// 붕어빵 장사 규칙. 화면(stallui.js)과 떼어 놓아 시험할 수 있다. 닷새 동안 굽고 팔고, 밤마다 가게를 키운다. 태우거나 손님을 놓쳐도 잃는 것은 없다
import { pct, val } from './carry.js'
export const DAYS = 5, DAY = 42, LATE = 12, RAW = 2.3, GOLD = 3.4, CRISP = .85, COLD = 15, TRAY = 8, SEATS = 3
/** 속: 이름, 값 */
export const FILL = { p: ['팥', 1000], c: ['슈크림', 1200], s: ['고구마', 1900] }
/** 가게에 들이는 것: 이름, 설명, 값. 숫자만 오르는 것보다 하는 방법이 달라지는 것으로 */
export const UP = {
  iron: ['틀 세 칸 더', '한 번에 아홉 마리까지 구워요', 24000], pot: ['큰 주전자', '빈 틀 하나를 누르면 그 줄에 한꺼번에 부어요', 14000], fire: ['센 불', '빨리 익어요. 대신 조금 빨리 타요', 18000],
  thick: ['두꺼운 틀', '노릇한 때가 훨씬 길어서 잘 안 타요', 12000], turn: ['용수철 뒤집개', '맨 윗줄은 노릇해지면 저절로 뒤집혀요', 20000], warm: ['보온 진열대', '구워 둔 것이 식지 않아요. 네 칸 더 놓아요', 14000],
  sweet: ['고구마 속', '비싼 고구마 붕어빵을 찾는 손님이 와요', 22000], stove: ['손난로', '손님이 더 오래 기다려 줘요', 11000], bell: ['딸랑 종', '손님이 더 자주 와요', 18000],
  brush: ['기름 솔', '바삭한 때가 두 배로 길어요', 13000], soup: ['어묵 국물', '손님이 올 때마다 400원을 내고 마셔요', 14000], sign: ['단골 수첩', '이어서 팔 때 붙는 덤이 두 배예요', 16000],
}
/** 장사하는 곳: 별 하나를 받으면 다음 곳이 열린다 */
export const PLACE = [
  { n: '학교 앞', d: '느긋한 동네예요. 꼬마 손님이 많아요', star: [60000, 150000, 260000], goal: [15000, 24000, 34000, 46000], gap: 1, pat: 1, big: 0, cold: 1, pay: 1 },
  { n: '지하철역 앞', d: '열차가 설 때마다 손님이 한꺼번에 몰려와요', star: [90000, 190000, 320000], goal: [18000, 29000, 41000, 55000], gap: 1.05, pat: .82, big: 0, cold: 1, pay: 1.2, rush: 1 },
  { n: '눈꽃 축제', d: '주문이 크고 값도 비싸요. 붕어빵이 금방 식어요', star: [130000, 260000, 420000], goal: [26000, 40000, 55000, 72000], gap: 1.1, pat: .95, big: 1, cold: .5, pay: 1.45 },
]
/** 오늘의 소식: 둘째 날부터 하루에 하나 */
export const NEWS = { snow: ['첫눈 오는 날', '손님이 많이 와요. 대신 빨리 식어요'], team: ['단체 주문', '여덟 마리를 한꺼번에 찾는 손님이 와요. 미리 구워 두세요'], cream: ['슈크림이 좋은 날', '다들 슈크림을 찾아요. 슈크림 값이 올라요'], slow: ['한가한 날', '손님이 느긋해요. 바삭한 것을 더 비싸게 사 가요'], bird: ['참새 떼', '참새가 자주 와요. 쫓으면 동전을 떨어뜨려요'] }
/** 손님: 기다리는 시간, 값, 하는 짓 */
export const KIND = { norm: { pat: 21, pay: 1 }, kid: { pat: 12, pay: 1.5, n: 1 }, gran: { pat: 40, pay: 1 }, boss: { pat: 30, pay: 1.15 }, fine: { pat: 24, pay: 1.5 }, team: { pat: 44, pay: 1.2, n: 8 } }
const lerp = (a, b, k) => a + (b - a) * k, pickOne = (s, L) => L[s.rnd() * L.length | 0], sum = w => Object.values(w).reduce((a, b) => a + b, 0)
export const newRun = (place = 0, rnd = Math.random, bag = {}) => { const L = Object.keys(NEWS).sort(() => rnd() - .5), s = { c0: bag, rnd, place, P: PLACE[place], day: 0, cash: val(bag, 'cap', 's'), total: 0, up: {}, news: ['', ...L.slice(0, DAYS - 1)], ev: [], best: 0, burnt: 0, sold: 0, gold: 0, lost: 0, id: 1 }; dawn(s); s.gift = bag.moonbit ? pickSome(s, val(bag, 'moonbit', 's')) : null; return s }
const pickSome = (s, n) => Object.keys(UP).filter(k => !s.up[k]).sort(() => s.rnd() - .5).slice(0, n)
/** 달 조각: 첫날을 열기 전에 하나를 거저 들인다 */
export function takeGift(s, k) { if (!s.gift?.includes(k)) return 0; s.gift = null; s.had = 1; s.up[k] = 1; s.day = 0; dawn(s); return 1 }
/** 하루를 연다 */
export function dawn(s) { s.day++; Object.assign(s, { ph: 'open', patch: val(s.c0, 'mondaypatch', 's'), t: DAY + (s.day === DAYS ? val(s.c0, 'dueseal', 's') : 0), made: 0, fill: 'p', molds: Array.from({ length: s.up.iron ? 9 : 6 }, () => ({ s: 0, q: 0, f: 'p', a: 0 })), tray: [], line: Array(SEATS).fill(null), next: 1.2, wait: [], c: 0, bird: null, birdT: 9 + s.rnd() * 8, teamT: nw(s) === 'team' ? 16 : 0, offer: null, free: 0 }); s.ev.push(['dawn', s.day]) }
export const nw = s => s.news[s.day - 1], goal = s => Math.round((s.P.goal[s.day - 1] ?? 0) * (1 - pct(s.c0, 'nutfossil', 's')) / 100) * 100, room = s => TRAY + (s.up.warm ? 4 : 0)
export const raw = () => RAW, gold = s => GOLD * (1 + pct(s.c0, 'stone', 's')) * (s.up.thick ? 1.7 : 1) * (s.up.fire ? .9 : 1), crisp = s => Math.min(gold(s) * .8, CRISP * (s.up.brush ? 2 : 1) * (1 + pct(s.c0, 'feather', 's'))), pace = s => s.up.fire ? 1.3 : 1, coldAt = s => s.up.warm ? 1e9 : COLD * s.P.cold * (nw(s) === 'snow' ? .6 : 1)
/** 틀 하나의 지금: 빈 틀, 익는 중, 바삭한 때, 노릇, 탐 */
export const look = (s, m) => !m.s ? 'none' : m.q < RAW ? 'raw' : m.q < RAW + crisp(s) ? 'crisp' : m.q < RAW + gold(s) ? 'gold' : 'burn'
export const fills = s => s.up.sweet ? ['p', 'c', 's'] : ['p', 'c']
/** 틀을 누른다: 붓기 → 뒤집기 → 꺼내기 */
export function tap(s, i) {
  const m = s.molds[i]; if (!m || s.ph !== 'open') return 0; const k = look(s, m)
  if (k === 'none') { const L = s.up.pot ? [0, 1, 2].map(c => (i / 3 | 0) * 3 + c).filter(j => !s.molds[j].s) : [i]; for (const j of L) Object.assign(s.molds[j], { s: 1, q: 0, f: s.fill, a: 0 }); s.ev.push(['pour', L]); return 1 }
  if (k === 'raw') { s.ev.push(['soft', i]); return 0 }
  if (k === 'burn') { m.s = 0; s.burnt++; s.ev.push(['burn', i]); return 1 }
  if (m.s === 1) { const a = k === 'crisp' ? 1 : 0; Object.assign(m, { s: 2, q: 0, a }); s.ev.push(['flip', i, a]); return 1 }
  if (s.tray.length >= room(s)) { s.ev.push(['full']); return 0 }
  const a = m.a + (k === 'crisp' ? 1 : 0); m.s = 0; s.made++; if (a > 1) s.gold++; s.tray.push({ f: m.f, a, t: 0, id: s.id++ }); s.ev.push(['take', i, a]); return 1
}
export const isCold = (s, b) => b.t > coldAt(s), need = c => sum(c.want)
const worth = (s, c, b) => FILL[b.f][1] * (b.f === 'c' && nw(s) === 'cream' ? 1.5 : 1) * (1 + [0, .15, .4][b.a] * (nw(s) === 'slow' ? 1.8 : 1)) * (isCold(s, b) ? .5 : 1) * KIND[c.k].pay * s.P.pay
const suits = (c, b) => c.want[b.f] > 0 && (c.k !== 'fine' || b.a > 0)
/** 손님에게 건넨다. 진열대에 있는 만큼만 주어도 된다 */
export function give(s, j) {
  const c = s.line[j]; if (!c || c.bye || s.ph !== 'open') return 0; let n = 0
  for (;;) { const L = s.tray.filter(b => suits(c, b)).sort((a, b) => isCold(s, a) - isCold(s, b) || b.a - a.a || b.t - a.t); if (!L[0]) break; const b = L[0]; s.tray.splice(s.tray.indexOf(b), 1); c.want[b.f]--; c.sum += worth(s, c, b); c.fine &= b.a > 0; n++ }
  if (!n) { s.ev.push(['no', j, c.k === 'fine' && s.tray.some(b => c.want[b.f] > 0) ? 1 : 0]); return 0 }
  s.sold += n; if (need(c)) { c.p = Math.min(1, c.p + .22); s.ev.push(['part', j, n]); return n }
  s.c++; s.best = Math.max(s.best, s.c); const tip = Math.ceil(c.p * 3) * 100 * Math.min(4, c.n), more = Math.min(10, s.c - 1) * .02 * (s.up.sign ? 2 : 1) + Math.min(10, s.c - 1) * pct(s.c0, 'postit', 's'), a = Math.round((c.sum * (1 + more) + tip + (c.k === 'gran' && c.fine ? 2000 : 0)) / 100) * 100; earn(s, a); c.bye = 1; c.t = 0; s.ev.push(['paid', j, a, s.c, c.k === 'gran' && c.fine ? 1 : 0]); return n
}
const earn = (s, a) => { s.cash += a; s.total += a; s.got = (s.got ?? 0) + a }
/** 참새를 쫓는다 */
export function shoo(s) { if (!s.bird || s.bird.go) return 0; s.bird.go = 1; const a = nw(s) === 'bird' ? 800 : 300; earn(s, a); s.ev.push(['shoo', a]); return 1 }
/** 손님 하나를 만든다 */
export function guest(s, k0) {
  const d = s.day - 1, r = s.rnd(), kid = s.place ? .12 : .24, k = k0 ?? (r < kid ? 'kid' : d > 0 && r < kid + .12 ? 'gran' : d > 0 && r < kid + .12 + .04 * d + s.P.big * .08 ? 'boss' : d > 1 && r > .88 ? 'fine' : 'norm'), K = KIND[k]
  const n = K.n ?? (k === 'boss' ? 5 + (s.rnd() * 2 | 0) : k === 'gran' ? 3 : k === 'fine' ? 1 + (s.rnd() * 2 | 0) : 1 + (s.rnd() * lerp(1.9, 3.4, d / 4) | 0) + s.P.big), want = {}, F = fills(s)
  const two = n > 1 && s.rnd() < .5; const a = nw(s) === 'cream' && s.rnd() < .75 ? 'c' : F.length > 2 && s.rnd() < .42 ? 's' : s.rnd() < .55 ? 'p' : 'c', b = pickOne(s, F.filter(f => f !== a)); want[a] = n; if (two && k !== 'kid') { const m = 1 + (s.rnd() * (n - 1) | 0); want[a] = n - m; want[b] = m }
  return { id: s.id++, k, n, want, p: 1, max: K.pat * s.P.pat * (s.up.stove ? 1.4 : 1) * (1 + pct(s.c0, 'leaf', 's')) * (nw(s) === 'slow' ? 1.35 : 1) * lerp(1, .85, d / 4) + (k === 'norm' ? n * 1.5 : 0), sum: 0, fine: 1, t: 0, bye: 0, z: s.rnd() }
}
export function step(s, dt) {
  if (s.ph !== 'open') return; s.t -= dt
  const v = pace(s) * dt; s.molds.forEach((m, i) => { if (!m.s) return; const k = look(s, m); m.q += v * (m.q < RAW ? 1 + pct(s.c0, 'coal', 's') : 1); const q = look(s, m); if (q !== k) s.ev.push(['turn', i, q]); if (s.up.turn && i < 3 && m.s === 1 && m.q > RAW + crisp(s) + .15) { Object.assign(m, { s: 2, q: 0, a: 0 }); s.ev.push(['flip', i, 0]) } })
  for (const b of s.tray) { const c = isCold(s, b); b.t += dt; if (!c && isCold(s, b)) s.ev.push(['cold', b.id]) }
  s.line.forEach((c, j) => { if (!c) return; c.t += dt; if (c.bye) { if (c.t > .75) s.line[j] = null; return } if (c.t < .5) return; c.p -= dt / c.max; if (c.p <= 0) { if (c.sum) earn(s, Math.round(c.sum / 100) * 100); c.bye = 2; c.t = 0; s.lost++; if (s.patch > 0 && s.c > 1) { s.patch--; s.ev.push(['patch', j]) } else s.c = 0; s.ev.push(['left', j, c.sum]) } })
  if (s.t > 0) {
    if (s.teamT && (s.teamT -= dt) <= 0) { s.teamT = 0; s.wait.unshift(guest(s, 'team')) }
    if ((s.next -= dt) <= 0) { const g = lerp(4.6, 2.9, (s.day - 1) / 4) * s.P.gap * (s.up.bell ? .75 : 1) * (1 - pct(s.c0, 'conch', 's')) * (nw(s) === 'snow' ? .72 : nw(s) === 'slow' ? 1.25 : 1), n = s.P.rush ? 2 + (s.rnd() < .5) : 1; s.next = g * n * (.8 + s.rnd() * .4); if (s.P.rush) s.ev.push(['train']); for (let i = 0; i < n && s.wait.length < 4; i++) s.wait.push(guest(s)) }
  }
  if (s.wait.length) { const L = s.line.map((c, j) => c ? -1 : j).filter(j => j >= 0); if (L.length) { const j = pickOne(s, L); s.line[j] = s.wait.shift(); s.ev.push(['come', j, s.line[j].k]); if (s.up.soup) { earn(s, 400); s.ev.push(['soup', j]) } if (s.c0.tteok) { const a = val(s.c0, 'tteok', 's'); earn(s, a); if (!s.up.soup) s.ev.push(['taste', j, a]) } } }
  if (s.bird) { const b = s.bird; b.t += dt; if (b.go && b.t > b.end) s.bird = null; else if (b.go) b.end ??= b.t + .8; else if (b.t > 3.4) { const q = s.tray.shift(); b.go = 2; b.f = q?.f; s.ev.push(['stole', q?.f ?? '']) } } else if ((s.birdT -= dt) <= 0) { s.birdT = nw(s) === 'bird' ? 5 + s.rnd() * 3 : 13 + s.rnd() * 12; if (s.day > 1 && s.tray.length > 1 && s.t > 0) { s.bird = { t: 0, go: 0 }; s.ev.push(['bird']) } }
  if (s.t <= 0 && s.wait.length && s.t < -1) s.wait = []
  if (s.t <= 0 && !s.line.some(Boolean) || s.t < -LATE) close(s)
}
/** 하루를 닫는다. 목표를 채우면 가게에서 하나를 거저 고른다 */
function close(s) { const a = s.got ?? 0; s.got = 0; s.today = a; s.hit = s.day < DAYS && a >= goal(s); s.free = s.hit ? 1 : 0; s.tray = []; s.bird = null; s.line.fill(null); if (s.day >= DAYS) { s.ph = 'end'; s.ev.push(['end']); return } s.ph = 'shop'; const L = pickSome(s, 4 + val(s.c0, 'clover', 's')); s.offer = L; s.ev.push(['shop']) }
/** 가게가 커질수록 다음 것이 비싸진다. 그래서 무엇부터 들일지 고르게 된다 */
export const price = (s, k) => Math.round(UP[k][2] * (1 + .24 * (Object.keys(s.up).length - (s.had ?? 0))) / 1000) * 1000
export const canBuy = (s, k) => s.ph === 'shop' && s.offer?.includes(k) && !s.up[k] && (s.free > 0 || s.cash >= price(s, k))
export function buy(s, k) { if (!canBuy(s, k)) return 0; if (s.free) s.free = 0; else s.cash -= price(s, k); s.up[k] = 1; s.ev.push(['buy', k]); return 1 }
/** 이 판에서 얻는 물건 */
export const loot = s => { const L = [], n = stars(s.place, s.total); if (n) L.push('stampcard'); if (s.gold > 11) L.push('goldbun'); if (n && s.place > 1) L.push('icecandy'); if (n > 1) L.push('nutfossil'); if (n > 2) L.push('dueseal'); if (n && s.place === 1) L.push('mondaypatch'); return L } // 뒤의 셋은 집 지키기에서 얻던 것이다. 집 지키기와 굴을 내린 뒤로 장사에서 나온다
export const stars = (place, n) => PLACE[place].star.filter(v => n >= v).length
