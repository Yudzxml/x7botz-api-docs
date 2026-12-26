# X7BOTZ-MD REST API — Dokumentasi Interaktif

Halaman dokumentasi interaktif (Swagger UI) untuk **X7BOTZ-MD REST API v2.9.0** — OpenAPI 3.0.3,
statis tanpa backend, siap di-hosting di Vercel / GitHub Pages / hosting apa pun.

## Isi repo

| File | Keterangan |
| --- | --- |
| `index.html` | Halaman dokumentasi utama (spec OpenAPI di-embed, font Plus Jakarta Sans, ikon SVG, responsif) |
| `openapi.json` | Spesifikasi OpenAPI 3.0.3 versi JSON |
| `openapi.yaml` | Spesifikasi OpenAPI 3.0.3 versi YAML |

## Fitur halaman

- **56 operasi / 42 endpoint** dalam 8 tag (Status, Jadibot, Sewabot, Premium, Expired, Plugins, Publik).
- **Base URL diisi manual** oleh user langsung dari halaman (tersimpan di `localStorage`); kosong = pakai server default dari spec. Ada peringatan otomatis bila halaman dibuka via HTTPS tapi Base URL bukan `https://`.
- **X-API-Key** otomatis disisipkan ke header setiap request *Try it out*, disimpan hanya di browser kamu.
- Responsif: nyaman dibuka dari HP maupun desktop.

## Deploy ke Vercel

1. Push repo ini ke GitHub (sudah selesai) atau import manual.
2. Di [vercel.com](https://vercel.com) → **Add New Project** → pilih repo ini.
3. Biarkan semua default (framework: **Other** / static) → **Deploy**.
4. Selesai — `index.html` otomatis menjadi halaman utama.

## Catatan penting

- Semua request *Try it out* dikirim langsung dari browser ke Base URL. Pastikan domain halaman
  di-allow di `config.api.cors.origin` pada config bot.
- API key tidak pernah dikirim ke pihak lain — hanya dipakai sebagai header `X-API-Key`.
- Rate limit 30 request/menit per IP (HTTP 429 bila terlalu sering).
- Halaman Vercel = HTTPS → Base URL juga wajib `https://`. Request ke `http://` (termasuk raw IP) diblokir
  browser sebagai *mixed content*, walau CORS sudah `*`. Untuk bot di IP mentah, pasang reverse proxy
  (Caddy/nginx + domain) atau Cloudflare Tunnel agar dapat HTTPS.

## Kontak

**YudzDev** · [support@yydz.my.id](mailto:support@yydz.my.id) · Lisensi MIT
