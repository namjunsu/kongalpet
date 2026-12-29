// 작은 순찰대의 규칙: 수비대 친구들이 PC 모서리의 동그란 창에서 저절로 길을 지킨다. 1초에 한 번 센다. 화면은 patrolui.js
// 켜 두기만 해도 나아가고, 안 봐도 잃는 것은 없다. 대장을 이기면 둘 중 하나를 고르고, 무엇을 골랐는지에 따라 빠르기와 버는 것이 달라진다
import { BOSS, FOES, MAPS, starsOf, team } from './td.js'
export const STEPS = 5, PACK = 8, DAY = 40, EVERY = 25, BOSST = 40, CHEER = 45, MAXS = 9999
export const PERK = {
  pow: { n: '세게', d: '모두 20% 더 세져요' }, fast: { n: '재빨리', d: '다음 손님까지 덜 걸어요' }, luck: { n: '주머니', d: '도토리를 15% 더 자주 주워요' }, calm: { n: '느긋하게', d: '대장 앞에서 6초 더 버텨요' },
}
const KEYS = Object.keys(PERK), CAP = { pow: 99, fast: 5, luck: 10, calm: 10 }, int = (v, m) => Number.isInteger(v) && v >= 0 ? Math.min(v, m) : 0, WHO = [['monday', 'ping'], ['ping', 'nag', 'phone'], ['phone', 'monday', 'dinner'], ['night', 'nag'], ['snack', 'meet', 'ping'], ['meet', 'night', 'dinner', 'phone']]
export const ptl0 = () => ({ s: 0, c: 0, n: 0, hi: 0, k: { pow: 0, fast: 0, luck: 0, calm: 0 }, due: 0, bag: 0, part: 0, day: '', got: 0 })
export const isBoss = s => s % STEPS === STEPS - 1, zone = s => Math.floor(s / STEPS) % MAPS.length, lap = s => Math.floor(s / STEPS / MAPS.length)
/** 어디쯤인가: 도토리 숲길 3, 대장이면 「도토리 숲길 대장」 */
export const placeName = s => `${MAPS[zone(s)].n} ${isBoss(s) ? '대장' : s % STEPS + 1}`
export const crew = td => td ? team(td).slice(0, 3) : ['nut', 'ice', 'fire']
/** 1초에 주는 힘. 수비대에서 딴 별, 여태 돌려보낸 손님, 고른 것으로 세진다 */
export const might = (q, td) => 5 * (1 + (td ? starsOf(td) : 0) * .1) * (1 + q.n / 60) * 1.2 ** q.k.pow
export const hpOf = s => 16 * 1.17 ** s * (isBoss(s) ? 7 : 1)
export const rate = q => EVERY / (1 + .15 * q.k.luck), walk = q => 4 - .5 * q.k.fast, bossT = q => BOSST + 6 * q.k.calm
/** 다음에 고를 둘. 몇 번째 고르는지로 정해져서 껐다 켜도 같은 것이 나온다. 끝까지 배운 것은 안 나온다 */
export function offer(q) { if (!q.due) return []; const L = KEYS.filter(k => q.k[k] < CAP[k]), i = KEYS.reduce((a, k) => a + q.k[k], 0); if (L.length < 3) return L; const a = i * 7 % L.length, b = (a + 1 + i * 3 % (L.length - 1)) % L.length; return [L[a], L[b]] }
export function choose(q, k) { if (!offer(q).includes(k)) return false; q.k[k]++; q.due--; return true }
/** 판 밖의 것(지금 싸우는 손님)은 저장하지 않는다. 껐다 켜면 그 칸의 손님부터 다시 온다 */
export const field = () => ({ f: null, w: 2, cd: 0 })
export function step(q, F, td, day, rnd = Math.random) {
  const ev = []; if (q.day !== day) { q.day = day; q.got = 0 } F.cd = Math.max(0, F.cd - 1)
  if (!F.f) { if (--F.w > 0) return ev; const b = isBoss(q.s), L = WHO[zone(q.s)], max = Math.round(hpOf(q.s)); F.f = { k: b ? BOSS[zone(q.s)].k : L[rnd() * L.length | 0], b: b ? 1 : 0, hp: max, max, t: b ? bossT(q) : 0 }; ev.push({ k: 'come' }); return ev }
  hurt(q, F, might(q, td) * (.85 + rnd() * .3), ev); if (F.f?.b && --F.f.t <= 0) { F.f = null; F.w = 4; q.s--; q.c = 0; ev.push({ k: 'back' }) } return ev
}
function hurt(q, F, d, ev) {
  const f = F.f; f.hp -= d; if (f.hp > 0) return; F.f = null; F.w = Math.max(1, Math.round(walk(q))); q.n = Math.min(1e7, q.n + 1); ev.push({ k: 'beat', b: f.b })
  q.part += 1 / rate(q); if (q.part >= 1) { q.part -= 1; if (q.got < DAY && q.bag < DAY) { q.got++; q.bag++; ev.push({ k: 'nut' }) } }
  if (++q.c >= (f.b ? 1 : PACK)) { q.c = 0; q.s = Math.min(MAXS, q.s + 1); if (q.s > q.hi) { q.hi = q.s; if (f.b) { q.due = Math.min(99, q.due + 1); ev.push({ k: 'pick' }) } } ev.push({ k: 'next', s: q.s }) }
}
/** 눌러서 응원하기: 여덟 번 몫을 한꺼번에. 45초에 한 번 */
export function cheer(q, F, td) { const ev = []; if (F.cd > 0 || !F.f) return ev; F.cd = CHEER; ev.push({ k: 'cheer' }); hurt(q, F, might(q, td) * 8, ev); return ev }
export function cleanPtl(v) { if (!v || typeof v !== 'object') return null; const o = ptl0(); o.s = int(v.s, MAXS); o.hi = Math.max(o.s, int(v.hi, MAXS)); o.c = int(v.c, PACK - 1); o.n = int(v.n, 1e7); for (const k of KEYS) o.k[k] = int(v.k?.[k], CAP[k]); const most = Math.floor(o.hi / STEPS), had = KEYS.reduce((a, k) => a + o.k[k], 0); if (had > most) for (const k of KEYS) o.k[k] = 0; o.due = Math.min(int(v.due, 99), most - (had > most ? 0 : had)); o.bag = int(v.bag, DAY); o.part = v.part >= 0 && v.part < 1 ? v.part : 0; o.day = /^\d{4}-\d{1,2}-\d{1,2}$/.test(v.day) ? v.day : ''; o.got = int(v.got, DAY); return o }
export { FOES }
