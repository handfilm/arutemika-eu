(function () {
  if (window.__ARUTEMIKA_CLEAN_V1__) return;
  window.__ARUTEMIKA_CLEAN_V1__ = true;

  var SLIDES = [
    {
      kicker: "BANGLADESH GENUINE LEATHER EXPORT GIANT · EST. 1998",
      title: "FULL-GRAIN LEATHER. EUROPEAN STANDARDS.",
      desc: "BSCI Grade A & SEDEX audited manufacturing unit in Dhaka. 100% genuine full-grain cowhide & vegetable-tanned leather. Zero synthetic PU.",
      primary: { label: "EXPLORE CATALOG →", page: "catalog" },
      secondary: { label: "REQUEST RFQ", page: "rfq" }
    },
    {
      kicker: "OEM & PRIVATE LABEL · MOQ 200 PCS / STYLE",
      title: "BAGS, TOTES & SMALL LEATHER GOODS.",
      desc: "30+ new factory styles weekly. Direct FOB Chittagong / Dhaka pricing with 7–10 day pre-production sample dispatch via DHL Express.",
      primary: { label: "BAGS & WALLETS →", page: "catalog" },
      secondary: { label: "FACTORY FLOOR", page: "factory" }
    },
    {
      kicker: "UPFRONT DOCUMENTATION · ZERO CHASING",
      title: "EU-READY COMPLIANCE: BSCI · REACH · EUDR.",
      desc: "Full traceability, REACH chemical testing, SMETA audit readiness, and AQL third-party QC inspection available for every shipment.",
      primary: { label: "VIEW COMPLIANCE →", page: "compliance" },
      secondary: { label: "TALK BUSINESS", page: "rfq" }
    }
  ];

  var PAGE_MAP = { home: [], catalog: [], compliance: [], factory: [], rfq: [] };
  var CURRENT_SLIDE = 0;
  var SLIDE_TIMER = null;

  function classifySection(el) {
    var txt = (el.innerText || "").toLowerCase();
    var idc = ((el.id || "") + " " + (el.className || "")).toLowerCase();

    if (idc.indexOf("rfq") !== -1 || txt.indexOf("start your sourcing") !== -1 || txt.indexOf("let's talk business") !== -1 || txt.indexOf("request for quotation") !== -1) {
      return "rfq";
    }
    if (idc.indexOf("compliance") !== -1 || txt.indexOf("eu-ready compliance") !== -1 || (txt.indexOf("bsci") !== -1 && txt.indexOf("sedex") !== -1 && txt.indexOf("eudr") !== -1)) {
      return "compliance";
    }
    if (idc.indexOf("catalog") !== -1 || idc.indexOf("product") !== -1 || idc.indexOf("marketplace") !== -1 || txt.indexOf("moq 200") !== -1 || txt.indexOf("add to batch rfq") !== -1 || txt.indexOf("section 4:") !== -1 || txt.indexOf("section 6:") !== -1) {
      return "catalog";
    }
    if (idc.indexOf("story") !== -1 || idc.indexOf("atelier") !== -1 || idc.indexOf("factory") !== -1 || idc.indexOf("about") !== -1 || txt.indexOf("tannery") !== -1 || txt.indexOf("craftsmanship") !== -1) {
      return "factory";
    }
    return "home";
  }

  function dedupeBlocksAndPhotos() {
    var seenImg = {};
    var seenTitle = {};

    // Deduplicate product cards & repeated blocks
    var cards = document.querySelectorAll(".product-card, .sku-card, .catalog-card, [class*='card'], article");
    cards.forEach(function (card) {
      if (card.closest("#ac-nav") || card.closest("#ac-hero") || card.closest("#ac-home-hub")) return;
      var img = card.querySelector("img");
      var h = card.querySelector("h2, h3, h4, .title, [class*='title']");
      var keyImg = img ? (img.getAttribute("src") || "").split("?")[0].split("/").pop().toLowerCase() : "";
      var keyTitle = h ? (h.innerText || "").trim().toLowerCase() : "";

      if (keyImg && keyTitle) {
        var combo = keyImg + "::" + keyTitle;
        if (seenTitle[combo] || seenImg[keyImg]) {
          card.classList.add("ac-dup-hidden");
          return;
        }
        seenTitle[combo] = true;
        seenImg[keyImg] = true;
      } else if (keyImg && keyImg.length > 4) {
        if (seenImg[keyImg]) {
          card.classList.add("ac-dup-hidden");
          return;
        }
        seenImg[keyImg] = true;
      }
    });
  }

  function navigate(page, filterKw) {
    if (!PAGE_MAP[page]) page = "home";
    window.location.hash = "#" + page;

    var hero = document.getElementById("ac-hero");
    var hub = document.getElementById("ac-home-hub");
    if (hero) hero.style.display = (page === "home") ? "block" : "none";
    if (hub) hub.style.display = (page === "home") ? "grid" : "none";

    Object.keys(PAGE_MAP).forEach(function (k) {
      PAGE_MAP[k].forEach(function (el) {
        if (k === page) el.classList.remove("ac-hidden-page");
        else el.classList.add("ac-hidden-page");
      });
    });

    document.querySelectorAll("#ac-nav .ac-link").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-ac-page") === page);
    });

    if (page === "catalog" && filterKw) {
      var searchBox = document.querySelector("input[type='search'], input[placeholder*='Search' i]");
      if (searchBox) {
        searchBox.value = filterKw === "all" ? "" : filterKw;
        searchBox.dispatchEvent(new Event("input", { bubbles: true }));
      }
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

    // Hide old crowded header/nav & old giant overlay if present
    document.querySelectorAll("header, nav, #arutemika-giant-root").forEach(function (el) {
      el.classList.add("ac-dup-hidden");
    });

    // Collect top-level sections in body/main and group into pages
    var container = document.querySelector("main") || document.body;
    var blocks = Array.from(container.children).filter(function (el) {
      var tag = el.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "HEADER" || tag === "NAV") return false;
      if (el.id === "ac-nav" || el.id === "ac-hero" || el.id === "ac-home-hub" || el.id === "arutemika-giant-root") return false;
      return true;
    });

    blocks.forEach(function (el) {
      var target = classifySection(el);
      PAGE_MAP[target].push(el);
    });

    // Build Clean Navbar with Dropdown Menu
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
            '<button type="button" class="ac-drop-item" data-ac-cat="bag">BAGS &amp; TOTES</button>' +
            '<button type="button" class="ac-drop-item" data-ac-cat="wallet">WALLETS &amp; SLG</button>' +
            '<button type="button" class="ac-drop-item" data-ac-cat="footwear">FOOTWEAR &amp; BELTS</button>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="ac-link" data-ac-page="compliance">COMPLIANCE</button>' +
        '<button type="button" class="ac-link" data-ac-page="factory">FACTORY</button>' +
        '<button type="button" class="ac-link ac-link-cta" data-ac-page="rfq">RFQ / CONTACT</button>' +
      '</div>';

    // Build Top Hero Slider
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
        SLIDES.map(function (_, i) {
          return '<button type="button" class="ac-dot' + (i === 0 ? " is-active" : "") + '" data-ac-dot="' + i + '"></button>';
        }).join("") +
      '</div>';

    // Build Clean 4-Card Page Hub right below Hero
    var hub = document.createElement("section");
    hub.id = "ac-home-hub";
    hub.innerHTML =
      '<div class="ac-hub-card" data-ac-go="catalog"><div class="ac-hub-num">01 // EXPORT LINES</div><div class="ac-hub-t">B2B CATALOG →</div><div class="ac-hub-d">Deduplicated bags, totes, RFID wallets &amp; footwear with FOB pricing.</div></div>' +
      '<div class="ac-hub-card" data-ac-go="compliance"><div class="ac-hub-num">02 // AUDIT READY</div><div class="ac-hub-t">COMPLIANCE →</div><div class="ac-hub-d">BSCI, SEDEX, REACH, EUDR traceability &amp; AQL inspection docs.</div></div>' +
      '<div class="ac-hub-card" data-ac-go="factory"><div class="ac-hub-num">03 // DHAKA FLOOR</div><div class="ac-hub-t">FACTORY UNIT →</div><div class="ac-hub-d">In-house leather sourcing, cutting, stitching &amp; 7-day sampling.</div></div>' +
      '<div class="ac-hub-card" data-ac-go="rfq"><div class="ac-hub-num">04 // DIRECT DESK</div><div class="ac-hub-t">START RFQ →</div><div class="ac-hub-d">24-hour quotation, WhatsApp direct desk &amp; FOB Chittagong terms.</div></div>';

    document.body.insertBefore(hub, document.body.firstChild);
    document.body.insertBefore(hero, document.body.firstChild);
    document.body.insertBefore(nav, document.body.firstChild);

    // Wire Navigation & Dropdown
    document.querySelectorAll("[data-ac-page]").forEach(function (b) {
      b.onclick = function () { navigate(b.getAttribute("data-ac-page")); };
    });
    document.querySelectorAll("[data-ac-go]").forEach(function (b) {
      b.onclick = function () { navigate(b.getAttribute("data-ac-go")); };
    });
    document.querySelectorAll("[data-ac-cat]").forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        navigate("catalog", b.getAttribute("data-ac-cat"));
      };
    });
    document.querySelectorAll("[data-ac-dot]").forEach(function (d) {
      d.onclick = function () { setSlide(parseInt(d.getAttribute("data-ac-dot"), 10)); };
    });

    SLIDE_TIMER = setInterval(function () { setSlide(CURRENT_SLIDE + 1); }, 5500);

    // Run Duplicate Killer now & after dynamic JS renders
    dedupeBlocksAndPhotos();
    setTimeout(dedupeBlocksAndPhotos, 900);
    setTimeout(dedupeBlocksAndPhotos, 2200);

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
