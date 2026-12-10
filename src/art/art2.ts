// @ts-nocheck
import { SPR } from './sprites';
// Valle Sereno — arte de alto nivel: árboles con follaje sombreado, hierba, marcos de interfaz y siluetas
(() => {
  const { cnv, paint, outline } = SPR;
  function rnd(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function h3(x, y, s) { let h = (x * 374761393 + y * 668265263 + s * 1442695041) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }

  // disco sombreado con luz desde arriba a la izquierda. cols: [hondo, oscuro, medio, claro, brillo]
  function clump(R, has, cx, cy, r, cols, seed) {
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
      const d = x * x + y * y; if (d > r * r + r * .6) continue;
      const wob = h3(cx + x, cy + y, seed) * .5;
      const l = (-x * .8 - y) / (r * 1.5) + wob - .25;
      let c = l > .62 ? cols[4] : l > .25 ? cols[3] : l > -.3 ? cols[2] : cols[1];
      if (d > (r - 1.2) * (r - 1.2) && x + y > r * .3) c = cols[0];
      R(cx + x, cy + y, 1, 1, c); has.add((cy + y) * 64 + cx + x);
    }
  }
  const TREEPAL = [
    [['#173a22', '#2a6232', '#3f8a3e', '#62b04c', '#94d468']],
    [['#12331d', '#22582a', '#347c34', '#4e9e40', '#7cc458']],
    [['#4a1c10', '#8e3418', '#c45a22', '#e8893a', '#ffc066'], ['#4a2410', '#9a5a14', '#d08a1c', '#f0b83a', '#ffe07a'], ['#3e1414', '#82241e', '#b83c2a', '#e0684a', '#ff9a7a']],
    null
  ];
  function bark(R, W, H) {
    const cx = W >> 1, top = H - 22;
    R(cx - 3, top, 7, 20, '#6b4224'); R(cx - 3, top, 2, 20, '#9a6a3a'); R(cx + 2, top, 2, 20, '#4a2c16'); R(cx + 3, top + 2, 1, 18, '#3a2010');
    for (let i = 0; i < 5; i++) R(cx - 1 + (i % 2), top + 3 + i * 4, 1, 2, '#4a2c16');
    R(cx - 6, H - 4, 4, 2, '#6b4224'); R(cx - 5, H - 5, 3, 1, '#8a5a32'); R(cx + 3, H - 4, 4, 2, '#4a2c16'); R(cx + 3, H - 5, 2, 1, '#6b4224');
    R(cx - 4, H - 3, 9, 2, '#5a3418');
  }
  function makeTree(season, v) {
    const W = 40, H = 50, r = rnd(31 + v * 977 + season * 13);
    const trunk = paint(W, H, R => bark(R, W, H));
    let canopy;
    if (season === 3) {
      canopy = paint(W, H, R => {
        const line = (x0, y0, a, len, w, d) => {
          let x = x0, y = y0;
          for (let i = 0; i < len; i++) { x += Math.cos(a); y += Math.sin(a); R(Math.round(x), Math.round(y), w, 1, w > 1 ? '#5a3a22' : '#4a2c16'); R(Math.round(x), Math.round(y) - 1, w, 1, '#f4f8fb'); }
          if (d > 0) { line(x, y, a - .5 - r() * .3, len * .7, Math.max(1, w - 1), d - 1); line(x, y, a + .45 + r() * .3, len * .65, Math.max(1, w - 1), d - 1); }
        };
        const cx = W >> 1; line(cx, H - 20, -Math.PI / 2, 9, 3, 3);
        line(cx - 1, H - 16, -Math.PI / 2 - .9, 7, 2, 2); line(cx + 1, H - 17, -Math.PI / 2 + .9, 7, 2, 2);
      });
    } else {
      const sets = TREEPAL[season], has = new Set();
      canopy = paint(W, H, R => {
        const cx = W >> 1, cy = 17, list = [];
        const base = [[0, 0, 11], [-9, 3, 7], [9, 3, 7], [-5, -7, 7], [5, -7, 7], [0, 7, 8], [-12, -3, 5], [12, -3, 5], [0, -11, 6]];
        for (const [dx, dy, rr] of base) list.push([cx + dx + Math.round((r() - .5) * 3), cy + dy + Math.round((r() - .5) * 3), rr + Math.round((r() - .5) * 2), sets[Math.floor(r() * sets.length)]]);
        list.sort((a, b) => (a[1] + a[2] * .2) - (b[1] + b[2] * .2));
        list.forEach(([x, y, rr, cols], i) => clump(R, has, x, y, rr, cols, i + v * 9));
        for (let i = 0; i < 70; i++) { const x = cx - 14 + Math.floor(r() * 28), y = 4 + Math.floor(r() * 26); if (has.has(y * 64 + x)) R(x, y, 1, 1, sets[0][r() < .5 ? 3 : 1]); }
        if (season === 0) for (let i = 0; i < 26; i++) { const x = cx - 13 + Math.floor(r() * 26), y = 5 + Math.floor(r() * 20); if (has.has(y * 64 + x)) { R(x, y, 2, 1, r() < .6 ? '#ffc6dc' : '#ffffff'); R(x, y + 1, 1, 1, '#f08ab0'); } }
        if (season === 1) for (let i = 0; i < 6; i++) { const x = cx - 10 + Math.floor(r() * 20), y = 10 + Math.floor(r() * 14); if (has.has(y * 64 + x)) { R(x, y, 2, 2, '#e83a2a'); R(x, y, 1, 1, '#ffb0a0'); } }
      });
    }
    const t = outline(trunk), c = outline(canopy, season === 3 ? '#2b1a10' : '#0e2416');
    const full = cnv(t.width, t.height), fx = full.getContext('2d'); fx.drawImage(t, 0, 0); fx.drawImage(c, 0, 0);
    return { trunk: t, canopy: c, full };
  }
  const trees2 = [0, 1, 2, 3].map(s => [0, 1, 2].map(v => makeTree(s, v)));

  // hierba: [arriba, abajo] por estación y variante
  const BLADE = [['#3a7a30', '#5aa844', '#8fd468'], ['#2f6a28', '#4c943a', '#7cc458'], ['#806a24', '#a89040', '#d6c060'], null];
  const blades = BLADE.map(c => c && [0, 1, 2].map(v => {
    const full = paint(7, 7, R => {
      const bl = [[0, 4, 0], [2, 7, 1], [4, 5, 0], [6, 3, 1]].filter((_, i) => (i + v) % 4 !== 3);
      for (const [x, h, lean] of bl) { for (let y = 0; y < h; y++) R(x + (y < h - 4 && lean ? 0 : 0), 7 - 1 - y, 1, 1, y === h - 1 ? c[2] : y < 2 ? c[0] : c[1]); }
    });
    const top = cnv(7, 4), bot = cnv(7, 3);
    top.getContext('2d').drawImage(full, 0, 0); bot.getContext('2d').drawImage(full, 0, -4);
    return { top, bot };
  }));

  // marcos de interfaz (9 cortes) en pixel art
  function frame(kind) {
    const P = {
      wood: { fill: '#c99055', inner: '#b07840', grain: '#b8804a' },
      paper: { fill: '#fff4d8', inner: '#5a3418', grain: '#fff4d8' },
      gold: { fill: '#ffd25a', inner: '#c8901c', grain: '#f4c040' },
      dark: { fill: '#2b1a10', inner: '#1a0e06', grain: '#2b1a10' },
      green: { fill: '#9ed36a', inner: '#5a9a32', grain: '#8cc458' }
    }[kind];
    return paint(12, 12, R => {
      for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) {
        const ex = Math.min(x, 11 - x), ey = Math.min(y, 11 - y), e = Math.min(ex, ey);
        if (ex + ey <= 1) continue;
        let c;
        if (e === 0 || (ex === 1 && ey === 1)) c = '#2b1a10';
        else if (e === 1) c = (y === 1 || x === 1) ? (kind === 'dark' ? '#5a3a22' : '#f4c88c') : (kind === 'dark' ? '#140a04' : '#7a4a24');
        else if (e === 2) c = kind === 'dark' ? '#3a2414' : '#c48a50';
        else if (e === 3) c = P.inner;
        else c = (y === 6 && kind !== 'paper') ? P.grain : P.fill;
        R(x, y, 1, 1, c);
      }
    });
  }
  function orb(c) { // botón redondo en pixel art: [contorno, sombra, base, claro, brillo]
    return paint(22, 22, R => { for (let y = 0; y < 22; y++) for (let x = 0; x < 22; x++) { const dx = x - 10.5, dy = y - 10.5, d = Math.hypot(dx, dy); if (d > 10.6) continue; let col; if (d > 9.6) col = '#2b1a10'; else { const l = (-dx * .6 - dy) / 10; col = d > 8.4 && dy > 2 ? c[0] : l > .55 ? c[3] : l > .15 ? c[2] : l > -.45 ? c[1] : c[0]; if (dx > -7 && dx < -4 && dy > -8 && dy < -6) col = '#fffbe8'; } R(x, y, 1, 1, col); } });
  }
  const orbs = { gold: orb(['#b87a10', '#e8a830', '#ffd25a', '#fff0a0']), green: orb(['#3e7a24', '#6aa83a', '#9ed36a', '#d8f2a8']) };
  const frames = {};
  for (const k of ['wood', 'paper', 'gold', 'dark', 'green']) frames[k] = frame(k);

  const silC = new WeakMap();
  function sil(img) {
    let s = silC.get(img); if (s) return s;
    s = cnv(img.width, img.height); const x = s.getContext('2d');
    x.drawImage(img, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#1a1430'; x.fillRect(0, 0, s.width, s.height);
    silC.set(img, s); return s;
  }
  const lily = outline(paint(8, 5, R => { R(1, 0, 6, 5, '#3f9a44'); R(0, 1, 8, 3, '#3f9a44'); R(1, 1, 4, 2, '#62b04c'); R(4, 2, 4, 1, '#2a6e30'); }), '#1a4a22');
  const lilyF = outline(paint(4, 4, R => { R(1, 0, 2, 4, '#ff9ac0'); R(0, 1, 4, 2, '#ff9ac0'); R(1, 1, 2, 2, '#ffe07a'); }), '#8a3a5a');

  // maleza y rocas con volumen
  function blob(R, cx, cy, rx, ry, cols, seed) {
    for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) {
      const e = (x * x) / (rx * rx) + (y * y) / (ry * ry); if (e > 1.05) continue;
      const l = (-x / rx * .7 - y / ry) * .6 + h3(cx + x, cy + y, seed) * .35 - .1;
      let c = l > .5 ? cols[4] : l > .18 ? cols[3] : l > -.25 ? cols[2] : cols[1];
      if (e > .72 && (x / rx + y / ry) > .5) c = cols[0];
      R(cx + x, cy + y, 1, 1, c);
    }
  }
  const ROCKC = ['#3a3c44', '#5a5d66', '#7c7f88', '#a0a3ac', '#c8cbd2'];
  const rocks2 = [0, 1, 2].map(v => outline(paint(16, 13, R => {
    const r = rnd(v * 71 + 5);
    if (v === 2) { blob(R, 5, 8, 4, 3, ROCKC, 3); blob(R, 10, 6, 5, 5, ROCKC, 4); }
    else blob(R, 8, 7, 6 + v, 5 - v, ROCKC, v);
    for (let i = 0; i < 2; i++) { let x = 5 + Math.floor(r() * 6), y = 5 + Math.floor(r() * 3); for (let k = 0; k < 3; k++) { R(x, y, 1, 1, '#4a4c54'); x += r() < .5 ? 1 : 0; y++; } }
  }), '#24222a'));
  const moss = rocks2.map(img => { const c = cnv(img.width, img.height), x = c.getContext('2d'); x.drawImage(img, 0, 0); for (let i = 0; i < 9; i++) { const px = 4 + (h3(i, 1, 9) * 9 | 0), py = 2 + (h3(i, 2, 9) * 3 | 0); x.fillStyle = i % 2 ? '#5a8a3a' : '#7aaa4a'; x.fillRect(px, py, 2, 1); } return c; });
  const WEEDC = [['#183a18', '#2a5e26', '#3f8434', '#62a848', '#8ccc60'], ['#143214', '#245222', '#36762e', '#529a40', '#7cc058'], ['#3e3010', '#6a5420', '#927a30', '#b89c44', '#dcc060'], ['#4a5258', '#6a747a', '#8c969c', '#b0bac0', '#e8eef2']];
  const weeds2 = WEEDC.map((c, s) => [0, 1, 2].map(v => outline(paint(15, 14, R => {
    const r = rnd(s * 31 + v * 7 + 3), n = 9 + v;
    blob(R, 7, 11, 6, 2, c, v);
    for (let i = 0; i < n; i++) {
      let x = 2 + r() * 11, y = 12; const h = 4 + Math.floor(r() * 8), lean = (r() - .5) * .9, wide = r() < .35;
      for (let k = 0; k < h; k++) { x += lean * (k / h); const col = k > h - 2 ? c[4] : k > h * .55 ? c[3] : k > 1 ? c[2] : c[1]; R(Math.round(x), y - k, wide ? 2 : 1, 1, col); if (wide) R(Math.round(x) + 1, y - k, 1, 1, k > h * .55 ? c[2] : c[1]); }
    }
    if (v === 0 && s < 2) { R(4, 3, 1, 1, s ? '#ffe066' : '#ffffff'); R(3, 4, 3, 1, s ? '#ffe066' : '#ffffff'); R(4, 4, 1, 1, '#f3a43a'); }
  }), c[0])));
  Object.assign(SPR, { rocks2, moss, weeds2 });
  Object.assign(SPR, { orbs, trees2, blades, frames, sil, lily, lilyF, h3 });
})();
