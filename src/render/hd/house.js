import { canvas, disc, gradient, light, mix, outline, poly, rect, rng, shade, tileFill } from "./paint.js";

// Casita rural de campo (80x77 lógicos, dibujada a 3x). Todos los colores salen de las opciones.
export const buildCottage = ({ seed = 1, roof, shutters, flowers, wall = "#f1e2bf", wood = "#8a5a32", door = null, flip = false, pots = [["#9a5ad0", "#b07ae0", "#c89af0"], ["#f0c030", "#ffd84a", "#e8a820"]] }) => {
  const W = 240, H = 232;
  const [cv, g] = canvas(W, H);
  const rand = rng(seed);

  // Muro principal con degradado, manchas de enlucido y base de piedra.
  gradient(g, 30, 112, 180, 92, light(wall, 0.2), shade(wall, 0.18), 8);
  for (let i = 0; i < 70; i++) rect(g, 32 + rand() * 174, 116 + rand() * 80, 2 + rand() * 4, 1 + rand() * 2, shade(wall, 0.1 + rand() * 0.1));
  rect(g, 30, 112, 3, 92, shade(wall, 0.12));
  rect(g, 207, 112, 3, 92, shade(wall, 0.3));
  rect(g, 28, 196, 184, 14, "#8a8c92");
  for (let x = 28; x < 212; x += 15) {
    const c = rand() > 0.5 ? "#a2a4aa" : "#92949a";
    rect(g, x + 1, 197, 13, 12, c);
    rect(g, x + 1, 197, 13, 2, light(c, 0.3));
    rect(g, x + 1, 207, 13, 2, shade(c, 0.3));
  }

  // Hastial central (muro bajo el frontón) con ventana.
  poly(g, [[84, 84], [120, 42], [156, 84], [156, 114], [84, 114]], light(wall, 0.12));
  rect(g, 84, 84, 72, 30, light(wall, 0.12));
  rect(g, 154, 84, 2, 30, shade(wall, 0.2));
  rect(g, 84, 98, 72, 4, wood);
  rect(g, 84, 98, 72, 1, light(wood, 0.35));
  rect(g, 84, 102, 72, 2, shade(wood, 0.4));
  for (const x of [96, 142]) rect(g, x, 82, 4, 16, wood);
  for (let i = 0; i < 12; i++) rect(g, 100 + i, 98 - i, 3, 3, wood), rect(g, 140 - i, 98 - i, 3, 3, wood);
  for (let i = 0; i < 40; i++) rect(g, 86 + rand() * 66, 104 + rand() * 8, 3, 1, shade(wall, 0.18));

  // Alas del tejado.
  tileFill(g, [[10, 114], [30, 52], [98, 52], [98, 114]], { x0: 8, y0: 50, x1: 100, y1: 116, colors: roof, rand });
  tileFill(g, [[142, 114], [142, 52], [210, 52], [230, 114]], { x0: 140, y0: 50, x1: 232, y1: 116, colors: roof, rand });
  rect(g, 8, 112, 92, 5, wood);
  rect(g, 140, 112, 92, 5, wood);
  rect(g, 8, 112, 92, 1, light(wood, 0.35));
  rect(g, 8, 116, 92, 2, shade(wood, 0.5));
  rect(g, 140, 116, 92, 2, shade(wood, 0.5));
  for (const x of [20, 56, 92, 150, 186, 222]) rect(g, x, 117, 9, 7, shade(wood, 0.25));

  // Frontón central: dos vertientes de teja y vigas de madera.
  tileFill(g, [[66, 88], [120, 16], [174, 88], [158, 90], [120, 34], [82, 90]], { x0: 64, y0: 14, x1: 176, y1: 92, colors: roof, rand, tw: 15, th: 11 });
  for (const s of [-1, 1]) {
    for (let i = 0; i < 44; i++) rect(g, 120 + s * (i * 1.2 + 1) - 2, 36 + i * 1.12, 4, 4, i % 2 ? wood : light(wood, 0.2));
    rect(g, 120 + s * 38 - 4, 80, 8, 34, wood);
    rect(g, 120 + s * 38 - 4, 80, 2, 34, light(wood, 0.3));
  }
  rect(g, 116, 30, 8, 12, shade(wood, 0.15));

  // Chimenea de ladrillo con humo apagado (el humo lo emite la escena).
  rect(g, 162, 30, 26, 44, "#b4442e");
  for (let y = 32; y < 72; y += 6) {
    rect(g, 162, y, 26, 1, shade("#b4442e", 0.5));
    for (let x = 162 + ((y / 6) % 2) * 6; x < 188; x += 12) rect(g, x, y, 1, 6, shade("#b4442e", 0.5));
  }
  rect(g, 162, 30, 3, 44, light("#b4442e", 0.3));
  rect(g, 185, 30, 3, 44, shade("#b4442e", 0.35));
  rect(g, 158, 24, 34, 8, "#a6a6a8");
  rect(g, 158, 24, 34, 2, "#cfcfd2");
  rect(g, 162, 26, 26, 4, "#2b1c18");

  // Ventana del hastial con persianas y jardinera.
  const win = (x, y, w, h, sh, glass = "#2b2f46") => {
    rect(g, x - 3, y - 3, w + 6, h + 6, wood);
    rect(g, x, y, w, h, glass);
    rect(g, x + 2, y + 2, w - 4, 4, "#5a6a8a");
    rect(g, x + w / 2 - 1, y, 2, h, wood);
    rect(g, x, y + h / 2 - 1, w, 2, wood);
    for (const sx of [x - 15, x + w + 3]) {
      rect(g, sx, y - 3, 12, h + 6, sh);
      rect(g, sx, y - 3, 2, h + 6, light(sh, 0.3));
      rect(g, sx + 10, y - 3, 2, h + 6, shade(sh, 0.3));
      for (let k = 6; k < h; k += 7) rect(g, sx + 2, y + k, 8, 1, shade(sh, 0.3));
    }
  };
  const box = (x, y, w) => {
    rect(g, x, y, w, 9, shade(wood, 0.1));
    rect(g, x, y, w, 2, light(wood, 0.25));
    for (let i = 0; i < w; i += 4) {
      const c = flowers[Math.floor(rand() * flowers.length)];
      disc(g, x + 3 + i, y - 4 - rand() * 4, 3, c);
      disc(g, x + 3 + i, y - 5, 1, "#ffe27a");
      rect(g, x + 2 + i, y - 1, 3, 2, "#3f8f3c");
    }
  };
  win(106, 56, 28, 24, shutters);
  box(103, 76, 34);
  win(50, 132, 36, 28, shutters, "#3b3150");
  win(158, 132, 36, 28, shutters, "#3b3150");
  box(48, 158, 40);
  box(156, 158, 40);
  for (const x of [54, 162]) {
    rect(g, x, 136, 6, 24, "#f6efe6");
    rect(g, x + 28, 136, 6, 24, "#f6efe6");
  }

  // Marquesina sobre la puerta.
  tileFill(g, [[84, 112], [156, 112], [162, 136], [78, 136]], { x0: 76, y0: 110, x1: 164, y1: 138, colors: roof, rand, tw: 14, th: 10 });
  rect(g, 78, 136, 84, 4, wood);
  rect(g, 78, 136, 84, 1, light(wood, 0.35));
  rect(g, 88, 138, 6, 50, wood);
  rect(g, 146, 138, 6, 50, wood);

  // Puerta de madera con cristal y pomo.
  rect(g, 103, 138, 34, 50, shade(wood, 0.2));
  gradient(g, 106, 141, 28, 47, light(door || wood, 0.15), shade(door || wood, 0.15), 5);
  for (const x of [112, 119, 126]) rect(g, x, 141, 1, 47, shade(wood, 0.35));
  rect(g, 110, 146, 20, 18, "#2b2f46");
  rect(g, 110, 146, 20, 3, "#5a6a8a");
  rect(g, 119, 146, 2, 18, wood);
  rect(g, 110, 154, 20, 2, wood);
  disc(g, 128, 170, 2, "#e8c040");

  // Farol colgante.
  rect(g, 154, 140, 2, 10, "#4a3a2a");
  rect(g, 150, 150, 10, 12, "#3a2a1c");
  rect(g, 152, 152, 6, 8, "#ffd25a");
  rect(g, 153, 153, 3, 4, "#fff4b0");

  // Escalones de piedra.
  for (let i = 0; i < 3; i++) {
    const w = 38 + i * 10, x = 120 - w / 2, y = 188 + i * 7;
    rect(g, x, y, w, 7, "#a8a8ac");
    rect(g, x, y, w, 2, "#d2d2d6");
    rect(g, x, y + 5, w, 2, "#76767e");
  }

  // Macetas con flores junto a la puerta.
  const pot = (x, colors) => {
    rect(g, x, 178, 20, 16, "#b8553a");
    rect(g, x - 2, 177, 24, 4, "#d06a48");
    rect(g, x + 2, 190, 16, 4, "#8e3e2a");
    rect(g, x + 2, 180, 3, 10, light("#b8553a", 0.25));
    for (let k = 0; k < 9; k++) disc(g, x + 2 + rand() * 18, 166 + rand() * 10, 4, colors[k % colors.length]);
    for (let k = 0; k < 6; k++) disc(g, x + 2 + rand() * 18, 168 + rand() * 8, 2, light(colors[0], 0.4));
    for (let k = 0; k < 4; k++) rect(g, x + rand() * 18, 174 + rand() * 4, 4, 3, "#3f8f3c");
  };
  pot(76, pots[0]);
  pot(144, pots[1]);

  // Barril, caja y leñera.
  rect(g, 34, 184, 26, 26, "#7a4a24");
  rect(g, 34, 184, 26, 3, "#a8703a");
  rect(g, 34, 192, 26, 3, "#5a5a62");
  rect(g, 34, 202, 26, 3, "#5a5a62");
  rect(g, 34, 184, 3, 26, "#a8703a");
  rect(g, 57, 184, 3, 26, "#4a2c14");
  rect(g, 62, 196, 22, 16, "#b07a3c");
  rect(g, 62, 196, 22, 2, "#d8a458");
  rect(g, 62, 196, 22, 16, "rgba(0,0,0,0)");
  for (let k = 0; k < 16; k++) rect(g, 62 + k * 1.3, 196 + k * 0.9, 2, 2, "#8a5a28");
  rect(g, 176, 186, 32, 24, "#3a2412");
  tileFill(g, [[172, 188], [212, 188], [208, 178], [176, 178]], { x0: 170, y0: 176, x1: 214, y1: 190, colors: roof, rand, tw: 10, th: 7 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    disc(g, 182 + c * 7, 198 + r * 5 - (r % 2), 3, "#c88a4a");
    disc(g, 182 + c * 7, 198 + r * 5 - (r % 2), 1, "#e8b878");
  }

  // Hiedra en la esquina y vegetación al pie.
  for (let i = 0; i < 46; i++) {
    const x = 28 + rand() * 18 + Math.sin(i / 3) * 4, y = 118 + i * 1.6;
    disc(g, x, y, 3, ["#4a8a2e", "#6aa83a", "#8cc050"][i % 3]);
  }
  for (let i = 0; i < 160; i++) {
    const x = 14 + rand() * 212, y = 205 + rand() * 12;
    rect(g, x, y, 2, 3 + rand() * 4, ["#4a8a2e", "#6aa83a", "#3a7a28"][i % 3]);
  }
  for (const x of [22, 36, 196, 214]) disc(g, x, 210 + rand() * 4, 2, "#ffffff"), disc(g, x, 210, 1, "#ffe27a");

  if (flip) {
    const [fc, fg] = canvas(W, H);
    fg.translate(W, 0);
    fg.scale(-1, 1);
    fg.drawImage(cv, 0, 0);
    return outline(fc);
  }
  return outline(cv);
};
