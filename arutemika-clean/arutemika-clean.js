(function () {
  if (window.__ARUTEMIKA_CLEAN_V4__) return;
  window.__ARUTEMIKA_CLEAN_V4__ = true;

  var SLIDES = [
    {
      kicker: "GENUINE LEATHER EXPORT GIANT · DHAKA, BD",
      title: "FULL-GRAIN LEATHER. EUROPEAN STANDARDS.",
      desc: "BSCI & SEDEX audited unit. 100% real leather. Zero PU.",
      primary: { label: "EXPLORE CATALOG →", page: "catalog" },
      secondary: { label: "REQUEST RFQ", page: "rfq" }
    },
    {
      kicker: "OEM & PRIVATE LABEL · MOQ 200 PCS",
      title: "BAGS, WALLETS & FOOTWEAR.",
      desc: "30+ styles weekly. Direct FOB Chittagong & 7-day DHL samples.",
      primary: { label: "BROWSE LINES →", page: "catalog" },
      secondary: { label: "FACTORY FLOOR", page: "factory" }
    },
    {
      kicker: "UPFRONT AUDIT DOCS · ZERO CHASING",
      title: "BSCI · SEDEX · REACH · EUDR READY.",
      desc: "Full traceability, lab reports & AQL QC on every shipment.",
      primary: { label: "COMPLIANCE →", page: "compliance" },
      secondary: { label: "TALK BUSINESS", page: "rfq" }
    }
  ];

  var PAGE_MAP = { home: [], catalog: [], compliance: [], factory: [], rfq: [] };
  var LOW_TEXT = true;
  var CURRENT_VIEW = "versatile";
  var CURRENT_SLIDE = 0;

  function applyLowText() {
    document.querySelectorAll("p").forEach(function (p) {
      if (p.closest("#ac-nav") || p.closest("#ac-hero")) return;
      if ((p.innerText || "").trim().length > 90) {
        if (LOW_TEXT) p.classList.add("ac-lowtext");
        else p.classList.remove("ac-lowtext");
        if (!p.dataset.acClick) {
          p.dataset.acClick = "1";
          p.title = "Tap to toggle full text";
          p.addEventListener("click", function () { p.classList.toggle("is-open"); });
        }
      }
    });
  }

  function classifySection(el) {
    var txt = (el.innerText || "").toLowerCase();
    var idc = ((el.id || "") + " " + (el.className || "")).toLowerCase();
    if (idc.indexOf("rfq") !== -1 || txt.indexOf("start your sourcing") !== -1 || txt.indexOf("let's talk business") !== -1) return "rfq";
    if (idc.indexOf("compliance") !== -1 || txt.indexOf("eu-ready compliance") !== -1 || (txt.indexOf("bsci") !== -1 && txt.indexOf("eudr") !== -1)) return "compliance";
    if (idc.indexOf("catalog") !== -1 || idc.indexOf("product") !== -1 || idc.indexOf("marketplace") !== -1 || txt.indexOf("moq 200") !== -1 || txt.indexOf("add to batch rfq") !== -1) return "catalog";
    if (idc.indexOf("story") !== -1 || idc.indexOf("atelier") !== -1 || idc.indexOf("factory") !== -1 || txt.indexOf("tannery") !== -1) return "factory";
    return "home";
  }

  function applyGrids() {
    var grids = [];
    document.querySelectorAll("div").forEach(function (el) {
      if (el.closest("#ac-nav") || el.closest("#ac-hero") || el.closest(".product-card") || el.closest(".sku-card")) return;
      var cardKids = Array.from(el.children).filter(function (c) {
        var cls = (c.className || "").toString().toLowerCase();
        return cls.indexOf("product-card") !== -1 || cls.indexOf("sku-card") !== -1 || cls.indexOf("catalog-card") !== -1;
      });
      if (cardKids.length >= 3) grids.push({ el: el, cards: cardKids });
    });

    var pattern = ["ac-grid-bento", "ac-grid-carousel", "ac-grid-4col"];
    grids.forEach(function (gObj, i) {
      var g = gObj.el;
      g.classList.remove("ac-grid-bento", "ac-grid-carousel", "ac-grid-4col");
      if (CURRENT_VIEW === "versatile") g.classList.add(pattern[i % pattern.length]);
      else if (CURRENT_VIEW === "bento") g.classList.add("ac-grid-bento");
      else if (CURRENT_VIEW === "carousel") g.classList.add("ac-grid-carousel");
      else g.classList.add("ac-grid-4col");

      if (!g.dataset.acPaged && gObj.cards.length > 8) {
        g.dataset.acPaged = "1";
        gObj.cards.slice(8).forEach(function (c) { c.classList.add("ac-lazy-hidden"); });
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ac-load-more";
        btn.textContent = "MORE STYLES (+" + (gObj.cards.length - 8) + ")";
        btn.onclick = function () {
          gObj.cards.forEach(function (c) { c.classList.remove("ac-lazy-hidden"); });
          btn.remove();
        };
        g.insertAdjacentElement("afterend", btn);
      }
    });
  }

  function filterCatalog(kw) {
    var q = (kw === "all" ? "" : kw).toLowerCase();
    document.querySelectorAll(".product-card, .sku-card, .catalog-card").forEach(function (c) {
      if (q) c.classList.remove("ac-lazy-hidden");
      var txt = (c.innerText || "").toLowerCase();
      c.style.display = (!q || txt.indexOf(q) !== -1) ? "" : "none";
    });
  }

  function navigate(page, filterKw) {
    if (!PAGE_MAP[page]) page = "home";
    window.location.hash = "#" + page;

    var hero = document.getElementById("ac-hero");
    var subbar = document.getElementById("ac-subbar");
    if (hero) hero.style.display = (page === "home") ? "block" : "none";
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
      applyGrids();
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
    document.querySelectorAll("img").forEach(function (img, idx) {
      if (idx > 3) { img.loading = "lazy"; img.decoding = "async"; }
    });

    var nativeHeader = document.querySelector("header, nav");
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
            '<button type="button" class="ac-drop-item" data-ac-cat="wallet">WALLETS &amp; SLG</button>' +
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
        '<button type="button" class="ac-pill is-active" data-ac-pill="all">ALL</button>' +
        '<button type="button" class="ac-pill" data-ac-pill="tote">TOTES</button>' +
        '<button type="button" class="ac-pill" data-ac-pill="crossbody">CROSSBODY</button>' +
        '<button type="button" class="ac-pill" data-ac-pill="wallet">WALLETS</button>' +
        '<button type="button" class="ac-pill" data-ac-pill="backpack">BACKPACKS</button>' +
      '</div>' +
      '<div class="ac-views">' +
        '<button type="button" class="ac-pill is-active" data-ac-view="versatile">VERSATILE</button>' +
        '<button type="button" class="ac-pill" data-ac-view="bento">BENTO</button>' +
        '<button type="button" class="ac-pill" data-ac-view="carousel">CAROUSEL</button>' +
        '<button type="button" class="ac-pill" data-ac-view="4col">4-COL</button>' +
        '<button type="button" class="ac-pill is-active" id="ac-lowtext-toggle">LOW TEXT: ON</button>' +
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

    if (nativeHeader && nativeHeader.parentNode) {
      nativeHeader.insertAdjacentElement("afterend", nav);
      nav.insertAdjacentElement("afterend", subbar);
      subbar.insertAdjacentElement("afterend", hero);
    } else {
      document.body.insertBefore(hero, document.body.firstChild);
      document.body.insertBefore(subbar, document.body.firstChild);
      document.body.insertBefore(nav, document.body.firstChild);
    }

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
        else applyGrids();
      };
    });

    var ltBtn = document.getElementById("ac-lowtext-toggle");
    ltBtn.onclick = function () {
      LOW_TEXT = !LOW_TEXT;
      ltBtn.textContent = LOW_TEXT ? "LOW TEXT: ON" : "LOW TEXT: FULL";
      ltBtn.classList.toggle("is-active", LOW_TEXT);
      applyLowText();
    };

    document.querySelectorAll("[data-ac-dot]").forEach(function (d) {
      d.onclick = function () { setSlide(parseInt(d.getAttribute("data-ac-dot"), 10)); };
    });

    setInterval(function () { setSlide(CURRENT_SLIDE + 1); }, 5500);
    applyLowText();
    applyGrids();
    setTimeout(function () { applyLowText(); applyGrids(); }, 1000);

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
