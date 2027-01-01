// 펫 방 안에서 움직이는 펫 (PC). 도트 한 칸 크기는 방과 펫이 같고, 화면이 펫을 따라 옆으로 움직인다
import { finds } from './art.js'; import { looks } from './look.js'; import { isNight } from './more.js'; import { beamAt, roomPic, RW } from './room.js'
const VH = 60, OY = 0, IM = new Map(), HEART = ['.o.o.', 'ohoho', 'ohhho', '.oho.', '..o..'], ZED = ['zzz', '.z.', 'zzz']
const im = u => { let i = IM.get(u); if (!i) { if (IM.size > 200) IM.clear(); i = new Image(); i.src = u; IM.set(u, i) } return i.complete && i.naturalWidth ? i : null }
export function live(get, stroke) {
  const box = document.createElement('button'), c = document.createElement('canvas'), g = c.getContext('2d'); box.className = 'live'; box.ariaLabel = '펫 쓰다듬기'; box.append(c); c.height = VH
  let VW = 88, x = 52, to = 52, dir = 1, y = 0, vy = 0, step = 0, cam = 8, t = 0, next = 30, joy = 0, blink = 25, idle = 0, bite = null, fly = [], bg = null, timer = 0, feet = 56, toF = 56, act = null /* 가끔 하는 짓: win 창밖 보기, zoom 우다다, spin 제자리 돌기 */
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  const R = (a, b) => a + Math.random() * (b - a), art = (rows, col, px, py) => rows.forEach((r, j) => [...r].forEach((q, i) => { if (col[q]) { g.fillStyle = col[q]; g.fillRect(px + i, py + j, 1, 1) } }))
  const heart = n => { for (let i = 0; i < n; i++) fly.push({ k: 'h', x: x + R(-9, 6), y: feet - 24 - R(0, 5), t: -i * 2 }) }
  const api = {}; const love = () => { idle = 0; act = null; joy = 16; if (!y) vy = 2.2; heart(3) }, eat = id => { idle = 0; act = null; to = x; bite = { id, t: 0 } }
  function tick() {
    const S = get(); if (!box.isConnected) { clearInterval(timer); timer = 0; return } if (document.hidden || !S) return
    const n = Date.now(), night = isNight(n), home = S.visit?.st !== 'on', still = S.focus || bite || joy > 0 || calm.matches, nap = night && idle > 150 && home && !still; t++; idle++
    if (still || nap) act = null
    if (!still && !nap && !act && t > next) { next = t + R(35, 90); const r = Math.random(); if (r < .13) { act = { k: 'win', t: 0 }; to = 52; toF = 53 } else if (r < .22 && S.stage > 0) { act = { k: 'zoom', t: 0, n: 3 }; to = x < 52 ? 80 : 24 } else if (r < .3) { act = { k: 'spin', t: 0 }; to = x } else { to = Math.random() < .3 ? x : Math.round(R(26, 78)); toF = Math.round(R(53, 57)) } }
    const sp = act?.k === 'zoom' ? 2.4 : .9
    if (!still && !nap && Math.abs(to - x) > sp) { dir = to > x ? 1 : -1; x += dir * sp; step++; if (step % 4 === 0) feet += Math.sign(toF - feet); if (act?.k === 'zoom' && step % 3 === 0) fly.push({ k: 'd', x: x - dir * 9, y: feet - 1, vx: -dir * .6, t: 0 }) } else { step = 0
      if (act?.k === 'zoom') { if (--act.n > 0) to = x < 52 ? 80 : 24; else { act = null; joy = 8; next = t + R(30, 60) } }
      else if (act?.k === 'win') { if (++act.t > 55) { act = null; next = t + R(20, 50) } }
      else if (act?.k === 'spin') { if (++act.t % 2 === 0) dir = -dir; if (act.t > 14) { act = null; if (!y) vy = 2; joy = 10; next = t + R(30, 60) } } }
    if (y > 0 || vy > 0) { y = Math.max(0, y + vy); vy -= .55; if (!y) { vy = 0; for (const k of [-1, 1]) fly.push({ k: 'd', x: x + k * 8, y: feet - 1, vx: k * .7, t: 0 }) } } if (joy > 0) joy--; const gait = step ? [1, 0, 2, 0][step % 4] : 0, hop = step && !gait ? 1 : 0, pose = step || y > 0 ? 0 : (nap ? 2 : 0) + (joy > 12 || t % (nap ? 26 : 16) > (nap ? 13 : 8) ? 1 : 0), low = /hamster|chick/.test(S.pet) && S.stage > 1 && !S.egg ? 1 : 0; if (t > blink + 1) blink = t + R(25, 60)
    const want = Math.max(0, Math.min(RW - VW, Math.round(x - VW / 2))); if (act?.k === 'zoom') cam += Math.sign(want - cam) * Math.min(2, Math.abs(want - cam)); else if (t % 2 === 0) cam += Math.sign(want - cam)
    if (bite && bite.t % 7 === 6) for (const k of [0, 1]) fly.push({ k: 'c', x: x + dir * R(7, 11), y: feet - 6, vx: dir * R(-.5, .7), t: 0 })
    if (bite && ++bite.t > 26) { bite = null; joy = 14; heart(2) }
    const b = im(roomPic(S.room, n, night ? 1 : document.documentElement.dataset.t === '3' ? 2 : 0, S.wx?.now ?? null, !calm.matches && ['rain', 'storm', 'snow'].includes(S.wx?.now) ? (t >> (S.wx.now === 'snow' ? 3 : 1)) % 6 : 0)); if (b) bg = b; if (!bg) return; g.imageSmoothingEnabled = false; g.drawImage(bg, cam, OY, VW, VH, 0, 0, VW, VH)
    if (S.room.right === 'fire' && t % 6 > 2) { const a = 83 - cam; g.fillStyle = '#2b1c2c'; g.fillRect(a, 35, 6, 1); g.fillStyle = '#EE8434'; g.fillRect(a + 2, 36, 3, 2); g.fillRect(a + 2, 38, 1, 5); g.fillStyle = '#F6C945'; g.fillRect(a + 3, 37, 3, 6) }
    { const b = !calm.matches && beamAt(S.room.win, n, S.wx?.now); if (b) for (let i = 0; i < 5; i++) if ((t + i * 23) % 70 < 45) { g.fillStyle = (t + i * 23) % 70 < 8 || (t + i * 23) % 70 > 37 ? '#FFFBE377' : '#FFFBE3dd'; g.fillRect(b[0] - 4 + (i * 7 + Math.floor((t + i * 23) / 70) * 5 + Math.floor((t + i * 23) % 70 / 14)) % (b[1] + 4) - cam, 46 - (i * 9 + Math.floor((t + i * 23) / 70) * 4) % 18 - Math.floor((t + i * 23) % 70 / 9), 1, 1) } }
    if (home) {
      const px = Math.round(x) - cam, face = nap ? 'shut' : joy > 0 || bite && bite.t % 6 < 3 ? 'happy' : t >= blink ? 'shut' : S.mood >= 75 && t % 90 < 30 ? 'happy' : 'open', gaze = act?.k === 'win' && !step ? 1 : 0, p = im(looks(S, face, gait, joy > 0 || gaze ? (t >> 2) % 2 : t % 32 < 4 ? 1 : 0, gaze ? 0 : pose, gaze)) ?? im(looks(S))
      g.fillStyle = '#2b1c2c33'; g.fillRect(px - 8, feet - 1, 16, 2); if (p) { g.save(); g.translate(px, 0); g.scale(dir, 1); g.drawImage(p, -11, feet - p.naturalHeight - Math.round(y) - hop + low); g.restore() }
      if (bite) { const f = im(finds[bite.id]); if (f) { const w = Math.max(0, 12 - Math.floor(bite.t / 7) * 4), fx = px + (dir > 0 ? 8 : -20); if (w) g.drawImage(f, dir > 0 ? 12 - w : 0, 0, w, 10, dir > 0 ? fx + 12 - w : fx, feet - 10, w, 10) } }
      if (nap && t % 16 === 0) fly.push({ k: 'z', x: x + 8 * dir, y: feet - 22, t: 0 })
    }
    fly = fly.filter(f => ++f.t < 13); for (const f of fly) if (f.t > 0 && /[cd]/.test(f.k)) { if (f.k === 'd' && f.t > 6) continue; g.fillStyle = f.k === 'c' ? '#F3D9A0' : f.t < 4 ? '#FFF4DCcc' : '#FFF4DC66'; const w = f.k === 'd' && f.t < 4 ? 2 : 1; g.fillRect(Math.round(f.x + f.vx * f.t) - cam, Math.round(f.k === 'c' ? Math.min(feet, f.y - 1.2 * f.t + .28 * f.t * f.t) : f.y - f.t * .3), w, w) } else if (f.t > 0) art(f.k === 'h' ? HEART : ZED, f.k === 'h' ? { o: '#3a2230', h: '#F0647F' } : { z: '#FFF8E8' }, Math.round(f.x) - cam, Math.round(f.y - f.t * 1.4) - OY)
  }
  box.onclick = () => { if (get()?.visit?.st !== 'on') { love(); api.mine = 1; stroke() } }
  return Object.assign(api, { box, love, eat, dev: k => { act = k === 'win' ? { k, t: 0 } : k === 'zoom' ? { k, t: 0, n: 3 } : { k: 'spin', t: 0 }; to = k === 'win' ? 52 : k === 'zoom' ? (x < 52 ? 80 : 24) : x; next = t + 999 }, size: (w, hh = 0) => { const d = devicePixelRatio || 1, k = Math.max(Math.round(5 * d), Math.ceil(w * d / RW), Math.ceil(hh * d / VH) /* 꽉 찬 첫 화면: 높이도 채운다 */) / d; VW = Math.min(RW, Math.ceil(w / k)); if (c.width !== VW) c.width = VW; c.style.width = VW * k + 'px'; c.style.height = VH * k + 'px'; cam = Math.max(0, Math.min(RW - VW, Math.round(x - VW / 2))); if (!timer) timer = setInterval(tick, 100); setTimeout(tick) } })
}
