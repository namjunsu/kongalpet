// 첫 일주일 이야기의 그림: 상자, 열린 상자, 구멍, 팻말, 종이. 색은 art.js의 P
export const FPART = {
  box: ['..oooooooooooooo..', '.ollllllYYllllllo.', '.ollllllYYllllllo.', 'oooooooooooooooooo', 'ottttttooootttttto', 'ottttttoyyotttttto', 'ottttttoooottttTTo', 'ottttttyooytttTTTo', 'otttttttyytttttTTo', 'otttttttttttttTTTo', 'oTTTTTTTTTTTTTTTTo', 'oooooooooooooooooo'],
  open: ['.....oooooooooooo.', '....ollllllYYlllo.', '...ollllllYYlllo..', '..oooooooooooooo..', '..oYYYYYYYYYYYYo..', 'oooooooooooooooooo', 'ottttttooootttttto', 'ottttttoyyotttttto', 'ottttttoooottttTTo', 'ottttttyooytttTTTo', 'otttttttttttttTTTo', 'oTTTTTTTTTTTTTTTTo', 'oooooooooooooooooo'],
  hole: ['...oooooo...', '.ooTTTTTToo.', 'oTooooooooTo', '.oooooooooo.'],
  sign: ['oooooooooooo', 'owwwwwwwwwwo', 'owoowowoowwo', 'owwwwwwwwwwo', 'owooowoowwwo', 'owwwwwwwwwwo', 'oooooooooooo', '.....tt.....', '.....tt.....', '.....tt.....'],
  page: ['ooooooooo..', 'owwwwwwoo..', 'owwwwwwowo.', 'owooowwoooo', 'owwwwwwwwwo', 'owoooooowwo', 'owwwwwwwwwo', 'owoooowwrwo', 'owwwwwwrrwo', 'ooooooooooo'],
}
export const firstArt = (bake, pal) => { const memo = {}; return k => FPART[k] ? memo[k] ??= bake(FPART[k], pal) : '' }
