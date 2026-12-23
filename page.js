// 그림일기 그림과, 친구에게 보낼 한 장짜리 사진. 모두 이 기기 안에서 그린다.
import * as E from './engine.js'; import { finds } from './art.js'; import { looks } from './look.js'; import { roomPic, RW, RH } from './room.js'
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
  box('#FBE8CB', 0, 0, W, H); box('#3a2230', 28, 28, W - 56, H - 56); box('#FFFBEF', 36, 36, W - 72, H - 72); x.textBaseline = 'alphabetic'; x.fillStyle = '#3a2230'; x.font = F(50); x.fillText(`${d.name}의 그림일기`, M, 128); x.font = F(36); x.fillStyle = '#7a4a34'; x.textAlign = 'right'; x.fillText(`${m}월 ${t}일`, W - M, 126); x.textAlign = 'left'
  box('#3a2230', M - 6, 172, IW + 12, IH + 12); x.imageSmoothingEnabled = false; x.drawImage(await load(await scene(d.day, d.p)), M, 178, IW, IH); L.forEach((s, i) => { box('#EADBBB', M, T + i * LH + 18, W - M * 2, 3); x.fillStyle = '#3a2230'; x.font = F(40); x.fillText(s, M, T + i * LH) })
  x.fillStyle = '#A9774A'; x.font = F(28); x.textAlign = 'right'; x.fillText('콩알펫', W - M, H - 62); return { u: c.toDataURL('image/png'), b: await new Promise(ok => c.toBlob(ok, 'image/png')) }
}
