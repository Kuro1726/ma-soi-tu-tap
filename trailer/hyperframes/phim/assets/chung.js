// Phần dùng chung của ba cảnh đầu: máy quay 3D, điện thoại, lá bài, tin nhắn, chữ, tàn lửa. Mọi thứ tính theo giây t nên tua tới đâu cũng ra đúng hình đó.
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const kep = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), tr = (a, b, p) => a + (b - a) * p, doan = (t, a, b) => kep((t - a) / (b - a));
const em = p => p * p * (3 - 2 * p), ra = p => 1 - (1 - p) ** 4, vao = p => p ** 3, lo = p => 1 + 2.7 * (p - 1) ** 3 + 1.7 * (p - 1) ** 2; // lo: vọt quá đích rồi về
const ng = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const rung = (t, t0, bien, w, k) => (t < t0 ? 0 : bien * Math.exp(-(t - t0) * k) * Math.sin((t - t0) * w));
// Đường đi theo mốc: [[giây, x, y, z, ...], ...]. Phần tử cuối có thể là hàm nhịp của chặng đi tới mốc đó.
const duong = (K, t) => { let i = K.findLastIndex(k => t >= k[0]); const so = k => k.slice(1).filter(v => typeof v === 'number'); if (i < 0) return so(K[0]); if (i >= K.length - 1) return so(K.at(-1)); const a = K[i], b = K[i + 1], f = typeof b.at(-1) === 'function' ? b.at(-1) : em, p = f(doan(t, a[0], b[0])), B = so(b); return so(a).map((v, n) => tr(v, B[n], p)); };
const the = (html, cha = '#gioi') => { const d = document.createElement('div'); d.innerHTML = html.trim(); const e = d.firstChild; $(cha).append(e); return e; };
const VAI = { soi: 'Ma Sói', trom: 'Kẻ Trộm', dan: 'Dân Làng', tientri: 'Tiên Tri', baove: 'Bảo Vệ', gayroi: 'Kẻ Gây Rối', phuthuy: 'Phù Thủy', cupid: 'Cupid', thosan: 'Thợ Săn' };
const la = v => the(`<div class="la"><div class="sau"></div><div class="mat v-${v}"><b>${VAI[v]}</b></div></div>`);
const bien = x => the(`<div class="ten"><b>${x}</b></div>`);
const bong = (ai, x, xau) => the(`<div class="bong${xau ? ' xau' : ''}"><p>${ai ? `<small>${ai}</small>` : ''}${x}</p></div>`);
// Đặt một vật vào thế giới. ry = 180 là lật ngửa.
const dat = (e, mo, x, y, z = 0, s = 1, rx = 0, ry = 0, rz = 0) => { e.style.opacity = mo; if (mo > 0) e.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${s})`; };
// Lọc màu đặt lên từng mặt lá, vì đặt lên cả lá thì lá bị ép phẳng và chỉ còn thấy lưng
const loc = (e, f) => { for (const c of e.children) if (c.id !== 'kinhSoi') c.style.filter = f; };
const cham = (t, ds) => ds.forEach(([id, x, giu = .08]) => { const v = doan(t, x - .3, x), h = doan(t, x + giu, x + giu + .28), e = $(id); e.style.opacity = em(v) * (1 - h); e.style.transform = `scale(${tr(2.1, 1, em(v)) + h * 1.1})`; });

// Canh({ dai, may, dap, sang, ve }): may là đường máy quay [giây, x, y, tiến, dọc, ngang, xoay]; dap là các cú rung [giây, mạnh]; sang là các cú chớp [giây, sáng, tắt nhanh]
function Canh(c) {
  $$('.lop').forEach(e => { const z = +e.dataset.z; e.style.transform = `translate3d(0,0,${z}px) scale(${(1600 - z) / 1600})`; });
  const ctx = $('#tan').getContext('2d');
  const khung = t => {
    const m = duong(c.may, t), rx = c.dap.reduce((a, [x, b], i) => a + rung(t, x, b, 71 + i, 9), 0), ry = c.dap.reduce((a, [x, b], i) => a + rung(t, x, b * .8, 57 + i * 2, 9), 0);
    $('#gioi').style.transform = `translate3d(${540 + rx}px,${960 + ry}px,${m[2]}px) rotateX(${m[3]}deg) rotateY(${m[4]}deg) rotateZ(${m[5]}deg) translate3d(${-m[0]}px,${-m[1]}px,0)`; $('#troi').style.transform = `translateY(${(960 - m[1]) * .08}px) scale(1.08)`;
    $('#chop').style.opacity = Math.min(1, c.sang.reduce((a, [x, b, k = 12]) => a + (t < x ? 0 : b * Math.exp(-(t - x) * k)), 0));
    c.ve(t);
    // Tàn lửa hoặc đom đóm
    const nong = c.nong(t), mau = nong > .5 ? ['#ff8a4a', '#ffd08a'] : ['#bfe8cf', '#ffe9a8']; ctx.clearRect(0, 0, 1080, 1920); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 60; i++) { const v = .4 + ng(i + 9), y = 1980 - ((ng(i) * 2000 + t * 120 * v) % 2040), x = ng(i + 50) * 1080 + Math.sin(t * v * 1.6 + i) * 46; ctx.globalAlpha = .6 * (.35 + .65 * Math.abs(Math.sin(t * 2.2 * v + i))); ctx.fillStyle = mau[i % 3 ? 0 : 1]; ctx.beginPath(); ctx.arc(x, y, 1.5 + 3.6 * ng(i + 77) ** 2, 0, 7); ctx.fill(); }
    for (const [x, so, cx, cy, mt = '#ffb070'] of c.no || []) { const s = t - x; if (s < 0 || s > .9) continue; for (let i = 0; i < so; i++) { const g = ng(i + x * 10) * 6.283, l = (260 + 1000 * ng(i + 5)) * (1 - Math.exp(-s * 4)) / 1.6; ctx.globalAlpha = (1 - s / .9) ** 1.5; ctx.fillStyle = i % 2 ? mt : '#fff0c8'; ctx.beginPath(); ctx.arc(cx + Math.cos(g) * l, cy + Math.sin(g) * l + 500 * s * s, 2 + 5 * ng(i + 31), 0, 7); ctx.fill(); } }
  };
  const tl = gsap.timeline({ paused: true }), dong = { _t: 0, get t() { return this._t; }, set t(v) { this._t = v; khung(v); } }; tl.fromTo(dong, { t: 0 }, { t: c.dai, duration: c.dai, ease: 'none' }, 0);
  const tach = (s, chu) => { const e = $(s), x = chu ? [...e.textContent.normalize('NFC')] : e.textContent.split(' '); e.textContent = ''; return x.map((k, i) => { const o = document.createElement('span'); o.textContent = k; if (!chu && i) o.style.marginLeft = '.22em'; if (chu) o.dataset.layoutAllowOverlap = ''; e.append(o); return o; }); };
  c.cau?.forEach(([id, a, z]) => { const w = tach(id); tl.fromTo(w, { opacity: 0, scale: 1.35, filter: 'blur(10px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: .16, ease: 'power3.out', stagger: .07 }, a); if (z) tl.to(id, { opacity: 0, filter: 'blur(8px)', duration: .14, ease: 'power2.in' }, z); });
  // Bảng tên ván: từng chữ cái đập xuống rồi rơi khỏi màn
  if (c.ten) { const h1 = tach('#h1', 1), h2 = tach('#h2', 1); [h1, h2].forEach((h, n) => tl.fromTo(h, { scale: 2.6, opacity: 0, rotation: i => (i % 2 ? 9 : -9), filter: 'blur(14px)' }, { scale: 1, opacity: 1, rotation: 0, filter: 'blur(0px)', duration: .2, ease: 'power4.in', stagger: .028 }, n * .13)); tl.fromTo('#vb', { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: .3, ease: 'power3.out' }, .3); tl.to([...h1, ...h2], { y: 700, rotation: i => (i % 2 ? 14 : -14), opacity: 0, duration: .28, ease: 'power3.in', stagger: .012 }, 1.0).to('#vb', { opacity: 0, duration: .12 }, 1.02); }
  khung(0); window.__timelines = window.__timelines || {}; window.__timelines[$('#root').dataset.compositionId] = tl; tl.seek(0);
}
