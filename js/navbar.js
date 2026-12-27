/* ==========================================================================
   ORIGO — Crimson Loom Morphing Navbar, Command Deck & Mobile Payment Tab
   ========================================================================== */
(() => {
  const scrollLine = document.getElementById("scrollLine");
  const loomProgress = document.getElementById("loomProgress");
  const shell = document.getElementById("loomShell");
  const backdrop = document.getElementById("loomBackdrop");
  const nodesWrap = document.getElementById("loomNodes");
  const clasp = document.getElementById("loomClasp");
  const chapterTrack = document.getElementById("loomChapterTrack");
  const deckBtn = document.getElementById("loomDeckBtn");
  const deckLabel = document.getElementById("loomDeckLabel");
  const deck = document.getElementById("loomDeck");
  const deckProducts = document.getElementById("deckProducts");
  const deckFilters = document.getElementById("deckFilters");
  const deckCopyWa = document.getElementById("deckCopyWa");
  const deckCopyWaText = document.getElementById("deckCopyWaText");
  const deckTopBtn = document.getElementById("deckTopBtn");
  const navCartBtn = document.getElementById("loomCartBtn");
  const threadCanvas = document.getElementById("loomThreadCanvas");
  const loomBrand = document.getElementById("loomBrand");

  function onScrollProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (scrollLine) scrollLine.style.transform = `scaleX(${pct})`;
    if (loomProgress) loomProgress.style.transform = `scaleX(${pct})`;
  }
  window.addEventListener("scroll", onScrollProgress, { passive: true });
  onScrollProgress();

  if (!shell || !nodesWrap || !clasp) return;

  const nodes = Array.from(nodesWrap.querySelectorAll(".loom-node"));
  const deckChaps = Array.from(document.querySelectorAll(".deck-chap"));
  const isMobileView = () => window.matchMedia("(max-width: 600px)").matches;
  let activeIdx = 0;
  let isExpanded = false;

  // Render live catalog shortcuts inside the Command Deck
  if (deckProducts) {
    deckProducts.innerHTML = CATALOG.map(item => `
      <button class="deck-prod" type="button" data-deck-open="${item.id}">
        <img src="${item.image}" alt="${item.title}">
        <span class="deck-prod-info">
          <strong>${item.title}</strong>
          <small>${item.code} · ${item.price}</small>
        </span>
        <span class="deck-prod-badge">${item.badge}</span>
      </button>
    `).join("");

    deckProducts.addEventListener("click", e => {
      const btn = e.target.closest("[data-deck-open]");
      if (!btn) return;
      setExpanded(false);
      openDrawer(btn.dataset.deckOpen);
    });
  }

  // Real-time crimson silk thread physics inside navbar
  let pluckAmp = 0, sparkFrom = 0.5, sparkTo = 0.5, sparkProg = 1, activeNormX = 0.5;

  function getNodeNormX(el) {
    if (!threadCanvas || !el) return 0.5;
    const barRect = threadCanvas.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    if (barRect.width <= 0 || elRect.width <= 0) return 0.5;
    return Math.min(0.95, Math.max(0.05, (elRect.left + elRect.width * 0.5 - barRect.left) / barRect.width));
  }

  function triggerPluck(targetEl, forceFull) {
    const nextX = forceFull ? 0.5 : getNodeNormX(targetEl);
    sparkFrom = activeNormX;
    sparkTo = nextX;
    activeNormX = nextX;
    sparkProg = 0;
    pluckAmp = forceFull ? 8.5 : 6.2;
  }

  if (threadCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const tCtx = threadCanvas.getContext("2d");
    let tw = 0, th = 0, tt = 0;

    function sizeThread() {
      const rect = threadCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      tw = rect.width;
      th = rect.height;
      threadCanvas.width = Math.round(tw * dpr);
      threadCanvas.height = Math.round(th * dpr);
      tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    sizeThread();
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(sizeThread).observe(threadCanvas);
    window.addEventListener("resize", sizeThread);

    function drawThread() {
      tt += 0.032;
      if (tw > 0 && th > 0) {
        tCtx.clearRect(0, 0, tw, th);
        const curEl = nodes[activeIdx];
        if (curEl && curEl.offsetWidth > 0) {
          activeNormX += (getNodeNormX(curEl) - activeNormX) * 0.14;
        }
        pluckAmp *= 0.915;
        if (sparkProg < 1) sparkProg = Math.min(1, sparkProg + 0.055);

        const midY = th * 0.5;
        const focusX = activeNormX * tw;

        tCtx.beginPath();
        for (let x = 0; x <= tw; x += 6) {
          const u = x / tw;
          const env = Math.sin(u * Math.PI);
          const y = midY + 4 + Math.sin(u * 10 - tt * 1.1) * 2.2 * env + Math.sin(u * 18 + tt * 2.8) * pluckAmp * 0.55 * env;
          if (x === 0) tCtx.moveTo(x, y); else tCtx.lineTo(x, y);
        }
        tCtx.strokeStyle = "rgba(230, 30, 67, 0.14)";
        tCtx.lineWidth = 0.85;
        tCtx.stroke();

        tCtx.beginPath();
        for (let x = 0; x <= tw; x += 5) {
          const u = x / tw;
          const env = Math.sin(u * Math.PI);
          const dist = Math.abs(x - focusX) / Math.max(120, tw * 0.35);
          const bow = Math.exp(-dist * dist * 2.4) * Math.sin(tt * 1.4) * 2.8;
          const y = midY + Math.sin(u * 6 + tt * 0.9) * 1.8 * env + bow + Math.sin(u * 14 - tt * 4.5) * pluckAmp * env;
          if (x === 0) tCtx.moveTo(x, y); else tCtx.lineTo(x, y);
        }
        const grad = tCtx.createLinearGradient(0, 0, tw, 0);
        grad.addColorStop(0, "rgba(230, 30, 67, 0.03)");
        grad.addColorStop(Math.max(0.06, Math.min(0.94, activeNormX)), "rgba(230, 30, 67, 0.42)");
        grad.addColorStop(1, "rgba(230, 30, 67, 0.04)");
        tCtx.strokeStyle = grad;
        tCtx.lineWidth = 1.15;
        tCtx.stroke();

        if (sparkProg < 1) {
          const ease = 1 - Math.pow(1 - sparkProg, 3);
          const sx = (sparkFrom + (sparkTo - sparkFrom) * ease) * tw;
          const sy = midY + Math.sin(ease * Math.PI) * -6;
          const alpha = Math.sin(sparkProg * Math.PI);
          const glow = tCtx.createRadialGradient(sx, sy, 0, sx, sy, 14);
          glow.addColorStop(0, `rgba(255, 190, 205, ${0.95 * alpha})`);
          glow.addColorStop(0.35, `rgba(230, 30, 67, ${0.65 * alpha})`);
          glow.addColorStop(1, "rgba(230, 30, 67, 0)");
          tCtx.fillStyle = glow;
          tCtx.beginPath();
          tCtx.arc(sx, sy, 14, 0, Math.PI * 2);
          tCtx.fill();
        }
      }
      requestAnimationFrame(drawThread);
    }
    requestAnimationFrame(drawThread);
  }

  function positionClasp(el) {
    if (!el || el.offsetWidth === 0) return;
    clasp.style.width = `${el.offsetWidth}px`;
    clasp.style.transform = `translateX(${el.offsetLeft}px)`;
  }

  function setActiveChapter(idx, shouldPluck = false) {
    const changed = idx !== activeIdx;
    activeIdx = idx;
    const targetNode = nodes[idx] || nodes[0];
    nodes.forEach((n, i) => n.classList.toggle("active", i === idx));
    deckChaps.forEach((c, i) => c.classList.toggle("active", i === idx));
    positionClasp(targetNode);
    if (chapterTrack) chapterTrack.style.transform = `translateY(-${idx * 16}px)`;
    if (shouldPluck || changed) triggerPluck(targetNode, false);
  }

  function setExpanded(open) {
    isExpanded = open;
    shell.classList.toggle("is-expanded", open);
    backdrop?.classList.toggle("open", open);
    deckBtn?.setAttribute("aria-expanded", String(open));
    deck?.setAttribute("aria-hidden", String(!open));
    if (deckLabel) deckLabel.textContent = open ? "Tutup" : "Index";
    if (open) triggerPluck(nodes[activeIdx], true);
  }

  function setMobilePayTab(on) {
    document.body.classList.toggle("mobile-pay-tab", Boolean(on && isMobileView()));
    if (on && isMobileView()) {
      document.getElementById("arsip")?.classList.add("in-view");
      window.scrollTo({ top: 0, behavior: "instant" });
      onScrollProgress();
    }
  }

  function handleChapterNav(e, i) {
    if (isMobileView()) {
      if (i === 2) {
        e.preventDefault();
        setMobilePayTab(true);
        setActiveChapter(2, true);
        if (isExpanded) setExpanded(false);
        return;
      }
      if (document.body.classList.contains("mobile-pay-tab")) {
        e.preventDefault();
        setMobilePayTab(false);
        setActiveChapter(i, true);
        if (isExpanded) setExpanded(false);
        requestAnimationFrame(() => {
          if (i === 0) window.scrollTo({ top: 0, behavior: "smooth" });
          else document.getElementById("katalog")?.scrollIntoView({ behavior: "smooth" });
        });
        return;
      }
    }
    setActiveChapter(i, true);
    if (isExpanded) setExpanded(false);
  }

  loomBrand?.addEventListener("click", e => handleChapterNav(e, 0));
  nodes.forEach((node, i) => node.addEventListener("click", e => handleChapterNav(e, i)));
  deckChaps.forEach((link, i) => link.addEventListener("click", e => handleChapterNav(e, i)));

  deckBtn?.addEventListener("click", () => setExpanded(!isExpanded));
  backdrop?.addEventListener("click", () => setExpanded(false));

  deckFilters?.addEventListener("click", e => {
    const btn = e.target.closest("[data-deck-filter]");
    if (!btn) return;
    setMobilePayTab(false);
    setCatalogFilter(btn.dataset.deckFilter);
    setExpanded(false);
    setActiveChapter(1, true);
    requestAnimationFrame(() => document.getElementById("katalog")?.scrollIntoView({ behavior: "smooth" }));
  });

  deckCopyWa?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.whatsappDisplay);
      if (deckCopyWaText) deckCopyWaText.textContent = "Tersalin ✓";
      setTimeout(() => { if (deckCopyWaText) deckCopyWaText.textContent = "Salin Nomor"; }, 1600);
    } catch {
      if (deckCopyWaText) deckCopyWaText.textContent = SITE_CONFIG.whatsappDisplay;
    }
  });

  deckTopBtn?.addEventListener("click", () => {
    setMobilePayTab(false);
    setExpanded(false);
    setActiveChapter(0, true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  navCartBtn?.addEventListener("click", () => {
    setMobilePayTab(false);
    if (isExpanded) setExpanded(false);
    requestAnimationFrame(() => document.getElementById("katalog")?.scrollIntoView({ behavior: "smooth" }));
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && isExpanded) setExpanded(false);
  });

  // Interactive payment tile picker & quick copy for Mobile Payment Tab
  const payGrid = document.getElementById("payGrid");
  const mPayWaBtn = document.getElementById("mPayWaBtn");
  const mPayWaLabel = document.getElementById("mPayWaLabel");
  const mPayCopyBtn = document.getElementById("mPayCopyBtn");
  const mPayCopyText = document.getElementById("mPayCopyText");
  let pickedPayMethod = "";

  payGrid?.addEventListener("click", e => {
    const tile = e.target.closest(".pay-tile[data-pay]");
    if (!tile || !isMobileView()) return;
    const method = tile.dataset.pay;
    pickedPayMethod = pickedPayMethod === method ? "" : method;
    payGrid.querySelectorAll(".pay-tile[data-pay]").forEach(t => {
      t.classList.toggle("is-picked", t.dataset.pay === pickedPayMethod);
    });
    if (mPayWaLabel) {
      mPayWaLabel.textContent = pickedPayMethod
        ? `Bayar via ${pickedPayMethod} · Chat WA`
        : "Konfirmasi Bayar via WA";
    }
    if (mPayWaBtn) {
      const msg = pickedPayMethod
        ? `Halo ORIGO, saya ingin konfirmasi pembayaran menggunakan ${pickedPayMethod}. Boleh minta info tujuan pembayarannya?`
        : "Halo ORIGO, saya ingin konfirmasi pembayaran untuk pesanan saya.";
      mPayWaBtn.href = waUrl(msg);
    }
  });

  mPayCopyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.whatsappDisplay);
      if (mPayCopyText) mPayCopyText.textContent = "Tersalin ✓";
      setTimeout(() => { if (mPayCopyText) mPayCopyText.textContent = "Salin WA"; }, 1600);
    } catch {
      if (mPayCopyText) mPayCopyText.textContent = SITE_CONFIG.whatsappDisplay;
    }
  });

  function onNavScroll() {
    shell.classList.toggle("is-compact", window.scrollY > 95);
    if (isMobileView() && document.body.classList.contains("mobile-pay-tab")) {
      if (activeIdx !== 2) setActiveChapter(2, false);
      return;
    }

    const katalogSec = document.getElementById("katalog");
    const arsipSec = document.getElementById("arsip");
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

    let idx = 0;
    if (window.scrollY >= 50) {
      if (!isMobileView() && (nearBottom || (arsipSec && arsipSec.getBoundingClientRect().top <= window.innerHeight * 0.42))) {
        idx = 2;
      } else if (katalogSec && katalogSec.getBoundingClientRect().top <= window.innerHeight * 0.42) {
        idx = 1;
      }
    }
    if (idx !== activeIdx) setActiveChapter(idx, false);
  }

  window.addEventListener("scroll", onNavScroll, { passive: true });
  window.addEventListener("resize", () => {
    if (!isMobileView()) document.body.classList.remove("mobile-pay-tab");
    positionClasp(nodes[activeIdx]);
  });

  requestAnimationFrame(() => {
    setActiveChapter(0, false);
    onNavScroll();
  });
  window.addEventListener("load", () => positionClasp(nodes[activeIdx]));
})();
