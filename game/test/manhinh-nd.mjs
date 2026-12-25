// Ba điện thoại giả chơi trọn một ván Nhiều Đêm bằng cách bấm thật, thêm người máy cho đủ bàn.
// node test/manhinh-nd.mjs <thư mục ảnh> [số người máy] [cao]; NGOI=1: ngồi chung bàn; BO=thayte,badong: chơi đúng các vai này.
import { ra, soMay, CAO, RONG, W, loi, t0, trang, doi, dong } from './dienthoai.mjs';
let hong = null; const NGOI = !!process.env.NGOI, daChup = new Set(), dem = {}; let chatThap = 1e9;
const pha = c => c.js('document.body.dataset.pha'), chup1 = async (c, n) => { if (!daChup.has(n)) { daChup.add(n); await W(280); await c.chup(n); } };
async function kiemMan(c, n) { // mọi thứ phải nằm trong màn hình, không đè nhau, tên không bị che
  const h = await c.js(`(()=>{if(document.querySelector('.phu,#so3')||document.body.dataset.man!=='nd')return null;const e=[...document.querySelectorAll('.ng,[data-k=ndnut] button,[data-k=nutban] button,.soghi,#dau button,#dau b,[data-k=ndnhac] p,#chu,#gui button:not(#mic),#man .dem')].filter(x=>x.offsetParent),r=e.map(x=>x.getBoundingClientRect()),ngoai=e.filter((x,i)=>r[i].top<-1||r[i].bottom>innerHeight+1||r[i].left<-1||r[i].right>innerWidth+1).map(x=>x.className||x.textContent),de=[];for(let i=0;i<e.length;i++)for(let j=i+1;j<e.length;j++){const a=r[i],b=r[j];if(!e[i].contains(e[j])&&!e[j].contains(e[i])&&Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2)de.push(e[i].textContent.trim().slice(0,14)+' | '+e[j].textContent.trim().slice(0,14))}const chat=document.getElementById('chat').hidden?null:document.getElementById('tin').clientHeight;const nho=[...document.querySelectorAll('.ng.duoc')].map(x=>x.getBoundingClientRect()).filter(x=>x.height<44||x.width<44).length;return{ngoai,de:de.slice(0,4),chat,nho,hong:/undefined|null|NaN/.test(document.getElementById('man').innerText)}})()`);
  if (h && (h.ngoai.length || h.de.length || h.nho || h.hong || (h.chat !== null && h.chat < 60))) { await c.chup('loi-bo-cuc'); throw new Error(`bố cục máy ${c.k} ở ${n}: ` + JSON.stringify(h)); }
  if (h?.chat) chatThap = Math.min(chatThap, h.chat);
}
const mot = (c, sel) => c.bam(`(()=>{const g=[...document.querySelectorAll('${sel}')];return g[Math.random()*g.length|0]})()`);
try {
  const a = await trang(1); await a.go('#tenToi', 'An'); await a.bam('[data-l=tao]'); await doi(() => a.co('.maLon'), 'tạo phòng');
  const ma = await a.js(`document.querySelector('.maLon').textContent`), ds = [a];
  for (const [k, t] of [[2, 'Bình'], [3, '<b>Chi</b>']]) { const c = await trang(k, '#' + ma); await c.go('#tenToi', t); await c.bam('[data-l=vao]'); await doi(() => c.co('.maLon'), 'vào phòng'); ds.push(c); }
  if (!NGOI) await ds[2].bam('[data-l=xa][data-x="1"]');
  await a.bam('[data-l=mode][data-x=nd]'); await doi(() => ds[1].co('.luoi.nd'), 'đổi mode'); await W(150); if (!(await a.js("document.querySelector('[data-l=batdau]').disabled"))) throw new Error('3 người vẫn chia được bài');
  for (let i = 0; i < soMay; i++) { await a.bam('[data-l=may]'); await W(70); }
  await W(200); await a.js('scrollTo(0,0)'); await a.chup('01-phong'); await a.bam('[data-l=cachchoi]'); await W(150); await a.chup('01-cach'); await a.bam('#xemla button'); await a.bam('[data-l=ndmobo]'); await W(150); await a.js("document.querySelector('.bobai').scrollIntoView()"); await a.chup('02-doivai'); const bo = process.env.BO?.split(','); for (const v of bo ? await a.js(`[...document.querySelectorAll('[data-l=ndvai]:not([data-x=dan])')].filter(b=>(b.getAttribute('aria-pressed')==='true')!==${JSON.stringify(bo)}.includes(b.dataset.x)).map(b=>b.dataset.x)`) : ['cupid']) { await a.bam(`[data-l=ndvai][data-x=${v}]`); await W(90); } await a.chup('02-doivai2'); await a.bam('[data-l=ndmobo]'); await W(120); if (await a.js("document.querySelector('[data-l=batdau]').disabled")) { if (bo) throw new Error('bộ BO không hợp lệ'); await a.bam('[data-l=ndgoiy]'); await W(100); }
  await a.js("document.querySelector('.luoi.nd').scrollIntoView({block:'center'})"); await a.chup('02-vai'); await a.js("document.querySelector('.congtac').scrollIntoView({block:'center'})"); await a.chup('02-luat'); if (process.env.NHA) { await a.bam('[data-l=ndnha]'); await W(150); for (const k of ['soiNhieu', 'tuCuu', 'maThay']) { await a.bam(`.luatnha [data-x=${k}]`); await W(120); } } /* NHA=1: đổi hết luật nhà */ await a.bam('[data-l=batdau]');
  await doi(() => ds[2].co('.la'), 'chia bài'); for (const c of ds) { await c.giu('.la', () => c === a ? c.chup('03-vai') : null); await W(60); await c.bam('[data-l=san]'); }
  await doi(async () => {
    if (process.env.MATTIENG && !daChup.has('mattieng') && await pha(a) === 'ndem') { daChup.add('mattieng'); await a.g('Network.enable'); await a.g('Network.setBlockedURLs', { urls: ['*/tieng/nd-*', '*/tieng/*-dong*', '*/tieng/ket*', '*/tieng/phieu*'] }); }
    for (const c of ds) {
      const p = await pha(c); if (p === 'ket' || !p.startsWith('n')) continue; if (c === ds[1] && p === 'nban' && !daChup.has('tailai')) { daChup.add('tailai'); await c.taiLai(['nban', 'nphieu', 'nbien', 'nxu', 'ndem', 'nthosan', 'ket']); continue; } await kiemMan(c, p);
      if (await c.co('.phu [data-l=ndtin]')) { await chup1(c, await c.js("document.querySelector('.phu [data-l=ndtin]')?.textContent") === 'Tiếp' ? '06-sang' : '07-chet'); await c.bam('.phu [data-l=ndtin]'); await W(60); await kiemMan(c, p); }
      const chet = await c.co('.ng.minh.chet'), d = k => { dem[k] = (dem[k] || 0) + 1; };
      if (p === 'ndem' && !chet) {
        if (!(await c.co('.ng'))) { await chup1(c, '04-ngu'); continue; } const cau = await c.js("document.querySelector('[data-k=ndnhac] .lon')?.textContent||''"); if (!cau) continue; await chup1(c, 'dem-' + cau.replace(/[^\p{L} ]/gu, '').split(' ').slice(0, 3).join(''));
        if (!(await c.co('.ng.duoc')) && !(await c.co('[data-k=ndnut]'))) continue;
        if (/Cắn/.test(cau)) { if (!(await c.co('.ng.dachon'))) { if (!NGOI && !(await c.js("document.getElementById('chat').hidden"))) { await c.go('#chu', 'Cắn người này nhé'); await c.bam('#gui button:not(#mic)'); } await mot(c, '.ng.duoc'); d('cắn'); await W(150); await chup1(c, 'dem-soi-chon'); { const lac = await c.js("[...document.querySelectorAll('#tin>*')].some(e=>getComputedStyle(e).position==='fixed')"); if (lac) throw new Error('dòng chat nhảy khỏi khung'); } } continue; }
        if (await c.co('[data-l=ndcuu]') && Math.random() < .5) { await c.bam('[data-l=ndcuu]'); d('cứu'); await W(120); continue; }
        if (await c.co('.ng.duoc')) { await mot(c, '.ng.duoc:not(.dachon)'); await W(40); if (/Ghép|hai ai/.test(cau)) await mot(c, '.ng.duoc:not(.dachon)'); await W(40); await kiemMan(c, 'chọn đêm'); if (/bình|cắn|làm gì/.test(cau) && Math.random() < .5) { await c.bam('.ng.dachon'); await W(40); await c.bam('[data-l=ndboqua]'); } else { if (!(await c.co('[data-l=ndlam]:not(:disabled)'))) continue; /* hết lượt giữa chừng */ await chup1(c, 'nut-' + (await c.js("document.querySelector('[data-l=ndlam]')?.textContent||''")).split(' ')[0]); if (await c.co('[data-l=ndlam]')) await c.bam('[data-l=ndlam]'); } } else await c.bam(await c.co('[data-l=ndroi]') && Math.random() < .7 ? '[data-l=ndroi]' : '[data-l=ndboqua]'); d(cau.split(' ').slice(0, 2).join(' ')); await W(120);
      } else if (p === 'ndem') await chup1(c, '08-chet-dem');
      else if (p === 'nban') {
        if (chet) { await chup1(c, '09-chet-ngay'); if (!NGOI && !dem.hon) { dem.hon = 1; await c.go('#chu', 'Người chết nói'); await c.bam('#gui button:not(#mic)'); await W(200); if (!(await c.co('#tin .hon'))) throw new Error('người chết không thấy tin của mình'); for (const e of ds) if (e !== c && await e.co('.ng.minh:not(.chet)') && await e.co('#tin .hon')) throw new Error('người sống đọc được tin người chết'); } continue; }
        if (!daChup.has('05-ngay')) { if (!NGOI) { await c.go('#chu', 'Tôi là <i>Tiên Tri</i> đấy'); await c.bam('#gui button:not(#mic)'); } await c.bam('[data-l=mothe]'); await W(80); await chup1(c, '05-nhan'); await c.bam('.phu [data-l=the]'); await W(150); await chup1(c, '05-ngay'); await c.bam('.soghi'); await W(80); await chup1(c, '05-so'); await c.bam('.phu [data-l=ndso]'); await c.giu('#dau [data-giu], [data-k=nutban] [data-giu]', () => chup1(c, '05-nho')); }
        if (!(await c.js("document.querySelector('[data-l=san]')?.getAttribute('aria-pressed')!=='false'"))) { await c.bam('[data-l=san]'); d('sẵn sàng'); }
      } else if (p === 'nphieu') { if (await c.co('#so3')) { await chup1(c, '10-321'); continue; } if (chet) continue; if (!(await c.co('.ng.dachon,[data-l=ndkhong][aria-pressed=true]'))) { if (Math.random() < .85) await mot(c, '.ng.duoc'); else await c.bam('[data-l=ndkhong]'); d('phiếu'); await W(100); await chup1(c, '10-phieu'); } }
      else if (p === 'nbien') { await chup1(c, await c.co('[data-l=san]') ? '11-bienho-toi' : '11-bienho'); if (await c.co('[data-l=san]')) { await c.bam('[data-l=san]'); d('biện hộ'); } }
      else if (p === 'nxu') { await chup1(c, await c.co('[data-l=ndxu]') ? '12-xu' : '12-xu-toi'); if (await c.co('[data-l=ndxu]') && !(await c.co('[data-l=ndxu][aria-pressed=true]'))) { { const x = Math.random() < .7 ? 1 : 0; await c.bam(await c.co(`[data-l=ndxu][data-x="${x}"]:not(:disabled)`) ? `[data-l=ndxu][data-x="${x}"]` : `[data-l=ndxu][data-x="${1 - x}"]`); } d('xử'); } }
      else if (p === 'nthosan') { await chup1(c, await c.co('.ng.duoc') ? '13-ban' : '13-cho'); if (await c.co('.ng.duoc')) { await mot(c, '.ng.duoc'); await W(50); await c.bam('[data-l=ndlam]'); d('bắn'); } }
    }
    return await pha(a) === 'ket' || process.env.GOC && Date.now() - t0 > 110000;
  }, 'hết ván', 240000);
  if (await pha(a) !== 'ket') console.log(`Link thật chạy ${Math.round((Date.now() - t0) / 1000)} giây, ${JSON.stringify(dem)}`);
  else {
    await W(900); await a.js('scrollTo(0,0)'); await a.chup('14-keta'); await W(2600); await a.chup('14-ket'); const chu = await a.chu(); if (/undefined|null|NaN/.test(chu)) throw new Error('chữ hỏng ở kết quả: ' + chu.match(/.{30}(undefined|null|NaN).{20}/s)?.[0]);
    for (const c of ds) if (await c.rong() > RONG) throw new Error('tràn ngang máy ' + c.k);
    const t = await a.js('__t'), t2 = await ds[1].js('__t'); if (t2.length) throw new Error('máy không làm loa mà phát tiếng: ' + t2); const l = t.filter(x => x.startsWith('LỖI')); if (l.length) throw new Error('tiếng hỏng: ' + l); if (!t.some(x => ['nd-soi.mp3', 'nd-soi-dau.mp3'].includes(x)) || !t.includes('nen-dem.mp3')) throw new Error('thiếu tiếng: ' + t);
    await a.anhKet(); await a.bam('[data-l=vanmoi]'); await doi(() => ds[1].co('.luoi.nd'), 'ván mới', 6000);
    console.log(`Đạt: Nhiều Đêm ${3 + soMay} người, ${RONG}×${CAO}, ${JSON.stringify(dem)}, khung chat thấp nhất ${chatThap === 1e9 ? 'không có' : chatThap + 'px'}, ${Math.round((Date.now() - t0) / 1000)} giây\n  Tiếng: ${[...new Set(t)].join(' ')}`);
  }
} catch (e) { hong = e; console.log('HỎNG:', e.message); }
if (loi.length) { console.log('Lỗi trang:', [...new Set(loi)].slice(0, 4).join('\n')); hong ||= 1; }
dong(); process.exit(hong ? 1 : 0);
