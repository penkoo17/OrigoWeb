/* ==========================================================================
   ORIGO — DAFTAR KATALOG PRODUK (TAMBAH / EDIT / HAPUS PRODUK DI SINI)
   --------------------------------------------------------------------------
   Cara pakai:
   1. Taruh foto produk di folder "assets/products/" (contoh: "canva.jpg")
   2. Tambah objek baru di dalam array CATALOG di bawah ini:
      - id          : angka unik berurutan (1, 2, 3, ...)
      - code        : nomor tampilan ("01", "02", "03", ...)
      - category    : "paid" (tombol Order WA) | "free" (tombol Download)
      - hasVariants : true (tampilkan pilihan varian) | false (sembunyikan)
      - tags        : daftar varian (contoh: ["1 Bulan", "1 Tahun"]) atau []
      - downloadUrl : link download langsung (khusus category: "free")
      - image       : path foto di folder "assets/products/nama-file.jpg"
   ========================================================================== */
const CATALOG = [
  {
    id: 1,
    code: "01",
    title: "Origo Stream Panel",
    category: "paid",
    label: "Paid",
    badge: "PAID",
    speed: "Instant",
    price: "Mulai Rp 1.500",
    hasVariants: true,
    tags: ["LifeTimme", "7days", "14days", "30days"],
    image: "assets/products/strim.jpg",
    desc: "Stream panel External dengan tecnology hiding procces untuk kebutuhan aim freefire mu!"
  },

  {
    id: 2,
    code: "02",
    title: "Xmod Mlbb crackk",
    category: "free",
    label: "Free",
    badge: "FREE",
    speed: "Langsung Download",
    price: "Gratis",
    hasVariants: false,
    tags: [],
    downloadUrl: "https://sub2unlock.com/Gp0Mqo",
    image: "assets/products/xmod.png",
    desc: "Mod menu ml dengan banyak menu di dalamnya, termasuk fitur unclock skinn dan auto aim. versi crack yaa"
  },

  {
    id: 3,
    code: "03",
    title: "ZytronCRack By BangTohirr",
    category: "free",
    label: "Free",
    badge: "FREE",
    speed: "Langsung Download",
    price: "Gratis",
    hasVariants: false,
    tags: [],
    downloadUrl: "https://sub2unlock.com/0vl6SN",
    image: "assets/products/crack.png",
    desc: "Mod Freefire Android dengan banyak menu, yang di crack oleh bang tohirr"
  },

  {
    id: 4,
    code: "04",
    title: "Grafik minecraft all gpu",
    category: "free",
    label: "Free",
    badge: "FREE",
    speed: "Langsung Download",
    price: "Gratis",
    hasVariants: false,
    tags: [],
    downloadUrl: "https://www.mediafire.com/file/habonoum0awgxjf/GRAFIK_MC_DESEMBER_BY_%2540frbyannqt.zip/file",
    image: "assets/products/mc.png",
    desc: "Beberapa Tools optimizer untuk optimisasi pc kamu! (gunakan christitus tools terlebih dahulu)"
  },

  {
    id: 5,
    code: "05",
    title: "Optimizer tools",
    category: "free",
    label: "Free",
    badge: "FREE",
    speed: "Langsung Download",
    price: "Gratis",
    hasVariants: false,
    tags: [],
    downloadUrl: "https://www.mediafire.com/file/q9dstmfrq0wxdub/Free_Optimizer.7z/file",
    image: "assets/products/optimizer.png",
    desc: "Beberapa Tools optimizer untuk optimisasi pc kamu! (gunakan christitus tools terlebih dahulu)"
  },

  {
    id: 6,
    code: "06",
    title: "Origo Free Version Panel",
    category: "free",
    label: "Free",
    badge: "FREE",
    speed: "Langsung Download",
    price: "Gratis",
    hasVariants: true,
    tags: ["Windows10", "winxp (wkwk)", "Windows11"],
    downloadUrl: "https://sub2unlock.com/wqKt23x",
    image: "assets/products/derag.png",
    desc: "Panel bansos dari admin, safe harusnya (harusnya) tes di akun kecil dulu wkwk"
  }
];
