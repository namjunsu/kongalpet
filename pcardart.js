// 엽서 그림. 앞뒤 모두 한 칸짜리 점으로 그리고 화면에서만 정수배로 키운다
import { pcOf } from './pcard.js'; import { faceOf } from './cards.js'; import { combo } from './engine.js'; import { bake, P as ART } from './art.js'; import { placeArt } from './placeart.js'; import { shoreArt } from './shoreart.js'; import { packArt } from './packart.js'; import { looks } from './look.js'; import { hourKind } from './sky.js'
export const PW = 104, PH = 72
const PA = placeArt(bake, ART), SA = shoreArt(bake, ART), KA = packArt(bake, ART), INK = '#3a2230', memo = new Map(), load = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u })
const page = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingEnabled = false; return [c, x] }
const paper = (x, f) => { x.fillStyle = INK; x.fillRect(1, 0, PW - 2, PH); x.fillRect(0, 1, PW, PH - 2); x.fillStyle = f; x.fillRect(1, 1, PW - 2, PH - 2); x.fillStyle = '#0000001c'; x.fillRect(1, PH - 2, PW - 2, 1); x.fillRect(PW - 2, 1, 1, PH - 2) }
const face = c => { const f = faceOf(c); return looks({ ...f, combo: combo(f) }, 'happy') }
const keep = async (k, f) => { if (memo.has(k)) return memo.get(k); const p = f().then(c => c.toDataURL()); memo.set(k, p); p.catch(() => memo.delete(k)); if (memo.size > 260) memo.delete(memo.keys().next().value); return p }
/** 그림에서 빈 가장자리를 뺀 자리 [왼쪽, 위, 너비, 높이] */
const edge = i => { const [, x] = page(i.width, i.height); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, i.width, i.height).data; let l = i.width, t = i.height, r = 0, b = 0; for (let y = 0; y < i.height; y++) for (let q = 0; q < i.width; q++) if (d[(y * i.width + q) * 4 + 3] > 127) { l = Math.min(l, q); r = Math.max(r, q + 1); t = Math.min(t, y); b = Math.max(b, y + 1) } return r ? [l, t, r - l, b - t] : [0, 0, i.width, i.height] }
const same = c => JSON.stringify([c.p, c.st, c.r, c.j, c.k, c.w])
/** 밤 이야기는 늘 밤이다 */
const hourOf = c => pcOf(c.id).w === 'night' ? 'night' : c.t ? hourKind(new Date(c.t).getHours()) : 'day'
/** 앞면 */
export const pcFront = c => keep('f' + c.id + hourOf(c) + same(c), async () => {
  const D = pcOf(c.id), [e, x] = page(PW, PH), kind = hourOf(c), wx = D.wx ?? (D.w === 'night' ? '' : D.w ?? ''), [bg, pet, it] = await Promise.all([load(PA.back(D.place, kind, wx)), load(face(c)), load(D.sea ? SA(D.p) : KA(D.p))]); paper(x, '#FFFBEF')
  x.save(); x.beginPath(); x.rect(4, 4, 96, 64); x.clip(); x.drawImage(bg, 4 - (bg.width - 96 >> 1), 68 - bg.height); const far = D.p === 'hull', G = 63, P = edge(pet), I = edge(it), X = far ? 14 : 52 - (P[2] + 4 + I[2] >> 1), put = (i, e, a) => { x.fillStyle = '#1f1a3438'; x.fillRect(a + 1, G - 1, e[2] - 1, 2); x.drawImage(i, ...e, a, G - e[3], e[2], e[3]) }
  if (kind === 'night' && D.place === 'beach' && !wx) { x.fillStyle = '#FFF3C4'; for (const [a, b, w] of [[80, 9, 5], [79, 10, 5], [79, 11, 4], [79, 12, 4], [79, 13, 5], [80, 14, 5]]) x.fillRect(a, b, w, 1); for (const [a, b] of [[14, 9], [30, 14], [47, 8], [61, 15], [69, 9], [93, 18]]) x.fillRect(a, b, 1, 1) }
  if (far) { const s = await load(SA('spray')); x.drawImage(it, 94 - it.width, 44 - it.height); x.drawImage(s, 94 - (it.width >> 1) - (s.width >> 1), 45 - it.height - s.height) } else put(it, I, X + P[2] + 4)
  put(pet, P, X); if (wx) { let r = 11; const rnd = n => (r = r * 16807 % 2147483647) % n; for (let i = 0; i < 34; i++) { const a = 4 + rnd(96), b = 4 + rnd(62); x.fillStyle = wx === 'snow' ? '#FFFFFF' : '#BFE0F4B0'; if (wx === 'snow') { const n = i % 4 ? 1 : 2; x.fillRect(a, b, n, n) } else { x.fillRect(a, b, 1, 2); x.fillRect(a - 1, b + 2, 1, 2) } } } x.restore(); return e
})
/** 삐뚤빼뚤한 글씨. 글자마다 조금씩 어긋나지만 같은 엽서는 늘 같다. 다 쓴 높이를 돌려준다 */
function hand(x, t, lines, col, seed) {
  const [, g] = page(14, 16); g.font = '12px Galmuri, sans-serif'; g.textBaseline = 'alphabetic'; const w = s => Math.round(g.measureText(s).width), rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647; let i = 0, [lx, ly, lw] = lines[0], at = lx
  const words = t.split(' '); for (const q of words) { const n = w(q); if (at > lx && at + n > lx + lw && i < lines.length - 1) { [lx, ly, lw] = lines[++i]; at = lx } for (const ch of q) { g.clearRect(0, 0, 14, 16); g.fillStyle = '#000'; g.fillText(ch, 0, 12); const d = g.getImageData(0, 0, 14, 16).data, dy = Math.round(rnd() * 2.4 - 1.2), lean = rnd() < .25 ? rnd() < .5 ? 1 : -1 : 0; x.fillStyle = col; for (let b = 0; b < 16; b++) for (let a = 0; a < 14; a++) if (d[(b * 14 + a) * 4 + 3] > 127) x.fillRect(at + a + (b < 7 ? lean : 0), ly + b + dy, 1, 1); at += w(ch) } at += 4 }
}
const TINY = { 0: [7, 5, 5, 5, 7], 1: [2, 6, 2, 2, 7], 2: [7, 1, 7, 4, 7], 3: [7, 1, 7, 1, 7], 4: [5, 5, 7, 1, 1], 5: [7, 4, 7, 1, 7], 6: [7, 4, 7, 5, 7], 7: [7, 1, 1, 1, 1], 8: [7, 5, 7, 5, 7], 9: [7, 5, 7, 1, 7], '.': [0, 0, 0, 0, 2] }
const tiny = (x, t, a, b) => { for (const ch of t) { TINY[ch].forEach((r, j) => { for (let i = 0; i < 3; i++) if (r & 4 >> i) x.fillRect(a + i, b + j, 1, 1) }); a += ch === '.' ? 3 : 4 } }
/** 뒷면: 펫이 쓴 한 줄, 제 얼굴 우표, 날짜 도장, 발 도장 */
export const pcBack = c => keep('b' + c.id + c.n + c.t + same(c), async () => {
  await document.fonts.load('12px Galmuri', '가'); const D = pcOf(c.id), [e, x] = page(PW, PH), pet = await load(face(c)); paper(x, '#FFF8E4'); const box = (f, a, b, w, h) => { x.fillStyle = f; x.fillRect(a, b, w, h) }
  for (const [y, w] of [[20, 66], [35, 66], [50, 92]]) box('#E9DCBE', 6, y, w, 1)
  box('#FFFFFF', 77, 5, 22, 23); for (let i = 0; i < 22; i += 2) { box('#C9B48C', 77 + i, 4, 1, 1); box('#C9B48C', 77 + i, 28, 1, 1) } for (let i = 0; i < 23; i += 2) { box('#C9B48C', 76, 5 + i, 1, 1); box('#C9B48C', 99, 5 + i, 1, 1) }
  box({ beach: '#BFE0EE', cave: '#CDBFE4' }[D.place] ?? '#BFD9A8', 79, 7, 18, 19); x.save(); x.beginPath(); x.rect(79, 7, 18, 19); x.clip(); { const [a, b, w, h] = edge(pet); x.drawImage(pet, a, b, w, h, 88 - (w >> 1), 10, w, h) } x.restore()
  if (c.t) { const d = new Date(c.t), t = `${d.getMonth() + 1}.${d.getDate()}`, w = [...t].reduce((n, q) => n + (q === '.' ? 3 : 4), -1); x.fillStyle = '#B0483F'; tiny(x, t, 99 - w, 31) }
  hand(x, D.t, [[6, 6, 66], [6, 21, 66], [6, 36, 92], [6, 51, 76]], '#5a4a86', [...c.id].reduce((n, q) => n * 31 + q.charCodeAt(0) & 0xffffff, 7) + 1)
  x.fillStyle = '#E58A7B'; for (const [a, b, w, h] of [[88, 60, 7, 5], [89, 59, 5, 7], [86, 56, 2, 3], [89, 54, 2, 3], [92, 54, 2, 3], [95, 56, 2, 3]]) x.fillRect(a, b, w, h); return e
})
/** 누르면 뒤집히는 엽서 한 장 */
export function pcView(c, z = 3, back = 0) {
  const b = document.createElement('button'), i = new Image(), D = pcOf(c.id); b.type = 'button'; Object.assign(b.style, { display: 'block', padding: 0, margin: '0 auto', background: 'none', boxShadow: 'none', clipPath: 'none', border: 0, width: PW * z + 'px', height: PH * z + 'px', minHeight: 0, flex: 'none', cursor: 'pointer' }); Object.assign(i.style, { display: 'block', width: '100%', height: '100%', imageRendering: 'pixelated', maxWidth: 'none', filter: 'drop-shadow(0 3px 0 #3a223040)' })
  let on = back, busy = 0; const put = async () => { const u = await (on ? pcBack : pcFront)(c); i.src = u; i.alt = on ? `뒷면: ${D.t}` : `엽서 앞면: ${D.n}`; b.ariaLabel = `${i.alt}. 누르면 뒤집어요`; b.dataset.side = on ? 'back' : 'front' }
  b.flip = async () => { if (busy) return; busy = 1; try { const still = matchMedia('(prefers-reduced-motion: reduce)').matches, go = (a, z) => still ? 0 : i.animate([{ transform: `scaleX(${a})` }, { transform: `scaleX(${z})` }], { duration: 130, easing: 'steps(5)', fill: 'forwards' }).finished; await go(1, 0); on = on ? 0 : 1; await put(); await go(0, 1); b.onflip?.(on) } finally { busy = 0 } }
  b.onclick = () => b.flip(); b.append(i); put().catch(e => console.error('엽서', e)); return b
}
/** 친구에게 보낼 큰 그림: 앞면과 뒷면을 한 장에 */
export async function pcPhoto(c, who) {
  const Z = 9, W = 1080, X = (W - PW * Z) / 2, H = 70 + PH * Z * 2 + 40 + 110, [e, x] = page(W, H), F = n => `${n}px Galmuri, sans-serif`; await document.fonts.load(F(28), '가'); x.imageSmoothingEnabled = false; x.fillStyle = '#FBE8CB'; x.fillRect(0, 0, W, H)
  let y = 70; for (const u of [await pcFront(c), await pcBack(c)]) { x.fillStyle = '#3a223033'; x.fillRect(X + 9, y + 9, PW * Z, PH * Z); x.drawImage(await load(u), X, y, PW * Z, PH * Z); y += PH * Z + 40 } x.fillStyle = '#A9774A'; x.textAlign = 'center'; x.font = F(28); x.fillText(`${who} · ${pcOf(c.id).n} · 콩알펫`, W / 2, H - 38); return { u: e.toDataURL('image/png'), b: await new Promise(ok => e.toBlob(ok, 'image/png')) }
}
