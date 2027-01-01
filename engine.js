// 규칙만 있는 파일. 화면·시계·저장을 모른다. 일기 그림은 page.js가 그린다.
import { CARRY, levelOf, LOOT, looted, NIGHT as TDGIFT, tell } from './carry.js'; import * as P from './pals.js'; import { goodSecret, newSecret, readCode } from './link.js'; export { online, PALS, parcels, posted, talk, TEXT, VISIT, G0, GN, gturn, gline } from './pals.js'
import { age, GROWN, jobDue, legacy, plus, ripe, STAGE, traitDue } from './days.js'; export { nextMile, miles, STAGE } from './days.js'
import { cleanFst, firstDo, firstLog, fst0, joinFst, whyTrait } from './first.js'; export { firstNow, FST, KNOCK, PTL2, whyTrait } from './first.js'
import { isOpen, YARD } from './opens.js'; export { allOpen, CAVE, isOpen, opened, OPENS, YARD } from './opens.js'
import { cleanHelp } from './shelter.js'; export { FRIENDS, help, homes, now1, STEP } from './shelter.js'
import { bop, cleanMon, soothe } from './monster.js'; export { bop, bops, boo, EASE, eased, FEAR, MON, RAID } from './monster.js'
import { BASIC, DISH, cook as cook1, COFFEE, COOKFOOD, DISHES, dishes, gain, STUFF } from './kitchen.js'; export { BASIC, CHEER, COFFEE, DISH, dishes, recipe, STUFF } from './kitchen.js'
import { cardKey, cardOf, cleanCards, cleanFace, faceNow, snap } from './cards.js'; export { CARD, CARD2, cardKey, cardOf, CMAX, daysOf, faceOf, SHINE, shine } from './cards.js'
import { cleanFur, cleanSnaps } from './snaps.js'; export { cleanFur, SNAPS, snapDo } from './snaps.js'; import { cleanDut, joinDut } from './duet.js'; export { DALL, dends, DUETS, duetNo, duetOf, tell2 } from './duet.js'; import { tell2 as fill2 } from './duet.js'; import { PLAY, PLAYS, TALES1, lineOf, outcome, seenOf, taleText } from './playdate.js'; export { PLAY, PLAYS, TALES1, lineOf, outcome, seenOf }; export const taleOf = (o, me, pal) => taleText(o, o.w === 'came' ? pal : me, o.w === 'came' ? me : pal, (t, n, p) => fill2(t, n, p, josa)); export { FB, feedback, full, SAY, SAYMAX } from './pals.js'; import { cleanFes, festGo as fest1 } from './fest.js'; export { FEST, festOf, festReady, FKEYS } from './fest.js'; import { bless as bless1, cleanBls, said as blessSaid } from './bless.js'; export { gifts, MINE1, said as blessSaid } from './bless.js'; export { addHoli, dateOf, dateSay, holiday, offLine, rest as restDay } from './holi.js'; import { cleanQst, joinQst, finish as qend, later as qlater, letter as qletter } from './quest.js'; export { ALL as QALL, ends as qends, invited, TALES, tell } from './quest.js'; import { cleanRum } from './rumor.js'; export { heard, rumor } from './rumor.js'; import { cleanAsk, cleanRout, first as firstRout, rtMark } from './routine.js'; export { rtAsk, rtReply, timer, clock, RMAX, RT, rtDel, rtDue, packLeft, rtNext, rtSay, runs, rtSet,  } from './routine.js'
import { draw, found, HIDDEN, LUCK, pool, SECRETS, shelf } from './luck.js'; export { GRADE, HIDDEN, LUCK, odds, SECRETS } from './luck.js'; import { ache, HEALED, housed, NEST, news, ROOM_FOR, roomFor } from './lonely.js'; export { ACHE, ache, BACK, HEALED, housed, NEST, ROOM_FOR, roomFor, WEAK } from './lonely.js'; import { DECOR3 } from './furniture.js'; import { answer, cleanDeeds, DEEDS, depth, happen, HEART, lean, words } from './deeds.js'; export { DEEDS, depth, HEART, lean, words }; import { chapters } from './story.js'; export { chapters, STORY } from './story.js'
import { LITTLE as LITTLE1 } from './little.js'; import { COMBOS2, EASY3, FINDS3, FOOD3, JOBS2, LITTLE2, START, TRAITS2 } from './jobs.js'; export const LITTLE = { ...LITTLE1, ...LITTLE2 }
import { cleanEnds } from './payday.js'; import * as DG from './dungeon.js'; export { DG }; import { cleanPtl } from './patrol.js'; import { BOSS as TDBOSS, cleanTd, hold as tdHold, joinTd, learn as tdLearn, lvOf as tdLv, newTd, PALS as TDPALS, record as tdRecord, recordEnd as tdEnd, recordRush as tdRush, RUSHGIFT as TDRUSH, WAVES as TDWAVES, found as tdFound, SKILL as TDSKILL, trainCost as tdCost, unlearn as tdUn, MAPS as TDMAPS } from './td.js'; import { CHORES, ROOM, canMine, chore, cleanRoom, dig, furnish, HOME, MINE, ORES, pure, room, shift, SNACK, wage } from './town.js'; export { canMine, chore, MINE, room, SNACK, wage }; export { CHORES, DAILY, medal, payOf, hasRoom, ROOM, SCREEN } from './town.js'
import { care, EGG, fade, FEEL, feel, letter, TIER, rollRare } from './heart.js'; export { care, EGG, FEEL, feel, letter, TIER }
import { DUOPAY, DUOS, duosOn, DYED, DYES, fixLook, LOOK0, MOVED, NEW, SLOTS, WORN, worn } from './wardrobe.js'; export { DUOPAY, DUOS, duosOn, DYED, DYES, LOOK0, SLOTS, WORN }
import { cleanMind, dayOf, hadLunch, lunch as lunch1, newMind, restMind, recall as recall1, think as think1 } from './mind.js'; export { learn, thought } from './mind.js'
import { cleanEvo, evoDay, EVO, ITCH, nextEvo } from './evo.js'; export { EVO } from './evo.js'; import { away as touring, cleanTour, tourAt, tourMail, tourPay } from './tour.js'; export { away as touring, MAIL, tourAt, tourPay } from './tour.js'
import { cleanPed, comes, EAT, grab, NIGHT, POTION, sellerOf, pitch, here, leaving, PED, unpack } from './peddler.js'; export { HELLO, leftOf, here as peddling, PED, POTION, warnOf, sellerOf, SELLERS, soldBy } from './peddler.js'
import { monday, weekTime, weekUp } from './week.js'; import { cleanTrek } from './commute.js'; import { cleanPlace, DAILY, PLACES as TRIPS, placeOf, SOON, STAY } from './places.js'; export { PLACES as TRIPS, placeLeft, placeOf, STAY } from './places.js'; import { bow, cleanSho, guestDone, guestDue, sho0, SHO, SOUV, shoBook, shoCard, shoDiary, shoEnd, shoHome, shoLate, shoTick, wants as shoGo } from './shore.js'; export { bow, shoBook, shoCard, SOUV } from './shore.js'; import { callDone, callTick, cleanCall } from './caller.js'; import { cleanWish, wishSaid, wishSay } from './wish.js'; export { wishSaid, wishSay, wishText, WISH } from './wish.js'; export { callBook, callCard, willCall } from './caller.js'; import { cleanPack, KINDS, packMarks, packCard as pkCard, packEnd as pkEnd, packGo, packList, packSet as pkSet } from './pack.js'; export { KINDS, packMarks, packMet } from './pack.js'; export { landed, offWork, toWork } from './commute.js'
import { atWork, BADGES, DECOR2, DEF, FINDS2, isNight, OPTS, SEASON, seasonOf, WANTS, WEAR } from './more.js'; export { atWork, BADGES, DEF, isNight, OPTS, SEASON, seasonOf, WANTS, WEAR }
export const PETS = { cat: '고양이', dog: '강아지', rabbit: '토끼', hamster: '햄스터', chick: '병아리', fox: '여우', maltese: '말티즈', shiba: '시바견', jindo: '진돗개', husky: '허스키', corgi: '웰시코기', retriever: '리트리버', poodle: '푸들', bichon: '비숑', pome: '포메라니안', beagle: '비글', cheese: '치즈냥이', tabby: '고등어냥이', tuxedo: '턱시도냥이', calico: '삼색냥이', siamese: '샴고양이', russian: '러시안블루', blackcat: '까만고양이', capybara: '카피바라', hedgehog: '고슴도치', penguin: '펭귄', dachs: '닥스훈트', chihuahua: '치와와', pug: '퍼그', frenchie: '프렌치불독', bulldog: '불독', schnauzer: '슈나우저', westie: '웨스티', yorkie: '요크셔테리어', shihtzu: '시츄', sapsal: '삽살개', collie: '보더콜리', samoyed: '사모예드', dalmatian: '달마시안', doberman: '도베르만', shepherd: '셰퍼드', cocker: '코카스파니엘', bernese: '버니즈', papillon: '파피용', greyhound: '그레이하운드', bullterrier: '불테리어', fold: '스코티시폴드', british: '브리티시', munchkin: '먼치킨', persian: '페르시안', norway: '노르웨이숲', mainecoon: '메인쿤', ragdoll: '랙돌', bengal: '벵갈', sphynx: '스핑크스', abyssinian: '아비시니안', angora: '앙고라', cowcat: '젖소냥이', tortie: '카오스냥이', snowcat: '하얀고양이', raccoon: '너구리', redpanda: '레서판다', panda: '판다', quokka: '쿼카', squirrel: '다람쥐', chinchilla: '친칠라', blackrabbit: '까만토끼', brownrabbit: '갈색토끼', fennec: '사막여우', arcticfox: '북극여우', duck: '오리', parrot: '앵무새', owl: '부엉이', turtle: '거북이', unicorn: '유니콘', phoenix: '피닉스', dragon: '청룡' }
/** 신화 펫: 산책길이나 보통 알에서는 안 나오고, 다이아로 데려오는 신화 알에서만 태어난다. FLY는 바닥에서 떠서 다니는 아이 */
export const MYTH = ['unicorn', 'phoenix', 'dragon'], FLY = ['phoenix', 'dragon'], MYTHEGG = 40, COMMON = () => Object.keys(PETS).filter(k => !MYTH.includes(k))
export const KIND = { 강아지: ['dog', 'maltese', 'shiba', 'jindo', 'husky', 'corgi', 'retriever', 'poodle', 'bichon', 'pome', 'beagle', 'dachs', 'chihuahua', 'pug', 'frenchie', 'bulldog', 'schnauzer', 'westie', 'yorkie', 'shihtzu', 'sapsal', 'collie', 'samoyed', 'dalmatian', 'doberman', 'shepherd', 'cocker', 'bernese', 'papillon', 'greyhound', 'bullterrier'], 고양이: ['cat', 'cheese', 'tabby', 'tuxedo', 'calico', 'siamese', 'russian', 'blackcat', 'fold', 'british', 'munchkin', 'persian', 'norway', 'mainecoon', 'ragdoll', 'bengal', 'sphynx', 'abyssinian', 'angora', 'cowcat', 'tortie', 'snowcat'], '다른 친구': ['rabbit', 'hamster', 'chick', 'fox', 'capybara', 'hedgehog', 'penguin', 'raccoon', 'redpanda', 'panda', 'quokka', 'squirrel', 'chinchilla', 'blackrabbit', 'brownrabbit', 'fennec', 'arcticfox', 'duck', 'parrot', 'owl', 'turtle'], 신화: MYTH }
export const JOBS = {
  fish: { name: '낚시', d: ['화면 아래에 연못이 생겨요', '낚시 솜씨가 늘어 황금잉어가 물어요', '낚시 달인. 귀한 것을 더 자주 낚아요'] },
  thief: { name: '슬쩍', d: ['마우스 근처에서 무언가를 슬쩍해요', '보석을 노리기 시작해요', '슬쩍 달인. 귀한 것을 더 자주 챙겨요'] },
  cook: { name: '요리', d: ['냄비를 걸고 요리를 시작해요', '전설의 라면을 끓일 수 있어요', '요리 달인. 귀한 요리를 더 자주 해요'] },
  garden: { name: '텃밭', d: ['텃밭을 일구고 물을 줘요', '네잎클로버를 찾기 시작해요', '텃밭 달인. 귀한 것을 더 자주 거둬요'] }, ...JOBS2,
}
export const TOPJOB = 6, stars = r => r > 3 ? '★★★+' + (r - 3) : '★'.repeat(r); for (const k in JOBS) JOBS[k].d = [...JOBS[k].d, ...[1, 2, 3].map(n => `${JOBS[k].name} 수련 ${n}단. 귀한 것이 ${['조금', '한층', '훨씬'][n - 1]} 더 나와요${n === 3 ? ' (끝)' : ''}`)] // 달인 위의 수련 세 단계. 다 자란 뒤에도 배울 것이 남는다
export const TRAITS = {
  quick: { name: '빠른 발', d: ['물건을 15% 더 자주 찾아요', '물건을 30% 더 자주 찾아요'] },
  busy: { name: '부지런함', d: ['광산 일을 15% 더 빨리 해요', '광산 일을 30% 더 빨리 해요'] },
  eye: { name: '눈썰미', d: ['귀한 것이 조금 더 나와요', '귀한 것이 훨씬 더 나와요'] },
  save: { name: '저금통', d: ['물건마다 도토리 +1', '물건마다 도토리 +2'] },
  nap: { name: '낮잠 천재', d: ['자면서도 가끔 물건을 찾아요', '자면서도 물건을 자주 찾아요'] }, ...TRAITS2,
}
export const COMBOS = {
  'fish+thief': { id: 'pirate', name: '해적', d: '연못 바닥에서 보물을 건져요' },
  'cook+fish': { id: 'sushi', name: '초밥 장인', d: '낚은 생선으로 초밥을 쥐어요' },
  'fish+garden': { id: 'pond', name: '연못지기', d: '연못에 연꽃을 피워요' },
  'cook+thief': { id: 'night', name: '야식 괴도', d: '밤참을 멋지게 가로채요' },
  'garden+thief': { id: 'melon', name: '서리 대장', d: '달고 큰 것만 골라 와요' },
  'cook+garden': { id: 'diner', name: '시골 밥집 주인', d: '기른 것으로 한 상 차려요' }, ...COMBOS2,
}
// [이름, 나오는 곳, 귀함 0~3]
export const FINDS = {
  leaf: ['단풍잎', 'base', 0], stone: ['예쁜 조약돌', 'base', 0], feather: ['하얀 깃털', 'base', 1], cap: ['반짝 병뚜껑', 'base', 2],
  anchovy: ['멸치', 'fish', 0], crucian: ['붕어', 'fish', 0], boot: ['낡은 장화', 'fish', 1], koi: ['황금잉어', 'fish', 3],
  button: ['단추', 'thief', 0], sock: ['양말 한 짝', 'thief', 0], remote: ['리모컨', 'thief', 1], gem: ['파란 보석', 'thief', 3],
  rice: ['주먹밥', 'cook', 0], egg: ['계란말이', 'cook', 0], tteok: ['떡볶이', 'cook', 1], ramen: ['전설의 라면', 'cook', 3],
  carrot: ['당근', 'garden', 0], berry: ['딸기', 'garden', 0], pumpkin: ['호박', 'garden', 1], clover: ['네잎클로버', 'garden', 3],
  map: ['보물 지도', 'pirate', 1], chest: ['금화 상자', 'pirate', 3], salmon: ['연어 초밥', 'sushi', 1], eggsushi: ['달걀 초밥', 'sushi', 2],
  lotus: ['연꽃', 'pond', 1], frog: ['개구리 친구', 'pond', 3], chicken: ['치킨 다리', 'night', 1], cake: ['케이크 한 조각', 'night', 2],
  melon: ['수박', 'melon', 1], chamoe: ['참외', 'melon', 2], stew: ['된장찌개', 'diner', 1], potato: ['찐 감자', 'diner', 2], ...FINDS2, ...FINDS3, ...DISHES, ...ORES, ...P.KEEPS, ...SOUV, ...LOOT,
}
export const RARE = ['흔함', '가끔', '귀함', '아주 귀함'], VALUE = [1, 2, 5, 20], WEIGHT = [60, 24, 6, .7]
export const DECOR = {
  cushion: { name: '폭신 방석', c: 30, d: '여기서 자요' }, lamp: { name: '등불', c: 150, d: '저녁이면 켜져요' }, flower: { name: '화분', c: 500, d: '햇볕을 좋아해요' },
  post: { name: '빨간 우체통', c: 1200, d: '편지를 기다려요' }, snow: { name: '눈사람', c: 2400, d: '겨울 친구' }, house: { name: '작은 기와집', c: 4500, d: '우리 집이 생겨요' }, ...DECOR2, ...DECOR3,
}
export const NATURES = {
  sweet: { name: '애교쟁이', d: '자꾸 마우스 곁으로 와요' }, slow: { name: '느긋이', d: '틈만 나면 꾸벅꾸벅 졸아요' }, curious: { name: '호기심쟁이', d: '화면 끝까지 다 가 봐야 해요' },
  foodie: { name: '먹보', d: '하루에 두 번 더 먹을 수 있어요' }, proud: { name: '새침데기', d: '좋으면서 안 좋은 척해요' },
}
export const COATS = ['기본색', '크림', '눈송이', '잿빛', '초코', '벚꽃', '민트', '라벤더', '밤하늘', '레몬'], MARKS = ['무늬 없음', '점박이', '반반', '양말', '이마 점', '줄무늬', '하트', '흰 얼굴', '삼색'], COLLARS = ['없음', '빨강', '파랑', '초록', '보라', '분홍', '하늘', '검정']
export const BOND = [[0, '서먹해요', '아직 낯을 가려요'], [10, '눈을 맞춰요', '가끔 마우스 쪽을 바라봐요'], [30, '나를 불러요', '정해 준 말로 나를 불러요'], [90, '졸졸 따라와요', '마우스를 따라올 때가 있어요'], [200, '자랑하러 와요', '귀한 것을 찾으면 곁으로 들고 와요'], [380, '단짝이에요', '가까이 와서 자요']]
const BOND1 = [0, 10, 30, 70, 130, 220] // 첫 판의 단계. 이미 친해진 사이가 멀어지지 않게 옮길 때만 쓴다
const rebond = b => { const i = BOND1.findLastIndex(v => b >= v); return i < 0 ? 0 : i === 5 ? BOND[5][0] + b - 220 : BOND[i][0] + (b - BOND1[i]) / (BOND1[i + 1] - BOND1[i]) * (BOND[i + 1][0] - BOND[i][0]) }
export const bondLv = s => BOND.findLastIndex(b => s.bond >= b[0])
export const FOOD = [...COOKFOOD, 'anchovy', 'crucian', 'koi', 'rice', 'egg', 'tteok', 'ramen', 'carrot', 'berry', 'pumpkin', 'salmon', 'eggsushi', 'chicken', 'cake', 'melon', 'chamoe', 'stew', 'potato', ...FOOD3]
const EASY = ['anchovy', 'crucian', 'rice', 'egg', 'tteok', 'carrot', 'berry', 'pumpkin']
/** 이 물건을 어디에 쓰는지 한 줄(만든 사람: 「먹었는데 뭔지도 모르겠다」). 얻는 순간과 도감에서 보여 준다 */
export const useOf = k => { const I = FINDS[k]; if (!I) return ''; const f = FOOD.includes(k), c = STUFF.includes(k); return I[1] === 'mine' ? `던전 마석 ${DG.MELT[I[2]]}개로 녹여요` : f && c ? '간식 · 요리 재료' : f ? '간식으로 줘요' : c ? '부엌 요리 재료' : '도감에 모아요' }
export const FULL = s => (s.nature === 'foodie' ? 5 : 3) + (s.traits?.belly ?? 0)
const from = (n, k) => { let h = n >>> 0; for (const c of k) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h }
const born = (n, id) => ({ nature: Object.keys(NATURES)[from(n, id + '성격') % 5], fav: EASY[from(n, id + '간식') % EASY.length] })
const fresh = t => ({ day: day(t), spoon: 0, hc: 0, fb: 0, milk: 0, itch: 0, met: 0, near: 0, finds: 0, secs: 0, pet: 0, fed: 0, ate: null, best: null, big: null, hid: 0, gift: 0, lift: 0, ball: 0, dress: 0, focus: 0, dug: 0, same: 0, earn: 0, chore: 0, went: 0, came: 0, alone: 0, pal: null, trip: 0, deed: 0, want: null, paid: [], small: null, rt: {}, deco: 0, help: 0, auto: 0, by: {}, at: 900 + from(t, '작은 일') % 3600 })
const day = t => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}` }
export const josa = (w, a, b) => { const c = w.charCodeAt(w.length - 1) - 0xAC00; return w + (c >= 0 && c < 11172 && c % 28 ? a : b) }
export const combo = s => { const j = Object.keys(s.jobs ?? {}).sort(); return j.length === 2 && j.every(k => s.jobs[k] >= 2) ? COMBOS[j.join('+')] : null }
/** 만나 본 동물. 처음부터 아는 아이들, 같이 산 아이들, 친구네 아이들, 산책길에 본 아이들 */
export const known = s => new Set(s ? [...START, ...(s.met ?? []), ...(s.egg ? [] : [s.pet]), ...(s.pets ?? []).filter(p => !p.egg).map(p => p.pet), ...(s.album ?? []).map(a => a.pet), ...(s.pals ?? []).map(p => p.card?.egg ? null : p.card?.pet).filter(Boolean)] : START)
/** 본 적 있는 변신 */
export const formed = s => new Set([...forms(s), ...(s.album ?? []).map(a => a.combo).filter(Boolean), ...(s.pets ?? []).map(p => combo(p)?.id).filter(Boolean)])
/** 갈아입을 수 있는 변신 옷. 다 자란 뒤 두 주에 하나씩 열린다. 재주는 바뀌지 않는다 */
export const forms = s => { const c = combo(s); return c ? [c.id, ...Object.values(COMBOS).map(o => o.id).filter(id => id !== c.id).slice(0, Math.max(0, Math.floor((s.days - 30) / 14)))] : [] }
export const title = s => { if (s.stage < 3) return STAGE[s.stage]; const c = combo(s); if (c) return c.name; const j = Object.entries(s.jobs).sort((a, b) => b[1] - a[1])[0]; return j ? { fish: '꼬마 낚시꾼', thief: '꼬마 도둑', cook: '꼬마 요리사', garden: '꼬마 농부' }[j[0]] ?? JOBS2[j[0]].kid : '아직 아무것도 몰라요' }

/** 첫 일주일 이야기에서 골랐다(first.js). 그날 일기와 기록에도 남는다 */
export function fstPick(s, k, i, now) { turn(s, now); const e = firstDo(s, String(k), Number(i)); if (!e) return []; const w = firstLog(s).find(q => q[1] === e.id)?.[2]; if (w) { note(s, now, w); s.today.big ??= w + '.' } return [e] }
/** 첫 일주일을 한 장에 적을 줄들 */
export const firstLines = s => { const n = TRAITS[Object.keys(s.traits)[0]]?.name; return firstLog(s, n ? `「${n}」${josa(n, '을', '를').slice(n.length)} 배웠다` : '') }

/** 저장 한 칸 한 칸이 펫 것인지 집 것인지. 바꿔 데려올 때는 펫 것만 바뀐다. create에 칸을 더하면 한쪽에 꼭 적는다 */
export const OF_PET = ['pid', 'pet', 'name', 'hab', 'body', 'bsh', 'lv', 'xp', 'picks', 'offer', 'jobs', 'traits', 'born', 'nature', 'fav', 'favOn', 'bond', 'petAt', 'look', 'rare', 'egg', 'hatched', 'mood', 'care', 'sulk', 'lifts', 'wait', 'shift', 'stage', 'days', 'metAt', 'grewAt', 'heart', 'deeds', 'deed', 'left', 'weak', 'healed', 'fear', 'mind', 'up', 'cdy', 'evo', 'tour']
export const OF_HOME = ['nk', 'nest', 'wk', 'fst', 'pend', 'ptl', 'dg', 'sho', 'clr', 'wsh', 'cave', 'grd', 'vd', 'vr', 'td', 'snaps', 'dut', 'fes', 'qst', 'dgot', 'bls', 'rum', 'tmr', 'rtq', 'trek', 'place', 'ped', 'week', 'weekTold', 'v', 'rev', 'homey', 'uid', 'pets', 'acorn', 'finds', 'decor', 'stow', 'small', 'tips', 'album', 'log', 'last', 'secs', 'petted', 'gift', 'giftOn', 'away', 'wear', 'badge', 'wants', 'spot', 'focus', 'focused', 'pouch', 'dug', 'earned', 'best', 'own', 'room', 'choreAt', 'pals', 'vst', 'ban', 'rep', 'mail', 'mailNew', 'page', 'visit', 'guest', 'call', 'diary', 'hide', 'hidGot', 'today', 'opt', 'met', 'cured', 'dia', 'luck', 'secrets', 'forms', 'sets', 'duos', 'rout', 'cards', 'cardNew', 'mons', 'monN', 'bopAt', 'help', 'open', 'tos', 'pcs', 'pcn']
/** 새로 생긴 펫 칸의 빈 값. 쉬는 아이에게는 적지 않고, 데려올 때 채운다 */
const BLANK = () => ({ up: 0, cdy: null, evo: [], tour: null }), thin = q => { if (!q.up) delete q.up; if (!q.cdy) delete q.cdy; if (!q.evo?.length) delete q.evo; if (!q.tour) delete q.tour; return q }
const rest = s => Object.fromEntries(OF_PET.map(k => [k, s[k]])), PID = v => typeof v === 'string' && /^[\w-]{1,40}$/.test(v)
/** 번호가 없던 예전 펫은 어느 기기에서 옮겨도 같은 번호를 받는다 */
export const pidOf = o => PID(o.pid) ? o.pid : `old-${Math.floor(+o.born) || 0}-${o.pet}`
export const create = (pet, name, now) => ({ v: 1, up: 0, nk: { ...NEWKEY }, hab: undefined, body: 0, bsh: 0, vd: null, vr: null, cdy: null, evo: [], tour: null, fst: fst0(), snaps: [], dut: null, fes: null, cave: null, pend: [], ptl: null, dg: undefined, sho: null, clr: null, wsh: null, nest: undefined, wk: undefined, grd: null, td: null, pcs: [], pcn: 0, tos: [], pid: crypto.randomUUID(), pets: [], met: [], heart: {}, deeds: {}, deed: null, left: 0, weak: 0, healed: 0, fear: 0, mons: {}, monN: '', bopAt: 0, help: { n: 0, st: 0 }, open: 0, cards: [], cardNew: 0, cured: 0, dia: LUCK.start, luck: { n: 0, miss: 0, last: null }, secrets: {}, forms: [], stage: 0, days: 1, metAt: now, grewAt: now, rev: 2, homey: 1, small: {}, stow: [], tips: { food: 0, hide: 0, how: 1, gift: 0 }, pet: PETS[pet] ? pet : 'cat', name: String(name || '콩알').trim().slice(0, 8) || '콩알', lv: 1, xp: 0, acorn: 0, picks: 0, offer: null, jobs: {}, traits: {}, finds: {}, decor: [], album: [], log: [], born: now, last: now, secs: 0, petted: 0, wait: 20, gift: 300, giftOn: 0, away: null, ...born(now, pet), favOn: 0, bond: 0, petAt: 0, look: { ...LOOK0 }, sets: [], duos: [], wear: [], badge: {}, wants: 0, spot: {}, focus: 0, focused: 0, rare: 0, egg: 0, hatched: 0, mood: 60, care: now, sulk: 0, lifts: [], pouch: 0, dug: 0, earned: 0, shift: 180, best: {}, own: [], room: { ...HOME }, choreAt: 0, qst: null, dgot: 0, bls: [], rum: null, tmr: null, rtq: null, trek: null, place: null, ped: null, week: '', weekTold: '', mind: newMind(), uid: crypto.randomUUID(), pals: [], vst: [], ban: [], rep: [], mail: [], mailNew: 0, page: 0, visit: null, guest: null, call: '', diary: [], hide: 0, hidGot: 0, today: fresh(now), opt: { ...DEF }, rout: firstRout() })
const note = (s, now, t) => { s.log.unshift({ t: now, m: t }); s.log.length = Math.min(s.log.length, 40) }

export function options(s) {
  const o = [], own = Object.keys(s.jobs)
  for (const k in JOBS) if (own.includes(k) ? s.jobs[k] < TOPJOB : own.length < 2) o.push({ t: 'job', k, r: (s.jobs[k] ?? 0) + 1 })
  for (const k in TRAITS) if ((s.traits[k] ?? 0) < 2) o.push({ t: 'trait', k, r: (s.traits[k] ?? 0) + 1 })
  return o
}
const shuffle = (a, rnd) => { for (let i = a.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a }
function deal(s, rnd, ev) {
  if (s.offer) return; const J = jobDue(s); if (!J && !traitDue(s)) return; let all = options(s)
  all = all.filter(o => J ? o.t === 'job' && (Object.keys(s.jobs).length < 2 ? o.r === 1 : o.r >= 3) : o.t === 'trait'); if (J && all.length) { const lo = Math.min(...all.map(o => o.r)); all = all.filter(o => o.r === lo) /* 낮은 쪽부터 올린다: 한 재주만 앞서가지 않는다 */ } if (all.length) { all = shuffle(all, rnd); const Y = J ? [] : whyTrait(s).slice(0, 2).map(q => q[0]); /* 첫 버릇은 그동안 해 준 일에서 나온 것이 앞에 온다 */ if (Y.length) all = [...Y.map(k => all.find(o => o.k === k)).filter(Boolean), ...all.filter(o => !Y.includes(o.k))]; s.offer = J ? all : all.slice(0, 3); ev.push({ k: 'offer', job: J ? 1 : 0 }) }
}
/** 오늘 처음 만난 날을 센다. 하루에 한 번, 시계를 되돌려도 늘지 않는다 */
export function meet(s, now, rnd = Math.random) {
  along(s, now); if (s.egg) return []; turn(s, now); if (s.today.met) return []; s.today.met = 1; if (s.metAt > now + 864e5 && s.last <= now) { // 시계가 앞서갔다 돌아온 지 하루가 지났다. 그대로 두면 그날이 올 때까지 자라지 않는다
    s.metAt = now; return [] } const n = plus(s.metAt, now); if (!n) return []; const had = forms(s).length, tale = chapters(s); s.metAt = now; s.days += n; soothe(s, 15 * n); { const g = LUCK.day + (Math.floor(s.days / 7) > Math.floor((s.days - n) / 7) ? LUCK.week : 0); s.dia += g } const F = forms(s), ev = [{ k: 'day', n: s.days, plus: n }]; if (chapters(s) > tale) ev.push({ k: 'story', n: chapters(s) }); if (had && F.length > had) ev.push({ k: 'form', id: F.at(-1), name: Object.values(COMBOS).find(c => c.id === F.at(-1)).name }); note(s, now, `함께한 지 ${s.days}일째예요`); if (s.days % 2 === 0 || n > 1) { const K = known(s), l = COMMON().filter(k => !K.has(k)); if (l.length) { const id = l[rnd() * l.length | 0]; s.met = [...s.met, id]; note(s, now, `산책길에 ${josa(PETS[id], '을', '를')} 만났어요`); ev.push({ k: 'met', id }) } } if (s.weak) { s.weak--; if (!s.weak) { s.healed = 1; s.cured++; note(s, now, HEALED); ev.push({ k: 'healed' }) } } const W = news(s, now, rnd, josa); if (W) { ev.push(W); note(s, now, W.t) } const H = lean(s); if (H) { const g = depth(s); if (H === 'just') { s.acorn += 3 * g; ev.push({ k: 'kind', h: H, a: 3 * g }) } if (H === 'sly') { const id = FOOD[rnd() * FOOD.length | 0]; s.finds[id] = (s.finds[id] ?? 0) + g; ev.push({ k: 'kind', h: H, id, a: g }) } if (H === 'warm') ev.push({ k: 'kind', h: H, a: 0 }, ...closer(s, 3 * g, now)) } deal(s, rnd, ev); return ev
}
/** 보고 있을 때만, 한 번에 한 단계씩 자란다 */
function ripen(s, now, rnd, ev) {
  if (now - s.grewAt < 6e4 && now >= s.grewAt || !ripe(s, now)) return; s.stage++; s.grewAt = now; ev.push({ k: 'grow', stage: s.stage })
  if (s.stage === 4) { for (const k in s.jobs) s.jobs[k] = Math.max(2, s.jobs[k]); const c = combo(s); note(s, now, `${josa(c.name, '이', '가')} 됐어요!`); s.wait = 12; s.today.big = `나는 이제 ${josa(c.name, '이다', '다')}!`; ev.push({ k: 'evolve', id: c.id, name: c.name }) }
  else { note(s, now, s.stage === 5 ? '다 자랐어요!' : `${josa(STAGE[s.stage], '이', '가')} 됐어요`); s.today.big = s.stage === 5 ? '오늘 나는 다 자랐다. 그래도 계속 여기 있을 거다.' : `나는 이제 ${josa(STAGE[s.stage], '이다', '다')}!` } deal(s, rnd, ev)
}
/** 다 자란 뒤의 진화. 가까워지면 하루에 한 번 몸이 간질간질하다고만 흘린다 */
function evolve(s, now, rnd, ev) {
  if (s.stage < 5 || s.offer || s.today.near < 600) return; const d = evoDay(s); if (s.days < d) { if (s.days >= d - 4 && !s.today.itch) { s.today.itch = 1; ev.push({ k: 'itch', t: ITCH[Math.min(ITCH.length - 1, rnd() * ITCH.length | 0)] }) } return }
  const k = nextEvo(s), was = s.look.evo; s.evo.push({ k, d: s.days }); const keep = !!s.look.fur; if (!keep) s.look.evo = k; /* 사진으로 우리 아이 털색을 입혔으면 덮지 않고 받아 두기만 한다 */ s.today.big = keep ? `「${EVO[k].name}」 모습이 생겼다. 그래도 지금 내 털이 좋다.` : `나는 ${EVO[k].name} ${PETS[s.pet]}! 나도 몰랐던 내가 있었다.`; note(s, now, keep ? `「${EVO[k].name}」 모습이 생겼어요. 꾸미기에서 입어 볼 수 있어요` : `${josa(s.name, '이', '가')} 「${EVO[k].name}」 모습으로 진화했어요!`); s.mood = 100; ev.push({ k: 'evo', id: k, was, name: EVO[k].name, say: EVO[k].say, keep })
}
export function roll(s, rnd, now = s.last) {
  const c = combo(s), src = [['base', 1], [seasonOf(now), 1], ...(isNight(now) ? [['moon', .8]] : []), ...Object.entries(s.jobs).map(([k, r]) => [k, 1 + r]), ...(c ? [[c.id, 3]] : [])]
  let x = rnd() * src.reduce((a, b) => a + b[1], 0), from = src[0][0]; for (const [k, w] of src) { from = k; if ((x -= w) < 0) break }
  const r = s.jobs[from] ?? (c?.id === from ? 3 : 1), luck = 1 + .35 * (s.traits.eye ?? 0) + (r >= 3 ? .5 + .12 * (r - 3) : 0)
  const pool = Object.keys(FINDS).filter(k => FINDS[k][1] === from && !(FINDS[k][2] === 3 && r < 2 && from !== 'moon')).map(k => [k, WEIGHT[FINDS[k][2]] * (FINDS[k][2] > 1 ? luck : 1) * (s.finds[k] ? 1 : 1 + .5 * (s.traits.nose ?? 0))])
  x = rnd() * pool.reduce((a, b) => a + b[1], 0); for (const [k, w] of pool) if ((x -= w) < 0) return { id: k, src: from }
  return { id: pool[0][0], src: from }
}
const hours = n => n < 3600 ? `${Math.max(1, Math.round(n / 60))}분` : `${Math.floor(n / 3600)}시간${n % 3600 >= 1800 ? ' 반' : ''}`
/** 그날 정말 있었던 일로만 펫이 일기를 쓴다 */
export function diary(s) {
  const T = s.today, me = s.call || '집사', L = [], P = s.nature === 'proud'
  L.push(T.secs >= 60 ? `${josa(me, '이랑', '랑')} ${hours(T.secs)} 같이 있었다.` : s.days < 2 ? '오늘 처음 만났다.' : '오늘은 혼자 창밖을 봤다. 구름이 재밌었다.')
  const M = []; if (T.big) M.push(T.big); if (T.pal) M.push(T.pal.w === 'went' ? `${T.pal.card.name}네 놀러 갔다 왔다. ${P ? '뭐, 나쁘지 않았다.' : '또 가고 싶다.'}` : `${josa(T.pal.card.name, '이', '가')} 놀러 왔다. ${P ? '내 방석은 안 빌려줬다.' : '내 방석을 빌려줬다.'}`)
  if (T.small && LITTLE[T.small]) M.push(LITTLE[T.small][4]); if (T.trip) M.push('폰에도 다녀왔다. 주머니 속은 생각보다 아늑했다.'); if (T.best) M.push(`${josa(FINDS[T.best][0], '을', '를')} 찾은 게 제일 자랑스럽다.`); if (T.focus) M.push(`${josa(me, '이', '가')} 집중하는 동안 옆에서 조용히 있었다. 나도 잘했다.`); if (T.dug) M.push(`광산에서 ${T.dug}번 캤다. 발이 까매졌다.`); { const d = shoDiary(s); if (d) M.unshift(d) } L.push(...M.slice(0, 3))
  L.push(T.pet > 1 ? `${T.pet}번이나 쓰다듬어 줬다. ${P ? '딱히 좋진 않았다. 조금 좋았다.' : '따뜻했다.'}` : T.pet ? `한 번 쓰다듬어 줬다. ${P ? '나쁘지 않았다.' : '기분이 좋았다.'}` : P ? '나는 혼자서도 잘 논다. 진짜다.' : '나는 나대로 잘 놀았다.')
  if (T.ate) L.push(T.ate === s.fav ? `${josa(FINDS[T.ate][0], '을', '를')} 줬다! 내가 제일 좋아하는 건데 어떻게 알았지.` : `${josa(FINDS[T.ate][0], '을', '를')} 얻어먹었다.`); if (T.hid) L.push('숨바꼭질도 했다. 나는 아주 잘 숨는다.')
  L.push({ sweet: '내일도 옆에 붙어 있어야지.', slow: '졸려서 그만 쓴다.', curious: '내일은 화면 저쪽 끝을 조사할 거다.', foodie: '내일은 뭘 먹을까.', proud: '이 일기는 아무도 보지 마.' }[s.nature]); return L.join(' ')
}
/** 그날 일기에 붙는 그림. 누가 어떤 방에서 무엇을 들고 누구와 있었나 */
export const sketch = s => ({ me: P.card(s), pal: s.today.pal?.card ?? null, went: s.today.pal?.w === 'went' ? 1 : 0, item: s.today.best ?? s.today.ate, room: { ...s.room }, joy: s.today.pet > 1 || s.today.pal ? 1 : 0 })
function pic(p) { const me = washed(p?.me), I = p?.item; return me ? { me, pal: washed(p.pal), went: p.went ? 1 : 0, item: typeof I === 'string' && Object.hasOwn(FINDS, I) ? I : null, room: pure(p.room), joy: p.joy ? 1 : 0 } : null }
function turn(s, now) { if (s.today.day === day(now)) return; if (s.today.secs >= 60) { s.page = 1; s.diary = s.diary.filter(d => d.day !== s.today.day || d.name !== s.name); s.diary.unshift({ day: s.today.day, name: s.name, m: diary(s), p: sketch(s) }); s.diary.length = Math.min(s.diary.length, 60); for (const d of s.diary.slice(20)) delete d.p } { const t = s.today; /* 함께 보낸 날만 센다(자리를 비운 날에 마르지 않는다) */ if (t.secs >= 60 && s.hab) { for (const k of HK) s.hab[k] = Math.floor((s.hab[k] || 0) * .85); retop(s, now) } if (t.secs >= 60) bodyBy(s, (t.fed ? 0 : -8) - 4 * Math.min(2, t.went | 0) - Math.round((s.body ?? 0) * .15), now) } s.today = fresh(now) }
/** 켜 두기만 해도 쌓이는 것은 하루 이만큼까지. 그 뒤로는 물건만 모이고, 귀한 것과 처음 보는 것은 언제나 쳐 준다 */
/** 선물 상자: 함께 있는 시간으로 한 시간 남짓마다 하나, 하루 다섯 개까지. 떨어진 뒤 10분 동안 기다린다 */
export const AUTO = 60, GIFT = { day: 5, a: 15, stay: 600, gap: 3600, more: 1200, shut: 300 }
/** 놀이에 가져갈 물건의 단계가 올랐으면 알린다 */
function bagUp(s, id, was, ev) { if (!CARRY[id]) return; const g = FINDS[id][2], lv = levelOf(id, g, s.finds[id]); if (lv > levelOf(id, g, was) && (lv > 1 || s.days > 1)) { const g = YARD && CARRY[id].g ? 'g' : CARRY[id].s ? 's' : ''; ev.push({ k: 'gear', id, lv, name: FINDS[id][0], t: g ? tell(id, g, lv) : '', at: g === 'g' ? '집 지키기' : g ? '붕어빵 장사' : '수비대 오늘 밤' }) } }
/** 놀이에서 얻은 물건을 들인다. 판마다 종류별로 하나 */
function loot(s, from, L, now) { return looted(from, L).map(id => { const fresh = !s.finds[id]; s.finds[id] = Math.min(1e6, (s.finds[id] ?? 0) + 1); if (fresh) note(s, now, `${josa(FINDS[id][0], '을', '를')} 처음 얻었어요`); return { k: 'loot', id, fresh } }) }
export const choreEnd = (s, k, n, now, L) => { if (k === 'vill' && L && typeof L === 'object') { const v = cleanVd({ d: L.d, b: L.b, n }); if (v) { if (!(s.vd?.d === v.d && s.vd.n >= v.n)) s.vd = v } else if (L.d === undefined && typeof L.i === 'string') { const r = cleanVr({ [L.i]: { n, b: L.b } }); if (r && !(s.vr?.[L.i]?.n >= n)) s.vr = { ...(cleanVr(s.vr) ?? {}), ...r } } } const e = chore(s, k, n, now); if (e.length && s.today.chore <= 3) { bodyBy(s, -5, now); habBy(s, 'a', 6, now) } if (e.length && k === 'pay') { const L1 = cleanEnds([L]).filter(v => !(s.pend ??= []).includes(v)); s.pend.push(...L1) } return e.length && /^stall/.test(k) ? [...e, ...loot(s, 'stall', L, now)] : e }
function find(s, now, rnd, ev) {
  const f = roll(s, rnd, now), I = FINDS[f.id], fresh = !s.finds[f.id]
  s.finds[f.id] = (s.finds[f.id] ?? 0) + 1; s.today.finds++; if (s.hide) s.hidGot++; if (!s.today.best || I[2] > FINDS[s.today.best][2]) s.today.best = f.id; const a0 = VALUE[I[2]] + (s.traits.save ?? 0) + (new Date(now).getHours() >= 18 ? 2 * (s.traits.leave ?? 0) : 0) + (fresh ? 5 : 0), a = a0 && (fresh || I[2] > 1 || (s.today.auto ?? 0) < AUTO) ? a0 : 0; if (I[2] < 2) s.today.auto = (s.today.auto ?? 0) + a; s.acorn += a; const two = I[2] < 3 && s.traits.twin && rnd() < .12 * s.traits.twin ? 1 : 0; s.finds[f.id] += two; bagUp(s, f.id, s.finds[f.id] - 1 - two, ev)
  if (fresh || I[2] > 2) note(s, now, `${josa(I[0], '을', '를')} ${fresh ? '처음 찾았어요' : '또 찾았어요'}`)
  ev.push({ k: 'find', ...f, fresh, a, ...(two && { two }) }); if (!s.tips.food && FOOD.includes(f.id) && s.finds[f.id] > 1) { s.tips.food = 1; ev.push({ k: 'tip', id: 'food' }) }
}
/** 오늘의 작은 일. 덜 겪은 것부터, 가진 재주와 놓은 물건에 맞춰 하나만 생긴다. */
export const littles = (s, now) => Object.keys(LITTLE).filter(k => { const n = LITTLE[k][0], h = new Date(now).getHours(); if (LITTLE[k][5] && h >= 6 && h < 17) return false; return !n || s.jobs[n] || s.decor.includes(n) && !s.stow.includes(n) })
function little(s, now, rnd, ev) {
  if (s.today.small) return; const l = littles(s, now), m = Math.min(...l.map(k => s.small[k] ?? 0)), c = l.filter(k => (s.small[k] ?? 0) === m), own = c.filter(k => LITTLE[k][0]), p = own.length && rnd() < .6 ? own : c, id = p[rnd() * p.length | 0]
  const fresh = !s.small[id]; s.small[id] = (s.small[id] ?? 0) + 1; s.today.small = id; note(s, now, LITTLE[id][2]); ev.push({ k: 'small', id, fresh })
}
/** 폰을 닫아 둔 동안의 산책. 20분에 하나, 열두 개까지 가방에 담아 온다. */
export function stroll(s, now, rnd = Math.random) {
  const sec = (now - s.last) / 1000; if (sec < 0) { s.last = now; return { ev: [], bag: [] } } const ev = away(s, sec, now, rnd), bag = []; s.away = null
  const nap = s.traits.nap ?? 0; for (let i = Math.min(12, Math.floor(sec / (1200 - 200 * nap))); i > 0; i--) { const e = []; find(s, now, rnd, e); bag.push(e.find(x => x.k === 'find')); ev.push(...e.filter(x => x.k !== 'find')) } if (sec > 1200) { little(s, now, rnd, ev); s.gift = Math.max(0, s.gift - GIFT.shut) /* 폰은 켜 둔 시간이 짧아서 닫아 둔 동안도 조금 쳐 준다 */ } return { ev: ev.filter(e => e.k !== 'back'), bag, sec, tale: pocket(s, now, sec, rnd) }
}
// ── 챙겨 보내기 ──
/** 가방에서 들려 보낼 것. 종류마다 가장 많은 것 하나. 귀한 것은 고르지 않는다 */
const packBag = s => { const top = L => L.filter(k => s.finds[k] > 0 && FINDS[k][2] < 2).sort((a, b) => s.finds[b] - s.finds[a])[0] ?? ''; return { eat: top(FOOD), shine: top(['stone', 'shell', 'button', 'stardust', 'copper', 'silver', 'amber'].filter(k => FINDS[k])), soft: top(['leaf', 'feather', 'petal', 'sock', 'dandelion', 'cotton']) } }
const packWord = s => (t, f) => { const w = f ? FINDS[f][0] : '그것'; return t.replace(/\{f([을이은]?)\}/g, (_, c) => c ? josa(w, c, { 을: '를', 이: '가', 은: '는' }[c]) : w).replaceAll('{n}', s.name) }
/** wx: 지금 날씨 이름. 모르면 비워 둔다 */
export const packs = (s, now, wx = s.wx?.now) => s.egg || s.hide || s.visit?.st === 'on' || s.tips.how < 9 ? [] : packList(s, now, day(now), packBag(s), whenOf(wx, now))
export const packCard = s => pkCard(s, packWord(s))
export const packGone = s => s.pack?.k && s.pack.q ? '정말요? 고마워요! 얼른 다녀올게요' : s.pack?.k ? onlyOpen(s.pack.only, s.pack.w, s.pack.k, s.pack.at) ? WHEN[s.pack.w].go : packWord(s)(KINDS[s.pack.k].go, s.pack.f) : ''
/** 방금 고른 것이 그 자리에 남긴 그림 */
export const packPic = (s, p, k) => packMarks(s, p).find(x => x.k === k)?.pic ?? ''
export function packSet(s, k, now, wx = '') { return packs(s, now, wx).length && pkSet(s, k, now, day(now), packBag(s), whenOf(wx, now)) ? [{ k: 'packset', id: k }] : [] }
export function packEnd(s, i, now) { const e = pkEnd(s, Number(i), now, day(now), packWord(s)); if (!e) return []; note(s, now, `${TRIPS[e.place].n}: ${e.t}`); return [post(s, e, now)] }
/** 겪은 일이 엽서로 남는다 */
const post = (s, e, now) => { const id = pcId(s, e); if (id && pcAdd(s, id, faceNow(s), now)) e.pc = id; return e }
/** 폰을 40분 넘게 닫아 두면 그동안 펫이 일 하나를 겪고 온다. 바닷가 일이 먼저고, 하루에 한 번은 집에서 벌인 일이다. 고르기 전까지는 같은 일이 기다린다 */
export function pocket(s, now, sec, rnd = Math.random) {
  if (s.egg || s.hide || s.focus || s.visit?.st === 'on' || s.tips.how < 9) return ''; if (waits(s)) return waits(s); if (s.sho?.now) { shoHome(s, now, day(now), rnd); return 'sho' } if (packGo(s, now, sec, day(now), rnd)) return 'pack'; if (!(sec >= 2400)) return ''
  const home = () => { if (s.today.deed || s.stage < 1) return ''; s.today.deed = 1; return happen(s, 'home', '', rnd) ? 'deed' : '' }
  return s.sho?.day === day(now) && s.sho.n > 0 && home() || (shoHome(s, now, day(now), rnd) ? 'sho' : '') || home()
}
/** 고르기를 기다리는 일. 폰의 첫 화면이 이것을 보여 준다 */
export const waits = s => s.pack?.now ? 'pack' : s.sho?.now?.w ? 'sho' : s.deed ? 'deed' : ''
/** 꺼져 있던 동안. 최대 10시간까지만 쳐 준다. */
export function away(s, sec, now, rnd = Math.random) {
  if (s.egg) { s.egg = Math.max(1, s.egg - sec); s.last = now; return [] }
  const ev = []
  if (sec > 1800) { s.away = { sec: Math.round(sec) }; note(s, now, `${josa(s.name, '이', '가')} 푹 자고 일어났어요`); ev.push({ k: 'back' }) }
  fade(s, sec, true); turn(s, now); dgAway(s, sec, now, rnd, ev); s.last = now; ev.push(...P.social(s, now, 999, rnd)); return ev
}
/** 1초쯤마다 부른다. idle: 사람이 손을 뗀 지 몇 초인지 */
export function tick(s, now, idle = 0, rnd = Math.random) {
  const sec = (now - s.last) / 1000; if (sec < 0) { s.last = now; return [] } if (sec > 120) return away(s, sec, now, rnd)
  if (s.egg) { s.last = now; s.egg = Math.max(0, s.egg - sec); return s.egg ? [] : hatch(s, now) }
  const ev = [], sleep = idle > 300; fade(s, sec * (s.opt.duty ? 1 : .5), sleep); s.last = now; s.secs += sec
  turn(s, now); dgTick(s, sec, now, rnd, ev); ev.push(...shore(s, now, idle, rnd))
  if (!s.hide && weekTime(now) && s.weekTold !== monday(s.today.day) && weekUp(s, now)) { s.weekTold = monday(s.today.day); ev.push({ k: 'week' }) }
  { const w = leaving(s, now); if ((w === 'go' || w === 'late') && !['capybara', 'squirrel'].includes(s.ped.w)) note(s, now, `${josa(sellerOf(s.ped).title, '이', '가')} 떠났어요`); if (w && w !== 'late') ev.push({ k: 'pedgo', w: s.ped.w, soon: +(w === 'soon') }) }
  if (s.pets.length && s.today.near >= 60) { const e = tourMail(s, now); if (e.length) { note(s, now, `${e[0].name}에게서 편지가 왔어요`); ev.push(...e) } }
  { const q = qletter(s, now, idle); if (q.length) { note(s, now, '모험 초대장이 왔어요'); ev.push(...q) } }
  { const w = s.hide ? '' : comes(s, now, idle); if (w) { if (STALL[w]) stall(s, now, w); else unpack(s, now, wares(s, w), w); if (!['capybara', 'squirrel'].includes(w)) note(s, now, `${josa(sellerOf(s.ped).title, '이', '가')} 왔어요`); ev.push({ k: 'ped', w }) } }
  s.today.secs += sec; if (!sleep && !s.hide) { if (idle < 60) s.today.near += sec; if (s.today.near >= 60) ev.push(...meet(s, now, rnd)); /* 만지지 않아도 1분 곁에 있으면 만난 날 */ if (idle < 60 && !s.visit && !s.focus) { ripen(s, now, rnd, ev); evolve(s, now, rnd, ev) } deal(s, rnd, ev) }
  if (s.focus) for (const p of s.pals) if (p.fo > now && P.online(p, now)) (s.today.fw ??= {})[p.id] = (s.today.fw[p.id] ?? 0) + sec
  if (s.focus && now >= s.focus) { const W = s.pals.find(p => s.today.fw?.[p.id] >= 300), b = W && (s.today.duo ?? 0) < 4 ? 6 : 0; s.today.fw = {}; if (W) { s.today.duo = (s.today.duo ?? 0) + 1; s.acorn += b; ev.push({ k: 'duo', name: W.name, a: b }); note(s, now, `${josa(W.name, '과', '와')} 같이 집중했어요`) } s.focus = 0; s.focused++; const a = s.today.focus++ < 4 ? 8 : 0; s.acorn += a; note(s, now, '같이 집중했어요'); ev.push({ k: 'focus', a }) }
  ev.push(...bookDia(s, now)); const so = P.social(s, now, idle, rnd), hf = so.find(e => e.k === 'homefrom'); ev.push(...so); if (hf && (!s.deeds.steal || rnd() < .7)) { if (!s.deeds.steal && !s.deed && s.stage > 0) s.deed = { id: 'steal', f: hf.name }; else happen(s, 'trip', hf.name, rnd) }
  if (!sleep && !s.hide && !s.visit && !s.focus && s.tips.how > 8 && !s.today.deed && s.today.near >= 1200 && rnd() < sec / 900) { s.today.deed = 1; happen(s, 'home', '', rnd) }
  if (sleep) { const n = s.traits.nap ?? 0; if (n && (s.wait -= sec * .25 * n) <= 0) { s.wait = 150 + rnd() * 120; find(s, now, rnd, ev) } return ev } ev.push(...settle(s, now), ...secrets(s, now), ...cards(s, now))
  if ((s.wait -= sec) <= 0) {
    s.wait = (s.secs < 3600 ? 45 + rnd() * 50 : 150 + rnd() * 120) * (1 - .15 * (s.traits.quick ?? 0)) * (isNight(now) ? 1 - .15 * (s.traits.owl ?? 0) : 1); find(s, now, rnd, ev)
  }
  if (canMine(s) && (s.shift -= sec * (1 + .15 * (s.traits.busy ?? 0))) <= 0) { s.shift = shift(s, now, rnd); const f = dig(s, rnd); if (f.fresh) note(s, now, `${josa(FINDS[f.id][0], '을', '를')} 처음 캤어요`); ev.push(f); if (s.pouch >= MINE.bring) ev.push({ k: 'bag' }) }
  if (s.hide) return ev
  if (s.today.secs >= s.today.at) little(s, now, rnd, ev)
  if (s.giftOn > 0) { if ((s.giftOn -= sec) <= 0) { s.giftOn = 0; ev.push({ k: 'giftoff' }) } } else if (s.today.gift < GIFT.day && (s.gift -= sec) <= 0) { s.gift = GIFT.gap + rnd() * GIFT.more; s.giftOn = GIFT.stay; ev.push({ k: 'gift' }) }
  return ev
}
/** 재주 둘로는 구할 수 없는 간식을 좋아하면 영영 못 찾는다. 배운 것 안에서 다시 고른다. */
function refav(s) { if (s.favOn || Object.keys(s.jobs).length < 2 || s.jobs[FINDS[s.fav][1]] || s.finds[s.fav] > 1) return; const l = [...EASY, ...EASY3].filter(k => s.jobs[FINDS[k][1]]); if (l.length) s.fav = l[from(s.born, 'f') % l.length] }
export function pick(s, i, now, rnd = Math.random) {
  const o = s.offer?.[i]; if (!o) return []; const bag = o.t === 'job' ? s.jobs : s.traits, I = (o.t === 'job' ? JOBS : TRAITS)[o.k]
  bag[o.k] = o.r; if (o.t === 'trait' && s.fst && !s.fst.t) s.fst.t = s.days; refav(s); s.offer = null; note(s, now, `${josa(I.name, '을', '를')} ${o.r > 1 ? '더 익혔어요' : '배웠어요'}`); const ev = [{ k: 'learn', t: o.t, id: o.k, r: o.r }]
  if (o.t === 'job' && o.r === 1) s.wait = Math.min(s.wait, 8)
  if (o.t === 'job' && s.stage === 2) { s.stage = 3; s.grewAt = now; s.today.big = `나는 이제 ${josa(title(s), '이다', '다')}!`; ev.push({ k: 'grow', stage: 3, name: title(s) }) } deal(s, rnd, ev); return ev
}
export function takeGift(s, now, rnd = Math.random) { if (!s.giftOn) return []; s.giftOn = 0; s.today.gift++; const a = GIFT.a; s.acorn += a; const ev = [{ k: 'got', a }, ...closer(s, 2, now)]; return ev }
export function buy(s, id, now) { const w = Object.hasOwn(WEAR, id) && WEAR[id]; if (w) { if (!w.c || s.wear.includes(id) || s.acorn < w.c) return []; s.acorn -= w.c; s.wear.push(id); s.look[w.s] = id; s.today.dress++; note(s, now, `${josa(w.name, '을', '를')} 마련했어요`); return [{ k: 'wear', id }] } const D = Object.hasOwn(DECOR, id) && DECOR[id]; if (!D?.c || s.decor.includes(id) || s.acorn < D.c) return []; s.acorn -= D.c; s.decor.push(id); note(s, now, `${josa(D.name, '을', '를')} 놓았어요`); return [{ k: 'decor', id }] }
/** 간식 사기: 도감에 있는 것만 */
export function snack(s, id) { if (!Object.hasOwn(SNACK, id) || !s.finds[id] && !BASIC.includes(id) || s.acorn < SNACK[id]) return []; s.acorn -= SNACK[id]; s.finds[id] = (s.finds[id] ?? 1) + 1; return [{ k: 'snack', id }] }
export function stow(s, id) { if (!s.decor.includes(id)) return []; s.stow = s.stow.includes(id) ? s.stow.filter(k => k !== id) : [...s.stow, id]; return [] }
/** 알. 누가 태어날지는 이때 정해지고 깰 때 드러난다 */
/** 신화 알: 아직 못 만난 신화 펫 가운데 하나가 같은 확률로 나온다. 셋을 다 만났으면 셋 가운데 하나 */
export function layMyth(name, s, now, rnd = Math.random) { const K = known(s), l = MYTH.filter(k => !K.has(k)), L = l.length ? l : MYTH, n = create(L[Math.min(L.length - 1, Math.floor(rnd() * L.length))], name, now); n.egg = EGG; n.hatched = 1; n.days = 0; return n }
export function lay(name, album, now, rnd = Math.random) { const k = COMMON(), s = create(k[Math.min(k.length - 1, Math.floor(rnd() * k.length))], name, now); s.rare = rollRare(album, rnd); s.egg = EGG; s.hatched = 1; s.days = 0; if (s.rare) s.look.coat = 9 + s.rare; return s }
export const first = (pet, name, now, rnd) => pet === 'egg' ? lay(name, [], now, rnd) : create(pet, name, now)
function hatch(s, now) { s.egg = 0; s.born = s.care = s.metAt = s.grewAt = now; s.days = 1; s.today = { ...fresh(now), paid: s.today?.day === day(now) && Array.isArray(s.today.paid) ? s.today.paid : [], want: s.today?.day === day(now) ? s.today.want ?? null : null }; /* 둘째가 태어난 날에도 오늘의 부탁 보상은 한 번만 */ note(s, now, `${josa(s.name, '이', '가')} 알에서 태어났어요`); return [{ k: 'hatch', rare: s.rare }] }
export function warm(s, now) { s.egg = Math.max(0, s.egg - 10); return s.egg ? [{ k: 'egg' }] : hatch(s, now) }
export const grown = s => !s.egg && s.stage === 5, canLeave = grown, canPair = s => !s.egg && s.stage >= 3 // 어른이 되면 둘째 알을 데려와 같이 키울 수 있다
/** 셋째 자리 열기. 다이아로 한 번만 */
export function nest(s, now) { if (s.nest || s.dia < NEST) return []; s.dia -= NEST; s.nest = 1; note(s, now, '집에 셋째 자리를 마련했어요'); return [{ k: 'nest' }] }
/** 같이 사는 아이도 하루가 함께 는다. 바꿔 가며 돌봐도 날짜가 밀리거나 겹치지 않는다 */
function along(s, now) { for (const p of s.pets) { if (p.left !== 0 || p.egg) continue; if (p.metAt > now + 864e5) { p.metAt = now; continue } const n = plus(p.metAt, now); if (n) { p.days += n; p.metAt = now } } }
/** 다 키운 펫은 앨범에 남기고 새 펫을 들인다. 도감·도토리·꾸미기는 이어진다. */
/** stay: 1 지금 펫은 집에서 쉬고 새 아이도 같이 산다. 2 별나라로 여행 보내고 다이아를 받는다. 0 두고 온다 */
export function graduate(s, pet, name, now, rnd = Math.random, stay = 0) {
  if (stay === 1 && housed(s) >= roomFor(s)) return null
  if (!(stay === 1 ? canPair(s) : stay === 3 ? !s.egg && !s.visit && !s.focus : canLeave(s)) || pet !== 'egg' && pet !== 'myth' && !Object.hasOwn(PETS, pet) || pet === 'myth' && (stay !== 1 || s.dia < MYTHEGG)) return null; const card = { pet: s.pet, name: s.name, combo: combo(s)?.id ?? null, lv: s.lv, days: s.days, born: s.born, to: now, look: { ...s.look }, nature: s.nature, rare: s.rare, egg: s.hatched, pets: s.petted, fav: s.favOn ? FINDS[s.fav][0] : '' }
  const n = pet === 'myth' ? layMyth(name, s, now, rnd) : pet === 'egg' ? lay(name, [...s.album, card], now, rnd) : create(pet, name, now); n.album = stay === 1 || stay === 3 ? s.album : [...s.album, card]
  for (const k of ['acorn', 'finds', 'decor', 'opt', 'petted', 'secs', 'today', 'log', 'call', 'diary', 'small', 'stow', 'tips', 'wear', 'badge', 'wants', 'spot', 'focused', 'pouch', 'dug', 'earned', 'best', 'own', 'room', 'uid', 'pals', 'ban', 'rep', 'mail', 'mailNew', 'page', 'met', 'cured', 'dia', 'luck', 'secrets', 'forms', 'sets', 'duos', 'rout', 'cards', 'cardNew', 'mons', 'monN', 'bopAt', 'help', 'open', 'snaps', 'dut', 'fes', 'qst', 'dgot', 'bls', 'rum', 'tmr', 'rtq', 'trek', 'place', 'sho', 'cave', 'ped', 'week', 'weekTold', 'choreAt', 'tos', 'pcs', 'pcn', 'pend', 'ptl', 'dg', 'td', 'grd', 'vd', 'vr', 'clr', 'wsh', 'pack', 'nest', 'wk', 'nk', 'nkp', 'nkv']) if (s[k] !== undefined) n[k] = s[k]
  for (const k in newer(s.nk)) if (s[k] !== undefined && !(k in n)) n[k] = s[k] // 이 판이 모르는 새 칸도 집에 남긴다. 펫에 딸린 것이었으면 새 판이 nkp를 보고 버린다
  const pay = stay === 2 ? tourPay(s) : 0; n.dia += pay - (pet === 'myth' ? MYTHEGG : 0)
  n.pets = [...s.pets, thin({ ...rest(s), left: stay === 2 ? -1 : stay === 3 ? -2 : stay ? 0 : now, ...(stay === 2 && { tour: { at: now, dia: pay, n: 0, done: s.tour?.done ?? 0 } }) })] // 떠난 펫도 통째로 남겨 둔다. 다시 데려올 수 있게
  note(n, now, stay === 3 ? `${josa(s.name, '을', '를')} 보호소에 맡겼어요` : stay === 2 ? `${josa(s.name, '이', '가')} 별나라로 여행을 떠났어요` : stay ? `${josa(s.name, '과', '와')} ${josa(n.name, '이', '가')} 같이 살아요` : `${josa(s.name, '을', '를')} 두고 ${josa(n.name, '을', '를')} 데려왔어요`); return n
}
/** 무럭무럭 우유: 아이마다 한 번, 공짜. 일주일을 건너뛰어 곧 어른이 된다. 안 마시고 키우면 카드 「차근차근」이 남는다 */
export const canSprint = s => !s.egg && s.stage <= 2 && !(s.up > 0) && age(s) < 7
export function sprint(s, now) { if (!canSprint(s)) return []; s.up = 7 - s.days; note(s, now, '무럭무럭 우유를 마셨어요'); return [{ k: 'sprint' }] }
/** 보호소에 맡기기(left -2). 언제든 다시 데려올 수 있고, 맡긴 동안 야위거나 아프지 않다. 같이 사는 아이가 있으면 그 아이가 나오고(같은 s), 없으면 새 알이 온다(새 s) */
export function lodge(s, name, now, rnd = Math.random) { if (s.egg || s.visit || s.focus) return null; const mate = s.pets.find(p => p.left === 0 && !p.egg), old = s.pid, was = s.name; if (!mate) return graduate(s, 'egg', name, now, rnd, 3); swap(s, mate.pid, now); const q = s.pets.find(p => p.pid === old); if (!q) return null; q.left = -2; note(s, now, `${josa(was, '을', '를')} 보호소에 맡겼어요`); return s }
/** 집에 있는 다른 펫과 바꾸기. 집 것은 그대로고, 쉬던 펫은 서운해하지 않는다 */
export function swap(s, pid, now) {
  const i = s.pets.findIndex(q => q.pid === pid); if (i < 0 || s.egg || s.visit || s.focus) return []; const T = s.pets[i], tr = touring(T) ? tourAt(T, now) : ''; if (tr === 'no' || tr === 'undo' && s.dia < T.tour.dia) return []; if (tr === 'undo') s.dia -= T.tour.dia
  const old = thin({ ...rest(s), left: 0 }), q = tr ? { ...T, tour: tr === 'undo' ? T.tour.done ? { ...T.tour, done: 1 } : null : { ...T.tour, done: 1 } } : T, w = ache(s, q, now)
  s.pets = s.pets.map((p, j) => j === i ? old : p); Object.assign(s, BLANK(), q, { care: now, sulk: 0, lifts: [], left: 0, weak: Math.max(q.weak ?? 0, w > 0 ? w * 2 : 0) }); if (w >= 0) s.mood = Math.min(s.mood, 70 - 15 * w); note(s, now, w >= 0 ? `${josa(s.name, '을', '를')} 다시 데려왔어요` : `${josa(s.name, '이', '가')} 놀러 나왔어요`); return [{ k: 'swap', old: old.pid, w }]
}
const closer = (s, n, now) => { const a = bondLv(s); s.bond += n; const b = bondLv(s); if (b > a) { note(s, now, `더 친해졌어요: ${BOND[b][1]}`); return [{ k: 'bond', lv: b }] } return [] }
/** 뽑기 한 번. 받은 소품은 주머니에 넣어 둔다 */
export const pots = s => pool(s, DECOR, WEAR, Object.fromEntries(Object.entries(ROOM).filter(([p]) => p !== 'edge' && p !== 'row')))
export const potName = (t, id) => { const [p, r] = id.split('.'); return t === 'decor' ? DECOR[id].name : t === 'wear' ? WEAR[id].name : ROOM[p][r][0] }
const own1 = (s, t, id) => { if (t === 'decor') { s.decor.push(id); s.stow.push(id) } if (t === 'wear') s.wear.push(id); if (t === 'room') s.own.push(id) }
/** 모험을 끝냈다 */
export function qstEnd(s, id, e, now) { const ev = qend(s, id, e, now); if (ev[0] && id === 'buyout') ev.push(...closer(s, 15, now)); if (ev[0]) note(s, now, `모험 「${ev[0].name}」`); return ev }
export function dutEnd(s, id, k, e, now) { const ev = P.duet(s, id, k, e, now); if (ev[0]) note(s, now, `${josa(ev[0].pal, '과', '와')} 모험 「${ev[0].name}」`); return ev }
export const qstNo = qlater
export function festGo(s, now) { const ev = fest1(s, now); if (ev[0]?.first) note(s, now, `${ev[0].name} 선물을 받았어요`); return ev }
/** 오늘의 진열장에서 하나를 골라 데려온다 */
export const showcase = (s, now) => shelf(pots(s), s.uid + day(now))
export function choose(s, id, now) { const q = showcase(s, now).find(q => q[1] === id); if (!q || s.dia < q[3]) return []; const name = potName(q[0], id); s.dia -= q[3]; own1(s, q[0], id); note(s, now, `진열장에서 ${josa(name, '을', '를')} 데려왔어요`); return [{ k: 'choose', t: q[0], id, g: q[2], name }] }
/** 도감이 찰 때마다 다이아. 이미 지난 것도 한 번에 챙겨 준다 */
export const nextBook = s => LUCK.book.find(n => n > (s.dgot ?? 0)) ?? 0
function bookDia(s, now) { const n = Object.keys(s.finds).length, L = LUCK.book.filter(b => b > (s.dgot ?? 0) && b <= n); if (!L.length) return []; s.dgot = L.at(-1); const a = L.length * LUCK.bonus; s.dia += a; note(s, now, `도감이 ${s.dgot}가지가 됐어요`); return [{ k: 'dia', a, n: s.dgot }] }
export function luck(s, now, rnd = Math.random) { const L = pots(s); if (s.dia < LUCK.cost || !L.length) return []; const [t, id, g] = draw(L, s.luck.miss, rnd), name = potName(t, id); s.dia -= LUCK.cost; own1(s, t, id); s.luck = { n: s.luck.n + 1, miss: g === 3 ? 0 : s.luck.miss + 1, last: { t, id, g, name } }; note(s, now, `뽑기에서 ${josa(name, '이', '가')} 나왔어요`); return [{ k: 'luck', t, id, g, name }] }
/** 떠돌이 상인이 파는 것: 철 지난 물건과 귀한 물건, 싸게 파는 소품·옷·방 가구, 뽑기에만 있던 옷 */
const ODD = [...Object.keys(FINDS2), 'leaf', 'stone', 'feather', 'cap', 'button', 'remote', 'gem', 'clover', 'map', 'lotus', 'frog'].filter(k => !FOOD.includes(k)).map(k => [k, FINDS[k][2]])
/** 달토끼는 먹을 것(요리로만 만드는 것은 빼고), 부엉이는 별과 꿈 */
const EATS = FOOD.filter(k => !DISH[k] && !['anchovy', 'crucian', 'koi'].includes(k)).map(k => [k, FINDS[k][2]]), DARK = ['dreamling', 'stardust', 'nightbloom', 'catcher', 'eyemask', 'moonfish', 'starsheep', 'tinyghost', 'firefly', 'cloudjar', 'crystal', 'moonbit', 'rainbowdream'].map(k => [k, FINDS[k][2]]), bagOf = w => w === 'rabbit' ? EATS : w === 'owl' ? DARK : ODD
function wares(s, w) { const g = wares1(s); if (w === 'rabbit') return { ...g, finds: EATS, k: 4, cost: EAT, room: [], only: [], mine: [] }; const mine = g.mine.filter(q => NIGHT.includes(q[1]) === (w === 'owl')); return { ...g, mine, finds: bagOf(w), ...(w === 'owl' && { only: [] }) } }
function wares1(s) { const L = pots(s), of = (t, f) => L.filter(q => q[0] === t).map(q => [q[1], f(q[1])]).filter(q => q[1] > 0); return { finds: ODD, decor: of('decor', k => DECOR[k].c), wear: of('wear', k => WEAR[k].c), room: of('room', k => { const [p, r] = k.split('.'); return ROOM[p][r][1] }), only: L.filter(q => q[0] === 'wear' && q[2] === 3).map(q => q[1]), mine: [...Object.keys(DECOR).filter(k => DECOR[k].ped && !s.decor.includes(k)).map(k => ['decor', k, DECOR[k].ped]), ...Object.keys(WEAR).filter(k => WEAR[k].ped && !WEAR[k].y && !s.wear.includes(k)).map(k => ['wear', k, WEAR[k].ped])] } }
/** 정해진 때에 오는 셋이 파는 것. off 깎는 값, find 물건 값, milk·candy·sack 다이아 값, min 머무는 시간 */
const STALL = { capybara: { off: .85, find: [15, 45, 120, 420], milk: 4, candy: 2, sack: 2, min: 45 }, squirrel: { off: .5, find: [10, 30, 75, 250], milk: 2, candy: 1, min: 5 }, arcticfox: { milk: 7, candy: 2, min: 120 } }
/** 우유가 쓸모 있는 때: 다 자라기 전 */
const young = s => !s.egg && s.stage < 5 && age(s) < GROWN
function stall(s, now, w, rnd = Math.random) {
  const G = wares1(s), T = STALL[w], one = l => l.length ? l[Math.min(l.length - 1, rnd() * l.length | 0)] : null, L = [], add = q => q && L.push(q), cut = c => Math.max(10, Math.round(c * T.off / 10) * 10)
  const find = () => { const l = ODD.filter(q => !L.some(x => x.id === q[0])), f = l.filter(q => !s.finds[q[0]]); const q = one(f.length ? f : l); add(q && { t: 'find', id: q[0], c: T.find[q[1]] }) }, goods = ks => { const l = ks.flatMap(t => G[t].filter(q => q[1] <= Math.max(700, s.acorn * 3)).map(q => [t, ...q])), q = one(l); add(q && { t: q[0], id: q[1], c: cut(q[2]), was: q[2] }) }
  const pot = (id, c) => add({ t: 'potion', id, c, y: 1 })
  if (w === 'arcticfox') { const k = one(Object.keys(WEAR).filter(k => WEAR[k].y && !s.wear.includes(k))), o = one(G.only), r = one([...ODD, ...DARK].filter(q => q[1] === 3 && !s.finds[q[0]]).map(q => q[0])); add(k && { t: 'wear', id: k, c: WEAR[k].ped, y: 1, only: 2 }); if (young(s)) pot('starmilk', T.milk); add(o && { t: 'wear', id: o, c: 10, y: 1, only: 1 }); add(r && { t: 'find', id: r, c: 5, y: 1 }); pot('twinkle', T.candy) }
  else { if (young(s)) pot('milk', T.milk); find(); if (w === 'capybara') find(); goods(['decor', 'room']); goods(['wear']); pot(one(['big', 'twinkle']), T.candy); if (T.sack) pot('sack', T.sack) }
  const t = new Date(now); pitch(s, now, w, L, w === 'squirrel' ? t.setMinutes(5, 0, 0) : now + T.min * 6e4)
}
/** 지금 못 사는 까닭. 살 수 있으면 빈 글 */
export function cantBuy(s, q, now) { const c = POTION[q.t === 'potion' ? q.id : '']; if (c?.up) return !young(s) ? '다 자라서 필요 없어요' : s.today.milk ? '오늘은 마셨어요' : ''; return c?.h && s.cdy?.to > now ? '먹는 중이에요' : '' }
export const owned = (s, q) => q.t === 'potion' ? false : q.t === 'decor' ? s.decor.includes(q.id) : q.t === 'wear' ? s.wear.includes(q.id) : q.t === 'room' ? s.own.includes(q.id) : false
export const wareName = q => q.t === 'potion' ? POTION[q.id].name : q.t === 'find' ? FINDS[q.id][0] : q.t === 'decor' ? DECOR[q.id].name : q.t === 'wear' ? WEAR[q.id].name : q.t === 'room' ? ROOM[q.id.split('.')[0]][q.id.split('.')[1]][0] : '속을 모르는 보따리'
/** 떠돌이 상인에게 하나 산다. 하나씩만 있다 */
export function bargain(s, i, now, rnd = Math.random) {
  const p = s.ped, q = here(s, now) ? p.L[i] : null; if (!q || p.got.includes(i) || owned(s, q) || cantBuy(s, q, now) || (q.y ? s.dia : s.acorn) < q.c) return []; s[q.y ? 'dia' : 'acorn'] -= q.c; p.got.push(i); p.n++
  if (q.t === 'potion') { const c = POTION[q.id]; if (c.up) { s.up = Math.min(GROWN, (s.up ?? 0) + c.up); s.today.milk = 1 } if (c.h) s.cdy = { k: q.id, to: now + c.h * 36e5 }; if (c.acorn) s.acorn += c.acorn; note(s, now, `${josa(sellerOf(p).title, '이', '가')} 판 ${josa(c.name, '을', '를')} ${c.acorn ? '열었어요' : '먹었어요'}`); return [{ k: 'bargain', t: 'potion', id: q.id, name: c.name, bag: 0, y: 1 }] }
  const bag = q.t === 'bag', id = bag ? grab(bagOf(p.w), rnd) : q.id, was = bag || q.t === 'find' ? s.finds[id] : 1
  if (bag || q.t === 'find') s.finds[id] = (s.finds[id] ?? 0) + 1; else if (q.t === 'decor') s.decor.push(id); else if (q.t === 'wear') s.wear.push(id); else s.own.push(id); const name = bag ? FINDS[id][0] : wareName(q); note(s, now, `${sellerOf(p).title}에게 ${josa(name, '을', '를')} 샀어요`); return [{ k: 'bargain', t: bag ? 'find' : q.t, id, name, bag: +bag, fresh: !was, ...(q.y && { y: 1 }) }]
}
/** 함께한 순간이 카드로 남는다 */
export const cards = (s, now) => { const e = snap(s, now, { combo: combo(s), bond: bondLv(s), lean: lean(s), season: seasonOf(now), hour: new Date(now).getHours(), home: housed(s), dish: dishes(s) }); if (e.length) note(s, now, `카드 「${cardOf(e[0].id).n}」${e[0].n > 1 ? ` 말고도 ${e[0].n - 1}장이` : josa(cardOf(e[0].id).n, '이', '가').slice(-1)} 생겼어요`); return e }
/** 숨은 것을 찾았나 */
function secrets(s, now) { return found(s, now, { full: FULL(s) }).map(k => { const c = SECRETS[k]; s.secrets[k] = now; s.dia += 5; if (c.wear && !s.wear.includes(c.wear)) s.wear.push(c.wear); if (c.form && !s.forms.includes(c.form)) s.forms.push(c.form); note(s, now, `비밀 「${c.name}」을 찾았어요`); return { k: 'secret', id: k } }) }
/** 펫이 저지른 일에 집사가 답한다. id가 다르면(이미 답했으면) 아무 일도 없다 */
export function deed(s, id, i, now) { const e = answer(s, String(id), Number(i)); if (!e) return []; e.t = words(e.t, e.f, josa); note(s, now, e.t.slice(0, 78)); if (e.up) note(s, now, `${josa(s.name, '은', '는')} ${HEART[e.up].name}로 자라고 있어요`); return [e] }
/** 내 루틴: 했다·조금 뒤에·오늘은 넘기기 */
export function routine(s, id, how, now) { turn(s, now); const e = rtMark(s, String(id), how, now); if (!e) return []; s.acorn += e.a; return [e, ...(e.a ? closer(s, 2, now) : [])] }
/** 쓰다듬기. 친해지는 건 3분에 한 번만 센다. */
export function stroke(s, now) { s.petted++; s.today.pet++; const ok = now - s.petAt >= 180e3 || now < s.petAt; if (ok) { s.petAt = now; if ((s.today.hc = (s.today.hc | 0) + 1) <= 6) habBy(s, 'c', 3, now) } return [{ k: 'heart' }, ...(ok ? closer(s, 2 + (s.traits.warm ?? 0), now) : [])] }
/** 몸매: 간식을 먹으면 늘고, 놀거나 나들이를 가면 준다. 벌은 없고 모습과 말만 달라진다. bsh -1 홀쭉 · 0 딱 좋음 · 1 통통 */
export const BODY = { '-1': ['홀쭉해요', '요즘 간식이 뜸했어요. 간식을 주면 금방 돌아와요'], 0: ['딱 좋아요', '잘 먹고 잘 놀고 있어요'], 1: ['통통해요', '간식을 넉넉히 먹었어요. 놀이나 나들이를 하면 가벼워져요'] }
/** 버릇: 어떻게 키웠는지가 쌓여 생긴다. c 쓰다듬기 · a 놀기 · e 간식. 가장 많이 한 것이 버릇이 되고, 안 하면 서서히 옅어진다. 벌은 없다 */
export const HABIT = { c: ['응석받이', '자주 쓰다듬어 줘서 곁에 붙어 있으려 해요'], a: ['장난꾸러기', '같이 자주 놀아서 가만히 있지를 못해요'], e: ['먹보', '간식을 넉넉히 먹어서 간식 시간을 기다려요'], '': ['아직 없어요', '쓰다듬고, 같이 놀고, 간식을 주다 보면 버릇이 생겨요'] }
const HK = ['c', 'a', 'e'], hab0 = () => ({ c: 0, a: 0, e: 0, top: '' })
export const cleanHab = h => { const b = hab0(); if (!h || typeof h !== 'object') return b; for (const k of HK) b[k] = Number.isFinite(h[k]) ? Math.max(0, Math.min(400, Math.round(h[k]))) : 0; b.top = HK.includes(h.top) ? h.top : ''; return b }
function retop(s, now) { const h = s.hab, best = HK.reduce((a, k) => h[k] > h[a] ? k : a, HK[0]); let cur = h.top; if (cur && h[cur] < 18) cur = ''; if (best !== cur && h[best] >= 30 && h[best] >= (cur ? h[cur] + 8 : 0)) { cur = best; note(s, now, `${s.name}에게 「${HABIT[best][0]}」 버릇이 생겼어요`) } h.top = cur }
export function habBy(s, k, d, now) { if (s.egg || !HK.includes(k)) return; s.hab = cleanHab(s.hab); s.hab[k] = Math.min(400, s.hab[k] + d); retop(s, now) }
export function bodyBy(s, d, now) { if (s.egg || s.out || !Number.isFinite(d)) return; const a = s.bsh | 0; s.body = Math.max(-100, Math.min(100, Math.round((s.body ?? 0) + d))); const b = a < 1 && s.body >= 40 ? 1 : a > -1 && s.body <= -40 ? -1 : a === 1 && s.body < 25 || a === -1 && s.body > -25 ? 0 : a; if (b !== a) { s.bsh = b; note(s, now, b > 0 ? `${s.name}의 배가 통통해졌어요` : b < 0 ? `${josa(s.name, '이', '가')} 조금 홀쭉해졌어요` : `${s.name}의 몸매가 딱 좋아졌어요`) } }
export function feed(s, id, now) {
  if (!FOOD.includes(id) || !(s.finds[id] > 1)) return []; if (s.today.fed >= FULL(s)) return [{ k: 'full' }]
  s.finds[id]--; s.today.fed++; bodyBy(s, 5, now); habBy(s, 'e', 5, now); const fav = id === s.fav; if (!s.today.ate || fav) s.today.ate = id; const by = s.today.by?.[id] ?? '', dish = Object.hasOwn(DISHES, id); if (by) delete s.today.by[id]; const first = fav && !s.favOn; if (first) { s.favOn = 1; note(s, now, `제일 좋아하는 건 ${josa(FINDS[id][0], '이었어요', '였어요')}`) }
  if (dish) s.mood = Math.min(100, s.mood + 8); return [{ k: 'eat', id, fav, first, by, dish }, ...closer(s, fav ? 8 : dish ? 5 : 3, now)]
}
/** 오늘의 부탁 셋. 날마다 다르고, 할 수 있는 것만 부탁한다 */
export function wants(s) { const T = s.today; if (!T.want && !s.open && s.days < 2) T.want = ['pet', 'lift', 'fed']; if (!T.want) { const food = FOOD.some(k => s.finds[k] > 1), l = Object.keys(WANTS).filter(k => isOpen(s, { chore: 'job', dress: 'deco.fur', went: 'pals' }[k] ?? k)).filter(k => !WANTS[k][3] || WANTS[k][3](s, food)); T.want = l.sort((a, b) => from(s.born, T.day + a) - from(s.born, T.day + b)).slice(0, 3) } return T.want }
/** 이번 주 미션 셋. 월요일에 바뀐다. 평생 세는 수(쓰다듬기·부탁·집중·같이 있은 시간)가 그 주에 얼마나 늘었는지만 본다. 못 해도 잃는 것은 없다 */
export const WEEKLY = { pet: ['쓰다듬기 40번', 40, s => s.petted], want: ['오늘의 부탁 여섯 개 들어주기', 6, s => s.wants], focus: ['같이 집중 세 번', 3, s => s.focused, s => isOpen(s, 'focus')], time: ['두 시간 같이 있기', 120, s => Math.floor(s.secs / 60)] }, WKPAY = { a: 30, dia: 3 }, BDIA = b => b.a >= 200 ? 2 : 0 // 큰 배지에는 다이아가 붙는다
const wkMon = t => { const d = new Date(t); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d.getTime() }
export function weekly(s, now) { const t = wkMon(now); if (!s.wk || t > s.wk.t) { const l = Object.keys(WEEKLY).filter(k => !WEEKLY[k][3] || WEEKLY[k][3](s)).sort((a, b) => from(7, day(t) + a) - from(7, day(t) + b)).slice(0, 3); s.wk = { t, l, b: Object.fromEntries(l.map(k => [k, WEEKLY[k][2](s)])), paid: [] } } return s.wk }
export const weekAt = (s, k) => Math.max(0, Math.min(WEEKLY[k][1], Math.floor(WEEKLY[k][2](s) - (s.wk?.b[k] ?? 0))))
const cleanWk = w => { if (!w || typeof w !== 'object' || !Number.isFinite(w.t) || !Array.isArray(w.l)) return null; const l = [...new Set(w.l.filter(k => Object.hasOwn(WEEKLY, k)))].slice(0, 3); if (!l.length) return null; return { t: w.t, l, b: Object.fromEntries(l.map(k => [k, Number.isFinite(w.b?.[k]) && w.b[k] >= 0 ? w.b[k] : 0])), paid: [...new Set((Array.isArray(w.paid) ? w.paid : []).filter(k => l.includes(k)))] } }
/** 들어준 부탁과 새 배지를 챙긴다 */
export function settle(s, now) {
  const ev = [], T = s.today; for (const id of wants(s)) if (!T.paid.includes(id) && WANTS[id][2](T) >= WANTS[id][1]) { T.paid.push(id); s.wants++; const all = T.paid.length === 3, a = 10 + (all ? 20 : 0); s.acorn += a; if (all) { s.dia += LUCK.want; note(s, now, '오늘의 부탁을 다 들어줬어요') } ev.push({ k: 'want', id, a, all }) }
  { const K = weekly(s, now); for (const k of K.l) if (!K.paid.includes(k) && weekAt(s, k) >= WEEKLY[k][1]) { K.paid.push(k); const all = K.paid.length === K.l.length; s.acorn += WKPAY.a; if (all) { s.dia += WKPAY.dia; note(s, now, '이번 주 미션을 다 했어요') } ev.push({ k: 'wk', id: k, a: WKPAY.a, all, dia: all ? WKPAY.dia : 0 }) } }
  const X = { combo: combo(s), bond: bondLv(s) }, l = Object.keys(BADGES).filter(k => !s.badge[k] && BADGES[k].f(s, X) >= BADGES[k].to); let a = 0, dia = 0
  for (const k of l) { const b = BADGES[k]; s.badge[k] = now; a += b.a; dia += BDIA(b); if (b.w && !s.wear.includes(b.w)) s.wear.push(b.w); note(s, now, `배지 「${b.name}」${josa(b.name, '을', '를').slice(b.name.length)} 받았어요`) } if (l.length) { s.acorn += a; s.dia += dia; ev.push({ k: 'badge', ids: l, a, dia }) } return ev
}
/** 같이 집중하기. 0이면 그만둔다 */
export function focus(s, min, now, id) { s.today.fw = {}; if (min === 'join') { const p = s.pals.find(p => p.id === id), l = p && P.online(p, now) ? p.fo - now : 0; if (!(l > 6e4 && l <= 50 * 6e4) || s.focus) return []; s.focus = p.fo; return [{ k: 'focusOn', min: Math.ceil(l / 6e4), name: p.name }] } s.focus = [15, 25, 50].includes(min) ? now + min * 6e4 : 0; return s.focus ? [{ k: 'focusOn', min }] : [] }
/** 화면에서 논 것: 들어 올리기, 공 던지기 */
export function did(s, k) { if (k === 'lift' || k === 'ball') s.today[k]++; return [] }
const PLACES = k => Object.hasOwn(DECOR, k) || Object.hasOwn(JOBS, k) || k === 'mine' || /^s:[0-9a-z]{6,12}$/.test(k)
export function spot(s, k, v) { if (k === null) s.spot = {}; else if (PLACES(k) && typeof v === 'number' && v >= 0 && v < 2 /* 1 이상은 옆 모니터(0.9.147) */) s.spot[k] = Math.round(v * 1e4) / 1e4; return [] }
/** 개발자가 보낸 선물. 일하는 시간에는 미뤘다가 준다. 눈치 모드에서는 말없이 주고 기록에만 남긴다 */
export function bless(s, L, now, idle = 0) { const e = bless1(s, L, now, idle, !s.opt.low && atWork(s.opt, now)); if (e[0]) note(s, now, blessSaid(e[0])); return e }
export const setOpt = (s, k, v) => { if (Object.hasOwn(OPTS, k) && OPTS[k].includes(v)) s.opt[k] = v }
export const setLook = (s, k, v) => { if (k === 'fur') { const f = cleanFur(v); if (f) s.look.fur = f; else delete s.look.fur; return }  if (k === 'suit') { if (v === 'job' || v === 'none' || typeof v === 'string' && Object.hasOwn(HIDDEN, v) && s.forms?.includes(v) || typeof v === 'string' && forms(s).includes(v)) s.look.suit = v; return } if (k === 'evo') { if (v === 'none' || typeof v === 'string' && Object.hasOwn(EVO, v) && (!Array.isArray(s.evo) || s.evo.some(e => e.k === v))) s.look.evo = v; return } if (k === 'acc' && typeof v === 'string' && Object.hasOwn(MOVED, v)) k = MOVED[v]; if (Object.hasOwn(SLOTS, k)) { if (v === 'none' || k === 'hat' && v === 'job' || s.wear.includes(v) && WEAR[v].s === k) s.look[k] = v; return } if (k[0] === 'd' && DYED.includes(k.slice(1))) { if (Number.isInteger(v) && v >= 0 && v < DYES.length) s.look[k] = v; return } const L = { coat: COATS, mark: MARKS, collar: COLLARS }; if (Object.hasOwn(L, k) && Number.isInteger(v) && v >= 0 && (v < L[k].length || k === 'coat' && s.rare > 0 && v === 9 + s.rare)) s.look[k] = v }
/** 숨기. until: 다시 나올 시각, 부를 때까지면 Infinity 대신 아주 먼 때 */
/** 한 벌로 갈아입기 */
export const puton = (s, o) => { for (const k of WORN) if (o && Object.hasOwn(o, k)) setLook(s, k, o[k]) }
/** 어울리는 옷을 처음 같이 입으면 이름이 생기고 도토리를 준다 */
export const duo = (s, now) => duosOn(s.look).filter(k => !s.duos.includes(k)).map(id => { s.duos.push(id); s.acorn += DUOPAY; note(s, now, `짝꿍 코디 「${DUOS[id][0]}」${josa(DUOS[id][0], '을', '를').slice(DUOS[id][0].length)} 찾았어요`); return { k: 'pair', id } })
export const saveSet = (s, i) => { if (!Number.isInteger(i) || i < 0 || i > 2) return; while (s.sets.length < 3) s.sets.push(null); s.sets[i] = Object.fromEntries(WORN.map(k => [k, s.look[k] ?? LOOK0[k]])) }
/** 안 입은 새 자리는 적지 않는다. 펫과 앨범이 많아도 한 번에 보낼 수 있게 */
const slim = l => Object.fromEntries(Object.entries(l).filter(([k, v], i) => i < 6 || v !== LOOK0[k]))
const cleanSets = (l, wear) => (Array.isArray(l) ? l.slice(0, 3) : []).map(o => { if (!o || typeof o !== 'object') return null; const q = { wear, look: { ...LOOK0 }, jobs: {}, forms: Object.keys(HIDDEN), stage: 0, days: 0 }; puton(q, o); if (typeof o.suit === 'string' && Object.values(COMBOS).some(c => c.id === o.suit)) q.look.suit = o.suit; return Object.fromEntries(WORN.map(k => [k, q.look[k]])) })
/** 굴 탐험에서 남는 것: 모은 광석, 강화, 도구, 가구, 기념품. 굴 지도는 기기에 두고 저장에는 넣지 않는다 */
export function cleanCave(c) {
  if (!c || typeof c !== 'object' || Array.isArray(c)) return null; const b = {}, n = (v, hi) => Number.isFinite(+v) ? Math.max(0, Math.min(hi, Math.floor(+v))) : 0
  for (const k of ['love', 'treat', 'stg', 'sky', 'tier', 'trips', 'deep', 'won', 'zone']) b[k] = n(c[k], 1e6); for (const k of ['keys', 'fr', 'rel', 'flw', 'stars']) if (c[k] !== undefined) b[k] = n(c[k], 1e6); /* 예전 판에서 온 것에는 없다. 0으로 적으면 있던 것을 지운다 */ b.seed = n(c.seed, 1e9); b.at = n(c.at, 1e14); b.plantAt = n(c.plantAt, 1e14)
  for (const k of ['bank', 'tr', 'gad', 'furn', 'souv', 'grow', 'off']) { if (k === 'off' && c.off === undefined) continue; b[k] = {}; const q = c[k]; if (q && typeof q === 'object' && !Array.isArray(q)) for (const [j, v] of Object.entries(q).slice(0, 80)) if (/^[a-z0-9]{0,12}$/.test(j)) b[k][j] = n(v, 1e6) }
  for (const k of ['size', 'mod', 'wear']) b[k] = typeof c[k] === 'string' && /^[a-z0-9]{0,12}$/.test(c[k]) ? c[k] : ''; return b
}
/** 굴에서 만든 가구는 펫 방이나 띠에도 하나씩 생긴다 */
export const CAVE_GIFT = { rug: ['room', 'rug.paw'], cush: ['decor', 'cushion'], plant: ['room', 'left.plant'], frame: ['room', 'hang.clock'], table: ['room', 'right.stool'], book: ['room', 'left.shelf'], stove: ['room', 'right.fire'], lights: ['room', 'hang.lights'] }
/** 굴 진행을 받아 적고, 새로 만든 가구가 있으면 집에도 들인다 */
import { cleanVd, cleanVr, DAILY as EARN } from './town.js'
/** 집 지키기 기록: n 판, w 이긴 판, lv 열린 센 밤, best 가장 오래 지킨 밤, l 이어서 진 판(이웃이 그만큼 보태 준다) */
export const cleanGrd = g => { if (!g || typeof g !== 'object') return null; const n = (v, m) => Number.isFinite(v) && v > 0 ? Math.min(m, Math.floor(v)) : 0; return { n: n(g.n, 99999), w: n(g.w, 99999), lv: n(g.lv, 9), best: n(g.best, 5), l: n(g.l, 9), rl: n(g.rl, 32767) } }
/** 콩알 수비대: 판의 끝, 재주 배우기와 돌려받기, 친구 훈련, 기술 고르기. 처음 켠 별은 하나에 도토리 열, 다시 하는 판은 하루 한도 안에서 */
/* ── 던전: 펫이 혼자 내려가며 싸운다(dungeon.js). 어린이부터 간다. 나들이·친구네에 가 있는 동안은 멈춘다 ── */
export const dgCan = s => !s.egg && !s.out && s.stage >= 2, dgPow = s => DG.power(s, s.dg ?? DG.dg0(), MYTH.includes(s.pet))
const dgRuns = s => s.dg?.on && dgCan(s) && s.visit?.st !== 'on'
function dgSee(s, now, L, ev) { for (const e of L) { if (e.k === 'dgboss') { s.dia += DG.BOSSDIA; e.dia = DG.BOSSDIA; e.name = DG.DGM[e.id].name; note(s, now, `던전 ${e.f}층에서 ${josa(e.name, '을', '를')} 물리쳤어요`) } ev.push(e) } }
/** 구역 보스를 처음 잡으면 그 보스의 모자를 받는다. 이 보상이 생기기 전에 잡은 보스 것도 챙겨 준다 */
export const DGHAT = ['slimecrown', 'shroomcap', 'gemhorn', 'yetihat', 'magmahorn', 'voidcrown']
function dgGift(s, now, ev) { const q = s.dg; if (!q) return; for (let i = 0; i < DGHAT.length && q.hi >= (i + 1) * DG.STEP; i++) if (!s.wear.includes(DGHAT[i])) { s.wear.push(DGHAT[i]); note(s, now, `${josa(WEAR[DGHAT[i]].name, '을', '를')} 얻었어요`); ev.push({ k: 'dghat', id: DGHAT[i], boss: DG.DGM[DG.ZONES[i].b].name }) } }
function dgTick(s, sec, now, rnd, ev) { if (s.dg && !s.egg) dgGift(s, now, ev); if (!dgRuns(s)) return; const n = Math.max(1, Math.min(120, Math.round(sec))); for (let i = n - 1; i >= 0; i--) dgSee(s, now, DG.step(s.dg, dgPow(s), now - i * 1000, day(now), rnd), ev); dgGift(s, now, ev) }
function dgAway(s, sec, now, rnd, ev) { if (!dgRuns(s)) return; const q = s.dg, f0 = q.hi, n0 = q.n; dgSee(s, now, DG.skip(q, () => dgPow(s), Math.min(36000, Math.floor(sec)), now, day, rnd), ev); if (q.n > n0) { note(s, now, q.hi > f0 ? `던전을 ${q.hi}층까지 내려갔어요` : `던전에서 ${q.n - n0}마리를 물리쳤어요`); ev.push({ k: 'dgaway', n: q.n - n0, f: q.hi, up: q.hi - f0 }) } dgGift(s, now, ev) }
export function dgDo(s, [op, x], now) {
  if (!dgCan(s)) return []; const q = s.dg ??= DG.dg0()
  if (op === 'go') { if (q.on) return []; q.on = 1; q.w = DG.WALK; if (!q.n) note(s, now, `${josa(s.name, '이', '가')} 던전에 처음 들어갔어요`); return [{ k: 'dggo' }] } if (op === 'back') { if (!q.on) return []; q.on = 0; q.foe = null; q.c = 0; return [{ k: 'dghome' }] }
  if (op === 'forge') return DG.forge(q, String(x)) ? [{ k: 'dgforge', id: String(x), n: q.g[x] }] : []; if (op === 'take') { const a = q.bag; if (!a) return []; q.bag = 0; s.acorn += a; return [{ k: 'got', a }] }
  if (op === 'melt') { const id = String(x); if (!Object.hasOwn(ORES, id) || !(s.finds[id] > 1)) return []; s.finds[id]--; const a = DG.MELT[ORES[id][2]]; q.st = Math.min(1e9, q.st + a); return [{ k: 'dgmelt', id, a }] }
  if (op === 'hit') { if (!q.on) return []; DG.help(q); /* 마침 다음 상대를 찾는 중이었어도 펫은 자랑한다 */ return [{ k: 'dghit' }] } if (op === 'snack') { if (q.rest > now) { q.rest = 1; return [{ k: 'dgsnack' }] } return [] } return []
}
export function tdDo(s, [op, x, h, star, wave, nt], now) {
  if (s.egg || s.out) return []; const q = s.td = cleanTd(s.td) ?? newTd(); if (op === 'learn') { tdLearn(q, String(x)); return [] } if (op === 'unlearn') { tdUn(q); return [] } if (op === 'hold') { tdHold(q, String(x)); return [] }
  if (op === 'train') { const k = String(x), c = Object.hasOwn(TDPALS, k) ? tdCost(q, k) : 0; if (!c || s.acorn < c) return []; s.acorn -= c; q.p[k] = tdLv(q, k) + 1; return [] }
  if (op === 'team') { const L = String(x).split(','); q.m = L; s.td = cleanTd(q); return [] }
  if (op === 'found') { if (tdFound(q, String(x))) s.acorn += 10; return [] }
  if (op === 'end') { const w = Math.max(0, Math.min(999, x | 0)), was = q.e, up = tdEnd(q, w), b = 0; s.today.chore = (s.today.chore ?? 0) + 1; s.today.earn = (s.today.earn ?? 0) + b; s.acorn += b; s.mood = Math.min(100, s.mood + 5); if (up && w > 9 && (w / 5 | 0) > (was / 5 | 0)) note(s, now, `끝없는 밤을 ${w}물결까지 버텼어요. 가장 멀리 갔어요`); return [{ k: 'td', i: 0, a: b }] }
  if (op === 'rush') { const n = Math.max(0, Math.min(6, x | 0)), hd = h ? 1 : 0, was = q.r[hd * 2], up = tdRush(q, n, star | 0, hd), b = 0, a = 0, g = TDRUSH[hd]; s.today.chore = (s.today.chore ?? 0) + 1; s.today.earn = (s.today.earn ?? 0) + b; s.acorn += a; s.mood = Math.min(100, s.mood + 5); if (n > 5 && !s.decor.includes(g)) { s.decor.push(g); note(s, now, `대장전에서 여섯 대장을 모두 이기고 「${DECOR[g].name}」${josa(DECOR[g].name, '을', '를').slice(-1)} 받았어요`) } return [{ k: 'td', i: 0, a }] }
  if (op !== 'fight') return []
  const i = Math.max(0, Math.min(5, x | 0)), first = !(q.s[i] & 1), nite = tdNight(s, now) && !h && Array.isArray(nt), b = tdPay(s, star, wave, nite), up = tdRecord(q, i, h ? 1 : 0, star | 0, wave) * (nite ? 1 : 0) /* 도토리는 「오늘 밤」 한 판에서만. 다른 판은 별·기록·친구·기념품만 남는다 */; if (nite) { const w = star & 1 ? TDWAVES : Math.max(0, Math.min(TDWAVES - 1, wave | 0)), nm = v => typeof v === 'string' && /^[a-z]{1,12}$/.test(v) ? v : ''; q.d = [day(now), w]; s.mind.tdn = { d: dayOf(now), won: star & 1, w, top: Object.hasOwn(TDPALS, nt[0]) ? nt[0] : '', it: Object.hasOwn(TDGIFT, nm(nt[1])) && s.finds[nt[1]] ? nt[1] : '' } } s.today.chore = (s.today.chore ?? 0) + 1; s.today.earn = (s.today.earn ?? 0) + b; s.acorn += up * 10 + b; s.mood = Math.min(100, s.mood + 5); const pz = TDBOSS[i].gift; if (star & 1 && !s.decor.includes(pz)) { s.decor.push(pz); note(s, now, `${josa(TDBOSS[i].n, '을', '를')} 막고 기념품 「${DECOR[pz].name}」${josa(DECOR[pz].name, '을', '를').slice(-1)} 가져왔어요`) } if (first && q.s[i] & 1) note(s, now, `${josa(TDMAPS[i].n, '을', '를')} 친구들과 지키고 「${TDSKILL[TDBOSS[i].sk].n}」 기술을 배웠어요`); return [{ k: 'td', i, a: up * 10 + b }]
}
/** 「오늘 밤」을 아직 안 했는가 */
export const tdNight = (s, now) => (s.td?.d?.[0] ?? '') !== day(now)
/** 「오늘 밤」 한 판의 도토리: 이기면 30, 져도 막은 물결마다 2개(20까지). 하루에 한 판이라 예전(이기면 15, 여러 판)보다 한 판이 크다. night가 아니면 0 */
export const tdPay = (s, star, wave, night = 0) => night ? Math.max(0, Math.min(EARN - (s.today.earn ?? 0), star & 1 ? 30 : Math.min(20, Math.max(0, wave | 0) * 2))) : 0
/** 한 판이 끝났다. 도토리는 미니게임과 합쳐 하루 한도까지 */
export function guardEnd(s, r, now) { if (!r || typeof r !== 'object' || s.egg || s.out) return []; const g = cleanGrd(s.grd) ?? cleanGrd({}), n = Math.max(0, Math.min(5, r.n | 0)), won = !!r.won && n === 5, lv = Math.max(0, Math.min(g.lv, r.lv | 0)), a = Math.max(0, Math.min(EARN - (s.today.earn ?? 0), 60 + lv * 3, r.a | 0)), first = won && !g.w; g.n++; g.rl |= (r.rl | 0) & 32767; g.best = Math.max(g.best, n); if (won) { g.w++; g.l = 0; if (lv >= g.lv) g.lv = Math.min(9, lv + 1) } else if (!r.quit) g.l = Math.min(9, g.l + 1); s.grd = g; s.today.chore = (s.today.chore ?? 0) + 1; s.today.earn = (s.today.earn ?? 0) + a; s.acorn += a; s.mood = Math.min(100, s.mood + 5); if (first) note(s, now, '마당에서 다섯 밤을 모두 지켰어요'); return [{ k: 'guard', a, won, n }, ...loot(s, 'yard', r.g, now)] }
export function caveSet(s, c, now) {
  const q = cleanCave(c); if (!q) return []; s.cave = q
  for (const k in CAVE_GIFT) if (s.cave.furn[k]) { const [t, id] = CAVE_GIFT[k]; if (owned(s, { t, id })) continue; if (t === 'decor') s.decor.push(id); else { s.own.push(id); const [slot, v] = id.split('.'); if ((s.room[slot] ?? HOME[slot]) === HOME[slot]) s.room[slot] = v } /* 빈 자리나 처음 그대로인 자리에만 놓는다 */ note(s, now, `굴에서 캔 것으로 ${josa(wareName({ t, id }), '을', '를')} 만들었어요`) }
  return []
}
/** 예전 판 폰에 다녀온 저장에는 그 폰이 모르는 것이 빠져 있다. 모으기만 하고 줄지 않는 것은 집에 있던 것과 합친다 */
export function rejoin(B, o) {
  if (!o || typeof o !== 'object') return o; const n = { ...o }, same = n.pid === B.pid, add = (a, b, key = v => v) => { const l = Array.isArray(a) ? a : [], has = new Set(l.filter(Boolean).map(key)); return [...l, ...b.filter(v => !has.has(key(v)))] }
  for (const k of [...OF_HOME, ...(same ? OF_PET : [])]) if (n[k] === undefined) n[k] = B[k]
  const had = new Set(Array.isArray(n.decor) ? n.decor : []); for (const k of ['wear', 'duos', 'forms', 'decor', 'own', 'met', 'pend']) n[k] = add(n[k], B[k] ?? []); n.stow = add(n.stow, B.stow.filter(k => !had.has(k))); n.cards = add(n.cards, B.cards, cardKey); if (B.pcs && Array.isArray(n.pcs)) n.pcs = add(n.pcs, B.pcs, c => c.id); n.room = { ...B.room, ...n.room }; for (const k of ['badge', 'secrets']) n[k] = { ...B[k], ...n[k] }
  if (Array.isArray(n.pals)) n.pals = n.pals.map(p => { const q = p && (p.mute === undefined || p.mem === undefined || p.log === undefined) && B.pals.find(q => q.id === p.id); return q ? { ...p, mute: p.mute ?? q.mute, mem: p.mem === undefined ? q.mem : p.mem, log: p.log ?? q.log, vs: p.vs ?? q.vs, room: p.room ?? q.room } : p }); n.vst = add(n.vst, B.vst ?? []); if (Array.isArray(n.mail)) n.mail = n.mail.map(m => { const q = m && m.who === undefined && B.mail.find(q => q.at === m.at && q.from === m.from); return q ? { ...m, who: q.who } : m })
  for (const k in { ...SOUV, ...LOOT }) if (B.finds?.[k] && n.finds && typeof n.finds === 'object') n.finds = { ...n.finds, [k]: Math.max(n.finds[k] || 0, B.finds[k]) } // 선물도 재료도 되지 않아 줄어들 일이 없다
  if (B.ptl && !(n.ptl?.n > B.ptl.n)) n.ptl = B.ptl; if (B.dg && !(n.dg?.n > B.dg.n)) n.dg = B.dg; /* 던전도 PC에서만 간다 */ /* 순찰은 PC에서만 한다 */ n.fst = joinFst(B.fst, n.fst); if (B.nest) n.nest = 1; n.td = joinTd(B.td, n.td); if (B.wsh && n.wsh && B.wsh.st > (n.wsh.st | 0)) n.wsh = B.wsh; n.qst = joinQst(B.qst, n.qst); if (B.ped?.cd !== undefined && n.ped?.cd === undefined) n.ped = B.ped; n.fes ??= B.fes; n.best = { ...n.best }; for (const k in B.best) n.best[k] = Math.max(n.best[k] ?? 0, B.best[k]); n.dut = joinDut(B.dut, n.dut); if (same) n.look = { ...B.look, ...n.look }; return n
}
export const FAR = 8.64e15, LOOKS = ['evo', 'fur', 'coat', 'mark', 'collar', 'hat', 'acc', 'suit', 'top', 'eye', 'back', 'hand', 'skin', ...DYED.map(k => 'd' + k)]
/** 처음 안내. 1 누르기, 2 들기, 3 방 열기, 4 간식 주기, 9 끝. 시킨 것을 해 보면 다음으로 간다 */
export function how(s, n, a = []) {
  const k = s.tips.how; if (s.egg || k > 8 && n !== 'how') return []; const to = n === 'how' ? [1, 4, 9].includes(a[0]) && (a[0] !== 4 || k === 3) ? a[0] : 0 : { 1: n === 'stroke' && 2, 2: n === 'did' && a[0] === 'lift' && 3, 4: n === 'feed' && 9 }[k]
  if (!to || to === k) return []; s.tips.how = to; if (to > 1 && to < 9 && !FOOD.some(f => s.finds[f] > 1)) { s.finds.rice = Math.max(1, s.finds.rice | 0) + 3; s.tips.food = 1 } /* 안내에서 하나 먹이고도 두 번 더 줄 수 있게 */
  if (to === 9 && n === 'how' && !s.tips.gift) { s.tips.gift = 1; s.acorn += 30; s.finds.rice = Math.max(1, s.finds.rice | 0) + 3; s.tips.food = 1 } /* 건너뛰어도 첫 선물은 받는다 */ if (to < 9 || n === 'how') return []; const g = s.tips.gift ? 0 : 30; /* 가장 싼 소품(방석)을 바로 살 수 있는 만큼 */ s.tips.gift = 1; s.acorn += g; return [{ k: 'howdone', g }]
}
export function hide(s, until, now) { if (!(until > now)) return []; if (!s.hide) { s.hidGot = 0; s.today.hid++ } s.hide = Math.min(until, FAR); s.giftOn = 0; const tip = s.tips.hide < 2; if (tip) s.tips.hide++; return [{ k: 'hide', tip }] }
export function show(s) { if (!s.hide) return []; s.hide = 0; const n = s.hidGot; s.hidGot = 0; return [{ k: 'show', n }] }
const grew = o => Number.isInteger(o.stage) ? null : legacy(o)
/** 버전이 달라도 오가게: 이 판(HERE)보다 뒤에 생긴 맨 위 칸은 뜻을 몰라도 그대로 실어 나른다.
 * 새 맨 위 칸을 만들면 NEWKEY에 「칸: 처음 생긴 VER」을 적는다(안 적으면 home.test가 멈춘다). 그러면 옛 판 기기에 다녀와도 그 칸이 남는다.
 * 옛 판이 걸러 버리는 것(새 동물·재주·물건 같은 목록 안의 새 이름)을 더할 때는 host.js의 NEED를 올린다. */
export const HERE = 71, NEWKEY = { hab: 61, nest: 63, wk: 64, dg: 70 }
const NKEY = /^[a-z][A-Za-z0-9]{0,15}$/, newer = nk => Object.fromEntries(Object.entries(nk && typeof nk === 'object' ? nk : {}).filter(([k, v]) => NKEY.test(k) && Number.isInteger(v) && v > HERE && v < 1e6).slice(0, 40))
function carry(o, b) { const N = newer(o.nk); let room = 30000, any = 0; b.nk = { ...NEWKEY }; for (const k in N) { if (k in b || o[k] === undefined) continue; let n; try { n = JSON.stringify(o[k]).length } catch { continue } if (n > room) continue; room -= n; b[k] = structuredClone(o[k]); b.nk[k] = N[k]; any = 1 } if (any) { b.nkp = typeof o.nkp === 'string' ? o.nkp.slice(0, 60) : b.pid; b.nkv = Math.min(HERE, Number.isInteger(o.nkv) ? o.nkv : HERE) } }
/** 옛 판 기기에서 새 아이로 바뀌었으면, 그 기기가 몰라서 그대로 둔 「펫에 딸린 칸」은 앞 아이 것이니 버린다 */
function unstale(o) { if (!o || typeof o !== 'object' || typeof o.nkp !== 'string' || o.nkp === pidOf(o)) return o; const n = { ...o }; for (const k of OF_PET) if (NEWKEY[k] > (Number.isInteger(o.nkv) ? o.nkv : 0)) delete n[k]; return n }
export const load = o => { if (!o || o.v !== 1 || !PETS[o.pet] || typeof o.lv !== 'number') return null; const b = create(o.pet, o.name, o.born ?? 0); const s = { ...b, ...o, ...grew(o), open: o.open === 0 ? 0 : 1, rev: 2, pid: pidOf(o), pets: (Array.isArray(o.pets) ? o.pets : []).filter(q => PETS[q?.pet]).map(q => ({ ...rest(create(q.pet, q.name, q.born ?? 0)), ...q, ...grew({ last: o.last, ...q }), pid: pidOf(q) })), lifts: [], fst: cleanFst(o.fst, o.days ?? 1, o.pets?.length), care: o.care ?? o.last ?? 0,  uid: o.uid ?? b.uid, pals: Array.isArray(o.pals) ? o.pals : [], mail: Array.isArray(o.mail) ? o.mail : [], small: { ...o.small }, mind: cleanMind(o.mind, k => Object.hasOwn(FINDS, k)), stow: Array.isArray(o.stow) ? o.stow : [], tips: { ...b.tips, how: 9, ...o.tips }, opt: { ...b.opt, ...o.opt }, spot: { ...o.spot }, best: { ...o.best }, own: [...(o.own ?? [])], room: { ...b.room, ...o.room }, badge: { ...o.badge }, rout: Array.isArray(o.rout) ? o.rout : b.rout, cards: Array.isArray(o.cards) ? o.cards : [], today: { ...b.today, ...o.today, rt: { ...o.today?.rt }, paid: [...(o.today?.paid ?? [])] }, look: fixLook(o.look), sets: Array.isArray(o.sets) ? o.sets : [], duos: Array.isArray(o.duos) ? o.duos : [] }; for (const q of s.pets) q.look = fixLook(q.look); if (s.picks) { s.acorn += 25 * Math.min(99, s.picks); s.picks = 0; s.offer = null } if (!o.homey) furnish(s); if (o.rev !== 2) s.bond = rebond(s.bond); if (EASY.includes(s.fav) && s.jobs && s.finds) refav(s); if (!Array.isArray(o.pcs)) { s.pcs = undefined; if (!s.egg) pcOld(s, faceNow(s)) } s.nk = { ...newer(o.nk), ...NEWKEY }; return s }
/** 다른 기기에서 온 펫. 아는 칸만, 맞는 값만 옮겨 담는다. */
export function clean(o) {
  o = unstale(o)
  const s = load(o); if (!s) return null; const num = (v, a, b, d = 0) => typeof v === 'number' && v >= a && v <= b ? v : d, str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '', has = Object.hasOwn, b = create(o.pet, str(o.name, 8), num(o.born, 0, FAR)), T = 1e9
  const map = (x, L, m) => Object.fromEntries(Object.entries(x ?? {}).filter(([k, v]) => has(L, k) && Number.isInteger(v) && v > 0 && v <= m)), arr = (x, n) => Array.isArray(x) ? x.slice(0, n) : []
  for (const k of ['acorn', 'bond', 'petted', 'secs', 'xp']) b[k] = num(s[k], 0, T); b.lv = Math.floor(num(s.lv, 1, 999, 1)); b.stage = Math.floor(num(s.stage, 0, 5, 3)); b.days = Math.floor(num(s.days, 0, 9999, 1)); b.up = Math.floor(num(s.up, 0, GROWN, 0)); b.cdy = POTION[has(POTION, s.cdy?.k) ? s.cdy.k : '']?.h ? { k: s.cdy.k, to: num(s.cdy.to, 0, FAR) } : null; b.metAt = num(s.metAt, 0, FAR); b.grewAt = num(s.grewAt, 0, FAR); b.wait = num(s.wait, 0, 999, 60); b.gift = num(s.gift, 0, 9999, 300); b.petAt = num(s.petAt, 0, FAR); b.favOn = s.favOn ? 1 : 0
  b.jobs = Object.fromEntries(Object.entries(map(s.jobs, JOBS, TOPJOB)).slice(0, 2)); b.traits = map(s.traits, TRAITS, 2); if (b.stage > 3 && !combo(b)) b.stage = 3; if (b.stage < 3) b.jobs = {}; b.finds = map(s.finds, FINDS, T); b.decor = [...new Set(arr(s.decor, 60))].filter(k => has(DECOR, k)); b.stow = [...new Set(arr(s.stow, 60))].filter(k => b.decor.includes(k)); b.small = map(s.small, LITTLE, T); b.tips = { food: s.tips.food ? 1 : 0, hide: num(s.tips.hide, 0, 9), how: num(s.tips.how, 1, 9, 9), gift: s.tips.gift ? 1 : 0 }; b.nature = has(NATURES, s.nature) ? s.nature : b.nature; b.fav = FOOD.includes(s.fav) ? s.fav : b.fav; b.call = str(s.call, 8)
  b.pouch = Math.floor(num(s.pouch, 0, MINE.full, 0)); b.dug = Math.floor(num(s.dug, 0, T, 0)); b.earned = Math.floor(num(s.earned, 0, T, 0)); b.shift = num(s.shift, 0, 900, 180); for (const k in CHORES) if (num(s.best?.[k], 1, CHORES[k].max, 0)) b.best[k] = Math.floor(s.best[k]); cleanRoom(b, s); P.cleanPals(b, s, washed, GIFTS, goodSecret)
  b.rare = Math.floor(num(s.rare, 0, 3, 0)); b.egg = num(s.egg, 0, EGG, 0); b.hatched = s.hatched ? 1 : 0; b.mood = num(s.mood, 0, 100, 60); b.care = num(s.care, 0, FAR, b.last); b.sulk = num(s.sulk, 0, FAR, 0)
  b.forms = [...new Set(arr(s.forms, 20))].filter(k => typeof k === 'string' && has(HIDDEN, k)); b.secrets = Object.fromEntries(Object.entries(s.secrets ?? {}).filter(([k, v]) => has(SECRETS, k) && num(v, 1, FAR))); b.dia = Math.floor(num(s.dia, 0, 1e6, LUCK.start)); b.cured = Math.floor(num(s.cured, 0, 9999, 0)); { const q = s.luck?.last, ok = q && ['decor', 'wear', 'room'].includes(q.t) && typeof q.id === 'string' && (q.t === 'decor' ? has(DECOR, q.id) : q.t === 'wear' ? has(WEAR, q.id) : has(ROOM, q.id.split('.')[0]) && has(ROOM[q.id.split('.')[0]], q.id.split('.')[1] ?? '')); b.luck = { n: Math.floor(num(s.luck?.n, 0, 1e6, 0)), miss: Math.floor(num(s.luck?.miss, 0, 9999, 0)), last: ok ? { t: q.t, id: q.id, g: num(q.g, 0, 3), name: str(q.name, 20) } : null } } b.wear = [...new Set(arr(s.wear, 200))].filter(k => has(WEAR, k)); b.sets = cleanSets(s.sets, b.wear); b.duos = [...new Set(arr(s.duos, 60))].filter(k => typeof k === 'string' && has(DUOS, k)); b.badge = Object.fromEntries(Object.entries(s.badge).filter(([k, v]) => has(BADGES, k) && num(v, 1, FAR))); b.focused = Math.floor(num(s.focused, 0, T)); b.focus = num(s.focus, 0, FAR); b.wants = Math.floor(num(s.wants, 0, T)); for (const k in s.spot) spot(b, k, s.spot[k]); b.evo = cleanEvo(s.evo); b.tour = cleanTour(s.tour); for (const k of LOOKS) setLook(b, k, s.look?.[k]); for (const k in OPTS) setOpt(b, k, s.opt[k]); b.offer = null
  const of = arr(s.offer, 9), okk = options(b); if (of.length && of.every(q => okk.some(p => p.t === q?.t && p.k === q.k && p.r === q.r))) b.offer = of.map(q => ({ t: q.t, k: q.k, r: q.r }))
  b.log = arr(s.log, 40).map(l => ({ t: num(l?.t, 0, FAR), m: str(l?.m, 80) })); b.page = s.page ? 1 : 0; b.diary = arr(s.diary, 60).map((d, i) => { const p = i < 20 && d?.p ? pic(d.p) : null; return { day: str(d?.day, 10), name: str(d?.name, 8), m: str(d?.m, 600), ...(p && { p }) } }).filter(d => /^\d+-\d+-\d+$/.test(d.day))
  b.album = (Array.isArray(s.album) ? s.album.slice(-200) : []).filter(x => has(PETS, x?.pet) && (x.combo === null || Object.values(COMBOS).some(c => c.id === x.combo))).map(x => { const q = { rare: Math.floor(num(x.rare, 0, 3, 0)), wear: Object.keys(WEAR), look: { ...LOOK0 } }; for (const k of LOOKS) setLook(q, k, x.look?.[k]); return { pet: x.pet, name: str(x.name, 8), combo: x.combo, lv: num(x.lv, 1, 999, 1), days: Math.floor(num(x.days, 0, 9999, 0)), born: num(x.born, 0, FAR), to: num(x.to, 0, FAR), look: slim(q.look), rare: q.rare, egg: x.egg ? 1 : 0, pets: Math.floor(num(x.pets, 0, T, 0)), fav: str(x.fav, 12), nature: has(NATURES, x.nature) ? x.nature : 'sweet' } })
  const t = s.today; b.today = { hc: num(t.hc, 0, 999), bop: num(t.bop, 0, 999), help: t.help ? 1 : 0, auto: num(t.auto, 0, 9999), deco: t.deco ? 1 : 0, ...(num(t.duo, 0, 99) ? { duo: num(t.duo, 0, 99) } : {}), by: Object.fromEntries(Object.entries(t.by ?? {}).filter(([k, v]) => has(DISHES, k) && typeof v === 'string').map(([k, v]) => [k, v.slice(0, 8)])), day: str(t.day, 10), met: t.met ? 1 : 0, near: num(t.near, 0, 86400), finds: num(t.finds, 0, T), secs: num(t.secs, 0, T), pet: num(t.pet, 0, T), fb: num(t.fb, 0, 9, 0), milk: num(t.milk, 0, 1, 0), itch: num(t.itch, 0, 1, 0), fed: num(t.fed, 0, 99), ate: has(FINDS, t.ate ?? '') ? t.ate : null, best: has(FINDS, t.best ?? '') ? t.best : null, big: t.big ? str(t.big, 40) : null, hid: num(t.hid, 0, T), spoon: num(t.spoon, 0, 9, 0), small: has(LITTLE, t.small ?? '') ? t.small : null, at: num(t.at, 0, 86400, 1800), gift: num(t.gift, 0, T), lift: num(t.lift, 0, T), ball: num(t.ball, 0, T), dress: num(t.dress, 0, T), focus: num(t.focus, 0, T), dug: num(t.dug, 0, T), same: num(t.same, 0, T, 0), earn: num(t.earn, 0, 60), chore: num(t.chore, 0, T), went: num(t.went, 0, T), came: num(t.came, 0, T), alone: num(t.alone, 0, T), pal: washed(t.pal?.card) ? { w: t.pal.w === 'went' ? 'went' : 'came', card: washed(t.pal.card) } : null, trip: t.trip ? 1 : 0, deed: t.deed ? 1 : 0, want: Array.isArray(t.want) && t.want.length === 3 && t.want.every(k => has(WANTS, k)) ? [...new Set(t.want)] : null, paid: [...new Set(arr(t.paid, 3))].filter(k => has(WANTS, k)) }; b.last = num(s.last, 0, FAR); cleanRout(b, s); b.healed = s.healed ? 1 : 0; cleanMon(b, s); cleanHelp(b, s); b.open = s.open === 0 ? 0 : 1
  { const id = v => typeof v === 'string' && (v === 'job' || v === 'none' || has(WEAR, v) || has(HIDDEN, v) || Object.values(COMBOS).some(c => c.id === v)), n = (v, m) => Number.isInteger(v) && v >= 0 && v < m ? v : 0; const X = { worn: o => { const q = { wear: Object.keys(WEAR), look: { ...LOOK0 } }; for (const k of NEW) if (o && typeof o === 'object' && Object.hasOwn(o, k)) setLook(q, k, o[k]); return worn(q.look) }, pet: k => typeof k === 'string' && has(PETS, k), jobs: j => Object.fromEntries(Object.entries(map(j, JOBS, 3)).slice(0, 2)), look: k => { const a = arr(k, 6); return [n(a[0], COATS.length + 3), n(a[1], MARKS.length), n(a[2], COLLARS.length), id(a[3]) ? a[3] : 'job', id(a[4]) && a[4] !== 'job' ? a[4] : 'none', id(a[5]) ? a[5] : 'job'] } }; cleanCards(b, s, X); if (Array.isArray(s.pcs)) [b.pcs, b.pcn] = cleanPcs(s.pcs, s.pcn, c => cleanFace(c, X)); else b.pcs = undefined }
  cleanAsk(b, s); b.fst = s.fst; b.cave = cleanCave(s.cave); b.rum = cleanRum(s.rum); b.qst = cleanQst(s.qst); b.fes = cleanFes(s.fes); b.dut = cleanDut(s.dut); b.snaps = cleanSnaps(s.snaps); b.dgot = LUCK.book.includes(s.dgot) ? s.dgot : 0; b.bls = cleanBls(s.bls); b.trek = cleanTrek(s.trek); b.place = cleanPlace(s.place); b.sho = cleanSho(s.sho); b.clr = cleanCall(s.clr); b.wsh = cleanWish(s.wsh); b.wk = cleanWk(s.wk) ?? undefined; b.nest = s.nest === 1 || (Array.isArray(s.pets) ? s.pets : []).filter(p => p?.left === 0).length >= 2 ? 1 : undefined; /* 비어 있으면 저장에 쓰지 않는다(크기 한도) */ { const h = cleanHab(s.hab); b.hab = h.top || h.c || h.a || h.e ? h : undefined } b.body = Number.isFinite(s.body) ? Math.max(-100, Math.min(100, Math.round(s.body))) : 0; b.bsh = s.bsh === 1 || s.bsh === -1 ? s.bsh : 0; b.grd = cleanGrd(s.grd); b.vd = cleanVd(s.vd); b.vr = cleanVr(s.vr); b.td = cleanTd(s.td); b.pend = cleanEnds(s.pend); b.ptl = cleanPtl(s.ptl); b.dg = DG.cleanDg(s.dg) ?? undefined; b.pack = cleanPack(s.pack, FINDS); b.tos = cleanTos(s.tos); for (const k of ['week', 'weekTold']) b[k] = /^\d{4}-\d{1,2}-\d{1,2}$/.test(s[k]) ? s[k] : ''; b.ped = cleanPed(s.ped, (t, id) => t === 'find' ? has(FINDS, id) : t === 'decor' ? has(DECOR, id) : t === 'wear' ? has(WEAR, id) : has(ROOM, id.split('.')[0]) && Array.isArray(ROOM[id.split('.')[0]][id.split('.')[1]])); b.mind = cleanMind(s.mind, k => has(FINDS, k)); cleanDeeds(b, s); b.left = s.left === undefined ? -1 : num(s.left, -2, FAR, -1); b.weak = Math.floor(num(s.weak, 0, 6, 0)); b.met = [...new Set(arr(s.met, 200))].filter(k => typeof k === 'string' && has(PETS, k)); b.pid = s.pid; const seen = new Set([b.pid]); b.pets = s.pets.slice(-60).map(q => { const c = clean({ ...rest(q), nk: null, v: 1, rev: 2, homey: 1, wear: b.wear, badge: b.badge, finds: b.finds, forms: b.forms }); return c && (thin({ ...rest(c), look: slim(c.look), mind: restMind(c.mind) })) }).filter(q => q && !seen.has(q.pid) && seen.add(q.pid)); carry(o, b); return b
}

/** 친구에게 줄 수 있는 것: 찾은 것과 요리, 그리고 도토리로 사는 가구(d:이름) */
export const GIFTS = { ...FINDS }; for (const k in DECOR) if (DECOR[k].c) { GIFTS['d:' + k] = [DECOR[k].name, 'shop', 0]; P.PRICE['d:' + k] = DECOR[k].c }
export const canGive = P.canGive, SAME = P.SAME
export const cook = (s, a, b, q, now) => { turn(s, now); const e = cook1(s, a, b, q); if (e[0]?.fresh) note(s, now, `처음으로 ${josa(FINDS[e[0].id][0], '을', '를')} 만들었어요`); return e }
/** 친구 펫의 모습. 이름과 겉모습 말고는 아무것도 받지 않는다 */
export function washed(c) { if (!c || !Object.hasOwn(PETS, c.pet ?? '')) return null; const q = { rare: [1, 2, 3].includes(c.rare) ? c.rare : 0, forms: Object.keys(HIDDEN), wear: Object.keys(WEAR), look: { ...LOOK0 } }; for (const k of LOOKS) setLook(q, k, c.look?.[k]); const jobs = Object.fromEntries(Object.entries(c.jobs ?? {}).filter(([k, v]) => Object.hasOwn(JOBS, k) && [1, 2, 3].includes(v)).slice(0, 2)); return { name: (typeof c.name === 'string' ? c.name : '').replace(/[\u0000-\u001f\u200b-\u200f\u2028-\u202e]/g, '').trim().slice(0, 8) || '친구', pet: c.pet, stage: [0, 1, 2, 3, 4, 5].includes(c.stage) ? c.stage : 5, lv: Number.isInteger(c.lv) && c.lv > 0 && c.lv < 1000 ? c.lv : 1, rare: q.rare, jobs, look: q.look, egg: c.egg ? 1 : 0, ...((c.bsh === 1 || c.bsh === -1) && { bsh: c.bsh }) } }
/** 친구가 먹여 준 간식(0.9.133). 먹을 수 있으면 바로 먹고(오늘 먹은 수·몸매·버릇에 그대로 든다), 알이거나 나가 있거나 배부르면 주머니에 둔다 */
const ate = (s, r, now) => { for (const e of [...r.ev]) if (e.k === 'came' && e.eat) { if (!s.egg && !s.out && FOOD.includes(e.gift) && s.today.fed < FULL(s)) { s.today.fed++; bodyBy(s, 5, now); habBy(s, 'e', 5, now); s.mood = Math.min(100, s.mood + 8); if (!s.today.ate || e.gift === s.fav) s.today.ate = e.gift; e.fav = e.gift === s.fav; note(s, now, `${e.name}네가 ${josa(FINDS[e.gift][0], '을', '를')} 먹여 줬어요`); r.ev.push(...closer(s, 3, now)) } else { e.eat = 0; e.fresh = gain(s, e.gift); if (s.mail[0]?.eat) delete s.mail[0].eat } } return r }
export const SPOON = P.SPOON
export const unbox = (s, p, m, now) => ate(s, P.unbox(s, p, m, now, washed, GIFTS), now)
export const hear = (s, p, m, now) => ate(s, P.hear(s, p, m, now, washed, GIFTS), now)
/** 친구 화면에서 온 일 */
export function pals(s, n, a, now) {
  if (n === 'palnew') return P.addPal(s, newSecret(), now, 1); if (n === 'paladd') { const c = readCode(a[0]); return c ? P.addPal(s, c.secret, now, 0) : [{ k: 'palno', why: 'code' }] } if (n === 'palcut') return P.cutPal(s, String(a[0])); if (n === 'palban') return P.banPal(s, String(a[0])); if (n === 'palrep') return P.report(s, a[0], a[1], a[2], a[3]); if (n === 'palfree') return P.freePal(s, String(a[0])); if (n === 'palmute') return P.mutePal(s, String(a[0]), a[1]); if (n === 'maildel') return P.delMail(s, a[0], a[1])
  if (n === 'visit') return P.visit(s, String(a[0]), a[1], a[2], now, 0, a[3]); if (n === 'write') return P.write(s, String(a[0]), a[1], now, (s.pcs ?? []).some(c => c.id === a[2]) ? a[2] : ''); if (n === 'gmove') return P.gmove(s, String(a[0]), a[1], now); if (n === 'gquit') return P.gquit(s, String(a[0]), now); if (n === 'treat') return P.treat(s, String(a[0]), a[1], now, COFFEE); if (n === 'spoon') return P.spoon(s, String(a[0]), String(a[1]), now, FOOD); if (n === 'pat') return P.pat(s); if (n === 'mailseen') s.mailNew = 0; return []
}
/** 겪은 일을 떠올려 할 일을 고른다. 지어낸 말은 하지 않는다 */
const dish = k => josa(FINDS[k]?.[0] ?? '간식', '을', '를'); export const MEALS = Object.keys(DISH).filter(k => DISH[k].mix), most = (s, f) => { const q = Object.entries(s.finds).filter(([k]) => Object.hasOwn(FINDS, k) && f(k)).sort((a, b) => b[1] - a[1])[0]; return q ?? ['', 0] }
export { land } from './mind.js'
import { cleanPcs, pcAdd, pcId, pcOld } from './pcard.js'; export { PCN, PCS, pcOf } from './pcard.js'; import { onlyOpen, WHEN, whenOf } from './when.js'; export { WHEN, whenOf }
import { cleanTos } from './toss.js'; export { howOf, TOSS, tosNew, tossIn, tossRead, tossText } from './toss.js'
export const think = (s, now, o = {}) => { const h = most(s, k => !FOOD.includes(k)), b = most(s, k => FOOD.includes(k)), n = k => josa(FINDS[k][0], '을', '를'); return think1(s, now, { ...o, pal: k => Object.hasOwn(TDPALS, k) ? josa(TDPALS[k].n, '이', '가') : '', thing: (k, a = '을', b = '를') => Object.hasOwn(FINDS, k) ? josa(FINDS[k][0], a, b) : '', name: dish, hoard: h[1] >= 10 ? [n(h[0]), h[1]] : null, bag: b[1] > 2 ? [josa(FINDS[b[0]][0], '이', '가'), b[1] - 1] : null }) }
/** 펫이 까닭을 대고 고른 오늘 점심. 가방의 음식은 줄지 않는다 */
export function lunch(s, now, wx = null) { const l = lunch1(s, now, { wx, season: seasonOf(now), all: MEALS }); if (!l) return null; const N = k => FINDS[k][0]; return { k: 'lunch', act: 'lunch', id: l.id, t: `${l.was ? `어제는 ${josa(N(l.was), '이었으니까', '였으니까')}` : l.why} 오늘 점심은 ${josa(N(l.id), '이에요', '예요')}` } }
export function eatLunch(s, id, now) { if (MEALS.includes(id) && [12, 13, 14].includes(new Date(now).getHours()) && hadLunch(s, id, now)) note(s, now, `점심으로 ${josa(FINDS[id][0], '을', '를')} 먹었어요`); return [] }
/** 기억만 지운다. 친한 정도와 물건은 그대로다 */
export function forget(s) { s.mind = newMind(); return [] }
export const recall = s => recall1(s, dish)
export const palAsk = P.palAsk, palNo = P.palNo, palDays = P.palDays, card = P.card, TIE = P.TIE, tie = P.tie, tieNext = P.tieNext, WHY = P.WHY, cant = P.cant, comeback = P.back
/** 폰에는 마우스가 없다. 설명에 나오는 말을 손가락으로 바꾼다 */
export function forPhone(...tables) { const f = o => { for (const k in o) if (typeof o[k] === 'string') o[k] = o[k].replaceAll('마우스를', '손가락을').replaceAll('마우스', '손가락'); else if (o[k] && typeof o[k] === 'object') f(o[k]) }; tables.forEach(f) }

// ── 나들이 ──
/** k 장소로 간다. 빈 글자면 집으로. 알일 때와 친구 집에 가 있을 때는 못 간다. 오늘 주운 수는 그대로 기억한다 */
export function placeGo(s, k, now) {
  const p = s.place, keep = { day: p?.day ?? '', n: p?.n ?? 0 }
  if (!Object.hasOwn(TRIPS, k)) { if (p?.k) s.place = { ...keep, k: '', at: now, till: now, got: 0 }; return [] }
  if (s.egg || s.visit?.st === 'on') return []; if (placeOf(s, now) !== k) note(s, now, `${TRIPS[k].to} 나들이를 갔어요`)
  s.place = { ...keep, k, at: now, till: now + STAY, got: 0 }; return []
}
/** 바닷가에서 벌어지는 일: 스스로 다녀오기, 새 일, 기다리다 펫이 고르기, 거북의 놀러 오기 */
function shore(s, now, idle, rnd) {
  const d = day(now), k = placeOf(s, now), at = k === 'beach', busy = s.hide || s.focus || s.visit?.st === 'on' || s.guest || s.opt.low || atWork(s.opt, now), ev = []
  if (shoLate(s, now, at)) return shoreEnd(s, 'me', 0, now, rnd)
  if (at && !busy) { const id = shoTick(s, now, d, at, idle, rnd); if (id) ev.push({ k: 'sho', id }) }
  if (!k && !busy && idle < 90 && !isNight(now)) {
    if (guestDue(s, now) && s.today.near >= 120 && !here(s, now)) { guestDone(s); note(s, now, '바닷가에서 만난 거북이 놀러 왔어요'); ev.push({ k: 'shoguest' }) }
    else if (s.opt.act && !here(s, now) && shoGo(s, now, d)) { (s.sho ??= sho0()).away = now; const p = s.place; s.place = { day: p?.day ?? '', n: p?.n ?? 0, k: 'beach', at: now, till: now + SHO.stay, got: 0 }; note(s, now, '바닷가로 스스로 나들이를 갔어요'); ev.push({ k: 'roam', place: 'beach' }) }
  }
  if (!k && !busy && !ev.length && idle < 90 && !s.egg && s.today.near >= 120 && !here(s, now)) callTick(s, now)
  return ev
}
/** 손님이 다녀갔다 */
export function callEnd(s, now) { const n = callDone(s, now); if (n) note(s, now, `${josa(n, '이', '가')} 놀러 왔다 갔어요`); return [] }
/** 고른 대로 마무리한다. i가 'me'면 펫이 고른다 */
export function shoreEnd(s, i, n, now, rnd = Math.random) { const e = shoEnd(s, i === 'me' || i === 'you' ? i : Number(i), Number(n) || 0, now, day(now), rnd); if (!e) return []; note(s, now, `바닷가: ${e.t}`); return [post(s, e, now)] }
/** 나들이에서 하나 주워 온다. 한 번 나가서 하나, 하루에 셋까지. 도착하고 조금 지나야 줍는다 */
export function souvenir(s, now, rnd = Math.random) {
  const k = placeOf(s, now), p = s.place; if (!k || p.got || now - p.at < SOON) return []; const d = day(now), n = p.day === d ? p.n : 0; if (n >= DAILY) return []
  const L = TRIPS[k].got, id = L[Math.min(L.length - 1, rnd() * L.length | 0)], I = FINDS[id], fresh = !s.finds[id], a = VALUE[I[2]] + (fresh ? 5 : 0)
  s.finds[id] = (s.finds[id] ?? 0) + 1; s.today.finds++; s.acorn += a; Object.assign(p, { got: 1, day: d, n: n + 1 }); if (k === 'beach') (s.sho ??= sho0()).show = { id, at: now }; note(s, now, `${TRIPS[k].n}에서 ${josa(I[0], '을', '를')} 주웠어요`)
  return [{ k: 'find', id, src: 'trip', fresh, a }]
}
