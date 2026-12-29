// 한 뼘 마을 화면: 손에 든 타일 셋 가운데 하나를 골라 섬의 빈 칸에 놓는다. 규칙은 vill.js, 그림은 villart.js
// 시간 제한이 없고, 놓기 전에 점수가 보인다. 다 놓으면 해가 지고 집집마다 불이 켜진다. 하던 판은 이 기기에 남아 다음에 이어 한다
import * as V from './vill.js'; import * as A from './villart.js'
import { $, bits, bump, burst, calm, card, dust, G, hush, img, load, M, open, out, pops, say as say0, shut, snd } from './arcadeui.js'
import { body, gait, kick, motes, pressed, settle, stand } from './motion.js'
const cv = $('#g'), X = cv.getContext('2d'), KEEP = 'kongal:vill', BEST = 'kongal:vill:best', fx = motes(120), self = body(), dropB = body(), SING = ['do', 're', 'mi', 'sol', 'la', 'high']
let D = 2, W = 0, H = 0, OX = 0, OY = 0, S = null, gnd = null, last = 0, T = 0, sel = 0, cur = -1, shown = 0, dirty = 1, me = {}, px = 0, pgo = 0, dir = 1, run = 0, joy = 0, drop = null, dusk = 0, phase = 0, litN = 0, seen = 0, smokeT = 0, lastDraw = 0, roam = 0, small = false
/** 말은 섬 아래 앞뜰 자리에 띄운다(놓을 칸을 가리지 않게) */ const say = (t, ms) => { say0(t, ms); const e = $('#say'); e.style.top = Math.max(vq.getBoundingClientRect().bottom + 4, ($('#bot').getBoundingClientRect().top || innerHeight - 100) - e.offsetHeight - 5) + 'px' }
const Q = [], floats = [], later = (s, f) => Q.push({ at: T + s, f })
const keep = () => { try { if (S && !S.over) localStorage[KEEP] = JSON.stringify(V.pack(S)); else localStorage.removeItem(KEEP) } catch { /* 이어하기만 못 한다 */ } }, kept = () => { try { return V.unpack(JSON.parse(localStorage[KEEP] ?? 'null')) } catch { return null } }
const cellAt = c => [OX + A.BX0 + c % V.BW * A.TW, OY + A.BY0 + (c / V.BW | 0) * A.TH], lawnY = () => OY + A.UP + A.GH - 5
// 부탁 두 줄과 손에 든 타일
const vq = Object.assign(document.createElement('div'), { id: 'vq' }); vq.style.cssText = 'position:absolute;z-index:2;left:9px;right:9px;display:flex;flex-direction:column;gap:2px;padding:4px 8px;background:#17111fb8;color:#fff8e8;font-size:12px;line-height:1.35;pointer-events:none'; document.body.append(vq)
document.head.append(Object.assign(document.createElement('style'), { textContent: '#vq span{display:flex;align-items:center;gap:6px}#vq i{flex:none;width:9px;height:9px;box-shadow:inset 0 0 0 2px #fff8e8}#vq .ok{color:#ffe27a}#vq .ok i{background:#ffe27a;box-shadow:none}#vq b{font-weight:400;margin-left:auto;white-space:nowrap}#bot button.vt{flex-direction:column;gap:0;padding:2px 0 0;min-width:0;line-height:1.2;font-size:12px}#bot button.vt:not(.on){filter:brightness(.9)}#bot button.vt img{display:block}#mo button{min-height:0;height:22px;min-width:26px;padding:0;border-width:5px;line-height:1;margin-left:4px}.vs u{text-decoration:none;color:#c9a874;letter-spacing:1px}.vs u.on{color:#E08A2E}#bot.sm button.vt{flex-direction:row;gap:5px;padding:0 2px;min-height:46px}.vk{display:grid;grid-template-columns:auto 1fr auto 1fr;gap:5px 6px;align-items:center;text-align:left;margin:0 0 8px;font-size:12px;line-height:1.3}.vk small{display:block;color:#7a4a34}.vk em{font-style:normal;color:#A8322C}.vb{display:grid;grid-template-columns:1fr auto 1fr auto;gap:1px 8px;text-align:left;margin:0 4px 6px;color:#6b4030;font-size:12px}.vb.q{grid-template-columns:1fr auto}.vb b{font-weight:400;color:#3a2230;text-align:right}.vb .ok{color:#2f7a3c}.vb .no{color:#9a7a64}#card .two button{margin-top:0}#card .two{margin-top:3px}' }))
function fit() {
  const hb = $('#hud').getBoundingClientRect().bottom || 80; vq.style.top = hb + 4 + 'px'; small = innerHeight < 600; $('#bot').classList.toggle('sm', small); const top = hb + 8 + (vq.offsetHeight || 40), bot = small ? 64 : 104
  { const q = devicePixelRatio || 1; D = Math.max(1, Math.min(4, Math.floor(Math.min(innerWidth / (A.IW + 6), (innerHeight - top - bot) / A.IH) * q) / q)) } W = Math.ceil(innerWidth / D); H = Math.ceil(innerHeight / D); cv.width = W; cv.height = H; cv.style.width = W * D + 'px'; cv.style.height = H * D + 'px'
  OX = W - A.IW >> 1; OY = Math.round((top + Math.max(0, innerHeight - top - bot - A.IH * D) / 2) / D); dirty = 1
}
const starsHtml = n => `<span class="vs">${[0, 1, 2].map(i => `<u class="${V.stars(n) > i ? 'on' : ''}">★</u>`).join('')}</span>`
let hs = ''; function hud() {
  if (!S) return; const P = !S.over && cur >= 0 ? V.peek(S, sel, cur) : null, k = [shown, S.hand.join(''), sel, cur, S.over, S.bag.length, phase].join(); if (k === hs) return; hs = k
  $('#d').innerHTML = `${shown}점 ${starsHtml(shown)}`; const st = V.stars(shown), a = st ? V.STARS[st - 1] : 0, b = V.STARS[Math.min(2, st)]; $('#tm i').style.width = Math.max(0, Math.min(100, st > 2 ? 100 : (shown - a) / (b - a) * 100)) + '%'
  const nx = S.bag[0]; $('#mo').innerHTML = `<small style="font-size:12px">${S.over ? '' : `남은 ${S.bag.length + S.hand.length}장`}</small>${nx && !S.over ? `<small style="font-size:12px;margin-left:4px">다음</small>${img(A.icon(nx), 1)}` : ''}`; if (!S.over) { const h = document.createElement('button'); h.textContent = '?'; h.ariaLabel = '타일 규칙 보기'; h.onclick = help; $('#mo').append(h) }
  const K = V.KIND[S.hand[sel]]; $('#sb').textContent = S.over ? phase > 1 ? '불이 다 켜졌어요' : '해가 져요' : P?.ok ? `여기 놓으면 +${P.d}${P.q.length ? ` · 부탁 「${V.QUEST[P.q[0]][0]}」` : ''}` : K ? `${K[0]}: ${K[1]}` : ''
  const met = V.total(S).met; vq.innerHTML = S.q.map((id, i) => `<span class="${met[i] ? 'ok' : ''}"><i></i>${V.QUEST[id][0]}: ${V.QUEST[id][1]}<b>+${V.QUEST[id][2]}</b></span>`).join('')
  const B = $('#bot'); B.hidden = false; if (S.over) { if (phase < 3) B.replaceChildren(); return } B.replaceChildren(...S.hand.map((t, i) => { const e = document.createElement('button'); e.className = 'vt' + (i === sel ? ' on' : ''); e.innerHTML = `${img(A.icon(t), small ? 1 : 2)}<span>${V.KIND[t][0]}</span>`; e.ariaLabel = `${V.KIND[t][0]} 고르기`; e.onclick = () => { sel = i; snd('pok'); dirty = 1; hud() }; return e }))
}
function help() { const left = k => [...S.bag, ...S.hand].filter(v => v === k).length; card(`<h2>타일마다 점수가 달라요</h2><div class="vk">${Object.entries(V.KIND).filter(([k]) => k !== 'r' && (!V.SPECIAL.includes(k) || S.b.includes(k) || left(k))).map(([k, [n, d]]) => `${img(A.icon(k), 1)}<div>${n} <em>${left(k) ? `${left(k)}장 남음` : '다 놓음'}</em><small>${d}</small></div>`).join('')}</div><p>점수는 지금 섬의 값이에요. 새로 놓으면 옆 칸의 값도 같이 올라요.<br>별은 ${V.STARS.join(' · ')}점</p>`, [['알겠어요', shut, 1]]); $('#card').dataset.ask = 1 }
function begin(s) {
  S = s ?? V.newVill(); S.ev.length = 0; gnd = null; sel = 0; cur = -1; shown = S.n; drop = null; dusk = 0; phase = 0; litN = 0; seen = 0; Q.length = floats.length = bits.length = pops.length = 0; fx.clear(); shut(); $('#say').hidden = true; hs = ''; hud(); fit(); keep(); px = W / 2; pgo = px
  if (!s) say(M.best.vill ? '어디에 놓을까요?' : '아래에서 타일을 고르고 섬의 빈 칸에 놓아요. 놓기 전에 점수가 보여요', 4200)
}
function place(c) {
  if (!S || S.over || open()) return false; const s0 = V.stars(S.n); if (!V.put(S, sel, c)) return false; if (sel >= S.hand.length) sel = Math.max(0, S.hand.length - 1); cur = -1; gnd = null; keep(); dirty = 1
  const over1 = S.over; for (const e of S.ev.splice(0)) on(e); { const s1 = V.stars(S.n); if (s1 > s0 && !over1) later(wait + .5, () => { snd('win'); say(['', '별 하나!', '별 둘!', '별 셋! 더 바랄 게 없는 마을이에요'][s1], 2600) }) } hud(); return true
}
let wait = 0
function on([k, a, b, c, d]) {
  if (k === 'put') { const [x, y] = cellAt(a), fl = 'wfg'.includes(b); wait = 0; snd('land'); pgo = x + A.TW / 2; if (!fl && !calm) { drop = { c: a, t: 0 }; dropB.q = dropB.v = 0 }; later(fl || calm ? 0 : .11, () => { fx.puff(x + A.TW / 2, y + A.TH - 2, 5, b === 'w' ? '#c8f0fa' : '#f3e3c4', 0, .8); if (b === 'w') fx.ring(x + A.TW / 2, y + A.TH / 2, 12, '#c8f0fa', .34, .7); kick(dropB, 9) })
    const L = [...d].sort((p, q) => (p[0] === a ? -1 : q[0] === a ? 1 : 0) || near(p[0], a) - near(q[0], a)); L.forEach(([j, v], i) => { wait = .16 + i * (calm ? 0 : .085); later(wait, () => { const [u, w] = cellAt(j); floats.push({ x: u + A.TW / 2, y: w + 3, t: 0, s: '+' + v, q: j === a ? '#ffe27a' : '#fff8e8' }); snd(SING[Math.min(5, i)]); shown += v; bump('#d'); if (j !== a) fx.ring(u + A.TW / 2, w + A.TH / 2, 9, '#fff', .22, .7); hud() }) }); if (c >= 6) later(wait, () => { joy = .9; kick(self, -6) }); if (!L.length) later(.16, hud) }
  if (k === 'quest') { wait += .3; later(wait, () => { shown += b; bump('#d'); snd('grand'); joy = 1.2; burst(W / 2, OY + A.UP + A.GH / 2, ['#ffe27a', '#fff', '#ff9ec0', '#8ce07a'], 26, 70); fx.ring(W / 2, OY + A.UP + A.GH / 2, 60, '#ffe27a', .5, .8); say(`부탁을 들어줬어요. 「${V.QUEST[a][0]}」 +${b}`, 3200); hud() }) }
  if (k === 'over') later(wait + .9, () => { phase = 1; hud(); snd('lift') })
}
const near = (a, b) => Math.abs(a % V.BW - b % V.BW) + Math.abs((a / V.BW | 0) - (b / V.BW | 0))
const NAME = ['조용한 섬이에요', '오순도순 마을이에요', '살기 좋은 마을이에요', '모두가 살고 싶은 마을이에요']
function over() {
  const n = S.n, was = M.best.vill ?? 0, a = M.save('vill', n), st = V.stars(n), R = V.tally(S); if (n > was) { M.best.vill = n; try { localStorage[BEST] = JSON.stringify({ n, b: S.b.join(',') }) } catch { /* 카드 그림만 그대로다 */ } } keep(); snd(n > was ? 'grand' : 'win')
  const by = Object.entries(R.by).sort((p, q) => q[1][1] - p[1][1]).map(([k, [c, v]]) => `<span>${V.KIND[k][0]} ${c}칸</span><b>${v}점</b>`).join(''), qs = S.q.map((id, i) => `<span class="${R.met[i] ? 'ok' : 'no'}">부탁 「${V.QUEST[id][0]}」</span><b class="${R.met[i] ? 'ok' : 'no'}">${R.met[i] ? '+' + V.QUEST[id][2] : '다음에'}</b>`).join('')
  card(`<h2 style="margin:0 0 2px">${n > was && was ? '새 기록이에요!' : NAME[st]}</h2><div class="st" style="margin:0 0 4px">${img(A.picture(S.b, 1, 1), small ? 1 : 2)}</div><p class="big">${n}점 <span style="font-size:var(--f18)">${starsHtml(n)}</span></p><div class="vb">${by}${qs}</div><p style="margin-bottom:5px">${n > was ? was ? `지난 기록 ${was}점` : '첫 마을이에요' : `최고 ${was}점`} · ${a ? `도토리 ${a}개를 받았어요` : '오늘 도토리는 다 받았어요'}</p>`, [['새 섬에서 한 판 더', () => begin(), 1], ['마을 구경하기', () => { shut(); phase = 3; hs = ''; hud(); tour() }], ['그만하기', out]]); { const c = $('#card'), L = [...c.querySelectorAll('button')].slice(1), t = document.createElement('div'); t.className = 'two'; c.append(t); t.append(...L) }
}
function tour() { const B = $('#bot'), a = document.createElement('button'), b = document.createElement('button'); a.textContent = '새 섬에서 한 판 더'; a.className = 'main on'; a.onclick = () => begin(); b.textContent = '그만하기'; b.className = 'on'; b.onclick = out; B.hidden = false; B.replaceChildren(a, b); say(`${M.name}의 마을이에요`, 2600) }
G.ask = () => { keep(); return false }; G.pause = () => { keep() }
function draw(dt) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.imageSmoothingEnabled = false; A.sea(X, W, H, T, OX, OY); if (!S) return; gnd ??= A.ground(S.b); X.drawImage(gnd, OX, OY)
  // 연못의 반짝임
  for (let c = 0; c < V.N; c++) if (S.b[c] === 'w') { const [x, y] = cellAt(c), f = Math.floor(T * 1.5 + c) % 5; if (f < 3) { X.fillStyle = '#e8fbff'; X.fillRect(x + 5 + (c * 7 + f * 3) % 9, y + 4 + (c * 5) % 7, 2 - (f & 1), 1) } }
  const P = !S.over && cur >= 0 && !open() ? V.peek(S, sel, cur) : null
  if (P?.ok) { const [x, y] = cellAt(cur); X.fillStyle = '#fff8e8'; for (const [a, b] of [[0, 0], [A.TW - 4, 0], [0, A.TH - 1], [A.TW - 4, A.TH - 1]]) X.fillRect(x + a, y + b, 4, 1); for (const [a, b] of [[0, 0], [A.TW - 1, 0], [0, A.TH - 4], [A.TW - 1, A.TH - 4]]) X.fillRect(x + a, y + b, 1, 4); for (const [j] of P.parts) if (j !== cur) { const [u, w] = cellAt(j); X.globalAlpha = .28; X.fillRect(u, w, A.TW, A.TH); X.globalAlpha = 1 } }
  A.stand(X, OX, OY, S.b, Math.floor(T * 5) % 4, drop?.c ?? -1)
  if (drop) { drop.t += dt; const i = A.piece(S.b[drop.c], drop.c), [x, y] = A.spot(drop.c, i), u = Math.min(1, drop.t / .11), q = settle(dropB, dt), [w, h] = q ? pressed(i.width, i.height, q) : [i.width, i.height]; X.drawImage(i, OX + x - (w - i.width >> 1), OY + y + i.height - h - Math.round((1 - u) * (1 - u) * 12), w, h); if (drop.t > .7 && !dropB.q) drop = null }
  if (P?.ok) { const k = S.hand[sel], i = A.piece(k, cur), [cx, cy] = cellAt(cur), bob = calm ? 0 : Math.round(Math.sin(T * 5) * 1); X.globalAlpha = .78; if ('wfg'.includes(k)) X.drawImage(i, cx, cy); else { const [x, y] = A.spot(cur, i); X.drawImage(i, OX + x, OY + y - 1 + bob) } X.globalAlpha = 1 }
  // 펫은 앞뜰을 거닌다
  { const p0 = px; if (phase >= 2 && T > roam) { roam = T + 2.5 + Math.random() * 3; pgo = OX + 14 + Math.random() * (A.IW - 28) } px += Math.max(-dt * 34, Math.min(dt * 34, pgo - px)); const go = Math.abs(px - p0) > .01; if (go) dir = px > p0 ? 1 : -1; run = go ? run + Math.abs(px - p0) : 0; joy -= dt; const [st, bob] = gait(run, 6), m = joy > 0 ? me.h : go ? me[st > 1 ? 'b2' : 'a'] ?? me.n : me.n, hop = joy > 0 && !calm ? Math.abs(Math.sin(joy * 11)) * 4 : go ? bob : 0; if (m) { X.fillStyle = '#3f7d4c'; X.globalAlpha = .5; X.fillRect(Math.round(px) - 5, lawnY() - 1, 10, 2); X.globalAlpha = 1; stand(X, m, px, lawnY() - hop, settle(self, dt), dir) } }
  // 해가 진다
  if (dusk > 0) { X.globalAlpha = .5 * dusk; X.fillStyle = '#141a44'; X.fillRect(0, 0, W, H); X.globalAlpha = 1; const L = lamps(); A.lights(X, OX, OY, S.b, c => L.indexOf(c) < litN) }
  // 굴뚝 연기
  if (!calm && T > smokeT) { smokeT = T + .5; const Hs = S.b.map((k, c) => k === 'h' ? c : -1).filter(c => c >= 0 && c !== drop?.c); if (Hs.length) { const c = Hs[Math.random() * Hs.length | 0], [x, y] = A.chimney(c); fx.puff(OX + x, OY + y, 1, dusk > .5 ? '#9aa0c8' : '#fff8e8', 0, .55) } }
  fx.step(dt); fx.draw(X)
  if (P?.ok) for (const [j, v] of P.parts) { const [u, w] = cellAt(j); A.num(X, '+' + v, u + A.TW / 2, w + (j === cur ? -8 : 5), j === cur ? '#ffe27a' : '#fff8e8') }
  for (const f of floats) { f.t += dt; A.num(X, f.s, f.x, f.y - Math.min(1, f.t / .5) * 9, f.q) } for (let i = floats.length; i--;) if (floats[i].t > .95) floats.splice(i, 1)
  dust(X, dt, W)
}
const lamps = () => S.b.map((k, c) => 'hscm'.includes(k) && k ? c : -1).filter(c => c >= 0)
const hit = e => { const x = e.clientX / D - OX - A.BX0, y = e.clientY / D - OY - A.BY0, cx = Math.floor(x / A.TW), cy = Math.floor(y / A.TH); return cx < 0 || cy < 0 || cx >= V.BW || cy >= V.BH ? -1 : cy * V.BW + cx }
cv.addEventListener('pointermove', e => { if (!S || S.over || open() || e.pointerType !== 'mouse') return; const c = hit(e), v = c >= 0 && !S.b[c] ? c : -1; if (v !== cur) { cur = v; dirty = 1; hud() } })
cv.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && cur >= 0) { cur = -1; dirty = 1; hud() } })
cv.addEventListener('pointerdown', e => { if (!S || S.over || open() || e.button) return; e.preventDefault(); const c = hit(e); if (c < 0) return; if (S.b[c]) { const k = S.b[c]; if (k !== 'r') say(`${V.KIND[k][0]}: ${V.KIND[k][1]} · 지금 ${V.worth(S.b, c)}점`, 2400); return } if (e.pointerType === 'mouse' || cur === c) place(c); else { cur = c; snd('pok'); dirty = 1; hud(); if (!seen++) say('한 번 더 누르면 놓아요', 2000) } })
addEventListener('keydown', e => { if (!S || S.over || open()) return; const k = e.key; if (k >= '1' && k <= '3' && S.hand[k - 1]) { sel = k - 1; dirty = 1; hud(); return } const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -V.BW, ArrowDown: V.BW }[k]; if (d) { e.preventDefault(); let c = cur < 0 ? S.b.indexOf('') : cur; for (let i = 0; i < V.N; i++) { const n = c + d; if (n < 0 || n >= V.N || Math.abs(d) === 1 && (n / V.BW | 0) !== (c / V.BW | 0)) break; c = n; if (!S.b[c]) { cur = c; break } } dirty = 1; hud() } if ((k === 'Enter' || k === ' ') && cur >= 0) { e.preventDefault(); if (!e.repeat) place(cur) } })
function loop(t) {
  const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; T += dt; hush(t); for (let i = 0; i < Q.length; i++) if (Q[i].at <= T) { const f = Q.splice(i--, 1)[0].f; f() }
  if (phase === 1) { dusk = Math.min(1, dusk + dt / (calm ? .3 : 2.2)); if (dusk >= 1) { const n = lamps().length; if (litN < n) { if ((loop.l ?? 0) < T) { loop.l = T + (calm ? 0 : Math.max(.07, .9 / n)); litN++; snd('pok') } } else { phase = 2; later(.8, over) } } }
  const busy = dirty || drop || Q.length || floats.length || fx.n || bits.length || pops.length || self.q || self.v || joy > -.1 || phase === 1 || Math.abs(pgo - px) > .5
  if (busy || T - lastDraw > .07) { lastDraw = T; dirty = 0; draw(busy ? dt : Math.max(dt, .07)) } requestAnimationFrame(loop)
}
addEventListener('resize', () => { fit(); hs = ''; hud() }); addEventListener('pagehide', keep); [me.n, me.h, me.a, me.b2] = await Promise.all([load(M.img.n), load(M.img.h), load(M.img.a), load(M.img.b)]); A.setPet(me.n); $('#home').hidden = true
{ const s = kept(); if (s) { begin(s); card(`<h2>짓던 마을이 있어요</h2><div class="st">${img(A.picture(s.b), 2)}</div><p>${s.n}점 · 남은 타일 ${s.bag.length + s.hand.length}</p>`, [['이어서 짓기', shut, 1], ['새 섬에서 시작', () => begin()]]) } else begin() }
requestAnimationFrame(t => { fit(); loop(t) }); window.VL = { get S() { return S }, V, A, begin, place, pick: i => { sel = i; hud() }, get at() { return { D, W, H, OX, OY, phase, dusk, litN, shown, sel, cur } }, skip: () => { T += 5 } }
