// 출퇴근 인사. PC와 폰을 오갈 때 다른 쪽에서 있었던 일을 들려준다. 서버로 가는 것은 없다
import { rest } from './holi.js'
const FAR = 4e12, sum = o => Object.values(o ?? {}).reduce((a, b) => a + b, 0), dayOf = t => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}` }
const span = ms => { const m = Math.floor(ms / 6e4); return m < 60 ? `${m}분` : m < 1440 ? `${Math.floor(m / 60)}시간` : `${Math.floor(m / 1440)}일` }
/** to('pc' | 'phone')에 막 도착했다. 들려줄 말을 돌려주고 여기서부터 다시 센다. 할 말이 없으면 '' */
export function landed(s, now, to) {
  if (to === 'pc' && s.sho?.now) delete s.sho.now.w // 폰에서 못 고른 이야기는 펫이 마저 한다. 남겨 두면 PC의 다음 이야기를 막는다
  const a = s.trek, b = { at: now, to, pet: s.petted, foc: s.focused, got: sum(s.finds) }; s.trek = b
  if (!a || a.to === to || !(now - a.at >= 6e5)) return ''
  const n = k => b[k] - a[k], bits = [n('pet') > 0 && `${n('pet')}번 쓰다듬어 줘서 좋았어요`, n('foc') > 0 && `${n('foc')}번 같이 집중했어요`, n('got') > 0 && `물건도 ${n('got')}개 주웠어요`].filter(Boolean).slice(0, 2)
  const week = to === 'pc' && new Date(now).getDay() === 1 && now - a.at > 40 * 36e5
  return `${week ? '주말 잘 쉬고 왔어요' : `${a.to === 'pc' ? 'PC' : '폰'}에서 ${span(now - a.at)} 있다 왔어요`}. ${bits.join('. ') || '푹 쉬었어요'}`
}
export const cleanTrek = t => t && typeof t === 'object' && ['pc', 'phone'].includes(t.to) && ['at', 'pet', 'foc', 'got'].every(k => Number.isFinite(t[k]) && t[k] >= 0 && t[k] <= FAR) ? { at: t.at, to: t.to, pet: t.pet, foc: t.foc, got: t.got } : null
const weekday = (t, o) => !rest(t, o)
/** 퇴근 무렵(평일, 끝나는 시각부터 두 시간)이면 그날 이름, 아니면 ''. 일하는 시간을 안 정했으면 여섯 시로 본다 */
export const offWork = (o, t) => { const h = new Date(t).getHours(), e = o.work ? o.work + 9 : 18; return o.talk && weekday(t, o) && h >= e && h < e + 2 ? dayOf(t) : '' }
/** 출근 무렵(평일 일곱 시부터 열한 시) */
export const toWork = (o, t) => { const h = new Date(t).getHours(); return o.talk && weekday(t, o) && h >= 7 && h < 11 ? dayOf(t) : '' }
/** 퇴근 인사 종류. 1: 폰과 이어 쓰는 사람, 2: 아직 이은 폰이 없어 잇는 법을 알려 줄 사람(세 번까지), 0: 안 한다 */
export const byeKind = (l, t) => l.two && !l.on ? 0 : l.on && l.seen ? +(t - l.seen < 30 * 864e5) : (l.ask ?? 0) < 3 ? 2 : 0
