// 들리는 소문: 아직 안 써 본 기능을 펫이 소문처럼 들려준다. 이미 쓰고 있는 것과 한 번 대답한 것은 다시 말하지 않는다
import { isOpen } from './opens.js'; const D1 = 864e5
/** [이름, 말, 가는 곳, 말해도 되나(s, 자리)]. 가는 곳이 @로 시작하면 오른쪽 누름 메뉴의 쪽이다 */
export const RUMOR = [
  ['ptl', '화면 구석에 순찰대를 세울 수 있어요. 알아서 일해요. 저 말고 그 친구들이요', 'ptl', (s, c) => !!c.pc && !s.opt.ptl],
  ['feed', '저를 꾹 누르면 그 자리에서 밥이 나온대요', '@feed', (s, c) => !s.mind?.h?.feed && c.food],
  ['tell', '저한테 부탁하면 10분 뒤에 딱 알려 줄 수 있어요. 컵라면은 3분도 돼요', '@tell', s => !s.tmr],
  ['pals', '친구랑 코드만 바꾸면 펫끼리 서로 집에 놀러 다닌대요. 사람은 안 만나도 되고요', 'pals', s => !s.pals.length && isOpen(s, 'pals')],
  ['link', '저 휴대폰으로도 옮겨 탈 수 있어요. 퇴근길 자리가 하나 남는다면요', 'link', (s, c) => c.link === 0],
  ['luck', '꾸미기 안쪽에 흔들면 뭐가 나오는 도토리가 있대요', 'luck', s => !s.luck.n && s.dia >= 3 && isOpen(s, 'deco.luck')],
  ['cook', '제가 요리에 소질이 있다는 소문이에요. 확인해 볼래요?', 'cook', s => !s.mind?.lun?.length && !s.today.cook && isOpen(s, 'job.cook')],
  ['focus', '25분만 같이 집중해 볼래요? 저는 옆에 앉아만 있을게요', '@focus', s => !s.focused && !s.focus],
  ['calm', '말로 하면 안 되는 말이 있을 땐 뽁뽁이가 있어요', '@calm', s => !s.bopAt && isOpen(s, 'job.mon')],
  ['cal', '구글 캘린더를 보여 주면 회의 10분 전에 제가 알려 줄 수 있대요', 'cal', (s, c) => !!c.cal && isOpen(s, 'job.bell')],
  ['work', '표나 문서처럼 보이는 변장 화면이 있어요. 뒤로 누가 지나가도 괜찮아요', 'look', (s, c) => !c.phone && !(s.opt.theme >> 1 === 2)],
  ['say', '개발자에게 바라는 걸 적어 보내면 진짜로 읽는대요. 하고 싶은 말 있어요?', 'help', s => s.days >= 5 && !s.today.fb],
]
/** 지금 들려줄 소문. 처음 이레는 하루에 하나, 그다음은 사흘에 하나. 다른 것을 물어본 날에는 쉰다 */
export function rumor(s, now, c = {}) { const q = s.rum ?? { at: 0, no: [] }, ago = t => now - (t || 0); if (s.egg || s.days < 2 || ago(q.at) < (s.days < 8 ? .8 : 3) * D1 || ago(s.rtq?.at) < .8 * D1 || ago(s.mind?.said?.palask) < .8 * D1) return null; const r = RUMOR.find(([k, , , f]) => !q.no.includes(k) && f(s, c)); return r ? { k: 'rumor', id: r[0], t: r[1], go: r[2] } : null }
export function heard(s, id, how, now) { if (!RUMOR.some(r => r[0] === id)) return []; const q = s.rum ??= { at: 0, no: [] }; q.at = now; if (how !== 'seen' && !q.no.includes(id)) q.no.push(id); return [] }
export const cleanRum = q => q && typeof q === 'object' ? { at: Number.isFinite(q.at) && q.at >= 0 && q.at < 8e15 ? q.at : 0, no: RUMOR.map(r => r[0]).filter(k => Array.isArray(q.no) && q.no.includes(k)) } : null
