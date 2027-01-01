// 함께한 날로 자라는 규칙. 날짜를 바꾸고 싶으면 이 숫자만 고친다.
export const STAGE = ['콩알', '꼬물이', '어린이', '어른', '변신', '다 자람']
export const SPROUT = 6e4, KID = 3e5, EVOLVE = 21, GROWN = 30 // 안내를 마치고 1분이면 귀가 나오고, 5분쯤 같이 있으면 고른 아이가 된다. 나머지는 함께한 날. 처음에는 두 시간과 사흘이었는데, 고른 강아지를 사흘 동안 못 보면 그 전에 앱을 지운다
export const JOBDAY = [7, 14, 28, 38, 50, 58, 75, 90, 105, 120] /* 38일째까지가 달인(★3), 그 뒤 여섯 번은 수련(★4~6) */, TRAITDAY = [3, 5, 10, 17, 25, 35, 45, 55, 65, 80, 95, 110, 125, 140, 155, 170, 185, 200, 220, 240, 260, 280] // 재주와 버릇을 고르는 날
const MILE = [[3, '버릇을 하나 배워요'], [5, '버릇을 하나 배워요'], [7, '무엇이 될지 골라요'], [10, '버릇을 하나 배워요'], [14, '두 번째 재주를 골라요'], [EVOLVE, '변신해요'], [28, '재주가 한 단계 늘어요'], [GROWN, '다 자라요'], [60, '함께 60일'], [100, '함께 100일'], [365, '함께 1년']]
/** 자란 날: 함께한 날에 우유로 앞당긴 날을 더한다. 함께한 날 자체는 바꾸지 않는다 */
export const age = s => s.days + (s.up ?? 0)
/** 자라는 길 전부: [며칠째, 무슨 일, 지났나]. 재주 단계(38일째)와 버릇(280일째까지)도 넣는다 */
export const miles = s => { const up = s.up ?? 0, L = [...MILE, [38, '재주가 또 한 단계 늘어요'], ...JOBDAY.slice(4).map(d => [d, '재주를 수련해요']), ...TRAITDAY.filter(d => d > 10).map(d => [d, '버릇을 하나 배워요'])].sort((a, b) => a[0] - b[0]); return L.map(([d, t]) => { const at = d > GROWN ? d : Math.max(1, d - up); return [at, t, at <= s.days] }) }
/** 다음에 생길 일: [함께한 날로 며칠째, 무슨 일, 앞의 날] */
export const nextMile = s => { const L = MILE.map(([d, t]) => [d > GROWN ? d : d - (s.up ?? 0), t]), i = L.findIndex(m => m[0] > s.days); return i < 0 ? null : [...L[i], i ? L[i - 1][0] : 0] }
const mid = t => new Date(t).setHours(0, 0, 0, 0), sum = o => Object.values(o).reduce((a, b) => a + b, 0)
/** 오늘 처음 만났으면 며칠이 더해지나. 못 온 날은 이틀에 하루, 많아야 사흘까지 쳐 준다 */
export const plus = (at, now) => { const d = Math.round((mid(now) - mid(at)) / 864e5); return d < 1 ? 0 : 1 + Math.min(3, d - 1 >> 1) }
export const jobDue = s => { const n = Object.keys(s.jobs).length, have = n < 2 ? n : 2 + Object.values(s.jobs).reduce((a, r) => a + Math.max(0, r - 2), 0); return s.stage > 1 && (n < 2 || s.stage > 3) && age(s) >= (JOBDAY[have] ?? Infinity) }
export const traitDue = s => s.stage > 1 && sum(s.traits) < TRAITDAY.filter(d => d <= age(s)).length
/** 다음 모습이 될 때가 됐나. 첫 진화(어른)는 재주를 고를 때 된다 */
export const ripe = (s, now) => s.stage === 0 ? now - s.born >= SPROUT && s.tips.how > 8 || age(s) > 1 : s.stage === 1 ? now - s.born >= KID && s.today.near >= 200 || age(s) > 1 : s.stage === 3 ? age(s) >= EVOLVE && Object.keys(s.jobs).length === 2 : s.stage === 4 && age(s) >= GROWN
/** 날짜로 자라기 전 저장. 다 큰 모습 그대로 두고, 이미 한 만큼 날을 쳐 준다 */
export function legacy(o) {
  const j = Object.values(o.jobs ?? {}), combo = j.length === 2 && j.every(r => r > 1), from = +o.born || 0, d = from > 1e11 ? Math.round((mid(o.last ?? from) - mid(from)) / 864e5) + 1 : 1
  return { stage: combo ? 5 : 3, days: Math.min(9999, Math.max(combo ? GROWN : JOBDAY[Math.max(0, j.length - 1)], d)), metAt: o.last ?? from, grewAt: 0 }
}
