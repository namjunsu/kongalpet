// 붕어빵 장사와 데굴데굴의 그림. 점은 화면의 2~3px. 빛은 모두 왼쪽 위에서 온다
import { band, fir, hash, K, layer, nz, oak, oval, rows } from './yardart.js'
const Q = { o: K, w: '#FFF8E8', W: '#D9C2A8', a: '#7A4A24', A: '#A9774A', b: '#D9A066', B: '#F2CD8C', y: '#FFE27A', Y: '#F6C945', n: '#E08A2E', r: '#E8604E', R: '#A8322C', s: '#E6EDF5', S: '#9FB0C8', k: '#5b5264', d: '#3a2f3e', g: '#6ba44e', G: '#3f7d4c', p: '#8A5BD0', P: '#C9A2FF', c: '#8CC4E8', f: '#F7B848', F: '#C98232' }
const art = L => { const l = layer(Math.max(...L.map(r => r.length)), L.length); rows(l.g, L, 0, 0, Q); return l.c }
export const DONE = { batter: ['#cfae74', '#e6cd98', '#f6e6be', '#fff7e2'], gold: ['#9c5a20', '#c98232', '#e8ab50', '#f9d488'], crisp: ['#a5521a', '#dc8a2c', '#f9bb4a', '#ffe796'], burn: ['#1d1417', '#33262a', '#4d3c3e', '#6d5856'] }
export const CREAM = { p: ['#4a1c28', '#7a3040', '#a85062'], c: ['#d9a02c', '#ffe27a', '#fff6c9'], s: ['#4f2f86', '#8A5BD0', '#c9a2ff'] }
/** 붕어 모양인가: 0~1 자리로 묻는다. 머리는 왼쪽 */
const inFish = (u, v) => { const x = (u - .4) / .4, y = (v - .5) / .5; if (x * x + y * y * (x < 0 ? 1.02 : 1.1) <= 1) return 1; const t = (u - .7) / .3; return t > 0 && t <= 1 && Math.abs(v - .5) < .16 + t * .34 && !(t > .72 && Math.abs(v - .5) < (t - .72) * .7) ? 2 : 0 }
/** 붕어빵 하나. fill을 주면 반죽 위에 속이 보인다, side 2는 뒤집은 쪽 */
export function fish(w, h, C, o = {}) {
  const l = layer(w + 2, h + 2), M = (a, y) => a < 0 || y < 0 || a >= w || y >= h ? 0 : inFish((a + .5) / w, (y + .5) / h), big = w > 20
  for (let y = -1; y <= h; y++) for (let a = -1; a <= w; a++) { const m = M(a, y); if (!m) { if (M(a - 1, y) || M(a + 1, y) || M(a, y - 1) || M(a, y + 1)) l.g(o.line ?? K, a + 1, y + 1, 1, 1); continue } const u = a / w, v = y / h, x = (u - .4) / .4, q = (v - .5) / .5; let z = m === 1 ? .66 - x * .2 - q * .42 - (x * x + q * q) * .12 : .52 - q * .3 - (u - .7) * .5; if (!o.flat && big) { if (m === 1 && x > -.35) { const c = (a + (y >> 2 & 1) * 3) % 6, r = y % 4; if (r === 3 && c > 0 && c < 5 || r === 2 && (c === 0 || c === 5)) z -= .24; else if (r === 0 && c > 1 && c < 4) z += .1 } if (m === 2 && y % 3 === 1) z -= .2; if (Math.abs(x + .42 + q * q * .16) < .045) z -= .34 } l.g(C[band(z, 4, a, y)], a + 1, y + 1, 1, 1) }
  if (o.fill) { const F = CREAM[o.fill], rx = Math.round(w * .2), ry = Math.max(1, Math.round(h * .2)), cx = Math.round(w * .42) + 1, cy = Math.round(h * .5) + 1; for (let y = -ry; y <= ry; y++) for (let a = -rx; a <= rx; a++) { const d = Math.hypot(a / rx, y / ry) + (hash(a + 9, y + 3) - .5) * .3; if (d < 1) l.g(F[band(.62 - a / rx * .25 - y / ry * .4, 3, a + 50, y + 50)], cx + a, cy + y, 1, 1) } }
  else if (!o.flat || !big) { const ex = Math.round(w * .17) + 1, ey = Math.round(h * .38) + 1; if (big) { l.g(C[0], ex - 1, ey - 1, 4, 4); l.g(C[3], ex, ey - 1, 2, 1); l.g(K, ex, ey, 2, 2) } else l.g(K, ex, ey, 1, 1) }
  return l.c
}
/** 진열대와 주문에 쓰는 작은 붕어빵: 배의 색으로 속을 가린다 */
export const mini = (f, a = 0, cold = 0) => { const C = cold ? ['#7c6a68', '#a08e86', '#beaea2', '#d6cabc'] : a > 1 ? ['#b5651a', '#f0a02c', '#ffd24e', '#fff3a8'] : DONE.gold, i = fish(13, 9, C), x = i.getContext('2d'), F = CREAM[f]; x.fillStyle = F[0]; x.fillRect(5, 3, 5, 5); x.fillStyle = F[1]; x.fillRect(5, 3, 4, 4); x.fillStyle = F[2]; x.fillRect(5, 3, 2, 1); return i }
/** 빵틀 한 칸: 검은 쇠에 붕어 모양이 파였다 */
export function iron(w, h, fw, fh, shut = 0) {
  const l = layer(w, h), C = ['#231c28', '#352c3b', '#493f50', '#63596b']; for (let y = 0; y < h; y++) for (let a = 0; a < w; a++) l.g(C[band(.5 - (y / h - .5) * .3 - (a / w - .5) * .12 + (nz(a / 9, y / 5) - .5) * .16, 4, a, y)], a, y, 1, 1)
  l.g(C[3], 0, 0, w, 1); l.g(C[3], 0, 0, 1, h); l.g('#17121b', 0, h - 1, w, 1); l.g('#17121b', w - 1, 0, 1, h); if (shut) { for (const [a, y] of [[3, 3], [w - 5, 3], [3, h - 5], [w - 5, h - 5]]) { l.g('#17121b', a, y, 2, 2); l.g(C[3], a, y, 1, 1) } return l.c }
  const f = fish(fw, fh, ['#120d15', '#1a141e', '#241c29', '#2f2635'], { line: '#6f6478' }), x = l.x; x.drawImage(f, w - fw - 2 >> 1, (h - fh - 2 >> 1) - 1); return l.c
}
export const GEAR = {
  iron: art(['.oooooooooooo.', 'okkkkkkkkkkkko', 'okddkkddkkddko', 'okddkkddkkddko', 'okkkkkkkkkkkko', 'okddkkddkkddko', 'okddkkddkkddko', 'okkkkkkkkkkkko', 'okffkkffkkffko', 'okFFkkFFkkFFko', 'okkkkkkkkkkkko', '.oooooooooooo.']),
  pot: art(['....oooo......', '...oyYYno.....', '....oooo...oo.', 'oo.oYYYYo.oYno', 'oYooyYYYYooono', '.oYoyYYYYno.no', '..oYyYYYYno.no', '...oyYYYYnooo.', '...oyYYYYno...', '...oYYYYnno...', '....oooooo....']),
  fire: art(['......o.......', '.....oro......', '.....orro.....', '..o.orrro.o...', '.oroorrrooro..', '.orrrrnrrrro..', 'orrrnnnnrrrro.', 'orrnnyynnrrro.', 'orrnyyyynrrro.', '.orrnyyynrro..', '..orrnynrro...', '...ooooooo....']),
  thick: art(['..............', '.oooooooooooo.', 'oSSSSSSSSSSSSo', 'okkkkkkkkkkkko', 'okddddddddddko', 'okkkkkkkkkkkko', 'oSSSSSSSSSSSSo', 'okkkkkkkkkkkko', 'okddddddddddko', 'okkkkkkkkkkkko', '.oooooooooooo.']),
  turn: art(['..........ooo.', '.........osso.', '........osso..', '.......osso...', '......osSo....', '.ooo.osSo.....', 'oaAAoSSo......', '.oaAASo..rr...', '..oaAAo...rr..', '...oaAAo.rrrr.', '....oaAo..rr..', '.....ooo.rr...']),
  warm: art(['..c...c...c...', '...c...c...c..', '..c...c...c...', 'oooooooooooooo', 'ossssssssssSSo', 'osfFsfFsfFsSSo', 'osFFsFFsFFsSSo', 'ossssssssssSSo', 'oooooooooooooo', 'oaAAAAAAAAAAao', 'oooooooooooooo']),
  sweet: art(['.........ooo..', '.......ooPPpo.', '......oPPPppo.', '.....oPPppppo.', '...ooPPpppppo.', '..oPPppppppo..', '.oPPpppppoo...', '.oPppppoo.....', 'opppooo.......', '.ooo..........']),
  stove: art(['..w...w...w...', '...w...w...w..', '.ooooooooooo..', '.osssssssssSo.', '.ossssrssssSo.', '.osssrrssssSo.', '.ossrrnrsssSo.', '.ossrnynrssSo.', '.osssrnrsssSo.', '.osssssssssSo.', '.oSSSSSSSSSSo.', '..oooooooooo..']),
  bell: art(['.....oo.......', '....oYYo......', '...oyYYno.....', '..oyYYYnno....', '..oyYYYnno....', '..oyYYYnno....', '.oyYYYYYnno...', '.oooooooooo...', '....oRRo......', '.....oo.......']),
  brush: art(['..........oo..', '.........oAao.', '........oAao..', '.......oAao...', '......oAao....', '.....osSo.....', '...oosSo......', '..oYYyo.......', '.oYYyo........', '.oYyo.........', '..oo..........']),
  soup: art(['...w...w......', '....w...w.....', '...w...w......', '.ooooooooooo..', 'obBbbBbbBbbbo.', 'oFFFFFFFFFFFoo', '.orrrrrrrrro.o', '.orrwwwwrrrooo', '.oRrrrrrrRo...', '..ooooooooo...']),
  sign: art(['..oooooooooo..', '.orrrrrrrrrRo.', '.orwwwwwwwrRo.', '.orwrrwrrwrRo.', '.orwrrrrrwrRo.', '.orwwrrrwwrRo.', '.orwwwrwwwrRo.', '.orwwwwwwwrRo.', '.orrrrrrrrrRo.', '.orrrrrrrrrRo.', '..oooooooooo..']),
}
export const BIRD = [art(['....ooo...', '...oaaao..', '..oawoaaoo', 'nooawwaaao', '..oowwwaao', '...owwwoo.', '....o.o...']), art(['oo..ooo...', 'oaooaaao..', '.oaaooaao.', 'nooawwaao.', '..oowwwo..', '....ooo...'])]
export const COIN = art(['.ooo.', 'oyYYo', 'oYwYo', 'oYYno', '.ooo.']), HEART = art(['.oo.oo.', 'orrorro', 'orwrrro', 'orrrrRo', '.orrRo.', '..oRo..', '...o...'])
export const STAR1 = art(['....o....', '...oyo...', '...oyo...', 'oooyYyooo', '.oyYYYYo.', '..oYYYo..', '..oYnYo..', '.oYnonYo.', '.oo...oo.']), STAR0 = (() => { const l = layer(9, 9), x = l.x; x.drawImage(STAR1, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = '#c9a98a'; x.fillRect(0, 0, 9, 9); return l.c })()
const SKY = [['#3b3a66', '#5e4a7c', '#8f5f88', '#c97f83', '#f0ab7c', '#ffd59a'], ['#1d2148', '#2a3164', '#3d4780', '#5a5f98', '#7d7aab', '#a898b6'], ['#141a3c', '#1c2752', '#28386c', '#3a5088', '#5470a4', '#7f9cc0']]
/** 가게 앞 거리. 노점 안에서 손님 쪽을 내다본다. W: 너비, H: 높이, y1: 바닥이 시작하는 줄 */
export function street(p, W, H) {
  const l = layer(W, H), { g, x } = l, y1 = H - 20; for (let y = 0; y < y1; y++) for (let a = 0; a < W; a++) g(SKY[p][band(y / y1, 6, a, y)], a, y, 1, 1)
  for (let i = 0; i < W / 9; i++) if (p) { const a = hash(i, 5) * W | 0, y = hash(i, 9) * y1 * .5 | 0; g(i % 4 ? '#b8bfe0' : '#fff', a, y, 1, 1) }
  // 먼 집들
  const C = [['#5a4470', '#6d5280', '#ffd27a'], ['#232a52', '#2e3767', '#ffd98a'], ['#24335c', '#2f4270', '#ffd27a']][p]; for (let a = -6, i = 0; a < W; i++) { const w = 13 + hash(i, 1) * 14 | 0, h = Math.round(y1 * (.26 + hash(i, 2 + p) * (p === 1 ? .5 : .24))), y = y1 - h; g(C[i % 2], a, y, w, h); g('#ffffff14', a, y, w, 1); g('#0000001c', a + w - 2, y, 2, h); if (!(i % 3) && p !== 1) { for (let k = 0; k < 5; k++) g(C[i % 2], a + k, y - 5 + k, w - k * 2, 1) } for (let b = y + 4; b < y1 - 5; b += 5) for (let c = a + 3; c < a + w - 4; c += 5) if (hash(c, b) > .52) { g(C[2], c, b, 2, 2); g('#fff3c4', c, b, 1, 1) } a += w }
  if (p === 0) { // 학교: 벽돌 담과 교문, 나무
    const T = oak(1.1); x.drawImage(T, 2, y1 - 33); x.drawImage(T, W - 32, y1 - 31); for (let y = y1 - 11; y < y1; y++) for (let a = 0; a < W; a++) { if (Math.abs(a - W / 2) < 17) continue; const r = y - y1 + 11, b = r % 4 === 3 || (a + (r >> 2) * 4) % 8 === 7; g(r === 0 ? '#e3b48c' : b ? '#8c4a3e' : hash(a >> 3, r >> 2) > .5 ? '#b8644e' : '#a85645', a, y, 1, 1) } for (const a of [(W >> 1) - 21, (W >> 1) + 16]) { g(K, a - 1, y1 - 19, 7, 19); g('#c9a98a', a, y1 - 18, 5, 18); g('#e8d2b4', a, y1 - 18, 2, 18); g('#ffe9a0', a + 1, y1 - 22, 3, 3) } for (let a = (W >> 1) - 15; a < (W >> 1) + 16; a += 3) g('#6d5f78', a, y1 - 10, 1, 10); g('#6d5f78', (W >> 1) - 15, y1 - 10, 31, 1); g('#6d5f78', (W >> 1) - 15, y1 - 4, 31, 1)
  }
  if (p === 1) { // 지하철역: 불 켜진 입구와 파란 표지
    const c = W >> 1; g(K, c - 25, y1 - 27, 50, 27); g('#8fa2bc', c - 24, y1 - 26, 48, 26); g('#c4d2e2', c - 24, y1 - 26, 48, 2); g('#2c3350', c - 19, y1 - 17, 38, 17); for (let i = 0; i < 6; i++) { g(i % 2 ? '#ffe9a8' : '#f6d27c', c - 17 + i * 2, y1 - 3 - i * 2, 34 - i * 4, 2) } g('#fff6d0', c - 6, y1 - 16, 12, 2); g('#2f6fc4', c - 19, y1 - 24, 38, 6); g('#7fb2ee', c - 19, y1 - 24, 38, 1); for (const a of [c - 14, c - 8, c - 2, c + 4, c + 10]) g('#fff', a, y1 - 22, 4, 2); for (const a of [7, W - 9]) { g(K, a - 1, y1 - 34, 4, 34); g('#6d7a96', a, y1 - 34, 2, 34); g('#fff2b8', a - 3, y1 - 37, 8, 4); g(K, a - 3, y1 - 38, 8, 1) }
  }
  if (p === 2) { // 눈꽃 축제: 전나무, 등 줄, 눈 언덕
    x.drawImage(fir(36, 13), -4, y1 - 37); x.drawImage(fir(28, 10), 20, y1 - 28); x.drawImage(fir(38, 13), W - 28, y1 - 39); x.drawImage(fir(26, 9), W - 44, y1 - 26); for (let a = 0; a < W; a++) { const h = 4 + nz(a / 14, 3) * 5 | 0; g('#dce8f6', a, y1 - h, 1, h); g('#fff', a, y1 - h, 1, 1) } const L = ['#ff8a70', '#ffe27a', '#8ce0a8', '#ffb0d0']; for (let a = 2, i = 0; a < W; a += 9, i++) { const y = y1 * .42 + Math.sin(a / W * Math.PI * 2 - .6) * 3 - Math.sin(a / W * Math.PI) * 5 | 0; g(K, a - 4, y - 2, 9, 1); g(L[i % 4], a - 1, y - 1, 3, 4); g('#fff6d0', a, y, 1, 2) }
  }
  const F = [['#7a6a78', '#8d7c86', '#a08f94', '#b6a6a4'], ['#4c5470', '#5d6684', '#717b98', '#8b95ae'], ['#a9bfda', '#c6d8ea', '#e0ecf7', '#ffffff']][p]; for (let y = y1; y < H; y++) for (let a = 0; a < W; a++) g(F[band(.55 + (y - y1) * .012 + (nz(a / 11, y / 3) - .5) * .5, 4, a, y)], a, y, 1, 1); g('#0000002a', 0, y1, W, 1); return l.c
}
/** 노점 지붕: 빨강과 크림 줄무늬 */
export const awning = (W, h = 15) => { const l = layer(W, h + 5); for (let a = 0; a < W; a++) { const c = (a / 9 | 0) % 2, m = a % 9, t = h - 4 + [0, 2, 3, 4, 4, 4, 3, 2, 0][m]; for (let y = 0; y < t; y++) l.g(c ? y < 2 ? '#fffbe9' : y > h - 6 ? '#dcc6a4' : '#f7e8c8' : y < 2 ? '#f58670' : y > h - 6 ? '#a8322c' : '#d9483f', a, y, 1, 1); l.g(K, a, t, 1, 1); if (m === 0 || m === 8) l.g(K, a, h - 5, 1, 1) } return l.c }
export function counter(W, h) { const l = layer(W, h), C = ['#7a4a28', '#99623a', '#b97e4c', '#d9a368']; for (let y = 0; y < h; y++) for (let a = 0; a < W; a++) { const p = y % 9; l.g(p === 8 ? '#5c3620' : C[band(.62 - p * .045 + (nz(a / 13, y / 1.6) - .5) * .5, 4, a, y)], a, y, 1, 1) } l.g(K, 0, 0, W, 1); l.g('#f0c890', 0, 1, W, 1); l.g(K, 0, h - 1, W, 1); return l.c }
export const tray = (w, h) => { const l = layer(w, h); l.g(K, 0, 0, w, h); l.g('#c9d6e4', 1, 1, w - 2, h - 2); l.g('#eef5fb', 1, 1, w - 2, 1); l.g('#8f9db4', 1, h - 3, w - 2, 2); for (let a = 4; a < w - 3; a += 4) l.g('#b3c2d4', a, 2, 1, h - 5); return l.c }
// ── 데굴데굴: 공의 음영은 그대로 두고 무늬만 구른다
const PAINT = [
  ['#4f7a34', '#76a547', '#a3cb62', '#d6ec9a'], ['#8c1f2e', '#c93546', '#ee6a68', '#ffb7a4'], ['#5f3a1e', '#8f5c30', '#bd8448', '#e6b877'], ['#431f1c', '#6b332a', '#94503a', '#c98660'], ['#b8561a', '#e6822a', '#f9a944', '#ffd98a'], ['#a83c1e', '#dc5f2c', '#f58646', '#ffc083'], ['#8c1c2c', '#c8303c', '#ea5a52', '#ffa692'], ['#c4a98c', '#e6d3b6', '#f8ecd6', '#ffffff'], ['#a04c18', '#d3732a', '#f09a40', '#ffcf80'], ['#c99a34', '#ecc658', '#ffe58c', '#fffbd2'], ['#e39a9a', '#f7bdb4', '#ffdccc', '#fff4e6'],
]
const LINE = '#33202c'
/** 돌아간 각도 th의 무늬 한 점: (u, v)는 -1~1 */
function mark(k, u, v, C) {
  const d = Math.hypot(u, v), a = Math.atan2(v, u), A = Math.abs, eye = (x, y, r = .1) => Math.hypot(u - x, v - y) < r, face = (y, s = 1) => eye(-.3 * s, y, .115) || eye(.3 * s, y, .115) ? LINE : A(u) < .13 * s && A(v - y - .17 - (A(u) < .06 ? .04 : 0)) < .045 ? LINE : A(A(u) - .5 * s) < .1 && A(v - y - .16) < .07 ? '#f08a80' : 0
  if (k === 0) return A(u - .1) < .12 && A(v + .55) < .22 ? C[0] : 0
  if (k === 1) return Math.hypot(u, v + .8) < .22 ? '#4f7a34' : 0
  if (k === 2) return v < -.28 + (A(Math.sin(u * 9)) > .7 ? .07 : 0) ? (Math.round((u + 2) * 7) + Math.round((v + 2) * 7)) % 2 ? '#5b3a22' : '#7d5230' : A(u) < .1 && v > .8 ? '#5b3a22' : face(.18)
  if (k === 3) return v > .42 ? (hash(u * 20 | 0, v * 20 | 0) > .7 ? '#c9a070' : '#e3c296') : face(-.02)
  if (k === 4) return Math.hypot(u, v + .74) < .15 ? '#4f8a3c' : hash(Math.round(u * 9), Math.round(v * 9)) > .9 && d < .8 ? C[1] : face(.08)
  if (k === 5) return v < -.5 && A(Math.sin(a * 2)) < .62 && d < .94 ? '#5c9440' : v < -.42 && v > -.56 && A(u) < .5 ? '#3f6c30' : face(.14)
  if (k === 6) return A(u - .06) < .07 && v < -.62 ? '#5b3a22' : Math.hypot((u - .3) / 1.7, v + .72) < .13 ? '#6ba44e' : face(.12)
  if (k === 7) return v < -.34 && d < .86 && A(Math.sin(a * 5)) < .22 ? C[0] : Math.hypot(u, v + .62) < .1 ? '#e8604e' : face(.14)
  if (k === 8) return A(u) < .1 && v < -.74 ? '#5b7a34' : v < -.5 && A(Math.sin(a * 4)) < .35 && d < .88 && v < -.62 ? '#6ba44e' : [.0, .42, .78].some(q => A(A(u) - q * Math.sqrt(Math.max(0, 1 - v * v))) < .035) && !(A(v - .2) < .26 && A(u) < .6) ? C[0] : face(.12)
  if (k === 9) return [[-.42, -.42, .17], [.5, -.3, .11], [.38, .56, .14], [-.55, .44, .09]].some(([x, y, r]) => Math.hypot(u - x, v - y) < r) ? C[1] : face(.08)
  return 0
}
export function ball(k, r, th) {
  const R = Math.ceil(r) + 1, l = layer(R * 2, R * 2), C = PAINT[k], c = Math.cos(-th), s = Math.sin(-th), inn = (a, y) => Math.hypot(a + .5 - R, y + .5 - R) <= r
  for (let y = 0; y < R * 2; y++) for (let a = 0; a < R * 2; a++) { if (!inn(a, y)) continue; const X = (a + .5 - R) / r, Y = (y + .5 - R) / r, e = !inn(a - 1, y) || !inn(a + 1, y) || !inn(a, y - 1) || !inn(a, y + 1); if (e) { l.g(X + Y < -.75 ? C[0] : LINE, a, y, 1, 1); continue } const m = mark(k, X * c - Y * s, X * s + Y * c, C), z = 1.02 - Math.hypot(X + .36, Y + .42) * .66; if (m) { l.g(m, a, y, 1, 1); continue } l.g(C[band(z, 4, a, y)], a, y, 1, 1) }
  if (r > 7) { l.g('#ffffffd0', Math.round(R - r * .52), Math.round(R - r * .6), Math.max(1, r / 7 | 0), 1); l.g('#ffffffd0', Math.round(R - r * .6), Math.round(R - r * .52), 1, Math.max(1, r / 9 | 0)) } return l.c
}
export const candy = t => { const l = layer(15, 15), H = ['#ff8a80', '#ffd05a', '#8ce07a', '#7ac8ff', '#d2a0ff']; for (let y = 0; y < 15; y++) for (let a = 0; a < 15; a++) { const u = a - 7, v = y - 7, q = Math.atan2(v, u) + Math.PI / 2, R = 4.9 + 2 * Math.cos(q * 5), d = Math.hypot(u, v); if (d <= R + 1) l.g(d > R ? K : u + v < -4 ? '#fff' : H[((a + y + t * 2) / 3 | 0) % 5], a, y, 1, 1) } return l.c }
/** 바구니: 엮은 테와 천 */
export function basket(w, h, dark) {
  const l = layer(w + 12, h + 9), { g } = l, C = dark ? ['#2f2a4c', '#383258', '#423b66'] : ['#ecd3a8', '#f4e0ba', '#fbedcf'], B = ['#6b4026', '#965f36', '#c0864e', '#e6b67c']; for (let y = 0; y < h; y++) for (let a = 0; a < w; a++) g(C[((a >> 3) + (y >> 3)) % 2 ? 1 : band(.7 - y / h * .3, 3, a, y)], a + 6, y, 1, 1)
  const wv = (a, y, q) => { const u = (q >> 2) % 2, z = [.3, .72, .86, .5][q % 4] - (u ? .16 : 0); g(B[band(z, 4, a, y)], a, y, 1, 1) }; for (let y = 0; y < h + 8; y++) for (let a = 0; a < 5; a++) { wv(a + 1, y, y + (a > 2 ? 4 : 0)); wv(w + 6 + a, y, y + (a > 2 ? 4 : 0)) } for (let y = h; y < h + 7; y++) for (let a = 1; a < w + 11; a++) wv(a, y, a + (y - h > 3 ? 4 : 0))
  g(K, 0, 0, 1, h + 8); g(K, w + 11, 0, 1, h + 8); g(K, 0, h + 7, w + 12, 1); g(K, 5, 0, 1, h); g(K, w + 6, 0, 1, h); g(K, 5, h, w + 2, 1); g('#00000022', 6, 0, 2, h); g('#00000022', 6, h - 2, w, 2); return l.c
}
export { K, layer, oval, hash, nz, fir, oak }
