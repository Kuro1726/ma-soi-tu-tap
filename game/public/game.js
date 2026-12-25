{
const CACHCHOI = {
  on: ['One Night', ['Giữ tay lên lá để xem vai. Ba lá thừa úp giữa bàn.', 'Đêm xuống, cả làng nhắm mắt. Nghe gọi vai nào thì vai đó mở mắt làm việc trên máy.', 'Có vai đổi lá người khác, nên sáng ra vai của bạn có thể đã khác.', 'Cả bàn tranh luận tìm Sói, được nói dối.', 'Hết giờ, mọi người cùng chỉ 1 người. Ai nhiều phiếu nhất thì chết, bằng phiếu thì cùng chết.'], '<b>Dân thắng</b> khi ít nhất 1 Sói chết. <b>Sói thắng</b> khi không Sói nào chết. Phe tính theo lá cuối cùng.'],
  nd: ['Nhiều Đêm', ['Giữ tay lên lá để xem vai. Sói biết mặt nhau.', 'Đêm xuống, Sói chọn cắn 1 người, các vai khác dùng năng lực.', 'Sáng ra app báo ai chết. Người chết không nói nữa.', 'Cả làng tranh luận rồi chỉ 1 người. Người bị chỉ nhiều nhất biện hộ, sau đó cả làng chọn treo hay tha.', 'Hết ngày lại sang đêm tới khi một phe thắng.'], '<b>Dân thắng</b> khi hết Sói. <b>Sói thắng</b> khi số Sói bằng số người còn lại.'],
  hq: ['Hành Quyết', ['Mỗi người giữ 1 vai kín và 2 lá trên tay.', 'Tới lượt thì đánh 1 lá rồi rút 1 lá. Phần lớn lá đánh lên người chơi, nhiều nhất là Vote.', 'Đủ 7 vote là chết ngay.', 'Rút trúng Sói Hú thì hết ngày: người nhiều vote nhất chết.', 'Ban đêm mỗi người nhận 1 lá kín, trong đó có 1 lá Vuốt Sói. Dân nhận thì chết, Sói không sao.', 'Sáng ra chia bài mới chơi tiếp.'], '<b>Dân thắng</b> khi hết Sói. <b>Sói thắng</b> khi số Sói bằng số Dân.'],
};
const IC = (() => {
  const s = (d, v = 24) => `<svg class="ic" viewBox="0 0 ${v} ${v}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  return {
    loa: b => s(b ? '<path d="M11 5L6 9H3v6h3l5 4V5Z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a9 9 0 0 1 0 12"/>' : '<path d="M11 5L6 9H3v6h3l5 4V5Z" fill="currentColor" stroke="none"/><path d="M16 9l5 6M21 9l-5 6"/>'),
    vai: s('<path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/>'),
    moi: s('<path d="M12 15V4M8 8l4-4 4 4"/><path d="M4 14v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5"/>'),
    qr: s('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 14h2v2M14 19h2v2M19 19h2v2"/>'),
    hoi: s('<circle cx="12" cy="12" r="9.5"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .8c0 1.7-2.5 2.2-2.5 3.8"/><circle cx="12" cy="17.2" r="1" fill="currentColor" stroke="none"/>'),
    chu: s('<path d="M3 18h18l-1.5-10-4.5 4L12 6l-3 6-4.5-4L3 18Z" fill="currentColor" stroke="none"/>'),
    may: s('<rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9.5 15.5h5"/>'),
    mat: s('<path d="M2 2l20 20M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5.2-2.6M16.4 10.6A10 10 0 0 1 19 13"/><circle cx="12" cy="19.5" r="1" fill="currentColor" stroke="none"/>'),
    thang: s('<path d="M12 3l2.6 5.4 6 .9-4.3 4.2 1 6L12 16.7 6.7 19.5l1-6-4.3-4.2 6-.9L12 3Z" fill="currentColor" stroke="none"/>'),
    x: s('<path d="M6 6l12 12M18 6L6 18"/>'),
    cong: s('<path d="M12 5v14M5 12h14"/>'),
    ban: s('<circle cx="12" cy="12" r="5"/><circle cx="12" cy="3" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="21" r="1.5" fill="currentColor" stroke="none"/><circle cx="3" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="21" cy="12" r="1.5" fill="currentColor" stroke="none"/>'),
    xa: s('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
    khien: s('<path d="M12 2.5l8 3v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6l8-3Z" fill="currentColor"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke="#10302b"/>'),
    bua: s('<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8L12 2Z" fill="currentColor"/>'),
    trai: s('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
    phai: s('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    nhac: s('<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>'),
    am: s('<path d="M6 9a6 6 0 1 1 12 0c0 5 2 7 2 7H4s2-2 2-7Z"/><path d="M10 19a2 2 0 0 0 4 0"/>'),
    gio: s('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'),
    goi: s('<path d="M6.5 3.5h3l1.5 4.5-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2 4.5 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z"/>'),
    mic: b => s('<rect x="9" y="3" width="6" height="11" rx="3"' + (b ? ' fill="currentColor"' : '') + '/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>' + (b ? '' : '<path d="M3 3l18 18"/>')),
    roi: s('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>')
  };
})();
const linkPhong = () => location.origin + location.pathname + (MAU ? '?mau=1' : '') + '#' + V.ma;
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const kho = { lay(k) { try { return localStorage.getItem(k); } catch { return null; } }, ghi(k, v) { try { localStorage.setItem(k, v); } catch {} } };
// ?may=2 mở thêm một người chơi trên cùng trình duyệt, để thử một mình.
const HO = 'wolfhour' + (new URLSearchParams(location.search).get('may') || '');
const tk = (() => { let t = kho.lay(HO + '-tk'); if (!/^[a-f0-9]{32}$/.test(t || '')) { t = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''); kho.ghi(HO + '-tk', t); } return t; })();
let V = null, lech = 0, chonTam = [], he = false, daHe = false, xa = kho.lay(HO + '-xa') === '1', loaTay = null, matMang = false;
const nay = () => Date.now() + lech, maLink = () => (location.hash.match(/^#([A-Za-z]{4})$/)?.[1] || '').toUpperCase();
const ten = v => VAI[v].ten, mau = v => VAI[v].phe;
let gioBao; const bao = (t, gan) => { const r = gan?.getBoundingClientRect(); $('bao').style.cssText = r ? `top:${r.top + r.height / 2}px;bottom:auto;translate:-50% -50%` : ''; $('bao').textContent = t; $('bao').classList.add('hien'); clearTimeout(gioBao); gioBao = setTimeout(() => $('bao').classList.remove('hien'), t ? 3200 + Math.max(0, t.length - 45) * 40 : 0); }; // câu dài thì để lâu hơn; gan: hiện ngay trên khối đó

// ---------- Cảnh nền ----------
{
  const C = Ve.canh, lop = [['chieu', C.chieu()], ['dem', C.dem()], ['sang', C.sang()], ['trang', C.trang()], ['nui', C.nui()], ['s1', C.suong()], ['soi', C.soi()], ['mat', C.mat()], ['rung', C.rung()], ['s2', C.suong()], ['lang', C.lang()], ...[3, 1, 4, 0, 2].map((n, i) => ['d', C.den(n), i]), ['am'], ['che cheOn', C.cheOn()], ['che cheNd', C.cheNd()], ['che cheHq', C.cheHq()], 'nv', 'nv', ['trai', C.trai()], ['phai', C.phai()]];
  $('san').innerHTML = lop.map(x => x === 'nv' ? '<img class="nv" alt="" draggable="false">' : x).map(x => typeof x === 'string' ? x : (([c, s, i]) => s ? `<img class="${c}" alt="" draggable="false" ${i === undefined ? '' : `style="--i:${i}"`} src="${anhSvg(s)}">` : `<div class="${c}"></div>`)(x)).join('');
}
// Vai được gọi thì nhân vật của vai đó hiện lên sau rừng (public/nv, vẽ bằng tools/xuat-nhanvat.mjs). Hai lớp ảnh thay nhau, để người cũ lặn xuống trong lúc người mới lên.
const SOIDEM = ['soi', 'soidau', 'soitri'], NVDEM = { capdoi: 'cupid', trituc: 'tapsu', dieutra: 'thamtu', phepdoi: 'phuthuy', khokhao: 'gakho' }; const NVCO = new Set('tientri trom gayroi say matngu hoikin theosoi nhanban linhgac tapsu thamtu phuthuy gakho vachmat gackho cupid baove giangho thayte badong phapsusoi phapsucam giaochu thiensu phanboi'.split(' ')); let nvDang = '', nvLop = 0;
const nhanVat = v => { v = v ? NVDEM[v] || v : ''; if (v === nvDang) return; nvDang = v; const h = document.querySelectorAll('#san .nv'); h[nvLop].classList.remove('len'); if (!v) return; nvLop = 1 - nvLop; h[nvLop].src = `nv/${v}.webp`; h[nvLop].classList.add('len'); };
// Vai đang được gọi trong đêm: [vai, đang mở mắt hay đã nhắm lại].
const vaiGoi = () => V?.pha === 'dem' ? [tenBuoc(V.buoc.vai), V.buoc.doan === 'goi'] : V?.pha === 'ndem' ? [V.nd.buoc.vai, V.nd.buoc.doan === 'goi'] : V?.pha === 'hnhan' ? [V.hq.buoc, true] : ['', false];
function datCanh() {
  let c = 'chieu', toi = .3; const [vai, goi] = vaiGoi(), soi = SOIDEM.includes(vai);
  // Chính mình được gọi thì trên màn là bàn lá để chọn, nhân vật ló ra giữa các lá chỉ làm rối.
  const minhLam = V && (V.pha === 'dem' ? V.viec : V.nd ? V.nd.viec : V.hq?.thuc); nhanVat(goi && !soi && vai !== 'mo' && !V.dung && !(MAU && minhLam) ? vai : '');
  if (vai) { c = soi ? goi ? 'soi' : 'soi2' : 'dem'; toi = (V.pha === 'dem' ? V.viec : V.nd ? V.nd.viec || !V.nd.song[V.toi] : V.hq.thuc) ? .72 : .12; }
  else if (V?.pha === 'ban') { c = 'sang'; toi = .5; }
  else if (V?.pha === 'phieu') toi = .55;
  else if (V?.nd && V.pha !== 'ket' && V.pha !== 'xem') { c = ['nban', 'nthosan'].includes(V.pha) ? 'sang' : 'chieu'; toi = .5; }
  else if (V?.pha === 'ngay') { c = 'sang'; toi = .5; } else if (V?.pha === 'toi') { c = 'dem'; toi = .5; }
  else if (V?.pha === 'ket') { c = /Sói thắng/.test(V.kq.ketQua) ? 'soi' : 'sang'; toi = .55; }
  if (MAU) { // kiểu mới chỉ có hai trời: ngày và đêm, màu nằm hết trong mau.css
    if (!V || V.pha === 'cho' || V.pha === 'xem') { c = 'dem'; toi = V ? .62 : .3; } else if (c === 'chieu') c = 'sang';
    document.body.dataset.troi = c === 'sang' ? 'ngay' : 'dem'; document.body.dataset.gio = document.body.dataset.mode = '';
  } else { document.body.dataset.gio = c === 'sang' ? 'ngay' : c === 'chieu' ? 'chieu' : 'dem'; document.body.dataset.mode = V?.mode || ''; } // che.css đổi màu theo chế độ và ngày đêm
  $('canh').dataset.canh = c; $('canh').style.setProperty('--toi', toi);
}

// ---------- Tiếng ----------
// Chỉ dùng hai thẻ tiếng, mở khóa ở cú chạm đầu tiên, vì iPhone chặn thẻ tạo giữa chừng.
const loi = new Audio(), nen = new Audio('tieng/nen-cho.mp3');
let coNhac = kho.lay(HO + '-nhac') !== '0', nenDang = '';
let moTieng = false, khoaTieng = '', nhac1 = '';
const laLoa = () => loaTay ?? (V ? V.loa === V.toi || V.nguoi[V.toi].xa : true);
addEventListener('click', () => {
  if (moTieng) return; moTieng = true;
  for (const a of [loi, nen]) { if (a === loi) a.src = 'tieng/mo.mp3'; a.muted = true; a.play().then(() => { if (a.muted) a.pause(); }).catch(() => {}).finally(() => { a.muted = false; if (a === nen) chinhNen(); }); }
}, true);
// Máy làm loa tải sẵn câu dẫn của bộ đang chơi, để wifi chập chờn giữa đêm loa không bị im.
const CAU = {
  on: 'dung gayroi-dong gayroi hoikin-dong hoikin ket-chandoi ket-dan-chandoi ket-dan ket-khong ket-soi ket-theosoi-chandoi ket-theosoi matngu-dong matngu mo nbmn nhanban-dong nhanban phieu sang say-dong say soi-dong soi theosoi-dong theosoi tientri-dong tientri trom-dong trom',
  db: ['linhgac', 'soidau', 'soitri', 'trituc', 'dieutra', 'phepdoi', 'khokhao', 'vachmat', 'gackho'].flatMap(v => [v, v + '-dong']).join(' ') + ' nbvm nbgk',
  nd: 'nd-baove-dong nd-baove nd-bienho nd-capdoi-dong nd-capdoi nd-cupid-dong nd-cupid nd-dem-khong nd-dem-treo nd-phuthuy-dong nd-phuthuy nd-sang-chet nd-sang-yen nd-soi nd-thosan nd-tientri nd-xu nd-soi-dau nd-dem-hoangtu nd-phieu2 ket-giaochu ' + ['giangho', 'thayte', 'thamtu', 'badong', 'phapsusoi', 'phapsucam', 'giaochu', 'gayroi'].flatMap(v => [`nd-${v}`, `nd-${v}-dong`]).join(' ') + ' hoikin hoikin-dong theosoi theosoi-dong ket-chandoi mo soi-dong tientri-dong phieu ket-dan ket-soi ket-doi ket-khong',
  hq: 'hq-cuoptrang hq-nhan hq-nhan2 hq-phanboi hq-thiensu hq-bd2 hq-bd hq-cobe hq-hu-chet hq-hu-khong hq-quantoa hq-sang-chet hq-sang-yen hq-toi-chet hq-toi-khong ket-dan ket-soi',
}, daNap = {}; let dangNap = false;
async function napTieng() {
  if (dangNap || !moTieng || !V || !laLoa()) return; dangNap = true;
  for (const f of (CAU[V.mode] + (V.mode === 'on' && V.cau.db ? ' ' + CAU.db : '')).split(' ')) if (!daNap[f]) try { const r = await fetch(`tieng/${f}.mp3`); if (r.ok) daNap[f] = URL.createObjectURL(await r.blob()); } catch { break; }
  dangNap = false;
}
function noi(f, lai) {
  if (!moTieng || !laLoa()) return; loi.muted = false; loi.dataset.f = f; loi.src = daNap[f] || `tieng/${f}.mp3`;
  loi.play().catch(e => { if (e.name === 'NotSupportedError' && !lai) setTimeout(() => { if (loi.dataset.f === f) noi(f, true); }, 400); }); // tải hụt thì thử lại một lần
}
// Tiếng ngắn và chuông tới lượt (am.js). Ban đêm im hẳn, kể cả người ở xa: tiếng bấm lọt qua mic cuộc gọi là lộ vai.
const PHADEM = ['dem', 'ndem', 'hnhan'];
let coAm = kho.lay(HO + '-am') !== '0';
const Am = taoAm({ bat: () => coAm, duoc: () => !PHADEM.includes(V?.pha) }), keu = Am.keu; window.AM = Am;
addEventListener('click', e => {
  Am.mo(); const b = e.target.closest?.('button'); if (!b || b.disabled) return;
  keu(b.matches('.gh,.q,.ghe,.ng,.mng,.o,[aria-pressed]') ? 'chon' : b.matches('.chinh') && b.dataset.l !== 'hqdanh' ? 'chinh' : 'bam');
}, true);
// Tới lượt mình ở Hành Quyết: chuông và rung. Quá nửa giờ chưa đánh thì chuông lại kèm lời nhắc, năm giây cuối kêu tích tắc.
let luotToi = null;
const dangLuot = m => !!(m?.hq && (m.hq.nuoc || m.hq.hoi) && ['ngay', 'toi'].includes(m.pha));
const rung = x => { try { navigator.vibrate?.(x); } catch {} };
function tiengMoi(cu, m) {
  if (cu && cu.ma === m.ma) {
    if (cu.pha === 'cho' && m.pha === 'xem') keu('chia');
    if (m.pha === 'cho' && cu.pha === 'cho' && m.nguoi.length > cu.nguoi.length) keu('chon');
    if (m.chat.length > cu.chat.length && m.chat.at(-1).i !== m.toi) keu('tin');
  }
  if (!dangLuot(m)) { luotToi = null; return; }
  if (!luotToi || luotToi.tu !== m.tu) { luotToi = { tu: m.tu, nhac: false, tic: 6 }; keu('toiluot', { luon: true, tre: 250 }); rung([180, 90, 180]); }
}
function nhacLuot(con) {
  if (!luotToi || !dangLuot(V)) return; const s = Math.ceil(con / 1000);
  if (!luotToi.nhac && con < (V.han - V.tu) / 2 && con > 3000) { luotToi.nhac = true; keu('toiluot', { luon: true }); keu('luotban', { luon: true, tre: 1300 }); rung([250, 100, 250, 100, 400]); }
  if (s <= 5 && s > 0 && s < luotToi.tic) { luotToi.tic = s; keu('tic', { luon: true, to: .7 + (5 - s) * .1 }); }
}
// Nhạc nền theo cảnh, chỉ phát ở máy đang làm loa. Âm lượng đã chỉnh sẵn trong file vì iPhone không cho chỉnh.
function chinhNen() {
  let f = '';
  if (moTieng && coNhac && V && !V.dung && laLoa() && !(document.hidden && !PHADEM.includes(V.pha))) f = { cho: 'nen-cho', xem: 'nen-cho', dem: 'nen-dem', ban: 'nen-ngay', phieu: 'nen-phieu', ngay: 'nen-ngay', toi: 'nen-dem', ndem: 'nen-dem', hnhan: 'nen-dem', nban: 'nen-ngay', nbien: 'nen-ngay', nthosan: 'nen-ngay', nphieu: 'nen-phieu', nxu: 'nen-phieu', ket: /Sói thắng/.test(V.kq?.ketQua) ? 'nen-thua' : 'nen-thang' }[V.pha];
  if (V?.pha === 'ket' && nenDang !== f && nay() - V.tu > 2500) f = ''; // vào lại sau khi đã có kết quả
  if (!f) { nenDang = ''; nen.pause(); return; }
  if (nenDang !== f) { nenDang = f; nen.muted = false; nen.loop = !/thua|thang|phieu/.test(f); nen.src = `tieng/${f}.mp3`; nen.play().catch(() => {}); }
  else if (nen.paused && !nen.ended) nen.play().catch(() => {});
}
const tenBuoc = v => ['nbmn', 'nbvm', 'nbgk'].includes(v) ? 'nhanban' : v; // ba lần Kẻ Nhân Bản thức lại
const TIENG_KET = { 'Dân thắng': 'dan', 'Sói thắng': 'soi', 'Không ai thắng': 'khong', 'Cặp đôi thắng': 'doi', 'Kẻ Chán Đời thắng': 'chandoi', 'Giáo Chủ thắng': 'giaochu', 'Kẻ Theo Sói thắng': 'theosoi', 'Dân và Kẻ Chán Đời cùng thắng': 'dan-chandoi', 'Kẻ Theo Sói và Kẻ Chán Đời cùng thắng': 'theosoi-chandoi' };
function tieng() {
  const b = V.buoc, dem = V.pha === 'dem';
  chinhNen(); napTieng();
  if (V.pha !== 'xem' && V.pha !== 'ket' && (V.hq || V.nd)) { // Hành Quyết và Nhiều Đêm: máy chủ báo câu cần đọc
    const t = V.tieng, k = V.mode + t?.k; if (k === khoaTieng) return; khoaTieng = k; if (t && nay() - t.luc < 2500) noi(t.f); return;
  }
  const k = [V.pha, V.tu, b?.k, b?.doan, V.dung].join(); if (k === khoaTieng) return; khoaTieng = k;
  if (V.dung) return noi('dung');
  if (nay() - V.tu > 2500) return; // vào lại giữa chừng thì không đọc lại
  if (dem) noi(b.doan === 'dong' ? tenBuoc(b.vai) + '-dong' : b.vai);
  else if (V.pha === 'ban') noi('sang'); else if (V.pha === 'phieu') noi('phieu'); else if (V.pha === 'ket') noi('ket-' + TIENG_KET[V.kq.ketQua]);
}
// Giữ màn hình sáng suốt ván, không thì máy tự khóa lúc nhắm mắt.
let khoaMan = null;
async function giuSang() { if (!navigator.wakeLock || document.hidden || khoaMan || !V || V.pha === 'cho') return; try { khoaMan = await navigator.wakeLock.request('screen'); khoaMan.addEventListener('release', () => { khoaMan = null; }); } catch { khoaMan = null; } }

// ---------- Mạng ----------
const M = { tap: false, ws: null, ma: null, thu: 0, cuoi: 0, tao: false, hb: 0, re: 0 };
const guiIm = m => { if (M.ws?.readyState === 1) M.ws.send(JSON.stringify(m)); };
const Voi = taoVoi({ gui: guiIm, bao: t => bao(t), khiDoi: () => veGoi() }); window.VOI = Voi;
function vaoPhong(ma, tao) { roiMang(); Object.assign(M, { ma, tao, thu: 0 }); noiMang(); }
function roiMang() { Voi.dong(); clearTimeout(M.re); clearInterval(M.hb); const w = M.ws; M.ws = null; M.ma = null; w?.close(); }
function noiMang() {
  clearTimeout(M.re); clearInterval(M.hb); if (!M.ma) return;
  const w = M.ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws?p=${M.ma}`); M.cuoi = Date.now();
  const chao = () => w.send(JSON.stringify({ t: 'vao', tk, ten: kho.lay(HO + '-ten') || '', xa, tao: M.tao, goi: Voi.s }));
  M.hb = setInterval(() => { if (Date.now() - M.cuoi > 11000) return rot(w); if (w.readyState === 1) w.send('ping'); }, 3500);
  w.onopen = chao; w.onclose = e => { if (w !== M.ws) return; if (e.code === 4002) { roiMang(); V = null; bao('Bạn đã mở game ở một cửa sổ khác.'); ve(); } else if (e.code === 4003) { roiMang(); V = null; bao('Phòng đã đóng vì lâu không ai chơi.'); ve(); } else rot(w); };
  w.onmessage = e => {
    if (w !== M.ws) return; M.cuoi = Date.now(); if (e.data === 'pong') return;
    let m; try { m = JSON.parse(e.data); } catch { return; }
    if (m.t === 'xem') return nhan(m);
    if (m.t === 'moivao') return chao();
    if (m.t === 'ice') return Voi.nhanIce(m.ds);
    if (m.t === 'tin') return Voi.tin(m);
    if (m.t === 'daroi') { roiMang(); V = null; history.replaceState(null, '', location.pathname + location.search); bao('Bạn đã rời phòng.'); return ve(); }
    if (m.t === 'loi') {
      if (m.ma === 'trung' && M.tao) return taoPhong();
      if (m.ma === 'dangchoi') { V = null; matMang = false; return dat([['cho', '<div class="dem"><p class="lon">Bàn đang chơi dở</p><p>Bạn sẽ tự vào khi ván này xong.</p></div>']]); }
      roiMang(); V = null; bao({ khongco: 'Không thấy phòng này. Kiểm tra lại mã nhé.', day: 'Phòng đã đủ người.' }[m.ma] || 'Không vào được phòng.'); ve();
    }
  };
}
function rot(w) { if (w !== M.ws) return; M.ws = null; w.onclose = null; try { w.close(); } catch {} clearInterval(M.hb); matMang = true; ghiSu('mất mạng'); dauTrang(); M.re = setTimeout(noiMang, Math.min(4000, 400 * 2 ** M.thu++)); }
const gui = m => { if (M.ws?.readyState === 1) M.ws.send(JSON.stringify(m)); else bao('Đang nối lại mạng, chờ một chút.'); };
addEventListener('visibilitychange', () => { chinhNen(); if (document.hidden) return; giuSang(); if (M.ma && M.ws?.readyState !== 1) { M.thu = 0; clearTimeout(M.re); if (M.ws) { M.ws.onclose = null; M.ws.close(); } noiMang(); } });
// Trang mở từ trước lần cập nhật thì tự tải lại một lần, chỉ ở phòng chờ. Đổi giao diện hay luật thì tăng số này cùng lúc với BAN trong phong.mjs.
const BAN = '15';
function canTaiLai(m) {
  if (!m.soBan || m.soBan === BAN || m.pha !== 'cho') return false;
  try { if (sessionStorage.getItem('ban') === m.soBan) return false; sessionStorage.setItem('ban', m.soBan); } catch { return false; }
  kho.ghi(HO + '-phong', m.ma); history.replaceState(null, '', '#' + m.ma); location.reload(); return true;
}
function nhan(m) {
  if (canTaiLai(m)) return; if (M.tap && m.pha === 'cho') { M.tap = false; return gui({ t: 'tap' }); }
  const cu = V; V = m; Voi.capNhat(m); lech = m.now - Date.now(); matMang = false; M.thu = 0; M.tao = false;
  if (maLink() !== m.ma) history.replaceState(null, '', '#' + m.ma);
  kho.ghi(HO + '-phong', m.ma);
  if (cu?.pha !== m.pha || cu?.buoc?.k !== m.buoc?.k || cu?.viec?.can !== m.viec?.can) chonTam = []; else if (m.viec) chonTam = chonTam.filter(k => m.viec.duoc.includes(k));
  if (cu?.pha !== m.pha && m.pha === 'cho') buocCho = cu?.pha === 'ket' && m.chu === m.toi ? 3 : 1; // ván sau thì chủ phòng chia lại ngay được
  if (cu?.pha !== m.pha) { ghiSu(`${m.mode} ${m.pha}`); he = daHe = moThe = moKe = false; hoiPhieu = 0; scrollTo(0, 0); if ($('xemla').open) $('xemla').close(); }
  if (cu?.pha !== m.pha && m.pha === 'xem') for (const v of new Set(m.nd ? Object.keys(m.nd.bo) : m.hq ? m.hq.co : m.cau.bo)) if (!SOIDEM.includes(v) && NVCO.has(NVDEM[v] || v)) new Image().src = `nv/${NVDEM[v] || v}.webp`; // tải trước nhân vật đêm của bộ vai này
  hq.nhan(cu, m); nd.nhan(cu, m); tiengMoi(cu, m); tieng(); giuSang(); ve();
}
const taoPhong = () => { const C = 'ABCDEFGHKLMNPQRSTUVXY'; vaoPhong(Array.from(crypto.getRandomValues(new Uint8Array(4)), b => C[b % C.length]).join(''), true); };

// ---------- Vẽ ----------
// Mỗi khối chỉ vẽ lại khi nội dung đổi, nên người khác bấm không làm lá bài đang giữ bị úp.
function dat(ds) {
  const m = $('man'), cu = new Map([...m.children].map(e => [e.dataset.k, e])); let tr = null;
  for (const [k, h] of ds.filter(Boolean)) {
    let e = cu.get(k); if (!e) { e = document.createElement('div'); e.dataset.k = k; } cu.delete(k);
    if (e._h !== h) { e.innerHTML = h; e._h = h; }
    const cho = tr ? tr.nextSibling : m.firstChild; if (cho !== e) m.insertBefore(e, cho); tr = e;
  }
  cu.forEach(e => e.remove());
}
const nut = (l, t, them = '') => `<button data-l="${l}" ${them}>${t}</button>`;
const laLon = (v, tenLa = ten(v), mauLa = mau(v), phe = PHE[mauLa][0]) => `<button class="la" data-giu aria-label="Giữ để xem bài"><span class="trong"><span class="mat1"><img alt="" src="${TRANH[v]}"><span class="ten${tenLa.length > 9 ? ' dai' : ''}">${tenLa}<span class="phe ${mauLa}">${phe}</span></span></span><span class="mat2"><img alt="" src="${TRANH.lung}"></span></span></button>`;
// Bàn tròn: mình luôn ngồi phía dưới, mọi người theo cùng một thứ tự.
const cho = j => { const n = V.nguoi.length, a = Math.PI / 2 + (j - V.toi + n) % n * 2 * Math.PI / n; return [50 + 40 * Math.cos(a), 50 + 38.5 * Math.sin(a)]; };
function ban({ mat = {}, duoc = () => false, phu = () => '', chet = [], mui = '', giua = true } = {}) {
  const bon = V.soGiua > 3, o = (k, x, y, t, p) => { const d = duoc(k), j = +k.slice(1), v = mat[k] || (k[0] === 'n' ? V.lat?.[j] : null); return `<button class="ghe${k[0] === 'g' ? ' g' : ''}${k[0] === 'g' && bon ? ' bon' : ''}${k === 'g3' ? ' laSoi' : ''}${d ? ' duoc' : ''}${chonTam.includes(k) ? ' dachon' : ''}${chet.includes(k) ? ' chet' : ''}" style="left:${x}%;top:${y}%" ${d ? `data-l="chon" data-x="${k}" aria-pressed="${chonTam.includes(k)}"` : 'disabled'}><img alt="${v ? ten(v) : 'Lá úp'}" src="${TRANH[v || 'lung']}">${k[0] === 'n' ? dauLa(j) : ''}${t ? `<b>${t}</b>` : ''}${v ? `<small class="vai ${mau(v)}">${ten(v)}</small>` : ''}${p}</button>`; };
  return `<div class="ban${V.nguoi.length > 7 ? ' dong' : ''}">${mui}${giua ? Array.from({ length: V.soGiua || 3 }, (_, k) => k === 3 ? o('g3', 50, 63, '', '') : o('g' + k, 34 + 16 * k, bon ? 40 : 50, '', '')).join('') : ''}${V.nguoi.map((x, j) => o('n' + j, ...cho(j), j === V.toi ? 'Bạn' : esc(x.ten), phu(j))).join('')}</div>`;
}
// Khiên và bùa úp nằm ngay trên lá, ai mở mắt cũng thấy.
const dauLa = j => `${V.khien?.includes(j) ? `<i class="dauLa" title="Có khiên">${IC.khien}</i>` : ''}${V.coBua?.includes(j) ? `<i class="dauLa bua" title="Có bùa">${IC.bua}</i>` : ''}`;
const boVan = () => Object.keys(VAI).map(v => [v, V.cau.bo.filter(x => x === v).length]).filter(x => x[1]);
const dongHo = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

let moGio = false; // màn mẫu: chủ phòng chạm đồng hồ mới hiện hai nút của chủ phòng
// Đầu trang kiểu mới: ba chỗ cố định. Trái là con mắt xem vai (phòng chờ là nút rời), giữa là đêm hay ngày kèm đồng hồ, phải là loa.
function dauMau(vai, loa, hoi) {
  const p = V.pha, H = V.hq, vaoPhong = ['cho', 'xem', 'ket'].includes(p), chu = laChu() && ['nban', 'ban'].includes(p);
  const gio = { dem: () => !!V.viec && !V.dung, ndem: () => !!V.nd.viec, hnhan: () => H.thuc, phieu: () => nay() >= V.tu + V.d321, nphieu: () => nay() >= V.tu + V.d321 }[p]?.() ?? !!V.han;
  const ten1 = vaoPhong ? 'Phòng' : p === 'dem' ? V.viec ? `Đêm · ${ten(V.viec.vai)}` : 'Đêm' : p === 'hnhan' ? 'Đêm' : p === 'ban' || p === 'phieu' ? 'Ban ngày' : p === 'ngay' ? `Ngày ${H.ngay} · ${H.soSoi} Sói${H.co.includes('phanboi') ? ' + Phản Bội' : ''}${H.co.includes('thiensu') ? ' + Thiên Sứ' : ''}` : p === 'toi' ? `Đêm ${H.ngay}` : `${p === 'ndem' ? 'Đêm' : 'Ngày'} ${V.nd.dem}`;
  const giua = `${matMang || vaoPhong || gio ? `<small>${matMang ? 'Đang nối lại' : ten1}</small>` : ''}${vaoPhong ? `<b class="maLon">${V.ma}</b>` : gio ? '<b class="giodau" id="gio"></b>' : `<b class="giodau">${ten1}</b>`}`;
  return `${p === 'cho' ? `<button class="nutIcon" data-l="roi2" aria-label="Rời phòng">${IC.roi}</button>` : p[0] === 'n' || p === 'ban' ? vai() : '<i></i>'}${chu ? `<button data-l="mgio" aria-label="Đồng hồ. Chạm để thêm giờ hoặc bỏ phiếu ngay" class="mgio">${giua}</button>` : `<div class="mgio">${giua}</div>`}${loa()}${chu && moGio ? `<div class="mchu">${nut('them', 'Thêm 1 phút')}${nut('bophieu', hoi ? 'Chắc chưa?' : 'Bỏ phiếu ngay')}</div>` : ''}`;
}
function dauTrang() {
  const loa = () => `<button class="nutIcon" data-l="loa" aria-pressed="${laLoa()}" aria-label="Loa ${laLoa() ? 'đang bật' : 'đang tắt'}">${IC.loa(laLoa())}</button>`;
  const vai = () => `<button class="nutIcon" data-giu aria-label="Vai của tôi">${IC.vai}</button>`;
  const hoi = Date.now() < hoiPhieu;
  const h = MAU ? V ? dauMau(vai, loa, hoi) : ''
    : V?.pha === 'ban' || V?.pha === 'nban'
    ? `<b class="giodau" id="gio"></b>${laChu() ? nut('them', '+1p', 'aria-label="Thêm 1 phút"') + nut('bophieu', hoi ? 'Chắc chưa?' : 'Bỏ phiếu', 'class="chinh"') : ''}${V.pha === 'nban' ? vai() : ''}${loa()}`
    : V?.pha === 'ngay' ? `<b class="giodau" id="gio"></b><span class="soSoi">${V.hq.co.length ? `${V.hq.soSoi} Sói${V.hq.co.includes('phanboi') ? ' + Phản Bội' : ''}${V.hq.co.includes('thiensu') ? ' + Thiên Sứ' : ''}` : `Ván có ${V.hq.soSoi} Sói`}</span>${vai()}${loa()}`
    : V?.nd && V.pha[0] === 'n' ? `<b class="giodau dem2">${V.pha === 'ndem' ? 'Đêm' : 'Ngày'} ${V.nd.dem}</b>${vai()}${loa()}`
    : V?.pha === 'cho' ? `<b class="thuongHieu">Wolf Hour</b><span class="nho">${matMang ? 'Đang nối lại' : ''}</span>${loa()}`
    : V ? `<b class="maDau">${V.ma}</b><span class="nho">${matMang ? 'Đang nối lại' : ''}</span>${loa()}` : '';
  if ($('dau')._h !== h) { $('dau').innerHTML = h; $('dau')._h = h; nhip(); }
}
function ve() {
  if (!V) chinhNen();
  document.body.dataset.pha = V?.pha || ''; document.body.classList.toggle('m', MAU); document.body.dataset.man = V && (MAU || V.nd && V.pha[0] === 'n') ? 'nd' : ''; datCanh(); dauTrang(); veChat();
  if (!V) return dat([['nha', nhaVao()]]);
  dat({ cho: MAU ? vChoMau : vCho, xem: MAU ? vXemMau : vXem, dem: MAU ? vDemMau : vDem, ban: MAU ? vBanNgay : vBan, phieu: MAU ? vPhieuMau : vPhieu, ngay: hq.vNgay, toi: hq.vToi, hnhan: hq.vNhan, ndem: nd.ndem, nban: nd.nban, nphieu: nd.nphieu, nbien: nd.nbien, nxu: nd.nxu, nthosan: nd.nthosan, ket: MAU ? laHQ() ? hq.vKet : laND() ? nd.vKet : vKetMau : () => themKet((laHQ() ? hq.vKet : laND() ? nd.vKet : vKet)()) }[V.pha]()); if (V.pha === 'cho' && V.mode === 'on' && $('boDem')) toLuoi(); nhip();
}
function nhaVao() {
  const m = maLink();
  return `<div class="nha"><div class="biaNha"><h1>Wolf Hour</h1><p class="nho">Ma Sói cho cả hội. Mỗi người một máy, app làm quản trò.</p></div><div class="tam">
    <div><label for="tenToi">Tên của bạn</label><input id="tenToi" maxlength="14" autocomplete="nickname" placeholder="Nhập tên" value="${esc(kho.lay(HO + '-ten') || '')}"></div>
    ${m ? nut('vao', `Vào phòng ${m}`, 'class="chinh"') : nut('tao', 'Tạo phòng', 'class="chinh"')}
    <div class="ma"><input id="maPhong" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="MÃ PHÒNG" aria-label="Mã phòng">${nut('vaoma', 'Vào')}</div>
    ${m ? nut('tao', 'Tạo phòng mới') : nut('tap', 'Tập một mình với máy', 'class="nutPhu"')}</div>
    <nav class="duoiNha">${nut('cachchoi', 'Cách chơi')}${nut('baoloi', 'Góp ý, báo lỗi')}<a href="/rieng-tu">Quyền riêng tư</a></nav></div>`;
}
// Lưới chọn vai: mỗi ô là một lá thật trong bộ gốc, chạm để bật tắt. Lưới chỉ vẽ một lần, toLuoi() đổi sáng tối.
const LUOI = ['nhanban', 'soi', 'soi', 'theosoi', 'hoikin', 'hoikin', 'tientri', 'trom', 'gayroi', 'say', 'matngu', 'dan', 'dan', 'dan', 'thosan', 'chandoi'];
const LUOIDB = ['linhgac', 'soidau', 'soitri', 'soingu', 'trituc', 'dieutra', 'phepdoi', 'khokhao', 'vachmat', 'gackho', 'vesi'];
const KICHBAN = [['', 'Gợi ý', 3], ['rande', 'Răn đời', 4], ['thongtin', 'Thông tin', 5], ['dailoan', 'Đại loạn', 5], ['bienhinh', 'Biến hình', 3], ['khongtin', 'Không tin ai', 3]];
let vaiXem = null;
const luoiBai = c => `<div class="tam bobai"><div class="dauBo"><h2>Bộ bài</h2><b id="boDem"></b></div><p class="nho" id="boNoi"></p>
  <div class="luoi">${[...LUOI, ...V.cau.db ? LUOIDB : []].map((v, i, ds) => `<button class="o ${mau(v)}" data-l="vai" data-x="${v}" data-thu="${ds.slice(0, i).filter(x => x === v).length}"><img alt="" src="${TRANH[v]}"><span>${ten(v)}<small>(${VAI[v].anh})</small></span></button>`).join('')}</div>
  ${c && !V.cau.db ? `<div class="hang">${nut('goiy', 'Bộ gợi ý', 'id="boGoiY"')}</div>` : ''}</div>`;
// Bản mở rộng nằm ngay trên bộ bài: một công tắc, bật lên mới hiện các bộ dựng sẵn trong sách luật.
const khungMoRong = c => { const d = V.cau.db, n = V.nguoi.length; return c || d ? `<div class="tam morong"><div class="congtac"><button role="switch" aria-checked="${d}" data-l="db" ${c ? '' : 'disabled'}><span><b>Daybreak</b><small>Thêm 11 vai mới</small></span><i></i></button></div>${d ? `<div class="the deu3">${KICHBAN.map(([k, t, it]) => nut('kb', n < it ? `${t} <small>${it}+</small>` : t, `data-x="${k}" aria-pressed="${V.cau.tuDong && (V.cau.kb || '') === k}" ${c && n >= it ? '' : 'disabled'}`)).join('')}</div>` : ''}</div>` : ''; };
function toLuoi() {
  const dem = {}, can = V.nguoi.length + 3, co = V.cau.bo.length; V.cau.bo.forEach(v => { dem[v] = (dem[v] || 0) + 1; });
  for (const o of document.querySelectorAll('.luoi .o')) o.setAttribute('aria-pressed', +o.dataset.thu < (dem[o.dataset.x] || 0));
  $('boDem').textContent = `${co}/${can} lá`; $('boDem').className = co === can ? 'dan' : 'soi';
  $('boNoi').textContent = vaiXem ? `${ten(vaiXem)} (${VAI[vaiXem].anh}): ${VAI[vaiXem].viec}` : laChu() ? 'Chạm lá để bật tắt (số người + 3).' : 'Chạm lá để xem vai.';
  $('boGoiY')?.setAttribute('aria-pressed', V.cau.tuDong);
}
const laChu = () => V.chu === V.toi, laHQ = () => V?.mode === 'hq', laND = () => V?.mode === 'nd';
const hq = taoHQ({ $, esc, nut, gui, ve, bao, laLon, laChu, keu, xemV: () => V, dangGiu: () => he, daGiu: () => daHe });
const nd = taoND({ esc, nut, gui, ve, xemV: () => V, dangGiu: () => he, laChu, ten, mau, moThe: () => moThe });
const MODES = [
  ['on', 'One Night', '3-10 người\n10 phút', 'la/tientri.webp'],
  ['nd', 'Nhiều Đêm', '6-15 người\n25 phút', 'la/soi.webp'],
  ['hq', 'Hành Quyết', '5-9 người\n25 phút', 'la/hq-vote.webp']
];
function vCho() {
  const c = laChu(), toi = V.nguoi[V.toi], n = V.nguoi.length;
  const gheCho = (x, j) => {
    const dau = [
      j === V.chu ? `<span class="bd chu" title="Chủ phòng">${IC.chu}</span>` : '',
      x.mat ? `<span class="bd mat" title="Mất mạng">${IC.mat}</span>` : x.may ? '<span class="bd may">Máy</span>' : x.xa ? `<span class="bd xa" title="Ở xa">${IC.xa}</span>` : '',
      x.diem ? `<span class="bd thang" title="Thắng ${x.diem}">${IC.thang}${x.diem}</span>` : ''
    ].join('');
    const chuDau = esc((x.ten || '?').trim().slice(0, 1).toUpperCase());
    return `<div class="gheCho${j === V.toi ? ' toi' : ''}${x.mat ? ' mat' : ''}${x.may ? ' may' : ''}"><span class="av">${x.may ? IC.may : chuDau}</span><b>${esc(x.ten)}</b>${dau ? `<span class="dauGhe">${dau}</span>` : ''}${c && j !== V.toi ? `<button class="duoiX" data-l="duoi" data-x="${x.id}" aria-label="Mời ${esc(x.ten)} ra">${IC.x}</button>` : ''}</div>`;
  };
  return [
    ['ma', `<div class="khungMa"><div class="maNhom"><span class="nhanNho">Mã phòng</span><p class="maLon">${V.ma}</p></div><div class="maNut">${nut('moi', `${IC.moi}<span>Mời</span>`, 'class="nutNho"')}<button class="nutIcon" data-l="qr" aria-label="Hiện mã QR">${IC.qr}</button></div></div>`],
    ['mode', `<div class="khungMode"><div class="dauMuc"><h2>Chế độ</h2><button class="nutHoi" data-l="cachchoi" aria-label="Cách chơi">${IC.hoi}</button></div><div class="chedo">${MODES.map(([k, t, m, a]) => `<button class="theMode" data-l="mode" data-x="${k}" aria-pressed="${V.mode === k}" ${c ? '' : 'disabled'}><img alt="" src="${a}"><span class="tmTen"><b>${t}</b><small>${m}</small></span></button>`).join('')}</div></div>`],
    ['nguoi', `<div class="tam khungNguoi"><div class="dauMuc"><h2>${n} người${laHQ() && hq.SOI(n) ? ` · ${hq.SOI(n)} Sói` : laND() ? ` · ${V.cau.nd.soi + V.cau.nd.vai.filter(v => v === 'soicon' || v === 'soidon').length} Sói` : ''}</h2>${V.toiDa ? `<span class="nho">tối đa ${V.toiDa}</span>` : ''}</div><div class="dsGhe">${V.nguoi.map(gheCho).join('')}${c ? `<button class="gheCho themMay" data-l="may" aria-label="Thêm người máy" ${n >= V.toiDa ? 'disabled' : ''}><span class="av">${IC.cong}</span><b>Thêm máy</b></button>` : ''}</div></div>`],
    ['bat', `<div class="hang">${c ? nut('batdau', V.loi ? esc(V.loi) : 'Chia bài', `class="chinh" ${V.loi ? 'disabled' : ''}`) : '<p class="cho1">Chờ chủ phòng chia bài</p>'}</div>`],
    V.mode === 'on' && (c || V.cau.db) && ['morong', khungMoRong(c)],
    laHQ() ? ['bohq', hq.luat()] : laND() ? ['bohq', nd.luat()] : ['bo', luoiBai(c)],
    laND() && ['luot', nd.luatNha()],
    laND() && ['nha', nd.nhaRieng()],
    laHQ() && ['nangcao', hq.nangCao()],
    laHQ() && ['nha', hq.luatNha()],
    c && laHQ() && ['luot', `<div class="tam"><div class="dauMuc"><h2>${IC.gio}Mỗi lượt</h2></div><div class="the">${[10, 15, 20, 30, 60].map(f => nut('luot', f + 's', `data-x="${f}" aria-pressed="${V.cau.luot === f}"`)).join('')}</div></div>`],
    c && V.mode === 'on' && ['phut', `<div class="tam"><div class="dauMuc"><h2>${IC.gio}Thời gian bàn</h2></div><div class="the">${[0, 1, 3, 5, 7, 10].map(f => nut('phut', f ? f + 'p' : 'Tự động', `data-x="${f}" aria-pressed="${V.cau.phut === f}"`)).join('')}</div></div>`],
    ['cho', `<div class="tam caidat"><div class="hang">${nut('xa', `${IC.ban}<span>Ở bàn</span>`, `data-x="0" aria-pressed="${!toi.xa}"`)}${nut('xa', `${IC.xa}<span>Ở xa</span>`, `data-x="1" aria-pressed="${toi.xa}"`)}</div><p class="nho">${toi.xa ? 'Tự đọc lời dẫn · chat và gọi được.' : V.loa === V.toi ? 'Máy bạn phát loa cả bàn.' : `Loa: máy ${esc(V.nguoi[V.loa]?.ten || 'chủ phòng')}.`}</p><div class="hang">${laLoa() ? nut('nhac', `${IC.nhac}<span>Nhạc nền</span>`, `aria-pressed="${coNhac}"`) : ''}${nut('amnho', `${IC.am}<span>Tiếng bấm</span>`, `aria-pressed="${coAm}"`)}</div></div>`],
    ['roi', `<div class="hang">${nut('baoloi', 'Báo lỗi', 'class="nutPhu"')}${nut('roi', `${IC.roi}<span>Rời phòng</span>`, 'class="nutPhu"')}</div>`]
  ];
}
// Phòng chờ kiểu mới: ba bước, mỗi bước một việc, nút chính luôn ở đáy. Người không phải chủ phòng xem được cả ba, chỉ không bấm được.
const BUOC = ['Phòng', 'Bộ vai', 'Chia bài']; let buocCho = 1;
function vChoMau() {
  const o = Object.fromEntries(vCho().filter(Boolean)), c = laChu(), n = V.nguoi.length, thieu = c && V.loi, chuPhong = esc(V.nguoi[V.chu]?.ten || 'chủ phòng');
  const tom = laND() ? nd.tomBo() : laHQ() ? hq.tomBo() : boVan(), ten2 = MODES.find(m => m[0] === V.mode)[1];
  const nd1 = { 1: () => `<div class="mmoi">${nut('moi', `${IC.moi}<span>Mời bạn vào phòng</span>`)}<button class="nutIcon" data-l="qr" aria-label="Hiện mã QR">${IC.qr}</button></div>${o.nguoi}${o.cho}<div class="mcuoi">${nut('baoloi', 'Góp ý, báo lỗi')}</div>`,
    2: () => [o.mode, o.morong, o.bohq || o.bo, o.nangcao].filter(Boolean).join(''),
    3: () => `<div class="tam mtom"><h2>${ten2} · ${n} người</h2>${tom.length ? `<div class="mtomla">${tom.map(([v, k]) => `<span><img alt="" src="${TRANH[v]}"><b>${k > 1 ? k + ' ' : ''}${ten(v)}</b></span>`).join('')}</div>` : ''}</div>${[o.luot, o.nha, o.phut].filter(Boolean).join('')}` }[buocCho]();
  return [['mbuoc', `<nav class="mbuoc">${BUOC.map((t, i) => `<button data-l="mbuoc" data-x="${i + 1}" ${buocCho === i + 1 ? 'aria-current="step"' : ''}><i>${i + 1}</i>${t}</button>`).join('')}</nav>`],
    ['mnd' + buocCho, nd1],
    ['ndnut', `<div class="hang">${!c ? `<p class="mcho">Chờ ${chuPhong} chia bài</p>` : buocCho < 3 ? nut('mbuoc', buocCho === 1 ? 'Tiếp: chọn bộ vai' : 'Tiếp: xem lại rồi chia', `class="chinh" data-x="${buocCho + 1}"`) : nut('batdau', thieu ? esc(V.loi) : 'Chia bài', `class="chinh" ${thieu ? 'disabled' : ''}`)}</div>`]];
}
function vXemMau() {
  const t = V.nguoi[V.toi].san, xong = V.nguoi.filter(x => x.san).length, n = V.nguoi.length;
  return [['ndnhac', `<div class="mnhac"><span class="lon">Vai của bạn</span><span class="nho">${xong}/${n} người đã nhớ vai</span></div>`], ['la', laLon(V.lucDau)], ['viec', `<p class="giua">${!he ? 'Che máy lại, giữ tay lên lá để xem.' : laND() ? nd.loiVai() : laHQ() ? hq.loiVai() : VAI[V.lucDau].viec}</p>`],
    ['ndnut', `<div class="hang">${laChu() && t && xong < n ? nut('epdem', laHQ() ? 'Bắt đầu ngay' : 'Vào đêm ngay') : ''}${nut('san', t ? 'Chờ mọi người' : daHe ? 'Tôi đã nhớ' : 'Xem lá trước đã', `class="chinh" ${t || !daHe ? 'disabled' : ''}`)}</div>`], V.tap && hq.day()];
}
function vXem() {
  const t = V.nguoi[V.toi].san, v = V.lucDau, xong = V.nguoi.filter(x => x.san).length;
  return [['td', '<p class="lon">Vai của bạn</p>'], ['la', laLon(v)],
    ['viec', `<p class="giua">${laHQ() ? hq.loiVai() : laND() ? nd.loiVai() : daHe ? VAI[v].viec : 'Giữ tay lên lá để xem.'}</p>`],
    ['nut', `<div class="hang">${nut('san', t ? 'Chờ mọi người' : 'Tôi đã nhớ', `class="chinh" ${t || !daHe ? 'disabled' : ''}`)}</div>`],
    V.tap ? hq.day() : ['dem', `<p class="giua nho">${xong}/${V.nguoi.length} sẵn sàng</p>`],
    laChu() && !V.tap && t && xong < V.nguoi.length && ['ep', `<div class="hang">${nut('epdem', laHQ() ? 'Bắt đầu ngay' : 'Vào đêm ngay')}</div>`]];
}
const HOI = {
  mot: 'Chọn 1 người để sao chép', soi1: 'Sói đơn độc · Xem 1 lá giữa', tientri: 'Xem 1 người hoặc hai lá giữa',
  trom: 'Chọn 1 người để đổi lá', gayroi: 'Tráo lá hai người', say: 'Đổi 1 lá giữa bàn',
  linhgac: 'Đặt khiên lên lá một người', soidau: 'Đưa lá Sói cho một người', soitri: 'Xem lá một người', trituc: 'Xem 1 lá giữa bàn', dieutra: 'Xem lá một người', phepdoi: 'Xem 1 lá giữa bàn', phepdoi2: 'Đổi lá đó cho ai?', khokhao: 'Dịch lá của mọi người khác', vachmat: 'Lật ngửa lá một người', gackho: 'Đặt bùa lên lá một người'
};
const EP = ['mot', 'say', 'soidau', 'phepdoi2']; // việc không được bỏ qua
const du = c => { const n = chonTam.filter(x => x[0] === 'n').length, g = chonTam.length - n; return c === 'gayroi' ? n === 2 : c === 'tientri' ? n === 1 || g === 2 : chonTam.length === 1; };
function vDem() {
  const b = V.buoc, v = tenBuoc(b.vai), x = V.viec;
  if (V.dung) return [['dung', `<div class="dem"><p class="lon">Tạm dừng</p><p class="nho">Có người mất mạng.</p>${laChu() ? nut('tiep', 'Chơi tiếp') : ''}</div>`]];
  if (!x) return [['dem', `<div class="dem"><p class="lon">${b.vai === 'mo' ? 'Cả làng nhắm mắt' : `${ten(v)} ${b.doan === 'goi' ? 'mở mắt' : 'nhắm mắt'}`}</p><p class="nho">${b.vai === 'mo' ? 'Nghe gọi vai mới mở mắt.' : 'Không phải bạn.'}</p></div>`]];
  const c = x.can;
  return [['han', '<div class="han"><i id="vach"></i></div>'],
    ['hoi', `<div class="tinden"><p class="lon">${c ? HOI[c] : ten(x.vai)}</p>${x.tin.map(t => `<p>${esc(t)}</p>`).join('')}${c ? '' : '<p class="nho">Nhớ kỹ rồi nhắm mắt.</p>'}</div>`],
    ['ban', ban({ mat: x.la, duoc: k => !!c && c !== 'khokhao' && x.duoc.includes(k) })],
    c === 'khokhao' ? ['nut', `<div class="hang">${nut('dich', `${IC.trai}<span>Sang trái</span>`, 'data-x="1" class="nutDich"')}${nut('boqua', 'Bỏ qua')}${nut('dich', `<span>Sang phải</span>${IC.phai}`, 'data-x="-1" class="nutDich"')}</div>`] : c && ['nut', `<div class="hang">${EP.includes(c) ? '' : nut('boqua', x.xem ? 'Dừng' : 'Bỏ qua')}${nut('lam', 'Xác nhận', `class="chinh" ${du(c) ? '' : 'disabled'}`)}</div>`]];
}
// Ban ngày gói trong đúng một màn hình: đồng hồ, bàn, nút, chat. Có chat thì bàn thu thành hàng để nhìn được cả hai.
let moThe = false, hoiPhieu = 0, hoiRoi = 0;
const nhoLai = () => `<div class="phu tren"><p class="lon">${ten(V.lucDau)}</p>${V.biet.map(t => `<p>${esc(t)}</p>`).join('') || '<p>Đêm qua không thấy gì.</p>'}<p class="nho">Lá lúc đầu · có thể đã bị đổi.</p></div>`;
const theCua = j => V.nguoi[j].the ? `<small class="nhanla ${mau(V.nguoi[j].the)}">${ten(V.nguoi[j].the)}</small>` : '';
function hangNguoi() {
  const n = V.nguoi.length;
  return `<div class="matban" style="--cot:${n <= 5 ? n : Math.ceil(n / 2)}">${V.nguoi.map((x, j) => `<div class="cho${j === V.toi ? ' minh' : ''}"><span class="laCho"><img alt="${V.lat?.[j] ? ten(V.lat[j]) : ''}" src="${TRANH[V.lat?.[j] || 'lung']}">${dauLa(j)}</span><b>${j === V.toi ? 'Bạn' : esc(x.ten)}</b>${theCua(j) || '<small class="chuanhan">&nbsp;</small>'}${x.san && !x.may ? '<i title="Sẵn sàng"></i>' : ''}</div>`).join('')}</div>`;
}
function vBan() {
  const s = V.nguoi.filter(x => x.san && !x.may).length, ng = V.nguoi.filter(x => !x.may).length, t = V.nguoi[V.toi];
  return [matMang && ['mm', '<p class="giua nho">Đang nối lại</p>'],
    V.moChat ? ['hangnguoi', hangNguoi()] : ['ban', ban({ phu: theCua })],
    ['nutban', `<div class="hang ba">${nut('mothe', t.the ? ten(t.the) : 'Nhận vai')}<button class="nho2" data-giu>Nhớ vai</button>${nut('san', `Sẵn sàng ${s}/${ng}`, `aria-pressed="${t.san}"`)}</div>`],
    he && ['nho', nhoLai()],
    moThe && ['bangthe', `<div class="phu duoi"><h2>Bạn nhận là ai?</h2><div class="the">${boVan().map(([v, k]) => nut('the', `<i class="${mau(v)}"></i>${ten(v)}${k > 1 ? ` ×${k}` : ''}`, `data-x="${v}" aria-pressed="${t.the === v}"`)).join('')}</div>${nut('mothe', 'Đóng')}</div>`]];
}
let dem3 = true;
function vPhieu() {
  if (nay() < V.tu + V.d321) { dem3 = true; return [['321', `<div class="dem321"><p class="lon">Cùng chỉ tay</p><p class="so" id="so3"></p></div>`]]; }
  dem3 = false; chonTam = V.phieuToi === null ? [] : ['n' + V.phieuToi]; const b = V.nguoi.filter(x => x.daBo).length;
  return [['han', '<div class="han"><i id="vach"></i></div>'], ['td', '<p class="lon">Bạn chỉ ai?</p>'],
    ['ban', ban({ duoc: k => k[0] === 'n' && k !== 'n' + V.toi, phu: j => V.nguoi[j].daBo ? '<small class="dan">đã chọn</small>' : '' })], ['dem', `<p class="giua nho">${b}/${V.nguoi.length} đã chọn</p>`]];
}
function vKet() {
  const k = V.kq, thang = k.thang.includes(V.toi), n = V.nguoi.length, cao = n > 7 ? 136 : 120;
  const mui = `<svg class="mui" viewBox="0 0 100 ${cao}" aria-hidden="true"><defs><marker id="mt" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="3.6" markerHeight="3.6" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#ff9a80"/></marker></defs>${k.phieu.map((p, i) => { if (p === null) return ''; const [a, b] = cho(i), [c, d] = cho(p), y1 = b * cao / 100, y2 = d * cao / 100, dx = c - a, dy = y2 - y1, L = Math.hypot(dx, dy), r = Math.min(12, L * .3), ox = -dy / L * 1.6, oy = dx / L * 1.6; return `<path d="M${a + dx / L * r + ox} ${y1 + dy / L * r + oy}L${c - dx / L * r + ox} ${y2 - dy / L * r + oy}" stroke="#ff9a80" stroke-width="1.1" stroke-linecap="round" marker-end="url(#mt)"/>`; }).join('')}</svg>`;
  const la = l => (l.chep ? `${ten(l.vai)} (${ten(l.chep)})` : ten(l.vai)) + (l.bua ? ` + ${TENBUA[l.bua]}` : '');
  return [['td', `<p class="lon">${k.ketQua}</p><p class="giua">${thang ? 'Bạn thắng.' : 'Bạn thua.'} ${k.chet.length ? `${k.chet.map(i => i === V.toi ? 'Bạn' : esc(V.nguoi[i].ten)).join(', ')} chết.` : ''} ${k.lyDo.join(' ')}</p>`],
    ['ban', ban({ mat: Object.fromEntries([...k.bai.map((l, i) => ['n' + i, l.vai]), ...k.giua.map((l, i) => ['g' + i, l.vai])]), chet: k.chet.map(i => 'n' + i), mui, phu: j => { const s = k.phieu.filter(p => p === j).length, b = k.bai[j].bua; return (b && VAI[b] ? `<small class="${mau(b)}">${TENBUA[b]}</small>` : '') + (s ? `<small class="phieu">${s} phiếu</small>` : ''); } })],
    ['nut', `<div class="hang">${laChu() ? nut('vanmoi', 'Ván mới', 'class="chinh"') : '<p class="giua nho">Chờ chủ phòng mở ván mới</p>'}</div>`],
    ['doi', `<div class="tam"><h2>Vai cuối ván</h2><div class="doi">${V.nguoi.map((x, i) => `<div><b>${esc(x.ten)}${k.thang.includes(i) ? ' <span class="dan">thắng</span>' : ''}</b><span>${k.goc[i] === k.bai[i].vai ? la(k.bai[i]) : `${ten(k.goc[i])} thành ${la(k.bai[i])}`}${k.phieu[i] === null ? '' : `<br>chỉ ${esc(V.nguoi[k.phieu[i]].ten)}`}</span></div>`).join('')}</div></div>`],
    ['ke', `<div class="tam"><h2>Nhật ký đêm</h2><ol class="ke">${k.nk.map(x => `<li>${esc(x.chu)}</li>`).join('')}</ol></div>`]];
}
// ---------- One Night, kiểu mới ----------
const TN = j => j === V.toi ? 'Bạn' : esc(V.nguoi[j].ten), tn = j => j === V.toi ? 'bạn' : esc(V.nguoi[j].ten);
// Bàn thật nhìn từ trên xuống: mình ngồi giữa hàng dưới, ba lá thừa nằm giữa bàn, mọi người theo chiều kim đồng hồ. Đêm, ngày, bỏ phiếu, kết quả đều cùng chỗ ngồi này.
function banOn({ mat = {}, duoc = null, nho = () => '', dau = () => '', chet = [], ngay = false } = {}) {
  const n = V.nguoi.length, s = n <= 4 ? 0 : n <= 8 ? 1 : 2, o = k => {
    const g = k[0] === 'g', j = +k.slice(1), x = g ? {} : V.nguoi[j], v = mat[k] || (g ? null : V.lat?.[j]), d = !!duoc?.(k), c = chonTam.includes(k), nhan = ngay && x.the, xong = ngay && x.san && !x.may;
    return oMau({ anh: TRANH[v || 'lung'], ten: g ? '' : TN(j), nho: nho(k) || (v ? `<small class="${mau(v)}">${ten(v)}</small>` : nhan ? `<small>nhận ${ten(x.the)}</small>` : x.mat ? '<small class="soi">mất mạng</small>' : ''), lenh: d || c ? `data-l="chon" data-x="${k}" aria-pressed="${c}"${g ? ` aria-label="Lá giữa ${j + 1}"` : ''}` : '',
      dau: (g ? '' : dauLa(j)) + (nhan ? `<i class="mnhan"><img alt="" src="${TRANH[x.the]}"></i>` : '') + (xong ? TICH : dau(k)), lop: `${k === 'n' + V.toi ? 'minh' : ''}${k === 'g3' ? ' laSoi' : ''}${chet.includes(k) ? ' chet' : ''}${d ? ' duoc' : ''}${c ? ' dachon' : ''}${duoc && !d && !c ? ' mo' : ''}${xong ? ' mxong' : ''}` });
  };
  const duoi = [], tren = []; for (let k = s; k >= -s; k--) duoi.push(o('n' + (V.toi + k + n) % n)); for (let k = s + 1; k <= n - s - 1; k++) tren.push(o('n' + (V.toi + k) % n));
  const giua = Array.from({ length: V.soGiua || 3 }, (_, k) => o('g' + k));
  return `<div class="mban mtron${ngay ? ' ngay' : ''}" data-hang="3" style="--cot:${Math.max(tren.length, duoi.length, 3)}"><div class="mhg">${tren.join('')}</div><div class="mhg mgiua">${giua.join('')}</div><div class="mhg">${duoi.join('')}</div></div>`;
}
const baoMau = (co, t = '') => ['mbao', `<p class="mbao${co ? ' co' : ''}">${t}</p>`], nutMau = h => ['ndnut', h ? `<div class="hang">${h}</div>` : '<div class="mtrong"></div>'];
// Mỗi việc trong đêm: câu hỏi, điều cần biết trước khi chọn, chữ trên nút khi đã chọn.
const VIECDEM = {
  mot: ['Sao chép ai?', 'Bạn sẽ thành vai đó.', a => `Sao chép ${a}`], soi1: ['Xem lá giữa nào?', 'Bạn là con Sói duy nhất.', () => 'Xem lá này'], tientri: ['Soi ai?', 'Một người, hoặc hai lá giữa.', a => a ? `Soi ${a}` : 'Xem hai lá này'],
  trom: ['Trộm lá của ai?', 'Đổi lá với họ rồi xem lá mới.', a => `Đổi lá với ${a}`], gayroi: ['Tráo lá của ai?', 'Chọn hai người. Bạn không được xem.', (a, b) => `Tráo ${a} và ${b}`], say: ['Lấy lá giữa nào?', 'Bạn đổi lá mà không được xem.', () => 'Đổi lấy lá này'],
  linhgac: ['Đặt khiên cho ai?', 'Lá có khiên không ai xem hay đổi được.', a => `Đặt khiên cho ${a}`], soidau: ['Đưa lá Sói cho ai?', 'Họ sẽ thành Sói mà không biết.', a => `Đưa cho ${a}`], soitri: ['Xem lá của ai?', 'Chọn một người.', a => `Xem lá ${a}`], trituc: ['Xem lá giữa nào?', 'Chọn một lá.', () => 'Xem lá này'],
  dieutra: ['Dò lá của ai?', 'Thấy Sói hay Kẻ Chán Đời thì phải dừng.', a => `Dò ${a}`], phepdoi: ['Xem lá giữa nào?', 'Xem rồi thì phải đổi cho một người.', () => 'Xem lá này'], phepdoi2: ['Đổi lá đó cho ai?', 'Chọn mình cũng được.', a => `Đổi cho ${a}`],
  khokhao: ['Dịch lá cả bàn?', 'Lá của mọi người khác đi một chỗ.'], vachmat: ['Lật lá của ai?', 'Là Sói hay Kẻ Chán Đời thì úp lại.', a => `Lật lá ${a}`], gackho: ['Đặt bùa cho ai?', 'Sáng ra họ mới biết bùa gì.', a => `Đặt bùa cho ${a}`]
};
function vDemMau() {
  const b = V.buoc, v = tenBuoc(b.vai), x = V.viec, c = x?.can;
  if (V.dung || !x) return vDem();
  const [hoi, luu, chuNut] = VIECDEM[c] || [], tin = x.tin.map(esc), nguoi = chonTam.filter(k => k[0] === 'n').map(k => tn(+k.slice(1))), xong = c && c !== 'khokhao' && du(c), boQua = !c || EP.includes(c) ? '' : nut('boqua', x.xem ? 'Dừng' : 'Bỏ qua');
  return [nhacMau(c ? hoi : ten(x.vai), c ? tin.join(' ') || luu : tin.join(' ')), ['ndluoi', banOn({ mat: x.la, duoc: c && c !== 'khokhao' ? k => x.duoc.includes(k) : null })],
    baoMau(false, !c ? '' : c === 'khokhao' ? 'Theo chiều kim đồng hồ là sang trái.' : xong ? '' : c === 'gayroi' ? `Đã chọn ${nguoi.length}/2.` : c === 'tientri' && chonTam.length ? 'Chọn thêm một lá giữa.' : ''),
    nutMau(!c ? '<p class="mcho">Nhớ kỹ rồi nhắm mắt</p>' : c === 'khokhao' ? nut('dich', `${IC.trai}<span>Trái</span>`, 'data-x="1" class="nutDich"') + boQua + nut('dich', `<span>Phải</span>${IC.phai}`, 'data-x="-1" class="nutDich"') : boQua + nut('lam', xong ? chuNut(...nguoi) : 'Chọn trên bàn', `class="chinh" ${xong ? '' : 'disabled'}`))];
}
function vBanNgay() {
  const s = V.nguoi.filter(x => x.san && !x.may).length, ng = V.nguoi.filter(x => !x.may).length, t = V.nguoi[V.toi];
  return [nhacMau('Ai là Sói?', 'Vai của bạn có thể đã bị đổi trong đêm.'), ['ndluoi', banOn({ ngay: true })], baoMau(false),
    nutMau(nut('mothe', t.the ? 'Đổi vai nhận' : 'Nhận vai') + nut('san', `<span>${t.san ? 'Chờ cả bàn' : 'Sẵn sàng bỏ phiếu'}</span><em>${s}/${ng}</em>`, `class="chinh mdem" style="--phan:${s / Math.max(1, ng)}" aria-pressed="${t.san}"`)),
    he ? ['ndphu', nhoLai()] : moThe && ['ndphu', `<div class="phu duoi"><h2>Bạn nhận là ai?</h2><div class="the">${boVan().map(([v, k]) => nut('the', `<i class="${mau(v)}"></i>${ten(v)}${k > 1 ? ` ×${k}` : ''}`, `data-x="${v}" aria-pressed="${t.the === v}"`)).join('')}</div>${nut('mothe', 'Đóng')}</div>`]];
}
function vPhieuMau() {
  if (nay() < V.tu + V.d321) return vPhieu();
  dem3 = false; const p = V.phieuToi; chonTam = p === null ? [] : ['n' + p];
  return [nhacMau('Bạn chỉ ai?', `${V.nguoi.filter(x => x.daBo).length}/${V.nguoi.length} đã chọn`), ['ndluoi', banOn({ duoc: k => k[0] === 'n' && k !== 'n' + V.toi, dau: k => k[0] === 'n' && V.nguoi[+k.slice(1)].daBo ? TICH : '' })],
    baoMau(p !== null, p === null ? 'Chạm một người để chọn.' : `Đã ghi nhận ${tn(p)}. Chạm người khác để đổi.`), nutMau('')];
}
let moKe = false;
function vKetMau() {
  const k = V.kq, phieu = j => k.phieu.filter(p => p === j).length, la = l => (l.chep ? `${ten(l.vai)} (${ten(l.chep)})` : ten(l.vai)) + (l.bua ? ` + ${TENBUA[l.bua]}` : ''), doi = i => k.goc[i] !== k.bai[i].vai;
  // Dấu tròn trên lá là vai lúc đầu của người bị đổi lá; số là bao nhiêu người chỉ vào họ.
  const dau = q => { if (q[0] === 'g') return ''; const i = +q.slice(1), p = phieu(i); return (doi(i) ? `<i class="mnhan"><img alt="lúc đầu là ${ten(k.goc[i])}" src="${TRANH[k.goc[i]]}"></i>` : '') + (p ? `<i class="mphieu" title="${p} phiếu">${p}</i>` : '') + (k.thang.includes(i) ? SAO : ''); };
  return [nhacMau(k.ketQua, `${k.thang.includes(V.toi) ? 'Bạn thắng.' : 'Bạn thua.'} ${k.chet.length ? k.chet.map(TN).join(', ') + ' chết.' : 'Không ai chết.'} ${k.lyDo.join(' ')}`),
    ['ndluoi', banOn({ mat: Object.fromEntries([...k.bai.map((l, i) => ['n' + i, l.vai]), ...k.giua.map((l, i) => ['g' + i, l.vai])]), chet: k.chet.map(i => 'n' + i), dau, nho: q => { const l = q[0] === 'n' ? k.bai[+q.slice(1)] : null; return l && (l.chep || l.bua) ? `<small class="${mau(l.bua && VAI[l.bua] ? l.bua : l.vai)}">${la(l)}</small>` : ''; } })],
    nutMau(nut('ketke', 'Diễn biến') + nut('anhket', 'Ảnh') + (laChu() ? nut('vanmoi', 'Ván mới', 'class="chinh"') : `<p class="mcho">Chờ ${esc(V.nguoi[V.chu]?.ten || 'chủ phòng')} mở ván mới</p>`)),
    moKe && ['ndphu', `<div class="phu duoi so"><h2>Diễn biến</h2><div class="dsnk"><div class="doi">${V.nguoi.map((x, i) => `<div><b>${esc(x.ten)}</b><span>${doi(i) ? `${ten(k.goc[i])} thành ${la(k.bai[i])}` : la(k.bai[i])}${k.phieu[i] === null ? '' : `, chỉ ${tn(k.phieu[i])}`}</span></div>`).join('')}</div><ol class="ke">${k.nk.map(x => `<li>${esc(x.chu)}</li>`).join('')}</ol></div>${dongSo(nut('ketke', 'Đóng'))}</div>`]];
}
// ---------- Ảnh tổng kết ----------
const themKet = ds => { const k = ds.findIndex(x => x && x[0] === 'nut'); return [...ds.slice(0, k + 1), ['nutket', `<div class="hang">${nut('anhket', 'Ảnh tổng kết')}${nut('baoloi', 'Báo lỗi', 'class="nutPhu"')}</div>`], ...ds.slice(k + 1)]; };
// Vai lúc hết ván của từng người, giống nhau cho cả ba chế độ.
function dsKet() {
  const k = V.kq; return V.nguoi.map((x, i) => {
    const v = laHQ() ? V.hq.vaiHet[i] : laND() ? V.nd.lo[i] : k.bai[i].vai, r = laHQ() ? VAIHQ[v] : null;
    return { ten: x.ten, vai: r ? r[0] : ten(v) + (k.bai?.[i].bua && VAI[k.bai[i].bua] ? ` + ${TENBUA[k.bai[i].bua]}` : ''), phe: r ? r[1] : mau(k.bai?.[i].bua && VAI[k.bai[i].bua] ? k.bai[i].bua : v), anh: TRANH[v], thang: k.thang.includes(i), chet: laHQ() ? !V.hq.ai[i].song : laND() ? !V.nd.song[i] : k.chet.includes(i) };
  });
}
let tepAnh = null;
async function anhKet() {
  const ds = dsKet(), n = ds.length, cot = n <= 4 ? 2 : n <= 9 ? 3 : 4, hang = Math.ceil(n / cot), W = 1080, H = 1350, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = W; c.height = H;
  await Promise.all(['700 90px "Grenze Gotisch"', '700 34px "Alegreya Sans"', '500 30px "Alegreya Sans"'].map(f => document.fonts.load(f, 'Sói ạ'))).catch(() => {});
  const taiAnh = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = s; }), tranh = await Promise.all(ds.map(d => taiAnh(d.anh)));
  const g = x.createRadialGradient(W / 2, 260, 60, W / 2, 500, 1100); g.addColorStop(0, '#24524a'); g.addColorStop(.5, '#10282a'); g.addColorStop(1, '#071312'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = '#efc56a66'; x.lineWidth = 3; x.strokeRect(28, 28, W - 56, H - 56); x.textAlign = 'center';
  const vua = (t, w, co, kieu) => { do x.font = kieu.replace('#', co); while (x.measureText(t).width > w && (co -= 2) > 16); };
  x.fillStyle = '#adc4b6'; x.font = '500 34px "Alegreya Sans"'; x.fillText(`Wolf Hour · ${MODES.find(m => m[0] === V.mode)[1]}`, W / 2, 98);
  x.fillStyle = '#f3f5e6'; vua(V.kq.ketQua, W - 140, 104, '700 #px "Grenze Gotisch"'); x.fillText(V.kq.ketQua, W / 2, 204);
  const tren = 250, duoi = H - 100, oC = (duoi - tren) / hang, oR = (W - 100) / cot, cao = Math.min(oC - 104, (oR - 36) * 1.5), rong = cao / 1.5;
  ds.forEach((d, i) => {
    const h = Math.floor(i / cot), so = h === hang - 1 ? n - h * cot : cot, X = W / 2 + (i % cot - (so - 1) / 2) * oR, Y = tren + h * oC + (oC - cao - 90) / 2;
    x.save(); x.beginPath(); x.roundRect(X - rong / 2, Y, rong, cao, 14); x.clip(); if (d.chet) x.filter = 'grayscale(.8) brightness(.62)'; if (tranh[i]) x.drawImage(tranh[i], X - rong / 2, Y, rong, cao); x.restore();
    x.lineWidth = d.thang ? 6 : 2; x.strokeStyle = d.thang ? '#efc56a' : '#e6efd633'; x.beginPath(); x.roundRect(X - rong / 2, Y, rong, cao, 14); x.stroke();
    x.fillStyle = '#f0f3e2'; vua(d.ten, oR - 24, 36, '700 #px "Alegreya Sans"'); x.fillText(d.ten, X, Y + cao + 42);
    x.fillStyle = { soi: '#ff7a62', dan: '#9fe0bd' }[d.phe] || '#efc56a'; const t = d.vai + (d.chet ? ' · chết' : ''); vua(t, oR - 24, 29, '500 #px "Alegreya Sans"'); x.fillText(t, X, Y + cao + 78);
  });
  x.fillStyle = '#adc4b6'; x.font = '500 28px "Alegreya Sans"'; x.fillText('Viền vàng là người thắng', W / 2, H - 58);
  const b = await new Promise(r => c.toBlob(r, 'image/png')); if (tepAnh) URL.revokeObjectURL(tepAnh.url); tepAnh = { tep: new File([b], 'wolf-hour.png', { type: 'image/png' }), url: URL.createObjectURL(b) };
  const d = $('xemla'), chia = !!navigator.canShare?.({ files: [tepAnh.tep] }); d.innerHTML = `<img class="anhket" alt="Ảnh tổng kết ván" src="${tepAnh.url}">${chia ? '<button data-l="anhgui" class="chinh">Gửi ảnh</button>' : `<a class="nutTai" download="wolf-hour.png" href="${tepAnh.url}">Tải ảnh</a>`}<button>Đóng</button>`; if (!d.open) d.showModal();
}
const guiAnh = async () => { try { await navigator.share({ files: [tepAnh.tep] }); } catch (e) { if (e.name !== 'AbortError') bao('Máy không gửi được. Giữ tay lên ảnh để lưu.'); } };

// ---------- Báo lỗi ----------
// Nhật ký nằm trên máy người chơi, chỉ ghi chuyện kỹ thuật, không ghi tên, vai hay lá bài. Chỉ gửi đi khi họ bấm Gửi.
const suCo = (() => { try { return JSON.parse(kho.lay(HO + '-loi') || '[]'); } catch { return []; } })();
const ghiSu = t => { suCo.push(new Date().toTimeString().slice(0, 8) + ' ' + String(t).slice(0, 220)); suCo.splice(0, suCo.length - 25); kho.ghi(HO + '-loi', JSON.stringify(suCo)); };
const ghiLoi = e => ghiSu('LỖI ' + (e?.stack || e?.message || e));
addEventListener('error', e => ghiLoi(e.error || e.message)); addEventListener('unhandledrejection', e => ghiLoi(e.reason));
// Góp ý gửi thẳng lên máy chủ. Đóng giữa chừng thì chữ đang gõ vẫn còn.
let loaiGop = 'loi', dangGop = false;
const kyThuat = () => [`Bản ${BAN} · ${V ? `${V.mode} · ${V.pha} · ${V.nguoi.length} người, ${V.nguoi.filter(x => x.may).length} máy` : 'trang đầu'}`, `Màn ${innerWidth}x${innerHeight} · ${navigator.userAgent}`, ...suCo].join('\n');
function veGop() {
  for (const b of document.querySelectorAll('[data-l=loaigopy]')) b.setAttribute('aria-pressed', b.dataset.x === loaiGop);
  $('gopyChu').placeholder = { loi: 'Đang làm gì thì gặp lỗi? Màn hình hiện gì?', y: 'Bạn muốn game có thêm gì?', khac: 'Bạn muốn nói gì?' }[loaiGop];
  $('gopyKem').textContent = loaiGop === 'loi' ? 'Gửi kèm loại máy và nhật ký lỗi. Không kèm tên hay vai của bạn.' : 'Không kèm tên hay vai của bạn.';
  $('gopyGui').disabled = dangGop || !$('gopyChu').value.trim(); $('gopyGui').textContent = dangGop ? 'Đang gửi' : 'Gửi';
}
function baoloi() { $('gopyLoi').hidden = true; veGop(); if (!$('gopy').open) $('gopy').showModal(); }
async function guiGop() {
  const chu = $('gopyChu').value.trim(); if (!chu || dangGop) return;
  dangGop = true; $('gopyLoi').hidden = true; veGop(); let ma = 'mang';
  try { const r = await fetch('/gopy', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ loai: loaiGop, chu, ...(loaiGop === 'loi' ? { ky: kyThuat() } : {}) }), signal: AbortSignal.timeout(12000) }); ma = r.ok ? '' : (await r.json()).ma; } catch {}
  dangGop = false;
  if (!ma) { $('gopyChu').value = ''; $('gopy').close(); bao('Đã gửi. Cảm ơn bạn!'); }
  else { $('gopyLoi').textContent = { mang: 'Chưa gửi được. Xem lại mạng rồi bấm Gửi lần nữa.', nhanh: 'Bạn gửi hơi nhanh. Đợi một phút rồi bấm lại.', day: 'Hôm nay nhận đủ góp ý rồi. Mai bạn gửi lại nhé.' }[ma] || 'Máy chủ đang trục trặc. Lát nữa bạn bấm lại nhé.'; $('gopyLoi').hidden = false; }
  veGop();
}
$('gopyForm').onsubmit = e => { e.preventDefault(); guiGop(); }; $('gopyChu').oninput = veGop;
// Cuộc gọi: nút mic cạnh ô chat, và một nhãn nhỏ trên mép khung chat cho biết ai đang nói.
let goiHtml = '', micHtml = '';
function veGoi() {
  const b = $('mic'), g = $('goi'), ds = V ? Voi.ds() : []; b.hidden = !V?.duocGoi && !Voi.trong;
  const cam = Voi.trong && (V?.biCam || !['cho', 'ban', 'ket', 'ngay', 'nban', 'nbien'].includes(V?.pha)), t = !Voi.trong ? 'goi' : cam ? 'cam' : Voi.mo ? 'mo' : 'tat';
  if (micHtml !== t) { micHtml = t; b.innerHTML = t === 'goi' ? IC.goi : IC.mic(t === 'mo'); b.dataset.tt = t; b.setAttribute('aria-label', { goi: 'Vào cuộc gọi', cam: 'Đang bị cấm nói', mo: 'Tắt mic', tat: 'Bật mic' }[t]); } b.disabled = t === 'cam';
  const noi = Voi.dangNoi(), hong = ds.filter(x => x.tt === 'hong');
  const h = !ds.length ? '' : (noi.length ? `<i class="song"></i><b>${noi.slice(0, 2).map(id => id === V.nguoi[V.toi].id ? 'Bạn' : esc(Voi.ten(id))).join(', ')}</b>` : `${IC.goi}<span>${Voi.trong ? hong.length ? `Không nối được ${esc(hong[0].ten)}` : ds.length === 1 ? 'Chờ người khác vào' : ds.length + ' người' : `${esc(ds[0].ten)}${ds.length > 1 ? ' +' + (ds.length - 1) : ''} đang gọi`}</span>`);
  g.hidden = !h; if (h !== goiHtml) { goiHtml = h; g.innerHTML = h && `<button type="button" data-l="${Voi.trong ? 'xemgoi' : 'mic'}">${h}</button>`; }
  nen.volume = Voi.trong ? .45 : 1; // nhạc nền nhường tiếng nói (iPhone không cho chỉnh)
}
setInterval(() => { if (V && !$('chat').hidden && (Voi.trong || goiHtml)) veGoi(); }, 200);
let dinh = true; // đang đứng ở tin cuối
const manRong = matchMedia('(min-width:900px)'), manRat = matchMedia('(min-width:1100px)'); for (const m of [manRong, manRat]) m.addEventListener('change', () => veChat());
const xuongCuoi = () => { dinh = true; $('tin').scrollTop = $('tin').scrollHeight; $('tinmoi').hidden = true; };
function veChat() {
  const c = $('chat'); c.hidden = !V?.moChat; document.body.dataset.chat = c.hidden ? (V?.tap && (!manRong.matches || innerHeight < 720) ? 'duoi' : 'khong') : (['cho', 'ket', 'xem'].includes(V.pha) ? manRat : manRong).matches ? 'ben' : 'duoi'; if (c.hidden) return; veGoi();
  const maToi = V.pha === 'ngay' && !V.hq.ai[V.toi].song || V.nd && V.pha !== 'ket' && !V.nd.song[V.toi], soiToi = V.pha === 'ndem' && V.nd.viec?.vai === 'soi', o = $('chu'); o.disabled = !!V.biCam; o.placeholder = V.biCam ? (V.mode === 'on' ? 'Bùa Câm: chỉ được ra hiệu' : 'Bị cấm nói hôm nay') : maToi ? 'Chat người đã chết' : soiToi ? 'Chat bầy Sói' : 'Nhắn cả bàn';
  const nhan = x => { const y = V.nguoi[x.i]; return ['ban', 'nban'].includes(V.pha) && y?.the && y.ten === x.ten ? ` <small class="nhanla ${mau(y.the)}">${ten(y.the)}</small>` : ''; };
  const h = V.chat.map(x => `<p class="${x.i === V.toi ? 'toi2' : ''}${x.ma ? ' hon' : x.soi ? ' bay' : ''}"><b>${esc(x.ten)}</b>${nhan(x)}<b>:</b> ${esc(x.chu)}</p>`).join('') || `<p class="nho">${maToi ? 'Kênh người đã chết.' : soiToi ? 'Kênh bầy Sói.' : 'Chưa có tin nhắn.'}</p>`, t = $('tin');
  // Đang đọc tin cũ thì không giật xuống cuối, chỉ báo có tin mới.
  if (t._h !== h) { const cuoi = dinh, soMoi = V.chat.length > (t._n || 0), cuaToi = soMoi && V.chat.at(-1).i === V.toi; t.innerHTML = h; t._h = h; t._n = V.chat.length; if (cuoi || cuaToi) xuongCuoi(); else if (soMoi) $('tinmoi').hidden = false; }
}
// Chat kiểu mới gập còn một dòng. Gõ hoặc chạm vào thì mở, chạm ra ngoài thì gập; đang gõ mà chạm vào tin thì chỉ cất bàn phím.
if (MAU) { const mo = document.body.classList; let dangGo = false; $('chu').addEventListener('focus', () => { mo.add('mochat'); xuongCuoi(); }); $('tin').addEventListener('pointerdown', () => { dangGo = document.activeElement === $('chu'); });
  $('tin').addEventListener('click', () => { if (!dangGo) { mo.toggle('mochat'); xuongCuoi(); } dangGo = false; }); document.addEventListener('click', e => { if (!e.target.closest('#chat')) mo.remove('mochat'); }); }
function nhip() {
  if (!V) return; const con = V.han ? V.han - nay() : 0; nhacLuot(con);
  if ($('gio')) { $('gio').textContent = dongHo(con); if (['ban', 'nban'].includes(V.pha) && con < 60500 && con > 58000 && nhac1 !== V.tu) { nhac1 = V.tu; if (con < 60000 && V.han - V.tu > 61000) noi('motphut'); } }
  if ($('vach')) { const dau = V.pha === 'phieu' || V.pha === 'nphieu' ? V.tu + V.d321 : V.tu; $('vach').style.transform = `scaleX(${Math.max(0, Math.min(1, con / (V.han - dau)))})`; }
  if ($('so3')) { const tre = V.tre321 || 0, g = (nay() - V.tu - tre) / (V.d321 - tre) * 7; $('so3').textContent = g < 1.7 ? '' : g < 3.2 ? '3' : g < 4.8 ? '2' : g < 6.2 ? '1' : 'Chỉ!'; } // khớp từng từ trong phieu.mp3
  if ((V.pha === 'phieu' && dem3 || V.pha === 'nphieu' && $('so3')) && nay() >= V.tu + V.d321) ve();
}
setInterval(nhip, 250);

// ---------- Bấm ----------
const luuTen = () => { const t = $('tenToi').value.trim(); if (!t) { bao('Nhập tên của bạn trước nhé.'); $('tenToi').focus(); return false; } kho.ghi(HO + '-ten', t); return true; };
const LAM = {
  ...hq.LAM, ...nd.LAM,
  tap: () => { if (V) gui({ t: 'tap' }); else if (luuTen()) { taoPhong(); M.tap = true; } },
  mbuoc: d => { buocCho = +d.x; ve(); }, roi2: () => { if (Date.now() < hoiRoi) { hoiRoi = 0; return gui({ t: 'roi' }); } hoiRoi = Date.now() + 3000; bao('Chạm lần nữa để rời phòng.'); },
  mgio: () => { moGio = !moGio; dauTrang(); },
  mic: () => Voi.bam(), roigoi: () => Voi.roi(),
  xemgoi() { const d = $('xemla'); d.innerHTML = `<div class="dsgoi"><h2>Đang gọi</h2>${Voi.ds().map(x => `<p>${esc(x.ten)}<small>${{ toi: Voi.mo ? 'mic bật' : 'mic tắt', xong: '', dang: 'đang nối', hong: 'không nối được' }[x.tt] || ''}</small></p>`).join('')}<div class="hang"><button data-l="roigoi" class="nutPhu">Rời cuộc gọi</button><button>Đóng</button></div></div>`; if (!d.open) d.showModal(); },
  baoloi, donggopy: () => $('gopy').close(), loaigopy: d => { loaiGop = d.x; veGop(); }, anhket: () => anhKet().catch(e => ghiLoi(e)), anhgui: () => guiAnh(),
  tao: () => luuTen() && taoPhong(), vao: () => luuTen() && vaoPhong(maLink()),
  vaoma: () => { const m = $('maPhong').value.trim().toUpperCase(); if (!/^[A-Z]{4}$/.test(m)) return bao('Mã phòng gồm 4 chữ cái.'); if (luuTen()) vaoPhong(m); },
  cachchoi(x) {
    const d = $('xemla'), k = x.x || V?.mode || 'on', [t, viec, thang] = CACHCHOI[k]; // ngoài trang đầu chưa chọn chế độ nên cho xem cả ba
    d.innerHTML = `${V ? '' : `<div class="hang ba">${MODES.map(([m, n]) => `<button data-l="cachchoi" data-x="${m}" aria-pressed="${m === k}">${n}</button>`).join('')}</div>`}<div class="cach"><h2>${t}</h2><ol>${viec.map(x => `<li>${x}</li>`).join('')}</ol><p>${thang}</p></div><button>Đã hiểu</button>`;
    if (!d.open) d.showModal(); d.scrollTop = 0;
  },
  qr() { const d = $('xemla'); d.innerHTML = `<div class="qr">${QR.svg(linkPhong())}</div><p class="nho">Quét mã để vào phòng <b>${V.ma}</b></p><button>Đóng</button>`; if (!d.open) d.showModal(); },
  async moi() { const url = linkPhong(); try { if (navigator.share) await navigator.share({ title: 'Wolf Hour', text: `Vào chơi Ma Sói (Wolf Hour), phòng ${V.ma}`, url }); else { await navigator.clipboard.writeText(url); bao('Đã chép link mời.'); } } catch (e) { if (e.name !== 'AbortError') bao(url); } },
  xa: d => { xa = d.x === '1'; kho.ghi(HO + '-xa', d.x); loaTay = null; gui({ t: 'xa', xa }); },
  loa: () => { loaTay = !laLoa(); if (!loaTay) loi.pause(); chinhNen(); dauTrang(); if (V) tieng(); },
  nhac: () => { coNhac = !coNhac; kho.ghi(HO + '-nhac', coNhac ? '1' : '0'); chinhNen(); ve(); },
  amnho: () => { coAm = !coAm; kho.ghi(HO + '-am', coAm ? '1' : '0'); keu('chon'); ve(); },
  duoi: d => gui({ t: 'moi', id: d.x }), may: () => gui({ t: 'may' }), batdau: () => gui({ t: 'batdau' }), roi: () => gui({ t: 'roi' }),
  vai: (d, b) => { vaiXem = d.x; if (laChu()) gui({ t: 'cau', vai: d.x, d: b.getAttribute('aria-pressed') === 'true' ? -1 : 1 }); toLuoi(); }, goiy: () => gui({ t: 'cau', goiY: true }), db: () => gui({ t: 'cau', db: !V.cau.db }), kb: d => gui({ t: 'cau', kb: d.x || null }), dich: d => gui({ t: 'lam', h: +d.x }), phut: d => gui({ t: 'cau', phut: +d.x }),
  san: () => gui({ t: 'san' }), epdem: () => gui({ t: 'epdem' }), tiep: () => gui({ t: 'tiep' }), them: () => gui({ t: 'them' }), 
  mothe: () => { moThe = !moThe; ve(); }, ketke: () => { moKe = !moKe; ve(); },
  // Nút này kết thúc phần cãi nhau của cả bàn, nên phải bấm hai lần.
  bophieu: () => { if (Date.now() < hoiPhieu) { hoiPhieu = 0; return gui({ t: 'bophieu' }); } hoiPhieu = Date.now() + 3000; dauTrang(); setTimeout(() => { if (Date.now() >= hoiPhieu) dauTrang(); }, 3050); },
  vanmoi: () => gui({ t: 'vanmoi' }),
  the: d => { moThe = false; gui({ t: 'the', vai: V.nguoi[V.toi].the === d.x ? null : d.x }); ve(); },
  boqua: () => gui({ t: 'lam', boQua: true }),
  chon: d => {
    const x = d.x, k = +x.slice(1); if (V.pha === 'phieu') return gui({ t: 'phieu', j: k });
    const c = V.viec.can, hai = c === 'gayroi' || (c === 'tientri' && x[0] === 'g');
    if (chonTam.includes(x)) chonTam = chonTam.filter(y => y !== x); else chonTam = hai ? [...chonTam.filter(y => y[0] === x[0]).slice(-1), x] : [x];
    ve();
  },
  lam: () => { const s = chonTam.map(x => +x.slice(1)), c = V.viec.can; if (!du(c)) return; gui({ t: 'lam', ...(c === 'gayroi' ? { a: s[0], b: s[1] } : chonTam[0][0] === 'n' ? { j: s[0] } : c === 'tientri' ? { ks: s } : { k: s[0] }) }); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b && !b.disabled) LAM[b.dataset.l](b.dataset, b); });
// Giữ để xem, buông là úp.
const giu = m => {
  if (m === he) return; he = m; if (m) keu('lat'); document.querySelector('.la')?.classList.toggle('he', m);
  if (m && (V?.pha === 'xem' || V?.pha === 'toi')) daHe = true;
  if (['xem', 'ban', 'ngay', 'toi'].includes(V?.pha) || V?.nd) ve();
};
document.addEventListener('pointerdown', e => { if (e.target.closest('[data-giu]')) giu(true); });
for (const t of ['pointerup', 'pointercancel', 'blur']) addEventListener(t, () => giu(false));
document.addEventListener('contextmenu', e => { if (e.target.closest('[data-giu]')) e.preventDefault(); });
document.addEventListener('keydown', e => { if (e.target.closest?.('[data-giu]') && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); giu(true); } if (e.key === 'Enter' && e.target.id === 'maPhong') LAM.vaoma(); if (e.key === 'Enter' && e.target.id === 'tenToi') (maLink() ? LAM.vao : LAM.tao)(); });
document.addEventListener('keyup', () => giu(false));
$('gui').onsubmit = e => { e.preventDefault(); const t = $('chu').value.trim(); if (t) { gui({ t: 'chat', chu: t }); $('chu').value = ''; } };
// Bấm Gửi không làm bàn phím sập xuống.
document.querySelector('#gui button').addEventListener('pointerdown', e => e.preventDefault());
{ const t = $('tin'); let cao = 0; t.addEventListener('scroll', () => { if (t.clientHeight !== cao) return; dinh = t.scrollHeight - t.scrollTop - t.clientHeight < 60; if (dinh) $('tinmoi').hidden = true; });
  new ResizeObserver(() => { cao = t.clientHeight; if (dinh) t.scrollTop = t.scrollHeight; }).observe(t); }
$('tinmoi').onclick = xuongCuoi;
// Bàn phím bật lên thì màn ban ngày co theo phần còn nhìn thấy, bàn chỉ còn tên và thẻ.
{
  const vv = window.visualViewport, goc = document.documentElement; let cao = 0, rong = 0;
  const co = () => {
    const h = vv ? vv.height : innerHeight; if (rong !== innerWidth) { rong = innerWidth; cao = 0; } cao = Math.max(cao, innerHeight, h);
    goc.style.setProperty('--cao', h + 'px'); goc.style.setProperty('--tren', (vv ? vv.offsetTop : 0) + 'px');
    document.body.classList.toggle('dango', document.activeElement === $('chu') && h < cao * .78);
  };
  vv?.addEventListener('resize', co); vv?.addEventListener('scroll', co); addEventListener('resize', co); $('chu').addEventListener('focus', co); $('chu').addEventListener('blur', co); co();
}
addEventListener('hashchange', () => { if (!V && maLink()) ve(); });

ve();
setTimeout(() => { for (const s of [...Object.values(TRANH), ...Object.keys(LAHQ).map(LATO)]) new Image().src = s; }, 600); // tải sẵn tranh, tới lúc chia bài là có
// Lỡ tắt trình duyệt giữa ván thì mở lại link là vào đúng chỗ cũ.
if (maLink() && kho.lay(HO + '-phong') === maLink() && kho.lay(HO + '-ten')) vaoPhong(maLink());
}
