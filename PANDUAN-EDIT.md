# Panduan Edit Website ORIGO

Semua file sudah dipisahkan secara rapi berdasarkan fungsinya supaya kamu bisa mengedit konten, katalog, foto, maupun teks halaman Payment dengan mudah tanpa menyentuh kode rumit.

---

## Struktur Folder

```text
digivo project/
├── index.html              ← Struktur & teks halaman (Hero, Alur Order, Payment, Footer)
├── config/
│   ├── catalog.js          ← ⭐ EDIT / TAMBAH PRODUK KATALOG DI SINI
│   └── site-config.js      ← ⭐ EDIT NOMOR WA, PESAN DEFAULT, ARTWORK CHISA, NEED MORE
├── css/
│   ├── base.css            ← Warna tema, font, loader, background grid
│   ├── navbar.css          ← Style navbar Crimson Loom & panel Index
│   ├── sections.css        ← Style banner, katalog, visual Chisa, payment, footer
│   ├── modal.css           ← Style modal detail produk (Crimson Dossier) & cart dock
│   └── mobile.css          ← Penyesuaian khusus tampilan mobile (Floating Pill & Tab Payment)
├── js/
│   ├── animations.js       ← Animasi loader, benang merah, 3D orbit, & switcher Chisa
│   ├── catalog-ui.js       ← Logika katalog, filter Paid/Free, cart dock, & modal detail
│   └── navbar.js           ← Logika navbar, benang silk-pluck, & tab Payment mobile
└── assets/
    ├── origo/              ← Logo, banner, artwork Chisa, foto Need More mobile
    ├── payments/           ← Ikon DANA, GoPay, ShopeePay
    └── products/           ← ⭐ TARUH SEMUA FOTO PRODUK KATALOG DI SINI
```

---

## 1. Cara Menambah / Edit Produk Katalog & Foto

### Langkah A — Masukkan Foto Produk
1. Siapkan foto produk (`.jpg`, `.png`, `.webp`, atau `.svg`, rasio ideal `16:10` atau `4:3`).
2. Copy file fotonya ke folder **`assets/products/`** (contoh: `assets/products/canva.jpg`).

### Langkah B — Tambah Data Produk di `config/catalog.js`
Buka **`config/catalog.js`**, lalu tambahkan koma `,` setelah produk terakhir dan tempel salah satu template di bawah:

**Produk PAID (Berbayar — Order ke WhatsApp):**
```js
  {
    id: 3,                                   // angka unik berurutan (3, 4, 5, ...)
    code: "03",                              // nomor tampilan di kartu
    title: "Canva Pro Private",              // judul produk
    category: "paid",                        // wajib "paid"
    label: "Paid",
    badge: "PAID",
    speed: "Langsung Kirim",                 // teks kecepatan proses
    price: "Rp 20.000",                      // harga tampilan
    hasVariants: true,                       // true = aktifkan pilihan varian | false = matikan
    tags: ["1 Bulan", "3 Bulan", "1 Tahun"], // daftar pilihan varian
    image: "assets/products/canva.jpg",      // path foto yang baru dimasukkan
    desc: "Akses Canva Pro resmi full garansi selama masa aktif."
  }
```

**Produk FREE (Gratis — Tombol Otomatis Jadi Link Download):**
```js
  {
    id: 4,
    code: "04",
    title: "Preset Lightroom Dark",
    category: "free",                        // wajib "free" -> tombol otomatis jadi "Download"
    label: "Free",
    badge: "FREE",
    speed: "Langsung Unduh",
    price: "Gratis",
    hasVariants: false,                      // matikan menu pilihan varian
    tags: [],
    downloadUrl: "https://drive.google.com/link-kamu", // link download langsung
    image: "assets/products/preset.jpg",
    desc: "Pack preset siap pakai, klik Download untuk langsung mengunduh."
  }
```

### Cara Mengaktifkan / Menonaktifkan Fitur Varian
Di tiap objek produk dalam **`config/catalog.js`**:
- **`hasVariants: true`** → Munculkan tombol pilih item/varian di modal detail (otomatis masuk ke pesan WhatsApp).
- **`hasVariants: false`** → Sembunyikan menu pilih item/varian di modal detail (cocok untuk produk tanpa varian).

---

## 2. Cara Edit Nomor WhatsApp, Pesan Default, & Artwork Chisa

Buka **`config/site-config.js`**:
- **`whatsappNumber`** → Ganti dengan nomor WA kamu (format `628...` tanpa `+`, tanpa spasi).
- **`whatsappDisplay`** → Format nomor yang disalin ketika user klik `Salin Nomor` / `Salin WA`.
- **`heroPhrases`** → Ubah 3 kalimat merah yang bergantian di Hero Banner (`crafted sharp.`, dll.).
- **`needMore`** → Ubah teks & foto kartu `Need more?` (tersedia pilihan terpisah untuk `desktopImage` dan `mobileImage`).
- **`museArts`** → Ubah 2 artwork Chisa & judul `Sharp. Direct. Minimal.` saat user klik tombol `01` / `02`.

---

## 3. Cara Edit Teks di Halaman Payment (Alur Order, Metode Pembayaran, & Info)

Buka **`index.html`** lalu cari bagian berikut (`Ctrl + F` di VS Code):

| Bagian yang Ingin Diedit | Kata Kunci Pencarian di `index.html` |
| --- | --- |
| Judul besar Hero Banner (`Digital goods,`) | `Digital goods,` |
| Judul Katalog (`Katalog Origo`) | `Katalog <span` |
| Header Payment Mobile (`Payment Origo`, `4 Metode`) | `m-pay-hero` |
| **Alur Order** (Langkah 01, 02, 03) | `id="spineFlow"` |
| **Metode Pembayaran** (DANA, GoPay, QRIS, ShopeePay) | `id="payGrid"` |
| **Info Cek Stok & Konfirmasi** (khusus Mobile Payment) | `m-pay-rules` |
| **Footer** (`ORIGO`, link kanan) | `<footer class="footer">` |

---

## 4. Cara Ganti Warna Tema Website

Buka **`css/base.css`** di baris paling atas (`:root { ... }`):
- `--bg`: warna latar utama (`#15161b` — charcoal gray)
- `--surface`: warna permukaan kartu (`#1c1e26`)
- `--crimson`: warna aksen merah Chisa (`#e61e43`)
- `--ink`: warna teks utama (`#f2efea`)
