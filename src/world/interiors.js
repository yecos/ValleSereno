// Definición y trazado de interiores (tiendas, casas).
// Extraído de main.js sin cambios de lógica; nombres aún minificados.
import { S, Xi, nt } from '../render/character.js';
import { No, st } from '../render/color.js';

const Ji = {
  super: {
    wall: "#f0e2c0",
    stripe: "#e4d0a8",
    floor: "tiles",
    fa: "#e8e0d0",
    fb: "#c8bca8",
    owner: "gloria",
    title: "Abarrotes Gloria",
  },
  clinica: {
    wall: "#eef6f8",
    stripe: "#dcecf0",
    floor: "tiles",
    fa: "#f4f8f8",
    fb: "#c8dce4",
    owner: "andres",
    title: "Clínica",
  },
  taberna: {
    wall: "#8a5a32",
    stripe: "#7a4a26",
    floor: "wood",
    fa: "#a06a38",
    fb: "#7a4a26",
    owner: "ines",
    title: "Taberna",
  },
  iglesia: {
    wall: "#f4efe2",
    stripe: "#e8e0cc",
    floor: "stone",
    fa: "#c8c0b0",
    fb: "#a8a090",
    owner: "ramiro",
    title: "Iglesia",
    h: 11,
  },
  biblio: {
    wall: "#7a5a8a",
    stripe: "#6a4a7a",
    floor: "wood",
    fa: "#b07a48",
    fb: "#8a5a32",
    owner: "clara",
    title: "Biblioteca",
  },
  carpin: {
    wall: "#c8975a",
    stripe: "#b8874a",
    floor: "wood",
    fa: "#c48a52",
    fb: "#a06a38",
    owner: "gonzalo",
    title: "Carpintería",
  },
  herreria: {
    wall: "#8a8c94",
    stripe: "#7a7c84",
    floor: "stone",
    fa: "#9ea1a8",
    fb: "#7d7f86",
    owner: "marta",
    title: "Herrería",
  },
  ganaderia: {
    wall: "#b8402e",
    stripe: "#a8382a",
    floor: "wood",
    fa: "#c8a060",
    fb: "#a88040",
    owner: "julian",
    title: "Ganadería",
  },
  ayunt: {
    wall: "#e8e4d8",
    stripe: "#dcd6c4",
    floor: "carpet",
    fa: "#a83a3a",
    fb: "#8a2a2a",
    owner: "ernesto",
    title: "Ayuntamiento",
  },
};
function Zi(l) {
  const c = Ji[l],
    T = 12,
    M = c.h || 9,
    k = [];
  for (let h = 0; h < M; h++) {
    let b = "";
    for (let v = 0; v < T; v++)
      b += h < 2 || v === 0 || v === T - 1 ? "W" : h === M - 1 ? (v === 6 ? "D" : "W") : "f";
    k.push(b.split(""));
  }
  const d = (h, b) => {
      k[b] && k[b][h] === "f" && (k[b][h] = "X");
    },
    x = 3;
  for (let h = 3; h <= 8; h++) k[x][h] = "C";
  const Z = [5, 2],
    G = [[6 * S, 3 * S, 80, 0.9]],
    R = Xi(T * S, M * S),
    va = R.getContext("2d"),
    z = (h, b, v, w, P) => {
      ((va.fillStyle = P), va.fillRect(h, b, v, w));
    };
  z(0, 0, T * S, M * S, "#2b1a10");
  for (let h = 2; h < M - 1; h++)
    for (let b = 1; b < T - 1; b++) {
      const v = b * S,
        w = h * S;
      if (c.floor === "wood") {
        z(v, w, S, S, c.fa);
        for (let P = 0; P < S; P += 4)
          (z(v, w + P + 3, S, 1, c.fb),
            z(v + ((h * 7 + P) % 3) * 5 + 2, w + P, 1, 3, st(c.fa, 0.88)));
      } else
        c.floor === "tiles"
          ? (z(v, w, S, S, (b + h) % 2 ? c.fa : c.fb),
            z(v, w, S, 1, No((b + h) % 2 ? c.fa : c.fb, 0.3)))
          : c.floor === "stone"
            ? (z(v, w, S, S, c.fa),
              z(v, w + 7, S, 1, c.fb),
              z(v + (h % 2) * 8, w, 1, 7, c.fb),
              z(v + ((h + 1) % 2) * 8, w + 8, 1, 8, c.fb),
              z(v + 2, w + 2, 3, 1, No(c.fa, 0.25)))
            : (z(v, w, S, S, c.fa), (b + h) % 3 === 0 && z(v + 6, w + 6, 4, 4, c.fb));
    }
  z(S, 0, (T - 2) * S, 2 * S, c.wall);
  for (let h = S + 2; h < (T - 1) * S; h += 6) z(h, 0, 2, 2 * S, c.stripe);
  (z(S, 0, (T - 2) * S, 3, "#4a2c16"),
    z(S, 2 * S - 6, (T - 2) * S, 6, st(c.wall, 0.7)),
    z(S, 2 * S - 6, (T - 2) * S, 1, No(c.wall, 0.2)),
    z(S, 2 * S, (T - 2) * S, 2, "rgba(0,0,0,.25)"),
    z(0, 0, S, M * S, "#3a2414"),
    z((T - 1) * S, 0, S, M * S, "#3a2414"),
    z(S - 1, 0, 1, (M - 1) * S, "#5a3a22"),
    z((T - 1) * S, 0, 1, (M - 1) * S, "#5a3a22"),
    z(0, (M - 1) * S, T * S, S, "#3a2414"),
    z(6 * S, (M - 1) * S, S, S, "#120a06"),
    z(6 * S - 3, (M - 2) * S + 10, S + 6, 6, "#7a8a3a"),
    z(6 * S - 2, (M - 2) * S + 11, S + 4, 4, "#8a9a4a"));
  const I = (h) => {
      (z(h, 6, 18, 16, "#4a2c16"),
        z(h + 2, 8, 14, 12, "#9fd8f2"),
        z(h + 2, 8, 6, 5, "#d6f0fb"),
        z(h + 8, 8, 2, 12, "#4a2c16"),
        z(h + 2, 13, 14, 2, "#4a2c16"),
        z(h - 1, 22, 20, 3, "#6b4224"));
    },
    U = (h = "#a06a38") => {
      (z(3 * S, x * S + 2, 6 * S, 14, h),
        z(3 * S, x * S + 2, 6 * S, 3, No(h, 0.25)),
        z(3 * S, x * S + 14, 6 * S, 2, st(h, 0.6)));
      for (let b = 3 * S + 8; b < 9 * S; b += 16) z(b, x * S + 6, 1, 8, st(h, 0.8));
    },
    ta = (h, b, v, w, P) => {
      (z(h, b, v, w, "#6b4224"), z(h + 1, b + 1, v - 2, w - 2, "#4a2c16"));
      for (let aa = 0; aa < Math.floor(w / 8); aa++) {
        z(h + 1, b + 7 + aa * 8, v - 2, 1, "#8a5a32");
        for (let na = 0; na < Math.floor((v - 2) / 3); na++)
          z(h + 2 + na * 3, b + 2 + aa * 8, 2, 5 - (na % 2), P[(na + aa) % P.length]);
      }
    },
    ya = (h, b) => {
      (z(h + 3, b + 9, 8, 6, "#b05a3a"),
        z(h + 3, b + 9, 8, 1, "#d07a5a"),
        nt((v, w, P, aa, na) => z(v, w, P, aa, na), h + 7, b + 5, 5, "#3f8a3e"),
        z(h + 4, b + 2, 3, 2, "#62b04c"));
    },
    Sa = (h, b, v, w, P, aa) => {
      (z(h, b, v, w, P), z(h + 2, b + 2, v - 4, w - 4, aa), z(h + 4, b + 4, v - 8, w - 8, P));
    },
    F = (h, b) => {
      (z(h + 6, b, 4, 2, "#4a4a52"),
        z(h + 4, b + 2, 8, 6, "#ffe7a0"),
        z(h + 4, b + 7, 8, 1, "#c8a040"),
        G.push([h + 8, b + 6, 50, 0.8]));
    };
  if (l === "super") {
    (I(S * 2),
      I(S * 8 + 6),
      U("#c48a52"),
      ta(S + 2, 2 * S + 4, 22, 30, ["#e8412f", "#f6d040", "#4caf3c", "#f08a2a", "#b06ad0"]),
      ta(9 * S + 8, 2 * S + 4, 22, 30, ["#4f93d6", "#ffffff", "#e8412f", "#f6d040"]));
    for (const [h, b, v] of [
      [1, 5, "#e8412f"],
      [1, 6, "#f6d040"],
      [10, 5, "#4caf3c"],
      [10, 6, "#f08a2a"],
    ])
      (z(h * S + 1, b * S + 4, 14, 11, "#8a5a32"),
        z(h * S + 2, b * S + 2, 12, 5, v),
        z(h * S + 3, b * S + 2, 3, 2, No(v, 0.5)),
        d(h, b));
    (z(7 * S, x * S - 2, 10, 6, "#6d7077"), z(7 * S + 1, x * S - 1, 8, 2, "#a8e0a8"));
    for (const [h, b] of [
      [1, 2],
      [1, 3],
      [10, 2],
      [10, 3],
    ])
      d(h, b);
  } else if (l === "clinica") {
    (I(S * 2), I(S * 8 + 6), U("#e8f0f2"));
    for (const h of [5, 7])
      (z(9 * S + 2, h * S, 28, 14, "#c8cbd2"),
        z(9 * S + 4, h * S + 2, 24, 10, "#ffffff"),
        z(9 * S + 4, h * S + 2, 7, 10, "#e8f4ff"),
        d(9, h),
        d(10, h));
    (z(S + 4, 2 * S + 2, 20, 22, "#ffffff"),
      z(S + 6, 2 * S + 4, 16, 18, "#e8f4ff"),
      z(S + 12, 2 * S + 8, 4, 10, "#e8414a"),
      z(S + 9, 2 * S + 11, 10, 4, "#e8414a"),
      d(1, 2),
      d(1, 3),
      ya(S, 6 * S),
      d(1, 6),
      z(6 * S, 4, 16, 16, "#ffffff"),
      z(6 * S + 6, 6, 4, 12, "#e8414a"),
      z(6 * S + 2, 10, 12, 4, "#e8414a"));
  } else if (l === "taberna") {
    (U("#6b4224"),
      ta(3 * S, 2, 6 * S, 26, ["#4caf3c", "#a83a2a", "#e8c060", "#6a3a9a", "#ffffff"]),
      z(9 * S + 4, 4, 24, 26, "#6d6066"),
      z(9 * S + 8, 12, 16, 16, "#2a1a10"),
      z(9 * S + 10, 18, 12, 10, "#ff8a3a"),
      z(9 * S + 12, 20, 8, 6, "#ffd060"),
      G.push([9 * S + 16, 26, 60, 1]));
    for (const [h, b] of [
      [2, 5],
      [8, 6],
      [3, 7],
    ]) {
      (nt((v, w, P, aa, na) => z(v, w, P, aa, na), h * S + 8, b * S + 8, 7, "#8a5a32"),
        nt((v, w, P, aa, na) => z(v, w, P, aa, na), h * S + 7, b * S + 7, 5, "#a06a38"),
        z(h * S + 5, b * S + 5, 3, 3, "#e8c060"),
        d(h, b));
      for (const [v, w] of [
        [-1, 0],
        [1, 0],
      ]) {
        const P = h + v;
        z(P * S + 5, b * S + 6, 6, 6, "#5a3418");
      }
    }
    F(S * 5, S * 2 + 2);
  } else if (l === "iglesia") {
    (z(5 * S, 2, 2 * S, 28, "#4a2c16"),
      z(5 * S + 2, 4, 2 * S - 4, 24, "#9ab8e8"),
      z(5 * S + 2, 4, 14, 12, "#e8a0c8"),
      z(5 * S + 16, 16, 14, 12, "#f6d070"),
      z(5 * S + 2, 16, 14, 12, "#8ad0a0"),
      z(5 * S + 16, 4, 14, 12, "#c8a0f0"),
      z(5 * S + 15, 4, 2, 24, "#4a2c16"),
      z(5 * S + 2, 15, 28, 2, "#4a2c16"),
      U("#f4efe2"),
      z(5 * S + 4, x * S - 6, 24, 8, "#c8a040"),
      z(5 * S + 14, x * S - 14, 4, 10, "#c8a040"));
    for (const h of [3 * S + 4, 8 * S + 6])
      (z(h, x * S - 8, 3, 10, "#fff4d8"),
        z(h, x * S - 11, 3, 3, "#ffd060"),
        G.push([h + 1, x * S - 10, 34, 0.9]));
    for (const h of [5, 7, 9])
      for (const [b, v] of [
        [2, 4],
        [7, 9],
      ]) {
        (z(b * S, h * S + 2, (v - b + 1) * S, 10, "#8a5a32"),
          z(b * S, h * S + 2, (v - b + 1) * S, 3, "#a87444"),
          z(b * S, h * S + 12, (v - b + 1) * S, 2, "#5a3418"));
        for (let w = b; w <= v; w++) d(w, h);
      }
  } else if (l === "biblio") {
    for (let h = 0; h < 4; h++)
      ta(S + 4 + h * 2 * S + (h > 1 ? 2 * S : 0), 2, 28, 28, [
        "#3c66b8",
        "#d8453a",
        "#4caf3c",
        "#f3cc3a",
        "#8a4fa0",
        "#ef8a2a",
      ]);
    (U("#8a5a32"), z(4 * S, x * S - 2, 8, 5, "#fff4d8"), z(7 * S, x * S - 4, 6, 6, "#ffe7a0"));
    for (const h of [2, 3, 4, 5, 6])
      (ta(S, h * S, 14, 16, ["#3c66b8", "#d8453a", "#4caf3c", "#f3cc3a"]),
        ta(10 * S + 2, h * S, 14, 16, ["#8a4fa0", "#ef8a2a", "#3c66b8", "#d8453a"]),
        d(1, h),
        d(10, h));
    (Sa(4 * S, 5 * S, 4 * S, 2 * S, "#3a5a8a", "#5a7aaa"),
      z(5 * S, 5 * S + 6, 2 * S, 12, "#a06a38"),
      z(5 * S, 5 * S + 6, 2 * S, 3, "#c48a52"),
      d(5, 5),
      d(6, 5),
      F(S * 8, S * 4));
  } else if (l === "carpin") {
    (I(S * 2), U("#a06a38"));
    for (let h = 0; h < 5; h++) z(4 * S + h * 10, x * S + 1, 7, 2, "#c8975a");
    for (const [h, b] of [
      [8 * S, 6],
      [9 * S + 6, 8],
    ]) {
      z(h, b, 18, 4, "#9ea1a8");
      for (let v = 0; v < 6; v++) z(h + 1 + v * 3, b + 4, 1, 2, "#9ea1a8");
      z(h + 18, b - 1, 5, 6, "#8a5a32");
    }
    for (let h = 0; h < 4; h++)
      for (let b = 0; b < 2; b++)
        (nt(
          (v, w, P, aa, na) => z(v, w, P, aa, na),
          S * 9 + 6 + h * 6,
          S * 6 + 6 + b * 6 - (h % 2) * 3,
          3,
          "#a06a38",
        ),
          z(S * 9 + 6 + h * 6, S * 6 + 6 + b * 6 - (h % 2) * 3, 1, 1, "#e0b070"));
    (d(9, 6), d(10, 6), d(9, 7), d(10, 7));
    for (let h = 0; h < 14; h++)
      z(S * 2 + ((h * 37) % 120), S * 5 + ((h * 23) % 40), 2, 1, "#e8c890");
  } else if (l === "herreria") {
    (U("#5a4a40"),
      z(8 * S, 2, 3 * S, 30, "#6d6066"),
      z(8 * S + 6, 12, 3 * S - 12, 18, "#2a1a10"),
      z(8 * S + 10, 18, 3 * S - 20, 12, "#ff6a2a"),
      z(8 * S + 14, 22, 3 * S - 28, 8, "#ffd060"),
      G.push([9.5 * S, 26, 70, 1]),
      d(8, 2),
      d(9, 2),
      d(10, 2),
      z(9 * S, 6 * S + 4, 18, 6, "#4a4a52"),
      z(9 * S + 4, 6 * S + 10, 10, 6, "#3a3a42"),
      z(9 * S, 6 * S + 4, 18, 2, "#7d7f86"),
      d(9, 6),
      z(S + 2, 2 * S + 2, 10, 40, "#6b4224"));
    for (let h = 0; h < 4; h++)
      (z(S + 4, 2 * S + 6 + h * 9, 6, 2, "#9ea1a8"), z(S + 6, 2 * S + 8 + h * 9, 2, 5, "#8a5a32"));
    (d(1, 2),
      d(1, 3),
      d(1, 4),
      z(2 * S, 6, 3 * S, 18, "#4a4a52"),
      z(2 * S + 2, 8, 3 * S - 4, 14, "#5a5a62"));
  } else if (l === "ganaderia") {
    (I(S * 2), U("#8a5a32"));
    for (const [h, b] of [
      [9, 5],
      [10, 5],
      [10, 6],
      [1, 6],
    ]) {
      (z(h * S + 1, b * S + 3, 14, 12, "#e0c060"), z(h * S + 1, b * S + 3, 14, 2, "#f8e090"));
      for (let v = 3; v < 14; v += 3) z(h * S + v, b * S + 5, 1, 10, "#c09a40");
      d(h, b);
    }
    (z(9 * S, 2 * S + 4, 20, 14, "#6b3a20"), z(9 * S + 2, 2 * S + 6, 16, 6, "#8a4a28"), d(9, 2));
    for (let h = 0; h < 20; h++)
      z(S * 2 + ((h * 29) % 130), S * 5 + ((h * 17) % 50), 3, 1, "#e8c860");
    (z(S + 4, 2 * S + 6, 10, 12, "#9ea1a8"), z(S + 4, 2 * S + 6, 10, 2, "#c8cbd2"), d(1, 2));
  } else if (l === "ayunt") {
    (I(S * 2),
      I(S * 8 + 6),
      U("#6b4224"),
      z(5 * S, x * S - 3, 8, 6, "#fff4d8"),
      z(6 * S + 4, x * S - 4, 3, 6, "#3a3a42"));
    for (const h of [S + 6, 10 * S + 4])
      (z(h, 2 * S - 4, 2, 30, "#c8a040"),
        z(h + 2, 2 * S - 4, 12, 8, "#3a7ab8"),
        z(h + 2, 2 * S, 12, 4, "#ffd25a"));
    (z(5 * S + 4, 4, 22, 18, "#c8a040"),
      z(5 * S + 6, 6, 18, 14, "#8ab8d8"),
      z(5 * S + 10, 10, 10, 10, "#6a4a3a"),
      Sa(3 * S, 5 * S, 6 * S, 3 * S, "#c8a040", "#a83a3a"),
      ya(S, 6 * S),
      ya(10 * S, 6 * S),
      d(1, 6),
      d(10, 6));
  }
  return { c: R, map: k, owner: Z, lights: G, title: c.title, ownerId: c.owner, w: T, h: M };
}

export { Zi };
