# 04 — Panduan Deploy (GitHub & Vercel) serta Menjalankan Localhost (PC & HP)

Repository GitHub kamu: **`https://github.com/penkoo17/OrigoWeb`**

---

## A. Command Update / Push Otomatis ke GitHub & Vercel

Setiap kali kamu selesai mengedit katalog, menambah foto di `assets/products/`, atau mengubah teks, buka **Terminal VS Code** (`Ctrl + `` `) lalu jalankan **1 baris** ini:

```powershell
git add .; git commit -m "Update katalog $(Get-Date -Format 'yyyy-MM-dd HH:mm')"; git push
```

Begitu `git push` selesai, **Vercel akan otomatis mendeteksi commit baru** dan memperbarui website live kamu dalam waktu sekitar **20–40 detik**!

---

## B. Solusi Jika Muncul Error Saat Git Push / Deploy

### 1. Error `! [rejected] main -> main (fetch first)`
Artinya ada perubahan di GitHub yang belum ditarik ke PC kamu. Jalankan 1 baris ini:
```powershell
git pull --rebase origin main; git push
```

### 2. Foto Muncul di Localhost PC, Tapi Pecah / Tidak Muncul di Vercel
100% penyebabnya adalah **perbedaan huruf besar dan kecil** pada nama file foto:
- Cek nama asli file di folder `assets/products/` (contoh: `optimizer.png` huruf `o` kecil).
- Pastikan penulisan di `config/catalog.js` pada bagian `image:` **sama persis huruf besar-kecilnya** (`"assets/products/optimizer.png"`).
- **Tips paling aman**: selalu namai semua file foto baru dengan **huruf kecil semua tanpa spasi** (contoh: `paket-netflix.png`).

### 3. Sudah Edit & Push, Tapi Tampilan di Browser Belum Berubah
Browser terkadang menyimpan cache lama. Tekan **`Ctrl + F5`** (di PC) atau buka lewat tab Incognito / hapus cache halaman di HP.
Jika kamu mengedit file CSS atau JS dan ingin memaksa semua pengunjung langsung dapat versi terbaru tanpa cache, buka **`index.html`** lalu naikkan angka `?v=...` (misal `config/catalog.js?v=3` → `config/catalog.js?v=4`).

---

## C. Cara Menjalankan Website di Localhost (PC & HP Sebelum Deploy)

### 1. Buka di PC
- Pakai ekstensi **Live Server** di VS Code: klik tombol **Go Live** di pojok kanan bawah VS Code → otomatis terbuka di `http://127.0.0.1:5500`.
- Atau jalankan di terminal VS Code:
  ```powershell
  npx -y serve -l 8080
  ```
  Lalu buka `http://localhost:8080`.

### 2. Buka Langsung di HP (Tes Tampilan Mobile Sebelum Push)
**Cara Paling Cepat (Tanpa Atur Firewall — Lewat VS Code Ports):**
1. Jalankan Live Server (`5500`) atau `npx -y serve -l 8080`.
2. Di panel bawah VS Code (sebelah tab `Terminal`), klik tab **Ports**.
3. Klik **Forward a Port** → ketik nomor port-nya (`5500` atau `8080`) → tekan `Enter`.
4. Klik kanan pada baris port tersebut → **Port Visibility** → pilih **Public**.
5. Copy link `https://...devtunnels.ms` yang muncul dan buka di browser HP kamu!
