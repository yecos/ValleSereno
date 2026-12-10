// @ts-nocheck
// Arte de la fase 2: negocios del barrio, mina, palmeras, puente, escaleras, cristales, objetos de recolección, gemas, comida y vecinos nuevos.
import { SPR } from './sprites';
(() => {
  const { cnv, paint, outline, disc, person, FARMER, flip } = SPR;
  function roof(R, x0, x1, y0, y1, c1, c2, inset) {
    for (let y = y0; y <= y1; y++) { const t = (y - y0) / (y1 - y0), a = Math.round(x0 + inset * (1 - t)), b = Math.round(x1 - inset * (1 - t)); R(a, y, b - a, 1, (Math.floor((y - y0) / 3) % 2) ? c2 : c1); }
    for (let y = y0 + 3; y < y1; y += 3) for (let x = x0 + (y % 2) * 4; x < x1; x += 8) R(x, y, 1, 2, c2);
  }
  function win(R, x, y, w, h, g = '#9fd8f2') { R(x, y, w, h, '#4a2c16'); R(x + 1, y + 1, w - 2, h - 2, g); R(x + 1, y + 1, Math.max(1, (w - 2) >> 1), 2, '#d6f0fb'); R(x + (w >> 1), y + 1, 1, h - 2, '#4a2c16'); }
  function snow(R, x0, x1, y0, inset, rows) { for (let y = y0; y < y0 + rows; y++) R(x0 + inset - (y - y0), y, x1 - x0 - 2 * inset + 2 * (y - y0), 1, '#f4f8fb'); }
  function door(R, x, y, w, h, c) { R(x, y, w, h, '#3a2010'); R(x + 1, y + 1, w - 2, h - 1, c); R(x + w - 3, y + (h >> 1), 1, 2, '#ffd25a'); }
  function sign(R, x, y, w, h, bg, fn) { R(x, y, w, h, '#4a2c16'); R(x + 1, y + 1, w - 2, h - 2, bg); fn && fn(x + 1, y + 1); }
  const B = {
    super: s => paint(88, 62, R => {
      R(4, 26, 80, 36, '#f2e6cc'); R(4, 58, 80, 4, '#8a8a8a'); roof(R, 0, 88, 6, 28, '#4a7ab8', '#3a62a0', 16); R(0, 28, 88, 2, '#22406a'); if (s === 3) snow(R, 0, 88, 6, 16, 5);
      for (let i = 0; i < 88; i += 8) { R(i, 30, 8, 6, (i / 8) % 2 ? '#ffffff' : '#4a7ab8'); R(i + 2, 36, 4, 2, (i / 8) % 2 ? '#ffffff' : '#4a7ab8'); }
      win(R, 8, 40, 22, 14); win(R, 58, 40, 22, 14); door(R, 36, 40, 16, 22, '#6a8ac8');
      for (let i = 0; i < 5; i++) { R(10 + i * 4, 50, 3, 3, ['#e8412f', '#f6d040', '#4caf3c', '#f08a2a', '#b06ad0'][i]); R(60 + i * 4, 50, 3, 3, ['#f6d040', '#e8412f', '#f08a2a', '#4caf3c', '#e8412f'][i]); }
      sign(R, 30, 14, 28, 10, '#fff4d8', (x, y) => { R(x + 4, y + 2, 4, 5, '#e8412f'); R(x + 11, y + 2, 4, 5, '#f6d040'); R(x + 18, y + 2, 4, 5, '#4caf3c'); });
    }),
    clinica: s => paint(72, 60, R => {
      R(4, 26, 64, 34, '#fbfbf6'); for (let y = 30; y < 58; y += 4) R(4, y, 64, 1, '#e8e8e0'); R(4, 56, 64, 4, '#8a8a8a'); roof(R, 0, 72, 6, 28, '#8ac8d8', '#6aa8b8', 14); R(0, 28, 72, 2, '#3a6a7a'); if (s === 3) snow(R, 0, 72, 6, 14, 5);
      win(R, 8, 36, 14, 12); win(R, 50, 36, 14, 12); door(R, 28, 38, 16, 22, '#c8e8f0');
      R(30, 8, 12, 12, '#ffffff'); R(34, 9, 4, 10, '#e8414a'); R(31, 12, 10, 4, '#e8414a');
    }),
    iglesia: s => paint(104, 96, R => {
      R(10, 50, 84, 46, '#f4efe2'); for (let y = 54; y < 94; y += 5) R(10, y, 84, 1, '#e4dcc8'); R(10, 92, 84, 4, '#9a9a9a');
      roof(R, 4, 100, 30, 52, '#8a4a2a', '#6e3a20', 16); R(4, 52, 96, 2, '#4a2414'); if (s === 3) snow(R, 4, 100, 30, 16, 5);
      R(40, 6, 24, 46, '#f4efe2'); R(40, 6, 24, 2, '#d8d0bc'); for (let y = 0; y < 8; y++) R(38 + y, 6 - y, 28 - 2 * y, 1, '#6e3a20');
      R(51, -10, 2, 10, '#c8a040'); R(48, -7, 8, 2, '#c8a040'); R(46, 16, 12, 14, '#4a2c16'); disc(R, 52, 24, 4, '#c8a040');
      R(42, 66, 20, 30, '#4a2c16'); R(44, 68, 16, 28, '#8a5a32'); R(51, 68, 2, 28, '#4a2c16'); disc(R, 52, 66, 8, '#4a2c16'); disc(R, 52, 66, 6, '#8a5a32');
      for (const x of [18, 76]) { R(x, 60, 10, 22, '#4a2c16'); R(x + 1, 61, 8, 20, '#9ab8e8'); R(x + 1, 61, 4, 10, '#e8a0c8'); R(x + 5, 71, 4, 10, '#f6d070'); }
    }),
    biblio: s => paint(88, 62, R => {
      R(4, 26, 80, 36, '#b05a3a'); for (let y = 28; y < 58; y += 4) for (let x = 4 + ((y / 4) % 2) * 4; x < 84; x += 8) R(x, y, 7, 3, '#c26a48'); R(4, 58, 80, 4, '#6a4a3a');
      roof(R, 0, 88, 6, 28, '#3e4a3a', '#2e3a2a', 16); R(0, 28, 88, 2, '#1e2a1a'); if (s === 3) snow(R, 0, 88, 6, 16, 5);
      for (const x of [8, 24, 56, 72]) win(R, x, 36, 10, 14, '#f8e4a0'); door(R, 37, 38, 14, 24, '#4a3a6a');
      sign(R, 32, 12, 24, 10, '#fff4d8', (x, y) => { R(x + 3, y + 1, 6, 7, '#3c66b8'); R(x + 10, y + 1, 6, 7, '#d8453a'); R(x + 9, y + 1, 1, 7, '#4a2c16'); });
    }),
    taberna: s => paint(88, 62, R => {
      R(4, 26, 80, 36, '#9a6a3a'); for (let x = 6; x < 84; x += 6) R(x, 26, 1, 36, '#7a4a26'); R(4, 58, 80, 4, '#5a3a22');
      roof(R, 0, 88, 6, 28, '#6a2a1e', '#541e14', 16); R(0, 28, 88, 2, '#2e0e08'); if (s === 3) snow(R, 0, 88, 6, 16, 5);
      win(R, 8, 36, 18, 14, '#ffd27a'); win(R, 62, 36, 18, 14, '#ffd27a'); door(R, 36, 38, 16, 24, '#5a3418');
      R(56, 20, 2, 10, '#3a2010'); sign(R, 50, 30, 14, 10, '#e0aa70', (x, y) => { R(x + 3, y + 1, 6, 7, '#ffd25a'); R(x + 3, y + 1, 6, 2, '#ffffff'); R(x + 9, y + 3, 2, 3, '#ffd25a'); });
      R(10, 54, 8, 8, '#7a4a26'); R(10, 54, 8, 2, '#a06a38'); R(70, 54, 8, 8, '#7a4a26'); R(70, 54, 8, 2, '#a06a38');
    }),
    carpin: s => paint(88, 62, R => {
      R(4, 26, 80, 36, '#c8975a'); for (let y = 28; y < 58; y += 5) R(4, y, 80, 1, '#a87840'); R(4, 58, 80, 4, '#6a4a3a');
      roof(R, 0, 88, 6, 28, '#5a6a3a', '#4a5a2e', 16); R(0, 28, 88, 2, '#2a3a1a'); if (s === 3) snow(R, 0, 88, 6, 16, 5);
      win(R, 8, 36, 14, 12); win(R, 66, 36, 14, 12); R(30, 34, 28, 28, '#3a2010'); R(32, 36, 24, 26, '#8a5a32'); for (let x = 32; x < 56; x += 4) R(x, 36, 1, 26, '#6b4224');
      sign(R, 34, 14, 20, 10, '#fff4d8', (x, y) => { R(x + 2, y + 3, 12, 2, '#9ea1a8'); for (let i = 0; i < 6; i++) R(x + 2 + i * 2, y + 5, 1, 1, '#9ea1a8'); R(x + 14, y + 2, 3, 4, '#8a5a32'); });
      for (let i = 0; i < 3; i++) { disc(R, 72 + i * 4, 56, 2, '#a06a38'); R(72 + i * 4, 56, 1, 1, '#e0b070'); }
    }),
    casaA: s => paint(70, 58, R => {
      R(6, 28, 58, 30, '#e8d8a0'); R(6, 54, 58, 4, '#8a8a8a'); roof(R, 0, 70, 4, 30, '#c8702a', '#a8581e', 14); R(0, 30, 70, 2, '#2b1a10'); if (s === 3) snow(R, 0, 70, 4, 14, 6);
      win(R, 10, 36, 12, 11); win(R, 48, 36, 12, 11); door(R, 28, 38, 14, 20, '#4a7a4a');
    }),
    casaB: s => paint(70, 58, R => {
      R(6, 28, 58, 30, '#d8e0c8'); R(6, 54, 58, 4, '#8a8a8a'); roof(R, 0, 70, 4, 30, '#7a4a8a', '#5e3a6e', 14); R(0, 30, 70, 2, '#2b1a10'); if (s === 3) snow(R, 0, 70, 4, 14, 6);
      win(R, 10, 36, 12, 11); win(R, 48, 36, 12, 11); door(R, 28, 38, 14, 20, '#8a3a3a');
    }),
    mina: s => paint(60, 50, R => {
      for (let y = 0; y < 50; y++) { const w = Math.round(30 * Math.sqrt(Math.min(1, (y + 4) / 26))); R(30 - w, y, w * 2, 1, y < 6 ? '#9ea1a8' : y % 7 === 0 ? '#5e6168' : '#6d7077'); if (s < 3 && y < 9) R(30 - w + 2, y, Math.max(0, w * 2 - 4), 1, y < 5 ? '#5a9a3e' : '#4a8a34'); }
      for (let i = 0; i < 40; i++) { const x = 4 + (i * 37 % 52), y = 4 + (i * 23 % 40); R(x, y, 3, 2, i % 2 ? '#8a8c94' : '#55575d'); }
      if (s === 3) for (let y = 0; y < 6; y++) R(30 - 22 - y, y, (22 + y) * 2, 1, '#f4f8fb');
      R(18, 22, 24, 28, '#5a3418'); R(20, 26, 20, 24, '#120c0a'); R(18, 22, 24, 4, '#8a5a32'); R(18, 22, 3, 28, '#8a5a32'); R(39, 22, 3, 28, '#8a5a32');
      R(22, 44, 16, 1, '#4a4a52'); R(22, 47, 16, 1, '#4a4a52');
    })
  };
  const bcache = {};
  function district(id, s) { const k = id + s; return bcache[k] || (bcache[k] = outline(B[id](s))); }

  const palm = outline(paint(28, 40, R => {
    for (let y = 14; y < 40; y++) R(13 + Math.round(Math.sin(y / 9) * 2), y, 3, 1, y % 4 ? '#a0703a' : '#7a5028');
    const lf = (dx, dy) => { for (let i = 0; i < 12; i++) { const x = 14 + Math.round(dx * i), y = 13 + Math.round(dy * i + i * i * .06); R(x, y, 2, 2, '#3f9a44'); R(x, y + 1, 2, 1, '#2a6e30'); } };
    lf(1, -.4); lf(-1, -.4); lf(.9, .2); lf(-.9, .2); lf(.3, -.8); lf(-.3, -.8);
    disc(R, 14, 15, 2, '#6a4a22'); R(12, 16, 2, 2, '#8a6a32'); R(16, 16, 2, 2, '#8a6a32');
  }), '#1e3a1a');
  const bridge = paint(16, 16, R => { R(0, 1, 16, 14, '#a06a38'); for (let x = 0; x < 16; x += 4) { R(x, 1, 1, 14, '#7a4a26'); R(x + 1, 1, 2, 1, '#c48a52'); } R(0, 0, 16, 2, '#5a3418'); R(0, 14, 16, 2, '#5a3418'); });
  const ladder = paint(16, 16, R => { R(2, 2, 12, 12, '#120c0a'); R(3, 3, 10, 10, '#1e1410'); R(5, 2, 1, 12, '#a06a38'); R(10, 2, 1, 12, '#a06a38'); for (let y = 4; y < 14; y += 3) R(5, y, 6, 1, '#c48a52'); });
  const stairsUp = paint(16, 16, R => { for (let i = 0; i < 4; i++) { R(2 + i, 12 - i * 3, 12 - i * 2, 3, ['#6d7077', '#8a8c94', '#a5a8b0', '#c8cbd2'][i]); } R(6, 0, 4, 3, '#fff4d8'); R(7, 0, 2, 1, '#ffd25a'); });
  const crystal = [0, 1].map(v => outline(paint(14, 13, R => { const c = v ? ['#3a9a6a', '#6ad8a0', '#c8ffe0'] : ['#7a3aa8', '#b06ad8', '#f0c8ff']; disc(R, 7, 9, 4, '#6d7077'); R(4, 2, 3, 8, c[0]); R(5, 1, 1, 8, c[1]); R(8, 4, 3, 6, c[0]); R(9, 3, 1, 6, c[2]); R(6, 0, 1, 2, c[2]); }), '#24222a'));
  const ic = (w, h, fn) => outline(paint(w, h, fn));
  const I = {
    hierba: ic(10, 10, R => { R(4, 2, 2, 8, '#4caf3c'); R(1, 3, 4, 2, '#4caf3c'); R(5, 5, 4, 2, '#4caf3c'); R(2, 3, 1, 1, '#86d65e'); R(7, 5, 1, 1, '#86d65e'); }),
    brote: ic(8, 11, R => { R(2, 3, 4, 8, '#c8b060'); R(3, 0, 2, 3, '#a8c050'); R(2, 6, 4, 1, '#a08840'); R(2, 9, 4, 1, '#a08840'); }),
    florLuna: ic(10, 10, R => { R(4, 4, 1, 6, '#4caf3c'); disc(R, 5, 3, 3, '#e8e0ff'); R(4, 2, 2, 2, '#ffe066'); }),
    hierbaRoja: ic(10, 10, R => { R(4, 2, 2, 8, '#c8402e'); R(1, 3, 4, 2, '#c8402e'); R(5, 5, 4, 2, '#e86a4e'); }),
    uva: ic(10, 11, R => { R(4, 0, 2, 2, '#4caf3c'); for (const [x, y] of [[3, 3], [6, 3], [2, 5], [5, 5], [8, 5], [3, 7], [6, 7], [4, 9]]) disc(R, x, y, 1, '#6a3a9a'); }),
    hongo: ic(10, 10, R => { disc(R, 5, 4, 4, '#b06a3a'); R(1, 4, 9, 2, '#b06a3a'); R(4, 6, 3, 4, '#f0e6d0'); R(3, 2, 2, 1, '#e0a070'); }),
    trufa: ic(10, 9, R => { disc(R, 5, 5, 4, '#4a3428'); R(3, 3, 2, 1, '#6a5040'); R(6, 6, 1, 1, '#2a1a10'); }),
    concha: ic(11, 9, R => { disc(R, 5, 5, 4, '#f6d8c8'); for (let x = 2; x < 10; x += 2) R(x, 2, 1, 6, '#e0a890'); R(4, 8, 3, 1, '#e0a890'); }),
    coral: ic(10, 11, R => { R(4, 4, 2, 7, '#ff7a6a'); R(1, 1, 2, 5, '#ff7a6a'); R(7, 0, 2, 6, '#ff7a6a'); R(2, 5, 3, 1, '#ff7a6a'); R(6, 5, 2, 1, '#ff7a6a'); }),
    amatista: crystal[0], esmeralda: crystal[1],
    rubi: ic(9, 9, R => { R(2, 1, 5, 7, '#e8314a'); R(1, 3, 7, 3, '#e8314a'); R(3, 2, 2, 2, '#ffb0c0'); }),
    diamante: ic(10, 9, R => { R(1, 2, 8, 2, '#c8f0ff'); R(2, 4, 6, 2, '#a0e0f8'); R(3, 6, 4, 2, '#80c8e8'); R(3, 0, 4, 2, '#ffffff'); }),
    pan: ic(12, 8, R => { R(1, 2, 10, 6, '#d8a050'); R(2, 1, 8, 2, '#e8b868'); R(3, 3, 1, 3, '#b07830'); R(6, 3, 1, 3, '#b07830'); R(9, 3, 1, 3, '#b07830'); }),
    jugo: ic(7, 11, R => { R(1, 2, 5, 9, '#ffb030'); R(1, 2, 5, 2, '#ffffff'); R(4, 0, 1, 3, '#e8414a'); }),
    sopa: ic(12, 9, R => { R(1, 3, 10, 5, '#f0e6d0'); R(2, 3, 8, 2, '#e8a050'); R(3, 0, 1, 2, '#ffffff'); R(7, 0, 1, 2, '#ffffff'); }),
    plato: ic(12, 9, R => { R(0, 5, 12, 3, '#f0e6d0'); R(2, 2, 4, 4, '#a85a2a'); R(6, 3, 4, 3, '#4caf3c'); R(5, 1, 2, 2, '#f6d040'); }),
    cafe: ic(10, 9, R => { R(1, 2, 7, 7, '#f0e6d0'); R(2, 3, 5, 2, '#5a3418'); R(8, 4, 2, 3, '#f0e6d0'); R(3, 0, 1, 2, '#ffffff'); }),
    tonico: ic(7, 11, R => { R(2, 0, 3, 2, '#c8a040'); R(1, 2, 5, 9, '#c83a8a'); R(1, 2, 2, 9, '#f080c0'); R(2, 6, 3, 2, '#ffe066'); }),
    libro: ic(10, 11, R => { R(1, 1, 8, 10, '#3c66b8'); R(1, 1, 2, 10, '#2a4884'); R(4, 4, 4, 1, '#ffd25a'); R(8, 2, 1, 8, '#fff4d8'); }),
    martilloC: ic(10, 10, R => { for (let i = 0; i < 6; i++) R(1 + i, 9 - i, 1, 1, '#c48a52'); R(5, 0, 5, 3, '#8a5a32'); })
  };
  const P = (h, b, c, extra = {}) => ({ ...FARMER, h, H: shade(h), j: tint(h), r: extra.r || h, b, B: shade(b), l: tint(b), c, C: shade(c), y: extra.y || '#ffd25a', ...extra });
  function shade(hx) { const n = parseInt(hx.slice(1), 16); const f = v => Math.max(0, Math.round(v * .75)); return '#' + [n >> 16 & 255, n >> 8 & 255, n & 255].map(f).map(v => v.toString(16).padStart(2, '0')).join(''); }
  function tint(hx) { const n = parseInt(hx.slice(1), 16); const f = v => Math.min(255, Math.round(v + (255 - v) * .3)); return '#' + [n >> 16 & 255, n >> 8 & 255, n & 255].map(f).map(v => v.toString(16).padStart(2, '0')).join(''); }
  const NPAL = {
    gloria: P('#3a2a20', '#4a7ab8', '#ffffff'), andres: P('#2b1a10', '#f0f0ea', '#6aa8b8', { r: '#2b1a10' }), elena: P('#f0e0b0', '#e8a0b8', '#ffffff'),
    ines: P('#5a2a1a', '#8a3a2a', '#f0d8a0'), valentina: P('#e8c050', '#4caf7a', '#fff0d0'), ramiro: P('#c8c0b8', '#2b2a30', '#ffffff', { r: '#c8c0b8' }),
    clara: P('#4a2a5a', '#6a4a8a', '#d8d0e8'), gonzalo: P('#8a4a1e', '#5a6a3a', '#c8a070'), samuel: P('#2a2a2a', '#3a5a8a', '#e8553a'),
    carmen: P('#e8e8e8', '#8a5a7a', '#c8b8a8', { r: '#e8e8e8' }), pablo: P('#e8892e', '#3c9ad8', '#ffe066')
  };
  for (const k in NPAL) SPR.npcs[k] = person(NPAL[k]);
  Object.assign(SPR, { district, palm, bridge, ladder, stairsUp, crystal, ICON5: I });
})();
