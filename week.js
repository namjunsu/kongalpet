// 한 주 그림: 금요일 오후부터 일요일까지, 이번 주 그림일기를 한 장으로 모아 준다
import * as E from './engine.js'
const at = d => { const [y, m, t] = d.split('-').map(Number); return new Date(y, m - 1, t, 12) }, key = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
export const NEED = 3, DOW = ['월', '화', '수', '목', '금', '토', '일']
/** 그 날이 든 주의 월요일 */
export const monday = day => { const d = at(day); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return key(d) }
/** 이번 주에 그림이 남은 날들. 월요일부터 */
export function weekOf(s) {
  const T = s.today.day, m = monday(T), L = s.diary.filter(d => d.p && d.name === s.name && d.day !== T && monday(d.day) === m).map(d => ({ day: d.day, p: d.p })); if (s.today.secs >= 60) L.push({ day: T, p: E.sketch(s) })
  return L.sort((a, b) => at(a.day) - at(b.day)).map(d => ({ ...d, w: (at(d.day).getDay() + 6) % 7, t: line(d.p) }))
}
/** 그날을 한마디로 */
export const line = p => p.pal ? `${p.pal.name}${p.went ? '네 놀러 간 날' : E.josa(p.pal.name, '이', '가').slice(p.pal.name.length) + ' 놀러 온 날'}` : p.item ? `${E.FINDS[p.item][0]}의 날` : p.joy ? '많이 쓰다듬은 날' : '조용히 함께한 날'
/** 크게 보여 줄 날. 친구를 만난 날, 귀한 것을 찾은 날, 많이 쓰다듬은 날 순서 */
export const star = L => L.reduce((a, b, i) => { const v = (b.p.pal ? 10 : 0) + (b.p.item ? 1 + E.FINDS[b.p.item][2] * 2 : 0) + (b.p.joy ? 1 : 0); return v >= a[0] ? [v, i] : a }, [-1, 0])[1]
export const weekTime = now => { const d = new Date(now), w = d.getDay(); return w === 5 && d.getHours() >= 15 || w === 6 || w === 0 }
/** 지금 한 주 그림을 권할까 */
export const weekUp = (s, now) => weekTime(now) && !s.egg && !s.out && s.week !== monday(s.today.day) && weekOf(s).length >= NEED
