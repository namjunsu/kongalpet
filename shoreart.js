// 바닷가 일에 나오는 그림. 색은 우리 기본 색(art.js의 P)과 나들이 색(placeart.js의 PAL)을 함께 쓴다
import { grid, PAL } from './placeart.js'
const bottle = () => grid(20, 13, ({ dot, R, O, line }) => {
  O(8, 7.5, 6.4, 4.2, 'c'); R(13, 6, 3, 3, 'c'); R(16, 5, 2, 5, 't'); R(16, 5, 2, 1, 'l'); O(8, 7.5, 3.6, 2.4, 'w'); R(5, 7, 5, 1, 'l'); R(6, 9, 3, 1, 'l'); R(4, 4, 5, 1, 'w'); dot(3, 5, 'w'); dot(13, 10, 'B'); R(5, 11, 6, 1, 'B'); dot(11, 7, 'r'); line()
})
const crabby = f => grid(24, 17, ({ dot, R, O, line }) => {
  O(12, 11, 6.6, 3.8, 'r'); R(8, 13, 8, 1, 'R'); R(8, 9, 3, 1, 'p'); R(9, 5, 1, 3, 'r'); R(14, 5, 1, 3, 'r'); R(9, 4, 1, 2, 'k'); R(14, 4, 1, 2, 'k'); dot(11, 11, 'k'); dot(12, 11, 'k'); dot(13, 11, 'k')
  for (const x of [6, 9, 14, 17]) R(x + (f && x % 2 ? 1 : 0), 15, 1, 1, 'R')
  const claw = (x, y, d) => { O(x, y, 2.7, 2.7, 'r'); R(x - (d < 0 ? 0 : 1), y - 3, 2, 3, '.'); dot(x - 2 * d, y - 2, 'r'); dot(x + 2 * d, y - 2, 'r'); dot(x + 2 * d, y, 'p') }; claw(3, f ? 5 : 7, -1); claw(20, f ? 7 : 5, 1); R(4, 9, 2, 1, 'r'); R(18, 9, 2, 1, 'r'); line()
})
const baby = f => grid(16, 10, ({ dot, R, O, line }) => {
  O(6.5, 5.5, 4.6, 2.8, 'G'); O(6, 4.8, 3, 1.8, 'g'); dot(6, 4, 'a'); dot(4, 6, 'd'); dot(8, 6, 'd'); O(12, 5, 1.9, 1.8, 'a'); dot(12, 5, 'k'); R(f ? 3 : 2, 8, 2, 1, 'a'); R(f ? 8 : 9, 8, 2, 1, 'a'); line()
})
const turtle = (f, tie) => grid(32, 18, ({ dot, R, O, line }) => {
  O(13.5, 9, 9.3, 5.6, 'G', 0, 12); O(12.4, 8, 6.4, 3.8, 'g', 0, 12); R(4, 11, 19, 2, 'l'); for (const [x, y] of [[9, 7], [14, 6], [12, 10], [18, 9], [6, 10]]) { R(x, y, 2, 1, 'd'); dot(x, y + 1, 'd') } R(10, 4, 4, 1, 'a')
  O(26, 9, 3.4, 3, 'a'); R(22, 10, 3, 2, 'a'); R(27, 8, 1, 2, 'k'); dot(28, 11, 'G'); R(f ? 7 : 5, 13, 4, 2, 'a'); R(f ? 17 : 19, 13, 4, 2, 'a'); dot(3, 12, 'a'); dot(2, 12, 'a')
  if (tie) { R(23, 4, 3, 3, 'r'); R(27, 4, 3, 3, 'r'); R(26, 5, 1, 2, 'R'); dot(23, 6, 'p'); dot(29, 4, 'p') } line()
})
/** 모모: 등대를 등에 진 소라게. 튜브를 타고 온다 */
const momo = f => grid(26, 27, ({ dot, R, O, V, line }) => {
  V(12, 5, 17, 5, 9, 'w'); for (const y of [8, 9, 13, 14]) { const n = Math.round(5 + 4 * (y - 5) / 12); R(Math.round(12 - n / 2), y, n, 1, 'r') } R(9, 3, 6, 2, f ? 'Y' : 'y'); R(9, 1, 6, 2, 'r'); R(11, 0, 2, 1, 'r'); if (f) { dot(7, 3, 'Y'); dot(16, 3, 'Y') }
  O(18.5, 15, 3.4, 3, 'n'); R(18, 14, 1, 2, 'k'); R(21, 14, 1, 2, 'k'); dot(20, 17, 'R'); O(23, f ? 13 : 15, 1.6, 1.6, 'n'); O(12.5, 21, 11.4, 3.8, 'w'); for (const x of [2, 10, 18]) R(x, 18, 4, 7, 'p'); for (let x = 0; x < 26; x++) for (let y = 17; y < 27; y++) { const v = ((x - 12.5) / 11.4) ** 2 + ((y - 21) / 3.8) ** 2; if (v > 1) dot(x, y, '.') } R(5, 23, 15, 1, 'q'); R(8, 19, 9, 1, 'S'); line()
})
const bucket = () => grid(30, 20, ({ dot, R, V, line }) => {
  R(3, 11, 16, 8, 'f'); R(3, 11, 3, 8, 'h'); R(15, 11, 4, 8, 'e'); R(7, 6, 8, 6, 'f'); R(7, 6, 2, 6, 'h'); R(13, 6, 2, 6, 'e'); for (const x of [3, 7, 11, 15]) R(x, 9, 2, 2, 'f'); for (const x of [7, 10, 13]) R(x, 4, 2, 2, 'f'); R(9, 14, 3, 5, 'e'); R(10, 0, 1, 4, 'T'); R(11, 0, 4, 2, 'r'); V(25, 12, 18, 7, 5, 'b'); R(22, 11, 7, 1, 'B'); dot(23, 14, 'B'); dot(22, 9, 'S'); R(23, 8, 5, 1, 'S'); dot(28, 9, 'S'); line()
})
const steps = () => grid(46, 5, ({ dot, R }) => {
  for (const [x, y] of [[1, 0], [12, 3], [23, 0], [34, 3]]) { R(x, y, 5, 1, 't'); R(x + 1, y + 1, 3, 1, 't'); dot(x + 6, y, 't') } for (const [x, y] of [[8, 1], [15, 1], [19, 4], [29, 1], [30, 4], [41, 1]]) { R(x, y, 2, 1, 'T'); dot(x + 3, y, 'T') }
})
const flat = () => grid(14, 8, ({ R, O, line }) => { O(6.5, 4, 5.4, 2.4, 's'); R(4, 2, 5, 1, 'S'); R(3, 3, 2, 1, 'S'); line() })
const hull = f => grid(84, 34, ({ dot, R, O, line, at }) => {
  O(40.5, 20.5, 34.2, 13.7, 'b'); O(58.5, 22.5, 21.6, 9.8, 'b'); for (let y = 0; y < 34; y++) for (let x = 0; x < 84; x++) if (at(x, y) === 'b' && y > 22 + (x < 40 ? (40 - x) * .3 : 0)) dot(x, y, (y % 3 === 0) && x > 34 && x < 74 ? 'B' : 'c')
  O(34, 11, 18, 3, 'B', 0, 11); R(68, 18, 2, 2, 'k'); dot(69, 18, 'w'); R(64, 23, 13, 1, 'k'); dot(63, 22, 'k'); for (let i = 0; i < 9; i++) R(45 - i, 22 + i, 9 - (i >> 1), 1, i > 6 ? 'B' : 'b'); line()
})
const fluke = f => grid(38, 26, ({ R, O, V, line, dot }) => { V(19, 10, 25, 5, 11, 'b'); O(9, 7 - f, 9, 4.4, 'b'); O(29, 7 - f, 9, 4.4, 'b'); R(18, 2, 3, 4, '.'); O(19, 9, 4, 3, 'b'); O(8, 5 - f, 5, 1.4, 'B'); O(28, 5 - f, 5, 1.4, 'B'); R(17, 12, 2, 12, 'B'); line() })
const spray = f => grid(26, 22, ({ dot, R }) => { R(12, 8, 2, 14, 'c'); for (const d of [-1, 1]) for (let i = 0; i < 10; i++) { const x = 12.5 + d * (i + 1), y = 7 - Math.sin(i / 9 * Math.PI) * 6 + i * .9 + f; dot(x, y, 'w'); dot(x, y + 1, 'c'); if (i % 3 === f) dot(x, y + 4, 'B') } R(11, 6, 4, 2, 'w') })
const ring = () => grid(16, 5, ({ O }) => { O(7.5, 2, 7.4, 2.2, 'w'); O(7.5, 2, 5, 1.2, '.') })
const conchBig = () => grid(18, 14, ({ dot, R, O, line }) => { O(7, 7, 5.6, 4.6, 'N'); O(6, 6, 3, 2.4, 'h'); O(12, 9, 3.6, 3, 'p'); R(12, 9, 3, 2, 'q'); dot(2, 5, 'n'); dot(4, 2, 'n'); dot(8, 1, 'n'); R(1, 6, 2, 2, 'n'); for (const [x, y] of [[5, 9], [7, 4], [9, 6]]) R(x, y, 2, 1, 'n'); line() })
export const ART = { bottle: [bottle], crabby: [() => crabby(0), () => crabby(1)], baby: [() => baby(0), () => baby(1)], turtle: [() => turtle(0), () => turtle(1)], tied: [() => turtle(0, 1), () => turtle(1, 1)], momo: [() => momo(0), () => momo(1)], bucket: [bucket], conch: [conchBig], steps: [steps], flat: [flat], hull: [() => hull(0), () => hull(1)], fluke: [() => fluke(0), () => fluke(1)], spray: [() => spray(0), () => spray(1)], ring: [ring] }
/** 도감에 남는 기념품. 다른 물건과 같은 12칸 */
export const SOUVART = {
  conch: [['............', '..o.oo......', '.onoNNoo....', '..oNhhNNo...', '.onNhNNnNo..', 'onNNNnNppo..', '.oNnNNpqqpo.', '..oNNNpqqpo.', '...ooopppo..', '......ooo...'], PAL],
  seaglass: [['............', '....oooo....', '..oocccaoo..', '.occwcaaaao.', '.ocwcaaaaado', 'occcaaaaaado', 'ocaaaaaaaddo', '.oaaaaaaddo.', '..oodddooo..', '....ooo.....'], { ...PAL, a: '#7FD0C0', c: '#CFF5EA', d: '#4FA596' }],
  turtlestone: [['............', '....oooo....', '..ooSSSSoo..', '.oSSgSSgSSo.', '.oSgggggsSo.', 'oSSgaggggsso', 'oSsgggggdsso', '.osSgssgsso.', '..oooooooo..', '............'], PAL],
  lighthouse: [['....orro....', '...orrrro...', '...oYYyyo...', '...oooooo...', '...owwwSo...', '...orrrRo...', '..owwwwSSo..', '..orrrrRRo..', '.owwwwwwSSo.', '.oooooooooo.'], PAL],
  whaledrop: [['.....oo.....', '....oBBo....', '....oBBo....', '...oBwBbo...', '..oBwBBbbo..', '..oBBbbbbo..', '.oBBbccbbbo.', '.oBbcccccbo.', '..obbbbbbo..', '...oooooo...'], PAL],
}
/** bake(줄들, 색) → 그림 주소 */
export const shoreArt = (bake, base) => { const pal = { ...base, ...PAL }, memo = {}; return (k, f = 0) => { const L = ART[k]; if (!L) return ''; const i = f % L.length; return memo[k + i] ??= bake(L[i](), pal) } }
