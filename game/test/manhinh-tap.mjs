// Một điện thoại giả chơi ván tập Hành Quyết từ màn đầu, rồi mở ảnh tổng kết, báo lỗi, tập lại và thoát.
// node test/manhinh-tap.mjs <thư mục ảnh> 0 [cao]
import { MAU, ra, CAO, RONG, W, loi, t0, trang, doi, dong } from './dienthoai.mjs';
let hong = null; const co = new Set(), chup = async (c, n) => { if (!co.has(n)) { co.add(n); await W(300); await c.chup(n); } };
const pha = c => c.js('document.body.dataset.pha');
async function kiem(c) { // ô chỉ dẫn và mọi nút phải nằm trọn trong màn hình, không đè nhau
  const h = await c.js(`(()=>{if(document.querySelector('.phu')||document.body.dataset.pha!=='ngay')return null;const d=document.querySelector('.tapday');if(!d)return{thieu:1};const e=[...document.querySelectorAll('.gh,.q,[data-k=hqnut] button,.tapday,#dau button')].filter(x=>x.offsetParent),r=e.map(x=>x.getBoundingClientRect()),t=d.getBoundingClientRect();const g=[...document.querySelectorAll('.gh')].map(x=>x.getBoundingClientRect()),q=[...document.querySelectorAll('.q')].map(x=>x.getBoundingClientRect());return{lade:q.some(a=>g.some(b=>a.top<b.bottom-9&&a.left<b.right&&a.right>b.left)),ngoai:e.filter((x,i)=>r[i].top<-1||r[i].bottom>innerHeight+1||r[i].left<-1||r[i].right>innerWidth+1).map(x=>x.className||x.textContent),de:e.filter((x,i)=>x!==d&&r[i].bottom>t.top+1&&r[i].top<t.bottom-1&&r[i].right>t.left&&r[i].left<t.right).map(x=>x.className||x.textContent),chu:d.innerText}})()`);
  if (h && (h.thieu || h.lade || h.ngoai.length || h.de.length || /undefined|null|NaN/.test(h.chu))) { await c.chup('loi'); throw new Error('ô chỉ dẫn: ' + JSON.stringify(h)); } return h?.chu;
}
async function choi(c, het) {
  const bai = new Set(); let danh = 0;
  await doi(async () => {
    const p = await pha(c); if (p === 'ket') return true; if (het && danh >= het) return true;
    if (await c.co('.phu [data-l=hqtin]')) { await c.bam('.phu [data-l=hqtin]'); return false; }
    if (p === 'toi') { await chup(c, '06-dem'); const d = await c.js("document.body.dataset.pha==='toi'&&document.querySelector('.tapday')?.getBoundingClientRect().bottom-innerHeight"); if (d > 1) throw new Error('lời chỉ ban đêm bị cắt ' + d + 'px'); if (await c.co('.la')) { await c.giu('.la'); await c.bam('[data-l=san]'); } }
    if (p !== 'ngay') return false; const t = await kiem(c); if (t) bai.add(t.split('\n')[0]);
    if (await c.co('.gh.minh.chet')) { await chup(c, '07-chet'); return false; }
    if (!(await c.co('.nhacluot.cua'))) { if (bai.size > 3) await chup(c, '05-maydanh'); return false; }
    await chup(c, '02-toiluot');
    if (await c.co('.q') && !(await c.co('.q.dachon'))) { await c.bam('(()=>{const q=[...document.querySelectorAll(".q")];return q[Math.random()*q.length|0]})()'); await W(80); await kiem(c); await chup(c, '03-chonla'); }
    for (let b = 0; b < 5 && !(await c.co('[data-l=hqdanh]:not(:disabled)')); b++) { for (const s of ['.gh.duoc', '[data-l=hqd][data-x="1"]', '[data-l=hql]', '.q.duoc']) if (await c.co(s)) { await c.bam(s); break; } await W(60); }
    if (await c.co('[data-l=hqdanh]:not(:disabled)')) { await kiem(c); await chup(c, '04-nutdo'); await c.bam('[data-l=hqdanh]'); danh++; await W(100); } return false;
  }, 'chơi ván tập', 85000);
  return { bai, danh };
}
try {
  const a = await trang(1); await a.chup('00-nha'); await a.bam('[data-l=tap]'); if (await pha(a)) throw new Error('chưa có tên mà vẫn vào'); await a.go('#tenToi', 'An'); await a.bam('[data-l=tap]');
  await doi(() => a.co('.la'), 'chia bài tập', 6000); await a.chup('01-vai'); await a.giu('.la'); if (!/Dân/.test(await a.js("document.querySelector('.la').textContent"))) throw new Error('người học không phải Dân'); await a.bam('[data-l=san]');
  await doi(async () => await pha(a) === 'ngay', 'vào ngày', 20000); if (!(await a.co('.nhacluot.cua'))) throw new Error('người học không đi trước'); if (await a.js("getComputedStyle(document.querySelector('#chat')).display!=='none'")) throw new Error('ván tập vẫn hiện chat');
  const { bai, danh } = await choi(a, process.env.GOC ? 3 : 0); if (process.env.GOC) { await a.bam('.tapday [data-l=vanmoi]'); await doi(() => a.co('.maLon'), 'thoát tập', 8000); console.log(`Đạt: ván tập trên link thật, ${danh} lần đánh, ${bai.size} lời chỉ, ${Math.round((Date.now() - t0) / 1000)} giây`); dong(); process.exit(loi.length ? 1 : 0); } await W(900); await a.js('scrollTo(0,0)'); await a.chup('08-ket');
  if (!MAU) { // kiểu mới: ván tập với máy thì không có ảnh khoe
  await a.bam('[data-l=anhket]'); await doi(() => a.co('.anhket'), 'ảnh tổng kết', 9000); await W(300); await a.chup('09-anh');
  const anh = await a.js("fetch(document.querySelector('.anhket').src).then(r=>r.blob()).then(b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(b)}))"); (await import('node:fs')).writeFileSync(ra + '/tong-ket.png', Buffer.from(anh, 'base64')); await a.bam('#xemla>button:last-child');
  }
  if (MAU) { await a.bam('[data-l=hqso]'); await W(200); } await a.bam('#man [data-l=baoloi]'); if (!(await a.co('#gopy[open]'))) throw new Error('nút báo lỗi ở màn kết quả không mở form'); await a.go('#gopyChu', 'thử'); await W(200); await a.chup('10-gopy'); await a.js("window.__f=fetch;window.fetch=(u,o)=>{window.__g=JSON.parse(o.body);return Promise.reject(new Error('x'))}"); await a.bam('#gopyGui'); await W(200); const bl = await a.js('window.fetch=window.__f,window.__g.ky'); if (!/^Bản \d+ · hq · ket · \d+ người/.test(bl) || /\bAn\b/.test(bl)) throw new Error('báo lỗi sai: ' + bl); await a.bam('[data-l=donggopy]'); if (MAU) { await a.bam('.phu [data-l=hqso]'); await W(150); }
  await a.bam('[data-l=tap]'); await doi(async () => await pha(a) === 'xem', 'tập lại', 5000); await a.giu('.la'); await a.bam('[data-l=san]'); await doi(async () => await pha(a) === 'ngay', 'ngày ván 2', 9000);
  await a.bam('.tapday [data-l=vanmoi]'); await doi(() => a.co('.maLon'), 'thoát tập', 5000); if (await a.js("document.querySelectorAll('.gheCho:not(.themMay)').length") !== 1) throw new Error('thoát tập mà máy vẫn còn trong phòng');
  if (await a.rong() > RONG) throw new Error('tràn ngang'); console.log(`Đạt: ván tập ${RONG}×${CAO}, ${danh} lần đánh, ${bai.size} lời chỉ khác nhau, ${Math.round((Date.now() - t0) / 1000)} giây\n${bl.split('\n').slice(0, 5).join('\n')}`);
} catch (e) { hong = e; console.log('HỎNG:', e.message); }
if (loi.length) { console.log('Lỗi trang:', [...new Set(loi)].slice(0, 4).join('\n')); hong ||= 1; }
dong(); process.exit(hong ? 1 : 0);
