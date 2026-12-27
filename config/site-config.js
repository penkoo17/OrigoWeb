/* ==========================================================================
   ORIGO — PENGATURAN UTAMA WEBSITE (EDIT NOMOR WA, TEKS, & ARTWORK DI SINI)
   ========================================================================== */
const SITE_CONFIG = {
  // Nomor WhatsApp admin (format internasional tanpa "+" atau spasi)
  whatsappNumber: "6289507283606",

  // Tampilan nomor yang disalin saat klik tombol "Salin Nomor / Salin WA"
  whatsappDisplay: "+62 895-0728-3606",

  // Pesan default saat klik tombol WhatsApp umum (navbar / footer / Need More)
  defaultWaMsg: "Halo ORIGO, saya ingin bertanya tentang katalog produk digital.",
  customRequestWaMsg: "Halo ORIGO, saya ingin request produk.",

  // Teks animasi bergantian di Hero Banner (baris merah miring)
  heroPhrases: [
    "crafted sharp.",
    "severed clean.",
    "instant access."
  ],

  // Teks & gambar kartu "Need more?" di katalog
  needMore: {
    eyebrow: "REQUEST KHUSUS",
    title: "Need more?",
    desc: "Cari produk digital lain? Chat langsung via WhatsApp.",
    desktopImage: "assets/origo/char-shh.jpg",
    mobileImage: "assets/origo/needmore-mobile.jpg"
  },

  // 2 Artwork Chisa di panel "Sharp. Direct. Minimal." (klik 01 / 02)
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
};

// Helper pembuat link WhatsApp otomatis
const waUrl = msg => `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;

// Ikon SVG bersama (Download & WhatsApp)
const DL_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 19h16"/></svg>`;
const WA_ICON_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.01c-.24.68-1.42 1.31-1.97 1.39-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.38 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.34.07.12.07.72-.17 1.4z"/></svg>`;
