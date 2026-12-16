import { canvas, disc, gradient, light, outline, poly, rect, rng, shade, tileFill } from "./paint.js";

// Tablones verticales con vetas, luz a la izquierda y sombra a la derecha de cada tabla.
const planks = (g, x, y, w, h, base, rand, tw = 8) => {
  for (let px = x; px < x + w; px += tw) {
    const c = rand() > 0.5 ? base : shade(base, 0.08);
    rect(g, px, y, Math.min(tw, x + w - px), h, c);
    rect(g, px, y, 1, h, light(c, 0.25));
    rect(g, px + tw - 2, y, 2, h, shade(c, 0.3));
    for (let k = 0; k < 3; k++) rect(g, px + 2 + rand() * (tw - 5), y + rand() * h, 1, 3 + rand() * 6, shade(c, 0.22));
  }
};
const ground = (g, W, H, rand) => {
  for (let i = 0; i < 140; i++) rect(g, 2 + rand() * (W - 4), H - 14 + rand() * 12, 2, 3 + rand() * 4, ["#4a8a2e", "#6aa83a", "#3a7a28"][i % 3]);
};
const stoneBase = (g, x, w, y, rand) => {
  rect(g, x, y, w, 12, "#8a8c92");
  for (let px = x; px < x + w; px += 15) {
    const c = rand() > 0.5 ? "#a2a4aa" : "#92949a";
    rect(g, px + 1, y + 1, 13, 10, c);
    rect(g, px + 1, y + 1, 13, 2, light(c, 0.3));
    rect(g, px + 1, y + 9, 13, 2, shade(c, 0.3));
  }
};
const doorX = (g, x, y, w, h, wood, trim) => {
  rect(g, x - 3, y - 3, w + 6, h + 3, trim);
  planks(g, x, y, w, h, wood, () => 0.4, 7);
  rect(g, x + w / 2 - 1, y, 2, h, shade(wood, 0.45));
  for (let i = 0; i < 3; i++) {
    const my = y + 4 + i * ((h - 10) / 2);
    for (let k = 0; k < 2; k++) {
      const hw = w / 2 - 3, hx = x + 1 + k * (w / 2);
      for (let s = 0; s < hw; s++) rect(g, hx + s, my + (k ? hw - s : s) * 0.25, 2, 2, trim);
    }
  }
  rect(g, x - 3, y - 3, w + 6, 2, light(trim, 0.3));
};

// Establo / granero rojo con tejado a dos aguas, portón con aspas y ventana de pajar.
export const buildBarn = ({ tiles = 4, seed = 1, wall = "#b8402e", roof = ["#4a4a58", "#5e5e70", "#72728a", "#868aa0"], trim = "#f4ecd8", hay = true }) => {
  const W = tiles * 48, H = 200;
  const [cv, g] = canvas(W, H);
  const rand = rng(seed);
  planks(g, 8, 66, W - 16, 112, wall, rand, 9);
  rect(g, 8, 66, 3, 112, shade(wall, 0.1));
  rect(g, W - 11, 66, 3, 112, shade(wall, 0.4));
  // frontón de madera y tejado con vertientes
  poly(g, [[8, 66], [W / 2, 18], [W - 8, 66]], wall);
  planks(g, W / 2 - 30, 40, 60, 26, shade(wall, 0.05), rand, 9);
  tileFill(g, [[0, 70], [W / 2, 10], [W, 70], [W - 14, 70], [W / 2, 26], [14, 70]], { x0: 0, y0: 8, x1: W, y1: 72, colors: roof, rand, tw: 14, th: 10 });
  rect(g, 0, 68, 16, 4, trim);
  rect(g, W - 16, 68, 16, 4, trim);
  // ventana del pajar
  rect(g, W / 2 - 14, 38, 28, 26, trim);
  rect(g, W / 2 - 11, 41, 22, 20, "#2a1a14");
  if (hay) {
    rect(g, W / 2 - 11, 52, 22, 9, "#e8c050");
    for (let i = 0; i < 22; i += 3) rect(g, W / 2 - 11 + i, 49 + (i % 2) * 3, 2, 6, "#f4d878");
  }
  rect(g, W / 2 - 14, 38, 28, 2, light(trim, 0.2));
  rect(g, W / 2 - 1, 41, 2, 20, trim);
  // portón central con aspas
  const dw = 62;
  doorX(g, W / 2 - dw / 2, 108, dw, 70, shade(wall, 0.05), trim);
  // ventanitas laterales
  for (const x of [26, W - 50]) {
    rect(g, x - 2, 96, 28, 24, trim);
    rect(g, x, 98, 24, 20, "#2d3550");
    rect(g, x, 98, 24, 5, "#5a6a8a");
    rect(g, x + 11, 98, 2, 20, trim);
  }
  // listón blanco inferior y base de piedra
  rect(g, 8, 70, W - 16, 3, trim);
  stoneBase(g, 8, W - 16, 176, rand);
  // heno y cubo
  if (hay) for (let i = 0; i < 40; i++) rect(g, W - 46 + rand() * 36, 168 + rand() * 12, 8, 2, ["#e8c050", "#f4d878", "#c8a030"][i % 3]);
  rect(g, 18, 164, 16, 14, "#8a8c96");
  rect(g, 18, 164, 16, 3, "#b4b6c0");
  rect(g, 18, 170, 16, 2, "#5a5c66");
  ground(g, W, H, rand);
  return outline(cv);
};

// Ganadería: cobertizo largo de tablas con tejado verde, rótulo con cabeza de vaca y valla.
export const buildRanch = ({ tiles = 5, seed = 3 }) => {
  const W = tiles * 48, H = 190;
  const [cv, g] = canvas(W, H);
  const rand = rng(seed);
  const wood = "#a8743c";
  planks(g, 8, 72, W - 16, 100, wood, rand, 10);
  rect(g, 8, 72, 3, 100, light(wood, 0.2));
  rect(g, W - 11, 72, 3, 100, shade(wood, 0.4));
  tileFill(g, [[0, 74], [16, 18], [W - 16, 18], [W, 74]], { x0: 0, y0: 16, x1: W, y1: 76, colors: ["#3a6a3a", "#4a823e", "#5e9a4c", "#72b05e"], rand, tw: 15, th: 11 });
  rect(g, 0, 72, W, 6, "#6a4220");
  rect(g, 0, 72, W, 1, "#c8905a");
  // rótulo: cabeza de vaca
  const bx = W / 2 - 32;
  rect(g, bx, 80, 64, 26, "#5a3418");
  rect(g, bx + 2, 82, 60, 22, "#f4ecd8");
  rect(g, bx + 2, 82, 60, 2, "#ffffff");
  disc(g, W / 2, 95, 8, "#f6f2ea");
  rect(g, W / 2 - 13, 86, 6, 6, "#f6f2ea");
  rect(g, W / 2 + 7, 86, 6, 6, "#f6f2ea");
  rect(g, W / 2 - 14, 84, 4, 4, "#e8c060");
  rect(g, W / 2 + 10, 84, 4, 4, "#e8c060");
  rect(g, W / 2 - 6, 92, 5, 6, "#6a4a3a");
  rect(g, W / 2 - 4, 99, 8, 5, "#ffb0b0");
  rect(g, W / 2 - 5, 93, 2, 2, "#2a1a14");
  rect(g, W / 2 + 3, 93, 2, 2, "#2a1a14");
  // puertas dobles de establo (mitad superior abierta)
  for (const cx of [W / 4, (3 * W) / 4]) {
    rect(g, cx - 22, 112, 44, 60, "#5a3418");
    rect(g, cx - 19, 115, 38, 28, "#2a1a14");
    rect(g, cx - 19, 144, 38, 28, shade(wood, 0.1));
    for (let k = 0; k < 38; k += 8) rect(g, cx - 19 + k, 144, 1, 28, shade(wood, 0.4));
    rect(g, cx - 19, 144, 38, 3, light(wood, 0.3));
    disc(g, cx, 126, 7, "#6a4a3a");
    rect(g, cx - 4, 130, 8, 6, "#d09a7a");
  }
  rect(g, W / 2 - 4, 112, 8, 60, "#6a4220");
  stoneBase(g, 8, W - 16, 172, rand);
  // valla delantera
  for (const x of [20, 64, W - 76, W - 32]) {
    rect(g, x, 164, 5, 22, "#7a4a24");
    rect(g, x, 164, 5, 2, "#c8905a");
  }
  rect(g, 20, 168, 48, 4, "#9a6230");
  rect(g, W - 76, 168, 48, 4, "#9a6230");
  ground(g, W, H, rand);
  return outline(cv);
};

// Herrería: muros de piedra, tejado de pizarra, chimenea grande, fragua encendida y yunque.
export const buildSmithy = ({ tiles = 4, seed = 5 }) => {
  const W = tiles * 48, H = 196;
  const [cv, g] = canvas(W, H);
  const rand = rng(seed);
  // muro de piedra
  rect(g, 8, 72, W - 16, 104, "#8a8c92");
  for (let y = 72; y < 176; y += 12)
    for (let x = 8 - ((y / 12) % 2) * 9; x < W - 8; x += 18) {
      const c = ["#a0a2a8", "#92949a", "#7e8088", "#aaacb2"][Math.floor(rand() * 4)];
      const xx = Math.max(x + 1, 8), ww = Math.min(x + 17, W - 8) - xx;
      if (ww > 0) {
        rect(g, xx, y + 1, ww, 10, c);
        rect(g, xx, y + 1, ww, 2, light(c, 0.3));
        rect(g, xx, y + 9, ww, 2, shade(c, 0.3));
      }
    }
  rect(g, W - 11, 72, 3, 104, shade("#8a8c92", 0.4));
  // tejado de pizarra
  tileFill(g, [[0, 76], [18, 22], [W - 18, 22], [W, 76]], { x0: 0, y0: 20, x1: W, y1: 78, colors: ["#3a3e4c", "#4a4e60", "#5a5e72", "#6a6e84"], rand, tw: 13, th: 10 });
  rect(g, 0, 74, W, 5, "#5a3a20");
  rect(g, 0, 74, W, 1, "#9a6a40");
  // chimenea
  rect(g, W - 64, 4, 30, 54, "#7a7c84");
  for (let y = 6; y < 56; y += 8) rect(g, W - 64, y, 30, 1, "#5a5c64");
  rect(g, W - 64, 4, 4, 54, "#9a9ca4");
  rect(g, W - 38, 4, 4, 54, "#5a5c64");
  rect(g, W - 68, -0 + 0, 38, 6, "#a4a6ae");
  // abertura de la fragua
  rect(g, W / 2 - 40, 104, 80, 72, "#4a3a2a");
  rect(g, W / 2 - 36, 108, 72, 68, "#1e1612");
  rect(g, W / 2 - 40, 100, 80, 6, "#5a3a20");
  // brasas y resplandor
  const fx = W / 2 - 4, fy = 150;
  gradient(g, fx - 22, fy - 4, 44, 26, "#ffb040", "#e04a1a", 5);
  rect(g, fx - 16, fy - 10, 32, 8, "#ffd66a");
  rect(g, fx - 8, fy - 16, 16, 8, "#fff2a8");
  rect(g, fx - 24, fy + 18, 48, 8, "#3a2a22");
  // yunque
  rect(g, fx + 24, 150, 28, 8, "#5a5e6a");
  rect(g, fx + 20, 152, 8, 4, "#5a5e6a");
  rect(g, fx + 24, 150, 28, 2, "#9aa0b0");
  rect(g, fx + 32, 158, 12, 12, "#4a4e5a");
  rect(g, fx + 28, 168, 20, 6, "#6a4a2a");
  // herramientas colgadas
  for (const [x, c] of [[20, "#b4b8c4"], [34, "#8a5a32"]]) {
    rect(g, x, 112, 3, 34, c);
    rect(g, x - 6, 112, 15, 6, "#7a7e8a");
  }
  rect(g, 14, 108, 34, 2, "#3a2412");
  // barril de agua y carbón
  rect(g, W - 50, 142, 30, 36, "#6a4220");
  rect(g, W - 50, 142, 30, 4, "#8a5a32");
  rect(g, W - 50, 152, 30, 3, "#3a3e4a");
  rect(g, W - 50, 166, 30, 3, "#3a3e4a");
  rect(g, W - 50, 142, 3, 36, "#9a6a40");
  rect(g, W - 50, 142, 30, 5, "#2a5a8a");
  rect(g, 16, 158, 26, 18, "#22222a");
  for (let i = 0; i < 12; i++) disc(g, 20 + rand() * 18, 160 + rand() * 12, 3, ["#2e2e38", "#3a3a46", "#1a1a22"][i % 3]);
  rect(g, 8, 176, W - 16, 4, "#6a6c74");
  ground(g, W, H, rand);
  return outline(cv);
};

// Gallinero: casita de tablas con rampa, nidales, paja y tejado de teja.
export const buildCoop = ({ tiles = 4, seed = 7 }) => {
  const W = tiles * 48, H = 160;
  const [cv, g] = canvas(W, H);
  const rand = rng(seed);
  const wood = "#c8903c";
  planks(g, 24, 62, W - 48, 70, wood, rand, 9);
  rect(g, 24, 62, 3, 70, light(wood, 0.3));
  rect(g, W - 27, 62, 3, 70, shade(wood, 0.4));
  tileFill(g, [[10, 66], [28, 20], [W - 28, 20], [W - 10, 66]], { x0: 8, y0: 18, x1: W - 8, y1: 68, colors: ["#a8331f", "#c4452a", "#d85a30", "#e8793a"], rand, tw: 13, th: 10 });
  rect(g, 8, 64, W - 16, 5, "#6a4220");
  rect(g, 8, 64, W - 16, 1, "#c8905a");
  // ventana redonda y puerta con rampa
  disc(g, 52, 88, 10, "#5a3418");
  disc(g, 52, 88, 8, "#2d3550");
  rect(g, 44, 87, 16, 2, "#5a3418");
  rect(g, 51, 80, 2, 16, "#5a3418");
  rect(g, W / 2 + 10, 86, 34, 46, "#5a3418");
  rect(g, W / 2 + 13, 89, 28, 43, "#2a1a14");
  poly(g, [[W / 2 + 13, 132], [W / 2 + 41, 132], [W / 2 + 58, 148], [W / 2 - 4, 148]], "#a8743c");
  for (let k = 0; k < 6; k++) rect(g, W / 2 - 2 + k * 9, 136 + k * 0.5, 2, 10, "#6a4220");
  // nidales con paja a un costado
  rect(g, W - 24, 96, 22, 40, "#8a5a32");
  for (const y of [98, 116]) {
    rect(g, W - 22, y, 18, 14, "#2a1a14");
    rect(g, W - 22, y + 8, 18, 6, "#e8c050");
    for (let i = 0; i < 18; i += 3) rect(g, W - 22 + i, y + 6 + (i % 2) * 2, 2, 4, "#f4d878");
  }
  rect(g, W - 26, 94, 26, 3, "#c8905a");
  // base, comedero y huevos
  rect(g, 24, 132, W - 48, 6, "#6a4220");
  rect(g, 24, 132, W - 48, 1, "#a8743c");
  rect(g, 26, 140, 22, 8, "#7a4a24");
  rect(g, 26, 140, 22, 2, "#b0743c");
  for (const x of [30, 36, 42]) disc(g, x, 140, 3, "#e8c050");
  disc(g, W - 50, 146, 3, "#fff4e0");
  disc(g, W - 44, 147, 3, "#f4e0c0");
  ground(g, W, H, rand);
  return outline(cv);
};
