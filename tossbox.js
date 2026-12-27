// PC가 꺼져 있을 때 던진 쪽지와 간식. 친구 쪽지와 같은 우편함에 잠가서 맡기고, PC가 켜지면 꺼내고 지운다. 서버는 읽지 못하고, 안 꺼내도 30일 뒤에는 지워진다.
// 같은 것이 폰에서 바로 와도 번호(id)가 같아 한 번만 들어간다(host.js의 takeOps)
import { seal, unseal } from './link.js'; import { boxOf, rpc } from './nest.js'; import { RELAY } from './relay.js'
/** k: makeKey의 답, o: { id, c, a, pid } */
export async function tossPut(k, o, to = RELAY, ask = globalThis.fetch) { try { return await rpc(to, ask)('mail_put', { p_box: await boxOf('toss:' + k.topic), p_id: o.id, p_body: await seal(k.key, { id: o.id, c: 'toss', a: o.a, pid: o.pid }, 'toss') }) === true } catch (e) { console.error('던지기', e.message); return false } }
/** take(꺼낸 것들)이 true를 돌려주면(저장했으면) 지운다. 꺼낸 수를 돌려준다 */
export async function tossGet(k, take, to = RELAY, ask = globalThis.fetch) {
  const call = rpc(to, ask), b = await boxOf('toss:' + k.topic), R = await call('mail_get', { p_boxes: [b] }); if (!Array.isArray(R) || !R.length) return 0
  const L = []; for (const r of R) { const o = await unseal(k.key, r.body, 'toss'); if (o?.c === 'toss' && o.id === r.id && Array.isArray(o.a)) L.push(o) }
  if (!take(L)) return 0; await call('mail_del', { p_box: b, p_ids: R.map(r => r.id) }); return L.length
}
