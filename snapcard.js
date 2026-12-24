// 자랑 카드: 진짜 사진과 도트를 나란히 놓은 한 장. 이 기기 안에서만 그리고, 어디에도 저장하지 않는다
const load = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u })
/** I: 사진(ImageData) · at: 두른 자리 · pic: 도트 그림 주소 · title, sub: 위에 쓸 글 · name: 도트 아래 이름 */
export async function snapCard({ I, at, pic, title, sub, name }) {
  const W = 1080, H = 920, M = 72, B = 420, T = 280, F = n => `${n}px Galmuri, sans-serif`; await document.fonts.load(F(40), '가').catch(() => {})
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), box = (col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h) }
  box('#FBE8CB', 0, 0, W, H); box('#3a2230', 28, 28, W - 56, H - 56); box('#FFFBEF', 36, 36, W - 72, H - 72); x.textBaseline = 'alphabetic'; x.textAlign = 'center'
  x.fillStyle = '#3a2230'; x.font = F(54); x.fillText(title, W / 2, 148, W - M * 2); x.fillStyle = '#7a4a34'; x.font = F(32); x.fillText(sub, W / 2, 210, W - M * 2)
  // 사진: 두른 곳을 가운데에 두고 네모로 자른다
  const s = document.createElement('canvas'); s.width = I.width; s.height = I.height; s.getContext('2d').putImageData(I, 0, 0); const r = Math.min(Math.max(at.rx * I.width, at.ry * I.height) * 1.2, I.width / 2, I.height / 2), px = Math.max(r, Math.min(I.width - r, at.x * I.width)), py = Math.max(r, Math.min(I.height - r, at.y * I.height))
  box('#3a2230', M - 6, T - 6, B + 12, B + 12); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(s, px - r, py - r, r * 2, r * 2, M, T, B, B)
  // 도트: 늘 정수 배로, 바닥에 맞춰
  const R = W - M - B, d = await load(pic), k = Math.max(1, Math.floor((B - 60) / Math.max(d.width, d.height))); box('#3a2230', R - 6, T - 6, B + 12, B + 12); box('#FFF1CF', R, T, B, B); box('#F3DDB0', R, T + B - 64, B, 64); x.imageSmoothingEnabled = false; x.drawImage(d, R + Math.round((B - d.width * k) / 2), T + B - 40 - d.height * k, d.width * k, d.height * k)
  // 화살표
  const ax = W / 2 - 24, ay = T + B / 2; x.fillStyle = '#E8833A'; for (let i = 0; i < 4; i++) x.fillRect(ax + i * 12, ay - 36 + i * 12, 12, 72 - i * 24 + 12)
  x.fillStyle = '#7a4a34'; x.font = F(32); x.fillText('사진', M + B / 2, T + B + 62); x.fillStyle = '#3a2230'; x.fillText(name, R + B / 2, T + B + 62, B)
  x.fillStyle = '#A9774A'; x.font = F(28); x.textAlign = 'right'; x.fillText('콩알펫', W - M, H - 62)
  return { u: c.toDataURL('image/png'), b: await new Promise(ok => c.toBlob(ok, 'image/png')) }
}
