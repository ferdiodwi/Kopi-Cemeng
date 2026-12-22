# Verifikasi UI Kopi Cemeng

## Pembaruan 23 Desember 2026

Daftar dari lima poster menggantikan tiga contoh menu pada versi 16 Desember. Pengujian produksi di Chrome mencakup 320, 390, 810, 1024, 1440, dan 1920 piksel. Semua gambar dimuat dan harga tetap terlihat di dalam baris.

- Pemeriksaan isi mencakup 68 pilihan unik dalam sembilan kelompok, seluruh nominal rupiah, serta filter 34 kopi, 19 minuman lain, dan 15 makanan.
- Pencarian V60, Taro Latte, dan Mix Platter membuka detail dengan harga yang sesuai. Pengujian memeriksa nama sajian dan nomor tujuan di tautan WhatsApp tanpa mengirim pesan.
- Sapuan tembaga tetap datar dan nonaktif ketika pengguna memilih pengurangan gerak.

## Pembaruan 16 Desember 2026

Pengujian dilakukan pada build production dengan Chrome headless. Ukuran 320, 390, 810, 1024, 1440 dan 1920 px menampilkan font dan gambar lokal tanpa gulir horizontal.

- Tinggi menu pada lebar 390 px turun dari 1.762 px ke 607 px. Tiga kartu tetap sejajar pada tablet. Di ponsel setiap kartu menjadi satu baris.
- Judul hero muat dua baris pada 320 dan 390 px. Jam buka dan lokasi tampil langsung di bawah konten hero. Navbar dan footer berbagi tulisan merek serif.
- Animasi hero, pergantian kategori, dan bagian yang baru masuk layar menghormati preferensi pengurangan gerak. Pemeriksaan browser mencakup jumlah animasi hero dan keterlihatan judul pada mode ini.
- Uji klik saat dialog muncul menemukan tombol tutup tertutup konten yang sedang bergerak. Setelah tombol diposisikan di atas konten, ikon tutup, Escape, tombol kembali dan klik latar berhasil menutup dialog.
- Peta interaktif diperiksa saat bagian lokasi berada di dalam layar. Tangkapan layar halaman penuh dapat menampilkan alamat pengganti selama iframe belum dimuat.
- Rasio kontras terakota pada kartu sebesar 7,40 banding 1. Teks sekunder pada kartu sebesar 7,71 banding 1, krem pada latar Cerita dan Lokasi sebesar 14,17 banding 1, dan teks pada tombol krem sebesar 13,43 banding 1. Angka ini hanya untuk pasangan warna solid.

## Arsip pemeriksaan sebelum pembaruan

Tanggal: 15 Desember 2026. Acuan visual: varian dark https://shining-platforms-712748.framer.app/. Konten kini mengikuti riset Angkringan Kopi Cemeng Lare Osing serta Maps pengguna; informasi yang belum tersedia ditunda.

## Hasil teknis

- PASS: `npm run lint`.
- PASS: `npm run build`, termasuk pemeriksaan TypeScript dan prerender route `/`.
- PASS: `node scripts/browser-smoke.mjs`, menggunakan build production dan Chrome headless.
- PASS: `node scripts/browser-smoke.mjs --dev --url=http://localhost:3000`, pada server dev pengguna yang sedang berjalan.
- PASS: screenshot desktop dan mobile diperiksa terhadap komposisi referensi.

Screenshot dan data pengukuran tersimpan di `/tmp/kopi-cemeng-browser-results`. Ukuran yang diuji: 1920, 1440, 1024, 810, 390, dan 320 px. Pada masing-masing ukuran, `scrollWidth` sama dengan viewport dan semua gambar berhasil dimuat. Test juga memeriksa latar gelap, font yang benar-benar selesai dimuat, warna heading, dan posisi skip link untuk mendeteksi hilangnya CSS global.

Masalah pada screenshot pengguna direproduksi di mode dev: CSS global hasil kompilasi tidak memuat `:root`, font, atau skip link. Entry Tailwind sekarang terpisah; root layout mengimpor Tailwind, CSS dasar, lalu CSS landing secara berurutan. Server dev memuat token dan font kembali tanpa mengubah dependency atau konfigurasi teknologi.

## Interaksi yang diperiksa

- PASS: menu mobile terbuka; Escape menutup dan mengembalikan fokus ke tombol.
- PASS: navbar baru memakai wordmark sans, menu tengah, dan CTA lokasi; indikator aktif mengikuti scroll pada empat bagian navigasi.
- PASS: menu mobile tertutup saat klik di luar atau resize ke desktop; kembali ke mobile tidak membuka panel secara tidak sengaja. Screenshot panel terbuka tersimpan di `local-mobile-menu.png`.
- PASS: memilih tautan menu di navigasi mobile menggulir ke bagian tujuan dan menutup menu.
- PASS: semua anchor yang terlihat pada desktop diklik dan hash tujuan diverifikasi; setiap target tersedia.
- PASS: tiga kartu Espresso/Joshua/Soto membuka detail yang sesuai; Escape, ikon tutup, dan tombol kembali menutup dialog.
- PASS: harga yang belum diverifikasi tidak ditampilkan; produk impor contoh, nominal perkiraan, dan kutipan ulasan rekaan sudah tidak ada.
- PASS: klik backdrop menutup dialog produk.
- PASS: kategori Kopi/Minuman/Makanan menampilkan menu yang sesuai; tombol semua menu memulihkan ketiga kartu.
- PASS: alamat, jam 18.00–02.30 WIB, nomor 0822-3470-4684, tahun 2021, dan Jilupat ada pada halaman sesuai sumber.
- PASS: form newsletter dihapus; kontak memakai tautan telepon yang diperiksa tanpa melakukan panggilan.
- PASS: tautan petunjuk arah dan ulasan memakai CID Maps yang diberikan pengguna, dibuka dalam tab baru.
- PASS: embed Maps benar-benar terinisialisasi dan lokasi terlihat pada screenshot viewport `local-visit.png`.
- Susunan lokasi mengikuti gambar referensi terbaru: intro dan tombol outline di kiri, peta besar di kanan, kemudian informasi alamat, telepon, dan jam buka di bawah. Radius peta dan tombol disamakan menjadi 4px, termasuk pada mobile. Pada mobile, intro dan peta tersusun vertikal; informasi kontak tetap terbaca. Warna hijau gelap dan tipografi existing dipertahankan.
- PASS: Tab pertama mengaktifkan skip link dengan outline terlihat; Enter memindahkan fokus ke main.
- PASS: reduced motion mematikan smooth scroll; konten tetap tersedia.
- PASS: tidak ada error runtime atau console error selama pemeriksaan.

## Delivery Gate

- R-01 PASS: warna dan gradient overlay memiliki tujuan keterbacaan foto yang dicatat di `DESIGN.md`.
- R-02 PASS: teks UI di `src` tidak mengandung em dash.
- R-03 PASS: enam ukuran viewport tanpa overflow, diperiksa melalui browser dan screenshot.
- R-04 PASS: ikon menjelaskan kategori, lokasi, arah tindakan, serta buka/tutup menu.
- R-05 PASS: struktur mengikuti referensi yang secara eksplisit diminta pengguna.
- R-06 PASS: font sama dengan sumber, disajikan lokal untuk mempertahankan bentuk teks.
- R-07 PASS: tidak ada pola latar tambahan.
- R-08 PASS: panah berada pada tindakan dan kartu sesuai sumber.
- R-09 PASS: badge best seller dan status produk yang tidak terverifikasi tidak ditampilkan.
- R-10 PASS: hanya header menggunakan backdrop blur.
- R-11 PASS: radius 4px dan 6px mengikuti peran komponen; hanya indikator kartu yang bulat.
- R-12 PASS: tidak ada bayangan dekoratif.
- R-13 PASS: tidak ada glow.
- R-14 PASS: tiga kartu menu sesuai item yang tercatat dalam riset, dengan filter kategori yang relevan.
- R-15 PASS: CTA menyebut menu, petunjuk arah, ulasan, telepon, dan kunjungan.
- R-16 PASS: tidak ada jargon pemasaran teknologi pada halaman.
- R-17 PASS: harga `null` disembunyikan; rating 4,9 dan 17 ulasan mengacu pada snapshot Maps Desember 2026.
- R-18 PASS: tidak ada kutipan atau nama pelanggan rekaan; pengunjung diarahkan ke ulasan asli di Maps.
- R-19 PASS: animasi masuk sekali menggunakan IntersectionObserver; reduced motion diperiksa.
- R-20 PASS: motif font serif, foto kopi, warna krem, serta komposisi mengikuti arahan eksplisit pengguna.
- R-21 PASS: tema dark mengikuti pilihan eksplisit pengguna, termasuk saat browser memakai preferensi terang.
- R-22 PASS: foto hero dan cerita ditandai ilustrasi; ikon kategori tidak mengaku sebagai foto menu asli.
- R-23 PASS: identitas teks dan monogram memakai nama Kopi Cemeng; foto berasal dari acuan yang diminta.
- R-24 PASS: seluruh target navigasi tersedia dan anchor desktop telah diklik.
- R-25 PASS: pasangan aksen/surface 5,20:1, muted/surface 7,71:1, krem/hijau 10,21:1, teks/tombol 15,94:1; teks hero berada di area overlay gelap.
- R-26 PASS: tautan, modal, filter, menu, serta tombol kembali bekerja; destinasi telepon diperiksa tanpa menghubungi usaha.
- R-27 PASS: tiga kategori selalu memiliki menu statis; informasi ketersediaan/harga mengarahkan ke angkringan, dan petunjuk arah tetap tersedia di luar iframe.
- R-28 PASS: tidak menambahkan FAQ.
- R-29 PASS: warna berasal dari palet referensi, bukan palet tambahan.
- R-30 PASS: reproduksi visual diminta secara eksplisit oleh pengguna.
- R-31 PASS: alasan keputusan utama dicatat di `DESIGN.md`.
- R-32 PASS: outline fokus, skip link, Enter, Escape, dan dialog native diperiksa.
- R-33 PASS: implementasi ditulis langsung pada file sumber; tidak ada script patch UI.
- R-34 PASS: tema dark tetap diterapkan, font dimuat, dan warna heading diverifikasi pada enam ukuran di dev serta production.
- R-35 PASS: build dan click-through browser selesai; daftar pemeriksaan tercatat di atas.
- R-36 PASS: tidak ada klaim performa, keamanan, atau kepatuhan bisnis karangan.
- R-37 PASS: referensi pengguna menjadi arahan; Design Read dicatat sebelum implementasi.
- R-38 PASS: konten bersumber, harga tidak dikarang, foto ilustratif diberi label, rating diberi tanggal, serta sejarah memiliki atribusi.
- Liveliness PASS: ENERGY 2 / RHYTHM 3 / MOTION 2; foto penuh, menu, cerita, alur malam, ringkasan ulasan, dan peta mempertahankan variasi komposisi.
- C-1 PASS: keputusan visual memiliki alasan tertulis.
- C-2 PASS: kontrol yang dikirim memiliki perilaku nyata atau feedback ketersediaan.
- C-3 PASS: setiap bagian mengikuti permintaan visual pengguna.
- C-4 PASS: ukuran mobile/tablet/desktop, keyboard, tiga kategori, peta lokasi, dan reduced motion diperiksa.
- C-5 PASS: angka dan cerita memiliki sumber, tanpa kutipan pelanggan rekaan atau harga perkiraan.

## Batas implementasi

Konten yang tersedia sudah diterapkan. Harga menu, foto asli, logo asli, dan akun sosial ditunda sesuai instruksi pengguna. Tidak ada checkout, newsletter, atau integrasi WhatsApp. Nomor listing dipakai sebagai telepon, dan rating adalah snapshot bertanggal. Struktur dark dipertahankan; tiga menu, ringkasan ulasan, dan Maps menyesuaikan konten yang terverifikasi.
