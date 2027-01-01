// 어디서 지내는지에 따라 한 번에 맞추는 모드. 고른 뒤에도 하나씩 바꿀 수 있다. 여기 든 설정은 모두 PC마다 따로 기억한다(main.js의 LOCAL)
export const MODES = {
  home: { t: '집', d: '여기저기 돌아다니며 말도 걸어요', o: { low: 0, work: 0, size: 4, theme: 6 } },
  work: { t: '회사 · 직장인 모드', d: '작게 지내고, 평일 9~6시엔 조용히', o: { low: 0, work: 9, size: 3, theme: 6 } },
  low: { t: '회사인데 눈에 띄면 안 돼요', d: '아주 작고 흐리게, 펫 방은 표처럼 보여요', o: { low: 1, work: 9, size: 3, theme: 4 } }
}
const same = (i, v, o) => i === 'theme' ? (v >> 1 === 2) === ((o.theme ?? 0) >> 1 === 2) : (o[i] ?? 0) === v // 펫 방 색은 집에서 무엇이든 괜찮다
/** 지금 설정이 어느 모드와 같은가. 직접 바꿔 섞였으면 null */
export const modeOf = o => Object.keys(MODES).find(k => Object.entries(MODES[k].o).every(([i, v]) => same(i, v, o))) ?? null
/** 모드로 바꿀 때 실제로 보낼 것만. 이미 고른 펫 방 색은 지킨다 */
export const modeSet = (k, o = {}) => Object.entries(MODES[k].o).filter(([i, v]) => !same(i, v, o))
