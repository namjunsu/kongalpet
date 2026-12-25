// 오른쪽 누름 메뉴와 스트레스 풀기 그림. 한 장이 16칸이고 세 배로 보인다
const I = {
  call: ['.ooooooooo......', 'oBBBBBBBBBo.....', 'oBwwwwwwwBo.....', 'oBwwwwwwwBo.oo..', 'oBwwwwwwwBo.oYo.', 'oBwwwooooooooYYo', 'oBwwwoYYYYYYYYYY', 'oBwwwoYYYYYYYYYY', 'oBwwwooooooooYYo', 'oBwwwwwwwBo.oYo.', 'oBwwwwwwwBo.oo..', 'oBwwwwwwwBo.....', 'oBBBBBBBBBo.....', 'oBBBBwBBBBo.....', 'oBBBBBBBBBo.....', '.ooooooooo......'], // 폰에서 밖으로 나오는 화살표
  room: ['.......oo.......', '......orro......', '.....orrrro.....', '....orrrrrro....', '...orrrrrrrro...', '..orrrrrrrrrro..', '.orrrRRRRRRrrro.', '.oooowwwwwwoooo.', '...owwwwwwwwo...', '...owBBwoowwo...', '...owBBwottwo...', '...owwwwotywo...', '...owwwwottwo...', '...oooooooooo...'],
  calm: ['................', '....oo....oo....', '...oppo..oppo...', '..oppppooppppo..', '.oppwpppppppppo.', '.opwppppppppppo.', '.oppppppppppppo.', '..oppppppppppo..', '...oppppppppo...', '....oppppppo....', '.....oppppo.....', '......oppo......', '.......oo.......', '................'],
  focus: ['......ogGo......', '...oo.oGo.oo....', '...oggoGoggo....', '..oooggggggooo..', '.orrrooggoorrro.', 'orrYrrroorrrrrro', 'orYrrrrrrrrrrrro', 'orrrrrrrrrrrrrro', 'orrrrrrrrrrrrRro', 'orrrrrrrrrrrrRro', '.orrrrrrrrrrRro.', '..orrrrrrrRRro..', '...oorrrrrroo...', '.....oooooo.....'],
  clock: ['.....oooooo.....', '...oowwwwwwoo...', '..owwwwoowwwwo..', '.owwwwwoowwwwwo.', '.owwwwwoowwwwwo.', 'owwwwwwoowwwwwwo', 'owwwwwwoowwwwwwo', 'owwwwwwoooowwwwo', 'owwwwwwooooowwwo', '.owwwwwwwwwwwwo.', '.owwwwwwwwwwwwo.', '..owwwwwwwwwwo..', '...oowwwwwwoo...', '.....oooooo.....'],
  sun: ['.......yy.......', '..yy...yy...yy..', '...yy......yy...', '.....oooooo.....', '....oYYYYYYo....', '...oYYYYYYYYo...', 'yy.oYYYYYYYYo.yy', 'yy.oYYYYYYYYo.yy', '...oYYYYYYyyo...', '....oYYYyyyo....', '.....oooooo.....', '...yy......yy...', '..yy...yy...yy..', '.......yy.......'],
  memo: ['..oooooooooooo..', '..oYYYYrrYYYYo..', '..oYYYrRRrYYYo..', '..oYYYYrrYYYYo..', '..oYYYYYYYYYYo..', '..oYttttttttYo..', '..oYYYYYYYYYYo..', '..oYtttttttYYo..', '..oYYYYYYYYYYo..', '..oYttttttYYYo..', '..oYYYYYYYyyoo..', '..oYYYYYYYyoo...', '..oYYYYYYYoo....', '..ooooooooo.....'],
  more: ['................', '..oooooooooooo..', '..oYYYYYYYYYYo..', '..oooooooooooo..', '................', '..oooooooooooo..', '..oYYYYYYYYYYo..', '..oooooooooooo..', '................', '..oooooooooooo..', '..oYYYYYYYYYYo..', '..oooooooooooo..', '................', '................'], // 줄 셋: 메뉴 더 보기
  move: ['...oooooooooo...', '..obbbbbbbbbbo..', '..obBBBBBBBBbo..', '..obBbbbbbbBbo..', 'ooobBbbbbbbBbooo', 'obbobbbbbbbbobbo', 'oBBobbbbbbbbobBo', 'oBBoooooooooobBo', 'obBBBBBBBBBBBBbo', 'obbbbbbbbbbbbbbo', 'obbbbbbbbbbbbbbo', 'oooooooooooooooo', '..otto....otto..', '..oooo....oooo..'],
  hide: ['.....ooooo......', '...oYYYyoo......', '..oYYYyo....oo..', '.oYYYyo....oYYo.', '.oYYyo......oo..', 'oYYYyo..........', 'oYYYyo..........', 'oYYYyo..........', 'oYYYYyo.......o.', '.oYYYyyo....ooyo', '.oYYYYyyooooyyo.', '..oYYYYyyyyyyo..', '...ooYYYYYyoo...', '.....ooooo......'],
  wrap: ['.oooooooooooooo.', 'oBBBBBBBBBBBBBBo', 'oBoooBoooBBBBBBo', 'oowBboowBboBssBo', 'ooBBboBBBboBBBBo', 'oobbboobbboBBBBo', 'oBoooBoooBBoooBo', 'oBBBBBBBBBowBboo', 'oBBoooBoooBBBboo', 'oBowBboowBbobboo', 'oBoBBboBBBboooBo', 'oBobbboobbboBBBo', 'oBBoooBoooBBBBBo', '.oooooooooooooo.'],
  worry: ['.....ooooooo....', '...oowwwwwwwoo..', '..owwSwwwwSwwwo.', '..owSwwwSwwwSwo.', '.owwwwSwwwwwwwwo', '.owSwwwwwSwwSwwo', '.owwwSwwwwSwwwso', '.owwSwwwSwwwwwso', '..owwwwSwwwSwso.', '..owwSwwwwwwsso.', '...oowwwwwssoo..', '.....ooooooo....'],
  breath: ['................', '.....oooo.......', '...oowwwwo......', '..owwwwwwwooo...', '.owwwwwwwwwwwo..', 'owwwwwwwwwwwwwo.', 'oSwwwwwwwwwwwSo.', '.oSSSSSSSSSSSo..', '..ooooooooooo...', '................', '.bbbbbbbb.bb....', '...........bbb..', '...bbbbbb.......', '................'],
}
/** 알림 그림. 뜻이 바로 보이게 밥그릇, 물컵, 알약, 아령, 운동화, 가방, 달, 연필 */
const A = {
  meal: ['......S..S......', '.....S..S.......', '......S..S......', '....oooooooo....', '..oowwwwwwwwoo..', '.owwwwwwwwwwwwo.', 'oooooooooooooooo', 'orrrrrrrrrrrrrRo', 'orYrrYrrYrrYrrRo', '.orrrrrrrrrrrRo.', '.orrrrrrrrrrRRo.', '..orrrrrrrrRRo..', '...oooooooooo...', '....oRRRRRRo....'],
  water: ['..oooooooooooo..', '..owBwwwwwwwso..', '..owwwwwwwwwso..', '..owBBBBBBBBso..', '..obBBBBBBBBbo..', '...obwBBBBBbo...', '...obwBBBBBbo...', '...obwBBBBBbo...', '...obBBBBBBbo...', '....obBBBBbo....', '....obBBBBbo....', '....obbbbbbo....', '....oooooooo....', '................'],
  pill: ['.........oooo...', '........orrrro..', '.......orwrrrRo.', '......orwrrrrRo.', '.....orrrrrrrRo.', '....oworrrrrRo..', '...owwworrrRo...', '..owwwwworRo....', '.owSwwwwwoo.....', '.owwSwwwso......', '.owwwwwso.......', '..owwwso........', '...oooo.........', '................'],
  move: ['................', '................', '..ooo......ooo..', '.obbbo....obbbo.', 'oobBbo....obBboo', 'obobBboooobBbobo', 'obobBbSSSSbBbobo', 'obobBbssssbBbobo', 'obobBboooobBbobo', 'oobBbo....obBboo', '.obbbo....obbbo.', '..ooo......ooo..', '................', '................'],
  walk: ['................', '..ooooo.........', '.orrrrro........', '.orrrrwroo......', '.orrrrrwrroo....', '.orrrrrrwrrroo..', '.orrrrrrrwrrrro.', '.oRrrrrrrrrrrrro', '.oRRrrrrrrrrrrRo', 'owwwwwwwwwwwwwwo', 'oswwwwwwwwwwwwso', '.oooooooooooooo.', '................', '................'],
  off: ['................', '.....oooooo.....', '....oTooooTo....', '....oTo..oTo....', '.oooooooooooooo.', 'otttttttttttttTo', 'otlttttttttttlTo', 'otttttttttttttTo', 'oooooooyyoooooo.', 'oTtttttyyttttTTo', 'oTttttttttttttTo', 'oTTTTTTTTTTTTTTo', '.oooooooooooooo.', '................'],
  sleep: I.hide,
  me: ['............oo..', '...........oppo.', '..........oSppo.', '.........oySSo..', '........oyyyo...', '.......oyYyo....', '......oyYyo.....', '.....oyYyo......', '....oyYyo.......', '...olYyo........', '...ollo.........', '..okoo..........', '..oo............', '...sssssssss....'],
}
export const bellIcons = bake => Object.fromEntries(Object.entries(A).map(([k, r]) => [k, bake(r)]))
export const icons = bake => Object.fromEntries(Object.entries(I).map(([k, r]) => [k, bake(r)]))
const PAPER = [
  ['.oooooooooo.', '.owwwwwwwwo.', '.owssssswwo.', '.owwwwwwwwo.', '.owsssssswo.', '.owwwwwwwwo.', '.owssswwwwo.', '.owwwwwwwwo.', '.owssssswwo.', '.owwwwwwwwo.', '.owwwwwwSoo.', '.ooooooooo..'],
  ['............', '..ooo.oooo..', '.owwwowwwwo.', '.owsSwwsswo.', '..owwSwwwo..', '.owsswSwswo.', '.owwwwwSwwo.', '..owSwwwwo..', '.owwwSsswwo.', '.owswwwwSwo.', '..oowwwoSo..', '....ooo.o...'],
  ['............', '............', '...oooo.....', '..owwSwoo...', '.owSwwwwwo..', '.owwwSswwwo.', 'owSwswwSwwo.', 'owwwwSwwwSo.', '.owSwwwswso.', '.owwwSwwso..', '..oowwsso...', '....oooo....'],
]
export const paper = bake => PAPER.map(r => bake(r))
