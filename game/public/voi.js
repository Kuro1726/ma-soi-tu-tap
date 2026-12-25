// Nói chuyện bằng giọng cho người ở xa. Tiếng đi thẳng từ máy này sang máy kia (WebRTC), máy chủ chỉ chuyển lời hẹn nối.
// Ai được nói cho ai nghe là do máy chủ tính (V.noi). Máy người nói tự ngắt đường tiếng tới người không được nghe, nên bên kia không thể nghe lén.
function taoVoi({ gui, bao, khiDoi }) {
  const STUN = [{ urls: 'stun:stun.cloudflare.com:3478' }], TOI_THU = 5, may = new Map(); // id người chơi -> đường nối
  let V = null, s = null, daVao = false, mo = false, luong = null, ice = STUN, sanIce = false, dangXin = false, tai = null, do_ = null, loaKhoa = false;
  const track = () => { const t = luong?.getAudioTracks()[0]; return t?.readyState === 'live' ? t : null; };
  const toi = () => V?.nguoi[V.toi], duocNoi = () => !!V?.noi?.length, ten = id => V?.nguoi.find(x => x.id === id)?.ten || '';

  async function xinMic() {
    try { luong = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
    catch (e) { luong = null; bao(e.name === 'NotFoundError' ? 'Máy này không có mic. Bạn vẫn nghe được.' : 'Chưa cho phép dùng mic. Bạn vẫn nghe được, muốn nói thì bật mic trong cài đặt trình duyệt.'); return false; }
    const t = track(); t.onended = () => { if (luong && t === luong.getAudioTracks()[0]) { mo = false; apMic(); khiDoi(); } };
    try { tai ||= new (window.AudioContext || webkitAudioContext)(); tai.resume(); do_ = tai.createAnalyser(); do_.fftSize = 512; tai.createMediaStreamSource(luong).connect(do_); } catch { do_ = null; }
    return true;
  }
  async function bam() { // một nút: chưa vào thì vào, vào rồi thì bật tắt mic
    if (dangXin) return; dangXin = true;
    try {
      if (!s) {
        if (!navigator.mediaDevices?.getUserMedia || !window.RTCPeerConnection) return bao('Trình duyệt này không gọi được. Mở link bằng Chrome hoặc Safari nhé.');
        const cho = V?.ma; mo = await xinMic(); if (!V || V.ma !== cho) return dong();
        s = [...crypto.getRandomValues(new Uint8Array(4))].map(x => x.toString(16).padStart(2, '0')).join(''); daVao = false; sanIce = false; gui({ t: 'goi', s });
      } else if (mo) mo = false; else mo = !!track() || await xinMic();
      apMic(); khiDoi();
    } finally { dangXin = false; }
  }
  function dong() { const co = s; for (const id of [...may.keys()]) huy(id); for (const t of luong?.getTracks() || []) t.stop(); luong = null; do_ = null; s = null; daVao = mo = false; return co; }
  function roi() { if (dong()) gui({ t: 'goi', s: null }); khiDoi(); }
  function apMic() { const t = track(), nghe = new Set(V?.noi || []); if (t) t.enabled = mo && duocNoi(); for (const [id, c] of may) { const x = mo && nghe.has(id) ? t : null; if (c.tx && c.tx.sender.track !== x) c.tx.sender.replaceTrack(x).catch(() => {}); } }

  function huy(id) { const c = may.get(id); if (!c) return; may.delete(id); clearTimeout(c.hen); c.pc?.close(); if (c.loa) { c.loa.pause(); c.loa.srcObject = null; } }
  const chuNoi = c => s > c.s; // hai máy tự biết ai là người mở lời, khỏi hẹn nhau
  function moPc(id, c) {
    clearTimeout(c.hen); c.pc?.close(); const pc = c.pc = new RTCPeerConnection({ iceServers: ice }); c.tx = null; c.tt = 'dang';
    pc.ontrack = e => { c.loa ||= new Audio(); c.loa.srcObject = new MediaStream([e.track]); c.rx = e.receiver; c.loa.play().catch(() => { if (c.loa) loaKhoa = true; }); };
    pc.onconnectionstatechange = () => {
      if (c.pc !== pc) return; const k = pc.connectionState; clearTimeout(c.hen);
      if (k === 'connected') { c.tt = 'xong'; c.lan = 0; khiDoi(); } else if (k === 'failed') thuLai(id, c, 300); else thuLai(id, c, k === 'disconnected' ? 5000 : 15000);
    };
    thuLai(id, c, 15000); return pc;
  }
  function thuLai(id, c, cho) { clearTimeout(c.hen); c.hen = setTimeout(() => {
    if (may.get(id) !== c) return; if (toi()?.mat || V.nguoi.find(x => x.id === id)?.mat) return thuLai(id, c, 4000); // đang rớt mạng thì khoan
    if (++c.lan > TOI_THU) { c.tt = 'hong'; return khiDoi(); }
    if (chuNoi(c)) moLoi(id, c); else { gui({ t: 'tin', den: id, s, cua: c.s, xin: 1 }); thuLai(id, c, 15000); }
  }, cho); }
  // Gom đủ đường đi rồi mới gửi một tin, thay vì vài chục tin nhỏ.
  const gom = pc => new Promise(r => { if (pc.iceGatheringState === 'complete') return r(); const h = setTimeout(r, 2500), vong = JSON.stringify(ice).includes('turn:'); pc.addEventListener('icecandidate', e => { if (e.candidate?.type === (vong ? 'relay' : 'srflx')) setTimeout(r, 250); }); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(h); r(); } }); });
  async function moLoi(id, c) {
    const pc = moPc(id, c), n = c.n = (c.n || 0) + 1;
    try { c.tx = pc.addTransceiver('audio', { direction: 'sendrecv' }); apMic(); await pc.setLocalDescription(await pc.createOffer()); await gom(pc); if (c.pc === pc && s) gui({ t: 'tin', den: id, s, cua: c.s, n, sd: { type: 'offer', sdp: pc.localDescription.sdp } }); } catch { if (c.pc === pc) thuLai(id, c, 1500); }
  }
  async function tin(m) {
    if (!s || m.cua !== s) return; const nguoi = V?.nguoi.find(x => x.id === m.tu); if (!nguoi || nguoi.goi !== m.s) return;
    let c = may.get(m.tu); if (!c || c.s !== m.s) { huy(m.tu); may.set(m.tu, c = { s: m.s, lan: 0, tt: 'dang' }); }
    try {
      if (m.xin) { if (chuNoi(c)) moLoi(m.tu, c); }
      else if (m.sd?.type === 'offer' && !chuNoi(c)) {
        const pc = moPc(m.tu, c); await pc.setRemoteDescription(m.sd); c.tx = pc.getTransceivers()[0]; c.tx.direction = 'sendrecv'; apMic();
        await pc.setLocalDescription(await pc.createAnswer()); await gom(pc); if (c.pc === pc && s) gui({ t: 'tin', den: m.tu, s, cua: c.s, n: m.n, sd: { type: 'answer', sdp: pc.localDescription.sdp } });
      } else if (m.sd?.type === 'answer' && chuNoi(c) && m.n === c.n && c.pc.signalingState === 'have-local-offer') await c.pc.setRemoteDescription(m.sd);
    } catch { if (may.get(m.tu) === c) thuLai(m.tu, c, 1500); }
  }
  function nhanIce(ds) { ice = Array.isArray(ds) && ds.length ? ds : STUN; sanIce = true; if (V) capNhat(V); }
  function capNhat(v) {
    V = v; if (!V) { dong(); return; } if (!s) return;
    if (toi().goi !== s) { if (daVao) { dong(); khiDoi(); } return; }
    daVao = true; if (!sanIce) return;
    const co = new Map(V.nguoi.filter((x, j) => j !== V.toi && x.goi).map(x => [x.id, x.goi]));
    for (const [id, c] of [...may]) if (co.get(id) !== c.s) huy(id);
    for (const [id, k] of co) if (!may.has(id)) { const c = { s: k, lan: 0, tt: 'dang' }; may.set(id, c); if (chuNoi(c)) moLoi(id, c); else thuLai(id, c, 9000); }
    apMic();
  }
  // Ai đang nói: đo độ to của tiếng, không gửi gì thêm lên mạng.
  const lucNoi = new Map(), mau = new Uint8Array(512);
  function dangNoi() {
    const now = performance.now(); if (!s) return [];
    if (mo && duocNoi() && do_) { do_.getByteTimeDomainData(mau); let to = 0; for (const x of mau) to = Math.max(to, Math.abs(x - 128)); if (to > 9) lucNoi.set(toi().id, now); }
    for (const [id, c] of may) { const n = c.rx?.getSynchronizationSources?.()[0]; if (n && n.audioLevel > .02 && performance.timeOrigin + now - n.timestamp < 600) lucNoi.set(id, now); }
    return V.nguoi.filter(x => now - (lucNoi.get(x.id) || -1e9) < 700 && (x.id === toi().id || may.has(x.id))).map(x => x.id);
  }
  addEventListener('click', () => { tai?.resume?.(); if (!loaKhoa) return; loaKhoa = false; for (const c of may.values()) c.loa?.play().catch(() => { loaKhoa = true; }); }, true);
  return { bam, roi, dong, tin, nhanIce, capNhat, dangNoi, ten, get s() { return s; }, get mo() { return mo; }, get trong() { return !!s; }, duocNoi, get may() { return may; },
    ds: () => (V?.nguoi || []).filter(x => x.goi).map(x => ({ id: x.id, ten: x.ten, tt: x.id === toi().id ? 'toi' : s ? may.get(x.id)?.tt || 'dang' : '' })) };
}
