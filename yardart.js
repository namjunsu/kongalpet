// 마당 그림: 숲과 풀밭, 작은 집, 땅속, 밤손님. 점 하나는 화면의 3px
import { monster } from './monster.js'; import { bake, P } from './art.js'; import { COLS, KIND, ROWS } from './guard.js'
export const layer = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return { c, x, g: (q, a, b, w, h) => { x.fillStyle = q; x.fillRect(a, b, w, h) } } }
export const oval = (g, q, cx, cy, rx, ry) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(1 - y * y / (ry * ry + 1))); g(q, cx - w, cy + y, w * 2, 1) } }
export const K = '#2b1a2b'; const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
export const im = u => new Promise(r => { const i = new Image; i.onload = () => r(i); i.src = u })
export const hash = (a, b) => { let h = a * 374761393 + b * 668265263 | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) % 1000 / 1000 }
export const nz = (x, y) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, s = t => t * t * (3 - 2 * t); return (hash(a, b) * (1 - s(u)) + hash(a + 1, b) * s(u)) * (1 - s(v)) + (hash(a, b + 1) * (1 - s(u)) + hash(a + 1, b + 1) * s(u)) * s(v) }
export const band = (v, n, a, y) => { v = Math.max(0, Math.min(.999, v)) * n; const f = Math.floor(v), t = v - f; return Math.min(n - 1, f + (t < .35 ? 0 : t > .65 ? 1 : (t - .35) / .3 > (B4[(y & 3) * 4 + (a & 3)] + .5) / 16 ? 1 : 0)) }
export const LEAF = { oak: ['#2c5a4a', '#3f7d4c', '#6ba44e', '#a4c95a'], pine: ['#1f4a4c', '#2f6b5c', '#4c9070', '#84b87e'], lime: ['#3f6a34', '#66933c', '#96b848', '#c9d968'] }
/** 잎 뭉치: 공 여럿을 녹여 붙이고 잎 낱알만큼 흔들어 왼쪽 위에서 비춘다 */
function crown(l, balls, C) { const M = new Map(), put = (a, y, c) => M.set(a + ',' + y, c); for (const [bx, by, r] of balls) for (let y = -r - 1; y <= r + 1; y++) for (let a = -r - 1; a <= r + 1; a++) { const d = Math.hypot(a, y * 1.12) / r + (hash(bx + a >> 1, by + y >> 1) - .5) * .26; if (d > 1) continue; const v = .56 - (a * .32 + y * .62) / r * .62 + (hash((bx + a) * 3 >> 1, (by + y) * 3 >> 1) - .5) * .34; put(bx + a, by + y, C[band(v, 4, bx + a, by + y)]) } edge(l, M) }
function pine(l, c, b, h, w, C) { const M = new Map(); for (let y = 0; y < h; y++) { const q = y % 7 / 7, r = Math.round((y / h * .82 + .1 + q * .18) * w); for (let a = -r; a <= r; a++) { const v = .62 - a / w * .4 - q * .42 + (y % 7 === 0 ? .2 : 0) + (hash(a + c, y >> 1) - .5) * .22; if (Math.abs(a) === r && hash(a, y) > .6) continue; M.set((c + a) + ',' + (b - h + y), C[band(v, 4, a + 99, y)]) } } edge(l, M) }
function edge(l, M) { for (const k of M.keys()) { const [a, y] = k.split(',').map(Number); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!M.has((a + i) + ',' + (y + j))) l.g(K, a + i, y + j, 1, 1) } for (const [k, c] of M) { const [a, y] = k.split(',').map(Number); l.g(c, a, y, 1, 1) } }
export const oak = (s = 1, C = LEAF.oak) => { const l = layer(30, 34), q = v => Math.round(v * s); l.g(K, 13, 22, 5, 12); l.g('#7A4A24', 14, 22, 3, 11); l.g('#A9774A', 14, 22, 1, 11); crown(l, [[15, 16, q(9)], [9, 17, q(6)], [21, 17, q(6)], [15, 9, q(7)]], C); return l.c }
export const fir = (h, w, C = LEAF.pine) => { const l = layer(w * 2 + 6, h + 6); l.g(K, w + 1, h - 1, 4, 6); l.g('#7A4A24', w + 2, h - 1, 2, 5); pine(l, w + 3, h, h - 1, w, C); return l.c }
export const bush = (C = LEAF.oak) => { const l = layer(18, 13); crown(l, [[6, 7, 4], [12, 7, 4], [9, 5, 4]], C); return l.c }
export const rock = (w, h) => { const l = layer(w + 2, h + 2), M = new Map(), C = ['#5b5264', '#7d7484', '#a39aa4', '#cbc3c4']; for (let y = 0; y < h; y++) for (let a = 0; a < w; a++) { const u = (a + .5) / w * 2 - 1, v = (y + .5) / h * 2 - 1; if (u * u * .9 + v * v * (v < 0 ? 1 : .55) > 1) continue; M.set((a + 1) + ',' + (y + 1), C[band(.55 - u * .3 - v * .42 + (hash(a >> 1, y >> 1) - .5) * .12, 4, a, y)]) } edge(l, M); return l.c }
export const rows = (g, L, a, b, pal) => L.forEach((r, y) => { for (let i = 0; i < r.length; i++) if (pal[r[i]]) g(pal[r[i]], a + i, b + y, 1, 1) })
const Q = { o: K, w: '#FFF8E8', W: '#D9C2A8', a: '#7A4A24', A: '#A9774A', b: '#D9A066', y: '#FFE27A', Y: '#F6C945', n: '#E08A2E', r: '#E8604E', R: '#A8322C', c: '#F0904A', C: '#B8602E', s: '#E6EDF5', S: '#9FB0C8', p: '#C9A2FF', V: '#8A5BD0', g: '#6ba44e', G: '#3f7d4c', k: '#5b5264', B: '#8CC4E8', d: '#4a3040' }
const art = L => { const l = layer(Math.max(...L.map(r => r.length)), L.length); rows(l.g, L, 0, 0, Q); return l.c }
export const ICON = {
  cu: art(['...ooo...', '..occCo..', '.occwcCo.', 'occcccCCo', 'ocCccCCCo', '.oCCCCCo.', '..ooooo..']), ag: art(['...ooo...', '..oswSo..', '.osswSSo.', 'osswssSSo', 'oSsssSSSo', '.oSSSSSo.', '..ooooo..']), st: art(['....o....', '...opo...', '...opo...', 'ooopppooo', '.oppwpVo.', '..oppVo..', '.oppoVVo.', '.oo...oo.']),
  acorn: art(['...oo...', '..oaao..', '.oaAAao.', 'oaaAAaao', '.obbbno.', '.obwbno.', '..obno..', '...oo...']), light: art(['..oooo..', '..oaao..', '.oYYYYo.', 'oYyyyyYo', 'oYywwyYo', 'oYyyyyYo', '.oYYYYo.', '..oaao..', '...oo...']), off: art(['..oooo..', '..oaao..', '.oddddo.', 'odkkkkdo', 'odkkkkdo', 'odkkkkdo', '.oddddo.', '..oaao..', '...oo...']),
  fence: art(['.oo..oo..oo.', 'obbooobooobo', 'obAoobAoobAo', 'obAbbbAbbbAo', 'obAooobooobo', 'obAbbbAbbbAo', 'obAoobAoobAo', 'obAoobAoobAo', '.oo..oo..oo.']), gun: art(['.....ooo...', '....okkSo..', '...okkkSo..', '..okkkSo...', '.oakkSo....', 'oaAakoo....', 'oAaAao.....', '.oaAo......', '..oo.......']), arm: art(['..oooo...', '.oaAAao..', 'oaAAAAao.', 'oaaaaaao.', '.obbbnno.', '.obwbnno.', '.obbbnno.', '..obnno..', '...ooo...']),
  dig: art(['.oooooo...', 'oSssssSoo.', '.ooooaaSSo', '...oaAo.So', '..oaAo..oo', '.oaAo.....', 'oaAo......', 'oAo.......', '.o........']), bag: art(['...ooo...', '..oAoAo..', '.oooooo..', 'obbbbbAo.', 'obYYbbAo.', 'obYYbbAo.', 'obbbbAAo.', '.ooooooo.']), bell: art(['....o....', '...oYo...', '..oyYYo..', '..oyYYo..', '.oyyYYno.', '.oyYYYno.', 'oyYYYYnno', 'ooooooooo', '...oao...']), lamp: art(['..oooo...', '.oaaaao..', '.oVppVo..', 'oVpwwpVo.', 'oVpwwpVo.', '.oVppVo..', '.oaaaao..', '..oooo...']),
}
/** 작은 집: 앞에서 비스듬히. on은 켜진 등불의 수(다섯) */
export function hut(on, gun) {
  const l = layer(52, 44), g = l.g, R = ['#3f4358', '#565c74', '#6f778c', '#8d96a4']
  for (let y = 0; y < 24; y++) { const w = Math.min(23, 5 + Math.round(y * 1.1)); g(K, 26 - w - 1, y + 2, w * 2 + 2, 1); for (let a = -w; a < w; a++) { const s = Math.abs(a + .5) / w, row = y % 5, col = (a + 60 + (y / 5 | 0) * 3) % 7; let v = a < 0 ? .76 - s * .12 : .46 - s * .1; if (row === 4) v -= .24; if (col === 0) v -= .16; v += (hash((a + 60 + (y / 5 | 0) * 3) / 7 | 0, y / 5 | 0) - .5) * .22; g(R[Math.max(0, Math.min(3, v * 4 | 0))], 26 + a, y + 2, 1, 1) } }
  g(K, 20, 1, 12, 1); g('#A7AFBA', 21, 2, 10, 1); g(K, 36, 0, 7, 11); g('#A5533F', 37, 3, 5, 8); g('#C9775C', 37, 3, 2, 8); g('#D9C2A8', 37, 1, 5, 2)
  g(K, 5, 24, 42, 19); for (let y = 24; y < 42; y++) g(y % 4 === 3 ? '#C9A070' : '#E6C592', 6, y, 40, 1); g('#A9774A', 6, 24, 40, 2); g(K, 5, 26, 42, 1)
  for (const a of [8, 35]) { g(K, a, 29, 9, 9); g('#FFF1D2', a + 1, 30, 7, 7); g(on ? '#FFE9A0' : '#5a6480', a + 2, 31, 5, 5); g('#FFF1D2', a + 4, 31, 1, 5); g(K, a - 1, 38, 11, 3); g('#A9774A', a, 39, 9, 1); for (let i = 0; i < 5; i++) g(['#F39AB0', '#F6C945', '#E8604E'][i % 3], a + i * 2, 37 + i % 2, 1, 1) }
  g(K, 20, 27, 12, 16); g('#A5533F', 21, 28, 10, 14); g('#C9775C', 21, 28, 10, 1); g('#8f4a3e', 26, 29, 1, 13); g(on ? '#FFE9A0' : '#5a6480', 23, 30, 6, 4); g('#F6C945', 29, 36, 1, 2); g(K, 17, 42, 18, 2); g('#D9A066', 18, 42, 16, 1)
  for (let i = 0; i < 5; i++) { const a = 6 + i * 10, y = 25 + (i % 2 ? 1 : 0); g(K, a - 1, y, 4, 5); g(i < on ? '#FFE27A' : '#5b5264', a, y + 1, 2, 3); if (i < on) g('#FFF8E8', a, y + 1, 1, 1) }
  if (gun) { g(K, 22, 0, 9, 5); g('#7d7484', 23, 0, 7, 4); g('#a39aa4', 23, 0, 7, 1) } return l.c
}
/** 울타리 한 칸. v는 남은 힘 0~1 */
export function fence(w, v) { const l = layer(w, 13), g = l.g; if (v <= 0) { for (const a of [2, w - 5]) { g(K, a, 9, 3, 4); g('#A9774A', a + 1, 10, 1, 2) } return l.c } const n = Math.max(2, w / 6 | 0), hi = v < .34 ? 3 : v < .67 ? 1 : 0; g(K, 0, 4, w, 3); g('#D9A066', 0, 5, w, 1); g(K, 0, 8, w, 3); g('#A9774A', 0, 9, w, 1); for (let i = 0; i < n; i++) { const a = Math.round(i * w / n) + 1, d = i % 2 ? hi : 0; g(K, a, 1 + d, 4, 12 - d); g(i % 2 ? '#D9A066' : '#E6B87C', a + 1, 2 + d, 2, 10 - d); g('#A9774A', a + 2, 3 + d, 1, 9 - d); if (!d) g(K, a, 1, 1, 1) } return l.c }
/** 풀밭과 숲. 집과 울타리는 따로 그린다 */
export function field(W, H, top) {
  const o = layer(W, H), { x, g } = o, G = ['#5f9147', '#7fad4c', '#98c052', '#b3d060'], c = W >> 1
  for (let y = 0; y < H; y++) for (let a = 0; a < W; a++) g(G[band(.5 + (nz(a * .055, y * .07) - .5) * .9 + (nz(a * .24, y * .28) - .5) * .28, 4, a, y)], a, y, 1, 1)
  for (let y = top - 6; y < H; y++) { const m = c + Math.sin(y * .06) * 9 * Math.max(0, 1 - (y - top) / (H - top - 30)); for (let a = Math.round(m) - 8; a < m + 8; a++) if (Math.abs(a - m) + (hash(a >> 1, y >> 1) - .5) * 4 < 6) g(['#D9B07A', '#E3C08C', '#CFA26C'][hash(a >> 1, y >> 1) * 3 | 0], a, y, 1, 1) }
  for (let i = 0; i < W * H / 260; i++) { const a = hash(i, 71) * W | 0, y = top + (hash(i, 13) * (H - top - 6) | 0), p = x.getImageData(a, y, 1, 1).data; if (p[0] > 200) continue; if (i % 5) { g('#5f9147', a, y, 1, 2); g('#5f9147', a + 2, y, 1, 2); g('#c9dc70', a + 1, y - 1, 1, 2) } else { const q = ['#fffdf4', '#F6C945', '#F39AB0'][i % 3]; g(q, a, y, 3, 1); g(q, a + 1, y - 1, 1, 3); g('#E08A2E', a + 1, y, 1, 1) } }
  const L = []; for (let j = 0; j < 4; j++) for (let a = -10 + j % 2 * 9; a < W + 8; a += 17) L.push([(a * 7 + j * 3 & 7) % 3 ? oak(1, (a + j) % 2 ? LEAF.oak : LEAF.lime) : fir(30, 9), a + (hash(a, j) * 6 | 0), top - 18 + j * 7 + (hash(j, a) * 4 | 0)])
  for (const [s, f] of [[-1, 0], [1, 1]]) for (let y = top + 22; y < H - 8; y += 19) L.push([y % 2 ? bush(LEAF.lime) : bush(), s < 0 ? -9 + (hash(y, 2) * 4 | 0) : W - 9 + (hash(y, 3) * 4 | 0), y + f * 6])
  L.push([rock(12, 8), 9, H - 12], [rock(9, 6), W - 20, H - 9]); L.sort((a, b) => a[2] - b[2]); for (const [i, a, b] of L) { const w = i.width >> 1; for (let y = -3; y <= 3; y++) { const q = Math.round(w * .8 * Math.sqrt(1 - y * y / 10)); g('#1f3a3a48', a + w - q + 2, b + y - 1, q * 2, 1) } x.drawImage(i, a, b - i.height) }
  return o.c
}
const DIRT = [['#8a5a3c', '#9c6a46', '#74482f', '#b07e56'], ['#7a5046', '#8c5f52', '#643e38', '#a27264'], ['#5c5268', '#6d627a', '#4a4256', '#857a92'], ['#463a5c', '#56486e', '#372d4a', '#6c5c88']], STONE = ['#5b5264', '#7d7484', '#a39aa4', '#cbc3c4']
export const chest = art(['..oooooooooo..', '.oAAAAAAAAAAo.', 'oAbbbbbbbbbbAo', 'oAaaaaYYaaaaAo', 'oooooYwwYooooo', 'oAbbboYYobbbAo', 'oAbbbbbbbbbbAo', 'oAaaaaaaaaaaAo', '.oooooooooooo.'])
/** 땅속. seen은 펫이 알아본 칸. 처음 보는 광석은 가까이 가야 드러난다 */
export function soil(s, C, seen) {
  const o = layer(COLS * C, ROWS * C), { g, x } = o, G = s.g, open = (c, r) => r < 0 ? c === 3 : c >= 0 && c < COLS && r < ROWS && (!G[r * COLS + c] || G[r * COLS + c] > 6)
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const k = G[r * COLS + c], a = c * C, b = r * C, z = Math.min(3, r / ROWS * 4.4 | 0), D = DIRT[z], sn = seen[r * COLS + c]
    if (open(c, r)) { g(['#33221f', '#2c1d22', '#221b2b', '#1b1526'][z], a, b, C, C); for (let i = 0; i < 5; i++) g('#ffffff08', a + (hash(i, r * 9 + c) * (C - 3) | 0), b + (hash(c + i * 5, r) * (C - 2) | 0), 3, 1); if (!open(c, r - 1)) { g('#00000050', a, b, C, 3); g('#00000028', a, b + 3, C, 2) } if (!open(c - 1, r)) g('#00000038', a, b, 2, C); if (!open(c, r + 1)) g(D[3], a, b + C - 1, C, 1); if (k > 6) { const i = ICON[KIND[k].slice(1)]; x.drawImage(i, a + (C - i.width >> 1), b + C - i.height - 1) } continue }
    for (let y = 0; y < C; y++) for (let i = 0; i < C; i++) g(D[band(.34 + (nz((a + i) * .13, (b + y) * .17) - .5) * .55, 3, a + i, b + y) % 3], a + i, b + y, 1, 1); for (let i = 0; i < 3; i++) { const u = hash(c * 5 + i, r * 3) * (C - 4) | 0, v = hash(r * 7, c + i) * (C - 3) | 0; g(D[3], a + u, b + v, 2, 1); g(D[2], a + u, b + v + 1, 2, 1) }
    if (k === 2) { const m = rock(C - 2, C - 3); x.drawImage(m, a, b + 1) } // 바위는 멀리서도 보인다
    if (sn && k >= 3 && k < 6) { const [q, w, e] = { 3: ['#F0904A', '#FFC08A', '#A8502A'], 4: ['#D6E0EC', '#FFFFFF', '#8494B0'], 5: ['#C9A2FF', '#F2E6FF', '#7A4BC4'] }[k]; for (const [u, v, n] of [[.24, .3, 5], [.62, .22, 4], [.5, .62, 6], [.16, .7, 4], [.8, .72, 4]]) { const p = a + (u * C | 0), t = b + (v * C | 0), h = n >> 1; g(K, p - h - 1, t - 1, n + 2, 3); g(K, p - h, t - 2, n, 5); g(e, p - h, t, n, 2); g(q, p - h, t - 1, n, 2); g(w, p - h + 1, t - 1, 2, 1) } }
    if (sn && k === 6) x.drawImage(chest, a + (C - 14 >> 1), b + (C - 9 >> 1) + 1)
    if (!sn) { g('#160f1e58', a, b, C, C) }
    if (open(c, r - 1)) { g(K, a, b, C, 1); g(D[3], a, b + 1, C, 1) } if (open(c, r + 1)) g(K, a, b + C - 1, C, 1); if (open(c - 1, r)) g(K, a, b, 1, C); if (open(c + 1, r)) g(K, a + C - 1, b, 1, C)
  } return o.c
}
/** 밤손님 그림: [보통, 맞은 얼굴]. 알림 폭탄은 작고 마감은 크다 */
export async function foes() {
  const L = {}; for (const k of ['monday', 'nag', 'night', 'meet']) L[k] = await Promise.all([0, 1].map(f => im(monster(k, f, bake, P))))
  const ping = f => { const l = layer(13, 13), g = l.g; g(K, 5, 0, 3, 3); g('#F6C945', 6, 1, 1, 2); oval(g, K, 6, 7, 6, 5); oval(g, '#4C8F5E', 6, 7, 5, 4); oval(g, '#7CC08A', 6, 6, 5, 3); g('#CDEBD2', 3, 4, 3, 1); for (const a of [3, 8]) { g(K, a, 6, 2, f ? 2 : 3); if (!f) g('#fff', a, 6, 1, 1) } g(K, 5, 9 + f, 3, 1); g(K, 2, 11, 2, 2); g(K, 9, 11, 2, 2); return l.c }
  const due = f => { const l = layer(40, 40), g = l.g, x = l.x; for (const [c, w, h, q] of [[9, 5, 12, 0], [20, 7, 16, 1], [31, 5, 11, 0]]) for (let y = 0; y < h; y++) { const s = Math.round(w * y / h); g(K, c - s - 1, 14 - h + y + 2, s * 2 + 2, 1); g('#EE8434', c - s, 14 - h + y + 3, s * 2, 1); if (y > h / 2) g('#F6C945', c - (s >> 1), 14 - h + y + 3, s, 1) } oval(g, K, 20, 25, 19, 13); oval(g, '#B0443E', 20, 25, 18, 12); oval(g, '#E4766E', 19, 23, 16, 9); oval(g, '#F39A90', 13, 18, 5, 2); g(K, 8, 18, 9, 2); g(K, 24, 18, 9, 2); for (const a of [10, 25]) { g(K, a - 1, 20, 7, 7); g('#FFF8E8', a, 21, 5, 5); g(K, a + (f ? 0 : 2), 22, 3, 3) } g(K, 13, 30, 14, 4 - f); g('#FFF8E8', 14, 31, 2, 2); g('#FFF8E8', 19, 31, 2, 2); g('#FFF8E8', 24, 31, 2, 2); g(K, 7, 36, 8, 3); g(K, 26, 36, 8, 3); return l.c }
  L.ping = [ping(0), ping(1)]; L.due = [due(0), due(1)]; return L
}
