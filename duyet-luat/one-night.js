// Luật One Night bộ cơ bản: chia bài, chạy đêm, bỏ phiếu, xét thắng.
// Không đụng tới giao diện, để trang duyệt luật và game sau này dùng chung.
const OneNight = (() => {
  const VAI = {
    nhanban: { ten: 'Kẻ Nhân Bản', phe: 'dan' },
    soi: { ten: 'Ma Sói', phe: 'soi' },
    theosoi: { ten: 'Kẻ Theo Sói', phe: 'soi' },
    hoikin: { ten: 'Hội Kín', phe: 'dan' },
    tientri: { ten: 'Tiên Tri', phe: 'dan' },
    trom: { ten: 'Kẻ Trộm', phe: 'dan' },
    gayroi: { ten: 'Kẻ Gây Rối', phe: 'dan' },
    say: { ten: 'Kẻ Say', phe: 'dan' },
    matngu: { ten: 'Người Mất Ngủ', phe: 'dan' },
    dan: { ten: 'Dân Làng', phe: 'dan' },
    thosan: { ten: 'Thợ Săn', phe: 'dan' },
    chandoi: { ten: 'Kẻ Chán Đời', phe: 'rieng' },
    // Bộ mở rộng Daybreak
    linhgac: { ten: 'Lính Gác', phe: 'dan' },
    soidau: { ten: 'Sói Đầu Đàn', phe: 'soi' },
    soitri: { ten: 'Sói Tiên Tri', phe: 'soi' },
    soingu: { ten: 'Sói Ngủ', phe: 'soi' },
    trituc: { ten: 'Tiên Tri Tập Sự', phe: 'dan' },
    dieutra: { ten: 'Thám Tử', phe: 'dan' },
    phepdoi: { ten: 'Phù Thủy', phe: 'dan' },
    khokhao: { ten: 'Kẻ Khờ', phe: 'dan' },
    vachmat: { ten: 'Người Vạch Mặt', phe: 'dan' },
    gackho: { ten: 'Người Gác Kho', phe: 'dan' },
    vesi: { ten: 'Vệ Sĩ', phe: 'dan' }
  };
  const DAYBREAK = ['linhgac', 'soidau', 'soitri', 'soingu', 'trituc', 'dieutra', 'phepdoi', 'khokhao', 'vachmat', 'gackho', 'vesi'];
  const SOI = ['soi', 'soidau', 'soitri', 'soingu'], laSoi = v => SOI.includes(v); // Kẻ Theo Sói cùng phe nhưng không phải Sói
  const ten = v => VAI[v].ten;

  // Bộ vai gợi ý: số lá luôn bằng số người cộng 3.
  // Tối đa 10 người theo quyết định của user. coNhanBan: thay một lá bằng Kẻ Nhân Bản.
  function boVai(n, coNhanBan = false) {
    const bo = boGoc(n);
    if (coNhanBan) bo[bo.includes('dan') ? bo.lastIndexOf('dan') : bo.indexOf('thosan')] = 'nhanban';
    return bo;
  }
  function boGoc(n) {
    if (n < 3 || n > 10) throw new Error('One Night chơi từ 3 đến 10 người');
    const goc = ['soi', 'soi', 'tientri', 'trom', 'gayroi'];
    if (n <= 5) return [...goc, ...Array(n - 2).fill('dan')];
    const bo = [...goc, 'theosoi', 'say', 'matngu'];
    if (n === 6) return [...bo, 'dan'];
    if (n === 7) return [...bo, 'dan', 'thosan'];
    bo.push('thosan', 'hoikin', 'hoikin');
    if (n >= 9) bo.push('chandoi');
    if (n >= 10) bo.push('dan');
    return bo;
  }

  // Bộ có Daybreak. Năm bộ đầu lấy từ mục "Fun Scenarios" của sách luật, it là số người ít nhất; đông hơn thì thêm vai theo THEM.
  // Bộ gợi ý mặc định không có Kẻ Nhân Bản: sách khuyên quen vai mới rồi hãy thêm. Kẻ Khờ không tự thêm vì Fandom khuyên bỏ khi quá 5 người, Gác Kho thì hợp nhóm đông.
  const KICHBAN = {
    rande: { ten: 'Chuyện răn đời', it: 4, bo: ['soi', 'soitri', 'tientri', 'trituc', 'vachmat', 'thosan', 'vesi'] },
    thongtin: { ten: 'Xã hội thông tin', it: 5, bo: ['soi', 'soitri', 'tientri', 'trituc', 'dieutra', 'phepdoi', 'matngu', 'vachmat'] },
    dailoan: { ten: 'Đại loạn', it: 5, bo: ['nhanban', 'soidau', 'soi', 'trom', 'phepdoi', 'gayroi', 'khokhao', 'gackho'] },
    bienhinh: { ten: 'Biến hình', it: 3, bo: ['nhanban', 'soidau', 'soitri', 'theosoi', 'trom', 'phepdoi'] },
    khongtin: { ten: 'Không tin ai', it: 3, bo: ['nhanban', 'soidau', 'soingu', 'trom', 'phepdoi', 'chandoi'] }
  };
  const THEM = ['vesi', 'theosoi', 'thosan', 'gackho', 'trom', 'chandoi', 'gayroi', 'matngu', 'tientri', 'dan', 'dan', 'dan'];
  function boDB(n, kb = null) {
    const k = KICHBAN[kb], bo = [...(k && n >= k.it ? k.bo : n === 3 ? ['soi', 'soitri', 'tientri', 'phepdoi', 'gayroi', 'vachmat'] : n === 4 ? KICHBAN.rande.bo : KICHBAN.thongtin.bo)];
    for (const v of THEM) if (bo.length < n + 3 && (v === 'dan' || !bo.includes(v))) bo.push(v);
    return bo;
  }

  function xao(a, rng) {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // Vai thật của một lá. Lá Nhân Bản mang theo vai đã chép, lá Thám Tử mang phe đã nhập. Bùa đổi vai thì đè lên cả lá.
  const BUA = { soi: 'Bùa Sói', dan: 'Bùa Dân', chandoi: 'Bùa Chán Đời', khong: 'Bùa Rỗng', cam: 'Bùa Câm', quay: 'Bùa Quay Mặt' };
  const vaiLa = la => ['soi', 'dan', 'chandoi'].includes(la.bua) ? la.bua : (la.vai === 'nhanban' || la.vai === 'dieutra') && la.chep ? la.chep : la.vai;

  function chia(vai, n, rng = Math.random, giuThuTu = false) {
    if (vai.length !== n + 3) throw new Error('Số lá phải bằng số người cộng 3');
    const la = (giuThuTu ? vai : xao(vai, rng)).map((v, id) => ({ id, vai: v }));
    if (vai.includes('soidau')) la.push({ id: n + 3, vai: 'soi' }); // lá Sói thứ tư ở giữa, để Sói Đầu Đàn đem đổi
    return { n, nguoi: la.slice(0, n), giua: la.slice(n), goc: la.slice(0, n).map(l => l.vai) };
  }

  // Chạy cả đêm với lựa chọn ngẫu nhiên. Trả về từng bước kèm ảnh chụp bàn.
  function chayDem(ban, tenNguoi, rng = Math.random) {
    const b = { ...ban, nguoi: ban.nguoi.map(l => ({ ...l })), giua: ban.giua.map(l => ({ ...l })) };
    const { n, goc } = b, buoc = [];
    const T = i => tenNguoi[i], chon = a => a[Math.floor(rng() * a.length)];
    const khac = (...bo) => [...Array(n).keys()].filter(i => !bo.includes(i));
    const chup = (vai, ai, chu, dung = [], giua = []) => buoc.push({
      vai, ai, chu, dung, giua, nguoi: b.nguoi.map(l => ({ ...l })), laGiua: b.giua.map(l => ({ ...l }))
    });
    const doi = (i, j) => { [b.nguoi[i], b.nguoi[j]] = [b.nguoi[j], b.nguoi[i]]; };
    const doiGiua = (i, k) => { [b.nguoi[i], b.giua[k]] = [b.giua[k], b.nguoi[i]]; };

    // Ban đêm tính theo lá lúc đầu, không theo lá đang nằm trước mặt.
    const nb = goc.indexOf('nhanban');
    let nbVai = null;
    const thuc = v => [...Array(n).keys()].filter(i => goc[i] === v || (i === nb && nbVai === v));
    const coTrongVan = v => b.nguoi.some(l => l.vai === v) || b.giua.some(l => l.vai === v);
    const vang = v => chup(v, [], `${ten(v)} nằm ở giữa bàn. App vẫn gọi và chờ đủ giờ để không ai đoán ra.`);

    const lam = {
      tientri(i) {
        if (rng() < .6) { const j = chon(khac(i)); return [`${T(i)} xem lá của ${T(j)}: ${ten(vaiLa(b.nguoi[j]))}.`, [j], []]; }
        const k = xao([0, 1, 2], rng).slice(0, 2);
        return [`${T(i)} xem hai lá giữa bàn: ${k.map(x => ten(vaiLa(b.giua[x]))).join(' và ')}.`, [], k];
      },
      trom(i) {
        const j = chon(khac(i)); doi(i, j);
        return [`${T(i)} đổi lá với ${T(j)} rồi xem lá mới: ${ten(vaiLa(b.nguoi[i]))}. ${T(j)} không biết mình bị đổi.`, [j], []];
      },
      gayroi(i) {
        const [x, y] = xao(khac(i), rng); doi(x, y);
        return [`${T(i)} tráo lá của ${T(x)} và ${T(y)}, không được xem.`, [x, y], []];
      },
      say(i) {
        const k = chon([0, 1, 2]); doiGiua(i, k);
        return [`${T(i)} đổi lá mình với một lá giữa bàn. ${T(i)} không biết lá mới là gì.`, [], [k]];
      }
    };

    chup(null, [], 'Mỗi người xem lá của mình. Ba lá thừa úp ở giữa.');

    if (coTrongVan('nhanban')) {
      if (nb < 0) vang('nhanban');
      else {
        const j = chon(khac(nb));
        nbVai = b.nguoi[j].vai;
        b.nguoi[nb].chep = nbVai;
        let chu = `${T(nb)} xem lá của ${T(j)} và trở thành ${ten(nbVai)}.`, dung = [j], giua = [];
        if (lam[nbVai]) { const r = lam[nbVai](nb); chu += ' Làm việc của vai đó ngay. ' + r[0]; dung = [j, ...r[1]]; giua = r[2]; }
        if (nbVai === 'theosoi') { dung = [j, ...thuc('soi')]; chu += ' Được biết ai là Sói.'; }
        chup('nhanban', [nb], chu, dung, giua);
      }
    }

    const soi = thuc('soi');
    if (!soi.length) vang('soi');
    else if (soi.length > 1) chup('soi', soi, `${soi.map(T).join(', ')} mở mắt và nhận ra nhau.`);
    else { const k = chon([0, 1, 2]); chup('soi', soi, `${T(soi[0])} là Sói duy nhất nên được xem một lá giữa bàn: ${ten(vaiLa(b.giua[k]))}.`, [], [k]); }

    if (coTrongVan('theosoi')) {
      const t = goc.indexOf('theosoi');
      if (t < 0) vang('theosoi');
      else chup('theosoi', [t], soi.length ? `${T(t)} thấy Sói là ${soi.map(T).join(', ')}. Sói không biết ${T(t)}.` : `${T(t)} không thấy Sói nào.`, soi);
    }
    if (coTrongVan('hoikin')) {
      const h = thuc('hoikin');
      if (!h.length) vang('hoikin');
      else chup('hoikin', h, h.length > 1 ? `${h.map(T).join(', ')} nhận ra nhau.` : `${T(h[0])} không thấy ai, nên biết lá Hội Kín kia ở giữa bàn.`);
    }
    for (const v of ['tientri', 'trom', 'gayroi', 'say']) {
      if (!coTrongVan(v)) continue;
      const i = goc.indexOf(v);
      if (i < 0) vang(v); else { const r = lam[v](i); chup(v, [i], r[0], r[1], r[2]); }
    }
    if (coTrongVan('matngu')) {
      const i = goc.indexOf('matngu');
      if (i < 0) vang('matngu');
      else chup('matngu', [i], `${T(i)} xem lại lá mình: ${ten(vaiLa(b.nguoi[i]))}.`);
      if (nbVai === 'matngu') chup('nhanban', [nb], `${T(nb)} (đã thành Người Mất Ngủ) xem lại lá mình: ${ten(vaiLa(b.nguoi[nb]))}.`);
    }
    return { ban: b, buoc };
  }

  // vai: vai cuối ván của từng người. phieu: chỉ vào ai, null là không chỉ.
  function xetThang(vai, phieu) {
    const n = vai.length, dem = Array(n).fill(0);
    // Người bị Vệ Sĩ chỉ thì không chết được; cái chỉ đó không tính là phiếu.
    const che = new Set(phieu.filter((p, i) => vai[i] === 'vesi' && p != null && p !== i));
    phieu.forEach((p, i) => { if (p != null && p !== i && vai[i] !== 'vesi') dem[p]++; });
    const max = Math.max(...dem.map((d, i) => che.has(i) ? 0 : d)), chet = new Set(), lyDo = [], keo = [];
    if (max > 1) dem.forEach((d, i) => d === max && !che.has(i) && chet.add(i));
    if ([...che].some(i => dem[i] > 1 && dem[i] >= max)) lyDo.push('Vệ Sĩ đã che người bị chỉ nhiều nhất.');
    if (max <= 1) lyDo.push(Math.max(...dem) > 1 ? 'Không ai khác có quá một phiếu nên không ai chết.' : 'Không ai có quá một phiếu nên không ai chết.');
    else if (chet.size > 1) lyDo.push('Bằng phiếu cao nhất nên cùng chết.');
    // Set chạy tới cả phần tử thêm trong lúc lặp, nên Thợ Săn kéo Thợ Săn vẫn đúng.
    for (const i of chet) {
      const p = phieu[i];
      if (vai[i] === 'thosan' && p != null && p !== i && !chet.has(p) && !che.has(p)) { chet.add(p); keo.push([i, p]); }
    }
    if (keo.length) lyDo.push('Thợ Săn chết nên kéo theo người mình chỉ.');

    const co = v => vai.includes(v), c = [...chet], thang = new Set();
    const chetVai = v => c.some(i => vai[i] === v), chetSoi = c.some(i => laSoi(vai[i]));
    const them = f => vai.forEach((v, i) => f(v) && thang.add(i));
    const phe = v => VAI[v].phe;
    let ketQua;
    if (vai.some(laSoi)) {
      if (chetSoi) { them(v => phe(v) === 'dan'); ketQua = 'Dân thắng'; lyDo.push('Ít nhất một Sói đã chết.'); }
      else if (chetVai('chandoi')) { ketQua = null; lyDo.push('Kẻ Chán Đời chết nên Sói không thắng.'); }
      else { them(v => phe(v) === 'soi'); ketQua = 'Sói thắng'; lyDo.push('Có Sói trong làng mà không Sói nào chết.'); }
    } else {
      lyDo.push('Không ai cầm lá Sói.');
      if (!c.length) { them(v => phe(v) === 'dan'); ketQua = 'Dân thắng'; }
      else if (co('theosoi') && c.some(i => vai[i] !== 'theosoi')) { them(v => v === 'theosoi'); ketQua = 'Kẻ Theo Sói thắng'; lyDo.push('Người khác đã chết thay.'); }
      else { ketQua = null; if (!chetVai('chandoi')) lyDo.push('Làng giết nhầm người.'); }
    }
    if (chetVai('chandoi')) {
      c.forEach(i => vai[i] === 'chandoi' && thang.add(i));
      ketQua = ketQua ? ketQua.replace(' thắng', ' và Kẻ Chán Đời cùng thắng') : 'Kẻ Chán Đời thắng';
    }
    return { dem, chet: c, keo, thang: [...thang], ketQua: ketQua || 'Không ai thắng', lyDo };
  }

  return { VAI, DAYBREAK, KICHBAN, BUA, laSoi, ten, boVai, boDB, chia, chayDem, xetThang, vaiLa };
})();
if (typeof module !== 'undefined') module.exports = OneNight;
