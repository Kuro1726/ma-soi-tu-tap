// Ba link trang đầu và form góp ý, bấm thật trên màn hình. node test/manhinh-gopy.mjs <thư mục ảnh> 0 [cao]; RONG=360 cho máy nhỏ; GOPYHONG=1 cho máy chủ giả hỏng.
import { CAO, RONG, W, GOC, sv, loi, trang, doi, dong } from './dienthoai.mjs';
let hong = null, may = ''; sv?.stdout.on('data', d => { may += d; });
const phai = (d, t) => { if (!d) throw new Error(t); };
try {
  const a = await trang(1); await W(700); await a.chup('nha');
  const dem = await a.js("(()=>{const r=[...document.querySelectorAll('.duoiNha>*')].map(x=>x.getBoundingClientRect());return{n:r.length,day:Math.max(...r.map(x=>x.bottom)),cao:Math.min(...r.map(x=>x.height))}})()");
  phai(dem.n === 3 && dem.cao >= 44, 'link trang đầu: ' + JSON.stringify(dem)); if (dem.day > CAO + 1) console.log(`Chú ý: link nằm dưới mép màn ${Math.round(dem.day - CAO)}px`); phai(await a.rong() <= RONG, 'trang đầu tràn ngang');
  const lech = await a.js("(()=>{const r=document.querySelector('.nha').getBoundingClientRect();return Math.abs(r.left+r.right-document.documentElement.clientWidth)/2})()"); phai(lech < 9, `trang đầu lệch ${lech}px so với giữa màn`);
  phai(await a.js("/github\\.com/.test(document.querySelector('.tacGia a')?.href)"), 'thiếu tên tác giả');
  await a.bam('.duoiNha [data-l=cachchoi]'); await W(250); await a.chup('cachchoi'); await a.bam('#xemla [data-x=hq]'); await W(250); phai(/Vote/.test(await a.js("document.querySelector('#xemla').innerText")), 'đổi chế độ trong Cách chơi'); await a.bam('#xemla>button:last-child'); phai(!(await a.co('#xemla[open]')), 'Cách chơi không đóng');
  await a.bam('.duoiNha [data-l=baoloi]'); await W(250); await a.chup('form'); phai(await a.js("gopyGui.disabled"), 'chưa gõ gì mà gửi được');
  const chu = 'Lá bài không lật, thử ' + Date.now(); await a.go('#gopyChu', chu); await a.bam('[data-l=donggopy]'); phai(!(await a.co('#gopy[open]')), 'không đóng'); await a.bam('.duoiNha [data-l=baoloi]'); phai(await a.js('gopyChu.value') === chu, 'đóng rồi mở lại thì mất chữ'); await a.chup('dango');
  const f = await a.js("(()=>{const r=gopy.getBoundingClientRect(),n=gopyGui.getBoundingClientRect();return{t:r.top,b:r.bottom,l:r.left,p:r.right,nut:n.bottom,tran:gopy.scrollWidth-gopy.clientWidth}})()"); phai(f.t >= 0 && f.b <= CAO && f.l >= 0 && f.p <= RONG && f.nut <= CAO && f.tran <= 0, 'form lệch: ' + JSON.stringify(f));
  if (process.env.GOPYHONG) { await a.bam('#gopyGui'); await doi(() => a.js('!gopyLoi.hidden'), 'báo máy chủ hỏng', 5000); phai(await a.js('gopyChu.value') === chu, 'gửi hỏng thì mất chữ'); await a.chup('hong'); }
  else if (!process.env.GOC) {
    await a.js("window.__f=fetch;window.fetch=()=>Promise.reject(new Error('x'))"); await a.bam('#gopyGui'); await doi(() => a.js('!gopyLoi.hidden'), 'báo mất mạng', 5000); phai(await a.js('gopyChu.value') === chu, 'mất mạng thì mất chữ'); await a.chup('matmang'); await a.js('window.fetch=window.__f');
    await a.bam('#gopyGui'); await doi(async () => !(await a.co('#gopy[open]')), 'gửi góp ý', 5000); await W(200); await a.chup('dagui'); phai(may.includes(chu) && /Bản \d+ · trang đầu\nMàn \d+x\d+/.test(may), 'máy chủ không nhận đủ: ' + may.slice(-300));
    // Trong phòng: gửi kèm chế độ và số người, không kèm tên hay mã phòng.
    await a.go('#tenToi', 'Tênriêng'); await a.bam('[data-l=tao]'); await doi(() => a.co('.maLon'), 'tạo phòng', 6000); const ma = (await a.js("document.querySelector('.maLon').textContent.trim()")); may = ''; await a.bam('#man [data-l=baoloi]'); await W(200); await a.go('#gopyChu', 'Trong phòng'); await a.chup('trongphong'); await a.bam('#gopyGui'); await doi(() => may.includes('Trong phòng'), 'gửi trong phòng', 5000); await W(200);
    phai(/Bản \d+ · on · cho · 1 người/.test(may), 'thiếu thông tin màn: ' + may); phai(/^[A-Z]{4}$/.test(ma), 'không đọc được mã phòng: ' + ma); phai(!may.includes('Tênriêng') && !may.includes(ma), 'góp ý lộ tên hoặc mã phòng');
  }
  await a.g('Page.navigate', { url: GOC + '/rieng-tu' }); await W(900); phai(/90 ngày/.test(await a.js('document.body.innerText')), 'trang quyền riêng tư'); phai(await a.rong() <= RONG, 'quyền riêng tư tràn ngang'); await a.chup('riengtu');
  await a.g('Page.navigate', { url: GOC + '/?gopy' }); await doi(() => a.co('#gopy[open]'), 'link góp ý từ trang giới thiệu', 5000);
  console.log(`Đạt: trang đầu, cách chơi, góp ý, quyền riêng tư ${RONG}×${CAO}`);
} catch (e) { hong = e; console.log('HỎNG:', e.message); }
if (loi.length) { console.log('Lỗi trang:', [...new Set(loi)].slice(0, 4).join('\n')); hong ||= 1; }
dong(); process.exit(hong ? 1 : 0);
