// Tiếng ngắn: bấm nút, lá bài, tới lượt. Khác lời dẫn và nhạc (thẻ audio trong game.js), phần này dùng Web Audio để kêu ngay lúc chạm.
// Mỗi máy tự kêu cho mình. duoc(): lúc này máy này có được kêu không (ban đêm ngồi chung bàn thì im, vì tiếng bấm làm lộ vai).
const taoAm = ({ duoc, bat }) => {
  const TEN = 'bam chon chinh tin loi lat rut danh bo chia do xanh tim dem vang hu chet toiluot tic luotban'.split(' '), kho = {}; let ctx = null, ra = null;
  async function nap() { for (const t of TEN) if (!kho[t]) try { const r = await fetch(`tieng/${t === 'luotban' ? '' : 'nho/'}${t}.mp3`); if (r.ok) kho[t] = await ctx.decodeAudioData(await r.arrayBuffer()); } catch { return; } }
  // Gọi ở cú chạm đầu tiên. iPhone gạt nút im lặng thì Web Audio bị tắt tiếng, trừ khi trang xin kiểu "playback".
  function mo() {
    if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
    ctx = new C({ latencyHint: 'interactive' }); ra = ctx.createDynamicsCompressor(); ra.connect(ctx.destination); ctx.resume().catch(() => {}); nap();
  }
  addEventListener('visibilitychange', () => { if (!document.hidden && ctx) { ctx.resume().catch(() => {}); nap(); } });
  const nhatKy = []; // vài tiếng gần nhất, để bài thử biết đã kêu gì
  // to: 1 là độ to gốc; tre: chờ bao nhiêu mili giây; cao: đổi cao độ; luon: kêu cả khi người chơi tắt tiếng nhỏ (chuông tới lượt).
  function keu(t, { to = 1, tre = 0, cao = 1, luon = false } = {}) {
    if (!luon && !bat() || !duoc() || document.hidden && !luon) return; nhatKy.push(t); if (nhatKy.length > 60) nhatKy.shift();
    if (!ctx || !kho[t] || ctx.state !== 'running') return;
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = kho[t]; s.playbackRate.value = cao; g.gain.value = to; s.connect(g).connect(ra); s.start(ctx.currentTime + tre / 1000);
  }
  return { mo, keu, nhatKy };
};
