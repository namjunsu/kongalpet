// 작은 순찰대의 그림: 112×112 동그란 창. 친구들은 왼쪽, 손님은 오른쪽. 규칙(patrol.js)이 1초마다 세고, 여기서는 그 사이를 움직임으로 잇는다
import { band, hash, im, K, layer, nz, oval } from './yardart.js'
import { LAND, shrub, tree } from './tdland.js'
import { FLY, foes, form, friends } from './tdart.js'
import { boss, white } from './bossart.js'
import { bodies, gait, kick, motes, settle, stand } from './motion.js'
import { COIN } from './arcart.js'
import { zone } from './patrol.js'
export const D = 112
const R = 55, HOR = 62, FOOT = 84, B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], memo = new Map(), once = (k, f) => { if (!memo.has(k)) memo.set(k, f()); return memo.get(k) }
const SKY = [['#8ccfe8', '#b4e2ee', '#dcf3ee', '#fdf6da'], ['#a8d8ee', '#cfe8f0', '#f6e4ea', '#ffeedd'], ['#e8a86c', '#f2c080', '#f9d89c', '#fdeabf'], ['#141a3e', '#1f2c5a', '#2f4478', '#4c6694'], ['#8fb6d8', '#b0cde4', '#d0e2ef', '#eef5fa'], ['#5a2f58', '#93465f', '#cf6c5e', '#f3a868']]
/** 뒤에 서는 것들: 하늘은 그대로 있고, 먼 숲과 나무, 길은 저마다 다른 빠르기로 흐른다. 오른쪽 끝이 왼쪽 끝과 이어진다 */
const sky = i => once('s' + i, () => { const l = layer(D, D), C = SKY[i]; for (let y = 0; y < HOR + 6; y++) for (let x = 0; x < D; x++) l.g(C[band(y / (HOR + 6), 4, x, y)], x, y, 1, 1); if (i === 3) { for (let n = 0; n < 26; n++) l.g(n % 4 ? '#8fa8d8' : '#fff', hash(n, 3) * D | 0, hash(n, 8) * 46 | 0, 1, 1); oval(l.g, '#fff3c4', 82, 24, 6, 6); oval(l.g, '#2f4478', 79, 22, 5, 5) } else if (i !== 5) for (const [x, y, w] of [[18, 22, 16], [70, 30, 20], [46, 14, 11]]) { oval(l.g, '#ffffffb0', x + w / 2, y, w >> 1, 2); oval(l.g, '#ffffffb0', x + w / 2 + 2, y - 2, w >> 2, 2) } return l.c })
const wrap = (l, i, x, y, W) => { for (const o of [0, -W, W]) l.x.drawImage(i, Math.round(x + o), Math.round(y)) }
const FW = 160, NW = 256
const far = i => once('f' + i, () => { const l = layer(FW, D), L = LAND[i]; for (let x = 0; x < FW; x++) { const a = x / FW * Math.PI * 2, h = 11 + Math.sin(a * 2) * 4 + Math.sin(a * 5 + 1) * 2 + Math.abs(Math.sin(a * 13)) * 3; for (let y = Math.round(HOR - h); y < HOR + 4; y++) l.g(L.g[y - HOR + h < 2 ? 2 : 1], x, y, 1, 1) } l.x.globalAlpha = .45; l.g(SKY[i][3], 0, HOR - 24, FW, 28); l.x.globalAlpha = 1; l.x.globalCompositeOperation = 'destination-in'; const m = layer(FW, D); for (let x = 0; x < FW; x++) { const a = x / FW * Math.PI * 2, h = 11 + Math.sin(a * 2) * 4 + Math.sin(a * 5 + 1) * 2 + Math.abs(Math.sin(a * 13)) * 3; m.g('#000', x, Math.round(HOR - h), 1, 40) } l.x.drawImage(m.c, 0, 0); return l.c })
const near = i => once('n' + i, () => {
  const l = layer(NW, D), L = LAND[i], sm = (x, y, q) => { const u = x / NW, a = nz(x * q, y * q), b = nz((x - NW) * q, y * q); return a * (1 - u) + b * u }
  for (let n = 0; n < 6; n++) { const t = tree(L.t[n % L.t.length], n), x = n * 43 + hash(n, i) * 14, y = HOR + 5 + (n % 2) * 3 - t.height; wrap(l, t, x, y, NW) }
  for (let y = HOR; y < D; y++) for (let x = 0; x < NW; x++) { const e = 76 + Math.round(sm(x, 4, .09) * 4), f = 90 + Math.round(sm(x, 40, .08) * 4), road = y >= e && y < f; if (!road && y < HOR + 3 && hash(x, 5) > (y - HOR + 1) / 3) continue; const v = sm(x, y * 1.6, .13) * .6 + hash(x >> 1, y) * .14; l.g(road ? y === e ? L.e : L.p[band(.22 + v * .7 + (y - e) / 40, 5, x, y)] : L.g[band(.2 + v * .8 - (y > f ? (y - f) / 60 : 0), 6, x, y)], x, y, 1, 1) }
  for (let n = 0; n < 5; n++) { const s = shrub(L.t[(n + 1) % L.t.length], n); wrap(l, s, n * 51 + 20 + hash(n, 9) * 16, 78 - s.height, NW) }
  for (let n = 0; n < 22; n++) { const x = hash(n, 21) * NW | 0, y = n % 3 ? 94 + hash(n, 4) * 14 | 0 : 66 + hash(n, 6) * 7 | 0; l.g(L.f[n % 4], x, y, 2, 1); l.g(L.f[n % 4], x, y + 1, 1, 1) } return l.c })
/** 동그란 가장자리: 밖은 비우고, 끝은 점으로 흩어지고, 안쪽은 한 단 어둡게 */
const rim = () => once('rim', () => { const cut = layer(D, D), dark = layer(D, D); for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) { const d = Math.hypot(x - 55.5, y - 55.5), b = B4[(y & 3) * 4 + (x & 3)] / 16; if (d < R) cut.g('#000', x, y, 1, 1) /* 가장자리를 점점이 흩으면(0.9.116) 바탕화면 위에서 톱니처럼 보였다. 또렷한 동그라미에 어두운 테 두 점 */; if (d > R - 14 + b * 5) dark.g('#1d101f38', x, y, 1, 1); if (d > R - 9 + b * 5) dark.g('#1d101f60', x, y, 1, 1); if (d > R - 2) dark.g('#2b1a2b', x, y, 1, 1) } return { cut: cut.c, dark: dark.c } })
const SHOT = { nut: 'nut', ice: 'ice', fire: 'fire', wet: 'wet', zap: 'ball', bonk: 'big', cozy: 'wisp', rac: 'rac', owl: 'owl', tur: 'shell' }
export async function patrol(cv, flat) {
  cv.width = cv.height = D; const X = cv.getContext('2d'), [PAL, FOE] = await Promise.all([friends(), foes()]), M = motes(40), body = bodies(), W = new Map(), flash = i => { if (!W.has(i)) W.set(i, white(i)); return W.get(i) }
  let v = null, walk = 0, at = 0, last = 0, fx = 130, hp = 0, foe = null, hitT = 0, wave = 0, shots = [], next = 0, turn = 0, gone = 0, st = 0
  const homeX = [26, 41, 54], me = [{}, {}, {}], img = (k, b, f) => b ? boss(k, f) : (FOE[k] ?? FOE.monday)[f], px = j => homeX[j], py = j => FOOT + [2, -2, 3][j]
  return {
    /** 1초마다 온 것: { s, c, f, team, lv, ev } */
    set(o) {
      for (const e of o.ev ?? []) { if ((e.k === 'beat' || e.k === 'cheer') && foe) for (let j = 0; j < 3; j++) if (e.k === 'cheer') { kick(body(me[j]), -9); me[j].up = 1 } if (e.k === 'beat' && foe) { const i = img(foe.k, foe.b, 0); M.fling(i, fx, FOOT - (i.height >> 1), 120, -110, { spin: 8 }); M.puff(fx, FOOT, foe.b ? 9 : 5); M.ring(fx, FOOT - 8, foe.b ? 22 : 13); foe = null; shots = [] } if (e.k === 'nut') M.toss(COIN, fx, FOOT - 8, 56, 100, { h: 22, T: .5 }); if (e.k === 'back') { foe = null; gone = 1 } }
      if (o.f && (!foe || foe.k !== o.f.k || foe.max !== o.f.max || o.f.hp > foe.hp + 1)) { foe = { ...o.f }; hp = o.f.hp; fx = 124 } else if (o.f && foe) { if (o.f.hp < foe.hp) { hitT = 1 } foe = { ...o.f } } v = o
    },
    hop() { for (const q of me) { kick(body(q), 8); q.up = 1 } },
    draw(now) {
      const dt = Math.min(.12, (now - last) / 1e3 || 0); last = now; if (!v) return; const i = zone(v.s), move = !foe; st += dt; walk += move ? dt * 26 : 0; at += move ? dt * 26 : 0; X.imageSmoothingEnabled = false; X.globalCompositeOperation = 'source-over'; X.clearRect(0, 0, D, D)
      X.drawImage(sky(i), 0, 0); const a = Math.round(at * .25) % FW, b = Math.round(at) % NW; X.drawImage(far(i), -a, 0); X.drawImage(far(i), FW - a, 0); X.drawImage(near(i), -b, 0); X.drawImage(near(i), NW - b, 0)
      if (foe) { const big = foe.b, to = big ? 86 : 84; fx += (to - fx) * Math.min(1, dt * 3.2); if ((next -= dt) <= 0 && fx < to + 12) { next = .34; const j = turn++ % 3; kick(body(me[j]), 7); shots.push({ j, t: 0, x: px(j) + 7, y: py(j) - 9 }) } hp += (foe.hp - hp) * Math.min(1, dt * 5) }
      for (let j = 0; j < 3; j++) { const k = v.team[j]; if (!k) continue; const q = me[j], z = settle(body(q), dt), w = move ? gait(walk + j * 5, 6)[1] : 0; q.up = Math.max(0, (q.up ?? 0) - dt * 2.6); const I = PAL[k][form(Math.min(2, v.form ?? 0))], h = Math.round(Math.sin(q.up * Math.PI) * 9); X.fillStyle = '#1d101f50'; X.fillRect(px(j) - 7, py(j) - 1, 14, 2); stand(X, I[q.up > 0 ? 1 : 0], px(j), py(j) - w - h, z, 1) }
      if (foe) { const f = Math.floor(st * 3) & 1, I = img(foe.k, foe.b, f), z = settle(body(cv), dt); X.fillStyle = '#1d101f50'; X.fillRect(Math.round(fx) - (I.width >> 1) + 2, FOOT - 1, I.width - 4, 2); const bx = fx + (hitT > .5 ? 1 : 0), by = FOOT + (foe.b ? 4 : 0) - (f ? 0 : 1); stand(X, I, bx, by, z, 1); if (hitT > .7 && !flat) { X.globalAlpha = foe.b ? .35 : .75; stand(X, flash(I), bx, by, z, 1); X.globalAlpha = 1 } const w = foe.b ? 34 : 20, y = FOOT - I.height - 6, x = Math.round(Math.min(fx, 90) - w / 2), n = Math.max(0, Math.round((w - 2) * hp / foe.max)); X.fillStyle = K; X.fillRect(x - 1, y - 1, w + 2, 5); X.fillStyle = '#5b3a4a'; X.fillRect(x, y, w, 3); X.fillStyle = foe.b ? '#E8604E' : '#8ce07a'; X.fillRect(x, y, n + (n > 0 ? 2 : 0), 3); hitT = Math.max(0, hitT - dt * 3) }
      for (const q of shots) { q.t += dt / .28; const I = FLY[SHOT[v.team[q.j]]] ?? FLY.nut, u = Math.min(1, q.t), x = q.x + (fx - 6 - q.x) * u, y = q.y + (FOOT - 10 - q.y) * u - Math.sin(u * Math.PI) * 10; X.drawImage(I, Math.round(x) - (I.width >> 1), Math.round(y) - (I.height >> 1)); if (q.t >= 1 && foe) { hitT = 1; kick(body(cv), 5); M.puff(x, y + 3, 2, '#FFF8E8', 1, .7) } } shots = shots.filter(q => q.t < 1); M.step(dt); M.draw(X); gone = 0
      if (flat) return; const r = rim(); X.drawImage(r.dark, 0, 0); X.globalCompositeOperation = 'destination-in'; X.drawImage(r.cut, 0, 0); X.globalCompositeOperation = 'source-over'
    },
  }
}
/** 놀이 목록에 거는 그림: 길만 가로로 */
export async function poster(q, team) { const c = document.createElement('canvas'), A = await patrol(c, 1); A.set({ s: q?.s ?? 0, team, form: 0, f: { k: 'monday', b: 0, hp: 9, max: 12 }, ev: [] }); for (let i = 1; i < 40; i++) A.draw(i * 70); const l = document.createElement('canvas'); l.width = 104; l.height = 52; l.getContext('2d').drawImage(c, -8, -48); return l.toDataURL() }
