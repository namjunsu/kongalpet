// 오늘 날짜와 쉬는 날. 한국천문연구원 월력요항(2026~2028년, 2026-12에 확인)을 옮겼다. 나중에 정해진 임시공휴일은 공개 주소의 holidays.json에서 받아 더한다
const Y = {
  2026: { '12-25': '성탄절' },
  2027: { '01-01': '새해 첫날', '02-06': '설 연휴', '02-07': '설날', '02-08': '설 연휴', '02-09': '설날 대체공휴일', '03-01': '삼일절', '05-01': '노동절', '05-03': '노동절 대체공휴일', '05-05': '어린이날', '05-13': '부처님오신날', '06-06': '현충일', '07-17': '제헌절', '07-19': '제헌절 대체공휴일', '08-15': '광복절', '08-16': '광복절 대체공휴일', '09-14': '추석 연휴', '09-15': '추석', '09-16': '추석 연휴', '10-03': '개천절', '10-04': '개천절 대체공휴일', '10-09': '한글날', '10-11': '한글날 대체공휴일', '12-25': '성탄절', '12-27': '성탄절 대체공휴일' },
  2028: { '01-01': '새해 첫날', '01-26': '설 연휴', '01-27': '설날', '01-28': '설 연휴', '03-01': '삼일절', '04-12': '국회의원 선거일', '05-01': '노동절', '05-02': '부처님오신날', '05-05': '어린이날', '06-06': '현충일', '07-17': '제헌절', '08-15': '광복절', '10-02': '추석 연휴', '10-03': '추석', '10-04': '추석 연휴', '10-05': '대체공휴일', '10-09': '한글날', '12-25': '성탄절' },
}, SUN = { '01-01': '새해 첫날', '03-01': '삼일절', '05-01': '노동절', '05-05': '어린이날', '06-06': '현충일', '07-17': '제헌절', '08-15': '광복절', '10-03': '개천절', '10-09': '한글날', '12-25': '성탄절' }
export const SEOL = ['2027-02-07', '2028-01-27', '2029-02-13', '2030-02-03', '2031-01-23', '2032-02-11', '2033-01-31', '2034-02-19', '2035-02-08', '2036-01-28', '2037-02-15', '2038-02-04', '2039-01-24', '2040-02-12'], CHU = ['2027-09-15', '2028-10-03', '2029-09-22', '2030-09-12', '2031-10-01', '2032-09-19', '2033-09-08', '2034-09-27', '2035-09-16', '2036-10-04', '2037-09-24', '2038-09-13', '2039-10-02', '2040-09-21']
let more = {}; const p2 = n => String(n).padStart(2, '0'); export const ymd = t => { const d = new Date(t); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}` }, plus = (t, n) => { const d = new Date(t); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d.getTime() }
/** 받아 온 목록을 더한다. { '2027-05-06': '임시공휴일' }, 빈 글이면 그날을 뺀다 */
export function addHoli(o) { const q = {}; if (o && typeof o === 'object' && !Array.isArray(o)) for (const [k, v] of Object.entries(o).slice(0, 200)) if (/^20\d\d-\d\d-\d\d$/.test(k) && typeof v === 'string' && !/[<>&"]/.test(v)) q[k] = v.slice(0, 20); more = q; return q }
/** 쉬는 날이면 이름, 아니면 빈 글 */
export function holiday(t) { const k = ymd(t), y = +k.slice(0, 4), m = k.slice(5); if (Object.hasOwn(more, k)) return more[k]; if (Y[y]) return Y[y][m] ?? ''; if (y < 2027) return ''; for (const [L, n] of [[SEOL, '설'], [CHU, '추석']]) for (const i of [0, -1, 1]) if (L.includes(ymd(plus(t, i)))) return i ? n + ' 연휴' : n === '설' ? '설날' : n; return SUN[m] ?? '' }
// 쉬는 날은 사람마다 다르다. o.offd 쉬는 요일(일=1, 월=2 ... 토=64를 더한 수, 처음은 토일), o.red 1이면 공휴일에도 일한다
const week = (t, o) => !!((o?.offd ?? 65) >> new Date(t).getDay() & 1)
export const rest = (t, o) => week(t, o) || !o?.red && !!holiday(t)
const WD = '일월화수목금토', be = n => ((n.charCodeAt(n.length - 1) - 44032) % 28 ? '이에요' : '예요')
export const dateOf = t => { const d = new Date(t); return `${d.getMonth() + 1}월 ${d.getDate()}일 ${WD[d.getDay()]}요일` }
/** 다음 공휴일(원래 쉬는 요일과 겹치지 않는 것). { n 며칠 뒤, name, t } */
export function nextOff(t, o) { for (let n = 1; n < 200; n++) { const q = plus(t, n), h = holiday(q); if (h && !week(q, o)) return { n, name: h, t: q } } return null }
/** 며칠을 이어서 쉬나(그날을 넣어서 앞뒤로) */
export function run(t, o) { let n = 1; for (let i = -1; i > -30 && rest(plus(t, i), o); i--) n++; for (let i = 1; i < 30 && rest(plus(t, i), o); i++) n++; return n }
const day1 = n => n === 1 ? '내일' : n === 2 ? '모레' : `${n}일 뒤`, eun = n => day1(n) + (n === 1 ? '은' : '는'), ra = n => be(n) === '예요' ? '라' : '이라', off1 = (t, o) => { const q = nextOff(t, o); if (!q) return null; let s = q.n; while (s > 1 && rest(plus(t, s - 1), o)) s--; return { ...q, r: run(q.t, o), s, on: s === 1 && rest(t, o) } }
/** 화면에 적을 한 줄 */
export function offLine(t, o) {
  const h = holiday(t), q = off1(t, o); if (h) return rest(t, o) ? `오늘은 ${h}, 쉬는 날이에요` : `오늘은 ${h}`; if (!q) return ''; const d = `${q.n < 3 ? day1(q.n) : `${dateOf(q.t)}(${day1(q.n)})`} ${q.name}`; if (o?.red) return d
  return d + (q.r > 2 && !q.on ? ` · ${q.s < q.n ? day1(q.s) + '부터 ' : ''}${q.r}일 이어서 쉬어요` : ' · 쉬는 날이에요')
}
/** 아침 인사. 가까운 공휴일이 있을 때만 덧붙이고, 그날 일하는 사람에게는 쉬라고 하지 않는다 */
export function dateSay(t, o) {
  const h = holiday(t), a = `오늘은 ${dateOf(t)}이에요`, mine = (o?.offd ?? 65) !== 65 && week(t, o); if (h) return rest(t, o) ? `${a}. ${h}${be(h)}! 푹 쉬어요` : `${a}. ${h}에도 일하는 집사, 제가 응원할게요!`; if (mine) return `${a}. 오늘은 쉬는 날이죠? 푹 쉬어요`
  const q = off1(t, o); if (!q || q.n > 7) return a; if (o?.red) return q.n < 3 ? `${a}. ${eun(q.n)} ${q.name}${be(q.name)}` : a; if (q.s < q.n && !q.on) return `${a}. ${day1(q.s)}부터 ${q.r}일 이어서 쉬어요. ${q.name}${be(q.name)}!`; return `${a}. ${eun(q.n)} ${q.name}${ra(q.name)} 쉬는 날이에요!${q.r > 2 && !q.on ? ` ${q.r}일 이어서 쉬어요` : ''}`
}
