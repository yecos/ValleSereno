// @ts-nocheck
import { SPR } from './sprites';
// Valle Sereno — arte del pueblo, animales, vecinos e íconos de objetos
(() => {
  const { cnv, paint, outline, disc, person, FARMER, flip } = SPR;
  const h3 = SPR.h3;

  /* ---------- edificios ---------- */
  function roofRows(R, x0, x1, y0, y1, c1, c2, inset) {
    for (let y = y0; y <= y1; y++) { const t = (y - y0) / (y1 - y0), a = Math.round(x0 + inset * (1 - t)), b = Math.round(x1 - inset * (1 - t)); R(a, y, b - a, 1, (Math.floor((y - y0) / 3) % 2) ? c2 : c1); }
    for (let y = y0 + 3; y < y1; y += 3) for (let x = x0 + (y % 2) * 4; x < x1; x += 8) R(x, y, 1, 2, c2);
  }
  function windowAt(R, x, y, w, h, glass = '#9fd8f2') { R(x, y, w, h, '#4a2c16'); R(x + 1, y + 1, w - 2, h - 2, glass); R(x + 1, y + 1, Math.max(1, (w - 2) >> 1), 2, '#d6f0fb'); R(x + (w >> 1), y + 1, 1, h - 2, '#4a2c16'); R(x + 1, y + (h >> 1), w - 2, 1, '#4a2c16'); }
  function snowRoof(R, x0, x1, y0, inset, rows) { for (let y = y0; y < y0 + rows; y++) { const a = x0 + inset, b = x1 - inset; R(a - (y - y0), y, b - a + 2 * (y - y0), 1, '#f4f8fb'); } }

  function herreria(season) {
    return outline(paint(72, 62, R => {
      R(4, 28, 64, 34, '#8a8c94'); for (let y = 30; y < 60; y += 5) for (let x = 4 + ((y / 5) % 2) * 5; x < 68; x += 10) { R(x, y, 9, 4, '#9ea1a8'); R(x, y, 9, 1, '#b8bbc2'); R(x + 8, y, 1, 4, '#6d7077'); }
      roofRows(R, 0, 72, 6, 30, '#3e4a5a', '#2e3846', 14); R(0, 30, 72, 2, '#1e2630');
      if (season === 3) snowRoof(R, 0, 72, 6, 14, 6);
      R(50, 0, 10, 18, '#6d6066'); R(50, 0, 10, 2, '#4a4048'); R(52, 3, 6, 2, '#ff8a3a');
      R(24, 40, 22, 22, '#2b1a10'); R(26, 42, 18, 20, '#5a2a10'); R(28, 50, 14, 10, '#ff8a3a'); R(30, 52, 10, 6, '#ffd060'); R(24, 40, 22, 2, '#4a2c16');
      windowAt(R, 8, 38, 12, 11); windowAt(R, 52, 38, 12, 11);
      R(46, 32, 1, 6, '#3a2010'); R(42, 38, 10, 6, '#5a3418'); R(44, 39, 6, 2, '#9ea1a8'); R(43, 41, 8, 2, '#7d7f86');
    }));
  }
  function ganaderia(season) {
    return outline(paint(88, 62, R => {
      R(4, 26, 80, 36, '#b8402e'); for (let x = 6; x < 84; x += 6) R(x, 26, 1, 36, '#9a3424');
      R(4, 26, 80, 2, '#f0e6d8'); R(4, 58, 80, 4, '#6a4a3a');
      for (let y = 4; y <= 27; y++) { const t = (y - 4) / 23, a = Math.round(18 - 18 * t), b = Math.round(70 + 18 * t); R(a, y, b - a, 1, (Math.floor((y - 4) / 3) % 2) ? '#5a3226' : '#6e3e2e'); }
      R(0, 26, 88, 2, '#3e2018'); if (season === 3) snowRoof(R, 0, 88, 4, 18, 6);
      R(32, 34, 24, 28, '#f0e6d8'); R(34, 36, 20, 26, '#a8382a'); for (let i = 0; i < 20; i++) { R(34 + i, 36 + Math.round(i * 1.3), 2, 1, '#f0e6d8'); R(53 - i, 36 + Math.round(i * 1.3), 2, 1, '#f0e6d8'); } R(43, 36, 2, 26, '#f0e6d8');
      windowAt(R, 10, 36, 12, 11); windowAt(R, 66, 36, 12, 11);
      R(38, 10, 12, 10, '#f0e6d8'); R(40, 12, 8, 6, '#3a2010');
      R(6, 52, 14, 10, '#e8c060'); R(6, 52, 14, 2, '#f8e090'); for (let x = 8; x < 20; x += 3) R(x, 54, 1, 8, '#c89a40');
    }));
  }
  function ayunt(season) {
    return outline(paint(104, 78, R => {
      R(6, 42, 92, 36, '#efe6d2'); for (let y = 46; y < 76; y += 4) R(6, y, 92, 1, '#e0d4ba');
      for (const x of [10, 30, 66, 86]) { R(x, 44, 6, 34, '#ffffff'); R(x + 5, 44, 1, 34, '#d0c6b0'); }
      roofRows(R, 0, 104, 22, 44, '#3a5a8a', '#2c4670', 18); R(0, 44, 104, 2, '#1e3050');
      if (season === 3) snowRoof(R, 0, 104, 22, 18, 5);
      R(40, 4, 24, 40, '#efe6d2'); R(40, 4, 24, 2, '#c8bca4'); for (let y = 0; y < 6; y++) R(38 + y, 4 - y, 28 - 2 * y, 1, '#2c4670');
      disc(R, 52, 18, 7, '#5a3418'); disc(R, 52, 18, 6, '#fffaf0'); R(52, 13, 1, 5, '#2b1a10'); R(52, 18, 4, 1, '#2b1a10');
      R(51, -6, 1, 10, '#6b4224'); R(52, -6, 8, 5, '#e8553a'); R(52, -4, 8, 1, '#ffd25a');
      R(44, 56, 16, 22, '#5a3418'); R(46, 58, 12, 20, '#8a5a32'); R(51, 58, 2, 20, '#5a3418'); R(54, 66, 2, 2, '#ffd25a');
      for (const x of [18, 74]) windowAt(R, x, 52, 12, 14);
      R(40, 76, 24, 2, '#b8b0a0');
    }));
  }
  function casa(season, wall, roof, roofD, door) {
    return outline(paint(70, 58, R => {
      R(6, 28, 58, 30, wall); for (let y = 31; y < 56; y += 4) R(6, y, 58, 1, 'rgba(0,0,0,.08)'); R(6, 54, 58, 4, '#8a8a8a');
      roofRows(R, 0, 70, 4, 30, roof, roofD, 14); R(0, 30, 70, 2, '#2b1a10');
      if (season === 3) snowRoof(R, 0, 70, 4, 14, 6);
      R(28, 38, 14, 20, '#4a2c16'); R(30, 40, 10, 18, door); R(37, 48, 2, 2, '#ffd25a');
      windowAt(R, 10, 36, 12, 11); windowAt(R, 48, 36, 12, 11);
      R(9, 47, 14, 3, '#8a5a32'); R(47, 47, 14, 3, '#8a5a32'); for (let i = 0; i < 4; i++) { R(10 + i * 3, 45, 2, 2, ['#ff7aa8', '#ffd25a', '#ffffff', '#ff7aa8'][i]); R(48 + i * 3, 45, 2, 2, ['#9ab8ff', '#ffd25a', '#ff7aa8', '#ffffff'][i]); }
    }));
  }
  function establo(season) {
    return outline(paint(72, 60, R => {
      R(4, 24, 64, 36, '#a83a2a'); for (let x = 6; x < 68; x += 5) R(x, 24, 1, 36, '#8e3022'); R(4, 24, 64, 2, '#f0e6d8'); R(4, 56, 64, 4, '#5a3a2a');
      for (let y = 2; y <= 25; y++) { const t = (y - 2) / 23, a = Math.round(14 - 14 * t), b = Math.round(58 + 14 * t); R(a, y, b - a, 1, (Math.floor((y - 2) / 3) % 2) ? '#4a2a20' : '#5e3628'); }
      R(0, 24, 72, 2, '#2e1a12'); if (season === 3) snowRoof(R, 0, 72, 2, 14, 6);
      R(22, 32, 28, 28, '#f0e6d8'); R(24, 34, 11, 26, '#2b1a10'); R(37, 34, 11, 26, '#2b1a10');
      R(24, 34, 11, 26, '#8e3022'); R(37, 34, 11, 26, '#8e3022'); for (let i = 0; i < 11; i++) { R(24 + i, 34 + Math.round(i * 2.3), 1, 2, '#f0e6d8'); R(47 - i, 34 + Math.round(i * 2.3), 1, 2, '#f0e6d8'); }
      R(30, 8, 12, 10, '#f0e6d8'); R(32, 10, 8, 6, '#3a2010'); windowAt(R, 6, 34, 10, 10); windowAt(R, 56, 34, 10, 10);
    }));
  }
  const cache = {};
  const BUILD = {
    herreria, ganaderia, ayunt, establo,
    casaL: s => casa(s, '#f6d8e0', '#c8506a', '#a83a54', '#7a4a8a'),
    casaT: s => casa(s, '#d8e8f0', '#3a7a8a', '#2a5a6a', '#3a5a8a')
  };
  function building(id, season) { const k = id + season; return cache[k] || (cache[k] = BUILD[id](season)); }

  const statue = outline(paint(14, 26, R => { R(3, 20, 8, 6, '#9ea1a8'); R(3, 20, 8, 1, '#c8cbd2'); R(5, 6, 4, 14, '#b8bbc2'); disc(R, 7, 4, 3, '#c8cbd2'); R(2, 9, 3, 2, '#b8bbc2'); R(9, 9, 3, 2, '#b8bbc2'); R(1, 7, 2, 3, '#b8bbc2'); R(6, 3, 1, 1, '#ffffff'); R(8, 6, 1, 14, '#8a8c94'); }));
  const trough = [0, 1].map(full => outline(paint(16, 10, R => { R(0, 2, 16, 8, '#8a5a32'); R(0, 2, 16, 1, '#c48a52'); R(2, 3, 12, 4, full ? '#d8b850' : '#4a2c16'); if (full) for (let i = 0; i < 6; i++) R(3 + i * 2, 3, 1, 2, '#f0d070'); R(1, 8, 2, 2, '#5a3418'); R(13, 8, 2, 2, '#5a3418'); })));
  const fenceV = outline(paint(8, 18, R => { R(2, 0, 4, 18, '#a06a38'); R(2, 0, 4, 1, '#d9a46a'); R(5, 1, 1, 17, '#7a4a26'); R(0, 4, 8, 2, '#c48a52'); R(0, 11, 8, 2, '#c48a52'); }));
  const bench = outline(paint(18, 10, R => { R(0, 2, 18, 3, '#a06a38'); R(0, 2, 18, 1, '#d9a46a'); R(1, 5, 2, 5, '#5a3418'); R(15, 5, 2, 5, '#5a3418'); R(0, 0, 18, 1, '#8a5a32'); }));

  /* ---------- animales ---------- */
  function cow(fr) {
    return outline(paint(20, 15, R => {
      const lg = fr ? [3, 6, 12, 15] : [4, 5, 13, 14];
      for (const x of lg) R(x, 11, 2, 4, '#e8e0d4');
      R(2, 4, 15, 8, '#fffaf0'); R(2, 10, 15, 2, '#e0d6c4'); R(5, 5, 4, 3, '#2b2a30'); R(11, 7, 4, 3, '#2b2a30'); R(3, 9, 2, 2, '#2b2a30');
      R(15, 2, 5, 6, '#fffaf0'); R(17, 6, 3, 3, '#f2a0a8'); R(18, 4, 1, 1, '#2b1a10'); R(15, 1, 2, 2, '#e8e0d4'); R(19, 1, 1, 2, '#e8e0d4'); R(0, 5, 2, 1, '#2b2a30'); R(8, 12, 3, 2, '#f2a0a8');
    }));
  }
  function sheep(fr, shorn) {
    return outline(paint(17, 14, R => {
      const lg = fr ? [3, 6, 10, 13] : [4, 5, 11, 12];
      for (const x of lg) R(x, 10, 2, 4, '#3a3038');
      if (shorn) { R(3, 5, 11, 6, '#f0e8dc'); R(3, 9, 11, 2, '#d8ccb8'); }
      else { disc(R, 5, 6, 3, '#fffaf0'); disc(R, 9, 5, 4, '#fffaf0'); disc(R, 12, 7, 3, '#fffaf0'); R(3, 8, 11, 3, '#ece4d6'); R(6, 3, 2, 1, '#ffffff'); R(9, 2, 3, 1, '#ffffff'); }
      R(13, 3, 4, 5, '#3a3038'); R(15, 4, 1, 1, '#ffffff'); R(13, 2, 2, 2, '#fffaf0');
    }));
  }
  const animals = {
    vaca: { right: [cow(0), cow(1)] }, oveja: { right: [sheep(0, 0), sheep(1, 0)] }, ovejaP: { right: [sheep(0, 1), sheep(1, 1)] }
  };
  for (const k in animals) animals[k].left = animals[k].right.map(flip);

  /* ---------- vecinos ---------- */
  const NPAL = {
    ernesto: { ...FARMER, h: '#4a3020', H: '#2e1c10', j: '#6a4830', r: '#c8c0b8', b: '#4a4a5a', B: '#34343e', l: '#6a6a7a', c: '#ecebe6', C: '#c8c6be', y: '#c8a040' },
    lucia: { ...FARMER, h: '#d0582a', H: '#a8401a', j: '#f08a4a', r: '#d0582a', b: '#d86aa0', B: '#b04a80', l: '#f090c0', c: '#fff0f4', C: '#e8c8d4', y: '#ffffff' },
    tomas: { ...FARMER, h: '#2f6a9a', H: '#1f4a70', j: '#4f8aba', r: '#3a2a20', b: '#6a8a5a', B: '#4a6a3e', l: '#8aaa78', c: '#e8c070', C: '#c09a48', y: '#2b1a10' },
    marta: { ...FARMER, h: '#a82a1c', H: '#801c10', j: '#d0483a', r: '#2b1a10', b: '#5a4a40', B: '#3e322a', l: '#7a685c', c: '#c8a080', C: '#a07a5a', y: '#9ea1a8', s: '#d8a078', S: '#b07a54' },
    julian: { ...FARMER, h: '#e0c070', H: '#b89848', j: '#f8e098', r: '#6b3d1e', b: '#7a5a3a', B: '#5a3e24', l: '#9a7a52', c: '#5aa05a', C: '#3e7a3e', y: '#ffd25a' }
  };
  const npcs = {}; for (const k in NPAL) npcs[k] = person(NPAL[k]);

  /* ---------- íconos ---------- */
  const I = {
    leche: outline(paint(10, 12, R => { R(2, 3, 6, 9, '#fffaf0'); R(3, 0, 4, 3, '#e8e0d4'); R(2, 3, 6, 1, '#4f93d6'); R(2, 6, 6, 3, '#4f93d6'); R(3, 7, 2, 1, '#ffffff'); R(7, 4, 1, 8, '#d8d0c4'); })),
    lana: outline(paint(12, 11, R => { disc(R, 4, 6, 3, '#fffaf0'); disc(R, 8, 5, 3, '#fffaf0'); R(2, 6, 9, 4, '#f0e8dc'); R(4, 3, 2, 1, '#ffffff'); })),
    pezS: outline(paint(12, 7, R => { R(2, 2, 7, 3, '#8ab8d8'); R(3, 1, 5, 5, '#8ab8d8'); R(9, 1, 3, 5, '#6a98b8'); R(3, 2, 1, 1, '#2b1a10'); R(4, 4, 4, 1, '#d8eef8'); })),
    pezM: outline(paint(14, 8, R => { R(2, 2, 9, 4, '#e0a050'); R(3, 1, 7, 6, '#e0a050'); R(11, 1, 3, 6, '#c08030'); R(3, 2, 1, 1, '#2b1a10'); R(4, 5, 6, 1, '#f8d8a0'); R(6, 1, 3, 1, '#c08030'); })),
    pezL: outline(paint(16, 9, R => { R(2, 2, 11, 5, '#6a8a6a'); R(3, 1, 9, 7, '#6a8a6a'); R(13, 1, 3, 7, '#4a6a4a'); R(3, 3, 1, 1, '#2b1a10'); R(4, 6, 8, 1, '#c8d8b8'); for (let x = 5; x < 12; x += 2) R(x, 3, 1, 1, '#4a6a4a'); })),
    cobre: outline(paint(10, 9, R => { disc(R, 5, 5, 4, '#b8683a'); R(3, 3, 2, 2, '#e89a6a'); R(6, 6, 2, 1, '#8a4a2a'); })),
    plata: outline(paint(10, 9, R => { disc(R, 5, 5, 4, '#b8bcc8'); R(3, 3, 2, 2, '#ffffff'); R(6, 6, 2, 1, '#8a8e9a'); })),
    oro: outline(paint(10, 9, R => { disc(R, 5, 5, 4, '#f0c030'); R(3, 3, 2, 2, '#fff4a0'); R(6, 6, 2, 1, '#b88a10'); })),
    cana: outline(paint(10, 10, R => { for (let i = 0; i < 8; i++) R(1 + i, 9 - i, 1, 1, '#c48a52'); R(8, 1, 1, 1, '#8a5a32'); R(9, 2, 1, 6, '#e8e8e8'); R(9, 8, 1, 1, '#e8553a'); R(2, 6, 2, 2, '#4a4a52'); })),
    ordenadora: outline(paint(10, 10, R => { R(2, 3, 6, 7, '#c8cbd2'); R(2, 3, 6, 1, '#ffffff'); R(3, 0, 1, 3, '#7d7f86'); R(6, 0, 1, 3, '#7d7f86'); R(3, 6, 4, 2, '#9ea1a8'); })),
    tijeras: outline(paint(10, 10, R => { for (let i = 0; i < 6; i++) { R(4 + i, 4 - (i >> 1), 1, 1, '#c8cbd2'); R(4 + i, 5 + (i >> 1), 1, 1, '#c8cbd2'); } R(1, 2, 3, 3, '#e8553a'); R(1, 6, 3, 3, '#e8553a'); R(2, 3, 1, 1, '#2b1a10'); R(2, 7, 1, 1, '#2b1a10'); })),
    forraje: outline(paint(12, 11, R => { R(1, 3, 10, 8, '#e0c060'); R(1, 3, 10, 1, '#f8e090'); for (let x = 2; x < 11; x += 2) R(x, 4, 1, 7, '#c09a40'); R(1, 6, 10, 1, '#8a5a32'); })),
    pastel: outline(paint(12, 10, R => { R(1, 4, 10, 6, '#f0d0a0'); R(1, 4, 10, 2, '#fff4f8'); R(1, 9, 10, 1, '#c89a6a'); R(3, 2, 1, 2, '#ffd25a'); R(6, 1, 1, 3, '#ffd25a'); R(9, 2, 1, 2, '#ffd25a'); R(4, 5, 2, 1, '#e8553a'); R(8, 5, 2, 1, '#e8553a'); })),
    corazon: outline(paint(9, 8, R => { R(1, 1, 3, 3, '#e8414a'); R(5, 1, 3, 3, '#e8414a'); R(1, 3, 7, 2, '#e8414a'); R(2, 5, 5, 1, '#e8414a'); R(3, 6, 3, 1, '#e8414a'); R(2, 1, 1, 1, '#ff9aa0'); })),
    vaca: null, oveja: null
  };
  I.vaca = animals.vaca.right[0]; I.oveja = animals.oveja.right[0];
  const bobber = paint(4, 5, R => { R(1, 0, 2, 2, '#e8414a'); R(0, 2, 4, 2, '#ffffff'); R(1, 4, 2, 1, '#2b1a10'); });

  Object.assign(SPR, { building, statue, trough, fenceV, bench, animals, npcs, ICON3: I, bobber });
  Object.assign(SPR.TOOLART, { cana: I.cana, ordenadora: I.ordenadora, tijeras: I.tijeras });
})();
