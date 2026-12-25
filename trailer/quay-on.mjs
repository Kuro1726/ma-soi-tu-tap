// Quay một ván One Night thật: Linh ăn trộm lá Ma Sói của Hà, cả bàn chỉ nhầm Hà. node trailer/quay-on.mjs <thư mục tạm> <thư mục cảnh quay>
import { W, doi, dong, maychu, dienVien } from './dien.mjs';
const [, , tam, ra] = process.argv, t0 = Date.now(), ke = s => console.log('ON', ((Date.now() - t0) / 1000).toFixed(1), s), TEN = ['Nam', 'Linh', 'Hà', 'Khoa', 'Vy'];
try {
  const goc = await maychu(8473, { GOC_BO: 'soi,soi,tientri,trom,gayroi,dan,dan,dan', VAI: 'dan,trom,soi,tientri,gayroi,soi,dan,dan', NHANH: 1.7 }), nam = await dienVien(tam, ra, 9540, goc, 'o-nam', 'lt'); await nam.go('#tenToi', 'Nam'); await nam.bam('[data-l=tao]'); await doi(() => nam.co('.maLon'), 'tạo'); const ma = await nam.chu('.maLon');
  const con = await Promise.all(TEN.slice(1).map((_, i) => dienVien(tam, ra, 9541 + i, goc, ['o-linh', 'o-ha', 'o-khoa', 'o-vy'][i], 'dt', ma))), [linh, ha, khoa, vy] = con, ds = [nam, ...con]; await Promise.all(ds.map(c => c.bat()));
  for (const [i, c] of con.entries()) { await c.go('#tenToi', TEN[i + 1], c === linh ? 90 : 0); c.moc('vao'); await c.bam('[data-l=vao]'); await doi(() => c.co('.maLon'), 'vào'); await W(350); await c.bam('[data-l=xa][data-x="1"]'); }
  await W(900); nam.moc('chia'); await nam.bam('[data-l=batdau]'); await doi(() => linh.co('.la'), 'chia'); await W(900); await Promise.all(ds.map(async c => { c.moc('lat'); await c.bam('.la', 1700); })); await W(700); for (const c of ds) await c.bam('[data-l=san]');
  const hoi = c => c.chu('.tinden .lon'), viec = async (c, re, ds2, ten) => { await doi(async () => re.test(await hoi(c)), ten, 60000); c.moc('goi'); await W(1100); for (const x of ds2) { c.moc('chon'); await c.bam(x.startsWith('.') ? x : c.nguoi(x, '.ghe')); await W(500); } c.moc('lam'); await c.bam('[data-l=lam]'); await W(250); ke(ten + ': ' + await c.chu('.tinden')); };
  await doi(async () => await linh.pha() === 'dem', 'đêm'); ds.forEach(c => c.moc('dem')); ke('đêm');
  await viec(ha, /Xem 1 lá giữa/, ['.ghe.duoc'], 'Sói'); await viec(khoa, /Xem 1 người/, ['Hà'], 'Tiên Tri'); await viec(linh, /đổi lá/, ['Hà'], 'Kẻ Trộm'); await viec(vy, /Tráo/, ['Nam', 'Khoa'], 'Kẻ Gây Rối');
  await doi(async () => await nam.pha() === 'ban', 'sáng', 60000); ds.forEach(c => c.moc('ban')); ke('sáng'); await W(1000);
  for (const [c, s, n, g] of [[khoa, 'Tui Tiên Tri. Hà là Sói!', 900], [linh, 'Chuẩn. Tui cũng nghi Hà', 1000, 50], [ha, 'Ai đổi bài tui rồi!', 900], [linh, 'Sói nào chẳng nói vậy 😌', 1100, 40], [nam, 'Chỉ Hà nha', 700], [vy, 'Ok Hà', 700]]) { if (g) c.moc('go'); await c.noi(s, g || 0); if (g) c.moc('gui'); await W(n); }
  nam.moc('phieu'); await nam.bam('[data-l=bophieu]'); await W(300); await nam.bam('[data-l=bophieu]'); await doi(async () => await linh.pha() === 'phieu', '321'); ds.forEach(c => c.moc('ba')); await doi(() => linh.co('.ghe.duoc'), 'chỉ'); ds.forEach(c => c.moc('chi')); await W(400);
  for (const c of [linh, khoa, nam, vy]) { c.moc('chi1'); await c.bam(c.nguoi('Hà', '.ghe')); await W(260); } await ha.bam(ha.nguoi('Linh', '.ghe')); await doi(() => nam.co('.mui'), 'kết quả'); ds.forEach(c => c.moc('ket')); ke((await linh.chu('#man')).slice(0, 150)); await W(4200);
  await Promise.all(ds.map(c => c.tat())); ke(ds.map(c => c.so.khung.length).join(' ') + ' khung'); await W(400);
} catch (e) { console.log('ON HỎNG', e.message); process.exitCode = 1; }
dong(); process.exit();
