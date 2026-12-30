// PC 여러 대. 펫은 늘 한 PC에만 있고, 사람이 앉은 PC로 따라온다. 펫을 잠가서 서버에 맡겨 두고, 서버는 읽지 못한다.
// PC가 하나여도 폰과 이은 적이 있으면 맡긴다. PC가 꺼져 있을 때 폰이 데려갈 수 있게(far.js).
import { makeKey, seal, unseal } from './link.js'; import { MIN, NEED, tooNew, VER } from './host.js'
const te = new TextEncoder(), hex = async t => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode(t))), x => x.toString(16).padStart(2, '0')).join('')
const SHARE = ['secret', 'on', 'n', 'out', 'done', 'ops', 'seen'], REST = 600, SIT = 60, UP = 12e4, UPREST = 6e5, UPSOLO = 3e5
export const OLD = 600, boxOf = t => hex('kongal-nest:' + t)
export const rpc = (to, ask) => { const base = to.url.replace(/^ws/, 'http').replace(/\/realtime\/v1\/websocket$/, '') + '/rest/v1/rpc/'; return async (f, b) => { const r = await ask(base + f, { method: 'POST', credentials: 'omit', cache: 'no-store', headers: { apikey: to.key, 'Content-Type': 'application/json' }, body: JSON.stringify(b), signal: AbortSignal.timeout(12000) }); if (!r.ok) throw Error('둥지 ' + r.status); const t = await r.text(); return t ? JSON.parse(t) : null } }
/** 맡기는 중인가 · 펫이 이 PC에 사는가(폰에 놀러 갔어도) */
const live = ({ S, L }) => !!L.secret && !!(L.two || L.on && L.seen && S), here = L => !L.two || !!L.here
/** box(): { S, L } 지금 것 · idle(): 손 뗀 지 몇 초 · adopt(S, L): 펫이 왔다 · leave(더 자란 초): 펫이 다른 PC로 갔다. 못 맡긴 채 여기서 더 지냈으면 그만큼을 알려 준다 · changed(): 화면 고치기 · lent(S, L, 더 자란 초): 꺼진 사이 폰이 데려갔다 */
export function nest({ box, idle, adopt, leave, changed, keep, lent, to, ask = globalThis.fetch, clock = Date.now }) {
  const call = rpc(to, ask); let miss = 0, sure = 0, sweeping = 0, sweepAt = 0, K = null, busy = null, next = 0, up = 0, rested = null, wish = 0, why = '', force = 0
  const keyOf = async s => { if (K?.s !== s) { const k = await makeKey(s); K = { s, key: k.key, box: await boxOf(k.topic) } } return K }
  const get = async (k, full) => (await call('nest_get', { p_box: k.box, p_full: !!full }))?.[0] ?? null, say = w => { if (why !== w) { why = w; changed() } }
  const pack = (k, S, L) => seal(k.key, { v: VER, min: MIN, need: NEED, far: 1, S, L: Object.fromEntries(SHARE.map(q => [q, L[q]])) }, 'nest')
  const put = async (k, L, S, who, rest) => await call('nest_put', { p_box: k.box, p_rev: L.rev, p_who: who, p_rest: !!rest, p_body: await pack(k, S, L) })
  const same = (L, s) => { const b = box(); return b.L === L && live(b) && L.secret === s }
  /** 번호가 다르다: 맡긴 대답이 끊겼거나, 꺼진 사이 폰이 데려갔다. 폰이 데려갔으면 1 */
  async function lost(L, k, s) {
    const r = await get(k, 1), o = r && await unseal(k.key, r.body, 'nest'); if (!same(L, s) || !here(L)) return 1; if (!r) { L.rev = 0; keep(); return 0 }
    const t = o?.L?.out, S = box().S, all = q => [...new Set([...L[q], ...o.L[q] ?? []])]; if (!t?.id || !o.S || !S || L.out || L.done.includes(t.id)) { L.rev = r.rev; keep(); return 0 }
    const more = (S.secs ?? 0) - (o.S.secs ?? 0); if (!lent?.(o.S, { out: t, rev: r.rev, n: Math.max(L.n, o.L.n ?? 0), done: all('done').slice(-50), ops: all('ops').slice(-200) }, more > 300 ? more : 0)) throw Error('데려간 것을 적지 못함'); return 1
  }
  async function mine(L, k) { // 펫이 여기 있을 때: 가끔 맡기고, 다른 PC가 부르면 보낸다
    const s = L.secret, t = clock(), rest = idle() >= REST; const r = await get(k); if (!same(L, s) || !here(L)) return
    if (L.two && r && r.who !== L.me) { const more = L.mark == null ? 0 : (box().S?.secs ?? 0) - L.mark; L.here = 0; leave(more > 300 ? more : 0); return say('') } if (r && r.rev !== L.rev && await lost(L, k, s)) { sure = 1; return say('') } if (!r) L.rev = 0; sure = 1; if (!L.two && L.out && r && !force) return say('')
    const go = L.two && r?.want && r.want !== L.me ? r.want : null; if (r && !go && !force && rest === rested && t < up) return say('')
    // 세 번 거듭 안 되면 서버가 가득 찬 것이니 쉬었다가 다시
    if (!L.rev && !L.put) { L.put = 1; keep() } const f = force, sec = box().S.secs; const v = await put(k, L, box().S, go ?? L.me, rest); if (!same(L, s)) return; if (!v) { sure = 0; next = ++miss < 3 ? 0 : clock() + Math.min(36e5, 3e5 * 2 ** (miss - 3)); if (miss > 2) { force = 0; up = 0; rested = rest } return } miss = 0; if (force === f) force = 0; L.rev = v; L.mark = sec; up = t + (rest ? UPREST : L.two ? UP : UPSOLO); rested = rest; if (go) { L.here = 0; keep(); leave() } else keep(); say('')
  }
  async function other(L, k) { // 다른 PC에 있을 때: 거기서 손을 뗐고 내가 여기 앉으면 데려온다
    const s = L.secret, t = clock(); let r = await get(k); if (!same(L, s) || L.here) return; if (!r) { wish = 0; return say('gone') }
    const free = r.who === L.me || (r.rest || r.age > OLD) && idle() < SIT || wish && t - wish > 25e3; if (!free) { if (wish && r.want !== L.me) await call('nest_want', { p_box: k.box, p_who: L.me }); return say('') }
    r = await get(k, 1); if (!r || !same(L, s)) return; const o = await unseal(k.key, r.body, 'nest'); if (!o?.S) return say('key'); if (tooNew(o)) { wish = 0; return say('self') }
    const N = { ...L, ...o.L, rev: r.rev }, v = await put(k, N, o.S, L.me, 0); if (!v || !same(L, s)) return; wish = 0; up = t + UP; rested = false; adopt(o.S, { ...o.L, rev: v, here: 1, mark: o.S.secs ?? 0 }); say('')
  }
  async function run() { const { S, L } = box(); if (!live({ S, L }) || here(L) && !S) return; try { const k = await keyOf(L.secret); await (here(L) ? mine : other)(L, k) } catch (e) { say('net'); console.error('둥지', e.message) } }
  /** 잇기를 끈 글자로 맡긴 것을 지운다. 인터넷이 없으면 다음에 다시 */
  async function sweep() { sweeping = 1; try { for (const s of [...box().L.trash]) { if (s !== box().L.secret) { const b = await boxOf((await makeKey(s)).topic), r = (await call('nest_get', { p_box: b, p_full: false }))?.[0]; if (r && !await call('nest_del', { p_box: b, p_rev: r.rev })) continue } const L = box().L; L.trash = L.trash.filter(x => x !== s); keep() } } catch (e) { console.error('둥지', e.message) } finally { sweeping = 0 } }
  const once = () => busy ??= run().finally(() => { busy = null })
  return {
    why: () => why, wish: () => !!wish,
    /** 몇 초마다. 볼 때가 됐을 때만 서버에 묻는다 */
    step() { const { S, L } = box(), t = clock(), h = here(L); if (L.trash?.length && !sweeping && t >= sweepAt) { sweepAt = t + 6e4; sweep() } if (next > t + 36e5) next = 0; if (up > t + UPREST) up = 0; /* 시계가 뒤로 갔다 */ if (!live({ S, L }) || busy) return; const back = h && rested && idle() < SIT && !(!L.two && L.out), sat = !h && idle() < SIT; if (t < next && !back && !force) return; next = t + (wish ? 3000 : h ? L.two ? 2e4 : 6e4 : sat ? 15e3 : 12e4); return once() },
    /** 폰에 답하기 전에: 꺼진 사이 폰이 데려갔는지 봤는가. 맡긴 적이 있는데 못 봤으면 false. fresh면 지금 다시 본다 */
    async sure(fresh) { const b = box(); if (!live(b) || !here(b.L) || !b.L.rev && !b.L.put || sure && !fresh) return true; if (busy) await busy; sure = 0; await once(); return !!sure },
    live: () => live(box()) && here(box().L), kick() { next = sure = 0 }, soon() { force++; next = 0 }, call() { wish = clock(); next = 0; return this.step() },
    /** 이 PC를 끌 때: 지금 모습을 맡기고 놓아준다 */
    async bye() { await busy; const { S, L } = box(); if (!live({ S, L }) || !here(L) || !S) return; try { const k = await keyOf(L.secret), v = await put(k, L, S, L.me, 1); if (v) { L.rev = v; L.mark = S.secs; keep() } } catch (e) { console.error('둥지', e.message) } },
    /** 글자로 다른 PC의 펫을 찾는다. 찾으면 펫을, 아니면 까닭을 준다 */
    async find(secret) { try { const k = await keyOf(secret), r = await get(k, 1); if (!r) return { err: 'none' }; const o = await unseal(k.key, r.body, 'nest'); return !o?.S ? { err: 'none' } : tooNew(o) ? { err: 'self' } : { S: o.S, L: o.L, rev: r.rev } } catch { return { err: 'net' } } },
    async off() { await busy; const { L } = box(); if (!L.two || !L.here || !L.secret) return true; try { const k = await keyOf(L.secret); await call('nest_del', { p_box: k.box, p_rev: L.rev }); return true } catch { return false } },
    reset() { why = ''; wish = next = up = 0; rested = null; force = sure = 0 },
  }
}
