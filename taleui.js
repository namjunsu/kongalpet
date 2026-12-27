// 폰을 다시 열었을 때: 닫아 둔 동안 펫이 겪고 온 일 하나를 그림 한 장으로 들려준다. 하나 고르고, 쓰다듬고, 닫으면 끝난다
import * as E from './engine.js'; import { bake, finds, P as ART } from './art.js'; import { placeArt } from './placeart.js'; import { shoreArt } from './shoreart.js'; import { hourKind, sky } from './sky.js'; import { looks } from './look.js'; import { skip } from './skipui.js'; import { packArt } from './packart.js'; import { pcView } from './pcardart.js'; import { fallTile } from './whenart.js'; import { CITY } from './weather.js'
const Z = 4, PA = placeArt(bake, ART), SA = shoreArt(bake, ART), KA = packArt(bake, ART), calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const el = (t, c = '', x = '') => { const e = document.createElement(t); e.className = c; e.textContent = x; return e }
const img = (u, z = Z) => { const i = new Image(); i.alt = ''; i.onload = () => { i.style.width = i.naturalWidth * z + 'px' }; i.src = u; return i }
/** 지금 기다리는 일의 제목과 그림. 첫 화면의 가운데 단추가 쓴다 */
export function waiting(S) { const k = E.waits(S); if (k === 'pack') { const c = E.packCard(S); return c && { k, t: c.hi, pic: KA(c.p) } } if (k === 'sho') { const c = E.shoCard(S); return c && { k, t: c.hi, pic: SA(c.p || 'spray') } } return k ? { k, t: '할 말이 있대요', pic: looks({ ...S, combo: E.combo(S) }, 'happy') } : null }
const packPic = (k, f) => f ? finds[f] : KA(k + 'Icon'), go = (w, t, f, m) => { const b = el('button', m ? 'main' : '', t); b.type = 'button'; b.onclick = f; w.append(b); return b }
/** 챙겨 보내기가 첫 화면의 가운데 단추에 보일 모습. 고를 것이 있거나 이미 챙겼을 때만 */
export function packed(S) { const q = S.pack; if (q?.k) return { on: 1, t: `${q.f ? E.FINDS[q.f][0] : E.KINDS[q.k].n} 챙김`, d: '닫아 두면 다녀와요', pic: packPic(q.k, q.f) }; const L = E.packs(S, Date.now()), K = L.find(x => x.ask), R = L.find(x => x.w && x.w !== 'night'), W = R ?? K ?? L.find(x => x.w); return L.length ? { t: '뭘 챙겨 줄까요?', d: W?.ask ? '부탁이 있대요' : W ? E.WHEN[W.w].hint : '나갈 준비 됐어요', pic: packPic(...(x => [x.k, x.f])(W ?? L.find(x => x.k === 'umb') ?? L[0])) } : null }
/** 비와 눈이 내리는 막 */
let tiles = {}; const falls = wx => { const e = el('div', 'tfall ' + wx); e.style.backgroundImage = `url(${tiles[wx] ??= bake(fallTile(wx), ART)})`; return e }
/** 큰 그림 뒤에는 아무것도 두지 않는다 */
const WIDE = ['frogs', 'pond', 'canal', 'seal3', 'window2', 'hog3', 'birds', 'birds2', 'garden', 'mound', 'boat', 'boat2']
/** 우리 바닷가, 우리 숲: 고른 것들이 하나씩 모인 그림. 가장 나중에 다녀온 곳을 보여 주고, 누르면 다른 곳으로 바뀐다 */
function land(S) {
  const T = Object.entries(S.pack?.seen ?? {}).sort((a, b) => (b[1].at - (b[1].st === 1 ? 44 * 36e5 : 0)) - (a[1].at - (a[1].st === 1 ? 44 * 36e5 : 0))), P = [...new Set(T.map(([k]) => k.split('.')[0]))]; if (!P.length) return null; const e = el('button', 'tland'); e.type = 'button'; let i = 0
  const draw = () => { const p = P[i % P.length], M = E.packMarks(S, p), m = el('div', 'tmarks all ' + p); e.style.backgroundImage = `url(${PA.back(p, hourKind(new Date().getHours()))})`; for (const x of M) m.append(img(KA(x.pic), 2)); e.replaceChildren(m, el('span', '', `우리 ${E.TRIPS[p].n} ${M.length} / 6${P.length > 1 ? ' ›' : ''}`)) }
  e.onclick = () => { i++; draw() }; draw(); return e
}
/** 짐 고르는 창. o: { S, act, end }. 지금 챙겨 줄 것이 없으면 null */
export function packing(o) {
  const { S } = o, wx = o.wx?.() ?? '', L = E.packs(S, Date.now(), wx), W = L.find(x => x.w)?.w; if (!L.length && !o.look) return null; const w = el('div', 'win tale pick'), g = el('div', 'tpk'), q = S.pack, h = el('h2', '', L.length ? '뭘 챙겨 줄까요?' : q?.k ? `${q.f ? E.FINDS[q.f][0] : E.KINDS[q.k].n} 챙김` : '오늘은 푹 쉬어요'), K = L.find(x => x.ask), sub = el('small', K ? 'task' : '', K ? E.wishText(K.ask) : W ? `${E.WHEN[W].n}이에요. 표시된 짐을 챙겨 보세요` : L.length ? '어디로 갈지는 펫 마음이에요' : q?.k ? '앱을 40분 넘게 닫아 두면 다녀와요' : '또 나갈 때 챙겨 주세요'), a = el('div', 'tans')
  for (const x of L) { const b = go(g, '', () => { if (!o.act('packset', x.k, wx).some(e => e.k === 'packset')) return o.end([]); const pet = el('div', 'tgo'), box = el('div'); pet.append(img(looks({ ...S, combo: E.combo(S) }, 'happy')), box); box.append(img(packPic(x.k, x.f), 3)); sub.remove(); city?.remove(); w.querySelector('.tland')?.remove(); w.classList.remove('has'); h.textContent = '다녀올게요!'; g.replaceWith(pet); const p = el('p', '', E.packGone(o.S)); a.before(p); a.replaceChildren(); go(a, '잘 다녀와', () => o.end([]), 1); a.append(el('span', 'tnote', '앱을 40분 넘게 닫아 두면 돌아와서 이야기해 줘요')) }); b.append(img(packPic(x.k, x.f), 3), el('b', '', x.f ? E.FINDS[x.f][0] : E.KINDS[x.k].n), el('i', x.ask ? 'tw ask' : x.w ? 'tw' : '', x.ask ? '부탁했어요' : x.w ? E.WHEN[x.w].tag : x.f ? `${S.finds[x.f]}개 있음` : x.been.length ? '한 곳 더 남음' : '처음이에요')) }
  /* 날씨를 아직 안 켰으면 여기서 바로 도시를 고른다. 「안 보기」를 고른 사람에게는 다시 권하지 않는다 */
  let city = null; if (L.length && !S.opt.city && (S.pack ? Object.keys(S.pack.seen).length : 0)) { city = el('label', 'tcity', '비나 눈 오는 날의 이야기도 있어요 '); const c = el('select'); c.ariaLabel = '우리 동네 고르기'; c.append(new Option('우리 동네 고르기', '')); CITY.forEach((q, i) => { if (q) c.append(new Option(q[0], i)) }); c.onchange = () => { if (!c.value) return; o.act('opt', 'city', +c.value); city.textContent = `${CITY[+c.value][0]} 날씨를 볼게요. 비나 눈이 오면 알려 줄게요` }; city.append(c) }
  go(a, L.length ? '다음에' : '알겠어', () => o.end([])); const ld = land(S); if (ld) { w.classList.add('has'); w.append(ld) } w.append(sub, h, ...(L.length ? [g] : []), ...(city ? [city] : []), a); return w
}
/** o: { S, act(이름, …) → 생긴 일, bag 오는 길에 주운 것, end(보여 줄 일) } → 창에 넣을 것. 들려줄 일이 없으면 null */
export function tale(o) {
  const { S } = o, k = E.waits(S), v = k === 'pack' ? E.packCard(S) : null, c = v ?? (k === 'sho' ? E.shoCard(S) : null), at = v?.place ?? 'beach', pa = (n, f) => v ? KA(n) : SA(n, f), d = k === 'deed' ? E.DEEDS[S.deed.id] : null; if (!c && !d) return null
  const me = { ...S, combo: E.combo(S) }, now = new Date(), kind = v?.w === 'night' ? 'night' : hourKind(now.getHours()), wx = v?.w && v.w !== 'night' ? v.w : '', w = el('div', 'win tale'), st = el('div', 'tst'), h = el('h2', '', c ? c.n : '집에서 있었던 일'), sub = el('small', '', c ? `${E.TRIPS[at].n}에 다녀왔어요` : '닫아 둔 동안'), p = el('p', '', c ? c.t || c.hi : E.words(d.t, S.deed.f, E.josa)), g = el('div', 'tans'), rest = []
  st.style.backgroundImage = `url(${c ? PA.back(at, kind, wx) : sky(kind, E.seasonOf(+now), 160, 90, .2)})`; w.append(st, sub, h, p, g)
  if (c) { const M = el('div', 'tmarks ' + at); for (const x of E.packMarks(S, at, v?.k).slice(0, 2)) M.append(img(KA(x.pic), 2)); if (!v || !WIDE.includes(v.p) && (!v.w || v.k === 'umb')) st.append(M) } /* 전에 고른 것 둘쯤은 뒤에 보인다. 다 모인 모습은 짐 고르는 창 위에 있다 */
  const pet = el('button', 'tpet'), pi = img(looks(me, 'happy')); pet.type = 'button'; pet.ariaLabel = `${S.name} 쓰다듬기`; pet.append(pi); st.append(pet); let f = 0, over = 0, game = null
  const thing = c && el('div', 'tthing' + (c.rare ? ' far' : '')); if (thing) { if (c.rare) thing.append(img(SA('spray'), 3), img(SA('hull'), 3)); else thing.append(img(pa(c.p))); st.append(thing) }
  if (wx) st.append(falls(wx))
  const beat = calm() ? 0 : setInterval(() => { if (!w.isConnected) return clearInterval(beat); f++; if (c && !v && !c.rare && thing.firstChild) { const u = SA(c.p, f); if (thing.firstChild.getAttribute('src') !== u) thing.firstChild.src = u } }, 520)
  const love = () => { const b = el('i', 'tlove', '♥'); b.style.left = 24 + Math.random() * 44 + 'px'; pet.append(b); setTimeout(() => b.remove(), 900) }
  pet.onclick = () => { if (!game) { love(); rest.push(...o.act('stroke')) } }
  const btn = (t, f, m) => { const b = el('button', m ? 'main' : '', t); b.type = 'button'; b.onclick = f; g.append(b); return b }
  /* 겪은 일이 엽서가 된다: 장면 자리에 뒷면부터 보이고, 누르면 앞면 */
  const post = id => { const c = (S.pcs ?? []).find(c => c.id === id); if (!c) return false; clearInterval(beat); const v = pcView(c, 3, 1); v.classList.add('tpc'); st.replaceWith(v); return true }
  const show = e => { if (over) return; over = 1; const r = e.find(x => x.k === 'shoend' || x.k === 'packend' || x.k === 'deed'); rest.push(...e.filter(x => x !== r)); p.textContent = r?.t ?? '이야기가 끝났어요'; g.replaceChildren()
    const got = el('div', 'tgot'); if (r?.keep) { const i = el('div', 'new'); i.append(img(finds[r.keep], 3), `${E.FINDS[r.keep][0]}${r.fresh ? ' · 처음 찾음' : ''}`); got.append(i) } if (r?.a) got.append(el('div', '', `도토리 +${r.a}`))
    if (r?.wish) got.append(el('div', '', `숨은 이야기 ${r.wish} / ${E.WISH.length}`)); if ((r?.only || r?.wish) && E.willCall(S, r.id)) got.append(el('div', '', '언젠가 놀러 온대요')); if (o.bag?.length) { const b = el('div', 'tbag', '오는 길에 '), ids = [...new Set(o.bag.map(x => x.id))]; for (const id of ids.slice(0, 5)) b.append(img(finds[id], 2)); b.append(` ${o.bag.length}개`); got.append(b) } if (got.children.length) g.before(got)
    if (r?.up) p.textContent += ` ${E.josa(S.name, '은', '는')} ${E.HEART[r.up].name}로 자라고 있어요`; if (!calm()) { pet.classList.add('hop'); setTimeout(() => pet.classList.remove('hop'), 700) } love(); if (r?.pc) { const q = btn('엽서 보기', () => { if (post(r.pc)) { q.remove(); g.classList.remove('duo2') } }); g.classList.add('duo2') } btn('잘했어', () => { clearInterval(beat); const nx = packing({ ...o, end: e => o.end([...rest, ...e]) }); nx ? w.replaceWith(nx) : o.end(rest) }, 1) }
  if (d) d.c.forEach((q, i) => btn(q[0], () => show(o.act('deed', S.deed.id, i))))
  else if (v) { c.a.forEach((t, i) => btn(t, () => { const e = o.act('packend', i); if (c.fu) { rest.push(...e); clearInterval(beat); love(); const nx = () => { const n = packing({ ...o, end: x => o.end([...rest, ...x]) }); n ? w.replaceWith(n) : o.end(rest) }, got = e.find(x => x.pc); if (!got || !post(got.pc)) return nx(); const pk = e.find(x => x.k === 'packend'); sub.textContent = '엽서가 왔어요'; p.textContent = pk && E.willCall(S, pk.id) ? '언젠가 놀러 온대요! 엽서를 누르면 앞면이 보여요' : '누르면 앞면을 볼 수 있어요'; g.replaceChildren(); return void btn('앨범에 넣기', nx, 1) } const m = e.find(x => x.k === 'packend')?.pic; if (m) thing.replaceChildren(img(KA(m))); show(e) }, c.fu)) }
  else if (c.rare) btn('우와!', () => show(o.act('shore', 0, 0)), 1)
  else if (c.game) { btn(c.a[0], () => { g.replaceChildren(); p.textContent = '돌이 물에 닿을 때 「통!」을 눌러 주세요'; thing.remove(); const at = (e, x, y) => { e.style.left = Math.round(x) + 'px'; e.style.bottom = Math.round(y) + 'px' }; game = skip({ el: (t, c) => { const e = el(t, 'tk ' + c); st.append(e); return e }, at, art: SA, z: 3, x: 46, dir: 1, W: st.clientWidth, sfx: () => {}, splash: () => {}, done: n => { game = null; show(o.act('shore', 0, n)) } }) }, 1); btn('네가 해 봐', () => show(o.act('shore', 'you', 0))) }
  else { c.a.forEach((t, i) => btn(t, () => show(o.act('shore', i, 0)))); btn('네가 골라', () => show(o.act('shore', 'you', 0))) }
  return w
}
