// 친구와 말하는 길. 펫이 지금 사는 기기에서만 켜진다. 친구마다 글자가 다르고, 서버는 내용을 읽지 못한다.
import { makeKey, seal, unseal } from './link.js'; import { open, RELAY } from './relay.js'; import { palbox } from './palbox.js'; import * as E from './engine.js'
/** get(): 지금 이 기기에 사는 펫, 없으면 null. changed(ev): 친구 때문에 바뀐 일 */
export function palnet(get, changed, to = RELAY, WS, ask) {
  const M = new Map(), B = palbox(get, changed, () => M, to, ask); let sent = 0
  const tell = async (c, m, s) => { if (!c.key || !c.R.up()) return false; sent = Math.max(sent + 1, Date.now()); const n = sent; c.R.send({ b: await seal(c.key, { v: 1, n, who: s.uid, ...m }, 'f') }); return true }
  async function join(p) {
    const c = { secret: p.secret, last: {}, many: 0, off: 0, chain: Promise.resolve() }; M.set(p.id, c); const { key, topic } = await makeKey('친구:' + p.secret); if (c.off) return; c.topic = topic; c.key = key
    c.R = open(to, topic, 'f', q => { if (typeof q?.b !== 'string' || q.b.length > 8000 || ++c.many > 120) return; c.chain = c.chain.then(async () => { const m = await unseal(key, q.b, 'f'), s = get(), x = s?.pals.find(y => y.id === p.id); if (!m || !x || c.off) return; const r = E.hear(s, x, m, Date.now()); for (const o of r.say) await tell(c, o, s); if (r.ev.length || m.k !== 'hi') changed(r.ev) }).catch(e => console.error('친구', e.message)) }, u => { if (u) c.last = {} }, WS)
  }
  const drop = (id, c) => { c.off = 1; M.delete(id); c.R?.stop() }
  return {
    /** 1초마다 */
    step() { const s = get(), L = s?.pals ?? []; for (const [id, c] of M) if (!L.some(p => p.id === id && p.secret === c.secret)) { if (s && c.R) tell(c, { k: 'cut' }, s).finally(() => setTimeout(() => drop(id, c), 300)), M.delete(id); else drop(id, c) } if (!s) return
      for (const p of L) { const c = M.get(p.id); if (!c) { join(p).catch(e => { M.delete(p.id); console.error('친구', e.message) }); continue } if (c.R?.up()) for (const m of E.talk(s, p, Date.now(), c.last)) tell(c, m, s) } B.step() },
    kick() { B.kick(); for (const c of M.values()) c.R?.kick() }, stop() { B.kick(); for (const [id, c] of [...M]) drop(id, c) }, reset() { for (const c of M.values()) c.many = 0 },
  }
}
