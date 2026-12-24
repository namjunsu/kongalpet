// 모험에만 나오는 큰 새, 수집가, 쇠창살. 점을 찍어 그리고 테두리는 자동으로 두른다
import { bake } from './art.js'
export const grid = (w, h, f) => { const g = Array.from({ length: h }, () => Array(w).fill('.')), dot = (x, y, c) => { if (g[y]?.[x] !== undefined) g[y][x] = c }, R = (x, y, a, b, c) => { for (let j = y; j < y + b; j++) for (let i = x; i < x + a; i++) dot(i, j, c) }, O = (cx, cy, rx, ry, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (((i - cx) / rx) ** 2 + ((j - cy) / ry) ** 2 <= 1) dot(i, j, c) }
  const line = () => { const s = g.map(r => [...r]); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (s[j][i] === '.' && [[0, 1], [1, 0], [0, -1], [-1, 0]].some(([a, b]) => (s[j + b]?.[i + a] ?? '.') !== '.')) g[j][i] = 'o' }; f({ dot, R, O, line }); return g.map(r => r.join('')) }
/** 오른쪽으로 나는 큰 새. up 날개가 올라간 모습 */
const bird = up => grid(38, 27, ({ dot, R, O, line }) => {
  R(2, 14, 7, 2, 'T'); R(1, 16, 8, 2, 't'); O(17, 15, 10, 5, 't'); O(18, 17, 8, 3, 'l'); O(28, 11, 5, 4.6, 'w'); R(33, 11, 3, 2, 'y'); R(33, 13, 2, 1, 'n'); R(14, 20, 2, 3, 'y'); R(20, 20, 2, 3, 'y'); R(13, 23, 4, 1, 'n'); R(19, 23, 4, 1, 'n')
  if (up) for (let i = 0; i < 11; i++) R(9 + (i >> 1), 12 - i, 12 - i, 1, i > 6 ? 'T' : 't'); else for (let i = 0; i < 9; i++) R(9 - (i >> 1), 14 + i, 12 - i, 1, i > 5 ? 'T' : 't'); line(); R(29, 10, 2, 2, 'o'); dot(29, 10, 'w'); R(28, 8, 4, 1, 'T') })
/** 수상한 수집가. 큰 모자, 콧수염, 긴 외투 */
const man = f => grid(24, 32, ({ dot, R, O, line }) => {
  R(7, 1, 10, 6, 'k'); R(7, 5, 10, 1, 'r'); R(4, 7, 16, 2, 'k'); R(7, 9, 10, 8, 'N'); R(5, 17, 14, 11, 'k'); R(3, 18, 3, 7, 'k'); R(18, 18, 3, 7, 'k'); R(3, 25, 3, 2, 'N'); R(18, 25, 3, 2, 'N'); R(11, 17, 2, 11, 'Y'); R(7, 28, 4, 2, 'T'); R(13, 28, 4, 2, 'T'); line()
  if (f === 'sleep') { R(8, 11, 3, 1, 'o'); R(13, 11, 3, 1, 'o') } else { R(8, 10, 3, 3, 'w'); R(13, 10, 3, 3, 'w'); R(9, 11, 1, 2, 'o'); R(14, 11, 1, 2, 'o') } R(11, 12, 2, 2, 'n'); R(8, 14, 8, 1, 'o'); dot(7, 13, 'o'); dot(16, 13, 'o') })
const cage = () => grid(30, 27, ({ R }) => { R(12, 0, 6, 1, 'o'); R(12, 1, 1, 2, 'o'); R(17, 1, 1, 2, 'o'); R(0, 3, 30, 1, 'o'); R(0, 4, 30, 2, 's'); R(0, 6, 30, 1, 'o'); for (let i = 1; i < 30; i += 5) { R(i - 1, 7, 1, 17, 'o'); R(i, 7, 1, 17, 'S'); R(i + 1, 7, 1, 17, 'o') } R(0, 23, 30, 1, 'o'); R(0, 24, 30, 2, 's'); R(0, 26, 30, 1, 'o'); R(12, 13, 6, 6, 'o'); R(13, 14, 4, 4, 'y'); R(14, 15, 2, 2, 'o') })
const DRAW = { bird: f => bird(f !== 'down'), man, cage }, memo = {}
export const CAST = { bird: '큰 새', man: '수집가', cage: '쇠창살' }
export const cast = (k, f = '') => memo[k + f] ??= bake(DRAW[k](f)); export const castRows = (k, f = '') => DRAW[k](f)
