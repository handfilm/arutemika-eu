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
  if (typeof recalculateLandedCost === 'function') recalculateLandedCost();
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
  if (!imgEl) return;
  imgEl.classList.add('loaded');
  const wrap = imgEl.closest('.product-img-wrap, .jp-card-img-wrap, .photo-item, .batch-item-thumb');
  if (wrap) wrap.classList.add('loaded');
}
window.handleImgLoad = handleImgLoad;
// =====================================================
// MULTI-LANGUAGE ENGINE (EN, BN, JP, CN, NL, DE) · Key: aru_lang
// =====================================================
const I18N_SUPPORTED = ['en', 'bn', 'jp', 'cn', 'nl', 'de'];

const I18N_DICTIONARY = {
  en: {
    'util.b2bLabel': 'GLOBAL B2B EXPORT:',
    'nav.home': 'HOME',
    'nav.catalog': 'CATALOG',
    'nav.compliance': 'COMPLIANCE',
    'nav.factory': 'FACTORY',
    'nav.search': 'Search',
    'nav.rfq': 'RFQ / CONTACT',
    'dd.all': 'All Export Catalog',
    'dd.sig': 'Signature Leather Line',
    'dd.weekly': 'Weekly 30-Style Drops',
    'dd.duffles': 'Duffles & Crossbody',
    'dd.studio': '3D Spec Studio',
    'dd.calc': 'EU Landed Cost Calc',
    'hero.badgeExport': '● EU EXPORT READY',
    'hero.badgeAudit': 'BSCI AUDITED',
    'hero.badgeEst': 'EST. 1998 · BD',
    'hero.trust1': 'Direct Factory FOB Chittagong',
    'hero.trust2': 'BSCI Grade A & EU REACH',
    'hero.trust3': 'MOQ 200 Pcs · 0% EU Tariff (GSP+)',
    'hero.partners': 'Export Partners:',
    'hero.captionSub': '100% REAL COWHIDE',
    'catalog.eyebrow': 'Direct Factory Catalog · Verified Inventory',
    'catalog.titleHtml': 'EXPORT LEATHER <span class="accent">CATALOG</span>',
    'catalog.sub': 'Complete B2B export catalog powered by our verified Dhaka factory archive. All hides are 100% genuine full-grain or top-grain cowhide & calfskin with solid brass or YKK hardware. Click Spec or + Add to RFQ directly on any card.',
    'catalog.searchPlaceholder': 'Search mold #, cowhide, crossbody, tote...',
    'compliance.eyebrow': 'Compliance & Certifications',
    'compliance.sub': 'Full institutional compliance for European luxury brands, Japanese department stores, and global B2B retailers. All audit reports, lab tests, and export traceability documents provided upfront.',
    'factory.eyebrow': 'Independent Real Leather Exporter · Dhaka Atelier',
    'rfq.eyebrow': 'Request For Quotation',
    'rfq.sub': 'Fill in your sourcing requirements and we will respond within 24 hours with an itemized FOB Chittagong quotation. No bots, no middlemen.',
    'rfq.submit': 'SEND REQUEST — RESPONSE IN 24H →',
    'rfq.note': 'By submitting, you agree to be contacted by Arutemika regarding your sourcing request.',
    'contact.eyebrow': 'Direct B2B Desks',
    'contact.titleHtml': "LET'S TALK <span class=\"accent\">BUSINESS</span>"
  },
  bn: {
    'util.b2bLabel': 'গ্লোবাল B2B রপ্তানি:',
    'nav.home': 'হোম',
    'nav.catalog': 'ক্যাটালগ',
    'nav.compliance': 'কমপ্লায়েন্স',
    'nav.factory': 'কারখানা',
    'nav.search': 'খুঁজুন',
    'nav.rfq': 'RFQ / যোগাযোগ',
    'dd.all': 'সম্পূর্ণ রপ্তানি ক্যাটালগ',
    'dd.sig': 'সিগনেচার লেদার লাইন',
    'dd.weekly': 'সাপ্তাহিক ৩০-স্টাইল ড্রপ',
    'dd.duffles': 'ডাফেল ও ক্রসবডি',
    'dd.studio': '৩ডি স্পেক স্টুডিও',
    'dd.calc': 'EU ল্যান্ডেড কস্ট ক্যালকুলেটর',
    'hero.badgeExport': '● EU রপ্তানি প্রস্তুত',
    'hero.badgeAudit': 'BSCI অডিটেড',
    'hero.badgeEst': 'প্রতিষ্ঠিত ১৯৯৮ · BD',
    'hero.trust1': 'সরাসরি ফ্যাক্টরি FOB চট্টগ্রাম',
    'hero.trust2': 'BSCI গ্রেড A এবং EU REACH',
    'hero.trust3': 'MOQ ২০০ পিস · ০% EU শুল্ক (GSP+)',
    'hero.partners': 'রপ্তানি অংশীদার:',
    'hero.captionSub': '১০০% আসল গরুর চামড়া',
    'catalog.eyebrow': 'সরাসরি ফ্যাক্টরি ক্যাটালগ · যাচাইকৃত সংগ্রহ',
    'catalog.titleHtml': 'রপ্তানি চামড়া <span class="accent">ক্যাটালগ</span>',
    'catalog.sub': 'আমাদের ঢাকার নিজস্ব ফ্যাক্টরি আর্কাইভ থেকে ৯১টি রপ্তানি-প্রস্তুত চামড়ার পণ্য। প্রতিটি পণ্যে ১০০% আসল ফুল-গ্রেইন গরুর চামড়া ও সলিড ব্রাস / YKK হার্ডওয়্যার ব্যবহৃত হয়েছে।',
    'catalog.searchPlaceholder': 'মোল্ড #, টোট, ক্রসবডি, ব্রিফকেস খুঁজুন...',
    'compliance.eyebrow': 'কমপ্লায়েন্স ও সার্টিফিকেশন',
    'compliance.sub': 'ইউরোপীয় ব্র্যান্ড, জাপানি ডিপার্টমেন্ট স্টোর ও বৈশ্বিক B2B ক্রেতাদের জন্য সম্পূর্ণ প্রাতিষ্ঠানিক অডিট, ল্যাব টেস্ট ও ট্রেসেবিলিটি ডকুমেন্ট।',
    'factory.eyebrow': 'স্বাধীন প্রকৃত চামড়া রপ্তানিকারক · ঢাকা অ্যাটেলিয়ার',
    'rfq.eyebrow': 'কোটেশন অনুরোধ (RFQ)',
    'rfq.sub': 'আপনার পণ্যের চাহিদা জমা দিন; আমরা ২৪ ঘণ্টার মধ্যে বিস্তারিত FOB চট্টগ্রাম কোটেশন পাঠাব।',
    'rfq.submit': 'RFQ পাঠান — ২৪ ঘণ্টায় উত্তর →',
    'rfq.note': 'জমা দেওয়ার মাধ্যমে আপনি সোর্সিং সংক্রান্ত যোগাযোগের অনুমতি দিচ্ছেন।',
    'contact.eyebrow': 'সরাসরি B2B যোগাযোগ',
    'contact.titleHtml': 'ব্যবসায়িক <span class="accent">যোগাযোগ</span>'
  },
  jp: {
    'util.b2bLabel': 'グローバルB2B輸出:',
    'nav.home': 'ホーム',
    'nav.catalog': 'カタログ',
    'nav.compliance': '認証基準',
    'nav.factory': '自社工場',
    'nav.search': '検索',
    'nav.rfq': '見積 / お問合せ',
    'dd.all': '全輸出カタログ一覧',
    'dd.sig': 'シグネチャー本革ライン',
    'dd.weekly': '週次30型OEM新作',
    'dd.duffles': 'ボストン・クロスボディ',
    'dd.studio': '3D仕様スタジオ',
    'dd.calc': 'EU着地コスト試算',
    'hero.badgeExport': '● 欧州・日本輸出対応',
    'hero.badgeAudit': 'BSCI A級監査済',
    'hero.badgeEst': '1998年創業 · BD',
    'hero.trust1': 'チッタゴン港 FOB 工場直送',
    'hero.trust2': 'BSCI Grade A・EU REACH適合',
    'hero.trust3': 'MOQ 200個 · EU関税0% (GSP+)',
    'hero.partners': '主な輸出先:',
    'hero.captionSub': '100% 本革カウハイド',
    'catalog.eyebrow': 'バングラデシュ自社工場直結カタログ',
    'catalog.titleHtml': '輸出本革製品 <span class="accent">カタログ</span>',
    'catalog.sub': 'ダッカ自社工場の検品済みアーカイブ。植物タンニン鞣し牛革・ボックスカーフとYKK・真鍮金具を採用した91型を掲載。',
    'catalog.searchPlaceholder': '型番、トート、ブリーフ、本革仕様で検索...',
    'compliance.eyebrow': '国際コンプライアンス・品質認証',
    'compliance.sub': '欧州ラグジュアリーブランド・日本百貨店基準に準拠した監査レポートおよびREACH試験書類を完備。',
    'factory.eyebrow': '独立系本革製品エクスポーター · ダッカ自社工房',
    'rfq.eyebrow': 'お見積もり依頼 (RFQ)',
    'rfq.sub': 'ご希望の仕様・数量をお知らせください。24時間以内にFOBチッタゴン正式見積書をご案内します。',
    'rfq.submit': 'RFQを送信 — 24時間以内回答 →',
    'rfq.note': '送信により、お見積もりに関するArutemikaからのご連絡に同意したものとみなされます。',
    'contact.eyebrow': 'B2B直通窓口',
    'contact.titleHtml': 'ダイレクト <span class="accent">商談窓口</span>'
  },
  cn: {
    'util.b2bLabel': '全球B2B出口:',
    'nav.home': '首页',
    'nav.catalog': '产品目录',
    'nav.compliance': '合规认证',
    'nav.factory': '源头工厂',
    'nav.search': '搜索',
    'nav.rfq': '询价 / 联系',
    'dd.all': '全部出口真皮目录',
    'dd.sig': '核心真皮工艺系列',
    'dd.weekly': '每周30款ODM上新',
    'dd.duffles': '旅行包与斜挎包',
    'dd.studio': '3D定制选配中心',
    'dd.calc': '欧盟到岸成本测算',
    'hero.badgeExport': '● 欧盟出口就绪',
    'hero.badgeAudit': 'BSCI A级验厂',
    'hero.badgeEst': '创立于1998 · BD',
    'hero.trust1': '吉大港FOB工厂直供',
    'hero.trust2': 'BSCI A级与欧盟REACH认证',
    'hero.trust3': 'MOQ 200件 · 欧盟零关税 (GSP+)',
    'hero.partners': '主要出口市场:',
    'hero.captionSub': '100% 精选头层牛皮',
    'catalog.eyebrow': '达卡源头工厂直供目录',
    'catalog.titleHtml': '真皮出口 <span class="accent">产品目录</span>',
    'catalog.sub': '汇集达卡自有工厂91款已核验出口版型，采用头层植鞣牛皮/小牛皮与纯铜/YKK五金。支持直接查看规格与加入批量询价。',
    'catalog.searchPlaceholder': '搜索模具号、托特包、公文包、斜挎包...',
    'compliance.eyebrow': '国际合规与验厂资质',
    'compliance.sub': '完全满足欧盟品牌与日本百货商采购要求，提前提供BSCI验厂报告、REACH检测与原产地溯源文件。',
    'factory.eyebrow': '独立孟加拉真皮出口制造商 · 达卡工厂',
    'rfq.eyebrow': '在线提交询价 (RFQ)',
    'rfq.sub': '填写您的采购需求与目标数量，我们将在24小时内回复明细FOB吉大港报价单。',
    'rfq.submit': '发送询价单 — 24小时内回复 →',
    'rfq.note': '提交即表示同意Arutemika出口团队就您的采购需求与您联系。',
    'contact.eyebrow': 'B2B直联通道',
    'contact.titleHtml': '开启商务 <span class="accent">对接合作</span>'
  },
  nl: {
    'util.b2bLabel': 'WERELDWIJDE B2B EXPORT:',
    'nav.home': 'HOME',
    'nav.catalog': 'CATALOGUS',
    'nav.compliance': 'NORMEN',
    'nav.factory': 'FABRIEK',
    'nav.search': 'Zoeken',
    'nav.rfq': 'RFQ / CONTACT',
    'dd.all': 'Volledige Exportcatalogus',
    'dd.sig': 'Signatuur Lederlijn',
    'dd.weekly': 'Wekelijkse 30-Stijl Drops',
    'dd.duffles': 'Reistassen & Crossbody',
    'dd.studio': '3D Spec Studio',
    'dd.calc': 'EU Landed Cost Calc',
    'hero.badgeExport': '● EU EXPORT KLAAR',
    'hero.badgeAudit': 'BSCI GEAUDITEERD',
    'hero.badgeEst': 'SINDS 1998 · BD',
    'hero.trust1': 'Direct Fabriek FOB Chittagong',
    'hero.trust2': 'BSCI Grade A & EU REACH',
    'hero.trust3': 'MOQ 200 Stuks · 0% EU-Tarief',
    'hero.partners': 'Exportpartners:',
    'hero.captionSub': '100% ECHT RUNDLEER',
    'catalog.eyebrow': 'Directe Fabriekscatalogus · Geverifieerde Voorraad',
    'catalog.titleHtml': 'EXPORT LEDER <span class="accent">CATALOGUS</span>',
    'catalog.sub': 'Complete B2B-exportcatalogus vanuit onze fabriek in Dhaka. 100% echt volnerf rundleer & kalfsleer met massief messing of YKK-sluitingen.',
    'catalog.searchPlaceholder': 'Zoek malnummer, rundleer, crossbody, tote...',
    'compliance.eyebrow': 'Compliance & Certificeringen',
    'compliance.sub': 'Volledige naleving voor Europese merken en internationale groothandels, inclusief BSCI-audits, REACH-labtests en GSP+ documenten.',
    'factory.eyebrow': 'Onafhankelijke Echt Leer Exporteur · Dhaka Atelier',
    'rfq.eyebrow': 'Offerte Aanvragen (RFQ)',
    'rfq.sub': 'Deel uw wensen voor een gedetailleerde FOB Chittagong-offerte binnen 24 uur. Direct contact zonder tussenpersonen.',
    'rfq.submit': 'OFFERTE AANVRAGEN — 24U REACTIE →',
    'rfq.note': 'Door te verzenden gaat u akkoord met zakelijk contact door Arutemika.',
    'contact.eyebrow': 'Directe B2B-Kanalen',
    'contact.titleHtml': 'DIRECT <span class="accent">ZAKENDOEN</span>'
  },
  de: {
    'util.b2bLabel': 'GLOBALER B2B-EXPORT:',
    'nav.home': 'HOME',
    'nav.catalog': 'KATALOG',
    'nav.compliance': 'NORMEN',
    'nav.factory': 'WERK',
    'nav.search': 'Suchen',
    'nav.rfq': 'RFQ / KONTAKT',
    'dd.all': 'Gesamter Exportkatalog',
    'dd.sig': 'Signatur-Lederlinie',
    'dd.weekly': 'Wöchentliche 30-Stil-Drops',
    'dd.duffles': 'Reisetaschen & Crossbody',
    'dd.studio': '3D-Konfigurator',
    'dd.calc': 'EU-Importkostenrechner',
    'hero.badgeExport': '● EU-EXPORTBEREIT',
    'hero.badgeAudit': 'BSCI GEPRÜFT',
    'hero.badgeEst': 'SEIT 1998 · BD',
    'hero.trust1': 'Direkt ab Werk FOB Chittagong',
    'hero.trust2': 'BSCI Grade A & EU REACH',
    'hero.trust3': 'MOQ 200 Stk. · 0% EU-Zoll (GSP+)',
    'hero.partners': 'Exportpartner:',
    'hero.captionSub': '100% ECHTES RINDLEDER',
    'catalog.eyebrow': 'Direkter Werkskatalog · Geprüfte Modelle',
    'catalog.titleHtml': 'LEDER-EXPORT <span class="accent">KATALOG</span>',
    'catalog.sub': 'Vollständiger B2B-Exportkatalog direkt aus unserem Werk in Dhaka. 100% Vollnarben-Rind- und Kalbsleder mit Messing- oder YKK-Beschlägen.',
    'catalog.searchPlaceholder': 'Suche nach Modellnr., Leder, Crossbody, Tote...',
    'compliance.eyebrow': 'Compliance & Zertifizierungen',
    'compliance.sub': 'Vollständige Nachweise für europäische Marken und Großhändler: Amfori BSCI Grade A, SEDEX SMETA, EU REACH und GSP+ Ursprungszeugnisse.',
    'factory.eyebrow': 'Unabhängiger Echtleder-Exporteur · Werk Dhaka',
    'rfq.eyebrow': 'Angebotsanfrage (RFQ)',
    'rfq.sub': 'Senden Sie Ihre Anforderungen für ein detailliertes FOB-Chittagong-Angebot innerhalb von 24 Stunden direkt ab Werk.',
    'rfq.submit': 'ANFRAGE SENDEN — ANTWORT IN 24H →',
    'rfq.note': 'Mit dem Absenden stimmen Sie der Kontaktaufnahme durch Arutemika zu.',
    'contact.eyebrow': 'Direkter B2B-Kontakt',
    'contact.titleHtml': 'DIREKTER <span class="accent">WERKSKONTAKT</span>'
  }
};

function normalizeLang(raw) {
  const code = String(raw || 'en').toLowerCase().trim();
  if (code === 'ja') return 'jp';
  if (code === 'zh' || code === 'zh-cn') return 'cn';
  if (I18N_SUPPORTED.includes(code)) return code;
  return 'en';
}

function getStoredLang() {
  try {
    const direct = localStorage.getItem('aru_lang');
    if (direct) return normalizeLang(direct);
  } catch (e) {}
  return 'en';
}

function applyTranslations(lang) {
  const dict = I18N_DICTIONARY[lang] || I18N_DICTIONARY.en;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key]) {
      if (key.endsWith('Html')) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key && dict[key]) {
      el.setAttribute('placeholder', dict[key]);
    }
  });
}

function setLang(lang, triggerEl) {
  const canonical = normalizeLang(lang);
  const bodyClasses = [`lang-${canonical}`];
  if (canonical === 'jp') bodyClasses.push('lang-ja');
  if (canonical === 'cn') bodyClasses.push('lang-zh');

  document.body.className = bodyClasses.join(' ');
  document.documentElement.lang = canonical === 'jp' ? 'ja' : canonical === 'cn' ? 'zh-CN' : canonical;

  const badgeCode = document.getElementById('langDropdownCode');
  if (badgeCode) badgeCode.textContent = canonical.toUpperCase();

  document.querySelectorAll('[data-lang-code]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.langCode === canonical);
  });

  if (triggerEl && triggerEl.closest('.lang-dropdown')) {
    closeLangDropdown();
  }

  try {
    localStorage.setItem('aru_lang', canonical);
  } catch (e) {}

  applyTranslations(canonical);
  updateDualMarketRegionalTone(canonical);
}

function toggleLangDropdown(e) {
  if (e) e.stopPropagation();
  const dd = document.getElementById('langDropdown');
  const btn = document.getElementById('langDropdownBtn');
  if (!dd) return;
  closeCatalogDropdown();
  const isOpen = dd.classList.toggle('open');
  if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

function closeLangDropdown() {
  const dd = document.getElementById('langDropdown');
  const btn = document.getElementById('langDropdownBtn');
  if (dd) dd.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

// Initialize saved language (defaults strictly to EN)
try {
  setLang(getStoredLang());
} catch (e) {}

// MOBILE NAV & CATALOG DROPDOWN
function toggleMobileNav() {
  const mNav = document.getElementById('mobileNav');
  if (mNav) mNav.classList.toggle('open');
}

function toggleCatalogDropdown(e) {
  if (e) e.stopPropagation();
  const dd = document.getElementById('catalogDropdown');
  const btn = document.getElementById('catalogDropdownBtn');
  if (!dd) return;
  closeLangDropdown();
  const isOpen = dd.classList.toggle('open');
  if (btn) btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

function closeCatalogDropdown() {
  const dd = document.getElementById('catalogDropdown');
  const btn = document.getElementById('catalogDropdownBtn');
  if (dd) dd.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

document.addEventListener('click', (e) => {
  const dd = document.getElementById('catalogDropdown');
  if (dd && dd.classList.contains('open') && !dd.contains(e.target)) {
    closeCatalogDropdown();
  }
  const langDd = document.getElementById('langDropdown');
  if (langDd && langDd.classList.contains('open') && !langDd.contains(e.target)) {
    closeLangDropdown();
  }
});

// Ensure reveal elements are visible immediately without scroll-blocking gates
document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));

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

// Helper to build a clean, brutalist-dark, directly clickable product card (Zero hidden hover overlay)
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
  const refDisplay = item.ref || item.id;
  const titleDisplay = item.title || 'Genuine Leather Style';
  const categoryDisplay = item.category || 'Leather Goods';
  const sanitizedTitle = titleDisplay.replace(/'/g, "\\'").replace(/"/g, '&quot;');
  const isCompared = typeof selectedCompareStyles !== 'undefined' && selectedCompareStyles.some(s => s.id === item.id);

  return `
    <article class="product-card" data-category="${categoryDisplay}" id="card-${item.id}">
      <div class="product-img-wrap">
        <img src="${item.img}" alt="${titleDisplay}" loading="lazy" decoding="async" onload="handleImgLoad(this)" onerror="this.onerror=null;this.src='1000022131.jpeg';handleImgLoad(this);">
      </div>
      <div class="aru-card-badges">
        <span class="aru-mold-badge">${refDisplay} · ${badgeLabel}</span>
        <span class="aru-dept-badge">${categoryDisplay}</span>
      </div>
      <div class="product-card-body">
        <h4 class="aru-card-title" title="${titleDisplay}">${titleDisplay}</h4>
        <p class="aru-card-spec">${fullSpecsStr}</p>
        <div class="aru-card-meta-row">
          <span class="aru-price" data-usd-base="${usdBase}" data-usd-high="${usdHigh}">${formattedPriceStr} FOB</span>
          <span class="aru-moq">MOQ ${moqDisplay}</span>
        </div>
        <div class="aru-card-actions" style="grid-template-columns: 1fr auto auto auto;">
          <button type="button" class="aru-btn-rfq" id="rfqBtn-${item.id}" onclick="addToBatchRFQ('${item.id}', '${sanitizedTitle}', '${item.price}')" title="Add to Batch RFQ">
            + Add to RFQ
          </button>
          <button type="button" class="aru-btn-spec" onclick="openSpecModal('${item.id}')" title="Technical Specs Sheet">
            Specs
          </button>
          <button type="button" class="aru-btn-3d" onclick="open3DCustomizer('${item.id}')" title="Configure in 3D Studio">
            3D
          </button>
          <button type="button" class="aru-btn-spec ${isCompared ? 'active' : ''}" id="cmpBtn-${item.id}" onclick="toggleStyleCompare('${item.id}')" title="Compare side-by-side">
            ${isCompared ? '✓' : '⚖️'}
          </button>
        </div>
      </div>
    </article>
  `;
}

function toggleCardHover() {
  // No-op: cards are 100% crisp and interactive on first load without double-click reveals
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
  loadMoreInfiniteStyles(12);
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
  }
}

function closeBatchDrawer() {
  const drawer = document.getElementById('batchDrawer');
  const backdrop = document.getElementById('batchDrawerBackdrop');
  if (drawer) drawer.classList.remove('open');
  if (backdrop) backdrop.classList.remove('open');
}

function addToBatchRFQ(idOrObj, title, price, customImg = null) {
  let id = idOrObj;
  let itemTitle = title;
  let itemPrice = price;
  let itemImg = customImg;

  if (typeof idOrObj === 'object' && idOrObj !== null) {
    id = idOrObj.id || idOrObj.ref || `ITEM-${Date.now()}`;
    itemTitle = idOrObj.title || idOrObj.name || 'Genuine Leather Style';
    itemPrice = idOrObj.price || (idOrObj.usdLow ? `$${idOrObj.usdLow}` : '$25.00');
    itemImg = idOrObj.img || customImg;
  }

  itemTitle = String(itemTitle || id || 'Genuine Leather Style');

  // Find full item from catalog pool or export-catalog.json items if available
  const baseId = String(id).replace(/-STREAM-\d+$/, '');
  const jsonPool = Array.isArray(window.arutemikaCatalogItems) ? window.arutemikaCatalogItems : [];
  const catItem = allCatalogStreamPool.find(p => p.id === id || p.id === baseId);
  const jsonItem = !catItem ? jsonPool.find(p => (p.id || p.moldNumber) === id || (p.id || p.moldNumber) === baseId) : null;
  const resolvedJsonImg = jsonItem && (jsonItem.imageUrl || jsonItem.image)
    ? String(jsonItem.imageUrl || jsonItem.image).replace(/^https:\/\/(?:www\.)?arutemika\.com\//i, '').replace(/^\//, '')
    : null;
  const imgSrc = itemImg || (catItem ? catItem.img : resolvedJsonImg || '1000022131.jpeg');

  // Parse numeric USD price
  let numericUsd = 25.00;
  const resolvedPrice = itemPrice || (catItem ? catItem.price : (jsonItem ? jsonItem.fobPriceRange : '$25.00'));
  if (resolvedPrice) {
    const m = String(resolvedPrice).match(/[\d.]+/g);
    if (m) numericUsd = parseFloat(m[0]);
  }

  const existingIndex = selectedBatchRFQ.findIndex(item => item.id === id);
  if (existingIndex === -1) {
    selectedBatchRFQ.push({
      id,
      title: itemTitle,
      price: resolvedPrice,
      numericUsd,
      img: imgSrc,
      qty: 200,
      category: catItem ? catItem.category : 'B2B Style'
    });
    showToastNotification(`✓ Added "${itemTitle.length > 25 ? itemTitle.substring(0, 22) + '...' : itemTitle}" to Batch RFQ`);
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
  const link = document.createElement('a');
  link.href = `https://wa.me/${WA_NUMBER}?text=${msg}`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function copyBatchToWeChat() {
  if (selectedBatchRFQ.length === 0) return;
  const itemsText = selectedBatchRFQ.map((item, idx) => `${idx + 1}. 【${item.id}】${item.title} - 采购量: ${item.qty}件`).join('\n');
  const clipboardText = `您好，我想咨询以下孟加拉工厂真皮款式报价与打样：\n${itemsText}\n请确认FOB报价与样板交期。微信号: ${WECHAT_ID}`;
  
  navigator.clipboard.writeText(clipboardText).then(() => {
    showToastNotification('✅ 已复制采购清单！请在微信中粘贴发送');
  }).catch(() => {
    showToastNotification('⚠️ 无法自动复制，请添加微信咨询: ' + WECHAT_ID);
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

function openWeChatModal() {
  showWeChatModal();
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
      showToastNotification(`WeChat ID copied: ${WECHAT_ID}`);
    }
  }).catch(() => {
    showToastNotification(`WeChat ID: ${WECHAT_ID}`);
  });
}

// =====================================================
// FOOTWEAR ATELIER TABS
// =====================================================
function switchFootwearTab(tabKey, btn) {
  document.querySelectorAll('.fw-pill-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const paneMap = {
    sneakers: 'fwTabSneakers',
    loafers: 'fwTabLoafers',
    construction: 'fwTabConstruction'
  };
  document.querySelectorAll('.footwear-tab-pane').forEach(p => p.classList.remove('active'));
  const targetPane = document.getElementById(paneMap[tabKey] || 'fwTabSneakers');
  if (targetPane) targetPane.classList.add('active');
}

// =====================================================
// 6. 3D STUDIO CUSTOMIZER ENGINE
// =====================================================
let customizerState = {
  model: 'sneaker-minimal',
  leather: 'calfskin',
  colorHex: '#80461b',
  colorName: 'Cognac Tan',
  sole: 'cupsole',
  hardware: 'gold',
  branding: 'blind',
  wireframe: false,
  angle: 35
};

const modelModifiers = {
  'sneaker-minimal': { label: 'Sneaker — Minimal Low-Top', base: 24.50, unit: 'pair', moq: '200 pairs' },
  'sneaker-court': { label: 'Sneaker — Retro Court Trainer', base: 26.00, unit: 'pair', moq: '200 pairs' },
  'loafer-penny': { label: 'Loafer — Heritage Penny', base: 28.00, unit: 'pair', moq: '200 pairs' },
  'loafer-horsebit': { label: 'Loafer — Sovereign Horsebit', base: 30.00, unit: 'pair', moq: '200 pairs' },
  'laptop-bag': { label: 'Briefcase — Executive 16" Laptop', base: 34.00, unit: 'pc', moq: '200 pcs' },
  'tote-bag': { label: 'Tote — Architectural Full-Grain', base: 29.00, unit: 'pc', moq: '200 pcs' }
};

const leatherPriceModifiers = {
  'calfskin': { name: "French Full-Grain Box Calf", add: 0 },
  'vegtan': { name: "Italian Vegetable-Tanned Cowhide", add: 2.50 },
  'suede': { name: "Silk Suede / Velvety Roughout", add: -0.80 },
  'pebble': { name: "Pebbled Grain Scratch-Resistant Leather", add: 1.50 },
  'pullup': { name: "Vintage Pull-Up Waxed Leather", add: 2.00 },
  'pu': { name: "Eco Microfiber Vegan Leather", add: -4.50 },
  'box-calf': { name: "French Full-Grain Box Calf", add: 0 },
  'pebble-grain': { name: "Italian Pebble Grain Cowhide", add: 1.50 },
  'suede-nubuck': { name: "Waterproof Velvet Suede", add: -0.80 },
  'buttero-cognac': { name: "Vegetable-Tanned Buttero Cognac", add: 3.20 }
};

const solePriceModifiers = {
  'cupsole': { name: "Margom Stitched Cupsole", add: 0 },
  'leather': { name: "Channeled Leather Sole", add: 2.80 },
  'lug': { name: "Commando Lug Outsole", add: 3.50 },
  'gum': { name: "Vintage Gum Sole", add: 0.50 },
  'margom-white': { name: "Margom Stitched White Cupsole", add: 0 },
  'margom-gum': { name: "Honey Gum Vulcanized Cupsole", add: 0.50 },
  'blake-leather': { name: "Blake Channeled Leather Sole", add: 2.80 },
  'vibram-lug': { name: "Vibram Commando Lug Outsole", add: 3.50 }
};

const hardwareModifiers = {
  'gold': { name: "Solid Polished Brass (Gold)", add: 0 },
  'silver': { name: "Polished Nickel (Silver)", add: 0.20 },
  'gunmetal': { name: "Matte Gunmetal", add: 0.30 },
  'antique': { name: "Antique Bronze", add: 0.40 },
  'brass': { name: "Solid Polished Brass", add: 0 }
};

const brandingModifiers = {
  'blind': { name: "Blind Deep Debossing", add: 0 },
  'goldfoil': { name: "24k Gold Hot Stamp", add: 0.25 },
  'silverfoil': { name: "Silver Foil Stamping", add: 0.25 },
  'metalbadge': { name: "Custom Cast Metal Badge", add: 0.85 }
};

function selectCustomModel(modelKey, btn) {
  customizerState.model = modelKey;
  document.querySelectorAll('.model-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  update3DStudio();
}

function onCustomizerMaterialChange(val) {
  customizerState.leather = val;
  update3DStudio();
}

function selectColor(hex, name, el) {
  customizerState.colorHex = hex;
  customizerState.colorName = name;
  document.querySelectorAll('.swatch-btn').forEach(b => b.classList.remove('active'));
  if (el) el.classList.add('active');
  const label = document.getElementById('selectedColorName');
  if (label) label.innerHTML = `Selected: <strong>${name}</strong>`;
  update3DStudio();
}

function selectSole(soleKey, btn) {
  customizerState.sole = soleKey;
  document.querySelectorAll('.sole-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  update3DStudio();
}

function onCustomizerHardwareChange(val) {
  customizerState.hardware = val;
  update3DStudio();
}

function onCustomizerBrandingChange(val) {
  customizerState.branding = val;
  update3DStudio();
}

function reset3DView() {
  customizerState.angle = 35;
  customizerState.wireframe = false;
  const slider = document.getElementById('orbitSlider');
  if (slider) slider.value = 35;
  const wfBtn = document.getElementById('wireframeToggleBtn');
  if (wfBtn) wfBtn.classList.remove('active');
  document.querySelectorAll('.stage-preset-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.angle === '35');
  });
  update3DStudio();
}

function toggleWireframe() {
  customizerState.wireframe = !customizerState.wireframe;
  const wfBtn = document.getElementById('wireframeToggleBtn');
  if (wfBtn) wfBtn.classList.toggle('active', customizerState.wireframe);
  render3DCanvas();
}

function set3DAnglePreset(angle, btn) {
  customizerState.angle = parseInt(angle, 10) || 0;
  document.querySelectorAll('.stage-preset-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const slider = document.getElementById('orbitSlider');
  if (slider) slider.value = customizerState.angle;
  update3DStudio();
}

function onOrbitSliderChange(val) {
  customizerState.angle = parseInt(val, 10) || 0;
  update3DStudio();
}

function setCameraPreset(preset, btn) {
  const presetAngles = {
    'profile': 0,
    'isometric': 35,
    'quarter': 65,
    'heel': 145,
    'sole': 270
  };
  const targetAngle = presetAngles[preset] !== undefined ? presetAngles[preset] : 35;
  set3DAnglePreset(targetAngle, btn);
}

function addCustomConfigToBatchRFQ() {
  const mMod = modelModifiers[customizerState.model] || modelModifiers['sneaker-minimal'];
  const lMod = leatherPriceModifiers[customizerState.leather] || { name: 'French Box Calf', add: 0 };
  const sMod = solePriceModifiers[customizerState.sole] || { name: 'Margom Cupsole', add: 0 };
  const hMod = hardwareModifiers[customizerState.hardware] || { name: 'Solid Brass', add: 0 };
  const bMod = brandingModifiers[customizerState.branding] || { name: 'Blind Debossing', add: 0 };

  const totalFobLow = Math.max(12, mMod.base + lMod.add + sMod.add + hMod.add + bMod.add).toFixed(2);
  const totalFobHigh = (parseFloat(totalFobLow) * 1.15).toFixed(2);

  const customItem = {
    id: `CUSTOM-3D-${Date.now()}`,
    title: `3D Atelier: ${mMod.label} (${customizerState.colorName})`,
    ref: `3D-STUDIO-${Math.floor(1000 + Math.random() * 9000)}`,
    category: mMod.unit === 'pc' ? 'Bags' : 'Footwear',
    price: `$${totalFobLow} – $${totalFobHigh}`,
    usdLow: parseFloat(totalFobLow),
    usdHigh: parseFloat(totalFobHigh),
    img: 'images/gallery/1787550810891.jpg',
    specs: `${lMod.name} · ${customizerState.colorName} · ${sMod.name} · ${hMod.name} · ${bMod.name}`
  };

  addToBatchRFQ(customItem);
  toggleBatchDrawer();
}

function downloadTechPackSummary() {
  const mMod = modelModifiers[customizerState.model] || modelModifiers['sneaker-minimal'];
  const lMod = leatherPriceModifiers[customizerState.leather] || { name: 'French Box Calf', add: 0 };
  const sMod = solePriceModifiers[customizerState.sole] || { name: 'Margom Cupsole', add: 0 };
  const hMod = hardwareModifiers[customizerState.hardware] || { name: 'Solid Brass', add: 0 };
  const bMod = brandingModifiers[customizerState.branding] || { name: 'Blind Debossing', add: 0 };

  const totalFobLow = Math.max(12, mMod.base + lMod.add + sMod.add + hMod.add + bMod.add).toFixed(2);
  const totalFobHigh = (parseFloat(totalFobLow) * 1.15).toFixed(2);

  const techPackText = `=====================================================
ARUTEMIKA LEATHER ATELIER — PRE-PRODUCTION TECH SPEC
Generated via 3D Digital Atelier Customizer Studio
Timestamp: ${new Date().toISOString()}
=====================================================

1. PRODUCT CLASSIFICATION
   Model: ${mMod.label}
   Internal Ref Code: ARU-3D-${Date.now().toString().slice(-6)}
   Origin: Arutemika Craft Atelier (Dhaka Hub, Bangladesh)
   Export Port: Chittagong Sea Port / DAC Air Cargo

2. MATERIAL & COMPONENT SPECIFICATIONS
   • Primary Leather: ${lMod.name} (1.3–1.6mm full-grain grade)
   • Colorway: ${customizerState.colorName} (${customizerState.colorHex})
   • Bottom / Sole: ${sMod.name}
   • Hardware Finish: ${hMod.name}
   • Brand Stamping: ${bMod.name}
   • Stitches per Inch: 8–9 SPI High-Density Bonded Thread

3. COMMERCIAL PRICING & VOLUME TIERS (FOB Chittagong)
   • 200 – 500 ${mMod.unit}s: $${totalFobHigh} / ${mMod.unit}
   • 1,000+ ${mMod.unit}s: $${totalFobLow} / ${mMod.unit}
   • Sample Lead Time: 7–10 Business Days via DHL Express
   • Bulk Lead Time: 30–45 Days

4. COMPLIANCE & EXPORT BENEFIT
   • EU Preferential Tariff: 0% GSP+ Exemption
   • Japan GSP: 0% Duty with Form A Certificate of Origin
   • Certifications: LWG-Rated Tannery, BSCI Grade A Audited

For technical pattern submission or CAD specs, email:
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
  const mMod = modelModifiers[customizerState.model] || modelModifiers['sneaker-minimal'];
  const lMod = leatherPriceModifiers[customizerState.leather] || { name: 'French Box Calf', add: 0 };
  const sMod = solePriceModifiers[customizerState.sole] || { name: 'Margom Cupsole', add: 0 };
  const hMod = hardwareModifiers[customizerState.hardware] || { name: 'Solid Brass', add: 0 };
  const bMod = brandingModifiers[customizerState.branding] || { name: 'Blind Debossing', add: 0 };

  openRFQ(mMod.unit === 'pc' ? 'Multiple' : 'Footwear');
  const msg = document.getElementById('message');
  if (msg) {
    msg.value = `Hi Arutemika Engineering Team,\n\nI configured this model in your 3D Digital Studio:\n- Model: ${mMod.label}\n- Leather: ${lMod.name} (${customizerState.colorName})\n- Sole / Construction: ${sMod.name}\n- Hardware: ${hMod.name}\n- Branding: ${bMod.name}\n\nPlease prepare CAD specs, sample timeline, and quotation for 500 units FOB Chittagong.`;
  }
}

function update3DStudio() {
  const mMod = modelModifiers[customizerState.model] || modelModifiers['sneaker-minimal'];
  const lMod = leatherPriceModifiers[customizerState.leather] || { name: 'French Box Calf', add: 0 };
  const sMod = solePriceModifiers[customizerState.sole] || { name: 'Margom Cupsole', add: 0 };
  const hMod = hardwareModifiers[customizerState.hardware] || { name: 'Solid Brass', add: 0 };
  const bMod = brandingModifiers[customizerState.branding] || { name: 'Blind Debossing', add: 0 };

  const totalFobLow = Math.max(12, mMod.base + lMod.add + sMod.add + hMod.add + bMod.add);
  const priceEl = document.getElementById('calcPriceDisplay');
  if (priceEl) {
    priceEl.innerHTML = `${formatConvertedPrice(totalFobLow)} <span class="summary-unit">/ ${mMod.unit}</span>`;
  }

  const moqEl = document.getElementById('calcMoqDisplay');
  if (moqEl) moqEl.textContent = mMod.moq;

  const badgeEl = document.getElementById('currentModelBadge');
  if (badgeEl) badgeEl.textContent = mMod.label;

  const degEl = document.getElementById('orbitDegText');
  if (degEl) degEl.textContent = `${customizerState.angle}°`;

  render3DCanvas();
}

// Touch and Mouse direct drag on 3D Studio Canvas
let is3DDragging = false;
let dragStartX = 0;
let dragStartAngle = 0;

function init3DCanvasDrag() {
  const canvas = document.getElementById('customizerCanvas');
  if (!canvas) return;
  canvas.style.cursor = 'grab';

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
      const c = document.getElementById('customizerCanvas');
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
  const canvas = document.getElementById('customizerCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  // Dark industrial stage gradient
  const grad = ctx.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w / 1.4);
  grad.addColorStop(0, '#1e1e1e');
  grad.addColorStop(1, '#0e0e0e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Shadow under product
  ctx.beginPath();
  ctx.ellipse(w / 2, h * 0.78, w * 0.34, 14, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.fill();

  ctx.save();
  ctx.translate(w / 2, h / 2);
  const rad = (customizerState.angle * Math.PI) / 180;
  const scaleX = 0.72 + Math.abs(Math.cos(rad)) * 0.28;
  ctx.scale(scaleX, 1);
  ctx.rotate(Math.sin(rad) * 0.06);

  const upperColor = customizerState.colorHex || '#80461b';
  let hwColor = '#D4AF37';
  if (customizerState.hardware === 'silver') hwColor = '#E0E1DD';
  if (customizerState.hardware === 'gunmetal') hwColor = '#2B2D42';
  if (customizerState.hardware === 'antique') hwColor = '#8B6914';

  const isBag = customizerState.model === 'laptop-bag' || customizerState.model === 'tote-bag';

  if (isBag) {
    const bw = customizerState.model === 'tote-bag' ? w * 0.42 : w * 0.56;
    const bh = customizerState.model === 'tote-bag' ? h * 0.48 : h * 0.40;

    // Rolled handles
    ctx.beginPath();
    ctx.arc(0, -bh / 2, bw * 0.22, Math.PI, 0);
    ctx.lineWidth = 10;
    ctx.strokeStyle = upperColor;
    ctx.stroke();

    // Bag body
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 14);
    } else {
      ctx.rect(-bw / 2, -bh / 2, bw, bh);
    }
    ctx.fillStyle = upperColor;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(0,0,0,0.22)';
    ctx.stroke();

    if (customizerState.model === 'laptop-bag') {
      // Flap & hardware clasp
      ctx.beginPath();
      ctx.moveTo(-bw / 2, -bh / 2 + 12);
      ctx.lineTo(bw / 2, -bh / 2 + 12);
      ctx.lineTo(bw / 2, bh * 0.06);
      ctx.lineTo(-bw / 2, bh * 0.06);
      ctx.closePath();
      ctx.fillStyle = 'rgba(0,0,0,0.08)';
      ctx.fill();

      ctx.fillStyle = hwColor;
      ctx.fillRect(-14, bh * 0.02, 28, 16);
    }

    if (customizerState.wireframe) {
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(-bw / 2 + 10, -bh / 2 + 10, bw - 20, bh - 20);
      ctx.setLineDash([]);
    }
  } else {
    // Sole color
    let soleColor = '#FDFDFD';
    if (customizerState.sole === 'gum') soleColor = '#D4A373';
    if (customizerState.sole === 'leather') soleColor = '#7F4F24';
    if (customizerState.sole === 'lug') soleColor = '#1F2421';

    // Draw Outsole
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(-w * 0.32, h * 0.12, w * 0.64, h * 0.12, [4, 4, 18, 18]);
    } else {
      ctx.rect(-w * 0.32, h * 0.12, w * 0.64, h * 0.12);
    }
    ctx.fillStyle = soleColor;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#C9C2BC';
    ctx.stroke();

    // Stitch lines on sole
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    ctx.moveTo(-w * 0.30, h * 0.15);
    ctx.lineTo(w * 0.30, h * 0.15);
    ctx.strokeStyle = customizerState.wireframe ? '#BE1E2D' : '#999999';
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw Shoe Upper
    ctx.beginPath();
    ctx.moveTo(-w * 0.30, h * 0.12);
    ctx.bezierCurveTo(-w * 0.32, -h * 0.08, -w * 0.15, -h * 0.28, w * 0.05, -h * 0.22);
    ctx.bezierCurveTo(w * 0.20, -h * 0.18, w * 0.34, -h * 0.02, w * 0.31, h * 0.12);
    ctx.closePath();
    ctx.fillStyle = upperColor;
    ctx.fill();

    // Leather overlay panels & stitches
    ctx.beginPath();
    ctx.moveTo(-w * 0.15, h * 0.12);
    ctx.bezierCurveTo(-w * 0.18, -h * 0.15, -w * 0.05, -h * 0.22, w * 0.10, -h * 0.18);
    ctx.lineWidth = customizerState.wireframe ? 3 : 2;
    if (customizerState.wireframe) ctx.setLineDash([5, 4]);
    ctx.strokeStyle = customizerState.wireframe ? '#FFFFFF' : 'rgba(255, 255, 255, 0.42)';
    ctx.stroke();
    ctx.setLineDash([]);

    // Hardware eyelets / horsebit
    if (customizerState.model === 'loafer-horsebit') {
      ctx.fillStyle = hwColor;
      ctx.fillRect(-w * 0.04, -h * 0.09, 36, 8);
    } else {
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.arc(-w * 0.05 + i * 20, -h * 0.14 + i * 10, 4, 0, Math.PI * 2);
        ctx.fillStyle = hwColor;
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        ctx.stroke();
      }
    }
  }

  ctx.restore();
}

function findCatalogItemById(productId) {
  const resolvedId = specIdAliases[productId] || productId;
  const baseId = String(resolvedId || '').replace(/-STREAM-\d+$/, '');
  const streamMatch = allCatalogStreamPool.find(p => p.id === baseId || p.id === resolvedId);
  if (streamMatch) return streamMatch;

  const jsonPool = Array.isArray(window.arutemikaCatalogItems) ? window.arutemikaCatalogItems : [];
  const jsonMatch = jsonPool.find(p => (p.id || p.moldNumber) === resolvedId || (p.id || p.moldNumber) === baseId);
  if (jsonMatch) {
    const rawImg = jsonMatch.imageUrl || jsonMatch.image || '';
    const imgPath = rawImg ? rawImg.replace(/^https:\/\/(?:www\.)?arutemika\.com\//i, '').replace(/^\//, '') : '1000022131.jpeg';
    return {
      id: jsonMatch.id || jsonMatch.moldNumber,
      title: jsonMatch.title || 'Arutemika Genuine Leather Specimen',
      category: jsonMatch.subcategory || jsonMatch.category || 'Leather Goods',
      ref: jsonMatch.moldNumber || jsonMatch.id,
      img: imgPath,
      price: jsonMatch.fobPriceRange || '$25.00 – $35.00',
      moq: jsonMatch.moq || '200 pcs',
      specs: jsonMatch.leatherSpec || 'Full-Grain Genuine Cowhide · BSCI Audited & EU REACH'
    };
  }
  return bigCollectionsData.sneakers[0];
}

function open3DCustomizer(productId) {
  const item = findCatalogItemById(productId);
  if (item) {
    const cat = (item.category || '').toLowerCase();
    if (cat.includes('tote') || cat.includes('handbag') || cat.includes('bucket')) {
      selectCustomModel('tote-bag', document.querySelector(".model-btn[onclick*='tote-bag']"));
    } else if (cat.includes('brief') || cat.includes('messenger') || cat.includes('bag') || cat.includes('crossbody') || cat.includes('backpack')) {
      selectCustomModel('laptop-bag', document.querySelector(".model-btn[onclick*='laptop-bag']"));
    }
  }
  const studioSec = document.getElementById('customizer');
  if (studioSec) {
    studioSec.scrollIntoView({ behavior: 'smooth' });
    update3DStudio();
  }
}

// =====================================================
// 7. SPEC SHEET MODAL ENGINE
// =====================================================
const specIdAliases = {
  'tote-bag': 'ARU-TOT-03',
  'wallet-bifold': 'ARU-WLT-04',
  'laptop-bag': 'BRF-01',
  'file-bag': 'BRF-08'
};

function openSpecModal(productId) {
  const item = findCatalogItemById(productId);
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
  if (catEl) catEl.textContent = (item.category || 'Leather Goods').toUpperCase();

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
const costMatrixData = {
  sneakers: { baseFob: 25.00, cbmPer100: 0.45, airCostPerUnit: 7.50 },
  loafers: { baseFob: 28.50, cbmPer100: 0.42, airCostPerUnit: 7.00 },
  'laptop-bag': { baseFob: 34.00, cbmPer100: 0.85, airCostPerUnit: 9.20 },
  'tote-bag': { baseFob: 27.50, cbmPer100: 0.65, airCostPerUnit: 6.80 },
  briefcase: { baseFob: 38.00, cbmPer100: 0.85, airCostPerUnit: 9.50 },
  wallets: { baseFob: 7.50, cbmPer100: 0.08, airCostPerUnit: 1.20 }
};

const portTransitMap = {
  rotterdam: '20–22 Ocean Days to Rotterdam',
  hamburg: '22–24 Ocean Days to Hamburg',
  felixstowe: '21–23 Ocean Days to Felixstowe',
  valencia: '18–20 Ocean Days to Valencia',
  antwerp: '20–22 Ocean Days to Antwerp',
  air: '5–7 Days Air Express (DHL)'
};

function recalculateLandedCost() {
  const productType = document.getElementById('calcProductType')?.value || 'sneakers';
  const qty = parseInt(document.getElementById('calcQuantity')?.value, 10) || 500;
  const port = document.getElementById('calcPort')?.value || 'rotterdam';
  const grade = document.getElementById('calcMaterialGrade')?.value || 'fullgrain';

  const data = costMatrixData[productType] || costMatrixData.sneakers;

  let gradeMultiplier = 1.0;
  if (grade === 'fullgrain') gradeMultiplier = 1.12;
  if (grade === 'vegtan') gradeMultiplier = 1.20;

  let volumeDiscount = 0;
  if (qty >= 1000) volumeDiscount = 0.05;
  if (qty >= 2500) volumeDiscount = 0.09;
  if (qty >= 5000) volumeDiscount = 0.12;

  const unitFobUsd = data.baseFob * gradeMultiplier * (1 - volumeDiscount);
  const unitFreightEur = port === 'air' ? data.airCostPerUnit * 0.92 : (qty >= 2500 ? 0.95 : 1.20);
  const unitHandlingEur = 0.45;
  const landedUnitEur = unitFobUsd * 0.92 + unitFreightEur + unitHandlingEur;

  const totalCbm = ((data.cbmPer100 * qty) / 100).toFixed(1);
  const masterCartons = Math.ceil(qty / 20);

  const landedEl = document.getElementById('landedUnitCostEUR');
  const fobEl = document.getElementById('breakdownFob');
  const freightEl = document.getElementById('breakdownFreight');
  const cbmEl = document.getElementById('breakdownCbm');
  const transitEl = document.getElementById('breakdownTransit');

  if (landedEl) landedEl.textContent = `€${landedUnitEur.toFixed(2)}`;
  if (fobEl) fobEl.textContent = `$${unitFobUsd.toFixed(2)} USD`;
  if (freightEl) freightEl.textContent = `€${unitFreightEur.toFixed(2)} EUR`;
  if (cbmEl) cbmEl.textContent = `${totalCbm} CBM · ${masterCartons} Master Cartons`;
  if (transitEl) transitEl.textContent = portTransitMap[port] || '20–24 Ocean Days to Port';
}

function calculateLandedCost() {
  recalculateLandedCost();
}

function transferCalculatorToRFQ() {
  const qty = parseInt(document.getElementById('calcQuantity')?.value, 10) || 500;
  const productType = document.getElementById('calcProductType')?.value || 'sneakers';
  const catMap = {
    sneakers: 'Footwear',
    loafers: 'Footwear',
    'laptop-bag': 'Laptop Bag',
    'tote-bag': 'Tote Bag',
    briefcase: 'File Bag',
    wallets: 'Wallet'
  };
  openRFQ(catMap[productType] || 'Multiple');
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
    buyer: "Rotterdam, NL (Ocean Freight)",
    product: "Minimalist Box Calf Sneaker",
    quantity: "600 pairs",
    stage: "IN PRODUCTION · 75%",
    etd: "24 Aug 2026",
    progress: 75,
    steps: [
      { name: "French Box Calf Hide Grading & REACH Compliance Test", status: "done", pct: "100%", date: "100% Passed · Certified Azo & Chrome VI free" },
      { name: "Precision Computerized Pattern Clicker Cutting", status: "done", pct: "100%", date: "All 600 pairs cut with zero waste optimization" },
      { name: "Upper Skiving, Leather Lining & Precision Stitching", status: "done", pct: "100%", date: "Waxed Italian nylon thread · 600/600 uppers completed" },
      { name: "Lasting on Italian Last #208 & 360° Sidewall Sole Stitching", status: "active", pct: "75%", date: "450/600 pairs completed · Blake-stitched rubber cupsole" },
      { name: "Aniline Wax Hand Burnishing & Lacing", status: "pending", pct: "—", date: "Scheduled: in 4 days" },
      { name: "AQL 1.5 Final Inspection & Custom Box Palletizing", status: "pending", pct: "—", date: "Scheduled: in 8 days" }
    ]
  },
  'LOA-2026-DE-088': {
    orderId: "LOA-2026-DE-088",
    buyer: "Hamburg, DE (Ocean Freight)",
    product: "Burnished Penny Loafers — Channeled Sole",
    quantity: "600 pairs",
    stage: "FINAL QC · 92%",
    etd: "08 Sep 2026",
    progress: 92,
    steps: [
      { name: "French Box Calfskin Selection & REACH Check", status: "done", pct: "100%", date: "Passed · LWG Gold Rated Tannery" },
      { name: "Clicking & Hand Apron Stitching", status: "done", pct: "100%", date: "600/600 pairs lasted" },
      { name: "Blake Sole Attachment & Channeling", status: "done", pct: "100%", date: "Completed with waxed linen thread" },
      { name: "Hand Burnishing & Edge Dressing", status: "done", pct: "100%", date: "Completed" },
      { name: "Final AQL 1.5 Quality Inspection", status: "active", pct: "92%", date: "Active Inspection · Zero Critical Defects" },
      { name: "Chittagong Vessel Loading (BL Ready)", status: "pending", pct: "—", date: "Scheduled: Sep 2026" }
    ]
  },
  'ORD-2026-EU-047': {
    orderId: "ORD-2026-EU-047",
    buyer: "Stockholm, SE (Ocean Freight)",
    product: "Minimalist Seamless Veg-Tan Totes & Wallets",
    quantity: "850 pcs",
    stage: "CUTTING & SKIVING · 35%",
    etd: "18 Sep 2026",
    progress: 35,
    steps: [
      { name: "Full-Grain Vegetable Leather Sourcing", status: "done", pct: "100%", date: "Verified REACH & EUDR Traceable" },
      { name: "Pattern Die Cutting & Skiving", status: "active", pct: "35%", date: "300/850 panels skived" },
      { name: "Edge Beveling & 3-Layer Edge Painting", status: "pending", pct: "—", date: "Scheduled: in 6 days" },
      { name: "Hardware Riveting & Rolled Handle Stitching", status: "pending", pct: "—", date: "Scheduled: in 12 days" },
      { name: "Final Inspection & Cotton Dust Bags", status: "pending", pct: "—", date: "Scheduled: in 18 days" },
      { name: "Shipment Chittagong to Gothenburg", status: "pending", pct: "—", date: "Target Sep 2026" }
    ]
  }
};

function lookupOrder() {
  const input = document.getElementById('trackerSearchInput');
  const code = (input?.value || '').trim().toUpperCase();
  const order = demoOrdersDatabase[code] || demoOrdersDatabase['SNK-2026-NL-012'];

  const idEl = document.getElementById('trackIdVal');
  const prodEl = document.getElementById('trackProductVal');
  const qtyEl = document.getElementById('trackQtyVal');
  const buyerEl = document.getElementById('trackBuyerVal');
  const statusEl = document.getElementById('trackStatusVal');
  const etaEl = document.getElementById('trackEtaVal');
  const pctEl = document.getElementById('trackProgressPct');
  const pBar = document.getElementById('trackProgressBar') || document.querySelector('.progress-fill');
  const stagesEl = document.getElementById('trackerStagesList');

  if (idEl) idEl.textContent = order.orderId;
  if (prodEl) prodEl.textContent = order.product;
  if (qtyEl) qtyEl.textContent = order.quantity;
  if (buyerEl) buyerEl.textContent = order.buyer;
  if (statusEl) statusEl.textContent = order.stage;
  if (etaEl) etaEl.textContent = order.etd;
  if (pctEl) pctEl.textContent = `${order.progress}%`;
  if (pBar) pBar.style.width = `${order.progress}%`;

  if (stagesEl && Array.isArray(order.steps)) {
    stagesEl.innerHTML = order.steps.map(s => `
      <div class="stage-row">
        <div class="stage-dot ${s.status === 'done' ? 'done' : (s.status === 'active' ? 'active' : '')}"></div>
        <div class="stage-info">
          <div class="stage-name ${s.status === 'pending' ? 'muted' : ''}">${s.name}</div>
          <div class="stage-date">${s.date}</div>
        </div>
        <div class="stage-pct ${s.status === 'pending' ? 'muted' : ''}" ${s.status === 'active' ? 'style="color:var(--green)"' : ''}>${s.pct}</div>
      </div>
    `).join('');
  }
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
  if (t.includes('cutting') || t.includes('die') || t.includes('skiving') || t.includes('laser') || t.includes('pattern') || t.includes('hide') || t.includes('tann') || t.includes('leather') || t.includes('calf')) {
    return 'leather';
  }
  return 'finishing';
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
  document.querySelectorAll('.layout-toggle-btn, .gallery-layout-btn').forEach(b => b.classList.remove('active'));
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
  const input = document.getElementById('photoSearchInput');
  const val = keyword !== undefined ? keyword : (input ? input.value : '');
  activeGallerySearch = String(val || '').toLowerCase().trim();
  const clearBtn = document.getElementById('photoSearchClear');
  if (clearBtn) clearBtn.style.display = activeGallerySearch ? 'block' : 'none';
  renderFilteredGallery();
}

function clearPhotoSearch() {
  const input = document.getElementById('photoSearchInput');
  if (input) input.value = '';
  const clearBtn = document.getElementById('photoSearchClear');
  if (clearBtn) clearBtn.style.display = 'none';
  activeGallerySearch = '';
  renderFilteredGallery();
}

function getFilteredCraftPhotos() {
  return galleryPhotos.filter(photo => {
    let matchCat = activeGalleryCategory === 'all' || photo.category === activeGalleryCategory;
    if (activeGalleryCategory === 'loafers' || activeGalleryCategory === 'sneakers') {
      matchCat = photo.category === 'footwear' || photo.caption.toLowerCase().includes(activeGalleryCategory.slice(0, -1));
    }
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
  const counterEl = document.getElementById('photoCountDisplay') || document.getElementById('galleryFilterCount');
  if (counterEl) {
    counterEl.textContent = `${filtered.length} Photos`;
  }

  const itemsToRender = filtered.slice(0, currentGalleryLimit);

  if (itemsToRender.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: var(--muted);">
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
      <div class="photo-item${sizeClass}" data-index="${i}" onclick="openLightboxForFiltered(${i})">
        <img src="${imgSrc}" alt="${titleText}" loading="lazy" onload="handleImgLoad(this)" onerror="this.src='1000022131.jpeg';handleImgLoad(this);">
        <div class="photo-item-overlay">
          <span class="photo-zoom-hint">${titleText}</span>
          <div style="display: flex; gap: 0.5rem; align-items: center;">
            <button class="photo-wa-btn" onclick="event.stopPropagation(); quickAddPhotoToBatch('${photo.ref}', '${encodeURIComponent(photo.caption).replace(/'/g, '%27')}', '${photo.src}')" title="Add to RFQ Batch">＋</button>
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
  const searchInput = document.getElementById('photoSearchInput') || document.getElementById('gallerySearchInput');
  if (searchInput) searchInput.value = '';
  const clearBtn = document.getElementById('photoSearchClear');
  if (clearBtn) clearBtn.style.display = 'none';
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
  toggleBatchDrawer();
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
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) lb.classList.remove('open');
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

function toggleLightboxSpec() {
  isLightboxSpecsOpen = !isLightboxSpecsOpen;
  const drawer = document.getElementById('lightboxSpecPanel') || document.getElementById('lightboxSpecDrawer');
  const btn = document.getElementById('lightboxSpecToggleBtn') || document.getElementById('lightboxSpecsBtn');
  if (drawer) drawer.classList.toggle('open', isLightboxSpecsOpen);
  if (btn) btn.classList.toggle('active', isLightboxSpecsOpen);
}

function toggleLightboxSpecs() {
  toggleLightboxSpec();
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
  toggleBatchDrawer();
}

function addCurrentPhotoToRFQ() {
  addLightboxPhotoToBatch();
}

function updateLightbox() {
  if (!currentGalleryPool || currentGalleryPool.length === 0) return;
  const photo = currentGalleryPool[currentPhotoIndex];
  if (!photo) return;

  const imgEl = document.getElementById('lightboxImg');
  const countEl = document.getElementById('lightboxCounter');
  const waBtn = document.getElementById('lightboxWaBtn');

  // Specs panel fields matching index.html
  const specDescEl = document.getElementById('lightboxSpecDesc');
  const stationEl = document.getElementById('lbSpecStation');
  const leatherEl = document.getElementById('lbSpecLeather');
  const machineEl = document.getElementById('lbSpecMachine');
  const standardEl = document.getElementById('lbSpecStandard');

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

  if (countEl) countEl.textContent = `${(currentPhotoIndex + 1).toString().padStart(2, '0')} / ${currentGalleryPool.length.toString().padStart(2, '0')} · ${titleText}`;

  if (specDescEl) specDescEl.textContent = `${titleText} (${refCode}) — ${photo.qcScore || '99.4% Pass Rate (AQL 1.5)'}`;
  if (stationEl) stationEl.textContent = photo.workshop || 'Dhaka SEZ Atelier';
  if (leatherEl) leatherEl.textContent = photo.grain || 'Full-Grain Box Calf';
  if (machineEl) machineEl.textContent = photo.stitch || '8.5 SPI Heavy Stitch';
  if (standardEl) standardEl.textContent = photo.bsci || 'BSCI · REACH Passed';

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
function openSearchModal() {
  const modal = document.getElementById('searchModal');
  const input = document.getElementById('commandSearchInput');
  if (!modal) return;
  modal.style.display = 'flex';
  if (input) {
    input.value = '';
    setTimeout(() => input.focus(), 80);
  }
  handleCommandSearch('');
}

function closeSearchModal() {
  const modal = document.getElementById('searchModal');
  if (modal) modal.style.display = 'none';
}

function fillSearchKeyword(tag) {
  const input = document.getElementById('commandSearchInput');
  if (input) {
    input.value = tag;
    handleCommandSearch(tag);
  }
}

function getSearchPool() {
  const base = Array.isArray(allCatalogStreamPool) ? allCatalogStreamPool : [];
  const jsonItems = Array.isArray(window.arutemikaCatalogItems) ? window.arutemikaCatalogItems : [];
  const seen = new Set(base.map(i => i.id));
  const merged = [...base];
  for (const j of jsonItems) {
    const id = j.id || j.moldNumber;
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const rawImg = j.imageUrl || j.image || '';
    merged.push({
      id,
      title: j.title || 'Arutemika Leather Specimen',
      category: j.subcategory || j.category || 'Leather Goods',
      ref: j.moldNumber || id,
      img: rawImg ? rawImg.replace(/^https:\/\/(?:www\.)?arutemika\.com\//i, '').replace(/^\//, '') : '1000022131.jpeg',
      price: j.fobPriceRange || '$25.00 – $35.00',
      moq: j.moq || '200 pcs',
      specs: j.leatherSpec || 'Full-Grain Genuine Leather'
    });
  }
  return merged;
}

function handleCommandSearch(query) {
  const resultsContainer = document.getElementById('commandSearchResults');
  if (!resultsContainer) return;

  const q = (query || '').toLowerCase().trim();
  const allItems = getSearchPool();

  const matched = q === ''
    ? allItems.slice(0, 8)
    : allItems.filter(item => {
        return (
          (item.id && item.id.toLowerCase().includes(q)) ||
          (item.title && item.title.toLowerCase().includes(q)) ||
          (item.category && item.category.toLowerCase().includes(q)) ||
          (item.ref && item.ref.toLowerCase().includes(q)) ||
          (item.specs && item.specs.toLowerCase().includes(q))
        );
      });

  if (matched.length === 0) {
    resultsContainer.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem; color: var(--muted);">
        <p style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.25rem;">No results found for "${query}"</p>
        <p style="font-size: 0.85rem;">Try searching for "Crossbody", "Tote", "Briefcase", "Bucket", or "Wallet".</p>
      </div>
    `;
    return;
  }

  resultsContainer.innerHTML = matched.slice(0, 20).map(item => {
    let usdLow = 24.00;
    let usdHigh = 28.00;
    if (item.price) {
      const m = String(item.price).match(/[\d.]+/g);
      if (m && m.length >= 1) usdLow = parseFloat(m[0]);
      if (m && m.length >= 2) usdHigh = parseFloat(m[1]);
    }
    const convertedPrice = formatConvertedPrice(usdLow, usdHigh);
    return `
      <div class="search-result-item" onclick="selectSearchResult('${item.id}', '${item.category}')">
        <img class="search-result-thumb" src="${item.img}" alt="${item.title}" onerror="this.src='1000022131.jpeg'">
        <div class="search-result-info">
          <div class="search-result-title">${item.title}</div>
          <div class="search-result-meta">${item.ref} · ${item.category} · MOQ: ${item.moq}</div>
        </div>
        <div class="search-result-price">${convertedPrice}</div>
        <div class="search-result-actions">
          <button class="search-action-btn" onclick="event.stopPropagation(); openSpecModal('${item.id}'); closeSearchModal();" title="View Spec Sheet">Specs</button>
          <button class="search-action-btn primary" onclick="event.stopPropagation(); addToBatchRFQById('${item.id}');" title="Add to Batch RFQ">＋ RFQ</button>
        </div>
      </div>
    `;
  }).join('');
}

// Legacy aliases
function openQuickSearch() { openSearchModal(); }
function closeQuickSearch() { closeSearchModal(); }
function filterByTag(tag) { fillSearchKeyword(tag); }
function handleGlobalSearch(query) { handleCommandSearch(query); }

function selectSearchResult(productId) {
  closeSearchModal();
  const el = document.getElementById(`card-${productId}`) || document.getElementById(`catalog-card-${productId}`) || document.getElementById(productId);
  if (el && el.offsetParent !== null) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('highlight-glow');
    setTimeout(() => el.classList.remove('highlight-glow'), 2500);
  } else {
    const mp = document.getElementById('aru-b2b-marketplace');
    const mpSearch = document.getElementById('aru-mp-search');
    if (mpSearch) {
      mpSearch.value = productId;
      mpSearch.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (mp) mp.scrollIntoView({ behavior: 'smooth' });
  }
}

function addToBatchRFQById(productId) {
  const item = findCatalogItemById(productId);
  if (item) {
    addToBatchRFQ(item);
  }
}

// Global Key Listeners for Quick Search and Lightbox
document.addEventListener('keydown', (e) => {
  // Command+K or Ctrl+K or '/' to open Quick Search
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    const searchModal = document.getElementById('searchModal');
    if (searchModal && searchModal.style.display === 'flex') {
      closeSearchModal();
    } else {
      openSearchModal();
    }
    return;
  }

  if (e.key === '/' && document.activeElement && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    e.preventDefault();
    openSearchModal();
    return;
  }

  // Escape key closes modals in order
  if (e.key === 'Escape') {
    const searchModal = document.getElementById('searchModal');
    if (searchModal && searchModal.style.display === 'flex') {
      closeSearchModal();
      return;
    }
    const directModal = document.getElementById('directContactModal');
    if (directModal && directModal.style.display !== 'none' && directModal.style.display !== '') {
      closeDirectContactModal();
      return;
    }
    const funnelDrawer = document.getElementById('sampleFunnelDrawer');
    if (funnelDrawer && funnelDrawer.classList.contains('open')) {
      closeSampleFunnelModal();
      return;
    }
    const auditModal = document.getElementById('auditSummaryModal');
    if (auditModal && auditModal.style.display !== 'none' && auditModal.style.display !== '') {
      closeAuditSummaryModal();
      return;
    }
    const wechatModal = document.getElementById('wechatModal');
    if (wechatModal && wechatModal.style.display === 'flex') {
      closeWeChatModal();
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
    showToastNotification('⚠️ Please fill in Name, Email and Product Category at minimum.');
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

// Sakura layer removed to keep viewport crisp & overlay-free
function initSakura() {}

// ============================================================
// DUAL-MARKET REGIONAL TONE & EDITORIAL CONTROLLER (§2)
// ============================================================
function updateDualMarketRegionalTone(lang) {
  const canonical = normalizeLang(lang);
  const trust1 = document.getElementById('headerTrustItem1');
  const trust2 = document.getElementById('headerTrustItem2');
  const trust3 = document.getElementById('headerTrustItem3');

  const trustByLang = {
    en: ['BSCI GRADE A AUDITED', 'EST. 1998 DHAKA ATELIER', 'DHL 7–10D DISPATCH'],
    bn: ['BSCI গ্রেড A অডিটেড', 'প্রতিষ্ঠিত ১৯৯৮ ঢাকা অ্যাটেলিয়ার', 'DHL ৭–১০ দিনে ডেলিভারি'],
    jp: ['BSCI GRADE A / 欧州日本基準全数検品', '1998年創業 バングラデシュ自社工房', '東京・世界へ7–10日DHL発送'],
    cn: ['BSCI A级验厂 · REACH认证', '创立于1998 · 达卡真皮工厂', 'DHL 7–10天极速打样'],
    nl: ['BSCI GRADE A GEAUDITEERD', 'SINDS 1998 DHAKA ATELIER', 'DHL 7–10D SAMPLE-ZENDING'],
    de: ['BSCI GRADE A GEPRÜFT', 'SEIT 1998 WERK DHAKA', 'DHL 7–10 TAGE MUSTERVERSAND']
  };

  const vals = trustByLang[canonical] || trustByLang.en;
  if (trust1 && trust2 && trust3) {
    trust1.textContent = vals[0];
    trust2.textContent = vals[1];
    trust3.textContent = vals[2];
  }
}

// ============================================================
// SAMPLE ORDER FUNNEL AUTOMATION (§5)
// ============================================================
let currentFunnelStep = 1;
let selectedProtoType = 'stock';

function openSampleFunnelModal() {
  const backdrop = document.getElementById('sampleFunnelBackdrop');
  const drawer = document.getElementById('sampleFunnelDrawer');
  if (backdrop) backdrop.style.display = 'block';
  if (drawer) {
    drawer.classList.add('open');
  }
  goToFunnelStep(1);
}

function closeSampleFunnelModal() {
  const backdrop = document.getElementById('sampleFunnelBackdrop');
  const drawer = document.getElementById('sampleFunnelDrawer');
  if (backdrop) backdrop.style.display = 'none';
  if (drawer) {
    drawer.classList.remove('open');
  }
}

function goToFunnelStep(step) {
  currentFunnelStep = step;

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

function updateSelectedSampleStyle() {}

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

  const directWrap = document.getElementById('funnelDirectChannelLinkWrap');
  if (directWrap) directWrap.innerHTML = '';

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
    const waHref = `https://wa.me/${WA_NUMBER}?text=${waText}`;
    if (directWrap) {
      directWrap.innerHTML = `<a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="display:inline-flex;">Open WhatsApp Factory Desk ↗</a>`;
    }
  } else if (channel === 'line') {
    const lineHref = `https://line.me/R/ti/p/@arutemika`;
    if (directWrap) {
      directWrap.innerHTML = `<a href="${lineHref}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="display:inline-flex;">Open LINE Tokyo Desk ↗</a>`;
    }
  }

  const tokenDisplay = document.getElementById('funnelTokenDisplay');
  if (tokenDisplay) tokenDisplay.textContent = token;

  const msgDisplay = document.getElementById('funnelSuccessMessage');
  if (msgDisplay) {
    msgDisplay.innerHTML = `Your specimen sample request for <strong>${selectedProtoType === 'stock' ? styleText.split('(')[0] : 'Custom Tech-Pack'}</strong> has been registered.<br>Reference Token: <strong style="color:var(--green);">${token}</strong>.<br>DHL Express priority turnaround: <strong>7–10 days</strong> to <strong>${country}</strong>.<br>Confirmation dispatched to <em>${email}</em>.`;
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
}

function closeAuditSummaryModal() {
  const modal = document.getElementById('auditSummaryModal');
  const backdrop = document.getElementById('auditSummaryBackdrop');
  if (modal) modal.style.display = 'none';
  if (backdrop) backdrop.style.display = 'none';
}

function downloadAuditOverviewPDF() {
  const content = [
    'ARUTEMIKA — INDEPENDENT GENUINE LEATHER EXPORTER (BANGLADESH · EST. 1998)',
    'OFFICIAL COMPLIANCE & AUDIT EXECUTIVE SUMMARY',
    '========================================================================',
    '',
    'Document Token : ART-AUD-2026-BSCI-SMETA',
    'Facility       : Dhaka Export Processing Zone, Bangladesh',
    '',
    'CERTIFICATIONS & ACTIVE AUDITS',
    '- Amfori BSCI  : GRADE A (Passed — Zero Critical Non-Compliances)',
    '- SEDEX SMETA  : 4-Pillar Certified (Labor, Health & Safety, Environment, Ethics)',
    '- EU REACH     : 100% Compliant (0% Azo Dyes, Forbidden Amines & Cr-VI Free)',
    '- Leather Spec : LWG Gold & Silver Rated Tannery Sourcing',
    '- EU EUDR      : Traceable Tannery Lot & Deforestation-Free Verification',
    '',
    'GOVERNANCE FINDINGS',
    '1. Child Labor & Young Workers (ILO 138/182): 100% Compliant, Biometric Verification',
    '2. Fair Remuneration & Wages: Surpasses statutory minimums, automated banking payout',
    '3. Occupational Health & Safety (ISO 45001): Full PPE, fire safety, ventilated lines',
    '4. Environmental Protection (ZDHC / REACH): Water-based edge paints & closed-loop ETP',
    '',
    'Export Desk: info@arutemika.com | WhatsApp: +880 1974-518600 | arutemika.com'
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Arutemika-BSCI-SEDEX-Audit-Summary.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToastNotification('✓ Downloaded Audit Compliance Sheet');
}

// ============================================================
// DIRECT CONTACT MODAL CONTROLLER (LINE / WHATSAPP / WECHAT)
// ============================================================
function openDirectContactModal() {
  const modal = document.getElementById('directContactModal');
  const backdrop = document.getElementById('directContactBackdrop');
  if (modal) modal.style.display = 'block';
  if (backdrop) backdrop.style.display = 'block';
}

function closeDirectContactModal() {
  const modal = document.getElementById('directContactModal');
  const backdrop = document.getElementById('directContactBackdrop');
  if (modal) modal.style.display = 'none';
  if (backdrop) backdrop.style.display = 'none';
}

// =====================================================
// INITIALIZATION ON DOM READY
// =====================================================
function initArutemikaPortal() {
  initAllBigCollections();
  renderFilteredGallery();
  recalculateLandedCost();
  update3DStudio();
  init3DCanvasDrag();
  initLightboxPanZoom();
  lookupOrder();
  updateCompareBar();
  updateBatchDrawer();

  // Ensure any cached images already complete on initial paint get .loaded
  document.querySelectorAll('img[onload*="handleImgLoad"]').forEach(img => {
    if (img.complete && img.naturalWidth > 0) {
      handleImgLoad(img);
    }
  });

  // Apply saved currency & language safely
  try {
    if (currentCurrency && currentCurrency !== 'USD') {
      setCurrency(currentCurrency);
    }
  } catch (e) {}

  try {
    setLang(getStoredLang());
  } catch (e) {}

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
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initArutemikaPortal);
} else {
  initArutemikaPortal();
}

// Explicit global bindings for inline HTML handlers & cross-script modules
Object.assign(window, {
  handleImgLoad,
  setCurrency,
  setLang,
  toggleLangDropdown,
  closeLangDropdown,
  toggleMobileNav,
  toggleCatalogDropdown,
  closeCatalogDropdown,
  openSearchModal,
  closeSearchModal,
  handleCommandSearch,
  fillSearchKeyword,
  openQuickSearch,
  closeQuickSearch,
  toggleBatchDrawer,
  closeBatchDrawer,
  addToBatchRFQ,
  changeBatchQty,
  removeBatchItem,
  clearBatchRFQ,
  openBatchRFQ,
  shareBatchViaWhatsApp,
  copyBatchToWeChat,
  toggleStyleCompare,
  openCompareModal,
  closeCompareModal,
  clearCompare,
  requestQuoteForComparedStyles,
  showWeChatModal,
  openWeChatModal,
  closeWeChatModal,
  copyWeChatId,
  switchFootwearTab,
  selectCustomModel,
  onCustomizerMaterialChange,
  selectColor,
  selectSole,
  onCustomizerHardwareChange,
  onCustomizerBrandingChange,
  reset3DView,
  toggleWireframe,
  set3DAnglePreset,
  onOrbitSliderChange,
  addCustomConfigToBatchRFQ,
  downloadTechPackSummary,
  transferCustomizerToRFQ,
  open3DCustomizer,
  openSpecModal,
  closeSpecModal,
  switchSpecTab,
  requestQuoteFromSpec,
  open3DCustomizerForSpec,
  recalculateLandedCost,
  calculateLandedCost,
  transferCalculatorToRFQ,
  lookupOrder,
  setTrackerOrder,
  setGalleryLayout,
  switchGalleryCategory,
  filterGalleryPhotos,
  clearPhotoSearch,
  resetGalleryFilters,
  loadAllGalleryPhotos,
  openLightboxForFiltered,
  openLightbox,
  closeLightbox,
  navLightbox,
  toggleLightboxZoom,
  toggleLightboxSpec,
  toggleLightboxSpecs,
  addCurrentPhotoToRFQ,
  jumpLightboxTo,
  filterProducts,
  openRFQ,
  submitRFQ,
  openSampleFunnelModal,
  closeSampleFunnelModal,
  goToFunnelStep,
  selectProtoType,
  updateSelectedSampleStyle,
  openSampleFunnelForStyle,
  submitSampleFunnel,
  openAuditSummaryModal,
  closeAuditSummaryModal,
  downloadAuditOverviewPDF,
  openDirectContactModal,
  closeDirectContactModal,
  activateColNav,
  loadMoreInfiniteStyles,
  toggleCardHover
});
