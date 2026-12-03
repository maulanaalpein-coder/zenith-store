(function () {
  "use strict";

  const gearList = Array.isArray(window.ZENITH_GEAR) ? window.ZENITH_GEAR : [];
  const config = window.ZENITH_CONFIG || {};

  const state = {
    category: "all",
    status: "all",
    sort: "default",
    query: "",
    cart: [],
    activeModalId: null,
    lastFocusedElement: null
  };

  // DOM References
  const catalogGrid = document.getElementById("catalog-grid");
  const catalogLoading = document.getElementById("catalog-loading");
  const catalogError = document.getElementById("catalog-error");
  const catalogEmpty = document.getElementById("catalog-empty");
  const searchInput = document.getElementById("search-input");
  const statusSelect = document.getElementById("status-select");
  const sortSelect = document.getElementById("sort-select");
  const categoryTabs = document.getElementById("category-tabs");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const refreshCatalogBtn = document.getElementById("refresh-catalog-btn");
  const retryCatalogBtn = document.getElementById("retry-catalog-btn");

  const cartCountEl = document.getElementById("cart-count");
  const cartListEl = document.getElementById("cart-list");
  const drawerEmptyEl = document.getElementById("drawer-empty");
  const summaryDaysEl = document.getElementById("summary-days");
  const drawerTotalPriceEl = document.getElementById("drawer-total-price");
  const waNoticeEl = document.getElementById("wa-placeholder-notice");
  const footerWaDisplayEl = document.getElementById("footer-wa-display");

  const productModal = document.getElementById("product-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalImg = document.getElementById("modal-img");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalPrice = document.getElementById("modal-price");
  const modalStatus = document.getElementById("modal-status");
  const modalDesc = document.getElementById("modal-desc");
  const modalSpecs = document.getElementById("modal-specs");
  const modalAddBtn = document.getElementById("modal-add-btn");
  const modalWaDirectBtn = document.getElementById("modal-wa-direct-btn");

  const bookingDrawer = document.getElementById("booking-drawer");
  const openDrawerBtn = document.getElementById("open-drawer-btn");
  const mobileOpenDrawerBtn = document.getElementById("mobile-open-drawer-btn");
  const closeDrawerBtn = document.getElementById("close-drawer-btn");
  const heroWaBtn = document.getElementById("hero-wa-btn");
  const faqWaBtn = document.getElementById("faq-wa-btn");
  const bottomWaBtn = document.getElementById("bottom-wa-btn");

  const bookingForm = document.getElementById("booking-form");
  const renterNameInput = document.getElementById("renter-name");
  const rentalDateInput = document.getElementById("rental-date");
  const rentalDaysInput = document.getElementById("rental-days");
  const rentalDestInput = document.getElementById("rental-destination");
  const bookingErrorEl = document.getElementById("booking-error");
  const bookingFeedbackEl = document.getElementById("booking-feedback");
  const copyOrderBtn = document.getElementById("copy-order-btn");

  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const faqList = document.getElementById("faq-list");

  function formatRupiah(amount) {
    return "Rp" + Number(amount || 0).toLocaleString("id-ID");
  }

  function isConfiguredWaNumber() {
    return typeof config.whatsappNumber === "string" && /^62\d{8,14}$/.test(config.whatsappNumber);
  }

  function initConfigIndicators() {
    if (isConfiguredWaNumber()) {
      waNoticeEl.hidden = true;
      footerWaDisplayEl.textContent = config.whatsappNumber;
    } else {
      waNoticeEl.hidden = false;
      footerWaDisplayEl.textContent = "[" + (config.whatsappNumber || "NOMOR_WA_TOKO") + "]";
    }

    // Set default minimum rental date to today
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const isoToday = yyyy + "-" + mm + "-" + dd;
    rentalDateInput.min = isoToday;
    if (!rentalDateInput.value) {
      rentalDateInput.value = isoToday;
    }
  }

  function getFilteredGear() {
    const queryLower = state.query.trim().toLowerCase();

    const filtered = gearList.filter(function (item) {
      if (state.category !== "all" && item.category !== state.category) {
        return false;
      }
      if (state.status !== "all" && item.status !== state.status) {
        return false;
      }
      if (queryLower) {
        const haystack = (item.name + " " + item.categoryLabel + " " + item.summary).toLowerCase();
        if (!haystack.includes(queryLower)) {
          return false;
        }
      }
      return true;
    });

    if (state.sort === "price-asc") {
      filtered.sort(function (a, b) { return a.price - b.price; });
    } else if (state.sort === "price-desc") {
      filtered.sort(function (a, b) { return b.price - a.price; });
    } else if (state.sort === "name-asc") {
      filtered.sort(function (a, b) { return a.name.localeCompare(b.name, "id"); });
    }

    return filtered;
  }

  function renderCatalog() {
    catalogError.hidden = true;
    catalogLoading.hidden = true;

    if (!gearList.length) {
      catalogGrid.innerHTML = "";
      catalogEmpty.hidden = true;
      catalogError.hidden = false;
      return;
    }

    const items = getFilteredGear();

    if (!items.length) {
      catalogGrid.innerHTML = "";
      catalogEmpty.hidden = false;
      return;
    }

    catalogEmpty.hidden = true;

    const fragment = document.createDocumentFragment();
    items.forEach(function (item) {
      const inCart = state.cart.find(function (entry) { return entry.id === item.id; });
      const card = document.createElement("article");
      card.className = "gear-card";

      const statusClass = item.status === "package" ? "status-package" : "status-available";
      const addBtnText = inCart ? "Di Daftar (" + inCart.qty + ")" : "+ Pilih";
      const addBtnClass = inCart ? "btn btn-primary btn-sm" : "btn btn-accent btn-sm";

      card.innerHTML =
        '<div class="gear-media">' +
          '<img src="' + item.image + '" alt="' + escapeHtml(item.name) + '" width="800" height="600" loading="lazy" />' +
        "</div>" +
        '<div class="gear-body">' +
          '<div class="gear-meta">' +
            '<span class="gear-cat">' + escapeHtml(item.categoryLabel) + "</span>" +
            '<span class="status-tag ' + statusClass + '">' +
              '<span class="status-dot" aria-hidden="true"></span>' +
              escapeHtml(item.statusLabel) +
            "</span>" +
          "</div>" +
          '<h3 class="gear-name">' + escapeHtml(item.name) + "</h3>" +
          '<p class="gear-summary">' + escapeHtml(item.summary) + "</p>" +
          '<div class="gear-price-row">' +
            '<span class="gear-price">' + formatRupiah(item.price) + "</span>" +
            '<span class="gear-unit">tarif dasar sewa</span>' +
          "</div>" +
          '<div class="gear-actions">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-detail-id="' + item.id + '">Detail</button>' +
            '<button type="button" class="' + addBtnClass + '" data-add-id="' + item.id + '">' + addBtnText + "</button>" +
          "</div>" +
        "</div>";

      fragment.appendChild(card);
    });

    catalogGrid.innerHTML = "";
    catalogGrid.appendChild(fragment);
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function simulateCatalogRefresh() {
    catalogGrid.innerHTML = "";
    catalogEmpty.hidden = true;
    catalogError.hidden = true;
    catalogLoading.hidden = false;
    refreshCatalogBtn.disabled = true;

    window.setTimeout(function () {
      refreshCatalogBtn.disabled = false;
      renderCatalog();
    }, 320);
  }

  function addToCart(itemId) {
    const product = gearList.find(function (g) { return g.id === itemId; });
    if (!product) return;

    const existing = state.cart.find(function (c) { return c.id === itemId; });
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
    }

    renderCart();
    renderCatalog();
  }

  function updateCartQty(itemId, delta) {
    const idx = state.cart.findIndex(function (c) { return c.id === itemId; });
    if (idx === -1) return;

    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }

    renderCart();
    renderCatalog();
  }

  function renderCart() {
    const totalCount = state.cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
    cartCountEl.textContent = String(totalCount);

    const days = Math.max(1, parseInt(rentalDaysInput.value, 10) || 1);
    summaryDaysEl.textContent = String(days);

    if (!state.cart.length) {
      drawerEmptyEl.hidden = false;
      cartListEl.innerHTML = "";
      drawerTotalPriceEl.textContent = formatRupiah(0);
      return;
    }

    drawerEmptyEl.hidden = true;
    let dailySubtotal = 0;

    const fragment = document.createDocumentFragment();
    state.cart.forEach(function (entry) {
      dailySubtotal += entry.price * entry.qty;
      const li = document.createElement("li");
      li.className = "cart-item";
      li.innerHTML =
        '<div class="cart-item-info">' +
          "<strong>" + escapeHtml(entry.name) + "</strong>" +
          "<span>" + formatRupiah(entry.price) + " x " + entry.qty + " unit</span>" +
        "</div>" +
        '<div class="cart-qty">' +
          '<button type="button" class="qty-btn" data-qty-id="' + entry.id + '" data-delta="-1" aria-label="Kurangi jumlah ' + escapeHtml(entry.name) + '">-</button>' +
          '<span class="qty-value">' + entry.qty + "</span>" +
          '<button type="button" class="qty-btn" data-qty-id="' + entry.id + '" data-delta="1" aria-label="Tambah jumlah ' + escapeHtml(entry.name) + '">+</button>' +
        "</div>";
      fragment.appendChild(li);
    });

    cartListEl.innerHTML = "";
    cartListEl.appendChild(fragment);
    drawerTotalPriceEl.textContent = formatRupiah(dailySubtotal * days);
  }

  function openProductModal(itemId) {
    const product = gearList.find(function (g) { return g.id === itemId; });
    if (!product) return;

    state.activeModalId = product.id;
    state.lastFocusedElement = document.activeElement;

    modalImg.src = product.image;
    modalImg.alt = product.name;
    modalCategory.textContent = product.categoryLabel;
    modalTitle.textContent = product.name;
    modalPrice.textContent = formatRupiah(product.price);
    modalStatus.className = "status-tag " + (product.status === "package" ? "status-package" : "status-available");
    modalStatus.innerHTML = '<span class="status-dot" aria-hidden="true"></span>' + escapeHtml(product.statusLabel);
    modalDesc.textContent = product.summary;

    const specEntries = Object.entries(product.specs || {});
    modalSpecs.innerHTML = specEntries.map(function (pair) {
      return (
        '<div class="modal-spec-row">' +
          "<dt>" + escapeHtml(pair[0]) + "</dt>" +
          "<dd>" + escapeHtml(pair[1]) + "</dd>" +
        "</div>"
      );
    }).join("");

    productModal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeProductModal() {
    if (productModal.hidden) return;
    productModal.hidden = true;
    state.activeModalId = null;
    document.body.style.overflow = "";
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function openBookingDrawer() {
    state.lastFocusedElement = document.activeElement;
    bookingErrorEl.hidden = true;
    bookingFeedbackEl.hidden = true;
    bookingDrawer.hidden = false;
    openDrawerBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    closeDrawerBtn.focus();
  }

  function closeBookingDrawer() {
    if (bookingDrawer.hidden) return;
    bookingDrawer.hidden = true;
    openDrawerBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function buildOrderMessage() {
    const name = renterNameInput.value.trim();
    const date = rentalDateInput.value;
    const days = Math.max(1, parseInt(rentalDaysInput.value, 10) || 1);
    const dest = rentalDestInput.value.trim() || "-";

    const lines = [
      "Halo Admin ZENITH STORE (Zenit Star Outdoor), saya ingin booking sewa perlengkapan:",
      "",
      "Nama: " + name,
      "Tanggal Ambil: " + date,
      "Durasi Sewa: " + days + " hari",
      "Tujuan / Catatan: " + dest,
      "",
      "Daftar Perlengkapan:"
    ];

    if (!state.cart.length) {
      lines.push("- Konsultasi ketersediaan perlengkapan");
    } else {
      let dailyTotal = 0;
      state.cart.forEach(function (item, index) {
        dailyTotal += item.price * item.qty;
        lines.push((index + 1) + ". " + item.name + " (" + item.qty + "x) - " + formatRupiah(item.price));
      });
      lines.push("");
      lines.push("Estimasi Total (" + days + " hari): " + formatRupiah(dailyTotal * days));
    }

    lines.push("");
    lines.push("Mohon konfirmasi ketersediaan stok pada tanggal tersebut. Terima kasih.");
    return lines.join("\n");
  }

  function validateBookingForm() {
    bookingErrorEl.hidden = true;
    bookingFeedbackEl.hidden = true;

    const name = renterNameInput.value.trim();
    const date = rentalDateInput.value;
    const days = parseInt(rentalDaysInput.value, 10);

    if (!name) {
      bookingErrorEl.textContent = "Mohon isi Nama Penyewa sebelum mengirim pemesanan.";
      bookingErrorEl.hidden = false;
      renterNameInput.focus();
      return false;
    }
    if (!date) {
      bookingErrorEl.textContent = "Mohon pilih Tanggal Ambil perlengkapan.";
      bookingErrorEl.hidden = false;
      rentalDateInput.focus();
      return false;
    }
    if (isNaN(days) || days < 1 || days > 30) {
      bookingErrorEl.textContent = "Durasi sewa harus antara 1 hingga 30 hari.";
      bookingErrorEl.hidden = false;
      rentalDaysInput.focus();
      return false;
    }
    return true;
  }

  function handleBookingSubmit(event) {
    event.preventDefault();
    if (!validateBookingForm()) return;

    const message = buildOrderMessage();
    if (isConfiguredWaNumber()) {
      const waUrl = "https://wa.me/" + config.whatsappNumber + "?text=" + encodeURIComponent(message);
      window.open(waUrl, "_blank", "noopener,noreferrer");
      bookingFeedbackEl.textContent = "Membuka WhatsApp dengan rincian pesanan Anda.";
      bookingFeedbackEl.hidden = false;
    } else {
      copyOrderMessage(
        message,
        "Format pesanan tersalin. Ganti WHATSAPP_NUMBER di js/data.js dengan nomor admin untuk tautan wa.me otomatis."
      );
    }
  }

  function copyOrderMessage(customMessage, customFeedback) {
    if (!customMessage && !validateBookingForm()) return;
    const textToCopy = customMessage || buildOrderMessage();

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(textToCopy).then(function () {
        bookingFeedbackEl.textContent = customFeedback || "Format pesanan berhasil disalin ke clipboard.";
        bookingFeedbackEl.hidden = false;
      }).catch(function () {
        fallbackCopyText(textToCopy, customFeedback);
      });
    } else {
      fallbackCopyText(textToCopy, customFeedback);
    }
  }

  function fallbackCopyText(textToCopy, customFeedback) {
    const helper = document.createElement("textarea");
    helper.value = textToCopy;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (_err) {
      copied = false;
    }
    document.body.removeChild(helper);
    bookingFeedbackEl.textContent = copied
      ? (customFeedback || "Format pesanan berhasil disalin ke clipboard.")
      : "Pesanan siap dikirim. Pastikan WHATSAPP_NUMBER di js/data.js sudah diisi untuk tautan wa.me otomatis.";
    bookingFeedbackEl.hidden = false;
  }

  // Category Tabs
  categoryTabs.addEventListener("click", function (event) {
    const btn = event.target.closest("[data-category]");
    if (!btn) return;

    state.category = btn.getAttribute("data-category");
    categoryTabs.querySelectorAll(".tab-btn").forEach(function (tab) {
      const isSelected = tab === btn;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", isSelected ? "true" : "false");
    });

    renderCatalog();
  });

  // Search, Status, Sort
  searchInput.addEventListener("input", function () {
    state.query = searchInput.value;
    renderCatalog();
  });

  statusSelect.addEventListener("change", function () {
    state.status = statusSelect.value;
    renderCatalog();
  });

  sortSelect.addEventListener("change", function () {
    state.sort = sortSelect.value;
    renderCatalog();
  });

  resetFiltersBtn.addEventListener("click", function () {
    state.category = "all";
    state.status = "all";
    state.sort = "default";
    state.query = "";
    searchInput.value = "";
    statusSelect.value = "all";
    sortSelect.value = "default";
    categoryTabs.querySelectorAll(".tab-btn").forEach(function (tab) {
      const isAll = tab.getAttribute("data-category") === "all";
      tab.classList.toggle("is-active", isAll);
      tab.setAttribute("aria-selected", isAll ? "true" : "false");
    });
    renderCatalog();
  });

  refreshCatalogBtn.addEventListener("click", simulateCatalogRefresh);
  retryCatalogBtn.addEventListener("click", simulateCatalogRefresh);

  // Delegated click handlers for Detail & Add buttons across spotlight & catalog
  document.addEventListener("click", function (event) {
    const detailBtn = event.target.closest("[data-detail-id]");
    if (detailBtn) {
      openProductModal(detailBtn.getAttribute("data-detail-id"));
      return;
    }

    const addBtn = event.target.closest("[data-add-id]");
    if (addBtn) {
      addToCart(addBtn.getAttribute("data-add-id"));
      return;
    }

    const qtyBtn = event.target.closest("[data-qty-id]");
    if (qtyBtn) {
      const id = qtyBtn.getAttribute("data-qty-id");
      const delta = parseInt(qtyBtn.getAttribute("data-delta"), 10);
      updateCartQty(id, delta);
    }
  });

  // Modal controls
  modalCloseBtn.addEventListener("click", closeProductModal);
  productModal.addEventListener("click", function (event) {
    if (event.target === productModal) closeProductModal();
  });
  modalAddBtn.addEventListener("click", function () {
    if (state.activeModalId) {
      addToCart(state.activeModalId);
      closeProductModal();
      openBookingDrawer();
    }
  });
  modalWaDirectBtn.addEventListener("click", function () {
    if (state.activeModalId) {
      const already = state.cart.some(function (c) { return c.id === state.activeModalId; });
      if (!already) addToCart(state.activeModalId);
      closeProductModal();
      openBookingDrawer();
    }
  });

  // Drawer triggers
  openDrawerBtn.addEventListener("click", openBookingDrawer);
  mobileOpenDrawerBtn.addEventListener("click", function () {
    mobileNav.hidden = true;
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    openBookingDrawer();
  });
  heroWaBtn.addEventListener("click", openBookingDrawer);
  faqWaBtn.addEventListener("click", openBookingDrawer);
  bottomWaBtn.addEventListener("click", openBookingDrawer);
  closeDrawerBtn.addEventListener("click", closeBookingDrawer);
  bookingDrawer.addEventListener("click", function (event) {
    if (event.target === bookingDrawer) closeBookingDrawer();
  });

  rentalDaysInput.addEventListener("input", renderCart);
  bookingForm.addEventListener("submit", handleBookingSubmit);
  copyOrderBtn.addEventListener("click", function () {
    copyOrderMessage(null, null);
  });

  // Mobile Menu Toggle
  mobileMenuToggle.addEventListener("click", function () {
    const isExpanded = mobileMenuToggle.getAttribute("aria-expanded") === "true";
    mobileMenuToggle.setAttribute("aria-expanded", isExpanded ? "false" : "true");
    mobileNav.hidden = isExpanded;
  });

  mobileNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mobileNav.hidden = true;
      mobileMenuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // FAQ Accordion
  faqList.addEventListener("click", function (event) {
    const trigger = event.target.closest(".faq-trigger");
    if (!trigger) return;

    const expanded = trigger.getAttribute("aria-expanded") === "true";
    const panelId = trigger.getAttribute("aria-controls");
    const panel = document.getElementById(panelId);
    if (!panel) return;

    trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
    panel.hidden = expanded;
  });

  // Keyboard Escape handler (R-32)
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (!productModal.hidden) {
        closeProductModal();
      } else if (!bookingDrawer.hidden) {
        closeBookingDrawer();
      } else if (!mobileNav.hidden) {
        mobileNav.hidden = true;
        mobileMenuToggle.setAttribute("aria-expanded", "false");
        mobileMenuToggle.focus();
      }
    }
  });

  // Scroll Reveal Observer (MOTION 2)
  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    targets.forEach(function (el) { observer.observe(el); });
  }

  initConfigIndicators();
  renderCatalog();
  renderCart();
  initScrollReveal();
})();
