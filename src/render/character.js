// Sprites del personaje y retratos (paleta, caminar, retrato).
// Extraído de main.js sin cambios de lógica; nombres aún minificados.
import { be, ct, it, ke, ns } from './color.js';
import { spriteLib } from './sprites.js';

function ss(l) {
  const c = {};
  for (const [T, M] of [
    ["s", l.skin || "#f5c79a"],
    ["h", l.hair || "#6b3d1e"],
    ["t", l.top || "#d8453a"],
    ["b", l.bottom || "#3c66b8"],
    ["o", l.shoes || "#5a3418"],
    ["a", l.hatColor || "#e8892e"],
  ])
    ((c[T] = M), (c[T + "1"] = be(M)), (c[T + "2"] = ke(M)), (c[T + "3"] = be(M, 0.52)));
  return (
    (c.e = l.eyes || ns),
    (c.w = "#fffaf0"),
    (c.bl = ct(it(c.s).map((T, M) => T * 0.8 + [240, 120, 110][M] * 0.2))),
    c
  );
}
const _i = 16,
  Yi = 25;
function Ki(l, c, T) {
  const M = spriteLib.cnv(_i, Yi),
    k = M.getContext("2d"),
    d = ss(l),
    x = (b, v, w, P, aa) => {
      aa && ((k.fillStyle = aa), k.fillRect(b, v, w, P));
    },
    Z = T % 2,
    G = T === 1 ? 1 : T === 3 ? -1 : 0,
    R = c === "side",
    va = c === "up",
    z = l.topStyle === "dress" || l.topStyle === "robe",
    I = 1 + Z,
    U = 12 + Z;
  if (R) {
    const b = G,
      v = [
        [7 + b * 2, 0],
        [7 - b * 2, 1],
      ];
    for (const [w, P] of v) {
      const aa = P ? d.b1 : d.b;
      (z ? x(w + 1, 21, 2, 1, d.s1) : x(w, 19, 3, 3, aa),
        x(w, 22, 4, 2, P ? d.o1 : d.o),
        x(w, 22, 4, 1, P ? d.o : d.o2));
    }
  } else
    for (const [b, v] of [
      [5, G],
      [9, -G],
    ]) {
      const w = v > 0 ? 1 : 0;
      (z ? x(b + 1, 21, 1, 1 - w, d.s1) : (x(b, 19, 3, 3 - w, d.b), x(b + 2, 19, 1, 3 - w, d.b1)),
        x(b, 22 - w, 3, 2, d.o),
        x(b, 22 - w, 3, 1, d.o2));
    }
  const ta = (b, v, w) => {
    (x(b, v, 2, 4, w ? d.t1 : d.t), w || x(b, v, 1, 3, d.t2), x(b, v + 4, 2, 2, w ? d.s1 : d.s));
  };
  (R && ta(8 - G * 2, U + 1, !0),
    R
      ? (x(5, U, 7, 7, d.t),
        x(5, U, 2, 7, d.t2),
        x(11, U, 1, 7, d.t1),
        x(5, U + 6, 7, 1, d.t1),
        l.topStyle === "overall" &&
          (x(6, U + 2, 6, 5, d.b), x(6, U, 1, 2, d.b), x(10, U + 2, 1, 1, "#ffd25a")),
        l.topStyle === "apron" && x(9, U + 2, 3, 6, "#f4efe2"),
        l.topStyle === "coat" && (x(10, U, 2, 8, d.t1), x(11, U + 1, 1, 5, "#ecebe6")),
        z &&
          (x(4, U + 6, 9, 3, d.t),
          x(4, U + 6, 2, 3, d.t2),
          x(11, U + 6, 2, 3, d.t1),
          x(4, U + 8, 9, 1, d.t1)),
        l.topStyle === "shirt" && x(5, U + 6, 7, 1, d.o3))
      : (x(4, U, 9, 7, d.t),
        x(4, U, 1, 7, d.t2),
        x(12, U, 1, 7, d.t1),
        x(4, U + 6, 9, 1, d.t1),
        va
          ? l.topStyle === "overall" &&
            (x(5, U, 1, 3, d.b), x(11, U, 1, 3, d.b), x(5, U + 3, 7, 4, d.b))
          : (l.topStyle !== "robe" && x(7, U, 3, 1, d.s1),
            l.topStyle === "overall" &&
              (x(6, U + 2, 5, 5, d.b),
              x(6, U + 2, 1, 5, d.b2),
              x(5, U, 1, 3, d.b),
              x(11, U, 1, 3, d.b),
              x(6, U + 2, 1, 1, "#ffd25a"),
              x(10, U + 2, 1, 1, "#ffd25a")),
            l.topStyle === "apron" &&
              (x(5, U + 2, 7, 6, "#f4efe2"),
              x(5, U + 2, 1, 6, "#ffffff"),
              x(5, U + 7, 7, 1, "#d8d0c0"),
              x(8, U + 3, 1, 1, "#d8d0c0")),
            l.topStyle === "coat" && (x(7, U, 3, 7, "#ecebe6"), x(8, U + 1, 1, 5, l.tie || d.t3)),
            l.topStyle === "robe" && (x(7, U, 3, 2, "#ffffff"), x(8, U + 2, 1, 4, d.t3)),
            l.topStyle === "shirt" && x(4, U + 6, 9, 1, d.o3)),
        z &&
          (x(3, U + 6, 11, 3, d.t),
          x(3, U + 6, 2, 3, d.t2),
          x(12, U + 6, 2, 3, d.t1),
          x(3, U + 8, 11, 1, d.t1))),
    R
      ? ta(6 + G * 2, U + 1, !1)
      : (ta(2, U + 1 + (G > 0 ? 1 : G < 0 ? -1 : 0) * (va ? -1 : 1) * 0 + Math.max(0, G), !1),
        ta(13, U + 1 + Math.max(0, -G), !1),
        (k.fillStyle = d.t1),
        k.fillRect(14, U + 1 + Math.max(0, -G), 1, 4)));
  const ya = (b) => b.forEach(([v, w, P, aa]) => x(w, I + v, P - w + 1, 1, aa));
  R
    ? (ya([
        [2, 6, 11, d.s],
        [3, 5, 12, d.s],
        [4, 5, 12, d.s],
        [5, 5, 13, d.s],
        [6, 5, 13, d.s],
        [7, 5, 12, d.s],
        [8, 6, 12, d.s],
        [9, 7, 11, d.s],
        [10, 8, 10, d.s1],
      ]),
      x(12, I + 5, 1, 2, d.s1),
      x(13, I + 6, 1, 1, d.s1),
      x(10, I + 5, 1, 2, d.e),
      x(10, I + 5, 1, 1, (l.eyeShine === !1, d.e)),
      x(9, I + 4, 2, 1, d.h1),
      x(11, I + 9, 1, 1, d.s1),
      x(9, I + 7, 1, 1, d.bl),
      x(6, I + 5, 2, 3, d.s1),
      x(6, I + 6, 1, 1, d.s))
    : va
      ? ya([
          [2, 5, 11, d.s],
          [3, 4, 12, d.s],
          [9, 5, 11, d.s1],
          [10, 6, 10, d.s1],
        ])
      : (ya([
          [2, 5, 11, d.s],
          [3, 4, 12, d.s],
          [4, 4, 12, d.s],
          [5, 4, 12, d.s],
          [6, 4, 12, d.s],
          [7, 4, 12, d.s],
          [8, 4, 12, d.s],
          [9, 5, 11, d.s],
          [10, 6, 10, d.s],
        ]),
        x(12, I + 3, 1, 6, d.s1),
        x(11, I + 9, 1, 1, d.s1),
        x(10, I + 10, 1, 1, d.s1),
        x(5, I + 3, 1, 2, d.s2),
        x(3, I + 6, 1, 2, d.s),
        x(13, I + 6, 1, 2, d.s1),
        x(6, I + 6, 1, 2, d.e),
        x(10, I + 6, 1, 2, d.e),
        x(6, I + 6, 1, 1, d.e),
        x(5, I + 5, 2, 1, d.h1),
        x(10, I + 5, 2, 1, d.h1),
        x(5, I + 8, 1, 1, d.bl),
        x(11, I + 8, 1, 1, d.bl),
        x(8, I + 9, 1, 1, d.s1),
        x(8, I + 7, 1, 1, d.s1),
        l.glasses &&
          (x(5, I + 6, 3, 1, "#3a3a42"),
          x(9, I + 6, 3, 1, "#3a3a42"),
          x(5, I + 7, 1, 1, "#3a3a42"),
          x(7, I + 7, 1, 1, "#3a3a42"),
          x(9, I + 7, 1, 1, "#3a3a42"),
          x(11, I + 7, 1, 1, "#3a3a42"),
          x(6, I + 7, 1, 1, d.e),
          x(10, I + 7, 1, 1, d.e)),
        l.beard &&
          (x(5, I + 8, 7, 2, d.h),
          x(6, I + 10, 5, 1, d.h1),
          x(8, I + 9, 1, 1, d.s1),
          x(7, I + 8, 3, 1, d.h1)));
  const Sa = l.hairStyle || "short",
    F = (b, v, w, P = d.h) => x(v, I + b, w - v + 1, 1, P);
  if (va) {
    for (let b = 0; b <= 9; b++) {
      const v = b === 0 ? 5 : b < 8 ? 4 : 5,
        w = b === 0 ? 11 : b < 8 ? 12 : 11;
      if (Sa === "bald" && b < 5) {
        F(b, v, w, d.s);
        continue;
      }
      F(b, v, w, b < 2 ? d.h2 : b > 6 ? d.h1 : d.h);
    }
    (Sa === "long" && (x(4, I + 9, 9, 5, d.h), x(4, I + 13, 9, 1, d.h1)),
      Sa === "pony" && (x(7, I + 9, 3, 5, d.h), x(7, I + 13, 3, 1, d.h1)),
      Sa === "bun" && (x(6, I - 1, 5, 2, d.h1), x(7, I - 1, 3, 1, d.h2)));
  } else if (R) {
    if (Sa !== "bald") {
      (F(0, 6, 11, d.h2), F(1, 4, 12), F(2, 4, 12), F(3, 4, 10), F(4, 4, 8));
      for (let b = 5; b <= 8; b++) F(b, 4, 6, b > 6 ? d.h1 : d.h);
      x(11, I + 3, 2, 1, d.h);
    } else (F(5, 4, 6, d.h), F(6, 4, 5, d.h1));
    (Sa === "long" && (x(3, I + 4, 3, 10, d.h), x(3, I + 13, 3, 1, d.h1)),
      Sa === "pony" && (x(2, I + 4, 3, 2, d.h), x(1, I + 6, 3, 5, d.h), x(1, I + 10, 3, 1, d.h1)),
      Sa === "bun" && (x(2, I + 1, 3, 3, d.h1), x(3, I + 1, 1, 1, d.h2)),
      Sa === "spiky" && (x(6, I - 1, 1, 1, d.h), x(9, I - 1, 1, 1, d.h), x(12, I + 1, 1, 1, d.h)),
      Sa === "curly" && (x(3, I + 2, 1, 6, d.h1), x(5, I - 1, 6, 1, d.h)));
  } else {
    if (Sa !== "bald") {
      (F(0, 5, 11, d.h2), F(1, 4, 12), F(2, 4, 12), F(3, 4, 12, d.h1));
      for (const b of [4, 5, 6, 8, 10, 11, 12]) x(b, I + 4, 1, 1, b > 9 ? d.h1 : d.h);
      (x(7, I + 4, 1, 1, Sa === "spiky" ? d.h : null),
        x(4, I + 5, 1, 2, d.h),
        x(12, I + 5, 1, 2, d.h1),
        x(6, I + 1, 2, 1, ke(d.h, 0.45)));
    } else (x(4, I + 5, 1, 2, d.h), x(12, I + 5, 1, 2, d.h1));
    if (
      (Sa === "long" &&
        (x(3, I + 4, 2, 10, d.h), x(12, I + 4, 2, 10, d.h1), x(3, I + 13, 2, 1, d.h1)),
      Sa === "pony" && x(12, I + 5, 2, 6, d.h1),
      Sa === "bun" && (x(6, I - 1, 5, 2, d.h), x(7, I - 1, 2, 1, d.h2)),
      Sa === "spiky")
    )
      for (const b of [5, 8, 11]) x(b, I - 1, 1, 1, d.h);
    Sa === "curly" && (x(3, I + 2, 1, 6, d.h), x(13, I + 2, 1, 6, d.h1), x(5, I - 1, 7, 1, d.h));
  }
  const h = l.hat;
  if (h === "straw" || h === "farmer") {
    const b = h === "straw" ? "#e8c060" : d.a,
      v = be(b),
      w = ke(b);
    R
      ? (x(4, I, 8, 3, b),
        x(4, I, 8, 1, w),
        x(2, I + 3, 13, 1, v),
        x(2, I + 3, 3, 1, b),
        x(4, I + 2, 8, 1, h === "straw" ? "#c8402e" : v))
      : (x(5, I - 1, 7, 4, b),
        x(5, I - 1, 7, 1, w),
        x(2, I + 3, 13, 1, v),
        x(3, I + 2, 11, 1, b),
        va || x(5, I + 2, 7, 1, h === "straw" ? "#c8402e" : v));
  } else if (h === "cap") {
    const b = d.a,
      v = be(b);
    R
      ? (x(4, I, 8, 3, b), x(4, I, 8, 1, ke(b)), x(11, I + 2, 4, 1, v))
      : (x(4, I, 9, 3, b), x(4, I, 9, 1, ke(b)), va || x(4, I + 3, 9, 1, v));
  } else if (h === "bandana") {
    const b = d.a;
    R
      ? (x(4, I + 1, 8, 2, b), x(2, I + 2, 2, 2, be(b)))
      : (x(4, I + 1, 9, 2, b), x(4, I + 1, 9, 1, ke(b)), va && x(7, I + 3, 3, 2, be(b)));
  } else if (h === "beret") {
    const b = d.a;
    (x(4, I - 1, 10, 3, b), x(5, I - 1, 6, 1, ke(b)), x(12, I, 2, 2, be(b)));
  }
  return M;
}
const Qi = (l) => {
  const c = spriteLib.cnv(l.width, l.height),
    T = c.getContext("2d");
  return (T.translate(l.width, 0), T.scale(-1, 1), T.drawImage(l, 0, 0), c);
};
function Jt(l) {
  const c = {};
  for (const T of ["down", "up", "side"])
    c[T] = [0, 1, 2, 3].map((M) => spriteLib.outline(Ki(l, T, M), ns));
  return ((c.right = c.side), (c.left = c.side.map(Qi)), c);
}
function lt(l) {
  const c = spriteLib.cnv(40, 40),
    T = c.getContext("2d"),
    M = ss(l),
    k = (G, R, va, z, I) => {
      I && ((T.fillStyle = I), T.fillRect(G, R, va, z));
    },
    d = (G, R, va, z, I) => {
      for (let U = -z; U <= z; U++)
        for (let ta = -va; ta <= va; ta++)
          (ta * ta) / (va * va) + (U * U) / (z * z) <= 1.02 && k(G + ta, R + U, 1, 1, I);
    };
  (k(0, 0, 40, 40, l.bg || "#bfe6f5"),
    k(0, 28, 40, 12, ke(l.bg || "#bfe6f5", 0.25)),
    d(20, 42, 17, 11, M.t),
    d(14, 40, 6, 6, M.t2),
    k(33, 34, 4, 6, M.t1),
    l.topStyle === "overall" &&
      (k(13, 33, 14, 7, M.b),
      k(12, 31, 3, 4, M.b),
      k(25, 31, 3, 4, M.b),
      k(14, 34, 2, 2, "#ffd25a"),
      k(24, 34, 2, 2, "#ffd25a")),
    l.topStyle === "apron" && k(13, 33, 14, 7, "#f4efe2"),
    l.topStyle === "coat" && (k(16, 31, 8, 9, "#ecebe6"), k(19, 32, 2, 8, l.tie || M.t3)),
    l.topStyle === "robe" && k(17, 31, 6, 3, "#ffffff"),
    k(17, 27, 6, 5, M.s1),
    k(17, 27, 6, 2, be(M.s, 0.6)));
  const x = l.hairStyle || "short";
  (x === "long" && (k(7, 10, 6, 24, M.h1), k(27, 10, 6, 24, M.h1), d(20, 12, 13, 8, M.h1)),
    x === "pony" && k(30, 14, 5, 14, M.h1),
    d(20, 18, 11, 12, M.s),
    d(23, 19, 8, 10, M.s),
    d(28, 19, 3, 9, M.s1),
    k(8, 17, 2, 4, M.s),
    k(30, 17, 2, 4, M.s1));
  const Z = 18;
  for (const G of [14, 24])
    (k(G, Z, 3, 4, M.w),
      k(G + 1, Z, 2, 4, M.e),
      k(G + 1, Z, 1, 1, "#ffffff"),
      k(G, Z - 2, 4, 1, M.h1));
  if (l.glasses) {
    for (const G of [13, 23])
      (k(G, Z - 1, 6, 1, "#3a3a42"),
        k(G, Z + 4, 6, 1, "#3a3a42"),
        k(G, Z - 1, 1, 6, "#3a3a42"),
        k(G + 5, Z - 1, 1, 6, "#3a3a42"));
    k(19, Z + 1, 4, 1, "#3a3a42");
  }
  if (
    (k(20, 22, 1, 2, M.s1),
    k(19, 24, 2, 1, be(M.s, 0.8)),
    k(17, 26, 6, 1, be(M.s, 0.65)),
    k(18, 27, 4, 1, l.lips || ct(it(M.s).map((G, R) => G * 0.7 + [200, 80, 80][R] * 0.3))),
    k(11, 23, 3, 2, M.bl),
    k(26, 23, 3, 2, M.bl),
    l.beard && (d(20, 27, 8, 4, M.h), k(17, 25, 6, 2, M.h1), k(18, 26, 4, 1, be(M.s, 0.7))),
    x !== "bald")
  ) {
    (d(20, 10, 12, 6, M.h), k(8, 10, 24, 4, M.h), d(14, 8, 5, 3, M.h2));
    for (let G = 0; G < 7; G++) k(10 + G * 3, 14, 2, 1 + (G % 2), M.h);
    if (
      (k(8, 12, 3, 9, M.h),
      k(29, 12, 3, 9, M.h1),
      x === "long" && (k(7, 14, 4, 18, M.h), k(29, 14, 4, 18, M.h1)),
      x === "bun" && (d(20, 3, 5, 3, M.h), d(19, 2, 2, 1, M.h2)),
      x === "spiky")
    )
      for (const G of [12, 18, 24]) (k(G, 3, 3, 3, M.h), k(G + 1, 2, 1, 1, M.h));
    if (x === "curly")
      for (const [G, R] of [
        [9, 9],
        [13, 5],
        [20, 4],
        [27, 5],
        [31, 9],
        [8, 14],
        [32, 14],
      ])
        d(G, R, 3, 3, M.h);
  } else (k(8, 14, 3, 6, M.h), k(29, 14, 3, 6, M.h1), d(16, 9, 3, 2, M.s2));
  if (l.hat === "straw" || l.hat === "farmer") {
    const G = l.hat === "straw" ? "#e8c060" : M.a;
    (d(20, 8, 10, 6, G),
      k(10, 2, 20, 7, G),
      k(3, 9, 34, 3, be(G)),
      k(5, 8, 30, 1, ke(G)),
      k(10, 7, 20, 2, l.hat === "straw" ? "#c8402e" : be(G)),
      k(13, 3, 8, 1, ke(G)));
  }
  if (l.hat === "cap") {
    const G = M.a;
    (d(20, 8, 11, 6, G), k(9, 8, 22, 4, G), k(12, 11, 20, 3, be(G)), k(14, 4, 8, 1, ke(G)));
  }
  if (l.hat === "bandana") {
    const G = M.a;
    (k(8, 6, 24, 6, G), k(8, 6, 24, 1, ke(G)), k(31, 10, 4, 4, be(G)));
  }
  if (l.hat === "beret") {
    const G = M.a;
    (d(18, 6, 13, 4, G), d(14, 5, 5, 2, ke(G)));
  }
  return (k(0, 0, 40, 1, "rgba(0,0,0,.15)"), k(0, 39, 40, 1, "rgba(0,0,0,.15)"), c);
}
const S = 16,
  { cnv: Xi, paint: Zt, outline: Rt, disc: nt } = spriteLib;

export { Jt, Rt, S, Xi, Zt, lt, nt };
