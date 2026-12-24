// 옷장. 입는 자리, 이름과 값, 그림을 한곳에 둔다. 그리는 일은 art.js가 한다
const I = (s, L) => Object.fromEntries(L.map(([k, name, c]) => [k, { s, name, c }]))
export const CLOTHES = {
  ...I('hat', [['bloom', '큰 꽃 핀', 40], ['sproutpin', '새싹 핀', 60], ['bucket', '벙거지 모자', 110], ['straw', '밀짚모자', 140], ['sleepcap', '잠옷 모자', 180], ['propel', '빙글이 모자', 260], ['cowboy', '카우보이 모자', 340], ['pumpkin', '호박 모자', 380], ['tiara', '티아라', 700]]),
  ...I('top', [['tee', '줄무늬 티', 60], ['knit', '포근한 니트', 110], ['overall', '멜빵바지', 130], ['hoodie', '후드티', 150], ['pajama', '물방울 잠옷', 170], ['raincoat', '비옷', 190], ['sailor', '세일러복', 240], ['varsity', '야구 점퍼', 280], ['puffer', '패딩', 320], ['floral', '꽃무늬 원피스', 360], ['tux', '정장', 450], ['santasuit', '산타 옷', 480], ['hanbok', '한복', 650]]),
  ...I('eye', [['hearteye', '하트 안경', 130], ['stareye', '별 안경', 160], ['patch', '안대', 120], ['mono', '외알 안경', 260]]),
  ...I('acc', [['bandana', '반다나', 80], ['tie', '넥타이', 90], ['bell', '방울', 100], ['bigbow', '큰 리본', 170], ['lei', '꽃목걸이', 210], ['pearl', '진주 목걸이', 420]]),
  ...I('back', [['pack', '책가방', 180], ['leafwing', '잎사귀 날개', 300], ['batwing', '박쥐 날개', 500], ['butterfly', '나비 날개', 800]]),
  ...I('hand', [['posy', '꽃 한 송이', 30], ['lolly', '막대사탕', 50], ['mug', '따뜻한 커피', 70], ['novel', '읽던 책', 90], ['balloon', '풍선', 120], ['brolly', '우산', 160], ['cheer', '응원봉', 200], ['teddy', '곰인형', 280], ['wand', '별 요술봉', 400]]),
  ...I('skin', [['rosy', '발그레 볼', 20], ['freckle', '주근깨', 30], ['plaster', '반창고', 40], ['hearty', '하트 볼', 70], ['starry', '별 스티커', 90], ['tear', '눈물 한 방울', 60], ['stache', '콧수염', 150]]),
}
export const SLOTS = { hat: '모자', top: '옷', suit: '재주 옷', eye: '안경', acc: '목', back: '등', hand: '손', skin: '얼굴' }
export const MOVED = { glasses: 'eye', shades: 'eye', cape: 'back', wings: 'back' } // 예전에는 모두 장신구였다
export const DYES = [['원래 색', ''], ['빨강', '#D9483F'], ['주황', '#EE8434'], ['노랑', '#F6C945'], ['초록', '#5FA05A'], ['하늘', '#7CC3E6'], ['파랑', '#3E6FB1'], ['보라', '#8E6BC4'], ['분홍', '#F08AA5'], ['검정', '#4A4658'], ['하양', '#F3EFFA']]
export const DYED = ['hat', 'top', 'eye', 'acc', 'back', 'hand'], PALE = ['wings', 'pearl', 'halo', 'patch', 'phones', 'gat', 'grad'] // 빛깔이 없는 것은 흰색과 검은색도 물들인다
export const LOOK0 = { coat: 0, mark: 0, collar: 1, hat: 'job', acc: 'none', suit: 'job', top: 'none', eye: 'none', back: 'none', hand: 'none', skin: 'none', dhat: 0, dtop: 0, deye: 0, dacc: 0, dback: 0, dhand: 0 }
export const WORN = ['hat', 'suit', 'top', 'eye', 'acc', 'back', 'hand', 'skin', ...DYED.map(k => 'd' + k)]
/** 예전 저장의 안경·망토를 새 자리로 옮긴다 */
export const fixLook = l => { const o = { ...LOOK0, ...l }, s = MOVED[o.acc]; if (s) { if (o[s] === 'none') o[s] = o.acc; o.acc = 'none' } return o }
const ch = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), out = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('')
/** 색을 물들인다. 밝고 어두운 정도는 남기고, 테두리와 흰 부분은 그대로 둔다 */
export function tone(c, dye, all) {
  if (!dye || !/^#[0-9a-f]{6}$/i.test(c)) return c; const a = ch(c), d = ch(DYES[dye][1]), hi = Math.max(...a), flat = hi - Math.min(...a) < 46; if (hi < 72 && !(all && hi > 60) || flat && !all) return c
  const l = (a[0] * .3 + a[1] * .59 + a[2] * .11) / 255, k = l > .72 ? (l - .72) * 1.6 : l < .42 ? -(.42 - l) * 1.1 : 0; return out(d.map(v => k > 0 ? v + (255 - v) * k : v * (1 + k)))
}
export const HAT3 = {
  bloom: [['......p.p..', '.....ppypp.', '......ppp..'], 2], sproutpin: [['...gg.gg...', '..gGggGgg..', '....gGg....', '.....G.....'], 4], bucket: [['...ooooo...', '..obBbbbo..', '..obbbbbo..', '.obbbbbbbo.', 'obbbbbbbbbo', '.ooooooooo.'], 5],
  straw: [['...ooooo...', '..oyYyyyo..', '..orrrrro..', 'oyyyyyyyyyo', '.ooooooooo.'], 4], sleepcap: [['.......oo..', '....ooowwo.', '...obbbboo.', '..obBbbBbo.', '..obbbbbbo.', '.owwwwwwwwo', '..oooooooo.'], 5],
  propel: [['..rrr.ggg..', '.....y.....', '...ooooo...', '..oyrybyo..', '..oyrybyo..', '.ooooooooo.'], 5], cowboy: [['...oo.oo...', '..otToTto..', '..ottttto..', '..oRRRRRo..', 'ottttttttto', '.ooooooooo.'], 5],
  pumpkin: [['.....G.....', '...ooGoo...', '..onNnNno..', '.onnNnNnno.', '.onnnnnnno.', '..ooooooo..'], 5], tiara: [['.....y.....', '...y.p.y...', '..yYyYyYy..', '..yyyyyyy..'], 3],
}
const A = Math.abs, w = '#FFF8E8', k = '#3a2f4a', y1 = '#F6C945', r = '#D9483F'
/** x는 가운데에서, y는 목에서, e는 몸 가장자리까지 */
export const TOP = {
  tee: (x, y) => y % 2 ? w : '#3E7CB1', knit: (x, y, h) => y === h - 1 ? '#A85A45' : (x + y) % 2 ? '#E08A6A' : '#CF7459', overall: (x, y) => y === 0 ? A(x) === 2 || A(x) === 3 ? '#4B6FA8' : w : y === 1 && A(x) === 2 ? y1 : '#4B6FA8',
  hoodie: (x, y, h) => y === 0 && A(x) === 1 ? w : y === h - 1 && A(x) < 3 ? '#4E8A5B' : '#69AD78', pajama: (x, y) => (x + 20 + y * 2) % 4 === 0 ? w : '#8FBFE8', raincoat: (x, y) => x === 0 ? '#C98A1E' : y === 0 && A(x) > 2 ? '#FFE28A' : y1,
  sailor: (x, y) => y === 0 ? A(x) < 2 ? r : '#35578F' : x === 0 && y === 1 ? r : w, varsity: (x, y, h, e) => x === 0 ? w : y === h - 1 ? w : A(x) >= e - 1 ? '#FFE9A0' : '#B8433F', puffer: (x, y) => y % 2 ? '#C9581F' : x === 0 ? w : '#EE8434',
  floral: (x, y, h) => y === h - 1 && (x + 20) % 2 ? w : (x + 21 + y * 3) % 5 === 0 ? '#FFE28A' : '#F08AA5', tux: (x, y) => x === 0 ? r : A(x) === 1 && y === 0 ? w : k, santasuit: (x, y, h) => y === h - 1 ? w : x === 0 ? y ? y1 : w : y === 1 ? k : r,
  hanbok: (x, y, h) => y === 0 ? x === 0 || A(x) === 1 ? w : '#F6C945' : x === 1 && y === 1 ? '#A8322C' : y === h - 1 || y > 1 ? '#D9486A' : '#F6C945',
}
export const EYES = { hearteye: ['r.r', 'rrr', '.r.'], stareye: ['.y.', 'yYy', 'y.y'] }
/** 목: 띠 색 둘을 번갈아 두르고, 가운데에 그림을 단다 */
export const NECK = {
  bandana: [['#D9483F'], ['rrrrrrr', '.rwrwr.', '..rrr..'], 0], tie: [['#FFF8E8'], ['.r.', 'rRr', '.r.', '.r.'], 0], bell: [['#3E7CB1'], ['.y.', 'yYy', 'yoy'], 0], bigbow: [['#F08AA5'], ['oo...oo', 'oppoppo', 'oppoppo', 'oo...oo'], -1], lei: [['#F39AB0', '#F6C945'], ['g.p.y.g'], 1], pearl: [['#FFF8E8', '#C4C0CF'], ['.w.', 'wSw'], 1],
}
export const BACK = { leafwing: ['.oooo.', 'ogGggo', 'oggGgg', '.oggGg', '..oggg', '...ooo'], batwing: ['o.....', 'oko...', 'okkooo', 'okkkkk', 'okokkk', 'o..okk'], butterfly: ['.ooo..', 'obBwoo', 'obBBbb', '.oobbb', '.oyBbb', '..oooo'], pack: ['..oooo', '.orrrr', '.orRrr', '.orrrr', '.oRRRR', '..oooo'] }
export const HAND = {
  posy: [['.p.p..', 'ppypp.', '.ppp..', '..G...', '.GG...', '..G...'], -3], lolly: [['.ooo..', 'orwro.', 'owrwo.', 'orwro.', '.ooo..', '..w...', '..S...'], -4], mug: [['.S..S.', '..S...', 'oooooo', 'owwwwo', '.otto.', '.owwo.', '.oooo.'], -3], novel: [['oooooo', 'obwwbo', 'obBbbo', 'obbbbo', 'oooooo'], -1],
  balloon: [['.oooo.', 'orwrro', 'orrrro', 'orrrro', '.orro.', '..oo..', '..S...', '..S...', '...S..', '..S...'], -8], brolly: [['..oo..', '.orro.', 'orNrro', 'oooooo', '..T...', '..T...', '.TT...'], -4], cheer: [['.oooo.', 'oYyyYo', 'oyYyyo', '.oooo.', '..kk..', '..kk..'], -3], teddy: [['oo..oo', 'otttto', 'ototto', 'otttto', '.ollo.', '.oooo.'], -2], wand: [['..y...', '.yYy..', 'yyYyy.', '.y.y..', '..T...', '..T...'], -4],
}
export const SKIN = { rosy: ['hh'], freckle: ['T.T', '.T.'], hearty: ['h.h', '.h.'], starry: ['.y.', 'yyy'] }
