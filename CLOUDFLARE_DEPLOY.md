# Panduan Deploy Website ke Cloudflare Workers (`muhammad-nurul-mu-tashim`)

Proyek ini sudah dikonfigurasi untuk **Cloudflare Workers Static Assets** dengan nama Worker **`muhammad-nurul-mu-tashim`**.

## Pengaturan Wajib di Cloudflare Workers Builds

Buka **Workers & Pages → `muhammad-nurul-mu-tashim` → Settings → Builds & Deployments**:

- **Build command**: `npm run build` *(wajib diisi supaya folder `dist` dibuat sebelum deploy)*
- **Deploy command**: `npx wrangler deploy`
- **Root directory**: `/` (biarkan default)
- **Node version**: `22` (sudah diatur lewat `.node-version`)

## Setelah Deploy Berhasil

1. Setiap kali push ke GitHub (`mukthasmithh/MUHAMMAD-NURUL-MU-TASHIM`), Cloudflare akan otomatis menjalankan build & deploy versi terbaru.
2. Seluruh foto, media, dan teks terbaru tetap tersimpan aman di Firebase Firestore (`publicSite/main`) dan langsung dimuat otomatis tanpa login.
3. Jika ingin login Google dan mengedit langsung lewat `/?admin=1` di domain Cloudflare baru, tambahkan domain `*.workers.dev` tersebut di **Firebase Console → Authentication → Settings → Authorized domains**.
