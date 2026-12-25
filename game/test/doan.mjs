import assert from 'node:assert/strict';
import { traDoan } from '../doan.mjs';
const d = Uint8Array.from({ length: 1000 }, (_, i) => i % 251), lay = async () => new Response(d, { headers: { 'Content-Type': 'video/mp4' } });
const xin = async (r, status, dai, cr) => { const x = await traDoan(new Request('http://x/a.mp4', { headers: r ? { Range: r } : {} }), lay), b = new Uint8Array(await x.arrayBuffer()); assert.equal(x.status, status, r); assert.equal(x.headers.get('Accept-Ranges'), 'bytes'); if (dai !== undefined) assert.equal(b.length, dai, r); if (cr) assert.equal(x.headers.get('Content-Range'), cr); return b; };
await xin(null, 200, 1000); await xin('bytes=0-1', 206, 2, 'bytes 0-1/1000'); assert.equal((await xin('bytes=300-', 206, 700, 'bytes 300-999/1000'))[0], 300 % 251);
await xin('bytes=-10', 206, 10, 'bytes 990-999/1000'); await xin('bytes=990-5000', 206, 10, 'bytes 990-999/1000'); await xin('bytes=1000-', 416, 0, 'bytes */1000'); await xin('bytes=-', 200, 1000);
console.log('Đạt: trả từng đoạn file');
