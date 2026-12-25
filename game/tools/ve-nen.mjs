// Vẽ sẵn các lớp nền của landing page từ public/ve.js ra ../landing/anh/nen/*.webp và nen.js: node tools/ve-nen.mjs <thư mục tạm>
// Bộ d cho màn ngang (chỉ giữ dải giữa cảnh), bộ m cho màn dọc. Khung trong nen.js tính theo bề ngang cảnh: [x, y, rộng, cao].
import fs from 'node:fs';
import { trang, dong } from '../test/dienthoai.mjs';
const c = await trang(1), ra = new URL('../../landing/anh/nen/', import.meta.url), kho = {}; fs.mkdirSync(ra, { recursive: true });
await c.js(`window.CON=Ve.dung.nuaSoi(Ve.dung.SOI.con,'fill="'+Ve.M.den+'"');if(!Ve.canh.mat().includes(CON))throw new Error('không thấy con ngươi');window.lam=async(phan,[X,Y,R,C],px)=>{
  const k=document.createElement('canvas'),x=k.getContext('2d',{willReadFrequently:true});k.width=Math.round(R*px);k.height=Math.round(C*px);
  for(const [ten,thu,[a,b,r,d],mo] of phan){const i=new Image();i.src=anhSvg(ten==='mat'?Ve.canh.mat().replace(CON,''):ten==='con'?Ve.canh.mat().replace(/(<\\/defs>).*/s,'$1<g transform="translate(320 330) scale(1.32)">'+CON+'</g></svg>'):thu===null?Ve.canh[ten]():Ve.canh[ten](thu));await i.decode();x.globalAlpha=mo;x.drawImage(i,(a-X)*px,(b-Y)*px,r*px,d*px)}
  const D=x.getImageData(0,0,k.width,k.height).data;let l=k.width,t=k.height,p=0,q=0;for(let j=0;j<k.height;j++)for(let i=0;i<k.width;i++)if(D[(j*k.width+i)*4+3]>3){if(i<l)l=i;if(i>p)p=i;if(j<t)t=j;if(j>q)q=j}
  if(p<l)return null;const w=p-l+1,h=q-t+1,z=document.createElement('canvas');z.width=w;z.height=h;z.getContext('2d').drawImage(k,-l,-t);
  return [z.toDataURL('image/webp',.82).split(',')[1],[X+l/px,Y+t/px,w/px,h/px].map(v=>+v.toFixed(4))]}`);
const F = [0, 0, 1, 16 / 9], T = [.11, .0711, .78, .78], So = [.06, .4444, .88, .88], s = (y, m) => ['suong', null, [-.28, y, 1.56, .468], m];
const LOP = { chieu: [['chieu', null, F, 1]], dem: [['dem', null, F, 1]], sang: [['sang', null, F, 1]], trang: [['trang', null, T, 1]], nui: [['nui', null, F, 1], s(.8356, 1)], soi: [['soi', null, So, 1]], mat: [['mat', null, So, 1]], con: [['con', null, So, 1]],
  rung: [['rung', null, F, 1], s(1.2089, .8), ['lang', null, F, 1]], ...Object.fromEntries([3, 1, 4, 0, 2].map((n, i) => ['den' + i, [['den', n, F, 1]]])), trai: [['trai', null, F, 1]], phai: [['phai', null, F, 1]] };
let nang = {};
for (const [bo, px, cat] of [['d', 1600, [0, 4 / 9, 1, 8 / 9]], ['m', 1000, F]]) {
  kho[bo] = {}; nang[bo] = 0;
  for (const [ten, phan] of Object.entries(LOP)) {
    const r = await c.js(`lam(${JSON.stringify(phan)},${JSON.stringify(ten === 'trang' ? T : ['soi', 'mat', 'con'].includes(ten) ? So : cat)},${px})`); if (!r) continue;
    const b = Buffer.from(r[0], 'base64'); fs.writeFileSync(new URL(`${bo}-${ten}.webp`, ra), b); kho[bo][ten] = r[1]; nang[bo] += b.length;
  }
}
fs.writeFileSync(new URL('nen.js', ra), 'const HOPNEN = ' + JSON.stringify(kho) + ';\n'); console.log('KB:', JSON.stringify(Object.fromEntries(Object.entries(nang).map(([k, v]) => [k, Math.round(v / 1024)]))));
dong(); process.exit();
