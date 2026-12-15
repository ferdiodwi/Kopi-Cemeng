# Kopi Cemeng

Arahan pengguna: ikuti UI https://shining-platforms-712748.framer.app/, gunakan identitas Kopi Cemeng, Bahasa Indonesia, tema dark, dan harga IDR.

Design Read: landing page kopi untuk pembeli dan pengunjung kafe, dengan fotografi hangat dan tipografi editorial; ENERGY 2 / RHYTHM 3 / MOTION 2.

- Permukaan `#171713` dan `#22221d`, teks krem `#f5f1e8`, serta aksen `#ee6a56` mengikuti varian dark referensi.
- Hijau gelap `#2d3d32` membedakan bagian kunjungan tanpa memutus tema dark; footer dan ritual menggunakan `#11110e`.
- Instrument Serif untuk heading dan wordmark, DM Sans untuk teks dan kontrol, sama dengan referensi.
- Hero 720px, konten maksimal 1200px dengan padding 40px dan jarak vertikal 112px mengikuti ukuran referensi; menu menjadi tiga kolom sesuai tiga item yang ditemukan dalam riset.
- Breakpoint 1200px dan 810px mengikuti sumber; grid menjadi dua kolom pada tablet dan satu kolom pada ponsel.
- Fotografi diambil dari aset publik referensi, disimpan lokal agar halaman tidak bergantung pada hotlink.
- Border radius 4px pada tombol dan kartu, 6px pada navigasi dan newsletter, tanpa bayangan dekoratif.
- Tema dark tetap mengikuti pilihan pengguna, termasuk saat sistem pengunjung memakai mode terang; warna teks dan tombol memiliki peran tersendiri dari warna permukaan.
- Header lebih ringkas, batas kartu tipis, dan kategori tanpa pita abu-abu menjaga hierarki foto dan teks tetap jelas.
- Ikon kategori, lokasi, dan panah meniru informasi dan arah tindakan pada referensi, tanpa ikon tambahan.
- Animasi sekali saat bagian masuk viewport menjaga alur membaca, dengan dukungan reduced motion dan konten tetap tersedia tanpa JavaScript.
- Clone visual diminta secara eksplisit oleh pengguna. Jumlah kartu, langkah, kolom footer, dan struktur mengikuti sumber, bukan pilihan template tambahan.
- Isi mengikuti riset Angkringan Kopi Cemeng Lare Osing dan Maps pengguna: menu Espresso/Joshua/Soto, cerita awal usaha, jam malam, alamat, telepon, serta ringkasan rating.
- Foto hero dan cerita diberi label ilustrasi; kartu menu memakai ikon kategori agar foto kemasan kopi tidak menyamar sebagai sajian angkringan.
- Kutipan ulasan contoh dan form newsletter dihapus. Ulasan memakai rating agregat bersumber dengan tanggal pemeriksaan; kontak memakai telepon dan peta lokasi.
- Harga yang belum diketahui disimpan `null` dan tidak ditampilkan; formatter IDR tetap tersedia untuk harga asli kelak. Akun sosial, WhatsApp, dan promosi tidak dikarang.
- CSS dasar, font, dan token tema dipisah dari entry Tailwind karena loader tidak menyertakan aturan global tersebut pada hasil development saat digabung dalam satu file.
