// Nối chủ trò với đường truyền. Bản trên máy (server.mjs) và bản Cloudflare (worker.js) dùng chung lớp này.
import * as P from './phong.mjs';

export const rng = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
export const MA = /^[A-Z]{4}$/;

// ---------- Nhật ký lỗi ----------
// Chỉ ghi lỗi gì, ở dòng nào, phòng đang chơi tới đâu. Không ghi mã phòng, tên, vai, tin nhắn hay nội dung người chơi gửi.
let phutLoi = 0, soLoi = 0;
export function ghiLoi(viec, e, p, raw) {
  const phut = Math.floor(Date.now() / 60000); if (phut !== phutLoi) { phutLoi = phut; soLoi = 0; }
  if (++soLoi > 20) return; // một lỗi lặp lại liên tục thì hai mươi dòng mỗi phút là đủ biết
  const dong = String(e?.stack || '').split('\n').filter(x => /^\s*at /.test(x)).slice(0, 5).map(x => x.trim().replace(/\(?(?:file|https?):\/\/\S*\//, '('));
  console.error(JSON.stringify({ viec, loi: e?.name || 'Error', chu: String(e?.message ?? e).slice(0, 160), dong, tin: typeof raw === 'string' ? /^\{"t":"([a-z]{1,12})"/i.exec(raw)?.[1] : undefined, ban: P.BAN, mode: p?.mode, pha: p?.pha, nguoi: p?.nguoi?.length, may: p?.nguoi?.filter?.(x => x?.may).length }));
}
// Chạy một việc; hỏng thì ghi lại rồi thôi, để một tin lỗi không kéo cả phòng theo.
export async function giu(viec, lam, p, raw) { try { return await lam(); } catch (e) { ghiLoi(viec, e, p?.(), raw); } }

// moiTruong: { ma, ds(): các kết nối {tk, gui, dong}, luu(p), hen(luc), xoa() }
export class Chay {
  constructor(p, moiTruong) { this.p = p; this.mt = moiTruong; }
  // Máy chủ vừa khởi động lại: ai không còn đường truyền thì tính là rớt mạng, không thì cả bàn ngồi chờ người đã đi mất.
  kiemLai() { if (!this.p) return; P.nangCap(this.p); const co = new Set(this.mt.ds().map(k => k.tk)), now = Date.now(); for (const x of this.p.nguoi) if (!x.may && !x.mat && !co.has(x.tk)) P.matMang(this.p, x.tk, now); }
  async nhan(c, raw) {
    if (typeof raw !== 'string' || raw.length > (raw.startsWith('{"t":"tin"') ? 12000 : 1200)) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== 'object') return;
    const now = Date.now(), loi = ma => c.gui(JSON.stringify({ t: 'loi', ma }));
    if (this.p && P.hen(this.p) <= now && this.gio(now)) await this.xong(); // vừa có việc tới giờ thì cả bàn phải biết trước
    if (m.t === 'vao') {
      if (typeof m.tk !== 'string' || !/^[a-f0-9]{32}$/.test(m.tk)) return loi('sai');
      if (!this.p) { if (!m.tao) return loi('khongco'); this.p = P.tao(this.mt.ma, now); }
      else if (m.tao && !this.p.nguoi.some(x => x.tk === m.tk)) return loi('trung');
      const i = P.vao(this.p, m, now);
      if (typeof i === 'string') { if (i !== 'bimoi') c.tk = 'cho'; return loi(i); }
      for (const k of this.mt.ds()) if (k !== c && k.tk === m.tk) { k.tk = null; k.dong(4002, 'thay'); }
      c.tk = m.tk; this.p.cham = now;
      return this.xong();
    }
    if (!this.p || !c.tk || c.tk === 'cho') return;
    if (m.t === 'goi' && m.s) { let ds = null; try { ds = await this.mt.ice?.(); } catch {} c.gui(JSON.stringify({ t: 'ice', ds })); if (!this.p || !c.tk) return; }
    const i = this.p.nguoi.findIndex(x => x.tk === c.tk); if (i < 0) return;
    if (m.t === 'tin') return this.chuyen(i, m);
    const ai = P.nhan(this.p, i, m, now, rng);
    if (m.t === 'roi' && ai) { c.gui('{"t":"daroi"}'); c.tk = null; }
    if (ai) await this.xong(ai === 'toi' ? c.tk : null);
  }
  // Lời hẹn nối cuộc gọi: chỉ chuyển giữa hai người đang trong cuộc gọi, không lưu lại.
  chuyen(i, m) {
    const p = this.p, a = p.nguoi[i], j = p.nguoi.findIndex(x => x.id === m.den), b = p.nguoi[j];
    if (j < 0 || j === i || !P.trongGoi(p, i) || !P.trongGoi(p, j) || m.s !== a.goi || m.cua !== b.goi) return;
    const sd = m.sd && ['offer', 'answer'].includes(m.sd.type) && typeof m.sd.sdp === 'string' ? { type: m.sd.type, sdp: m.sd.sdp } : null; if (!sd && !m.xin) return;
    const s = JSON.stringify({ t: 'tin', tu: a.id, s: a.goi, cua: b.goi, ...(Number.isInteger(m.n) ? { n: m.n } : {}), ...(sd ? { sd } : { xin: 1 }) });
    for (const k of this.mt.ds()) if (k.tk === b.tk) k.gui(s);
  }
  async roi(c) {
    const tk = c.tk; c.tk = null;
    if (!this.p || !tk || tk === 'cho' || this.mt.ds().some(k => k !== c && k.tk === tk)) return;
    P.matMang(this.p, tk, Date.now()); await this.xong();
  }
  gio(now) { if (P.tick(this.p, now, rng) === 'xoa') { for (const k of this.mt.ds()) k.dong(4003, 'het'); this.p = null; this.mt.xoa(); return false; } return true; }
  async tick() { if (!this.p) return; const now = Date.now(); if (P.hen(this.p) > now) return this.mt.hen(P.hen(this.p)); if (this.gio(now)) await this.xong(); }
  // Trong đêm, việc của ai chỉ gửi lại cho người đó, để máy khác không biết có người vừa bấm.
  async xong(tk = null) {
    const now = Date.now(), p = this.p;
    if (P.hen(p) <= now) { if (!this.gio(now)) return; tk = null; }
    for (const k of this.mt.ds()) {
      if (!k.tk) continue;
      if (k.tk === 'cho') { if (p.pha === 'cho') { k.tk = null; k.gui('{"t":"moivao"}'); } continue; }
      if (tk && k.tk !== tk) continue;
      const i = p.nguoi.findIndex(x => x.tk === k.tk);
      if (i < 0) { k.tk = null; k.gui('{"t":"daroi"}'); } else k.gui(JSON.stringify(P.xem(p, i, now)));
    }
    this.mt.hen(P.hen(p)); await this.mt.luu(p);
  }
}
