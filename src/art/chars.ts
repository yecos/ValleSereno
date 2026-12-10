// @ts-nocheck
// Generador de personajes por capas: piel, peinado, sombrero, ropa, barba y gafas, con sombreado y caminata de 4 cuadros.
// Cada vecino se describe con una "apariencia" en src/data/looks.json.
import { SPR } from './sprites';

const K = '#2b1a10';
function rgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function hex(a) { return '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
const sh = (h, k = .72) => hex(rgb(h).map(v => v * k));
const tn = (h, k = .3) => hex(rgb(h).map(v => v + (255 - v) * k));
function pal(L) {
  const p = {};
  for (const [k, c] of [['s', L.skin || '#f5c79a'], ['h', L.hair || '#6b3d1e'], ['t', L.top || '#d8453a'], ['b', L.bottom || '#3c66b8'], ['o', L.shoes || '#5a3418'], ['a', L.hatColor || '#e8892e']]) { p[k] = c; p[k + '1'] = sh(c); p[k + '2'] = tn(c); p[k + '3'] = sh(c, .52); }
  p.e = L.eyes || K; p.w = '#fffaf0'; p.bl = hex(rgb(p.s).map((v, i) => v * .8 + [240, 120, 110][i] * .2));
  return p;
}
const W = 16, H = 25;

function drawChar(L, dir, f) {
  const c = SPR.cnv(W, H), x = c.getContext('2d'), p = pal(L);
  const R = (a, b, w, h, col) => { if (!col) return; x.fillStyle = col; x.fillRect(a, b, w, h); };
  const bob = f % 2, step = f === 1 ? 1 : f === 3 ? -1 : 0, side = dir === 'side', up = dir === 'up';
  const skirt = L.topStyle === 'dress' || L.topStyle === 'robe';
  const hy = 1 + bob, ty = 12 + bob;
  // ---- piernas
  if (side) {
    const a = step, legs = [[7 + a * 2, 0], [7 - a * 2, 1]];
    for (const [lx, back] of legs) { const col = back ? p.b1 : p.b; if (!skirt) R(lx, 19, 3, 3, col); else R(lx + 1, 21, 2, 1, p.s1); R(lx, 22, 4, 2, back ? p.o1 : p.o); R(lx, 22, 4, 1, back ? p.o : p.o2); }
  } else {
    for (const [lx, s2] of [[5, step], [9, -step]]) {
      const lift = s2 > 0 ? 1 : 0;
      if (!skirt) { R(lx, 19, 3, 3 - lift, p.b); R(lx + 2, 19, 1, 3 - lift, p.b1); }
      else R(lx + 1, 21, 1, 1 - lift, p.s1);
      R(lx, 22 - lift, 3, 2, p.o); R(lx, 22 - lift, 3, 1, p.o2);
    }
  }
  // ---- brazos (detrás si es de lado)
  const arm = (ax, ay, back) => { R(ax, ay, 2, 4, back ? p.t1 : p.t); if (!back) R(ax, ay, 1, 3, p.t2); R(ax, ay + 4, 2, 2, back ? p.s1 : p.s); };
  if (side) arm(8 - step * 2, ty + 1, true);
  // ---- torso
  if (side) {
    R(5, ty, 7, 7, p.t); R(5, ty, 2, 7, p.t2); R(11, ty, 1, 7, p.t1); R(5, ty + 6, 7, 1, p.t1);
    if (L.topStyle === 'overall') { R(6, ty + 2, 6, 5, p.b); R(6, ty, 1, 2, p.b); R(10, ty + 2, 1, 1, '#ffd25a'); }
    if (L.topStyle === 'apron') { R(9, ty + 2, 3, 6, '#f4efe2'); }
    if (L.topStyle === 'coat') { R(10, ty, 2, 8, p.t1); R(11, ty + 1, 1, 5, '#ecebe6'); }
    if (skirt) { R(4, ty + 6, 9, 3, p.t); R(4, ty + 6, 2, 3, p.t2); R(11, ty + 6, 2, 3, p.t1); R(4, ty + 8, 9, 1, p.t1); }
    if (L.topStyle === 'shirt') R(5, ty + 6, 7, 1, p.o3);
  } else {
    R(4, ty, 9, 7, p.t); R(4, ty, 1, 7, p.t2); R(12, ty, 1, 7, p.t1); R(4, ty + 6, 9, 1, p.t1);
    if (!up) {
      if (L.topStyle !== 'robe') R(7, ty, 3, 1, p.s1);
      if (L.topStyle === 'overall') { R(6, ty + 2, 5, 5, p.b); R(6, ty + 2, 1, 5, p.b2); R(5, ty, 1, 3, p.b); R(11, ty, 1, 3, p.b); R(6, ty + 2, 1, 1, '#ffd25a'); R(10, ty + 2, 1, 1, '#ffd25a'); }
      if (L.topStyle === 'apron') { R(5, ty + 2, 7, 6, '#f4efe2'); R(5, ty + 2, 1, 6, '#ffffff'); R(5, ty + 7, 7, 1, '#d8d0c0'); R(8, ty + 3, 1, 1, '#d8d0c0'); }
      if (L.topStyle === 'coat') { R(7, ty, 3, 7, '#ecebe6'); R(8, ty + 1, 1, 5, L.tie || p.t3); }
      if (L.topStyle === 'robe') { R(7, ty, 3, 2, '#ffffff'); R(8, ty + 2, 1, 4, p.t3); }
      if (L.topStyle === 'shirt') R(4, ty + 6, 9, 1, p.o3);
    } else if (L.topStyle === 'overall') { R(5, ty, 1, 3, p.b); R(11, ty, 1, 3, p.b); R(5, ty + 3, 7, 4, p.b); }
    if (skirt) { R(3, ty + 6, 11, 3, p.t); R(3, ty + 6, 2, 3, p.t2); R(12, ty + 6, 2, 3, p.t1); R(3, ty + 8, 11, 1, p.t1); }
  }
  // ---- brazos de frente
  if (side) arm(6 + step * 2, ty + 1, false);
  else { arm(2, ty + 1 + (step > 0 ? 1 : step < 0 ? -1 : 0) * (up ? -1 : 1) * 0 + Math.max(0, step), false); arm(13, ty + 1 + Math.max(0, -step), false); x.fillStyle = p.t1; x.fillRect(14, ty + 1 + Math.max(0, -step), 1, 4); }
  // ---- cabeza
  const face = (rows) => rows.forEach(([r, a, b, col]) => R(a, hy + r, b - a + 1, 1, col));
  if (side) {
    face([[2, 6, 11, p.s], [3, 5, 12, p.s], [4, 5, 12, p.s], [5, 5, 13, p.s], [6, 5, 13, p.s], [7, 5, 12, p.s], [8, 6, 12, p.s], [9, 7, 11, p.s], [10, 8, 10, p.s1]]);
    R(12, hy + 5, 1, 2, p.s1); R(13, hy + 6, 1, 1, p.s1);
    R(10, hy + 5, 1, 2, p.e); R(10, hy + 5, 1, 1, L.eyeShine === false ? p.e : p.e); R(9, hy + 4, 2, 1, p.h1);
    R(11, hy + 9, 1, 1, p.s1); R(9, hy + 7, 1, 1, p.bl);
    R(6, hy + 5, 2, 3, p.s1); R(6, hy + 6, 1, 1, p.s);
  } else if (!up) {
    face([[2, 5, 11, p.s], [3, 4, 12, p.s], [4, 4, 12, p.s], [5, 4, 12, p.s], [6, 4, 12, p.s], [7, 4, 12, p.s], [8, 4, 12, p.s], [9, 5, 11, p.s], [10, 6, 10, p.s]]);
    R(12, hy + 3, 1, 6, p.s1); R(11, hy + 9, 1, 1, p.s1); R(10, hy + 10, 1, 1, p.s1); R(5, hy + 3, 1, 2, p.s2);
    R(3, hy + 6, 1, 2, p.s); R(13, hy + 6, 1, 2, p.s1);
    R(6, hy + 6, 1, 2, p.e); R(10, hy + 6, 1, 2, p.e); R(6, hy + 6, 1, 1, p.e);
    R(5, hy + 5, 2, 1, p.h1); R(10, hy + 5, 2, 1, p.h1);
    R(5, hy + 8, 1, 1, p.bl); R(11, hy + 8, 1, 1, p.bl); R(8, hy + 9, 1, 1, p.s1); R(8, hy + 7, 1, 1, p.s1);
    if (L.glasses) { R(5, hy + 6, 3, 1, '#3a3a42'); R(9, hy + 6, 3, 1, '#3a3a42'); R(5, hy + 7, 1, 1, '#3a3a42'); R(7, hy + 7, 1, 1, '#3a3a42'); R(9, hy + 7, 1, 1, '#3a3a42'); R(11, hy + 7, 1, 1, '#3a3a42'); R(6, hy + 7, 1, 1, p.e); R(10, hy + 7, 1, 1, p.e); }
    if (L.beard) { R(5, hy + 8, 7, 2, p.h); R(6, hy + 10, 5, 1, p.h1); R(8, hy + 9, 1, 1, p.s1); R(7, hy + 8, 3, 1, p.h1); }
  } else face([[2, 5, 11, p.s], [3, 4, 12, p.s], [9, 5, 11, p.s1], [10, 6, 10, p.s1]]);
  // ---- peinado
  const hs = L.hairStyle || 'short', hcol = (r, a, b, col = p.h) => R(a, hy + r, b - a + 1, 1, col);
  if (up) {
    for (let r = 0; r <= 9; r++) { const a = r === 0 ? 5 : r < 8 ? 4 : 5, b = r === 0 ? 11 : r < 8 ? 12 : 11; if (hs === 'bald' && r < 5) { hcol(r, a, b, p.s); continue; } hcol(r, a, b, r < 2 ? p.h2 : r > 6 ? p.h1 : p.h); }
    if (hs === 'long') { R(4, hy + 9, 9, 5, p.h); R(4, hy + 13, 9, 1, p.h1); }
    if (hs === 'pony') { R(7, hy + 9, 3, 5, p.h); R(7, hy + 13, 3, 1, p.h1); }
    if (hs === 'bun') { R(6, hy - 1, 5, 2, p.h1); R(7, hy - 1, 3, 1, p.h2); }
  } else if (side) {
    if (hs !== 'bald') { hcol(0, 6, 11, p.h2); hcol(1, 4, 12); hcol(2, 4, 12); hcol(3, 4, 10); hcol(4, 4, 8); for (let r = 5; r <= 8; r++) hcol(r, 4, 6, r > 6 ? p.h1 : p.h); R(11, hy + 3, 2, 1, p.h); }
    else { hcol(5, 4, 6, p.h); hcol(6, 4, 5, p.h1); }
    if (hs === 'long') { R(3, hy + 4, 3, 10, p.h); R(3, hy + 13, 3, 1, p.h1); }
    if (hs === 'pony') { R(2, hy + 4, 3, 2, p.h); R(1, hy + 6, 3, 5, p.h); R(1, hy + 10, 3, 1, p.h1); }
    if (hs === 'bun') { R(2, hy + 1, 3, 3, p.h1); R(3, hy + 1, 1, 1, p.h2); }
    if (hs === 'spiky') { R(6, hy - 1, 1, 1, p.h); R(9, hy - 1, 1, 1, p.h); R(12, hy + 1, 1, 1, p.h); }
    if (hs === 'curly') { R(3, hy + 2, 1, 6, p.h1); R(5, hy - 1, 6, 1, p.h); }
  } else {
    if (hs !== 'bald') {
      hcol(0, 5, 11, p.h2); hcol(1, 4, 12); hcol(2, 4, 12); hcol(3, 4, 12, p.h1);
      for (const fx of [4, 5, 6, 8, 10, 11, 12]) R(fx, hy + 4, 1, 1, fx > 9 ? p.h1 : p.h); R(7, hy + 4, 1, 1, hs === 'spiky' ? p.h : null);
      R(4, hy + 5, 1, 2, p.h); R(12, hy + 5, 1, 2, p.h1); R(6, hy + 1, 2, 1, tn(p.h, .45));
    } else { R(4, hy + 5, 1, 2, p.h); R(12, hy + 5, 1, 2, p.h1); }
    if (hs === 'long') { R(3, hy + 4, 2, 10, p.h); R(12, hy + 4, 2, 10, p.h1); R(3, hy + 13, 2, 1, p.h1); }
    if (hs === 'pony') { R(12, hy + 5, 2, 6, p.h1); }
    if (hs === 'bun') { R(6, hy - 1, 5, 2, p.h); R(7, hy - 1, 2, 1, p.h2); }
    if (hs === 'spiky') { for (const sx of [5, 8, 11]) R(sx, hy - 1, 1, 1, p.h); }
    if (hs === 'curly') { R(3, hy + 2, 1, 6, p.h); R(13, hy + 2, 1, 6, p.h1); R(5, hy - 1, 7, 1, p.h); }
  }
  // ---- sombreros
  const hat = L.hat;
  if (hat === 'straw' || hat === 'farmer') {
    const a = hat === 'straw' ? '#e8c060' : p.a, a1 = sh(a), a2 = tn(a);
    if (side) { R(4, hy, 8, 3, a); R(4, hy, 8, 1, a2); R(2, hy + 3, 13, 1, a1); R(2, hy + 3, 3, 1, a); R(4, hy + 2, 8, 1, hat === 'straw' ? '#c8402e' : a1); }
    else { R(5, hy - 1, 7, 4, a); R(5, hy - 1, 7, 1, a2); R(2, hy + 3, 13, 1, a1); R(3, hy + 2, 11, 1, a); if (!up) R(5, hy + 2, 7, 1, hat === 'straw' ? '#c8402e' : a1); }
  } else if (hat === 'cap') {
    const a = p.a, a1 = sh(a);
    if (side) { R(4, hy, 8, 3, a); R(4, hy, 8, 1, tn(a)); R(11, hy + 2, 4, 1, a1); }
    else { R(4, hy, 9, 3, a); R(4, hy, 9, 1, tn(a)); if (!up) R(4, hy + 3, 9, 1, a1); }
  } else if (hat === 'bandana') {
    const a = p.a; if (side) { R(4, hy + 1, 8, 2, a); R(2, hy + 2, 2, 2, sh(a)); } else { R(4, hy + 1, 9, 2, a); R(4, hy + 1, 9, 1, tn(a)); if (up) { R(7, hy + 3, 3, 2, sh(a)); } }
  } else if (hat === 'beret') {
    const a = p.a; R(side ? 4 : 4, hy - 1, 10, 3, a); R(5, hy - 1, 6, 1, tn(a)); R(side ? 12 : 12, hy, 2, 2, sh(a));
  }
  return c;
}

const FLIP = img => { const o = SPR.cnv(img.width, img.height), x = o.getContext('2d'); x.translate(img.width, 0); x.scale(-1, 1); x.drawImage(img, 0, 0); return o; };
export function character(L) {
  const out: any = {};
  for (const d of ['down', 'up', 'side']) out[d] = [0, 1, 2, 3].map(f => SPR.outline(drawChar(L, d, f), K));
  out.right = out.side; out.left = out.side.map(FLIP);
  return out;
}

// Retrato de busto 40×40 para los diálogos
export function portrait(L) {
  const c = SPR.cnv(40, 40), x = c.getContext('2d'), p = pal(L);
  const R = (a, b, w, h, col) => { if (!col) return; x.fillStyle = col; x.fillRect(a, b, w, h); };
  const disc = (cx, cy, rx, ry, col) => { for (let y = -ry; y <= ry; y++) for (let xx = -rx; xx <= rx; xx++) if ((xx * xx) / (rx * rx) + (y * y) / (ry * ry) <= 1.02) R(cx + xx, cy + y, 1, 1, col); };
  // fondo y hombros
  R(0, 0, 40, 40, L.bg || '#bfe6f5'); R(0, 28, 40, 12, tn(L.bg || '#bfe6f5', .25));
  disc(20, 42, 17, 11, p.t); disc(14, 40, 6, 6, p.t2); R(33, 34, 4, 6, p.t1);
  if (L.topStyle === 'overall') { R(13, 33, 14, 7, p.b); R(12, 31, 3, 4, p.b); R(25, 31, 3, 4, p.b); R(14, 34, 2, 2, '#ffd25a'); R(24, 34, 2, 2, '#ffd25a'); }
  if (L.topStyle === 'apron') { R(13, 33, 14, 7, '#f4efe2'); }
  if (L.topStyle === 'coat') { R(16, 31, 8, 9, '#ecebe6'); R(19, 32, 2, 8, L.tie || p.t3); }
  if (L.topStyle === 'robe') { R(17, 31, 6, 3, '#ffffff'); }
  R(17, 27, 6, 5, p.s1); R(17, 27, 6, 2, sh(p.s, .6));
  // cabello de atrás
  const hs = L.hairStyle || 'short';
  if (hs === 'long') { R(7, 10, 6, 24, p.h1); R(27, 10, 6, 24, p.h1); disc(20, 12, 13, 8, p.h1); }
  if (hs === 'pony') { R(30, 14, 5, 14, p.h1); }
  // cara
  disc(20, 18, 11, 12, p.s); disc(23, 19, 8, 10, p.s); for (let y = 8; y < 30; y++) { /* sombra lateral */ }
  disc(28, 19, 3, 9, p.s1); R(8, 17, 2, 4, p.s); R(30, 17, 2, 4, p.s1);
  // ojos
  const ey = 18;
  for (const ex of [14, 24]) { R(ex, ey, 3, 4, p.w); R(ex + 1, ey, 2, 4, p.e); R(ex + 1, ey, 1, 1, '#ffffff'); R(ex, ey - 2, 4, 1, p.h1); }
  if (L.glasses) { for (const ex of [13, 23]) { R(ex, ey - 1, 6, 1, '#3a3a42'); R(ex, ey + 4, 6, 1, '#3a3a42'); R(ex, ey - 1, 1, 6, '#3a3a42'); R(ex + 5, ey - 1, 1, 6, '#3a3a42'); } R(19, ey + 1, 4, 1, '#3a3a42'); }
  R(20, 22, 1, 2, p.s1); R(19, 24, 2, 1, sh(p.s, .8));
  R(17, 26, 6, 1, sh(p.s, .65)); R(18, 27, 4, 1, L.lips || hex(rgb(p.s).map((v, i) => v * .7 + [200, 80, 80][i] * .3)));
  R(11, 23, 3, 2, p.bl); R(26, 23, 3, 2, p.bl);
  if (L.beard) { disc(20, 27, 8, 4, p.h); R(17, 25, 6, 2, p.h1); R(18, 26, 4, 1, sh(p.s, .7)); }
  // cabello de adelante
  if (hs !== 'bald') {
    disc(20, 10, 12, 6, p.h); R(8, 10, 24, 4, p.h); disc(14, 8, 5, 3, p.h2);
    for (let i = 0; i < 7; i++) R(10 + i * 3, 14, 2, 1 + (i % 2), p.h);
    R(8, 12, 3, 9, p.h); R(29, 12, 3, 9, p.h1);
    if (hs === 'long') { R(7, 14, 4, 18, p.h); R(29, 14, 4, 18, p.h1); }
    if (hs === 'bun') { disc(20, 3, 5, 3, p.h); disc(19, 2, 2, 1, p.h2); }
    if (hs === 'spiky') { for (const sx of [12, 18, 24]) { R(sx, 3, 3, 3, p.h); R(sx + 1, 2, 1, 1, p.h); } }
    if (hs === 'curly') { for (const [cx, cy] of [[9, 9], [13, 5], [20, 4], [27, 5], [31, 9], [8, 14], [32, 14]]) disc(cx, cy, 3, 3, p.h); }
  } else { R(8, 14, 3, 6, p.h); R(29, 14, 3, 6, p.h1); disc(16, 9, 3, 2, p.s2); }
  // sombreros
  if (L.hat === 'straw' || L.hat === 'farmer') { const a = L.hat === 'straw' ? '#e8c060' : p.a; disc(20, 8, 10, 6, a); R(10, 2, 20, 7, a); R(3, 9, 34, 3, sh(a)); R(5, 8, 30, 1, tn(a)); R(10, 7, 20, 2, L.hat === 'straw' ? '#c8402e' : sh(a)); R(13, 3, 8, 1, tn(a)); }
  if (L.hat === 'cap') { const a = p.a; disc(20, 8, 11, 6, a); R(9, 8, 22, 4, a); R(12, 11, 20, 3, sh(a)); R(14, 4, 8, 1, tn(a)); }
  if (L.hat === 'bandana') { const a = p.a; R(8, 6, 24, 6, a); R(8, 6, 24, 1, tn(a)); R(31, 10, 4, 4, sh(a)); }
  if (L.hat === 'beret') { const a = p.a; disc(18, 6, 13, 4, a); disc(14, 5, 5, 2, tn(a)); }
  // marco interior
  R(0, 0, 40, 1, 'rgba(0,0,0,.15)'); R(0, 39, 40, 1, 'rgba(0,0,0,.15)');
  return c;
}
