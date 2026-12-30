// 일터와 살림: 펫의 광산, 집사의 일거리, 간식 가게, 방 꾸미기. 숫자와 규칙만 있다.
import { ROOM3 } from './furniture.js'
import { atWork } from './more.js'
export const ORES = { coal: ['석탄', 'mine', 0], copper: ['구리', 'mine', 0], amber: ['호박석', 'mine', 1], silver: ['은 조각', 'mine', 2], starore: ['별빛 원석', 'mine', 3] }
const PAY = { coal: 2, copper: 3, amber: 6, silver: 12, starore: 40 }, ODDS = [['coal', 46], ['copper', 32], ['amber', 15], ['silver', 6], ['starore', 1]]
export const MINE = { stage: 2, full: 60, bring: 20 } // 어린이부터, 주머니는 60까지, 20이 모이면 가져온다
export const canMine = s => !!s.opt.duty && s.stage >= MINE.stage && s.pouch < MINE.full
/** 광산에서 하나 캔다. 돈은 바로 들어오지 않고 주머니에 모인다 */
export function dig(s, rnd) { let r = rnd() * 100, id = 'coal'; for (const [k, p] of ODDS) { id = k; if ((r -= p) < 0) break } const a = Math.max(1, PAY[id] >> ((s.today.dug ?? 0) >= 12 && PAY[id] < 12 ? 1 : 0)), fresh = !s.finds[id]; s.finds[id] = (s.finds[id] ?? 0) + 1; s.dug++; s.today.dug++; s.pouch = Math.min(MINE.full, s.pouch + a); return { k: 'find', id, src: 'mine', fresh, a: 0, pay: a } }
/** 벌어 온 주머니를 받는다 */
export function wage(s) { const a = s.pouch; if (!a) return []; s.pouch = 0; s.acorn += a; s.earned += a; return [{ k: 'wage', a }] }
// 집사의 일거리. 오늘 벌 수 있는 만큼이 정해져 있고, 다 벌어도 놀 수는 있다. big: 화면을 다 쓰는 놀이(arcade.html), of: 같은 놀이의 다른 장소
export const CHORES = {
  stall: { name: '붕어빵 장사', d: '닷새 동안 굽고 팔아 가게를 키워요. 4분쯤', max: 9999999, per: 1 / 3500, cap: 45, unit: '원', big: 1 },
  stall2: { name: '붕어빵 장사', max: 9999999, per: 1 / 4500, cap: 45, unit: '원', big: 1, of: 'stall' },
  stall3: { name: '붕어빵 장사', max: 9999999, per: 1 / 6000, cap: 45, unit: '원', big: 1, of: 'stall' },
  roll: { name: '데굴데굴', d: '같은 것끼리 합쳐서 키워요. 시간 제한이 없고, 하다 만 판은 이어서 해요', max: 99999, per: 1 / 45, cap: 45, unit: '점', big: 1 },
  pay: { name: '월급까지', max: 220, per: .25, cap: 45, unit: '점', big: 1 },
  vill: { name: '한 뼘 마을', d: '작은 섬에 타일을 하나씩 놓아 마을을 지어요. 시간 제한이 없고, 짓던 마을은 이어서 지어요', max: 999, per: .4, cap: 45, unit: '점', big: 1 },
  /* 0.9.115에서 뺀 놀이. 기록만 남긴다 */ catch: { name: '도토리 받기', big: 1, old: 1, max: 300, per: .3, unit: '점', medal: [30, 60, 95] },
  toss: { name: '바구니에 쏙', big: 1, old: 1, max: 300, per: 1.3, unit: '점', medal: [6, 13, 20] },
}
/** 한 판에 받는 도토리. 짧은 놀이는 서른 개, 몇 분 걸리는 놀이는 마흔다섯 개까지 */
export const payOf = (k, n) => Math.min(CHORES[k].cap ?? 30, Math.ceil(n * (CHORES[k].per ?? 1.5) - 1e-9))
/** 최고 기록으로 받은 메달 수 0~3 */
export const medal = (k, n) => (CHORES[k].medal ?? []).filter(v => n >= v).length
export const DAILY = 60
/** n: 한 판의 점수. 기록이 남고 하루 한도까지 도토리를 받는다 */
/** 한 뼘 마을 「오늘의 섬」에서 지은 마을: { d 날짜, n 점수, b 섬의 칸들 }. 친구에게 보이는 것이라 꼭 걸러 쓴다 */
export const cleanVd = v => v && typeof v === 'object' && /^\d{4}-\d\d-\d\d$/.test(v.d) && Number.isInteger(v.n) && v.n > 0 && v.n < 1000 && typeof v.b === 'string' && v.b.length < 90 && /^[a-z,]*$/.test(v.b) && v.b.split(',').length === 36 ? { d: v.d, n: v.n, b: v.b } : null
/** 한 뼘 마을의 섬마다 가장 잘 지은 마을: { 섬: { n, b } } */
export const cleanVr = o => { const r = {}; for (const id of ['first', 'river', 'rock', 'wood']) { const v = o && typeof o === 'object' ? cleanVd({ d: '2000-01-01', n: o[id]?.n, b: o[id]?.b }) : null; if (v) r[id] = { n: v.n, b: v.b } } return Object.keys(r).length ? r : null }
export function chore(s, k, n, now) {
  if (!Object.hasOwn(CHORES, k) || !Number.isInteger(n) || n < 1) return []; const C = CHORES[k]; n = Math.min(n, C.max); if (now - (s.choreAt ?? 0) < (C.big ? 3000 : 25e3) && now >= s.choreAt) return []; s.choreAt = now
  const a = Math.min(DAILY - s.today.earn, payOf(k, n)), best = n > (s.best[k] ?? 0); if (best) s.best[k] = n; s.today.earn += a; s.today.chore++; s.acorn += a; return [{ k: 'chore', id: k, a, best: best ? n : 0 }]
}
// 간식 가게: 한 번이라도 찾아본 것만 산다

export const SNACK = { rice: 8, anchovy: 8, carrot: 8, egg: 10, berry: 10, crucian: 10, tteok: 18, pumpkin: 18, bungeo: 25 }
// 방
const ROOM1 = {
  wall: { name: '벽', plain: ['크림 벽', 0], stripe: ['줄무늬 벽지', 120], flower: ['꽃무늬 벽지', 220], brick: ['벽돌 벽', 300], hanok: ['한지 벽', 420], night: ['별밤 벽지', 700] },
  floor: { name: '바닥', wood: ['나무 마루', 0], tile: ['체크 타일', 150], jang: ['노란 장판', 200], grass: ['잔디 바닥', 350], marble: ['대리석', 800] },
  win: { name: '창문', none: ['창문 없음', 0], square: ['네모 창', 0], round: ['동그란 창', 250], hanok: ['한옥 창', 450], big: ['통유리창', 900] },
  left: { name: '왼쪽 가구', none: ['비우기', 0], plant: ['큰 화분', 150], shelf: ['책장', 380], bed: ['폭신 침대', 600], chest: ['자개장', 1500] },
  right: { name: '오른쪽 가구', none: ['비우기', 0], stool: ['작은 탁자', 120], desk: ['책상과 노트북', 450], tv: ['텔레비전', 700], fire: ['벽난로', 1600] },
  hang: { name: '벽 장식', none: ['비우기', 0], frame: ['액자', 0], clock: ['벽시계', 200], flags: ['가랜드', 260], lights: ['꼬마전구', 500] },
  edge: { name: '바닥 띠', none: ['비우기', 0], grass: ['풀밭', 0], snow: ['눈밭', 150], petal: ['벚꽃 길', 180], leaf: ['낙엽 길', 180], sand: ['모래사장', 220], cloud: ['구름 위', 300], star: ['별길', 450] },
  row: { name: '장식 줄', none: ['비우기', 0], fence: ['하얀 울타리', 150], tulip: ['튤립 줄', 200], mush: ['버섯 마을', 280], tree: ['트리와 선물', 320], bulb: ['꼬마전구 줄', 360], lamp: ['청사초롱', 420] },
  rug: { name: '깔개', none: ['비우기', 0], round: ['동그란 러그', 0], paw: ['발바닥 러그', 400], minhwa: ['조각보', 650] },
}
export const ROOM = Object.fromEntries(Object.entries(ROOM1).map(([p, o]) => [p, { ...o, ...ROOM3[p] }]))
/** 방이 아니라 PC 화면에 놓는 것 */
export const SCREEN = ['edge', 'row']
export const pure = r => { const o = { ...BARE }; for (const p in ROOM) if (typeof r?.[p] === 'string' && r[p] !== 'name' && Object.hasOwn(ROOM[p], r[p])) o[p] = r[p]; return o }
const BARE = { wall: 'plain', floor: 'wood', win: 'none', left: 'none', right: 'none', hang: 'none', rug: 'none', edge: 'none', row: 'none' }
/** 처음 방. 창문·액자·러그는 누구나 거저 갖는다 */
export const HOME = { ...BARE, win: 'square', hang: 'frame', rug: 'round' }
/** 한 번도 안 꾸민 예전 빈 방에 처음 살림을 놓아 준다 */
export const furnish = s => { if (!s.own.length && Object.keys(BARE).every(p => s.room[p] === BARE[p])) s.room = { ...HOME } }
const real = (p, id) => Object.hasOwn(ROOM, p) && Object.hasOwn(ROOM[p], id) && Array.isArray(ROOM[p][id])
export const hasRoom = (s, p, id) => real(p, id) && (!ROOM[p][id][1] || s.own.includes(p + '.' + id))
/** 가진 것이면 놓고, 없으면 산다 */
export function room(s, p, id) { if (!real(p, id)) return []; if (!hasRoom(s, p, id)) { const c = ROOM[p][id][1]; if (s.acorn < c) return []; s.acorn -= c; s.own.push(p + '.' + id); s.room[p] = id; return [{ k: 'room', id: p + '.' + id, name: ROOM[p][id][0] }] } s.room[p] = id; return [] }
export const cleanRoom = (b, s) => { b.own = [...new Set(Array.isArray(s.own) ? s.own : [])].filter(k => typeof k === 'string' && real(...k.split('.'))).slice(0, 200); for (const p in ROOM) if (hasRoom(b, p, s.room?.[p])) b.room[p] = s.room[p] }
/** 지금 일하러 갈 만한가. 근무 시간에는 펫도 조금 더 부지런하다 */
export const shift = (s, now, rnd) => (atWork(s.opt, now) ? 420 : 540) + rnd() * 240
