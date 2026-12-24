// 오른쪽 누름 메뉴와 스트레스 풀기 그림. 한 장이 16칸이고 세 배로 보인다
const I = {
  room: ['.......oo.......', '......orro......', '.....orrrro.....', '....orrrrrro....', '...orrrrrrrro...', '..orrrrrrrrrro..', '.orrrRRRRRRrrro.', '.oooowwwwwwoooo.', '...owwwwwwwwo...', '...owBBwoowwo...', '...owBBwottwo...', '...owwwwotywo...', '...owwwwottwo...', '...oooooooooo...'],
  calm: ['................', '....oo....oo....', '...oppo..oppo...', '..oppppooppppo..', '.oppwpppppppppo.', '.opwppppppppppo.', '.oppppppppppppo.', '..oppppppppppo..', '...oppppppppo...', '....oppppppo....', '.....oppppo.....', '......oppo......', '.......oo.......', '................'],
  focus: ['......ogGo......', '...oo.oGo.oo....', '...oggoGoggo....', '..oooggggggooo..', '.orrrooggoorrro.', 'orrYrrroorrrrrro', 'orYrrrrrrrrrrrro', 'orrrrrrrrrrrrrro', 'orrrrrrrrrrrrRro', 'orrrrrrrrrrrrRro', '.orrrrrrrrrrRro.', '..orrrrrrrRRro..', '...oorrrrrroo...', '.....oooooo.....'],
  clock: ['.....oooooo.....', '...oowwwwwwoo...', '..owwwwoowwwwo..', '.owwwwwoowwwwwo.', '.owwwwwoowwwwwo.', 'owwwwwwoowwwwwwo', 'owwwwwwoowwwwwwo', 'owwwwwwoooowwwwo', 'owwwwwwooooowwwo', '.owwwwwwwwwwwwo.', '.owwwwwwwwwwwwo.', '..owwwwwwwwwwo..', '...oowwwwwwoo...', '.....oooooo.....'],
  sun: ['.......yy.......', '..yy...yy...yy..', '...yy......yy...', '.....oooooo.....', '....oYYYYYYo....', '...oYYYYYYYYo...', 'yy.oYYYYYYYYo.yy', 'yy.oYYYYYYYYo.yy', '...oYYYYYYyyo...', '....oYYYyyyo....', '.....oooooo.....', '...yy......yy...', '..yy...yy...yy..', '.......yy.......'],
  memo: ['..oooooooooooo..', '..oYYYYrrYYYYo..', '..oYYYrRRrYYYo..', '..oYYYYrrYYYYo..', '..oYYYYYYYYYYo..', '..oYttttttttYo..', '..oYYYYYYYYYYo..', '..oYtttttttYYo..', '..oYYYYYYYYYYo..', '..oYttttttYYYo..', '..oYYYYYYYyyoo..', '..oYYYYYYYyoo...', '..oYYYYYYYoo....', '..ooooooooo.....'],
  move: ['...oooooooooo...', '..obbbbbbbbbbo..', '..obBBBBBBBBbo..', '..obBbbbbbbBbo..', 'ooobBbbbbbbBbooo', 'obbobbbbbbbbobbo', 'oBBobbbbbbbbobBo', 'oBBoooooooooobBo', 'obBBBBBBBBBBBBbo', 'obbbbbbbbbbbbbbo', 'obbbbbbbbbbbbbbo', 'oooooooooooooooo', '..otto....otto..', '..oooo....oooo..'],
  hide: ['.....ooooo......', '...oYYYyoo......', '..oYYYyo....oo..', '.oYYYyo....oYYo.', '.oYYyo......oo..', 'oYYYyo..........', 'oYYYyo..........', 'oYYYyo..........', 'oYYYYyo.......o.', '.oYYYyyo....ooyo', '.oYYYYyyooooyyo.', '..oYYYYyyyyyyo..', '...ooYYYYYyoo...', '.....ooooo......'],
  wrap: ['.oooooooooooooo.', 'oBBBBBBBBBBBBBBo', 'oBoooBoooBBBBBBo', 'oowBboowBboBssBo', 'ooBBboBBBboBBBBo', 'oobbboobbboBBBBo', 'oBoooBoooBBoooBo', 'oBBBBBBBBBowBboo', 'oBBoooBoooBBBboo', 'oBowBboowBbobboo', 'oBoBBboBBBboooBo', 'oBobbboobbboBBBo', 'oBBoooBoooBBBBBo', '.oooooooooooooo.'],
  worry: ['.....ooooooo....', '...oowwwwwwwoo..', '..owwSwwwwSwwwo.', '..owSwwwSwwwSwo.', '.owwwwSwwwwwwwwo', '.owSwwwwwSwwSwwo', '.owwwSwwwwSwwwso', '.owwSwwwSwwwwwso', '..owwwwSwwwSwso.', '..owwSwwwwwwsso.', '...oowwwwwssoo..', '.....ooooooo....'],
  breath: ['................', '.....oooo.......', '...oowwwwo......', '..owwwwwwwooo...', '.owwwwwwwwwwwo..', 'owwwwwwwwwwwwwo.', 'oSwwwwwwwwwwwSo.', '.oSSSSSSSSSSSo..', '..ooooooooooo...', '................', '.bbbbbbbb.bb....', '...........bbb..', '...bbbbbb.......', '................'],
}
export const icons = bake => Object.fromEntries(Object.entries(I).map(([k, r]) => [k, bake(r)]))
const PAPER = [
  ['.oooooooooo.', '.owwwwwwwwo.', '.owssssswwo.', '.owwwwwwwwo.', '.owsssssswo.', '.owwwwwwwwo.', '.owssswwwwo.', '.owwwwwwwwo.', '.owssssswwo.', '.owwwwwwwwo.', '.owwwwwwSoo.', '.ooooooooo..'],
  ['............', '..ooo.oooo..', '.owwwowwwwo.', '.owsSwwsswo.', '..owwSwwwo..', '.owsswSwswo.', '.owwwwwSwwo.', '..owSwwwwo..', '.owwwSsswwo.', '.owswwwwSwo.', '..oowwwoSo..', '....ooo.o...'],
  ['............', '............', '...oooo.....', '..owwSwoo...', '.owSwwwwwo..', '.owwwSswwwo.', 'owSwswwSwwo.', 'owwwwSwwwSo.', '.owSwwwswso.', '.owwwSwwso..', '..oowwsso...', '....oooo....'],
]
export const paper = bake => PAPER.map(r => bake(r))
