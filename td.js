// 콩알 수비대: 길을 따라 집으로 오는 손님을 길목에 세운 동물 친구들로 막는다. 규칙만 있고 그림과 시계는 없다
// 땅은 W×H. 친구는 정해진 자리에 세우고 두 번 키운다. 둘이 만나면 짝꿍 효과가 난다. 져도 잃는 것은 없다
export const W = 130, H = 204, WAVES = 8, PICKS = [2, 4, 6]
/** 친구. 저마다 그 동물의 진짜 이야기에서 나온 재주를 쓴다. c 값, d 세기, cd 던지는 사이(초), r 닿는 곳, at 몇 번째 보스를 이기면 오는지(-1은 처음부터) */
export const PALS = {
  nut: { n: '다람쥐', pet: 'squirrel', c: 60, d: 5.5, cd: .6, r: 38, at: -1, s: '도토리를 빠르게 던져요', a: ['볼 가득', '여섯 번째마다 세 개를 한꺼번에 던져요'], u: ['도토리 소나기', '모아 둔 도토리가 한꺼번에 쏟아져요'], f: ['네 번째 도토리는 두 배로 아파요', '언제나 두 개씩 던져요'] },
  ice: { n: '펭귄', pet: 'penguin', c: 70, d: 6, cd: 1.1, r: 36, at: -1, s: '눈덩이로 손님을 느리게 해요', a: ['눈덩이 굴리기', '눈덩이가 길을 거슬러 굴러가요'], u: ['눈보라', '길 위의 손님이 모두 얼어요'], f: ['추위가 절반 더 오래 가요', '깨진 얼음이 둘레 손님도 춥게 해요'] },
  fire: { n: '여우', pet: 'fox', c: 70, d: 6.5, cd: 1, r: 36, at: -1, s: '여우불로 손님을 뜨겁게 해요', a: ['불길', '길 위에 불을 놓아요'], u: ['여우불 잔치', '여우불 여덟 개가 손님을 쫓아가 터져요'], f: ['쓰러진 손님의 불이 옆으로 옮아요', '「펑!」이 훨씬 넓게 터져요'] },
  wet: { n: '오리', pet: 'duck', c: 60, d: 4, cd: .8, r: 38, at: 0, s: '물을 뿌려 손님을 적셔요', a: ['물웅덩이', '길에 웅덩이를 만들어 적시고 붙잡아요'], u: ['큰 물결', '손님을 모두 적시고 멀리 밀어내요'], f: ['젖은 손님이 느릿느릿 걸어요', '웅덩이가 두 배로 오래 가요'] },
  zap: { n: '고양이', pet: 'cat', c: 80, d: 13, cd: 1.35, r: 38, at: 1, s: '겨울 털의 정전기가 옆으로 튀어요', a: ['털 세우기', '둘레 손님이 모두 찌릿해서 멈춰요'], u: ['번쩍 벼락', '가장 튼튼한 손님들에게 벼락이 떨어져요'], f: ['정전기가 둘에게 더 튀어요', '「찌리릿!」 뒤에도 젖은 채로 있어요'] },
  bonk: { n: '판다', pet: 'panda', c: 85, d: 22, cd: 1.9, r: 31, at: 2, s: '엉덩방아로 둘레를 한꺼번에 때려요', a: ['데굴데굴', '길로 굴러가며 손님을 밀어내요'], u: ['쿵!', '땅이 울려 모두 넘어져요'], f: ['맞은 손님이 더 오래 비틀거려요', '맞은 손님이 뒤로 밀려나요'] },
  cozy: { n: '카피바라', pet: 'capybara', c: 80, d: 0, cd: 1, r: 40, at: 3, s: '곁에 있는 친구들이 더 빨라져요', a: ['귤 하나', '물결이 끝날 때마다 콩을 더 모아요'], u: ['온천', '친구들이 모두 두 배로 빨라져요'], f: ['곁의 친구들이 더 세져요', '곁의 필살기가 더 빨리 차요'] },
}
export const UP = [1, 1.25, 2.3], POW = [1, 2.1, 3.9], REACH = [1, 1.08, 1.18]
/** 손님: hp 버티는 힘, v 걷는 빠르기, g 쫓으면 나오는 콩, fly 난다(내 펫이 못 막고 길의 불과 웅덩이가 안 닿는다), arm 약한 공격을 깎는 힘 */
export const FOES = {
  monday: { n: '월요일', hp: 24, v: 12, g: 5, t: '느긋하게 걸어와요' }, ping: { n: '알림', hp: 11, v: 21, g: 2, t: '작고 빨라요. 떼로 와요' }, phone: { n: '전화벨', hp: 38, v: 13, g: 6, ring: 1, t: '벨이 울리면 둘레가 빨라져요' }, nag: { n: '잔소리', hp: 28, v: 14, g: 6, fly: 1, t: '날아와요. 내 펫이 못 막아요' },
  night: { n: '야근', hp: 66, v: 10, g: 9, arm: 2, t: '아주 튼튼해요' }, meet: { n: '회의', hp: 95, v: 8.5, g: 13, arm: 6, t: '작은 공격은 잘 안 통해요' }, dinner: { n: '회식', hp: 80, v: 9.5, g: 8, split: 'monday', t: '쓰러지면 둘로 나뉘어요' },
}
/** 큰 보스. 넷째 물결에 한 번 왔다가 달아나고 마지막 물결에 다시 온다. sk는 이기면 내 펫이 배우는 기술 */
export const BOSS = [
  { k: 'ping', n: '알림 대왕', hp: 620, v: 6.2, say: '띠링띠링! 봤지? 봤지?', t: '알림을 계속 불러요', sk: 'big' }, { k: 'monday', n: '월요병 대장', hp: 820, v: 6, say: '하아암… 너도 졸리지?', t: '하품하면 친구가 잠들어요. 톡 눌러 깨워 주세요', sk: 'slam' }, { k: 'meet', n: '끝없는 회의', hp: 1050, v: 5.6, say: '한 가지만 더 얘기할까요?', t: '회의 중일 때는 안 통해요. 짝꿍 효과로 깨뜨려요', sk: 'mute' },
  { k: 'night', n: '야근 그림자', hp: 1150, v: 6, say: '오늘은 집에 못 가요…', t: '어둠에 숨으면 아무도 못 맞혀요', sk: 'star' }, { k: 'flu', n: '몸살 대왕', hp: 1350, v: 5.6, say: '훌쩍… 옮겨 줄까?', t: '약을 먹고 나아요. 춥거나 젖어 있으면 못 먹어요', sk: 'tea' }, { k: 'due', n: '마감', hp: 1600, v: 5, say: '이제 진짜 시간이 없어!', t: '시간이 갈수록 빨라져요', sk: 'fire' },
]
/** 내 펫의 기술: 보스를 이기면 배우고 하나를 골라 들고 간다 */
export const SKILL = { hey: { n: '저리 가!', d: '내 펫 둘레의 손님을 밀어내요', cd: 22 }, big: { n: '힘껏 던지기', d: '왕도토리가 길을 따라 굴러가요', cd: 26 }, slam: { n: '쿵 찍기', d: '별이 떨어져 손님이 몰린 곳을 때려요', cd: 26 }, mute: { n: '회의 끝!', d: '모든 손님이 4초 동안 멈춰요', cd: 40 }, star: { n: '별빛 방패', d: '12초 동안 집에 들어오는 손님을 돌려보내요', cd: 45 }, tea: { n: '따뜻한 차', d: '모든 필살기가 절반 차고 하트가 하나 돌아와요', cd: 45 }, fire: { n: '마감 불꽃', d: '8초 동안 모두가 1.8배로 세져요', cd: 40 } }
/** 재주: 별로 배운다. 언제든 그냥 돌려받는다 */
export const GROUP = ['친구들', '내 펫', '살림']
export const TALENT = {
  pow: { g: 0, n: '힘껏', v: [.05, .1, .16], d: v => `친구들이 ${v * 100 | 0}% 세져요` }, far: { g: 0, n: '멀리 보기', v: [.04, .08, .12], d: v => `친구들이 ${v * 100 | 0}% 멀리 닿아요` }, ult: { g: 0, n: '대장 기운', v: [.12, .24, .4], d: v => `필살기가 ${v * 100 | 0}% 빨리 차요` },
  hit: { g: 1, n: '앞발 힘', v: [.3, .6, 1], d: v => `내 펫이 ${v * 100 | 0}% 세게 때려요` }, tough: { g: 1, n: '튼튼한 몸', v: [.3, .6, 1], d: v => `내 펫이 ${v * 100 | 0}% 더 버텨요` }, often: { g: 1, n: '기운 충전', v: [.12, .24, .35], d: v => `내 펫 기술이 ${v * 100 | 0}% 빨리 돌아와요` },
  purse: { g: 2, n: '콩 주머니', v: [15, 30, 50], d: v => `콩 ${v}개를 더 들고 시작해요` }, lamp: { g: 2, n: '따뜻한 집', v: [1, 2, 3], d: v => `하트가 ${v}개 더 있어요` }, pick: { g: 2, n: '다시 고르기', v: [1, 2, 3], d: v => `선물을 한 판에 ${v}번 다시 뽑아요` },
}, TC = [1, 2, 3], TRAIN = [30, 60, 110, 180], LV = 5
/** 물결 사이의 선물. 셋 가운데 하나 */
export const CARDS = {
  bean: { n: '콩 심부름', d: '물결마다 콩 20개를 더 받아요' }, eye: { n: '높은 자리', d: '친구들이 12% 멀리 닿아요' }, fast: { n: '신바람', d: '친구들이 10% 빨리 던져요' }, duo: { n: '단짝', d: '짝꿍 효과가 절반 더 세져요' }, long: { n: '젖은 낙엽', d: '추위와 젖음이 절반 더 오래 가요' }, sale: { n: '품앗이', d: '세우고 키우는 값이 15% 싸져요' }, soul: { n: '대장 기운', d: '필살기가 30% 빨리 차요' }, meal: { n: '따뜻한 밥', d: '하트가 3개 돌아와요', now: 1 }, buddy: { n: '든든한 내 펫', d: '내 펫이 두 배로 세지고 튼튼해져요' }, rush: { n: '서두르기', d: '다음 물결을 일찍 부르면 콩을 두 배로 받아요' }, gift: { n: '뜻밖의 콩', d: '지금 콩 90개를 받아요', now: 1 }, toy: { n: '장난감 상자', d: '길가의 장치가 두 배로 빨리 돌아와요' }, first: { n: '첫인상', d: '손님이 처음 맞는 공격은 세 배로 아파요' }, crowd: { n: '모두 함께', d: '친구가 하나 늘 때마다 모두 2% 세져요' },
}
/** 짝꿍 효과 */
export const DUO = { boom: { n: '펑!', a: 'ice', b: 'fire', d: '추운 손님에게 불이 닿으면 둘레까지 터져요' }, zzap: { n: '찌리릿!', a: 'wet', b: 'zap', d: '젖은 손님에게 정전기가 닿으면 젖은 손님 모두에게 번져요' }, freeze: { n: '꽁꽁!', a: 'wet', b: 'ice', d: '젖은 손님에게 눈이 닿으면 꽁꽁 얼어 멈춰요' }, crash: { n: '와장창!', a: 'ice', b: 'bonk', d: '꽁꽁 언 손님을 세게 때리면 크게 깨져요' } }
/** 지도: path 길(여럿이면 갈래), spot 친구 자리, toy 길가의 장치, w 물결. 글자 하나가 손님 하나: m 월요일 p 알림 h 전화벨 n 잔소리 g 야근 t 회의 d 회식 b 보스(달아남) B 보스 */
const KEY = { m: 'monday', p: 'ping', h: 'phone', n: 'nag', g: 'night', t: 'meet', d: 'dinner' }
export const MAPS = [
  { n: '도토리 숲길', path: [[[34, -10], [34, 30], [104, 30], [104, 80], [26, 80], [26, 130], [66, 130], [66, 172]]], spot: [[14, 44], [56, 12], [82, 12], [54, 55], [80, 55], [52, 105], [78, 105], [104, 104], [90, 142], [40, 154]], toy: { k: 'tree', x: 9, y: 104, n: '도토리나무', d: '흔들면 콩이 떨어져요', cd: 34 }, w: ['m5', 'm8', 'p12', 'b1 m5@3', 'h4 p8@6', 'm12 n3@7', 'h6 n5@4 p10@9', 'B1 m10@4 h4@14'] },
  { n: '연못 공원', path: [[[96, -10], [96, 34], [26, 34], [26, 92], [72, 92], [72, 138], [104, 138], [104, 160], [66, 160], [66, 174]]], spot: [[112, 52], [76, 14], [50, 14], [48, 56], [74, 56], [8, 72], [96, 98], [48, 114], [92, 118], [46, 144]], toy: { k: 'pond', x: 104, y: 76, n: '연못', d: '물이 튀어 둘레 손님이 모두 젖어요', cd: 26 }, w: ['m7', 'p14', 'h4 m6@4', 'b1 p10@4', 'n7 m6@3', 'g4 p12@6', 'h6 n6@4 g3@9', 'B1 m8@3 n6@10 g3@16'] },
  { n: '건널목 골목', path: [[[20, -10], [20, 50], [66, 50], [66, 20], [110, 20], [110, 92], [22, 92], [22, 138], [100, 138], [100, 164], [66, 164], [66, 176]]], spot: [[40, 30], [42, 72], [66, 72], [88, 40], [88, 66], [44, 115], [68, 115], [94, 115], [44, 158], [118, 152]], toy: { k: 'light', x: 112, y: 114, n: '신호등', d: '빨간불이 켜지면 3초 동안 모두 멈춰요', cd: 32 }, w: ['m9', 'h6 p8@3', 'g5 n4@4', 'b1 t2@4 p8@8', 't4 n6@3', 'd4 h5@4', 't4 g5@4 n8@8', 'B1 t3@5 p16@8 d2@16'] },
  { n: '밤 골목', path: [[[24, -10], [24, 54], [66, 54], [66, 98], [28, 98], [28, 146], [66, 146], [66, 174]], [[108, -10], [108, 54], [66, 54], [66, 98], [28, 98], [28, 146], [66, 146], [66, 174]]], spot: [[46, 32], [86, 32], [8, 66], [44, 76], [88, 78], [92, 100], [48, 122], [72, 122], [88, 146], [44, 166]], toy: { k: 'lamp', x: 112, y: 126, n: '가로등', d: '불이 켜지면 6초 동안 친구들이 두 배로 빨라요', cd: 34 }, w: ['m9', 'p17', 'g5 h3@4', 'b1 n6@3', 'd4 p12@5', 't4 n6@4 h3@8', 'g8 d3@4 p14@9', 'B1 g4@3 n8@8 t2@14'] },
  { n: '눈 언덕', path: [[[66, -10], [66, 24], [22, 24], [22, 66], [106, 66], [106, 108], [22, 108], [22, 148], [66, 148], [66, 174]]], spot: [[44, 45], [70, 45], [94, 42], [42, 87], [66, 87], [88, 87], [44, 128], [70, 128], [96, 130], [92, 158]], toy: { k: 'snow', x: 118, y: 24, n: '눈사람', d: '눈덩이가 길을 거슬러 굴러가요', cd: 30 }, w: ['h7', 'g5 p12@4', 'n10 m8@2', 'b1 g5@4', 't5 h6@4', 'd6 n8@4 p12@9', 't5 g7@4 d4@9', 'B1 h8@3 t4@8 n10@14'] },
  { n: '마감 전날', path: [[[18, -10], [18, 44], [66, 44], [66, 84], [108, 84], [108, 136], [66, 136], [66, 176]], [[112, -10], [112, 44], [66, 44], [66, 84], [24, 84], [24, 136], [66, 136], [66, 176]]], spot: [[40, 22], [90, 22], [40, 64], [92, 64], [46, 106], [66, 106], [86, 106], [8, 110], [44, 158], [90, 158]], toy: { k: 'cafe', x: 66, y: 14, n: '커피차', d: '한 잔 마시면 필살기가 모두 가득 차요', cd: 60 }, w: ['g5', 'p20', 't3 h5@3', 'b1 g4@3 n5@7', 'd5 t4@5', 'n12 g5@4 h5@8', 't6 d5@4 p18@9', 'B1 t4@4 g7@8 n10@14 d3@20'] },
]
export const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
/** 꺾인 길을 둥글게 펴서 1칸마다 점을 찍는다 */
const smooth = L => { const o = []; let p = L[0]; const line = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let i = 0; i < d; i++) o.push([a[0] + (b[0] - a[0]) * i / d, a[1] + (b[1] - a[1]) * i / d]) }; for (let i = 1; i < L.length; i++) { const c = L[i], n = L[i + 1]; if (!n) { line(p, c); break } const u = Math.hypot(c[0] - L[i - 1][0], c[1] - L[i - 1][1]), v = Math.hypot(n[0] - c[0], n[1] - c[1]), r = Math.min(10, u / 2, v / 2), a = [c[0] + (L[i - 1][0] - c[0]) / u * r, c[1] + (L[i - 1][1] - c[1]) / u * r], b = [c[0] + (n[0] - c[0]) / v * r, c[1] + (n[1] - c[1]) / v * r]; line(p, a); const N = Math.round(r * 1.57); for (let k = 0; k < N; k++) { const t = k / N; o.push([(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1]]) } p = b } o.push(L.at(-1)); return o }
export const ROAD = MAPS.map(m => m.path.map(smooth))
/** 길 위의 자리. 점과 점 사이도 이어서 읽는다: 정수로 읽으면 느린 손님이 1초에 열두 번만 껑충 움직인다 */
const pt = (R, d) => { d = Math.max(0, Math.min(R.length - 1, d)); const i = d | 0, u = d - i, a = R[i], b = R[i + 1]; return u && b ? [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u] : a }
export const parse = s => s.split(' ').map(q => { const [, k, n, a] = q.match(/^(\w)(\d+)(?:@(\d+))?$/); return { k: k === 'B' || k === 'b' ? 'boss' : KEY[k], flee: k === 'b' ? 1 : 0, n: +n, at: +(a ?? 0) } })
// ── 저장: s 별(보통), h 별(매운맛) 1·2·4, k 재주, p 친구 레벨, on 들고 가는 기술, b 가장 멀리 간 물결, n 판 수, l 이어서 진 수
export const newTd = () => ({ s: Array(6).fill(0), h: Array(6).fill(0), k: {}, p: {}, on: 'hey', b: Array(6).fill(0), l: Array(6).fill(0), n: 0 })
const num = (v, a, b) => Math.max(a, Math.min(b, v | 0))
export function cleanTd(v) { if (!v || typeof v !== 'object') return null; const o = newTd(), six = (a, m) => Array.from({ length: 6 }, (_, i) => num(a?.[i], 0, m)); o.s = six(v.s, 7); o.h = six(v.h, 7); o.b = six(v.b, WAVES); o.l = six(v.l, 9); o.n = num(v.n, 0, 1e6); for (const k in TALENT) { const q = num(v.k?.[k], 0, 3); if (q) o.k[k] = q } if (free(o) < 0) o.k = {}; for (const k in PALS) { const q = num(v.p?.[k], 0, LV); if (q > 1) o.p[k] = q } o.on = knows(o).includes(v.on) ? v.on : 'hey'; return o }
export function joinTd(a, b) { a = cleanTd(a); b = cleanTd(b); if (!a || !b) return a ?? b; const o = structuredClone(b); for (const k of ['s', 'h']) o[k] = o[k].map((v, i) => v | a[k][i]); o.b = o.b.map((v, i) => Math.max(v, a.b[i])); o.n = Math.max(a.n, b.n); for (const k in a.p) o.p[k] = Math.max(o.p[k] ?? 1, a.p[k]); if (!spent(o)) o.k = { ...a.k }; return cleanTd(o) }
const bits = v => (v & 1) + (v >> 1 & 1) + (v >> 2 & 1)
export const starsOf = q => [...q.s, ...q.h].reduce((a, v) => a + bits(v), 0), spent = q => Object.values(q.k).reduce((a, n) => a + TC.slice(0, n).reduce((x, y) => x + y, 0), 0), free = q => starsOf(q) - spent(q)
export const opened = (q, i) => i === 0 || i > 0 && i < 6 && !!(q.s[i - 1] & 1), hotOpen = (q, i) => !!(q.s[i] & 1), knows = q => ['hey', ...BOSS.filter((_, i) => q.s[i] & 1).map(b => b.sk)], pals = q => Object.keys(PALS).filter(k => PALS[k].at < 0 || q.s[PALS[k].at] & 1), lvOf = (q, k) => q.p[k] ?? 1
export const learn = (q, k) => { const v = q.k[k] ?? 0; if (!TALENT[k] || v > 2 || free(q) < TC[v]) return false; q.k[k] = v + 1; return true }, unlearn = q => { q.k = {} }, hold = (q, k) => knows(q).includes(k) ? (q.on = k, true) : false, trainCost = (q, k) => PALS[k] && pals(q).includes(k) ? TRAIN[lvOf(q, k) - 1] ?? 0 : 0
/** 한 판의 끝을 적는다. 새로 켠 별의 수를 돌려준다 */
export function record(q, i, hard, star, wave) { const L = hard ? q.h : q.s, had = bits(L[i]); L[i] |= num(star, 0, 7); q.n++; if (!hard) q.b[i] = Math.max(q.b[i], num(wave, 0, WAVES)); q.l[i] = star & 1 ? 0 : Math.min(9, q.l[i] + 1); return bits(L[i]) - had }
// ── 한 판
export const HARD = 1.75, CHEER = .12
export function start(seed, i, q, hard = 0) {
  const T = k => q.k[k] ? TALENT[k].v[q.k[k] - 1] : 0, M = MAPS[i], hp = 10 + T('lamp')
  const S = { i, hard, R: rng(seed), M, road: ROAD[i], ph: 'build', wave: 0, t: 0, next: 0, gold: 150 + T('purse') + i * 20, hp, max: hp, pals: pals(q), lv: Object.fromEntries(Object.keys(PALS).map(k => [k, lvOf(q, k)])), F: M.spot.map(() => null), foes: [], shots: [], zones: [], queue: [], ev: [], id: 1, given: 0, offer: null, rr: T('pick'), cards: [], T: { pow: 1 + T('pow') + (hard ? 0 : q.l[i] * CHEER), far: 1 + T('far'), ult: 1 + T('ult'), hit: 1 + T('hit'), tough: 1 + T('tough'), often: 1 + T('often') }, cheer: hard ? 0 : q.l[i], sk: q.on, cd: 0, toy: 0, rushT: 0, fireT: 0, shield: 0, stats: { duo: 0, down: 0, early: 0, ult: 0 }, dmg: {} }
  const R0 = S.road[0], d = Math.round(R0.length * .62); S.me = { p: 0, d, to: d, hp: 40 * S.T.tough, max: 40 * S.T.tough, nap: 0, cd: 0, hitT: 0, x: pt(R0, d)[0], y: pt(R0, d)[1], dir: 1 }; return S
}
const has = (S, k) => S.cards.includes(k), ev = (S, ...a) => { S.ev.push(a) }
export const priceOf = (S, k, st) => Math.round(PALS[k].c * UP[st] * (has(S, 'sale') ? .85 : 1) / 5) * 5, lvPow = l => 1 + (l - 1) * .09
export const reach = (S, f) => PALS[f.k].r * REACH[f.st] * S.T.far * (has(S, 'eye') ? 1.12 : 1)
const powOf = (S, f) => PALS[f.k].d * POW[f.st] * lvPow(S.lv[f.k]) * S.T.pow * (has(S, 'crowd') ? 1 + S.F.filter(Boolean).length * .02 : 1) * (S.fireT > 0 ? 1.8 : 1) * (S.F.some(c => c?.k === 'cozy' && S.lv.cozy > 2 && c !== f && near(S, c, f)) ? 1.15 : 1), near = (S, c, f) => Math.hypot(c.x - f.x, c.y - f.y) <= reach(S, c)
export function place(S, j, k) { const c = PALS[k] && priceOf(S, k, 0); if (S.F[j] !== null || !S.pals.includes(k) || S.gold < c || over(S)) return false; S.gold -= c; S.F[j] = { k, j, x: S.M.spot[j][0], y: S.M.spot[j][1], st: 0, cd: .2, n: 0, au: 5, u: 0, nap: 0, paid: c, act: 0, dir: 1 }; ev(S, 'place', j); return true }
export function grow(S, j) { const f = S.F[j]; if (!f || f.st > 1 || over(S)) return false; const c = priceOf(S, f.k, f.st + 1); if (S.gold < c) return false; S.gold -= c; f.paid += c; f.st++; f.au = 2; if (f.st > 1) f.u = .5; ev(S, 'grow', j, f.st); return true }
export function sell(S, j) { const f = S.F[j]; if (!f || over(S)) return false; const g = Math.round(f.paid * .7); S.gold += g; S.F[j] = null; ev(S, 'sell', j, g); return true }
const over = S => S.ph === 'win' || S.ph === 'lose'
export const left = S => S.road.map(r => r.length)
const togo = (S, e) => S.road[e.p].length - e.d
export const waveOf = (S, n = S.wave) => n < WAVES ? parse(S.M.w[n]) : []
/** 다음 물결을 부른다. 일찍 부르면 남은 초만큼 콩을 더 받는다 */
export function call(S, auto = 0) {
  if (S.offer || S.queue.length || S.wave >= WAVES || over(S)) return false; if (gift(S)) return false; const e = !auto && S.wave ? Math.round(Math.max(0, S.next) * 1.2 * (has(S, 'rush') ? 2 : 1)) : 0; if (e) { S.gold += e; S.stats.early++ } if (S.wave && has(S, 'bean')) S.gold += 20
  let j = 0; for (const g of waveOf(S)) for (let i = 0; i < g.n; i++) S.queue.push({ k: g.k, flee: g.flee, t: g.at + i * ({ ping: .75, nag: 1.5, monday: 1.45, phone: 1.9, night: 2.1, dinner: 2.8, meet: 3 }[g.k] ?? 1), p: g.k === 'boss' ? 0 : j++ % S.road.length }); S.queue.sort((a, b) => a.t - b.t); S.wave++; S.wt = 0; S.ph = 'wave'; S.next = 0; ev(S, 'wave', S.wave, e); return true
}
const gift = S => { const n = PICKS.filter(w => w <= S.wave).length; if (S.given >= n) return false; S.offer = deal(S); ev(S, 'offer'); return true }
function deal(S) { const L = Object.keys(CARDS).filter(k => !S.cards.includes(k) && !(k === 'meal' && S.hp >= S.max)), o = []; while (o.length < 3 && L.length) o.push(L.splice(S.R() * L.length | 0, 1)[0]); return o }
export function pick(S, k) { if (!S.offer?.includes(k)) return false; S.offer = null; S.given++; if (!CARDS[k].now) S.cards.push(k); if (k === 'meal') S.hp = Math.min(S.max, S.hp + 3); if (k === 'gift') S.gold += 90; if (k === 'buddy') { S.me.max *= 2; S.me.hp = S.me.max } ev(S, 'pick', k); return true }
export function again(S) { if (!S.offer || S.rr < 1) return false; S.rr--; const o = S.offer; for (let i = 0; i < 9; i++) { S.offer = deal(S); if (S.offer.some(k => !o.includes(k))) break } return true }
/** 어려움: 땅마다 손님이 버티는 힘, 물결마다 느는 만큼, 땅마다 보스가 버티는 힘 */
const LAND = [1, 1.42, 1.84, 2.1, 2.6, 2.55], WAVE = .24, BOSSY = [1.9, 2.5, 3.1, 3.6, 4.3, 4.2]
const scale = S => LAND[S.i] * (1 + (S.wave - 1) * WAVE) * (S.hard ? HARD : 1)
function spawn(S, k, p, d = 0, o = {}) { const B = k === 'boss' ? BOSS[S.i] : null, F = B ?? FOES[k], hp = B ? B.hp * BOSSY[S.i] * (S.hard ? HARD : 1) * (o.flee ? .4 : 1) : F.hp * scale(S), [x, y] = pt(S.road[p], d), e = { id: S.id++, k, p, d, x, y, hp, max: hp, v: F.v * (S.hard ? 1.08 : 1), g: F.g ?? 0, fly: F.fly ? 1 : 0, arm: (B ? 3 : F.arm ?? 0) * (1 + S.i * .15), wet: 0, chill: 0, burn: 0, bd: 0, stop: 0, ice: 0, hurt: 0, fast: 0, sk: 5, dir: 1, held: 0, ...o }; if (B) { e.boss = 1; e.n = B.n; ev(S, 'boss', o.flee ? 1 : 0) } S.foes.push(e); return e }
const slow = (S, e) => (e.chill > 0 ? .55 : 1) * (e.wet > 0 && S.lv.wet > 2 ? .82 : 1) * (e.fast > 0 ? 1.55 : 1)
const halt = (S, e, t) => { e.stop = Math.max(e.stop, e.boss ? t * .3 : t) }, push = (S, e, n) => { e.d = Math.max(0, e.d - (e.boss ? n * .25 : n)) }
/** 한 대. el: nut ice fire wet zap bonk me. 짝꿍 효과는 여기서 난다 */
export function hit(S, e, d, el, by, o = {}) {
  if (e.hp <= 0 || e.hide > 0) return; const X = (has(S, 'duo') ? 1.5 : 1), L = S.lv, k = has(S, 'long') ? 1.5 : 1; let rx = ''; if (has(S, 'first') && !e.met) d *= 3; e.met = 1
  if (el === 'fire') { if (e.chill > 0 && !e.ice) { rx = 'boom'; e.chill = 0 } else if (e.wet > 0) e.wet = 0; if (!e.wet) { e.burn = 3; e.bd = Math.max(e.bd * (e.burn > 0 ? 1 : 0), d * .7) } }
  if (el === 'ice') { if (e.wet > 0) { rx = 'freeze'; e.wet = 0; e.ice = e.boss ? .6 : 2.2 * X; halt(S, e, 2.2 * X) } e.burn = 0; e.chill = Math.max(e.chill, 2.4 * k * (L.ice > 2 ? 1.5 : 1)) }
  if (el === 'wet') { e.burn = 0; e.wet = Math.max(e.wet, 4 * k) } if (el === 'zap' && e.wet > 0 && !o.chain) { rx = 'zzap'; if (L.zap < 5) e.wet = 0 }
  if ((el === 'bonk' || o.heavy) && e.ice > 0) { rx = 'crash'; e.ice = 0; e.stop = Math.min(e.stop, .2) }
  if (rx) { S.stats.duo++; ev(S, 'duo', rx, e.x, e.y); if (e.meeting > 0) { e.meeting = 0; ev(S, 'broke', e.x, e.y) } } if (rx === 'zzap') d *= 1.6 * X; if (rx === 'crash') d *= 2.6 * X
  let n = Math.max(d * .25, d - (rx ? 0 : e.arm)); if (e.meeting > 0) n *= .15; e.hp -= n; e.hurt = .12; if (by) S.dmg[by] = (S.dmg[by] ?? 0) + n; ev(S, 'hit', e.x, e.y - (e.fly ? 9 : 0), n, el, rx ? 1 : 0)
  if (rx === 'boom') { const r = L.fire > 4 ? 30 : 19; ev(S, 'blast', e.x, e.y, r); for (const q of S.foes) if (q !== e && Math.hypot(q.x - e.x, q.y - e.y) < r) hurt(S, q, (d * 2.1 + 6) * X, by); hurt(S, e, (d * 1.6 + 5) * X, by) }
  if (rx === 'zzap') for (const q of [...S.foes]) if (q !== e && q.wet > 0 && q.hp > 0 && Math.hypot(q.x - e.x, q.y - e.y) < 46) { ev(S, 'arc', e.x, e.y, q.x, q.y); hit(S, q, d * .8, 'zap', by, { chain: 1 }); if (L.zap < 5) q.wet = 0 }
  if (rx === 'crash' && L.ice > 4) for (const q of S.foes) if (q !== e && Math.hypot(q.x - e.x, q.y - e.y) < 24) q.chill = Math.max(q.chill, 2.4)
  if (e.hp <= 0) fall(S, e)
}
const hurt = (S, e, n, by) => { if (e.hp <= 0 || e.hide > 0) return; if (e.meeting > 0) n *= .15; e.hp -= n; e.hurt = .12; if (by) S.dmg[by] = (S.dmg[by] ?? 0) + n; if (e.hp <= 0) fall(S, e) }
function fall(S, e) {
  if (e.gone) return; e.gone = 1; if (e.flee) { S.gold += 40; ev(S, 'flee', e.x, e.y); return } S.stats.down++; const g = e.g ?? 0; S.gold += g; ev(S, 'down', e.k, e.x, e.y, g, e.fly); if (e.boss) { S.won = 1; for (const q of S.foes) if (q !== e && !q.gone) { q.gone = 1; q.hp = 0; ev(S, 'down', q.k, q.x, q.y, 0, q.fly) } S.queue = []; return }
  if (S.lv.fire > 2 && e.burn > 0) { const q = S.foes.filter(q => q !== e && q.hp > 0 && !q.wet && Math.hypot(q.x - e.x, q.y - e.y) < 22).slice(0, 2); for (const a of q) { a.burn = 3; a.bd = Math.max(a.bd, e.bd) } } const F = FOES[e.k]; if (F.split) for (const s of [-4, 4]) spawn(S, F.split, e.p, Math.max(0, e.d + s))
}
const inR = (S, x, y, r) => S.foes.filter(e => e.hp > 0 && !(e.hide > 0) && e.y > -2 && Math.hypot(e.x - x, e.y - y) <= r + (e.boss ? 8 : 0)), lead = L => L.sort((a, b) => a.g0 - b.g0)[0]
/** 필살기. 3단계 친구가 빛날 때 누른다 */
export function ult(S, j) {
  const f = S.F[j]; if (!f || f.st < 2 || f.u < 1 || f.nap > 0 || over(S) || !S.foes.some(e => e.hp > 0)) return false; const p = powOf(S, f), A = S.foes.filter(e => e.hp > 0 && e.y > -4); f.u = 0; f.act = .6; S.stats.ult++; ev(S, 'ult', j)
  if (f.k === 'nut') for (let i = 0; i < 18; i++) S.shots.push({ k: 'rain', el: 'nut', by: 'nut', to: 0, t: -.05 * i, T: .45, d: p * 1.1, hv: 1 }); if (f.k === 'ice') for (const e of A) { e.wet = 0; hit(S, e, p * 1.6, 'ice', 'ice'); e.ice = e.boss ? .8 : 3; halt(S, e, 3) }
  if (f.k === 'fire') for (let i = 0; i < 8; i++) S.shots.push({ k: 'wisp', el: 'fire', by: 'fire', x: f.x, y: f.y, to: 0, t: -.09 * i, T: .5, d: p * 2, r: 13 }); if (f.k === 'wet') for (const e of A) { hit(S, e, p * 2, 'wet', 'wet'); push(S, e, 46) } if (f.k === 'zap') { const L = [...A].sort((a, b) => b.hp - a.hp); for (let i = 0; i < 6; i++) S.shots.push({ k: 'bolt', el: 'zap', by: 'zap', to: L[i % Math.max(1, L.length)]?.id ?? 0, t: -.13 * i, T: .12, d: p * 2.4 }) }
  if (f.k === 'bonk') for (const e of A) { hit(S, e, p * 1.8, 'bonk', 'bonk', { heavy: 1 }); halt(S, e, 1.8) } if (f.k === 'cozy') S.rushT = 7; return true
}
/** 내 펫의 기술 */
export function skill(S) {
  if (S.cd > 0 || over(S) || S.me.nap > 0 || !S.foes.some(e => e.hp > 0)) return false; const m = S.me, p = 16 * S.T.hit * (has(S, 'buddy') ? 2 : 1) * (1 + S.i * .22), A = S.foes.filter(e => e.hp > 0); S.cd = SKILL[S.sk].cd / S.T.often; ev(S, 'skill', S.sk)
  if (S.sk === 'hey') for (const e of inR(S, m.x, m.y, 34)) { hurt(S, e, p); push(S, e, 30); halt(S, e, .8) } if (S.sk === 'big') S.zones.push({ k: 'nut', p: m.p, d: m.d, v: -70, r: 11, t: 0, T: 6, hit: new Set, d0: p * 2.6 }); if (S.sk === 'slam') { const c = thick(S, 26); if (c) for (const e of inR(S, c.x, c.y, 26)) { hit(S, e, p * 3, 'bonk', 'me', { heavy: 1 }); halt(S, e, 1.2) } ev(S, 'star', c?.x ?? m.x, c?.y ?? m.y) }
  if (S.sk === 'mute') for (const e of A) { e.stop = Math.max(e.stop, e.boss ? 2 : 4); e.meeting = 0 } if (S.sk === 'star') S.shield = 12; if (S.sk === 'tea') { S.hp = Math.min(S.max, S.hp + 1); for (const f of S.F) if (f?.st > 1) f.u = Math.min(1, f.u + .5) } if (S.sk === 'fire') S.fireT = 8; return true
}
const thick = (S, r) => { let b = null, n = 0; for (const e of S.foes) if (e.hp > 0 && e.y > 0) { const c = inR(S, e.x, e.y, r).reduce((a, q) => a + (q.boss ? 4 : 1), 0); if (c > n) { n = c; b = e } } return b }
/** 길가의 장치 */
export function toy(S) {
  if (S.toy > 0 || over(S)) return false; const o = S.M.toy, A = S.foes.filter(e => e.hp > 0 && e.y > -4); if (o.k !== 'tree' && !A.length) return false; S.toy = o.cd * (has(S, 'toy') ? .5 : 1); ev(S, 'toy', o.k)
  if (o.k === 'tree') S.gold += 22; if (o.k === 'pond') for (const e of inR(S, o.x, o.y, 58)) { hit(S, e, 4, 'wet', 'toy'); push(S, e, 8) } if (o.k === 'light') for (const e of A) halt(S, e, 3); if (o.k === 'lamp') S.rushT = Math.max(S.rushT, 6); if (o.k === 'snow') S.zones.push({ k: 'snow', p: 0, d: S.road[0].length - 26, v: -62, r: 12, t: 0, T: 12, hit: new Set, d0: 14 * (1 + S.i * .2) }); if (o.k === 'cafe') for (const f of S.F) if (f?.st > 1) f.u = 1; return true
}
/** 잠든 친구 깨우기 */
export const wake = (S, j) => { const f = S.F[j]; if (!f || f.nap <= 0) return false; f.nap = 0; ev(S, 'wake', j); return true }
/** 내 펫을 길의 이 자리로 보낸다 */
export function onRoad(S, x, y) { let b = null, q = 1e9; S.road.forEach((R, p) => { for (let i = 8; i < R.length - 6; i += 2) { const d = Math.hypot(R[i][0] - x, R[i][1] - y) + (p === S.me.p ? 0 : .5); if (d < q) { q = d; b = [p, i] } } }); return b && q <= 13 ? [...b, ...pt(S.road[b[0]], b[1])] : null }
export function march(S, x, y) { const b = onRoad(S, x, y); if (!b || over(S)) return false; const m = S.me; if (b[0] !== m.p) { m.fly = { p: b[0], d: b[1] } } m.to = b[1]; ev(S, 'march', ...pt(S.road[b[0]], b[1])); return true }
function hero(S, dt) {
  const m = S.me; if (m.nap > 0) { m.nap -= dt; if (m.nap <= 0) { m.hp = m.max; ev(S, 'up', m.x, m.y) } return } const go = m.fly ? pt(S.road[m.fly.p], m.fly.d) : null, v = 46 * dt; m.mv = 0; const B = S.foes.filter(e => e.held === 1 && e.hp > 0)
  if (go) { const dx = go[0] - m.x, dy = go[1] - m.y, d = Math.hypot(dx, dy); m.mv = 1; m.dir = dx < 0 ? -1 : 1; if (d <= v) { m.p = m.fly.p; m.d = m.fly.d; m.fly = null } else { m.x += dx / d * v; m.y += dy / d * v } } else if (Math.abs(m.to - m.d) > 1) { const s = Math.sign(m.to - m.d); m.d += s * Math.min(Math.abs(m.to - m.d), v); const [x, y] = pt(S.road[m.p], m.d), fx = pt(S.road[m.p], m.d + s * 4)[0] - x; if (Math.abs(fx) > .8) m.dir = fx < 0 ? -1 : 1; m.x = x; m.y = y; m.mv = 1 }
  for (const e of S.foes) e.held = 0; if (!m.mv) for (const e of S.foes.filter(e => e.hp > 0 && !e.fly && !(e.hide > 0) && Math.hypot(e.x - m.x, e.y - m.y) < 9 + (e.boss ? 8 : 0)).sort((a, b) => togo(S, a) - togo(S, b)).slice(0, 3)) e.held = e.boss ? 2 : 1
  m.cd -= dt; const L = S.foes.filter(e => e.held), k = has(S, 'buddy') ? 2 : 1; if (m.cd <= 0 && L.length) { m.cd = .62; m.hitT = .2; const e = L[0]; m.dir = e.x < m.x ? -1 : 1; hit(S, e, 7 * S.T.hit * k * (1 + S.i * .22), 'me', 'me', { heavy: 1 }) } for (const e of L) if (e.stop <= 0) m.hp -= (e.boss ? 7 : 1.7) * (1 + S.i * .18) * (S.hard ? 1.3 : 1) * dt; if (!L.length) m.hp = Math.min(m.max, m.hp + 2.5 * dt); if (m.hp <= 0) { m.nap = 9; ev(S, 'nap', m.x, m.y) }
}
const fly = (S, f, e, o = {}) => S.shots.push({ k: f.k, el: f.k, by: f.k, x: f.x, y: f.y - 6, to: e.id, t: 0, T: Math.max(.14, Math.hypot(e.x - f.x, e.y - f.y) / 130), d: powOf(S, f), ...o })
function friend(S, f, dt) {
  f.act = Math.max(0, f.act - dt); if (f.nap > 0) { f.nap -= dt; return } const cz = S.F.reduce((a, c) => c?.k === 'cozy' && c !== f && !(c.nap > 0) && near(S, c, f) ? Math.max(a, [.25, .4, .6][c.st]) : a, 0), sp = (1 + cz) * (S.rushT > 0 ? 2 : 1) * (has(S, 'fast') ? 1.1 : 1), live = S.foes.length > 0
  if (f.st > 1 && live) { const b = f.u; f.u = Math.min(1, f.u + dt / 30 * S.T.ult * (has(S, 'soul') ? 1.3 : 1) * (S.lv.cozy > 4 && cz ? 1.3 : 1)); if (b < 1 && f.u >= 1) ev(S, 'ready', f.j) } if (f.k === 'cozy') return
  const r = reach(S, f), A = inR(S, f.x, f.y, r).filter(e => !(f.k === 'bonk' && e.fly)); for (const e of A) e.g0 = togo(S, e); f.cd -= dt * sp; if (f.st) f.au -= dt * sp; if (!A.length) return; const e = f.k === 'ice' ? lead(A.filter(e => !(e.chill > .6))) ?? lead(A) : f.k === 'wet' ? lead(A.filter(e => !(e.wet > 1))) ?? lead(A) : lead(A), p = powOf(S, f)
  if (f.cd <= 0) {
    f.cd = PALS[f.k].cd; f.n++; f.act = .22; f.dir = e.x < f.x ? -1 : 1; const L = S.lv[f.k]
    if (f.k === 'nut') { const hv = L > 2 && f.n % 4 === 0, m = (f.st && f.n % 6 === 0 ? 3 : 1) + (L > 4 ? 1 : 0); for (let i = 0; i < m; i++) fly(S, f, A[i % A.length] ?? e, { t: -i * .07, d: p * (hv ? 2 : 1) * (m > 1 && L > 4 ? .75 : 1), hv }) } else if (f.k === 'ice') fly(S, f, e, { r: 9 }); else if (f.k === 'fire') fly(S, f, e, { r: 5 }); else if (f.k === 'wet') fly(S, f, e, { r: 10 })
    else if (f.k === 'zap') { let c = e, n = 2 + f.st + (L > 2 ? 2 : 0), x = f.x, y = f.y - 8; const done = new Set, W0 = c.wet > 0; while (c && n--) { ev(S, 'arc', x, y, c.x, c.y); done.add(c); x = c.x; y = c.y; hit(S, c, p * (done.size > 1 ? .7 : 1), 'zap', 'zap'); c = S.foes.filter(q => q.hp > 0 && !(q.hide > 0) && !done.has(q) && Math.hypot(q.x - x, q.y - y) < 26).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0] } }
    else if (f.k === 'bonk') { ev(S, 'thump', f.x, f.y, r); for (const q of A) { hit(S, q, p, 'bonk', 'bonk', { heavy: 1 }); halt(S, q, L > 2 ? .75 : .4); if (L > 4) push(S, q, 7) } }
  }
  if (f.st && f.au <= 0) {
    if (f.k === 'ice') { S.zones.push({ k: 'snow', p: e.p, d: Math.min(S.road[e.p].length - 4, e.d + 16), v: -55, r: 9, t: 0, T: 2.2, hit: new Set, d0: p * 1.8 }); f.au = 9; ev(S, 'auto', f.j) } if (f.k === 'fire') { S.zones.push({ k: 'flame', p: e.p, d: Math.max(0, e.d - 6), v: 0, r: 13, t: 0, T: 4, tick: 0, d0: p * .7 }); f.au = 9; ev(S, 'auto', f.j) } if (f.k === 'wet') { S.zones.push({ k: 'pool', p: e.p, d: Math.max(0, e.d - 4), v: 0, r: 14, t: 0, T: S.lv.wet > 4 ? 8 : 4, tick: 0, d0: p * .5 }); f.au = 10; ev(S, 'auto', f.j) }
    if (f.k === 'zap') { ev(S, 'puff', f.x, f.y, r); for (const q of A) { hit(S, q, p * .5, 'zap', 'zap', { chain: 1 }); halt(S, q, .9) } f.au = 9; ev(S, 'auto', f.j) } if (f.k === 'bonk') { S.zones.push({ k: 'roll', p: e.p, d: e.d + 6, v: -58, r: 10, t: 0, T: 1.3, hit: new Set, d0: p * .9, push: 14 }); f.au = 10; ev(S, 'auto', f.j) } if (f.k === 'nut') f.au = 99
  }
}
function bossTurn(S, e, dt) {
  const k = BOSS[S.i].k; if (e.stop > 0) return; e.sk -= dt; e.meeting = Math.max(0, (e.meeting ?? 0) - dt); const wasHid = e.hide > 0; e.hide = Math.max(0, (e.hide ?? 0) - dt); if (wasHid && !e.hide) ev(S, 'show', e.x, e.y); if (k === 'due') e.v = BOSS[5].v * (1 + Math.min(1.1, S.wt / 55)); if (e.sk > 0 || e.y < 8) return
  if (k === 'ping') { for (let i = 0; i < 3; i++) spawn(S, 'ping', e.p, Math.max(0, e.d - 6 - i * 7), { g: 1 }); e.sk = 7; ev(S, 'call', e.x, e.y) } if (k === 'monday') { const L = S.F.filter(f => f && !(f.nap > 0)).sort((a, b) => Math.hypot(a.x - e.x, a.y - e.y) - Math.hypot(b.x - e.x, b.y - e.y)).slice(0, 2); for (const f of L) { f.nap = 7; ev(S, 'sleep', f.j) } e.sk = 9; ev(S, 'yawn', e.x, e.y) } if (k === 'meet') { e.meeting = 5; e.sk = 11; ev(S, 'meeting', e.x, e.y) } if (k === 'night') { e.hide = 2.6; e.sk = 9; ev(S, 'hide', e.x, e.y) } if (k === 'flu') { if (e.chill > 0 || e.wet > 0) { e.sk = 2 } else { e.hp = Math.min(e.max, e.hp + e.max * .07); e.sk = 6; ev(S, 'heal', e.x, e.y) } } if (k === 'due') { const f = S.F.filter(f => f && !(f.nap > 0))[S.R() * 9 | 0]; if (f) { f.nap = 5; ev(S, 'sleep', f.j) } e.sk = 10; ev(S, 'yawn', e.x, e.y) }
}
export function step(S, dt) {
  if (over(S) || S.offer) return; S.t += dt; for (const k of ['cd', 'toy', 'rushT', 'fireT', 'shield']) S[k] = Math.max(0, S[k] - dt)
  if (S.queue.length) { S.wt += dt; while (S.queue.length && S.queue[0].t <= S.wt) { const q = S.queue.shift(); spawn(S, q.k, q.p, 0, q.flee ? { flee: 1 } : {}) } if (!S.queue.length) S.next = 15 } else if (S.foes.length) S.wt += dt
  if (!S.queue.length && S.wave && S.wave < WAVES) { if (!S.foes.length) { if (S.ph === 'wave') { S.ph = 'build'; S.next = Math.min(S.next, 9); const z = S.F.filter(f => f?.k === 'cozy' && f.st).length * 12, b = 12 + S.wave * 3 + z; S.gold += b; ev(S, 'clear', b); if (gift(S)) return } } S.next -= dt; if (S.next <= 0) call(S, 1) }
  hero(S, dt)
  for (const e of S.foes) {
    if (e.gone) continue; e.hurt = Math.max(0, e.hurt - dt); if (e.boss) bossTurn(S, e, dt); if (e.burn > 0) { e.burn -= dt; hurt(S, e, e.bd * dt, 'fire'); if (e.gone) continue } for (const k of ['wet', 'chill', 'fast']) e[k] = Math.max(0, e[k] - dt); e.ice = e.stop > 0 ? Math.max(0, e.ice - dt) : 0; if (FOES[e.k]?.ring && e.stop <= 0) { e.sk -= dt; if (e.sk <= 0) { e.sk = 6; ev(S, 'ring', e.x, e.y); for (const q of S.foes) if (!q.boss && Math.hypot(q.x - e.x, q.y - e.y) < 26) q.fast = 2.2 } }
    if (e.stop > 0) { e.stop -= dt; continue } if (e.held !== 1) e.d += e.v * slow(S, e) * (e.held === 2 ? .45 : 1) * dt; const R = S.road[e.p], [x, y] = pt(R, e.d); const fx = pt(R, e.d + 4)[0] - x; if (Math.abs(fx) > .8) e.dir = fx < 0 ? -1 : 1; e.x = x; e.y = y
    if (e.d >= R.length - 1) { if (S.shield > 0 && !e.boss) { e.d = Math.max(0, e.d - 80); ev(S, 'back', x, y); continue } if (e.flee) { e.gone = 1; S.hp -= 2; ev(S, 'leak', x, y, 2); } else { e.gone = 1; const n = e.boss ? 99 : 1; S.hp -= n; ev(S, 'leak', x, y, Math.min(n, 9)) } if (S.hp <= 0) { S.hp = 0; S.ph = 'lose'; ev(S, 'lose'); return } }
  }
  for (const f of S.F) if (f) friend(S, f, dt)
  for (const z of S.zones) { z.t += dt; const R = S.road[z.p]; if (z.v) z.d += z.v * dt; if (z.d < 0 || z.d >= R.length) { z.t = 99; continue } const [x, y] = pt(R, z.d); z.x = x; z.y = y; if (z.v) { for (const e of S.foes) if (e.hp > 0 && !e.fly && !z.hit.has(e) && Math.hypot(e.x - x, e.y - y) < z.r + (e.boss ? 7 : 3)) { z.hit.add(e); if (z.k === 'snow') { hit(S, e, z.d0, 'ice', 'ice'); push(S, e, 9) } else if (z.k === 'roll') { hit(S, e, z.d0, 'bonk', 'bonk', { heavy: 1 }); push(S, e, z.push) } else { hit(S, e, z.d0, 'nut', 'me', { heavy: 1 }); push(S, e, 12) } } } else { z.tick -= dt; if (z.tick <= 0) { z.tick = .5; for (const e of S.foes) if (e.hp > 0 && !e.fly && !(e.hide > 0) && Math.hypot(e.x - x, e.y - y) < z.r + 2) { if (z.k === 'flame') hit(S, e, z.d0, 'fire', 'fire'); else { hit(S, e, z.d0, 'wet', 'wet'); if (!e.boss) push(S, e, 2.5) } } } } }
  for (const s of S.shots) { s.t += dt; if (s.t < 0) continue; let e = S.foes.find(q => q.id === s.to && q.hp > 0); if (!e) { if (s.k === 'rain' || s.k === 'wisp' || s.k === 'bolt') { const L = S.foes.filter(q => q.hp > 0 && !(q.hide > 0) && q.y > 0); e = L[S.R() * L.length | 0]; if (e) s.to = e.id } if (!e) { if (s.tx === undefined || s.k === 'rain' || s.k === 'bolt') { s.t = 9; continue } } } if (e) { s.tx = e.x; s.ty = e.y - (e.fly ? 9 : 3) } if (s.t >= s.T && !s.hit) { s.hit = 1; if (s.k === 'bolt') ev(S, 'bolt', s.tx, s.ty); if (s.k === 'wisp') ev(S, 'blast', s.tx, s.ty, s.r); if (e) hit(S, e, s.d, s.el, s.by, { heavy: s.hv }); if (s.r) for (const q of S.foes) if (q !== e && q.hp > 0 && !(q.hide > 0) && Math.hypot(q.x - s.tx, q.y - s.ty) < s.r) hit(S, q, s.d * .6, s.el, s.by) } }
  S.shots = S.shots.filter(s => !s.hit && s.t < 5); S.zones = S.zones.filter(z => z.t < z.T); S.foes = S.foes.filter(e => !e.gone)
  if (S.won || S.wave >= WAVES && !S.queue.length && !S.foes.length) { S.ph = 'win'; ev(S, 'win') }
}
/** 별: 이기기 1, 하트를 셋까지만 잃기 2, 하나도 안 잃기 4 */
export const result = S => { const l = S.max - S.hp, w = S.ph === 'win'; return { i: S.i, hard: S.hard, star: w ? 1 | (l <= 3 ? 2 : 0) | (l <= 0 ? 4 : 0) : 0, wave: w ? WAVES : Math.max(0, S.wave - 1), lost: l } }
