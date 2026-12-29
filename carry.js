// 가방: 펫이 주워 온 물건을 놀이에 가져간다. 써도 없어지지 않고, 많이 모을수록 세진다(세 단계). 규칙만 있고 그림과 화면은 bagui.js
// 물건마다 놀이별로 [설명, 단계마다의 수]. 설명의 #에 그 수가 들어간다. g 집 지키기, s 붕어빵 장사
// 집 지키기는 내려 두었다(opens.js의 YARD). g만 있는 물건의 쓸모는 아래 NIGHT로 이어진다: 콩알 수비대 「오늘 밤」의 시작 선물
export const SLOTS = 3
/** 놀이에서만 얻는 물건. 집 지키기에서 얻은 것은 장사에, 장사에서 얻은 것은 집 지키기에 쓴다 */
export const LOOT = {
  nutfossil: ['도토리 화석', 'yard', 1], dueseal: ['마감 도장', 'yard', 2], mondaypatch: ['월요병 반창고', 'yard', 2],
  stampcard: ['단골 도장판', 'stall', 1], goldbun: ['황금 붕어빵', 'stall', 2], icecandy: ['눈꽃 사탕', 'stall', 2],
}
export const HOW = { nutfossil: '붕어빵 장사에서 별 둘을 받으면 얻어요', dueseal: '붕어빵 장사에서 별 셋을 받으면 얻어요', mondaypatch: '지하철역 앞 장사에서 별을 받으면 얻어요', stampcard: '붕어빵 장사에서 별을 받으면 얻어요', goldbun: '한 판에 황금 붕어빵을 열두 마리 구우면 얻어요', icecandy: '눈꽃 축제에서 별을 받으면 얻어요' }
export const CARRY = {
  stone: { g: ['도토리가 #% 더 아파요', [20, 35, 50]], s: ['틀 밑에 괴어 둬요. 노릇한 때가 #% 길어서 덜 타요', [20, 35, 50]] },
  leaf: { g: ['길에 낙엽이 쌓여요. 손님이 #% 천천히 걸어요', [8, 13, 18]], s: ['가게가 아늑해요. 손님이 #% 더 기다려요', [12, 20, 30]] },
  feather: { g: ['팔이 가벼워요. #% 더 자주 던져요', [12, 20, 28]], s: ['기름을 살살 발라요. 바삭한 때가 #% 길어요', [20, 35, 50]] },
  cap: { g: ['꺼질 뻔한 불을 한 판에 #번 막아 줘요', [1, 2, 3]], s: ['거스름돈 통이 돼요. #원을 갖고 시작해요', [6000, 12000, 18000]] },
  copper: { g: ['구리 #개를 갖고 시작해요', [1, 2, 4]] }, coal: { s: ['불이 좋아요. 반죽이 #% 빨리 익어요', [15, 25, 35]] },
  boot: { g: ['굴속을 #% 빨리 다녀요', [25, 40, 55]] }, remote: { g: ['멈춤 단추! 밤마다 한 번, 모두 #초 굳어요', [3, 4, 5]] },
  tteok: { s: ['맛보기를 드려요. 손님이 올 때마다 #원', [100, 200, 300]] }, clover: { g: ['유물을 고를 때 #개 더 보여 줘요', [1, 2, 3]], s: ['가게 물건을 #개 더 보여 줘요', [1, 2, 3]] },
  postit: { s: ['이어서 팔 때 붙는 덤이 한 명마다 #%씩 늘어요', [1, 1.5, 2]] }, catcher: { g: ['12초마다 손님이 #초씩 꾸벅 졸아요', [1, 1.6, 2.2]] },
  umbrella: { g: ['울타리가 #만큼 더 버텨요', [2, 3, 5]] }, oldkey: { g: ['상자에서 구리와 은이 #개씩 더 나와요', [1, 2, 3]] },
  stardust: { g: ['별빛 #개를 갖고 시작해요', [1, 2, 3]] }, conch: { s: ['노래를 듣고 손님이 #% 더 자주 와요', [8, 13, 18]] },
  moonbit: { g: ['유물 하나를 들고 시작해요. #개 중에 골라요', [3, 4, 5]], s: ['가게 물건 하나를 들고 시작해요. #개 중에 골라요', [3, 4, 5]] },
  nutfossil: { s: ['하루 목표가 #% 낮아져요', [12, 20, 28]] }, dueseal: { s: ['마감을 미뤄요. 마지막 날이 #초 길어요', [8, 12, 16]] }, mondaypatch: { s: ['손님을 놓쳐도 하루 #번은 연속이 이어져요', [1, 2, 3]] },
  stampcard: { g: ['단골 이웃이 #초마다 같이 던져 줘요', [2.6, 2, 1.5]] }, goldbun: { g: ['손님 #%는 냄새만 맡고 돌아가요', [8, 12, 16]] }, icecandy: { g: ['불이 하나 남으면 밤마다 한 번, 모두 #초 얼어요', [4, 6, 8]] },
}
/** 몇 개부터 다음 단계인가: 흔한 것일수록 많이. 놀이에서만 얻는 것은 판마다 하나뿐이라 적게 */
const NEED = [[1, 20, 120], [1, 10, 50], [1, 5, 20], [1, 3, 8]]
export const needs = (k, grade) => LOOT[k] ? NEED[3] : NEED[grade] ?? NEED[0], levelOf = (k, grade, n) => needs(k, grade).filter(v => n >= v).length
export const tell = (k, game, lv) => { const q = CARRY[k]?.[game]; return q ? q[0].replace('#', q[1][Math.max(1, lv) - 1].toLocaleString('ko-KR')) : '' }
export const inGame = game => Object.keys(CARRY).filter(k => CARRY[k][game])
/** 판에 넣을 가방 { 물건: 단계 }. 없는 물건과 넷째부터는 뺀다 */
export const pack = (game, L, lv) => Object.fromEntries((Array.isArray(L) ? L : []).filter((k, i, a) => a.indexOf(k) === i && Object.hasOwn(CARRY, k) && CARRY[k][game] && lv(k) > 0).slice(0, SLOTS).map(k => [k, Math.min(3, lv(k))]))
/** 규칙에서 쓰는 수. 안 가져왔으면 0 */
export const val = (bag, k, game) => bag?.[k] ? CARRY[k][game][1][bag[k] - 1] : 0, pct = (bag, k, game) => val(bag, k, game) / 100
/** 콩알 수비대 「오늘 밤」: 낮에 주워 온 물건이 시작 선물이 된다. 물건 → 선물(td.js의 CARDS). 가방 물건은 하나도 빠짐없이 짝이 있다. 써도 없어지지 않는다 */
export const NIGHT = { stone: 'pow', leaf: 'long', feather: 'fast', cap: 'bank', copper: 'bean', coal: 'paw', boot: 'stomp', remote: 'trap', tteok: 'feast', clover: 'clover', postit: 'duo', catcher: 'soul', umbrella: 'buddy', oldkey: 'gift', stardust: 'spark', conch: 'echo', moonbit: 'twin', nutfossil: 'first', dueseal: 'hunt', mondaypatch: 'last', stampcard: 'sale', goldbun: 'crowd', icecandy: 'eye' }
/** 가진 물건이 셋이 안 되면 이 선물로 채운다(물건 없이 받는 기본 선물) */
export const NIGHT0 = ['pow', 'fast', 'bean'], NIGHTBEAN = [0, 0, 15, 30]
/** 오늘 밤의 선물 석 장 [{ it 물건(없으면 ''), c 선물, g 덤으로 받는 콩 }]. lv(물건): 단계(0이면 없음). 같은 날에는 같은 석 장이고, 날마다 다른 물건이 뽑힌다. 단계가 높은 물건은 콩을 덤으로 준다 */
export function nightDeal(lv, seed = 0) {
  let h = Math.imul((seed ^ 0x9e3779b9) >>> 0, 2654435761) >>> 0 || 1; const r = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296 }, L = Object.keys(NIGHT).filter(k => lv(k) > 0); for (let i = L.length; i-- > 1;) { const j = r() * (i + 1) | 0;[L[i], L[j]] = [L[j], L[i]] }
  const D = []; for (const k of L) if (D.length < SLOTS && !D.some(q => q.c === NIGHT[k])) D.push({ it: k, c: NIGHT[k], g: NIGHTBEAN[Math.min(3, lv(k))] }); for (const c of NIGHT0) if (D.length < SLOTS && !D.some(q => q.c === c)) D.push({ it: '', c, g: 0 }); return D
}
export const looted = (from, L) => (Array.isArray(L) ? L : []).filter((k, i, a) => a.indexOf(k) === i && Object.hasOwn(LOOT, k) && (LOOT[k][1] === from || from === 'stall' && LOOT[k][1] === 'yard' /* 집 지키기 것도 이제 장사에서 나온다 */)).slice(0, 6)
