import { pet } from './art.js'
const MASK = new Set(['night', 'nightmare', 'fog'])
const memo = new Map(), bareJob = s => s.look?.suit !== 'none' && (s.look?.top ?? 'none') === 'none' // 다른 옷을 입으면 복면과 보따리는 내려놓는다
/** 배운 재주를 겉모습으로 바꾼다 */
export function looks(s, face = 'open', legs = 0, tail = 0, pose = 0, rear = 0) {
  const wear = s.look?.suit, other = wear && wear !== 'job' && wear !== 'none' ? wear : null, j = Object.entries(s.jobs).sort((a, b) => b[1] - a[1]), h = other ?? s.combo?.id ?? j.find(([k]) => k !== 'thief')?.[0] ?? j[0]?.[0] ?? null, duo = h === 'night' || !s.combo && !other
  const o = { look: h, stage: s.stage ?? 5, mask: bareJob(s) && (MASK.has(h) || s.jobs.thief && duo) ? 1 : 0, sack: bareJob(s) && s.jobs.thief && duo ? 1 : 0, gold: j.some(([, r]) => r === 3) ? 1 : 0, face, legs, tail, pose, rear, body: s.bsh === 1 || s.bsh === -1 ? s.bsh : 0, ...s.look, suit: wear === 'none' ? 'none' : 'job' }, k = s.pet + JSON.stringify(o)
  if (memo.size > 2500) memo.clear(); if (!memo.has(k)) memo.set(k, pet(s.pet, o)); return memo.get(k)
}
