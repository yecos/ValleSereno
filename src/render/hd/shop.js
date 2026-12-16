import { canvas, disc, gradient, light, mix, outline, poly, rect, rng, shade, tileFill } from "./paint.js";

// Emblemas para el cartel (se dibujan centrados en cx, cy; ~16x14 px HD).
const EMBLEMS = {
  basket: (g, x, y) => {
    rect(g, x - 9, y - 2, 18, 9, "#c8903c");
    rect(g, x - 9, y - 2, 18, 2, "#e8b45a");
    for (let i = -8; i < 9; i += 4) rect(g, x + i, y, 1, 7, "#8a5a24");
    rect(g, x - 7, y - 8, 2, 7, "#8a5a24");
    rect(g, x + 5, y - 8, 2, 7, "#8a5a24");
    rect(g, x - 7, y - 9, 14, 2, "#8a5a24");
    disc(g, x - 4, y - 3, 3, "#e8414a");
    disc(g, x + 3, y - 3, 3, "#7cc04a");
  },
  mug: (g, x, y) => {
    rect(g, x - 7, y - 7, 13, 14, "#f0c040");
    rect(g, x - 7, y - 7, 13, 4, "#fff4d8");
    rect(g, x - 7, y - 7, 2, 14, "#ffe27a");
    rect(g, x + 4, y - 7, 2, 14, "#c8902a");
    rect(g, x + 6, y - 4, 4, 2, "#c8902a");
    rect(g, x + 8, y - 4, 2, 8, "#c8902a");
    rect(g, x + 6, y + 3, 4, 2, "#c8902a");
  },
  saw: (g, x, y) => {
    rect(g, x - 10, y - 3, 20, 6, "#cfd2d8");
    rect(g, x - 10, y - 3, 20, 2, "#f0f2f6");
    for (let i = -9; i < 10; i += 3) poly(g, [[x + i, y + 3], [x + i + 1.5, y + 7], [x + i + 3, y + 3]], "#8a8e96");
    rect(g, x + 10, y - 5, 4, 10, "#8a5a32");
  },
  cross: (g, x, y) => {
    rect(g, x - 3, y - 9, 6, 18, "#e8414a");
    rect(g, x - 9, y - 3, 18, 6, "#e8414a");
    rect(g, x - 3, y - 9, 6, 2, "#ff8a8a");
    rect(g, x - 9, y - 3, 18, 2, "#ff8a8a");
  },
  book: (g, x, y) => {
    rect(g, x - 10, y - 7, 10, 14, "#3a7aa8");
    rect(g, x, y - 7, 10, 14, "#5a9ad0");
    rect(g, x - 10, y - 7, 10, 2, "#7ab4e0");
    rect(g, x, y - 7, 10, 2, "#9ad0f0");
    rect(g, x - 1, y - 7, 2, 14, "#26567a");
    for (let i = 0; i < 3; i++) rect(g, x + 2, y - 3 + i * 4, 6, 1, "#e8f2fa");
  },
};

// Comercio del pueblo: tejado de teja, cartel con emblema, toldo a rayas, escaparate y puerta.
export const buildShop = ({ tiles = 5, seed = 1, wall, roof, awning, door, emblem, board = "#7a4a24", wood = "#8a5a32", crates = true }) => {
  const W = tiles * 48, H = 192;
  const [cv, g] = canvas(W, H);
  const rand = rng(seed);
  const m = 6;

  // Muro
  gradient(g, m, 70, W - m * 2, 98, light(wall, 0.18), shade(wall, 0.2), 8);
  for (let i = 0; i < 60; i++) rect(g, m + 2 + rand() * (W - 16), 74 + rand() * 88, 2 + rand() * 4, 1 + rand() * 2, shade(wall, 0.1 + rand() * 0.1));
  rect(g, m, 70, 3, 98, shade(wall, 0.12));
  rect(g, W - m - 3, 70, 3, 98, shade(wall, 0.3));

  // Tejado (trapecio) con alero de madera.
  tileFill(g, [[0, 64], [14, 12], [W - 14, 12], [W, 64]], { x0: 0, y0: 10, x1: W, y1: 66, colors: roof, rand, tw: 15, th: 11 });
  rect(g, 8, 8, W - 16, 6, shade(roof[0], 0.15));
  rect(g, 8, 8, W - 16, 2, light(roof[2], 0.3));
  rect(g, 0, 62, W, 6, wood);
  rect(g, 0, 62, W, 1, light(wood, 0.35));
  rect(g, 0, 67, W, 2, shade(wood, 0.5));

  // Cartel
  const bw = 62, bx = Math.round(W / 2 - bw / 2);
  rect(g, bx + 8, 69, 3, 6, "#3a2412");
  rect(g, bx + bw - 11, 69, 3, 6, "#3a2412");
  rect(g, bx, 74, bw, 24, shade(board, 0.15));
  rect(g, bx + 2, 76, bw - 4, 20, board);
  rect(g, bx + 2, 76, bw - 4, 2, light(board, 0.3));
  rect(g, bx + 2, 94, bw - 4, 2, shade(board, 0.35));
  EMBLEMS[emblem](g, W / 2, 86);

  // Escaparates y puerta
  const win = (x, w) => {
    rect(g, x - 3, 106, w + 6, 42, wood);
    rect(g, x, 109, w, 36, "#2d3550");
    rect(g, x, 109, w, 8, "#5a6a8a");
    rect(g, x + 2, 112, 8, 2, "#8aa0c0");
    rect(g, x, 134, w, 11, shade(wood, 0.1));
    rect(g, x, 134, w, 2, light(wood, 0.25));
    rect(g, x + w / 2 - 1, 109, 2, 25, wood);
    for (let k = 0; k < Math.floor(w / 12); k++) disc(g, x + 6 + k * 12, 130, 4, ["#e8414a", "#f0c030", "#7cc04a"][k % 3]);
  };
  win(m + 18, 44);
  win(W - m - 62, 44);
  const dx = Math.round(W / 2 - 17);
  rect(g, dx - 4, 112, 42, 56, shade(wood, 0.15));
  gradient(g, dx, 116, 34, 52, light(door, 0.15), shade(door, 0.2), 5);
  for (const x of [dx + 8, dx + 16, dx + 24]) rect(g, x, 116, 1, 52, shade(door, 0.4));
  rect(g, dx + 6, 122, 22, 16, "#2d3550");
  rect(g, dx + 6, 122, 22, 3, "#5a6a8a");
  rect(g, dx + 16, 122, 2, 16, wood);
  disc(g, dx + 29, 148, 2, "#e8c040");

  // Toldo a rayas con festón
  for (let x = m + 6; x < W - m - 6; x += 12) {
    const c = awning[Math.floor((x - m) / 12) % 2];
    rect(g, x, 98, 12, 9, c);
    rect(g, x, 98, 12, 2, light(c, 0.3));
    rect(g, x + 1, 107, 10, 3, c);
    rect(g, x + 3, 110, 6, 2, shade(c, 0.1));
    rect(g, x + 10, 99, 2, 11, shade(c, 0.2));
  }
  rect(g, m + 4, 96, W - m * 2 - 8, 3, "#3a2412");

  // Base de piedra y escalón
  rect(g, m, 168, W - m * 2, 12, "#8a8c92");
  for (let x = m; x < W - m; x += 15) {
    const c = rand() > 0.5 ? "#a2a4aa" : "#92949a";
    rect(g, x + 1, 169, 13, 10, c);
    rect(g, x + 1, 169, 13, 2, light(c, 0.3));
    rect(g, x + 1, 177, 13, 2, shade(c, 0.3));
  }
  rect(g, dx - 8, 176, 50, 6, "#b4b4b8");
  rect(g, dx - 8, 176, 50, 2, "#d6d6da");
  if (crates) {
    rect(g, m + 2, 160, 18, 20, "#b07a3c");
    rect(g, m + 2, 160, 18, 2, "#d8a458");
    for (let k = 0; k < 9; k++) rect(g, m + 3 + k * 1.8, 162 + k * 1.6, 2, 2, "#8a5a28");
    disc(g, W - m - 14, 170, 8, "#c8903c");
    rect(g, W - m - 22, 166, 16, 2, "#e8b45a");
  }
  for (let i = 0; i < 120; i++) rect(g, 2 + rand() * (W - 4), 178 + rand() * 12, 2, 3 + rand() * 4, ["#4a8a2e", "#6aa83a", "#3a7a28"][i % 3]);

  return outline(cv);
};
