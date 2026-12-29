// 붕어빵 장사 화면. 규칙은 stall.js, 그림은 arcart.js. 아래 무쇠 틀에서 굽고, 가운데 진열대에 모아, 위의 손님에게 건넨다
import * as R from './stall.js'; import * as A from './arcart.js'; import { pet } from './art.js'
import { $, bits, bump, burst, calm, card, dust, G, hush, img, load, M, open, pop, pops, say, shut, snd, twice, won, word } from './arcadeui.js'
import { bagOf } from './bagui.js'; import { bodies, body, gait, kick, motes, settle, stand } from './motion.js'
const cv = $('#g'), X = cv.getContext('2d'), KEY = ['stall', 'stall2', 'stall3'], best = p => M.best[KEY[p]] ?? 0, openTo = () => R.stars(0, best(0)) ? R.stars(1, best(1)) ? 2 : 1 : 0
let D = 3, W, H, S = null, place = 0, back, roof, desk, plate, plate0, cell, IX, IY, CY, CH, TX, TW, FW = 30, FH = 18, last = 0, T = 0, halt = 0, joy = 0, jolt = 0, shown = 0, puff = [], fly = [], me = {}, first = !best(0), hint = 0, snow = [], done = 0
/** 몸짓: 손님은 걸어와서 걸어 나가고, 산 붕어빵은 손님에게 날아간다 */
const fx = motes(), self = body(), MO = new WeakMap, of = bodies(); let gone = [], act = null, spots = new Map
place = openTo(); while (place && !best(place) && best(place - 1) < 1) place--
const CAST = { norm: ['cat', 'dog', 'rabbit', 'hamster', 'hedgehog', 'tabby', 'corgi', 'calico', 'shiba', 'cheese', 'poodle', 'beagle'], kid: ['chick'], gran: ['capybara'], boss: ['fox'], fine: ['siamese'], team: ['penguin'] }, WHO = new Map(), who = c => { const L = CAST[c.k], k = L[c.z * L.length | 0]; if (!WHO.has(k)) { WHO.set(k, {}); for (const f of ['open', 'happy', 'shut']) for (const l of [0, 1, 2]) load(pet(k, { stage: 5, face: f, legs: l })).then(i => { WHO.get(k)[f + (l ? 'ab'[l - 1] : '')] = i; WHO.get(k)[f + (l ? 'ab'[l - 1] : '') + 2] = twice(i) }) } return WHO.get(k) }
const BREAD = {}, MINI = {}, art = () => { for (const k in A.DONE) BREAD[k] = A.fish(FW, FH, A.DONE[k]); for (const f of 'pcs') { BREAD[f] = A.fish(FW, FH, A.DONE.batter, { flat: 1, fill: f }); MINI[f] = [0, 1, 2].map(a => A.mini(f, a)); MINI[f][3] = A.mini(f, 0, 1) } }
function fit() {
  D = innerHeight / 3 >= 200 && innerWidth / 3 >= 118 ? 3 : 2; W = Math.ceil(innerWidth / D); H = Math.ceil(innerHeight / D); cv.width = W; cv.height = H; cv.style.width = W * D + 'px'; cv.style.height = H * D + 'px'
  const foot = Math.ceil((54 + 18 + (parseFloat(getComputedStyle($('#bot')).bottom) || 9) - 9) / D), top = Math.ceil((parseFloat(getComputedStyle($('#top')).top) || 8) / D), IW = Math.min(W - 6, 156), c = Math.floor((IW - 4) / 3), room = H - foot - top - 26 - 60 - 28
  const h = Math.max(20, Math.min(27, Math.floor(room / 3))); cell = [c, h]; FW = Math.min(30, c - 8); FH = Math.min(18, h - 6); FW = Math.min(FW, Math.round(FH * 1.75)); IX = W - c * 3 >> 1; IY = H - foot - h * 3 - 3; CH = 27; CY = IY - CH - 2; TW = Math.min(W - 34, 112); TX = Math.min(W - TW - 3, Math.round(W / 2 - 40)); if (TX < 28) TX = 28
  G.low = CY - top - 26 < 74; art(); back = null; roof = A.awning(W, 13); desk = A.counter(W, H - CY); plate = A.iron(c, h, FW, FH); plate0 = A.iron(c, h, FW, FH, 1)
}
const top0 = () => Math.ceil(($('#hud').getBoundingClientRect().bottom || 80) / D), seat = j => Math.round(W * (j + .5) / R.SEATS), mold = i => [IX + i % 3 * cell[0], IY + (i / 3 | 0) * cell[1]]
const slot = i => { const n = R.room(S) > 8 ? 6 : 4, w = (TW - 4) / n; return [TX + 2 + i % n * w + (w - 15) / 2, CY + 3 + (i / n | 0) * 11] }
// ── 일어난 일을 소리와 움직임으로
const SING = ['do', 're', 'mi', 'sol', 'la', 'high']
function on([k, a, b, c, d]) {
  if (k === 'pour') { snd('tok'); work('pour'); for (const i of a) { const [x, y] = mold(i); burst(x + cell[0] / 2, y + cell[1] / 2, ['#fff7e2', '#f6e6be'], 5, 16) } if (hint === 1) step1(2) }
  if (k === 'soft') { const m = S.molds[a]; m.shake = .25 }
  if (k === 'turn') { const [x, y] = mold(a); if (b === 'crisp') { snd(S.molds[a].s === 1 ? 'pok' : 'pet'); if (hint === 2 && S.molds[a].s === 1) step1(3); if (hint === 4) step1(5) } if (b === 'burn') { snd('bonk'); for (let i = 0; i < 4; i++) puff.push({ x: x + cell[0] / 2, y: y + 4, t: 1 + i * .2, d: 1 }) } }
  if (k === 'flip') { const [x, y] = mold(a); S.molds[a].flip = .22; snd('lift'); work('flip'); fx.puff(x + cell[0] / 2, y + 4, 3, '#fff'); if (b) { burst(x + cell[0] / 2, y + 4, ['#ffe796', '#fff'], 8, 30); pop(x + cell[0] / 2, y + 5, '딱!', '#FFE27A', 11, .55) } if (hint === 3) step1(4) }
  if (k === 'take') { work('flip'); const [x, y] = mold(a), q = S.tray.length - 1, [tx, ty] = slot(q); fly.push({ x0: x + cell[0] / 2 - 7, y0: y + 6, x1: tx, y1: ty, t: 0, i: MINI[S.tray[q].f][b], id: S.tray[q].id }); if (b === 2) { snd('win'); pop(x + cell[0] / 2, y + 4, '황금!', '#FFE27A', 11, .75); burst(x + cell[0] / 2, y + 8, ['#ffd24e', '#fff3a8', '#fff'], 14, 44) } else { snd('pop'); if (b) pop(x + cell[0] / 2, y + 4, '바삭!', '#FFE27A', 11, .6) } if (hint && hint < 6) step1(6) }
  if (k === 'burn') { work('pour'); const [x, y] = mold(a); fx.puff(x + cell[0] / 2, y + 6, 7, '#4d3c3e', 0, 1.4); snd('land'); burst(x + cell[0] / 2, y + cell[1] / 2, ['#33262a', '#4d3c3e', '#6d5856'], 10, 30) }
  if (k === 'full') { snd('bonk'); say('진열대가 꽉 찼어요. 손님에게 먼저 건네요', 1800) }
  if (k === 'no') { S.line[a].shake = .3; snd('bonk'); if (b) say('이 손님은 바삭한 것만 찾아요. 반짝일 때 눌러 보세요', 2600); else if (first) say('찾는 속이 진열대에 없어요. 말풍선을 봐요', 2200) }
  if (k === 'part') { snd('pok'); pop(seat(a), CY - 24, '조금만 더요!', '#CFE8FF') }
  if (k === 'paid') { snd(SING[Math.min(5, c - 1)]); work('give'); if (c % 5 === 0) snd('coin'); joy = .7; pop(seat(a), CY - 26, '+' + won(b), '#FFE27A', c > 4 ? 22 : 11); if (d) pop(seat(a), CY - 42, '고마워요, 덤이에요', '#CFE8FF'); for (let i = 0; i < Math.min(9, 3 + b / 1500); i++) fly.push({ x0: seat(a) + i * 3 - 9, y0: CY - 14, x1: W - 34, y1: 8, t: -i * .05, i: A.COIN, coin: 1 }); setTimeout(() => bump('#mo'), 480); if (hint === 6) { hint = 0; first = false; say('두 번 다 반짝일 때 누르면 황금 붕어빵!', 4200) } }
  if (k === 'left') { snd('land'); pop(seat(a), CY - 24, '다음에 올게요', '#dfe6f2') }
  if (k === 'come') { if (b !== 'norm') { snd('bubble'); const t = { kid: '병아리는 성격이 급해요. 값은 더 줘요', gran: '모두 바삭하면 할머니가 덤을 줘요', boss: '여우 과장님은 한꺼번에 많이 사 가요', fine: '샴고양이는 바삭한 것만 사요. 값은 넉넉해요', team: '펭귄 단체 손님이에요! 여덟 마리요!' }[b]; if (!seen.has(b)) { seen.add(b); if (!hint) say(t, 3400) } } }
  if (k === 'taste') pop(seat(a), CY - 20, `맛보기 +${b}`, '#FFC08A'); if (k === 'patch') pop(seat(a), CY - 36, '반창고! 연속은 그대로', '#CFE8FF')
  if (k === 'soup') pop(seat(a), CY - 20, '국물 +400', '#FFC08A')
  if (k === 'cold') { const i = S.tray.findIndex(q => q.id === a); if (i >= 0) { const [x, y] = slot(i); pop(x + 7, y, '식었어요', '#CFE8FF') } }
  if (k === 'train') { snd('grow'); jolt = .25; pop(W / 2, CY - 50, '열차가 왔어요', '#CFE8FF') }
  if (k === 'bird') { snd('tickle'); if (!seen.has('bird')) { seen.add('bird'); say('참새가 붕어빵을 노려요! 눌러서 쫓아요', 2600) } }
  if (k === 'shoo') { snd('tickle'); pop(TX + TW / 2, CY - 6, '+' + won(a), '#FFE27A'); burst(TX + TW / 2, CY + 4, ['#A9774A', '#FFF8E8'], 8, 30) } if (k === 'stole' && a) { snd('bonk'); pop(TX + TW / 2, CY - 6, '한 마리 가져갔어요', '#dfe6f2') }
  if (k === 'part') work('give'); if (k === 'shop') setTimeout(shop, 500); if (k === 'end') setTimeout(over, 700)
}
const seen = new Set(best(0) ? Object.keys(CAST) : []); if (best(0)) seen.add('bird')
/** 첫날 첫 붕어빵까지만 차례로 알려 준다 */
function step1(n) { hint = n; const t = ['', '빈 틀을 눌러 반죽을 부어요', '익고 있어요. 조금만 기다려요', '반짝여요! 지금 눌러서 뒤집어요', '뒤쪽도 익고 있어요', '한 번 더 반짝여요! 눌러서 꺼내요', '손님을 누르면 붕어빵을 건네요'][n]; if (t) say(t, 6e4) }
let hs = ''; function hud(now) { if (!S) return; const g = R.goal(S), got = S.got ?? 0, k = [S.day, Math.ceil(S.t), S.total, S.cash, got, S.c].join(); $('#tm i').style.width = Math.max(0, Math.min(1, S.t / R.DAY) * 100) + '%'; $('#tm').className = 'gl' + (S.t < 8 ? ' lo' : ''); if (k === hs && !now) return; hs = k; $('#d').textContent = `${S.day}일째`; $('#mo').innerHTML = img(A.COIN, 3) + `<span id="cash">${won(S.cash)}</span>`; $('#sb').innerHTML = (g ? got >= g ? '<span style="color:#3f7a45">오늘 목표 채움!</span>' : `<span>오늘 ${won(got)} / ${won(g)}</span>` : `<span>오늘 ${won(got)}</span>`) + `<span style="margin-left:auto">${S.c > 1 ? S.c + '명 연속' : ''}</span>` }
function bots() { const b = $('#bot'); b.hidden = !S || S.ph !== 'open'; b.replaceChildren(...(S ? R.fills(S) : []).map(f => { const e = document.createElement('button'); e.innerHTML = img(MINI[f][0], 2) + R.FILL[f][0]; e.className = S.fill === f ? 'on' : ''; e.onpointerdown = q => { q.preventDefault(); if (S.fill !== f) { S.fill = f; snd('pok'); bots() } }; return e })) }
// ── 카드들
const row3 = (n, z = 3) => `<div class="st">${[0, 1, 2].map(i => img(i < n ? A.STAR1 : A.STAR0, z)).join('')}</div>`
function home() {
  S = null; hint = 0; back = null; $('#top').style.visibility = ''; $('#bot').hidden = true; $('#say').hidden = true; shut(); const P = R.PLACE[place], can = place <= openTo(), b = best(place); $('#d').textContent = '붕어빵 장사'; $('#mo').textContent = ''; $('#tm i').style.width = '100%'; $('#tm').className = 'gl'; $('#sb').innerHTML = '<span>닷새 동안 굽고 팔아요</span>'
  const e = $('#home'); e.hidden = false; e.innerHTML = `<div class="lv"><button id="pl" aria-label="앞 장소">‹</button><b>${P.n}</b><button id="pr" aria-label="다음 장소">›</button></div>${row3(R.stars(place, b))}<p>${can ? P.d + (b ? `<br>최고 ${won(b)}원` : '') : `「${R.PLACE[place - 1].n}」에서 별 하나를 받으면 열려요`}</p><button id="go" class="main">장사 시작</button>`; $('#go').before(bag.button())
  $('#pl').disabled = !place; $('#pr').disabled = place > 1; $('#go').disabled = !can; const mv = d => () => { place += d; snd('pok'); home() }; $('#pl').onclick = mv(-1); $('#pr').onclick = mv(1); $('#go').onclick = start
}
const bag = bagOf('s', M.bag, { card, shut, snd, home: () => home() })
/** 달 조각을 가져왔으면 가게 물건 하나를 들고 연다 */
function gift() { halt = 1; const t0 = performance.now(); card('<h2>하나를 들고 시작해요</h2><p>달 조각이 골라 온 물건이에요</p>'); for (const k of S.gift) { const b = document.createElement('button'), U = R.UP[k]; b.className = 'it free'; b.dataset.k = k; b.innerHTML = `<span class="ic">${img(A.GEAR[k], 3)}</span><div>${U[0]}<small>${U[1]}</small></div>`; b.onclick = () => { if (performance.now() - t0 < 450 || !R.takeGift(S, k)) return; S.ev.length = 0; halt = 0; snd('grand'); shut(); fit(); hud(1); bots() }; $('#card').append(b) } }
function start() { S = R.newRun(place, Math.random, bag.now); S.ev.length = 0; $('#home').hidden = true; shut(); bits.length = pops.length = puff.length = fly.length = 0; fx.clear(); gone = []; spots = new Map; done = 0; hud(1); fit(); bots(); snd('win'); if (first) step1(1); else say(`${R.PLACE[place].n}, 첫째 날이에요`, 2000); if (S.gift) gift() }
function shop() {
  if (!S || S.ph !== 'shop') return; const n = R.NEWS[S.news[S.day]]; snd(S.hit ? 'grand' : 'win'); $('#bot').hidden = true; $('#say').hidden = true
  const draw = () => { const y = $('#card').scrollTop; card(`<h2>${S.day}일째 장사 끝</h2><p>오늘 ${won(S.today)}원${S.hit ? S.free ? '<br><span style="color:#3f7a45">목표를 채웠어요! 하나는 거저 골라요</span>' : '' : `<br>목표 ${won(R.goal(S))}원까지 ${won(R.goal(S) - S.today)}원 모자랐어요`}</p><div class="nws"><b>내일은 ${n[0]}</b>${n[1]}</div><p style="margin:0 0 4px">모은 돈 ${won(S.cash)}원</p>`); for (const k of S.offer) { const b = document.createElement('button'), U = R.UP[k], has = S.up[k]; b.className = 'it' + (S.free && !has ? ' free' : ''); b.dataset.k = k; b.disabled = !has && !R.canBuy(S, k); b.innerHTML = `<span class="ic">${img(A.GEAR[k], 3)}</span><div>${U[0]}<small>${U[1]}</small></div><span class="pr">${has ? '들였어요' : S.free ? '거저' : won(R.price(S, k))}</span>`; if (has) b.style.opacity = .55; b.onclick = () => { if (performance.now() - t0 < 450 || has) return; if (R.buy(S, k)) { snd('coin'); draw() } }; $('#card').append(b) } const g = document.createElement('button'); g.id = 'go2'; g.className = S.free ? '' : 'main'; g.textContent = S.free ? '거저 하나를 먼저 골라요' : `${S.day + 1}일째 열기`; g.disabled = !!S.free; g.onclick = () => { shut(); R.dawn(S); S.ev.length = 0; fit(); hud(1); bots(); snd('win'); say(`${S.day}일째, ${R.NEWS[R.nw(S)][0]}!`, 2600) }; $('#card').append(g); $('#card').scrollTop = y }; const t0 = performance.now(); draw()
}
function over() {
  if (!S || done) return; done = 1; const n = S.total, k = KEY[S.place], was = best(S.place), st = R.stars(S.place, n), to0 = openTo(), it = R.loot(S), a = M.save(k, n, it); if (n > was) M.best[k] = n; const opened = openTo() > to0, nx = R.PLACE[S.place].star.find(v => v > n); snd(n > was ? 'grand' : 'win'); $('#bot').hidden = true; $('#say').hidden = true
  card(`<h2>${n > was && was ? '새 기록이에요!' : '닷새 장사 끝'}</h2>${row3(st, 4)}<p class="big">${won(n)}원</p><p>붕어빵 ${S.sold}마리를 팔았어요${S.gold ? ` · 황금 붕어빵은 ${S.gold}마리 구웠어요` : ''}<br>${S.best > 1 ? `${S.best}명 연속 · ` : ''}${n > was ? was ? `지난 기록 ${won(was)}원` : '첫 기록이에요' : `최고 ${won(was)}원`}${nx ? `<br>${won(nx - n)}원 더 팔면 별 하나가 더 켜져요` : ''}</p>${Object.keys(S.up).length ? `<div class="own">${Object.keys(S.up).map(k => img(A.GEAR[k], 2)).join('')}</div>` : ''}${opened ? `<div class="nws"><b>「${R.PLACE[S.place + 1].n}」이 열렸어요</b>${R.PLACE[S.place + 1].d}</div>` : ''}<p>${a ? `도토리 ${a}개를 받았어요` : '오늘 받을 도토리는 다 받았어요'}</p>${bag.won(it)}`, [[opened ? '새 곳으로 가 보기' : '한 판 더', () => { if (opened) { place = S.place + 1; home() } else start() }, 1], ['그만하기', home]])
}
G.ask = () => { if (S?.gift) { halt = 0; home(); return true } if (!S || S.ph === 'end') { if (S || open()) { shut(); home(); return true } return false } halt = 1; card(`<h2>장사를 접을까요?</h2><p>${S.total ? `지금까지 판 ${won(S.total)}원은 기록에 남아요` : '아직 판 것이 없어요'}</p>`, [['이어서 하기', () => { halt = 0; if (S.ph === 'shop') shop(); else shut() }, 1], ['그만하기', () => { halt = 0; if (S.total) { S.ph = 'end'; over() } else home() }]]); $('#card').dataset.ask = 1; return true }
G.pause = () => { if (S?.ph === 'open' && !open()) { halt = 1; card('<h2>잠깐 쉬는 중</h2><p>누르면 이어서 해요</p>', [['이어서 하기', () => { halt = 0; shut() }, 1]]) } }
// ── 그리기
/** 산 것이 진열대에서 손님에게 날아간다. 받을 때마다 몸이 눌리고 부스러기가 튄다 */
function hand(j) {
  const c = S.line[j], had = S.tray.map((b, i) => [b.id, MINI[b.f][R.isCold(S, b) ? 3 : b.a], slot(i)]); if (!R.give(S, j)) return; const left = new Set(S.tray.map(b => b.id)), big = CY - top0() > 60, y = CY - (big ? 20 : 9); let n = 0
  for (const [id, i, [x, y0]] of had) if (!left.has(id)) { spots.delete(id); const w = n++ * .055; fx.toss(i, x + 7, y0 + 4, seat(j), y, { h: 14, T: .2, wait: w, done: () => { kick(of(c), 4.5); burst(seat(j), y, ['#F0B45A', '#C97F35', '#FFE9B8'], 4, 22) } }) }
}
const work = k => { act = { k, t: .26 }; kick(self, k === 'give' ? -5 : 5) }
const outTo = (c, j) => j < 1 ? -1 : j > 1 ? 1 : c.z < .5 ? -1 : 1
/** 길: 손님이 옆에서 종종걸음으로 와서, 다 받으면 물고 걸어 나간다 */
function street(dt, y0, big) {
  X.save(); X.beginPath(); X.rect(0, 0, W, CY + 1); X.clip(); const zs = c => c.k === 'team' ? big ? [-15, 15, 0] : [-14, 0, 14] : [0], legs = (I, f, n) => I[f + (n ? 'ab'[n - 1] : '') + big] ?? I['open' + big]
  if (S) S.line.forEach((c, j) => {
    if (!c) return; const I = who(c), m = of(c), k = c.bye ? 1 : Math.min(1, c.t / .5), d = -outTo(c, j), x0 = seat(j) - d * (seat(j) * (d > 0 ? 1 : -1) + (d > 0 ? 24 : W + 24)), i0 = I['open' + big]; c.shake = Math.max(0, (c.shake ?? 0) - dt); const q = settle(m, dt); if (!i0) return
    if (k >= 1 && !MO.has(c)) { MO.set(c, 1); kick(m, 4); fx.puff(seat(j) + d * 6, CY - 1, 3, '#E9DCC4', d) }
    if (c.bye && c.t > (c.bye === 1 ? .42 : .12)) { if (MO.get(c) !== 2) { MO.set(c, 2); gone.push({ c, I, x: seat(j), d: -d, run: 0, t: 0, sad: c.bye === 2, food: c.bye === 1 ? MINI[Object.keys(c.want)[0]]?.[1] : null }) } return }
    const x = k < 1 ? x0 + (seat(j) - x0) * k : seat(j), [n, b] = k < 1 ? gait(x - x0, big ? 11 : 7) : [0, 0], f = c.bye === 1 ? 'happy' : c.bye === 2 || c.p < .25 ? 'shut' : 'open', up = c.bye === 1 ? Math.sin(Math.min(1, c.t / .42) * Math.PI) * 7 : c.p < .3 && !c.bye ? Math.abs(Math.sin(T * 9)) * 1.6 : b
    for (const dx of zs(c)) { const i = legs(I, f, n && dx ? 3 - n : n); stand(X, i, x + dx + (c.shake > 0 ? Math.sin(c.shake * 60) * 2 : 0), y0 - up + (dx ? 2 : 0), q || (!c.bye && k >= 1 && !calm ? Math.sin(T * 2.6 + c.id) * .05 : 0), k < 1 ? d : 1) } if (c.bye === 1) put(A.HEART, seat(j) - 3, y0 - i0.height - 12 - c.t * 14)
  })
  for (const g of gone) { g.t += dt; const v = g.sad ? 46 : 62; g.x += g.d * v * dt; g.run += v * dt; const [n, b] = gait(g.run, big ? 11 : 7); for (const dx of zs(g.c)) { const i = legs(g.I, g.sad ? 'shut' : 'happy', dx ? 3 - n : n); if (i) stand(X, i, g.x + dx, y0 - (g.sad ? 0 : b) + (dx ? 2 : 0), 0, g.d) } const i = g.I['open' + big], h = i?.height ?? 20; if (g.food && g.t < 1.1) { put(g.food, g.x + g.d * (big ? 12 : 7) - 7, y0 - h * .46 - b); if (Math.random() < dt * 9) burst(g.x + g.d * 10, y0 - h * .4, ['#F0B45A', '#FFE9B8'], 1, 12) } if (!g.sad) put(A.HEART, g.x - 3, y0 - h - 8 - Math.round(Math.sin(g.t * 6) * 2)); }
  gone = gone.filter(g => g.x > -34 && g.x < W + 34)
  X.restore(); if (S) S.line.forEach((c, j) => { const i = c && who(c)['open' + big]; if (i && c.t > .5) bubble(c, j, y0 - i.height) })
}
/** 우리 펫: 반죽을 붓고 뒤집을 때마다 몸을 쓰고 집게를 놀린다 */
function mine(m, dt) {
  const q = settle(self, dt), x = TX >> 1, y = CY + CH - 4, a = act; if (a && (a.t -= dt) <= 0) act = null; const u = act ? 1 - act.t / .26 : 0, up = (act ? Math.sin(u * Math.PI) * (act.k === 'give' ? 8 : 4) : 0) + (joy > 0 ? Math.abs(Math.sin(joy * 12)) * 4 : 0); stand(X, m, x, y - up, q || (calm ? 0 : Math.sin(T * 2.2) * .05))
  if (act && act.k !== 'give') { const r = act.k === 'flip' ? Math.round(Math.sin(u * Math.PI) * 3) : 0, X1 = Math.round(x + 7), Y1 = Math.round(y - up - 8); for (let i = 0; i < 7; i++) { rect(A.K, X1 + i, Y1 - r + (i * r >> 2) - 1, 1, 4); rect(act.k === 'flip' ? '#C9CEDB' : '#E8D9B0', X1 + i, Y1 - r + (i * r >> 2), 1, 2) } }
}
const put = (i, x, y, s = 1) => { if (!i) return; if (s < 0) { X.save(); X.translate(Math.round(x), Math.round(y)); X.scale(-1, 1); X.drawImage(i, -i.width, 0); X.restore() } else X.drawImage(i, Math.round(x), Math.round(y)) }, rect = (q, x, y, w, h) => { X.fillStyle = q; X.fillRect(Math.round(x), Math.round(y), w, h) }
/** 주문 말풍선: 속마다 한 줄. 그림과 개수 */
function bubble(c, j, y) { const L = Object.keys(c.want).filter(f => c.want[f] > 0); if (!L.length || c.bye) return; const many = L.some(f => c.want[f] > 1), w = many ? 31 : 19, h = L.length * 11 + 7, x = Math.max(4, Math.min(W - w - 4, seat(j) - (w >> 1))), t = Math.max(top0() + 2, y - h - 3); rect(A.K, x + 1, t - 1, w - 2, h + 2); rect(A.K, x, t, w, h); rect(c.k === 'fine' ? '#FFF3B8' : '#FFF8E8', x + 1, t, w - 2, h); rect(A.K, seat(j) - 2, t + h, 5, 2); rect('#FFF8E8', seat(j) - 1, t + h - 1, 3, 2); L.forEach((f, i) => { put(MINI[f][c.k === 'fine' ? 2 : 0], x + 2, t + 1 + i * 11); if (many) { X.font = '11px Galmuri, sans-serif'; X.textAlign = 'center'; X.fillStyle = '#3a2230'; X.fillText(c.want[f], x + 23, t + 11 + i * 11) } }); const p = Math.max(0, c.p); rect('#d9c2a8', x + 3, t + h - 4, w - 6, 3); rect(p > .5 ? '#5FA05A' : p > .25 ? '#F2A33A' : '#E8604E', x + 3, t + h - 4, Math.round((w - 6) * p), 3) }
function draw(dt) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.imageSmoothingEnabled = false; const p = S ? S.place : place; if (back?.p !== p) { back = { p, c: A.street(p, W, CY) }; snow = p === 2 ? 46 : 0 } if (jolt > 0 && !calm) { jolt -= dt; X.translate(Math.random() * 3 - 1 | 0, 0) }
  put(back.c, 0, 0); const n = S && S.ph === 'open' ? R.nw(S) : '', fl = snow || (n === 'snow' ? 60 : 0); if (fl) { X.fillStyle = '#fff'; for (let i = 0; i < fl; i++) { const v = 9 + i % 5 * 3, y = (i * 37.7 + T * v) % CY, x = (i * 53.3 + Math.sin(T * .7 + i) * 5 + W) % W; X.fillRect(x | 0, y | 0, i % 4 ? 1 : 2, i % 4 ? 1 : 2) } }
  const y0 = CY + 3, big = CY - top0() > 60 ? 2 : ''; street(dt, y0, big)
  const tp = S || $('#home').hidden ? top0() - 6 : top0() - 6; put(roof, 0, tp); rect('#6b4026', 0, tp, 3, CY - tp); rect('#6b4026', W - 3, tp, 3, CY - tp); rect('#a5713f', 0, tp + 12, 1, CY - tp - 12); rect('#a5713f', W - 3, tp + 12, 1, CY - tp - 12); rect('#2b1a2b', 0, 0, W, tp); put(desk, 0, CY)
  // 진열대와 펫
  put(R2(S), TX, CY + 1); joy -= dt; const m = me[joy > 0 ? 'h' : 'n'] ?? me.n; if (m) { const w = m.width; X.fillStyle = '#0000003a'; X.fillRect((TX >> 1) - 8, CY + CH - 5, 16, 2); mine(m, dt) }
  if (S) S.tray.forEach((b, i) => { if (fly.some(f => f.id === b.id)) return; const [x1, y1] = slot(i), o = spots.get(b.id) ?? [x1, y1], x = o[0] += (x1 - o[0]) * Math.min(1, dt * 14), y = o[1] += (y1 - o[1]) * Math.min(1, dt * 14); spots.set(b.id, o); const cold = R.isCold(S, b); put(MINI[b.f][cold ? 3 : b.a], x, y); if (b.a && !cold && (T * 2 + b.id) % 3 < .3) rect('#fff', x + 9, y + 2, 2, 2) })
  if (S?.bird) { const b = S.bird, k = Math.min(1, b.t / .5), go = b.go ? (b.t - (b.end ?? b.t) + .8) * 90 : 0, x = TX + TW / 2 + (1 - k) * 60 + go, y = CY - 4 - (1 - k) * 40 - go * .7; put(A.BIRD[b.go || k < 1 ? T * 12 & 1 : 0], x, y + (b.go || k < 1 ? 0 : Math.abs(Math.sin(T * 8)))); if (b.go === 2 && b.f) put(MINI[b.f][0], x, y + 6) }
  // 틀
  rect(A.K, IX - 3, IY - 3, cell[0] * 3 + 6, cell[1] * 3 + 6); rect('#6f6478', IX - 2, IY - 2, cell[0] * 3 + 4, 1); rect('#3b3243', IX - 2, IY - 1, cell[0] * 3 + 4, cell[1] * 3 + 3); const N = S?.molds.length ?? 6
  for (let i = 0; i < 9; i++) {
    const [x, y] = mold(i); put(i < N ? plate : plate0, x, y); const q = S?.molds[i]; if (!q?.s) { if (hint === 1 && i === 0 && T % .8 < .5) frame(x, y, '#FFE27A'); continue } const k = R.look(S, q); q.shake = Math.max(0, (q.shake ?? 0) - dt); q.flip = Math.max(0, (q.flip ?? 0) - dt); const cook = q.q / R.RAW, bx = x + (cell[0] - FW - 2 >> 1) + (q.shake > 0 ? Math.round(Math.sin(q.shake * 60)) : 0); let by = y + (cell[1] - FH - 2 >> 1) - 1
    if (k === 'crisp' || k === 'gold') by -= T * 4 % 2 < 1 ? 1 : 0; if (q.flip > 0) by -= Math.round(Math.sin(q.flip / .22 * Math.PI) * 7)
    const I = k === 'burn' ? BREAD.burn : q.s === 1 ? BREAD[q.f] : k === 'raw' ? BREAD.gold : k === 'crisp' ? BREAD.crisp : BREAD.gold; X.save(); if (q.flip > .11) { X.translate(0, by + (FH >> 1)); X.scale(1, Math.max(.2, 1 - (q.flip - .11) * 7)); X.translate(0, -by - (FH >> 1)) } put(I, bx, by); X.restore()
    if (q.s === 1 && k !== 'burn' && cook > .55) { X.fillStyle = k === 'raw' ? '#c9823266' : '#c98232'; for (let a = 0; a < 5; a++) X.fillRect(bx + 6 + a * 4, by + FH - 1 - (a % 4 === 0 ? 1 : 0), 3, 1) }
    if (k === 'raw') { rect('#17121b', x + 5, y + cell[1] - 3, cell[0] - 10, 2); rect('#d98524', x + 5, y + cell[1] - 3, Math.round((cell[0] - 10) * Math.min(1, cook)), 2) }
    if (k === 'crisp') { frame(x, y, T * 8 % 2 < 1 ? '#fff' : '#FFE27A'); for (const [a, b] of [[6, 4], [cell[0] - 9, 6], [cell[0] - 13, cell[1] - 7]]) if ((T * 7 + a) % 3 < 1.6) { rect('#fff', x + a, y + b - 1, 1, 3); rect('#fff', x + a - 1, y + b, 3, 1) } }
    if (k === 'gold') { const l = (q.q - R.RAW) / R.gold(S); if (l < .72 || T * 7 % 2 < 1) frame(x, y, l < .72 ? '#F2A33A' : '#E8604E'); if (l > .6 && Math.random() < dt * 8) puff.push({ x: x + cell[0] / 2 + Math.random() * 10 - 5, y: y + 4, t: .8, d: 0 }) }
    if (k !== 'burn' && Math.random() < dt * .8) puff.push({ x: x + cell[0] / 2 + Math.random() * 12 - 6, y: y + 5, t: .9, d: 0 })
  }
  for (const f of puff) { f.t -= dt; const y = f.y - (1 - f.t) * 16, r = f.t > .5 ? 2 : 3; X.globalAlpha = Math.max(0, Math.min(.5, f.t * .6)); rect(f.d ? '#2b2228' : '#fff', f.x + Math.sin(f.t * 7) * 2, y, r, r); X.globalAlpha = 1 } puff = puff.filter(f => f.t > 0)
  for (const f of fly) { f.t += dt * (f.coin ? 1.9 : 3.6); if (f.t < 0) continue; const k = Math.min(1, f.t), e = f.coin ? k * k : k; put(f.i, f.x0 + (f.x1 - f.x0) * e, f.y0 + (f.y1 - f.y0) * e - Math.sin(k * Math.PI) * (f.coin ? 10 : 16)) } fly = fly.filter(f => f.t < 1)
  if (hint === 6 && S) { const j = S.line.findIndex(c => c && !c.bye); if (j >= 0 && T % .8 < .5) { rect('#FFE27A', seat(j) - 1, CY - 1, 3, 3); rect('#FFE27A', seat(j) - 3, CY - 2, 7, 2) } }
  fx.step(dt); fx.draw(X); dust(X, dt, W); if (S?.ph === 'open' && S.t > 0 && S.t < 5) word(X, String(Math.ceil(S.t)), W / 2, top0() + 24, '#FFB09A', 22); if (S?.ph === 'open' && S.t <= 0) word(X, '마지막 손님', W / 2, top0() + 20, '#FFE27A', 11)
}
const frame = (x, y, q) => { X.fillStyle = q; X.fillRect(x + 1, y, cell[0] - 2, 1); X.fillRect(x + 1, y + cell[1] - 1, cell[0] - 2, 1); X.fillRect(x, y + 1, 1, cell[1] - 2); X.fillRect(x + cell[0] - 1, y + 1, 1, cell[1] - 2) }
let TR = null; const R2 = () => TR?.w === TW ? TR.c : (TR = { w: TW, c: A.tray(TW, CH - 3) }).c
// ── 누르기: 누르는 순간 받는다. 여러 손가락도 따로 받는다
cv.addEventListener('pointerdown', e => {
  if (!S || S.ph !== 'open' || halt || open()) return; e.preventDefault(); const x = e.clientX / D, y = e.clientY / D
  if (S.bird && !S.bird.go && y > CY - 20 && y < CY + 8 && Math.abs(x - TX - TW / 2 - 5) < 18) return void R.shoo(S)
  if (y >= IY - 3 && y < IY + cell[1] * 3 + 4) { const c = Math.max(0, Math.min(2, Math.floor((x - IX) / cell[0]))), r = Math.max(0, Math.min(2, Math.floor((y - IY) / cell[1]))); return void R.tap(S, r * 3 + c) }
  if (y < CY + 3 && y > top0() - 6) { const j = Math.max(0, Math.min(R.SEATS - 1, x / W * R.SEATS | 0)); if (S.line[j]) hand(j) }
})
addEventListener('keydown', e => { if (!S || S.ph !== 'open' || halt) return; const f = R.fills(S)[+e.key - 1]; if (f) { S.fill = f; bots() } })
function loop(t) { const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; T += dt; hush(t); if (S && !halt) { if (!(hint && hint < 7 && S.day === 1)) R.step(S, dt); else { const q = S.t; R.step(S, dt); S.t = q; for (const c of S.line) if (c) c.p = 1 } hud() } if (S) for (const e of S.ev.splice(0)) on(e); draw(dt); requestAnimationFrame(loop) }
addEventListener('resize', () => { fit(); hud(1) }); [me.n, me.h] = await Promise.all([load(M.img.n), load(M.img.h)]); fit(); home(); requestAnimationFrame(t => { fit(); loop(t) }); window.ST = { get S() { return S }, set S(v) { S = v }, R, mold: i => { const [x, y] = mold(i); return [(x + cell[0] / 2) * D, (y + cell[1] / 2) * D, cell[0] * D, cell[1] * D] }, seat: j => [seat(j) * D, (CY - 12) * D], start, get at() { return { D, W, H, CY, IY, TX, TW } }, seen, get hint() { return hint }, set hint(v) { hint = v } }
