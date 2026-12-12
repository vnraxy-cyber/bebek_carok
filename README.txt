Bebek Carok Galaxy Bekasi - Landing Page (redesign: Dapur Api Gelap & Premium)

File:
- index.html: satu file lengkap (HTML + CSS + JS inline). Semua tampilan dan logika pesanan-WhatsApp ada di sini.
- style.css, script.js: SISA versi lama, sudah TIDAK dipakai lagi oleh index.html. Bisa dihapus, atau disimpan sebagai cadangan.

Cara menjalankan: buka index.html langsung di browser (double klik), atau host di hosting statis apa pun.
Catatan: foto memakai Unsplash (placeholder) dan peta dari Google Maps embed, jadi perlu koneksi internet.

=== Cara mengganti konten ===

1) LOGO
   Cari komentar "<!-- Ganti .mark dengan <img ... -->" di index.html (dekat bagian <header class="nav">).
   Ganti elemen <span class="mark">BC</span> dengan:
   <img src="assets/logo-bebek-carok.png" alt="Logo Bebek Carok" style="width:40px;height:40px;object-fit:contain;">
   Lakukan juga di bagian footer (elemen <span class="mark">BC</span> kedua).
   Favicon (tab browser) ada di tag <link rel="icon" ...> di bagian <head> - ganti dengan path logo asli jika perlu.

2) FOTO
   Semua foto memakai <img loading="lazy" src="https://images.unsplash.com/..." alt="...">.
   Ganti nilai src dengan path foto asli Anda, misalnya src="assets/bebek-hero.jpg".
   Lokasi foto ada di: Hero (.ph-main dan .ph-side img, 3 buah), Bumbu & Proses (.story-photo img),
   Menu Andalan (.sig-card img, 4 buah), dan Suasana (.gal-item img, 5 buah).
   Foto kartu menu (yang bisa digeser di section Menu) memakai array "foodPhotos" di JavaScript -
   ganti ID foto Unsplash di situ, atau arahkan ke foto asli per-item jika mau foto berbeda per menu.

3) TEKS & HARGA MENU
   Semua data menu ada di JavaScript, dalam array "menuItems" (cari const menuItems = [ ... ]).
   Setiap baris berisi {n: "Nama menu", p: harga_dalam_angka, c: "kategori"}.
   Kategori yang tersedia: bebek, ayam, nasi, tambahan, minuman.
   Menu ditampilkan sebagai kartu bundar yang bisa digeser (seperti etalase toko online) per kategori,
   dengan tombol "+" untuk menambah dan tombol -/+ untuk mengubah jumlah - otomatis mengisi panel
   "Pesanan Anda" di sebelahnya.
   Menu Andalan (4 kartu foto besar di atas daftar menu) ditulis manual di HTML bagian
   <section class="signature">, ubah teksnya langsung di sana jika menu andalan berubah.
   Dua kartu promo paket (gaya "Flat 30% Off" ala aplikasi pesan-antar, merah & emas) ada di
   <section class="promo-section"> - ganti nama paket, deskripsi, harga, foto, dan link WhatsApp
   langsung di HTML bagian itu jika paketnya berubah.

4) LOKASI & JAM BUKA
   Alamat, telepon, dan jam ada di section #lokasi (cari class="loc-row").
   Logika Buka/Tutup otomatis ada di fungsi "updateStatus()" di JavaScript - sesuaikan jam di sana
   jika jam operasional berubah.

5) NOMOR WHATSAPP
   Nomor 6282311467624 dipakai di beberapa tempat: tombol nav-cta, tombol hero, tombol WA melayang
   (.wa-float), tombol di panel navigasi mobile, dan di fungsi "sendOrder" (JavaScript). Ganti semua
   kemunculan angka tersebut jika nomor berubah.
