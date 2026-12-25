// Link cũ ma-soi-tu-tap: chuyển sang wolf-hour, giữ nguyên đường dẫn. Mã phòng nằm sau dấu # nên trình duyệt tự mang theo.
import { DurableObject } from 'cloudflare:workers';
export default { fetch(req) { const u = new URL(req.url); u.host = 'wolf-hour.anhtupham17-work.workers.dev'; return Response.redirect(u, 302); } };
export class Room extends DurableObject {} // giữ lớp cũ để Cloudflare không xóa dữ liệu phòng đã lưu
