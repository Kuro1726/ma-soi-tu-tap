// Màn hình của mode Nhiều Đêm. Cả ván dùng chung một lưới người chơi trên mặt bàn, gói trong một màn hình.
const taoND = ({ esc, nut, gui, ve, xemV, dangGiu, laChu, ten, mau, moThe }) => {
  const DB = ['tientri', 'tapsu', 'baove', 'phuthuy', 'thosan', 'cupid', 'hoikin', 'truonglang', 'hoangtu', 'gali', 'kebenh', 'lycan', 'bansoi', 'soicon', 'theosoi', 'chandoi']; // cùng danh sách với DAC_BIET trong phong-nd.mjs
  const VIEC = {
    soi: 'Mỗi đêm cả bầy chọn cắn một người. Số Sói bằng số người còn lại là thắng.', dan: 'Ban đêm bạn ngủ. Ban ngày tìm và treo cổ hết Sói.', tientri: 'Mỗi đêm soi một người, biết họ có phải Sói không.', baove: 'Mỗi đêm che chở một người khỏi Sói. Không giữ một người hai đêm liền.',
    phuthuy: 'Có một bình cứu người bị cắn và một bình độc. Mỗi bình dùng một lần trong cả ván.', thosan: 'Khi chết, bạn bắn chết thêm một người.', cupid: 'Đêm đầu ghép hai người thành cặp đôi. Một người chết thì người kia chết theo. Khác phe thì họ chỉ thắng khi còn đúng hai người.',
    tapsu: 'Khi Tiên Tri chết, bạn thay: từ đêm sau thức khi gọi Tiên Tri.', hoikin: 'Hai người Hội Kín. Đêm đầu nhận mặt nhau nên biết chắc người kia là Dân.', truonglang: 'Phiếu của bạn tính hai. App âm thầm cộng, không báo là ai.', hoangtu: 'Bị treo cổ thì bạn lộ mặt và được tha. Chết kiểu khác thì vẫn chết.',
    gali: 'Bị Sói cắn thì bạn sống thêm một ngày rồi mới chết. App không báo cho bạn biết.', kebenh: 'Sói ăn bạn thì cả bầy ốm, đêm sau không giết được ai.', lycan: 'Bạn là Dân, nhưng Tiên Tri soi ra Sói.', bansoi: 'Lúc đầu là Dân. Bị Sói cắn thì không chết mà thành Sói.',
    soicon: 'Bạn là Sói. Bạn chết thì đêm sau cả bầy được cắn hai người.', theosoi: 'Theo phe Sói. Đêm đầu bạn thấy ai là Sói, Sói không biết bạn. Tiên Tri soi bạn ra Dân. Hết Sói là bạn thua.', chandoi: 'Bạn muốn bị cả làng treo cổ: được vậy là bạn thắng, ván vẫn chơi tiếp.'
  };
  let chon = [], moSo = false, hang = [], gioTin, docVai = null;
  const g = () => xemV().nd, toi = () => xemV().toi, T = j => j === toi() ? 'Bạn' : esc(xemV().nguoi[j].ten), t2 = j => j === toi() ? 'bạn' : esc(xemV().nguoi[j].ten), chet = () => !g().song[toi()], ds = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' và ' + a.at(-1);

  // ---------- Lưới người ----------
  function luoi({ duoc = null, lo = {}, phu = () => '', bi = [] } = {}) {
    const V = xemV(), G = g(), n = V.nguoi.length, cot = n <= 6 ? 3 : n <= 8 || n === 11 || n === 12 ? 4 : 5;
    return `<div class="lng" style="--cot:${cot}" data-hang="${Math.ceil(n / cot)}">${V.nguoi.map((x, j) => {
      const v = lo[j] || (j === toi() && !chet() ? null : G.lo[j]), d = duoc?.includes(j), c = chon.includes(j), s = G.song[j];
      return `<button class="ng${j === toi() ? ' minh' : ''}${s ? '' : ' chet'}${d ? ' duoc' : ''}${c ? ' dachon' : ''}${duoc && !d && !c ? ' mo' : ''}${[].concat(bi).includes(j) ? ' bi' : ''}" ${d ? `data-l="ndchon" data-x="${j}" aria-pressed="${c}"` : 'disabled'}><img alt="" src="${TRANH[v || 'lung']}"><b>${T(j)}</b>${v ? `<small class="${mau(v)}">${ten(v)}</small>` : ''}${s ? phu(j) : v ? '' : '<small>đã chết</small>'}${x.mat ? '<small class="soi">mất mạng</small>' : ''}</button>`;
    }).join('')}</div>`;
  }
  const the = j => { const v = xemV().nguoi[j].the; return v ? `<small class="nhanla ${mau(v)}">${ten(v)}</small>` : ''; };
  const demPhieu = j => { const s = g().phieu?.filter(x => x === j).length; return s ? `<small class="phieu">${s} phiếu</small>` : ''; };

  // ---------- Lời kể ----------
  const TL = ' Phiếu Trưởng Làng tính hai.', raGi = x => x.vai ? ten(x.vai) : x.ra === 'soi' ? 'Ma Sói' : 'không phải Sói';
  function chu(x) {
    const i = x.i === undefined ? '' : T(x.i), a = x.a === undefined || x.a === null ? '' : t2(x.a), vai = x.vai ? ` (${ten(x.vai)})` : '';
    switch (x.t) {
      case 'thanhsoi': return `${i} bị cắn và thành Ma Sói.`; case 'li': return `Gã Lì ${i} bị cắn, sống thêm một ngày.`; case 'om': return 'Bầy Sói ốm vì ăn Kẻ Bệnh, không ai chết.'; case 'lentri': return x.i === toi() ? 'Tiên Tri đã chết. Từ đêm nay bạn thức khi gọi Tiên Tri.' : `${i} thay Tiên Tri.`;
      case 'chandoi': return x.i === toi() ? 'Bạn đạt được mục tiêu, bạn thắng.' : `Kẻ Chán Đời ${i} đạt được mục tiêu.`; case 'hoangtu': return `${i} là Hoàng Tử, không bị treo.`; case 'bay': return `${ds(x.ds.map(T))} là Sói.`; case 'hoi': return x.ds.length ? `Hội Kín cùng bạn: ${ds(x.ds.map(T))}.` : '';
      case 'dem': return `Đêm ${x.dem}.`; case 'sang': return `Ngày ${x.dem}.`; case 'yen': return 'Đêm qua bình yên.';
      case 'chet': return `${i} ${{ dem: 'chết trong đêm', yeu: 'chết theo người yêu', ban: 'bị Thợ Săn bắn', treo: 'bị treo cổ' }[x.vi]}${vai}.`;
      case 'ban': return a ? `Thợ Săn ${i} ngắm ${a}.` : `Thợ Săn ${i} không bắn ai.`;
      case 'phieu': { const m = {}; x.phieu.forEach((j, k) => { if (j !== null) (m[j] ||= []).push(k === toi() ? 'Bạn' : esc(xemV().nguoi[k].ten)); }); return Object.entries(m).sort((p, q) => q[1].length - p[1].length).map(([j, k]) => +j < 0 ? `${ds(k)} bỏ qua.` : `${ds(k)} chỉ ${t2(+j)}.`).join(' ') + (x.tl ? TL : ''); }
      case 'lai': return `Hòa phiếu: ${ds(x.ds.map(t2))}. Bỏ phiếu lại.`; case 'cungchet': return 'Hòa phiếu, cùng bị treo cổ.';
      case 'khongtreo': return { hoa: 'Hòa phiếu, không ai bị treo.', khong: 'Không ai bị treo.', tha: 'Cả làng tha.' }[x.vi];
      case 'xu': return `Xử ${a}: ${x.treo} treo, ${x.tha} tha.${x.tl ? TL : ''}`; case 'noi': return `${i}: “Tôi soi ${a}, ra ${x.ra === 'soi' ? 'Ma Sói' : 'người tốt'}.”`;
      case 'cap': return `${x.i === toi() ? 'Bạn' : 'Cupid'} ghép ${a} và ${t2(x.b)}.`; case 'yeu': return x.i === toi() ? `Người yêu: ${a}.` : '';
      case 'bao': return `${i} bảo vệ ${x.a === x.i ? 'mình' : a}.`; case 'nghi': return `${i} không bảo vệ ai.`; case 'soi': return `${i} soi ${a}: ${raGi(x)}.`;
      case 'can': return `Sói cắn ${a}.`; case 'cuu': return `${i} cứu ${a}.`; case 'doc': return `${i} đầu độc ${a}.`; case 'ket': return { dan: 'Dân thắng.', soi: 'Sói thắng.', doi: 'Cặp đôi thắng.', khong: 'Không còn ai sống.' }[x.phe];
    }
    return '';
  }
  const dong = x => { const c = chu(x); return c ? `<p class="${x.rieng ? 'rieng' : ['chet', 'dem', 'sang', 'yen'].includes(x.t) ? 'to' : ''}">${c}</p>` : ''; };
  const kin = () => chet() ? g().nk : g().nk.filter(x => !x.rieng); // chuyện riêng chỉ hiện khi giữ nút nhớ lại
  const so = () => ['ndso', `<button class="soghi" data-l="ndso" aria-label="Xem nhật ký"><span class="nk">${kin().slice(-2).map(dong).join('') || '<p>Chưa có diễn biến.</p>'}</span></button>`];
  const nhac = (t, p = '') => ['ndnhac', `<p class="lon">${t}</p>${p ? `<p class="giua nho">${p}</p>` : ''}<div class="han"><i id="vach"></i></div>`];

  function phuLop() {
    const G = g(), V = xemV();
    if (dangGiu()) return ['ndphu', `<div class="phu tren"><p class="lon">${ten(G.vai)}${G.thanhSoi ? ', giờ là Ma Sói' : ''}</p><p>${viecCua(G)}</p>${G.dong.length ? `<p>Đồng bọn: ${ds(G.dong.map(T))}.</p>` : ''}${G.yeu !== null ? `<p class="rieng">Người yêu: ${t2(G.yeu)}${G.yeuVai ? ` (${ten(G.yeuVai)})` : ''}.</p>` : ''}${G.thuoc ? `<p class="rieng">Cứu: ${G.thuoc.cuu ? 'còn' : 'hết'} · Độc: ${G.thuoc.doc ? 'còn' : 'hết'}</p>` : ''}${G.nk.filter(x => x.rieng?.includes(toi()) && !['yeu', 'nghi'].includes(x.t)).slice(-7).map(x => `<p class="rieng">${chu(x)}</p>`).join('')}</div>`];
    if (hang.length) return ['ndphu', `<div class="phu tren tinhq">${hang[0].tin.map(x => `<p class="${hang[0].tin.length < 4 ? 'lon' : ''}">${x}</p>`).join('')}${hang[0].them ? `<p class="nho">${hang[0].them}</p>` : ''}${nut('ndtin', hang[0].rieng ? 'Đã hiểu' : 'Tiếp', 'class="chinh"')}</div>`];
    if (moSo) return ['ndphu', `<div class="phu duoi so"><h2>Nhật ký</h2><p class="nho">${boVai(G.bo)}.</p><div class="dsnk">${kin().map(dong).reverse().join('')}</div>${nut('ndso', 'Đóng')}</div>`];
    if (moThe()) return ['ndphu', `<div class="phu duoi"><h2>Bạn nhận là ai?</h2><div class="the">${Object.entries(G.bo).map(([v, k]) => nut('the', `<i class="${mau(v)}"></i>${ten(v)}${k > 1 ? ` ×${k}` : ''}`, `data-x="${v}" aria-pressed="${V.nguoi[toi()].the === v}"`)).join('')}</div>${nut('mothe', 'Đóng')}</div>`];
    return null;
  }
  const viecCua = G => G.thanhSoi ? VIEC.soi : G.vai === 'chandoi' && G.luat.chan === 'chet' ? 'Bạn muốn chết, chết kiểu nào cũng được: được vậy là bạn thắng, ván vẫn chơi tiếp.' : VIEC[G.vai];
  const boVai = b => ds(Object.entries(b).map(([v, k]) => `${k} ${ten(v)}`));

  // ---------- Đêm ----------
  const THUC = { cupid: 'Cupid', capdoi: 'Cặp đôi', baove: 'Bảo Vệ', soi: 'Ma Sói', tientri: 'Tiên Tri', phuthuy: 'Phù Thủy', hoikin: 'Hội Kín', theosoi: 'Kẻ Theo Sói' };
  const tinNgay = () => { const nk = g().nk, k = nk.findLastIndex(x => x.t === 'dem'); return nk.slice(Math.max(0, nk.slice(0, k).findLastIndex(x => x.t === 'phieu')), k).filter(x => ['chet', 'khongtreo', 'hoangtu'].includes(x.t)).map(chu).join(' '); };
  function vDem() {
    const G = g(), b = G.buoc, x = G.viec, mo = b.vai === 'mo';
    if (chet()) return [nhac(mo ? `Đêm ${G.dem}` : b.doan === 'goi' ? `${THUC[b.vai]} thức` : `Đêm ${G.dem}`, 'Bạn đã chết · Chỉ xem, đừng nói.'), ['ndluoi', luoi()], so(), phuLop()];
    if (!x) return [['dem', `<div class="dem"><p class="lon">${mo ? 'Cả làng nhắm mắt' : `${THUC[b.vai]} ${b.doan === 'goi' ? 'mở mắt' : 'nhắm mắt'}`}</p><p class="nho">${mo ? `${G.dem > 1 ? tinNgay() + ' ' : ''}Nghe gọi vai mới mở mắt.` : 'Không phải bạn.'}</p></div>`], phuLop()];
    const c = x.can, lo = x.vai === 'soi' ? Object.fromEntries([[toi(), G.thanhSoi ? 'soi' : G.vai], ...Object.entries(G.dongVai)]) : {}, tin = x.tin.map(t => t.t === 'cap' ? `Người yêu: ${t2(t.a)}${t.vai ? ` (${ten(t.vai)})` : ''}. Một người chết, người kia chết theo.` : t.t === 'bay' ? `Sói: ${ds(t.ds.map(T))}` : t.t === 'hoi' ? (t.ds.length ? `Cùng Hội Kín: ${ds(t.ds.map(T))}` : 'Không ai cùng Hội Kín') : t.t === 'om' ? '' : `${T(t.a)} ${t.ra === 'soi' || t.vai ? 'là ' : ''}${raGi(t)}.`);
    if (x.vai === 'soi') {
      chon = x.chon?.[toi()] === undefined ? [] : [x.chon[toi()]]; const ai = j => Object.entries(x.chon || {}).filter(([, y]) => y === j).map(([k]) => T(+k)), song = G.dong.filter(j => G.song[j]);
      const om = x.tin.some(t => t.t === 'om'); return [nhac(c ? (x.lan ? `Cắn người thứ ${x.lan === 1 ? 'nhất' : 'hai'}` : 'Cắn ai?') : om ? 'Cả bầy ốm, đêm nay nhịn' : 'Đêm đầu không cắn', c ? (x.lan === 1 ? 'Sói Con chết, đêm nay cắn 2 người.' : song.length ? 'Cả bầy chọn cùng 1 người.' : 'Chạm để chọn.') : song.length ? `Đồng bọn: ${ds(song.map(T))}.` : 'Bạn là Sói duy nhất.'), ['ndluoi', luoi({ duoc: c ? x.duoc : null, lo, phu: j => { const a = ai(j); if (x.daCan?.includes(j)) return '<small class="soi">đã chọn</small>'; return a.length ? `<small class="soi">${a.length > 1 ? a.length + ' Sói' : a[0]}</small>` : ''; } })], phuLop()];
    }
    if (x.vai === 'phuthuy') {
      const nan = x.nan, dau = !c ? 'Xong lượt' : nan.length ? `${ds(nan.map(T))} bị cắn` : G.thuoc.cuu ? 'Chưa ai bị cắn' : 'Làm gì đêm nay?';
      return [nhac(dau, c ? `Cứu: ${G.thuoc.cuu ? 'còn' : 'hết'} · Độc: ${G.thuoc.doc ? 'còn' : 'hết'}` : 'Nhắm mắt lại.'), ['ndluoi', luoi({ duoc: c ? x.duoc : null, bi: nan })],
        c && ['ndnut', `<div class="hang">${nan.map(j => nut('ndcuu', `Cứu ${t2(j)}`, `class="cuu" data-x="${j}"`)).join('')}${chon.length ? nut('ndlam', `Độc ${t2(chon[0])}`, 'class="chinh"') : nut('ndboqua', 'Bỏ qua')}</div>`], phuLop()];
    }
    const HOI = { cupid: ['Ghép đôi 2 người', 'Chọn được cả mình.'], baove: ['Bảo vệ ai?', 'Không chọn lại đêm trước.'], tientri: ['Soi ai?', ''] }, can = c === 'cupid' ? 2 : 1;
    return [nhac(c ? HOI[c][0] : tin[0] || 'Xong lượt', c ? HOI[c][1] : 'Nhắm mắt lại.'), ['ndluoi', luoi({ duoc: c ? x.duoc : null, lo: Object.fromEntries(x.tin.flatMap(t => t.vai && t.a !== undefined ? [[t.a, t.vai]] : t.ra === 'soi' ? [[t.a, 'soi']] : t.t === 'bay' ? t.ds.map(j => [j, 'soi']) : t.t === 'hoi' ? t.ds.map(j => [j, 'hoikin']) : [])) })],
      c && ['ndnut', `<div class="hang">${c === 'baove' ? nut('ndboqua', 'Bỏ qua') : ''}${nut('ndlam', chon.length < can ? (can === 2 ? 'Chọn 2 người' : 'Chọn 1 người') : { cupid: `Ghép ${chon.map(t2).join(', ')}`, baove: `Bảo vệ ${t2(chon[0])}`, tientri: `Soi ${t2(chon[0])}` }[c], `class="chinh" ${chon.length < can ? 'disabled' : ''}`)}</div>`], phuLop()];
  }

  // ---------- Ngày ----------
  function vBan() {
    const V = xemV(), t = V.nguoi[toi()], s = V.nguoi.filter((x, j) => x.san && !x.may && g().song[j]).length, n = V.nguoi.filter((x, j) => !x.may && g().song[j]).length;
    return [['ndluoi', luoi({ phu: j => the(j) + (V.nguoi[j].san && !V.nguoi[j].may ? '<i title="Sẵn sàng"></i>' : '') })], so(), chet() ? ['ndnut', '<p class="giua nho">Bạn đã chết · Chỉ xem, đừng nói.</p>'] : ['nutban', `<div class="hang ba">${nut('mothe', t.the ? ten(t.the) : 'Nhận vai')}<button class="nho2" data-giu>Nhớ vai</button>${nut('san', `Sẵn sàng ${s}/${n}`, `aria-pressed="${t.san}"`)}</div>`], phuLop()];
  }
  function vPhieu() {
    const V = xemV(), G = g(); if (V.now + (Date.now() - nhanLuc) < V.tu + V.d321) return [['321', '<div class="dem321"><p class="lon">Cùng chỉ tay</p><p class="so" id="so3"></p></div>']];
    chon = G.phieuToi === null || G.phieuToi < 0 ? [] : [G.phieuToi]; const song = G.song.filter(Boolean).length, da = G.daBo.filter((x, j) => x && G.song[j]).length;
    return [nhac(chet() ? 'Đang bỏ phiếu' : G.lai ? 'Hòa phiếu, chỉ lại' : 'Bạn chỉ ai?', `${da}/${song} đã chọn`), ['ndluoi', luoi({ duoc: chet() ? null : G.duocChi, phu: j => G.daBo[j] ? '<small class="dan">đã chọn</small>' : '' })], !chet() && ['ndnut', `<div class="hang">${nut('ndkhong', 'Không treo ai', `aria-pressed="${G.phieuToi === -1}"`)}</div>`], phuLop()];
  }
  function vBien() {
    const G = g(), la = G.bi === toi();
    return [nhac(la ? 'Bạn bị chỉ nhiều nhất' : `${T(G.bi)} biện hộ`, la ? 'Nói lời cuối.' : 'Nghe biện hộ rồi xét xử.'), ['ndluoi', luoi({ bi: G.bi, phu: demPhieu })], so(), la && ['ndnut', `<div class="hang">${nut('san', 'Nói xong', 'class="chinh"')}</div>`], phuLop()];
  }
  function vXu() {
    const G = g(), la = G.bi === toi(), song = G.song.filter(Boolean).length - 1, da = G.daBo.filter(Boolean).length;
    return [nhac(la ? 'Cả làng đang xử bạn' : `Treo cổ ${t2(G.bi)}?`, `${da}/${song} đã chọn · Treo cần nhiều hơn tha`), ['ndluoi', luoi({ bi: G.bi, phu: j => G.daBo[j] ? '<small class="dan">đã chọn</small>' : '' })], so(), !la && !chet() && ['ndnut', `<div class="hang doi2">${nut('ndxu', 'Tha', `data-x="0" aria-pressed="${G.xuToi === false}"`)}${nut('ndxu', 'Treo cổ', `data-x="1" class="${G.xuToi === true ? '' : 'chinh'}" aria-pressed="${G.xuToi === true}"`)}</div>`], phuLop()];
  }
  function vThoSan() {
    const G = g(), x = G.viec, moi = G.nk.slice(G.nk.findLastIndex(y => y.t === 'sang' || y.t === 'phieu')).filter(y => y.t === 'chet').map(chu).join(' ');
    if (!x) return [nhac(`${T(G.ban)} là Thợ Săn`, `${moi ? moi + ' ' : ''}Đang chọn bắn ai.`), ['ndluoi', luoi({ bi: G.ban })], so(), phuLop()];
    return [nhac('Bạn chết · Bắn ai?', moi), ['ndluoi', luoi({ duoc: x.duoc })], ['ndnut', `<div class="hang">${nut('ndboqua', 'Không bắn')}${nut('ndlam', chon.length ? `Bắn ${t2(chon[0])}` : 'Chọn 1 người', `class="chinh" ${chon.length ? '' : 'disabled'}`)}</div>`]];
  }
  function vKet() {
    const V = xemV(), G = g(), k = V.kq, soi = G.bay.map(t2);
    return [['td', `<p class="lon">${k.ketQua}</p><p class="giua">${k.thang.includes(toi()) ? 'Bạn thắng.' : 'Bạn thua.'} Sói: ${ds(soi)}.${G.cap ? ` Cặp đôi: ${ds(G.cap.map(t2))}.` : ''}${k.chan !== null ? ` ${k.chan === toi() ? 'Bạn' : `Kẻ Chán Đời ${t2(k.chan)}`} thắng riêng.` : ''}</p>`],
      ['nut', `<div class="hang">${laChu() ? nut('vanmoi', 'Ván mới', 'class="chinh"') : '<p class="giua nho">Chờ chủ phòng mở ván mới</p>'}</div>`],
      ['hqvai', `<div class="vaihet">${G.lo.map((v, i) => `<div class="${G.song[i] ? '' : 'chet'}"><img alt="" src="${TRANH[v]}"><b>${T(i)}</b><small class="${mau(v)}">${ten(v)}</small></div>`).join('')}</div>`],
      ['ke', `<div class="tam"><h2>Nhật ký</h2><div class="dsnk het">${G.nk.map(dong).join('')}</div></div>`]];
  }

  // ---------- Phòng chờ ----------
  const LUAT = [['loVai', 'Lộ vai khi chết'], ['demDau', 'Đêm đầu có người chết'], ['tuBaoVe', 'Bảo Vệ tự cứu mình'], ['bienHo', 'Biện hộ trước khi treo'], ['bietVai', 'Người yêu biết vai của nhau'], ['soiVai', 'Tiên Tri thấy đúng lá vai']], CHAN = { treo: 'Bị treo cổ', chet: 'Chết kiểu nào cũng được' }, HOA = { khong: 'Không treo ai', lai: 'Bỏ phiếu lại', chet: 'Cùng chết' };
  function luat() {
    const V = xemV(), c = V.cau.nd, chu = laChu(), n = V.nguoi.length, dan = n - c.soi - c.vai.length - (c.vai.includes('hoikin') ? 1 : 0), kh = chu ? '' : 'disabled';
    return `<div class="tam bobai"><div class="dauBo"><h2>Bộ vai</h2><b class="${V.loi ? 'soi' : 'dan'}">${dan < 0 ? `thừa ${-dan}` : `${n} người`}</b></div>
      <p class="nho">${docVai ? `<b>${ten(docVai)}</b>: ${VIEC[docVai]}` : `${chu ? 'Chạm lá để bật tắt vai.' : 'Chạm lá để xem vai.'}${V.loi ? '' : ` ${Math.abs(V.can) <= 3 ? 'Bộ này cân bằng.' : V.can > 0 ? 'Bộ này lợi cho Dân.' : 'Bộ này lợi cho Sói.'}`}`}</p>
      <div class="demsoi"><img alt="" src="${TRANH.soi}"><b>Ma Sói</b>${nut('ndsoi', '−', `data-x="-1" aria-label="Bớt Sói" ${kh || (c.soi <= 1 ? 'disabled' : '')}`)}<b class="so">${c.soi}</b>${nut('ndsoi', '+', `data-x="1" aria-label="Thêm Sói" ${kh || (c.soi >= 5 ? 'disabled' : '')}`)}</div>
      <div class="luoi nd">${DB.map(v => `<button class="o ${mau(v)}" data-l="ndvai" data-x="${v}" aria-pressed="${c.vai.includes(v)}"><img alt="" src="${TRANH[v]}"><span>${v === 'hoikin' ? '2 ' : ''}${ten(v)}</span></button>`).join('')}<button class="o dan soluong" data-l="ndvai" data-x="dan" aria-pressed="${dan > 0}"><img alt="" src="${TRANH.dan}"><span>${Math.max(0, dan)} Dân Làng</span></button></div>
      ${chu ? `<div class="hang">${nut('ndgoiy', 'Bộ gợi ý', `aria-pressed="${c.tuDong}"`)}</div>` : ''}</div>`;
  }
  const luatNha = () => { const c = xemV().cau.nd, k = laChu() ? '' : 'disabled'; return `<div class="tam"><h2>Luật bàn</h2><div class="congtac">${LUAT.map(([l, t]) => `<button role="switch" aria-checked="${c[l]}" data-l="ndluat" data-x="${l}" ${k}><span>${t}</span><i></i></button>`).join('')}</div><h2 class="mucNho">Hòa phiếu thì</h2><div class="the deu">${Object.entries(HOA).map(([l, t]) => nut('ndhoa', t, `data-x="${l}" aria-pressed="${(c.hoa || 'khong') === l}" ${k}`)).join('')}</div>${c.vai.includes('chandoi') ? `<h2 class="mucNho">Kẻ Chán Đời thắng khi</h2><div class="the deu">${Object.entries(CHAN).map(([l, t]) => nut('ndchan', t, `data-x="${l}" aria-pressed="${(c.chan || 'treo') === l}" ${k}`)).join('')}</div>` : ''}${laChu() ? `<h2 class="mucNho">Thời gian bàn</h2><div class="the">${[0, 1, 2, 3, 5, 7].map(f => nut('ndphut', f ? f + 'p' : 'Tự động', `data-x="${f}" aria-pressed="${c.phut === f}"`)).join('')}</div>` : ''}</div>`; };
  const loiVai = () => { const G = g(); return !dangGiu() ? 'Giữ tay lên lá để xem.' : (G.dong.length ? `Đồng bọn: ${ds(G.dong.map(T))}. ` : '') + viecCua(G); };

  // ---------- Tin mới tới ----------
  let nhanLuc = 0;
  function nhan(cu, m) {
    nhanLuc = Date.now(); const G = m.nd; if (!G) { chon = []; hang = []; moSo = false; return; } const c = cu?.nd;
    if (cu?.pha !== m.pha || c?.buoc?.vai !== G.buoc?.vai || c?.viec?.can !== G.viec?.can) chon = []; if (cu?.pha !== m.pha) { moSo = false; hang = []; } chon = chon.filter(j => G.song[j]);
    if (!c || m.pha === 'ket') return;
    if (c.song[m.toi] && !G.song[m.toi] && !G.viec) hang.push({ rieng: true, tin: ['Bạn đã chết'], them: 'Từ giờ bạn thấy hết vai · Chỉ xem, đừng nói.' });
    else if (cu.pha === 'nthosan' && c.ban === m.toi && m.pha !== 'nthosan') hang.push({ rieng: true, tin: ['Bạn đã chết'], them: 'Từ giờ bạn thấy hết vai · Chỉ xem, đừng nói.' });
    else if (m.pha === 'nban' && cu.pha !== 'nban') hang.push({ tin: G.nk.slice(G.nk.findLastIndex(x => x.t === 'sang')).filter(x => ['chet', 'yen'].includes(x.t)).map(chu) });
    if (G.song[m.toi] && G.nk.slice(Math.max(0, G.nk.length - (G.nkN - c.nkN))).some(x => ['lentri', 'thanhsoi'].includes(x.t) && x.rieng)) hang.push({ rieng: true, tin: ['Có tin riêng cho bạn'], them: 'Giữ nút Nhớ vai để đọc.' }); // không hiện thẳng, người ngồi cạnh liếc thấy
    clearTimeout(gioTin); if (hang[0] && !hang[0].rieng) gioTin = setTimeout(() => { if (hang[0] && !hang[0].rieng) { hang.shift(); ve(); } }, 6500);
    if (G.viec?.can && !c.viec?.can && m.nguoi[m.toi].xa) { try { navigator.vibrate?.(120); } catch {} } // ngồi cùng bàn mà rung là lộ vai
  }
  const LAM = {
    ndchon: d => { const V = xemV(), j = +d.x, c = g().viec?.can; if (V.pha === 'nphieu') return gui({ t: 'phieu', j }); if (c === 'soi') return gui({ t: 'lam', a: j }); chon = chon.includes(j) ? chon.filter(x => x !== j) : c === 'cupid' ? [...chon.slice(-1), j] : [j]; ve(); },
    ndlam: () => gui({ t: 'lam', a: chon[0], b: chon[1] }), ndboqua: () => gui({ t: 'lam', boQua: true }), ndcuu: d => gui({ t: 'lam', cuu: +d.x }), ndkhong: () => gui({ t: 'phieu', j: -1 }), ndxu: d => gui({ t: 'xu', treo: d.x === '1' }),
    ndso: () => { moSo = !moSo; ve(); }, ndtin: () => { hang.shift(); ve(); }, ndsoi: d => gui({ t: 'nd', soi: +d.x }), ndvai: d => { docVai = d.x; if (laChu() && d.x !== 'dan') gui({ t: 'nd', vai: d.x }); ve(); }, ndgoiy: () => gui({ t: 'nd', goiY: true }),
    ndluat: d => gui({ t: 'nd', [d.x]: !xemV().cau.nd[d.x] }), ndhoa: d => gui({ t: 'nd', hoa: d.x }), ndchan: d => gui({ t: 'nd', chan: d.x }), ndphut: d => gui({ t: 'nd', phut: +d.x })
  };
  return { ndem: vDem, nban: vBan, nphieu: vPhieu, nbien: vBien, nxu: vXu, nthosan: vThoSan, vKet, luat, luatNha, loiVai, nhan, LAM };
};
