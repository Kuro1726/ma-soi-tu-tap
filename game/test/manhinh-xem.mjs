// Giữ tay vào lá để xem thông tin, thử ở cả ba chế độ. node test/manhinh-xem.mjs <thư mục ảnh> 0 [cao]; RONG=360 cho máy nhỏ.
import { buoc, CAO, RONG, W, loi, trang, doi, dong } from './dienthoai.mjs';
let hong = null; const phai = (d, t) => { if (!d) throw new Error(t); };
try {
  const a = await trang(1), mo = () => a.js('!xemnhanh.hidden'), chu = () => a.js('xemnhanh.innerText'), nut = s => a.js(`document.querySelector(${JSON.stringify(s)}).getAttribute('aria-pressed')`);
  // Giữ, soi khung nằm gọn trong màn, buông thì đóng.
  const giu = async (s, can, anh) => { let ok = false; await a.giu(s, async () => { ok = await mo(); phai(ok, 'giữ không hiện: ' + s); const t = await chu(); phai(can.test(t), `${s} hiện sai: ${t}`); const r = await a.js("(()=>{const r=xemnhanh.firstElementChild.getBoundingClientRect(),e=xemnhanh.firstElementChild;return[r.left,r.top,innerWidth-r.right,innerHeight-r.bottom,e.clientHeight-e.scrollHeight]})()"); phai(r.every(x => x >= -1), 'khung tràn màn: ' + r); await a.chup(anh); }); phai(ok, 'không thấy ' + s); await W(60); phai(!(await mo()), 'buông tay mà khung không đóng'); phai(!(await a.co('#xemla[open]')), 'buông tay lại mở hộp khác'); };
  await a.go('#tenToi', 'An'); await a.bam('[data-l=tao]'); await doi(() => a.co('.maLon'), 'tạo phòng', 6000); for (let i = 0; i < 6; i++) { await a.bam('[data-l=may]'); await W(90); }
  await buoc(a, 2); const T = '.luoi [data-x=trom]', dau = await nut(T); await giu(T, /Kẻ Trộm[\s\S]*đổi lá/, 'on'); await W(200); phai(await nut(T) === dau, 'giữ để xem mà lại bật tắt lá'); await a.bam(T); await doi(async () => await nut(T) !== dau, 'chạm nhanh vẫn bật tắt', 3000); await a.bam(T); await W(200);
  // Bằng ngón tay thật: giữ thì hiện, buông không bật tắt; vuốt để cuộn thì không hiện.
  const P = await a.js("(()=>{const e=document.querySelector('.luoi [data-x=trom]');e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}})()"), cham = (type, ...touchPoints) => a.g('Input.dispatchTouchEvent', { type, touchPoints }), d2 = await nut(T);
  await cham('touchStart', P); await W(700); phai(await mo(), 'giữ ngón tay không hiện'); await cham('touchEnd'); await W(250); phai(!(await mo()) && await nut(T) === d2, 'buông ngón tay không đóng hoặc bật tắt lá');
  await cham('touchStart', P); for (let i = 1; i < 8; i++) { await cham('touchMove', { x: P.x, y: P.y - i * 12 }); await W(20); } await W(600); phai(!(await mo()), 'đang cuộn mà khung hiện'); await cham('touchEnd'); await W(300);
  await a.js("document.querySelector('.luoi [data-x=thosan]').scrollIntoView()"); await giu('.luoi [data-x=thosan]', /Thợ Săn/, 'on2'); await buoc(a, 3); await giu('.mtomla [data-xem]', /./, 'on3'); await buoc(a, 2);
  await a.bam('[data-l=mode][data-x=nd]'); await doi(() => a.co('[data-l=ndmobo]'), 'Nhiều Đêm'); await a.bam('[data-l=ndmobo]'); await W(200); await giu('.luoi [data-x=tientri]', /Tiên Tri/, 'nd'); await giu('.demsoi img', /Ma Sói/, 'nd2');
  for (const v of await a.js("[...new Set([...document.querySelectorAll('.luoi [data-xem]')].map(x=>x.dataset.xem))]")) phai(await a.js(`!!VIECND[${JSON.stringify(v)}]`), 'thiếu lời cho ' + v);
  await a.bam('[data-l=mode][data-x=hq]'); await doi(() => a.co('[data-l=hqdoc]'), 'Hành Quyết'); await giu('[data-l=hqdoc][data-x=thosan]', /Thợ Săn/, 'hq'); await giu('[data-l=hqvai]', /Thiên Sứ/, 'hq2');
  // Vào ván: lá trên tay giữ được, buông không chọn lá.
  await buoc(a, 3); await a.bam('[data-l=batdau]'); await doi(() => a.co('.la'), 'chia bài'); await a.giu('.la'); await doi(() => a.bam('[data-l=san]'), 'nhớ vai', 6000); await doi(() => a.co('.q'), 'tới ban ngày', 40000); await W(1500);
  await giu('.q', /./, 'hq3'); phai(!(await a.co('.q.dachon')), 'giữ lá trên tay mà thành chọn lá');
  console.log(`Đạt: giữ lá để xem ở ba chế độ ${RONG}×${CAO}`);
} catch (e) { hong = e; console.log('HỎNG:', e.message); }
if (loi.length) { console.log('Lỗi trang:', [...new Set(loi)].slice(0, 4).join('\n')); hong ||= 1; }
dong(); process.exit(hong ? 1 : 0);
