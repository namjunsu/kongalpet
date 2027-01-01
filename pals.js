// 친구 집에 놀러 가기. 규칙만 있다: 펫은 늘 내 기기에 있고, 친구에게는 모습과 쪽지만 간다. 그래서 끊겨도 잃을 것이 없다.
export const PALS = 5, VISIT = 240e3, WARM = 200e3, TEXT = 60, MAXBOX = 30, BANS = 50, REWARD = 3 // 친구 수, 노는 시간, 켜져 있다고 보는 시간, 쪽지 길이, 쪽지함, 하루에 기념품을 받는 횟수
export const KEEPS = { bracelet: ['우정 팔찌', 'pal', 1], photo: ['같이 찍은 사진', 'pal', 1], ribbon: ['짝꿍 리본', 'pal', 2], pairkey: ['짝꿍 열쇠고리', 'pal', 3] } // 놀러 가야만 받는 것
const ODDS = [['bracelet', 44], ['photo', 34], ['ribbon', 18], ['pairkey', 4]], uid = () => crypto.randomUUID()
/** 가구처럼 도토리로 사서 보내는 선물의 값. engine이 채운다 */
export const PRICE = {}, SAME = 30 // 이미 있는 가구를 받으면 도토리로
import { SOUV } from './shore.js'; import { LOOT } from './carry.js'; import { faceNow, faceOf } from './cards.js'; import { pcOf } from './pcard.js'; import { gain } from './kitchen.js'; import { cleanLog, cleanVs, cleanVst, isPlay, jot, outcome } from './playdate.js'; import { cleanVd, pure } from './town.js'
export const newer = g => Object.hasOwn(PRICE, g) || Object.hasOwn(DISHES, g) // 예전 판은 모르는 선물
import { DISHES } from './kitchen.js'; import { feel } from './heart.js'; import { duetEnd } from './duet.js'
export const canGive = (s, p, g) => typeof g === 'string' && !Object.hasOwn(KEEPS, g) && !Object.hasOwn(SOUV, g) && !Object.hasOwn(LOOT, g) && (!newer(g) || p?.g >= 2) && (Object.hasOwn(PRICE, g) ? s.acorn >= PRICE[g] && !s.today.deco : s.finds[g] > 1)
const pay = (s, p, g) => { if (!canGive(s, p, g)) return null; if (Object.hasOwn(PRICE, g)) { s.acorn -= PRICE[g]; s.today.deco = 1 } else s.finds[g]--; return g }
/** 선물을 받는다. 처음이면 참 */
const take = (s, p, g) => { if (!g) return false; if (Object.hasOwn(PRICE, g)) { const k = g.slice(2); if (s.decor.includes(k)) { if ((s.today.same ?? 0) < 3) { s.today.same = (s.today.same ?? 0) + 1; s.acorn += SAME } return false } /* 하루 세 번까지: 끝없이 보내 도토리를 만들지 못하게 */ s.decor.push(k); s.stow.push(k); return true } if (Object.hasOwn(DISHES, g)) s.today.by = { ...s.today.by, [g]: p.name }; return gain(s, g) }
const text = t => String(t ?? '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g, ' ').trim().slice(0, TEXT)
export const online = (p, now) => p.seen > 0 && now - p.seen < WARM && p.seen <= now + 6e4
/** 얼마나 친한가. 오간 횟수로만 자라고 줄지 않는다 */
export const TIE = ['새 친구', '친한 친구', '마음 맞는 친구', '평생 친구'], STEP = [0, 3, 10, 25]
const met = p => (p?.went ?? 0) + (p?.came ?? 0); export const tie = p => STEP.findLastIndex(n => met(p) >= n), tieNext = p => Math.max(0, (STEP[tie(p) + 1] ?? 0) - met(p))
/** 지난번 일: 만난 때, 준 선물, 받은 선물. 내 기기에만 있다 */
const mem = (p, o) => { if (p) p.mem = { at: 0, gave: null, got: null, no: 0, ...p.mem, ...o } }
/** 친구가 된 지 며칠째. 이어진 날이 첫날이다 */
export const palDays = (p, now) => Math.max(1, Math.round((new Date(now).setHours(12, 0, 0, 0) - new Date(p.at).setHours(12, 0, 0, 0)) / 864e5) + 1)
const BIG = n => n === 7 || n === 30 || n === 50 || n % 100 === 0 || n % 365 === 0, D3 = 3 * 864e5
/** 펫이 먼저 꺼내는 친구 이야기. 기념일이거나 사흘 넘게 못 만난 친구. 묻는 건 사흘에 한 번, 싫다고 한 친구는 두 주 뒤에. 한 달 반 넘게 소식이 없는 친구는 조르지 않는다 */
export function palAsk(s, now) {
  const last = s.mind.said.palask ?? 0, ago = t => now - (t || 0); if (!s.opt.pal || ago(last) < 72e6) return null
  const L = s.pals.filter(p => p.who && !cant(s, p, now) && !full(p, now) && ago(Math.max(p.seen, p.at)) < 45 * 864e5 && ago(p.mem?.no) > 14 * 864e5), b = L.find(p => BIG(palDays(p, now)) && ago(p.mem?.at) > 72e6)
  if (b) { const n = palDays(b, now); return { k: 'pal', id: b.id, name: b.name, t: `${b.name}네랑 친구가 된 지 오늘로 ${n}일이에요! 축하하러 다녀올까요?`, note: `우리 친구 된 지 ${n}일이에요!` } }
  if (ago(last) < D3) return null; const met = p => Math.max(p.mem?.at || 0, p.at), p = L.filter(p => ago(met(p)) > D3).sort((a, b) => met(a) - met(b))[0]
  return p ? { k: 'pal', id: p.id, name: p.name, t: `${p.name}네 간 지 ${Math.floor(ago(met(p)) / 864e5)}일 됐어요. 놀러 갔다 와도 돼요?`, note: '' } : null
}
export function palNo(s, id, now) { mem(pal(s, id), { no: now }); return [] }
const NTH = ['', '첫', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열']
/** 놀러 온 펫의 인사와 내 펫의 대답. 이번 일을 적기 전에 부른다 */
function hello(p, now, FINDS) {
  const m = p.mem, d = m?.at ? Math.floor((now - m.at) / 864e5) : 0, T = TIE[tie(p)]
  if (met(p) === 1) return ['여기는 처음이에요. 잘 부탁해요!', '어서 와요! 여기가 우리 집이에요']
  if (STEP.includes(met(p))) return [`우리 벌써 ${met(p)}번째 만남이에요!`, `이제 ${T}네요. 헤헤`]
  if (d >= 3) return [`${d}일 만이에요. 보고 싶었어요`, '저도요! 왜 이제 왔어요']
  if (m?.gave && Object.hasOwn(FINDS, m.gave) && !p.out.some(o => o.gift)) return [`지난번 「${FINDS[m.gave][0]}」 고마웠어요!`, '마음에 들었다니 다행이에요']
  if (m?.got && Object.hasOwn(FINDS, m.got)) return ['그동안 잘 지냈어요?', `그럼요! 지난번 「${FINDS[m.got][0]}」 고마웠어요`]
  return [`${p.came <= 10 ? NTH[p.came] + ' 번째로' : p.came + '번째로'} 놀러 왔어요`, '이제 길을 다 외웠네요!']
}
const pal = (s, id) => s.pals.find(p => p.id === id)
/** 새 친구 자리. secret이 같으면 이미 있는 친구다 */
export function addPal(s, secret, now, mine) {
  if (s.pals.some(p => p.secret === secret)) return [{ k: 'palno', why: 'same' }]; if (mine) s.pals = s.pals.filter(p => p.who || !p.mine); if (s.pals.length >= PALS) return [{ k: 'palno', why: 'many' }]
  s.pals.push({ id: uid(), secret, mine: mine ? 1 : 0, who: '', name: '', card: null, seen: 0, n: 0, went: 0, came: 0, at: now, out: [], got: [], box: 0, hi: 0, mute: 0, mem: null, log: [], vs: [0, 0], room: null }); return []
}
export function cutPal(s, id) { s.pals = s.pals.filter(p => p.id !== id); if (s.visit?.pal === id) s.visit = null; if (s.guest?.pal === id) s.guest = null; return [] }
/** 차단. 친구를 끊고, 받은 쪽지를 지우고, 다시 이어지지 않는다. 상대에게는 끊긴 것으로만 보인다 */
export function banPal(s, id) { const p = pal(s, id); if (!p?.who) return []; s.ban = [{ u: p.who, n: p.name }, ...s.ban.filter(b => b.u !== p.who)].slice(0, BANS); s.mail = s.mail.filter(m => m.who ? m.who !== p.who : m.from !== p.name); s.mailNew = Math.min(s.mailNew, s.mail.length); cutPal(s, id); return [{ k: 'palban', name: p.name }] }
export function freePal(s, u) { s.ban = s.ban.filter(b => b.u !== u); return [] }
/** 이 친구의 글은 안 받는다. 놀러 오기와 선물은 그대로 */
export function mutePal(s, id, on) { const p = pal(s, id); if (p) p.mute = on ? 1 : 0; return [] }
export function delMail(s, at, t) { const i = s.mail.findIndex(m => m.at === at && m.t === t); if (i >= 0) s.mail.splice(i, 1); s.mailNew = Math.min(s.mailNew, s.mail.length); return [] }
/** 신고. 누른 쪽지 글과 이름, 두 사람의 번호만 담아 두었다가 인터넷이 될 때 보낸다 */
export const WHY = { rude: '욕이나 괴롭힘', sexual: '야한 말', scam: '사기나 광고', name: '나쁜 이름', etc: '그 밖에' }
export function report(s, who, why, at, t) { const m = at ? s.mail.find(m => m.at === at && m.who === who && m.t === t) : null, p = s.pals.find(p => p.who && p.who === who); if (!Object.hasOwn(WHY, why) || at && !m || !m && !p || s.rep.length >= 10) return [{ k: 'palrep', no: 1 }]; s.rep.push({ id: uid(), u: who, why, n: m ? m.from : p.name, t: m ? m.t : '' }); return [{ k: 'palrep' }] }
/** 개발자에게 한마디. 신고함을 같이 쓴다: 상대 자리에 FB, 이름 자리에 종류와 판. 여든 자까지라 나눠 담는다. 하루 세 번. errs: 「오류 기록 같이 보내기」를 켰을 때만 PC가 넣어 주는 오류 줄(둘까지, 140자까지). 이름 자리에 err로 적히고, 자리가 모자라면 글만 간다 */
export const FB = '00000000-0000-4000-8000-00000000feed', SAY = { idea: '있으면 좋겠어요', bug: '불편하거나 안 돼요', good: '좋았어요' }, SAYMAX = 200
export function feedback(s, kind, t, at, errs) { t = [...String(t ?? '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069]+/g, ' ').trim()].slice(0, SAYMAX); const L = []; while (t.length) L.push(t.splice(0, 70).join('')); if (!Object.hasOwn(SAY, kind) || !L.length || (s.today.fb ?? 0) >= 3 || s.rep.length + L.length > 10) return [{ k: 'said', no: 1 }]; s.today.fb = (s.today.fb ?? 0) + 1; const n = `${kind} ${/^[\w. ]{0,14}$/.test(at) ? at : ''}`.trim(); const put = (L, n) => L.forEach((x, i) => s.rep.push({ id: uid(), u: FB, why: 'etc', n, t: L.length > 1 ? `${i + 1}/${L.length} ${x}` : x })); put(L, n)
  for (const e of Array.isArray(errs) ? errs.filter(e => typeof e === 'string').slice(0, 2) : []) { const c = [...e.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069]+/g, ' ').trim()].slice(0, 140), E = []; while (c.length) E.push(c.splice(0, 70).join('')); if (E.length && s.rep.length + E.length <= 10) put(E, n.replace(/^\w+/, 'err')) } return [{ k: 'said' }] }
const banned = (s, p, who) => { if (p.who || !s.ban.some(b => b.u === who)) return null; cutPal(s, p.id); return { k: 'palno', why: 'ban' } }
/** 갈 수 없는 까닭. 갈 수 있으면 빈 글 */
export function cant(s, p, now) { return s.egg ? 'egg' : s.hide ? 'hide' : s.focus ? 'focus' : s.visit ? 'away' : s.guest ? 'guest' : !p?.who ? 'off' : '' }
/** 꺼져 있는 친구에게 맡긴 것이 꽉 찼다. 다녀올 수는 있고, 새로 두고 오지만 못한다 */
export const full = (p, now) => !online(p, now) && p.out.length >= 5
/** 놀러 보내기. 상대가 켜져 있으면 받아 줘야 떠나고, 꺼져 있으면(far) 바로 가서 쪽지와 선물만 두고 온다. 선물은 떠날 때 줄어든다 */
export function visit(s, id, note, gift, now, self = 0, play = '') { const p = pal(s, id); if (cant(s, p, now)) return [{ k: 'visitno', why: cant(s, p, now) }]; const vid = uid(); s.visit = { id: vid, do: outcome(vid, play).k, pal: id, st: 'ask', at: now, until: 0, note: text(note), gift: canGive(s, p, gift) ? gift : null, pats: 0, self: self ? 1 : 0, far: 0 }; return online(p, now) ? [] : far(s, p, now) }
function far(s, p, now) { const v = s.visit; if (p.out.length >= 5) { v.st = 'on'; v.far = 2; v.until = now + VISIT; v.gift = null; v.note = ''; return [{ k: 'visit', name: p.name, far: 2 }] } v.st = 'on'; v.far = 1; v.until = now + VISIT; v.gift = pay(s, p, v.gift); if (v.gift) mem(p, { gave: v.gift }); p.out.push({ id: v.id, t: v.note, at: now, gift: v.gift, came: 1, box: 0, do: v.do }); return [{ k: 'visit', name: p.name, far: 1 }] }
/** 쪽지 남기기. 상대가 꺼져 있으면 잠가서 우편함에 맡긴다 */
export function write(s, id, t, now, pc = '') { const p = pal(s, id); t = text(t); if (!p?.who || !t || p.out.length >= 5) return []; p.out.push({ id: uid(), t, at: now, gift: null, came: 0, box: 0, ...(pc && { pc }) }); return [{ k: 'wrote', name: p.name, on: online(p, now) }] }
/** 커피 보내기. 정해 둔 말과 함께 바로 간다 */
export function treat(s, id, t, now, cost) { const p = pal(s, id); t = text(t); if (!p?.who || !(p.g >= 2) || p.out.length >= 5 || s.acorn < cost) return []; s.acorn -= cost; mem(p, { gave: 'coffee' }); p.out.push({ id: uid(), t, at: now, gift: 'coffee', came: 0, box: 0 }); return [{ k: 'treat', name: p.name, on: online(p, now) }] }
/** 간식 먹여 주기(0.9.133). 내 간식 하나가 줄고, 친구 펫이 받자마자 먹는다(못 먹을 때는 친구 주머니로). 하루 두 번까지. 이것을 알아듣는 친구(g 3)에게만 */
export const SPOON = 2
export function spoon(s, id, g, now, FOOD) { const p = pal(s, id); if (!p?.who || !(p.g >= 3) || p.card?.egg || !FOOD.includes(g) || !(s.finds[g] > 1) || p.out.length >= 5 || (s.today.spoon | 0) >= SPOON) return []; s.finds[g]--; s.today.spoon = (s.today.spoon | 0) + 1; mem(p, { gave: g }); p.out.push({ id: uid(), t: '', at: now, gift: g, came: 0, box: 0, eat: 1 }); return [{ k: 'spoon', name: p.name, id: g, on: online(p, now) }] }
/** 둘이 가는 모험을 마쳤다. 만난 것으로 치고, 자리가 있으면 친구에게 소식이 간다 */
export function duet(s, id, k, e, now) { const r = duetEnd(s, id, k, e, now); if (!r) return []; const { p, ev } = r, l = tie(p); p.went++; mem(p, { at: now }); if (tie(p) > l) ev.up = TIE[tie(p)]; s.today.pal = { w: 'went', card: p.card }; if (p.out.length < 5) { p.out.push({ id: uid(), t: `둘이서 모험을 다녀왔어요! 「${ev.name}」`, at: now, gift: null, came: 1, box: 0 }); ev.told = 1 } return [ev] }
/** 놀러 온 펫 쓰다듬기 */
export function pat(s) { if (!s.guest) return []; s.guest.pats = Math.min(99, s.guest.pats + 1); return [{ k: 'pat' }] }
/** 다녀온 펫 맞이하기 */
export function back(s, now, rnd) {
  const v = s.visit; if (!v) return []; s.visit = null; if (v.st !== 'on') return []; const p = pal(s, v.pal), e = { k: 'homefrom', name: p?.name ?? '친구', pats: v.pats, far: v.far, id: null, fresh: false, a: 0 }; if (p) { e.tale = jot(s, p, v.id, v.do, 'went', now); const l = tie(p); p.went++; mem(p, { at: now }); if (tie(p) > l) e.up = TIE[tie(p)]; if (p.card) s.today.pal = { w: 'went', card: p.card } }
  s.mood = Math.min(100, s.mood + 20); if (s.today.went++ < REWARD) { let r = rnd() * 100, id = 'bracelet'; for (const [k, w] of ODDS) { id = k; if ((r -= w) < 0) break } e.id = id; e.fresh = !s.finds[id]; s.finds[id] = (s.finds[id] ?? 0) + 1; e.a = 5; s.acorn += 5 } return [e]
}
/** 1초마다: 시간이 되면 돌아오고, 심심하면 혼자서도 다녀온다 */
export function social(s, now, idle, rnd) {
  const ev = [], v = s.visit, g = s.guest; if (v?.st === 'ask' && (now - v.at > 12e3 || now < v.at - 6e4)) { const p = pal(s, v.pal); if (v.self || !p?.who) s.visit = null; else { p.seen = 0; ev.push(...far(s, p, now)) } } // 켜져 있는 줄 알았는데 답이 없으면 두고만 온다
  if (v?.st === 'on' && (now >= v.until || v.until - now > VISIT + 6e4)) ev.push(...back(s, now, rnd)); if (g && (now >= g.until || g.until - now > VISIT + 6e4)) { s.guest = null; const p = pal(s, g.pal); ev.push({ k: 'guestoff', name: g.name, tale: p ? jot(s, p, g.id, g.do, 'came', now) : null }) }
  if (s.opt.pal === 2 && s.pals.length && idle < 300 && s.today.alone < 2 && rnd() < 1 / 5400) { const l = s.pals.filter(p => online(p, now) && !cant(s, p, now)); if (l.length) { s.today.alone++; ev.push(...visit(s, l[rnd() * l.length | 0].id, '', null, now, 1)) } } return ev
}
/** 친구에게 보내는 모습. 방도 함께 보여 줘서, 놀러 온 펫이 진짜 그 집에서 논다 */
const my = s => ({ ...card(s), room: pure(s.room), vd: cleanVd(s.vd) })
export const card = s => ({ name: s.name, pet: s.pet, stage: s.stage, lv: s.lv, rare: s.rare, jobs: s.jobs, look: s.look, egg: s.egg ? 1 : 0, ...((s.bsh === 1 || s.bsh === -1) && { bsh: s.bsh }) })
/** 요즘 어떻게 지내는지(0.9.132): 몸매·버릇·기분·오늘 먹은 간식과 쓰다듬은 횟수. 친구에게 인사할 때 같이 보내, 서로의 펫이 어떻게 크는지 보인다. d는 그 기기의 날짜 */
const DAY = now => { const t = new Date(now); return t.getFullYear() * 1e4 + (t.getMonth() + 1) * 100 + t.getDate() }, MOODS = ['joy', 'calm', 'bored', 'miss', 'sulk', 'scared']
export const statOf = (s, now) => s.egg ? null : ({ b: s.bsh === 1 || s.bsh === -1 ? s.bsh : 0, h: s.hab?.top ?? '', m: feel(s, now), f: Math.min(9, s.today?.fed | 0), c: Math.min(99, s.today?.hc | 0), d: DAY(now) })
export const cleanSt = o => o && typeof o === 'object' && Number.isInteger(o.d) && o.d > 20200000 && o.d < 99991232 ? { b: o.b === 1 || o.b === -1 ? o.b : 0, h: ['c', 'a', 'e'].includes(o.h) ? o.h : '', m: MOODS.includes(o.m) ? o.m : 'calm', f: Number.isInteger(o.f) && o.f >= 0 && o.f <= 9 ? o.f : 0, c: Number.isInteger(o.c) && o.c >= 0 && o.c <= 99 ? o.c : 0, d: o.d } : null
/** 새로 들은 근황이 전과 무엇이 다른지: 방금 간식을 먹었는지, 몸매나 버릇이 바뀌었는지 */
const news = (p, a, b) => { const L = []; if (!a || !b) return L; if (a.d === b.d && b.f > a.f) L.push({ k: 'palfed', name: p.name, n: b.f }); if (a.b !== b.b) L.push({ k: 'palbody', name: p.name, b: b.b }); if (a.h !== b.h && b.h) L.push({ k: 'palhab', name: p.name, h: b.h }); return L }
const paper = o => ({ k: 'note', id: o.id, t: o.t, gift: o.gift, came: o.came, ...(o.do && { do: o.do }), ...(o.pc && { pc: o.pc }), ...(o.eat && { eat: 1 }) })
const NEWS = 3 * 36e5
/** 친구 방의 모습과, 우편함으로 알게 된 마지막 접속. 지금 켜져 있다고는 보지 않는다 */
const roomIn = (p, c) => { if (c?.room && typeof c.room === 'object') p.room = pure(c.room); p.vd = cleanVd(c?.vd) ?? p.vd ?? null }, was1 = (p, at, now) => { if (Number.isFinite(at) && at > p.seen && at <= now + 6e4 && at > now - 31 * 864e5) p.seen = Math.min(at, now - WARM) }
/** 우편함에 맡길 것: 꺼져 있는 친구에게 갈 쪽지와, 아직 이어지지 않은 친구에게 하는 첫인사 */
export function parcels(s, p, now, last) {
  if (!p.who) return p.mine || last.first ? [] : [{ to: 'host', id: uid(), m: { k: 'hi', card: my(s), g: 3 } }]
  last.t0 ??= now; const news = !!p.box && now - last.t0 > 6e4 && now - (last.hiAt ?? 0) > NEWS // 꺼져 있는 친구가 켰을 때 내가 언제 있었는지, 요즘 모습이 어떤지 보이게
  return online(p, now) ? [] : [...(p.hi || news ? [{ to: p.who, id: p.id, again: p.hi ? 0 : 1, m: { k: 'hi', at: now, card: my(s), g: 4 } }] : []), ...p.out.filter(o => !o.box), ...(p.game?.m && !p.game.m.box ? [{ to: p.who, id: p.game.m.id, m: { k: 'move', id: p.game.m.id, mv: p.game.m.mv, at: now, card: my(s), g: 4 } }] : [])].map(o => o.m ? o : ({ to: p.who, id: o.id, m: { ...paper(o), at: o.at, card: my(s), g: 4 } }))
}
/** 맡겼다. 우편함을 볼 줄 아는 친구면 여기서 끝이고, 모르면 만났을 때 한 번 더 말한다 */
export function posted(p, id) { if (id === p.id) p.hi = 0; if (p.game?.m?.id === id) p.game.m.box = 1; const o = p.out.find(o => o.id === id); if (o) o.box = 1; if (p.box) p.out = p.out.filter(o => !o.box) }
/** 우편함에서 꺼낸 말을 듣는다. 첫인사를 받았으면 답 인사(hi)를 맡겨야 한다 */
export function unbox(s, p, m, now, washed, FINDS) {
  const R = { ev: [] }; if (!m || typeof m !== 'object' || m.v !== 1 || typeof m.who !== 'string' || !/^[0-9a-f-]{36}$/.test(m.who) || m.who === s.uid || p.who && p.who !== m.who) return R; const no = banned(s, p, m.who); if (no) { R.ev.push(no); return R }
  const c = m.card && washed(m.card); if (c) { p.card = c; p.name = c.name; roomIn(p, m.card) } was1(p, m.at, now); if (!p.who) { if (!c) return R; p.who = m.who; p.at = now; R.ev.push({ k: 'palnew', name: p.name }); if (p.mine) p.hi = 1 } p.box = 1; if (m.g >= 2) p.g = Math.max(p.g | 0, m.g >= 4 ? 4 : m.g >= 3 ? 3 : 2); p.out = p.out.filter(o => !o.box); if (m.k === 'note') R.ev.push(...open(s, p, m, now, FINDS)); if (m.k === 'move') R.ev.push(...gheard(s, p, m, now)); return R
}
const at0 = (m, now) => Number.isFinite(m.at) && m.at > now - 31 * 864e5 && m.at < now ? m.at : now
/** 쪽지 한 장을 펴 본다. 같은 것은 한 번만 */
function open(s, p, m, now, FINDS) {
  const id = typeof m.id === 'string' && /^[0-9a-f-]{36}$/.test(m.id) ? m.id : null, t = p.mute ? '' : text(m.t), gift = typeof m.gift === 'string' && Object.hasOwn(FINDS, m.gift) && !Object.hasOwn(KEEPS, m.gift) ? m.gift : null, came = m.came && s.opt.pal ? 1 : 0, eat = m.eat === 1 && gift && !came && !Object.hasOwn(PRICE, gift) ? 1 : 0
  if (!id || !t && !gift && !came || p.got.includes(id)) return []; p.got = [...p.got, id].slice(-40); const fresh = eat ? false : take(s, p, gift); if (gift) mem(p, { got: gift }); if (came) { p.came++; mem(p, { at: now }); if (p.card) s.today.pal = { w: 'came', card: p.card }; s.mood = Math.min(100, s.mood + 10) } const tale = came && isPlay(m.do) ? jot(s, p, id, m.do, 'came', at0(m, now)) : null
  const at = at0(m, now); box(s, p, t, gift, at, came, t && pcOf(m.pc) ? m.pc : '', eat); return [came || gift ? { k: 'came', name: p.name, t, gift, by: came, fresh, a: 0, tale, ...(eat && { eat: 1 }) } : { k: 'note', name: p.name, t }]
}
/** 지금 이 친구에게 할 말. 1초마다 묻고, 답이 올 때까지 같은 말을 되풀이해도 된다 */
export function talk(s, p, now, last) {
  const L = [], v = s.visit?.pal === p.id ? s.visit : null, g = s.guest?.pal === p.id ? s.guest : null
  if (now - (last.hi ?? 0) > 9e4 || (last.fo ?? 0) !== s.focus) { last.hi = now; last.fo = s.focus; L.push({ k: 'hi', card: my(s), box: 1, g: 4, fo: s.focus, st: statOf(s, now) }) } if (!p.who) return L
  if (v?.st === 'ask' && now - (last.go ?? 0) > 2500) { last.go = now; L.push({ k: 'go', id: v.id, card: my(s), note: v.note, gift: v.gift, do: v.do }) }
  if (g && g.pats !== last.pats) { last.pats = g.pats; if (g.pats) L.push({ k: 'pat', id: g.id, c: g.pats }) }
  const o = p.out.find(o => p.box || !o.gift && o.t); if (o && online(p, now) && now - (last.note ?? 0) > 5e3) { last.note = now; L.push(paper(o)) } const gm = p.game?.m; if (gm && online(p, now) && now - (last.mv ?? 0) > 5e3) { last.mv = now; L.push({ k: 'move', id: gm.id, mv: gm.mv }) } return L.map(m => ({ ...m, to: p.who }))
}
/** 친구가 한 말을 듣는다. washed: 모습을 씻는 함수. 돌려줄 말은 say에 담는다 */
export function hear(s, p, m, now, washed, FINDS) { const r = listen(s, p, m, now, washed, FINDS); if (p.who) r.say = r.say.map(o => ({ ...o, to: p.who })); return r }
function listen(s, p, m, now, washed, FINDS) {
  const ev = [], say = [], R = { ev, say }; if (!m || typeof m !== 'object' || typeof m.who !== 'string' || !/^[0-9a-f-]{36}$/.test(m.who) || m.who === s.uid || !Number.isFinite(m.n)) return R
  if (typeof m.to === 'string' && m.to && m.to !== s.uid) { if (!p.who && !p.mine) { cutPal(s, p.id); ev.push({ k: 'palno', why: 'full' }) } return R } // 다른 사람에게 하는 말이다. 초대 하나를 둘이 받으면 같은 길에서 들린다. 아직 못 이어졌으면 자리가 찬 초대다
  if (p.who && p.who !== m.who) return R; if (m.n <= p.n || m.n > now + 864e5) return R; p.n = m.n; if (m.v !== 1) return R; const no = banned(s, p, m.who); if (no) { ev.push(no); return R }
  const id = typeof m.id === 'string' && /^[0-9a-f-]{36}$/.test(m.id) ? m.id : null, first = !p.who, was = online(p, now); if (m.k === 'cut') { if (!first) { ev.push({ k: 'palcut', name: p.name }); cutPal(s, p.id) } return R }
  if (m.card) { const c = washed(m.card); if (!c) return R; p.card = c; p.name = c.name; roomIn(p, m.card) } if (first) { if (!p.card) return R; p.who = m.who; p.at = now; ev.push({ k: 'palnew', name: p.name }) } p.seen = now; if (m.k === 'hi') { const st = cleanSt(m.st); if (st) { if (!first) ev.push(...news(p, p.st, st)); p.st = st } if (m.g >= 2) p.g = Math.max(p.g | 0, m.g >= 4 ? 4 : m.g >= 3 ? 3 : 2); p.fo = Number.isFinite(m.fo) && m.fo > now && m.fo < now + 36e5 ? m.fo : 0 } if (m.box && !p.box) { p.box = 1; p.out = p.out.filter(o => !o.box) } if (!was && m.k === 'hi') { say.push({ k: 'hi', card: my(s), box: 1, g: 4, fo: s.focus, st: statOf(s, now) }); if (!first) ev.push({ k: 'palon', name: p.name }) }
  const v = s.visit?.pal === p.id ? s.visit : null
  if (m.k === 'go' && id && p.card) {
    if (s.guest?.id === id || p.got.includes(id)) { say.push({ k: 'ok', id }); return R } if (v?.st === 'ask' && s.uid > m.who) s.visit = null // 동시에 서로 가려 하면 한쪽만 간다
    const why = !s.opt.pal ? 'shut' : p.card.egg ? 'egg' : s.egg ? 'egg' : s.hide ? 'hide' : s.focus ? 'focus' : s.visit ? 'away' : s.guest ? 'guest' : s.today.came >= 12 ? 'many' : ''; if (why) { say.push({ k: 'no', id, why }); return R }
    p.got = [...p.got, id].slice(-40); p.came++; s.today.came++; s.today.pal = { w: 'came', card: p.card }; const hi = hello(p, now, FINDS); mem(p, { at: now }); const gift = typeof m.gift === 'string' && Object.hasOwn(FINDS, m.gift) && !Object.hasOwn(KEEPS, m.gift) ? m.gift : null, note = p.mute ? '' : text(m.note); const fresh = take(s, p, gift); if (gift) mem(p, { got: gift }); s.mood = Math.min(100, s.mood + 15)
    s.guest = { id, do: outcome(id, m.do).k, pal: p.id, name: p.name, card: p.card, until: now + VISIT, pats: 0, note, gift, hi }; if (note || gift) box(s, p, note, gift, now); say.push({ k: 'ok', id }); ev.push({ k: 'guest', name: p.name, note, gift, fresh })
  }
  if (m.k === 'ok' && v?.id === id && v.st === 'ask') { v.st = 'on'; v.until = now + VISIT; v.gift = pay(s, p, v.gift); if (v.gift) mem(p, { gave: v.gift }); ev.push({ k: 'visit', name: p.name }) }
  if (m.k === 'no' && v?.id === id && v.st === 'ask') { s.visit = null; if (!v.self) ev.push({ k: 'visitno', why: String(m.why).slice(0, 10), name: p.name }) }
  if (m.k === 'pat' && v?.id === id && v.st === 'on' && Number.isInteger(m.c)) v.pats = Math.max(v.pats, Math.min(99, m.c))
  if (m.k === 'note' && id) { say.push({ k: 'read', id }); ev.push(...open(s, p, m, now, FINDS)) }
  if (m.k === 'move' && id) { say.push({ k: 'read', id }); ev.push(...gheard(s, p, m, now)) } if (m.k === 'read' && id) { p.out = p.out.filter(o => o.id !== id); if (p.game?.m?.id === id) p.game.m = null } return R
}
const box = (s, p, t, gift, now, came = 0, pc = '', eat = 0) => { s.mail.unshift({ at: now, who: p.who, from: p.name, t, gift, came, ...(eat && { eat: 1 }), ...(pc && p.card && { pc, f: faceNow(p.card) }) }); s.mail.length = Math.min(s.mail.length, MAXBOX); s.mailNew = Math.min(99, s.mailNew + 1) }
/* 친구와 번갈아 두는 오목(9×9, 다섯 줄). 한 수를 쪽지처럼 보낸다: 켜져 있으면 바로, 꺼져 있으면 우편함에. 서버는 그대로다 */
export const GN = 9, G0 = '.'.repeat(GN * GN), gturn = g => g.n % 2 ? 'o' : 'x'
const U1 = v => typeof v === 'string' && /^[0-9a-f-]{36}$/.test(v), gput = (b, i, c) => b.slice(0, i) + c + b.slice(i + 1)
/** 이 자리에 둔 돌로 다섯이 이어졌으면 그 줄(자리 번호들) */
export function gline(b, i) { const c = b[i], x0 = i % GN, y0 = i / GN | 0; if (c !== 'x' && c !== 'o') return null; for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { const L = [i]; for (const s of [1, -1]) for (let k = 1; k < GN; k++) { const x = x0 + dx * k * s, y = y0 + dy * k * s; if (x < 0 || y < 0 || x >= GN || y >= GN || b[y * GN + x] !== c) break; L.push(y * GN + x) } if (L.length >= 5) return L.sort((a, b) => a - b) } return null }
const gend = (s, p, g, now) => { const L = gline(g.b, g.last); if (L) { g.win = g.b[g.last]; g.line = L } else if (!g.b.includes('.')) g.win = 'd'; if (!g.win) return 0; p.gs ??= [0, 0, 0]; p.gs[g.win === 'd' ? 2 : g.win === g.me ? 0 : 1]++; s.mood = Math.min(100, s.mood + 8); return 1 }
/** 내가 둔다. 판이 없거나 끝났으면 새 판의 첫 수가 된다 */
export function gmove(s, id, i, now) { const p = pal(s, id); i = Number(i); if (!p?.who || !(p.g >= 4) || !Number.isInteger(i) || i < 0 || i >= GN * GN) return []; let g = p.game
  if (!g || g.win) g = p.game = { id: uid(), b: G0, me: 'x', n: 0, last: -1, at: now, win: '', line: null, m: null }; if (gturn(g) !== g.me || g.b[i] !== '.') return []
  g.m = { k: 'move', id: uid(), mv: [g.id, g.n, i], box: 0 }; g.b = gput(g.b, i, g.me); g.n++; g.last = i; g.at = now; const end = gend(s, p, g, now); return [{ k: 'gput', name: p.name, on: online(p, now), ...(end && { win: g.win === 'd' ? 'd' : 'me' }) }] }
/** 그만두기: 상대가 이긴 것으로 끝낸다 */
export function gquit(s, id, now) { const p = pal(s, id), g = p?.game; if (!g || g.win) return []; g.win = g.me === 'x' ? 'o' : 'x'; g.line = null; g.at = now; g.m = { k: 'move', id: uid(), mv: [g.id, -1, 0], box: 0 }; p.gs ??= [0, 0, 0]; p.gs[1]++; return [{ k: 'gquit', name: p.name }] }
/** 친구가 둔 수를 듣는다. 같은 수는 한 번만, 차례가 아니거나 찬 자리면 버린다 */
function gheard(s, p, m, now) { const v = Array.isArray(m.mv) ? m.mv : [], gid = v[0], n = v[1], i = v[2]; if (!U1(gid) || !Number.isInteger(n) || !Number.isInteger(i) || i < 0 || i >= GN * GN) return []; let g = p.game
  if (n === -1) { if (!g || g.id !== gid || g.win) return []; g.win = g.me; g.line = null; g.m = null; g.at = now; p.gs ??= [0, 0, 0]; p.gs[0]++; return [{ k: 'gmove', name: p.name, win: 'quit' }] }
  if (n === 0) { if (g && g.id === gid) return []; const mine1 = g && !g.win && g.n === 1 && g.me === 'x'; if (g && !g.win && !(mine1 && gid < g.id)) return [] /* 둘이 같이 시작했으면 번호가 작은 판만 남는다 */; p.game = { id: gid, b: gput(G0, i, 'x'), me: 'o', n: 1, last: i, at: now, win: '', line: null, m: null }; return [{ k: 'gmove', name: p.name, first: 1 }] }
  if (!g || g.id !== gid || g.win || n !== g.n || gturn(g) === g.me || g.b[i] !== '.') return []; g.b = gput(g.b, i, gturn(g)); g.n++; g.last = i; g.at = now; g.m = null; const end = gend(s, p, g, now); return [{ k: 'gmove', name: p.name, ...(end && { win: g.win === 'd' ? 'd' : 'you' }) }] }
const cleanGame = g => { if (!g || typeof g !== 'object' || !U1(g.id) || typeof g.b !== 'string' || !/^[.xo]{81}$/.test(g.b)) return null; const n = g.b.replace(/\./g, '').length, me = g.me === 'o' ? 'o' : 'x', last = Number.isInteger(g.last) && g.last >= 0 && g.last < 81 ? g.last : -1, win = ['x', 'o', 'd'].includes(g.win) ? g.win : '', m = g.m && U1(g.m.id) && Array.isArray(g.m.mv) && U1(g.m.mv[0]) && Number.isInteger(g.m.mv[1]) && Number.isInteger(g.m.mv[2]) ? { k: 'move', id: g.m.id, mv: g.m.mv.slice(0, 3), box: g.m.box ? 1 : 0 } : null; return { id: g.id, b: g.b, me, n, last, at: typeof g.at === 'number' && g.at >= 0 ? g.at : 0, win, line: win && win !== 'd' && last >= 0 ? gline(g.b, last) : null, m } }
/** 다른 기기에서 온 저장에서 아는 것만 옮긴다 */
export function cleanPals(b, s, washed, FINDS, good) { const look = f => { const c = f && typeof f === 'object' && washed({ name: f.n, pet: f.p, stage: f.st, rare: f.r, ...faceOf({ ...f, k: Array.isArray(f.k) ? f.k : [], w: f.w ?? {} }) }); return c ? faceNow(c) : null }
  const num = (v, d = 0) => typeof v === 'number' && v >= 0 && v <= 8.64e15 ? v : d, str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '', arr = (x, n) => Array.isArray(x) ? x.slice(0, n) : [], U = v => typeof v === 'string' && /^[0-9a-f-]{36}$/.test(v), gift = g => typeof g === 'string' && Object.hasOwn(FINDS, g) ? g : null
  if (U(s.uid)) b.uid = s.uid; b.pals = arr(s.pals, PALS).filter(p => U(p?.id) && good(p.secret)).map(p => ({ id: p.id, secret: p.secret, mine: p.mine ? 1 : 0, who: U(p.who) ? p.who : '', name: str(p.name, 8), card: p.card ? washed(p.card) : null, seen: num(p.seen), n: num(p.n), went: num(p.went), came: num(p.came), at: num(p.at), box: p.box ? 1 : 0, g: p.g >= 4 ? 4 : p.g >= 3 ? 3 : p.g >= 2 ? 2 : 0, ...(cleanGame(p.game) && { game: cleanGame(p.game) }), ...(Array.isArray(p.gs) && { gs: [0, 1, 2].map(k => Math.min(9999, p.gs[k] > 0 ? p.gs[k] | 0 : 0)) }), fo: 0, hi: p.hi ? 1 : 0, mute: p.mute ? 1 : 0, mem: p.mem && typeof p.mem === 'object' ? { at: num(p.mem.at), gave: gift(p.mem.gave), got: gift(p.mem.got), no: num(p.mem.no) } : null, out: arr(p.out, 5).filter(o => U(o?.id)).map(o => ({ id: o.id, t: text(o.t), at: num(o.at), gift: gift(o.gift), came: o.came ? 1 : 0, box: o.box ? 1 : 0, ...(o.eat && { eat: 1 }), ...(isPlay(o.do) && { do: o.do }), ...(pcOf(o.pc) && { pc: o.pc }) })), got: arr(p.got, 40).filter(U), log: cleanLog(p.log), vs: cleanVs(p.vs), room: p.room && typeof p.room === 'object' ? pure(p.room) : null, vd: cleanVd(p.vd), ...(cleanSt(p.st) && { st: cleanSt(p.st) }) })); b.vst = cleanVst(s.vst)
  b.ban = arr(s.ban, BANS).filter(x => U(x?.u)).map(x => ({ u: x.u, n: str(x.n, 8) })); b.rep = arr(s.rep, 10).filter(r => U(r?.id) && U(r.u) && Object.hasOwn(WHY, r.why)).map(r => ({ id: r.id, u: r.u, why: r.why, n: str(r.n, r.u === FB ? 20 : 8), t: r.u === FB ? str(r.t, 160) : text(r.t) })); b.mail = arr(s.mail, MAXBOX).map(m => ({ at: num(m?.at), who: U(m?.who) ? m.who : '', from: str(m?.from, 8), t: text(m?.t), gift: gift(m?.gift), came: m?.came ? 1 : 0, ...(m?.eat && { eat: 1 }), ...(pcOf(m?.pc) && look(m.f) && { pc: m.pc, f: look(m.f) }) })); b.mailNew = Math.min(99, num(s.mailNew)); const has = id => b.pals.some(p => p.id === id), v = s.visit, g = s.guest
  if (v && U(v.id) && has(v.pal)) b.visit = { id: v.id, do: outcome(v.id, v.do).k, pal: v.pal, st: v.st === 'on' ? 'on' : 'ask', at: num(v.at), until: num(v.until), note: text(v.note), gift: gift(v.gift), pats: Math.min(99, num(v.pats)), self: v.self ? 1 : 0, far: v.far === 2 ? 2 : v.far ? 1 : 0 }; const c = g?.card && washed(g.card); if (g && U(g.id) && has(g.pal) && c) b.guest = { id: g.id, do: outcome(g.id, g.do).k, pal: g.pal, name: c.name, card: c, until: num(g.until), pats: Math.min(99, num(g.pats)), note: text(g.note), gift: gift(g.gift), hi: arr(g.hi, 2).map(text) }
}
