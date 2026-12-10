(function() {
<<<<<<< HEAD
  let allItems = [];
  let activeCat = "ALL";
  let queryText = "";
  let showCount = 24;

  const style = document.createElement("style");
  style.id = "aru-ultra-minimal-css";
  style.textContent = `
    /* Clean icon-first header & fix overlapping nav links */
    header, .header, nav {
      backdrop-filter: blur(12px);
    }
    .nav-links a, .nav-menu a, .header-nav a, .top-nav a {
      white-space: nowrap !important;
      font-size: 12px !important;
      padding: 6px 10px !important;
      gap: 5px !important;
    }

    /* Fix hero slider & hero text opacity to full 1.0 */
    .hero, .hero *, .hero-slider, .hero-slider *, .hero-slide, .hero-slide img, .hero-overlay, .hero-content {
      opacity: 1 !important;
      visibility: visible !important;
    }
    .hero {
      position: relative !important;
      background: #090d16 !important;
      color: #ffffff !important;
      overflow: hidden !important;
    }
    .hero-slider img, .hero-slide img {
      filter: brightness(0.45) contrast(1.08) !important;
    }
    .hero::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(9,13,22,0.55) 0%, rgba(9,13,22,0.88) 100%);
      pointer-events: none;
      z-index: 1;
    }
=======
  let catalogItems = [];
  let activeCat = "ALL";
  let searchQuery = "";
  let visibleLimit = 16;

  const fallbackCategories = [
    { label: "BAGS", code: "ARU-BAG", title: "Full-Grain Leather Tote & Briefcase", spec: "Vegetable-Tanned Cowhide · MOQ 200 PCS · FOB Chattogram", fob: 42 },
    { label: "SLG", code: "ARU-SLG", title: "Bifold Wallet & Modular Card Case", spec: "Box Calf & Waxed Edge · MOQ 200 PCS · EU REACH", fob: 14 },
    { label: "SNEAKERS", code: "ARU-SNK", title: "Hand-Lasted Calfskin Court Sneaker", spec: "Margom-Style Cup Sole · MOQ 200 PCS · BSCI Audited", fob: 38 },
    { label: "JACKETS", code: "ARU-JKT", title: "Full-Grain Lambskin & Cowhide Jacket", spec: "Riri/YKK Hardware · Custom Pattern · MOQ 120–200 PCS", fob: 115 },
    { label: "BRACELETS", code: "ARU-BRC", title: "Full-Grain Hide & Steel Cuff Bracelet", spec: "316L Surgical Steel Clasp · MOQ 200 PCS · 7–10d Sample", fob: 11 }
  ];

  const css = document.createElement("style");
  css.textContent = `
    /* Keep hero & primary text crisp at full opacity */
    .hero, .hero *, .hero-slider, .hero-slider * {
      opacity: 1 !important;
      visibility: visible !important;
    }

    .hero {
      position: relative;
      background: #0b0f17 !important;
      color: #ffffff !important;
      padding: 44px 24px 48px !important;
      min-height: auto !important;
      overflow: hidden;
    }

    .hero::before {
      content: "";
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 75% 25%, rgba(180, 130, 70, 0.24), transparent 55%),
                  linear-gradient(135deg, #0b0f17 0%, #141b29 60%, #1c2333 100%);
      z-index: 0;
      pointer-events: none;
    }

>>>>>>> 0d6bcda75beaec0ea873885e7551ca2bd44f8e5f
    .hero > *:not(.hero-slider) {
      position: relative;
      z-index: 2;
    }

<<<<<<< HEAD
    /* Hide text-heavy walls while keeping core brand, audit, story & RFQ alive */
    #collections, #footwear, #products, #loaferGallery, #sneakerGallery, #galleryLoadMoreWrap, #craft {
      display: none !important;
    }

    /* Icon-only quick dock bar */
    #aru-icon-dock {
      position: sticky;
      top: 0;
      z-index: 90;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 20px;
      background: rgba(9, 13, 22, 0.94);
      color: #ffffff;
      border-bottom: 1px solid rgba(255,255,255,0.12);
    }
    .aru-dock-group {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .aru-icon-btn {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      border: 1px solid rgba(255,255,255,0.16);
      background: rgba(255,255,255,0.06);
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 16px;
      position: relative;
      transition: all 0.2s ease;
    }
    .aru-icon-btn:hover, .aru-icon-btn.active {
      background: #ffffff;
      color: #090d16;
      border-color: #ffffff;
    }
    .aru-icon-btn[data-tip]:hover::after {
      content: attr(data-tip);
      position: absolute;
      top: 44px;
      left: 50%;
      transform: translateX(-50%);
      background: #090d16;
      color: #ffffff;
      border: 1px solid rgba(255,255,255,0.2);
      padding: 4px 8px;
      border-radius: 6px;
      font-size: 10px;
      white-space: nowrap;
      z-index: 120;
    }
    .aru-journey-pill {
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid rgba(255,255,255,0.28);
      background: rgba(255,255,255,0.1);
      color: #ffffff;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .aru-journey-pill:hover {
      background: #ffffff;
      color: #090d16;
    }

    /* Massive hover-reveal visual card grid */
    #aru-massive-stage {
      max-width: 1440px;
      margin: 0 auto;
      padding: 36px 20px 64px;
    }
    .aru-stage-top {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 20px;
    }
    .aru-cat-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .aru-cat-chip {
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid rgba(15,23,42,0.16);
      background: #ffffff;
      color: #0f172a;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: pointer;
    }
    .aru-cat-chip.active {
      background: #090d16;
      color: #ffffff;
      border-color: #090d16;
    }
    .aru-search-box {
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid rgba(15,23,42,0.18);
      background: #ffffff;
      font-size: 12px;
      min-width: 210px;
    }

    .aru-visual-grid {
=======
    .hero .hero-slider {
      opacity: 0.14 !important;
      pointer-events: none;
    }

    #aru-hero-showcase {
      position: relative;
      z-index: 2;
      max-width: 1320px;
      margin: 28px auto 0;
>>>>>>> 0d6bcda75beaec0ea873885e7551ca2bd44f8e5f
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 14px;
    }
<<<<<<< HEAD
    @media (max-width: 1200px) { .aru-visual-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @media (max-width: 680px)  { .aru-visual-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; } }

    .aru-v-card {
      position: relative;
      aspect-ratio: 4 / 5;
      border-radius: 12px;
      overflow: hidden;
      background: #111827;
      cursor: pointer;
      content-visibility: auto;
      contain-intrinsic-size: 300px;
    }
    .aru-v-card img {
=======

    @media (max-width: 1024px) { #aru-hero-showcase { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @media (max-width: 640px)  { #aru-hero-showcase { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

    .aru-hero-tile {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      background: #141923;
      border: 1px solid rgba(255, 255, 255, 0.18);
      aspect-ratio: 4 / 5;
      cursor: pointer;
      transition: transform 0.25s ease, border-color 0.25s ease;
    }

    .aru-hero-tile:hover {
      transform: translateY(-4px);
      border-color: #eab308;
    }

    .aru-hero-tile img {
>>>>>>> 0d6bcda75beaec0ea873885e7551ca2bd44f8e5f
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
<<<<<<< HEAD
      transition: transform 0.45s ease, filter 0.3s ease;
    }
    .aru-v-card:hover img, .aru-v-card.open img {
      transform: scale(1.06);
      filter: brightness(0.55);
    }
    .aru-v-tag {
      position: absolute;
      top: 10px;
      left: 10px;
      padding: 3px 8px;
      border-radius: 999px;
      background: rgba(9, 13, 22, 0.78);
      color: #ffffff;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.08em;
      pointer-events: none;
    }
    .aru-v-hover {
      position: absolute;
      inset: 0;
      padding: 14px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      background: linear-gradient(to top, rgba(9,13,22,0.95) 0%, rgba(9,13,22,0.5) 60%, transparent 100%);
=======
    }

    .aru-hero-tile-cap {
      position: absolute;
      inset: auto 0 0 0;
      padding: 12px;
      background: linear-gradient(to top, rgba(6, 9, 15, 0.94), rgba(6, 9, 15, 0.2));
      color: #ffffff;
    }

    .aru-hero-tile-cat {
      font-family: ui-monospace, monospace;
      font-size: 10px;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #fbbf24;
      display: block;
    }

    .aru-hero-tile-name {
      font-size: 13px;
      font-weight: 700;
      line-height: 1.3;
      margin-top: 2px;
      display: block;
    }

    /* Hide heavy duplicate sections to keep page lightweight */
    #collections, #footwear, #products, #loaferGallery, #sneakerGallery, #galleryLoadMoreWrap, #craft {
      display: none !important;
    }

    #aru-b2b-marketplace {
      max-width: 1360px;
      margin: 0 auto;
      padding: 48px 24px 72px;
    }

    .aru-mp-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-end;
      gap: 16px;
      margin-bottom: 22px;
    }

    .aru-mp-kicker {
      font-family: ui-monospace, monospace;
      font-size: 11px;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: #64748b;
      display: block;
      margin-bottom: 6px;
    }

    .aru-mp-title {
      font-size: clamp(24px, 3.4vw, 38px);
      font-weight: 700;
      letter-spacing: -0.02em;
      margin: 0;
      color: #0f172a;
    }

    .aru-mp-controls {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-bottom: 24px;
      padding-bottom: 14px;
      border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    }

    .aru-mp-tabs { display: flex; flex-wrap: wrap; gap: 8px; }

    .aru-mp-tab {
      padding: 8px 15px;
      border-radius: 999px;
      border: 1px solid rgba(15, 23, 42, 0.15);
      background: #ffffff;
      color: #334155;
      font-family: ui-monospace, monospace;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      cursor: pointer;
    }

    .aru-mp-tab.active {
      background: #0f172a;
      border-color: #0f172a;
      color: #ffffff;
    }

    .aru-mp-search {
      padding: 8px 15px;
      border-radius: 999px;
      border: 1px solid rgba(15, 23, 42, 0.16);
      background: #f8fafc;
      font-size: 12.5px;
      min-width: 220px;
    }

    .aru-mp-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 18px;
    }

    @media (max-width: 1100px) { .aru-mp-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @media (max-width: 768px)  { .aru-mp-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; } }

    .aru-card {
      position: relative;
      aspect-ratio: 4 / 5;
      border-radius: 12px;
      overflow: hidden;
      background: #f1f5f9;
      border: 1px solid rgba(15, 23, 42, 0.08);
      cursor: pointer;
      content-visibility: auto;
      contain-intrinsic-size: 320px;
    }

    .aru-card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease, filter 0.3s ease;
    }

    .aru-card:hover img, .aru-card.is-open img {
      transform: scale(1.05);
      filter: brightness(0.74);
    }

    .aru-card-top {
      position: absolute;
      top: 10px;
      left: 10px;
      right: 10px;
      display: flex;
      justify-content: space-between;
      z-index: 2;
      pointer-events: none;
    }

    .aru-mold-badge {
      padding: 4px 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.9);
      font-family: ui-monospace, monospace;
      font-size: 9.5px;
      font-weight: 700;
      color: #0f172a;
    }

    .aru-card-overlay {
      position: absolute;
      inset: 0;
      z-index: 3;
      padding: 16px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      background: linear-gradient(to top, rgba(9, 13, 22, 0.94) 0%, rgba(9, 13, 22, 0.48) 58%, transparent 100%);
>>>>>>> 0d6bcda75beaec0ea873885e7551ca2bd44f8e5f
      color: #ffffff;
      opacity: 0;
      transition: opacity 0.22s ease;
    }
<<<<<<< HEAD
    .aru-v-card:hover .aru-v-hover, .aru-v-card.open .aru-v-hover {
      opacity: 1;
    }
    .aru-v-title {
      font-size: 13.5px;
      font-weight: 700;
      line-height: 1.25;
      margin: 2px 0 5px;
    }
    .aru-v-meta {
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      opacity: 0.9;
      margin-bottom: 8px;
    }
    .aru-v-btn {
      width: 100%;
      padding: 7px 10px;
      border-radius: 7px;
      border: none;
      background: #ffffff;
      color: #090d16;
      font-size: 10.5px;
=======

    .aru-card:hover .aru-card-overlay, .aru-card.is-open .aru-card-overlay {
      opacity: 1;
    }

    .aru-ov-cat {
      font-family: ui-monospace, monospace;
      font-size: 9.5px;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: #93c5fd;
    }

    .aru-ov-title {
      font-size: 14.5px;
      font-weight: 700;
      margin: 3px 0 6px;
      color: #ffffff;
    }

    .aru-ov-spec {
      font-size: 11px;
      line-height: 1.4;
      color: #cbd5e1;
      margin: 0 0 10px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .aru-ov-meta {
      display: flex;
      justify-content: space-between;
      padding-top: 8px;
      border-top: 1px solid rgba(255, 255, 255, 0.16);
      margin-bottom: 10px;
      font-family: ui-monospace, monospace;
      font-size: 11px;
    }

    .aru-ov-actions { display: grid; grid-template-columns: 1fr auto; gap: 8px; }

    .aru-btn-rfq {
      padding: 8px 10px;
      border-radius: 8px;
      border: none;
      background: #ffffff;
      color: #0f172a;
      font-family: ui-monospace, monospace;
      font-size: 10px;
      font-weight: 700;
      cursor: pointer;
    }

    .aru-btn-spec {
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.35);
      background: rgba(255, 255, 255, 0.12);
      color: #ffffff;
      font-family: ui-monospace, monospace;
      font-size: 10px;
      cursor: pointer;
    }

    .aru-more-wrap { text-align: center; margin-top: 28px; }

    .aru-more-btn {
      padding: 11px 24px;
      border-radius: 999px;
      border: 1px solid #0f172a;
      background: #ffffff;
      color: #0f172a;
      font-family: ui-monospace, monospace;
      font-size: 11px;
>>>>>>> 0d6bcda75beaec0ea873885e7551ca2bd44f8e5f
      font-weight: 700;
      text-transform: uppercase;
      cursor: pointer;
    }

<<<<<<< HEAD
    /* Compact hover-detail cards on existing sections */
    #audit-proof .audit-card, #audit-proof [class*="card"], #story [class*="card"], .japan-d2c [class*="card"] {
      transition: transform 0.25s ease, box-shadow 0.25s ease;
    }
    #audit-proof .audit-card:hover, #story [class*="card"]:hover {
      transform: translateY(-4px);
      box-shadow: 0 14px 30px rgba(9, 13, 22, 0.12);
    }

    /* Journey drawer */
    #aru-journey-drawer {
      position: fixed;
      inset: 0;
      z-index: 999;
      background: rgba(9, 13, 22, 0.72);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    #aru-journey-drawer.open { display: flex; }
    .aru-journey-box {
      width: 100%;
      max-width: 720px;
      background: #0f172a;
      color: #ffffff;
      border: 1px solid rgba(255,255,255,0.16);
      border-radius: 16px;
      padding: 24px;
    }
    .aru-journey-steps {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
      gap: 12px;
      margin: 16px 0 20px;
    }
    .aru-j-step {
      padding: 14px;
      border-radius: 12px;
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.12);
    }
  `;
  document.head.appendChild(style);

  function classify(item) {
    const s = ((item.category || "") + " " + (item.subcategory || "") + " " + (item.title || "")).toLowerCase();
    if (s.includes("jacket") || s.includes("coat") || s.includes("outer")) return "JACKETS";
    if (s.includes("bracelet") || s.includes("cuff") || s.includes("strap")) return "BRACELETS";
    if (s.includes("wallet") || s.includes("card") || s.includes("pouch") || s.includes("belt") || s.includes("slg")) return "SLG";
    if (s.includes("sneaker") || s.includes("loafer") || s.includes("shoe") || s.includes("boot")) return "SNEAKERS";
    return "BAGS";
  }

  function imgOf(item) {
    return item.image || item.img || item.src || (Array.isArray(item.images) ? item.images[0] : "") || "";
  }

  function priceOf(item) {
    const usd = Number(item.fobPriceUsd || item.priceUsd || item.fob || 26);
    const active = document.querySelector("#currencyToggle .active, [data-currency].active");
    const sym = active ? active.textContent.trim() : "$";
    const map = { "$": [1, "$"], "?": [0.92, "?"], "?": [0.79, "?"], "?": [154, "?"], "?": [7.24, "?"] };
    const [r, p] = map[sym] || [1, "$"];
    return p + (sym === "?" ? Math.round(usd * r) : (usd * r).toFixed(2));
  }

  function buildIconDock() {
    if (document.getElementById("aru-icon-dock")) return;
    const dock = document.createElement("div");
    dock.id = "aru-icon-dock";
    dock.innerHTML = `
      <div class="aru-dock-group">
        <button type="button" class="aru-icon-btn active" data-go="ALL" data-tip="All">?</button>
        <button type="button" class="aru-icon-btn" data-go="BAGS" data-tip="Bags">??</button>
        <button type="button" class="aru-icon-btn" data-go="SLG" data-tip="SLG">??</button>
        <button type="button" class="aru-icon-btn" data-go="SNEAKERS" data-tip="Sneakers">??</button>
        <button type="button" class="aru-icon-btn" data-go="JACKETS" data-tip="Jackets">??</button>
        <button type="button" class="aru-icon-btn" data-go="BRACELETS" data-tip="Bracelets">??</button>
      </div>
      <div class="aru-dock-group">
        <button type="button" class="aru-journey-pill" id="aru-open-journey">?? THE JOURNEY</button>
        <button type="button" class="aru-icon-btn" id="aru-jump-rfq" data-tip="RFQ">??</button>
      </div>
    `;
    const hero = document.querySelector(".hero");
    if (hero && hero.parentNode) hero.parentNode.insertBefore(dock, hero.nextSibling);
    else document.body.prepend(dock);

    dock.querySelectorAll("[data-go]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.go;
        showCount = 24;
        dock.querySelectorAll("[data-go]").forEach(b => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".aru-cat-chip").forEach(c => c.classList.toggle("active", c.dataset.cat === activeCat));
        renderCards();
        document.getElementById("aru-massive-stage")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    document.getElementById("aru-open-journey")?.addEventListener("click", () => {
      document.getElementById("aru-journey-drawer")?.classList.add("open");
    });

    document.getElementById("aru-jump-rfq")?.addEventListener("click", () => {
      if (typeof window.openQuoteModal === "function") window.openQuoteModal();
      else document.getElementById("story")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  function buildJourneyDrawer() {
    if (document.getElementById("aru-journey-drawer")) return;
    const drawer = document.createElement("div");
    drawer.id = "aru-journey-drawer";
    drawer.innerHTML = `
      <div class="aru-journey-box">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong>THE JOURNEY ? DHAKA ? TOKYO ? GLOBAL B2B</strong>
          <button type="button" id="aru-close-journey" class="aru-icon-btn">?</button>
        </div>
        <div class="aru-journey-steps">
          <div class="aru-j-step"><strong>01 ? EST. 1998 DHAKA</strong><p style="font-size:12px;opacity:.85;margin:6px 0 0;">Full-grain cowhide, lambskin & suede factory ? BSCI & REACH audited.</p></div>
          <div class="aru-j-step"><strong>02 ? TOKYO ? DHAKA BRIDGE</strong><p style="font-size:12px;opacity:.85;margin:6px 0 0;">Mr. Hiron (Dhaka) & Oishi-san (Tokyo) ? 7?10d samples ? MOQ 200 pcs.</p></div>
          <div class="aru-j-step"><strong>03 ? FOB CHATTOGRAM</strong><p style="font-size:12px;opacity:.85;margin:6px 0 0;">30?45d production ? Bags, SLG, Sneakers, Jackets & Bracelets.</p></div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="aru-journey-pill" onclick="document.getElementById('aru-journey-drawer').classList.remove('open');document.getElementById('story')?.scrollIntoView({behavior:'smooth'});">OPEN FULL STORY</button>
          <button type="button" class="aru-journey-pill" onclick="document.getElementById('aru-journey-drawer').classList.remove('open');document.getElementById('audit-proof')?.scrollIntoView({behavior:'smooth'});">AUDIT SPECS</button>
        </div>
      </div>
    `;
    document.body.appendChild(drawer);
    document.getElementById("aru-close-journey")?.addEventListener("click", () => drawer.classList.remove("open"));
    drawer.addEventListener("click", (e) => { if (e.target === drawer) drawer.classList.remove("open"); });
  }

  function renderCards() {
    const grid = document.getElementById("aru-visual-grid");
    const countEl = document.getElementById("aru-stage-count");
    if (!grid) return;

    const q = queryText.trim().toLowerCase();
    const list = allItems.filter(it => {
      if (activeCat !== "ALL" && it._cat !== activeCat) return false;
      if (!q) return true;
      return [it.id, it.moldNumber, it.title, it.category, it.subcategory, it._cat].join(" ").toLowerCase().includes(q);
    });

    const slice = list.slice(0, showCount);
    if (countEl) countEl.textContent = slice.length + " / " + list.length;

    grid.innerHTML = slice.map((it, i) => {
      const src = imgOf(it);
      const title = it.title || it.name || ("Model #" + (i + 1));
      const tag = it.moldNumber || it.id || it._cat;
      return `
        <article class="aru-v-card">
          <span class="aru-v-tag">${it._cat} ? ${tag}</span>
          <img src="${src}" alt="${title}" loading="lazy" decoding="async" onerror="this.closest('.aru-v-card').style.display='none'" />
          <div class="aru-v-hover">
            <span style="font-size:10px;opacity:.75;">${it.subcategory || it._cat}</span>
            <h3 class="aru-v-title">${title}</h3>
            <div class="aru-v-meta">
              <span>${priceOf(it)}</span>
              <span>${it.moq || "MOQ 200"}</span>
            </div>
            <button type="button" class="aru-v-btn" data-add="${tag}">+ RFQ</button>
=======
    .aru-more-btn:hover { background: #0f172a; color: #ffffff; }
  `;
  document.head.appendChild(css);

  function mapDept(item) {
    const raw = ((item.category || "") + " " + (item.subcategory || "") + " " + (item.title || "")).toLowerCase();
    if (raw.includes("jacket") || raw.includes("outerwear") || raw.includes("coat")) return "JACKETS";
    if (raw.includes("bracelet") || raw.includes("cuff") || raw.includes("strap") || raw.includes("harness")) return "BRACELETS";
    if (raw.includes("wallet") || raw.includes("card") || raw.includes("pouch") || raw.includes("belt") || raw.includes("slg") || raw.includes("key")) return "SLG";
    if (raw.includes("sneaker") || raw.includes("loafer") || raw.includes("shoe") || raw.includes("boot") || raw.includes("footwear")) return "SNEAKERS";
    return "BAGS";
  }

  function resolveImg(item) {
    return item.image || item.img || item.src || (Array.isArray(item.images) ? item.images[0] : "") || "";
  }

  function getActivePrice(item) {
    const usd = Number(item.fobPriceUsd || item.priceUsd || item.fob || 28);
    const activeCurrBtn = document.querySelector("#currencyToggle .active, [data-currency].active");
    const sym = activeCurrBtn ? activeCurrBtn.textContent.trim() : "$";
    const rates = { "$": [1, "$"], "€": [0.92, "€"], "£": [0.79, "£"], "¥": [154, "¥"], "元": [7.24, "¥"] };
    const [rate, prefix] = rates[sym] || [1, "$"];
    const val = sym === "¥" ? Math.round(usd * rate) : (usd * rate).toFixed(2);
    return prefix + val + " FOB";
  }

  function buildHeroShowcase() {
    const hero = document.querySelector(".hero");
    if (!hero || document.getElementById("aru-hero-showcase")) return;

    const picks = fallbackCategories.map((catSpec, i) => {
      const found = catalogItems.find(it => it._dept === catSpec.label && resolveImg(it)) || catalogItems[i] || {};
      return {
        dept: catSpec.label,
        title: found.title || catSpec.title,
        img: resolveImg(found) || "1000022117.jpeg"
      };
    });

    const box = document.createElement("div");
    box.id = "aru-hero-showcase";
    box.innerHTML = picks.map(p => `
      <div class="aru-hero-tile" data-jump="${p.dept}">
        <img src="${p.img}" alt="${p.title}" loading="eager" onerror="this.style.display='none'" />
        <div class="aru-hero-tile-cap">
          <span class="aru-hero-tile-cat">${p.dept}</span>
          <span class="aru-hero-tile-name">${p.title}</span>
        </div>
      </div>
    `).join("");

    hero.appendChild(box);

    box.querySelectorAll(".aru-hero-tile").forEach(tile => {
      tile.addEventListener("click", () => {
        const targetDept = tile.dataset.jump;
        activeCat = targetDept;
        visibleLimit = 16;
        document.querySelectorAll(".aru-mp-tab").forEach(t => t.classList.toggle("active", t.dataset.cat === targetDept));
        renderGrid();
        document.getElementById("aru-b2b-marketplace")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderGrid() {
    const grid = document.getElementById("aru-mp-grid");
    const counter = document.getElementById("aru-mp-count");
    const moreWrap = document.getElementById("aru-more-wrap");
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = catalogItems.filter(item => {
      const deptOk = activeCat === "ALL" || item._dept === activeCat;
      if (!deptOk) return false;
      if (!q) return true;
      const hay = [item.id, item.moldNumber, item.title, item.category, item.subcategory, item.leather, item.material].join(" ").toLowerCase();
      return hay.includes(q);
    });

    const sliced = filtered.slice(0, visibleLimit);
    if (counter) counter.textContent = "SHOWING " + sliced.length + " OF " + filtered.length + " MODELS";

    if (!sliced.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;padding:40px 20px;text-align:center;color:#64748b;font-family:ui-monospace,monospace;font-size:12px;">
        No models matching filter — ready for next factory upload.
      </div>`;
      if (moreWrap) moreWrap.style.display = "none";
      return;
    }

    grid.innerHTML = sliced.map((item, idx) => {
      const img = resolveImg(item);
      const title = item.title || item.name || "Arutemika Leather Specimen";
      const spec = item.leather || item.material || item.description || "Full-Grain Vegetable-Tanned Leather · BSCI & REACH";
      const moq = item.moq || "MOQ 200 PCS";
      const mold = item.moldNumber || item.id || ("ARU-" + (idx + 1));
      return `
        <article class="aru-card">
          <div class="aru-card-top">
            <span class="aru-mold-badge">${mold}</span>
            <span class="aru-mold-badge">${item._dept}</span>
          </div>
          <img src="${img}" alt="${title}" loading="lazy" decoding="async" onerror="this.closest('.aru-card').style.display='none'" />
          <div class="aru-card-overlay">
            <span class="aru-ov-cat">${item.subcategory || item._dept}</span>
            <h3 class="aru-ov-title">${title}</h3>
            <p class="aru-ov-spec">${spec}</p>
            <div class="aru-ov-meta">
              <span>${getActivePrice(item)}</span>
              <span>${moq}</span>
            </div>
            <div class="aru-ov-actions">
              <button type="button" class="aru-btn-rfq" data-rfq="${mold}">+ ADD TO RFQ</button>
              <button type="button" class="aru-btn-spec" data-spec="${mold}">SPEC</button>
            </div>
>>>>>>> 0d6bcda75beaec0ea873885e7551ca2bd44f8e5f
          </div>
        </article>
      `;
    }).join("");

<<<<<<< HEAD
    grid.querySelectorAll(".aru-v-card").forEach(card => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        card.classList.toggle("open");
      });
    });

    grid.querySelectorAll(".aru-v-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (typeof window.addToQuote === "function") window.addToQuote(btn.dataset.add);
        else if (typeof window.openQuoteModal === "function") window.openQuoteModal(btn.dataset.add);
        btn.textContent = "? RFQ";
=======
    if (moreWrap) {
      moreWrap.style.display = filtered.length > visibleLimit ? "block" : "none";
    }

    grid.querySelectorAll(".aru-card").forEach(card => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        const wasOpen = card.classList.contains("is-open");
        grid.querySelectorAll(".aru-card.is-open").forEach(c => c.classList.remove("is-open"));
        if (!wasOpen) card.classList.add("is-open");
      });
    });

    grid.querySelectorAll(".aru-btn-rfq").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const code = btn.dataset.rfq;
        if (typeof window.addToQuote === "function") window.addToQuote(code);
        else if (typeof window.openQuoteModal === "function") window.openQuoteModal(code);
        else {
          const badge = document.getElementById("navCartBadge");
          if (badge) badge.textContent = String((parseInt(badge.textContent || "0", 10) || 0) + 1);
        }
        btn.textContent = "✓ IN RFQ";
      });
    });

    grid.querySelectorAll(".aru-btn-spec").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const code = btn.dataset.spec;
        if (typeof window.openProductModal === "function") window.openProductModal(code);
        else if (typeof window.openQuoteModal === "function") window.openQuoteModal(code);
>>>>>>> 0d6bcda75beaec0ea873885e7551ca2bd44f8e5f
      });
    });
  }

<<<<<<< HEAD
  async function initUltra() {
    buildIconDock();
    buildJourneyDrawer();

    if (!document.getElementById("aru-massive-stage")) {
      const stage = document.createElement("section");
      stage.id = "aru-massive-stage";
      stage.innerHTML = `
        <div class="aru-stage-top">
          <div class="aru-cat-bar" id="aru-cat-bar">
            <button type="button" class="aru-cat-chip active" data-cat="ALL">ALL</button>
            <button type="button" class="aru-cat-chip" data-cat="BAGS">BAGS</button>
            <button type="button" class="aru-cat-chip" data-cat="SLG">SLG</button>
            <button type="button" class="aru-cat-chip" data-cat="SNEAKERS">SNEAKERS</button>
            <button type="button" class="aru-cat-chip" data-cat="JACKETS">JACKETS</button>
            <button type="button" class="aru-cat-chip" data-cat="BRACELETS">BRACELETS</button>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <input type="text" id="aru-search-box" class="aru-search-box" placeholder="Search..." />
            <span id="aru-stage-count" style="font-size:11px;font-weight:700;"></span>
          </div>
        </div>
        <div class="aru-visual-grid" id="aru-visual-grid"></div>
        <div style="text-align:center;margin-top:24px;">
          <button type="button" id="aru-more-btn" class="aru-cat-chip" style="padding:10px 22px;">+ MORE</button>
        </div>
      `;
      const dock = document.getElementById("aru-icon-dock");
      dock.parentNode.insertBefore(stage, dock.nextSibling);

      document.getElementById("aru-cat-bar")?.addEventListener("click", (e) => {
        const chip = e.target.closest(".aru-cat-chip");
        if (!chip) return;
        activeCat = chip.dataset.cat;
        showCount = 24;
        document.querySelectorAll(".aru-cat-chip").forEach(c => c.classList.toggle("active", c === chip));
        document.querySelectorAll("#aru-icon-dock [data-go]").forEach(b => b.classList.toggle("active", b.dataset.go === activeCat));
        renderCards();
      });

      document.getElementById("aru-search-box")?.addEventListener("input", (e) => {
        queryText = e.target.value;
        renderCards();
      });

      document.getElementById("aru-more-btn")?.addEventListener("click", () => {
        showCount += 24;
        renderCards();
      });

      document.getElementById("currencyToggle")?.addEventListener("click", () => setTimeout(renderCards, 40));
    }

    try {
      const r = await fetch("/export-catalog.json");
      const json = await r.json();
      const raw = Array.isArray(json) ? json : (json.items || []);
      const seen = new Set();
      allItems = [];
      for (const item of raw) {
        const key = imgOf(item) || item.id || item.title;
        if (!key || seen.has(key)) continue;
        seen.add(key);
        item._cat = classify(item);
        allItems.push(item);
      }
      renderCards();
    } catch (e) {
      console.error(e);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initUltra);
  else initUltra();
=======
  async function initMarketplace() {
    const anchor = document.getElementById("collections") || document.getElementById("story") || document.querySelector("main");
    if (!anchor) return;

    if (!document.getElementById("aru-b2b-marketplace")) {
      const section = document.createElement("section");
      section.id = "aru-b2b-marketplace";
      section.innerHTML = `
        <div class="aru-mp-head">
          <div>
            <span class="aru-mp-kicker">B2B DIRECT FACTORY · HOVER OR TAP CARD FOR SPECS</span>
            <h2 class="aru-mp-title">Leather Export Marketplace</h2>
          </div>
          <span id="aru-mp-count" class="aru-mp-kicker" style="margin:0;">LOADING...</span>
        </div>
        <div class="aru-mp-controls">
          <div class="aru-mp-tabs" id="aru-mp-tabs">
            <button type="button" class="aru-mp-tab active" data-cat="ALL">ALL</button>
            <button type="button" class="aru-mp-tab" data-cat="BAGS">BAGS</button>
            <button type="button" class="aru-mp-tab" data-cat="SLG">SLG</button>
            <button type="button" class="aru-mp-tab" data-cat="SNEAKERS">SNEAKERS</button>
            <button type="button" class="aru-mp-tab" data-cat="JACKETS">JACKETS</button>
            <button type="button" class="aru-mp-tab" data-cat="BRACELETS">BRACELETS</button>
          </div>
          <input type="text" id="aru-mp-search" class="aru-mp-search" placeholder="Search mold #, hide, tote, sneaker..." />
        </div>
        <div class="aru-mp-grid" id="aru-mp-grid"></div>
        <div class="aru-more-wrap" id="aru-more-wrap" style="display:none;">
          <button type="button" class="aru-more-btn" id="aru-load-more">LOAD MORE MODELS</button>
        </div>
      `;
      anchor.parentNode.insertBefore(section, anchor);

      document.getElementById("aru-mp-tabs").addEventListener("click", (e) => {
        const btn = e.target.closest(".aru-mp-tab");
        if (!btn) return;
        document.querySelectorAll(".aru-mp-tab").forEach(t => t.classList.remove("active"));
        btn.classList.add("active");
        activeCat = btn.dataset.cat;
        visibleLimit = 16;
        renderGrid();
      });

      document.getElementById("aru-mp-search").addEventListener("input", (e) => {
        searchQuery = e.target.value;
        visibleLimit = 16;
        renderGrid();
      });

      document.getElementById("aru-load-more")?.addEventListener("click", () => {
        visibleLimit += 16;
        renderGrid();
      });

      const currBar = document.getElementById("currencyToggle");
      if (currBar) currBar.addEventListener("click", () => setTimeout(renderGrid, 40));
    }

    try {
      const res = await fetch("/export-catalog.json");
      const data = await res.json();
      const rawItems = Array.isArray(data) ? data : (data.items || []);
      const seen = new Set();
      catalogItems = [];
      for (const it of rawItems) {
        const key = resolveImg(it) || it.id || it.title;
        if (!key || seen.has(key)) continue;
        seen.add(key);
        it._dept = mapDept(it);
        catalogItems.push(it);
      }
      buildHeroShowcase();
      renderGrid();
    } catch (err) {
      buildHeroShowcase();
      console.error("Catalog load error:", err);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initMarketplace);
  else initMarketplace();
>>>>>>> 0d6bcda75beaec0ea873885e7551ca2bd44f8e5f
})();