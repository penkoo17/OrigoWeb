# 01 — Panduan Lengkap Katalog, Foto Produk, Varian, & Link Download

Semua daftar produk di website ORIGO diatur di **satu file saja**:
👉 **`config/catalog.js`**

Sedangkan semua foto produk ditaruh di folder:
👉 **`assets/products/`**

---

## A. Cara Menambahkan Foto Produk (Penting Agar Muncul di Vercel!)

1. Siapkan gambar produk kamu (format `.png`, `.jpg`, `.jpeg`, atau `.webp`).
   - **Ukuran / Rasio ideal**: Landscape `16:10` atau `4:3` (contoh: `1280 × 800 px`) supaya pas memenuhi kotak katalog tanpa terpotong.
2. **PENTING (Aturan Nama File untuk Vercel)**:
   - Biasakan beri nama file dengan **huruf kecil semua dan tanpa spasi** (gunakan tanda strip `-` jika lebih dari 1 kata).
   - Contoh benar: `canva-pro.png`, `origo-panel.png`, `optimizer.png`
   - Kenapa? Di Windows lokal huruf besar/kecil tetap muncul, tapi di server **Vercel (Linux)** huruf besar dan kecil dibedakan! Jika nama file asli `optimizer.png` tapi di kode ditulis `Optimizer.png`, gambar tidak akan muncul setelah di-deploy.
3. Masukkan file foto tersebut ke dalam folder **`assets/products/`**.

---

## B. Penjelasan Setiap Baris Data Produk di `config/catalog.js`

Di dalam `const CATALOG = [ ... ];`, setiap `{ ... }` mewakili **1 produk**:

| Nama Properti | Fungsi & Cara Isi |
| --- | --- |
| `id` | Angka unik berurutan untuk tiap produk (`1`, `2`, `3`, `4`, dst. — **jangan ada angka yang kembar**). |
| `code` | Nomor urut tampilan tipis di pojok foto & detail produk (`"01"`, `"02"`, `"03"`, dst.). |
| `title` | Nama / judul produk yang tampil di kartu katalog & detail. |
| `category` | Isi **`"paid"`** (untuk produk berbayar via WA) ATAU **`"free"`** (untuk produk gratis tombol Download). **Wajib huruf kecil!** |
| `label` | Teks kecil kategori di atas judul produk (`"Paid"` atau `"Free"`). |
| `badge` | Label penanda di dalam modal detail & menu Index (`"PAID"` atau `"FREE"`). |
| `speed` | Keterangan kecepatan proses di modal detail (contoh: `"Instant"`, `"Langsung Kirim"`, `"Langsung Download"`). |
| `price` | Teks harga di kartu & modal detail (contoh: `"Rp 25.000"`, `"Mulai Rp 5.000"`, atau `"Gratis"`). |
| `hasVariants` | **`true`** = tampilkan tombol pilih varian di detail produk \| **`false`** = matikan/sembunyikan fitur pilih varian. |
| `tags` | Daftar varian / label produk dalam tanda kurung siku, contoh: `["1 Bulan", "Lifetime"]`. Jika tidak ada, isi `[]`. |
| `downloadUrl` | *(Khusus `category: "free"`)* Link tujuan saat tombol **Download** diklik (MediaFire, Google Drive, Mega, dll.). |
| `image` | Lokasi foto produk, harus sama persis huruf besar-kecilnya dengan nama file di folder, contoh: `"assets/products/optimizer.png"`. |
| `desc` | Deskripsi produk (tampil ringkas di kartu dan tampil lengkap saat tombol **Detail** dibuka). |

---

## C. Template Siap Copy-Paste

Buka **`config/catalog.js`**. Pastikan setiap produk dipisahkan oleh tanda **koma `,`** sebelum kurung kurawal `{` produk berikutnya!

### 1. Template Produk Berbayar (PAID) — DENGAN Pilihan Varian
Cocok untuk produk yang punya beberapa paket/durasi. Saat pembeli klik varian di modal detail, pilihannya otomatis masuk ke teks chat WhatsApp.

```js
  ,{
    id: 3,
    code: "03",
    title: "Nama Produk Berbayar",
    category: "paid",
    label: "Paid",
    badge: "PAID",
    speed: "Instant",
    price: "Mulai Rp 15.000",
    hasVariants: true,
    tags: ["Paket 1 Bulan", "Paket 3 Bulan", "Lifetime"],
    image: "assets/products/nama-foto.png",
    desc: "Tulis penjelasan singkat produk berbayar kamu di sini."
  }
```

### 2. Template Produk Berbayar (PAID) — TANPA Pilihan Varian
Cocok untuk produk satuan yang harganya cuma satu macam. Menu *"Pilih Item / Varian"* otomatis hilang di modal detail.

```js
  ,{
    id: 4,
    code: "04",
    title: "Nama Produk Tanpa Varian",
    category: "paid",
    label: "Paid",
    badge: "PAID",
    speed: "Langsung Kirim",
    price: "Rp 35.000",
    hasVariants: false,
    tags: [],
    image: "assets/products/nama-foto.png",
    desc: "Tulis penjelasan singkat produk satuan kamu di sini."
  }
```

### 3. Template Produk Gratis (FREE) — Otomatis Jadi Tombol Download
Saat `category: "free"`, tombol **Order ↗** otomatis berubah jadi **↓ Download**, tombol `+` keranjang disembunyikan, dan di modal detail muncul tombol **Download Gratis** + **Salin Link**.

```js
  ,{
    id: 5,
    code: "05",
    title: "Nama Tools / File Gratis",
    category: "free",
    label: "Free",
    badge: "FREE",
    speed: "Langsung Download",
    price: "Gratis",
    hasVariants: false,
    tags: [],
    downloadUrl: "https://www.mediafire.com/file/xxxx/namafile.zip/file",
    image: "assets/products/nama-foto.png",
    desc: "Tulis penjelasan file atau tools gratis kamu di sini."
  }
```

---

## D. Cara Menghapus Produk
1. Buka **`config/catalog.js`**.
2. Hapus blok `{ ... }` milik produk yang ingin dihapus (hati-hati jangan sampai koma `,` di paling awal atau paling akhir array `CATALOG = [ ... ]` menyisakan error merah di VS Code).
3. Simpan (`Ctrl + S`).
