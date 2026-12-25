// 폰의 큰 방. 고른 벽지, 바닥, 창, 가구를 세로로 긴 방에 다시 그린다. 점 하나는 화면의 4px
import { P } from './art.js'; import { FIRE } from './furniture.js'; import { isGray, SET, skyAt } from './room.js'; import { isNight, seasonOf } from './more.js'
/** DOT 점 하나의 크기 · FLOOR 바닥의 깊이 · LANE 펫이 다니는 줄 (모두 화면 아래에서 센 점) */
export let DOT = 4; export const FLOOR = 42, LANE = 14
/** 폰 방은 점을 더 크게 그릴 수 있다(4~6). 껍데기와 띠는 문서가 달라 저마다 한 번씩 부른다 */
export const setDot = n => { DOT = [4, 5, 6].includes(n) ? n : 4 }
const K = P.o, RW = 104, OLD = 41
const oval = (g, c, cx, cy, rx, ry) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(1 - y * y / (ry * ry + 1))); g(c, cx - w, cy + y, w * 2, 1) } }
const rows = (g, r, x, y) => r.forEach((l, j) => [...l].forEach((c, i) => P[c] && g(P[c], x + i, y + j, 1, 1)))
const layer = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); return { c, x, g: (col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h) } } }
// 벽지: 예전 그림(높이 41)을 아래에 맞추고, 모자란 위쪽은 무늬가 이어지도록 줄을 골라 채운다
const LOOP = { plain: 14, stripe: 10, flower: 18, brick: 10, night: 36, mint: 14, check: 12, library: 10 }
const rowOf = (id, y, d) => { const q = y - d; if (q >= 0) return id === 'hanok' ? y < 4 ? y : q < 5 ? 10 : q : id === 'cherry' ? y < 13 ? y : q < 13 ? 14 : q : q; if (id === 'hanok') return y < 4 ? y : 10; if (id === 'cherry') return y < 13 ? y : 14; const p = LOOP[id]; if (!p) return 0; const s = id === 'library' ? 1 : 0; return ((q - s) % p + p) % p + s }
function wall(o, id, W, F, ox) { const s = layer(RW, OLD); SET.WALL[id](s.g); for (let y = 0; y < F; y++) for (let a = ox % RW - (ox > 0 ? RW : 0); a < W; a += RW) o.x.drawImage(s.c, 0, rowOf(id, y, F - OLD), RW, 1, a, y, RW, 1) }
const BOARD = { wood: ['#C98F55', '#A97440'], herring: ['#B9824C', '#8E5E32'] }
const FLOORS = {
  wood: (g, W, F, H) => { const [a, b] = BOARD.wood; g(a, 0, F, W, H - F); const L = [0, 4, 9, 15, 22, 31, 42].map(v => F + v); L.slice(1, -1).forEach(y => g(b, 0, y, W, 1)); L.slice(0, -1).forEach((y, i) => { for (let x = [20, 44, 8, 33, 14, 52][i]; x < W; x += 46) g(b, x, y, 1, L[i + 1] - y) }) },
  tile: (g, W, F, H) => { for (let y = F, j = 0; y < H; y += 6, j++) for (let x = 0, i = 0; x < W; x += 10, i++) g((i + j) % 2 ? '#F3EBDD' : '#A9C6C9', x, y, 10, 6) },
  jang: (g, W, F, H) => { g('#EBCB7A', 0, F, W, H - F); for (let x = 17; x < W; x += 30) g('#D9B45E', x, F, 1, H - F); for (const y of [12, 27]) g('#D9B45E', 0, F + y, W, 1) },
  grass: (g, W, F, H) => { g('#8CC06A', 0, F, W, H - F); for (let i = 0; i < W * .55; i++) g('#5FA05A', i * 37 % W, F + 2 + i * 11 % 38, 1, 2); for (let i = 0; i < W / 14; i++) { const x = i * 29 % W, y = F + 5 + i * 17 % 34; g('#fff', x - 1, y, 3, 1); g('#fff', x, y - 1, 1, 3); g('#F6C945', x, y, 1, 1) } },
  marble: (g, W, F, H) => { g('#ECEAF2', 0, F, W, H - F); for (let x = 0; x < W; x += 28) g('#C9C5D8', x, F, 1, H - F); for (const y of [11, 26]) g('#C9C5D8', 0, F + y, W, 1); for (let i = 0; i < W / 10; i++) { const x = i * 31 % W, y = F + 3 + i * 13 % 36; g('#D9D5E6', x, y, 5, 1); g('#D9D5E6', x + 4, y + 1, 4, 1) } },
  herring: (g, W, F, H) => { const [a, b] = BOARD.herring; g(a, 0, F, W, H - F); for (let y = 0; y < H - F; y++) for (let x = 0; x < W; x += 12) { const q = y % 6; g(b, x + q, F + y, 1, 1); g(b, x + 11 - q, F + y, 1, 1) } },
  pink: (g, W, F, H) => { g('#F2B6C4', 0, F, W, H - F); for (let i = 0; i < W * 1.4; i++) g(i % 2 ? '#F9CFD9' : '#E79DB0', i * 41 % W, F + 1 + i * 7 % 40, 2, 1) },
  snow: (g, W, F, H) => { g('#F4F8FF', 0, F, W, H - F); for (let i = 0; i < W / 2; i++) g('#D6E0F2', i * 43 % W, F + 2 + i * 5 % 38, 4, 1); for (let i = 0; i < 6; i++) g('#C3D0E8', 14 + i * 9, F + 33 + i % 2 * 2, 2, 1) },
  cloud: (g, W, F, H) => { g('#BFE0F2', 0, F, W, H - F); for (let j = 0; j < 6; j++) for (let x = j * 7 % 20 - 10; x < W; x += 20) { const y = F + 3 + j * 7; g('#fff', x, y, 14, 4); g('#fff', x + 3, y - 2, 8, 3); g('#DCEBFA', x, y + 3, 14, 1) } },
  pond: (g, W, F, H) => { g('#7CC4E8', 0, F, W, H - F); for (let i = 0; i < W / 3; i++) g('#D0EDF3', i * 29 % W, F + 2 + i * 7 % 38, 6, 1); for (const [x, y] of [[10, 24], [W - 18, 9], [W - 14, 35], [30, 37]]) { g('#3f7a45', x, F + y, 9, 4); g('#5FA05A', x + 1, F + y, 7, 2) } g('#F39AB0', W - 15, F + 6, 3, 3) },
}
const RUGS = {
  none: () => {},
  round: (g, c, y, X) => { const q = X ? ['#7a2430', '#D9483F', '#FFE9A0', '#A8322C'] : ['#B8506A', '#F39AB0', '#FFD9E6', '#F7B6C6']; oval(g, q[0], c, y, 36, 11); oval(g, q[1], c, y, 34, 10); oval(g, q[2], c, y, 27, 8); oval(g, q[3], c, y, 25, 7) },
  paw: (g, c, y) => { oval(g, '#7a5a9a', c, y, 36, 11); oval(g, '#C3AEEA', c, y, 34, 10); oval(g, '#7a5a9a', c, y + 3, 9, 4); for (const [a, b] of [[-13, -2], [-5, -5], [5, -5], [13, -2]]) oval(g, '#7a5a9a', c + a, y + b, 3, 2) },
  minhwa: (g, c, y) => { g(K, c - 36, y - 10, 72, 20); const q = ['#D9483F', '#F6C945', '#5FA05A', '#3E7CB1', '#F39AB0', '#FFF8E8']; for (let j = 0; j < 3; j++) for (let i = 0; i < 10; i++) g(q[(i * 5 + j * 2) % 6], c - 35 + i * 7, y - 9 + j * 6, 7, 6) },
  cloud: (g, c, y) => { for (const [q, d] of [['#A9BCD8', 0], ['#fff', 1]]) { oval(g, q, c, y + 3, 36 - d, 7 - d); oval(g, q, c - 14, y - 3, 16 - d, 7 - d); oval(g, q, c + 12, y - 2, 18 - d, 7 - d) } },
  fish: (g, c, y) => { oval(g, '#3E7CB1', c - 5, y, 30, 11); oval(g, '#8CC4E8', c - 5, y, 28, 10); for (let i = 0; i < 11; i++) g('#3E7CB1', c + 23 + i, y - i, 1, i * 2 + 1); g(K, c - 25, y - 3, 2, 2); for (const x of [-10, -1, 8]) g('#D0EDF3', c + x, y - 5, 1, 9) },
  heart: (g, c, y) => { for (const [q, d] of [['#C9405E', 0], ['#E8607C', 1]]) { oval(g, q, c - 13, y - 4, 16 - d, 6 - d); oval(g, q, c + 13, y - 4, 16 - d, 6 - d); for (let i = 0; i < 13 - d; i++) { const w = 28 - d - i * 2; g(q, c - w, y - 2 + i, w * 2, 1) } } g('#F39AB0', c - 21, y - 6, 9, 2) },
}
/** 창: 유리 자리를 돌려준다. sky(그리는 곳)로 바깥을 채운 뒤 창살을 얹는다 */
const WINS = {
  square(g, c, a, b, sky) { const w = 13; g(K, c - w - 3, a, w * 2 + 6, b - a); g('#FFF8E8', c - w - 2, a + 1, w * 2 + 4, b - a - 2); sky(c - w, a + 3, w * 2, b - a - 6); g('#FFF8E8', c - 1, a + 3, 2, b - a - 6); g('#FFF8E8', c - w, (a + b >> 1) - 1, w * 2, 1); g(K, c - w - 5, b - 1, w * 2 + 10, 3); g('#FFF8E8', c - w - 4, b, w * 2 + 8, 1) },
  round(g, c, a, b, sky) { const r = b - a >> 1, y0 = a + r; for (const [d, q] of [[0, K], [1, '#A9774A']]) for (let y = d - r; y <= r - d; y++) { const w = Math.round(Math.sqrt((r - d) ** 2 - y * y)); g(q, c - w, y0 + y, w * 2, 1) } sky(c - r + 3, a + 3, r * 2 - 6, r * 2 - 6, [c, y0, r - 3]); g('#A9774A', c - 1, a + 3, 1, r * 2 - 6); g('#A9774A', c - r + 3, y0, r * 2 - 6, 1) },
  hanok(g, c, a, b, sky) { const h = b - a; g(K, c - 19, a, 38, h); g('#8A5A34', c - 18, a + 1, 36, h - 2); sky(c - 8, a + 2, 16, h - 4); for (const x of [c - 17, c + 9]) { g('#FFF8E8', x, a + 2, 8, h - 4); for (const q of [2, 5]) g('#A9774A', x + q, a + 2, 1, h - 4); for (let y = a + 6; y < b - 4; y += 5) g('#A9774A', x, y, 8, 1) } },
  big(g, c, a, b, sky) { const h = b - a; g(K, c - 24, a, 48, h); g('#FFF8E8', c - 23, a + 1, 46, h - 2); sky(c - 22, a + 2, 44, h - 4); g('#FFF8E8', c - 8, a + 2, 1, h - 4); g('#FFF8E8', c + 7, a + 2, 1, h - 4) },
  arch(g, c, a, b, sky) { const h = b - a; for (const [q, d] of [[K, 0], ['#fff', 1]]) { oval(g, q, c, a + 9, 15 - d, 9 - d); g(q, c - 15 + d, a + 9, 30 - d * 2, h - 9 - d) } sky(c - 13, a + 3, 26, h - 5, null, y => { const v = a + 9 - y; return v <= 0 ? 0 : 13 - Math.round(13 * Math.sqrt(Math.max(0, 1 - v * v / 50))) }); g('#fff', c - 1, a + 2, 2, h - 3); g('#fff', c - 13, (a + b >> 1) + 1, 26, 1) },
  port(g, c, a, b, sky) { const r = b - a >> 1, y0 = a + r; for (const [d, q] of [[0, K], [1, '#C9A04A'], [4, '#7A4A24']]) for (let y = d - r; y <= r - d; y++) { const w = Math.round(Math.sqrt((r - d) ** 2 - y * y)); g(q, c - w, y0 + y, w * 2, 1) } sky(c - r + 5, a + 5, r * 2 - 10, r * 2 - 10, [c, y0, r - 5]); for (const [x, y] of [[0, 2 - r], [0, r - 3], [2 - r, 0], [r - 4, 0]]) g('#FFE9A0', c + x, y0 + y, 2, 2) },
}
const CURTAIN = { square: 17, big: 25 }
function hearth(g, x, F, X) { g(K, x, F - 32, 30, 39); g('#B9674E', x + 1, F - 31, 28, 37); for (let y = F - 28, j = 0; y < F + 6; y += 4, j++) { g('#97503C', x + 1, y, 28, 1); for (let a = j % 2 ? 4 : 8; a < 29; a += 8) g('#97503C', x + a, y - 3, 1, 3) } g(K, x - 2, F - 35, 34, 5); g('#FFF8E8', x - 1, F - 34, 32, 2); g('#E0CDB0', x - 1, F - 32, 32, 1); g(K, x + 5, F - 21, 20, 27); g('#2b1c2c', x + 6, F - 20, 18, 26); g(K, x - 1, F + 6, 32, 4); g('#C9A58A', x, F + 7, 30, 2); if (X) for (const [a, c] of [[3, 'r'], [12, 'g'], [21, 'r']]) rows(g, ['owwwo', 'occco', 'occco', 'occcco', '.occcco', '..oooo'].map(l => l.replaceAll('c', c)), x + a, F - 30) }
/** 크리스마스 트리. lamp(곳, 색)로 전구를 따로 받는다 */
function tree(g, x, F, lamp) { const c = x + 17, B = F + 12, part = (q, top, h, w) => { for (let y = 0; y < h; y++) { const a = 1 + Math.floor(y / h * w) + (y % 3 === 2 ? 1 : 0); g(q, c - a, top + y, a * 2, 1) } }; oval(g, '#3a223040', c, B, 13, 1); g(K, c - 3, B - 8, 6, 8); g('#7A4A24', c - 2, B - 7, 4, 7); for (const [t, h, w] of [[36, 30, 15], [48, 24, 12], [58, 18, 8]]) { const y0 = B - t; part(K, y0 - 1, h + 1, w + 1); part('#3f7a45', y0, h - 1, w); for (let y = 2; y < h - 1; y++) { const a = Math.floor(y / h * w); g('#5FA05A', c - a, y0 + y, Math.max(1, a - y % 3), 1) } } [[-1, 51], [3, 45], [-4, 42], [1, 38], [-7, 31], [5, 32], [-1, 27], [9, 24], [-9, 20], [-3, 16], [4, 18], [11, 12], [-12, 11], [-6, 9], [1, 11]].forEach(([a, b], i) => lamp(['#F6C945', '#D9483F', '#8CC4E8', '#F39AB0'][i % 4], c + a, B - b, i)); lamp('star', c - 3, B - 63, 0) }
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
/** 밤: 불빛 가까이는 따뜻하게, 먼 곳은 푸르게. 여섯 단계로 끊어 도트 결을 살린다 */
function dim(x, W, H, L) { const d = x.getImageData(0, 0, W, H), p = d.data, A = [.44, .42, .64], B = [1.06, .93, .76]; for (let y = 0; y < H; y++) for (let a = 0; a < W; a++) { let l = 0; for (const [cx, cy, r, k] of L) l += k * Math.max(0, 1 - Math.hypot(a - cx, (y - cy) * 1.1) / r); l = Math.min(1, l) * 6; const f = Math.floor(l), v = Math.min(6, f + (l - f > (B4[y % 4 * 4 + a % 4] + .5) / 16 ? 1 : 0)) / 6, i = (y * W + a) * 4; for (let k = 0; k < 3; k++) p[i + k] = Math.min(255, p[i + k] * (A[k] * (1 - v) + B[k] * v)) } x.putImageData(d, 0, 0) }
/** 12월 18일부터 31일까지는 방에 트리와 전구가 걸린다 */
export const yule = now => { const d = new Date(now); return d.getMonth() === 11 && d.getDate() > 17 }
/** 큰 방에 그림이 있는 것. 새 창, 바닥, 깔개를 만들면 여기에도 그려야 한다(회의/도구/큰방시험.mjs가 본다) */
export const HAS = { win: ['none', ...Object.keys(WINS)], floor: Object.keys(FLOORS), rug: Object.keys(RUGS), wall: [...Object.keys(LOOP), 'hanok', 'cherry', 'sea', 'city'] }
export const roomKey = (r, W, H, now, wx, X) => [W, H, wx, +!!X, isNight(now), new Date(now).getHours(), r.hang === 'clock' ? now / 3e5 | 0 : '', seasonOf(now), ...['wall', 'floor', 'win', 'left', 'right', 'hang', 'rug'].map(k => r[k])].join()
/**
 * W, H는 점의 수. u 방 그림, a와 b는 번갈아 보일 불빛과 눈비, fire는 벽난로 불꽃 자리(왼쪽 아래 기준)
 * 크리스마스에는 처음 그대로인 벽지와 러그만 빨갛게 바꾸고, 산 것은 건드리지 않는다
 */
export function bigRoom(r, W, H, now = Date.now(), wx = null, X = false, top = 0, front = 0) {
  const q = room1(r, W, H - top - front, now, wx, X), lay1 = l => { if (!top && !front) return l.c.toDataURL(); const n = layer(W, H); n.x.drawImage(l.c, 0, top); return n }
  if (!top && !front) return { u: lay1(q.o), a: lay1(q.A), b: lay1(q.B), fire: q.fire }
  /** 세로로 긴 폰: 벽을 늘리는 대신 맨 위는 어두운 천장 띠로, 맨 아래는 소품을 놓지 않는 앞마루로 채운다 */
  const o = lay1(q.o), g = o.g, nt = c => !q.night ? c : '#' + [.44, .42, .64].map((k, i) => Math.round(parseInt(c.slice(1 + i * 2, 3 + i * 2), 16) * k).toString(16).padStart(2, '0')).join(''), y = H - front
  if (top) { g(nt('#5B3B4A'), 0, 0, W, top); for (let a = 9; a < W; a += 26) g(nt('#4A2E3C'), a, 0, 3, top - 4); g(nt('#7A5564'), 0, top - 4, W, 1); g(nt('#3a2230'), 0, top - 3, W, 3); for (let a = 0; a < W; a += 2) g('#3a22302e', a, top, 1, 1) }
  if (front) { g(nt('#B9824C'), 0, y, W, front); g(nt('#7A4A24'), 0, y, W, 1); g(nt('#D9A468'), 0, y + 1, W, 1); for (const [d, s] of [[7, 13], [13, 37], [front - 1, 0]]) { if (d < front) g(nt('#8E5E32'), 0, y + d, W, 1); if (s) for (let a = s; a < W; a += 46) g(nt('#8E5E32'), a, y + (d === 7 ? 2 : 8), 1, d === 7 ? 5 : 5) } }
  return { u: o.c.toDataURL(), a: lay1(q.A).c.toDataURL(), b: lay1(q.B).c.toDataURL(), fire: q.fire }
}
function room1(r, W, H, now, wx, X) {
  const o = layer(W, H), A = layer(W, H), B = layer(W, H), { x, g } = o, F = H - FLOOR, c = W >> 1, ox = (W - RW) / 2 | 0, night = isNight(now), more = Math.max(0, F - 55), dy = F - OLD, up = dy - (more * .5 | 0)
  const lx = Math.max(0, ox), rx = Math.min(W - RW, ox), right = X && r.right === 'none' ? 'fire' : r.right, tr = !X ? null : r.left === 'none' ? lx : right === 'none' ? W - 36 : null, L = [[c, H - LANE - 4, 40, .5]], after = []
  wall(o, r.wall, W, F, ox)
  if (r.wall === 'plain') { if (X) { g('#B8614F', 0, 0, W, F); for (let a = 0; a < W; a += 8) g('#A8533F', a, 0, 4, F); for (let y = 6, j = 0; y < F - 22; y += 10, j++) for (let a = j % 2 ? 6 : 14; a < W; a += 16) { g('#D98A6A', a, y, 1, 3); g('#D98A6A', a - 1, y + 1, 3, 1) } } g('#8A5A34', 0, F - 18, W, 1); g('#C98F55', 0, F - 17, W, 15); for (let a = 5; a < W; a += 12) { g('#A97440', a, F - 14, 8, 9); g('#D9A468', a, F - 6, 8, 1); g('#B9824A', a + 1, F - 13, 7, 7) } }
  else g('#A97440', 0, F - 3, W, 1)
  g('#7A4A24', 0, F - 2, W, 2); (FLOORS[r.floor] ?? FLOORS.wood)(g, W, F, H); g('#3a22302e', 0, F, W, 1); for (let a = 0; a < W; a += 2) g('#3a22301c', a, F + 1, 1, 1)
  if (r.rug !== 'none') { if (r.rug === 'round' || r.rug === 'paw') oval(g, '#3a223026', c, H - 13, 37, 11); (RUGS[r.rug] ?? RUGS.round)(g, c, H - 15, X) }
  // 창
  const wb = F - 19 - (more * .1 | 0), wa = Math.max(15, wb - 24 - (more * .4 | 0)), ww = r.win === 'round' || r.win === 'port' ? Math.min(28, wb - wa) : wb - wa, wt = wa + (wb - wa - ww >> 1), gy = Math.min(15, wa - 9)
  const glass = (g, x, ph) => (a, b, w, h, ring, cut) => { x.save(); x.beginPath(); if (ring) for (let y = -ring[2]; y <= ring[2]; y++) { const q = Math.round(Math.sqrt(ring[2] ** 2 - y * y)); x.rect(ring[0] - q, ring[1] + y, q * 2, 1) } else if (cut) for (let y = 0; y < h; y++) { const q = cut(b + y); x.rect(a + q, b + y, w - q * 2, 1) } else x.rect(a, b, w, h); x.clip(); ph(a, b, w, h); x.restore() }
  if (r.win !== 'none') {
    const s = seasonOf(now), white = wx === 'snow' || X && !isGray(wx), hill = night ? white ? ['#C4D0E8', '#A3B1D3'] : ['#3f5a55', '#334a4a'] : white ? ['#F4F9FB', '#D6E2EE'] : { spring: ['#A9CF86', '#8CC06A'], summer: ['#8CC06A', '#5FA05A'], fall: ['#E3A95C', '#C9853F'], winter: ['#C3CBB4', '#A9B59A'] }[s], leaf = { spring: '#F39AB0', summer: '#3f7a45', fall: '#D9722F', winter: '#6b7a5a' }[s]
    const out = (a, b, w, h) => { skyAt(g, a, b, w, h, now, isGray(wx) && wx !== 'fog' ? 'cloud' : wx); const e = b + h; oval(g, hill[0], a + (w >> 2), e, w >> 1, 7); oval(g, hill[1], a + w - (w >> 2), e + 1, w >> 1, 6); const q = a + (w * .3 | 0); g('#5a3a26', q, e - 9, 1, 5); oval(g, leaf, q, e - 11, 3, 3); g(K, a + (w * .68 | 0), e - 9, 7, 5); g(night ? '#5b4a70' : '#C96F5A', a + (w * .68 | 0) - 1, e - 11, 9, 3); g(night ? '#FFE28A' : '#8CC4E8', a + (w * .68 | 0) + 2, e - 7, 2, 2) }
    const fall = ph => (a, b, w, h) => { const q = ph ? B.g : A.g, sn = wx === 'snow' || X && !isGray(wx) && night, wet = wx === 'rain' || wx === 'storm'; if (sn) for (let i = 0; i < w * h / 48; i++) q('#fff', a + (i * 11 + ph * 2) % w, b + 1 + (i * 7 + ph * 4) % (h - 3), 1, 1); if (wet) for (let i = 0; i < w * h / 42; i++) q('#DCEBF5', a + i * 7 % w, b + 1 + (i * 11 + ph * 5) % (h - 4), 1, 3) }
    after.push(() => { const f = WINS[r.win] ?? WINS.square, no = () => {}; f(g, c, wt, wt + ww, glass(g, x, out)); f(no, c, wt, wt + ww, glass(A.g, A.x, fall(0))); f(no, c, wt, wt + ww, glass(B.g, B.x, fall(1))) })
    const cu = CURTAIN[r.win]; if (cu) { const [a, b] = X ? ['#A8322C', '#D9483F'] : r.win === 'big' ? ['#E8729A', '#F08AA5'] : ['#7FB3C9', '#A9D3E2']; after.push(() => { g('#7A4A24', c - cu - 6, wa - 3, cu * 2 + 12, 2); for (const e of [c - cu - 4, c + cu - 3]) { g(K, e - 1, wa - 1, 9, wb - wa + 4); g(b, e, wa - 1, 7, wb - wa + 3); g(a, e + 1, wa - 1, 1, wb - wa + 3); g(a, e + 5, wa - 1, 1, wb - wa + 3); g('#F6C945', e, wb - 11, 7, 1) } }) }
    if (!isGray(wx)) after.push(() => { const H0 = new Date(now).getHours(); if (night) return; x.fillStyle = H0 >= 17 || H0 < 7 ? '#FFB36B40' : '#FFF6C44d'; for (let y = 0; y < 20; y++) for (const e of [-15, -2]) x.fillRect(c + e - (y >> 1), F + 4 + y, 11, 1) })
  }
  const old = (f, id, dx, d, w) => { const s = layer(RW, H), q = (col, a, b, w, h) => s.g(col, a, b + d, w, h); f(q, now, seasonOf(now)); if (w === 1) for (let a = dx % RW - (dx > 0 ? RW : 0); a < W; a += RW) x.drawImage(s.c, a, 0); else if (w === 0) { x.drawImage(s.c, 0, 0, 52, H, lx, 0, 52, H); x.drawImage(s.c, 52, 0, 52, H, rx + 52, 0, 52, H) } else x.drawImage(s.c, dx, 0) }, put = (id, f) => night && SET.GLOW.test(id) ? after.push(f) : f()
  if (r.hang !== 'none' && !(tr === lx && /^(frame|shelf|stars)$/.test(r.hang))) { const wide = r.hang === 'flags' || r.hang === 'lights'; put(r.hang, () => { if (r.hang === 'plants') for (const a of [[10, lx], [16, lx], [80, rx], [86, rx], [92, rx], [98, rx]]) g('#A9774A', a[0] + a[1], 0, 1, up); old(SET.HANG[r.hang], r.hang, wide ? ox : lx, wide ? gy - 1 : up, +wide) }) }
  for (const [id, dx, a] of [[r.left, lx, 4], [right, rx, 73]]) if (id !== 'none') { g('#3a223026', dx + a, F + 6, 28, 2); if (id !== 'fire') put(id, () => old(SET.FURN[id], id, dx, dy)) }
  let fire = null; if (right === 'fire') { const a = rx + 71; hearth(g, a, F, X); fire = { x: a + 8, y: FLOOR - 6 }; L.push([a + 15, F, 52, 1.1]); rows(g, FIRE[0].slice(11), a + 8, F + 3) }
  // 크리스마스
  if (X) {
    const lamp = (q, a, b, i) => { const w = q === 'star' ? null : 2; for (const e of [g, ...(i % 2 ? [A.g] : [B.g]), ...(i % 4 === 0 ? [A.g] : [])]) w ? e(q, a, b, w, w) : rows(e, ['...Y...', '..yYy..', 'yyYYYyy', '.yYYYy.', '.yy.yy.'], a, b) }
    if (tr !== null) { tree(g, tr, F, lamp); for (const [a, b] of [[0, 15], [23, 17]]) rows(g, ['..rr.rr...', '...rrr....', 'oooooooooo', 'orrryyrrro', 'oyyyyyyyyo', 'orrryyrrro', 'oooooooooo'], tr + a, F + b - 7); L.push([tr + 17, F - 18, 34, .6]) }
    for (let a = 0; a < W; a++) { const y = gy + Math.round(Math.abs(Math.sin(a / W * Math.PI * 3)) * 4); g('#3f7a45', a, y, 1, 2); if (a % 6 === 3) lamp(['#F6C945', '#D9483F', '#8CC4E8', '#5FD06A'][(a / 6 | 0) % 4], a, y + 2, a / 6 | 0) }
    if (more > 8 && r.hang !== 'clock') { const a = W - 17, y = F - 47; oval(g, K, a, y, 8, 8); oval(g, '#3f7a45', a, y, 7, 7); oval(g, '#5FA05A', a - 1, y - 1, 5, 5); oval(g, K, a, y, 4, 4); oval(g, r.wall === 'plain' ? '#B8614F' : '#3f7a45', a, y, 3, 3); for (const [q, e] of [[-5, -5], [4, -3], [-6, 2], [5, 3], [0, -7]]) g('#F6C945', a + q, y + e, 1, 1); rows(g, ['rr.rr', 'rRrRr', '.r.r.'], a - 2, y + 6) }
  }
  if (night) dim(x, W, H, L); for (const f of after) f()
  return { o, A, B, fire, night }
}
