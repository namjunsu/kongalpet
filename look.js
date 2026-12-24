import { pet } from './art.js'
const MASK = new Set(['night', 'nightmare', 'fog'])
const memo = new Map()
/** 배운 재주를 겉모습으로 바꾼다 */
export function looks(s, face = 'open', legs = 0, tail = 0, pose = 0) {
  const wear = s.look?.suit, other = wear && wear !== 'job' && wear !== 'none' ? wear : null, j = Object.entries(s.jobs).sort((a, b) => b[1] - a[1]), h = other ?? s.combo?.id ?? j.find(([k]) => k !== 'thief')?.[0] ?? j[0]?.[0] ?? null, duo = h === 'night' || !s.combo && !other
  const o = { look: h, stage: s.stage ?? 5, mask: wear !== 'none' && (MASK.has(h) || s.jobs.thief && duo) ? 1 : 0, sack: wear !== 'none' && s.jobs.thief && duo ? 1 : 0, gold: j.some(([, r]) => r === 3) ? 1 : 0, face, legs, tail, pose, ...s.look, suit: wear === 'none' ? 'none' : 'job' }, k = s.pet + JSON.stringify(o)
  if (!memo.has(k)) memo.set(k, pet(s.pet, o)); return memo.get(k)
}
