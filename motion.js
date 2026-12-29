// 몸짓: 놀이들이 함께 쓰는 움직임. 눌렸다 펴지는 몸, 걷는 다리, 발밑 먼지, 날아가 담기는 것, 튕겨 나가는 것, 고리
// 모두 도트 칸에 맞춰 그린다. 움직임을 줄인 기기에서는 몸과 날아가는 것만 남기고 먼지·고리·튕김은 쉰다
const still = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
/** 용수철 몸. q가 0보다 크면 납작하고 넓게, 작으면 길쭉하게 */
export const body = () => ({ q: 0, v: 0 })
export const kick = (b, n) => { b.v += n }
export function settle(b, dt) { for (; dt > .02; dt -= .016) spring(b, .016); return spring(b, dt) }
function spring(b, dt) { b.v += (-b.q * 520 - b.v * 17) * dt; b.q = Math.max(-.45, Math.min(.5, b.q + b.v * dt)); if (Math.abs(b.q) < .012 && Math.abs(b.v) < .3) b.q = b.v = 0; return b.q }
/** 것마다 몸 하나. 것이 사라지면 몸도 저절로 사라진다 */
export function bodies() { const M = new WeakMap; return o => { let b = M.get(o); if (!b) M.set(o, b = body()); return b } }
/** 눌린 크기: 점 단위로 딱 떨어지게 */
export const pressed = (w, h, q) => [Math.max(1, w + Math.round(w * q * .34) * 1), Math.max(1, h - Math.round(h * q * .42))]
/** 발을 (x, y)에 붙여 그린다. dir -1이면 뒤집는다 */
export function stand(X, i, x, y, q = 0, dir = 1, z = 1) { const [w, h] = q ? pressed(i.width * z, i.height * z, q) : [i.width * z, i.height * z]; X.save(); X.imageSmoothingEnabled = false; X.translate(Math.round(x), Math.round(y)); if (dir < 0) X.scale(-1, 1); X.drawImage(i, -(w >> 1), -h, w, h); X.restore() }
/** 걸음: 간 만큼 다리가 바뀐다. n은 한 걸음에 가는 점 수. [다리 그림 1·2, 들썩임] */
export const gait = (d, n = 7) => { const s = Math.abs(d) / n; return [1 + (Math.floor(s) & 1), Math.round(Math.abs(Math.sin(s * Math.PI)) * 2)] }
const blob = (X, x, y, r, q) => { if (r < 1) return; X.fillStyle = q; for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(r * r + r * .6 - j * j)); X.fillRect(x - w, y + j, w * 2 + 1, 1) } }
/** 잠깐 있다 사라지는 것들. 한 화면에 하나 만들어 step과 draw를 부른다 */
export function motes(max = 90) {
  let L = []; const add = o => { if (L.length < max) L.push(o); return o }
  return {
    get n() { return L.length }, clear() { L = [] },
    /** 먼지 뭉치. dir을 주면 그 반대쪽으로 밀려난다 */
    puff(x, y, n = 4, q = '#FFF8E8', dir = 0, s = 1) { if (!still) for (let i = 0; i < n; i++) { const a = dir ? -dir : i % 2 ? 1 : -1; add({ k: 0, x: x + a * i * .8, y, vx: a * (9 + Math.random() * 18) * s, vy: -3 - Math.random() * 9, t: 0, T: .3 + Math.random() * .18, r: (1.6 + Math.random() * 1.6) * s, q }) } },
    /** 그림이 활처럼 날아가 담긴다. 닿으면 done */
    toss(i, x0, y0, x1, y1, { h = 16, T = .32, wait = 0, spin = 0, z = 1, done } = {}) { return add({ k: 1, i, x0, y0, x1, y1, h, T, t: -wait, spin, z, done }) },
    /** 맞고 튕겨 나간다 */
    fling(i, x, y, vx, vy, { T = .7, g = 330, spin = 9, z = 1 } = {}) { if (!still) add({ k: 2, i, x, y, vx, vy, g, T, t: 0, spin, z }) },
    /** 넓어지는 고리 */
    ring(x, y, r, q = '#fff', T = .28, f = 1) { if (!still) add({ k: 3, x, y, r, q, T, t: 0, f }) },
    /** 지나간 자국 하나 */
    mark(x, y, z = 2, q = '#FFE27A', T = .18) { if (!still) add({ k: 4, x, y, z, q, T, t: 0 }) },
    step(dt) { const E = []; for (const o of L) { o.t += dt; if (o.k === 0) { o.x += o.vx * dt; o.y += o.vy * dt; o.vx *= 1 - 4 * dt } if (o.k === 2) { o.x += o.vx * dt; o.y += o.vy * dt; o.vy += o.g * dt } if (o.k === 1 && o.t >= o.T && o.done) E.push(o.done) } L = L.filter(o => o.t < o.T); for (const f of E) f() },
    draw(X) {
      if (!L.length) return; const sm = X.imageSmoothingEnabled; X.imageSmoothingEnabled = false
      for (const o of L) { if (o.t < 0) continue; const u = o.t / o.T
        if (o.k === 0) { X.globalAlpha = u > .6 ? .55 : .85; blob(X, Math.round(o.x), Math.round(o.y - o.r * u), Math.round(o.r * (u < .3 ? .6 + u * 1.4 : 1.02 - (u - .3) * 1.2)), o.q) }
        if (o.k === 1) { const x = o.x0 + (o.x1 - o.x0) * u, y = o.y0 + (o.y1 - o.y0) * u - Math.sin(u * Math.PI) * o.h, w = o.i.width * o.z, h = o.i.height * o.z; X.save(); X.translate(Math.round(x), Math.round(y)); if (o.spin) X.rotate(Math.round(u * o.spin) * Math.PI / 2); X.drawImage(o.i, -(w >> 1), -(h >> 1), w, h); X.restore() }
        if (o.k === 2) { const w = o.i.width * o.z, h = o.i.height * o.z; X.globalAlpha = Math.min(1, (1 - u) * 3); X.save(); X.translate(Math.round(o.x), Math.round(o.y)); X.rotate(Math.round(o.t * o.spin) * Math.PI / 4 * (o.vx < 0 ? -1 : 1)); X.drawImage(o.i, -(w >> 1), -(h >> 1), w, h); X.restore() }
        if (o.k === 3) { const r = o.r * (1 - (1 - u) ** 2), n = Math.max(10, Math.round(r * 2.4)); X.globalAlpha = 1 - u * .8; X.fillStyle = o.q; const s = u < .4 ? 2 : 1; for (let i = 0; i < n; i++) { const a = i / n * 6.2832; X.fillRect(Math.round(o.x + Math.cos(a) * r), Math.round(o.y + Math.sin(a) * r * o.f), s, s) } }
        if (o.k === 4) { const z = u > .55 ? Math.max(1, o.z - 1) : o.z; X.globalAlpha = 1 - u * .7; X.fillStyle = o.q; X.fillRect(Math.round(o.x - z / 2), Math.round(o.y - z / 2), z, z) }
        X.globalAlpha = 1 }
      X.imageSmoothingEnabled = sm
    },
  }
}
