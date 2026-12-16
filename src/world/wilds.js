// Ampliación del mapa: el pueblo original ocupa el bloque `core` (arriba-izquierda).
// Este módulo es puro (sin DOM ni STATE) para poder probarlo en Node.
//
// Añade: tramo este de la calle y mirador, río hacia el este con puente, y toda la mitad sur
// (camino real E–O, cruce con plaza, lago con muelle, bosque con claros, prado y huerto).

const mkNoise = (seed) => {
  const h = (x, y) => {
    let n = (x * 374761393 + y * 668265263 + seed * 144665) | 0;
    n = (n ^ (n >>> 13)) * 1274126177;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  };
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
};

/**
 * @param {Array<Array<{k:string}>>} a mapa ya creado (w × h). Fuera de `core` debe ser hierba.
 * @param {() => number} rng generador 0..1
 * @param {{w:number,h:number,core:{w:number,h:number}}} dims
 */
export function generateWilds(a, rng, { w, h, core }) {
  const set = (x, y, t) => { if (x >= 0 && y >= 0 && x < w && y < h) a[y][x] = t; };
  const kind = (x, y) => (a[y] && a[y][x] ? a[y][x].k : null);
  const noise = mkNoise(7919);
  const noise2 = mkNoise(104729);
  const rect = (x0, y0, x1, y1, f) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) f(x, y); };
  const clearTrees = (x0, y0, x1, y1) => rect(x0, y0, x1, y1, (x, y) => { if (['tree', 'bush', 'stump'].includes(kind(x, y))) set(x, y, { k: 'grass' }); });
  const ellipse = (cx, cy, rx, ry, wobble, f) => {
    for (let y = Math.floor(cy - ry - 2); y <= Math.ceil(cy + ry + 2); y++)
      for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
        const dx = (x - cx) / rx, dy = (y - cy) / ry;
        const r = Math.sqrt(dx * dx + dy * dy) + (noise2(x * 0.35, y * 0.35) - 0.5) * wobble;
        if (r < 1) f(x, y, r);
      }
  };
  const carve = (x0, y0, x1, y1) => {            // camino en L, 1 casilla, atraviesa lo que haya salvo agua
    let x = x0, y = y0;
    if (kind(x, y) !== 'water' && kind(x, y) !== 'bridge') set(x, y, { k: 'path' });
    const step = (nx, ny) => { x = nx; y = ny; if (kind(x, y) !== 'water' && kind(x, y) !== 'bridge') set(x, y, { k: 'path' }); };
    while (x !== x1) step(x + Math.sign(x1 - x), y);
    while (y !== y1) step(x, y + Math.sign(y1 - y));
  };

  // 1) Relleno de hierba fuera del núcleo y bordes de árboles.
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (x >= core.w || y >= core.h) a[y][x] = { k: 'grass' };
  for (let x = 0; x < w; x++) { x >= core.w && set(x, 0, { k: 'tree' }); set(x, h - 1, { k: 'tree' }); }
  for (let y = 0; y < h; y++) { y >= core.h && set(0, y, { k: 'tree' }); set(w - 1, y, { k: 'tree' }); }

  // 2) Terreno sur: bosque ralo al oeste con espesuras y claros, bosquetes al este, prado en medio.
  const noise3 = mkNoise(31337);
  for (let y = core.h; y < h - 1; y++)
    for (let x = 1; x < w - 1; x++) {
      const forest = x < 37 ? 0.4 : x < 66 ? 0.8 : 0.62;
      const n = noise(x * 0.16, y * 0.16) * 0.7 + noise2(x * 0.5, y * 0.5) * 0.3;
      if (n <= forest || noise3(x * 0.12 + 40, y * 0.12) > 0.68) continue;
      const thicket = n > forest + 0.28;
      const crowded = kind(x - 1, y) === 'tree' || kind(x, y - 1) === 'tree' || kind(x - 1, y - 1) === 'tree' || kind(x + 1, y - 1) === 'tree';
      if (crowded && !thicket) continue;
      set(x, y, { k: 'tree' });
    }
  // Sotobosque: arbustos, setas y flores pegados a los árboles.
  for (let y = core.h; y < h - 1; y++)
    for (let x = 1; x < w - 1; x++) {
      if (kind(x, y) !== 'grass') continue;
      const near = kind(x - 1, y) === 'tree' || kind(x + 1, y) === 'tree' || kind(x, y - 1) === 'tree' || kind(x, y + 1) === 'tree';
      if (!near) continue;
      const r = rng();
      if (r < 0.16) set(x, y, { k: 'bush', v: (x + y) % 4 });
      else if (r < 0.3) set(x, y, { k: 'flower', v: (x * 3 + y) % 4 });
      else if (r < 0.36) set(x, y, { k: 'stump' });
    }

  // 3) Agua: lago central, estanques, y el río que sigue hacia el este.
  ellipse(64, 41, 14, 6.5, 0.5, (x, y) => set(x, y, { k: 'water' }));
  ellipse(100, 46, 6, 3.6, 0.5, (x, y) => set(x, y, { k: 'water' }));
  ellipse(14, 48, 4.5, 3, 0.5, (x, y) => set(x, y, { k: 'water' }));
  ellipse(112, 11, 4, 2.6, 0.5, (x, y) => set(x, y, { k: 'water' }));
  for (let x = core.w; x < w; x++) { set(x, 15, { k: 'water' }); set(x, 16, { k: 'water' }); }

  // 4) Abrir el borde del núcleo: calle este, huecos al sur y al este.
  for (let x = core.w - 1; x < w - 1; x++) set(x, 4, { k: 'path' });
  set(core.w - 1, 15, { k: 'water' }); set(core.w - 1, 16, { k: 'water' });
  for (const y of [9, 10, 11]) set(core.w - 1, y, { k: 'grass' });
  for (const x of [28, 29, 56, 57, 73, 74, 75]) set(x, core.h - 1, { k: 'grass' });
  for (let y = core.h - 3; y < h - 1; y++) set(41, y, { k: 'path' });
  set(41, core.h - 1, { k: 'path' });

  for (const gx of [28, 74]) carve(gx, core.h - 1, gx, 30);

  // 5) Camino real (y = 30) y calle norte-sur (x = 41) con márgenes despejados.
  clearTrees(1, 28, w - 2, 32);
  clearTrees(38, core.h - 2, 44, h - 2);
  for (let x = 1; x < w - 1; x++) if (kind(x, 30) !== 'water') set(x, 30, { k: 'path' });
  for (let y = core.h - 2; y < h - 1; y++) if (kind(41, y) !== 'water') set(41, y, { k: 'path' });

  // 6) Cruce con plaza pequeña.
  rect(37, 27, 45, 33, (x, y) => set(x, y, { k: 'stone' }));
  for (const [x, y] of [[39, 28], [43, 28], [39, 32], [43, 32]]) set(x, y, { k: 'bench' });
  for (const [x, y] of [[37, 27], [45, 27], [37, 33], [45, 33]]) set(x, y, { k: 'lamp' });
  set(41, 30, { k: 'stone' });
  for (const [x, y] of [[41, 28], [41, 32], [39, 30], [43, 30]]) set(x, y, { k: 'path' });
  for (const [x, y] of [[38, 31], [44, 29], [38, 29], [44, 31]]) set(x, y, { k: 'flower', v: (x + y) % 4 });

  // 7) Muelle: camino hasta la orilla y puente hacia el lago.
  for (let y = 31; y <= 33; y++) set(64, y, { k: 'path' });
  for (let y = 34; y <= 40; y++) set(64, y, { k: 'bridge' });
  clearTrees(61, 31, 67, 34);

  // 8) Claros en el bosque, conectados con caminos.
  const glades = [[12, 36, 4], [26, 45, 5], [8, 24, 3], [30, 24, 3]];
  for (const [gx, gy, gr] of glades) {
    ellipse(gx, gy, gr, gr, 0.3, (x, y) => { if (kind(x, y) !== 'water') set(x, y, { k: 'grass' }); });
    set(gx, gy, { k: 'bench' });
    set(gx + 2, gy + 1, { k: 'stump' });
    for (const [dx, dy] of [[-2, -1], [1, 2], [-1, 2], [2, -2]]) set(gx + dx, gy + dy, { k: 'flower', v: (gx + dx) % 4 });
    carve(gx, gy + 1, gx, 30);
  }
  // 9) Mirador al este y huerto.
  rect(108, 2, 116, 7, (x, y) => set(x, y, { k: 'stone' }));
  for (const [x, y] of [[109, 3], [115, 3], [109, 6], [115, 6]]) set(x, y, { k: 'lamp' });
  for (const [x, y] of [[111, 3], [113, 3], [111, 6], [113, 6]]) set(x, y, { k: 'bench' });
  set(112, 4, { k: 'path' });
  for (let y = 5; y <= 14; y++) if (kind(112, y) !== 'water') set(112, y, { k: 'path' });
  for (let y = 7; y <= 12; y += 3) for (let x = 90; x <= 106; x += 3) if (kind(x, y) === 'grass') set(x, y, { k: 'tree' });
  set(100, 14, { k: 'path' }); set(100, 15, { k: 'bridge' }); set(100, 16, { k: 'bridge' }); set(100, 17, { k: 'path' });
  for (let y = 18; y <= 29; y++) set(100, y, { k: 'path' });
  clearTrees(99, 17, 101, 29);
  // Camino del puente norte (x=100) conecta calle y camino real; otro al oeste del lago.
  for (let y = core.h; y <= 29; y++) if (kind(57, y) !== 'water') set(57, y, { k: 'path' });
  clearTrees(56, core.h, 58, 29);

  // 10) Campamento este y farolas del camino real y de la calle este.
  for (const [x, y] of [[90, 37], [92, 37], [91, 39]]) set(x, y, { k: 'stump' });
  set(91, 36, { k: 'lamp' }); set(94, 38, { k: 'bench' });
  for (let x = 6; x < w - 2; x += 8) if (kind(x, 29) === 'grass') set(x, 29, { k: 'lamp' });
  for (let x = core.w + 4; x < 106; x += 8) if (kind(x, 3) === 'grass') set(x, 3, { k: 'lamp' });

  // 11) Recursos y flores dispersos en la hierba nueva.
  for (let y = 5; y < h - 1; y++)
    for (let x = 1; x < w - 1; x++) {
      if (x < core.w && y < core.h) continue;
      if (kind(x, y) !== 'grass') continue;
      const r = rng();
      if (y < 5) continue;
      if (r < 0.018) set(x, y, { k: 'stump' });
      else if (r < 0.033) set(x, y, { k: 'branch' });
      else if (r < 0.048) set(x, y, { k: 'rock' });
      else if (r < 0.07) set(x, y, { k: 'weed' });
      else if (r < 0.1) set(x, y, { k: 'flower', v: Math.floor(rng() * 4) });
      else if (r < 0.115) set(x, y, { k: 'bush' });
    }
  // Potrero con cerca al sureste, con una puerta abierta al norte y un banco.
  clearTrees(83, 43, 97, 51);
  for (let x = 84; x <= 96; x++) for (const y of [44, 50]) if (kind(x, y) !== 'water' && !(y === 44 && x === 90)) set(x, y, { k: 'fence' });
  for (let y = 45; y <= 49; y++) for (const x of [84, 96]) if (kind(x, y) !== 'water') set(x, y, { k: 'fence' });
  for (let y = 45; y <= 49; y++) for (let x = 85; x <= 95; x++) if (kind(x, y) !== 'water') set(x, y, { k: (x + y) % 5 === 0 ? 'flower' : 'grass', v: (x + y) % 4 });
  set(90, 44, { k: 'path' }); set(90, 43, { k: 'path' });
  set(94, 47, { k: 'bench' });
  // Rocas agrupadas (afloramientos) para romper la monotonía del prado.
  for (const [rx, ry] of [[52, 46], [72, 52], [100, 40], [20, 52]])
    for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [-1, 1]]) if (kind(rx + dx, ry + dy) === 'grass') set(rx + dx, ry + dy, { k: 'rock' });
  // Parches de flores en el prado este.
  for (const [fx, fy] of [[75, 24], [84, 28], [92, 24], [104, 36], [78, 48], [112, 28]]) {
    ellipse(fx, fy, 3.5, 2.5, 0.4, (x, y) => { if (kind(x, y) === 'grass' || kind(x, y) === 'weed') set(x, y, { k: 'flower', v: (x * 3 + y) % 4 }); });
  }
  // Los caminos y puentes no se pisan con los recursos.
  set(41, h - 1, { k: 'exit', to: 'beach', tx: 20, ty: 2 });
  return a;
}
