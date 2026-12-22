# Kopi Cemeng

Halaman ini memperkenalkan Angkringan Kopi Cemeng Lare Osing kepada calon pengunjung di Jember. Arahan visual berangkat dari [referensi Framer](https://shining-platforms-712748.framer.app/) bertema gelap dengan penyesuaian untuk pengunjung yang mencari menu, jam buka, dan lokasi dari ponsel.

## Identitas visual

- Latar utama memakai `#171713`. Bagian Cerita dan Lokasi memakai warna arang yang sama, `#22221d`. Footer memakai `#11110e`.
- Teks utama krem `#f5f1e8` dan tombol hangat `#efdcc2` kontras dengan latar. Aksen terakota `#e3a27d` terbatas pada label, gambar garis, dan penanda aktif.
- Instrument Serif dengan penekanan miring menyatukan judul dan tulisan merek di navbar serta footer. DM Sans dipakai untuk paragraf, jam dan kontrol.
- Batas isi 1160 px dan margin adaptif menjaga posisi judul sejajar dengan navigasi. Radius tombol, kartu, dialog, peta dan ilustrasi sama, 4 px.
- CSS dasar, font, dan warna diimpor terpisah dari entry Tailwind agar loader memuat semuanya di development maupun production.

## Susunan halaman

1. Navbar menandai bagian yang sedang dibaca. Panel di bawah 810 px bisa ditutup dengan Escape, sentuhan di luar, atau saat berpindah ke layar lebar.
2. Foto ilustrasi hero digeser ke kanan di desktop. Lapisan gelap membantu keterbacaan judul. Jam buka dan lokasi menggantikan tiga langkah kunjungan supaya informasi praktis terlihat sejak awal.
3. Menu memakai dua kolom pada lebar mulai 810 px dan satu kolom di layar lebih kecil. Judul kelompok, garis tembaga, dan foto sajian mengikuti poster. Pencarian dan filter bekerja bersama. Setiap baris menampilkan harga dan membuka detail sajian.
4. Ilustrasi gerobak menemani sejarah Jilupat. Gambar ini interpretasi visual, bukan dokumentasi bentuk gerobak asli. Sumber penelitian disimpan dalam catatan riset.
5. Galeri Suasana memakai tiga foto ilustrasi sementara. Foto utama ada di tengah pada layar lebar dan di atas pada ponsel. Pengunjung dapat memperbesar gambar, berpindah dengan tombol panah, dan menutup galeri dengan Escape.
6. Ringkasan ulasan bertanggal mendahului lokasi. Peta berada di kanan, dengan tombol Google Maps di kiri yang tetap tersedia selama peta dimuat. Alamat, jam dan telepon berada di bawahnya. Di ponsel peta mengikuti tombol.
7. Footer berisi dua kolom tautan dan pintasan kembali ke atas.

## Gerak dan konten

Foto hero terbuka dari tengah cangkir. Judul naik per kata, lalu garis di bawah kata terakhir tergambar. Di layar lebar, peramban yang mendukung animasi berbasis gulir menggerakkan foto hero dan galeri mengikuti posisi halaman.

Garis tembaga menyapu baris menu dari kiri ke kanan saat menu pertama terlihat dan ketika kategori berubah. Teks tetap di tempatnya dan berubah warna saat disorot. Foto galeri menyebar dari tengah. Di Cerita Kami, gerobak Jilupat meluncur masuk saat langit senja beralih ke malam. Adegan diputar lagi setelah ilustrasi keluar sepenuhnya dari layar dan masuk kembali. Di ponsel, detail menu terbuka dari bawah. Preferensi pengurangan gerak mematikan animasi dan pengguliran halus.

Informasi usaha mengikuti [catatan riset](docs/content-research.md). Harga mengikuti lima poster menu dan ditampilkan dalam rupiah. Telepon dan WhatsApp memakai nomor 0852-3084-2427 yang diberikan pengguna. Ulasan, akun sosial dan promosi memerlukan data asli.
