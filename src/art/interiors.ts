// @ts-nocheck
// Interiores visitables de los negocios y la casa de la granja rehecha.
// Cada interior devuelve: lienzo dibujado, mapa de colisión, posición del dueño y luces.
import { SPR } from './sprites';
const T = 16;
const { cnv, paint, outline, disc } = SPR;

function shade(h, k = .75) { const n = parseInt(h.slice(1), 16); return '#' + [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => Math.round(v * k).toString(16).padStart(2, '0')).join(''); }
function tint(h, k = .3) { const n = parseInt(h.slice(1), 16); return '#' + [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => Math.round(v + (255 - v) * k).toString(16).padStart(2, '0')).join(''); }

const KIND = {
  super: { wall: '#f0e2c0', stripe: '#e4d0a8', floor: 'tiles', fa: '#e8e0d0', fb: '#c8bca8', owner: 'gloria', title: 'Abarrotes Gloria' },
  clinica: { wall: '#eef6f8', stripe: '#dcecf0', floor: 'tiles', fa: '#f4f8f8', fb: '#c8dce4', owner: 'andres', title: 'Clínica' },
  taberna: { wall: '#8a5a32', stripe: '#7a4a26', floor: 'wood', fa: '#a06a38', fb: '#7a4a26', owner: 'ines', title: 'Taberna' },
  iglesia: { wall: '#f4efe2', stripe: '#e8e0cc', floor: 'stone', fa: '#c8c0b0', fb: '#a8a090', owner: 'ramiro', title: 'Iglesia', h: 11 },
  biblio: { wall: '#7a5a8a', stripe: '#6a4a7a', floor: 'wood', fa: '#b07a48', fb: '#8a5a32', owner: 'clara', title: 'Biblioteca' },
  carpin: { wall: '#c8975a', stripe: '#b8874a', floor: 'wood', fa: '#c48a52', fb: '#a06a38', owner: 'gonzalo', title: 'Carpintería' },
  herreria: { wall: '#8a8c94', stripe: '#7a7c84', floor: 'stone', fa: '#9ea1a8', fb: '#7d7f86', owner: 'marta', title: 'Herrería' },
  ganaderia: { wall: '#b8402e', stripe: '#a8382a', floor: 'wood', fa: '#c8a060', fb: '#a88040', owner: 'julian', title: 'Ganadería' },
  ayunt: { wall: '#e8e4d8', stripe: '#dcd6c4', floor: 'carpet', fa: '#a83a3a', fb: '#8a2a2a', owner: 'ernesto', title: 'Ayuntamiento' }
};

export function interior(kind) {
  const K = KIND[kind], W = 12, H = K.h || 9;
  const map = [];
  for (let y = 0; y < H; y++) { let r = ''; for (let x = 0; x < W; x++) r += (y < 2 || x === 0 || x === W - 1) ? 'W' : y === H - 1 ? (x === 6 ? 'D' : 'W') : 'f'; map.push(r.split('')); }
  const solid = (x, y) => { if (map[y] && map[y][x] === 'f') map[y][x] = 'X'; };
  const counterRow = 3; for (let x = 3; x <= 8; x++) map[counterRow][x] = 'C';
  const owner = [5, 2], lights = [[6 * T, 3 * T, 80, .9]];
  const c = cnv(W * T, H * T), x = c.getContext('2d');
  const R = (a, b, w, h, col) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
  const draw = (img, px, py) => x.drawImage(img, px, py);
  // muros y piso
  R(0, 0, W * T, H * T, '#2b1a10');
  for (let ty = 2; ty < H - 1; ty++) for (let tx = 1; tx < W - 1; tx++) {
    const px = tx * T, py = ty * T;
    if (K.floor === 'wood') { R(px, py, T, T, K.fa); for (let i = 0; i < T; i += 4) { R(px, py + i + 3, T, 1, K.fb); R(px + ((ty * 7 + i) % 3) * 5 + 2, py + i, 1, 3, shade(K.fa, .88)); } }
    else if (K.floor === 'tiles') { R(px, py, T, T, (tx + ty) % 2 ? K.fa : K.fb); R(px, py, T, 1, tint((tx + ty) % 2 ? K.fa : K.fb, .3)); }
    else if (K.floor === 'stone') { R(px, py, T, T, K.fa); R(px, py + 7, T, 1, K.fb); R(px + (ty % 2) * 8, py, 1, 7, K.fb); R(px + ((ty + 1) % 2) * 8, py + 8, 1, 8, K.fb); R(px + 2, py + 2, 3, 1, tint(K.fa, .25)); }
    else { R(px, py, T, T, K.fa); if ((tx + ty) % 3 === 0) R(px + 6, py + 6, 4, 4, K.fb); }
  }
  R(T, 0, (W - 2) * T, 2 * T, K.wall); for (let i = T + 2; i < (W - 1) * T; i += 6) R(i, 0, 2, 2 * T, K.stripe);
  R(T, 0, (W - 2) * T, 3, '#4a2c16'); R(T, 2 * T - 6, (W - 2) * T, 6, shade(K.wall, .7)); R(T, 2 * T - 6, (W - 2) * T, 1, tint(K.wall, .2)); R(T, 2 * T, (W - 2) * T, 2, 'rgba(0,0,0,.25)');
  R(0, 0, T, H * T, '#3a2414'); R((W - 1) * T, 0, T, H * T, '#3a2414'); R(T - 1, 0, 1, (H - 1) * T, '#5a3a22'); R((W - 1) * T, 0, 1, (H - 1) * T, '#5a3a22');
  R(0, (H - 1) * T, W * T, T, '#3a2414'); R(6 * T, (H - 1) * T, T, T, '#120a06'); R(6 * T - 3, (H - 2) * T + 10, T + 6, 6, '#7a8a3a'); R(6 * T - 2, (H - 2) * T + 11, T + 4, 4, '#8a9a4a');
  // ventanas
  const win = (wx) => { R(wx, 6, 18, 16, '#4a2c16'); R(wx + 2, 8, 14, 12, '#9fd8f2'); R(wx + 2, 8, 6, 5, '#d6f0fb'); R(wx + 8, 8, 2, 12, '#4a2c16'); R(wx + 2, 13, 14, 2, '#4a2c16'); R(wx - 1, 22, 20, 3, '#6b4224'); };
  // mostrador
  const counter = (col = '#a06a38') => { R(3 * T, counterRow * T + 2, 6 * T, 14, col); R(3 * T, counterRow * T + 2, 6 * T, 3, tint(col, .25)); R(3 * T, counterRow * T + 14, 6 * T, 2, shade(col, .6)); for (let i = 3 * T + 8; i < 9 * T; i += 16) R(i, counterRow * T + 6, 1, 8, shade(col, .8)); };
  const shelf = (sx, sy, w, h, items) => { R(sx, sy, w, h, '#6b4224'); R(sx + 1, sy + 1, w - 2, h - 2, '#4a2c16'); for (let r = 0; r < Math.floor(h / 8); r++) { R(sx + 1, sy + 7 + r * 8, w - 2, 1, '#8a5a32'); for (let i = 0; i < Math.floor((w - 2) / 3); i++) R(sx + 2 + i * 3, sy + 2 + r * 8, 2, 5 - (i % 2), items[(i + r) % items.length]); } };
  const plant = (px, py) => { R(px + 3, py + 9, 8, 6, '#b05a3a'); R(px + 3, py + 9, 8, 1, '#d07a5a'); disc((a, b, w, h, c2) => R(a, b, w, h, c2), px + 7, py + 5, 5, '#3f8a3e'); R(px + 4, py + 2, 3, 2, '#62b04c'); };
  const rug = (rx, ry, w, h, a, b) => { R(rx, ry, w, h, a); R(rx + 2, ry + 2, w - 4, h - 4, b); R(rx + 4, ry + 4, w - 8, h - 8, a); };
  const lamp = (lx, ly) => { R(lx + 6, ly, 4, 2, '#4a4a52'); R(lx + 4, ly + 2, 8, 6, '#ffe7a0'); R(lx + 4, ly + 7, 8, 1, '#c8a040'); lights.push([lx + 8, ly + 6, 50, .8]); };

  if (kind === 'super') {
    win(T * 2); win(T * 8 + 6); counter('#c48a52');
    shelf(T + 2, 2 * T + 4, 22, 30, ['#e8412f', '#f6d040', '#4caf3c', '#f08a2a', '#b06ad0']); shelf(9 * T + 8, 2 * T + 4, 22, 30, ['#4f93d6', '#ffffff', '#e8412f', '#f6d040']);
    for (const [cx, cy, col] of [[1, 5, '#e8412f'], [1, 6, '#f6d040'], [10, 5, '#4caf3c'], [10, 6, '#f08a2a']]) { R(cx * T + 1, cy * T + 4, 14, 11, '#8a5a32'); R(cx * T + 2, cy * T + 2, 12, 5, col); R(cx * T + 3, cy * T + 2, 3, 2, tint(col, .5)); solid(cx, cy); }
    R(7 * T, counterRow * T - 2, 10, 6, '#6d7077'); R(7 * T + 1, counterRow * T - 1, 8, 2, '#a8e0a8');
    for (const [a, b] of [[1, 2], [1, 3], [10, 2], [10, 3]]) solid(a, b);
  } else if (kind === 'clinica') {
    win(T * 2); win(T * 8 + 6); counter('#e8f0f2');
    for (const by of [5, 7]) { R(9 * T + 2, by * T, 28, 14, '#c8cbd2'); R(9 * T + 4, by * T + 2, 24, 10, '#ffffff'); R(9 * T + 4, by * T + 2, 7, 10, '#e8f4ff'); solid(9, by); solid(10, by); }
    R(T + 4, 2 * T + 2, 20, 22, '#ffffff'); R(T + 6, 2 * T + 4, 16, 18, '#e8f4ff'); R(T + 12, 2 * T + 8, 4, 10, '#e8414a'); R(T + 9, 2 * T + 11, 10, 4, '#e8414a'); solid(1, 2); solid(1, 3);
    plant(T, 6 * T); solid(1, 6);
    R(6 * T, 4, 16, 16, '#ffffff'); R(6 * T + 6, 6, 4, 12, '#e8414a'); R(6 * T + 2, 10, 12, 4, '#e8414a');
  } else if (kind === 'taberna') {
    counter('#6b4224'); shelf(3 * T, 2, 6 * T, 26, ['#4caf3c', '#a83a2a', '#e8c060', '#6a3a9a', '#ffffff']);
    R(9 * T + 4, 4, 24, 26, '#6d6066'); R(9 * T + 8, 12, 16, 16, '#2a1a10'); R(9 * T + 10, 18, 12, 10, '#ff8a3a'); R(9 * T + 12, 20, 8, 6, '#ffd060'); lights.push([9 * T + 16, 26, 60, 1]);
    for (const [tx, ty] of [[2, 5], [8, 6], [3, 7]]) { disc((a, b, w, h, c2) => R(a, b, w, h, c2), tx * T + 8, ty * T + 8, 7, '#8a5a32'); disc((a, b, w, h, c2) => R(a, b, w, h, c2), tx * T + 7, ty * T + 7, 5, '#a06a38'); R(tx * T + 5, ty * T + 5, 3, 3, '#e8c060'); solid(tx, ty); for (const [sx, sy] of [[-1, 0], [1, 0]]) { const ax = tx + sx; R(ax * T + 5, ty * T + 6, 6, 6, '#5a3418'); } }
    lamp(T * 5, T * 2 + 2);
  } else if (kind === 'iglesia') {
    R(5 * T, 2, 2 * T, 28, '#4a2c16'); R(5 * T + 2, 4, 2 * T - 4, 24, '#9ab8e8'); R(5 * T + 2, 4, 14, 12, '#e8a0c8'); R(5 * T + 16, 16, 14, 12, '#f6d070'); R(5 * T + 2, 16, 14, 12, '#8ad0a0'); R(5 * T + 16, 4, 14, 12, '#c8a0f0'); R(5 * T + 15, 4, 2, 24, '#4a2c16'); R(5 * T + 2, 15, 28, 2, '#4a2c16');
    counter('#f4efe2'); R(5 * T + 4, counterRow * T - 6, 24, 8, '#c8a040'); R(5 * T + 14, counterRow * T - 14, 4, 10, '#c8a040');
    for (const cx of [3 * T + 4, 8 * T + 6]) { R(cx, counterRow * T - 8, 3, 10, '#fff4d8'); R(cx, counterRow * T - 11, 3, 3, '#ffd060'); lights.push([cx + 1, counterRow * T - 10, 34, .9]); }
    for (const py of [5, 7, 9]) for (const [a, b] of [[2, 4], [7, 9]]) { R(a * T, py * T + 2, (b - a + 1) * T, 10, '#8a5a32'); R(a * T, py * T + 2, (b - a + 1) * T, 3, '#a87444'); R(a * T, py * T + 12, (b - a + 1) * T, 2, '#5a3418'); for (let xx = a; xx <= b; xx++) solid(xx, py); }
  } else if (kind === 'biblio') {
    for (let i = 0; i < 4; i++) shelf(T + 4 + i * 2 * T + (i > 1 ? 2 * T : 0), 2, 28, 28, ['#3c66b8', '#d8453a', '#4caf3c', '#f3cc3a', '#8a4fa0', '#ef8a2a']);
    counter('#8a5a32'); R(4 * T, counterRow * T - 2, 8, 5, '#fff4d8'); R(7 * T, counterRow * T - 4, 6, 6, '#ffe7a0');
    for (const sy of [2, 3, 4, 5, 6]) { shelf(T, sy * T, 14, 16, ['#3c66b8', '#d8453a', '#4caf3c', '#f3cc3a']); shelf(10 * T + 2, sy * T, 14, 16, ['#8a4fa0', '#ef8a2a', '#3c66b8', '#d8453a']); solid(1, sy); solid(10, sy); }
    rug(4 * T, 5 * T, 4 * T, 2 * T, '#3a5a8a', '#5a7aaa'); R(5 * T, 5 * T + 6, 2 * T, 12, '#a06a38'); R(5 * T, 5 * T + 6, 2 * T, 3, '#c48a52'); solid(5, 5); solid(6, 5);
    lamp(T * 8, T * 4);
  } else if (kind === 'carpin') {
    win(T * 2); counter('#a06a38'); for (let i = 0; i < 5; i++) { R(4 * T + i * 10, counterRow * T + 1, 7, 2, '#c8975a'); }
    for (const [sx, sy] of [[8 * T, 6], [9 * T + 6, 8]]) { R(sx, sy, 18, 4, '#9ea1a8'); for (let i = 0; i < 6; i++) R(sx + 1 + i * 3, sy + 4, 1, 2, '#9ea1a8'); R(sx + 18, sy - 1, 5, 6, '#8a5a32'); }
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { disc((a, b, w, h, c2) => R(a, b, w, h, c2), T * 9 + 6 + i * 6, T * 6 + 6 + j * 6 - i % 2 * 3, 3, '#a06a38'); R(T * 9 + 6 + i * 6, T * 6 + 6 + j * 6 - i % 2 * 3, 1, 1, '#e0b070'); }
    solid(9, 6); solid(10, 6); solid(9, 7); solid(10, 7);
    for (let i = 0; i < 14; i++) R(T * 2 + (i * 37 % 120), T * 5 + (i * 23 % 40), 2, 1, '#e8c890');
  } else if (kind === 'herreria') {
    counter('#5a4a40');
    R(8 * T, 2, 3 * T, 30, '#6d6066'); R(8 * T + 6, 12, 3 * T - 12, 18, '#2a1a10'); R(8 * T + 10, 18, 3 * T - 20, 12, '#ff6a2a'); R(8 * T + 14, 22, 3 * T - 28, 8, '#ffd060'); lights.push([9.5 * T, 26, 70, 1]); solid(8, 2); solid(9, 2); solid(10, 2);
    R(9 * T, 6 * T + 4, 18, 6, '#4a4a52'); R(9 * T + 4, 6 * T + 10, 10, 6, '#3a3a42'); R(9 * T, 6 * T + 4, 18, 2, '#7d7f86'); solid(9, 6);
    R(T + 2, 2 * T + 2, 10, 40, '#6b4224'); for (let i = 0; i < 4; i++) { R(T + 4, 2 * T + 6 + i * 9, 6, 2, '#9ea1a8'); R(T + 6, 2 * T + 8 + i * 9, 2, 5, '#8a5a32'); } solid(1, 2); solid(1, 3); solid(1, 4);
    R(2 * T, 6, 3 * T, 18, '#4a4a52'); R(2 * T + 2, 8, 3 * T - 4, 14, '#5a5a62');
  } else if (kind === 'ganaderia') {
    win(T * 2); counter('#8a5a32');
    for (const [hx, hy] of [[9, 5], [10, 5], [10, 6], [1, 6]]) { R(hx * T + 1, hy * T + 3, 14, 12, '#e0c060'); R(hx * T + 1, hy * T + 3, 14, 2, '#f8e090'); for (let i = 3; i < 14; i += 3) R(hx * T + i, hy * T + 5, 1, 10, '#c09a40'); solid(hx, hy); }
    R(9 * T, 2 * T + 4, 20, 14, '#6b3a20'); R(9 * T + 2, 2 * T + 6, 16, 6, '#8a4a28'); solid(9, 2);
    for (let i = 0; i < 20; i++) R(T * 2 + (i * 29 % 130), T * 5 + (i * 17 % 50), 3, 1, '#e8c860');
    R(T + 4, 2 * T + 6, 10, 12, '#9ea1a8'); R(T + 4, 2 * T + 6, 10, 2, '#c8cbd2'); solid(1, 2);
  } else if (kind === 'ayunt') {
    win(T * 2); win(T * 8 + 6); counter('#6b4224'); R(5 * T, counterRow * T - 3, 8, 6, '#fff4d8'); R(6 * T + 4, counterRow * T - 4, 3, 6, '#3a3a42');
    for (const fx of [T + 6, 10 * T + 4]) { R(fx, 2 * T - 4, 2, 30, '#c8a040'); R(fx + 2, 2 * T - 4, 12, 8, '#3a7ab8'); R(fx + 2, 2 * T, 12, 4, '#ffd25a'); }
    R(5 * T + 4, 4, 22, 18, '#c8a040'); R(5 * T + 6, 6, 18, 14, '#8ab8d8'); R(5 * T + 10, 10, 10, 10, '#6a4a3a');
    rug(3 * T, 5 * T, 6 * T, 3 * T, '#c8a040', '#a83a3a');
    plant(T, 6 * T); plant(10 * T, 6 * T); solid(1, 6); solid(10, 6);
  }
  return { c, map, owner, lights, title: K.title, ownerId: K.owner, w: W, h: H };
}

// ---------- casa de la granja rehecha (88×66) ----------
export function farmhouse(season) {
  return outline(paint(88, 66, R => {
    const wall = '#ecd2a0', wl = '#f6e2b8', wd = '#c8a070';
    R(4, 30, 80, 32, wall); for (let y = 33; y < 60; y += 4) { R(4, y, 80, 1, wd); for (let x = 6 + (y % 8 ? 0 : 10); x < 84; x += 20) R(x, y - 3, 1, 3, wd); }
    R(4, 30, 3, 32, wl); R(81, 30, 3, 32, '#b08858');
    R(2, 58, 84, 8, '#8a8c94'); for (let x = 4; x < 86; x += 7) { R(x, 59, 6, 3, '#a5a8b0'); R(x + 3, 62, 6, 3, '#9a9ca4'); }
    for (let y = 4; y <= 31; y++) { const t = (y - 4) / 27, a = Math.round(14 - 14 * t), b = Math.round(74 + 14 * t); R(a, y, b - a, 1, (Math.floor((y - 4) / 3) % 2) ? '#b8402e' : '#cc4a34'); }
    for (let y = 6; y < 31; y += 3) for (let x = 1 + (y % 2) * 5; x < 87; x += 10) { R(x, y, 1, 2, '#9a3222'); R(x + 1, y, 3, 1, '#e0644a'); }
    R(12, 3, 64, 2, '#7a2416'); R(0, 31, 88, 2, '#6a1e12'); R(0, 33, 88, 2, 'rgba(0,0,0,.18)');
    if (season === 3) { for (let y = 3; y < 13; y++) { const t = (y - 4) / 27, a = Math.round(14 - 14 * t), b = Math.round(74 + 14 * t); R(a, y, b - a, 1, '#f4f8fb'); } R(0, 29, 88, 2, '#f4f8fb'); }
    R(62, -2, 10, 16, '#9a5a40'); R(62, -2, 10, 3, '#6b3a28'); for (let y = 2; y < 14; y += 3) R(62 + (y % 2) * 3, y, 4, 1, '#7a4430');
    // porche
    R(28, 40, 32, 22, '#5a3418'); R(30, 42, 28, 20, '#8a5a32'); for (let x = 30; x < 58; x += 4) R(x, 42, 1, 20, '#7a4a26');
    R(36, 44, 16, 18, '#4a2c16'); R(38, 46, 12, 16, '#9a6a3a'); R(38, 46, 12, 5, '#9fd8f2'); R(43, 46, 2, 5, '#4a2c16'); R(47, 54, 2, 2, '#ffd25a');
    R(26, 36, 36, 4, '#a83a2a'); R(26, 36, 36, 1, '#d8604a'); R(28, 40, 3, 22, '#c48a52'); R(57, 40, 3, 22, '#c48a52');
    R(32, 62, 24, 2, '#b0a090'); R(34, 64, 20, 2, '#9a9080');
    for (const wx of [8, 64]) { R(wx, 38, 16, 15, '#4a2c16'); R(wx + 2, 40, 12, 11, '#9fd8f2'); R(wx + 2, 40, 5, 4, '#d6f0fb'); R(wx + 7, 40, 2, 11, '#4a2c16'); R(wx + 2, 45, 12, 1, '#4a2c16'); R(wx - 3, 38, 3, 15, '#3c7a4a'); R(wx + 16, 38, 3, 15, '#3c7a4a'); R(wx - 1, 53, 18, 4, '#8a5a32'); for (let i = 0; i < 5; i++) R(wx + i * 3 + 1, 51, 2, 2, ['#ff7aa8', '#ffd25a', '#ff7aa8', '#ffffff', '#ffd25a'][i]); }
    R(78, 46, 2, 14, '#6b4224'); R(75, 42, 8, 5, '#4f93d6'); R(75, 42, 8, 1, '#7fb8ee'); R(82, 43, 1, 3, '#e8414a');
  }));
}
export function stall(season) {
  const back = outline(paint(54, 32, R => {
    R(3, 8, 4, 24, '#6b4224'); R(47, 8, 4, 24, '#6b4224'); R(7, 14, 40, 18, '#7a4a26'); for (let x = 9; x < 47; x += 5) R(x, 14, 1, 18, '#6a3e1e');
    R(9, 16, 36, 3, '#8a5a32'); for (let i = 0; i < 7; i++) { R(10 + i * 5, 12, 3, 4, ['#e8412f', '#f6d040', '#4caf3c', '#f08a2a', '#b06ad0', '#e8412f', '#f6d040'][i]); }
    for (let i = 0; i < 54; i += 9) { R(i, 0, 9, 11, (i / 9) % 2 ? '#fff4d8' : '#2f8a5a'); R(i + 2, 11, 5, 2, (i / 9) % 2 ? '#fff4d8' : '#2f8a5a'); R(i, 0, 9, 1, (i / 9) % 2 ? '#ffffff' : '#4aa878'); }
    R(0, 10, 54, 1, '#1f6a44'); if (season === 3) R(0, 0, 54, 2, '#f4f8fb');
    R(21, 2, 12, 7, '#4a2c16'); R(22, 3, 10, 5, '#2a3a2a'); R(23, 4, 3, 1, '#f4f8fb'); R(27, 5, 4, 1, '#f4f8fb');
    R(1, 12, 3, 4, '#ffe7a0'); R(50, 12, 3, 4, '#ffe7a0');
  }));
  const front = outline(paint(54, 18, R => {
    R(0, 0, 54, 18, '#c48a52'); R(0, 0, 54, 3, '#e0aa70'); for (let x = 5; x < 54; x += 9) R(x, 4, 1, 14, '#a06a38');
    const cols = [['#e8412f', '#a82a1c'], ['#f6d040', '#c99a1a'], ['#f6f1fa', '#b06ad0'], ['#f08a2a', '#c0601a'], ['#3f9a3a', '#2a6e27']];
    cols.forEach((c, i) => { R(2 + i * 10, 6, 9, 10, '#8a5a32'); R(2 + i * 10, 6, 9, 1, '#a87444'); for (let j = 0; j < 3; j++) { R(3 + i * 10 + j * 3, 3, 3, 3, c[0]); R(3 + i * 10 + j * 3, 5, 3, 1, c[1]); } R(3 + i * 10, 3, 1, 1, '#ffffff'); });
  }));
  return { back, front };
}
