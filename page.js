// 그림일기 그림과, 친구에게 보낼 한 장짜리 사진. 모두 이 기기 안에서 그린다.
import * as E from './engine.js'; import { bake, bits, finds, minis, P } from './art.js'; import { firstArt } from './firstart.js'; import { looks } from './look.js'; import { roomPic, RW, RH } from './room.js'; import { DOW, star } from './week.js'
const load = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u }), face = (c, f) => looks({ ...c, combo: E.combo(c) }, f), memo = new Map()
const YARD = { wall: 'flower', floor: 'grass', win: 'none', left: 'none', right: 'none', hang: 'none', rug: 'none' }, noon = d => { const [y, m, t] = d.split('-'); return new Date(+y, m - 1, +t, 14).getTime() }
/** 방 크기 그대로의 도트 그림 */
export async function scene(day, p) {
  const k = day + JSON.stringify(p); if (memo.has(k)) return memo.get(k); const c = document.createElement('canvas'); c.width = RW; c.height = RH; const x = c.getContext('2d'), put = async (u, l, b, flip) => { const i = await load(u); x.save(); if (flip) { x.translate(l * 2 + i.width, 0); x.scale(-1, 1) } x.drawImage(i, l, b - i.height); x.restore() }
  x.drawImage(await load(roomPic(p.went ? { ...p.room, ...pick(YARD) } : p.room, noon(day))), 0, 0); const f = p.joy ? 'happy' : 'open', two = !!p.pal
  await put(face(p.me, f), two ? 27 : 41, 57); if (two) await put(face(p.pal, 'happy'), 55, 57, 1); if (p.item) { const i = await load(finds[p.item]); x.drawImage(i, two ? 52 - (i.width >> 1) : 66, (two ? 58 : 57) - i.height) }
  let o = c; if (p.went || ['left', 'right', 'win', 'hang'].every(k => p.room[k] === 'none')) { o = document.createElement('canvas'); o.width = 78; o.height = 45; o.getContext('2d').drawImage(c, -13, -14) } // 빈 방이면 가까이서 본 그림으로
  if (memo.size > 40) memo.clear(); const u = o.toDataURL(); memo.set(k, u); return u
}
const pick = o => Object.fromEntries(Object.entries(o).filter(([a, b]) => b in E.ROOM[a])) // 있는 꾸미기만
/** 친구에게 보낼 사진. 글이 길면 아래로 늘어난다 */
export async function photo(d) {
  const W = 1080, M = 72, S = 9, IW = RW * S, IH = RH * S, x0 = document.createElement('canvas').getContext('2d'), F = n => `${n}px Galmuri, sans-serif`; await document.fonts.load(F(40), '가'); x0.font = F(40)
  const L = []; for (const s of d.m.split(/(?<=[.!?]) /)) { let l = ''; for (const w of s.split(' ')) { const t = l ? l + ' ' + w : w; if (l && x0.measureText(t).width > W - M * 2) { L.push(l); l = w } else l = t } L.push(l) }
  const LH = 74, T = 178 + IH + 96, H = T + L.length * LH + 86, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), [, m, t] = d.day.split('-'), box = (col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h) }
  box('#FBE8CB', 0, 0, W, H); box('#3a2230', 28, 28, W - 56, H - 56); box('#FFFBEF', 36, 36, W - 72, H - 72); x.textBaseline = 'alphabetic'; x.fillStyle = '#3a2230'; x.font = F(50); x.fillText(d.title ?? `${d.name}의 그림일기`, M, 128); x.font = F(36); x.fillStyle = '#7a4a34'; x.textAlign = 'right'; x.fillText(`${m}월 ${t}일`, W - M, 126); x.textAlign = 'left'
  box('#3a2230', M - 6, 172, IW + 12, IH + 12); x.imageSmoothingEnabled = false; x.drawImage(await load(await scene(d.day, d.p)), M, 178, IW, IH); L.forEach((s, i) => { box('#EADBBB', M, T + i * LH + 18, W - M * 2, 3); x.fillStyle = '#3a2230'; x.font = F(40); x.fillText(s, M, T + i * LH) })
  x.fillStyle = '#A9774A'; x.font = F(28); x.textAlign = 'right'; x.fillText('콩알펫', W - M, H - 62); return { u: c.toDataURL('image/png'), b: await new Promise(ok => c.toBlob(ok, 'image/png')) }
}
/** 첫 일주일의 편지 한 장. L은 [며칠째, 그림, 글], n은 센 것 */
export async function firstPic(s, L, n) {
  const W = 1080, M = 72, S = 9, IW = RW * S, IH = RH * S, F = n => `${n}px Galmuri, sans-serif`; await document.fonts.load(F(40), '가'); const LH = 92, T = 268 + IH, H = T + L.length * LH + 226, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), box = (col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h) }, txt = (t, z, col, a, b, w, al = 'left') => { for (; x.font = F(z), w && x.measureText(t).width > w && z > 24;) z -= 2; x.fillStyle = col; x.textAlign = al; x.fillText(t, a, b) }
  box('#FBE8CB', 0, 0, W, H); box('#3a2230', 28, 28, W - 56, H - 56); box('#FFFBEF', 36, 36, W - 72, H - 72); txt(`${s.name}의 첫 일주일`, 52, '#3a2230', M, 128, 600); txt('받는 사람: 여기', 30, '#7a4a34', W - M, 96, 0, 'right'); txt(`보낸 사람: ${s.name}`, 30, '#7a4a34', W - M, 138, 0, 'right')
  const put = async (u, k, a, b, up) => { const i = await load(u); x.imageSmoothingEnabled = false; x.drawImage(i, a - i.width * k / 2, b - i.height * k / (up ? 1 : 2), i.width * k, i.height * k) }, A = firstArt(bake, P); box('#3a2230', M - 6, 172, IW + 12, IH + 12); x.imageSmoothingEnabled = false; x.drawImage(await load(roomPic(s.room, Date.now())), M, 178, IW, IH); await put(A('open'), S, M + IW * .68, 178 + 57 * S, 1); await put(face(s, 'happy'), S, M + IW * .42, 178 + 57 * S, 1)
  const I = { meet: bits.heart, key: finds.oldkey, trait: minis.star, box: A('box'), post: minis.letter, ptl: A('sign'), open: A('page') }
  for (const [i, [d, k, t]] of L.entries()) { const y = T + i * LH; txt(`${d}일`, 32, '#A9774A', M, y); await put(I[k], 4, M + 130, y - 12); txt(t, 38, '#3a2230', M + 196, y, W - M * 2 - 196); box('#EADBBB', M, y + 28, W - M * 2, 3) }
  const y = T + L.length * LH; txt([s.petted && `쓰다듬기 ${s.petted}번`, n.fed && `간식 ${n.fed}번`, s.earned && `벌어 온 도토리 ${s.earned}개`].filter(Boolean).join(' · ') || '별일 없었던 날도 다 적어 뒀어요', 32, '#7a4a34', M, y + 12, W - M * 2); txt('추신. 착불이에요. 이미 도토리로 냈어요', 32, '#7a4a34', M, y + 66, W - M * 2 - 160)
  txt('콩알펫', 28, '#A9774A', W - M, H - 62, 0, 'right'); return { u: c.toDataURL('image/png'), b: await new Promise(ok => c.toBlob(ok, 'image/png')) }
}
/** 한 주를 한 장으로. 제일 특별한 날은 크게, 나머지는 작게 */
export async function weekPic(name, L) {
  const W = 1080, M = 72, F = n => `${n}px Galmuri, sans-serif`, best = star(L), rest = L.filter((_, i) => i !== best), two = rest.length % 3 && rest.length < 5 ? 1 : 0, N = two ? 2 : 3, CW = two ? 456 : 312, CH = two ? 264 : 180, GX = two ? 24 : 18, LINE = CH + 106, rows = Math.ceil(rest.length / N), T = 178 + RH * 9, B = T + 122, H = B + rows * LINE + 84; await document.fonts.load(F(40), '가')
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), box = (col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h) }, txt = (s, n, col, a, b, w, al = 'left') => { x.font = F(n); x.fillStyle = col; x.textAlign = al; if (x.measureText(s).width > w) { while (s && x.measureText(s + '…').width > w) s = s.slice(0, -1); s += '…' } x.fillText(s, a, b) }, md = d => { const [, m, t] = d.split('-'); return `${m}월 ${t}일` }
  const draw = async (d, a, b, w, h, e, near) => { box('#3a2230', a - e, b - e, w + e * 2, h + e * 2); x.imageSmoothingEnabled = false; const i = await load(await scene(d.day, d.p)); if (near) x.drawImage(i, i.width - 76 >> 1, i.height - 45, 76, 44, a, b, w, h); else x.drawImage(i, a, b, w, h) }
  box('#FBE8CB', 0, 0, W, H); box('#3a2230', 28, 28, W - 56, H - 56); box('#FFFBEF', 36, 36, W - 72, H - 72); txt(`${name}의 한 주`, 50, '#3a2230', M, 128, 560); txt(L.length > 1 ? `${md(L[0].day)} ~ ${md(L.at(-1).day)}` : md(L[0].day), 32, '#7a4a34', W - M, 126, 370, 'right')
  const b = L[best]; await draw(b, M, 172, RW * 9, RH * 9, 6); txt(DOW[b.w] + '요일', 32, '#A9774A', M, T + 58, 150); txt(b.t, 40, '#3a2230', M + 130, T + 60, W - M * 2 - 130)
  for (const [i, d] of rest.entries()) { const r = i / N | 0, n = Math.min(N, rest.length - r * N), a = (W - n * CW - (n - 1) * GX) / 2 + i % N * (CW + GX), y = B + r * LINE; await draw(d, a, y, CW, CH, 4, two); txt(DOW[d.w], 28, '#A9774A', a, y + CH + 46, 40); txt(d.t, 28, '#3a2230', a + 40, y + CH + 46, CW - 40) }
  txt('콩알펫', 28, '#A9774A', W - M, H - 58, 300, 'right'); return { u: c.toDataURL('image/png'), b: await new Promise(ok => c.toBlob(ok, 'image/png')) }
}
