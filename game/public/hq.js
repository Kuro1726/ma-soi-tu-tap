// Màn hình của mode Hành Quyết. game.js đưa sang những hàm dùng chung và gọi lại các hàm vẽ ở cuối file.
const taoHQ = ({ $, esc, nut, gui, ve, bao, laLon, xemV, dangGiu, daGiu, laChu, keu }) => {
  // Mỗi lá cần chọn gì, theo thứ tự: a, b là người; l là một lá trước mặt a (hoặc trên tay); d là đặt hay gỡ.
  const BUOC = { cupid: ['a', 'b'], soitrang: ['a', 'b'], diembao: ['a', 'b'], tieuphu: ['a', 'l'], kepharoi: ['a', 'l', 'b'], phuthuy: ['a', 'd'], hiepuoc: [] };
  const BUOCHOI = { soi: ['a'], thosan: ['a'], lamquyen: ['a'], quantoa: ['a'], hiepuoc: ['l', 'a'], cobe: ['a', 'b'] };
  const DOI = new Set(['cupid', 'soitrang', 'cobe']); // hai người chọn theo thứ tự nào cũng được
  let laChon = null, chon = [], xemAi = null, moSo = false, moNha = false, hang = [];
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
    vote: 'Vote ai?', thitruong: '+2 vote ai?', daobac: '+1 vote ai?', nhansoi: '+2 vote ai?', trucxuat: 'Trục xuất ai?', cam: 'Cấm lượt ai?', baove: 'Bảo vệ ai?', tientri: 'Ai được soi?',
    cobe: 'Đặt cho ai?', quantoa: 'Đặt cho ai?', cuoptrang: 'Thêm lượt cho ai?', phapsucam: 'Cấm nói ai?', thosan: 'Ai làm Thợ Săn?', tusi: 'Che chở ai?', anxa: 'Bỏ Vote của ai?', bachia: 'Lấy bài của ai?', lamquyen: 'Ép ai đánh Vote?', phuthuy: 'Chọn 1 người', tieuphu: 'Bỏ lá của ai?', kepharoi: 'Lấy lá của ai?', cupid: 'Chọn 2 người', soitrang: 'Chọn 2 người cạnh nhau', diembao: 'Lấy Vote của ai?'
  };
  function loiNhac(v) {
    const H = h(), V = xemV();
    if (H.hoi) return { soi: 'Soi ai?', thosan: 'Bạn là Thợ Săn · Ngắm ai?', lamquyen: `Ép ${T(H.cho.a)} vote ai?`, quantoa: 'Hòa vote · Chọn ai chết', cobe: 'Xem lén 2 lá đêm', hiepuoc: v.ke === 'l' ? 'Chọn lá để đưa' : 'Đưa cho ai?' }[H.cho.loai];
    if (H.cho) return { soi: `${T(H.cho.ai)} đang soi`, thosan: `${T(H.cho.ai)} đang ngắm`, lamquyen: `${T(H.cho.ai)} đang ép ${t2(H.cho.a)}`, quantoa: `Quan Tòa ${T(H.cho.ai)} đang chọn`, cobe: `${T(H.cho.ai)} đang xem lén`, hiepuoc: `${T(H.cho.ai)} đang chọn lá` }[H.cho.loai];
    if (!H.ai[toi()].song) return `Đã chết · Lượt ${T(H.luot)}`;
    if (H.luot !== toi()) return `Lượt ${H.them ? 'cuối: ' : ''}${T(H.luot)}${V.nguoi[H.luot].mat ? ' (mất mạng)' : ''}`;
    if (!H.tay.length) return 'Hết bài · Rút 1 lá';
    if (!v) return H.them ? 'Lượt cuối của bạn' : 'Lượt của bạn';
    if (!v.ds.length) return `${L(v.loai)[0]} không dùng được · Bỏ lá`;
    if (v.ke === 'l') return 'Chọn lá nào?'; if (v.ke === 'd') return 'Đặt hay gỡ dấu nguyền?';
    if (v.ke === 'b' && !DOI.has(v.loai)) return 'Chuyển cho ai?'; if (v.ke) return HOI[v.loai];
    return L(v.loai)[1];
  }
  const LEN = { trucxuat: 'cho', baove: 'cho', tusi: 'cho', tientri: 'cho', cobe: 'cho', quantoa: 'cho', cuoptrang: 'cho', anxa: 'cho', bachia: 'vào', thosan: 'cho', lamquyen: 'ép' };
  function chuNut(v) {
    const m = v.xong, a = t2(m.a ?? 0), b = m.b === undefined ? '' : t2(m.b);
    if (v.hoi) return { soi: `Soi ${a}`, thosan: `Ngắm ${a}`, lamquyen: `Vote lên ${a}`, quantoa: `Xử ${a}`, cobe: `Xem lá ${a} và ${b}`, hiepuoc: `Đưa cho ${a}` }[v.loai];
    const t = L(v.loai)[0];
    return { hiepuoc: 'Đánh Hiệp Ước', cupid: `Cupid: ${a}, ${b}`, soitrang: `Sói Trắng: ${a}, ${b}`, diembao: `Chuyển Vote ${a} sang ${b}`, tieuphu: `Bỏ ${L(laO(m.a, m.l) || 'vote')[0]} của ${a}`, kepharoi: `Chuyển ${L(laO(m.a, m.l) || 'vote')[0]} sang ${b}`, phuthuy: `${m.d > 0 ? 'Nguyền' : 'Gỡ nguyền'} ${a}` }[v.loai] || `${t} ${LEN[v.loai] || 'lên'} ${a}`;
  }

  // Vì sao không chọn được người j lúc này: [nhãn ngắn hiện ngay trên ghế khi do một lá đang chặn, câu đầy đủ khi chạm].
  const LAVOTE = new Set(['vote', 'thitruong', 'daobac', 'nhansoi']);
  function viSao(v, j) {
    const H = h(), x = H.ai[j], A = T(j), a = t2(j), me = toi(), co = (i, la) => H.ai[i].truoc.some(l => l.la === la);
    const ep = v.hoi && v.loai === 'lamquyen', ai = ep ? H.cho.a : me, chuyen = v.ke === 'b' ? laO(chon[0], chon[1]) : null; // chuyen: lá Kẻ Phá Rối đang cầm đi
    if (!x.song) return ['', `${A} đã chết.`];
    if (co(j, 'tusi')) return ['Tu Sĩ', `${A} đang được Tu Sĩ che, chưa ai chọn được.`];
    if (LAVOTE.has(v.loai) || ep || v.loai === 'diembao' && v.ke === 'b') {
      if (co(ai, 'trucxuat')) return ['', `${T(ai)} đang bị Trục Xuất nên hôm nay không vote được.`];
      if (co(j, 'trucxuat')) return ['Trục Xuất', `${A} đang bị Trục Xuất nên hôm nay không nhận vote.`];
      if (ai !== j && H.yeu.includes(ai) && H.yeu.includes(j)) return ['Cupid', `${T(ai)} và ${a} bị ghép Cupid, hôm nay không tăng vote cho nhau được.`];
      if (v.loai === 'daobac') return ['', `${A} cùng phe Sói với bạn. Dao Bạc không đánh lên đồng bọn.`];
    }
    if (LAVOTE.has(chuyen) && co(j, 'trucxuat')) return ['Trục Xuất', `${A} đang bị Trục Xuất nên hôm nay không nhận vote.`];
    if (v.loai === 'trucxuat' || chuyen === 'trucxuat') return ['', co(j, 'trucxuat') ? `${A} đã bị Trục Xuất rồi.` : `${A} đã có vote. Trục Xuất chỉ dùng cho người chưa có vote nào.`];
    if (chuyen === 'thosan') return ['', `${A} đang bị ngắm nên không làm Thợ Săn được.`];
    if (chuyen === 'soitrang' || v.loai === 'soitrang' && !chon.length) return ['', `Người ngồi cạnh ${a} đang được Tu Sĩ che.`];
    const minh = j === me;
    switch (v.loai) {
      case 'soitrang': return ['', `${A} không ngồi cạnh ${t2(chon[0])}.`];
      case 'anxa': return ['', `${A} không có lá Vote nào để bỏ.`];
      case 'diembao': return ['', minh ? 'Điềm Báo không chuyển Vote của chính bạn được.' : co(j, 'vote') ? `Không ai nhận được lá Vote của ${a} lúc này.` : `${A} không có lá Vote nào để chuyển.`];
      case 'bachia': case 'lamquyen': return ['', minh ? `${L(v.loai)[0]} không dùng lên chính bạn được.` : `${A} hết bài trên tay.`];
      case 'tientri': return x.trang === 2 ? ['Trăng Tròn', `${A} có Trăng Tròn nên không được soi ai nữa.`] : ['', `Không còn ai để ${a} soi.`];
      case 'soi': return ['', minh ? 'Bạn không soi chính mình được.' : `${A} đã có dấu Trăng nên không bị soi nữa.`];
      case 'thosan': return ['', !v.hoi ? `Không còn ai để ${a} ngắm.` : 'Bạn không ngắm chính mình được.'];
      case 'tieuphu': return ['', minh && !H.luat?.tpMinh ? 'Tiều Phu không dùng lên chính bạn được.' : `${A} không có lá nào bỏ được.`];
      case 'kepharoi': return ['', `${A} không có lá nào chuyển được.`];
      case 'cobe': return ['', minh ? 'Bạn biết lá đêm của mình rồi, chọn người khác.' : null];
      case 'quantoa': return ['', `${A} không nằm trong nhóm hòa vote.`];
      case 'hiepuoc': return ['', minh ? 'Lá này phải đưa cho người khác.' : null];
    }
    return ['', null];
  }
  let mocAi = null; // ghế mờ vừa chạm: chạm lần nữa thì mở bài của người đó

  // ---------- Bàn ----------
  function ghe(j, v) {
    const H = h(), V = xemV(), x = H.ai[j], ng = v?.ke === 'a' || v?.ke === 'b', duoc = ng && v.duoc.has(j), dc = v && chon.some((c, k) => c === j && (v.buoc[k] === 'a' || v.buoc[k] === 'b'));
    const lam = H.cho ? H.cho.ai : V.pha === 'ngay' ? H.luot : -1, khac = x.truoc.filter(l => l.la !== 'vote');
    const the = [...khac.map(l => l.la), ...(H.cap?.[1] === j ? ['soitrang'] : []), ...(H.yeu.includes(j) ? ['cupid'] : []), ...(H.dich === j && H.ai.some(y => y.song && y.truoc.some(l => l.la === 'thosan')) ? ['ngam'] : []), ...Array(x.cursed).fill('nguyen'), ...(x.trang ? [x.trang === 2 ? 'tron' : 'khuyet'] : [])];
    const chan = ng && !duoc && !dc && viSao(v, j)[0];
    return `<button class="gh${j === toi() ? ' minh' : ''}${lam === j ? ' luot' : ''}${duoc ? ' duoc' : ''}${dc ? ' dachon' : ''}${x.song ? '' : ' chet'}${ng && !duoc && !dc ? ' mo' : ''}" data-l="hqai" data-x="${j}" aria-label="${T(j)}, ${x.song ? x.vote + ' vote, ' + x.tay + ' lá trên tay' : 'đã chết'}"><b>${T(j)}</b>${x.song ? `<span class="hso${x.vote >= 5 ? ' nguy' : ''}"><span class="sovote">${hinh('vote')}<i>${x.vote}</i></span><span class="sotay">${`<u></u>`.repeat(Math.max(1, Math.min(3, x.tay)))}<em>${x.tay}</em></span></span>` : ''}
      <span class="vt">${x.song ? `${Array.from({ length: 7 }, (_, k) => `<s${k < x.vote ? ' class="co"' : ''}></s>`).join('')}` : 'Chết'}</span><span class="ln${the.length > 3 ? ' nhieu' : ''}">${x.song ? the.map(k => `<i>${hinh(k)}${DAULUC(k)}</i>`).join('') : ''}</span>${chan ? `<em class="chan">${chan}</em>` : ''}</button>`;
  }
  // Hai hàng ghế quanh bàn, mình ở giữa hàng dưới, đi theo chiều kim đồng hồ: người kế tiếp ở bên trái mình.
  function vong(v, giua) {
    const n = xemV().nguoi.length, s = n === 9 ? 2 : 1, me = toi(), g = k => ghe((me + k + n) % n, v), duoi = [], tren = [];
    for (let k = s; k >= -s; k--) duoi.push(g(k)); for (let k = s + 1; k <= n - s - 1; k++) tren.push(g(k));
    return `<div class="vong"><div class="hg">${tren.join('')}</div>${giua}<div class="hg">${duoi.join('')}</div></div>`;
  }
  const VICHET = { duvote: 'đủ 7 vote', nhieuvote: 'nhiều vote nhất', quantoa: 'Quan Tòa xử', cungchet: 'hòa vote, cùng chết', boctham: 'hòa vote, bốc thăm', phuthuy: '3 dấu nguyền', vuotsoi: 'Vuốt Sói', soitrang: 'Sói Trắng' };
  function chu(x) {
    const la = x.la && L(x.la)?.[0], a = x.a === undefined ? '' : t2(x.a), i = x.i === undefined ? '' : T(x.i), b = x.b === undefined ? '' : t2(x.b);
    switch (x.t) {
      case 'ngay': return `Ngày ${x.ngay}.`; case 'tsxem': return `${i} đã xem vai ${a}: ${VAIHQ[x.vai][0]}.`; case 'thiensu': return `${i} là Thiên Sứ, chết ban ngày nên Dân thua.`;
      case 'danh': return { tieuphu: `${i} bỏ ${L(x.la2 || 'vote')[0]} của ${a}.`, kepharoi: `${i} chuyển ${L(x.la2 || 'vote')[0]} từ ${a} sang ${b}.`, diembao: `${i} chuyển 1 Vote từ ${a} sang ${b}.`, cupid: `${i} ghép Cupid: ${a} và ${b}.`, soitrang: `${i} đặt Sói Trắng giữa ${a} và ${b}.`, anxa: `${i} bỏ 1 Vote của ${a}.`, phuthuy: `${i} ${x.d > 0 ? 'nguyền' : 'gỡ nguyền'} ${a}.`, hiepuoc: `${i} đánh Hiệp Ước.`, bachia: `${i} đánh Ba Chĩa vào ${a}.`, lamquyen: `${i} ép ${a} bằng Lạm Quyền.` }[x.la] || `${i} đánh ${la} lên ${x.a === x.i ? 'mình' : a}.`;
      case 'huy': return `${i} bỏ ${la}.`; case 'hetbai': return `${i} hết bài, rút 1 lá.`; case 'hetgio': return x.mat ? `${i} hết giờ, mất lượt.` : `${i} hết giờ, máy đánh hộ.`; case 'matluot': return `${i} mất lượt (Cấm).`;
      case 'matla': return `${T(x.b)} lấy 1 lá của ${t2(x.i)}.`; case 'matlagi': return x.b === toi() ? `Bạn lấy được ${la} của ${t2(x.i)}.` : `${T(x.b)} lấy mất lá ${la} của bạn.`; case 'soi': return `${i} đã soi ${a}.`; case 'ngam': return `${i} ngắm ${a}.`; case 'soira': return `Bạn soi ${a}: ${VAIHQ[x.ra][0]}.`; case 'epvote': return `${T(x.a)} bị ép Vote ${x.a === x.b ? 'mình' : b}.`;
      case 'xemtay': return x.i === toi() ? `Tay ${a}: ${x.bai.map(k => L(k)[0]).join(', ')}.` : `${i} đã xem tay bạn.`; case 'dua': return `${i} đưa 1 lá cho ${a}.`; case 'noi': return `${i}: “Tôi soi ${x.a === toi() ? xemV().nguoi[x.a].ten.replace(/[&<>"']/g, '') : a}, ra ${VAIHQ[x.ra][0]}.”`;
      case 'hu': return `${i} rút trúng Sói Hú.`; case 'cuoptrang': return `${i} có Cướp Trăng.`; case 'xu': return `Quan Tòa ${i} xử ${a}.`; case 'khongchet': return x.vi === 'hoa' ? 'Hòa vote, không ai chết.' : 'Không ai bị vote.';
      case 'chet': return `${i} chết (${VICHET[x.vi]}).`;
      case 'dem': return 'Đêm xuống.'; case 'yendem': return 'Đêm qua bình yên.'; case 'tihi': return `${i} xem lén lá đêm của ${a} và ${b}.`; case 'tihira': return x.vuot === null ? `${a} và ${b} đều An Toàn.` : `${T(x.vuot)} cầm Vuốt Sói mà không chết.`; case 'ket': return x.phe === 'soi' ? 'Sói thắng.' : 'Dân thắng.';
    }
    return '';
  }
  const dong = x => `<p class="${x.rieng ? 'rieng' : ['chet', 'hu', 'cuoptrang', 'ngay', 'xu'].includes(x.t) ? 'to' : ''}">${chu(x)}</p>`;

  // ---------- Các khối ----------
  function tay(v) {
    const H = h(), dua = v?.hoi && v.loai === 'hiepuoc', n = H.tay.length;
    return `<div class="tay${n > 2 ? ' ba' : ''}${n > 4 ? ' dong' : ''}" style="--n:${n}">${H.tay.map(({ l, la }) => { const d = dua ? v.ke === 'l' ? v.duoc.has(l) : chon[0] === l : !!H.nuoc; return `<button class="q ${L(la)[3]}${laChon === l || dua && chon[0] === l ? ' dachon' : ''}${H.nuoc && !H.nuoc[l].length ? ' tat' : ''}${d ? ' duoc' : ''}" data-l="hqla" data-x="${l}"><i class="cat"><img alt="" src="${LATO(la)}"></i>${DAULUC(la)}<span><b>${L(la)[0]}</b><small>${L(la)[1]}</small></span></button>`; }).join('') || '<p class="nho giua">Hết bài trên tay.</p>'}</div>`;
  }
  function hanh(v) {
    const H = h(); if (!H.hoi && !H.nuoc) return null;
    if (!H.hoi && !H.tay.length) return `<div class="hang">${nut('hqdanh', 'Rút 1 lá', 'class="chinh"')}</div>`;
    if (v?.ke === 'd') return `<div class="hang">${nut('hqd', 'Gỡ dấu', 'data-x="-1"')}${nut('hqd', 'Đặt dấu', 'data-x="1" class="chinh"')}</div>`;
    if (v?.ke === 'l' && !v.hoi) return `<div class="hang chonla">${[...v.duoc].map(l => nut('hql', `${hinh(laO(chon[0], l))}${L(laO(chon[0], l))[0]}`, `data-x="${l}"`)).join('')}</div>`;
    if (v && !v.hoi && !v.ds.length) return `<div class="hang">${nut('hqdanh', `Bỏ ${L(v.loai)[0]}`, 'class="chinh"')}</div>`;
    return v?.xong ? `<div class="hang">${nut('hqdanh', chuNut(v), 'class="chinh"')}</div>` : null;
  }
  const nhanDong = H => `${H.vai === 'phanboi' ? 'Ma Sói' : 'Đồng bọn'}: ${H.dong.map(j => T(j) + (j === H.dongPB ? ' (Kẻ Phản Bội)' : '')).join(', ')}.`;
  const moTa = H => VAIHQ[H.vai][2] + (H.vai === 'thiensu' && H.luat.tsThua ? ' Bạn chết ban ngày thì Dân thua luôn.' : H.vai === 'phanboi' && !H.luat.haiPhia ? ' Sói không biết bạn.' : '');
  function phuLop() {
    const H = h();
    if (dangGiu()) return ['hqphu', `<div class="phu tren"><p class="lon">${VAIHQ[H.vai][0]}</p>${H.dong.length ? `<p>${nhanDong(H)}</p>` : ''}<p>${moTa(H)}</p>${H.nk.filter(x => x.t === 'tsxem' || x.t === 'soira' && x.i === toi() || x.t === 'tihira').map(x => `<p class="rieng">${chu(x)}</p>`).join('')}</div>`];
    if (hang.length && MAU && !hang[0].rieng) { const c = hang[0].chet; return ['hqphu', canhMau({ kieu: c.length ? 'do' : 'sang', nho: `Ngày ${H.ngay}`, the: thesMau(c.map(x => theMau(TRANH.lung, T(x.i), VICHET[x.vi]))), lon: c.length ? [] : ['Đêm qua bình yên'], nut: nut('hqtin', 'Tiếp', 'class="chinh"') })]; }
    if (hang.length) return ['hqphu', `<div class="phu tren tinhq">${hang[0].tin.map(x => `<p class="${hang[0].tin.length < 3 ? 'lon' : ''}">${x}</p>`).join('')}${nut('hqtin', hang[0].rieng ? 'Đã nhớ' : 'Tiếp', 'class="chinh"')}</div>`];
    if (moSo) return ['hqphu', `<div class="phu duoi so"><h2>Nhật ký</h2><div class="dsnk">${H.nk.map(dong).reverse().join('')}</div>${dongSo(nut('hqso', 'Đóng'))}</div>`];
    if (xemAi !== null) {
      const x = H.ai[xemAi]; return ['hqphu', `<div class="phu duoi"><h2>${T(xemAi)}</h2><p class="nho">${x.song ? `${x.vote} vote · ${x.tay} lá` : 'Đã chết'}</p>${x.truoc.length ? `<ul class="dsla">${gom(x.truoc).map(([k, n]) => `<li>${hinh(k)}<span><b>${DAULUC(k)}${L(k)[0]}${n > 1 ? ` ×${n}` : ''}</b> ${L(k)[2]}</span></li>`).join('')}</ul>` : '<p class="nho">Chưa có lá trước mặt.</p>'}
        ${x.cursed ? `<p>${x.cursed}/3 dấu nguyền (giữ qua ngày).</p>` : ''}${x.trang ? `<p>${x.trang === 2 ? 'Trăng Tròn: không bị soi và không được soi.' : 'Trăng Khuyết: không bị soi, vẫn soi được.'}</p>` : ''}${H.dich === xemAi ? '<p>Đang bị Thợ Săn ngắm.</p>' : ''}${H.cap?.includes(xemAi) ? `<p>Cặp Sói Trắng với ${t2(H.cap.find(j => j !== xemAi))}.</p>` : ''}${H.yeu.includes(xemAi) ? `<p>Cupid với ${t2(H.yeu.find(j => j !== xemAi))}.</p>` : ''}${nut('hqai', 'Đóng', `data-x="${xemAi}"`)}</div>`];
    }
    return null;
  }
  const gom = ds => Object.entries(ds.reduce((o, x) => ({ ...o, [x.la]: (o[x.la] || 0) + 1 }), {}));
  // Lá trên cùng của chồng bỏ, lấy từ nhật ký chung. 
  const DE = new Set(['vote', 'thitruong', 'daobac', 'nhansoi', 'tientri']), veBo = x => x.t === 'huy' || x.t === 'danh' && !L(x.la)[4] && !DE.has(x.la) ? x.la : x.t === 'matluot' ? 'cam' : null;
  const boTren = H => { for (let k = H.nk.length - 1; k >= 0 && H.nk[k].t !== 'ngay'; k--) { const la = veBo(H.nk[k]); if (la) return la; } return null; };
  const chong = (H, k) => { const la = k === 'bo' ? boTren(H) : 'up', n = k === 'bo' ? H.bo : H.conLa; return `<span class="chong ${k}${n && la ? '' : ' het'}" style="--day:${Math.min(4, Math.ceil(n / 8))}">${n && la ? `<img alt="" src="${la === 'up' ? TRANH.lung : LATO(la)}">` : '<i></i>'}<b>${n}</b></span>`; };
  const giua = (H, dai) => `<button class="giuaban" data-l="hqso" aria-label="Còn ${H.conLa} lá rút, ${H.bo} lá bỏ. Chạm xem nhật ký">${chong(H, 'rut')}<span class="nk">${H.nk.filter(x => x.t !== 'ngay' || x.ngay > 1).slice(-dai).map(dong).join('') || '<p>Chưa có lượt nào.</p>'}</span>${chong(H, 'bo')}</button>`;

  // ---------- Ván tập: một câu cho việc đang xảy ra ----------
  const DAYHOI = { soi: 'Chọn một người để biết họ phe nào. Chỉ mình bạn thấy.', thosan: 'Bạn là Thợ Săn. Ngắm người bạn nghi, lúc Hành Quyết họ thêm vote.', lamquyen: 'Họ có lá Vote. Bạn chọn họ phải đánh lên ai.', quantoa: 'Nhiều vote nhất đang hòa. Bạn chọn ai chết.', cobe: 'Đêm nay không ai chết, nên bạn được xem lén lá đêm của hai người.', hiepuoc: 'Đưa một trong hai lá vừa rút cho người khác, lá kia bạn giữ.' };
  const DAYTIN = { matluot: 'cam', epvote: 'lamquyen', hu: 'soihu', cuoptrang: 'cuoptrang', xu: 'quantoa' };
  function bai(v) {
    const V = xemV(), H = h(), me = H.ai[toi()];
    if (V.pha === 'xem') return ['Ván tập với 4 người máy', 'Xem vai xong thì bấm Tôi đã nhớ. Máy sẽ chỉ bạn từng lá.'];
    if (V.pha === 'hnhan') return ['Mở đầu ván', 'Sói mở mắt nhận đồng bọn. Dân không biết ai là Sói.'];
    if (V.pha === 'toi' && !H.hoi) return ['Ban đêm', 'Trong các lá đêm có một lá Vuốt Sói. Dân cầm thì chết, Sói cầm thì không sao.'];
    if (H.hoi) return ['Tới bạn chọn', DAYHOI[H.cho.loai]];
    if (!me.song) return ['Bạn đã chết', 'Người chết chỉ xem, không nói. Bạn có thể xem tiếp hoặc tập ván khác.'];
    if (H.nuoc && !H.tay.length) return ['Hết bài', 'Bấm Rút 1 lá, rồi tới người kế tiếp.'];
    if (H.nuoc && !v) return ['Tới lượt bạn', H.nk.some(x => x.t === 'danh' && x.i === toi()) ? 'Chạm lá muốn đánh. Đánh xong máy tự rút bù 1 lá.' : 'Mỗi lượt đánh 1 lá rồi rút 1 lá. Chạm một lá trên tay để xem nó làm gì.'];
    if (H.nuoc && !v.ds.length) return [L(v.loai)[0], L(v.loai)[2] + ' Lúc này chưa đánh được, bấm thì bỏ lá.', v.loai];
    if (H.nuoc) return [L(v.loai)[0], L(v.loai)[2] + (v.xong ? MAU ? ' Bấm nút vàng để đánh.' : ' Bấm nút đỏ để đánh.' : v.ke === 'a' ? ' Chạm một người trên bàn.' : ''), v.loai];
    const x = H.nk.findLast(y => y.t === 'danh' || y.t === 'huy' || DAYTIN[y.t]); if (!x) return ['Chờ tới lượt', 'Đủ 7 vote là chết ngay. Dân thắng khi hết Sói.'];
    const la = x.t === 'danh' || x.t === 'huy' ? x.la : DAYTIN[x.t]; return [L(la)[0], x.t === 'huy' ? `${T(x.i)} chưa đánh được lá này nên bỏ.` : L(la)[2], la];
  }
  function day(v) {
    const V = xemV(); if (!V.tap) return null; const H = h(), [t, c, la] = bai(v), me = H.ai[toi()];
    const them = V.pha !== 'ngay' || !me.song || v ? '' : me.vote >= 4 ? `Bạn có ${me.vote} vote. Đủ 7 là chết.` : H.conLa && H.conLa <= 10 ? 'Sói Hú nằm trong 10 lá rút cuối. Rút trúng là hết ngày.' : '';
    return ['hqday', `<div class="tapday" role="status">${la ? `<img alt="" src="${LATO(la)}">` : ''}<div><b>${t}</b><p>${c}</p>${them ? `<p class="rieng">${them}</p>` : ''}</div><div class="tapnut">${me.song ? '' : nut('tap', 'Tập lại')}${nut('vanmoi', 'Thoát', 'class="nutPhu" aria-label="Thoát ván tập"')}</div></div>`];
  }

  // Kiểu mới: hàng nút luôn ở đáy, chưa bấm được thì nút nói đang chờ gì.
  function nutDay(v) {
    const H = h(), a = H.ai[toi()].song && hanh(v); if (a) return ['ndnut', a];
    if (!H.ai[toi()].song) return ['ndnut', '<div class="hang"><p class="mcho">Bạn đã chết. Chỉ xem, đừng nói.</p></div>'];
    const cua = H.nuoc || H.hoi; return ['ndnut', `<div class="hang">${cua ? nut('hqdanh', v ? v.ke === 'l' ? 'Chọn một lá' : 'Chọn trên bàn' : 'Chọn một lá trên tay', 'class="chinh" disabled') : '<p class="mcho">Chưa tới lượt bạn</p>'}</div>`];
  }
  const luotMau = v => nhacMau(loiNhac(v), '', 'mot' + (h().nuoc || h().hoi ? ' cua' : ''));
  function vNgayMau() {
    const H = h(), v = viec();
    return [luotMau(v), ['hqban', vong(v, giua(H, 2))], H.ai[toi()].song && ['hqtay', tay(v)], nutDay(v), day(v), phuLop()];
  }
  function vNhanMau() {
    const H = h(), V = xemV(), da = H.nk.find(x => x.t === 'tsxem'), nho = ['ndnut', '<div class="hang"><p class="mcho">Nhớ kỹ rồi nhắm mắt</p></div>'];
    if (!H.thuc) return vNhan();
    if (H.buoc === 'thiensu') return da ? [nhacMau(`${T(da.a)} là ${VAIHQ[da.vai][0]}`), ['ndluoi', thesMau([theMau(TRANH[da.vai], T(da.a))])], nho, day()]
      : [nhacMau('Xem vai của ai?', 'Hết giờ thì app chọn hộ.'), ['ndluoi', luoiO(V.nguoi.map((x, j) => oMau({ anh: TRANH.lung, ten: T(j), lop: j === toi() ? 'minh mo' : 'duoc', lenh: j === toi() ? '' : `data-l="hqts" data-x="${j}"` })))], ['ndnut', '<div class="hang"><p class="mcho">Chạm một người</p></div>'], day()];
    return [nhacMau(H.vai === 'phanboi' ? 'Đây là Ma Sói' : 'Đồng bọn của bạn', 'Nhìn mặt nhau một lần.'), ['ndluoi', thesMau(H.dong.map(j => theMau(TRANH[j === H.dongPB ? 'phanboi' : 'soi'], T(j))))], nho, day()];
  }
  function vNgay() {
    if (MAU) return vNgayMau();
    const H = h(), v = viec(), song = H.ai[toi()].song, a = song && hanh(v), cua = !!(H.nuoc || H.hoi);
    return [['hqnhac', `<p class="nhacluot${cua ? ' cua' : ''}">${loiNhac(v)}</p><div class="han"><i id="vach"></i></div>`], ['hqban', vong(v, giua(H, 2))], song && ['hqtay', tay(v)], a && ['hqnut', a], day(v), phuLop()];
  }
  // Đầu ván: cả bàn nhắm mắt, chỉ Sói thấy đồng bọn. Người khác lỡ mở máy cũng chỉ thấy màn hình tối.
  function vNhan() {
    if (MAU && h().thuc) return vNhanMau();
    const H = h(), da = H.nk.find(x => x.t === 'tsxem');
    if (!H.thuc) return [day(), ['dem', `<div class="dem"><p class="lon">Cả làng nhắm mắt</p><p class="nho">${{ soi: 'Ma Sói đang nhận mặt nhau.', phanboi: 'Kẻ Phản Bội đang xem ai là Sói.', thiensu: 'Thiên Sứ đang xem một người.' }[H.buoc]}</p></div>`]];
    if (H.buoc === 'thiensu') return [['td', `<p class="lon">${da ? `${T(da.a)} là ${VAIHQ[da.vai][0]}` : 'Xem vai của ai?'}</p>`], ['hqdong', da ? `<div class="vaihet bay"><div><img alt="" src="${TRANH[da.vai]}"><b>${T(da.a)}</b></div></div>` : `<div class="chonts">${xemV().nguoi.map((x, j) => j === toi() ? '' : nut('hqts', T(j), `data-x="${j}"`)).join('')}</div>`], ['viec', `<p class="giua nho">${da ? 'Nhớ kỹ rồi nhắm mắt.' : 'Chạm một người. Hết giờ app chọn hộ.'}</p>`]];
    return [['td', '<p class="lon">' + (H.vai === 'phanboi' ? 'Đây là Ma Sói' : 'Đồng bọn của bạn') + '</p>'], ['hqdong', `<div class="vaihet bay">${H.dong.map(j => `<div><img alt="" src="${TRANH[j === H.dongPB ? 'phanboi' : 'soi']}"><b>${T(j)}</b></div>`).join('')}</div>`], ['viec', '<p class="giua nho">Nhớ mặt rồi nhắm mắt.</p>']];
  }
  function vToi() {
    const H = h(), V = xemV(), song = H.ai[toi()].song, san = V.nguoi[toi()].san;
    const tinNgay = H.nk.slice(Math.max(0, H.nk.findLastIndex(x => x.t === 'ngay'))).filter(x => ['chet', 'khongchet', 'yendem'].includes(x.t)); const cungLuc = tinNgay.filter(x => x.vi === 'cungchet'), loiNgay = cungLuc.length ? `Hòa vote, cùng chết: ${cungLuc.map(x => T(x.i)).join(', ')}.` : tinNgay.slice(-1).map(chu).join(' ');
    if (H.cho && MAU) { const v = viec(); return [luotMau(v), ['hqban', vong(v, giua(H, 2))], nutDay(v), day(v)]; }
    if (H.cho) { const v = viec(); return [['hqnhac', `<p class="lon">${loiNhac(v)}</p><div class="han"><i id="vach"></i></div>`], ['hqban', vong(v, giua(H, 2))], H.hoi && ['hqnut', hanh(v)]]; }
    if (!song) return [['dem', `<div class="dem"><p class="lon">Đêm xuống</p><p>${loiNgay ? loiNgay + ' ' : ''}Bạn đã chết · Chỉ xem, đừng nói.</p></div>`]];
    return [MAU ? nhacMau('Lá đêm', loiNgay) : ['td', `<p class="lon">Lá đêm</p>${loiNgay ? `<p class="giua nho">${loiNgay}</p>` : ''}`], ['la', laLon(H.la, H.la === 'vuot' ? 'Vuốt Sói' : 'An Toàn', H.la === 'vuot' ? 'soi' : 'dan', '')],
      ['viec', `<p class="giua">${dangGiu() ? H.la === 'an' ? 'Bạn an toàn đêm nay.' : H.ai[toi()].truoc.some(x => x.la === 'baove') ? 'Có Bảo Vệ, bạn không chết.' : H.cap?.includes(toi()) ? 'Trong cặp Sói Trắng, bạn chết đêm nay.' : H.vai === 'soi' || H.vai === 'phanboi' ? `Bạn là ${VAIHQ[H.vai][0]}, không chết.` : `Bạn là ${VAIHQ[H.vai][0]}, đêm nay bạn chết.` : 'Giữ tay lên lá để xem.'}</p>`],
      [MAU ? 'ndnut' : 'nut', `<div class="hang">${nut('san', san ? 'Chờ mọi người' : MAU && !daGiu() ? 'Xem lá trước đã' : 'Xem xong rồi', `class="chinh" ${san || !daGiu() ? 'disabled' : ''}`)}</div>`], day()];
  }
  const loiVai = () => { const H = h(); return !dangGiu() ? 'Giữ tay lên lá để xem.' : (H.dong.length ? nhanDong(H) + ' ' : '') + moTa(H); };
  function vKet() {
    const V = xemV(), H = h(), k = V.kq, thang = k.thang.includes(toi());
    if (MAU) return [nhacMau(k.ketQua, `${thang ? 'Bạn thắng.' : 'Bạn thua.'} Phe Sói: ${H.vaiHet.map((v, i) => VAIHQ[v][1] === 'soi' ? t2(i) : '').filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' và $1')}.`),
      ['ndluoi', luoiO(H.vaiHet.map((v, i) => oMau({ anh: TRANH[v], ten: T(i), nho: `<small class="${VAIHQ[v][1]}">${VAIHQ[v][0]}</small>`, dau: k.thang.includes(i) ? SAO : '', lop: `${i === toi() ? 'minh' : ''}${H.ai[i].song ? '' : ' chet'}` })))],
      ['ndnut', `<div class="hang">${nut('hqso', 'Nhật ký')}${V.tap ? nut('tap', 'Tập nữa') : nut('anhket', 'Ảnh')}${V.tap ? nut('vanmoi', 'Chơi với bạn', 'class="chinh"') : laChu() ? nut('vanmoi', 'Ván mới', 'class="chinh"') : `<p class="mcho">Chờ ${esc(V.nguoi[V.chu]?.ten || 'chủ phòng')} mở ván mới</p>`}</div>`], phuLop()];
    return [['td', `<p class="lon">${k.ketQua}</p><p class="giua">${thang ? 'Bạn thắng.' : 'Bạn thua.'} Phe Sói: ${H.vaiHet.map((v, i) => VAIHQ[v][1] === 'soi' ? t2(i) : '').filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' và $1')}.</p>`],
      ['nut', V.tap ? `<div class="hang">${nut('tap', 'Tập ván nữa')}${nut('vanmoi', 'Chơi với bạn bè', 'class="chinh"')}</div>` : `<div class="hang">${laChu() ? nut('vanmoi', 'Ván mới', 'class="chinh"') : '<p class="giua nho">Chờ chủ phòng mở ván mới</p>'}</div>`],
      ['hqvai', `<div class="vaihet">${H.vaiHet.map((v, i) => `<div class="${H.ai[i].song ? '' : 'chet'}"><img alt="" src="${TRANH[v]}"><b>${T(i)}</b><small class="${VAIHQ[v][1]}">${VAIHQ[v][0]}</small></div>`).join('')}</div>`],
      ['ke', `<div class="tam"><h2>Nhật ký</h2><div class="dsnk het">${H.nk.map(dong).join('')}</div></div>`]];
  }
  // Phòng chờ: bảng vai và 25 loại lá để đọc trước.
  // Mở to một lá để đọc; chạm bất kỳ đâu để đóng.
  function moLa(k) { const d = $('xemla'); d.innerHTML = `<div class="lato ${L(k)[3]}"><img alt="" src="${LATO(k)}">${DAULUC(k)}<b>${L(k)[0]}<small>${L(k)[1]}</small></b></div><p>${L(k)[2]}</p>${L(k)[4] ? `<p class="nho lucnao">${DAULUC(k)}${L(k)[4] === 'ngay' ? 'Có tác dụng ban ngày' : 'Có tác dụng ban đêm'}</p>` : ''}<button>Đóng</button>`; if (!d.open) d.showModal(); }
  function moVai(v) { const d = $('xemla'); d.innerHTML = `<div class="lato ${VAIHQ[v][1]}"><img alt="" src="${TRANH[v]}"><b>${VAIHQ[v][0]}</b></div><p>${VAIHQ[v][2]}</p><button>Đóng</button>`; if (!d.open) d.showModal(); }
  // Khớp với soSoi() trong hanhquyet.mjs.
  const SOI = n => { const c = xemV().cau.hq || {}, nc = n >= 7; return nc && c.phanboi ? 2 : nc && c.thiensu ? 3 : { 5: 2, 6: 2, 7: 2, 8: 3, 9: 3 }[n]; };
  const NC = [['thiensu', 'Thêm Thiên Sứ'], ['phanboi', 'Thêm Kẻ Phản Bội']], LUATNC = [['haiPhia', 'Sói cũng biết Kẻ Phản Bội', 'phanboi'], ['tinhPB', 'Đếm Kẻ Phản Bội vào số Sói', 'phanboi'], ['tsThua', 'Thiên Sứ chết ban ngày thì Dân thua', 'thiensu'], ['tinhTS', 'Đếm Thiên Sứ vào số Dân', 'thiensu']];
  function nangCao() {
    const V = xemV(), c = V.cau.hq || {}, du = V.nguoi.length >= 7, k = laChu() ? '' : 'disabled', o = ([l, t]) => `<button role="switch" aria-checked="${!!c[l]}" data-l="hqnc" data-x="${l}" ${k}><span>${t}</span><i></i></button>`, them = LUATNC.filter(x => c[x[2]]);
    return `<div class="tam"><h2>Vai nâng cao</h2>${du ? '' : '<p class="nho">Có tác dụng khi bàn từ 7 người.</p>'}<div class="hang docvai">${['thiensu', 'phanboi'].map(v => `<button data-l="hqvai" data-x="${v}"><img alt="" src="${TRANH[v]}"><span>${VAIHQ[v][0]}</span></button>`).join('')}</div><div class="congtac">${NC.map(o).join('')}${them.map(o).join('')}</div>${them.length ? '<p class="nho">Sói thắng khi số Sói bằng số Dân.</p>' : ''}</div>`;
  }
  const NHA = [['qtHoa', 'Quan Tòa hòa vote vẫn được chọn', true], ['bcBu', 'Bị Ba Chĩa thì rút bù', false], ['lqBu', 'Bị Lạm Quyền thì rút bù', false], ['tpMinh', 'Tiều Phu dùng lên mình được', false], ['danhHo', 'Hết giờ thì app đánh hộ', true]], HOAV = { khong: 'Không ai chết', chet: 'Cùng chết', boc: 'Bốc thăm' };
  function luatNha() {
    const c = xemV().cau.hq || {}, k = laChu() ? '' : 'disabled', hv = c.hoaVote || 'khong';
    return LUATNHA({ nut: 'hqnha', mo: moNha, ds: NHA, c, l: 'hqnc', khoa: k, doi: hv === 'khong' ? 0 : 1, them: `<h2 class="mucNho">Hòa vote, không có Quan Tòa</h2><div class="the deu">${Object.entries(HOAV).map(([l, t]) => nut('hqnc', t, `data-x="hoaVote:${l}" aria-pressed="${hv === l}" ${k}`)).join('')}</div>` });
  }
  const tomBo = () => { const n = xemV().nguoi.length, s = SOI(n), c = xemV().cau.hq || {}, nc = n >= 7, ph = +(nc && !!c.phanboi), ts = +(nc && !!c.thiensu); return s ? [['soi', s], ['phanboi', ph], ['thiensu', ts], ['dan', n - s - ph - ts]].filter(x => x[1] > 0) : []; };
  function luat() {
    const V = xemV(), n = V.nguoi.length, s = SOI(n), c = V.cau.hq || {}, nc = n >= 7, ph = nc && c.phanboi ? 1 : 0, ts = nc && c.thiensu ? 1 : 0;
    return `<div class="tam bobai"><div class="dauBo"><h2>25 loại lá</h2><b>${s ? `${n - s - ph - ts} Dân · ${s} Sói${ts ? ' · Thiên Sứ' : ''}${ph ? ' · Phản Bội' : ''}` : '5-9 người'}</b></div><p class="nho">Chạm lá để xem tác dụng.</p>
      <div class="luoi luoihq">${Object.keys(LAHQ).map(k => `<button class="o" data-l="hqdoc" data-x="${k}"><img alt="" loading="lazy" src="${LATO(k)}">${DAULUC(k)}<span>${L(k)[0]}</span></button>`).join('')}</div></div>`;
  }

  // ---------- Lá bài bay ra khi có người đánh ----------
  const bay = taoBay({ anh: LATO, ten: k => L(k)[0], dau: DAULUC, lung: () => TRANH.lung, keu });
  // Từ nhật ký mới và số lá trước sau, dựng lại từng lá đã đi đâu.
  function duongBay(c, H, moi, me, sangDau) {
    const cu = new Set(c.tay.map(x => x.l)), cuaToi = H.tay.filter(x => sangDau || !cu.has(x.l)), ds = [], tru = c.ai.map(x => x.tay), ngayMoi = sangDau || moi.some(x => x.t === 'ngay'), nhom = la => L(la)[3];
    const nho = (la, tu, den, k = 'bo') => ds.push({ kieu: 'nho', la, tu, den, keu: k });
    for (const x of moi) {
      const tuTay = x.i === me ? 'tay' : x.i;
      if (x.t === 'danh') {
        tru[x.i]--; const oBan = L(x.la)[4] || ['vote', 'thitruong', 'daobac', 'nhansoi'].includes(x.la), den = !oBan ? (x.la === 'tientri' ? undefined : 'bo') : x.a;
        ds.push({ kieu: 'to', la: x.la, tu: tuTay, den, nhom: nhom(x.la), trung: x.a });
        if (x.la === 'tieuphu') nho(x.la2, x.a, 'bo'); else if (x.la === 'anxa') nho('vote', x.a, 'bo'); else if (x.la === 'diembao') nho('vote', x.a, x.b, 'rut'); else if (x.la === 'kepharoi') nho(x.la2, x.a, x.b, 'rut');
      } else if (x.t === 'huy') { tru[x.i]--; ds.push({ kieu: 'to', la: x.la, tu: tuTay, den: 'bo' }); }
      else if (x.t === 'epvote') { tru[x.a]--; ds.push({ kieu: 'to', la: 'vote', tu: x.a === me ? 'tay' : x.a, den: x.b, nhom: 'do', trung: x.b }); }
      else if (x.t === 'matla') { tru[x.i]--; tru[x.b]++; const q = x.b === me ? cuaToi.shift() : null; nho(q ? q.la : 'up', tuTay, q ? 'tay:' + q.l : x.b, 'rut'); }
      else if (x.t === 'matluot') nho('cam', x.i, 'bo');
      else if (x.t === 'dua') { tru[x.i]--; tru[x.a]++; nho('up', tuTay, x.a === me ? 'tay' : x.a, 'rut'); }
      else if (x.t === 'cuoptrang') nho('cuoptrang', x.i, 'bo');
      else if (x.t === 'hu') ds.push({ kieu: 'to', la: 'soihu', tu: 'rut' });
    }
    if (ngayMoi) { const song = H.ai.map((x, j) => x.song ? j : -1).filter(j => j >= 0), v = () => song.map(j => { const q = j === me && cuaToi.shift(); return q ? { den: 'tay:' + q.l, la: q.la } : j === me ? 'tay' : j; }); ds.push({ kieu: 'chia', ds: [...v(), ...v()] }); return ds; }
    if (H.conLa < c.conLa) { // ai có nhiều lá hơn phần còn lại sau khi đánh thì vừa rút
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
    if (!c) return; const moi = H.nk.slice(Math.max(0, H.nk.length - (H.nkN - c.nkN))), bayRa = duongBay(c, H, moi, m.toi, m.pha === 'ngay' && (cu.pha === 'hnhan' || cu.pha === 'xem')); if (moi.some(x => x.t === 'chet')) keu('chet', { tre: 300 });
    if (m.pha === 'ket') bay.dung(); else if (bayRa.length) { bay.giau(bayRa); setTimeout(() => bay.them(bayRa)); }
    if (m.pha !== 'ngay') return;
    const vaoNgay = moi.some(x => x.t === 'ngay' && x.ngay > 1);
    if (vaoNgay) hang.push({ chet: moi.filter(x => x.t === 'chet'), tin: moi.filter(x => ['chet', 'yendem', 'tihi'].includes(x.t)).map(chu) });
    for (const x of moi) if (x.t === 'soira' && x.i === m.toi || x.t === 'tihira' || x.t === 'matlagi' || x.t === 'xemtay' && x.i === m.toi) hang.push({ rieng: true, tin: [chu(x)] });
    hang = hang.filter(x => x.tin.length);
    clearTimeout(gioTin); if (hang[0] && !hang[0].rieng) gioTin = setTimeout(() => { if (hang[0] && !hang[0].rieng) { hang.shift(); ve(); } }, 5000);
  }
  const LAM = {
    hqai: d => { const j = +d.x, v = viec(); if (v && (v.ke === 'a' || v.ke === 'b') && v.duoc.has(j)) chon.push(j); else if (v && chon.some((c, k) => c === j && v.buoc[k] !== 'l' && v.buoc[k] !== 'd')) chon = chon.slice(0, chon.indexOf(j)); else if (v && v.buoc.length === 1 && v.ds.some(m => m.a === j)) chon = [j];
      else { const s = v && (v.ke === 'a' || v.ke === 'b') && !v.duoc.has(j) && mocAi !== j && viSao(v, j)[1]; if (s) { bao(s, document.querySelector('.giuaban')); mocAi = j; return; } if (mocAi !== null) $('bao').classList.remove('hien'); xemAi = xemAi === j ? null : j; }
      mocAi = null; ve(); },
    hqla: d => { const l = +d.x, H = h(); if (H.hoi?.length && H.cho.loai === 'hiepuoc') { if (H.hoi.some(m => m.l === l)) chon = chon[0] === l ? [] : [l]; } else if (H.nuoc) { laChon = laChon === l ? null : l; chon = []; } else { moLa(H.tay.find(x => x.l === l).la); return; } ve(); },
    hqd: d => { chon.push(+d.x); ve(); }, hql: d => { chon.push(+d.x); ve(); },
    hqdanh: () => { const v = viec(), H = h(); if (v?.hoi) { if (v.xong) gui({ t: 'chon', m: v.xong }); } else if (!H.tay.length) gui({ t: 'danh' }); else if (v && (v.xong || !v.ds.length)) gui({ t: 'danh', l: laChon, m: v.xong }); },
    hqnha: () => { moNha = !moNha; ve(); }, hqso: () => { moSo = !moSo; xemAi = null; ve(); }, hqtin: () => { hang.shift(); ve(); }, hqdoc: d => moLa(d.x), hqnc: d => gui({ t: 'cau', hq: d.x }), hqts: d => gui({ t: 'chon', m: { a: +d.x } }), hqvai: d => moVai(d.x),
    mode: d => gui({ t: 'mode', mode: d.x }), luot: d => gui({ t: 'cau', luot: +d.x })
  };
  return { thu: { dat(l, c) { laChon = l; chon = [...c]; }, viec, viSao }, day, SOI, tomBo, nangCao, luatNha, vNgay, vNhan, vToi, vKet, luat, loiVai, nhan, LAM };
};
