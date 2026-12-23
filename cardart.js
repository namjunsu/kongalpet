// 카드 그림. 한 칸 크기를 모두 같게 그리고, 화면에서만 정수배로 키운다.
import { cardOf, daysOf, faceOf, shine } from './cards.js'; import { combo } from './engine.js'; import { SCENES } from './scenes.js'; import { finds } from './art.js'; import { looks } from './look.js'
export const CW = 52, CH = 74 // 카드 칸 수. 그림은 44x50, 아래 18칸은 이름 자리
const load = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u }), INK = '#3a2230', memo = new Map()
/** 테두리: [바탕, 밝은 면, 어두운 면, 이름 자리] */
export const RIM = [['#D9B98C', '#F0DAB4', '#B08B5E', '#FFF8E8'], ['#8CC4E8', '#CDE9F7', '#5F97C2', '#F4FBFF'], ['#C4C0CF', '#F5F3FA', '#8a8596', '#FBFAFF'], ['#F6C945', '#FFF0A8', '#C98F1E', '#FFFBE6'], ['#F39AB0', '#FFFFFF', '#9C7BD0', '#FFFAFD']], BOW = ['#F39AB0', '#F9B97C', '#F6E27A', '#9ED6A0', '#8CC4E8', '#B79BE0']
const star = (x, a, b, c = '#FFFFFF') => { x.fillStyle = c; x.fillRect(a, b - 1, 1, 3); x.fillRect(a - 1, b, 3, 1) }
export async function cardArt(c, days) {
  const s = shine(days), D = cardOf(c.id), k = JSON.stringify([c, s]); if (memo.has(k)) return memo.get(k); const e = document.createElement('canvas'); e.width = CW; e.height = CH; const x = e.getContext('2d'), box = (f, a, b, w, h) => { x.fillStyle = f; x.fillRect(a, b, w, h) }, [m, hi, lo, name] = RIM[s]
  box(INK, 1, 0, CW - 2, CH); box(INK, 0, 1, CW, CH - 2); box(m, 1, 1, CW - 2, CH - 2)
  if (s === 4) for (let b = 1; b < CH - 1; b++) for (let a = 1; a < CW - 1; a++) box(BOW[((a >> 1) + (b >> 1)) / 3 % 6 | 0], a, b, 1, 1)
  box(hi, 1, 1, CW - 2, 1); box(hi, 1, 1, 1, CH - 2); box(lo, 1, CH - 2, CW - 2, 1); box(lo, CW - 2, 1, 1, CH - 2)
  box(INK, 3, 3, 46, 52); x.save(); x.beginPath(); x.rect(4, 4, 44, 50); x.clip(); x.drawImage(await load(SCENES[D.bg]), D.bg ? -Math.min(156, D.x) + 4 : 4, 54 - 88 + 6)
  const f = faceOf(c), p = await load(looks({ ...f, combo: combo(f) }, 'happy')), L = Math.round(26 - p.width / 2) - (D.it ? 5 : 0), G = 50; x.fillStyle = '#1f1a3440'; x.fillRect(L + 3, G - 1, p.width - 6, 2); x.drawImage(p, L, G - p.height)
  if (D.it) { const i = await load(finds[D.it]); x.drawImage(i, Math.min(47 - i.width, L + p.width - 2), G - i.height) } x.restore()
  box(INK, 3, 57, 46, 14); box(name, 4, 58, 44, 12)
  if (s > 1) for (const [a, b] of [[4, 4], [47, 4], [4, 54], [47, 54]].slice(0, s === 2 ? 2 : 4)) star(x, a, b, s === 3 ? '#FFFFFF' : '#FFFBEF')
  if (memo.size > 220) memo.clear(); const u = e.toDataURL(); memo.set(k, u); return u
}
/** 카드 위를 지나가는 빛. 계단처럼 꺾인 띠라서 도트가 살아 있다 */
const foils = {}
export function foil(s) {
  if (!s) return ''; if (foils[s]) return foils[s]; const e = document.createElement('canvas'), W = CW * 3; e.width = W; e.height = CH; const x = e.getContext('2d'), at = CW + 30, wide = [0, 8, 12, 14, 30][s]
  for (let b = 0; b < CH; b++) for (let i = 0; i < wide; i++) { const a = at + i - (b >> 1), edge = i < 2 || i > wide - 3; if (edge && (a + b & 1)) continue; x.fillStyle = s === 4 ? BOW[i / 5 | 0] : s === 3 ? '#FFE27A' : '#FFFFFF'; x.globalAlpha = edge ? .18 : s === 4 ? .3 : .42; x.fillRect(a, b, 1, 1) }
  return foils[s] = e.toDataURL()
}
/** 친구에게 보낼 큰 그림 */
export async function cardPhoto(c, S, day) {
  const Z = 16, W = 1080, X = (W - CW * Z) / 2, Y = 70, H = Y + CH * Z + 210, e = document.createElement('canvas'); e.width = W; e.height = H; const x = e.getContext('2d'), F = n => `${n}px Galmuri, sans-serif`, days = daysOf(S, c), D = cardOf(c.id); await document.fonts.load(F(40), '가')
  x.fillStyle = '#FBE8CB'; x.fillRect(0, 0, W, H); x.imageSmoothingEnabled = false; x.fillStyle = '#3a223033'; x.fillRect(X + 16, Y + 16, CW * Z, CH * Z); x.drawImage(await load(await cardArt(c, days)), X, Y, CW * Z, CH * Z); if (shine(days)) { x.globalCompositeOperation = 'source-over'; x.drawImage(await load(foil(shine(days))), CW + 34, 0, CW, CH, X, Y, CW * Z, CH * Z) }
  x.fillStyle = INK; x.textAlign = 'center'; x.font = F(60); x.fillText(D.n, W / 2, Y + 64 * Z + 20); const words = D.d.split(' '), L = []; let l = ''; x.font = F(38); for (const w of words) { const t = l ? l + ' ' + w : w; if (x.measureText(t).width > W - 150) { L.push(l); l = w } else l = t } L.push(l)
  L.slice(0, 2).forEach((t, i) => x.fillText(t, W / 2, Y + CH * Z + 72 + i * 52)); x.fillStyle = '#A9774A'; x.font = F(28); x.fillText(`${c.n} · ${day} · 콩알펫`, W / 2, H - 28); return { u: e.toDataURL('image/png'), b: await new Promise(ok => e.toBlob(ok, 'image/png')) }
}
