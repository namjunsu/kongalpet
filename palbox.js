// 꺼져 있는 친구를 위한 우편함. 잠근 쪽지만 서버에 잠깐 맡긴다. 꺼내면 지우고, 안 꺼내도 30일 뒤에는 지워진다.
import { seal, unseal } from './link.js'; import * as E from './engine.js'
const te = new TextEncoder(), name = async (topic, who) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode('kongal-box:' + topic + ':' + who))), x => x.toString(16).padStart(2, '0')).join('')
/** lines(): 친구 id → { key, topic, last } */
export function palbox(get, changed, lines, to, ask = globalThis.fetch) {
  const base = to.url.replace(/^ws/, 'http').replace(/\/realtime\/v1\/websocket$/, '') + '/rest/v1/rpc/'; let busy = false, next = 0, retry = 0, tell = 0, telling = false
  const call = async (f, b) => { const r = await ask(base + f, { method: 'POST', credentials: 'omit', cache: 'no-store', headers: { apikey: to.key, 'Content-Type': 'application/json' }, body: JSON.stringify(b), signal: AbortSignal.timeout(12000) }); if (!r.ok) throw Error('우편함 ' + r.status); const t = await r.text(); return t ? JSON.parse(t) : null }
  const here = (s, id) => { const n = get(); return n && n.uid === s.uid ? n.pals.find(p => p.id === id) : null } // 기다리는 사이 펫이 다른 기기로 갔으면 멈춘다
  const put = async (c, s, who, id, m) => await call('mail_put', { p_box: await name(c.topic, who), p_id: id, p_body: await seal(c.key, { v: 1, who: s.uid, id, ...m }, 'box:' + who) }) === true
  async function fetchAll(s, L) {
    const at = new Map(); for (const [p, c] of L) { at.set(await name(c.topic, s.uid), [p.id, c, s.uid]); if (p.mine && !p.who) at.set(await name(c.topic, 'host'), [p.id, c, 'host']) } if (!at.size) return
    const R = await call('mail_get', { p_boxes: [...at.keys()] }), done = new Map(); if (!Array.isArray(R)) return
    for (const r of R) { const a = at.get(r.box); if (!a) continue; const m = await unseal(a[1].key, r.body, 'box:' + a[2]), p = here(s, a[0]); if (!p) return; done.set(r.box, [...done.get(r.box) ?? [], r.id]); if (!m) continue
      let ev = []; try { ev = E.unbox(get(), p, m, Date.now()).ev } catch (e) { console.error('이상한 쪽지', e.message) } if (changed(ev) === false) throw Error('저장 못 함') } // 저장하지 못했으면 서버 것을 남겨 두고 다음에 다시. 같은 쪽지는 두 번 받지 않는다
    for (const [b, l] of done) await call('mail_del', { p_box: b, p_ids: l }) // 저장한 다음에 지운다
  }
  /** 신고 보내기. 받았다는 답이 와야 지운다. 같은 번호는 서버가 한 번만 적는다 */
  async function reports(s) { if (telling || !s?.rep.length || Date.now() < tell) return; telling = true; try { const r = s.rep[0]; if (await call('report_put', { p_id: r.id, p_who: s.uid, p_bad: r.u, p_why: r.why, p_name: r.n, p_body: r.t }) === true) { const n = get(); if (n?.uid === s.uid) { n.rep = n.rep.filter(x => x.id !== r.id); changed([]) } } else tell = Date.now() + 36e5 } catch (e) { tell = Date.now() + 6e4; console.error('신고', e.message) } finally { telling = false } }
  return {
    async step() {
      reports(get())
      const s = get(), t = Date.now(); if (busy || !s) return; const C = lines(), L = s.pals.map(p => [p, C.get(p.id)]).filter(([, c]) => c?.key); if (!L.length) return
      const todo = () => Date.now() < retry ? [] : L.flatMap(([p, c]) => E.parcels(s, p, Date.now(), c.last0 ??= {}).map(o => [p, c, o])); if (t < next && !todo().length) return; busy = true
      try { if (t >= next) { next = t + 9e4; await fetchAll(s, L) } // 먼저 꺼내 본다. 그사이 이어졌으면 첫인사를 또 맡기지 않는다
        if (get() !== s) return; for (const [p, c, o] of todo()) { if (!here(s, p.id)) return; if (o.again) await call('mail_del', { p_box: await name(c.topic, o.to), p_ids: [o.id] }); /* 먼저 맡긴 안부가 남아 있으면 새것으로 바꾼다 */ if (!await put(c, s, o.to, o.id, o.m)) { retry = Date.now() + 3e5; continue } const q = here(s, p.id); if (!q) return; if (o.to === 'host') c.last0.first = 1; else { if (o.id === q.id) c.last0.hiAt = Date.now(); E.posted(q, o.id); changed([]) } } }
      catch (e) { retry = Date.now() + 2e4; next = Math.max(next, Date.now() + 3e4); console.error('친구', e.message) } finally { busy = false }
    },
    kick() { next = retry = tell = 0 },
  }
}
