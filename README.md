# Kopi Cemeng

Landing page Angkringan Kopi Cemeng Lare Osing memakai struktur dan teknologi Livion Coffee. UI mengikuti [referensi Framer](https://shining-platforms-712748.framer.app/) dengan tema dark dan teks Bahasa Indonesia. Konten usaha mengikuti riset serta listing Google Maps yang diberikan pengguna.

Halaman mencakup hero, 68 pilihan menu dalam sembilan kelompok, cerita awal usaha, galeri Suasana, ringkasan rating Maps, lokasi, kontak telepon, dan footer. Navigasi, filter kategori, detail menu, dan galeri berfungsi tanpa layanan backend.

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

Harga mengikuti lima lembar menu yang diberikan pada 23 Desember 2026. Nilai harga disimpan sebagai angka rupiah dan ditampilkan oleh `src/landing/lib/format-price.ts`. Di `src/landing/content/site.ts`, data `menuGroups` menyimpan nama kelompok, kunci poster, dan koordinat foto. Produk memakai `groupId` agar perubahan nama kelompok tidak memutus hubungan dengan produk. Teks pesanan di `copy.ui_pesan_produk` memakai `{menu}` untuk nama sajian.

## Impor ke CMS-SITE

Arsip `kopi-cemeng-cms.zip` berisi `package.json` dan `src/landing/` di akar ZIP. Saat mengganti foto, samakan berkas di `public/assets/` untuk tampilan lokal dengan `src/landing/assets/media/assets/` untuk impor CMS. Perbarui ZIP setelah mengubah sumber atau aset.

Di versi CMS-SITE yang diuji, generator meneruskan `templatePayload` bertipe `unknown` ke `resolveContent` yang hanya menerima `Rec | null | undefined`. Ini memicu TS2345 setelah impor. Untuk versi tersebut, terapkan patch sekali sebelum mengimpor ZIP. Jalankan dari direktori proyek Kopi Cemeng.

```sh
git -C ../../CMS-SITE apply --check "$PWD/docs/cms-site-template-payload.patch" &&
git -C ../../CMS-SITE apply "$PWD/docs/cms-site-template-payload.patch"
```

Patch hanya memengaruhi template yang dibuat setelah perubahan.

## Tampilan dan aset

CSS diimpor melalui root layout dengan urutan `tailwind.css`, `globals.css`, lalu `src/landing/styles.css`. Entry Tailwind dipisahkan dari font dan aturan dasar agar token warna dan font ikut dimuat dalam mode development maupun production.

Foto ilustrasi hero dan galeri tersimpan di `public/assets/photos`. Setelah foto asli tersedia, perbarui daftar gambar, deskripsi, dan label galeri di `src/landing/components/Atmosphere.tsx`. Ilustrasi Jilupat dan gambar garis tiap sajian ada di `src/landing/ui/CartScene.tsx` dan `src/landing/ui/MenuArt.tsx`. Font DM Sans dan Instrument Serif disajikan lokal di `public/fonts`. Arah visual dicatat di `DESIGN.md`.

Tombol pemesanan di navbar membuka WhatsApp di nomor 0852-3084-2427 dengan draf pesan. Semua tautan telepon memakai nomor yang sama sesuai arahan pengguna. Bagian lokasi memuat peta dan tautan Google Maps.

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
