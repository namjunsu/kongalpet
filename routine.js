// 밥시간 알람과 내 루틴. 정한 시간에 펫이 알려 주고, 했다고 하면 같이 기뻐한다. 안 해도 벌은 없다.
const K = (n, m, d, item, ok, say, done) => ({ n, m, d, item, ok, say, done })
/** 종류: 이름, 처음 시간(분), 요일(0 매일 1 평일 2 주말), 펫이 꺼내는 것, 단추, 부르는 말, 했을 때 말 */
export const RT = {
  meal: K('밥 먹기', 720, 1, 'rice', '먹었어요', ['밥 먹을 시간이에요! 같이 먹어요', '꼬르륵 소리가 났어요. 제 배 아니에요', '일은 잠깐 두고 밥부터 먹어요'], ['냠냠! 같이 먹으니까 더 맛있어요', '잘 먹었습니다! 뭐 먹었어요?', '배부르니까 좋아요']),
  water: K('물 마시기', 900, 0, 'raindrop', '마셨어요', ['물 한 잔 마셔요', '목마르지 않아요? 저는 말라요', '물 마실 시간이에요!'], ['꿀꺽꿀꺽! 시원해요', '저도 한 모금 마셨어요', '몸이 촉촉해졌어요']),
  pill: K('약 먹기', 780, 0, 'clover', '먹었어요', ['약 먹을 시간이에요. 잊지 말아요', '제가 기억하고 있었어요. 약이요!'], ['잘했어요! 아프지 마요', '꿀꺽! 용감했어요']),
  move: K('기지개 켜기', 960, 1, 'feather', '했어요', ['기지개 한번 켜요. 쭈욱!', '어깨가 돌이 됐을 시간이에요', '일어나서 한 바퀴 돌아요'], ['쭈욱! 키가 큰 것 같아요', '시원하다! 저도 늘어났어요']),
  walk: K('산책하기', 1170, 0, 'leaf', '다녀왔어요', ['바람 쐬러 가요!', '오늘 하늘 봤어요? 잠깐 나가요'], ['다녀왔어요! 바람 냄새가 나요', '같이 걸은 기분이에요']),
  off: K('퇴근하기', 1080, 1, 'sixclock', '퇴근해요', ['퇴근 시간이에요! 가방 챙겨요', '오늘 할 일은 오늘까지만. 집에 가요'], ['오늘도 정말 고생했어요', '얼른 가요! 집이 기다려요']),
  sleep: K('잘 준비', 1410, 0, 'moonbit', '잘게요', ['이제 잘 준비해요. 하암', '화면은 내일도 여기 있어요. 자러 가요'], ['잘 자요. 꿈에서 만나요', '저도 옆에서 잘게요']),
  me: K('내가 정하기', 600, 0, 'stardust', '했어요', ['약속한 시간이에요!', '이거 할 시간이라고 했어요!'], ['해냈어요! 멋져요', '약속을 지켰네요. 저도 신나요']),
}
export const RMAX = 10, RWAIT = 10 * 6e4, RPAY = 5
const OPEN = 60, ID = v => typeof v === 'string' && /^[a-z0-9-]{1,12}$/.test(v), int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b, one = (l, n) => l[Math.abs(n) % l.length]
export const first = () => [{ id: 'lunch', k: 'meal', n: '점심 먹기', m: 720, d: 1, on: 1, c: 0 }]
const washOne = o => !o || !ID(o.id) || !Object.hasOwn(RT, o.k) || !int(o.m, 0, 1439) ? null : { id: o.id, k: o.k, n: String(o.n ?? '').trim().slice(0, 12) || RT[o.k].n, m: o.m, d: int(o.d, 0, 2) ? o.d : 0, on: o.on === 0 ? 0 : 1, c: int(o.c, 0, 1e6) ? o.c : 0 }
export function cleanRout(b, s) {
  const seen = new Set(), L = Array.isArray(s.rout) ? s.rout.slice(0, RMAX).map(washOne).filter(q => q && !seen.has(q.id) && seen.add(q.id)) : first(), t = s.today?.rt, r = {}
  b.rout = L; for (const q of L) { const v = t && typeof t === 'object' && Object.hasOwn(t, q.id) ? t[q.id] : 0; if (v === 'done' || v === 'skip' || v > 0 && Number.isFinite(v)) r[q.id] = v } b.today.rt = r
}
export const clock = m => `${m < 720 ? '오전' : '오후'} ${m % 720 / 60 | 0 || 12}:${String(m % 60).padStart(2, '0')}`
export const runs = (q, now) => { const w = new Date(now).getDay(), end = w === 0 || w === 6; return !!q.on && (q.d === 0 || (q.d === 1) !== end) }
/** 지금 알려 줄 것 하나. 한 시간이 지나면 조용히 넘어간다 */
export function rtDue(s, now) {
  const d = new Date(now), m = d.getHours() * 60 + d.getMinutes(), r = s.today?.rt ?? {}
  return (s.rout ?? []).filter(q => { const v = r[q.id]; if (!runs(q, now) || v === 'done' || v === 'skip' || q.m > m) return false; return v ? now >= v && now < v + OPEN * 6e4 : m < q.m + OPEN }).sort((a, b) => a.m - b.m)[0] ?? null
}
/** 다음에 울릴 것과 그때. 오늘 남은 것이 없으면 이레 안에서 찾는다 */
export function rtNext(s, now) {
  const r = s.today?.rt ?? {}, d0 = new Date(now); let best = null; for (const q of s.rout ?? []) for (let i = 0; i < 8; i++) { const t = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + i, q.m / 60 | 0, q.m % 60).getTime(), v = i ? 0 : r[q.id]; if (!runs(q, t) || v === 'done' || v === 'skip') continue; const at = v > 0 ? v : t; if (at <= now) continue; if (!best || at < best.at) best = { q, at }; break }
  return best
}
/** 직장인 하루: 없는 종류만 한 번에 더한다 */
export const PACK = [['water', 630, 1], ['meal', 720, 1], ['move', 900, 1], ['off', 1080, 1]]
export const packLeft = s => PACK.filter(([k]) => !s.rout.some(q => q.k === k)).slice(0, RMAX - s.rout.length)
export const rtSay = (q, now) => one(RT[q.k].say, new Date(now).getDate() + q.m)
/** 알림을 만들거나 고친다. 시간을 바꾸면 오늘 다시 알려 준다. 오늘 이미 지난 시간이면 다음부터 알린다 */
export function rtSet(s, o, now) { const q = washOne(o); if (!q) return []; const i = s.rout.findIndex(x => x.id === q.id); let moved = false; if (i < 0) { if (s.rout.length >= RMAX) return []; q.c = 0; s.rout.push(q) } else { q.c = s.rout[i].c; moved = q.m !== s.rout[i].m; if (q.m !== s.rout[i].m && s.today.rt?.[q.id] !== 'done') delete s.today.rt?.[q.id]; s.rout[i] = q } if (now && !(i >= 0 && s.today.rt?.[q.id])) { const d = new Date(now), r = s.today.rt ??= {}; if ((i < 0 || moved) && q.m < d.getHours() * 60 + d.getMinutes()) r[q.id] = 'skip' } s.rout.sort((a, b) => a.m - b.m); return [] }
export function rtDel(s, id) { s.rout = s.rout.filter(q => q.id !== id); return [] }
/** how: done 했다, later 10분 뒤, skip 오늘은 넘기기 */
export function rtMark(s, id, how, now) {
  const q = s.rout.find(q => q.id === id), r = s.today.rt ??= {}; if (!q || r[id] === 'done') return null
  if (how === 'later') { r[id] = now + RWAIT; return null } if (how === 'skip') { r[id] = 'skip'; return null } if (how !== 'done') return null
  r[id] = 'done'; q.c++; const paid = Object.values(r).filter(v => v === 'done').length <= RPAY; return { k: 'rt', id, kind: q.k, item: RT[q.k].item, n: q.c, a: paid ? 3 : 0, t: q.c % 10 ? one(RT[q.k].done, q.c) : `벌써 ${q.c}번째예요! 같이 챙겨서 좋아요` }
}
