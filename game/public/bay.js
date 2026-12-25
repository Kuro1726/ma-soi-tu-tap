// Lá bài bay trên bàn Hành Quyết: từ bộ bài về tay khi rút, từ người đánh ra giữa bàn rồi về chỗ người nhận hoặc chồng bỏ.
// Không chặn tay bấm. Máy bật giảm chuyển động thì chỉ kêu tiếng, không bay.
const taoBay = ({ anh, ten, dau, lung, keu }) => {
  let doi = [], ban = false, dang = [], gioGiau;
  // Lá của mình đang trên đường về: chỗ của nó trên tay để trống tới khi lá đáp xuống. Dùng một thẻ style nên bàn vẽ lại giữa chừng vẫn trống.
  const giau = new Set(), the = document.head.appendChild(document.createElement('style')), veGiau = () => { const s = [...giau].map(l => `.tay .q[data-x="${l}"]`).join(); the.textContent = s ? `:is(${s}){background:#0000001a!important;border:2px dashed #7d6a5a!important;box-shadow:none!important;animation:none}:is(${s})>*{opacity:0}` : ''; };
  const den = x => typeof x === 'object' ? x.den : x, soLa = k => typeof k === 'string' && k.startsWith('tay:') ? k.slice(4) : null;
  const hien = k => { const l = soLa(k); if (l && giau.delete(l)) veGiau(); }, hienHet = () => { clearTimeout(gioGiau); giau.clear(); veGiau(); };
  const tam = e => { const r = e?.getBoundingClientRect(); return r?.width ? [r.x + r.width / 2, r.y + r.height / 2, r.width] : null; };
  // Chỗ trên bàn: số là ghế, 'rut' là bộ bài, 'bo' là chồng bỏ, 'tay' là bài trên tay mình, 'tay:12' là đúng lá số 12.
  const cho = k => tam(typeof k === 'number' ? document.querySelector(`.gh[data-x="${k}"]`) : k === 'rut' || k === 'bo' ? document.querySelector(`.chong.${k}`) : k?.startsWith('tay:') ? document.querySelector(`.tay .q[data-x="${k.slice(4)}"]`) : k === 'tay' ? document.querySelector('.tay') : null);
  const giua = () => tam(document.querySelector('.vong')) || [innerWidth / 2, innerHeight * .4, 0], o = ([x, y], k, r = 0) => `translate(${x}px,${y}px) translate(-50%,-50%) scale(${k}) rotate(${r}deg)`;
  const nhay = (k, kieu) => { const e = typeof k === 'number' ? document.querySelector(`.gh[data-x="${k}"]`) : k === 'bo' ? document.querySelector('.chong.bo') : null; e?.animate(kieu === 'hai' ? [{ transform: 'none' }, { transform: 'translateX(-4px) rotate(-1.5deg)' }, { transform: 'translateX(4px) rotate(1.5deg)' }, { transform: 'none' }] : [{ transform: 'none' }, { transform: 'scale(1.07)', filter: 'brightness(1.5)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); };
  function la(lop, trong, khung, dai, xong, tre = 0) {
    const e = document.createElement('div'); e.className = lop; e.innerHTML = trong; document.body.append(e);
    const an = e.animate(khung, { duration: dai, delay: tre, fill: 'both' }), het = () => { e.remove(); dang = dang.filter(x => x !== an); xong?.(); };
    dang.push(an); an.onfinish = het; an.oncancel = () => { e.remove(); dang = dang.filter(x => x !== an); };
  }
  // Lá nhỏ bay thẳng từ chỗ này sang chỗ kia, hơi cong lên.
  function nho(x, nhanh, xong) {
    if (soLa(x.den)) return veTay(x, nhanh, xong);
    const a = cho(x.tu), b = cho(x.den); if (!a || !b) { xong(); return; }
    const rong = Math.max(30, Math.min(46, cho('rut')?.[2] || 40)), gi = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 26], ngua = x.la && x.la !== 'up';
    if (x.keu) keu(x.keu, { tre: x.tre || 0, to: x.to ?? 1 });
    const dai = (x.tu === 'rut' ? 600 : 430) / nhanh;
    la('lanho', `<img alt="" src="${ngua ? anh(x.la) : lung()}" style="width:${rong}px">`, [{ transform: o(a, .9), opacity: .4, easing: 'cubic-bezier(.3,.7,.4,1)' }, { transform: o(gi, 1.25, 8), opacity: 1, offset: .45, easing: 'cubic-bezier(.5,0,.7,.6)' }, { transform: o(b, .85, 0), opacity: .9 }], dai, () => { nhay(x.den); xong(); }, x.tre || 0);
  }
  // Lá về tay mình: úp mặt rời chỗ cũ, to dần theo đường bay, tới nơi mới lật cho chủ nó xem.
  function veTay(x, nhanh, xong) {
    const q = () => document.querySelector(`.tay .q[data-x="${soLa(x.den)}"]`), a = cho(x.tu), r = q()?.getBoundingClientRect(); if (!a || !r?.width) { hien(x.den); xong(); return; }
    const w = Math.max(44, Math.min(r.width, r.height / 1.5)), b = [r.x + r.width / 2, r.y + r.height / 2], k0 = Math.min(1, a[2] / w, .9), dai = 1000 / nhanh, tre = x.tre || 0, tren = [a[0] + (b[0] - a[0]) * .1, a[1] - 24], gi = [a[0] + (b[0] - a[0]) * .72, Math.min(a[1], b[1]) + Math.abs(b[1] - a[1]) * .45];
    keu(x.keu || 'rut', { tre, to: x.to ?? 1 }); keu('lat', { tre: tre + dai * .6, to: .7 });
    la('lanho latve', `<div style="width:${w}px"><img alt="" src="${lung()}"><img alt="" src="${x.la && x.la !== 'up' ? anh(x.la) : lung()}"></div>`, [{ transform: o(a, k0), opacity: tre ? 0 : 1, easing: 'ease-out' }, { transform: o(tren, k0 * 1.12, -5), opacity: 1, offset: .16, easing: 'cubic-bezier(.45,0,.6,1)' }, { transform: o(gi, 1, 5), opacity: 1, offset: .55, easing: 'cubic-bezier(.2,.6,.3,1)' }, { transform: o(b, 1.06), opacity: 1, offset: .86 }, { transform: o(b, 1), opacity: 0 }], dai, xong, tre);
    const lat = document.body.lastElementChild.firstElementChild.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(0)', offset: .6, easing: 'ease-in-out' }, { transform: 'rotateY(180deg)' }], { duration: dai * .86, delay: tre, fill: 'both' });
    lat.onfinish = () => { hien(x.den); q()?.animate([{ opacity: .2 }, { opacity: 1 }], { duration: dai * .14 }); };
  }
  // Lá được đánh: phóng to ở giữa cho cả bàn đọc rồi về đích.
  function to(x, nhanh, xong) {
    const g = giua(), a = cho(x.tu) || g, b = cho(x.den), hu = x.la === 'soihu', s = hu ? 1.5 : 1, dai = (hu ? 2100 : 1300) / nhanh;
    keu(hu ? 'hu' : 'danh', hu ? { to: .8 } : {}); if (!hu && x.nhom) keu(x.nhom, { tre: dai * .2, to: .8 });
    if (x.trung !== undefined) setTimeout(() => nhay(x.trung, x.nhom === 'do' || x.nhom === 'tim' ? 'hai' : ''), dai * .5);
    if (b) keu('bo', { tre: dai * .88, to: .8 });
    la('labay', `<div class="lato"><img alt="" src="${anh(x.la)}">${dau(x.la)}<b>${ten(x.la)}</b></div>`, [{ transform: o(a, .25, -14), opacity: 0, easing: 'cubic-bezier(.2,.8,.3,1)' }, { transform: o(g, s, 0), opacity: 1, offset: .24, easing: 'linear' }, { transform: o(g, s * 1.03, 0), opacity: 1, offset: b ? .7 : .84, easing: 'ease-in' }, b ? { transform: o(b, .26, 6), opacity: .35 } : { transform: o(g, s * .92, 0), opacity: 0 }], dai, () => { nhay(x.den); xong(); });
  }
  function tiep() {
    const x = doi.shift(); ban = !!x; if (!x) return;
    if (document.hidden) { doi = []; ban = false; hienHet(); return; }
    const nhanh = doi.length > 5 ? 1.8 : doi.length > 2 ? 1.3 : 1;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { hienHet(); keu(x.la === 'soihu' ? 'hu' : x.kieu === 'to' ? 'danh' : x.keu || 'rut'); setTimeout(tiep, 120); return; }
    if (x.kieu === 'to') return to(x, nhanh, tiep);
    if (x.kieu === 'chia') { let con = x.ds.length; if (!con) return tiep(); keu('chia'); return x.ds.forEach((y, i) => nho({ tu: 'rut', den: den(y), la: y.la, to: .5, tre: i * 80 }, 1.2, () => { if (!--con) tiep(); })); }
    nho(x, nhanh, tiep);
  }
  return {
    them(ds) { doi = doi.concat(ds); while (doi.length > 12) hien(doi.shift().den); if (!ban) tiep(); },
    // Gọi trước khi bàn vẽ lại, để lá vừa rút không hiện sẵn trên tay. Quá 6 giây vẫn chưa bay tới thì cứ hiện ra.
    giau(ds) { for (const x of ds) for (const y of x.kieu === 'chia' ? x.ds : [x]) { const l = soLa(den(y)); if (l) giau.add(l); } if (!giau.size) return; veGiau(); clearTimeout(gioGiau); gioGiau = setTimeout(hienHet, 6000); },
    dung() { doi = []; ban = false; hienHet(); for (const a of [...dang]) a.cancel(); }
  };
};
