/* ==========================================================================
   ORIGO — Katalog Produk, Filter Paid/Free, Cart Dock, & Modal Detail Dossier
   ========================================================================== */
const productGrid = document.getElementById("productGrid");
const filterRow = document.getElementById("filterRow");
const filterIndicator = document.getElementById("filterIndicator");
const cartDock = document.getElementById("cartDock");
const cartCount = document.getElementById("cartCount");
const cartSummary = document.getElementById("cartSummary");
const cartSend = document.getElementById("cartSend");
const drawer = document.getElementById("productDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const copyBtn = document.getElementById("copyOrderBtn");
const copyText = document.getElementById("copyOrderText");
const drawerNoteInput = document.getElementById("drawerNote");
const drawerNoteWrap = document.getElementById("dossierNoteWrap");
const dossierPick = document.getElementById("dossierPick");
const drawerTagsWrap = document.getElementById("drawerTags");
const pickStatus = document.getElementById("pickStatus");
const drawerCartBtn = document.getElementById("drawerCartBtn");
const drawerCartText = document.getElementById("drawerCartText");
const drawerStage = document.getElementById("drawerStage");
const noteToggleBtn = document.getElementById("noteToggleBtn");
const dosFreeSpecs = document.getElementById("dosFreeSpecs");
const dosImgLightbox = document.getElementById("dosImgLightbox");
const dosImgLbSrc = document.getElementById("dosImgLbSrc");
const dosImgLbClose = document.getElementById("dosImgLbClose");

let activeFilter = "all";
let activeOrderMsg = "";
let activeDrawerId = null;
const selectedIds = new Set();
const pickedTags = new Set();

function syncIndicator() {
  const active = filterRow?.querySelector(".filter-tab.active");
  if (!active || !filterIndicator) return;
  filterIndicator.style.width = `${active.offsetWidth}px`;
  filterIndicator.style.transform = `translateX(${active.offsetLeft}px)`;
}

function updateCartDock() {
  const items = CATALOG.filter(i => selectedIds.has(i.id));
  const n = items.length;
  cartCount.textContent = String(n);
  cartSummary.textContent = n === 1 ? items[0].title : `${n} produk dipilih`;

  const lines = items.map((it, idx) => `${idx + 1}. ${it.title} (${it.price})`).join("\n");
  cartSend.href = waUrl(`Halo ORIGO, saya ingin order produk berikut:\n\n${lines}\n\nBoleh minta info stok & totalnya?`);
  cartSend.target = "_blank";
  cartSend.rel = "noopener noreferrer";

  cartDock.classList.toggle("show", n > 0);
  cartDock.setAttribute("aria-hidden", String(n === 0));

  const navCartBtn = document.getElementById("loomCartBtn");
  const navCartCount = document.getElementById("loomCartCount");
  if (navCartBtn && navCartCount) {
    navCartCount.textContent = String(n);
    navCartBtn.hidden = n === 0;
  }
}

function getDownloadUrl(item) {
  if (!item) return "#";
  const foundKey = Object.keys(item).find(k => /^(downloadurl|url|link)$/i.test(k));
  return (foundKey && item[foundKey]) ? item[foundKey] : "#";
}

function renderCatalog() {
  const list = CATALOG.filter(i => activeFilter === "all" || i.category === activeFilter);
  const cards = list.map((item, i) => {
    const isFree = item.category === "free";
    const added = !isFree && selectedIds.has(item.id);
    const actionHref = isFree
      ? getDownloadUrl(item)
      : waUrl(`Halo ORIGO, saya ingin order:\n\nProduk: ${item.title}${item.hasVariants ? "\nPilihan / Paket: [tuliskan kebutuhan]" : ""}\n\nBoleh minta info stok & harganya?`);
    const addBtnHtml = isFree
      ? ""
      : `<button class="add-btn ${added ? "added" : ""}" type="button" data-cart="${item.id}" data-stop="true" title="${added ? "Hapus dari order" : "Tambah ke order"}" aria-label="${added ? "Hapus dari order" : "Tambah ke order"}">+</button>`;
    const ctaHtml = isFree
      ? `<a class="mini-btn mini-crimson" href="${actionHref}" target="_blank" rel="noopener noreferrer" data-stop="true">${DL_ICON_SVG}<span>Download</span></a>`
      : `<a class="mini-btn mini-crimson" href="${actionHref}" target="_blank" rel="noopener noreferrer" data-stop="true">Order ↗</a>`;

    return `
      <article class="product-card ${added ? "in-cart" : ""}" data-id="${item.id}" tabindex="0" role="button" style="--d:${i * 0.06}s">
        <div class="card-media">
          ${addBtnHtml}
          <span class="card-code">${item.code}</span>
          <img src="${item.image}" alt="${item.title}">
        </div>
        <div class="card-body">
          <span class="card-cat">${item.label}</span>
          <h3 class="card-title">${item.title}</h3>
          <p class="card-desc">${item.desc}</p>
          <div class="card-tags">${(item.tags || []).map(t => `<span>${t}</span>`).join("")}</div>
          <div class="card-foot">
            <span class="card-price">${item.price}</span>
            <div class="card-btns">
              <button class="mini-btn mini-line" type="button" data-open="${item.id}">Detail</button>
              ${ctaHtml}
            </div>
          </div>
        </div>
      </article>
    `;
  });

  productGrid.innerHTML = cards.join("");
}

function setCatalogFilter(filterVal) {
  activeFilter = filterVal;
  filterRow?.querySelectorAll(".filter-tab").forEach(b => b.classList.toggle("active", b.dataset.filter === filterVal));
  document.querySelectorAll("#deckFilters .deck-pill").forEach(b => b.classList.toggle("active", b.dataset.deckFilter === filterVal));
  syncIndicator();
  renderCatalog();
}

function syncDrawerOrder() {
  const item = CATALOG.find(p => p.id === activeDrawerId);
  if (!item) return;
  const wa = document.getElementById("drawerWa");
  const isFree = item.category === "free";

  if (isFree) {
    const dlLink = getDownloadUrl(item);
    activeOrderMsg = dlLink;
    if (wa) {
      wa.href = dlLink;
      wa.target = "_blank";
      wa.rel = "noopener noreferrer";
      wa.innerHTML = `${DL_ICON_SVG}<span>Download Gratis</span>`;
    }
    return;
  }

  const chosen = Array.from(pickedTags);
  const note = drawerNoteInput?.value.trim() || "";
  const showVar = Boolean(item.hasVariants && item.tags && item.tags.length);
  const choiceLine = showVar
    ? `\nPilihan / Paket: ${chosen.length ? chosen.join(", ") : "[tuliskan kebutuhan]"}`
    : "";
  const noteLine = note ? `\nCatatan: ${note}` : "";

  activeOrderMsg = `Halo ORIGO, saya ingin order:\n\nProduk: ${item.title}${choiceLine}${noteLine}\n\nBoleh minta info stok & harganya?`;
  if (wa) {
    wa.href = waUrl(activeOrderMsg);
    wa.target = "_blank";
    wa.rel = "noopener noreferrer";
    wa.innerHTML = `${WA_ICON_SVG}<span>Order via WhatsApp</span><i aria-hidden="true">↗</i>`;
  }
  if (pickStatus) {
    pickStatus.textContent = chosen.length ? `${chosen.length} dipilih` : "Tap untuk pilih";
  }
}

function syncDrawerCartBtn() {
  if (!drawerCartBtn || !drawerCartText || activeDrawerId == null) return;
  const item = CATALOG.find(p => p.id === activeDrawerId);
  const isFree = item?.category === "free";
  drawerCartBtn.hidden = isFree;
  if (isFree) return;
  const added = selectedIds.has(activeDrawerId);
  drawerCartBtn.classList.toggle("in-cart", added);
  drawerCartText.textContent = added ? "✓ Di Order" : "+ Gabung";
}

function openDrawer(id) {
  const idx = CATALOG.findIndex(p => p.id === Number(id));
  if (idx === -1) return;
  const item = CATALOG[idx];
  const isFree = item.category === "free";
  const showVar = Boolean(item.hasVariants && item.tags && item.tags.length);

  activeDrawerId = item.id;
  pickedTags.clear();
  if (drawerNoteInput) drawerNoteInput.value = "";
  if (drawerNoteWrap) drawerNoteWrap.classList.remove("note-open");
  noteToggleBtn?.setAttribute("aria-expanded", "false");

  const codeStr = item.code || String(idx + 1).padStart(2, "0");
  document.getElementById("drawerCode").textContent = `紅糸 · ${codeStr}`;

  const img = document.getElementById("drawerImg");
  if (img) {
    img.src = item.image;
    img.alt = item.title;
  }

  const badgeEl = document.getElementById("drawerBadge");
  if (badgeEl) {
    badgeEl.textContent = item.badge;
    badgeEl.classList.toggle("is-free", isFree);
  }

  const catEl = document.getElementById("drawerCat");
  if (catEl) catEl.textContent = isFree ? "AKSES" : "ESTIMASI";
  document.getElementById("drawerTitle").textContent = item.title;
  document.getElementById("drawerDesc").textContent = item.desc;
  document.getElementById("drawerSpeed").textContent = item.speed;
  document.getElementById("drawerPrice").textContent = item.price;
  const speedMob = document.getElementById("drawerSpeedMob");
  if (speedMob) speedMob.textContent = item.speed;
  const priceMob = document.getElementById("drawerPriceMob");
  if (priceMob) priceMob.textContent = item.price;

  if (dossierPick) dossierPick.hidden = !showVar;
  if (drawerNoteWrap) drawerNoteWrap.hidden = isFree;
  if (dosFreeSpecs) dosFreeSpecs.hidden = !isFree;
  if (drawerTagsWrap) {
    drawerTagsWrap.innerHTML = showVar
      ? item.tags.map(t => `<button class="pick-chip" type="button" data-pick="${t}"><i aria-hidden="true"></i><span>${t}</span></button>`).join("")
      : "";
  }

  syncDrawerOrder();
  syncDrawerCartBtn();

  if (copyText) copyText.textContent = isFree ? "Salin Link" : "Salin";
  drawer.classList.add("open");
  drawerBackdrop.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
}

function setImgLightbox(open) {
  if (!dosImgLightbox) return;
  dosImgLightbox.classList.toggle("open", open);
  dosImgLightbox.setAttribute("aria-hidden", String(!open));
}

function closeDrawer() {
  setImgLightbox(false);
  drawer.classList.remove("open");
  drawerBackdrop.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
}

// Event Listeners
filterRow?.addEventListener("click", e => {
  const btn = e.target.closest("[data-filter]");
  if (btn) setCatalogFilter(btn.dataset.filter);
});

productGrid?.addEventListener("click", e => {
  const cartBtn = e.target.closest("[data-cart]");
  if (cartBtn) {
    e.stopPropagation();
    const id = Number(cartBtn.dataset.cart);
    if (selectedIds.has(id)) selectedIds.delete(id);
    else selectedIds.add(id);
    renderCatalog();
    updateCartDock();
    return;
  }
  if (e.target.closest("[data-stop]")) return;
  const openBtn = e.target.closest("[data-open]");
  if (openBtn) { openDrawer(openBtn.dataset.open); return; }
  const card = e.target.closest(".product-card[data-id]");
  if (card) openDrawer(card.dataset.id);
});

productGrid?.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest(".product-card[data-id]");
    if (card) { e.preventDefault(); openDrawer(card.dataset.id); }
  }
});

drawerTagsWrap?.addEventListener("click", e => {
  const chip = e.target.closest("[data-pick]");
  if (!chip) return;
  const val = chip.dataset.pick;
  if (pickedTags.has(val)) pickedTags.delete(val);
  else pickedTags.add(val);
  chip.classList.toggle("selected", pickedTags.has(val));
  syncDrawerOrder();
});

drawerNoteInput?.addEventListener("input", syncDrawerOrder);

noteToggleBtn?.addEventListener("click", () => {
  if (!drawerNoteWrap) return;
  const open = !drawerNoteWrap.classList.contains("note-open");
  drawerNoteWrap.classList.toggle("note-open", open);
  noteToggleBtn.setAttribute("aria-expanded", String(open));
  if (open) setTimeout(() => drawerNoteInput?.focus(), 140);
});

// Click/Tap Product Art Inside Modal to Open Full-Resolution Inspector
drawerStage?.addEventListener("click", () => {
  const img = document.getElementById("drawerImg");
  if (!img?.src || !dosImgLbSrc) return;
  dosImgLbSrc.src = img.src;
  dosImgLbSrc.alt = img.alt;
  setImgLightbox(true);
});
dosImgLbClose?.addEventListener("click", () => setImgLightbox(false));
dosImgLightbox?.addEventListener("click", e => {
  if (e.target === dosImgLightbox) setImgLightbox(false);
});

drawerCartBtn?.addEventListener("click", () => {
  if (activeDrawerId == null) return;
  if (selectedIds.has(activeDrawerId)) selectedIds.delete(activeDrawerId);
  else selectedIds.add(activeDrawerId);
  renderCatalog();
  updateCartDock();
  syncDrawerCartBtn();
});

document.getElementById("cartClear")?.addEventListener("click", () => {
  selectedIds.clear();
  renderCatalog();
  updateCartDock();
  syncDrawerCartBtn();
});

document.getElementById("drawerClose")?.addEventListener("click", closeDrawer);
document.getElementById("drawerCloseMob")?.addEventListener("click", closeDrawer);
drawerBackdrop?.addEventListener("click", closeDrawer);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (dosImgLightbox?.classList.contains("open")) setImgLightbox(false);
    else if (drawer.classList.contains("open")) closeDrawer();
  }
});

copyBtn?.addEventListener("click", async () => {
  const item = CATALOG.find(p => p.id === activeDrawerId);
  const defaultLabel = item?.category === "free" ? "Salin Link" : "Salin";
  try {
    await navigator.clipboard.writeText(activeOrderMsg);
    copyText.textContent = "Tersalin ✓";
    setTimeout(() => { copyText.textContent = defaultLabel; }, 1600);
  } catch { copyText.textContent = "Gagal"; }
});

window.addEventListener("resize", syncIndicator);
renderCatalog();
requestAnimationFrame(syncIndicator);
window.addEventListener("load", syncIndicator);

// Dedicated Interactive "Need More?" Concierge Band (PC & Mobile)
(() => {
  const chipsWrap = document.getElementById("conciergeChips");
  const input = document.getElementById("conciergeInput");
  const waBtn = document.getElementById("conciergeWa");
  const waText = document.getElementById("conciergeWaText");
  if (!waBtn) return;

  const pickedTopics = new Set();

  function syncConciergeWa() {
    const note = input?.value.trim() || "";
    const topics = Array.from(pickedTopics);
    const parts = [];
    if (topics.length) parts.push(`Kategori: ${topics.join(", ")}`);
    if (note) parts.push(`Detail: ${note}`);

    const msg = parts.length
      ? `Halo ORIGO, saya ingin request produk digital:\n\n${parts.join("\n")}\n\nApakah tersedia?`
      : SITE_CONFIG.customRequestWaMsg;

    waBtn.href = waUrl(msg);
    if (waText) {
      waText.textContent = parts.length ? "Kirim Request WA" : "Chat WhatsApp";
    }
  }

  chipsWrap?.addEventListener("click", e => {
    const chip = e.target.closest("[data-topic]");
    if (!chip) return;
    const val = chip.dataset.topic;
    if (pickedTopics.has(val)) pickedTopics.delete(val);
    else pickedTopics.add(val);
    chip.classList.toggle("selected", pickedTopics.has(val));
    syncConciergeWa();
  });

  input?.addEventListener("input", syncConciergeWa);
  input?.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      window.open(waBtn.href, "_blank", "noopener,noreferrer");
    }
  });

  syncConciergeWa();
})();

// Mobile-Only Draggable Floating "Need More?" Orb + Minimalist Concierge Popup
(() => {
  const orbWrap = document.getElementById("mReqOrbWrap");
  const orbBtn = document.getElementById("mReqOrb");
  const whisper = document.getElementById("mOrbWhisper");
  const popup = document.getElementById("mReqPopup");
  const backdrop = document.getElementById("mReqBackdrop");
  const closeBtn = document.getElementById("mReqClose");
  const reqChips = document.getElementById("mReqChips");
  const reqInput = document.getElementById("mReqInput");
  const reqWa = document.getElementById("mReqWa");
  const reqWaText = document.getElementById("mReqWaText");

  if (!orbWrap || !orbBtn || !popup) return;

  const isMob = () => window.matchMedia("(max-width: 600px)").matches;
  const mTopics = new Set();

  // Show "Need more?" whisper for 5.8s on load, then gently re-peek once when user reaches bottom of catalog
  let orbInteracted = false;
  let scrollPeeked = false;
  let whisperTimer = setTimeout(() => whisper?.classList.add("hide"), 5800);

  window.addEventListener("scroll", () => {
    if (!isMob() || orbInteracted || scrollPeeked || document.body.classList.contains("mobile-pay-tab")) return;
    if (window.scrollY > 240) {
      scrollPeeked = true;
      whisper?.classList.remove("hide");
      clearTimeout(whisperTimer);
      whisperTimer = setTimeout(() => whisper?.classList.add("hide"), 3400);
    }
  }, { passive: true });

  function syncMobReqWa() {
    if (!reqWa) return;
    const note = reqInput?.value.trim() || "";
    const list = Array.from(mTopics);
    const parts = [];
    if (list.length) parts.push(`Kategori: ${list.join(", ")}`);
    if (note) parts.push(`Detail: ${note}`);
    const msg = parts.length
      ? `Halo ORIGO, saya ingin request produk digital:\n\n${parts.join("\n")}\n\nApakah tersedia?`
      : SITE_CONFIG.customRequestWaMsg;
    reqWa.href = waUrl(msg);
    if (reqWaText) reqWaText.textContent = parts.length ? "Kirim Request WA" : "Chat WhatsApp";
  }

  reqChips?.addEventListener("click", e => {
    const btn = e.target.closest("[data-mtopic]");
    if (!btn) return;
    const val = btn.dataset.mtopic;
    if (mTopics.has(val)) mTopics.delete(val);
    else mTopics.add(val);
    btn.classList.toggle("selected", mTopics.has(val));
    syncMobReqWa();
  });
  reqInput?.addEventListener("input", syncMobReqWa);
  syncMobReqWa();

  function setPopupOpen(open) {
    popup.classList.toggle("open", open);
    backdrop?.classList.toggle("open", open);
    popup.setAttribute("aria-hidden", String(!open));
    backdrop?.setAttribute("aria-hidden", String(!open));
    orbBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      orbInteracted = true;
      clearTimeout(whisperTimer);
      whisper?.classList.add("hide");
    }
  }

  closeBtn?.addEventListener("click", () => setPopupOpen(false));
  backdrop?.addEventListener("click", () => setPopupOpen(false));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && popup.classList.contains("open")) setPopupOpen(false);
  });

  // Free Draggable Orb With Magnetic Left/Right Screen Edge Snap!
  let dragging = false, moved = false;
  let startX = 0, startY = 0, origLeft = 0, origTop = 0;

  orbBtn.addEventListener("pointerdown", e => {
    if (!isMob()) return;
    const rect = orbBtn.getBoundingClientRect();
    dragging = true;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
    origLeft = rect.left;
    origTop = rect.top;

    orbInteracted = true;
    clearTimeout(whisperTimer);
    whisper?.classList.add("hide");
    orbWrap.classList.add("is-dragging");
    orbWrap.style.right = "auto";
    orbWrap.style.bottom = "auto";
    orbWrap.style.left = `${origLeft}px`;
    orbWrap.style.top = `${origTop}px`;
    orbBtn.setPointerCapture?.(e.pointerId);
  });

  orbBtn.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) moved = true;
    if (!moved) return;

    const pad = 10;
    const maxL = window.innerWidth - 54 - pad;
    const maxT = window.innerHeight - 54 - 80;
    const nextL = Math.max(pad, Math.min(maxL, origLeft + dx));
    const nextT = Math.max(16, Math.min(maxT, origTop + dy));
    orbWrap.style.left = `${nextL}px`;
    orbWrap.style.top = `${nextT}px`;
  });

  function finishOrbDrag(e) {
    if (!dragging) return;
    dragging = false;
    orbWrap.classList.remove("is-dragging");
    orbBtn.releasePointerCapture?.(e.pointerId);

    if (!moved) {
      // Genuine tap -> open minimalist Concierge Popup!
      const rect = orbBtn.getBoundingClientRect();
      const snapRight = rect.left + rect.width * 0.5 >= window.innerWidth * 0.5;
      orbWrap.classList.toggle("on-left", !snapRight);
      setPopupOpen(!popup.classList.contains("open"));
      return;
    }

    // Snap smoothly to nearest left or right screen edge
    const rect = orbBtn.getBoundingClientRect();
    const snapLeft = rect.left + rect.width * 0.5 < window.innerWidth * 0.5;
    const edgePad = 14;
    const targetL = snapLeft ? edgePad : window.innerWidth - 54 - edgePad;
    const clampedT = Math.max(18, Math.min(window.innerHeight - 134, rect.top));
    orbWrap.classList.toggle("on-left", snapLeft);
    orbWrap.style.left = `${targetL}px`;
    orbWrap.style.top = `${clampedT}px`;
  }

  orbBtn.addEventListener("pointerup", finishOrbDrag);
  orbBtn.addEventListener("pointercancel", finishOrbDrag);
})();
