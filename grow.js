// 자라는 모습(콩알·꼬물이·어린이)과 진화 옷. 한 글자가 점 하나다. 종이나 옷을 더할 때는 여기에 한 묶음만 더한다.
export const sit = (top, l) => { const r = [...Array(top).fill('.'.repeat(16)), ...l.map(q => '..' + q + '...')]; while (r.length < 16) r.push('.'.repeat(16)); return r }
/** 어린이: 머리가 크고 눈이 낮다 */
export const KIDS = {
  cat: { head: 6, neck: 13, rows: sit(4, ['oo.......oo', 'obo.....obo', 'obpooooopbo', 'obbbbbbbbbo', 'obbbbbbbbbo', 'obebbbbbebo', 'obebbbbbebo', 'okbbbpbbbko', '.obbwwwbbo.', '..obbbbbo..', '..obwwwbo..', '...oo.oo...']) },
  dog: { head: 4, neck: 13, rows: sit(4, ['...ooooo...', '.oobbbbboo.', 'oddbbbbbddo', 'oddbbbbbddo', 'oddbbbbbddo', 'oddebbbeddo', 'oddebbbeddo', 'oddbbnbbddo', '.oobwwwboo.', '..obbbbbo..', '..obwwwbo..', '...oo.oo...']) },
  rabbit: { head: 5, neck: 13, rows: sit(2, ['.oo.....oo.', 'obbo...obbo', 'obpo...obpo', 'obpooooobpo', '.obbbbbbbo.', 'obbbbbbbbbo', 'obbbbbbbbbo', 'obebbbbbebo', 'obebbbbbebo', 'okbbbpbbbko', '.obbwwwbbo.', '..obbbbbo..', '..obwwwbo..', '...oo.oo...']) },
  hamster: { head: 6, neck: 13, rows: sit(5, ['.oo.....oo.', 'obpooooopbo', 'obbbbbbbbbo', 'obbbbbbbbbo', 'obebbbbbebo', 'obebbbbbebo', 'okkbbpbbkko', 'okkbwwwbkko', '.obwwwwwbo.', '..oo...oo..']) },
  chick: { head: 6, neck: 13, rows: sit(4, ['.....o.....', '....obo....', '..ooooooo..', '.obbbbbbbo.', 'obbbbbbbbbo', 'obebbbbbebo', 'obebbbbbebo', 'okbbnnnbbko', '.obbbnbbbo.', '..obbbbbo..', '...on.no...']) },
  maltese: { head: 4, neck: 13, rows: sit(4, ['..ooo.ooo..', '.obbbobbbo.', 'oobbbbbbboo', 'odbbbbbbbdo', 'odbbbbbbbdo', 'odebbbbbedo', 'odebbbbbedo', 'oddbbnbbddo', 'oddtwnwtddo', '.oobbbbboo.', '..obwwwbo..', '...oo.oo...']) },
  fox: { head: 6, neck: 13, rows: sit(3, ['o.........o', 'oo.......oo', 'obo.....obo', 'obpooooopbo', 'obbbbbbbbbo', 'obbbbbbbbbo', 'obebbbbbebo', 'obebbbbbebo', 'owwbbpbbwwo', '.owwwwwwwo.', '..owbbbwo..', '..obbbbbo..', '...oo.oo...']) },
}
/** 어린이 꼬리: [높이, 가만히, 흔들기] */
export const KTAIL = {
  cat: [10, ['.oo...', 'odo...', 'obo...', 'obboo.', '.obbbo', '..oooo'], ['......', 'oo....', 'odo...', 'obboo.', '.obbbo', '..oooo']],
  dog: [11, ['.oo...', 'oddo..', '.oddo.', '..ooo.'], ['......', 'ooo...', 'odddo.', '.oooo.']],
  rabbit: [12, ['..oo..', '.obbo.', '..ooo.'], ['.oo...', 'obbo..', '.oooo.']],
  hamster: [12, ['...oo.', '..opo.', '...oo.'], ['..oo..', '..opo.', '...oo.']],
  chick: [11, ['.oo...', '.odoo.', '..ooo.'], ['......', '.oooo.', '..odo.']],
  maltese: [10, ['..oo..', '.obbo.', '.obdbo', '..oooo'], ['......', '.ooo..', 'obdbo.', '.ooooo']],
  fox: [9, ['..oo..', '.owwo.', 'owwbo.', 'obbbbo', '.obbbo', '..oooo'], ['......', '.ooo..', 'owwwo.', 'owbbbo', '.obbbo', '..oooo']],
}
// 콩알: 배가 옴폭한 강낭콩에 떡잎 하나
const BEAN = ['......oo.oo.', '.....oggogGo', '......oogoo.', '....oooGooo.', '..ooccccccCo', '.occllcccccC', 'occllccccccC', 'occeccccecCo', 'occeccccecCo', 'okkccmmcckkC', 'oCcccccccCCo', '.oCCCooCCCo.', '..ooo..ooo..'].map(r => r.replace(/C$/, 'o'))
const CRAWL = ['...ooooooo...', '.oocccccccoo.', 'occllcccccCCo', 'occllcccccCCo', 'occeccccceCCo', 'occeccccceCCo', 'okkcccmccckko', 'oCccccccccCCo', '.oCCoCCCoCCo.', '..oo.ooo.oo..']
// 꼬물이에게 돋는 귀(왼쪽만. 오른쪽은 뒤집는다): [그림, 가로, 위로]
export const EAR = {
  cat: [['oo..', 'obo.', 'obpo', 'obbo'], 0, 2], fox: [['o...', 'oo..', 'obo.', 'obpo', 'obbo'], 0, 3], rabbit: [['.oo.', 'obbo', 'obpo', 'obpo', 'obpo', 'obbo'], 1, 5], hamster: [['.oo.', 'obpo', 'obbo'], 0, 1],
  dog: [['.oo.', 'oddo', 'oddo', 'oddo', '.oo.'], -1, -1], maltese: [['.ooo', 'obbo', 'oddo', 'oddo', 'obdo', '.oo.'], -1, 0], chick: [['..o', '.ob', 'obb'], 5, 2],
}
export function sprout(id, stage, face, legs, A, put, g, pal, X = 3, Y = 24) {
  const P = { ...pal, c: '#CFE39A', C: '#A9C46C', l: '#F1F9D2', k: '#F5A0B4', m: '#2b1c2c', e: '#2b1c2c', g: '#8CC06A', G: '#5FA05A', b: A.natural, d: A.shade }, R = stage ? CRAWL : BEAN, up = legs === 1 && !stage ? 1 : 0, y = Y - R.length - up, x = stage ? X + 1 : X + 2
  if (stage) { put(g, ['.oo', 'obb', '.oo'], P, x - 2, y + 5 - (legs === 2 ? 1 : 0)); const [e, ex, ey] = EAR[id]; const low = EAR[id] === EAR.dog || EAR[id] === EAR.maltese; if (!low) { put(g, e, P, x + 1 + ex, y - ey); put(g, e.map(r => [...r].reverse().join('')), P, x + 12 - ex - e[0].length, y - ey) } }
  put(g, R.map((r, i) => face !== 'open' && i === R.findIndex(q => q.includes('e')) ? r.replaceAll('e', 'c') : stage && legs && i === R.length - 1 ? (legs === 1 ? '.oo.ooo......' : '......ooo.oo.') : r), P, x, y)
  if (stage && (EAR[id] === EAR.dog || EAR[id] === EAR.maltese)) { const [e, ex, ey] = EAR[id]; put(g, e, P, x + ex, y - ey); put(g, e.map(r => [...r].reverse().join('')), P, x + 13 - ex - e[0].length, y - ey) }
  if (face !== 'open') { const i = R.findIndex(q => q.includes('e')), r = R[i]; for (let q = 0; q < r.length; q++) if (r[q] === 'e') { g.fillStyle = P.m; if (face === 'happy') { g.fillRect(x + q, y + i, 1, 1); g.fillRect(x + q - 1, y + i + 1, 1, 1); g.fillRect(x + q + 1, y + i + 1, 1, 1); g.fillStyle = P.c; g.fillRect(x + q, y + i + 1, 1, 1) } else g.fillRect(x + q - 1, y + i + 1, 3, 1) } }
}
const K = '#34304a', W = '#FFF8E8', R = '#D9483F', D = '#3E7CB1', G = '#5FA05A', T = '#7A4A24'
/** 몸에 입는 옷. x는 가운데에서, y는 목에서, h는 몸 높이, e는 가장자리까지. 색을 돌려주면 그 점을 칠한다 */
import { HELD2, SUITS2 } from './gear.js'
export const SUITS = {
  fish: (x, y, h, e) => Math.abs(x) < 2 ? (y ? null : '#F6C945') : Math.abs(x) < e ? '#F6C945' : null,
  cook: (x, y, h, e) => Math.abs(x) < 4 ? (y === 0 && Math.abs(x) > 1 ? null : W) : null,
  garden: (x, y, h, e) => y === 0 ? (Math.abs(x) === 2 || Math.abs(x) === 3 ? D : null) : Math.abs(x) < e ? (y === 1 && Math.abs(x) === 2 ? '#F6C945' : D) : null,
  thief: (x, y, h, e) => Math.abs(x) <= e ? (y % 2 ? '#6f6c82' : '#d8d3e4') : null,
  pirate: (x, y, h, e) => y === h - 1 ? (x === 0 ? '#F6C945' : K) : Math.abs(x) <= e ? (y % 2 ? R : W) : null,
  sushi: (x, y, h, e) => y === h - 1 ? D : Math.abs(x) <= e ? (Math.abs(x) + y === 1 ? D : W) : null,
  pond: (x, y, h, e) => y === 0 ? (Math.abs(x) === 3 ? '#3f7a45' : null) : Math.abs(x) <= e ? (y === 1 && x === 0 ? '#F39AB0' : G) : null,
  night: (x, y, h, e) => y === 0 && Math.abs(x) < 2 ? R : Math.abs(x) < 2 ? W : Math.abs(x) <= e ? K : null,
  melon: (x, y, h, e) => Math.abs(x) <= e ? ((x + 20) % 3 ? '#8CC06A' : '#3f7a45') : null,
  diner: (x, y, h, e) => y === 0 ? (Math.abs(x) === 3 ? W : null) : Math.abs(x) < e ? ((x + y) % 2 ? R : W) : null, ...SUITS2,
}
/** 손에 드는 것: [그림, 위아래, 다른 색] */
export const HELD = {
  fish: [['....o', '...oT', '..oTs', '..oTs', '.oT.s', '.oT.w', 'oT..r', 'oT...'], -4],
  cook: [['....oo', '...oTo', '..oTo.', '.ooo..', 'oSSSo.', '.oso..'], -2],
  garden: [['.g.g..', '..Gg..', 'onnnno', '.oNno.', '..oo..'], -1],
  pirate: [['...oo', '..oSo', '..oSo', '.oSo.', 'oSSo.', 'yyyy.', '.TT..'], -4],
  sushi: [['.oooo.', 'onNnNo', 'owwwwo', 'oooooo', 'lTllTl', '.T..T.'], -1, { n: '#EE8434' }],
  pond: [['..p...', '.pwp..', 'ppypp.', '.ppp..', '..G...', '.GG...', '..G...'], -4],
  night: [['...oo.', '..otto', '.otlto', '.otto.', 'owoo..', 'wo....'], -3],
  melon: [['.oooo.', 'oGgGgo', 'ogrrGo', 'oGrkgo', '.oooo.'], 0, { g: '#5FA05A', G: '#2f6338', k: '#2b1c2c' }],
  diner: [['..w.w.', '.w.w..', 'oooooo', 'onNnNo', '.owwo.', 'TTTTTT'], -2], ...HELD2,
}
