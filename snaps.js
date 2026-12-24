// 사진으로 데려온 물건과 털색의 저장. 도트 그림만 남긴다(사진은 어디에도 없다)
export const SNAPS = 12
const HEX = /^#[0-9a-f]{6}$/, num = (v, a, b, d) => typeof v === 'number' && v >= a && v <= b ? v : d
/** 받은 물건 확인. w: 가로 칸 수, p: 칸마다 색 번호(. 은 빈칸), c: 색, x: 바탕화면 자리(0~1), on: 내놓았는지 */
export function cleanSnap(o) {
  if (!o || typeof o !== 'object' || typeof o.id !== 'string' || !/^[0-9a-z]{6,12}$/.test(o.id) || !Number.isInteger(o.w) || o.w < 3 || o.w > 34) return null
  if (typeof o.p !== 'string' || !o.p.length || o.p.length > 1156 || o.p.length % o.w || o.p.length / o.w > 34 || !Array.isArray(o.c) || !o.c.length || o.c.length > 12 || !o.c.every(c => typeof c === 'string' && HEX.test(c))) return null
  const n = o.c.length; if (![...o.p].every(q => q === '.' || /[0-9a-z]/.test(q) && parseInt(q, 36) < n)) return null
  return { id: o.id, n: (typeof o.n === 'string' ? o.n : '').trim().slice(0, 10) || '내 물건', w: o.w, p: o.p, c: [...o.c], x: num(o.x, 0, 1, .5), on: o.on ? 1 : 0, at: num(o.at, 0, 8.64e15, 0) }
}
export const cleanSnaps = l => { const has = new Set(); return (Array.isArray(l) ? l : []).map(cleanSnap).filter(o => o && !has.has(o.id) && has.add(o.id)).slice(0, SNAPS) }
/** 털색: 몸(b), 그늘(d), 무늬(m), 둘째 무늬(M), 배와 얼굴의 밝은 털(w), 눈(e), 어두운 털(dark) */
export const cleanFur = f => f && typeof f === 'object' && HEX.test(f.b) && HEX.test(f.d) ? { b: f.b, d: f.d, m: HEX.test(f.m) ? f.m : '', M: HEX.test(f.M) ? f.M : '', w: HEX.test(f.w) ? f.w : '', e: HEX.test(f.e) ? f.e : '', dark: f.dark ? 1 : 0 } : null
/** 물건에 하는 일. 돌아오는 것은 일어난 일 */
export function snapDo(s, n, a, now) {
  if (n === 'snapadd') { const o = cleanSnap({ ...a, on: 1, at: now, x: a?.x ?? [.3, .7, .2, .8, .45, .6][s.snaps.length % 6] }); if (!o || s.snaps.length >= SNAPS || s.snaps.some(q => q.id === o.id)) return []; s.snaps.push(o); return [{ k: 'snap', id: o.id, n: o.n }] }
  const o = s.snaps.find(q => q.id === a?.id); if (!o) return []
  if (n === 'snapdel') { s.snaps = s.snaps.filter(q => q !== o); delete s.spot['s:' + o.id] } else if (n === 'snapset') { if (typeof a.n === 'string') o.n = a.n.trim().slice(0, 10) || o.n; if (a.on !== undefined) o.on = a.on ? 1 : 0; o.x = num(a.x, 0, 1, o.x); if (typeof a.p === 'string') { const q = cleanSnap({ ...o, w: a.w, p: a.p, c: a.c }); if (q) Object.assign(o, { w: q.w, p: q.p, c: q.c }) } } return [] // snapset의 p는 다듬은 그림
}
