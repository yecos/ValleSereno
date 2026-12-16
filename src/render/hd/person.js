import { canvas, ell, light, outline, poly, rect, shade } from "./paint.js";

// Persona chibi en HD: lienzo 54x81 (18x27 lógicos). Misma API de "look" que los PNJ del juego.
const W = 54, H = 81;

const legs = (g, v, f, side) => {
  const lift = f === 1 ? 3 : f === 3 ? 3 : 0;
  const pants = v.bottom, shoe = v.shoes;
  const leg = (x, w, up) => {
    const top = 60, bot = 76 - up;
    rect(g, x, top, w, bot - top, pants);
    rect(g, x, top, 2, bot - top, light(pants, 0.18));
    rect(g, x + w - 2, top, 2, bot - top, shade(pants, 0.28));
    rect(g, x - 1, bot, w + 3, 5, shoe);
    rect(g, x - 1, bot, w + 3, 2, light(shoe, 0.25));
    rect(g, x - 1, bot + 4, w + 3, 1, shade(shoe, 0.45));
  };
  if (side) {
    const sw = f === 1 ? 5 : f === 3 ? -5 : 0;
    leg(22 - sw, 9, 0);
    leg(25 + sw, 9, 0);
  } else {
    leg(17, 9, f === 1 ? lift : 0);
    leg(28, 9, f === 3 ? lift : 0);
  }
};

const torso = (g, v, side, back) => {
  const c = v.top, st = v.topStyle;
  const x0 = side ? 18 : 14, w = side ? 20 : 26;
  const bodyCol = st === "dress" ? v.top : st === "overall" ? shade(v.top, 0) : c;
  // cuerpo base
  for (let y = 0; y < 24; y++) rect(g, x0 + (y < 2 ? 2 : 0), 40 + y, w - (y < 2 ? 4 : 0), 1, y > 15 ? shade(bodyCol, 0.12 + y * 0.004) : bodyCol);
  rect(g, x0, 42, 2, 20, light(bodyCol, 0.2));
  rect(g, x0 + w - 3, 42, 3, 20, shade(bodyCol, 0.28));
  if (st === "overall") {
    const shirt = "#f2ead8";
    if (!back && !side) {
      rect(g, 19, 41, 16, 8, shirt);
      rect(g, 17, 48, 20, 15, v.top);
      rect(g, 17, 48, 2, 15, light(v.top, 0.2));
      rect(g, 35, 48, 2, 15, shade(v.top, 0.3));
      rect(g, 17, 41, 4, 8, v.top);
      rect(g, 33, 41, 4, 8, v.top);
      rect(g, 19, 49, 3, 3, "#ffd25a");
      rect(g, 32, 49, 3, 3, "#ffd25a");
      rect(g, 22, 56, 10, 5, shade(v.top, 0.22));
    } else {
      rect(g, x0, 48, w, 15, v.top);
      rect(g, x0 + (side ? 4 : 5), 41, 3, 8, v.top);
      rect(g, x0 + w - (side ? 7 : 8), 41, 3, 8, v.top);
    }
  } else if (st === "apron") {
    if (!back) {
      rect(g, side ? 25 : 18, 46, side ? 13 : 18, 18, "#f4efe2");
      rect(g, side ? 25 : 18, 46, 2, 18, "#ffffff");
      rect(g, side ? 36 : 34, 46, 2, 18, "#d8d0bc");
      rect(g, side ? 26 : 21, 56, side ? 9 : 12, 5, "#e0d8c4");
      rect(g, side ? 25 : 18, 61, side ? 13 : 18, 3, "#d4ccb8");
    } else rect(g, x0 + 8, 52, 10, 3, "#f4efe2");
  } else if (st === "coat") {
    rect(g, x0, 40, w, 24, c);
    rect(g, x0 + 2, 42, 2, 20, light(c, 0.15));
    if (!back && !side) {
      rect(g, 22, 40, 10, 22, "#ecebe6");
      rect(g, 26, 42, 3, 18, v.tie || "#a82a1c");
      poly(g, [[22, 40], [27, 48], [22, 52]], shade(c, 0.1));
      poly(g, [[32, 40], [27, 48], [32, 52]], shade(c, 0.1));
      for (const y of [52, 57]) rect(g, 25, y, 3, 3, "#e8c040");
    }
  } else if (st === "robe") {
    rect(g, x0, 40, w, 30, c);
    if (!back) rect(g, side ? 28 : 22, 40, 10, 24, "#f4f0e8");
    rect(g, x0, 56, w, 4, shade(c, 0.35));
    rect(g, x0, 56, w, 1, light(c, 0.3));
  } else if (st === "dress") {
    // falda acampanada hasta cubrir la parte alta de las piernas
    poly(g, [[x0 - 1, 56], [x0 + w + 1, 56], [x0 + w + 5, 68], [x0 - 5, 68]], v.top);
    rect(g, x0 - 5, 66, w + 10, 2, shade(v.top, 0.2));
    rect(g, x0, 56, 2, 11, light(v.top, 0.22));
    rect(g, x0 + w - 3, 56, 3, 11, shade(v.top, 0.28));
    rect(g, x0, 55, w, 3, shade(v.top, 0.35));
    if (!back && !side) rect(g, 22, 40, 10, 3, light(v.top, 0.3));
  } else {
    // camisa: cuello y botones
    if (!back && !side) {
      rect(g, 22, 40, 10, 3, light(c, 0.35));
      rect(g, 26, 43, 2, 18, shade(c, 0.3));
      for (const y of [46, 52, 58]) rect(g, 25, y, 3, 2, light(c, 0.5));
    }
    rect(g, x0, 61, w, 3, shade(c, 0.4));
  }
  // cuello
  if (!back) rect(g, side ? 27 : 23, 37, side ? 7 : 8, 5, shade(v.skin, 0.12));
};

const arms = (g, v, f, side) => {
  const sleeve = v.topStyle === "robe" ? shade(v.top, 0.1) : v.top;
  const sw = f === 1 ? -3 : f === 3 ? 3 : 0;
  const arm = (x, dy) => {
    rect(g, x, 43 + dy, 7, 14, sleeve);
    rect(g, x, 43 + dy, 2, 14, light(sleeve, 0.2));
    rect(g, x + 5, 43 + dy, 2, 14, shade(sleeve, 0.3));
    rect(g, x, 55 + dy, 7, 3, shade(sleeve, 0.2));
    rect(g, x, 58 + dy, 7, 5, v.skin);
    rect(g, x, 58 + dy, 2, 5, light(v.skin, 0.2));
    rect(g, x + 5, 59 + dy, 2, 4, shade(v.skin, 0.2));
  };
  if (side) arm(24 - sw * 2, 0);
  else {
    arm(8, sw);
    arm(39, -sw);
  }
};

const hairBack = (g, v, view) => {
  const h = v.hair, st = v.hairStyle;
  if (st === "long") {
    rect(g, 11, 20, 32, 34, h);
    ell(g, 27, 20, 16, 12, h);
    rect(g, 11, 48, 32, 6, shade(h, 0.2));
  }
  if (st === "pony" && view === "up") rect(g, 21, 30, 12, 24, shade(h, 0.1));
};

const head = (g, v, view) => {
  const sk = v.skin, hair = v.hair, st = v.hairStyle || "short", hat = v.hat;
  const cx = view === "side" ? 30 : 27;
  if (view === "up") {
    ell(g, 27, 24, 15, 13, hair);
    ell(g, 27, 18, 15, 9, light(hair, 0.12));
    rect(g, 17, 30, 20, 6, shade(hair, 0.1));
    if (st === "bald") ell(g, 27, 24, 15, 13, sk);
    if (st === "bun") ell(g, 27, 8, 7, 6, light(hair, 0.1));
    if (st === "pony") rect(g, 33, 26, 7, 22, shade(hair, 0.1));
    return;
  }
  // cabeza
  ell(g, cx, 26, view === "side" ? 13 : 15, 14, sk);
  ell(g, cx - 5, 21, 5, 4, light(sk, 0.22));
  rect(g, cx - 13, 33, 26, 4, shade(sk, 0.1));
  // orejas
  if (view === "down") {
    ell(g, 12, 27, 3, 4, shade(sk, 0.08));
    ell(g, 42, 27, 3, 4, shade(sk, 0.08));
  } else ell(g, cx - 3, 28, 3, 4, shade(sk, 0.14));
  // pelo
  if (st !== "bald") {
    const rx = view === "side" ? 15 : 16;
    ell(g, view === "side" ? cx - 2 : cx, 19, rx, 12, hair);
    if (view === "down") {
      ell(g, 27, 28, 12, 10, sk);
      ell(g, 22, 22, 5, 3, light(sk, 0.2));
    } else {
      ell(g, cx + 4, 29, 10, 9, sk);
      ell(g, cx + 2, 22, 4, 3, light(sk, 0.2));
      rect(g, cx - 14, 20, 8, 16, hair);
    }
    // flequillo
    if (view === "down") for (let i = 0; i < 5; i++) poly(g, [[15 + i * 6, 15], [21 + i * 6, 15], [18 + i * 6 + (i % 2 ? 1 : -1), 21 + (i % 2) * 2]], hair);
    rect(g, cx - 14, 10, 28, 2, light(hair, 0.28));
    ell(g, cx - 6, 11, 5, 2, light(hair, 0.4));
    if (st === "curly") for (let i = 0; i < 7; i++) ell(g, 14 + i * 4.3, 12 + (i % 2) * 3, 5, 5, i % 2 ? light(hair, 0.12) : hair);
    if (st === "spiky") for (let i = 0; i < 5; i++) poly(g, [[14 + i * 7, 14], [18 + i * 7, 2 + (i % 2) * 3], [22 + i * 7, 14]], hair);
    if (st === "bun") {
      ell(g, cx, 7, 7, 6, hair);
      ell(g, cx - 2, 5, 3, 2, light(hair, 0.3));
    }
    if (st === "pony" && view === "side") rect(g, cx - 18, 18, 7, 20, shade(hair, 0.05));
    if (st === "pony" && view === "down") ell(g, 44, 22, 4, 5, hair);
  }
  // cara
  const ex = view === "side" ? [cx + 4] : [20, 33];
  for (const x of ex) {
    rect(g, x - 1, 26, 5, 7, "#2a1a14");
    rect(g, x, 27, 2, 3, "#ffffff");
    rect(g, x - 1, 32, 5, 1, "#4a2a20");
  }
  if (view === "down") {
    rect(g, 17, 22, 8, 2, shade(hair, 0.15));
    rect(g, 30, 22, 8, 2, shade(hair, 0.15));
    rect(g, 24, 33, 6, 2, shade(sk, 0.18));
    rect(g, 25, 37, 4, 1, "#a8402e");
    ell(g, 16, 35, 3, 2, shade(sk, -0.0) === sk ? "#f0a090" : "#f0a090");
    ell(g, 38, 35, 3, 2, "#f0a090");
  } else {
    rect(g, cx + 10, 31, 4, 4, shade(sk, 0.12));
    rect(g, cx + 6, 38, 5, 1, "#a8402e");
    ell(g, cx + 3, 35, 3, 2, "#f0a090");
    rect(g, cx + 1, 21, 8, 2, shade(hair, 0.15));
  }
  if (v.beard) {
    const bc = v.hair === "#c8c0b8" ? "#d8d4cc" : shade(hair, 0.0);
    if (view === "down") {
      ell(g, 27, 38, 11, 6, bc);
      rect(g, 17, 32, 4, 6, bc);
      rect(g, 34, 32, 4, 6, bc);
      rect(g, 22, 34, 10, 2, shade(bc, 0.15));
      rect(g, 25, 37, 4, 1, "#a8402e");
    } else {
      ell(g, cx + 5, 38, 8, 5, bc);
      rect(g, cx + 6, 34, 6, 3, bc);
    }
  }
  if (v.glasses) {
    const gl = "#3a2a20";
    if (view === "down") {
      for (const x of [17, 30]) {
        rect(g, x, 24, 9, 9, gl);
        rect(g, x + 1, 25, 7, 7, "rgba(190,220,240,0.5)");
      }
      rect(g, 26, 27, 2, 2, gl);
    } else {
      rect(g, cx + 1, 24, 9, 9, gl);
      rect(g, cx + 2, 25, 7, 7, "rgba(190,220,240,0.5)");
    }
  }
  // sombrero
  const hc = v.hatColor || "#e8892e";
  if (hat === "farmer" || hat === "straw") {
    const col = hat === "straw" ? "#e8c060" : hc;
    ell(g, cx, 15, 22, 5, shade(col, 0.2));
    ell(g, cx, 13, 22, 5, col);
    ell(g, cx, 9, 13, 9, col);
    rect(g, cx - 14, 13, 28, 3, hat === "straw" ? "#c8402e" : shade(col, 0.35));
    ell(g, cx - 5, 5, 5, 3, light(col, 0.35));
    for (let i = -20; i < 20; i += 4) rect(g, cx + i, 12, 2, 1, shade(col, 0.2));
  } else if (hat === "cap") {
    ell(g, cx, 12, 15, 9, hc);
    rect(g, cx - 15, 14, 30, 3, shade(hc, 0.25));
    ell(g, cx - 5, 7, 5, 3, light(hc, 0.3));
    rect(g, view === "side" ? cx + 4 : cx - 14, 15, view === "side" ? 14 : 28, 4, shade(hc, 0.2));
    rect(g, view === "side" ? cx + 4 : cx - 14, 15, view === "side" ? 14 : 28, 1, light(hc, 0.25));
  } else if (hat === "bandana") {
    rect(g, cx - 15, 12, 30, 7, hc);
    rect(g, cx - 15, 12, 30, 2, light(hc, 0.3));
    rect(g, cx - 15, 17, 30, 2, shade(hc, 0.25));
    for (let i = 0; i < 6; i++) rect(g, cx - 12 + i * 5, 14, 2, 2, light(hc, 0.55));
    if (view === "side") poly(g, [[cx - 15, 14], [cx - 24, 18], [cx - 15, 20]], shade(hc, 0.15));
  } else if (hat === "beret") {
    ell(g, cx - 2, 10, 17, 7, hc);
    ell(g, cx - 6, 7, 6, 3, light(hc, 0.3));
    rect(g, cx - 14, 14, 28, 3, shade(hc, 0.3));
    rect(g, cx + 12, 4, 3, 5, shade(hc, 0.3));
  }
};

const frame = (v, view, f) => {
  const [cv, g] = canvas(W, H);
  const bob = f === 1 || f === 3 ? 1 : 0;
  g.translate(0, -bob);
  const side = view === "side", back = view === "up";
  hairBack(g, v, view);
  legs(g, v, f, side);
  torso(g, v, side, back);
  if (view !== "up" || true) arms(g, v, f, side);
  head(g, v, view);
  return outline(cv);
};

const mirror = (cv) => {
  const [m, g] = canvas(cv.width, cv.height);
  g.translate(cv.width, 0);
  g.scale(-1, 1);
  g.drawImage(cv, 0, 0);
  return m;
};

export const buildPerson = (look) => {
  const v = { ...look };
  const out = {};
  for (const view of ["down", "up", "side"]) out[view] = [0, 1, 2, 3].map((f) => frame(v, view, f));
  out.right = out.side;
  out.left = out.side.map(mirror);
  return out;
};
