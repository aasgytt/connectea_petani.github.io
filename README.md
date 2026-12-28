# CONNECTEA — Mobile Farmer Experience

Prototype website petani teh berbasis React + Vite, dikembangkan dari proyek CONNECTEA sebelumnya dengan pendekatan mobile-first.

## Menjalankan di VS Code
1. Ekstrak ZIP.
2. Buka folder proyek di VS Code.
3. Pastikan Node.js sudah terpasang.
4. Buka Terminal pada folder proyek.
5. Jalankan:

```bash
npm install
npm run dev
```

6. Buka alamat lokal yang muncul di terminal. Untuk menguji tampilan ponsel, gunakan Chrome DevTools lalu pilih perangkat mobile, atau buka alamat jaringan lokal dari ponsel yang berada di Wi-Fi yang sama.

## Fitur
- Dashboard ringkas yang dioptimalkan untuk layar ponsel.
- Bottom navigation dengan jangkauan ibu jari: Beranda, Panen, Edukasi, Pesan, Keuangan, dan Lainnya.
- Detail produk hasil panen melalui bottom sheet.
- Form tambah hasil panen tampil sebagai bottom sheet pada ponsel.
- Katalog difokuskan pada daun teh segar/pucuk teh, bukan produk teh olahan.
- Pull-to-refresh saat pengguna menarik halaman dari posisi paling atas.
- Kartu edukasi dengan horizontal scroll-snap agar nyaman dijelajahi dengan satu tangan.
- Menu Lainnya untuk Mitra & Pembeli, Produksi, dan Pengaturan.
- Tampilan desktop tetap didukung.

## Catatan prototipe
Data masih menggunakan state lokal React. Pull-to-refresh memuat ulang halaman sehingga data contoh kembali ke kondisi awal. Login, database, sinkronisasi lintas perangkat, pembayaran, dan chat real-time memerlukan backend/API.
