// Thử trang giới thiệu: node test/manhinh-landing.mjs <thư mục ảnh> 0 [cao] (RONG=1280 cho máy tính, GOC=https://... cho bản trên mạng). Chạy tools/dua-landing.mjs trước.
import { W, trang, doi, dong, loi } from './dienthoai.mjs';
let ma = 0;
try {
  const c = await trang(1), goc = await c.js('location.origin');
  await c.g('Page.navigate', { url: goc + '/gioi-thieu' }); await doi(() => c.js("document.readyState==='complete'&&!!document.getElementById('day')?.children.length"), 'trang mở', 20000); await W(900);
  await c.chup('1-dau'); if (await c.rong() > await c.js('innerWidth')) throw new Error('trang tràn ngang');
  await c.js("document.documentElement.style.scrollBehavior='auto'");
  // Con trỏ riêng: đúng hình ở từng chỗ, ảnh tải được.
  for (const [s, ten] of [['html', 'nanh'], ['h1', 'nanh'], ['.nut', 'chan'], ['.tab button', 'chan'], ['#phat', 'chan'], ['#lat', 'nham']]) { const t = await c.js(`getComputedStyle(document.querySelector('${s}')).cursor`); if (!t.includes(`tro-${ten}.png`)) throw new Error(`con trỏ ở ${s}: ${t}`); }
  if ((await c.js("Promise.all(['nanh','chan','nham','mo'].flatMap(t=>[`anh/tro-${t}.png`,`anh/tro-${t}-2x.png`]).map(u=>fetch(u).then(r=>r.ok)))")).includes(false)) throw new Error('thiếu ảnh con trỏ');
  await c.giu('#lat', async () => { if (!(await c.js("getComputedStyle(document.getElementById('lat')).cursor")).includes('tro-mo.png')) throw new Error('giữ lá mà mắt chưa mở'); });
  for (const [b, so] of [['on', 12], ['db', 11], ['nd', 0], ['hq', 25]]) {
    await c.bam(`[data-b=${b}]`); if (await c.js("document.querySelectorAll('#day figure').length") !== 4) throw new Error('lúc đầu phải chỉ bày bốn lá'); if (await c.js("[...document.querySelectorAll('#day .chu-la')].filter(x=>x.textContent.trim().length>7).length") !== 4) throw new Error(`mục ${b}: có lá thiếu chức năng`); await W(500); await c.js("document.getElementById('labai').scrollIntoView()"); await c.chup('2-' + b + '-gon'); await c.bam('#xemHet'); await c.js("document.querySelectorAll('#day img').forEach(i=>i.loading='eager')");
    await doi(() => c.js("[...document.querySelectorAll('#day img')].every(i=>i.complete)"), 'tải lá ' + b, 15000);
    const [n, hong, ten] = await c.js("(()=>{const i=[...document.querySelectorAll('#day img')];return [i.length,i.filter(x=>!x.naturalWidth).length,[...document.querySelectorAll('#day b')].map(x=>x.textContent)]})()");
    if (hong || (so && n !== so)) throw new Error(`mục ${b}: ${n} lá, ${hong} lá hỏng hình`);
    if (b === 'nd' && ten.some(t => ['Sói Đầu Đàn', 'Lính Gác', 'Người Gác Kho'].includes(t))) throw new Error('lá Daybreak lẫn vào Nhiều Đêm');
    console.log(b, n, 'lá'); await W(200); await c.chup('2-' + b);
  }
  // Ván đoán Sói: đoán sai, đoán lại, đoán đúng.
  for (const [ai, chu] of [['nam', 'Sói thắng'], ['ha', 'Đúng rồi']]) {
    await c.bam(`[data-ai=${ai}]`); await doi(() => c.js(`document.getElementById('kqDoan').textContent.includes('${chu}')`), 'kết quả đoán ' + ai, 6000);
    if (await c.js("document.querySelectorAll('#ban3 .mo').length") !== 3) throw new Error('chưa lật đủ ba lá'); await W(900); await c.chup('5-doan-' + ai); await c.bam('#doanLai'); await W(500); if (await c.co('#ban3 .mo')) throw new Error('đoán lại mà lá chưa úp');
  }
  await c.bam('#day figure .la'); await doi(() => c.js("!!document.querySelector('dialog[open]')"), 'lá phóng to', 4000); await c.js("document.querySelector('dialog[open]').close()");
  await c.js("document.querySelector('.che').scrollIntoView({block:'center'})"); await W(1200); await c.chup('3-onenight');
  await c.js("document.getElementById('trailer').scrollIntoView()"); await c.bam('#phat'); await doi(() => c.js("document.getElementById('phim').currentTime>0.5"), 'trailer chạy', 20000);
  await c.js("document.getElementById('phim').currentTime=30"); await doi(() => c.js("document.getElementById('phim').currentTime>30.2"), 'tua trailer', 15000); await c.chup('4-trailer');
  const hong = await c.js("[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)"); if (hong.length) throw new Error('hình hỏng: ' + hong); if (loi.length) throw new Error(loi.join('; '));
  console.log('Đạt');
} catch (e) { console.log('HỎNG:', e.message); ma = 1; }
dong(); process.exit(ma);
