// 마음씨 이야기에 나오는 작은 동물과 물건. 펫과 같은 색(P), 같은 테두리로 그린다. 모두 오른쪽을 본다
const A = {
  snail: ['.........o.o', '.........o.o', '...oooo..o.o', '..otTTto.oNo', '.otTttTtoNNo', '.otTtTtToNNo', '.ootTTtoNNo.', 'oNNNNNNNNNo.', '.ooooooooo..'],
  sparrow: ['...oooo...', '..otTTto..', '.otttotto.', 'otTttttnno', 'oTTtwwwo..', 'oTTtwwwo..', '.oTtwwo...', '..oooo....', '...o.o....'],
  sparrow1: ['...oooo...', '..otTTto..', '.otttotto.', 'otTttttnno', 'oTttwwwo..', '.oTtwwwo..', '.ootwwo...', '..oooo....', '..o...o...'],
  bear: ['.oo.....oo.', 'otlo...olto', 'otttooottto', '.ottttttto.', '.otottttto.', '.ottlollto.', '.ottllltto.', '..ooooooo..', 'ottttttttto', 'ottllllltto', 'ooltttttloo', 'ooooooooooo'],
  box: ['..o........o..', '.oloooooooolo.', 'ollltttttttllo', 'oooooooooooooo', 'otttttttttttto', 'otttwwwwwwttto', 'otttwTwTwwttto', 'otttttttttttto', 'oTTTTTTTTTTTTo', '.oooooooooooo.'],
  cup: ['.oooooo..', 'owwwwwwoo', 'owBwwwwo.o', 'owwowwwo.o'.slice(0, 9) + 'o', 'owwwowwoo', 'owwwwwwo.', '.oSSSSo..', '..oooo...'].map(r => r.slice(0, 9).padEnd(9, '.')),
  bowl: ['oooooooooo', 'oBBBBBBBBo', 'obBwBBBBbo', '.obbbbbbo.', '..oooooo..'],
  bowl0: ['..........', '..oooooo..', '.obbbbbbo.', 'obbbbbbbbo', 'oooooooooo'],
  sprout: ['.oo...oo.', 'oggo.oggo', 'ogGgogGgo', '.oggGggo.', '..ooGoo..', '...oGo...', '..oTTTo..', '.oTTTTTo.'],
  bread: ['..oooo..', '.oNNNNo.', 'oNlNNlNo', 'oNNNNNNo', 'otNNNNto', '.oooooo.'],
  pouch: ['...ooo...', '..otTto..', '...oyo...', '..otTto..', '.otttTto.', 'otttttTto', 'otttttTTo', 'ottttTTTo', '.ooooooo.'],
}
for (const k in A) { const w = Math.max(...A[k].map(r => r.length)); A[k] = A[k].map(r => r.padEnd(w, '.')) }
export const DEEDART = A
export const deedArt = (bake, P) => { const m = {}; return k => m[k] ??= bake(A[k], P) }
