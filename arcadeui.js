// 붕어빵 장사와 데굴데굴과 콩알 수비대가 함께 쓰는 틀: 창, 말풍선, 알림, 나가기. parent.ARCPET이 펫과 기록을 준다
export const $ = q => document.querySelector(q)
export const M = parent?.ARCPET ?? { k: 'stall', name: '콩이', pet: 'cat', snd: 0, img: {}, best: {}, night: 0, save: () => 0 }
import { blip } from './snd.js'
export const snd = n => { if (M.snd) blip(n, M.pet) }, calm = matchMedia('(prefers-reduced-motion: reduce)').matches
export const url = i => i.toDataURL?.() ?? i.src, img = (i, z = 2) => `<img src="${url(i)}" width="${i.width * z}" height="${i.height * z}" alt="">`, won = n => Math.round(n).toLocaleString('ko-KR')
let sayT = 0; export const say = (t, ms = 2600) => { const e = $('#say'); e.textContent = t; e.hidden = false; if (M.k !== 'roll') { e.style.bottom = 'auto'; e.style.top = $('#hud').getBoundingClientRect().bottom + (G.low ? -30 : 4) + 'px' } sayT = performance.now() + ms }, hush = t => { if (sayT && t > sayT) { $('#say').hidden = true; sayT = 0 } }
/** 카드: [글자, 할 일, 큰 단추인가] */
export const card = (html, L = []) => { const c = $('#card'); c.innerHTML = html; delete c.dataset.ask; for (const [t, f, m] of L) { const b = document.createElement('button'); b.textContent = t; if (m) b.className = 'main'; b.onclick = f; c.append(b) } $('#veil').hidden = false; c.scrollTop = 0 }, shut = () => { $('#veil').hidden = true }, open = () => !$('#veil').hidden
/** 「그만할까요?」가 떠 있을 때 한 번 더 뒤로 가면 놀이로 돌아간다. 묻는 카드에는 dataset.ask를 적고 「이어서 하기」를 큰 단추로 둔다 */
export const again = () => { const b = open() && $('#card').dataset.ask ? $('#card button.main') : null; b?.click(); return !!b }
export const out = () => parent.postMessage({ yard: 'out' }, '*')
/** 숫자가 늘면 한 번 톡 튄다 */
export const bump = q => { const e = $(q); if (!e || calm) return; e.classList.remove('up'); void e.offsetWidth; e.classList.add('up') }
/** 흩어지는 점과 떠오르는 글자 */
export const bits = [], pops = []
export const burst = (x, y, q, n = 8, v = 36, g = 90) => { if (!calm && bits.length < 160) for (let i = 0; i < n; i++) { const a = Math.random() * 6.28; bits.push({ x, y, vx: Math.cos(a) * v * (.4 + Math.random()), vy: Math.sin(a) * v * .8 - 18, t: .45 + Math.random() * .3, q: q[i % q.length], z: Math.random() < .4 ? 2 : 1, g }) } }
export const pop = (x, y, t, q = '#FFF8E8', s = 11, l = 1.1) => { pops.push({ x, y, t, q, s, l }); if (pops.length > 12) pops.shift() }
export function word(X, t, x, y, q = '#FFF8E8', s = 11, al = 'center') { X.font = `${s}px Galmuri, sans-serif`; X.textAlign = al; X.lineWidth = 3; X.lineJoin = 'round'; X.strokeStyle = '#2b1a2b'; x = Math.round(x * G.k) / G.k; y = Math.round(y * G.k) / G.k; X.strokeText(t, x, y); X.fillStyle = q; X.fillText(t, x, y) }
export function dust(X, dt, W) { for (const b of bits) { b.t -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += b.g * dt; X.fillStyle = b.q; X.fillRect(Math.round(b.x), Math.round(b.y), b.z, b.z) } for (let i = bits.length; i--;) if (bits[i].t <= 0) bits.splice(i, 1); for (const p of pops) { p.l -= dt; X.font = `${p.s}px Galmuri, sans-serif`; const w = X.measureText(p.t).width / 2 + 3; word(X, p.t, Math.max(w, Math.min(W - w, p.x)), p.y - (1.1 - p.l) * 13, p.q, p.s) } for (let i = pops.length; i--;) if (pops[i].l <= 0) pops.splice(i, 1) }
/** 도트 그림을 점 크기는 그대로 두고 두 배로 키운다(scale2x): 가까이 온 동물이 뭉툭하지 않게 */
export function twice(i) { const w = i.width, h = i.height, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = w; c.height = h; x.drawImage(i, 0, 0); const s = new Uint32Array(x.getImageData(0, 0, w, h).data.buffer), o = new ImageData(w * 2, h * 2), d = new Uint32Array(o.data.buffer), p = (a, b) => a < 0 || b < 0 || a >= w || b >= h ? 0 : s[b * w + a]; for (let y = 0; y < h; y++) for (let a = 0; a < w; a++) { const e = p(a, y), u = p(a, y - 1), l = p(a - 1, y), r = p(a + 1, y), b = p(a, y + 1), k = (y * 2) * w * 2 + a * 2, v = u !== b && l !== r; d[k] = v && l === u ? l : e; d[k + 1] = v && u === r ? r : e; d[k + w * 2] = v && l === b ? l : e; d[k + w * 2 + 1] = v && b === r ? r : e } c.width = w * 2; c.height = h * 2; x.putImageData(o, 0, 0); return c }
export const load = u => new Promise(r => { if (!u) return r(null); const i = new Image; i.onload = () => r(i); i.onerror = () => r(null); i.src = u })
/** 판마다 { ask(): 나가기를 눌렀을 때 물을 것이 있으면 물어보고 true, pause() } */
export const G = { ask: () => false, pause() {}, k: 1 }
const leave = () => { if (!again() && !G.ask()) out() }; $('#x').onclick = leave; addEventListener('message', e => { if (e.data?.mine === 'out') leave() }); addEventListener('keydown', e => { if (e.key === 'Escape') leave() })
/** 앱 창 자체가 뒤로 갔을 때만 쉰다. 같은 창의 다른 칸을 누른 것은 쉬는 것이 아니다 */
addEventListener('blur', () => setTimeout(() => { let on = false; try { on = parent.document.hasFocus() } catch { /* 모르면 쉰다 */ } if (!on) G.pause() }, 80)); document.addEventListener('visibilitychange', () => { if (document.hidden) G.pause() }); addEventListener('contextmenu', e => e.preventDefault())
document.fonts?.load('11px Galmuri').catch(() => {}); if (M.k === 'roll') import('./rollui.js'); else if (M.k === 'td') import('./tdui.js'); else import('./stallui.js')
