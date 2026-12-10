(function() {
  let catalogItems = [];
  let activeCat = "ALL";
  let searchQuery = "";

  const css = document.createElement("style");
  css.textContent = `
    /* Hide repetitive duplicate blocks while preserving all hero, audit, story, language & RFQ engine */
    #collections, #footwear, #products, #loaferGallery, #sneakerGallery, #galleryLoadMoreWrap {
      display: none !important;
    }

    #aru-b2b-marketplace {
      max-width: 1360px;
      margin: 0 auto;
      padding: 56px 24px 80px;
      border-top: 1px solid rgba(15, 23, 42, 0.08);
    }

    .aru-mp-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;
      margin-bottom: 28px;
    }

    .aru-mp-kicker {
      font-family: ui-monospace, monospace;
      font-size: 11px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #64748b;
      display: block;
      margin-bottom: 6px;
    }

    .aru-mp-title {
      font-size: clamp(26px, 3.6vw, 40px);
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
      gap: 14px;
      margin-bottom: 28px;
      padding-bottom: 16px;
      border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    }

    .aru-mp-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .aru-mp-tab {
      padding: 9px 16px;
      border-radius: 999px;
      border: 1px solid rgba(15, 23, 42, 0.14);
      background: #ffffff;
      color: #334155;
      font-family: ui-monospace, monospace;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .aru-mp-tab:hover {
      border-color: #0f172a;
      color: #0f172a;
    }

    .aru-mp-tab.active {
      background: #0f172a;
      border-color: #0f172a;
      color: #ffffff;
    }

    .aru-mp-search {
      padding: 9px 16px;
      border-radius: 999px;
      border: 1px solid rgba(15, 23, 42, 0.16);
      background: #f8fafc;
      font-size: 12.5px;
      min-width: 240px;
      outline: none;
    }

    .aru-mp-search:focus {
      border-color: #0f172a;
      background: #ffffff;
    }

    /* Clean 4-column Gallery Grid — Zero Clutter Below Image */
    .aru-mp-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 20px;
    }

    @media (max-width: 1100px) { .aru-mp-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @media (max-width: 768px)  { .aru-mp-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; } }

    .aru-card {
      position: relative;
      aspect-ratio: 4 / 5;
      border-radius: 14px;
      overflow: hidden;
      background: #f4f4f6;
      border: 1px solid rgba(15, 23, 42, 0.07);
      cursor: pointer;
    }

    .aru-card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), filter 0.35s ease;
    }

    .aru-card:hover img,
    .aru-card.is-open img {
      transform: scale(1.06);
      filter: brightness(0.76);
    }

    /* Minimal Top Pill (Always Visible, Ultra Clean) */
    .aru-card-top {
      position: absolute;
      top: 12px;
      left: 12px;
      right: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      z-index: 2;
      pointer-events: none;
    }

    .aru-mold-badge {
      padding: 4px 9px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.88);
      backdrop-filter: blur(8px);
      font-family: ui-monospace, monospace;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: #0f172a;
    }

    /* Hover / Tap Details Curtain */
    .aru-card-overlay {
      position: absolute;
      inset: 0;
      z-index: 3;
      padding: 18px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      background: linear-gradient(to top, rgba(9, 13, 22, 0.92) 0%, rgba(9, 13, 22, 0.45) 55%, transparent 100%);
      color: #ffffff;
      opacity: 0;
      transform: translateY(8px);
      transition: opacity 0.28s ease, transform 0.28s ease;
    }

    .aru-card:hover .aru-card-overlay,
    .aru-card.is-open .aru-card-overlay {
      opacity: 1;
      transform: translateY(0);
    }

    .aru-ov-cat {
      font-family: ui-monospace, monospace;
      font-size: 9.5px;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #93c5fd;
      margin-bottom: 4px;
    }

    .aru-ov-title {
      font-size: 15px;
      font-weight: 700;
      line-height: 1.3;
      margin: 0 0 6px;
      color: #ffffff;
    }

    .aru-ov-spec {
      font-size: 11.5px;
      line-height: 1.45;
      color: #cbd5e1;
      margin: 0 0 12px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .aru-ov-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 10px;
      border-top: 1px solid rgba(255, 255, 255, 0.16);
      margin-bottom: 10px;
      font-family: ui-monospace, monospace;
      font-size: 11px;
    }

    .aru-ov-actions {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 8px;
    }

    .aru-btn-rfq {
      padding: 9px 12px;
      border-radius: 8px;
      border: none;
      background: #ffffff;
      color: #0f172a;
      font-family: ui-monospace, monospace;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: pointer;
    }

    .aru-btn-rfq:hover { background: #e2e8f0; }

    .aru-btn-spec {
      padding: 9px 11px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.35);
      background: rgba(255, 255, 255, 0.1);
      color: #ffffff;
      font-family: ui-monospace, monospace;
      font-size: 10.5px;
      cursor: pointer;
    }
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

  function getActivePrice(item) {
    const usd = Number(item.fobPriceUsd || item.priceUsd || item.fob || 28);
    const activeCurrBtn = document.querySelector("#currencyToggle .active, [data-currency].active");
    const sym = activeCurrBtn ? activeCurrBtn.textContent.trim() : "$";
    const rates = { "$": [1, "$"], "€": [0.92, "€"], "£": [0.79, "£"], "¥": [154, "¥"], "元": [7.24, "¥"] };
    const [rate, prefix] = rates[sym] || [1, "$"];
    const val = sym === "¥" ? Math.round(usd * rate) : (usd * rate).toFixed(2);
    return prefix + val + " FOB";
  }

  function resolveImg(item) {
    return item.image || item.img || item.src || (Array.isArray(item.images) ? item.images[0] : "") || "";
  }

  function renderGrid() {
    const grid = document.getElementById("aru-mp-grid");
    const counter = document.getElementById("aru-mp-count");
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = catalogItems.filter(item => {
      const deptOk = activeCat === "ALL" || item._dept === activeCat;
      if (!deptOk) return false;
      if (!q) return true;
      const hay = [item.id, item.moldNumber, item.title, item.category, item.subcategory, item.leather, item.material].join(" ").toLowerCase();
      return hay.includes(q);
    });

    if (counter) counter.textContent = filtered.length + " VERIFIED B2B MODELS";

    if (!filtered.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;padding:48px 20px;text-align:center;color:#64748b;font-family:ui-monospace,monospace;font-size:12px;">
        No models in this category yet — ready for next factory upload.
      </div>`;
      return;
    }

    grid.innerHTML = filtered.map((item, idx) => {
      const img = resolveImg(item);
      const title = item.title || item.name || "Arutemika Leather Specimen";
      const spec = item.leather || item.material || item.description || "Full-Grain Vegetable-Tanned Cowhide · EU REACH & BSCI Audited";
      const moq = item.moq || "MOQ 200 PCS";
      const mold = item.moldNumber || item.id || ("ARU-" + (idx + 1));
      return `
        <article class="aru-card" data-idx="${idx}">
          <div class="aru-card-top">
            <span class="aru-mold-badge">${mold}</span>
            <span class="aru-mold-badge">${item._dept}</span>
          </div>
          <img src="${img}" alt="${title}" loading="lazy" onerror="this.closest('.aru-card').style.display='none'" />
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

    // Tap support on mobile & direct RFQ / Spec triggers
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
    if (document.getElementById("aru-b2b-marketplace")) return;
    const anchor = document.getElementById("collections") || document.getElementById("story") || document.querySelector("main");
    if (!anchor) return;

    const section = document.createElement("section");
    section.id = "aru-b2b-marketplace";
    section.innerHTML = `
      <div class="aru-mp-head">
        <div>
          <span class="aru-mp-kicker">DIRECT OEM / ODM FACTORY CATALOG · HOVER OR TAP CARD FOR SPECS</span>
          <h2 class="aru-mp-title">B2B Leather Export Marketplace</h2>
        </div>
        <span id="aru-mp-count" class="aru-mp-kicker" style="margin:0;">LOADING ARCHIVE...</span>
      </div>
      <div class="aru-mp-controls">
        <div class="aru-mp-tabs" id="aru-mp-tabs">
          <button type="button" class="aru-mp-tab active" data-cat="ALL">ALL ARCHIVE</button>
          <button type="button" class="aru-mp-tab" data-cat="BAGS">BAGS</button>
          <button type="button" class="aru-mp-tab" data-cat="SLG">SLG</button>
          <button type="button" class="aru-mp-tab" data-cat="SNEAKERS">SNEAKERS</button>
          <button type="button" class="aru-mp-tab" data-cat="JACKETS">JACKETS</button>
          <button type="button" class="aru-mp-tab" data-cat="BRACELETS">BRACELETS</button>
        </div>
        <input type="text" id="aru-mp-search" class="aru-mp-search" placeholder="Filter by mold #, calfskin, tote, sneaker..." />
      </div>
      <div class="aru-mp-grid" id="aru-mp-grid"></div>
    `;
    anchor.parentNode.insertBefore(section, anchor);

    document.getElementById("aru-mp-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".aru-mp-tab");
      if (!btn) return;
      document.querySelectorAll(".aru-mp-tab").forEach(t => t.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat;
      renderGrid();
    });

    document.getElementById("aru-mp-search").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderGrid();
    });

    // Re-render prices live when user switches currency ($ € £ ¥ 元)
    const currBar = document.getElementById("currencyToggle");
    if (currBar) currBar.addEventListener("click", () => setTimeout(renderGrid, 40));

    try {
      const res = await fetch("/export-catalog.json");
      const data = await res.json();
      const rawItems = Array.isArray(data) ? data : (data.items || []);
      // Deduplicate by image path so no item ever repeats
      const seen = new Set();
      catalogItems = [];
      for (const it of rawItems) {
        const key = resolveImg(it) || it.id || it.title;
        if (!key || seen.has(key)) continue;
        seen.add(key);
        it._dept = mapDept(it);
        catalogItems.push(it);
      }
      renderGrid();
    } catch (err) {
      console.error("Catalog load error:", err);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initMarketplace);
  else initMarketplace();
})();