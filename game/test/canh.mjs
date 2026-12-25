// Dựng một cảnh bất kỳ trên màn hình thật mà không cần chơi tới đó: đường truyền giả gửi thẳng trạng thái đã soạn.
export async function moCanh(c, xem, GOC, W) {
  await c.g('Page.addScriptToEvaluateOnNewDocument', { source: `if(new URLSearchParams(location.search).get('may')){localStorage.setItem('wolfhour'+new URLSearchParams(location.search).get('may')+'-ten','An');
    window.WebSocket=class{constructor(){this.readyState=1;window.__ws=this;setTimeout(()=>this.onopen?.({}),20)}send(x){(window.__gui||=[]).push(x);if(x[0]==='{'&&JSON.parse(x).t==='vao')setTimeout(()=>window.__dat(window.__x),20)}close(){}};window.WebSocket.OPEN=1;
    window.__x=${JSON.stringify(xem)};window.__dat=m=>{const l=Date.now()-m.now,k=JSON.parse(JSON.stringify(m));k.now+=l;for(const t of ['han','tu'])if(k[t])k[t]+=l;window.__ws.onmessage({data:JSON.stringify(k)})}}` });
  await c.g('Page.navigate', { url: `${GOC}/?may=canh${c.k}${c.them || ''}` }); for (let i = 0; i < 60 && !(await c.js(`!!window.__x&&!!document.getElementById('tenToi')&&document.readyState==='complete'&&location.search.includes('canh')`).catch(() => false)); i++) await W(100); await W(150);
  await c.js("document.querySelector('#tenToi').value='An';document.querySelector('[data-l=tao]').click()"); await W(900);
}
