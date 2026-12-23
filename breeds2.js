// 품종 둘째 묶음. 몸을 몇 개 더 그리고 나머지는 색과 무늬로 나눈다.
import { sit } from './grow.js'; import { add, B } from './breeds.js'
const N = '#4a2c2a', dog = n => ({ nose: N, ...n }), A = Math.abs
const BULLY = { head: 3, neck: 11, rows: ['................', '.ooo.......ooo..', '.obbo.....obbo..', '.obpoooooooppbo.'.replace('pp', 'p').padEnd(16, '.'), '.obbbbbbbbbbbo..', 'obbbbbbbbbbbbbo.', 'obbebbbbbbbebbo.', 'obbebbqqqbbebbo.', 'obbbbqnnnqbbbbo.', 'obbbqqqnqqqbbbo.', '.obbqqqqqqqbbo..', 'obbbbwwwwwbbbbo.', 'obbbwwwwwwwbbbo.', 'obbbwwwwwwwbbbo.', '.obbo.....obbo..', '..oo.......oo...'] }
const KBULLY = { head: 6, neck: 13, rows: sit(4, ['oo.......oo', 'obo.....obo', 'obpooooopbo', 'obbbbbbbbbo', 'obbbbbbbbbo', 'obebbbbbebo', 'obebqqqbebo', 'obbqqnqqbbo', '.obbqqqbbo.', 'obbwwwwwbbo', 'obbwwwwwbbo', '.oo.....oo.']) }
const BEARD = { head: 3, neck: 11, rows: ['................', '...oo.....oo....', '..obbo...obbo...', '.oobbboooobbboo.'.slice(0, 15) + '.', 'obdbbbbbbbbbdbo.', 'obbwwwbbbwwwbbo.', 'obbbebbbbbebbbo.', 'obbbebbbbbebbbo.', '.owwwwnnnwwwwo..', '.owwwwwnwwwwwo..', '.owwwwwwwwwwwo..', '..owwwwwwwwwo...', '.obbwwwwwwwbbo..', '.obbbwwwwwbbbo..', '..owwo...owwo...', '...oo.....oo....'] }
const KBEARD = { head: 6, neck: 13, rows: sit(4, ['.oo.....oo.', 'obbo...obbo', 'obbbooobbbo', 'obbbbbbbbbo', 'obwwbbbwwbo', 'obebbbbbebo', 'obebbbbbebo', 'owwwwnwwwwo', '.owwwwwwwo.', '..owwwwwo..', '..obwwwbo..', '...oo.oo...']) }
const SHAG = { head: 1, neck: 11, rows: ['................', '...ooooooooo....', '..obbbbdbbbbo...', '.obbdbbdbbdbbo..', 'obddbbbdbbbddbo.', 'obddbbbdbbbddbo.', 'odddebbbbbedddo.', 'odddebbbbbedddo.', 'oddbbbnnnbbbddo.', 'oddbwwwnwwwbddo.', 'odbbdwwwwwdbbdo.', '.obbbdbbbdbbbo..', '.obdbbbbbbbdbo..', '.obdbdbbbdbdbo..', '.obbdbo.obdbbo..', '..oooo...oooo...'] }
const KSHAG = { head: 5, neck: 13, rows: sit(4, ['..ooooooo..', '.obbbdbbbo.', 'obbdbdbdbbo', 'oddbbdbbddo', 'oddbbbbbddo', 'oddebbbeddo', 'oddebbbeddo', 'odbwwnwwbdo', '.obbwwwbbo.', '.obdbbbdbo.', '.obdbdbdbo.', '..ooo.ooo..']) }
const FOLD = { head: 3, neck: 11, rows: ['................', '................', '..ooooooooooo...', '.odbbbbbbbbbdo..', 'oddobbbbbbboddo.', 'oddobbbbbbboddo.', 'obobebbbbbebobo.', 'obbbebbbbbebbbo.', 'obkkbbpppbbkkbo.', 'obbbwwwpwwwbbbo.', '.obbbwwwwwbbbo..', '..obbbbbbbbbo...', '.obbbwwwwwbbbo..', '.obbbwwwwwbbbo..', '..obbo...obbo...', '...oo.....oo....'] }
const KFOLD = { head: 6, neck: 13, rows: sit(5, ['..ooooooo..', '.odbbbbbdo.', 'oddobbboddo', 'obobbbbbobo', 'obebbbbbebo', 'obebbbbbebo', 'obkbwpwbkbo', '.obbwwwbbo.', '..obbbbbo..', '..obwwwbo..', '...oo.oo...']) }
const ROUND = { head: 3, neck: 11, rows: ['................', '..ooo.....ooo...', '.obbbo...obbbo..', '.obpbooooobpbo..', '.obbbbbbbbbbbo..', 'obbbbbbbbbbbbbo.', 'obbqebbbbbeqbbo.', 'obqqebbbbbeqqbo.', 'obbqwwnnnwwqbbo.', 'obbwwwwnwwwwbbo.', '.obbwwwwwwwbbo..', '..obbbbbbbbbo...', '.oQbbwwwwwbbQo..', '.oQbbwwwwwbbQo..', '..oQQo...oQQo...', '...oo.....oo....'] }
const KROUND = { head: 6, neck: 13, rows: sit(4, ['.oo.....oo.', 'obbo...obbo', 'obpbooobpbo', 'obbbbbbbbbo', 'obbbbbbbbbo', 'obqebbbeqbo', 'obqebbbeqbo', 'obwwwnwwwbo', '.obwwwwwbo.', '..oQbbbQo..', '..oQwwwQo..', '...oo.oo...']) }
const OWL = { head: 2, neck: 11, rows: ['................', '.oo.........oo..', '.obooooooooobo..', '.obbbbbbbbbbbo..', 'obbwwwwbwwwwbbo.', 'obwwwwwwwwwwwbo.', 'obwwewwwwwewwbo.', 'obwwewwnwwewwbo.', 'obbwwwnnnwwwbbo.', 'odbbwwwnwwwbbdo.', 'oddbbbbbbbbbddo.', 'oddbwdwdwdwbddo.', 'oddbdwdwdwdbddo.', '.odbwdwdwdwbdo..', '..obbbbbbbbbo...', '...onno.onno....'] }
const KOWL = { head: 5, neck: 13, rows: sit(4, ['oo.......oo', 'obooooooobo', 'obbbbbbbbbo', 'obwwwbwwwbo', 'obwwwwwwwbo', 'obewwwwwebo', 'obewwnwwebo', 'obwwnnnwwbo', 'odbbbbbbbdo', 'odbwdwdwbdo', '.obdwdwdbo.', '..onn.nno..']) }
const TURTLE = { head: 2, neck: 10, rows: ['................', '................', '....ooooooo.....', '...obbbbbbbo....', '..obbbbbbbbbo...', '..obbbbbbbbbo...', '..obebbbbbebo...', '..obebbbbbebo...', '..okkbbnbbkko...', '...obbbbbbbo....', '.ooQQQQQQQQQoo..', 'oQqqQqqqqqQqqQo.', 'oQqqQqqqqqQqqQo.', 'oQQQQqqqqqQQQQo.', '.obboooooooobbo.'.slice(0, 15) + '.', '..oo.......oo...'] }
const KTURTLE = { head: 5, neck: 12, rows: sit(5, ['..ooooooo..', '.obbbbbbbo.', '.obbbbbbbo.', '.obbbbbbbo.', '.oebbbbbeo.', '.oebbbbbeo.', '.okkbnbkko.', '.oobbbbboo.', 'oQqqQqQqqQo', 'oQQQqqqQQQo', '.obo...obo.']) }
const spot = k => (u, v, q) => q === 'b' && (v < 0 || v > 3 || A(u) > 4) && v % 2 === 0 && (u + 40 + v / 2 * 3) % 5 < 2 ? k : q
const socks = (u, v, q) => q === 'b' && (v > 7 || A(u) < 2 && v < 3 && v > -4 || v === 5 && A(u) < 5) ? 'w' : q
const C = [5, 'cat'], BUSH = [5, ['.ooo..', 'obbbo.', 'odbbbo', 'obdbbo', 'obbdbo', '.obbbb', '..oooo'], ['......', '.oooo.', 'obbbbo', 'odbbbb', 'obddbb', '.obbbb', '..oooo']], RING = [4, ['.ooo..', 'oqqqo.', 'obbbo.', 'oqqqo.', '.obbbo', '.oqqqb', '..oooo'], ['......', '.oooo.', 'oqqbbo', 'obqqbb', 'oqbqqb', '.oqbbb', '..oooo']], KBUSH = [9, ['.ooo..', 'obbbo.', 'odbbo.', '.obbbo', '..oooo'], ['......', '.oooo.', 'odbbbo', '.obbbb', '..oooo']]
// ── 강아지 ──
add('dachs', 'dog', dog({ natural: '#A5623A', shade: '#6F3D24', flop: 1, q: '#E0A46A' }), 'dog', null, 'dog', (u, v, q) => q === 'b' && (v === -1 && (A(u) === 3 || A(u) === 4) || v > 1 && v < 5 && A(u) < 4 || v > 8) ? 'q' : q)
add('chihuahua', 'spitz', dog({ natural: '#F0CFA2', shade: '#C99A66' }), B.STUB, B.STUB, 'fox', (u, v, q) => q === 'w' && v < 5 ? 'b' : q)
add('pug', BULLY, dog({ kid: KBULLY, natural: '#EBCFA5', shade: '#BD9468', q: '#5b4640', nose: '#2b1c2c' }), B.CURL, B.KCURL, 'hamster')
add('frenchie', BULLY, dog({ kid: KBULLY, natural: '#6D6A7C', shade: '#4d4a5c', q: '#F6EFE6' }), B.STUB, B.STUB, 'cat')
add('bulldog', BULLY, dog({ kid: KBULLY, natural: '#FFF6EA', shade: '#DDBE98', pale: 1, q: '#F7DDC4', Q: '#C98A52' }), B.STUB, B.STUB, 'dog', (u, v, q) => q === 'b' && u > 1 && v < 3 && v > -4 ? 'Q' : q)
add('schnauzer', BEARD, dog({ kid: KBEARD, natural: '#8B8E9B', shade: '#646775' }), B.STUB, B.STUB, 'dog')
add('westie', BEARD, dog({ kid: KBEARD, natural: '#FBF6EE', shade: '#DDD2C2', pale: 1 }), B.STUB, B.STUB, 'cat')
add('yorkie', SHAG, dog({ kid: KSHAG, natural: '#D79A5B', shade: '#6C6F84', flop: 1 }), B.STUB, B.STUB, 'cat')
add('shihtzu', SHAG, dog({ kid: KSHAG, natural: '#FFFBF4', shade: '#C99463', flop: 1, pale: 1 }), B.PUFF, B.KPUFF, 'dog')
add('sapsal', SHAG, dog({ kid: KSHAG, natural: '#8397A8', shade: '#61748A', flop: 1 }), B.FLUFF, B.KPUFF, 'dog')
add('collie', 'dog', dog({ natural: '#4B4760', shade: '#35324A', flop: 1 }), 'dog', null, 'dog', (u, v, q) => q === 'b' && (A(u) < 2 && v < 5 || v > 1 && v < 6 && A(u) < 4 || v > 8) ? 'w' : q)
add('samoyed', 'pome', dog({ natural: '#FFFDF8', shade: '#E3DCD6', pale: 1 }), B.FLUFF, B.KPUFF, 'cat')
add('dalmatian', 'dog', dog({ natural: '#FFFDF8', shade: '#4a4356', flop: 1, pale: 1 }), 'dog', null, 'dog', (u, v, q) => (q === 'b' || q === 'w') && [[-1, -4], [-1, -3], [-2, -3], [1, -2], [1, -1], [-3, 6], [-2, 6], [-2, 7], [1, 7], [2, 7], [2, 8]].some(([a, b]) => u === a && v === b) ? 'd' : q)
add('doberman', 'spitz', dog({ natural: '#4A4353', shade: '#332e3e', q: '#C9793E' }), B.STUB, B.STUB, 'fox', (u, v, q) => q === 'w' || q === 'b' && v === -1 && (A(u) === 3 || A(u) === 4) ? 'q' : q)
add('shepherd', 'spitz', dog({ natural: '#C98F52', shade: '#4d3a35' }), BUSH, KBUSH, 'fox', (u, v, q) => q === 'w' ? v < 5 ? 'd' : 'b' : q === 'b' && (v < -1 || v > 5 && A(u) > 3) ? 'd' : q)
add('cocker', 'poodle', dog({ natural: '#D9984F', shade: '#A9672C', flop: 1 }), B.STUB, B.STUB, 'maltese')
add('bernese', 'dog', dog({ natural: '#4A4353', shade: '#352f40', flop: 1, q: '#C9793E' }), 'dog', null, 'dog', (u, v, q) => q !== 'b' ? q : A(u) < 2 && v < 7 ? 'w' : v > 1 && v < 5 && A(u) < 5 || v === -1 && A(u) === 3 || v > 8 ? 'q' : q)
add('papillon', 'spitz', dog({ natural: '#FFFBF4', shade: '#B9713F', pale: 1, q: '#B9713F' }), BUSH, KBUSH, 'fox', (u, v, q) => q === 'b' && (v < -2 || v < 2 && A(u) > 1) ? 'q' : q)
add('greyhound', 'dog', dog({ natural: '#B9BDCB', shade: '#8E93A6', flop: 1 }), 'dog', null, 'dog')
add('bullterrier', 'corgi', dog({ natural: '#FFFBF6', shade: '#E2D3CC', pale: 1, q: '#4a4356' }), B.STUB, B.STUB, 'cat', (u, v, q) => q === 'w' ? 'b' : q === 'b' && u > 2 && v < 3 && v > -3 ? 'q' : q)
// ── 고양이 ──
add('fold', FOLD, { kid: KFOLD, natural: '#A9AFC0', shade: '#7E8599', flop: 1, eye: '#D98A2B' }, 'cat', null, 'hamster')
add('british', FOLD, { kid: KFOLD, natural: '#F3D9B8', shade: '#CFA878', flop: 1 }, 'cat', null, 'hamster')
add('munchkin', 'cat', { natural: '#D9A26B', shade: '#A9713E' }, 'cat', null, 'cat', (u, v, q) => q === 'b' && (v > 1 && A(u) < 4 && v < 5 || v > 7) ? 'w' : q === 'b' && v < 0 && v > -4 && u % 2 === 0 && A(u) < 3 ? 'd' : q)
add('persian', 'pome', { natural: '#FFF9EE', shade: '#E7D3B7', pale: 1, eye: '#D98A2B', nose: '#F5A0B4' }, B.FLUFF, B.KPUFF, 'cat')
add('norway', 'pome', { natural: '#A08672', shade: '#6F5747', nose: '#F5A0B4', eye: '#3f7a45' }, B.FLUFF, B.KPUFF, 'cat', (u, v, q) => q === 'b' && v < 0 && u % 2 === 0 ? 'd' : q)
add('mainecoon', 'pome', { natural: '#C77F45', shade: '#8A4F25', nose: '#F5A0B4' }, B.FLUFF, B.KPUFF, 'fox', (u, v, q) => q === 'b' && (v < 0 && u % 3 === 0 || (v === 3 || v === 4) && A(u) > 4) ? 'd' : q)
add('ragdoll', 'pome', { natural: '#FBF1E4', shade: '#D8C3AE', pale: 1, nose: '#F5A0B4', eye: '#3F86C9', q: '#A98F86' }, B.FLUFF, B.KPUFF, 'cat', (u, v, q) => q === 'b' && (v < -2 || v < 2 && A(u) > 2) ? 'q' : q === 'd' ? 'b' : q)
add('bengal', 'cat', { natural: '#E3AE66', shade: '#7F4B24', eye: '#3f7a45' }, 'cat', null, 'cat', spot('d'))
add('sphynx', 'cat', { natural: '#F2C9BC', shade: '#D79E91', eye: '#3F86C9' }, 'rat', null, 'fox', (u, v, q) => q === 'w' ? 'b' : q === 'b' && v === -2 && A(u) < 3 ? 'd' : q)
add('abyssinian', 'cat', { natural: '#CF8650', shade: '#A05A2C', eye: '#3f7a45' }, 'cat', null, 'fox', (u, v, q) => q === 'b' && v < 0 && A(u) < 2 ? 'd' : q)
add('angora', 'pome', { natural: '#FFFFFF', shade: '#DFE3F0', pale: 1, nose: '#F5A0B4', eye: '#3F86C9' }, B.FLUFF, B.KPUFF, 'cat')
add('cowcat', 'cat', { natural: '#FFFDF8', shade: '#E3DCD6', pale: 1, q: '#453F55' }, 'cat', null, 'cat', (u, v, q) => q === 'b' && (v < 1 && (u < -1 || u > 2) || v > 5 && u < -2) ? 'q' : q)
add('tortie', 'cat', { natural: '#5A4A4C', shade: '#3d3236', q: '#D98A45', eye: '#FFD65A' }, 'cat', null, 'cat', (u, v, q) => q === 'w' ? 'b' : q === 'b' && ((u + 40 >> 1) * 5 + (v + 40 >> 1) * 3) % 7 < 3 ? 'q' : q)
add('snowcat', 'cat', { natural: '#FFFFFF', shade: '#DFE3F0', pale: 1, eye: '#3F86C9' }, 'cat', null, 'cat')
// ── 다른 친구 ──
add('raccoon', ROUND, { kid: KROUND, natural: '#A7A9B8', shade: '#7B7E90', q: '#453F55', Q: '#5d5970', nose: '#2b1c2c' }, RING, null, 'hamster')
add('redpanda', ROUND, { kid: KROUND, natural: '#C9642F', shade: '#8E3F1B', q: '#FFF1DE', Q: '#4d2c26', nose: '#2b1c2c' }, RING, null, 'cat')
add('panda', ROUND, { kid: KROUND, natural: '#FFFDF8', shade: '#E0DBE3', pale: 1, q: '#453F55', Q: '#453F55', l: '#453F55', nose: '#2b1c2c', eye: '#17101a' }, B.STUB, B.STUB, 'hamster', (u, v, q) => q === 'b' && v < -2 && A(u) > 2 || q === 'p' ? 'Q' : q)
add('quokka', ROUND, { kid: KROUND, natural: '#C39468', shade: '#94663F', q: '#CFA47C', Q: '#A97B52' }, 'rat', null, 'hamster')
add('squirrel', 'hamster', { natural: '#C97B45', shade: '#8C4C24' }, B.FLUFF, B.KPUFF, 'cat', (u, v, q) => q === 'b' && v < 0 && (u === 0 || A(u) === 2) ? 'd' : q)
add('chinchilla', 'hamster', { natural: '#B4B9CB', shade: '#868CA3' }, B.FLUFF, B.KPUFF, 'hamster')
add('blackrabbit', 'rabbit', { natural: '#5A5568', shade: '#403b4e', eye: '#1c1420' }, 'rabbit', null, 'rabbit')
add('brownrabbit', 'rabbit', { natural: '#D9A878', shade: '#AC7A4C' }, 'rabbit', null, 'rabbit')
add('fennec', 'fox', { natural: '#F3D6A4', shade: '#CFA263' }, 'fox', null, 'fox')
add('arcticfox', 'fox', { natural: '#F6F9FF', shade: '#CBD6EA', pale: 1 }, 'fox', null, 'fox')
add('duck', 'chick', { natural: '#FFFDF6', shade: '#E3DDD0', pale: 1 }, 'chick', null, 'chick')
add('parrot', 'chick', { natural: '#7CC36A', shade: '#4C9447', q: '#F4D24A' }, 'chick', null, 'chick', (u, v, q) => q === 'b' && v < 2 ? 'q' : q)
add('owl', OWL, { kid: KOWL, natural: '#A67C5B', shade: '#77553B', nose: '#F2A03A', flop: 1 }, B.NONE, B.NONE, 'fox')
add('turtle', TURTLE, { kid: KTURTLE, natural: '#A8D07C', shade: '#6FA04C', q: '#C79A5E', Q: '#8A5F35', flop: 1, nose: '#4c7a35' }, B.NONE, B.NONE, 'hamster')
