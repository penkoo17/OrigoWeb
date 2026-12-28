# 02 — Panduan Edit Nomor WhatsApp, Teks Otomatis, Need More, & Gambar Tema

Semua pengaturan identitas toko, nomor WhatsApp, dan gambar karakter Chisa dikumpulkan di file:
👉 **`config/site-config.js`**

---

## A. Cara Mengganti Nomor WhatsApp Admin

Buka **`config/site-config.js`**, lalu edit 2 baris paling atas:

```js
  // 1. Nomor tujuan link wa.me (WAJIB diawali 62, TANPA tanda +, spasi, atau strip)
  whatsappNumber: "6289519497182",

  // 2. Teks nomor yang ter-copy saat pengunjung klik tombol "Salin Nomor / Salin WA"
  whatsappDisplay: "+62 895-1949-7182",
```

> Begitu kamu simpan, seluruh tombol WhatsApp di Navbar, Hero, Katalog, Modal Detail, Halaman Payment Mobile, dan Footer akan otomatis mengarah ke nomor baru!

---

## B. Cara Mengubah Pesan Chat WhatsApp Default

Masih di **`config/site-config.js`**:

```js
  // Pesan saat klik tombol WhatsApp di Navbar / Footer / Menu Index
  defaultWaMsg: "Halo ORIGO, saya ingin bertanya tentang katalog produk digital.",

  // Pesan saat klik kartu "Need more?" di Katalog
  customRequestWaMsg: "Halo ORIGO, saya ingin request produk digital custom.",
```

---

## C. Cara Mengubah Teks Bergerak di Hero Banner

Di Hero Banner ada kalimat utama **`Digital goods,`** diikuti baris merah miring yang berganti-ganti setiap 3 detik (`crafted sharp.` → `severed clean.` → `instant access.`).

- **Untuk ubah teks merah yang berganti-ganti**:
  Buka **`config/site-config.js`**, edit bagian `heroPhrases`:
  ```js
  heroPhrases: [
    "crafted sharp.",
    "severed clean.",
    "instant access."
  ],
  ```
- **Untuk ubah kalimat putih `Digital goods,`**:
  Buka **`index.html`**, tekan `Ctrl + F` lalu cari `Digital goods,` dan ganti teksnya.

---

## D. Cara Edit Kartu "Need more?" (Teks & Foto PC vs HP)

Kartu **Need more?** memakai **2 foto berbeda** supaya proporsinya pas di PC (kotak vertikal) maupun di HP (banner melebar horizontal).

Buka **`config/site-config.js`**, cari bagian `needMore`:

```js
  needMore: {
    eyebrow: "REQUEST KHUSUS",
    title: "Need more?",
    desc: "Cari produk digital lain? Chat langsung via WhatsApp.",
    desktopImage: "assets/origo/char-shh.jpg",        // Foto untuk tampilan PC
    mobileImage: "assets/origo/needmore-mobile.jpg"   // Foto khusus tampilan HP
  },
```

Jika ingin ganti fotonya, taruh gambar baru di folder **`assets/origo/`** (gunakan huruf kecil semua), lalu sesuaikan path di atas.

---

## E. Cara Edit Gambar & Teks Panel `Sharp. Direct. Minimal.` (01 / 02)

Panel artwork Chisa punya tombol switcher **`01`** dan **`02`**. Pengaturannya ada di **`config/site-config.js`** bagian `museArts`:

```js
  museArts: [
    {
      img: "assets/origo/char-action.jpg",
      code: "紅糸 · VISUAL 01",
      sub: "CRIMSON THREAD",
      title: "Sharp. Direct. Minimal."
    },
    {
      img: "assets/origo/char-shh.jpg",
      code: "紅月 · VISUAL 02",
      sub: "SILENT ARCHIVE",
      title: "Curated for digital."
    }
  ]
```
*(Catatan: untuk tampilan pertama kali saat halaman baru dimuat, teks default `Sharp. Direct. Minimal.` juga tertulis di `index.html` pada `id="museTitle"`).*

---

## F. Cara Ganti Logo & Banner Utama ORIGO

Semua gambar utama tema berada di folder **`assets/origo/`**:
- `assets/origo/logo.webp` → Logo bulat ORIGO (muncul di Loading Screen, Navbar, Favicon, & Footer).
- `assets/origo/banner.jpg` → Gambar latar Banner besar paling atas.
