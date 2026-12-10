// @ts-nocheck
// Arte de interfaz hecho con código: logo pixel art del título y dial del día del HUD.
import { SPR } from './sprites';
const { cnv } = SPR;

// Tipografía de bloque 6×8 para el logo (solo las letras que se usan).
const GLYPH = {
  V: ['11..11', '11..11', '11..11', '11..11', '11..11', '.1111.', '.1111.', '..11..'],
  A: ['.1111.', '111111', '11..11', '11..11', '111111', '111111', '11..11', '11..11'],
  L: ['11....', '11....', '11....', '11....', '11....', '11....', '111111', '111111'],
  E: ['111111', '111111', '11....', '11111.', '11111.', '11....', '111111', '111111'],
  S: ['.11111', '111111', '11....', '11111.', '.11111', '....11', '111111', '11111.'],
  R: ['11111.', '111111', '11..11', '11..11', '11111.', '11.11.', '11..11', '11..11'],
  N: ['11..11', '111.11', '111111', '111111', '11.111', '11..11', '11..11', '11..11'],
  O: ['.1111.', '111111', '11..11', '11..11', '11..11', '11..11', '111111', '.1111.']
};

export function logo() {
  const lines = ['VALLE', 'SERENO'], GW = 6, GH = 8, GAP = 1, LG = 3;
  const lw = l => l.length * GW + (l.length - 1) * GAP;
  const W = Math.max(...lines.map(lw)) + 8, H = lines.length * GH + LG + 10;
  // máscara de letras
  const m = []; for (let y = 0; y < H; y++) m.push(new Array(W).fill(0));
  lines.forEach((l, li) => {
    const ox = Math.floor((W - lw(l)) / 2), oy = 5 + li * (GH + LG);
    [...l].forEach((ch, ci) => GLYPH[ch].forEach((row, y) => [...row].forEach((v, x) => { if (v === '1') m[oy + y][ox + ci * (GW + GAP) + x] = li + 1; })));
  });
  const c = cnv(W, H), g = c.getContext('2d'), px = (x, y, col) => { g.fillStyle = col; g.fillRect(x, y, 1, 1); };
  const on = (x, y) => y >= 0 && y < H && x >= 0 && x < W && m[y][x];
  // sombra proyectada
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!on(x, y) && (on(x - 1, y - 2) || on(x, y - 2) || on(x - 1, y - 1))) px(x, y, '#24120a');
  // contorno
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!on(x, y)) { let n = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (on(x + dx, y + dy)) n++; if (n) px(x, y, '#4a2814'); }
  // relleno con degradado por fila de la letra
  const RAMP = ['#fff8e0', '#fff0bc', '#ffe08a', '#ffd25a', '#f6b844', '#ec9a34', '#d8782a', '#b85a22'];
  const RAMP2 = ['#f4ffe0', '#dcf7a8', '#b8e878', '#8fd45a', '#6cbf48', '#52a83c', '#3f8a34', '#2f6e2a'];
  lines.forEach((l, li) => { const oy = 5 + li * (GH + LG); for (let y = 0; y < GH; y++) for (let x = 0; x < W; x++) if (m[oy + y][x]) px(x, oy + y, (li ? RAMP2 : RAMP)[y]); });
  // brillo superior izquierdo y sombra interior derecha
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (on(x, y)) { if (!on(x, y - 1) && !on(x - 1, y)) px(x, y, '#ffffff'); else if (!on(x + 1, y) && !on(x, y + 1)) px(x, y, m[y][x] === 1 ? '#9a4a1c' : '#24561f'); }
  // brote de hojas sobre la segunda L de VALLE
  const l1x = Math.floor((W - lw('VALLE')) / 2) + 3 * (GW + GAP), sx = l1x + 1, sy = 5;
  const leaf = [[0, -1, '#2f6e2a'], [0, -2, '#2f6e2a'], [0, -3, '#3f8a34'], [-1, -3, '#6cbf48'], [-2, -4, '#8fd45a'], [-3, -4, '#2f6e2a'], [-1, -4, '#b8e878'], [-2, -5, '#2f6e2a'], [1, -4, '#6cbf48'], [2, -4, '#8fd45a'], [2, -5, '#b8e878'], [3, -5, '#2f6e2a'], [1, -5, '#2f6e2a'], [-1, -5, '#2f6e2a'], [3, -4, '#2f6e2a'], [-3, -3, '#2f6e2a'], [2, -3, '#2f6e2a']];
  for (const [dx, dy, col] of leaf) px(sx + dx, sy + dy, col);
  // florecita sobre la O de SERENO
  const ox2 = Math.floor((W - lw('SERENO')) / 2) + 5 * (GW + GAP) + GW, oy2 = 5 + GH + LG - 1;
  for (const [dx, dy, col] of [[0, -1, '#ff8ab8'], [-1, 0, '#ff8ab8'], [1, 0, '#ff8ab8'], [0, 1, '#ff8ab8'], [0, 0, '#ffe27a'], [-1, -1, '#4a2814'], [1, -1, '#4a2814'], [-1, 1, '#4a2814'], [1, 1, '#4a2814'], [0, -2, '#4a2814'], [-2, 0, '#4a2814'], [2, 0, '#4a2814'], [0, 2, '#4a2814']]) px(ox2 + dx, oy2 + dy, col);
  return c;
}

// Dial del día: arco de cielo con el sol o la luna recorriéndolo según la hora.
export function dayDial(min) {
  const W = 26, H = 15, c = cnv(W, H), g = c.getContext('2d'), R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  const h = min / 60, night = h < 6 || h >= 19;
  const sky = h < 6 ? ['#1c1e4a', '#2c2c62'] : h < 8 ? ['#f6a86a', '#ffd8a0'] : h < 16.5 ? ['#5ab4ec', '#a6dcf6'] : h < 19 ? ['#e8784a', '#ffc070'] : ['#1c1e4a', '#2c2c62'];
  const cx = 13, cy = 14, r = 11;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const d = Math.hypot(x + .5 - cx, y + .5 - cy); if (d <= r + 1.2 && y < 14) R(x, y, 1, 1, d > r ? '#4a2814' : y < 7 ? sky[0] : sky[1]); }
  R(0, 13, W, 2, '#4a2814'); R(2, 12, W - 4, 1, night ? '#2f5a3a' : '#5aa04a');
  if (night) for (const [sx, sy] of [[7, 4], [17, 3], [12, 2], [20, 7], [5, 8]]) R(sx, sy, 1, 1, '#fff6c8');
  // posición en el arco: de 6 a 19 el sol, de 19 a 6 la luna
  const k = night ? ((h < 6 ? h + 24 : h) - 19) / 11 : (h - 6) / 13, a = Math.PI * (1 - Math.min(1, Math.max(0, k)));
  const bx = Math.round(cx + Math.cos(a) * (r - 4)) , by = Math.round(cy - 1 - Math.sin(a) * (r - 4));
  if (night) { R(bx - 2, by - 2, 4, 4, '#fff6c8'); R(bx - 1, by - 3, 2, 1, '#fff6c8'); R(bx - 1, by + 2, 2, 1, '#fff6c8'); R(bx, by - 2, 2, 3, sky[0]); }
  else { R(bx - 1, by - 3, 2, 1, '#ffd25a'); R(bx - 1, by + 2, 2, 1, '#ffd25a'); R(bx - 3, by - 1, 1, 2, '#ffd25a'); R(bx + 2, by - 1, 1, 2, '#ffd25a'); R(bx - 2, by - 2, 4, 4, '#ffe27a'); R(bx - 1, by - 1, 2, 2, '#fff6c8'); R(bx - 2, by - 2, 1, 1, '#ffffff'); }
  return c;
}
