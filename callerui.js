// 찾아온 손님을 띠 위에서 걷게 한다. 펫의 움직임과 따로 돌아서, 펫을 들어 올려도 손님은 그대로 있다
import { FLOAT, LOOKS, SLIDE } from './callerart.js'
/** o: el, at, z, src(장) 그림, c 카드, px() 펫 자리, W() 너비, floor() 바닥, calm() 움직임 줄이기, stop() 그만둘 때, on(때) 'come'·'near'·'pat'·'bye'·'end' */
export function callerWalk(o) {
  const { c, z } = o, e = o.el('div', 'hit clr'), i = new Image(), slide = SLIDE.includes(c.p), fly = FLOAT.includes(c.p), look = LOOKS[c.p] ?? 0; i.alt = c.n; i.draggable = false; e.append(i); i.src = o.src(0); i.onload = () => { i.style.width = i.naturalWidth * z + 'px'; const v = i.naturalWidth * z; if (st === 'come' && t < .5) x += side * (v - w) / 2; w = v; far ||= Math.abs(x - o.px()) }
  let far = 0, w = 24 * z, side = o.px() < o.W() / 2 ? 1 : -1, x = side > 0 ? o.W() + w : -w, st = 'come', t = 0, n = 0, hop = 0, met = 0, last = performance.now(), done = 0, pats = 0
  const face = d => { i.style.scale = look && look !== d ? '-1 1' : '1 1' }, end = ok => { if (done) return; done = 1; e.remove(); o.on('end', { met: ok || met, x, pats }) }
  const spot = () => { const g = 12 * z + w / 2, p = o.px(), W = o.W(), r = p + side * g, m = w / 2 + 2; return r > W - m || r < m ? Math.max(m, Math.min(W - m, p - side * g)) : r }
  const step = (to, dt) => { const d = to - x, v = Math.max(c.v * z, far / (c.v < 15 ? 15 : 8)) * dt; face(d < 0 ? -1 : 1); if (Math.abs(d) <= v) { x = to; return 1 } x += Math.sign(d) * v; n += dt * c.v / 7; return 0 }
  e.onclick = ev => { ev.stopPropagation(); if (hop || st === 'bye') return; hop = .001; pats++; o.on('pat', { x, w, pats }) }
  const goal = { x: 0 }; const frame = () => {
    if (done) return; const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; if (o.stop()) return end(0); t += dt; let move = 0
    if (st === 'come') { goal.x = spot(); move = 1; if (step(goal.x, dt)) { st = 'near'; t = 0; met = 1; face(o.px() < x ? -1 : 1); o.on('near', { x, w }) } else if (t > 60) end(0) }
    else if (st === 'near') { if (t > 19) { st = 'bye'; t = 0; side = x < o.W() / 2 ? -1 : 1; far = side > 0 ? o.W() - x : x; o.on('bye', { x, w }) } }
    else { move = 1; if (step(side > 0 ? o.W() + w : -w, dt)) return end(1) }
    if (hop) { hop += dt * 2.6; if (hop >= 1) hop = 0 }
    const calm = o.calm(), y = (fly ? 9 * z + (calm ? 0 : Math.sin(now / 320) * 2 * z) : 0) + (move && !slide && !fly && !calm ? Math.abs(Math.sin(n * Math.PI)) * 2 * z : 0) + (hop ? Math.sin(hop * Math.PI) * 6 * z : 0), u = o.src(calm ? 0 : move || st === 'near' && t % 5 < 1.2 ? now / 260 | 0 : 0); if (i.getAttribute('src') !== u) i.src = u
    o.at(e, x - w / 2, o.floor() + y); requestAnimationFrame(frame)
  }
  o.at(e, x - w / 2, o.floor()); o.on('come', { x }); requestAnimationFrame(frame)
  return { e, end, get x() { return x }, get w() { return w }, get st() { return st } }
}
