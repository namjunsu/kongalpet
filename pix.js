// 새 그림. 한 글자가 점 하나. 색 글자는 art.js의 P와 같고, 다른 색은 옆에 적는다.
/** 모자: [그림, 머리 줄에서 얼마나 올릴지, 다른 색] */
export const HATS = {
  clips: [['.BB.....gg.', 'bB......gG.', '.........G.'], -1],
  ribbon: [['.ooo...ooo.', 'orrro.orrro', 'orRrroorRro', 'orrroRorrro', '.ooo.o.ooo.'], 3],
  beret: [['.....o.....', '..ooooooo..', '.orrrrrrro.', 'orrRrrrrrro', '.oRRRRRRRo.', '..ooooooo..'], 4],
  cap: [['...ooooo...', '..obbwwbo..', '.obbbwwbbo.', '.obbbbbbbo.', 'oBBBBBBBBoo', 'ooooooooooo'], 4],
  beanie: [['....www....', '...owwwo...', '..oggggGo..', '.oggggggGo.', '.owwwwwwwo.', '.oSwSwSwSo.', '..ooooooo..'], 5],
  wreath: [['..r..y..p..', '.rYrgpgpYp.', 'ggrggGggpgg', '.gGgGgGgGg.'], 2],
  santa: [['.....oooo..', '...oorrrro.', '..orrrrrowo', '.orrrRRo.o.', '.orrrrrro..', 'owwwwwwwwwo', 'owSwwSwwSwo', '.ooooooooo.'], 6],
  phones: [['...ooooo...', '..oSSSSSo..', '.oSo...oSo.', '.oo.....oo.', 'orr.....rro', 'orR.....Rro', '.oo.....oo.'], 2],
  gat: [['....ooo....', '...okkko...', '...okkko...', '...okkko...', '...orrro...', 'oosssssssoo', '.ooooooooo.'], 5, { k: '#2f2838', s: '#4b4358' }],
  wizard: [['......oo...', '.....obo...', '....obbo...', '...obybbo..', '...obbbbo..', '..obbbbybo.', '.oyyyyyyyo.', 'obbbbbbbbbo', '.ooooooooo.'], 7, { b: '#5b4aa0' }],
  mandarin: [['...G.G.....', '....Gg.....', '..oonnnoo..', '..onNnnno..', '..onnnnno..', '...ooooo...'], 5],
  party: [['.....y.....', '....yYy....', '....oro....', '...orwro...', '...owrro...', '..orrrwro..', '..owrrrwo..', '..ooooooo..'], 7, { r: '#F39AB0', w: '#8CC4E8' }],
  grad: [['.....o.....', '...ookoo...', '.ookkkkkoo.', 'okkkkkkkkko', '.ookkkkkooy', '..okkkkko.y', '..ooooooo.y'], 5, { k: '#34304a' }],
  halo: [['..yyyyyyy..', '.yYYYYYYYy.', 'yY.......Yy', '.yYYYYYYYy.', '..yyyyyyy..'], 7],
  crown: [['o...ooo...o', 'oo.oyYyo.oo', 'oyooyryooyo', 'oyyyyyyyyyo', 'oyByyryyByo', 'oYYYYYYYYYo', '.ooooooooo.'], 5],
}
const P2 = { a: '#F39AB0' }
/** 계절에만 나오는 물건 */
export const SEAS = {
  petal: [['............', '....oo.oo...', '...oaaoaao..', '...oaaaaao..', '..ooaawaaoo.', '.oaaawywaaao', '.oaaaawaaaao', '..ooaaaaaoo.', '...oaaoaao..', '....oo.oo...'], P2],
  dandelion: [['....w.w.w...', '..w.SwSwS.w.', '...wSwwwSw..', '..wSwwowwSw.', '...wSwwwSw..', '..w.SwSwS.w.', '....w.g.w...', '......g.....', '..gg..g.gg..', '...ggGgGg...']],
  kite: [['.oooooooooo.', '.owwwwwwwwo.', '.owrrbbbwwo.', '.owrooobbwo.', '.owroYobbwo.', '.owwooobwwo.', '.owwwwwwwwo.', '.oooooooooo.', '...r....r...', '....r..r....']],
  shell: [['............', '.....oo.....', '...oowwoo...', '..oawawawo..', '.oawawwawao.', 'oawwawwawwao', 'oawwawwawwao', '.oawawwawao.', '..ooooooo...', '....oooo....'], { a: '#F8B79A' }],
  popsicle: [['...oooooo...', '..orrrrrro..', '..orrkrrro..', '..orrrrrro..', '..orkrrkro..', '..orrrrrro..', '..owwwwwwo..', '..oggggggo..', '...oolloo...', '....oloo....']],
  firefly: [['...oooooo...', '...ollllo...', '..oooooooo..', '.oBBBBBBBBo.', '.oBYBBBBBBo.', '.oBBBBByYBo.', '.oBByYBBBBo.', '.oBBBBBBYBo.', '.obbbbbbbbo.', '..oooooooo..'], { B: '#3f5f6e', b: '#33505e' }],
  chestnut: [['.....oo.....', '....otto....', '...ottTTo...', '..otltTTTo..', '.otltTTTTTo.', '.ottTTTTTTo.', 'otttTTTTTTTo', 'olllllllllLo', '.olllllllLo.', '..oooooooo..'], { L: '#b98a52' }],
  mushroom: [['....oooo....', '..oorrrroo..', '.orrwwrrrro.', 'orrrwwrrwwro', 'orwrrrrrwwro', 'oooooooooooo', '...owwwwo...', '...owSwwo...', '...owwwSo...', '....oooo....']],
  persimmon: [['.....oo.....', '...oGggGo...', '..ooggggoo..', '.onnGnnGnno.', 'onNnnnnnnnno', 'onNnnnnnnnno', 'onnnnnnnnnRo', '.onnnnnnnRo.', '..onnnnRRo..', '...oooooo...'], { R: '#C9622A' }],
  flake: [['.....BB.....', '..B..BB..B..', '...B.BB.B...', '....BwwB....', '.BBBwBBwBBB.', '.BBBwBBwBBB.', '....BwwB....', '...B.BB.B...', '..B..BB..B..', '.....BB.....']],
  mitten: [['....oooo....', '...orrrro...', '..orrrrrro..', '..orrwrrro..', 'ooorwrwrro..', 'orrorwrrro..', 'orrrrrrrro..', '.oorrrrrro..', '..owwwwwwo..', '..oooooooo..']],
  bungeo: [['............', '....ooooo..o', '..oollTlloo.', '.olllTllTllo', 'olkllTllTlTo', 'ollllTllTllo', 'olTllTllTlTo', '.olllTllTllo', '..oollTlloo.', '....ooooo..o']],
  stardust: [['.....Y......', '....yYy.....', '.yyyYYYyyy..', '..yYYYYYy...', '...yYYYy..Y.', '..yYyyyYy...', '..yy...yy...', '.Y......y...', '.......yYy..', '........y...']],
  moonbit: [['....oooo....', '..ooYYYoo...', '.oYYYyo.....', 'oYYYyo......', 'oYYyo.....w.', 'oYYyo....w..', 'oYYYyo...o..', '.oYYYyoooYo.', '..ooYYYYoo..', '....oooo....']],
}
export const PROPS = {
  ball: [['...oooo...', '.oorrwwoo.', '.orhrwwwo.', 'orhrrwwwwo', 'orrrrwwwwo', 'owwwwrrrro', 'owwwwrrrRo', '.owwSrrRo.', '.ooSSRRoo.', '...oooo...'], { h: '#FF9A86' }],
  cactus: [['.....pp.....', '....oyyo....', '....oago....', '.oo.oaGo.oo.', 'oagoagGooaGo', 'ogGoagGoowGo', 'oaggagwgggGo', '.ooaggGgooo.', '...oawGo....', '...oagGo....', '..oooooooo..', '..oNNnnnno..', '...onnnRo...', '....oooo....'], { a: '#8CC06A', R: '#C9622A' }],
  books: [['...ooooooooooo..', '..orrYrrrrrrrwo.', '..oRRYRRRRRRRSo.', '..oooooooooooo..', '.obbbbbbbbbbbwo.', '.obbyybbbbybbSo.', '.oooooooooooooo.', '.ogwggggggwgggwo', '.oGwGGGGGGwGGGSo', '.ooooooooooooooo']],
  mlamp: [['....oooooo....', '..oonnnnnnoo..', '.onnYYnnnnnno.', 'onnnYYnnnYYnno', 'onYnnnnnnYYnno', 'oooooooooooooo', '....oYYYYo....', '....oYwwYo....', '....oYYYYo....', '...oowwwwoo...', '...oooooooo...']],
  radio: [['..........o...', '.........o....', '..oooooooo....', '.oooooooooooo.', 'ottttttttttTTo', 'ottooottYYYYTo', 'otokkkotYrYYTo', 'otokSkotttttTo', 'otokkkototoTTo', 'ottooottttttTo', 'oooooooooooooo', '..oo......oo..']],
  bench: [['.oooooooooooooooooo.', '.ollllllllllllllllo.', '.oooooooooooooooooo.', '..oTo..........oTo..', '.oooooooooooooooooo.', '.ollllllllllllllllo.', '.oooooooooooooooooo.', '..oTo..........oTo..', '.oollllllllllllllLoo', 'olllllllllllllllllLo', 'oooooooooooooooooooo', '..oTo..........oTo..', '..oTo..........oTo..', '..ooo..........ooo..'], { L: '#b98a52' }],
  lantern: [['.ooooooooo..', 'oTtttttttTo.', 'oTooooooyyo.', 'oTo...oooooo', 'oTo...orrrro', 'oTo...orYYro', 'oTo...orYYro', 'oTo...obYYbo', 'oTo...obYYbo', 'oTo...obbbbo', 'oTo...oooooo', 'oTo....oyyo.', 'oTo.....yy..', 'oTo.....y...', 'oTo.........', 'oTo.........', 'oTTTo.......', 'ooooo.......']],
  bowl: [['...oooooooo...', '..oSSSSSSSSo..', '..owwwwwwwwo..', '.oBwBBBBBBBBo.', 'oBwBBBBnnBBnBo', 'oBBBGBnnnnnnBo', 'oBBBGBnknnBnBo', 'oBGBGBBnnBBBBo', 'obGGGBBBBBBbbo', '.obGbbbbbbbbo.', '.olYlYllYlllo.', '..oooooooooo..']],
  jars: [['..............oooo....', '....oooo.....oTTTTo...', '...oTTTTo....oooooo...', '...oooooo...oTttTTTo..', '..oTttTTTo..oTtTTTTo..', '.oTttTTTTTo.oTtTTTTo..', '.oTtTTTTTTo.oTTTTTTo..', '.oTtTTTTTTooooTTTTo...', '.oTTTTTTTTookkoTTooo..', '..oTTTTTTooooooooTTTo.', '..ooTTTTooTtTTo.ooooo.', '.sssssssssssssssssssss', 'SSSsssSSssssSSSssssSSs'], { T: '#6b3f2c', t: '#9a6245', k: '#6b3f2c' }],
  piano: [['.oooooooooooooooo.', 'orrrrrrrrrrrrrrrro', 'orYrrrrrrrrrrrrRRo', 'orrrrrrrrrrrrrrRRo', 'oooooooooooooooooo', 'owwowwowowwowowwwo', 'owwowwowowwowowwwo', 'owwwowwwowwwowwwwo', 'oooooooooooooooooo', 'oRRRRRRRRRRRRRRRRo', '.oRo..........oRo.', '.oRo..........oRo.', '.ooo..........ooo.']],
  tent: [['.............oo.............', '............orro............', '...........oyrryo...........', '..........oyyrryyo..........', '.........orryrryrro.........', '........orrryooyrrro........', '.......oyrrrokkorrryo.......', '......oyyrrrokkorrryyo......', '.....orryrrokkkkorryrro.....', '....orrryrrokkkkorryrrro....', '...oyrrryrokkkkkkoryrrryo...', '..oyyrrryrokkkkkkoryrrryyo..', '.orryrrryokkkkkkkkoyrrryrro.', 'orrryrrryokkkkkkkkoyrrryrrro', 'oooooooooooooooooooooooooooo'], { y: '#FFE9A0', r: '#EE8434' }],
}
const TREE = ['.....oooooo.....', '...ooaaaaaaoo...', '..oaAAaaaaaaao..', '.oaAAAaaaAAaaao.', 'oaaaaaaaAAAaaaao', 'oaAAaaaaaaaaaaao', 'oaAAAaaaaaaAAaao', '.oaaaaaaaaAAAao.', '..ooaaAAaaaaoo..', '....oooTTooo....', '......oTto......', '......oTto......', '......oTto......', '.....oTTtto.....', '....oooooooo....']
export const TREES = { spring: [TREE, { a: '#F9C3CF', A: '#fff' }], summer: [TREE, { a: '#5FA05A', A: '#8cc06a' }], fall: [TREE, { a: '#EE8434', A: '#F6C945' }], winter: [TREE, { a: '#E6EEF7', A: '#B9CBE0' }] }
/** 작은 효과 그림 */
export const BITS = {
  heart: ['.oo.oo.', 'orrorro', 'orwrrro', 'orrrrro', '.orrro.', '..oro..', '...o...'], z: ['ooooo', 'owwwo', 'oowoo', 'owwwo', 'ooooo'], note: ['..oooo', '..oyyo', '..oyoo', '..oyo.', 'oooyo.', 'oyyyo.', '.ooo..'],
  glint: ['.Y.', 'YwY', '.Y.'], hrt: ['r.r', 'rrr', '.r.'], nt: ['.yy', '.y.', 'yy.'], flake: ['w.w', '.w.', 'w.w'], star: ['...o...', '..oYo..', 'ooYYYoo', '.oYYYo.', '.oYoYo.', '.oo.oo.'], puff: ['.ooo.', 'owwwo', 'owwSo', '.ooo.'], dust: ['.ll.', 'lwwl', '.ll.'], drop: ['.o.', 'oBo', 'oBo', '.o.'], bubble: ['.BBB.', 'Bw..B', 'B...B', 'B...B', '.BBB.'], acorn: ['..o..', '.oTo.', 'oTTTo', 'olllo', '.olo.', '..o..'],
  ember: ['.n.', 'nYn', 'ryr', '.r.'], rbow: ['.........rrrrr.........', '......rrnnnnnnnrr......', '.....rnnyyyyyyynnr.....', '...rrnyyygggggyyynrr...', '...rnyyggbbbbbggyynr...', '..rnyggbb.....bbggynr..', '.rnyygb.........bgyynr.', '.rnygb...........bgynr.', '.nyygb...........bgyyn.', 'rnygb.............bgynr', 'rnygb.............bgynr'], cloud: ['..SSS...SS..', '.SwwwSSSwwS.', 'SwwwwwwwwwwS', '.SSSSSSSSSS.'],
  spring: ['.p.', 'ppw', '.p.'], fall: ['.n.', 'nrn', '.n.'], winter: ['.w.', 'www', '.w.'], summer: ['yY', 'Yy'], leaf: ['..gG', '.ggG', 'gGg.', 'G...'],
}
const ROCK = ['............', '....oooo....', '..ooaAaaoo..', '.oaaAAaaaAo.', 'oaAaaaaAaaBo', 'oaAAaaaAABBo', 'oaaaaAaaaBBo', '.oaaaAABBBo.', '..ooBBBBoo..', '....oooo....'], GEM = ['............', '.....oo.....', '....oAAo....', '...oAaaAo...', '..oAwaaaBo..', '.oAwaaaaaBo.', '.oaaaaaaBBo.', '..oaaaaBBo..', '...oaBBBo...', '....oooo....']
/** 광산에서 나오는 것 */
export const ORE = { coal: [ROCK, { a: '#4d4a5c', A: '#6f6c82', B: '#33303f' }], copper: [ROCK, { a: '#C9794A', A: '#F0B080', B: '#93502b' }], amber: [GEM, { a: '#F2A33A', A: '#FFDB8A', B: '#C46F1C' }], silver: [ROCK, { a: '#C4C9DA', A: '#ffffff', B: '#8d93aa' }], starore: [GEM, { a: '#8D9BF0', A: '#D6F4FF', B: '#7a4fc0' }] }
export const MINE = ['..........oooooooo..........', '.......oooSSsSSSssooo.......', '.....ooSSsssSSSSSsssSoo.....', '....osSSSooooooooooSSSso....', '...osSSooTTTTTTTTTTooSSso...', '..osSSoTTooooooooooTToSSso..', '..osSsoTokkkkkkkkkkoTosSso..', '.osSSsoTokkkkYYkkkkoTosSSso.', '.osSssoTokkkYyyYkkkoTossSso.', '.osSSsoTokkkkYYkkkkoTosSSso.', 'osSSssoTokkkkkkkkkkoTossSSso', 'osSsssoTokkkkkkkkkkoTosssSso', 'osSSssoTokkSkkkkSkkoTossSSso', 'osssssoTokSSSSSSSSkoTossssso', 'oooooooooSoooooooSoooooooooo']
export const BAG = ['...oo..oo...', '...oToToo...', '....orro....', '...olllLo...', '..ollllLLo..', '.olllYYlLLo.', 'ollllYYllLLo', 'ollllllllLLo', 'olllllllLLLo', '.oLLLLLLLLo.', '..oooooooo..']
export const PICK = ['...ooooo..', '.ooSSSSSo.', 'oSSoooTSSo', 'oSo..oTooo', '.o..oTo...', '...oTo....', '..oTo.....', '..oo......']
/** 친구 집에서 받아 오는 것 */
export const PALF = {
  bracelet: [['............', '...oooooo...', '..oraayybo..', '.oro....obo.', '.oa......oo.', '.oa......bo.', '.oy......ro.', '.oyo....oro.', '..oybbrrao..', '...oooooo...'], { r: '#E4607E', a: '#F6C945', y: '#8CC06A', b: '#5DA9DC' }],
  photo: [['............', '.oooooooooo.', '.owwwwwwwwo.', '.owsssssswo.', '.owsasscswo.', '.owaaaccxwo.', '.owaaaccxwo.', '.owggggggwo.', '.owwwwwwwwo.', '.oooooooooo.'], { w: '#FFF8E8', s: '#BFE0EE', a: '#EE8434', c: '#ffffff', x: '#d8d3e4', g: '#8CC06A' }],
  ribbon: [['............', '.ooo....ooo.', 'orrro..orrro', 'orRrroorrRro', 'orRRrwwrRRro', 'orRrroorrRro', 'orrro..orrro', '.oooroorooo.', '...orooro...', '...oo..oo...'], { r: '#F39AB0', R: '#E4607E', w: '#FFF8E8' }],
  pairkey: [['...oooo.....', '..oyooyo....', '..oyo.oyo...', '...oyyyo....', '....ooo.....', '.ooo.oo.ooo.', 'orrroorobbbo', 'orrrrrobbbbo', '.orrrobbbbo.', '..orro.obbo.', '...oo...oo..'], { y: '#F6C945', r: '#E4607E', b: '#5DA9DC' }],
}
