// 펫은 늘 한 곳에만 있다. PC가 받는 말: look 보기 · take 데려가기 · back 돌려보내기 · give 폰 펫을 PC로
import { monday } from './week.js'; import * as E from './engine.js'
/** 화면에서 온 일. PC와 폰이 같은 것을 쓴다. */
export function act(S, n, a, now) { if (S.egg) return n === 'stroke' ? E.warm(S, now) : QUIET.includes(n) ? one(S, n, a, now) : []; if (S.visit?.st === 'on' && AWAY.includes(n)) return []; if (n === 'toss') return toss(S, a, now); const ev = one(S, n, a, now); E.learn(S, n, a, now, ev); if (n === 'how' || n !== 'feed' || ev.some(e => e.k === 'eat' || e.k === 'full')) ev.push(...E.how(S, n, a)); ev.push(...E.care(S, n, a, now)); if (n === 'look' || n === 'puton' || n === 'buy') ev.push(...E.duo(S, now)); return QUIET.includes(n) ? ev : [...ev, ...E.meet(S, now), ...E.settle(S, now)] }
/** 폰에서 던진 것. 간식은 간식 주기, 공은 공놀이로 센다 */
function toss(S, a, now) { const q = E.tossIn(S, a, now); if (!q) return []; const L = q.w === 'snack' ? act(S, 'feed', [q.id], now) : q.w === 'ball' ? act(S, 'did', ['ball'], now) : []; if (q.w === 'snack') { const i = L.findIndex(e => e.k === 'eat' || e.k === 'full'); if (i < 0) return L; const [e] = L.splice(i, 1); if (e.k === 'eat') q.eat = e; else q.full = 1 } return [{ k: 'toss', ...q }, ...L] }
const QUIET = ['callend', 'wishsaid', 'pcseen', 'tossread', 'packset', 'packend', 'shore', 'snapdel', 'snapset', 'say', 'dutend', 'fest', 'qstend', 'qstno', 'choose', 'heard', 'palno', 'timer', 'rtask', 'thought', 'lunch', 'forget', 'openall', 'boo', 'rtset', 'rtdel', 'how', 'opt', 'seen', 'spot', 'call', 'rename', 'palnew', 'paladd', 'palcut', 'visit', 'write', 'gmove', 'gquit', 'treat', 'pat', 'mailseen', 'palban', 'palfree', 'palmute', 'maildel', 'palrep', 'pageseen', 'weekseen', 'cardseen'], AWAY = ['stroke', 'feed', 'focus', 'did', 'toss'] // 놀러 가 있는 동안에는 못 하는 일
function one(S, n, a, now) {
  switch (n) {
    case 'palnew': case 'paladd': case 'palcut': case 'palban': case 'palfree': case 'palmute': case 'maildel': case 'palrep': case 'visit': case 'write': case 'gmove': case 'gquit': case 'pat': case 'treat': case 'spoon': case 'mailseen': return E.pals(S, n, a, now)
    case 'pick': return E.pick(S, Number(a[0]), now); case 'buy': return E.buy(S, String(a[0]), now); case 'luck': return E.luck(S, now); case 'room3': return E.nest(S, now); case 'sprint': return E.sprint(S, now); case 'fetch': return E.swap(S, String(a[0]), now); case 'deed': return E.deed(S, a[0], a[1], now); case 'openall': S.open = 1; return []; case 'help': return E.help(S); case 'boo': return E.boo(S, String(a[0]), a[1]); case 'ease': return Object.hasOwn(E.EASE, a[0]) ? [{ k: 'ease', id: a[0] }] : []; case 'eased': return E.eased(S, a[0], now); case 'bop': return E.bop(S, String(a[0]), now); case 'cook': return E.cook(S, String(a[0]), String(a[1]), a[2] | 0, now); case 'rt': return E.routine(S, a[0], a[1], now); case 'rtset': return E.rtSet(S, a[0], now); case 'rtdel': return E.rtDel(S, String(a[0])); case 'stow': return E.stow(S, String(a[0])); case 'gift': return E.takeGift(S, now)
    case 'timer': return E.timer(S, Number(a[0]), now); case 'place': return E.placeGo(S, String(a[0] ?? ''), now); case 'souvenir': return E.souvenir(S, now); case 'wishsaid': E.wishSaid(S, now); return []; case 'callend': return E.callEnd(S, now); case 'pcseen': S.pcn = 0; return []; case 'tossread': return E.tossRead(S, a[0], now); case 'packset': return E.packSet(S, String(a[0] ?? ''), now, String(a[1] ?? '')); case 'packend': return E.packEnd(S, a[0], now); case 'fst': return E.fstPick(S, a[0], a[1], now); case 'shore': return E.shoreEnd(S, a[0], a[1], now); case 'rtask': return E.rtReply(S, String(a[0]), a[1], now); case 'say': return E.feedback(S, String(a[0]), a[1], String(a[2] ?? ''), a[3]); case 'dutend': return E.dutEnd(S, String(a[0]), String(a[1]), Number(a[2]), now); case 'fest': return E.festGo(S, now); case 'qstend': return E.qstEnd(S, String(a[0]), Number(a[1]), now); case 'qstno': return E.qstNo(S, now); case 'choose': return E.choose(S, String(a[0]), now); case 'heard': return E.heard(S, String(a[0]), a[1], now); case 'palno': return E.palNo(S, String(a[0]), now); case 'bargain': return E.bargain(S, Number(a[0]), now); case 'lunch': return E.eatLunch(S, String(a[0]), now); case 'forget': return E.forget(S); case 'thought': return E.thought(S, a[0], a[1], now); case 'stroke': return E.stroke(S, now); case 'feed': { const e = E.feed(S, String(a[0]), now); /* 간식을 먹으면 던전에서 지친 것이 바로 풀린다 */ return e.length ? [...e, ...E.dgDo(S, ['snack'], now)] : e } case 'dg': return E.dgDo(S, a, now); case 'sets': E.saveSet(S, a[0]); return []; case 'puton': { const o = JSON.stringify(S.look); E.puton(S, a[0]); if (o !== JSON.stringify(S.look)) S.today.dress++; return [] } case 'look': { const o = JSON.stringify(S.look); E.setLook(S, String(a[0]), a[1]); if (o !== JSON.stringify(S.look)) S.today.dress++; return [] } case 'focus': return E.focus(S, a[0], now, a[1]); case 'wage': return E.wage(S); case 'chore': return E.choreEnd(S, String(a[0]), a[1], now, a[2]); case 'room': { const r = E.room(S, String(a[0]), String(a[1])); if (r.length) S.today.dress++; return r } case 'snack': return E.snack(S, String(a[0])); case 'did': return E.did(S, a[0]); case 'spot': return E.spot(S, a[0], a[1])
    case 'snapadd': case 'snapdel': case 'snapset': return E.snapDo(S, n, a[0], now); case 'fur': if (!S.egg) { E.setLook(S, 'fur', a[0]); E.setLook(S, 'mark', a[1]) } return []
    case 'call': S.call = String(a[0]).trim().slice(0, 8); return []; case 'rename': S.name = String(a[0]).trim().slice(0, 8) || S.name; return []
    case 'opt': E.setOpt(S, a[0], a[1]); return []; case 'cave': return S.egg || S.out ? [] : E.caveSet(S, a[0], now); case 'guard': return E.guardEnd(S, a[0], now); case 'td': return E.tdDo(S, a, now); case 'seen': S.away = null; return []; case 'pageseen': S.page = 0; return []; case 'weekseen': S.week = monday(S.today.day); return []; case 'cardseen': S.cardNew = 0; return []
  } return []
}
const AFAR = ['pcseen', 'toss', 'snapadd', 'snapdel', 'snapset', 'fur', 'say', 'dutend', 'fest', 'qstend', 'qstno', 'choose', 'heard', 'palno', 'timer', 'rtask', 'bargain', 'forget', 'openall', 'help', 'boo', 'bop', 'ease', 'eased', 'cook', 'treat', 'spoon', 'rt', 'rtset', 'rtdel', 'pick', 'deed', 'fetch', 'luck', 'buy', 'gift', 'stroke', 'feed', 'look', 'sets', 'puton', 'call', 'rename', 'stow', 'did', 'focus', 'wage', 'chore', 'td', 'room', 'snack', 'palnew', 'paladd', 'palcut', 'visit', 'write', 'gmove', 'gquit', 'pat', 'mailseen', 'palban', 'palfree', 'palmute', 'maildel', 'palrep', 'pageseen', 'weekseen', 'cardseen']
/** 그 펫에게 한 일. 그사이 다른 펫이 나와 있으면 전하지 않는다 */
const HIS = ['forget', 'deed', 'stroke', 'feed', 'toss', 'pick', 'look', 'rename', 'pat']
export const VER = 70 // 주고받는 말의 판. 저장에 새 칸이나 새 물건이 생기면 올린다
/** 이 판부터의 폰은 업데이트하지 않아도 PC와 오간다. 새 동물, 재주, 찾은 물건을 더하거나 규칙을 바꾸면 VER와 같게 올린다 */
export const MIN = 8
/** 이 판보다 낮은 기기는 이 저장을 받으면 안 된다. 0.9.127(60)부터는 VER가 달라도 오가고, 모르는 새 칸은 engine.js의 carry가 그대로 실어 나른다. 옛 판이 걸러 버릴 것(목록 안의 새 이름)을 더할 때만 올린다 */
export const NEED = 60
export const tooNew = o => o.v > VER && !(o.need <= VER)
export const newLink = () => ({ on: 0, secret: '', n: 0, out: null, done: [], ops: [], seen: 0, two: 0, here: 0, me: '', rev: 0 })
/** 폰에서 한 일을 이 펫에게 한다. 같은 번호는 한 번만. 쪽지는 그사이 다른 펫이 나와 있어도 전한다 */
export function takeOps(L, box, ops, now) {
  const ev = []; if (box.S && !L.out) for (const o of Array.isArray(ops) ? ops.slice(0, 60) : []) {
    if (!o || !AFAR.includes(o.c) || !Array.isArray(o.a) || L.ops.includes(o.id)) continue; L.ops.push(String(o.id)); if (o.pid && o.pid !== box.S.pid && HIS.includes(o.c) && !(o.c === 'toss' && o.a[0] === 'note')) continue; if (o.c === 'pick' && o.for !== JSON.stringify(box.S.offer)) continue; ev.push(...act(box.S, o.c, o.a, now)) }
  L.ops = L.ops.slice(-200); return ev
}
/** L: 잇기 기록, box.S: 펫. 같은 부탁이 두 번 와도 결과는 한 번이다. */
export function handle(L, box, m, now, min = MIN) {
  if (!m || typeof m.n !== 'number' || !(m.n > L.n)) return { err: 'old', last: L.n }; L.n = m.n; L.seen = now; const id = String(m.id ?? '').slice(0, 40), ev = []
  const fin = m.trip ? L.done.includes(m.trip) : undefined, older = m.v < VER && m.v >= min, ahead = m.v > VER && m.need <= VER, R = o => ({ n: m.n, v: VER, min, need: NEED, fin, out: L.out ? L.out.id : null, S: L.out ? null : box.S, ...o })
  if (m.v !== VER && !older && !ahead && (m.k === 'take' || m.k === 'give')) return R({ err: 'what', S: null })
  const ops = () => ev.push(...takeOps(L, box, m.ops, now))
  if (m.k === 'look') { ops(); return R({ ev }) }
  if (m.k === 'take') { if (!box.S || !id) return R({ err: 'none' }); if (L.done.includes(id)) return R({ err: 'done' }); if (L.out && L.out.id !== id) return R({ err: 'busy' }); if (!L.out) { ops(); box.S.hide = 0; box.S.today.trip = 1; L.out = { id, at: now } } return R({ S: box.S, ok: 1, ev }) }
  if (m.k === 'back') { if (L.done.includes(id)) return R({ ok: 1 }); if (L.out?.id !== id) return R({ err: 'unknown' }); const B = box.S, same = B && m.S?.born === B.born, s = E.clean(m.v === VER || ahead || !B ? m.S : older ? E.rejoin(B, m.S) : { ...m.S, rev: 2, pid: same ? B.pid : undefined, pets: same ? B.pets : [...B.pets, B], ...(same && { stage: B.stage, days: B.days, metAt: B.metAt, grewAt: B.grewAt }), opt: B.opt, stow: B.stow, small: B.small, tips: B.tips, wear: B.wear, badge: B.badge, wants: B.wants, pouch: B.pouch, dug: B.dug, earned: B.earned, best: B.best, own: B.own, room: B.room, focused: B.focused, spot: B.spot, rare: B.rare, hatched: B.hatched, mood: B.mood, uid: B.uid, pals: B.pals, mail: B.mail, mailNew: B.mailNew, care: B.care, look: { ...B.look, ...m.S?.look } }); if (!s) return R({ err: 'bad' }); s.last = now; const told = E.landed(s, now, 'pc'); box.S = s; home(L); return R({ ok: 1, ev: [{ k: 'born', again: 1, told }] }) }
  if (m.k === 'give') { if (L.done.includes(id)) return R({ ok: 1 }); if (box.S) return R({ err: 'have' }); const s = E.clean(m.S); if (!s) return R({ err: 'bad' }); s.last = now; if (s.sho?.now) delete s.sho.now.w; box.S = s; L.done.push(id); return R({ ok: 1, ev: [{ k: 'born', again: 1 }] }) }
  return { err: 'what' }
}
/** 펫이 집에 왔다. 되찾기도 같다. 끝난 나들이로는 다시 못 덮어쓴다. */
export function home(L) { if (L.out) { L.done.push(L.out.id); L.done = L.done.slice(-50); L.out = null } }
/** 폰에 남은 기록들(새것부터) 가운데 쓸 것을 고른다. 가장 새것의 펫이 읽히지 않으면 bad로 돌려주어 지우지 않고 따로 남기게 한다.
  같은 펫이 같은 곳에 있던 바로 앞 기록이 읽히면 그것을 쓴다(펫이 PC에 가 있던 기록으로 폰의 옛 기록을 되살리면 펫이 둘이 된다).
  kept는 전에 못 읽어 따로 남긴 것. 지금 펫이 없고 그것이 이제 읽히면 되돌린다(healed) */
export function pickSave(l, kept, load) {
  const top = l[0], ok = c => !!c?.S && !!load(structuredClone(c.S))
  if (top?.S && !ok(top)) { const o = l.slice(1).find(c => c.mode === top.mode && c.S?.pid && c.S.pid === top.S.pid && ok(c)); return { P: o ?? top, bad: top } }
  if (!top?.S && (top?.mode ?? 'none') === 'none' && ok(kept)) return { P: kept, healed: 1 }
  return { P: top ?? null }
}
