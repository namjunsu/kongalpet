// 떠돌이 상인: 언제 올지 모르게 불쑥 왔다가, 몇 시간 뒤에 짐을 싸서 떠난다. 값은 도토리뿐이고, 다이아나 진짜 돈은 받지 않는다
const p2 = n => String(n).padStart(2, '0'), dayOf = t => { const d = new Date(t); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}` }, gap = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5)
/** 같은 날에는 늘 같은 물건 */
const seed = t => { let a = 2166136261; for (const c of t) a = Math.imul(a ^ c.charCodeAt(0), 16777619); return () => { a = a + 0x6D2B79F5 | 0; let b = Math.imul(a ^ a >>> 15, 1 | a); b = b + Math.imul(b ^ b >>> 7, 61 | b) ^ b; return ((b ^ b >>> 14) >>> 0) / 4294967296 } }
export const PED = { from: 3, luck: 2 / 6, warn: 9e5, stay: [150, 240], bag: 40, cost: [20, 60, 150, 500], only: 1800, off: .7, odds: [60, 28, 10, 2] }, SELLER = { name: '도롱', pet: 'raccoon', stage: 5, lv: 1, rare: 0, jobs: {}, egg: 0, look: { hat: 'bucket', back: 'pack' } }
export const HELLO = n => n >= 20 ? '단골 오셨네! 좋은 건 따로 빼 뒀지요' : n >= 5 ? '또 만났네요. 오늘 물건 괜찮아요' : '지나가던 길이에요. 천천히 보고 가요'
/** 지금 불쑥 올까. 운 좋은 날의 정해 둔 시각이 지나고, 집사가 자리에 있을 때 온다. 처음에는 바로 오고, 이틀 내리 오지 않고, 열흘 넘게 비우지 않는다 */
export function comes(s, now, idle = 0) { const d = dayOf(now), p = s.ped, H = new Date(now).getHours(); if (s.egg || s.days < PED.from || H < 7 || H > 21 || idle > 120) return false; if (!p) return true; const n = gap(p.d, d), r = seed(s.uid + d), luck = r(); return n > 1 && (n > 9 || luck < PED.luck) && H + new Date(now).getMinutes() / 60 >= 10 + r() * 9 }
export const here = (s, now) => !!s.ped && now >= s.ped.at - 6e5 && now < s.ped.to && !s.egg
/** 떠날 때가 됐나: soon 곧 떠난다, go 방금 떠났다, late 못 본 사이 떠났다. 한 번씩만 */
export function leaving(s, now) { const p = s.ped; if (!p || p.st > 1) return ''; if (now >= p.to) { p.st = 2; return now - p.to < 6e5 ? 'go' : 'late' } if (!p.st && p.to - now <= PED.warn) { p.st = 1; return 'soon' } return '' }
/** 남은 시간을 말로 */
export const leftOf = (s, now) => { const m = Math.max(0, Math.ceil((s.ped.to - now) / 6e5) * 10); return m <= 10 ? '이제 곧 떠나요' : `${m >= 60 ? `${m / 60 | 0}시간${m % 60 ? ' ' : ''}` : ''}${m % 60 ? `${m % 60}분` : ''}쯤 뒤에 떠나요` }
/** 물건을 푼다. goods: { finds: [[id, 귀함]], decor: [[id, 값]], wear, room, only: [id] } 모두 아직 없는 것 */
export function unpack(s, now, goods) {
  const d = dayOf(now), r = seed(d + s.uid + 'goods'), one = l => l.length ? l.splice(Math.min(l.length - 1, r() * l.length | 0), 1)[0] : null, L = [], cut = c => Math.max(10, Math.round(c * PED.off / 10) * 10), near = l => { const q = l.filter(x => x[1] <= Math.max(700, s.acorn * 3)); return q.length ? q : l }
  const fresh = goods.finds.filter(q => !s.finds[q[0]]), rest = goods.finds.filter(q => s.finds[q[0]]); for (const l of [fresh.length ? fresh : rest, rest.length ? rest : fresh]) { const q = one(l); if (q) L.push({ t: 'find', id: q[0], c: PED.cost[q[1]] }) }
  for (const t of ['decor', 'wear']) { const q = one(near(goods[t])); if (q) L.push({ t, id: q[0], c: cut(q[1]), was: q[1] }) } const o = one(goods.only.slice()); if (o) L.push({ t: 'wear', id: o, c: PED.only, only: 1 }); else { const q = one(near(goods.room)); if (q) L.push({ t: 'room', id: q[0], c: cut(q[1]), was: q[1] }) } L.push({ t: 'bag', id: 'bag', c: PED.bag })
  const own = (goods.mine ?? []).filter(q => !(s.ped?.L ?? []).some(p => p.id === q[1])), M = own.length ? own : goods.mine ?? [], q = one(M.slice()); if (q) L.unshift({ t: q[0], id: q[1], c: q[2], only: 2 })
  s.ped = { d, at: now, to: now + Math.round(PED.stay[0] + r() * (PED.stay[1] - PED.stay[0])) * 6e4, st: 0, n: s.ped?.n ?? 0, L, got: [] }
}
/** 보따리에서 나오는 것 */
export function grab(finds, rnd) { let q = rnd() * 100, g = PED.odds.findIndex(w => (q -= w) < 0); if (g < 0) g = 0; const l = finds.filter(f => f[1] === g); return (l.length ? l : finds)[Math.min((l.length || finds.length) - 1, rnd() * (l.length || finds.length) | 0)][0] }
/** ok(t, id): 아는 물건인가 */
export function cleanPed(p, ok) {
  if (!p || typeof p !== 'object' || !/^\d{4}-\d\d-\d\d$/.test(p.d)) return null; const int = (v, hi) => Number.isInteger(v) && v >= 0 && v <= hi, L = (Array.isArray(p.L) ? p.L : []).slice(0, 8).filter(q => q && (q.t === 'bag' ? q.id === 'bag' : ['find', 'decor', 'wear', 'room'].includes(q.t) && typeof q.id === 'string' && ok(q.t, q.id)) && int(q.c, 99999) && q.c >= 10).map(q => ({ t: q.t, id: q.id, c: q.c, ...(int(q.was, 99999) && { was: q.was }), ...(q.only && { only: q.only === 2 ? 2 : 1 }) }))
  const day0 = new Date(p.d + 'T00:00').getTime(), at = int(p.at, 8e15) ? p.at : day0, to = int(p.to, 8e15) && p.to >= at && p.to - at <= 864e5 ? p.to : at + 864e5 // 예전 저장은 그날 하루
  return { d: p.d, at, to, st: int(p.st, 2) ? p.st : 0, n: int(p.n, 1e6) ? p.n : 0, L, got: [...new Set((Array.isArray(p.got) ? p.got : []).slice(0, 8))].filter(i => int(i, L.length - 1)) }
}
