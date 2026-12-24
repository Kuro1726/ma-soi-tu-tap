// Tên, lời nhắc và tranh của từng vai. Ma Sói và Tiên Tri đã vẽ xong; các lá khác là tranh tạm (bóng đen trước trăng).
const VAI = {
  soi: { ten: 'Ma Sói', anh: 'Werewolf', phe: 'soi', viec: 'Tìm đồng bọn. Nếu chỉ có một mình, được xem một lá giữa bàn.' },
  theosoi: { ten: 'Kẻ Theo Sói', anh: 'Minion', phe: 'soi', viec: 'Biết ai là Sói, Sói không biết bạn. Bạn chết mà Sói sống thì phe Sói vẫn thắng.' },
  tientri: { ten: 'Tiên Tri', anh: 'Seer', phe: 'dan', viec: 'Xem lá một người, hoặc hai lá giữa bàn.' },
  trom: { ten: 'Kẻ Trộm', anh: 'Robber', phe: 'dan', viec: 'Có thể đổi lá với một người rồi xem lá mới. Phe tính theo lá cuối cùng trước mặt bạn.' },
  gayroi: { ten: 'Kẻ Gây Rối', anh: 'Troublemaker', phe: 'dan', viec: 'Có thể tráo lá của hai người khác, không được xem.' },
  say: { ten: 'Kẻ Say', anh: 'Drunk', phe: 'dan', viec: 'Phải đổi lá với một lá giữa bàn, không được xem.' },
  matngu: { ten: 'Người Mất Ngủ', anh: 'Insomniac', phe: 'dan', viec: 'Cuối đêm được xem lại lá của mình.' },
  hoikin: { ten: 'Hội Kín', anh: 'Mason', phe: 'dan', viec: 'Hai người nhận ra nhau. Không thấy ai thì lá kia ở giữa bàn.' },
  dan: { ten: 'Dân Làng', anh: 'Villager', phe: 'dan', viec: 'Không thức dậy. Dùng cái miệng để tìm ra Sói.' },
  thosan: { ten: 'Thợ Săn', anh: 'Hunter', phe: 'dan', viec: 'Nếu bạn chết, người bạn chỉ cũng chết theo.' },
  chandoi: { ten: 'Kẻ Chán Đời', anh: 'Tanner', phe: 'rieng', viec: 'Bạn chỉ thắng khi chính bạn chết.' },
  nhanban: { ten: 'Kẻ Nhân Bản', anh: 'Doppelganger', phe: 'dan', viec: 'Xem lá một người và trở thành vai đó.' }
};
const PHE = { soi: ['Phe Sói', '#ff7a62'], dan: ['Phe Dân', '#9fe0bd'], rieng: ['Phe riêng', '#efc56a'] };
const anhSvg = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
const TRANH = (() => {
  const { khung, doc, defTrang, trang, sao, thong, nha, SOI, nuaSoi } = Ve.dung, D = '#0b1c1a', K = '#24544d', S = '#e6efd6';
  // Người trùm mũ, dùng lại cho vài vai. Gốc ở cổ.
  const trum = (x, y, k, mat) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0-150C-58-150-84-104-82-56C-82-18-118 8-134 76L-146 190H146L134 76C118 8 82-18 82-56C84-104 58-150 0-150Z" fill="${D}"/><path d="M0-122C-36-120-56-92-54-56C-52-22-26-2 0 4C26-2 52-22 54-56C56-92 36-120 0-122Z" fill="#050d0c"/>${mat}</g>`;
  const mat = (c, r = 7) => `<circle cx="-20" cy="-62" r="${r}" fill="${c}"/><circle cx="20" cy="-62" r="${r}" fill="${c}"/>`;
  const H = {
    theosoi: m => `<g transform="translate(300 330) scale(1.05)">${nuaSoi(SOI.long, 'fill="#17403b"')}${nuaSoi(SOI.mat, `fill="${m}"`)}</g>${trum(300, 560, .9, mat(S))}`,
    hoikin: () => trum(212, 440, .95, mat(S)) + trum(388, 440, .95, mat(S)) + `<path d="M262 600Q300 560 338 600" stroke="${S}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="300" cy="578" r="17" fill="${S}"/>`,
    nhanban: m => `<path d="M150 250Q240 215 330 250Q338 420 240 500Q142 420 150 250Z" fill="${D}"/><path d="M270 300Q360 265 450 300Q458 470 360 550Q262 470 270 300Z" fill="${K}" stroke="${D}" stroke-width="6"/><g fill="${S}"><path d="M180 320q24-22 48 0q-24 16-48 0ZM252 320q24-22 48 0q-24 16-48 0Z"/></g><g fill="${D}"><path d="M300 372q24-22 48 0q-24 16-48 0ZM372 372q24-22 48 0q-24 16-48 0Z"/></g><path d="M325 460Q360 488 395 460" stroke="${D}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M206 420Q240 396 274 420" stroke="${m}" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    trom: m => trum(300, 430, 1.35, `<path d="M-58-86Q0-66 58-86L54-42Q28-34 0-52Q-28-34-54-42Z" fill="${K}"/>${mat(S, 8)}`) + `<path d="M372 560q60-34 96 16q26 74-40 92q-78 6-82-52q0-34 26-56Z" fill="${K}" stroke="${D}" stroke-width="6"/><path d="M380 562l22-34 18 22 22-20 10 40" fill="${K}" stroke="${D}" stroke-width="6" stroke-linejoin="round"/><circle cx="410" cy="614" r="17" fill="${m}"/>`,
    gayroi: m => `<g stroke="${S}" stroke-width="5"><rect x="150" y="290" width="150" height="220" rx="16" fill="${D}" transform="rotate(-14 225 400)"/><rect x="300" y="290" width="150" height="220" rx="16" fill="${K}" transform="rotate(14 375 400)"/></g><g fill="none" stroke="${m}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M200 250Q300 170 400 246M400 246l-8-42M400 246l-44 2"/><path d="M400 556Q300 636 200 560M200 560l8 42M200 560l44-2"/></g>`,
    say: m => `<g transform="rotate(24 300 400)"><path d="M272 180h56v96q58 34 58 108v170q0 26-26 26H240q-26 0-26-26V384q0-74 58-108Z" fill="${D}"/><path d="M232 420h136v128H232Z" fill="${K}"/><rect x="266" y="160" width="68" height="34" rx="8" fill="${m}"/><path d="M262 484q38-36 76 0q-38 32-76 0Z" fill="${S}"/></g><g fill="${m}"><circle cx="196" cy="226" r="13"/><circle cx="166" cy="284" r="8"/><circle cx="224" cy="176" r="7"/></g>`,
    matngu: m => `<path d="M120 390Q300 210 480 390Q300 560 120 390Z" fill="${S}" stroke="${D}" stroke-width="14"/><circle cx="300" cy="386" r="82" fill="${K}"/><circle cx="300" cy="386" r="42" fill="${D}"/><circle cx="326" cy="358" r="16" fill="${S}"/><g stroke="${D}" stroke-width="13" stroke-linecap="round"><path d="M178 308l-30-44M236 268l-16-52M300 254v-56M364 268l16-52M422 308l30-44"/></g><path d="M190 520Q300 590 410 520" stroke="${m}" stroke-width="8" fill="none" stroke-linecap="round"/>`,
    dan: m => { const n = nha(300, 560, 230, 300, 2, K, D); return n.than + `<g fill="#f3b765">${n.den}</g><g stroke="${D}" stroke-width="13" stroke-linecap="round" fill="none"><path d="M470 600V300M436 300v52q0 24 34 24t34-24v-52"/></g>`; },
    thosan: m => `<path d="M210 190Q420 380 210 590" fill="none" stroke="${D}" stroke-width="22" stroke-linecap="round"/><path d="M210 190V590" stroke="${D}" stroke-width="4"/><path d="M150 390H470" stroke="${D}" stroke-width="13" stroke-linecap="round"/><path d="M500 390l-62-32v64Z" fill="${m}"/><path d="M150 390l-34-26M150 390l-34 26M178 390l-34-26M178 390l-34 26" stroke="${K}" stroke-width="10" stroke-linecap="round"/>`,
    chandoi: m => `<path d="M262 620Q250 430 300 330Q334 262 392 286" fill="none" stroke="${D}" stroke-width="17" stroke-linecap="round"/><path d="M258 520Q180 500 158 430Q236 432 262 500ZM270 440Q330 430 360 468Q318 498 268 468Z" fill="${K}"/><g transform="translate(410 330) rotate(24)"><path d="M0-62Q52-62 56-8Q52 58 0 74Q-52 58-56-8Q-52-62 0-62Z" fill="${m}"/><path d="M-40-26Q0 24 40-26M-26 10Q0 44 26 10" stroke="${D}" stroke-width="7" fill="none" stroke-linecap="round"/></g><path d="M440 520q26 6 22 32q-28 2-22-32ZM386 580q26-8 34 16q-26 14-34-16Z" fill="${m}"/>`
  };
  // Hai lá Night của Hành Quyết
  Object.assign(H, {
    vuot: m => [0, 1, 2, 3].map(i => `<path d="M${190 + i * 66} ${232 + Math.abs(i - 1.4) * 26}Q${238 + i * 58} 400 ${176 + i * 60} ${590 - Math.abs(i - 1.6) * 22}Q${196 + i * 58} 400 ${166 + i * 66} ${250 + Math.abs(i - 1.4) * 26}Z" fill="${m}" stroke="${D}" stroke-width="9" stroke-linejoin="round"/>`).join(''),
    an: () => { const n = nha(300, 570, 250, 320, 2, K, D); return n.than + `<g fill="#f3b765">${n.den}</g>`; }
  });
  const LOAI = { vuot: 'soi', an: 'dan' };
  const lam = v => {
    if (v === 'soi') return Ve.baiSoi(); if (v === 'tientri') return Ve.baiTien();
    const phe = LOAI[v] || VAI[v].phe, m = PHE[phe][1];
    return khung(`<rect width="600" height="800" fill="url(#troi)"/>${sao(600, 460, 60, v.length * 7)}${trang(300, 360, 190)}
      <path d="${thong(60, 730, 250, 3)}${thong(128, 740, 170, 5)}${thong(545, 730, 270, 9)}${thong(478, 742, 160, 12)}" fill="#0d2a27"/>${H[v](m)}
      <path d="M0 716Q150 676 300 700T600 702V800H0Z" fill="#0a1716"/>`, m,
      doc('troi', phe === 'soi' ? '#6b2a24' : phe === 'rieng' ? '#4a3a24' : '#123a3c', '#2f6a62') + defTrang);
  };
  return { ...Object.fromEntries([...Object.keys(VAI), 'vuot', 'an'].map(v => [v, anhSvg(lam(v))])), lung: anhSvg(Ve.lung()) };
})();
