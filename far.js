// PC가 꺼져 있을 때 폰이 펫을 데려오는 길. PC가 잠가서 맡겨 둔 펫(nest.js)에 「폰에 갔음」을 적고 데려온다.
// 서버는 읽지 못한다. 번호(rev)가 맞을 때만 적히므로 그사이 PC가 돌아왔으면 데려오지 못한다. 같은 id로 몇 번을 해도 결과는 한 번이다.
import * as E from './engine.js'; import { handle, newLink, VER } from './host.js'; import { seal, unseal } from './link.js'; import { boxOf, OLD, rpc } from './nest.js'
/** k: makeKey의 답. 돌아오는 것: { ok, S, n } 또는 { err }. net이면 적혔는지 모르니 같은 id로 다시 해야 한다 */
export async function farTake(k, id, ops, n, to, ask = globalThis.fetch, clock = Date.now) {
  try {
    const call = rpc(to, ask), box = await boxOf(k.topic), r = (await call('nest_get', { p_box: box, p_full: true }))?.[0]; if (!r) return { err: 'empty' }
    const o = await unseal(k.key, r.body, 'nest'); if (!o?.S || !o.far) return { err: 'empty' }; if (o.v > VER ? !(o.min <= VER) : !(o.v >= 8)) return { err: o.v > VER ? 'self' : 'what' } // PC가 옛 버전이어도 데려온다. 맡긴 것은 그 버전 그대로 두고 어디 갔는지만 적는다
    const L = { ...newLink(), ...structuredClone(o.L) }, had = L.out?.id === id, B = { S: E.clean(E.load(structuredClone(o.S))) }; if (!B.S) return { err: 'empty' }; if (had) L.out = null
    if (!had && !L.out && !r.rest && r.age <= OLD) return { err: 'soon' } // 방금까지 켜져 있었다. 아직 PC에서 놀고 있을 수 있다
    const t = clock(), x = handle(L, B, { n: n = Math.max(n, L.n + 1), v: VER, k: 'take', id, ops }, t); if (!x.ok) return { err: x.err }
    // 맡긴 펫은 그대로 두고 어디 갔는지만 적는다. 이 폰이 조금 예전 판이어도 새 칸을 지우지 않는다
    if (!had && !await call('nest_put', { p_box: box, p_rev: r.rev, p_who: r.who, p_rest: true, p_body: await seal(k.key, { ...o, L: { ...o.L, n, out: L.out } }, 'nest') })) return { err: 'net' }
    const sec = (t - B.S.last) / 1000; if (sec > 0) E.away(B.S, sec, t); B.S.last = t; B.S.away = null; return { ok: 1, S: B.S, n }
  } catch (e) { console.error('데려오기', e.message); return { err: 'net' } }
}
