// PC로 던지기: 펫이 PC에 있을 때 폰에서 공, 간식, 쪽지를 던진다. 간식은 「간식 주기」, 공은 「공놀이」와 똑같이 세고 따로 주는 것은 없다.
// 어떻게 받을지는 던진 값에서 정해지므로, 폰에서 보는 장면과 PC의 장면이 같다
export const TOSS = { len: 40, wait: 5, keep: 3 }
const num = (v, d) => Number.isFinite(+v) ? Math.max(0, Math.min(1, +v)) : d
export const tossText = t => String(t ?? '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, TOSS.len)
/** 아직 안 읽은 쪽지, 먼저 온 것부터 */
export const tosNew = s => (s.tos ?? []).filter(q => !q.r)
/** mouth 받아 문다 · head 머리에 맞는다 · miss 놓쳐서 쫓아간다 · far 너무 세서 멀리 간다 */
export const howOf = (p, r) => p > .88 ? 'far' : r < .5 ? 'mouth' : r < .78 ? 'head' : 'miss'
/** a: [무엇, 간식 이름이나 쪽지 글, 가로 0~1, 세기 0~1, 운 0~1] */
export function tossIn(s, a, now) {
  const w = String(a[0]), q = { w, x: num(a[2], .5), p: num(a[3], .5) }; q.how = howOf(q.p, num(a[4], .3)); if (w === 'ball') return q; if (w === 'snack') return { ...q, id: String(a[1]) }
  if (w !== 'note') return null; const t = tossText(a[1]), L = s.tos ?? []; if (!t || tosNew(s).length >= TOSS.wait) return null
  s.tos = [...L, { at: Math.max(now, (L.at(-1)?.at ?? 0) + 1), t, r: 0 }]; tidy(s); return { ...q, t }
}
const tidy = s => { const old = s.tos.filter(q => q.r).slice(-TOSS.keep); s.tos = s.tos.filter(q => !q.r || old.includes(q)) }
export function tossRead(s, at, now) { const q = tosNew(s).find(q => q.at === at); if (q) { q.r = now; tidy(s) } return [] }
export const cleanTos = l => { const n = v => Number.isFinite(v) && v >= 0 && v < 4e12 ? v : 0, s = { tos: (Array.isArray(l) ? l.slice(-20) : []).map(q => ({ at: n(q?.at), t: typeof q?.t === 'string' ? tossText(q.t) : '', r: n(q?.r) })).filter(q => q.at && q.t) }; tidy(s); const L = s.tos.filter(q => !q.r).slice(-TOSS.wait); return s.tos.filter(q => q.r || L.includes(q)) }
