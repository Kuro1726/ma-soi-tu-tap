// Màn hình của mode Nhiều Đêm. Cả ván dùng chung một lưới người chơi trên mặt bàn, gói trong một màn hình.
// MAU (?mau=1): kiểu màn mới đang chờ user duyệt. Cùng luật, cùng nút; chỉ khác cách vẽ (mau.css). Duyệt xong thì bỏ nhánh cũ.
const MAU = new URLSearchParams(location.search).has('mau');
// Khối dùng chung của kiểu mới cho cả ba chế độ. oMau: một ô là lá bài, dấu trên lá, tên, một dòng nhỏ. lenh: data-l... thì bấm được.
const TICH = '<i class="msan" title="Xong"></i>', SAO = '<i class="mthang" title="Thắng"></i>';
const oMau = ({ anh, ten = '', nho = '', lop = '', lenh = '', dau = '' }) => `<${lenh ? 'button' : 'div'} class="mng ${lop}" ${lenh}><span class="mla"><img alt="" src="${anh}">${dau}</span>${ten ? `<b>${ten}</b>` : ''}${nho}</${lenh ? 'button' : 'div'}>`;
const cotMau = n => n <= 4 ? 2 : n <= 6 ? 3 : n <= 8 ? 4 : n === 9 ? 3 : n <= 12 ? 4 : 5;
const luoiO = o => { const cot = cotMau(o.length), hang = Math.ceil(o.length / cot); return `<div class="mban" data-hang="${hang}" style="--cot:${cot};--hang:${hang}">${o.join('')}</div>`; };
const nhacMau = (t, p = '', lop = '') => ['ndnhac', `<div class="mnhac ${lop}"><span class="lon">${t}</span>${p ? `<span class="nho">${p}</span>` : ''}</div>`];
const dongSo = dong => MAU ? `<div class="hang"><button data-l="baoloi">Báo lỗi</button>${dong}</div>` : dong;
const canhMau = ({ kieu = '', nho = '', the = '', lon = [], them = '', nut }) => `<div class="mcanh ${kieu}">${nho ? `<p class="mnho">${nho}</p>` : ''}${the}${lon.map(t => `<p class="lon">${t}</p>`).join('')}${them ? `<p class="mnho">${them}</p>` : ''}${nut}</div>`;
const theMau = (anh, chu1, chu2 = '') => `<figure class="mthe"><img alt="" src="${anh}"><figcaption><b>${chu1}</b>${chu2 ? `<small>${chu2}</small>` : ''}</figcaption></figure>`, thesMau = ds => ds.length ? `<div class="mthes" data-so="${Math.min(ds.length, 4)}">${ds.join('')}</div>` : '';
const taoND = ({ esc, nut, gui, ve, xemV, dangGiu, laChu, ten, mau, moThe }) => {
  const NHOM = [['Phe Dân', ['tientri', 'tapsu', 'baove', 'phuthuy', 'thosan', 'cupid', 'hoikin', 'truonglang', 'hoangtu', 'thayte', 'thamtu', 'badong', 'phapsucam', 'gayroi', 'gali', 'kebenh', 'lycan', 'bansoi', 'gakho', 'chuhoa']], ['Phe Sói', ['soicon', 'soidon', 'theosoi', 'phapsusoi']], ['Chơi riêng', ['chandoi', 'giaochu', 'giangho']]], DB = NHOM.flatMap(x => x[1]); // cùng danh sách với DAC_BIET trong phong-nd.mjs
  let chon = [], moSo = false, moBo = false, moNha = false, hang = [], gioTin, docVai = null;
  const g = () => xemV().nd, toi = () => xemV().toi, T = j => j === toi() ? 'Bạn' : esc(xemV().nguoi[j].ten), t2 = j => j === toi() ? 'bạn' : esc(xemV().nguoi[j].ten), chet = () => !g().song[toi()], ds = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' và ' + a.at(-1);

  // ---------- Lưới người ----------
  // Kiểu mới: không khung, lá to theo chỗ trống, dấu nằm trên lá. dau: dấu trên lá; ban: hiện vai đang nhận và ai sẵn sàng; ket: màn kết quả.
  function luoiMau({ duoc = null, lo = {}, phu = () => '', bi = [], dau = () => '', ban = false, ket = false } = {}) {
    const V = xemV(), G = g();
    return luoiO(V.nguoi.map((x, j) => {
      const v = lo[j] || (j === toi() && !chet() ? null : G.lo[j]), song = G.song[j], d = duoc?.includes(j), c = chon.includes(j), nhan = ban && song && x.the, xong = ban && song && x.san && !x.may;
      const duoi = v ? `<small class="${mau(v)}">${ten(v)}</small>` : nhan ? `<small>nhận ${ten(x.the)}</small>` : '', them = song ? phu(j) : '';
      return oMau({ anh: TRANH[v || 'lung'], ten: T(j), nho: them || duoi || (x.mat && !ket ? '<small class="soi">mất mạng</small>' : G.cam === j && song ? '<small>bị câm</small>' : ''), lenh: d ? `data-l="ndchon" data-x="${j}" aria-pressed="${c}"` : '',
        dau: (nhan ? `<i class="mnhan"><img alt="" src="${TRANH[x.the]}"></i>` : '') + (xong ? TICH : dau(j)), lop: `${j === toi() ? ' minh' : ''}${song ? '' : ' chet'}${d ? ' duoc' : ''}${c ? ' dachon' : ''}${duoc && !d && !c ? ' mo' : ''}${[].concat(bi).includes(j) ? ' bi' : ''}${xong || dau(j) ? ' mxong' : ''}` });
    }));
  }
  // Dòng nhỏ ngay trên nút: máy đã nhận lựa chọn chưa, và còn đổi được không.
  const ghiNhan = (co, t) => MAU && ['mbao', `<p class="mbao${co ? ' co' : ''}">${t}</p>`];
  const theChet = ds => thesMau(ds.map(x => theMau(TRANH[x.vai || 'lung'], T(x.i), { dem: 'chết trong đêm', yeu: 'chết theo người yêu', ban: 'bị Thợ Săn bắn', treo: 'bị treo cổ' }[x.vi] + (x.vai ? ` · ${ten(x.vai)}` : ''))));
  function luoi(o = {}) {
    if (MAU) return luoiMau(o);
    const { duoc = null, lo = {}, phu = () => '', bi = [] } = o, V = xemV(), G = g(), n = V.nguoi.length, cot = n <= 6 ? 3 : n <= 8 || n === 11 || n === 12 ? 4 : 5;
    return `<div class="lng" style="--cot:${cot}" data-hang="${Math.ceil(n / cot)}">${V.nguoi.map((x, j) => {
      const v = lo[j] || (j === toi() && !chet() ? null : G.lo[j]), d = duoc?.includes(j), c = chon.includes(j), s = G.song[j];
      return `<button class="ng${j === toi() ? ' minh' : ''}${s ? '' : ' chet'}${d ? ' duoc' : ''}${c ? ' dachon' : ''}${duoc && !d && !c ? ' mo' : ''}${[].concat(bi).includes(j) ? ' bi' : ''}" ${d ? `data-l="ndchon" data-x="${j}" aria-pressed="${c}"` : 'disabled'}><img alt="" src="${TRANH[v || 'lung']}"><b>${T(j)}</b>${v ? `<small class="${mau(v)}">${ten(v)}</small>` : ''}${s && G.cam === j ? '<small class="rieng">bị câm</small>' : ''}${s ? phu(j) : v ? '' : '<small>đã chết</small>'}${x.mat ? '<small class="soi">mất mạng</small>' : ''}</button>`;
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
      case 'phuoc': return `${i} ban phước cho ${a}.`; case 'tham': return `${i} dò ${ds(x.ds.map(t2))}: ${x.ra === 'soi' ? 'có Sói' : 'không có Sói'}.`; case 'dong': return `${i} hỏi về ${a}: ${x.ra === 'co' ? 'có vai đặc biệt' : 'không có vai đặc biệt'}.`;
      case 'tim': return `${i} dò ${a}: ${x.ra === 'co' ? 'là Tiên Tri' : 'không phải Tiên Tri'}.`; case 'lamcam': return `${i} làm ${a} câm.`; case 'cam': return `${i} bị câm hôm nay.`; case 'gayroi': return `${i} gây rối.`; case 'roi': return 'Kẻ Gây Rối ra tay: hôm nay treo cổ hai lượt.';
      case 'theo': return `${T(x.a)} đã theo ${x.i === toi() ? 'bạn' : 'Giáo Chủ'}.`; case 'thu': return `${i} muốn ${a} và ${t2(x.b)} chết.`;
      case 'can': return `Sói cắn ${a}.`; case 'khongcan': return 'Bầy Sói chọn khác nhau nên không cắn được ai.'; case 'cuu': return `${i} cứu ${a}.`; case 'doc': return `${i} đầu độc ${a}.`; case 'ket': return { dan: 'Dân thắng.', soi: 'Sói thắng.', doi: 'Cặp đôi thắng.', giao: 'Giáo Chủ thắng.', khong: 'Không còn ai sống.' }[x.phe];
    }
    return '';
  }
  const dong = x => { const c = chu(x); return c ? `<p class="${x.rieng ? 'rieng' : ['chet', 'dem', 'sang', 'yen'].includes(x.t) ? 'to' : ''}">${c}</p>` : ''; };
  const kin = () => chet() || xemV().pha === 'ket' ? g().nk : g().nk.filter(x => !x.rieng); // chuyện riêng chỉ hiện khi giữ nút nhớ lại
  const so = () => !MAU && ['ndso', `<button class="soghi" data-l="ndso" aria-label="Xem nhật ký"><span class="nk">${kin().slice(-2).map(dong).join('') || '<p>Chưa có diễn biến.</p>'}</span></button>`];
  const nhac = (t, p = '', do_ = false) => MAU ? ['ndnhac', `<${['ndem', 'ket'].includes(xemV().pha) ? 'div' : 'button data-l="ndso" aria-label="Xem nhật ký"'} class="mnhac${do_ ? ' chet' : ''}"><span class="lon">${t}</span><span class="nho">${p}</span></${['ndem', 'ket'].includes(xemV().pha) ? 'div' : 'button'}>`] : ['ndnhac', `<p class="lon">${t}</p>${p ? `<p class="giua nho">${p}</p>` : ''}<div class="han"><i id="vach"></i></div>`];

  function phuLop() {
    const G = g(), V = xemV();
    if (dangGiu()) return ['ndphu', `<div class="phu tren"><p class="lon">${ten(G.vai)}${G.thanhSoi ? ', giờ là Ma Sói' : ''}</p><p>${viecCua(G)}</p>${G.dong.length ? `<p>Đồng bọn: ${ds(G.dong.map(T))}.</p>` : ''}${G.yeu !== null ? `<p class="rieng">Người yêu: ${t2(G.yeu)}${G.yeuVai ? ` (${ten(G.yeuVai)})` : ''}.</p>` : ''}${G.thuoc ? `<p class="rieng">Cứu: ${G.thuoc.cuu ? 'còn' : 'hết'} · Độc: ${G.thuoc.doc ? 'còn' : 'hết'}</p>` : ''}${G.nk.filter(x => x.rieng?.includes(toi()) && !['yeu', 'nghi'].includes(x.t)).slice(-7).map(x => `<p class="rieng">${chu(x)}</p>`).join('')}</div>`];
    if (hang.length && MAU) { const h = hang[0], c = h.chet || [], tin = h.tin.filter(t => !c.length || !h.rieng && !c.some(x => chu(x) === t)); return ['ndphu', canhMau({ kieu: c.length ? 'do' : h.rieng ? '' : 'sang', nho: h.rieng ? '' : `Ngày ${G.dem}`, the: theChet(c), lon: tin, them: h.them, nut: nut('ndtin', h.rieng ? 'Đã hiểu' : 'Tiếp', 'class="chinh"') })]; }
    if (hang.length) return ['ndphu', `<div class="phu tren tinhq">${hang[0].tin.map(x => `<p class="${hang[0].tin.length < 4 ? 'lon' : ''}">${x}</p>`).join('')}${hang[0].them ? `<p class="nho">${hang[0].them}</p>` : ''}${nut('ndtin', hang[0].rieng ? 'Đã hiểu' : 'Tiếp', 'class="chinh"')}</div>`];
    if (moSo) return ['ndphu', `<div class="phu duoi so"><h2>Nhật ký</h2><p class="nho">${boVai(G.bo)}.</p><div class="dsnk">${kin().map(dong).reverse().join('')}</div>${dongSo(nut('ndso', 'Đóng'))}</div>`];
    if (moThe()) return ['ndphu', `<div class="phu duoi"><h2>Bạn nhận là ai?</h2><div class="the">${Object.entries(G.bo).map(([v, k]) => nut('the', `<i class="${mau(v)}"></i>${ten(v)}${k > 1 ? ` ×${k}` : ''}`, `data-x="${v}" aria-pressed="${V.nguoi[toi()].the === v}"`)).join('')}</div>${nut('mothe', 'Đóng')}</div>`];
    return null;
  }
  const viecCua = G => G.thanhSoi ? VIECND.soi : G.vai === 'chandoi' && G.luat.chan === 'chet' ? 'Bạn muốn chết, chết kiểu nào cũng được: được vậy là bạn thắng, ván vẫn chơi tiếp.' : VIECND[G.vai];
  const boVai = b => ds(Object.entries(b).map(([v, k]) => `${k} ${ten(v)}`));

  // ---------- Đêm ----------
  const tinVai = t => ({ tham: () => t.ra === 'soi' ? 'Có Sói trong ba người' : 'Không ai là Sói', dong: () => t.ra === 'co' ? `${T(t.a)} có vai đặc biệt` : `${T(t.a)} không có vai đặc biệt`, tim: () => t.ra === 'co' ? `${T(t.a)} là Tiên Tri` : `${T(t.a)} không phải Tiên Tri`, phuoc: () => `Đã ban phước cho ${t2(t.a)}`, lamcam: () => `Mai ${t2(t.a)} bị câm`, theo: () => `${T(t.a)} đã theo bạn`, thu: () => `Chờ ${t2(t.a)} và ${t2(t.b)} chết`, gayroi: () => 'Mai treo cổ hai lượt' })[t.t]();
  const THUC = { cupid: 'Cupid', capdoi: 'Cặp đôi', baove: 'Bảo Vệ', soi: 'Ma Sói', tientri: 'Tiên Tri', phuthuy: 'Phù Thủy', hoikin: 'Hội Kín', theosoi: 'Kẻ Theo Sói', ...Object.fromEntries(['giangho', 'thayte', 'thamtu', 'badong', 'phapsusoi', 'phapsucam', 'giaochu', 'gayroi'].map(v => [v, ten(v)])) };
  const homNay = () => { const nk = g().nk, k = nk.findLastIndex(x => x.t === 'dem'); return nk.slice(Math.max(0, nk.slice(0, k).findLastIndex(x => x.t === 'sang') + 1), k).filter((x, j, a) => a.slice(0, j).some(y => y.t === 'phieu')).filter(x => ['chet', 'khongtreo', 'hoangtu'].includes(x.t)); }, tinNgay = () => homNay().map(chu).join(' ');
  const tinTreo = () => { const nk = g().nk, k = nk.findLastIndex(x => x.t === 'phieu'); return k > nk.findLastIndex(x => x.t === 'sang') && !g().lai ? nk.slice(k).filter(x => ['chet', 'khongtreo', 'hoangtu'].includes(x.t)).map(chu).join(' ') : ''; }; // lượt treo thứ nhất ra sao
  function vDem() {
    const G = g(), b = G.buoc, x = G.viec, mo = b.vai === 'mo';
    if (chet()) return [nhac(mo ? (MAU ? 'Cả làng nhắm mắt' : `Đêm ${G.dem}`) : b.doan === 'goi' ? `${THUC[b.vai]} thức` : `Đêm ${G.dem}`, 'Bạn đã chết · Chỉ xem, đừng nói.'), ['ndluoi', luoi()], so(), phuLop()];
    if (!x && mo && MAU) { const c = homNay().filter(y => y.t === 'chet'); return [['dem', `<div class="dem">${theChet(c)}<p class="lon">Cả làng nhắm mắt</p><p class="nho">${G.dem > 1 && !c.length ? tinNgay() + ' ' : ''}Nghe gọi vai mới mở mắt.</p></div>`], phuLop()]; }
    if (!x) return [['dem', `<div class="dem"><p class="lon">${mo ? 'Cả làng nhắm mắt' : `${THUC[b.vai]} ${b.doan === 'goi' ? 'mở mắt' : 'nhắm mắt'}`}</p><p class="nho">${mo ? `${G.dem > 1 ? tinNgay() + ' ' : ''}Nghe gọi vai mới mở mắt.` : 'Không phải bạn.'}</p></div>`], phuLop()];
    const c = x.can, lo = x.vai === 'soi' ? Object.fromEntries([[toi(), G.thanhSoi ? 'soi' : G.vai], ...Object.entries(G.dongVai)]) : {}, tin = x.tin.map(t => t.t === 'cap' ? `Người yêu: ${t2(t.a)}${t.vai ? ` (${ten(t.vai)})` : ''}. Một người chết, người kia chết theo.` : t.t === 'bay' ? `Sói: ${ds(t.ds.map(T))}` : t.t === 'hoi' ? (t.ds.length ? `Cùng Hội Kín: ${ds(t.ds.map(T))}` : 'Không ai cùng Hội Kín') : t.t === 'om' ? '' : ['tham', 'dong', 'tim', 'phuoc', 'lamcam', 'theo', 'thu', 'gayroi'].includes(t.t) ? tinVai(t) : `${T(t.a)} ${t.ra === 'soi' || t.vai ? 'là ' : ''}${raGi(t)}.`);
    if (x.vai === 'soi') {
      chon = x.chon?.[toi()] === undefined ? [] : [x.chon[toi()]]; const ai = j => Object.entries(x.chon || {}).filter(([, y]) => y === j).map(([k]) => T(+k)), song = G.dong.filter(j => G.song[j]);
      const om = x.tin.some(t => t.t === 'om'); return [nhac(c ? (x.lan ? `Cắn người thứ ${x.lan === 1 ? 'nhất' : 'hai'}` : 'Cắn ai?') : om ? 'Cả bầy ốm, đêm nay nhịn' : 'Đêm đầu không cắn', c ? (x.lan === 1 ? 'Sói Con chết, đêm nay cắn 2 người.' : song.length ? G.luat.soiNhieu === false ? 'Chọn khác nhau thì không cắn được ai.' : 'Cả bầy chọn cùng 1 người.' : 'Chạm để chọn.') : song.length ? `Đồng bọn: ${ds(song.map(T))}.` : 'Bạn là Sói duy nhất.'), ['ndluoi', luoi({ duoc: c ? x.duoc : null, lo, phu: j => { const a = ai(j); if (x.daCan?.includes(j)) return '<small class="soi">đã chọn</small>'; return a.length ? `<small class="soi">${a.length > 1 ? a.length + ' Sói' : a[0]}</small>` : ''; } })], c && ghiNhan(chon.length, chon.length ? `Đã ghi nhận ${t2(chon[0])}. Chạm người khác để đổi.` : 'Chạm một người để chọn.'), phuLop()];
    }
    if (x.vai === 'phuthuy') {
      const nan = x.nan, dau = !c ? 'Xong lượt' : nan.length ? `${ds(nan.map(T))} bị cắn` : G.thuoc.cuu ? 'Chưa ai bị cắn' : 'Làm gì đêm nay?';
      return [nhac(dau, c ? `Cứu: ${G.thuoc.cuu ? 'còn' : 'hết'} · Độc: ${G.thuoc.doc ? 'còn' : 'hết'}` : 'Nhắm mắt lại.'), ['ndluoi', luoi({ duoc: c ? x.duoc : null, bi: nan })], c && G.thuoc.doc && ghiNhan(0, chon.length ? 'Chạm lại để bỏ chọn.' : 'Muốn dùng bình độc thì chạm một người.'),
        c && ['ndnut', `<div class="hang">${nan.filter(j => j !== toi() || G.luat.tuCuu !== false).map(j => nut('ndcuu', `Cứu ${t2(j)}`, `class="cuu" data-x="${j}"`)).join('')}${chon.length ? nut('ndlam', `Độc ${t2(chon[0])}`, 'class="chinh"') : nut('ndboqua', 'Bỏ qua')}</div>`], phuLop()];
    }
    const HOI = { cupid: ['Ghép đôi 2 người', 'Chọn được cả mình.'], baove: ['Bảo vệ ai?', 'Không chọn lại đêm trước.'], tientri: ['Soi ai?', ''],
      giangho: ['Muốn hai ai chết?', 'Họ chết mà bạn sống thì bạn thắng.'], thayte: ['Ban phước cho ai?', 'Cả ván một lần.'], thamtu: ['Dò quanh ai?', 'Gồm cả hai người ngồi cạnh. Cả ván một lần.'], badong: ['Hỏi về ai?', 'Có vai đặc biệt hay không.'], phapsusoi: ['Ai là Tiên Tri?', ''], phapsucam: ['Mai ai bị câm?', 'Không làm câm một người hai lần.'], giaochu: ['Dụ ai theo?', ''], gayroi: ['Mai treo cổ hai lượt?', 'Cả ván một lần.'] }, can = ['cupid', 'giangho'].includes(c) ? 2 : 1;
    if (c === 'gayroi') return [nhac(...HOI[c]), ['ndluoi', luoi()], ['ndnut', `<div class="hang">${nut('ndboqua', 'Để dành')}${nut('ndroi', 'Gây rối', 'class="chinh"')}</div>`], phuLop()];
    return [nhac(c ? HOI[c][0] : tin[0] || (['thayte', 'thamtu', 'gayroi'].includes(x.vai) ? 'Đêm nay bạn không làm gì' : 'Xong lượt'), c ? HOI[c][1] : 'Nhắm mắt lại.'), ['ndluoi', luoi({ duoc: c ? x.duoc : null, lo: Object.fromEntries(x.tin.flatMap(t => t.vai && t.a !== undefined ? [[t.a, t.vai]] : t.ra === 'soi' ? [[t.a, 'soi']] : t.t === 'bay' ? t.ds.map(j => [j, 'soi']) : t.t === 'hoi' ? t.ds.map(j => [j, 'hoikin']) : [])) })],
      c && ['ndnut', `<div class="hang">${['baove', 'thayte', 'thamtu', 'phapsucam'].includes(c) ? nut('ndboqua', ['thayte', 'thamtu'].includes(c) ? 'Để dành' : 'Bỏ qua') : ''}${nut('ndlam', chon.length < can ? (can === 2 ? 'Chọn 2 người' : 'Chọn 1 người') : { cupid: `Ghép ${chon.map(t2).join(', ')}`, baove: `Bảo vệ ${t2(chon[0])}`, tientri: `Soi ${t2(chon[0])}`, giangho: `Chọn ${chon.map(t2).join(', ')}`, thayte: `Ban phước ${t2(chon[0])}`, thamtu: `Dò ${t2(chon[0])}`, badong: `Hỏi về ${t2(chon[0])}`, phapsusoi: `Dò ${t2(chon[0])}`, phapsucam: `Làm câm ${t2(chon[0])}`, giaochu: `Dụ ${t2(chon[0])}` }[c], `class="chinh" ${chon.length < can ? 'disabled' : ''}`)}</div>`], phuLop()];
  }

  // ---------- Ngày ----------
  function vBanMau() {
    const V = xemV(), G = g(), t = V.nguoi[toi()], ng = V.nguoi.map((x, j) => j).filter(j => !V.nguoi[j].may && G.song[j]), s = ng.filter(j => V.nguoi[j].san).length;
    const dem = G.nk.slice(G.nk.findLastIndex(x => x.t === 'sang')).filter(x => x.t === 'chet');
    return [nhac(dem.length ? `${ds(dem.map(x => T(x.i)))} chết trong đêm` : 'Đêm qua không ai chết', 'Cả làng bàn xem ai là Sói', dem.length), ['ndluoi', luoi({ ban: true })],
      !chet() && ['ndnut', `<div class="hang">${nut('mothe', t.the ? 'Đổi vai nhận' : 'Nhận vai')}${nut('san', `<span>${t.san ? 'Chờ cả bàn' : 'Sẵn sàng bỏ phiếu'}</span><em>${s}/${ng.length}</em>`, `class="chinh mdem" style="--phan:${s / Math.max(1, ng.length)}" aria-pressed="${t.san}"`)}</div>`], phuLop()];
  }
  function vBan() {
    if (MAU) return vBanMau();
    const V = xemV(), t = V.nguoi[toi()], s = V.nguoi.filter((x, j) => x.san && !x.may && g().song[j]).length, n = V.nguoi.filter((x, j) => !x.may && g().song[j]).length;
    return [['ndluoi', luoi({ phu: j => the(j) + (V.nguoi[j].san && !V.nguoi[j].may ? '<i title="Sẵn sàng"></i>' : '') })], so(), chet() ? ['ndnut', '<p class="giua nho">Bạn đã chết · Chỉ xem, đừng nói.</p>'] : ['nutban', `<div class="hang ba">${nut('mothe', t.the ? ten(t.the) : 'Nhận vai')}<button class="nho2" data-giu>Nhớ vai</button>${nut('san', `Sẵn sàng ${s}/${n}`, `aria-pressed="${t.san}"`)}</div>`], phuLop()];
  }
  const daBo = () => MAU ? { dau: j => g().daBo[j] && g().song[j] ? TICH : '' } : { phu: j => g().daBo[j] ? '<small class="dan">đã chọn</small>' : '' };
  function vPhieu() {
    const V = xemV(), G = g(); if (V.now + (Date.now() - nhanLuc) < V.tu + V.d321) return [['321', `<div class="dem321"><p class="lon">${tinTreo() ? 'Treo thêm một người' : 'Cùng chỉ tay'}</p>${tinTreo() ? `<p class="nho">${tinTreo()}</p>` : ''}<p class="so" id="so3"></p></div>`]];
    chon = G.phieuToi === null || G.phieuToi < 0 ? [] : [G.phieuToi]; const song = G.song.filter(Boolean).length, da = G.daBo.filter((x, j) => x && G.song[j]).length;
    return [nhac(chet() ? 'Đang bỏ phiếu' : G.lai ? 'Hòa phiếu, chỉ lại' : 'Bạn chỉ ai?', `${da}/${song} đã chọn`), ['ndluoi', luoi({ duoc: chet() ? null : G.duocChi, ...daBo() })], !chet() && ghiNhan(G.phieuToi !== null, G.phieuToi === null ? (G.ep && !G.luat.bienHo ? 'Vai của bạn buộc phải chỉ một người.' : 'Chạm một người để chọn.') : G.phieuToi < 0 ? 'Đã ghi nhận: không treo ai. Chạm một người để đổi.' : `Đã ghi nhận ${t2(G.phieuToi)}. Chạm người khác để đổi.`), !chet() && ['ndnut', `<div class="hang">${nut('ndkhong', 'Không treo ai', `aria-pressed="${G.phieuToi === -1}" ${G.ep && !G.luat.bienHo ? 'disabled' : ''}`)}</div>`], phuLop()];
  }
  function vBien() {
    const G = g(), la = G.bi === toi();
    return [nhac(la ? 'Bạn bị chỉ nhiều nhất' : `${T(G.bi)} biện hộ`, la ? 'Nói lời cuối.' : 'Nghe biện hộ rồi xét xử.'), ['ndluoi', luoi({ bi: G.bi, phu: demPhieu })], so(), la && ['ndnut', `<div class="hang">${nut('san', 'Nói xong', 'class="chinh"')}</div>`], phuLop()];
  }
  function vXu() {
    const G = g(), la = G.bi === toi(), song = G.song.filter(Boolean).length - 1, da = G.daBo.filter(Boolean).length;
    return [nhac(la ? 'Cả làng đang xử bạn' : `Treo cổ ${t2(G.bi)}?`, `${da}/${song} đã chọn · ${G.ep === true ? 'Bạn luôn phải đòi treo' : G.ep === false ? 'Bạn luôn phải tha' : 'Treo cần nhiều hơn tha'}`), ['ndluoi', luoi({ bi: G.bi, ...daBo() })], so(), !la && !chet() && G.xuToi !== null && ghiNhan(1, `Đã ghi nhận: ${G.xuToi ? 'treo cổ' : 'tha'}. Bấm nút kia để đổi.`), !la && !chet() && ['ndnut', `<div class="hang doi2">${nut('ndxu', 'Tha', `${G.ep === true ? 'disabled' : ''} data-x="0" aria-pressed="${G.xuToi === false}"`)}${nut('ndxu', 'Treo cổ', `${G.ep === false ? 'disabled' : ''} data-x="1" class="${MAU ? 'mtreo' : G.xuToi === true ? '' : 'chinh'}" aria-pressed="${G.xuToi === true}"`)}</div>`], phuLop()];
  }
  function vThoSan() {
    const G = g(), x = G.viec, moi = G.nk.slice(G.nk.findLastIndex(y => y.t === 'sang' || y.t === 'phieu')).filter(y => y.t === 'chet').map(chu).join(' ');
    if (!x) return [nhac(`${T(G.ban)} là Thợ Săn`, `${moi ? moi + ' ' : ''}Đang chọn bắn ai.`), ['ndluoi', luoi({ bi: G.ban })], so(), phuLop()];
    return [nhac('Bạn chết · Bắn ai?', moi), ['ndluoi', luoi({ duoc: x.duoc })], ['ndnut', `<div class="hang">${nut('ndboqua', 'Không bắn')}${nut('ndlam', chon.length ? `Bắn ${t2(chon[0])}` : 'Chọn 1 người', `class="chinh" ${chon.length ? '' : 'disabled'}`)}</div>`]];
  }
  function vKet() {
    const V = xemV(), G = g(), k = V.kq, soi = G.bay.map(t2), rieng = [G.cap ? `Cặp đôi: ${ds(G.cap.map(t2))}.` : '', k.chan !== null ? `${k.chan === toi() ? 'Bạn' : `Kẻ Chán Đời ${t2(k.chan)}`} thắng riêng.` : '', k.thu != null ? `${k.thu === toi() ? 'Bạn' : `Giang Hồ ${t2(k.thu)}`} thắng riêng.` : ''].filter(Boolean).join(' ');
    if (MAU) return [nhac(k.ketQua, `${k.thang.includes(toi()) ? 'Bạn thắng' : 'Bạn thua'}. Sói: ${ds(soi)}. ${rieng}`), ['ndluoi', luoi({ ket: true, lo: Object.fromEntries(G.lo.map((v, i) => [i, v])), dau: j => k.thang.includes(j) ? SAO : '' })], ['ndnut', `<div class="hang">${nut('ndso', 'Nhật ký')}${nut('anhket', 'Ảnh')}${laChu() ? nut('vanmoi', 'Ván mới', 'class="chinh"') : `<p class="mcho">Chờ ${esc(V.nguoi[V.chu]?.ten || 'chủ phòng')} mở ván mới</p>`}</div>`], phuLop()];
    return [['td', `<p class="lon">${k.ketQua}</p><p class="giua">${k.thang.includes(toi()) ? 'Bạn thắng.' : 'Bạn thua.'} Sói: ${ds(soi)}.${G.cap ? ` Cặp đôi: ${ds(G.cap.map(t2))}.` : ''}${k.chan !== null ? ` ${k.chan === toi() ? 'Bạn' : `Kẻ Chán Đời ${t2(k.chan)}`} thắng riêng.` : ''}${k.thu != null ? ` ${k.thu === toi() ? 'Bạn' : `Giang Hồ ${t2(k.thu)}`} thắng riêng.` : ''}</p>`],
      ['nut', `<div class="hang">${laChu() ? nut('vanmoi', 'Ván mới', 'class="chinh"') : '<p class="giua nho">Chờ chủ phòng mở ván mới</p>'}</div>`],
      ['hqvai', `<div class="vaihet">${G.lo.map((v, i) => `<div class="${G.song[i] ? '' : 'chet'}"><img alt="" src="${TRANH[v]}"><b>${T(i)}</b><small class="${mau(v)}">${ten(v)}</small></div>`).join('')}</div>`],
      ['ke', `<div class="tam"><h2>Nhật ký</h2><div class="dsnk het">${G.nk.map(dong).join('')}</div></div>`]];
  }

  // ---------- Phòng chờ ----------
  const LUAT = [['loVai', 'Lộ vai khi chết'], ['demDau', 'Đêm đầu có người chết'], ['tuBaoVe', 'Bảo Vệ tự cứu mình'], ['bienHo', 'Biện hộ trước khi treo'], ['bietVai', 'Người yêu biết vai của nhau'], ['soiVai', 'Tiên Tri thấy đúng lá vai']], CHAN = { treo: 'Bị treo cổ', chet: 'Chết kiểu nào cũng được' }, HOA = { khong: 'Không treo ai', lai: 'Bỏ phiếu lại', chet: 'Cùng chết' };
  function luat() {
    const V = xemV(), c = V.cau.nd, chu = laChu(), n = V.nguoi.length, dan = n - c.soi - c.vai.length - (c.vai.includes('hoikin') ? 1 : 0), kh = chu ? '' : 'disabled', het = chu && moBo;
    const o = v => `<button class="o ${mau(v)}" data-l="ndvai" data-x="${v}" aria-pressed="${c.vai.includes(v)}"><img alt="" src="${TRANH[v]}"><span>${v === 'hoikin' ? '2 ' : ''}${ten(v)}</span></button>`, oDan = `<button class="o dan soluong" data-l="ndvai" data-x="dan" aria-pressed="${dan > 0}"><img alt="" src="${TRANH.dan}"><span>${Math.max(0, dan)} Dân Làng</span></button>`;
    return `<div class="tam bobai"><div class="dauBo"><h2>Bộ vai</h2><b class="${V.loi ? 'soi' : 'dan'}">${dan < 0 ? `thừa ${-dan}` : `${n} người`}</b></div>
      <p class="nho">${docVai ? `<b>${ten(docVai)}</b>: ${VIECND[docVai]}` : `${het ? 'Chạm lá để bật tắt vai.' : 'Chạm lá để xem vai.'}${V.loi ? '' : ` ${Math.abs(V.can) <= 3 ? 'Bộ này cân bằng.' : V.can > 0 ? 'Bộ này lợi cho Dân.' : 'Bộ này lợi cho Sói.'}`}`}</p>
      <div class="demsoi"><img alt="" src="${TRANH.soi}"><b>Ma Sói</b>${nut('ndsoi', '−', `data-x="-1" aria-label="Bớt Sói" ${kh || (c.soi <= 1 ? 'disabled' : '')}`)}<b class="so">${c.soi}</b>${nut('ndsoi', '+', `data-x="1" aria-label="Thêm Sói" ${kh || (c.soi >= 5 ? 'disabled' : '')}`)}</div>
      ${het ? NHOM.map(([t, a], k) => `<h3 class="nhomVai">${t}</h3><div class="luoi nd">${a.map(o).join('')}${k ? '' : oDan}</div>`).join('') : `<div class="luoi nd">${DB.filter(v => c.vai.includes(v)).map(o).join('')}${oDan}</div>`}
      ${chu ? `<div class="hang">${nut('ndmobo', moBo ? 'Xong' : 'Đổi vai', `aria-expanded="${moBo}"`)}${nut('ndgoiy', 'Bộ gợi ý', `aria-pressed="${c.tuDong}"`)}</div>` : ''}</div>`;
  }
  const NHA = [['soiNhieu', 'Sói chọn khác nhau vẫn cắn', true], ['tuCuu', 'Phù Thủy tự cứu mình', true], ['maThay', 'Người chết thấy hết vai', true]];
  const nhaRieng = () => LUATNHA({ nut: 'ndnha', mo: moNha, ds: NHA, c: xemV().cau.nd, l: 'ndluat', khoa: laChu() ? '' : 'disabled' });
  const luatNha = () => { const c = xemV().cau.nd, k = laChu() ? '' : 'disabled'; return `<div class="tam"><h2>Luật bàn</h2><div class="congtac">${LUAT.map(([l, t]) => `<button role="switch" aria-checked="${c[l]}" data-l="ndluat" data-x="${l}" ${k}><span>${t}</span><i></i></button>`).join('')}</div><h2 class="mucNho">Hòa phiếu thì</h2><div class="the deu">${Object.entries(HOA).map(([l, t]) => nut('ndhoa', t, `data-x="${l}" aria-pressed="${(c.hoa || 'khong') === l}" ${k}`)).join('')}</div>${c.vai.includes('chandoi') ? `<h2 class="mucNho">Kẻ Chán Đời thắng khi</h2><div class="the deu">${Object.entries(CHAN).map(([l, t]) => nut('ndchan', t, `data-x="${l}" aria-pressed="${(c.chan || 'treo') === l}" ${k}`)).join('')}</div>` : ''}${laChu() ? `<h2 class="mucNho">Thời gian bàn</h2><div class="the">${[0, 1, 2, 3, 5, 7].map(f => nut('ndphut', f ? f + 'p' : 'Tự động', `data-x="${f}" aria-pressed="${c.phut === f}"`)).join('')}</div>` : ''}</div>`; };
  const loiVai = () => { const G = g(); return !dangGiu() ? 'Giữ tay lên lá để xem.' : (G.dong.length ? `Đồng bọn: ${ds(G.dong.map(T))}. ` : '') + viecCua(G); };

  // ---------- Tin mới tới ----------
  let nhanLuc = 0;
  function nhan(cu, m) {
    nhanLuc = Date.now(); const G = m.nd; if (!G) { chon = []; hang = []; moSo = false; return; } const c = cu?.nd;
    if (cu?.pha !== m.pha || c?.buoc?.vai !== G.buoc?.vai || c?.viec?.can !== G.viec?.can) chon = []; if (cu?.pha !== m.pha) { moSo = false; hang = []; } chon = chon.filter(j => G.song[j]);
    if (!c || m.pha === 'ket') return;
    if (c.song[m.toi] && !G.song[m.toi] && !G.viec) hang.push({ rieng: true, chet: G.nk.filter(x => x.t === 'chet' && x.i === m.toi), tin: ['Bạn đã chết'], them: G.luat.maThay === false ? 'Chỉ xem, đừng nói.' : 'Từ giờ bạn thấy hết vai · Chỉ xem, đừng nói.' });
    else if (cu.pha === 'nthosan' && c.ban === m.toi && m.pha !== 'nthosan') hang.push({ rieng: true, chet: G.nk.filter(x => x.t === 'chet' && x.i === m.toi), tin: ['Bạn đã chết'], them: G.luat.maThay === false ? 'Chỉ xem, đừng nói.' : 'Từ giờ bạn thấy hết vai · Chỉ xem, đừng nói.' });
    else if (m.pha === 'nban' && cu.pha !== 'nban') hang.push({ chet: G.nk.slice(G.nk.findLastIndex(x => x.t === 'sang')).filter(x => x.t === 'chet'), tin: G.nk.slice(G.nk.findLastIndex(x => x.t === 'sang')).filter(x => ['chet', 'yen', 'cam', 'roi'].includes(x.t)).map(chu) });
    if (G.song[m.toi] && G.nk.slice(Math.max(0, G.nk.length - (G.nkN - c.nkN))).some(x => ['lentri', 'thanhsoi'].includes(x.t) && x.rieng)) hang.push({ rieng: true, tin: ['Có tin riêng cho bạn'], them: 'Giữ nút Nhớ vai để đọc.' }); // không hiện thẳng, người ngồi cạnh liếc thấy
    clearTimeout(gioTin); if (hang[0] && !hang[0].rieng) gioTin = setTimeout(() => { if (hang[0] && !hang[0].rieng) { hang.shift(); ve(); } }, 6500);
    if (G.viec?.can && !c.viec?.can && m.nguoi[m.toi].xa) { try { navigator.vibrate?.(120); } catch {} } // ngồi cùng bàn mà rung là lộ vai
  }
  const LAM = {
    ndchon: d => { const V = xemV(), j = +d.x, c = g().viec?.can; if (V.pha === 'nphieu') return gui({ t: 'phieu', j }); if (c === 'soi') return gui({ t: 'lam', a: j }); chon = chon.includes(j) ? chon.filter(x => x !== j) : ['cupid', 'giangho'].includes(c) ? [...chon.slice(-1), j] : [j]; ve(); },
    ndlam: () => gui({ t: 'lam', a: chon[0], b: chon[1] }), ndboqua: () => gui({ t: 'lam', boQua: true }), ndcuu: d => gui({ t: 'lam', cuu: +d.x }), ndkhong: () => gui({ t: 'phieu', j: -1 }), ndxu: d => gui({ t: 'xu', treo: d.x === '1' }),
    ndso: () => { moSo = !moSo; ve(); }, ndtin: () => { hang.shift(); ve(); }, ndsoi: d => gui({ t: 'nd', soi: +d.x }), ndvai: d => { docVai = d.x; if (laChu() && moBo && d.x !== 'dan') gui({ t: 'nd', vai: d.x }); ve(); }, ndmobo: () => { moBo = !moBo; ve(); }, ndroi: () => gui({ t: 'lam', roi: true }), ndgoiy: () => gui({ t: 'nd', goiY: true }),
    ndnha: () => { moNha = !moNha; ve(); }, ndluat: d => gui({ t: 'nd', [d.x]: !(xemV().cau.nd[d.x] ?? true) }), ndhoa: d => gui({ t: 'nd', hoa: d.x }), ndchan: d => gui({ t: 'nd', chan: d.x }), ndphut: d => gui({ t: 'nd', phut: +d.x })
  };
  // Chỗ của dòng ghi nhận và hàng nút luôn được chừa, nên bàn không nhảy lên xuống khi đổi màn.
  const khung = f => () => {
    const r = f().filter(Boolean); if (!MAU || r.some(([k]) => k === '321' || k === 'dem')) return r;
    const o = Object.fromEntries(r), cuoi = o.ndnut || o.nutban || (chet() && xemV().pha !== 'ket' ? '<p class="mcho">Bạn đã chết. Chỉ xem, đừng nói.</p>' : '<div class="mtrong"></div>');
    return [['ndnhac', o.ndnhac], ['ndluoi', o.ndluoi], ['mbao', o.mbao || '<p class="mbao"></p>'], ['ndnut', cuoi], o.ndphu && ['ndphu', o.ndphu]];
  };
  // Phòng chờ kiểu mới, bước chót: cả bộ bài thu thành một hàng lá nhỏ để nhìn lại trước khi chia.
  const tomBo = () => { const c = xemV().cau.nd, d = xemV().nguoi.length - c.soi - c.vai.length - (c.vai.includes('hoikin') ? 1 : 0); return [['soi', c.soi], ...DB.filter(v => c.vai.includes(v)).map(v => [v, v === 'hoikin' ? 2 : 1]), ['dan', d]].filter(x => x[1] > 0); };
  return { tomBo, ...Object.fromEntries(Object.entries({ ndem: vDem, nban: vBan, nphieu: vPhieu, nbien: vBien, nxu: vXu, nthosan: vThoSan, vKet }).map(([k, f]) => [k, khung(f)])), luat, luatNha, nhaRieng, loiVai, nhan, LAM };
};
