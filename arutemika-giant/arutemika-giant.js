(function () {
  if (window.__ARUTEMIKA_GIANT_V1__) return;
  window.__ARUTEMIKA_GIANT_V1__ = true;

  var RFQ_KEY = "arutemika_export_rfq_v1";
  var CATS = [
    { key: "all",       label: "ALL EXPORT LINES" },
    { key: "bags",      label: "BAGS & TOTES" },
    { key: "wallets",   label: "WALLETS & SLG" },
    { key: "belts",     label: "BELTS & STRAPS" },
    { key: "jackets",   label: "JACKETS & OUTERWEAR" },
    { key: "footwear",  label: "FOOTWEAR" },
    { key: "gifts",     label: "CORPORATE GIFT SETS" }
  ];

  var STATE = {
    items: [],
    images: [],
    cat: "all",
    query: ""
  };

  function loadRfq() {
    try {
      var arr = JSON.parse(localStorage.getItem(RFQ_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function saveRfq(arr) {
    try { localStorage.setItem(RFQ_KEY, JSON.stringify(arr)); } catch (e) {}
    var el = document.getElementById("aru-rfq-count");
    if (el) el.textContent = String(arr.length);
  }

  function isPinned(id) {
    return loadRfq().some(function (x) { return x.id === id; });
  }

  function toggleRfq(item) {
    var list = loadRfq();
    var idx = list.findIndex(function (x) { return x.id === item.id; });
    if (idx !== -1) list.splice(idx, 1);
    else list.unshift(item);
    saveRfq(list);
    return idx === -1;
  }

  function guessCat(text, idx) {
    var t = (text || "").toLowerCase();
    if (t.indexOf("wallet") !== -1 || t.indexOf("card") !== -1 || t.indexOf("passport") !== -1 || t.indexOf("slg") !== -1) return "wallets";
    if (t.indexOf("belt") !== -1 || t.indexOf("strap") !== -1) return "belts";
    if (t.indexOf("jacket") !== -1 || t.indexOf("coat") !== -1) return "jackets";
    if (t.indexOf("shoe") !== -1 || t.indexOf("boot") !== -1 || t.indexOf("loafer") !== -1 || t.indexOf("foot") !== -1) return "footwear";
    if (t.indexOf("gift") !== -1 || t.indexOf("set") !== -1 || t.indexOf("box") !== -1) return "gifts";
    if (t.indexOf("bag") !== -1 || t.indexOf("tote") !== -1 || t.indexOf("duffel") !== -1 || t.indexOf("brief") !== -1) return "bags";
    var cycle = ["bags", "wallets", "belts", "jackets", "footwear", "gifts"];
    return cycle[idx % cycle.length];
  }

  function cleanTitle(path) {
    var base = (path || "").split("/").pop() || "Genuine Leather SKU";
    return base.replace(/\.(webp|jpg|jpeg|png)$/i, "").replace(/[-_]+/g, " ").toUpperCase();
  }

  function normalizeCatalog(catData, imgs) {
    var rawList = [];
    if (Array.isArray(catData)) rawList = catData;
    else if (catData && Array.isArray(catData.products)) rawList = catData.products;
    else if (catData && Array.isArray(catData.items)) rawList = catData.items;

    var out = [];
    if (rawList.length > 0) {
      rawList.forEach(function (p, i) {
        var img = p.image || p.img || p.thumbnail || imgs[i % Math.max(1, imgs.length)] || "";
        if (img && img.indexOf("http") !== 0 && img.charAt(0) !== "/") img = "/" + img;
        var title = p.name || p.title || cleanTitle(img);
        out.push({
          id: String(p.id || p.sku || ("ARU-" + (101 + i))),
          title: title,
          cat: guessCat((p.category || "") + " " + title, i),
          fob: p.fob || p.price || ("FOB $" + (14 + (i % 7) * 6)),
          moq: p.moq || "MOQ 100 PCS",
          hide: p.material || "Full-Grain Cowhide · Solid Brass",
          img: img
        });
      });
    }

    // Top up from local images/ so every shelf is rich
    imgs.forEach(function (src, i) {
      if (out.length >= 36) return;
      if (out.some(function (x) { return x.img === src; })) return;
      var t = cleanTitle(src);
      out.push({
        id: "ARU-IMG-" + String(i + 1).padStart(3, "0"),
        title: t,
        cat: guessCat(t, i),
        fob: "FOB $" + (16 + (i % 8) * 5),
        moq: "MOQ 100 PCS",
        hide: "Veg-Tan Full-Grain · Dhaka OEM",
        img: src
      });
    });

    return out;
  }

  function renderGrid() {
    var grid = document.getElementById("aru-sku-grid");
    var countEl = document.getElementById("aru-result-count");
    if (!grid) return;

    var q = STATE.query.trim().toLowerCase();
    var filtered = STATE.items.filter(function (it) {
      var catOk = STATE.cat === "all" || it.cat === STATE.cat;
      var qOk = !q || it.title.toLowerCase().indexOf(q) !== -1 || it.id.toLowerCase().indexOf(q) !== -1 || it.cat.indexOf(q) !== -1;
      return catOk && qOk;
    });

    if (countEl) countEl.textContent = filtered.length + " EXPORT SKUS · ZERO PU";
    grid.innerHTML = "";

    filtered.slice(0, 18).forEach(function (it) {
      var pinned = isPinned(it.id);
      var card = document.createElement("article");
      card.className = "aru-sku-card";
      card.innerHTML =
        '<div class="aru-sku-img">' +
          '<img loading="lazy" src="' + encodeURI(it.img) + '" alt="' + it.title + '" />' +
        '</div>' +
        '<div class="aru-sku-body">' +
          '<div class="aru-sku-title">' + it.title + '</div>' +
          '<div class="aru-sku-spec">' + it.hide + ' · ' + it.moq + '</div>' +
          '<div class="aru-sku-foot">' +
            '<span class="aru-sku-fob">' + it.fob + '</span>' +
            '<button type="button" class="aru-pin' + (pinned ? " is-pinned" : "") + '">' + (pinned ? "IN RFQ ✓" : "+ RFQ") + '</button>' +
          '</div>' +
        '</div>';

      var btn = card.querySelector(".aru-pin");
      btn.onclick = function () {
        var now = toggleRfq(it);
        btn.classList.toggle("is-pinned", now);
        btn.textContent = now ? "IN RFQ ✓" : "+ RFQ";
      };
      grid.appendChild(card);
    });
  }

  function openRfqModal() {
    var modal = document.getElementById("aru-rfq-modal");
    var listEl = document.getElementById("aru-rfq-list");
    if (!modal || !listEl) return;
    var items = loadRfq();
    listEl.innerHTML = items.length
      ? items.map(function (it) {
          return '<div class="aru-rfq-item"><span><strong>' + it.id + '</strong> — ' + it.title + ' (' + it.fob + ')</span><button type="button" class="aru-pin" data-aru-rm="' + it.id + '">REMOVE</button></div>';
        }).join("")
      : '<p style="font-size:0.72rem;color:#a1a1aa">No SKUs pinned yet. Click + RFQ on any genuine leather piece to build your FOB Dhaka export brief.</p>';

    listEl.querySelectorAll("[data-aru-rm]").forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute("data-aru-rm");
        saveRfq(loadRfq().filter(function (x) { return x.id !== id; }));
        openRfqModal();
        renderGrid();
      };
    });
    modal.classList.add("is-open");
  }

  function mount() {
    if (document.getElementById("arutemika-giant-root")) return;

    var mosaicImgs = STATE.images.slice(0, 6);
    var spot1 = STATE.items[0] || { img: STATE.images[6] || "", fob: "FOB $24 · MOQ 100", title: "Full-Grain Tote" };
    var spot2 = STATE.items[1] || { img: STATE.images[7] || "", fob: "FOB $14 · MOQ 100", title: "Veg-Tan Bifold" };
    var big1  = STATE.images[8] || STATE.images[0] || "";
    var big2  = STATE.images[9] || STATE.images[1] || "";
    var p1    = STATE.images[10] || STATE.images[2] || "";
    var p2    = STATE.images[11] || STATE.images[3] || "";
    var p3    = STATE.images[12] || STATE.images[4] || "";

    var root = document.createElement("section");
    root.id = "arutemika-giant-root";
    root.className = "aru-root";

    root.innerHTML =
      '<div class="aru-cmdbar">' +
        '<div class="aru-cmd-top">' +
          '<div class="aru-brand">ARUTEMIKA <span class="aru-brand-tag">GENUINE LEATHER ONLY · BD</span></div>' +
          '<div class="aru-search-wrap">' +
            '<input id="aru-search-input" class="aru-search" type="search" placeholder="Search full-grain bags, veg-tan wallets, belts, jackets, OEM SKU..." />' +
            '<button type="button" id="aru-search-go" class="aru-search-btn">FIND</button>' +
          '</div>' +
          '<button type="button" id="aru-open-rfq" class="aru-rfq-btn">LIVE RFQ BAG (<span id="aru-rfq-count">' + loadRfq().length + '</span>)</button>' +
        '</div>' +
        '<div class="aru-cats">' +
          CATS.map(function (c) {
            return '<button type="button" class="aru-cat-btn' + (c.key === "all" ? " is-active" : "") + '" data-aru-cat="' + c.key + '">' + c.label + '</button>';
          }).join("") +
        '</div>' +
      '</div>' +

      '<div class="aru-wrap">' +
        /* 1. Etsy-Style 6-Tile Mosaic + 2 Spotlight Cards */
        '<div class="aru-hero">' +
          '<div class="aru-mosaic">' +
            mosaicImgs.map(function (src) {
              return '<div class="aru-mosaic-tile"><img src="' + encodeURI(src) + '" alt="Arutemika Genuine Leather" /></div>';
            }).join("") +
          '</div>' +
          '<div class="aru-hero-right">' +
            '<div class="aru-spot-pair">' +
              '<div class="aru-spot-card"><img src="' + encodeURI(spot1.img) + '" alt="' + spot1.title + '" /><span class="aru-fob-pill">' + spot1.fob + '</span></div>' +
              '<div class="aru-spot-card"><img src="' + encodeURI(spot2.img) + '" alt="' + spot2.title + '" /><span class="aru-fob-pill">' + spot2.fob + '</span></div>' +
            '</div>' +
            '<div class="aru-hero-copy">' +
              '<div class="aru-kicker">AUTHENTIC MANUFACTURING UNIT · DHAKA, BANGLADESH</div>' +
              '<h1 class="aru-h1">GENUINE LEATHER EXPORT GIANT. ZERO PU.</h1>' +
              '<p class="aru-lead">Direct-from-floor OEM & private-label production for Japan & EU brands. 100% full-grain cowhide & vegetable-tanned buffalo hide with solid brass & 316L steel hardware.</p>' +
              '<div class="aru-cta-row">' +
                '<button type="button" class="aru-btn-gold" id="aru-jump-grid">EXPLORE EXPORT CATALOG ↓</button>' +
                '<button type="button" class="aru-btn-ghost" id="aru-jump-rfq">REQUEST FACTORY SAMPLE</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        /* 2. Curated Export Picks (2 Big + Factory Picks Callout + 6-Col Grid) */
        '<div id="aru-catalog-section">' +
          '<div class="aru-sec-head">' +
            '<h2 class="aru-h2">CURATED EXPORT LINES</h2>' +
            '<span class="aru-sec-meta" id="aru-result-count">LOADING SKUS...</span>' +
          '</div>' +
          '<div class="aru-curated-top">' +
            '<div class="aru-big-card" data-aru-filter="bags"><img src="' + encodeURI(big1) + '" alt="Japan Spec Carry" /><div class="aru-big-label">JAPAN-SPEC VEG-TAN CARRY →</div></div>' +
            '<div class="aru-big-card" data-aru-filter="wallets"><img src="' + encodeURI(big2) + '" alt="EU Full-Grain SLG" /><div class="aru-big-label">EU FULL-GRAIN WALLETS &amp; SLG →</div></div>' +
            '<div class="aru-callout">' +
              '<div class="aru-kicker">DIRECT OEM FLOOR</div>' +
              '<div style="font-family:Space Grotesk,sans-serif;font-size:1.25rem;font-weight:900;line-height:1.1">BUILT FOR GLOBAL BRANDS.</div>' +
              '<p style="margin:0;font-size:0.68rem;color:#a1a1aa;line-height:1.5">7-day prototype sampling. Custom brass dies, debossing & export packaging straight from our Dhaka unit.</p>' +
              '<button type="button" class="aru-btn-gold" id="aru-callout-rfq">OPEN RFQ BRIEF</button>' +
            '</div>' +
          '</div>' +
          '<div class="aru-grid-6" id="aru-sku-grid"></div>' +
        '</div>' +

        /* 3. Inside the Dhaka Floor (Minimized Authentic Factory Stories) */
        '<div>' +
          '<div class="aru-sec-head">' +
            '<h2 class="aru-h2">INSIDE THE MANUFACTURING UNIT</h2>' +
            '<span class="aru-sec-meta">NO BROKERS · 100% IN-HOUSE FLOOR</span>' +
          '</div>' +
          '<div class="aru-proof-grid">' +
            '<article class="aru-proof-card"><img src="' + encodeURI(p1) + '" alt="Tannery Selection" /><div class="aru-proof-body"><div class="aru-kicker">01 // TANNERY SOURCING</div><h3 class="aru-proof-title">HEMAYETPUR FULL-GRAIN HIDES</h3><p class="aru-proof-desc">Every drum lot is hand-graded for grain density, oil pull-up, and zero synthetic backing before entering our cutting room.</p></div></article>' +
            '<article class="aru-proof-card"><img src="' + encodeURI(p2) + '" alt="Pattern & Stitching" /><div class="aru-proof-body"><div class="aru-kicker">02 // CUTTING & STITCHING</div><h3 class="aru-proof-title">MASTER PATTERN & EDGE PAINT</h3><p class="aru-proof-desc">Precision skiving, bonded nylon stitching, and multi-coat hand-burnished edges engineered to Japan & EU retail tolerances.</p></div></article>' +
            '<article class="aru-proof-card"><img src="' + encodeURI(p3) + '" alt="Export QA" /><div class="aru-proof-body"><div class="aru-kicker">03 // EXPORT COMPLIANCE</div><h3 class="aru-proof-title">3-STAGE AQL & FOB DHAKA</h3><p class="aru-proof-desc">Hardware pull-tests, moisture checks, and carton-level inspection before air or sea dispatch worldwide.</p></div></article>' +
          '</div>' +
        '</div>' +
      '</div>' +

      /* Live RFQ Modal */
      '<div id="aru-rfq-modal">' +
        '<div class="aru-modal-box">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">' +
            '<strong style="color:var(--aru-gold);letter-spacing:0.14em">ARUTEMIKA LIVE EXPORT RFQ</strong>' +
            '<button type="button" class="aru-pin" id="aru-close-rfq">CLOSE [ESC]</button>' +
          '</div>' +
          '<div id="aru-rfq-list"></div>' +
          '<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">' +
            '<button type="button" class="aru-btn-gold" id="aru-copy-rfq">COPY BRIEF FOR WHATSAPP / EMAIL</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.insertBefore(root, document.body.firstChild);

    // Events
    root.querySelectorAll("[data-aru-cat]").forEach(function (b) {
      b.onclick = function () {
        STATE.cat = b.getAttribute("data-aru-cat");
        root.querySelectorAll("[data-aru-cat]").forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active");
        renderGrid();
      };
    });

    root.querySelectorAll("[data-aru-filter]").forEach(function (card) {
      card.onclick = function () {
        var c = card.getAttribute("data-aru-filter");
        STATE.cat = c;
        root.querySelectorAll("[data-aru-cat]").forEach(function (x) {
          x.classList.toggle("is-active", x.getAttribute("data-aru-cat") === c);
        });
        renderGrid();
        document.getElementById("aru-sku-grid").scrollIntoView({ behavior: "smooth", block: "start" });
      };
    });

    var sInput = document.getElementById("aru-search-input");
    sInput.oninput = function () { STATE.query = sInput.value; renderGrid(); };
    document.getElementById("aru-search-go").onclick = function () {
      STATE.query = sInput.value;
      renderGrid();
      document.getElementById("aru-sku-grid").scrollIntoView({ behavior: "smooth", block: "start" });
    };

    document.getElementById("aru-jump-grid").onclick = function () {
      document.getElementById("aru-catalog-section").scrollIntoView({ behavior: "smooth" });
    };
    document.getElementById("aru-jump-rfq").onclick = openRfqModal;
    document.getElementById("aru-open-rfq").onclick = openRfqModal;
    document.getElementById("aru-callout-rfq").onclick = openRfqModal;
    document.getElementById("aru-close-rfq").onclick = function () {
      document.getElementById("aru-rfq-modal").classList.remove("is-open");
    };
    document.getElementById("aru-copy-rfq").onclick = function () {
      var lines = ["ARUTEMIKA GENUINE LEATHER EXPORT RFQ (FOB DHAKA):"];
      loadRfq().forEach(function (it, i) { lines.push((i + 1) + ". " + it.id + " | " + it.title + " | " + it.fob + " | " + it.moq); });
      if (navigator.clipboard) navigator.clipboard.writeText(lines.join("\n"));
      this.textContent = "COPIED BRIEF ✓";
      var self = this;
      setTimeout(function () { self.textContent = "COPY BRIEF FOR WHATSAPP / EMAIL"; }, 1800);
    };

    renderGrid();
  }

  function boot() {
    Promise.all([
      fetch("/arutemika-giant/arutemika-media.json").then(function (r) { return r.ok ? r.json() : { images: [] }; }).catch(function () { return { images: [] }; }),
      fetch("/export-catalog.json").then(function (r) { return r.ok ? r.json() : null; }).catch(function () {
        return fetch("/public/export-catalog.json").then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
      })
    ]).then(function (res) {
      STATE.images = Array.isArray(res[0].images) ? res[0].images : [];
      STATE.items = normalizeCatalog(res[1], STATE.images);
      mount();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();
