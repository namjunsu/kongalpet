import * as E from './engine.js'; import { act, NEED, pickSave, VER } from './host.js'; import { goodSecret, makeKey, newSecret, readCode, readPair, seal, unseal } from './link.js'; import { EVERY, LOOK, mover, TRIPS } from './move.js'; import { asker, RELAY } from './relay.js'; import { farTake } from './far.js'; import { tossPut } from './tossbox.js'; import { bake, finds, fireRow, P as ART, tabs } from './art.js'; import { placeArt } from './placeart.js'; import { sky as skyOf } from './weather.js'; import { palnet } from './palnet.js'; import { looks } from './look.js'; import * as CAL from './cal.js'; import { splash } from './splash.js'; import { cloudy, falling, hourKind, sky } from './sky.js'; import { packing, tale } from './taleui.js'; import { bigRoom, DOT, FLOOR, lampsOf, plan, roomKey, setDot, setFloor, yule } from './bigroom.js'
const $ = s => document.querySelector(s), KEY = 'kongal:phone', get = k => { try { return JSON.parse(localStorage.getItem(k)) } catch { return null } }, esc = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`)
// mode: none 펫 없음 · own 폰에 있음(trip이 있으면 PC에서 놀러 옴) · visit PC에 있음
const PF = window.Capacitor?.Plugins?.Preferences, deep = async () => { try { return JSON.parse((await PF.get({ key: KEY })).value) } catch { return null } }
// 못 읽은 기록은 빈 것으로 덮어쓰지 않고 :bad에 따로 둔다. 저장을 두 번 하면 :bak까지 빈 것이 되어 펫이 영영 사라졌다
const pick = pickSave([get(KEY), get(KEY + ':bak'), PF ? await deep() : null].filter(Boolean).sort((a, b) => (b.t ?? 0) - (a.t ?? 0)), get(KEY + ':bad'), E.load), newer = pick.P, unread = pick.bad && !E.load(structuredClone(newer.S)) ? 1 : 0
try { if (pick.bad) localStorage.setItem(KEY + ':bad', JSON.stringify(pick.bad)); else if (pick.healed) localStorage.removeItem(KEY + ':bad') } catch { /* 자리가 없어도 켠다 */ }
try { if (newer?.S && !newer.S.pid && !localStorage.getItem(KEY + ':v1')) localStorage.setItem(KEY + ':v1', JSON.stringify(newer)) } catch { /* 자리가 없어도 켠다 */ }
let skyAt = '', P = Object.assign({ S: null, mode: 'none', trip: null, want: null, link: null, q: [], old: [], n: 0, t: 0, give: null, bad: 0, sent: 0, gave: 0 }, newer), key = null, line2 = null, ok = 0, busy = false, line = Promise.resolve(), cur = innerWidth / 2
P.old = [P.old ?? []].flat(); if (P.link && !goodSecret(P.link.secret)) P.bad = 1; if (P.S && !(P.S = E.load(P.S))) P.mode = 'none'
/** 다른 탭이 더 새로운 기록을 남겼으면 덮어쓰지 않고 다시 읽는다. 둘 다 펴 둔 때는 하나만 쓰게 알려 준다 */
let lost = 0; const theirs = () => !PF && (get(KEY)?.t ?? 0) > P.t
function stale() { if (lost) return; lost = 1; let n = 0; try { n = +sessionStorage.again || 0; sessionStorage.again = Date.now() } catch { /* 없어도 된다 */ } if (Date.now() - n > 3e4) return location.reload(); const e = document.createElement('div'), b = document.createElement('button'); e.id = 'twice'; e.innerHTML = '<p>콩알펫이 다른 창에서도 열려 있어요.<br>펫은 한 창에서만 만나요</p>'; b.textContent = '여기서 만나기'; b.onclick = () => location.reload(); e.append(b); document.body.append(e) }
const save = () => { if (lost || theirs()) { stale(); return false } P.t = Math.max(P.t + 1, Date.now()); PF?.set({ key: KEY, value: JSON.stringify(P) }).catch(() => {}); try { const o = localStorage.getItem(KEY); if (o) localStorage.setItem(KEY + ':bak', o); localStorage.setItem(KEY, JSON.stringify(P)); nosave = 0; return true } catch { nosave++; return !!PF } }; let nosave = 0, told = 0 // 앱은 다른 곳(Preferences)에도 저장한다
const now = () => Date.now(), uid = () => crypto.randomUUID(), online = () => now() - ok < (lostNet ? 25000 : 50000); let lostNet = 0, touched = Date.now(); addEventListener('focus', () => { touched = Date.now() })

// ── 안쪽 화면(PC와 같은 것)과 말하기 ──
addEventListener('touchstart', () => {}, { passive: true }); const L = new Set(); const emit = m => { for (const f of L) try { f(m) } catch (e) { console.error(e) } }
// ── 앱 밖을 다니는 펫(안드로이드 앱에서만). 폰이 그릴 수 있게 모습을 미리 적어 둔다 ──
const Roam = window.Capacitor?.isPluginAvailable?.('Roam') ? window.Capacitor.Plugins.Roam : null; let wore = '', wish = 0
const HUM = ['뭐 봐요? 저도 볼래요', '여기 구경할 게 많아요', '잠깐 쉬었다 가요', '눈은 안 아파요?', '물 한 모금 마셨어요?', '같이 있으니 좋아요', '어깨 한번 쭉 펴요', '저 여기 있어요', '오늘 하루는 어땠어요?', '심심하면 쓰다듬어 줘요']
function outfit() {
  if (!Roam) return; if (!P.S) { if (wore) { wore = ''; Roam.set({ on: false }).catch(() => {}) } return } const S = P.S, on = !!P.roam && P.mode === 'own' && !P.sent && !moving && !S.egg && !S.visit, k = JSON.stringify([on, S.name, S.pet, S.stage, S.look, S.jobs, S.opt.size, S.opt.act, S.opt.talk, S.call, S.rout, S.today.rt]); if (k === wore) return; wore = k
  const c = { ...S, combo: E.combo(S) }, pics = on ? { open: looks(c), walk1: looks(c, 'open', 1), walk2: looks(c, 'open', 2), shut: looks(c, 'shut'), happy: looks(c, 'happy', 0, 1) } : {}
  Roam.set({ on, name: S.name, pics, px: { 2: 1.6, 3: 2, 5: 3, 6: 3.6 }[S.opt.size] ?? 2.5, act: S.opt.act, talk: S.opt.talk, bells: (S.rout ?? []).filter(q => q.on).map(q => { const v = S.today.rt?.[q.id], f = v > 0 ? new Date(v) : null; return { id: q.id, m: f ? f.getHours() * 60 + f.getMinutes() : q.m, d: q.d, x: v === 'done' || v === 'skip' || !E.runs({ ...q, d: 0 }, now(), S.opt) ? S.today.day : '', t: `${q.n}! ${E.rtSay(q, now())}` } }), lines: S.call ? [...HUM, `${S.call}, 뭐 해요?`, `${S.call} 옆이 제일 좋아요`] : HUM }).catch(() => { wore = '' })
}
async function roam(v) {
  P.asked = 1; if (!v) { P.roam = 0; wish = 0; save(); return push() } const t = await Roam.take().catch(() => ({})); if (t.can) return roamOn()
  win(h2('앱 밖으로 나가려면') + p('다음 화면에서 「콩알펫」을 찾아 켜 주세요. 「다른 앱 위에 표시」라는 이름이에요.'), [['켜러 가기', () => { shut(); wish = 1; Roam.ask().catch(() => { wish = 0; oops('net') }) }, 'main'], ['다음에', shut]]); push()
}
function roamOn() { wish = 0; P.roam = 1; save(); push(); win(h2('이제 같이 다녀요') + p(`홈 화면으로 나가 보세요. ${E.josa(P.S.name, '이', '가')} 따라 나와요. 오래 누르면 숨길 수 있어요.`), [['좋아요', () => { shut(); Roam.bell().catch(() => {}) }, 'main']]) }
/** 앱에 돌아왔을 때: 밖에서 쓰다듬은 것을 전하고, 밖에서 그만 다니기를 눌렀으면 끈다 */
async function indoors() { if (!Roam) return; const t = await Roam.take().catch(() => null); if (!t || !P.S) return; if (wish) { wish = 0; if (t.can) return roamOn() } if (P.roam && (t.stop || !t.can)) { P.roam = 0; save(); push() } if (t.pats > 0 && P.mode === 'own' && !P.sent) { const ev = []; for (let i = 0; i < Math.min(t.pats, 20); i++) ev.push(...act(P.S, 'stroke', [], now())); save(); push(ev.filter((e, i) => e.k !== 'heart' || i < 3)) } }
let moving = false, stage = 0, pend = [], after = null // 펫 화면이 뜨기 전에 생긴 일은 모아 둔다
const DOTS = '<i class="dots"></i>' // 기다리는 글자 뒤에서 점이 하나씩 찍힌다
const mine = () => P.mode === 'own' && !P.sent
// 공휴일 목록: 나중에 정해진 쉬는 날을 하루 한 번 받는다. 보내는 것은 없다
let holi = {}; try { holi = E.addHoli(JSON.parse(localStorage.getItem('kongal:holi') ?? '{}')) } catch { /* 담아 둔 목록이 없으면 앱에 든 것만 쓴다 */ }
async function holiGet() { try { const r = await fetch(/github\.io$/.test(location.hostname) ? 'holidays.json' : 'https://namjunsu.github.io/kongalpet/holidays.json', { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' }); if (!r.ok) return; const t = await r.text(); if (t.length > 9999) return; holi = E.addHoli(JSON.parse(t)); localStorage.setItem('kongal:holi', JSON.stringify(holi)); push() } catch { /* 인터넷이 없으면 다음에 */ } }
let giftL = [], blessT = 0; const blessed = () => { const e = now() - blessT < 12e3 ? [] : E.bless(P.S, giftL, now()); if (e[0]) blessT = now(); return e }; try { giftL = E.gifts(JSON.parse(localStorage.getItem('kongal:gifts') ?? '[]')) } catch { /* 다음에 다시 받는다 */ }
async function giftGet() { try { const r = await fetch(/github\.io$/.test(location.hostname) ? 'gifts.json' : 'https://namjunsu.github.io/kongalpet/gifts.json', { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' }); if (!r.ok) return; const t = await r.text(); if (t.length > 19999) return; giftL = E.gifts(JSON.parse(t)); localStorage.setItem('kongal:gifts', JSON.stringify(giftL)) } catch { /* 인터넷이 없으면 다음에 */ } }
setTimeout(giftGet, 8000); setInterval(() => { if (!document.hidden) giftGet() }, 6 * 36e5)
setTimeout(holiGet, 6000); setInterval(() => { if (!document.hidden) holiGet() }, 864e5)
let WX = null
// 캘린더: 폰에 있는 일정을 읽기만 한다. 허용한 뒤에만 읽고, 저장하거나 보내지 않는다
let CL = null, calErr = '', calBusy = 0; const calNow = () => !Roam?.cal ? null : P.cal ? CAL.today({ name: P.cal.name, err: calErr, got: CL ? 1 : 0 }, CL ?? [], now()) : { on: 0, err: calErr }
async function calRead(ask) {
  if (!Roam || calBusy) return; calBusy = 1; const d = new Date(), a = d.setHours(0, 0, 0, 0), b = d.setHours(24, 0, 0, 0); try { const r = await (ask ? Roam.calAsk({ a, b }) : Roam.cal({ a, b })); if (!r.can) { calErr = 'deny'; CL = null; if (ask) P.cal = null } else { if (ask) P.cal = { name: 0 }; if (P.cal) { calErr = ''; CL = r.L ?? [] } } if (ask) save() } catch (e) { calErr = 'net'; console.error('캘린더', e.message) } finally { calBusy = 0 } push()
}
setInterval(() => { if (P.cal && P.S && mine() && !document.hidden) calRead() }, 6e4); document.addEventListener('visibilitychange', () => { if (P.cal && !document.hidden) calRead() }); setTimeout(() => { if (P.cal) calRead() }, 1500)
const push = (ev = []) => { if (P.S && !stage) { pend.push(...ev); ev = [] } const S = P.S; { const a = document.querySelector('#ac b'); if (a && S && a.textContent !== String(S.acorn)) a.textContent = S.acorn } emit({ s: S && { ...S, home: P.home ?? {}, rm: inRoom() ? 1 : 0, pc: P.mode === 'visit' && !going2 ? 1 : 0, pcon: P.mode === 'visit' && online() ? 1 : 0, pcno: lostNet, pold: P.mode === 'visit' && old1 ? 1 : 0, tq: P.q.filter(o => o.c === 'toss').length, dot: DOT, fl: FLOOR, rh, hide: 0, tips: mine() ? S.tips : { ...S.tips, how: 9 }, title: E.title(S), combo: E.combo(S), grown: P.mode === 'own' && E.grown(S), leave: P.mode === 'own' && E.canLeave(S), pair: P.mode === 'own' && E.canPair(S), out: null, link: { on: 0 }, wx: WX?.now() ?? null, cal: mine() ? calNow() : null }, dev: { holi, roam: Roam ? P.roam ?? 0 : null, asked: P.asked ?? 0, mv: P.mv ? 1 : 0 }, ev, cur, idle: 0 }); head(); outfit(); if (S && $('#scene iframe')) scenery() }
window.bridge = () => ({ phone: true, on: f => L.add(f), hello: () => push(), cmd: (n, ...a) => cmd(n, a) })
const SOFT = ['stroke', 'feed', 'did', 'toss'], HARD = ['snapadd', 'snapdel', 'snapset', 'fur', 'dutend', 'fest', 'qstend', 'qstno', 'choose', 'heard', 'palno', 'timer', 'rtask', 'bargain', 'forget', 'openall', 'help', 'boo', 'bop', 'ease', 'eased', 'cook', 'treat', 'rt', 'rtset', 'rtdel', 'pick', 'deed', 'fetch', 'luck', 'buy', 'gift', 'look', 'sets', 'puton', 'call', 'rename', 'stow', 'focus', 'wage', 'chore', 'room', 'snack', 'how', 'palnew', 'paladd', 'palcut', 'visit', 'write', 'gmove', 'gquit', 'pat', 'mailseen', 'palban', 'palfree', 'palmute', 'maildel', 'palrep', 'pageseen', 'weekseen', 'cardseen']
function cmd(n, a) { touched = now(); if (n === 'tossed') return emit({ tossed: 1 }); if (n === 'toss' && P.mode !== 'visit') return; if (n === 'tabat') { const B = document.body.classList, was = B.contains('deck'); B.toggle('cpt', a[0] === 'cpt'); if (a[0] === 'cpt') a[0] = 'pet' /* 방이 화면 전체인 펫 칸. 그 밖의 일은 펫 칸과 같다 */; B.toggle('slim', a[0] === 'etc'); B.toggle('deck', a[0] === 'room' || a[0] === 'prop'); peekR = a[1] ?? null; hud(); if (was !== B.contains('deck') || a[0] !== arrAt) { arrAt = a[0]; emit({ arrange: a[0] === 'prop' ? 1 : 2 }) } if (P.S && $('#scene iframe')) scenery(); return } if (n === 'home') { if (a[0] === null) P.home = {}; else P.home = Object.fromEntries(Object.entries({ ...P.home, ...a[0] }).filter(([k, v]) => /^[\w:-]{2,16}$/.test(k) && Array.isArray(v) && v.length === 2 && v.every(Number.isFinite)).slice(-60)); save(); return push() } if (n === 'arrdone') return emit({ tab: 'pet' }); if (n === 'pill') { const e = $('#pill'), t = String(a[0] ?? '').slice(0, 40), q = t + '|' + (a[1] | 0); if (q !== pillAt) { pillAt = q; e.hidden = !t; e.textContent = t ? t + (a[1] > 1 ? ` 외 ${a[1] - 1}` : '') + ' ›' : ''; e.classList.toggle('main', a[1] > 0) } hud(); return } if (n === 'need') { const e = $('#scene'), h = Number.isFinite(a[0]) ? a[0] : 0, top = Math.max(0, $('header').getBoundingClientRect().bottom - e.getBoundingClientRect().top); e.style.minHeight = h ? Math.min(h + top + (/* 방에서는 이름표가 그림 위에 떠 있다 */ e.classList.contains('pc') ? 38 : 3), innerHeight * .8 | 0) + 'px' : ''; return } if (n === 'full') { document.body.classList.toggle('full', !!a[0]); document.body.classList.toggle('cave', a[0] === 2); return } // 사진을 고르는 동안은 펫 방이, 굴(2)에서는 굴이 화면을 다 쓴다
  if (P.sent && [...SOFT, ...HARD, 'next'].includes(n)) return moving ? undefined : waitWin()
  if (n === 'open' && ['cal', 'qst', 'diary', 'ped', 'luck', 'cook', 'link', 'look', 'pals', 'help'].includes(a[0])) { emit({ tab: a[0] }); return push() } if (n === 'share') return void Roam?.share({ b: a[0] ?? undefined, t: a[1] }).catch(() => win(h2('보내지 못했어요') + p('잠시 뒤에 다시 해 주세요.'), [['알겠어요', shut, 'main']])); if (n === 'pageseen' && P.S && P.mode === 'visit') { P.S.page = 0; if (!online()) return push() }
  if (n === 'cal') { if (a[0] === 'ask') return void calRead(1); if (a[0] === 'off') { P.cal = null; CL = null; calErr = '' } if (a[0] === 'name' && P.cal) P.cal = { name: a[1] ? 1 : 0 }; save(); return push() }
  if (n === 'link') return linkWin(); if (n === 'tale') return void taleOpen(); if (n === 'pack') return void packOpen(); if (n === 'move') return moveWin(); if (n === 'roam') return void roam(a[0]); if (n === 'start' && P.mode === 'none') { P.S = E.first(a[0], a[1], now()); P.mode = 'own'; P.trip = null; save(); layout(); return push([{ k: 'born' }]) } if (!P.S) return
  if (P.mode === 'own') { if (n === 'next') { const o = P.S, old = { pet: o.pet, name: o.name, jobs: o.jobs, combo: E.combo(o), look: o.look, stage: o.stage, bsh: o.bsh }; if (a[2] === 3) { const s = E.lodge(o, a[1], now()); if (!s) return; if (s === o) { save(); return push([{ k: 'swap', w: -1 }, { k: 'lodge', old }]) } P.S = s; save(); return push([{ k: 'born', old, lodge: 1 }]) } const s = E.graduate(P.S, a[0], a[1], now(), Math.random, a[2] === 2 ? 2 : a[2] ? 1 : 0); if (!s) return; P.S = s; save(); return push([{ k: 'born', old, tour: +(a[2] === 2), stay: +(a[2] === 1) }]) } const ev = act(P.S, n, a, now()); save(); return push(ev) }
  if (n === 'opt') { act(P.S, n, a, now()); return push() } if (SOFT.includes(n)) { const ev = act(P.S, n, a, now()); if (!ev.length) return; P.q.push({ id: uid(), c: n, a, pid: P.S.pid, ...(n === 'toss' && { t: now() }) }); P.q = P.q.slice(-60); save(); push(ev); return void look() }
  if (HARD.includes(n)) { if (!online()) return win(h2('지금은 멀리 있어요') + p(`${E.josa(P.S.name, '이', '가')} PC에 있어서, PC가 켜져 있을 때만 할 수 있어요. 「폰으로 데려가기」를 누르면 여기서 할 수 있어요. 쓰다듬기와 간식은 지금도 전해 줄게요.`), [['알겠어요', shut, 'main']]); P.q.push({ id: uid(), c: n, a, pid: P.S.pid, for: n === 'pick' ? JSON.stringify(P.S.offer) : undefined }); save(); look() }
}

// ── 초대 링크로 들어왔을 때: 펫이 있고 처음 안내가 끝나면 물어본다 ──
function invited() { const c = /#f=/.test(location.hash) && readCode(location.hash)?.secret; if (c && !(P.used ?? []).includes(c) && P.inv !== c) { P.inv = c; save() } }
function greet() {
  if (!P.inv || !P.S || P.S.egg || moving || P.sent || !$('#ui').hidden || document.querySelector('#gate') || P.mode === 'own' && P.S.tips.how < 9 || P.mode === 'visit' && !online()) return; const c = P.inv, end = () => { P.used = [...P.used ?? [], c].slice(-20); P.inv = null; save(); if (location.hash.startsWith('#f=')) history.replaceState(history.state, '', location.pathname); shut() }
  if (P.S.pals.some(p => p.secret === c)) return end()
  win(h2('친구가 초대했어요!') + p(`${E.josa(P.S.name, '과', '와')} 친구의 펫이 서로 놀러 다닐 수 있어요.`), [['친구 맺기', () => { end(); cmd('paladd', [c]); emit({ tab: 'pals' }); push() }, 'main'], ['괜찮아요', end]])
}
addEventListener('hashchange', invited)
// ── PC 화면의 QR로 들어왔을 때: 글자만 채워 두고, 잇는 것은 직접 누르게 한다 ──
setInterval(() => { const c = readPair(location.hash); if (!c || lost || moving || document.hidden || !$('#ui').hidden || document.querySelector('#gate')) return; history.replaceState(history.state, '', location.pathname); if (P.sent) return waitWin(); if (P.link?.secret === c.secret && !P.bad) return linkWin(); codeWin('', c.secret) }, 500)
// ── 친구와 말하기: 펫이 폰에 살 때만 ──
WX = skyOf(async u => { const c = new AbortController(), k = setTimeout(() => c.abort(), 9000); try { const r = await fetch(u, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: c.signal }); if (!r.ok) throw Error(r.status); return await r.json() } finally { clearTimeout(k) } }, () => push()); const wxStep = () => { if (!document.hidden && P.S && mine()) WX.step(P.S.opt.city) }; setInterval(wxStep, 5000); setTimeout(wxStep, 300)
const F = palnet(() => P.mode === 'own' && !P.sent && !moving && !document.hidden && !lost ? P.S : null, ev => { const ok = save(); push(ev); return ok }); setInterval(() => { if (!document.hidden) F.step() }, 1000); setInterval(() => F.reset(), 6e4)
// ── PC와 말하기 ──
let old1 = false // PC가 이 폰보다 옛 버전이다
/** as: PC가 옛 버전이면 그 버전으로 말한다. 데려올 때만 쓴다(폰은 옛 기록을 읽을 수 있지만, PC는 새 기록을 다 읽지 못한다) */
async function ask(m, again = 1, as = VER) {
  if (!P.link) return { err: 'off' }; const sec = P.link.secret; if (key?.sec !== sec) { const k = { ...await makeKey(sec), sec }; if (P.link?.secret !== sec) return { err: 'off' }; key = k } if (line2?.topic !== key.topic) { line2?.stop(); line2 = asker(RELAY, key.topic) } const K = key.key; P.n = Math.max(P.n + 1, now()); const n = P.n, body = await seal(K, { n, v: as, need: NEED, ...m }, 'p')
  const t = await line2.ask(body); if (!t) return { err: 'net' }
  const r = await unseal(K, t, 'h'); if (!r) return { err: 'key' }; if (r.err === 'old' && again) { P.n = r.last; return ask(m, 0, as) } if (r.n !== n) return { err: 'net' }; if (r.v !== as && !(r.v > VER && r.min <= VER)) { old1 = r.v < VER; return { err: r.v > VER ? 'self' : 'what', v: r.v } } old1 = r.v < VER; ok = now(); lostNet = 0; return r
}
/** 폰에 잠재워 둔다. 같은 펫의 더 어린 모습이 있으면 그것과 바꾼다 */
const asleep = s => { P.old = [...P.old.filter(o => !(E.pidOf(o) === s.pid && (o.secs ?? 0) <= s.secs && (o.petted ?? 0) <= s.petted)), s] }
const arrived = (s, r) => !!r && r.pid === s.pid && r.secs >= s.secs && r.petted >= s.petted && r.days >= s.days
/** 크기, 소리, 방 색은 기기마다 다르다. 폰에서 고른 것을 기억했다가 다시 데려오면 쓴다 */
const MYOPT = ['size', 'snd', 'theme'], optKeep = () => { P.opt = Object.fromEntries(MYOPT.map(k => [k, P.S.opt[k]])) }, optMine = () => { if (P.opt) for (const k of MYOPT) if (P.opt[k] != null) P.S.opt[k] = P.opt[k]; if (P.S.opt.theme > 3) P.S.opt.theme = 0 }
const fromPC = s => { const c = E.clean(s); if (c) P.S = c; return !!c }
// 통신은 한 번에 하나씩. 겹치면 데려오기가 두 번 끝난 것처럼 된다.
const turn = f => { const r = line.then(f); line = r.catch(() => {}); return r }
async function look() {
  if (!P.link) return; if (busy) { more1 = 1; return } busy = true
  try { await turn(look1) } finally { busy = false; if (more1) { more1 = 0; if (P.q.length && online()) setTimeout(look) } } // 말하는 사이 또 던졌으면 기다리지 않고 바로 보낸다
}
let more1 = 0, posting = 0, postAt = 0
/** PC가 대답하지 않으면 던진 쪽지와 간식을 우편함에 맡긴다. 여기(P.q)에도 남겨 두고, 먼저 닿은 쪽 한 번만 들어간다 */
async function post() { if (posting || now() < postAt || !key || P.mode !== 'visit') return; posting = 1; try { const k = key; for (const o of P.q.filter(o => o.c === 'toss' && !o.m && o.a[0] !== 'ball')) { if (key !== k) break; if (!await tossPut(k, o)) { postAt = now() + 6e4; break } o.m = 1; save() } push() } finally { posting = 0 } }
async function look1() {
    if (P.q.some(o => o.t && o.a[0] === 'ball' && now() - o.t > 3e4)) P.q = P.q.filter(o => !(o.t && o.a[0] === 'ball' && now() - o.t > 3e4)) // 한참 전에 던진 공은 버린다
    const ops = P.mode === 'visit' && !P.want ? [...P.q] : [], r = await ask({ k: 'look', ops, trip: P.trip ?? undefined, want: P.want ?? undefined }); if (r.err === 'what' && P.want && P.mode === 'visit') return void await take(1); if (r.err) { lostNet = 1; if (r.err === 'key' && !P.bad) { P.bad = 1; save() } if (r.err === 'net') post(); return head() } P.bad = 0
    if (P.want) { if (r.out === P.want) return await take(1); P.want = null; save() } // PC가 정말 내줬을 때만 이어서 데려온다
    if (P.trip && P.sent && r.out === P.trip && !moving) { P.sent = 0; P.S.last = now(); save(); if (waiting) { waiting = 0; shut() } push() }
    if (P.mode === 'own' && P.trip && r.fin) { const more = !arrived(P.S, r.S); if (more) asleep(P.S); P.sent = 0; P.mode = 'visit'; P.trip = null; if (r.S) fromPC(r.S); save(); win(h2(`${E.josa(P.S.name, '은', '는')} PC로 돌아갔어요`) + p(more ? 'PC에서 되찾았어요. 폰에서 지내던 모습은 버리지 않고 폰에 잠재워 뒀어요. 잇기를 끊으면 다시 나와요.' : '방금 PC에 잘 도착했어요.'), [['알겠어요', shut, 'main']]); return push() }
    if (r.call && P.mode === 'own' && P.trip && r.out === P.trip && !P.sent && !moving) { moving = true; head(); try { await back() } finally { moving = false; head() } if (P.mode === 'visit') win(h2('PC에서 불렀어요') + p(`${E.josa(P.S.name, '이', '가')} 폰에서 자란 그대로 PC로 갔어요.`), [['알겠어요', shut, 'main']]); return }
    if (P.mode === 'visit') { if (r.S) { P.q = P.q.filter(o => !ops.some(x => x.id === o.id)); fromPC(r.S) } save(); push((r.ev ?? []).filter(e => !['heart', 'eat', 'full', 'bond', 'toss'].includes(e.k))) }
}
const WHY = { soon: 'PC가 방금까지 켜져 있었어요. 10분쯤 뒤에 다시 눌러 주세요. 펫은 그대로 있어요.', empty: 'PC가 대답하지 않고, 맡겨 둔 펫도 아직 없어요. PC의 콩알펫을 켜고 다시 눌러 주세요. PC 콩알펫이 예전 것이면 업데이트해 주세요.', net: 'PC가 대답하지 않아요. PC의 콩알펫이 켜져 있는지, 폰이 인터넷에 연결되어 있는지 봐 주세요.', key: '잇기 글자가 바뀌었어요. PC 설정에 보이는 글자를 다시 넣어 주세요.', busy: '다른 폰에 놀러 가 있어요.', none: 'PC에 아직 펫이 없어요.', save: 'PC에 저장하지 못했어요. 펫은 그대로 있어요.', what: 'PC의 콩알펫을 먼저 업데이트해 주세요. 펫은 그대로 있어요.', self: '폰의 콩알펫을 먼저 업데이트해 주세요. 펫은 그대로 있어요.' }
async function take(quiet) {
  if (P.mode !== 'visit') return
  P.want ??= uid(); if (!save()) { P.want = null; return oops('save') } const q = { k: 'take', id: P.want, ops: P.q }; let r = await ask(q), far = ''; if (r.err === 'what' && r.v >= 8) r = await ask(q, 1, r.v) // PC가 옛 버전이어도 데려올 수는 있다
  if (r.err === 'net' && key && P.link) { const f = await farTake(key, P.want, P.q, Math.max(P.n + 1, now()), RELAY); if (f.ok) { P.n = f.n; r = f } else far = f.err } // PC가 꺼져 있으면 맡겨 둔 펫을 데려온다
  if (r.ok && fromPC(r.S)) { P.trip = P.want; P.want = null; P.mode = 'own'; P.q = []; P.S.last = now(); P.S.hide = 0; optMine(); const told = E.landed(P.S, now(), 'phone'); save(); push([{ k: 'born', again: 1, told }]) } else { if (r.err !== 'net') P.want = null; save(); head(); if (!quiet) oops(far || r.err) }
}
async function back() {
  if (!P.trip) return; const q = await ask({ k: 'look', ops: [], trip: P.trip }); if (q.err) return oops(q.err)
  if (q.fin) return void await look1(); if (q.out !== P.trip) return win(h2('이 PC에서 온 펫이 아니에요') + p(`${E.josa(P.S.name, '을', '를')} 데려온 PC에서 돌려보내거나, 「잇기 설정」에서 폰에 살게 할 수 있어요.`), [['잇기 설정', () => linkWin(), 'main'], ['닫기', shut]])
  P.S.last = now(); P.sent = 1; optKeep(); save(); const r = await ask({ k: 'back', id: P.trip, S: P.S }); if (!r.ok) { if (r.err === 'net') return waitWin(); P.sent = 0; save(); return oops(r.err === 'unknown' ? 'key' : r.err) } P.sent = 0; P.mode = 'visit'; P.trip = null; const still = P.S.egg || P.S.visit?.st === 'on'; going2 = 1; fromPC(r.S); save(); push([{ k: 'depart' }]); await new Promise(f => setTimeout(f, still ? 300 : 2300)); going2 = 0; push([{ k: 'born', again: 2 }]) }
let going2 = 0 // 화면에서 PC로 걸어 나가는 동안
/** 폰이 먼저 업데이트되어 PC와 말이 안 통할 때. 무엇을 하면 되는지 순서대로 알려 주고 바로 다시 해 볼 수 있게 한다 */
const pcOld = () => win(h2('PC도 업데이트해 주세요') + p(`폰이 먼저 새 버전이 됐어요. PC도 업데이트하면 ${E.josa(P.S?.name ?? '펫', '이', '가')} 다시 오갈 수 있어요. 펫은 그대로 있어요.`) + '<ol><li>PC에서 콩알펫의 「설정」을 눌러요</li><li>「이름과 잇기」에서 「업데이트 확인」을 눌러요</li><li>「업데이트하기」를 누르고 다시 켜질 때까지 기다려요</li></ol>', [['업데이트했어요. 다시 해 보기', () => { shut(); $('#mv').click() }, 'main'], ['나중에 할게요', shut]])
const oops = e => e === 'what' ? pcOld() : win(h2('잘 안 됐어요') + p(WHY[e] ?? WHY.net), [['알겠어요', shut, 'main']])

let waiting = 0; const waitWin = () => { win(h2('잘 도착했는지 확인하고 있어요') + p('PC로 가는 길에 연결이 끊겼어요. PC가 켜져 있으면 곧 알 수 있어요. 그동안은 돌보지 않고 기다려요.'), [['기다릴게요', shut, 'main'], ['폰에서 계속 놀래요', () => win(h2('폰에서 계속 놀까요?') + p('이미 PC에 도착했다면, 다음에 만날 때 PC에 있는 모습으로 돌아가요. 지금부터 폰에서 자란 것은 사라질 수 있어요.'), [['계속 놀래요', () => { P.sent = 0; P.S.last = now(); save(); shut(); push() }], ['기다릴게요', shut, 'main']])]]); waiting = 1 }

// ── 창 ──
const h2 = t => `<h2>${esc(t)}</h2>`, p = (t, c = '') => `<p class="${c}">${esc(t)}</p>`, shut = () => { $('#ui').hidden = true; $('#ui').innerHTML = ''; const f = after; after = null; f?.() }
function win(html, bs) { const w = document.createElement('div'); w.className = 'win'; w.innerHTML = html; for (const [t, f, c] of bs) { const b = document.createElement('button'); b.textContent = t; b.className = c ?? ''; b.onclick = f; w.append(b) } waiting = 0; $('#ui').replaceChildren(w); $('#ui').hidden = false; return w }
const wakeOld = () => { const s = E.load(P.old.pop()); if (s) s.last = now(); return s }
const stay = () => win(h2('폰에서 계속 키울까요?') + p(`${E.josa(P.S.name, '은', '는')} 이제부터 폰에 살아요. 데려온 PC에는 떠나기 전 모습만 남아요. PC를 바꿨거나 잃어버렸을 때만 고르세요.`), [['폰에서 살래요', () => { P.trip = null; P.want = null; P.sent = 0; P.link = null; P.give = null; P.bad = 0; key = null; save(); shut(); push() }], ['그만두기', shut, 'main']])
function linkWin(msg = '') {
  if (P.trip) return win(h2('PC에서 놀러 왔어요') + p(P.bad ? 'PC의 잇기 글자가 바뀌었어요. PC 설정에 보이는 글자를 다시 넣어 주세요.' : online() ? '지금 PC와 이야기하고 있어요.' : 'PC가 꺼져 있거나 인터넷이 끊겼어요.'), [['글자 다시 넣기', () => codeWin(), 'main'], ['PC 없이 폰에서 계속 키우기', stay], ['닫기', shut]])
  if (P.link) return win(h2('PC와 이어져 있어요') + p(online() ? '지금 PC와 이야기하고 있어요.' : 'PC가 꺼져 있거나 인터넷이 끊겼어요.'), [['글자 다시 넣기', () => codeWin(), 'main'], ...([['잇기 끊기', () => { if (moving) return; P.link = null; key = null; P.q = []; P.want = null; if (P.mode === 'visit') { P.S = P.old.length ? wakeOld() : null; P.mode = P.S ? 'own' : 'none' } P.bad = 0; save(); shut(); layout(); push() }]]), ['닫기', shut]]); codeWin(msg)
}
const CODEIN = '<input autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="잇기 글자" placeholder="ABCD-EFGH-JKLM">'
function codeWin(msg = '', scan = '') {
  const w = win(scan ? h2('이 PC와 이을까요?') + p('내 PC의 콩알펫에 나온 QR을 찍었을 때만 눌러 주세요. 남의 QR이면 펫이 그쪽으로 갈 수 있어요.') + (P.S ? '' : p('이 폰에서 키우던 펫이 안 보이면, 늘 쓰던 인터넷 앱에서 콩알펫을 열고 이 글자를 넣어 주세요.')) + CODEIN + p(msg, 'err') : h2('PC와 잇기') + p('PC 콩알펫의 「설정 → 이름과 잇기」에서 「폰과 잇기」를 켜고, 거기 나온 글자 열두 개를 넣어요.' + (P.S ? ' PC에 펫이 없으면 PC 첫 화면의 「폰에 있는 펫 데려오기」를 눌러요.' : '')) + p('나중에 이어도 돼요.') + (window.WEB ? p('PC에 콩알펫이 없으면 PC에서 이 주소를 열어 윈도우용을 깔아 주세요. ' + location.host + location.pathname) : '') + CODEIN + p(msg, 'err'), [['잇기', go, 'main'], ...(P.mode === 'own' && !P.trip && P.old.length ? [[`잠든 ${E.josa(String(P.old.at(-1)?.name ?? '펫'), '과', '와')} 바꾸기`, () => { if (going) return; const s = wakeOld(); if (s) { P.S.last = now(); P.old.unshift(P.S); P.S = s; P.give = null } save(); shut(); push() }]] : []), ['닫기', shut]]), i = w.querySelector('input')
  i.oninput = () => { const s = (readPair(i.value)?.secret ?? i.value).toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 12); i.value = s.replace(/(.{4})(?=.)/g, '$1-') }
  if (scan) { i.value = scan; i.oninput() }
  let going = 0; const sent = g => { const more = g.S && (P.S.pid !== g.S.pid || P.S.last - (P.gave || P.S.last) > 6e4); if (more) asleep(P.S); // 보내는 사이 폰에서 더 자랐으면 버리지 않는다
    P.give = null; P.trip = null; P.want = null; P.bad = 0; P.mode = 'visit'; if (g.S) fromPC(g.S); save(); win(h2(`${E.josa(P.S.name, '이', '가')} PC로 갔어요`) + p('이제 폰과 PC를 오갈 수 있어요. 데리고 나가려면 「폰으로 데려가기」를 눌러요.' + (more ? ' 폰에서 더 자란 모습은 폰에 잠들어 있어요. 잇기를 끊으면 다시 나와요.' : '')), [['알겠어요', shut, 'main']]); layout(); push() }
  async function go() {
    const c = readCode(i.value), e = w.querySelector('.err'), b = w.querySelector('.main'); if (!c) { e.textContent = '글자가 맞지 않아요. 다시 봐 주세요'; return } b.disabled = true; e.innerHTML = 'PC를 찾는 중이에요' + DOTS; const was = P.link; P.link = c; key = null; going = 1; try { await turn(go2) } finally { going = 0; b.disabled = false } async function go2() { const r = await ask({ k: 'look', ops: [], trip: P.trip ?? P.give ?? undefined })
    const no = t => { P.link = was; key = null; e.textContent = t }; if (r.err) return no(r.err === 'key' ? '글자가 달라요. PC에 보이는 것과 같은지 봐 주세요' : r.err === 'net' ? 'PC가 대답하지 않아요. 글자가 맞는지, PC의 콩알펫이 켜져 있는지 봐 주세요' : WHY[r.err] ?? WHY.net)
    P.bad = 0; if (P.give && !P.trip && P.mode === 'own' && r.fin) return sent(r) // 지난번에 이미 도착했다
    if (P.trip && (r.out === P.trip || r.fin)) { save(); shut(); return void setTimeout(look) }
    if (P.trip && (r.S || r.out)) return no(`이 PC에는 다른 펫이 있어요. ${E.josa(P.S.name, '을', '를')} 데려온 PC로 먼저 돌려보내 주세요`)
    if (was && P.mode === 'visit' && (was.secret === c.secret || r.S && r.S.pid === P.S.pid)) { save(); shut(); return void setTimeout(look) }
    if (P.mode === 'visit' && r.S) return win(h2('다른 PC와 이을까요?') + p(`이제 ${E.josa(P.S.name, '은', '는')} 원래 PC에서만 만날 수 있어요.`), [['이을래요', () => { P.link = c; key = null; P.q = []; P.want = null; fromPC(r.S); save(); shut(); push() }, 'main'], ['그만두기', () => { P.link = was; key = null; shut() }]]), void (P.link = was, key = null)
    if (!r.S && !r.out) { if (P.mode !== 'own') return no('PC에서 먼저 펫을 골라 주세요'); P.give ??= uid(); P.S.last = P.gave = now(); save(); const g = await ask({ k: 'give', id: P.give, S: P.S }); if (!g.ok) return no(g.err === 'net' ? '가는 길에 연결이 끊겼어요. 이미 도착했을 수도 있으니 「잇기」를 한 번 더 눌러 주세요' : WHY[g.err] ?? WHY.net); return sent(g) }
    if (!r.S) return no(WHY.busy); const join = () => { if (P.mode === 'own') asleep(P.S); P.link = c; key = null; P.q = []; P.mode = 'visit'; fromPC(r.S); save(); shut(); layout(); push(); win(h2('이어졌어요!') + p(`${E.josa(P.S.name, '은', '는')} 지금 PC에 있어요. 위쪽 「폰으로 데려가기」를 누르면 폰으로 와요. PC를 끈 뒤에도 돼요. 돌아갈 때는 「PC로 보내기」를 눌러요.`), [['알겠어요', shut, 'main']]) }
    if (P.mode === 'own') win(h2('PC 펫과 이을까요?') + p(`지금 폰에 있는 ${E.josa(P.S.name, '은', '는')} 폰에 잠들어 있다가, 잇기를 끊으면 다시 나와요.`), [['이을래요', join, 'main'], ['그만두기', () => { P.link = was; key = null; shut() }]]), P.link = was, key = null; else join()
  } }
}
function bagWin(b, sec) { const c = {}; for (const f of b) { c[f.id] ??= { n: 0, f: 0 }; c[f.id].n++; if (f.fresh) c[f.id].f = 1 } const t = sec > 7200 ? `${sec / 3600 | 0}시간` : `${sec / 60 | 0}분`; win(h2(`${E.josa(P.S.name, '이', '가')} 산책하고 왔어요`) + p(`${t} 동안 ${b.length}개를 주워 왔어요`) + `<div class="bag">${Object.entries(c).map(([k, v]) => `<div class="${v.f ? 'new' : ''}"><img src="${finds[k]}" alt="">${E.FINDS[k][0]}${v.n > 1 ? ' ×' + v.n : ''}${v.f ? '<br>새로 찾음' : ''}</div>`).join('')}</div>`, [['잘했어', shut, 'main']]) }

// ── 이사 번호: 폰을 바꾸거나 앱을 지워도 번호로 되찾는다(move.js). 켜야만 맡긴다 ──
const MV = mover(RELAY), dash = c => c.replace(/(.{4})(?=.)/g, '$1-'), mvBody = () => ({ S: P.S, mode: P.mode, trip: P.trip, link: P.link, give: P.give }); let mvBusy = 0, mvChk = 0
/** 다른 기기로 이사 갔다: 여기 펫은 치워 둔다. 버리지는 않는다 */
function mvGone() { const n = P.S?.name ?? '펫'; P.left = { c: P.mv.c, S: P.S, old: P.old, at: now() }; P.mv = P.tb = null; P.S = P.trip = P.link = P.want = P.give = null; P.old = []; P.q = []; P.sent = 0; P.mode = 'none'; key = null; save(); shut(); layout(); push(); win(h2(`${E.josa(n, '은', '는')} 다른 폰으로 이사 갔어요`) + p('이사 번호로 다른 폰에서 데려갔어요. 여기로 다시 부를 수도 있어요.'), [['여기로 다시 부르기', () => mvFind(P.left?.c), 'main'], ['알겠어요', shut]]) }
async function mvKeep() {
  const m = P.mv, k = [P.mode, P.trip, P.link?.secret, P.S.pid].join(), o = mvBody(), t = now(); const r = await MV.keep('move', m.c, P.me, m.rev, o, P.old); if (P.mv !== m) return r; if (r.moved) { mvGone(); return r } if (r.rev) { Object.assign(m, { rev: r.rev, at: t, k }); mvChk = t; save() } return r
}
/** 가끔: 이사 갔는지 보고, 바뀐 것을 맡긴다. 놀러 와 있는 동안은 PC가 되찾을 수 있게 따로 맡긴다 */
async function mvStep(hid) {
  if (mvBusy || lost || moving || P.sent || document.hidden && hid !== 1) return; mvBusy = 1; const t = now()
  try {
    if (P.mv && P.S) { const m = P.mv, k = [P.mode, P.trip, P.link?.secret, P.S.pid].join(); if (m.k !== k || t - m.at > (P.mode === 'own' ? EVERY : 864e5) || t < m.at) { if (t - (m.try ?? 0) > 6e4 || t < m.try) { m.try = t; await mvKeep() } } else if (t - mvChk > LOOK) { const r = await MV.mine(m.c, P.me); if (P.mv === m && r.moved) return mvGone(); if (r.ok) mvChk = t } }
    if (P.mode === 'own' && P.trip && P.link && P.S) { const id = P.trip, c = P.link.secret, b = P.tb?.id === id ? P.tb : { id, c, rev: 0, at: 0 }; if (t - b.at > (hid === 1 ? 6e4 : TRIPS) || t < b.at) { P.me ??= uid(); const r = await MV.keep('trip', c, P.me, b.rev, { S: P.S, id }); if (P.trip === id) { P.tb = { ...b, rev: r.rev ?? b.rev, at: r.rev ? t : t - TRIPS + 3e5 }; save() } } }
    else if (P.tb) { const b = P.tb; if (await MV.drop('trip', b.c, P.me) && P.tb === b) { P.tb = null; save() } }
  } finally { mvBusy = 0 }
}
setInterval(() => mvStep(), 15000)
const MVWHY = { none: '이 번호로 맡긴 펫이 없어요. 글자를 다시 봐 주세요. 석 달 동안 앱을 안 열었으면 지워졌을 수 있어요', net: '인터넷에 연결되지 않았어요. 잠시 뒤에 다시 해 주세요', self: '이 폰의 콩알펫을 먼저 업데이트해 주세요. 펫은 그대로 있어요', again: '방금 다른 폰에서도 데려가려고 했어요. 다시 한 번 눌러 주세요', full: '지금은 맡길 자리가 없어요. 며칠 뒤에 다시 해 주세요', save: '이 폰에 저장하지 못했어요. 저장 공간을 조금 비워 주세요', trip: '지금 있는 펫을 먼저 PC로 보내거나 잇기를 끊어 주세요', me: '지금 이 폰에서 쓰고 있는 번호예요' }
function moveWin(msg = '') {
  if (P.mode === 'none' || !P.S) return mvFind(P.left?.c); const n = E.josa(P.S.name, '을', '를'), m = P.mv
  if (!m) return win(h2('이사 번호 만들기') + p(`폰을 바꾸거나 앱을 지워도, 번호만 있으면 ${n} 다시 만날 수 있어요.`) + p('만들면 펫 이름과 자란 기록을 잠가서 서버에 맡겨요. 서버는 읽을 수 없어요. 석 달 동안 앱을 안 열면 지워져요.') + p(msg, 'err'), [['번호 만들기', async e => { const b = e.currentTarget; if (mvBusy) return; b.disabled = true; b.innerHTML = '맡기는 중이에요' + DOTS; mvBusy = 1; P.me ??= uid(); P.mv = { c: newSecret(), rev: 0, at: 0, k: '' }; try { const r = await mvKeep(); if (r.rev) { push(); return moveWin() } P.mv = null; save(); moveWin(MVWHY[r.err] ?? MVWHY.net) } finally { mvBusy = 0 } }, 'main'], ['가진 번호로 데려오기', () => mvFind()], ['닫기', shut]])
  const d = now() - m.at, say = d < 36e5 ? '방금' : d < 864e5 ? `${d / 36e5 | 0}시간 전에` : `${d / 864e5 | 0}일 전에`
  win(h2(`${P.S.name}의 이사 번호`) + `<p class="num">${dash(m.c)}</p>` + p('종이에 적거나 그림으로 저장해 두세요. 새 폰의 콩알펫 첫 화면에서 이 번호를 넣으면 와요.') + p('번호를 잃어버리면 저희도 찾아 드릴 수 없어요. 번호를 아는 사람은 펫을 데려갈 수 있으니 남에게 보여 주지 마세요.') + p(`${say} 맡겼어요`) + p(msg, 'err'), [['그림으로 저장하기', mvPic, 'main'], ['번호 복사하기', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(dash(m.c)); b.textContent = '복사했어요. 메모에 붙여 두세요' } catch { b.textContent = '복사가 안 돼요. 적어 두세요' } }], ['그만 맡기기', () => win(h2('그만 맡길까요?') + p('서버에 맡긴 것을 지우고, 이 번호는 못 쓰게 돼요. 펫은 이 폰에 그대로 있어요.'), [['계속 맡길래요', () => moveWin(), 'main'], ['그만 맡기기', async e => { const b = e.currentTarget; b.disabled = true; if (!await MV.drop('move', m.c, P.me)) return moveWin(MVWHY.net); if (P.mv === m) P.mv = null; save(); shut(); push() }]])], ['닫기', shut]])
}
/** 번호를 그림 한 장으로. 앱은 보내기 창, 브라우저는 내려받기 */
async function mvPic() {
  const c = document.createElement('canvas'), g = c.getContext('2d'), i = new Image(), m = P.mv; if (!m) return; c.width = 720; c.height = 860; g.fillStyle = '#FBE8CB'; g.fillRect(0, 0, 720, 860); g.fillStyle = '#3a2230'; g.fillRect(24, 24, 672, 812); g.fillStyle = '#FFF8E8'; g.fillRect(32, 32, 656, 796); i.src = looks({ ...P.S, combo: E.combo(P.S) }); await i.decode().catch(() => {})
  g.imageSmoothingEnabled = false; if (i.width) { const z = Math.max(1, Math.min(360 / i.width, 340 / i.height)), w = i.width * z, H = i.height * z; g.drawImage(i, 360 - w / 2, 440 - H, w, H) } g.fillStyle = '#3a2230'; g.textAlign = 'center'; const T = (t, y, z) => { g.font = z + 'px Galmuri, sans-serif'; g.fillText(t, 360, y) }; T(`${P.S.name}의 이사 번호`, 520, 40); g.fillStyle = '#FFC93C'; g.fillRect(64, 556, 592, 92); g.fillStyle = '#3a2230'; T(dash(m.c), 618, 50); T('콩알펫 첫 화면 → 번호 넣기', 710, 26); T('남에게 보여 주지 마세요', 756, 26)
  const u = c.toDataURL('image/png'); if (Roam) return void Roam.share({ b: u.split(',')[1] }).catch(() => moveWin('그림을 저장하지 못했어요. 번호를 적어 두세요')); const a = document.createElement('a'); a.href = u; a.download = 'kongalpet-number.png'; a.click()
}
function mvFind(c = '', msg = '') {
  const w = win(h2('이사 번호로 데려오기') + p('예전 폰에서 만든 이사 번호 열두 글자를 넣어요.') + (P.S ? p(`지금 있는 ${E.josa(P.S.name, '은', '는')} 폰에 잠들어 있어요. 「PC와 잇기」에서 다시 깨울 수 있어요.`) : '') + CODEIN.replace('잇기 글자', '이사 번호') + p(msg, 'err'), [['데려오기', go, 'main'], ['닫기', shut]]), i = w.querySelector('input'), e = w.querySelector('.err'), b = w.querySelector('.main'); i.oninput = () => { i.value = dash(i.value.toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 12)) }; i.value = c; i.oninput()
  async function go() {
    const s = readCode(i.value)?.secret, no = k => { b.disabled = false; e.textContent = MVWHY[k] ?? MVWHY.net }; if (!s) { e.textContent = '글자가 맞지 않아요. 다시 봐 주세요'; return } if (P.mv?.c === s) return no('me'); if (P.S && (P.mode !== 'own' || P.trip || P.sent)) return no('trip'); if (mvBusy) return; mvBusy = 1; b.disabled = true; e.innerHTML = '찾는 중이에요' + DOTS
    try {
      P.me ??= uid(); const f = await MV.find(s); if (f.err) return no(f.err); if (!save()) return no('save'); const r = await MV.claim(s, P.me, f); if (r.err) return no(r.err); const D = f.D, was = P.mv
      if (P.S && P.S.pid !== D.S.pid) asleep(P.S); const L = D.link && goodSecret(D.link.secret) ? D.link : null; P.old = [...P.old, ...(Array.isArray(D.old) ? D.old : []).filter(o => o && !P.old.some(q => q.pid === o.pid))]; Object.assign(P, { S: D.S, link: L, trip: L ? D.trip ?? null : null, give: D.give ?? null, want: null, q: [], sent: 0, bad: 0, mode: L && D.mode === 'visit' ? 'visit' : 'own', left: null, mvAsk: 1 }); P.mv = { c: s, rev: r.rev, at: now(), k: [P.mode, P.trip, P.link?.secret, P.S.pid].join() }; mvChk = now(); key = null; if (P.mode === 'own') { P.S.last = now(); P.S.hide = 0 }
      save(); layout(); push([{ k: 'born', again: 1 }]); win(h2(`${E.josa(P.S.name, '이', '가')} 이사 왔어요!`) + p('예전 폰에서 마지막으로 맡긴 모습이에요. 번호는 그대로 쓰면 돼요. 예전 폰에서는 이제 만날 수 없어요.'), [['반가워!', shut, 'main']]); if (was) MV.drop('move', was.c, P.me)
    } finally { mvBusy = 0 }
  }
}
/** 정이 들 무렵 한 번만 물어본다 */
function mvAsk() { if (P.mv || P.mvAsk || P.mode !== 'own' || P.trip || P.link || P.sent || !P.S || P.S.egg || P.S.days < 3 || P.S.focus || P.S.visit || P.S.tips.how < 9 || moving || beat < 60 || !$('#ui').hidden || document.querySelector('#gate')) return; P.mvAsk = 1; save(); win(h2('우리 헤어지지 않게') + p(`“번호 하나 적어 둘래요? 폰을 바꿔도 제가 찾아갈게요.”`) + p(`이사 번호를 만들어 두면 폰을 바꾸거나 앱을 지워도 ${E.josa(P.S.name, '을', '를')} 다시 만날 수 있어요.`), [['적어 둘래요', () => moveWin(), 'main'], ['다음에', () => win(h2('언제든 만들 수 있어요') + p('「설정 → 이름과 잇기」의 「이사 번호」에 있어요.'), [['알겠어요', shut, 'main']])]]) }

// ── 바깥 화면 ──
const HERE = window.WEB && /Windows NT/.test(navigator.userAgent) ? '여기' : '폰'
/** 머리글의 도토리 숫자: 어느 칸에서든 같은 자리에 보인다 */
const ACORN = bake(['....oo....', '...oTTo...', '.ooTTTToo.', 'oTTtTTtTTo', 'oooooooooo', '.oNnnnnno.', '.oNnnnnno.', '..onnnno..', '...onno...', '....oo....'])
/** 소식 표지는 이름표 바로 아래에 둔다(이름이 길면 이름표가 두세 줄이 된다) */
const hud = () => { const p = $('#st'); if (p.offsetHeight) document.body.style.setProperty('--hud', p.offsetTop + p.offsetHeight + 8 + 'px') }
/** 지갑 숫자: 바뀌면 40ms 한 컷씩 따라가고, 늘었을 때는 다 오른 뒤 한 번 튄다. 「움직임 줄이기」에서는 바로 바뀐다 */
let acAt = null, acT = 0, acUp = 0
function wallet() { const to = P.S?.acorn; if (to == null || P.S.egg || P.S.out) { acAt = null; return } if (acAt == null || matchMedia('(prefers-reduced-motion:reduce)').matches) { acAt = to; return } if (acAt === to || acT) return; acUp = to > acAt
  acT = setInterval(() => { const to = P.S?.acorn, b = $('#ac b'); if (to == null || !b) { clearInterval(acT); acT = 0; acAt = to ?? null; return } const d = to - acAt; acAt += Math.sign(d) * Math.max(1, Math.ceil(Math.abs(d) / 4)); b.textContent = acAt; if (acAt !== to) return; clearInterval(acT); acT = 0; const a = $('#ac'); if (acUp && a) { a.classList.remove('got'); void a.offsetWidth; a.classList.add('got') } }, 40) }
let pcAt = ''
function head() {
  if (!P.S) return; wallet(); const n = esc(P.S.name), d = $('#scene iframe')?.contentWindow?.dev?.().do ?? '', b = $('#mv'), v = P.mode === 'visit', s = $('#scene'), pc = v && !going2; s.classList.toggle('pc', pc); s.classList.toggle('off', pc && !online()); s.dataset.t = online() ? 'PC 화면을 보고 있어요' : old1 ? 'PC의 콩알펫을 업데이트해 주세요' : 'PC가 꺼져 있어요'; { const k = v ? `${online()}${old1}${lostNet}` : ''; if (k !== pcAt) { pcAt = k; setTimeout(push) } } // PC가 켜지고 꺼진 것을 아래 단추도 바로 안다
  $('#st').innerHTML = `${n} · ${going2 ? 'PC로 가요' : v ? online() || old1 ? 'PC에 있어요' : 'PC에 두고 왔어요' : P.trip ? HERE + '에 놀러 왔어요' : HERE + '에 살아요'}${P.S.egg || P.S.out ? '' : `<i id="ac"><img src="${ACORN}" alt="도토리"><b>${acAt ?? P.S.acorn}</b></i>`}<small>${going2 ? '다녀올게요!' : P.sent ? '잘 도착했는지 확인하는 중' : P.bad ? 'PC의 잇기 글자가 바뀌었어요' : v ? online() ? `폰으로 들여다보는 중${P.want ? ' · 데려오는 중' : ''}` : old1 ? 'PC를 업데이트하면 다시 오갈 수 있어요' : P.q.length ? `전해 줄 것 ${P.q.length}개` : '마지막으로 본 모습이에요' : esc(d)}</small>${P.S.egg || P.S.out || v ? '' : (q => `<i id="gb"><i style="width:${q ? Math.max(4, P.S.days / q[0] * 100) : 100}%"></i><b>함께 ${P.S.days}일${q ? ` / ${q[0]}일` : ''}</b></i>`)(E.nextMile(P.S))}`
  if (moving) { if (!b.querySelector('.dots')) b.innerHTML = '가는 중' + DOTS } else b.textContent = P.bad ? '글자 다시 넣기' : v ? '폰으로 데려가기' : P.trip ? 'PC로 보내기' : 'PC와 잇기'; b.disabled = moving; b.classList.toggle('main', !!(v || P.trip || P.bad)); document.body.classList.toggle('solo', !moving && !(v || P.trip || P.bad)) /* 이을 PC가 없고 오가는 중도 아니면 방이 전체인 펫 칸에서는 「PC와 잇기」를 숨긴다(다른 칸의 위쪽 줄과 설정에는 그대로 있다) */; hud() // 이을 PC가 없을 때는 조용한 색
}
$('#st').onclick = () => { if (document.body.classList.contains('cpt')) emit({ us: 1 }) }; setInterval(() => { let on = false; try { on = !!$('#scene iframe')?.contentDocument?.querySelector('#bell') } catch {} document.body.classList.toggle('alert', on) }, 400) /* 도감·친구·설정에서는 방을 접어 두고, 알림 카드가 뜬 동안만 편다 */; $('#pill').onclick = () => emit({ more: 1 }); $('#cam').onclick = () => emit({ photo: 1 }); $('#set').onclick = () => { if (!moving && !lost) emit({ set: 1 }) }; for (const [k, v] of [['#cam', tabs.cam], ['#set', tabs.set]]) { const i = new Image(); i.src = v; i.alt = ''; $(k).append(i) }
$('#mv').onclick = async () => { if (P.bad) return codeWin(); if (P.sent) return waitWin(); if (P.mode === 'own' && !P.trip) return linkWin(); moving = true; head(); try { P.mode === 'visit' ? await turn(() => take()) : await turn(back) } finally { moving = false; head() } }
/** 하늘과 땅. 나들이를 가 있으면 그곳의 배경으로 바뀐다(동굴에는 구름도 비도 없다) */
const PA = placeArt(bake, ART); let peekR = null, arrAt = 'pet', roomH = 0
/** 지금 방 안인가. 나들이를 갔거나 PC 화면을 들여다볼 때는 아니다 */
/** 폰 방의 점 하나 크기. 띠에는 s.dot으로 넘긴다 */
const ROOMDOT = 4, FRONT = 148 /* 단추 줄 88 + 늘 있는 메뉴 60 */; setDot(ROOMDOT); let rh = 0; let pillAt = ''
const inRoom = () => !!P.S && !(P.mode === 'visit' && !going2) && !(mine() && E.placeOf(P.S, Date.now()))
/** 방은 칸마다 그 높이에 맞춰 다시 짓는다. 펫 칸은 바닥이 깊고, 다른 칸은 얕다. 바닥 깊이(fl)와 방 높이(rh)는 띠에도 알린다 */
function roomArt(wx) { const e = $('#scene'), r = { ...P.S.room, ...(peekR && { [peekR[0]]: peekR[1] }) }, cs = getComputedStyle(document.body), W = Math.max(60, Math.ceil(innerWidth / DOT)), front = Math.round(FRONT / DOT), all = document.body.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom), B = document.body.classList, H = Math.max(80, Math.ceil(B.contains('cpt') ? all / DOT : all * (B.contains('deck') ? .46 : .42) / DOT + front)), t = Date.now(), lamps = lampsOf(P.S, P.home, t), X = P.S.opt.fest !== 0 && yule(t), k = 'room' + roomKey(r, W, H, t, wx, X, lamps) + front, { fl } = plan(H, front); if (fl !== FLOOR || rh !== H - front) { setFloor(fl); rh = H - front; setTimeout(push) } if (skyAt === k) return; const set = () => { const o = bigRoom(r, W, H, t, wx, X, front, lamps); e.style.setProperty('--front', front * DOT + 'px'); for (const [n, u] of [['--sky', o.u], ['--cloud', o.a], ['--fall', o.b]]) e.style.setProperty(n, `url(${u})`); e.style.setProperty('--rw', W * DOT + 'px'); let q = $('#hearth'); if (!o.fire) q?.remove(); else { if (!q) { q = document.createElement('i'); q.id = 'hearth'; q.style.backgroundImage = `url(${fireRow})`; e.prepend(q) } q.style.left = o.fire.x * DOT + 'px'; q.style.setProperty('--b', o.fire.y * DOT + 'px') } e.dataset.wx = e.dataset.place = ''; document.body.classList.add('room') }, trek = skyAt && !skyAt.startsWith('room') && !matchMedia('(prefers-reduced-motion: reduce)').matches && document.body.dataset.was === 'place'; document.body.dataset.was = 'room'; skyAt = k; if (!trek) return set(); e.classList.add('trek'); setTimeout(() => { if (skyAt === k) set(); e.classList.remove('trek') }, 900) }
function scenery() {
  document.body.classList.toggle('early', !!P.S && !P.S.open && !E.isOpen(P.S, 'book.kin')) /* 첫날은 사진 단추를 감춘다 */
  document.body.classList.toggle('noyd', !E.YARD || !P.S || P.S.tips.how < 9 || !!P.S.egg || !!P.S.out || !!P.S.focus)
  const k = hourKind(new Date().getHours()), s = E.seasonOf(Date.now()), wx = mine() ? WX?.now()?.now ?? null : null, pl = mine() && P.S ? E.placeOf(P.S, Date.now()) : null
  if (inRoom()) { roomArt(wx); return k }
  if (skyAt !== k + s + wx + pl) { const room0 = skyAt.startsWith('room'), first = !skyAt, was = room0 || skyAt.endsWith('null') ? null : 1; skyAt = k + s + wx + pl; const e = $('#scene'), put = (n, u) => e.style.setProperty(n, u ? `url(${u})` : 'none'), set = () => { document.body.classList.remove('room'); document.body.dataset.was = pl ? 'place' : ''; $('#hearth')?.remove(); e.dataset.wx = pl === 'cave' ? '' : wx ?? ''; e.dataset.place = pl ?? ''; put('--sky', pl ? PA.back(pl, k) : sky(k, s, 160, 90, .2, 0, wx)); put('--cloud', pl ? null : cloudy(k, 160, 90)); put('--fall', pl === 'cave' || pl === 'beach' && !wx ? null : falling(k, s, 160, 90, wx)) }
    if (first || !pl === !was || matchMedia('(prefers-reduced-motion: reduce)').matches) set(); else { e.classList.add('trek'); setTimeout(() => { set(); e.classList.remove('trek') }, 900) } } // 걸어가는 동안 잠깐 어두워졌다가 새 곳이 보인다
  return k
}
$('#yd').onclick = () => emit({ yard: 1 }); setInterval(() => { if (P.S && $('#scene iframe')) scenery() }, 15000); addEventListener('resize', () => { if (P.S && $('#scene iframe')) scenery() })
function layout() {
  if (!P.S) document.body.classList.remove('slim', 'deck', 'room')
  const on = !!P.S; $('header').hidden = !on; $('#scene').hidden = !on; if (on && !$('#scene iframe')) { const f = document.createElement('iframe'); f.title = '펫'; f.src = 'strip.html'; stage = 0; $('#scene').append(f); f.onload = () => { stage = 1; const e = pend; pend = []; if (e.length) push(e); f.contentWindow.addEventListener('pointerdown', e => { cur = e.clientX }) } } if (!on) { $('#scene').innerHTML = ''; stage = 0 }
  const k = scenery(); $('#scene').className = k === 'day' ? '' : k; $('#scene').classList.toggle('calm', !P.S?.opt.fx); head()
}
const skyNow = () => WX?.now()?.now ?? ''
/** 닫아 둔 동안 펫이 겪은 일 하나를 그림 한 장으로 들려준다. 고르지 않고 닫으면 첫 화면의 가운데 단추에서 기다린다 */
function taleOpen(bag = []) { if (!mine() || moving || lost || !P.S || P.S.egg) return 0; const w = tale({ S: P.S, wx: skyNow, bag, act: (n, ...a) => { const ev = act(P.S, n, a, now()); save(); push(); return ev }, end: ev => { shut(); push(ev) } }); if (!w) return 0; waiting = 0; $('#ui').replaceChildren(w); $('#ui').hidden = false; return 1 }
/** 짐 고르기. 첫 화면의 가운데 단추에서 연다 */
function packOpen() { if (!mine() || moving || lost || !P.S || P.S.egg) return; const w = packing({ S: P.S, wx: skyNow, look: 1, act: (n, ...a) => { const ev = act(P.S, n, a, now()); save(); push(); return ev }, end: ev => { shut(); push(ev) } }); if (w) { waiting = 0; $('#ui').replaceChildren(w); $('#ui').hidden = false } }
function wake() { if (lost || theirs()) return stale(); layout(); if (P.mode === 'own' && !P.sent && now() - P.S.last > 120e3) { const { ev, bag, sec, tale: k } = E.stroll(P.S, now()); save(); const sm = ev.filter(e => e.k === 'small'); push(bag.length || k ? ev.filter(e => e.k !== 'small') : ev); if (k && taleOpen(bag)) after = () => push(sm); else if (bag.length) { bagWin(bag, sec); after = () => push(sm) } } look(); setTimeout(() => mvStep(), 1200) }
if (unread) { const i = setInterval(() => { if (!$('#ui').hidden || document.querySelector('#gate')) return; clearInterval(i); win(h2('기록을 읽지 못했어요') + p('펫의 기록은 지우지 않고 이 폰에 따로 두었어요. 다음 업데이트에서 읽히면 저절로 돌아와요.') + p('PC와 이어 둔 펫이라면 「PC와 잇기」로 다시 만날 수 있어요.'), [['알겠어요', shut, 'main']]) }, 800) }
let beat = 0; setInterval(() => { if (document.hidden || !P.S || lost) return; beat++; greet(); mvAsk(); if (nosave > 2 && !PF && !told && $('#ui').hidden) { told = 1; win(h2('저장하지 못하고 있어요') + p('이 브라우저에 자리가 없거나 저장이 막혀 있어요. 이대로 닫으면 방금 자란 것이 사라질 수 있어요. 시크릿 창이면 보통 창에서 열고, 폰의 저장 공간을 조금 비워 주세요.'), [['알겠어요', shut, 'main']]) } if (P.sent) { head(); if (beat % 5 === 0) look() } else if (P.mode === 'own') { if (now() - P.S.last > 120e3) return wake(); if (!moving) push([...E.tick(P.S, now(), 0), ...blessed()]); if (beat % 10 === 0) save(); if (P.trip && beat % 15 === 0) { look(); const d = E.toWork(P.S.opt, now()); if (d && P.hi !== d && online() && !P.S.egg && !P.S.focus && !moving && $('#ui').hidden) { P.hi = d; save(); push([{ k: 'gowork' }]) } } } else { head(); if (beat % (now() - touched < 30000 || P.want || P.q.length ? 5 : 20) === 0) look() } }, 1000) // 가만히 보고만 있으면 천천히 묻는다
document.addEventListener('visibilitychange', () => { if (document.hidden) { save(); mvStep(1); F.stop(); if (!moving) { line2?.stop(); line2 = null } } else { mvChk = 0; wxStep(); wake(); indoors() } })
/** 뒤로 가기: 가장 위에 뜬 것부터 한 단계씩 닫는다. 첫 화면이라 닫을 것이 없으면 false */
function stepBack() {
  if ($('#sp')) return true; if (lost || $('#gate')) return false; const B = document.body.classList, one = f => { try { return !!f?.contentWindow?.backOne?.() } catch (e) { console.error('뒤로', e); return false } }, home = $('#home'), room = $('#scene iframe')
  if (B.contains('cave')) return one(home), true /* 놀이와 굴은 스스로 묻거나 나온다. 그동안 미뤄 둔 창은 나온 뒤에 보인다 */; if (!$('#ui').hidden) { shut(); return true }
  return B.contains('full') ? one(home) : B.contains('slim') ? one(home) || one(room) /* 방이 다 가려진 화면: 안 보이는 방의 카드보다 앞에 보이는 것부터 */ : one(room) || one(home)
}
const LEAVE = 2500; let askT = 0, bkT; const once = () => { if (now() - askT < LEAVE) return false; askT = now(); let e = $('#bk'); if (!e) { e = document.createElement('div'); e.id = 'bk'; e.setAttribute('role', 'status'); document.body.append(e) } e.textContent = '한 번 더 누르면 나가요'; e.className = 'on'; clearTimeout(bkT); bkT = setTimeout(() => { e.className = '' }, LEAVE); return true }
try { const A = window.Capacitor?.Plugins?.App; A?.addListener('backButton', () => { if (stepBack()) return void (askT = 0); if (!once()) { askT = 0; (A.minimizeApp ?? A.exitApp)() } /* 끄지 않고 뒤로 보낸다. 다시 열면 하던 그대로 */ }) } catch { /* 브라우저 */ }
/** 안드로이드의 웹(홈 화면에 추가한 것도)은 뒤로 가기를 알려 주지 않는다. 화면을 누를 때 기록을 몇 칸 쌓아 두고, 한 칸 돌아올 때마다 한 단계 닫는다.
 *  누르지 않고 쌓은 칸은 브라우저가 건너뛰므로 누른 직후에만 쌓는다. 아이폰은 가장자리를 쓸면 화면이 통째로 밀려서 놀이에 방해가 되니 쌓지 않는다 */
if (!window.Capacitor && /Android/.test(navigator.userAgent)) {
  const POOL = 12; let dep = history.state?.k ?? 0, going = 0; if (history.state?.k == null) history.replaceState({ k: 0 }, '')
  const fill = () => { if (!going && now() - askT > LEAVE) while (dep < POOL) history.pushState({ k: ++dep }, '') }
  setInterval(() => { if (dep < POOL && navigator.userActivation?.isActive) fill() }, 300)
  addEventListener('popstate', e => { const k = e.state?.k ?? 0, was = dep; dep = k; if (going) { going = 0; return } if (k >= was || e.state?.k == null && location.hash) return; if (stepBack()) { askT = 0; if (!k) fill(); return } once(); if (k) { going = 1; history.go(-k) } /* 맨 앞 칸으로 가 두면 다음 뒤로 가기가 정말 나간다 */ })
}
if (location.hash === '#dev') window.P = () => P; { const b = document.createElement('div'); b.id = 'sp'; b.className = 'full'; document.body.append(b); splash(b, P.S).catch(e => console.error('시작 화면', e)).finally(() => b.remove()); setTimeout(() => b.remove(), 5000) } invited(); $('#home').addEventListener('load', e => { const d = e.target.contentDocument, s = d.createElement('style'); s.textContent = '.hero.egg{display:none}'; d.head.append(s) }); /* 알은 위쪽 방에 이미 보인다. 아래에 또 그리면 「알 쓰다듬기」가 메뉴에 잘린다 */ $('#home').src = 'home.html'; wake(); indoors()
