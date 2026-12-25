// Ba điện thoại giả chơi trọn một ván Hành Quyết bằng cách bấm thật, thêm người máy cho đủ bàn.
// node test/manhinh-hq.mjs <thư mục ảnh> [số người máy] [cao]; NC=1: thêm Thiên Sứ và Kẻ Phản Bội (từ 7 người); LA="Thợ Săn": có lá này trên tay thì đánh trước
import { ra, soMay, CAO, RONG, W, sv, loi, t0, trang, doi, dong } from './dienthoai.mjs';
let hong = null; const NGOI = !!process.env.NGOI, daChup = new Set();
const pha = c => c.js('document.body.dataset.pha');
const chup1 = async (c, n) => { if (!daChup.has(n)) { daChup.add(n); await W(260); await c.chup(n); } };
async function kiemMan(c) { // mọi thứ cần bấm phải nằm trong màn hình và không đè nhau
  const h = await c.js(`(()=>{if(document.querySelector('.phu')||document.body.dataset.pha==='ket')return null;const e=[...document.querySelectorAll('.gh,.q,[data-k=hqnut] button,#dau button,#chu,#gui button,.nhacluot')].filter(x=>x.offsetParent),r=e.map(x=>x.getBoundingClientRect());const ngoai=e.filter((x,i)=>r[i].top<-1||r[i].bottom>innerHeight+1||r[i].left<-1||r[i].right>innerWidth+1).map(x=>x.className||x.id||x.textContent);const de=[];for(let i=0;i<e.length;i++)for(let j=i+1;j<e.length;j++){const a=r[i],b=r[j];if(!e[i].contains(e[j])&&!e[j].contains(e[i])&&Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2)de.push(e[i].textContent.trim().slice(0,12)+' | '+e[j].textContent.trim().slice(0,12))}const chat=document.getElementById('chat').hidden?null:document.getElementById('tin').clientHeight;return{ngoai,de:de.slice(0,4),chat}})()`);
  const nt = await c.js("document.querySelectorAll('.tay .q').length"); if (nt > 2) { c.tayNhieu ??= {}; if (!c.tayNhieu[nt]) { c.tayNhieu[nt] = 1; await c.chup('tay' + nt); } }
  if (h && (h.ngoai.length || h.de.length || (h.chat !== null && h.chat < 60))) { await c.chup('loi-bo-cuc'); throw new Error('bố cục máy ' + c.k + ': ' + JSON.stringify(h)); }
  const che = await c.js("[...document.querySelectorAll('.gh')].some(g=>{const a=g.querySelector('.sovote i'),b=g.querySelector('.sotay');return a&&b&&a.getBoundingClientRect().right>b.getBoundingClientRect().left})"); if (che) { await c.chup('loi-che-vote'); throw new Error('số lá trên tay che số vote, máy ' + c.k); }
  return h?.chat;
}
try {
  const a = await trang(1); await a.go('#tenToi', 'An'); await a.bam('[data-l=tao]'); await doi(() => a.co('.maLon'), 'tạo phòng');
  const ma = await a.js(`document.querySelector('.maLon').textContent`), ds = [a];
  for (const [k, t] of [[2, 'Bình'], [3, '<b>Chi</b>']]) { const c = await trang(k, '#' + ma); await c.go('#tenToi', t); await c.bam('[data-l=vao]'); await doi(() => c.co('.maLon'), 'vào phòng'); ds.push(c); }
  if (!NGOI) await ds[2].bam('[data-l=xa][data-x="1"]');
  await a.bam('[data-l=mode][data-x=hq]'); await doi(() => ds[1].co('.luoihq'), 'đổi mode'); await W(150); if (!(await a.js("document.querySelector('[data-l=batdau]').disabled"))) throw new Error('3 người vẫn chia được bài');
  for (let i = 0; i < soMay; i++) { await a.bam('[data-l=may]'); await W(90); } await a.bam('[data-l=luot][data-x="30"]');
  if (process.env.NC) { await a.bam('[data-l=hqnc][data-x=thiensu]'); await W(120); await a.bam('[data-l=hqnc][data-x=phanboi]'); await W(200); await a.js("document.querySelector('.docvai').scrollIntoView({block:'start'})"); await W(200); await a.chup('02-nangcao'); await a.bam('[data-l=hqvai][data-x=phanboi]'); await W(200); await a.chup('02-xemvai'); await a.bam('#xemla button'); }
  await W(200); await a.js('scrollTo(0,0)'); await a.chup('01-phong'); await a.bam('[data-l=cachchoi]'); await W(150); await a.chup('01-cach'); await a.bam('#xemla button'); await a.js("document.querySelector('.luoihq').scrollIntoView()"); await W(300); await a.chup('02-bai'); await a.bam('[data-l=hqdoc][data-x=soihu]'); await W(200); await a.chup('02-xemla'); await a.bam('#xemla button'); if (await a.js("document.getElementById('xemla').open")) throw new Error('không đóng được lá mở to'); await a.bam('[data-l=batdau]');
  await doi(() => ds[2].co('.la'), 'chia bài'); for (const c of ds) { await c.giu('.la', () => c === a ? c.chup('03-vai') : null); await W(80); await c.bam('[data-l=san]'); }
  await doi(async () => await pha(a) === 'hnhan', 'Sói nhận mặt nhau'); for (const c of ds) await c.chup('03b-nhan');
  if (process.env.NC) await doi(async () => { for (const c of ds) { const l = await c.js("document.body.dataset.pha==='hnhan'&&!document.querySelector('#man .dem')?document.querySelector('#man .lon')?.textContent:''"); if (l) { await chup1(c, '03c-' + l.replace(/[^\p{L} ]/gu, '').slice(0, 14)); if (await c.co('[data-l=hqts]')) { await c.bam('[data-l=hqts]'); await W(150); await chup1(c, '03d-xemroi'); daChup.add('thiensu'); } } } return await pha(a) !== 'hnhan'; }, 'gọi vai nâng cao', 60000);
  let danh = 0, chon = 0, toi = 0, chatThap = 1e9; const laDung = {};
  await doi(async () => {
    for (const c of ds) {
      if (!daChup.has('15-bay') || !daChup.has('15-hu')) { const b = await c.js("(e=>{if(!e||document.querySelector('.phu'))return '';const n=e.getAnimations()[0];if(!n)return '';n.pause();n.currentTime=n.effect.getTiming().duration*.5;return e.innerText.trim()})(document.querySelector('.labay'))"); if (b === 'Sói Hú' && !daChup.has('15-hu')) { await W(60); await chup1(c, '15-hu'); } else if (b && b !== 'Sói Hú') { await W(60); await chup1(c, '15-bay'); } if (b) await c.js("document.querySelector('.labay')?.getAnimations()[0]?.play()"); }
      const p = await pha(c); if (p === 'ket') continue; if (p === 'ngay' && c === ds[2] && !daChup.has('tailai')) { daChup.add('tailai'); await c.taiLai(['ngay', 'dem', 'toi', 'ket']); continue; }
      if (p === 'toi' && await c.co('[data-l=san]:not(:disabled)') || p === 'toi' && await c.co('.la')) { if (await c.js("document.querySelector('[data-l=san]').textContent") === 'Xem xong rồi') { await c.giu('.la', () => c === a ? chup1(c, '08-dem') : null); await W(60); await c.bam('[data-l=san]'); toi++; } continue; }
      if (await c.co('.phu [data-l=hqtin]')) { await chup1(c, await c.js("document.querySelector('.phu [data-l=hqtin]').textContent") === 'Tiếp' ? '09-sang' : '07-tinrieng'); await c.bam('.phu [data-l=hqtin]'); continue; }
      if (p !== 'ngay' && !(await c.co('.gh.duoc,[data-l=hqdanh]'))) continue;
      if (p === 'ngay') { const t = await kiemMan(c); if (t) chatThap = Math.min(chatThap, t); if (t && !daChup.has('04-ngay')) { await c.go('#chu', 'Tôi là <i>Dân</i>, thật đấy'); await c.bam('#gui button'); await chup1(c, '04-ngay'); } }
      if (p === 'ngay' && !NGOI && !daChup.has('11-chet') && await c.co('.gh.minh.chet')) { await c.go('#chu', 'Người chết nói'); await c.bam('#gui button'); await W(200); if (!(await c.co('#tin .hon'))) throw new Error('người chết không thấy tin của mình'); for (const d of ds) if (d !== c && await d.co('.gh.minh:not(.chet)') && await d.co('#tin .hon')) throw new Error('người sống đọc được tin người chết'); await chup1(c, '11-chet'); await c.bam('.gh:not(.chet)'); await W(150); await chup1(c, '12-chitiet'); await c.bam('.phu [data-l=hqai]'); await c.bam('.giuaban'); await W(150); await chup1(c, '13-so'); await c.bam('.phu [data-l=hqso]'); await c.giu('#dau [data-giu]', () => chup1(c, '14-vai')); }
      if (!(await c.co('.nhacluot.cua')) && p === 'ngay') continue;
      const goi = await c.js("document.querySelector('.nhacluot,.lon').textContent"); // tới lượt: chọn lá ngẫu nhiên rồi bấm tới khi nút đánh sáng
      if (await c.co('.q') && !(await c.js("!!document.querySelector('.q.dachon')")) && /Lượt của bạn|để đưa/.test(goi)) { const n = await c.js("document.querySelectorAll('.q').length"), q = Math.random() * n | 0; const uu = process.env.LA && await c.js(`[...document.querySelectorAll('.q')].findIndex(x=>x.textContent.includes(${JSON.stringify(process.env.LA)}))`); await c.bam(`(document.querySelectorAll('.q')[${uu >= 0 ? uu : q}])`); await W(50); await kiemMan(c); }
      for (let b = 0; b < 5; b++) {
        if (await c.co('[data-l=hqdanh]:not(:disabled)')) break;
        if (await c.co('.gh.duoc')) { if (!daChup.has('05-chon')) { await chup1(c, '05-chon');
          for (const n of [4, 6]) { // ép tay 4 và 6 lá để đo chỗ
            const d = await c.js(`(()=>{const t=document.querySelector('.tay');if(!t)return null;const q=[...t.children];while(t.children.length<${n})t.append(q[t.children.length%q.length].cloneNode(true));t.className='tay ba'+(${n}>4?' dong':'');t.style.setProperty('--n',${n});const c=document.querySelector('#chat'),i=document.querySelector('#chu');return{chat:i?.offsetParent?i.getBoundingClientRect().top-c.getBoundingClientRect().top:null,tran:[...t.querySelectorAll('b')].some(b=>b.scrollWidth>b.parentElement.clientWidth+1)}})()`);
            if (d) { await c.chup('tay-ep' + n); if (d.tran || d.chat !== null && d.chat < 60) throw new Error('tay ' + n + ' lá: ' + JSON.stringify(d)); } } } await c.bam(`(()=>{const g=[...document.querySelectorAll('.gh.duoc')];return g[Math.random()*g.length|0]})()`); } else if (await c.co('[data-l=hqd]')) { await chup1(c, '06-nguyen'); await c.bam('[data-l=hqd][data-x="1"]'); } else if (await c.co('[data-l=hql]')) { await chup1(c, '06-chonla'); await c.bam('[data-l=hql]'); } else break; await W(50);
      }
      const nut = await c.js("document.querySelector('[data-l=hqdanh]')?.textContent||''"); if (await c.co('[data-l=hqdanh]:not(:disabled)')) { await kiemMan(c); if (/undefined|null|NaN/.test(nut + goi)) throw new Error('chữ hỏng: ' + nut + ' / ' + goi); await chup1(c, 'nut-' + nut.split(' ').slice(0, 2).join('')); await c.bam('[data-l=hqdanh]'); /Soi|Xử|Vote lên|Xem lá|Đưa|Ngắm/.test(nut) && !/Đặt/.test(nut) ? chon++ : danh++; laDung[nut.split(' ').slice(0, 2).join(' ')] = 1; await W(130); }
    }
    return await pha(a) === 'ket' || process.env.GOC && Date.now() - t0 > 110000;
  }, 'hết ván', 240000);
  if (await pha(a) !== 'ket') { console.log(`Đạt: link thật chạy ${Math.round((Date.now() - t0) / 1000)} giây, ${danh} lần đánh, ${chon} lần chọn, không lỗi${loi.length ? ' (trừ lỗi trang)' : ''}`); if (loi.length) console.log(loi.slice(0, 3).join('\n')); dong(); process.exit(loi.length || danh < 2 ? 1 : 0); }
  await W(900); if (await a.co('.labay')) throw new Error('lá bay che màn kết quả'); await a.js('scrollTo(0,0)'); await a.chup('10-ket'); const chu = await a.chu(); if (/undefined|null|NaN/.test(chu)) throw new Error('chữ hỏng ở kết quả: ' + chu.match(/.{30}(undefined|null|NaN).{20}/s)?.[0]);
  for (const c of ds) if (await c.rong() > RONG) throw new Error('tràn ngang máy ' + c.k);
  const t = await a.js('__t'), t2 = await ds[1].js('__t'); if (t2.length) throw new Error('máy không làm loa mà phát tiếng: ' + t2); const l = t.filter(x => x.startsWith('LỖI')); if (l.length) throw new Error('tiếng hỏng: ' + l); if (!t.includes(process.env.NC ? 'hq-bd2.mp3' : 'hq-bd.mp3') || !t.includes('nen-ngay.mp3')) throw new Error('thiếu tiếng: ' + t);
  await a.bam('[data-l=vanmoi]'); await doi(() => ds[1].co('.luoihq'), 'ván mới', 6000);
  console.log(`Đạt: Hành Quyết ${3 + soMay} người, ${CAO}px, ${danh} lần đánh, ${chon} lần chọn, ${toi} lần xem lá đêm, khung chat thấp nhất ${chatThap === 1e9 ? 'không có' : chatThap + 'px'}, ${Math.round((Date.now() - t0) / 1000)} giây\n  Nút đã bấm: ${Object.keys(laDung).join(', ')}\n  Tiếng: ${[...new Set(t)].join(' ')}`);
} catch (e) { hong = e; console.log('HỎNG:', e.message); }
if (loi.length) { console.log('Lỗi trang:', [...new Set(loi)].slice(0, 4).join('\n')); hong ||= 1; }
dong(); process.exit(hong ? 1 : 0);
