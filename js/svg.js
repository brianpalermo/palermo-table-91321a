/* ============================================================
   FoodArt — flat-illustration SVG scenes for every recipe type.
   Every recipe gets art keyed by its "img" field; a hash of the
   recipe id shifts the backdrop so repeats still look distinct.
   Swap in real photos anytime by adding a "photo" field with a
   file path to any recipe — the app will prefer it automatically.
   ============================================================ */
window.FoodArt = (function () {
  'use strict';

  function hash(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) >>> 0; }
    return h;
  }

  const BGS = ['#f6e8d6', '#e9eed9', '#fdeedd', '#e3eeee', '#f7ecd4', '#f3e3dd', '#ede9dc', '#e8ecdf'];
  const ACCENTS = ['#e8d3b8', '#d8e0c0', '#f4dcc2', '#cfe0e0', '#eeddb4', '#e6cdc4', '#ddd6c2', '#d5dcc4'];

  // shared bits -------------------------------------------------
  const C = {
    cream: '#fff6e8', creamD: '#f0e2c8', green: '#7ea25c', greenD: '#5a7a3e', greenL: '#a8c284',
    red: '#d0543c', redD: '#a83e2a', tomato: '#e06248', orange: '#e8924a', yellow: '#eec25c',
    tan: '#dbb98a', tanD: '#c09a62, ', brown: '#9a6b42', brownD: '#7a5232', salmon: '#ef8a6d', salmonD: '#d96a4c',
    white: '#fdfaf2', gray: '#8f8f8f', grayD: '#6e6e6e', purple: '#8d6aa8', berry: '#7a4a8c',
    blue: '#6d94b8', pink: '#e8a0b4', olive: '#6b7a3f', choc: '#6b4a32'
  };
  C.tanD = '#c09a62';

  function steam(x, y, s) {
    s = s || 1;
    const p = (dx) => `M${x + dx} ${y} c ${-6 * s} ${-8 * s}, ${6 * s} ${-14 * s}, 0 ${-22 * s}`;
    return `<path d="${p(-10)}" stroke="#ffffff" stroke-width="${3.5 * s}" fill="none" opacity=".7" stroke-linecap="round"/>
            <path d="${p(6)}" stroke="#ffffff" stroke-width="${3.5 * s}" fill="none" opacity=".55" stroke-linecap="round"/>`;
  }
  function plate(cx, cy, rx, ry) {
    ry = ry || rx * 0.32;
    return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${C.white}" stroke="#e2d5bc" stroke-width="2"/>
            <ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.78}" ry="${ry * 0.72}" fill="none" stroke="#eee2ca" stroke-width="2"/>`;
  }
  function bowl(cx, cy, w, fill, rim) {
    const r = w / 2;
    return `<path d="M${cx - r} ${cy} a ${r} ${r * 0.72} 0 0 0 ${w} 0 z" fill="${fill}"/>
            <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.22}" fill="${rim || '#ffffff'}" opacity=".35"/>
            <path d="M${cx - r * 0.4} ${cy + r * 0.62} h ${r * 0.8} l ${-r * 0.1} ${r * 0.12} h ${-r * 0.6} z" fill="rgba(0,0,0,.12)"/>`;
  }
  function liquid(cx, cy, w, fill) {
    return `<ellipse cx="${cx}" cy="${cy}" rx="${w / 2 - 6}" ry="${w * 0.085}" fill="${fill}"/>`;
  }
  function dots(cx, cy, spreadX, spreadY, n, colors, r, seed) {
    let out = '';
    let h = seed || 7;
    for (let i = 0; i < n; i++) {
      h = (h * 1103515245 + 12345) >>> 0;
      const dx = ((h % 1000) / 1000 - 0.5) * spreadX;
      h = (h * 1103515245 + 12345) >>> 0;
      const dy = ((h % 1000) / 1000 - 0.5) * spreadY;
      const col = colors[i % colors.length];
      out += `<circle cx="${cx + dx}" cy="${cy + dy}" r="${r}" fill="${col}"/>`;
    }
    return out;
  }
  function leaf(x, y, rot, col, s) {
    s = s || 1;
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0 C 6 -8, 14 -8, 18 0 C 14 8, 6 8, 0 0 z" fill="${col || C.green}"/><line x1="2" y1="0" x2="16" y2="0" stroke="#ffffff" stroke-width="1" opacity=".5"/></g>`;
  }
  function lemonWedge(x, y, rot) {
    return `<g transform="translate(${x} ${y}) rotate(${rot || 0})">
      <path d="M-14 0 a 14 14 0 0 1 28 0 z" fill="#f3d55c"/>
      <path d="M-11 -1.5 a 11 11 0 0 1 22 0 z" fill="#f9ea9a"/>
      <line x1="0" y1="-1" x2="0" y2="-10" stroke="#f3d55c" stroke-width="1.6"/>
      <line x1="-6" y1="-1" x2="-8" y2="-8" stroke="#f3d55c" stroke-width="1.6"/>
      <line x1="6" y1="-1" x2="8" y2="-8" stroke="#f3d55c" stroke-width="1.6"/></g>`;
  }

  // scenes ------------------------------------------------------
  const S = {};

  S.smoothie = (id) => {
    const flavors = [C.pink, C.berry, '#8fae5c', C.orange, '#c46a8c', C.choc];
    const f = flavors[hash(id) % flavors.length];
    return `
      <g transform="translate(160 32)">
        <path d="M-34 10 L-26 130 a8 8 0 0 0 8 7 h36 a8 8 0 0 0 8 -7 L34 10 z" fill="#ffffff" opacity=".45"/>
        <path d="M-31 26 L-25 128 a7 7 0 0 0 7 6 h36 a7 7 0 0 0 7 -6 L31 26 z" fill="${f}"/>
        <ellipse cx="0" cy="26" rx="31" ry="8" fill="#ffffff" opacity=".55"/>
        <rect x="8" y="-26" width="7" height="70" rx="3.5" fill="${C.red}" transform="rotate(8 11 -26)"/>
        <circle cx="-18" cy="14" r="9" fill="#f3d55c"/>
        <circle cx="-18" cy="14" r="5.5" fill="#f9ea9a"/>
        <circle cx="24" cy="52" r="5" fill="#ffffff" opacity=".5"/>
        <circle cx="20" cy="72" r="3.5" fill="#ffffff" opacity=".4"/>
      </g>
      <circle cx="72" cy="150" r="10" fill="${C.berry}"/><circle cx="92" cy="160" r="8" fill="${C.red}"/>
      <circle cx="248" cy="152" r="9" fill="${C.berry}"/><circle cx="230" cy="162" r="7" fill="${C.pink}"/>`;
  };

  S.jar = (id, layers) => {
    layers = layers || [C.creamD, C.pink, C.cream];
    const lh = 84 / layers.length;
    let fills = '';
    layers.forEach((col, i) => {
      fills += `<rect x="-30" y="${34 + i * lh}" width="60" height="${lh + 1}" fill="${col}"/>`;
    });
    return `
      <g transform="translate(160 30)">
        <rect x="-34" y="24" width="68" height="100" rx="12" fill="#ffffff" opacity=".4"/>
        <g>${fills}</g>
        <rect x="-34" y="24" width="68" height="100" rx="12" fill="none" stroke="#d8c9ac" stroke-width="2.5"/>
        <rect x="-38" y="8" width="76" height="16" rx="6" fill="${C.tan}"/>
        <rect x="-38" y="12" width="76" height="4" fill="rgba(0,0,0,.12)"/>
        <circle cx="-10" cy="44" r="4.5" fill="${C.berry}"/><circle cx="8" cy="40" r="4" fill="${C.red}"/><circle cx="0" cy="48" r="3.5" fill="${C.berry}"/>
        <rect x="40" y="40" width="6" height="66" rx="3" fill="#c9b489" transform="rotate(-10 43 40)"/>
        <ellipse cx="30" cy="112" rx="12" ry="7" fill="#c9b489" transform="rotate(-14 30 112)"/>
      </g>`;
  };
  S['overnight-oats'] = (id) => S.jar(id, [C.creamD, C.pink, C.creamD, C.cream]);
  S.chia = (id) => S.jar(id, ['#efe6d2', C.berry, '#efe6d2']) + dots(160, 90, 44, 60, 26, ['#5a5248'], 1.6, hash(id));
  S.parfait = (id) => `
    <g transform="translate(160 26)">
      <path d="M-30 20 L-22 118 a8 8 0 0 0 8 7 h28 a8 8 0 0 0 8 -7 L30 20 z" fill="#ffffff" opacity=".45"/>
      <path d="M-27 30 L-24 62 h48 l3 -32 z" fill="${C.cream}"/>
      <path d="M-24 62 L-22 90 h44 l2 -28 z" fill="${C.pink}"/>
      <path d="M-22 90 L-20 116 a7 7 0 0 0 7 6 h26 a7 7 0 0 0 7 -6 l2 -26 z" fill="${C.cream}"/>
      <circle cx="-8" cy="22" r="6" fill="${C.berry}"/><circle cx="8" cy="18" r="5.5" fill="${C.red}"/><circle cx="0" cy="26" r="4.5" fill="${C.berry}"/>
      ${dots(0, 76, 36, 16, 8, ['#b8934e', '#9a7a3e'], 2, hash(id))}
    </g>`;

  const hotBowl = (contents, steamOn) => `
    <g transform="translate(160 96)">
      ${steamOn ? steam(0, -28, 1.1) : ''}
      ${bowl(0, 0, 150, '#e0d7c2')}
      ${contents}
    </g>`;
  S.oatmeal = (id) => hotBowl(`${liquid(0, 0, 138, C.creamD)}
      ${dots(0, -2, 80, 14, 9, [C.berry, C.red, C.berry], 4.5, hash(id))}
      ${dots(0, 2, 90, 12, 8, ['#b8934e'], 2.2, hash(id) + 3)}`, true);
  S.soup = (id) => hotBowl(`${liquid(0, 0, 138, C.orange)}
      ${dots(0, 0, 84, 14, 7, [C.green, C.yellow, '#f0f0e0'], 3.4, hash(id))}
      <path d="M40 -6 q 30 -24 44 -50" stroke="#c9b489" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="86" cy="-58" rx="9" ry="6" fill="#c9b489" transform="rotate(30 86 -58)"/>`, true);
  S.stew = (id) => hotBowl(`${liquid(0, 0, 138, '#b0603c')}
      ${dots(0, -1, 86, 13, 9, [C.orange, C.tan, C.greenL, '#8a4a30'], 4.6, hash(id))}`, true);
  S.chili = (id) => hotBowl(`${liquid(0, 0, 138, '#9c3e28')}
      ${dots(0, -1, 84, 12, 11, ['#6e2a1a', C.red, '#5a2214'], 3.6, hash(id))}
      ${dots(0, -4, 70, 8, 6, [C.greenL], 2, hash(id) + 9)}
      <ellipse cx="-30" cy="-6" rx="12" ry="4" fill="#f6f2e6"/>`, true);
  S.curry = (id) => `
    <g transform="translate(120 98)">
      ${steam(0, -26, 1)}
      ${bowl(0, 0, 118, '#ddd2ba')}
      ${liquid(0, 0, 108, C.orange)}
      ${dots(0, -1, 62, 11, 7, [C.tan, C.yellow, '#c8742e'], 3.8, hash(id))}
      ${dots(0, -4, 56, 8, 5, [C.greenL], 1.8, hash(id) + 5)}
    </g>
    <g transform="translate(238 100)">
      ${bowl(0, 0, 84, '#ddd2ba')}
      <path d="M-34 -2 a 34 14 0 0 1 68 0 a 34 10 0 0 1 -68 0 z" fill="${C.cream}"/>
      ${dots(0, -6, 44, 8, 6, ['#efe4cc'], 2, 3)}
    </g>`;
  S['grain-bowl'] = (id) => hotBowl(`
      <path d="M-69 0 a 69 26 0 0 1 138 0 z" fill="${C.creamD}"/>
      <path d="M-69 0 a 69 26 0 0 1 46 -22 l 8 22 z" fill="${C.greenL}"/>
      <path d="M69 0 a 69 26 0 0 0 -46 -22 l -8 22 z" fill="${C.tomato}"/>
      ${dots(-38, -6, 30, 10, 5, [C.green], 3, hash(id))}
      ${dots(38, -6, 30, 10, 5, ['#c23e2a'], 3.2, hash(id) + 1)}
      ${dots(0, -10, 34, 8, 6, [C.tan, '#c8a262'], 3.4, hash(id) + 2)}
      <path d="M-14 -18 C -10 -26, 10 -26, 14 -18 C 10 -10, -10 -10, -14 -18 z" fill="${C.green}"/>`, false);
  S['rice-bowl'] = (id) => hotBowl(`
      <path d="M-66 0 a 66 24 0 0 1 132 0 z" fill="${C.cream}"/>
      ${dots(0, -8, 100, 12, 8, ['#efe4cc'], 2.4, hash(id))}
      ${dots(0, -6, 90, 10, 7, [C.orange, C.green, C.tan], 4, hash(id) + 4)}
      ${dots(0, -14, 60, 6, 4, ['#3e5a2e'], 2, hash(id) + 8)}`, true);
  S.salad = (id) => `
    <g transform="translate(160 92)">
      ${bowl(0, 0, 168, '#e0d7c2')}
      ${leaf(-58, -12, -30, C.green, 1.3)}${leaf(-20, -22, 10, C.greenL, 1.4)}${leaf(20, -18, -14, C.green, 1.3)}${leaf(48, -8, 24, C.greenL, 1.2)}
      ${leaf(-40, -4, 14, C.greenL, 1.2)}${leaf(6, -6, 30, C.green, 1.25)}
      ${dots(0, -12, 100, 16, 6, [C.tomato], 5, hash(id))}
      ${dots(0, -8, 90, 12, 6, [C.tan], 3.6, hash(id) + 2)}
      ${dots(0, -14, 80, 10, 4, ['#f0f0e0'], 2.6, hash(id) + 5)}
    </g>`;
  S.pasta = (id) => `
    <g transform="translate(160 96)">
      ${plate(0, 0, 128)}
      <g stroke="#e8c56a" stroke-width="5" fill="none" stroke-linecap="round">
        <path d="M-70 -6 q 20 -22 44 -6 t 48 -4"/>
        <path d="M-64 4 q 26 -18 50 -2 t 44 -6"/>
        <path d="M-58 -16 q 22 -14 46 -2 t 40 -8"/>
        <path d="M-66 12 q 24 -10 48 2 t 42 -4"/>
      </g>
      ${dots(0, -6, 100, 18, 6, [C.tomato, '#c23e2a'], 5.4, hash(id))}
      ${leaf(-16, -22, -20, C.green, 0.9)}${leaf(28, -14, 16, C.green, 0.8)}
    </g>`;
  const panScene = (bits, id) => `
    <g transform="translate(146 96)">
      ${steam(0, -22, 0.95)}
      <ellipse cx="0" cy="0" rx="96" ry="34" fill="#4a443c"/>
      <ellipse cx="0" cy="-4" rx="88" ry="29" fill="#5c554a"/>
      <rect x="92" y="-8" width="70" height="12" rx="6" fill="#4a443c"/>
      ${bits}
    </g>`;
  S.stirfry = (id) => panScene(`${dots(0, -5, 130, 34, 14, [C.orange, C.green, C.red, C.yellow, C.tan], 5.4, hash(id))}
      ${dots(0, -8, 110, 26, 6, ['#f5f0e2'], 4, hash(id) + 3)}`, id);
  S.skillet = (id) => panScene(`<ellipse cx="0" cy="-4" rx="78" ry="24" fill="#c46a3e"/>
      ${dots(0, -5, 120, 30, 10, [C.yellow, C.greenL, '#f0e8d4', C.tomato], 4.8, hash(id))}`, id);
  S.sheetpan = (id) => `
    <g transform="translate(160 100)">
      <rect x="-118" y="-44" width="236" height="82" rx="10" fill="#8f867a"/>
      <rect x="-108" y="-36" width="216" height="66" rx="7" fill="#a89e8e"/>
      ${dots(-58, -4, 70, 44, 9, [C.orange, C.tomato], 6.4, hash(id))}
      ${dots(30, -2, 70, 44, 9, [C.green, C.greenL], 6, hash(id) + 2)}
      ${dots(84, -2, 44, 40, 6, [C.tan, C.yellow], 5.4, hash(id) + 5)}
    </g>`;
  S.casserole = (id) => `
    <g transform="translate(160 96)">
      ${steam(0, -34, 1)}
      <rect x="-104" y="-26" width="208" height="58" rx="14" fill="#b8543a"/>
      <ellipse cx="-112" cy="0" rx="12" ry="10" fill="#b8543a"/><ellipse cx="112" cy="0" rx="12" ry="10" fill="#b8543a"/>
      <path d="M-96 -26 q 12 -14 26 0 q 12 -12 26 0 q 12 -14 26 0 q 12 -12 26 0 q 12 -14 26 0 q 12 -12 26 0 l 0 10 h -156 z" fill="#f3d98c"/>
      ${dots(0, -18, 150, 10, 7, [C.tomato, '#d8b05c'], 4, hash(id))}
    </g>`;
  S['stuffed-pepper'] = (id) => `
    <g transform="translate(160 100)">
      ${plate(0, 6, 140, 38)}
      <g transform="translate(-44 -10)">
        <path d="M-30 0 a 30 34 0 0 0 60 0 l 0 -22 a 30 16 0 0 0 -60 0 z" fill="${C.tomato}"/>
        <ellipse cx="0" cy="-22" rx="30" ry="12" fill="#b8462e"/>
        <ellipse cx="0" cy="-22" rx="22" ry="8" fill="${C.tan}"/>
        ${dots(0, -22, 30, 8, 5, ['#a87c42', C.greenL], 2.6, hash(id))}
      </g>
      <g transform="translate(44 -6)">
        <path d="M-30 0 a 30 34 0 0 0 60 0 l 0 -22 a 30 16 0 0 0 -60 0 z" fill="${C.yellow}"/>
        <ellipse cx="0" cy="-22" rx="30" ry="12" fill="#d0a63e"/>
        <ellipse cx="0" cy="-22" rx="22" ry="8" fill="${C.tan}"/>
        ${dots(0, -22, 30, 8, 5, ['#a87c42', C.tomato], 2.6, hash(id) + 4)}
      </g>
    </g>`;
  S['baked-potato'] = (id) => `
    <g transform="translate(160 98)">
      ${plate(0, 8, 132, 36)}
      <ellipse cx="0" cy="-8" rx="84" ry="40" fill="${C.brown}"/>
      <ellipse cx="0" cy="-10" rx="78" ry="34" fill="#ab7c50"/>
      <path d="M-52 -14 q 52 -26 104 0 q -52 10 -104 0 z" fill="${C.creamD}"/>
      ${dots(0, -16, 84, 12, 7, [C.green, C.tomato, C.tan], 3.6, hash(id))}
    </g>`;
  S.fritter = (id) => `
    <g transform="translate(160 100)">
      ${plate(0, 6, 138, 38)}
      <ellipse cx="-30" cy="-2" rx="44" ry="16" fill="#c8a05c"/>
      <ellipse cx="-22" cy="-16" rx="44" ry="16" fill="#d8b06c"/>
      ${dots(-24, -12, 60, 18, 8, [C.greenL, '#a87c42'], 2.8, hash(id))}
      <circle cx="62" cy="-10" r="20" fill="#f4efe2"/>
      <ellipse cx="62" cy="-12" rx="12" ry="8" fill="#ffffff"/>
      ${leaf(52, -34, -20, C.green, 0.7)}
    </g>`;
  S.flatbread = (id) => `
    <g transform="translate(160 98)">
      <ellipse cx="0" cy="0" rx="124" ry="48" fill="#d8b06c"/>
      <ellipse cx="0" cy="-2" rx="112" ry="40" fill="#e8c88c"/>
      ${dots(0, -2, 170, 54, 8, [C.tomato], 6.4, hash(id))}
      ${dots(0, -4, 150, 46, 7, ['#f4efe2'], 4.4, hash(id) + 2)}
      ${leaf(-30, -10, -18, C.green, 0.85)}${leaf(34, 6, 20, C.green, 0.8)}
    </g>`;

  S.toast = (id) => `
    <g transform="translate(160 96)">
      ${plate(0, 34, 140, 34)}
      <g transform="rotate(-4)">
        <path d="M-58 -52 q -14 0 -14 16 q 0 10 8 12 l 0 54 h 120 l 0 -54 q 8 -2 8 -12 q 0 -16 -14 -16 q -6 -10 -22 -6 q -10 -10 -24 -4 q -14 -8 -26 2 q -16 -4 -22 8 z" fill="#c8965a"/>
        <path d="M-52 -44 q -10 0 -10 10 q 0 8 8 9 l 0 47 h 104 l 0 -47 q 8 -1 8 -9 q 0 -10 -10 -10 z" fill="#e8c88c" opacity=".9"/>
        <path d="M-48 -20 q 20 -14 46 -6 t 50 0 l 0 40 h -96 z" fill="${C.greenL}"/>
        ${dots(0, 0, 80, 24, 7, [C.tomato, '#5a7a3e'], 3.6, hash(id))}
        ${dots(0, -2, 76, 22, 8, ['#4a4438'], 1.4, hash(id) + 4)}
      </g>
    </g>`;
  S.sandwich = (id) => `
    <g transform="translate(160 100)">
      ${plate(0, 24, 140, 34)}
      <g transform="translate(-4 -10) rotate(-3)">
        <path d="M-70 20 L0 -50 L70 20 z" fill="#e8c88c" stroke="#c8965a" stroke-width="3"/>
        <path d="M-62 20 q 18 8 30 0 t 32 0 t 30 0 l 0 8 h -92 z" fill="${C.greenL}"/>
        <rect x="-58" y="26" width="116" height="8" rx="4" fill="${C.tomato}"/>
        <rect x="-62" y="33" width="124" height="9" rx="4.5" fill="${C.cream}"/>
        <path d="M-66 42 h 132 q 0 12 -12 12 h -108 q -12 0 -12 -12 z" fill="#e8c88c" stroke="#c8965a" stroke-width="3"/>
        <rect x="2" y="-34" width="5" height="34" rx="2.5" fill="#8a6a3e" transform="rotate(6 4 -34)"/>
      </g>
    </g>`;
  S.wrap = (id) => `
    <g transform="translate(160 100)">
      ${plate(0, 22, 142, 34)}
      <g transform="rotate(-14)">
        <rect x="-84" y="-18" width="150" height="44" rx="22" fill="#ecd6a4"/>
        <path d="M-34 -18 q -6 22 0 44 M0 -18 q -6 22 0 44 M34 -18 q -6 22 0 44" stroke="#d8ba7c" stroke-width="3" fill="none"/>
        <circle cx="66" cy="4" r="21" fill="#e0c68c"/>
        <circle cx="66" cy="4" r="16" fill="${C.greenL}"/>
        ${dots(66, 4, 20, 20, 5, [C.tomato, C.cream, C.green], 3.6, hash(id))}
      </g>
    </g>`;
  S.burrito = (id) => `
    <g transform="translate(160 102)">
      ${plate(0, 20, 142, 34)}
      <g transform="rotate(-10)">
        <rect x="-88" y="-26" width="168" height="56" rx="28" fill="#ecd6a4"/>
        <path d="M-40 -26 q -8 28 0 56 M4 -26 q -8 28 0 56" stroke="#d8ba7c" stroke-width="3.5" fill="none"/>
        <circle cx="80" cy="2" r="27" fill="#e0c68c"/>
        <circle cx="80" cy="2" r="21" fill="#6e4a30"/>
        ${dots(80, 2, 26, 26, 6, [C.tomato, C.cream, C.greenL, C.yellow], 4, hash(id))}
      </g>
    </g>`;
  S.pita = (id) => `
    <g transform="translate(160 102)">
      ${plate(0, 20, 140, 34)}
      <g transform="rotate(-6)">
        <path d="M-78 22 a 78 78 0 0 1 156 0 z" fill="#e8c88c" stroke="#c8965a" stroke-width="3.5"/>
        <path d="M-64 18 q 12 -26 32 -22 q -4 12 2 22 z" fill="${C.greenL}"/>
        <path d="M-24 18 q 4 -22 24 -22 q 4 12 0 22 z" fill="${C.tomato}"/>
        <path d="M8 18 q 8 -20 26 -18 q 6 10 4 18 z" fill="${C.cream}"/>
        <path d="M44 18 q 8 -16 22 -12 q 4 8 2 12 z" fill="${C.green}"/>
        ${dots(0, 6, 100, 14, 6, ['#8a5a32'], 2, hash(id))}
      </g>
    </g>`;
  const tacoShell = (x, fill, id, off) => `
    <g transform="translate(${x} 0)">
      <path d="M-46 26 a 46 52 0 0 1 92 0 z" fill="#e8b45c" transform="rotate(180 0 13)"/>
      <path d="M-38 24 a 38 44 0 0 1 76 0 z" fill="#f0cb84" transform="rotate(180 0 12)"/>
      <path d="M-34 -20 q 8 -12 18 -4 q 8 -10 18 -2 q 8 -8 16 0 l 4 12 h -60 z" fill="${fill}"/>
      ${dots(0, -16, 52, 10, 6, [C.tomato, C.cream, C.greenL], 3, hash(id) + off)}
    </g>`;
  S.taco = (id) => `
    <g transform="translate(160 102)">
      ${plate(0, 24, 146, 34)}
      ${tacoShell(-48, C.greenL, id, 0)}
      ${tacoShell(48, '#8a5a36', id, 3)}
    </g>`;
  S['fish-taco'] = (id) => `
    <g transform="translate(160 102)">
      ${plate(0, 24, 146, 34)}
      ${tacoShell(-48, '#f0e6d0', id, 0)}
      ${tacoShell(48, C.salmon, id, 3)}
      ${lemonWedge(112, 10, 10)}
    </g>`;
  S.tostada = (id) => `
    <g transform="translate(160 98)">
      ${plate(0, 14, 146, 36)}
      <ellipse cx="0" cy="-4" rx="98" ry="34" fill="#e8b45c"/>
      <ellipse cx="0" cy="-6" rx="88" ry="28" fill="#8a5a36"/>
      ${leaf(-40, -12, -16, C.greenL, 1)}${leaf(14, -18, 12, C.greenL, 1)}
      ${dots(0, -6, 130, 34, 8, [C.tomato, C.cream, C.greenL], 4.4, hash(id))}
    </g>`;
  S.quesadilla = (id) => `
    <g transform="translate(160 98)">
      ${plate(0, 12, 146, 36)}
      <g>
        <path d="M-92 -2 a 92 32 0 0 1 184 0 l -184 0 z" fill="#f0cb84"/>
        <path d="M-92 -2 l 184 0 a 92 32 0 0 1 -184 0 z" fill="#e8b45c"/>
        <path d="M-88 -2 h 176 M-30 -32 L -14 26 M30 -32 L 14 26" stroke="#d09a4a" stroke-width="3" fill="none"/>
        <path d="M-4 -2 q 10 -6 20 0" stroke="${C.yellow}" stroke-width="5" fill="none"/>
      </g>
      ${leaf(78, -28, 20, C.green, 0.8)}
      <circle cx="-84" cy="-30" r="13" fill="#f4efe2"/><ellipse cx="-84" cy="-32" rx="7" ry="4.5" fill="#ffffff"/>
    </g>`;
  S.enchilada = (id) => `
    <g transform="translate(160 96)">
      ${steam(0, -30, 0.9)}
      <rect x="-104" y="-24" width="208" height="54" rx="12" fill="#b8543a"/>
      <rect x="-94" y="-30" width="56" height="48" rx="22" fill="#e8b45c"/>
      <rect x="-28" y="-30" width="56" height="48" rx="22" fill="#e8b45c"/>
      <rect x="38" y="-30" width="56" height="48" rx="22" fill="#e8b45c"/>
      <path d="M-96 -18 q 50 14 192 0" stroke="#a83e2a" stroke-width="9" fill="none" opacity=".8"/>
      ${dots(0, -24, 170, 8, 7, [C.greenL, C.cream], 2.8, hash(id))}
    </g>`;
  S.burger = (id) => `
    <g transform="translate(160 104)">
      ${plate(0, 26, 142, 34)}
      <g>
        <path d="M-62 -18 a 62 40 0 0 1 124 0 l 0 6 h -124 z" fill="#d8a05c"/>
        ${dots(0, -34, 70, 12, 7, ['#f4e8cc'], 1.8, hash(id))}
        <path d="M-66 -10 q 12 10 24 0 t 24 0 t 24 0 t 24 0 q 8 6 -2 10 h -92 q -10 -4 -2 -10 z" fill="${C.greenL}"/>
        <rect x="-58" y="0" width="116" height="9" rx="4.5" fill="${C.tomato}"/>
        <rect x="-62" y="8" width="124" height="14" rx="7" fill="#7a5232"/>
        <path d="M-62 24 h 124 q 0 14 -14 14 h -96 q -14 0 -14 -14 z" fill="#d8a05c"/>
      </g>
    </g>`;

  S.pancakes = (id) => `
    <g transform="translate(160 98)">
      ${plate(0, 24, 142, 36)}
      <ellipse cx="0" cy="14" rx="82" ry="20" fill="#c8965a"/><ellipse cx="0" cy="8" rx="82" ry="18" fill="#e0b070"/>
      <ellipse cx="0" cy="0" rx="76" ry="18" fill="#c8965a"/><ellipse cx="0" cy="-6" rx="76" ry="16" fill="#e8bc7c"/>
      <ellipse cx="0" cy="-14" rx="70" ry="17" fill="#c8965a"/><ellipse cx="0" cy="-19" rx="70" ry="15" fill="#f0c888"/>
      <circle cx="-14" cy="-28" r="7" fill="${C.berry}"/><circle cx="4" cy="-32" r="6" fill="${C.red}"/><circle cx="18" cy="-26" r="6.5" fill="${C.berry}"/>
      <ellipse cx="0" cy="-24" rx="30" ry="6" fill="#ffffff" opacity=".5"/>
    </g>`;
  S.waffle = (id) => `
    <g transform="translate(160 98)">
      ${plate(0, 18, 142, 36)}
      <circle cx="0" cy="-6" r="62" fill="#e0a860"/>
      <circle cx="0" cy="-6" r="55" fill="#ecc27c"/>
      <g stroke="#d09a52" stroke-width="5">
        <line x1="-38" y1="-42" x2="-38" y2="30"/><line x1="-13" y1="-56" x2="-13" y2="46"/><line x1="13" y1="-56" x2="13" y2="46"/><line x1="38" y1="-42" x2="38" y2="30"/>
        <line x1="-54" y1="-30" x2="52" y2="-30"/><line x1="-60" y1="-6" x2="60" y2="-6"/><line x1="-54" y1="18" x2="52" y2="18"/>
      </g>
      <circle cx="-16" cy="-14" r="7" fill="${C.red}"/><circle cx="8" cy="2" r="6" fill="${C.berry}"/><circle cx="22" cy="-22" r="6" fill="${C.red}"/>
    </g>`;
  S.eggs = (id) => `
    <g transform="translate(160 98)">
      ${plate(0, 8, 142, 40)}
      <path d="M-58 -4 q -10 -26 16 -30 q 6 -16 28 -10 q 22 -10 34 6 q 24 2 16 24 q 10 18 -12 24 q -8 14 -28 8 q -20 10 -34 -4 q -24 2 -20 -18 z" fill="#fdfaf2"/>
      <circle cx="-6" cy="-6" r="17" fill="#f0b83e"/>
      <circle cx="-11" cy="-11" r="5" fill="#f8d878" opacity=".9"/>
      ${leaf(52, 16, 16, C.green, 0.8)}
      ${dots(30, 22, 40, 8, 4, [C.tomato], 4, hash(id))}
    </g>`;
  S.scramble = (id) => `
    <g transform="translate(160 98)">
      ${plate(0, 12, 142, 38)}
      <path d="M-64 6 q -6 -20 14 -22 q 2 -14 22 -12 q 10 -12 28 -6 q 20 -6 26 8 q 18 0 14 16 q 8 14 -10 18 q -4 10 -22 8 q -16 8 -30 0 q -20 6 -28 -4 q -16 0 -14 -6 z" fill="#f4cc5c"/>
      <path d="M-48 -10 q 20 -10 44 -4 t 44 0" stroke="#e0b040" stroke-width="4" fill="none" opacity=".7"/>
      ${dots(0, -4, 90, 18, 7, [C.tomato, C.green], 3.2, hash(id))}
      ${leaf(58, 20, 14, C.green, 0.75)}
    </g>`;
  S['egg-bites'] = (id) => `
    <g transform="translate(160 100)">
      ${plate(0, 14, 142, 36)}
      <g transform="translate(-52 -8)"><ellipse cx="0" cy="10" rx="30" ry="12" fill="#e0c68c"/><path d="M-28 8 a 28 24 0 0 1 56 0 z" fill="#f4d878"/>${dots(0, -2, 34, 12, 4, [C.tomato, C.green], 2.6, hash(id))}</g>
      <g transform="translate(4 -14)"><ellipse cx="0" cy="10" rx="30" ry="12" fill="#e0c68c"/><path d="M-28 8 a 28 24 0 0 1 56 0 z" fill="#f4d878"/>${dots(0, -2, 34, 12, 4, [C.green, C.tomato], 2.6, hash(id) + 2)}</g>
      <g transform="translate(58 -4)"><ellipse cx="0" cy="10" rx="30" ry="12" fill="#e0c68c"/><path d="M-28 8 a 28 24 0 0 1 56 0 z" fill="#f4d878"/>${dots(0, -2, 34, 12, 4, [C.tomato, C.green], 2.6, hash(id) + 4)}</g>
    </g>`;
  S.muffin = (id) => `
    <g transform="translate(160 102)">
      ${plate(0, 22, 140, 34)}
      <g transform="translate(-42 0)">
        <path d="M-30 -18 a 30 26 0 0 1 60 0 q 4 4 -2 6 h -56 q -6 -2 -2 -6 z" fill="#d8a86c"/>
        <path d="M-26 -10 l 6 30 h 40 l 6 -30 z" fill="#ecd6a4"/>
        <path d="M-20 -8 l 4 26 M-8 -8 l 2 27 M6 -8 l -2 27 M18 -8 l -4 26" stroke="#d8ba7c" stroke-width="2.5" fill="none"/>
        ${dots(0, -26, 40, 12, 5, [C.berry, '#6b4a32'], 2.8, hash(id))}
      </g>
      <g transform="translate(46 6) scale(.85)">
        <path d="M-30 -18 a 30 26 0 0 1 60 0 q 4 4 -2 6 h -56 q -6 -2 -2 -6 z" fill="#d8a86c"/>
        <path d="M-26 -10 l 6 30 h 40 l 6 -30 z" fill="#ecd6a4"/>
        ${dots(0, -26, 40, 12, 5, ['#6b4a32', C.berry], 2.8, hash(id) + 3)}
      </g>
    </g>`;
  S.cookie = (id) => `
    <g transform="translate(160 100)">
      ${plate(0, 16, 140, 36)}
      <circle cx="-40" cy="-8" r="36" fill="#d8a86c"/><circle cx="-40" cy="-10" r="32" fill="#e4ba80"/>
      ${dots(-40, -10, 40, 34, 6, ['#6b4a32'], 3.4, hash(id))}
      <circle cx="42" cy="2" r="30" fill="#d8a86c"/><circle cx="42" cy="0" r="26" fill="#e4ba80"/>
      ${dots(42, 0, 32, 28, 5, ['#6b4a32'], 3, hash(id) + 5)}
    </g>`;

  S.fish = (id) => `
    <g transform="translate(160 96)">
      ${plate(0, 10, 148, 40)}
      <g transform="rotate(-6)">
        <path d="M-70 -6 q 0 -22 26 -24 l 74 -2 q 22 0 22 14 q 0 8 -8 10 l 4 10 q 2 10 -14 10 l -78 2 q -26 0 -26 -20 z" fill="${C.salmon}"/>
        <path d="M-52 -20 q 8 16 -2 30 M-28 -24 q 8 18 -2 34 M-4 -26 q 8 18 -2 36 M20 -26 q 8 16 -2 32" stroke="#ffffff" stroke-width="4" fill="none" opacity=".55"/>
      </g>
      ${lemonWedge(84, 4, 14)}
      ${leaf(-84, 18, -18, C.green, 0.85)}
      ${dots(-62, 26, 40, 8, 4, [C.green, C.greenL], 4, hash(id))}
    </g>`;
  S.shrimp = (id) => `
    <g transform="translate(160 96)">
      ${plate(0, 10, 148, 40)}
      <g fill="${C.salmon}">
        <path d="M-58 -10 a 22 22 0 1 1 10 20 q 8 8 0 12 q -14 -2 -14 -14 z"/>
        <path d="M-6 -16 a 22 22 0 1 1 10 20 q 8 8 0 12 q -14 -2 -14 -14 z"/>
        <path d="M46 -10 a 22 22 0 1 1 10 20 q 8 8 0 12 q -14 -2 -14 -14 z"/>
      </g>
      <g stroke="#ffffff" stroke-width="3" fill="none" opacity=".55">
        <path d="M-48 -14 q 10 6 4 16 M4 -20 q 10 6 4 16 M56 -14 q 10 6 4 16"/>
      </g>
      ${lemonWedge(96, 8, 12)}
      ${leaf(-92, 16, -16, C.green, 0.8)}
    </g>`;
  S.chicken = (id) => `
    <g transform="translate(160 96)">
      ${plate(0, 10, 148, 40)}
      <path d="M-64 4 q -8 -30 24 -34 q 30 -4 52 6 q 26 10 18 26 q -6 14 -34 14 l -40 -2 q -18 0 -20 -10 z" fill="#e0aa6a"/>
      <path d="M-44 -18 l 48 34 M-16 -24 l 44 30 M-56 -4 l 40 28" stroke="#b8824a" stroke-width="4.5" opacity=".7"/>
      ${leaf(58, -22, 20, C.green, 0.85)}
      ${dots(66, 18, 36, 10, 4, [C.tomato, C.greenL], 4.4, hash(id))}
    </g>`;
  S.steak = (id) => `
    <g transform="translate(160 96)">
      ${plate(0, 10, 148, 40)}
      <path d="M-70 -2 q -6 -24 22 -28 q 28 -6 54 2 q 30 8 24 26 q -4 16 -34 16 l -44 -2 q -20 0 -22 -14 z" fill="#8a5232"/>
      <path d="M-50 -20 l 52 34 M-20 -26 l 48 32 M-62 -8 l 44 30" stroke="#5e3620" stroke-width="5" opacity=".75"/>
      ${leaf(66, -20, 24, C.green, 0.85)}
      ${dots(60, 20, 44, 10, 5, [C.tomato, C.greenL, C.yellow], 4.4, hash(id))}
    </g>`;
  S.kebab = (id) => `
    <g transform="translate(160 100)">
      ${plate(0, 20, 148, 36)}
      <g transform="rotate(-12)">
        <line x1="-104" y1="-10" x2="108" y2="-10" stroke="#b0977a" stroke-width="5" stroke-linecap="round"/>
        <rect x="-84" y="-26" width="26" height="30" rx="6" fill="${C.tomato}"/>
        <rect x="-52" y="-28" width="28" height="34" rx="7" fill="#8a5232"/>
        <rect x="-18" y="-26" width="26" height="30" rx="6" fill="${C.green}"/>
        <rect x="14" y="-28" width="28" height="34" rx="7" fill="#8a5232"/>
        <rect x="48" y="-26" width="26" height="30" rx="6" fill="${C.yellow}"/>
      </g>
      <g transform="translate(6 26) rotate(-12) scale(.75)">
        <line x1="-104" y1="-10" x2="108" y2="-10" stroke="#b0977a" stroke-width="6" stroke-linecap="round"/>
        <rect x="-80" y="-26" width="26" height="30" rx="6" fill="${C.green}"/>
        <rect x="-48" y="-28" width="28" height="34" rx="7" fill="${C.tomato}"/>
        <rect x="-14" y="-26" width="26" height="30" rx="6" fill="#8a5232"/>
        <rect x="18" y="-28" width="28" height="34" rx="7" fill="${C.yellow}"/>
      </g>
    </g>`;

  S.hummus = (id) => `
    <g transform="translate(140 98)">
      ${bowl(0, 0, 128, '#cfa66b')}
      <path d="M-56 0 a 56 20 0 0 1 112 0 z" fill="#efe3c4"/>
      <path d="M-30 -8 q 14 -12 34 -4 q 14 6 4 12 q -24 8 -38 -8 z" fill="#e5d3a8"/>
      <ellipse cx="6" cy="-4" rx="14" ry="5" fill="#d9b44a" opacity=".85"/>
      ${dots(-18, -6, 30, 8, 4, ['#d8bc84'], 3.4, hash(id))}
      ${dots(10, -8, 20, 6, 3, ['#b04a2e'], 1.6, hash(id) + 2)}
    </g>
    <g transform="translate(252 108)">
      <path d="M-28 16 L0 -34 L28 16 z" fill="#e8c88c" stroke="#c8965a" stroke-width="2.5"/>
      <path d="M-38 26 L-10 -24 L18 26 z" fill="#f0d69c" stroke="#c8965a" stroke-width="2.5" transform="translate(14 -4)"/>
    </g>`;
  S.dip = (id) => `
    <g transform="translate(140 98)">
      ${bowl(0, 0, 120, '#b8624a')}
      <path d="M-52 0 a 52 18 0 0 1 104 0 z" fill="${['#efe3c4', '#e0e8d0', '#8a9a5c', '#c2554c'][hash(id) % 4]}"/>
      ${dots(0, -6, 70, 10, 5, [C.greenL, C.tomato], 2.6, hash(id))}
    </g>
    <g transform="translate(248 96)">
      <rect x="-8" y="-40" width="9" height="52" rx="4.5" fill="${C.orange}"/>
      <rect x="6" y="-46" width="9" height="58" rx="4.5" fill="${C.green}"/>
      <rect x="-22" y="-34" width="9" height="46" rx="4.5" fill="#c8d86a"/>
      <ellipse cx="-3" cy="22" rx="40" ry="10" fill="#ffffff" opacity=".6"/>
    </g>`;
  S['energy-bites'] = (id) => `
    <g transform="translate(160 98)">
      ${plate(0, 14, 140, 36)}
      <circle cx="-48" cy="-6" r="24" fill="#a87848"/><circle cx="0" cy="-16" r="24" fill="#96683c"/><circle cx="48" cy="-6" r="24" fill="#a87848"/>
      <circle cx="-24" cy="8" r="22" fill="#8a5e36"/><circle cx="26" cy="10" r="22" fill="#96683c"/>
      ${dots(-48, -6, 30, 30, 6, ['#e8d8b8', '#6b4a32'], 2, hash(id))}
      ${dots(0, -16, 30, 30, 6, ['#e8d8b8'], 2, hash(id) + 1)}
      ${dots(48, -6, 30, 30, 6, ['#6b4a32', '#e8d8b8'], 2, hash(id) + 2)}
      ${dots(-24, 8, 26, 26, 5, ['#e8d8b8'], 2, hash(id) + 3)}
      ${dots(26, 10, 26, 26, 5, ['#e8d8b8', '#6b4a32'], 2, hash(id) + 4)}
    </g>`;
  S['roasted-chickpeas'] = (id) => `
    <g transform="translate(160 96)">
      ${bowl(0, 0, 140, '#c4623c')}
      <path d="M-60 0 a 60 22 0 0 1 120 0 z" fill="#e8c07c"/>
      ${dots(0, -10, 100, 18, 14, ['#d8a85c', '#c89448', '#e0b068'], 5, hash(id))}
      <circle cx="-92" cy="34" r="6" fill="#d8a85c"/><circle cx="98" cy="30" r="5.5" fill="#c89448"/><circle cx="84" cy="44" r="5" fill="#e0b068"/>
    </g>`;
  S.chips = (id) => `
    <g transform="translate(160 96)">
      ${bowl(0, 0, 144, '#7a8a5c')}
      <g fill="#ecc27c" stroke="#d09a4a" stroke-width="2">
        <path d="M-58 -4 L-30 -34 L-8 -4 z"/>
        <path d="M-18 -8 L10 -40 L34 -8 z"/>
        <path d="M22 -2 L48 -30 L68 -2 z"/>
        <path d="M-40 -2 L-16 -26 L4 -2 z" fill="#f0d69c"/>
      </g>
    </g>`;
  S.popcorn = (id) => `
    <g transform="translate(160 100)">
      <path d="M-52 -30 L-42 44 h 84 L52 -30 z" fill="#d8543c"/>
      <path d="M-52 -30 L-42 44 h 12 L-40 -30 z M-16 -30 L-12 44 h 12 L-6 -30 z M20 -30 L22 44 h 12 L32 -30 z" fill="#f0e8d8"/>
      <g fill="#f8f0dc" stroke="#e0d0a8" stroke-width="1.5">
        <circle cx="-38" cy="-38" r="11"/><circle cx="-16" cy="-46" r="12"/><circle cx="8" cy="-40" r="11"/><circle cx="30" cy="-46" r="10"/><circle cx="44" cy="-36" r="10"/>
        <circle cx="-28" cy="-30" r="9"/><circle cx="0" cy="-30" r="10"/><circle cx="24" cy="-32" r="9"/>
      </g>
      <circle cx="76" cy="30" r="7" fill="#f8f0dc"/><circle cx="-72" cy="38" r="6" fill="#f8f0dc"/>
    </g>`;
  S.nuts = (id) => `
    <g transform="translate(160 96)">
      ${bowl(0, 0, 136, '#5c6e7a')}
      ${dots(0, -8, 100, 18, 8, ['#b08050', '#8a5e36', '#d8b06c'], 6, hash(id))}
      ${dots(0, -12, 90, 12, 6, ['#c89448', '#7a5232'], 4, hash(id) + 3)}
      <ellipse cx="-88" cy="34" rx="7" ry="5" fill="#b08050"/><ellipse cx="94" cy="30" rx="6" ry="4.5" fill="#8a5e36"/>
    </g>`;
  S.fruit = (id) => `
    <g transform="translate(160 96)">
      ${plate(0, 14, 144, 38)}
      <circle cx="-52" cy="-10" r="30" fill="${C.red}"/>
      <circle cx="-58" cy="-16" r="8" fill="#ffffff" opacity=".35"/>
      <path d="M-52 -40 q 2 -10 10 -12" stroke="#6b4a32" stroke-width="4" fill="none"/>
      ${leaf(-48, -46, -30, C.green, 0.7)}
      <g fill="#f6e8b0" stroke="#e0c060" stroke-width="2">
        <path d="M-6 6 a 24 24 0 0 1 24 -24 l 0 24 z"/>
        <path d="M26 -2 a 24 24 0 0 1 24 -24 l 0 24 z" transform="rotate(30 38 -14)"/>
        <path d="M40 22 a 22 22 0 0 1 22 -22 l 0 22 z" transform="rotate(60 51 11)"/>
      </g>
      <circle cx="58" cy="-24" r="6" fill="${C.berry}"/><circle cx="72" cy="-16" r="5" fill="${C.red}"/>
    </g>`;
  S['yogurt-bark'] = (id) => `
    <g transform="translate(160 98)">
      ${plate(0, 12, 144, 38)}
      <g fill="#fdfaf2" stroke="#e8ddc4" stroke-width="2">
        <path d="M-74 -18 L-20 -26 L-14 6 L-58 14 z"/>
        <path d="M-8 -28 L48 -20 L40 10 L-4 4 z"/>
        <path d="M30 -4 L74 -12 L70 20 L34 22 z" fill="#f8f4e8"/>
      </g>
      ${dots(-42, -6, 40, 20, 5, [C.berry, C.red], 4, hash(id))}
      ${dots(20, -10, 40, 18, 5, [C.red, C.berry], 4, hash(id) + 2)}
      ${dots(52, 4, 26, 14, 3, [C.berry], 3.4, hash(id) + 4)}
    </g>`;
  S['snack-box'] = (id) => `
    <g transform="translate(160 98)">
      <rect x="-104" y="-44" width="208" height="88" rx="12" fill="#8a9a7c"/>
      <rect x="-96" y="-36" width="98" height="34" rx="6" fill="#f4efe2"/>
      <rect x="6" y="-36" width="90" height="34" rx="6" fill="#f4efe2"/>
      <rect x="-96" y="2" width="60" height="34" rx="6" fill="#f4efe2"/>
      <rect x="-28" y="2" width="124" height="34" rx="6" fill="#f4efe2"/>
      ${dots(-48, -19, 70, 16, 5, [C.orange, C.green], 5, hash(id))}
      ${dots(50, -19, 60, 16, 5, [C.tan], 5.4, hash(id) + 1)}
      ${dots(-66, 19, 36, 16, 4, [C.red, C.berry], 4.6, hash(id) + 2)}
      ${dots(34, 19, 90, 16, 6, ['#e5d3a8', C.greenL], 5, hash(id) + 3)}
    </g>`;

  // alias map ---------------------------------------------------
  const ALIAS = {
    smoothie: 'smoothie', 'overnight-oats': 'overnight-oats', oatmeal: 'oatmeal', chia: 'chia',
    parfait: 'parfait', pancakes: 'pancakes', waffle: 'waffle', toast: 'toast', eggs: 'eggs',
    scramble: 'scramble', muffin: 'muffin', burrito: 'burrito', 'egg-bites': 'egg-bites', cookie: 'cookie',
    'grain-bowl': 'grain-bowl', 'rice-bowl': 'rice-bowl', salad: 'salad', soup: 'soup', stew: 'stew',
    chili: 'chili', curry: 'curry', wrap: 'wrap', sandwich: 'sandwich', pita: 'pita', taco: 'taco',
    tostada: 'tostada', quesadilla: 'quesadilla', enchilada: 'enchilada', pasta: 'pasta',
    stirfry: 'stirfry', sheetpan: 'sheetpan', skillet: 'skillet', casserole: 'casserole',
    'stuffed-pepper': 'stuffed-pepper', 'baked-potato': 'baked-potato', fritter: 'fritter',
    flatbread: 'flatbread', fish: 'fish', shrimp: 'shrimp', 'fish-taco': 'fish-taco',
    chicken: 'chicken', steak: 'steak', burger: 'burger', kebab: 'kebab', hummus: 'hummus',
    dip: 'dip', 'energy-bites': 'energy-bites', 'roasted-chickpeas': 'roasted-chickpeas',
    chips: 'chips', popcorn: 'popcorn', nuts: 'nuts', fruit: 'fruit', 'yogurt-bark': 'yogurt-bark',
    'snack-box': 'snack-box'
  };

  function render(recipe) {
    // Prefer a real photo when one exists: an explicit recipe.photo, or a file
    // registered in the photos manifest (window.PHOTOS, keyed by recipe id).
    // Otherwise fall back to the illustration below.
    const photo = recipe.photo || (window.PHOTOS && window.PHOTOS[recipe.id]);
    if (photo) {
      const alt = (recipe.name || '').replace(/"/g, '');
      return `<img src="${photo}" alt="${alt}" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;">`;
    }
    const id = recipe.id || 'x';
    const key = ALIAS[recipe.img] || 'grain-bowl';
    const fn = S[key] || S['grain-bowl'];
    const h = hash(id);
    const bg = BGS[h % BGS.length];
    const acc = ACCENTS[h % ACCENTS.length];
    let inner;
    try { inner = fn(id); } catch (e) { inner = S['grain-bowl'](id); }
    return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${(recipe.name || '').replace(/"/g, '')}">
      <rect width="320" height="200" fill="${bg}"/>
      <circle cx="${60 + (h % 40)}" cy="${30 + (h % 24)}" r="${46 + (h % 18)}" fill="${acc}" opacity=".55"/>
      <circle cx="${250 - (h % 30)}" cy="${168 - (h % 20)}" r="${38 + (h % 22)}" fill="${acc}" opacity=".45"/>
      <ellipse cx="160" cy="172" rx="120" ry="14" fill="rgba(70,60,40,.08)"/>
      ${inner}
    </svg>`;
  }

  return { render: render };
})();
