// 펫 방 그림. 104x60 도트. 창밖은 지금 시각과 계절을 따른다
import { P } from './art.js'; import { FLOOR3, FURN3, HANG3, RUG3, WALL3, WIN3 } from './room3.js'; import { isNight, seasonOf } from './more.js'
export const RW = 104, RH = 60, FL = 41
const C = { ...P, L: '#C98F55', D: '#5a3a26', W: '#FFF8E8', c: '#F4E3C3', x: '#E9D2A9' }
const WALL = {
  plain: g => { g('#F6E3C0', 0, 0, RW, FL); for (let y = 4; y < FL - 3; y += 7) for (let x = (y - 4) / 7 % 2 ? 3 : 9; x < RW; x += 12) { g('#EDD3A6', x, y, 1, 1); g('#EDD3A6', x - 1, y + 1, 3, 1); g('#EDD3A6', x, y + 2, 1, 1) } }, stripe: g => { g('#F3D7CF', 0, 0, RW, FL); for (let x = 4; x < RW; x += 10) g('#EBC0B8', x, 0, 4, FL) },
  flower: g => { g('#DDEBD8', 0, 0, RW, FL); for (let y = 5; y < FL; y += 9) for (let x = y % 2 ? 6 : 12; x < RW; x += 13) { g('#F39AB0', x - 1, y, 3, 1); g('#F39AB0', x, y - 1, 1, 3); g('#F6C945', x, y, 1, 1) } },
  brick: g => { g('#B9674E', 0, 0, RW, FL); for (let y = 0; y < FL; y += 5) { g('#9A4F3B', 0, y, RW, 1); for (let x = y % 2 ? 0 : 6; x < RW; x += 12) g('#9A4F3B', x, y, 1, 5) } g('#CB7C61', 14, 12, 8, 2); g('#CB7C61', 76, 27, 8, 2) },
  hanok: g => { g('#F7EFDC', 0, 0, RW, FL); for (const x of [0, 33, 68, 101]) g('#8A5A34', x, 0, 3, FL); g('#8A5A34', 0, 0, RW, 3); g('#A06C40', 0, 3, RW, 1); g('#EADFC6', 3, 30, 98, 1) },
  night: g => { g('#39406E', 0, 0, RW, FL); for (const [x, y] of [[8, 7], [21, 16], [34, 5], [47, 24], [62, 8], [75, 18], [88, 6], [97, 26], [14, 29], [83, 31]]) { g('#FFE9A0', x, y, 1, 1); if (x % 3 === 0) { g('#FFE9A0', x - 1, y, 3, 1); g('#FFE9A0', x, y - 1, 1, 3) } } },
}
const FLOOR = {
  wood: g => { g('#C98F55', 0, FL, RW, 19); g('#BE854B', 0, FL, RW, 3); const L = [FL, FL + 3, FL + 6, FL + 10, FL + 15, RH]; L.slice(1, -1).forEach(y => g('#A97440', 0, y, RW, 1)); L.slice(0, -1).forEach((y, i) => { for (let x = [20, 44, 8, 33, 14][i]; x < RW; x += 46) g('#A97440', x, y, 1, L[i + 1] - y) }) },
  tile: g => { for (let y = FL, j = 0; y < RH; y += 5, j++) for (let x = 0, i = 0; x < RW; x += 8, i++) g((i + j) % 2 ? '#F3EBDD' : '#A9C6C9', x, y, 8, 5) },
  jang: g => { g('#EBCB7A', 0, FL, RW, 19); for (let x = 17; x < RW; x += 26) g('#D9B45E', x, FL, 1, 19); g('#D9B45E', 0, 51, RW, 1) },
  grass: g => { g('#8CC06A', 0, FL, RW, 19); for (let i = 0; i < 26; i++) g('#5FA05A', i * 37 % RW, FL + 2 + i * 11 % 16, 1, 2); for (const x of [15, 50, 91]) g('#fff', x, 54 - x % 7, 2, 1) },
  marble: g => { g('#ECEAF2', 0, FL, RW, 19); for (let x = 0; x < RW; x += 26) g('#C9C5D8', x, FL, 1, 19); g('#C9C5D8', 0, 50, RW, 1); for (const [x, y] of [[8, 44], [37, 53], [61, 45], [90, 54]]) { g('#D9D5E6', x, y, 5, 1); g('#D9D5E6', x + 4, y + 1, 4, 1) } },
}
let WX = null, PH = 0 // 지금 진짜 날씨(모르면 null)와 비·눈이 움직이는 순서
const GRAY = ['cloud', 'fog', 'rain', 'storm', 'snow'], gray = k => GRAY.includes(k)
const sky = (g, x, y, w, h, now) => { if (WX) return real(g, x, y, w, h, now); const H = new Date(now).getHours(), n = isNight(now), dusk = !n && (H >= 17 || H < 7), s = seasonOf(now); g(n ? '#2c2f55' : dusk ? '#F2B48C' : '#BFE0EE', x, y, w, h); if (n) { g('#FFE9A0', x + w - 5, y + 2, 2, 2); g('#fff', x + 2, y + 3, 1, 1); g('#fff', x + (w >> 1), y + 5, 1, 1) } else g('#fff', x + 2, y + 3, 5, 1); g({ spring: '#F9C3CF', summer: '#5FA05A', fall: '#EE8434', winter: '#E6EEF7' }[s], x, y + h - 3, w, 3); if (s === 'winter' && !n) for (let i = 0; i < 5; i++) g('#fff', x + i * 7 % w, y + 1 + i * 3 % (h - 4), 1, 1) }
/** 고른 도시의 진짜 날씨가 보이는 창밖 */
function real(g, x, y, w, h, now) {
  const H = new Date(now).getHours(), n = isNight(now), dusk = !n && (H >= 17 || H < 7), s = seasonOf(now), G = gray(WX), wet = WX === 'rain' || WX === 'storm'
  g(n ? G ? '#23263f' : '#2c2f55' : dusk ? G ? '#B49AA0' : '#F2B48C' : WX === 'storm' ? '#74859A' : wet ? '#8FA6B6' : G ? '#B7C9D3' : '#BFE0EE', x, y, w, h)
  if (!G) { if (n) { g('#FFE9A0', x + w - 5, y + 2, 2, 2); g('#fff', x + 2, y + 3, 1, 1); g('#fff', x + (w >> 1), y + 5, 1, 1) } else { g('#FFF3B0', x + w - 6, y + 2, 3, 3); g('#fff', x + 2, y + 3, 5, 1) } }
  else { const c = n ? '#3a3f63' : wet ? '#A9BAC6' : '#E4ECF0'; g(c, x + 1, y + 1, Math.min(8, w - 2), 2); g(c, x + 3, y, 4, 1); if (w > 12) { g(c, x + w - 8, y + 2, 7, 2); g(c, x + w - 6, y + 1, 3, 1) } }
  g(WX === 'snow' ? '#F4F9FB' : { spring: '#F9C3CF', summer: '#5FA05A', fall: '#EE8434', winter: '#A9B59A' }[s], x, y + h - 3, w, 3)
  if (WX === 'fog') for (let i = 0; i < 3; i++) g('#ffffff66', x, y + 4 + i * 4, w, 2)
  const q = h - 6, m = Math.max(4, w / 3 | 0); if (wet) for (let i = 0; i < m; i++) g('#DCEBF5', x + i * 7 % w, y + 3 + (i * 5 + PH * 3) % q, 1, 2); if (WX === 'snow') for (let i = 0; i < m; i++) g('#fff', x + (i * 7 + (PH + i) % 2) % w, y + 3 + (i * 5 + PH) % q, 1, 1)
}
const WIN = {
  none: () => {}, square: (g, t) => { g(P.o, 40, 7, 24, 19); g('#FFF8E8', 41, 8, 22, 17); sky(g, 42, 9, 20, 15, t); g('#FFF8E8', 51, 9, 2, 15); g('#FFF8E8', 42, 16, 20, 1) },
  round: (g, t) => { for (const [d, c] of [[0, P.o], [1, '#A9774A']]) for (let y = -10 + d; y <= 10 - d; y++) { const w = Math.round(Math.sqrt((10 - d) ** 2 - y * y)); g(c, 52 - w, 16 + y, w * 2, 1) } g.clip(52, 16, 8); sky(g, 44, 8, 17, 17, t); g.open(); g('#A9774A', 51, 8, 1, 17) },
  hanok: (g, t) => { g(P.o, 36, 6, 32, 22); g('#8A5A34', 37, 7, 30, 20); sky(g, 45, 8, 14, 18, t); for (const x of [38, 59]) { g('#FFF8E8', x, 8, 7, 18); for (const q of [2, 5]) g('#A9774A', x + q - 1, 8, 1, 18); for (const y of [12, 17, 22]) g('#A9774A', x, y, 7, 1) } },
  big: (g, t) => { g(P.o, 28, 4, 48, 30); g('#FFF8E8', 29, 5, 46, 28); sky(g, 30, 6, 44, 26, t); g('#FFF8E8', 44, 6, 1, 26); g('#FFF8E8', 59, 6, 1, 26); g('#F08AA5', 26, 4, 5, 32); g('#E8729A', 28, 6, 1, 30); g('#F08AA5', 73, 4, 5, 32); g('#E8729A', 75, 6, 1, 30); g('#8A5A34', 24, 3, 56, 1) },
}
const FURN = {
  none: () => {}, plant: g => { for (const [x, y, w, h] of [[12, 24, 5, 12], [7, 28, 6, 5], [17, 27, 6, 5], [9, 20, 4, 7], [16, 19, 4, 8]]) { g(P.o, x - 1, y, w + 2, h); g('#5FA05A', x, y + 1, w, h - 2); g('#8CC06A', x + 1, y + 1, 1, h - 3) } g(P.o, 8, 36, 13, 11); g('#EE8434', 9, 37, 11, 9); g('#FFC27A', 9, 37, 11, 2) },
  shelf: g => { g(P.o, 4, 13, 24, 35); g('#A9774A', 5, 14, 22, 33); for (const y of [15, 26, 37]) { g('#5a3a26', 6, y, 20, 9); let x = 7; for (const [c, w, h] of [['#D9483F', 3, 7], ['#3E7CB1', 2, 8], ['#F6C945', 3, 6], ['#5FA05A', 2, 7], ['#F39AB0', 3, 8]].slice(y % 3 ? 1 : 0)) { g(c, x, y + 9 - h, w, h); x += w + (y === 26 ? 1 : 0) } } g('#FFF8E8', 21, 40, 4, 6) },
  bed: g => { g(P.o, 2, 24, 4, 25); g('#A9774A', 3, 25, 2, 23); g(P.o, 5, 32, 30, 14); g('#8CC4E8', 6, 35, 28, 10); g('#BFE0F4', 6, 35, 28, 2); g('#FFF8E8', 6, 31, 9, 6); g(P.o, 6, 30, 9, 1); g('#D6ECF8', 19, 39, 2, 2); g('#D6ECF8', 27, 41, 2, 2); g(P.o, 32, 32, 4, 17); g('#A9774A', 33, 33, 2, 15) },
  chest: g => { g(P.o, 3, 14, 28, 34); g('#2f2434', 4, 15, 26, 32); g('#6b4a5a', 4, 30, 26, 1); g('#6b4a5a', 16, 15, 2, 32); for (const [x, y] of [[8, 20], [22, 21], [9, 36], [23, 37]]) { g('#BFE5D0', x, y, 4, 1); g('#F9C3CF', x + 1, y - 1, 2, 3); g('#8CC4E8', x + 3, y + 2, 2, 1) } g('#F6C945', 14, 24, 2, 3); g('#F6C945', 18, 24, 2, 3) },
  stool: g => { g(P.o, 76, 34, 24, 4); g('#C98F55', 77, 35, 22, 2); g(P.o, 78, 38, 3, 10); g(P.o, 95, 38, 3, 10); g('#FFF8E8', 85, 29, 6, 5); g('#EE8434', 86, 30, 4, 1); g('#FFF8E8', 91, 30, 2, 2) },
  desk: g => { g(P.o, 72, 31, 30, 4); g('#C98F55', 73, 32, 28, 2); g(P.o, 74, 35, 3, 14); g(P.o, 97, 35, 3, 14); g(P.o, 80, 19, 15, 12); g('#8CC4E8', 81, 20, 13, 9); g('#fff', 83, 22, 6, 1); g('#fff', 83, 24, 8, 1); g('#F6C945', 83, 26, 4, 1); g('#D9483F', 97, 27, 3, 4) },
  tv: g => { g(P.o, 73, 15, 29, 19); g('#3b3350', 74, 16, 27, 17); g('#7CC3E6', 76, 18, 23, 13); g('#5FA05A', 76, 27, 23, 4); g('#F6C945', 91, 20, 4, 4); g(P.o, 74, 36, 27, 11); g('#A9774A', 75, 37, 25, 9); g(P.o, 87, 37, 1, 9); g(P.o, 85, 34, 5, 2) },
  fire: g => { g(P.o, 71, 18, 31, 31); g('#B9674E', 72, 19, 29, 29); g('#CB7C61', 74, 22, 6, 2); g('#CB7C61', 91, 25, 7, 2); g('#FFF8E8', 70, 17, 33, 4); g('#2b1c2c', 78, 30, 17, 18); g('#7A4A24', 80, 44, 13, 3); g('#D9483F', 82, 37, 9, 7); g('#EE8434', 83, 35, 6, 8); g('#F6C945', 85, 38, 3, 5) },
}
const HANG = {
  none: () => {}, frame: g => { g(P.o, 10, 4, 14, 9); g('#F6C945', 11, 5, 12, 7); g('#BFE0EE', 13, 6, 8, 5); g('#EE8434', 15, 8, 4, 3) }, clock: (g, t) => { const d = new Date(t), h = (d.getHours() % 12 + d.getMinutes() / 60) / 12 * 6.283, m = d.getMinutes() / 60 * 6.283; for (let y = -6; y <= 6; y++) { const w = Math.round(Math.sqrt(39 - y * y)); g(P.o, 86 - w, 8 + y, w * 2 + 1, 1); if (w > 1 && Math.abs(y) < 6) g('#FFF8E8', 87 - w, 8 + y, w * 2 - 1, 1) } for (const [a, r, c] of [[m, 4, '#3a2230'], [h, 3, '#D9483F']]) for (let i = 0; i <= r; i++) g(c, Math.round(86 + Math.sin(a) * i), Math.round(8 - Math.cos(a) * i), 1, 1) },
  flags: g => { for (let i = 0; i < 13; i++) { const x = i * 8 + 1, y = 1 + Math.round(Math.sin(i / 12 * 3.14) * 3); g(P.o, x, y, 8, 1); const c = ['#D9483F', '#F6C945', '#5FA05A', '#3E7CB1'][i % 4]; g(c, x + 1, y + 1, 5, 2); g(c, x + 2, y + 3, 3, 1); g(c, x + 3, y + 4, 1, 1) } },
  lights: g => { for (let i = 0; i < 18; i++) { const x = i * 6, y = 2 + (i % 4 === 2 ? 2 : i % 2); g('#5a3a26', x, y, 6, 1); g(['#FFE27A', '#F9A3B8', '#A9D8F0'][i % 3], x + 2, y + 1, 2, 2) } },
}
const oval = (g, c, cx, cy, rx, ry) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(1 - y * y / (ry * ry + 1))); g(c, cx - w, cy + y, w * 2, 1) } }
const RUG = { none: () => {}, round: g => { oval(g, '#B8506A', 52, 53, 24, 5); oval(g, '#F39AB0', 52, 53, 22, 4); oval(g, '#FFD9E6', 52, 53, 14, 2) }, paw: g => { oval(g, '#7a5a9a', 52, 53, 24, 5); oval(g, '#C3AEEA', 52, 53, 22, 4); oval(g, '#7a5a9a', 37, 54, 3, 1); g('#7a5a9a', 33, 52, 2, 1); g('#7a5a9a', 36, 51, 2, 1); g('#7a5a9a', 40, 52, 2, 1); oval(g, '#7a5a9a', 67, 54, 3, 1); g('#7a5a9a', 63, 52, 2, 1); g('#7a5a9a', 66, 51, 2, 1); g('#7a5a9a', 70, 52, 2, 1) }, minhwa: g => { g(P.o, 27, 48, 50, 11); const c = ['#D9483F', '#F6C945', '#5FA05A', '#3E7CB1', '#F39AB0', '#FFF8E8']; for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) g(c[(i * 5 + j * 2) % 6], 28 + i * 6, 49 + j * 3, 6, 3) } }
const BEAM = { square: [42, 20], round: [44, 16], hanok: [45, 14], big: [30, 44] }
// 창으로 들어온 빛이 바닥에 비스듬히 떨어진다
export const beamAt = (win, now, wx) => isNight(now) || gray(wx) ? null : BEAM[win]
function beam(x, win, now) { const b = BEAM[win]; if (!b || gray(WX)) return; const H = new Date(now).getHours(), n = isNight(now); x.fillStyle = n ? '#9FB4FF2e' : H >= 17 || H < 7 ? '#FFB36B4d' : '#FFF6C466'; for (let y = 0; y < 14; y++) { const l = b[0] - 4 - y, m = l + (b[1] >> 1) + 1; x.fillRect(l, FL + 3 + y, (b[1] >> 1) - 1, 1); x.fillRect(m, FL + 3 + y, (b[1] >> 1) - 1, 1) } }
Object.assign(WALL, WALL3); Object.assign(FLOOR, FLOOR3); Object.assign(FURN, FURN3); Object.assign(HANG, HANG3); for (const k in WIN3) WIN[k] = (g, t) => WIN3[k](g, t, sky); for (const k in RUG3) RUG[k] = g => RUG3[k](g, oval); BEAM.arch = [44, 16]; BEAM.port = [45, 14]
export const SET = { WALL, FURN, HANG, GLOW: /^(lights|stars|fire|tv|tank|game)$/ }, skyAt = (g, x, y, w, h, now, wx, ph = 0) => { WX = wx; PH = ph; sky(g, x, y, w, h, now) }, isGray = k => gray(k)
const memo = new Map()
/** 천장과 구석의 그늘, 굽도리, 가구 밑 그림자 */
function shade(g, r) { const s = '#3a223016'; g(s, 0, 0, RW, 1); for (let x = 0; x < RW; x += 2) { g(s, x, 1, 1, 1); g(s, x + 1, 2, 1, 1) } for (let y = 1; y < FL - 3; y++) { const w = 3 + y % 2; g(s, 0, y, w, 1); g(s, RW - w, y, w, 1); g(s, 0, y, 1, 1); g(s, RW - 1, y, 1, 1) } g('#A97440', 0, FL - 3, RW, 1); g('#7A4A24', 0, FL - 2, RW, 2); g('#3a22302e', 0, FL, RW, 1); for (let x = 0; x < RW; x += 2) g('#3a22301c', x, FL + 1, 1, 1) }
const under = (g, x, w) => { g('#3a223026', x, 47, w, 2); for (let i = 1; i < w; i += 2) g('#3a223020', x + i, 49, 1, 1) }
/** 밤: 가운데는 스탠드 불빛으로 덜 어둡다. mode 2는 어두운 색을 고른 낮 */
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], DIM = ['#23194a1a', '#20194a2a', '#1d184a3a', '#1a174a4a', '#18174a58', '#17174a64']
function dusk(g) { for (let y = 0; y < RH; y++) for (let x = 0; x < RW; x++) { const v = Math.max(0, Math.min(4.99, (Math.hypot(x - 52, (y - 46) * 1.35) - 14) / 9)); g(DIM[Math.floor(v + (B4[y % 4 * 4 + x % 4] + .5) / 16)], x, y, 1, 1) } }
const GLOW = /^(lights|stars|fire|tv|tank|game)$/
/** 밤의 가구: 불이 켜진 것은 그대로, 나머지는 어둡게 */
function piece(x, f, id, now, dark) { if (!dark || GLOW.test(id)) return f((col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h) }, now, seasonOf(now)); const c = document.createElement('canvas'); c.width = RW; c.height = RH; const q = c.getContext('2d'); f((col, a, b, w, h) => { q.fillStyle = col; q.fillRect(a, b, w, h) }, now, seasonOf(now)); q.globalCompositeOperation = 'source-atop'; q.fillStyle = '#17174a58'; q.fillRect(0, 0, RW, RH); x.drawImage(c, 0, 0) }
export function roomPic(r, now = Date.now(), mode = 0, wx = null, ph = 0) {
  WX = wx; PH = ph; const k = mode + [wx, ph].join() + JSON.stringify(r) + (now / 6e4 | 0); if (memo.has(k)) return memo.get(k); const c = document.createElement('canvas'); c.width = RW; c.height = RH; const x = c.getContext('2d'), g = (col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h) }
  g.clip = (cx, cy, r) => { x.save(); x.beginPath(); for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); x.rect(cx - w, cy + y, w * 2, 1) } x.clip() }; g.open = () => x.restore()
  WALL[r.wall](g); FLOOR[r.floor](g); shade(g, r); RUG[r.rug](g); if (mode === 1) { dusk(g); if (r.right === 'fire') oval(g, '#FFB36B38', 86, 53, 13, 4) } WIN[r.win](g, now); piece(x, HANG[r.hang], r.hang, now, mode === 1); beam(x, r.win, now); if (r.left !== 'none') under(g, 4, 28); if (r.right !== 'none') under(g, 73, 28); piece(x, FURN[r.left], r.left, now, mode === 1); piece(x, FURN[r.right], r.right, now, mode === 1)
  if (mode === 2) g('#2a25402e', 0, 0, RW, RH)
  if (memo.size > 60) memo.clear(); const u = c.toDataURL(); memo.set(k, u); return u
}
