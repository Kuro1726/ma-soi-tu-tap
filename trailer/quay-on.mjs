// Quay một ván One Night thật: Linh trộm trúng lá Ma Sói của Khoa, nói dối là Dân, cả bàn chỉ nhầm Khoa. node trailer/quay-on.mjs <thư mục tạm> <thư mục cảnh quay>
import { W, doi, dong, maychu, dienVien, chupHet } from './dien.mjs';
const [, , tam, ra] = process.argv, t0 = Date.now(), ke = s => console.log('ON', ((Date.now() - t0) / 1000).toFixed(1), s), TEN = ['Nam', 'Linh', 'Hà', 'Khoa', 'Vy'];
try {
  const goc = await maychu(8473, { GOC_BO: 'soi,soi,tientri,trom,gayroi,dan,dan,dan', VAI: 'dan,trom,tientri,soi,gayroi,soi,dan,dan', NHANH: 1.7 }), nam = await dienVien(tam, ra, 9540, goc, 'o-nam', 'lt'); await nam.go('#tenToi', 'Nam'); await nam.bam('[data-l=tao]'); await doi(() => nam.co('.maLon'), 'tạo'); const ma = await nam.chu('.maLon');
  const con = await Promise.all(TEN.slice(1).map((_, i) => dienVien(tam, ra, 9541 + i, goc, ['o-linh', 'o-ha', 'o-khoa', 'o-vy'][i], 'dt', ma))), [linh, ha, khoa, vy] = con, ds = [nam, ...con]; await Promise.all(ds.map(c => c.bat()));
  for (const [i, c] of con.entries()) { await c.go('#tenToi', TEN[i + 1], c === linh ? 90 : 0); c.moc('vao'); await c.bam('[data-l=vao]'); await doi(() => c.co('.maLon'), 'vào'); await W(350); await c.bam('[data-l=xa][data-x="1"]'); }
  await nam.buoc(2); await W(700); await nam.buoc(3); await W(1500); nam.moc('chia'); await nam.bam('[data-l=batdau]'); await doi(() => linh.co('.la'), 'chia'); await W(3500); await Promise.all(ds.map(async c => { c.moc('lat'); await c.bam('.la', 1700); })); await W(700); for (const c of ds) await c.bam('[data-l=san]');
  const hoi = c => c.chu('.mnhac .lon'), viec = async (c, re, ds2, ten) => { await doi(async () => re.test(await hoi(c)), ten, 60000); c.moc('goi'); await W(1100); for (const x of ds2) { c.moc('chon'); await c.bam(x.startsWith('.') ? x : c.nguoi(x)); await W(500); } c.moc('lam'); await c.bam('[data-l=lam]'); await W(250); ke(ten + ': ' + await c.chu('.mnhac')); };
  await doi(async () => await linh.pha() === 'dem', 'đêm'); ds.forEach(c => c.moc('dem')); ke('đêm');
  await viec(khoa, /Xem lá giữa/, ['.mgiua .mng.duoc'], 'Sói'); await viec(ha, /Soi ai/, ['Nam'], 'Tiên Tri'); await viec(linh, /Trộm lá/, ['Khoa'], 'Kẻ Trộm'); await viec(vy, /Tráo lá/, ['Nam', 'Hà'], 'Kẻ Gây Rối');
  await doi(async () => await nam.pha() === 'ban', 'sáng', 60000); ds.forEach(c => c.moc('ban')); ke('sáng'); await W(1000); await linh.nhan('dan');
  for (const [c, s, n, g] of [[nam, 'Ai là Sói?', 900], [linh, 'Tui là Dân mà!', 1500, 70], [ha, 'Tui tin Linh', 1200], [vy, 'Vậy chỉ Khoa', 1200]]) { if (g) c.moc('go'); await c.noi(s, g || 0); if (g) c.moc('gui'); await W(n); }
  nam.moc('phieu'); for (const c of ds) await c.bam('[data-l=san]'); await doi(async () => await linh.pha() === 'phieu', '321'); ds.forEach(c => c.moc('ba')); await doi(() => linh.co('.mng.duoc'), 'chỉ'); ds.forEach(c => c.moc('chi')); await W(400);
  for (const c of [linh, ha, nam, vy]) { c.moc('chi1'); await c.bam(c.nguoi('Khoa')); await W(260); } await khoa.bam(khoa.nguoi('Linh')); await doi(() => nam.co('[data-pha=ket] .mban'), 'kết quả'); ds.forEach(c => c.moc('ket')); ke((await linh.chu('#man')).slice(0, 150)); await W(4200);
  await Promise.all(ds.map(c => c.tat())); ke(ds.map(c => c.so.khung.length).join(' ') + ' khung'); await W(400);
} catch (e) { console.log('ON HỎNG', e.message); process.exitCode = 1; await chupHet(tam); }
dong(); process.exit();
