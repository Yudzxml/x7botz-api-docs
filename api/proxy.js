// Endpoint proxy situs dokumentasi: /api/proxy?url=<URL target ter-encode>
//
// Halaman menyisipkan request ber-Base URL http:// ke sini secara otomatis
// (requestInterceptor di index.html) supaya tidak diblokir browser sebagai
// mixed content dan bebas CORS. Base URL ber-https:// tidak lewat sini.
// Generic & untuk publik: target diambil dari query ?url=, jadi cocok untuk
// bot siapa pun, bukan hanya satu host.
//
// Catatan: endpoint ini hanya hidup di Vercel (folder api/ = serverless
// function). Bila halaman di-hosting statis murni (mis. GitHub Pages), Base
// URL wajib https:// atau pakai proxy milikmu sendiri.

const BLOCKED_HOST = [
  /^localhost$/i, /\.localhost$/i, /\.local$/i, /\.internal$/i,
  /^127\./, /^10\./, /^192\.168\./, /^169\.254\./, /^0\./,
  /^172\.(1[6-9]|2\d|3[01])\./, /^\[::1\]$/, /^\[fd/i, /^\[fe80/i,
];

const ALLOW_REQ_HEADERS = ['content-type', 'x-api-key', 'authorization', 'accept'];

function json(res, status, payload) {
  res.status(status);
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(payload));
}

function blockedHost(hostname) {
  return BLOCKED_HOST.some((rx) => rx.test(String(hostname)));
}

module.exports.config = { api: { bodyParser: false } };

module.exports = async (req, res) => {
  // CORS untuk halaman statis yang di-hosting di domain mana pun
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,PATCH,HEAD,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-API-Key, Authorization, Accept');
  if (req.method === 'OPTIONS') {
    res.status(204);
    return res.end();
  }

  const target = req.query && req.query.url;
  if (!target || !/^https?:\/\//i.test(String(target))) {
    return json(res, 400, {
      success: false,
      message: 'Query ?url= wajib berisi URL target ter-encode, contoh: /api/proxy?url=http%3A%2F%2Fdomain-bot%3A25000%2Fapi%2Fping',
      code: 'MISSING_TARGET',
    });
  }

  let parsed;
  try {
    parsed = new URL(String(target));
  } catch (e) {
    return json(res, 400, { success: false, message: 'URL target tidak valid.', code: 'INVALID_TARGET' });
  }

  if (blockedHost(parsed.hostname)) {
    return json(res, 403, {
      success: false,
      message: 'Target internal/localhost tidak boleh diproxy dari server publik.',
      code: 'FORBIDDEN_TARGET',
    });
  }

  // Teruskan method, header yang di-allowlist, dan body apa adanya
  const headers = {};
  for (const name of ALLOW_REQ_HEADERS) {
    const v = req.headers[name];
    if (v) headers[name] = Array.isArray(v) ? v.join(',') : v;
  }

  let body;
  if (['POST', 'PUT', 'PATCH', 'DELETE'].indexOf(req.method.toUpperCase()) >= 0) {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    if (chunks.length) body = Buffer.concat(chunks);
  }

  try {
    const upstream = await fetch(parsed.toString(), {
      method: req.method,
      headers,
      body,
      redirect: 'follow',
    });
    const buf = Buffer.from(await upstream.arrayBuffer());
    res.status(upstream.status);
    const ct = upstream.headers.get('content-type');
    if (ct) res.setHeader('Content-Type', ct);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Expose-Headers', 'Content-Type, X-API-Key, WWW-Authenticate');
    return res.end(buf);
  } catch (err) {
    return json(res, 502, {
      success: false,
      message: 'Gagal menghubungi server target — cek Base URL / port, lalu coba lagi.',
      code: 'UPSTREAM_UNREACHABLE',
    });
  }
};
