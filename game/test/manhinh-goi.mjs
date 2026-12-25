// Cuộc gọi thật giữa ba trình duyệt (mic giả kêu bíp): nối được, nghe được, tắt mic thì im, đêm im hẳn, đứt đường thì tự nối lại.
process.env.MIC = '1'; const { buoc, W, trang, doi, dong, loi } = await import('./dienthoai.mjs'); let ma = 0;
try {
  const c = []; for (let k = 1; k <= 3; k++) { if (k === 1) { const a = await trang(1); await a.go('#tenToi', 'Linh'); await a.bam('[data-l=tao]'); await doi(() => a.js('document.body.dataset.pha==="cho"'), 'phòng'); c.push(a); } else { const a = await trang(k, '#' + (await c[0].js('location.hash')).slice(1)); await a.go('#tenToi', ['', '', 'Nam', 'Hà'][k]); await a.bam('[data-l=vao]'); await doi(() => a.js('document.body.dataset.pha==="cho"'), 'vào phòng'); c.push(a); } }
  for (const a of c) await a.bam('[data-l=xa][data-x="0"]'); await W(400); // hồ sơ trình duyệt cũ có thể còn nhớ "Ở xa"
  if (await c[0].js("!document.getElementById('chat').hidden")) throw new Error('cả nhóm ở bàn mà có cuộc gọi');
  for (const a of c) { await a.bam('[data-l=xa][data-x="1"]'); await doi(() => a.js('!document.getElementById("mic").hidden'), 'nút gọi', 5000); }
  // Tiếng tới: đếm năng lượng âm thanh thu được trong 900 ms từ từng người.
  const nghe = a => a.js(`(async()=>{const d=async()=>Object.fromEntries(await Promise.all([...VOI.may].map(async([id,x])=>[VOI.ten(id),[...(await x.pc.getStats()).values()].find(s=>s.type==='inbound-rtp')?.totalAudioEnergy||0]))),a=await d();await new Promise(r=>setTimeout(r,2200));const b=await d();return Object.keys(b).filter(k=>b[k]-(a[k]||0)>1e-4).sort().join()})()`);
  const noi = (a, n) => doi(() => a.js(`[...VOI.may.values()].filter(x=>x.tt==='xong').length===${n}`), 'nối cuộc gọi', 20000), la = (x, y, t) => { if (x !== y) throw new Error(`${t}: nghe được "${x}", đáng lẽ "${y}"`); };
  await c[0].bam('#mic'); await doi(() => c[1].co('#goi button'), 'thấy có người gọi', 6000); await c[1].chup('goi-1-moi'); let t = Date.now(); await c[1].bam('#mic'); await noi(c[0], 1); console.log('nối hai máy mất', Date.now() - t, 'ms'); await c[2].bam('#mic');
  for (const a of c) await noi(a, 2); la(await nghe(c[0]), 'Hà,Nam', 'Linh'); la(await nghe(c[2]), 'Linh,Nam', 'Hà'); await doi(() => c[0].co('#goi .song'), 'nhãn ai đang nói', 6000); await c[0].chup('goi-2-dang-noi');
  await c[1].bam('#mic'); await W(700); la(await nghe(c[0]), 'Hà', 'Nam tắt mic'); await c[1].chup('goi-3-tat-mic'); await c[1].bam('#mic'); await W(700); la(await nghe(c[0]), 'Hà,Nam', 'Nam bật lại');
  await c[0].bam('#goi button'); await W(400); await c[0].chup('goi-4-danh-sach'); await c[0].bam('#xemla button:last-child');
  // Đứt đường nối: cả hai đầu phải tự nối lại, không ai phải bấm gì.
  await c[0].js("[...VOI.may.values()][0].pc.close()"); await c[0].js("(()=>{const x=[...VOI.may.values()][0];x.tt='dang';x.pc.onconnectionstatechange?.()})()"); await doi(() => c[0].js("[...VOI.may.values()].every(x=>x.tt==='xong'&&x.pc.connectionState==='connected')"), 'tự nối lại', 40000); la(await nghe(c[0]), 'Hà,Nam', 'sau khi nối lại');
  // Rớt máy chủ một lát thì cuộc gọi không đứt.
  await c[1].js('{const o=WebSocket.prototype.send;WebSocket.prototype.send=function(x){window.__ws=this;return o.call(this,x)}}'); await doi(() => c[1].js('!!window.__ws'), 'nhịp ping', 6000); await c[1].js('__cu=__ws,__ws.close()'); await W(400); if (!(await c[1].js('VOI.trong'))) throw new Error('rớt mạng một chút mà mất cuộc gọi'); await doi(() => c[1].js('__ws!==__cu&&__ws.readyState===1&&VOI.ds().some(x=>x.tt==="toi")'), 'vào lại phòng', 9000); la(await nghe(c[1]), 'Hà,Linh', 'Nam rớt mạng rồi vào lại');
  // Vào ván: đêm không tiếng nào đi ra, sáng nói lại được.
  await c[0].bam('[data-l=may]'); await W(200); await buoc(c[0], 3); await c[0].bam('[data-l=batdau]'); for (const a of c) { await doi(() => a.js('document.body.dataset.pha==="xem"'), 'chia bài'); await a.giu('.la'); await doi(() => a.bam('[data-l=san]'), 'nút sẵn sàng', 6000); }
  await doi(() => c[0].js('document.body.dataset.pha==="dem"'), 'đêm'); await W(300); for (const a of c) if (await a.js("[...VOI.may.values()].some(x=>x.tx.sender.track)")) throw new Error('đêm mà tiếng vẫn đi ra'); la(await nghe(c[0]), '', 'ban đêm');
  await doi(() => c[0].js('document.body.dataset.pha==="ban"'), 'trời sáng', 70000); await W(600); la(await nghe(c[0]), 'Hà,Nam', 'trời sáng'); await c[0].chup('goi-5-sang');
  await c[2].js('VOI.roi()'); await doi(() => c[0].js('VOI.may.size===1'), 'Hà rời cuộc gọi', 5000); await c[2].bam('#mic'); await noi(c[2], 2); la(await nghe(c[2]), 'Linh,Nam', 'Hà vào lại');
  if (loi.length) throw new Error(loi.join('\n')); console.log('Đạt: gọi ba máy');
} catch (e) { console.error('HỎNG', e.message, loi.join('\n')); ma = 1; } dong(); process.exit(ma);
