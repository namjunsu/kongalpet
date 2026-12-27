// 물수제비: 돌이 물에 닿는 순간 「통!」을 누르면 한 번 더 튄다. 튈수록 빨라진다. 세 번 던지고 가장 잘한 것만 센다
export const HOP = i => Math.max(.44, 1 - i * .06), WIN = i => Math.max(.12, .2 - i * .008)
/** o: { el, at, art, z, x 펫 자리, dir 던지는 쪽, W 화면 너비, sfx, splash(x), toss() 던질 때, done(가장 많이 튄 수) } → { e, end } */
export function skip(o) {
  const { z } = o, water = 9 * z, from = o.x + o.dir * 9 * z, room = Math.max(60 * z, (o.dir > 0 ? o.W - from : from) - 4 * z), img = k => { const i = new Image(); i.src = o.art(k); i.onload = () => { i.style.width = i.naturalWidth * z + 'px' }; return i }
  const stone = o.el('div', 'skst'), ring = o.el('div', 'skring'), b = o.el('button', 'hit'), num = o.el('div', 'skn'); b.id = 'tong'; b.type = 'button'; b.textContent = '통!'; stone.append(img('flat')); ring.append(img('ring')); stone.hidden = ring.hidden = true
  o.at(b, Math.max(46, Math.min(o.W - 46, o.x)), 24 * z); o.at(num, Math.max(46, Math.min(o.W - 46, o.x)), 24 * z + 62)
  let throws = 0, best = 0, any = 0, hop = 0, t = 0, was = 0, hit = 0, miss = 0, mode = 'wait', over = 0, raf = 0
  const px = i => from + o.dir * room * .17 * (1 - .87 ** i) / .13, say = s => { num.textContent = s }
  const toss = () => { hop = 0; t = 0; hit = miss = 0; mode = 'fly'; stone.hidden = ring.hidden = false; throws++; say(`${throws} / 3`); o.toss?.() }
  const end = () => { if (over) return; over = 1; cancelAnimationFrame(raf); for (const e of [stone, ring, b, num]) e.remove(); o.done(best) }
  const rest = () => { mode = 'rest'; t = 0; stone.hidden = ring.hidden = true; best = Math.max(best, hop); say(hop ? `${hop}번!` : '퐁당!') }
  b.onpointerdown = e => { e.preventDefault(); if (mode !== 'fly' || hit || miss) return; any = 1; const d = t - HOP(hop); if (Math.abs(d) <= WIN(hop)) { hit = 1; b.classList.add('ok') } else { miss = 1; say('조금 빨랐어요') } }
  const frame = n => {
    if (over) return; raf = requestAnimationFrame(frame); const dt = Math.min(.05, (n - (was || n)) / 1000); was = n; t += dt
    if (mode === 'wait') { if (t > .7) toss(); return } if (mode === 'rest') { if (t > 1.2) { if (throws > 2 || !any) end(); else { any = 0; toss() } } return }
    const T = HOP(hop), a = hop ? px(hop) : from - o.dir * 5 * z, c = px(hop + 1), u = Math.min(1, t / T), h = (hop ? Math.max(4, 13 - hop * .8) : 9) * z, y = water + Math.sin(u * Math.PI) * h + (hop ? 0 : (1 - u) * 5 * z)
    o.at(stone, a + (c - a) * u - 7 * z, y - (t > T ? Math.min(1, (t - T) / WIN(hop)) * 3 * z : 0)); o.at(ring, c - 8 * z, water - 2 * z); ring.style.scale = (1 + Math.max(0, 1 - u) * 1.6).toFixed(2); ring.style.opacity = u < .25 ? u * 4 : 1; b.dataset.d = Math.round((t - T) * 1000)
    if (t < T) return; if (hit) { hop++; o.sfx('pok'); o.splash(c, 0); b.classList.remove('ok'); say(`${hop}번`); t = 0; hit = miss = 0; if (o.dir > 0 ? c > o.W - 3 * z : c < 3 * z) rest() } else if (miss || t > T + WIN(hop)) { o.splash(c, 1); rest() }
  }
  raf = requestAnimationFrame(frame); return { e: b, end }
}
