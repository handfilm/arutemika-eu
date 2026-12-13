(function () {
  if (window.__ARUTEMIKA_CLEAN_V2__) return;
  window.__ARUTEMIKA_CLEAN_V2__ = true;

  var SLIDES = [
    {
      kicker: "GENUINE LEATHER EXPORT GIANT · DHAKA, BANGLADESH · EST. 1998",
      title: "FULL-GRAIN LEATHER. EUROPEAN STANDARDS.",
      desc: "BSCI Grade A & SEDEX audited unit. 100% genuine cowhide & veg-tan leather. Zero PU.",
      primary: { label: "EXPLORE CATALOG →", page: "catalog" },
      secondary: { label: "REQUEST RFQ", page: "rfq" }
    },
    {
      kicker: "OEM & PRIVATE LABEL · MOQ 200 PCS / STYLE",
      title: "BAGS, WALLETS & FOOTWEAR.",
      desc: "30+ factory styles weekly. Direct FOB Chittagong pricing & 7-day DHL sample dispatch.",
      primary: { label: "BROWSE LINES →", page: "catalog" },
      secondary: { label: "FACTORY FLOOR", page: "factory" }
    },
    {
      kicker: "UPFRONT AUDIT DOCS · ZERO CHASING",
      title: "BSCI · SEDEX · REACH · EUDR READY.",
      desc: "Full leather traceability, chemical test reports & AQL third-party QC on every order.",
      primary: { label: "COMPLIANCE →", page: "compliance" },
      secondary: { label: "TALK BUSINESS", page: "rfq" }
    }
  ];

  var PAGE_MAP = { home: [], catalog: [], compliance: [], factory: [], rfq: [] };
  var GRID_CONTAINERS = [];
  var CURRENT_VIEW = "versatile";
  var CURRENT_SLIDE = 0;

  function classifySection(el) {
    var txt = (el.innerText || "").toLowerCase();
    var idc = ((el.id || "") + " " + (el.className || "")).toLowerCase();

    // Hide legacy white hero on home since #ac-hero replaces it cleanly
    if (txt.indexOf("genuine leather.") !== -1 && txt.indexOf("european standards.") !== -1 && txt.indexOf("bsci grade a") !== -1) {
      el.classList.add("ac-dup-hidden");
      return "home";
    }
    if (idc.indexOf("rfq") !== -1 || txt.indexOf("start your sourcing") !== -1 || txt.indexOf("let's talk business") !== -1 || txt.indexOf("request for quotation") !== -1) {
      return "rfq";
    }
    if (idc.indexOf("compliance") !== -1 || txt.indexOf("eu-ready compliance") !== -1 || (txt.indexOf("bsci") !== -1 && txt.indexOf("sedex") !== -1 && txt.indexOf("eudr") !== -1)) {
      return "compliance";
    }
    if (idc.indexOf("catalog") !== -1 || idc.indexOf("product") !== -1 || idc.indexOf("marketplace") !== -1 || txt.indexOf("moq 200") !== -1 || txt.indexOf("add to batch rfq") !== -1 || txt.indexOf("section ") !== -1) {
      return "catalog";
    }
    if (idc.indexOf("story") !== -1 || idc.indexOf("atelier") !== -1 || idc.indexOf("factory") !== -1 || idc.indexOf("about") !== -1 || txt.indexOf("tannery") !== -1) {
      return "factory";
    }
    return "home";
  }

  function applyVersatileGrids() {
    var grids = [];
    document.querySelectorAll("div, section").forEach(function (el) {
      if (el.closest("#ac-nav") || el.closest("#ac-hero") || el.closest("#ac-home-hub")) return;
      var directCards = Array.from(el.children).filter(function (c) {
        var cls = (c.className || "").toString().toLowerCase();
        return cls.indexOf("card") !== -1 || (c.querySelector("img") && (c.innerText || "").indexOf("$") !== -1);
      });
      if (directCards.length >= 3) grids.push(el);
    });
    GRID_CONTAINERS = grids;

    var pattern = ["ac-grid-bento", "ac-grid-carousel", "ac-grid-4col", "ac-grid-5col"];
    GRID_CONTAINERS.forEach(function (g, i) {
      g.classList.remove("ac-grid-bento", "ac-grid-carousel", "ac-grid-4col", "ac-grid-5col");
      if (CURRENT_VIEW === "versatile") g.classList.add(pattern[i % pattern.length]);
      else if (CURRENT_VIEW === "bento") g.classList.add("ac-grid-bento");
      else if (CURRENT_VIEW === "carousel") g.classList.add("ac-grid-carousel");
      else g.classList.add("ac-grid-4col");
    });
  }

  function simplifyTextAndDedupe() {
    // 1. Clamp verbose paragraphs to 2 clean lines (click to expand anytime)
    document.querySelectorAll("p").forEach(function (p) {
      if (p.closest("#ac-nav") || p.closest("#ac-hero") || p.closest("#ac-home-hub")) return;
      if ((p.innerText || "").trim().length > 130 && !p.classList.contains("ac-clamp-2")) {
        p.classList.add("ac-clamp-2");
        p.title = "Click to expand full details";
        p.addEventListener("click", function () { p.classList.toggle("is-expanded"); });
      }
    });

    // 2. Deduplicate repeated product cards
    var seen = {};
    document.querySelectorAll(".product-card, .sku-card, .catalog-card, [class*='product-card']").forEach(function (card) {
      var img = card.querySelector("img");
      var h = card.querySelector("h2, h3, h4");
      var k = (img ? (img.getAttribute("src") || "").split("?")[0].split("/").pop().toLowerCase() : "") + "::" + (h ? (h.innerText || "").trim().toLowerCase() : "");
      if (k.length > 5) {
        if (seen[k]) card.classList.add("ac-dup-hidden");
        else seen[k] = true;
      }
    });
  }

  function filterCatalog(kw) {
    var searchBox = document.querySelector("input[type='search'], input[placeholder*='Search' i]");
    if (searchBox) {
      searchBox.value = kw === "all" ? "" : kw;
      searchBox.dispatchEvent(new Event("input", { bubbles: true }));
    }
    // Fallback direct card filter if native search isn't bound
    var q = (kw === "all" ? "" : kw).toLowerCase();
    document.querySelectorAll(".product-card, .sku-card, .catalog-card, [class*='product-card']").forEach(function (c) {
      if (c.classList.contains("ac-dup-hidden")) return;
      var txt = (c.innerText || "").toLowerCase();
      c.style.display = (!q || txt.indexOf(q) !== -1) ? "" : "none";
    });
  }

  function navigate(page, filterKw) {
    if (!PAGE_MAP[page]) page = "home";
    window.location.hash = "#" + page;

    var hero = document.getElementById("ac-hero");
    var hub = document.getElementById("ac-home-hub");
    var subbar = document.getElementById("ac-subbar");
    if (hero) hero.style.display = (page === "home") ? "block" : "none";
    if (hub) hub.style.display = (page === "home") ? "grid" : "none";
    if (subbar) subbar.style.display = (page === "catalog" || page === "home") ? "flex" : "none";

    Object.keys(PAGE_MAP).forEach(function (k) {
      PAGE_MAP[k].forEach(function (el) {
        if (k === page) el.classList.remove("ac-hidden-page");
        else el.classList.add("ac-hidden-page");
      });
    });

    document.querySelectorAll("#ac-nav .ac-link").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-ac-page") === page);
    });

    if (page === "catalog") {
      applyVersatileGrids();
      if (filterKw) filterCatalog(filterKw);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setSlide(idx) {
    var slides = document.querySelectorAll("#ac-hero .ac-slide");
    var dots = document.querySelectorAll("#ac-hero .ac-dot");
    if (!slides.length) return;
    CURRENT_SLIDE = (idx + slides.length) % slides.length;
    slides.forEach(function (s, i) { s.classList.toggle("is-active", i === CURRENT_SLIDE); });
    dots.forEach(function (d, i) { d.classList.toggle("is-active", i === CURRENT_SLIDE); });
  }

  function mountShell(slideImgs) {
    document.body.classList.add("ac-active");
    document.querySelectorAll("header, nav, #arutemika-giant-root").forEach(function (el) {
      el.classList.add("ac-dup-hidden");
    });

    var container = document.querySelector("main") || document.body;
    Array.from(container.children).forEach(function (el) {
      var tag = el.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "HEADER" || tag === "NAV") return;
      if (el.id && el.id.indexOf("ac-") === 0) return;
      PAGE_MAP[classifySection(el)].push(el);
    });

    var nav = document.createElement("div");
    nav.id = "ac-nav";
    nav.innerHTML =
      '<div class="ac-brand" data-ac-go="home">ARUTEMIKA <span class="ac-badge">GENUINE LEATHER · BD</span></div>' +
      '<div class="ac-links">' +
        '<button type="button" class="ac-link is-active" data-ac-page="home">HOME</button>' +
        '<div class="ac-drop">' +
          '<button type="button" class="ac-link" data-ac-page="catalog">CATALOG ▾</button>' +
          '<div class="ac-drop-menu">' +
            '<button type="button" class="ac-drop-item" data-ac-cat="all">ALL EXPORT LINES</button>' +
            '<button type="button" class="ac-drop-item" data-ac-cat="tote">BAGS &amp; TOTES</button>' +
            '<button type="button" class="ac-drop-item" data-ac-cat="crossbody">CROSSBODY &amp; BUCKET</button>' +
            '<button type="button" class="ac-drop-item" data-ac-cat="wallet">RFID WALLETS &amp; SLG</button>' +
            '<button type="button" class="ac-drop-item" data-ac-cat="backpack">BACKPACKS &amp; BRIEF</button>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="ac-link" data-ac-page="compliance">COMPLIANCE</button>' +
        '<button type="button" class="ac-link" data-ac-page="factory">FACTORY</button>' +
        '<button type="button" class="ac-link ac-link-cta" data-ac-page="rfq">RFQ / CONTACT</button>' +
      '</div>';

    var subbar = document.createElement("div");
    subbar.id = "ac-subbar";
    subbar.innerHTML =
      '<div class="ac-pills">' +
        '<button type="button" class="ac-pill is-active" data-ac-pill="all">ALL LINES</button>' +
        '<button type="button" class="ac-pill" data-ac-pill="tote">TOTES</button>' +
        '<button type="button" class="ac-pill" data-ac-pill="crossbody">CROSSBODY</button>' +
        '<button type="button" class="ac-pill" data-ac-pill="wallet">WALLETS &amp; SLG</button>' +
        '<button type="button" class="ac-pill" data-ac-pill="backpack">BACKPACKS</button>' +
        '<button type="button" class="ac-pill" data-ac-pill="messenger">MESSENGERS</button>' +
      '</div>' +
      '<div class="ac-views">' +
        '<button type="button" class="ac-pill is-active" data-ac-view="versatile">VERSATILE</button>' +
        '<button type="button" class="ac-pill" data-ac-view="bento">BENTO</button>' +
        '<button type="button" class="ac-pill" data-ac-view="carousel">CAROUSEL</button>' +
        '<button type="button" class="ac-pill" data-ac-view="4col">4-COL</button>' +
      '</div>';

    var hero = document.createElement("section");
    hero.id = "ac-hero";
    hero.innerHTML =
      SLIDES.map(function (s, i) {
        var img = slideImgs[i % Math.max(1, slideImgs.length)] || "";
        return '<div class="ac-slide' + (i === 0 ? " is-active" : "") + '">' +
          (img ? '<img src="' + encodeURI(img) + '" alt="' + s.title + '" />' : '') +
          '<div class="ac-slide-overlay">' +
            '<div class="ac-slide-kicker">' + s.kicker + '</div>' +
            '<h1 class="ac-slide-title">' + s.title + '</h1>' +
            '<p class="ac-slide-desc">' + s.desc + '</p>' +
            '<div class="ac-slide-btns">' +
              '<button type="button" class="ac-btn-primary" data-ac-go="' + s.primary.page + '">' + s.primary.label + '</button>' +
              '<button type="button" class="ac-btn-outline" data-ac-go="' + s.secondary.page + '">' + s.secondary.label + '</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join("") +
      '<div class="ac-hero-dots">' +
        SLIDES.map(function (_, i) { return '<button type="button" class="ac-dot' + (i === 0 ? " is-active" : "") + '" data-ac-dot="' + i + '"></button>'; }).join("") +
      '</div>';

    var hub = document.createElement("section");
    hub.id = "ac-home-hub";
    hub.innerHTML =
      '<div class="ac-hub-card" data-ac-go="catalog"><div class="ac-hub-num">01 // EXPORT LINES</div><div class="ac-hub-t">B2B CATALOG →</div><div class="ac-hub-d">Bento, Carousel &amp; Spec grids with 3D, Specs &amp; Batch RFQ.</div></div>' +
      '<div class="ac-hub-card" data-ac-go="compliance"><div class="ac-hub-num">02 // AUDIT READY</div><div class="ac-hub-t">COMPLIANCE →</div><div class="ac-hub-d">BSCI, SEDEX, REACH, EUDR &amp; AQL inspection docs.</div></div>' +
      '<div class="ac-hub-card" data-ac-go="factory"><div class="ac-hub-num">03 // DHAKA FLOOR</div><div class="ac-hub-t">FACTORY UNIT →</div><div class="ac-hub-d">In-house leather sourcing, stitching &amp; 7-day DHL samples.</div></div>' +
      '<div class="ac-hub-card" data-ac-go="rfq"><div class="ac-hub-num">04 // DIRECT DESK</div><div class="ac-hub-t">START RFQ →</div><div class="ac-hub-d">24-hour quotation, WhatsApp direct &amp; FOB Chittagong.</div></div>';

    document.body.insertBefore(hub, document.body.firstChild);
    document.body.insertBefore(hero, document.body.firstChild);
    document.body.insertBefore(subbar, document.body.firstChild);
    document.body.insertBefore(nav, document.body.firstChild);

    // Events
    document.querySelectorAll("[data-ac-page]").forEach(function (b) {
      b.onclick = function () { navigate(b.getAttribute("data-ac-page")); };
    });
    document.querySelectorAll("[data-ac-go]").forEach(function (b) {
      b.onclick = function () { navigate(b.getAttribute("data-ac-go")); };
    });
    document.querySelectorAll("[data-ac-cat]").forEach(function (b) {
      b.onclick = function (e) { e.stopPropagation(); navigate("catalog", b.getAttribute("data-ac-cat")); };
    });
    document.querySelectorAll("[data-ac-pill]").forEach(function (b) {
      b.onclick = function () {
        document.querySelectorAll("[data-ac-pill]").forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active");
        navigate("catalog", b.getAttribute("data-ac-pill"));
      };
    });
    document.querySelectorAll("[data-ac-view]").forEach(function (b) {
      b.onclick = function () {
        CURRENT_VIEW = b.getAttribute("data-ac-view");
        document.querySelectorAll("[data-ac-view]").forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active");
        if (window.location.hash !== "#catalog") navigate("catalog");
        else applyVersatileGrids();
      };
    });
    document.querySelectorAll("[data-ac-dot]").forEach(function (d) {
      d.onclick = function () { setSlide(parseInt(d.getAttribute("data-ac-dot"), 10)); };
    });

    setInterval(function () { setSlide(CURRENT_SLIDE + 1); }, 5500);

    simplifyTextAndDedupe();
    applyVersatileGrids();
    setTimeout(function () { simplifyTextAndDedupe(); applyVersatileGrids(); }, 1000);

    var initial = (window.location.hash || "#home").replace("#", "");
    navigate(PAGE_MAP[initial] ? initial : "home");
  }

  function boot() {
    fetch("/arutemika-clean/slides.json")
      .then(function (r) { return r.ok ? r.json() : { images: [] }; })
      .catch(function () { return { images: [] }; })
      .then(function (d) { mountShell(d.images || []); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();
