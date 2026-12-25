// iPhone chỉ phát video và nhạc khi máy chủ trả được từng đoạn (Range), mà kho file tĩnh của Cloudflare luôn trả cả file. Hàm này cắt đoạn giúp.
export async function traDoan(req, lay) {
  const xin = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range') || ''), h0 = new Headers(req.headers); h0.delete('Range');
  const r = await lay(new Request(req.url, { method: req.method, headers: h0 })), h = new Headers(r.headers); h.set('Accept-Ranges', 'bytes');
  if (req.method !== 'GET' || r.status !== 200 || !xin || (!xin[1] && !xin[2])) return new Response(r.body, { status: r.status, headers: h });
  const d = await r.arrayBuffer(), n = d.byteLength, tu = xin[1] ? +xin[1] : Math.max(0, n - +xin[2]), den = xin[1] && xin[2] ? Math.min(+xin[2], n - 1) : n - 1;
  h.delete('Content-Length');
  if (tu > den) { h.set('Content-Range', `bytes */${n}`); return new Response(null, { status: 416, headers: h }); }
  h.set('Content-Range', `bytes ${tu}-${den}/${n}`); return new Response(d.slice(tu, den + 1), { status: 206, headers: h });
}
