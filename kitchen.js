// 부엌: 재료 두 가지로 요리하고, 먹이거나 친구에게 보낸다. 모르는 조합도 버려지지 않는다.
const D = (name, mix, d, g = 1) => ({ name, mix, d, g })
export const DISH = {
  kimbap: D('꼬마 김밥', ['rice', 'carrot'], '소풍 가는 냄새가 나요'), omurice: D('오므라이스', ['rice', 'egg'], '이불 덮은 밥이에요'), porridge: D('호박죽', ['rice', 'pumpkin'], '속이 따뜻해져요'),
  chungmu: D('충무김밥', ['rice', 'anchovy'], '바닷바람 맛이에요'), bibim: D('버섯 비빔밥', ['rice', 'mushroom'], '열 번은 비벼야 해요', 2), berryrice: D('딸기 찹쌀떡', ['tteok', 'berry'], '볼이 볼록해져요'),
  rabokki: D('라볶이', ['tteok', 'egg'], '퇴근길에 제일 생각나는 맛'), pumptteok: D('호박 시루떡', ['tteok', 'pumpkin'], '이사 온 날 돌리는 떡이에요'), sand: D('딸기 샌드위치', ['egg', 'berry'], '한 입에 와앙'),
  carrotcake: D('당근 케이크', ['egg', 'carrot'], '당근이 들었는지 모르겠죠?'), pumppie: D('호박 파이', ['egg', 'pumpkin'], '오븐 앞에서 기다렸어요'), noodle: D('잔치국수', ['egg', 'anchovy'], '오늘은 그냥 잔칫날'),
  chestbread: D('밤빵', ['egg', 'chestnut'], '가을을 넣고 구웠어요', 2), pudding: D('구름 푸딩', ['egg', 'cotton'], '숟가락이 붕 떠요', 2), hotpot: D('매운탕', ['crucian', 'carrot'], '크으, 시원하다'),
  fishcake: D('어묵 꼬치', ['crucian', 'anchovy'], '국물은 서비스예요'), jeon: D('감자전', ['potato', 'carrot'], '비 오는 날엔 이거죠', 2), mushsoup: D('버섯 전골', ['mushroom', 'carrot'], '보글보글', 2),
  punch: D('수박 화채', ['melon', 'berry'], '여름을 한 그릇 떴어요', 2), jelly: D('별 젤리', ['starcandy', 'berry'], '흔들면 반짝거려요', 2), chickrice: D('치킨마요 덮밥', ['chicken', 'rice'], '야근한 날의 상', 2),
  lattecake: D('라떼 케이크', ['latte', 'cake'], '생일이 아니어도 돼요', 3), mush: D('뒤죽박죽 죽', null, '무슨 맛이냐면요... 음...', 0),
}
export const COFFEE = 12, COOKFOOD = [...Object.keys(DISH), 'coffee'], BASIC = ['rice', 'egg', 'carrot', 'berry'] // 언제든 살 수 있는 재료
export const STUFF = [...new Set(Object.values(DISH).flatMap(d => d.mix ?? []))]
/** 도감에 넣을 모양 */
export const DISHES = { ...Object.fromEntries(Object.entries(DISH).map(([k, d]) => [k, [d.name, 'kitchen', d.g]])), coffee: ['따뜻한 커피', 'kitchen', 1] }
export const CHEER = ['오늘도 힘내요!', '고생 많았어요', '커피 한 잔 하고 해요', '점심 맛있게 먹어요', '고마워요!', '오늘은 일찍 가요']
export const recipe = (a, b) => Object.keys(DISH).find(k => DISH[k].mix && (DISH[k].mix[0] === a && DISH[k].mix[1] === b || DISH[k].mix[0] === b && DISH[k].mix[1] === a)) ?? 'mush'
/** 하나는 도감에 남는다. 처음 얻은 요리는 도감 몫까지 하나 더 */
export function gain(s, id, n = 1) { const f = !s.finds[id]; s.finds[id] = (s.finds[id] ?? 0) + n + (f && Object.hasOwn(DISHES, id) ? 1 : 0); return f }
/** q: 불 조절을 잘한 번수(0~2). 둘 다 잘하면 두 그릇 */
export function cook(s, a, b, q) {
  if (a === b || !STUFF.includes(a) || !STUFF.includes(b) || !(s.finds[a] > 1) || !(s.finds[b] > 1)) return []; s.finds[a]--; s.finds[b]--
  const id = recipe(a, b), n = q === 2 && id !== 'mush' ? 2 : 1, fresh = gain(s, id, n), dia = fresh && id !== 'mush' ? 1 : 0; s.dia += dia; return [{ k: 'cook', id, n, fresh, dia }]
}
export const dishes = s => Object.keys(DISH).filter(k => k !== 'mush' && s.finds[k]).length
