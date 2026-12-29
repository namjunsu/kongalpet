// 품종. 몸 하나를 그리거나, 있는 몸에 색만 다르게 칠한다. 하나 더하려면 add 한 줄과 engine.js의 PETS 한 줄.
import { ANIMALS } from './pets.js'; import { EAR, KIDS, KTAIL, sit } from './grow.js'
/** 가운데(u)와 눈높이(v)에서 잰 자리로 색을 바꾼다. 어린이와 어른에 같은 규칙을 쓴다 */
const paint = (A, f) => { const e = A.rows.findIndex(r => r.includes('e')); return { ...A, rows: A.rows.map((r, y) => [...r].map((q, x) => q === 'o' || q === '.' || q === 'e' ? q : f(x - 7, y - e, q) ?? q).join('')) } }
export const TAIL2 = {}, NONE = [12, ['......'], ['......']]
const CURL = [5, ['.oooo.', 'obbbbo', 'obwobo', '.oobbo', '..obbo', '..obbb', '...ooo'], ['......', '.oooo.', 'obbbbo', 'obwobb', '.oobbb', '..obbb', '...ooo']], KCURL = [9, ['..ooo.', '.obwbo', '.oobbo', '..obbo', '...ooo'], ['......', '..ooo.', '.obwbo', '.oobbo', '..oooo']], PUFF = [8, ['.ooo..', 'obdbo.', 'obbbo.', '.oobo.', '...obo', '....oo'], ['......', '.ooo..', 'obdbo.', 'obbboo', '.ooobo', '....oo']], KPUFF = [10, ['.oo...', 'obbo..', '.oobo.', '...ooo'], ['......', '.oo...', 'obbooo', '.ooo..']], STUB = [11, ['...oo.', '..obbb', '...ooo'], ['..oo..', '.obbbb', '..oooo']], FLUFF = [6, ['.oooo.', 'obbbbo', 'obdbbo', 'obbdbo', '.obbbb', '..oobb', '....oo'], ['......', '.oooo.', 'obbbbo', 'obdbbb', 'obbdbb', '.oobbb', '...ooo']]
/** o.shape: 같은 몸에서 품종마다 다른 줄만 바꾼다({줄 번호: 글자 16칸}) 또는 16줄 전체. 눈 자리(열)는 그대로 둔다 */
export function add(id, from, o, tail, ktail, ear, f) {
  from = { spitz: SPITZ, pome: POME, corgi: CORGI, poodle: POODLE }[from] ?? from; const A0 = typeof from === 'string' ? ANIMALS[from] : from, A = o.shape ? { ...A0, rows: Array.isArray(o.shape) ? o.shape : A0.rows.map((r, i) => o.shape[i] ?? r) } : A0, K = o.kid ?? KIDS[from] ?? new Map([[SPITZ, KSPITZ], [POME, KPOME], [CORGI, KCORGI], [POODLE, KPOODLE]]).get(from); ANIMALS[id] = { ...(f ? paint(A, f) : A), ...o }; KIDS[id] = f ? paint(K, f) : K; delete ANIMALS[id].kid; delete ANIMALS[id].shape
  TAIL2[id] = tail; KTAIL[id] = ktail ?? KTAIL[from] ?? KTAIL[tail] ?? KTAIL.cat; EAR[id] = EAR[ear] ?? ear
}
export const B = { CURL, KCURL, PUFF, KPUFF, STUB, FLUFF, NONE }
const N = '#4a2c2a', face = n => ({ nose: N, ...n })
const SPITZ = { head: 3, neck: 11, rows: ['................', '..oo.......oo...', '..obo.....obo...', '.obpbooooobpbo..', '.obbbbbbbbbbbo..', 'obbbbbbbbbbbbbo.', 'obbbebbbbbebbbo.', 'obbbebbbbbebbbo.', 'owwbbbnnnbbbwwo.', 'owwwwwwnwwwwwwo.', '.owwwwwwwwwwwo..', '..oobbbbbbboo...', '..obbwwwwwbbo...', '..obbwwwwwbbo...', '...obbo.obbo....', '....oo...oo.....'] }
const KSPITZ = { head: 6, neck: 13, rows: sit(4, ['.oo.....oo.', 'obpo...opbo', 'obbooooobbo', 'obbbbbbbbbo', 'obbbbbbbbbo', 'obebbbbbebo', 'obebbbbbebo', 'owwbbnbbwwo', '.owwwwwwwo.', '..obbbbbo..', '..obwwwbo..', '...oo.oo...']) }
const CORGI = { head: 3, neck: 11, rows: ['.oo.........oo..', '.obo.......obo..', '.obpo.....opbo..', '.obppoooooppbo..', '.obbbbbwbbbbbo..', 'obbbbbwwwbbbbbo.', 'obbebbwwwbbebbo.', 'obbebbwwwbbebbo.', 'obbbbwnnnwbbbbo.', 'obbwwwwnwwwwbbo.', '.obbwwwwwwwbbo..', 'obbbbwwwwwbbbbo.', 'obbbwwwwwwwbbbo.', 'obbbwwwwwwwbbbo.', '.oobbo...obboo..', '...oo.....oo....'] }
const KCORGI = { head: 6, neck: 13, rows: sit(3, ['oo.......oo', 'obo.....obo', 'obpo...opbo', 'obpooooopbo', 'obbbbwbbbbo', 'obbbwwwbbbo', 'obebwwwbebo', 'obebwwwbebo', 'obbwwnwwbbo', '.obwwwwwbo.', 'obbwwwwwbbo', 'obbwwwwwbbo', '.oo.....oo.']) }
const POODLE = { head: 1, neck: 11, rows: ['.....ooooo......', '...oobbbbboo....', '..obbddbbbddo...', '..obbbdbbbbdo...', '.oobbbbbbbbboo..', 'oddobbbbbbboddo.', 'odddbebbbebdddo.', 'oddbbebbbebbddo.', 'odddbbnnnbbdddo.', 'oddobbbnbbboddo.', '.oo.obbbbbo.oo..', '...obbbbbbbo....', '..obddbbbddbo...', '..obbdbbbdbbo...', '..obbbo.obbbo...', '...ooo...ooo....'] }
const KPOODLE = { head: 4, neck: 13, rows: sit(4, ['...ooooo...', '.oobddbboo.', '.obbbdbbbo.', 'oodbbbbbdoo', 'odobbbbbodo', 'oddebbbeddo', 'oddebbbeddo', 'oddbbnbbddo', '.oobbbbboo.', '..obddbbo..', '..obbbbbo..', '...oo.oo...']) }
const POME = { head: 3, neck: 11, rows: ['................', '....o.....o.....', '...obo...obo....', '..oobbooobboo...', '.obbbbbbbbbbbo..', 'obbbbbbbbbbbbbo.', 'obdbbebbbebbdbo.', 'obdbbebbbebbdbo.', 'obbdwwwnwwwdbbo.', 'obbbdwwwwwdbbbo.', 'obddbwwwwwbddbo.', '.obbwwwwwwwbbo..', '.oddwwwwwwwddo..', '..obbwwwwwbbo...', '...obbo.obbo....', '....oo...oo.....'] }
const KPOME = { head: 6, neck: 13, rows: sit(4, ['..o.....o..', '.obo...obo.', '.obbooobbo.', 'obbbbbbbbbo', 'obbbbbbbbbo', 'obdebbbedbo', 'obdebbbedbo', 'obbwwnwwbbo', 'oddbwwwbddo', '.obwwwwwbo.', '.obwwwwwbo.', '..oo...oo..']) }
const CAPY = { head: 3, neck: 11, rows: ['................', '................', '..oo.......oo...', '.oddo' + 'ooooo' + 'oddo..', 'obbbbbbbbbbbbbo.', 'obbbbbbbbbbbbbo.', 'obbebbbbbbbebbo.', 'obbebbbbbbbebbo.', 'obbdddddddddbbo.', 'obbddndddnddbbo.', 'obbbdddddddbbbo.', 'obbbbbbbbbbbbbo.', 'obbbbbbbbbbbbbo.', 'obbbbbbbbbbbbbo.', '.obbo.....obbo..', '..oo.......oo...'].map(r => r.padEnd(16, '.').slice(0, 16)) }
const KCAPY = { head: 6, neck: 13, rows: sit(5, ['.oo.....oo.', 'oddoooooddo', 'obbbbbbbbbo', 'obbbbbbbbbo', 'obebbbbbebo', 'obebbbbbebo', 'obdddddddbo', 'obddndnddbo', 'obbdddddbbo', '.obbbbbbbo.', '..oo...oo..']) }
const HEDGE = { head: 3, neck: 11, rows: ['................', '..o.o.o.o.o.o...', '.odddddddddddo..', 'oddldddldddlddo.', '.oddldddldddlo..', 'oddddbbbbbddddo.', '.oddbbbbbbbddo..', 'oddbebbbbbebddo.', '.odbebbbbbebdo..', 'oddkkbbnbbkkddo.', '.odbbbwwwbbbdo..', 'oddbbwwwwwbbddo.', '.odbbwwwwwbbdo..', '..oobwwwwwboo...', '...obbo.obbo....', '....oo...oo.....'] }
const KHEDGE = { head: 6, neck: 13, rows: sit(5, ['.o.o.o.o.o.', 'oddlddlddlo', '.oddlddldo.', 'oddbbbbbddo', 'odebbbbbedo', 'odebbbbbedo', 'odkkbnbkkdo', '.odbwwwbdo.', 'oddbwwwbddo', '.oobwwwboo.', '...oo.oo...']) }
const PENG = { head: 1, neck: 11, rows: ['................', '....ooooooo.....', '..oobbbbbbboo...', '.obbbbbbbbbbbo..', '.obbwwbbbwwbbo..', 'obbwwwwbwwwwbbo.', 'obbwewwwwwewbbo.', 'obbwewwwwwewbbo.', 'obbkkwnnnwkkbbo.', 'obbwwwwnwwwwbbo.', 'obbbwwwwwwwbbbo.', 'obobwwwwwwwbobo.', 'oboowwwwwwwoobo.', '.o.obwwwwwbo.o..', '...onno.onno....', '................'] }
const KPENG = { head: 5, neck: 13, rows: sit(4, ['...ooooo...', '.oobbbbboo.', 'obbbbbbbbbo', 'obbwwbwwbbo', 'obwwwbwwwbo', 'obewwwwwebo', 'obewwwwwebo', 'obkwnnnwkbo', '.obwwnwwbo.', 'oboowwwoobo', '.o.owwwo.o.', '...nn.nn...']) }
Object.assign(ANIMALS.dog, { flop: 1, nose: N }); Object.assign(ANIMALS.maltese, { flop: 1, pale: 1, nose: '#6b4340' }); ANIMALS.chick.flop = 1; ANIMALS.rabbit.pale = 1
// 강아지
add('shiba', SPITZ, face({ kid: KSPITZ, natural: '#EBA55C', shade: '#C97C38' }), CURL, KCURL, 'cat')
add('jindo', SPITZ, face({ kid: KSPITZ, shape: { 11: '...obbbbbbbo....', 12: '...obwwwwwbo....', 13: '...obwwwwwbo....' }, natural: '#FFF4DF', shade: '#DFC59B', pale: 1 }), CURL, KCURL, 'cat')
add('husky', SPITZ, face({ kid: KSPITZ, shape: { 0: '..oo.......oo...', 1: '..obo.....obo...', 2: '.obpbo...obpbo..' }, natural: '#8794B0', shade: '#5D6985', eye: '#3F86C9' }), CURL, KCURL, 'cat', (u, v, q) => q === 'b' && v > -2 && v < 3 && Math.abs(u) > 1 && Math.abs(u) < 6 ? 'w' : q)
add('corgi', CORGI, face({ kid: KCORGI, natural: '#EA9D50', shade: '#C97535' }), STUB, STUB, 'fox')
add('retriever', 'dog', face({ shape: { 8: '.oobbbbnnbbboo..', 9: '..obkbbnnbbko...', 10: '..obbbwppwbbbo..', 11: '.obbbbbwwbbbbbo.', 12: '.obbbwwwwwwbbbo.', 13: '.obbbwwwwwwbbbo.', 14: '..obbbo..obbbo..', 15: '...ooo....ooo...' }, natural: '#F5CF8A', shade: '#D79C4C', flop: 1 }), null, null, 'dog')
add('poodle', POODLE, face({ kid: KPOODLE, natural: '#C08860', shade: '#97623F', flop: 1 }), PUFF, KPUFF, 'maltese')
add('bichon', POODLE, face({ kid: KPOODLE, shape: { 0: '....ooooooo.....', 1: '..oobbbbbbboo...', 2: '.obbbdbbbdbbbo..', 3: 'obbbbbbbbbbbbbo.', 4: 'obbbbbbbbbbbbbo.', 5: 'obdbbbbbbbbbdbo.', 6: 'obbbbebbbebbbbo.', 7: 'obbbbebbbebbbbo.', 8: 'obdbbbnnnbbbdbo.', 9: '.obbbbbnbbbbbo..', 10: '..oobbbbbbboo...' }, natural: '#FFFDF9', shade: '#E8DBD0', flop: 1, pale: 1 }), PUFF, KPUFF, 'maltese')
add('pome', POME, face({ kid: KPOME, natural: '#F5B76C', shade: '#DB9145' }), FLUFF, KPUFF, 'cat')
add('beagle', 'dog', face({ shape: { 8: 'odddbbbnnbbdddo.', 9: 'oddobkbnnbkoddo.', 10: '.ooobbwppwbooo..' }, natural: '#FFF6E6', shade: '#9A5B35', flop: 1, pale: 1, q: '#C98A52' }), null, null, 'dog', (u, v, q) => q === 'b' && v < 1 && Math.abs(u) > 1 ? 'q' : q === 'b' && v > 5 && Math.abs(u) > 2 ? 'Q' : q)
ANIMALS.beagle.Q = '#5b4038'
// 고양이
const tiger = (u, v, q) => q !== 'b' ? q : v < 0 && v > -4 && u % 2 === 0 && Math.abs(u) < 3 || (v === 1 || v === 5) && Math.abs(u) > 4 ? 'd' : q
add('cheese', 'cat', { natural: '#F7B968', shade: '#DE8B35' }, null, null, 'cat', tiger)
add('tabby', 'cat', { natural: '#B9BBC4', shade: '#7D808E' }, null, null, 'cat', tiger)
add('tuxedo', 'cat', { natural: '#565268', shade: '#3D394D', eye: '#FFE07A', nose: '#F5A0B4' }, null, null, 'cat', (u, v, q) => q === 'b' && v > 1 && Math.abs(u) < v + 1 && v < 5 ? 'w' : q)
add('calico', 'cat', { natural: '#FFFBF3', shade: '#E8DCCB', pale: 1, q: '#F0A04E', Q: '#5A5163' }, null, null, 'cat', (u, v, q) => q !== 'b' ? q : v < 0 && u < -1 || v > 4 && u > 3 ? 'q' : v < 0 && u > 2 ? 'Q' : q)
add('siamese', 'cat', { shape: { 0: '..o.........o...', 1: '.obo.......obo..', 2: '.obo.......obo..', 9: '.obkbbbppbbkbo..', 10: '..obbbbwwbbbo...', 11: '..obbbbbbbbbo...' }, natural: '#F8EBD6', shade: '#7A5A4B', eye: '#3F86C9', pale: 1, q: '#8D6B5A' }, null, null, 'cat', (u, v, q) => q !== 'b' ? q : v < -2 || v > 0 && v < 4 && Math.abs(u) < 2 || v > 7 ? 'q' : q)
add('russian', 'cat', { natural: '#93A2BE', shade: '#6E7D9B', eye: '#D9F08A' }, null, null, 'cat', (u, v, q) => q === 'w' ? 'b' : q)
add('blackcat', 'cat', { natural: '#4E4A5F', shade: '#36324A', eye: '#FFD65A' }, null, null, 'cat', (u, v, q) => q === 'w' ? 'b' : q)
// 다른 친구
add('capybara', CAPY, face({ kid: KCAPY, natural: '#BE9064', shade: '#99704A' }), NONE, NONE, 'hamster')
add('hedgehog', HEDGE, face({ kid: KHEDGE, natural: '#F9E3C5', shade: '#8D6650', l: '#C39A7C', flop: 1 }), NONE, NONE, [['..o', '.od', 'odd'], 3, 2])
add('penguin', PENG, { kid: KPENG, natural: '#5F78AD', shade: '#435787', flop: 1, nose: '#F2A03A' }, NONE, NONE, 'chick')
for (const k of ['cheese', 'tabby', 'tuxedo', 'calico', 'siamese', 'russian', 'blackcat']) TAIL2[k] = 'cat'; for (const k of ['retriever', 'beagle']) TAIL2[k] = 'dog'
