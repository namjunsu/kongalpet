// 한 뼘 마을의 그림. 칸 하나는 20×16점이고 위에서 비스듬히 내려다본 작은 섬이다. 그림은 모두 여기서 그린다(파일 없음)
import { hash, K, layer, rows } from './yardart.js'
import { BH, BW, N, near4 } from './vill.js'
export const TW = 20, TH = 16, RIM = 7, UP = 4, TOP = 6, LAWN = 21, CLIFF = 9
/** 섬 그림의 크기와, 그 안에서 판이 시작하는 자리 */
export const IW = BW * TW + RIM * 2, GH = TOP + BH * TH + LAWN, IH = UP + GH + CLIFF, BX0 = RIM, BY0 = UP + TOP
const Q = { o: K, w: '#fff3d6', W: '#e2c79c', r: '#e8604e', R: '#a8322c', h: '#ff9a84', a: '#6b4030', A: '#b9824a', B: '#8cc4e8', C: '#b8602e', l: '#8fd46a', g: '#5fa84e', G: '#3f7d4c', t: '#7a4a24', s: '#d8dbe4', S: '#a9adbd', k: '#7b7f92', y: '#ffe9a8', Y: '#f6c945', n: '#e9a04a', c: '#fff8e8', b: '#6f9fe0', D: '#3f62a8', e: '#fff' }
const ROOF = [{}, { r: '#6f9fe0', R: '#3f62a8', h: '#a8c8f4' }, { r: '#f0a24a', R: '#b8682e', h: '#ffd08a' }, { r: '#8a6bc8', R: '#5a3f98', h: '#b89cf0' }]
const HOUSE = ['....................', '..........oo........', '.........ohho.ooo...', '........ohrrhooCo...', '.......ohrrrrhoCo...', '......ohrrrrrrhoo...', '.....ohrrrrrrrrho...', '....ohrrrrrrrrrrho..', '...oRRRRRRRRRRRRRRo.', '...oooooooooooooooo.', '....owwwwwwwwwwwwo..', '....owBBwwwwwwBBwo..', '....owBBwwaawwBBwo..', '....oWWWWWaaWWWWWo..', '....oooooooooooooo..']
const T1 = ['...ooooo...', '..olllllo..', '.olllllggo.', 'olllgggggGo', 'ollggggggGo', 'olgggggGGGo', '.ogggGGGGo.', '..ooGGGoo..', '....oto....', '....oto....', '....ooo....']
const T2 = ['....o....', '...olo...', '..ollgo..', '..olggo..', '.ollgggo.', '.olgggGo.', 'ollggggGo', 'olgggGGGo', '.oooGooo.', '...oto...', '...oto...', '...ooo...']
const SHOP = ['..oooooooooooooooo..', '.orrrcccrrrcccrrrco.', '.orrrcccrrrcccrrrco.', '.oRRRWWWRRRWWWRRRWo.', '.oooooooooooooooooo.', '...owwwwwwwwwwwwo...', '...owwwwwwwwwwBwo...', '...ownnwnnwnnwBwo...', '...oAAAAAAAAAAAAo...', '...oaaaaaaaaaaaao...', '...oaaaaaaaaaaaao...', '...oooooooooooooo...']
const MILL = ['.......oooooo.......', '......orrrrrro......', '......oRRRRRRo......', '.......owwwwo.......', '.......owwwWo.......', '.......owBwWo.......', '......owwwwwWo......', '......owwwwwWo......', '......owwwwwWo......', '.....owwwaawwWo.....', '.....owwwaawwWo.....', '.....oooooooooo.....']
const CLOCK = ['.........oo.........', '.........oo.........', '........obbo........', '........obbo........', '.......obbbbo.......', '.......obbbDo.......', '......obbbbDDo......', '......obbbDDDo......', '.....oDDDDDDDDo.....', '.....oooooooooo.....', '......owwwwwWo......', '......owyyyyWo......', '......owyoyyWo......', '......owyooyWo......', '......owyyyyWo......', '......owwwwwWo......', '......owwBBwWo......', '......owwBBwWo......', '......owwwwwWo......', '......owwaawWo......', '......owwaawWo......', '......oooooooo......']
const BASE = ['.....oooooooooo.....', '.....osssssssSo.....', '......osssssSo......', '......osssssSo......', '.....osssssssSo.....', '.....oooooooooo.....']
const STAR = ['....o....', '...oYo...', '...oYo...', 'oooYyYooo', '.oYyyyYo.', '..oYyYo..', '..oYYYo..', '.oYYoYYo.', '.oo...oo.']
const LIGHT = ['.........oo.........', '........oRRo........', '.......oRRRRo.......', '.......oyyyyo.......', '.......oyyyyo.......', '......oooooooo......', '.......owwwWo.......', '.......orrrRo.......', '.......orrrRo.......', '.......owwwWo.......', '......owwwwwWo......', '......orrrrrRo......', '......orrrrrRo......', '......owwwwwWo......', '.....owwwaawwWo.....', '.....owwwaawwWo.....', '.....oooooooooo.....']
const QUARRY = ['..........oo........', '..........orro......', '..........orrro.....', '..........oooo......', '....ooooooooooooo...', '....osssSosssSSSo...', '....osssSosssSSSo...', '.oooooooooooooooooo.', '.osssSosssSosssSSSo.', '.osssSosssSosssSSSo.', '.oSSSkoSSSkoSSSkkko.', '.oooooooooooooooooo.']
const CABIN = ['.........oo.........', '.......ooGGoo.......', '.....ooGGggGGoo.....', '...ooGGggggggGGoo...', '..oGGGGGGGGGGGGGGo..', '..oooooooooooooooo..', '...oAAAAAAAAAAAAo...', '...ottBBttttaatto...', '...oAABBAAAAaaAAo...', '...ottttttttaatto...', '...oooooooooooooo...']
const BOAT = ['o............o', 'oAAAAAAAAAAAAo', '.oaaaaaaaaaao.', '..oooooooooo..']
const ROCK = ['......ooooo.........', '....oosssssoo.......', '...osssssSSSSo......', '..osssssSSSSSSoo....', '..osSSSSSSSSkkkko...', '..oSSSSSSkkkkkkko...', '...ooooooooooooo....']
const art = (L, P = Q) => { const l = layer(Math.max(...L.map(r => r.length)), L.length); rows(l.g, L, 0, 0, P); return l.c }
const flip = i => { const l = layer(i.width, i.height); for (let a = 0; a < i.width; a++) l.x.drawImage(i, a, 0, 1, i.height, i.width - 1 - a, 0, 1, i.height); return l.c }
const CA = new Map, once = (k, f) => { k = TID + k; if (!CA.has(k)) CA.set(k, f()); return CA.get(k) }
/** 섬마다 풀빛과 벼랑 빛이 다르다 */
const THEME = { first: [['#93d66c', '#86cb62', '#6fb552', '#5a9c48'], ['#b98a5a', '#996a42', '#7a5236', '#d9a876']], river: [['#a9de78', '#9bd26c', '#80bc58', '#66a24c'], ['#c79a62', '#a67848', '#84603a', '#e2b884']], rock: [['#c6cf80', '#b8c272', '#9ea85e', '#848e4e'], ['#a9adbd', '#8a8ea2', '#6c7088', '#d8dbe4']], wood: [['#7cc680', '#6fba74', '#58a264', '#448a56'], ['#a07a56', '#84603e', '#684a32', '#c29a70']] }
let TID = 'first', GR = THEME.first[0], CL = THEME.first[1]
/** 지금부터 그릴 섬을 정한다 */ export function setIsle(id) { if (!THEME[id]) id = 'first'; TID = id; GR = THEME[id][0]; CL = THEME[id][1] }
const withIsle = (id, f) => { const was = TID; setIsle(id ?? was); try { return f() } finally { setIsle(was) } }
/** 풍차 날개: 가운데에서 네 갈래. f는 0~3 */
function blades(g, cx, cy, f) { const a0 = f * Math.PI / 8; for (let i = 0; i < 4; i++) { const a = a0 + i * Math.PI / 2, c = Math.cos(a), s = Math.sin(a); for (let d = 1; d <= 8; d++) { const x = cx + c * d, y = cy + s * d; if (d > 2) for (const o of [1, 2]) g(o > 1 ? '#e2c79c' : '#fff8e8', Math.round(x - s * o), Math.round(y + c * o), 1, 1); g(K, Math.round(x), Math.round(y), 1, 1) } } g('#f6c945', cx, cy, 1, 1) }
/** 펫 그림을 돌로 바꾼다 */
function stone(i) { const w = i.width, h = i.height, l = layer(w, h); l.x.drawImage(i, 0, 0, w, h); const d = l.x.getImageData(0, 0, w, h), p = d.data, C = [[123, 127, 146], [169, 173, 189], [216, 219, 228]]; for (let k = 0; k < p.length; k += 4) { if (p[k + 3] < 90) { p[k + 3] = 0; continue } const v = p[k] * .3 + p[k + 1] * .59 + p[k + 2] * .11, q = v < 60 ? [43, 26, 43] : C[v < 130 ? 0 : v < 200 ? 1 : 2]; p[k] = q[0]; p[k + 1] = q[1]; p[k + 2] = q[2]; p[k + 3] = 255 } l.x.putImageData(d, 0, 0); return l.c }
let PET = null; /** 동상에 세울 펫 그림(1배)을 준다 */ export function setPet(i) { PET = i?.width ? stone(i) : null; CA.clear() }
/** 칸 위에 서는 것의 그림. v는 칸 번호에서 나온 변형, f는 움직이는 그림의 장면 */
export function sprite(k, v = 0, f = 0) {
  if (k === 'h') return once('h' + v % 8, () => { const i = art(HOUSE, { ...Q, ...ROOF[v % 4] }); return v & 4 ? flip(i) : i })
  if (k === 't') return once('t' + v % 4, () => { const l = layer(TW, 17), a = art(T1), b = art(T2); if (v & 1) { l.x.drawImage(b, 10, 1); l.x.drawImage(a, 1, 6) } else { l.x.drawImage(a, 8, 2); l.x.drawImage(b, 1, 5) } if (v & 2) l.x.drawImage(art(['.o.', 'olo', 'ogo', '.o.']), v & 1 ? 14 : 13, 13); return l.c })
  if (k === 's') return once('s', () => art(SHOP)); if (k === 'r') return once('r' + (v & 1), () => v & 1 ? flip(art(ROCK)) : art(ROCK))
  if (k === 'm') return once('m' + f % 4, () => { const l = layer(TW, 20); l.x.drawImage(art(MILL), 0, 8); blades(l.g, 9, 9, f % 4); return l.c })
  if (k === 'c') return once('c', () => art(CLOCK)); if (k === 'k') return once('k', () => art(LIGHT)); if (k === 'a') return once('a', () => art(QUARRY)); if (k === 'l') return once('l' + (v & 1), () => v & 1 ? flip(art(CABIN)) : art(CABIN))
  if (k === 'p') return once('p' + (PET ? 1 : 0), () => { const b = art(BASE), t = PET ?? art(STAR), l = layer(TW, t.height + 5); l.x.drawImage(t, TW - t.width >> 1, 0); l.x.drawImage(b, 0, t.height - 1); return l.c })
  return null
}
const WAT = ['#3a86b4', '#62bfe4', '#8fd8f0', '#c8f0fa'], SOIL = ['#8a5a34', '#a97444', '#c48f58'], PETAL = ['#ff9ec0', '#ffe27a', '#fff8e8', '#f0706a', '#c9a2ff']
/** 땅에 붙은 것(연못·밭·꽃밭)을 x, y에서 그린다. J는 [위, 오른쪽, 아래, 왼쪽]에 같은 것이 있는가, wet은 물가인가 */
function floor(g, k, x, y, J, c, wet) {
  if (k === 'w') { const [u, r, d, l] = J, x0 = x + (l ? 0 : 2), x1 = x + TW - (r ? 0 : 2), y0 = y + (u ? 0 : 2), y1 = y + TH - (d ? 0 : 2); g(WAT[0], x0, y0, x1 - x0, y1 - y0); g(WAT[1], x0 + (l ? 0 : 1), y0 + (u ? 0 : 2), x1 - x0 - (l ? 0 : 1) - (r ? 0 : 1), y1 - y0 - (u ? 0 : 2) - (d ? 0 : 1))
    for (const [a, b, p, q] of [[x0, y0, l, u], [x1 - 1, y0, r, u], [x0, y1 - 1, l, d], [x1 - 1, y1 - 1, r, d]]) if (!p && !q) g(GR[(c % BW + (c / BW | 0)) & 1], a, b, 1, 1)
    for (let i = 0; i < 3; i++) { const a = x + 4 + (hash(c, i) * 11 | 0), b = y + 5 + (hash(c, i + 9) * 8 | 0); g(WAT[2], a, b, 3, 1) } if (hash(c, 31) < .45) { const a = x + 5 + (hash(c, 32) * 8 | 0), b = y + 7 + (hash(c, 33) * 4 | 0); g('#4f9a4a', a, b, 4, 2); g('#7fc864', a + 1, b, 2, 1); if (hash(c, 34) < .5) g('#ff9ec0', a + 2, b - 1, 1, 1) } return }
  if (k === 'f') { const [u, r, d, l] = J, x0 = x + (l ? 0 : 1), x1 = x + TW - (r ? 0 : 1), y0 = y + (u ? 0 : 1), y1 = y + TH - (d ? 0 : 1); g(SOIL[1], x0, y0, x1 - x0, y1 - y0); for (let b = y + 3; b < y1; b += 4) { g(SOIL[0], x0, b, x1 - x0, 1); g(SOIL[2], x0, b - 2, x1 - x0, 1) }
    for (let b = y + 2; b < y1 - 1; b += 4) for (let a = x + 2 + (b >> 2 & 1); a < x1 - 1; a += 3) { if (wet) { g('#c98a1e', a, b - 1, 1, 2); g('#ffd54a', a, b - 2, 1, 2); g('#fff0a0', a, b - 3, 1, 1) } else { g('#3f7d4c', a, b, 1, 1); g('#7fc864', a, b - 1, 1, 1) } } return }
  if (k === 'g') { for (let i = 0; i < 9; i++) { const a = x + 2 + (hash(c, i + 40) * 15 | 0), b = y + 3 + (hash(c, i + 60) * 10 | 0), q = PETAL[(hash(c, i + 80) * 5 | 0) % 5]; if (i < 5) { g(q, a, b - 1, 1, 3); g(q, a - 1, b, 3, 1); g('#f6c945', a, b, 1, 1); g(GR[3], a, b + 2, 1, 1) } else { g(q, a, b, 1, 1); g(GR[3], a, b + 1, 1, 1) } } }
}
const same = (b, c, k) => { const x = c % BW, y = c / BW | 0; return [y > 0 && b[c - BW] === k, x < BW - 1 && b[c + 1] === k, y < BH - 1 && b[c + BW] === k, x > 0 && b[c - 1] === k] }
const wetAt = (b, c) => near4(c).some(v => b[v] === 'w')
/** 섬의 바닥: 풀밭과 벼랑, 그 위의 연못·밭·꽃밭. 판이 바뀔 때만 다시 그린다 */
export function ground(b) {
  const l = layer(IW, IH), g = l.g, cut = [4, 2, 1, 1], inset = j => j < 4 ? cut[j] : GH - 1 - j < 4 ? cut[GH - 1 - j] : 0
  // 벼랑
  for (let j = 0; j < CLIFF + 4; j++) { const y = UP + GH - 4 + j, i = j < CLIFF ? j < 2 ? 0 : 1 : [1, 2, 4, 6][j - CLIFF]; g(K, i, y, IW - i * 2, 1); if (j < CLIFF + 3) g(j < CLIFF - 3 ? CL[0] : j < CLIFF ? CL[1] : CL[2], i + 1, y, IW - i * 2 - 2, 1) }
  for (let a = 3; a < IW - 3; a++) { if (hash(a, 3) < .16) g(CL[1], a, UP + GH + 1 + (hash(a, 4) * 3 | 0), 2, 1); if (hash(a, 5) < .1) g(CL[3], a, UP + GH + (hash(a, 6) * 2 | 0), 2, 1) }
  // 풀밭
  for (let j = 0; j < GH; j++) { const i = inset(j); g(K, i, UP + j, IW - i * 2, 1); if (j && j < GH - 1) g(GR[1], i + 1, UP + j, IW - i * 2 - 2, 1) } g(K, 4, UP, IW - 8, 1); g(GR[0], 5, UP + 1, IW - 10, 1)
  for (let c = 0; c < N; c++) { const x = BX0 + c % BW * TW, y = BY0 + (c / BW | 0) * TH; if ((c % BW + (c / BW | 0)) & 1) g(GR[0], x, y, TW, TH) }
  for (let i = 0; i < 150; i++) { const a = 3 + (hash(i, 11) * (IW - 7) | 0), y = UP + 3 + (hash(i, 12) * (GH - 7) | 0); g(GR[2], a, y, 1, 2); if (i % 3 === 0) g(GR[2], a + 1, y + 1, 1, 1) }
  g(GR[2], 2, UP + GH - 3, IW - 4, 1); g(GR[3], 3, UP + GH - 2, IW - 6, 1)
  for (let c = 0; c < N; c++) { const k = b[c]; if (k === 'w' || k === 'f' || k === 'g') floor(g, k, BX0 + c % BW * TW, BY0 + (c / BW | 0) * TH, same(b, c, k), c, k === 'f' && wetAt(b, c)) }
  return l.c
}
/** 칸 c에 선 것의 왼쪽 위 자리(섬 그림 안) */
export const spot = (c, i) => [BX0 + c % BW * TW + (TW - i.width >> 1), BY0 + ((c / BW | 0) + 1) * TH - 1 - i.height]
const vOf = c => hash(c, 7) * 8 | 0
/** 섬 위에 선 것들을 뒤에서 앞으로 그린다. skip: 따로 그릴 칸, f: 풍차 장면 */
export function stand(X, ox, oy, b, f = 0, skip = -1) { for (let c = 0; c < N; c++) { if (c === skip) continue; const i = sprite(b[c], vOf(c), f); if (i) { const [x, y] = spot(c, i); X.drawImage(i, ox + x, oy + y) } } }
/** 한 칸짜리 그림(놓는 중인 것, 미리 보기). 땅에 붙은 것은 20×16 땅 조각으로 준다 */
export function piece(k, c = 0, b = null) { if (k === 'w' || k === 'f' || k === 'g') return once('q' + k + (b ? c + b.join() : ''), () => { const l = layer(TW, TH); if (k === 'g') l.g(GR[1], 0, 0, TW, TH); floor(l.g, k, 0, 0, b ? same(b, c, k) : [0, 0, 0, 0], c, k === 'f' && b ? wetAt(b, c) : 0); return l.c }); return sprite(k, vOf(c), 0) }
/** 손에 든 타일의 그림: 작은 풀밭 위에 올려 보여 준다 */
export function icon(k) { return once('i' + k + (k === 'p' && PET ? 1 : 0), () => { const s = k === 'w' || k === 'f' || k === 'g' ? null : sprite(k, k === 'h' ? 0 : 1, 0), h = 28, l = layer(TW + 4, h), g = l.g, y = h - TH - 3; g(K, 1, y, TW + 2, TH + 2); g(K, 0, y + 1, TW + 4, TH); g(GR[1], 1, y + 1, TW + 2, TH); g(GR[0], 2, y + 1, TW, 1); g(GR[2], 1, y + TH, TW + 2, 1); g(K, 1, y + TH + 1, TW + 2, 2); g(CL[1], 2, y + TH + 1, TW, 1); if (s) l.x.drawImage(s, 2 + (TW - s.width >> 1), h - 4 - s.height); else floor(g, k, 2, y + 1, [0, 0, 0, 0], 3, 0); return l.c }) }
/** 밤에 켜지는 불빛. lit(c)가 참인 칸만 */
export function lights(X, ox, oy, b, lit = () => 1, t = 0) {
  for (let c = 0; c < N; c++) { const k = b[c]; if (!'hscmkl'.includes(k) || !k || !lit(c)) continue; const i = sprite(k, vOf(c), 0), [x0, y0] = spot(c, i), x = ox + x0, y = oy + y0, W = (a, d, w, h) => { X.globalAlpha = .22; X.fillStyle = '#ffd97a'; X.fillRect(x + a - 2, y + d - 2, w + 4, h + 4); X.globalAlpha = .3; X.fillRect(x + a - 1, y + d - 1, w + 2, h + 2); X.globalAlpha = 1; X.fillStyle = '#ffe9a8'; X.fillRect(x + a, y + d, w, h) }
    if (k === 'h') { W(6, 11, 2, 2); W(14, 11, 2, 2) } if (k === 's') { W(14, 6, 1, 2); W(4, 5, 9, 2) } if (k === 'c') { W(8, 11, 4, 4); X.fillStyle = K; X.fillRect(x + 9, y + 12, 1, 2); X.fillRect(x + 10, y + 13, 1, 1); W(9, 16, 2, 2) } if (k === 'm') W(9, 13, 1, 1); if (k === 'l') W(vOf(c) & 1 ? 12 : 6, 7, 2, 2)
    if (k === 'k') { W(8, 3, 4, 2); const d = Math.floor(t * .7) % 4, s = d === 1 ? 1 : d === 3 ? -1 : 0; if (s) { X.fillStyle = '#ffe9a8'; for (let i = 0; i < 22; i++) { X.globalAlpha = .26 * (1 - i / 22); const h = 2 + (i >> 2); X.fillRect(x + (s > 0 ? 12 + i : 7 - i), y + 4 - (h >> 1), 1, h) } X.globalAlpha = 1 } } }
}
/** 굴뚝 자리(연기가 나는 곳) */
export const chimney = c => { const i = sprite('h', vOf(c), 0), [x, y] = spot(c, i); return [x + (vOf(c) & 4 ? 4 : 15), y + 1] }
/** 바다. t로 물결이 흐른다 */
export function sea(X, W, H, t, cx, cy, foam = 1) {
  X.fillStyle = '#4fa9d4'; X.fillRect(0, 0, W, H)
  for (let i = 0; i < W * H / 260; i++) { const y = hash(i, 21) * H | 0, sp = 3 + hash(i, 22) * 5, a = ((hash(i, 23) * (W + 40) + t * sp) % (W + 40)) - 20 | 0, w = 4 + (hash(i, 24) * 9 | 0), tw = (t * .5 + hash(i, 25) * 6) % 6; if (tw > 4.6) continue; X.fillStyle = i % 3 ? '#6fc0e2' : '#3f96c4'; X.fillRect(a, y, w, 1); if (i % 5 === 0) { X.fillStyle = '#a8e0f2'; X.fillRect(a + 1, y - 1, w >> 1, 1) } }
  if (!foam) return
  // 섬 둘레의 물거품
  const f = Math.floor(t * 1.6) % 4, x0 = cx - 3 - (f & 1), x1 = cx + IW + 3 + (f & 1), y1 = cy + IH + 1; X.fillStyle = '#3f96c4'; X.fillRect(cx + 2, y1 - 1, IW - 4, 4); X.fillStyle = '#d8f4fb'; for (let a = cx + 1; a < cx + IW - 4; a += 9) { const w = 3 + (hash(a, 41) * 4 | 0), d = (hash(a, 42) * 4 + f) % 4 | 0; if (d < 3) X.fillRect(a + d, y1 + (d & 1), w, 1) } for (const [a, d] of [[x0 + 1, 0], [x1 - 2, 2]]) for (let y = cy + UP + 12; y < y1 - 6; y += 23) { const o = (hash(y, a) * 4 + f + d) % 4 | 0; if (o < 2) X.fillRect(a, y + o * 2, 1, 4) }
}
/** 3×5 숫자. 「+12」 같은 것을 칸 위에 또렷하게 쓴다 */
const DG = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001', 5: '111100111001111', 6: '111100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001111', '+': '000010111010000', '-': '000000111000000' }
export const numW = t => String(t).length * 4 - 1
export function num(X, t, x, y, q = '#fff8e8', edge = K) { t = String(t); const w = numW(t); x = Math.round(x - w / 2); y = Math.round(y); X.fillStyle = edge; X.fillRect(x - 1, y - 1, w + 2, 7); X.fillStyle = q; [...t].forEach((ch, i) => { const d = DG[ch]; if (d) for (let k = 0; k < 15; k++) if (d[k] === '1') X.fillRect(x + i * 4 + k % 3, y + (k / 3 | 0), 1, 1) }) }
/** 놀이 카드와 결과에 쓰는 섬 한 장(바다 없이) */
export function picture(b, night = 0, flat = 0, isle) { if (isle && isle !== TID) return withIsle(isle, () => picture(b, night, flat)); if (flat) { const i = picture(b, night), l = layer(IW, GH + 3); l.x.drawImage(i, 0, -UP); return l.c } const l = layer(IW, IH); l.x.drawImage(ground(b), 0, 0); stand(l.x, 0, 0, b, 1); if (night) { const d = l.x.getImageData(0, 0, IW, IH), p = d.data; for (let k = 0; k < p.length; k += 4) if (p[k + 3]) { p[k] = p[k] * .5 + 14; p[k + 1] = p[k + 1] * .5 + 16; p[k + 2] = p[k + 2] * .58 + 42 } l.x.putImageData(d, 0, 0); lights(l.x, 0, 0, b) } return l.c }
/** 지도에서 아직 못 가는 섬: 안개 낀 듯 한 빛으로 덮는다 */
export function veiled(i) { const l = layer(i.width, i.height); l.x.drawImage(i, 0, 0); const d = l.x.getImageData(0, 0, i.width, i.height), p = d.data; for (let k = 0; k < p.length; k += 4) if (p[k + 3]) { const v = p[k] * .3 + p[k + 1] * .59 + p[k + 2] * .11; p[k] = 40 + v * .16; p[k + 1] = 78 + v * .18; p[k + 2] = 116 + v * .18 } l.x.putImageData(d, 0, 0); { const g = l.g, x = (i.width >> 1) - 8, y = (i.height >> 1) - 9; g(K, x + 3, y, 10, 2); g(K, x + 2, y + 1, 3, 8); g(K, x + 11, y + 1, 3, 8); g('#d8dbe4', x + 4, y + 1, 8, 1); g('#d8dbe4', x + 3, y + 2, 1, 6); g('#d8dbe4', x + 12, y + 2, 1, 6); g(K, x, y + 8, 16, 12); g('#f6c945', x + 1, y + 9, 14, 10); g('#ffe9a8', x + 1, y + 9, 14, 1); g('#c98a1e', x + 1, y + 18, 14, 1); g(K, x + 7, y + 12, 2, 4) } return l.c }
/** 지도에서 펫이 타는 배 */ export const boat = () => once('boat', () => art(BOAT))
/** 날아가는 갈매기. f는 날갯짓 */ export function gull(X, x, y, f) { X.fillStyle = '#fff8e8'; x = Math.round(x); y = Math.round(y); if (f & 1) { X.fillRect(x - 3, y, 2, 1); X.fillRect(x - 1, y + 1, 2, 1); X.fillRect(x + 1, y, 2, 1) } else { X.fillRect(x - 3, y + 1, 2, 1); X.fillRect(x - 1, y, 2, 1); X.fillRect(x + 1, y + 1, 2, 1) } }
