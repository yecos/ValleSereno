// Logo de la pantalla de título y reloj/dial del HUD.
// Extraído de main.js sin cambios de lógica; nombres aún minificados.
import { S } from './character.js';
import { spriteLib } from './sprites.js';

const { cnv: rs } = spriteLib,
  ec = {
    V: ["11..11", "11..11", "11..11", "11..11", "11..11", ".1111.", ".1111.", "..11.."],
    A: [".1111.", "111111", "11..11", "11..11", "111111", "111111", "11..11", "11..11"],
    L: ["11....", "11....", "11....", "11....", "11....", "11....", "111111", "111111"],
    E: ["111111", "111111", "11....", "11111.", "11111.", "11....", "111111", "111111"],
    S: [".11111", "111111", "11....", "11111.", ".11111", "....11", "111111", "11111."],
    R: ["11111.", "111111", "11..11", "11..11", "11111.", "11.11.", "11..11", "11..11"],
    N: ["11..11", "111.11", "111111", "111111", "11.111", "11..11", "11..11", "11..11"],
    O: [".1111.", "111111", "11..11", "11..11", "11..11", "11..11", "111111", ".1111."],
  };
function oc() {
  const l = ["VALLE", "SERENO"],
    d = (w) => w.length * 6 + (w.length - 1) * 1,
    x = Math.max(...l.map(d)) + 8,
    Z = l.length * 8 + 3 + 10,
    G = [];
  for (let w = 0; w < Z; w++) G.push(new Array(x).fill(0));
  l.forEach((w, P) => {
    const aa = Math.floor((x - d(w)) / 2),
      na = 5 + P * 11;
    [...w].forEach((ha, g) =>
      ec[ha].forEach((i, y) =>
        [...i].forEach((f, p) => {
          f === "1" && (G[na + y][aa + g * 7 + p] = P + 1);
        }),
      ),
    );
  });
  const R = rs(x, Z),
    va = R.getContext("2d"),
    z = (w, P, aa) => {
      ((va.fillStyle = aa), va.fillRect(w, P, 1, 1));
    },
    I = (w, P) => P >= 0 && P < Z && w >= 0 && w < x && G[P][w];
  for (let w = 0; w < Z; w++)
    for (let P = 0; P < x; P++)
      !I(P, w) && (I(P - 1, w - 2) || I(P, w - 2) || I(P - 1, w - 1)) && z(P, w, "#24120a");
  for (let w = 0; w < Z; w++)
    for (let P = 0; P < x; P++)
      if (!I(P, w)) {
        let aa = 0;
        for (let na = -1; na <= 1; na++) for (let ha = -1; ha <= 1; ha++) I(P + ha, w + na) && aa++;
        aa && z(P, w, "#4a2814");
      }
  const U = [
      "#fff8e0",
      "#fff0bc",
      "#ffe08a",
      "#ffd25a",
      "#f6b844",
      "#ec9a34",
      "#d8782a",
      "#b85a22",
    ],
    ta = ["#f4ffe0", "#dcf7a8", "#b8e878", "#8fd45a", "#6cbf48", "#52a83c", "#3f8a34", "#2f6e2a"];
  l.forEach((w, P) => {
    const aa = 5 + P * 11;
    for (let na = 0; na < 8; na++)
      for (let ha = 0; ha < x; ha++) G[aa + na][ha] && z(ha, aa + na, (P ? ta : U)[na]);
  });
  for (let w = 0; w < Z; w++)
    for (let P = 0; P < x; P++)
      I(P, w) &&
        (!I(P, w - 1) && !I(P - 1, w)
          ? z(P, w, "#ffffff")
          : !I(P + 1, w) && !I(P, w + 1) && z(P, w, G[w][P] === 1 ? "#9a4a1c" : "#24561f"));
  const ya = Math.floor((x - d("VALLE")) / 2) + 3 * 7,
    Sa = ya + 1,
    F = 5,
    h = [
      [0, -1, "#2f6e2a"],
      [0, -2, "#2f6e2a"],
      [0, -3, "#3f8a34"],
      [-1, -3, "#6cbf48"],
      [-2, -4, "#8fd45a"],
      [-3, -4, "#2f6e2a"],
      [-1, -4, "#b8e878"],
      [-2, -5, "#2f6e2a"],
      [1, -4, "#6cbf48"],
      [2, -4, "#8fd45a"],
      [2, -5, "#b8e878"],
      [3, -5, "#2f6e2a"],
      [1, -5, "#2f6e2a"],
      [-1, -5, "#2f6e2a"],
      [3, -4, "#2f6e2a"],
      [-3, -3, "#2f6e2a"],
      [2, -3, "#2f6e2a"],
    ];
  for (const [w, P, aa] of h) z(Sa + w, F + P, aa);
  const b = Math.floor((x - d("SERENO")) / 2) + 5 * 7 + 6,
    v = 15;
  for (const [w, P, aa] of [
    [0, -1, "#ff8ab8"],
    [-1, 0, "#ff8ab8"],
    [1, 0, "#ff8ab8"],
    [0, 1, "#ff8ab8"],
    [0, 0, "#ffe27a"],
    [-1, -1, "#4a2814"],
    [1, -1, "#4a2814"],
    [-1, 1, "#4a2814"],
    [1, 1, "#4a2814"],
    [0, -2, "#4a2814"],
    [-2, 0, "#4a2814"],
    [2, 0, "#4a2814"],
    [0, 2, "#4a2814"],
  ])
    z(b + w, v + P, aa);
  return R;
}
function tc(l) {
  const M = rs(26, 15),
    k = M.getContext("2d"),
    d = (Sa, F, h, b, v) => {
      ((k.fillStyle = v), k.fillRect(Sa, F, h, b));
    },
    x = l / 60,
    Z = x < 6 || x >= 19,
    G =
      x < 6
        ? ["#1c1e4a", "#2c2c62"]
        : x < 8
          ? ["#f6a86a", "#ffd8a0"]
          : x < 16.5
            ? ["#5ab4ec", "#a6dcf6"]
            : x < 19
              ? ["#e8784a", "#ffc070"]
              : ["#1c1e4a", "#2c2c62"],
    R = 13,
    va = 14,
    z = 11;
  for (let Sa = 0; Sa < 15; Sa++)
    for (let F = 0; F < 26; F++) {
      const h = Math.hypot(F + 0.5 - R, Sa + 0.5 - va);
      h <= z + 1.2 && Sa < 14 && d(F, Sa, 1, 1, h > z ? "#4a2814" : Sa < 7 ? G[0] : G[1]);
    }
  if ((d(0, 13, 26, 2, "#4a2814"), d(2, 12, 22, 1, Z ? "#2f5a3a" : "#5aa04a"), Z))
    for (const [Sa, F] of [
      [7, 4],
      [17, 3],
      [12, 2],
      [20, 7],
      [5, 8],
    ])
      d(Sa, F, 1, 1, "#fff6c8");
  const I = Z ? ((x < 6 ? x + 24 : x) - 19) / 11 : (x - 6) / 13,
    U = Math.PI * (1 - Math.min(1, Math.max(0, I))),
    ta = Math.round(R + Math.cos(U) * (z - 4)),
    ya = Math.round(va - 1 - Math.sin(U) * (z - 4));
  return (
    Z
      ? (d(ta - 2, ya - 2, 4, 4, "#fff6c8"),
        d(ta - 1, ya - 3, 2, 1, "#fff6c8"),
        d(ta - 1, ya + 2, 2, 1, "#fff6c8"),
        d(ta, ya - 2, 2, 3, G[0]))
      : (d(ta - 1, ya - 3, 2, 1, "#ffd25a"),
        d(ta - 1, ya + 2, 2, 1, "#ffd25a"),
        d(ta - 3, ya - 1, 1, 2, "#ffd25a"),
        d(ta + 2, ya - 1, 1, 2, "#ffd25a"),
        d(ta - 2, ya - 2, 4, 4, "#ffe27a"),
        d(ta - 1, ya - 1, 2, 2, "#fff6c8"),
        d(ta - 2, ya - 2, 1, 1, "#ffffff")),
    M
  );
}

export { oc, tc };
