// 이사 번호: 폰을 바꾸거나 앱을 지워도 번호로 펫을 되찾는다. PC 여러 대와 같은 보관함(nest_*)에 잠가서 맡긴다. 서버는 읽지 못한다.
// 펫은 마지막으로 번호를 쓴 기기에만 있다. 보관함의 who가 내 번호가 아니면 이사 간 것이다.
import * as E from './engine.js'; import { MIN, NEED, tooNew, VER } from './host.js'; import { makeKey, seal, unseal } from './link.js'; import { boxOf, rpc } from './nest.js'
export const FULL = 290000, EVERY = 108e5, TRIPS = 12e5, LOOK = 6e5
/** kind: move 이사 번호 · trip 폰에 놀러 간 동안. 앞말이 달라 잇기 글자의 보관함과 겹치지 않는다 */
export function mover(to, ask = globalThis.fetch) {
  const call = rpc(to, ask), K = new Map()
  const keyOf = async (kind, c) => { const id = kind + ':' + c; if (!K.has(id)) { const k = await makeKey(id); K.set(id, { key: k.key, box: await boxOf(k.topic) }) } return K.get(id) }
  const get = async (k, full) => (await call('nest_get', { p_box: k.box, p_full: !!full }))?.[0] ?? null
  const put = (k, rev, me, body) => call('nest_put', { p_box: k.box, p_rev: rev, p_who: me, p_rest: true, p_body: body })
  const lock = async (k, kind, o, old = []) => { let b = await seal(k.key, { v: VER, min: MIN, need: NEED, ...o, ...(old.length && { old }) }, kind); if (b.length > FULL && old.length) b = await seal(k.key, { v: VER, min: MIN, need: NEED, ...o }, kind); return b }
  const M = {
    /** 맡긴다. { rev } · { moved } 다른 기기로 이사 감 · { err: net|full }. 놀러 간 동안(trip)에는 누가 적었는지 따지지 않는다 */
    async keep(kind, c, me, rev, o, old) {
      try {
        const k = await keyOf(kind, c), b = await lock(k, kind, o, old); let v = await put(k, rev, me, b); if (v) return { rev: v }
        const r = await get(k); if (r && r.who !== me && kind === 'move') return { moved: 1 }; v = await put(k, r?.rev ?? 0, me, b); return v ? { rev: v } : { err: 'full' }
      } catch (e) { console.error('이사', e.message); return { err: 'net' } }
    },
    /** 아직 이 기기의 펫인가 */
    async mine(c, me) { try { const r = await get(await keyOf('move', c)); return r && r.who !== me ? { moved: 1 } : { ok: 1 } } catch { return { err: 'net' } } },
    /** 번호로 찾는다. { D, rev } · { err: none|self|net } */
    async find(c, kind = 'move') {
      try { const k = await keyOf(kind, c), r = await get(k, 1); if (!r) return { err: 'none' }; const D = await unseal(k.key, r.body, kind); if (!D?.S) return { err: 'none' }; if (tooNew(D)) return { err: 'self' }; const S = E.load(structuredClone(D.S)); return S ? { D: { ...D, S }, raw: D, rev: r.rev, who: r.who } : { err: 'none' } } catch (e) { console.error('이사', e.message); return { err: 'net' } }
    },
    /** 이 기기로 옮긴다. 찾은 뒤에 누가 고쳤으면 again. 대답만 끊겼으면 다시 해도 된다 */
    async claim(c, me, f) { try { const k = await keyOf('move', c), v = await put(k, f.rev, me, await seal(k.key, f.raw, 'move')); if (v) return { rev: v }; const r = await get(k); return r?.who === me ? { rev: r.rev } : { err: 'again' } } catch { return { err: 'net' } } },
    async drop(kind, c, me) { try { const k = await keyOf(kind, c), r = await get(k); if (r && (r.who === me || kind === 'trip') && !await call('nest_del', { p_box: k.box, p_rev: r.rev })) return false; return true } catch { return false } },
    /** PC에서 되찾을 때: 이 나들이에서 폰이 마지막으로 맡긴 모습. 없거나 늦으면 null */
    async trip(c, id, ms = 9000) { const r = await Promise.race([M.find(c, 'trip'), new Promise(f => setTimeout(f, ms, null))]); return r?.D?.id === id && r.D.v >= MIN ? { v: r.D.v, S: r.raw.S } : null },
  }; return M
}
