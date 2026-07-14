/* ============================================================
   The Palermo Table — app.js
   View switching, search/filter, recipe cards + detail overlay
   with a live serving scaler, favorites, and the Basics section.
   ============================================================ */
window.App = (function () {
  'use strict';

  const RECIPES = window.RECIPES || [];
  const BASICS = window.BASICS || [];
  const fmtAmt = window.Planner.fmtAmt;

  // ---- state ----
  let activeCat = 'all';
  let activeTags = new Set();
  let search = '';
  let favorites = loadFavorites();

  // ---- filter chips (curated, in a sensible order) ----
  const FILTER_TAGS = [
    ['vegan', '🌱 Vegan'],
    ['vegetarian', '🧀 Vegetarian'],
    ['mediterranean', '🏛️ Mediterranean'],
    ['fish', '🐟 Fish'],
    ['chicken', '🍗 Chicken'],
    ['red-meat', '🥩 Red Meat'],
    ['smoothie', '🥤 Smoothie'],
    ['oatmeal', '🥣 Oatmeal'],
    ['high-protein', '💪 High Protein'],
    ['high-fiber', '🌾 High Fiber'],
    ['quick', '⚡ Quick Prep'],
    ['no-cook', '❄️ No-Cook'],
    ['meal-prep', '📦 Meal Prep'],
    ['freezer-friendly', '🧊 Freezer'],
    ['one-pot', '🍲 One-Pot'],
    ['gluten-free', '🚫🌾 Gluten-Free'],
  ];

  const EQUIP_LABEL = {
    stove: '🔥 Stove', oven: '♨️ Convection Oven', 'air-fryer': '🌀 Air Fryer',
    grill: '🔥 Gas Grill', 'rice-cooker': '🍚 Rice Cooker', 'crock-pot': '🍲 Crock-Pot',
    'instant-pot': '⚡ Instant Pot', blender: '🥤 Blender', 'no-cook': '🙌 No Cooking',
  };
  const SECTION_LABELS = {
    produce: 'Produce', canned: 'Canned', pantry: 'Pantry', frozen: 'Frozen',
    'dairy-eggs': 'Dairy & Eggs', 'meat-seafood': 'Meat & Seafood', spices: 'Spices',
    bakery: 'Bakery', refrigerated: 'Refrigerated',
  };

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  // ---- favorites persistence ----
  function loadFavorites() {
    try { return new Set(JSON.parse(localStorage.getItem('pt_favs_v1') || '[]')); }
    catch (e) { return new Set(); }
  }
  function saveFavorites() {
    try { localStorage.setItem('pt_favs_v1', JSON.stringify([...favorites])); } catch (e) {}
  }
  function toggleFav(id) {
    if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
    saveFavorites();
  }

  // ---- filtering ----
  function matches(r) {
    if (activeCat !== 'all' && r.category !== activeCat) return false;
    for (const t of activeTags) if (!(r.tags || []).includes(t)) return false;
    if (search) {
      const hay = (r.name + ' ' + r.description + ' ' + (r.tags || []).join(' ') + ' ' +
        (r.ingredients || []).map(i => i.item).join(' ')).toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  }

  // ---- card rendering ----
  function cardHTML(r) {
    const primaryTag = (r.tags || []).find(t => ['red-meat', 'fish', 'chicken'].includes(t));
    const showTags = (r.tags || []).filter(t => ['vegan', 'vegetarian', 'fish', 'red-meat', 'chicken', 'high-protein', 'high-fiber', 'mediterranean', 'smoothie', 'oatmeal'].includes(t)).slice(0, 3);
    const faved = favorites.has(r.id);
    return `<article class="recipe-card" data-id="${r.id}">
      <button class="card-fav" data-fav="${r.id}" title="Save to favorites" aria-label="Save to favorites">${faved ? '❤️' : '🤍'}</button>
      <div class="card-art">${window.FoodArt.render(r)}</div>
      <div class="card-body">
        <div class="card-cat ${r.category}">${r.category}</div>
        <div class="card-title">${esc(r.name)}</div>
        <div class="card-tags">${showTags.map(t => `<span class="pill ${t}">${t.replace('-', ' ')}</span>`).join('')}</div>
        <div class="card-meta">
          <span title="Active prep time">⏱️ ${r.prepMin} min prep</span>
          <span title="Calories per serving">🔥 ${r.nutrition.calories} cal</span>
          <span title="Protein per serving">💪 ${r.nutrition.protein}g</span>
          <span title="Fiber per serving">🌾 ${r.nutrition.fiber}g</span>
        </div>
      </div>
    </article>`;
  }

  function renderGrid() {
    const grid = document.getElementById('recipeGrid');
    const results = RECIPES.filter(matches);
    document.getElementById('resultCount').textContent =
      results.length + (results.length === 1 ? ' recipe' : ' recipes');
    document.getElementById('emptyState').hidden = results.length > 0;
    grid.innerHTML = results.map(cardHTML).join('');
    wireCards(grid);
  }

  function wireCards(container) {
    container.querySelectorAll('.recipe-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-fav]')) return;
        openRecipe(card.getAttribute('data-id'));
      });
    });
    container.querySelectorAll('[data-fav]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFav(btn.getAttribute('data-fav'));
        btn.textContent = favorites.has(btn.getAttribute('data-fav')) ? '❤️' : '🤍';
        if (getActiveView() === 'favorites') renderFavorites();
      });
    });
  }

  // ---- recipe detail overlay (with serving scaler) ----
  function recipeDetailHTML(r, servings) {
    const scale = servings / r.servings;
    const n = r.nutrition;
    const faved = favorites.has(r.id);
    const equip = (r.equipment || []).map(e => `<span class="equip-badge">${EQUIP_LABEL[e] || e}</span>`).join('');
    const badges = (r.tags || []).map(t => `<span class="pill ${t}">${t.replace('-', ' ')}</span>`).join('');

    const ings = (r.ingredients || []).map(i => {
      const amt = i.amount != null ? fmtAmt(i.amount * scale) : '';
      const unit = i.unit && !['whole', 'medium', 'large', 'small'].includes(i.unit) ? ' ' + i.unit : (i.unit ? ' ' + i.unit : '');
      return `<li><span class="ing-amt">${amt}${esc(unit)}</span> <span>${esc(i.item)}${i.note ? ` <span class="ing-note">(${esc(i.note)})</span>` : ''}</span></li>`;
    }).join('');

    const steps = (r.steps || []).map(s => `<li>${esc(s)}</li>`).join('');
    const tips = (r.tips || []).map(t => `<li>${esc(t)}</li>`).join('');

    return `
      <div class="rd-hero">
        ${window.FoodArt.render(r)}
        <button class="rd-fav" data-fav="${r.id}" title="Save to favorites">${faved ? '❤️' : '🤍'}</button>
        <button class="rd-close" id="rdClose" title="Close">✕</button>
      </div>
      <div class="rd-body">
        <div class="rd-header">
          <div class="card-cat ${r.category}">${r.category}</div>
          <h2 class="rd-title">${esc(r.name)}</h2>
          <p class="rd-desc">${esc(r.description)}</p>
          <div class="rd-badges">${badges}</div>
        </div>

        <div class="rd-stats">
          <div class="rd-stat"><b>${n.calories}</b><span>Calories</span></div>
          <div class="rd-stat"><b>${n.protein}g</b><span>Protein</span></div>
          <div class="rd-stat"><b>${n.fiber}g</b><span>Fiber</span></div>
          <div class="rd-stat"><b>${n.carbs}g</b><span>Carbs</span></div>
          <div class="rd-stat"><b>${n.sugar}g</b><span>Sugar</span></div>
          <div class="rd-stat"><b>${n.fat}g</b><span>Fat</span></div>
          <div class="rd-stat"><b>${n.satFat}g</b><span>Sat Fat</span></div>
          <div class="rd-stat"><b>${n.sodium}mg</b><span>Sodium</span></div>
        </div>
        <p class="rd-nutri-note">Nutrition is per serving and doesn't change when you scale — it's the same food, just more of it.</p>

        <div class="rd-equip">
          <span class="equip-badge">⏱️ ${r.prepMin} min prep</span>
          ${r.cookMin > 0 ? `<span class="equip-badge">🍳 ${r.cookMin} min cook</span>` : `<span class="equip-badge">🙌 No cooking</span>`}
          ${equip}
        </div>

        <div class="rd-columns">
          <div class="rd-ingredients">
            <div class="rd-section-title">
              Ingredients
              <span class="serv-adjust">
                <button id="servMinus" title="Fewer servings">−</button>
                <span id="servCount">${servings} ${servings === 1 ? 'serving' : 'servings'}</span>
                <button id="servPlus" title="More servings">+</button>
              </span>
            </div>
            <ul class="ing-list">${ings}</ul>
          </div>
          <div class="rd-steps">
            <div class="rd-section-title">Directions</div>
            <ol class="step-list">${steps}</ol>
          </div>
        </div>

        <div class="rd-tips">
          <h4>💡 Tips &amp; storage</h4>
          <ul>${tips}</ul>
        </div>

        <div class="rd-actions">
          <button class="btn btn-primary" data-fav="${r.id}">${faved ? '❤️ Saved to favorites' : '🤍 Save to favorites'}</button>
          <button class="btn btn-secondary" id="rdPrint">🖨️ Print recipe</button>
        </div>
      </div>`;
  }

  function openRecipe(id) {
    const r = RECIPES.find(x => x.id === id);
    if (!r) return;
    const overlay = document.getElementById('recipeOverlay');
    const panel = document.getElementById('recipePanel');
    let servings = r.servings;

    function draw() {
      panel.innerHTML = recipeDetailHTML(r, servings);
      panel.scrollTop = 0;
      // wire controls
      panel.querySelector('#rdClose').addEventListener('click', closeRecipe);
      panel.querySelector('#servMinus').addEventListener('click', () => { if (servings > 1) { servings--; draw(); } });
      panel.querySelector('#servPlus').addEventListener('click', () => { if (servings < 24) { servings++; draw(); } });
      panel.querySelector('#rdPrint').addEventListener('click', () => window.print());
      panel.querySelectorAll('[data-fav]').forEach(btn => {
        btn.addEventListener('click', () => {
          toggleFav(r.id);
          draw();
          renderGrid();
          if (getActiveView() === 'favorites') renderFavorites();
        });
      });
    }
    draw();
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeRecipe() {
    document.getElementById('recipeOverlay').hidden = true;
    document.body.style.overflow = '';
  }

  // ---- favorites view ----
  function renderFavorites() {
    const grid = document.getElementById('favGrid');
    const favs = RECIPES.filter(r => favorites.has(r.id));
    document.getElementById('favEmpty').hidden = favs.length > 0;
    grid.innerHTML = favs.map(cardHTML).join('');
    wireCards(grid);
  }

  // ---- basics view ----
  function renderBasicsGrid() {
    const grid = document.getElementById('basicsGrid');
    grid.innerHTML = BASICS.map(b => `
      <article class="basics-card" data-basic="${b.id}">
        <div class="b-icon">${b.icon}</div>
        <h3>${esc(b.title)}</h3>
        <p>${esc(b.blurb)}</p>
      </article>`).join('');
    grid.querySelectorAll('[data-basic]').forEach(card => {
      card.addEventListener('click', () => openBasic(card.getAttribute('data-basic')));
    });
  }

  function bodyItemHTML(item) {
    if (typeof item === 'string') return `<p>${esc(item)}</p>`;
    if (item.steps) return `<ol>${item.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`;
    if (item.list) return `<ul>${item.list.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`;
    if (item.callout) return `<div class="bg-callout">${esc(item.callout)}</div>`;
    if (item.table) {
      const th = item.table.headers.map(h => `<th>${esc(h)}</th>`).join('');
      const rows = item.table.rows.map(row => `<tr>${row.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('');
      return `<div class="bg-table-wrap"><table class="bg-table"><thead><tr>${th}</tr></thead><tbody>${rows}</tbody></table></div>`;
    }
    return '';
  }

  function openBasic(id) {
    const b = BASICS.find(x => x.id === id);
    if (!b) return;
    const overlay = document.getElementById('basicsOverlay');
    const panel = document.getElementById('basicsPanel');
    const sections = b.sections.map(s => `
      <div class="bg-section">
        <h3>${esc(s.h)}</h3>
        ${s.body.map(bodyItemHTML).join('')}
      </div>`).join('');
    panel.innerHTML = `
      <div class="rd-hero" style="aspect-ratio:auto;background:linear-gradient(135deg,var(--olive) 0%,var(--olive-dark) 100%);display:grid;place-items:center;padding:26px;">
        <div style="font-size:3.5rem">${b.icon}</div>
        <button class="rd-close" id="bgClose" title="Close">✕</button>
      </div>
      <div class="bg-body">
        <h2>${b.icon} ${esc(b.title)}</h2>
        <p class="intro">${esc(b.intro)}</p>
        ${sections}
      </div>`;
    panel.scrollTop = 0;
    panel.querySelector('#bgClose').addEventListener('click', closeBasic);
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeBasic() {
    document.getElementById('basicsOverlay').hidden = true;
    document.body.style.overflow = '';
  }

  // ---- view switching ----
  function getActiveView() {
    const v = document.querySelector('.view.active');
    return v ? v.id.replace('view-', '') : 'recipes';
  }
  function switchView(view) {
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + view));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-view') === view));
    if (view === 'favorites') renderFavorites();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---- filter chips ----
  function renderChips() {
    const row = document.getElementById('chipRow');
    row.innerHTML = FILTER_TAGS.map(([tag, label]) =>
      `<button class="chip${activeTags.has(tag) ? ' active' : ''}" data-tag="${tag}">${label}</button>`).join('');
    row.querySelectorAll('[data-tag]').forEach(chip => {
      chip.addEventListener('click', () => {
        const t = chip.getAttribute('data-tag');
        if (activeTags.has(t)) activeTags.delete(t); else activeTags.add(t);
        chip.classList.toggle('active');
        renderGrid();
      });
    });
  }

  // ---- init ----
  function init() {
    renderChips();
    renderGrid();
    renderBasicsGrid();
    window.Planner.init();

    // nav
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.getAttribute('data-view')));
    });
    document.getElementById('brandHome').addEventListener('click', () => switchView('recipes'));

    // category tabs
    document.querySelectorAll('.cat-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeCat = tab.getAttribute('data-cat');
        renderGrid();
      });
    });

    // search (debounced)
    let searchTimer;
    document.getElementById('searchBox').addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      const val = e.target.value.toLowerCase().trim();
      searchTimer = setTimeout(() => { search = val; renderGrid(); }, 120);
    });

    // clear filters
    document.getElementById('clearFilters').addEventListener('click', () => {
      activeCat = 'all'; activeTags.clear(); search = '';
      document.getElementById('searchBox').value = '';
      document.querySelectorAll('.cat-tab').forEach(t => t.classList.toggle('active', t.getAttribute('data-cat') === 'all'));
      renderChips();
      renderGrid();
    });

    // overlay: click backdrop or Esc to close
    document.getElementById('recipeOverlay').addEventListener('click', (e) => {
      if (e.target.id === 'recipeOverlay') closeRecipe();
    });
    document.getElementById('basicsOverlay').addEventListener('click', (e) => {
      if (e.target.id === 'basicsOverlay') closeBasic();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeRecipe(); closeBasic(); }
    });
  }

  document.addEventListener('DOMContentLoaded', init);

  return { openRecipe: openRecipe, switchView: switchView };
})();
