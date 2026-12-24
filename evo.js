// 다 자란 뒤의 뜻밖의 진화. 함께한 날이 차면 예고 없이 온다. 어떤 모습인지는 그동안 어떻게 지냈는지로 정해진다. 화면에는 방법을 적지 않는다
/** say: 진화하고 나서 하는 말, d: 도감에 남는 설명 */
export const EVO = {
  moon: { name: '달빛', d: '밤을 함께 보낸 시간이 털에 스몄어요', say: '밤마다 같이 있었더니... 저, 달빛이 나요!' },
  sun: { name: '햇살', d: '아침마다 나눈 인사가 따뜻하게 남았어요', say: '아침마다 인사해 줘서요. 저한테서 햇살 냄새 나죠?' },
  heart: { name: '하트', d: '쓰다듬어 준 자리마다 분홍빛이 돌아요', say: '쓰다듬어 준 게 여기 다 모였나 봐요!' },
  sage: { name: '박사', d: '곁에서 집중하는 걸 지켜보다 똑똑해졌어요', say: '옆에서 보고 배웠어요. 이제 저도 박사예요!' },
  honey: { name: '꿀단지', d: '맛있는 걸 나눠 먹은 날들이 달콤하게 익었어요', say: '맛있는 걸 너무 많이 먹었나 봐요. 저한테서 단내가 나요!' },
  star: { name: '은하수', d: '일 년을 꼬박 함께 걸은 아이에게만 와요', say: '일 년이에요. 우리가 같이 본 별이 다 여기 있어요' },
}
export const ITCH = ['요즘 몸이 간질간질해요. 왜 그럴까요?', '어젯밤에 이상한 꿈을 꿨어요. 제가 제가 아니었어요', '거울을 봤는데 눈이 반짝거렸어요. 잠깐이요', '왠지 곧 무슨 일이 생길 것 같아요']
const num = t => { let a = 2166136261; for (const c of t) a = Math.imul(a ^ c.charCodeAt(0), 16777619); a = Math.imul(a ^ a >>> 15, 2246822507); return ((a ^ a >>> 13) >>> 0) / 4294967296 }
/** n번째 진화가 오는 날. 펫마다 조금씩 다르다: 56~68, 94~110, 350~365. 앞의 진화와는 닷새 넘게 벌린다 */
export const evoDay = s => { const n = s.evo.length, r = num(s.pid + 'evo' + n), d = [[56, 13], [94, 17], [350, 16]][n]; return d ? Math.max(d[0] + Math.floor(r * d[1]), n ? s.evo[n - 1].d + 5 : 0) : Infinity }
const sum = (o, f = () => true) => Object.entries(o ?? {}).reduce((a, [h, v]) => a + (f(+h) ? v : 0), 0)
/** 버릇 기록에서 몫을 잰다. 흔한 일은 크게, 드문 일은 작게 나눈다 */
export function leaning(s) { const H = s.mind?.h ?? {}, all = Object.values(H).reduce((a, o) => a + sum(o), 0) || 1, by = f => Object.values(H).reduce((a, o) => a + sum(o, f), 0) / all; return { moon: by(h => h > 20 || h < 5) / .3, sun: by(h => h > 4 && h < 10) / .3, heart: sum(H.pet) / all / .45, sage: sum(H.foc) / all / .25, honey: sum(H.feed) / all / .4 } }
export const nextEvo = s => { if (s.evo.length === 2) return 'star'; const L = leaning(s), l = Object.keys(L).filter(k => !s.evo.some(e => e.k === k)); return l.sort((a, b) => L[b] - L[a] || (num(s.pid + a) - num(s.pid + b)))[0] }
export const cleanEvo = l => { const L = [], seen = new Set(); for (const e of Array.isArray(l) ? l.slice(0, 3) : []) if (e && Object.hasOwn(EVO, e.k) && !seen.has(e.k) && Number.isInteger(e.d) && e.d >= 0 && e.d < 1e4) { seen.add(e.k); L.push({ k: e.k, d: e.d }) } return L }
