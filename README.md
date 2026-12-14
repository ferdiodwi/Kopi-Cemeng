# Kopi Cemeng

Fondasi project mengikuti struktur dan teknologi Livion Coffee. Halaman `/` masih kosong; desain, konten, komponen, font, dan aset landing page belum diimplementasikan.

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
└── assets/
    ├── cutouts/
    └── textures/
src/
├── app/
│   ├── globals.css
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

Buka http://localhost:3000. Halaman kosong merupakan kondisi awal yang disengaja.

## Verifikasi dan production

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```
