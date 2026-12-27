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

  if (activeFilter === "all") {
    const nm = SITE_CONFIG.needMore;
    cards.push(`
      <a class="chisa-card" href="${waUrl(SITE_CONFIG.customRequestWaMsg)}" target="_blank" rel="noopener noreferrer">
        <span class="corner tl" aria-hidden="true"></span>
        <span class="corner br" aria-hidden="true"></span>
        <picture>
          <source media="(max-width: 600px)" srcset="${nm.mobileImage}">
          <img src="${nm.desktopImage}" alt="Chisa ORIGO">
        </picture>
        <div class="chisa-shade" aria-hidden="true"></div>
        <div class="chisa-top">
          <span>紅糸 // CUSTOM</span>
          <i class="star">✦</i>
        </div>
        <div class="chisa-bottom">
          <small>${nm.eyebrow}</small>
          <h3>${nm.title}</h3>
          <p>${nm.desc}</p>
          <span class="chisa-wa-cta">${WA_ICON_SVG}<span>Chat WhatsApp</span><i aria-hidden="true">↗</i></span>
        </div>
      </a>
    `);
  }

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

  document.getElementById("drawerCode").textContent = `${item.code} // ORIGO`;
  const bigCode = document.getElementById("drawerBigCode");
  if (bigCode) bigCode.textContent = item.code;
  const pagerCount = document.getElementById("drawerPagerCount");
  if (pagerCount) pagerCount.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(CATALOG.length).padStart(2, "0")}`;

  const img = document.getElementById("drawerImg");
  img.src = item.image; img.alt = item.title;
  document.getElementById("drawerBadge").textContent = item.badge;
  document.getElementById("drawerCat").textContent = item.label.toUpperCase();
  document.getElementById("drawerTitle").textContent = item.title;
  document.getElementById("drawerDesc").textContent = item.desc;
  document.getElementById("drawerSpeed").textContent = item.speed;
  document.getElementById("drawerPrice").textContent = item.price;

  if (dossierPick) dossierPick.hidden = !showVar;
  if (drawerNoteWrap) drawerNoteWrap.hidden = isFree;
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

function stepDrawer(delta) {
  if (activeDrawerId == null || CATALOG.length < 2) return;
  const idx = CATALOG.findIndex(p => p.id === activeDrawerId);
  const next = CATALOG[(idx + delta + CATALOG.length) % CATALOG.length];
  openDrawer(next.id);
}

function closeDrawer() {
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
document.getElementById("drawerPrev")?.addEventListener("click", () => stepDrawer(-1));
document.getElementById("drawerNext")?.addEventListener("click", () => stepDrawer(1));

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
drawerBackdrop?.addEventListener("click", closeDrawer);
document.addEventListener("keydown", e => {
  if (!drawer.classList.contains("open")) return;
  if (e.key === "Escape") closeDrawer();
  else if (document.activeElement !== drawerNoteInput) {
    if (e.key === "ArrowLeft") stepDrawer(-1);
    else if (e.key === "ArrowRight") stepDrawer(1);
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
