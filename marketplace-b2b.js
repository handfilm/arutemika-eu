/* ==========================================================================
   ARUTEMIKA B2B LEATHER EXPORT CATALOG ENGINE
   Loads all verified styles from /export-catalog.json into #aru-mp-grid
   Zero CSS injection, zero blur overlays, direct click-through cards
   ========================================================================== */
(function () {
  let catalogItems = [];
  let activeCat = 'ALL';
  let searchQuery = '';
  let visibleLimit = 24;

  function classifyGroup(item) {
    const sub = ((item.category || '') + ' ' + (item.subcategory || '')).toLowerCase();
    if (sub.includes('crossbody')) return 'CROSSBODY';
    if (sub.includes('tote') || sub.includes('handbag')) return 'TOTES_HANDBAGS';
    if (sub.includes('briefcase') || sub.includes('messenger')) return 'BRIEFCASES_MESSENGERS';
    if (sub.includes('bucket') || sub.includes('travel')) return 'BUCKET_TRAVEL';
    if (sub.includes('backpack')) return 'BACKPACKS';
    if (sub.includes('wallet') || sub.includes('cardholder') || sub.includes('belt')) return 'WALLETS_BELTS';
    return 'CROSSBODY';
  }

  function resolveImg(item) {
    const raw =
      item.imageUrl ||
      item.image ||
      item.img ||
      item.src ||
      (Array.isArray(item.images) ? item.images[0] : '') ||
      '';
    if (!raw) return '';
    return raw.replace(/^https:\/\/(?:www\.)?arutemika\.com\//i, '').replace(/^\//, '');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getPriceRangeNumbers(item) {
    if (item.fobPriceRange) {
      const m = String(item.fobPriceRange).match(/[\d.]+/g);
      if (m && m.length >= 2) return [parseFloat(m[0]), parseFloat(m[1])];
      if (m && m.length === 1) return [parseFloat(m[0]), null];
    }
    const usd = Number(item.fobPriceUsd || item.priceUsd || item.fob || 28);
    return [usd, null];
  }

  function formatItemPrice(item) {
    const [low, high] = getPriceRangeNumbers(item);
    if (typeof window.formatConvertedPrice === 'function') {
      return window.formatConvertedPrice(low, high) + ' FOB';
    }
    if (high !== null) return `$${low.toFixed(2)} – $${high.toFixed(2)} FOB`;
    return `$${low.toFixed(2)} FOB`;
  }

  function getFilteredItems() {
    const q = searchQuery.trim().toLowerCase();
    return catalogItems.filter((item) => {
      const groupOk = activeCat === 'ALL' || item._catGroup === activeCat;
      if (!groupOk) return false;
      if (!q) return true;
      const hay = [
        item.id,
        item.moldNumber,
        item.title,
        item.category,
        item.subcategory,
        item.leatherSpec,
        item.leather,
        item.material
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }

  function renderGrid() {
    const grid = document.getElementById('aru-mp-grid');
    const counter = document.getElementById('aru-mp-count');
    const moreWrap = document.getElementById('aru-more-wrap');
    const loadMoreBtn = document.getElementById('aru-load-more');
    const showAllBtn = document.getElementById('aru-show-all');
    if (!grid) return;

    const filtered = getFilteredItems();
    const sliced = filtered.slice(0, visibleLimit);

    if (counter) {
      counter.textContent = `SHOWING ${sliced.length} OF ${filtered.length} VERIFIED MODELS`;
    }

    if (!sliced.length) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;padding:48px 20px;text-align:center;color:var(--muted);font-family:var(--font-mono);font-size:12px;border:1px solid var(--border);border-radius:var(--radius);background:var(--surface);">
          No export models matching your filter. Try clearing your keyword or selecting ALL.
        </div>
      `;
      if (moreWrap) moreWrap.style.display = 'none';
      return;
    }

    grid.innerHTML = sliced
      .map((item, idx) => {
        const img = resolveImg(item);
        const title = item.title || item.name || 'Arutemika Genuine Leather Specimen';
        const spec =
          item.leatherSpec ||
          item.leather ||
          item.material ||
          item.description ||
          '100% Genuine Leather · BSCI Audited & EU REACH Compliant';
        const moq = item.moq || '200 pcs';
        const mold = item.moldNumber || item.id || `ARU-${idx + 1}`;
        const itemId = item.id || mold;
        const subcat = item.subcategory || item._catGroup;
        const [lowUsd, highUsd] = getPriceRangeNumbers(item);
        const priceDisplay = formatItemPrice(item);

        return `
          <article class="aru-card" id="catalog-card-${escapeHtml(itemId)}">
            <div class="aru-card-media">
              <img src="${escapeHtml(img)}" alt="${escapeHtml(title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='1000022131.jpeg';" />
            </div>
            <div class="aru-card-badges">
              <span class="aru-mold-badge">${escapeHtml(mold)}</span>
              <span class="aru-dept-badge">${escapeHtml(subcat)}</span>
            </div>
            <div class="aru-card-body">
              <h3 class="aru-card-title">${escapeHtml(title)}</h3>
              <p class="aru-card-spec">${escapeHtml(spec)}</p>
              <div class="aru-card-meta-row">
                <span class="aru-price" data-usd-base="${lowUsd}"${highUsd !== null ? ` data-usd-high="${highUsd}"` : ''}>${escapeHtml(priceDisplay)}</span>
                <span class="aru-moq">MOQ ${escapeHtml(moq)}</span>
              </div>
              <div class="aru-card-actions">
                <button type="button" class="aru-btn-rfq" data-rfq="${escapeHtml(itemId)}">+ ADD TO RFQ</button>
                <button type="button" class="aru-btn-spec" data-spec="${escapeHtml(itemId)}">SPEC</button>
                <button type="button" class="aru-btn-3d" data-3d="${escapeHtml(itemId)}" title="Configure in 3D Studio">3D</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    if (moreWrap) {
      const hasMore = filtered.length > sliced.length;
      moreWrap.style.display = hasMore ? 'flex' : 'none';
      if (loadMoreBtn) {
        const remaining = filtered.length - sliced.length;
        loadMoreBtn.textContent = `LOAD MORE (+${Math.min(24, remaining)} MODELS)`;
      }
      if (showAllBtn) {
        showAllBtn.textContent = `SHOW ALL (${filtered.length})`;
      }
    }

    grid.querySelectorAll('.aru-btn-rfq').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const code = btn.dataset.rfq;
        const item = catalogItems.find((it) => (it.id || it.moldNumber) === code);
        if (item && typeof window.addToBatchRFQ === 'function') {
          window.addToBatchRFQ(
            item.id || code,
            item.title,
            item.fobPriceRange || '$25.00 - $30.00',
            resolveImg(item)
          );
        } else if (typeof window.openRFQ === 'function') {
          window.openRFQ(item ? item.title : code);
        }
        btn.classList.add('btn-added');
        btn.textContent = '✓ IN RFQ';
      });
    });

    grid.querySelectorAll('.aru-btn-spec').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const code = btn.dataset.spec;
        if (typeof window.openSpecModal === 'function') {
          window.openSpecModal(code);
        } else if (typeof window.openRFQ === 'function') {
          window.openRFQ(code);
        }
      });
    });

    grid.querySelectorAll('.aru-btn-3d').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const code = btn.getAttribute('data-3d');
        if (typeof window.open3DCustomizer === 'function') {
          window.open3DCustomizer(code);
        }
      });
    });
  }

  function bindCatalogControls() {
    const tabsEl = document.getElementById('aru-mp-tabs');
    if (tabsEl && !tabsEl.dataset.bound) {
      tabsEl.dataset.bound = '1';
      tabsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.aru-mp-tab');
        if (!btn) return;
        tabsEl.querySelectorAll('.aru-mp-tab').forEach((t) => t.classList.remove('active'));
        btn.classList.add('active');
        activeCat = btn.dataset.cat || 'ALL';
        visibleLimit = 24;
        renderGrid();
      });
    }

    const searchInput = document.getElementById('aru-mp-search');
    if (searchInput && !searchInput.dataset.bound) {
      searchInput.dataset.bound = '1';
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value || '';
        visibleLimit = 24;
        renderGrid();
      });
    }

    const loadMoreBtn = document.getElementById('aru-load-more');
    if (loadMoreBtn && !loadMoreBtn.dataset.bound) {
      loadMoreBtn.dataset.bound = '1';
      loadMoreBtn.addEventListener('click', () => {
        visibleLimit += 24;
        renderGrid();
      });
    }

    const showAllBtn = document.getElementById('aru-show-all');
    if (showAllBtn && !showAllBtn.dataset.bound) {
      showAllBtn.dataset.bound = '1';
      showAllBtn.addEventListener('click', () => {
        visibleLimit = catalogItems.length || 9999;
        renderGrid();
      });
    }

    const currBar = document.getElementById('currencyToggle');
    if (currBar && !currBar.dataset.mpBound) {
      currBar.dataset.mpBound = '1';
      currBar.addEventListener('click', () => setTimeout(renderGrid, 50));
    }
  }

  function updateTabCounts() {
    const counts = {
      ALL: catalogItems.length,
      CROSSBODY: 0,
      TOTES_HANDBAGS: 0,
      BRIEFCASES_MESSENGERS: 0,
      BUCKET_TRAVEL: 0,
      BACKPACKS: 0,
      WALLETS_BELTS: 0
    };
    catalogItems.forEach((it) => {
      if (counts[it._catGroup] !== undefined) counts[it._catGroup] += 1;
    });
    const labels = {
      ALL: `ALL (${counts.ALL})`,
      CROSSBODY: `CROSSBODY (${counts.CROSSBODY})`,
      TOTES_HANDBAGS: `TOTES & HANDBAGS (${counts.TOTES_HANDBAGS})`,
      BRIEFCASES_MESSENGERS: `BRIEFCASES (${counts.BRIEFCASES_MESSENGERS})`,
      BUCKET_TRAVEL: `BUCKET & TRAVEL (${counts.BUCKET_TRAVEL})`,
      BACKPACKS: `BACKPACKS (${counts.BACKPACKS})`,
      WALLETS_BELTS: `WALLETS & BELTS (${counts.WALLETS_BELTS})`
    };
    document.querySelectorAll('#aru-mp-tabs .aru-mp-tab').forEach((btn) => {
      const k = btn.dataset.cat;
      if (labels[k]) btn.textContent = labels[k];
    });
  }

  async function initMarketplace() {
    bindCatalogControls();
    const grid = document.getElementById('aru-mp-grid');
    if (!grid) return;

    try {
      let res = await fetch('/export-catalog.json');
      if (!res.ok) res = await fetch('export-catalog.json');
      if (!res.ok) throw new Error(`HTTP ${res.status} loading export-catalog.json`);

      const data = await res.json();
      const rawItems = Array.isArray(data) ? data : data.items || [];
      const seen = new Set();
      catalogItems = [];

      for (const it of rawItems) {
        const key = it.id || it.moldNumber || it.title;
        if (!key || seen.has(key)) continue;
        seen.add(key);
        it._catGroup = classifyGroup(it);
        catalogItems.push(it);
      }

      window.arutemikaCatalogItems = catalogItems;
      updateTabCounts();
      renderGrid();
    } catch (err) {
      console.error('Catalog load error:', err);
      const counter = document.getElementById('aru-mp-count');
      if (counter) counter.textContent = 'CATALOG LOAD ERROR';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMarketplace);
  } else {
    initMarketplace();
  }
})();