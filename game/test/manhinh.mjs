// Ba điện thoại giả cùng chơi trọn một ván bằng cách bấm thật trên màn hình, thêm người máy cho đủ bàn.
// node test/manhinh.mjs <thư mục ảnh> [số người máy]
import fs from 'node:fs';
import { MAU, buoc, ra, soMay, CAO, RONG, W, sv, loi, t0, trang, doi, dong } from './dienthoai.mjs';
let hong = null;
try {
  const a = await trang(1); await a.go('#tenToi', 'An'); await a.chup('01-vao'); await a.bam('[data-l=tao]'); await doi(() => a.co('.maLon'), 'tạo phòng');
  const ma = await a.js(`document.querySelector('.maLon').textContent`), ds = [a];
  for (const [k, t] of [[2, 'Bình'], [3, '<b>Chi</b>']]) { const c = await trang(k, '#' + ma); await c.go('#tenToi', t); await c.bam('[data-l=vao]'); await doi(() => c.co('.maLon'), 'vào phòng'); ds.push(c); }
  const NGOI = !!process.env.NGOI; // NGOI=1: cả nhóm ngồi cùng bàn, không có chat
  if (!NGOI) await ds[2].bam('[data-l=xa][data-x="1"]'); for (let i = 0; i < soMay; i++) { await a.bam('[data-l=may]'); await W(100); }
  await W(200); await a.js('scrollTo(0,0)'); await a.chup('02-phong'); await buoc(a, 2); await a.bam('[data-l=cachchoi]'); await W(150); if (!(await a.co('#xemla[open] .cach li'))) throw new Error('không mở được cách chơi'); await a.chup('02-cach'); await a.bam('#xemla button'); await buoc(a, 1); await a.bam('[data-l=qr]'); await W(150); if (!(await a.js("document.querySelector('#xemla[open] .qr svg path').getAttribute('d').length>500"))) throw new Error('không hiện mã QR'); await a.chup('02-qr'); await a.bam('#xemla button'); for (const c of ds) await buoc(c, 2); {
    const dem = () => a.js("document.getElementById('boDem').textContent"), bat = async () => { await buoc(a, 3); const r = await a.js("document.querySelector('[data-l=batdau]').disabled"); await buoc(a, 2); return r; }, day = 6 + soMay;
    const o = (v, k = 0) => `.luoi [data-x=${v}][data-thu="${k}"]`, sang = async (v, k, m = a) => await m.js(`document.querySelector(${JSON.stringify(o(v, k))}).getAttribute('aria-pressed')`) === 'true';
    await a.js("document.querySelector('.bobai').scrollIntoView()"); await a.chup('03-bo');
    const tran = await a.js("[...document.querySelectorAll('.luoi span')].filter(s=>{const r=document.createRange();r.selectNodeContents(s);const c=r.getBoundingClientRect(),o=s.parentNode.getBoundingClientRect();return c.width>o.width+.5||c.top<o.top}).map(s=>s.textContent)"); if (tran.length) throw new Error('tên vai tràn ô: ' + tran);
    if (await dem() !== `${day}/${day} lá` || await bat()) throw new Error('bộ gợi ý không đủ lá: ' + await dem());
    await a.bam(o('trom')); await W(process.env.GOC ? 1500 : 200); if (await sang('trom', 0) || !(await bat()) || await dem() !== `${day - 1}/${day} lá`) throw new Error('bỏ lá không ăn');
    if (await sang('trom', 0, ds[1])) throw new Error('máy khác không thấy đổi bài');
    await a.js("window.__o=document.querySelector('.luoi .o')"); const kin = await sang('hoikin', 0); const tk0 = Date.now(); await a.bam(o('hoikin', 1)); await doi(async () => await sang('hoikin', 0) !== kin && await sang('hoikin', 1) !== kin, 'Hội Kín phải bật tắt cả đôi', 4000); if (process.env.GOC) console.log(`Bấm lá tới lúc đổi: ${Date.now() - tk0} ms`); await a.chup('03b-bo');
    await ds[1].bam(o('say')); await W(200); if (!(await ds[1].js("document.getElementById('boNoi').textContent")).startsWith('Kẻ Say')) throw new Error('khách không đọc được vai'); await ds[1].chup('03c-khach');
    if (!(await a.js("window.__o===document.querySelector('.luoi .o')"))) throw new Error('lưới bị vẽ lại');
    await a.bam('#boGoiY'); await W(process.env.GOC ? 1500 : 200); if (await bat()) throw new Error('bộ gợi ý không trả lại đủ lá');
    if (process.env.DB) { // DB=1: bật Daybreak; DB=<bộ>: chọn thêm một bộ dựng sẵn; DB=a,b,c: bộ bài tự chọn, vai còn thiếu là Dân
      await a.bam('[data-l=db]'); await doi(() => ds[1].co('.luoi [data-x=soidau]'), 'máy khác thấy Daybreak'); if (await bat()) throw new Error('bộ gợi ý Daybreak thiếu lá: ' + await dem());
      if (process.env.DB !== '1' && !process.env.DB.includes(',')) { await a.bam(`[data-l=kb][data-x=${process.env.DB}]`); await W(200); if (await bat()) throw new Error('bộ dựng sẵn thiếu lá'); }
      if (process.env.DB.includes(',')) { const can = process.env.DB.split(','), so = {}; for (const c of await a.js("[...document.querySelectorAll('.luoi .o')].map((e,i)=>[i,e.dataset.x,e.getAttribute('aria-pressed')==='true'])")) { so[c[1]] = (so[c[1]] || 0) + 1; if (c[2] && !can.includes(c[1]) ) { await a.js(`document.querySelectorAll('.luoi .o')[${c[0]}].click()`); await W(120); } }
        for (const v of can) if (!(await a.js(`!!document.querySelector('.luoi [data-x=${v}][aria-pressed=true]')`))) { await a.js(`document.querySelector('.luoi [data-x=${v}]').click()`); await W(120); } await W(200); if (await bat()) throw new Error('bộ tự chọn không đủ lá: ' + await dem()); }
      const tran2 = await a.js("[...document.querySelectorAll('.luoi span')].filter(s=>{const r=document.createRange();r.selectNodeContents(s);const c=r.getBoundingClientRect(),o=s.parentNode.getBoundingClientRect();return c.width>o.width+.5||c.top<o.top}).map(s=>s.textContent)"); if (tran2.length) throw new Error('tên vai tràn ô: ' + tran2);
      const nut2 = await a.js("[...document.querySelectorAll('.morong button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)"); if (nut2.length) throw new Error('chữ tràn nút: ' + nut2);
      await a.js("document.querySelector('.morong').scrollIntoView()"); await W(900); await a.chup('03d-daybreak'); await a.js("scrollBy(0,innerHeight*.8)"); await W(200); await a.chup('03e-daybreak'); await a.js('scrollTo(0,0)');
    }
  } await buoc(a, 3); await a.bam('[data-l=batdau]');
  await doi(() => ds[2].co('.la'), 'chia bài'); await a.chup('04-up');
  for (const c of ds) { await c.giu('.la', () => c === a ? c.chup('05-xem') : null); await W(80); if (!(await c.bam('[data-l=san]'))) throw new Error('không bấm được "đã nhớ bài"'); }
  await doi(async () => /nhắm mắt/.test(await a.chu()), 'vào đêm'); await doi(() => a.js("(e=>!!e&&getComputedStyle(e).opacity>.9)(document.querySelector('#man .dem'))"), 'chữ ban đêm hiện rõ'); await a.chup('06-dem');
  let viec = 0; const daChup = new Set(), bang = new Set();
  await doi(async () => {
    for (const c of ds) {
      if (await c.co('[data-l=dich]')) { if (!daChup.has('dich')) { daChup.add('dich'); await c.chup('07-viec-dich'); } if (viec % 2) await c.bam('[data-l=dich]'); else await c.bam('[data-l=dich][data-x="-1"]'); viec++; await W(150); continue; }
      const x = await c.co('[data-l=lam]'); if (!x) continue;
      const hoi = await c.js(`document.querySelector('.tinden .lon').textContent`), hai = /hai người/.test(hoi);
      const duoi = await c.js(`document.querySelector('[data-l=lam]').getBoundingClientRect().bottom`); if (duoi > CAO) throw new Error('nút xác nhận nằm ngoài màn hình');
      if (!daChup.has(hoi)) { daChup.add(hoi); await c.chup('07-viec-' + daChup.size); }
      const thap = await c.js("Math.min(...[...document.querySelectorAll('.ghe img')].map(e=>e.offsetHeight))"); if (thap < 40) throw new Error(`ô lá bị xẹp còn ${thap}px, bấm không trúng: ${hoi}`);
      await c.bam(/hai lá giữa/.test(hoi) ? '.ghe.duoc[data-x^=n]' : '.ghe.duoc'); if (hai) await c.bam('.ghe.duoc:not(.dachon)');
      await W(60); if (!(await c.bam('[data-l=lam]')) && await c.co('[data-l=lam]')) throw new Error('chọn rồi mà không xác nhận được: ' + hoi); { viec++; await W(150); await doi(async () => !(await c.co('[data-l=lam]:not(:disabled)')), 'làm xong mà lá cũ vẫn đang chọn: ' + hoi, 6000); if (daChup.size < 4 || process.env.DB) await c.chup('08-xong-' + viec); }
    }
    bang.add(await a.canh()); return ds[2].js("document.body.dataset.pha==='ban'&&!!document.getElementById('gio')");
  }, 'hết đêm', sv ? 90000 : 300000);
  await W(700); await a.chup('09-ban');
  const camAi = []; for (const c of ds) if (await c.js(`document.getElementById('chu').disabled`)) camAi.push(c); if (camAi.length > 1 || camAi.length && !process.env.DB) throw new Error('khóa chat nhầm người'); // trúng Bùa Câm
  if (camAi.length && !NGOI) { console.log('Có người trúng Bùa Câm: chat của họ bị khóa, bỏ qua phần thử chat'); await camAi[0].chup('09-cam'); }
  if (NGOI) { if (await a.js(`!document.getElementById('chat').hidden`)) throw new Error('không ai ở xa mà vẫn có chat'); await a.bam('[data-l=mothe]'); await W(150); await a.bam('[data-l=the]'); await W(250); await a.chup('09-ngoi'); const n = await a.js(`[...document.querySelectorAll('.ghe,[data-k=nutban] button')].filter(e=>{const r=e.getBoundingClientRect();return r.top<0||r.bottom>innerHeight}).length`); if (n) throw new Error('bàn không vừa màn hình'); }
  else if (!camAi.length) { await ds[2].go('#chu', 'Tôi <i>không</i> phải Sói'); await ds[2].bam('#gui button:not(#mic)'); await a.bam('[data-l=mothe]'); await W(150); await a.chup('10-nhanla'); await a.bam('[data-l=the]'); await W(250);
  for (const c of ds) { const h = await c.js(`(()=>{const v=[...document.querySelectorAll('.cho,#chu,#gui button:not(#mic),[data-k=nutban] button,#dau button')].filter(e=>{const r=e.getBoundingClientRect();return r.top<0||r.bottom>innerHeight||r.left<0||r.right>innerWidth}).map(e=>e.className||e.id||e.textContent);const t=document.getElementById('tin').clientHeight;return {v,t,n:document.querySelectorAll('.cho').length}})()`); if (h.v.length || h.n !== 3 + soMay) await c.chup('loi-ban'); if (h.v.length || h.n !== 3 + soMay) throw new Error('ban ngày có phần nằm ngoài màn hình: ' + JSON.stringify(h)); if (c === a) console.log(`Khung tin nhắn cao ${h.t}px trên màn hình cao ${CAO}`); }
  for (let i = 0; i < 36; i++) { await ds[1 + i % 2].go('#chu', ['Tôi là Tiên Tri, thật đấy', 'Thế xem lá ai?', 'Xem An, là Dân'][i % 3]); await ds[1 + i % 2].bam('#gui button:not(#mic)'); }
  await W(250); await a.chup('09b-chat'); await ds[2].bam('#chu'); await ds[2].g('Emulation.setDeviceMetricsOverride', { width: RONG, height: Math.round(CAO * .55), deviceScaleFactor: 1, mobile: true }); await W(250); await ds[2].chup('09c-banphim');
  { const r = await ds[2].js(`[document.getElementById('chu').getBoundingClientRect().bottom<=innerHeight,document.getElementById('tin').clientHeight,document.body.classList.contains('dango')]`); if (!r[0] || r[1] < 90 || !r[2]) throw new Error('bàn phím che chat: ' + r); }
  await ds[2].g('Emulation.setDeviceMetricsOverride', { width: RONG, height: CAO, deviceScaleFactor: 1, mobile: true });
  if (!(await a.js(`document.getElementById('tin').textContent`)).includes('Tôi <i>không</i> phải Sói')) throw new Error('chat không tới');
    await a.go('#chu', 'Tôi nhận là Sói đấy'); await a.bam('#gui button:not(#mic)'); try { await doi(() => ds[2].co('#tin p:last-child .nhanla'), 'thẻ nhận vai trong chat', 5000); } catch (e) { await ds[2].chup('loi-chat'); console.log('chat máy 3:', (await ds[2].js("[...document.querySelectorAll('#tin p')].slice(-3).map(p=>p.innerText).join(' | ')")), '· máy 1:', await a.js("[...document.querySelectorAll('#tin p')].slice(-2).map(p=>p.innerText).join(' | ')+' · ô chữ: '+document.getElementById('chu').value")); throw e; }
    for (const c of ds) if (await c.js(`(()=>{const t=document.getElementById('tin');return t.scrollHeight-t.scrollTop-t.clientHeight})()`) > 3) throw new Error('chat không đứng ở tin cuối, máy ' + c.k);
    if (MAU) { await ds[2].bam('#tin'); await W(300); } /* khung chat kiểu mới gập lại, chạm để mở */ await ds[2].js(`document.getElementById('tin').scrollTop=0`); await W(150); await a.go('#chu', 'Tin mới'); await a.bam('#gui button:not(#mic)'); await W(300); await ds[2].chup('09d-tinmoi'); if (!(await ds[2].js(`!document.getElementById('tinmoi').hidden&&document.getElementById('tin').scrollTop<30`))) throw new Error('đang đọc tin cũ bị giật xuống');
  }
  await a.giu('.nho2', () => a.chup('10-nho')); if (MAU) { await a.bam('[data-l=mgio]'); await W(150); } await a.bam('[data-l=bophieu]'); await W(200); if (await a.js('document.body.dataset.pha') !== 'ban') throw new Error('một lần bấm đã bỏ phiếu'); await a.bam('[data-l=bophieu]'); await W(700); await a.chup('12-321'); await doi(() => a.co('.ghe.duoc'), 'mở phiếu'); await a.chup('13-phieu');
  for (const c of ds) await c.bam('.ghe.duoc'); await doi(() => a.co('.mui'), 'kết quả'); await W(900); await a.js('scrollTo(0,0)'); await a.chup('14-keta'); await W(2600); await a.chup('14-ket'); await a.js('scrollTo(0,700)'); await a.chup('15-ke');
  for (const c of ds) if (await c.rong() > RONG) throw new Error('tràn ngang máy ' + c.k);
  const t = await a.js('__t'), tc = await ds[1].js('__t'); if (tc.length) throw new Error('máy không làm loa mà phát tiếng: ' + tc);
  console.log('Tiếng đã phát:', t.join(' '));
  if (fs.existsSync(new URL('../public/tieng/nen-ngay.mp3', import.meta.url))) for (const f of ['nen-cho', 'nen-dem', 'nen-ngay', 'nen-phieu']) if (!t.includes(f + '.mp3')) throw new Error('thiếu nhạc ' + f);
  if (t.filter(f => f === 'nen-dem.mp3').length > 1) throw new Error('nhạc đêm bị phát lại từ đầu');
  const cu = await a.chu(); await a.js('window.__cu=1'); await a.g('Page.reload'); await doi(() => a.js("!window.__cu&&!!document.querySelector('.mui')").catch(() => false), 'tải lại trang vào đúng chỗ cũ'); if ((await a.chu()) !== cu) throw new Error('tải lại thấy khác');
  await a.js("window.__c=[];addEventListener('click',e=>__c.push([e.clientX|0,e.clientY|0,e.target.outerHTML.slice(0,80)]),true)"); const dr = await a.js("JSON.stringify(document.querySelector('[data-l=vanmoi]').getBoundingClientRect())");
  await a.anhKet(); await a.bam('[data-l=vanmoi]'); try { await doi(() => ds[1].co('.maLon'), 'ván mới', 6000); } catch (e) { await a.chup('loi-vanmoi'); console.log('chẩn đoán', dr, JSON.stringify(await a.js('__c')), await a.js("document.body.dataset.pha+' '+document.querySelector('[data-l=vanmoi]')?.getBoundingClientRect().top"), 'máy 2:', await ds[1].js("document.body.dataset.pha+' '+document.getElementById('man').innerText.slice(0,60)")); throw e; }
  console.log(`Đạt: trọn ván ${3 + soMay} người, ${viec} lượt bấm ban đêm, ${Math.round((Date.now() - t0) / 1000)} giây`);
} catch (e) { hong = e; console.log('HỎNG:', e.message); }
if (loi.length) { console.log('Lỗi trang:', [...new Set(loi)].join('\n')); hong ||= 1; }
dong(); process.exit(hong ? 1 : 0);
