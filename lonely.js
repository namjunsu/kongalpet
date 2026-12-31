// 두고 온 아이들. 사람은 새 아이를 들이면 잊지만, 두고 온 아이는 잊지 않는다.
// 야위고 아파도 죽지는 않는다. 언제 데리러 가도 늦지 않았고, 돌아온 아이는 원망하지 않는다. 이 두 가지는 바꾸지 않는다.
const DAY = 864e5
// left: 0 같이 사는 중, -1 예전 판에서 떠난 아이(잘 지낸다), 그 밖에는 두고 온 때
/** 0 기다림 · 1 밥을 남김 · 2 야윔 · 3 아픔. 오래될수록, 그 뒤로 새 아이를 많이 들일수록 나빠진다 */
export function ache(s, p, now) { if (!(p.left > 0)) return -1; const d = (now - p.left) / DAY, n = [...s.pets, s].filter(q => q.pid !== p.pid && q.born >= p.left).length; return Math.min(3, Math.max(d >= 14 ? 3 : d >= 7 ? 2 : d >= 2 ? 1 : 0, n - 1)) }
export const ACHE = [
  ['문 앞에 앉아 있어요', '발소리가 날 때마다 일어나요. 집사가 잠깐 나간 줄 알아요'],
  ['밥을 남겨요', '같이 먹던 시간이 되면 그릇 앞에 앉아서, 먹지는 않고 문을 봐요'],
  ['많이 야위었어요', '털에 윤기가 없어요. 그래도 이름을 부르면 꼬리를 흔들어요'],
  ['아파서 잘 못 일어나요', '누가 오면 고개만 들어요. 아직도 그 사람이 온 줄 알아요'],
]
export const NEWS = [
  '오늘 {n이} 문 앞에 앉아 있는 걸 봤어요. 누굴 기다린대요', '{n이} 밥을 남겼대요. 같이 먹던 사람이 없어서요', '{n} 털이 푸석푸석해졌어요. 그래도 집사 얘기를 하면 귀가 서요', '{n이} 아프대요. 그런데 집사 걱정부터 했어요. 밥은 먹고 다니냐고요',
]
/** 돌아온 아이가 처음 하는 말. 원망은 없다 */
export const BACK = ['왔어요? 금방 올 줄 알았어요', '밥 남겨 뒀어요. 같이 먹으려고요', '저 조금 말랐죠? 이제 많이 먹을게요. 집에 가는 거죠?', '...왔다. 올 줄 알았어요. 안 잊었을 줄 알았어요']
export const WEAK = ['오늘은 안 나가요? 아니에요, 그냥 물어봤어요', '콜록. 괜찮아요. 옆에 있으니까요', '자다가 깼어요. 집사가 있는지 보려고요', '제가 더 착하게 굴면 되죠?', '문소리가 나면 아직 조금 놀라요']
export const HEALED = '이제 하나도 안 아파요. 기다리길 잘했어요'
export const ROOM_FOR = 3 // 집에서 같이 살 수 있는 수(셋째 자리는 다이아로 연다)
export const NEST = 20, roomFor = s => s.nest ? ROOM_FOR : 2
export const housed = s => 1 + s.pets.filter(p => p.left === 0).length
/** 두고 온 아이 소식 하나 */
export function news(s, now, rnd, josa) { const l = s.pets.filter(p => ache(s, p, now) >= 0); if (!l.length) return null; const p = l[rnd() * l.length | 0]; return { k: 'news', name: p.name, t: NEWS[ache(s, p, now)].replace('{n이}', josa(p.name, '이', '가')).replace('{n}', p.name) } }
