// 별나라 여행: 다 자란 아이를 별똥별 여우에게 맡겨 떠나보낸다. 다치거나 잊히는 일은 없다. 편지가 오고, 한 달이 지나면 다시 부를 수 있다
const D = 864e5
export const TOUR = { undo: 3 * D, home: 30 * D, pay: 25, more: 25, mail: [2, 6, 12, 20, 29] }
/** 받는 다이아. 오래 함께한 아이일수록 많다. 한 번 다녀온 아이는 다시 보내도 받지 않는다 */
export const tourPay = s => s.tour?.done ? 0 : TOUR.pay + Math.min(TOUR.more, Math.max(0, Math.floor((s.days - 30) / 6)))
export const MAIL = [
  '첫 별에 도착했어요. 생각보다 조용해요. 집사가 자판 치는 소리가 없어서 그런가 봐요.',
  '여기서는 아침이 하루에 두 번 와요. 두 번 다 「잘 잤어요?」 하고 말해 봤어요. 대답은 없었지만요.',
  '새 친구들한테 집사 얘기를 했어요. 좋은 사람이냐고 묻길래, 그냥 제 사람이라고 했어요.',
  '별 하나를 주웠는데 주머니가 작아서 다시 놓아 줬어요. 대신 집사 이름을 붙여 뒀어요. 밤에 하나 반짝이면 그거예요.',
  '이제 돌아가는 길을 알아요. 불러 주면 금방 갈 수 있어요. 안 불러도... 괜찮아요. 저 여기서도 밥 잘 먹어요.',
]
export const away = p => !!p.tour && !p.tour.done && p.left === -1
/** 부를 수 있나: undo 사흘 안(다이아를 돌려준다), no 아직 멀다, home 돌아올 수 있다 */
export const tourAt = (p, now) => now - p.tour.at < TOUR.undo ? 'undo' : now - p.tour.at < TOUR.home ? 'no' : 'home'
export const mailsDue = (p, now) => TOUR.mail.filter(d => now - p.tour.at >= d * D).length
/** 새 편지가 왔나. 밀린 것은 한 번에 하나만 알린다 */
export function tourMail(s, now) { for (const p of s.pets) if (away(p)) { const n = mailsDue(p, now); if (n > p.tour.n) { p.tour = { ...p.tour, n }; return [{ k: 'tour', pid: p.pid, name: p.name }] } } return [] }
export const cleanTour = t => t && typeof t === 'object' && Number.isFinite(t.at) && t.at >= 0 && t.at < 8e15 ? { at: t.at, dia: Number.isInteger(t.dia) && t.dia >= 0 && t.dia <= 50 ? t.dia : 0, n: Number.isInteger(t.n) && t.n >= 0 && t.n <= 5 ? t.n : 0, done: t.done ? 1 : 0 } : null
