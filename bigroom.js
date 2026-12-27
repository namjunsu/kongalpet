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
  wood: (g, W, F, H) => { const L = [0, 4, 9, 15, 22, 31, 42].map(v => F + v); L.slice(0, -1).forEach((y, i) => { const h = L[i + 1] - y; for (let x = [20, 44, 8, 33, 14, 52][i] - 92, j = i; x < W; x += 46, j++) { g(['#C98F55', '#C18650', '#D0985E'][(j * 5 + i * 2) % 3], x, y, 46, h); g('#DDAE74', x + 1, y + (i ? 1 : 0), 44, 1); g('#9A6638', x, y, 1, h); if (h > 4) { g('#B57C46', x + 9 + j * 7 % 13, y + 3, 9, 1); g('#B57C46', x + 28 + j * 5 % 9, y + h - 2, 7, 1) } if (h > 6) g('#8E5E32', x + 2, y + (h >> 1), 1, 1) } if (i) g('#9A6638', 0, y, W, 1) }) },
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
  round: (g, c, y, X) => { const q = X ? ['#7a2430', '#D9483F', '#FFE9A0', '#A8322C', '#C23D38', '#5c1a2a'] : ['#B8506A', '#F39AB0', '#FFF1E4', '#F7B6C6', '#EE8CA6', '#8f3f5a']; oval(g, q[5], c, y + 1, 36, 11); oval(g, q[0], c, y, 36, 11); oval(g, q[1], c, y, 34, 10); oval(g, q[4], c, y, 28, 8); oval(g, q[2], c, y, 26, 7); oval(g, q[3], c, y, 24, 6); for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; g(q[2], Math.round(c - .5 + Math.cos(a) * 31), Math.round(y + Math.sin(a) * 9), 1, 1) } for (const [a, w] of [[-14, 3], [0, 5], [14, 3]]) for (let i = -w >> 1; i <= w >> 1; i++) { const h = (w >> 1) - Math.abs(i); g(q[2], c + a + i * 2, y - h, 2, h * 2 + 1); if (h) g(q[1], c + a + i * 2, y - h + 1, 2, h * 2 - 1) } },
  paw: (g, c, y) => { oval(g, '#7a5a9a', c, y, 36, 11); oval(g, '#C3AEEA', c, y, 34, 10); oval(g, '#7a5a9a', c, y + 3, 9, 4); for (const [a, b] of [[-13, -2], [-5, -5], [5, -5], [13, -2]]) oval(g, '#7a5a9a', c + a, y + b, 3, 2) },
  minhwa: (g, c, y) => { g(K, c - 36, y - 10, 72, 20); const q = ['#D9483F', '#F6C945', '#5FA05A', '#3E7CB1', '#F39AB0', '#FFF8E8']; for (let j = 0; j < 3; j++) for (let i = 0; i < 10; i++) g(q[(i * 5 + j * 2) % 6], c - 35 + i * 7, y - 9 + j * 6, 7, 6) },
  cloud: (g, c, y) => { for (const [q, d] of [['#A9BCD8', 0], ['#fff', 1]]) { oval(g, q, c, y + 3, 36 - d, 7 - d); oval(g, q, c - 14, y - 3, 16 - d, 7 - d); oval(g, q, c + 12, y - 2, 18 - d, 7 - d) } },
  fish: (g, c, y) => { oval(g, '#3E7CB1', c - 5, y, 30, 11); oval(g, '#8CC4E8', c - 5, y, 28, 10); for (let i = 0; i < 11; i++) g('#3E7CB1', c + 23 + i, y - i, 1, i * 2 + 1); g(K, c - 25, y - 3, 2, 2); for (const x of [-10, -1, 8]) g('#D0EDF3', c + x, y - 5, 1, 9) },
  heart: (g, c, y) => { for (const [q, d] of [['#C9405E', 0], ['#E8607C', 1]]) { oval(g, q, c - 13, y - 4, 16 - d, 6 - d); oval(g, q, c + 13, y - 4, 16 - d, 6 - d); for (let i = 0; i < 13 - d; i++) { const w = 28 - d - i * 2; g(q, c - w, y - 2 + i, w * 2, 1) } } g('#F39AB0', c - 21, y - 6, 9, 2) },
}
/** 창: 유리 자리를 돌려준다. sky(그리는 곳)로 바깥을 채운 뒤 창살을 얹는다 */
const WINS = {
  square(g, c, a, b, sky) { const w = 13, m = (a + b >> 1) - 1; g(K, c - w - 3, a, w * 2 + 6, b - a); g('#FFF8E8', c - w - 2, a + 1, w * 2 + 4, b - a - 2); g('#E0CDB0', c + w + 1, a + 2, 1, b - a - 3); g('#E0CDB0', c - w, b - 3, w * 2 + 1, 1); sky(c - w, a + 3, w * 2, b - a - 6); g('#C9AE8C', c - w, a + 2, w * 2, 1); g('#FFF8E8', c - 1, a + 3, 2, b - a - 6); g('#E0CDB0', c, a + 3, 1, b - a - 6); g('#FFF8E8', c - w, m, w * 2, 1); g(K, c - w - 5, b - 1, w * 2 + 10, 4); g('#FFFDF4', c - w - 4, b, w * 2 + 8, 1); g('#E0CDB0', c - w - 4, b + 1, w * 2 + 8, 1) },
  round(g, c, a, b, sky) { const r = b - a >> 1, y0 = a + r; for (const [d, q] of [[0, K], [1, '#A9774A']]) for (let y = d - r; y <= r - d; y++) { const w = Math.round(Math.sqrt((r - d) ** 2 - y * y)); g(q, c - w, y0 + y, w * 2, 1) } sky(c - r + 3, a + 3, r * 2 - 6, r * 2 - 6, [c, y0, r - 3]); g('#A9774A', c - 1, a + 3, 1, r * 2 - 6); g('#A9774A', c - r + 3, y0, r * 2 - 6, 1) },
  hanok(g, c, a, b, sky) { const h = b - a; g(K, c - 19, a, 38, h); g('#8A5A34', c - 18, a + 1, 36, h - 2); sky(c - 8, a + 2, 16, h - 4); for (const x of [c - 17, c + 9]) { g('#FFF8E8', x, a + 2, 8, h - 4); for (const q of [2, 5]) g('#A9774A', x + q, a + 2, 1, h - 4); for (let y = a + 6; y < b - 4; y += 5) g('#A9774A', x, y, 8, 1) } },
  big(g, c, a, b, sky) { const h = b - a; g(K, c - 24, a, 48, h); g('#FFF8E8', c - 23, a + 1, 46, h - 2); sky(c - 22, a + 2, 44, h - 4); g('#FFF8E8', c - 8, a + 2, 1, h - 4); g('#FFF8E8', c + 7, a + 2, 1, h - 4) },
  arch(g, c, a, b, sky) { const h = b - a; for (const [q, d] of [[K, 0], ['#fff', 1]]) { oval(g, q, c, a + 9, 15 - d, 9 - d); g(q, c - 15 + d, a + 9, 30 - d * 2, h - 9 - d) } sky(c - 13, a + 3, 26, h - 5, null, y => { const v = a + 9 - y; return v <= 0 ? 0 : 13 - Math.round(13 * Math.sqrt(Math.max(0, 1 - v * v / 50))) }); g('#fff', c - 1, a + 2, 2, h - 3); g('#fff', c - 13, (a + b >> 1) + 1, 26, 1) },
  port(g, c, a, b, sky) { const r = b - a >> 1, y0 = a + r; for (const [d, q] of [[0, K], [1, '#C9A04A'], [4, '#7A4A24']]) for (let y = d - r; y <= r - d; y++) { const w = Math.round(Math.sqrt((r - d) ** 2 - y * y)); g(q, c - w, y0 + y, w * 2, 1) } sky(c - r + 5, a + 5, r * 2 - 10, r * 2 - 10, [c, y0, r - 5]); for (const [x, y] of [[0, 2 - r], [0, r - 3], [2 - r, 0], [r - 4, 0]]) g('#FFE9A0', c + x, y0 + y, 2, 2) },
}
const CURTAIN = { square: 17, big: 25 }
const HX = (a, b) => (a * 7 + b * 13 + (a * b) % 5) % 7
function hearth(g, x, F, X) {
  g(K, x, F - 32, 30, 39); g('#7E3F38', x + 1, F - 31, 28, 37)
  for (let y = F - 30, j = 0; y < F + 6; y += 4, j++) for (let a = j % 2 ? -3 : 1, i = 0; a < 29; a += 8, i++) { const l = Math.max(1, a), w = Math.min(29, a + 7) - l, q = HX(i, j); if (w < 1) continue; g(q < 2 ? '#A5533F' : q > 4 ? '#C9775C' : '#B9674E', x + l, y, w, 3); g(q < 2 ? '#B9674E' : '#D98F70', x + l, y, w, 1); if (a > 20) g('#8f4a3e', x + l + w - 1, y, 1, 3) }
  g(K, x + 6, F - 22, 18, 1); g(K, x + 5, F - 21, 20, 27); g('#2b1c2c', x + 6, F - 20, 18, 26); g('#3d2736', x + 7, F - 19, 16, 13); for (let y = F - 17, j = 0; y < F - 6; y += 4, j++) { g('#2b1c2c', x + 7, y, 16, 1); for (let a = j % 2 ? 10 : 7; a < 22; a += 6) g('#2b1c2c', x + a + 1, y - 3, 1, 3) } g('#1d1220', x + 6, F + 3, 18, 3); g('#8f7a80', x + 4, F - 1, 1, 7); g('#8f7a80', x + 25, F - 1, 1, 7)
  g(K, x - 2, F - 36, 34, 6); g('#FFFDF4', x - 1, F - 35, 32, 1); g('#F4E3C6', x - 1, F - 34, 32, 2); g('#D3B48E', x - 1, F - 32, 32, 1); g('#5a2f36', x + 1, F - 30, 28, 1)
  g(K, x - 1, F + 6, 32, 4); g('#DDBFA0', x, F + 7, 30, 1); g('#B08E7A', x, F + 8, 30, 1); for (const a of [9, 20]) g('#8f6f64', x + a, F + 7, 1, 2)
  if (X) for (const [a, c] of [[3, 'rR'], [12, 'gG'], [21, 'rR']]) rows(g, ['owwSo', 'occdo', 'occdo', 'occddo', '.occdo', '..oooo'].map(l => l.replaceAll('c', c[0]).replaceAll('d', c[1])), x + a, F - 30)
}
/** 크리스마스 트리. lamp(곳, 색)로 전구를 따로 받는다. 창이 오른쪽에 있어 오른쪽이 밝다 */
function tree(g, x, F, lamp) {
  const c = x + 17, B = F + 12, M = new Map(), T = ['#28473f', '#3a6a47', '#559150', '#82b65c']; g(K, c - 3, B - 9, 6, 9); g('#7A4A24', c - 2, B - 8, 4, 8); g('#A9774A', c + 1, B - 8, 1, 8); g('#5a3a26', c - 2, B - 8, 4, 2)
  for (const [t, h, w] of [[34, 29, 15], [46, 24, 12], [57, 18, 8]]) for (let a = -w; a < w; a++) { const e = Math.abs(a + .5) / w, y0 = Math.max(0, Math.round((e - .06) * h * .94)), y1 = h - Math.round(e * 1.2) + [0, 1, -1, 0, -2, 1, 0][(a + 21) % 7]; for (let y = y0; y < y1; y++) { const row = (y + (Math.abs(a) * .55 | 0)) % 6, v = 1.5 + (a + .5) / w * .9 + (row === 0 ? .9 : row > 3 ? -.75 : 0) - (t < 50 && y < 9 ? .9 : 0) - (y > h - 4 ? .8 : 0); M.set((c + a) + ',' + (B - t + y), Math.max(0, Math.min(3, Math.round(v)))) } }
  for (const k of M.keys()) { const [a, y] = k.split(',').map(Number); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!M.has((a + i) + ',' + (y + j))) g(K, a + i, y + j, 1, 1) } for (const [k, v] of M) { const [a, y] = k.split(',').map(Number); g(T[v], a, y, 1, 1) }
  ;[[-1, 51], [3, 45], [-4, 41], [1, 37], [-7, 31], [6, 32], [-1, 27], [9, 23], [-10, 19], [-3, 17], [4, 18], [12, 11], [-13, 10], [-6, 9], [1, 11]].forEach(([a, b], i) => { lamp(['#F6C945', '#E8604E', '#8CC4E8', '#F39AB0'][i % 4], c + a, B - b, i); g('#28473f', c + a, B - b + 2, 2, 1) }); lamp('star', c - 4, B - 65, 0)
}
/** 커튼 한 폭: 주름이 지고 가운데를 끈으로 묶는다. s는 벽 쪽(왼쪽 -1, 오른쪽 1) */
function drape(g, e, y0, y1, [d, m, l], s) { const k = y0 + Math.round((y1 - y0) * .66); for (let y = y0; y < y1; y++) { const n = y > k + 1 ? Math.max(0, 2 - (y - k >> 2)) : Math.max(0, 2 - (k - y >> 2)), a = s < 0 ? e : e + n, w = 8 - n; g(K, a - 1, y, w + 2, 1); for (let i = 0; i < w; i++) g(y < y0 + 2 ? d : [m, l, m, d, m, l, m, d][s < 0 ? i : 7 - i], a + i, y, 1, 1) } g(K, e - 1, y1, 10, 1); g('#F6C945', s < 0 ? e : e + 2, k, 6, 1); g('#C9963A', s < 0 ? e : e + 2, k + 1, 6, 1) }
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
/** 띠가 만나는 좁은 곳에만 점을 섞는다. 넓게 섞으면 벽이 지저분해 보인다 */
const step = (v, a, y) => { const f = Math.floor(v), t = v - f; return f + (t < .36 ? 0 : t > .64 ? 1 : (t - .36) / .28 > (B4[y % 4 * 4 + a % 4] + .5) / 16 ? 1 : 0) }
const DARK = [.6, .5, .72], SUN = [1.17, 1.13, .98], SET2 = [1.24, 1.03, .8], DULL = [1.08, 1.09, 1.1]
/** 빛과 그늘: f(점)가 0보다 작으면 자줏빛 그늘, 크면 볕. 네 단으로 끊는다 */
function light(x, W, H, f, sun, DK = DARK) { const d = x.getImageData(0, 0, W, H), p = d.data; for (let y = 0; y < H; y++) for (let a = 0; a < W; a++) { const v = step(Math.max(-1, Math.min(1, f(a, y))) * 5, a, y) / 5; if (!v) continue; const q = v < 0 ? DK : sun, u = Math.abs(v), i = (y * W + a) * 4; for (let k = 0; k < 3; k++) p[i + k] = Math.min(255, p[i + k] * (1 + (q[k] - 1) * u)) } x.putImageData(d, 0, 0) }
/** 물건을 놓는다: 벽에는 창 반대쪽으로 그림자가 지고, 바닥에는 발밑이 어둡다 */
function place(o, s, W, H, F, dx, pane) { const A = s.x.getImageData(0, 0, W, H).data, d = o.x.getImageData(0, 0, W, H), p = d.data, on = (a, y) => a >= 0 && a < W && y >= 0 && y < H && A[(y * W + a) * 4 + 3] > 200, dk = (i, q) => { for (let k = 0; k < 3; k++) p[i + k] *= q[k] }; for (let y = 0; y < H; y++) for (let a = 0; a < W; a++) if (!on(a, y)) { const i = (y * W + a) * 4; if (pane?.[i + 3]) continue /* 유리에는 그림자가 지지 않는다 */; if (y < F ? on(a - dx, y - 2) || on(a - (dx >> 1), y - 1) : false) dk(i, [.72, .62, .78]); else if (y >= F && (on(a, y - 1) || on(a - dx, y - 1))) dk(i, [.62, .54, .66]); else if (y >= F && (on(a, y - 2) || on(a - dx, y - 2) || on(a - dx * 2, y - 1))) dk(i, [.8, .72, .8]) } o.x.putImageData(d, 0, 0); o.x.drawImage(s.c, 0, 0) }
/** 밤: 불빛 가까이는 따뜻하게, 먼 곳은 푸르게. 여섯 단계로 끊어 도트 결을 살린다 */
function dim(x, W, H, L, keep) { const d = x.getImageData(0, 0, W, H), p = d.data, A = [.44, .42, .64], B = [1.06, .93, .76]; for (let y = 0; y < H; y++) for (let a = 0; a < W; a++) { let l = 0; for (const [cx, cy, r, k] of L) l += k * Math.max(0, 1 - Math.hypot(a - cx, (y - cy) * 1.1) / r); l = Math.min(1, l) * 6; const v = Math.min(6, step(l, a, y)) / 6, i = (y * W + a) * 4; if (keep?.has(i)) continue; for (let k = 0; k < 3; k++) p[i + k] = Math.min(255, p[i + k] * (A[k] * (1 - v) + B[k] * v)) } x.putImageData(d, 0, 0) }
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
  if (top) { g(nt('#4f3342'), 0, 0, W, top); for (let a = 0, j = 0; a < W; a += 13, j++) { g(nt(j % 2 ? '#5B3B4A' : '#553747'), a, 0, 12, top - 6); g(nt('#6a4758'), a, 0, 1, top - 6); g(nt('#3f2836'), a + 12, 0, 1, top - 6) } g(nt('#3f2836'), 0, top - 8, W, 2); g(nt('#3a2230'), 0, top - 7, W, 1); g(nt('#8A5A3E'), 0, top - 6, W, 5); g(nt('#B07A50'), 0, top - 6, W, 1); g(nt('#6b4232'), 0, top - 2, W, 1); g(nt('#3a2230'), 0, top - 1, W, 1); for (let a = 6; a < W; a += 21) g(nt('#744833'), a, top - 4, 8, 1) }
  if (front) { g(nt('#A9713F'), 0, y, W, front); g(nt('#3a2230'), 0, y, W, 1); g(nt('#DDAE74'), 0, y + 1, W, 1); g(nt('#C08850'), 0, y + 2, W, 2); g(nt('#7A4A24'), 0, y + 4, W, 1); for (let d = 5; d < front; d += 6) { g(nt('#8E5E32'), 0, y + d + 5, W, 1); g(nt('#B9824C'), 0, y + d, W, 1); for (let a = d * 7 % 31; a < W; a += 38) { g(nt('#8E5E32'), a, y + d, 1, 5); g(nt('#9A6638'), a + 11, y + d + 3, 8, 1) } } }
  return { u: o.c.toDataURL(), a: lay1(q.A).c.toDataURL(), b: lay1(q.B).c.toDataURL(), fire: q.fire }
}
function room1(r, W, H, now, wx, X) {
  const o = layer(W, H), A = layer(W, H), B = layer(W, H), { x, g } = o, F = H - FLOOR, c = W >> 1, ox = (W - RW) / 2 | 0, night = isNight(now), more = Math.max(0, F - 55), dy = F - OLD, up = dy - (more * .5 | 0), gray = isGray(wx), H0 = new Date(now).getHours(), low = !night && (H0 >= 17 || H0 < 7)
  const lx = Math.max(0, ox), rx = Math.min(W - RW, ox), right = X && r.right === 'none' ? 'fire' : r.right, tr = !X ? null : r.left === 'none' ? lx : right === 'none' ? W - 36 : null, L = [[c, H - LANE - 4, 40, .5]], after = []
  const wb = F - 19 - (more * .22 | 0), wa = Math.max(15, wb - 24 - (more * .4 | 0)), ww = r.win === 'round' || r.win === 'port' ? Math.min(28, wb - wa) : wb - wa, wt = wa + (wb - wa - ww >> 1), gy = Math.min(15, wa - 9), wm = wt + (ww >> 1), cw = c - (W < RW && right === 'fire' && r.win !== 'big' ? 4 : 0) /* 좁은 폰에서는 벽난로가 창을 덜 가리게 */, sun = r.win !== 'none' && !night
  // 벽과 바닥
  wall(o, r.wall, W, F, ox)
  if (r.wall === 'plain') {
    if (X) { g('#B8614F', 0, 0, W, F); for (let a = 0; a < W; a += 8) { g('#AE5847', a, 0, 4, F); g('#C06B57', a + 4, 0, 1, F) } for (let y = 6, j = 0; y < F - 22; y += 10, j++) for (let a = j % 2 ? 6 : 14; a < W; a += 16) { g('#DB9272', a, y, 1, 3); g('#DB9272', a - 1, y + 1, 3, 1) } }
    g('#7A4A24', 0, F - 19, W, 1); g('#E3B377', 0, F - 18, W, 1); g('#C98F55', 0, F - 17, W, 15); g('#A97440', 0, F - 16, W, 1); for (let a = 3; a < W; a += 14) { g('#A06A3A', a, F - 14, 10, 10); g('#DDAE74', a + 1, F - 5, 10, 1); g('#DDAE74', a + 10, F - 13, 1, 9); g('#BF854B', a + 1, F - 13, 9, 8); g('#C98F55', a + 2, F - 12, 7, 6) }
  } else g('#A97440', 0, F - 3, W, 1)
  g('#8A5A34', 0, F - 3, W, 1); g('#7A4A24', 0, F - 2, W, 2); (FLOORS[r.floor] ?? FLOORS.wood)(g, W, F, H); g('#3a223040', 0, F, W, 1); g('#3a22301c', 0, F + 1, W, 1)
  if (r.rug !== 'none') { if (r.rug === 'round' || r.rug === 'paw') oval(g, '#3a223030', c, H - 13, 37, 11); (RUGS[r.rug] ?? RUGS.round)(g, c, H - 15, X) }
  const ha = right === 'fire' ? rx + 86 : null
  const px = x.getImageData(2, F >> 1, 1, 1).data, deep = (px[0] + px[1] + px[2]) / 3 > 190 ? .2 : .62 // 밝은 벽지는 그늘이 도드라져 약하게 넣는다
  light(x, W, H, (a, y) => { const e = Math.abs(a - c) / (W / 2), q = y < F ? -deep * Math.max(0, 1 - y / 26) - deep * .7 * e ** 3 : -.5 * Math.max(0, Math.hypot(e, (y - F - 18) / 34) - .72); let v = q * (night ? .6 : 1); if (sun) v += (gray ? .55 : 1) * (y < F ? deep * 1.3 * Math.max(0, 1 - Math.hypot((a - cw) * .8, y - wm) / (ww * 1.25)) : .5 * Math.max(0, 1 - Math.hypot(a - cw + 6, (y - F - 14) * 1.9) / 34)); if (ha !== null && !night) v += .75 * Math.max(0, 1 - Math.hypot(a - ha, (y - F - 6) * 1.5) / 24); return v }, low ? SET2 : gray ? DULL : SUN, deep < .3 ? [.74, .66, .72] : DARK)
  // 창으로 든 볕이 바닥에 눕는다. 물건보다 먼저 그려야 물건 위에 뿌옇게 얹히지 않는다
  if (sun && !gray) for (let y = 0; y < 22; y++) for (const e of [-15, -2]) { x.fillStyle = low ? '#FFB36B52' : '#FFF3B85c'; x.fillRect(cw + e - (y >> 1), F + 3 + y, 12, 1); if (y > 1 && y < 20) x.fillRect(cw + e + 2 - (y >> 1), F + 3 + y, 8, 1) }
  let glassAt = null; const obj = (f, dx, onto = o) => { const s = layer(W, H); f(s.g, s.x); place(onto, s, W, H, F, dx, glassAt) }
  // 창과 커튼. 유리 자리는 적어 두었다가 밤에 어둡게 하지 않고, 앞에 놓인 물건은 가리지 않는다
  const glass = (g, x, ph) => (a, b, w, h, ring, cut) => { x.save(); x.beginPath(); if (ring) for (let y = -ring[2]; y <= ring[2]; y++) { const q = Math.round(Math.sqrt(ring[2] ** 2 - y * y)); x.rect(ring[0] - q, ring[1] + y, q * 2, 1) } else if (cut) for (let y = 0; y < h; y++) { const q = cut(b + y); x.rect(a + q, b + y, w - q * 2, 1) } else x.rect(a, b, w, h); x.clip(); ph(a, b, w, h); x.restore() }
  let pane = null; const fa = layer(W, H), fb = layer(W, H)
  if (r.win !== 'none') {
    const s = seasonOf(now), white = wx === 'snow' || X && !gray, hill = night ? white ? ['#C4D0E8', '#A3B1D3', '#8492BC'] : ['#3f5a55', '#334a4a', '#3d4f63'] : white ? ['#F4F9FB', '#DCE7F2', '#BDD0E4'] : { spring: ['#A9CF86', '#8CC06A', '#9CCBB0'], summer: ['#8CC06A', '#5FA05A', '#86BDA6'], fall: ['#E3A95C', '#C9853F', '#C9A08C'], winter: ['#C3CBB4', '#A9B59A', '#B4C4C6'] }[s], leaf = { spring: '#F39AB0', summer: '#3f7a45', fall: '#D9722F', winter: '#6b7a5a' }[s]
    const out = (a, b, w, h) => {
      skyAt(g, a, b, w, h, now, gray && wx !== 'fog' ? 'cloud' : wx); const e = b + h; if (!gray) for (let y = 7; y < h; y++) for (let i = 0; i < w; i++) { const v = step((y - 7) / (h - 7) * 3, i, y); if (v) g(night ? ['#6a6fae30', '#7a78b850', '#8a80c070'][v - 1] : low ? ['#FFE0A840', '#FFE6B870', '#FFF0D090'][v - 1] : ['#ffffff30', '#ffffff58', '#ffffff80'][v - 1], a + i, b + y, 1, 1) }
      oval(g, hill[2], a + (w >> 1) - 5, e - 2, w >> 2, 9); oval(g, hill[2], a + w - 4, e - 1, w >> 2, 7); oval(g, hill[1], a + w - (w >> 2), e + 1, w >> 1, 6); oval(g, hill[0], a + (w >> 2), e + 1, w >> 1, 6)
      const q = a + (w * .27 | 0), t2 = a + (w * .68 | 0); g('#5a3a26', q, e - 9, 1, 5); oval(g, leaf, q, e - 11, 3, 3); g('#ffffff3a', q - 1, e - 13, 3, 1); g('#3a22302e', q - 2, e - 9, 5, 1); if (white) { g('#F4F9FB', q - 2, e - 14, 4, 1); g('#F4F9FB', q - 3, e - 12, 2, 1) }
      g(K, t2, e - 9, 7, 5); g(night ? '#4a3a52' : '#8f5a4a', t2 + 1, e - 8, 5, 4); g(night ? '#5b4a70' : '#C96F5A', t2 - 1, e - 11, 9, 3); g(white ? '#F4F9FB' : '#ffffff40', t2 - 1, e - 11, 9, 1); g(night ? '#4a3a52' : '#8f5a4a', t2 + 5, e - 13, 2, 2); g(night ? '#FFE28A' : '#8CC4E8', t2 + 2, e - 7, 2, 2)
    }
    const fall = ph => (a, b, w, h) => { const q = ph ? fb.g : fa.g, sn = wx === 'snow' || X && !gray && night, wet = wx === 'rain' || wx === 'storm'; if (sn) for (let i = 0; i < w * h / 48; i++) q('#fff', a + (i * 11 + ph * 2) % w, b + 1 + (i * 7 + ph * 4) % (h - 3), 1, 1); if (wet) for (let i = 0; i < w * h / 42; i++) q('#DCEBF5', a + i * 7 % w, b + 1 + (i * 11 + ph * 5) % (h - 4), 1, 3) }
    const f = WINS[r.win] ?? WINS.square, no = () => {}, m = layer(W, H); obj(g => f(g, cw, wt, wt + ww, () => {}), 2); f(g, cw, wt, wt + ww, glass(g, x, out)); f(no, cw, wt, wt + ww, glass(fa.g, fa.x, fall(0))); f(no, cw, wt, wt + ww, glass(fb.g, fb.x, fall(1))); f((q, a, b, w, h) => m.x.clearRect(a, b, w, h), cw, wt, wt + ww, glass(m.g, m.x, (a, b, w, h) => m.g('#fff', a, b, w, h)))
    glassAt = m.x.getImageData(0, 0, W, H).data; const cu = CURTAIN[r.win]; if (cu) { const q = X ? ['#8f2436', '#C23D38', '#E8604E'] : r.win === 'big' ? ['#C9587F', '#E8729A', '#F9A3B8'] : ['#6496B4', '#8FC0D4', '#BFE3EC']; obj(g => { for (const [s, e] of [[-1, cw - cu - 4], [1, cw + cu - 4]]) drape(g, e, wa - 1, wb + 4, q, s); g(K, cw - cu - 7, wa - 4, cu * 2 + 14, 4); g('#A9774A', cw - cu - 6, wa - 3, cu * 2 + 12, 1); g('#7A4A24', cw - cu - 6, wa - 2, cu * 2 + 12, 1); for (const e of [cw - cu - 9, cw + cu + 6]) { g(K, e, wa - 4, 3, 4); g('#F6C945', e + 1, wa - 3, 1, 2) } }, 2) }
    pane = [glassAt, x.getImageData(0, 0, W, H).data]
  }
  const old = (f, id, dx, d, w) => (_, x) => { const s = layer(RW, H), q = (col, a, b, w, h) => s.g(col, a, b + d, w, h); f(q, now, seasonOf(now)); if (w === 1) for (let a = dx % RW - (dx > 0 ? RW : 0); a < W; a += RW) x.drawImage(s.c, a, 0); else if (w === 0) { x.drawImage(s.c, 0, 0, 52, H, lx - (id === 'frame' && W < RW ? 9 : 0) /* 좁은 폰에서는 액자가 커튼과 겹치지 않게 */, 0, 52, H); x.drawImage(s.c, 52, 0, 52, H, rx + 52, 0, 52, H) } else x.drawImage(s.c, dx, 0) }, put = (id, f, dx) => night && SET.GLOW.test(id) ? after.push(() => f(g, x)) : obj(f, dx)
  if (r.hang !== 'none' && !(tr === lx && /^(frame|shelf|stars)$/.test(r.hang))) { const wide = r.hang === 'flags' || r.hang === 'lights'; if (r.hang === 'plants') for (const a of [[10, lx], [16, lx], [80, rx], [86, rx], [92, rx], [98, rx]]) g('#A9774A', a[0] + a[1], 0, 1, up); put(r.hang, old(SET.HANG[r.hang], r.hang, wide ? ox : lx, wide ? gy - 1 : up, +wide), 1) }
  const lamp = (q, a, b, i) => { const w = q === 'star' ? null : 2; for (const e of [g, ...(i % 2 ? [A.g] : [B.g]), ...(i % 4 === 0 ? [A.g] : [])]) if (w) { e(q, a, b, w, w); e('#ffffffb0', a, b, 1, 1) } else rows(e, ['....o....', '...oYo...', '.ooyYyoo.', 'oyyYwYyyo', '.oyYYYyo.', '..oyYyo..', '.oyyoyyo.', '.oo...oo.'], a, b) }, lit = []
  if (X) {
    for (let a = 0; a < W; a++) { const y = gy + Math.round(Math.abs(Math.sin(a / W * Math.PI * 3)) * 4); g('#3a223040', a, y + 4, 1, 1); g('#28473f', a, y - (a % 3 === 0 ? 1 : 0), 1, 4 + (a % 4 === 1 ? 1 : 0)); g('#3a6a47', a, y, 1, 2); if (a % 3) g('#6ba254', a, y + (a % 2), 1, 1); if (a % 6 === 3) lamp(['#F6C945', '#E8604E', '#8CC4E8', '#5FD06A'][(a / 6 | 0) % 4], a, y + 3, a / 6 | 0) }
    if (more > 8 && r.hang !== 'clock') obj(g => { const a = W - 17, y = F - 47; oval(g, K, a, y, 8, 8); for (let j = -7; j <= 7; j++) for (let i = -7; i < 7; i++) { const d = Math.hypot(i + .5, j); if (d < 7.4 && d > 3.6) g(['#28473f', '#3a6a47', '#559150', '#82b65c'][Math.max(0, Math.min(3, Math.round(1.6 - (i + j) / 8 + ((i * 3 + j * 5 + 90) % 4 - 1.5) * .5)))], a + i, y + j, 1, 1); else if (d <= 2.7) g(r.wall === 'plain' ? '#A8533F' : '#3a223080', a + i, y + j, 1, 1) } for (const [q, e] of [[-5, -4], [4, -4], [-6, 2], [5, 2], [0, -6]]) { g('#E8604E', a + q, y + e, 1, 1); g('#F6C945', a + q, y + e - 1, 1, 1) } rows(g, ['.rr.rr.', 'orRrRro', '.orRro.', '.oo.oo.'], a - 3, y + 5) }, 2)
  }
  for (const [id, dx, side] of [[r.left, lx, -2], [right, rx, 2]]) if (id !== 'none' && id !== 'fire') put(id, old(SET.FURN[id], id, dx, dy), side)
  let fire = null; if (right === 'fire') { const a = rx + 71; obj(g => hearth(g, a, F, X), 2); fire = { x: a + 8, y: FLOOR - 6 }; L.push([a + 15, F, 52, 1.1]); rows(g, FIRE[0].slice(11), a + 8, F + 3) }
  if (tr !== null) {
    obj(g => tree(g, tr, F, () => {}), -2); tree(() => {}, tr, F, lamp); L.push([tr + 17, F - 18, 34, .6])
    obj(g => { rows(g, ['..YY.yy..', '...oyo...', 'ooooooooo', 'orryYyrRo', 'oRRyyyRRo', 'orryYyrRo', 'orryYyrRo', 'ooooooooo'], tr + 1, F + 12); rows(g, ['..ww.SS..', '...owo...', 'ooooooooo', 'oBBwwwBbo', 'obbSwSbbo', 'oBBwwwBbo', 'ooooooooo'], tr + 23, F + 11) }, -1)
  }
  let keep = null; if (pane) { const n = x.getImageData(0, 0, W, H).data, [m, was] = pane; keep = new Set; for (let i = 0; i < m.length; i += 4) if (m[i + 3] && n[i] === was[i] && n[i + 1] === was[i + 1] && n[i + 2] === was[i + 2]) keep.add(i); for (const [s, q] of [[fa, A], [fb, B]]) { const d = s.x.getImageData(0, 0, W, H); for (let i = 0; i < d.data.length; i += 4) if (!keep.has(i)) d.data[i + 3] = 0; s.x.putImageData(d, 0, 0); q.x.drawImage(s.c, 0, 0) } }
  if (night) dim(x, W, H, L, keep); for (const f of after) f()
  return { o, A, B, fire, night }
}
