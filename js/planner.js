/* ============================================================
   Planner — builds the weekly plan, grocery list, and game plan.
   Rules baked in:
   - Red meat: at most ONE dinner per week, always a single
     "cook fresh tonight" day, never part of a repeated batch.
   - Fish: encouraged ~2x/week when enabled (heart-healthy).
   - Variety splits: 1 recipe (all week), 2 (4+3 / 3+2),
     3 (3+2+2 / 2+2+1), or max variety.
   ============================================================ */
window.Planner = (function () {
  'use strict';

  const SPLITS = {
    7: { '1': [7], '2': [4, 3], '3': [3, 2, 2], 'max': [2, 2, 1, 1, 1] },
    5: { '1': [5], '2': [3, 2], '3': [2, 2, 1], 'max': [1, 1, 1, 1, 1] },
  };
  const DAY_NAMES = {
    7: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    5: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  };
  const SECTION_ORDER = ['produce', 'meat-seafood', 'dairy-eggs', 'refrigerated', 'frozen', 'canned', 'pantry', 'bakery', 'spices'];
  const SECTION_LABELS = {
    produce: '🥬 Produce', 'meat-seafood': '🐟 Meat & Seafood', 'dairy-eggs': '🥚 Dairy & Eggs',
    refrigerated: '🧊 Refrigerated', frozen: '❄️ Frozen', canned: '🥫 Canned Goods',
    pantry: '🌾 Pantry & Dry Goods', bakery: '🍞 Bakery & Bread', spices: '🧂 Spices & Seasonings',
  };

  let plan = null;

  // ---------- daily nutrition goals ----------
  // Defaults chosen for a heart- and blood-sugar-friendly day: enough protein to
  // stay full, high fiber to steady blood sugar, and ceilings on sat fat and
  // sodium that matter for triglycerides. All editable and saved per browser.
  const DEFAULT_GOALS = { calories: 2000, protein: 90, fiber: 35, satFat: 20, sodium: 2300 };
  const GOAL_META = [
    { key: 'calories', label: 'Calories', unit: '', dir: 'target' },
    { key: 'protein', label: 'Protein', unit: 'g', dir: 'min' },
    { key: 'fiber', label: 'Fiber', unit: 'g', dir: 'min' },
    { key: 'satFat', label: 'Sat fat', unit: 'g', dir: 'max' },
    { key: 'sodium', label: 'Sodium', unit: 'mg', dir: 'max' },
  ];
  function loadGoals() {
    try {
      const g = JSON.parse(localStorage.getItem('pt_goals_v1') || '{}');
      return Object.assign({}, DEFAULT_GOALS, g);
    } catch (e) { return Object.assign({}, DEFAULT_GOALS); }
  }
  function saveGoals() { try { localStorage.setItem('pt_goals_v1', JSON.stringify(goals)); } catch (e) {} }
  let goals = loadGoals();

  // ---------- helpers ----------
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function byId(id) { return window.RECIPES.find(r => r.id === id); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  const FRACTIONS = [[0.125, '⅛'], [0.25, '¼'], [0.333, '⅓'], [0.375, '⅜'], [0.5, '½'], [0.625, '⅝'], [0.666, '⅔'], [0.667, '⅔'], [0.75, '¾'], [0.875, '⅞']];
  function fmtAmt(n) {
    if (n == null || isNaN(n)) return '';
    const whole = Math.floor(n + 1e-9);
    let frac = n - whole;
    let fracStr = '';
    if (frac > 0.05) {
      let best = null, bestDiff = 0.06;
      for (const [v, s] of FRACTIONS) {
        const d = Math.abs(frac - v);
        if (d < bestDiff) { bestDiff = d; best = s; }
      }
      if (best) fracStr = best;
      else return (Math.round(n * 100) / 100).toString();
    }
    if (whole === 0 && fracStr) return fracStr;
    if (!fracStr) return String(Math.round(n * 100) / 100);
    return whole + ' ' + fracStr;
  }

  // ---------- pools ----------
  function pool(category, opts) {
    return window.RECIPES.filter(r => {
      if (r.category !== category) return false;
      const t = r.tags || [];
      if (t.includes('red-meat')) return false; // red meat handled separately
      if (opts.veganOnly) return t.includes('vegan');
      if (t.includes('fish') && !opts.fish) return false;
      if (t.includes('chicken') && !opts.chicken) return false;
      return true;
    });
  }

  function pickRecipes(category, counts, opts) {
    let candidates = shuffle(pool(category, opts));
    if (!candidates.length) return [];
    const picks = [];
    // A recipe repeated 3+ days should hold up as leftovers — prefer meal-prep tagged.
    for (let i = 0; i < counts.length; i++) {
      const needMealPrep = counts[i] >= 3;
      let idx = candidates.findIndex(r =>
        !picks.includes(r.id) &&
        (!needMealPrep || (r.tags || []).includes('meal-prep') || (r.tags || []).includes('freezer-friendly') || (r.tags || []).includes('one-pot'))
      );
      if (idx === -1) idx = candidates.findIndex(r => !picks.includes(r.id));
      if (idx === -1) break;
      picks.push(candidates[idx].id);
    }
    return picks;
  }

  // ---------- plan generation ----------
  function generate(settings) {
    const days = settings.days;
    const opts = settings;

    const meals = {};
    [['breakfast', settings.varBreakfast], ['lunch', settings.varLunch], ['dinner', settings.varDinner]].forEach(([cat, variety]) => {
      const counts = SPLITS[days][variety] || SPLITS[days]['2'];
      let picks = pickRecipes(cat, counts, opts);

      // Fish nudge: when fish is on and dinner has 2+ recipes, make sure one pick is fish
      // (assigned to a shorter run — fish is best eaten within a day or two).
      if (cat === 'dinner' && opts.fish && !opts.veganOnly && counts.length >= 2) {
        const hasFish = picks.some(id => (byId(id).tags || []).includes('fish'));
        if (!hasFish) {
          const fishPool = shuffle(pool('dinner', opts).filter(r => (r.tags || []).includes('fish') && !picks.includes(r.id)));
          if (fishPool.length) picks[picks.length - 1] = fishPool[0].id; // smallest count slot
        }
      }

      // Lay recipes onto days in blocks: [4,3] -> AAAABBB
      const row = [];
      picks.forEach((id, i) => { for (let k = 0; k < (counts[i] || 0) && row.length < days; k++) row.push(id); });
      while (row.length < days) row.push(picks[picks.length - 1] || null);
      meals[cat] = row;
    });

    // One red-meat night: replace the final day's dinner (grill night!) — cooked fresh, never batched.
    let redMeatDay = -1;
    if (opts.redMeat && !opts.veganOnly) {
      const rmPool = shuffle(window.RECIPES.filter(r => r.category === 'dinner' && (r.tags || []).includes('red-meat')));
      if (rmPool.length) {
        redMeatDay = days - 1;
        meals.dinner[redMeatDay] = rmPool[0].id;
      }
    }

    const snackPool = shuffle(pool('snack', opts));
    const snacks = snackPool.slice(0, settings.snackCount).map(r => r.id);

    plan = { days, people: settings.people, meals, redMeatDay, snacks, settings };
    save();
    return plan;
  }

  function swapCell(cat, dayIdx) {
    if (!plan) return;
    const oldId = plan.meals[cat][dayIdx];
    const old = byId(oldId);
    const isRedMeat = (old.tags || []).includes('red-meat');
    let candidates;
    if (isRedMeat) {
      candidates = window.RECIPES.filter(r => r.category === 'dinner' && (r.tags || []).includes('red-meat') && r.id !== oldId);
    } else {
      const used = new Set(plan.meals[cat]);
      candidates = pool(cat, plan.settings).filter(r => !used.has(r.id));
    }
    if (!candidates.length) return;
    const next = shuffle(candidates)[0].id;
    // Swap the recipe everywhere it appears in this row (keeps the batch-cooking split intact)
    plan.meals[cat] = plan.meals[cat].map(id => (id === oldId ? next : id));
    save();
  }

  function swapSnack(idx) {
    if (!plan) return;
    const used = new Set(plan.snacks);
    const candidates = pool('snack', plan.settings).filter(r => !used.has(r.id));
    if (!candidates.length) return;
    plan.snacks[idx] = shuffle(candidates)[0].id;
    save();
  }

  function save() { try { localStorage.setItem('pt_plan_v1', JSON.stringify(plan)); } catch (e) {} }
  function load() {
    try {
      const raw = localStorage.getItem('pt_plan_v1');
      if (!raw) return null;
      const p = JSON.parse(raw);
      // sanity: all ids must still exist
      const ok = ['breakfast', 'lunch', 'dinner'].every(c => (p.meals[c] || []).every(id => !id || byId(id)));
      if (!ok) return null;
      plan = p;
      return plan;
    } catch (e) { return null; }
  }

  // ---------- grocery list ----------
  function recipeUsage() {
    // -> Map recipeId -> daysUsed (0 = snack, counts as one batch)
    const usage = new Map();
    ['breakfast', 'lunch', 'dinner'].forEach(cat => {
      plan.meals[cat].forEach(id => { if (id) usage.set(id, (usage.get(id) || 0) + 1); });
    });
    return usage;
  }

  function batchesFor(recipe, daysUsed) {
    const servingsNeeded = daysUsed * plan.people;
    return Math.max(1, Math.ceil(servingsNeeded / (recipe.servings || 4)));
  }

  // Merge grocery-list variants that are the same purchase: prep descriptors
  // (grated/shredded/chopped…) describe how you cut something you buy whole, so
  // they collapse. Product descriptors (fresh/frozen/canned/dried) are kept —
  // you shop for those separately.
  const PREP_DESCRIPTORS = /^(grated|shredded|chopped|sliced|crumbled|minced)\s+/;
  const ITEM_SYNONYMS = {
    'parmesan': 'parmesan cheese',
    'feta': 'feta cheese',
    'mozzarella': 'part-skim mozzarella',
    'green onions': 'green onion',
    'scallion': 'green onion',
    'scallions': 'green onion',
    'cilantro': 'fresh cilantro',
    'parsley': 'fresh parsley',
    'basil': 'fresh basil',
  };
  function canonicalItem(name) {
    let n = (name || '').toLowerCase().trim();
    let prev;
    do { prev = n; n = n.replace(PREP_DESCRIPTORS, ''); } while (n !== prev);
    return ITEM_SYNONYMS[n] || n;
  }

  function groceryList() {
    const agg = new Map(); // key: canonicalItem|unit -> {item, unit, amount, section}
    const addIngredients = (recipe, batches) => {
      (recipe.ingredients || []).forEach(ing => {
        const canon = canonicalItem(ing.item);
        const key = canon + '|' + (ing.unit || '');
        if (!agg.has(key)) agg.set(key, { item: canon, unit: ing.unit, amount: 0, section: ing.section || 'pantry' });
        agg.get(key).amount += (ing.amount || 0) * batches;
      });
    };
    recipeUsage().forEach((daysUsed, id) => {
      const r = byId(id);
      if (r) addIngredients(r, batchesFor(r, daysUsed));
    });
    plan.snacks.forEach(id => { const r = byId(id); if (r) addIngredients(r, 1); });

    const bySection = {};
    agg.forEach(entry => {
      if (!bySection[entry.section]) bySection[entry.section] = [];
      bySection[entry.section].push(entry);
    });
    Object.values(bySection).forEach(list => list.sort((a, b) => a.item.localeCompare(b.item)));
    return bySection;
  }

  // ---------- nutrition totals ----------
  const METRICS = ['calories', 'protein', 'carbs', 'fiber', 'sugar', 'fat', 'satFat', 'sodium'];
  function emptyTotals() { const o = {}; METRICS.forEach(m => o[m] = 0); return o; }
  function addNutrition(target, n) { METRICS.forEach(m => { target[m] += (n && n[m]) || 0; }); }

  // One person's meals for a given day (breakfast + lunch + dinner), no snacks.
  function dayMealTotals(d) {
    const t = emptyTotals();
    ['breakfast', 'lunch', 'dinner'].forEach(cat => {
      const r = byId(plan.meals[cat][d]);
      if (r) addNutrition(t, r.nutrition);
    });
    return t;
  }
  // A day's snacks = one serving of each snack the week has on hand.
  function dailySnackTotals() {
    const t = emptyTotals();
    plan.snacks.forEach(id => { const r = byId(id); if (r) addNutrition(t, r.nutrition); });
    return t;
  }
  // Average day across the week, including snacks — what we grade against goals.
  function weekAverageWithSnacks() {
    const sum = emptyTotals();
    const snacks = dailySnackTotals();
    for (let d = 0; d < plan.days; d++) {
      const day = dayMealTotals(d);
      METRICS.forEach(m => { sum[m] += day[m] + snacks[m]; });
    }
    const avg = emptyTotals();
    METRICS.forEach(m => { avg[m] = Math.round(sum[m] / plan.days); });
    return avg;
  }
  // Is a value on the good side of its goal? dir: min (>=), max (<=), target (within 15%).
  function meetsGoal(key, val) {
    const g = goals[key], meta = GOAL_META.find(x => x.key === key);
    if (!meta || !g) return null;
    if (meta.dir === 'min') return val >= g;
    if (meta.dir === 'max') return val <= g;
    return Math.abs(val - g) / g <= 0.15;
  }

  // ---------- plain-text export ----------
  function fmtAmtAscii(n) {
    if (n == null || isNaN(n)) return '';
    const r = Math.round(n * 100) / 100;
    return (r % 1 === 0) ? String(r) : String(r);
  }
  function groceryText() {
    const sections = groceryList();
    const lines = [];
    lines.push('THE PALERMO TABLE — SHOPPING LIST');
    lines.push('For ' + plan.people + ' ' + (plan.people === 1 ? 'person' : 'people') + ', ' + plan.days + ' days');
    lines.push('');
    SECTION_ORDER.forEach(sec => {
      const items = sections[sec];
      if (!items || !items.length) return;
      const label = (SECTION_LABELS[sec] || sec).replace(/[^\x20-\x7E]/g, '').trim().toUpperCase();
      lines.push(label);
      items.forEach(it => lines.push('  [ ] ' + fmtAmtAscii(it.amount) + ' ' + it.unit + '  ' + it.item));
      lines.push('');
    });
    return lines.join('\n');
  }
  function downloadText(filename, text) {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  function copyText(text, btn) {
    const done = () => { if (btn) { const o = btn.textContent; btn.textContent = '✓ Copied!'; setTimeout(() => btn.textContent = o, 1600); } };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallback());
    } else { fallback(); }
    function fallback() {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.focus(); ta.select();
      try { document.execCommand('copy'); done(); }
      catch (e) { if (btn) btn.textContent = 'Use Download instead'; }
      document.body.removeChild(ta);
    }
  }

  // ---------- rendering ----------
  function mealEmoji(cat) { return cat === 'breakfast' ? '☀️' : cat === 'lunch' ? '🥗' : '🍲'; }

  function renderPlanTable() {
    const names = DAY_NAMES[plan.days];
    let html = '<div class="plan-table-wrap"><table class="plan-table"><thead><tr><th></th>';
    names.forEach(n => { html += `<th>${n.slice(0, 3)}</th>`; });
    html += '</tr></thead><tbody>';

    ['breakfast', 'lunch', 'dinner'].forEach(cat => {
      html += `<tr><td class="meal-label">${mealEmoji(cat)} ${cat[0].toUpperCase() + cat.slice(1)}</td>`;
      plan.meals[cat].forEach((id, di) => {
        const r = byId(id);
        if (!r) { html += '<td><div class="plan-cell">—</div></td>'; return; }
        const isRM = (r.tags || []).includes('red-meat');
        const isFish = (r.tags || []).includes('fish');
        const cellCls = isRM ? ' special' : (isFish ? ' fish-cell' : '');
        html += `<td><div class="plan-cell${cellCls}">
          <div class="pc-name" data-open="${r.id}">${isRM ? '🥩 ' : ''}${isFish ? '🐟 ' : ''}${esc(r.name)}</div>
          <div class="pc-kcal">${r.nutrition.calories} cal · ${r.nutrition.protein}g protein · ${r.nutrition.fiber}g fiber</div>
          <button class="pc-swap" data-swap="${cat}" data-day="${di}" title="Swap for something else">🎲 swap</button>
        </div></td>`;
      });
      html += '</tr>';
    });

    // Day totals (meals only, per person). Green tint when the day hits both
    // the protein and fiber goals — the two that matter most for staying full
    // and steady.
    html += '<tr class="day-totals"><td class="meal-label">Day totals*</td>';
    for (let d = 0; d < plan.days; d++) {
      const t = dayMealTotals(d);
      const good = meetsGoal('fiber', t.fiber); // fiber is the blood-sugar hero and meals-only can reach it
      html += `<td class="${good ? 'day-good' : ''}">${t.calories} cal<br>${t.protein}g pro · ${t.fiber}g fib<br>${t.carbs}g carb · ${t.satFat}g sat</td>`;
    }
    html += '</tr></tbody></table></div>';
    html += '<div class="swipe-hint">👈 Swipe the plan sideways to see all ' + plan.days + ' days 👉</div>';
    html += '<p class="sub" style="margin-top:8px">*One serving of each meal, per person, before snacks. Green days hit your daily fiber goal — the key number for steady blood sugar. Protein and the rest are graded (with snacks) in the goals section below. 🥩 red meat night is cooked fresh that day · 🐟 fish cells are your omega-3 days.</p>';
    return html;
  }

  function renderSnacks() {
    if (!plan.snacks.length) return '';
    let html = '<div class="plan-section"><h3>🥜 This week\'s snacks</h3><p class="sub">Prep once, snack all week.</p><div class="snack-strip">';
    plan.snacks.forEach((id, i) => {
      const r = byId(id);
      if (!r) return;
      html += `<div class="snack-chip"><span data-open="${r.id}">${esc(r.name)}</span>
        <button class="btn btn-sm btn-secondary" data-swapsnack="${i}" title="Swap">🎲</button></div>`;
    });
    html += '</div></div>';
    return html;
  }

  function renderGoals() {
    const avg = weekAverageWithSnacks();
    // editable goal inputs
    const inputs = GOAL_META.map(m => `
      <label class="goal-input">
        <span>${m.label}${m.dir === 'min' ? ' (min)' : m.dir === 'max' ? ' (max)' : ''}</span>
        <input type="number" min="0" step="${m.key === 'sodium' ? 50 : m.key === 'calories' ? 25 : 1}" data-goal="${m.key}" value="${goals[m.key]}">${m.unit ? `<em>${m.unit}</em>` : ''}
      </label>`).join('');
    // average-vs-goal badges
    const tiles = GOAL_META.map(m => {
      const val = avg[m.key];
      const ok = meetsGoal(m.key, val);
      const cls = ok === null ? '' : (ok ? 'ok' : 'off');
      const arrow = m.dir === 'min' ? '≥' : m.dir === 'max' ? '≤' : '~';
      return `<div class="avg-tile ${cls}">
        <b>${val}${m.unit}</b>
        <span>${m.label}</span>
        <small>goal ${arrow} ${goals[m.key]}${m.unit} ${ok === null ? '' : ok ? '✓' : '⚠'}</small>
      </div>`;
    }).join('');
    return `<div class="plan-section goals-section">
      <h3>🎯 Daily nutrition vs. your goals</h3>
      <p class="sub">Average per person per day, including this week's snacks. Adjust your goals and the plan re-grades instantly.</p>
      <div class="avg-grid">${tiles}</div>
      <details class="goals-editor">
        <summary>⚙️ Edit my daily goals</summary>
        <div class="goal-inputs">${inputs}</div>
        <p class="sub" style="margin-top:6px">Saved in this browser. Defaults are a heart- and blood-sugar-friendly starting point — your doctor or dietitian can help you dial in the right numbers.</p>
      </details>
    </div>`;
  }

  function renderGrocery() {
    const sections = groceryList();
    let html = `<div class="plan-section grocery-plan-section">
      <h3>🛒 Grocery list</h3>
      <p class="sub">Everything for the week, combined across recipes and scaled for ${plan.people} ${plan.people === 1 ? 'person' : 'people'} — one Walmart/Aldi run. Check items off as you shop.</p>
      <div class="plan-actions-bar" style="margin-bottom:14px">
        <button class="btn btn-secondary" id="btnPrintGrocery">🖨️ Print list</button>
        <button class="btn btn-secondary" id="btnCopyGrocery">📋 Copy for phone</button>
        <button class="btn btn-secondary" id="btnDownloadGrocery">⬇️ Download .txt</button>
      </div>
      <div class="grocery-grid">`;
    SECTION_ORDER.forEach(sec => {
      const items = sections[sec];
      if (!items || !items.length) return;
      html += `<div class="grocery-section"><h4>${SECTION_LABELS[sec] || sec}</h4>`;
      items.forEach(it => {
        const amt = fmtAmt(it.amount);
        html += `<label><input type="checkbox"><span><span class="g-amt">${amt} ${esc(it.unit)}</span> ${esc(it.item)}</span></label>`;
      });
      html += '</div>';
    });
    html += '</div></div>';
    return html;
  }

  function renderGamePlan() {
    const usage = recipeUsage();
    const prepAhead = [], cookFresh = [];
    usage.forEach((daysUsed, id) => {
      const r = byId(id);
      if (!r) return;
      const t = r.tags || [];
      const batches = batchesFor(r, daysUsed);
      const entry = { r, daysUsed, batches };
      // Fish and red meat taste best cooked fresh; smoothies get blended day-of.
      if (t.includes('fish') || t.includes('red-meat') || t.includes('smoothie') || daysUsed === 1) cookFresh.push(entry);
      else prepAhead.push(entry);
    });
    prepAhead.sort((a, b) => b.daysUsed - a.daysUsed);

    // staples detection
    const staples = new Set();
    usage.forEach((d, id) => {
      const r = byId(id);
      (r && r.ingredients || []).forEach(ing => {
        const it = (ing.item || '').toLowerCase();
        if (it.includes('brown rice')) staples.add('Start a big batch of brown rice in the rice cooker — it feeds several meals this week.');
        if (it.includes('quinoa')) staples.add('Cook quinoa in the rice cooker (1 cup quinoa : 1¾ cups water) while you prep.');
        if (it.includes('dried') && (it.includes('bean') || it.includes('chickpea') || it.includes('lentil'))) staples.add('Pressure-cook dried beans in the Instant Pot (see Basics → How to Cook Dried Beans).');
      });
    });

    let html = '<div class="plan-section"><h3>👨‍🍳 Cook-day game plan</h3><p class="sub">How to knock most of the week out in one prep session.</p><div class="gameplan">';

    html += '<div class="gp-card"><h4>1️⃣ Prep-day batch cooking</h4><ul>';
    if (staples.size) staples.forEach(s => { html += `<li><b>First:</b> ${s}</li>`; });
    if (prepAhead.length) {
      prepAhead.forEach(({ r, daysUsed, batches }) => {
        html += `<li><span class="pc-name" data-open="${r.id}" style="cursor:pointer">${esc(r.name)}</span> — make ${batches} batch${batches > 1 ? 'es' : ''} (${batches * (r.servings || 4)} servings, covers ${daysUsed} day${daysUsed > 1 ? 's' : ''})</li>`;
      });
    } else {
      html += '<li>Nothing to batch — you chose max variety, so most meals cook day-of.</li>';
    }
    html += '</ul><p class="gp-note">Cooked meals keep 4 days in the fridge — freeze portions for days 5+, or split your prep into two mini-sessions (e.g. Sunday and Wednesday).</p></div>';

    html += '<div class="gp-card"><h4>2️⃣ Cook fresh day-of</h4><ul>';
    if (cookFresh.length) {
      cookFresh.forEach(({ r }) => {
        const t = r.tags || [];
        const why = t.includes('red-meat') ? '🥩 red meat night — worth firing up the grill'
          : t.includes('fish') ? '🐟 fish is best the day it\'s cooked'
          : t.includes('smoothie') ? '🥤 blend fresh each morning (2 min)'
          : 'quick enough to make day-of';
        html += `<li><span class="pc-name" data-open="${r.id}" style="cursor:pointer">${esc(r.name)}</span> — ${why}</li>`;
      });
    } else {
      html += '<li>Nothing! Every meal this week comes from your prep session.</li>';
    }
    html += '</ul></div>';

    html += `<div class="gp-card"><h4>3️⃣ Storage cheat sheet</h4><ul>
      <li><b>Fridge:</b> cooked grains &amp; beans 4 days · cooked meals 3–4 days · overnight oats 4 days</li>
      <li><b>Freezer:</b> soups, chilis, burritos &amp; cooked beans 3 months — label with the date</li>
      <li><b>Reheat:</b> soups on the stove; grain bowls &amp; burritos in the air fryer (crispy!) or microwave with a splash of water</li>
      <li><b>Smoothie hack:</b> pre-bag fruit portions in the freezer — morning smoothie takes 2 minutes</li>
    </ul></div>`;

    html += '</div></div>';
    return html;
  }

  function renderAll(container) {
    if (!plan) { container.innerHTML = ''; return; }
    container.innerHTML =
      '<div class="plan-section"><div class="week-head"><div><h3>📆 Your week</h3><p class="sub">Click any meal to see the recipe · hover a cell to swap it.</p></div>' +
      '<button class="btn btn-secondary" id="btnPrintWeek">🖨️ Print / Save PDF</button></div>' +
      renderPlanTable() + '</div>' +
      renderGoals() +
      renderSnacks() +
      renderGamePlan() +
      renderGrocery();

    container.querySelectorAll('[data-open]').forEach(el => {
      el.addEventListener('click', () => window.App.openRecipe(el.getAttribute('data-open')));
    });
    container.querySelectorAll('[data-swap]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        swapCell(btn.getAttribute('data-swap'), parseInt(btn.getAttribute('data-day'), 10));
        renderAll(container);
      });
    });
    container.querySelectorAll('[data-swapsnack]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        swapSnack(parseInt(btn.getAttribute('data-swapsnack'), 10));
        renderAll(container);
      });
    });
    // editable goals -> save and re-grade
    container.querySelectorAll('[data-goal]').forEach(inp => {
      inp.addEventListener('change', () => {
        const k = inp.getAttribute('data-goal');
        const v = parseInt(inp.value, 10);
        if (!isNaN(v) && v >= 0) { goals[k] = v; saveGoals(); renderAll(container); }
      });
    });
    // grocery list exports
    const printGrocery = container.querySelector('#btnPrintGrocery');
    if (printGrocery) printGrocery.addEventListener('click', () => {
      document.body.classList.add('print-grocery');
      window.print();
      setTimeout(() => document.body.classList.remove('print-grocery'), 400);
    });
    const copyGrocery = container.querySelector('#btnCopyGrocery');
    if (copyGrocery) copyGrocery.addEventListener('click', () => copyText(groceryText(), copyGrocery));
    const dlGrocery = container.querySelector('#btnDownloadGrocery');
    if (dlGrocery) dlGrocery.addEventListener('click', () => downloadText('palermo-table-shopping-list.txt', groceryText()));
    // print / save-PDF whole week
    const printWeek = container.querySelector('#btnPrintWeek');
    if (printWeek) printWeek.addEventListener('click', () => window.print());
  }

  // ---------- wiring ----------
  function readSettings() {
    const segVal = (id) => parseInt(document.querySelector('#' + id + ' button.active').getAttribute('data-val'), 10);
    return {
      days: segVal('segDays'),
      people: segVal('segPeople'),
      varBreakfast: document.getElementById('varBreakfast').value,
      varLunch: document.getElementById('varLunch').value,
      varDinner: document.getElementById('varDinner').value,
      snackCount: parseInt(document.getElementById('snackCount').value, 10),
      fish: document.getElementById('togFish').checked,
      chicken: document.getElementById('togChicken').checked,
      redMeat: document.getElementById('togRedMeat').checked,
      veganOnly: document.getElementById('togVeganOnly').checked,
    };
  }

  function applySettings(s) {
    if (!s) return;
    const setSeg = (id, val) => {
      document.querySelectorAll('#' + id + ' button').forEach(b =>
        b.classList.toggle('active', b.getAttribute('data-val') == val));
    };
    setSeg('segDays', s.days); setSeg('segPeople', s.people);
    document.getElementById('varBreakfast').value = s.varBreakfast || '2';
    document.getElementById('varLunch').value = s.varLunch || '2';
    document.getElementById('varDinner').value = s.varDinner || '3';
    document.getElementById('snackCount').value = String(s.snackCount != null ? s.snackCount : 2);
    document.getElementById('togFish').checked = !!s.fish;
    document.getElementById('togChicken').checked = !!s.chicken;
    document.getElementById('togRedMeat').checked = !!s.redMeat;
    document.getElementById('togVeganOnly').checked = !!s.veganOnly;
  }

  function init() {
    const result = document.getElementById('planResult');

    document.querySelectorAll('.seg').forEach(seg => {
      seg.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          seg.querySelectorAll('button').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        });
      });
    });

    const veganTog = document.getElementById('togVeganOnly');
    const depTogs = ['togFish', 'togChicken', 'togRedMeat'];
    veganTog.addEventListener('change', () => {
      depTogs.forEach(id => {
        const el = document.getElementById(id);
        el.disabled = veganTog.checked;
        if (veganTog.checked) el.checked = false;
      });
    });

    document.getElementById('btnGenerate').addEventListener('click', () => {
      generate(readSettings());
      renderAll(result);
      document.getElementById('btnReroll').hidden = false;
      result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    document.getElementById('btnReroll').addEventListener('click', () => {
      generate(readSettings());
      renderAll(result);
    });

    // restore a saved plan
    const saved = load();
    if (saved) {
      applySettings(saved.settings);
      renderAll(result);
      document.getElementById('btnReroll').hidden = false;
    }
  }

  return { init: init, fmtAmt: fmtAmt };
})();
