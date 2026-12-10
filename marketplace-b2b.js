(function() {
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

    .hero > *:not(.hero-slider) {
      position: relative;
      z-index: 2;
    }

    .hero .hero-slider {
      opacity: 0.14 !important;
      pointer-events: none;
    }

    #aru-hero-showcase {
      position: relative;
      z-index: 2;
      max-width: 1320px;
      margin: 28px auto 0;
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 14px;
    }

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
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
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
      color: #ffffff;
      opacity: 0;
      transition: opacity 0.22s ease;
    }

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
      font-weight: 700;
      text-transform: uppercase;
      cursor: pointer;
    }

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
          </div>
        </article>
      `;
    }).join("");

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
      });
    });
  }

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
})();