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

// ── 메뉴 그림(16칸) ──
const ICON = {
  trip: () => grid(16, 16, ({ dot, R, line }) => { R(7, 2, 2, 13, 'T'); R(3, 3, 9, 3, 'l'); dot(12, 4, 'l'); R(4, 4, 5, 1, 'T'); R(5, 8, 9, 3, 'l'); dot(4, 9, 'l'); R(7, 9, 5, 1, 'T'); R(4, 14, 8, 1, 'g'); line() }),
  forest: () => grid(16, 16, ({ R, O, line }) => { R(7, 10, 2, 5, 'T'); O(7.5, 6, 5.4, 4.6, 'g'); O(6, 4.5, 2.6, 1.8, 'a'); O(10, 8, 2, 1.4, 'G'); R(3, 14, 3, 1, 'g'); R(10, 14, 3, 1, 'g'); line() }),
  beach: () => grid(16, 16, ({ dot, R, O, line, g }) => { O(7, 8, 6.4, 5.4, 'r', 0, 8); for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) if (g[j][i] === 'r' && Math.floor((i + 1) / 3) % 2) g[j][i] = 'w'; R(7, 8, 1, 6, 'S'); R(1, 13, 14, 2, 'f'); R(11, 11, 4, 2, 'B'); dot(12, 11, 'w'); line() }),
  cave: () => grid(16, 16, ({ R, O, V, line }) => { O(8, 9, 7, 7, 'm', 0, 14); O(8, 10, 4.4, 5, 'i', 0, 14); R(1, 14, 14, 1, 'u'); V(8, 10, 13, 1, 3, 'B'); R(8, 11, 1, 1, 'w'); O(5, 5, 1.4, 1, 'u'); line() }),
}

// ── 바닥 띠(64×6)와 뒤 줄 ──
const TOPS = [1, 1, 2, 2, 2, 1, 1, 1, 0, 0, 1, 1, 1, 2, 2, 1, 1, 0, 0, 0, 1, 1, 2, 2, 2, 2, 1, 1, 1, 0, 0, 1, 1, 2, 2, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 2, 2, 2, 1, 1, 0, 0, 1, 1, 1, 1, 2, 2, 1, 1, 0, 0, 1, 1]
const edge = (hi, mid, lo, more) => grid(64, 6, ({ dot, R }) => { for (let x = 0; x < 64; x++) { const t = TOPS[x]; dot(x, t, 'o'); dot(x, t + 1, hi); R(x, t + 2, 1, 6 - t - 2, mid) } for (const [x, w] of [[3, 4], [13, 3], [22, 5], [34, 3], [44, 4], [56, 4]]) R(x, 5, w, 1, lo); more?.({ dot, R }) })
const EDGE = {
  forest: () => edge('a', 'G', 'd', ({ dot, R }) => { R(9, 4, 2, 1, 'n'); dot(27, 4, 'y'); R(40, 4, 2, 1, 'r'); dot(52, 3, 'n'); dot(60, 4, 'y') }),
  beach: () => edge('h', 'f', 'e', ({ dot, R }) => { R(11, 4, 2, 1, 'p'); dot(12, 3, 'p'); R(43, 4, 2, 1, 'w'); dot(29, 4, 'e'); dot(58, 3, 'n') }),
  cave: () => edge('u', 'm', 'v', ({ dot, R }) => { R(8, 4, 3, 1, 'v'); dot(10, 3, 'v'); R(30, 4, 2, 1, 'u'); R(47, 3, 1, 2, 'v'); dot(59, 4, 'u') }),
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
}
const BPAL = { forest: { A: '#DDF0C6', Z: '#F1F8DC', F: '#A9D495', K: '#5C3A1E' }, beach: { A: '#BFE8F7', Z: '#DDF3FB', F: '#8FC29A' }, cave: { L: '#34295a', M: '#3f3a78' } }
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), mix = (c, t, k) => '#' + hex(c).map((v, i) => Math.round(v + (hex(t)[i] - v) * k).toString(16).padStart(2, '0')).join('')
/** 해 질 녘과 밤에는 숲과 바닷가의 색을 눌러 준다. 동굴은 늘 같다 */
const tint = (pal, k, kind) => k === 'cave' || kind === 'day' ? pal : Object.fromEntries(Object.entries(pal).map(([q, c]) => [q, kind === 'night' ? (q === 'Y' ? '#8f9bc4' : q === 'y' ? '#F4F1DC' : mix(c, '#232648', '12'.includes(q) ? .26 : .58)) : 'AZ'.includes(q) ? mix(c, '#F6AE84', .5) : mix(c, '#E8935F', .13)]))

/** 비 오는 날은 잿빛으로, 눈 오는 날은 땅과 나무 위에 눈을 얹는다 */
const SNOW = { 1: '#F4F9FB', 2: '#D6E6EE' }, wet = (pal, kind, wx) => !wx ? pal : Object.fromEntries(Object.entries(pal).map(([q, c]) => [q, (q === 'Y' || q === 'y') ? mix(pal.A ?? c, '#5B6C86', wx === 'rain' ? .4 : .12) : wx === 'rain' ? mix(c, kind === 'night' ? '#1c2140' : '#5B6C86', 'AZ'.includes(q) ? .5 : .3) : 'AZ'.includes(q) ? mix(c, kind === 'night' ? '#4b5580' : '#C9D3E2', .6) : '12'.includes(q) ? c : mix(c, '#C9D3E2', .14)]))
const snowed = (rows, wx) => wx !== 'snow' ? rows : rows.map((r, y) => [...r].map((c, x) => y >= 72 ? 'G'.includes(c) || c === 'e' ? '2' : y > 72 || 'gafh'.includes(c) ? '1' : c : 'gaG'.includes(c) && [1, 2, 3].some(j => !'gaG'.includes(rows[y - j]?.[x] ?? '.')) ? '1' : c).join(''))
export const PROP = { stump, log, shroom, palm, parasol, castle, tube, crystal, pool, torch: () => torch(0), chest: () => chest(0) }
/** 구운 그림을 돌려준다. bake(줄들, 색) → 그림 주소. base는 우리 기본 색 */
export function placeArt(bake, base) {
  const pal = { ...base, ...PAL }, memo = {}, m = (k, f) => memo[k] ??= f(), b = (rows, p = pal) => bake(rows, p)
  return {
    prop: k => m('p' + k, () => b(PROP[k]())), frames: k => m('f' + k, () => ({ torch: [0, 1].map(f => b(torch(f))), crab: [0, 1].map(f => b(crab(f))), bat: [0, 1].map(f => b(bat(f))), chest: [0, 1].map(f => b(chest(f))) })[k]),
    crystalOn: () => m('cg', () => b(crystal(), { ...pal, B: PAL.c, p: '#FBC2D2', b: '#8CC4E8' })), icon: k => m('i' + k, () => b(ICON[k]())),
    edge: k => m('e' + k, () => b(EDGE[k]())), row: k => m('r' + k, () => ({ u: b(ROW[k](0)), on: k === 'forest' ? '' : b(ROW[k](1)), w: k === 'beach' ? 96 : 128, h: k === 'beach' ? 13 : k === 'cave' ? 24 : 22 })),
    bit: k => m('b' + k, () => b(k === 'drip' ? drip() : k === 'glint' ? glint() : leaf(k === 'leaf2' ? 'y' : k === 'leaf3' ? 'r' : 'n'))),
    back: (k, kind = 'day', wx = '') => m('k' + k + kind + wx, () => b(snowed(BACK[k](), wx), wet(tint({ ...pal, ...BPAL[k], ...SNOW }, k, kind), kind, wx))),
  }
}
/** 시험과 미리 보기에 쓴다: 그림마다 줄과 색 */
export const sheets = () => ({ ...Object.fromEntries(Object.entries(PROP).map(([k, f]) => [k, f()])), crab0: crab(0), crab1: crab(1), bat0: bat(0), bat1: bat(1), torch1: torch(1), chest1: chest(1), ...Object.fromEntries(Object.entries(ICON).map(([k, f]) => ['icon-' + k, f()])), ...Object.fromEntries(Object.keys(EDGE).map(k => ['edge-' + k, EDGE[k]()])), ...Object.fromEntries(Object.keys(ROW).flatMap(k => [['row-' + k, ROW[k](0)], ['row1-' + k, ROW[k](1)]])), ...Object.fromEntries(Object.keys(BACK).map(k => ['back-' + k, BACK[k]()])), leaf: leaf('n'), drip: drip(), glint: glint() })
export const backPal = (k, kind, base) => tint({ ...base, ...PAL, ...BPAL[k] }, k, kind)
