// Quay một ván Nhiều Đêm thật theo kịch bản trailer: node trailer/quay-nd.mjs <thư mục tạm> <thư mục cảnh quay>
import { W, doi, dong, maychu, dienVien } from './dien.mjs';
const [, , tam, ra] = process.argv, t0 = Date.now(), ke = s => console.log(((Date.now() - t0) / 1000).toFixed(1), s);
// Ghế: Nam (chủ phòng, laptop), Linh Tiên Tri, Hà Sói, Khoa Sói, Vy Bảo Vệ, Tú Dân (chết đêm đầu), Mai Dân
const TEN = ['Nam', 'Linh', 'Hà', 'Khoa', 'Vy', 'Tú', 'Mai'], VAI = 'dan,tientri,soi,soi,baove,dan,dan';
try {
  const goc = await maychu(8471, { GOC_BO: 'soi,soi,tientri,baove,dan,dan,dan', VAI, NHANH: 1.7 }), nam = await dienVien(tam, ra, 9500, goc, 'nam', 'lt'); await nam.go('#tenToi', 'Nam'); await nam.bam('[data-l=tao]'); await doi(() => nam.co('.maLon'), 'tạo phòng'); const ma = await nam.chu('.maLon');
  const con = await Promise.all(TEN.slice(1).map((t, i) => dienVien(tam, ra, 9501 + i, goc, ['linh', 'ha', 'khoa', 'vy', 'tu', 'mai'][i], 'dt', ma))), [linh, ha, khoa, vy, tu, mai] = con, ds = [nam, ...con];
  await nam.bam('[data-l=mode][data-x=nd]'); await W(200); await nam.js("scrollTo(0,0)"); await Promise.all(ds.map(c => c.bat())); await W(400);
  for (const [i, c] of con.entries()) { await c.go('#tenToi', TEN[i + 1], c === linh ? 60 : 0); c.moc('vao'); await c.bam('[data-l=vao]'); await doi(() => c.co('.maLon'), 'vào phòng'); await W(c === linh ? 700 : 260); await c.bam('[data-l=xa][data-x="1"]'); }
  ke('đủ người'); await W(700); if (!(await nam.js("document.querySelector('[data-l=batdau]').disabled")) === false) throw new Error('chưa chia được');
  // Đêm đầu Sói đã cắn: bật công tắc trong phần luật
  for (let i = 0; i < 8 && !(await nam.co('[data-x=demDau][aria-checked=true]')); i++) { await nam.js("document.querySelector('[data-x=demDau][aria-checked=false]')?.click()"); await W(500); } if (!(await nam.co('[data-x=demDau][aria-checked=true]'))) throw new Error('không bật được đêm đầu có người chết');
  await nam.js('scrollTo(0,0)'); await W(300);
  nam.moc('chia'); await nam.bam('[data-l=batdau]'); await doi(() => linh.co('.la'), 'chia bài'); await Promise.all(ds.map(c => c.moc('xem'))); await W(900);
  await Promise.all(ds.map(async (c, i) => { await W([linh, ha].includes(c) ? 0 : i * 130); c.moc('lat'); await c.bam('.la', 2300); })); await W(300); ke(await linh.chu('#man')); for (const c of ds) c.bam('[data-l=san]'); 
  const da = new Set(), mot = async (k, f) => { if (!da.has(k)) { da.add(k); await f(); ke(k); } }, cau = c => c.chu('[data-k=ndnhac] .lon');
  await doi(async () => await linh.pha() === 'ndem', 'đêm'); ds.forEach(c => c.moc('dem')); ke('đêm');
  await doi(async () => /Bảo vệ/.test(await cau(vy)), 'bảo vệ'); await W(500); await vy.bam(vy.nguoi('Mai')); await W(400); await vy.bam('[data-l=ndlam]');
  await doi(async () => /Cắn/.test(await cau(ha)), 'sói thức'); ha.moc('soi'); khoa.moc('soi'); await W(1500); ha.moc('can'); await ha.bam(ha.nguoi('Tú')); await W(900); await khoa.bam(khoa.nguoi('Tú')); ke('cắn');
  await doi(async () => /Soi/.test(await cau(linh)), 'tiên tri thức'); linh.moc('soi'); await W(1400); linh.moc('chon'); await linh.bam(linh.nguoi('Hà')); await W(700); await linh.bam('[data-l=ndlam]'); linh.moc('ra'); await W(300); ke(await cau(linh));
  await doi(async () => await nam.pha() === 'nban', 'sáng'); ds.forEach(c => c.moc('sang')); ke('sáng'); await W(2600); ds.forEach(c => c.moc('cai')); await Promise.all(ds.map(c => c.bam('.phu [data-l=ndtin]'))); await W(500);
  for (const [c, s, n] of [[linh, 'Tui là Tiên Tri. Hà là Sói!', 1100], [ha, 'Xạo. Tui mới là Tiên Tri.', 1100], [nam, 'Ủa sao tới hai Tiên Tri?', 1000], [khoa, 'Tui tin Hà', 800], [mai, 'Linh run kìa', 800], [linh, 'Tui soi thiệt mà!!!', 800], [ha, 'Sói nào chẳng nói vậy', 750], [khoa, 'Treo Linh', 500], [mai, 'Treo!', 400], [linh, 'KHÔNG PHẢI TUI', 900]]) { const dau = s.startsWith('Tui là Tiên') || s.startsWith('Xạo'); if (dau) c.moc('go'); await c.noi(s, dau ? 45 : 0); if (dau) c.moc('gui'); await W(n); }
  ke('cãi xong'); await Promise.all(ds.map(c => c.bam('[data-l=san]'))); await W(700); for (let i = 0; i < 4 && await nam.pha() === 'nban'; i++) { await nam.bam('[data-l=bophieu]'); await W(350); }
  await doi(async () => await nam.pha() === 'nphieu', 'bỏ phiếu'); ds.forEach(c => c.moc('ba')); ke('ba hai một'); await doi(async () => await nam.co('.ng.duoc'), 'chỉ'); ds.forEach(c => c.moc('chi')); await W(350);
  for (const c of [ha, khoa, mai, nam, vy]) { await c.bam(c.nguoi('Linh')); await W(230); } await linh.bam(linh.nguoi('Hà')); ke('chỉ xong');
  await doi(async () => await linh.pha() === 'nbien', 'biện hộ'); ds.forEach(c => c.moc('bien')); await W(1300); await linh.noi('Mai nhớ treo Hà…'); await W(1500); await linh.bam('[data-l=san]');
  await doi(async () => await nam.pha() === 'nxu', 'xử'); ds.forEach(c => c.moc('xu')); await W(700); for (const c of [ha, khoa, mai, vy, nam]) { c.moc('treo'); await c.bam('[data-l=ndxu][data-x="1"]'); await W(330); } ke('treo');
  await doi(async () => await nam.pha() !== 'nxu', 'sau xử'); ds.forEach(c => c.moc('chet')); ke('chết: ' + (await nam.chu('#man')).slice(0, 160)); await W(1200);
  await doi(async () => { for (const c of ds) if (await c.co('.phu [data-l=ndtin]')) await c.bam('.phu [data-l=ndtin]'); if (/Bảo vệ/.test(await cau(vy)) && await vy.co('.ng.duoc')) await mot('bao2', async () => { await vy.bam(vy.nguoi('Nam')); await W(200); await vy.bam('[data-l=ndlam]'); }); if (/Cắn/.test(await cau(ha)) && !da.has('can2')) { ha.moc('soi2'); await W(900); await mot('can2', async () => { ha.moc('can2'); await ha.bam(ha.nguoi('Mai')); await W(350); await khoa.bam(khoa.nguoi('Mai')); }); } return await nam.pha() === 'ket'; }, 'hết ván', 60000);
  ds.forEach(c => c.moc('ket')); ke((await nam.chu('#man')).slice(0, 140)); await W(3500); await Promise.all(ds.map(c => c.tat())); for (const c of ds) ke(`${c.ten}: ${c.so.khung.length} khung, ${((c.so.khung.at(-1) - c.so.khung[0]) / 1000).toFixed(0)} giây`); await W(400);
} catch (e) { console.log('HỎNG', e.message); process.exitCode = 1; }
dong(); process.exit();
