// 인터넷 우체통. PC와 폰이 같은 통로에 들어와 잠근 말만 주고받는다. 서버는 내용을 읽지 못하고 남기지도 않는다. (꺼진 친구에게 맡기는 쪽지는 palbox.js)
export const RELAY = { url: 'wss://ucfdkkcwsemgnhxldsex.supabase.co/realtime/v1/websocket', key: 'sb_publishable_m2A6OH-Tqevc021190RzOQ_8Xumnef0' } // 앱에 넣으라고 만든 공개용 열쇠
/** side: h는 PC(물음을 받고 답한다), p는 폰, f는 친구끼리(서로 같다). on(글), state(이어졌나) */
export function open(to, topic, side, on, state = () => {}, WS = globalThis.WebSocket) {
  const name = 'realtime:kongal-' + topic, hear = side === 'f' ? 'f' : side === 'h' ? 'q' : 'a', tell = side === 'f' ? 'f' : side === 'h' ? 'a' : 'q'; let ws = null, up = false, off = false, ref = 1, wait = 1000, again, beat, late
  const put = (event, payload, topic = name) => { try { ws.send(JSON.stringify({ topic, event, payload, ref: String(++ref), join_ref: '1' })) } catch { down(ws) } }
  function down(w) { if (w !== ws || !w) return; ws = null; clearInterval(beat); clearTimeout(late); try { w.close() } catch { /* 이미 닫힘 */ } if (up) { up = false; state(false) } if (!off) { clearTimeout(again); again = setTimeout(go, wait * (.7 + Math.random() * .6)); wait = Math.min(wait * 2, 30000) } }
  function go() {
    clearTimeout(again); if (off || ws || !to.url) return; let w; try { w = ws = new WS(`${to.url}?apikey=${encodeURIComponent(to.key)}&vsn=1.0.0`) } catch { ws = null; again = setTimeout(go, 30000); return } late = setTimeout(() => down(w), 10000)
    w.onopen = () => { if (w === ws) put('phx_join', { config: { broadcast: { ack: false, self: false }, presence: { enabled: false }, private: false } }) }; w.onclose = w.onerror = () => down(w)
    w.onmessage = e => { if (w !== ws) return; let m; try { m = JSON.parse(e.data) } catch { return }
      if (m.topic === 'phoenix') { clearTimeout(late); return } if (m.topic !== name) return; if (m.event === 'phx_error' || m.event === 'phx_close') return down(w)
      if (m.event === 'phx_reply' && !up) { if (m.payload?.status !== 'ok') return down(w); clearTimeout(late); up = true; wait = 1000; beat = setInterval(() => { put('heartbeat', {}, 'phoenix'); clearTimeout(late); late = setTimeout(() => down(w), 10000) }, 25000); return state(true) }
      if (m.event === 'broadcast' && m.payload?.event === hear) on(m.payload.payload) }
  }
  go(); return { up: () => up, send: o => { if (up) put('broadcast', { type: 'broadcast', event: tell, payload: o }); return up }, kick: () => { wait = 1000; if (!ws) go() }, stop: () => { off = true; clearTimeout(again); down(ws) } }
}
/** 폰 쪽: 묻고 답을 기다린다. 답이 없으면 null */
export function asker(to, topic, WS) {
  const wait = new Map(), rest = new Set(); const R = open(to, topic, 'p', m => { const f = wait.get(m?.r); if (f) { wait.delete(m.r); f(String(m.b)) } }, u => { if (u) { for (const f of rest) f(); rest.clear() } }, WS)
  return { topic, stop: R.stop, async ask(b, ms = 7000) { if (!R.up()) { R.kick(); await new Promise(ok => { rest.add(ok); setTimeout(ok, ms) }) } const r = crypto.randomUUID(); return new Promise(ok => { const t = setTimeout(() => { wait.delete(r); ok(null) }, ms); wait.set(r, x => { clearTimeout(t); ok(x) }); if (!R.send({ r, b })) { clearTimeout(t); wait.delete(r); ok(null) } }) } }
}
