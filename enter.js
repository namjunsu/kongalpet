// 펫 방이 열릴 때: 도트 조각이 가운데부터 걷힌다. 직장인 모드에서는 표가 한 줄씩 채워지는 것처럼 보인다
const T = 20
/** 조각이 걷히는 차례. 0부터 1 사이 */
export function order(i, j, W, H, plain) { if (plain) return (j * W + i) / (W * H); const dx = Math.abs(i + .5 - W / 2) / (W / 2), dy = Math.abs(j + .5 - H / 2) / (H / 2); return (dx + dy) / 2 * .86 + ((i * 7 + j * 13) % 5) / 5 * .14 }
export function enter(plain, src) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; document.querySelector('#enter')?.remove()
  const c = document.createElement('canvas'), x = c.getContext('2d'), W = Math.ceil(innerWidth / T), H = Math.ceil(innerHeight / T), m = new Image(), t0 = performance.now(), wait = plain ? 200 : 520, len = plain ? 320 : 480; m.src = src
  c.id = 'enter'; c.width = W * T; c.height = H * T; c.style.cssText = `position:fixed;left:0;top:0;width:${W * T}px;height:${H * T}px;z-index:99;pointer-events:none;image-rendering:pixelated`; document.body.append(c)
  const draw = () => {
    const t = performance.now() - t0, p = Math.floor(Math.max(0, t - wait) / len * 14) / 14; if (t > wait + len) return stop(); x.clearRect(0, 0, c.width, c.height)
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const o = order(i, j, W, H, plain); if (p > 0 && o < p) continue; x.fillStyle = plain ? '#d9dcdf' : p > 0 && o < p + .08 ? '#FFC93C' : p > 0 && o < p + .15 ? '#7a4a5c' : '#3A2230'; x.fillRect(i * T, j * T, T, T); if (plain) { x.fillStyle = '#fff'; x.fillRect(i * T, j * T, T - 1, T - 1) } }
    if (!plain && m.naturalWidth && p < .2) { const k = Math.floor(Math.max(0, t - 160) / 70), s = [0, 3, 7, 6, 6, 6][Math.min(k, 5)], w = 16 * s, up = [0, 0, 18, 6, 0, 0][Math.min(k, 5)]; if (s) { x.imageSmoothingEnabled = false; const h = Math.round(w * m.naturalHeight / m.naturalWidth); x.drawImage(m, Math.round((innerWidth - w) / 2), Math.round((innerHeight + 96) / 2 - h - up), w, h) } }
  }, id = setInterval(draw, 33), stop = () => { clearInterval(id); c.remove() }; draw(); setTimeout(stop, wait + len + 600)
}
