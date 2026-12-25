// Chụp màn hình thật cho landing page: node tools/chup-landing.mjs <thư mục tạm> <số người máy> 780 (chạy từ game/, CHE=hq|nd|on)
import fs from 'node:fs';
import { W, trang, doi, dong } from '../test/dienthoai.mjs';
const che = process.env.CHE || 'hq', may = +process.argv[3], ra = '../landing/anh/';
const chup = async (c, ten) => fs.writeFileSync(ra + ten + '.webp', Buffer.from((await c.g('Page.captureScreenshot', { format: 'webp', quality: 82 })).data, 'base64'));
const pha = c => c.js('document.body.dataset.pha');
try {
  const ds = []; for (const [k, t] of [[1, 'Linh'], [2, 'Nam'], [3, 'Hà']]) { const c = await trang(k, k > 1 ? '#' + ds.ma : ''); await c.g('Emulation.setDeviceMetricsOverride', { width: 390, height: 780, deviceScaleFactor: 2, mobile: true }); await c.go('#tenToi', t); await c.bam(k > 1 ? '[data-l=vao]' : '[data-l=tao]'); await doi(() => c.co('.maLon'), 'vào phòng'); if (k === 1) ds.ma = await c.js("document.querySelector('.maLon').textContent"); ds.push(c); }
  const [a, b, c3] = ds; await c3.bam('[data-l=xa][data-x="1"]'); await a.bam(`[data-l=mode][data-x=${che}]`); await W(200); for (let i = 0; i < may; i++) { await a.bam('[data-l=may]'); await W(90); }
  await a.js('scrollTo(0,0)'); await W(700); if (che === 'hq') await chup(a, 'phong'); await a.bam('[data-l=batdau]'); await doi(() => a.co('.la'), 'chia bài');
  for (const c of ds) { await c.giu('.la', async () => { if (c === a && che === 'nd') { await W(500); await chup(a, 'vai'); } }); await W(80); await c.bam('[data-l=san]'); }
  if (che === 'hq') { await doi(async () => await pha(a) === 'ngay', 'ngày'); await a.go('#chu', 'Nam im re từ nãy, nghi lắm'); await a.bam('#gui button'); await c3.go('#chu', 'Vote tui là vote nhầm Dân đó nha'); await c3.bam('#gui button');
    await doi(async () => { for (const c of ds) if (await c.co('.nhacluot.cua') && !(await c.co('.phu'))) { if (await a.js("[...document.querySelectorAll('.sovote i')].reduce((s,x)=>s+ +x.textContent,0)") >= 6 && c === a && !(await a.co('.gh.minh.chet'))) { if (!(await a.co('.q.dachon'))) await a.bam('.q.duoc:not(.tat)'); await W(1500); if (!(await a.co('.labay'))) return true; } else { if (await c.co('.q') && !(await c.co('.q.dachon'))) await c.bam('.q'); for (let k = 0; k < 4 && !(await c.co('[data-l=hqdanh]:not(:disabled)')); k++) { for (const s of ['.gh.duoc', '[data-l=hqd]', '[data-l=hql]', '.q.duoc']) if (await c.co(s)) { await c.bam(s); break; } await W(50); } await c.bam('[data-l=hqdanh]'); } } else if (await c.co('.phu [data-l=hqtin]')) await c.bam('.phu [data-l=hqtin]'); return await pha(a) === 'ket'; }, 'giữa ván', 70000); await chup(a, 'hq'); }
  else { const p = che === 'nd' ? 'nban' : 'ban'; if (che === 'nd') { await doi(async () => await a.co('#man .dem'), 'đêm'); await W(300); await chup(a, 'dem'); } await doi(async () => await pha(a) === p, 'ban ngày', 80000);
    for (const [c, t] of che === 'nd' ? [[a, 'Đêm qua ai nghe tiếng gì không?'], [c3, 'Tui là Tiên Tri, tin tui đi'], [b, 'Tiên Tri mà run vậy hả']] : [[a, 'Tui là Dân thật mà'], [c3, 'Kẻ Trộm đâu, khai coi'], [b, 'Khoan, ai đổi lá của tui?']]) { await c.go('#chu', t); await c.bam('#gui button'); await W(150); } for (let k = 0; k < 5 && await a.co('.phu button'); k++) { await a.bam('.phu button'); await W(250); } await a.js('document.activeElement.blur()'); await W(700); await chup(a, che); }
  console.log('Đạt ' + che);
} catch (e) { console.log('HỎNG', che, e.message); }
dong(); process.exit();
