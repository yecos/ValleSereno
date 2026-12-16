import { canvas, disc, ell, light, outline, poly, rect, rng, shade } from "./paint.js";

const mirror = (cv) => {
  const [m, g] = canvas(cv.width, cv.height);
  g.translate(cv.width, 0);
  g.scale(-1, 1);
  g.drawImage(cv, 0, 0);
  return m;
};
const pair = (draw) => {
  const right = [0, 1].map((f) => draw(f));
  return { right, left: right.map(mirror) };
};

// Vaca (66x51 = 22x17 lógicos), mirando a la derecha.
const cow = (f) => {
  const [cv, g] = canvas(66, 51);
  const r = rng(7);
  const white = "#f6f1e8", spot = "#7a4a30", pink = "#f0a8a0";
  const leg = (x, up, front) => {
    rect(g, x, 34, 7, 11 - up, shade(white, 0.12));
    rect(g, x, 34, 2, 11 - up, white);
    rect(g, x + 5, 34, 2, 11 - up, shade(white, 0.3));
    rect(g, x - 1, 43 - up, 9, 5, "#5a3a28");
    rect(g, x - 1, 43 - up, 9, 1, "#8a6a4a");
  };
  const l = f ? 3 : 0;
  leg(46, l, true);
  leg(12, l ? 0 : 3, false);
  // cola con mechón
  rect(g, 5, 14, 3, 20, shade(white, 0.2));
  ell(g, 6, 36, 4, 5, "#6a4228");
  // cuerpo
  ell(g, 29, 24, 24, 13, white);
  ell(g, 29, 31, 22, 6, shade(white, 0.12));
  ell(g, 22, 17, 9, 4, light(white, 0.2));
  // manchas
  ell(g, 20, 20, 7, 6, spot);
  ell(g, 38, 28, 6, 5, spot);
  ell(g, 30, 14, 5, 3, spot);
  ell(g, 44, 18, 4, 4, spot);
  for (let i = 0; i < 6; i++) rect(g, 10 + r() * 38, 16 + r() * 18, 2, 1, shade(white, 0.1));
  // ubre
  ell(g, 24, 37, 6, 3, pink);
  rect(g, 20, 39, 2, 3, shade(pink, 0.15));
  rect(g, 26, 39, 2, 3, shade(pink, 0.15));
  // cabeza
  ell(g, 54, 19, 9, 9, white);
  ell(g, 59, 24, 7, 6, pink);
  rect(g, 58, 25, 2, 2, shade(pink, 0.4));
  rect(g, 62, 25, 2, 2, shade(pink, 0.4));
  ell(g, 52, 13, 5, 3, spot);
  rect(g, 53, 15, 3, 4, "#2a1a14");
  rect(g, 53, 15, 1, 2, "#ffffff");
  // cuernos y oreja
  poly(g, [[47, 11], [45, 5], [50, 9]], "#f0dca0");
  poly(g, [[58, 11], [60, 5], [55, 9]], "#f0dca0");
  ell(g, 45, 17, 4, 3, spot);
  ell(g, 45, 18, 2, 1, pink);
  // collar con cencerro
  rect(g, 46, 24, 4, 12, "#b03a2a");
  disc(g, 48, 38, 3, "#e8c040");
  rect(g, 47, 36, 1, 4, "#fff4b0");
  return outline(cv);
};

// Oveja lanuda (57x48 = 19x16) y esquilada.
const sheep = (shorn) => (f) => {
  const [cv, g] = canvas(57, 48);
  const r = rng(11);
  const wool = "#f6f0e6", skin = "#e8c8a0", dark = "#5a4a40";
  const leg = (x, up) => {
    rect(g, x, 34, 5, 10 - up, skin);
    rect(g, x, 34, 1, 10 - up, light(skin, 0.3));
    rect(g, x - 1, 42 - up, 7, 4, dark);
  };
  const l = f ? 3 : 0;
  leg(40, l);
  leg(14, l ? 0 : 3);
  leg(46, l ? 0 : 3);
  leg(20, l);
  if (shorn) {
    ell(g, 27, 28, 17, 9, "#f0d8b8");
    ell(g, 27, 33, 16, 5, shade("#f0d8b8", 0.12));
    ell(g, 21, 24, 6, 3, light("#f0d8b8", 0.3));
    for (let i = 0; i < 6; i++) disc(g, 14 + r() * 26, 24 + r() * 10, 2, "#f6ecd8");
  } else {
    // vellón: círculos solapados con luz arriba
    const blobs = [];
    for (let i = 0; i < 26; i++) blobs.push([10 + (i % 7) * 6 + r() * 3, 16 + Math.floor(i / 7) * 7 + r() * 3, 6 + r() * 3]);
    for (const [x, y, rad] of blobs) disc(g, x, y + 2, rad, shade(wool, 0.16));
    for (const [x, y, rad] of blobs) disc(g, x, y, rad, wool);
    for (const [x, y, rad] of blobs) if (y < 24) disc(g, x - 1, y - 2, Math.floor(rad / 2), light(wool, 0.5));
    ell(g, 27, 34, 17, 3, shade(wool, 0.2));
  }
  // cola
  disc(g, 8, 24, 4, shorn ? "#f0d8b8" : wool);
  // cabeza
  ell(g, 46, 23, 8, 8, skin);
  ell(g, 50, 27, 6, 5, light(skin, 0.1));
  ell(g, 44, 19, 5, 3, light(skin, 0.3));
  rect(g, 49, 22, 3, 4, "#2a1a14");
  rect(g, 49, 22, 1, 2, "#ffffff");
  rect(g, 53, 29, 3, 2, "#c87a6a");
  ell(g, 41, 24, 4, 3, "#e8a090");
  ell(g, 41, 23, 3, 2, shade(skin, 0.15));
  if (!shorn) {
    disc(g, 45, 14, 6, wool);
    disc(g, 41, 16, 4, shade(wool, 0.05));
  }
  return outline(cv);
};

// Perro (48x39 = 16x13) en marcha y sentado (42x42 = 14x14).
const dogWalk = (f) => {
  const [cv, g] = canvas(48, 39);
  const fur = "#b87a3c", belly = "#e8c490";
  const leg = (x, up) => {
    rect(g, x, 26, 5, 9 - up, fur);
    rect(g, x, 26, 1, 9 - up, light(fur, 0.25));
    rect(g, x - 1, 33 - up, 7, 3, belly);
  };
  const l = f ? 3 : 0;
  leg(34, l);
  leg(8, l ? 0 : 3);
  leg(14, l);
  leg(28, l ? 0 : 3);
  // cola
  poly(g, [[4, 14], [9, 18], [7, 24], [2, 10]], fur);
  ell(g, 3, 11, 2, 3, light(fur, 0.3));
  ell(g, 19, 22, 16, 8, fur);
  ell(g, 19, 27, 14, 4, belly);
  ell(g, 16, 17, 7, 3, light(fur, 0.25));
  // cabeza con hocico
  ell(g, 38, 16, 8, 8, fur);
  ell(g, 44, 20, 5, 4, belly);
  rect(g, 47, 17, 3, 3, "#2a1a14");
  rect(g, 40, 14, 3, 4, "#2a1a14");
  rect(g, 40, 14, 1, 2, "#ffffff");
  ell(g, 33, 17, 3, 6, shade(fur, 0.3));
  poly(g, [[34, 9], [38, 4], [40, 10]], shade(fur, 0.25));
  rect(g, 33, 26, 8, 3, "#c83a30");
  disc(g, 37, 30, 2, "#f0c040");
  return outline(cv);
};
const dogSit = () => {
  const [cv, g] = canvas(42, 42);
  const fur = "#b87a3c", belly = "#e8c490";
  ell(g, 15, 32, 10, 8, fur);
  rect(g, 22, 24, 10, 16, fur);
  rect(g, 22, 24, 2, 16, light(fur, 0.25));
  rect(g, 28, 34, 10, 4, belly);
  rect(g, 20, 36, 5, 3, belly);
  poly(g, [[6, 34], [3, 30], [10, 38]], fur);
  ell(g, 28, 17, 8, 8, fur);
  ell(g, 34, 21, 5, 4, belly);
  rect(g, 37, 18, 3, 3, "#2a1a14");
  rect(g, 30, 14, 3, 4, "#2a1a14");
  rect(g, 30, 14, 1, 2, "#ffffff");
  ell(g, 23, 19, 3, 6, shade(fur, 0.3));
  poly(g, [[24, 10], [28, 5], [30, 11]], shade(fur, 0.25));
  rect(g, 23, 25, 8, 3, "#c83a30");
  return outline(cv);
};

// Caballo castaño (84x69 = 28x23 lógicos) con silla y manta, mirando a la derecha.
const horse = (f) => {
  const [cv, g] = canvas(84, 69);
  const coat = "#a8602e", dark = "#3a2218", sock = "#f4ecd8";
  const leg = (x, up, far) => {
    const c = far ? shade(coat, 0.22) : coat;
    rect(g, x, 44, 8, 18 - up, c);
    rect(g, x, 44, 2, 18 - up, light(c, 0.2));
    rect(g, x + 6, 44, 2, 18 - up, shade(c, 0.3));
    rect(g, x, 56 - up, 8, 5, sock);
    rect(g, x - 1, 61 - up, 10, 5, dark);
    rect(g, x - 1, 61 - up, 10, 1, "#6a4a38");
  };
  const l = f ? 4 : 0;
  leg(48, l, true);
  leg(24, l ? 0 : 4, true);
  // cola
  poly(g, [[16, 26], [8, 34], [3, 56], [9, 58], [12, 40], [20, 32]], dark);
  poly(g, [[8, 34], [3, 56], [5, 50]], light(dark, 0.3));
  // cuerpo y cuello
  ell(g, 38, 34, 25, 14, coat);
  ell(g, 38, 42, 23, 7, shade(coat, 0.18));
  ell(g, 30, 25, 12, 4, light(coat, 0.25));
  poly(g, [[50, 30], [60, 8], [73, 12], [68, 36]], coat);
  poly(g, [[60, 12], [66, 12], [60, 32], [54, 32]], shade(coat, 0.0));
  // crin
  poly(g, [[51, 28], [58, 6], [63, 7], [56, 32]], dark);
  // cabeza
  ell(g, 72, 18, 9, 7, coat);
  ell(g, 78, 26, 6, 6, light(coat, 0.12));
  rect(g, 70, 13, 4, 14, sock);
  rect(g, 74, 27, 3, 2, dark);
  rect(g, 69, 15, 3, 4, "#1a1a1a");
  rect(g, 69, 15, 1, 2, "#ffffff");
  poly(g, [[62, 8], [65, 0], [69, 8]], coat);
  poly(g, [[64, 7], [65, 3], [67, 7]], "#d8a090");
  // manta y silla
  rect(g, 31, 22, 20, 10, "#b83a30");
  rect(g, 31, 22, 20, 2, "#e86a5a");
  rect(g, 31, 30, 20, 2, "#8a2a22");
  rect(g, 34, 16, 14, 8, "#6a4220");
  rect(g, 34, 16, 14, 2, "#a8743c");
  rect(g, 46, 20, 3, 14, "#4a2c14");
  rect(g, 47, 32, 3, 8, "#4a2c14");
  disc(g, 48, 41, 2, "#d8d8dc");
  // patas cercanas
  leg(55, l ? 0 : 4, false);
  leg(17, l, false);
  // brida
  rect(g, 68, 14, 10, 2, "#4a2c14");
  rect(g, 76, 18, 2, 10, "#4a2c14");
  return outline(cv);
};

export const buildAnimals = () => {
  const dog = pair(dogWalk);
  const sit = dogSit();
  return {
    animals: { vaca: pair(cow), oveja: pair(sheep(false)), ovejaP: pair(sheep(true)) },
    dog: { right: dog.right, left: dog.left, sit, sitL: mirror(sit) },
    horse: pair(horse),
  };
};
