// Quay một ngày Hành Quyết thật: Linh và cả bàn dồn đủ 7 vote lên Hà (Sói). node trailer/quay-hq.mjs <thư mục tạm> <thư mục cảnh quay>
import { W, doi, dong, maychu, dienVien, chupHet } from './dien.mjs';
const [, , tam, ra] = process.argv, t0 = Date.now(), ke = s => console.log('HQ', ((Date.now() - t0) / 1000).toFixed(1), s), TEN = ['Nam', 'Linh', 'Hà', 'Khoa', 'Vy'];
// Mười lá đầu chia hai vòng theo ghế, sau đó mỗi lượt rút một lá
const LA_HQ = 'vote,vote,vote,vote,vote,thitruong,anxa,tientri,phuthuy,bachia,cam,nhansoi,soitrang,tusi,cupid,kepharoi,diembao,thosan';
try {
  const goc = await maychu(8472, { GOC_BO: 'soi,soi,dan,dan,dan', VAI: 'dan,dan,soi,dan,soi', LA_HQ, NHANH: 1.3 }), nam = await dienVien(tam, ra, 9520, goc, 'h-nam', 'lt'); await nam.go('#tenToi', 'Nam'); await nam.bam('[data-l=tao]'); await doi(() => nam.co('.maLon'), 'tạo'); const ma = await nam.chu('.maLon'); await nam.buoc(2); await nam.bam('[data-l=mode][data-x=hq]');
  const con = await Promise.all(TEN.slice(1).map((_, i) => dienVien(tam, ra, 9521 + i, goc, ['h-linh', 'h-ha', 'h-khoa', 'h-vy'][i], 'dt', ma))), [linh, ha, khoa, vy] = con, ds = [nam, ...con];
  for (const [i, c] of con.entries()) { await c.go('#tenToi', TEN[i + 1]); await c.bam('[data-l=vao]'); await doi(() => c.co('.maLon'), 'vào'); await c.bam('[data-l=xa][data-x="1"]'); await W(100); }
  await W(300); await nam.buoc(3); await nam.bam('[data-l=batdau]'); await doi(() => ha.co('.la'), 'chia'); await W(700); await Promise.all(ds.map(c => c.bat())); await W(300); await Promise.all(ds.map(async c => { c.moc('lat'); await c.bam('.la', 1500); })); await W(400); for (const c of ds) await c.bam('[data-l=san]');
  await doi(async () => await nam.pha() === 'ngay', 'ngày', 60000); ds.forEach(c => c.moc('ngay')); ke('ngày');
  const NOI = [[ha, 'Ủa sao vote tui??'], [linh, 'Lần này tin tui đi'], [nam, 'Ok tin Linh'], [khoa, 'Vote Hà!'], [ha, 'Khoan khoan khoan'], [khoa, '5 vote rồi kìa'], [linh, 'Tạm biệt Hà 👋']]; let k = 0;
  for (const [c, la, ai] of [[nam, 'Vote', 'Hà'], [linh, 'Vote', 'Hà'], [ha, 'Vote', 'Linh'], [khoa, 'Vote', 'Hà'], [vy, 'Vote', 'Linh'], [nam, 'Thị Trưởng', 'Hà'], [linh, 'Nhẫn Sói', 'Hà']]) {
    await doi(async () => { for (const x of ds) if (await x.co(':is(.phu,.mcanh) [data-l=hqtin]')) await x.bam(':is(.phu,.mcanh) [data-l=hqtin]'); return c.co('.mnhac.cua'); }, 'lượt ' + c.ten); await W(800); const n = c.ten.slice(2) + '-' + la.split(' ')[0]; c.moc('l-' + n);
    await c.bam(`([...document.querySelectorAll('.q')].find(e=>e.textContent.includes('${la}')))`); await W(500); await c.bam(c.nguoi(ai, '.gh')); await W(450); if (await c.co('[data-l=hqd]') && !(await c.co('[data-l=hqdanh]:not(:disabled)'))) { await c.bam('[data-l=hqd][data-x="1"]'); await W(350); }
    ds.forEach(x => x.moc('d-' + n)); if (!(await c.bam('[data-l=hqdanh]'))) throw new Error('không đánh được ' + n); ke(n); await W(900); const [x, s] = NOI[k++]; await x.noi(s); await x.js("document.body.classList.remove('mochat')"); await W(300);
  }
  ds.forEach(c => c.moc('du')); ke((await linh.chu('#man')).slice(0, 200)); await W(5500); ke((await linh.chu('#man')).slice(0, 160)); await Promise.all(ds.map(c => c.tat())); ke(ds.map(c => c.so.khung.length).join(' ') + ' khung'); await W(400);
} catch (e) { console.log('HQ HỎNG', e.message); process.exitCode = 1; await chupHet(tam); }
dong(); process.exit();
