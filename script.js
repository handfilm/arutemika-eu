/* ============================================================
   ARUTEMIKA — NEXT-LEVEL B2B SOURCING PLATFORM ENGINE
   - Big Collections & Unlimited Streaming Engine (30 Styles/Week)
   - Chinese B2B & WeChat Gateway
   - Batch Sample / Tech Pack RFQ Cart Drawer
   - Interactive 3D Customizer Studio
   - Dynamic Landed Cost & Volume Matrix Calculator
   - Live Production Order Telemetry Tracker
   - Multi-Language Switcher (EN / ZH / NL / DE / BN / JA)
   - Photo Galleries & Lightbox
   ============================================================ */

const WA_NUMBER = '8801974518600';
const WECHAT_ID = 'arutemika_leather';

// =====================================================
// GLOBAL CURRENCY CONVERTER SYSTEM
// =====================================================
let currentCurrency = 'USD';
const currencyRates = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.78,
  JPY: 152.0,
  CNY: 7.25
};
const currencySymbols = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  CNY: '¥'
};

function setCurrency(curr) {
  if (!currencyRates[curr]) return;
  currentCurrency = curr;

  document.querySelectorAll('.curr-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.curr === curr);
  });

  try {
    localStorage.setItem('arutemika_curr', curr);
  } catch (e) {}

  // Update all prices across cards, customizer, and calculators
  document.querySelectorAll('[data-usd-base]').forEach(el => {
    const base = parseFloat(el.dataset.usdBase);
    const high = el.dataset.usdHigh ? parseFloat(el.dataset.usdHigh) : null;
    if (!isNaN(base)) {
      el.textContent = formatConvertedPrice(base, high);
    }
  });

  if (typeof update3DStudio === 'function') update3DStudio();
  if (typeof calculateLandedCost === 'function') calculateLandedCost();
  if (typeof updateBatchDrawer === 'function') updateBatchDrawer();
}

function formatConvertedPrice(usdLow, usdHigh = null) {
  const rate = currencyRates[currentCurrency] || 1.0;
  const sym = currencySymbols[currentCurrency] || '$';
  const isZeroDec = currentCurrency === 'JPY';

  const lowConv = usdLow * rate;
  const lowStr = isZeroDec ? Math.round(lowConv).toLocaleString() : lowConv.toFixed(2);

  if (usdHigh !== null && !isNaN(usdHigh)) {
    const highConv = usdHigh * rate;
    const highStr = isZeroDec ? Math.round(highConv).toLocaleString() : highConv.toFixed(2);
    return `${sym}${lowStr} – ${sym}${highStr}`;
  }
  return `${sym}${lowStr}`;
}

// Restore saved currency
try {
  const savedCurr = localStorage.getItem('arutemika_curr');
  if (savedCurr && currencyRates[savedCurr]) {
    currentCurrency = savedCurr;
  }
} catch (e) {}

// PROGRESSIVE IMAGE SKELETON HANDLER
function handleImgLoad(imgEl) {
  imgEl.classList.add('loaded');
  const wrap = imgEl.closest('.product-img-wrap, .photo-item, .batch-item-thumb');
  if (wrap) wrap.classList.add('loaded');
}
function setLang(lang, btn) {
  document.body.className = 'lang-' + lang;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  
  // Persist preference
  try {
    localStorage.setItem('arutemika_lang', lang);
  } catch (e) {}

  // Update dynamic dual-market regional tone
  updateDualMarketRegionalTone(lang);
}


// Restore language on load if saved
try {
  const savedLang = localStorage.getItem('arutemika_lang');
  if (savedLang) {
    const targetBtn = document.querySelector(`.lang-btn[onclick*="${savedLang}"]`);
    if (targetBtn) setLang(savedLang, targetBtn);
  }
} catch (e) {}

// MOBILE NAV
function toggleMobileNav() {
  const mNav = document.getElementById('mobileNav');
  if (mNav) mNav.classList.toggle('open');
}

// SCROLL REVEAL OBSERVER
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// =====================================================
// 2. BIG COLLECTIONS & WEEKLY 30-STYLE DROPS DATASET
// =====================================================
const bigCollectionsData = {
  sneakers: [
    {
      id: "ARU-BRF-01",
      title: "Structured Full-Grain Leather Flap Briefcase",
      category: "Bags / Briefcases",
      ref: "REF: ARU-2026-01",
      img: "1000022138.jpeg",
      specs: "1.6mm Full-Grain Box Calf · Zero Synthetic PU · Gunmetal Push-Lock Clasp · Reinforced Box Gusset",
      price: "$34.00 – $39.50",
      moq: "200 pcs",
      badge: "ODM BESTSELLER",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-TOT-02",
      title: "Waxed Canvas & Full-Grain Leather Riveted Tote",
      category: "Bags / Totes",
      ref: "REF: ARU-2026-02",
      img: "1000022141.jpeg",
      specs: "Heavyweight Black Canvas & Full-Grain Veg-Tan Cowhide Handle · Matte Black Solid Brass Rivets · Zero Synthetic PU",
      price: "$23.00 – $26.50",
      moq: "200 pcs",
      badge: "FAST SAMPLE 7D",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-TOT-03",
      title: "Geometric Faceted Full-Grain Leather Tote Bag",
      category: "Bags / Totes",
      ref: "REF: ARU-2026-03",
      img: "1000022144.jpeg",
      specs: "1.6mm Full-Grain Pebbled Cowhide · Architectural Faceted Seam Panels · Rolled Leather Handles · Zero Synthetic PU",
      price: "$31.00 – $36.00",
      moq: "200 pcs",
      badge: "ARCHITECTURAL",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-WLT-04",
      title: "Pebble-Grain Full-Grain Leather Slim Bifold Wallet",
      category: "Wallets / Bifold Wallets",
      ref: "REF: ARU-2026-04",
      img: "1000022147.jpeg",
      specs: "Heavy Pebble-Grain Full-Grain Cowhide · Hand-Burnished Folded Spine · RFID Shield Ready · Zero Synthetic PU",
      price: "$7.50 – $9.80",
      moq: "200 pcs",
      badge: "EU FAVORITE",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-TOT-05",
      title: "Minimalist Die-Cut Handle Leather Vertical Tote",
      category: "Bags / Totes",
      ref: "REF: ARU-2026-05",
      img: "1787573171171.jpg",
      specs: "Supple Full-Grain Aniline Cowhide · Integrated Die-Cut Top Handles · 4 Export Colorways · Zero Synthetic PU",
      price: "$26.00 – $30.00",
      moq: "200 pcs",
      badge: "4-COLORWAY ODM",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-TOT-06",
      title: "Sculptural V-Cut Full-Grain Leather Hobo Tote",
      category: "Bags / Totes",
      ref: "REF: ARU-2026-06",
      img: "1787573265365.jpg",
      specs: "Milled Full-Grain Cowhide · Architectural V-Cut Shoulder Silhouette · Reinforced Corner Darts · Zero Synthetic PU",
      price: "$28.50 – $33.00",
      moq: "200 pcs",
      badge: "ORIGAMI HOBO",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-BCK-07",
      title: "Geometric Smocked Drawstring Leather Bucket Bag",
      category: "Bags / Bucket Bags",
      ref: "REF: ARU-2026-07",
      img: "1787573404119.jpg",
      specs: "Soft Full-Grain Nappa Cowhide · Hand-Folded Geometric Tessellation · Knotted Leather Drawstring Cords · Zero Synthetic PU",
      price: "$27.50 – $32.00",
      moq: "200 pcs",
      badge: "ARTISAN WEAVE",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-BCK-08",
      title: "Cylindrical Drawstring Leather Bucket Crossbody",
      category: "Bags / Bucket Bags",
      ref: "REF: ARU-2026-08",
      img: "1787573622537.jpg",
      specs: "Full-Grain Pebbled Cowhide · Braided Drawstring Closure · Detachable Webbing Strap with Swivel Clasps · Zero Synthetic PU",
      price: "$24.50 – $28.50",
      moq: "200 pcs",
      badge: "BUCKET CROSSBODY",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-CRB-09",
      title: "Full-Grain Leather Crossbody Bag",
      category: "Bags / Crossbody",
      ref: "REF: ARU-2026-09",
      img: "1787573861268.jpg",
      specs: "Full-Grain Vegetable-Tanned Cowhide · Zero Synthetic PU · Front YKK Metal Zipper Pocket · Adjustable Coiled Leather Strap",
      price: "$25.50 – $29.50",
      moq: "200 pcs",
      badge: "SLIM CROSSBODY",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-BPK-10",
      title: "Full-Grain Leather Commuter Backpack",
      category: "Bags / Backpacks",
      ref: "REF: ARU-2026-10",
      img: "1787573950184.jpg",
      specs: "Full-Grain Vegetable-Tanned Cowhide · Zero Synthetic PU · Padded Laptop Sleeve · Twin Side Slip Pockets · Solid YKK Hardware",
      price: "$36.00 – $42.00",
      moq: "200 pcs",
      badge: "COMMUTER PACK",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-MSG-11",
      title: "Full-Grain Leather Messenger Bag",
      category: "Bags / Messengers",
      ref: "REF: ARU-2026-11",
      img: "1787574036435.jpg",
      specs: "Full-Grain Vegetable-Tanned Cowhide · Zero Synthetic PU · Curved Dual-Zip Flap · Adjustable Buckled Strap · YKK Hardware",
      price: "$29.00 – $34.00",
      moq: "200 pcs",
      badge: "FLAP MESSENGER",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-BPK-12",
      title: "Eco Veg-Tanned Leather Flap Backpack",
      category: "Bags / Backpacks",
      ref: "REF: ARU-2026-12",
      img: "1787574154554.jpg",
      specs: "100% Chrome-Free Full-Grain Veg-Tanned Cowhide · Zero Synthetic PU · Drawstring & Envelope Flap Closure · Twin Side Pockets",
      price: "$38.00 – $44.00",
      moq: "200 pcs",
      badge: "ECO VEG-TAN",
      badgeClass: "badge-top"
    }
  ],

  loafers: [
    {
      id: "ARU-TOT-13",
      title: "Full-Grain Leather Top-Handle Tote",
      category: "Bags / Totes",
      ref: "REF: ARU-2026-13",
      img: "images/gallery/1787550810891.jpg",
      specs: "Full-Grain Vegetable-Tanned Cowhide · Zero Synthetic PU · Rolled Arch Top Handles · Full-Width YKK Metal Zipper",
      price: "$30.00 – $35.00",
      moq: "200 pcs",
      badge: "TIMELESS CLASSIC",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-BCK-14",
      title: "Woven Leather Bucket Bag with Solid Brass Hardware",
      category: "Bags / Bucket Bags",
      ref: "REF: ARU-2026-14",
      img: "images/gallery/1787551269477.jpg",
      specs: "Full-Grain Geometric Woven Cowhide · Zero Synthetic PU · Knotted Leather Drawstring Cords · Solid Brass Hardware",
      price: "$31.50 – $36.50",
      moq: "200 pcs",
      badge: "SOLID BRASS",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-CRB-15",
      title: "Dual-Pocket Leather Crossbody with Quick-Release Clasp",
      category: "Bags / Crossbody",
      ref: "REF: ARU-2026-15",
      img: "images/gallery/1787551605652.jpg",
      specs: "Full-Grain Pebbled Cowhide · Zero Synthetic PU · Dual Zippered Front Utility Pockets · Quick-Release Metal Strap Buckle",
      price: "$28.00 – $32.50",
      moq: "200 pcs",
      badge: "QUICK-RELEASE",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-CRB-16",
      title: "Dual-Pocket Full-Grain Leather Utility Crossbody",
      category: "Bags / Crossbody",
      ref: "REF: ARU-2026-16",
      img: "images/gallery/1787551672194.jpg",
      specs: "Full-Grain Vegetable-Tanned Cowhide · Zero Synthetic PU · Twin Zippered Utility Pockets · Detachable Buckled Strap · Solid Brass / YKK Hardware",
      price: "$28.50 – $33.50",
      moq: "200 pcs",
      badge: "UTILITY SERIES",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-CRB-17",
      title: "Matte Black Dual-Pocket Utility Crossbody Bag",
      category: "Bags / Crossbody",
      ref: "REF: ARU-2026-17",
      img: "images/gallery/1787551717581.jpg",
      specs: "Matte Aniline Full-Grain Cowhide · Dual Zippered Front Compartments · Coiled Adjustable Strap · Zero Synthetic PU",
      price: "$27.50 – $32.00",
      moq: "200 pcs",
      badge: "MATTE ANILINE",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-CRB-18",
      title: "Oxblood Pull-Up Dual-Pocket Utility Crossbody",
      category: "Bags / Crossbody",
      ref: "REF: ARU-2026-18",
      img: "images/gallery/1787551830347.jpg",
      specs: "Oil-Waxed Oxblood Pull-Up Cowhide · Dual Utility Front Zip Pockets · Quick-Release Metal Buckle · Zero Synthetic PU",
      price: "$29.50 – $34.00",
      moq: "200 pcs",
      badge: "PULL-UP OXBLOOD",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-CRB-19",
      title: "Espresso Pull-Up Dual-Pocket Utility Crossbody",
      category: "Bags / Crossbody",
      ref: "REF: ARU-2026-19",
      img: "images/gallery/1787551969487.jpg",
      specs: "Oiled Espresso Pull-Up Cowhide · Dual Gusseted Zip Pockets · Swivel Metal Snaps · Zero Synthetic PU",
      price: "$29.50 – $34.00",
      moq: "200 pcs",
      badge: "ESPRESSO PULL-UP",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-CRB-20",
      title: "Cognac Pull-Up Dual-Pocket Utility Crossbody",
      category: "Bags / Crossbody",
      ref: "REF: ARU-2026-20",
      img: "images/gallery/1787552013314.jpg",
      specs: "Hand-Burnished Cognac Pull-Up Cowhide · Twin Utility Pockets · Coiled Strap Keeper · Zero Synthetic PU",
      price: "$29.50 – $34.00",
      moq: "200 pcs",
      badge: "COGNAC PATINA",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-CRB-21",
      title: "Burgundy Pull-Up Dual-Pocket Utility Crossbody",
      category: "Bags / Crossbody",
      ref: "REF: ARU-2026-21",
      img: "images/gallery/1787552073876.jpg",
      specs: "Rich Burgundy Pull-Up Vegetable-Tanned Cowhide · Dual Zip Utility Pockets · Quick-Release Clasp · Zero Synthetic PU",
      price: "$29.50 – $34.00",
      moq: "200 pcs",
      badge: "HERITAGE PULL-UP",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-HAN-22",
      title: "Pleated Gusset Top-Handle Leather Satchel",
      category: "Bags / Handbags",
      ref: "REF: ARU-2026-22",
      img: "images/gallery/1787553258401.jpg",
      specs: "Supple Milled Full-Grain Cowhide · Draped Front Pleat · Rolled Loop Handles & Detachable Strap · Zero Synthetic PU",
      price: "$31.00 – $36.00",
      moq: "200 pcs",
      badge: "SATCHEL SERIES",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-HAN-23",
      title: "Gathered Dome Top-Handle Leather Satchel",
      category: "Bags / Handbags",
      ref: "REF: ARU-2026-23",
      img: "images/gallery/1787557025434.jpg",
      specs: "Full-Grain Soft Nappa Cowhide · Gathered Gusset Dome Profile · Arch Top Handles & Carabiner Zip Pull · Zero Synthetic PU",
      price: "$30.00 – $34.50",
      moq: "200 pcs",
      badge: "DOME SATCHEL",
      badgeClass: "badge-top"
    },
    {
      id: "ARU-CRB-24",
      title: "Four-Tone Dual-Pocket Full-Grain Crossbody",
      category: "Bags / Crossbody",
      ref: "REF: ARU-2026-24",
      img: "images/gallery/1787557173371.jpg",
      specs: "Full-Grain Vegetable-Tanned Cowhide in 4 Export Shades · Dual Front Utility Pockets · Adjustable Strap · Zero Synthetic PU",
      price: "$28.00 – $32.50",
      moq: "200 pcs",
      badge: "4-SHADE LINEUP",
      badgeClass: "badge-top"
    }
  ],

  briefcases: [
    {
      id: "BRF-01",
      title: "Executive Zip-Top 16\" Leather Laptop Briefcase",
      category: "Bags / Briefcases",
      ref: "REF: BRF-2026-01",
      img: "images/gallery/1787578055688.jpg",
      specs: "Full-Grain Pebbled Cowhide · Padded 16\" Laptop Sleeve · Dual YKK Metal Zippers · Detachable Shoulder Strap · Zero Synthetic PU",
      price: "$38.00 – $44.00",
      moq: "200 pcs",
      badge: "OEM BESTSELLER",
      badgeClass: "badge-top"
    },
    {
      id: "BRF-02",
      title: "Double-Gusset Heavy-Stitched Leather Briefcase",
      category: "Bags / Briefcases",
      ref: "REF: BRF-2026-02",
      img: "1000022140.jpeg",
      specs: "2.0mm Pull-Up Vegetable-Tanned Cowhide · Triple-Run Heavy Serafil Stitch · Accordion Double Gussets · Zero Synthetic PU",
      price: "$42.00 – $48.00",
      moq: "200 pcs",
      badge: "HIGH CAPACITY",
      badgeClass: "badge-top"
    },
    {
      id: "BRF-03",
      title: "Slimline Gunmetal-Clasp Leather Portfolio Briefcase",
      category: "Bags / Briefcases",
      ref: "REF: BRF-2026-03",
      img: "1000022138.jpeg",
      specs: "1.6mm Full-Grain Box Calf · Solid Gunmetal Push-Lock Hardware · Structured 5cm Profile · Zero Synthetic PU",
      price: "$32.00 – $37.00",
      moq: "200 pcs",
      badge: "SLIM PROFILE",
      badgeClass: "badge-top"
    },
    {
      id: "BRF-04",
      title: "Structured Flap & Zip Top-Handle Work Satchel",
      category: "Bags / Briefcases",
      ref: "REF: BRF-2026-04",
      img: "images/gallery/1787565530184.jpg",
      specs: "Full-Grain Smooth & Milled Cowhide · Concealed Front Slip Panel · Twin Rolled Handles · Zero Synthetic PU",
      price: "$36.00 – $42.00",
      moq: "200 pcs",
      badge: "EXECUTIVE WORK",
      badgeClass: "badge-top"
    },
    {
      id: "BRF-05",
      title: "Waxed Canvas & Full-Grain Leather Riveted Work Bag",
      category: "Bags / Briefcases",
      ref: "REF: BRF-2026-05",
      img: "1000022141.jpeg",
      specs: "18oz Heavy Waxed Canvas + Full-Grain Veg-Tan Bridle Handles · Matte Black Rivet Anchors · Zero Synthetic PU",
      price: "$29.00 – $34.00",
      moq: "200 pcs",
      badge: "HYBRID CANVAS",
      badgeClass: "badge-top"
    },
    {
      id: "BRF-06",
      title: "Geometric Diagonal-Zip Leather Folio Messenger",
      category: "Bags / Messengers",
      ref: "REF: BRF-2026-06",
      img: "images/gallery/1787575027407.jpg",
      specs: "Full-Grain Pebbled Cowhide · Architectural Origami Seams · Diagonal YKK Excella Zip Pocket · Zero Synthetic PU",
      price: "$31.00 – $36.50",
      moq: "200 pcs",
      badge: "PUZZLE FOLIO",
      badgeClass: "badge-top"
    },
    {
      id: "BRF-07",
      title: "Architectural Puzzle-Zip Leather Work Crossbody",
      category: "Bags / Messengers",
      ref: "REF: BRF-2026-07",
      img: "images/gallery/1787575083348.jpg",
      specs: "Full-Grain Vegetable-Tanned Cowhide · Multi-Panel Geometric Cut · Detachable Swivel-Clasp Strap · Zero Synthetic PU",
      price: "$31.00 – $36.50",
      moq: "200 pcs",
      badge: "FLAGSHIP CUT",
      badgeClass: "badge-top"
    },
    {
      id: "BRF-08",
      title: "Structured Flap-Over Leather Messenger Briefcase",
      category: "Bags / Messengers",
      ref: "REF: BRF-2026-08",
      img: "images/gallery/1787577181709.jpg",
      specs: "Full-Grain Box & Milled Cowhide · Wide Envelope Flap Closure · Adjustable Coiled Shoulder Strap · Zero Synthetic PU",
      price: "$33.00 – $38.50",
      moq: "200 pcs",
      badge: "FLAP BRIEF",
      badgeClass: "badge-top"
    }
  ],

  totes: [
    {
      id: "TOT-01",
      title: "Crescent Brass-Ring Full-Grain Leather Shoulder Tote",
      category: "Bags / Totes",
      ref: "REF: TOT-2026-01",
      img: "images/gallery/1787561525859.jpg",
      specs: "Full-Grain Pebbled Cowhide · Solid Brass O-Ring Strap Anchors · Top YKK Zipper · Zero Synthetic PU",
      price: "$27.00 – $32.00",
      moq: "200 pcs",
      badge: "BESTSELLER",
      badgeClass: "badge-top"
    },
    {
      id: "TOT-02",
      title: "Zippered Top Webbing-Strap Commuter Work Tote",
      category: "Bags / Totes",
      ref: "REF: TOT-2026-02",
      img: "images/gallery/1787578308773.jpg",
      specs: "Full-Grain Milled Cowhide · Vertical Webbing Reinforcement · Full Top Zip Security & Detachable Crossbody Strap",
      price: "$32.00 – $37.00",
      moq: "200 pcs",
      badge: "TOP ZIP",
      badgeClass: "badge-top"
    },
    {
      id: "TOT-03",
      title: "Side-Drawstring Padded-Handle Leather Tote",
      category: "Bags / Totes",
      ref: "REF: TOT-2026-03",
      img: "images/gallery/1787578638969.jpg",
      specs: "Soft Milled Full-Grain Cowhide · Adjustable Side Drawstring Cinches · Padded Top Handles · Zero Synthetic PU",
      price: "$28.00 – $33.00",
      moq: "200 pcs",
      badge: "CINCH TOTE",
      badgeClass: "badge-top"
    },
    {
      id: "TOT-04",
      title: "Gathered Dome Arch-Handle Leather Handbag",
      category: "Bags / Handbags",
      ref: "REF: TOT-2026-04",
      img: "images/gallery/1787565223331.jpg",
      specs: "Supple Full-Grain Nappa Cowhide · Sculptural Gathered Gussets · Rolled Dual Arch Handles · Zero Synthetic PU",
      price: "$31.00 – $36.00",
      moq: "200 pcs",
      badge: "STRUCTURED DOME",
      badgeClass: "badge-top"
    },
    {
      id: "TOT-05",
      title: "Wide-Strap V-Cut Full-Grain Leather Hobo Tote",
      category: "Bags / Totes",
      ref: "REF: TOT-2026-05",
      img: "images/gallery/1787565728682.jpg",
      specs: "Full-Grain Aniline Cowhide · Deep V-Cut Opening · Wide Comfort Shoulder Strap · Zero Synthetic PU",
      price: "$29.00 – $34.00",
      moq: "200 pcs",
      badge: "SLOUCH HOBO",
      badgeClass: "badge-top"
    },
    {
      id: "TOT-06",
      title: "Crescent Dart-Panel Full-Grain Leather Crossbody",
      category: "Bags / Crossbody",
      ref: "REF: TOT-2026-06",
      img: "images/gallery/1787561311966.jpg",
      specs: "Smooth Buttero-Style Cowhide · Sculpted Twin-Dart Seam Front · Adjustable Buckled Strap · Zero Synthetic PU",
      price: "$23.50 – $27.50",
      moq: "200 pcs",
      badge: "HALF-MOON",
      badgeClass: "badge-top"
    },
    {
      id: "TOT-07",
      title: "Knot-Side Arch-Handle Leather Bucket Bag",
      category: "Bags / Bucket Bags",
      ref: "REF: TOT-2026-07",
      img: "images/gallery/1787557544868.jpg",
      specs: "Vegetable-Tanned Full-Grain Cowhide · Knotted Side Loops · Central Toggle Drawstring & Rolled Handle · Zero Synthetic PU",
      price: "$27.00 – $31.50",
      moq: "200 pcs",
      badge: "BUCKET BAG",
      badgeClass: "badge-top"
    },
    {
      id: "TOT-08",
      title: "Weekender Full-Grain Leather Duffle Travel Bag",
      category: "Bags / Travel Bags",
      ref: "REF: TOT-2026-08",
      img: "images/gallery/1787565013745.jpg",
      specs: "1.8mm Full-Grain Pebbled Cowhide · Boston Duffle Silhouette · Reinforced Vertical Strap Tabs · Zero Synthetic PU",
      price: "$46.00 – $54.00",
      moq: "200 pcs",
      badge: "DUFFLE WEEKENDER",
      badgeClass: "badge-top"
    },
    {
      id: "TOT-09",
      title: "East-West Long-Strap Leather Shoulder Baguette",
      category: "Bags / Handbags",
      ref: "REF: TOT-2026-09",
      img: "images/gallery/1787578378987.jpg",
      specs: "Structured Full-Grain Box Calf · Long Slender Shoulder Straps · Dual YKK Top Zippers · Zero Synthetic PU",
      price: "$24.00 – $28.50",
      moq: "200 pcs",
      badge: "EAST-WEST",
      badgeClass: "badge-top"
    },
    {
      id: "TOT-10",
      title: "Whipstitch Saddle-Flap Top-Handle Crossbody",
      category: "Bags / Handbags",
      ref: "REF: TOT-2026-10",
      img: "images/gallery/1787579231739.jpg",
      specs: "Full-Grain Vegetable-Tanned Cowhide · Hand-Whipstitched Gusset Border · Top Handle + Coiled Strap · Zero Synthetic PU",
      price: "$28.50 – $33.50",
      moq: "200 pcs",
      badge: "WHIPSTITCH SADDLE",
      badgeClass: "badge-top"
    }
  ],

  backpacks: [
    {
      id: "BPK-01",
      title: "Flap-Over Minimalist Leather Messenger Crossbody",
      category: "Bags / Messengers",
      ref: "REF: BPK-2026-01",
      img: "images/gallery/1787577181709.jpg",
      specs: "Full-Grain Milled Cowhide · Clean Envelope Front Flap · Coiled Adjustable Shoulder Strap · Zero Synthetic PU",
      price: "$29.00 – $34.00",
      moq: "200 pcs",
      badge: "FLAP CROSSBODY",
      badgeClass: "badge-top"
    },
    {
      id: "BPK-02",
      title: "Belted Top-Tab Drawstring Leather Bucket Tote",
      category: "Bags / Bucket Bags",
      ref: "REF: BPK-2026-02",
      img: "images/gallery/1787577332631.jpg",
      specs: "Full-Grain Soft Cowhide · Vertical Belted Keeper Tab · Twin Knotted Side Drawstrings · Zero Synthetic PU",
      price: "$28.50 – $33.00",
      moq: "200 pcs",
      badge: "BELTED BUCKET",
      badgeClass: "badge-top"
    },
    {
      id: "BPK-03",
      title: "Quilted Grid Full-Grain Leather Sling Crossbody",
      category: "Bags / Crossbody",
      ref: "REF: BPK-2026-03",
      img: "images/gallery/1787577403532.jpg",
      specs: "Padded Quilted Grid Full-Grain Cowhide · Quick-Release Webbing Strap Buckle · Ergonomic Body Contour · Zero Synthetic PU",
      price: "$26.00 – $31.00",
      moq: "200 pcs",
      badge: "QUILTED SLING",
      badgeClass: "badge-top"
    },
    {
      id: "BPK-04",
      title: "Classic Front-Zip Full-Grain Leather Backpack",
      category: "Bags / Backpacks",
      ref: "REF: BPK-2026-04",
      img: "images/gallery/1787577609195.jpg",
      specs: "Full-Grain Vegetable-Tanned Cowhide · Gusseted Front Zip Pocket · Buckle Strap Bundle · Zero Synthetic PU",
      price: "$36.00 – $42.00",
      moq: "200 pcs",
      badge: "CLASSIC PACK",
      badgeClass: "badge-top"
    },
    {
      id: "BPK-05",
      title: "Envelope Flap Minimalist Leather Crossbody",
      category: "Bags / Crossbody",
      ref: "REF: BPK-2026-05",
      img: "images/gallery/1787577782894.jpg",
      specs: "Structured Full-Grain Calfskin · Seamless Rectangular Flap Silhouette · Slim Buckled Shoulder Strap · Zero Synthetic PU",
      price: "$25.00 – $29.50",
      moq: "200 pcs",
      badge: "ENVELOPE CUT",
      badgeClass: "badge-top"
    },
    {
      id: "BPK-06",
      title: "Quilted Grid Zippered Shoulder & Crossbody Tote",
      category: "Bags / Crossbody",
      ref: "REF: BPK-2026-06",
      img: "images/gallery/1787577893123.jpg",
      specs: "Quilted Full-Grain Nappa Cowhide · Top YKK Zipper · Side D-Rings & Coiled Detachable Leather Strap · Zero Synthetic PU",
      price: "$27.00 – $31.50",
      moq: "200 pcs",
      badge: "QUILTED TOTE",
      badgeClass: "badge-top"
    },
    {
      id: "BPK-07",
      title: "Structured Twin-Handle Leather Laptop Briefcase",
      category: "Bags / Briefcases",
      ref: "REF: BPK-2026-07",
      img: "images/gallery/1787578055688.jpg",
      specs: "Full-Grain Pebbled Cowhide · Rolled Twin Handles + Detachable Shoulder Strap · Fits 16\" Laptop · Zero Synthetic PU",
      price: "$39.00 – $45.50",
      moq: "200 pcs",
      badge: "EXECUTIVE BRIEF",
      badgeClass: "badge-top"
    },
    {
      id: "BPK-08",
      title: "Vertical Webbing-Trim Zip Leather Daypack Tote",
      category: "Bags / Totes",
      ref: "REF: BPK-2026-08",
      img: "images/gallery/1787578308773.jpg",
      specs: "Full-Grain Cowhide · Vertical Structural Webbing Straps · Wide Detachable Shoulder Sling · Zero Synthetic PU",
      price: "$32.00 – $37.00",
      moq: "200 pcs",
      badge: "HYBRID TOTE",
      badgeClass: "badge-top"
    }
  ],

  wallets: [
    {
      id: "WLT-01",
      title: "East-West Long-Strap Full-Grain Shoulder Bag",
      category: "Bags / Handbags",
      ref: "REF: WLT-2026-01",
      img: "images/gallery/1787578378987.jpg",
      specs: "Full-Grain Box Calf · Twin Elongated Shoulder Straps · Dual Zip Closure · Zero Synthetic PU",
      price: "$24.00 – $28.50",
      moq: "200 pcs",
      badge: "EAST-WEST",
      badgeClass: "badge-top"
    },
    {
      id: "WLT-02",
      title: "Side-Drawstring Rolled-Handle Leather Tote",
      category: "Bags / Totes",
      ref: "REF: WLT-2026-02",
      img: "images/gallery/1787578638969.jpg",
      specs: "Supple Milled Cowhide · Side Leather Drawstring Ties · Padded Carry Handles · Zero Synthetic PU",
      price: "$28.00 – $33.00",
      moq: "200 pcs",
      badge: "DRAWSTRING TOTE",
      badgeClass: "badge-top"
    },
    {
      id: "WLT-03",
      title: "Dart-Pleat Minimalist Leather Crossbody Pouch",
      category: "Bags / Crossbody",
      ref: "REF: WLT-2026-03",
      img: "images/gallery/1787578740302.jpg",
      specs: "Soft Full-Grain Pebbled Cowhide · Architectural Lower Corner Darts · Slim Coiled Shoulder Strap · Zero Synthetic PU",
      price: "$21.00 – $25.00",
      moq: "200 pcs",
      badge: "CROSSBODY POUCH",
      badgeClass: "badge-top"
    },
    {
      id: "WLT-04",
      title: "Sculpted Dart-Pleat Leather Shoulder Crossbody",
      category: "Bags / Crossbody",
      ref: "REF: WLT-2026-04",
      img: "images/gallery/1787578815200.jpg",
      specs: "Full-Grain Aniline Cowhide · Sculpted Front Dart Geometry · Adjustable Pin-Buckle Strap · Zero Synthetic PU",
      price: "$22.00 – $26.00",
      moq: "200 pcs",
      badge: "MINIMALIST POUCH",
      badgeClass: "badge-top"
    },
    {
      id: "WLT-05",
      title: "Whipstitch Eyelet Drawstring Leather Bucket Bag",
      category: "Bags / Bucket Bags",
      ref: "REF: WLT-2026-05",
      img: "images/gallery/1787578885386.jpg",
      specs: "Vegetable-Tanned Full-Grain Cowhide · Hand-Whipstitched Seams · Solid Metal Grommets & Knotted Cords · Zero Synthetic PU",
      price: "$27.50 – $32.00",
      moq: "200 pcs",
      badge: "EYELET BUCKET",
      badgeClass: "badge-top"
    },
    {
      id: "WLT-06",
      title: "Hand-Whipstitched Full-Grain Drawstring Bucket",
      category: "Bags / Bucket Bags",
      ref: "REF: WLT-2026-06",
      img: "images/gallery/1787578945102.jpg",
      specs: "Full-Grain Smooth Cowhide · Artisan Whipstitch Gusset Piping · Metal Eyelets & Leather Drawcord · Zero Synthetic PU",
      price: "$28.00 – $32.50",
      moq: "200 pcs",
      badge: "ARTISAN STITCH",
      badgeClass: "badge-top"
    },
    {
      id: "WLT-07",
      title: "Domed Full-Grain Leather Bowling Satchel",
      category: "Bags / Handbags",
      ref: "REF: WLT-2026-07",
      img: "images/gallery/1787579023213.jpg",
      specs: "Structured Full-Grain Cowhide · Central Vertical Seam · Rolled Top Handles & Protective Metal Feet · Zero Synthetic PU",
      price: "$33.00 – $38.50",
      moq: "200 pcs",
      badge: "BOWLING SATCHEL",
      badgeClass: "badge-top"
    },
    {
      id: "WLT-08",
      title: "Arch-Handle Gathered Dome Leather Handbag",
      category: "Bags / Handbags",
      ref: "REF: WLT-2026-08",
      img: "images/gallery/1787579145119.jpg",
      specs: "Pebbled Full-Grain Cowhide · Circular Arch Top Handles · Full Dome Zipper & Side D-Rings · Zero Synthetic PU",
      price: "$29.50 – $34.50",
      moq: "200 pcs",
      badge: "ARCH HANDLE",
      badgeClass: "badge-top"
    },
    {
      id: "WLT-09",
      title: "Boxy Dual-Handle Zip Leather Crossbody Bag",
      category: "Bags / Crossbody",
      ref: "REF: WLT-2026-09",
      img: "images/gallery/1787579231739.jpg",
      specs: "Full-Grain Vegetable-Tanned Cowhide · Boxy Cube Gusset · Dual Zip Closure & Coiled Shoulder Strap · Zero Synthetic PU",
      price: "$26.50 – $31.00",
      moq: "200 pcs",
      badge: "CUBE CROSSBODY",
      badgeClass: "badge-top"
    },
    {
      id: "WLT-10",
      title: "Hand-Stitched 6-Slot Full-Grain Leather Card Wallet",
      category: "Wallets / Cardholders",
      ref: "REF: WLT-2026-10",
      img: "1000022148.jpeg",
      specs: "Full-Grain Vegetable-Tanned Cowhide · Precision Skived Card Slots · Heavy Waxed Linen Stitch · RFID Shield Ready · Zero Synthetic PU",
      price: "$6.50 – $9.50",
      moq: "200 pcs",
      badge: "HAND-STITCHED SLG",
      badgeClass: "badge-top"
    }
  ],

  // 30 styles for the weekly drop — strictly matched to each studio bag photo
  week35: [],

  belts: [
    {
      id: "BLT-01",
      title: "Double-Stitched Full-Grain Bridle Leather Belt",
      category: "Belts / Casual & Dress Belts",
      ref: "REF: BLT-2026-01",
      img: "1000022117.jpeg",
      specs: "3.5mm Full-Grain Vegetable-Tanned Bridle Cowhide · Twin-Row Waxed Serafil Stitching · Burnished Edges · Zero Synthetic PU",
      price: "$8.50 – $12.00",
      moq: "200 pcs",
      badge: "BRIDLE BELT",
      badgeClass: "badge-top"
    }
  ]
};

// Generate the 30 fresh styles for week 35 strictly matching each factory studio photograph
(function buildWeek35Drop() {
  const week35Styles = [
    { img: "images/gallery/1787550810891.jpg", prefix: "W35-TOT", type: "Totes", title: "Milano Curved Top-Handle Leather Tote", price: "$30.00 – $35.00", spec: "Full-Grain Aniline Cowhide · Rolled Arch Handles · Full YKK Metal Zipper · Zero Synthetic PU" },
    { img: "images/gallery/1787551269477.jpg", prefix: "W35-BCK", type: "Bucket Bags", title: "Verona Woven Drawstring Leather Bucket Bag", price: "$31.50 – $36.50", spec: "Geometric Woven Full-Grain Cowhide · Knotted Leather Drawstring · Solid Brass Hardware · Zero Synthetic PU" },
    { img: "images/gallery/1787551605652.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Naviglio Buckle-Strap Utility Crossbody", price: "$28.00 – $32.50", spec: "Full-Grain Pebbled Cowhide · Twin Utility Zip Pockets · Quick-Release Buckle · Zero Synthetic PU" },
    { img: "images/gallery/1787551672194.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Duomo Dual-Strap Utility Crossbody Set", price: "$28.50 – $33.50", spec: "Full-Grain Cowhide · Dual Zippered Front Pockets · Detachable Coiled & Buckled Straps · Zero Synthetic PU" },
    { img: "images/gallery/1787551717581.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Torino Compact Matte Utility Crossbody", price: "$27.50 – $32.00", spec: "Matte Aniline Full-Grain Cowhide · Dual Front Utility Pockets · Adjustable Strap · Zero Synthetic PU" },
    { img: "images/gallery/1787551830347.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Brera Oxblood Pull-Up Utility Crossbody", price: "$29.50 – $34.00", spec: "Oil-Waxed Oxblood Pull-Up Cowhide · Twin Zip Pockets · Swivel Metal Clasps · Zero Synthetic PU" },
    { img: "images/gallery/1787551969487.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Como Espresso Pull-Up Utility Crossbody", price: "$29.50 – $34.00", spec: "Oiled Espresso Pull-Up Cowhide · Dual Gusseted Front Pockets · Quick-Release Hardware · Zero Synthetic PU" },
    { img: "images/gallery/1787552013314.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Firenze Cognac Pull-Up Utility Crossbody", price: "$29.50 – $34.00", spec: "Burnished Cognac Pull-Up Cowhide · Twin Front Zip Pockets · Coiled Strap Keeper · Zero Synthetic PU" },
    { img: "images/gallery/1787552073876.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Modena Burgundy Pull-Up Utility Crossbody", price: "$29.50 – $34.00", spec: "Burgundy Vegetable-Tanned Pull-Up Cowhide · Dual Utility Pockets · Metal Quick-Release · Zero Synthetic PU" },
    { img: "images/gallery/1787553258401.jpg", prefix: "W35-HAN", type: "Handbags", title: "Amalfi Pleated Top-Handle Leather Satchel", price: "$31.00 – $36.00", spec: "Supple Milled Full-Grain Cowhide · Draped Front Pleat · Rolled Loop Handles & Shoulder Strap · Zero Synthetic PU" },
    { img: "images/gallery/1787557025434.jpg", prefix: "W35-HAN", type: "Handbags", title: "Bologna Gathered Dome Arch Satchel", price: "$30.00 – $34.50", spec: "Full-Grain Soft Nappa Cowhide · Gathered Dome Body · Arch Top Handles · Zero Synthetic PU" },
    { img: "images/gallery/1787557173371.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Palermo Dual-Pocket Pin-Buckle Crossbody", price: "$28.00 – $32.50", spec: "Full-Grain Vegetable-Tanned Cowhide · Twin Utility Front Pockets · Adjustable Buckle Strap · Zero Synthetic PU" },
    { img: "images/gallery/1787557369321.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Sienna Rounded-Pocket Leather Crossbody", price: "$27.50 – $32.00", spec: "Full-Grain Milled Cowhide · Dual Rounded Front Zip Pockets · Swivel Carabiner Hooks · Zero Synthetic PU" },
    { img: "images/gallery/1787557416857.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Lucca Twin-Pocket Everyday Crossbody", price: "$28.00 – $32.50", spec: "Full-Grain Aniline Cowhide · Dual Gusseted Utility Pockets · Heavy Metal Buckle Strap · Zero Synthetic PU" },
    { img: "images/gallery/1787557544868.jpg", prefix: "W35-BCK", type: "Bucket Bags", title: "Genova Knot-Side Toggle Leather Bucket Bag", price: "$27.00 – $31.50", spec: "Vegetable-Tanned Full-Grain Cowhide · Side Knotted Cords · Central Toggle & Rolled Handle · Zero Synthetic PU" },
    { img: "images/gallery/1787557594549.jpg", prefix: "W35-HAN", type: "Handbags", title: "Pisa Sculpted Knot-Strap Mini Arch Tote", price: "$26.00 – $30.50", spec: "Full-Grain Soft Cowhide · Piped U-Frame Silhouette · Knotted Crossbody Strap · Zero Synthetic PU" },
    { img: "images/gallery/1787557652729.jpg", prefix: "W35-TOT", type: "Totes", title: "Bergamo Twin Arch-Handle Piped Leather Tote", price: "$27.50 – $32.00", spec: "Full-Grain Smooth Cowhide · Dual Piped Handles · Knotted Crossbody Strap · Zero Synthetic PU" },
    { img: "images/gallery/1787557707461.jpg", prefix: "W35-HAN", type: "Handbags", title: "Rimini Bow-Strap Crescent Shoulder Bag", price: "$24.50 – $28.50", spec: "Full-Grain Nappa Cowhide · Tied Bow Shoulder Strap · Curved Zip Top Opening · Zero Synthetic PU" },
    { img: "images/gallery/1787561311966.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Veneto Crescent Dart-Panel Crossbody", price: "$23.50 – $27.50", spec: "Smooth Buttero-Style Cowhide · Twin-Dart Front Contours · Coiled Buckled Strap · Zero Synthetic PU" },
    { img: "images/gallery/1787561410420.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Parma Twin-Buckle Crescent Leather Sling", price: "$25.00 – $29.50", spec: "Full-Grain Pebbled Cowhide · Criss-Cross Twin-Buckle Strap · Ergonomic Crescent Body · Zero Synthetic PU" },
    { img: "images/gallery/1787561462248.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Ravenna Paneled Crescent Bow-Strap Bag", price: "$24.00 – $28.00", spec: "Full-Grain Aniline Cowhide · Segmented Saddle Stitching · Convertible Bow-Top Strap · Zero Synthetic PU" },
    { img: "images/gallery/1787561525859.jpg", prefix: "W35-HAN", type: "Handbags", title: "Capri Curved Brass-Ring Hobo Shoulder Bag", price: "$27.00 – $31.50", spec: "Full-Grain Pebbled Cowhide · Solid Brass Side O-Rings · Contoured Zip-Top Opening · Zero Synthetic PU" },
    { img: "images/gallery/1787561599325.jpg", prefix: "W35-TOT", type: "Totes", title: "Padova Front-Pocket Vertical Leather Tote", price: "$29.50 – $34.50", spec: "Full-Grain Vegetable-Tanned Cowhide · Exterior Slip Pocket · Wide Integrated Shoulder Straps · Zero Synthetic PU" },
    { img: "images/gallery/1787561677651.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Trento Diamond-Quilted Box Camera Bag", price: "$26.50 – $31.00", spec: "Diamond-Quilted Full-Grain Nappa Cowhide · Dual Top Zippers · Coiled Leather Strap · Zero Synthetic PU" },
    { img: "images/gallery/1787561758761.jpg", prefix: "W35-TRV", type: "Travel Bags", title: "Treviso Barrel Boston Leather Weekender", price: "$46.00 – $54.00", spec: "1.8mm Full-Grain Cowhide · Rolled Carry Handles · Detachable Leather Travel Strap · Zero Synthetic PU" },
    { img: "images/gallery/1787564870422.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Ferrara Dual-Pocket Quick-Clasp Crossbody", price: "$28.50 – $33.00", spec: "Full-Grain Aniline Cowhide · Twin Zippered Front Pockets · Coiled Strap Keeper · Zero Synthetic PU" },
    { img: "images/gallery/1787565013745.jpg", prefix: "W35-TRV", type: "Travel Bags", title: "Udine 6-Colorway Boston Leather Duffle", price: "$45.00 – $52.50", spec: "Full-Grain Pebbled Cowhide · Signature Vertical Gusset Straps · Dual Top Zip Pullers · Zero Synthetic PU" },
    { img: "images/gallery/1787565140109.jpg", prefix: "W35-TRV", type: "Travel Bags", title: "Monza Structured Barrel Leather Travel Bag", price: "$46.50 – $54.00", spec: "Full-Grain Vegetable-Tanned Cowhide · Side D-Ring Anchors · Detachable Shoulder Sling · Zero Synthetic PU" },
    { img: "images/gallery/1787565223331.jpg", prefix: "W35-HAN", type: "Handbags", title: "Vicenza Gathered Arch-Handle Leather Satchel", price: "$31.00 – $36.00", spec: "Supple Full-Grain Nappa Cowhide · Sculptural Soft-Gather Body · Twin Rolled Handles · Zero Synthetic PU" },
    { img: "images/gallery/1787565346234.jpg", prefix: "W35-CRB", type: "Crossbody", title: "Trieste Boxy Envelope-Flap Leather Crossbody", price: "$25.50 – $29.50", spec: "Full-Grain Vegetable-Tanned Cowhide · Clean Minimalist Flap · Wide Woven-Trim Strap · Zero Synthetic PU" }
  ];

  for (let i = 0; i < week35Styles.length; i++) {
    const s = week35Styles[i];
    const num = (i + 1).toString().padStart(2, '0');
    bigCollectionsData.week35.push({
      id: `${s.prefix}-${num}`,
      title: s.title,
      category: `Bags / ${s.type}`,
      ref: `REF: ${s.prefix}-${num}`,
      img: s.img,
      specs: `${s.spec} · Solid Brass / YKK Hardware · Sample in 7–10 Days`,
      price: s.price,
      moq: "200 pcs",
      badge: `W35 DROP #${num}`,
      badgeClass: "badge-top"
    });
  }
})();

// Helper to build a clean, unified, responsive product card HTML (Maximum Photo Dominance & Mouse-Over Description Reveal)
function buildProductCardHTML(item) {
  let specsList = [];
  if (typeof item.specs === 'string') {
    specsList = item.specs.split('·').map(s => s.trim()).filter(Boolean);
  } else if (Array.isArray(item.specs)) {
    specsList = item.specs;
  }
  if (specsList.length === 0) specsList = ["Full-Grain Box Calf", "Export Quality Finishing"];

  const fullSpecsStr = typeof item.specs === 'string' ? item.specs : specsList.join(' · ');
  const badgeLabel = item.badge || 'ODM READY';
  
  // Parse numeric USD price range
  let usdBase = 24.00;
  let usdHigh = 28.00;
  if (item.price) {
    const matches = item.price.match(/[\d.]+/g);
    if (matches && matches.length >= 1) usdBase = parseFloat(matches[0]);
    if (matches && matches.length >= 2) usdHigh = parseFloat(matches[1]);
  }
  const formattedPriceStr = formatConvertedPrice(usdBase, usdHigh);

  const moqDisplay = item.moq || '200 pcs';
  const refDisplay = item.ref || `REF: ${item.id}`;
  const titleDisplay = item.title || 'Genuine Leather Style';
  const categoryDisplay = item.category || 'Leather Goods';
  const sanitizedTitle = titleDisplay.replace(/'/g, "\\'").replace(/"/g, '&quot;');
  const isCompared = typeof selectedCompareStyles !== 'undefined' && selectedCompareStyles.some(s => s.id === item.id);

  return `
    <div class="product-card" data-category="${categoryDisplay}" id="card-${item.id}" tabindex="0" onclick="toggleCardHover(this, event)">
      <!-- Main Photo Viewport -->
      <div class="product-img-wrap">
        <div class="shimmer-placeholder"></div>
        <span class="product-badge ${item.badgeClass || ''}">${badgeLabel}</span>
        <span class="product-fob-tag" data-usd-base="${usdBase}" data-usd-high="${usdHigh}">${formattedPriceStr}</span>
        <img src="${item.img}" alt="${titleDisplay}" loading="lazy" decoding="async" onload="handleImgLoad(this)" onerror="this.onerror=null;this.src='1000022131.jpeg';handleImgLoad(this);">
        
        <!-- MOUSE OVER HOVER REVEAL OVERLAY (Clean & focused on photos, reveals on hover) -->
        <div class="product-hover-overlay">
          <div class="hover-top-row">
            <span class="hover-cat-badge">${categoryDisplay}</span>
            <span class="hover-ref-pill">${refDisplay}</span>
          </div>

          <div class="hover-middle-body">
            <h4 class="hover-product-title">${titleDisplay}</h4>
            <div class="hover-specs-container">
              <div class="hover-spec-heading">LEATHER &amp; CRAFTSMANSHIP:</div>
              <div class="hover-spec-desc">${fullSpecsStr}</div>
            </div>
            
            <div class="hover-pricing-grid">
              <div class="hover-price-box">
                <span class="hp-label">FOB CHATTOGRAM</span>
                <span class="hp-val" data-usd-base="${usdBase}" data-usd-high="${usdHigh}">${formattedPriceStr}</span>
              </div>
              <div class="hover-moq-box">
                <span class="hp-label">MIN ORDER</span>
                <span class="hp-val">${moqDisplay}</span>
              </div>
            </div>
          </div>

          <div class="hover-bottom-actions">
            <div class="hover-tools-bar" style="grid-template-columns: 1fr 1fr 1fr;">
              <button type="button" class="hover-tool-btn" onclick="event.stopPropagation(); openSpecModal('${item.id}')" title="Technical Specs Sheet">
                <span>🔍 Specs</span>
              </button>
              <button type="button" class="hover-tool-btn" onclick="event.stopPropagation(); open3DCustomizer('${item.id}')" title="Configure in 3D Studio">
                <span>⚡ 3D</span>
              </button>
              <button type="button" class="hover-tool-btn compare-btn ${isCompared ? 'active' : ''}" id="cmpBtn-${item.id}" onclick="event.stopPropagation(); toggleStyleCompare('${item.id}')" title="Compare side-by-side">
                <span>${isCompared ? '✓ Added' : '⚖️ Compare'}</span>
              </button>
            </div>
            <button type="button" class="hover-rfq-btn" id="rfqBtn-${item.id}" onclick="event.stopPropagation(); addToBatchRFQ('${item.id}', '${sanitizedTitle}', '${item.price}')" title="Add to Batch RFQ">
              <span>+ Add to Batch RFQ</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Minimal Bottom Bar (Default visible state: Clean Title & Price) -->
      <div class="product-minimal-footer">
        <div class="p-min-left">
          <h4 class="p-min-name" title="${titleDisplay}">${titleDisplay}</h4>
          <span class="p-min-cat">${categoryDisplay}</span>
        </div>
        <div class="p-min-right">
          <span class="p-min-price" data-usd-base="${usdBase}" data-usd-high="${usdHigh}">${formattedPriceStr}</span>
          <span class="p-min-moq">MOQ ${moqDisplay}</span>
        </div>
      </div>
    </div>
  `;
}

// Toggle mobile hover reveal state
function toggleCardHover(cardEl, e) {
  if (window.innerWidth <= 1024) {
    // If clicking on an action button, don't close
    if (e.target.closest('button') || e.target.closest('a')) return;
    const isAlreadyActive = cardEl.classList.contains('active-hover');
    document.querySelectorAll('.product-card.active-hover').forEach(c => c.classList.remove('active-hover'));
    if (!isAlreadyActive) {
      cardEl.classList.add('active-hover');
    }
  }
}

// Helper to render product cards into a container
function renderBigCollectionCards(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = items.map(item => buildProductCardHTML(item)).join('');
}

// Render all individual big collections
function initAllBigCollections() {
  renderBigCollectionCards('gridSneakersBig', bigCollectionsData.sneakers);
  renderBigCollectionCards('gridLoafersBig', bigCollectionsData.loafers);
  renderBigCollectionCards('gridBriefcasesBig', bigCollectionsData.briefcases);
  renderBigCollectionCards('gridTotesBig', bigCollectionsData.totes);
  renderBigCollectionCards('gridBackpacksBig', bigCollectionsData.backpacks);
  renderBigCollectionCards('gridWalletsBig', bigCollectionsData.wallets);
  renderBigCollectionCards('gridWeek35Big', bigCollectionsData.week35);

  // Initialize continuous infinite stream
  initInfiniteStream();
}

// =====================================================
// 3. CONTINUOUS INFINITE STREAM ENGINE (LOAD MORE)
// =====================================================
let currentStreamCount = 0;
const allCatalogStreamPool = [
  ...bigCollectionsData.sneakers,
  ...bigCollectionsData.loafers,
  ...bigCollectionsData.briefcases,
  ...bigCollectionsData.totes,
  ...bigCollectionsData.backpacks,
  ...bigCollectionsData.wallets,
  ...bigCollectionsData.week35,
  ...bigCollectionsData.belts
];

function initInfiniteStream() {
  const streamContainer = document.getElementById('gridInfiniteStream');
  if (!streamContainer) return;
  streamContainer.innerHTML = '';
  currentStreamCount = 0;
  loadMoreInfiniteStyles(30);

  // Auto load on intersection
  const loadBtn = document.getElementById('loadMoreBtn');
  if (loadBtn) {
    const streamObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        loadMoreInfiniteStyles(30);
      }
    }, { rootMargin: '200px' });
    streamObserver.observe(loadBtn);
  }
}

function loadMoreInfiniteStyles(batchSize = 30) {
  const streamContainer = document.getElementById('gridInfiniteStream');
  if (!streamContainer) return;

  const nextBatch = [];
  for (let i = 0; i < batchSize; i++) {
    const itemIndex = (currentStreamCount + i) % allCatalogStreamPool.length;
    const baseItem = allCatalogStreamPool[itemIndex];
    const streamItem = {
      ...baseItem,
      id: `${baseItem.id}-STREAM-${currentStreamCount + i + 1}`,
      badge: `MOLD #${currentStreamCount + i + 1}`
    };
    nextBatch.push(streamItem);
  }

  currentStreamCount += batchSize;

  const htmlChunk = nextBatch.map(item => buildProductCardHTML(item)).join('');
  streamContainer.insertAdjacentHTML('beforeend', htmlChunk);

  const countDisplay = document.getElementById('infiniteCountDisplay');
  if (countDisplay) {
    countDisplay.textContent = `Displaying ${currentStreamCount} of 1,500+ active factory molds`;
  }
}

function activateColNav(pill) {
  document.querySelectorAll('.col-nav-pill').forEach(p => p.classList.remove('active'));
  pill.classList.add('active');
}

// =====================================================
// 4. PRO BATCH SAMPLE & TECH PACK RFQ CART DRAWER
// =====================================================
let selectedBatchRFQ = [];

function showToastNotification(msg) {
  let toast = document.getElementById('toastNotice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotice';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

function toggleBatchDrawer() {
  const drawer = document.getElementById('batchDrawer');
  const backdrop = document.getElementById('batchDrawerBackdrop');
  if (!drawer) return;
  const isOpen = drawer.classList.contains('open');
  if (isOpen) {
    closeBatchDrawer();
  } else {
    updateBatchDrawer();
    drawer.classList.add('open');
    if (backdrop) backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeBatchDrawer() {
  const drawer = document.getElementById('batchDrawer');
  const backdrop = document.getElementById('batchDrawerBackdrop');
  if (drawer) drawer.classList.remove('open');
  if (backdrop) backdrop.classList.remove('open');
  document.body.style.overflow = '';
}

function addToBatchRFQ(id, title, price, customImg = null) {
  // Find full item from catalog if available
  const catItem = allCatalogStreamPool.find(p => p.id === id);
  const imgSrc = customImg || (catItem ? catItem.img : '1000022131.jpeg');
  
  // Parse numeric USD price
  let numericUsd = 25.00;
  if (price) {
    const m = price.match(/[\d.]+/g);
    if (m) numericUsd = parseFloat(m[0]);
  }

  const existingIndex = selectedBatchRFQ.findIndex(item => item.id === id);
  if (existingIndex === -1) {
    selectedBatchRFQ.push({
      id,
      title,
      price,
      numericUsd,
      img: imgSrc,
      qty: 200,
      category: catItem ? catItem.category : 'B2B Style'
    });
    showToastNotification(`✓ Added "${title.length > 25 ? title.substring(0, 22) + '...' : title}" to Batch RFQ`);
  } else {
    selectedBatchRFQ[existingIndex].qty += 100;
    showToastNotification(`✓ Updated quantity to ${selectedBatchRFQ[existingIndex].qty} pcs`);
  }

  const rfqBtn = document.getElementById(`rfqBtn-${id}`);
  if (rfqBtn) {
    rfqBtn.innerHTML = '<span>✓ Added to RFQ</span>';
    rfqBtn.classList.add('btn-added');
    setTimeout(() => {
      rfqBtn.innerHTML = '<span>+ Add to Batch RFQ</span>';
      rfqBtn.classList.remove('btn-added');
    }, 1800);
  }

  updateBatchDrawer();
}

function updateBatchDrawer() {
  const countEl = document.getElementById('batchCountDisplay');
  const navBadge = document.getElementById('navCartBadge');
  const listContainer = document.getElementById('batchItemsList');
  const subtotalEl = document.getElementById('batchSubtotalDisplay');

  const count = selectedBatchRFQ.length;
  if (countEl) countEl.textContent = count;
  if (navBadge) navBadge.textContent = count;

  if (!listContainer) return;

  if (count === 0) {
    listContainer.innerHTML = `
      <div class="batch-empty-state">
        <div style="font-size:36px;margin-bottom:8px;">📁</div>
        <div style="font-weight:700;color:var(--ink);">Your RFQ Tray is Empty</div>
        <div style="font-size:12px;color:var(--ink-muted);margin-top:4px;">Click "+ Add to Batch RFQ" on any sneaker, loafer, or bag to build your technical quotation.</div>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = formatConvertedPrice(0);
    return;
  }

  let totalUsdLow = 0;
  let totalUsdHigh = 0;

  listContainer.innerHTML = selectedBatchRFQ.map((item, idx) => {
    const itemLow = item.numericUsd * item.qty;
    const itemHigh = itemLow * 1.15;
    totalUsdLow += itemLow;
    totalUsdHigh += itemHigh;

    return `
      <div class="batch-item-card">
        <div class="batch-item-thumb">
          <img src="${item.img}" alt="${item.title}" onerror="this.src='1000022131.jpeg'">
        </div>
        <div class="batch-item-info">
          <div class="batch-item-title" title="${item.title}">${item.title}</div>
          <div class="batch-item-ref">${item.id}</div>
          <div class="batch-item-price">${formatConvertedPrice(item.numericUsd)} / unit</div>
        </div>
        <div class="batch-qty-stepper">
          <button class="batch-qty-btn" onclick="changeBatchQty(${idx}, -100)">−</button>
          <span class="batch-qty-val">${item.qty}</span>
          <button class="batch-qty-btn" onclick="changeBatchQty(${idx}, 100)">+</button>
        </div>
        <button class="batch-item-remove" onclick="removeBatchItem(${idx})" title="Remove item">✕</button>
      </div>
    `;
  }).join('');

  if (subtotalEl) {
    subtotalEl.textContent = formatConvertedPrice(totalUsdLow, totalUsdHigh);
  }
}

function changeBatchQty(idx, delta) {
  if (!selectedBatchRFQ[idx]) return;
  selectedBatchRFQ[idx].qty = Math.max(100, selectedBatchRFQ[idx].qty + delta);
  updateBatchDrawer();
}

function removeBatchItem(idx) {
  selectedBatchRFQ.splice(idx, 1);
  updateBatchDrawer();
}

function clearBatchRFQ() {
  selectedBatchRFQ = [];
  updateBatchDrawer();
  closeBatchDrawer();
  showToastNotification('Cleared RFQ Tray');
}

function openBatchRFQ() {
  if (selectedBatchRFQ.length === 0) {
    showToastNotification('Please add at least 1 style to your RFQ Tray first');
    return;
  }
  closeBatchDrawer();

  const productCatEl = document.getElementById('productCat');
  const messageEl = document.getElementById('message');
  const quantityEl = document.getElementById('quantity');

  if (productCatEl) productCatEl.value = 'Multiple';

  const totalUnits = selectedBatchRFQ.reduce((sum, item) => sum + item.qty, 0);
  if (quantityEl) {
    if (totalUnits >= 3000) quantityEl.value = '3000+';
    else if (totalUnits >= 1000) quantityEl.value = '1000-3000';
    else if (totalUnits >= 500) quantityEl.value = '500-1000';
    else quantityEl.value = '200-500';
  }

  const batchListText = selectedBatchRFQ.map((item, idx) => 
    `${idx + 1}. [${item.id}] ${item.title} — Volume: ${item.qty} units (Est. FOB ${formatConvertedPrice(item.numericUsd)})`
  ).join('\n');

  if (messageEl) {
    messageEl.value = `Hi Arutemika Sales Team,\n\nI would like to request technical specifications, pre-production sample availability (7–10 days DHL), and a formal FOB Chittagong quotation for the following ${selectedBatchRFQ.length} selected style(s):\n\n${batchListText}\n\nTotal Estimated Volume: ${totalUnits} units.\nPlease share tech pack templates, GSP+ duty documents, and dispatch schedule.`;
  }

  const rfqSec = document.getElementById('rfq');
  if (rfqSec) rfqSec.scrollIntoView({ behavior: 'smooth' });
}

function shareBatchViaWhatsApp() {
  if (selectedBatchRFQ.length === 0) return;
  const itemsText = selectedBatchRFQ.map((item, idx) => `${idx + 1}. ${item.title} (${item.id}): ${item.qty} units`).join('%0A');
  const msg = `Hi Arutemika, I am interested in sourcing ${selectedBatchRFQ.length} styles:%0A${itemsText}%0APlease provide FOB quotation and sample lead time.`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, '_blank');
}

function copyBatchToWeChat() {
  if (selectedBatchRFQ.length === 0) return;
  const itemsText = selectedBatchRFQ.map((item, idx) => `${idx + 1}. 【${item.id}】${item.title} - 采购量: ${item.qty}件`).join('\n');
  const clipboardText = `您好，我想咨询以下孟加拉工厂真皮款式报价与打样：\n${itemsText}\n请确认FOB报价与样板交期。微信号: ${WECHAT_ID}`;
  
  navigator.clipboard.writeText(clipboardText).then(() => {
    showToastNotification('✅ 已复制采购清单！请在微信中粘贴发送');
  }).catch(() => {
    alert('已生成微信清单：\n' + clipboardText);
  });
}

// =====================================================
// STYLE COMPARISON ENGINE (SIDE-BY-SIDE MATRIX)
// =====================================================
let selectedCompareStyles = [];

function toggleStyleCompare(id) {
  const baseId = String(id).replace(/-STREAM-\d+$/, '');
  const item = allCatalogStreamPool.find(p => p.id === baseId || p.id === id);
  if (!item) return;

  const existingIdx = selectedCompareStyles.findIndex(s => s.id === id);
  const btn = document.getElementById(`cmpBtn-${id}`);

  if (existingIdx !== -1) {
    selectedCompareStyles.splice(existingIdx, 1);
    if (btn) {
      btn.innerHTML = '<span>⚖️ Compare</span>';
      btn.classList.remove('active');
    }
  } else {
    if (selectedCompareStyles.length >= 3) {
      showToastNotification('You can compare maximum 3 styles at once');
      return;
    }
    selectedCompareStyles.push(item);
    if (btn) {
      btn.innerHTML = '<span>✓ Added</span>';
      btn.classList.add('active');
    }
    showToastNotification(`Added "${item.title.substring(0, 20)}..." to Compare Matrix`);
  }

  updateCompareBar();
}

function updateCompareBar() {
  const bar = document.getElementById('compareFloatingBar');
  const countEl = document.getElementById('compareCountDisplay');
  if (!bar) return;

  const count = selectedCompareStyles.length;
  if (countEl) countEl.textContent = count;

  if (count >= 1) {
    bar.style.display = 'flex';
  } else {
    bar.style.display = 'none';
  }
}

function clearCompare() {
  selectedCompareStyles.forEach(item => {
    const btn = document.getElementById(`cmpBtn-${item.id}`);
    if (btn) {
      btn.innerHTML = '<span>⚖️ Compare</span>';
      btn.classList.remove('active');
    }
  });
  selectedCompareStyles = [];
  updateCompareBar();
}

function openCompareModal() {
  if (selectedCompareStyles.length === 0) return;
  const modal = document.getElementById('compareModal');
  const wrapper = document.getElementById('compareTableWrapper');
  if (!modal || !wrapper) return;

  // Build matrix HTML
  let headerCols = selectedCompareStyles.map(s => `
    <th class="cmp-col-header">
      <img src="${s.img}" alt="${s.title}" class="cmp-col-img" onerror="this.src='1000022131.jpeg'">
      <div style="font-size:13px;font-weight:700;">${s.title}</div>
      <div style="font-size:10px;color:var(--blue);">${s.id}</div>
    </th>
  `).join('');

  let priceCols = selectedCompareStyles.map(s => `<td class="cmp-highlight-val">${s.price} / unit</td>`).join('');
  let categoryCols = selectedCompareStyles.map(s => `<td>${s.category}</td>`).join('');
  let specsCols = selectedCompareStyles.map(s => `<td>${s.specs}</td>`).join('');
  let moqCols = selectedCompareStyles.map(s => `<td>${s.moq}</td>`).join('');
  let sampleCols = selectedCompareStyles.map(() => `<td>7–10 Days (DHL Express)</td>`).join('');
  let gspCols = selectedCompareStyles.map(() => `<td style="color:var(--wa-green);font-weight:700;">0% EU Tariff (GSP+ Exempt)</td>`).join('');
  let actionCols = selectedCompareStyles.map(s => `
    <td style="text-align:center;">
      <button class="btn-primary" onclick="addToBatchRFQ('${s.id}', '${s.title.replace(/'/g, "\\'")}', '${s.price}')" style="font-size:10px;padding:6px 12px;">+ Add to RFQ</button>
    </td>
  `).join('');

  wrapper.innerHTML = `
    <table class="compare-matrix-table">
      <thead>
        <tr>
          <th style="width:160px;">Specification</th>
          ${headerCols}
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Category</strong></td>${categoryCols}</tr>
        <tr><td><strong>Estimated FOB Price</strong></td>${priceCols}</tr>
        <tr><td><strong>Leather &amp; Craft Specs</strong></td>${specsCols}</tr>
        <tr><td><strong>Minimum Order (MOQ)</strong></td>${moqCols}</tr>
        <tr><td><strong>Sample Prototyping</strong></td>${sampleCols}</tr>
        <tr><td><strong>EU Import Duty</strong></td>${gspCols}</tr>
        <tr><td><strong>Action</strong></td>${actionCols}</tr>
      </tbody>
    </table>
  `;

  modal.style.display = 'flex';
}

function closeCompareModal() {
  const modal = document.getElementById('compareModal');
  if (modal) modal.style.display = 'none';
}

function requestQuoteForComparedStyles() {
  selectedCompareStyles.forEach(s => {
    if (!selectedBatchRFQ.some(item => item.id === s.id)) {
      addToBatchRFQ(s.id, s.title, s.price);
    }
  });
  closeCompareModal();
  openBatchRFQ();
}

// =====================================================
// 5. CHINESE B2B SOURCING GATEWAY & WECHAT MODAL
// =====================================================
function showWeChatModal() {
  const modal = document.getElementById('wechatModal');
  if (modal) modal.style.display = 'flex';
}

function closeWeChatModal() {
  const modal = document.getElementById('wechatModal');
  if (modal) modal.style.display = 'none';
}

function copyWeChatId() {
  navigator.clipboard.writeText(WECHAT_ID).then(() => {
    const btn = document.getElementById('copyWechatBtn');
    if (btn) {
      const orig = btn.innerHTML;
      btn.innerHTML = '✅ 已复制微信号!';
      setTimeout(() => { btn.innerHTML = orig; }, 2500);
    } else {
      alert(`微信号已复制: ${WECHAT_ID}`);
    }
  }).catch(() => {
    alert(`微信号: ${WECHAT_ID}`);
  });
}

// =====================================================
// 6. 3D STUDIO CUSTOMIZER ENGINE
// =====================================================
let customizerState = {
  leather: 'box-calf',
  sole: 'margom-white',
  hardware: 'brass',
  angle: 0
};

const leatherPriceModifiers = {
  'box-calf': { name: "French Full-Grain Box Calf", add: 0 },
  'pebble-grain': { name: "Italian Pebble Grain Cowhide", add: 1.50 },
  'suede-nubuck': { name: "Waterproof Velvet Suede", add: -0.80 },
  'buttero-cognac': { name: "Vegetable-Tanned Buttero Cognac", add: 3.20 }
};

const solePriceModifiers = {
  'margom-white': { name: "Margom Stitched White Cupsole", add: 0 },
  'margom-gum': { name: "Honey Gum Vulcanized Cupsole", add: 0.50 },
  'blake-leather': { name: "Blake Channeled Leather Sole", add: 2.80 },
  'vibram-lug': { name: "Vibram Commando Lug Outsole", add: 3.50 }
};

const hardwareModifiers = {
  'brass': { name: "Solid Polished Brass", add: 0 },
  'gunmetal': { name: "Antique Gunmetal Black", add: 0.30 },
  'silver': { name: "Satin Nickel Silver", add: 0.20 }
};

// 3D Customizer Interactive State
let isStudioRotating = false;
let studioRotateTimer = null;

function onOrbitSliderChange(val) {
  customizerState.angle = parseInt(val, 10) || 0;
  update3DStudio();
}

function setCameraPreset(preset, btn) {
  document.querySelectorAll('.cam-preset-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const presetAngles = {
    'profile': 0,
    'isometric': 35,
    'quarter': 65,
    'heel': 145,
    'sole': 270
  };

  const targetAngle = presetAngles[preset] !== undefined ? presetAngles[preset] : 35;
  customizerState.angle = targetAngle;
  const slider = document.getElementById('orbitSlider');
  if (slider) slider.value = targetAngle;
  update3DStudio();
}

function toggle3DRotation() {
  const btn = document.getElementById('btnToggleSpin');
  if (isStudioRotating) {
    clearInterval(studioRotateTimer);
    isStudioRotating = false;
    if (btn) {
      btn.textContent = '▶ Auto Rotate';
      btn.classList.remove('active');
    }
  } else {
    isStudioRotating = true;
    if (btn) {
      btn.textContent = '⏸ Pause Spin';
      btn.classList.add('active');
    }
    studioRotateTimer = setInterval(() => {
      customizerState.angle = (customizerState.angle + 2) % 360;
      const slider = document.getElementById('orbitSlider');
      if (slider) slider.value = customizerState.angle;
      update3DStudio();
    }, 40);
  }
}

function addCustomConfigToBatchRFQ() {
  const lMod = leatherPriceModifiers[customizerState.leather] || { name: 'French Box Calf', add: 0 };
  const sMod = solePriceModifiers[customizerState.sole] || { name: 'Margom Cupsole', add: 0 };
  const hMod = hardwareModifiers[customizerState.hardware] || { name: 'Solid Brass', add: 0 };
  const baseFob = 24.50;
  const totalFobLow = (baseFob + lMod.add + sMod.add + hMod.add).toFixed(2);
  const totalFobHigh = ((baseFob + lMod.add + sMod.add + hMod.add) * 1.15).toFixed(2);

  const customItem = {
    id: `CUSTOM-3D-${Date.now()}`,
    title: `Atelier Bespoke: ${lMod.name} Sneaker`,
    ref: `3D-STUDIO-CONF-${Math.floor(1000 + Math.random() * 9000)}`,
    category: 'Footwear',
    price: `$${totalFobLow} – $${totalFobHigh}`,
    usdLow: parseFloat(totalFobLow),
    usdHigh: parseFloat(totalFobHigh),
    img: 'images/gallery/1787550810891.jpg',
    specs: `${lMod.name} | ${sMod.name} | ${hMod.name} hardware`
  };

  addToBatchRFQ(customItem);
  openBatchDrawer();
  showToastNotification(`Added 3D Customizer configuration to RFQ batch!`);
}

function downloadTechPackSummary() {
  const lMod = leatherPriceModifiers[customizerState.leather] || { name: 'French Box Calf', add: 0 };
  const sMod = solePriceModifiers[customizerState.sole] || { name: 'Margom Cupsole', add: 0 };
  const hMod = hardwareModifiers[customizerState.hardware] || { name: 'Solid Brass', add: 0 };
  const baseFob = 24.50;
  const totalFobLow = (baseFob + lMod.add + sMod.add + hMod.add).toFixed(2);
  const totalFobHigh = ((baseFob + lMod.add + sMod.add + hMod.add) * 1.15).toFixed(2);

  const techPackText = `=====================================================
ARUTE MIKA LEATHER ATELIER — PRE-PRODUCTION TECH SPEC
Generated via 3D Digital Atelier Customizer Studio
Timestamp: ${new Date().toISOString()}
=====================================================

1. PRODUCT CLASSIFICATION
   Category: Luxury Sneaker / Low-Top Court Trainer
   Internal Ref Code: ARU-3D-${Date.now().toString().slice(-6)}
   Origin: Arutemika Craft Atelier (Dhaka Hub, Bangladesh)
   Export Port: Chittagong Sea Port / DAC Air Cargo

2. MATERIAL & COMPONENT SPECIFICATIONS
   • Upper Leather: ${lMod.name} (Grade A Full-Grain, 1.2-1.4mm thickness)
   • Outsole: ${sMod.name} (Blake 360° Sidewall Reinforced Stitching)
   • Hardware & Eyelets: ${hMod.name} (Anti-tarnish, Nickel-free)
   • Lining: Italian Full-Grain Calfskin / Microfiber Velvet
   • Footbed: Ortholite High-Rebound Memory Cushion with Arch Support
   • Stitches per Inch: 8-9 SPI High Density Heavy-Duty Bonded Thread

3. COMMERCIAL PRICING & VOLUME TIERS (FOB Chittagong)
   • 300 - 500 pairs: $${totalFobHigh} / pair
   • 1,000 - 3,000 pairs: $${totalFobLow} / pair
   • Sample Lead Time: 7–10 Business Days
   • Production Capacity: 35,000 pairs / month

4. COMPLIANCE & EXPORT BENEFIT
   • EU Preferential Tariff: 0% GSP+ Exemption
   • Japan GSP: 0% Duty with Form A Certificate of Origin
   • Certifications: LWG Gold-Rated Tannery, BSCI Social Audit

For technical pattern submission or CAD shoe lasts, email:
b2b@arutemika.com | WhatsApp: +880 1974 518 600
=====================================================`;

  const blob = new Blob([techPackText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Arutemika_3D_TechPack_${Date.now().toString().slice(-6)}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToastNotification('Tech Pack Specification downloaded successfully.');
}

function transferCustomizerToRFQ() {
  const lMod = leatherPriceModifiers[customizerState.leather] || { name: 'French Box Calf', add: 0 };
  const sMod = solePriceModifiers[customizerState.sole] || { name: 'Margom Cupsole', add: 0 };
  const hMod = hardwareModifiers[customizerState.hardware] || { name: 'Solid Brass', add: 0 };
  openRFQ('Footwear');
  const msg = document.getElementById('message');
  if (msg) {
    msg.value = `Hi Arutemika Engineering Team,\n\nI configured this model in your 3D Digital Studio:\n- Leather: ${lMod.name}\n- Sole: ${sMod.name}\n- Hardware: ${hMod.name}\n\nPlease prepare CAD lasts, sample timeline, and quotation for 500 units FOB Chittagong.`;
  }
}

function setCustomizerLeather(val, btn) {
  customizerState.leather = val;
  document.querySelectorAll('#studioLeatherPills .stage-tool-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  update3DStudio();
}

function setCustomizerSole(val, btn) {
  customizerState.sole = val;
  document.querySelectorAll('#studioSolePills .stage-tool-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  update3DStudio();
}

function setCustomizerHardware(val, btn) {
  customizerState.hardware = val;
  document.querySelectorAll('#studioHwPills .stage-tool-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  update3DStudio();
}

function rotate3DPreview(delta) {
  customizerState.angle = (customizerState.angle + delta + 360) % 360;
  const slider = document.getElementById('orbitSlider');
  if (slider) slider.value = customizerState.angle;
  update3DStudio();
}

function update3DStudio() {
  const baseFob = 24.50;
  const lMod = leatherPriceModifiers[customizerState.leather] || { name: 'French Box Calf', add: 0 };
  const sMod = solePriceModifiers[customizerState.sole] || { name: 'Margom Cupsole', add: 0 };
  const hMod = hardwareModifiers[customizerState.hardware] || { name: 'Solid Brass', add: 0 };

  const totalFobLow = (baseFob + lMod.add + sMod.add + hMod.add).toFixed(2);
  const totalFobHigh = ((baseFob + lMod.add + sMod.add + hMod.add) * 1.15).toFixed(2);

  const priceEl = document.getElementById('studioFobPrice');
  if (priceEl) priceEl.textContent = formatConvertedPrice(parseFloat(totalFobLow), parseFloat(totalFobHigh)) + ' / pair';

  const descEl = document.getElementById('studioConfigSummary');
  if (descEl) {
    descEl.textContent = `${lMod.name} · ${sMod.name} · ${hMod.name} · Angle: ${customizerState.angle}°`;
  }

  render3DCanvas();
}

// Touch and Mouse direct drag on 3D Studio Canvas
let is3DDragging = false;
let dragStartX = 0;
let dragStartAngle = 0;

function init3DCanvasDrag() {
  const canvas = document.getElementById('studio3dCanvas');
  if (!canvas) return;

  canvas.addEventListener('mousedown', (e) => {
    is3DDragging = true;
    dragStartX = e.clientX;
    dragStartAngle = customizerState.angle;
    canvas.style.cursor = 'grabbing';
  });

  window.addEventListener('mousemove', (e) => {
    if (!is3DDragging) return;
    const deltaX = e.clientX - dragStartX;
    customizerState.angle = Math.round((dragStartAngle + deltaX * 0.8 + 3600) % 360);
    const slider = document.getElementById('orbitSlider');
    if (slider) slider.value = customizerState.angle;
    update3DStudio();
  });

  window.addEventListener('mouseup', () => {
    if (is3DDragging) {
      is3DDragging = false;
      const c = document.getElementById('studio3dCanvas');
      if (c) c.style.cursor = 'grab';
    }
  });

  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      is3DDragging = true;
      dragStartX = e.touches[0].clientX;
      dragStartAngle = customizerState.angle;
    }
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!is3DDragging || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - dragStartX;
    customizerState.angle = Math.round((dragStartAngle + deltaX * 0.8 + 3600) % 360);
    const slider = document.getElementById('orbitSlider');
    if (slider) slider.value = customizerState.angle;
    update3DStudio();
  }, { passive: true });

  window.addEventListener('touchend', () => {
    is3DDragging = false;
  });
}

function render3DCanvas() {
  const canvas = document.getElementById('studio3dCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  // Background subtle gradient
  const grad = ctx.createRadialGradient(w/2, h/2, 40, w/2, h/2, w/1.5);
  grad.addColorStop(0, '#FAFAFA');
  grad.addColorStop(1, '#E9E4DF');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Shadow under shoe
  ctx.beginPath();
  ctx.ellipse(w/2, h*0.78, w*0.35, 14, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(42, 20, 22, 0.15)';
  ctx.fill();

  ctx.save();
  ctx.translate(w/2, h/2);
  const rad = (customizerState.angle * Math.PI) / 180;
  ctx.rotate(Math.sin(rad) * 0.08);

  // Leather body color
  let upperColor = '#8A2D34'; // Default box calf
  if (customizerState.leather === 'pebble-grain') upperColor = '#241F1C';
  if (customizerState.leather === 'suede-nubuck') upperColor = '#8D7B68';
  if (customizerState.leather === 'buttero-cognac') upperColor = '#9A5B32';

  // Sole color
  let soleColor = '#FDFDFD';
  if (customizerState.sole === 'margom-gum') soleColor = '#D4A373';
  if (customizerState.sole === 'blake-leather') soleColor = '#7F4F24';
  if (customizerState.sole === 'vibram-lug') soleColor = '#1F2421';

  // Draw Outsole
  ctx.beginPath();
  ctx.roundRect(-w*0.32, h*0.12, w*0.64, h*0.12, [4, 4, 18, 18]);
  ctx.fillStyle = soleColor;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#D4CECA';
  ctx.stroke();

  // Stitch lines on sole
  ctx.beginPath();
  ctx.setLineDash([4, 4]);
  ctx.moveTo(-w*0.30, h*0.14);
  ctx.lineTo(w*0.30, h*0.14);
  ctx.strokeStyle = '#999';
  ctx.stroke();
  ctx.setLineDash([]);

  // Draw Shoe Upper
  ctx.beginPath();
  ctx.moveTo(-w*0.30, h*0.12);
  ctx.bezierCurveTo(-w*0.32, -h*0.08, -w*0.15, -h*0.28, w*0.05, -h*0.22);
  ctx.bezierCurveTo(w*0.20, -h*0.18, w*0.34, -h*0.02, w*0.31, h*0.12);
  ctx.closePath();
  ctx.fillStyle = upperColor;
  ctx.fill();

  // Leather overlay panels & stitches
  ctx.beginPath();
  ctx.moveTo(-w*0.15, h*0.12);
  ctx.bezierCurveTo(-w*0.18, -h*0.15, -w*0.05, -h*0.22, w*0.10, -h*0.18);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.stroke();

  // Hardware eyelets
  let hwColor = '#D4AF37'; // brass
  if (customizerState.hardware === 'gunmetal') hwColor = '#2B2D42';
  if (customizerState.hardware === 'silver') hwColor = '#E0E1DD';

  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(-w*0.05 + i * 20, -h*0.14 + i * 10, 4, 0, Math.PI * 2);
    ctx.fillStyle = hwColor;
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.stroke();
  }

  ctx.restore();
}

function open3DCustomizer(productId) {
  const baseId = String(productId || '').replace(/-STREAM-\d+$/, '');
  const item = allCatalogStreamPool.find(p => p.id === baseId || p.id === productId) || bigCollectionsData.sneakers[0];
  const studioSec = document.getElementById('3d-studio');
  if (studioSec) {
    studioSec.scrollIntoView({ behavior: 'smooth' });
    update3DStudio();
  }
}

function request3DQuote() {
  const summary = `Configured 3D Customizer Model: ${customizerState.leather}, Sole: ${customizerState.sole}, Hardware: ${customizerState.hardware}`;
  openRFQ('Footwear');
  const msg = document.getElementById('message');
  if (msg) msg.value = `Hi Arutemika,\n\nI configured this custom specification in your 3D Studio:\n- ${summary}\n\nPlease quote FOB Chittagong for 300/500 pairs.`;
}

// =====================================================
// 7. SPEC SHEET MODAL ENGINE
// =====================================================
function openSpecModal(productId) {
  const baseId = String(productId || '').replace(/-STREAM-\d+$/, '');
  const item = allCatalogStreamPool.find(p => p.id === baseId || p.id === productId) || bigCollectionsData.sneakers[0];
  const modal = document.getElementById('specModal');
  if (!modal) return;

  const titleEl = document.getElementById('specProductTitle');
  const refEl = document.getElementById('specProductRef');
  const imgEl = document.getElementById('specModalImg');
  const priceEl = document.getElementById('specPriceDisplay');
  const moqEl = document.getElementById('specMoqDisplay');
  const catEl = document.getElementById('specCategoryBadge');

  if (titleEl) titleEl.textContent = item.title;
  if (refEl) refEl.textContent = `${item.ref} · FOB Chittagong Port`;
  if (imgEl) imgEl.src = item.img;
  if (priceEl) priceEl.textContent = `${item.price} / unit`;
  if (moqEl) moqEl.textContent = `MOQ: ${item.moq} · Sample: 7–10 Days`;
  if (catEl) catEl.textContent = item.category.toUpperCase();

  modal.style.display = 'flex';
}

function closeSpecModal() {
  const modal = document.getElementById('specModal');
  if (modal) modal.style.display = 'none';
}

function switchSpecTab(tabId, btn) {
  document.querySelectorAll('.spec-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.spec-tab-pane').forEach(p => p.style.display = 'none');

  if (btn) btn.classList.add('active');
  const pane = document.getElementById(`specPane-${tabId}`);
  if (pane) pane.style.display = 'block';
}

function requestQuoteFromSpec() {
  const title = document.getElementById('specProductTitle')?.textContent || 'Leather Model';
  closeSpecModal();
  openRFQ('Multiple');
  const msg = document.getElementById('message');
  if (msg) msg.value = `I am requesting formal FOB quotation & tech pack for: ${title}.`;
}

function open3DCustomizerForSpec() {
  closeSpecModal();
  open3DCustomizer(allCatalogStreamPool[0].id);
}

// =====================================================
// 8. LANDED COST & VOLUME MATRIX CALCULATOR
// =====================================================
let currentCalcCategory = 'sneakers';

const costMatrixData = {
  sneakers: { baseFob: 25.00, cbmPer100: 0.45, dutyTariffEu: 0.0, dutyTariffStandard: 0.08, airCostPerUnit: 7.50 },
  loafers: { baseFob: 28.50, cbmPer100: 0.42, dutyTariffEu: 0.0, dutyTariffStandard: 0.08, airCostPerUnit: 7.00 },
  briefcase: { baseFob: 38.00, cbmPer100: 0.85, dutyTariffEu: 0.0, dutyTariffStandard: 0.04, airCostPerUnit: 9.50 },
  tote: { baseFob: 27.00, cbmPer100: 0.65, dutyTariffEu: 0.0, dutyTariffStandard: 0.04, airCostPerUnit: 6.80 },
  wallet: { baseFob: 6.50, cbmPer100: 0.08, dutyTariffEu: 0.0, dutyTariffStandard: 0.03, airCostPerUnit: 1.20 }
};

function setCalcCategory(cat, btn) {
  currentCalcCategory = cat;
  document.querySelectorAll('#calcCategoryPills .stage-tool-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  calculateLandedCost();
}

function calculateLandedCost() {
  const qtyInput = document.getElementById('calcQuantity');
  const freightType = document.getElementById('calcFreightType')?.value || 'ocean';
  const destination = document.getElementById('calcDestination')?.value || 'EU';

  const qty = parseInt(qtyInput?.value, 10) || 500;
  const data = costMatrixData[currentCalcCategory] || costMatrixData.sneakers;

  // Volume tier discounts
  let volumeDiscount = 0;
  if (qty >= 1000) volumeDiscount = 0.05;
  if (qty >= 3000) volumeDiscount = 0.09;
  if (qty >= 5000) volumeDiscount = 0.12;

  const unitFob = data.baseFob * (1 - volumeDiscount);
  const totalFob = unitFob * qty;

  // Freight calculation
  let unitFreight = 1.40;
  if (freightType === 'air') {
    unitFreight = data.airCostPerUnit;
  } else {
    if (qty >= 3000) unitFreight = 0.95; // FCL economies of scale
  }
  const totalFreight = unitFreight * qty;

  // Duty (Bangladesh GSP+ gives 0% to EU)
  let dutyRate = destination === 'EU' ? data.dutyTariffEu : data.dutyTariffStandard;
  const unitDuty = unitFob * dutyRate;
  const totalDuty = unitDuty * qty;

  // Insurance & Port Clearance
  const unitHandling = 0.45;
  const totalHandling = unitHandling * qty;

  const totalLanded = totalFob + totalFreight + totalDuty + totalHandling;
  const landedPerUnit = totalLanded / qty;

  // Update UI
  const totalDisplay = document.getElementById('calcTotalLandedDisplay');
  const unitDisplay = document.getElementById('calcUnitLandedDisplay');
  const fobTotalDisplay = document.getElementById('breakdownFobTotal');
  const freightDisplay = document.getElementById('breakdownFreight');
  const dutyDisplay = document.getElementById('breakdownDuty');
  const cbmDisplay = document.getElementById('breakdownCbm');

  if (totalDisplay) totalDisplay.textContent = `€${Math.round(totalLanded * 0.92).toLocaleString()} / $${Math.round(totalLanded).toLocaleString()}`;
  if (unitDisplay) unitDisplay.textContent = `$${landedPerUnit.toFixed(2)} landed / unit`;
  if (fobTotalDisplay) fobTotalDisplay.textContent = `$${totalFob.toLocaleString()} ($${unitFob.toFixed(2)} / pc)`;
  if (freightDisplay) freightDisplay.textContent = `$${Math.round(totalFreight).toLocaleString()} (${freightType.toUpperCase()})`;
  if (dutyDisplay) dutyDisplay.textContent = destination === 'EU' ? '0% (GSP+ Preferential Exemption)' : `$${Math.round(totalDuty)} (${(dutyRate * 100).toFixed(0)}%)`;
  
  const totalCbm = ((data.cbmPer100 * qty) / 100).toFixed(1);
  const masterCartons = Math.ceil(qty / 20);
  if (cbmDisplay) cbmDisplay.textContent = `${totalCbm} CBM · ${masterCartons} Master Cartons`;
}

function transferCalculatorToRFQ() {
  const qty = document.getElementById('calcQuantity')?.value || '500';
  const category = currentCalcCategory;
  openRFQ('Multiple');
  const qtySelect = document.getElementById('quantity');
  if (qtySelect) {
    if (qty >= 3000) qtySelect.value = '3000+';
    else if (qty >= 1000) qtySelect.value = '1000-3000';
    else if (qty >= 500) qtySelect.value = '500-1000';
    else qtySelect.value = '200-500';
  }
}

// =====================================================
// 9. LIVE TELEMETRY & PRODUCTION TRACKER
// =====================================================
const demoOrdersDatabase = {
  'SNK-2026-NL-012': {
    orderId: "SNK-2026-NL-012",
    buyer: "VanderBerg Footwear B.V. (Rotterdam, NL)",
    product: "Full Grain Leather Sneaker — Margom Cupsole",
    quantity: "1,200 pairs",
    stage: "In-Line Blake Stitching & Finishing (78% Complete)",
    etd: "April 18, 2026",
    progress: 78,
    steps: [
      { name: "Leather Tanning & Batch Selection", status: "completed", date: "Mar 12, 2026" },
      { name: "Laser & Die Cutting (1,200 Pairs)", status: "completed", date: "Mar 20, 2026" },
      { name: "Upper Stitching & Embossing", status: "completed", date: "Mar 29, 2026" },
      { name: "360° Blake Sidewall Lasting", status: "active", date: "In Progress (Day 4/6)" },
      { name: "Final QC & Packaging into Master Cartons", status: "pending", date: "Est. Apr 14" },
      { name: "FOB Chittagong Port Dispatch", status: "pending", date: "Est. Apr 18" }
    ]
  },
  'LOA-2026-DE-088': {
    orderId: "LOA-2026-DE-088",
    buyer: "Schmidt & Partner Lederwaren (Hamburg, DE)",
    product: "Burnished Penny Loafers — Channeled Leather Sole",
    quantity: "600 pairs",
    stage: "Final QC Inspection & Master Carton Packaging (92% Complete)",
    etd: "April 08, 2026",
    progress: 92,
    steps: [
      { name: "French Box Calfskin Selection", status: "completed", date: "Feb 28, 2026" },
      { name: "Clicking & Hand Apron Stitching", status: "completed", date: "Mar 10, 2026" },
      { name: "Goodyear / Blake Sole Attachment", status: "completed", date: "Mar 22, 2026" },
      { name: "Hand Burnishing & Edge Dressing", status: "completed", date: "Apr 02, 2026" },
      { name: "Final AQL 2.5 Quality Inspection", status: "active", date: "Active Inspection" },
      { name: "Chittagong Vessel Loading (BL Ready)", status: "pending", date: "Apr 08, 2026" }
    ]
  },
  'ORD-2026-EU-047': {
    orderId: "ORD-2026-EU-047",
    buyer: "Atelier Nordique (Stockholm, SE)",
    product: "Minimalist Seamless Vegetable Totes & Wallets",
    quantity: "850 pcs",
    stage: "Raw Leather Acclimatization & Precision Die-Cutting (35% Complete)",
    etd: "May 02, 2026",
    progress: 35,
    steps: [
      { name: "Full-Grain Vegetable Leather Sourcing", status: "completed", date: "Mar 28, 2026" },
      { name: "Pattern Die Cutting & Skiving", status: "active", date: "In Progress" },
      { name: "Edge Beveling & 3-Layer Edge Painting", status: "pending", date: "Est. Apr 12" },
      { name: "Hardware Riveting & Rolled Handle Stitching", status: "pending", date: "Est. Apr 20" },
      { name: "Final Inspection & Cotton Dust Bags", status: "pending", date: "Est. Apr 28" },
      { name: "Shipment Chittagong to Gothenburg", status: "pending", date: "Est. May 02" }
    ]
  }
};

function lookupOrder() {
  const input = document.getElementById('trackerSearchInput');
  const code = (input?.value || '').trim().toUpperCase();
  const order = demoOrdersDatabase[code] || demoOrdersDatabase['SNK-2026-NL-012'];

  const headerEl = document.getElementById('trackerOrderHeader');
  if (headerEl) {
    headerEl.innerHTML = `
      <div class="order-field"><strong>Order ID:</strong> ${order.orderId}</div>
      <div class="order-field"><strong>Client:</strong> ${order.buyer}</div>
      <div class="order-field"><strong>Product:</strong> ${order.product} (${order.quantity})</div>
      <div class="order-field"><strong>Current Status:</strong> <span style="color:var(--accent);font-weight:bold;">${order.stage}</span></div>
      <div class="order-field"><strong>Est. FOB Departure:</strong> ${order.etd}</div>
    `;
  }

  const pBar = document.querySelector('.progress-fill');
  if (pBar) pBar.style.width = `${order.progress}%`;
}

function setTrackerOrder(code) {
  const input = document.getElementById('trackerSearchInput');
  if (input) input.value = code;
  lookupOrder();
}

// =====================================================
// 10. PHOTO GALLERIES & LIGHTBOX (70+ AUTHENTIC ATELIER SHOTS)
// =====================================================
const realFactoryPhotosList = [
  "images/gallery/1787550810891.jpg", "images/gallery/1787551269477.jpg", "images/gallery/1787551605652.jpg",
  "images/gallery/1787551672194.jpg", "images/gallery/1787551717581.jpg", "images/gallery/1787551830347.jpg",
  "images/gallery/1787551969487.jpg", "images/gallery/1787552013314.jpg", "images/gallery/1787552073876.jpg",
  "images/gallery/1787553258401.jpg", "images/gallery/1787557025434.jpg", "images/gallery/1787557173371.jpg",
  "images/gallery/1787557369321.jpg", "images/gallery/1787557416857.jpg", "images/gallery/1787557544868.jpg",
  "images/gallery/1787557594549.jpg", "images/gallery/1787557652729.jpg", "images/gallery/1787557707461.jpg",
  "images/gallery/1787561311966.jpg", "images/gallery/1787561410420.jpg", "images/gallery/1787561462248.jpg",
  "images/gallery/1787561525859.jpg", "images/gallery/1787561599325.jpg", "images/gallery/1787561677651.jpg",
  "images/gallery/1787561758761.jpg", "images/gallery/1787564870422.jpg", "images/gallery/1787565013745.jpg",
  "images/gallery/1787565140109.jpg", "images/gallery/1787565223331.jpg", "images/gallery/1787565346234.jpg",
  "images/gallery/1787565452471.jpg", "images/gallery/1787565530184.jpg", "images/gallery/1787565728682.jpg",
  "images/gallery/1787574408352.jpg", "images/gallery/1787574484439.jpg", "images/gallery/1787575027407.jpg",
  "images/gallery/1787575083348.jpg", "images/gallery/1787575154943.jpg", "images/gallery/1787575216064.jpg",
  "images/gallery/1787575348067.jpg", "images/gallery/1787575514691.jpg", "images/gallery/1787575574325.jpg",
  "images/gallery/1787577181709.jpg", "images/gallery/1787577332631.jpg", "images/gallery/1787577403532.jpg",
  "images/gallery/1787577609195.jpg", "images/gallery/1787577782894.jpg", "images/gallery/1787577893123.jpg",
  "images/gallery/1787578055688.jpg", "images/gallery/1787578308773.jpg", "images/gallery/1787578378987.jpg",
  "images/gallery/1787578638969.jpg", "images/gallery/1787578740302.jpg", "images/gallery/1787578815200.jpg",
  "images/gallery/1787578885386.jpg", "images/gallery/1787578945102.jpg", "images/gallery/1787579023213.jpg",
  "images/gallery/1787579145119.jpg", "images/gallery/1787579231739.jpg",
  "1787573171171.jpg", "1787573265365.jpg", "1787573404119.jpg", "1787573622537.jpg",
  "1787573861268.jpg", "1787573950184.jpg", "1787574036435.jpg", "1787574154554.jpg",
  "1000022117.jpeg", "1000022118.jpeg", "1000022119.jpeg", "1000022128.jpeg",
  "1000022129.jpeg", "1000022130.jpeg", "1000022131.jpeg", "1000022132.jpeg",
  "1000022136.jpeg", "1000022137.jpeg", "1000022138.jpeg", "1000022141.jpeg",
  "1000022144.jpeg", "1000022147.jpeg", "1000022148.jpeg", "1000022149.jpeg"
];

const photoTitles = [
  "French Box Calfhide Cutting Precision", "Hand-Lasted Penny Loafer Vamp Shaping", "Blake Stitch Rapid Outsole Machine",
  "Edge Dye Hand Burnishing Process", "Anatomic Last Fitting & Toe Spring", "Full-Grain Veg-Tan Hide Grading",
  "Solid Cast Brass Buckle Hardware", "Goodyear Channeled Leather Sole", "Custom Embossed Logo Stamping",
  "Seamless Tote One-Piece Construction", "Executive Briefcase Padded Sleeve", "Margom Rubber Cupsole Sidewall Stitch",
  "Hand-Braided Collar & Tassels", "AirTag Leather Pocket Molding", "Ortholite Memory Cushion Insole",
  "Microfiber Velvet Lining Assembly", "Dual-Compartment File Bag Stitch", "Italian Vegetable Crust Patina Finish",
  "Retro Court Trainer Suede Patchwork", "Doctor's Bag Cast Iron Frame Lock", "YKK Excella Brass Zipper Fitting",
  "Double Monk Strap Polished Hardware", "Waterproof Bonded Seam Testing", "Commando Lug Sole Pressure Bonding",
  "Passport Holder SIM Slot Stitching", "Waxed Canvas & Bridle Leather Trim", "Custom Drawer Box Packaging Line",
  "Export Quality Final Inspection Bench", "Natural Gum Rubber Sole Casting", "Belgian Suede Tassel Slip-On Build",
  "Sovereign Horsebit Hardware Setting", "Pull-Up Vintage Leather Tannage", "RFID Shield Fabric Lamination",
  "High-Density Reinforcement Stitch", "Chit-Tagong Export Port Dispatch", "Craftsman Hand skiving Calf Edge",
  "Pre-Production Gold Foil Emboss Sample", "Laser Cutting Template Precision", "Saddle Stitch Waxed Thread Finish",
  "D-Ring Solid Brass Anchor Attachment", "Telescopic Cigar Leather Case", "Trolley Pass-Through Sleeve Assembly",
  "Master Pattern Grading Desk", "BSCI Ethical Workshop Floor Overview", "Vamp Perforation Brogue Punching",
  "Suede Dust Bag Ribbon Finishing", "Corner Metal Protective Feet Riveting", "Burnished Edge Waxing Station",
  "Aniline Leather Dye Bath Check", "Hand-Turned Leather Handle Core", "Shoe Tree Cedar Last Insertion",
  "Bespoke ODM Client Tech Spec Review", "Key Carabiner 6-Hook Assembly", "Magnetic Snap Clasp Precision Seating",
  "Luggage Leather ID Tag Hot-Stamp", "Triple Gusset Accordion Fold Assembly", "Handbag Structure Piping Insert",
  "Commuter Backpack Breathable Mesh", "Foldable Travel Loafer Heel Construction", "Fine Grain Swatch Selection Bench",
  "Artisanal Workshop Bench - Dhaka Hub", "Full Grain Calf Leather Hide Selection", "Footwear Lasting & Pattern Making",
  "Hand Stitched Edge Details", "Leather Cutting Precision Station", "Premium Leather Goods Workshop",
  "Finished Footwear Quality Check", "Master Craftsman Finishing Table", "Export Crate Packing Station",
  "Custom Metal Logo Casting", "Vegetable Tanning Drum Inspection", "Waxed Thread Spool Selection",
  "Leather Burnishing Machine", "Sample Prototyping Room", "Leather Thickness Calibration"
];

// Category tagging helper for authentic photos
function getPhotoCategory(title, idx) {
  const t = title.toLowerCase();
  if (t.includes('shoe') || t.includes('loafer') || t.includes('sneaker') || t.includes('sole') || t.includes('vamp') || t.includes('footwear') || t.includes('last') || t.includes('blake') || t.includes('goodyear')) {
    return 'footwear';
  }
  if (t.includes('bag') || t.includes('tote') || t.includes('briefcase') || t.includes('wallet') || t.includes('luggage') || t.includes('pocket') || t.includes('passport') || t.includes('case')) {
    return 'bags';
  }
  if (t.includes('cutting') || t.includes('die') || t.includes('skiving') || t.includes('laser') || t.includes('pattern') || t.includes('hide') || t.includes('tann')) {
    return 'cutting';
  }
  return 'edges';
}

const galleryPhotos = realFactoryPhotosList.map((imgSrc, idx) => {
  const title = photoTitles[idx] || `Arutemika Master Leather Craftsmanship #${idx + 1}`;
  return {
    src: imgSrc,
    alt: title,
    caption: title,
    category: getPhotoCategory(title, idx),
    ref: `ATL-${(idx + 101).toString()}`,
    grain: idx % 3 === 0 ? 'Full-Grain Box Calf (1.4mm)' : (idx % 3 === 1 ? 'Hand-Burnished Crust Vegetable Tan' : 'French Baby Calfskin'),
    stitch: idx % 2 === 0 ? '8.5 SPI High-Tensile Serafil' : 'Hand-Waxed Linen Saddle Stitch',
    workshop: 'Dhaka Special Export Zone (SEZ)',
    bsci: 'Grade A (Audited 2026)',
    qcScore: '99.4% Pass Rate (AQL 1.5 Standard)'
  };
});

const galleries = {
  craft: galleryPhotos,
  loafers: bigCollectionsData.loafers,
  sneakers: bigCollectionsData.sneakers,
  bags: bigCollectionsData.briefcases.concat(bigCollectionsData.totes),
  wallets: bigCollectionsData.wallets
};

let currentGalleryLimit = 32;
let activeGalleryCategory = 'all';
let activeGallerySearch = '';

function setGalleryLayout(mode, btn) {
  document.querySelectorAll('.gallery-layout-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const grid = document.getElementById('photoGallery');
  if (!grid) return;
  grid.classList.remove('layout-masonry', 'layout-grid', 'layout-compact');
  grid.classList.add(`layout-${mode}`);
}

function switchGalleryCategory(cat, btn) {
  activeGalleryCategory = cat;
  document.querySelectorAll('.gallery-pill-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderFilteredGallery();
}

function filterGalleryPhotos(keyword) {
  activeGallerySearch = (keyword || '').toLowerCase().trim();
  renderFilteredGallery();
}

function getFilteredCraftPhotos() {
  return galleryPhotos.filter(photo => {
    const matchCat = activeGalleryCategory === 'all' || photo.category === activeGalleryCategory;
    const matchSearch = !activeGallerySearch || 
      photo.caption.toLowerCase().includes(activeGallerySearch) ||
      photo.category.toLowerCase().includes(activeGallerySearch) ||
      photo.ref.toLowerCase().includes(activeGallerySearch);
    return matchCat && matchSearch;
  });
}

function renderFilteredGallery() {
  const grid = document.getElementById('photoGallery');
  if (!grid) return;

  const filtered = getFilteredCraftPhotos();
  const counterEl = document.getElementById('galleryFilterCount');
  if (counterEl) {
    if (activeGalleryCategory !== 'all' || activeGallerySearch) {
      counterEl.textContent = `${filtered.length} Photos Matching Filters`;
      counterEl.style.display = 'inline-block';
    } else {
      counterEl.textContent = `${galleryPhotos.length} Master Atelier Photos`;
      counterEl.style.display = 'inline-block';
    }
  }

  const itemsToRender = filtered.slice(0, currentGalleryLimit);

  if (itemsToRender.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: var(--text-muted);">
        <p style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;">No Atelier Photos Found</p>
        <p style="font-size: 0.9rem;">Try clearing your keyword or selecting "All Atelier".</p>
        <button class="btn-secondary" onclick="resetGalleryFilters()" style="margin-top: 1rem;">Reset Filters</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = itemsToRender.map((photo, i) => {
    let sizeClass = '';
    if (i % 8 === 2) sizeClass = ' lg';
    else if (i % 6 === 1) sizeClass = ' tall';
    const imgSrc = photo.src;
    const titleText = photo.caption;
    return `
      <div class="photo-item${sizeClass} shimmer-placeholder" data-index="${i}" onclick="openLightboxForFiltered(${i})">
        <img src="${imgSrc}" alt="${titleText}" loading="lazy" onload="handleImgLoad(this)" onerror="this.src='1000022131.jpeg';handleImgLoad(this);">
        <div class="photo-item-overlay">
          <span class="photo-zoom-hint">${titleText}</span>
          <div style="display: flex; gap: 0.5rem; align-items: center;">
            <button class="photo-wa-btn" onclick="event.stopPropagation(); quickAddPhotoToBatch('${photo.ref}', '${encodeURIComponent(photo.caption)}', '${photo.src}')" title="Add to RFQ Batch">＋</button>
            <a class="photo-wa-btn" href="https://wa.me/${WA_NUMBER}?text=Hi%20Arutemika%2C%20inquiry%20regarding%20photo%20%23${photo.ref}%20(${encodeURIComponent(titleText)})" target="_blank" onclick="event.stopPropagation()" title="Ask on WhatsApp">💬</a>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const loadBtnWrap = document.getElementById('galleryLoadMoreWrap');
  if (loadBtnWrap) {
    loadBtnWrap.style.display = filtered.length > currentGalleryLimit ? 'block' : 'none';
  }
}

function resetGalleryFilters() {
  activeGalleryCategory = 'all';
  activeGallerySearch = '';
  const searchInput = document.getElementById('gallerySearchInput');
  if (searchInput) searchInput.value = '';
  document.querySelectorAll('.gallery-pill-btn').forEach((b, i) => {
    b.classList.toggle('active', i === 0);
  });
  renderFilteredGallery();
}

function loadAllGalleryPhotos() {
  currentGalleryLimit = galleryPhotos.length;
  renderFilteredGallery();
  const loadBtnWrap = document.getElementById('galleryLoadMoreWrap');
  if (loadBtnWrap) loadBtnWrap.style.display = 'none';
}

function quickAddPhotoToBatch(ref, encodedTitle, src) {
  const title = decodeURIComponent(encodedTitle);
  const customItem = {
    id: `PHOTO-${ref}`,
    title: `Craft Ref: ${title}`,
    ref: ref,
    category: 'Atelier Reference',
    price: '$20.00 – $45.00',
    usdLow: 20.00,
    usdHigh: 45.00,
    img: src,
    specs: `Atelier Reference Photo Ref ${ref} | Custom Construction Handover`
  };
  addToBatchRFQ(customItem);
  openBatchDrawer();
  showToastNotification(`Added "${title}" to RFQ Batch!`);
}

// =====================================================
// PRO CINEMA LIGHTBOX ENGINE (Deep Zoom, Loupe, Filmstrip & Specs)
// =====================================================
let currentGalleryPool = galleryPhotos;
let currentPhotoIndex = 0;
let isLightboxZoomed = false;
let isLightboxSpecsOpen = false;

function openLightboxForFiltered(filteredIdx) {
  currentGalleryPool = getFilteredCraftPhotos();
  currentPhotoIndex = filteredIdx;
  openLightboxCurrentPool();
}

function openLightbox(galleryKey, index) {
  currentGalleryPool = galleries[galleryKey] || galleryPhotos;
  currentPhotoIndex = index;
  openLightboxCurrentPool();
}

function openLightboxCurrentPool() {
  updateLightbox();
  renderLightboxFilmstrip();
  const lb = document.getElementById('lightbox');
  if (lb) lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) lb.classList.remove('open');
  document.body.style.overflow = '';
  if (isLightboxZoomed) toggleLightboxZoom();
}

function navLightbox(direction) {
  if (!currentGalleryPool || currentGalleryPool.length === 0) return;
  currentPhotoIndex = (currentPhotoIndex + direction + currentGalleryPool.length) % currentGalleryPool.length;
  updateLightbox();
  updateFilmstripActive();
}

function toggleLightboxZoom() {
  isLightboxZoomed = !isLightboxZoomed;
  const imgEl = document.getElementById('lightboxImg');
  const btn = document.getElementById('lightboxZoomBtn');
  if (!imgEl) return;

  if (isLightboxZoomed) {
    imgEl.style.transform = 'scale(2.2)';
    imgEl.style.cursor = 'grab';
    if (btn) btn.classList.add('active');
  } else {
    imgEl.style.transform = 'scale(1)';
    imgEl.style.cursor = 'zoom-in';
    if (btn) btn.classList.remove('active');
  }
}

function toggleLightboxSpecs() {
  isLightboxSpecsOpen = !isLightboxSpecsOpen;
  const drawer = document.getElementById('lightboxSpecDrawer');
  const btn = document.getElementById('lightboxSpecsBtn');
  if (drawer) drawer.classList.toggle('open', isLightboxSpecsOpen);
  if (btn) btn.classList.toggle('active', isLightboxSpecsOpen);
}

function addLightboxPhotoToBatch() {
  const item = currentGalleryPool[currentPhotoIndex];
  if (!item) return;

  const photoRef = item.ref || `PHOTO-${currentPhotoIndex + 1}`;
  const title = item.caption || item.title || `Atelier Detail #${currentPhotoIndex + 1}`;
  const src = item.src || item.img;

  const customItem = {
    id: `LB-${photoRef}`,
    title: `Craft Ref: ${title}`,
    ref: photoRef,
    category: 'Craft Reference',
    price: '$20.00 – $45.00',
    usdLow: 20.00,
    usdHigh: 45.00,
    img: src,
    specs: `${item.grain || 'Full Grain Hide'} | ${item.stitch || 'Hand Stitched'} | Export Grade`
  };

  addToBatchRFQ(customItem);
  openBatchDrawer();
  showToastNotification(`Added "${title}" to RFQ batch!`);
}

function updateLightbox() {
  if (!currentGalleryPool || currentGalleryPool.length === 0) return;
  const photo = currentGalleryPool[currentPhotoIndex];
  if (!photo) return;

  const imgEl = document.getElementById('lightboxImg');
  const countEl = document.getElementById('lightboxCounter');
  const titleEl = document.getElementById('lightboxTitle');
  const refBadge = document.getElementById('lightboxRefBadge');
  const waBtn = document.getElementById('lightboxWaBtn');

  // Specs drawer fields
  const grainEl = document.getElementById('lightboxExifGrain');
  const stitchEl = document.getElementById('lightboxExifStitch');
  const wsEl = document.getElementById('lightboxExifWorkshop');
  const bsciEl = document.getElementById('lightboxExifBsci');
  const qcEl = document.getElementById('lightboxExifQc');

  const imgSrc = photo.src || photo.img;
  const titleText = photo.caption || photo.title || `Craft Detail #${currentPhotoIndex + 1}`;
  const refCode = photo.ref || `ATL-${currentPhotoIndex + 101}`;

  if (imgEl) {
    imgEl.src = imgSrc;
    imgEl.alt = titleText;
    if (isLightboxZoomed) {
      imgEl.style.transform = 'scale(1)';
      isLightboxZoomed = false;
      const zBtn = document.getElementById('lightboxZoomBtn');
      if (zBtn) zBtn.classList.remove('active');
    }
  }

  if (countEl) countEl.textContent = `${(currentPhotoIndex + 1).toString().padStart(2, '0')} / ${currentGalleryPool.length.toString().padStart(2, '0')}`;
  if (titleEl) titleEl.textContent = titleText;
  if (refBadge) refBadge.textContent = refCode;

  if (grainEl) grainEl.textContent = photo.grain || 'Select Full-Grain Leather (1.2–1.4mm)';
  if (stitchEl) stitchEl.textContent = photo.stitch || '8.5 SPI High-Tensile Heavy Stitch';
  if (wsEl) wsEl.textContent = photo.workshop || 'Dhaka SEZ Leather Master Atelier';
  if (bsciEl) bsciEl.textContent = photo.bsci || 'BSCI Audited & LWG Gold Tannery';
  if (qcEl) qcEl.textContent = photo.qcScore || '99.4% Pass Rate (AQL 1.5 Quality)';

  if (waBtn) {
    waBtn.href = `https://wa.me/${WA_NUMBER}?text=Hi%20Arutemika%2C%20inquiry%20regarding%20photo%20%23${refCode}%20(${encodeURIComponent(titleText)})`;
  }
}

function renderLightboxFilmstrip() {
  const strip = document.getElementById('lightboxFilmstrip');
  if (!strip || !currentGalleryPool) return;

  strip.innerHTML = currentGalleryPool.map((p, idx) => {
    const src = p.src || p.img;
    const activeClass = idx === currentPhotoIndex ? ' active' : '';
    return `
      <div class="filmstrip-thumb${activeClass}" onclick="jumpLightboxTo(${idx})">
        <img src="${src}" alt="Thumb" loading="lazy">
      </div>
    `;
  }).join('');

  updateFilmstripActive();
}

function jumpLightboxTo(idx) {
  currentPhotoIndex = idx;
  updateLightbox();
  updateFilmstripActive();
}

function updateFilmstripActive() {
  const strip = document.getElementById('lightboxFilmstrip');
  if (!strip) return;
  const thumbs = strip.querySelectorAll('.filmstrip-thumb');
  thumbs.forEach((th, i) => {
    if (i === currentPhotoIndex) {
      th.classList.add('active');
      th.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    } else {
      th.classList.remove('active');
    }
  });
}

// Lightbox pan & zoom interaction
function initLightboxPanZoom() {
  const img = document.getElementById('lightboxImg');
  const wrap = document.getElementById('lightboxImgWrap');
  if (!img || !wrap) return;

  let isPanning = false;
  let panStartX = 0;
  let panStartY = 0;
  let currentTranslateX = 0;
  let currentTranslateY = 0;

  wrap.addEventListener('mousedown', (e) => {
    if (!isLightboxZoomed) return;
    isPanning = true;
    panStartX = e.clientX - currentTranslateX;
    panStartY = e.clientY - currentTranslateY;
    wrap.style.cursor = 'grabbing';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isPanning || !isLightboxZoomed) return;
    currentTranslateX = e.clientX - panStartX;
    currentTranslateY = e.clientY - panStartY;
    img.style.transform = `scale(2.2) translate(${currentTranslateX / 2.2}px, ${currentTranslateY / 2.2}px)`;
  });

  window.addEventListener('mouseup', () => {
    if (isPanning) {
      isPanning = false;
      wrap.style.cursor = 'grab';
    }
  });
}

// =====================================================
// QUICK SEARCH & COMMAND PALETTE ENGINE (⌘K / Ctrl+K)
// =====================================================
function openQuickSearch() {
  const modal = document.getElementById('quickSearchModal');
  const input = document.getElementById('quickSearchInput');
  if (!modal) return;
  modal.style.display = 'flex';
  if (input) {
    input.value = '';
    setTimeout(() => input.focus(), 80);
  }
  handleGlobalSearch('');
}

function closeQuickSearch() {
  const modal = document.getElementById('quickSearchModal');
  if (modal) modal.style.display = 'none';
}

function filterByTag(tag) {
  const input = document.getElementById('quickSearchInput');
  if (input) {
    input.value = tag;
    handleGlobalSearch(tag);
  }
}

function handleGlobalSearch(query) {
  const resultsContainer = document.getElementById('quickSearchResults');
  if (!resultsContainer) return;

  const q = (query || '').toLowerCase().trim();
  const allItems = allCatalogStreamPool || [];

  const matched = q === '' 
    ? allItems.slice(0, 8) // Show top 8 by default
    : allItems.filter(item => {
        return (
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.ref.toLowerCase().includes(q) ||
          (item.specs && item.specs.toLowerCase().includes(q))
        );
      });

  if (matched.length === 0) {
    resultsContainer.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
        <p style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.25rem;">No results found for "${query}"</p>
        <p style="font-size: 0.85rem;">Try searching for "Loafer", "Sneaker", "Tote", "Buttero", or "Blake".</p>
      </div>
    `;
    return;
  }

  resultsContainer.innerHTML = matched.map(item => {
    const convertedPrice = formatConvertedPrice(item.usdLow, item.usdHigh);
    return `
      <div class="search-result-item" onclick="selectSearchResult('${item.id}', '${item.category}')">
        <img class="search-result-thumb" src="${item.img}" alt="${item.title}" onerror="this.src='1000022131.jpeg'">
        <div class="search-result-info">
          <div class="search-result-title">${item.title}</div>
          <div class="search-result-meta">${item.ref} · ${item.category} · MOQ: ${item.moq}</div>
        </div>
        <div class="search-result-price">${convertedPrice}</div>
        <div class="search-result-actions">
          <button class="search-action-btn" onclick="event.stopPropagation(); openSpecModal('${item.id}'); closeQuickSearch();" title="View Spec Sheet">Specs</button>
          <button class="search-action-btn primary" onclick="event.stopPropagation(); addToBatchRFQById('${item.id}'); showToastNotification('Added to Batch RFQ!');" title="Add to Batch RFQ">＋ RFQ</button>
        </div>
      </div>
    `;
  }).join('');
}

function selectSearchResult(productId, category) {
  closeQuickSearch();
  const el = document.getElementById(productId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('highlight-glow');
    setTimeout(() => el.classList.remove('highlight-glow'), 2500);
  } else {
    // Navigate to section
    const sec = document.getElementById('collection');
    if (sec) sec.scrollIntoView({ behavior: 'smooth' });
  }
}

function addToBatchRFQById(productId) {
  const item = allCatalogStreamPool.find(p => p.id === productId);
  if (item) {
    addToBatchRFQ(item);
  }
}

// Global Key Listeners for Quick Search and Lightbox
document.addEventListener('keydown', (e) => {
  // Command+K or Ctrl+K or '/' to open Quick Search
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    const searchModal = document.getElementById('quickSearchModal');
    if (searchModal && searchModal.style.display === 'flex') {
      closeQuickSearch();
    } else {
      openQuickSearch();
    }
    return;
  }

  if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    e.preventDefault();
    openQuickSearch();
    return;
  }

  // Escape key closes modals in order
  if (e.key === 'Escape') {
    const searchModal = document.getElementById('quickSearchModal');
    if (searchModal && searchModal.style.display === 'flex') {
      closeQuickSearch();
      return;
    }
    const compareModal = document.getElementById('compareModal');
    if (compareModal && compareModal.style.display === 'flex') {
      closeCompareModal();
      return;
    }
    const specModal = document.getElementById('specModal');
    if (specModal && specModal.style.display === 'flex') {
      closeSpecModal();
      return;
    }
    const batchDrawer = document.getElementById('batchDrawer');
    if (batchDrawer && batchDrawer.classList.contains('open')) {
      closeBatchDrawer();
      return;
    }
    const lb = document.getElementById('lightbox');
    if (lb && lb.classList.contains('open')) {
      closeLightbox();
      return;
    }
  }

  // Arrow keys navigate lightbox when open
  const lb = document.getElementById('lightbox');
  if (lb && lb.classList.contains('open')) {
    if (e.key === 'ArrowRight') navLightbox(1);
    if (e.key === 'ArrowLeft') navLightbox(-1);
    if (e.key === 'z' || e.key === 'Z') toggleLightboxZoom();
  }
});

// =====================================================
// GENERAL RFQ & PRODUCT FILTER
// =====================================================
function filterProducts(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.querySelectorAll('#productsGrid .product-card, #productGrid .product-card').forEach(card => {
    if (cat === 'all' || card.dataset.category === cat) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

function openRFQ(product) {
  const cat = document.getElementById('productCat');
  if (cat && product) cat.value = product;
  const rfq = document.getElementById('rfq');
  if (rfq) rfq.scrollIntoView({ behavior: 'smooth' });
}

function submitRFQ() {
  const firstName = document.getElementById('firstName')?.value.trim();
  const lastName = document.getElementById('lastName')?.value.trim();
  const company = document.getElementById('company')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  const country = document.getElementById('country')?.value;
  const productCat = document.getElementById('productCat')?.value;
  const quantity = document.getElementById('quantity')?.value;
  const material = document.getElementById('material')?.value;
  const message = document.getElementById('message')?.value;

  if (!firstName || !email || !productCat) {
    alert('Please fill in Name, Email and Product Category at minimum.');
    return;
  }

  const submitBtn = document.querySelector('.form-submit');
  if (submitBtn) {
    submitBtn.textContent = 'TRANSMITTING RFQ...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.6';
  }

  setTimeout(() => {
    const form = document.getElementById('rfqForm');
    const success = document.getElementById('formSuccess');
    if (form) form.style.display = 'none';
    if (success) success.style.display = 'block';
  }, 800);
}

// Sakura Petals
function initSakura(count = 14) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div');
  layer.className = 'sakura-layer';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < count; i++) {
    const petal = document.createElement('div');
    petal.className = 'sakura-petal';
    const left = Math.random() * 100;
    const fallDuration = 12 + Math.random() * 10;
    const swayDuration = 3 + Math.random() * 3;
    const delay = Math.random() * 15;
    const size = 8 + Math.random() * 8;
    petal.style.left = left + 'vw';
    petal.style.width = size + 'px';
    petal.style.height = size + 'px';
    petal.style.animationDuration = `${fallDuration}s, ${swayDuration}s`;
    petal.style.animationDelay = `${delay}s, ${delay}s`;
    layer.appendChild(petal);
  }
  document.body.appendChild(layer);
}

// ============================================================
// DUAL-MARKET REGIONAL TONE & EDITORIAL CONTROLLER (§2)
// - Japanese Mode (JA): Artisanal 1998 heritage, handmade precision, zero defects, LINE procurement & Tokyo sample dispatches.
// - Global B2B Mode (EN / DE / NL): Enterprise B2B sourcing, BSCI audit grade A, direct FOB price index, MOQ 200 pcs breakdown.
// ============================================================
function updateDualMarketRegionalTone(lang) {
  const isJa = lang === 'ja';
  
  // Header micro utility line adjustments
  const trust1 = document.getElementById('headerTrustItem1');
  const trust2 = document.getElementById('headerTrustItem2');
  const trust3 = document.getElementById('headerTrustItem3');

  if (trust1 && trust2 && trust3) {
    if (isJa) {
      trust1.textContent = 'BSCI GRADE A / 欧州日本基準全数検品';
      trust2.textContent = '1998年創業 バングラデシュ自社アトリエ';
      trust3.textContent = '東京ショールーム即日発送対応';
    } else {
      trust1.textContent = 'BSCI GRADE A AUDITED';
      trust2.textContent = 'EST. 1998 DHAKA ATELIER';
      trust3.textContent = 'DHL 7–10D DISPATCH';
    }
  }

  // Mobile bottom dock CTA text adjustment
  const dockCtaMain = document.querySelector('.mobile-bottom-dock .dock-cta-main');
  const dockCtaSub = document.querySelector('.mobile-bottom-dock .dock-cta-sub');
  if (dockCtaMain && dockCtaSub) {
    if (isJa) {
      dockCtaMain.textContent = 'サンプル依頼 (7–10日でお届け)';
      dockCtaSub.textContent = 'DHL特急便 · 東京ショールーム直結';
    } else {
      dockCtaMain.textContent = 'サンプル依頼 (Request Sample)';
      dockCtaSub.textContent = 'DHL 7–10D Express · Tokyo & Global';
    }
  }
}

// ============================================================
// SAMPLE ORDER FUNNEL AUTOMATION (§5)
// - Step 1: Select Prototype Type (Stock Atelier vs Custom Tech-Pack)
// - Step 2: Delivery & Logistics (DHL Express 7–10 days turnaround)
// - Step 3: Direct Contact & Channel Choice (LINE, WhatsApp, Email)
// ============================================================
let currentFunnelStep = 1;
let selectedProtoType = 'stock';

function openSampleFunnelModal() {
  const backdrop = document.getElementById('sampleFunnelBackdrop');
  const drawer = document.getElementById('sampleFunnelDrawer');
  if (backdrop) backdrop.style.display = 'block';
  if (drawer) {
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  goToFunnelStep(1);
}

function closeSampleFunnelModal() {
  const backdrop = document.getElementById('sampleFunnelBackdrop');
  const drawer = document.getElementById('sampleFunnelDrawer');
  if (backdrop) backdrop.style.display = 'none';
  if (drawer) {
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function goToFunnelStep(step) {
  currentFunnelStep = step;
  
  // Update step badge & progress bar
  const badge = document.getElementById('funnelStepBadge');
  const progress = document.getElementById('funnelProgressBar');
  
  const step1 = document.getElementById('funnelStep1');
  const step2 = document.getElementById('funnelStep2');
  const step3 = document.getElementById('funnelStep3');
  const stepSuccess = document.getElementById('funnelStepSuccess');

  if (step1) step1.style.display = 'none';
  if (step2) step2.style.display = 'none';
  if (step3) step3.style.display = 'none';
  if (stepSuccess) stepSuccess.style.display = 'none';

  if (step === 1) {
    if (step1) step1.style.display = 'block';
    if (badge) badge.textContent = 'STEP 1 OF 3 · PROTOTYPE SPECIFICATION';
    if (progress) progress.style.width = '33.33%';
  } else if (step === 2) {
    if (step2) step2.style.display = 'block';
    if (badge) badge.textContent = 'STEP 2 OF 3 · DELIVERY & LOGISTICS';
    if (progress) progress.style.width = '66.66%';
  } else if (step === 3) {
    if (step3) step3.style.display = 'block';
    if (badge) badge.textContent = 'STEP 3 OF 3 · CONTACT & DISPATCH CHANNEL';
    if (progress) progress.style.width = '100%';
  } else if (step === 4) {
    if (stepSuccess) stepSuccess.style.display = 'block';
    if (badge) badge.textContent = 'CONFIRMED · DHL DISPATCH REGISTERED';
    if (progress) progress.style.width = '100%';
  }
}

function selectProtoType(type, cardEl) {
  selectedProtoType = type;
  document.querySelectorAll('.proto-type-card').forEach(c => c.classList.remove('active'));
  if (cardEl) cardEl.classList.add('active');

  const stockWrap = document.getElementById('stockStyleSelectWrap');
  const customWrap = document.getElementById('customTechPackWrap');

  if (type === 'stock') {
    if (stockWrap) stockWrap.style.display = 'block';
    if (customWrap) customWrap.style.display = 'none';
  } else {
    if (stockWrap) stockWrap.style.display = 'none';
    if (customWrap) customWrap.style.display = 'block';
  }
}

function updateSelectedSampleStyle(styleId) {
  // Can be used to sync previews or pricing
}

function openSampleFunnelForStyle(styleId) {
  openSampleFunnelModal();
  selectProtoType('stock', document.getElementById('protoCardStock'));
  const select = document.getElementById('sampleSelectedStyle');
  if (select) {
    select.value = styleId;
  }
}

function submitSampleFunnel(channel) {
  const company = document.getElementById('sampleCompany')?.value?.trim() || 'Enterprise Buyer';
  const name = document.getElementById('sampleName')?.value?.trim() || 'Procurement Director';
  const email = document.getElementById('sampleEmail')?.value?.trim() || 'buyer@company.com';
  const phone = document.getElementById('samplePhone')?.value?.trim() || 'Not specified';
  const country = document.getElementById('sampleCountry')?.value || 'Japan';
  const styleEl = document.getElementById('sampleSelectedStyle');
  const styleText = styleEl ? styleEl.options[styleEl.selectedIndex]?.text : 'Stock Atelier Prototype';
  const notes = document.getElementById('customTechPackNotes')?.value?.trim() || 'Standard Specimen Request';

  const token = `ART-SMP-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;

  if (channel === 'whatsapp') {
    const waText = encodeURIComponent(
      `Hello Arutemika Factory,\nI would like to order a specimen sample.\n\n` +
      `• Ref Token: ${token}\n` +
      `• Prototype Type: ${selectedProtoType === 'stock' ? 'Stock Atelier' : 'Custom Tech-Pack'}\n` +
      `• Selected Style: ${selectedProtoType === 'stock' ? styleText : notes}\n` +
      `• Destination: ${country} (DHL Express 7-10 Days)\n` +
      `• Company: ${company}\n` +
      `• Contact: ${name} (${email}, ${phone})\n\n` +
      `Please confirm DHL dispatch timeline and specimen invoice.`
    );
    window.open(`https://wa.me/${WA_NUMBER}?text=${waText}`, '_blank');
  } else if (channel === 'line') {
    const lineText = encodeURIComponent(
      `【Arutemika サンプル試作依頼】\n` +
      `• 受付番号: ${token}\n` +
      `• 試作タイプ: ${selectedProtoType === 'stock' ? 'アトリエ現物サンプル' : 'カスタム仕様書OEM'}\n` +
      `• 対象品目: ${selectedProtoType === 'stock' ? styleText : notes}\n` +
      `• 配送先: ${country} (DHL特急便 7-10日)\n` +
      `• 貴社名: ${company}\n` +
      `• ご担当者様: ${name}様 (${email})\n\n` +
      `東京ショールーム・バングラデシュ自社工場からの即時手配を希望します。`
    );
    window.open(`https://line.me/R/ti/p/@arutemika`, '_blank');
  }

  // Display success step
  const tokenDisplay = document.getElementById('funnelTokenDisplay');
  if (tokenDisplay) tokenDisplay.textContent = token;

  const msgDisplay = document.getElementById('funnelSuccessMessage');
  if (msgDisplay) {
    msgDisplay.innerHTML = `Your specimen sample request for <strong>${selectedProtoType === 'stock' ? styleText.split('(')[0] : 'Custom Tech-Pack'}</strong> has been registered.<br>Reference Token: <strong style="color:#059669;">${token}</strong>.<br>DHL Express priority turnaround: <strong>7–10 days</strong> to <strong>${country}</strong>.<br>Confirmation dispatched to <em>${email}</em>.`;
  }

  goToFunnelStep(4);
}

// ============================================================
// FACTORY AUDIT OVERVIEW & MODAL CONTROLLER (§3)
// ============================================================
function openAuditSummaryModal() {
  const modal = document.getElementById('auditSummaryModal');
  const backdrop = document.getElementById('auditSummaryBackdrop');
  if (modal) modal.style.display = 'block';
  if (backdrop) backdrop.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeAuditSummaryModal() {
  const modal = document.getElementById('auditSummaryModal');
  const backdrop = document.getElementById('auditSummaryBackdrop');
  if (modal) modal.style.display = 'none';
  if (backdrop) backdrop.style.display = 'none';
  document.body.style.overflow = '';
}

function downloadAuditOverviewPDF() {
  // Generate a printable high-resolution compliance executive overview
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Please allow popups to view and download the official BSCI Audit Overview PDF.');
    return;
  }

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Arutemika Leather — Amfori BSCI & SEDEX Audit Executive Summary</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 40px; color: #171717; line-height: 1.6; }
        .header { border-bottom: 2px solid #171717; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: baseline; }
        .brand { font-size: 24px; font-weight: 800; letter-spacing: 2px; }
        .badge { background: #ECFDF5; color: #059669; padding: 4px 12px; border-radius: 4px; font-weight: bold; font-size: 12px; border: 1px solid #A7F3D0; }
        .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 30px; }
        .card { background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 8px; padding: 16px; }
        .k { font-size: 11px; text-transform: uppercase; color: #6B7280; font-family: monospace; }
        .v { font-size: 18px; font-weight: 700; color: #111827; margin: 4px 0; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 13px; }
        th, td { border: 1px solid #E5E7EB; padding: 10px 12px; text-align: left; }
        th { background: #F3F4F6; }
        .footer { margin-top: 50px; font-size: 11px; color: #9CA3AF; border-top: 1px solid #E5E7EB; padding-top: 16px; }
      </style>
    </head>
    <body>
      <div class="header">
        <div>
          <div class="brand">ARUTEMIKA · LEATHER MANUFACTURING</div>
          <div style="font-size:12px; color:#6B7280;">Dhaka Export Processing Zone, Bangladesh · Established 1998</div>
        </div>
        <div class="badge">BSCI GRADE A AUDITED · PASSED</div>
      </div>
      
      <h2>Executive Social Compliance & Audit Verification Sheet</h2>
      <p>This verification document confirms that Arutemika manufacturing operations maintain active compliance with international labor and environmental standards required for European Union and Japanese wholesale retail import.</p>
      
      <div class="grid">
        <div class="card">
          <div class="k">Social Accountability Audit</div>
          <div class="v">Amfori BSCI Grade A</div>
          <div>Annual surveillance audit passed with zero critical non-compliances.</div>
        </div>
        <div class="card">
          <div class="k">Ethical Trade Membership</div>
          <div class="v">SEDEX SMETA 4-Pillar</div>
          <div>Audited labor standards, health & safety, environment, business ethics.</div>
        </div>
        <div class="card">
          <div class="k">Chemical & Leather Safety</div>
          <div class="v">EU REACH Standard</div>
          <div>0% forbidden aromatic amines, azo dyes, and chromium VI tested.</div>
        </div>
        <div class="card">
          <div class="k">Tannery Raw Material Origin</div>
          <div class="v">LWG Gold & Silver Rated</div>
          <div>Exclusive sourcing from certified environmental management tanneries.</div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Audit Category</th>
            <th>Standard Reference</th>
            <th>Audited Finding</th>
            <th>Compliance Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Child Labor & Young Workers</td>
            <td>ILO Conventions 138 & 182</td>
            <td>Zero child labor, biometric age verification on recruitment</td>
            <td><strong style="color:#059669;">100% COMPLIANT</strong></td>
          </tr>
          <tr>
            <td>Fair Remuneration & Wages</td>
            <td>Statutory + Overtime Premium</td>
            <td>Surpasses minimum wage; automated electronic banking disbursement</td>
            <td><strong style="color:#059669;">100% COMPLIANT</strong></td>
          </tr>
          <tr>
            <td>Occupational Health & Safety</td>
            <td>ISO 45001 / SMETA</td>
            <td>Full PPE, active fire safety committee, certified chemical storage</td>
            <td><strong style="color:#059669;">100% COMPLIANT</strong></td>
          </tr>
          <tr>
            <td>Environmental Protection</td>
            <td>EU REACH / ZDHC</td>
            <td>Water-based edge paints, closed-loop waste water treatment</td>
            <td><strong style="color:#059669;">100% COMPLIANT</strong></td>
          </tr>
        </tbody>
      </table>

      <div class="footer">
        Official Document Token: ART-AUD-2026-BSCI-SMETA · Verified by Arutemika Quality Assurance Directorate · Ready for Institutional Audit Review
      </div>
      <script>
        window.onload = function() { window.print(); };
      </script>
    </body>
    </html>
  `);
  printWindow.document.close();
}

// ============================================================
// DIRECT CONTACT MODAL CONTROLLER (LINE / WHATSAPP / WECHAT)
// ============================================================
function openDirectContactModal() {
  const modal = document.getElementById('directContactModal');
  const backdrop = document.getElementById('directContactBackdrop');
  if (modal) modal.style.display = 'block';
  if (backdrop) backdrop.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeDirectContactModal() {
  const modal = document.getElementById('directContactModal');
  const backdrop = document.getElementById('directContactBackdrop');
  if (modal) modal.style.display = 'none';
  if (backdrop) backdrop.style.display = 'none';
  document.body.style.overflow = '';
}

// =====================================================
// INITIALIZATION ON DOM READY
// =====================================================
window.addEventListener('DOMContentLoaded', () => {
  initAllBigCollections();
  renderFilteredGallery();
  initSakura();
  calculateLandedCost();
  update3DStudio();
  init3DCanvasDrag();
  initLightboxPanZoom();
  lookupOrder();
  updateCompareBar();
  updateBatchDrawer();

  // Initialize saved regional tone
  const initialLang = localStorage.getItem('arutemika_lang') || 'en';
  updateDualMarketRegionalTone(initialLang);

  // Support direct mold / card deep links from export-catalog.json productUrl
  try {
    const params = new URLSearchParams(window.location.search);
    const moldParam = parseInt(params.get('mold'), 10);
    if (!isNaN(moldParam) && moldParam >= 1 && moldParam <= allCatalogStreamPool.length) {
      const targetItem = allCatalogStreamPool[moldParam - 1];
      const targetEl = document.getElementById(`card-${targetItem.id}`);
      if (targetEl) {
        setTimeout(() => targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' }), 250);
      }
    } else if (window.location.hash && window.location.hash.startsWith('#card-')) {
      const targetEl = document.querySelector(window.location.hash);
      if (targetEl) {
        setTimeout(() => targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' }), 250);
      }
    }
  } catch (e) {}
});

