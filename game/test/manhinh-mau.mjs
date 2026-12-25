// Chụp từng cảnh của một ván Nhiều Đêm kiểu mới (?mau=1) bằng trạng thái thật từ luật, và soi bố cục từng cảnh.
// node test/manhinh-mau.mjs <thư mục ảnh> 0 <cao> ; RONG=390 N=số người XA=1 có người ở xa, SANG=1 lấy bàn 1280.
import { ra, W, GOC, RONG, CAO, loi, trang, dong } from './dienthoai.mjs';
import * as P from '../phong.mjs'; import { moCanh } from './canh.mjs';
const N = Math.max(8, +(process.env.N || 8)) /* cảnh cần đủ 8 người */, XA = !!process.env.XA, now = Date.now(), TEN = ['An', 'Mèo Mun', 'Cú Già', 'Bà Ngoại', 'Chú Cuội', 'Thỏ Trắng', 'Bình', 'Linh', 'Nam', 'Hà', 'Quạ Đen', 'Gấu Nâu', 'Tí', 'Hoàng Minh Châu', 'Vy'];
let hat = 5; const rng = () => { hat |= 0; hat = hat + 0x6D2B79F5 | 0; let t = Math.imul(hat ^ hat >>> 15, 1 | hat); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const VAI = ['soi', 'tientri', 'baove', 'phuthuy', 'thosan', 'soi', 'cupid', 'dan', 'bansoi', 'chandoi', 'gali', 'hoangtu', 'dan', 'dan', 'dan'].slice(0, N);
const canh = {}, chup = (ten, i = 0) => { canh[ten] = structuredClone(P.xem(p, i, t)); };
const p = P.tao('MEOM', now); let t = now;
TEN.slice(0, N).forEach((ten, i) => { P.vao(p, { tk: i.toString(16).repeat(32), ten, xa: XA && i === 2 }, t); if (!i) P.nhan(p, 0, { t: 'mode', mode: 'nd' }, t, rng); });
P.nhan(p, 0, { t: 'nd', demDau: true }, t, rng);
if (XA) for (const [i, chu] of [[2, 'Đêm qua ai nghe tiếng gì không?'], [4, 'Tôi là Dân thôi, đừng nhìn tôi như vậy']]) P.nhan(p, i, { t: 'chat', chu }, t, rng);
chup('phong'); chup('phongkhach', 3); if (!P.nhan(p, 0, { t: 'batdau' }, t, rng)) throw new Error('không chia được bài'); p.g.vai = [...VAI]; chup('xem');
const loan = { t: 'xem' }; for (let i = 0; i < N; i++) P.nhan(p, i, { t: 'san' }, t, rng);
const chay = f => { for (let k = 0; k < 400 && !f(); k++) { t = Math.max(t + 60, P.hen(p) ?? t + 60); P.tick(p, t, rng); } if (!f()) throw new Error('không tới được cảnh: ' + f); t += 900; };
const goi = v => () => p.pha === 'ndem' && p.g.buoc[p.g.k] === v && p.g.doan === 'goi';
p.g.buoc = ['mo', 'cupid', 'baove', 'soi', 'tientri', 'phuthuy']; chup('damngu', 7);
chay(goi('cupid')); chup('cupid', 6); P.nhan(p, 6, { t: 'lam', a: 3, b: 7 }, t, rng);
chay(goi('baove')); chup('baove', 2); P.nhan(p, 2, { t: 'lam', a: 4 }, t, rng);
chay(goi('soi')); chup('soi'); P.nhan(p, 0, { t: 'lam', a: 1 }, t, rng); chup('soichon'); P.nhan(p, 5, { t: 'lam', a: 1 }, t, rng);
chay(goi('tientri')); chup('tientri', 1); P.nhan(p, 1, { t: 'lam', a: 5 }, t, rng); chup('tientrixong', 1);
chay(goi('phuthuy')); chup('phuthuy', 3); P.nhan(p, 3, { t: 'lam', boQua: true }, t, rng);
const truocSang = structuredClone(P.xem(p, 0, t)), truocSang1 = structuredClone(P.xem(p, 1, t)); chay(() => p.pha === 'nban');
for (const i of [2, 4]) P.nhan(p, i, { t: 'san' }, t, rng); P.nhan(p, 2, { t: 'the', vai: 'tientri' }, t, rng); P.nhan(p, 5, { t: 'the', vai: 'thosan' }, t, rng); chup('ban'); chup('banchet', 1);
P.nhan(p, 0, { t: 'bophieu' }, t, rng); chay(() => p.pha === 'nphieu'); chup('321'); t = p.tu + 9000; for (const [i, j] of [[2, 5], [4, 5], [3, 0]]) P.nhan(p, i, { t: 'phieu', j }, t, rng); chup('phieu'); P.nhan(p, 0, { t: 'phieu', j: 5 }, t, rng); chup('phieuxong'); chup('phieuchet', 1);
for (let i = 2; i < N; i++) P.nhan(p, i, { t: 'phieu', j: i === 5 ? 0 : 5 }, t, rng); chay(() => p.pha === 'nbien'); chup('bien'); chup('bientoi', 5);
P.nhan(p, 5, { t: 'san' }, t, rng); chay(() => p.pha === 'nxu'); for (const i of [2, 4]) P.nhan(p, i, { t: 'xu', treo: true }, t, rng); chup('xu'); chup('xutoi', 5); P.nhan(p, 0, { t: 'xu', treo: true }, t, rng); chup('xuxong');
for (let i = 2; i < N; i++) P.nhan(p, i, { t: 'xu', treo: true }, t, rng); chay(() => p.pha === 'ndem' && p.g.dem === 2); chup('dem2', 7); chup('demchet', 1);
chay(goi('soi')); for (let i = 0; i < N; i++) P.nhan(p, i, { t: 'lam', a: 4 }, t, rng); if (p.g.bao === 4) p.g.bao = null; chay(() => p.pha === 'nthosan'); chup('thosan', 4); chup('thosancho', 0); P.nhan(p, 4, { t: 'lam', a: 0 }, t, rng); chay(() => p.pha === 'ket'); chup('ket'); chup('ketkhach', 3);
// Vài màn phải bấm thêm hoặc phải thấy lúc chuyển cảnh.
const THEM = { phong: ["document.querySelector('[data-l=mbuoc][data-x=\"2\"]').click()", "document.querySelector('[data-l=mbuoc][data-x=\"3\"]').click()"], ban: ["document.querySelector('[data-l=mgio]').click()", "document.querySelector('[data-l=mgio]').click();document.querySelector('[data-l=mothe]').click()", "document.querySelector('.phu [data-l=mothe]').click();document.querySelector('[data-l=ndso]').click()"] };
canh.sang = [truocSang, canh.ban]; const yen = structuredClone(canh.ban); yen.nd.nk = yen.nd.nk.map(x => x.t === 'chet' ? { t: 'yen' } : x); canh.yen = [truocSang, yen]; canh.minhchet = [truocSang1, canh.banchet];
let hong = 0; const chon = process.env.CANH?.split(','), ds = Object.entries(canh).filter(([k]) => !chon || chon.includes(k));
const soi = `(()=>{const e=[...document.querySelectorAll('#dau button,#dau b,.mnhac .lon,.mnhac .nho,.mbao,.mng,.mcho,#man>[data-k=ndnut] button,.mcanh :is(.lon,b,small,button),#gui input,.la,.dem p')].filter(x=>x.offsetParent&&x.textContent!==''&&!(document.querySelector('.phu,.mcanh,.mchu')&&!x.closest('.phu,.mcanh,.mchu'))),r=e.map(x=>x.getBoundingClientRect()),ten=x=>(x.className||x.dataset.l||x.tagName)+':'+x.textContent.slice(0,24),ra=[];
  e.forEach((x,i)=>{if(r[i].top<-1||r[i].bottom>innerHeight+1||r[i].left<-1||r[i].right>innerWidth+1)ra.push('ngoài màn '+ten(x));if(x.matches('[data-k=ndnut] button,.mcho')&&x.scrollWidth>x.clientWidth+2)ra.push('chữ tràn '+ten(x));for(let j=i+1;j<e.length;j++)if(!x.contains(e[j])&&!e[j].contains(x)&&Math.min(r[i].right,r[j].right)-Math.max(r[i].left,r[j].left)>2&&Math.min(r[i].bottom,r[j].bottom)-Math.max(r[i].top,r[j].top)>3)ra.push('đè nhau '+ten(x)+' / '+ten(e[j]))});
  if(document.documentElement.scrollWidth>innerWidth)ra.push('tràn ngang');if(/undefined|null|NaN/.test(document.body.innerText))ra.push('chữ hỏng');return ra})()`;
const lam = async (c, [ten, x]) => {
  const doiCanh = Array.isArray(x), dau = doiCanh ? x[0] : x; await moCanh(c, dau, GOC, W); if (doiCanh) await c.js(`window.__dat(${JSON.stringify(x[1])})`); await W(500);
  const ghi = async n => { if (process.env.ANH !== '0') await c.chup(n); const l = await c.js(soi); if (l.length) { hong++; console.log(`HỎNG ${n}: ${l.slice(0, 4).join(' | ')}`); } };
  if (ten === 'xem') { await ghi(ten); await c.giu('.la', () => ghi('xemgiu')); return ghi('xemxong'); }
  await ghi(ten);
  if (['ban', 'soichon'].includes(ten) && await c.js("!document.getElementById('chat').hidden")) { await c.js("document.getElementById('chu').focus();visualViewport.dispatchEvent(new Event('resize'))"); await c.g('Emulation.setDeviceMetricsOverride', { width: RONG, height: Math.round(CAO * .52), deviceScaleFactor: 1, mobile: true }); await W(500); await ghi(ten + '-phim'); await c.g('Emulation.setDeviceMetricsOverride', { width: RONG, height: CAO, deviceScaleFactor: 1, mobile: true }); await c.js("document.activeElement.blur()"); }
  for (const [i, q] of (THEM[ten] || []).entries()) { await c.js(q); await W(350); await ghi(`${ten}-${i + 2}`); }
};
try {
  const doi = [...ds]; await Promise.all([1, 2, 3, 4].map(async k => { const c = await trang(k); c.them = '&mau=1'; while (doi.length) { const x = doi.shift(); try { await lam(c, x); } catch (e) { hong++; console.log(`HỎNG ${x[0]}: ${e.message.slice(0, 200)}`); } } }));
} finally { dong(); }
if (loi.length) { hong++; console.log('Lỗi trang:', [...new Set(loi)].slice(0, 3).join('\n')); }
console.log(`${hong ? 'HỎNG ' + hong + ' chỗ' : 'Đạt'}: ${ds.length} cảnh, ${N} người, ${RONG}×${CAO}`); process.exit(hong ? 1 : 0);
