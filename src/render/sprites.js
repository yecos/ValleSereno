// Render: sprites procedurales, paletas e iconos (canvas). Extraído sin cambios.
// Detalles comunes de casas: chimenea, contraventanas, sombra de alero, escalón y farol de porche.
function polishHouse(p, season, shutter) {
  p(6, 32, 58, 2, "rgba(0,0,0,.2)");
  p(6, 28, 2, 28, "rgba(0,0,0,.12)");
  p(62, 28, 2, 28, "rgba(0,0,0,.12)");
  for (const wx of [10, 48]) {
    p(wx - 2, 36, 2, 11, shutter);
    p(wx + 12, 36, 2, 11, shutter);
    p(wx - 1, 47, 14, 1, "rgba(255,255,255,.35)");
  }
  p(26, 56, 18, 2, "#b4b4b4");
  p(27, 56, 16, 1, "#d0d0d0");
  p(45, 41, 3, 5, "#2b1a10");
  p(46, 42, 1, 3, "#ffd25a");
  // chimenea de ladrillo
  p(50, 4, 7, 12, "#8a4a3a");
  for (let y = 6; y < 16; y += 3) p(50, y, 7, 1, "#5e2e22");
  p(49, 3, 9, 2, "#5a3a2a");
  p(50, 3, 7, 1, "#7a5a44");
  season === 3 && p(49, 1, 9, 2, "#f4f8fb");
}

// Atrezo de fachada para los edificios del pueblo (se dibuja sobre el sprite antes del contorno).
const FACADE_PROPS = {
  super: (r, w, h) => {
    r(1, h - 10, 11, 8, "#8a5a32"); r(1, h - 10, 11, 2, "#b07a44"); r(2, h - 12, 9, 3, "#e8414a"); r(4, h - 13, 3, 2, "#4caf3c"); r(8, h - 12, 2, 2, "#ffd25a");
    r(w - 12, h - 8, 10, 6, "#8a5a32"); r(w - 12, h - 8, 10, 2, "#b07a44"); r(w - 11, h - 10, 8, 3, "#f0a030");
  },
  taberna: (r, w, h) => {
    r(2, h - 13, 9, 11, "#7a4a24"); r(2, h - 10, 9, 1, "#3a2412"); r(2, h - 6, 9, 1, "#3a2412"); r(3, h - 13, 7, 1, "#a8743c");
    r(w - 14, 30, 11, 9, "#3a2412"); r(w - 13, 31, 9, 7, "#d4a24a"); r(w - 11, 33, 4, 4, "#fff4d8"); r(w - 7, 34, 2, 2, "#fff4d8");
    r(w - 15, 29, 14, 1, "#5a3418");
  },
  carpin: (r, w, h) => {
    for (const [dx, dy] of [[0, 0], [5, 0], [2, -4]]) { r(w - 16 + dx, h - 7 + dy, 6, 5, "#8a5a32"); r(w - 15 + dx, h - 6 + dy, 2, 3, "#e0b070"); }
    r(2, h - 6, 12, 2, "#c8903c"); r(2, h - 8, 12, 2, "#b07a30"); r(3, h - 4, 1, 3, "#5a3418"); r(12, h - 4, 1, 3, "#5a3418");
  },
  clinica: (r, w, h) => {
    for (const x of [2, w - 9]) { r(x, h - 7, 7, 5, "#c8603a"); r(x + 1, h - 12, 5, 6, "#4caf3c"); r(x + 2, h - 13, 3, 2, "#ffffff"); r(x + 1, h - 10, 1, 1, "#ff9ac0"); }
  },
  biblio: (r, w, h) => {
    r(2, h - 6, 9, 4, "#6a4a8a"); r(3, h - 9, 2, 4, "#c8503a"); r(6, h - 9, 2, 4, "#3a7aa8"); r(9, h - 8, 1, 3, "#e8d24a");
    for (const x of [w - 11, w - 7]) r(x, h - 8, 3, 6, x === w - 11 ? "#9a6ad0" : "#ff9ac0");
    r(w - 12, h - 4, 10, 2, "#6a4a8a");
  },
  iglesia: (r, w, h) => {
    for (let i = 0; i < 6; i++) { const c = ["#ffffff", "#ff9ac0", "#ffd25a"][i % 3]; r(4 + i * 3, h - 6 + (i % 2), 2, 2, c); r(w - 22 + i * 3, h - 6 + (i % 2), 2, 2, c); }
    r(3, h - 4, 20, 2, "#4a8a3a"); r(w - 23, h - 4, 20, 2, "#4a8a3a");
    r(w / 2 - 14, h - 3, 28, 3, "#b4b4b4"); r(w / 2 - 12, h - 3, 24, 1, "#d0d0d0");
  },
  mina: (r, w, h) => {
    r(w - 22, 22, 2, 5, "#3a2412"); r(w - 24, 26, 6, 5, "#ffd25a"); r(w - 23, 27, 4, 3, "#fff4b0");
    r(2, h - 7, 14, 5, "#5e6168"); r(3, h - 8, 12, 2, "#7a7e86"); r(4, h - 3, 3, 3, "#2b1a10"); r(11, h - 3, 3, 3, "#2b1a10");
  },
};

// Arte en alta resolución dibujado en código (src/render/hd): lienzos a 3x que se pintan a tamaño lógico.
import { buildHdArt } from "./hd/index.js";
const HD_ART = {};
export const loadHdArt = () => Object.assign(HD_ART, buildHdArt());

export const spriteLib = (() => {
  const l = "#2b1a10";
  function c(E, O) {
    const D = document.createElement("canvas");
    return ((D.width = E), (D.height = O), D);
  }
  function T(E, O) {
    const D = Math.max(...E.map((Aa) => Aa.length)),
      ra = c(D, E.length),
      xa = ra.getContext("2d");
    return (
      E.forEach((Aa, fa) => {
        for (let Da = 0; Da < Aa.length; Da++) {
          const Ka = Aa[Da];
          Ka === "." || Ka === " " || ((xa.fillStyle = O[Ka] || "#f0f"), xa.fillRect(Da, fa, 1, 1));
        }
      }),
      ra
    );
  }
  // Contorno selectivo: cada píxel de borde toma una versión oscura y fría del color vecino.
  function selectiveOutline(E) {
    const w = E.width,
      h = E.height,
      src = E.getContext("2d").getImageData(0, 0, w, h).data,
      out = c(w + 2, h + 2),
      octx = out.getContext("2d"),
      img = octx.createImageData(w + 2, h + 2),
      dst = img.data,
      at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? -1 : (y * w + x) * 4);
    for (let y = -1; y <= h; y++)
      for (let x = -1; x <= w; x++) {
        const o = ((y + 1) * (w + 2) + (x + 1)) * 4,
          i = at(x, y);
        if (i >= 0 && src[i + 3] > 0) {
          dst[o] = src[i]; dst[o + 1] = src[i + 1]; dst[o + 2] = src[i + 2]; dst[o + 3] = 255;
          continue;
        }
        let r = 0, g = 0, b = 0, n = 0;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const j = at(x + dx, y + dy);
          if (j >= 0 && src[j + 3] > 0) { r += src[j]; g += src[j + 1]; b += src[j + 2]; n++; }
        }
        if (!n) continue;
        r /= n; g /= n; b /= n;
        dst[o] = Math.round(r * 0.3 * 0.7 + 34 * 0.3);
        dst[o + 1] = Math.round(g * 0.3 * 0.7 + 20 * 0.3);
        dst[o + 2] = Math.round(b * 0.34 * 0.7 + 44 * 0.3);
        dst[o + 3] = 255;
      }
    octx.putImageData(img, 0, 0);
    return out;
  }
  function M(E, O = l) {
    if (O === l && E.getContext) return selectiveOutline(E);
    const D = c(E.width + 2, E.height + 2),
      ra = D.getContext("2d"),
      xa = c(E.width, E.height),
      Aa = xa.getContext("2d");
    (Aa.drawImage(E, 0, 0),
      (Aa.globalCompositeOperation = "source-in"),
      (Aa.fillStyle = O),
      Aa.fillRect(0, 0, xa.width, xa.height));
    for (const [fa, Da] of [
      [0, 1],
      [2, 1],
      [1, 0],
      [1, 2],
    ])
      ra.drawImage(xa, fa, Da);
    return (ra.drawImage(E, 1, 1), D);
  }
  function k(E, O, D) {
    const ra = c(E, O),
      xa = ra.getContext("2d");
    return (
      D((fa, Da, Ka, ae, Fe) => {
        ((xa.fillStyle = Fe), xa.fillRect(fa, Da, Ka, ae));
      }, xa),
      ra
    );
  }
  function d(E, O, D, ra, xa) {
    for (let Aa = -ra; Aa <= ra; Aa++)
      for (let fa = -ra; fa <= ra; fa++)
        fa * fa + Aa * Aa <= ra * ra + ra * 0.8 && E(O + fa, D + Aa, 1, 1, xa);
  }
  function x(E) {
    const O = c(E.width, E.height),
      D = O.getContext("2d");
    return (D.translate(E.width, 0), D.scale(-1, 1), D.drawImage(E, 0, 0), O);
  }
  function Z(E, O) {
    let D = E * 374761393 + O * 668265263;
    return ((D = (D ^ (D >>> 13)) * 1274126177), ((D ^ (D >>> 16)) >>> 0) / 4294967296);
  }
  const G = {
      k: l,
      h: "#e8892e",
      H: "#b65f1c",
      j: "#ffb35a",
      s: "#f5c79a",
      S: "#d99a6c",
      r: "#6b3d1e",
      e: l,
      b: "#3c66b8",
      B: "#2a4884",
      l: "#5f8de0",
      c: "#d8453a",
      C: "#a32e26",
      o: "#5a3418",
      y: "#ffd25a",
    },
    R = {
      ...G,
      h: "#a8a09a",
      H: "#857b74",
      j: "#cdc5be",
      r: "#a8a09a",
      b: "#4f8a4a",
      B: "#376334",
      l: "#78b06c",
      c: "#8a4fa0",
      C: "#653a76",
      y: "#fff4d8",
    },
    va = {
      down: [
        "....kkkkkkkk....",
        "...khjjjhhhhk...",
        "..khhhhhhhhhhk..",
        ".kHHHHHHHHHHHHk.",
        ".kkrrssssssrrkk.",
        "..krsessssesrk..",
        "..krsessssesrk..",
        "..kSssssssssSk..",
        "...kSssCCssSk...",
        "....kkSSSSkk....",
      ],
      up: [
        "....kkkkkkkk....",
        "...khhhhhhjhk...",
        "..khhhhhhhhhhk..",
        ".kHHHHHHHHHHHHk.",
        ".kkrrrrrrrrrrkk.",
        "..krrrrrrrrrrk..",
        "..krrrrrrrrrrk..",
        "..kSrrrrrrrrSk..",
        "...kSSrrrrSSk...",
        "....kkSSSSkk....",
      ],
      side: [
        ".....kkkkkkk....",
        "....khhhjjhhk...",
        "...khhhhhhhhhk..",
        "...kHHHHHHHHHHHk",
        "...krrrrsssskkk.",
        "...krrrssssesk..",
        "...krrrssssesk..",
        "...kSrrsssssssk.",
        "....kSSssssCsk..",
        ".....kkSSSSkk...",
      ],
    },
    z = {
      down: [
        "...kkcccccckk...",
        "..kccbyccybcck..",
        ".kcckbbbbbbkcck.",
        ".kcCkbbllbbkCck.",
        ".kSskbbbbbbksSk.",
        "..kkkBbbbbBkkk..",
        "....kBBkkBBk....",
      ],
      up: [
        "...kkcccccckk...",
        "..kccbccccbcck..",
        ".kcckbbbbbbkcck.",
        ".kcCkbbbbbbkCck.",
        ".kSskbbbbbbksSk.",
        "..kkkBbbbbBkkk..",
        "....kBBkkBBk....",
      ],
      side: [
        "....kkcccckk....",
        "....kcbyccbk....",
        "....kbbcccbk....",
        "....kbbcCcbk....",
        "....kbbsSbbk....",
        "....kBbbbbBk....",
        ".....kBkkBk.....",
      ],
    },
    I = {
      stand: ["....kBk..kBk....", "....kBk..kBk....", "....koo..ook....", "....kkk..kkk...."],
      a: ["....kBk..kBk....", "....koo..kBk....", "....kkk..ook....", ".........kkk...."],
      b: ["....kBk..kBk....", "....kBk..koo....", "....ook..kkk....", "....kkk........."],
      sstand: [".....kBBBk......", ".....kBBBk......", ".....kooook.....", ".....kkkkkk....."],
      sa: ["....kBk.kBk.....", "...kBk...kBk....", "..kook....kook..", "..kkk......kkk.."],
    };
  function U(E) {
    const O = {};
    for (const D of ["down", "up", "side"]) {
      const ra = T(va[D], E),
        xa = T(z[D], E),
        Aa = D === "side" ? [I.sstand, I.sa, I.sstand, I.sa] : [I.stand, I.a, I.stand, I.b];
      ((O[D] = Aa.map((fa, Da) => {
        const Ka = c(16, 22),
          ae = Ka.getContext("2d"),
          Fe = Da % 2;
        return (
          ae.drawImage(T(fa, E), 0, 18),
          ae.drawImage(xa, 0, 11 + Fe),
          ae.drawImage(ra, 0, 1 + Fe),
          Ka
        );
      })),
        D === "side" && (O.left = O.side.map(x)));
    }
    return ((O.right = O.side), O);
  }
  const ta = { w: "#fffaf0", W: "#e0d4bc", r: "#e2412f", e: l, y: "#f3a43a" },
    ya = M(
      T(
        [
          "......rr...",
          ".....wwww..",
          ".....wwewyy",
          "w...wwwwr..",
          "ww.wwwwww..",
          "wwwwwwwwW..",
          ".wWwwwwWW..",
          "..WWWWWW...",
          "...y..y....",
          "..yy.yy....",
        ],
        ta,
      ),
    ),
    Sa = M(
      T(
        [
          "...........",
          "......rr...",
          ".....wwww..",
          "w....wwewyy",
          "ww.wwwwwr..",
          "wwwwwwwwW..",
          ".wWwwwwWW..",
          "..WWWWWW...",
          "...y..y....",
          "..yy.yy....",
        ],
        ta,
      ),
    ),
    F = { right: [ya, Sa], left: [x(ya), x(Sa)] },
    h = M(T([".ww.", "wwww", "wwwW", "wwWW", ".WW."], { w: "#fffaf0", W: "#e6dac2" }));
  function b(E, O, D, ra, xa, Aa) {
    for (let fa = 0; fa < ra; fa++) (E(O + fa, D - fa, 1, 1, xa), E(O + fa + 1, D - fa, 1, 1, Aa));
  }
  const v = {
      azada: M(
        k(10, 10, (E) => {
          (b(E, 1, 9, 7, "#c48a52", "#8a5a32"),
            E(5, 0, 5, 2, "#c3c6cc"),
            E(8, 2, 2, 2, "#9b9ea6"),
            E(5, 0, 5, 1, "#e8eaee"));
        }),
      ),
      regadera: M(
        k(10, 9, (E) => {
          (E(1, 3, 6, 5, "#4f93d6"),
            E(1, 3, 6, 1, "#8cc4f2"),
            E(1, 7, 6, 1, "#2f6aa6"),
            E(7, 4, 1, 2, "#4f93d6"),
            E(8, 3, 1, 1, "#4f93d6"),
            E(9, 2, 1, 1, "#4f93d6"),
            E(2, 1, 4, 1, "#2f6aa6"),
            E(2, 1, 1, 3, "#2f6aa6"),
            E(5, 1, 1, 3, "#2f6aa6"));
        }),
      ),
      martillo: M(
        k(10, 10, (E) => {
          (b(E, 1, 9, 6, "#c48a52", "#8a5a32"),
            E(4, 0, 6, 3, "#7d7f86"),
            E(4, 0, 6, 1, "#c3c6cc"),
            E(4, 2, 6, 1, "#55575d"));
        }),
      ),
      semillas: M(
        k(9, 9, (E) => {
          (E(1, 3, 7, 6, "#d9b680"),
            E(1, 3, 7, 1, "#f0d4a0"),
            E(1, 8, 7, 1, "#b08a52"),
            E(2, 1, 5, 2, "#d9b680"),
            E(3, 2, 3, 1, "#8a5a32"),
            E(3, 5, 3, 2, "#5aa83a"));
        }),
      ),
      mano: M(
        k(9, 9, (E) => {
          (E(1, 3, 6, 5, "#f5c79a"),
            E(1, 7, 6, 1, "#d99a6c"),
            E(1, 1, 1, 3, "#f5c79a"),
            E(3, 0, 1, 4, "#f5c79a"),
            E(5, 1, 1, 3, "#f5c79a"),
            E(7, 4, 2, 2, "#f5c79a"));
        }),
      ),
    },
    w = [
      ["#2d6e30", "#3f9443", "#6cc05a"],
      ["#25622a", "#358a3a", "#58b04c"],
      ["#a8481a", "#d9702a", "#f2a84a"],
      ["#3e5a48", "#5a7a64", "#f4f8fb"],
    ],
    P = w.map((E, O) =>
      M(
        k(26, 32, (D) => {
          (D(11, 20, 5, 11, "#6b4224"),
            D(11, 20, 2, 11, "#8a5a32"),
            D(10, 29, 7, 2, "#5a3418"),
            d(D, 13, 12, 11, E[0]),
            d(D, 12, 10, 9, E[1]),
            d(D, 9, 7, 4, E[2]),
            d(D, 18, 13, 3, E[1]),
            d(D, 6, 15, 3, E[1]),
            O === 3 && (d(D, 12, 5, 5, "#ffffff"), d(D, 18, 9, 2, "#ffffff")));
          for (let ra = 0; ra < 9; ra++)
            D(
              4 + Math.floor(Z(ra, O) * 18),
              4 + Math.floor(Z(O, ra) * 16),
              1,
              1,
              O === 3 ? "#ffffff" : E[2],
            );
        }),
      ),
    ),
    aa = M(
      k(14, 11, (E) => {
        (d(E, 7, 6, 5, "#8c8f97"),
          d(E, 6, 5, 4, "#a5a8b0"),
          d(E, 5, 4, 2, "#c8cbd2"),
          E(1, 9, 12, 2, "#6d7077"),
          E(9, 7, 3, 2, "#6d7077"));
      }),
    ),
    na = [0, 1, 2, 3].map((E) =>
      M(
        k(14, 12, (O) => {
          const D =
            E === 2
              ? ["#9a8a2a", "#c8b84a"]
              : E === 3
                ? ["#7a8a7a", "#c8d4c8"]
                : ["#2f7a2a", "#5aaa3a"];
          (O(2, 5, 2, 7, D[0]),
            O(5, 2, 2, 10, D[0]),
            O(8, 1, 2, 11, D[0]),
            O(11, 4, 2, 8, D[0]),
            O(2, 5, 1, 2, D[1]),
            O(5, 2, 1, 3, D[1]),
            O(8, 1, 1, 3, D[1]),
            O(11, 4, 1, 2, D[1]),
            O(3, 9, 9, 3, D[0]));
        }),
      ),
    ),
    ha = [0, 1, 2, 3].map((E) =>
      M(
        k(16, 13, (O) => {
          const D = w[E];
          if ((d(O, 8, 7, 6, D[0]), d(O, 7, 6, 5, D[1]), d(O, 5, 4, 2, D[2]), E < 2))
            for (const [ra, xa] of [
              [4, 8],
              [10, 5],
              [11, 9],
            ])
              O(ra, xa, 2, 2, E ? "#3a5ad8" : "#e2412f");
          E === 3 && d(O, 7, 3, 3, "#ffffff");
        }),
      ),
    ),
    g = ["#ff7aa8", "#ffd25a", "#9ab8ff", "#ffffff"].map((E) =>
      k(12, 10, (O) => {
        (O(2, 4, 1, 6, "#3f9443"), O(6, 3, 1, 7, "#3f9443"), O(9, 5, 1, 5, "#3f9443"));
        for (const [D, ra] of [
          [2, 3],
          [6, 2],
          [9, 4],
        ])
          (O(D - 1, ra, 3, 1, E), O(D, ra - 1, 1, 3, E), O(D, ra, 1, 1, "#ffd25a"));
      }),
    ),
    i = M(
      k(16, 12, (E) => {
        (E(0, 3, 16, 2, "#c48a52"), E(0, 8, 16, 2, "#c48a52"), E(0, 3, 16, 1, "#e0aa70"));
        for (const O of [1, 11])
          (E(O, 0, 4, 12, "#a06a38"), E(O, 0, 4, 1, "#d9a46a"), E(O + 3, 1, 1, 11, "#7a4a26"));
      }),
    ),
    y = M(
      k(8, 26, (E) => {
        (E(3, 8, 2, 17, "#4a4a52"),
          E(1, 24, 6, 2, "#4a4a52"),
          E(1, 0, 6, 1, "#4a4a52"),
          E(0, 1, 8, 1, "#4a4a52"),
          E(1, 2, 6, 5, "#ffe7a0"),
          E(1, 2, 1, 5, "#4a4a52"),
          E(6, 2, 1, 5, "#4a4a52"),
          E(1, 7, 6, 1, "#4a4a52"));
      }),
    ),
    f = M(
      k(16, 15, (E) => {
        (E(0, 5, 16, 10, "#c23a26"), E(0, 5, 16, 1, "#e8553a"));
        for (let O = 3; O < 16; O += 4) E(O, 6, 1, 9, "#a32e1c");
        (E(0, 0, 16, 5, "#d8453a"),
          E(0, 0, 16, 1, "#f07a5a"),
          E(0, 4, 16, 1, "#8a2216"),
          E(6, 1, 4, 3, "#ffd25a"),
          E(7, 2, 2, 1, "#fff4c0"));
      }),
    ),
    p = "#2f7a2a",
    A = "#4caf3c",
    W = "#86d65e";
  function _(E, O, D, ra) {
    const xa = D.kind === "corn",
      Aa = k(16, xa ? 24 : 16, (fa) => {
        const Da = xa ? 8 : 0;
        if (ra) {
          (fa(7, 5 + Da, 2, 9, "#7a5a3a"),
            fa(4, 7 + Da, 3, 1, "#7a5a3a"),
            fa(9, 9 + Da, 3, 1, "#7a5a3a"));
          return;
        }
        if (O === 1) {
          (fa(7, 9 + Da, 2, 4, p),
            fa(4, 7 + Da, 3, 2, A),
            fa(3, 8 + Da, 1, 1, A),
            fa(9, 7 + Da, 3, 2, A),
            fa(12, 8 + Da, 1, 1, A),
            fa(5, 7 + Da, 1, 1, W),
            fa(10, 7 + Da, 1, 1, W));
          return;
        }
        if (O === 2) {
          (fa(7, 9 + Da, 2, 5, p),
            d(fa, 5, 9 + Da, 2, A),
            d(fa, 11, 9 + Da, 2, A),
            d(fa, 8, 6 + Da, 2, A),
            fa(4, 8 + Da, 1, 1, W),
            fa(10, 8 + Da, 1, 1, W),
            fa(7, 5 + Da, 1, 1, W));
          return;
        }
        if (D.kind === "grass") {
          const Ka = O === 4 ? 13 : 9;
          for (const [ae, Fe] of [
            [2, 2],
            [4, 0],
            [6, 3],
            [8, 1],
            [10, 2],
            [12, 0],
            [5, 4],
            [9, 4],
          ]) {
            const ze = Ka - Fe;
            (fa(ae, 15 - ze, 1, ze, p),
              fa(ae + 1, 15 - ze + 1, 1, ze - 1, A),
              fa(ae, 15 - ze, 1, 2, O === 4 ? "#b8d860" : W));
          }
          return;
        }
        if (D.kind === "root") {
          (fa(4, 3, 2, 9, A),
            fa(7, 1, 2, 11, p),
            fa(10, 3, 2, 9, A),
            fa(5, 2, 1, 4, W),
            fa(8, 0, 1, 4, W),
            fa(11, 2, 1, 4, W),
            O === 4
              ? (d(fa, 8, 12, 3, D.col), fa(5, 13, 7, 2, D.col2), fa(6, 10, 2, 2, "#ffffffaa"))
              : fa(5, 12, 6, 2, "#7a4a26"));
          return;
        }
        if (D.kind === "bush") {
          (d(fa, 8, 9, 5, p), d(fa, 5, 10, 3, A), d(fa, 11, 10, 3, A), d(fa, 8, 7, 3, A), fa(7, 13, 2, 3, "#7a5a3a"));
          if (O === 4)
            for (const [Ka, ae] of [
              [4, 9],
              [8, 6],
              [11, 10],
              [7, 11],
              [10, 7],
            ])
              (fa(Ka, ae, 2, 2, D.col), fa(Ka, ae + 1, 2, 1, D.col2), fa(Ka, ae, 1, 1, "#ffffffaa"));
          return;
        }
        if (D.kind === "vine") {
          (fa(7, 0, 2, 15, "#b08048"), fa(7, 0, 1, 15, "#d0a068"));
          for (const [Ka, ae] of [
            [4, 5],
            [11, 4],
            [5, 10],
            [11, 10],
          ])
            (d(fa, Ka, ae, 3, p), d(fa, Ka - 1, ae - 1, 2, A));
          if (O === 4)
            for (const [Ka, ae] of [
              [4, 7],
              [11, 8],
              [6, 12],
            ])
              D.long
                ? (fa(Ka - 1, ae - 2, 3, 6, D.col),
                  fa(Ka - 1, ae + 3, 3, 1, D.col2),
                  fa(Ka - 1, ae - 2, 1, 2, "#ffffff88"))
                : (d(fa, Ka, ae, 2, D.col),
                  fa(Ka - 1, ae - 1, 1, 1, "#ffffffaa"),
                  fa(Ka - 1, ae + 2, 3, 1, D.col2));
          return;
        }
        (fa(7, 1, 2, 22, p),
          fa(8, 1, 1, 22, A),
          fa(2, 10, 5, 2, A),
          fa(1, 9, 2, 1, A),
          fa(9, 14, 5, 2, A),
          fa(13, 13, 2, 1, A),
          fa(3, 18, 4, 2, p),
          fa(9, 6, 4, 2, p),
          fa(6, 0, 4, 2, "#d9c070"),
          O === 4 &&
            (fa(10, 7, 3, 7, D.col),
            fa(10, 7, 1, 7, D.col2),
            fa(11, 6, 1, 1, "#f5f0c0"),
            fa(12, 13, 2, 3, A)));
      });
    return O === 0 ? Aa : M(Aa);
  }
  const K = {};
  function oa(E, O, D, ra) {
    const xa = E + O + (ra ? "d" : "");
    return K[xa] || (K[xa] = _(E, O, D, ra));
  }
  function B(E) {
    return M(
      k(12, 12, (O) => {
        if (E.kind === "corn") {
          (O(4, 1, 4, 10, E.col), O(4, 1, 1, 10, E.col2), O(2, 6, 2, 5, A), O(8, 6, 2, 5, A));
          return;
        }
        if (E.long) {
          (O(3, 2, 6, 9, E.col),
            O(4, 1, 4, 1, E.col),
            O(3, 10, 6, 1, E.col2),
            O(4, 3, 1, 3, "#ffffff88"),
            O(5, 0, 2, 2, p));
          return;
        }
        (E.kind === "root"
          ? (O(4, 0, 1, 4, A), O(6, 0, 1, 4, p), O(8, 1, 1, 3, A))
          : (O(5, 1, 2, 2, p), O(3, 2, 6, 1, A)),
          d(O, 6, 7, 4, E.col),
          O(3, 9, 7, 2, E.col2),
          O(4, 5, 2, 2, "#ffffffaa"));
      }),
    );
  }
  function sa(E) {
    return M(
      k(88, 64, (O) => {
        O(6, 30, 76, 34, "#e8c48a");
        for (let D = 33; D < 62; D += 4) O(6, D, 76, 1, "#c9a06a");
        (O(6, 30, 3, 34, "#a06a38"), O(79, 30, 3, 34, "#a06a38"), O(6, 60, 76, 4, "#8a8a8a"));
        for (let D = 8; D < 82; D += 6) O(D, 61, 1, 3, "#6d6d6d");
        for (let D = 4; D <= 31; D++) {
          const ra = (D - 4) / 27,
            xa = Math.round(16 - 16 * ra),
            Aa = Math.round(72 + 16 * ra);
          O(xa, D, Aa - xa, 1, Math.floor((D - 4) / 3) % 2 ? "#c23a26" : "#d6442e");
        }
        for (let D = 7; D < 31; D += 3)
          for (let ra = 2 + (D % 2) * 4; ra < 86; ra += 8) O(ra, D, 1, 2, "#a32e1c");
        if ((O(14, 3, 60, 2, "#8a2216"), O(0, 31, 88, 2, "#8a2216"), E === 3)) {
          for (let D = 3; D < 14; D++) {
            const ra = (D - 4) / 27,
              xa = Math.round(16 - 16 * ra),
              Aa = Math.round(72 + 16 * ra);
            O(xa, D, Aa - xa, 1, "#f4f8fb");
          }
          O(0, 29, 88, 2, "#f4f8fb");
        }
        (O(62, 0, 9, 14, "#9a5a40"),
          O(62, 0, 9, 2, "#6b3a28"),
          O(65, 4, 3, 1, "#7a4430"),
          O(63, 8, 3, 1, "#7a4430"),
          O(36, 42, 16, 22, "#5a3418"),
          O(38, 44, 12, 20, "#8a5a32"),
          O(38, 52, 12, 1, "#6b4224"),
          O(40, 46, 8, 4, "#9fd8f2"),
          O(47, 54, 2, 2, "#ffd25a"),
          O(34, 62, 20, 2, "#b0a090"));
        for (const D of [12, 62]) {
          (O(D, 38, 16, 14, "#5a3418"),
            O(D + 2, 40, 12, 10, "#9fd8f2"),
            O(D + 2, 40, 5, 4, "#d6f0fb"),
            O(D + 7, 40, 2, 10, "#5a3418"),
            O(D + 2, 44, 12, 2, "#5a3418"),
            O(D - 1, 52, 18, 4, "#8a5a32"));
          for (let ra = 0; ra < 5; ra++)
            O(
              D + 1 + ra * 3,
              50,
              2,
              2,
              ["#ff7aa8", "#ffd25a", "#ff7aa8", "#ffffff", "#ffd25a"][ra],
            );
        }
      }),
    );
  }
  function ia() {
    return M(
      k(52, 30, (E) => {
        (E(2, 6, 4, 24, "#6b4224"), E(46, 6, 4, 24, "#6b4224"), E(6, 12, 40, 18, "#8a5a32"));
        for (let O = 8; O < 46; O += 5) E(O, 12, 1, 18, "#74482a");
        for (let O = 0; O < 52; O += 8)
          (E(O, 0, 8, 10, (O / 8) % 2 ? "#fff4d8" : "#2f8a5a"),
            E(O + 2, 10, 4, 2, (O / 8) % 2 ? "#fff4d8" : "#2f8a5a"));
        E(0, 9, 52, 1, "#1f6a44");
      }),
    );
  }
  function Ca() {
    return M(
      k(52, 16, (E) => {
        (E(0, 0, 52, 16, "#c48a52"), E(0, 0, 52, 2, "#e0aa70"));
        for (let D = 4; D < 52; D += 8) E(D, 3, 1, 13, "#a06a38");
        [
          ["#e2412f", "#a82a1c"],
          ["#f3cc3a", "#c99a1a"],
          ["#f6f1fa", "#b06ad0"],
          ["#ef8a2a", "#c0601a"],
          ["#3f9a3a", "#2a6e27"],
        ].forEach((D, ra) => {
          (E(3 + ra * 10, 5, 8, 9, "#8a5a32"),
            E(4 + ra * 10, 3, 6, 3, D[0]),
            E(5 + ra * 10, 2, 2, 2, D[0]),
            E(4 + ra * 10, 5, 6, 1, D[1]));
        });
      }),
    );
  }
  const Fa = {
    sol: M(
      k(12, 12, (E) => {
        d(E, 6, 6, 3, "#ffcc33");
        for (const [O, D] of [
          [6, 0],
          [6, 11],
          [0, 6],
          [11, 6],
          [2, 2],
          [10, 2],
          [2, 10],
          [10, 10],
        ])
          E(O, D, 1, 1, "#ffcc33");
        E(5, 5, 2, 2, "#fff3a0");
      }),
    ),
    lluvia: M(
      k(12, 12, (E) => {
        (d(E, 4, 4, 3, "#c8d4e4"), d(E, 8, 4, 3, "#c8d4e4"), E(2, 5, 9, 2, "#a8b4c4"));
        for (const O of [3, 6, 9]) E(O, 9, 1, 2, "#4f93d6");
      }),
    ),
    nieve: M(
      k(12, 12, (E) => {
        (E(5, 0, 2, 12, "#ffffff"),
          E(0, 5, 12, 2, "#ffffff"),
          E(2, 2, 2, 2, "#ffffff"),
          E(8, 2, 2, 2, "#ffffff"),
          E(2, 8, 2, 2, "#ffffff"),
          E(8, 8, 2, 2, "#ffffff"));
      }),
    ),
    s0: M(
      k(12, 12, (E) => {
        for (const [O, D] of [
          [6, 2],
          [3, 5],
          [9, 5],
          [4, 9],
          [8, 9],
        ])
          d(E, O, D, 2, "#ff8ab8");
        d(E, 6, 6, 1, "#ffd25a");
      }),
    ),
    s1: M(
      k(12, 12, (E) => {
        (d(E, 6, 6, 4, "#ffb020"), d(E, 6, 6, 2, "#ffd860"));
      }),
    ),
    s2: M(
      k(12, 12, (E) => {
        for (let O = 0; O < 10; O++)
          E(
            (6 - Math.min(O, 9 - O) / 1.6) | 0,
            O,
            ((Math.min(O, 9 - O) / 1.6) | 0) * 2 + 1,
            1,
            "#e07a2a",
          );
        (E(6, 9, 1, 3, "#7a4a26"), E(6, 1, 1, 8, "#b0501a"));
      }),
    ),
    s3: M(
      k(12, 12, (E) => {
        (E(5, 0, 2, 12, "#cfe8ff"),
          E(0, 5, 12, 2, "#cfe8ff"),
          E(2, 2, 2, 2, "#cfe8ff"),
          E(8, 2, 2, 2, "#cfe8ff"),
          E(2, 8, 2, 2, "#cfe8ff"),
          E(8, 8, 2, 2, "#cfe8ff"));
      }),
    ),
    feed: M(
      k(12, 12, (E) => {
        (E(2, 3, 8, 9, "#c9a06a"),
          E(2, 3, 8, 1, "#e0c08a"),
          E(3, 1, 6, 2, "#a07040"),
          E(4, 6, 4, 3, "#f3cc3a"));
      }),
    ),
    huevo: M(
      k(10, 12, (E) => {
        (d(E, 5, 7, 4, "#fffaf0"),
          E(3, 2, 4, 2, "#fffaf0"),
          E(2, 9, 6, 2, "#e6dac2"),
          E(3, 5, 1, 2, "#ffffff"));
      }),
    ),
  };
  function fe(E, O = 3) {
    const D = c(E.width * O, E.height * O),
      ra = D.getContext("2d");
    return (
      (ra.imageSmoothingEnabled = !1),
      ra.drawImage(E, 0, 0, D.width, D.height),
      D.toDataURL()
    );
  }
  return {
    cnv: c,
    paint: k,
    disc: d,
    outline: M,
    flip: x,
    hash: Z,
    person: U,
    FARMER: G,
    ROSA: R,
    hen: F,
    egg: h,
    TOOLART: v,
    trees: P,
    rock: aa,
    weeds: na,
    bush: ha,
    flowers: g,
    fence: i,
    lamp: y,
    bin: f,
    crop: oa,
    cropIcon: B,
    house: sa,
    shopBack: ia,
    shopFront: Ca,
    ICONS: Fa,
    url: fe,
  };
})();
(() => {
  const { cnv: l, paint: c, outline: T } = spriteLib;
  function M(g) {
    return () => ((g = (g * 16807) % 2147483647), (g - 1) / 2147483646);
  }
  function k(g, i, y) {
    let f = (g * 374761393 + i * 668265263 + y * 1442695041) | 0;
    return ((f = Math.imul(f ^ (f >>> 13), 1274126177)), ((f ^ (f >>> 16)) >>> 0) / 4294967296);
  }
  function d(g, i, y, f, p, A, W) {
    for (let _ = -p; _ <= p; _++)
      for (let K = -p; K <= p; K++) {
        const oa = K * K + _ * _;
        if (oa > p * p + p * 0.6) continue;
        const B = k(y + K, f + _, W) * 0.5,
          sa = (-K * 0.8 - _) / (p * 1.5) + B - 0.25;
        let ia = sa > 0.62 ? A[4] : sa > 0.25 ? A[3] : sa > -0.3 ? A[2] : A[1];
        (oa > (p - 1.2) * (p - 1.2) && K + _ > p * 0.3 && (ia = A[0]),
          g(y + K, f + _, 1, 1, ia),
          i.add((f + _) * 64 + y + K));
      }
  }
  const x = [
    [["#173a22", "#2a6232", "#3f8a3e", "#62b04c", "#94d468"]],
    [["#12331d", "#22582a", "#347c34", "#4e9e40", "#7cc458"]],
    [
      ["#4a1c10", "#8e3418", "#c45a22", "#e8893a", "#ffc066"],
      ["#4a2410", "#9a5a14", "#d08a1c", "#f0b83a", "#ffe07a"],
      ["#3e1414", "#82241e", "#b83c2a", "#e0684a", "#ff9a7a"],
    ],
    null,
  ];
  function Z(g, i, y) {
    const f = i >> 1,
      p = y - 22;
    (g(f - 3, p, 7, 20, "#6b4224"),
      g(f - 3, p, 2, 20, "#9a6a3a"),
      g(f + 2, p, 2, 20, "#4a2c16"),
      g(f + 3, p + 2, 1, 18, "#3a2010"));
    for (let A = 0; A < 5; A++) g(f - 1 + (A % 2), p + 3 + A * 4, 1, 2, "#4a2c16");
    (g(f - 6, y - 4, 4, 2, "#6b4224"),
      g(f - 5, y - 5, 3, 1, "#8a5a32"),
      g(f + 3, y - 4, 4, 2, "#4a2c16"),
      g(f + 3, y - 5, 2, 1, "#6b4224"),
      g(f - 4, y - 3, 9, 2, "#5a3418"));
  }
  function G(g, i) {
    const p = M(31 + i * 977 + g * 13),
      A = c(40, 50, (sa) => Z(sa, 40, 50));
    let W;
    if (g === 3)
      W = c(40, 50, (sa) => {
        const ia = (Fa, fe, E, O, D, ra) => {
          let xa = Fa,
            Aa = fe;
          for (let fa = 0; fa < O; fa++)
            ((xa += Math.cos(E)),
              (Aa += Math.sin(E)),
              sa(Math.round(xa), Math.round(Aa), D, 1, D > 1 ? "#5a3a22" : "#4a2c16"),
              sa(Math.round(xa), Math.round(Aa) - 1, D, 1, "#f4f8fb"));
          ra > 0 &&
            (ia(xa, Aa, E - 0.5 - p() * 0.3, O * 0.7, Math.max(1, D - 1), ra - 1),
            ia(xa, Aa, E + 0.45 + p() * 0.3, O * 0.65, Math.max(1, D - 1), ra - 1));
        };
        (ia(20, 30, -Math.PI / 2, 9, 3, 3),
          ia(19, 34, -Math.PI / 2 - 0.9, 7, 2, 2),
          ia(21, 33, -Math.PI / 2 + 0.9, 7, 2, 2));
      });
    else {
      const sa = x[g],
        ia = new Set();
      W = c(40, 50, (Ca) => {
        const E = [],
          O = [
            [0, 0, 11],
            [-9, 3, 7],
            [9, 3, 7],
            [-5, -7, 7],
            [5, -7, 7],
            [0, 7, 8],
            [-12, -3, 5],
            [12, -3, 5],
            [0, -11, 6],
          ];
        for (const [D, ra, xa] of O)
          E.push([
            20 + D + Math.round((p() - 0.5) * 3),
            17 + ra + Math.round((p() - 0.5) * 3),
            xa + Math.round((p() - 0.5) * 2),
            sa[Math.floor(p() * sa.length)],
          ]);
        (E.sort((D, ra) => D[1] + D[2] * 0.2 - (ra[1] + ra[2] * 0.2)),
          E.forEach(([D, ra, xa, Aa], fa) => d(Ca, ia, D, ra, xa, Aa, fa + i * 9)));
        for (let D = 0; D < 70; D++) {
          const ra = 6 + Math.floor(p() * 28),
            xa = 4 + Math.floor(p() * 26);
          ia.has(xa * 64 + ra) && Ca(ra, xa, 1, 1, sa[0][p() < 0.5 ? 3 : 1]);
        }
        if (g === 0)
          for (let D = 0; D < 26; D++) {
            const ra = 7 + Math.floor(p() * 26),
              xa = 5 + Math.floor(p() * 20);
            ia.has(xa * 64 + ra) &&
              (Ca(ra, xa, 2, 1, p() < 0.6 ? "#ffc6dc" : "#ffffff"),
              Ca(ra, xa + 1, 1, 1, "#f08ab0"));
          }
        if (g === 1)
          for (let D = 0; D < 6; D++) {
            const ra = 10 + Math.floor(p() * 20),
              xa = 10 + Math.floor(p() * 14);
            ia.has(xa * 64 + ra) && (Ca(ra, xa, 2, 2, "#e83a2a"), Ca(ra, xa, 1, 1, "#ffb0a0"));
          }
      });
    }
    const _ = T(A),
      K = T(W, g === 3 ? "#2b1a10" : "#0e2416"),
      oa = l(_.width, _.height),
      B = oa.getContext("2d");
    return (B.drawImage(_, 0, 0), B.drawImage(K, 0, 0), { trunk: _, canopy: K, full: oa });
  }
  const R = [0, 1, 2, 3].map((g) => [0, 1, 2].map((i) => G(g, i))),
    z = [
      ["#3a7a30", "#5aa844", "#8fd468"],
      ["#2f6a28", "#4c943a", "#7cc458"],
      ["#806a24", "#a89040", "#d6c060"],
      null,
    ].map(
      (g) =>
        g &&
        [0, 1, 2].map((i) => {
          const y = c(7, 7, (A) => {
              const W = [
                [0, 4, 0],
                [2, 7, 1],
                [4, 5, 0],
                [6, 3, 1],
              ].filter((_, K) => (K + i) % 4 !== 3);
              for (const [_, K, oa] of W)
                for (let B = 0; B < K; B++)
                  A(
                    _ + (B < K - 4 && oa, 0),
                    6 - B,
                    1,
                    1,
                    B === K - 1 ? g[2] : B < 2 ? g[0] : g[1],
                  );
            }),
            f = l(7, 4),
            p = l(7, 3);
          return (
            f.getContext("2d").drawImage(y, 0, 0),
            p.getContext("2d").drawImage(y, 0, -4),
            { top: f, bot: p }
          );
        }),
    );
  function I(g) {
    const i = {
      wood: { fill: "#c99055", inner: "#b07840", grain: "#b8804a" },
      paper: { fill: "#fff4d8", inner: "#5a3418", grain: "#fff4d8" },
      gold: { fill: "#ffd25a", inner: "#c8901c", grain: "#f4c040" },
      dark: { fill: "#2b1a10", inner: "#1a0e06", grain: "#2b1a10" },
      green: { fill: "#9ed36a", inner: "#5a9a32", grain: "#8cc458" },
    }[g];
    return c(12, 12, (y) => {
      for (let f = 0; f < 12; f++)
        for (let p = 0; p < 12; p++) {
          const A = Math.min(p, 11 - p),
            W = Math.min(f, 11 - f),
            _ = Math.min(A, W);
          if (A + W <= 1) continue;
          let K;
          (_ === 0 || (A === 1 && W === 1)
            ? (K = "#2b1a10")
            : _ === 1
              ? (K =
                  f === 1 || p === 1
                    ? g === "dark"
                      ? "#5a3a22"
                      : "#f4c88c"
                    : g === "dark"
                      ? "#140a04"
                      : "#7a4a24")
              : _ === 2
                ? (K = g === "dark" ? "#3a2414" : "#c48a50")
                : _ === 3
                  ? (K = i.inner)
                  : (K = f === 6 && g !== "paper" ? i.grain : i.fill),
            y(p, f, 1, 1, K));
        }
    });
  }
  function U(g) {
    return c(22, 22, (i) => {
      for (let y = 0; y < 22; y++)
        for (let f = 0; f < 22; f++) {
          const p = f - 10.5,
            A = y - 10.5,
            W = Math.hypot(p, A);
          if (W > 10.6) continue;
          let _;
          if (W > 9.6) _ = "#2b1a10";
          else {
            const K = (-p * 0.6 - A) / 10;
            ((_ =
              W > 8.4 && A > 2
                ? g[0]
                : K > 0.55
                  ? g[3]
                  : K > 0.15
                    ? g[2]
                    : K > -0.45
                      ? g[1]
                      : g[0]),
              p > -7 && p < -4 && A > -8 && A < -6 && (_ = "#fffbe8"));
          }
          i(f, y, 1, 1, _);
        }
    });
  }
  const ta = {
      gold: U(["#b87a10", "#e8a830", "#ffd25a", "#fff0a0"]),
      green: U(["#3e7a24", "#6aa83a", "#9ed36a", "#d8f2a8"]),
    },
    ya = {};
  for (const g of ["wood", "paper", "gold", "dark", "green"]) ya[g] = I(g);
  const Sa = new WeakMap();
  function F(g) {
    let i = Sa.get(g);
    if (i) return i;
    i = l(g.width, g.height);
    const y = i.getContext("2d");
    return (
      y.drawImage(g, 0, 0),
      (y.globalCompositeOperation = "source-in"),
      (y.fillStyle = "#1a1430"),
      y.fillRect(0, 0, i.width, i.height),
      Sa.set(g, i),
      i
    );
  }
  const h = T(
      c(8, 5, (g) => {
        (g(1, 0, 6, 5, "#3f9a44"),
          g(0, 1, 8, 3, "#3f9a44"),
          g(1, 1, 4, 2, "#62b04c"),
          g(4, 2, 4, 1, "#2a6e30"));
      }),
      "#1a4a22",
    ),
    b = T(
      c(4, 4, (g) => {
        (g(1, 0, 2, 4, "#ff9ac0"), g(0, 1, 4, 2, "#ff9ac0"), g(1, 1, 2, 2, "#ffe07a"));
      }),
      "#8a3a5a",
    );
  function v(g, i, y, f, p, A, W) {
    for (let _ = -p; _ <= p; _++)
      for (let K = -f; K <= f; K++) {
        const oa = (K * K) / (f * f) + (_ * _) / (p * p);
        if (oa > 1.05) continue;
        const B = ((-K / f) * 0.7 - _ / p) * 0.6 + k(i + K, y + _, W) * 0.35 - 0.1;
        let sa = B > 0.5 ? A[4] : B > 0.18 ? A[3] : B > -0.25 ? A[2] : A[1];
        (oa > 0.72 && K / f + _ / p > 0.5 && (sa = A[0]), g(i + K, y + _, 1, 1, sa));
      }
  }
  const w = ["#3a3c44", "#5a5d66", "#7c7f88", "#a0a3ac", "#c8cbd2"],
    P = [0, 1, 2].map((g) =>
      T(
        c(16, 13, (i) => {
          const y = M(g * 71 + 5);
          g === 2
            ? (v(i, 5, 8, 4, 3, w, 3), v(i, 10, 6, 5, 5, w, 4))
            : v(i, 8, 7, 6 + g, 5 - g, w, g);
          for (let f = 0; f < 2; f++) {
            let p = 5 + Math.floor(y() * 6),
              A = 5 + Math.floor(y() * 3);
            for (let W = 0; W < 3; W++) (i(p, A, 1, 1, "#4a4c54"), (p += y() < 0.5 ? 1 : 0), A++);
          }
        }),
        "#24222a",
      ),
    ),
    aa = P.map((g) => {
      const i = l(g.width, g.height),
        y = i.getContext("2d");
      y.drawImage(g, 0, 0);
      for (let f = 0; f < 9; f++) {
        const p = 4 + ((k(f, 1, 9) * 9) | 0),
          A = 2 + ((k(f, 2, 9) * 3) | 0);
        ((y.fillStyle = f % 2 ? "#5a8a3a" : "#7aaa4a"), y.fillRect(p, A, 2, 1));
      }
      return i;
    }),
    ha = [
      ["#183a18", "#2a5e26", "#3f8434", "#62a848", "#8ccc60"],
      ["#143214", "#245222", "#36762e", "#529a40", "#7cc058"],
      ["#3e3010", "#6a5420", "#927a30", "#b89c44", "#dcc060"],
      ["#4a5258", "#6a747a", "#8c969c", "#b0bac0", "#e8eef2"],
    ].map((g, i) =>
      [0, 1, 2].map((y) =>
        T(
          c(15, 14, (f) => {
            const p = M(i * 31 + y * 7 + 3),
              A = 9 + y;
            v(f, 7, 11, 6, 2, g, y);
            for (let W = 0; W < A; W++) {
              let _ = 2 + p() * 11,
                K = 12;
              const oa = 4 + Math.floor(p() * 8),
                B = (p() - 0.5) * 0.9,
                sa = p() < 0.35;
              for (let ia = 0; ia < oa; ia++) {
                _ += B * (ia / oa);
                const Ca = ia > oa - 2 ? g[4] : ia > oa * 0.55 ? g[3] : ia > 1 ? g[2] : g[1];
                (f(Math.round(_), K - ia, sa ? 2 : 1, 1, Ca),
                  sa && f(Math.round(_) + 1, K - ia, 1, 1, ia > oa * 0.55 ? g[2] : g[1]));
              }
            }
            y === 0 &&
              i < 2 &&
              (f(4, 3, 1, 1, i ? "#ffe066" : "#ffffff"),
              f(3, 4, 3, 1, i ? "#ffe066" : "#ffffff"),
              f(4, 4, 1, 1, "#f3a43a"));
          }),
          g[0],
        ),
      ),
    );
  (Object.assign(spriteLib, { rocks2: P, moss: aa, weeds2: ha }),
    Object.assign(spriteLib, {
      orbs: ta,
      trees2: R,
      blades: z,
      frames: ya,
      sil: F,
      lily: h,
      lilyF: b,
      h3: k,
    }));
})();
(() => {
  const { cnv: l, paint: c, outline: T, disc: M, person: k, FARMER: d, flip: x } = spriteLib;
  spriteLib.h3;
  function Z(f, p, A, W, _, K, oa, B) {
    for (let sa = W; sa <= _; sa++) {
      const ia = (sa - W) / (_ - W),
        Ca = Math.round(p + B * (1 - ia)),
        Fa = Math.round(A - B * (1 - ia));
      f(Ca, sa, Fa - Ca, 1, Math.floor((sa - W) / 3) % 2 ? oa : K);
    }
    for (let sa = W + 3; sa < _; sa += 3)
      for (let ia = p + (sa % 2) * 4; ia < A; ia += 8) f(ia, sa, 1, 2, oa);
  }
  function G(f, p, A, W, _, K = "#9fd8f2") {
    (f(p, A, W, _, "#4a2c16"),
      f(p + 1, A + 1, W - 2, _ - 2, K),
      f(p + 1, A + 1, Math.max(1, (W - 2) >> 1), 2, "#d6f0fb"),
      f(p + (W >> 1), A + 1, 1, _ - 2, "#4a2c16"),
      f(p + 1, A + (_ >> 1), W - 2, 1, "#4a2c16"));
  }
  function R(f, p, A, W, _, K) {
    for (let oa = W; oa < W + K; oa++) {
      const B = p + _,
        sa = A - _;
      f(B - (oa - W), oa, sa - B + 2 * (oa - W), 1, "#f4f8fb");
    }
  }
  function va(f) {
    return T(
      c(72, 62, (p) => {
        p(4, 28, 64, 34, "#8a8c94");
        for (let A = 30; A < 60; A += 5)
          for (let W = 4 + ((A / 5) % 2) * 5; W < 68; W += 10)
            (p(W, A, 9, 4, "#9ea1a8"), p(W, A, 9, 1, "#b8bbc2"), p(W + 8, A, 1, 4, "#6d7077"));
        (Z(p, 0, 72, 6, 30, "#3e4a5a", "#2e3846", 14),
          p(0, 30, 72, 2, "#1e2630"),
          f === 3 && R(p, 0, 72, 6, 14, 6),
          p(50, 0, 10, 18, "#6d6066"),
          p(50, 0, 10, 2, "#4a4048"),
          p(52, 3, 6, 2, "#ff8a3a"),
          p(24, 40, 22, 22, "#2b1a10"),
          p(26, 42, 18, 20, "#5a2a10"),
          p(28, 50, 14, 10, "#ff8a3a"),
          p(30, 52, 10, 6, "#ffd060"),
          p(24, 40, 22, 2, "#4a2c16"),
          G(p, 8, 38, 12, 11),
          G(p, 52, 38, 12, 11),
          p(46, 32, 1, 6, "#3a2010"),
          p(42, 38, 10, 6, "#5a3418"),
          p(44, 39, 6, 2, "#9ea1a8"),
          p(43, 41, 8, 2, "#7d7f86"));
      }),
    );
  }
  function z(f) {
    return T(
      c(88, 62, (p) => {
        p(4, 26, 80, 36, "#b8402e");
        for (let A = 6; A < 84; A += 6) p(A, 26, 1, 36, "#9a3424");
        (p(4, 26, 80, 2, "#f0e6d8"), p(4, 58, 80, 4, "#6a4a3a"));
        for (let A = 4; A <= 27; A++) {
          const W = (A - 4) / 23,
            _ = Math.round(18 - 18 * W),
            K = Math.round(70 + 18 * W);
          p(_, A, K - _, 1, Math.floor((A - 4) / 3) % 2 ? "#5a3226" : "#6e3e2e");
        }
        (p(0, 26, 88, 2, "#3e2018"),
          f === 3 && R(p, 0, 88, 4, 18, 6),
          p(32, 34, 24, 28, "#f0e6d8"),
          p(34, 36, 20, 26, "#a8382a"));
        for (let A = 0; A < 20; A++)
          (p(34 + A, 36 + Math.round(A * 1.3), 2, 1, "#f0e6d8"),
            p(53 - A, 36 + Math.round(A * 1.3), 2, 1, "#f0e6d8"));
        (p(43, 36, 2, 26, "#f0e6d8"),
          G(p, 10, 36, 12, 11),
          G(p, 66, 36, 12, 11),
          p(38, 10, 12, 10, "#f0e6d8"),
          p(40, 12, 8, 6, "#3a2010"),
          p(6, 52, 14, 10, "#e8c060"),
          p(6, 52, 14, 2, "#f8e090"));
        for (let A = 8; A < 20; A += 3) p(A, 54, 1, 8, "#c89a40");
      }),
    );
  }
  function I(f) {
    return T(
      c(104, 78, (p) => {
        p(6, 42, 92, 36, "#efe6d2");
        for (let A = 46; A < 76; A += 4) p(6, A, 92, 1, "#e0d4ba");
        for (const A of [10, 30, 66, 86])
          (p(A, 44, 6, 34, "#ffffff"), p(A + 5, 44, 1, 34, "#d0c6b0"));
        (Z(p, 0, 104, 22, 44, "#3a5a8a", "#2c4670", 18),
          p(0, 44, 104, 2, "#1e3050"),
          f === 3 && R(p, 0, 104, 22, 18, 5),
          p(40, 4, 24, 40, "#efe6d2"),
          p(40, 4, 24, 2, "#c8bca4"));
        for (let A = 0; A < 6; A++) p(38 + A, 4 - A, 28 - 2 * A, 1, "#2c4670");
        (M(p, 52, 18, 7, "#5a3418"),
          M(p, 52, 18, 6, "#fffaf0"),
          p(52, 13, 1, 5, "#2b1a10"),
          p(52, 18, 4, 1, "#2b1a10"),
          p(51, -6, 1, 10, "#6b4224"),
          p(52, -6, 8, 5, "#e8553a"),
          p(52, -4, 8, 1, "#ffd25a"),
          p(44, 56, 16, 22, "#5a3418"),
          p(46, 58, 12, 20, "#8a5a32"),
          p(51, 58, 2, 20, "#5a3418"),
          p(54, 66, 2, 2, "#ffd25a"));
        for (const A of [18, 74]) G(p, A, 52, 12, 14);
        p(40, 76, 24, 2, "#b8b0a0");
      }),
    );
  }
  function U(f, p, A, W, _) {
    return T(
      c(70, 58, (K) => {
        K(6, 28, 58, 30, p);
        for (let oa = 31; oa < 56; oa += 4) K(6, oa, 58, 1, "rgba(0,0,0,.08)");
        (K(6, 54, 58, 4, "#8a8a8a"),
          Z(K, 0, 70, 4, 30, A, W, 14),
          K(0, 30, 70, 2, "#2b1a10"),
          f === 3 && R(K, 0, 70, 4, 14, 6),
          K(28, 38, 14, 20, "#4a2c16"),
          K(30, 40, 10, 18, _),
          K(37, 48, 2, 2, "#ffd25a"),
          G(K, 10, 36, 12, 11),
          G(K, 48, 36, 12, 11),
          K(9, 47, 14, 3, "#8a5a32"),
          K(47, 47, 14, 3, "#8a5a32"));
        for (let oa = 0; oa < 4; oa++)
          (K(10 + oa * 3, 45, 2, 2, ["#ff7aa8", "#ffd25a", "#ffffff", "#ff7aa8"][oa]),
            K(48 + oa * 3, 45, 2, 2, ["#9ab8ff", "#ffd25a", "#ff7aa8", "#ffffff"][oa]));
        polishHouse(K, f, W);
      }),
    );
  }
  function ta(f) {
    return T(
      c(72, 60, (p) => {
        p(4, 24, 64, 36, "#a83a2a");
        for (let A = 6; A < 68; A += 5) p(A, 24, 1, 36, "#8e3022");
        (p(4, 24, 64, 2, "#f0e6d8"), p(4, 56, 64, 4, "#5a3a2a"));
        for (let A = 2; A <= 25; A++) {
          const W = (A - 2) / 23,
            _ = Math.round(14 - 14 * W),
            K = Math.round(58 + 14 * W);
          p(_, A, K - _, 1, Math.floor((A - 2) / 3) % 2 ? "#4a2a20" : "#5e3628");
        }
        (p(0, 24, 72, 2, "#2e1a12"),
          f === 3 && R(p, 0, 72, 2, 14, 6),
          p(22, 32, 28, 28, "#f0e6d8"),
          p(24, 34, 11, 26, "#2b1a10"),
          p(37, 34, 11, 26, "#2b1a10"),
          p(24, 34, 11, 26, "#8e3022"),
          p(37, 34, 11, 26, "#8e3022"));
        for (let A = 0; A < 11; A++)
          (p(24 + A, 34 + Math.round(A * 2.3), 1, 2, "#f0e6d8"),
            p(47 - A, 34 + Math.round(A * 2.3), 1, 2, "#f0e6d8"));
        (p(30, 8, 12, 10, "#f0e6d8"),
          p(32, 10, 8, 6, "#3a2010"),
          G(p, 6, 34, 10, 10),
          G(p, 56, 34, 10, 10));
      }),
    );
  }
  const ya = {},
    Sa = {
      herreria: va,
      ganaderia: z,
      ayunt: I,
      establo: ta,
      casaL: (f) => U(f, "#f6d8e0", "#c8506a", "#a83a54", "#7a4a8a"),
      casaT: (f) => U(f, "#d8e8f0", "#3a7a8a", "#2a5a6a", "#3a5a8a"),
    };
  function F(f, p) {
    const A = f + p;
    return ya[A] || (ya[A] = Sa[f](p));
  }
  const h = T(
      c(14, 26, (f) => {
        (f(3, 20, 8, 6, "#9ea1a8"),
          f(3, 20, 8, 1, "#c8cbd2"),
          f(5, 6, 4, 14, "#b8bbc2"),
          M(f, 7, 4, 3, "#c8cbd2"),
          f(2, 9, 3, 2, "#b8bbc2"),
          f(9, 9, 3, 2, "#b8bbc2"),
          f(1, 7, 2, 3, "#b8bbc2"),
          f(6, 3, 1, 1, "#ffffff"),
          f(8, 6, 1, 14, "#8a8c94"));
      }),
    ),
    b = [0, 1].map((f) =>
      T(
        c(16, 10, (p) => {
          if (
            (p(0, 2, 16, 8, "#8a5a32"),
            p(0, 2, 16, 1, "#c48a52"),
            p(2, 3, 12, 4, f ? "#d8b850" : "#4a2c16"),
            f)
          )
            for (let A = 0; A < 6; A++) p(3 + A * 2, 3, 1, 2, "#f0d070");
          (p(1, 8, 2, 2, "#5a3418"), p(13, 8, 2, 2, "#5a3418"));
        }),
      ),
    ),
    v = T(
      c(8, 18, (f) => {
        (f(2, 0, 4, 18, "#a06a38"),
          f(2, 0, 4, 1, "#d9a46a"),
          f(5, 1, 1, 17, "#7a4a26"),
          f(0, 4, 8, 2, "#c48a52"),
          f(0, 11, 8, 2, "#c48a52"));
      }),
    ),
    w = T(
      c(18, 10, (f) => {
        (f(0, 2, 18, 3, "#a06a38"),
          f(0, 2, 18, 1, "#d9a46a"),
          f(1, 5, 2, 5, "#5a3418"),
          f(15, 5, 2, 5, "#5a3418"),
          f(0, 0, 18, 1, "#8a5a32"));
      }),
    );
  function P(f) {
    return T(
      c(20, 15, (p) => {
        const A = f ? [3, 6, 12, 15] : [4, 5, 13, 14];
        A.forEach((W, i) => {
          const far = i % 2 === 1;
          p(W, 11, 2, 3, far ? "#cfc6b8" : "#e8e0d4");
          p(W, 14, 2, 1, "#4a3a30");
        });
        (p(2, 4, 15, 8, "#fffaf0"),
          p(3, 4, 13, 1, "#ffffff"),
          p(2, 10, 15, 2, "#e0d6c4"),
          p(2, 11, 15, 1, "#cfc6b8"),
          p(5, 5, 4, 3, "#2b2a30"),
          p(6, 5, 2, 1, "#4a4a52"),
          p(4, 6, 1, 1, "#2b2a30"),
          p(11, 7, 4, 3, "#2b2a30"),
          p(12, 7, 2, 1, "#4a4a52"),
          p(3, 9, 2, 2, "#2b2a30"),
          p(1, 5, 1, 6, "#e8e0d4"),
          p(0, 10, 2, 2, "#2b2a30"),
          p(8, 12, 3, 2, "#f2a0a8"),
          p(9, 14, 1, 1, "#d88890"),
          p(15, 2, 5, 6, "#fffaf0"),
          p(15, 2, 2, 3, "#2b2a30"),
          p(17, 6, 3, 3, "#f2a0a8"),
          p(19, 7, 1, 1, "#c87880"),
          p(18, 4, 1, 1, "#2b1a10"),
          p(14, 3, 2, 1, "#e8e0d4"),
          p(14, 4, 1, 1, "#2b2a30"),
          p(16, 0, 1, 2, "#f0e6c0"),
          p(18, 0, 1, 2, "#f0e6c0"));
      }),
    );
  }
  function aa(f, p) {
    return T(
      c(17, 14, (A) => {
        const W = f ? [3, 6, 10, 13] : [4, 5, 11, 12];
        W.forEach((_, i) => {
          A(_, 10, 2, 3, i % 2 ? "#2a2228" : "#3a3038");
          A(_, 13, 2, 1, "#1a1418");
        });
        (p
          ? (A(3, 5, 11, 6, "#f0e8dc"), A(3, 9, 11, 2, "#d8ccb8"), A(4, 6, 3, 1, "#f4d0c8"), A(8, 7, 4, 1, "#e6dccb"))
          : (M(A, 5, 6, 3, "#fffaf0"),
            M(A, 9, 5, 4, "#fffaf0"),
            M(A, 12, 7, 3, "#fffaf0"),
            A(3, 8, 11, 3, "#ece4d6"),
            M(A, 6, 9, 2, "#e6dccb"),
            M(A, 11, 9, 2, "#e6dccb"),
            A(6, 3, 2, 1, "#ffffff"),
            A(9, 2, 3, 1, "#ffffff"),
            A(2, 6, 1, 2, "#fffaf0")),
          A(13, 3, 4, 5, "#3a3038"),
          A(12, 4, 2, 1, "#2a2228"),
          A(15, 4, 1, 1, "#ffffff"),
          A(16, 6, 1, 1, "#6a5a60"),
          A(13, 2, 2, 2, "#fffaf0"));
      }),
    );
  }
  const na = {
    vaca: { right: [P(0), P(1)] },
    oveja: { right: [aa(0, 0), aa(1, 0)] },
    ovejaP: { right: [aa(0, 1), aa(1, 1)] },
  };
  for (const f in na) na[f].left = na[f].right.map(x);
  const ha = {
      ernesto: {
        ...d,
        h: "#4a3020",
        H: "#2e1c10",
        j: "#6a4830",
        r: "#c8c0b8",
        b: "#4a4a5a",
        B: "#34343e",
        l: "#6a6a7a",
        c: "#ecebe6",
        C: "#c8c6be",
        y: "#c8a040",
      },
      lucia: {
        ...d,
        h: "#d0582a",
        H: "#a8401a",
        j: "#f08a4a",
        r: "#d0582a",
        b: "#d86aa0",
        B: "#b04a80",
        l: "#f090c0",
        c: "#fff0f4",
        C: "#e8c8d4",
        y: "#ffffff",
      },
      tomas: {
        ...d,
        h: "#2f6a9a",
        H: "#1f4a70",
        j: "#4f8aba",
        r: "#3a2a20",
        b: "#6a8a5a",
        B: "#4a6a3e",
        l: "#8aaa78",
        c: "#e8c070",
        C: "#c09a48",
        y: "#2b1a10",
      },
      marta: {
        ...d,
        h: "#a82a1c",
        H: "#801c10",
        j: "#d0483a",
        r: "#2b1a10",
        b: "#5a4a40",
        B: "#3e322a",
        l: "#7a685c",
        c: "#c8a080",
        C: "#a07a5a",
        y: "#9ea1a8",
        s: "#d8a078",
        S: "#b07a54",
      },
      julian: {
        ...d,
        h: "#e0c070",
        H: "#b89848",
        j: "#f8e098",
        r: "#6b3d1e",
        b: "#7a5a3a",
        B: "#5a3e24",
        l: "#9a7a52",
        c: "#5aa05a",
        C: "#3e7a3e",
        y: "#ffd25a",
      },
    },
    g = {};
  for (const f in ha) g[f] = k(ha[f]);
  const i = {
    leche: T(
      c(10, 12, (f) => {
        (f(2, 3, 6, 9, "#fffaf0"),
          f(3, 0, 4, 3, "#e8e0d4"),
          f(2, 3, 6, 1, "#4f93d6"),
          f(2, 6, 6, 3, "#4f93d6"),
          f(3, 7, 2, 1, "#ffffff"),
          f(7, 4, 1, 8, "#d8d0c4"));
      }),
    ),
    lana: T(
      c(12, 11, (f) => {
        (M(f, 4, 6, 3, "#fffaf0"),
          M(f, 8, 5, 3, "#fffaf0"),
          f(2, 6, 9, 4, "#f0e8dc"),
          f(4, 3, 2, 1, "#ffffff"));
      }),
    ),
    pezS: T(
      c(12, 7, (f) => {
        (f(2, 2, 7, 3, "#8ab8d8"),
          f(3, 1, 5, 5, "#8ab8d8"),
          f(9, 1, 3, 5, "#6a98b8"),
          f(3, 2, 1, 1, "#2b1a10"),
          f(4, 4, 4, 1, "#d8eef8"));
      }),
    ),
    pezM: T(
      c(14, 8, (f) => {
        (f(2, 2, 9, 4, "#e0a050"),
          f(3, 1, 7, 6, "#e0a050"),
          f(11, 1, 3, 6, "#c08030"),
          f(3, 2, 1, 1, "#2b1a10"),
          f(4, 5, 6, 1, "#f8d8a0"),
          f(6, 1, 3, 1, "#c08030"));
      }),
    ),
    pezL: T(
      c(16, 9, (f) => {
        (f(2, 2, 11, 5, "#6a8a6a"),
          f(3, 1, 9, 7, "#6a8a6a"),
          f(13, 1, 3, 7, "#4a6a4a"),
          f(3, 3, 1, 1, "#2b1a10"),
          f(4, 6, 8, 1, "#c8d8b8"));
        for (let p = 5; p < 12; p += 2) f(p, 3, 1, 1, "#4a6a4a");
      }),
    ),
    cobre: T(
      c(10, 9, (f) => {
        (M(f, 5, 5, 4, "#b8683a"), f(3, 3, 2, 2, "#e89a6a"), f(6, 6, 2, 1, "#8a4a2a"));
      }),
    ),
    plata: T(
      c(10, 9, (f) => {
        (M(f, 5, 5, 4, "#b8bcc8"), f(3, 3, 2, 2, "#ffffff"), f(6, 6, 2, 1, "#8a8e9a"));
      }),
    ),
    oro: T(
      c(10, 9, (f) => {
        (M(f, 5, 5, 4, "#f0c030"), f(3, 3, 2, 2, "#fff4a0"), f(6, 6, 2, 1, "#b88a10"));
      }),
    ),
    cana: T(
      c(10, 10, (f) => {
        for (let p = 0; p < 8; p++) f(1 + p, 9 - p, 1, 1, "#c48a52");
        (f(8, 1, 1, 1, "#8a5a32"),
          f(9, 2, 1, 6, "#e8e8e8"),
          f(9, 8, 1, 1, "#e8553a"),
          f(2, 6, 2, 2, "#4a4a52"));
      }),
    ),
    ordenadora: T(
      c(10, 10, (f) => {
        (f(2, 3, 6, 7, "#c8cbd2"),
          f(2, 3, 6, 1, "#ffffff"),
          f(3, 0, 1, 3, "#7d7f86"),
          f(6, 0, 1, 3, "#7d7f86"),
          f(3, 6, 4, 2, "#9ea1a8"));
      }),
    ),
    tijeras: T(
      c(10, 10, (f) => {
        for (let p = 0; p < 6; p++)
          (f(4 + p, 4 - (p >> 1), 1, 1, "#c8cbd2"), f(4 + p, 5 + (p >> 1), 1, 1, "#c8cbd2"));
        (f(1, 2, 3, 3, "#e8553a"),
          f(1, 6, 3, 3, "#e8553a"),
          f(2, 3, 1, 1, "#2b1a10"),
          f(2, 7, 1, 1, "#2b1a10"));
      }),
    ),
    forraje: T(
      c(12, 11, (f) => {
        (f(1, 3, 10, 8, "#e0c060"), f(1, 3, 10, 1, "#f8e090"));
        for (let p = 2; p < 11; p += 2) f(p, 4, 1, 7, "#c09a40");
        f(1, 6, 10, 1, "#8a5a32");
      }),
    ),
    pastel: T(
      c(12, 10, (f) => {
        (f(1, 4, 10, 6, "#f0d0a0"),
          f(1, 4, 10, 2, "#fff4f8"),
          f(1, 9, 10, 1, "#c89a6a"),
          f(3, 2, 1, 2, "#ffd25a"),
          f(6, 1, 1, 3, "#ffd25a"),
          f(9, 2, 1, 2, "#ffd25a"),
          f(4, 5, 2, 1, "#e8553a"),
          f(8, 5, 2, 1, "#e8553a"));
      }),
    ),
    corazon: T(
      c(9, 8, (f) => {
        (f(1, 1, 3, 3, "#e8414a"),
          f(5, 1, 3, 3, "#e8414a"),
          f(1, 3, 7, 2, "#e8414a"),
          f(2, 5, 5, 1, "#e8414a"),
          f(3, 6, 3, 1, "#e8414a"),
          f(2, 1, 1, 1, "#ff9aa0"));
      }),
    ),
    vaca: null,
    oveja: null,
  };
  ((i.vaca = na.vaca.right[0]), (i.oveja = na.oveja.right[0]));
  const y = c(4, 5, (f) => {
    (f(1, 0, 2, 2, "#e8414a"), f(0, 2, 4, 2, "#ffffff"), f(1, 4, 2, 1, "#2b1a10"));
  });
  (Object.assign(spriteLib, {
    building: (id, season) => HD_ART[id] || F(id, season),
    hd: (id) => HD_ART[id],
    statue: h,
    trough: b,
    fenceV: v,
    bench: w,
    animals: na,
    npcs: g,
    ICON3: i,
    bobber: y,
  }),
    Object.assign(spriteLib.TOOLART, { cana: i.cana, ordenadora: i.ordenadora, tijeras: i.tijeras }));
})();
(() => {
  const { cnv: l, paint: c, outline: T, disc: M, flip: k } = spriteLib,
    d = T(
      c(14, 9, (v) => {
        (v(1, 4, 12, 2, "#8a5a32"),
          v(1, 4, 12, 1, "#b07a48"),
          v(4, 1, 2, 4, "#8a5a32"),
          v(9, 5, 2, 3, "#8a5a32"),
          v(5, 0, 2, 1, "#5aa83a"),
          v(11, 7, 2, 1, "#5aa83a"));
      }),
    ),
    x = T(
      c(16, 13, (v) => {
        (v(2, 4, 12, 9, "#7a4a26"),
          v(2, 4, 3, 9, "#9a6a3a"),
          v(11, 4, 3, 9, "#5a3418"),
          M(v, 8, 4, 6, "#c8975a"),
          M(v, 8, 4, 4, "#b08048"),
          M(v, 8, 4, 2, "#c8975a"),
          v(8, 4, 1, 1, "#8a5a32"),
          v(0, 11, 4, 2, "#5a3418"),
          v(12, 11, 4, 2, "#5a3418"));
      }),
    ),
    Z = (v) =>
      T(
        c(22, 48, (w) => {
          (w(2, 10, 18, 38, "#c8cbd2"), w(2, 10, 4, 38, "#e4e6ea"), w(15, 10, 5, 38, "#9ea1a8"));
          for (let P = 14; P < 46; P += 6) w(2, P, 18, 1, "#8a8c94");
          (M(w, 11, 10, 9, "#b8402e"),
            w(2, 10, 18, 3, "#b8402e"),
            M(w, 9, 7, 3, "#d8604a"),
            v === 3 && M(w, 11, 6, 6, "#f4f8fb"),
            w(8, 34, 6, 12, "#5a3418"),
            w(9, 35, 4, 11, "#8a5a32"));
        }),
      ),
    G = (v) =>
      T(
        c(14, 11, (w) => {
          const P = v ? [2, 5, 9, 11] : [3, 4, 9, 10];
          P.forEach((aa, i) => {
            w(aa, 8, 2, 3, i % 2 ? "#7a4a22" : "#8a5228");
            w(aa, 10, 2, 1, "#f0d8b0");
          });
          (w(2, 4, 10, 5, "#c07838"),
            w(3, 4, 8, 1, "#d89050"),
            w(2, 7, 10, 1, "#a0602a"),
            w(4, 5, 3, 2, "#a0602a"),
            w(9, 1, 5, 5, "#c07838"),
            w(10, 0, 2, 2, "#8a5228"),
            w(9, 2, 1, 3, "#8a5228"),
            w(13, 3, 1, 2, "#2b1a10"),
            w(11, 2, 1, 1, "#2b1a10"),
            w(11, 4, 3, 2, "#f0d8b0"),
            w(0, v ? 2 : 3, 2, 2, "#c07838"),
            w(0, v ? 1 : 2, 1, 1, "#f0d8b0"),
            w(5, 5, 3, 2, "#f0d8b0"));
        }),
      ),
    R = T(
      c(12, 12, (v) => {
        (v(2, 5, 7, 7, "#c07838"),
          v(3, 5, 5, 1, "#d89050"),
          v(3, 7, 4, 4, "#f0d8b0"),
          v(5, 0, 6, 6, "#c07838"),
          v(5, 0, 2, 2, "#8a5228"),
          v(4, 1, 1, 3, "#8a5228"),
          v(8, 4, 3, 2, "#f0d8b0"),
          v(10, 3, 1, 2, "#2b1a10"),
          v(8, 2, 1, 1, "#2b1a10"),
          v(0, 10, 3, 2, "#c07838"),
          v(0, 9, 1, 1, "#f0d8b0"),
          v(3, 10, 2, 2, "#8a5228"),
          v(7, 10, 2, 2, "#8a5228"));
      }),
    ),
    va = (v) =>
      T(
        c(26, 21, (w) => {
          const P = v ? [4, 8, 16, 20] : [5, 7, 17, 19];
          P.forEach((aa, i) => {
            w(aa, 13, 2, 6, i % 2 ? "#5a3018" : "#6a3a1e");
            w(aa, 18, 2, 1, "#e8e0d0");
            w(aa, 19, 2, 2, "#2b1a10");
          });
          (w(3, 6, 19, 9, "#8a4a24"),
            w(4, 6, 17, 1, "#b06a38"),
            w(3, 6, 19, 2, "#a8602e"),
            w(3, 12, 19, 3, "#6a3a1e"),
            w(14, 8, 6, 5, "#9a5428"),
            w(18, 1, 5, 9, "#8a4a24"),
            w(19, 1, 2, 7, "#a8602e"),
            w(20, 0, 6, 5, "#8a4a24"),
            w(21, 0, 4, 1, "#a8602e"),
            w(23, 4, 3, 2, "#c8975a"),
            w(25, 4, 1, 1, "#3a2010"),
            w(22, 1, 1, 1, "#2b1a10"),
            w(23, 1, 1, 1, "#ffffff"),
            w(19, 0, 2, 2, "#6a3a1e"),
            w(16, 1, 3, 8, "#2b1a10"),
            w(15, 3, 1, 5, "#3a2410"),
            w(0, 6, 4, 2, "#2b1a10"),
            w(0, 7, 2, 7, "#2b1a10"),
            w(1, 12, 2, 3, "#1a1008"),
            w(9, 7, 7, 4, "#5a3418"),
            w(9, 7, 7, 1, "#8a5a32"),
            w(11, 10, 3, 1, "#d4a24a"),
            w(12, 11, 1, 2, "#d4a24a"));
        }),
      ),
    z = [0, 1].map((v) =>
      T(
        c(7, 7, (w) => {
          (w(1, 2, 5, 4, "#ffe066"),
            w(3, 0, 3, 3, "#ffe066"),
            w(5, 1, 1, 1, "#2b1a10"),
            w(6, 1, 1, 1, "#f3a43a"),
            w(2, 6, 1, 1, "#f3a43a"),
            w(4, 6, 1, 1, "#f3a43a"),
            v && w(0, 3, 1, 2, "#f8d040"));
        }),
      ),
    ),
    I = [0, 1].map((v) =>
      T(
        c(14, 14, (w) => {
          (w(1, 4, 12, 10, "#d8d0c4"),
            w(1, 4, 12, 2, "#f0eadf"),
            w(3, 7, 8, 5, v ? "#ffcf70" : "#8a8c94"),
            v && M(w, 7, 9, 2, "#fffaf0"),
            w(5, 0, 4, 4, "#b8402e"),
            w(6, 1, 2, 2, v ? "#ffe066" : "#6a2a20"));
        }),
      ),
    ),
    U = c(5, 9, (v) => {
      (v(1, 6, 2, 3, "rgba(255,255,255,.5)"),
        v(2, 3, 2, 3, "rgba(255,255,255,.4)"),
        v(1, 0, 2, 3, "rgba(255,255,255,.3)"));
    }),
    ta = {
      hoz: T(
        c(10, 10, (v) => {
          for (let w = 0; w < 6; w++) v(1 + w, 9 - w, 1, 1, "#c48a52");
          (v(6, 1, 3, 1, "#c8cbd2"),
            v(8, 2, 2, 1, "#c8cbd2"),
            v(9, 3, 1, 2, "#c8cbd2"),
            v(5, 2, 2, 1, "#e8eaee"));
        }),
      ),
      hacha: T(
        c(10, 10, (v) => {
          for (let w = 0; w < 7; w++) v(1 + w, 9 - w, 1, 1, "#c48a52");
          (v(5, 0, 3, 5, "#9ea1a8"), v(4, 1, 1, 3, "#c8cbd2"), v(7, 1, 2, 3, "#7d7f86"));
        }),
      ),
      cepillo: T(
        c(10, 10, (v) => {
          (v(1, 2, 8, 4, "#c48a52"), v(1, 2, 8, 1, "#e0aa70"));
          for (let w = 1; w < 9; w += 2) v(w, 6, 1, 3, "#f0e6d0");
        }),
      ),
      medicina: T(
        c(8, 11, (v) => {
          (v(2, 0, 4, 2, "#8a8c94"),
            v(1, 2, 6, 9, "#e8f4ff"),
            v(1, 5, 6, 3, "#e8414a"),
            v(3, 5, 2, 3, "#ffffff"),
            v(1, 6, 6, 1, "#ffffff"));
        }),
      ),
      bebida: T(
        c(7, 11, (v) => {
          (v(2, 0, 3, 2, "#c8cbd2"),
            v(1, 2, 5, 9, "#4caf3c"),
            v(1, 2, 2, 9, "#86d65e"),
            v(2, 6, 3, 2, "#ffe066"));
        }),
      ),
      baya: T(
        c(10, 10, (v) => {
          (M(v, 5, 6, 3, "#c83ac8"),
            v(3, 4, 2, 2, "#f0a0f0"),
            v(4, 0, 2, 3, "#4caf3c"),
            v(6, 1, 2, 1, "#4caf3c"));
        }),
      ),
      madera: T(
        c(12, 9, (v) => {
          (v(0, 1, 12, 3, "#a06a38"),
            v(0, 5, 12, 3, "#8a5a32"),
            v(0, 1, 12, 1, "#c48a52"),
            M(v, 1, 2, 1, "#e0b070"),
            M(v, 1, 6, 1, "#e0b070"));
        }),
      ),
      mochila: T(
        c(11, 12, (v) => {
          (v(1, 3, 9, 9, "#8a5a32"),
            v(1, 3, 9, 2, "#a87444"),
            v(3, 0, 5, 3, "#5a3418"),
            v(3, 6, 5, 3, "#c48a52"),
            v(5, 7, 1, 1, "#ffd25a"));
        }),
      ),
      perro: R,
      caballo: va(0),
      pasto: T(
        c(10, 10, (v) => {
          for (const [w, P] of [
            [1, 6],
            [3, 9],
            [5, 7],
            [7, 9],
            [9, 5],
          ])
            (v(w, 10 - P, 1, P, "#4caf3c"), v(w, 10 - P, 1, 1, "#86d65e"));
        }),
      ),
    },
    ya = { right: [G(0), G(1)], left: [k(G(0)), k(G(1))], sit: R, sitL: k(R) },
    Sa = { right: [va(0), va(1)], left: [k(va(0)), k(va(1))] },
    F = { right: z, left: z.map(k) },
    h = {};
  (Object.assign(spriteLib, {
    branch: d,
    stump: x,
    siloS: (v) => h[v] || (h[v] = Z(v)),
    dog: ya,
    horse: Sa,
    chicks: F,
    incub: I,
    steam: U,
    ICON4: ta,
  }),
    Object.assign(spriteLib.TOOLART, { hoz: ta.hoz, hacha: ta.hacha, cepillo: ta.cepillo }));
})();
(() => {
  const { cnv: l, paint: c, outline: T, disc: M, person: k, FARMER: d, flip: x } = spriteLib;
  function Z(g, i, y, f, p, A, W, _) {
    for (let K = f; K <= p; K++) {
      const oa = (K - f) / (p - f),
        B = Math.round(i + _ * (1 - oa)),
        sa = Math.round(y - _ * (1 - oa));
      g(B, K, sa - B, 1, Math.floor((K - f) / 3) % 2 ? W : A);
    }
    for (let K = f + 3; K < p; K += 3)
      for (let oa = i + (K % 2) * 4; oa < y; oa += 8) g(oa, K, 1, 2, W);
  }
  function G(g, i, y, f, p, A = "#9fd8f2") {
    (g(i, y, f, p, "#4a2c16"),
      g(i + 1, y + 1, f - 2, p - 2, A),
      g(i + 1, y + 1, Math.max(1, (f - 2) >> 1), 2, "#d6f0fb"),
      g(i + (f >> 1), y + 1, 1, p - 2, "#4a2c16"));
  }
  function R(g, i, y, f, p, A) {
    for (let W = f; W < f + A; W++)
      g(i + p - (W - f), W, y - i - 2 * p + 2 * (W - f), 1, "#f4f8fb");
  }
  function va(g, i, y, f, p, A) {
    (g(i, y, f, p, "#3a2010"),
      g(i + 1, y + 1, f - 2, p - 1, A),
      g(i + f - 3, y + (p >> 1), 1, 2, "#ffd25a"));
  }
  function z(g, i, y, f, p, A, W) {
    (g(i, y, f, p, "#4a2c16"), g(i + 1, y + 1, f - 2, p - 2, A), W && W(i + 1, y + 1));
  }
  const I = {
      super: (g) =>
        c(88, 62, (i) => {
          (i(4, 26, 80, 36, "#f2e6cc"),
            i(4, 58, 80, 4, "#8a8a8a"),
            Z(i, 0, 88, 6, 28, "#4a7ab8", "#3a62a0", 16),
            i(0, 28, 88, 2, "#22406a"),
            g === 3 && R(i, 0, 88, 6, 16, 5));
          for (let y = 0; y < 88; y += 8)
            (i(y, 30, 8, 6, (y / 8) % 2 ? "#ffffff" : "#4a7ab8"),
              i(y + 2, 36, 4, 2, (y / 8) % 2 ? "#ffffff" : "#4a7ab8"));
          (G(i, 8, 40, 22, 14), G(i, 58, 40, 22, 14), va(i, 36, 40, 16, 22, "#6a8ac8"));
          for (let y = 0; y < 5; y++)
            (i(10 + y * 4, 50, 3, 3, ["#e8412f", "#f6d040", "#4caf3c", "#f08a2a", "#b06ad0"][y]),
              i(60 + y * 4, 50, 3, 3, ["#f6d040", "#e8412f", "#f08a2a", "#4caf3c", "#e8412f"][y]));
          z(i, 30, 14, 28, 10, "#fff4d8", (y, f) => {
            (i(y + 4, f + 2, 4, 5, "#e8412f"),
              i(y + 11, f + 2, 4, 5, "#f6d040"),
              i(y + 18, f + 2, 4, 5, "#4caf3c"));
          });
        }),
      clinica: (g) =>
        c(72, 60, (i) => {
          i(4, 26, 64, 34, "#fbfbf6");
          for (let y = 30; y < 58; y += 4) i(4, y, 64, 1, "#e8e8e0");
          (i(4, 56, 64, 4, "#8a8a8a"),
            Z(i, 0, 72, 6, 28, "#8ac8d8", "#6aa8b8", 14),
            i(0, 28, 72, 2, "#3a6a7a"),
            g === 3 && R(i, 0, 72, 6, 14, 5),
            G(i, 8, 36, 14, 12),
            G(i, 50, 36, 14, 12),
            va(i, 28, 38, 16, 22, "#c8e8f0"),
            i(30, 8, 12, 12, "#ffffff"),
            i(34, 9, 4, 10, "#e8414a"),
            i(31, 12, 10, 4, "#e8414a"));
        }),
      iglesia: (g) =>
        c(104, 96, (i) => {
          i(10, 50, 84, 46, "#f4efe2");
          for (let y = 54; y < 94; y += 5) i(10, y, 84, 1, "#e4dcc8");
          (i(10, 92, 84, 4, "#9a9a9a"),
            Z(i, 4, 100, 30, 52, "#8a4a2a", "#6e3a20", 16),
            i(4, 52, 96, 2, "#4a2414"),
            g === 3 && R(i, 4, 100, 30, 16, 5),
            i(40, 6, 24, 46, "#f4efe2"),
            i(40, 6, 24, 2, "#d8d0bc"));
          for (let y = 0; y < 8; y++) i(38 + y, 6 - y, 28 - 2 * y, 1, "#6e3a20");
          (i(51, -10, 2, 10, "#c8a040"),
            i(48, -7, 8, 2, "#c8a040"),
            i(46, 16, 12, 14, "#4a2c16"),
            M(i, 52, 24, 4, "#c8a040"),
            i(42, 66, 20, 30, "#4a2c16"),
            i(44, 68, 16, 28, "#8a5a32"),
            i(51, 68, 2, 28, "#4a2c16"),
            M(i, 52, 66, 8, "#4a2c16"),
            M(i, 52, 66, 6, "#8a5a32"));
          for (const y of [18, 76])
            (i(y, 60, 10, 22, "#4a2c16"),
              i(y + 1, 61, 8, 20, "#9ab8e8"),
              i(y + 1, 61, 4, 10, "#e8a0c8"),
              i(y + 5, 71, 4, 10, "#f6d070"));
        }),
      biblio: (g) =>
        c(88, 62, (i) => {
          i(4, 26, 80, 36, "#b05a3a");
          for (let y = 28; y < 58; y += 4)
            for (let f = 4 + ((y / 4) % 2) * 4; f < 84; f += 8) i(f, y, 7, 3, "#c26a48");
          (i(4, 58, 80, 4, "#6a4a3a"),
            Z(i, 0, 88, 6, 28, "#3e4a3a", "#2e3a2a", 16),
            i(0, 28, 88, 2, "#1e2a1a"),
            g === 3 && R(i, 0, 88, 6, 16, 5));
          for (const y of [8, 24, 56, 72]) G(i, y, 36, 10, 14, "#f8e4a0");
          (va(i, 37, 38, 14, 24, "#4a3a6a"),
            z(i, 32, 12, 24, 10, "#fff4d8", (y, f) => {
              (i(y + 3, f + 1, 6, 7, "#3c66b8"),
                i(y + 10, f + 1, 6, 7, "#d8453a"),
                i(y + 9, f + 1, 1, 7, "#4a2c16"));
            }));
        }),
      taberna: (g) =>
        c(88, 62, (i) => {
          i(4, 26, 80, 36, "#9a6a3a");
          for (let y = 6; y < 84; y += 6) i(y, 26, 1, 36, "#7a4a26");
          (i(4, 58, 80, 4, "#5a3a22"),
            Z(i, 0, 88, 6, 28, "#6a2a1e", "#541e14", 16),
            i(0, 28, 88, 2, "#2e0e08"),
            g === 3 && R(i, 0, 88, 6, 16, 5),
            G(i, 8, 36, 18, 14, "#ffd27a"),
            G(i, 62, 36, 18, 14, "#ffd27a"),
            va(i, 36, 38, 16, 24, "#5a3418"),
            i(56, 20, 2, 10, "#3a2010"),
            z(i, 50, 30, 14, 10, "#e0aa70", (y, f) => {
              (i(y + 3, f + 1, 6, 7, "#ffd25a"),
                i(y + 3, f + 1, 6, 2, "#ffffff"),
                i(y + 9, f + 3, 2, 3, "#ffd25a"));
            }),
            i(10, 54, 8, 8, "#7a4a26"),
            i(10, 54, 8, 2, "#a06a38"),
            i(70, 54, 8, 8, "#7a4a26"),
            i(70, 54, 8, 2, "#a06a38"));
        }),
      carpin: (g) =>
        c(88, 62, (i) => {
          i(4, 26, 80, 36, "#c8975a");
          for (let y = 28; y < 58; y += 5) i(4, y, 80, 1, "#a87840");
          (i(4, 58, 80, 4, "#6a4a3a"),
            Z(i, 0, 88, 6, 28, "#5a6a3a", "#4a5a2e", 16),
            i(0, 28, 88, 2, "#2a3a1a"),
            g === 3 && R(i, 0, 88, 6, 16, 5),
            G(i, 8, 36, 14, 12),
            G(i, 66, 36, 14, 12),
            i(30, 34, 28, 28, "#3a2010"),
            i(32, 36, 24, 26, "#8a5a32"));
          for (let y = 32; y < 56; y += 4) i(y, 36, 1, 26, "#6b4224");
          z(i, 34, 14, 20, 10, "#fff4d8", (y, f) => {
            i(y + 2, f + 3, 12, 2, "#9ea1a8");
            for (let p = 0; p < 6; p++) i(y + 2 + p * 2, f + 5, 1, 1, "#9ea1a8");
            i(y + 14, f + 2, 3, 4, "#8a5a32");
          });
          for (let y = 0; y < 3; y++)
            (M(i, 72 + y * 4, 56, 2, "#a06a38"), i(72 + y * 4, 56, 1, 1, "#e0b070"));
        }),
      casaA: (g) =>
        c(70, 58, (i) => {
          (i(6, 28, 58, 30, "#e8d8a0"),
            i(6, 54, 58, 4, "#8a8a8a"),
            Z(i, 0, 70, 4, 30, "#c8702a", "#a8581e", 14),
            i(0, 30, 70, 2, "#2b1a10"),
            g === 3 && R(i, 0, 70, 4, 14, 6),
            G(i, 10, 36, 12, 11),
            G(i, 48, 36, 12, 11),
            va(i, 28, 38, 14, 20, "#4a7a4a"));
          polishHouse(i, g, "#5a8a4a");
        }),
      casaB: (g) =>
        c(70, 58, (i) => {
          (i(6, 28, 58, 30, "#d8e0c8"),
            i(6, 54, 58, 4, "#8a8a8a"),
            Z(i, 0, 70, 4, 30, "#7a4a8a", "#5e3a6e", 14),
            i(0, 30, 70, 2, "#2b1a10"),
            g === 3 && R(i, 0, 70, 4, 14, 6),
            G(i, 10, 36, 12, 11),
            G(i, 48, 36, 12, 11),
            va(i, 28, 38, 14, 20, "#8a3a3a"));
          polishHouse(i, g, "#a85a5a");
        }),
      mina: (g) =>
        c(60, 50, (i) => {
          for (let y = 0; y < 50; y++) {
            const f = Math.round(30 * Math.sqrt(Math.min(1, (y + 4) / 26)));
            (i(30 - f, y, f * 2, 1, y < 6 ? "#9ea1a8" : y % 7 === 0 ? "#5e6168" : "#6d7077"),
              g < 3 &&
                y < 9 &&
                i(30 - f + 2, y, Math.max(0, f * 2 - 4), 1, y < 5 ? "#5a9a3e" : "#4a8a34"));
          }
          for (let y = 0; y < 40; y++) {
            const f = 4 + ((y * 37) % 52),
              p = 4 + ((y * 23) % 40);
            i(f, p, 3, 2, y % 2 ? "#8a8c94" : "#55575d");
          }
          if (g === 3) for (let y = 0; y < 6; y++) i(8 - y, y, (22 + y) * 2, 1, "#f4f8fb");
          (i(18, 22, 24, 28, "#5a3418"),
            i(20, 26, 20, 24, "#120c0a"),
            i(18, 22, 24, 4, "#8a5a32"),
            i(18, 22, 3, 28, "#8a5a32"),
            i(39, 22, 3, 28, "#8a5a32"),
            i(22, 44, 16, 1, "#4a4a52"),
            i(22, 47, 16, 1, "#4a4a52"));
        }),
    },
    U = {};
  function ta(g, i) {
    const y = g + i;
    if (HD_ART[g]) return HD_ART[g];
    if (U[y]) return U[y];
    const base = I[g](i),
      props = FACADE_PROPS[g];
    if (props && base.getContext) {
      const cx = base.getContext("2d");
      props((x, yy, ww, hh, col) => {
        cx.fillStyle = col;
        cx.fillRect(Math.round(x), Math.round(yy), ww, hh);
      }, base.width, base.height);
    }
    return (U[y] = T(base));
  }
  const ya = T(
      c(28, 40, (g) => {
        for (let y = 14; y < 40; y++)
          g(13 + Math.round(Math.sin(y / 9) * 2), y, 3, 1, y % 4 ? "#a0703a" : "#7a5028");
        const i = (y, f) => {
          for (let p = 0; p < 12; p++) {
            const A = 14 + Math.round(y * p),
              W = 13 + Math.round(f * p + p * p * 0.06);
            (g(A, W, 2, 2, "#3f9a44"), g(A, W + 1, 2, 1, "#2a6e30"));
          }
        };
        (i(1, -0.4),
          i(-1, -0.4),
          i(0.9, 0.2),
          i(-0.9, 0.2),
          i(0.3, -0.8),
          i(-0.3, -0.8),
          M(g, 14, 15, 2, "#6a4a22"),
          g(12, 16, 2, 2, "#8a6a32"),
          g(16, 16, 2, 2, "#8a6a32"));
      }),
      "#1e3a1a",
    ),
    Sa = c(16, 16, (g) => {
      g(0, 1, 16, 14, "#a06a38");
      for (let i = 0; i < 16; i += 4) (g(i, 1, 1, 14, "#7a4a26"), g(i + 1, 1, 2, 1, "#c48a52"));
      (g(0, 0, 16, 2, "#5a3418"), g(0, 14, 16, 2, "#5a3418"));
    }),
    F = c(16, 16, (g) => {
      (g(2, 2, 12, 12, "#120c0a"),
        g(3, 3, 10, 10, "#1e1410"),
        g(5, 2, 1, 12, "#a06a38"),
        g(10, 2, 1, 12, "#a06a38"));
      for (let i = 4; i < 14; i += 3) g(5, i, 6, 1, "#c48a52");
    }),
    h = c(16, 16, (g) => {
      for (let i = 0; i < 4; i++)
        g(2 + i, 12 - i * 3, 12 - i * 2, 3, ["#6d7077", "#8a8c94", "#a5a8b0", "#c8cbd2"][i]);
      (g(6, 0, 4, 3, "#fff4d8"), g(7, 0, 2, 1, "#ffd25a"));
    }),
    b = [0, 1].map((g) =>
      T(
        c(14, 13, (i) => {
          const y = g ? ["#3a9a6a", "#6ad8a0", "#c8ffe0"] : ["#7a3aa8", "#b06ad8", "#f0c8ff"];
          (M(i, 7, 9, 4, "#6d7077"),
            i(4, 2, 3, 8, y[0]),
            i(5, 1, 1, 8, y[1]),
            i(8, 4, 3, 6, y[0]),
            i(9, 3, 1, 6, y[2]),
            i(6, 0, 1, 2, y[2]));
        }),
        "#24222a",
      ),
    ),
    v = (g, i, y) => T(c(g, i, y)),
    w = {
      hierba: v(10, 10, (g) => {
        (g(4, 2, 2, 8, "#4caf3c"),
          g(1, 3, 4, 2, "#4caf3c"),
          g(5, 5, 4, 2, "#4caf3c"),
          g(2, 3, 1, 1, "#86d65e"),
          g(7, 5, 1, 1, "#86d65e"));
      }),
      brote: v(8, 11, (g) => {
        (g(2, 3, 4, 8, "#c8b060"),
          g(3, 0, 2, 3, "#a8c050"),
          g(2, 6, 4, 1, "#a08840"),
          g(2, 9, 4, 1, "#a08840"));
      }),
      florLuna: v(10, 10, (g) => {
        (g(4, 4, 1, 6, "#4caf3c"), M(g, 5, 3, 3, "#e8e0ff"), g(4, 2, 2, 2, "#ffe066"));
      }),
      hierbaRoja: v(10, 10, (g) => {
        (g(4, 2, 2, 8, "#c8402e"), g(1, 3, 4, 2, "#c8402e"), g(5, 5, 4, 2, "#e86a4e"));
      }),
      uva: v(10, 11, (g) => {
        g(4, 0, 2, 2, "#4caf3c");
        for (const [i, y] of [
          [3, 3],
          [6, 3],
          [2, 5],
          [5, 5],
          [8, 5],
          [3, 7],
          [6, 7],
          [4, 9],
        ])
          M(g, i, y, 1, "#6a3a9a");
      }),
      hongo: v(10, 10, (g) => {
        (M(g, 5, 4, 4, "#b06a3a"),
          g(1, 4, 9, 2, "#b06a3a"),
          g(4, 6, 3, 4, "#f0e6d0"),
          g(3, 2, 2, 1, "#e0a070"));
      }),
      trufa: v(10, 9, (g) => {
        (M(g, 5, 5, 4, "#4a3428"), g(3, 3, 2, 1, "#6a5040"), g(6, 6, 1, 1, "#2a1a10"));
      }),
      concha: v(11, 9, (g) => {
        M(g, 5, 5, 4, "#f6d8c8");
        for (let i = 2; i < 10; i += 2) g(i, 2, 1, 6, "#e0a890");
        g(4, 8, 3, 1, "#e0a890");
      }),
      coral: v(10, 11, (g) => {
        (g(4, 4, 2, 7, "#ff7a6a"),
          g(1, 1, 2, 5, "#ff7a6a"),
          g(7, 0, 2, 6, "#ff7a6a"),
          g(2, 5, 3, 1, "#ff7a6a"),
          g(6, 5, 2, 1, "#ff7a6a"));
      }),
      amatista: b[0],
      esmeralda: b[1],
      rubi: v(9, 9, (g) => {
        (g(2, 1, 5, 7, "#e8314a"), g(1, 3, 7, 3, "#e8314a"), g(3, 2, 2, 2, "#ffb0c0"));
      }),
      diamante: v(10, 9, (g) => {
        (g(1, 2, 8, 2, "#c8f0ff"),
          g(2, 4, 6, 2, "#a0e0f8"),
          g(3, 6, 4, 2, "#80c8e8"),
          g(3, 0, 4, 2, "#ffffff"));
      }),
      pan: v(12, 8, (g) => {
        (g(1, 2, 10, 6, "#d8a050"),
          g(2, 1, 8, 2, "#e8b868"),
          g(3, 3, 1, 3, "#b07830"),
          g(6, 3, 1, 3, "#b07830"),
          g(9, 3, 1, 3, "#b07830"));
      }),
      jugo: v(7, 11, (g) => {
        (g(1, 2, 5, 9, "#ffb030"), g(1, 2, 5, 2, "#ffffff"), g(4, 0, 1, 3, "#e8414a"));
      }),
      sopa: v(12, 9, (g) => {
        (g(1, 3, 10, 5, "#f0e6d0"),
          g(2, 3, 8, 2, "#e8a050"),
          g(3, 0, 1, 2, "#ffffff"),
          g(7, 0, 1, 2, "#ffffff"));
      }),
      plato: v(12, 9, (g) => {
        (g(0, 5, 12, 3, "#f0e6d0"),
          g(2, 2, 4, 4, "#a85a2a"),
          g(6, 3, 4, 3, "#4caf3c"),
          g(5, 1, 2, 2, "#f6d040"));
      }),
      cafe: v(10, 9, (g) => {
        (g(1, 2, 7, 7, "#f0e6d0"),
          g(2, 3, 5, 2, "#5a3418"),
          g(8, 4, 2, 3, "#f0e6d0"),
          g(3, 0, 1, 2, "#ffffff"));
      }),
      tonico: v(7, 11, (g) => {
        (g(2, 0, 3, 2, "#c8a040"),
          g(1, 2, 5, 9, "#c83a8a"),
          g(1, 2, 2, 9, "#f080c0"),
          g(2, 6, 3, 2, "#ffe066"));
      }),
      libro: v(10, 11, (g) => {
        (g(1, 1, 8, 10, "#3c66b8"),
          g(1, 1, 2, 10, "#2a4884"),
          g(4, 4, 4, 1, "#ffd25a"),
          g(8, 2, 1, 8, "#fff4d8"));
      }),
      martilloC: v(10, 10, (g) => {
        for (let i = 0; i < 6; i++) g(1 + i, 9 - i, 1, 1, "#c48a52");
        g(5, 0, 5, 3, "#8a5a32");
      }),
    },
    P = (g, i, y, f = {}) => ({
      ...d,
      h: g,
      H: aa(g),
      j: na(g),
      r: f.r || g,
      b: i,
      B: aa(i),
      l: na(i),
      c: y,
      C: aa(y),
      y: f.y || "#ffd25a",
      ...f,
    });
  function aa(g) {
    const i = parseInt(g.slice(1), 16),
      y = (f) => Math.max(0, Math.round(f * 0.75));
    return (
      "#" +
      [(i >> 16) & 255, (i >> 8) & 255, i & 255]
        .map(y)
        .map((f) => f.toString(16).padStart(2, "0"))
        .join("")
    );
  }
  function na(g) {
    const i = parseInt(g.slice(1), 16),
      y = (f) => Math.min(255, Math.round(f + (255 - f) * 0.3));
    return (
      "#" +
      [(i >> 16) & 255, (i >> 8) & 255, i & 255]
        .map(y)
        .map((f) => f.toString(16).padStart(2, "0"))
        .join("")
    );
  }
  const ha = {
    gloria: P("#3a2a20", "#4a7ab8", "#ffffff"),
    andres: P("#2b1a10", "#f0f0ea", "#6aa8b8", { r: "#2b1a10" }),
    elena: P("#f0e0b0", "#e8a0b8", "#ffffff"),
    ines: P("#5a2a1a", "#8a3a2a", "#f0d8a0"),
    valentina: P("#e8c050", "#4caf7a", "#fff0d0"),
    ramiro: P("#c8c0b8", "#2b2a30", "#ffffff", { r: "#c8c0b8" }),
    clara: P("#4a2a5a", "#6a4a8a", "#d8d0e8"),
    gonzalo: P("#8a4a1e", "#5a6a3a", "#c8a070"),
    samuel: P("#2a2a2a", "#3a5a8a", "#e8553a"),
    carmen: P("#e8e8e8", "#8a5a7a", "#c8b8a8", { r: "#e8e8e8" }),
    pablo: P("#e8892e", "#3c9ad8", "#ffe066"),
  };
  for (const g in ha) spriteLib.npcs[g] = k(ha[g]);
  Object.assign(spriteLib, {
    district: ta,
    palm: ya,
    bridge: Sa,
    ladder: F,
    stairsUp: h,
    crystal: b,
    ICON5: w,
  });
})();
