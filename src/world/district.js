// Barrio residencial y solares reconvertidos. Módulo puro (sin DOM ni STATE).
const SOLID_BLOCKERS = new Set(['tree', 'rock', 'weed', 'stump', 'branch', 'bush', 'water', 'lamp', 'bench', 'fence', 'bld']);

/**
 * @param a mapa
 * @param buildings lista de edificios (se usan los de `zone === 'prado'`)
 * @param sites solares libres [{x,y,w,h,kind}]
 */
export function buildNeighborhood(a, buildings, sites, rng) {
  const h = a.length, w = a[0].length;
  const set = (x, y, t) => { if (x >= 0 && y >= 0 && x < w && y < h) a[y][x] = t; };
  const kind = (x, y) => (a[y] && a[y][x] ? a[y][x].k : null);

  const houses = buildings.filter((b) => b.zone === 'prado');
  if (houses.length) {
    const x0 = Math.min(...houses.map((b) => b.x)) - 4;
    const x1 = Math.max(...houses.map((b) => b.x + b.w)) + 3;
    const y0 = Math.min(...houses.map((b) => b.y)) - 3;
    const frontY = Math.max(...houses.map((b) => b.y + b.h));
    // 1) Despejar (no toca agua ni los caminos ya trazados).
    for (let y = y0; y <= frontY + 1; y++)
      for (let x = x0; x <= x1; x++) if (SOLID_BLOCKERS.has(kind(x, y)) && kind(x, y) !== 'water') set(x, y, { k: 'grass' });
    // 2) Calle de acceso delante de las casas y enlaces con el camino real.
    for (let x = x0; x <= x1; x++) set(x, frontY, { k: 'path' });
    // 3) Casas, enlaces y jardines.
    houses.forEach((b, i) => {
      for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) set(x, y, { k: 'bld', b: b.id });
      for (let y = frontY; y <= 29; y++) { set(b.x + 1, y, { k: 'path' }); set(b.x + 2, y, { k: 'path' }); }
      // seto trasero y jardín lateral
      for (let x = b.x; x < b.x + b.w; x++) if (kind(x, b.y - 1) === 'grass') set(x, b.y - 1, { k: x % 2 ? 'flower' : 'bush', v: (x + i) % 4 });
      const nx = houses[i + 1] ? houses[i + 1].x : x1;
      for (let y = b.y; y < b.y + b.h; y++)
        for (let x = b.x + b.w; x < nx; x++) {
          if (kind(x, y) !== 'grass') continue;
          set(x, y, { k: (x + y + i) % 3 === 0 ? 'flower' : 'grass', v: (x + y) % 4 });
        }
      set(b.x + b.w + 1, frontY - 1, { k: 'lamp' });
    });
    // 4) Árboles al fondo para dar marco.
    for (let x = x0; x <= x1; x += 3) if (kind(x, y0) === 'grass' && rng() < 0.8) set(x, y0, { k: 'tree' });
  }

  // 5) Solares libres.
  const patterns = {
    garden: [['flower', 'flower', 'flower', 'flower'], ['flower', 'bench', 'flower', 'flower'], ['bush', 'flower', 'flower', 'bush']],
    plaza: [['tree', 'stone', 'stone', 'tree'], ['stone', 'bench', 'bench', 'stone'], ['stone', 'stone', 'stone', 'stone']],
    lamp: [['flower', 'flower', 'flower', 'flower'], ['flower', 'lamp', 'bench', 'flower'], ['flower', 'flower', 'flower', 'flower']],
    park: [['tree', 'flower', 'flower', 'tree'], ['flower', 'bench', 'bench', 'flower'], ['flower', 'grass', 'grass', 'flower']],
  };
  for (const s of sites) {
    const p = patterns[s.kind] || patterns.park;
    for (let dy = 0; dy < s.h; dy++) for (let dx = 0; dx < s.w; dx++) {
      const k = p[dy % p.length][dx % p[0].length];
      set(s.x + dx, s.y + dy, k === 'flower' ? { k, v: (s.x + dx + dy) % 4 } : { k });
    }
  }
  return a;
}
