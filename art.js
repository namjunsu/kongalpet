import { SOUVART } from './shoreart.js'; import { LOOTART } from './lootart.js'; import { AURA, BACK, EYES, HAND, HAT3, MOVED, NECK, PALE, SKIN, tone, TOP, TOPX } from './wardrobe.js'; import { DISHART } from './kitchenart.js'; import { ANIMALS } from './pets.js'; import { TAIL2 } from './breeds.js'; import './breeds2.js'; import { HELD, KIDS, KTAIL, sprout, SUITS } from './grow.js'; import { FIRE, PROP3 } from './furniture.js'; import { GOODS, HAT2, SITE, TOOL2 } from './gear.js'; import { PALF, BAG, BITS, HATS, MINE, ORE, PICK, PROPS, SEAS, TREES } from './pix.js'
export const P = { o: '#3a2230', r: '#D9483F', R: '#A8322C', y: '#F6C945', Y: '#FFE9A0', g: '#5FA05A', G: '#3f7a45', b: '#3E7CB1', B: '#8CC4E8', w: '#FFF8E8', t: '#A9774A', T: '#7A4A24', l: '#D9AE7A', p: '#F39AB0', s: '#8a8596', S: '#c4c0cf', k: '#4a3560', n: '#EE8434', N: '#FFC27A' }
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c }
const put = (g, rows, pal, x0 = 0, y0 = 0) => rows.forEach((r, y) => [...r].forEach((q, x) => { if (pal[q]) { g.fillStyle = pal[q]; g.fillRect(x + x0, y + y0, 1, 1) } }))
export const bake = (rows, pal = P) => { const c = cv(Math.max(...rows.map(r => r.length)), rows.length); put(c.getContext('2d'), rows, pal); return c.toDataURL() }
const mixc = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('')
/** 옷과 모자의 빛: 왼쪽 위에서 비친다(몸의 명암과 같은 쪽). 어두운 쪽은 차갑게, 밝은 쪽은 따뜻하게 */
const DK = c => /^#[0-9a-f]{6}$/i.test(c) ? mixc(c, '#33264f', .26) : c, LT = c => /^#[0-9a-f]{6}$/i.test(c) ? mixc(c, '#FFF7E0', .36) : c
/** 테두리가 있는 작은 그림에 명암을 얹어 찍는다: 오른쪽·아래 테두리에 닿은 점은 어둡게, 왼쪽 위 안쪽 모서리 한 점은 밝게. 한 점짜리 무늬는 건드리지 않는다 */
const putL = (g, rows, pal, x0 = 0, y0 = 0) => { const at = (x, y) => rows[y]?.[x] ?? '.'; rows.forEach((r, y) => [...r].forEach((q, x) => { let c = pal[q]; if (!c) return; if (q !== 'o') { const R = at(x + 1, y), D = at(x, y + 1), L = at(x - 1, y), U = at(x, y - 1); if (L === q && R === 'o' || U === q && D === 'o' && at(x, y + 2) !== q) c = DK(c); else if (L === 'o' && U === 'o' && R === q && D === q) c = LT(c) } g.fillStyle = c; g.fillRect(x + x0, y + y0, 1, 1) })) }
/** 명암을 얹어 굽는다(소품) */
export const bakeL = (rows, pal = P) => { const c = cv(Math.max(...rows.map(r => r.length)), rows.length); putL(c.getContext('2d'), rows, pal); return c.toDataURL() }

const FISH = ['............', '............', '....oooo...o', '..ooaaaaooAo', '.oaaaaaaaaAo', '.oawaaAaaAAo', '.oaoaAaaaaAo', '..ooccccooAo', '....oooo...o', '............']
const SUSHI = ['............', '............', '..oooooooo..', '.oaaAaaAaao.', 'oaaAaaAaaaao', 'oaAaaAaaaAao', 'owwwwwwwwwwo', '.owwwwwwwwo.', '..oooooooo..', '............']
const BOWL = c => ['...w..w.....', '..w..w......', '............', '.oooooooooo.', c[0], c[1], 'obbbbbbbbbbo', '.obBBBBBBbo.', '..obbbbbbo..', '...oooooo...']
const MELON = ['...oooooo...', '..oaaAaaAo..', '.oaAaaAaaAo.', 'oaaAaaAaaAao', 'oaAaaaAaaaAo', 'oaAaaaAaaaAo', 'oaaAaaAaaAao', '.oaAaaAaaAo.', '..oaaAaaAo..', '...oooooo...']
const F = {
  leaf: [['.....oo.....', '....orro....', '.oo.orro.oo.', '.orrorrorro.', '..orrRrrro..', 'oorrrRrrrroo', 'orrRrRrRrrro', '.oorrRrrroo.', '...ooRooo...', '.....t......']],
  stone: [['............', '............', '....oooo....', '..ooSSSSoo..', '.oSSwSSSSSo.', '.oSwSSSSsSo.', 'oSSSSSSSssSo', 'osSSSsssssso', '.oooooooooo.', '............']],
  feather: [['.........oo.', '.......oowo.', '.....oowwSo.', '....owwwSwo.', '...owwSSwo..', '..owwSwwo...', '..owSwwo....', '..oSooo.....', '.oo.........', 'oo..........']],
  cap: [['............','..oo.oo.oo..','.oAAoAAoAAo.','.oAaaaaaaAo.','ooaaAAAaaaoo','.oaaAaaaaao.','ooaaaaaaaaoo','.oAaaaaaaAo.','.oAAoAAoAAo.','..oo.oo.oo..'],{'a':'#F6C945','A':'#FFE9A0','o':'#8a5a12'}], button: [['............','...oooooo...','..oAAAAAAo..','.oAaaaaaaBo.','.oAaoaaoaBo.','.oAaaaaaaBo.','.oAaoaaoaBo.','.oAaaaaaaBo.','..oBBBBBBo..','...oooooo...'],{'a':'#5FA0D0','A':'#A9D8F0','B':'#3E7CB1'}],
  anchovy: [['............','............','............','..ooooooo.oo','.oAAAAAAAoAo','owoaaaaaaAo.','.occccccaoAo','..ooooooo.oo','............','............'],{'a':'#B9C6D6','A':'#7f8fa5','c':'#eef3f8'}], crucian: [FISH, { a: '#A98B54', A: '#7d6236', c: '#EBD9A8' }], koi: [FISH, { a: '#FFC93C', A: '#EE8434', c: '#FFF3B8' }],
  boot: [['...ooooo....', '..ottttto...', '..otTttto...', '..otTttto...', '..otTttto...', '..otTtttooo.', '..otttttttto', '..otttttttto', '..oTTTTTTTTo', '..oooooooooo']],
  sock: [['....ooooo...', '...owwwwwo..', '...orrrrro..', '...owwwwwo..', '...orrrrro..', '..oowwwwwo..', '.owwwwwwwo..', 'orrwwwwwo...', 'orrwwwoo....', '.ooooo......']],
  remote: [['....ooooo...', '...okkkkko..', '...okrkgko..', '...okkkkko..', '...okSkSko..', '...okkkkko..', '...okSkSko..', '...okkkkko..', '...okkkkko..', '....ooooo...']],
  gem: [['............', '..oooooooo..', '.oBBwwBBbbo.', 'oBBwBBBbbbbo', 'oooooooooooo', '.oBBBbbbbbo.', '..oBBbbbbo..', '...oBbbbo...', '....oBbo....', '.....oo.....']],
  rice: [['.....oo.....', '....owwo....', '...owwwwo...', '...owwwwo...', '..owwwwwwo..', '..owwwwwwo..', '.owwooooswo.', '.owwokkowwo.', '.owwokkowwo.', '..oooooooo..']],
  egg: [['............', '............', '.oooooooooo.', 'oyyYyyyyyyyo', 'oyYYyyyyyyYo', 'oyyyygyyyyyo', 'oYYwYYYwYYYo', 'oyYYYyyYYYyo', '.oooooooooo.', '............']],
  tteok: [BOWL(['orwwrrwwrryo', 'orrrwwrrwwro'])], ramen: [BOWL(['onyyYnwyoYno', 'onYyynyoyYno'])], stew: [BOWL(['otlwwtlgtlto', 'otlwwltttgto'])],
  carrot: [['.......g..g.', '......Ggg.g.', '.......Ggg..', '.....oonGgg.', '....onnnnG..', '...onNnnno..', '..onnnNno...', '.onNnnoo....', '.onnoo......', '..oo........']],
  berry: [['....g.g.....', '...ggGgg....', '..oogggoo...', '.orrrgrrro..', '.orYrrrYro..', '.orrrYrrro..', '.orYrrrYro..', '..orrYrro...', '...orrro....', '....ooo.....']],
  pumpkin: [['.....GG.....', '.....Go.....', '..ooooooooo.', '.onnNnnNnnno', 'onnNnnnnNnno', 'onnNnnnnNnno', 'onnNnnnnNnno', 'onnNnnnnNnno', '.onnNnnNnno.', '..oooooooo..']],
  clover: [['...oo.oo....', '..oggoggo...', '..ogGgGgo...', '.ooggGggoo..', 'oggGGgGGggo.', 'oggGgGgGggo.', '.ooggGggoo..', '..oggoggoG..', '...oo.oo.GG.', '..........G.']],
  map: [['............', '.oooooooooo.', '.oYYYoYYYYo.', '.oYYYoYYrYo.', '.oYtYoYrYro.', '.oYYtoYYrYo.', '.oYYYtYtYYo.', '.oYYYoYYYYo.', '.oooooooooo.', '............']],
  chest: [['............', '..oooooooo..', '.ottttttttTo', '.otYyYyYyTo.', 'oooooyyooooo', 'ottttoyttTTo', 'ottttyyttTTo', 'otttttttTTTo', 'ottttttTTTTo', 'oooooooooooo']],
  salmon: [SUSHI, { a: '#F58A5B', A: '#FFD0B0' }], eggsushi: [SUSHI, { a: '#F6C945', A: '#FFE27A' }],
  lotus: [['............', '.....oo.....', '....oppo....', '.oo.oppo.oo.', '.oppowwoppo.', '.opwpwwpwpo.', '..opwyywpo..', 'gggopyypoggg', '.gGGGGGGGGg.', '...gggggg...']],
  frog: [['............', '..oo....oo..', '.owoo..oowo.', '.ogggooggGo.', '.oggggggggo.', 'ogggggggggGo', 'oggooooooggo', '.oYYYYYYYYo.', '.oggYYYYggo.', '..oo.oo.oo..']],
  chicken: [['.....oooo...', '...oottttoo.', '..ottNtttTo.', '..otNtttTTo.', '..otttttTTo.', '...ottTTTo..', '...owoooo...', '.oowwo......', '.owwo.......', '..oo........']],
  cake: [['......rr....', '.....orro...', '...oowwwwoo.', '.oowwwwwwwwo', 'owwwwwwwwwwo', 'oppppppppppo', 'oYYYYYYYYYYo', 'oppppppppppo', 'oYYYYYYYYYYo', 'oooooooooooo']],
  melon: [MELON, { a: '#5FA05A', A: '#2f5e38' }], chamoe: [MELON, { a: '#FFD23F', A: '#FFF8E8' }],
  potato: [['............', '....ooooo...', '..oolllllo..', '.ollYlllllo.', 'ollYlllttllo', 'ollllllllllo', 'olttlllllllo', '.ollllttllo.', '..olllllloo.', '...oooooo...']],
}
export const finds = Object.fromEntries(Object.entries({ ...F, ...SOUVART, ...LOOTART, ...DISHART, ...GOODS, ...SEAS, ...ORE, ...PALF }).map(([k, [r, p]]) => [k, bake(r, { ...P, ...p })]))

const LAMP0 = ['.....oo.....', '....oyyo....', '...oooooo...', '..orrrrrro..', '..ohYYYYho..', '.orhYYYYhro.', '.orhYYYYhro.', 'oRrhhYYhhrRo', 'oooooooooooo', '....otTo.o..', '....otTo.y..', '....otTo....', '....otTo....', '....otTo....', '..oottTToo..', '.oTTTTTTTTo.'], LAMPP = { ...P, h: '#F6C945' }
const HOUSE = ['..........oooooooo..........', '.......oookkkkkkkkooo.......', '....oookkskkskkskkskkooo....', '.oookkskkskkskkskkskkskkooo.', 'okkskkskkskkskkskkskkskkskko', '.oooooooooooooooooooooooooo.', '...oTwwwwwwoooooowwwwwwTo...', '...oTwwoowwoTTTTowwoowwTo...', '...oTwoYYowoTTTTowoYYowTo...', '...oTwoYYowoTTTyowoYYowTo...', '...oTwwoowwoTTTTowwoowwTo...', '...oTwwwwwwoTTTTowwwwwwTo...', '..osssssssssSSSSsssssssssso.', '..oooooooooooooooooooooooo..']
export const props = {
  office: bakeL(SITE.office), dream: bakeL(SITE.dream), ...Object.fromEntries(Object.entries(PROP3).map(([k, r]) => [k, bakeL(r)])),
  mine: bakeL(MINE), bag: bakeL(BAG), dish: bakeL(['..oooooooooo..', '.oBwBBBBBBBBo.', 'oobbbbbbbbbboo', 'orrrrrrrrrrRRo', '.orrrwwrrrRRo.', '..oooooooooo..']),
  pond: bakeL(['....oooooooooooooooo....', '..ooBBBBBBBBBBBBBBBBoo..', '.oBBBwwBBBBBBBBBBwBBBBo.', 'obbBBBBBBBBwwBBBBBBBBbbo', 'obbbbbBBBBBBBBBBBBbbbbbo', '.obbbbbbbbbbbbbbbbbbbbo.', '..oobbbbbbbbbbbbbbbboo..', '....oooooooooooooooo....']),
  pot: bakeL(['....oooooooo....', '...oSSSSSSSSo...', '..oooooooooooo..', '.ooskkkkkkkkSoo.', 'o.osssssssssSo.o', '.ooskkkkkkkkSoo.', '..osssssssssSo..', '..okssssssssko..', '...oooooooooo...', '...o.r.yr.r.o...', '..oTryyrryyrTo..', '..TTtTTtTTtTTt..']),
  plot: [['................'], ['.......gg.......'], ['......g..g......', '.......gg.......'], ['.....gg.gg......', '....g.gGg.g.....', '......gGg.......'], ['.....gg.gg.g....', '...gg.rGggr.....', '....grgGgg.g....', '......gGg.......']].map(t => bakeL([...Array(5 - t.length).fill('................'), ...t, '.oooooooooooooo.', 'oTtTTTtTTTTtTTto', 'oTTTtTTTTtTTTTTo', '.oooooooooooooo.'])),
  gift: bakeL(['...oo..oo...', '..oyyooyyo..', '...oyyyyo...', 'oooooyyooooo', 'orrrryyrrrro', 'orrrryyrrrro', '.orrryyrrro.', '.oyyyyyyyyo.', '.orrryyrrro.', '.oooooooooo.']),
  cushion: bakeL(['...oooooooooooooo...', '.ooPPPpppppppppppoo.', 'oPPpwpppppppppwppppo', 'opppppppRRpppppppppo', 'owpwpwpwpwpwpwpwpwpo', 'oRRRRRRRRRRRRRRRRRRo', '.ooddddddddddddddoo.', '...oooooooooooooo...'], { ...P, P: '#FBC6D2', R: '#D56F8C', d: '#B9506F' }),
  lamp: bakeL(LAMP0, LAMPP),
  flower: bakeL(['....rr..yy..', '...rYYryYYy.', '...rYYryrry.', '....rr..yy..', '....g...g...', '..g..g.g....', '...g.gg..g..', '....gGg.g...', '..oooooooo..', '.onnnnnnnno.', '..oNnnnnno..', '..onnnnnno..', '...oooooo...']),
  post: bakeL(['..oooooooo..','.orrrrrrrro.','orrrrrrrrrro','orkkkkkkkkro','orrrrrrrrrro','.oRrrrrrrRo.','.oRwwwwwwRo.','.oRSwwwwSRo.','.oRwSwwSwRo.','.oRwwSSwwRo.','.oRwwwwwwRo.','.oRrrrrrrRo.','oRRRRRRRRRRo','oooooooooooo']),
  snow: bakeL(['....kkkkk...', '....kkkkk...', '..kkkkkkkkk.', '...owwwwwo..', '...owowowo..', '...owwnnwo..', '...rrrrrrr..', '..owwwwrrwo.', '.owwwwkwrwwo', '.owwwwwwwwSo', '.owwwwkwwwSo', '..owwwwwwSo.', '...ooooooo..']),
  house: bakeL(HOUSE),
}
for (const k in props) finds['d:' + k] = props[k] // 가구 선물도 같은 자리에서 찾는다
// 모자: [그림, 머리 줄에서 얼마나 올릴지]
const HAT = {
  fish: [['...ooooo...', '..olllllo..', '..obbbbbo..', 'oollllllloo', 'ollllllllLo', '.ooooooooo.'], 4],
  cook: [['..ooooooo..', '.owwwwwwwo.', '.owwSwSwwo.', '..owwwwwo..', '..oSSSSSo..', '..ooooooo..'], 5],
  garden: [['....oo.oo..', '...oggogGo.', '....ogGGo..', '.....oGo...', '.....oGo...'], 4],
  pirate: [['...ooooo...', '..okkkkko..', '.okwwwwwko.', 'okkwowowkko', 'okkkwwwkkko', 'ooooooooooo'], 4],
  sushi: [['..ooooooo..', '.owwwwwwwo.', '.obbbbbbbo.', '.oowwwwwoo.', '..ooooooo..'], 2],
  pond: [['.....G.....', '..ooogooo..', '.ogggGgggo.', 'oggGgGgGggo', 'ogGggGggGgo', '.ooooooooo.'], 4],
  night: [['..ooooooo..', '..okkkkko..', '..okkkkko..', '..okkkkko..', '..orrrrro..', '.okkkkkkko.', '.ooooooooo.'], 5],
  melon: [['...ooooo...', '..ogGgGgo..', '.oggGgGggo.', '.ogGggGggo.', 'ooooooooooo'], 3],
  diner: [['..ooooooo..', '.owrrwrrwo.', '.orrwrrwro.', 'oorwrrwrroo', 'oo.ooooo...'], 3], ...HAT2,
}
for (const k in PROPS) props[k] = bakeL(PROPS[k][0], { ...P, ...PROPS[k][1] })
/** 저녁에 켜지는 등불의 꺼진 모습(낮). 불빛 자리(Y)만 꺼진 종이 색으로 바꾼다. 가게와 도감의 그림은 켜진 모습 그대로 둔다 */
export const unlit = { lamp: bakeL(LAMP0, { ...P, Y: P.l, h: '#B98A5A' }), lantern: bakeL(PROPS.lantern[0], { ...P, ...PROPS.lantern[1], Y: P.l }), mlamp: bakeL(PROPS.mlamp[0], { ...P, ...PROPS.mlamp[1], Y: P.l }), house: bakeL(HOUSE, { ...P, Y: P.B }), tent: bakeL(PROPS.tent[0], { ...P, ...PROPS.tent[1] }) }
/** 밤에 불이 켜진 모습이 따로 있는 것: 집은 창과 벽에 불빛이 돌고, 텐트는 안이 밝다 */
export const night = { house: bakeL(HOUSE, { ...P, Y: '#FFE45C', w: '#D9C7A6', T: '#8A6A4A' }), tent: bakeL(PROPS.tent[0], { ...P, ...PROPS.tent[1], k: '#F6C255' }) }
export const trees = Object.fromEntries(Object.entries(TREES).map(([k, [r, p]]) => [k, bake(r, { ...P, ...p })])); props.tree = trees.summer
export const bits = Object.fromEntries(Object.entries(BITS).map(([k, r]) => [k, bake(r, k === 'z' ? { ...P, w: '#8CC4E8' } : P)]))
const mid = r => { const a = r.search(/[^.]/), b = r.length - [...r].reverse().join('').search(/[^.]/); return (a + b) / 2 }
const COAT = [null, ['#F7E3C0', '#DDB982'], ['#F1F5FF', '#C9D3EA'], ['#A9ABB8', '#7F8296'], ['#A06A48', '#7A4A30'], ['#F9C3CF', '#E8929F'], ['#BFE5D0', '#86C2A4'], ['#D6C8F0', '#A994D6'], ['#5C638F', '#434973'], ['#FBEB9A', '#E3C258'], ['#FFD9E6', '#C9B2F2'], ['#A5F0DC', '#8D9BF0'], ['#FFD75A', '#F0983A']], BAND = [null, '#D9483F', '#3E7CB1', '#4f9250', '#7d5bb0', '#F08AA5', '#7CC3E6', '#3b3350']
/** 털에 무늬를 넣는다. m = 무늬 색 */
function marked(A, k) {
  if (!k) return A.rows; const last = A.rows.findLastIndex(r => /[^.]/.test(r)), hm = Math.floor(mid(A.rows[A.head + 1]))
  return A.rows.map((r, y) => [...r].map((q, x) => { if (k === 6 && 'bwd'.includes(q)) { const X = x - Math.floor(mid(A.rows[A.neck])), Y = y - Math.min(A.neck + 1, last - 3); return ['.h.h.', 'hhhhh', '.hhh.', '..h..'][Y]?.[X + 2] === 'h' ? 'h' : q } if (q !== 'b' && q !== 'd') return q
    if (k === 5) return y > A.head && y < last - 1 && y % 2 && (x < 4 || x > 10) || y > A.head && y < A.head + 3 && Math.abs(x - hm) < 4 && x % 2 ? 'm' : q
    if (k === 7) { const l = y < A.neck ? Math.abs(x - hm) < (y < A.head + 3 ? 1 : 2) : y >= last - 2 || Math.abs(x - hm) < 3; return y > A.head && l ? 'w' : q } // 얼굴 가운데와 가슴, 발이 하얗다
    if (k === 8) { const s = x - hm; return y < A.neck ? s > 0 && y < A.head + 5 ? 'm' : s < -1 && y < A.head + 4 ? 'M' : q : s > 2 && y < A.neck + 3 ? 'M' : s < -2 && y > A.neck + 1 && y < last - 1 ? 'm' : q } // 삼색
    if (k === 1) return [[3, A.head + 1], [10, A.head + 2], [11, 11], [2, 11]].some(([a, b]) => (x === a || x === a + 1) && (y === b || y === b + 1)) ? 'm' : q
    if (k === 2) return x > hm && y < A.neck ? 'm' : q; if (k === 3) return y >= last - 2 ? 'm' : q; return y > A.head && y < A.head + 3 && Math.abs(x - hm) < 2 ? 'm' : q }).join(''))
}
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join(''), hex = c => c.length === 4 ? '#' + [...c.slice(1)].map(q => q + q).join('') : c
/** 왼쪽 위에서 빛이 온다. 오른쪽과 아래 테두리 안쪽은 그늘(u), 머리 왼쪽 위는 밝게(i), 흰 배 끝은 옅은 그늘(v) */
function light(rows, head, neck) {
  const at = (x, y) => rows[y]?.[x] ?? '.', edge = q => q === 'o' || q === '.'
  return rows.map((r, y) => { const a = r.search(/[^.]/); return [...r].map((q, x) => { if (q === 'w' && y >= neck && edge(at(x + 1, y))) return 'v'; if (q !== 'b') return q; if (y > head && (edge(at(x + 1, y)) || y > neck && edge(at(x, y + 1)))) return 'u'; return (y === head + 1 && x > a + 1 && x < a + 5 || y === head + 2 && x === a + 1 + (y > head + 2) && at(x + 1, y) === 'b') && at(x, y + 1) !== 'e' ? 'i' : q }).join('') })
}
// [몸 줄에서 시작하는 높이, 가만히, 흔들기]
const TAIL = {
  rat: [9, ['oo....', 'opo...', '.opo..', '..opoo', '...opp', '....oo'], ['......', '.oo...', 'oppo..', '.ooppo', '...opp', '....oo']],
  cat: [6, ['.oo...', 'oddo..', 'obbo..', 'obbo..', 'obbbo.', '.obbbo', '..oobb', '....oo'], ['......', '......', 'ooo...', 'oddbo.', 'oobbbo', '..obbb', '...obb', '....oo']],
  dog: [8, ['.oo...', 'oddo..', 'oddo..', 'odddo.', '.odddo', '..oooo'], ['......', '......', 'oooo..', 'oddddo', '.odddd', '..oooo']],
  rabbit: [10, ['.oo...', 'obbo..', 'obbbo.', '.ooo..'], ['.oo...', 'obbo..', 'obbbo.', '.ooo..'].map((r, i, a) => a[i + 1] ?? '......')],
  hamster: [11, ['..oo..', '.oppo.', '..oo..'], ['.oppo.', '..oo..', '......']],
  chick: [8, ['oo....', 'odo...', 'oddo..', '.oddo.', '..ooo.'], ['......', 'ooo...', 'oddo..', 'odddo.', '.oooo.']],
  maltese: [7, ['.ooo..', 'obbbo.', 'obdbbo', '.obdbo', '..obbb', '...ooo'], ['......', 'oooo..', 'obbbbo', 'obddbb', '.obbbb', '..oooo']],
  fox: [7, ['.oo...', 'owwo..', 'owwwo.', 'obwbbo', 'obbbbo', 'obbbbb', '.obbbb', '..oooo'], ['......', '......', '.ooo..', 'owwwoo', 'owwbbb', 'obbbbb', '.obbbb', '..oooo']],
}
const W = 22, H = 24, OX = 3, OY = 8
/** 진화한 모습: tint 털에 섞는 색과 그늘, eye 눈빛, mark 이마 무늬, pal 곁에 떠 있는 것 */
const EVOS = {
  moon: { tint: ['#A9B4F0', '#6F78C8'], eye: '#C98A00', mark: ['.y', 'y.', '.y'], pal: ['.ooo.', 'oYyo.', 'oyo..', 'oyyoo', '.oooo'] },
  sun: { tint: ['#FFD98A', '#F0A24A'], mark: ['y.y', '.n.', 'y.y'], pal: ['..y..', '.oyo.', 'yyYyy', '.oyo.', '..y..'] },
  heart: { tint: ['#FFC4D6', '#F08AAE'], mark: ['h.h', 'hhh', '.h.'], pal: ['oo.oo', 'ohoho', 'ohhho', '.oho.', '..o..'] },
  sage: { tint: ['#BFE3D6', '#6FA99A'], eye: '#2F5D52', mark: ['.G.', 'G.G', '.G.'], pal: ['ooooo', 'ogwgo', 'ogwgo', 'ogwgo', 'ooooo'] },
  honey: { tint: ['#FFCF7A', '#C98A3C'], mark: ['nnn', '.n.', '...'], pal: ['.ooo.', 'ottto', 'onYno', 'onnno', '.ooo.'] },
  star: { tint: ['#8C82D8', '#4A3F8F'], eye: '#2A1F66', mark: ['.Y.', 'YwY', '.Y.'], pal: ['..o..', '.oYo.', 'oYwYo', '.oYo.', '..o..'] },
}
/** 재주에 따라 달라지는 펫. face: open·shut·happy / legs: 걷는 발 */
const SHELL = ['....oooooo....', '...oYwwwwYo...', '..oYwwwwwwYo..', '..owwppwwwwo..', '.oYwwppwwwwYo.', '.owwwwwwwBwwo.', 'oYwwwwwwBBBwYo', 'owwYYwwwwBwwwo', 'owwYYwwwwwwwwo', 'oYwwwwwwwppwYo', '.oYwBwwwwppYo.', '.ollwwwwwwwllo', '..olllllllllo.', '...ooooooooo..'], CRACK = [[], [[6, 4], [7, 5], [6, 6]], [[6, 4], [7, 5], [6, 6], [4, 6], [5, 7], [8, 6], [9, 5], [10, 4]]]
/** 알. n은 금이 간 정도(0~2) */
export const egg = n => { const c = cv(22, 22), g = c.getContext('2d'); put(g, SHELL, P, 4, 7); g.fillStyle = P.o; for (const [x, y] of CRACK[n]) g.fillRect(x + 4, y + 8, 1, 1); return c.toDataURL() }
/** 뒷모습: 얼굴과 배의 색을 지우고 등 색으로 덮는다. half면 머리는 앞모습 그대로(뒤돌아보기) */
function behind(A, half) { const e = A.rows.findIndex(r => r.includes('e')), a = A.rows[e].indexOf('e') - 1, b = A.rows[e].lastIndexOf('e') + 1, l = A.rows.findLastIndex(r => /[^.]/.test(r)); return A.rows.map((r, y) => half && y < A.neck ? r : [...r].map((q, x) => { if (q === '.') return q; if (q === 'o') return y >= e && y < l - 1 && x > a && x < b && r[x - 1] !== '.' && r[x + 1] !== '.' && A.rows[y - 1][x] !== '.' && A.rows[y + 1]?.[x] !== '.' ? 'b' : q; if (q === 'd') return y >= e - 1 && x > a && x < b ? 'b' : q; return q === 'm' || y < e - 1 && 'qQld'.includes(q) ? q : 'b' }).join('')) }
/** 자세. 4 바람에 귀 끝과 모자가 한 칸 밀린다 · 1 숨을 내쉰다(목 위가 한 칸 내려온다) · 2 발을 넣고 앉는다 · 3 둘 다. 다 그린 그림을 옮겨서 모자와 옷도 같이 움직인다 */
/** 몸매: 목 아래를 가운데에서 한 점씩 벌리거나(통통) 좁힌다(홀쭉). 테두리는 그대로 따라간다 */
function plump(c, y0, d, keep = 0, rows = 99) {
  const g = c.getContext('2d'), w = c.width, h = Math.min(rows, c.height - y0); if (h < 2) return; const I = g.getImageData(0, y0, w, h), p = I.data; let R = null; const cp = (y, to, from) => { for (let k = 0; k < 4; k++) p[(y * w + to) * 4 + k] = R[from * 4 + k] }
  // 가운데는 몸통의 첫 줄에서 잡는다(꼬리가 한쪽에 있어도 몸 가운데가 벌어지게)
  let a0 = 0, b0 = w - 1; while (a0 < w && !p[a0 * 4 + 3]) a0++; while (b0 > a0 && !p[b0 * 4 + 3]) b0--; if (b0 - a0 < 5) return; const m = a0 + b0 + 1 >> 1; let last = h - 1; while (last > 0 && !p.subarray(last * w * 4, (last + 1) * w * 4).some((v, i) => i % 4 === 3 && v)) last--
  for (let y = 0; y <= last - keep; y++) { R = p.slice(y * w * 4, (y + 1) * w * 4); let a = 0, b = w - 1; while (a < w && !R[a * 4 + 3]) a++; while (b > a && !R[b * 4 + 3]) b--; if (a >= w) continue
    if (d > 0) { if (a < 1 || b > w - 2 || b - a < 4) continue; /* 테두리(다리 사이 금)가 아니라 털을 한 점 늘린다 */ const dark = x => R[x * 4] * .3 + R[x * 4 + 1] * .59 + R[x * 4 + 2] * .11 < 80; /* 얼굴과 배 무늬가 안 밀리게 가장자리 바로 안쪽 털을 늘린다 */ let l = a + 1, r = b - 1; while (l < m - 1 && dark(l)) l++; while (r > m && dark(r)) r--; if (dark(l)) l = m - 1; if (dark(r)) r = m; if (l >= a) for (let x = a; x <= l; x++) cp(y, x - 1, x); if (r <= b) for (let x = b; x >= r; x--) cp(y, x + 1, x) }
    else { if (m - a < 3 || b - m < 2) continue; for (let x = m - 1; x > a; x--) cp(y, x, x - 1); for (let x = m; x < b; x++) cp(y, x, x + 1); for (const x of [a, b]) for (let k = 0; k < 4; k++) p[(y * w + x) * 4 + k] = 0 } }
  g.putImageData(I, 0, y0)
}
function posed(c, cut, pose, top = 0) {
  if (pose & 4 && top) { const g = c.getContext('2d'), q = cv(c.width, c.height); q.getContext('2d').drawImage(c, 0, 0); g.clearRect(0, 0, c.width, top); g.drawImage(q, 0, 0, c.width, top, -1, 0, c.width, top); pose &= 3 }
  if (!pose) return c.toDataURL(); const g = c.getContext('2d'), copy = () => { const q = cv(c.width, c.height); q.getContext('2d').drawImage(c, 0, 0); return q }
  if (pose & 2) { const w = c.width, d = g.getImageData(0, 0, w, c.height).data, on = (x, y) => d[(y * w + x) * 4 + 3] > 0; let l = c.height - 1; while (l > 0 && ![...Array(w).keys()].some(x => on(x, l))) l--; let a = 0, b = w - 1; while (a < b && !on(a, l)) a++; while (b > a && !on(b, l)) b--; const q = copy(); g.clearRect(0, 0, w, c.height); g.drawImage(q, 0, 0, w, l, 0, 1, w, l); g.fillStyle = '#2b1c2c'; g.fillRect(a, l, b - a + 1, 1); cut++ }
  if (pose & 1) { const q = copy(); g.clearRect(0, 0, c.width, cut + 1); g.drawImage(q, 0, 0, c.width, cut, 0, 1, c.width, cut) } return c.toDataURL()
}
export function pet(id, { look = null, mask = 0, sack = 0, gold = 0, face = 'open', legs = 0, coat = 0, mark = 0, collar = 0, tail = 0, hat = 'job', acc = 'none', suit = 'job', stage = 5, body = 0, pose = 0, rear = 0, evo = 'none', top = 'none', eye = 'none', back = 'none', hand = 'none', skin = 'none', aura = 'none', fur = null, ...dyes } = {}) {
  if (MOVED[acc] === 'eye') eye = acc, acc = 'none'; if (MOVED[acc] === 'back') back = acc, acc = 'none'
  const now = { hat, top, eye, acc, back, hand }, dy = (s, c) => tone(c, dyes['d' + s] ?? 0, PALE.includes(now[s])), dp = (s, own) => { const q = { ...P, L: P.t, ...own }; if (dyes['d' + s]) for (const i in q) if (i !== 'o') q[i] = dy(s, q[i]); return q }
  if (acc !== 'none') collar = gold = 0; else if (gold) collar = 0 // 목에는 하나만
  const kid = stage === 2, A0 = kid ? { ...ANIMALS[id], ...KIDS[id] } : ANIMALS[id], A = { ...A0, ...(COAT[coat] && { natural: COAT[coat][0], shade: COAT[coat][1] }), ...(fur && { natural: fur.b, shade: fur.d }), rows: marked(rear ? { ...A0, rows: behind(A0, rear === 2) } : A0, rear === 1 && mark === 6 ? 0 : mark) }, R1 = rear === 1, E0 = A0.rows, c = cv(W, H), g = c.getContext('2d'), pal = { o: '#2b1c2c', b: A.natural, d: A.shade, w: '#fff', m: mark !== 3 && (coat === 2 || !coat && A0.pale) ? '#D9C3A8' : mark === 3 ? (coat === 2 || !coat && A0.pale ? '#B9C2DC' : '#fff') : A.shade, p: '#F5A0B4', h: '#EE6A8A', q: A.q, Q: A.Q, l: A.l, x: A.x, y: A.y, z: A.z, e: coat === 8 ? '#FFF3C4' : A.eye ?? '#2b1c2c', k: '#F8A8A0', t: '#F3CDAA', u: mix(hex(A.natural), hex(A.shade), .5), i: mix(hex(A.natural), '#ffffff', .45), v: '#E4DCEB', n: A.nose ?? '#E88A3A' }
  if (mark === 8 || fur) { pal.m = mark === 8 ? fur?.m || '#D98E3F' : fur.m || pal.m; pal.M = fur?.M || '#4C484C' } if (fur) { if (mark === 3) pal.m = '#fff'; pal.e = fur.e || (fur.dark ? '#FFE48A' : A.eye ?? '#2b1c2c'); if (fur.w) pal.w = fur.w }
  const EV = !kid && stage > 1 ? EVOS[evo] : null; if (EV) { const T = EV.tint, a = mix(hex(pal.b), T[0], .76), b = mix(hex(pal.d), T[1], .76); Object.assign(pal, { b: a, d: b, u: mix(a, b, .5), i: mix(a, '#ffffff', .55), ...(EV.eye && { e: EV.eye }) }) }
  if (stage < 2) { sprout(id, stage, face, legs, A, put, g, pal); return posed(c, 17, pose) } if (kid) look = null, mask = sack = gold = 0
  if (AURA[aura]) for (const [ax, ay, k] of AURA[aura].st) put(g, BITS[k], P, ax, ay) // 효과는 몸 뒤에 찍는다
  const FX = !kid && A0.fx, fxs = L => { for (const [fx, fy, R] of L) put(g, R, pal, OX + fx, OY + fy) }; if (FX && !rear) fxs(FX.back(tail)) /* 신화 펫: 몸 밖으로 나가는 갈기·날개·꼬리는 몸 뒤에, 뿔·수염·구름은 몸 앞에 덧그린다. tail(0·1)이 날갯짓의 두 장면이다 */; const ey = E0.map((r, i) => r.includes('e') ? i : -1).filter(i => i >= 0)
  const under = E0[ey[0]][E0[ey[0]].indexOf('e') + 1], tailArt = () => { const [y0, ...t0] = kid ? KTAIL[id] : TAIL[id] ?? TAIL[TAIL2[id]] ?? TAIL2[id], cut = rear === 2 ? Math.max(0, A.neck - y0) : 0, y = y0 + cut, t = t0.map(q => q.slice(cut)); put(g, t[tail], pal, rear ? OX + Math.floor(mid(A.rows[A.neck + 1])) - 3 : kid ? 2 : 0, OY + y - (sack && !rear ? 4 : 0)) }; if (!rear) tailArt()
  const cape = () => { for (let y = A.neck; y < 15; y++) { const r = A.rows[A.neck], a = r.search(/[^.]/), b = r.length - [...r].reverse().join('').search(/[^.]/), q = 1 + (y - A.neck >> 1); g.fillStyle = P.o; g.fillRect(OX + a - q - 1, OY + y, b - a + 2 * q + 2, 1); g.fillStyle = dy('back', y === 14 ? P.R : P.r); g.fillRect(OX + a - q, OY + y, b - a + 2 * q, 1) } }; if (back === 'cape' && !rear) cape()
  const wings = () => { const w = BACK[back] ?? ['.ooo..', 'owwwoo', 'owwwww', '.oSwww', '..oSww', '...ooo'], y = OY + A.neck - (back === 'pack' ? 1 : 3), p = dp('back'); const m = OX + Math.floor(mid(A.rows[A.neck + 1])); putL(g, w, p, rear ? m - 5 : 0, y + (rear ? 1 : 0)); putL(g, w.map(r => [...r].reverse().join('')), p, rear ? m + 1 : 16, y + (rear ? 1 : 0)) }, worn1 = back === 'wings' || BACK[back]; if (worn1 && !rear) wings()
  if (sack) put(g, ['..oo..', '.otto.', 'ollllo', 'olllto', 'olltto', '.oooo.'], P, 0, OY + 7)
  const rows = A.rows.map((r, i) => face !== 'open' && face !== 'wide' && i === ey[0] ? r.replaceAll('e', under) : r)
  if (legs) { const n = rows.length, l = rows.findLastIndex(r => /[^.]/.test(r)), r = rows[l], m = r.length >> 1; const q = rows[l - 1], e = '.'.repeat(n); if (legs === 1) { rows[l] = r.slice(0, m) + e.slice(m); rows[l - 1] = q.slice(0, m) + r.slice(m) } else { rows[l] = e.slice(0, m) + r.slice(m); rows[l - 1] = r.slice(0, m) + q.slice(m) } }
  put(g, light(rows, A.head, A.neck), pal, OX, OY); if (FX) fxs(rear ? [...FX.back(tail), ...(FX.rear?.(tail) ?? [])] : FX.front(tail)); if (TOP[top]) { dress(g, { ...A, rows }, TOP[top], c => dy('top', c), 2, rear, TOPX[top]); if (TOPX[top]?.hood) hood(g, A, dy('top', TOPX[top].hood)) } else if (suit === 'job' && SUITS[look]) dress(g, A, SUITS[look], undefined, 1, rear)
  if (rear) { tailArt(); if (back === 'cape') cape(); if (worn1) wings() }
  if (back === 'pack' && !rear) { const m = Math.floor(mid(A.rows[A.neck + 1])); g.fillStyle = dy('back', P.R); for (const q of [-3, 3]) g.fillRect(OX + m + q, OY + A.neck, 1, 2) }
  const ex = [...E0[ey[0]]].map((q, i) => q === 'e' ? i : -1).filter(i => i >= 0)
  if (mask) { const r = A.rows[ey[0]], a = r.search(/[^.]/) + 1, b = r.length - [...r].reverse().join('').search(/[^.]/) - 1; g.fillStyle = '#5B5596'; g.fillRect(OX + a, OY + ey[0], b - a, ey[1] - ey[0] + 1); for (const x of ex) { g.fillStyle = '#fff'; if (R1) break; if (face === 'open' || face === 'wide') g.fillRect(OX + x, OY + ey[0], 1, 2); else if (face === 'happy') { g.fillRect(OX + x, OY + ey[0], 1, 1); g.fillRect(OX + x - 1, OY + ey[1], 1, 1); g.fillRect(OX + x + 1, OY + ey[1], 1, 1) } else if (face === 'sleepy') { g.fillRect(OX + x - 1, OY + ey[0], 3, 1); g.fillRect(OX + x + 1, OY + ey[1], 1, 1) } else g.fillRect(OX + x - 1, OY + ey[1], 3, 1) } }
  else if (face !== 'open' && !R1) for (const x of ex) { /* 놀란 눈: 한 점 더 길다 · 윙크: 한쪽만 뜬다 · 힘주는 눈: 바깥이 올라간 빗금 */ if (face === 'wide') { g.fillStyle = pal.e; g.fillRect(OX + x, OY + ey[0] - 1, 1, 1); continue } if (face === 'wink' && x === ex[0]) { g.fillStyle = pal.e; g.fillRect(OX + x, OY + ey[0], 1, 1); continue } if (face === 'strain') { g.fillStyle = pal.e; g.fillRect(OX + x + (x === Math.min(...ex) ? -1 : 1), OY + ey[0], 1, 1); continue } if (face === 'sleepy') { g.fillStyle = pal.e; g.fillRect(OX + x - 1, OY + ey[0], 3, 1); g.fillRect(OX + x + 1, OY + ey[1], 1, 1); continue } /* 반쯤 감은 눈: 위는 눈꺼풀, 아래는 옆을 보는 한 점. 가운데에 찍으면 「ㅜㅜ」(우는 얼굴)로 읽힌다 */ g.fillStyle = pal.e; g.fillRect(OX + x - 1, OY + ey[1], 3, 1); if (face === 'happy' || face === 'wink') { g.fillStyle = pal[under]; g.fillRect(OX + x - 1, OY + ey[1], 3, 1); g.fillStyle = pal.e; g.fillRect(OX + x, OY + ey[0], 1, 1); g.fillRect(OX + x - 1, OY + ey[1], 1, 1); g.fillRect(OX + x + 1, OY + ey[1], 1, 1) } }
  if (R1) skin = eye = 'none'
  if (skin !== 'none') { const l = Math.min(...ex), r = Math.max(...ex), y = OY + ey[1] + 1, S = SKIN[skin], q = { h: '#EE6A8A', T: '#9A5F38', y: '#F6C945' }; if (S) { const n = S[0].length; put(g, S, q, OX + l - 1 - (n > 2), y); put(g, S, q, OX + r + 1 - (n > 2), y) } else if (skin === 'plaster') put(g, ['.n.', 'nwn', '.n.'], { n: '#E8B07A', w: '#FFF1DA' }, OX + r - 1, y - 3 + 3); else if (skin === 'tear') put(g, ['b', 'B'], { b: '#8CC4E8', B: '#5DA9DC' }, OX + l, y); else if (skin === 'stache') put(g, ['.tt.tt.', 't..t..t'], { t: '#5a3a26' }, OX + Math.floor((l + r) / 2) - 3, y + (id === 'chick' ? 2 : 1)) }
  const worn = TOP[top] || suit === 'job' && SUITS[look]; if (collar && worn) { if (!rear) { g.fillStyle = '#F6C945'; g.fillRect(OX + Math.floor(mid(A.rows[A.neck])), OY + A.neck, 1, 1) } } else if (collar) { const n = A.neck, r = A.rows[n], a = r.search(/[^.]/) + 1, b = r.length - [...r].reverse().join('').search(/[^.]/) - 1; g.fillStyle = BAND[collar]; g.fillRect(OX + a, OY + n, b - a, 1); if (rear) ; else if (id === 'maltese') put(g, ['s.s', 'sss', '.s.'], { s: '#9fa3b8' }, OX + Math.floor(mid(r)) - 1, OY + n + 1); else { g.fillStyle = '#F6C945'; g.fillRect(OX + Math.floor(mid(r)), OY + n, 1, 2) } }
  if (gold && !rear) { const n = A.neck, r = A.rows[n], a = r.search(/[^.]/) + 1, b = r.length - [...r].reverse().join('').search(/[^.]/) - 1; const x = OX + Math.floor(mid(r)) - 1; if (!collar) { g.fillStyle = '#D9483F'; g.fillRect(OX + a, OY + n, b - a, 1) } put(g, ['oYo', 'yYy', 'oyo'], { o: '#8a5a12', y: '#F6C945', Y: '#fff3b0' }, x, OY + n) }
  if (acc === 'scarf' || acc === 'bow' && !rear) { const n = A.neck, r = A.rows[n], a = r.search(/[^.]/) + 1, b = r.length - [...r].reverse().join('').search(/[^.]/) - 1, m = OX + Math.floor(mid(r)); if (acc === 'bow') put(g, ['oo.oo', 'orRro', 'oo.oo'], dp('acc'), m - 2, OY + n - 1); else { for (let i = a; i < b; i++) for (const j of [0, 1]) { g.fillStyle = (i + j >> 1) % 2 ? P.w : dy('acc', P.r); g.fillRect(OX + i, OY + n - 1 + j, 1, 1) } if (!rear) put(g, ['rrw', 'wrr', 'rwr'], dp('acc'), m + 2, OY + n + 1) } }
  if (NECK[acc]) { const [bd, art, dn] = NECK[acc], n = A.neck, r = A.rows[n], a = r.search(/[^.]/) + 1, b = r.length - [...r].reverse().join('').search(/[^.]/) - 1; for (let i = a; i < b; i++) { g.fillStyle = dy('acc', bd[(i - a) % bd.length]); g.fillRect(OX + i, OY + n, 1, 1) } if (!rear) put(g, art, dp('acc'), OX + Math.floor(mid(r)) - (art[0].length >> 1), OY + n + dn) }
  if (EYES[eye]) { const p = dp('eye'), [l, r] = [Math.min(...ex), Math.max(...ex)]; g.fillStyle = p.R; g.fillRect(OX + l + 2, OY + ey[0], r - l - 3, 1); for (const x of ex) put(g, EYES[eye], p, OX + x - 1, OY + ey[0] - 1) }
  if (eye === 'patch') { const x = Math.max(...ex), r = A.rows[ey[0] - 1], a = r.search(/[^.]/) + 1, b = r.length - [...r].reverse().join('').search(/[^.]/) - 1; g.fillStyle = dy('eye', '#4a4258'); g.fillRect(OX + a, OY + ey[0] - 1, b - a, 1); g.fillRect(OX + x - 1, OY + ey[0], 3, 2); g.fillRect(OX + x, OY + ey[1] + 1, 1, 1) }
  if (eye === 'mono') { const x = OX + Math.max(...ex), y = OY + ey[0]; g.fillStyle = dy('eye', '#D9A21E'); g.fillRect(x - 1, y - 1, 3, 1); g.fillRect(x - 1, y + 2, 3, 1); g.fillRect(x - 2, y, 1, 2); g.fillRect(x + 2, y, 1, 5) }
  if (eye === 'glasses' || eye === 'shades') { const y = OY + ey[0], [l, r] = [Math.min(...ex), Math.max(...ex)]; g.fillStyle = '#3b3350'; g.fillRect(OX + l + 2, y, r - l - 3, 1); for (const x of ex) if (eye === 'shades') { g.fillStyle = dyes.deye ? dy('eye', '#9a4a42') : '#2f2838'; g.fillRect(OX + x - 1, y - 1, 3, 3); g.fillStyle = '#8CC4E8'; g.fillRect(OX + x - 1, y - 1, 1, 1) } else { g.fillStyle = dy('eye', '#7A4A24'); g.fillRect(OX + x - 1, y - 2, 3, 1); g.fillRect(OX + x - 1, y + 3, 3, 1); g.fillRect(OX + x - 2, y - 1, 1, 4); g.fillRect(OX + x + 2, y - 1, 1, 4) } }
  if (EV) { if (!R1) put(g, EV.mark, { ...P, h: '#EE6A8A' }, OX + Math.round(mid(A.rows[A.head + 1])) - (EV.mark[0].length >> 1), OY + A.head + 1); put(g, EV.pal, { ...P, h: '#EE6A8A' }, W - 5, 5 + (legs === 1 || pose & 1 ? 1 : 0)) }
  const cap = hat === 'job' ? HAT[look] ?? (id === 'maltese' ? HATS.clips : id === 'capybara' && !kid && HATS.mandarin) : HATS[hat] ?? HAT2[hat] ?? HAT3[hat]; if (cap) { const [h, up, own] = cap; if (id === 'rabbit') { g.clearRect(0, 0, W, OY + A.head); const rise = Math.min(3, look === 'garden' && hat === 'job' || ['halo', 'clips', 'phones', 'wreath', 'ribbon', 'bloom', 'sproutpin', 'tiara'].includes(hat) ? 0 : up - 1 - (up < 5)), ears = A.rows.slice(0, A.head); put(g, [...ears, ...Array(Math.max(0, rise)).fill(ears.at(-1))], pal, OX, OY - rise) } putL(g, h, hat === 'job' ? { ...P, L: P.t, ...own } : dp('hat', own), OX + Math.round(mid(A.rows[A.head]) - h[0].length / 2), OY + A.head - up); if (!A.flop && id !== 'rabbit') put(g, A.rows.slice(0, A.head), pal, OX, OY) }
  if (HAND[hand]) { const [h, dn] = HAND[hand], r = A.rows[A.neck + 1], b = r.length - [...r].reverse().join('').search(/[^.]/); putL(g, h, dp('hand'), Math.min(W - h[0].length, OX + b - 1), OY + A.neck + dn) } else if (suit === 'job' && !TOP[top] && HELD[look]) { const [h, dy, own] = HELD[look], r = A.rows[A.neck + 1], b = r.length - [...r].reverse().join('').search(/[^.]/); put(g, h, { ...P, ...own }, Math.min(W - h[0].length, OX + b - 1), OY + A.neck + dy) }
  if (look === 'pirate' && !mask && !R1) { const x = OX + Math.max(...ex), y = OY + ey[0]; g.fillStyle = '#2b1c2c'; g.fillRect(x - 1, y, 3, 2) }
  if (body > 0 && stage !== 2) { /* 볼부터 발까지 한 점, 턱 아래 배는 한 점 더 */ const n = OY + A.neck + 1; plump(c, OY + Math.round((A.head + A.neck) / 2) - 1, 1, 0); plump(c, n - 1, 1, 1) } else if (body < 0 && stage !== 2) { plump(c, OY + A.neck, -1, 1); plump(c, OY + A.neck + 2, -1, 1) }
  return posed(c, OY + A.neck, pose, OY + A.head)
}
/** 옷은 목 아래 몸에 칠한다. 발은 그대로 둔다. X.wide(y, h)가 n이면 그 줄은 옷이 몸보다 n점 넓다(퍼지는 치마, 두꺼운 패딩, 어깨를 덮는 깃). X.long이면 다리까지 덮는다(바지, 장화. 그때 y는 h). 오른쪽 끝과 맨 아랫줄은 그늘이다 */
function dress(g, A, f, dy = c => c, min = 1, rear = 0, X = {}) {
  const R = A.rows, last = R.findLastIndex(r => /[^.]/.test(r)) - 2, m = Math.floor(mid(R[A.neck + 1])), h = Math.max(min, last - A.neck + 1), y0 = last - h + 1, ext = r => [r.search(/[^.]/), r.length - 1 - [...r].reverse().join('').search(/[^.]/)], dot = (x, y, c) => { g.fillStyle = c; g.fillRect(OX + x, OY + y0 + y, 1, 1) }
  const wd = y => y >= 0 && y < h ? X.wide?.(y, h) | 0 : 0, span = y => { const r = R[y0 + y]; if (!r || !/[^.]/.test(r)) return null; const [a, b] = ext(r), n = wd(y); return [a - n, b + n] }
  for (let y = 0; y < h + (X.long ? 1 : 0); y++) { const r = R[y0 + y], [a, b] = ext(r), e = Math.min(m - a, b - m) - 1, n = wd(y), cloth = x => n && (x > a - n && x <= a || x >= b && x < b + n) || x > a && x < b && r[x] !== 'o' && r[x] !== '.'
    for (let x = a - n; x <= b + n; x++) if (cloth(x)) { const u = x - m; let c = f(rear && Math.abs(u) < 3 ? (u < 0 ? -3 : 3) : u, y, h, e); if (!c) continue; c = dy(c); dot(x, y, !cloth(x + 1) || y === h - 1 && !n ? DK(c) : c) }
    if (n) { dot(a - n, y, '#2b1c2c'); dot(b + n, y, '#2b1c2c'); for (const [to, d] of [[y + 1, 1], [y - 1, -1]]) { const s = span(to); for (let x = a - n + 1; x < b + n; x++) if ((x <= a || x >= b) && !(s && x >= s[0] && x <= s[1])) dot(x, y + d, '#2b1c2c') } } }
}
/** 모자 달린 옷: 머리 위 두 줄과 얼굴 양옆 한 점씩을 옷감으로 덮는다. 귀는 밖으로 나온다 */
function hood(g, A, c) {
  const R = A.rows, fur = q => q && !'.oew'.includes(q), dot = (x, y, k) => { g.fillStyle = k; g.fillRect(OX + x, OY + y, 1, 1) }; let top = A.head; while (top < A.neck - 3 && [...R[top]].filter(fur).length < 5) top++
  for (let y = top; y < A.neck; y++) { const r = R[y], a = r.search(/[^.]/), b = r.length - 1 - [...r].reverse().join('').search(/[^.]/); if (y < top + 2) { for (let x = a + 1; x < b; x++) if (fur(r[x])) dot(x, y, y === top ? LT(c) : x === b - 1 ? DK(c) : c) } else { if (fur(r[a + 1])) dot(a + 1, y, c); if (fur(r[b - 1])) dot(b - 1, y, DK(c)) } }
}

export const tools = { ...Object.fromEntries(Object.entries(TOOL2).map(([k, r]) => [k, bake(r, { ...P, a: '#C9BDF2' })])), pick: bake(PICK), can: bake(['...oooo.....','..o....o....','..oooooo..oo','.oBBBBBBooSo','.oBwBBBbbSo.','.oBBBBBbbo..','.obbbbbbo...','..oooooo....']), ladle: bake(['..........oo','.........oTo','........oTo.','.......oTo..','......oTo...','.oooooTo....','.oSSSSo.....','..oSSo......','...oo.......']) }
// 작은 일에 나오는 손님들
export const minis = {
  diary: bake(['.oooooooooo.', 'orrrRrrrrrro', 'orrrRwwwwwro', 'orrrRwooowro', 'orrrRwwwwwro', 'orrrRrrrrrro', 'orrrRrrrrrro', 'orrrRrrrrrro', 'owwwwwwwwwwo', '.oooooooooo.']),
  butterfly: bake(['.oo.....oo.', 'opnoo.oonpo', 'opnnpopnnpo', '.opnnonnpo.', '..oppopp o.'.replace(' ', ''), '.opnpopnpo.', '.oppo.oppo.', '..oo...oo..']),
  ladybug: bake(['...oooo...', '..okkkko..', '.orrkrrro.', 'orkrkrkrro', 'orrrkrrrro', 'orkrkrkrro', '.orrkrrro.', '..oooooo..']),
  bird: bake(['....oooo..', '...oBBBBo.', '..oBBoBBno', '.oBBBBBBnn', 'obBBBBBBo.', 'obbBBwwBo.', '.obbwwwo..', '..ooooo...', '...n.n....']),
  snail: bake(['....oooo....', '...ottTto...', '..otToToto.o', '..otTtTtoo.o', '..ottTttolol', '.oollllllllo', 'olllllllllo.', '.ooooooooo..']),
  plane: bake(['oo........', 'owoo......', 'owwwoo....', '.owwwwoo..', '.oSwwwwwoo', '..oSSwwwwo', '..owSSooo.', '...oo.....']),
  star: bake(['.....o.....', '....oYo....', '....oYo....', 'ooooyYyoooo', 'oyYYYYYyyo.', '.oyYYYyyo..', '..oyYyyo...', '..oyyoyyo..', '.oyo...oyo.', '.oo.....oo.']),
  note: bake(['...ooooooo', '...oyyyyyo', '...oyoooyo', '...oyo.oyo', '...oyo.oyo', '.oooyo.oyo', 'oyyyoooooyo'.slice(0, 10), 'oyyyoyyyyo', '.ooo.oooo.']),
  letter: bake(['oooooooooooo', 'oSwwwwwwwwSo', 'owSwwwwwwSwo', 'owwSwwwwSwwo', 'owwwSrrSwwwo', 'owwwwrrwwwwo', 'owwwwwwwwwwo', 'oooooooooooo']),
}

/** 아래 줄 단추 그림 (10×10) */
export const tabs = Object.fromEntries(Object.entries({
  all: ['oooo..oooo', 'orro..oyyo', 'orro..oyyo', 'oooo..oooo', '..........', '..........', 'oooo..oooo', 'obbo..oggo', 'obbo..oggo', 'oooo..oooo'],
  go: ['....oo....', '....oo....', 'ooooooooo.', 'oyyyyyyyyo', 'ooooooooo.', '.ooooooooo', 'oyyyyyyyyo', '.ooooooooo', '....oo....', '...oooo...'],
  turn: ['..oooo....', '.oYYYYoo..', 'oYYooYYo.o', 'oYo..oYYoo', 'oYo...oYYo', '.o...oYYYo', 'o....ooooo', 'oYooooYYo.', '.oYYYYYo..', '..ooooo...'],
  zoom: ['..oooo....', '.oBBBBo...', 'oBBwBBBo..', 'oBwBBBBo..', 'oBBBBBBo..', 'oBBBBBBo..', '.oBBBBoo..', '..ooooSSo.', '......oSSo', '.......oo.'],
  cam: ['..........', '..oooo....', 'oooSSooooo', 'oSSSSSSSyo', 'oSSSooSSSo', 'oSSowboSSo', 'oSSobboSSo', 'osssoossso', 'oooooooooo', '..........'],
  pet: ['..NN..NN..', '..NN..NN..', '..NN..NN..', 'NN......NN', 'NN..NN..NN', 'NN.NNNN.NN', '..NNNNNN..', '.NNNNNNNN.', '.NNNNNNNN.', '..NN..NN..'],
  job: ['..........', '...o......', '...oo.....', '.oooooooo.', 'oSSSSSSSSo', 'oSoSSSrSSo', 'oooSSSSySo', 'oSoSooSSSo', 'osso..osso', '.oo....oo.'],
  book: ['.oooooooo.', 'orrrrrrrwo', 'orYYYYrrwo', 'orYrrYrrwo', 'orYYYYrrwo', 'orrrrrrrwo', 'orrrrrrrwo', 'oRRRRRRRwo', 'oRwwwwwwwo', '.oooooooo.'],
  deco: ['.ooo..ooo.', 'oBBBooBBBo', 'oBBBBBBBBo', 'ooBBBBBBoo', '.oBBYYBBo.', '.oBBYYBBo.', '.oBBBBBBo.', '.oBBBBBBo.', '.obbbbbbo.', '.oooooooo.'],
  pals: ['..oo..oo..', '.oppoorro.', 'opwpprrrro', 'opwpprrrro', 'opppprrrro', '.oppprrro.', '..opprro..', '...oproo..', '....oo....', '..........'],
  memo: ['.oooooooo.', '.oYYYYYYo.', '.oYooooYo.', '.oYYYYYYo.', '.oYooooYo.', '.oYYYYYYo.', '.oYoooYYo.', '.oYYYYyyo.', '.oYYYYyo..', '.oooooo...'],
  set: ['...oooo...', '.oooSSooo.', '.oSSSSSSo.', 'ooSSooSSoo', 'oSSo..oSSo', 'osso..osso', 'oossooSsoo', '.osssssso.', '.ooossooo.', '...oooo...']
}).map(([k, v]) => [k, bake(v)]))

/** 털색 하나씩 고르기: 지금 털색을 시작 색으로 바꿔 준다 */
export const lumOf = c => [1, 3, 5].reduce((s, i, k) => s + parseInt(c.slice(i, i + 2), 16) * [.3, .59, .11][k], 0), shadeOf = c => mix(c, lumOf(c) > 225 ? '#b09a88' : '#3a1c18', lumOf(c) > 225 ? .24 : .22)
export const furNow = (id, l) => { const A = ANIMALS[id], C = COAT[l.coat], b = hex(C?.[0] ?? A.natural).toLowerCase(), d = hex(C?.[1] ?? A.shade).toLowerCase(); return { b, d, m: l.mark === 8 ? '#d98e3f' : l.mark === 3 ? '#ffffff' : d, M: '#4c484c', w: '', e: '', dark: 0 } }
/** 일렁이는 모닥불 그림 아홉 장을 가로로 이은 것 */
export const fireRow = bake(FIRE[0].map((_, y) => FIRE.map(f => f[y]).join('')))
