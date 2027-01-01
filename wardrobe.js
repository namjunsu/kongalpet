// 옷장. 입는 자리, 이름과 값, 그림을 한곳에 둔다. 그리는 일은 art.js가 한다
/** 떠돌이 상인만 파는 옷. ped가 값이다 */
const Q = (s, k, name, ped) => ({ [k]: { s, name, ped } })
const I = (s, L) => Object.fromEntries(L.map(([k, name, c]) => [k, { s, name, c }]))
export const CLOTHES = {
  ...I('hat', [['bloom', '큰 꽃 핀', 40], ['sproutpin', '새싹 핀', 60], ['bucket', '벙거지 모자', 110], ['straw', '밀짚모자', 140], ['sleepcap', '잠옷 모자', 180], ['propel', '빙글이 모자', 260], ['cowboy', '카우보이 모자', 340], ['pumpkin', '호박 모자', 380], ['tiara', '티아라', 700]]),
  ...I('top', [['tee', '줄무늬 티', 60], ['knit', '포근한 니트', 110], ['overall', '멜빵바지', 130], ['hoodie', '후드티', 150], ['pajama', '물방울 잠옷', 170], ['raincoat', '비옷', 190], ['sailor', '세일러복', 240], ['varsity', '야구 점퍼', 280], ['puffer', '패딩', 320], ['floral', '꽃무늬 원피스', 360], ['tux', '정장', 450], ['santasuit', '산타 옷', 480], ['hanbok', '한복', 650]]),
  ...I('eye', [['hearteye', '하트 안경', 130], ['stareye', '별 안경', 160], ['patch', '안대', 120], ['mono', '외알 안경', 260]]),
  ...I('acc', [['bandana', '반다나', 80], ['tie', '넥타이', 90], ['bell', '방울', 100], ['bigbow', '큰 리본', 170], ['lei', '꽃목걸이', 210], ['pearl', '진주 목걸이', 420]]),
  ...I('back', [['pack', '책가방', 180], ['leafwing', '잎사귀 날개', 300], ['batwing', '박쥐 날개', 500], ['butterfly', '나비 날개', 800]]),
  ...I('hand', [['posy', '꽃 한 송이', 30], ['lolly', '막대사탕', 50], ['mug', '따뜻한 커피', 70], ['novel', '읽던 책', 90], ['balloon', '풍선', 120], ['brolly', '우산', 160], ['cheer', '응원봉', 200], ['teddy', '곰인형', 280], ['wand', '별 요술봉', 400]]),
  ...I('skin', [['rosy', '발그레 볼', 20], ['freckle', '주근깨', 30], ['plaster', '반창고', 40], ['hearty', '하트 볼', 70], ['starry', '별 스티커', 90], ['tear', '눈물 한 방울', 60], ['stache', '콧수염', 150]]),
  ...I('aura', [['twinkle', '반짝이', 600], ['notes', '콧노래', 800], ['hearts', '하트 퐁퐁', 1200], ['bubbles', '비눗방울', 1500], ['petals', '꽃잎 바람', 2000], ['snowy', '나만의 눈', 2400], ['stardust', '별가루', 3200]]),
  ...Q('hat', 'tanuki', '둔갑 나뭇잎', 600), ...Q('acc', 'acornneck', '도토리 목걸이', 800), ...Q('hand', 'glim', '손등불', 900), ...Q('back', 'bindle', '떠돌이 보따리', 1300), ...Q('top', 'poncho', '떠돌이 망토', 1600),
  comet: { s: 'hat', name: '별똥별 모자', ped: 12, y: 1 }, aurora: { s: 'hat', name: '오로라 왕관', ped: 15, y: 1 },
}
export const SLOTS = { hat: '모자', top: '옷', suit: '재주 옷', eye: '안경', acc: '목', back: '등', hand: '손', skin: '얼굴', aura: '효과' }
/** 효과(0.9.146): 펫 둘레에 떠다니는 작은 것. st: 멈춘 그림에 찍는 자리 [x, y, 조각] · bit: 살아 움직일 때 날리는 조각 · c: 움직임 · ms: 머무는 시간 · ev: 몇 ms마다 · up: 머리 위에서 내린다 */
export const AURA = {
  twinkle: { st: [[0, 5, 'glint'], [19, 3, 'glint'], [19, 14, 'glint']], bit: ['glint'], c: 'pop', ms: 700, ev: 520 }, notes: { st: [[0, 4, 'nt'], [19, 2, 'nt']], bit: ['nt'], c: 'up', ms: 1100, ev: 900 },
  hearts: { st: [[0, 5, 'hrt'], [19, 3, 'hrt'], [19, 13, 'hrt']], bit: ['hrt'], c: 'up', ms: 1100, ev: 700 }, bubbles: { st: [[0, 2, 'bubble'], [17, 0, 'bubble']], bit: ['bubble'], c: 'float', ms: 3400, ev: 1100 },
  petals: { st: [[0, 4, 'spring'], [19, 1, 'spring'], [19, 12, 'spring'], [1, 13, 'spring']], bit: ['spring'], c: 'fall', ms: 2400, ev: 600, up: 1 }, snowy: { st: [[0, 3, 'flake'], [19, 5, 'winter'], [19, 14, 'flake'], [0, 12, 'winter']], bit: ['flake', 'winter'], c: 'fall', ms: 2400, ev: 450, up: 1 },
  fireflies: { st: [[0, 6, 'summer'], [19, 2, 'summer'], [18, 15, 'summer']], bit: ['summer'], c: 'float', ms: 3400, ev: 900 }, autumn: { st: [[0, 3, 'fall'], [19, 6, 'leaf'], [1, 14, 'fall']], bit: ['fall', 'leaf'], c: 'fall', ms: 2400, ev: 550, up: 1 },
  stardust: { st: [[0, 4, 'glint'], [18, 0, 'glint'], [19, 9, 'glint'], [0, 13, 'glint'], [19, 17, 'glint']], bit: ['glint', 'glint', 'star'], c: 'pop', ms: 800, ev: 300 },
}
export const MOVED = { glasses: 'eye', shades: 'eye', cape: 'back', wings: 'back' } // 예전에는 모두 장신구였다
export const DYES = [['원래 색', ''], ['빨강', '#D9483F'], ['주황', '#EE8434'], ['노랑', '#F6C945'], ['초록', '#5FA05A'], ['하늘', '#7CC3E6'], ['파랑', '#3E6FB1'], ['보라', '#8E6BC4'], ['분홍', '#F08AA5'], ['검정', '#4A4658'], ['하양', '#F3EFFA']]
export const DYED = ['hat', 'top', 'eye', 'acc', 'back', 'hand'], PALE = ['wings', 'pearl', 'halo', 'patch', 'phones', 'gat', 'grad'] // 빛깔이 없는 것은 흰색과 검은색도 물들인다
export const LOOK0 = { evo: 'none', coat: 0, mark: 0, collar: 1, hat: 'job', acc: 'none', suit: 'job', top: 'none', eye: 'none', back: 'none', hand: 'none', skin: 'none', aura: 'none', dhat: 0, dtop: 0, deye: 0, dacc: 0, dback: 0, dhand: 0 }
export const WORN = ['hat', 'suit', 'top', 'eye', 'acc', 'back', 'hand', 'skin', 'aura', ...DYED.map(k => 'd' + k)]
/** 예전 저장의 안경·망토를 새 자리로 옮긴다 */
export const fixLook = l => { const o = { ...LOOK0, ...l }, s = MOVED[o.acc]; if (s) { if (o[s] === 'none') o[s] = o.acc; o.acc = 'none' } return o }
const ch = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), out = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('')
/** 색을 물들인다. 밝고 어두운 정도는 남기고, 테두리와 흰 부분은 그대로 둔다 */
export function tone(c, dye, all) {
  if (!dye || !/^#[0-9a-f]{6}$/i.test(c)) return c; const a = ch(c), d = ch(DYES[dye][1]), hi = Math.max(...a), flat = hi - Math.min(...a) < 46; if (hi < 72 && !(all && hi > 60) || flat && !all) return c
  const l = (a[0] * .3 + a[1] * .59 + a[2] * .11) / 255, k = l > .72 ? (l - .72) * 1.6 : l < .42 ? -(.42 - l) * 1.1 : 0; return out(d.map(v => k > 0 ? v + (255 - v) * k : v * (1 + k)))
}
export const HAT3 = {
  slimecrown: [['....oyo....', '...oyYyo...', '..ooooooo..', '.ogggggggo.', 'ogGggggwggo', '.ooooooooo.'], 4], shroomcap: [['..ooooooo..', '.oprppwppo.', 'oppwpppprpo', 'opppppppppo', '.ooowwwooo.', '...ooooo...'], 4], gemhorn: [['.o.......o.', 'oBo.....oBo', 'oBwo...owBo', '.oBBo.oBBo.', '..ooooooo..'], 4], // 던전 보스를 처음 잡으면 (0.9.160)
  yetihat: [['....owo....', '...ooooo...', '..owwwwwo..', '.owSwSwSwo.', '.owwwwwwwo.', '.ooooooooo.'], 4], magmahorn: [['.o.......o.', 'oro.....oro', 'oyro...oryo', '.oYro.orYo.', '..ooooooo..'], 4], voidcrown: [['.o...o...o.', 'oYo.oYo.oYo', 'onnonnnonno', 'onnnnBnnnno', '.ooooooooo.'], 4],
  cloudhat: [['...ooo.....', '..owwwooo..', '.owwwwwwwo.', 'owwwwwwwwSo', '.ooooooooo.'], 3], moonhat: [['...ooooo...', '..oyyyYo...', '.oyyyooo...', '.oyyo......', '.oyyo......', '.oyyyooo...', '..oyyyyo...', '...ooooo...'], 6], cakehat: [['.....r.....', '....oro....', '..ooowooo..', '.owwwwwwwo.', '.opppppppo.', '.owwwwwwwo.', '.ooooooooo.'], 5], tuliphat: [['...o.o.o...', '..opopopo..', '..opppppo..', '...opppo...', '....ogo....', '..oggGggo..', '.ooooooooo.'], 5], // 뽑기에만 (0.9.154)
  comet: [['.......oo..', '..BB..oYYo.', '.BwwBoyYYyo', '..BBwByyyo.', '....BBooo..'], 4], aurora: [['.o...o...o.', 'oBo.oYo.opo', 'oBBoggGoppo', 'oBggGYpppno', '.ooooooooo.'], 4],
  tanuki: [['......oo...', '....ooGgo..', '...oggGgo..', '..oggGggo..', '..ogGgoo...', '...ooo.....'], 4],
  bloom: [['......p.p..', '.....ppypp.', '......ppp..'], 2], sproutpin: [['...gg.gg...', '..gGggGgg..', '....gGg....', '.....G.....'], 4], bucket: [['...ooooo...', '..obBbbbo..', '..obbbbbo..', '.obbbbbbbo.', 'obbbbbbbbbo', '.ooooooooo.'], 5],
  straw: [['...ooooo...', '..oyYyyyo..', '..orrrrro..', 'oyyyyyyyyyo', '.ooooooooo.'], 4], sleepcap: [['.......oo..', '....ooowwo.', '...obbbboo.', '..obBbbBbo.', '..obbbbbbo.', '.owwwwwwwwo', '..oooooooo.'], 5],
  propel: [['..rrr.ggg..', '.....y.....', '...ooooo...', '..oyrybyo..', '..oyrybyo..', '.ooooooooo.'], 5], cowboy: [['...oo.oo...', '..otToTto..', '..ottttto..', '..oRRRRRo..', 'ottttttttto', '.ooooooooo.'], 5],
  pumpkin: [['.....G.....', '...ooGoo...', '..onNnNno..', '.onnNnNnno.', '.onnnnnnno.', '..ooooooo..'], 5], tiara: [['.....y.....', '...y.p.y...', '..yYyYyYy..', '..yyyyyyy..'], 3],
}
const A = Math.abs, w = '#FFF8E8', k = '#3a2f4a', y1 = '#F6C945', r = '#D9483F'
/** x는 가운데에서, y는 목에서, e는 몸 가장자리까지 */
export const TOP = {
  poncho: (x, y, h) => y === h - 1 ? (x + 20) % 2 ? y1 : '#3f7a45' : y === 0 ? A(x) < 2 ? y1 : '#4E8A5B' : (x + 20) % 4 < 2 ? '#8CC06A' : '#4E8A5B',
  tee: (x, y) => y % 2 ? w : '#3E7CB1',
  knit: (x, y, h) => y === h - 1 ? (x + 20) % 2 ? '#B8604A' : '#CF7459' : y === 0 ? '#F0A483' : (x + 21) % 3 === 0 ? '#F0A483' : '#D97A5C',
  overall: (x, y, h) => y === h ? '#3F5E91' : y === 0 ? A(x) === 2 ? '#4B6FA8' : w : y === 1 && h > 2 ? A(x) > 3 ? w : A(x) === 3 ? y1 : x === 0 ? '#7C9BD0' : '#4B6FA8' : '#4B6FA8',
  hoodie: (x, y, h) => y === 0 && A(x) === 1 ? w : y === h - 1 && A(x) < 3 ? '#4E8A5B' : '#69AD78',
  pajama: (x, y, h) => y === 0 && A(x) === 1 ? '#5E9BD1' : x === 0 && y < h ? w : (x + 20 + y * 2) % 4 === 1 ? w : '#8FBFE8',
  raincoat: (x, y, h) => y === h ? r : x === 0 ? '#C98A1E' : y === 0 && A(x) < 3 ? '#FFE28A' : y1,
  sailor: (x, y, h) => y === 0 ? A(x) < 2 ? r : A(x) % 2 ? '#35578F' : w : y === h - 1 ? (x + 20) % 2 ? '#35578F' : '#2B4878' : x === 0 ? r : w,
  varsity: (x, y, h, e) => y === h - 1 ? (x + 20) % 2 ? w : '#8E2F2C' : x === 0 ? w : A(x) >= e ? '#FFE9A0' : y === 1 && x === 2 ? y1 : '#B8433F',
  puffer: (x, y, h) => y === 0 ? w : x === 0 ? '#8A4A1E' : y === h - 1 ? '#D96A22' : A(x) % 3 === 0 ? '#D96A22' : '#F59A4E',
  floral: (x, y, h) => y === 0 && A(x) < 2 ? w : y === h - 1 ? (x + 20) % 2 ? w : '#F7B3C5' : (x + 21 + y * 3) % 4 === 0 ? '#FFE28A' : '#F08AA5',
  tux: (x, y, h) => y === h ? k : y === 0 ? x === 0 ? r : A(x) === 1 ? w : A(x) === 2 ? '#6A5C82' : k : x === 0 && y === 1 ? w : y === 1 && x === -3 ? w : k,
  santasuit: (x, y, h) => y === h ? k : y === h - 1 ? w : y === 0 ? A(x) < 2 ? w : r : y === 1 && h > 2 ? x === 0 ? y1 : k : r,
  hanbok: (x, y, h) => y === 0 ? A(x) < 2 ? x === 1 ? '#A8322C' : w : '#F6C945' : y === 1 && x === 1 ? '#A8322C' : y === h - 1 && (x + 20) % 3 === 0 ? '#F6C945' : '#D9486A',
}
/** 옷의 꼴. wide(y, h): 그 줄이 몸보다 몇 점 넓은가. long: 다리까지 덮는다(그때 y는 h). hood: 머리에 쓰는 모자의 색 */
export const TOPX = {
  hoodie: { hood: '#69AD78' }, raincoat: { hood: '#F6C945', wide: (y, h) => y === h - 1, long: 1 }, puffer: { wide: (y, h) => y < h - 1 }, poncho: { wide: y => y ? 2 : 1 }, sailor: { wide: y => y === 0 },
  floral: { wide: (y, h) => y === h - 1 ? 2 : y === h - 2 && y > 0 ? 1 : 0 }, hanbok: { wide: (y, h) => y === 0 ? 0 : y === h - 1 ? 2 : 1 }, santasuit: { wide: (y, h) => y === h - 1, long: 1 },
  overall: { long: 1 }, pajama: { long: 1 }, tux: { long: 1 },
}
export const EYES = { hearteye: ['r.r', 'rrr', '.r.'], stareye: ['.y.', 'yYy', 'y.y'] }
/** 목: 띠 색 둘을 번갈아 두르고, 가운데에 그림을 단다 */
export const NECK = {
  acornneck: [['#7A4A24', '#A9774A'], ['.TTT.', 'TtTtT', '.nnn.', '..n..'], 0],
  bandana: [['#D9483F'], ['rrrrrrr', '.rwrwr.', '..rrr..'], 0], tie: [['#FFF8E8'], ['.r.', 'rRr', '.r.', '.r.'], 0], bell: [['#3E7CB1'], ['.y.', 'yYy', 'yoy'], 0], bigbow: [['#F08AA5'], ['oo...oo', 'oppoppo', 'oppoppo', 'oo...oo'], -1], lei: [['#F39AB0', '#F6C945'], ['g.p.y.g'], 1], pearl: [['#FFF8E8', '#C4C0CF'], ['.w.', 'wSw'], 1],
}
export const BACK = { fairywing: ['.ooo..', 'opwpo.', 'oppwpo', '.opppp', '.oBBpp', '..oooo'], dragonwing: ['oo....', 'oro...', 'orrooo', 'orRrrr', 'oRoRrr', 'o..oRr'], bindle: ['..oooo', '.ogggg', 'oggwgg', 'ogwggg', '.ogggw', '..oooo'], leafwing: ['.oooo.', 'ogGggo', 'oggGgg', '.oggGg', '..oggg', '...ooo'], batwing: ['o.....', 'oko...', 'okkooo', 'okkkkk', 'okokkk', 'o..okk'], butterfly: ['.ooo..', 'obBwoo', 'obBBbb', '.oobbb', '.oyBbb', '..oooo'], pack: ['..oooo', '.orrrr', '.orRrr', '.orrrr', '.oRRRR', '..oooo'] }
export const HAND = {
  glim: [['..oo..', '.orro.', 'oyYYyo', 'oYwwYo', 'oyYYyo', '.orro.', '..oo..'], -2],
  posy: [['.p.p..', 'ppypp.', '.ppp..', '..G...', '.GG...', '..G...'], -3], lolly: [['.ooo..', 'orwro.', 'owrwo.', 'orwro.', '.ooo..', '..w...', '..S...'], -4], mug: [['.S..S.', '..S...', 'oooooo', 'owwwwo', '.otto.', '.owwo.', '.oooo.'], -3], novel: [['oooooo', 'obwwbo', 'obBbbo', 'obbbbo', 'oooooo'], -1],
  balloon: [['.oooo.', 'orwrro', 'orrrro', 'orrrro', '.orro.', '..oo..', '..S...', '..S...', '...S..', '..S...'], -8], brolly: [['..oo..', '.orro.', 'orNrro', 'oooooo', '..T...', '..T...', '.TT...'], -4], cheer: [['.oooo.', 'oYyyYo', 'oyYyyo', '.oooo.', '..kk..', '..kk..'], -3], teddy: [['oo..oo', 'otttto', 'ototto', 'otttto', '.ollo.', '.oooo.'], -2], wand: [['..y...', '.yYy..', 'yyYyy.', '.y.y..', '..T...', '..T...'], -4],
}
export const SKIN = { rosy: ['hh'], freckle: ['T.T', '.T.'], hearty: ['h.h', '.h.'], starry: ['.y.', 'yyy'] }
/** 짝꿍 코디: 같이 입으면 이름이 생긴다. [이름, 같이 입을 것, 처음 찾았을 때 하는 말, 힌트] */
export const DUOS = {
  wander: ['떠돌이 제자', ['tanuki', 'bindle'], '저도 물건 팔아 볼래요. 이 단추, 도토리 하나예요', '너구리에게 배운 머리와 짐'],
  nightway: ['밤길 나그네', ['glim', 'poncho'], '어두워도 괜찮아요. 제가 앞에서 비춰 줄게요', '밤길에 두르고 드는 것'],
  santa: ['꼬마 산타', ['santa', 'santasuit'], '선물은 제가 나눠 줄게요. 제일 먼저 집사한테요!', '겨울밤 굴뚝으로 오는 손님'],
  feast: ['명절 아침', ['gat', 'hanbok'], '절 받으세요! 세뱃돈은 도토리로 주세요', '머리에도 몸에도 옛날 옷'],
  rainy: ['비 오는 날', ['raincoat', 'brolly'], '비 와도 하나도 안 무서워요. 웅덩이 밟으러 가요!', '젖지 않게 두 겹으로'],
  sleepy: ['잠옷 파티', ['sleepcap', 'pajama'], '오늘은 늦게까지 안 자도 돼요? 하암…', '머리부터 잘 준비'],
  concert: ['맨 앞줄', ['stareye', 'cheer'], '꺄아! 여기 좀 봐 주세요!', '반짝이는 눈으로 흔들흔들'],
  bookworm: ['책벌레', ['glasses', 'novel'], '쉿, 지금 제일 재미있는 데예요', '동그란 것 너머로 읽는 것'],
  picnic: ['봄 소풍', ['straw', 'floral'], '김밥은 챙겼어요? 저는 꽃을 챙겼어요', '햇볕 가리개와 꽃무늬'],
  gent: ['꼬마 신사', ['mono', 'tux'], '에헴. 간식은 은쟁반에 부탁해요', '눈 하나만 반짝이는 신사'],
  painter: ['동네 화가', ['beret', 'scarf'], '움직이지 마세요. 지금 집사를 그리는 중이에요', '납작한 모자와 줄무늬'],
  spooky: ['호박 밤', ['pumpkin', 'batwing'], '왁! …조금 놀랐죠? 저는 많이 놀랐어요', '주황 머리에 검은 날개'],
  fairy: ['꽃밭 요정', ['butterfly', 'wand'], '소원 하나 말해 봐요. 간식 소원이면 더 좋고요', '날개를 달고 톡, 휘두르면'],
  sheriff: ['동네 보안관', ['cowboy', 'bandana'], '이 책상은 제가 지켜요', '서쪽 마을의 두 가지'],
  slugger: ['4번 타자', ['cap', 'varsity'], '오늘은 꼭 칠 거예요. 공 던져 주세요!', '챙 달린 모자와 점퍼'],
  commute: ['월요일 아침', ['tie', 'mug'], '커피 한 모금만 하고 시작해요, 우리', '목에 하나, 손에 하나'],
  explorer: ['동네 탐험가', ['bucket', 'pack'], '오늘은 화장실 앞까지 가 볼래요', '챙 넓은 모자와 짐'],
  birthday: ['생일 축하해요', ['party', 'balloon'], '누구 생일이에요? 그럼 오늘은 우리 둘 생일로 해요', '뾰족한 모자와 둥둥 뜨는 것'],
}
export const DUOPAY = 15
export const duosOn = l => { const on = new Set(Object.keys(SLOTS).map(k => l?.[k])); return Object.keys(DUOS).filter(k => DUOS[k][1].every(v => on.has(v))) }
/** 카드에는 입은 새 자리만 적는다 */
export const NEW = ['top', 'eye', 'back', 'hand', 'skin', 'aura', ...DYED.map(k => 'd' + k)]
export const worn = l => Object.fromEntries(NEW.filter(k => (l[k] ?? LOOK0[k]) !== LOOK0[k]).map(k => [k, l[k]]))
