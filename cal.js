// 캘린더: 일정을 읽기만 한다. 주소와 일정은 이 기기 밖으로 보내지 않고, 펫 저장(잇기, 친구, 둥지)에도 넣지 않는다
const DAY = 864e5, dn = (y, m, d) => Date.UTC(y, m - 1, d) / DAY, ymd = n => { const d = new Date(n * DAY); return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()] }, dow = n => ((n + 4) % 7 + 7) % 7, WD = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'], last = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate()
/** 붙여 넣은 글에서 비공개 주소를 찾는다: { u } 또는 { err: none 없음 · public 공개 주소 · other 다른 주소 } */
export function calAddr(t) {
  const s = String(t ?? '').trim().slice(0, 2000).replace(/^webcal:/i, 'https:'); if (!/^https?:\/\/\S+$/i.test(s)) return { err: 'none' }
  let u; try { u = new URL(s) } catch { return { err: 'none' } } if (u.protocol !== 'https:' || u.hostname !== 'calendar.google.com' || u.port || u.username) return { err: 'other' }
  if (/^\/calendar\/ical\/[^/]+\/private-[0-9a-z]+\/basic\.ics$/i.test(u.pathname)) return { u: 'https://calendar.google.com' + u.pathname }; return { err: /^\/calendar\/(ical\/[^/]+\/public|embed|u\/\d+\/embed|r|u)/i.test(u.pathname) ? 'public' : 'other' }
}
const FM = new Map(), fm = tz => { if (!FM.has(tz)) { let f = null; try { f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }) } catch { /* 모르는 시간대는 이 기기 시간으로 */ } FM.set(tz, f) } return FM.get(tz) }
const off = (f, t) => { const p = {}; for (const q of f.formatToParts(t)) p[q.type] = +q.value; return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(t / 1000) * 1000 }
/** 그 시간대의 날(n)과 초(s)를 실제 시각으로 */
function at(n, s, tz) { const w = n * DAY + s * 1000; if (tz === 'UTC') return w; const f = tz && fm(tz); if (!f) { const [y, m, d] = ymd(n); return new Date(y, m - 1, d, 0, 0, s).getTime() } let t = w - off(f, w); return w - off(f, t) }
function when(v, tz) { const q = /^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)(Z)?)?$/.exec(v); if (!q) return null; const n = dn(+q[1], +q[2], +q[3]); if (q[4] === undefined) return { n, s: 0, all: 1, tz: '' }; return { n, s: +q[4] * 3600 + +q[5] * 60 + +q[6], all: 0, tz: q[7] ? 'UTC' : tz } }
const real = w => at(w.n, w.s, w.all ? '' : w.tz), text = v => v.replace(/\\n/gi, ' ').replace(/\\(.)/g, '$1').replace(/[\u0000-\u001f\u200b-\u200f\u2028-\u202e]/g, ' ').trim().slice(0, 60)
const span = v => { const q = /^P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(v); return q ? ((+q[1] || 0) * 7 + (+q[2] || 0)) * DAY + ((+q[3] || 0) * 3600 + (+q[4] || 0) * 60 + (+q[5] || 0)) * 1000 : 0 }
function rule(v) { const o = Object.fromEntries(v.split(';').map(q => q.split('='))), L = k => o[k]?.split(',').map(Number).filter(Number.isInteger); return { f: o.FREQ, i: Math.max(1, +o.INTERVAL || 1), c: +o.COUNT || 0, u: o.UNTIL ? when(o.UNTIL, '') : null, by: o.BYDAY?.split(',').map(q => /^([+-]?\d+)?(SU|MO|TU|WE|TH|FR|SA)$/.exec(q)).filter(Boolean).map(q => [+q[1] || 0, WD.indexOf(q[2])]), md: L('BYMONTHDAY'), mo: L('BYMONTH'), pos: L('BYSETPOS'), wk: Math.max(0, WD.indexOf(o.WKST ?? 'MO')) } }
/** 글을 일정 목록으로. 너무 옛날에 끝난 한 번짜리는 버린다 */
export function parse(ics, old = 0) {
  if (!/BEGIN:VCALENDAR/.test(ics.slice(0, 200))) return null; const out = [], zone = /^X-WR-TIMEZONE:(.+?)\r?$/m.exec(ics)?.[1]
  for (const b of ics.replace(/\r?\n[ \t]/g, '').split('BEGIN:VEVENT').slice(1)) {
    const e = { ex: [] }; let end = null, dur = 0, inner = 0; for (const l of b.split('END:VEVENT')[0].split(/\r?\n/)) {
      if (l.startsWith('BEGIN:')) inner++; if (l.startsWith('END:')) { inner--; continue } if (inner > 0) continue; const q = /^([A-Z-]+)((?:;(?:[^:;"]|"[^"]*")*)*):(.*)$/.exec(l); if (!q) continue; const [, k, p, v] = q, tz = /;TZID="?([^;"]+)"?/.exec(p)?.[1] ?? zone
      if (k === 'DTSTART') e.w = when(v, tz); else if (k === 'DTEND') end = when(v, tz); else if (k === 'DURATION') dur = span(v); else if (k === 'SUMMARY') e.t = text(v); else if (k === 'UID') e.id = v.slice(0, 200); else if (k === 'STATUS') e.no = v === 'CANCELLED'; else if (k === 'TRANSP') e.free = +(v === 'TRANSPARENT'); else if (k === 'RRULE') e.r = rule(v); else if (k === 'EXDATE') for (const x of v.split(',')) { const w = when(x, tz); if (w) e.ex.push(real(w)) } else if (k === 'RECURRENCE-ID') { const w = when(v, tz); if (w) e.rid = real(w) } }
    if (!e.w) continue; e.a = real(e.w); e.d = e.w.all ? Math.max(1, end?.all ? end.n - e.w.n : Math.round(dur / DAY)) * DAY : Math.max(0, end ? real(end) - e.a : dur); if (!e.r && !e.rid && e.a + e.d < old) continue; out.push(e)
  }
  const moved = new Map(); for (const e of out) if (e.rid) { if (!moved.has(e.id)) moved.set(e.id, new Set()); moved.get(e.id).add(e.rid) } for (const e of out) if (e.r) e.skip = new Set([...e.ex, ...moved.get(e.id) ?? []]); return out.filter(e => !e.no)
}
/** 되풀이가 그날(n)에 있나 */
function hit(e, n) {
  const r = e.r, s = e.w.n, [y, m, d] = ymd(n), [y0, m0, d0] = ymd(s); if (n < s || r.mo && !r.mo.includes(m)) return false; const day = !r.by || r.by.some(q => q[1] === dow(n))
  const inMonth = () => { if (r.md) return day && r.md.some(k => (k < 0 ? last(y, m) + 1 + k : k) === d); if (!r.by) return d === d0; if (r.pos) { const L = []; for (let k = 1; k <= last(y, m); k++) if (r.by.some(q => q[1] === dow(dn(y, m, k)))) L.push(k); return r.pos.some(p => L.at(p > 0 ? p - 1 : p) === d) } return r.by.some(([k, w]) => w === dow(n) && (!k || (k > 0 ? Math.ceil(d / 7) === k : Math.ceil((last(y, m) - d + 1) / 7) === -k))) }
  if (r.f === 'DAILY') return (n - s) % r.i === 0 && day; if (r.f === 'WEEKLY') { const W = q => Math.floor((q - (dow(q) - r.wk + 7) % 7 + 700) / 7); return (W(n) - W(s)) % r.i === 0 && (r.by ? day : dow(n) === dow(s)) }
  if (r.f === 'MONTHLY') return ((y - y0) * 12 + m - m0) % r.i === 0 && inMonth(); if (r.f === 'YEARLY') return (y - y0) % r.i === 0 && (r.mo || m === m0) && inMonth(); return n === s
}
/** from부터 to까지 걸친 일정. [{ id, t, a, b, all, free }] 시작 순서대로 */
export function range(L, from, to) {
  const out = [], put = (e, a, b) => { if (b > from && a < to || a === b && a >= from && a < to) out.push({ id: String(e.id ?? '').slice(0, 40) + a, t: e.t || '', a, b, all: e.w.all, free: e.free ? 1 : 0 }) }, fin = e => (a, n) => e.w.all ? real({ n: n + e.d / DAY, s: 0, all: 1 }) : a + e.d
  for (const e of L) { const F = fin(e); if (!e.r) { put(e, e.a, F(e.a, e.w.n)); continue }
    const lo = Math.max(e.w.n, Math.floor(from / DAY) - 1 - Math.min(40, Math.ceil(e.d / DAY))), hi = Math.ceil(to / DAY) + 1; if (lo > hi) continue; const end = e.r.u ? e.r.u.all ? real({ ...e.r.u, n: e.r.u.n + 1 }) - 1 : real(e.r.u) : Infinity; let c = 0; if (e.r.c) for (let n = e.w.n; n < lo && c < e.r.c && n < e.w.n + 2e4; n++) if (hit(e, n)) c++
    for (let n = lo; n <= hi; n++) { if (!hit(e, n)) continue; if (e.r.c && ++c > e.r.c) break; const a = real({ ...e.w, n }); if (a > end) break; if (!e.skip.has(a)) put(e, a, F(a, n)) } }
  return out.sort((p, q) => q.all - p.all || p.a - q.a).slice(0, 60)
}
const p2 = n => String(n).padStart(2, '0'); export const hm = t => { const d = new Date(t), h = d.getHours(), m = d.getMinutes(); return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}시${m ? ` ${m}분` : ''}` }, keyOf = t => { const d = new Date(t); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}` }
/** 화면에 넘길 것. 이름은 사람이 켰을 때만 넣는다 */
export const today = (c, L, now) => { const d = new Date(now), lo = d.setHours(0, 0, 0, 0), hi = d.setHours(24, 0, 0, 0); return { on: 1, name: c.name ? 1 : 0, err: c.err || '', got: c.got || 0, L: L.filter(q => q.b > lo && q.a < hi).map(q => c.name ? q : { ...q, t: '' }) } }
/** 곧 시작하는 일정(10분 앞부터 1분 뒤까지). 확인한 것은 빼고 */
export const soon = (c, now, seen) => c?.on ? c.L.find(q => !q.all && !seen.has(q.id) && q.a - now <= 6e5 && now - q.a < 6e4) ?? null : null
/** 지금 하는 중인 일정. 여섯 시간이 넘거나 「한가함」인 것은 회의로 보지 않는다 */
export const busy = (c, now) => c?.on ? c.L.find(q => !q.all && !q.free && q.a <= now && now < q.b && q.b - q.a <= 216e5) ?? null : null
/** 방금 끝난 일정 */
export const ended = (c, now, seen) => c?.on && !busy(c, now) ? c.L.find(q => !q.all && !q.free && !seen.has('e' + q.id) && now >= q.b && now - q.b < 3e5 && q.b - q.a >= 9e5 && q.b - q.a <= 216e5) ?? null : null
export function morning(c, now) { const T = c.L.filter(q => !q.all && q.a > now), A = c.L.filter(q => q.all); if (!c.L.length) return '오늘은 일정이 없어요. 느긋하게 가요'; if (!T.length) return A.length ? `오늘은 하루 일정이 ${A.length}개 있어요${A[0].t ? `. 「${A[0].t}」` : ''}` : ''; return `오늘 남은 일정이 ${T.length}개예요. ` + (T[0].t ? `${hm(T[0].a)}에 「${T[0].t}」 일정부터예요` : `첫 일정은 ${hm(T[0].a)}${/분$/.test(hm(T[0].a)) ? '이에요' : '예요'}`) }
export const soonSay = (q, now) => { const m = Math.ceil((q.a - now) / 6e4), n = q.t ? `「${q.t}」` : '일정'; return m <= 0 ? `${n} 시작할 시간이에요!` : `${m}분 뒤에 ${n}${q.t ? ' 일정이' : '이'} 있어요` }
