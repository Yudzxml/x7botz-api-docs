# X7BOTZ-MD REST API — Dokumentasi Interaktif

Halaman dokumentasi interaktif (Swagger UI) untuk **X7BOTZ-MD REST API v2.9.0** — OpenAPI 3.0.3,
statis tanpa backend, siap di-hosting di Vercel / GitHub Pages / hosting apa pun.

## Isi repo

| File | Keterangan |
| --- | --- |
| `index.html` | Halaman dokumentasi utama (spec OpenAPI di-embed, font Plus Jakarta Sans, ikon SVG, responsif) |
| `openapi.json` | Spesifikasi OpenAPI 3.0.3 versi JSON — dilayani di `<domain-situs>/openapi.json` |
| `openapi.yaml` | Spesifikasi OpenAPI 3.0.3 versi YAML |
| `vercel.json` | Proxy `/proxy/*` → server bot, supaya *Try it out* bebas CORS & mixed content |

## Fitur halaman

- **56 operasi / 42 endpoint** dalam 8 tag (Status, Jadibot, Sewabot, Premium, Expired, Plugins, Publik).
- **Base URL default `http://localhost:25000`** — tampil di panel atas dan bisa diganti manual oleh user (tersimpan di `localStorage`).
- **Proxy bawaan Vercel**: setelah deploy, isi Base URL dengan `https://<domain-situs>/proxy` untuk menembak server bot lewat Vercel — request berasal dari domain yang sama, jadi bebas CORS dan tidak kena mixed content.
- **Endpoint spec** `/openapi.json` dilayani dari domain situs dokumentasi (yang terlihat di address bar), bukan dari server bot.
- **X-API-Key** otomatis disisipkan ke header setiap request *Try it out*, disimpan hanya di browser kamu.
- Responsif: nyaman dibuka dari HP maupun desktop.

## Deploy ke Vercel

1. Push repo ini ke GitHub (sudah selesai) atau import manual.
2. Di [vercel.com](https://vercel.com) → **Add New Project** → pilih repo ini.
3. Biarkan semua default (framework: **Other** / static) → **Deploy** — `vercel.json` otomatis mengaktifkan proxy `/proxy`.
4. Selesai — `index.html` menjadi halaman utama, spec di `/openapi.json`.

## Catatan penting

- Base URL default menunjuk ke `http://localhost:25000` (bot di mesin yang sama). Untuk pemakaian
  online, isi Base URL dengan `https://<domain-situs>/proxy` (lewat proxy Vercel) atau domain bot
  kamu yang sudah HTTPS; bila menembak bot langsung, pastikan origin halaman di-allow di
  `config.api.cors.origin`.
- API key tidak pernah dikirim ke pihak lain — hanya dipakai sebagai header `X-API-Key`.
- Rate limit 30 request/menit per IP (HTTP 429 bila terlalu sering).

## Kontak

**YudzDev** · [support@yydz.my.id](mailto:support@yydz.my.id) · Lisensi MIT
