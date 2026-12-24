// 시작 화면: 콩알이 통통 튀다가 펫이 톡 나온다. 1초 반 남짓이고, 누르면 바로 넘어간다
import { pet } from './art.js'; import { looks } from './look.js'; import * as E from './engine.js'
const wait = ms => new Promise(r => setTimeout(r, ms)), el = (t, c, x = '') => { const e = document.createElement(t); e.className = c; e.textContent = x; return e }
export const HI = h => h < 5 ? '아직 안 잤어요?' : h < 11 ? '좋은 아침이에요!' : h < 17 ? '왔어요?' : h < 22 ? '오늘도 고생했어요!' : '늦었네요. 어서 와요'
export async function splash(box, S) {
  let skip = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0; const nap = async ms => { for (let t = 0; t < ms && !skip; t += 30) await wait(30) }, on = S && !S.egg, bean = new Image(), ground = el('i', 'sh'), t = el('b', 'logo', '콩알펫'), say = el('small', 'hi'); bean.className = 'bn'; bean.alt = ''; bean.src = pet(S?.pet ?? 'cat', { stage: 0 }); box.append(ground, bean, t, say); box.onclick = () => { skip = 1 }
  const mv = (k, d) => skip ? null : bean.animate(k, { duration: d, easing: 'steps(12)' }), Y = v => ({ transform: `translateY(${v}px)` }), sq = { transform: 'scale(1.18,.8)' }
  mv([Y(-170), { ...Y(0), offset: .42 }, { ...sq, offset: .5 }, { ...Y(-60), offset: .7 }, { ...Y(0), offset: .92 }, sq], 720); await nap(720)
  if (on) { bean.src = looks({ ...S, combo: E.combo(S) }, 'happy'); bean.className = 'bn pt'; mv([{ transform: 'scale(.3)' }, { transform: 'translateY(-30px) scale(1.15)', offset: .55 }, { transform: 'none' }], 300) } say.textContent = on ? HI(new Date().getHours()) : '만나서 반가워요'; box.classList.add('on'); await nap(on ? 1000 : 700); if (skip) await wait(120)
  box.classList.add('off'); await wait(200)
}
