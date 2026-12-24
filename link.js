// 잇기 코드와 암호. PC(Node)와 폰(웹뷰)이 같이 쓴다.
const AB = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ', te = new TextEncoder(), td = new TextDecoder() // 헷갈리는 0·1·I·O 없음
const N = 12 // 잇기 글자 수. 60비트
export const goodSecret = s => typeof s === 'string' && s.length === N && [...s].every(c => AB.includes(c))
export const newSecret = () => Array.from(crypto.getRandomValues(new Uint8Array(N)), b => AB[b & 31]).join('')
export const makeCode = s => goodSecret(s) ? s.replace(/(.{4})(?=.)/g, '$1-') : null
/** 초대 링크. # 뒤는 서버로 가지 않는다 */
export const SITE = 'https://namjunsu.github.io/kongalpet/', invite = s => SITE + '#f=' + s, pairUrl = s => SITE + '#l=' + s
/** PC 화면의 QR로 들어왔나. 친구 초대(#f=)와 섞이지 않게 따로 읽는다 */
export function readPair(t) { const l = /#l=([0-9A-Z]{12})(?![0-9A-Za-z])/.exec(String(t)); return l && goodSecret(l[1]) ? { secret: l[1] } : null }
/** 글자만 넣어도, 초대 글을 통째로 넣어도 알아듣는다 */
export function readCode(t) { const l = /#f=([0-9A-Za-z-]{12,14})/.exec(String(t)); const s = (l ? l[1] : String(t)).toUpperCase().replace(/[^0-9A-Z]/g, ''); return goodSecret(s) ? { secret: s } : null }
/** 글자에서 자물쇠와 통로 이름을 만든다. 통로 이름으로는 글자를 알아낼 수 없게 일부러 느리게 만든다 */
export async function makeKey(secret) { const b = await crypto.subtle.importKey('raw', te.encode('kongalpet:' + secret), 'PBKDF2', false, ['deriveBits']), d = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: te.encode('kongalpet-link-v3'), iterations: 250000 }, b, 384)); return { key: await crypto.subtle.importKey('raw', d.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']), topic: Array.from(d.slice(32), x => x.toString(16).padStart(2, '0')).join('') } }
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s) }, un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0))
export async function seal(key, o, who) { const iv = crypto.getRandomValues(new Uint8Array(12)), d = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: te.encode(who) }, key, te.encode(JSON.stringify(o))); return JSON.stringify({ i: b64(iv), d: b64(new Uint8Array(d)) }) }
export async function unseal(key, t, who) { try { const { i, d } = typeof t === 'string' ? JSON.parse(t) : t; return JSON.parse(td.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un(i), additionalData: te.encode(who) }, key, un(d)))) } catch { return null } }
