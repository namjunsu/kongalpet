// 떠돌이 상인: 언제 올지 모르게 불쑥 왔다가, 몇 시간 뒤에 짐을 싸서 떠난다. 운에 맡기는 물건은 도토리로만 팔고, 다이아 값(y)은 무엇인지 보이는 물건에만 매긴다. 진짜 돈은 받지 않는다
const p2 = n => String(n).padStart(2, '0'), dayOf = t => { const d = new Date(t); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}` }, gap = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5)
/** 같은 날에는 늘 같은 물건 */
const seed = t => { let a = 2166136261; for (const c of t) a = Math.imul(a ^ c.charCodeAt(0), 16777619); return () => { a = a + 0x6D2B79F5 | 0; let b = Math.imul(a ^ a >>> 15, 1 | a); b = b + Math.imul(b ^ b >>> 7, 61 | b) ^ b; return ((b ^ b >>> 14) >>> 0) / 4294967296 } }
export const PED = { from: 3, luck: 2 / 6, moon: .4, night: .2, warn: 9e5, stay: [150, 240], bag: 40, cost: [20, 60, 150, 500], only: 1800, off: .7, odds: [60, 28, 10, 2] }, one1 = (name, title, pet, look, x) => ({ name, title, pet, stage: 5, lv: 1, rare: 0, jobs: {}, egg: 0, look, ...x })
/** 상인 여섯. 뒤의 셋은 오는 때가 정해져 있다: capybara 날마다 낮에, squirrel 정각에 5분만, arcticfox 한 달 넘게 기다려야 한 번.
 * 상인 셋. 낮에는 너구리나 달토끼가, 밤에는 부엉이가 온다 */
export const SELLERS = {
  raccoon: one1('도롱', '떠돌이 상인', 'raccoon', { hat: 'bucket', back: 'pack' }, { hi: ['지나가던 길이에요. 천천히 보고 가요', '또 만났네요. 오늘 물건 괜찮아요', '단골 오셨네! 좋은 건 따로 빼 뒀지요'], call: ['구경은 공짜예요!', '이런 물건, 다른 데는 없어요', '어디서 왔냐고요? 저기 멀리서요', '발길 닿는 대로 다녀요'] }),
  rabbit: one1('달콩', '달토끼 떡장수', 'rabbit', { hat: 'straw', back: 'bindle' }, { hi: ['달에서 막 찧어 왔어요. 따끈할 때 드세요', '지난번 간식은 입에 맞았어요?', '단골손님 몫은 제일 큰 걸로 담아 뒀어요!'], call: ['간식 왔어요, 간식!', '배고프면 일도 안 되잖아요', '달에서 콩콩 찧어 왔어요', '한 입만 먹어도 기운이 나요'] }),
  owl: one1('부우', '부엉이 밤 가게', 'owl', { hat: 'wizard', back: 'pack' }, { hi: ['쉿, 밤에만 여는 가게예요', '아직 안 주무셨네요. 불 켜 두길 잘했어요', '늘 오시던 분이군요. 오늘 꿈은 좋은 게 들어왔어요'], call: ['밤에만 열어요. 부엉', '별이랑 꿈을 팔아요', '늦게까지 고생이 많네요', '구경만 하고 푹 자도 돼요'] }),
  capybara: one1('카피', '만물상 아저씨', 'capybara', { hat: 'bucket', back: 'pack' }, { come: '왔습니다. 천천히들 보세요', bye: '내일도 올게요. 밥 잘 챙겨 먹고요', foot: '날마다 낮 12시가 지나면 45분쯤 있다 가요', hi: ['날마다 이맘때 와요. 천천히 보세요', '오늘도 고생 많았어요. 구경하고 가요', '우리 단골 왔네. 앉아서 봐요'], call: ['급할 것 없어요. 천천히요', '점심은 먹었어요?', '정각에 5분만 여는 다람쥐, 본 적 있어요?', '별똥별 여우는 나도 딱 한 번 봤어요', '내일도 이맘때 올게요'] }),
  squirrel: one1('번개', '정각 다람쥐', 'squirrel', { hat: 'propel', back: 'pack' }, { come: '5분만 열어요! 빨리빨리!', bye: '시간 끝! 다음 정각에 봐요!', foot: '정각에 와서 딱 5분만 있어요. 하루에 두 번, 몇 시인지는 비밀이에요', hi: ['반값이에요! 5분만이에요!', '또 만났네요! 시간 없어요, 얼른요!', '단골이다! 얼른 골라요, 얼른!'], call: ['반값! 지금만 반값!', '째깍째깍, 시간 가요!', '생각은 짧게, 선택은 빠르게!'] }),
  arcticfox: one1('유성', '별똥별 여우', 'arcticfox', { hat: 'comet', back: 'none' }, { come: '별을 따라오다 보니 여기네요', bye: '다음 별똥별이 떨어질 때 다시 올게요', foot: '한 달 넘게 기다려야 한 번 올까 말까 해요. 두 시간쯤 있어요', hi: ['나를 본 건 큰 행운이에요', '별이 우리를 또 만나게 했네요', '당신에게는 별이 자주 떨어지네요'], call: ['하늘에서 주운 것들이에요', '별빛을 조금 나눠 줄게요', '소원은 빌었어요?'] }),
}
/** 다이아로 사는 것: [이름, 설명]. up 자라는 날을 앞당긴다, h 몇 시간 가나 */
export const POTION = { milk: { name: '쑥쑥 우유', up: 1, d: '성장을 하루 앞당겨요' }, starmilk: { name: '별빛 우유', up: 3, d: '성장을 사흘 앞당겨요' }, big: { name: '커져라 사탕', h: 1, d: '한 시간 동안 몸이 커져요' }, twinkle: { name: '반짝 사탕', h: 1, d: '한 시간 동안 걸을 때마다 반짝여요' }, sack: { name: '도토리 자루', acorn: 80, d: '도토리 80개가 들어 있어요' } }
/** 떠난다고 알리는 때. 5분짜리는 1분 앞 */
export const warnOf = p => p?.w === 'squirrel' ? 6e4 : PED.warn, SKY = ['comet', 'aurora']
/** 정각 다람쥐가 오는 두 시각 */
export function bells(s, now) { const r = seed(s.uid + dayOf(now) + '정각'), a = 10 + (r() * 12 | 0), b = 10 + (a - 10 + 1 + (r() * 11 | 0)) % 12; return [a, b] }
/** 정해진 때에 오는 셋. sd: 여우가 다녀간 날, fk: 다람쥐가 다녀간 시각, cd: 아저씨가 다녀간 날 */
function timed(s, now) {
  const p = s.ped, d = dayOf(now), t = new Date(now), H = t.getHours(), M = t.getMinutes(), n = gap(p.sd ?? p.d, d), r = seed(s.uid + d + '별'), lucky = n > 75 || r() < 1 / 30
  if (n > 9 && lucky && H < 23 && H >= 10 + (r() * 11 | 0)) return 'arcticfox'; if (M < 2 && p.fk !== `${d} ${H}` && bells(s, now).includes(H)) return 'squirrel'; return p.cd !== d && H > 11 && H < 22 && M < 50 ? 'capybara' : ''
}
export const EAT = [10, 30, 80, 250], NIGHT = ['glim', 'moonchair', 'musicbox'], sellerOf = p => SELLERS[p?.w] ?? SELLERS.raccoon, soldBy = k => SELLERS[SKY.includes(k) ? 'arcticfox' : NIGHT.includes(k) ? 'owl' : 'raccoon'].title
export const HELLO = p => sellerOf(p).hi[p.n >= 20 ? 2 : p.n >= 5 ? 1 : 0]
/** 지금 불쑥 올까. 운 좋은 날의 정해 둔 시각이 지나고, 집사가 자리에 있을 때 온다. 처음에는 바로 오고, 이틀 내리 오지 않고, 열흘 넘게 비우지 않는다. 밤 가게는 낮 상인이 오지 않은 날의 덤이다. 누가 오는지를 돌려준다 */
export function comes(s, now, idle = 0) { if (s.egg || s.days < PED.from || idle > 120 || new Date(now).getHours() < 7 || s.ped && now >= s.ped.at - 6e5 && now < s.ped.to + 6e4) return ''; const late = s.ped && new Date(now).getHours() > 18 && s.ped.cd !== dayOf(now) ? timed(s, now) : ''; return late || roams(s, now, idle) || (s.ped ? timed(s, now) : '') }
function roams(s, now, idle) { const d = dayOf(now), p = s.ped, H = new Date(now).getHours(); if (s.egg || s.days < PED.from || H < 7 || idle > 120) return ''; if (!p) return H > 21 ? '' : 'raccoon'; const n = gap(p.d, d), r = seed(s.uid + d), day = n > 9 || r() < PED.luck, at = 10 + r() * 9, h = H + new Date(now).getMinutes() / 60, w = r() < PED.moon ? 'rabbit' : 'raccoon', dark = r() < PED.night; if (n < 2) return ''; return day ? H < 22 && h >= at ? w : '' : dark && h >= 20.5 ? 'owl' : '' }
export const here = (s, now) => !!s.ped && now >= s.ped.at - 6e5 && now < s.ped.to && !s.egg
/** 떠날 때가 됐나: soon 곧 떠난다, go 방금 떠났다, late 못 본 사이 떠났다. 한 번씩만 */
export function leaving(s, now) { const p = s.ped; if (!p || p.st > 1) return ''; if (now >= p.to) { p.st = 2; return now - p.to < 6e5 ? 'go' : 'late' } if (!p.st && p.to - now <= warnOf(p)) { p.st = 1; return 'soon' } return '' }
/** 남은 시간을 말로 */
export const leftOf = (s, now) => { if (s.ped.w === 'squirrel') return `${Math.max(1, Math.ceil((s.ped.to - now) / 6e4))}분 뒤에 떠나요`; const m = Math.max(0, Math.ceil((s.ped.to - now) / 6e5) * 10); return m <= 10 ? '이제 곧 떠나요' : `${m >= 60 ? `${m / 60 | 0}시간${m % 60 ? ' ' : ''}` : ''}${m % 60 ? `${m % 60}분` : ''}쯤 뒤에 떠나요` }
/** 물건을 푼다. goods: { finds: [[id, 귀함]], decor: [[id, 값]], wear, room, only: [id] } 모두 아직 없는 것 */
export function unpack(s, now, goods, w = 'raccoon') {
  const d = dayOf(now), r = seed(d + s.uid + 'goods'), one = l => l.length ? l.splice(Math.min(l.length - 1, r() * l.length | 0), 1)[0] : null, L = [], cut = c => Math.max(10, Math.round(c * PED.off / 10) * 10), near = l => { const q = l.filter(x => x[1] <= Math.max(700, s.acorn * 3)); return q.length ? q : l }
  const fresh = goods.finds.filter(q => !s.finds[q[0]]), rest = goods.finds.filter(q => s.finds[q[0]]); for (let k = 0; k < (goods.k ?? 2); k++) { const [a, b] = k % 2 ? [rest, fresh] : [fresh, rest], q = one(a.length ? a : b); if (q) L.push({ t: 'find', id: q[0], c: (goods.cost ?? PED.cost)[q[1]] }) }
  for (const t of ['decor', 'wear']) { const q = one(near(goods[t])); if (q) L.push({ t, id: q[0], c: cut(q[1]), was: q[1] }) } const o = one(goods.only.slice()); if (o) L.push({ t: 'wear', id: o, c: PED.only, only: 1 }); else { const q = one(near(goods.room)); if (q) L.push({ t: 'room', id: q[0], c: cut(q[1]), was: q[1] }) } L.push({ t: 'bag', id: 'bag', c: PED.bag })
  const own = (goods.mine ?? []).filter(q => !(s.ped?.L ?? []).some(p => p.id === q[1])), M = own.length ? own : goods.mine ?? [], q = one(M.slice()); if (q) L.unshift({ t: q[0], id: q[1], c: q[2], only: 2 })
  pitch(s, now, w, L, now + Math.round(PED.stay[0] + r() * (PED.stay[1] - PED.stay[0])) * 6e4)
}
/** 자리를 잡는다. d는 떠돌이 셋이 다녀간 날이라 정해진 셋이 와도 그대로 둔다 */
export function pitch(s, now, w, L, to) { const p = s.ped, d = dayOf(now), T = ['capybara', 'squirrel', 'arcticfox'].includes(w); s.ped = { d: T ? p?.d ?? d : d, w, at: now, to, st: 0, n: p?.n ?? 0, L, got: [], sd: w === 'arcticfox' ? d : p?.sd ?? p?.d ?? d, cd: w === 'capybara' ? d : p?.cd ?? '', fk: w === 'squirrel' ? `${d} ${new Date(now).getHours()}` : p?.fk ?? '' } }
/** 보따리에서 나오는 것 */
export function grab(finds, rnd) { let q = rnd() * 100, g = PED.odds.findIndex(w => (q -= w) < 0); if (g < 0) g = 0; const l = finds.filter(f => f[1] === g); return (l.length ? l : finds)[Math.min((l.length || finds.length) - 1, rnd() * (l.length || finds.length) | 0)][0] }
/** ok(t, id): 아는 물건인가 */
export function cleanPed(p, ok) {
  if (!p || typeof p !== 'object' || !/^\d{4}-\d\d-\d\d$/.test(p.d)) return null; const int = (v, hi) => Number.isInteger(v) && v >= 0 && v <= hi, L = (Array.isArray(p.L) ? p.L : []).slice(0, 8).filter(q => q && (q.t === 'bag' ? q.id === 'bag' : q.t === 'potion' ? Object.hasOwn(POTION, q.id) : ['find', 'decor', 'wear', 'room'].includes(q.t) && typeof q.id === 'string' && ok(q.t, q.id)) && int(q.c, 99999) && q.c >= (q.y ? 1 : 10)).map(q => ({ t: q.t, id: q.id, c: q.c, ...(q.y && { y: 1 }), ...(int(q.was, 99999) && { was: q.was }), ...(q.only && { only: q.only === 2 ? 2 : 1 }) }))
  const day0 = new Date(p.d + 'T00:00').getTime(), at = int(p.at, 8e15) ? p.at : day0, to = int(p.to, 8e15) && p.to >= at && p.to - at <= 864e5 ? p.to : at + 864e5 // 예전 저장은 그날 하루
  return { d: p.d, w: Object.hasOwn(SELLERS, p.w) ? p.w : 'raccoon', at, to, st: int(p.st, 2) ? p.st : 0, n: int(p.n, 1e6) ? p.n : 0, sd: /^\d{4}-\d\d-\d\d$/.test(p.sd) ? p.sd : p.d, cd: /^\d{4}-\d\d-\d\d$/.test(p.cd) ? p.cd : '', fk: /^\d{4}-\d\d-\d\d \d{1,2}$/.test(p.fk) ? p.fk : '', L, got: [...new Set((Array.isArray(p.got) ? p.got : []).slice(0, 8))].filter(i => int(i, L.length - 1)) }
}
