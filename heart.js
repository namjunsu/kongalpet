import { FEAR, slam, soothe } from './monster.js'
// 알, 등급, 감정, 작별. 사람을 벌주지 않는다: 펫은 아프거나 죽거나 스스로 떠나지 않는다.
/** 등급. 돈으로 뽑지 않고 새 알마다 한 번 정해진다. p는 백분율 */
export const TIER = [{ name: '보통', p: 70 }, { name: '희귀', p: 22, coat: '새벽 벚꽃' }, { name: '특별', p: 6, coat: '오로라' }, { name: '레전더리', p: 2, coat: '황금빛' }]
export const EGG = 240 // 품는 시간(초). 쓰다듬으면 줄어든다
/** 보통이 두 번 이어지면 다음은 희귀부터 */
export function rollRare(album, rnd) { const l = album.filter(a => a.egg).slice(-2), sure = l.length === 2 && l.every(a => !a.rare); let r = rnd() * 100, k = 0; for (; k < 3 && r >= TIER[k].p; k++) r -= TIER[k].p; return sure ? Math.max(1, k) : k }
export const FEEL = {
  joy: ['신났어요', '같이 있어서 기분이 최고예요', '♥'], calm: ['편안해요', '느긋하게 하루를 보내고 있어요', '♪'], bored: ['심심해요', '공을 던져 주거나 쓰다듬어 주면 좋아해요', '…'],
  scared: ['무서워해요', '세게 던져져서 놀랐어요. 천천히 여러 번 쓰다듬어 주세요', '…'],
  miss: ['반가워요', '바빴죠? 저는 잘 지내고 있었어요. 한 번 안아 주세요', '!'], sulk: ['삐졌어요', '너무 많이 들었다 놨어요. 쓰다듬어 주면 풀려요', '흥'],
}
/** 지금 기분. 못 만난 시간과 놀아 준 정도에서 나온다 */
export const feel = (s, now) => (s.fear ?? 0) >= FEAR ? 'scared' : s.sulk > now ? 'sulk' : now - s.care > 72 * 36e5 ? 'miss' : s.mood >= 75 ? 'joy' : s.mood < 35 ? 'bored' : 'calm'
const UP = { feed: 15, gift: 6, did: 8, look: 4, buy: 6, stroke: 6 }
/** 놀아 준 일을 마음에 새긴다 */
export function care(s, n, a, now) {
  if (!UP[n]) return []; if (n === 'did' && a[0] === 'slam') return slam(s); const ev = [], was = feel(s, now), quick = now - s.care < 4000
  if (n === 'did' && a[0] === 'lift') { s.lifts = [...s.lifts.filter(t => now - t < 6e4), now].slice(-6); if (s.lifts.length === 6 && !(s.sulk > now)) { s.sulk = now + 18e4; s.lifts = []; return [{ k: 'sulk' }] } }
  if (n === 'stroke') ev.push(...soothe(s, 3)); if (n === 'feed') ev.push(...soothe(s, 6))
  if (n === 'stroke' && s.sulk > now) { s.sulk -= 6e4; if (s.sulk <= now) { s.sulk = 0; ev.push({ k: 'sorry' }) } }
  s.mood = Math.min(100, s.mood + (quick ? 1 : UP[n])); s.care = now; if (was === 'miss') ev.push({ k: 'hug' }); return ev
}
export const fade = (s, sec, sleep) => { s.mood = Math.max(20, s.mood - sec / (sleep ? 900 : 240)) }
/** 떠나보낼 때 받는 편지 */
export function letter(o, josa) { const d = Math.max(1, Math.round((new Date(o.to).setHours(0, 0, 0, 0) - new Date(o.born).setHours(0, 0, 0, 0)) / 864e5) + 1); return [
  d > 1 ? `우리가 함께한 날이 ${d}일이나 돼요.` : '짧았지만 오늘 하루가 참 좋았어요.',
  o.pets ? `${o.pets}번 쓰다듬어 준 손이 참 따뜻했어요.` : '곁에 있어 줘서 든든했어요.', o.fav ? `${josa(o.fav, '을', '를')} 나눠 먹던 날도 잊지 않을게요.` : '',
  '바쁜 날에도 가끔 저를 봐 준 거, 다 알고 있었어요.', ...(o.here ? ['저는 여기가 제일 좋아요. 다른 데는 안 가 봐서 잘 모르지만, 안 가 봐도 알아요.', '새 아이가 와도 가끔 저를 봐 줄 거죠? 자리는 조금만 있으면 돼요.'] : ['저는 이제 더 넓은 곳으로 놀러 가요. 울지 마세요. 앨범에서 언제든 만날 수 있어요.', '새로 올 아이도 많이 예뻐해 주세요. 고마웠어요.'])].filter(Boolean) }
