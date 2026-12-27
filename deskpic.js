// 모드를 고르기 전에 어떻게 지내는지 보여 주는 작은 모니터. 첫 만남(meet.js)과 설정(home.js)에서 쓴다. 크기 비율과 표 모양은 실제 모드와 맞춘다
import { sky } from './sky.js'
const kept = {}
/** 바탕화면 한 장. home: 아늑한 방, work·low: 표처럼 보이는 방, 없으면 방 없이 */
function paint(k, w, h, kind, season) {
  const key = [k, w, h, kind, season].join(); if (kept[key]) return kept[key]
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), r = (x, y, a, b, q) => { g.fillStyle = q; g.fillRect(x, y, a, b) }, B = h - 5
  return new Promise(ok => { const im = new Image(); im.onload = () => {
    g.drawImage(im, 0, 0); for (const [y, q] of [[3, '#F6C945'], [10, '#7DB5E8'], [17, '#F4F1EA']]) if (y + 5 < B - 14) { r(3, y, 5, 4, q); r(3, y + 4, 5, 1, '#3a223055') } // 바탕화면 아이콘
    r(0, B, w, 5, '#2B2F45'); r(0, B, w, 1, '#454B6B'); for (const [i, q] of [[0, '#5BA9E6'], [1, '#F6C945'], [2, '#E98A7B'], [3, '#8CCB72']]) r(w / 2 - 9 + i * 5, B + 2, 3, 2, q); r(w - 8, B + 2, 6, 1, '#A9AEDC')
    if (k) { const x = w - 43, y = 2, W = 40, H = B - 4; r(x - 1, y - 1, W + 2, H + 2, '#3a2230')
      if (k === 'home') { r(x, y, W, H, '#FBE3BF'); r(x, y, W, 6, '#5B3A4B'); for (let i = 0; i < W; i += 6) for (let j = 9; j < H * .6; j += 5) r(x + 2 + i, y + j, 1, 1, '#F0CB96'); const f = Math.round(H * .66); r(x, y + f, W, H - f, '#B9794A'); r(x, y + f, W, 1, '#8A5433'); r(x + 15, y + 9, 11, 8, '#5B3A4B'); r(x + 16, y + 10, 9, 6, '#BFE6F2'); r(x + 20, y + 10, 1, 6, '#FFF8E8'); r(x + 9, y + H - 5, 22, 4, '#F09BB0'); r(x + 11, y + H - 6, 18, 6, '#F09BB0'); r(x + 13, y + H - 4, 14, 2, '#F9C4D0'); r(x + 3, y + 10, 6, 5, '#F6C945'); r(x + 4, y + 11, 4, 3, '#7FC4C4') }
      else { r(x, y, W, H, '#FFFFFF'); r(x, y, W, 6, '#2F805C'); r(x, y + 6, W, 3, '#EDEDED'); r(x, y + 6, 5, H - 6, '#EDEDED'); for (let j = 9; j < H; j += 4) r(x, y + j, W, 1, '#D3D3D3'); for (let i = 5; i < W; i += 9) r(x + i, y + 6, 1, H - 6, '#D3D3D3'); for (const [i, j, a] of [[0, 0, 5], [1, 0, 6], [2, 0, 4], [0, 1, 6], [1, 1, 3], [2, 1, 5], [0, 2, 4], [1, 2, 5], [0, 3, 5], [2, 3, 4]]) if (13 + j * 4 < H) r(x + 7 + i * 9, y + 11 + j * 4, a, 1, j ? '#8A8F96' : '#2F805C'); r(x + 23, y + 13, 10, 5, '#2F805C'); r(x + 24, y + 14, 8, 3, '#E3F1EA') }
    }
    ok(kept[key] = c.toDataURL()) }; im.src = sky(kind, season, w, h, .34) })
}
/** 모니터 하나. px: 점 크기, w·h: 화면의 점 수. show(모드)로 바꾼다 */
export function desk({ src, name, px, w, h, season, kind }) {
  const e = document.createElement('div'), s = document.createElement('div'), i = document.createElement('img'), t = document.createElement('b'), b = document.createElement('u'); e.className = 'mon'; s.className = 'scr'; i.alt = ''; i.src = src; b.textContent = '놀아요!'; e.setAttribute('aria-hidden', 'true')
  e.style.setProperty('--d', px + 'px'); s.style.width = w * px + 'px'; s.style.height = h * px + 'px'; t.style.width = 40 * px + 'px'; t.textContent = name; s.append(t, i, b); e.append(s); let nw = 0, now
  const fit = () => { if (nw) i.style.width = Math.max(1, Math.round(px * ({ work: 2, low: 1 }[now] ?? 3) / 3)) * nw + 'px' }, n = new Image(); n.onload = () => { nw = n.naturalWidth; fit() }; n.src = src
  const show = async k => { now = k; e.dataset.m = k ?? ''; fit(); const p = await paint(k, w, h, kind, season); if (now === k) s.style.backgroundImage = `url(${p})` }
  return { e, img: i, show }
}
