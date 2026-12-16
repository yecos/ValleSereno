import { canvas, disc, gradient, light, outline, poly, rect, rng, shade, tileFill } from "./paint.js";

const stoneBase = (g, x, w, y, rand, h = 12) => {
  rect(g, x, y, w, h, "#8a8c92");
  for (let px = x; px < x + w; px += 15) {
    const c = rand() > 0.5 ? "#a2a4aa" : "#92949a";
    rect(g, px + 1, y + 1, 13, h - 2, c);
    rect(g, px + 1, y + 1, 13, 2, light(c, 0.3));
    rect(g, px + 1, y + h - 3, 13, 2, shade(c, 0.3));
  }
};
const ground = (g, W, H, rand) => {
  for (let i = 0; i < 160; i++) rect(g, 2 + rand() * (W - 4), H - 14 + rand() * 12, 2, 3 + rand() * 4, ["#4a8a2e", "#6aa83a", "#3a7a28"][i % 3]);
};
const wallTex = (g, x, y, w, h, base, rand) => {
  gradient(g, x, y, w, h, light(base, 0.18), shade(base, 0.2), 8);
  for (let i = 0; i < w / 3; i++) rect(g, x + 2 + rand() * (w - 6), y + 4 + rand() * (h - 8), 2 + rand() * 4, 1 + rand() * 2, shade(base, 0.1 + rand() * 0.1));
  rect(g, x, y, 3, h, shade(base, 0.12));
  rect(g, x + w - 3, y, 3, h, shade(base, 0.3));
};
// Ventana de arco apuntado con vitral de colores.
const stained = (g, x, y, w, h, trim) => {
  rect(g, x - 3, y - 3, w + 6, h + 6, trim);
  rect(g, x, y, w, h, "#2d3550");
  const cols = ["#d8413a", "#3a7ad0", "#e8c040", "#4caf5a"];
  for (let r = 0; r < Math.floor(h / 8); r++)
    for (let c = 0; c < Math.floor(w / 6); c++) rect(g, x + 1 + c * 6, y + 1 + r * 8, 5, 7, cols[(r + c) % 4]);
  rect(g, x + w / 2 - 1, y, 2, h, trim);
  poly(g, [[x - 3, y - 3], [x + w / 2, y - 12], [x + w + 3, y - 3]], trim);
  poly(g, [[x, y - 1], [x + w / 2, y - 8], [x + w, y - 1]], cols[1]);
};

// Iglesia: nave con tejado de teja, torre central con campanario y aguja, portada en arco y vitrales.
export const buildChurch = ({ tiles = 6, seed = 3 }) => {
  const W = tiles * 48, H = 250;
  const [cv, g] = canvas(W, H);
  const rand = rng(seed);
  const wall = "#efe6d2", roofC = ["#4a5a7a", "#5a6e92", "#6c84aa", "#8098c0"], mid = W / 2;
  wallTex(g, 20, 130, W - 40, 62, wall, rand);
  // tejados de la nave (laterales)
  tileFill(g, [[8, 134], [34, 96], [mid - 38, 96], [mid - 38, 134]], { x0: 6, y0: 94, x1: mid - 36, y1: 136, colors: roofC, rand, tw: 14, th: 10 });
  tileFill(g, [[mid + 38, 134], [mid + 38, 96], [W - 34, 96], [W - 8, 134]], { x0: mid + 36, y0: 94, x1: W - 6, y1: 136, colors: roofC, rand, tw: 14, th: 10 });
  rect(g, 6, 132, mid - 42, 5, "#6a4220");
  rect(g, mid + 36, 132, mid - 42, 5, "#6a4220");
  rect(g, 6, 132, mid - 42, 1, "#c8905a");
  rect(g, mid + 36, 132, mid - 42, 1, "#c8905a");
  // torre
  wallTex(g, mid - 40, 56, 80, 76, light(wall, 0.05), rand);
  rect(g, mid - 40, 56, 80, 4, "#a8a8ae");
  for (let y = 62; y < 130; y += 12) for (let x = mid - 40 + ((y / 12) % 2) * 8; x < mid + 40; x += 16) rect(g, x, y, 14, 1, shade(wall, 0.2));
  // arcos del campanario con campana
  rect(g, mid - 22, 64, 44, 34, "#6a5a4a");
  rect(g, mid - 18, 68, 36, 30, "#22180f");
  disc(g, mid, 70, 18, "#22180f");
  poly(g, [[mid - 8, 78], [mid + 8, 78], [mid + 12, 94], [mid - 12, 94]], "#e0b030");
  rect(g, mid - 12, 92, 24, 3, "#f0d060");
  disc(g, mid, 96, 3, "#8a6a1a");
  rect(g, mid - 8, 78, 3, 14, "#f6e08a");
  // aguja con cruz
  poly(g, [[mid - 48, 58], [mid, 0 + 14], [mid + 48, 58]], "#3a4a6a");
  tileFill(g, [[mid - 46, 58], [mid, 16], [mid + 46, 58]], { x0: mid - 50, y0: 14, x1: mid + 50, y1: 60, colors: roofC, rand, tw: 12, th: 8 });
  rect(g, mid - 2, 0, 4, 18, "#e8c040");
  rect(g, mid - 6, 5, 12, 4, "#e8c040");
  rect(g, mid - 2, 0, 1, 18, "#fff4b0");
  rect(g, mid - 48, 56, 96, 4, "#4a3420");
  // contrafuertes
  for (const x of [20, W - 34, mid - 88, mid + 76]) {
    rect(g, x, 132, 14, 60, light(wall, 0.0));
    rect(g, x, 132, 3, 60, light(wall, 0.2));
    rect(g, x + 11, 132, 3, 60, shade(wall, 0.3));
    rect(g, x - 1, 130, 16, 5, "#a8a8ae");
  }
  // vitrales y rosetón
  for (const x of [mid - 112, mid - 70, mid + 58, mid + 100]) stained(g, x, 148, 14, 26, "#a8a8ae");
  rect(g, mid - 18, 108, 36, 20, "#a8a8ae");
  disc(g, mid, 118, 8, "#2d3550");
  for (const [dx, dy, c] of [[-4, -3, "#d8413a"], [4, -3, "#3a7ad0"], [-4, 4, "#e8c040"], [4, 4, "#4caf5a"], [0, 0, "#ffffff"]]) disc(g, mid + dx, 118 + dy, 3, c);
  // portada en arco
  rect(g, mid - 26, 150, 52, 42, "#8a8c92");
  disc(g, mid, 156, 24, "#8a8c92");
  rect(g, mid - 20, 156, 40, 36, "#4a2c18");
  disc(g, mid, 160, 18, "#6a3e22");
  rect(g, mid - 18, 160, 36, 32, "#6a3e22");
  for (const x of [mid - 12, mid - 6, mid + 6, mid + 12]) rect(g, x, 148, 1, 44, "#3a2010");
  rect(g, mid - 1, 148, 2, 44, "#2a1608");
  rect(g, mid - 18, 160, 36, 2, "#8a5a32");
  for (const x of [mid - 9, mid + 6]) disc(g, x, 178, 2, "#e8c040");
  // escalones
  for (let i = 0; i < 3; i++) {
    const w = 64 + i * 14;
    rect(g, mid - w / 2, 192 + i * 5, w, 6, "#b4b4b8");
    rect(g, mid - w / 2, 192 + i * 5, w, 2, "#d6d6da");
    rect(g, mid - w / 2, 196 + i * 5, w, 2, "#76767e");
  }
  stoneBase(g, 20, mid - 34 - 20, 192, rand, 10);
  stoneBase(g, mid + 34, W - 20 - mid - 34, 192, rand, 10);
  // flores
  for (let i = 0; i < 30; i++) disc(g, 10 + rand() * (W - 20), 214 + rand() * 8, 2, ["#ffffff", "#ff9ac0", "#ffd25a", "#c89af0"][i % 4]);
  ground(g, W, H, rand);
  return outline(cv);
};

// Ayuntamiento: edificio simétrico con pórtico de columnas, frontón con reloj, bandera y escalinata.
export const buildTownHall = ({ tiles = 6, seed = 5 }) => {
  const W = tiles * 48, H = 226;
  const [cv, g] = canvas(W, H);
  const rand = rng(seed);
  const wall = "#e8d8b8", mid = W / 2, roofC = ["#7a3a2a", "#94482e", "#ac5a38", "#c4724a"];
  wallTex(g, 14, 90, W - 28, 92, wall, rand);
  // franjas de ladrillo en esquinas
  for (const x of [14, W - 38]) for (let y = 92; y < 180; y += 8) rect(g, x, y, 24, 7, y % 16 ? "#d4c4a0" : "#c8b890");
  // tejado a cuatro aguas bajo el frontón
  tileFill(g, [[0, 94], [26, 52], [W - 26, 52], [W, 94]], { x0: 0, y0: 50, x1: W, y1: 96, colors: roofC, rand, tw: 15, th: 11 });
  rect(g, 0, 92, W, 5, "#5a3a20");
  rect(g, 0, 92, W, 1, "#c8905a");
  for (const x of [20, 56, W - 66, W - 30]) rect(g, x, 97, 9, 6, "#6a4220");
  // frontón central con reloj
  poly(g, [[mid - 66, 70], [mid, 20], [mid + 66, 70]], light(wall, 0.15));
  rect(g, mid - 66, 70, 132, 22, light(wall, 0.15));
  tileFill(g, [[mid - 70, 72], [mid, 16], [mid + 70, 72], [mid + 58, 72], [mid, 30], [mid - 58, 72]], { x0: mid - 72, y0: 14, x1: mid + 72, y1: 74, colors: roofC, rand, tw: 13, th: 9 });
  disc(g, mid, 58, 14, "#5a3a20");
  disc(g, mid, 58, 12, "#fff4d8");
  for (let a = 0; a < 12; a++) rect(g, mid + Math.cos((a * Math.PI) / 6) * 9, 58 + Math.sin((a * Math.PI) / 6) * 9, 1, 1, "#3a2412");
  rect(g, mid, 49, 1, 9, "#2a1a14");
  rect(g, mid, 58, 7, 1, "#2a1a14");
  // bandera
  rect(g, mid - 1, 0, 2, 24, "#5a3a20");
  poly(g, [[mid + 1, 2], [mid + 22, 6], [mid + 1, 12]], "#e8414a");
  poly(g, [[mid + 1, 2], [mid + 22, 6], [mid + 1, 7]], "#ff7a7a");
  // ventanas con dintel
  const win = (x, y) => {
    rect(g, x - 3, y - 6, 30, 6, "#b4a484");
    rect(g, x - 3, y - 3, 30, 46, "#f4ecd8");
    rect(g, x, y, 24, 40, "#2d3550");
    rect(g, x, y, 24, 6, "#5a6a8a");
    rect(g, x + 11, y, 2, 40, "#f4ecd8");
    rect(g, x, y + 19, 24, 2, "#f4ecd8");
    rect(g, x - 4, y + 40, 32, 4, "#a8a8ae");
  };
  for (const x of [34, 76, W - 58, W - 100]) win(x, 106);
  // pórtico de columnas
  rect(g, mid - 68, 84, 136, 8, "#f4ecd8");
  rect(g, mid - 68, 84, 136, 2, "#ffffff");
  rect(g, mid - 62, 98, 124, 84, shade(wall, 0.18));
  for (const x of [mid - 64, mid - 32, mid + 24, mid + 56]) {
    rect(g, x, 92, 10, 90, "#f6f0e2");
    rect(g, x, 92, 3, 90, "#ffffff");
    rect(g, x + 7, 92, 3, 90, "#c8bea8");
    rect(g, x - 3, 90, 16, 5, "#f6f0e2");
    rect(g, x - 3, 178, 16, 5, "#f6f0e2");
  }
  // puerta doble
  rect(g, mid - 24, 118, 48, 64, "#3a2412");
  for (const k of [0, 1]) {
    gradient(g, mid - 22 + k * 22, 121, 20, 61, "#8a5a32", "#5a3a1c", 5);
    rect(g, mid - 18 + k * 22, 126, 12, 18, "#2d3550");
    rect(g, mid - 18 + k * 22, 126, 12, 3, "#5a6a8a");
    disc(g, mid - 4 + k * 8, 154, 2, "#e8c040");
  }
  rect(g, mid - 28, 112, 56, 6, "#f4ecd8");
  // escalinata
  for (let i = 0; i < 4; i++) {
    const w = 120 + i * 16;
    rect(g, mid - w / 2, 182 + i * 5, w, 6, "#b4b4b8");
    rect(g, mid - w / 2, 182 + i * 5, w, 2, "#d6d6da");
    rect(g, mid - w / 2, 186 + i * 5, w, 2, "#76767e");
  }
  stoneBase(g, 14, mid - 70 - 14, 182, rand, 10);
  stoneBase(g, mid + 70, W - 14 - mid - 70, 182, rand, 10);
  // setos y farolas
  for (const x of [28, W - 62]) {
    for (let i = 0; i < 14; i++) disc(g, x + rand() * 34, 196 + rand() * 8, 5, ["#3f8a3a", "#4caf3c", "#2e7a30"][i % 3]);
    for (let i = 0; i < 5; i++) disc(g, x + rand() * 34, 196 + rand() * 8, 2, "#ff9ac0");
  }
  ground(g, W, H, rand);
  return outline(cv);
};
