// 스트레스 몬스터: 펫 대신 던지고 누르고 터뜨린다. 규칙과 그림. 펫을 거칠게 다루면 무서워하지만 다정하면 풀린다.
import { DGM } from './dungeon.js'
const M = (name, a, A, top, hi, bye) => ({ name, a, A, top, hi, bye })
export const MON = {
  monday: M('월요일', '#7FA6D9', '#5478B0', ['..oo..........oo..', '..oSo........oSo..', '..oSSo......oSSo..'], '또 왔지롱. 매주 올 거야', '다음 주에 보자고...'),
  night: M('야근', '#6d5aa8', '#4a3b80', ['.......ooo........', '......oYYo........', '.....oYYo.........'], '어디 가? 이제 시작인데', '퇴, 퇴근하세요...'),
  meet: M('회의', '#E9B56A', '#B9833C', ['....oooooooooo....', '....owowowowwo....', '.....oooowoooo....'], '이건 회의로 정하죠. 회의를요', '메일로 드릴게요...'),
  due: M('마감', '#E4766E', '#B0443E', ['....o...oo...o....', '...oyo.oyyo.oyo...', '...oyyoyYYyoyyo...'], '오늘까지예요. 아니, 어제까지', '하루 더 드릴게요...'),
  ping: M('알림 폭탄', '#7CC08A', '#4C8F5E', ['........oo........', '......ooyyoo......', '.....oyyYyyyo.....'], '띠링! 띠링! 띠링!', '무음으로... 바꿀게요...'),
  nag: M('잔소리', '#F39AB0', '#C46482', ['...oo........oo...', '..orro......orro..', '...oo........oo...'], '다 너 잘되라고 하는 말이야', '앞으론... 응원만 할게...'),
}
/* 나쁜 무리: 집을 노리고 스스로 찾아온다. 펫이 혼자 막아선다(strip.js의 guard). 부르기 목록에는 없다 */
export const RAID = { robber: M('도토리 도둑', '#8C8C9A', '#5E5E70', ['...oo........oo...', '..oaao......oaao..', '..oaaao....oaaao..'], '도토리, 내가 좀 가져간다!', '다, 다신 안 올게...'), imp: M('심술 도깨비', '#C56BD6', '#8E3FA3', ['........oo........', '.......oyyo.......', '......oyyYyo......'], '이 집 간식은 이제 내 거다!', '간식은... 네 거야...'), crow: M('욕심 까마귀', '#5A5A72', '#37374C', ['......o.o.o.......', '.....oaoaoao......', '.....oaaaaao......'], '반짝이는 건 다 내놔! 까악!', '까악... 잘못했어...') }; Object.assign(MON, RAID, DGM) /* 던전 몬스터도 같은 몸통으로 그린다. 부르기 목록에는 없다 */
export const HP = 12, BPAY = 4, BMAX = 5, FEAR = 36, SLAM = 12
const BODY = ['.....oooooooo.....', '...ooaaaaaaaaoo...', '..oaawwaaaaaaaao..', '.oaawaaaaaaaaaaao.', '.oaaaaaaaaaaaaaao.'], END = ['oaaaaaaaaaaaaaaaao', 'oAaaaaaaaaaaaaaAAo', '.oAAaaaaaaaaaAAAo.', '..oooooooooooooo..']
const FACE = [['oaaoooaaaaaaoooaao', 'oaaaowaaaaaaowaaao', 'oaaaaaaooooaaaaaao'], ['oaaaooaaaaaaooaaao', 'oaaaowaaaaaaowaaao', 'oaaaaaaaooaaaaaaao'], ['oaaoaoaaaaaaoaoaao', 'oaaaoaaaaaaaaoaaao', 'oaaoaoaowwoaoaoaao']]
/** 얼굴: 0 얄미움, 1 놀람, 2 어질어질 */
export const monster = (k, f, bake, P) => bake([...MON[k].top, ...BODY, ...FACE[f], ...END], { ...P, a: MON[k].a, A: MON[k].A })
const nameOf = (k, n) => String(n ?? '').replace(/[\u0000-\u001f\u200b-\u200f\u2028-\u202e]/g, '').trim().slice(0, 8) || MON[k].name
export const boo = (s, k, n) => Object.hasOwn(MON, k) ? (s.monN = n ? nameOf(k, n) : '', [{ k: 'boo', id: k, name: nameOf(k, n) }]) : []
/** 터뜨렸다. 도토리는 하루 다섯 번까지, 놀기는 얼마든지 */
export function bop(s, k, now) { if (!Object.hasOwn(MON, k) || now - (s.bopAt ?? 0) < 2500 && now >= s.bopAt) return []; s.bopAt = now; const a = (s.today.bop ?? 0) < BMAX ? BPAY : 0; s.today.bop = Math.min(999, (s.today.bop ?? 0) + 1); s.mons = { ...s.mons, [k]: Math.min(99999, (s.mons?.[k] ?? 0) + 1) }; s.acorn += a; s.mood = Math.min(100, s.mood + 5); return [{ k: 'bop', id: k, a }] }
/** 마음 풀기 셋. 도토리는 몬스터와 합쳐 하루 다섯 번까지, 하는 것은 얼마든지 */
export const EASE = { wrap: '뽁뽁이', worry: '걱정 구기기', breath: '같이 숨쉬기' }
export function eased(s, k, now) { if (!Object.hasOwn(EASE, k) || now - (s.bopAt ?? 0) < 2500 && now >= s.bopAt) return []; s.bopAt = now; const a = (s.today.bop ?? 0) < BMAX ? BPAY : 0; s.today.bop = Math.min(999, (s.today.bop ?? 0) + 1); s.acorn += a; s.mood = Math.min(100, s.mood + 5); return [{ k: 'eased', id: k, a }] }
export const bops = s => Object.values(s.mons ?? {}).reduce((a, b) => a + b, 0)
/** 펫을 세게 던졌다. 무서움이 쌓이면 몬스터를 데려와 대신 던지라고 한다 */
export function slam(s) { const was = s.fear ?? 0; s.fear = Math.min(100, was + SLAM); s.mood = Math.max(10, s.mood - 10); return was < FEAR && s.fear >= FEAR ? [{ k: 'scared' }] : [] }
export function soothe(s, n) { const was = s.fear ?? 0; if (!was) return []; s.fear = Math.max(0, was - n); return was >= FEAR && s.fear < FEAR ? [{ k: 'trust' }] : [] }
export function cleanMon(b, s) { const n = (v, m) => Number.isFinite(v) && v > 0 ? Math.min(m, Math.floor(v)) : 0; b.fear = n(s.fear, 100); b.bopAt = n(s.bopAt, 8e15); b.monN = String(s.monN ?? '').slice(0, 8); b.mons = Object.fromEntries(Object.keys(MON).map(k => [k, n(s.mons?.[k], 99999)]).filter(q => q[1])); { const x = n(s.today?.bop, 999); if (x) b.today.bop = x; else delete b.today.bop /* 0이면 적지 않는다(읽는 쪽은 모두 ?? 0). 저장 크기를 아낀다 */ } }
