// 둘이 가는 모험: 친구 펫과 함께 떠나는 이야기. 친구가 꺼져 있어도 갈 수 있고, 다녀오면 친구에게 쪽지가 간다. 하루에 한 번
// 장면은 quest.js와 같다. 동물 자리에 'pal'이라고 쓰면 친구 펫이 나온다. {p} {p이} {p을}은 친구 이름
export const DUETS = {
  camp: { name: '둘만의 캠프', d: '{p이} 텐트를 메고 왔어요', icon: 'firefly', ends: ['별자리 이름 짓기', '군고구마 반반'], S: [
    { bg: 'yard-dusk', who: [['pal', 66, 1]], me: 34, t: '{p이} 커다란 가방을 메고 서 있어요. “오늘은 밖에서 자요! {n}하고 꼭 가고 싶었어요”' },
    { bg: 'field-night', who: [['pal', 86, 1]], me: 12, t: '들판에 도착했는데 너무 깜깜해요. 불을 밝힐 만한 것을 찾아 주세요!', find: [['firefly', 50, 40, '깜빡이는 것', '반딧불이가 앞장섰어요! {p이} 박수를 쳐요'], ['persimmon', 30, 74, '감', '동그랗지만 불은 안 켜져요. {p이} 한 입 먹었어요'], ['sock', 70, 76, '양말', '{p}의 양말이래요. 한 짝은 집에 있대요']] },
    { bg: 'field-night', who: [['pal', 88, 1]], me: 12, t: '텐트를 칠 차례예요. {p이} 반짝이는 순서대로 묶으면 된대요!', seq: { on: [['button', 30, '단추'], ['ribbon', 50, '리본'], ['clip', 70, '클립']], n: 4, bye: '조금 삐뚤지만 텐트가 섰어요! 둘이 들어가니 딱 맞아요' } },
    { bg: 'field-night', who: [['pal', 60, 1]], me: 40, t: '나란히 누웠더니 별이 쏟아질 것 같아요. 잠들기 전에 뭘 할까요?', pick: [['별자리에 이름을 붙이자', '저건 {p}자리, 그 옆은 {n}자리! 자세히 보면 손을 잡고 있어요', 0], ['군고구마를 나눠 먹자', '반으로 갈랐는데 한쪽이 더 컸어요. 서로 큰 쪽을 먹으라고 하다가 다 식었어요', 1]] }] },
  map: { name: '반쪽짜리 보물 지도', d: '{p}도 똑같은 지도를 반쪽 가지고 있대요', icon: 'secretnote', ends: ['추억 보물 상자', '다음 사람에게 양보'], S: [
    { bg: 'path-dusk', who: [['pal', 62, 1]], me: 38, t: '{p}네 서랍에서 찢어진 지도가 나왔대요. {n}의 것과 맞대 보니 딱 맞아요! 보물 지도예요!' },
    { bg: 'alley-dusk', who: [['pal', 88, 1]], me: 10, t: '지도에는 “문을 여는 것부터 찾으시오”라고 적혀 있어요. 어디 있을까요?', find: [['oldkey', 64, 70, '반짝이는 것', '낡은 열쇠예요! {p이} 목에 걸었어요'], ['mitten', 32, 72, '장갑 한 짝', '따뜻하지만 문은 안 열려요'], ['leaf', 48, 36, '단풍잎', '{p이} 머리에 꽂아 줬어요. 잘 어울려요']] },
    { bg: 'lair', who: [['pal', 88, 1]], me: 12, t: '열쇠로 문을 열자 반짝이는 돌이 와르르 쏟아져요! 둘이 같이 잡아요!', catch: ['gem', 6, '하나도 놓치지 않았어요! {p}의 볼주머니가 반짝거려요'] },
    { bg: 'lair', who: [['pal', 62, 1]], me: 38, t: '보물 상자가 나왔어요! 그런데 안에는 “친구와 함께 온 것이 보물”이라는 종이뿐이에요. 어떻게 할까요?', pick: [['우리 물건을 넣어 두자', '{n이} 단추를, {p이} 양말을 넣었어요. 백 년 뒤에 다시 오기로 했어요', 0], ['다음 친구들을 위해 두자', '지도를 다시 반으로 찢어 하나씩 숨겼어요. 누가 찾을지 벌써 궁금해요', 1]] }] },
  star: { name: '별똥별 우체국', d: '별똥별에 편지를 부칠 수 있대요', icon: 'stardust', ends: ['서로에게 쓴 편지', '모두에게 부친 편지'], S: [
    { bg: 'road-night', who: [['owl', 84, 1], ['pal', 56, 1]], me: 30, t: '부엉이 우체국장님이 손을 흔들어요. “마침 잘 왔어요! 오늘 밤 별똥별이 떨어지는데 일손이 모자라요”' },
    { bg: 'road-night', who: [['owl', 90, 1], ['pal', 76, 1]], me: 10, t: '바람에 편지가 흩어졌어요! 하나도 빠짐없이 잡아 주세요!', catch: ['postit', 6, '다 모았어요! 받는 사람 이름을 보니 {p}네 동네도 있어요'] },
    { bg: 'moon', who: [['pal', 88, 1]], me: 12, t: '별똥별을 타고 달까지 올라왔어요. 별을 부르는 노래를 똑같이 눌러 주세요!', seq: { on: [['stardust', 30, '별'], ['moonbit', 50, '달빛'], ['shell', 70, '조개']], n: 4, bye: '별이 줄을 섰어요! {p이} 하나를 쓰다듬자 간지럽대요' } },
    { bg: 'moon', who: [['pal', 62, 1]], me: 38, t: '마지막 별이 남았어요. 우체국장님이 편지 한 장을 부쳐도 된대요. 누구에게 쓸까요?', pick: [['서로에게 쓰자', '뭐라고 썼는지 끝까지 안 알려 줬어요. 그런데 둘 다 귀가 빨개졌어요', 0], ['모두에게 쓰자', '“오늘도 고생했어요.” 창문마다 별이 하나씩 내려앉았어요', 1]] }] },
}
export const DKEYS = Object.keys(DUETS), DALL = DKEYS.length * 2
const dayOf = t => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}` }
export const dends = s => DKEYS.reduce((n, k) => n + ((s.dut?.got[k] ?? 0) & 1) + ((s.dut?.got[k] ?? 0) >> 1), 0)
/** 떠날 수 없는 까닭. 떠날 수 있으면 빈 글 */
export const duetNo = (s, p, now) => s.egg ? 'egg' : !p?.who || !p.card || p.card.egg ? 'none' : s.hide ? 'hide' : s.focus ? 'focus' : s.visit ? 'away' : s.dut?.d === dayOf(now) ? 'done' : ''
/** 오늘의 이야기. 아직 못 본 결말이 남은 것부터, 지난번과 다른 것으로 */
export function duetOf(s) { const got = s.dut?.got ?? {}, last = s.dut?.id, L = DKEYS.filter(k => k !== last), left = L.filter(k => got[k] !== 3), n = left.length ? left : got[last] !== 3 && last ? [last] : L; return n.sort((a, b) => (got[a] ?? 0) - (got[b] ?? 0))[0] }
/** 글 속의 두 이름을 채운다 */
export const tell2 = (t, me, pal, josa) => t.replace(/\{([np])([이을]?)\}/g, (_, w, j) => { const n = w === 'n' ? me : pal; return j ? josa(n, j, j === '이' ? '가' : '를') : n })
export function cleanDut(q) { if (!q || typeof q !== 'object' || typeof q.d !== 'string' || !/^\d{4}-\d{1,2}-\d{1,2}$/.test(q.d)) return null; return { d: q.d, id: DKEYS.includes(q.id) ? q.id : '', got: Object.fromEntries(DKEYS.filter(k => [1, 2, 3].includes(q.got?.[k])).map(k => [k, q.got[k]])) } }
/** 예전 판에 다녀와 빠진 것을 되살린다 */
export const joinDut = (b, n) => { b = cleanDut(b); n = cleanDut(n); if (!b || !n) return n ?? b; const got = { ...b.got }; for (const k in n.got) got[k] = (got[k] ?? 0) | n.got[k]; return { ...n, got } }
export function duetEnd(s, id, k, e, now) {
  const p = s.pals.find(p => p.id === id); if (duetNo(s, p, now) || !Object.hasOwn(DUETS, k) || k !== duetOf(s) || !(e === 0 || e === 1)) return null
  const got = s.dut?.got ?? {}, bit = 1 << e, fresh = !((got[k] ?? 0) & bit), a = fresh ? 25 : 12; s.dut = { d: dayOf(now), id: k, got: { ...got, [k]: (got[k] ?? 0) | bit } }; s.acorn += a; if (fresh) s.dia++; s.mood = Math.min(100, s.mood + 15)
  return { p, ev: { k: 'dutend', id: k, e, a, dia: fresh ? 1 : 0, fresh, name: DUETS[k].ends[e], pal: p.name } }
}
