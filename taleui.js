// 폰을 다시 열었을 때: 닫아 둔 동안 펫이 겪고 온 일 하나를 그림 한 장으로 들려준다. 하나 고르고, 쓰다듬고, 닫으면 끝난다
import * as E from './engine.js'; import { bake, finds, P as ART } from './art.js'; import { placeArt } from './placeart.js'; import { shoreArt } from './shoreart.js'; import { hourKind, sky } from './sky.js'; import { looks } from './look.js'; import { skip } from './skipui.js'
const Z = 4, PA = placeArt(bake, ART), SA = shoreArt(bake, ART), calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const el = (t, c = '', x = '') => { const e = document.createElement(t); e.className = c; e.textContent = x; return e }
const img = (u, z = Z) => { const i = new Image(); i.alt = ''; i.onload = () => { i.style.width = i.naturalWidth * z + 'px' }; i.src = u; return i }
/** 지금 기다리는 일의 제목과 그림. 첫 화면의 가운데 단추가 쓴다 */
export function waiting(S) { const k = E.waits(S); if (k === 'sho') { const c = E.shoCard(S); return c && { k, t: c.hi, pic: SA(c.p || 'spray') } } return k ? { k, t: '할 말이 있대요', pic: looks({ ...S, combo: E.combo(S) }, 'happy') } : null }
/** o: { S, act(이름, …) → 생긴 일, bag 오는 길에 주운 것, end(보여 줄 일) } → 창에 넣을 것. 들려줄 일이 없으면 null */
export function tale(o) {
  const { S } = o, k = E.waits(S), c = k === 'sho' ? E.shoCard(S) : null, d = k === 'deed' ? E.DEEDS[S.deed.id] : null; if (!c && !d) return null
  const me = { ...S, combo: E.combo(S) }, now = new Date(), kind = hourKind(now.getHours()), w = el('div', 'win tale'), st = el('div', 'tst'), h = el('h2', '', c ? c.n : '집에서 있었던 일'), sub = el('small', '', c ? '바닷가에 다녀왔어요' : '닫아 둔 동안'), p = el('p', '', c ? c.t || c.hi : E.words(d.t, S.deed.f, E.josa)), g = el('div', 'tans'), rest = []
  st.style.backgroundImage = `url(${c ? PA.back('beach', kind) : sky(kind, E.seasonOf(+now), 160, 90, .2)})`; w.append(st, sub, h, p, g)
  const pet = el('button', 'tpet'), pi = img(looks(me, 'happy')); pet.type = 'button'; pet.ariaLabel = `${S.name} 쓰다듬기`; pet.append(pi); st.append(pet); let f = 0, over = 0, game = null
  const thing = c && el('div', 'tthing' + (c.rare ? ' far' : '')); if (thing) { if (c.rare) thing.append(img(SA('spray'), 3), img(SA('hull'), 3)); else thing.append(img(SA(c.p))); st.append(thing) }
  const beat = calm() ? 0 : setInterval(() => { if (!w.isConnected) return clearInterval(beat); f++; if (c && !c.rare && thing.firstChild) { const u = SA(c.p, f); if (thing.firstChild.getAttribute('src') !== u) thing.firstChild.src = u } }, 520)
  const love = () => { const b = el('i', 'tlove', '♥'); b.style.left = 24 + Math.random() * 44 + 'px'; pet.append(b); setTimeout(() => b.remove(), 900) }
  pet.onclick = () => { if (!game) { love(); rest.push(...o.act('stroke')) } }
  const btn = (t, f, m) => { const b = el('button', m ? 'main' : '', t); b.type = 'button'; b.onclick = f; g.append(b) }
  const show = e => { if (over) return; over = 1; const r = e.find(x => x.k === 'shoend' || x.k === 'deed'); rest.push(...e.filter(x => x !== r)); p.textContent = r?.t ?? '이야기가 끝났어요'; g.replaceChildren()
    const got = el('div', 'tgot'); if (r?.keep) { const i = el('div', 'new'); i.append(img(finds[r.keep], 3), `${E.FINDS[r.keep][0]}${r.fresh ? ' · 처음 찾음' : ''}`); got.append(i) } if (r?.a) got.append(el('div', '', `도토리 +${r.a}`))
    if (o.bag?.length) { const b = el('div', 'tbag', '오는 길에 '), ids = [...new Set(o.bag.map(x => x.id))]; for (const id of ids.slice(0, 5)) b.append(img(finds[id], 2)); b.append(` ${o.bag.length}개`); got.append(b) } if (got.children.length) g.before(got)
    if (r?.up) p.textContent += ` ${E.josa(S.name, '은', '는')} ${E.HEART[r.up].name}로 자라고 있어요`; if (!calm()) { pet.classList.add('hop'); setTimeout(() => pet.classList.remove('hop'), 700) } love(); btn('잘했어', () => { clearInterval(beat); o.end(rest) }, 1) }
  if (d) d.c.forEach((q, i) => btn(q[0], () => show(o.act('deed', S.deed.id, i))))
  else if (c.rare) btn('우와!', () => show(o.act('shore', 0, 0)), 1)
  else if (c.game) { btn(c.a[0], () => { g.replaceChildren(); p.textContent = '돌이 물에 닿을 때 「통!」을 눌러 주세요'; thing.remove(); const at = (e, x, y) => { e.style.left = Math.round(x) + 'px'; e.style.bottom = Math.round(y) + 'px' }; game = skip({ el: (t, c) => { const e = el(t, 'tk ' + c); st.append(e); return e }, at, art: SA, z: 3, x: 46, dir: 1, W: st.clientWidth, sfx: () => {}, splash: () => {}, done: n => { game = null; show(o.act('shore', 0, n)) } }) }, 1); btn('네가 해 봐', () => show(o.act('shore', 'you', 0))) }
  else { c.a.forEach((t, i) => btn(t, () => show(o.act('shore', i, 0)))); btn('네가 골라', () => show(o.act('shore', 'you', 0))) }
  return w
}
