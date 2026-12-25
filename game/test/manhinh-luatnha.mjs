// Mục "Luật nhà" ở phòng chờ: mở, bấm từng luật, máy khách thấy theo mà không bấm được, rồi chia bài được. Ván dùng đúng luật đã chọn thì kiểm ở hanhquyet.mjs và nhieudem.mjs.
// node test/manhinh-luatnha.mjs <thư mục ảnh> 7
import assert from 'node:assert/strict';
import { buoc, W, soMay, loi, t0, trang, doi, dong } from './dienthoai.mjs';
let hong = null;
try {
  const a = await trang(1); await a.go('#tenToi', 'An'); await a.bam('[data-l=tao]'); await doi(() => a.co('.maLon'), 'tạo phòng');
  const ma = await a.js("document.querySelector('.maLon').textContent"), b = await trang(2, '#' + ma); await b.go('#tenToi', 'Bình'); await b.bam('[data-l=vao]'); await doi(() => b.co('.maLon'), 'vào phòng');
  for (let i = 0; i < soMay; i++) { await a.bam('[data-l=may]'); await W(90); }
  const chu = c => c.js("document.querySelector('.luatnha .dauNha span').textContent"), tat = (c, k) => c.js(`document.querySelector('.luatnha [data-x="${k}"]')?.getAttribute('aria-checked')`);
  const thu = async (mode, nut, ds, doiSo) => {
    await buoc(a, 2); await a.bam(`[data-l=mode][data-x=${mode}]`); for (const c of [a, b]) await buoc(c, 3); for (const c of [a, b]) await doi(() => c.co(`[data-l=${nut}]`), 'mục luật nhà'); assert.equal(await chu(a), 'Theo mặc định'); assert(!(await a.co('.luatnha .congtac')), 'phải đóng sẵn'); await a.js("document.querySelector('.luatnha').scrollIntoView({block:'center'})"); await W(250); await a.chup(mode + '-1-dong');
    await a.bam(`[data-l=${nut}]`); await b.bam(`[data-l=${nut}]`); for (const c of [a, b]) await doi(() => c.co('.luatnha .congtac'), 'mở mục'); const dau = {}; for (const k of ds) dau[k] = await tat(a, k);
    await a.js("document.querySelector('.luatnha').scrollIntoView({block:'center'})"); await W(250); await a.chup(mode + '-2-mo');
    for (const k of ds) { await a.bam(`.luatnha [data-x="${k}"]`); await doi(async () => await tat(b, k) !== dau[k], 'máy khách thấy luật ' + k, 4000); assert(await a.co('.luatnha .congtac'), 'bấm xong mục bị đóng lại'); }
    if (mode === 'hq') { await a.bam('.luatnha [data-x="hoaVote:chet"]'); await doi(() => b.co('.luatnha [data-x="hoaVote:chet"][aria-pressed=true]'), 'hòa vote'); }
    assert.equal(await chu(b), `Đã đổi ${doiSo} luật`); assert.equal(await b.js("[...document.querySelectorAll('.luatnha .congtac button,.luatnha .the button')].filter(x=>!x.disabled).length"), 0, 'máy khách bấm được luật');
    await a.js("document.querySelector('.luatnha').scrollIntoView({block:'center'})"); await W(250); await a.chup(mode + '-3-doi'); assert((await a.rong()) <= 390, 'tràn ngang');
    assert.deepEqual(await a.js("[...document.querySelectorAll('.luatnha button')].filter(x=>x.scrollWidth>x.clientWidth+1).map(x=>x.textContent+' '+x.scrollWidth+'>'+x.clientWidth)"), []);
  };
  await thu('nd', 'ndnha', ['soiNhieu', 'tuCuu', 'maThay'], 3); await thu('hq', 'hqnha', ['qtHoa', 'bcBu', 'lqBu', 'tpMinh', 'danhHo'], 6);
  await a.js('scrollTo(0,0)'); await buoc(a, 3); await a.bam('[data-l=batdau]'); await doi(() => b.co('.la'), 'chia bài');
} catch (e) { hong = e; }
dong(); console.log(hong ? 'HỎNG: ' + hong.stack.slice(0, 600) : 'Đạt', '| lỗi trang:', loi.length ? loi : 'không', '|', Math.round((Date.now() - t0) / 1000) + 's'); process.exit(hong || loi.length ? 1 : 0);
