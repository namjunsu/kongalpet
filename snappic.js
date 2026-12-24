// 사진에서 온 물건 그리기
const memo = new Map()
export function snapPic(o) {
  if (!o) return ''; const k = o.w + o.p + o.c.join(''); if (memo.has(k)) return memo.get(k); if (memo.size > 60) memo.clear()
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = o.w; c.height = o.p.length / o.w; [...o.p].forEach((q, i) => { if (q !== '.') { g.fillStyle = o.c[parseInt(q, 36)]; g.fillRect(i % o.w, i / o.w | 0, 1, 1) } }); const u = c.toDataURL(); memo.set(k, u); return u
}
