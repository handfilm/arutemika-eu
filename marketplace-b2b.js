(function() {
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
    .hero > *:not(.hero-slider) {
      position: relative;
      z-index: 2;
    }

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
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 14px;
    }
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
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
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
      color: #ffffff;
      opacity: 0;
      transition: opacity 0.22s ease;
    }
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
      font-weight: 700;
      text-transform: uppercase;
      cursor: pointer;
    }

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
          </div>
        </article>
      `;
    }).join("");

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
      });
    });
  }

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
})();