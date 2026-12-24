// 처음 온 사람에게는 조금만 보인다. 함께한 날마다 칸이 하나둘 열리고, 엿새째면 다 열린다. 언제든 한 번에 열 수도 있다.
export const OPENS = {
  memo: [2, '메모'], job: [2, '놀거리'], 'job.bell': [2], 'book.kin': [2, '동물 도감'], 'book.story': [2],
  pals: [3, '친구'], 'deco.fur': [3, '털과 무늬'], 'deco.wear': [3, '옷'], 'deco.room': [3, '방 꾸미기'],
  'job.cook': [4, '부엌'], 'book.badge': [4, '배지'], 'deco.luck': [4, '뽑기'],
  'job.mon': [5, '스트레스 풀기'], 'book.form': [5, '변신 도감'], 'job.help': [6, '길 위의 친구들'],
}
/** 이미 쓰고 있는 칸은 날짜와 상관없이 열려 있다 */
const USED = { pals: s => s.pals?.length > 0 || s.mail?.length > 0, 'job.bell': s => s.rout?.some(q => q.c > 0), 'book.form': s => Object.keys(s.jobs ?? {}).length > 1 }
export const isOpen = (s, k) => !!s.open || !OPENS[k] || s.days >= OPENS[k][0] || !!USED[k]?.(s)
/** a일 다음부터 b일까지 새로 열리는 칸 이름 */
export const opened = (s, a, b, phone) => s.open ? [] : Object.entries(OPENS).filter(([k, [d, n]]) => n && d > a && d <= b && !(phone && k === 'memo')).map(([, q]) => q[1])
export const allOpen = s => Object.keys(OPENS).every(k => isOpen(s, k))
