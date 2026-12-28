# 03 — Panduan Edit Halaman Payment (PC & Mobile), Alur Order, & Warna Tema

Di website ORIGO:
- **Alur Order** dan **Metode Pembayaran** dipakai bersama oleh tampilan **PC** dan **Mobile** (jadi cukup edit 1 kali, dua-duanya langsung berubah).
- Khusus tampilan **Mobile** (saat klik menu **`Payment`** di floating pill bawah), ada tambahan **Banner Header `Payment Origo`** di atas serta **2 Kartu Info (`Cek Stok` & `Konfirmasi`) + Tombol Konfirmasi WA** di bawahnya supaya layar HP padat dan interaktif.

Semuanya berada di file **`index.html`**. Buka `index.html` lalu tekan `Ctrl + F` untuk mencari kata kunci di bawah ini:

---

## A. Edit Langkah `I · Alur Order` (PC & Mobile)

Tekan `Ctrl + F` di **`index.html`**, cari: **`id="spineFlow"`**

Di dalamnya ada 3 langkah (`01`, `02`, `03`):
- `<strong>Pilih Produk di Katalog</strong>` + `<p>...</p>` → Langkah 1
- `<strong>Konfirmasi Stok &amp; Total di WA</strong>` + `<p>...</p>` → Langkah 2
- `<strong>Bayar &amp; Terima Akses</strong>` + `<p>...</p>` → Langkah 3

Silakan ubah teks di dalam `<strong>...</strong>` (judul langkah) dan `<p>...</p>` (penjelasan langkah) sesuai keinginanmu.

---

## B. Edit `II · Metode Pembayaran` (PC & Mobile)

Tekan `Ctrl + F` di **`index.html`**, cari: **`id="payGrid"`**

Di dalamnya terdapat 4 kotak pembayaran (`DANA`, `GoPay`, `QRIS`, `ShopeePay`). Contoh 1 kotak:

```html
<div class="pay-tile" data-pay="DANA">
  <span class="pay-icon">
    <img src="assets/payments/dana-icon.svg" alt="DANA">
  </span>
  <div class="pay-info">
    <strong>DANA</strong>
    <small>Transfer instan sesama DANA tanpa ribet.</small>
  </div>
</div>
```

- **Ubah nama payment**: ganti teks di `<strong>DANA</strong>` **DAN** samakan atribut `data-pay="DANA"` (karena `data-pay` dipakai di HP saat user memilih metode bayar agar tombol bawah berubah jadi *"Bayar via [Nama] · Chat WA"*).
- **Ubah keterangan payment**: ganti teks di dalam `<small>...</small>`.
- **Ganti ikon/logo aplikasi**: taruh ikon persegi baru di folder **`assets/payments/`** lalu ganti `src="assets/payments/..."`.

---

## C. Edit Bagian Khusus Halaman Payment Mobile

Masih di **`index.html`**:

### 1. Header Banner Atas Mobile (`Payment Origo` & `4 Metode`)
Cari (`Ctrl + F`): **`m-pay-hero`**
- `<small>紅糸 · SETTLEMENT</small>` → teks kecil merah di atas
- `<h3>Payment <span>Origo</span></h3>` → judul banner (`Origo` tampil miring merah)
- `<span>4 Metode</span>` → teks badge di kanan
- `<img src="assets/origo/needmore-mobile.jpg" alt="">` → gambar latar banner payment mobile

### 2. Dua Kartu Info Bawah Mobile (`Nominal Jelas Dulu` & `Kirim Bukti di WA`)
Cari (`Ctrl + F`): **`m-pay-rules`**
- Kartu kiri (`01 // CEK STOK`): ubah judul di `<strong>` dan isi di `<p>`.
- Kartu kanan (`02 // KONFIRMASI`): ubah judul di `<strong>` dan isi di `<p>`.

### 3. Tombol Konfirmasi WA & Pesan Otomatis Saat Pilih Payment di Mobile
- Teks tombol awal (`Konfirmasi Bayar via WA`) ada di **`index.html`** → cari `id="mPayWaLabel"`.
- Format chat WhatsApp otomatis ketika pembeli memilih `DANA` / `GoPay` / `QRIS` / `ShopeePay` ada di **`js/navbar.js`** → cari `pickedPayMethod` (sekitar baris 250–262).

---

## D. Edit Footer & Warna Tema Website

### 1. Edit Footer
Buka **`index.html`**, cari **`<footer class="footer">`**. Tahun copyright (`© 2026`) terisi otomatis mengikuti tahun saat ini.

### 2. Ganti Warna Tema (Hitam-Gray / Merah Crimson)
Buka **`css/base.css`** pada baris paling atas (`:root`):
```css
:root {
  --bg: #15161b;          /* Warna background utama (hitam keabu-abuan) */
  --surface: #1c1e26;     /* Warna kartu / panel */
  --surface-2: #232631;   /* Warna kartu aktif / hover */
  --ink: #f2efea;         /* Warna teks utama putih hangat */
  --ink-2: #a09ea8;       /* Warna teks deskripsi abu-abu */
  --crimson: #e61e43;     /* Warna aksen merah utama Chisa */
  --crimson-hover: #c91738;
}
```
