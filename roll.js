// 데굴데굴 규칙: 같은 것 둘이 닿으면 하나로 커진다. 시간 제한이 없고, 바구니가 넘치면 끝난다. 화면(rollui.js)과 떼어 놓아 시험할 수 있다
export const BW = 112, BH = 152, LINE = 16, HIGH = 2, HOLD = 2.2
/** 작은 것부터. 이름과 반지름(점). 차례를 바꾸지 않는다(이어하기 저장이 번호로 적힌다) */
export const BALL = [['콩', 4], ['앵두', 5.5], ['도토리', 7], ['밤', 8.5], ['귤', 10.5], ['감', 13], ['사과', 15.5], ['호빵', 18.2], ['호박', 21], ['보름달', 24], ['내 펫', 27.5]], TOP = BALL.length - 1, STAR = 99
export const rad = k => k === STAR ? 6.5 : BALL[k][1], scoreOf = k => (k + 1) * (k + 2) / 2
const G = 330, SUB = 4, clamp = (v, a, b) => Math.max(a, Math.min(b, v))
export const newRoll = (rnd = Math.random) => { const s = { rnd, B: [], n: 0, x: BW / 2, cool: 0, id: 1, ev: [], c: 0, ct: 0, top: 0, big: 0, shake: 1, meter: 0, over: 0, warn: 0, t: 0, still: 0, drops: 0, L: [] }; s.now = pickNext(s); s.next = pickNext(s); return s }
const pickNext = s => { const r = s.rnd(); return s.drops < 3 ? r * 3 | 0 : r < .26 ? 0 : r < .5 ? 1 : r < .72 ? 2 : r < .88 ? 3 : 4 }
/** 들고 있는 것을 놓는다 */
export function drop(s, x = s.x) { if (s.over || s.cool > 0) return 0; const r = rad(s.now); s.x = clamp(x, r + .5, BW - r - .5); s.B.push({ id: s.id++, k: s.now, x: s.x, y: HIGH, px: s.x, py: HIGH, a: 0, w: 0, t: 0 }); s.ev.push(['drop', s.now]); s.drops++; s.now = s.next; s.next = s.L.shift() ?? pickNext(s); s.cool = .42; s.still = 0; return 1 }
/** 흔들기: 펫이 바구니를 툭툭 친다. 점수가 쌓이면 하나씩 생기고 셋까지 모인다 */
export function shake(s) { if (s.over || s.shake < 1) return 0; s.shake--; s.ev.push(['shake']); const d = s.rnd() < .5 ? -1 : 1; for (const b of s.B) { b.vx = (b.vx ?? 0) + (d * 46 + (s.rnd() - .5) * 90); b.vy = (b.vy ?? 0) - 70 - s.rnd() * 70 } s.still = 0; return 1 }
const need = s => 150 + 40 * Math.min(10, s.big)
function gain(s, a, b) { s.n += a; s.meter += a; if (s.meter >= need(s)) { s.meter -= need(s); s.big++; if (s.shake < 3) { s.shake++; s.ev.push(['charge', b.x, b.y]) } } }
function merge(s, a, b) {
  const st = a.k === STAR || b.k === STAR, k = a.k === STAR ? b.k : a.k; a.off = b.off = 1; const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2; s.c = s.ct > 0 ? s.c + 1 : 1; s.ct = 1.1; s.top = Math.max(s.top, s.c)
  const mul = 1 + Math.min(6, s.c - 1) * .25
  if (k === STAR || k === TOP) { const g = k === TOP ? 500 : 30; gain(s, Math.round(g * mul), { x, y }); s.ev.push(['pop', k, x, y, Math.round(g * mul), s.c]); return }
  const n = { id: s.id++, k: k + 1, x, y, px: x, py: y, vx: ((a.vx ?? 0) + (b.vx ?? 0)) / 2, vy: ((a.vy ?? 0) + (b.vy ?? 0)) / 2, a: a.a, w: 0, t: .3, grow: 0 }; s.B.push(n); const g = Math.round(scoreOf(k + 1) * mul); gain(s, g, n); s.ev.push(['merge', k + 1, x, y, g, s.c, st ? 1 : 0]); if (s.c === 4 && s.L.length < 1) { s.L.push(STAR); s.ev.push(['gift']) }
}
const size = b => rad(b.k) * (b.grow < 1 ? .72 + .28 * b.grow : 1)
/** 한 걸음. 다 멈추면 계산도 쉰다(PC에 켜 둔 채 일해도 가볍게) */
export function step(s, dt) {
  if (s.over) return 0; s.cool = Math.max(0, s.cool - dt); s.t += dt; if ((s.ct -= dt) <= 0) s.c = 0; if (s.still > 1.6 && !s.warn) return 0; /* 줄 위에 걸쳤는지(1.1초) 본 다음에 쉰다 */ const h = dt / SUB; let mv = 0
  for (let q = 0; q < SUB; q++) {
    for (const b of s.B) { b.vx = (b.vx ?? 0) * (1 - .5 * h); b.vy = (b.vy ?? 0) + G * h; const v = Math.hypot(b.vx, b.vy); if (v > 420) { b.vx *= 420 / v; b.vy *= 420 / v } b.px = b.x; b.py = b.y; b.x += b.vx * h; b.y += b.vy * h; b.a += b.w * h; b.t += h; if (b.grow < 1) b.grow = Math.min(1, b.grow + h * 7) }
    for (let it = 0; it < 4; it++) {
      for (let i = 0; i < s.B.length; i++) { const a = s.B[i]; if (a.off) continue; for (let j = i + 1; j < s.B.length; j++) { const b = s.B[j]; if (b.off) continue; const dx = b.x - a.x, dy = b.y - a.y, ra = size(a), rb = size(b), R = ra + rb; if (Math.abs(dx) > R + .4 || Math.abs(dy) > R + .4) continue; const d = Math.hypot(dx, dy) || .01; if (d > R + .35) continue; if (a.k === b.k || a.k === STAR || b.k === STAR) { merge(s, a, b); break } if (d >= R) continue; const ma = ra * ra, mb = rb * rb, p = (R - d) / d * .9, ka = mb / (ma + mb), kb = ma / (ma + mb); a.x -= dx * p * ka; a.y -= dy * p * ka; b.x += dx * p * kb; b.y += dy * p * kb; const tx = -dy / d, ty = dx / d, rv = (b.x - b.px - a.x + a.px) * tx + (b.y - b.py - a.y + a.py) * ty, f = clamp(rv, -.35 * (R - d) - .004, .35 * (R - d) + .004) * .5; a.x += tx * f * ka; a.y += ty * f * ka; b.x -= tx * f * kb; b.y -= ty * f * kb } }
      s.B = s.B.filter(b => !b.off)
      for (const b of s.B) { const r = size(b); if (b.x < r) b.x = r; if (b.x > BW - r) b.x = BW - r; if (b.y < 4 - r) b.y = 4 - r; if (b.y > BH - r) { b.y = BH - r; b.x -= (b.x - b.px) * .06; b.floor = 1 } }
    }
    for (const b of s.B) { const vy0 = b.vy; b.vx = (b.x - b.px) / h; b.vy = (b.y - b.py) / h; if (vy0 > 60 && b.vy < vy0 * .3) { if (vy0 > 110 && b.t > .1 && !b.hit) { s.ev.push(['thud', b.k, b.x, b.y, vy0]); b.hit = 1 } b.vy = Math.min(b.vy, -vy0 * .12) } const v = Math.hypot(b.vx, b.vy); if (v < 2.2) { b.vx *= .82; b.vy *= .82 } b.w += (b.vx / size(b) - b.w) * .18; if (v < 1.2) b.w *= .7; mv = Math.max(mv, v) }
  }
  s.still = mv < 3 ? s.still + dt : 0
  // 줄 위에 오래 걸쳐 있으면 끝
  let hot = 0; for (const b of s.B) { b.up = b.y - size(b) < LINE && b.t > 1.1 ? (b.up ?? 0) + dt : 0; hot = Math.max(hot, b.up) } s.warn = hot; if (hot > HOLD) { s.over = 1; s.ev.push(['over']) } return 1
}
/** 이어하기: 저장과 되살리기. 이상한 값은 버린다 */
export const pack = s => ({ v: 1, n: s.n, now: s.now, next: s.next, L: s.L, shake: s.shake, meter: s.meter, big: s.big, top: s.top, drops: s.drops, B: s.B.map(b => [b.k, +b.x.toFixed(1), +b.y.toFixed(1), +b.a.toFixed(2)]) })
export function unpack(o, rnd = Math.random) {
  const ok = (k, m) => Number.isInteger(k) && (k >= 0 && k <= m || k === STAR), num = (v, m) => Number.isFinite(v) && v > 0 ? Math.min(m, Math.floor(v)) : 0; if (o?.v !== 1 || !Array.isArray(o.B) || !o.B.length || o.B.length > 90 || !ok(o.now, 4) || !ok(o.next, 4)) return null
  const s = newRoll(rnd); Object.assign(s, { n: num(o.n, 99999), now: o.now, next: o.next, L: (Array.isArray(o.L) ? o.L : []).filter(k => k === STAR).slice(0, 1), shake: num(o.shake, 3), meter: num(o.meter, 900), big: num(o.big, 999), top: num(o.top, 99), drops: num(o.drops, 9999) })
  for (const q of o.B) { if (!Array.isArray(q)) return null; const [k, x, y, a] = q; if (!ok(k, TOP) || ![x, y, a].every(Number.isFinite)) return null; const r = rad(k), X = clamp(x, r, BW - r), Y = clamp(y, -20, BH - r); s.B.push({ id: s.id++, k, x: X, y: Y, px: X, py: Y, vx: 0, vy: 0, a, w: 0, t: 0 }) } return s
}
