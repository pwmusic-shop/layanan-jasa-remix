# PW MUSIC — Website Tanpa Login + Checkout WhatsApp

## Perubahan
- Login/registrasi pelanggan dan dashboard backend dihapus dari paket.
- Pelanggan dapat memilih layanan, memakai keranjang, mengisi detail checkout, lalu mengirim pesanan ke WhatsApp PW MUSIC.
- Logo PW MUSIC dari file yang diberikan dipasang pada header website.
- QRIS yang diberikan dipasang sebagai petunjuk pembayaran pada checkout.
- Metode pembayaran yang tersedia: QRIS, Transfer Bank, dan DANA.
- Nomor rekening bank dan nomor DANA tidak ditebak/dibuat otomatis. Admin mengonfirmasikannya melalui WhatsApp agar pelanggan tidak salah transfer.
- Brief Custom Project juga langsung dikirim melalui WhatsApp tanpa login.
- Spin promo disimpan secara lokal pada perangkat pelanggan.
- Tema diperbarui menjadi hitam, putih, dan gold.

## Cara deploy
Paket ini bersifat static website dan dapat di-host di GitHub Pages, Netlify, atau layanan static hosting.
1. Ekstrak ZIP.
2. Upload isi folder `pw_music_v5/pw_v4` ke repository/hosting.
3. Pastikan `index.html`, `script.js`, `style.css`, dan folder `assets` berada di direktori publik yang sama.
4. Buka website dan uji tambah keranjang, checkout, QRIS, Transfer Bank, dan DANA.

## Catatan pembayaran
QRIS pada website menggunakan gambar yang Anda berikan. Transfer Bank dan DANA sudah tersedia sebagai opsi, tetapi detail rekening/nomor DANA belum ditampilkan karena belum diberikan. Setelah memiliki detail resmi, tambahkan pada blok `paymentMarkup` di `script.js` (cari teks `Konfirmasi melalui WhatsApp`), atau tetap gunakan konfirmasi admin melalui WhatsApp.

## Kontak
WhatsApp checkout: 0895368416228
Lokasi: Tabanan, Bali


## PW MUSIC — DP 50% & nota WhatsApp
- Customer tidak perlu login.
- Checkout wajib memilih admin Agung/Rendy, sumber informasi, data customer, metode pembayaran, keterangan, dan upload bukti DP.
- DP dihitung otomatis 50%; nota PNG berisi total, DP, dan sisa pelunasan.
- Pada perangkat yang mendukung Web Share, nota dan bukti pembayaran dibagikan melalui menu berbagi (pilih WhatsApp dan admin tujuan). Pada perangkat lain, file diunduh dan WhatsApp admin dibuka dengan pesan siap kirim; customer perlu melampirkan file secara manual.
- Nomor WhatsApp admin yang digunakan: Agung 62895368416228; Rendy 6289659906413. Pastikan nomor ini benar sebelum dipublikasikan.
- Transfer bank dan DANA masih meminta customer menghubungi admin untuk memperoleh detail rekening/nomor resmi; QRIS terpasang dari gambar yang disediakan.
- Website ini frontend statis: bukti pembayaran dan pesanan tidak disimpan ke database/server. Admin memverifikasi bukti melalui WhatsApp.
