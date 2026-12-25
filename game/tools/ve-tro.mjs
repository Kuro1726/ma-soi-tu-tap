// Vẽ con trỏ chuột của landing page ra ../landing/anh/tro-*.png (32px và bản nét gấp đôi): node tools/ve-tro.mjs <thư mục tạm>
import fs from 'node:fs';
import { trang, dong } from '../test/dienthoai.mjs';
const V = 'stroke="#071312" stroke-linejoin="round" stroke-linecap="round"';
const ngon = (x, y, g, r = 3) => `<g transform="translate(${x} ${y}) rotate(${g})"><path d="M-1.7-3.2L0-8.4 1.7-3.2z" fill="#e8513a" ${V} stroke-width="1.3"/><ellipse rx="${r}" ry="4.1" fill="#f4f0d8" ${V} stroke-width="1.5"/></g>`;
const HINH = {
  nanh: `<path d="M2.5 2.5C15 3.5 25 10 28.5 21.5L18.5 28.5C17 18.5 11 9.5 2.5 2.5z" fill="#f4f0d8" ${V} stroke-width="2"/><path d="M4.6 4.2C13.5 11.5 18 19 19.4 26.6L22.6 24.4C20.5 16 14 8.6 4.6 4.2z" fill="#c9c3a0"/><path d="M28.5 21.5C29.6 25 29.4 27 28.6 29.6 25.4 30.4 21.6 30.2 18.9 29.2L18.5 28.5C20.6 24.6 24 22.2 28.5 21.5z" fill="#e8513a" ${V} stroke-width="2"/>`,
  chan: `${ngon(6.2, 15.5, -28)}${ngon(12.4, 10.6, -8)}${ngon(19.6, 10.6, 8)}${ngon(25.8, 15.5, 28)}<path d="M16 15.6C20.4 15.6 24.6 21 24.6 25 24.6 28.4 21.6 29.4 19 28.4 17 27.6 15 27.6 13 28.4 10.4 29.4 7.4 28.4 7.4 25 7.4 21 11.6 15.6 16 15.6z" fill="#f4f0d8" ${V} stroke-width="1.8"/><path d="M11 23.4C12 20.4 14 18.4 16 18.4" fill="none" stroke="#c9c3a0" stroke-width="1.5" stroke-linecap="round"/>`,
  nham: `<circle cx="16" cy="16" r="14" fill="#eef2d6" ${V} stroke-width="2"/><path d="M6.5 14.5Q16 22.5 25.5 14.5M9.4 17.6L7.4 20.6M13.4 19.4L12.4 22.9M18.6 19.4L19.6 22.9M22.6 17.6L24.6 20.6" fill="none" stroke="#0c2422" stroke-width="2" stroke-linecap="round"/>`,
  mo: `<circle cx="16" cy="16" r="14.6" fill="#071312"/><circle cx="16" cy="16" r="12.8" fill="#0f2f2b" stroke="#eef2d6" stroke-width="1.8"/><path d="M5 16Q16 5.4 27 16 16 26.6 5 16z" fill="#f4f0d8" ${V} stroke-width="1.4"/><circle cx="16" cy="16" r="5.4" fill="#e8513a"/><ellipse cx="16" cy="16" rx="1.7" ry="4.8" fill="#071312"/><circle cx="18" cy="13.6" r="1.1" fill="#fff"/>`
};
const c = await trang(1);
for (const [ten, h] of Object.entries(HINH)) for (const k of [1, 2]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${32 * k}" height="${32 * k}" viewBox="0 0 32 32">${h}</svg>`;
  const b = await c.js(`new Promise((r,x)=>{const i=new Image();i.onerror=()=>x(new Error('hỏng'));i.onload=()=>{const c=document.createElement('canvas');c.width=c.height=${32 * k};c.getContext('2d').drawImage(i,0,0);r(c.toDataURL('image/png').split(',')[1])};i.src='data:image/svg+xml,'+encodeURIComponent(${JSON.stringify(svg)})})`);
  fs.writeFileSync(new URL(`../../landing/anh/tro-${ten}${k > 1 ? '-2x' : ''}.png`, import.meta.url), Buffer.from(b, 'base64'));
}
await c.g('Emulation.setDeviceMetricsOverride', { width: 760, height: 260, deviceScaleFactor: 1, mobile: false });
await c.js(`document.body.innerHTML=${JSON.stringify(`<div style="position:fixed;inset:0;z-index:9;display:grid;grid-template-columns:repeat(4,1fr);place-items:center;background:linear-gradient(90deg,#8f3f33,#3d7468,#0b1c1a)">${Object.values(HINH).map(h => `<svg width="150" viewBox="0 0 32 32">${h}</svg>`).join('')}${Object.values(HINH).map(h => `<svg width="32" viewBox="0 0 32 32">${h}</svg>`).join('')}</div>`)}`);
await c.chup('tro'); dong(); process.exit();
