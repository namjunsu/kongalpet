// 화면 아래에 놓는 새 소품과 펫 방의 새 살림. 글·값·그림이 함께 있다
/** ped: 떠돌이 상인만 파는 값. 가게와 뽑기에는 나오지 않는다 */
export const DECOR3 = {
  luckycat: { name: '손 흔드는 고양이', ped: 700, d: '마주 보고 같이 손을 흔들어요' }, musicbox: { name: '오르골', ped: 1100, d: '태엽을 감으면 노래가 나와요' }, moonchair: { name: '초승달 의자', ped: 1900, d: '올라앉아 별을 봐요. 저녁이면 빛나요' },
  snowglobe: { name: '스노볼', c: 420, d: '흔들면 눈이 내려요' }, monstera: { name: '몬스테라', c: 280, d: '잎을 닦아 줘요' }, beanbag: { name: '빈백 소파', c: 320, d: '푹 파묻혀 자요' }, mirror: { name: '전신 거울', c: 480, d: '오늘 모습을 비춰 봐요' }, printer: { name: '프린터', c: 520, d: '종이가 걸리면 토닥여요' },
  coffee: { name: '커피 머신', c: 650, d: '향기를 맡으러 가요' }, campfire: { name: '모닥불', c: 720, d: '불멍을 해요' }, fridge: { name: '미니 냉장고', c: 850, d: '자꾸 열어 봐요' }, ducktub: { name: '오리 욕조', c: 950, d: '거품 목욕을 해요' }, cattower: { name: '캣타워', c: 1300, d: '꼭대기에 올라가요' },
  telescope: { name: '망원경', c: 1500, d: '별을 보며 소원을 빌어요' }, arcade: { name: '오락기', c: 1600, d: '한 판만 더 해요' }, swing: { name: '그네', c: 1700, d: '바람을 타요' }, fountain: { name: '작은 분수', c: 2000, d: '물소리를 들어요' },
  trobell: { name: '대왕의 금종', tro: 1, d: '알림 대왕에게서 받았어요' }, tropillow: { name: '월요일 베개', tro: 1, d: '월요병 대장이 두고 갔어요' }, tropaper: { name: '끝난 회의록', tro: 1, d: '끝없는 회의를 끝냈어요' }, tromoon: { name: '야근의 초승달', tro: 1, d: '야근 그림자를 집에 보냈어요' }, troice: { name: '몸살 얼음주머니', tro: 1, d: '몸살 대왕이 다 나았어요' }, troclock: { name: '멈춘 마감 시계', tro: 1, d: '마감을 지켰어요' },
}
export const AT3 = { luckycat: .245, musicbox: .49, moonchair: .575, beanbag: .41, coffee: .27, fridge: .31, printer: .35, mirror: .185, cattower: .08, telescope: .02, arcade: .525, swing: .225, fountain: .56, ducktub: .6, campfire: .145, monstera: .45, snowglobe: .635, trobell: .0625, tropillow: .0975, tropaper: .13, tromoon: .2575, troice: .375, troclock: .661 }
export const PROP3 = {
  luckycat: ['.oo...oo..oo..', 'owwo.owwoowwo.', 'owpooopwoowwo.', 'owwwwwwwoowwo.', 'owkwwwkwoowwo.', 'owwwpwwwoowo..', '.owwwwwoowwo..', '.orryrroowo...', '.owwywwwwo....', 'owwyyywwo.....', 'owwyYywwo.....', 'owwyyywwo.....', 'oowwwwwoo.....', '.ooooooo......'],
  musicbox: ['.....yy.....', '....yYYy....', '.....yy.....', '.....oo.....', '....oppo....', '...oppppo...', '.oooooooooo.', '.obbbbbbbbo.', '.obybBBbybooo', '.obbbbbbbbo.o', '.obybBBbybo..', '.obbbbbbbbo..', 'oooooooooooo.'],
  moonchair: ['.......o..............', '.....ooYo.............', '....oYYo..............', '...oYYYo..............', '..oYYYo...............', '..oYYYo...............', '.oYYYYo...............', '.oYNYYYo..............', '.oYYYYYo............o.', 'oYYYYYYo...........oyo', 'oYYYYYYYo.........oyyo', '.oYYNNYYYoo......oyyo.', '.oYYYYYYYYYooooooyyyo.', '.oyYYYYYYYYYYYYYyyyyo.', '..oYYYYYYYYYYYYYyyyo..', '..oyyYYYYYYYYYyyyyyo..', '...oyyYYNYYYYyyyyyo...', '....oyyyyyyyyNyyyo....', '.....ooyyyyyyyyoo.....', '.......oooyyooo.......'],
  snowglobe: ['...oooooo...', '..oBwBBwBo..', '.oBBBwBBBBo.', '.oBwBGBBwBo.', '.oBBGGGBBBo.', '.owGGGGGwwo.', '.owwwTTwwwo.', '..oooooooo..', '..orrrrrro..', '.oRRRRRRRRo.', '.oooooooooo.'],
  monstera: ['....oo...oo...', '..ooggo.oggoo.', '.oggwggoggwggo', '.ogGogGogGogGo', '..oogggogggoo.', '...ooGgoGoo...', '..oggoGoGggo..', '..ogGooGoGgo..', '...oo.oGo.oo..', '....ooooooo...', '....onNnnno...', '....onNnnno...', '.....onnno....', '.....ooooo....'],
  beanbag: ['......ooooo.......', '....oobbbbboo.....', '...obBBbbbbbboo...', '..obBBbbbbbbbbbo..', '.obBbbbbbbbbbbbbo.', '.obbbbbbbbbbbbbbo.', 'obbbbbbbbbbbbbbbbo', 'okbbbbbbbbbbbbbbko', 'okkbbbbbbbbbbbbkko', '.oooooooooooooooo.'],
  mirror: ['..oooooo..', '.oyyyyyyo.', 'oyBBBBBByo', 'oyBwBBBByo', 'oywBBBBByo', 'oyBBBBBByo', 'oyBBBBwByo', 'oyBBBwBByo', 'oyBBBBBByo', 'oyBBBBBByo', 'oyBBBBBByo', '.oyyyyyyo.', '..oooooo..', '..oTooTo..', '.oTo..oTo.', '.oo....oo.'],
  printer: ['....oooooooo....', '....owwwwwwo....', '....owsswwwo....', '..oooooooooooo..', '.oSSSSSSSSSSSSo.', 'oSSSSSSSSSgSrSSo', 'oSoooooooooooSSo', 'osowwwwwwwwwosso', 'ossowwsssswwosso', '.ooowwwwwwwwooo.', '...oooooooooo...'],
  coffee: ['.oooooooooooo.', '.orrrrrrrrrro.', '.orYrrkkrrrro.', '.oooooooooooo.', '..okkkSSkkko..', '..oSk.TT.kSo..', '..oSk.TT.kSo..', '..oSk.....So..', '..oSkowwwoSo..', '..oSkowwwoSo..', '..oSkkoookSo..', '.oooooooooooo.', '.orrrrrrrrrro.', '.oooooooooooo.'],
  trobell: ['......oo......', '.....oYYo..ooo', '....oyYYNoorwo', '...oywYYYNorro', '...oywYYYNNoo.', '...oyYYYYNNo..', '...oyYYYYNNo..', '..oyYYYYYYNNo.', '.oyYYYYYYYYNNo', '.oNNNNNNNNNNNo', '..ooooYNoooo..', '....oooooo....', '.oTTTTTTTTTTo.', '.ottttttttttoo', '.ooooooooooooo'],
  tropillow: ['..ooo......ooo..', '.oBBBoooooobbbo.', '.oBwBBBBBBbbbbo.', '..oBBBYYBBbbbo..', '..oBBYYBBBbbbo..', '..oBBYYBBBBbbo..', '..oBBBYYYBbbbo..', '.oBBBBBBBbbbbbo.', '.obbbooooooobbo.', '..ooo......ooo..', '..oooooooooooo..', '.oTTTTTTTTTTTTo.', '.ottttttttttttoo'.slice(0, 16), '.ooooooooooooooo'.slice(0, 16)],
  tropaper: ['...ooooooooo..', '..owwwwwwwwSo.', '..owkkkkwwwSo.', '..owwwwwwwrSo.', '..owkkkwwrrSo.', '..owwwwrrrwSo.', '..owkrwrrwwSo.', '..owwrrrwwwSo.', '..owwwrwwwwSo.', '..oSSSSSSSSSo.', '..ooooooooooo.', '.oTTTTTTTTTTTo', '.ottttttttttto', '.ooooooooooooo'],
  tromoon: ['......ooo.....', '....ooYYo.....', '...oYYYo...o..', '..oYyYo...oyo.', '..oYyYo..oyyyo', '..oYyYYo..oyo.', '..oYYyYYoooo..', '...oYYyYYYYo..', '....ooYYYYo...', '......oTo.....', '......oTo.....', '..oooooooooo..', '.oTTTTTTTTTTo.', '.otttttttttto.', '.oooooooooooo.'],
  troice: ['.....oooo.....', '....orrRRo....', '....orrRRo....', '.....oooo.....', '...ooBBBboo...', '..oBwBBBBbbo..', '.oBwBBwBBBbbo.', '.oBBBwwwBBbbo.', '.oBBBBwBBBbbo.', '.oBBBBBBBbbbo.', '..obBBBBbbbo..', '...oooooooo...', '.oTTTTTTTTTTo.', '.otttttttttto.', '.oooooooooooo.'],
  troclock: ['......r.......', '..oo.rnr..oo..', '.orrornynorro.', '..oornyynroo..', '...oooooooo...', '..orrrrrrrro..', '.orrwwkwwrRo..', '.orwwwkwwwRo..', '.orwwwkkkwRo..', '.orwwwwwwwRo..', '.orrwwwwwrRo..', '..oRRRRRRRo...', '..oooooooooo..', '.oTTTTTTTTTTo.', '.otttttttttto.', '.oooooooooooo.'],
  campfire: ['......r.......', '.....rnr..r...', '....rnnr.rr...', '....rnynrnr...', '...rnyynnnr...', '...rnyYynnr...', '..rnyYYYynr...', '..rnyYYYynnr..', '...rnyYyynr...', '.oooooooooooo.', 'oTttTTTttTTtto', '.oooooooooooo.', '.oSoosSo.osSo.', '..oo.ooo..oo..'],
  fridge: ['.oooooooooo.', 'oBBBBBBBBBBo', 'oBwBBBBBBSBo', 'oBwBBBBBBSBo', 'oBBBBBBBBBBo', 'oooooooooooo', 'oBBBBBBBBSBo', 'oBwBrBBBBSBo', 'oBwBBBBBBSBo', 'oBBBByBBBBBo', 'oBBBBBBBBBBo', 'oBBBBBBBBBBo', 'obbbbbbbbbbo', '.oooooooooo.', '..oo....oo..'],
  ducktub: ['..ooo...............', '.oyyyo...wBw........', '.oykyo..BwwBww.oooo.', 'nnyyyo.wwBwwwBwoyyyo', '.oyyyoooooooooooyyo.', '.oyyyyyyyyyyyyyyyyo.', '.oyyyyyyyyyyyyyyyo..', '.oyyyYYyyyyyyyyyyo..', '..oyyyyyyyyyyyyyo...', '...oyyyyyyyyyyyo....', '....ooooooooooo.....'],
  cattower: ['..oooooooooo....', '..oppppppppo....', '..oooooooooo....', '......olo.......', '......oLo.......', '......olo.......', '......oLoooooooo', '......olopppppoo', '......oLoooooooo', '......olo..olo..', '......oLo..oLo..', '..ooooooooooloo.', '..ollkkkllloLo..', '..olkkkkkllolo..', '..olkkkkkllooo..', 'oooooooooooooooo', 'oppppppppppppppo', 'oooooooooooooooo'].map(r => r.slice(0, 16).padEnd(16, '.')),
  telescope: ['...........ooo', '.........oobbo', '.......oobbbyo', '.....oobbbyoo.', '...oobbbyoo...', '..oSbbyoo.....', '..oSooo.......', '...ooTo.......', '....oTo.......', '...oToTo......', '...oToTo......', '..oTo.oTo.....', '.oTo...oTo....', '.oo.....oo....'],
  arcade: ['.oooooooooo...', '.oyryryryryo..', '.oooooooooooo.', '.okkkkkkkkko..', '.okBgBBrBkko..', '.okBBBBBBkko..', '.okByBBgBkko..', '.okkkkkkkkko..', '.oooooooooooo.', 'opprpppyppppo.', 'ooooooooooooo.', '.obbbbbbbbbo..', '.obbyybbbbbo..', '.obbyybbbbbo..', '.obbbbbbbbbo..', '.obbbbbbbbbo..', '.ooooooooooo..'],
  swing: ['oooooooooooooooooo', 'oTttTTTTttTTTTttTo', 'oooooooooooooooooo', '.oTo..s....s..oTo.', '.oTo..s....s..oTo.', '.oTo..s....s..oTo.', '.oTo..s....s..oTo.', '.oTo..s....s..oTo.', '.oTo..s....s..oTo.', '.oTo..s....s..oTo.', '.oTo..s....s..oTo.', '.oTo.oooooooo.oTo.', '.oTo.orwrwrwo.oTo.', '.oTo.oooooooo.oTo.', '.oTo..........oTo.', 'oTTTo........oTTTo', 'ooooo........ooooo'],
  fountain: ['.......BB.......', '.....B.wB.B.....', '....B.BwwB.B....', '......BwwB......', '....oooooooo....', '...oSBBwBBBSo...', '....osssssso....', '......oSSo......', '......oSSo......', '......oSSo......', '.oooooooooooooo.', 'oSBBBwBBBBBwBBSo', 'oSSBBBBwBBBBBSSo', 'ossSSSSSSSSSSsso', '.ossssssssssss o'.replace(' ', '').slice(0, 15) + '.', '..oooooooooooo..'],
}
export const ROOM3 = {
  wall: { mint: ['민트 물방울 벽지', 180], check: ['체크 벽지', 260], library: ['오래된 서재', 620], sea: ['바닷속 벽지', 760], cherry: ['벚꽃 벽지', 540], city: ['도시 야경', 980] },
  floor: { herring: ['헤링본 마루', 260], pink: ['분홍 카펫', 300], snow: ['눈밭', 420], cloud: ['구름 바닥', 900], pond: ['얕은 물가', 1100] },
  win: { arch: ['아치 창', 380], port: ['배 창문', 420] },
  left: { sofa: ['폭신 소파', 520], fridge: ['민트 냉장고', 640], tank: ['큰 수조', 1200], tree: ['계절 나무', 900] },
  right: { vanity: ['화장대', 560], piano: ['업라이트 피아노', 1300], bar: ['홈카페 바', 980], game: ['컴퓨터 책상', 1150] },
  hang: { plants: ['매달린 화분', 320], stars: ['별 모빌', 420], shelf: ['벽 선반', 360] },
  rug: { cloud: ['구름 러그', 380], fish: ['생선 러그', 420], heart: ['하트 러그', 450] },
}
/** 일렁이는 모닥불. 장작 위 불꽃만 바뀐다. 회의/도구/모닥불그림.mjs로 만들었다 */
const FLAMES = [['..............', '.......r......', '......rnr.....', '.....rnr......', '...rrnnr...r..', '..rnnynnr..rr.', '..rnyyynr.rnr.', '..rnyyyynrnnr.', '..rnyYYyynnnr.', '...ryYYYynynr.', '...ryYYYynyyr.'],
  ['..............', '......rr......', '.....rnr......', '...rrnnr......', '...rnnnr......', '...rnyynr.....', '...rnyyynrr...', '..rnyyyyynnr..', '..rnyYYyynnr..', '...ryYYYynynr.', '...ryYYYynyyr.'],
  ['..............', '.....rrn......', '....rnr.......', '...rnnnr......', '...rnnnnr.....', '...rnnynnr....', '...rnyyynrr...', '..rnyyyynnnr..', '..rnyYYyyrnnr.', '...ryYYYynynr.', '...ryYYYynyyr.'],
  ['........n.....', '....rr........', '....rnr.......', '....rnnr......', '....rnnnr.....', '...rnnynnrr...', '...rnyyynrnr..', '..rnyyyynrnnr.', '..rnyYYyynnnr.', '...ryYYYynynr.', '...ryYYYynyyr.'],
  ['..............', '..............', '......r.......', '.....rnr......', '....rnnnr.r...', '...rnnynr.rr..', '...rnyyynrnr..', '..rnnyyynnnr..', '..rnyyYyynnnr.', '...ryYYYynynr.', '...ryYYYynyyr.'],
  ['..............', '..............', '......r.......', '.....rr.......', '....rnnr......', '....rnnnr.r...', '...rnnyynrr...', '...rnyyyynnr..', '..rnyyYyynnnr.', '..rnyYYYynynr.', '...ryYYYynyyr.'],
  ['..............', '....n.........', '..............', '.....rr.......', '.....rnr......', '....rnnnr.....', '....rnyynr....', '...rnyyynrrr..', '..rnyYYynrnnr.', '..rnyYYynnynr.', '...ryYYYynyyr.'],
  ['..............', '..............', '......r.......', '......rr......', '.....rnnr.....', '....rnnnnr....', '...rnyynnrrr..', '..rnyyyynrnnr.', '..rnyYYynrnnr.', '..rnyYYYnnynr.', '...ryYYYynyyr.'],
  ['..............', '..............', '......rr......', '......rnr.....', '....rrnnr.r...', '...rnnynr.rr..', '..rnyyynr.rnr.', '..rnyyyynrnnr.', '..rnyYYynnnnr.', '...ryYYYynynr.', '...ryYYYynyyr.']]
const LOGS = PROP3.campfire.slice(-5)
export const FIRE = FLAMES.map(f => [...f, ...LOGS])
PROP3.campfire = FIRE[0]
