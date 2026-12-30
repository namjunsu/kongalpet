// 작은 게임 소리. 파일 없이 그 자리에서 만든다. 설정에서 켠 사람에게만 난다
let C = null
const VOICE = { chick: 1.5, hamster: 1.35, rabbit: 1.2, cat: 1.1, fox: 1, maltese: 1.05, dog: .85, retriever: .75, husky: .75, jindo: .8, shiba: .9, corgi: .95, beagle: .85, poodle: 1, bichon: 1.05, pome: 1.15, cheese: 1.05, tabby: 1.1, tuxedo: 1.1, calico: 1.15, siamese: 1.2, russian: 1.15, blackcat: 1, capybara: .7, hedgehog: 1.3, penguin: 1.1 }
// [시작(초), 길이, 처음 높이, 끝 높이, 크기, 모양]
export const SOUND = {
  pet: [[0, .07, 620, 760, .5], [.08, .1, 820, 980, .5]], purr: [[0, .09, 150, 175, .8, 'triangle'], [.1, .09, 175, 150, .8, 'triangle'], [.2, .09, 150, 175, .8, 'triangle'], [.3, .09, 175, 150, .8, 'triangle']],
  grow: [[0, .3, 300, 420, .3, 'triangle'], [.35, .3, 380, 560, .35, 'triangle'], [.7, .3, 480, 740, .4, 'triangle'], [1.05, .22, 620, 900, .4], [1.3, .2, 760, 1100, .4], [1.55, .18, 900, 1300, .4], [1.75, .3, 1000, 1700, .4]],
  tickle: [[0, .05, 900, 1100, .45], [.07, .05, 1050, 900, .45], [.14, .05, 950, 1200, .45], [.21, .07, 1150, 1000, .45]], eat: [[0, .06, 260, 140, .6], [.35, .06, 280, 150, .6], [.7, .06, 260, 140, .6], [1.1, .12, 520, 780, .4]],
  pok: [[0, .025, 520, 180, .6, 'triangle'], [.025, .03, 900, 500, .25]], bonk: [[0, .06, 240, 110, .8, 'triangle'], [.05, .05, 520, 300, .3]], pop: [[0, .05, 900, 200, .6], [.06, .1, 400, 1200, .4], [.18, .16, 800, 1600, .35]],
  tok: [[0, .04, 340, 190, .7, 'triangle'], [.09, .04, 380, 210, .6, 'triangle'], [.18, .04, 340, 190, .5, 'triangle']], coin: [[0, .05, 988, 988, .35], [.08, .05, 1175, 1175, .35], [.16, .05, 1319, 1319, .35], [.24, .12, 1568, 1568, .35]],
  grand: [[0, .1, 523, 523, .45], [.1, .1, 659, 659, .45], [.2, .1, 784, 784, .45], [.3, .1, 1047, 1047, .45], [.42, .1, 880, 880, .4], [.52, .1, 1047, 1047, .45], [.62, .36, 1319, 1319, .45]],
  do: [[0, .2, 523, 523, .5, 'triangle'], [0, .1, 1046, 1046, .14]], re: [[0, .2, 587, 587, .5, 'triangle'], [0, .1, 1174, 1174, .14]], mi: [[0, .2, 659, 659, .5, 'triangle'], [0, .1, 1318, 1318, .14]], sol: [[0, .2, 784, 784, .5, 'triangle'], [0, .1, 1568, 1568, .14]], la: [[0, .2, 880, 880, .5, 'triangle'], [0, .1, 1760, 1760, .14]], high: [[0, .24, 1047, 1047, .5, 'triangle'], [0, .12, 2093, 2093, .14]],
  plop: [[0, .05, 760, 300, .5, 'sine'], [.06, .1, 380, 920, .32, 'sine']], knock: [[0, .03, 230, 140, .8, 'triangle'], [.1, .03, 270, 160, .7, 'triangle']], rustle: [[0, .03, 1800, 1200, .14], [.05, .03, 2200, 1400, .12], [.1, .04, 1600, 1000, .1]], dig: [[0, .05, 190, 90, .7, 'triangle'], [.11, .05, 210, 100, .6, 'triangle']],
  bell: [[0, .55, 1319, 1319, .34, 'sine'], [0, .3, 2637, 2637, .1, 'sine'], [.02, .5, 1976, 1976, .07, 'sine']], horn: [[0, .34, 196, 196, .5, 'triangle'], [.02, .3, 294, 294, .16, 'triangle']], tink: [[0, .09, 1568, 1568, .22, 'sine'], [0, .05, 3136, 3136, .06, 'sine']], chip: [[0, .02, 1400, 700, .4], [.08, .02, 1600, 800, .35]],
  lift: [[0, .16, 420, 880, .45]], land: [[0, .1, 300, 120, .7, 'triangle']], win: [[0, .08, 523, 523, .45], [.08, .08, 659, 659, .45], [.16, .08, 784, 784, .45], [.24, .18, 1047, 1047, .45]],
}
export function blip(name, pet) {
  const A = globalThis.AudioContext ?? globalThis.webkitAudioContext; if (!A || !SOUND[name]) return 0
  try { C ??= new A(); if (C.state !== 'running') C.resume?.()?.catch?.(() => {}); const t = C.currentTime + .01, k = ['win', 'land', 'tok', 'coin', 'grand', 'do', 're', 'mi', 'sol', 'la', 'high', 'plop', 'knock', 'rustle', 'dig', 'bell', 'horn', 'tink', 'chip'].includes(name) ? 1 : VOICE[pet] ?? 1
    for (const [s, d, a, b, v, w] of SOUND[name]) { const o = C.createOscillator(), g = C.createGain(); o.type = w ?? 'square'; o.frequency.setValueAtTime(a * k, t + s); o.frequency.linearRampToValueAtTime(b * k, t + s + d); g.gain.setValueAtTime(0, t + s); g.gain.linearRampToValueAtTime(v * .09, t + s + .008); g.gain.linearRampToValueAtTime(0, t + s + d); o.connect(g).connect(C.destination); o.start(t + s); o.stop(t + s + d + .02) } return SOUND[name].length
  } catch { return 0 }
}
