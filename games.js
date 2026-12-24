// 펫과 하는 마우스 놀이 두 가지. 규칙(Catch, Toss)은 화면과 떼어 놓아 시험할 수 있다. 한 판 40초, 져도 잃는 것이 없다
import { SCENES } from './scenes.js'
import { bake, finds } from './art.js'
export const W = 200, H = 130, FLOOR = 122, LONG = 40
const lerp = (a, b, k) => a + (b - a) * Math.min(1, Math.max(0, k)), clamp = (v, a, b) => Math.max(a, Math.min(b, v))
/** 도토리 받기: 펫이 마우스를 따라 뛰며 받는다. 밤송이에 맞으면 잠깐 어질어질. 뒤로 갈수록 빨라진다 */
export class Catch {
  constructor(rnd = Math.random) { Object.assign(this, { rnd, t: 0, x: W / 2, dir: 1, run: 0, n: 0, c: 0, top: 0, dizzy: 0, L: [], next: .5, ev: [] }) }
  step(dt, to) {
    this.t += dt; const k = this.t / LONG; this.dizzy = Math.max(0, this.dizzy - dt); this.run = 0
    if (!this.dizzy) { const d = clamp(to, 11, W - 11) - this.x, m = 230 * dt; if (Math.abs(d) > 1) { this.dir = d > 0 ? 1 : -1; this.run = 1 } this.x += clamp(d, -m, m) }
    if ((this.next -= dt) <= 0 && this.t < LONG - 1.5) { this.next = lerp(.8, .36, k) * (.8 + this.rnd() * .4); const r = this.rnd(), kind = this.t > 4 && r < lerp(.14, .28, k) ? 'burr' : r > .93 ? 'star' : 'nut'; this.L.push({ k: kind, x: 12 + this.rnd() * (W - 24), y: -8, v: lerp(46, 92, k) * (.85 + this.rnd() * .3), r: this.rnd() * 6 }) }
    for (const q of this.L) { q.y += q.v * dt; if (q.y > FLOOR - 26 && q.y < FLOOR - 6 && Math.abs(q.x - this.x) < (q.k === 'burr' ? 9 : 14)) { q.off = 1; if (q.k === 'burr') { this.c = 0; this.dizzy = .9; this.ev.push({ k: 'ouch', x: q.x, y: q.y }) } else { this.c++; this.top = Math.max(this.top, this.c); const a = (q.k === 'star' ? 3 : 1) + Math.min(2, this.c / 8 | 0); this.n += a; this.ev.push({ k: q.k, a, c: this.c, x: q.x, y: q.y }) } } else if (q.y > FLOOR) { q.off = 1; if (q.k !== 'burr') { this.c = 0; this.ev.push({ k: 'miss', x: q.x, y: FLOOR }) } } }
    this.L = this.L.filter(q => !q.off); return this.t < LONG
  }
}
export const FROM = [26, 96], PULL = 38, G = 300, POW = 7.4
/** 당긴 만큼 반대쪽으로 날아간다 */
export const shot = (dx, dy) => { const d = Math.hypot(dx, dy), k = d > PULL ? PULL / d : 1; return { vx: -dx * k * POW, vy: -dy * k * POW, d: d * k } }
/** 바구니에 쏙: 바구니를 인 펫이 돌아다니고, 새총처럼 당겼다 놓아 던져 넣는다 */
export class Toss {
  constructor(rnd = Math.random) { Object.assign(this, { rnd, t: 0, x: 130, dir: 1, run: 1, n: 0, c: 0, top: 0, L: [], cool: 0, shots: 0, hits: 0, turn: 2, ev: [] }) }
  get gold() { return this.shots % 6 === 5 }
  fire(dx, dy) { const s = shot(dx, dy); if (this.cool > 0 || s.d < 6 || this.t >= LONG) return false; this.L.push({ x: FROM[0], y: FROM[1], vx: s.vx, vy: s.vy, gold: this.gold, r: 0 }); this.shots++; this.cool = .35; return true }
  step(dt) {
    this.t += dt; this.cool = Math.max(0, this.cool - dt); const v = lerp(12, 44, this.t / LONG); if ((this.turn -= dt) <= 0) { this.turn = 2 + this.rnd() * 2.5; if (this.rnd() < .5) this.dir = -this.dir } this.x += this.dir * v * dt; if (this.x > W - 16) { this.x = W - 16; this.dir = -1 } if (this.x < 78) { this.x = 78; this.dir = 1 }
    const rim = FLOOR - 23; for (const q of this.L) { const y0 = q.y; q.vy += G * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.r += dt * 6; if (q.vy > 0 && y0 <= rim && q.y > rim && Math.abs(q.x - this.x) < 14) { q.off = 1; this.c++; this.hits++; this.top = Math.max(this.top, this.c); const a = (q.gold ? 3 : 1) + Math.min(2, this.c / 3 | 0); this.n += a; this.ev.push({ k: q.gold ? 'star' : 'nut', a, c: this.c, x: q.x, y: rim }) } else if (q.y > FLOOR || q.x > W + 20 || q.x < -20) { q.off = 1; this.c = 0; this.ev.push({ k: 'miss', x: clamp(q.x, 6, W - 6), y: FLOOR }) } }
    this.L = this.L.filter(q => !q.off); return this.t < LONG
  }
}
const NUT = ['....oo....', '...oTTo...', '.ooTTTToo.', 'oTTtTTtTTo', 'oooooooooo', '.oNnnnnno.', '.oNnnnnno.', '..onnnno..', '...onno...', '....oo....'], INK = { o: '#3a2230' }
let art = null; const paint = () => art ??= Promise.all(Object.entries({ nut: bake(NUT, { ...INK, T: '#A9713F', t: '#7E4F2B', n: '#D9A05B', N: '#F2CD8C' }), gold: bake(NUT, { ...INK, T: '#F2A33A', t: '#C46F1C', n: '#FFDB6B', N: '#FFF6C9' }), star: finds.starcandy,
  burr: bake(['..o..o..o..', '.o.oo.oo.o.', '..ogGgGgo..', 'oogGgGgGgoo', '.oGgGgGgGo.', 'oogGgwgGgoo', '.oGgGgGgGo.', 'oogGgGgGgoo', '..ogGgGgo..', '.o.oo.oo.o.', '..o..o..o..'], { ...INK, g: '#7f9a4a', G: '#5d7533', w: '#c9d98f' }),
  basket: bake(['oooooooooooooooooooooo', 'obBbBbBbBbBbBbBbBbBbBo', 'oooooooooooooooooooooo', '.oBbBbBbBbBbBbBbBbBbo.', '.obBbBbBbBbBbBbBbBbBo.', '..oBbBbBbBbBbBbBbBbo..', '..oooooooooooooooooo..'], { ...INK, b: '#C98A4B', B: '#E8B36E' }) }).map(async ([k, s]) => [k, await load(s)])).then(l => Object.fromEntries(l))
const load = s => new Promise((r, x) => { const i = new Image(); i.onload = () => r(i); i.onerror = x; i.src = s })
/** o: { me(표정, 걸음, 꼬리) → 그림 주소, snd(이름) }. done(점수, 최고 연속). 멈추는 함수를 돌려준다 */
export function arcade(k, box, done, o) {
  const dark = (h => h >= 18 || h < 6)(new Date().getHours()), still = matchMedia('(prefers-reduced-motion: reduce)').matches; box.className = 'game arc'; const cv = document.createElement('canvas'), g = cv.getContext('2d'), tip = document.createElement('p'); cv.width = W; cv.height = H; cv.tabIndex = 0; cv.setAttribute('role', 'img'); cv.ariaLabel = k === 'catch' ? '도토리 받기 놀이' : '바구니에 쏙 놀이'; tip.className = 'sub'; tip.textContent = k === 'catch' ? '마우스를 좌우로 움직이면 따라 뛰어요. 뾰족한 밤송이는 피해요. 다른 창으로 가리면 잠깐 멈춰요' : '화면을 꾹 누르고 뒤로 당겼다가 놓으면 날아가요. 금빛 도토리는 3점'; box.replaceChildren(cv, tip)
  const m = k === 'catch' ? new Catch() : new Toss(); let live = true, raf = 0, last = 0, wait = 1.6, A = null, bg = null, sky = '#8ec9e8', to = W / 2, pull = null, F = [], shake = 0, joy = 0; const pets = {}, face = (f, s, w) => { const u = o.me(f, s, w); const i = pets[u] ??= Object.assign(new Image(), { src: u }); return i.complete && i.naturalWidth ? i : null }
  const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H] }, move = e => { const [x, y] = at(e); to = x; if (pull) { pull.x = x; pull.y = y } }, held = {}
  // 놀이판 밖으로 나가도 따라온다
  const down = e => { if (e.button) return; e.preventDefault(); cv.focus({ preventScroll: true }); move(e); if (k === 'toss') { const [x, y] = at(e); pull = { sx: x, sy: y, x, y } } }, up = e => { if (!pull) return; move(e); const p = pull; pull = null; if (wait <= 0 && m.fire(p.x - p.sx, p.y - p.sy)) o.snd('lift') }, key = e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { held[e.key] = e.type === 'keydown'; e.preventDefault() } }, gone = () => { pull = null }
  cv.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', gone); cv.addEventListener('keydown', key); cv.addEventListener('keyup', key)
  const stop = () => { live = false; cancelAnimationFrame(raf); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', gone) }
  const put = (i, x, y, r = 0) => { if (!i) return; g.save(); g.translate(Math.round(x), Math.round(y)); if (r) g.rotate(Math.round(r * 2) / 2 * Math.PI / 2); g.drawImage(i, -(i.width >> 1), -(i.height >> 1)); g.restore() }
  const word = (t, x, y, c = '#fff', s = 10, a = 'center') => { g.font = `${s}px Galmuri, sans-serif`; g.textAlign = a; g.lineWidth = 3; g.strokeStyle = '#3a2230'; g.lineJoin = 'round'; g.strokeText(t, x, y); g.fillStyle = c; g.fillText(t, x, y) }
  function draw(t) {
    g.imageSmoothingEnabled = false; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = sky; g.fillRect(0, 0, W, H); if (shake > 0 && !still) g.translate(Math.random() * 4 - 2 | 0, Math.random() * 3 - 1 | 0); if (bg) g.drawImage(bg, 0, H - 88)
    const f = m.dizzy > 0 ? 'shut' : joy > 0 ? 'happy' : 'open', p = face(f, m.run ? 1 + (t / 130 | 0) % 2 : 0, joy > 0 ? (t / 140 | 0) % 2 : 0), hop = joy > 0 && k === 'catch' ? 3 : 0
    g.fillStyle = 'rgba(58,34,48,.25)'; g.fillRect(Math.round(m.x) - 9, FLOOR - 1, 18, 2)
    if (p) { g.save(); g.translate(Math.round(m.x), FLOOR - hop); g.scale(m.dir, 1); if (m.dizzy > 0) g.rotate(Math.sin(t / 70) * .12); g.drawImage(p, -(p.width >> 1), -p.height); g.restore() }
    if (k === 'toss') put(A.basket, m.x, FLOOR - 19 - (m.run ? (t / 130 | 0) % 2 : 0))
    for (const q of m.L) put(k === 'toss' ? q.gold ? A.gold : A.nut : A[q.k], q.x, q.y, q.k === 'star' ? 0 : q.r + (k === 'catch' ? q.y / 26 : 0))
    if (k === 'toss') { let ox = 0, oy = 0; if (pull) { const s = shot(pull.x - pull.sx, pull.y - pull.sy); ox = -s.vx / POW; oy = -s.vy / POW; if (s.d >= 6) for (let i = 1; i < 9; i++) { const q = i * .055; g.fillStyle = `rgba(255,255,255,${1 - i / 11})`; g.fillRect(Math.round(FROM[0] + s.vx * q) - 1, Math.round(FROM[1] + s.vy * q + G * q * q / 2) - 1, 2, 2) } } g.fillStyle = '#6b4226'; g.fillRect(FROM[0] - 2, FROM[1] + 6, 4, FLOOR - FROM[1] - 6); g.fillRect(FROM[0] - 8, FROM[1] - 4, 3, 11); g.fillRect(FROM[0] + 5, FROM[1] - 4, 3, 11); g.fillRect(FROM[0] - 8, FROM[1] + 5, 16, 3); const nx = FROM[0] + ox, ny = FROM[1] + oy; g.strokeStyle = '#d9483b'; g.lineWidth = 2; g.beginPath(); g.moveTo(FROM[0] - 6, FROM[1] - 3); g.lineTo(nx, ny); g.lineTo(FROM[0] + 7, FROM[1] - 3); g.stroke(); if (!m.cool && m.t < LONG) put(m.gold ? A.gold : A.nut, nx, ny) }
    for (const q of F) word(q.t, q.x, q.y - q.a * 16, q.c, q.s); g.setTransform(1, 0, 0, 1, 0, 0)
    g.fillStyle = '#3a2230'; g.fillRect(0, 0, W, 4); g.fillStyle = m.t > LONG - 8 ? '#e2574c' : '#FFC93C'; g.fillRect(0, 0, Math.round(W * Math.max(0, 1 - m.t / LONG)), 3); word(`${m.n}점`, 6, 17, '#fff', 10, 'left'); if (m.c > 2) word(`${m.c}번 연속`, W - 6, 17, '#FFE28A', 10, 'right'); if (wait > 0) word(wait > .5 ? '준비' : '시작!', W / 2, 60, '#FFE28A', 20)
  }
  const loop = t => {
    if (!live) return; if (!cv.isConnected) return stop(); const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; shake -= dt; joy -= dt; if (held.ArrowLeft) to = m.x - 40; if (held.ArrowRight) to = m.x + 40
    let on = true; if (wait > 0) { const w0 = wait; wait -= dt; if (w0 > .5 && wait <= .5) o.snd('lift') } else on = m.step(dt, to); for (const e of m.ev.splice(0)) { if (e.k === 'ouch') { shake = .25; o.snd('bonk'); F.push({ t: '아야!', x: e.x, y: e.y, a: 0, c: '#FFB3A7', s: 10 }) } else if (e.k === 'miss') { if (k === 'toss') F.push({ t: '아깝다', x: clamp(e.x, 20, W - 20), y: e.y - 4, a: 0, c: '#dfe6f2', s: 10 }) } else { joy = .35; o.snd(e.k === 'star' ? 'coin' : e.c % 8 === 0 ? 'win' : 'pop'); F.push({ t: `+${e.a}`, x: e.x, y: e.y - 6, a: 0, c: e.a > 1 ? '#FFE28A' : '#fff', s: 10 }) } }
    for (const q of F) q.a += dt * 1.4; F = F.filter(q => q.a < 1); draw(t); cv.dataset.s = JSON.stringify({ x: m.x | 0, n: m.n, t: +m.t.toFixed(1), w: wait > 0 ? 1 : 0 }); if (!on) { stop(); return done(m.n, m.top) } raf = requestAnimationFrame(loop)
  }
  Promise.all([paint(), load(SCENES[(k === 'catch' ? 'field-' : 'yard-') + (k === 'catch' ? dark ? 'night' : 'day' : dark ? 'dusk' : 'day')])]).then(([a, b]) => { if (!live) return; A = a; bg = b; const c = document.createElement('canvas'); c.width = c.height = 1; const q = c.getContext('2d'); q.drawImage(b, 0, 0, 1, 1, 0, 0, 1, 1); try { sky = `rgb(${[...q.getImageData(0, 0, 1, 1).data].slice(0, 3)})` } catch {} raf = requestAnimationFrame(loop) }); return stop
}
