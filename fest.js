// 명절과 기념일. 그날이 되면 펫이 차려입고, 화면에 놓인 것을 누르면 그날만의 장면과 선물이 나온다. 한 명절에 선물은 한 번. 못 받아도 다음 해에 또 온다
import { CHU, plus, SEOL, ymd } from './holi.js'
// on: 날짜 목록 또는 [월-일...] · hat 직업 모자를 쓰고 있을 때만 바꿔 쓴다 · find 받는 물건 · fx 장면
export const FEST = {
  newyear: { name: '새해', on: ['12-31', '01-01'], hat: 'party', find: 'stardust', hi: '한 해가 바뀌어요! 폭죽을 준비했어요', yes: '새해에도 저랑 놀아 줘요!', prop: '폭죽 상자' },
  seol: { name: '설날', lunar: SEOL, hat: 'gat', find: 'kite', hi: '새해 복 많이 받으세요! 복주머니를 눌러 보세요', yes: '세배할게요! 새해 복 많이 받으세요', prop: '복주머니' },
  valentine: { name: '초콜릿 주고받는 날', on: ['02-14'], hat: 'ribbon', find: 'postit', hi: '오늘은 초콜릿 주고받는 날이래요! 제 것도 있어요', yes: '이건 집사 거예요. 제일 큰 걸로 골랐어요', prop: '초콜릿 상자' },
  kids: { name: '어린이날', on: ['05-05'], hat: 'cap', find: 'cotton', hi: '오늘은 어린이날! 풍선 불어 놨어요', yes: '저도 어린이죠? 집사도 오늘은 어린이 해요', prop: '풍선' },
  chuseok: { name: '추석', lunar: CHU, hat: 'gat', find: 'moonbit', hi: '한가위예요! 송편 빚어 놨어요', yes: '보름달에 소원 빌었어요. 뭔지는 비밀이에요', prop: '송편 접시' },
  ghost: { name: '꼬마 유령의 밤', on: ['10-31'], hat: 'wizard', find: 'tinyghost', hi: '간식 안 주면 장난칠 거예요! 호박등을 눌러 보세요', yes: '히히, 하나도 안 무섭죠? 저는 조금 무서워요', prop: '호박등' },
  stick: { name: '막대과자 데이', on: ['11-11'], hat: 'beret', find: 'snackbar', hi: '막대과자 데이예요! 나눠 먹어요', yes: '제가 긴 쪽 먹을게요. 아니다, 집사가 먹어요', prop: '막대과자' },
  xmas: { name: '크리스마스', on: ['12-24', '12-25'], hat: 'santa', find: 'starcandy', hi: '메리 크리스마스! 트리 밑에 뭔가 있어요', yes: '산타 할아버지가 다녀갔어요! 저 착하게 지냈나 봐요', prop: '트리' },
}
export const FKEYS = Object.keys(FEST), FGIFT = { a: 50, dia: 1 }
/** 오늘의 명절. 음력 명절은 앞뒤 하루까지 */
export function festOf(t) { const k = ymd(t), m = k.slice(5); return FKEYS.find(f => { const q = FEST[f]; return q.on ? q.on.includes(m) : [-1, 0, 1].some(i => q.lunar.includes(ymd(plus(t, i)))) }) ?? '' }
/** 이번 명절의 이름표. 해를 넘기는 새해도 한 번으로 센다 */
export const festTag = (f, t) => { const d = new Date(t); return `${f}-${d.getFullYear() + (f === 'newyear' && d.getMonth() === 11 ? 1 : 0)}` }
export const festReady = (s, t) => { const f = festOf(t); return f && !s.egg && s.opt.fest !== 0 && s.tips.how > 8 && s.fes?.d !== festTag(f, t) ? f : '' }
/** 놓인 것을 눌렀다. 처음이면 선물, 다음부터는 장면만 */
export function festGo(s, t) { const f = festOf(t); if (!f || s.egg || s.opt.fest === 0) return []; const tag = festTag(f, t), first = s.fes?.d !== tag, q = FEST[f]; if (first) { s.fes = { d: tag, n: { ...s.fes?.n, [f]: Math.min(99, (s.fes?.n?.[f] ?? 0) + 1) } }; s.acorn += FGIFT.a; s.dia += FGIFT.dia; s.finds[q.find] = (s.finds[q.find] ?? 0) + 1; s.mood = Math.min(100, s.mood + 15) } return [{ k: 'fest', id: f, first, find: q.find, a: first ? FGIFT.a : 0, dia: first ? FGIFT.dia : 0, name: q.name }] }
export function cleanFes(q) { if (!q || typeof q !== 'object' || !/^[a-z]{2,10}-20\d\d$/.test(q.d) || !Object.hasOwn(FEST, q.d.split('-')[0])) return null; return { d: q.d, n: Object.fromEntries(FKEYS.filter(k => Number.isInteger(q.n?.[k]) && q.n[k] > 0 && q.n[k] < 100).map(k => [k, q.n[k]])) } }
const memo = new WeakMap()
/** 바탕 화면에서 입을 모습. 저장된 옷은 건드리지 않고, 직접 고른 모자가 있으면 그대로 둔다 */
export function dressed(s, t) { const f = s.opt.fest !== 0 && !s.egg ? festOf(t) : ''; if (!f || s.look?.hat !== 'job') return s; if (memo.get(s)?.f !== f) memo.set(s, { f, s: { ...s, look: { ...s.look, hat: FEST[f].hat } } }); return memo.get(s).s }
