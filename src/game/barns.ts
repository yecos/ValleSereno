// @ts-nocheck
// Gallinero y establo con interior, como en Back to Nature:
// comederos con un puesto por animal, huevos en la paja, incubadora, tolva del silo y caja de envíos.
import { SPR } from '../art/sprites';

const T = 16, W = 12;
const { cnv, paint, outline } = SPR;

/* ---------- arte ---------- */
function plank(x, R, a, b, w, h, base, line) { R(a, b, w, h, base); for (let i = b + 3; i < b + h; i += 5) R(a, i, w, 1, line); }
function drawInterior(kind) {
  const H = kind === 'establo' ? 9 : 8, c = cnv(W * T, H * T), x = c.getContext('2d'), R = (a, b, w, h, col) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
  R(0, 0, W * T, H * T, '#2b1a10');
  // piso de tierra con paja
  for (let ty = 2; ty < H - 1; ty++) for (let tx = 1; tx < W - 1; tx++) {
    const px = tx * T, py = ty * T; R(px, py, T, T, kind === 'establo' ? '#a87a4a' : '#b8905a');
    for (let i = 0; i < 6; i++) { const sx = (tx * 7 + ty * 13 + i * 5) % 14, sy = (tx * 3 + ty * 11 + i * 7) % 14; R(px + sx, py + sy, 2 + (i % 2), 1, i % 3 ? '#e8c870' : '#d0a850'); }
  }
  // paredes de tablas
  plank(x, R, T, 0, (W - 2) * T, 2 * T, kind === 'establo' ? '#b8402e' : '#c8975a', kind === 'establo' ? '#98301e' : '#a87a40');
  R(T, 2 * T - 4, (W - 2) * T, 4, '#5a3418'); R(T, 0, (W - 2) * T, 3, '#4a2c16');
  for (const wx of [3, 8]) { R(wx * T, 6, 18, 14, '#4a2c16'); R(wx * T + 2, 8, 14, 10, '#9fd8f2'); R(wx * T + 2, 8, 5, 4, '#d6f0fb'); R(wx * T + 8, 8, 2, 10, '#4a2c16'); }
  R(0, 0, T, H * T, '#3a2414'); R((W - 1) * T, 0, T, H * T, '#3a2414'); R(0, (H - 1) * T, W * T, T, '#3a2414');
  R(6 * T, (H - 1) * T, T, T, '#120a06'); R(6 * T - 3, (H - 2) * T + 10, T + 6, 6, '#c8a050');
  // comedero largo con puestos
  for (let i = 1; i <= 10; i++) { const px = i * T; R(px, 2 * T + 2, T, 12, '#6b4224'); R(px + 1, 2 * T + 4, T - 2, 8, '#3a2414'); R(px, 2 * T + 2, T, 2, '#8a5a32'); R(px + T - 1, 2 * T + 2, 1, 12, '#4a2c16'); }
  const oy = (H - 2) * T;
  // tolva o saco de alimento
  if (kind === 'establo') { R(T + 1, oy - 6, 14, 20, '#8a8c94'); R(T + 3, oy - 4, 10, 6, '#c8a050'); R(T + 1, oy - 6, 14, 2, '#aaacb4'); R(T + 5, oy + 6, 6, 6, '#5a5c64'); }
  else { R(T + 2, oy, 12, 14, '#e8dcc0'); R(T + 2, oy, 12, 3, '#c8b890'); R(T + 5, oy + 6, 6, 4, '#d8453a'); }
  // caja de envíos
  R(10 * T + 1, oy + 2, 14, 12, '#d8453a'); R(10 * T + 1, oy + 2, 14, 3, '#ff7a6a'); R(10 * T + 6, oy + 6, 4, 2, '#ffd25a');
  // fardos de heno
  for (const [hx, hy] of kind === 'establo' ? [[2, 3], [9, 3]] : []) { }
  return { c, H };
}
function coopExterior(season) {
  const roof = ['#c8603a', '#b8502e', '#a8482a', '#8a8c94'][season];
  return outline(paint(66, 52, r => {
    r(4, 22, 58, 28, '#e8d4a8'); for (let y = 24; y < 50; y += 5) r(4, y, 58, 1, '#c8b488');
    r(26, 32, 14, 18, '#8a5a32'); r(28, 34, 10, 16, '#a06a38'); r(36, 41, 1, 2, '#ffd25a');
    r(9, 30, 10, 8, '#4a2c16'); for (let i = 10; i < 19; i += 2) r(i, 30, 1, 8, '#c8b488'); r(9, 33, 10, 1, '#c8b488');
    r(48, 34, 8, 9, '#2b1a10'); r(49, 33, 6, 1, '#2b1a10'); r(46, 43, 14, 2, '#8a5a32'); for (let i = 0; i < 4; i++) r(58 - i * 3, 45 + i, 4, 1, '#a06a38');
    r(4, 48, 58, 2, '#d8b860'); for (let i = 6; i < 60; i += 7) r(i, 47, 3, 1, '#e8c870');
    for (let y = 0; y < 20; y++) { const w = Math.round(10 + y * 1.25); r(33 - w, y + 4, w * 2, 1, y < 2 ? '#ffffff' : roof); }
    if (season === 3) r(10, 4, 46, 3, '#ffffff');
    r(0, 22, 66, 3, '#6b4224');
    r(52, 6, 4, 10, '#8a5a32'); r(29, 14, 8, 6, '#fff4d8'); r(31, 16, 4, 2, '#d8453a');
    // gallinita pintada en el letrero
    r(31, 15, 3, 3, '#ffffff'); r(34, 16, 1, 1, '#ffd25a');
  }));
}
function feedPile(hay) { return paint(14, 6, r => { r(1, 1, 12, 5, hay ? '#c8b050' : '#f3cc3a'); r(2, 0, 10, 2, hay ? '#e0c868' : '#ffe27a'); for (let i = 0; i < 4; i++) r(2 + i * 3, 2, 1, 1, hay ? '#a08a30' : '#c89a20'); }); }

export function makeBarns(api) {
  const INT = {}, FEED = feedPile(false), HAY = feedPile(true);
  let coopS = {}, eggKey = '';
  const G = () => api.G;
  const is = id => id === 'gallinero' || id === 'establo';
  function interior(id) {
    if (INT[id]) return INT[id];
    const { c, H } = drawInterior(id), map = [];
    for (let y = 0; y < H; y++) { const row = []; for (let x = 0; x < W; x++) row.push(y < 2 || x === 0 || x === W - 1 ? 'W' : y === H - 1 ? (x === 6 ? 'D' : 'W') : y === 2 ? 'F' : 'f'); map.push(row); }
    map[H - 2][1] = 'Q'; map[H - 2][10] = 'H'; if (id === 'gallinero') map[H - 2][9] = 'I';
    return INT[id] = { c, map, owner: [-9, -9], lights: [[3 * T + 8, 2 * T, 70, .7], [8 * T + 8, 2 * T, 70, .7]], title: id === 'establo' ? 'Establo' : 'Gallinero', ownerId: null, w: W, h: H };
  }
  // ¿El animal está en el potrero? Días soleados, de primavera a otoño, de 9 a 16.
  const out = () => { const g = G(); return !api.demo() && g.weather === 'sol' && !g.storm && g.season < 3 && g.min >= 9 * 60 && g.min < 16 * 60; };
  const rnd = (a, b) => a + Math.random() * (b - a);
  function place(a, kind) { if (a.ix == null) { a.ix = rnd(2, 10) * T; a.iy = rnd(kind === 'hen' ? 3.6 : 4, kind === 'hen' ? 5.6 : 6.6) * T; } }
  function wander(o, dt, x0, x1, y0, y1, speed) {
    o.it = (o.it || 0) - dt;
    if (o.it <= 0) { o.it = 1 + Math.random() * 3; o.itx = (Math.random() * 2 - 1) * 18; o.ity = (Math.random() * 2 - 1) * 8; }
    const sx = Math.sign(o.itx || 0) * Math.min(Math.abs(o.itx || 0), speed * dt), sy = Math.sign(o.ity || 0) * Math.min(Math.abs(o.ity || 0), speed * dt);
    o.itx -= sx; o.ity -= sy; if (sx) o.face = sx < 0 ? 'left' : 'right'; o.walk = (o.walk || 0) + (sx || sy ? dt * 6 : 0);
    const nx = o.ix + sx, ny = o.iy + sy; if (nx > x0 && nx < x1) o.ix = nx; if (ny > y0 && ny < y1) o.iy = ny;
  }
  function update(dt) {
    const g = G();
    for (const h of g.hens) { place(h, 'hen'); wander(h, dt, 1.6 * T, 10.4 * T, 3.5 * T, 5.8 * T, 12); }
    for (const c of g.chicks) { place(c, 'hen'); wander(c, dt, 1.6 * T, 10.4 * T, 3.5 * T, 5.8 * T, 10); }
    for (const a of g.animals) { place(a, 'big'); if (!out()) wander(a, dt, 2 * T, 10 * T, 4 * T, 6.8 * T, 7); }
  }
  // Huevos de la mañana: cada gallina que comió pone uno en la paja
  function lay() {
    const g = G();
    for (const h of g.hens) {
      if (h.fed) for (let i = 0; i < 30; i++) { const x = 1 + Math.floor(Math.random() * 10), y = 3 + Math.floor(Math.random() * 3); if (!g.eggs.some(e => e.x === x && e.y === y)) { g.eggs.push({ x, y }); break; } }
      h.fed = false;
    }
  }
  function feedHens() {
    const g = G(), hungry = g.hens.filter(h => !h.fed);
    if (!g.hens.length) return api.toast('El comedero de las gallinas. Compra gallinas con Doña Rosa.');
    if (!hungry.length) return api.toast('Todas tus gallinas ya comieron hoy.');
    if (g.feed <= 0) { api.AUD.sfx('error'); return api.toast('No tienes alimento. Cómpralo con Doña Rosa.'); }
    let n = 0; for (const h of hungry) { if (g.feed <= 0) break; g.feed--; h.fed = true; n++; }
    api.AUD.sfx('sembrar'); api.AUD.sfx('gallina'); api.float(api.P.x, api.P.y - 22, `Alimentaste ${n} gallina${n > 1 ? 's' : ''}`);
    if (n < hungry.length) api.toast(`Te faltó alimento para ${hungry.length - n}. Quedan ${g.feed}.`);
  }
  function act(x, y, t) {
    const g = G(), P = api.P, id = g.inside, cx = x * T + 8, cy = y * T + 8;
    if (P.hold) {
      if (t.k === 'H') { const v = api.shipValue(P.hold); P.hold = null; api.AUD.sfx('moneda'); api.emit('spark', cx, cy - 4, 8); api.float(cx, cy - 10, `+${v} G mañana`, '#ffe27a'); api.checkQuest(); return; }
      if (t.k === 'I') return api.incubate(cx, cy);
      return api.toast('Llévalo a la cajita roja, guárdalo con Herr. o sácalo afuera.');
    }
    if (id === 'gallinero') {
      const ei = g.eggs.findIndex(e => e.x === x && e.y === y);
      if (ei >= 0) { g.eggs.splice(ei, 1); api.lift('huevo'); api.emit('spark', cx, cy + 2, 6); return; }
      if (t.k === 'F') return feedHens();
      if (t.k === 'Q') return api.toast(`Saco de alimento: te quedan ${g.feed} raciones. Cómpralas con Doña Rosa.`);
      if (t.k === 'I') return api.toast(g.incub ? `Un huevo se incuba: nace en ${g.incub.until - api.dayId()} días.` : 'La incubadora. Trae un huevo en las manos para que nazca un pollito.');
      if (t.k === 'H') return api.toast('Cajita de envíos: deja aquí los huevos que tengas en las manos.');
      const h = g.hens.find(h => Math.abs(h.ix - cx) < 12 && Math.abs(h.iy - cy) < 12);
      if (h) { api.AUD.sfx('gallina'); api.emit('feather', h.ix, h.iy - 4, 4); return api.float(h.ix, h.iy - 12, h.fed ? '¡Co-co! (ya comió)' : '¡Co-co! Tiene hambre'); }
      return;
    }
    if (t.k === 'F') return api.fillTrough();
    if (t.k === 'Q') return api.toast(`Tolva del silo: ${g.fodder} de forraje. Córtalo con la hoz o cómpralo con Julián.`);
    if (t.k === 'H') return api.toast('Cajita de envíos: deja aquí la leche y la lana que tengas en las manos.');
    if (out()) return;
    const a = g.animals.find(a => Math.abs(a.ix - cx) < 14 && Math.abs(a.iy - cy) < 12);
    if (a) { const ox = a.x, oy = a.y; a.x = a.ix; a.y = a.iy; api.animalAct(a, api.tool()); a.x = ox; a.y = oy; }
  }
  function draw(list, dImg, shadow, now) {
    const g = G(), id = g.inside, SA = SPR.animals, fedA = g.trough === api.dayId();
    if (id === 'gallinero') {
      const fed = g.hens.filter(h => h.fed).length;
      list.push({ y: 2 * T + 14, f: () => { for (let i = 0; i < Math.min(10, fed); i++) dImg(FEED, (i + 1) * T + 1, 2 * T + 4); } });
      for (const e of g.eggs) list.push({ y: e.y * T + 13, f: () => dImg(SPR.egg, e.x * T + 5, e.y * T + 7) });
      list.push({ y: 6 * T + 15, f: () => dImg(SPR.incub[g.incub ? 1 : 0], 9 * T, 6 * T + 1) });
      for (const h of g.hens) { const moving = Math.abs(h.itx || 0) > .2 || Math.abs(h.ity || 0) > .2, peck = !moving && Math.sin(now / 260 + h.ix * 3) > .55, f = SPR.hen[h.face || 'right'][moving ? Math.floor(h.walk || 0) % 2 : peck ? 1 : 0]; list.push({ y: h.iy + 4, f: () => { shadow(h.ix, h.iy + 4, 9); dImg(f, h.ix - 6, h.iy - 8); } }); }
      for (const c of g.chicks) { const img = SPR.chicks[c.face || 'right'][Math.floor(c.walk || 0) % 2]; list.push({ y: c.iy + 3, f: () => { shadow(c.ix, c.iy + 3, 6); dImg(img, c.ix - 4, c.iy - 5); } }); }
      return;
    }
    list.push({ y: 2 * T + 14, f: () => { if (fedA) for (let i = 0; i < Math.min(10, g.animals.length); i++) dImg(HAY, (i + 1) * T + 1, 2 * T + 4); } });
    if (out()) return;
    for (const a of g.animals) {
      const set = SA[a.type === 'oveja' && a.wool < 2 ? 'ovejaP' : a.type][a.face || 'right'], img = set[Math.floor(a.walk || 0) % 2];
      list.push({ y: a.iy + 5, f: () => { shadow(a.ix, a.iy + 6, img.width - 4); dImg(img, a.ix - (img.width >> 1), a.iy - img.height + 6); if ((a.type === 'vaca' && a.milk) || (a.type === 'oveja' && a.wool >= 3)) { if (Math.floor(now / 500) % 2) { api.ctx.fillStyle = '#fff6a8'; api.ctx.fillRect(Math.round(a.ix) + 4, Math.round(a.iy) - img.height + 2, 1, 3); api.ctx.fillRect(Math.round(a.ix) + 3, Math.round(a.iy) - img.height + 3, 3, 1); } } } });
    }
  }
  return {
    is, interior, update, lay, act, draw, out,
    coopSprite(season) { return coopS[season] || (coopS[season] = coopExterior(season)); },
    newHen() { return { x: 0, y: 0, ix: rnd(2, 10) * T, iy: rnd(3.6, 5.6) * T, tx: 0, ty: 0, t: 0, fed: false }; },
    newChick() { return { x: 0, y: 0, ix: 9 * T + 8, iy: 5 * T + 8, age: 0 }; },
    // Mapa: gallinero en la esquina del campo, junto al potrero
    placeCoop(map) {
      for (let y = 7; y <= 9; y++) for (let x = 14; x <= 17; x++) map[y][x] = { k: 'bld', b: 'gallinero' };
      if (map[10] && map[10][15] && map[10][15].k !== 'soil') map[10][15] = { k: 'grass' }; if (map[10] && map[10][16] && map[10][16].k !== 'soil') map[10][16] = { k: 'grass' };
      if (map[5][16] && map[5][16].k === 'incub') map[5][16] = { k: 'grass' };
    },
    migrate(g) {
      for (const h of g.hens) { h.ix = rnd(2, 10) * T; h.iy = rnd(3.6, 5.6) * T; }
      for (const c of g.chicks || []) { c.ix = 9 * T + 8; c.iy = 5 * T + 8; }
      g.eggs = (g.eggs || []).map((e, i) => ({ x: 1 + (i % 10), y: 3 + Math.floor(i / 10) % 3 }));
    }
  };
}
