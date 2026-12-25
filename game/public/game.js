{
const CACHCHOI = {
  on: ['One Night', ['Mỗi người giữ tay lên lá để xem vai. Giữa bàn còn ba lá úp.', 'Đêm xuống, tất cả nhắm mắt. App đọc tới vai nào thì vai đó mở mắt và làm việc trên máy mình.', 'Có vai đổi được lá của người khác, nên sáng ra bạn có thể đã thành vai khác mà không biết.', 'Cả bàn cãi nhau tìm Sói. Nói dối thoải mái.', 'Đếm ngược xong, mọi người cùng chỉ một người. Ai nhiều phiếu nhất thì chết, bằng phiếu thì cùng chết.'], '<b>Dân thắng</b> khi có ít nhất một Sói chết. <b>Sói thắng</b> khi không Sói nào chết. Phe của bạn tính theo lá cuối cùng.'],
  nd: ['Nhiều Đêm', ['Mỗi người giữ tay lên lá để xem vai. Sói biết mặt nhau.', 'Đêm xuống, tất cả nhắm mắt. Sói chọn một người để cắn, các vai khác dùng sức mạnh của mình.', 'Sáng ra app báo ai chết. Người chết không lộ vai và không nói nữa.', 'Cả làng cãi nhau rồi cùng chỉ một người. Người bị chỉ nhiều nhất nói lời cuối, sau đó cả làng chọn treo hay tha.', 'Hết ngày lại tới đêm, cứ thế cho tới khi một phe thắng.'], '<b>Dân thắng</b> khi hết Sói. <b>Sói thắng</b> khi số Sói bằng số người còn lại.'],
  hq: ['Hành Quyết', ['Mỗi người có một vai kín và hai lá bài trên tay.', 'Tới lượt thì đánh một lá rồi rút một lá. Phần lớn lá đánh lên một người, nhiều nhất là lá Vote.', 'Đủ 7 vote là chết ngay.', 'Ai rút trúng Sói Hú thì hết ngày: người đang nhiều vote nhất chết.', 'Ban đêm mỗi người nhận một lá kín, trong đó có một lá Vuốt Sói. Dân nhận phải thì chết, Sói thì không sao.', 'Sáng ra chia bài mới và chơi tiếp.'], '<b>Dân thắng</b> khi hết Sói. <b>Sói thắng</b> khi số Sói bằng số Dân.'],
};
const linkPhong = () => location.origin + location.pathname + '#' + V.ma;
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const kho = { lay(k) { try { return localStorage.getItem(k); } catch { return null; } }, ghi(k, v) { try { localStorage.setItem(k, v); } catch {} } };
// ?may=2 mở thêm một người chơi trên cùng trình duyệt, để thử một mình.
const HO = 'masoi' + (new URLSearchParams(location.search).get('may') || '');
const tk = (() => { let t = kho.lay(HO + '-tk'); if (!/^[a-f0-9]{32}$/.test(t || '')) { t = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''); kho.ghi(HO + '-tk', t); } return t; })();
let V = null, lech = 0, chonTam = [], he = false, daHe = false, xa = kho.lay(HO + '-xa') === '1', loaTay = null, matMang = false;
const nay = () => Date.now() + lech, maLink = () => (location.hash.match(/^#([A-Za-z]{4})$/)?.[1] || '').toUpperCase();
const ten = v => VAI[v].ten, mau = v => VAI[v].phe;
let gioBao; const bao = t => { $('bao').textContent = t; $('bao').classList.add('hien'); clearTimeout(gioBao); gioBao = setTimeout(() => $('bao').classList.remove('hien'), 3200); };

// ---------- Cảnh nền ----------
{
  const C = Ve.canh, lop = [['chieu', C.chieu()], ['dem', C.dem()], ['sang', C.sang()], ['trang', C.trang()], ['nui', C.nui()], ['s1', C.suong()], ['soi', C.soi()], ['mat', C.mat()], ['rung', C.rung()], ['s2', C.suong()], ['lang', C.lang()], ...[3, 1, 4, 0, 2].map((n, i) => ['d', C.den(n), i]), ['am'], ['cau', C.cau()], ['trai', C.trai()], ['phai', C.phai()]];
  $('san').innerHTML = lop.map(([c, s, i]) => s ? `<img class="${c}" alt="" draggable="false" ${i === undefined ? '' : `style="--i:${i}"`} src="${anhSvg(s)}">` : `<div class="${c}"></div>`).join('');
}
function datCanh() {
  let c = 'chieu', toi = .3;
  if (V?.pha === 'dem') { const b = V.buoc; c = b.vai === 'soi' ? (b.doan === 'goi' ? 'soi' : 'soi2') : b.vai === 'tientri' && b.doan === 'goi' ? 'tien' : 'dem'; toi = V.viec ? .72 : .12; }
  else if (V?.pha === 'ban') { c = 'sang'; toi = .5; }
  else if (V?.pha === 'phieu') toi = .55;
  else if (V?.pha === 'ndem') { const b = V.nd.buoc; c = b.vai === 'soi' ? (b.doan === 'goi' ? 'soi' : 'soi2') : b.vai === 'tientri' && b.doan === 'goi' ? 'tien' : 'dem'; toi = V.nd.viec || !V.nd.song[V.toi] ? .72 : .12; }
  else if (V?.nd && V.pha !== 'ket' && V.pha !== 'xem') { c = ['nban', 'nthosan'].includes(V.pha) ? 'sang' : 'chieu'; toi = .5; }
  else if (V?.pha === 'ngay') { c = 'sang'; toi = .5; } else if (V?.pha === 'toi') { c = 'dem'; toi = .5; }
  else if (V?.pha === 'ket') { c = /Sói thắng/.test(V.kq.ketQua) ? 'soi' : 'sang'; toi = .55; }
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
  nd: 'nd-baove-dong nd-baove nd-bienho nd-capdoi-dong nd-capdoi nd-cupid-dong nd-cupid nd-dem-khong nd-dem-treo nd-phuthuy-dong nd-phuthuy nd-sang-chet nd-sang-yen nd-soi nd-thosan nd-tientri nd-xu mo soi-dong tientri-dong phieu ket-dan ket-soi ket-doi ket-khong',
  hq: 'hq-bd hq-cobe hq-hu-chet hq-hu-khong hq-quantoa hq-sang-chet hq-sang-yen hq-toi-chet hq-toi-khong ket-dan ket-soi',
}, daNap = {}; let dangNap = false;
async function napTieng() {
  if (dangNap || !moTieng || !V || !laLoa()) return; dangNap = true;
  for (const f of CAU[V.mode].split(' ')) if (!daNap[f]) try { const r = await fetch(`tieng/${f}.mp3`); if (r.ok) daNap[f] = URL.createObjectURL(await r.blob()); } catch { break; }
  dangNap = false;
}
function noi(f, lai) {
  if (!moTieng || !laLoa()) return; loi.muted = false; loi.dataset.f = f; loi.src = daNap[f] || `tieng/${f}.mp3`;
  loi.play().catch(e => { if (e.name === 'NotSupportedError' && !lai) setTimeout(() => { if (loi.dataset.f === f) noi(f, true); }, 400); }); // tải hụt thì thử lại một lần
}
// Tiếng ngắn và chuông tới lượt (am.js). Ban đêm im hẳn, kể cả người ở xa: tiếng bấm lọt qua mic cuộc gọi là lộ vai.
let coAm = kho.lay(HO + '-am') !== '0';
const Am = taoAm({ bat: () => coAm, duoc: () => !['dem', 'ndem'].includes(V?.pha) }), keu = Am.keu; window.AM = Am;
addEventListener('click', e => {
  Am.mo(); const b = e.target.closest?.('button'); if (!b || b.disabled) return;
  keu(b.matches('.gh,.q,.ghe,.ng,.o,[aria-pressed]') ? 'chon' : b.matches('.chinh') && b.dataset.l !== 'hqdanh' ? 'chinh' : 'bam');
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
  if (moTieng && coNhac && V && !V.dung && laLoa() && !(document.hidden && !['dem', 'ndem'].includes(V.pha))) f = { cho: 'nen-cho', xem: 'nen-cho', dem: 'nen-dem', ban: 'nen-ngay', phieu: 'nen-phieu', ngay: 'nen-ngay', toi: 'nen-dem', ndem: 'nen-dem', nban: 'nen-ngay', nbien: 'nen-ngay', nthosan: 'nen-ngay', nphieu: 'nen-phieu', nxu: 'nen-phieu', ket: /Sói thắng/.test(V.kq?.ketQua) ? 'nen-thua' : 'nen-thang' }[V.pha];
  if (V?.pha === 'ket' && nenDang !== f && nay() - V.tu > 2500) f = ''; // vào lại sau khi đã có kết quả
  if (!f) { nenDang = ''; nen.pause(); return; }
  if (nenDang !== f) { nenDang = f; nen.muted = false; nen.loop = !/thua|thang|phieu/.test(f); nen.src = `tieng/${f}.mp3`; nen.play().catch(() => {}); }
  else if (nen.paused && !nen.ended) nen.play().catch(() => {});
}
const TIENG_KET = { 'Dân thắng': 'dan', 'Sói thắng': 'soi', 'Không ai thắng': 'khong', 'Cặp đôi thắng': 'doi', 'Kẻ Chán Đời thắng': 'chandoi', 'Kẻ Theo Sói thắng': 'theosoi', 'Dân và Kẻ Chán Đời cùng thắng': 'dan-chandoi', 'Kẻ Theo Sói và Kẻ Chán Đời cùng thắng': 'theosoi-chandoi' };
function tieng() {
  const b = V.buoc, dem = V.pha === 'dem';
  chinhNen(); napTieng();
  if (V.pha !== 'xem' && V.pha !== 'ket' && (V.hq || V.nd)) { // Hành Quyết và Nhiều Đêm: máy chủ báo câu cần đọc
    const t = V.tieng, k = V.mode + t?.k; if (k === khoaTieng) return; khoaTieng = k; if (t && nay() - t.luc < 2500) noi(t.f); return;
  }
  const k = [V.pha, V.tu, b?.k, b?.doan, V.dung].join(); if (k === khoaTieng) return; khoaTieng = k;
  if (V.dung) return noi('dung');
  if (nay() - V.tu > 2500) return; // vào lại giữa chừng thì không đọc lại
  if (dem) noi(b.doan === 'dong' ? (b.vai === 'nbmn' ? 'nhanban' : b.vai) + '-dong' : b.vai);
  else if (V.pha === 'ban') noi('sang'); else if (V.pha === 'phieu') noi('phieu'); else if (V.pha === 'ket') noi('ket-' + TIENG_KET[V.kq.ketQua]);
}
// Giữ màn hình sáng suốt ván, không thì máy tự khóa lúc nhắm mắt.
let khoaMan = null;
async function giuSang() { if (!navigator.wakeLock || document.hidden || khoaMan || !V || V.pha === 'cho') return; try { khoaMan = await navigator.wakeLock.request('screen'); khoaMan.addEventListener('release', () => { khoaMan = null; }); } catch { khoaMan = null; } }

// ---------- Mạng ----------
const M = { ws: null, ma: null, thu: 0, cuoi: 0, tao: false, hb: 0, re: 0 };
function vaoPhong(ma, tao) { roiMang(); Object.assign(M, { ma, tao, thu: 0 }); noiMang(); }
function roiMang() { clearTimeout(M.re); clearInterval(M.hb); const w = M.ws; M.ws = null; M.ma = null; w?.close(); }
function noiMang() {
  clearTimeout(M.re); clearInterval(M.hb); if (!M.ma) return;
  const w = M.ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws?p=${M.ma}`); M.cuoi = Date.now();
  const chao = () => w.send(JSON.stringify({ t: 'vao', tk, ten: kho.lay(HO + '-ten') || '', xa, tao: M.tao }));
  M.hb = setInterval(() => { if (Date.now() - M.cuoi > 11000) return rot(w); if (w.readyState === 1) w.send('ping'); }, 3500);
  w.onopen = chao; w.onclose = e => { if (w !== M.ws) return; if (e.code === 4002) { roiMang(); V = null; bao('Bạn đã mở game ở một cửa sổ khác.'); ve(); } else if (e.code === 4003) { roiMang(); V = null; bao('Phòng đã đóng vì lâu không ai chơi.'); ve(); } else rot(w); };
  w.onmessage = e => {
    if (w !== M.ws) return; M.cuoi = Date.now(); if (e.data === 'pong') return;
    let m; try { m = JSON.parse(e.data); } catch { return; }
    if (m.t === 'xem') return nhan(m);
    if (m.t === 'moivao') return chao();
    if (m.t === 'daroi') { roiMang(); V = null; history.replaceState(null, '', location.pathname + location.search); bao('Bạn đã rời phòng.'); return ve(); }
    if (m.t === 'loi') {
      if (m.ma === 'trung' && M.tao) return taoPhong();
      if (m.ma === 'dangchoi') { V = null; matMang = false; return dat([['cho', '<div class="dem"><p class="lon">Bàn đang chơi dở</p><p>Bạn sẽ tự vào khi ván này xong.</p></div>']]); }
      roiMang(); V = null; bao({ khongco: 'Không thấy phòng này. Kiểm tra lại mã nhé.', day: 'Phòng đã đủ người.' }[m.ma] || 'Không vào được phòng.'); ve();
    }
  };
}
function rot(w) { if (w !== M.ws) return; M.ws = null; w.onclose = null; try { w.close(); } catch {} clearInterval(M.hb); matMang = true; dauTrang(); M.re = setTimeout(noiMang, Math.min(4000, 400 * 2 ** M.thu++)); }
const gui = m => { if (M.ws?.readyState === 1) M.ws.send(JSON.stringify(m)); else bao('Đang nối lại mạng, chờ một chút.'); };
addEventListener('visibilitychange', () => { chinhNen(); if (document.hidden) return; giuSang(); if (M.ma && M.ws?.readyState !== 1) { M.thu = 0; clearTimeout(M.re); if (M.ws) { M.ws.onclose = null; M.ws.close(); } noiMang(); } });
// Trang mở từ trước lần cập nhật thì tự tải lại một lần, chỉ ở phòng chờ. Đổi giao diện hay luật thì tăng số này cùng lúc với BAN trong phong.mjs.
const BAN = '7';
function canTaiLai(m) {
  if (!m.soBan || m.soBan === BAN || m.pha !== 'cho') return false;
  try { if (sessionStorage.getItem('ban') === m.soBan) return false; sessionStorage.setItem('ban', m.soBan); } catch { return false; }
  kho.ghi(HO + '-phong', m.ma); history.replaceState(null, '', '#' + m.ma); location.reload(); return true;
}
function nhan(m) {
  if (canTaiLai(m)) return;
  const cu = V; V = m; lech = m.now - Date.now(); matMang = false; M.thu = 0; M.tao = false;
  if (maLink() !== m.ma) history.replaceState(null, '', '#' + m.ma);
  kho.ghi(HO + '-phong', m.ma);
  if (cu?.pha !== m.pha || cu?.buoc?.k !== m.buoc?.k || cu?.viec?.can !== m.viec?.can) chonTam = [];
  if (cu?.pha !== m.pha) { he = daHe = moThe = false; hoiPhieu = 0; scrollTo(0, 0); if ($('xemla').open) $('xemla').close(); }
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
  const o = (k, x, y, t, p) => { const d = duoc(k), v = mat[k]; return `<button class="ghe${k[0] === 'g' ? ' g' : ''}${d ? ' duoc' : ''}${chonTam.includes(k) ? ' dachon' : ''}${chet.includes(k) ? ' chet' : ''}" style="left:${x}%;top:${y}%" ${d ? `data-l="chon" data-x="${k}" aria-pressed="${chonTam.includes(k)}"` : 'disabled'}><img alt="${v ? ten(v) : 'Lá úp'}" src="${TRANH[v || 'lung']}">${t ? `<b>${t}</b>` : ''}${v ? `<small class="vai ${mau(v)}">${ten(v)}</small>` : ''}${p}</button>`; };
  return `<div class="ban${V.nguoi.length > 7 ? ' dong' : ''}">${mui}${giua ? [0, 1, 2].map(k => o('g' + k, 34 + 16 * k, 50, '', '')).join('') : ''}${V.nguoi.map((x, j) => o('n' + j, ...cho(j), j === V.toi ? 'Bạn' : esc(x.ten), phu(j))).join('')}</div>`;
}
const boVan = () => Object.keys(VAI).map(v => [v, V.cau.bo.filter(x => x === v).length]).filter(x => x[1]);
const dongHo = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

function dauTrang() {
  const loa = l => nut('loa', l + (laLoa() ? ' bật' : ' tắt'), `aria-pressed="${laLoa()}"`), hoi = Date.now() < hoiPhieu;
  const h = V?.pha === 'ban' || V?.pha === 'nban' ? `<b class="giodau" id="gio"></b>${laChu() ? nut('them', '+1 phút') + nut('bophieu', hoi ? 'Chắc chưa?' : 'Bỏ phiếu', 'class="chinh"') : ''}${loa('Loa')}` : V?.pha === 'ngay' ? `<b class="giodau" id="gio"></b><button data-giu>Vai của tôi</button>${loa('Loa')}` : V?.nd && V.pha[0] === 'n' ? `<b class="giodau dem2">${V.pha === 'ndem' ? 'Đêm' : 'Ngày'} ${V.nd.dem}</b><button data-giu>Vai của tôi</button>${loa('Loa')}` : V ? `<b class="maDau">${V.ma}</b><span class="nho">${matMang ? 'Đang nối lại mạng' : ''}</span>${loa('Loa đang')}` : '';
  if ($('dau')._h !== h) { $('dau').innerHTML = h; $('dau')._h = h; nhip(); }
}
function ve() {
  if (!V) chinhNen();
  document.body.dataset.pha = V?.pha || ''; document.body.dataset.man = V?.nd && V.pha[0] === 'n' ? 'nd' : ''; datCanh(); dauTrang(); veChat();
  if (!V) return dat([['nha', nhaVao()]]);
  dat({ cho: vCho, xem: vXem, dem: vDem, ban: vBan, phieu: vPhieu, ngay: hq.vNgay, toi: hq.vToi, ndem: nd.ndem, nban: nd.nban, nphieu: nd.nphieu, nbien: nd.nbien, nxu: nd.nxu, nthosan: nd.nthosan, ket: laHQ() ? hq.vKet : laND() ? nd.vKet : vKet }[V.pha]()); if (V.pha === 'cho' && V.mode === 'on') toLuoi(); nhip();
}
function nhaVao() {
  const m = maLink();
  return `<div class="nha"><div><h1>Ma Sói</h1><p>Mỗi người một máy. App làm quản trò, ai cũng được chơi.</p></div><div class="tam">
    <div><label for="tenToi">Tên của bạn</label><input id="tenToi" maxlength="14" autocomplete="nickname" value="${esc(kho.lay(HO + '-ten') || '')}"></div>
    ${m ? nut('vao', `Vào phòng ${m}`, 'class="chinh"') : nut('tao', 'Tạo phòng mới', 'class="chinh"')}
    <div class="ma"><input id="maPhong" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="MÃ PHÒNG" aria-label="Mã phòng">${nut('vaoma', 'Vào')}</div>
    ${m ? nut('tao', 'Tạo phòng mới') : ''}</div></div>`;
}
// Lưới chọn vai: mỗi ô là một lá thật trong bộ gốc, chạm để bật tắt. Lưới chỉ vẽ một lần, toLuoi() đổi sáng tối.
const LUOI = ['nhanban', 'soi', 'soi', 'theosoi', 'hoikin', 'hoikin', 'tientri', 'trom', 'gayroi', 'say', 'matngu', 'dan', 'dan', 'dan', 'thosan', 'chandoi'];
let vaiXem = null;
const luoiBai = c => `<div class="tam bobai"><div class="dauBo"><h2>Bộ bài</h2><b id="boDem"></b></div><p class="nho" id="boNoi"></p>
  <div class="luoi">${LUOI.map((v, i) => `<button class="o ${mau(v)}" data-l="vai" data-x="${v}" data-thu="${LUOI.slice(0, i).filter(x => x === v).length}"><img alt="" src="${TRANH[v]}"><span>${ten(v)}<small>(${VAI[v].anh})</small></span></button>`).join('')}</div>
  ${c ? `<div class="hang">${nut('goiy', 'Dùng bộ gợi ý', 'id="boGoiY"')}</div>` : ''}</div>`;
function toLuoi() {
  const dem = {}, can = V.nguoi.length + 3, co = V.cau.bo.length; V.cau.bo.forEach(v => { dem[v] = (dem[v] || 0) + 1; });
  for (const o of document.querySelectorAll('.luoi .o')) o.setAttribute('aria-pressed', +o.dataset.thu < (dem[o.dataset.x] || 0));
  $('boDem').textContent = `${co}/${can} lá`; $('boDem').className = co === can ? 'dan' : 'soi';
  $('boNoi').textContent = vaiXem ? `${ten(vaiXem)} (${VAI[vaiXem].anh}): ${VAI[vaiXem].viec}` : laChu() ? 'Chạm vào lá để thêm hoặc bỏ. Số lá bằng số người cộng ba, ba lá thừa úp giữa bàn.' : 'Chủ phòng chọn bộ bài. Chạm vào lá để đọc vai đó làm gì.';
  $('boGoiY')?.setAttribute('aria-pressed', V.cau.tuDong);
}
const laChu = () => V.chu === V.toi, laHQ = () => V?.mode === 'hq', laND = () => V?.mode === 'nd';
const hq = taoHQ({ $, esc, nut, gui, ve, bao, laLon, laChu, keu, xemV: () => V, dangGiu: () => he, daGiu: () => daHe });
const nd = taoND({ esc, nut, gui, ve, xemV: () => V, dangGiu: () => he, laChu, ten, mau, moThe: () => moThe });
const MODE = { on: 'Một đêm, một lần bỏ phiếu. 3 đến 10 người, mỗi ván chừng 10 phút.', nd: 'Ma Sói cổ điển: đêm giết, ngày treo cổ, tới khi một phe thắng. 6 đến 15 người, mỗi ván chừng 20 đến 45 phút.', hq: 'Đánh bài, dồn vote để treo cổ Sói. 5 đến 9 người, mỗi ván chừng 20 đến 40 phút.' };
function vCho() {
  const c = laChu(), toi = V.nguoi[V.toi], n = V.nguoi.length;
  return [
    ['ma', `<p class="giua">Đưa mã này cho cả nhóm</p><p class="maLon">${V.ma}</p><div class="hang" style="margin-top:12px">${nut('moi', 'Gửi link mời')}${nut('qr', 'Hiện mã QR')}</div>`],
    ['mode', `<div class="tam"><h2>Chơi bộ nào?</h2><div class="hang ba">${[['on', 'One Night'], ['nd', 'Nhiều Đêm'], ['hq', 'Hành Quyết']].map(([k, t]) => nut('mode', t, `data-x="${k}" aria-pressed="${V.mode === k}" ${c ? '' : 'disabled'}`)).join('')}</div><p class="nho" style="margin-top:8px">${MODE[V.mode]}</p>${nut('cachchoi', 'Cách chơi', 'style="margin-top:10px"')}</div>`],
    ['nguoi', `<div class="tam"><h2>${n} người trong phòng</h2><ul class="nguoi">${V.nguoi.map((x, j) => `<li><b>${esc(x.ten)}${j === V.toi ? ' (bạn)' : ''}</b><small class="${x.mat ? 'mat' : ''}">${x.mat ? 'mất mạng' : x.may ? 'người máy' : (x.xa ? 'ở xa' : 'ở bàn') + (j === V.chu ? ', chủ phòng' : '')}${x.diem ? `, thắng ${x.diem}` : ''}</small>${c && j !== V.toi ? nut('duoi', 'Mời ra', `data-x="${x.id}"`) : ''}</li>`).join('')}</ul>
      ${c ? `<div class="hang" style="margin-top:10px">${nut('may', 'Thêm người máy', n >= V.toiDa ? 'disabled' : '')}</div>` : ''}</div>`],
    ['cho', `<div class="tam"><h2>Bạn đang ngồi đâu?</h2><div class="hang">${nut('xa', 'Ở bàn chung', `data-x="0" aria-pressed="${!toi.xa}"`)}${nut('xa', 'Ở xa', `data-x="1" aria-pressed="${toi.xa}"`)}</div><p class="nho" style="margin-top:8px">${toi.xa ? 'Máy bạn tự đọc lời dẫn. Có khung trò chuyện ban ngày.' : V.loa === V.toi ? 'Máy bạn là loa của cả bàn. Đặt giữa bàn và bật to tiếng.' : `Lời dẫn phát từ máy ${esc(V.nguoi[V.loa]?.ten || 'chủ phòng')}.`}</p>${laLoa() ? `<div class="hang" style="margin-top:10px">${nut('nhac', coNhac ? 'Nhạc nền đang bật' : 'Nhạc nền đang tắt', `aria-pressed="${coNhac}"`)}</div>` : ''}<div class="hang" style="margin-top:10px">${nut('amnho', 'Tiếng bấm và lá bài', `aria-pressed="${coAm}"`)}</div></div>`],
    ['bat', `<div class="hang">${c ? nut('batdau', V.loi ? esc(V.loi) : 'Chia bài', `class="chinh" ${V.loi ? 'disabled' : ''}`) : '<p class="cho1">Chờ chủ phòng chia bài</p>'}</div>`],
    laHQ() ? ['bohq', hq.luat()] : laND() ? ['bohq', nd.luat()] : ['bo', luoiBai(c)],
    laND() && ['luot', nd.luatNha()],
    c && laHQ() && ['luot', `<div class="tam"><h2>Thời gian mỗi lượt</h2><div class="the">${[10, 15, 20, 30, 60].map(f => nut('luot', f + ' giây', `data-x="${f}" aria-pressed="${V.cau.luot === f}"`)).join('')}</div></div>`],
    c && V.mode === 'on' && ['phut', `<div class="tam"><h2>Thời gian cãi nhau</h2><div class="the">${[0, 1, 3, 5, 7, 10].map(f => nut('phut', f ? f + ' phút' : 'Tự động', `data-x="${f}" aria-pressed="${V.cau.phut === f}"`)).join('')}</div></div>`],
    ['roi', `<div class="hang">${nut('roi', 'Rời phòng')}</div>`]
  ];
}
function vXem() {
  const t = V.nguoi[V.toi].san, v = V.lucDau, xong = V.nguoi.filter(x => x.san).length;
  return [['td', '<p class="lon">Lá bài của bạn</p>'], ['la', laLon(v)],
    ['viec', `<p class="giua">${laHQ() ? hq.loiVai() : laND() ? nd.loiVai() : daHe ? VAI[v].viec : 'Giữ ngón tay trên lá bài để xem. Đừng cho ai thấy.'}</p>`],
    ['nut', `<div class="hang">${nut('san', t ? 'Chờ mọi người' : 'Tôi đã nhớ bài', `class="chinh" ${t || !daHe ? 'disabled' : ''}`)}</div>`],
    ['dem', `<p class="giua nho">${xong}/${V.nguoi.length} người đã xem xong</p>`],
    laChu() && t && xong < V.nguoi.length && ['ep', `<div class="hang">${nut('epdem', laHQ() ? 'Bắt đầu luôn' : 'Vào đêm luôn')}</div>`]];
}
const HOI = {
  mot: 'Chọn một người để trở thành giống họ', soi1: 'Bạn là Sói duy nhất. Xem một lá giữa bàn', tientri: 'Chọn một người, hoặc hai lá giữa bàn',
  trom: 'Chọn người để đổi lá', gayroi: 'Chọn hai người để tráo lá của họ', say: 'Chọn một lá giữa bàn để đổi'
};
const DUOC = { mot: 'n', soi1: 'g', tientri: 'ng', trom: 'n', gayroi: 'n', say: 'g' };
const du = c => { const n = chonTam.filter(x => x[0] === 'n').length, g = chonTam.length - n; return c === 'gayroi' ? n === 2 : c === 'tientri' ? n === 1 || g === 2 : chonTam.length === 1; };
function vDem() {
  const b = V.buoc, v = b.vai === 'nbmn' ? 'nhanban' : b.vai, x = V.viec;
  if (V.dung) return [['dung', `<div class="dem"><p class="lon">Tạm dừng</p><p>Có người mất kết nối. Khi họ vào lại, đêm sẽ chạy tiếp.</p>${laChu() ? nut('tiep', 'Chơi tiếp, không chờ') : ''}</div>`]];
  if (!x) return [['dem', `<div class="dem"><p class="lon">${b.vai === 'mo' ? 'Cả làng, nhắm mắt lại' : `${ten(v)}, ${b.doan === 'goi' ? 'mở mắt ra' : 'nhắm mắt lại'}`}</p><p>${b.vai === 'mo' ? 'Cầm máy trên tay. Nghe gọi vai mình mới mở mắt.' : 'Không phải bạn. Nhắm mắt nhé.'}</p></div>`]];
  const c = x.can;
  return [['han', '<div class="han"><i id="vach"></i></div>'],
    ['hoi', `<div class="tinden"><p class="lon">${c ? HOI[c] : ten(x.vai)}</p>${x.tin.map(t => `<p>${esc(t)}</p>`).join('')}${c ? '' : '<p class="nho">Nhớ kỹ rồi nhắm mắt lại.</p>'}</div>`],
    ['ban', ban({ mat: x.la, duoc: k => !!c && DUOC[c].includes(k[0]) && k !== 'n' + V.toi })],
    c && ['nut', `<div class="hang">${c === 'mot' || c === 'say' ? '' : nut('boqua', 'Bỏ qua')}${nut('lam', 'Xác nhận', `class="chinh" ${du(c) ? '' : 'disabled'}`)}</div>`]];
}
// Ban ngày gói trong đúng một màn hình: đồng hồ, bàn, nút, chat. Có chat thì bàn thu thành hàng để nhìn được cả hai.
let moThe = false, hoiPhieu = 0;
const nhoLai = () => `<div class="phu tren"><p class="lon">${ten(V.lucDau)}</p>${V.biet.map(t => `<p>${esc(t)}</p>`).join('') || '<p>Đêm qua bạn không thấy gì.</p>'}<p class="nho">Đây là lá lúc đầu. Lá trước mặt bạn bây giờ có thể đã bị đổi.</p></div>`;
const theCua = j => V.nguoi[j].the ? `<small class="nhanla ${mau(V.nguoi[j].the)}">${ten(V.nguoi[j].the)}</small>` : '';
function hangNguoi() {
  const n = V.nguoi.length;
  return `<div class="matban" style="--cot:${n <= 5 ? n : Math.ceil(n / 2)}">${V.nguoi.map((x, j) => `<div class="cho${j === V.toi ? ' minh' : ''}"><img alt="" src="${TRANH.lung}"><b>${j === V.toi ? 'Bạn' : esc(x.ten)}</b>${theCua(j) || '<small class="chuanhan">chưa nhận</small>'}${x.san && !x.may ? '<i title="Sẵn sàng bỏ phiếu"></i>' : ''}</div>`).join('')}</div>`;
}
function vBan() {
  const s = V.nguoi.filter(x => x.san && !x.may).length, ng = V.nguoi.filter(x => !x.may).length, t = V.nguoi[V.toi];
  return [matMang && ['mm', '<p class="giua nho">Đang nối lại mạng</p>'],
    V.moChat ? ['hangnguoi', hangNguoi()] : ['ban', ban({ phu: theCua })],
    ['nutban', `<div class="hang ba">${nut('mothe', t.the ? 'Nhận: ' + ten(t.the) : 'Tôi nhận là')}<button class="nho2" data-giu>Giữ để nhớ lại</button>${nut('san', `Sẵn sàng ${s}/${ng}`, `aria-pressed="${t.san}"`)}</div>`],
    he && ['nho', nhoLai()],
    moThe && ['bangthe', `<div class="phu duoi"><h2>Tôi nhận là</h2><p class="nho">Các vai có trong ván. Nói dối cũng được.</p><div class="the">${boVan().map(([v, k]) => nut('the', `<i class="${mau(v)}"></i>${ten(v)}${k > 1 ? ` ×${k}` : ''}`, `data-x="${v}" aria-pressed="${t.the === v}"`)).join('')}</div>${nut('mothe', 'Đóng')}</div>`]];
}
let dem3 = true;
function vPhieu() {
  if (nay() < V.tu + V.d321) { dem3 = true; return [['321', `<div class="dem321"><p class="lon">Cả bàn cùng chỉ tay</p><p class="so" id="so3"></p></div>`]]; }
  dem3 = false; chonTam = V.phieuToi === null ? [] : ['n' + V.phieuToi]; const b = V.nguoi.filter(x => x.daBo).length;
  return [['han', '<div class="han"><i id="vach"></i></div>'], ['td', '<p class="lon">Bạn chỉ ai?</p><p class="giua">Chạm vào người bạn vừa chỉ. Đổi ý được tới khi mọi người chọn xong.</p>'],
    ['ban', ban({ duoc: k => k[0] === 'n' && k !== 'n' + V.toi, phu: j => V.nguoi[j].daBo ? '<small class="dan">đã chọn</small>' : '' })], ['dem', `<p class="giua nho">${b}/${V.nguoi.length} người đã chọn</p>`]];
}
function vKet() {
  const k = V.kq, thang = k.thang.includes(V.toi), n = V.nguoi.length, cao = n > 7 ? 136 : 120;
  const mui = `<svg class="mui" viewBox="0 0 100 ${cao}" aria-hidden="true"><defs><marker id="mt" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="3.6" markerHeight="3.6" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#ff9a80"/></marker></defs>${k.phieu.map((p, i) => { if (p === null) return ''; const [a, b] = cho(i), [c, d] = cho(p), y1 = b * cao / 100, y2 = d * cao / 100, dx = c - a, dy = y2 - y1, L = Math.hypot(dx, dy), r = Math.min(12, L * .3), ox = -dy / L * 1.6, oy = dx / L * 1.6; return `<path d="M${a + dx / L * r + ox} ${y1 + dy / L * r + oy}L${c - dx / L * r + ox} ${y2 - dy / L * r + oy}" stroke="#ff9a80" stroke-width="1.1" stroke-linecap="round" marker-end="url(#mt)"/>`; }).join('')}</svg>`;
  const la = l => l.vai === 'nhanban' && l.chep ? `Kẻ Nhân Bản (${ten(l.chep)})` : ten(l.vai);
  return [['td', `<p class="lon">${k.ketQua}</p><p class="giua">${thang ? 'Bạn thắng.' : 'Bạn thua.'} ${k.chet.length ? `${k.chet.map(i => i === V.toi ? 'Bạn' : esc(V.nguoi[i].ten)).join(', ')} đã chết.` : ''} ${k.lyDo.join(' ')}</p>`],
    ['ban', ban({ mat: Object.fromEntries([...k.bai.map((l, i) => ['n' + i, l.vai]), ...k.giua.map((l, i) => ['g' + i, l.vai])]), chet: k.chet.map(i => 'n' + i), mui, phu: j => { const s = k.phieu.filter(p => p === j).length; return s ? `<small class="phieu">${s} phiếu</small>` : ''; } })],
    ['nut', `<div class="hang">${laChu() ? nut('vanmoi', 'Ván mới', 'class="chinh"') : '<p class="giua">Chờ chủ phòng mở ván mới</p>'}</div>`],
    ['doi', `<div class="tam"><h2>Ai là ai</h2><div class="doi">${V.nguoi.map((x, i) => `<div><b>${esc(x.ten)}${k.thang.includes(i) ? ' <span class="dan">thắng</span>' : ''}</b><span>${k.goc[i] === k.bai[i].vai ? la(k.bai[i]) : `${ten(k.goc[i])}, cuối ván thành ${la(k.bai[i])}`}${k.phieu[i] === null ? '' : `<br>chỉ ${esc(V.nguoi[k.phieu[i]].ten)}`}</span></div>`).join('')}</div></div>`],
    ['ke', `<div class="tam"><h2>Chuyện đêm qua</h2><ol class="ke">${k.nk.map(x => `<li>${esc(x.chu)}</li>`).join('')}</ol></div>`]];
}
let dinh = true; // đang đứng ở tin cuối
const manRong = matchMedia('(min-width:900px)'), manRat = matchMedia('(min-width:1100px)'); for (const m of [manRong, manRat]) m.addEventListener('change', () => veChat());
const xuongCuoi = () => { dinh = true; $('tin').scrollTop = $('tin').scrollHeight; $('tinmoi').hidden = true; };
function veChat() {
  const c = $('chat'); c.hidden = !V?.moChat; document.body.dataset.chat = c.hidden ? 'khong' : (['cho', 'ket', 'xem'].includes(V.pha) ? manRat : manRong).matches ? 'ben' : 'duoi'; if (c.hidden) return;
  const maToi = V.pha === 'ngay' && !V.hq.ai[V.toi].song || V.nd && V.pha !== 'ket' && !V.nd.song[V.toi], soiToi = V.pha === 'ndem' && V.nd.viec?.vai === 'soi', o = $('chu'); o.disabled = !!V.biCam; o.placeholder = V.biCam ? 'Pháp Sư Câm: hôm nay bạn không được nói' : maToi ? 'Chỉ người đã chết đọc được' : soiToi ? 'Chỉ bầy Sói đọc được' : 'Nhắn cho cả bàn';
  const nhan = x => { const y = V.nguoi[x.i]; return ['ban', 'nban'].includes(V.pha) && y?.the && y.ten === x.ten ? ` <small class="nhanla ${mau(y.the)}">${ten(y.the)}</small>` : ''; };
  const h = V.chat.map(x => `<p class="${x.i === V.toi ? 'toi2' : ''}${x.ma ? ' hon' : x.soi ? ' bay' : ''}"><b>${esc(x.ten)}</b>${nhan(x)}<b>:</b> ${esc(x.chu)}</p>`).join('') || `<p class="nho">${maToi ? 'Người chết nói với nhau ở đây.' : soiToi ? 'Bàn với đồng bọn ở đây.' : ['ban', 'ngay', 'nban'].includes(V.pha) ? 'Ai là Sói? Nhắn câu đầu tiên đi.' : 'Chưa ai nhắn gì.'}</p>`, t = $('tin');
  // Đang đọc tin cũ thì không giật xuống cuối, chỉ báo có tin mới.
  if (t._h !== h) { const cuoi = dinh, soMoi = V.chat.length > (t._n || 0), cuaToi = soMoi && V.chat.at(-1).i === V.toi; t.innerHTML = h; t._h = h; t._n = V.chat.length; if (cuoi || cuaToi) xuongCuoi(); else if (soMoi) $('tinmoi').hidden = false; }
}
function nhip() {
  if (!V) return; const con = V.han ? V.han - nay() : 0; nhacLuot(con);
  if ($('gio')) { $('gio').textContent = dongHo(con); if (['ban', 'nban'].includes(V.pha) && con < 60500 && con > 58000 && nhac1 !== V.tu) { nhac1 = V.tu; if (con < 60000 && V.han - V.tu > 61000) noi('motphut'); } }
  if ($('vach')) { const dau = V.pha === 'phieu' || V.pha === 'nphieu' ? V.tu + V.d321 : V.tu; $('vach').style.transform = `scaleX(${Math.max(0, Math.min(1, con / (V.han - dau)))})`; }
  if ($('so3')) { const g = (nay() - V.tu) / V.d321 * 7; $('so3').textContent = g < 1.7 ? '' : g < 3.2 ? '3' : g < 4.8 ? '2' : g < 6.2 ? '1' : 'Chỉ!'; } // khớp từng từ trong phieu.mp3
  if ((V.pha === 'phieu' && dem3 || V.pha === 'nphieu' && $('so3')) && nay() >= V.tu + V.d321) ve();
}
setInterval(nhip, 250);

// ---------- Bấm ----------
const luuTen = () => { const t = $('tenToi').value.trim(); if (!t) { bao('Nhập tên của bạn trước nhé.'); $('tenToi').focus(); return false; } kho.ghi(HO + '-ten', t); return true; };
const LAM = {
  ...hq.LAM, ...nd.LAM,
  tao: () => luuTen() && taoPhong(), vao: () => luuTen() && vaoPhong(maLink()),
  vaoma: () => { const m = $('maPhong').value.trim().toUpperCase(); if (!/^[A-Z]{4}$/.test(m)) return bao('Mã phòng gồm 4 chữ cái.'); if (luuTen()) vaoPhong(m); },
  cachchoi() { const d = $('xemla'), [t, viec, thang] = CACHCHOI[V.mode]; d.innerHTML = `<div class="cach"><h2>${t}</h2><ol>${viec.map(x => `<li>${x}</li>`).join('')}</ol><p>${thang}</p></div><button>Đã hiểu</button>`; if (!d.open) d.showModal(); d.scrollTop = 0; },
  qr() { const d = $('xemla'); d.innerHTML = `<div class="qr">${QR.svg(linkPhong())}</div><p>Mở máy ảnh, đưa vào mã này là vào phòng <b>${V.ma}</b>.</p><button>Đóng</button>`; if (!d.open) d.showModal(); },
  async moi() { const url = linkPhong(); try { if (navigator.share) await navigator.share({ title: 'Ma Sói', text: `Vào chơi Ma Sói, phòng ${V.ma}`, url }); else { await navigator.clipboard.writeText(url); bao('Đã chép link mời.'); } } catch (e) { if (e.name !== 'AbortError') bao(url); } },
  xa: d => { xa = d.x === '1'; kho.ghi(HO + '-xa', d.x); loaTay = null; gui({ t: 'xa', xa }); },
  loa: () => { loaTay = !laLoa(); if (!loaTay) loi.pause(); chinhNen(); dauTrang(); if (V) tieng(); },
  nhac: () => { coNhac = !coNhac; kho.ghi(HO + '-nhac', coNhac ? '1' : '0'); chinhNen(); ve(); },
  amnho: () => { coAm = !coAm; kho.ghi(HO + '-am', coAm ? '1' : '0'); keu('chon'); ve(); },
  duoi: d => gui({ t: 'moi', id: d.x }), may: () => gui({ t: 'may' }), batdau: () => gui({ t: 'batdau' }), roi: () => gui({ t: 'roi' }),
  vai: (d, b) => { vaiXem = d.x; if (laChu()) gui({ t: 'cau', vai: d.x, d: b.getAttribute('aria-pressed') === 'true' ? -1 : 1 }); toLuoi(); }, goiy: () => gui({ t: 'cau', goiY: true }), phut: d => gui({ t: 'cau', phut: +d.x }),
  san: () => gui({ t: 'san' }), epdem: () => gui({ t: 'epdem' }), tiep: () => gui({ t: 'tiep' }), them: () => gui({ t: 'them' }), 
  mothe: () => { moThe = !moThe; ve(); },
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
