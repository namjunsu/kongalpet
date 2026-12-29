// 친구네 방에서 두 펫이 노는 모습. 진짜 그 친구가 꾸민 방(104x60)에 그린다. PC의 옆 창과 친구 화면이 같이 쓴다.
import { roomPic, RH, RW } from './room.js'
const load = new Map(), pic = (src, f) => { if (load.size > 300) load.clear(); let i = load.get(src); if (!i) { i = new Image(); i.src = src; load.set(src, i) } if (!i.complete) i.addEventListener('load', f, { once: true }); return i.complete && i.naturalWidth ? i : null }
export const HW = RW, HH = RH, HOME0 = { wall: 'plain', floor: 'wood', win: 'square', left: 'none', right: 'none', hang: 'frame', rug: 'round', edge: 'none', row: 'none' }
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
/** o: { me(얼굴, 다리, 꼬리), pal(얼굴, 다리, 꼬리), room, play, z, part() 얼마나 지났나 0~1, wx, label, idle(놀러 가지 않은 평소 모습) } */
export function house(o) {
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), z = o.z ?? 3; cv.width = RW; cv.height = RH; Object.assign(cv.style, { width: RW * z + 'px', height: RH * z + 'px', imageRendering: 'pixelated', display: 'block' }); cv.dataset.own = 1; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', o.label ?? '친구네 방')
  let t = 0, last = performance.now(), key = '', joy = 0; const again = () => { key = '' }, R = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h) }
  /** 발이 y에 닿게. flip은 마주 보게, up은 뛴 높이 */
  const put = (src, x, y, flip = 0, up = 0) => { const i = pic(src, again); if (!i) return; const w = i.naturalWidth, h = i.naturalHeight; R('#3a223040', x - 7 + (up > 1), y - 1, 14 - 2 * (up > 1), 2); g.save(); if (flip) { g.translate(x * 2, 0); g.scale(-1, 1) } g.drawImage(i, x - (w >> 1), y - h - up); g.restore() }
  /** 베개를 베고 옆으로 눕는다 */
  const lie = (src, x, y, flip) => { const i = pic(src, again); if (!i) return; const w = i.naturalWidth, h = i.naturalHeight; R('#3a223040', x - 9, y - 1, 20, 2); g.save(); g.translate(x, y); if (flip) g.scale(-1, 1); g.rotate(-Math.PI / 2); g.drawImage(i, 1 - 3, -(h >> 1), w, h); g.restore() }
  const steam = (x, y, s = 0) => { if (calm()) return; const q = (t * 2.4 + s | 0) % 5; if (q < 4) R('#FFFFFFB0', x + (q & 1), y - q, 1, 1) }, table = (x, y, w) => { R('#3a223030', x, y + 7, w, 1); R('#D99A5B', x, y, w, 2); R('#A5683F', x, y + 2, w, 2); R('#6b4030', x + 2, y + 4, 2, 4); R('#6b4030', x + w - 4, y + 4, 2, 4) }
  const say = (x, y, k) => { R('#3a2230', x - 5, y - 9, 11, 8); R('#FFF8E8', x - 4, y - 8, 9, 6); R('#3a2230', x - 1, y - 1, 2, 1); if (k === 'dot') for (let i = 0; i < 3; i++) R(i <= (t * 2 | 0) % 4 ? '#3a2230' : '#CDBBA0', x - 3 + i * 3, y - 5, 1, 1); if (k === 'mad') { R('#D8505C', x - 2, y - 7, 1, 4); R('#D8505C', x + 1, y - 7, 1, 4); R('#D8505C', x - 3, y - 6, 6, 1); R('#D8505C', x - 3, y - 4, 6, 1) } if (k === 'won') { R('#3E7CB1', x - 3, y - 6, 7, 1); for (const q of [-3, 0, 3]) R('#3E7CB1', x + q, y - 7, 1, 3); R('#3E7CB1', x - 2, y - 4, 1, 1); R('#3E7CB1', x + 2, y - 4, 1, 1) } if (k === 'heart') { R('#E05A78', x - 2, y - 7, 2, 1); R('#E05A78', x + 1, y - 7, 2, 1); R('#E05A78', x - 2, y - 6, 5, 1); R('#E05A78', x - 1, y - 5, 3, 1); R('#E05A78', x, y - 4, 1, 1) } }
  const SHOW = {
    none: () => { put(o.pal(joy > 0 ? 'happy' : t % 3.6 > 3.42 ? 'shut' : 'open', 0, (t * 1.5 | 0) % 2), 52, 54, 0, joy > .8 ? 3 : 0) },
    film: p => {
      const cut = Math.floor(t * 1.3), c = ['#8FCBEA', '#C9A6F0', '#FFE27A', '#8FCBEA', '#F29A8E', '#BFE0EE'][(cut * 7 + 3) % 6], hush = p > .72; g.globalAlpha = .34; R('#141428', 0, 0, RW, RH); g.globalAlpha = 1
      put(o.me(hush ? 'shut' : t % 4 > 3.8 ? 'shut' : 'open', 0, 0), 40, 51, 0, 0); put(o.pal(joy > 0 ? 'happy' : t % 3.1 > 2.95 ? 'shut' : 'open', 0, 0), 64, 51, 1, 0)
      g.globalAlpha = .13; for (let i = 0; i < 26; i++) R(c, 38 - i, 50 - i, 28 + i * 2, 1); g.globalAlpha = 1
      R('#F3EBDD', 49, 45, 7, 6); R('#D8505C', 50, 45, 1, 6); R('#D8505C', 52, 45, 1, 6); R('#D8505C', 54, 45, 1, 6); if (p < .5) { R('#FFF8E8', 49, 43, 7, 2); R('#FFE9A8', 51, 42, 2, 1) } if (!calm() && p < .5 && t % 2.2 < .5) R('#FFF8E8', 47 - (t % 2.2 * 8 | 0), 42 - (t % 2.2 * 6 | 0), 1, 1)
      R('#3a2230', 40, 51, 25, 1); R('#5B5F78', 40, 52, 25, 7); R('#767B96', 41, 53, 23, 1); R('#C9CCDA', 51, 55, 3, 2); R(c, 40, 51, 25, 1); R('#3a2230', 38, 59, 29, 1)
    },
    order: p => {
      const here = p > .74; put(o.me(here ? 'happy' : 'open', 0, (t * 2 | 0) % 2), 33, 52, 0, here && !calm() && (t * 3 | 0) % 2 ? 1 : 0); put(o.pal(here || joy > 0 ? 'happy' : t % 3 > 2.85 ? 'shut' : 'open', 0, (t * 1.4 | 0) % 2), 71, 52, 1, here && !calm() && (t * 3 + 1 | 0) % 2 ? 1 : 0); table(39, 49, 26)
      if (here) { R('#E8C48A', 44, 45, 16, 4); R('#C9975A', 44, 48, 16, 1); R('#F6C945', 46, 44, 12, 2); for (const q of [48, 52, 55]) R('#D8505C', q, 44, 1, 1); steam(47, 42); steam(55, 42, 2) }
      else { R('#3a2230', 48, 40, 8, 10); R('#FFF8E8', 49, 41, 6, 8); R('#8CC07C', 49, 41, 6, 3); R('#D8505C', 53, 42, 1, 1); R('#CDBBA0', 49, 46, 6, 1); R('#3E9BD0', 49, 46, Math.max(1, Math.round(p / .74 * 6)), 1); if (!calm()) { const x = 49 + (t * 2 | 0) % 5; R('#3a2230', x, 43, 1, 1) } }
    },
    bet: p => {
      const turn = (t / 2.2 | 0) % 2, end = p > .74; put(o.me(end ? 'open' : turn ? 'open' : t % 2.2 > 2 ? 'shut' : 'open', 0, 0), 33, 52, 0, !calm() && !turn && t % 2.2 < .3 ? 2 : 0); put(o.pal(joy > 0 ? 'happy' : 'open', 0, 0), 71, 52, 1, !calm() && turn && t % 2.2 < .3 ? 2 : 0); table(39, 49, 26); R('#3a2230', 43, 44, 18, 5); R('#F3D9A4', 44, 44, 16, 4)
      for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) R('#B9824E', 44 + i * 2, 44 + j * 2, 2, 2); const n = Math.min(12, 2 + (p * 14 | 0)); for (let i = 0; i < n; i++) { const a = i * 5 % 16, x = 44 + a % 8 * 2, y = 44 + (a >> 3) * 2; R(i % 2 ? '#D8505C' : '#3a2230', x, y - 1, 2, 2) } if (end && !calm()) for (const [x, s] of [[42, 0], [62, 1.4]]) R('#8FCBEA', x, 34 + ((t * 5 + s * 3 | 0) % 6), 1, 2)
      if (!end) say(turn ? 78 : 26, 28, 'dot')
    },
    loaf: p => {
      for (const [x, c, d, px] of [[11, '#7FA8C9', '#94BBD8', 13], [57, '#E58A7B', '#F0A396', 83]]) { R('#3a223033', x + 1, 58, 36, 1); R(c, x, 40, 36, 18); R(d, x, 40, 36, 2); R('#3a223022', x, 56, 36, 2); R('#E9DCBE', px, 43, 9, 13); R('#FFF8E8', px, 42, 9, 13) }
      const a = p > .5 || t % 5 > 4.7 ? 'shut' : 'open', b = joy > 0 ? 'happy' : t % 6 > 5.6 ? 'shut' : 'open'; lie(o.me(a, 0, 0), 28, 56, 0); lie(o.pal(b, 0, 0), 76, 56, 1); const lit = (t * .8 | 0) % 3; for (const [x, on] of [[43, a !== 'shut'], [59, 1]]) if (on) { R('#3a2230', x - 1, 40, 4, 6); R(['#BFE0EE', '#FFE9A8', '#F4C6D4'][(lit + x) % 3], x, 41, 2, 4) } if (a === 'shut' && !calm()) { const q = t * 1.2 % 4 | 0; R('#FFF8E8', 24 + q, 33 - q * 2, 3, 1); R('#FFF8E8', 25 + q, 34 - q * 2, 1, 1); R('#FFF8E8', 24 + q, 35 - q * 2, 3, 1) }
    },
    tidy: p => {
      const box = (x, y, w, h) => { R('#3a2230', x - 1, y - h - 1, w + 2, h + 2); R('#D9A566', x, y - h, w, h); R('#C08A4C', x, y - 2, w, 2); R('#F3EBDD', x + (w >> 1) - 1, y - h, 2, h) }, left = 3 - Math.min(3, p * 3.4 | 0); for (let i = 0; i < 3 - left; i++) box(86 + (i % 2), 56 - i * 9, 11, 7); for (let i = 0; i < left; i++) box(8 + i % 2, 56 - i * 9, 11, 7)
      const q = t % 9 / 9, go = q < .5, x = Math.round(go ? 28 + q * 2 * 46 : 74 - (q - .5) * 2 * 46), leg = calm() ? 0 : 1 + (t * 6 | 0) % 2; put(o.pal(joy > 0 ? 'happy' : 'open', 0, 0), 52, 50, 0, 0); { const s = (t * 4 | 0) % 2; R('#6b4030', 60 + s, 38, 1, 13); R('#F6C945', 58 + s * 2, 49, 5, 3); if (!calm()) for (let i = 0; i < 3; i++) R('#FFF8E8B0', 65 + (t * 6 + i * 3 | 0) % 7, 50 - (t * 3 + i * 2 | 0) % 4, 1, 1) } put(o.me('open', leg, 0), x, 57, go ? 0 : 1, 0); if (go) box(x - 5, 35, 11, 6)
    },
    talk: p => {
      const loud = (t / 1.7 | 0) % 5, nod = !calm() && t % 2.6 < .3; put(o.me(t % 3.3 > 3.1 ? 'shut' : 'open', 0, 0), 33, 52 + (nod ? 1 : 0), 0, 0); put(o.pal(joy > 0 || p > .9 ? 'happy' : loud === 2 ? 'shut' : 'open', 0, (t * 4 | 0) % 2), 71, 52, 1, !calm() && loud === 1 && (t * 5 | 0) % 2 ? 1 : 0); table(39, 49, 26); for (const x of [43, 56]) { R('#FFF8E8', x, 45, 5, 4); R('#E5CFA5', x, 48, 5, 1); R('#FFF8E8', x + 5, 46, 1, 2) } steam(45, 43); steam(58, 43, 2); R('#F0943C', 50, 46, 3, 3); R('#5FA05A', 51, 45, 1, 1); say(81, 28, p > .85 ? 'heart' : ['dot', 'mad', 'dot', 'won', 'dot'][loud])
    }
  }
  const paint = () => { const k = (t * 10 | 0) + '|' + (o.part?.() ?? 0).toFixed(2) + (joy > 0); if (k === key) return; key = k; g.imageSmoothingEnabled = false; const r = pic(roomPic({ ...HOME0, ...o.room }, Date.now(), 0, o.wx ?? null), again); if (r) g.drawImage(r, 0, 0); else R('#F6E3C0', 0, 0, RW, RH); (SHOW[o.play] ?? SHOW.none)(o.part?.() ?? 0) }
  cv.joy = () => { joy = 1.4 }; const step = () => { if (!cv.isConnected) return; const n = performance.now(), d = Math.min(.3, (n - last) / 1e3); last = n; t += d; joy -= d; if (!document.hidden) paint(); setTimeout(step, 110) }; cv.at = v => { t = v; key = ''; paint() }; requestAnimationFrame(step); return cv
}
