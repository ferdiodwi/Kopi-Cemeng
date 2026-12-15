# Kopi Cemeng

Landing page Angkringan Kopi Cemeng Lare Osing memakai struktur dan teknologi Livion Coffee. UI mengikuti [referensi Framer](https://shining-platforms-712748.framer.app/) dengan tema dark dan teks Bahasa Indonesia. Konten usaha mengikuti riset serta listing Google Maps yang diberikan pengguna.

Halaman mencakup hero, menu Espresso/Joshua/Soto, cerita awal usaha, ajakan berkunjung malam, ringkasan rating Maps, lokasi, kontak telepon, dan footer. Menu mobile, filter kategori, dan modal detail berfungsi tanpa layanan backend.

## Teknologi

- Next.js 16.4.6 dengan App Router dan Turbopack
- React dan React DOM 19.3.0
- TypeScript 5 dengan alias `@/*` ke `src/*`
- Tailwind CSS 4.3.3 melalui `@tailwindcss/turbopack`
- GSAP dan Lucide React, mengikuti versi dependency Livion Coffee
- ESLint 9 dengan konfigurasi Next.js

## Struktur

```text
public/
├── assets/
│   ├── cutouts/
│   ├── textures/
│   └── photos/
└── fonts/
src/
├── app/
│   ├── globals.css
│   ├── tailwind.css
│   ├── layout.tsx
│   └── page.tsx
└── landing/
    ├── assets/
    │   ├── cutouts/
    │   └── textures/
    ├── components/
    ├── content/
    ├── gsap/
    ├── lib/
    ├── ui/
    ├── index.tsx
    └── styles.css
```

Folder kosong memakai `.gitkeep` agar struktur tetap tersimpan di Git.

## Menjalankan

Gunakan Node.js 20.9 atau lebih baru dan npm.

```bash
npm ci
npm run dev
```

Buka http://localhost:3000.

## Konten dan aset

Identitas usaha, alamat, jam buka, telepon, embed Maps, rating, dan menu berada di `src/landing/content/site.ts`. Provenance dan batas data dicatat di `docs/content-research.md`. Riwayat usaha bersumber dari penelitian 2023; jam buka memakai listing Maps yang diperiksa Desember 2026. Rating ditampilkan sebagai snapshot bertanggal, tanpa kutipan pelanggan rekaan.

Harga menu masih `null`, sehingga angka perkiraan tidak ditampilkan. Jika harga asli tersedia, isi nilai rupiah numerik; `src/landing/lib/format-price.ts` akan memformatnya sebagai IDR. Tidak ada klaim best seller, promo, atau akun sosial yang belum terverifikasi.

CSS diimpor melalui root layout dengan urutan `tailwind.css`, `globals.css`, lalu `src/landing/styles.css`. Entry Tailwind dipisahkan dari font dan aturan dasar agar token warna dan font ikut dimuat dalam mode development maupun production.

Foto hero dan cerita mengikuti aset publik referensi Framer, disimpan di `public/assets/photos`, dan ditandai sebagai ilustrasi. Kartu menu memakai ikon kategori sementara foto asli ditunda. Foto kemasan kopi impor dan interior kafe contoh tidak lagi ditampilkan. Font DM Sans dan Instrument Serif disajikan lokal di `public/fonts`. Arah visual dicatat di `DESIGN.md`.

Kontak menggunakan tautan `tel:` dari nomor listing, tanpa menganggap nomor tersebut terhubung ke WhatsApp. Kunjungan menggunakan embed Maps yang diberikan pengguna serta tautan petunjuk arah. Tidak ada form newsletter atau checkout.

## Verifikasi dan production

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

Browser smoke test menggunakan Puppeteer Core sebagai tooling sementara di luar dependency aplikasi:

```bash
npm install --prefix /tmp/kopi-cemeng-browser puppeteer-core --ignore-scripts --no-audit --no-fund
node scripts/browser-smoke.mjs
node scripts/browser-smoke.mjs --dev --url=http://localhost:3000
```

Jalankan `npm run build` terlebih dahulu untuk test production. Test otomatis menjalankan server production sementara pada port 3100. Untuk memeriksa server dev yang sedang berjalan, gunakan `--dev --url=http://localhost:3000`. Gunakan `CHROME_PATH`, `KOPI_CEMENG_BASE_URL`, dan `KOPI_CEMENG_PUPPETEER_MODULE` untuk mengganti executable Chrome, memakai server yang sudah berjalan, dan mengganti lokasi modul Puppeteer Core. Screenshot dan hasil pemeriksaan ditulis ke `/tmp/kopi-cemeng-browser-results`.
