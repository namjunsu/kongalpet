// 들리는 소문: 아직 안 써 본 기능을 펫이 소문처럼 들려준다. 이미 쓰고 있는 것과 한 번 대답한 것은 다시 말하지 않는다
import { isOpen } from './opens.js'; const D1 = 864e5
/** [이름, 말, 가는 곳, 말해도 되나(s, 자리)]. 가는 곳이 @로 시작하면 오른쪽 누름 메뉴의 쪽이다 */
export const RUMOR = [
  ['feed', '저를 꾹 누르면 그 자리에서 밥이 나온대요', '@feed', (s, c) => !s.mind?.h?.feed && c.food],
  ['tell', '저한테 부탁하면 10분 뒤에 딱 알려 준대요. 라면 끓일 때 좋겠죠?', '@tell', s => !s.tmr],
  ['pals', '옆 동네 펫들은 서로 집에 놀러 다닌대요. 저도 친구가 생길까요?', 'pals', s => !s.pals.length && isOpen(s, 'pals')],
  ['link', '제가 휴대폰 속으로도 들어갈 수 있대요. 퇴근길에 같이 가는 거죠!', 'link', (s, c) => c.link === 0],
  ['luck', '꾸미기 안쪽에 흔들면 뭐가 나오는 도토리가 있대요', 'luck', s => !s.luck.n && s.dia >= 3 && isOpen(s, 'deco.luck')],
  ['cook', '제가 요리에 소질이 있다는 소문이에요. 확인해 볼래요?', 'cook', s => !s.mind?.lun?.length && !s.today.cook && isOpen(s, 'job.cook')],
  ['focus', '옆에 앉아서 25분만 같이 집중하면 일이 술술 풀린대요', '@focus', s => !s.focused && !s.focus],
  ['calm', '화날 때 뽁뽁이를 터뜨리면 속이 시원해진대요', '@calm', s => !s.bopAt && isOpen(s, 'job.mon')],
  ['cal', '구글 캘린더를 보여 주면 회의 10분 전에 제가 알려 줄 수 있대요', 'cal', (s, c) => !!c.cal && isOpen(s, 'job.bell')],
  ['work', '표나 문서처럼 보이는 변장 화면이 있대요. 회사에서 몰래 쓰는 거래요', 'look', (s, c) => !c.phone && !(s.opt.theme >= 4)],
  ['say', '개발자에게 바라는 걸 적어 보내면 진짜로 읽는대요. 하고 싶은 말 있어요?', 'help', s => s.days >= 5 && !s.today.fb],
]
/** 지금 들려줄 소문. 처음 이레는 하루에 하나, 그다음은 사흘에 하나. 다른 것을 물어본 날에는 쉰다 */
export function rumor(s, now, c = {}) { const q = s.rum ?? { at: 0, no: [] }, ago = t => now - (t || 0); if (s.egg || s.days < 2 || ago(q.at) < (s.days < 8 ? .8 : 3) * D1 || ago(s.rtq?.at) < .8 * D1 || ago(s.mind?.said?.palask) < .8 * D1) return null; const r = RUMOR.find(([k, , , f]) => !q.no.includes(k) && f(s, c)); return r ? { k: 'rumor', id: r[0], t: r[1], go: r[2] } : null }
export function heard(s, id, how, now) { if (!RUMOR.some(r => r[0] === id)) return []; const q = s.rum ??= { at: 0, no: [] }; q.at = now; if (how !== 'seen' && !q.no.includes(id)) q.no.push(id); return [] }
export const cleanRum = q => q && typeof q === 'object' ? { at: Number.isFinite(q.at) && q.at >= 0 && q.at < 8e15 ? q.at : 0, no: RUMOR.map(r => r[0]).filter(k => Array.isArray(q.no) && q.no.includes(k)) } : null
