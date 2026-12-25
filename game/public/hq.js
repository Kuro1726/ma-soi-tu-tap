// Màn hình của mode Hành Quyết. game.js đưa sang những hàm dùng chung và gọi lại các hàm vẽ ở cuối file.
const taoHQ = ({ $, esc, nut, gui, ve, bao, laLon, xemV, dangGiu, daGiu, laChu, keu }) => {
  // Mỗi lá cần chọn gì, theo thứ tự: a, b là người; l là một lá trước mặt a (hoặc trên tay); d là đặt hay gỡ.
  const BUOC = { cupid: ['a', 'b'], soitrang: ['a', 'b'], diembao: ['a', 'b'], tieuphu: ['a', 'l'], kepharoi: ['a', 'l', 'b'], phuthuy: ['a', 'd'], hiepuoc: [] };
  const BUOCHOI = { soi: ['a'], lamquyen: ['a'], quantoa: ['a'], hiepuoc: ['l', 'a'], cobe: ['a', 'b'] };
  const DOI = new Set(['cupid', 'soitrang', 'cobe']); // hai người chọn theo thứ tự nào cũng được
  let laChon = null, chon = [], xemAi = null, moSo = false, hang = [];
  const h = () => xemV().hq, toi = () => xemV().toi, T = j => j === undefined ? '' : j === toi() ? 'Bạn' : esc(xemV().nguoi[j].ten), t2 = j => j === undefined ? '' : j === toi() ? 'bạn' : esc(xemV().nguoi[j].ten);
  const L = k => LAHQ[k], hinh = k => `<img alt="" src="${TRANHHQ[k]}">`, tenVai = v => `<b class="${VAIHQ[v][1]}">${VAIHQ[v][0]}</b>`;

  // ---------- Chọn nước đi ----------
  // Máy chủ gửi sẵn mọi nước hợp lệ; ở đây chỉ lọc dần theo những gì đã chạm.
  function viec() {
    const H = h(); let v = null;
    if (H.hoi) v = { loai: H.cho.loai, hoi: true, ds: H.hoi, buoc: BUOCHOI[H.cho.loai] };
    else if (H.nuoc && laChon !== null && H.nuoc[laChon]) { const la = H.tay.find(x => x.l === laChon).la; v = { loai: la, ds: H.nuoc[laChon], buoc: BUOC[la] || ['a'] }; }
    if (!v) return null;
    let ds = v.ds.map(m => ({ ...m, _: m })); if (DOI.has(v.loai)) ds = ds.concat(v.ds.map(m => ({ a: m.b, b: m.a, _: m })));
    for (;;) {
      v.con = ds.filter(m => chon.every((c, k) => m[v.buoc[k]] === c)); v.ke = v.buoc[chon.length]; v.duoc = v.ke ? new Set(v.con.map(m => m[v.ke])) : new Set();
      if ((v.ke === 'l' && !v.hoi || v.ke === 'd') && v.duoc.size === 1) { chon.push([...v.duoc][0]); continue; } // chỉ có một cách thì chọn luôn
      break;
    }
    if (!v.ke) v.xong = v.con[0]?._; return v;
  }
  const laO = (j, l) => h().ai[j]?.truoc.find(x => x.l === l)?.la;
  const HOI = {
    vote: 'Đặt Vote lên ai?', thitruong: 'Đặt +2 vote lên ai?', daobac: 'Đặt +1 vote lên ai?', nhansoi: 'Đặt +2 vote lên ai?', trucxuat: 'Ai khỏi vote hôm nay?', cam: 'Ai mất lượt tới?', baove: 'Bảo vệ ai đêm nay?', tientri: 'Ai được quyền soi?',
    cobe: 'Đặt trước mặt ai?', quantoa: 'Đặt trước mặt ai?', phapsucam: 'Ai không được nói?', thosan: 'Ngắm vào ai?', tusi: 'Che chở cho ai?', anxa: 'Bỏ Vote cho ai?', bachia: 'Ai mất 1 lá?', lamquyen: 'Ép ai đánh Vote?', phuthuy: 'Chọn một người', tieuphu: 'Bỏ lá của ai?', kepharoi: 'Lấy lá của ai?', cupid: 'Chọn hai người', soitrang: 'Chọn hai người ngồi cạnh nhau', diembao: 'Lấy Vote của ai?'
  };
  function loiNhac(v) {
    const H = h(), V = xemV();
    if (H.hoi) return { soi: 'Bạn được soi. Chọn một người', lamquyen: `Bắt ${T(H.cho.a)} đánh Vote lên ai?`, quantoa: 'Hòa vote. Quan Tòa chọn ai chết', cobe: 'Chọn hai người để xem lén lá đêm', hiepuoc: v.ke === 'l' ? 'Chọn lá để đưa đi' : 'Đưa lá đó cho ai?' }[H.cho.loai];
    if (H.cho) return { soi: `${T(H.cho.ai)} đang chọn người để soi`, lamquyen: `${T(H.cho.ai)} đang ép ${t2(H.cho.a)} đánh Vote`, quantoa: `Hòa vote. ${T(H.cho.ai)} là Quan Tòa, đang chọn ai chết`, cobe: `${T(H.cho.ai)} đang xem lén lá đêm`, hiepuoc: `${T(H.cho.ai)} đang chọn lá để đưa` }[H.cho.loai];
    if (!H.ai[toi()].song) return `Bạn đã chết. Lượt của ${T(H.luot)}`;
    if (H.luot !== toi()) return `Lượt của ${T(H.luot)}${V.nguoi[H.luot].mat ? ' (mất mạng)' : ''}`;
    if (!H.tay.length) return 'Bạn hết bài. Lượt này chỉ rút 1 lá';
    if (!v) return 'Lượt của bạn. Chọn một lá để đánh';
    if (!v.ds.length) return `${L(v.loai)[0]} lúc này không dùng được, đánh ra là bỏ`;
    if (v.ke === 'l') return 'Chọn lá nào?'; if (v.ke === 'd') return 'Đặt hay gỡ dấu nguyền?';
    if (v.ke === 'b' && !DOI.has(v.loai)) return 'Chuyển sang cho ai?'; if (v.ke) return HOI[v.loai];
    return L(v.loai)[2];
  }
  const LEN = { trucxuat: 'cho', baove: 'cho', tusi: 'cho', tientri: 'cho', cobe: 'cho', quantoa: 'cho', anxa: 'cho', bachia: 'vào', thosan: 'vào', lamquyen: 'ép' };
  function chuNut(v) {
    const m = v.xong, a = t2(m.a ?? 0), b = m.b === undefined ? '' : t2(m.b);
    if (v.hoi) return { soi: `Soi ${a}`, lamquyen: `Vote lên ${a}`, quantoa: `Xử ${a}`, cobe: `Xem lá của ${a} và ${b}`, hiepuoc: `Đưa cho ${a}` }[v.loai];
    const t = L(v.loai)[0];
    return { hiepuoc: 'Đánh Hiệp Ước', cupid: `Cupid: ${a} và ${b}`, soitrang: `Sói Trắng giữa ${a} và ${b}`, diembao: `Chuyển Vote của ${a} sang ${b}`, tieuphu: `Bỏ ${L(laO(m.a, m.l) || 'vote')[0]} của ${a}`, kepharoi: `Chuyển ${L(laO(m.a, m.l) || 'vote')[0]} sang ${b}`, phuthuy: `${m.d > 0 ? 'Đặt dấu nguyền lên' : 'Gỡ dấu nguyền cho'} ${a}` }[v.loai] || `${t} ${LEN[v.loai] || 'lên'} ${a}`;
  }

  // ---------- Bàn ----------
  function ghe(j, v) {
    const H = h(), V = xemV(), x = H.ai[j], ng = v?.ke === 'a' || v?.ke === 'b', duoc = ng && v.duoc.has(j), dc = v && chon.some((c, k) => c === j && (v.buoc[k] === 'a' || v.buoc[k] === 'b'));
    const lam = H.cho ? H.cho.ai : V.pha === 'ngay' ? H.luot : -1, khac = x.truoc.filter(l => l.la !== 'vote');
    const the = [...khac.map(l => l.la), ...(H.cap?.[1] === j ? ['soitrang'] : []), ...(H.yeu.includes(j) ? ['cupid'] : []), ...(H.dich === j && H.ai.some(y => y.song && y.truoc.some(l => l.la === 'thosan')) ? ['ngam'] : []), ...Array(x.cursed).fill('nguyen'), ...(x.trang ? [x.trang === 2 ? 'tron' : 'khuyet'] : [])];
    return `<button class="gh${j === toi() ? ' minh' : ''}${lam === j ? ' luot' : ''}${duoc ? ' duoc' : ''}${dc ? ' dachon' : ''}${x.song ? '' : ' chet'}${ng && !duoc && !dc ? ' mo' : ''}" data-l="hqai" data-x="${j}" aria-label="${T(j)}, ${x.song ? x.vote + ' vote, ' + x.tay + ' lá trên tay' : 'đã chết'}"><b>${T(j)}</b>
      <span class="vt">${x.song ? `<i>${x.vote}</i>${Array.from({ length: 7 }, (_, k) => `<s${k < x.vote ? ' class="co"' : ''}></s>`).join('')}` : 'đã chết'}</span>${x.song ? `<span class="sotay" title="Số lá trên tay">${`<u></u>`.repeat(Math.min(6, x.tay))}<em>${x.tay}</em></span>` : ''}<span class="ln${the.length > 3 ? ' nhieu' : ''}">${x.song ? the.map(k => `<i>${hinh(k)}${DAULUC(k)}</i>`).join('') : ''}</span></button>`;
  }
  // Hai hàng ghế quanh bàn, mình ở giữa hàng dưới, đi theo chiều kim đồng hồ: người kế tiếp ở bên trái mình.
  function vong(v, giua) {
    const n = xemV().nguoi.length, s = n === 9 ? 2 : 1, me = toi(), g = k => ghe((me + k + n) % n, v), duoi = [], tren = [];
    for (let k = s; k >= -s; k--) duoi.push(g(k)); for (let k = s + 1; k <= n - s - 1; k++) tren.push(g(k));
    return `<div class="vong"><div class="hg">${tren.join('')}</div>${giua}<div class="hg">${duoi.join('')}</div></div>`;
  }
  function chu(x) {
    const la = x.la && L(x.la)?.[0], a = x.a === undefined ? '' : t2(x.a), i = x.i === undefined ? '' : T(x.i), b = x.b === undefined ? '' : t2(x.b);
    switch (x.t) {
      case 'ngay': return `Ngày ${x.ngay} bắt đầu.`;
      case 'danh': return { tieuphu: `${i} dùng Tiều Phu, bỏ ${L(x.la2 || 'vote')[0]} của ${a}.`, kepharoi: `${i} chuyển ${L(x.la2 || 'vote')[0]} từ ${a} sang ${b}.`, diembao: `${i} chuyển 1 Vote từ ${a} sang ${b}.`, cupid: `${i} dùng Cupid: ${a} và ${b} khỏi vote nhau.`, soitrang: `${i} đặt Sói Trắng giữa ${a} và ${b}.`, anxa: `${i} bỏ 1 Vote của ${a}.`, phuthuy: `${i} ${x.d > 0 ? 'đặt' : 'gỡ'} 1 dấu nguyền của ${a}.`, hiepuoc: `${i} đánh Hiệp Ước.`, bachia: `${i} đánh Ba Chĩa vào ${a}.`, lamquyen: `${i} đánh Lạm Quyền lên ${a}.` }[x.la] || `${i} đánh ${la} lên ${x.a === x.i ? 'chính mình' : a}.`;
      case 'huy': return `${i} bỏ ${la}, không dùng được.`; case 'hetbai': return `${i} hết bài, chỉ rút 1 lá.`; case 'hetgio': return `${i} hết giờ, app đánh hộ.`; case 'matluot': return `${i} mất lượt vì Cấm.`;
      case 'matla': return `${i} mất 1 lá trên tay.`; case 'matlagi': return `Lá bạn mất là ${la}.`; case 'soi': return `${i} đã soi ${a}.`; case 'soira': return `Bạn soi ${a}: ${VAIHQ[x.ra][0]}.`; case 'epvote': return `${T(x.a)} bị ép đánh Vote lên ${x.a === x.b ? 'chính mình' : b}.`;
      case 'xemtay': return x.i === toi() ? `Trên tay ${a} có: ${x.bai.map(k => L(k)[0]).join(', ')}.` : `${i} đã xem hết bài trên tay bạn.`; case 'dua': return `${i} đưa 1 lá cho ${a}.`; case 'noi': return `${i} nói: “Tôi soi ${x.a === toi() ? xemV().nguoi[x.a].ten.replace(/[&<>"']/g, '') : a}, ra ${VAIHQ[x.ra][0]}.”`;
      case 'hu': return `${i} rút trúng Sói Hú. Hết ngày.`; case 'xu': return `Quan Tòa ${i} chọn xử ${a}.`; case 'khongchet': return x.vi === 'hoa' ? 'Hòa vote, không ai chết.' : 'Không ai bị vote, không ai chết.';
      case 'chet': return `${i} chết: ${{ duvote: 'đủ 7 vote', nhieuvote: 'nhiều vote nhất', quantoa: 'Quan Tòa xử', phuthuy: 'đủ 3 dấu nguyền', vuotsoi: 'Vuốt Sói', soitrang: 'Vuốt Sói, vì Sói Trắng' }[x.vi]}.`;
      case 'dem': return 'Đêm xuống.'; case 'yendem': return 'Đêm qua không ai chết.'; case 'tihi': return `${i} xem lén lá đêm của ${a} và ${b}.`; case 'tihira': return x.vuot === null ? `Lá đêm của ${a} và ${b} đều là An Toàn.` : `${T(x.vuot)} đã cầm Vuốt Sói mà không chết.`; case 'ket': return x.phe === 'soi' ? 'Sói thắng.' : 'Dân thắng.';
    }
    return '';
  }
  const dong = x => `<p class="${x.rieng ? 'rieng' : ['chet', 'hu', 'ngay', 'xu'].includes(x.t) ? 'to' : ''}">${chu(x)}</p>`;

  // ---------- Các khối ----------
  function tay(v) {
    const H = h(), dua = v?.hoi && v.loai === 'hiepuoc', n = H.tay.length;
    return `<div class="tay${n > 2 ? ' ba' : ''}${n > 4 ? ' dong' : ''}" style="--n:${n}">${H.tay.map(({ l, la }) => { const d = dua ? v.ke === 'l' ? v.duoc.has(l) : chon[0] === l : !!H.nuoc; return `<button class="q${laChon === l || dua && chon[0] === l ? ' dachon' : ''}${H.nuoc && !H.nuoc[l].length ? ' tat' : ''}" data-l="hqla" data-x="${l}"><i class="cat"><img alt="" src="${LATO(la)}"></i>${DAULUC(la)}<span><b>${L(la)[0]}</b><small>${L(la)[1]}</small></span></button>`; }).join('') || '<p class="nho">Bạn không còn lá nào.</p>'}</div>`;
  }
  function hanh(v) {
    const H = h(); if (!H.hoi && !H.nuoc) return null;
    if (!H.hoi && !H.tay.length) return `<div class="hang">${nut('hqdanh', 'Rút 1 lá', 'class="chinh"')}</div>`;
    if (v?.ke === 'd') return `<div class="hang">${nut('hqd', 'Gỡ 1 dấu', 'data-x="-1"')}${nut('hqd', 'Đặt 1 dấu', 'data-x="1" class="chinh"')}</div>`;
    if (v?.ke === 'l' && !v.hoi) return `<div class="hang chonla">${[...v.duoc].map(l => nut('hql', `${hinh(laO(chon[0], l))}${L(laO(chon[0], l))[0]}`, `data-x="${l}"`)).join('')}</div>`;
    if (v && !v.hoi && !v.ds.length) return `<div class="hang">${nut('hqdanh', `Bỏ ${L(v.loai)[0]}`, 'class="chinh"')}</div>`;
    return v?.xong ? `<div class="hang">${nut('hqdanh', chuNut(v), 'class="chinh"')}</div>` : null; // chưa chọn xong thì dòng nhắc phía trên đã nói phải làm gì
  }
  function phuLop() {
    const H = h(), V = xemV();
    if (dangGiu()) return ['hqphu', `<div class="phu tren"><p class="lon">${VAIHQ[H.vai][0]}</p>${H.dong.length ? `<p>Đồng bọn: ${H.dong.map(T).join(', ')}.</p>` : ''}<p>${VAIHQ[H.vai][2]}</p>${H.nk.filter(x => x.t === 'soira' && x.i === toi() || x.t === 'tihira').map(x => `<p class="rieng">${chu(x)}</p>`).join('')}</div>`];
    if (hang.length) return ['hqphu', `<div class="phu tren tinhq">${hang[0].tin.map(x => `<p class="${hang[0].tin.length < 3 ? 'lon' : ''}">${x}</p>`).join('')}${nut('hqtin', hang[0].rieng ? 'Đã nhớ' : 'Tiếp', 'class="chinh"')}</div>`];
    if (moSo) return ['hqphu', `<div class="phu duoi so"><h2>Đã xảy ra</h2><div class="dsnk">${H.nk.map(dong).reverse().join('')}</div>${nut('hqso', 'Đóng')}</div>`];
    if (xemAi !== null) {
      const x = H.ai[xemAi]; return ['hqphu', `<div class="phu duoi"><h2>${T(xemAi)}</h2><p>${x.song ? `${x.vote} vote, ${x.tay} lá trên tay` : 'Đã chết'}</p>${x.truoc.length ? `<ul class="dsla">${gom(x.truoc).map(([k, n]) => `<li>${hinh(k)}<span><b>${DAULUC(k)}${L(k)[0]}${n > 1 ? ` ×${n}` : ''}</b> ${L(k)[2]}</span></li>`).join('')}</ul>` : '<p>Chưa có lá nào trước mặt.</p>'}
        ${x.cursed ? `<p>${x.cursed}/3 dấu nguyền. Giữ qua ngày.</p>` : ''}${x.trang ? `<p>${x.trang === 2 ? 'Trăng Tròn: không bị soi nữa và không được soi nữa.' : 'Trăng Khuyết: không bị soi nữa, vẫn được soi người khác.'}</p>` : ''}${H.dich === xemAi ? '<p>Đang bị Thợ Săn ngắm.</p>' : ''}${H.cap?.includes(xemAi) ? `<p>Nằm trong cặp Sói Trắng với ${t2(H.cap.find(j => j !== xemAi))}.</p>` : ''}${H.yeu.includes(xemAi) ? `<p>Cupid: không vote qua lại với ${t2(H.yeu.find(j => j !== xemAi))}.</p>` : ''}${nut('hqai', 'Đóng', `data-x="${xemAi}"`)}</div>`];
    }
    return null;
  }
  const gom = ds => Object.entries(ds.reduce((o, x) => ({ ...o, [x.la]: (o[x.la] || 0) + 1 }), {}));
  // Lá trên cùng của chồng bỏ, lấy từ nhật ký chung. Lá bị Ba Chĩa làm mất thì úp, vì chỉ chủ của nó được biết.
  const DE = new Set(['vote', 'thitruong', 'daobac', 'nhansoi', 'tientri']), veBo = x => x.t === 'huy' || x.t === 'danh' && !L(x.la)[4] && !DE.has(x.la) ? x.la : x.t === 'matluot' ? 'cam' : x.t === 'matla' ? 'up' : null;
  const boTren = H => { for (let k = H.nk.length - 1; k >= 0 && H.nk[k].t !== 'ngay'; k--) { const la = veBo(H.nk[k]); if (la) return la; } return null; };
  const chong = (H, k) => { const la = k === 'bo' ? boTren(H) : 'up', n = k === 'bo' ? H.bo : H.conLa; return `<span class="chong ${k}${n && la ? '' : ' het'}" style="--day:${Math.min(4, Math.ceil(n / 8))}">${n && la ? `<img alt="" src="${la === 'up' ? TRANH.lung : LATO(la)}">` : '<i></i>'}<b>${n}</b></span>`; };
  const giua = (H, dai) => `<button class="giuaban" data-l="hqso" aria-label="Còn ${H.conLa} lá để rút, ${H.bo} lá đã bỏ. Chạm để xem lại những gì đã xảy ra">${chong(H, 'rut')}<span class="nk">${H.nk.filter(x => x.t !== 'ngay' || x.ngay > 1).slice(-dai).map(dong).join('') || '<p>Chưa ai đánh gì.</p>'}</span>${chong(H, 'bo')}</button>`;

  function vNgay() {
    const H = h(), V = xemV(), v = viec(), song = H.ai[toi()].song, a = song && hanh(v), cua = !!(H.nuoc || H.hoi);
    return [['hqnhac', `<p class="nhacluot${cua ? ' cua' : ''}">${loiNhac(v)}</p><div class="han"><i id="vach"></i></div>`], ['hqban', vong(v, giua(H, 9))], song && ['hqtay', tay(v)], a && ['hqnut', a], phuLop()];
  }
  function vToi() {
    const H = h(), V = xemV(), song = H.ai[toi()].song, san = V.nguoi[toi()].san;
    const tinNgay = H.nk.slice(H.nk.findLastIndex(x => x.t === 'dem') - 3).filter(x => ['chet', 'khongchet', 'yendem'].includes(x.t)).slice(-1).map(chu).join(' ');
    if (H.cho) { const v = viec(); return [['hqnhac', `<p class="lon">${loiNhac(v)}</p><div class="han"><i id="vach"></i></div>`], ['hqban', vong(v, giua(H, 2))], H.hoi && ['hqnut', hanh(v)]]; }
    if (!song) return [['dem', `<div class="dem"><p class="lon">Đêm xuống</p><p>${tinNgay} Bạn đã chết nên chỉ xem thôi, đừng nói gì nhé.</p></div>`]];
    return [['td', `<p class="lon">Lá đêm của bạn</p><p class="giua">${tinNgay}</p>`], ['la', laLon(H.la, H.la === 'vuot' ? 'Vuốt Sói' : 'An Toàn', H.la === 'vuot' ? 'soi' : 'dan', '')],
      ['viec', `<p class="giua">${dangGiu() ? H.la === 'an' ? 'Bạn qua được đêm nay.' : H.ai[toi()].truoc.some(x => x.la === 'baove') ? 'Có Bảo Vệ nên bạn không chết.' : H.cap?.includes(toi()) ? 'Bạn nằm trong cặp Sói Trắng nên đêm nay bạn chết.' : H.vai === 'soi' ? 'Bạn là Sói nên không chết. Cứ tỉnh bơ.' : 'Bạn là Dân, đêm nay bạn chết.' : 'Giữ ngón tay trên lá bài để xem. Đừng để lộ nét mặt.'}</p>`],
      ['nut', `<div class="hang">${nut('san', san ? 'Chờ mọi người' : 'Xem xong rồi', `class="chinh" ${san || !daGiu() ? 'disabled' : ''}`)}</div>`]];
  }
  const loiVai = () => { const H = h(); return !dangGiu() ? 'Giữ ngón tay trên lá bài để xem. Đừng cho ai thấy.' : (H.dong.length ? `Đồng bọn: ${H.dong.map(T).join(', ')}. ` : '') + VAIHQ[H.vai][2]; };
  function vKet() {
    const V = xemV(), H = h(), k = V.kq, thang = k.thang.includes(toi());
    return [['td', `<p class="lon">${k.ketQua}</p><p class="giua">${thang ? 'Bạn thắng.' : 'Bạn thua.'} Sói là ${H.vaiHet.map((v, i) => v === 'soi' ? t2(i) : '').filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' và $1')}.</p>`],
      ['nut', `<div class="hang">${laChu() ? nut('vanmoi', 'Ván mới', 'class="chinh"') : '<p class="giua">Chờ chủ phòng mở ván mới</p>'}</div>`],
      ['hqvai', `<div class="vaihet">${H.vaiHet.map((v, i) => `<div class="${H.ai[i].song ? '' : 'chet'}"><img alt="" src="${TRANH[v]}"><b>${T(i)}</b><small class="${VAIHQ[v][1]}">${VAIHQ[v][0]}</small></div>`).join('')}</div>`],
      ['ke', `<div class="tam"><h2>Chuyện đã xảy ra</h2><div class="dsnk het">${H.nk.map(dong).join('')}</div></div>`]];
  }
  // Phòng chờ: bảng vai và 24 lá để đọc trước.
  // Mở to một lá để đọc; chạm bất kỳ đâu để đóng.
  function moLa(k) { const d = $('xemla'); d.innerHTML = `<div class="lato ${L(k)[3]}"><img alt="" src="${LATO(k)}">${DAULUC(k)}<b>${L(k)[0]}<small>${L(k)[1]}</small></b></div><p>${L(k)[2]}</p>${L(k)[4] ? `<p class="nho lucnao">${DAULUC(k)}${L(k)[4] === 'ngay' ? 'Để trước mặt, có tác dụng ban ngày' : 'Để trước mặt, có tác dụng ban đêm'}</p>` : ''}<button>Đóng</button>`; if (!d.open) d.showModal(); }
  const SOI = { 5: 2, 6: 2, 7: 2, 8: 3, 9: 3 };
  function luat() {
    const V = xemV(), n = V.nguoi.length, s = SOI[n];
    return `<div class="tam bobai"><div class="dauBo"><h2>24 lá bài</h2><b>${s ? `${n - s} Dân, ${s} Sói` : '5 đến 9 người'}</b></div><p class="nho">Mỗi lượt đánh 1 lá rồi rút 1 lá. Đủ 7 vote là chết. Chạm vào lá để đọc.</p>
      <div class="luoi luoihq">${Object.keys(LAHQ).map(k => `<button class="o" data-l="hqdoc" data-x="${k}"><img alt="" loading="lazy" src="${LATO(k)}">${DAULUC(k)}<span>${L(k)[0]}</span></button>`).join('')}</div></div>`;
  }

  // ---------- Lá bài bay ra khi có người đánh ----------
  const bay = taoBay({ anh: LATO, ten: k => L(k)[0], dau: DAULUC, lung: () => TRANH.lung, keu });
  // Từ nhật ký mới và số lá trước sau, dựng lại từng lá đã đi đâu.
  function duongBay(c, H, moi, me) {
    const ds = [], tru = c.ai.map(x => x.tay), ngayMoi = moi.some(x => x.t === 'ngay'), nhom = la => L(la)[3];
    const nho = (la, tu, den, k = 'bo') => ds.push({ kieu: 'nho', la, tu, den, keu: k });
    for (const x of moi) {
      const tuTay = x.i === me ? 'tay' : x.i;
      if (x.t === 'danh') {
        tru[x.i]--; const oBan = L(x.la)[4] || ['vote', 'thitruong', 'daobac', 'nhansoi'].includes(x.la), den = !oBan ? (x.la === 'tientri' ? undefined : 'bo') : x.la === 'thosan' ? x.i : x.la === 'cupid' ? 'bo' : x.a;
        ds.push({ kieu: 'to', la: x.la, tu: tuTay, den, nhom: nhom(x.la), trung: x.a });
        if (x.la === 'tieuphu') nho(x.la2, x.a, 'bo'); else if (x.la === 'anxa') nho('vote', x.a, 'bo'); else if (x.la === 'diembao') nho('vote', x.a, x.b, 'rut'); else if (x.la === 'kepharoi') nho(x.la2, x.a, x.b, 'rut');
      } else if (x.t === 'huy') { tru[x.i]--; ds.push({ kieu: 'to', la: x.la, tu: tuTay, den: 'bo' }); }
      else if (x.t === 'epvote') { tru[x.a]--; ds.push({ kieu: 'to', la: 'vote', tu: x.a === me ? 'tay' : x.a, den: x.b, nhom: 'do', trung: x.b }); }
      else if (x.t === 'matla') { tru[x.i]--; nho('up', tuTay, 'bo'); }
      else if (x.t === 'matluot') nho('cam', x.i, 'bo');
      else if (x.t === 'dua') { tru[x.i]--; tru[x.a]++; nho('up', tuTay, x.a === me ? 'tay' : x.a, 'rut'); }
      else if (x.t === 'hu') ds.push({ kieu: 'to', la: 'soihu', tu: 'rut' });
    }
    if (ngayMoi) { const song = H.ai.map((x, j) => x.song ? j : -1).filter(j => j >= 0), v = song.map(j => j === me ? 'tay' : j); ds.push({ kieu: 'chia', ds: [...v, ...v] }); return ds; }
    if (H.conLa < c.conLa) { // ai có nhiều lá hơn phần còn lại sau khi đánh thì vừa rút
      const cu = new Set(c.tay.map(x => x.l)), cuaToi = H.tay.filter(x => !cu.has(x.l));
      H.ai.forEach((x, j) => { for (let k = 0; k < Math.min(3, x.tay - tru[j]); k++) { const q = j === me && cuaToi.length ? cuaToi.shift() : null; ds.push({ kieu: 'nho', la: q?.la, tu: 'rut', den: q ? 'tay:' + q.l : j === me ? 'tay' : j, keu: 'rut', to: j === me ? 1 : .6 }); } });
    }
    return ds;
  }

  // ---------- Tin mới tới ----------
  let gioTin;
  function nhan(cu, m) {
    const H = m.hq; if (!H) { bay.dung(); laChon = null; chon = []; hang = []; xemAi = null; moSo = false; return; }
    const c = cu?.hq, lam = x => JSON.stringify([x?.cho, x?.luot, x?.ngay, x?.nkN]); if (lam(c) !== lam(H)) { chon = []; if (!H.nuoc) laChon = null; }
    if (laChon !== null && !H.tay.some(x => x.l === laChon)) laChon = null;
    if (cu?.pha !== m.pha) { xemAi = null; moSo = false; if (m.pha !== 'ngay') hang = []; }
    if (!c) return; const moi = H.nk.slice(Math.max(0, H.nk.length - (H.nkN - c.nkN))), bayRa = duongBay(c, H, moi, m.toi); if (moi.some(x => x.t === 'chet')) keu('chet', { tre: 300 });
    if (m.pha === 'ket') bay.dung(); else if (bayRa.length) setTimeout(() => bay.them(bayRa));
    if (m.pha !== 'ngay') return;
    const vaoNgay = moi.some(x => x.t === 'ngay' && x.ngay > 1);
    if (vaoNgay) hang.push({ tin: moi.filter(x => ['chet', 'yendem', 'tihi'].includes(x.t)).map(chu) });
    for (const x of moi) if (x.t === 'soira' && x.i === m.toi || x.t === 'tihira' || x.t === 'matlagi' || x.t === 'xemtay' && x.i === m.toi) hang.push({ rieng: true, tin: [chu(x)] });
    hang = hang.filter(x => x.tin.length);
    clearTimeout(gioTin); if (hang[0] && !hang[0].rieng) gioTin = setTimeout(() => { if (hang[0] && !hang[0].rieng) { hang.shift(); ve(); } }, 5000);
  }
  const LAM = {
    hqai: d => { const j = +d.x, v = viec(); if (v && (v.ke === 'a' || v.ke === 'b') && v.duoc.has(j)) chon.push(j); else if (v && chon.some((c, k) => c === j && v.buoc[k] !== 'l' && v.buoc[k] !== 'd')) chon = chon.slice(0, chon.indexOf(j)); else if (v && v.buoc.length === 1 && v.ds.some(m => m.a === j)) chon = [j]; else xemAi = xemAi === j ? null : j; ve(); },
    hqla: d => { const l = +d.x, H = h(); if (H.hoi?.length && H.cho.loai === 'hiepuoc') { if (H.hoi.some(m => m.l === l)) chon = chon[0] === l ? [] : [l]; } else if (H.nuoc) { laChon = laChon === l ? null : l; chon = []; } else { moLa(H.tay.find(x => x.l === l).la); return; } ve(); },
    hqd: d => { chon.push(+d.x); ve(); }, hql: d => { chon.push(+d.x); ve(); },
    hqdanh: () => { const v = viec(), H = h(); if (v?.hoi) { if (v.xong) gui({ t: 'chon', m: v.xong }); } else if (!H.tay.length) gui({ t: 'danh' }); else if (v && (v.xong || !v.ds.length)) gui({ t: 'danh', l: laChon, m: v.xong }); },
    hqso: () => { moSo = !moSo; xemAi = null; ve(); }, hqtin: () => { hang.shift(); ve(); }, hqdoc: d => moLa(d.x),
    mode: d => gui({ t: 'mode', mode: d.x }), luot: d => gui({ t: 'cau', luot: +d.x })
  };
  return { vNgay, vToi, vKet, luat, loiVai, nhan, LAM };
};
