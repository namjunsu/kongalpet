// 손님 그림. 나들이에서 본 그림(packart.js)에 고른 것의 흔적을 얹는다
import { grid, PAL } from './placeart.js'; import { PART } from './packart.js'; import { dok } from './wishart.js'
const G = grid
/** 여러 장을 한 장에 겹친다. [그림, x, y] */
const join = (w, h, L) => { const g = Array.from({ length: h }, () => Array(w).fill('.')); for (const [r, x, y] of L) r.forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.' && g[y + j]?.[x + i] !== undefined) g[y + j][x + i] = c })); return g.map(r => r.join('')) }
/** 빗방울을 지운다 */
const dry = r => r.map(l => l.replace(/[bB]/g, '.'))
const cut = (r, y) => r.slice(0, y)
const parasol = f => G(19, 14, ({ dot, R, O, line }) => { O(9, 7, 7.6, 5.4, 'b', 0, 7); O(9, 7, 2.4, 5.4, 'B', 0, 7); R(9, 8, 1, 6, 't'); if (f) for (const [x, y] of [[5, 5], [13, 5], [9, 3]]) { R(x - 1, y, 3, 1, 'p'); R(x, y - 1, 1, 3, 'p'); dot(x, y, 'y') } line() })
const kid = () => G(11, 11, ({ dot, R, O, line }) => { O(5, 5, 3.6, 3.6, 'w'); O(3.4, 6, 1.6, 1.6, 'S'); dot(6, 4, 'o'); R(8, 5, 2, 1, 'n'); R(4, 9, 1, 1, 'n'); R(6, 9, 1, 1, 'n'); line() })
const nut = () => G(9, 10, ({ R, O, line }) => { O(4, 6, 2.4, 2.8, 'N'); R(3, 4, 1, 3, 'f'); line() })
const pot = () => G(12, 15, ({ dot, R, O, line }) => { R(3, 9, 6, 4, 'n'); R(2, 8, 8, 2, 'n'); R(2, 9, 8, 1, 'R'); R(5, 4, 1, 4, 'g'); O(3.4, 3.4, 1.9, 1.3, 'a'); O(8, 2.6, 1.9, 1.3, 'a'); line() })
const cap = () => G(9, 9, ({ dot, O, line }) => { O(4, 4, 3, 3, 'r'); O(4, 4, 1.4, 1.4, 'w'); line() })
const cape = () => G(16, 11, ({ R, O, line }) => { O(8, 5, 6.4, 4.4, 'a'); for (const x of [4, 8, 12]) R(x, 2, 1, 7, 'g'); line() })
const flower = () => G(7, 12, ({ dot, R, O, line }) => { R(3, 5, 1, 6, 'g'); O(3, 3, 2, 2, 'r'); dot(3, 3, 'y'); line() })
const glass = () => ['.rrrr.rrrr.', 'rBBorrBBor', '.rrr..rrr.'].map(r => r.padEnd(11, '.'))
const chef = () => G(11, 9, ({ R, O, line }) => { O(5, 3.4, 3.8, 2.4, 'w'); R(3, 5, 5, 2, 'w'); R(3, 6, 5, 1, 'S'); line() })
const ants = sign => G(sign ? 34 : 46, sign ? 15 : 9, ({ dot, R, line }) => { const Y = sign ? 13 : 7; if (sign) { R(15, 5, 1, 7, 't'); R(9, 1, 13, 5, 'l'); R(11, 3, 9, 1, 'T'); line() } const ant = (x, y) => { R(x, y - 1, 2, 2, 'o'); dot(x + 2, y, 'R'); R(x + 3, y - 1, 2, 2, 'o'); dot(x + 5, y - 2, 'o'); dot(x, y + 1, 'o'); dot(x + 4, y + 1, 'o') }; for (let i = 0; i < (sign ? 5 : 6); i++) ant(1 + i * (sign ? 7 : 7.6) | 0, sign ? Y : Y - 1 + 0); if (!sign) for (let i = 0; i < 5; i++) ant(4 + i * 7.6 | 0, 3) })
export const CPART = {
  hogumb: () => join(25, 27, [[parasol(1), 5, 0], [dry(PART.hog()), 0, 9]]), hogleaf: () => PART.hog2(), gullumb: () => join(22, 29, [[parasol(0), 3, 0], [dry(PART.gull()), 0, 8]]), gullkid: () => join(42, 21, [[dry(PART.gull()), 22, 0], [kid(), 11, 10], [kid(), 0, 10]]),
  squirnut: () => join(26, 22, [[PART.squir(), 2, 0], [nut(), 1, 11]]), squirpot: () => join(29, 22, [[PART.squir(), 5, 0], [pot(), 0, 7]]), crowbow: () => PART.crow2(), crowcap: () => join(26, 20, [[PART.crow(), 0, 0], [cap(), 17, 5]]),
  chickfly: () => cut(PART.fly(), 14), chickcape: () => join(20, 16, [[cape(), 2, 5], [cut(PART.chick(), 10), 0, 0], [PART.chick().slice(13), 0, 13]]), moleflower: () => join(28, 19, [[PART.mole(), 0, 0], [flower(), 20, 5]]), moleglass: () => join(24, 19, [[PART.mole(), 0, 0], [glass(), 7, 5]]),
  sealwalk: () => cut(PART.seal(), 17), sealpillow: () => cut(PART.seal4(), 17), antsign: () => ants(1), antrow: () => ants(0), crabplate: () => PART.plate(), crabhat: () => join(20, 19, [[PART.crab(), 0, 6], [chef(), 5, 0]]), dokumb: () => join(27, 38, [[parasol(0), 7, 0], [Array(16).fill('oto'), 15, 13], [dok(), 0, 12]]), dokdown: () => join(30, 26, [[[...parasol(0)].reverse(), 11, 9], [dok(), 0, 0]]), snail: () => PART.snail(), raccoon: () => PART.raccoon(),
}
export const callArt = (bake, base) => { const pal = { ...base, ...PAL }, memo = {}; return k => CPART[k] ? memo[k] ??= bake(CPART[k](), pal) : '' }
/** 그림이 보는 쪽. 1 오른쪽, -1 왼쪽, 0 앞 */
export const LOOKS = { hogumb: 1, hogleaf: 1, gullumb: 1, gullkid: 1, squirnut: -1, squirpot: -1, crowbow: 1, crowcap: 1, chickfly: 0, chickcape: 0, moleflower: 0, moleglass: 0, sealwalk: 0, sealpillow: 0, antsign: 0, antrow: 1, crabplate: 0, crabhat: 0, snail: 1, raccoon: 0, dokumb: 0, dokdown: 1, crabby: 0, momo: 0 }
/** 통통 걷지 않고 미끄러지는 것, 떠 있는 것 */
export const SLIDE = ['sealwalk', 'sealpillow', 'antsign', 'antrow', 'snail', 'moleflower', 'moleglass'], FLOAT = ['chickfly']
