// 개발자가 모두에게 보내는 선물. 공개 주소의 gifts.json을 앱이 받아 가고, 한 집에 한 번만 준다. 누가 받았는지는 어디에도 보내지 않는다
// [{ "id": "2027-seol", "t": "새해 복 많이 받아요!", "acorn": 100, "dia": 3, "from": "2027-02-06", "to": "2027-02-09" }]  from과 to는 그날을 넣는다
import { ymd } from './holi.js'
export const BLESS = { acorn: 500, dia: 30, keep: 200 }, MINE1 = { acorn: 99999, dia: 999 } // MINE1: 내 컴퓨터에만 둔 my-gifts.json에서 줄 수 있는 만큼
const ID = v => typeof v === 'string' && /^[\w-]{1,30}$/.test(v), D = v => typeof v === 'string' && /^20\d\d-\d\d-\d\d$/.test(v), num = (v, m) => Number.isInteger(v) && v > 0 ? Math.min(v, m) : 0
/** 받아 온 목록에서 쓸 수 있는 것만. 하나가 틀려도 나머지는 쓴다 */
export function gifts(o, max = BLESS) { const L = [], seen = new Set(); for (const q of Array.isArray(o) ? o.slice(0, 50) : []) { if (!q || typeof q !== 'object' || !ID(q.id) || seen.has(q.id) || !D(q.from) || !D(q.to) || q.from > q.to || typeof q.t !== 'string') continue; const acorn = num(q.acorn, max.acorn), dia = num(q.dia, max.dia), t = q.t.replace(/[\u0000-\u001f\u200b-\u200f\u2028-\u202e<>&"]/g, '').trim().slice(0, 60); if (!t || !acorn && !dia) continue; seen.add(q.id); L.push({ id: q.id, t, acorn, dia, from: q.from, to: q.to }) } return L }
/** 줄 때가 됐으면 하나. 처음 안내가 끝났고, 숨거나 집중하는 중이 아니고, 집사가 자리에 있을 때 */
export function bless(s, L, now, idle, busy) {
  if (!L.length || busy || s.egg || s.hide || s.focus || s.visit || s.tips.how < 9 || idle > 60 || s.today.near < 60) return []; const d = ymd(now), q = L.find(q => q.from <= d && d <= q.to && !s.bls.includes(q.id)); if (!q) return []
  s.bls = [...s.bls, q.id].slice(-BLESS.keep); s.acorn += q.acorn; s.dia += q.dia; return [{ k: 'bless', t: q.t, a: q.acorn, d: q.dia }]
}
export const said = e => `${e.t} ${[e.a && `도토리 ${e.a}개`, e.d && `다이아 ${e.d}개`].filter(Boolean).join('와 ')}를 받았어요`
export const cleanBls = v => [...new Set(Array.isArray(v) ? v.filter(ID) : [])].slice(-BLESS.keep)
