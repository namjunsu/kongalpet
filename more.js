// 오래 즐길 거리: 옷장, 소품, 계절 물건, 오늘의 부탁, 배지, 설정값. 글과 숫자만 있다.
/** 설정마다 고를 수 있는 값. 첫 값이 아니라 DEF가 처음 값이다 */
export const OPTS = { talk: [0, 1, 2], size: [2, 3, 4, 5, 6], full: [0, 1], key: [0, 1], act: [0, 1, 2], area: [0, 1, 2, 3, 4, 5], from: [0, 10, 20, 30, 40, 50, 60, 70, 80], to: [20, 30, 40, 50, 60, 70, 80, 90, 100], pro: [0, 1], low: [0, 1, 2], scr: [0, 1, 2, 3, 9], dim: [0, 1, 2], fx: [0, 1], fest: [0, 1], red: [0, 1], offd: [...Array(128).keys()], rest: [0, 30, 60, 90], deco: [0, 1], sib: [0, 1], old: [0, 1], theme: [0, 1, 2, 3, 4, 5, 6, 7], wall: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], wlow: [0, 1], wgo: [0, 1], roam: [0, 1], work: [0, 8, 9, 10], pc: [0, 1], duty: [0, 1], pal: [0, 1, 2], house: [0, 1, 2], ptl: [0, 1, 2], snd: [0, 1], city: [-1, ...Array(18).keys()] }
export const DEF = { talk: 1, size: 4, full: 1, key: 1, act: 1, area: 0, from: 0, to: 100, pro: 0, low: 0, scr: 0, dim: 0, fx: 1, fest: 1, red: 0, offd: 65, rest: 60, deco: 1, sib: 1, old: 0, theme: 0, wall: 0, wlow: 0, wgo: 1, roam: 1, work: 0, pc: 1, duty: 1, pal: 2, house: 2, ptl: 0, snd: 0, city: 0 }
/** 일하는 시간인가. 시작 시각부터 아홉 시간, 점심 한 시간은 뺀다 */
export const atWork = (o, t) => { const d = new Date(t), h = d.getHours(); return !!o.work && !rest(t, o) && h >= o.work && h < o.work + 9 && h !== 12 }
// 옷장. c가 없으면 배지로만 얻는다
import { stars } from './stall.js'; import { rest } from './holi.js'; import { bops } from './monster.js'; import { dishes } from './kitchen.js'; import { WEAR3 } from './luck.js'; import { CLOTHES } from './wardrobe.js'
export const WEAR = {
  clips: { s: 'hat', name: '머리핀 두 개', c: 50 }, ribbon: { s: 'hat', name: '빨간 리본', c: 60 }, beret: { s: 'hat', name: '베레모', c: 90 }, cap: { s: 'hat', name: '야구 모자', c: 120 }, beanie: { s: 'hat', name: '방울 털모자', c: 160 }, wreath: { s: 'hat', name: '꽃관', c: 220 },
  santa: { s: 'hat', name: '산타 모자', c: 300 }, phones: { s: 'hat', name: '헤드폰', c: 400 }, gat: { s: 'hat', name: '갓', c: 550 }, wizard: { s: 'hat', name: '마법사 모자', c: 800 },
  bow: { s: 'acc', name: '나비넥타이', c: 70 }, glasses: { s: 'eye', name: '동그란 안경', c: 100 }, scarf: { s: 'acc', name: '줄무늬 목도리', c: 150 }, shades: { s: 'eye', name: '선글라스', c: 200 }, cape: { s: 'back', name: '빨간 망토', c: 600 }, wings: { s: 'back', name: '작은 날개', c: 1200 },
  party: { s: 'hat', name: '고깔모자' }, grad: { s: 'hat', name: '학사모' }, halo: { s: 'hat', name: '천사 고리' }, crown: { s: 'hat', name: '왕관' }, ...WEAR3, ...CLOTHES,
}
export const DECOR2 = {
  ball: { name: '빨간 공', c: 40, d: '끌어서 던지면 쫓아가요' }, cactus: { name: '선인장', c: 200, d: '조심조심 다가가요' }, books: { name: '책 더미', c: 260, d: '가끔 책을 읽어요' }, mlamp: { name: '버섯등', c: 350, d: '저녁이면 켜져요' }, radio: { name: '라디오', c: 450, d: '노래가 나오면 춤춰요' },
  bench: { name: '나무 벤치', c: 700, d: '앉아서 쉬어요' }, lantern: { name: '청사초롱', c: 750, d: '저녁이면 켜져요' }, bowl: { name: '어항', c: 900, d: '물고기와 눈을 맞춰요' }, tree: { name: '작은 나무', c: 1100, d: '계절마다 색이 바뀌어요' }, jars: { name: '장독대', c: 1400, d: '장이 잘 익었나 들여다봐요' }, piano: { name: '장난감 피아노', c: 1800, d: '한 곡 연주해요' }, tent: { name: '캠핑 텐트', c: 2800, d: '들어가서 놀아요' },
}
export const FINDS2 = {
  petal: ['벚꽃잎', 'spring', 0], dandelion: ['민들레 홀씨', 'spring', 1], kite: ['방패연', 'spring', 2], shell: ['조개껍데기', 'summer', 0], popsicle: ['수박 아이스바', 'summer', 1], firefly: ['반딧불 병', 'summer', 2],
  chestnut: ['알밤', 'fall', 0], mushroom: ['동글 버섯', 'fall', 1], persimmon: ['홍시', 'fall', 2], flake: ['눈 결정', 'winter', 0], mitten: ['벙어리장갑', 'winter', 1], bungeo: ['붕어빵', 'winter', 2], stardust: ['별 조각', 'moon', 1], moonbit: ['달 조각', 'moon', 3],
}
export const SEASON = { spring: '봄', summer: '여름', fall: '가을', winter: '겨울', moon: '밤' }
export const seasonOf = t => ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'fall', 'fall', 'fall', 'winter'][new Date(t).getMonth()]
export const isNight = t => { const h = new Date(t).getHours(); return h >= 21 || h < 6 }
// 오늘의 부탁: [글, 몇 번, 오늘 한 만큼, 부탁할 수 있을 때]
export const WANTS = {
  pet: ['다섯 번 쓰다듬어 주기', 5, t => t.pet], fed: ['간식 하나 주기', 1, t => t.fed, (s, food) => food], finds: ['물건 열 개 찾는 동안 같이 있기', 10, t => t.finds], gift: ['선물 상자 하나 줍기', 1, t => t.gift], time: ['한 시간 같이 있기', 60, t => t.secs / 60 | 0], lift: ['한 번 들어 올려 주기', 1, t => t.lift],
  went: ['친구 집에 한 번 놀러 보내기', 1, t => t.went, s => s.pals.some(p => p.who)], ball: ['공 세 번 던져 주기', 3, t => t.ball, s => s.decor.includes('ball') && !s.stow.includes('ball')], focus: ['한 번 같이 집중하기', 1, t => t.focus], chore: ['미니게임 한 판 하기', 1, t => t.chore], dug: ['광산에서 세 번 캘 동안 같이 있기', 3, t => t.dug, s => s.opt.duty && s.lv >= 3], dress: ['새로 꾸며 주기', 1, t => t.dress],
}
const n = o => Object.keys(o ?? {}).length
// 배지: [이름, 하는 법, 도토리, 됐나, 얼마나 [지금, 끝], 옷]
const B = (name, d, a, to, f, w) => ({ name, d, a, to, f, w })
export const BADGES = {
  help1: B('집으로', '길 위의 친구 하나를 새 가족에게 보내기', 60, 1, s => s.help?.n ?? 0), help12: B('열두 개의 문', '길 위의 친구 열둘을 새 가족에게 보내기', 200, 12, s => s.help?.n ?? 0), help24: B('모두 집에 갔어요', '길 위의 친구를 모두 보내기', 500, 24, s => s.help?.n ?? 0),
  bop10: B('속이 다 시원해', '스트레스 몬스터 10번 터뜨리기', 40, 10, s => bops(s)), bop100: B('스트레스 사냥꾼', '스트레스 몬스터 100번 터뜨리기', 200, 100, s => bops(s)),
  dish5: B('앞치마', '요리 5가지 만들기', 40, 5, s => dishes(s)), dish20: B('동네 요리사', '요리 20가지 만들기', 250, 20, s => dishes(s)),
  rt10: B('챙겨 주는 사이', '알림을 10번 같이 해내기', 40, 10, s => (s.rout ?? []).reduce((a, q) => a + q.c, 0)), rt100: B('하루를 함께', '알림을 100번 같이 해내기', 200, 100, s => (s.rout ?? []).reduce((a, q) => a + q.c, 0)),
  pet1: B('첫 손길', '쓰다듬어 주기', 5, 1, s => s.petted), pet100: B('다정한 손', '100번 쓰다듬기', 40, 100, s => s.petted), pet1000: B('천 번의 손길', '1000번 쓰다듬기', 200, 1000, s => s.petted, 'halo'),
  kind10: B('작은 수집가', '물건 10가지 찾기', 20, 10, s => n(s.finds)), kind25: B('모으는 재미', '물건 25가지 찾기', 80, 25, s => n(s.finds)), kind40: B('도감의 주인', '물건 40가지 찾기', 300, 40, s => n(s.finds), 'crown'),
  lv5: B('쑥쑥', '함께 5일', 20, 5, s => s.days), lv10: B('의젓해요', '함께 10일', 60, 10, s => s.days), lv20: B('듬직해요', '함께 20일', 150, 20, s => s.days), combo: B('변신', '두 재주를 합쳐 변신하기', 50, 1, (s, X) => X.combo ? 1 : 0),
  bond2: B('내 이름은', '「나를 불러요」까지 친해지기', 30, 2, (s, X) => X.bond), bond5: B('단짝', '「단짝이에요」까지 친해지기', 200, 5, (s, X) => X.bond),
  deco1: B('첫 살림', '소품 하나 놓기', 10, 1, s => s.decor.length), deco6: B('아늑한 자리', '소품 6개 모으기', 80, 6, s => s.decor.length), deco12: B('우리 동네', '소품 12개 모으기', 250, 12, s => s.decor.length),
  wear1: B('멋쟁이', '옷 하나 마련하기', 10, 1, s => s.wear.length), wear8: B('옷장이 가득', '옷 8가지 모으기', 150, 8, s => s.wear.length),
  small10: B('소소한 날들', '작은 일 10가지 겪기', 50, 10, s => n(s.small)), small25: B('이야기꾼', '작은 일 25가지 겪기', 150, 25, s => n(s.small), 'party'), diary7: B('일기 일주일', '일기 7장', 40, 7, s => s.diary.length), diary30: B('일기 한 달', '일기 30장', 150, 30, s => s.diary.length),
  want10: B('부탁 해결사', '부탁 10번 들어주기', 40, 10, s => s.wants), want100: B('무엇이든 말해요', '부탁 100번 들어주기', 250, 100, s => s.wants), focus10: B('집중 친구', '10번 같이 집중하기', 60, 10, s => s.focused), focus100: B('몰입의 달인', '100번 같이 집중하기', 300, 100, s => s.focused), dig10: B('새내기 광부', '광산에서 10번 캐기', 30, 10, s => s.dug), dig200: B('베테랑 광부', '광산에서 200번 캐기', 250, 200, s => s.dug), earn1000: B('효도하는 펫', '도토리 1000개 벌어다 주기', 200, 1000, s => s.earned), bread12: B('붕어빵 사장님', '붕어빵 장사에서 별 세 개 모으기', 80, 3, s => ['stall', 'stall2', 'stall3'].reduce((a, k, i) => a + stars(i, s.best[k] ?? 0), 0)), room8: B('집들이', '방 꾸미기 8가지 마련하기', 150, 8, s => s.own.length), hour100: B('함께한 백 시간', '100시간 같이 있기', 200, 100, s => s.secs / 3600 | 0),
  pal1: B('첫 친구', '친구 맺기', 30, 1, s => s.pals.filter(p => p.who).length), went1: B('첫 나들이', '친구 집에 놀러 가기', 20, 1, s => s.pals.reduce((a, p) => a + p.went, 0)), pal30: B('단골손님', '친구와 서른 번 오가기', 150, 30, s => s.pals.reduce((a, p) => a + p.went + p.came, 0)),
  year: B('사계절', '네 계절의 물건을 모두 만나기', 300, 4, s => ['spring', 'summer', 'fall', 'winter'].filter(k => Object.keys(FINDS2).some(f => FINDS2[f][1] === k && s.finds[f])).length), moon: B('달을 주운 밤', '달 조각 찾기', 100, 1, s => s.finds.moonbit ? 1 : 0), album1: B('첫 졸업', '다 키운 펫을 앨범에 남기기', 100, 1, s => s.album.length, 'grad'),
}
