// 처음 온 사람에게는 조금만 보인다. 함께한 날마다 칸이 하나둘 열리고, 엿새째면 다 열린다. 언제든 한 번에 열 수도 있다.
// 놀이 셋(붕어빵 장사, 월급까지, 데굴데굴)은 첫날부터 열려 있다. 설명 없이 바로 되는 셋이다. 수비대는 배울 것이 많아 이튿날 열린다.
// 집 지키기는 내렸다(2026-12-29 회의: 같은 손님을 막는 놀이가 여럿이었다). 코드·저장·기록은 그대로 있고, 아래 YARD를 1로 바꾸면 놀이 목록·같이하기·폰의 마당 단추에 다시 보인다.
export const YARD = 0
// 굴 탐험도 내렸다(2026-12-29 만든 사람: 세 판이면 다 깨고 더 할 것이 없고 조잡하다). 저장과 굴에서 만든 가구는 그대로 남는다. 1로 바꾸면 놀이 목록과 폰 「더 보기」에 다시 보인다
export const CAVE = 0
// 친구 칸은 첫날부터 열려 있다. 초대를 받고 온 사람이 「친구에서 초대 받기」를 찾지 못했다
export const OPENS = {
  memo: [2, '메모'], 'job.td': [2, '콩알 수비대'], 'job.mine': CAVE ? [2, '굴 탐험'] : [2], 'job.ptl': [2, '작은 순찰대'], 'job.bell': [2], 'book.kin': [2, '도감의 동물'], 'book.story': [2],
  'deco.wear': [2, '꾸미기의 옷'], 'deco.fur': [3, '꾸미기의 털과 무늬'], 'deco.room': [3, '꾸미기의 방'],
  'job.cook': [4, '놀이의 부엌'], 'book.badge': [4, '도감의 배지'], 'deco.luck': [4, '꾸미기의 뽑기'],
  'job.mon': [5, '놀이의 스트레스 풀기'], 'book.form': [5, '도감의 변신'], 'job.help': [6, '놀이의 길 친구'],
}
const PCONLY = ['memo', 'job.ptl']
/** 이미 쓰고 있는 칸은 날짜와 상관없이 열려 있다 */
const USED = { pals: s => s.pals?.length > 0 || s.mail?.length > 0, 'job.td': s => s.td?.n > 0, 'job.mine': s => !!s.cave, 'job.ptl': s => !!s.opt?.ptl, 'job.bell': s => s.rout?.some(q => q.c > 0), 'book.form': s => Object.keys(s.jobs ?? {}).length > 1 }
/** 집에 있거나 떠나보낸 펫과 함께한 날 가운데 가장 긴 것. 새 아이를 들여도 이미 열어 본 칸이 다시 잠기지 않게 한다 */
const old = s => Math.max(0, ...(s.pets ?? []).map(p => p.days ?? 0))
export const isOpen = (s, k) => !!s.open || !OPENS[k] || Math.max(s.days, old(s)) >= OPENS[k][0] || !!USED[k]?.(s)
/** a일 다음부터 b일까지 새로 열리는 칸 이름 */
export const opened = (s, a, b, phone) => s.open ? [] : Object.entries(OPENS).filter(([k, [d, n]]) => n && d > Math.max(a, old(s)) && d <= b && !(phone && PCONLY.includes(k))).map(([, q]) => q[1])
export const allOpen = s => Object.keys(OPENS).every(k => isOpen(s, k))
