// Bộ vẽ kiểu giấy cắt nhiều lớp. Mỗi hàm trả về một chuỗi SVG; trang đổi thành ảnh một lần rồi chỉ dịch chuyển ảnh,
// nên bóng đổ và vân giấy không làm chậm điện thoại.
const Ve = (() => {
  const M = {
    den: '#07100f', rung: '#0c1c1b', rung2: '#14302e', suong: '#2f6460', suong2: '#6fa49a', trang: '#e6efd6', trang2: '#b9cfb4',
    soi: '#e8513a', soi2: '#7d1f1b', dan: '#9fe0bd', dan2: '#2f7a62', den_nha: '#f3b765'
  };
  const f1 = n => Math.round(n * 10) / 10;
  const ngau = hat => () => { hat |= 0; hat = hat + 0x6D2B79F5 | 0; let t = Math.imul(hat ^ hat >>> 15, 1 | hat); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  const loc = `
    <filter id="bong" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#000" flood-opacity=".55"/></filter>
    <filter id="nhoe" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="16"/></filter>
    <filter id="nhoe2" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="giay" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 .95  0 0 0 .55 -.2"/></filter>`;
  const svg = (w, h, than, defs = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs>${loc}${defs}</defs>${than}</svg>`;
  const doc = (id, a, b, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const tron = (id, ds, cx = .5, cy = .5) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".5">${ds.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
  const guong = (than, truc) => `${than}<g transform="translate(${2 * truc - .8} 0) scale(-1 1)">${than}</g>`;

  // Cây khô: mỗi cành là một dải cong thuôn nhọn, mọc từ trong lòng cành mẹ. Cành chạm mép trong thì tự quắp lên, nên không che giữa màn.
  function cayKho(x0, y0, dai0, day0, goc0, hat, { huong = 1, mep = 1e9, tang = 4, thua = 1 } = {}) {
    const r = ngau(hat); let d = '';
    const canh = (x, y, goc, dai, day, t) => {
      const n = 14, tr = [], ph = [], con = []; let cong = (r() - .5) * .16, ben = r() < .5 ? -1 : 1;
      for (let i = 0; i <= n; i++) {
        const k = i / n, w = day / 2 * Math.pow(1 - k, .8) + (t === 0 && i === 0 ? day * .35 : 0);
        tr.push([x + Math.cos(goc) * w, y + Math.sin(goc) * w]); ph.push([x - Math.cos(goc) * w, y - Math.sin(goc) * w]);
        if (t < tang && i > 2 && i < n - 1 && i % (t ? 3 : 2) === 0) { con.push([x, y, goc + ben * (.65 + r() * .5), dai * (.62 - k * .3) * (.75 + r() * .4) * thua, Math.max(2, w * 1.25)]); ben = -ben; }
        x += Math.sin(goc) * dai / n; y -= Math.cos(goc) * dai / n;
        if (r() < .3) cong = (r() - .5) * (t ? .34 : .2);
        goc += cong; const xa = huong * x - mep; if (xa > -60 && Math.sin(goc) * huong > 0) goc -= huong * .22;
      }
      const p = [...tr, ...ph.reverse()], g = (a, b) => f1((a[0] + b[0]) / 2) + ' ' + f1((a[1] + b[1]) / 2);
      d += 'M' + g(p[p.length - 1], p[0]); p.forEach((q, i) => d += `Q${f1(q[0])} ${f1(q[1])} ${g(q, p[(i + 1) % p.length])}`); d += 'Z';
      con.forEach(c => canh(...c, t + 1));
    };
    canh(x0, y0, goc0, dai0, day0, 0); return d;
  }

  // Cây thông: mép răng cưa rủ xuống, hơi lệch cho giống cắt tay.
  function thong(x, y, cao, hat) {
    const r = ngau(hat), tang = 7, trai = [], phai = [];
    for (let i = 0; i < tang; i++) {
      const t = (i + 1) / tang, w = cao * .23 * Math.pow(t, .85) * (.88 + r() * .24), yy = y - cao * (1 - t * .93);
      trai.push(`Q${f1(x - w * .45)} ${f1(yy - cao * .035)} ${f1(x - w)} ${f1(yy + cao * .018)}L${f1(x - w * .42)} ${f1(yy - cao * .006)}`);
      phai.unshift(`L${f1(x + w)} ${f1(yy + cao * .018)}Q${f1(x + w * .45)} ${f1(yy - cao * .035)} ${f1(x + w * .36)} ${f1(yy - cao * .07)}`);
    }
    return `M${f1(x)} ${f1(y - cao)}${trai.join('')}L${f1(x - cao * .02)} ${y}L${f1(x + cao * .02)} ${y}L${f1(x + cao * .09)} ${f1(y - cao * .076)}${phai.join('')}Z`;
  }
  const rungThong = (w, y, cao, buoc, hat) => { const r = ngau(hat); let d = ''; for (let x = -10; x < w + 20; x += buoc * (.7 + r() * .6)) d += thong(x, y + r() * 14, cao * (.65 + r() * .55), hat + x | 0); return d; };

  // Nhà cổ tích: mái nhọn võng, ống khói vẹo. Trả về thân, và riêng cửa sổ để tắt đèn từng nhà.
  function nha(x, y, w, h, kieu, a = 'url(#tuong)', b = 'url(#mai)') {
    const m = h * .62, t = h - m, L = x - w / 2, R = x + w / 2, o = w * .16, dinh = x + w * (kieu % 2 ? .07 : -.07);
    const than = `<g>
      <path d="M${f1(x + w * .2)} ${f1(y - h * .94)}l${f1(w * .03)} ${f1(-h * .16)}l${f1(w * .15)} ${f1(h * .012)}l${f1(-w * .02)} ${f1(h * .42)}z" fill="${b}"/>
      <path d="M${f1(L)} ${y + 4}L${f1(L - w * .03)} ${f1(y - t - 4)}L${f1(R + w * .03)} ${f1(y - t - 4)}L${f1(R)} ${y + 40}L${f1(L)} ${y + 40}Z" fill="${a}"/>
      <path d="M${f1(L - o)} ${f1(y - t + 6)}Q${f1(x - w * .2)} ${f1(y - t - m * .42)} ${f1(dinh)} ${f1(y - h)}Q${f1(x + w * .2)} ${f1(y - t - m * .42)} ${f1(R + o)} ${f1(y - t + 6)}Q${f1(x)} ${f1(y - t - 7)} ${f1(L - o)} ${f1(y - t + 6)}Z" fill="${b}"/>
      <path d="M${f1(dinh)} ${f1(y - h)}Q${f1(x - w * .2)} ${f1(y - t - m * .42)} ${f1(L - o)} ${f1(y - t + 6)}" fill="none" stroke="#b5dccb" stroke-opacity=".75" stroke-width="2.4"/>
    </g>`;
    const cs = (cx, cy, cw, ch) => `<path d="M${f1(cx - cw / 2)} ${f1(cy)}v${f1(-ch * .62)}q${f1(cw / 2)} ${f1(-ch * .5)} ${f1(cw)} 0v${f1(ch * .62)}z"/>`;
    const so = kieu === 1 ? cs(x - w * .22, y - t * .38, w * .2, t * .5) + cs(x + w * .22, y - t * .38, w * .2, t * .5) : cs(x + (kieu === 2 ? w * .16 : -w * .16), y - t * .36, w * .24, t * .52);
    const gac = cs(x, y - t - m * .22, w * .15, h * .15);
    const go = `<g stroke="${M.rung}" stroke-width="${f1(w * .03)}" fill="none"><path d="M${f1(L + w * .04)} ${f1(y - t)}V${y + 4}M${f1(R - w * .04)} ${f1(y - t)}V${y + 4}M${f1(L)} ${f1(y - t * .93)}H${f1(R)}"/></g>`;
    const cua = kieu === 1 ? '' : cs(x + (kieu === 2 ? -w * .2 : w * .2), y + 3, w * .24, t * .72);
    return { than: than + go + `<g fill="${M.rung}">${so}${gac}${cua}</g>`, den: so + gac };
  }

  // Đầu Sói nhìn thẳng, nửa trái rồi lật gương quanh x=0. Khung khoảng 400 x 430, mắt ở y=0.
  const SOI = {
    long: 'M0 -92L-26 -112L-40 -98L-58 -126Q-92 -196 -122 -238Q-150 -160 -146 -96L-160 -72L-154 -58L-182 -30L-168 -22L-200 20L-180 22L-204 72L-178 64L-190 120L-158 100L-160 152L-126 124L-116 176L-86 142L-62 196L-40 160L-22 206L0 178Z',
    tai: 'M-72 -118Q-98 -170 -118 -204Q-134 -150 -126 -98Q-104 -92 -72 -118Z',
    ma: 'M0 -78L-22 -90L-52 -72L-104 -62L-126 -26L-112 -16L-146 22L-120 26L-142 70L-108 66L-110 108L-78 92L-62 132L-40 112L-26 148L0 128Z',
    mom: 'M0 -62Q-26 -40 -30 2Q-34 34 -58 52Q-60 80 -38 96Q-18 110 0 108Z',
    mui: 'M0 58Q-26 54 -28 68Q-24 84 0 92Z',
    mieng: 'M0 92Q-4 104 -20 103Q-38 100 -52 82',
    nanh: 'M-30 100L-25 122L-17 104Z',
    mat: 'M-104 -14Q-72 -34 -36 4Q-66 16 -104 -14Z',
    con: 'M-68 -20Q-60 -6 -66 7Q-76 -4 -68 -20Z',
    khep: 'M-102 -8Q-72 14 -38 4',
    may: 'M-116 -36Q-76 -52 -30 -8Q-72 -30 -116 -36Z'
  };
  const nuaSoi = (d, thuoc) => guong(`<path d="${d}" ${thuoc}/>`, 0);
  const dauSoi = () => `
    <g filter="url(#bong)">${nuaSoi(SOI.long, 'fill="url(#long)"')}</g>
    ${nuaSoi(SOI.tai, 'fill="url(#taiTrong)"')}
    <g filter="url(#bong)">${nuaSoi(SOI.ma, 'fill="url(#ma)"')}</g>
    <g filter="url(#bong)">${nuaSoi(SOI.mom, 'fill="url(#mom)"')}</g>
    ${nuaSoi(SOI.may, `fill="${M.den}"`)}${nuaSoi(SOI.mui, `fill="${M.den}"`)}
    ${nuaSoi(SOI.mieng, `fill="none" stroke="${M.den}" stroke-width="4" stroke-linecap="round"`)}${nuaSoi(SOI.nanh, `fill="${M.trang}"`)}`;
  const matSoi = () => `<g filter="url(#nhoe)" opacity=".85">${nuaSoi(SOI.mat, `fill="${M.soi}"`)}</g>${nuaSoi(SOI.mat, 'fill="url(#matS)"')}${nuaSoi(SOI.con, `fill="${M.den}"`)}`;
  const matKhep = () => nuaSoi(SOI.khep, `fill="none" stroke="${M.den}" stroke-width="6" stroke-linecap="round"`);
  const defSoi = doc('long', '#24504c', '#0a1817') + doc('ma', '#3a716a', '#122a28') + doc('mom', '#6f9f94', '#23504b') + doc('taiTrong', '#8c332b', '#17393500') + doc('matS', '#ffd9a0', M.soi);

  const trang = (cx, cy, r, vong = true) => `
    <circle cx="${cx}" cy="${cy}" r="${r * 2.1}" fill="url(#hao)"/>
    ${vong ? [1.62, 1.38, 1.18].map((k, i) => `<circle cx="${cx}" cy="${cy}" r="${f1(r * k)}" fill="${M.trang2}" opacity="${.07 + i * .05}"/>`).join('') : ''}
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#mt)"/>
    <g fill="#8fae9b" opacity=".34"><circle cx="${cx - r * .32}" cy="${cy - r * .28}" r="${r * .2}"/><circle cx="${cx + r * .34}" cy="${cy + r * .08}" r="${r * .27}"/><circle cx="${cx - r * .16}" cy="${cy + r * .46}" r="${r * .15}"/><circle cx="${cx + r * .1}" cy="${cy - r * .55}" r="${r * .1}"/><circle cx="${cx - r * .6}" cy="${cy + r * .18}" r="${r * .09}"/></g>`;
  const defTrang = tron('hao', [[0, '#cfe6cf', .55], [.5, '#8fc4b4', .22], [1, '#8fc4b4', 0]]) + tron('mt', [[0, '#f8fbe9'], [.72, M.trang], [1, '#c2d6bb']], .42, .4);
  const sao = (w, h, n, hat) => { const r = ngau(hat); let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${f1(r() * w)}" cy="${f1(r() * h)}" r="${f1(.6 + r() * 1.3)}" opacity="${f1(.25 + r() * .7)}"/>`; return `<g fill="${M.trang}">${s}</g>`; };

  // ---------- Lá bài 600 x 900 ----------
  const W = 600, H = 900;
  const cong = k => `M${70 - k} ${742 + k * .5}V${250 - k}Q${70 - k} ${70 - k} 300 ${70 - k}Q${530 + k} ${70 - k} ${530 + k} ${250 - k}V${742 + k * .5}Z`;
  function khung(than, mau, defs) {
    const goc = `<path d="M34 118V34H118M34 60Q60 60 60 34" fill="none" stroke="${mau}" stroke-width="2.5"/><circle cx="47" cy="47" r="4" fill="${mau}"/>`;
    return svg(W, H, `
      <rect width="600" height="900" rx="34" fill="${M.den}"/>
      <g clip-path="url(#cua)">${than}<path d="${cong(0)}" fill="none" stroke="#000" stroke-opacity=".55" stroke-width="34" filter="url(#nhoe)"/></g>
      <path fill-rule="evenodd" d="M34 0H566A34 34 0 0 1 600 34V866A34 34 0 0 1 566 900H34A34 34 0 0 1 0 866V34A34 34 0 0 1 34 0Z ${cong(0)}" fill="url(#bia)" filter="url(#bong)"/>
      <path d="${cong(9)}" fill="none" stroke="${mau}" stroke-width="3"/><path d="${cong(17)}" fill="none" stroke="${mau}" stroke-opacity=".4" stroke-width="1.5"/>
      <rect x="22" y="22" width="556" height="856" rx="20" fill="none" stroke="${mau}" stroke-opacity=".55" stroke-width="2"/>
      ${goc}<g transform="translate(600 0) scale(-1 1)">${goc}</g>
            <rect width="600" height="900" rx="34" filter="url(#giay)" opacity=".22" clip-path="url(#ngoai)"/>`,
      `<clipPath id="cua"><path d="${cong(0)}"/></clipPath><clipPath id="ngoai"><rect width="600" height="900" rx="34"/></clipPath>${doc('bia', '#17302d', '#0b1817')}${defs}`);
  }

  function baiSoi() {
    const n = nha(300, 716, 74, 92, 0, '#0a1615', '#050b0b');
    return khung(`
      <rect width="600" height="800" fill="url(#troi)"/>${sao(600, 420, 60, 8)}
      ${trang(300, 268, 158)}
      <path d="${rungThong(600, 560, 250, 46, 21)}" fill="#2c625c" opacity=".75"/>
      <rect y="360" width="600" height="240" fill="url(#suongD)"/>
      <g transform="translate(300 372) scale(1.12)">${dauSoi()}${matSoi()}</g>
      <rect y="470" width="600" height="180" fill="url(#suongD)" opacity=".7"/>
      <g filter="url(#bong)"><path d="${thong(84, 716, 300, 3)}${thong(158, 722, 214, 5)}${thong(520, 716, 316, 9)}${thong(446, 722, 206, 12)}${thong(26, 730, 236, 14)}${thong(580, 730, 230, 15)}" fill="url(#rungG)"/></g>
      <g filter="url(#bong)"><path d="M0 720Q150 676 300 704T600 706V800H0Z" fill="#0a1716"/></g>
      ${n.than}<g fill="${M.den_nha}" filter="url(#nhoe)" opacity=".9">${n.den}</g><g fill="#ffdf9c">${n.den}</g>
      <path d="M286 716Q270 736 300 762" stroke="${M.den_nha}" stroke-opacity=".35" stroke-width="7" fill="none" filter="url(#nhoe2)"/>`,
      M.soi,
      doc('troi', '#7d2a22', '#1d3b38') + doc('rungG', '#17403b', '#061110') + `<linearGradient id="suongD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb0a4" stop-opacity="0"/><stop offset=".75" stop-color="#7fb0a4" stop-opacity=".34"/><stop offset="1" stop-color="#7fb0a4" stop-opacity="0"/></linearGradient>` + defSoi + defTrang);
  }

  function baiTien() {
    // Người đội mũ trùm, mặt chìm trong bóng, hai tay ôm quả cầu. Trong cầu là đôi mắt Sói.
    const ao = 'M0 -262C-46 -262 -92 -214 -106 -146C-118 -92 -112 -58 -128 -22C-150 24 -214 44 -238 128C-254 188 -258 300 -262 372L0 372Z';
    const vien = 'M0 -222C-40 -218 -74 -176 -82 -122C-90 -70 -70 -30 0 6Z';
    const mat = 'M0 -196C-30 -192 -58 -160 -62 -116C-66 -72 -44 -44 0 -24Z';
    const tay = 'M-262 372C-260 262 -236 176 -186 142C-160 126 -130 128 -118 142C-108 176 -112 214 -126 250C-150 300 -160 330 -164 372Z';
    const long = 'M-118 142C-142 136 -152 158 -150 190C-148 226 -138 244 -126 250C-112 214 -108 176 -118 142Z';
    const ngon = [0, 1, 2, 3].map(i => `M-134 ${156 + i * 23}Q-104 ${138 + i * 24} ${-72 - (i === 3 ? 8 : i === 0 ? 4 : 0)} ${152 + i * 21}`).join('');
    const nep = [[-70, -10, -120, 150, -170, 372], [-44, 0, -70, 60, -96, 120]].map(a => `M${a[0]} ${a[1]}Q${a[2]} ${a[3]} ${a[4]} ${a[5]}`).join('');
    const pha = [-2, -1, 0, 1, 2].map(i => { const a = i * .36, x = 300 + Math.sin(a) * 214, y = 330 - Math.cos(a) * 214, r = i ? 17 : 25;
      return `<g transform="translate(${f1(x)} ${f1(y)})"><circle r="${r + 9}" fill="${M.dan}" opacity=".12"/><circle r="${r}" fill="#1c4a42"/>${i ? `<path d="M0 ${-r}A${r} ${r} 0 0 ${i < 0 ? 0 : 1} 0 ${r}A${r * (Math.abs(i) === 2 ? 1.35 : 4)} ${r * (Math.abs(i) === 2 ? 1.35 : 4)} 0 0 ${i < 0 ? 1 : 0} 0 ${-r}Z" fill="${M.trang}"/>` : `<circle r="${r}" fill="${M.trang}"/>`}</g>`; }).join('');
    const r = ngau(31); let hat = ''; for (let i = 0; i < 34; i++) { const a = r() * 6.28, d = 120 + r() * 130; hat += `<circle cx="${f1(300 + Math.cos(a) * d)}" cy="${f1(586 + Math.sin(a) * d * .8)}" r="${f1(1 + r() * 2.6)}" opacity="${f1(.3 + r() * .6)}"/>`; }
    return khung(`
      <rect width="600" height="800" fill="url(#troiT)"/>${sao(600, 500, 90, 5)}
      <circle cx="300" cy="330" r="214" fill="none" stroke="${M.dan}" stroke-opacity=".28" stroke-width="2"/><circle cx="300" cy="330" r="178" fill="none" stroke="${M.dan}" stroke-opacity=".16" stroke-width="2" stroke-dasharray="3 12"/>
      ${pha}
      <g filter="url(#bong)">${guong(`<path d="M70 760C70 660 60 560 74 420C84 330 60 250 66 90L0 60V800Z" fill="url(#man)"/>`, 300)}</g>
      <g transform="translate(300 420)">
        <g filter="url(#bong)">${guong(`<path d="${ao}" fill="url(#ao)"/>`, 0)}</g>
        ${guong(`<path d="${nep}" fill="none" stroke="#7cc3aa" stroke-opacity=".22" stroke-width="4"/>`, 0)}
        <g filter="url(#bong)">${guong(`<path d="${vien}" fill="url(#vienM)"/>`, 0)}</g>
        ${guong(`<path d="${mat}" fill="url(#matT)"/>`, 0)}
        ${guong(`<path d="M-44 -98Q-28 -84 -12 -94" fill="none" stroke="${M.dan}" stroke-width="3.5" stroke-linecap="round"/><path d="M-38 -92l-4 9M-28 -89l-1 10M-18 -91l3 9" stroke="${M.dan}" stroke-width="2.4" stroke-linecap="round"/>`, 0)}
        <path d="M0 -150Q15 -138 0 -122Q-15 -138 0 -150Z" fill="${M.dan}"/><circle cy="-137" r="4" fill="${M.den}"/>
        <path d="M-9 -58Q0 -53 9 -58" stroke="${M.dan}" stroke-opacity=".7" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>
      <circle cx="300" cy="586" r="230" fill="url(#cauS)"/>
      <circle cx="300" cy="586" r="96" fill="url(#cau)"/>
      <g clip-path="url(#trongC)"><path d="${rungThong(600, 690, 96, 24, 77)}" fill="#0e3a33" opacity=".8"/><g transform="translate(300 592) scale(.36)" opacity=".92">${nuaSoi(SOI.long, 'fill="#0c2c28"')}${nuaSoi(SOI.mat, `fill="${M.soi}"`)}</g></g>
      <path d="M232 540Q252 506 292 502" stroke="#fff" stroke-opacity=".85" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="300" cy="586" r="96" fill="none" stroke="#e9fff2" stroke-opacity=".7" stroke-width="2.5"/>
      <g fill="${M.dan}">${hat}</g>
      <g transform="translate(300 420)" filter="url(#bong)">${guong(`<path d="${tay}" fill="url(#tay)"/><path d="${long}" fill="#0b2a25"/><path d="${ngon}" fill="none" stroke="#0b2a25" stroke-width="21.5" stroke-linecap="round"/><path d="${ngon}" fill="none" stroke="#8ccbb0" stroke-width="18" stroke-linecap="round"/>`, 0)}</g>`,
      M.dan,
      doc('troiT', '#0f2f33', '#1f5b50') + doc('ao', '#3b8a74', '#0a201d') + doc('vienM', '#7fc7ab', '#276353') + doc('matT', '#040b0a', '#174238') + doc('man', '#123a35', '#071615', 1, 0) + doc('tay', '#6fb89c', '#17473a') +
      tron('cauS', [[0, '#c9ffe2', .75], [.42, '#8ff0c4', .38], [1, '#8ff0c4', 0]]) + tron('cau', [[0, '#f2fff6'], [.55, '#a6ecc9'], [1, '#2d8468']], .42, .36) + `<clipPath id="trongC"><circle cx="300" cy="586" r="94"/></clipPath>`);
  }

  // Lưng bài: con mắt nhắm trong trăng khuyết, cành gai đối xứng hai chiều.
  function lung() {
    const goc = `<path d="${cayKho(300, 462, 410, 44, .1, 41, { mep: 560, tang: 3 })}" fill="#0c1f1d"/>`, mot = goc + `<g transform="translate(600 0) scale(-1 1)">${goc}</g>`;
    return svg(W, H, `
      <rect width="600" height="900" rx="34" fill="url(#bia)"/>
      <g clip-path="url(#ngoai)"><g filter="url(#bong)">${mot}<g transform="translate(0 900) scale(1 -1)">${mot}</g></g>
      <circle cx="300" cy="450" r="210" fill="url(#hao)"/></g>
      <g filter="url(#bong)"><circle cx="300" cy="450" r="128" fill="#0d1f1d"/></g>
      <circle cx="300" cy="450" r="112" fill="url(#mt)"/>
      <g stroke="${M.den}" stroke-width="7" stroke-linecap="round" fill="none"><path d="M222 440Q300 512 378 440"/><path d="M240 459l-13 17M268 472l-7 20M300 477v22M332 472l7 20M360 459l13 17"/></g>
      <rect x="22" y="22" width="556" height="856" rx="20" fill="none" stroke="${M.trang2}" stroke-opacity=".6" stroke-width="2.5"/><rect x="34" y="34" width="532" height="832" rx="13" fill="none" stroke="${M.trang2}" stroke-opacity=".3" stroke-width="1.5"/>
      <rect width="600" height="900" filter="url(#giay)" opacity=".22" clip-path="url(#ngoai)"/>`,
      `<clipPath id="ngoai"><rect width="600" height="900" rx="34"/></clipPath>${doc('bia', '#1d423d', '#1d423d')}${defTrang}`);
  }

  // ---------- Cảnh vào đêm, 900 x 1600 ----------
  const CW = 900, CH = 1600;
  const troi = (a, b, c, saoN) => svg(CW, CH, `<rect width="900" height="1600" fill="url(#t)"/>${saoN ? sao(900, 900, saoN, 3) : ''}`, `<linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset=".72" stop-color="${c}"/></linearGradient>`);
  const NHA = [[170, 1218, 118, 158, 1], [318, 1182, 92, 128, 0], [452, 1214, 132, 196, 2], [596, 1180, 90, 126, 0], [742, 1222, 124, 164, 1]].map(a => nha(...a));
  const canhDem = {
    chieu: () => troi('#3a2b3f', '#a8493a', '#f0a76a', 0),
    dem: () => troi('#071519', '#12393c', '#3f7a72', 130),
    sang: () => troi('#5f8f8f', '#a9c3ac', '#f2dfb4', 0),
    trang: () => svg(700, 700, trang(350, 350, 160), defTrang),
    nui: () => svg(CW, CH, `<path d="M0 960Q120 850 230 900T450 800Q560 740 660 850T900 830V1600H0Z" fill="url(#g)"/><path d="${rungThong(900, 1075, 170, 42, 5)}M0 1060H900V1600H0Z" fill="#2b5f59"/>`, doc('g', '#3f7d75', '#1f4a46')),
    soi: () => svg(640, 640, `<g transform="translate(320 330) scale(1.32)">${dauSoi()}${matKhep()}</g>`, defSoi),
    mat: () => svg(640, 640, `<g transform="translate(320 330) scale(1.32)">${nuaSoi(SOI.ma.replace(/.*/, 'M-30 2Q-70 24 -112 -10Q-70 -40 -30 2Z'), 'fill="#2b5852"')}${matSoi()}</g>`, defSoi),
    suong: () => svg(1400, 420, [[260, 210, 300, 80], [640, 190, 360, 96], [1080, 220, 320, 84], [820, 250, 300, 60]].map(e => `<ellipse cx="${e[0]}" cy="${e[1]}" rx="${e[2]}" ry="${e[3]}" fill="url(#s)"/>`).join(''), tron('s', [[0, '#a8d3c5', .5], [.6, '#a8d3c5', .18], [1, '#a8d3c5', 0]])),
    rung: () => svg(CW, CH, `<g filter="url(#bong)"><path d="${rungThong(900, 1180, 230, 54, 40)}M0 1172H900V1600H0Z" fill="url(#g)"/></g>`, `<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="900" x2="0" y2="1300"><stop offset="0" stop-color="#1d4b46"/><stop offset="1" stop-color="#0f2a28"/></linearGradient>`),
    lang: () => svg(CW, CH, `<g filter="url(#bong)">${NHA[1].than}${NHA[3].than}</g><g filter="url(#bong)">${NHA[0].than}${NHA[4].than}${NHA[2].than}<path d="M0 1240Q200 1196 440 1212T900 1230V1600H0Z" fill="#0b1e1d"/></g>
      <path d="M430 1216Q400 1290 470 1350T380 1600H620Q640 1440 560 1360T486 1216Z" fill="#17393a"/>
      <g stroke="#0a1716" stroke-width="7" stroke-linecap="round" fill="none">${[[60, 1268], [110, 1262], [160, 1268], [700, 1270], [752, 1264], [806, 1270], [858, 1266]].map(p => `<path d="M${p[0]} ${p[1]}v-42"/>`).join('')}<path d="M46 1240Q110 1232 176 1244M690 1242Q770 1232 880 1244"/></g>`, doc('tuong', '#3f7a70', '#1d443f') + doc('mai', '#24544d', '#0f2826')),
    den: i => svg(CW, CH, `<g fill="${M.den_nha}" filter="url(#nhoe)" opacity=".85">${NHA[i].den}</g><g fill="#ffe2a6">${NHA[i].den}</g>`),
    cau: () => svg(500, 500, `<circle cx="250" cy="250" r="240" fill="url(#a)"/><circle cx="250" cy="250" r="50" fill="url(#b)"/><path d="M214 230Q224 208 246 206" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><g transform="translate(250 254)"><path d="M-30 0Q0 -27 30 0Q0 27 -30 0Z" fill="#0d3a31"/><circle r="11" fill="${M.trang}"/><circle r="5" fill="#0d3a31"/></g>`, tron('a', [[0, '#c9ffe2', .7], [.3, '#8ff0c4', .3], [1, '#8ff0c4', 0]]) + tron('b', [[0, '#f2fff6'], [.6, '#a6ecc9'], [1, '#2d8468']], .42, .36)),
    trai: () => svg(CW, CH, `<g filter="url(#bong)"><path d="${cayKho(40, 1480, 1240, 120, -.03, 7, { mep: 330, thua: .85 })}" fill="${M.den}"/><path d="M0 1420Q160 1400 300 1490T560 1600H0Z" fill="${M.den}"/></g>`),
    phai: () => svg(CW, CH, `<g filter="url(#bong)"><path d="${cayKho(872, 1500, 1120, 104, .03, 29, { huong: -1, mep: -590, thua: .85 })}" fill="${M.den}"/><path d="M900 1430Q740 1410 600 1500T340 1600H900Z" fill="${M.den}"/></g>`),
    // Lớp riêng cho từng chế độ: One Night (vòng trăng bạc), Nhiều Đêm (đống lửa giữa làng), Hành Quyết (giá treo cổ pháp trường).
    cheOn: () => {
      const saoBac = [[185, 225, 11], [715, 225, 11], [155, 555, 8], [745, 555, 8], [450, 95, 13]].map(([x, y, r]) =>
        `<path d="M${x} ${y - r}Q${x + r * .22} ${y - r * .22} ${x + r} ${y}Q${x + r * .22} ${y + r * .22} ${x} ${y + r}Q${x - r * .22} ${y + r * .22} ${x - r} ${y}Q${x - r * .22} ${y - r * .22} ${x} ${y - r}Z"/>`
      ).join('');
      const luoiLiem = (x, y, r, dir) => `<path d="M${x} ${y - r}A${r} ${r} 0 0 ${dir ? 1 : 0} ${x} ${y + r}A${f1(r * 1.35)} ${f1(r * 1.35)} 0 0 ${dir ? 0 : 1} ${x} ${y - r}Z"/>`;
      return svg(CW, CH, `
        <ellipse cx="450" cy="400" rx="460" ry="380" fill="url(#onHao)"/>
        <g fill="none" stroke="#dedaf7">
          <circle cx="450" cy="390" r="245" stroke-opacity=".28" stroke-width="2"/>
          <circle cx="450" cy="390" r="295" stroke-opacity=".34" stroke-width="2" stroke-dasharray="4 14"/>
          <circle cx="450" cy="390" r="355" stroke-opacity=".18" stroke-width="1.5"/>
          <path d="M95 390H175M725 390H805" stroke-opacity=".24" stroke-width="1.5"/>
        </g>
        <g fill="#e6e2ff" opacity=".62">${saoBac}${luoiLiem(155, 390, 17, 1)}${luoiLiem(745, 390, 17, 0)}</g>
        <g fill="#e6e2ff" opacity=".55">${sao(900, 740, 48, 73)}</g>`,
        tron('onHao', [[0, '#b8aee6', .24], [.55, '#59468a', .14], [1, '#59468a', 0]]));
    },
    cheNd: () => {
      const r = ngau(61); let tan = '';
      for (let i = 0; i < 16; i++) tan += `<circle cx="${f1(382 + r() * 136)}" cy="${f1(1055 + r() * 175)}" r="${f1(1.6 + r() * 3)}" opacity="${f1(.35 + r() * .55)}"/>`;
      return svg(CW, CH, `
        <circle cx="450" cy="1315" r="380" fill="url(#ndLua)"/>
        <ellipse cx="450" cy="1370" rx="96" ry="26" fill="#17110a" stroke="#664b2d" stroke-width="3" stroke-opacity=".6"/>
        <g filter="url(#bong)">
          <path d="M372 1366L516 1334L526 1354L380 1384Z" fill="#2c1a0d"/>
          <path d="M382 1334L528 1366L520 1384L374 1352Z" fill="#3e2613"/>
          <path d="M402 1358L498 1350L502 1368L404 1376Z" fill="#24150a"/>
          <path d="M386 1336L522 1366" stroke="#c97d38" stroke-opacity=".55" stroke-width="2.5" fill="none"/>
        </g>
        <g filter="url(#bong)">
          <path d="M396 1356Q386 1312 418 1288Q412 1314 428 1308Q432 1258 454 1232Q474 1264 474 1302Q492 1294 496 1276Q514 1310 502 1356Q450 1374 396 1356Z" fill="url(#ngon1)"/>
          <path d="M414 1356Q412 1322 434 1306Q438 1280 453 1262Q468 1286 468 1310Q484 1304 486 1356Q450 1368 414 1356Z" fill="url(#ngon2)"/>
          <path d="M432 1356Q434 1326 452 1302Q468 1324 468 1356Q450 1364 432 1356Z" fill="#ffe49c"/>
        </g>
        <g fill="#ffbe5c">${tan}</g>`,
        tron('ndLua', [[0, '#ffba52', .52], [.34, '#d97224', .24], [.7, '#7d3410', .08], [1, '#7d3410', 0]]) +
        doc('ngon1', '#e05822', '#9c2c12') + doc('ngon2', '#ffbc47', '#de6a1e'));
    },
    cheHq: () => svg(CW, CH, `
      <rect width="900" height="440" fill="url(#hqTroi)"/>
      <g filter="url(#bong)">
        <path d="M74 232H116V1380H74Z" fill="url(#hqGo)"/>
        <path d="M48 238H348L336 274H48Z" fill="url(#hqGo)"/>
        <path d="M112 388L218 272H252L112 424Z" fill="#240c0f"/>
        <path d="M114 238V1370M52 242H344" stroke="#c9804a" stroke-opacity=".38" stroke-width="2.5" fill="none"/>
        <rect x="252" y="232" width="16" height="48" rx="3" fill="#6b3b24"/>
        <path d="M260 278V398" stroke="#b88962" stroke-width="6" stroke-linecap="round"/>
        <path d="M253 398H267M253 406H267M253 414H267" stroke="#8a5d3d" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M260 416C240 418 234 446 244 468C252 484 268 484 276 468C286 446 280 418 260 416Z" fill="none" stroke="#b88962" stroke-width="5.5"/>
      </g>
      <circle cx="696" cy="434" r="96" fill="url(#hqDen)"/>
      <g filter="url(#bong)">
        <path d="M780 342H814V1380H780Z" fill="url(#hqGo)"/>
        <path d="M784 366Q736 356 696 382" stroke="#5c2d1f" stroke-width="8" fill="none" stroke-linecap="round"/>
        <path d="M784 366Q736 356 696 382" stroke="#c9804a" stroke-opacity=".42" stroke-width="2" fill="none"/>
        <path d="M696 382V402M682 406H710L704 456H688Z" fill="#291012" stroke="#c9804a" stroke-width="2.5"/>
        <path d="M687 412H705L701 449H691Z" fill="url(#hqKinh)"/>
        <path d="M676 406L696 392L716 406Z" fill="#3a1618" stroke="#c9804a" stroke-opacity=".55" stroke-width="2"/>
      </g>`,
      '<linearGradient id="hqTroi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#52101a" stop-opacity=".4"/><stop offset="1" stop-color="#52101a" stop-opacity="0"/></linearGradient>' + doc('hqGo', '#381517', '#160709') +
      doc('hqKinh', '#f5b878', '#b83224') + tron('hqDen', [[0, '#e8683a', .34], [.55, '#8c221b', .12], [1, '#8c221b', 0]]))
  };
  return { M, NHA, CW, CH, baiSoi, baiTien, lung, canh: canhDem, dung: { khung, doc, tron, guong, defTrang, trang, sao, thong, rungThong, nha, SOI, nuaSoi, dauSoi, matSoi, defSoi } };
})();
