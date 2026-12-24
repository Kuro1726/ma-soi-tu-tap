// Màn hình của mode Nhiều Đêm. Cả ván dùng chung một lưới người chơi trên mặt bàn, gói trong một màn hình.
const taoND = ({ esc, nut, gui, ve, xemV, dangGiu, laChu, ten, mau, moThe }) => {
  const DB = ['tientri', 'baove', 'phuthuy', 'thosan', 'cupid'];
  const VIEC = {
    soi: 'Mỗi đêm cả bầy chọn cắn một người. Số Sói bằng số người còn lại là thắng.', dan: 'Ban đêm bạn ngủ. Ban ngày tìm và treo cổ hết Sói.', tientri: 'Mỗi đêm soi một người, biết họ có phải Sói không.', baove: 'Mỗi đêm che chở một người khỏi Sói. Không giữ một người hai đêm liền.',
    phuthuy: 'Có một bình cứu người bị cắn và một bình độc. Mỗi bình dùng một lần trong cả ván.', thosan: 'Khi chết, bạn bắn chết thêm một người.', cupid: 'Đêm đầu ghép hai người thành cặp đôi. Một người chết thì người kia chết theo. Khác phe thì họ chỉ thắng khi còn đúng hai người.'
  };
  let chon = [], moSo = false, hang = [], gioTin, docVai = null;
  const g = () => xemV().nd, toi = () => xemV().toi, T = j => j === toi() ? 'Bạn' : esc(xemV().nguoi[j].ten), t2 = j => j === toi() ? 'bạn' : esc(xemV().nguoi[j].ten), chet = () => !g().song[toi()], ds = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' và ' + a.at(-1);

  // ---------- Lưới người ----------
  function luoi({ duoc = null, lo = {}, phu = () => '', bi = -1 } = {}) {
    const V = xemV(), G = g(), n = V.nguoi.length, cot = n <= 6 ? 3 : n <= 8 || n === 11 || n === 12 ? 4 : 5;
    return `<div class="lng" style="--cot:${cot}" data-hang="${Math.ceil(n / cot)}">${V.nguoi.map((x, j) => {
      const v = lo[j] || (j === toi() && !chet() ? null : G.lo[j]), d = duoc?.includes(j), c = chon.includes(j), s = G.song[j];
      return `<button class="ng${j === toi() ? ' minh' : ''}${s ? '' : ' chet'}${d ? ' duoc' : ''}${c ? ' dachon' : ''}${duoc && !d && !c ? ' mo' : ''}${bi === j ? ' bi' : ''}" ${d ? `data-l="ndchon" data-x="${j}" aria-pressed="${c}"` : 'disabled'}><img alt="" src="${TRANH[v || 'lung']}"><b>${T(j)}</b>${v ? `<small class="${mau(v)}">${ten(v)}</small>` : ''}${s ? phu(j) : v ? '' : '<small>đã chết</small>'}${x.mat ? '<small class="soi">mất mạng</small>' : ''}</button>`;
    }).join('')}</div>`;
  }
  const the = j => { const v = xemV().nguoi[j].the; return v ? `<small class="nhanla ${mau(v)}">${ten(v)}</small>` : ''; };
  const demPhieu = j => { const s = g().phieu?.filter(x => x === j).length; return s ? `<small class="phieu">${s} phiếu</small>` : ''; };

  // ---------- Lời kể ----------
  function chu(x) {
    const G = g(), i = x.i === undefined ? '' : T(x.i), a = x.a === undefined || x.a === null ? '' : t2(x.a), vai = x.vai ? ` Vai: ${ten(x.vai)}.` : '';
    switch (x.t) {
      case 'dem': return `Đêm ${x.dem}.`; case 'sang': return `Sáng ngày ${x.dem}.`; case 'yen': return 'Đêm qua không ai chết.';
      case 'chet': return `${i} ${{ dem: 'chết trong đêm', yeu: 'chết theo người yêu', ban: 'bị Thợ Săn bắn chết', treo: 'bị treo cổ' }[x.vi]}.${vai}`;
      case 'ban': return a ? `${i} là Thợ Săn, ngắm vào ${a}.` : `${i} là Thợ Săn, không bắn ai.`;
      case 'phieu': { const m = {}; x.phieu.forEach((j, k) => { if (j !== null) (m[j] ||= []).push(k === toi() ? 'Bạn' : esc(xemV().nguoi[k].ten)); }); return Object.entries(m).sort((p, q) => q[1].length - p[1].length).map(([j, k]) => +j < 0 ? `${ds(k)} không chỉ ai.` : `${ds(k)} chỉ ${t2(+j)}.`).join(' '); }
      case 'khongtreo': return { hoa: 'Hòa phiếu, không ai bị treo cổ.', khong: 'Không ai bị chỉ, không ai bị treo cổ.', tha: 'Cả làng tha.' }[x.vi];
      case 'xu': return `Xử ${a}: ${x.treo} treo, ${x.tha} tha.`; case 'noi': return `${i} nói: “Tôi soi ${a}, ra ${x.ra === 'soi' ? 'Ma Sói' : 'người tốt'}.”`;
      case 'cap': return `${x.i === toi() ? 'Bạn' : 'Cupid'} ghép ${a} với ${t2(x.b)}.`; case 'yeu': return x.i === toi() ? `Người yêu của bạn là ${a}.` : '';
      case 'bao': return `${i} bảo vệ ${x.a === x.i ? 'chính mình' : a}.`; case 'nghi': return `${i} không bảo vệ ai.`; case 'soi': return `${i} soi ${a}: ${x.ra === 'soi' ? 'là Ma Sói' : 'không phải Sói'}.`;
      case 'can': return `Bầy Sói cắn ${a}.`; case 'cuu': return `${i} dùng bình cứu cho ${a}.`; case 'doc': return `${i} đầu độc ${a}.`; case 'ket': return { dan: 'Dân thắng.', soi: 'Sói thắng.', doi: 'Cặp đôi thắng.', khong: 'Không còn ai sống.' }[x.phe];
    }
    return '';
  }
  const dong = x => { const c = chu(x); return c ? `<p class="${x.rieng ? 'rieng' : ['chet', 'dem', 'sang', 'yen'].includes(x.t) ? 'to' : ''}">${c}</p>` : ''; };
  const kin = () => chet() ? g().nk : g().nk.filter(x => !x.rieng); // chuyện riêng chỉ hiện khi giữ nút nhớ lại
  const so = () => ['ndso', `<button class="soghi" data-l="ndso" aria-label="Xem lại những gì đã xảy ra"><span class="nk">${kin().slice(-14).map(dong).join('') || '<p>Chưa có gì xảy ra.</p>'}</span></button>`];
  const nhac = (t, p = '') => ['ndnhac', `<p class="lon">${t}</p>${p ? `<p class="giua">${p}</p>` : ''}<div class="han"><i id="vach"></i></div>`];

  function phuLop() {
    const G = g(), V = xemV();
    if (dangGiu()) return ['ndphu', `<div class="phu tren"><p class="lon">${ten(G.vai)}</p><p>${VIEC[G.vai]}</p>${G.dong.length ? `<p>Đồng bọn: ${ds(G.dong.map(T))}.</p>` : ''}${G.yeu !== null ? `<p class="rieng">Người yêu của bạn là ${t2(G.yeu)}.</p>` : ''}${G.thuoc ? `<p class="rieng">Bình cứu: ${G.thuoc.cuu ? 'còn' : 'đã dùng'}. Bình độc: ${G.thuoc.doc ? 'còn' : 'đã dùng'}.</p>` : ''}${G.nk.filter(x => x.rieng?.includes(toi()) && !['yeu', 'nghi'].includes(x.t)).slice(-7).map(x => `<p class="rieng">${chu(x)}</p>`).join('')}</div>`];
    if (hang.length) return ['ndphu', `<div class="phu tren tinhq">${hang[0].tin.map(x => `<p class="${hang[0].tin.length < 4 ? 'lon' : ''}">${x}</p>`).join('')}${hang[0].them ? `<p>${hang[0].them}</p>` : ''}${nut('ndtin', hang[0].rieng ? 'Đã hiểu' : 'Tiếp', 'class="chinh"')}</div>`];
    if (moSo) return ['ndphu', `<div class="phu duoi so"><h2>Đã xảy ra</h2><p class="nho">Trong ván có ${boVai(G.bo)}.</p><div class="dsnk">${kin().map(dong).reverse().join('')}</div>${nut('ndso', 'Đóng')}</div>`];
    if (moThe()) return ['ndphu', `<div class="phu duoi"><h2>Tôi nhận là</h2><p class="nho">Các vai có trong ván. Nói dối cũng được.</p><div class="the">${Object.entries(G.bo).map(([v, k]) => nut('the', `<i class="${mau(v)}"></i>${ten(v)}${k > 1 ? ` ×${k}` : ''}`, `data-x="${v}" aria-pressed="${V.nguoi[toi()].the === v}"`)).join('')}</div>${nut('mothe', 'Đóng')}</div>`];
    return null;
  }
  const boVai = b => ds(Object.entries(b).map(([v, k]) => `${k} ${ten(v)}`));

  // ---------- Đêm ----------
  const THUC = { cupid: 'Cupid', capdoi: 'Cặp đôi', baove: 'Bảo Vệ', soi: 'Ma Sói', tientri: 'Tiên Tri', phuthuy: 'Phù Thủy' };
  const tinNgay = () => { const nk = g().nk, k = nk.findLastIndex(x => x.t === 'dem'); return nk.slice(Math.max(0, nk.slice(0, k).findLastIndex(x => x.t === 'phieu')), k).filter(x => ['chet', 'khongtreo'].includes(x.t)).map(chu).join(' '); };
  function vDem() {
    const G = g(), b = G.buoc, x = G.viec, mo = b.vai === 'mo';
    if (chet()) return [nhac(mo ? `Đêm ${G.dem}` : b.doan === 'goi' ? `${THUC[b.vai]} đang thức` : `Đêm ${G.dem}`, 'Bạn đã chết, xem được hết. Đừng nói gì nhé.'), ['ndluoi', luoi()], so(), phuLop()];
    if (!x) return [['dem', `<div class="dem"><p class="lon">${mo ? 'Cả làng, nhắm mắt lại' : `${THUC[b.vai]}, ${b.doan === 'goi' ? 'mở mắt ra' : 'nhắm mắt lại'}`}</p><p>${mo ? `${G.dem > 1 ? tinNgay() : ''} Nghe gọi vai mình mới mở mắt.` : 'Không phải bạn. Nhắm mắt nhé.'}</p></div>`], phuLop()];
    const c = x.can, lo = x.vai === 'soi' ? Object.fromEntries([toi(), ...G.dong].map(j => [j, 'soi'])) : {}, tin = x.tin.map(t => t.t === 'cap' ? `Người yêu của bạn là ${t2(t.a)}. Một người chết thì người kia chết theo.` : `${T(t.a)} ${t.ra === 'soi' ? 'là Ma Sói' : 'không phải Sói'}.`);
    if (x.vai === 'soi') {
      chon = x.chon?.[toi()] === undefined ? [] : [x.chon[toi()]]; const ai = j => Object.entries(x.chon || {}).filter(([, y]) => y === j).map(([k]) => T(+k)), song = G.dong.filter(j => G.song[j]);
      return [nhac(c ? 'Cắn ai đêm nay?' : 'Đêm đầu không cắn ai', c ? (song.length ? 'Cả bầy chọn cùng một người. Chạm để chọn, đổi được.' : 'Chạm để chọn, đổi được.') : song.length ? `Đồng bọn của bạn: ${ds(song.map(T))}.` : 'Bạn là con Sói duy nhất.'), ['ndluoi', luoi({ duoc: c ? x.duoc : null, lo, phu: j => { const a = ai(j); return a.length ? `<small class="soi">${a.length > 1 ? a.length + ' Sói' : a[0]} chọn</small>` : ''; } })], phuLop()];
    }
    if (x.vai === 'phuthuy') {
      const nan = x.nan, dau = !c ? 'Xong việc của bạn' : nan !== null ? `${T(nan)} bị cắn` : G.thuoc.cuu ? 'Đêm nay chưa ai bị cắn' : 'Bạn muốn làm gì?';
      return [nhac(dau, c ? [G.thuoc.cuu ? '' : 'Bình cứu đã dùng.', G.thuoc.doc ? 'Chạm vào một người nếu muốn đầu độc.' : 'Bình độc đã dùng.'].join(' ') : G.thuoc.cuu || G.thuoc.doc ? 'Nhắm mắt lại nhé.' : 'Hai bình đều đã dùng. Nhắm mắt lại nhé.'), ['ndluoi', luoi({ duoc: c ? x.duoc : null, bi: nan ?? -1 })],
        c && ['ndnut', `<div class="hang">${nan !== null ? nut('ndcuu', `Cứu ${t2(nan)}`, 'class="cuu"') : ''}${chon.length ? nut('ndlam', `Đầu độc ${t2(chon[0])}`, 'class="chinh"') : nut('ndboqua', 'Không làm gì')}</div>`], phuLop()];
    }
    const HOI = { cupid: ['Ghép đôi hai người', 'Có thể chọn cả chính bạn.'], baove: ['Đêm nay bảo vệ ai?', 'Người bảo vệ đêm trước không chọn lại được.'], tientri: ['Soi ai đêm nay?', ''] }, can = c === 'cupid' ? 2 : 1;
    return [nhac(c ? HOI[c][0] : tin[0] || 'Xong việc của bạn', c ? HOI[c][1] : tin.length ? 'Nhớ kỹ rồi nhắm mắt lại.' : 'Nhắm mắt lại nhé.'), ['ndluoi', luoi({ duoc: c ? x.duoc : null, lo: Object.fromEntries(x.tin.filter(t => t.ra === 'soi').map(t => [t.a, 'soi'])) })],
      c && ['ndnut', `<div class="hang">${c === 'baove' ? nut('ndboqua', 'Không ai') : ''}${nut('ndlam', chon.length < can ? (can === 2 ? 'Chọn hai người' : 'Chọn một người') : { cupid: `Ghép ${chon.map(t2).join(' và ')}`, baove: `Bảo vệ ${t2(chon[0])}`, tientri: `Soi ${t2(chon[0])}` }[c], `class="chinh" ${chon.length < can ? 'disabled' : ''}`)}</div>`], phuLop()];
  }

  // ---------- Ngày ----------
  function vBan() {
    const V = xemV(), t = V.nguoi[toi()], s = V.nguoi.filter((x, j) => x.san && !x.may && g().song[j]).length, n = V.nguoi.filter((x, j) => !x.may && g().song[j]).length;
    return [['ndluoi', luoi({ phu: j => the(j) + (V.nguoi[j].san && !V.nguoi[j].may ? '<i title="Sẵn sàng bỏ phiếu"></i>' : '') })], so(), chet() ? ['ndnut', '<p class="giua nho">Bạn đã chết. Xem thôi, đừng nói gì nhé.</p>'] : ['nutban', `<div class="hang ba">${nut('mothe', t.the ? 'Nhận: ' + ten(t.the) : 'Tôi nhận là')}<button class="nho2" data-giu>Giữ để nhớ lại</button>${nut('san', `Sẵn sàng ${s}/${n}`, `aria-pressed="${t.san}"`)}</div>`], phuLop()];
  }
  function vPhieu() {
    const V = xemV(), G = g(); if (V.now + (Date.now() - nhanLuc) < V.tu + V.d321) return [['321', '<div class="dem321"><p class="lon">Cả bàn cùng chỉ tay</p><p class="so" id="so3"></p></div>']];
    chon = G.phieuToi === null || G.phieuToi < 0 ? [] : [G.phieuToi]; const song = G.song.filter(Boolean).length, da = G.daBo.filter((x, j) => x && G.song[j]).length;
    return [nhac(chet() ? 'Cả làng đang chọn' : 'Bạn chỉ ai?', `${da}/${song} người đã chọn.`), ['ndluoi', luoi({ duoc: chet() ? null : G.song.map((s, j) => s && j !== toi() ? j : -1).filter(j => j >= 0), phu: j => G.daBo[j] ? '<small class="dan">đã chọn</small>' : '' })], !chet() && ['ndnut', `<div class="hang">${nut('ndkhong', 'Không treo ai', `aria-pressed="${G.phieuToi === -1}"`)}</div>`], phuLop()];
  }
  function vBien() {
    const G = g(), la = G.bi === toi();
    return [nhac(la ? 'Bạn bị nhiều người chỉ nhất' : `${T(G.bi)} bị nhiều người chỉ nhất`, la ? 'Nói lời cuối để cứu mình.' : 'Nghe họ nói lời cuối, rồi cả làng quyết định.'), ['ndluoi', luoi({ bi: G.bi, phu: demPhieu })], so(), la && ['ndnut', `<div class="hang">${nut('san', 'Tôi nói xong rồi', 'class="chinh"')}</div>`], phuLop()];
  }
  function vXu() {
    const G = g(), la = G.bi === toi(), song = G.song.filter(Boolean).length - 1, da = G.daBo.filter(Boolean).length;
    return [nhac(la ? 'Cả làng đang xử bạn' : `Treo cổ ${t2(G.bi)}?`, `${da}/${song} người đã chọn. Treo phải nhiều hơn tha.`), ['ndluoi', luoi({ bi: G.bi, phu: j => G.daBo[j] ? '<small class="dan">đã chọn</small>' : '' })], so(), !la && !chet() && ['ndnut', `<div class="hang doi2">${nut('ndxu', 'Tha', `data-x="0" aria-pressed="${G.xuToi === false}"`)}${nut('ndxu', 'Treo cổ', `data-x="1" class="${G.xuToi === true ? '' : 'chinh'}" aria-pressed="${G.xuToi === true}"`)}</div>`], phuLop()];
  }
  function vThoSan() {
    const G = g(), x = G.viec, moi = G.nk.slice(G.nk.findLastIndex(y => y.t === 'sang' || y.t === 'phieu')).filter(y => y.t === 'chet').map(chu).join(' ');
    if (!x) return [nhac(`${T(G.ban)} là Thợ Săn`, `${moi} Thợ Săn đang chọn bắn ai.`), ['ndluoi', luoi({ bi: G.ban })], so(), phuLop()];
    return [nhac('Bạn chết. Bắn ai?', moi), ['ndluoi', luoi({ duoc: x.duoc })], ['ndnut', `<div class="hang">${nut('ndboqua', 'Không bắn')}${nut('ndlam', chon.length ? `Bắn ${t2(chon[0])}` : 'Chọn một người', `class="chinh" ${chon.length ? '' : 'disabled'}`)}</div>`]];
  }
  function vKet() {
    const V = xemV(), G = g(), k = V.kq, soi = G.lo.map((v, i) => v === 'soi' ? t2(i) : '').filter(Boolean);
    return [['td', `<p class="lon">${k.ketQua}</p><p class="giua">${k.thang.includes(toi()) ? 'Bạn thắng.' : 'Bạn thua.'} Sói là ${ds(soi)}.${G.cap ? ` Cặp đôi là ${ds(G.cap.map(t2))}.` : ''}</p>`],
      ['nut', `<div class="hang">${laChu() ? nut('vanmoi', 'Ván mới', 'class="chinh"') : '<p class="giua">Chờ chủ phòng mở ván mới</p>'}</div>`],
      ['hqvai', `<div class="vaihet">${G.lo.map((v, i) => `<div class="${G.song[i] ? '' : 'chet'}"><img alt="" src="${TRANH[v]}"><b>${T(i)}</b><small class="${mau(v)}">${ten(v)}</small></div>`).join('')}</div>`],
      ['ke', `<div class="tam"><h2>Chuyện đã xảy ra</h2><div class="dsnk het">${G.nk.map(dong).join('')}</div></div>`]];
  }

  // ---------- Phòng chờ ----------
  const LUAT = [['loVai', 'Lộ vai khi chết'], ['demDau', 'Đêm đầu có thể có người chết'], ['tuBaoVe', 'Bảo Vệ được tự bảo vệ mình'], ['bienHo', 'Được biện hộ trước khi treo cổ']];
  function luat() {
    const V = xemV(), c = V.cau.nd, chu = laChu(), n = V.nguoi.length, dan = n - c.soi - c.vai.length, kh = chu ? '' : 'disabled';
    return `<div class="tam bobai"><div class="dauBo"><h2>Bộ vai</h2><b class="${V.loi ? 'soi' : 'dan'}">${dan < 0 ? `thừa ${-dan} vai` : `${n} người`}</b></div>
      <p class="nho">${docVai ? `<b>${ten(docVai)}</b>: ${VIEC[docVai]}` : chu ? 'Chạm vào lá để thêm hoặc bỏ vai. Chỗ còn lại là Dân Làng.' : 'Chủ phòng chọn vai. Chạm vào lá để đọc vai đó làm gì.'}</p>
      <div class="demsoi"><img alt="" src="${TRANH.soi}"><b>Ma Sói</b>${nut('ndsoi', '−', `data-x="-1" aria-label="Bớt Sói" ${kh || (c.soi <= 1 ? 'disabled' : '')}`)}<b class="so">${c.soi}</b>${nut('ndsoi', '+', `data-x="1" aria-label="Thêm Sói" ${kh || (c.soi >= 5 ? 'disabled' : '')}`)}</div>
      <div class="luoi nd">${DB.map(v => `<button class="o ${mau(v)}" data-l="ndvai" data-x="${v}" aria-pressed="${c.vai.includes(v)}"><img alt="" src="${TRANH[v]}"><span>${ten(v)}</span></button>`).join('')}<button class="o dan soluong" data-l="ndvai" data-x="dan" aria-pressed="${dan > 0}"><img alt="" src="${TRANH.dan}"><span>${Math.max(0, dan)} Dân Làng</span></button></div>
      ${chu ? `<div class="hang">${nut('ndgoiy', 'Dùng bộ gợi ý', `aria-pressed="${c.tuDong}"`)}</div>` : ''}</div>`;
  }
  const luatNha = () => { const c = xemV().cau.nd, k = laChu() ? '' : 'disabled'; return `<div class="tam"><h2>Luật của bàn</h2><div class="congtac">${LUAT.map(([l, t]) => `<button role="switch" aria-checked="${c[l]}" data-l="ndluat" data-x="${l}" ${k}><span>${t}</span><i></i></button>`).join('')}</div>${laChu() ? `<h2 style="margin-top:16px">Thời gian cãi nhau</h2><div class="the">${[0, 1, 2, 3, 5, 7].map(f => nut('ndphut', f ? f + ' phút' : 'Tự động', `data-x="${f}" aria-pressed="${c.phut === f}"`)).join('')}</div>` : ''}</div>`; };
  const loiVai = () => { const G = g(); return !dangGiu() ? 'Giữ ngón tay trên lá bài để xem. Đừng cho ai thấy.' : (G.dong.length ? `Đồng bọn: ${ds(G.dong.map(T))}. ` : '') + VIEC[G.vai]; };

  // ---------- Tin mới tới ----------
  let nhanLuc = 0;
  function nhan(cu, m) {
    nhanLuc = Date.now(); const G = m.nd; if (!G) { chon = []; hang = []; moSo = false; return; } const c = cu?.nd;
    if (cu?.pha !== m.pha || c?.buoc?.vai !== G.buoc?.vai || c?.viec?.can !== G.viec?.can) chon = []; if (cu?.pha !== m.pha) { moSo = false; hang = []; } chon = chon.filter(j => G.song[j]);
    if (!c || m.pha === 'ket') return;
    if (c.song[m.toi] && !G.song[m.toi] && !G.viec) hang.push({ rieng: true, tin: ['Bạn đã chết'], them: 'Từ giờ bạn thấy hết vai của mọi người. Xem thôi, đừng nói gì nhé.' });
    else if (cu.pha === 'nthosan' && c.ban === m.toi && m.pha !== 'nthosan') hang.push({ rieng: true, tin: ['Bạn đã chết'], them: 'Từ giờ bạn thấy hết vai của mọi người. Xem thôi, đừng nói gì nhé.' });
    else if (m.pha === 'nban' && cu.pha !== 'nban') hang.push({ tin: G.nk.slice(G.nk.findLastIndex(x => x.t === 'sang')).filter(x => ['chet', 'yen'].includes(x.t)).map(chu) });
    clearTimeout(gioTin); if (hang[0] && !hang[0].rieng) gioTin = setTimeout(() => { if (hang[0] && !hang[0].rieng) { hang.shift(); ve(); } }, 6500);
    if (G.viec?.can && !c.viec?.can && m.nguoi[m.toi].xa) { try { navigator.vibrate?.(120); } catch {} } // ngồi cùng bàn mà rung là lộ vai
  }
  const LAM = {
    ndchon: d => { const V = xemV(), j = +d.x, c = g().viec?.can; if (V.pha === 'nphieu') return gui({ t: 'phieu', j }); if (c === 'soi') return gui({ t: 'lam', a: j }); chon = chon.includes(j) ? chon.filter(x => x !== j) : c === 'cupid' ? [...chon.slice(-1), j] : [j]; ve(); },
    ndlam: () => gui({ t: 'lam', a: chon[0], b: chon[1] }), ndboqua: () => gui({ t: 'lam', boQua: true }), ndcuu: () => gui({ t: 'lam', cuu: true }), ndkhong: () => gui({ t: 'phieu', j: -1 }), ndxu: d => gui({ t: 'xu', treo: d.x === '1' }),
    ndso: () => { moSo = !moSo; ve(); }, ndtin: () => { hang.shift(); ve(); }, ndsoi: d => gui({ t: 'nd', soi: +d.x }), ndvai: d => { docVai = d.x; if (laChu() && d.x !== 'dan') gui({ t: 'nd', vai: d.x }); ve(); }, ndgoiy: () => gui({ t: 'nd', goiY: true }),
    ndluat: d => gui({ t: 'nd', [d.x]: !xemV().cau.nd[d.x] }), ndphut: d => gui({ t: 'nd', phut: +d.x })
  };
  return { ndem: vDem, nban: vBan, nphieu: vPhieu, nbien: vBien, nxu: vXu, nthosan: vThoSan, vKet, luat, luatNha, loiVai, nhan, LAM };
};
