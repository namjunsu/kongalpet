// 나들이 그림. 점을 찍어 그리고 테두리는 자동으로 두른다. 여기에는 그림 자료만 있고, 굽는 일(bake)은 부르는 쪽이 준다
export const grid = (w, h, f) => {
  const g = Array.from({ length: h }, () => Array(w).fill('.')), dot = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (y >= 0 && y < h && x >= 0 && x < w) g[y][x] = c }
  const R = (x, y, a, b, c) => { for (let j = y; j < y + b; j++) for (let i = x; i < x + a; i++) dot(i, j, c) }
  const O = (cx, cy, rx, ry, c, top = 0, bot = h) => { for (let j = Math.max(0, top); j < Math.min(h, bot + 1); j++) for (let i = 0; i < w; i++) if (((i - cx) / rx) ** 2 + ((j - cy) / ry) ** 2 <= 1) g[j][i] = c }
  /** 위아래로 폭이 달라지는 기둥: y0에서 w0, y1에서 w1 */
  const V = (cx, y0, y1, w0, w1, c) => { for (let j = y0; j <= y1; j++) { const n = Math.max(1, Math.round(w0 + (w1 - w0) * (j - y0) / Math.max(1, y1 - y0))); R(Math.round(cx - n / 2), j, n, 1, c) } }
  const line = (c = 'o') => { const s = g.map(r => [...r]); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (s[j][i] === '.' && [[0, 1], [1, 0], [0, -1], [-1, 0]].some(([a, b]) => (s[j + b]?.[i + a] ?? '.') !== '.')) g[j][i] = c }
  f({ dot, R, O, V, line, g, at: (x, y) => g[y]?.[x] }); return g.map(r => r.join(''))
}
/** 우리 기본 색에 더하는 색 */
export const PAL = { a: '#8CCB72', d: '#2f5d3a', c: '#BFE6FA', q: '#D96E8E', m: '#5b4a78', u: '#8a7aa8', v: '#3d2f58', e: '#C99A5E', f: '#FBE8B8', h: '#FFF4D6', i: '#2a2140', j: '#6a78c8' }

// ── 소품 ──
const stump = () => grid(22, 16, ({ dot, R, O, line }) => {
  R(5, 6, 12, 8, 't'); R(13, 6, 4, 8, 'T'); R(3, 12, 3, 2, 't'); R(16, 12, 3, 2, 'T'); R(7, 9, 1, 3, 'T'); R(10, 10, 1, 3, 'T')
  O(11, 6, 6.4, 2.7, 'l'); O(11, 6, 3.6, 1.4, 'N'); dot(11, 6, 'l'); R(15, 1, 1, 4, 'g'); R(16, 1, 2, 1, 'a'); dot(14, 2, 'a'); line()
})
const log = () => grid(30, 13, ({ dot, R, O, line }) => {
  R(5, 4, 21, 7, 't'); R(5, 9, 21, 2, 'T'); R(14, 7, 4, 1, 'T'); R(20, 6, 3, 1, 'T'); O(6, 7.5, 3.2, 3.6, 'l'); O(6, 7.5, 1.6, 2, 'T')
  R(11, 3, 10, 2, 'g'); R(13, 5, 3, 1, 'g'); R(18, 5, 2, 1, 'g'); dot(12, 3, 'a'); dot(16, 3, 'a'); dot(19, 4, 'G'); R(22, 1, 3, 2, 'r'); dot(23, 1, 'w'); dot(23, 3, 'w'); line()
})
const shroom = () => grid(24, 18, ({ dot, R, O, line }) => {
  O(9, 8, 7.4, 6, 'r', 0, 8); R(2, 8, 15, 1, 'R'); R(6, 4, 2, 2, 'w'); R(11, 5, 2, 2, 'w'); dot(4, 7, 'w'); dot(14, 7, 'w'); dot(9, 3, 'w'); R(7, 9, 5, 7, 'w'); R(10, 9, 2, 7, 'S')
  O(19, 12, 3.4, 2.8, 'n', 0, 12); R(16, 12, 7, 1, 'N'); dot(18, 11, 'w'); dot(20, 10, 'w'); R(18, 13, 3, 3, 'w'); dot(20, 14, 'S'); dot(20, 15, 'S')
  R(2, 16, 2, 1, 'g'); dot(3, 15, 'g'); R(13, 16, 2, 1, 'g'); dot(13, 15, 'a'); dot(22, 16, 'g'); line()
})
const palm = () => grid(34, 40, ({ dot, R, O, line }) => {
  for (let j = 14; j <= 38; j++) { const cx = 15 + Math.round(Math.sin((38 - j) / 24 * 1.3) * 3.2); R(cx - 1, j, 3, 1, j % 4 === 2 ? 'T' : 't') } R(13, 38, 6, 1, 'T')
  const leaf = (dx, dy, droop, n) => { for (let i = 0; i <= n; i++) { const t = i / n, px = 18 + dx * t, py = 12 + dy * t + droop * t * t; R(Math.round(px), Math.round(py), 2, 2, i % 3 === 2 ? 'G' : 'g'); if (i > 1 && i % 2) dot(Math.round(px), Math.round(py) + 2, 'G') } }
  leaf(-15, -5, 10, 15); leaf(-10, -10, 6, 12); leaf(0, -9, 0, 7); leaf(10, -10, 6, 12); leaf(14, -5, 10, 15); O(17, 14, 1.6, 1.6, 'T'); O(20.5, 14.5, 1.6, 1.6, 'T'); line()
})
const parasol = () => grid(30, 28, ({ dot, R, O, line, g }) => {
  O(15, 12, 13.4, 10.4, 'r', 0, 12); for (let j = 0; j < 13; j++) for (let i = 0; i < 30; i++) if (g[j][i] === 'r') { const k = Math.floor((i - 15) / (2.2 + j * .28) + 20); if (k % 2) g[j][i] = 'w' }
  for (const x of [4, 9, 15, 21, 26]) dot(x, 12, '.'); R(15, 1, 1, 1, 'y'); R(15, 12, 1, 15, 'S'); R(3, 25, 13, 2, 'B'); R(5, 25, 2, 2, 'w'); R(10, 25, 2, 2, 'w'); line()
})
const castle = () => grid(24, 19, ({ dot, R, line }) => {
  R(6, 9, 12, 9, 'f'); R(3, 6, 5, 12, 'f'); R(16, 6, 5, 12, 'f'); for (const x of [3, 5, 7, 16, 18, 20]) dot(x, 5, 'f'); for (const x of [9, 11, 13, 15]) dot(x, 8, 'f')
  R(7, 6, 1, 12, 'e'); R(20, 6, 1, 12, 'e'); R(16, 9, 1, 9, 'e'); R(11, 13, 3, 5, 'T'); dot(12, 12, 'T'); R(4, 9, 1, 2, 'T'); R(18, 9, 1, 2, 'T'); R(12, 1, 1, 7, 'T'); R(13, 1, 3, 2, 'r'); R(1, 17, 22, 1, 'f'); dot(2, 16, 'e'); dot(21, 16, 'e'); line()
})
const tube = () => grid(22, 11, ({ O, line, g }) => {
  O(11, 5.5, 9.4, 4.3, 'w'); for (let j = 0; j < 11; j++) for (let i = 0; i < 22; i++) if (g[j][i] === 'w' && Math.floor((Math.atan2((j - 5.5) / 4.3, (i - 11) / 9.4) + Math.PI) / (Math.PI / 4)) % 2) g[j][i] = 'r'
  line(); O(11, 5, 4.6, 1.9, 'o'); O(11, 5.3, 3.5, 1, 'e')
})
const crab = f => grid(16, 10, ({ dot, R, O, line }) => {
  O(8, 6, 4.6, 2.5, 'r'); R(6, 5, 2, 1, 'p'); R(5, 3, 1, 2, 'r'); R(10, 3, 1, 2, 'r'); dot(5, 2, 'k'); dot(10, 2, 'k'); for (const x of [4, 6, 9, 11]) dot(x + (f && x % 2 ? 1 : 0), 9, 'R')
  if (f) { R(1, 2, 2, 2, 'r'); R(13, 2, 2, 2, 'r'); dot(3, 4, 'r'); dot(12, 4, 'r') } else { R(1, 5, 2, 2, 'r'); R(13, 5, 2, 2, 'r'); dot(3, 6, 'r'); dot(12, 6, 'r') } line()
})
const crystal = () => grid(26, 26, ({ R, O, V, line }) => {
  O(13, 22, 11, 2.8, 's'); R(4, 22, 18, 2, 's'); R(6, 23, 4, 1, 'S'); R(17, 23, 3, 1, 'S')
  V(13, 2, 7, 1, 7, 'B'); R(10, 7, 7, 15, 'B'); V(11.5, 3, 7, 1, 2, 'w'); R(10, 7, 2, 15, 'w'); V(15, 5, 7, 1, 2, 'b'); R(15, 7, 2, 15, 'b')
  V(5.5, 10, 13, 1, 5, 'p'); R(3, 13, 5, 9, 'p'); R(3, 13, 1, 9, 'w'); R(6, 13, 2, 9, 'q'); V(20.5, 12, 15, 1, 5, 'B'); R(18, 15, 5, 7, 'B'); R(18, 15, 1, 7, 'w'); R(21, 15, 2, 7, 'b'); line()
})
const torch = f => grid(12, 26, ({ dot, R, O, line }) => {
  R(5, 10, 2, 13, 'T'); R(3, 23, 6, 2, 's'); R(4, 9, 4, 2, 's'); dot(4, 9, 'S'); dot(3, 23, 'S')
  if (f) { O(5.4, 5.6, 2.5, 3.3, 'n'); O(5.6, 6.6, 1.3, 2, 'y'); dot(5, 1, 'n'); dot(4, 2, 'n') } else { O(6, 5.2, 2.7, 3.7, 'n'); O(6, 6.4, 1.4, 2.2, 'y'); dot(7, 0, 'n'); dot(6, 1, 'n') } line()
})
const chest = open => grid(22, 17, ({ dot, R, O, line }) => {
  R(3, 9, 16, 7, 't'); R(3, 14, 16, 2, 'T'); R(6, 9, 2, 7, 'y'); R(14, 9, 2, 7, 'y')
  if (open) { R(3, 2, 16, 3, 'T'); R(6, 2, 2, 3, 'y'); R(14, 2, 2, 3, 'y'); R(4, 5, 14, 4, 'k'); O(11, 8, 6.4, 2.6, 'y', 5, 8); for (const [x, y] of [[8, 6], [12, 5], [14, 7], [10, 7]]) dot(x, y, 'Y') }
  else { O(11, 9, 8.4, 5.4, 't', 4, 8); R(3, 4, 0, 0, 't'); R(6, 4, 2, 5, 'y'); R(14, 4, 2, 5, 'y'); R(3, 8, 16, 1, 'T') }
  R(3, 9, 16, 1, 'y'); R(10, 9, 2, 3, 'Y'); dot(10, 10, 'T'); line()
})
const pool = () => grid(30, 8, ({ R, O, line }) => { O(15, 4, 13.4, 3, 'B'); O(13, 3.4, 7, 1.3, 'c'); R(18, 5, 5, 1, 'w'); R(7, 4, 2, 1, 'w'); line() })
const bat = f => grid(16, 9, ({ dot, R, O, line }) => {
  O(8, 5, 2.2, 2.5, 'k'); dot(7, 2, 'k'); dot(9, 2, 'k'); dot(7, 4, 'Y'); dot(9, 4, 'Y')
  if (f) { R(2, 2, 4, 1, 'k'); R(3, 3, 3, 1, 'k'); R(10, 2, 4, 1, 'k'); R(10, 3, 3, 1, 'k'); dot(1, 1, 'k'); dot(14, 1, 'k') } else { R(2, 6, 4, 1, 'k'); R(3, 5, 3, 1, 'k'); R(10, 6, 4, 1, 'k'); R(10, 5, 3, 1, 'k'); dot(1, 7, 'k'); dot(14, 7, 'k') } line()
})
const leaf = c => grid(7, 6, ({ dot, R, line }) => { R(2, 1, 3, 3, c); dot(1, 2, c); dot(5, 2, c); dot(3, 4, c); dot(3, 2, 'Y'); line() })
const drip = () => grid(5, 7, ({ dot, R, line }) => { dot(2, 1, 'B'); R(1, 2, 3, 3, 'B'); dot(1, 2, 'c'); line() })
const glint = () => ['..c..', '..w..', 'cwwwc', '..w..', '..c..']
// ── 꽃밭·별밤 언덕·하늘섬 소품 ──
const arch = () => grid(30, 34, ({ dot, R, O, line, g }) => {
  O(15, 15, 13, 13, 'g', 0, 15); O(15, 15, 9, 9, '.', 0, 15); R(2, 15, 4, 18, 'g'); R(25, 15, 4, 18, 'g')
  for (let j = 0; j < 34; j++) for (let i = 0; i < 30; i++) if (g[j][i] === 'g') { const n = (i * 7 + j * 13) % 11; if (n === 0 || n === 5) g[j][i] = 'G'; else if (n === 3) g[j][i] = 'a' }
  for (const [x, y, c] of [[3, 20, 'p'], [4, 27, 'w'], [26, 18, 'y'], [27, 25, 'p'], [5, 9, 'w'], [9, 4, 'p'], [15, 3, 'y'], [20, 4, 'q'], [24, 8, 'p'], [3, 14, 'q'], [26, 13, 'w'], [27, 31, 'y'], [3, 31, 'q']]) { R(x, y, 2, 2, c); dot(x, y, 'w') } line()
})
const tulips = () => grid(24, 15, ({ dot, R, line }) => {
  for (const [x, n, c] of [[4, 6, 'r'], [8, 9, 'p'], [12, 7, 'y'], [16, 10, 'q'], [20, 6, 'r']]) { R(x, 14 - n + 2, 1, n - 2, 'g'); R(x - 1, 14 - n, 3, 2, c); dot(x - 1, 13 - n, c); dot(x + 1, 13 - n, c); dot(x - 1, 14 - n, 'w'); dot(x - 1, 18 - n, 'a'); dot(x + 1, 19 - n, 'G') }
  R(2, 13, 21, 1, 'G'); line()
})
const picnic = () => grid(30, 14, ({ dot, R, O, line, g }) => {
  O(15, 10, 13.4, 2.6, 'r'); for (let j = 0; j < 14; j++) for (let i = 0; i < 30; i++) if (g[j][i] === 'r' && ((i >> 1) + j) % 2) g[j][i] = 'w'
  R(8, 4, 9, 6, 'l'); R(8, 8, 9, 2, 't'); for (const x of [9, 11, 13, 15]) dot(x, 6, 't'); R(10, 1, 5, 1, 'T'); R(9, 2, 1, 2, 'T'); R(15, 2, 1, 2, 'T'); R(20, 7, 3, 3, 'r'); dot(20, 7, 'p'); dot(21, 6, 'g'); line()
})
const hive = () => grid(20, 24, ({ dot, R, line }) => {
  for (const [y, w] of [[3, 6], [6, 10], [9, 12], [12, 12], [15, 10]]) { R(10 - w / 2, y, w, 3, 'y'); R(10 - w / 2, y + 2, w, 1, 'n'); dot(10 - w / 2 + 1, y, 'Y') }
  R(8, 1, 4, 2, 'y'); R(9, 12, 2, 3, 'T'); R(4, 18, 12, 1, 'T'); R(5, 19, 2, 4, 'T'); R(13, 19, 2, 4, 'T'); line()
})
const cabin = () => grid(32, 25, ({ dot, R, V, line }) => {
  V(16, 2, 11, 2, 30, 'w'); V(16, 5, 11, 1, 24, 'k'); R(4, 12, 24, 12, 't'); for (const y of [14, 17, 20]) R(4, y, 24, 1, 'T'); R(13, 16, 5, 8, 'T'); dot(16, 20, 'y')
  R(21, 15, 5, 5, 'Y'); R(23, 15, 1, 5, 'T'); R(21, 17, 5, 1, 'T'); R(22, 3, 3, 5, 's'); R(22, 2, 3, 1, 'w'); R(6, 15, 4, 4, 'Y'); R(6, 17, 4, 1, 'T'); line()
})
const scope = () => grid(20, 20, ({ dot, R, line }) => {
  for (let i = 0; i < 11; i++) R(3 + i, 9 - Math.round(i * .6), 2, 3, i > 8 || i < 2 ? 'S' : 'b'); dot(14, 3, 'c'); dot(6, 7, 'B'); dot(8, 6, 'B')
  R(9, 11, 1, 8, 'T'); for (let i = 0; i < 7; i++) { dot(8 - Math.round(i * .6), 12 + i, 'T'); dot(10 + Math.round(i * .6), 12 + i, 'T') } line()
})
const bonfire = f => grid(18, 18, ({ dot, R, O, line }) => {
  R(3, 14, 12, 2, 'T'); R(5, 13, 8, 1, 't'); dot(2, 15, 't'); dot(15, 15, 't')
  if (f) { O(8.4, 9, 3.4, 4.6, 'n'); O(8.6, 10.4, 1.8, 2.8, 'y'); dot(7, 3, 'n'); dot(11, 6, 'n') } else { O(9, 8.6, 3.6, 5, 'n'); O(9, 10.2, 2, 3, 'y'); dot(10, 2, 'n'); dot(6, 6, 'n') } line()
})
const pine = () => grid(26, 38, ({ dot, R, V, line }) => {
  R(12, 30, 3, 6, 'T'); R(14, 30, 1, 6, 'k')
  for (const [a, b, w] of [[16, 29, 24], [8, 19, 18], [2, 11, 12]]) { V(13, a, b, 1, w, 'G'); V(15, a + 3, b, 1, w / 3, 'd'); V(13, a, a + 3, 1, Math.round(w * .4), 'w'); for (let i = 0; i < w; i += 4) { dot(13 - w / 2 + i + 1, b, 'w'); dot(13 - w / 2 + i + 2, b, 'w') } dot(10, b - 3, 'g'); dot(11, b - 5, 'g') } line()
})
const windmill = f => grid(30, 40, ({ dot, R, V, O, line }) => {
  V(15, 16, 38, 9, 15, 'w'); V(19, 16, 38, 3, 4, 'S'); O(15, 16, 5.4, 4.4, 'r', 0, 16); R(13, 31, 4, 7, 'T'); R(14, 22, 2, 3, 'B'); R(8, 38, 14, 1, 'S'); line()
  for (const q of [0, 1, 2, 3]) { const an = (f ? Math.PI / 4 : 0) + q * Math.PI / 2, ux = Math.cos(an), uy = Math.sin(an); for (let t = 1.5; t <= 12; t += .5) for (let w = 2.5; w >= 0; w -= .5) if (w < .6 || t > 4.5) dot(15 + ux * t - uy * w, 14 + uy * t + ux * w, w < .6 ? 'T' : (Math.round(t) + Math.round(w)) % 3 ? 'l' : 'N') } dot(15, 14, 'y')
})
const cloudbed = () => grid(30, 13, ({ R, O, line }) => { O(8, 7.4, 6, 4, 'w'); O(15, 5.6, 7, 4.8, 'w'); O(23, 7.6, 5.4, 3.6, 'w'); R(4, 9, 23, 2, 'w'); R(5, 10, 21, 1, 'c'); R(9, 9, 4, 1, 'c'); R(18, 9, 5, 1, 'c'); line('j') })
const rainbow = () => grid(30, 18, ({ O, line }) => { for (const [c, r] of [['r', 14], ['n', 12], ['y', 10], ['g', 8], ['b', 6], ['.', 4]]) O(15, 16, r, r, c, 0, 16); O(4, 15, 4, 2.4, 'w'); O(26, 15, 4, 2.4, 'w'); line() })
const balloon = () => grid(24, 40, ({ dot, R, O, line, g }) => {
  O(12, 12, 10, 11, 'r'); for (let j = 0; j < 24; j++) for (let i = 0; i < 24; i++) if (g[j][i] === 'r') { const n = Math.floor((i - 12) / (1.5 + (11 - Math.abs(j - 12)) * .2) + 21) % 3; if (n === 1) g[j][i] = 'y'; else if (n === 2) g[j][i] = 'w' }
  R(9, 23, 6, 2, 'R'); R(8, 31, 8, 6, 't'); R(8, 31, 8, 1, 'l'); R(8, 35, 8, 2, 'T'); R(10, 33, 1, 2, 'T'); R(13, 33, 1, 2, 'T'); line(); for (let j = 26; j < 30; j++) { dot(9, j, 'T'); dot(14, j, 'T') }
})
// ── 동물 친구(오른쪽을 본다. 두 장을 번갈아 보이면 걷는다) ──
const squirrel = f => grid(16, 13, ({ dot, R, O, line }) => {
  O(4, 5, 3, 4.4, 'n'); O(4, 4, 1.6, 2.6, 'N'); O(9, 8.4, 3.4, 2.8, 'n'); O(9.6, 9.2, 1.6, 1.4, 'N'); O(12.4, 5.4, 2.3, 2.1, 'n'); dot(12, 3, 'n'); dot(13, 5, 'o'); dot(14, 6, 'p')
  if (f) { R(7, 11, 2, 1, 'T'); R(11, 11, 2, 1, 'T'); dot(13, 9, 'n') } else { R(8, 11, 2, 1, 'T'); R(10, 11, 2, 1, 'T'); dot(13, 8, 'n') } line()
})
const mole = f => grid(16, 10, ({ dot, R, O, line }) => { O(7.5, 5.6, 5.2, 3.2, 's'); O(6.5, 4.4, 3, 1.2, 'S'); R(12, 5, 2, 1, 'p'); dot(11, 4, 'o'); for (const x of f ? [4, 9] : [5, 10]) R(x, 8, 2, 1, 'p'); line() })
const rabbit = f => grid(15, 14, ({ dot, R, O, line }) => {
  const u = f ? 1 : 0; O(6.5, 9.5 - u, 4, 3, 'w'); dot(2, 9 - u, 'w'); dot(2, 10 - u, 'S'); O(10.5, 6.6 - u, 2.6, 2.3, 'w'); R(9, 1 - u + 1, 2, 4, 'w'); R(12, 2, 1, 3 - u, 'w'); R(9, 3 - u, 1, 2, 'p'); dot(11, 6 - u, 'o'); dot(13, 7 - u, 'p'); R(5, 10 - u, 4, 1, 'S')
  if (f) { R(3, 11, 2, 1, 'w'); R(10, 11, 2, 1, 'w') } else { R(5, 12, 2, 1, 'S'); R(8, 12, 2, 1, 'S') } line()
})
const fox = f => grid(18, 12, ({ dot, R, O, line }) => {
  O(3.5, 6.5, 3, 2, 'n'); R(1, 6, 2, 2, 'w'); O(9, 7.4, 4, 2.6, 'n'); R(7, 9, 5, 1, 'w'); O(13.4, 5.2, 2.4, 2.2, 'n'); R(12, 2, 1, 2, 'n'); R(15, 2, 1, 2, 'n'); R(14, 6, 3, 1, 'w'); dot(16, 5, 'o'); dot(14, 5, 'o')
  for (const x of f ? [6, 9, 11] : [7, 8, 12]) R(x, 10, 1, 1, 'T'); line()
})
const sheep = f => grid(16, 12, ({ dot, R, O, line }) => {
  O(7, 6, 5, 3.4, 'w'); O(4, 4.6, 2, 1.6, 'w'); O(8, 3.6, 2.4, 1.6, 'w'); O(10.6, 5, 2, 1.6, 'w'); R(4, 8, 6, 1, 'S'); dot(5, 5, 'S'); dot(8, 6, 'S'); O(12.8, 6, 1.7, 1.9, 'k'); dot(13, 5, 'w'); dot(11, 4, 'k')
  for (const x of f ? [5, 7, 9] : [4, 6, 10]) R(x, 9, 1, 2, 'k'); line()
})
const bfly = f => grid(9, 7, ({ dot, R, line }) => { if (f) { R(2, 1, 2, 4, 'p'); R(5, 1, 2, 4, 'p'); dot(2, 2, 'y'); dot(6, 2, 'y') } else { R(1, 1, 3, 3, 'p'); R(5, 1, 3, 3, 'p'); R(2, 4, 2, 1, 'q'); R(5, 4, 2, 1, 'q'); dot(2, 2, 'y'); dot(6, 2, 'y') } line(); R(4, 1, 1, 4, 'o') })
const bird = f => grid(13, 9, ({ dot, R, O, line }) => { O(6.5, 5, 3, 2, 'B'); dot(10, 4, 'B'); dot(10, 5, 'B'); dot(11, 5, 'y'); dot(9, 4, 'o'); R(2, 5, 2, 1, 'b'); if (f) { R(5, 2, 3, 2, 'b'); dot(6, 1, 'b') } else R(5, 6, 3, 2, 'b'); line() })
const petal = () => grid(6, 5, ({ dot, R, line }) => { R(2, 1, 2, 2, 'p'); dot(1, 2, 'p'); dot(3, 3, 'q'); line() })

// ── 메뉴 그림(16칸) ──
const ICON = {
  trip: () => grid(16, 16, ({ dot, R, line }) => { R(7, 2, 2, 13, 'T'); R(3, 3, 9, 3, 'l'); dot(12, 4, 'l'); R(4, 4, 5, 1, 'T'); R(5, 8, 9, 3, 'l'); dot(4, 9, 'l'); R(7, 9, 5, 1, 'T'); R(4, 14, 8, 1, 'g'); line() }),
  forest: () => grid(16, 16, ({ R, O, line }) => { R(7, 10, 2, 5, 'T'); O(7.5, 6, 5.4, 4.6, 'g'); O(6, 4.5, 2.6, 1.8, 'a'); O(10, 8, 2, 1.4, 'G'); R(3, 14, 3, 1, 'g'); R(10, 14, 3, 1, 'g'); line() }),
  beach: () => grid(16, 16, ({ dot, R, O, line, g }) => { O(7, 8, 6.4, 5.4, 'r', 0, 8); for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) if (g[j][i] === 'r' && Math.floor((i + 1) / 3) % 2) g[j][i] = 'w'; R(7, 8, 1, 6, 'S'); R(1, 13, 14, 2, 'f'); R(11, 11, 4, 2, 'B'); dot(12, 11, 'w'); line() }),
  cave: () => grid(16, 16, ({ R, O, V, line }) => { O(8, 9, 7, 7, 'm', 0, 14); O(8, 10, 4.4, 5, 'i', 0, 14); R(1, 14, 14, 1, 'u'); V(8, 10, 13, 1, 3, 'B'); R(8, 11, 1, 1, 'w'); O(5, 5, 1.4, 1, 'u'); line() }),
  meadow: () => grid(16, 16, ({ dot, R, O, line }) => { R(7, 8, 1, 6, 'g'); dot(6, 11, 'g'); dot(8, 10, 'g'); for (const [a, b] of [[7.5, 2.4], [4.6, 4.8], [10.4, 4.8], [5.6, 7.8], [9.4, 7.8]]) O(a, b, 1.9, 1.9, 'p'); O(7.5, 5.2, 1.6, 1.6, 'y'); R(3, 14, 10, 1, 'a'); line() }),
  hill: () => grid(16, 16, ({ dot, O, line }) => { O(10, 5, 3.8, 3.8, 'Y'); O(8.4, 4, 3.2, 3.2, '.'); O(7, 16, 7, 5.4, 'j', 0, 14); O(5, 12.4, 3, 1.4, 'c', 0, 14); line(); dot(3, 3, 'Y'); dot(5, 7, 'Y'); dot(2, 8, 'w') }),
  isle: () => grid(16, 16, ({ dot, R, O, V, line }) => { O(5, 4.4, 3.4, 2, 'w'); O(9, 3.6, 3, 2.2, 'w'); R(3, 5, 9, 1, 'c'); R(2, 9, 12, 2, 'g'); R(2, 9, 12, 1, 'a'); V(8, 11, 14, 10, 2, 't'); R(9, 6, 1, 3, 'T'); R(10, 6, 2, 1, 'r'); line() }),
}

// ── 바닥 띠(64×6)와 뒤 줄 ──
const TOPS = [1, 1, 2, 2, 2, 1, 1, 1, 0, 0, 1, 1, 1, 2, 2, 1, 1, 0, 0, 0, 1, 1, 2, 2, 2, 2, 1, 1, 1, 0, 0, 1, 1, 2, 2, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 2, 2, 2, 1, 1, 0, 0, 1, 1, 1, 1, 2, 2, 1, 1, 0, 0, 1, 1]
const edge = (hi, mid, lo, more) => grid(64, 6, ({ dot, R }) => { for (let x = 0; x < 64; x++) { const t = TOPS[x]; dot(x, t, 'o'); dot(x, t + 1, hi); R(x, t + 2, 1, 6 - t - 2, mid) } for (const [x, w] of [[3, 4], [13, 3], [22, 5], [34, 3], [44, 4], [56, 4]]) R(x, 5, w, 1, lo); more?.({ dot, R }) })
const EDGE = {
  forest: () => edge('a', 'G', 'd', ({ dot, R }) => { R(9, 4, 2, 1, 'n'); dot(27, 4, 'y'); R(40, 4, 2, 1, 'r'); dot(52, 3, 'n'); dot(60, 4, 'y') }),
  beach: () => edge('h', 'f', 'e', ({ dot, R }) => { R(11, 4, 2, 1, 'p'); dot(12, 3, 'p'); R(43, 4, 2, 1, 'w'); dot(29, 4, 'e'); dot(58, 3, 'n') }),
  cave: () => edge('u', 'm', 'v', ({ dot, R }) => { R(8, 4, 3, 1, 'v'); dot(10, 3, 'v'); R(30, 4, 2, 1, 'u'); R(47, 3, 1, 2, 'v'); dot(59, 4, 'u') }),
  meadow: () => edge('a', 'g', 'G', ({ dot, R }) => { for (const [x, c] of [[5, 'p'], [16, 'y'], [26, 'w'], [37, 'q'], [48, 'p'], [58, 'y']]) { dot(x, 3, c); dot(x, 4, 'G') } R(30, 4, 2, 1, 'a') }),
  hill: () => edge('w', 'c', 'j', ({ dot, R }) => { R(10, 4, 3, 1, 'w'); dot(28, 4, 'j'); R(41, 4, 2, 1, 'w'); dot(52, 3, 'j'); dot(60, 4, 'w') }),
  isle: () => edge('w', 'w', 'c', ({ dot, R }) => { R(7, 4, 3, 1, 'c'); R(24, 3, 2, 1, 'c'); R(38, 4, 4, 1, 'c'); dot(51, 3, 'c'); R(58, 4, 2, 1, 'c') }),
}
const ROW = {
  forest: () => grid(128, 22, ({ dot, R, O, line }) => {
    O(16, 19, 10, 6, 'G'); O(13, 16, 6, 3.4, 'g'); O(21, 18, 4, 2.4, 'g'); dot(10, 19, 'r'); dot(17, 20, 'r'); dot(23, 20, 'r'); dot(13, 15, 'a')
    R(41, 12, 1, 10, 'G'); for (let k = 1; k < 5; k++) { dot(41 - k, 12 + k * 2, 'g'); dot(41 + k, 12 + k * 2, 'g'); dot(41 - k, 13 + k * 2, 'G'); dot(41 + k, 13 + k * 2, 'G') }
    R(51, 19, 3, 1, 'r'); dot(52, 18, 'r'); R(52, 20, 1, 2, 'w')
    R(66, 10, 2, 12, 'T'); O(66.5, 7, 5.6, 4.6, 'g'); O(64.5, 5.6, 2.6, 1.8, 'a'); O(69, 9, 2, 1.4, 'G')
    O(93, 20, 8, 4.4, 'G'); O(91, 18, 4, 2.2, 'g'); dot(88, 19, 'p'); dot(96, 20, 'w'); dot(92, 17, 'y')
    for (const x of [108, 118]) { R(x, 19, 1, 3, 'g'); R(x + 2, 17, 1, 5, 'a'); R(x + 4, 19, 1, 3, 'g') } line()
  }),
  cave: glow => grid(128, 24, ({ dot, R, V, line }) => {
    const st = (cx, hgt, wd) => { const y0 = 23 - hgt; V(cx, y0, 23, 1, wd, 'm'); V(cx - wd / 4, y0 + 2, 23, 1, Math.max(1, wd / 3), 'u'); V(cx + wd / 3, y0 + 3, 23, 1, Math.max(1, wd / 4), 'v') }
    st(12, 15, 9); st(34, 8, 6); st(58, 19, 11); st(86, 10, 7); st(110, 14, 8)
    for (const [x, y, w, c] of [[24, 17, 3, 'B'], [46, 15, 4, 'p'], [72, 18, 3, 'B'], [98, 16, 4, 'B'], [122, 18, 3, 'p']]) { V(x, y, 23, 1, w, glow ? c === 'B' ? 'c' : 'h' : c); dot(x, y + 1, 'w'); if (glow) dot(x, y + 3, 'w') } line()
    if (glow) for (const [x, y] of [[21, 14], [49, 12], [75, 15], [95, 13], [125, 15]]) { dot(x, y, 'w'); dot(x - 1, y, 'c'); dot(x + 1, y, 'c'); dot(x, y - 1, 'c'); dot(x, y + 1, 'c') }
  }),
  /** 바다. ph를 달리해 두 장을 번갈아 보이면 물결이 인다 */
  beach: ph => grid(96, 13, ({ dot, R }) => {
    const sh = ph ? 7 : 0
    for (let x = 0; x < 96; x++) { const s = Math.sin((x + sh) / 96 * Math.PI * 6), top = 3 + Math.round(s); R(x, top, 1, 13 - top, 'b'); dot(x, top, s > .55 ? 'w' : 'B'); if (s > .55) dot(x, top + 1, 'B') }
    for (const [x, y, w] of [[8, 7, 6], [30, 9, 8], [56, 7, 5], [74, 10, 7], [44, 11, 4]]) for (let i = 0; i < w; i++) dot((x + sh + i) % 96, y, 'B')
    for (let x = 0; x < 96; x++) if ((x + sh) % 5 < 3) dot(x, 12, 'w')
  }),
  meadow: () => grid(128, 20, ({ dot, R, O, line }) => {
    for (const [x, n, c] of [[6, 7, 'p'], [12, 10, 'y'], [18, 6, 'w'], [44, 9, 'q'], [50, 6, 'p'], [78, 11, 'y'], [84, 7, 'p'], [90, 9, 'w'], [116, 8, 'q'], [122, 6, 'y']]) { R(x, 20 - n + 2, 1, n - 2, 'g'); R(x - 1, 20 - n, 3, 2, c); dot(x, 20 - n, 'w'); dot(x + 1, 24 - n, 'a') }
    O(31, 19, 8, 5, 'G'); O(29, 16.6, 4, 2.2, 'g'); dot(27, 17, 'p'); dot(34, 18, 'w'); O(64, 20, 7, 4, 'G'); O(62, 18, 3.4, 1.8, 'g'); dot(66, 18, 'y'); O(104, 19, 8, 5, 'G'); O(102, 16.6, 4, 2.2, 'g'); dot(107, 17, 'q'); line()
  }),
  /** 눈 쌓인 둔덕과 작은 나무. glow면 별이 반짝인다 */
  hill: glow => grid(128, 26, ({ dot, R, O, V, line }) => {
    O(20, 27, 20, 9, 'j'); O(16, 21, 9, 2.6, 'c'); O(70, 28, 26, 9, 'j'); O(64, 21.6, 12, 2.4, 'c'); O(112, 27, 16, 8, 'j'); O(110, 21.6, 7, 2.2, 'c')
    for (const [x, y] of [[40, 12], [92, 10]]) { R(x, y + 11, 1, 3, 'T'); V(x, y, y + 5, 1, 7, 'G'); V(x, y + 4, y + 10, 3, 11, 'G'); V(x, y, y + 2, 1, 3, 'w'); R(x - 4, y + 10, 3, 1, 'w'); R(x + 2, y + 10, 3, 1, 'w') } line()
    if (glow) for (const [x, y] of [[8, 4], [30, 7], [55, 3], [76, 6], [103, 4], [122, 8]]) { dot(x, y, 'w'); dot(x - 1, y, 'c'); dot(x + 1, y, 'c'); dot(x, y - 1, 'c'); dot(x, y + 1, 'c') } else for (const [x, y] of [[8, 4], [30, 7], [55, 3], [76, 6], [103, 4], [122, 8], [18, 9], [64, 9], [112, 2]]) dot(x, y, 'c')
  }),
  isle: () => grid(128, 20, ({ R, O, line }) => {
    for (const [x, y, k] of [[14, 14, 1.2], [46, 16, .8], [72, 13, 1.3], [104, 15, 1], [124, 17, .7]]) { O(x - 6 * k, y + 1, 5 * k, 3.4 * k, 'w'); O(x, y - 1, 6.4 * k, 4.6 * k, 'w'); O(x + 7 * k, y + 1, 5 * k, 3.2 * k, 'w'); R(Math.round(x - 9 * k), Math.round(y + 3 * k), Math.round(18 * k), 2, 'w'); R(Math.round(x - 7 * k), Math.round(y + 3 * k) + 1, Math.round(14 * k), 1, 'c') } line('j')
  }),
}

// ── 폰 배경(160×90). 아래 18칸이 땅 ──
const BACK = {
  forest: () => grid(160, 90, ({ dot, R, O }) => {
    R(0, 0, 160, 90, 'A'); R(0, 0, 160, 22, 'Z'); for (let i = 0; i < 11; i++) O(6 + i * 16, 42 + i % 3 * 4, 13, 17, 'F'); R(0, 50, 160, 22, 'F')
    for (const [x, y] of [[26, 30], [78, 26], [126, 32]]) { R(x, y + 8, 5, 40, 'T'); R(x + 3, y + 8, 2, 40, 'K'); O(x + 2, y, 19, 15, 'g'); O(x - 4, y - 5, 9, 5, 'a'); O(x + 9, y + 6, 8, 5, 'G') }
    for (const x of [4, 52, 102, 150]) { O(x, 73, 15, 8, 'G'); O(x - 4, 69, 7, 3, 'g') }
    R(0, 72, 160, 18, 'g'); R(0, 72, 160, 1, 'a'); for (let i = 0; i < 40; i++) dot(i * 37 % 160, 75 + i * 11 % 14, i % 5 ? 'G' : 'a'); for (const [x, y, c] of [[20, 78, 'w'], [64, 84, 'y'], [110, 77, 'p'], [140, 83, 'w']]) dot(x, y, c)
  }),
  beach: () => grid(160, 90, ({ dot, R, O }) => {
    R(0, 0, 160, 46, 'A'); R(0, 30, 160, 16, 'Z'); O(126, 16, 9, 9, 'Y'); O(126, 16, 6, 6, 'y'); O(30, 14, 12, 4, 'w'); O(40, 12, 8, 4, 'w'); O(92, 24, 10, 3, 'w')
    O(58, 46, 15, 6, 'F', 0, 45); R(57, 34, 1, 8, 'T'); R(54, 33, 7, 1, 'G'); R(52, 34, 3, 1, 'G'); R(60, 34, 3, 1, 'G')
    R(0, 46, 160, 26, 'b'); R(0, 46, 160, 2, 'B'); for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) R((i * 19 + j * 7) % 160, 52 + j * 5, 7 + i % 3 * 2, 1, 'B'); for (let x = 0; x < 160; x++) if (x % 7 < 5) dot(x, 71, 'w')
    R(0, 72, 160, 18, 'f'); R(0, 72, 160, 1, 'h'); for (let i = 0; i < 34; i++) dot(i * 41 % 160, 75 + i * 13 % 14, 'e'); R(18, 80, 3, 2, 'p'); R(120, 78, 2, 1, 'w'); R(121, 79, 2, 1, 'w')
  }),
  cave: () => grid(160, 90, ({ dot, R, O, V }) => {
    R(0, 0, 160, 90, 'i'); O(38, 42, 32, 24, 'L'); O(124, 38, 36, 26, 'L'); O(84, 40, 17, 22, 'M'); O(84, 43, 10, 15, 'j'); O(84, 46, 6, 10, 'c')
    for (const [x, y, w] of [[20, 52, 12], [62, 56, 9], [106, 54, 10], [148, 50, 13]]) { V(x, y, 72, 2, w, 'm'); V(x - w / 4, y + 3, 72, 1, w / 3, 'u') }
    R(0, 0, 160, 5, 'v'); for (const [x, n, w] of [[10, 18, 9], [28, 10, 6], [47, 24, 10], [66, 9, 5], [102, 14, 8], [121, 26, 11], [143, 12, 7], [156, 20, 8]]) { V(x, 0, n, w, 1, 'v'); V(x - w / 4, 0, n - 4, Math.max(1, w / 4), 1, 'm') }
    for (const [x, y, c] of [[34, 62, 'B'], [38, 65, 'c'], [132, 60, 'p'], [128, 64, 'B'], [74, 66, 'p']]) { V(x, y, 72, 1, 4, c); dot(x, y + 1, 'w'); dot(x - 3, y - 2, 'j'); dot(x + 3, y - 1, 'j') }
    R(0, 72, 160, 18, 'm'); R(0, 72, 160, 1, 'u'); for (let i = 0; i < 30; i++) dot(i * 43 % 160, 75 + i * 11 % 14, 'v'); O(98, 80, 20, 4, 'b'); O(95, 79, 11, 1.6, 'B'); R(102, 81, 6, 1, 'c')
  }),
  meadow: () => grid(160, 90, ({ dot, R, O, V, at }) => {
    R(0, 0, 160, 90, 'A'); R(0, 30, 160, 42, 'Z'); O(28, 12, 12, 4, 'w'); O(40, 10, 9, 4, 'w'); O(112, 18, 13, 4, 'w'); O(100, 16, 7, 3, 'w'); O(30, 74, 48, 24, 'F'); O(124, 74, 58, 30, 'F'); O(78, 74, 32, 13, 'a')
    V(118, 34, 46, 3, 5, 'w'); R(117, 32, 3, 2, 'r'); for (let i = 1; i < 7; i++) for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) dot(118 + a * i, 35 + b * i, 'T')
    for (let i = 0; i < 90; i++) { const x = i * 29 % 160, y = 50 + i * 17 % 22; if ('Fa'.includes(at(x, y))) dot(x, y, 'pwyq'[i % 4]) }
    R(0, 72, 160, 18, 'g'); R(0, 72, 160, 1, 'a'); for (let i = 0; i < 40; i++) dot(i * 37 % 160, 75 + i * 11 % 14, i % 5 ? 'G' : 'a'); for (let i = 0; i < 22; i++) { const x = i * 47 % 158, y = 75 + i * 7 % 12; R(x, y, 2, 2, 'pyqw'[i % 4]); dot(x, y, 'w'); dot(x, y + 2, 'G') }
  }),
  hill: () => grid(160, 90, ({ dot, R, O, V }) => {
    R(0, 0, 160, 90, 'A'); R(0, 44, 160, 28, 'Z'); for (let i = 0; i < 56; i++) dot((i * i * 37 + i * 71) % 160, (i * i * 13 + i * 29) % 46, i % 6 ? 'c' : 'w'); O(128, 14, 7, 7, 'Y'); O(125, 12, 6, 6, 'A')
    for (let x = 0; x < 160; x++) { const y = 24 + Math.round(Math.sin(x / 17) * 5 + Math.sin(x / 7) * 2); if (x > 8 && x < 112) { R(x, y, 1, 3, 'L'); R(x, y + 3, 1, 2 + (x * 7 % 5), 'M'); if (x % 4 === 0) R(x, y + 5, 1, 4, 'Z') } }
    O(38, 78, 62, 24, 'j'); O(132, 80, 62, 24, 'j'); for (const [x, y] of [[14, 50], [24, 47], [150, 50], [70, 56]]) { R(x, y + 9, 1, 3, 'K'); V(x, y, y + 4, 1, 5, 'K'); V(x, y + 3, y + 9, 3, 9, 'K'); dot(x, y, 'w') }
    R(100, 53, 12, 8, 'K'); V(106, 47, 53, 2, 16, 'w'); R(103, 56, 3, 3, 'y'); R(108, 56, 2, 5, 'T'); R(109, 45, 2, 3, 'K')
    R(0, 72, 160, 18, 'F'); R(0, 72, 160, 1, 'c'); for (let i = 0; i < 34; i++) dot(i * 41 % 160, 75 + i * 13 % 14, i % 3 ? 'j' : 'w'); O(40, 82, 16, 3, 'j'); O(118, 79, 12, 2, 'j')
  }),
  isle: () => grid(160, 90, ({ dot, R, O, V }) => {
    R(0, 0, 160, 90, 'A'); R(0, 46, 160, 44, 'Z'); O(128, 14, 8, 8, 'Y'); O(128, 14, 5, 5, 'y'); O(20, 20, 13, 4, 'w'); O(32, 17, 9, 4, 'w'); O(80, 10, 10, 3, 'w'); O(150, 34, 12, 4, 'w')
    for (const [x, y, w] of [[30, 44, 28], [114, 50, 36], [72, 30, 14]]) { R(x - w / 2, y, w, 3, 'g'); R(x - w / 2, y, w, 1, 'a'); V(x, y + 3, y + 3 + Math.round(w * .42), w - 2, 2, 'F'); V(x + w / 5, y + 3, y + 1 + Math.round(w * .3), w / 3, 1, 'K') }
    R(108, 43, 8, 7, 'w'); V(112, 39, 43, 2, 12, 'r'); R(111, 46, 2, 4, 'T'); R(24, 36, 1, 8, 'T'); O(24, 34, 4, 4, 'G'); O(23, 33, 2, 1.6, 'a'); R(36, 40, 1, 4, 'T'); O(36, 38, 3, 3, 'g'); for (let j = 0; j < 12; j++) dot(120 + (j % 2), 53 + j, 'B')
    O(60, 62, 14, 4, 'w'); O(98, 66, 10, 3, 'w'); R(0, 72, 160, 18, 'w'); for (let i = 0; i < 11; i++) O(i * 16 + 6, 72, 10, 3.6, 'w'); for (let i = 0; i < 30; i++) R(i * 43 % 156, 76 + i * 11 % 13, 3 + i % 3, 1, 'c')
  }),
}
const BPAL = { forest: { A: '#DDF0C6', Z: '#F1F8DC', F: '#A9D495', K: '#5C3A1E' }, beach: { A: '#BFE8F7', Z: '#DDF3FB', F: '#8FC29A' }, cave: { L: '#34295a', M: '#3f3a78' }, meadow: { A: '#BFE6F5', Z: '#E4F5E0', F: '#A6D98A' }, hill: { A: '#1b2148', Z: '#2c3a70', F: '#93a3dc', K: '#1a2140', L: '#58d6b0', M: '#6f86e8' }, isle: { A: '#8FCFF0', Z: '#D3EEFA', F: '#B58E62', K: '#8E6A44' } }, FIXED = ['cave', 'hill'], TWO = ['beach', 'cave', 'hill']
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), mix = (c, t, k) => '#' + hex(c).map((v, i) => Math.round(v + (hex(t)[i] - v) * k).toString(16).padStart(2, '0')).join('')
/** 해 질 녘과 밤에는 숲과 바닷가의 색을 눌러 준다. 동굴은 늘 같다 */
const tint = (pal, k, kind) => FIXED.includes(k) || kind === 'day' ? pal : Object.fromEntries(Object.entries(pal).map(([q, c]) => [q, kind === 'night' ? (q === 'Y' ? '#8f9bc4' : q === 'y' ? '#F4F1DC' : mix(c, '#232648', '12'.includes(q) ? .26 : .58)) : 'AZ'.includes(q) ? mix(c, '#F6AE84', .5) : mix(c, '#E8935F', .13)]))

/** 비 오는 날은 잿빛으로, 눈 오는 날은 땅과 나무 위에 눈을 얹는다 */
const SNOW = { 1: '#F4F9FB', 2: '#D6E6EE' }, wet = (pal, kind, wx) => !wx ? pal : Object.fromEntries(Object.entries(pal).map(([q, c]) => [q, (q === 'Y' || q === 'y') ? mix(pal.A ?? c, '#5B6C86', wx === 'rain' ? .4 : .12) : wx === 'rain' ? mix(c, kind === 'night' ? '#1c2140' : '#5B6C86', 'AZ'.includes(q) ? .5 : .3) : 'AZ'.includes(q) ? mix(c, kind === 'night' ? '#4b5580' : '#C9D3E2', .6) : '12'.includes(q) ? c : mix(c, '#C9D3E2', .14)]))
const snowed = (rows, wx) => wx !== 'snow' ? rows : rows.map((r, y) => [...r].map((c, x) => y >= 72 ? 'G'.includes(c) || c === 'e' ? '2' : y > 72 || 'gafh'.includes(c) ? '1' : c : 'gaG'.includes(c) && [1, 2, 3].some(j => !'gaG'.includes(rows[y - j]?.[x] ?? '.')) ? '1' : c).join(''))
const FR = { torch, crab, bat, chest, bonfire, windmill, squirrel, mole, rabbit, fox, sheep, bfly, bird }
export const PROP = { stump, log, shroom, palm, parasol, castle, tube, crystal, pool, torch: () => torch(0), chest: () => chest(0), arch, tulips, picnic, hive, cabin, scope, bonfire: () => bonfire(0), pine, windmill: () => windmill(0), cloudbed, rainbow, balloon }
/** 구운 그림을 돌려준다. bake(줄들, 색) → 그림 주소. base는 우리 기본 색 */
export function placeArt(bake, base) {
  const pal = { ...base, ...PAL }, memo = {}, m = (k, f) => memo[k] ??= f(), b = (rows, p = pal) => bake(rows, p)
  return {
    prop: k => m('p' + k, () => b(PROP[k]())), frames: k => m('f' + k, () => [0, 1].map(f => b(FR[k](f)))),
    crystalOn: () => m('cg', () => b(crystal(), { ...pal, B: PAL.c, p: '#FBC2D2', b: '#8CC4E8' })), icon: k => m('i' + k, () => b(ICON[k]())),
    edge: k => m('e' + k, () => b(EDGE[k]())), row: k => m('r' + k, () => { const r = ROW[k](0); return { u: b(r), on: TWO.includes(k) ? b(ROW[k](1)) : '', w: r[0].length, h: r.length } }),
    bit: k => m('b' + k, () => b(k === 'drip' ? drip() : k === 'glint' ? glint() : k === 'petal' ? petal() : leaf(k === 'leaf2' ? 'y' : k === 'leaf3' ? 'r' : 'n'))),
    back: (k, kind = 'day', wx = '') => m('k' + k + kind + wx, () => b(snowed(BACK[k](), wx), wet(tint({ ...pal, ...BPAL[k], ...SNOW }, k, kind), kind, wx))),
  }
}
/** 시험과 미리 보기에 쓴다: 그림마다 줄과 색 */
export const sheets = () => ({ ...Object.fromEntries(Object.entries(PROP).map(([k, f]) => [k, f()])), ...Object.fromEntries(Object.entries(FR).flatMap(([k, f]) => [[k + '0', f(0)], [k + '1', f(1)]])), petal: petal(), ...Object.fromEntries(Object.entries(ICON).map(([k, f]) => ['icon-' + k, f()])), ...Object.fromEntries(Object.keys(EDGE).map(k => ['edge-' + k, EDGE[k]()])), ...Object.fromEntries(Object.keys(ROW).flatMap(k => [['row-' + k, ROW[k](0)], ['row1-' + k, ROW[k](1)]])), ...Object.fromEntries(Object.keys(BACK).map(k => ['back-' + k, BACK[k]()])), leaf: leaf('n'), drip: drip(), glint: glint() })
export const backPal = (k, kind, base) => tint({ ...base, ...PAL, ...BPAL[k] }, k, kind)
