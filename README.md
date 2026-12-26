# X7BOTZ-MD REST API — Dokumentasi Interaktif

Halaman dokumentasi interaktif (Swagger UI) untuk **X7BOTZ-MD REST API v2.9.0** — OpenAPI 3.0.3,
statis tanpa backend, siap di-hosting di Vercel / GitHub Pages / hosting apa pun.

## Isi repo

| File | Keterangan |
| --- | --- |
| `index.html` | Halaman dokumentasi utama (spec OpenAPI di-embed, font Plus Jakarta Sans, ikon SVG, responsif) |
| `openapi.json` | Spesifikasi OpenAPI 3.0.3 versi JSON — dilayani di `<domain-situs>/openapi.json` |
| `openapi.yaml` | Spesifikasi OpenAPI 3.0.3 versi YAML |
| `api/proxy.js` | Endpoint proxy generik `/api/proxy?url=<URL target>` (serverless Vercel) |

## Fitur halaman

- **56 operasi / 42 endpoint** dalam 8 tag (Status, Jadibot, Sewabot, Premium, Expired, Plugins, Publik).
- **Base URL default `http://localhost:25000`** — tampil di panel atas dan bisa diganti manual oleh user (tersimpan di `localStorage`).
- **Auto-proxy untuk Base URL ber-`http://`**: saat halaman dibuka lewat `https://`, setiap request ke Base URL
  ber-`http://` (termasuk raw IP) otomatis dialihkan ke `/api/proxy?url=<URL asli>` di domain situs ini —
  bebas CORS dan tidak kena mixed content, dan bekerja untuk bot **siapa pun** (bukan hardcode satu host).
  Base URL ber-`https://` tetap dikirim langsung ke server bot.
- **Endpoint spec** `/openapi.json` dilayani dari domain situs dokumentasi (yang terlihat di address bar), bukan dari server bot.
- **X-API-Key** otomatis disisipkan ke header setiap request *Try it out*, disimpan hanya di browser kamu.
- Responsif: nyaman dibuka dari HP maupun desktop.

## Endpoint proxy `/api/proxy`

```
GET|POST|PUT|DELETE|PATCH  /api/proxy?url=<URL target ter-encode>
```

- Header `X-API-Key` / `Authorization` / `Content-Type` diteruskan ke target, body diteruskan apa adanya,
  status & content-type respons bot dikembalikan apa adanya.
- Generic untuk publik: target diambil dari query `?url=`, jadi cocok untuk bot siapa pun.
- Host internal (localhost, 127.x, 10.x, 192.168.x, 172.16–31.x, 169.254.x, dll) **diblokir** supaya
  endpoint publik ini tidak bisa dipakai untuk menembak jaringan internal (SSRF).
- Hidup hanya di Vercel (folder `api/` = serverless function). Bila halaman di-hosting statis murni
  (mis. GitHub Pages), endpoint ini tidak ada → Base URL di sana wajib `https://`.

## Deploy ke Vercel

1. Push repo ini ke GitHub (sudah selesai) atau import manual.
2. Di [vercel.com](https://vercel.com) → **Add New Project** → pilih repo ini.
3. Biarkan semua default (framework: **Other**) → **Deploy** — Vercel otomatis mendeteksi folder `api/`
   (endpoint `/api/proxy`) dan file statis di root.
4. Selesai — `index.html` menjadi halaman utama, spec di `/openapi.json`, proxy di `/api/proxy`.

## Catatan penting

- Base URL `https://` → request langsung dari browser ke bot; pastikan origin halaman di-allow di
  `config.api.cors.origin`.
- Base URL `http://` → request otomatis lewat `/api/proxy` di domain situs (hanya saat halaman dibuka
  via `https://`; saat halaman masih di `localhost`/`http://`, request tetap langsung ke bot).
- API key tidak pernah dikirim ke pihak lain — hanya dipakai sebagai header `X-API-Key`.
- Rate limit 30 request/menit per IP (HTTP 429 bila terlalu sering) — berlaku juga untuk request lewat
  proxy karena rate limit dihitung di sisi bot.

## Kontak

**YudzDev** · [support@yydz.my.id](mailto:support@yydz.my.id) · Lisensi MIT
