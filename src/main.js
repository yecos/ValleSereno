import { Za } from './data/index.js';
import { V } from './render/sprites.js';
import { Q } from './audio/audio.js';
const ns = "#2b1a10";
function it(l) {
  const c = parseInt(l.slice(1), 16);
  return [(c >> 16) & 255, (c >> 8) & 255, c & 255];
}
function ct(l) {
  return (
    "#" +
    l
      .map((c) =>
        Math.max(0, Math.min(255, Math.round(c)))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}
const be = (l, c = 0.72) => ct(it(l).map((T) => T * c)),
  ke = (l, c = 0.3) => ct(it(l).map((T) => T + (255 - T) * c));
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
  const M = V.cnv(_i, Yi),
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
  const c = V.cnv(l.width, l.height),
    T = c.getContext("2d");
  return (T.translate(l.width, 0), T.scale(-1, 1), T.drawImage(l, 0, 0), c);
};
function Jt(l) {
  const c = {};
  for (const T of ["down", "up", "side"])
    c[T] = [0, 1, 2, 3].map((M) => V.outline(Ki(l, T, M), ns));
  return ((c.right = c.side), (c.left = c.side.map(Qi)), c);
}
function lt(l) {
  const c = V.cnv(40, 40),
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
  { cnv: Xi, paint: Zt, outline: Rt, disc: nt } = V;
function st(l, c = 0.75) {
  const T = parseInt(l.slice(1), 16);
  return (
    "#" +
    [(T >> 16) & 255, (T >> 8) & 255, T & 255]
      .map((M) =>
        Math.round(M * c)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}
function No(l, c = 0.3) {
  const T = parseInt(l.slice(1), 16);
  return (
    "#" +
    [(T >> 16) & 255, (T >> 8) & 255, T & 255]
      .map((M) =>
        Math.round(M + (255 - M) * c)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}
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
function Ri(l) {
  return Rt(
    Zt(88, 66, (c) => {
      const T = "#ecd2a0",
        M = "#f6e2b8",
        k = "#c8a070";
      c(4, 30, 80, 32, T);
      for (let d = 33; d < 60; d += 4) {
        c(4, d, 80, 1, k);
        for (let x = 6 + (d % 8 ? 0 : 10); x < 84; x += 20) c(x, d - 3, 1, 3, k);
      }
      (c(4, 30, 3, 32, M), c(81, 30, 3, 32, "#b08858"), c(2, 58, 84, 8, "#8a8c94"));
      for (let d = 4; d < 86; d += 7) (c(d, 59, 6, 3, "#a5a8b0"), c(d + 3, 62, 6, 3, "#9a9ca4"));
      for (let d = 4; d <= 31; d++) {
        const x = (d - 4) / 27,
          Z = Math.round(14 - 14 * x),
          G = Math.round(74 + 14 * x);
        c(Z, d, G - Z, 1, Math.floor((d - 4) / 3) % 2 ? "#b8402e" : "#cc4a34");
      }
      for (let d = 6; d < 31; d += 3)
        for (let x = 1 + (d % 2) * 5; x < 87; x += 10)
          (c(x, d, 1, 2, "#9a3222"), c(x + 1, d, 3, 1, "#e0644a"));
      if (
        (c(12, 3, 64, 2, "#7a2416"),
        c(0, 31, 88, 2, "#6a1e12"),
        c(0, 33, 88, 2, "rgba(0,0,0,.18)"),
        l === 3)
      ) {
        for (let d = 3; d < 13; d++) {
          const x = (d - 4) / 27,
            Z = Math.round(14 - 14 * x),
            G = Math.round(74 + 14 * x);
          c(Z, d, G - Z, 1, "#f4f8fb");
        }
        c(0, 29, 88, 2, "#f4f8fb");
      }
      (c(62, -2, 10, 16, "#9a5a40"), c(62, -2, 10, 3, "#6b3a28"));
      for (let d = 2; d < 14; d += 3) c(62 + (d % 2) * 3, d, 4, 1, "#7a4430");
      (c(28, 40, 32, 22, "#5a3418"), c(30, 42, 28, 20, "#8a5a32"));
      for (let d = 30; d < 58; d += 4) c(d, 42, 1, 20, "#7a4a26");
      (c(36, 44, 16, 18, "#4a2c16"),
        c(38, 46, 12, 16, "#9a6a3a"),
        c(38, 46, 12, 5, "#9fd8f2"),
        c(43, 46, 2, 5, "#4a2c16"),
        c(47, 54, 2, 2, "#ffd25a"),
        c(26, 36, 36, 4, "#a83a2a"),
        c(26, 36, 36, 1, "#d8604a"),
        c(28, 40, 3, 22, "#c48a52"),
        c(57, 40, 3, 22, "#c48a52"),
        c(32, 62, 24, 2, "#b0a090"),
        c(34, 64, 20, 2, "#9a9080"));
      for (const d of [8, 64]) {
        (c(d, 38, 16, 15, "#4a2c16"),
          c(d + 2, 40, 12, 11, "#9fd8f2"),
          c(d + 2, 40, 5, 4, "#d6f0fb"),
          c(d + 7, 40, 2, 11, "#4a2c16"),
          c(d + 2, 45, 12, 1, "#4a2c16"),
          c(d - 3, 38, 3, 15, "#3c7a4a"),
          c(d + 16, 38, 3, 15, "#3c7a4a"),
          c(d - 1, 53, 18, 4, "#8a5a32"));
        for (let x = 0; x < 5; x++)
          c(d + x * 3 + 1, 51, 2, 2, ["#ff7aa8", "#ffd25a", "#ff7aa8", "#ffffff", "#ffd25a"][x]);
      }
      (c(78, 46, 2, 14, "#6b4224"),
        c(75, 42, 8, 5, "#4f93d6"),
        c(75, 42, 8, 1, "#7fb8ee"),
        c(82, 43, 1, 3, "#e8414a"));
    }),
  );
}
function ac(l) {
  const c = Rt(
      Zt(54, 32, (M) => {
        (M(3, 8, 4, 24, "#6b4224"), M(47, 8, 4, 24, "#6b4224"), M(7, 14, 40, 18, "#7a4a26"));
        for (let k = 9; k < 47; k += 5) M(k, 14, 1, 18, "#6a3e1e");
        M(9, 16, 36, 3, "#8a5a32");
        for (let k = 0; k < 7; k++)
          M(
            10 + k * 5,
            12,
            3,
            4,
            ["#e8412f", "#f6d040", "#4caf3c", "#f08a2a", "#b06ad0", "#e8412f", "#f6d040"][k],
          );
        for (let k = 0; k < 54; k += 9)
          (M(k, 0, 9, 11, (k / 9) % 2 ? "#fff4d8" : "#2f8a5a"),
            M(k + 2, 11, 5, 2, (k / 9) % 2 ? "#fff4d8" : "#2f8a5a"),
            M(k, 0, 9, 1, (k / 9) % 2 ? "#ffffff" : "#4aa878"));
        (M(0, 10, 54, 1, "#1f6a44"),
          l === 3 && M(0, 0, 54, 2, "#f4f8fb"),
          M(21, 2, 12, 7, "#4a2c16"),
          M(22, 3, 10, 5, "#2a3a2a"),
          M(23, 4, 3, 1, "#f4f8fb"),
          M(27, 5, 4, 1, "#f4f8fb"),
          M(1, 12, 3, 4, "#ffe7a0"),
          M(50, 12, 3, 4, "#ffe7a0"));
      }),
    ),
    T = Rt(
      Zt(54, 18, (M) => {
        (M(0, 0, 54, 18, "#c48a52"), M(0, 0, 54, 3, "#e0aa70"));
        for (let d = 5; d < 54; d += 9) M(d, 4, 1, 14, "#a06a38");
        [
          ["#e8412f", "#a82a1c"],
          ["#f6d040", "#c99a1a"],
          ["#f6f1fa", "#b06ad0"],
          ["#f08a2a", "#c0601a"],
          ["#3f9a3a", "#2a6e27"],
        ].forEach((d, x) => {
          (M(2 + x * 10, 6, 9, 10, "#8a5a32"), M(2 + x * 10, 6, 9, 1, "#a87444"));
          for (let Z = 0; Z < 3; Z++)
            (M(3 + x * 10 + Z * 3, 3, 3, 3, d[0]), M(3 + x * 10 + Z * 3, 5, 3, 1, d[1]));
          M(3 + x * 10, 3, 1, 1, "#ffffff");
        });
      }),
    );
  return { back: c, front: T };
}
const { cnv: rs } = V,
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
const Ua = Za.romance,
  Ae = 16,
  Jn = ["Primavera", "Verano", "Otoño", "Invierno"],
  { paint: Wo, outline: Vo } = V;
function Zn(l) {
  return Vo(
    Wo(20, 18, (c) => {
      (c(1, 4, 18, 12, "#c48a52"),
        c(1, 4, 18, 2, "#e0a86a"),
        c(1, 14, 18, 2, "#8a5a32"),
        c(3, 7, 14, 6, "#fffaf0"),
        c(3, 7, 14, 1, "#ffffff"),
        l &&
          (c(6, 6, 6, 5, "#f2c7a0"),
          c(6, 6, 6, 2, "#6b4224"),
          c(7, 8, 1, 1, "#2b1a10"),
          c(10, 8, 1, 1, "#2b1a10"),
          c(8, 10, 2, 1, "#e88a8a"),
          c(5, 10, 10, 4, "#8fd0f5"),
          c(5, 10, 10, 1, "#bfe6ff")));
      for (let T = 2; T < 19; T += 3) c(T, 2, 1, 12, "#8a5a32");
      (c(1, 1, 18, 2, "#a06a38"), c(1, 16, 2, 2, "#6b4224"), c(17, 16, 2, 2, "#6b4224"));
    }),
  );
}
function Rn(l) {
  return Vo(
    Wo(13, 10, (c) => {
      (c(2, 4, 8, 4, "#8fd0f5"),
        c(2, 4, 8, 1, "#bfe6ff"),
        c(8, 1, 5, 5, "#f2c7a0"),
        c(8, 1, 5, 2, "#6b4224"),
        c(10, 3, 1, 1, "#2b1a10"),
        c(2 + (l ? 1 : 0), 8, 2, 2, "#f2c7a0"),
        c(7 - (l ? 1 : 0), 8, 2, 2, "#f2c7a0"));
    }),
  );
}
function rt(l, c) {
  const T = c ? 18 : 15;
  return Vo(
    Wo(11, T, (M) => {
      (M(2, 0, 7, 6, "#f2c7a0"),
        M(2, 0, 7, 2, "#6b4224"),
        M(1, 1, 1, 3, "#6b4224"),
        M(9, 1, 1, 3, "#6b4224"),
        M(3, 3, 1, 1, "#2b1a10"),
        M(7, 3, 1, 1, "#2b1a10"),
        M(4, 5, 3, 1, "#e88a8a"),
        M(2, 6, 7, c ? 7 : 5, "#e8414a"),
        M(2, 6, 7, 1, "#ff7a6a"),
        M(4, 7, 3, 1, "#ffd25a"));
      const x = 6 + (c ? 7 : 5),
        Z = T - x;
      (M(3, x, 2, Z - (l ? 1 : 0), "#3c66b8"), M(6, x, 2, Z - (l ? 0 : 1), "#3c66b8"));
    }),
  );
}
const Mo = (() => {
  const l = {
    crib0: Zn(!1),
    crib1: Zn(!0),
    crawl: [Rn(0), Rn(1)],
    walk: [rt(0, !1), rt(1, !1)],
    talk: [rt(0, !0), rt(1, !0)],
  };
  return (
    (l.icons = {
      pluma: Vo(
        Wo(12, 12, (c) => {
          (c(5, 1, 3, 2, "#7ab8f0"),
            c(4, 3, 5, 3, "#4f93d6"),
            c(3, 6, 5, 2, "#3c78c0"),
            c(3, 8, 3, 1, "#2a5a9a"),
            c(6, 2, 1, 6, "#d6ecff"),
            c(2, 9, 2, 1, "#8a6a4a"),
            c(1, 10, 2, 1, "#8a6a4a"),
            c(5, 1, 1, 1, "#ffffff"));
        }),
      ),
      almuerzo: Vo(
        Wo(12, 10, (c) => {
          (c(0, 2, 12, 8, "#d8453a"),
            c(0, 2, 12, 1, "#ff7a6a"),
            c(1, 4, 10, 5, "#fffaf0"),
            c(2, 5, 3, 3, "#4caf3c"),
            c(6, 5, 4, 2, "#f3cc3a"),
            c(6, 7, 2, 1, "#e88a8a"),
            c(5, 0, 2, 2, "#8a5a32"));
        }),
      ),
    }),
    l
  );
})();
function nc(l) {
  const c = () => {
      const h = l.G;
      return (
        h.rom || (h.rom = { ev: {}, rival: {}, evDay: 0 }),
        h.rom.rival || (h.rom.rival = {}),
        h.rom.ev || (h.rom.ev = {}),
        h.rom
      );
    },
    T = (h) => l.G.fr[h] || 0,
    M = (h) => l.NPCS.find((b) => b.id === h),
    k = (h) => (h === "yo" ? "Tú" : (M(h) || { n: h }).n),
    d = (h) => (h === "yo" ? l.ICON.farmer : l.ICON["npc_" + h]),
    x = (h) => !!Ua.cands[h],
    Z = () => c().spouse,
    G = (h) => {
      const b = c();
      return x(h)
        ? b.spouse === h
          ? "spouse"
          : b.eng && b.eng.id === h
            ? "eng"
            : b.rival[h]
              ? "rival"
              : b.spouse
                ? "taken"
                : "free"
        : "none";
    };
  function R(h) {
    const b = T(h);
    let v = Ua.colors[0],
      w = 0;
    return (
      Ua.colors.forEach((P, aa) => {
        b >= P[0] && ((v = P), (w = aa));
      }),
      { name: v[1], col: v[2], i: w }
    );
  }
  const va = (h) => {
    const b = Ua.bdays[h],
      v = l.G;
    return b && b[0] === v.season && b[1] === v.day;
  };
  function z(h, b) {
    const v = (w) => {
      if (w >= h.length) return b && b();
      const [P, aa] = h[w];
      l.say(k(P), aa, [{ t: w === h.length - 1 && !b ? "Cerrar" : "…", f: () => v(w + 1) }], d(P));
    };
    v(0);
  }
  function I(h, b) {
    const v = Ua.cands[h].events[b],
      w = c();
    ((w.evDay = l.dayId()),
      l.AUD.sfx("mision"),
      l.fade(
        v.place,
        () => {
          z(v.lines, () => {
            l.dialog(
              `<div class="say"><img class="por" src="${d(h)}" alt=""><div><div class="tag">${k(h)}</div><p>¿Qué le respondes?</p></div></div>`,
              v.a.map(([P, aa, na]) => ({
                t: P,
                f: () => {
                  (l.addFr(h, aa),
                    (w.ev[h] = b + 1),
                    l.save(),
                    l.AUD.sfx(aa > 0 ? "cosecha" : "error"),
                    l.say(
                      k(h),
                      na,
                      [
                        {
                          t: aa > 0 ? "♥" : "…",
                          f: () => {
                            l.toast(`${k(h)}: corazón ${R(h).name}`);
                          },
                        },
                      ],
                      d(h),
                    ));
                },
              })),
            );
          });
        },
        900,
      ));
  }
  function U(h) {
    const b = h.d.id,
      v = c(),
      w = l.G;
    if (!(R(b).name === "rojo" && (v.ev[b] || 0) >= 4 && (w.house || 0) >= Ua.feather.house)) {
      l.AUD.sfx("error");
      let i = Ua.noFeather;
      return (
        (w.house || 0) < Ua.feather.house &&
          (i += " Además… ¿dónde viviríamos? Tu casa es muy pequeña."),
        l.say(k(b), i, [{ t: "Entiendo" }], d(b))
      );
    }
    w.bag.pluma--;
    const na = l.dayId() + 7;
    ((v.eng = { id: b, day: na }), l.save());
    const ha = ((w.day - 1 + 7) % 30) + 1,
      g = (w.season + Math.floor((w.day - 1 + 7) / 30)) % 4;
    (l.AUD.sfx("mision"),
      l.emit("spark", h.x, h.y - 14, 18),
      l.float(h.x, h.y - 24, "♥ ♥ ♥", "#ff8aa0"),
      z([
        [b, Ua.cands[b].yes],
        [
          "ramiro",
          "Ya me enteré, ¡en este pueblo todo se sabe! La boda será en la iglesia en una semana, el " +
            ha +
            " de " +
            Jn[g] +
            ". Vengan temprano.",
        ],
      ]));
  }
  function ta() {
    const h = c(),
      b = h.eng.id,
      v = Ua.cands[b];
    (l.AUD.sfx("mision"),
      l.fade(
        "Iglesia · el día de la boda",
        () => {
          z(
            [
              [
                "ramiro",
                "Queridos vecinos de Valle Sereno, estamos aquí para unir a dos personas que se encontraron entre surcos y estaciones.",
              ],
              [b, v.wedding],
              [
                "ramiro",
                "¿Aceptas a " + k(b) + " para compartir la granja, las cosechas y la vida entera?",
              ],
            ],
            () =>
              l.dialog(
                `<div class="say"><img class="por" src="${l.ICON.farmer}" alt=""><div><div class="tag">Tú</div><p>Todo el pueblo te mira…</p></div></div>`,
                [
                  {
                    t: "Sí, acepto",
                    f: () => {
                      ((h.spouse = b), (h.married = l.dayId()), delete h.eng, l.addFr(b, 10));
                      for (const w of l.NPCS) w.id !== b && l.addFr(w.id, 3);
                      (l.save(),
                        l.AUD.sfx("cosecha"),
                        l.checkAch(),
                        z(
                          [
                            ["ramiro", "¡Los declaro marido y mujer! Pueden besarse."],
                            ["carmen", "¡Ay, qué bonito! Tu abuelo estaría llorando de alegría."],
                            [b, "Vamos a casa. A nuestra casa."],
                          ],
                          () => l.toast(`${k(b)} ahora vive contigo en la granja.`),
                        ));
                    },
                  },
                ],
              ),
          );
        },
        1100,
      ));
  }
  function ya() {
    const h = c();
    (l.AUD.sfx("mision"),
      l.dialog(
        `<div class="say"><img class="por" src="${d(h.spouse)}" alt=""><div><div class="tag">${k(h.spouse)}</div><p>${Ua.baby}</p></div></div><input id="kidname" class="namein" maxlength="12" value="Nico">`,
        [
          {
            t: "Listo",
            f: () => {
              const b =
                ((l.$("kidname") || {}).value || "").trim().replace(/[<>&"']/g, "") || "Nico";
              ((h.child = { name: b, born: l.dayId() }),
                delete h.preg,
                l.save(),
                l.checkAch(),
                l.toast(`¡Bienvenido al mundo, ${b}!`));
            },
          },
        ],
      ),
      setTimeout(() => {
        const b = l.$("kidname");
        b && b.select();
      }, 50));
  }
  const Sa = () => {
      const h = c().child;
      if (!h) return -1;
      const b = l.dayId() - h.born;
      return b < 30 ? 0 : b < 60 ? 1 : b < 120 ? 2 : 3;
    },
    F = { x: 7 * Ae + 8, y: 5 * Ae + 8, gx: 7 * Ae + 8, gy: 5 * Ae + 8, t: 0, walk: 0 };
  return {
    isCand: x,
    status: G,
    color: R,
    isBday: va,
    hearts(h) {
      if (!x(h)) return null;
      const b = R(h),
        v = G(h),
        w =
          v === "spouse"
            ? "Tu esposa"
            : v === "eng"
              ? "Comprometidos"
              : v === "rival"
                ? "Casada"
                : "";
      return `<span class="lheart" style="--hc:${b.col}"><i></i><b>${w || "Corazón " + b.name}</b></span>`;
    },
    talk(h) {
      const b = h.d.id,
        v = c(),
        w = G(b),
        P = l.dayId();
      if (w === "spouse") {
        const aa = Ua.cands[b].spouse,
          na = v.child ? ` ¿Ya saludaste a ${v.child.name}?` : "",
          ha = v.preg ? " El bebé se movió hoy, ¿sabes?" : "";
        return (
          l.say(
            k(b),
            aa[(P + b.length) % aa.length] + (Math.random() < 0.4 ? na + ha : ""),
            [
              { t: "Te quiero" },
              {
                t: l.G.gift[b] === P ? "Ya le regalaste hoy" : "Regalar",
                f: () => (l.G.gift[b] === P ? null : l.giftPick(h)),
              },
            ],
            d(b),
          ),
          !0
        );
      }
      if (w === "free" && !v.spouse && v.evDay !== P) {
        const aa = v.ev[b] || 0,
          na = Ua.cands[b].events[aa];
        if (na && T(b) >= na.lv) return (I(b, aa), !0);
      }
      return !1;
    },
    line(h, b) {
      const v = l.G,
        w = Ua.cands[h];
      return w
        ? G(h) === "rival"
          ? `Soy muy feliz con ${k(w.rival)}. Gracias por ser tan buen amigo.`
          : G(h) === "eng"
            ? "¡Ya falta poco para la boda! Estoy nerviosa y feliz."
            : v.year >= 2 && T(h) < 60 && !c().spouse && (l.dayId() + h.length) % 3 === 0
              ? `${k(w.rival)} me invitó a pasear el domingo… no sé qué decirle.`
              : b
        : b;
    },
    buttons(h) {
      const b = h.d.id,
        v = l.G;
      return G(b) === "free" && (v.bag.pluma || 0) > 0 && !c().eng
        ? [{ t: "Dar la pluma azul", f: () => U(h) }]
        : [];
    },
    giftDelta(h, b, v) {
      const w = va(h),
        P = b ? 8 : v ? -3 : 3;
      return { delta: w && !v ? P * 2 : P, bday: w };
    },
    spot(h) {
      if (Z() === h.id) {
        const b = l.G.min / 60;
        return b >= 6 && b < 23
          ? { s: "house", at: [6, 4], r: 1 }
          : { s: "house", at: [5, 3], r: 0.2 };
      }
    },
    day(h) {
      const b = c(),
        v = l.G,
        w = l.dayId();
      for (const P in Ua.bdays)
        va(P) && h.push(`🎂 Hoy es el cumpleaños de <b>${k(P)}</b>. Un regalo hoy vale el doble.`);
      if (
        (b.eng &&
          w >= b.eng.day &&
          (h.push(`💍 ¡Hoy es tu boda con <b>${k(b.eng.id)}</b>!`), (b.pending = "boda")),
        b.spouse &&
          (T(b.spouse) >= 60 &&
            Math.random() < 0.5 &&
            ((v.bag.almuerzo = (v.bag.almuerzo || 0) + 1),
            h.push(`${k(b.spouse)} te preparó un almuerzo casero para hoy.`)),
          !b.child && !b.preg && w - b.married >= 30 && T(b.spouse) >= 90
            ? ((b.preg = w), (b.pending = "preg"))
            : b.preg && w - b.preg >= 60 && (b.pending = "bebe")),
        v.year >= Ua.rivalYear && v.season === 0 && v.day >= 7)
      )
        for (const P in Ua.cands)
          !b.rival[P] &&
            (G(P) === "free" || G(P) === "taken") &&
            T(P) < 60 &&
            ((b.rival[P] = w), h.push(`📰 ${Ua.cands[P].rivalNews}`));
    },
    morning() {
      const h = c(),
        b = h.pending;
      (delete h.pending,
        b === "boda" && h.eng
          ? ta()
          : b === "preg" && h.spouse
            ? (l.AUD.sfx("mision"),
              l.say(
                k(h.spouse),
                Ua.pregnant,
                [
                  {
                    t: "¡Vamos a ser papás!",
                    f: () => l.toast("El bebé llegará en unos 60 días."),
                  },
                ],
                d(h.spouse),
              ))
            : b === "bebe" && h.spouse && ya());
    },
    shopRow(h) {
      const b = l.G,
        v = c();
      if (
        v.spouse ||
        v.eng ||
        (b.bag.pluma || 0) > 0 ||
        !Object.keys(Ua.cands).some((na) => G(na) === "free" && R(na).name === "rojo")
      )
        return "";
      const P = Ua.feather.price,
        aa = (b.house || 0) >= Ua.feather.house;
      return (
        "<h3>Algo especial</h3>" +
        h(
          l.ICON.pluma,
          "Pluma azul",
          `${P} G`,
          aa
            ? "Según la tradición, se le da a la persona con quien quieres casarte."
            : "Para casarte necesitas ampliar tu casa en el ayuntamiento.",
          "f_pluma_" + P,
          b.money >= P,
        )
      );
    },
    drawHouse(h, b, v, w, P) {
      const aa = Sa();
      if (aa < 0) return;
      if (aa === 0) {
        const A = Mo.crib1;
        h.push({ y: 6 * Ae, f: () => b(A, 7 * Ae + 6, 5 * Ae + 1) });
        return;
      }
      const na = F;
      ((na.t -= P),
        na.t <= 0 &&
          ((na.t = 1.5 + Math.random() * 2.5),
          (na.gx = (5 + Math.random() * 3) * Ae + 8),
          (na.gy = (5 + Math.random() * 1.2) * Ae + 8)));
      const ha = na.gx - na.x,
        g = na.gy - na.y,
        i = Math.hypot(ha, g),
        y = (aa === 1 ? 8 : 16) * P;
      i > 1
        ? ((na.x += (ha / i) * Math.min(y, i)),
          (na.y += (g / i) * Math.min(y, i)),
          (na.walk += P * 5))
        : (na.walk = 0);
      const f = Math.floor(na.walk) % 2,
        p = aa === 1 ? Mo.crawl[f] : aa === 2 ? Mo.walk[f] : Mo.talk[f];
      h.push({
        y: na.y + 3,
        f: () => {
          (v(na.x, na.y + 4, 7), b(p, na.x - (p.width >> 1), na.y + 5 - p.height));
        },
      });
    },
    houseAct(h, b) {
      const v = c(),
        w = Sa();
      if (w < 0) return !1;
      const P = h * Ae + 8,
        aa = b * Ae + 8;
      if (
        !(w === 0
          ? h >= 7 && h <= 8 && b >= 5 && b <= 6
          : Math.abs(F.x - P) < 12 && Math.abs(F.y - aa) < 12)
      )
        return !1;
      const ha = Ua.child[w],
        g = l.dayId();
      return (
        v.kidDay !== g && ((v.kidDay = g), l.float(P, aa - 16, "♥", "#ff8aa0")),
        l.AUD.sfx("blip"),
        l.say(v.child.name, ha[(g + w) % ha.length], [{ t: "Cerrar" }], l.ICON.farmer),
        !0
      );
    },
    calText() {
      const h = l.G;
      let b = [];
      for (let P = 0; P < 30 && b.length < 2; P++) {
        const aa = (h.season + Math.floor((h.day - 1 + P) / 30)) % 4,
          na = ((h.day - 1 + P) % 30) + 1;
        for (const ha in Ua.bdays) {
          const g = Ua.bdays[ha];
          g[0] === aa && g[1] === na && b.push(`${k(ha)} (${na} de ${Jn[aa]})`);
        }
      }
      const v = c();
      let w = b.length ? ` Próximos cumpleaños: ${b.join(", ")}.` : "";
      return (
        v.eng &&
          (w += ` Tu boda con ${k(v.eng.id)} es en ${Math.max(0, v.eng.day - l.dayId())} días.`),
        w
      );
    },
    churchLine() {
      const h = c();
      return h.eng
        ? `La boda con ${k(h.eng.id)} será en ${Math.max(0, h.eng.day - l.dayId())} días. Aquí los espero.`
        : null;
    },
    evalLine() {
      const h = c();
      return h.spouse
        ? `Te casaste con ${k(h.spouse)}${h.child ? ` y tienen un hijo, ${h.child.name}` : ""}. Tu abuelo estaría feliz de ver la granja llena de vida.`
        : "";
    },
  };
}
const Ra = Za.phase4,
  ce = 16,
  sc = ["Primavera", "Verano", "Otoño", "Invierno"],
  { paint: Ye, outline: Uo } = V;
function as(l) {
  return Uo(
    Ye(16, 22, (c) => {
      (c(0, 6, 16, 16, "#5a5c64"),
        c(0, 6, 16, 2, "#7a7c84"),
        c(1, 8, 14, 1, "#3a3c44"),
        c(2, 11, 12, 8, "#2a2a30"),
        c(3, 12, 10, 6, "#3a1a10"));
      const T = l ? ["#ffd25a", "#ef8a2a"] : ["#ef8a2a", "#ffd25a"];
      (c(4, 14, 8, 4, T[1]),
        c(5 + l, 13, 3, 3, T[0]),
        c(9 - l, 14, 2, 2, T[0]),
        c(3, 3, 4, 3, "#2a2a30"),
        c(4, 2, 2, 1, "#8a8c94"),
        c(9, 4, 5, 2, "#8a5a32"),
        c(11, 2, 1, 2, "#8a5a32"),
        c(6, 0, 1, 2, "rgba(255,255,255,.5)"));
    }),
  );
}
function rc(l) {
  return Uo(
    Ye(14, 12, (c) => {
      if (l.cup) {
        (c(3, 2, 8, 9, "#fffaf0"),
          c(3, 2, 8, 1, "#ffffff"),
          c(4, 3, 6, 3, l.col),
          c(11, 4, 2, 4, "#fffaf0"),
          c(4, 10, 6, 1, "#d8c8b0"));
        return;
      }
      if (l.bowl) {
        (c(1, 5, 12, 6, "#f4ece0"),
          c(2, 10, 10, 1, "#c8b8a0"),
          c(1, 5, 12, 1, "#ffffff"),
          c(2, 4, 10, 2, l.col),
          c(3, 3, 3, 1, l.col),
          c(8, 3, 2, 1, "#ffffff"));
        return;
      }
      (c(0, 7, 14, 4, "#ffffff"),
        c(1, 10, 12, 1, "#d8d0c4"),
        c(3, 3, 8, 5, l.col),
        c(4, 2, 6, 1, l.col),
        c(4, 3, 2, 1, "rgba(255,255,255,.6)"),
        c(9, 5, 1, 1, "#4caf3c"),
        c(6, 6, 1, 1, "#2b1a10"));
    }),
  );
}
function lc() {
  return Uo(
    Ye(44, 40, (l) => {
      (l(10, 18, 24, 20, "#f4ecd8"),
        l(10, 18, 24, 2, "#ffffff"),
        l(10, 36, 24, 2, "#c8b8a0"),
        l(18, 24, 8, 14, "#8a5a32"),
        l(19, 25, 6, 12, "#a06a38"),
        l(23, 31, 1, 1, "#ffd25a"),
        l(12, 23, 4, 4, "#9fd8f2"),
        l(28, 23, 4, 4, "#9fd8f2"),
        l(12, 23, 4, 1, "#4a2c16"),
        l(28, 23, 4, 1, "#4a2c16"));
      for (let c = 0; c < 18; c++) {
        const T = Math.round(8 + c * 1.95);
        l(22 - T, c + 2, T * 2, 1, c < 3 ? "#ff6a5a" : "#e8414a");
      }
      for (const [c, T, M] of [
        [10, 8, 4],
        [24, 6, 3],
        [30, 13, 4],
        [16, 14, 3],
        [36, 16, 2],
        [6, 16, 2],
      ])
        l(c, T, M, M - 1, "#fff4e8");
      l(2, 19, 40, 2, "#a8282a");
    }),
  );
}
function es(l, c) {
  return Uo(
    Ye(10, 13, (T) => {
      (T(3, 0, 4, 1, l),
        T(2, 1, 6, 2, l),
        T(1, 3, 8, 1, l),
        T(4, -1, 2, 1, l),
        T(2, 4, 6, 4, "#f6d0b0"),
        T(3, 6, 1, 1, "#2b1a10"),
        T(6, 6, 1, 1, "#2b1a10"),
        T(4, 7, 2, 1, "#e88a8a"),
        T(2, 8, 6, 3, l),
        T(3, 8, 4, 1, "#ffffff"),
        T(2 + c, 11, 2, 2, "#4a2c16"),
        T(6 - c, 11, 2, 2, "#4a2c16"));
    }),
  );
}
function ic() {
  return Ye(40, 40, (l) => {
    (l(0, 0, 40, 40, "#c8ecd8"),
      l(8, 10, 24, 22, "#5ab84a"),
      l(10, 8, 20, 4, "#5ab84a"),
      l(11, 6, 18, 4, "#e8e4d0"),
      l(13, 5, 14, 2, "#f4f0e0"),
      l(12, 16, 5, 5, "#ffffff"),
      l(23, 16, 5, 5, "#ffffff"),
      l(14, 18, 2, 2, "#2b1a10"),
      l(25, 18, 2, 2, "#2b1a10"),
      l(15, 24, 10, 4, "#f3cc3a"),
      l(16, 27, 8, 1, "#c8a02a"),
      l(6, 32, 28, 8, "#3f8a34"),
      l(10, 33, 20, 6, "#8a6a3a"));
  });
}
function os(l) {
  return Uo(
    Ye(18, 30, (c) => {
      (c(4, 2, 10, 14, "#7ad0c0"),
        c(5, 3, 8, 7, "#f8e4d4"),
        c(7, 6, 1, 1, "#2b4a6a"),
        c(10, 6, 1, 1, "#2b4a6a"),
        c(8, 8, 2, 1, "#e88a8a"),
        c(5, 1, 8, 2, "#7ad0c0"),
        c(8, 0, 2, 1, "#ffd25a"),
        c(3, 12, 12, 16, "#f4f8ff"),
        c(3, 12, 12, 1, "#ffffff"),
        c(2, 14, 2, 8, "#f4f8ff"),
        c(14, 14, 2, 8, "#f4f8ff"),
        c(4, 18, 10, 1, "#c8e0f0"),
        c(1 + l, 26, 16 - l * 2, 3, "rgba(180,230,255,.8)"));
    }),
  );
}
const Ge = (() => {
  const l = { stove: [as(0), as(1)], hut: lc(), sprites: {}, goddess: [os(0), os(1)], icons: {} };
  for (const c of Ra.sprites) l.sprites[c.id] = [es(c.hat, 0), es(c.hat, 1)];
  for (const c of Ra.recipes) l.icons[c.id] = rc(c);
  return (
    (l.icons.kappa = ic()),
    (l.icons.tifon = Ye(12, 12, (c) => {
      (c(2, 2, 8, 4, "#6a7a8a"), c(1, 4, 10, 3, "#8a9aaa"));
      for (let T = 0; T < 4; T++) c(2 + T * 2, 8 + (T % 2), 1, 3, "#4f93d6");
      (c(7, 7, 2, 1, "#ffd25a"), c(6, 8, 2, 1, "#ffd25a"), c(7, 9, 1, 2, "#ffd25a"));
    })),
    (l.icons.ventisca = Ye(12, 12, (c) => {
      (c(2, 2, 8, 4, "#c8d4e4"), c(1, 4, 10, 3, "#e4ecf6"));
      for (const [T, M] of [
        [2, 8],
        [5, 9],
        [8, 8],
        [3, 11],
        [7, 11],
        [10, 10],
      ])
        c(T, M, 1, 1, "#ffffff");
      (c(0, 9, 4, 1, "#ffffff"), c(6, 10, 5, 1, "#ffffff"));
    })),
    l
  );
})();
function cc(l) {
  const c = () => {
      const i = l.G;
      return (
        i.p4 ||
          (i.p4 = {
            rec: Ra.recipes.filter((y) => y.known).map((y) => y.id),
            cooked: 0,
            spr: {},
            hire: {},
            sprDay: {},
            god: 0,
            godDay: 0,
            kappa: 0,
            tv: 0,
          }),
        i.p4
      );
    },
    T = Object.fromEntries(Ra.recipes.map((i) => [i.id, i])),
    M = (i) => (Ra.alias[i] || [i]).find((f) => (l.G.bag[f] || 0) > 0),
    k = (i, y, f, p) => l.say(i, y, f || [{ t: "Cerrar" }], p),
    d = {
      skin: "#f8e4d4",
      hair: "#7ad0c0",
      hairStyle: "long",
      top: "#f4f8ff",
      topStyle: "robe",
      bottom: "#f4f8ff",
      shoes: "#f4f8ff",
      bg: "#d8f4ff",
    };
  let x = null;
  const Z = () => x || (x = V.url(lt(d), 3));
  let G = null;
  function R() {
    const i = c(),
      y = l.G,
      f = i.rec
        .map((A) => {
          const W = T[A],
            _ = W.in.every(M);
          return `<div class="row"><img src="${l.ICON[A]}" alt=""><div><b>${W.n}</b> <span class="pr">+${W.eat}</span><small>${W.in.map((K) => `${M(K) ? "✔" : "✘"} ${l.itemName(K)}`).join(" · ")} · vale ${W.sell} G</small></div><button class="b" data-ck="${A}" ${_ ? "" : "disabled"}>Cocinar</button></div>`;
        })
        .join(""),
      p = Ra.recipes.length - i.rec.length;
    (l.dialog(
      `<h2>Cocina</h2><p class="foot">Los ingredientes salen de tu mochila. ${p ? `Te faltan ${p} recetas: míralas en el canal de cocina los lunes y jueves.` : "¡Conoces todas las recetas!"}</p>${f}`,
      [{ t: "Salir" }],
    ),
      l
        .$("dlgp")
        .querySelectorAll("[data-ck]")
        .forEach(
          (A) =>
            (A.onclick = () => {
              const W = T[A.dataset.ck];
              for (const K of W.in) {
                const oa = M(K);
                y.bag[oa]--;
              }
              ((y.bag[W.id] = (y.bag[W.id] || 0) + 1),
                i.cooked++,
                l.stat("cooked"),
                l.AUD.sfx("cosecha"),
                l.float(l.P.x, l.P.y - 22, `¡${W.n}!`, "#ffe27a"),
                l.checkAch());
              const _ = l.$("dlgp").scrollTop;
              (R(), (l.$("dlgp").scrollTop = _));
            }),
        ));
  }
  function va() {
    const i = c(),
      y = l.wd();
    return y !== 0 && y !== 3
      ? null
      : i.tv === l.dayId()
        ? "visto"
        : Ra.recipes.find((p) => !i.rec.includes(p.id)) || "todas";
  }
  function z() {
    const i = l.G;
    l.dialog("<h2>Televisión</h2><p>¿Qué canal quieres ver?</p>", [
      {
        t: "Clima",
        f: () => {
          const y = l.nextFest(),
            f = i.tomorrowStorm;
          k(
            "Canal del clima",
            `Pronóstico para mañana: ${f ? (f === "tifon" ? "¡ALERTA DE TIFÓN! Quédese en casa." : "¡ALERTA DE VENTISCA! No salga de casa.") : l.WNAME[i.tomorrow] + ". " + (i.tomorrow === "lluvia" ? "No hará falta regar." : i.tomorrow === "nieve" ? "Abríguese bien." : "Un buen día para trabajar el campo.")}${y ? (y.k === 0 ? ` ¡Hoy es el ${y.f.n}!` : ` Faltan ${y.k} días para el ${y.f.n}.`) : ""}`,
            [{ t: "Otro canal", f: z }, { t: "Apagar" }],
          );
        },
      },
      {
        t: "Noticias",
        f: () => {
          const y = l.nextFest(),
            f = Ra.news[(l.dayId() * 7) % Ra.news.length];
          k(
            "Noticias del Valle",
            `${f}${y && y.k > 0 ? ` Recuerde: el ${y.f.n} es el ${y.f.d} de ${sc[y.f.s]}.` : ""}`,
            [{ t: "Otro canal", f: z }, { t: "Apagar" }],
          );
        },
      },
      {
        t: "Cocina",
        f: () => {
          const y = c(),
            f = va();
          if (f && typeof f == "object")
            return (
              y.rec.push(f.id),
              (y.tv = l.dayId()),
              l.AUD.sfx("mision"),
              k(
                "Cocinando con Inés",
                `¡Hola, cocineros! Hoy preparamos ${f.n}. Solo necesitan: ${f.in.map((A) => l.itemName(A)).join(", ")}. ¡Anótenlo!`,
                [{ t: "¡Aprendí una receta!", f: () => l.toast(`Nueva receta: ${f.n}`) }],
              )
            );
          const p = T[y.rec[l.dayId() % y.rec.length]];
          k(
            "Cocinando con Inés",
            f === "todas"
              ? "Ya conoces todas mis recetas. ¡Eres un chef de verdad!"
              : `Hoy repetimos ${p.n}: ${p.in.map((A) => l.itemName(A)).join(", ")}. Recetas nuevas los lunes y jueves.${(l.G.house || 0) < 2 ? " Para cocinar necesitas la cocina de la casa completa." : ""}`,
            [{ t: "Otro canal", f: z }, { t: "Apagar" }],
          );
        },
      },
      {
        t: "Telenovela",
        f: () =>
          k("Corazones del Valle", Ra.novela[l.dayId() % Ra.novela.length], [
            { t: "Otro canal", f: z },
            { t: "Apagar" },
          ]),
      },
    ]);
  }
  const I = (i) => (c().hire[i] || 0) >= l.dayId();
  function U() {
    const i = c(),
      y = l.dayId(),
      f = Ra.sprites
        .map((p) => {
          const A = i.spr[p.id] || 0,
            W = I(p.id);
          return `<div class="row"><img src="${l.ICON["spr_" + p.id]}" alt=""><div><b>${p.n}</b> <span class="pr">${"♥".repeat(Math.floor(A / 20))}${"♡".repeat(5 - Math.floor(A / 20))}</span><small>${p.jobN}. ${W ? `Trabaja hasta el día ${((i.hire[p.id] - 1) % 30) + 1}.` : A >= 20 ? "Acepta trabajar para ti." : "Aún no confía en ti (habla y regálale)."}</small></div><span class="col2"><button class="b" data-sp="t_${p.id}" ${i.sprDay[p.id] === y ? "disabled" : ""}>Hablar</button><button class="b" data-sp="h_${p.id}" ${A >= 20 && !W ? "" : "disabled"}>Contratar</button></span></div>`;
        })
        .join("");
    (l.dialog(
      `<h2>Casita de los duendes</h2><p class="foot">Habla con ellos cada día y dales regalos en las manos. Contratados, trabajan desde temprano en tu granja. ¡Gratis!</p>${f}`,
      [{ t: "Salir" }],
    ),
      l
        .$("dlgp")
        .querySelectorAll("[data-sp]")
        .forEach(
          (p) =>
            (p.onclick = () => {
              const [A, W] = p.dataset.sp.split("_"),
                _ = Ra.sprites.find((K) => K.id === W);
              if (A === "t")
                return (
                  (i.sprDay[W] = y),
                  (i.spr[W] = Math.min(100, (i.spr[W] || 0) + 4)),
                  l.AUD.sfx("blip"),
                  k(
                    _.n,
                    [
                      "¡Hola, hola! ¿Quieres jugar?",
                      "¡Somos los duendes de la colina!",
                      "¿Me traes algo rico?",
                      "Trabajar en tu granja es divertido.",
                    ][y % 4],
                    [{ t: "Volver", f: U }],
                    l.ICON["spr_" + W],
                  )
                );
              l.dialog(
                `<h2>Contratar a ${_.n}</h2><p>${_.jobN}. ¿Por cuántos días?</p>`,
                [1, 3, 7]
                  .map((K) => ({
                    t: `${K} día${K > 1 ? "s" : ""}`,
                    f: () => {
                      ((i.hire[W] = y + K),
                        l.stat("hired"),
                        l.AUD.sfx("mision"),
                        l.checkAch(),
                        k(
                          _.n,
                          `¡Trato hecho! Empiezo mañana temprano y trabajo ${K} día${K > 1 ? "s" : ""}.`,
                          [{ t: "Gracias", f: U }],
                          l.ICON["spr_" + W],
                        ));
                    },
                  }))
                  .concat([{ t: "Volver", f: U }]),
              );
            }),
        ));
  }
  function ta(i) {
    const y = c();
    (l.dayId(),
      l.dialog(
        `<h2>¿A qué duende le das ${l.itemName(i).toLowerCase()}?</h2>`,
        Ra.sprites.map((f) => ({
          t: f.n,
          f: () => {
            const p = f.likes.includes(i);
            ((y.spr[f.id] = Math.min(100, (y.spr[f.id] || 0) + (p ? 10 : 4))),
              l.AUD.sfx(p ? "mision" : "cosecha"),
              k(
                f.n,
                p ? "¡Mi favorito! ¡Gracias, gracias!" : "¡Oh, un regalo! Gracias.",
                [{ t: "De nada" }],
                l.ICON["spr_" + f.id],
              ));
          },
        })),
      ));
  }
  function ya(i) {
    const y = c(),
      f = l.G,
      p = l.dayId(),
      A = [];
    if (I("chispa")) {
      let W = 0,
        _ = 0;
      const K = Math.min(45, 20 + Math.floor((y.spr.chispa || 0) * 0.25));
      for (const oa of f.map)
        for (const B of oa)
          if (B.k === "soil" && B.crop && !B.crop.dead) {
            const sa = l.CROPS[B.crop.type];
            W < K &&
              sa.kind !== "grass" &&
              B.crop.age >= sa.days &&
              ((_ += sa.sell),
              W++,
              sa.regrow ? (B.crop.age = sa.days - sa.regrow) : (B.crop = null));
          }
      W &&
        ((f.ship += _),
        (f.shipN += W),
        l.stat("crops", W),
        l.stat("harvested", W),
        A.push(`Chispa cosechó ${W} y los dejó en la caja (${_} G)`));
    }
    if (I("gota")) {
      const W = Math.min(80, 40 + Math.floor((y.spr.gota || 0) * 0.4));
      let _ = 0;
      for (const K of f.map)
        for (const oa of K)
          _ < W && oa.k === "soil" && oa.crop && !oa.crop.dead && !oa.wet && ((oa.wet = !0), _++);
      _ && A.push(`Gota regó ${_} cultivos${_ >= W ? " (no le alcanzó para todos)" : ""}`);
    }
    if (I("trebol")) {
      const W = f.animals.length;
      W &&
        f.fodder >= W &&
        ((f.fodder -= W), (f.trough = p), A.push("Trébol puso forraje en el comedero"));
      for (const _ of f.hens) !_.fed && f.feed > 0 && (f.feed--, (_.fed = !0));
    }
    A.length && i.push("🍄 " + A.join(". ") + ".");
  }
  function Sa(i, y, f) {
    const p = c(),
      A = l.G;
    if (i < 10 || p.cursed || Math.random() > 0.04) return !1;
    const W = ["azada", "regadera", "martillo"].filter((K) => !(p.blessed || []).includes(K));
    if (!W.length) return !1;
    const _ = W[Math.floor(Math.random() * W.length)];
    return (
      (p.cursed = { tool: _, pray: 0, prev: A.lvl[_] || 1, day: 0 }),
      (A.lvl[_] = 4),
      l.AUD.sfx("cansado"),
      l.emit("spark", y, f, 16),
      setTimeout(
        () =>
          k(
            "Herramienta maldita",
            `Entre las rocas encontraste ${_ === "martillo" ? "un martillo antiguo" : "una " + F(_) + " antigua"} que brilla con un aura oscura. Se pegó a tu mano: es poderosa, pero gasta el doble de energía. Dicen que rezar en la iglesia rompe las maldiciones…`,
            [{ t: "Uy…" }],
          ),
        300,
      ),
      !0
    );
  }
  const F = (i) => ({ azada: "azada", regadera: "regadera", martillo: "martillo" })[i];
  function h(i, y) {
    const f = c();
    return f.cursed && f.cursed.tool === i
      ? y * 2
      : (f.blessed || []).includes(i)
        ? Math.ceil(y / 2)
        : y;
  }
  function b(i, y) {
    const f = c(),
      p = i === "martillo";
    return f.cursed && f.cursed.tool === i
      ? y + (p ? " maldito" : " maldita")
      : (f.blessed || []).includes(i)
        ? y + (p ? " bendito" : " bendita")
        : y;
  }
  function v() {
    const i = c();
    if (!i.cursed) return "";
    if ((i.cursed.pray++, i.cursed.pray >= 10)) {
      const y = i.cursed.tool;
      return (
        (i.blessed = (i.blessed || []).concat(y)),
        delete i.cursed,
        l.AUD.sfx("mision"),
        l.checkAch(),
        " ¡La maldición se rompió! Tu herramienta ahora está bendita: trabaja como la de oro y gasta la mitad de energía."
      );
    }
    return ` Sientes que la maldición se debilita (${i.cursed.pray}/10).`;
  }
  function w() {
    const i = l.G;
    ((i.storm = i.tomorrowStorm || null),
      i.storm && (i.weather = i.storm === "tifon" ? "lluvia" : "nieve"));
    const y = Math.random();
    ((i.tomorrowStorm =
      i.season === 1 && y < 0.06 ? "tifon" : i.season === 3 && y < 0.06 ? "ventisca" : null),
      i.tomorrowStorm && (i.tomorrow = i.tomorrowStorm === "tifon" ? "lluvia" : "nieve"));
  }
  function P() {
    const i = l.G;
    let y = 0;
    for (let p = 0; p < 40 && y < 10; p++) {
      const A = 1 + Math.floor(Math.random() * 17),
        W = 7 + Math.floor(Math.random() * 12);
      i.map[W][A].k === "grass" &&
        ((i.map[W][A] = { k: Math.random() < 0.5 ? "branch" : "weed" }), y++);
    }
    let f = 0;
    for (const p of i.map)
      for (const A of p)
        A.k === "soil" &&
          A.crop &&
          !A.crop.dead &&
          Math.random() < 0.08 &&
          ((A.crop.dead = !0), f++);
    return { n: y, dead: f };
  }
  function aa(i, y, f) {
    const p = c(),
      A = l.dayId();
    return i === "pepino"
      ? (p.kappa++,
        (G = { kind: "kappa", x: y, y: f, t: 0 }),
        l.AUD.sfx("agua"),
        l.emit("water", y, f, 14),
        p.kappa === 10
          ? k(
              "Kappa",
              Ra.kappa.gift,
              [
                {
                  t: "¡Gracias, Kappa!",
                  f: () => l.powerBerry("kappa", "El Kappa te regaló una baya de poder."),
                },
              ],
              l.ICON.kappa,
            )
          : k(
              "Kappa",
              Ra.kappa.hi + (p.kappa < 10 ? ` (${p.kappa}/10)` : ""),
              [{ t: "Kyuu" }],
              l.ICON.kappa,
            ),
        !0)
      : !l.CROPS[i] && !l.ITEMS[i]
        ? !1
        : ((G = { kind: "diosa", x: y, y: f, t: 0 }),
          l.AUD.sfx("mision"),
          l.emit("spark", y, f, 16),
          p.godDay === A
            ? (k("Diosa de la Cosecha", Ra.goddess.again, null, Z()), !0)
            : ((p.godDay = A),
              p.god++,
              p.god === 10
                ? k(
                    "Diosa de la Cosecha",
                    Ra.goddess.gift,
                    [
                      {
                        t: "Gracias, Diosa",
                        f: () =>
                          l.powerBerry("diosa", "La Diosa de la Cosecha te dio una baya de poder."),
                      },
                    ],
                    Z(),
                  )
                : k("Diosa de la Cosecha", Ra.goddess.hi + ` (Ofrendas: ${p.god})`, null, Z()),
              !0));
  }
  function na(i, y) {
    const f = l.G,
      p = (_) => l.NPCS.forEach((K) => l.addFr(K.id, _)),
      A = (_) => l.ICON["npc_" + _],
      W = (_, K, oa, B, sa) => {
        const ia = oa >= B[0] ? 0 : oa >= B[1] ? 1 : 2,
          Ca = [2e3, 1e3, 300][ia];
        return (
          (f.money += Ca),
          l.AUD.sfx("moneda"),
          k(
            l.NPCS.find((Fa) => Fa.id === _).n,
            `${K} ¡${["Primer lugar", "Segundo lugar", "Premio de participación"][ia]}! Te llevas ${Ca} G.`,
            [{ t: "¡Gracias!", f: y }],
            A(_),
          ),
          ia
        );
      };
    switch (i.id) {
      case "anonuevo":
        return (
          p(4),
          (f.bag.pastel = (f.bag.pastel || 0) + 1),
          k(
            "Don Ernesto",
            "¡Feliz año nuevo, vecinos! Que este año traiga buenas cosechas. Toma, un pastel para empezar con dulzura.",
            [{ t: "¡Feliz año!", f: y }],
            A("ernesto"),
          ),
          !0
        );
      case "carrera": {
        if (!f.horse)
          return (
            k(
              "Julián",
              "Esta es la carrera de caballos. Cuando tengas uno, ¡inscríbete! Hoy puedes mirar desde las gradas.",
              [{ t: "Animar", f: y }],
              A("julian"),
            ),
            !0
          );
        const _ = (f.horse.aff || 0) + Math.random() * 40;
        return (
          W("julian", `${f.horse.name} corrió con todo el corazón…`, _, [70, 40]) === 0 &&
            setTimeout(
              () => l.powerBerry("carrera", "Con la medalla de oro venía una baya de poder."),
              600,
            ),
          !0
        );
      }
      case "playa":
        return (
          p(4),
          (f.bag.coral = (f.bag.coral || 0) + 1),
          k(
            "Samuel",
            "¡Día del Mar! Todo el pueblo se baña hoy en el río y en la playa. Encontré este coral para ti.",
            [{ t: "¡Al agua!", f: y }],
            A("samuel"),
          ),
          !0
        );
      case "cocina": {
        const _ = Object.keys(f.bag)
          .filter((oa) => f.bag[oa] > 0 && T[oa])
          .sort((oa, B) => T[B].sell - T[oa].sell);
        if (!_.length)
          return (
            k(
              "Doña Inés",
              "¡Bienvenido al Concurso de Cocina! Trae un plato en tu mochila para participar. Aprende recetas en el canal de cocina.",
              [{ t: "Otra vez será", f: y }],
              A("ines"),
            ),
            !0
          );
        const K = _[0];
        return (
          f.bag[K]--,
          W("ines", `El jurado probó tu ${T[K].n}…`, T[K].sell + Math.random() * 150, [400, 200]),
          !0
        );
      }
      case "vacas":
      case "ovejas": {
        const _ = i.id === "vacas" ? "vaca" : "oveja",
          K = f.animals.filter((oa) => oa.type === _).sort((oa, B) => B.aff - oa.aff)[0];
        return K
          ? ((K.aff = Math.min(100, K.aff + 10)),
            W("julian", `${K.name} está preciosa. El jurado la revisó con lupa…`, K.aff, [80, 50]),
            !0)
          : (k(
              "Julián",
              `Hoy es el ${i.n}. Compra ${_ === "vaca" ? "una vaca" : "una oveja"} y cuídala mucho para el próximo año.`,
              [{ t: "Entendido", f: y }],
              A("julian"),
            ),
            !0);
      }
      case "pesca": {
        const _ = (f.bag.pezS || 0) + (f.bag.pezM || 0) * 2 + (f.bag.pezL || 0) * 4;
        return (
          W(
            "tomas",
            `Torneo de pesca: contamos los peces de tu mochila (los grandes valen más). Sumaste ${_} puntos…`,
            _,
            [10, 4],
          ),
          !0
        );
      }
      case "calabazas": {
        const _ = ["pastel", "pastelF", "pan", "fresa", "jugo", "palomitas", "mermelada"].find(
          (K) => (f.bag[K] || 0) > 0,
        );
        return (
          _
            ? (f.bag[_]--,
              l.addFr("pablo", 12),
              k(
                "Pablo",
                `¡Dulce o truco! ¿Me das ${l.itemName(_).toLowerCase()}? ¡Sííí! Eres el mejor.`,
                [{ t: "¡Feliz noche!", f: y }],
                A("pablo"),
              ))
            : (l.addFr("pablo", -2),
              k(
                "Pablo",
                "¡Dulce o truco! ¿No tienes nada dulce? Entonces… ¡truco! (Te llenó los bolsillos de hojas secas.)",
                [{ t: "Jaja, perdón", f: y }],
                A("pablo"),
              )),
          !0
        );
      }
      case "nieve": {
        p(3);
        const _ = Object.values(f.fr).reduce((K, oa) => K + oa, 0) / 20 + Math.random() * 40;
        return (
          W(
            "carmen",
            "Hiciste un muñeco de nieve con bufanda y sombrero. Los vecinos votaron…",
            _,
            [60, 35],
          ),
          !0
        );
      }
      case "gallinas": {
        const _ = f.hens.length + f.hens.filter((K) => K.fed).length;
        return (
          W(
            "ernesto",
            `Concurso de gallinas: trajiste a tus ${f.hens.length} gallinas…`,
            _ + Math.random() * 3,
            [8, 4],
          ),
          !0
        );
      }
      case "finano":
        return (
          p(4),
          l.fireworks(25),
          k(
            "Padre Ramiro",
            "Diez, nueve, ocho… ¡Feliz fin de año! Gracias por un año más en Valle Sereno. Que el próximo sea aún mejor.",
            [{ t: "¡Salud!", f: y }],
            A("ramiro"),
          ),
          !0
        );
    }
    return !1;
  }
  function ha(i, y, f, p, A, W) {
    const _ = A / 1e3,
      K = l.G;
    if (
      i === "hill" &&
      (y.push({
        y: 10 * ce,
        sh: [Ge.hut, 3 * ce - 6, 10 * ce - 38, 10 * ce - 1],
        f: () => {
          (p(4 * ce + 8, 10 * ce - 1, 30), f(Ge.hut, 3 * ce - 6, 10 * ce - 38));
        },
      }),
      Ra.sprites.forEach((oa, B) => {
        if (I(oa.id) && K.min < 18 * 60) return;
        const sa = (3 + B * 1.3) * ce + 4 + Math.sin(_ * 0.8 + B) * 6,
          ia = 10 * ce + 10,
          Ca = Ge.sprites[oa.id][Math.floor(_ * 3 + B) % 2];
        y.push({
          y: ia + 2,
          f: () => {
            (p(sa, ia + 3, 6),
              f(Ca, sa - 5, ia - 10 + Math.round(Math.abs(Math.sin(_ * 4 + B)) * -2)));
          },
        });
      }),
      G)
    ) {
      G.t += W;
      const oa = G,
        B = Math.min(1, oa.t * 2),
        sa = oa.t > 3.5;
      (oa.kind === "diosa"
        ? y.push({
            y: 999,
            f: () => {
              ((l.ctx.globalAlpha = sa ? Math.max(0, 1 - (oa.t - 3.5) * 2) : B),
                f(Ge.goddess[Math.floor(_ * 3) % 2], oa.x - 9, oa.y - 28 - Math.round(B * 4)),
                (l.ctx.globalAlpha = 1),
                Math.random() < 0.3 &&
                  l.emit("spark", oa.x + (Math.random() - 0.5) * 20, oa.y - 20, 1));
            },
          })
        : y.push({
            y: 999,
            f: () => {
              const ia = Ge.icons.kappa;
              (l.ctx.save(),
                (l.ctx.globalAlpha = sa ? Math.max(0, 1 - (oa.t - 3.5) * 2) : B),
                l.ctx.drawImage(
                  ia,
                  8,
                  6,
                  24,
                  20,
                  Math.round(oa.x - 8),
                  Math.round(oa.y - 10 - B * 3),
                  16,
                  13,
                ),
                l.ctx.restore());
            },
          }),
        oa.t > 4 && (G = null));
    }
    i === "farm" &&
      K.min >= 6 * 60 &&
      K.min < 12 * 60 &&
      Ra.sprites.forEach((oa, B) => {
        if (!I(oa.id)) return;
        const sa =
            oa.id === "trebol"
              ? (19 + 2 * Math.sin(_ * 0.3)) * ce
              : (4 + B * 5 + 3 * Math.sin(_ * 0.25 + B)) * ce,
          ia = oa.id === "trebol" ? 11 * ce : (10 + B * 2 + 1.5 * Math.cos(_ * 0.2 + B)) * ce,
          Ca = Ge.sprites[oa.id][Math.floor(_ * 5) % 2];
        y.push({
          y: ia + 2,
          f: () => {
            (p(sa, ia + 3, 6),
              f(Ca, sa - 5, ia - 10),
              Math.random() < 0.04 &&
                l.emit(
                  oa.id === "gota" ? "water" : oa.id === "chispa" ? "spark" : "weed",
                  sa,
                  ia,
                  3,
                ));
          },
        });
      });
  }
  function g(i, y, f) {
    if ((l.G.house || 0) < 2) return;
    const p = Ge.stove[Math.floor(f / 250) % 2];
    i.push({ y: 4 * ce - 2, f: () => y(p, 8 * ce, 3 * ce - 6) });
  }
  return {
    kitchen: R,
    tv: z,
    hutMenu: U,
    giveSprite: ta,
    mineFind: Sa,
    cost: h,
    toolName: b,
    pray: v,
    weather: w,
    offer: aa,
    festival: na,
    drawScene: ha,
    drawHouse: g,
    houseTile(i, y, f) {
      return (l.G.house || 0) >= 2 && i === 8 && y === 3 ? "K" : f;
    },
    icons() {
      const i = {};
      for (const y in Ge.icons) i[y] = V.url(Ge.icons[y], 3);
      for (const y of Ra.sprites) i["spr_" + y.id] = V.url(Ge.sprites[y.id][0], 4);
      return i;
    },
    day(i) {
      const y = l.G,
        f = c();
      if (y.storm)
        i.unshift(
          y.storm === "tifon"
            ? "🌀 <b>¡Hay un tifón!</b> El viento no te deja salir de casa. Descansa hoy."
            : "❄️ <b>¡Hay una ventisca!</b> No se puede salir de casa. Descansa hoy.",
        );
      else if (f.stormed) {
        const p = P();
        i.push(
          `La tormenta dejó ${p.n} ramas y malezas en tu campo${p.dead ? ` y arruinó ${p.dead} cultivos` : ""}.`,
        );
      }
      ((f.stormed = !!y.storm),
        y.storm || ya(i),
        y.tomorrowStorm &&
          i.push(
            `⚠️ El canal del clima anuncia ${y.tomorrowStorm === "tifon" ? "un tifón" : "una ventisca"} para mañana.`,
          ));
    },
    blockedExit() {
      const i = l.G;
      return i.storm
        ? i.storm === "tifon"
          ? "Afuera ruge el tifón. Es peligroso salir hoy."
          : "La ventisca no deja ver nada. Mejor quédate en casa."
        : null;
    },
    wname(i) {
      const y = l.G;
      return y.storm ? (y.storm === "tifon" ? "Tifón" : "Ventisca") : null;
    },
    weatherIcon() {
      return l.G.storm || null;
    },
    ach: {
      chef: () => (c().cooked || 0) >= 10,
      duendes: () => (l.G.stats.hired || 0) >= 1,
      bendita: () => (c().blessed || []).length >= 1,
      fiestero: () => (l.G.stats.fests || 0) >= 12,
    },
  };
}
const la = 16,
  Ee = 12,
  { cnv: fc, paint: ls, outline: dc } = V;
function uc(l, c, T, M, k, d, x, Z) {
  c(T, M, k, d, x);
  for (let G = M + 3; G < M + d; G += 5) c(T, G, k, 1, Z);
}
function hc(l) {
  const c = l === "establo" ? 9 : 8,
    T = fc(Ee * la, c * la),
    M = T.getContext("2d"),
    k = (x, Z, G, R, va) => {
      ((M.fillStyle = va), M.fillRect(x, Z, G, R));
    };
  k(0, 0, Ee * la, c * la, "#2b1a10");
  for (let x = 2; x < c - 1; x++)
    for (let Z = 1; Z < Ee - 1; Z++) {
      const G = Z * la,
        R = x * la;
      k(G, R, la, la, l === "establo" ? "#a87a4a" : "#b8905a");
      for (let va = 0; va < 6; va++) {
        const z = (Z * 7 + x * 13 + va * 5) % 14,
          I = (Z * 3 + x * 11 + va * 7) % 14;
        k(G + z, R + I, 2 + (va % 2), 1, va % 3 ? "#e8c870" : "#d0a850");
      }
    }
  (uc(
    M,
    k,
    la,
    0,
    (Ee - 2) * la,
    2 * la,
    l === "establo" ? "#b8402e" : "#c8975a",
    l === "establo" ? "#98301e" : "#a87a40",
  ),
    k(la, 2 * la - 4, (Ee - 2) * la, 4, "#5a3418"),
    k(la, 0, (Ee - 2) * la, 3, "#4a2c16"));
  for (const x of [3, 8])
    (k(x * la, 6, 18, 14, "#4a2c16"),
      k(x * la + 2, 8, 14, 10, "#9fd8f2"),
      k(x * la + 2, 8, 5, 4, "#d6f0fb"),
      k(x * la + 8, 8, 2, 10, "#4a2c16"));
  (k(0, 0, la, c * la, "#3a2414"),
    k((Ee - 1) * la, 0, la, c * la, "#3a2414"),
    k(0, (c - 1) * la, Ee * la, la, "#3a2414"),
    k(6 * la, (c - 1) * la, la, la, "#120a06"),
    k(6 * la - 3, (c - 2) * la + 10, la + 6, 6, "#c8a050"));
  for (let x = 1; x <= 10; x++) {
    const Z = x * la;
    (k(Z, 2 * la + 2, la, 12, "#6b4224"),
      k(Z + 1, 2 * la + 4, la - 2, 8, "#3a2414"),
      k(Z, 2 * la + 2, la, 2, "#8a5a32"),
      k(Z + la - 1, 2 * la + 2, 1, 12, "#4a2c16"));
  }
  const d = (c - 2) * la;
  (l === "establo"
    ? (k(la + 1, d - 6, 14, 20, "#8a8c94"),
      k(la + 3, d - 4, 10, 6, "#c8a050"),
      k(la + 1, d - 6, 14, 2, "#aaacb4"),
      k(la + 5, d + 6, 6, 6, "#5a5c64"))
    : (k(la + 2, d, 12, 14, "#e8dcc0"),
      k(la + 2, d, 12, 3, "#c8b890"),
      k(la + 5, d + 6, 6, 4, "#d8453a")),
    k(10 * la + 1, d + 2, 14, 12, "#d8453a"),
    k(10 * la + 1, d + 2, 14, 3, "#ff7a6a"),
    k(10 * la + 6, d + 6, 4, 2, "#ffd25a"));
  for (const [x, Z] of l === "establo"
    ? [
        [2, 3],
        [9, 3],
      ]
    : []);
  return { c: T, H: c };
}
function mc(l) {
  const c = ["#c8603a", "#b8502e", "#a8482a", "#8a8c94"][l];
  return dc(
    ls(66, 52, (T) => {
      T(4, 22, 58, 28, "#e8d4a8");
      for (let M = 24; M < 50; M += 5) T(4, M, 58, 1, "#c8b488");
      (T(26, 32, 14, 18, "#8a5a32"),
        T(28, 34, 10, 16, "#a06a38"),
        T(36, 41, 1, 2, "#ffd25a"),
        T(9, 30, 10, 8, "#4a2c16"));
      for (let M = 10; M < 19; M += 2) T(M, 30, 1, 8, "#c8b488");
      (T(9, 33, 10, 1, "#c8b488"),
        T(48, 34, 8, 9, "#2b1a10"),
        T(49, 33, 6, 1, "#2b1a10"),
        T(46, 43, 14, 2, "#8a5a32"));
      for (let M = 0; M < 4; M++) T(58 - M * 3, 45 + M, 4, 1, "#a06a38");
      T(4, 48, 58, 2, "#d8b860");
      for (let M = 6; M < 60; M += 7) T(M, 47, 3, 1, "#e8c870");
      for (let M = 0; M < 20; M++) {
        const k = Math.round(10 + M * 1.25);
        T(33 - k, M + 4, k * 2, 1, M < 2 ? "#ffffff" : c);
      }
      (l === 3 && T(10, 4, 46, 3, "#ffffff"),
        T(0, 22, 66, 3, "#6b4224"),
        T(52, 6, 4, 10, "#8a5a32"),
        T(29, 14, 8, 6, "#fff4d8"),
        T(31, 16, 4, 2, "#d8453a"),
        T(31, 15, 3, 3, "#ffffff"),
        T(34, 16, 1, 1, "#ffd25a"));
    }),
  );
}
function ts(l) {
  return ls(14, 6, (c) => {
    (c(1, 1, 12, 5, l ? "#c8b050" : "#f3cc3a"), c(2, 0, 10, 2, l ? "#e0c868" : "#ffe27a"));
    for (let T = 0; T < 4; T++) c(2 + T * 3, 2, 1, 1, l ? "#a08a30" : "#c89a20");
  });
}
function bc(l) {
  const c = {},
    T = ts(!1),
    M = ts(!0);
  let k = {};
  const d = () => l.G,
    x = (F) => F === "gallinero" || F === "establo";
  function Z(F) {
    if (c[F]) return c[F];
    const { c: h, H: b } = hc(F),
      v = [];
    for (let w = 0; w < b; w++) {
      const P = [];
      for (let aa = 0; aa < Ee; aa++)
        P.push(
          w < 2 || aa === 0 || aa === Ee - 1
            ? "W"
            : w === b - 1
              ? aa === 6
                ? "D"
                : "W"
              : w === 2
                ? "F"
                : "f",
        );
      v.push(P);
    }
    return (
      (v[b - 2][1] = "Q"),
      (v[b - 2][10] = "H"),
      F === "gallinero" && (v[b - 2][9] = "I"),
      (c[F] = {
        c: h,
        map: v,
        owner: [-9, -9],
        lights: [
          [3 * la + 8, 2 * la, 70, 0.7],
          [8 * la + 8, 2 * la, 70, 0.7],
        ],
        title: F === "establo" ? "Establo" : "Gallinero",
        ownerId: null,
        w: Ee,
        h: b,
      })
    );
  }
  const G = () => {
      const F = d();
      return (
        !l.demo() &&
        F.weather === "sol" &&
        !F.storm &&
        F.season < 3 &&
        F.min >= 9 * 60 &&
        F.min < 16 * 60
      );
    },
    R = (F, h) => F + Math.random() * (h - F);
  function va(F, h) {
    F.ix == null &&
      ((F.ix = R(2, 10) * la), (F.iy = R(h === "hen" ? 3.6 : 4, h === "hen" ? 5.6 : 6.6) * la));
  }
  function z(F, h, b, v, w, P, aa) {
    ((F.it = (F.it || 0) - h),
      F.it <= 0 &&
        ((F.it = 1 + Math.random() * 3),
        (F.itx = (Math.random() * 2 - 1) * 18),
        (F.ity = (Math.random() * 2 - 1) * 8)));
    const na = Math.sign(F.itx || 0) * Math.min(Math.abs(F.itx || 0), aa * h),
      ha = Math.sign(F.ity || 0) * Math.min(Math.abs(F.ity || 0), aa * h);
    ((F.itx -= na),
      (F.ity -= ha),
      na && (F.face = na < 0 ? "left" : "right"),
      (F.walk = (F.walk || 0) + (na || ha ? h * 6 : 0)));
    const g = F.ix + na,
      i = F.iy + ha;
    (g > b && g < v && (F.ix = g), i > w && i < P && (F.iy = i));
  }
  function I(F) {
    const h = d();
    for (const b of h.hens) (va(b, "hen"), z(b, F, 1.6 * la, 10.4 * la, 3.5 * la, 5.8 * la, 12));
    for (const b of h.chicks) (va(b, "hen"), z(b, F, 1.6 * la, 10.4 * la, 3.5 * la, 5.8 * la, 10));
    for (const b of h.animals) (va(b, "big"), G() || z(b, F, 2 * la, 10 * la, 4 * la, 6.8 * la, 7));
  }
  function U() {
    const F = d();
    for (const h of F.hens) {
      if (h.fed)
        for (let b = 0; b < 30; b++) {
          const v = 1 + Math.floor(Math.random() * 10),
            w = 3 + Math.floor(Math.random() * 3);
          if (!F.eggs.some((P) => P.x === v && P.y === w)) {
            F.eggs.push({ x: v, y: w });
            break;
          }
        }
      h.fed = !1;
    }
  }
  function ta() {
    const F = d(),
      h = F.hens.filter((v) => !v.fed);
    if (!F.hens.length)
      return l.toast("El comedero de las gallinas. Compra gallinas con Doña Rosa.");
    if (!h.length) return l.toast("Todas tus gallinas ya comieron hoy.");
    if (F.feed <= 0)
      return (l.AUD.sfx("error"), l.toast("No tienes alimento. Cómpralo con Doña Rosa."));
    let b = 0;
    for (const v of h) {
      if (F.feed <= 0) break;
      (F.feed--, (v.fed = !0), b++);
    }
    (l.AUD.sfx("sembrar"),
      l.AUD.sfx("gallina"),
      l.float(l.P.x, l.P.y - 22, `Alimentaste ${b} gallina${b > 1 ? "s" : ""}`),
      b < h.length && l.toast(`Te faltó alimento para ${h.length - b}. Quedan ${F.feed}.`));
  }
  function ya(F, h, b) {
    const v = d(),
      w = l.P,
      P = v.inside,
      aa = F * la + 8,
      na = h * la + 8;
    if (w.hold) {
      if (b.k === "H") {
        const g = l.shipValue(w.hold);
        ((w.hold = null),
          l.AUD.sfx("moneda"),
          l.emit("spark", aa, na - 4, 8),
          l.float(aa, na - 10, `+${g} G mañana`, "#ffe27a"),
          l.checkQuest());
        return;
      }
      return b.k === "I"
        ? l.incubate(aa, na)
        : l.toast("Llévalo a la cajita roja, guárdalo con Herr. o sácalo afuera.");
    }
    if (P === "gallinero") {
      const g = v.eggs.findIndex((y) => y.x === F && y.y === h);
      if (g >= 0) {
        (v.eggs.splice(g, 1), l.lift("huevo"), l.emit("spark", aa, na + 2, 6));
        return;
      }
      if (b.k === "F") return ta();
      if (b.k === "Q")
        return l.toast(`Saco de alimento: te quedan ${v.feed} raciones. Cómpralas con Doña Rosa.`);
      if (b.k === "I")
        return l.toast(
          v.incub
            ? `Un huevo se incuba: nace en ${v.incub.until - l.dayId()} días.`
            : "La incubadora. Trae un huevo en las manos para que nazca un pollito.",
        );
      if (b.k === "H")
        return l.toast("Cajita de envíos: deja aquí los huevos que tengas en las manos.");
      const i = v.hens.find((y) => Math.abs(y.ix - aa) < 12 && Math.abs(y.iy - na) < 12);
      return i
        ? (l.AUD.sfx("gallina"),
          l.emit("feather", i.ix, i.iy - 4, 4),
          l.float(i.ix, i.iy - 12, i.fed ? "¡Co-co! (ya comió)" : "¡Co-co! Tiene hambre"))
        : void 0;
    }
    if (b.k === "F") return l.fillTrough();
    if (b.k === "Q")
      return l.toast(
        `Tolva del silo: ${v.fodder} de forraje. Córtalo con la hoz o cómpralo con Julián.`,
      );
    if (b.k === "H")
      return l.toast("Cajita de envíos: deja aquí la leche y la lana que tengas en las manos.");
    if (G()) return;
    const ha = v.animals.find((g) => Math.abs(g.ix - aa) < 14 && Math.abs(g.iy - na) < 12);
    if (ha) {
      const g = ha.x,
        i = ha.y;
      ((ha.x = ha.ix), (ha.y = ha.iy), l.animalAct(ha, l.tool()), (ha.x = g), (ha.y = i));
    }
  }
  function Sa(F, h, b, v) {
    const w = d(),
      P = w.inside,
      aa = V.animals,
      na = w.trough === l.dayId();
    if (P === "gallinero") {
      const ha = w.hens.filter((g) => g.fed).length;
      F.push({
        y: 2 * la + 14,
        f: () => {
          for (let g = 0; g < Math.min(10, ha); g++) h(T, (g + 1) * la + 1, 2 * la + 4);
        },
      });
      for (const g of w.eggs)
        F.push({ y: g.y * la + 13, f: () => h(V.egg, g.x * la + 5, g.y * la + 7) });
      F.push({ y: 6 * la + 15, f: () => h(V.incub[w.incub ? 1 : 0], 9 * la, 6 * la + 1) });
      for (const g of w.hens) {
        const i = Math.abs(g.itx || 0) > 0.2 || Math.abs(g.ity || 0) > 0.2,
          y = !i && Math.sin(v / 260 + g.ix * 3) > 0.55,
          f = V.hen[g.face || "right"][i ? Math.floor(g.walk || 0) % 2 : y ? 1 : 0];
        F.push({
          y: g.iy + 4,
          f: () => {
            (b(g.ix, g.iy + 4, 9), h(f, g.ix - 6, g.iy - 8));
          },
        });
      }
      for (const g of w.chicks) {
        const i = V.chicks[g.face || "right"][Math.floor(g.walk || 0) % 2];
        F.push({
          y: g.iy + 3,
          f: () => {
            (b(g.ix, g.iy + 3, 6), h(i, g.ix - 4, g.iy - 5));
          },
        });
      }
      return;
    }
    if (
      (F.push({
        y: 2 * la + 14,
        f: () => {
          if (na)
            for (let ha = 0; ha < Math.min(10, w.animals.length); ha++)
              h(M, (ha + 1) * la + 1, 2 * la + 4);
        },
      }),
      !G())
    )
      for (const ha of w.animals) {
        const g = aa[ha.type === "oveja" && ha.wool < 2 ? "ovejaP" : ha.type][ha.face || "right"],
          i = g[Math.floor(ha.walk || 0) % 2];
        F.push({
          y: ha.iy + 5,
          f: () => {
            (b(ha.ix, ha.iy + 6, i.width - 4),
              h(i, ha.ix - (i.width >> 1), ha.iy - i.height + 6),
              ((ha.type === "vaca" && ha.milk) || (ha.type === "oveja" && ha.wool >= 3)) &&
                Math.floor(v / 500) % 2 &&
                ((l.ctx.fillStyle = "#fff6a8"),
                l.ctx.fillRect(Math.round(ha.ix) + 4, Math.round(ha.iy) - i.height + 2, 1, 3),
                l.ctx.fillRect(Math.round(ha.ix) + 3, Math.round(ha.iy) - i.height + 3, 3, 1)));
          },
        });
      }
  }
  return {
    is: x,
    interior: Z,
    update: I,
    lay: U,
    act: ya,
    draw: Sa,
    out: G,
    coopSprite(F) {
      return k[F] || (k[F] = mc(F));
    },
    newHen() {
      return { x: 0, y: 0, ix: R(2, 10) * la, iy: R(3.6, 5.6) * la, tx: 0, ty: 0, t: 0, fed: !1 };
    },
    newChick() {
      return { x: 0, y: 0, ix: 9 * la + 8, iy: 5 * la + 8, age: 0 };
    },
    placeCoop(F) {
      for (let h = 7; h <= 9; h++)
        for (let b = 14; b <= 17; b++) F[h][b] = { k: "bld", b: "gallinero" };
      (F[10] && F[10][15] && F[10][15].k !== "soil" && (F[10][15] = { k: "grass" }),
        F[10] && F[10][16] && F[10][16].k !== "soil" && (F[10][16] = { k: "grass" }),
        F[5][16] && F[5][16].k === "incub" && (F[5][16] = { k: "grass" }));
    },
    migrate(F) {
      for (const h of F.hens) ((h.ix = R(2, 10) * la), (h.iy = R(3.6, 5.6) * la));
      for (const h of F.chicks || []) ((h.ix = 9 * la + 8), (h.iy = 5 * la + 8));
      F.eggs = (F.eggs || []).map((h, b) => ({ x: 1 + (b % 10), y: 3 + (Math.floor(b / 10) % 3) }));
    },
  };
}
const _e = window.valleDesktop,
  Fo = {
    name: _e ? "desktop" : "web",
    store: {
      get(l) {
        try {
          return _e?.store ? _e.store.get(l) : localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set(l, c) {
        try {
          _e?.store ? _e.store.set(l, c) : localStorage.setItem(l, c);
        } catch {}
      },
    },
    achievement(l) {
      try {
        _e?.achievement?.(l);
      } catch {}
    },
    fullscreen() {
      return _e?.fullscreen ? (_e.fullscreen(), !0) : !1;
    },
  };
{
  let l = function (a) {
      return () => {
        ((a |= 0), (a = (a + 1831565813) | 0));
        let o = Math.imul(a ^ (a >>> 15), 1 | a);
        return (
          (o = (o + Math.imul(o ^ (o >>> 7), 61 | o)) ^ o),
          ((o ^ (o >>> 14)) >>> 0) / 4294967296
        );
      };
    },
    c = function (a) {
      const o = (n, t, s) => {
        a[t][n].k === "grass" && (a[t][n] = s);
      };
      (o(10, 3, { k: "lamp" }),
        o(1, 2, { k: "flower", v: 0 }),
        o(1, 3, { k: "flower", v: 1 }),
        o(7, 1, { k: "flower", v: 2 }),
        o(7, 2, { k: "flower", v: 0 }),
        o(24, 5, { k: "bush" }),
        o(1, 5, { k: "bush" }),
        o(9, 1, { k: "flower", v: 3 }),
        o(14, 3, { k: "flower", v: 1 }));
    },
    T = function (a) {
      const o = l(a ? 7 : Date.now() & 65535),
        n = [];
      for (let t = 0; t < Ce; t++) {
        const s = [];
        for (let r = 0; r < xe; r++) {
          let m = "grass";
          if (r >= 26) m = "grass";
          else if (r === 0 || t === 0 || r === 25 || t === Ce - 1) m = "tree";
          else if (t === 4) m = "path";
          else if (t === 6) m = r === 12 || r === 13 ? "path" : "fence";
          else if (r >= 20 && r <= 23 && t >= 1 && t <= 3) m = "water";
          else if (t >= 7 && r <= 17) {
            const $ = o();
            m = $ < 0.13 ? "rock" : $ < 0.33 ? "weed" : "grass";
          }
          s.push({ k: m });
        }
        n.push(s);
      }
      for (const t of io)
        if (t.x < 18 && !t.scene)
          for (let s = t.y; s < t.y + t.h; s++)
            for (let r = t.x; r < t.x + t.w; r++) n[s][r] = { k: "bld", b: t.id };
      if (
        (c(n),
        Ca(n),
        Fa(n, o),
        un(n),
        sn(n),
        dn(n),
        dt(n),
        Co(n),
        ft(n, 14, 5, o),
        (e = {
          v: 3,
          own: ["azada", "regadera", "martillo", "semillas", "mano"],
          lvl: { azada: 1, regadera: 1, martillo: 1 },
          ores: { cobre: 0, plata: 0, oro: 0 },
          animals: [],
          fodder: 0,
          trough: 0,
          fr: {},
          talk: {},
          gift: {},
          house: 0,
          fest: {},
          ach: {},
          seasonShip: 0,
          ended: !1,
          day: 1,
          season: 0,
          year: 1,
          min: 360,
          money: 500,
          st: 100,
          tool: 0,
          sel: "nabo",
          seeds: { nabo: 1 },
          bag: {},
          feed: 0,
          water: 20,
          weather: "sol",
          tomorrow: "sol",
          ship: 0,
          shipN: 0,
          map: n,
          hens: [],
          eggs: [],
          total: 0,
          scene: "farm",
          stats: {},
          quest: 0,
        }),
        (C = { x: 4 * u + 8, y: 5 * u + 8, dir: "down", walk: 0, hold: null, ride: !1 }),
        nn(e),
        (e.v = 11),
        a)
      ) {
        const t = ["nabo", "papa", "pepino", "nabo", "papa", "pepino"];
        for (let s = 8; s <= 11; s++)
          for (let r = 3; r <= 10; r++) {
            const m = t[(r + s) % 6];
            n[s][r] = {
              k: "soil",
              wet: (r + s) % 3 > 0,
              crop: { type: m, age: r < 7 ? La[m].days : 2 + (r % 3) },
            };
          }
        for (let s = 0; s < 3; s++) e.hens.push(se.newHen());
        e.animals.push(Aa("vaca"), Aa("oveja"), Aa("vaca"));
      }
      _o();
    },
    M = function () {
      if (
        ((!e.v || e.v < 2) &&
          ((e.v = 2),
          (e.scene = "farm"),
          (e.stats = e.stats || {}),
          (e.quest = e.quest ?? 0),
          c(e.map)),
        e.v < 3)
      ) {
        for (const a of e.map) for (; a.length < xe;) a.push({ k: "grass" });
        (Ca(e.map),
          Fa(e.map, l(42)),
          Object.assign(e, {
            v: 3,
            own: ["azada", "regadera", "martillo", "semillas", "mano"],
            lvl: { azada: 1, regadera: 1, martillo: 1 },
            ores: { cobre: 0, plata: 0, oro: 0 },
            animals: [],
            fodder: 0,
            trough: 0,
            fr: {},
            talk: {},
            gift: {},
            house: 0,
            fest: {},
            ach: {},
            seasonShip: 0,
            ended: !1,
          }),
          e.tool > 4 && (e.tool = 0));
      }
      if ((e.v < 4 && (sn(e.map), ft(e.map, 12, 4), nn(e)), e.v < 5)) {
        for (const a of e.map) for (; a.length < xe;) a.push({ k: "grass" });
        (un(e.map), dn(e.map), (e.v = 5));
      }
      (e.v < 6 && (se.migrate(e), (e.v = 6)),
        e.v < 7 && (dt(e.map), (e.v = 7)),
        e.v < 8 && (Co(e.map), (e.v = 8)),
        e.v < 9 && (dt(e.map), (e.v = 9)),
        e.v < 11 && (Co(e.map), (e.v = 11)),
        (e.coopCap = e.coopCap || 6),
        (e.barnCap = e.barnCap || 6),
        (e.books = e.books || {}));
    },
    k = function () {
      Oa ||
        Fo.store.set(
          At,
          JSON.stringify({
            G: e,
            P: { x: C.x, y: C.y, dir: C.dir, hold: C.hold || null, ride: !!C.ride },
          }),
        );
    },
    d = function () {
      try {
        const a = JSON.parse(Fo.store.get(At));
        if (a && a.G) return ((e = a.G), (C = { ...a.P, walk: 0 }), M(), _o(), !0);
      } catch {}
      return !1;
    },
    x = function () {
      return !!Fo.store.get(At);
    },
    Z = function (a, o) {
      if (e.scene === "in") {
        const t = no(e.inside);
        return a < 0 || o < 0 || a >= t.w || o >= t.h ? { k: "W" } : { k: t.map[o][a] };
      }
      if (zo())
        return a < 0 || o < 0 || a >= Ao || o >= co
          ? { k: "X" }
          : { k: Ba ? Ba.houseTile(a, o, Tn[o][a]) : Tn[o][a] };
      const n = Ya || e.map;
      return a < 0 || o < 0 || a >= n[0].length || o >= n.length
        ? { k: e.scene === "mine" ? "cwall" : "tree" }
        : n[o][a];
    },
    G = function (a) {
      const o = Ma("toast");
      ((o.textContent = a), o.classList.add("on"), (Qo = 2.8));
    },
    R = function (a, o = 1) {
      e.stats[a] = (e.stats[a] || 0) + o;
    },
    va = function () {
      return Object.values(e.bag).reduce((a, o) => a + o, 0);
    },
    z = function (a) {
      return (Math.floor(a / 60) % 24) + ":" + String(a % 60).padStart(2, "0");
    },
    I = function (a) {
      const o = La[a.type];
      if (a.age >= o.days) return 4;
      if (a.age === 0) return 0;
      const n = a.age / o.days;
      return n < 0.34 ? 1 : n < 0.67 ? 2 : 3;
    },
    U = function (a, o, n, t = "#fff4d8") {
      To.push({ x: a, y: o, text: n, col: t, t: 0 });
    },
    ta = function (a, o, n, t) {
      const s = {
        dirt: ["#8a5a34", "#6b4224", "#b08050"],
        water: ["#8fd0f5", "#4f93d6", "#ffffff"],
        rock: ["#9b9ea6", "#6d7077", "#c8cbd2"],
        weed: ["#4caf3c", "#2f7a2a", "#86d65e"],
        spark: ["#fff6a8", "#ffd25a", "#ffffff"],
        dust: ["#e8d0a0", "#d9b680"],
        seed: ["#5a3418", "#8a5a32"],
        feather: ["#ffffff", "#f0e6d0"],
      }[a];
      for (let r = 0; r < (t || 8); r++) {
        const m = Math.random() * Math.PI * 2,
          $ = a === "dust" ? 8 : a === "spark" ? 18 : 30 + Math.random() * 30;
        Eo.push({
          x: o + (Math.random() - 0.5) * 6,
          y: n + (Math.random() - 0.5) * 4,
          vx: Math.cos(m) * $ * 0.6,
          vy: a === "spark" ? -20 - Math.random() * 20 : -Math.abs(Math.sin(m)) * $ - 10,
          g: a === "spark" || a === "feather" ? 10 : 140,
          life: 0,
          max: 0.45 + Math.random() * 0.4,
          col: s[r % s.length],
          sz: a === "spark" ? 1 : 1 + (Math.random() < 0.4),
          floor: n + 4 + Math.random() * 4,
        });
      }
    },
    ya = function (a, o, n = "") {
      ((Wa = !0), (ne = {}), ro());
      const t = Ma("dlgp");
      ((t.className = "panel " + n),
        (t.innerHTML =
          a +
          (o.length
            ? '<div class="btns">' +
              o
                .map(
                  (r, m) =>
                    `<button class="b${m === 0 ? " pri" : ""}" data-i="${m}">${r.t}</button>`,
                )
                .join("") +
              "</div>"
            : "")),
        t.querySelectorAll(".btns>.b").forEach(
          (r) =>
            (r.onclick = () => {
              Q.sfx("blip");
              const m = o[+r.dataset.i];
              (m.keep || Sa(), m.f && m.f());
            }),
        ),
        Ma("dlg").classList.add("on"));
      const s = t.querySelector(".btns .b");
      (s && s.focus({ preventScroll: !0 }), (t.scrollTop = 0));
    },
    Sa = function () {
      (Ma("dlg").classList.remove("on"), (Wa = !1));
    },
    F = function (a, o) {
      let n = 0;
      const t = () => {
        a.isConnected &&
          ((n += 2),
          (a.textContent = o.slice(0, n)),
          n < o.length
            ? (n % 6 === 0 && Q.sfx("tick"), setTimeout(t, 22))
            : a.classList.add("done"));
      };
      ((a.parentElement.onclick = () => {
        ((n = o.length), (a.textContent = o), a.classList.add("done"));
      }),
        t());
    },
    h = function (a, o, n, t) {
      (ya(
        `<div class="say">${t ? `<img class="por" src="${t}" alt="">` : ""}<div><div class="tag">${a}</div><p class="tw"></p></div></div>`,
        n,
      ),
        F(Ma("dlgp").querySelector(".tw"), o));
    },
    b = function (a, o, n = 350) {
      const t = Ma("fade");
      ((t.querySelector("span").textContent = a || ""),
        t.classList.add("on"),
        (Wa = !0),
        (ne = {}),
        ro(),
        setTimeout(() => {
          (o(),
            setTimeout(() => {
              t.classList.remove("on");
            }, n));
        }, 420));
    },
    v = function () {
      for (const a of pe) pa[a.id] = V.url(V.TOOLART[a.id], 4);
      for (const a in La) pa[a] = V.url(V.cropIcon(La[a]), 3);
      for (const a of ["huevo", "feed", "sol", "lluvia", "nieve", "s0", "s1", "s2", "s3"])
        pa[a] = V.url(V.ICONS[a], 3);
      ((pa.hen = V.url(V.hen.right[0], 3)),
        (pa.rosa = V.url(lt(He.rosa), 3)),
        (pa.farmer = V.url(lt(He.farmer), 3)));
      for (const a in V.ICON3) pa[a] = V.url(V.ICON3[a], 3);
      for (const a in V.npcs)
        pa["npc_" + a] = He[a] ? V.url(lt(He[a]), 3) : V.url(V.npcs[a].down[0], 4);
      for (const a in V.ICON4) pa[a] = V.url(V.ICON4[a], 3);
      for (const a in V.ICON5) pa[a] = V.url(V.ICON5[a], 3);
      for (const a in Mo.icons) pa[a] = V.url(Mo.icons[a], 3);
      (Ba && Object.assign(pa, Ba.icons()),
        (pa.lecheB = pa.lecheO = pa.leche),
        (pa.lanaF = pa.lana),
        (pa.casa = V.url(V.house(0), 1)));
    },
    w = function () {
      const o = Object.entries(La)
          .filter(([, m]) => Po(m, e.season) && !m.shop && m.kind !== "grass")
          .map(
            ([m, $]) =>
              `<div class="row"><img src="${pa[m]}" alt=""><div><b>${$.n}</b> <span class="pr">${$.seed} G</span><small>${$.days} días${$.regrow ? " · rebrota cada " + $.regrow : ""} · vende a ${$.sell} G c/u</small></div><button class="b" data-buy="${m}" ${e.money < $.seed ? "disabled" : ""}>Comprar</button></div>`,
          )
          .join(""),
        n = `<div class="row"><img src="${pa.feed}" alt=""><div><b>Alimento</b> <span class="pr">${Tt} G</span><small>Una ración por gallina al día. Tienes ${e.feed}.</small></div><button class="b" data-buy="feed" ${e.money < Tt ? "disabled" : ""}>Comprar</button></div>
  <div class="row"><img src="${pa.hen}" alt=""><div><b>Gallina</b> <span class="pr">${qt} G</span><small>Pone un huevo si comió el día anterior. Tienes ${e.hens.length}/${e.coopCap || 6}.</small></div><button class="b" data-buy="hen" ${e.money < qt || e.hens.length + e.chicks.length >= (e.coopCap || 6) ? "disabled" : ""}>Comprar</button></div>`,
        t = Bn[(e.bagLv || 0) + 1],
        s = [0, 3e3, 8e3][(e.bagLv || 0) + 1],
        r =
          `<div class="row"><img src="${pa.bebida}" alt=""><div><b>Bebida energética</b> <span class="pr">150 G</span><small>+20 energía y quita cansancio.</small></div><button class="b" data-buy="bebida" ${e.money < 150 ? "disabled" : ""}>Comprar</button></div>` +
          (t
            ? `<div class="row"><img src="${pa.mochila}" alt=""><div><b>Mochila de ${t}</b> <span class="pr">${s} G</span><small>Ahora llevas hasta ${Do()} objetos.</small></div><button class="b" data-buy="mochila" ${e.money < s ? "disabled" : ""}>Comprar</button></div>`
            : "") +
          (e.berry.rosa
            ? ""
            : `<div class="row"><img src="${pa.baya}" alt=""><div><b>Baya de poder</b> <span class="pr">5000 G</span><small>Solo tengo una. Sube tu energía máxima.</small></div><button class="b" data-buy="baya" ${e.money < 5e3 ? "disabled" : ""}>Comprar</button></div>`);
      (ya(
        `<div class="say"><img class="por" src="${pa.rosa}" alt=""><div><div class="tag">Doña Rosa</div><p class="tw"></p></div></div>
    <div class="wallet">Tienes <b>${e.money} G</b> · cada bolsa siembra 3×3</div>${o || "<p>No hay semillas esta estación.</p>"}${n}${r}`,
        [{ t: "Salir" }],
      ),
        F(
          Ma("dlgp").querySelector(".tw"),
          Math.random() < 0.5 ? cr[e.season] : zn[Math.floor(Math.random() * zn.length)],
        ),
        Ma("dlgp")
          .querySelectorAll("[data-buy]")
          .forEach(
            (m) =>
              (m.onclick = () => {
                const $ = m.dataset.buy;
                ($ === "bebida"
                  ? ((e.money -= 150), (e.bag.bebida = (e.bag.bebida || 0) + 1))
                  : $ === "mochila"
                    ? ((e.money -= [0, 3e3, 8e3][(e.bagLv || 0) + 1]),
                      (e.bagLv = (e.bagLv || 0) + 1),
                      G(`Ahora llevas hasta ${Do()} objetos.`))
                    : $ === "baya"
                      ? ((e.money -= 5e3), Ke("rosa", "Doña Rosa te vendió su baya de poder."))
                      : $ === "feed"
                        ? ((e.money -= Tt), e.feed++)
                        : $ === "hen"
                          ? ((e.money -= qt), e.hens.push(se.newHen()), R("hens"))
                          : ((e.money -= La[$].seed),
                            (e.seeds[$] = (e.seeds[$] || 0) + 1),
                            (e.sel = $)),
                  Q.sfx("moneda"),
                  i());
                const j = Ma("dlgp").scrollTop;
                (w(), (Ma("dlgp").scrollTop = j));
              }),
          ));
    },
    P = function () {
      Q.sfx("menu");
      const a = pe
          .map((s, r) =>
            e.own.includes(s.id)
              ? `<button class="slot${e.tool === r ? " sel" : ""}" data-tool="${r}"><img src="${pa[s.id]}" alt=""><b>${s.n}</b>${e.lvl[s.id] > 1 ? `<i>${"★".repeat(e.lvl[s.id] - 1)}</i>` : s.id === "regadera" ? `<i>${e.water}</i>` : ""}</button>`
              : "",
          )
          .join(""),
        o =
          Object.entries(e.seeds)
            .filter(([, s]) => s > 0)
            .map(
              ([s, r]) =>
                `<button class="slot${e.sel === s ? " sel" : ""}${Po(La[s], e.season) ? "" : " off"}" data-seed="${s}"><img src="${pa[s]}" alt=""><b>${La[s].n}</b><i>×${r}</i></button>`,
            )
            .join("") || "<p>No tienes semillas. Cómpralas con Doña Rosa.</p>",
        n = Object.entries(e.bag)
          .filter(([, s]) => s > 0)
          .map(
            ([s, r]) =>
              `<button class="slot" data-eat="${s}"><img src="${ia(s)}" alt=""><b>${oa(s)}</b><i>×${r}</i></button>`,
          )
          .join(""),
        t = [
          ["madera", "Madera", e.wood],
          ["feed", "Alimento", e.feed],
          ["forraje", "Forraje (silo)", e.fodder],
          ["cobre", "Cobre", e.ores.cobre],
          ["plata", "Plata", e.ores.plata],
          ["oro", "Oro", e.ores.oro],
        ]
          .filter((s) => s[2])
          .map(
            ([s, r, m]) =>
              `<div class="slot"><img src="${pa[s]}" alt=""><b>${r}</b><i>×${m}</i></div>`,
          )
          .join("");
      (ya(
        `<h2>Bolsa</h2><h3>Herramientas</h3><div class="grid">${a}</div><h3>Semillas</h3><div class="grid">${o}</div><h3>Mochila ${va()}/${Do()} <small>(toca un objeto para comerlo o sacarlo)</small></h3><div class="grid">${n || "<p>Vacía. Cosecha con la Mano y deja todo en la caja roja.</p>"}</div>${t ? `<h3>Materiales</h3><div class="grid">${t}</div>` : ""}
    <p class="foot">Envíos de hoy: ${e.shipN} (${e.ship} G) · Ganado en total: ${e.total.toLocaleString("es-CO")} G · Animales: ${e.animals.length}</p>`,
        [
          { t: "Cerrar" },
          { t: "Vecinos", f: aa },
          { t: "Logros", f: tn },
          { t: "Opciones", f: na },
          { t: "Ayuda", f: ha },
        ],
      ),
        Ma("dlgp")
          .querySelectorAll("[data-tool]")
          .forEach(
            (s) =>
              (s.onclick = () => {
                ((e.tool = +s.dataset.tool), Q.sfx("blip"), P());
              }),
          ),
        Ma("dlgp")
          .querySelectorAll("[data-seed]")
          .forEach(
            (s) =>
              (s.onclick = () => {
                ((e.sel = s.dataset.seed), (e.tool = 3), Q.sfx("blip"), P());
              }),
          ),
        Ma("dlgp")
          .querySelectorAll("[data-eat]")
          .forEach(
            (s) =>
              (s.onclick = () => {
                const r = s.dataset.eat,
                  m = sa(r),
                  $ = {
                    t: "Sacar a la mano",
                    f: () => {
                      if (C.hold) return G("Ya tienes algo en las manos.");
                      (e.bag[r]--, Pe(r));
                    },
                  };
                if (!m)
                  return ya(
                    `<h2>${oa(r)}</h2><p>No se come. Puedes sacarlo para enviarlo, regalarlo o usarlo.</p>`,
                    [$, { t: "Volver", f: P }],
                  );
                ya(
                  `<h2>${oa(r)}</h2><p>Comerlo recupera ${m} de energía${r === "bebida" ? " y quita cansancio" : ""}. Tienes ${Math.round(e.st)} de ${$e()}.</p>`,
                  [
                    {
                      t: "Comer",
                      f: () => {
                        (e.bag[r]--,
                          (e.st = Math.min($e(), e.st + m)),
                          (e.fat = Math.max(0, e.fat - (r === "bebida" ? 30 : Math.round(m / 3)))),
                          Q.sfx("huevo"),
                          U(C.x, C.y - 22, `+${m} energía`, "#a8ff8a"));
                      },
                    },
                    $,
                    { t: "Volver", f: P },
                  ],
                );
              }),
          ));
    },
    aa = function () {
      const a = ["Prim.", "Ver.", "Oto.", "Inv."],
        o = Za.romance.bdays,
        n = ve.filter((r) => Qa.isCand(r.id)),
        t = ve.filter((r) => !Qa.isCand(r.id)),
        s = (r) =>
          `<div class="rel"><img class="por" src="${pa["npc_" + r.id]}" alt=""><div><b>${r.n}</b>${Qa.hearts(r.id) || O(r.id)}<small>🎂 ${o[r.id] ? o[r.id][1] + " " + a[o[r.id][0]] : "—"}${Qa.isBday(r.id) ? " · ¡hoy!" : ""}</small></div></div>`;
      ya(
        `<h2>Vecinos</h2><h3>Corazones de color</h3><p class="foot">Gánate a una de ellas con charlas, regalos y sus 4 eventos. Con corazón rojo y la casa ampliada, busca la pluma azul en el supermercado.</p><div class="rels">${n.map(s).join("")}</div><h3>Amigos</h3><div class="rels">${t.map(s).join("")}</div>`,
        [{ t: "Volver", f: P }],
      );
    },
    na = function (a) {
      (ya(
        `<h2>Opciones</h2><label class="sl">Música<input type="range" id="vm" min="0" max="1" step=".05" value="${Q.vol.m}"></label><label class="sl">Efectos y ambiente<input type="range" id="vs" min="0" max="1" step=".05" value="${Q.vol.s}"></label>`,
        a
          ? [
              { t: "Listo", f: lo },
              {
                t: "Pantalla completa",
                f: () => {
                  (jt(), lo());
                },
              },
            ]
          : [
              { t: "Listo" },
              { t: "Pantalla completa", f: jt },
              {
                t: "Volver al título",
                f: () => {
                  (k(), lo());
                },
              },
            ],
      ),
        (Ma("vm").oninput = (o) => Q.setVol(+o.target.value, null)),
        (Ma("vs").oninput = (o) => {
          Q.setVol(null, +o.target.value);
        }),
        (Ma("vs").onchange = () => Q.sfx("cosecha")));
    },
    ha = function (a) {
      ya(
        `<h2>Cómo jugar</h2>
  <p><b>Usar</b> aplica la herramienta en la casilla marcada frente a ti, o habla con quien tengas enfrente. <b>Herr.</b> cambia de herramienta.</p>
  <ol><li>Limpia el campo: maleza con la <b>Mano</b>, rocas con el <b>Martillo</b>. Ara con la <b>Azada</b>, siembra y riega cada día.</li><li>Cosecha y deja todo en la caja roja. Te pagan al día siguiente.</li><li>Sal por el camino del este hacia el <b>pueblo</b>: herrería, ganadería, ayuntamiento, la plaza y el río.</li><li>Tus gallinas viven en el <b>gallinero</b> (esquina del campo): llénales el comedero y recoge los huevos de la paja. Las vacas y ovejas viven en el <b>establo</b>: pon forraje en su comedero; adentro las ordeñas, esquilas y cepillas. Los días de sol salen solas al potrero.</li><li>Habla con los vecinos y hazles regalos para ganar corazones.</li><li>Rompe rocas para encontrar mineral y mejora tus herramientas con Marta. Con herramientas mejoradas, <b>mantén presionado Usar</b> para trabajar un área más grande.</li><li>Lo que cosechas queda <b>en tus manos</b>: llévalo a la caja, regálalo, suéltalo o guárdalo en la mochila con Herr.</li><li>Corta ramas y tocones con el <b>hacha</b> para juntar madera, y pasto con la <b>hoz</b> para llenar el silo.</li><li>Si trabajas cansado, sube el cansancio. Báñate en las aguas termales del pueblo.</li><li>Al norte de la plaza está la <b>colina</b> (recolección y mina) y al sur, cruzando el puente, la <b>playa</b>. Al este hay un barrio con supermercado, clínica, taberna, iglesia, biblioteca y carpintería. Cada vecino sigue su propio horario.</li><li>Lucía, Elena, Valentina, Clara y Marta tienen <b>corazón de color</b>. Al subirlo vivirás sus eventos. Con corazón rojo, sus 4 eventos y la casa ampliada, compra la <b>pluma azul</b> en el supermercado y dásela para pedirle matrimonio. Revisa todo en Bolsa → Vecinos.</li><li>Con la casa completa tienes <b>cocina</b>: aprende recetas en el canal de cocina de la TV. En la colina viven los <b>duendes</b>, que trabajan en tu granja si son tus amigos, y en su lago aparece la <b>Diosa de la Cosecha</b> si le lanzas una ofrenda. Ojo con el pronóstico: en verano hay tifones y en invierno ventiscas.</li></ol>
  <p>Duerme antes de medianoche. Al final del tercer año, tu abuelo evaluará tu granja.</p>
  <p class="foot">Teclado: flechas o WASD mover, Z o Espacio usar, X/Q/E herramienta, C bolsa, F pantalla completa.<br>Mando: stick o cruceta mover, A usar, X o gatillos herramienta, Y o Start bolsa, B volver.</p>`,
        [{ t: "Entendido", f: a === !0 ? lo : null }],
      );
    },
    g = function (a) {
      return a.k === "hens" ? e.hens.length : e.stats[a.k] || 0;
    },
    i = function () {
      const a = qn[e.quest];
      !a ||
        Oa ||
        (g(a) >= a.n &&
          (e.quest++,
          (e.money += a.r),
          Q.sfx("mision"),
          ta("spark", C.x, C.y - 14, 14),
          U(
            C.x,
            C.y - 22,
            a.r ? `¡Objetivo cumplido! +${a.r} G` : "¡Objetivo cumplido!",
            "#ffe27a",
          )));
    },
    y = function () {
      const a = qn[e.quest],
        o = Ma("quest");
      if (!a || Oa || Wa) {
        o.classList.remove("on");
        return;
      }
      const n = e.quest + ":" + g(a);
      (n !== Ln && ((Ln = n), (Lo = 6)),
        (Lo -= 0.2),
        o.classList.toggle("mini", Lo <= 0),
        o.classList.add("on"),
        (o.querySelector("b").textContent = a.t),
        (o.querySelector("i").textContent = `${Math.min(g(a), a.n)}/${a.n}`));
    },
    f = function (a) {
      const o = Math.random();
      return a === 3 ? (o < 0.3 ? "nieve" : "sol") : o < [0.25, 0.15, 0.22][a] ? "lluvia" : "sol";
    },
    p = function (a) {
      const o = e.min >= 1440;
      for (let j = 0; j < Ce; j++)
        for (let H = 0; H < xe; H++) {
          const L = e.map[j][H];
          if (L.k !== "soil") continue;
          const N = L.crop;
          (N && !N.dead && L.wet && N.age < La[N.type].days && N.age++, (L.wet = !1));
        }
      const n = e.trough === ee();
      Ms(n);
      for (const j of e.animals)
        j.sick ||
          (n
            ? ((j.aff = Math.min(100, j.aff + 1)),
              j.type === "vaca" ? (j.milk = !0) : (j.wool = Math.min(3, j.wool + 1)))
            : ((j.aff = Math.max(0, j.aff - 4)), (j.milk = !1)),
          (j.petted = !1));
      se.lay();
      const t = e.ship;
      ((e.money += t), (e.total += t), (e.ship = 0), (e.shipN = 0), e.day++);
      let s = !1;
      if (
        (e.day > 30 &&
          ((e.day = 1), e.season++, (s = !0), e.season > 3 && ((e.season = 0), e.year++)),
        s)
      ) {
        e.seasonShip = 0;
        for (const j of e.map)
          for (const H of j) H.crop && !Po(La[H.crop.type], e.season) && (H.crop.dead = !0);
      }
      fe();
      const r = e.year === 4 && e.season === 0 && e.day === 1 && !e.ended;
      for (let j = 0; j < 5; j++) {
        const H = 1 + Math.floor(Math.random() * 17),
          L = 7 + Math.floor(Math.random() * (Ce - 8));
        e.map[L][H].k === "grass" && e.season !== 3 && (e.map[L][H] = { k: "weed" });
      }
      if (
        ((e.weather = e.tomorrow), (e.tomorrow = f(e.season)), Ba.weather(), e.weather === "lluvia")
      )
        for (const j of e.map) for (const H of j) H.k === "soil" && (H.wet = !0);
      ((e.min = 360),
        (e.st = Math.round($e() * (a === "cama" ? (o ? 0.75 : 1) : 0.5))),
        (e.fat = a === "cama" ? (o ? 25 : 0) : 40),
        C.ride && ln(),
        e.dog && ((e.dog.x = 4 * u + 8), (e.dog.y = 5 * u + 8)),
        (e.scene = "house"),
        (C.x = 3 * u + 8),
        (C.y = 3 * u + 8),
        (C.dir = "down"),
        R("slept"),
        s ? _o() : (Lt = !0),
        (Pt = ""),
        k());
      const m = [];
      (a === "cansancio" &&
        m.push("Te desmayaste de cansancio. Alguien te llevó a casa. Hoy tienes media energía."),
        a === "tarde" && m.push("Te quedaste dormido afuera. Hoy tienes media energía."),
        s &&
          m.push(`¡Comienza ${Oe[e.season]}! Los cultivos de la estación anterior se marchitaron.`),
        t && m.push(`El comprador pasó por la caja de envíos: ganaste <b>${t} G</b>.`),
        m.push(
          `Clima: ${Ba.wname() || An[e.weather]}${e.weather === "lluvia" ? ". La lluvia regó tus cultivos." : "."}`,
        ),
        e.animals.some((j) => j.sick) &&
          m.push(
            "Algún animal está enfermo. Dale medicina (la vende Julián) y aliméntalo cada día.",
          ),
        e.animals.length &&
          !n &&
          m.push("Tus animales no comieron ayer y están tristes. Pon forraje en el comedero."));
      const $ = So();
      return (
        $ &&
          m.push(
            `¡Hoy es el <b>${$.n}</b>! En la plaza del pueblo de ${$.h[0]}:00 a ${$.h[1]}:00.`,
          ),
        Qa.day(m),
        Ba.day(m),
        k(),
        { lines: m, paid: t, ending: r }
      );
    },
    A = function (a) {
      Oa ||
        (Q.sfx(a === "cama" ? "dormir" : "cansado"),
        b(
          a === "cama" ? "Zzz…" : "…",
          () => {
            const o = p(a);
            setTimeout(() => {
              if (o.ending) {
                (ya(us(), [{ t: "Seguir jugando", f: () => W(o) }]), Q.sfx("mision"));
                return;
              }
              W(o);
            }, 900);
          },
          1300,
        ));
    },
    W = function (a) {
      (ya(
        `<div class="morning"><img src="${pa["s" + e.season]}" alt=""><div><h2>${Oe[e.season]} ${e.day}</h2><span>${Et[(e.day - 1) % 7]} · Año ${e.year} · Partida guardada</span></div><img src="${pa[Ba.weatherIcon() || e.weather]}" alt=""></div>` +
          a.lines.map((o) => `<p>${o}</p>`).join(""),
        [
          {
            t: "¡A trabajar!",
            f: () => {
              (i(), Qa.morning());
            },
          },
        ],
      ),
        a.paid && Q.sfx("moneda"));
    },
    _ = function () {
      if (C.ride) return G("Bájate del caballo para entrar.");
      (Q.sfx("puerta"),
        b("", () => {
          ((e.scene = "house"), (C.x = 4 * u + 8), (C.y = 6 * u + 8), (C.dir = "up"), (Wa = !1));
        }));
    },
    K = function () {
      const a = Ba.blockedExit();
      if (a) return ((C.y = 6 * u + 2), (C.dir = "up"), (ne = {}), ro(), Q.sfx("error"), G(a));
      (Q.sfx("puerta"),
        b("", () => {
          ((e.scene = "farm"), (C.x = 4 * u + 8), (C.y = 4 * u + 10), (C.dir = "down"), (Wa = !1));
        }));
    },
    oa = function (a) {
      return La[a] ? La[a].n : le[a] ? le[a].n : ye[a] ? ye[a].n : a;
    },
    B = function (a) {
      return La[a] ? La[a].sell : le[a] ? le[a].sell : ye[a] ? ye[a].sell : 0;
    },
    sa = function (a) {
      return La[a] ? Math.round(La[a].sell / 6) + 5 : le[a] ? le[a].eat : 0;
    },
    ia = function (a) {
      return pa[a] || pa[a.replace(/[BOF]$/, "")] || "";
    },
    Ca = function (a) {
      a[4][25] = { k: "path" };
      for (let o = 7; o <= 18; o++) a[o][18] = o === 12 ? { k: "grass" } : { k: "fence" };
      for (let o = 7; o <= 18; o++) for (let n = 19; n <= 24; n++) a[o][n] = { k: "grass" };
      a[10][19] = { k: "trough" };
      for (const o of io)
        if (o.x >= 18 && o.x < 26)
          for (let n = o.y; n < o.y + o.h; n++)
            for (let t = o.x; t < o.x + o.w; t++) a[n][t] = { k: "bld", b: o.id };
    },
    Fa = function (a, o) {
      for (let t = 0; t < Ce; t++)
        for (let s = 26; s < xe; s++) {
          let r = "grass";
          (t === 0 || t === Ce - 1 || s === xe - 1
            ? (r = "tree")
            : t === 4
              ? (r = "path")
              : t >= 15 && t <= 16 && s >= 27
                ? (r = "water")
                : Pn(s, t)
                  ? (r = s >= We.x0 && s <= We.x1 && t >= We.y0 && t <= We.y1 ? "water" : "stone")
                  : ((s === 31 || s === 51) && (t === 5 || t === 6)) ||
                      (s === 36 && t >= 5 && t <= 13) ||
                      (t === 13 && s >= 36 && s <= 43)
                    ? (r = "path")
                    : s >= 27 &&
                      s <= 34 &&
                      t >= 11 &&
                      t <= 13 &&
                      (r = o() < 0.5 ? "rock" : "grass"),
            (a[t][s] = { k: r }));
        }
      for (const t of io)
        if (t.x >= 26)
          for (let s = t.y; s < t.y + t.h; s++)
            for (let r = t.x; r < t.x + t.w; r++) a[s][r] = { k: "bld", b: t.id };
      const n = (t, s, r) => {
        const m = a[s][t].k;
        (m === "grass" || m === "stone") && (m === "stone" && (r.g = "stone"), (a[s][t] = r));
      };
      for (const [t, s] of [
        [38, 5],
        [49, 5],
        [38, 12],
        [49, 12],
        [27, 5],
        [53, 5],
      ])
        n(t, s, { k: "lamp" });
      for (const [t, s] of [
        [40, 7],
        [47, 7],
        [40, 11],
        [47, 11],
      ])
        n(t, s, { k: "bench" });
      for (const [t, s] of [
        [26, 8],
        [26, 9],
        [37, 14],
        [48, 14],
        [54, 11],
        [52, 13],
        [35, 9],
        [27, 7],
        [42, 14],
        [45, 13],
      ])
        n(t, s, { k: "tree" });
      for (const [t, s] of [
        [32, 6],
        [39, 6],
        [48, 6],
        [41, 12],
        [46, 12],
        [50, 10],
        [29, 6],
        [55, 6],
        [53, 6],
      ])
        n(t, s, { k: "flower", v: (t + s) % 4 });
      for (const [t, s] of [
        [37, 6],
        [50, 12],
        [26, 12],
        [33, 14],
        [44, 14],
      ])
        n(t, s, { k: "bush" });
    },
    fe = function () {
      for (let a = 11; a <= 13; a++)
        for (let o = 27; o <= 34; o++)
          e.map[a][o].k === "grass" && Math.random() < 0.35 && (e.map[a][o] = { k: "rock" });
    },
    E = function (a) {
      return Math.floor((e.fr[a] || 0) / 10);
    },
    O = function (a) {
      const o = E(a);
      return `<span class="hearts">${"♥".repeat(o)}<span>${"♥".repeat(10 - o)}</span></span>`;
    },
    D = function (a, o) {
      e.fr[a] = Math.max(0, Math.min(100, (e.fr[a] || 0) + o));
    },
    ra = function (a) {
      const o = a.d,
        n = ee(),
        t = e.talk[o.id] !== n;
      if ((t && ((e.talk[o.id] = n), D(o.id, 2)), Qa.talk(a))) return;
      const s = E(o.id) >= 7 ? 2 : E(o.id) >= 3 ? 1 : 0,
        r = o.l[s];
      let m = r[(n + o.id.length) % r.length],
        $ = null;
      (o.id === "tomas" &&
        !e.own.includes("cana") &&
        (e.own.push("cana"),
        (m =
          "Oye, ¿no tienes caña? Toma la mía vieja, yo tengo otra. Úsala en el estanque o en el río y tira cuando la boya se hunda."),
        setTimeout(() => G("¡Recibiste la Caña de pescar!"), 400),
        Q.sfx("mision")),
        o.id === "julian" &&
          !e.horse &&
          ee() >= 3 &&
          ((e.horse = { name: "Trueno", aff: 0, x: 9 * u + 8, y: 5 * u + 10, brushed: !1 }),
          (m =
            "Tengo un regalo para ti: un caballo joven que se llama Trueno. Ya lo llevé a tu granja. Móntalo con Usar y cepíllalo para que te quiera."),
          Q.sfx("mision")),
        o.id === "lucia" &&
          E("lucia") >= 5 &&
          !e.berry.lucia &&
          ((m = "Encontré esto entre mis flores y pensé en ti. Dicen que da fuerzas."),
          ($ = () => Ke("lucia", "Lucía te regaló una baya de poder."))),
        o.id === "tomas" &&
          E("tomas") >= 7 &&
          !e.berry.tomas &&
          ((m = "Te llevé a mi lugar secreto del río… y mira lo que encontramos."),
          ($ = () => Ke("tomas", "Tomás compartió contigo una baya de poder."))),
        $ || (m = Qa.line(o.id, m)),
        Qa.isBday(o.id) && (m = "¡Hoy es mi cumpleaños! " + m));
      const j = So();
      (j && !t && (m = `¡Hoy es el ${j.n}! Ven a la plaza.`),
        Q.sfx("blip"),
        ya(
          `<div class="say"><img class="por" src="${pa["npc_" + o.id]}" alt=""><div><div class="tag">${o.n}</div>${Qa.hearts(o.id) || O(o.id)}<p class="tw"></p></div></div>`,
          $
            ? [{ t: "¡Gracias!", f: $ }]
            : [
                { t: "Adiós" },
                {
                  t: e.gift[o.id] === n ? "Ya le regalaste hoy" : "Regalar",
                  f: () => (e.gift[o.id] === n ? null : xa(a)),
                },
                ...Qa.buttons(a),
              ],
        ),
        F(Ma("dlgp").querySelector(".tw"), m));
    },
    xa = function (a) {
      const o = a.d,
        n = { ...e.bag };
      for (const s in e.ores) e.ores[s] && (n[s] = e.ores[s]);
      const t = Object.entries(n).filter(([s, r]) => r > 0 && s !== "pluma");
      (ya(
        `<h2>Regalar a ${o.n}</h2><div class="grid">${t.map(([s, r]) => `<button class="slot" data-g="${s}"><img src="${ia(s)}" alt=""><b>${oa(s)}</b><i>×${r}</i></button>`).join("") || "<p>No tienes nada para regalar.</p>"}</div>`,
        [{ t: "Cancelar" }],
      ),
        Ma("dlgp")
          .querySelectorAll("[data-g]")
          .forEach(
            (s) =>
              (s.onclick = () => {
                const r = s.dataset.g;
                (e.ores[r] ? e.ores[r]-- : e.bag[r]--, (e.gift[o.id] = ee()));
                const m = o.likes.includes(r),
                  $ = o.hates.includes(r),
                  j = Qa.giftDelta(o.id, m, $);
                (D(o.id, j.delta),
                  Q.sfx(m || j.bday ? "mision" : $ ? "error" : "cosecha"),
                  h(
                    o.n,
                    (j.bday && !$ ? "¡Te acordaste de mi cumpleaños! " : "") +
                      (m
                        ? "¡Me encanta! Gracias de corazón."
                        : $
                          ? "Eh… gracias, supongo."
                          : "Gracias, qué detalle tan bonito."),
                    [{ t: "De nada" }],
                    pa["npc_" + o.id],
                  ),
                  m && U(a.x, a.y - 22, "♥ ♥", "#ff8aa0"));
              }),
          ));
    },
    Aa = function (a) {
      const o = e.animals.length;
      return {
        type: a,
        name: Dn[(o + (a === "oveja" ? 3 : 0)) % Dn.length],
        aff: 20,
        x: (20 + (o % 4)) * u + 8,
        y: (12 + (o % 3) * 2) * u + 8,
        tx: 0,
        ty: 0,
        t: 0,
        face: "right",
        walk: 0,
        milk: !1,
        wool: 4,
        petted: !1,
      };
    },
    fa = function (a, o) {
      if (a.sick)
        return e.bag.medicina > 0
          ? (e.bag.medicina--,
            (a.sick = !1),
            (a.hungry = 0),
            Q.sfx("mision"),
            U(a.x, a.y - 14, `${a.name} se curó`, "#a8ff8a"))
          : (Q.sfx("error"), G(`${a.name} está enferma. Compra medicina con Julián.`));
      if (o === "cepillo")
        return a.brushed
          ? G(`${a.name} ya está brillante hoy.`)
          : ((a.brushed = !0),
            (a.aff = Math.min(100, a.aff + 2)),
            Q.sfx("arrancar"),
            ta("spark", a.x, a.y - 8, 8),
            U(a.x, a.y - 14, "♥", "#ff8aa0"));
      if (o === "ordenadora" && a.type === "vaca") {
        if (!a.milk)
          return (
            Q.sfx("error"),
            G(`${a.name} no tiene leche hoy. Aliméntala para que produzca mañana.`)
          );
        const n = a.aff >= 70 ? "lecheO" : a.aff >= 35 ? "lecheB" : "leche";
        return (
          (a.milk = !1),
          (a.aff = Math.min(100, a.aff + 1)),
          C.hold ? (e.bag[n] = (e.bag[n] || 0) + 1) : Pe(n),
          R("milk"),
          Q.sfx("cosecha"),
          ta("spark", a.x, a.y - 6, 8),
          U(a.x, a.y - 14, `+1 ${le[n].n}`)
        );
      }
      if (o === "tijeras" && a.type === "oveja") {
        if (a.wool < 3)
          return (Q.sfx("error"), G(`A ${a.name} le falta lana. Crece si come cada día.`));
        const n = a.aff >= 60 ? "lanaF" : "lana";
        return (
          (a.wool = 0),
          C.hold ? (e.bag[n] = (e.bag[n] || 0) + 1) : Pe(n),
          R("wool"),
          Q.sfx("arrancar"),
          ta("feather", a.x, a.y - 4, 10),
          U(a.x, a.y - 14, `+1 ${le[n].n}`)
        );
      }
      if (a.petted)
        return (
          Q.sfx("blip"),
          G(`${a.name} está contenta. Afecto: ${"♥".repeat(Math.round(a.aff / 20))}`)
        );
      ((a.petted = !0),
        (a.aff = Math.min(100, a.aff + 3)),
        Q.sfx(a.type === "vaca" ? "cansado" : "gallina"),
        U(a.x, a.y - 14, "♥", "#ff8aa0"));
    },
    Da = function () {
      const a = e.animals.length;
      if (!a) return G("El comedero del potrero. Compra animales en la tienda de Julián.");
      if (e.trough === ee()) return G("El comedero ya tiene forraje para hoy.");
      if (e.fodder < a)
        return (
          Q.sfx("error"),
          G(`Necesitas ${a} de forraje y tienes ${e.fodder}. Cómpralo con Julián.`)
        );
      ((e.fodder -= a),
        (e.trough = ee()),
        Q.sfx("sembrar"),
        ta("seed", C.x, C.y - 6, 8),
        U(C.x, C.y - 22, `Forraje para ${a}`));
    },
    Ka = function (a, o) {
      if (a >= We.x0 && a <= We.x1 && o >= We.y0 && o <= We.y1)
        return G("No se pesca en la fuente de la plaza.");
      if (e.map[o][a].hot) return G("En las aguas termales no hay peces.");
      e.st <= 0 ||
        ((e.st = Math.max(0, e.st - 2)),
        (Xa = { x: a, y: o, t: 0, bite: 1.2 + Math.random() * 3.2, state: "wait" }),
        Q.sfx("agua"),
        ta("water", a * u + 8, o * u + 8, 6));
    },
    ae = function () {
      const a = Xa;
      if (((Xa = null), a.state !== "bite"))
        return (Q.sfx("blip"), G("Recogiste la línea. Espera a que la boya se hunda."));
      const o =
          Math.random() + (e.weather === "lluvia" ? 0.12 : 0) + (e.scene === "beach" ? 0.1 : 0),
        n = o > 0.9 ? "pezL" : o > 0.58 ? "pezM" : "pezS";
      (Math.random() < 0.03 && Ke("pesca", "Algo brillaba en el anzuelo: ¡una baya de poder!")) ||
        ((e.bag[n] = (e.bag[n] || 0) + 1),
        R("fish"),
        R(n),
        Q.sfx("cosecha"),
        ta("water", a.x * u + 8, a.y * u + 8, 12),
        U(C.x, C.y - 22, `¡${le[n].n}!`, "#bfe6ff"));
    },
    Fe = function () {
      const a = e.lvl.martillo >= 3 ? 1.5 : 1,
        o = Math.random();
      return o < 0.008 * a ? "oro" : o < 0.075 * a ? "plata" : o < 0.28 * a ? "cobre" : null;
    },
    ze = function (a) {
      const o = e.min / 60;
      return o < 9 || o >= 17 ? (Q.sfx("error"), G(`${a} abre de 9:00 a 17:00.`), !1) : !0;
    },
    Va = function (a, o, n, t, s, r, m = "Comprar") {
      return `<div class="row"><img src="${a}" alt=""><div><b>${o}</b> ${n ? `<span class="pr">${n}</span>` : ""}<small>${t}</small></div><button class="b" data-k="${s}" ${r ? "" : "disabled"}>${m}</button></div>`;
    },
    eo = function (a, o) {
      Ma("dlgp")
        .querySelectorAll("[data-k]")
        .forEach(
          (n) =>
            (n.onclick = () => {
              if (a(n.dataset.k) !== !1) {
                Q.sfx("moneda");
                const t = Ma("dlgp").scrollTop;
                (o(), (Ma("dlgp").scrollTop = t), Le());
              }
            }),
        );
    },
    an = function () {
      const a = ["azada", "regadera", "martillo", "hoz", "hacha"]
          .map((t) => {
            const s = e.lvl[t],
              r = On[s + 1];
            return r
              ? Va(
                  pa[t],
                  `${pe.find((m) => m.id === t).n} ${r.name}`,
                  `${r.g} G + ${r.n} ${ye[r.ore].n.toLowerCase()}`,
                  `Ahora ${dr[t][s - 1]}. Tienes ${e.ores[r.ore]} ${ye[r.ore].n.toLowerCase()}.`,
                  "u_" + t,
                  e.money >= r.g && e.ores[r.ore] >= r.n,
                  "Mejorar",
                )
              : Va(
                  pa[t],
                  `${pe.find((m) => m.id === t).n} de oro`,
                  "",
                  "Nivel máximo. ¡Una joya!",
                  "x",
                  !1,
                  "Listo",
                );
          })
          .join(""),
        o = Object.keys(ye)
          .map((t) =>
            Va(
              pa[t],
              `Vender ${ye[t].n.toLowerCase()}`,
              `${ye[t].sell} G`,
              `Tienes ${e.ores[t]}.`,
              "s_" + t,
              e.ores[t] > 0,
              "Vender",
            ),
          )
          .join(""),
        n = e.own.includes("cana")
          ? ""
          : Va(
              pa.cana,
              "Caña de pescar",
              "1200 G",
              "Pesca en el estanque y el río.",
              "cana",
              e.money >= 1200,
            );
      (ya(
        `<div class="say"><img class="por" src="${pa.npc_marta}" alt=""><div><div class="tag">Herrería de Marta</div><p>Trae mineral de las rocas y te dejo las herramientas como nuevas.</p></div></div><div class="wallet">Tienes <b>${e.money} G</b> · Cobre ${e.ores.cobre} · Plata ${e.ores.plata} · Oro ${e.ores.oro}</div>${a}${n}<h3>Vender mineral</h3>${o}`,
        [{ t: "Salir" }],
      ),
        eo((t) => {
          if (t.startsWith("u_")) {
            const s = t.slice(2),
              r = On[e.lvl[s] + 1];
            ((e.money -= r.g),
              (e.ores[r.ore] -= r.n),
              e.lvl[s]++,
              s === "regadera" && (e.water = Dt[e.lvl.regadera]),
              Q.sfx("martillo"),
              G(`¡${pe.find((m) => m.id === s).n} mejorada!`));
          } else if (t.startsWith("s_")) {
            const s = t.slice(2);
            (e.ores[s]--, (e.money += ye[s].sell), (e.total += ye[s].sell));
          } else t === "cana" && ((e.money -= 1200), e.own.push("cana"));
        }, an));
    },
    en = function () {
      const a = e.animals.length >= (e.barnCap || 6),
        o =
          Va(
            pa.vaca,
            "Vaca",
            "4000 G",
            `Da leche cada día si comió. Tienes ${e.animals.filter((n) => n.type === "vaca").length}.`,
            "vaca",
            e.money >= 4e3 && !a,
          ) +
          Va(
            pa.oveja,
            "Oveja",
            "3000 G",
            `Da lana cada 3 días si come. Tienes ${e.animals.filter((n) => n.type === "oveja").length}.`,
            "oveja",
            e.money >= 3e3 && !a,
          ) +
          Va(
            pa.forraje,
            "Forraje ×5",
            "100 G",
            `Una ración por animal al día. Tienes ${e.fodder}.`,
            "f5",
            e.money >= 100,
          ) +
          Va(pa.forraje, "Forraje ×20", "380 G", "Precio de mayorista.", "f20", e.money >= 380) +
          (e.own.includes("ordenadora")
            ? ""
            : Va(
                pa.ordenadora,
                "Ordeñadora",
                "1500 G",
                "Para ordeñar las vacas.",
                "ordenadora",
                e.money >= 1500,
              )) +
          (e.own.includes("tijeras")
            ? ""
            : Va(
                pa.tijeras,
                "Tijeras",
                "1500 G",
                "Para esquilar las ovejas.",
                "tijeras",
                e.money >= 1500,
              )) +
          (e.own.includes("cepillo")
            ? ""
            : Va(
                pa.cepillo,
                "Cepillo",
                "800 G",
                "Cepilla vacas, ovejas y tu caballo cada día.",
                "cepillo",
                e.money >= 800,
              )) +
          Va(
            pa.medicina,
            "Medicina",
            "1000 G",
            `Cura animales enfermos. Tienes ${e.bag.medicina || 0}.`,
            "medicina",
            e.money >= 1e3,
          ) +
          Va(
            pa.pasto,
            "Semillas de pasto",
            "500 G",
            "Siembra pasto en el campo y córtalo con la hoz: llena el silo.",
            "pasto",
            e.money >= 500 && e.season < 3,
          );
      (ya(
        `<div class="say"><img class="por" src="${pa.npc_julian}" alt=""><div><div class="tag">Ganadería de Julián</div><p>${a ? "Tu potrero está lleno: máximo 6 animales." : "Los animales viven en tu establo y salen al potrero los días de sol."}</p></div></div><div class="wallet">Tienes <b>${e.money} G</b></div>${o}`,
        [{ t: "Salir" }],
      ),
        eo((n) => {
          n === "vaca" || n === "oveja"
            ? ((e.money -= n === "vaca" ? 4e3 : 3e3),
              e.animals.push(Aa(n)),
              G(`¡Llegó ${e.animals[e.animals.length - 1].name} a tu establo!`))
            : n === "f5"
              ? ((e.money -= 100), (e.fodder += 5))
              : n === "f20"
                ? ((e.money -= 380), (e.fodder += 20))
                : n === "medicina"
                  ? ((e.money -= 1e3), (e.bag.medicina = (e.bag.medicina || 0) + 1))
                  : n === "pasto"
                    ? ((e.money -= 500), (e.seeds.pasto = (e.seeds.pasto || 0) + 1))
                    : ((e.money -= n === "cepillo" ? 800 : 1500),
                      e.own.push(n),
                      G(`Compraste ${pe.find((t) => t.id === n).n}. Selecciónala con Herr.`));
        }, en));
    },
    is = function () {
      const a = Hn[(e.house || 0) + 1];
      a &&
        Va(
          pa.casa,
          a.t,
          `${a.g} G + ${a.wood} madera`,
          `${a.d} Tienes ${e.wood} de madera: córtala con el hacha.`,
          "casa",
          e.money >= a.g && e.wood >= a.wood,
          "Encargar",
        );
      const o = Ot.map(
        (n) =>
          `<li><b>${n.n}</b>: ${Oe[n.s]} ${n.d}, ${n.h[0]}:00 a ${n.h[1]}:00 en la plaza.</li>`,
      ).join("");
      ya(
        `<div class="say"><img class="por" src="${pa.npc_ernesto}" alt=""><div><div class="tag">Ayuntamiento</div><p>¿En qué te puedo ayudar, vecino?</p></div></div><div class="wallet">Tienes <b>${e.money} G</b></div><h3>Proyectos para tu casa</h3><p>Ahora las ampliaciones las hace Gonzalo en la carpintería del barrio.</p><h3>Festivales del año</h3><ul class="cal">${o}</ul>`,
        [{ t: "Salir" }, { t: "Logros", f: tn }],
      );
    },
    So = function () {
      return e && Ot.find((a) => a.s === e.season && a.d === e.day);
    },
    on = function () {
      for (let a = 0; a < 120; a++) {
        const o = (e.season + Math.floor((e.day - 1 + a) / 30)) % 4,
          n = ((e.day - 1 + a) % 30) + 1,
          t = Ot.find((s) => s.s === o && s.d === n);
        if (t) return { f: t, k: a };
      }
      return null;
    },
    cs = function () {
      const a = So();
      if (!a || e.scene !== "farm" || Oa) return;
      const o = e.min / 60,
        n = a.id + e.year,
        t = Math.floor(C.x / u),
        s = Math.floor(C.y / u);
      if (o < a.h[0] || o >= a.h[1] || e.fest[n] || !Pn(t, s)) return;
      ((e.fest[n] = 1), R("fests"));
      const r = () => {
        Le();
      };
      if (a.id === "flores") {
        (ve.forEach(($) => D($.id, 5)),
          setTimeout(() => Ke("flores", "En la corona de flores había una baya de poder."), 4e3));
        const m = ["pepino", "papa"][e.year % 2];
        ((e.seeds[m] = (e.seeds[m] || 0) + 2),
          h(
            "Lucía",
            `¡Bienvenido al Festival de las Flores! La plaza entera huele a primavera. Toma, dos bolsas de ${La[m].n.toLowerCase()} para tu campo. ¡Y gracias por venir!`,
            [{ t: "¡Qué lindo!", f: r }],
            pa.npc_lucia,
          ));
      } else if (a.id === "fuegos")
        (ve.forEach((m) => D(m.id, 5)),
          (at = 30),
          h(
            "Don Ernesto",
            "¡Atención, vecinos! Como cada verano… ¡miren el cielo! Que empiecen los fuegos artificiales.",
            [{ t: "¡Ooooh!", f: r }],
            pa.npc_ernesto,
          ));
      else if (a.id === "cosecha") {
        const m = e.seasonShip || 0,
          $ = m >= 60 ? 3e3 : m >= 25 ? 1500 : 500,
          j =
            m >= 60
              ? "el primer lugar"
              : m >= 25
                ? "el segundo lugar"
                : "el premio de participación";
        ((e.money += $),
          h(
            "Don Ernesto",
            `En esta temporada enviaste ${m} productos. ¡El jurado te da ${j}! Aquí tienes ${$} G.`,
            [
              {
                t: "¡Gracias!",
                f: () => {
                  (Q.sfx("moneda"), r());
                },
              },
            ],
            pa.npc_ernesto,
          ));
      } else if (a.id !== "estrellas") Ba.festival(a, r) || r();
      else {
        const m = ve.slice().sort(($, j) => (e.fr[j.id] || 0) - (e.fr[$.id] || 0))[0];
        (D(m.id, 10),
          (e.bag.pastel = (e.bag.pastel || 0) + 1),
          h(
            m.n,
            "La Noche de Estrellas es para pasarla con quien uno quiere. Te traje un pastel que hice para ti. Mira esas estrellas…",
            [{ t: "Gracias, de verdad", f: r }],
            pa["npc_" + m.id],
          ));
      }
      Q.sfx("mision");
    },
    fs = function (a) {
      if (at > 0 && ((at -= a), (Ht -= a), Ht <= 0)) {
        Ht = 0.5 + Math.random() * 0.7;
        const o = (39 + Math.random() * 10) * u,
          n = (2 + Math.random() * 5) * u,
          t = ["#ff6a8a", "#ffd25a", "#8ad0ff", "#a8ff8a", "#ffffff", "#ff9a4a"][
            Math.floor(Math.random() * 6)
          ];
        for (let s = 0; s < 48; s++) {
          const r = (s / 48) * 6.283,
            m = 26 + Math.random() * 22;
          go.push({
            x: o,
            y: n,
            vx: Math.cos(r) * m,
            vy: Math.sin(r) * m,
            l: 0,
            m: 1.4 + Math.random() * 0.8,
            col: t,
          });
        }
        Q.sfx("roca");
      }
      for (const o of go)
        ((o.l += a), (o.vy += 18 * a), (o.vx *= 0.985), (o.x += o.vx * a), (o.y += o.vy * a));
      go = go.filter((o) => o.l < o.m);
    },
    ds = function () {
      if (go.length) {
        (q.setTransform(1, 0, 0, 1, 0, 0), (q.globalCompositeOperation = "lighter"));
        for (const a of go) {
          const o = 1 - a.l / a.m,
            n = (a.x - $a.x) * ca,
            t = (a.y - $a.y) * ca;
          ((q.fillStyle = a.col),
            (q.globalAlpha = o),
            q.fillRect(n, t, ca * 1.6, ca * 1.6),
            (q.globalAlpha = o * 0.3),
            q.fillRect(n - ca * 1.5, t - ca * 1.5, ca * 4.6, ca * 4.6),
            (q.globalAlpha = o * 0.5),
            q.fillRect(n - a.vx * ca * 0.05, t - a.vy * ca * 0.05, ca, ca));
        }
        ((q.globalAlpha = 1), (q.globalCompositeOperation = "source-over"));
      }
    },
    Le = function () {
      if (!(!e || Oa)) {
        for (const [a, o] of Xe)
          if (!e.ach[a] && Xe.find((n) => n[0] === a)[3]()) {
            ((e.ach[a] = ee()),
              Fo.achievement(a),
              Q.sfx("mision"),
              G(`Logro desbloqueado: ${o}`),
              ta("spark", C.x, C.y - 14, 10));
            return;
          }
      }
    },
    tn = function () {
      const a = Xe.filter((o) => e.ach[o[0]]).length;
      ya(
        `<h2>Logros</h2><p class="foot">${a} de ${Xe.length} desbloqueados</p><ul class="ach">${Xe.map(([o, n, t]) => `<li class="${e.ach[o] ? "on" : ""}"><b>${n}</b><small>${t}</small></li>`).join("")}</ul>`,
        [{ t: "Cerrar" }],
      );
    },
    us = function () {
      const a = Xe.filter((s) => e.ach[s[0]]).length,
        o = ve.reduce((s, r) => s + E(r.id), 0),
        n =
          Math.min(40, Math.floor(e.total / 2e4)) +
          a * 3 +
          e.animals.length * 2 +
          e.hens.length +
          Math.floor(o / 2) +
          (e.house || 0) * 3 +
          (e.rom && e.rom.spouse ? 8 : 0) +
          (e.rom && e.rom.child ? 6 : 0),
        t =
          n >= 170
            ? "Leyenda del valle"
            : n >= 120
              ? "Gran granjero"
              : n >= 70
                ? "Buen granjero"
                : "Aprendiz con corazón";
      return (
        (e.ended = !0),
        `<h2>Carta del abuelo</h2><p>Querido nieto: han pasado tres años desde que te dejé la granja. Los vecinos me escriben y me cuentan todo.</p>
    <ul class="cal"><li>Ganancias totales: <b>${e.total.toLocaleString("es-CO")} G</b></li><li>Logros: <b>${a} de ${Xe.length}</b></li><li>Animales: <b>${e.animals.length + e.hens.length}</b></li><li>Corazones con los vecinos: <b>${o}</b></li></ul>
    ${Qa.evalLine() ? `<p>${Qa.evalLine()}</p>` : ""}<p>Para mí eres: <b class="rank">${t}</b></p><p>Gracias por cuidar esta tierra. Ahora es tuya para siempre. Sigue sembrando.</p>`
      );
    },
    nn = function (a) {
      ((a.v = 4),
        (a.wood = a.wood || 0),
        (a.bagLv = a.bagLv || 0),
        (a.fat = a.fat || 0),
        (a.berry = a.berry || {}),
        (a.chicks = a.chicks || []),
        (a.incub = a.incub || null),
        (a.ground = a.ground || []),
        (a.lvl = Object.assign({ hoz: 1, hacha: 1 }, a.lvl)));
      for (const o of ["hoz", "hacha"]) a.own.includes(o) || a.own.push(o);
      ((a.dog = a.dog || { name: "Canelo", aff: 10, x: 6 * u + 8, y: 5 * u + 8, petted: !1 }),
        (a.horse = a.horse || null));
    },
    ft = function (a, o, n, t = Math.random) {
      let s = 0,
        r = 0;
      for (; s < o + n && r++ < 500;) {
        const m = 1 + Math.floor(t() * 17),
          $ = 7 + Math.floor(t() * 12);
        a[$][m].k === "grass" && ((a[$][m] = s < n ? { k: "stump" } : { k: "branch" }), s++);
      }
    },
    dt = function (a) {
      const o = (t, s, r) => {
          a[s][t] = r;
        },
        n = (t, s) => {
          const r = a[s][t].k;
          return (
            r === "grass" ||
            r === "flower" ||
            r === "weed" ||
            r === "rock" ||
            r === "branch" ||
            r === "bush" ||
            r === "lamp" ||
            r === "water" ||
            r === "incub" ||
            (r === "bld" && a[s][t].b === "gallinero")
          );
        };
      for (let t = 7; t <= 9; t++)
        for (let s = 14; s <= 17; s++)
          a[t][s].k === "bld" && a[t][s].b === "gallinero" && o(s, t, { k: "grass" });
      for (let t = 1; t <= 3; t++)
        for (let s = 14; s <= 24; s++) n(s, t) && o(s, t, { k: "grass" });
      for (let t = 1; t <= 3; t++)
        for (let s = 15; s <= 18; s++) o(s, t, { k: "bld", b: "gallinero" });
      for (let t = 1; t <= 3; t++) for (let s = 20; s <= 23; s++) o(s, t, { k: "water" });
      (o(19, 3, { k: "lamp" }),
        o(24, 1, { k: "bush" }),
        o(14, 3, { k: "flower", v: 1 }),
        o(19, 1, { k: "flower", v: 2 }),
        a[5][16].k === "incub" && o(16, 5, { k: "grass" }),
        [
          [2, 5, 0],
          [3, 5, 3],
          [5, 5, 1],
          [6, 5, 2],
        ].forEach(([t, s, r]) => {
          n(t, s) && o(t, s, { k: "flower", v: r });
        }));
      for (const t of [12, 13, 19]) o(t, 5, { k: "path" });
      o(19, 6, { k: "path" });
      for (let t = 7; t <= 9; t++) o(19, t, { k: "path" });
      for (let t = 19; t <= 22; t++) a[10][t].k !== "trough" && o(t, 10, { k: "path" });
      (a[10][19].k === "trough" && o(19, 10, { k: "grass" }), o(23, 11, { k: "trough" }));
      for (let t = 5; t <= 18; t++) a[t][25].k === "tree" && o(25, t, { k: "bush" });
    },
    Co = function (a) {
      const o = (n) => n === "path" || n === "bridge" || n === "stone" || n === "exit";
      for (let n = 0; n < a.length; n++)
        for (let t = 0; t < a[0].length; t++)
          a[n][t].k === "tree" &&
            ((n >= 1 && o(a[n - 1][t].k)) || (n >= 2 && o(a[n - 2][t].k))
              ? (a[n][t] = { k: "bush", g: a[n][t].g })
              : [-2, -1, 1, 2].some((s) => a[n][t + s] && a[n][t + s].k === "exit") &&
                (a[n][t] = { k: "bush", g: a[n][t].g }));
    },
    sn = function (a) {
      for (let o = 1; o <= 3; o++) {
        ((a[o][50] = { k: "stone" }), (a[o][54] = { k: "stone" }));
        for (let n = 51; n <= 53; n++) a[o][n] = { k: "water", hot: 1 };
      }
      for (const [o, n] of [
        [28, 14],
        [34, 13],
        [53, 14],
        [27, 10],
      ])
        a[n][o].k === "grass" && (a[n][o] = { k: "stump" });
      if (a[7][24].k !== "bld") for (let o = 7; o <= 9; o++) a[o][24] = { k: "bld", b: "silo" };
    },
    ut = function (a) {
      return La[a]
        ? In[a] || (In[a] = V.cropIcon(La[a]))
        : V.ICON5[a] ||
            V.ICON3[a.replace(/[BOF]$/, "")] ||
            V.ICON4[a] ||
            V.ICONS[a] ||
            V.ICON3.leche;
    },
    Pe = function (a) {
      ((C.hold = a), Q.sfx("huevo"));
    },
    ht = function (a, o = 1) {
      const n = B(a) * o;
      return (
        (e.ship += n),
        (e.shipN += o),
        R("shipped", o),
        La[a] && R("crops", o),
        (e.seasonShip = (e.seasonShip || 0) + o),
        n
      );
    },
    hs = function () {
      return C.hold
        ? va() >= Do()
          ? (Q.sfx("error"),
            G(
              `La mochila está llena (${Do()}). Envía cosas o compra una mochila más grande con Doña Rosa.`,
            ),
            !0)
          : ((e.bag[C.hold] = (e.bag[C.hold] || 0) + 1),
            U(C.x, C.y - 24, `${oa(C.hold)} a la mochila`),
            (C.hold = null),
            Q.sfx("blip"),
            !0)
        : !1;
    },
    rn = function (a, o) {
      return C.hold !== "huevo"
        ? G("La incubadora solo recibe huevos.")
        : e.incub
          ? G("Ya hay un huevo incubándose.")
          : e.hens.length + e.chicks.length >= (e.coopCap || 6)
            ? G(`El gallinero está lleno (${e.coopCap || 6} gallinas). Gonzalo puede ampliarlo.`)
            : ((e.incub = { until: ee() + 3 }),
              (C.hold = null),
              Q.sfx("sembrar"),
              U(a, o - 10, "Nacerá en 3 días"));
    },
    ms = function (a, o, n) {
      const t = C.hold,
        s = a * u + 8,
        r = o * u + 8,
        m = Wt(s, r);
      if (m) {
        if (e.gift[m.d.id] === ee()) return G(`Ya le diste un regalo a ${m.d.n} hoy.`);
        (bs(m, t), (C.hold = null));
        return;
      }
      if (n.k === "bld" && n.b === "caja") {
        const j = ht(t);
        ((C.hold = null),
          Q.sfx("moneda"),
          ta("spark", s, r - 4, 8),
          U(s, r - 10, `+${j} G mañana`, "#ffe27a"),
          i());
        return;
      }
      if (e.horse && !C.ride && Math.abs(e.horse.x - s) < 16 && Math.abs(e.horse.y - r) < 14) {
        const j = ht(t);
        ((C.hold = null),
          Q.sfx("moneda"),
          U(e.horse.x, e.horse.y - 22, `Alforjas: +${j} G mañana`, "#ffe27a"));
        return;
      }
      if (n.k === "incub") return rn(s, r);
      if (n.k === "bld" && n.b === "duendes") return ((C.hold = null), Ba.giveSprite(t));
      if (n.k === "water" && e.scene === "hill" && Ba.offer(t, s, r)) {
        C.hold = null;
        return;
      }
      if (n.k === "water")
        return (
          (C.hold = null),
          Q.sfx("agua"),
          ta("water", s, r, 10),
          U(s, r - 10, "Lo lanzaste al agua")
        );
      if (
        e.scene === "farm" &&
        !En[n.k] &&
        n.k !== "bld" &&
        !(n.k === "soil" && n.crop) &&
        !e.ground.some((j) => j.x === a && j.y === o)
      ) {
        (e.ground.push({ x: a, y: o, id: t }), (C.hold = null), Q.sfx("tierra"));
        return;
      }
      (Q.sfx("error"), G("No puedes soltarlo aquí. Usa Herr. para guardarlo en la mochila."));
    },
    bs = function (a, o, n) {
      const t = a.d;
      e.gift[t.id] = ee();
      const s = t.likes.includes(o),
        r = t.hates.includes(o);
      (D(t.id, s ? 8 : r ? -3 : 3),
        Q.sfx(s ? "mision" : r ? "error" : "cosecha"),
        h(
          t.n,
          s
            ? "¡Me encanta! Gracias de corazón."
            : r
              ? "Eh… gracias, supongo."
              : "Gracias, qué detalle tan bonito.",
          [{ t: "De nada" }],
          pa["npc_" + t.id],
        ),
        s && U(a.x, a.y - 22, "♥ ♥", "#ff8aa0"));
    },
    Ke = function (a, o) {
      return e.berry[a]
        ? !1
        : ((e.berry[a] = 1),
          (e.st = Math.min($e(), e.st + 10)),
          Q.sfx("mision"),
          ta("spark", C.x, C.y - 14, 16),
          setTimeout(
            () =>
              h(
                "Baya de poder",
                `${o} Tu energía máxima sube a ${$e()}.`,
                [{ t: "¡Genial!" }],
                pa.baya,
              ),
            300,
          ),
          !0);
    },
    ps = function () {
      ya(
        "<h2>Aguas termales</h2><p>¿Darte un baño caliente? Pasa una hora y recuperas toda la energía y el cansancio.</p>",
        [
          {
            t: "Bañarme",
            f: () => {
              (Q.sfx("agua"),
                b(
                  "…",
                  () => {
                    ((e.min += 60),
                      (e.st = $e()),
                      (e.fat = 0),
                      R("baths"),
                      (Wa = !1),
                      U(C.x, C.y - 22, "Como nuevo", "#a8ff8a"));
                  },
                  700,
                ));
            },
          },
          { t: "Ahora no" },
        ],
      );
    },
    gs = function () {
      const a = e.dog;
      if ((Q.sfx("gallina"), a.petted)) return U(a.x, a.y - 14, "¡Guau!");
      ((a.petted = !0), (a.aff = Math.min(100, a.aff + 3)), U(a.x, a.y - 16, "♥", "#ff8aa0"));
    },
    ys = function (a) {
      const o = e.horse;
      if (a === "cepillo" && !o.brushed)
        return (
          (o.brushed = !0),
          (o.aff = Math.min(100, o.aff + 3)),
          Q.sfx("arrancar"),
          ta("spark", o.x, o.y - 10, 8),
          U(o.x, o.y - 24, "♥", "#ff8aa0")
        );
      ((C.ride = !0),
        (C.x = o.x),
        (C.y = o.y),
        Q.sfx("puerta"),
        G(`Montaste a ${o.name}. Pulsa Usar para bajarte.`));
    },
    ln = function () {
      const a = e.horse;
      ((a.x = C.x), (a.y = C.y), (C.ride = !1));
      for (const [o, n] of [
        [0, 14],
        [14, 0],
        [-14, 0],
        [0, -14],
      ])
        if ($o(C.x + o, C.y + n)) {
          ((C.x += o), (C.y += n));
          break;
        }
      Q.sfx("puerta");
    },
    vs = function (a) {
      (ya(
        `<h2>Un nuevo amigo</h2><p>Junto a la puerta te espera un cachorro que cuidaba tu abuelo. ¿Cómo se va a llamar?</p><input id="dogname" class="namein" maxlength="12" value="${e.dog.name}">`,
        [
          {
            t: "Listo",
            f: () => {
              const o = (Ma("dogname").value || "").trim();
              (o && (e.dog.name = o.replace(/[<>&"']/g, "")), k());
            },
          },
        ],
      ),
        setTimeout(() => {
          const o = Ma("dogname");
          o && o.select();
        }, 50));
    },
    mt = function (a, o, n) {
      const [t, s] = Ro[C.dir];
      if (n <= 1) return [[a, o]];
      if (n === 2)
        return [
          [a, o],
          [a + t, o + s],
          [a + 2 * t, o + 2 * s],
        ];
      const r = n === 3 ? 3 : 6,
        m = [],
        $ = -s,
        j = t;
      for (let H = 0; H < r; H++)
        for (let L = -1; L <= 1; L++) m.push([a + t * H + $ * L, o + s * H + j * L]);
      return m;
    },
    ks = function (a, o, n) {
      he = { t: 0, tool: a, lvl: 1 };
    },
    bt = function () {
      if (!he) return;
      const a = he;
      if (((he = null), Wa || e.st <= 0)) return;
      const { x: o, y: n } = so();
      Ha = { t: 0, dur: 0.3, tool: a.tool, x: o, y: n, done: !1, lvl: a.lvl };
    },
    xs = function (a) {
      if (!he) return;
      he.t += a;
      const o = e.lvl[he.tool] || 1,
        n = Math.min(o, 1 + Math.floor(he.t / 0.45));
      n > he.lvl && ((he.lvl = n), Q.sfx("blip"), ta("spark", C.x, C.y - 8, 4 + n * 2));
    },
    ws = function (a) {
      const o = e.dog;
      if (!o || Oa) {
        C.ride && e.horse && ((e.horse.x = C.x), (e.horse.y = C.y));
        return;
      }
      if (e.scene !== "farm") ((Bt = e.scene), (me = []));
      else {
        Bt !== "farm" &&
          ((Bt = "farm"),
          (me = []),
          Math.hypot(o.x - C.x, o.y - C.y) > 48 && ((o.x = C.x - 12), (o.y = C.y + 4)));
        const n = me[me.length - 1];
        (!n || Math.hypot(C.x - n.x, C.y - n.y) >= 3) &&
          (me.push({ x: C.x, y: C.y + 4 }), me.length > 90 && me.shift());
        let t = me.length - 1,
          s = 0;
        for (; t > 0 && s < 22;)
          ((s += Math.hypot(me[t].x - me[t - 1].x, me[t].y - me[t - 1].y)), t--);
        const r = me[t] || { x: C.x - 12, y: C.y + 4 },
          m = r.x - o.x,
          $ = r.y - o.y,
          j = Math.hypot(m, $),
          H = Math.hypot(C.x - o.x, C.y - o.y);
        if (
          (H > 200 && ((o.x = r.x), (o.y = r.y), (me = me.slice(-2))),
          !o.run && j > 10 && (o.run = !0),
          o.run && j < 2 && (o.run = !1),
          o.run)
        ) {
          const L = Math.min(j, (H > 70 ? 96 : 66) * a),
            N = (m / j) * L,
            ea = ($ / j) * L;
          ((o.x += N),
            (o.y += ea),
            Math.abs(N) > Math.abs(ea) * 0.6 &&
              Math.abs(N) > 0.05 &&
              (o.face = N < 0 ? "left" : "right"),
            (o.walk = (o.walk || 0) + a * (H > 70 ? 11 : 8)),
            (o.idle = 0));
        } else ((o.walk = 0), (o.idle = (o.idle || 0) + a));
        !o.run && Math.abs(C.x - o.x) > 4 && (o.face = C.x < o.x ? "left" : "right");
      }
      C.ride && e.horse && ((e.horse.x = C.x), (e.horse.y = C.y));
    },
    Ms = function (a) {
      for (const o of e.animals)
        ((o.brushed = !1),
          a
            ? (o.hungry = 0)
            : ((o.hungry = (o.hungry || 0) + 1), o.hungry >= 2 && !o.sick && (o.sick = !0)),
          o.sick && ((o.aff = Math.max(0, o.aff - 2)), (o.milk = !1)));
      (e.dog && (e.dog.petted = !1),
        e.horse && (e.horse.brushed = !1),
        e.incub &&
          ee() >= e.incub.until &&
          (e.chicks.push(se.newChick()), (e.incub = null), R("chicks")));
      for (const o of e.chicks) o.age++;
      for (const o of e.chicks.filter((n) => n.age >= 5))
        e.hens.push({ ...se.newHen(), ix: o.ix, iy: o.iy });
      ((e.chicks = e.chicks.filter((o) => o.age < 5)),
        e.season < 3 && ft(e.map, 2, 0),
        (e.ground = e.ground.filter((o) => !La[o.id] || Math.random() < 0.7)));
    },
    Ss = function (a) {
      return a === "farm" || a === "house" || a === "in"
        ? e.map
        : a === "mine"
          ? te.mine.map
          : te[a].map;
    },
    pt = function () {
      (te.hill || ((te.hill = { map: $s() }), (te.beach = { map: js() })),
        e.scene === "mine" && !te.mine.map && cn(Math.max(1, te.mine.floor || 1)),
        (Ya = Ss(e.scene)),
        (de = Ya[0].length),
        (re = Ya.length));
      const a =
        e.scene === "mine"
          ? "mine" + te.mine.gen
          : e.scene === "house" || e.scene === "in"
            ? "farm"
            : e.scene;
      if (a === yo) return;
      (yo && Je[yo] && Object.assign(Je[yo], { water: ka, bladeList: Oo, puddles: Ho, season: qo }),
        (yo = a));
      let o = Je[a];
      if (!o) {
        const n = V.cnv(de * u, re * u);
        o = Je[a] = {
          c: n,
          gx: n.getContext("2d"),
          season: -1,
          done: new Set(),
          water: null,
          bladeList: [],
          puddles: [],
        };
      }
      ((Ko = o.c),
        (uo = o.gx),
        (ka = o.water),
        (Oo = o.bladeList),
        (Ho = o.puddles),
        (qo = o.season),
        (vo = o.done));
    },
    _o = function () {
      for (const a in Je) Je[a].season = -1;
      ((qo = -1), (Kt = null), e && e.map && Je.farm);
    },
    Cs = function (a, o, n, t) {
      for (let r = Math.max(0, Math.floor(o / 8)); r <= Math.floor(Math.min(re - 1, t) / 8); r++)
        for (
          let m = Math.max(0, Math.floor(a / 8));
          m <= Math.floor(Math.min(de - 1, n) / 8);
          m++
        ) {
          const $ = m + "," + r;
          vo.has($) || (vo.add($), kn(m * 8, r * 8, m * 8 + 8, r * 8 + 8));
        }
    },
    gt = function (a, o, n, t = "") {
      if (C.ride) return G("Bájate del caballo para salir de aquí.");
      C._going ||
        ((C._going = !0),
        Q.sfx("puerta"),
        b(t, () => {
          ((e.scene = a),
            (C.x = o * u + 8),
            (C.y = n * u + 8),
            (C._going = !1),
            (a === "hill" || a === "beach") && Es(a),
            (Wa = !1));
        }));
    },
    yt = function (a, o, n, t = "tree") {
      const s = [];
      for (let r = 0; r < o; r++) {
        const m = [];
        for (let $ = 0; $ < a; $++)
          m.push({ k: $ === 0 || r === 0 || $ === a - 1 || r === o - 1 ? t : n });
        s.push(m);
      }
      return s;
    },
    $s = function () {
      const a = l(77),
        o = 40,
        n = 26,
        t = yt(o, n, "grass");
      for (let r = 14; r <= 19; r++)
        for (let m = 26; m <= 33; m++)
          ((m === 26 || m === 33) && (r === 14 || r === 19)) || (t[r][m] = { k: "water" });
      for (let r = 5; r < n - 1; r++) t[r][20] = { k: "path" };
      for (let r = 9; r <= 20; r++) t[5][r] = { k: "path" };
      t[n - 1][20] = { k: "exit", to: "farm", tx: 40, ty: 1 };
      for (let r = 1; r <= 4; r++) for (let m = 6; m <= 12; m++) t[r][m] = { k: "grass" };
      for (let r = 2; r <= 4; r++) for (let m = 8; m <= 10; m++) t[r][m] = { k: "bld", b: "mina" };
      for (let r = 7; r <= 11; r++) for (let m = 2; m <= 6; m++) t[r][m] = { k: "grass" };
      for (let r = 8; r <= 9; r++)
        for (let m = 3; m <= 5; m++) t[r][m] = { k: "bld", b: "duendes" };
      const s = [
        [20, 12],
        [15, 10],
        [28, 12],
        [18, 8],
        [9, 5],
        [4, 9],
        [4, 10],
      ];
      for (let r = 1; r < n - 1; r++)
        for (let m = 1; m < o - 1; m++) {
          if (
            t[r][m].k !== "grass" ||
            s.some(([j, H]) => Math.abs(j - m) <= 1 && Math.abs(H - r) <= 1)
          )
            continue;
          const $ = a();
          t[r][m] =
            $ < 0.07
              ? { k: "tree" }
              : $ < 0.1
                ? { k: "bush" }
                : $ < 0.12
                  ? { k: "rock" }
                  : $ < 0.135
                    ? { k: "stump" }
                    : $ < 0.17
                      ? { k: "flower", v: Math.floor(a() * 4) }
                      : { k: "grass" };
        }
      return (Co(t), t);
    },
    js = function () {
      const a = l(91),
        o = 40,
        n = 16,
        t = yt(o, n, "sand");
      for (let s = 0; s < o; s++) {
        ((t[0][s] = { k: "tree" }), (t[1][s] = { k: s === 0 || s === o - 1 ? "tree" : "grass" }));
        for (let r = 11; r < n; r++) t[r][s] = { k: "water" };
      }
      for (let s = 2; s < 11; s++) ((t[s][0] = { k: "tree" }), (t[s][o - 1] = { k: "tree" }));
      ((t[0][20] = { k: "exit", to: "farm", tx: 41, ty: 18 }), (t[1][20] = { k: "path" }));
      for (let s = 0; s < 9; s++) {
        const r = 2 + Math.floor(a() * 36),
          m = 2 + Math.floor(a() * 6);
        t[m][r].k === "sand" && Math.abs(r - 20) > 2 && (t[m][r] = { k: "palm", g: "sand" });
      }
      for (let s = 0; s < 4; s++) {
        const r = 2 + Math.floor(a() * 36),
          m = 3 + Math.floor(a() * 6);
        t[m][r].k === "sand" && (t[m][r] = { k: "rock", g: "sand" });
      }
      return (Co(t), t);
    },
    cn = function (a) {
      const o = Math.random,
        n = 18,
        t = 13,
        s = yt(n, t, "cave", "cwall");
      for (let m = 1; m < t - 1; m++)
        for (let $ = 1; $ < n - 1; $++) o() < 0.06 && (s[m][$] = { k: "cwall" });
      ((s[1][2] = { k: "up" }),
        (s[2][2] = { k: "cave" }),
        (s[1][3] = { k: "cave" }),
        (s[2][3] = { k: "cave" }));
      const r = [];
      for (let m = 1; m < t - 1; m++)
        for (let $ = 1; $ < n - 1; $++)
          if (!(s[m][$].k !== "cave" || ($ < 5 && m < 4)) && o() < 0.26) {
            const j = o() < 0.06 + a * 0.004;
            ((s[m][$] = { k: "rock", g: "cave", gem: j }), r.push([$, m]));
          }
      if (r.length) {
        const [m, $] = r[Math.floor(o() * r.length)];
        As(s, m, $);
      }
      ((te.mine.map = s),
        (te.mine.floor = a),
        te.mine.gen++,
        (te.mine.found = !1),
        (e.stats.mineFloor = Math.max(e.stats.mineFloor || 0, a)));
    },
    As = function (a, o, n) {
      a[n][o].ladder = 1;
    },
    Es = function (a) {
      const o = te[a];
      if (!o || o.day === ee()) return;
      o.day = ee();
      const n = o.map,
        t = Nn[a][String(e.season)] || [],
        s = a === "beach" ? "sand" : "grass";
      for (const r of n)
        for (let m = 0; m < r.length; m++) r[m].k === "forage" && (r[m] = { k: s });
      if (t.length)
        for (let r = 0, m = 0; r < Nn[a].n && m < 300; m++) {
          const $ = 1 + Math.floor(Math.random() * (n[0].length - 2)),
            j = 2 + Math.floor(Math.random() * (n.length - 3));
          n[j][$].k !== s ||
            (a === "beach" && j > 9) ||
            ((n[j][$] = {
              k: "forage",
              id: t[Math.floor(Math.random() * t.length)],
              g: a === "beach" ? "sand" : void 0,
            }),
            r++);
        }
    },
    Ts = function () {
      const a = e.stats.mineFloor || 0,
        o = [1];
      for (let t = 5; t <= a; t += 5) o.push(t);
      const n = (t) => {
        ((te.mine.map = null), (te.mine.floor = t), gt("mine", 2, 2, `Piso ${t}`));
      };
      if (o.length === 1) return n(1);
      ya(
        "<h2>Elevador de la mina</h2><p>Cada 5 pisos que alcanzas queda una estación. ¿A qué piso bajas?</p>",
        o
          .slice(-4)
          .reverse()
          .map((t) => ({ t: `Piso ${t}`, f: () => n(t) }))
          .concat([{ t: "Cancelar" }]),
      );
    },
    qs = function () {
      if (C._going) return;
      C._going = !0;
      const a = te.mine.floor + 1;
      (Q.sfx("puerta"),
        b(
          `Piso ${a}`,
          () => {
            (cn(a), pt(), (C.x = 2 * u + 8), (C.y = 2 * u + 8), (C._going = !1), (Wa = !1), Le());
          },
          600,
        ));
    },
    fn = function (a, o) {
      let n = a[0];
      for (const r of a) o >= r.from && (n = r);
      const t = Math.random();
      let s = 0;
      for (const [r, m] of n.t) if (((s += m), t < s)) return r;
      return null;
    },
    Gs = function (a, o, n) {
      const t = a * u + 8,
        s = o * u + 10,
        r = te.mine.floor;
      (!n.ladder && !te.mine.found && Math.random() < 0.12 && (n.ladder = 1),
        n.ladder && (te.mine.found = !0),
        (Ya[o][a] = n.ladder ? { k: "ladder" } : { k: "cave" }),
        n.ladder && (Q.sfx("mision"), U(t, s - 10, "¡Una escalera!", "#ffe27a")),
        Ba.mineFind(r, t, s));
      const m = n.gem ? fn(Fn.gem, r) : fn(Fn.ore, r);
      m &&
        (ye[m]
          ? (e.ores[m]++, R(m))
          : (C.hold ? (e.bag[m] = (e.bag[m] || 0) + 1) : Pe(m), R("gems")),
        Q.sfx("mision"),
        ta("spark", t, s - 6, 10),
        U(t, s - 14, `¡${oa(m)}!`, "#ffe27a"));
    },
    dn = function (a) {
      for (let o = 0; o <= 3; o++) a[o][40] = { k: "path" };
      ((a[0][40] = { k: "exit", to: "hill", tx: 20, ty: 24 }),
        (a[15][41] = { k: "bridge" }),
        (a[16][41] = { k: "bridge" }),
        (a[17][41] = { k: "path" }),
        (a[18][41] = { k: "path" }),
        (a[19][41] = { k: "exit", to: "beach", tx: 20, ty: 2 }));
    },
    un = function (a, o) {
      for (let t = 0; t < Ce; t++)
        for (let s = 55; s < xe; s++) {
          let r = "grass";
          (s === 55
            ? (r = t === 4 ? "path" : t === 15 || t === 16 ? "water" : "tree")
            : t === 0 || t === Ce - 1 || s === xe - 1
              ? (r = "tree")
              : t === 4
                ? (r = "path")
                : t >= 15 && t <= 16
                  ? (r = "water")
                  : (((s === 60 || s === 68) && t === 5) ||
                      (s === 76 && t >= 5 && t <= 10) ||
                      (t === 10 && s >= 56 && s <= 76)) &&
                    (r = "path"),
            (a[t][s] = { k: r }));
        }
      for (const t of io)
        if (t.x >= 56)
          for (let s = t.y; s < t.y + t.h; s++)
            for (let r = t.x; r < t.x + t.w; r++) a[s][r] = { k: "bld", b: t.id };
      const n = (t, s, r) => {
        a[s][t].k === "grass" && (a[s][t] = r);
      };
      for (const [t, s] of [
        [62, 5],
        [69, 5],
        [77, 5],
        [57, 11],
        [73, 11],
        [83, 9],
      ])
        n(t, s, { k: "lamp" });
      for (const [t, s] of [
        [65, 12],
        [71, 12],
      ])
        n(t, s, { k: "bench" });
      for (const [t, s] of [
        [57, 13],
        [63, 13],
        [73, 13],
        [83, 13],
        [78, 12],
        [84, 6],
        [56, 7],
      ])
        n(t, s, { k: "tree" });
      for (const [t, s] of [
        [66, 11],
        [70, 11],
        [68, 13],
        [58, 12],
        [81, 6],
        [83, 11],
        [62, 12],
      ])
        n(t, s, { k: "flower", v: (t + s) % 4 });
      for (const [t, s] of [
        [64, 11],
        [72, 13],
        [79, 14],
      ])
        n(t, s, { k: "bush" });
    },
    zs = function (a) {
      const o = e.min / 60,
        n = e.weather !== "sol",
        t = So();
      if (t && o >= t.h[0] && o < t.h[1]) {
        const r = ve.indexOf(a),
          m = [
            [39, 6],
            [41, 6],
            [47, 6],
            [48, 7],
            [39, 9],
            [40, 11],
            [47, 9],
            [48, 11],
            [43, 11],
            [44, 6],
            [46, 11],
            [39, 12],
            [42, 12],
            [45, 12],
            [48, 12],
            [41, 9],
          ];
        return { s: "farm", at: m[r % m.length], crowd: !0 };
      }
      const s = Qa.spot(a);
      if (s !== void 0) return s;
      for (const r of a.sched || [])
        if (
          !(r.d && !r.d.includes(Ft())) &&
          !(r.w && r.w !== e.weather) &&
          !(r.nw && n) &&
          !(o < r.h[0] || o >= r.h[1])
        )
          return { s: r.s || "farm", at: r.at };
      return null;
    },
    Ls = function (a) {
      const o = ee() + ":" + Math.floor(e.min / 30) + ":" + e.weather;
      if (o !== Pt) {
        ((Pt = o),
          Be.length ||
            (Be = ve.map((n) => ({
              d: n,
              x: 0,
              y: 0,
              dir: "down",
              walk: 0,
              t: Math.random() * 2,
              vis: !1,
            }))));
        for (const n of Be) {
          const t = zs(n.d);
          if (!t) {
            n.vis = !1;
            continue;
          }
          const s = t.at[0] * u + 8,
            r = t.at[1] * u + 8,
            m = n.ax !== s || n.ay !== r || n.scene !== t.s;
          ((n.scene = t.s),
            (n.ax = s),
            (n.ay = r),
            (n.crowd = !!t.crowd),
            (n.r = t.r || (n.crowd ? 1 : n.d.r || 2)),
            (m || !n.vis) && ((n.x = s), (n.y = r), (n.gx = s), (n.gy = r)),
            (n.vis = !0));
        }
      }
      if (!Wa)
        for (const n of Be) {
          if (!n.vis || n.scene !== e.scene) continue;
          ((n.t -= a),
            n.t <= 0 &&
              ((n.t = 1.5 + Math.random() * 3),
              (n.gx = n.ax + (Math.random() * 2 - 1) * n.r * u),
              (n.gy = n.ay + (Math.random() * 2 - 1) * n.r * u * 0.6),
              Math.random() < 0.35 && ((n.gx = n.x), (n.gy = n.y))));
          const t = n.gx - n.x,
            s = n.gy - n.y,
            r = Math.hypot(t, s);
          if (r > 1.5) {
            const m = 26 * a,
              $ = (t / r) * m,
              j = (s / r) * m;
            let H = !1;
            ($o(n.x + $, n.y) && ((n.x += $), (H = !0)),
              $o(n.x, n.y + j) && ((n.y += j), (H = !0)),
              H || (n.t = 0),
              (n.dir =
                Math.abs(t) > Math.abs(s) ? (t < 0 ? "left" : "right") : s < 0 ? "up" : "down"),
              (n.walk += a * 6));
          } else n.walk = 0;
        }
    },
    oo = function (a) {
      const o = It[a],
        n = e.min / 60;
      return o.closed.includes(Ft())
        ? (Q.sfx("error"), G(`${o.n} cierra los ${Et[o.closed[0]].toLowerCase()}.`), !1)
        : n < o.h[0] || n >= o.h[1]
          ? (Q.sfx("error"), G(`${o.n} abre de ${o.h[0]}:00 a ${o.h[1]}:00.`), !1)
          : (Q.sfx("menu"), !0);
    },
    to = function (a, o, n) {
      return `<div class="say"><img class="por" src="${pa["npc_" + a]}" alt=""><div><div class="tag">${o}</div><p>${n}</p></div></div><div class="wallet">Tienes <b>${e.money} G</b></div>`;
    },
    hn = function (a, o, n = !0) {
      ((e.money -= o), n && (e.bag[a] = (e.bag[a] || 0) + 1));
    },
    mn = function () {
      const a = Object.entries(La)
          .filter(([, n]) => n.shop === "super" && Po(n, e.season))
          .map(([n, t]) =>
            Va(
              pa[n],
              `Semillas de ${t.n.toLowerCase()}`,
              `${t.seed} G`,
              `${t.days} días${t.regrow ? " · rebrota cada " + t.regrow : ""} · vende a ${t.sell} G`,
              "s_" + n,
              e.money >= t.seed,
            ),
          )
          .join(""),
        o = [
          ["pan", 60],
          ["jugo", 40],
        ]
          .map(([n, t]) =>
            Va(
              pa[n],
              le[n].n,
              `${t} G`,
              `+${le[n].eat} de energía al comerlo.`,
              "f_" + n + "_" + t,
              e.money >= t,
            ),
          )
          .join("");
      (ya(
        to("gloria", It.super.n, "Pan fresco y semillas especiales de temporada.") +
          (a
            ? `<h3>Semillas especiales</h3>${a}`
            : "<p>Esta estación no tengo semillas especiales.</p>") +
          `<h3>Comida</h3>${o}` +
          Qa.shopRow(Va),
        [{ t: "Salir" }],
      ),
        eo((n) => {
          const [t, s, r] = n.split("_");
          t === "s"
            ? ((e.money -= La[s].seed), (e.seeds[s] = (e.seeds[s] || 0) + 1), (e.sel = s))
            : hn(s, +r);
        }, mn));
    },
    bn = function () {
      const a =
          e.fat >= 70
            ? "Estás agotado. Duerme temprano hoy, en serio."
            : e.fat >= 40
              ? "Tienes algo de cansancio acumulado. Un baño en las termales te haría bien."
              : "Estás en muy buena forma.",
        o = [
          ["bebida", 150, "Energía +20 y quita cansancio."],
          ["tonico", 500, "Energía +50 y quita mucho cansancio."],
        ]
          .map(([n, t, s]) => Va(pa[n], le[n].n, `${t} G`, s, n + "_" + t, e.money >= t))
          .join("");
      (ya(
        to(
          "andres",
          "Clínica del valle",
          `Revisión gratis: energía ${Math.round(e.st)} de ${$e()}. ${a}`,
        ) + o,
        [{ t: "Salir" }],
      ),
        eo((n) => {
          const [t, s] = n.split("_");
          hn(t, +s);
        }, bn));
    },
    pn = function () {
      const a = [
        ["cafe", 80],
        ["sopa", 200],
        ["plato", 400],
      ]
        .map(([o, n]) =>
          Va(
            pa[o],
            le[o].n,
            `${n} G`,
            `Te lo sirven en la mesa: +${le[o].eat} de energía${o === "plato" ? " y quita cansancio" : ""}.`,
            o + "_" + n,
            e.money >= n,
            "Pedir",
          ),
        )
        .join("");
      (ya(to("ines", It.taberna.n, "Siéntate, mijo. ¿Qué te sirvo?") + a, [{ t: "Salir" }]),
        eo((o) => {
          const [n, t] = o.split("_");
          ((e.money -= +t),
            (e.st = Math.min($e(), e.st + le[n].eat)),
            n === "plato" && (e.fat = Math.max(0, e.fat - 30)),
            R("meals"),
            U(C.x, C.y - 22, `+${le[n].eat} energía`, "#a8ff8a"));
        }, pn));
    },
    gn = function () {
      const a = e.prayed === ee();
      ya(
        to(
          "ramiro",
          "Iglesia de Valle Sereno",
          Qa.churchLine() ||
            (a
              ? "Ya rezaste hoy. Ve en paz, hijo."
              : "La puerta siempre está abierta. ¿Quieres rezar un momento?"),
        ),
        a
          ? [{ t: "Salir" }]
          : [
              {
                t: "Rezar",
                f: () => {
                  ((e.prayed = ee()),
                    (e.st = Math.min($e(), e.st + 10)),
                    (e.fat = Math.max(0, e.fat - 10)),
                    Q.sfx("dormir"),
                    U(C.x, C.y - 22, "Te sientes en paz", "#fff4d8"));
                  const o = Ba.pray();
                  o &&
                    h(
                      "Iglesia",
                      "Rezas en silencio con la herramienta maldita en las manos." + o,
                      [{ t: "Amén" }],
                      pa.npc_ramiro,
                    );
                },
              },
              { t: "Salir" },
            ],
      );
    },
    vt = function () {
      e.books = e.books || {};
      const a = Nt.map((o, n) =>
        Va(pa.libro, o.t, e.books[n] ? "Leído" : "", o.x.slice(0, 60) + "…", "b_" + n, !0, "Leer"),
      ).join("");
      (ya(to("clara", "Biblioteca", "Los libros no se prestan, pero puedes leerlos aquí.") + a, [
        { t: "Salir" },
      ]),
        Ma("dlgp")
          .querySelectorAll("[data-k]")
          .forEach(
            (o) =>
              (o.onclick = () => {
                const n = +o.dataset.k.slice(2),
                  t = Nt[n];
                ((e.books[n] = 1),
                  Q.sfx("blip"),
                  Le(),
                  h(t.t, t.x, [{ t: "Volver", f: vt }, { t: "Salir" }], pa.libro));
              }),
          ));
    },
    yn = function () {
      const a = Hn[(e.house || 0) + 1],
        o = a
          ? Va(
              pa.casa,
              a.t,
              `${a.g} G + ${a.wood} madera`,
              a.d,
              "casa",
              e.money >= a.g && e.wood >= a.wood,
              "Encargar",
            )
          : Va(pa.casa, "Casa completa", "", "Ya no hay más que ampliar.", "x", !1, "Listo"),
        n =
          (e.coopCap || 6) < 10
            ? Va(
                pa.hen,
                ue.coop.t,
                `${ue.coop.g} G + ${ue.coop.w} madera`,
                ue.coop.d,
                "coop",
                e.money >= ue.coop.g && e.wood >= ue.coop.w,
                "Encargar",
              )
            : "",
        t =
          (e.barnCap || 6) < 10
            ? Va(
                pa.vaca,
                ue.barn.t,
                `${ue.barn.g} G + ${ue.barn.w} madera`,
                ue.barn.d,
                "barn",
                e.money >= ue.barn.g && e.wood >= ue.barn.w,
                "Encargar",
              )
            : "",
        s = Va(
          pa.madera,
          "Madera ×10",
          "500 G",
          `Tienes ${e.wood}. Mejor córtala tú con el hacha.`,
          "wood",
          e.money >= 500,
        );
      (ya(
        to("gonzalo", "Carpintería Gonzalo", "Tráeme madera y te construyo lo que necesites.") +
          o +
          n +
          t +
          s,
        [{ t: "Salir" }],
      ),
        eo((r) => {
          r === "casa"
            ? ((e.money -= a.g),
              (e.wood -= a.wood),
              (e.house = (e.house || 0) + 1),
              (e.st = $e()),
              G("¡Obra terminada! Tu casa quedó más amplia."))
            : r === "coop"
              ? ((e.money -= ue.coop.g),
                (e.wood -= ue.coop.w),
                (e.coopCap = 10),
                G("El gallinero ahora recibe hasta 10 gallinas."))
              : r === "barn"
                ? ((e.money -= ue.barn.g),
                  (e.wood -= ue.barn.w),
                  (e.barnCap = 10),
                  G("El establo ahora recibe hasta 10 animales."))
                : r === "wood" && ((e.money -= 500), (e.wood += 10));
        }, yn));
    },
    no = function (a) {
      return Wn[a] || (Wn[a] = se && se.is(a) ? se.interior(a) : Zi(a));
    },
    Me = function (a) {
      return C.ride
        ? (G("Bájate del caballo para entrar."), !0)
        : (C._going ||
            ((C._going = !0),
            Q.sfx("puerta"),
            (e.inRet = { x: C.x, y: C.y + 6 }),
            b("", () => {
              ((e.scene = "in"), (e.inside = a));
              const o = no(a);
              ((C.x = 6 * u + 8),
                (C.y = (o.h - 2) * u + 8),
                (C.dir = "up"),
                (C._going = !1),
                (Wa = !1));
            })),
          !0);
    },
    Ps = function () {
      C._going ||
        ((C._going = !0),
        Q.sfx("puerta"),
        b("", () => {
          ((e.scene = "farm"),
            (C.x = e.inRet ? e.inRet.x : 40 * u),
            (C.y = e.inRet ? e.inRet.y : 5 * u),
            (C.dir = "down"),
            (C._going = !1),
            (Wa = !1));
        }));
    },
    so = function () {
      const [a, o] = Ro[C.dir];
      return { x: Math.floor(C.x / u) + a, y: Math.floor(C.y / u) + o };
    },
    kt = function () {
      if (Wa || Ha || Oa) return;
      const { x: a, y: o } = so(),
        n = Z(a, o),
        t = pe[e.tool].id;
      if (e.scene === "in") {
        if (se.is(e.inside)) return se.act(a, o, n);
        const H = no(e.inside);
        if (n.k === "C" || (a === H.owner[0] && o === H.owner[1])) {
          const L = {
            super: mn,
            clinica: bn,
            taberna: pn,
            iglesia: gn,
            biblio: vt,
            carpin: yn,
            herreria: an,
            ganaderia: en,
            ayunt: is,
          }[e.inside];
          return (Q.sfx("menu"), L());
        }
        return n.k === "X" && e.inside === "biblio"
          ? vt()
          : n.k === "X" && e.inside === "iglesia"
            ? gn()
            : n.k === "X" && e.inside === "taberna"
              ? h("Mesa", "Huele a sopa caliente y a pan recién hecho.", [{ t: "Cerrar" }])
              : void 0;
      }
      if (zo()) {
        const H = Wt(a * u + 8, o * u + 8);
        if (H)
          return ((H.dir = { up: "down", down: "up", left: "right", right: "left" }[C.dir]), ra(H));
        if (Qa.houseAct(a, o)) return;
        if (n.k === "B")
          return ya(
            `<h2>Tu cama</h2><p>Son las ${z(e.min)}. ¿Dormir hasta mañana? La partida se guarda.</p>`,
            [{ t: "Dormir", f: () => A("cama") }, { t: "Todavía no" }],
          );
        if (n.k === "T") return (Q.sfx("blip"), Ba.tv());
        if (n.k === "K") return (Q.sfx("menu"), Ba.kitchen());
        if (n.k === "c") {
          const L = on();
          return h(
            "Calendario",
            `${Oe[e.season]} ${e.day}, año ${e.year}. Faltan ${30 - e.day} días para ${Oe[(e.season + 1) % 4]}.${L ? ` Próximo festival: ${L.f.n} (${Oe[L.f.s]} ${L.f.d}).` : ""}${Qa.calText()}`,
            [{ t: "Cerrar" }],
          );
        }
        return n.k === "S"
          ? h(
              "Estante",
              'Los cuadernos del abuelo: "Riega cada mañana, cosecha con paciencia y nunca trabajes de noche".',
              [{ t: "Cerrar" }],
            )
          : n.k === "t"
            ? h("Mesa", "La mesa que hizo el abuelo con madera del valle. Aún huele a pino.", [
                { t: "Cerrar" },
              ])
            : void 0;
      }
      if (Xa) return ae();
      if (C.ride) return ln();
      if (
        C.hold &&
        !(
          n.k === "bld" &&
          ![
            "caja",
            "casa",
            "establo",
            "gallinero",
            "silo",
            "casaL",
            "casaT",
            "casaA",
            "casaB",
          ].includes(n.b)
        )
      )
        return ms(a, o, n);
      const s = e.ground.findIndex((H) => H.x === a && H.y === o);
      if (s >= 0) {
        (Pe(e.ground[s].id), e.ground.splice(s, 1));
        return;
      }
      if (
        e.horse &&
        Math.abs(e.horse.x - (a * u + 8)) < 16 &&
        Math.abs(e.horse.y - (o * u + 8)) < 14
      )
        return ys(t);
      if (n.hot) return ps();
      if (n.k === "forage") {
        (Pe(n.id),
          (Ya[o][a] = { k: Ze(), g: n.g }),
          R("forage"),
          ta("spark", a * u + 8, o * u + 8, 6),
          Le());
        return;
      }
      if (n.k === "incub")
        return G(
          e.incub
            ? `Un huevo se incuba: nace en ${e.incub.until - ee()} días.`
            : "La incubadora. Trae un huevo en las manos para que nazca un pollito.",
        );
      if (n.k === "bld" && n.b === "silo")
        return G(`Silo: ${e.fodder} de forraje. Córtalo con la hoz o cómpralo con Julián.`);
      const r = Wt(a * u + 8, o * u + 8);
      if (r)
        return ((r.dir = { up: "down", down: "up", left: "right", right: "left" }[C.dir]), ra(r));
      if (e.dog && Math.abs(e.dog.x - (a * u + 8)) < 12 && Math.abs(e.dog.y - (o * u + 8)) < 12)
        return gs();
      const m = e.animals.find(
        (H) => Math.abs(H.x - (a * u + 8)) < 13 && Math.abs(H.y - (o * u + 8)) < 12,
      );
      if (m) return fa(m, t);
      if (n.k === "trough") return Da();
      if (t === "cana" && n.k === "water") return Ka(a, o);
      if (n.k === "bld") {
        if (n.b === "casa") return _();
        if (n.b === "herreria") return ze("La herrería") && Me("herreria");
        if (n.b === "ganaderia") return ze("La ganadería") && Me("ganaderia");
        if (n.b === "ayunt") return ze("El ayuntamiento") && Me("ayunt");
        if (n.b === "establo") return Me("establo");
        if (n.b === "gallinero") return Me("gallinero");
        if (n.b === "duendes") {
          if (C.hold) {
            const H = C.hold;
            return ((C.hold = null), Ba.giveSprite(H));
          }
          return (Q.sfx("menu"), Ba.hutMenu());
        }
        if (n.b === "mina") return Ts();
        if (n.b === "super") return oo("super") && Me("super");
        if (n.b === "clinica") return oo("clinica") && Me("clinica");
        if (n.b === "taberna") return oo("taberna") && Me("taberna");
        if (n.b === "iglesia") return oo("iglesia") && Me("iglesia");
        if (n.b === "biblio") return oo("biblio") && Me("biblio");
        if (n.b === "carpin") return oo("carpin") && Me("carpin");
        if (n.b === "casaA" || n.b === "casaB")
          return G(
            n.b === "casaA"
              ? "La casa de Gonzalo y Samuel. Huele a aserrín."
              : "La casa de la abuela Carmen. Se oye una radio vieja.",
          );
        if (n.b === "casaL") return G("La casa de Lucía. Huele a flores.");
        if (n.b === "casaT") return G("La casa de Tomás. Hay redes colgadas en la ventana.");
        if (n.b === "tienda")
          return e.min >= 1020
            ? (Q.sfx("error"), G("La tienda de Doña Rosa abre de 6:00 a 17:00."))
            : (Q.sfx("menu"), w());
        if (n.b === "caja") {
          const H = va();
          if (!H) return G("La caja de envíos: deja aquí tu cosecha.");
          let L = 0,
            N = 0;
          for (const [ua, X] of Object.entries(e.bag)) ((L += X * B(ua)), La[ua] && (N += X));
          ((e.ship += L), (e.shipN += H));
          const ea = {};
          for (const ua of ["pluma", "almuerzo"]) e.bag[ua] && (ea[ua] = e.bag[ua]);
          ((e.bag = ea),
            R("shipped", H),
            R("crops", N),
            (e.seasonShip = (e.seasonShip || 0) + H),
            Q.sfx("moneda"),
            ta("spark", a * u + 8, o * u + 4, 10),
            U(a * u + 8, o * u - 2, `+${L} G mañana`, "#ffe27a"),
            i());
          return;
        }
      }
      const $ = e.hens.find((H) => Math.floor(H.x / u) === a && Math.floor(H.y / u) === o);
      if ($)
        return (
          Q.sfx("gallina"),
          $.fed
            ? G("Esta gallina ya comió hoy.")
            : e.feed <= 0
              ? G("No tienes alimento. Cómpralo con Doña Rosa.")
              : (e.feed--,
                ($.fed = !0),
                ta("feather", $.x, $.y - 4, 6),
                U($.x, $.y - 12, "¡Co-co!"))
        );
      const j = e.eggs.findIndex((H) => H.x === a && H.y === o);
      if (j >= 0) {
        (e.eggs.splice(j, 1), Pe("huevo"), ta("spark", a * u + 8, o * u + 10, 6));
        return;
      }
      if (!(e.st <= 0)) {
        if (mr[t] && (e.lvl[t] || 1) > 1) return ks(t);
        Ha = { t: 0, dur: 0.3, tool: t, x: a, y: o, done: !1, lvl: 1 };
      }
    },
    Ds = function (a, o, n, t = 1) {
      const s = Z(a, o),
        r = a * u + 8,
        m = o * u + 10,
        $ = Dt[e.lvl.regadera];
      let j = 0;
      const H = (L) => {
        L && G(L);
      };
      if (n === "regadera" && s.k === "water")
        return (
          (e.water = $),
          Q.sfx("llenar"),
          ta("water", r, m, 10),
          U(r, m - 8, `Agua ${$}/${$}`, "#bfe6ff")
        );
      if (n === "azada") {
        let L = 0;
        for (const [N, ea] of mt(a, o, t)) {
          const ua = Z(N, ea);
          ua.k === "grass" && e.scene === "farm" && fr(N, ea)
            ? ((e.map[ea][N] = { k: "soil", wet: e.weather === "lluvia" }),
              L++,
              ta("dirt", N * u + 8, ea * u + 10, 5))
            : ua.k === "soil" && ua.crop && ua.crop.dead && ((ua.crop = null), L++);
        }
        L
          ? ((j = 1 + t), R("tilled", L), Q.sfx("azada"))
          : (Q.sfx("tierra"),
            H(
              s.k === "grass"
                ? "Ara dentro del campo cercado."
                : s.k === "weed"
                  ? "Primero arranca la maleza con la Mano."
                  : s.k === "rock"
                    ? "Usa el Martillo para la roca."
                    : "",
            ));
      } else if (n === "regadera") {
        if (e.water <= 0)
          return (Q.sfx("error"), H("La regadera está vacía. Rellénala en el estanque o el río."));
        let L = 0;
        for (const [N, ea] of mt(a, o, t)) {
          const ua = Z(N, ea);
          ua.k === "soil" &&
            e.water > 0 &&
            (e.water--,
            ua.wet || R("watered"),
            (ua.wet = !0),
            L++,
            ta("water", N * u + 8, ea * u + 10, 4));
        }
        L ? ((j = t), Q.sfx("agua")) : (Q.sfx("agua"), ta("water", r, m, 4));
      } else if (n === "martillo")
        if (s.k === "rock" && e.scene === "mine")
          (Gs(a, o, s),
            (j = [0, 4, 3, 2, 1][e.lvl.martillo]),
            Q.sfx("roca"),
            ta("rock", r, m, 14),
            (mo = 0.18));
        else if (s.k === "rock") {
          ((Ya[o][a] = { k: Ze(), g: s.g }),
            (j = [0, 4, 3, 2, 1][e.lvl.martillo]),
            Math.random() < 0.015 && Ke("roca", "Dentro de la roca había una baya de poder."),
            R("rocks"),
            Q.sfx("roca"),
            ta("rock", r, m, 14),
            (mo = 0.18));
          const L = Fe();
          L &&
            (e.ores[L]++,
            R(L),
            Q.sfx("mision"),
            ta("spark", r, m - 6, 10),
            U(r, m - 12, `¡${ye[L].n}!`, L === "oro" ? "#ffe27a" : "#ffffff"));
        } else
          s.k === "soil" && !s.crop
            ? ((Ya[o][a] = { k: Ze() }), (j = 1), Q.sfx("martillo"), ta("dirt", r, m))
            : Q.sfx("martillo");
      else if (n === "semillas") {
        const L = e.sel;
        if (!e.seeds[L])
          return (
            Q.sfx("error"),
            H("No tienes esas semillas. Abre la Bolsa o visita a Doña Rosa.")
          );
        if (!Po(La[L], e.season))
          return (Q.sfx("error"), H(`${La[L].n} solo crece en ${hr(La[L])}.`));
        let N = 0;
        for (let ea = o - 1; ea <= o + 1; ea++)
          for (let ua = a - 1; ua <= a + 1; ua++) {
            const X = Z(ua, ea);
            X.k === "soil" &&
              !X.crop &&
              ((X.crop = { type: L, age: 0 }), N++, ta("seed", ua * u + 8, ea * u + 10, 3));
          }
        if (!N) return (Q.sfx("error"), H("Necesitas tierra arada para sembrar."));
        (e.seeds[L]--,
          (j = 1),
          R("planted"),
          Q.sfx("sembrar"),
          U(r, m - 8, `Sembraste ${N} ${La[L].n.toLowerCase()}`));
      } else if (n === "mano") {
        if (s.k === "weed")
          ((Ya[o][a] = { k: Ze() }), (j = 1), R("weeds"), Q.sfx("arrancar"), ta("weed", r, m, 10));
        else if (s.k === "soil" && s.crop) {
          const L = s.crop,
            N = La[L.type];
          L.dead
            ? ((s.crop = null), Q.sfx("arrancar"), ta("weed", r, m))
            : N.kind === "grass"
              ? G("El pasto se corta con la hoz y va directo al silo.")
              : L.age >= N.days
                ? (Pe(L.type),
                  N.regrow ? (L.age = N.days - N.regrow) : (s.crop = null),
                  R("harvested"),
                  Q.sfx("cosecha"),
                  ta("spark", r, m - 6, 12),
                  U(r, m - 10, `+1 ${N.n}`))
                : G(`${N.n}: faltan ${N.days - L.age} días${s.wet ? "" : ". ¡Riégalo hoy!"}`);
        }
      } else if (n === "hoz") {
        let L = 0,
          N = 0;
        for (const [ea, ua] of mt(a, o, t)) {
          const X = Z(ea, ua);
          X.k === "weed"
            ? ((Ya[ua][ea] = { k: Ze() }), L++, R("weeds"), ta("weed", ea * u + 8, ua * u + 10, 6))
            : X.k === "soil" &&
                X.crop &&
                La[X.crop.type].kind === "grass" &&
                X.crop.age >= La[X.crop.type].days
              ? ((X.crop.age = La[X.crop.type].days - La[X.crop.type].regrow),
                N++,
                ta("weed", ea * u + 8, ua * u + 10, 6))
              : X.k === "soil" && X.crop && X.crop.dead && ((X.crop = null), L++);
        }
        L || N
          ? ((j = t),
            Q.sfx("arrancar"),
            N &&
              ((e.fodder += N),
              R("fodderCut", N),
              U(r, m - 10, `+${N} forraje al silo`, "#d8f2a8")))
          : Q.sfx("arrancar");
      } else
        n === "hacha"
          ? s.k === "branch"
            ? ((Ya[o][a] = { k: Ze() }),
              (e.wood += 1),
              (j = 2),
              Q.sfx("martillo"),
              ta("dirt", r, m, 8),
              U(r, m - 10, "+1 madera"))
            : s.k === "stump"
              ? ((s.hp = (s.hp ?? [0, 3, 2, 1, 1][e.lvl.hacha]) - 1),
                (j = [0, 4, 3, 2, 1][e.lvl.hacha]),
                Q.sfx("martillo"),
                ta("dirt", r, m, 10),
                (mo = 0.12),
                s.hp <= 0 &&
                  ((Ya[o][a] = { k: Ze() }),
                  (e.wood += 6),
                  R("stumps"),
                  U(r, m - 10, "+6 madera"),
                  Q.sfx("roca")))
              : Q.sfx("martillo")
          : n === "cepillo"
            ? (Q.sfx("blip"), H("Ponte frente a un animal o a tu caballo para cepillarlo."))
            : n === "cana"
              ? (Q.sfx("blip"), H("Lanza la caña frente al agua: el estanque o el río."))
              : (n === "ordenadora" || n === "tijeras") &&
                (Q.sfx("blip"),
                H(
                  n === "ordenadora"
                    ? "Ponte frente a una vaca para ordeñarla."
                    : "Ponte frente a una oveja para esquilarla.",
                ));
      (j && (j = Ba.cost(n, j)),
        j && e.st < 30 && (e.fat = Math.min(100, e.fat + j * 1.5)),
        e.fat >= 100 &&
          !bo &&
          ((bo = !0),
          setTimeout(() => {
            ((bo = !1), A("cansancio"));
          }, 500)),
        j &&
          ((e.st = Math.max(0, e.st - j)),
          e.st <= 0 && !bo
            ? ((bo = !0),
              setTimeout(() => {
                ((bo = !1), A("cansancio"));
              }, 500))
            : e.st < 20 && e.st + j >= 20 && G("Estás muy cansado. Come algo o ve a descansar.")),
        Te() || Ws(a, o),
        i(),
        Le());
    },
    vn = function () {
      if (Wa || Oa) return;
      let a = e.tool;
      do a = (a - 1 + pe.length) % pe.length;
      while (!e.own.includes(pe[a].id));
      ((e.tool = a), Q.sfx("blip"), $t());
    },
    xt = function () {
      if (Wa || Oa) return;
      if (C.hold) {
        hs();
        return;
      }
      let a = e.tool;
      do a = (a + 1) % pe.length;
      while (!e.own.includes(pe[a].id));
      ((e.tool = a), Q.sfx("blip"), $t());
    },
    Yo = function (a, o) {
      return En[Z(Math.floor(a / u), Math.floor(o / u)).k];
    },
    $o = function (a, o) {
      return !Yo(a - 5, o - 2) && !Yo(a + 5, o - 2) && !Yo(a - 5, o + 5) && !Yo(a + 5, o + 5);
    },
    Os = function (a) {
      if (Xa)
        ((Xa.t += a),
          Xa.state === "wait" && Xa.t >= Xa.bite
            ? ((Xa.state = "bite"), Q.sfx("huevo"), ta("water", Xa.x * u + 8, Xa.y * u + 8, 5))
            : Xa.state === "bite" &&
              Xa.t >= Xa.bite + 0.8 &&
              ((Xa = null),
              Q.sfx("error"),
              G("¡Se escapó! Tira apenas veas el signo de exclamación.")));
      else if (he) xs(a);
      else if (Ha)
        ((Ha.t += a),
          !Ha.done &&
            Ha.t >= Ha.dur * 0.5 &&
            ((Ha.done = !0), Ds(Ha.x, Ha.y, Ha.tool, Ha.lvl || 1)),
          Ha.t >= Ha.dur && (Ha = null));
      else {
        let o = 0,
          n = 0;
        if ((ne.left && o--, ne.right && o++, ne.up && n--, ne.down && n++, o || n)) {
          C.dir = o ? (o < 0 ? "left" : "right") : n < 0 ? "up" : "down";
          const t = 60 * a * (C.ride ? 1.9 : 1) * (e.fat >= 50 ? 0.75 : 1),
            s = Math.hypot(o, n),
            r = (o / s) * t,
            m = (n / s) * t,
            $ = C.x,
            j = C.y;
          if (
            ($o(C.x + r, C.y) && (C.x += r),
            $o(C.x, C.y + m) && (C.y += m),
            (C.walk += a * 8),
            (zt -= a),
            zt <= 0)
          ) {
            ((zt = 0.27), Q.sfx("paso"));
            const L = Z(Math.floor(C.x / u), Math.floor(C.y / u)).k;
            (L === "path" || L === "soil") && ta("dust", C.x, C.y + 5, 2);
          }
          const H = Math.abs(C.x - $) + Math.abs(C.y - j) > 0.01;
          if (e.scene === "in" && Math.floor(C.y / u) >= no(e.inside).h - 1) {
            Ps();
            return;
          }
          if (!Te() && !H && C.dir === "up") {
            const L = so();
            Z(L.x, L.y).b === "casa" && L.x === 4 && ((Xo += a), Xo > 0.2 && ((Xo = 0), _()));
          } else Xo = 0;
          if (!Te()) {
            const L = Z(Math.floor(C.x / u), Math.floor(C.y / u));
            if (L.k === "exit") {
              gt(L.to, L.tx, L.ty);
              return;
            }
            if (L.k === "ladder") {
              qs();
              return;
            }
            if (L.k === "up" && H) {
              gt("hill", 9, 5);
              return;
            }
          }
          if (zo() && Math.floor(C.y / u) >= 7) {
            K();
            return;
          }
          if (
            zo() &&
            C.dir === "down" &&
            !H &&
            Math.floor(C.x / u) === 4 &&
            Math.floor(C.y / u) === 6
          ) {
            K();
            return;
          }
        } else C.walk = 0;
      }
      for (cs(), Gt += a; Gt >= 1.2;)
        if (
          ((Gt -= 1.2),
          (e.min += 5),
          e.min % 60 === 0 && e.min >= 1200 && (e.fat = Math.min(100, e.fat + 3)),
          e.min === 1320 && G("Ya es tarde. Ve a dormir pronto."),
          e.min >= 1560)
        ) {
          A("tarde");
          return;
        }
    },
    Hs = function (a) {
      if ((se.update(a), Ls(a), se.out()))
        for (const t of e.animals) {
          ((t.t -= a),
            t.t <= 0 &&
              ((t.t = 2 + Math.random() * 4),
              (t.tx = (Math.random() * 2 - 1) * 24),
              (t.ty = (Math.random() * 2 - 1) * 14)));
          const s = Math.sign(t.tx) * Math.min(Math.abs(t.tx), 8 * a),
            r = Math.sign(t.ty) * Math.min(Math.abs(t.ty), 8 * a);
          ((t.tx -= s),
            (t.ty -= r),
            s && (t.face = s < 0 ? "left" : "right"),
            (t.walk = (t.walk || 0) + (s || r ? a * 4 : 0)));
          const m = t.x + s,
            $ = t.y + r;
          m > 19.6 * u &&
            m < 24.5 * u &&
            $ > 10.8 * u &&
            $ < 18.4 * u &&
            !(m > 22.2 * u && m < 24.2 * u && $ > 10.4 * u && $ < 12.2 * u) &&
            ((t.x = m), (t.y = $));
        }
      (fs(a), ws(a));
      for (const t of Eo)
        ((t.life += a),
          (t.vy += t.g * a),
          (t.x += t.vx * a),
          (t.y += t.vy * a),
          t.g > 50 && t.y > t.floor && ((t.y = t.floor), (t.vy *= -0.3), (t.vx *= 0.5)));
      Eo = Eo.filter((t) => t.life < t.max);
      for (const t of To) t.t += a;
      ((To = To.filter((t) => t.t < 1.4)), mo > 0 && (mo -= a));
      const o = e.min < 18 * 60,
        n = e.season < 2;
      if (!po.length)
        for (let t = 0; t < 16; t++)
          po.push({
            x: Math.random() * xe * u,
            y: 40 + Math.random() * (Ce * u - 60),
            p: Math.random() * 9,
            c: ["#ffffff", "#ffd25a", "#ff9ac0", "#9ac8ff"][t % 4],
          });
      for (const t of po)
        ((t.p += a),
          (t.x += Math.cos(t.p * 0.7) * 14 * a + 4 * a),
          (t.y += Math.sin(t.p * 1.3) * 10 * a),
          t.x > xe * u && (t.x = 0));
      if (!Go.length)
        for (let t = 0; t < 3; t++)
          Go.push({
            x: Math.random() * xe * u,
            y: Math.random() * Ce * u,
            r: 40 + Math.random() * 30,
          });
      for (const t of Go)
        ((t.x += 5 * a), t.x - t.r > xe * u && ((t.x = -t.r), (t.y = Math.random() * Ce * u)));
      (Q.setNight(e.min >= 1140 || e.min < 360),
        Q.music(Oa ? "primavera" : Te() || e.scene === "mine" ? "casa" : rr[e.season]),
        Q.ambient(a, {
          rain: e.weather === "lluvia" && e.scene !== "mine",
          indoor: Te() || e.scene === "mine",
          birds: o && e.min < 900 && n && e.weather === "sol",
          crickets: !o && e.season < 3,
        }));
    },
    Bs = function () {
      const a = e.season;
      Ut = {
        g: br[a].map(Ie),
        p: pr[a].map(Ie),
        sd: gr.map(Ie),
        sw: yr.map(Ie),
        f: Vt[a].map(Ie),
        sand: (a === 3 ? kr : vr).map(Ie),
        s: a,
      };
    },
    De = function (a, o, n) {
      const t = Math.floor(a),
        s = Math.floor(o),
        r = a - t,
        m = o - s,
        $ = r * r * (3 - 2 * r),
        j = m * m * (3 - 2 * m),
        H = Ea(t, s, n),
        L = Ea(t + 1, s, n),
        N = Ea(t, s + 1, n),
        ea = Ea(t + 1, s + 1, n);
      return H + (L - H) * $ + (N - H) * j + (H - L - N + ea) * $ * j;
    },
    Se = function (a, o) {
      const n = Math.floor(a / u),
        t = Math.floor(o / u);
      if (n < 0 || t < 0 || n >= de || t >= re) return e.scene === "mine" ? 8 : 5;
      const s = Ya[t][n];
      if (s.g === "stone") return 6;
      if (s.g === "cave") return 7;
      if (s.g === "sand") return 9;
      switch (s.k) {
        case "sand":
          return 9;
        case "cave":
        case "ladder":
        case "up":
          return 7;
        case "cwall":
          return 8;
        case "bridge":
          return 4;
        case "path":
          return 1;
        case "soil":
          return s.wet ? 3 : 2;
        case "water":
          return 4;
        case "tree":
          return 5;
        case "stone":
          return 6;
        default:
          return 0;
      }
    },
    ge = function (a, o) {
      const n = Se(a, o),
        t = (De(a / 6, o / 6, 11) - 0.5) * 6,
        s = (De(a / 6, o / 6, 23) - 0.5) * 6,
        r = Se(a + t, o + s);
      return n === 2 || n === 3 || r === 2 || r === 3 || n === 6 || r === 6
        ? Se(a + t * 0.22, o + s * 0.22)
        : r;
    },
    Is = function (a, o) {
      const n = a / u,
        t = o / u;
      if (!ka || n < ka.x0 / u - 1 || n > ka.x1 / u + 1 || t < ka.y0 / u - 1 || t > ka.y1 / u + 1)
        return 9;
      let s = 9;
      for (const [r, m, $] of xr) $ < s && ge(a + r, o + m) === 4 && (s = $);
      return s;
    },
    Ns = function (a, o) {
      const n = ge(a, o),
        t = Ea(a, o, 7),
        s = Ut;
      if (n === 0) {
        const $ = Is(a, o);
        if ($ < 4) {
          const N = $ === 1 ? 1 : $ === 2 ? 2 : t > 0.5 ? 3 : -1;
          if (N >= 0) return s.sand[t > 0.9 ? Math.min(4, N + 1) : N];
        }
        const j = De(a / 30, o / 30, 3) * 0.55 + De(a / 7, o / 7, 4) * 0.45;
        let H = j < 0.38 ? 1 : j < 0.6 ? 2 : 3;
        (t > 0.93 ? (H = Math.min(4, H + 1)) : t < 0.06 && (H = Math.max(0, H - 1)),
          (a * 3 + o * 7) % 13 === 0 && Ea(a >> 1, o >> 2, 9) > 0.55 && (H = Math.max(0, H - 1)));
        const L = ge(a, o + 1);
        return ((L === 1 || L === 2 || L === 3) && (H = Math.min(4, H + 1)), s.g[H]);
      }
      if (n === 1) {
        const $ = De(a / 5, o / 5, 5);
        let j = $ < 0.3 ? 1 : $ > 0.72 ? 3 : 2;
        const H = o % u;
        return (
          (H === 5 || H === 11) && Ea(a >> 2, o, 3) > 0.25
            ? (j = 1)
            : (H === 6 || H === 12) && Ea(a >> 2, o, 3) > 0.4 && (j = 3),
          t > 0.975 ? (j = 4) : t < 0.02 && (j = 0),
          ge(a, o - 1) !== 1 ? (j = 0) : ge(a, o - 2) !== 1 && (j = Math.max(0, j - 1)),
          ge(a, o + 1) !== 1 && (j = Math.min(4, j + 1)),
          s.p[j]
        );
      }
      if (n === 2 || n === 3) {
        const $ = n === 3 ? s.sw : s.sd,
          j = o % 4;
        let H = [3, 2, 1, 0][j];
        t > 0.9 ? (H = Math.min(4, H + 1)) : t < 0.08 && (H = Math.max(0, H - 1));
        const L = ge(a, o - 1);
        if (L !== 2 && L !== 3) H = 0;
        else {
          const N = ge(a, o + 1);
          if (N !== 2 && N !== 3) H = 4;
          else {
            const ea = ge(a - 1, o);
            if (ea !== 2 && ea !== 3) H = 3;
            else {
              const ua = ge(a + 1, o);
              ua !== 2 && ua !== 3 && (H = 1);
            }
          }
        }
        return (n === 3 && t > 0.985 && (H = 4), $[H]);
      }
      if (n === 4) return [40, 110, 190];
      if (n === 7) {
        const $ = De(a / 5, o / 5, 12);
        let j = $ < 0.35 ? 0 : $ < 0.7 ? 1 : 2;
        return (
          t > 0.96 && (j = 3),
          (Se(a, o - 1) === 8 || Se(a, o - 2) === 8) && (j = 0),
          [
            [52, 44, 50],
            [66, 56, 62],
            [80, 70, 74],
            [104, 92, 96],
          ][j]
        );
      }
      if (n === 8) {
        const $ = De(a / 4, o / 4, 13),
          j = Se(a, o + 1) !== 8,
          H = Se(a, o + 2) !== 8;
        let L = $ < 0.4 ? 0 : 1;
        return (
          H && (L = 2),
          j && (L = 3),
          [
            [30, 24, 30],
            [40, 32, 40],
            [74, 66, 72],
            [96, 88, 92],
          ][L]
        );
      }
      if (n === 9) {
        const $ = De(a / 6, o / 6, 14);
        let j = $ < 0.35 ? 1 : $ < 0.7 ? 2 : 3;
        return (
          t > 0.97 ? (j = 4) : t < 0.03 && (j = 0),
          (Se(a, o + 1) === 4 || Se(a, o + 2) === 4) && (j = 1),
          (s.s === 3
            ? [
                [150, 156, 166],
                [196, 200, 206],
                [214, 218, 224],
                [228, 232, 236],
                [244, 246, 248],
              ]
            : [
                [176, 150, 104],
                [214, 190, 140],
                [232, 210, 160],
                [242, 224, 180],
                [252, 240, 210],
              ])[j]
        );
      }
      if (n === 6) {
        const $ = Math.floor(o / 6),
          j = ($ % 2) * 4,
          H = (a + j) % 8,
          L = o % 6,
          N = Ea(Math.floor((a + j) / 8), $, 33),
          ea =
            s.s === 3
              ? [
                  [150, 156, 166],
                  [182, 188, 198],
                  [206, 212, 222],
                  [230, 234, 240],
                ]
              : [
                  [120, 112, 104],
                  [168, 158, 146],
                  [194, 184, 170],
                  [218, 208, 192],
                ];
        for (const [X, wa] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
          [2, 0],
          [-2, 0],
          [0, 2],
          [0, -2],
        ])
          if (Se(a + X, o + wa) === 4) return ea[3];
        if (H === 7 || L === 5) return ea[0];
        let ua = N < 0.3 ? 1 : N < 0.8 ? 2 : 3;
        return (
          (H === 0 || L === 0) && (ua = Math.min(3, ua + 1)),
          (H === 6 || L === 4) && (ua = Math.max(1, ua - 1)),
          t > 0.97 && (ua = 1),
          ea[ua]
        );
      }
      const r = De(a / 6, o / 6, 8);
      let m = r < 0.4 ? 0 : r < 0.7 ? 1 : 2;
      return (t > 0.95 && (m = 3), s.f[m]);
    },
    Fs = function (a, o) {
      const n = Ya[o][a],
        t = a * u,
        s = o * u,
        r = e.season,
        m = ($, j, H, L, N) => {
          ((uo.fillStyle = N), uo.fillRect(t + $, s + j, H, L));
        };
      if (n.k === "grass" && r < 3) {
        if (Ea(a, o, 51) > 0.82) {
          const $ = 3 + ((Ea(a, o, 52) * 9) | 0),
            j = 3 + ((Ea(a, o, 53) * 9) | 0),
            H = ["#ffffff", "#ffe066", "#ff9ac0", "#b8a0ff"][(Ea(a, o, 54) * 4) | 0];
          for (const [L, N] of [
            [0, 0],
            [3, 2],
            [-2, 3],
          ])
            Ea(a + L, o + N, 55) < 0.3 ||
              (m($ + L, j + N, 1, 1, H),
              m($ + L - 1, j + N + 1, 3, 1, H),
              m($ + L, j + N + 2, 1, 1, H),
              m($ + L, j + N + 1, 1, 1, "#f3a43a"),
              m($ + L, j + N + 3, 1, 1, "#2f6a2c"));
        }
        if (Ea(a, o, 56) > 0.86) {
          const $ = 2 + ((Ea(a, o, 57) * 10) | 0),
            j = 2 + ((Ea(a, o, 58) * 10) | 0);
          (m($, j, 2, 2, "#3c7f34"),
            m($ + 2, j + 1, 2, 2, "#3c7f34"),
            m($ + 1, j + 2, 2, 2, "#468e3a"),
            m($, j, 1, 1, "#72bd54"));
        }
        if (r === 2 && Ea(a, o, 59) > 0.6)
          for (let $ = 0; $ < 3; $++)
            m(
              (Ea(a, $, 60) * 14) | 0,
              (Ea($, o, 61) * 14) | 0,
              2,
              1,
              ["#c8501e", "#e8892e", "#a8401a"][$],
            );
      }
      if (n.k === "path" && Ea(a, o, 62) > 0.55) {
        const $ = 2 + ((Ea(a, o, 63) * 11) | 0),
          j = 2 + ((Ea(a, o, 64) * 10) | 0);
        (m($, j, 3, 2, "#b4aca0"), m($, j, 2, 1, "#e0dad0"), m($, j + 2, 3, 1, "#7e5e3a"));
      }
      if (n.k === "tree")
        for (let $ = 0; $ < 3; $++)
          m(
            (Ea(a, $, 65) * 14) | 0,
            (Ea($, o, 66) * 14) | 0,
            2,
            1,
            r === 3 ? "#e8eef4" : r === 2 ? "#c8601e" : "#4a7a3a",
          );
    },
    kn = function (a, o, n, t) {
      ((a = Math.max(0, a)), (o = Math.max(0, o)), (n = Math.min(de, n)), (t = Math.min(re, t)));
      const s = (n - a) * u,
        r = (t - o) * u;
      if (s <= 0 || r <= 0) return;
      const m = uo.createImageData(s, r),
        $ = m.data;
      for (let j = 0; j < r; j++)
        for (let H = 0; H < s; H++) {
          const L = Ns(a * u + H, o * u + j),
            N = (j * s + H) * 4;
          (($[N] = L[0]), ($[N + 1] = L[1]), ($[N + 2] = L[2]), ($[N + 3] = 255));
        }
      uo.putImageData(m, a * u, o * u);
      for (let j = o; j < t; j++) for (let H = a; H < n; H++) Fs(H, j);
    },
    Ws = function (a, o) {
      Ut && (kn(a - 1, o - 1, a + 2, o + 2), wt());
    },
    Vs = function () {
      let a = 1e9,
        o = 1e9,
        n = -1,
        t = -1;
      for (let N = 0; N < re; N++)
        for (let ea = 0; ea < de; ea++)
          (Ya[N][ea].k === "water" || Ya[N][ea].k === "bridge") &&
            ((a = Math.min(a, ea)),
            (o = Math.min(o, N)),
            (n = Math.max(n, ea)),
            (t = Math.max(t, N)));
      if (n < 0) {
        ka = null;
        return;
      }
      ((a = (a - 1) * u), (o = (o - 1) * u), (n = (n + 2) * u), (t = (t + 2) * u));
      const s = n - a,
        r = t - o,
        m = new Float32Array(s * r).fill(99),
        $ = [];
      for (let N = 0; N < r; N++)
        for (let ea = 0; ea < s; ea++) ge(a + ea, o + N) !== 4 && (m[N * s + ea] = 0);
      for (let N = 0; N < r; N++)
        for (let ea = 0; ea < s; ea++) {
          const ua = N * s + ea;
          if (!m[ua]) continue;
          let X = m[ua];
          (ea && (X = Math.min(X, m[ua - 1] + 1)),
            N && (X = Math.min(X, m[ua - s] + 1)),
            ea && N && (X = Math.min(X, m[ua - s - 1] + 1.4)),
            N && ea < s - 1 && (X = Math.min(X, m[ua - s + 1] + 1.4)),
            (m[ua] = X));
        }
      for (let N = r - 1; N >= 0; N--)
        for (let ea = s - 1; ea >= 0; ea--) {
          const ua = N * s + ea;
          if (!m[ua]) continue;
          let X = m[ua];
          (ea < s - 1 && (X = Math.min(X, m[ua + 1] + 1)),
            N < r - 1 && (X = Math.min(X, m[ua + s] + 1)),
            ea < s - 1 && N < r - 1 && (X = Math.min(X, m[ua + s + 1] + 1.4)),
            N < r - 1 && ea && (X = Math.min(X, m[ua + s - 1] + 1.4)),
            (m[ua] = X));
        }
      for (let N = 0; N < r; N++)
        for (let ea = 0; ea < s; ea++) {
          const ua = N * s + ea;
          m[ua] && $.push(ea, N, m[ua]);
        }
      const j = V.cnv(s, r),
        H = j.getContext("2d"),
        L = [];
      for (let N = 0; N < $.length; N += 3)
        $[N + 2] > 4 &&
          !(Ya[Math.floor((o + $[N + 1]) / u)][Math.floor((a + $[N]) / u)] || {}).hot &&
          Ea($[N] >> 3, $[N + 1] >> 3, 70) > 0.9 &&
          L.length < 5 &&
          !L.some((ea) => Math.abs(ea.x - $[N]) < 12 && Math.abs(ea.y - $[N + 1]) < 10) &&
          L.push({ x: $[N], y: $[N + 1], f: L.length % 2 === 0 });
      ka = {
        x0: a,
        y0: o,
        x1: n,
        y1: t,
        w: s,
        h: r,
        px: $,
        c: j,
        wctx: H,
        img: H.createImageData(s, r),
        pads: L,
        rip: [],
      };
    },
    wt = function () {
      if (((Oo = []), (Ho = []), !!V.blades[e.season]))
        for (let a = 1; a < re - 1; a++)
          for (let o = 1; o < de - 1; o++) {
            const n = Ya[a][o].k;
            if (
              (n === "path" &&
                Ea(o, a, 80) > 0.72 &&
                Ho.push({
                  x: o * u + 3 + ((Ea(o, a, 81) * 6) | 0),
                  y: a * u + 5 + ((Ea(o, a, 82) * 5) | 0),
                  w: 6 + ((Ea(o, a, 83) * 5) | 0),
                }),
              n === "grass")
            ) {
              for (let t = 0; t < 3; t++)
                if (Ea(o, a, 40 + t) > 0.42) {
                  const s = o * u + ((Ea(o, a, 43 + t) * 11) | 0),
                    r = a * u + 3 + ((Ea(o, a, 46 + t) * 11) | 0);
                  ge(s + 3, r + 6) === 0 && Oo.push({ x: s, y: r, v: (Ea(o, a, 49 + t) * 3) | 0 });
                }
            }
          }
    },
    Us = function () {
      (Bs(), Vs(), vo.clear(), uo.clearRect(0, 0, Ko.width, Ko.height), (qo = e.season), wt());
    },
    _s = function () {
      const a = (r, m, $, j, H) => {
        ((ho.fillStyle = H), ho.fillRect(r, m, $, j));
      };
      (a(0, 0, Ao * u, co * u, "#4a2c16"), a(u, 2 * u, 8 * u, 5 * u, "#c58c52"));
      for (let r = 2 * u; r < 7 * u; r += 4) {
        a(u, r + 3, 8 * u, 1, "#a06a38");
        for (let m = u + ((r / 4) % 3) * 9; m < 9 * u; m += 26) a(m, r, 1, 3, "#a87240");
      }
      a(u, 0, 8 * u, 2 * u, "#f2deb2");
      for (let r = u + 2; r < 9 * u; r += 6) a(r, 0, 2, 2 * u, "#e6cc98");
      (a(u, 0, 8 * u, 3, "#6b4224"),
        a(u, 2 * u - 7, 8 * u, 7, "#a06a38"),
        a(u, 2 * u - 7, 8 * u, 1, "#c48a52"),
        a(u, 2 * u, 8 * u, 2, "#00000030"),
        a(0, 0, u, co * u, "#4a2c16"),
        a(9 * u, 0, u, co * u, "#4a2c16"),
        a(u - 1, 0, 1, 7 * u, "#6b4224"),
        a(9 * u, 0, 1, 7 * u, "#6b4224"),
        a(0, 7 * u, Ao * u, u, "#4a2c16"),
        a(u, 7 * u, 8 * u, 1, "#6b4224"),
        a(4 * u, 7 * u, u, u, "#2a1a0c"),
        a(4 * u + 1, 6 * u + 10, u - 2, 6, "#7a8a3a"),
        a(4 * u + 2, 6 * u + 11, u - 4, 4, "#8a9a4a"));
      for (const r of [1, 6])
        (a(r * u + 1, 4, 14, 14, "#6b4224"),
          a(r * u + 3, 6, 10, 10, "#9fd8f2"),
          a(r * u + 7, 6, 2, 10, "#6b4224"),
          a(r * u + 3, 10, 10, 2, "#6b4224"),
          a(r * u, 18, 16, 3, "#8a5a32"));
      (a(4 * u + 3, 5, 10, 13, "#fffaf0"), a(4 * u + 3, 5, 10, 3, "#d8453a"));
      for (let r = 0; r < 3; r++) a(4 * u + 4, 10 + r * 3, 8, 1, "#c8b8a0");
      (a(4 * u - 4, 5 * u - 2, 2 * u + 8, 2 * u + 2, "#b8443a"),
        a(4 * u - 2, 5 * u, 2 * u + 4, 2 * u - 2, "#d4604a"));
      for (let r = 0; r < 4; r++) a(4 * u + 2 + r * 7, 5 * u + 6, 3, 3, "#f2c060");
      (a(4 * u - 2, 5 * u, 2 * u + 4, 1, "#f2c060"),
        a(4 * u - 2, 7 * u - 3, 2 * u + 4, 1, "#f2c060"));
      const o = V.outline(
        V.paint(30, 30, (r) => {
          (r(0, 0, 30, 30, "#8a5a32"),
            r(0, 0, 30, 4, "#6b4224"),
            r(2, 4, 26, 8, "#fffaf0"),
            r(3, 5, 24, 1, "#ffffff"),
            r(2, 12, 26, 16, "#d8453a"));
          for (let m = 12; m < 28; m += 4)
            for (let $ = 2 + (m % 8 ? 0 : 4); $ < 28; $ += 8) r($, m, 4, 4, "#f2deb2");
          r(2, 12, 26, 1, "#a32e26");
        }),
      );
      ho.drawImage(o, u, 2 * u + 1);
      const n = V.outline(
        V.paint(14, 15, (r) => {
          (r(0, 3, 14, 12, "#8a5a32"),
            r(1, 4, 9, 8, "#3a3a42"),
            r(11, 5, 2, 2, "#ffd25a"),
            r(11, 9, 2, 2, "#c8b8a0"),
            r(1, 13, 12, 1, "#6b4224"),
            r(4, 0, 1, 3, "#55575d"),
            r(9, 0, 1, 3, "#55575d"));
        }),
      );
      ho.drawImage(n, 7 * u, 2 * u - 2);
      const t = V.outline(
        V.paint(14, 20, (r) => {
          (r(0, 0, 14, 20, "#6b4224"), r(1, 1, 12, 18, "#4a2c16"));
          for (const m of [1, 7, 13])
            (r(1, m + 5, 12, 1, "#8a5a32"),
              ["#d8453a", "#3c66b8", "#4caf3c", "#f3cc3a", "#8a4fa0", "#ef8a2a"].forEach(($, j) =>
                r(2 + j * 2, m + (j % 2), 2, 5 - (j % 2), $),
              ));
        }),
      );
      ho.drawImage(t, 8 * u, 2 * u - 8);
      const s = V.outline(
        V.paint(30, 16, (r) => {
          (r(0, 2, 30, 6, "#a06a38"),
            r(0, 2, 30, 1, "#c48a52"),
            r(2, 8, 3, 8, "#6b4224"),
            r(25, 8, 3, 8, "#6b4224"),
            r(6, 0, 4, 3, "#4f93d6"),
            r(7, -1, 1, 1, "#ff8ab8"),
            r(22, -2, 5, 4, "#ffe7a0"),
            r(24, 2, 1, 1, "#6b4224"));
        }),
      );
      ho.drawImage(s, 4 * u - 1, 4 * u - 2);
    },
    oe = function (a, o, n) {
      ((q.fillStyle = "rgba(26,20,48,.26)"),
        q.fillRect(Math.round(a - n / 2) + 1, Math.round(o) - 1, n - 2, 1),
        q.fillRect(Math.round(a - n / 2), Math.round(o), n, 2),
        q.fillRect(Math.round(a - n / 2) + 1, Math.round(o) + 2, n - 2, 1));
    },
    Ys = function (a, o, n, t, s) {
      const r = (m, $) => m > a && m < a + n && $ - 10 > o && $ < s;
      if (r(C.x, C.y) || (e.dog && e.scene === "farm" && r(e.dog.x, e.dog.y))) return !0;
      for (const m of Be) if (m.vis && m.scene === e.scene && r(m.x, m.y)) return !0;
      return !1;
    },
    Ga = function (a, o, n) {
      q.drawImage(a, Math.round(o), Math.round(n));
    },
    jo = function (a, o, n, t, s) {
      if (Math.abs(s) < 0.015) return Ga(a, o, n);
      (q.save(),
        q.transform(1, 0, s, 1, -s * t, 0),
        q.drawImage(a, Math.round(o), Math.round(n)),
        q.restore());
    },
    xn = function (a) {
      return (
        (e.weather === "lluvia" ? 0.9 : 0.5) +
        0.3 * Math.sin(a * 0.37) +
        0.22 * Math.sin(a * 1.13 + 1)
      );
    },
    Mt = function (a, o) {
      if (Oa || Te()) return 0;
      const n = a - C.x,
        t = o - C.y;
      return Math.abs(n) < 11 && Math.abs(t) < 9
        ? (n > 0 ? -0.28 : 0.28) * (1 - Math.abs(n) / 11)
        : 0;
    },
    Ks = function () {
      if (Te() || e.scene === "mine" || e.weather !== "sol") return null;
      const a = e.min / 60;
      if (a < 6.4 || a > 18.6) return null;
      const o = (a - 12.4) / 6.2;
      return {
        kx: -o * 1.15,
        sy: -(0.36 + Math.abs(o) * 0.6),
        a: Math.min(1, (1 - Math.abs(o)) * 3.2) * (e.season === 3 ? 0.2 : 0.3),
      };
    },
    St = function (a) {
      const o = C.walk ? Math.floor(C.walk) % 4 : 0,
        n = lr[C.dir][o],
        t = C.x - 9,
        s = C.y + 8 - n.height,
        r = performance.now(),
        m = Ha && Ha.t > Ha.dur * 0.5 ? 1 : 0;
      a.push({
        y: C.y + 5,
        sh: [n, t, s + m, C.y + 7],
        f: () => {
          oe(C.x, C.y + 6, C.ride ? 20 : 10);
          let $ = null;
          if (Ha) {
            const j = Ha.t / Ha.dur,
              H = V.TOOLART[Ha.tool],
              [L, N] = Ro[C.dir],
              ea = j < 0.5,
              ua = C.dir === "left" ? -1 : 1;
            let X, wa, Ta;
            (C.dir === "down"
              ? ((X = ea ? C.x + 6 : C.x + 2),
                (wa = ea ? C.y - 20 : C.y + 6),
                (Ta = ea ? -1.2 : 0.6))
              : C.dir === "up"
                ? ((X = ea ? C.x + 4 : C.x + 2), (wa = C.y - 22), (Ta = ea ? -0.4 : -2.4))
                : ((X = ea ? C.x - ua * 6 : C.x + ua * 12),
                  (wa = ea ? C.y - 20 : C.y),
                  (Ta = (ea ? -1.1 : 0.9) * ua)),
              Ha.tool === "regadera" &&
                ((X = C.x + L * 11), (wa = C.y + N * 6 - 4), (Ta = ea ? 0 : 0.5 * (L || 1))),
              (Ha.tool === "semillas" || Ha.tool === "mano") &&
                ((X = C.x + L * 10), (wa = C.y + N * 6 - 4), (Ta = 0)),
              ($ = () => {
                (q.save(),
                  q.translate(Math.round(X), Math.round(wa)),
                  q.rotate(Ta),
                  C.dir === "left" && q.scale(-1, 1),
                  q.drawImage(H, -Math.round(H.width / 2), -Math.round(H.height / 2)),
                  q.restore());
              }),
              C.dir === "up" && $());
          }
          if (C.ride) {
            const j =
              V.horse[
                C.dir === "left" ? "left" : C.dir === "right" ? "right" : e.horse.face || "right"
              ][C.walk ? Math.floor(C.walk) % 2 : 0];
            ((C.dir === "left" || C.dir === "right") && (e.horse.face = C.dir),
              Ga(j, C.x - 13, C.y - 17));
          }
          if ((Ga(n, t, s + m - (C.ride ? 10 : 0)), C.hold)) {
            const j = ut(C.hold);
            Ga(j, C.x - (j.width >> 1), s - j.height + 3 - (C.ride ? 10 : 0));
          }
          if (he && he.lvl > 1) {
            const j = 9 + he.lvl * 2,
              H = (r / 90) % 6.283;
            q.fillStyle = ["", "", "#bfe6ff", "#ffe27a", "#ff9a4a"][he.lvl];
            for (let L = 0; L < 6; L++) {
              const N = H + L * 1.047;
              q.fillRect(
                Math.round(C.x + Math.cos(N) * j),
                Math.round(C.y - 6 + Math.sin(N) * j * 0.5),
                2,
                2,
              );
            }
          }
          if (C.dir !== "up" && r % 3700 < 130) {
            const j = o % 2,
              H = Math.round(t),
              L = Math.round(s + m - (C.ride ? 10 : 0)) + 8 + j;
            ((q.fillStyle = He.farmer.skin),
              C.dir === "down"
                ? (q.fillRect(H + 7, L, 1, 2), q.fillRect(H + 11, L, 1, 2))
                : q.fillRect(H + (C.dir === "right" ? 11 : 6), L, 1, 2));
          }
          if (($ && C.dir !== "up" && $(), e.st < 25 && !Te())) {
            const j = Math.floor(r / 300) % 3;
            ((q.fillStyle = "#8fd0f5"),
              q.fillRect(Math.round(C.x + 6), Math.round(C.y - 16 + j), 1, 2));
          }
        },
      });
    },
    Qs = function (a, o, n, t) {
      if (!ka || e.scene === "mine") return;
      const s = $a.x - 8,
        r = $a.y - 8,
        m = $a.x + Ia.width / ca + 8,
        $ = $a.y + Ia.height / ca + 8;
      if (ka.x1 < s || ka.x0 > m || ka.y1 < r || ka.y0 > $) return;
      ((qe.width !== Ia.width || qe.height !== Ia.height) &&
        ((qe.width = Ia.width), (qe.height = Ia.height)),
        je.setTransform(1, 0, 0, 1, 0, 0),
        (je.globalCompositeOperation = "source-over"),
        je.clearRect(0, 0, qe.width, qe.height),
        (je.imageSmoothingEnabled = !1));
      let j = !1;
      const H = t / 1e3;
      for (const L of a) {
        if (!L.sh) continue;
        const [N, ea, ua, X] = L.sh,
          wa = Math.round(ea),
          Ta = Math.round(ua),
          ba = Math.round(X),
          Na = N.width;
        if (ba < ka.y0 - 4 || ba > ka.y1 || wa > ka.x1 || wa + Na < ka.x0) continue;
        let qa = !1;
        for (const ja of [0.25, 0.5, 0.75]) {
          for (const Ja of [3, 9, 18])
            if (ge(wa + Na * ja, ba + Ja) === 4) {
              qa = !0;
              break;
            }
          if (qa) break;
        }
        if (!qa) continue;
        j = !0;
        const za = Math.min(N.height, ba - Ta + 1);
        for (let ja = 0; ja < za; ja++) {
          const Ja = 2 * ba - (Ta + ja) + 1,
            ie = Math.round(Math.sin(H * 2.1 + Ja * 0.55) * (ja % 3 === 0 ? 1 : 0.6));
          je.drawImage(N, 0, ja, Na, 1, (wa + ie) * ca - o, Ja * ca - n, Na * ca, ca);
        }
      }
      j &&
        ((je.globalCompositeOperation = "destination-in"),
        je.drawImage(ka.c, ka.x0 * ca - o, ka.y0 * ca - n, ka.w * ca, ka.h * ca),
        (je.globalCompositeOperation = "source-atop"),
        (je.fillStyle = e.season === 3 ? "rgba(200,220,240,.5)" : "rgba(30,80,150,.38)"),
        je.fillRect(0, 0, qe.width, qe.height),
        (je.globalCompositeOperation = "source-over"),
        q.setTransform(1, 0, 0, 1, 0, 0),
        (q.globalAlpha = e.season === 3 ? 0.22 : 0.42),
        q.drawImage(qe, 0, 0),
        (q.globalAlpha = 1),
        q.setTransform(ca, 0, 0, ca, -o, -n));
    },
    Xs = function (a) {
      if (!ka) return;
      const o = a / 1e3,
        n = ka.img.data,
        t = ka.w,
        s = Ie(Mn()),
        r = e.weather === "sol",
        m = [96, 196, 214],
        $ = [50, 138, 204],
        j = [28, 86, 166],
        H = $a.x - 8,
        L = $a.y - 8,
        N = $a.x + Ia.width / ca + 8,
        ea = $a.y + Ia.height / ca + 8;
      if (ka.x1 < H || ka.x0 > N || ka.y1 < L || ka.y0 > ea) return;
      for (let X = 0; X < ka.px.length; X += 3) {
        const wa = ka.px[X],
          Ta = ka.px[X + 1],
          ba = ka.px[X + 2],
          Na = ka.x0 + wa,
          qa = ka.y0 + Ta;
        if (Na < H || Na > N || qa < L || qa > ea) continue;
        const za = Math.min(1, ba / 7);
        let ja = za < 0.5 ? we(m, $, za * 2) : we($, j, (za - 0.5) * 2);
        if (e.season === 3) {
          ((ja = we(ja, [196, 222, 240], 0.62)),
            ba < 1.7
              ? (ja = [240, 246, 252])
              : Ea(Na >> 1, qa >> 1, 77) > 0.9 && Ea(Na, qa, 78) > 0.4
                ? (ja = [150, 186, 212])
                : Ea(Na, qa, 79) > 0.97 && (ja = [255, 255, 255]));
          const ie = (Ta * t + wa) * 4;
          ((n[ie] = ja[0]), (n[ie + 1] = ja[1]), (n[ie + 2] = ja[2]), (n[ie + 3] = 255));
          continue;
        }
        if (ba < 1.7)
          ja =
            0.5 + 0.5 * Math.sin(o * 2.2 + Na * 0.3 + qa * 0.2) > 0.55
              ? [236, 248, 255]
              : we(ja, [196, 234, 250], 0.65);
        else {
          const ie =
            Math.sin(Na * 0.21 + qa * 1.3 + o * 1.8) * Math.sin(Na * 0.06 - o * 0.5 + qa * 0.27);
          (ie > 0.78
            ? (ja = we(ja, [196, 238, 255], 0.75))
            : ie < -0.82 && (ja = we(ja, [18, 66, 136], 0.45)),
            r && Ea(Na, qa, Math.floor(o * 3)) > 0.9965 && (ja = [255, 255, 255]));
        }
        (e.map[Math.floor(qa / u)] &&
          e.map[Math.floor(qa / u)][Math.floor(Na / u)] &&
          e.map[Math.floor(qa / u)][Math.floor(Na / u)].hot &&
          (ja = we(ja, [150, 210, 205], 0.45)),
          (ja = we(ja, s, 0.14)));
        const Ja = (Ta * t + wa) * 4;
        ((n[Ja] = ja[0]), (n[Ja + 1] = ja[1]), (n[Ja + 2] = ja[2]), (n[Ja + 3] = 255));
      }
      if (
        (ka.wctx.putImageData(ka.img, 0, 0),
        q.drawImage(ka.c, ka.x0, ka.y0),
        e.season < 3 && ((e.weather === "lluvia" && Math.random() < 0.5) || Math.random() < 0.008))
      ) {
        const X = ka.px,
          wa = Math.floor((Math.random() * X.length) / 3) * 3;
        X[wa + 2] > 2.5 && ka.rip.push({ x: ka.x0 + X[wa], y: ka.y0 + X[wa + 1], r: 0 });
      }
      q.fillStyle = "rgba(220,244,255,.7)";
      for (const X of ka.rip) {
        X.r += 0.12;
        const wa = Math.round(X.r);
        for (let Ta = 0; Ta < 12; Ta++) {
          const ba = Math.round(X.x + Math.cos((Ta / 12) * 6.283) * wa * 1.4),
            Na = Math.round(X.y + Math.sin((Ta / 12) * 6.283) * wa * 0.8);
          Se(ba, Na) === 4 && q.fillRect(ba, Na, 1, 1);
        }
      }
      ((ka.rip = ka.rip.filter((X) => X.r < 5)), ka.jumps || (ka.jumps = []));
      const ua = e.min / 60;
      if (e.season < 3 && ua > 6 && ua < 19 && Math.random() < 0.004 && ka.jumps.length < 2) {
        const X = ka.px,
          wa = Math.floor((Math.random() * X.length) / 3) * 3;
        X[wa + 2] > 5 &&
          ka.jumps.push({
            x: ka.x0 + X[wa],
            y: ka.y0 + X[wa + 1],
            t: 0,
            d: Math.random() < 0.5 ? -1 : 1,
          });
      }
      for (const X of ka.jumps) {
        X.t += 0.016666666666666666;
        const wa = X.t / 0.7;
        if (wa < 1) {
          const Ta = Math.round(X.x + X.d * wa * 8),
            ba = Math.round(X.y - Math.sin(wa * Math.PI) * 7);
          ((q.fillStyle = "#2a4a6a"),
            q.fillRect(Ta - 1, ba, 3, 1),
            q.fillRect(Ta - X.d * 2, ba - (wa < 0.5 ? 1 : -1), 1, 1),
            (q.fillStyle = "#cfe8f5"),
            q.fillRect(Ta + X.d, ba, 1, 1),
            (wa < 0.12 || wa > 0.88) &&
              ((q.fillStyle = "rgba(236,248,255,.9)"),
              q.fillRect(Math.round(X.x + X.d * (wa > 0.5 ? 8 : 0)) - 1, Math.round(X.y) - 1, 1, 1),
              q.fillRect(
                Math.round(X.x + X.d * (wa > 0.5 ? 8 : 0)) + 1,
                Math.round(X.y) - 2,
                1,
                1,
              )));
        }
        (!X.r1 && wa > 0.05 && ((X.r1 = 1), ka.rip.push({ x: X.x, y: X.y, r: 0 })),
          !X.r2 && wa > 0.95 && ((X.r2 = 1), ka.rip.push({ x: X.x + X.d * 8, y: X.y, r: 0 })));
      }
      if (((ka.jumps = ka.jumps.filter((X) => X.t < 0.8)), e.season < 3))
        for (const X of ka.pads) {
          const wa = Math.round(Math.sin(o * 1.4 + X.x) * 0.6);
          (Ga(V.lily, ka.x0 + X.x - 5, ka.y0 + X.y - 3 + wa),
            X.f && e.season < 2 && Ga(V.lilyF, ka.x0 + X.x - 3, ka.y0 + X.y - 5 + wa));
        }
    },
    Js = function (a, o, n, t, s) {
      const r = V.blades[e.season];
      if (!r) return;
      const m = a / 1e3,
        $ = xn(m);
      for (const j of Oo) {
        if (j.x < o * u - 8 || j.x > t * u || j.y < n * u - 8 || j.y > s * u) continue;
        let H = Math.round(Math.sin(m * 2.3 + j.x * 0.15 + j.y * 0.05) * $ * 1.1);
        if (!Oa) {
          const N = j.x + 3 - C.x,
            ea = j.y + 6 - C.y - 4;
          Math.abs(N) < 7 && Math.abs(ea) < 6 && (H = N > 0 ? 2 : -2);
        }
        const L = r[j.v];
        (q.drawImage(L.bot, j.x, j.y + 4), q.drawImage(L.top, j.x + H, j.y));
      }
    },
    Zs = function (a) {
      pt();
      const o = e.scene === "in",
        n = o ? no(e.inside) : null,
        t = Ia.width / ca,
        s = Ia.height / ca,
        r = zo() || o,
        m = (o ? n.w : r ? Ao : de) * u,
        $ = (o ? n.h : r ? co : re) * u,
        j = performance.now(),
        H = j / 1e3,
        L = e.scene === "mine",
        N = r || L ? 0 : 14,
        ea = r || L ? 0 : 30;
      Oa
        ? (($a.x = (m - t) / 2 + Math.sin(H * 0.08) * Math.max(0, (m - t) / 2)),
          ($a.y = Math.max(-ea, Math.min($ - s, 50 + Math.sin(H * 0.05) * 40))))
        : (($a.x = m + 2 * N < t ? (m - t) / 2 : Math.max(-N, Math.min(m - t + N, C.x - t / 2))),
          ($a.y = $ + ea + N < s ? ($ - s) / 2 : Math.max(-ea, Math.min($ - s + N, C.y - s / 2))));
      let ua = 0,
        X = 0;
      mo > 0 && ((ua = (Math.random() - 0.5) * 2), (X = (Math.random() - 0.5) * 2));
      const wa = Math.round(($a.x + ua) * ca),
        Ta = Math.round(($a.y + X) * ca);
      (q.setTransform(1, 0, 0, 1, 0, 0),
        (q.fillStyle = r || L ? "#120c0a" : Vt[e.season][0]),
        q.fillRect(0, 0, Ia.width, Ia.height),
        q.setTransform(ca, 0, 0, ca, -wa, -Ta));
      const ba = [],
        Na = xn(H);
      if (o) {
        (q.drawImage(n.c, 0, 0), !Oa && !Wa && !Ha && Ct(so()));
        const qa = n.ownerId && V.npcs[n.ownerId] && V.npcs[n.ownerId].down[0],
          za = n.owner[0] * u + 8,
          ja = n.owner[1] * u + 8;
        (se.is(e.inside) && se.draw(ba, Ga, oe, j),
          qa &&
            ba.push({
              y: ja + 5,
              f: () => {
                (oe(za, ja + 6, 10),
                  Ga(qa, za - 9, ja + 8 - qa.height + (Math.floor(j / 800) % 2)));
              },
            }),
          St(ba),
          ba.sort((Ja, ie) => Ja.y - ie.y));
        for (const Ja of ba) Ja.f();
      } else if (r) {
        q.drawImage(Gn, 0, 0);
        const qa = Mn();
        for (const za of [1, 6])
          ((q.fillStyle = qa),
            q.fillRect(za * u + 3, 6, 4, 4),
            q.fillRect(za * u + 9, 6, 4, 4),
            q.fillRect(za * u + 3, 12, 4, 4),
            q.fillRect(za * u + 9, 12, 4, 4),
            (q.fillStyle = "rgba(255,255,255,.35)"),
            q.fillRect(za * u + 3, 6, 2, 1),
            q.fillRect(za * u + 9, 6, 2, 1));
        ((q.fillStyle = `hsl(${(j / 20) % 360},40%,${45 + Math.sin(j / 90) * 8}%)`),
          q.fillRect(7 * u + 2, 2 * u + 3, 9, 8),
          (q.fillStyle = "rgba(255,255,255,.25)"),
          q.fillRect(7 * u + 2, 2 * u + 3 + (Math.floor(j / 40) % 8), 9, 1),
          !Oa && !Wa && !Ha && Ct(so()));
        for (const za of Be) {
          if (!za.vis || za.scene !== "house") continue;
          const ja = V.npcs[za.d.id][za.dir][za.walk ? Math.floor(za.walk) % 4 : 0];
          ba.push({
            y: za.y + 5,
            f: () => {
              (oe(za.x, za.y + 6, 10), Ga(ja, za.x - 9, za.y + 8 - ja.height));
            },
          });
        }
        (Qa.drawHouse(ba, Ga, oe, j, Wa ? 0 : a),
          Ba.drawHouse(ba, Ga, j),
          St(ba),
          ba.sort((za, ja) => za.y - ja.y));
        for (const za of ba) za.f();
      } else {
        if (qo !== e.season) Us();
        else if (Lt && e.scene === "farm") {
          for (const Y of [...vo]) +Y.split(",")[0] * 8 < 26 && vo.delete(Y);
          (wt(), (Lt = !1));
        }
        const qa = Math.max(-1, Math.floor($a.x / u) - 2),
          za = Math.max(-1, Math.floor($a.y / u) - 1),
          ja = Math.min(de + 1, Math.ceil(($a.x + t) / u) + 2),
          Ja = Math.min(re + 1, Math.ceil(($a.y + s) / u) + 4);
        if ((Cs(qa, za, ja, Ja), q.drawImage(Ko, 0, 0), Xs(j), !L && e.weather === "lluvia"))
          for (const Y of Ho)
            Y.x < qa * u ||
              Y.x > ja * u ||
              Y.y < za * u ||
              Y.y > Ja * u ||
              ((q.fillStyle = "rgba(60,92,138,.5)"),
              q.fillRect(Y.x + 1, Y.y, Y.w - 2, 1),
              q.fillRect(Y.x, Y.y + 1, Y.w, 2),
              q.fillRect(Y.x + 1, Y.y + 3, Y.w - 2, 1),
              (q.fillStyle = "rgba(200,226,255,.55)"),
              q.fillRect(Y.x + 2, Y.y + 1, 2, 1),
              Math.random() < 0.05 &&
                Io.push({ x: Y.x + Math.random() * Y.w, y: Y.y + 2, t: 0, ring: 1 }));
        (Js(j, qa, za, ja, Ja),
          !L &&
            (qa < 0 || za < 0 || ja > de || Ja > re) &&
            ((q.fillStyle = Vt[e.season][1]),
            q.fillRect(-u * 2, -u * 2, (de + 4) * u, u * 2),
            q.fillRect(-u * 2, 0, u * 2, re * u),
            q.fillRect(de * u, 0, u * 2, re * u),
            q.fillRect(-u * 2, re * u, (de + 4) * u, u * 2)));
        for (let Y = za; Y < Ja; Y++)
          for (let ga = qa; ga < ja; ga++) {
            if (Y >= re && !L) continue;
            const J =
                ga < 0 || Y < 0 || ga >= de || Y >= re ? { k: L ? "cwall" : "tree" } : Ya[Y][ga],
              ma = ga * u,
              da = Y * u,
              _a = da + u;
            switch (J.k) {
              case "tree": {
                const Pa = V.trees2[e.season][(Ea(ga, Y, 90) * 3) | 0],
                  Re = Math.round((Ea(ga, Y, 91) - 0.5) * 6),
                  xo = Math.round((Ea(ga, Y, 92) - 0.5) * 4) + (Y === re - 1 ? 18 : 0),
                  wo = ma + 8 - (Pa.trunk.width >> 1) + Re,
                  Ne = da + 17 - Pa.trunk.height + xo,
                  ao = Ne + Pa.trunk.height - 3,
                  tt = Math.round(Math.sin(H * 1.25 + ga * 0.9 + Y * 1.7) * Na * 1.1);
                ba.push({
                  y: _a + xo,
                  sh: [Pa.full, wo, Ne, ao],
                  f: () => {
                    (oe(ma + 8 + Re, ao, 14),
                      Ga(Pa.trunk, wo, Ne),
                      Ys(wo - 2, Ne, Pa.canopy.width + 4, ao - Ne - 2, ao) &&
                        (q.globalAlpha = 0.42),
                      Ga(Pa.canopy, wo + tt, Ne),
                      (q.globalAlpha = 1));
                  },
                });
                break;
              }
              case "rock": {
                const Pa = (Ea(ga, Y, 93) * 3) | 0,
                  Re = J.gem
                    ? V.crystal[(ga + Y) % 2]
                    : (e.season < 2 && !L && Ea(ga, Y, 94) > 0.6 ? V.moss : V.rocks2)[Pa];
                ba.push({
                  y: _a - 2,
                  sh: [Re, ma - 1, da + 2, da + 14],
                  f: () => {
                    (oe(ma + 8, da + 14, 13), Ga(Re, ma - 1, da + 2));
                  },
                });
                break;
              }
              case "weed": {
                const Pa = V.weeds2[e.season][(Ea(ga, Y, 95) * 3) | 0];
                ba.push({
                  y: _a - 2,
                  sh: [Pa, ma, da + 2, da + 15],
                  f: () =>
                    jo(
                      Pa,
                      ma,
                      da + 2,
                      da + 15,
                      Math.sin(H * 2.4 + ga + Y) * 0.12 * Na + Mt(ma + 8, da + 10),
                    ),
                });
                break;
              }
              case "bush": {
                const Pa = V.bush[e.season];
                ba.push({
                  y: _a - 1,
                  sh: [Pa, ma - 1, da + 2, da + 15],
                  f: () => {
                    (oe(ma + 8, da + 14, 14),
                      jo(Pa, ma - 1, da + 2, da + 15, Math.sin(H * 1.6 + ga) * 0.05 * Na));
                  },
                });
                break;
              }
              case "flower":
                if (e.season < 3) {
                  const Pa = V.flowers[J.v || 0];
                  ba.push({
                    y: _a - 4,
                    f: () =>
                      jo(
                        Pa,
                        ma + 2,
                        da + 4,
                        da + 14,
                        Math.sin(H * 2.6 + ga * 2) * 0.14 * Na + Mt(ma + 8, da + 10),
                      ),
                  });
                }
                break;
              case "fence": {
                (Z(ga, Y - 1).k === "fence" || Z(ga, Y + 1).k === "fence") &&
                Z(ga - 1, Y).k !== "fence" &&
                Z(ga + 1, Y).k !== "fence"
                  ? ba.push({
                      y: _a - 2,
                      sh: [V.fenceV, ma + 3, da - 2, da + 15],
                      f: () => Ga(V.fenceV, ma + 3, da - 2),
                    })
                  : ba.push({
                      y: _a - 3,
                      sh: [V.fence, ma - 1, da + 1, da + 13],
                      f: () => Ga(V.fence, ma - 1, da + 1),
                    });
                break;
              }
              case "trough": {
                const Pa = V.trough[e.trough === ee() ? 1 : 0];
                ba.push({
                  y: _a - 3,
                  sh: [Pa, ma - 1, da + 4, da + 14],
                  f: () => {
                    (oe(ma + 8, da + 14, 14), Ga(Pa, ma - 1, da + 4));
                  },
                });
                break;
              }
              case "bridge":
                ba.push({ y: da - 20, f: () => Ga(V.bridge, ma, da) });
                break;
              case "palm":
                ba.push({
                  y: _a - 2,
                  sh: [V.palm, ma - 6, da - 26, da + 14],
                  f: () => {
                    (oe(ma + 8, da + 14, 10),
                      jo(V.palm, ma - 6, da - 26, da + 14, Math.sin(H * 1.4 + ga) * 0.04 * Na));
                  },
                });
                break;
              case "forage": {
                const Pa = ut(J.id);
                ba.push({
                  y: _a - 4,
                  f: () => {
                    (Ga(
                      Pa,
                      ma + 8 - (Pa.width >> 1),
                      da + 13 - Pa.height + Math.round(Math.sin(H * 2 + ga) * 0.6),
                    ),
                      Math.floor(j / 500 + ga * 7) % 6 === 0 &&
                        ((q.fillStyle = "#fff6a8"),
                        q.fillRect(ma + 12, da + 2, 1, 3),
                        q.fillRect(ma + 11, da + 3, 3, 1)));
                  },
                });
                break;
              }
              case "ladder":
                ba.push({ y: da - 20, f: () => Ga(V.ladder, ma, da) });
                break;
              case "up":
                ba.push({ y: da - 20, f: () => Ga(V.stairsUp, ma, da) });
                break;
              case "branch":
                ba.push({ y: _a - 4, f: () => Ga(V.branch, ma, da + 5) });
                break;
              case "stump":
                ba.push({
                  y: _a - 2,
                  sh: [V.stump, ma - 1, da + 2, da + 14],
                  f: () => {
                    (oe(ma + 8, da + 14, 14), Ga(V.stump, ma - 1, da + 2));
                  },
                });
                break;
              case "incub": {
                const Pa = V.incub[e.incub ? 1 : 0];
                ba.push({
                  y: _a - 2,
                  sh: [Pa, ma, da + 1, da + 15],
                  f: () => {
                    (oe(ma + 8, da + 15, 12), Ga(Pa, ma, da + 1));
                  },
                });
                break;
              }
              case "water":
                J.hot &&
                  Math.floor(j / 260 + ga * 3) % 3 === 0 &&
                  ba.push({
                    y: _a + 20,
                    f: () => {
                      ((q.globalAlpha = 0.7),
                        Ga(V.steam, ma + 4 + (ga % 2) * 4, da - 6 - Math.floor((j / 200) % 6)),
                        (q.globalAlpha = 1));
                    },
                  });
                break;
              case "bench":
                ba.push({
                  y: _a - 3,
                  sh: [V.bench, ma - 2, da + 4, da + 14],
                  f: () => Ga(V.bench, ma - 2, da + 4),
                });
                break;
              case "lamp":
                ba.push({
                  y: _a - 2,
                  sh: [V.lamp, ma + 3, da - 12, da + 15],
                  f: () => {
                    (oe(ma + 8, da + 14, 8), Ga(V.lamp, ma + 3, da - 12));
                  },
                });
                break;
              case "soil":
                if (J.crop) {
                  const Pa = I(J.crop),
                    Re = La[J.crop.type],
                    xo = V.crop(J.crop.type, Pa, Re, J.crop.dead),
                    wo = xo.height > 20,
                    Ne = ma + (Pa ? -1 : 0),
                    ao = da + (Pa ? -1 : 0) - (wo ? 8 : 0),
                    tt = da + 14;
                  ba.push({
                    y: _a - 4,
                    sh: Pa >= 2 ? [xo, Ne, ao, tt] : null,
                    f: () => {
                      (jo(
                        xo,
                        Ne,
                        ao,
                        tt,
                        Pa
                          ? Math.sin(H * 2.2 + ga * 0.7 + Y * 0.4) * 0.07 * Na + Mt(ma + 8, da + 10)
                          : 0,
                      ),
                        Pa === 4 &&
                          !J.crop.dead &&
                          Math.floor(j / 400 + ga * 7 + Y * 3) % 7 === 0 &&
                          ((q.fillStyle = "#fff6a8"),
                          q.fillRect(ma + 12, da + 1, 1, 3),
                          q.fillRect(ma + 11, da + 2, 3, 1)));
                    },
                  });
                }
                break;
            }
          }
        if (e.scene === "farm") {
          const Y = Rs();
          (ba.push({ y: 4 * u, sh: [Y, 2 * u - 5, -3, 4 * u - 1], f: () => Ga(Y, 2 * u - 5, -3) }),
            ba.push({
              y: 4 * u - 2,
              sh: [V.bin, 8 * u - 1, 3 * u, 4 * u - 1],
              f: () => {
                (oe(8 * u + 8, 4 * u - 1, 16), Ga(V.bin, 8 * u - 1, 3 * u));
              },
            }));
          const ga = ar();
          (ba.push({
            y: 3 * u - 6,
            sh: [ga.back, 11 * u - 4, u - 13, 3 * u + 1],
            f: () => {
              (Ga(ga.back, 11 * u - 4, u - 13),
                (e.min < 1020 || Oa) &&
                  Ga(ir.down[0], 12 * u - 1, u - 3 + (Math.floor(j / 700) % 2)));
            },
          }),
            ba.push({ y: 3 * u, f: () => Ga(ga.front, 11 * u - 4, 2 * u + 1) }));
          for (const J of io)
            if (J.spr && !J.d && J.x * u < $a.x + t + 64 && (J.x + J.w) * u > $a.x - 64) {
              const ma =
                  J.spr === "gallinero" ? se.coopSprite(e.season) : V.building(J.spr, e.season),
                da = J.x * u + Math.round((J.w * u - ma.width) / 2),
                _a = (J.y + J.h) * u - ma.height + 2;
              ba.push({
                y: (J.y + J.h) * u,
                sh: [ma, da, _a, (J.y + J.h) * u - 1],
                f: () => Ga(ma, da, _a),
              });
            }
          {
            const J = V.siloS(e.season);
            ba.push({
              y: 10 * u,
              sh: [J, 24 * u - 3, 10 * u - J.height + 1, 10 * u - 1],
              f: () => Ga(J, 24 * u - 3, 10 * u - J.height + 1),
            });
          }
          for (const J of e.ground) {
            const ma = ut(J.id);
            ba.push({
              y: J.y * u + 12,
              f: () => {
                (oe(J.x * u + 8, J.y * u + 13, 8),
                  Ga(ma, J.x * u + 8 - (ma.width >> 1), J.y * u + 12 - ma.height));
              },
            });
          }
          if (e.dog && !Oa) {
            const J = e.dog,
              ma = J.run
                ? V.dog[J.face || "right"][Math.floor(J.walk) % 2]
                : (J.idle || 0) < 0.8
                  ? V.dog[J.face || "right"][0]
                  : J.face === "left"
                    ? V.dog.sitL
                    : V.dog.sit;
            ba.push({
              y: J.y + 4,
              sh: [ma, J.x - 7, J.y - ma.height + 5, J.y + 5],
              f: () => {
                (oe(J.x, J.y + 5, 10), Ga(ma, J.x - 7, J.y - ma.height + 5));
              },
            });
          }
          if (e.horse && !C.ride && !Oa) {
            const J = e.horse,
              ma = V.horse[J.face || "right"][0];
            ba.push({
              y: J.y + 5,
              sh: [ma, J.x - 13, J.y - 17, J.y + 6],
              f: () => {
                (oe(J.x, J.y + 6, 20), Ga(ma, J.x - 13, J.y - 17));
              },
            });
          }
          if (
            ($a.x + t > 40 * u &&
              $a.x < 48 * u &&
              ba.push({
                y: 10 * u,
                sh: [V.statue, 44 * u - 8, 9 * u - 14, 10 * u],
                f: () => Ga(V.statue, 44 * u - 8, 9 * u - 14),
              }),
            se.out())
          )
            for (const J of e.animals) {
              const ma =
                  V.animals[J.type === "oveja" && J.wool < 2 ? "ovejaP" : J.type][
                    J.face || "right"
                  ],
                da = ma[Math.floor(J.walk || 0) % 2];
              ba.push({
                y: J.y + 5,
                sh: [da, J.x - (da.width >> 1), J.y - da.height + 6, J.y + 6],
                f: () => {
                  (oe(J.x, J.y + 6, da.width - 4),
                    Ga(da, J.x - (da.width >> 1), J.y - da.height + 6),
                    ((J.type === "vaca" && J.milk) || (J.type === "oveja" && J.wool >= 3)) &&
                      Math.floor(j / 500) % 2 &&
                      ((q.fillStyle = "#fff6a8"),
                      q.fillRect(Math.round(J.x) + 4, Math.round(J.y) - da.height + 2, 1, 3),
                      q.fillRect(Math.round(J.x) + 3, Math.round(J.y) - da.height + 3, 3, 1)));
                },
              });
            }
        }
        for (const Y of io)
          if (
            Y.d &&
            (Y.scene || "farm") === e.scene &&
            Y.x * u < $a.x + t + 64 &&
            (Y.x + Y.w) * u > $a.x - 64
          ) {
            const ga = V.district(Y.spr, e.season),
              J = Y.x * u + Math.round((Y.w * u - ga.width) / 2),
              ma = (Y.y + Y.h) * u - ga.height + 2;
            ba.push({
              y: (Y.y + Y.h) * u,
              sh: [ga, J, ma, (Y.y + Y.h) * u - 1],
              f: () => Ga(ga, J, ma),
            });
          }
        for (const Y of Be) {
          if (!Y.vis || Y.scene !== e.scene || Y.x < $a.x - 20 || Y.x > $a.x + t + 20) continue;
          const ga = V.npcs[Y.d.id][Y.dir][Y.walk ? Math.floor(Y.walk) % 4 : 0];
          ba.push({
            y: Y.y + 5,
            sh: [ga, Y.x - 9, Y.y + 8 - ga.height, Y.y + 7],
            f: () => {
              (oe(Y.x, Y.y + 6, 10), Ga(ga, Y.x - 9, Y.y + 8 - ga.height));
            },
          });
        }
        (!Oa && !Wa && !Ha && Ct(so()),
          Oa || St(ba),
          Ba.drawScene(e.scene, ba, Ga, oe, j, Wa ? 0 : a),
          Qs(ba, wa, Ta, j));
        const ie = Ks();
        if (ie) {
          ((Ve.width !== Ia.width || Ve.height !== Ia.height) &&
            ((Ve.width = Ia.width), (Ve.height = Ia.height)),
            Bo.setTransform(1, 0, 0, 1, 0, 0),
            Bo.clearRect(0, 0, Ve.width, Ve.height),
            (Bo.imageSmoothingEnabled = !1));
          for (const Y of ba)
            if (Y.sh) {
              const [ga, J, ma, da] = Y.sh;
              (Bo.setTransform(
                ca,
                0,
                ca * ie.kx,
                ca * ie.sy,
                Math.round(J) * ca - wa,
                Math.round(da) * ca - Ta,
              ),
                Bo.drawImage(V.sil(ga), 0, Math.round(ma) - Math.round(da)));
            }
          (q.setTransform(1, 0, 0, 1, 0, 0),
            (q.globalAlpha = ie.a),
            q.drawImage(Ve, 0, 0),
            (q.globalAlpha = 1),
            q.setTransform(ca, 0, 0, ca, -wa, -Ta));
        }
        ba.sort((Y, ga) => Y.y - ga.y);
        for (const Y of ba) Y.f();
        if (Xa) {
          const Y = Xa.x * u + 8,
            ga = Xa.y * u + 8 + (Xa.state === "bite" ? 2 : Math.round(Math.sin(j / 300)));
          ((q.strokeStyle = "rgba(255,255,255,.7)"),
            (q.lineWidth = 0.5),
            q.beginPath(),
            q.moveTo(C.x + Ro[C.dir][0] * 10, C.y - 14),
            q.quadraticCurveTo((C.x + Y) / 2, Math.min(C.y, ga) - 14, Y, ga),
            q.stroke(),
            Ga(V.bobber, Y - 2, ga - 3),
            Xa.state === "bite" &&
              ((q.fillStyle = "#fff4d8"),
              q.fillRect(Math.round(C.x) - 3, Math.round(C.y) - 34, 7, 10),
              (q.fillStyle = "#e8414a"),
              q.fillRect(Math.round(C.x), Math.round(C.y) - 32, 1, 4),
              q.fillRect(Math.round(C.x), Math.round(C.y) - 27, 1, 1)));
        }
        if (e.scene === "farm" && So() && $a.x + t > 37 * u) {
          const Y = ["#e8414a", "#ffd25a", "#4f93d6", "#4caf3c", "#ff8ab8"];
          for (const ga of [5 * u + 2, 12 * u + 2]) {
            ((q.strokeStyle = "#5a3418"),
              (q.lineWidth = 0.6),
              q.beginPath(),
              q.moveTo(38 * u + 8, ga - 10),
              q.quadraticCurveTo(44 * u, ga - 2, 49 * u + 8, ga - 10),
              q.stroke());
            for (let J = 1; J < 18; J++) {
              const ma = J / 18,
                da = 38 * u + 8 + ma * (11 * u),
                _a = ga - 10 + Math.sin(ma * Math.PI) * 6;
              ((q.fillStyle = Y[J % 5]),
                q.beginPath(),
                q.moveTo(da - 2, _a),
                q.lineTo(da + 2, _a),
                q.lineTo(da, _a + 4),
                q.fill());
            }
          }
        }
        if (e.scene === "farm") {
          if (((_t -= a), _t <= 0)) {
            _t = 0.45;
            for (const [Y, ga] of [
              [94, -3],
              [499, 3],
            ])
              et.push({ x: Y + Math.random() * 3, y: ga, t: 0 });
          }
          for (const Y of et) {
            ((Y.t += a), (Y.y -= 9 * a), (Y.x += (4 + Na * 6) * a));
            const ga = Math.max(0, 0.45 - Y.t * 0.12),
              J = 1 + Math.floor(Y.t * 1.4);
            ((q.fillStyle = `rgba(220,220,225,${ga})`),
              q.fillRect(Math.round(Y.x - J), Math.round(Y.y - J), J * 2, J * 2));
          }
          et = et.filter((Y) => Y.t < 3.6);
        }
        if (!L && e.weather === "sol" && e.min < 1080)
          for (const Y of Go) {
            const ga = q.createRadialGradient(Y.x, Y.y, 0, Y.x, Y.y, Y.r);
            (ga.addColorStop(0, "rgba(20,24,48,.13)"),
              ga.addColorStop(1, "rgba(20,24,48,0)"),
              (q.fillStyle = ga),
              q.fillRect(Y.x - Y.r, Y.y - Y.r, Y.r * 2, Y.r * 2));
          }
        if (!L && e.season < 2 && e.weather === "sol" && e.min < 1080)
          for (const Y of po.slice(0, 6)) {
            const ga = Math.floor(j / 120 + Y.p) % 2,
              J = Math.round(Y.x),
              ma = Math.round(Y.y);
            ((q.fillStyle = "rgba(26,20,48,.2)"),
              q.fillRect(J - 1, ma + 8, 3, 1),
              (q.fillStyle = Y.c),
              q.fillRect(J - (ga ? 2 : 1), ma, ga ? 2 : 1, 2),
              q.fillRect(J + 1, ma, ga ? 2 : 1, 2),
              (q.fillStyle = Vn),
              q.fillRect(J, ma, 1, 2));
          }
        if (!L && e.weather === "lluvia")
          for (let Y = 0; Y < 4; Y++)
            Io.push({ x: $a.x + Math.random() * t, y: $a.y + Math.random() * s, t: 0 });
        for (const Y of Io) {
          Y.t += a;
          const ga = Math.round(Y.x),
            J = Math.round(Y.y);
          if (((q.fillStyle = "rgba(214,234,255,.85)"), Y.ring)) {
            const ma = Math.round(Y.t * 14);
            (q.fillRect(ga - ma, J, 1, 1),
              q.fillRect(ga + ma, J, 1, 1),
              q.fillRect(ga, J - (ma >> 1), 1, 1));
          } else
            Y.t < 0.06
              ? q.fillRect(ga, J, 1, 1)
              : Y.t < 0.12
                ? (q.fillRect(ga - 1, J - 1, 1, 1),
                  q.fillRect(ga + 1, J - 1, 1, 1),
                  q.fillRect(ga, J, 1, 1))
                : (q.fillRect(ga - 2, J - 1, 1, 1), q.fillRect(ga + 2, J - 1, 1, 1));
        }
        Io = Io.filter((Y) => Y.t < (Y.ring ? 0.3 : 0.18));
      }
      for (const qa of Eo)
        ((q.globalAlpha = Math.min(1, (qa.max - qa.life) * 4)),
          (q.fillStyle = qa.col),
          q.fillRect(Math.round(qa.x), Math.round(qa.y), qa.sz, qa.sz));
      ((q.globalAlpha = 1),
        or(r, j),
        r || ds(),
        q.setTransform(1, 0, 0, 1, 0, 0),
        (q.textAlign = "center"),
        (q.font = `600 ${Math.round(ca * 6.5)}px "Pixelify Sans",system-ui,sans-serif`),
        (q.lineJoin = "round"));
      for (const qa of To) {
        const za = Math.min(1, (1.4 - qa.t) * 3),
          ja = (qa.x - $a.x) * ca,
          Ja = (qa.y - $a.y - qa.t * 14) * ca;
        ((q.globalAlpha = za),
          (q.lineWidth = ca * 1.6),
          (q.strokeStyle = Vn),
          q.strokeText(qa.text, ja, Ja),
          (q.fillStyle = qa.col),
          q.fillText(qa.text, ja, Ja));
      }
      q.globalAlpha = 1;
    },
    wn = function () {
      if (Kt !== Ya) {
        ((Kt = Ya), (Yt = []));
        for (let a = 0; a < re; a++)
          for (let o = 0; o < de; o++) Ya[a][o].k === "lamp" && Yt.push([o, a]);
      }
      return Yt;
    },
    Rs = function () {
      return Un[e.season] || (Un[e.season] = Ri(e.season));
    },
    ar = function () {
      return _n[e.season] || (_n[e.season] = ac(e.season));
    },
    Ct = function (a) {
      const o = Z(a.x, a.y).k;
      if (o === "tree" || o === "X") return;
      const n = 0.55 + Math.sin(performance.now() / 160) * 0.3;
      ((q.strokeStyle = `rgba(255,246,168,${n})`),
        (q.lineWidth = 1),
        q.strokeRect(a.x * u + 0.5, a.y * u + 0.5, u - 1, u - 1),
        (q.fillStyle = `rgba(255,246,168,${n * 0.15})`),
        q.fillRect(a.x * u + 1, a.y * u + 1, u - 2, u - 2));
    },
    Mn = function () {
      const a = e.min;
      return e.weather !== "sol"
        ? "#9aa8b8"
        : a < 420
          ? "#f4b8a0"
          : a < 960
            ? "#9fd8f2"
            : a < 1080
              ? "#f2a060"
              : a < 1170
                ? "#6a5a9a"
                : "#1e2448";
    },
    er = function () {
      const a = e.min / 60;
      let o = Ue[0],
        n = Ue[Ue.length - 1];
      for (let s = 0; s < Ue.length - 1; s++)
        if (a >= Ue[s][0] && a < Ue[s + 1][0]) {
          ((o = Ue[s]), (n = Ue[s + 1]));
          break;
        }
      let t = we(Ie(o[1]), Ie(n[1]), (a - o[0]) / (n[0] - o[0] || 1));
      return (
        e.weather === "lluvia"
          ? (t = we(t, [128, 140, 162], 0.5))
          : e.weather === "nieve" && (t = we(t, [205, 214, 236], 0.3)),
        Te() && (t = we(t, [210, 170, 130], 0.45)),
        e.scene === "mine" && (t = [72, 62, 92]),
        t
      );
    },
    or = function (a, o) {
      q.setTransform(1, 0, 0, 1, 0, 0);
      const n = Ia.width,
        t = Ia.height,
        s = er(),
        r = (s[0] + s[1] + s[2]) / 765,
        m = Math.max(0, 1 - r * 1.15),
        $ = e.min / 60,
        j = [];
      if (e.scene === "in") {
        for (const L of no(e.inside).lights) j.push(L);
        j.push([C.x, C.y, 30, 0.6]);
      } else if (a) j.push([5 * u + 8, 4 * u - 2, 80, 1], [7 * u + 7, 2 * u + 6, 30, 0.6]);
      else {
        if (
          (e.scene === "farm" &&
            j.push(
              [44, 44, 30, 0.9],
              [100, 44, 30, 0.9],
              [4 * u + 8, 52, 20, 0.6],
              [29.5 * u + 8, 3 * u + 4, 34, 0.8],
            ),
          e.scene === "mine")
        )
          for (let L = 0; L < re; L++)
            for (let N = 0; N < de; N++) Ya[L][N].gem && j.push([N * u + 8, L * u + 8, 22, 0.7]);
        for (const [L, N] of wn()) j.push([L * u + 8, N * u - 6, 64, 1]);
        Oa || j.push([C.x, C.y - 4, e.scene === "mine" ? 70 : 38, e.scene === "mine" ? 1 : 0.55]);
      }
      if (r < 0.985) {
        if (
          ((fo.width !== n || fo.height !== t) && ((fo.width = n), (fo.height = t)),
          (Qe.globalCompositeOperation = "source-over"),
          (Qe.fillStyle = `rgb(${s.map(Math.round).join(",")})`),
          Qe.fillRect(0, 0, n, t),
          m > 0.05)
        ) {
          Qe.globalCompositeOperation = "lighter";
          for (const [L, N, ea, ua] of j) {
            const X = (L - $a.x) * ca,
              wa = (N - $a.y) * ca,
              Ta = ea * ca * (1 + Math.sin(o / 280 + L) * 0.025),
              ba = Qe.createRadialGradient(X, wa, 0, X, wa, Ta);
            (ba.addColorStop(0, `rgba(255,214,150,${m * ua})`),
              ba.addColorStop(0.45, `rgba(255,170,90,${m * ua * 0.55})`),
              ba.addColorStop(1, "rgba(255,150,70,0)"),
              (Qe.fillStyle = ba),
              Qe.fillRect(X - Ta, wa - Ta, Ta * 2, Ta * 2));
          }
        }
        ((q.globalCompositeOperation = "multiply"), q.drawImage(fo, 0, 0));
      }
      if (m > 0.15) {
        if (((q.globalCompositeOperation = "source-over"), !a && e.scene === "farm")) {
          q.fillStyle = `rgba(255,214,120,${Math.min(1, m * 1.4)})`;
          for (const L of [38, 94])
            (q.fillRect((L - $a.x) * ca, (38 - $a.y) * ca, 5 * ca, 5 * ca),
              q.fillRect((L + 7 - $a.x) * ca, (38 - $a.y) * ca, 5 * ca, 5 * ca),
              q.fillRect((L - $a.x) * ca, (44 - $a.y) * ca, 5 * ca, 5 * ca),
              q.fillRect((L + 7 - $a.x) * ca, (44 - $a.y) * ca, 5 * ca, 5 * ca));
          q.fillStyle = `rgba(255,240,180,${Math.min(1, m * 1.6)})`;
          for (const [L, N] of wn())
            q.fillRect((L * u + 5 - $a.x) * ca, (N * u - 9 - $a.y) * ca, 6 * ca, 5 * ca);
        }
        q.globalCompositeOperation = "screen";
        for (const [L, N, ea, ua] of j) {
          const X = (L - $a.x) * ca,
            wa = (N - $a.y) * ca,
            Ta = ea * ca * 0.45,
            ba = q.createRadialGradient(X, wa, 0, X, wa, Ta);
          (ba.addColorStop(0, `rgba(255,190,100,${m * ua * 0.4})`),
            ba.addColorStop(1, "rgba(255,190,100,0)"),
            (q.fillStyle = ba),
            q.fillRect(X - Ta, wa - Ta, Ta * 2, Ta * 2));
        }
      }
      if (a && e.weather === "sol" && $ > 6.5 && $ < 18.5) {
        q.globalCompositeOperation = "screen";
        const L = (($ - 12.5) / 6) * -10,
          N = Math.min(1, (1 - Math.abs($ - 12.5) / 6) * 2.5) * 0.2;
        for (const ea of [1, 6]) {
          const ua = (ea * u + 3 - $a.x) * ca,
            X = (2 * u - $a.y) * ca,
            wa = (3 * u + 8 - $a.y) * ca;
          ((q.fillStyle = `rgba(255,236,190,${N})`),
            q.beginPath(),
            q.moveTo(ua, X),
            q.lineTo(ua + 10 * ca, X),
            q.lineTo(ua + (10 + L) * ca, wa),
            q.lineTo(ua + L * ca, wa),
            q.fill());
        }
      }
      if (!a && e.weather === "sol" && (($ > 6.4 && $ < 9.5) || ($ > 15.5 && $ < 18.4))) {
        q.globalCompositeOperation = "screen";
        const L = $ < 12,
          N = L
            ? Math.min(1, ($ - 6.4) * 2) * Math.min(1, 9.5 - $)
            : Math.min(1, $ - 15.5) * Math.min(1, (18.4 - $) * 1.5),
          ea = L ? "255,226,190" : "255,190,120",
          ua = L ? 1 : -1,
          X = o / 1e3;
        for (let wa = 0; wa < 4; wa++) {
          const Ta = (((wa * 0.3 + X * 0.006) % 1.3) - 0.15) * n,
            ba = n * (0.06 + (wa % 2) * 0.05);
          ((q.fillStyle = `rgba(${ea},${0.07 * N * (0.6 + 0.4 * Math.sin(X * 0.5 + wa))})`),
            q.beginPath(),
            q.moveTo(Ta, 0),
            q.lineTo(Ta + ba, 0),
            q.lineTo(Ta + ba + ua * t * 0.5, t),
            q.lineTo(Ta + ua * t * 0.5, t),
            q.fill());
        }
      }
      if (
        ((q.globalCompositeOperation = "lighter"),
        !a && e.season < 2 && m > 0.35 && e.weather === "sol")
      )
        for (const L of po) {
          const N = (Math.sin(o / 400 + L.p * 3) + 1) / 2,
            ea = (L.x - $a.x) * ca,
            ua = (L.y - $a.y) * ca,
            X = q.createRadialGradient(ea, ua, 0, ea, ua, ca * 5);
          (X.addColorStop(0, `rgba(220,255,120,${N})`),
            X.addColorStop(0.3, `rgba(180,255,90,${N * 0.4})`),
            X.addColorStop(1, "rgba(180,255,90,0)"),
            (q.fillStyle = X),
            q.fillRect(ea - ca * 5, ua - ca * 5, ca * 10, ca * 10));
        }
      q.globalCompositeOperation = "source-over";
      const H = q.createRadialGradient(
        n / 2,
        t / 2,
        Math.min(n, t) * 0.35,
        n / 2,
        t / 2,
        Math.hypot(n, t) * 0.6,
      );
      (H.addColorStop(0, "rgba(12,8,24,0)"),
        H.addColorStop(1, `rgba(12,8,24,${0.3 + m * 0.25})`),
        (q.fillStyle = H),
        q.fillRect(0, 0, n, t));
    },
    tr = function (a) {
      q.setTransform(1, 0, 0, 1, 0, 0);
      const o = Ia.width,
        n = Ia.height,
        t = Te() || e.scene === "mine";
      if (!t && e.weather !== "sol") {
        const s = e.weather === "lluvia";
        if (Zo.length < 140)
          for (let r = 0; r < 140; r++)
            Zo.push({ x: Math.random(), y: Math.random(), z: r % 3, v: 0.7 + Math.random() * 0.5 });
        for (const r of Zo)
          if (
            ((r.y += (s ? 1.3 + r.z * 0.35 : 0.08 + r.z * 0.07) * r.v * a),
            (r.x += s ? 0.22 * a : (Math.sin(r.y * 12 + r.v * 9) * 0.02 + 0.01) * a * (1 + r.z)),
            r.y > 1 && ((r.y = 0), (r.x = Math.random())),
            r.x > 1 && (r.x = 0),
            s)
          )
            ((q.strokeStyle = `rgba(200,222,255,${0.25 + r.z * 0.2})`),
              (q.lineWidth = Math.max(1, ca * (0.3 + r.z * 0.2))),
              q.beginPath(),
              q.moveTo(r.x * o, r.y * n),
              q.lineTo(r.x * o - ca * 1.2, r.y * n - ca * (4 + r.z * 2)),
              q.stroke());
          else {
            const m = ca * (0.6 + r.z * 0.55);
            ((q.fillStyle = `rgba(255,255,255,${0.6 + r.z * 0.2})`),
              q.fillRect(r.x * o, r.y * n, m, m));
          }
      }
      if (!t && (e.season === 2 || e.season === 0) && e.weather === "sol") {
        if (!Jo.length)
          for (let s = 0; s < 12; s++)
            Jo.push({ x: Math.random(), y: Math.random(), p: Math.random() * 6 });
        for (const s of Jo) {
          ((s.p += a),
            (s.y += 0.04 * a),
            (s.x += (Math.sin(s.p * 1.5) * 0.03 + 0.01) * a),
            s.y > 1 && ((s.y = 0), (s.x = Math.random())),
            s.x > 1 && (s.x = 0),
            (q.fillStyle = e.season === 2 ? (s.p % 2 > 1 ? "#e8892e" : "#c8501e") : "#ffc0d8"));
          const r = Math.sin(s.p * 4) > 0;
          q.fillRect(s.x * o, s.y * n, ca * (r ? 2 : 1), ca);
        }
      }
    },
    $t = function () {
      if (!e) return;
      ((Ma("date").textContent = `${Oe[e.season]} ${e.day} · ${Et[(e.day - 1) % 7]}`),
        (Ma("clock").textContent = z(e.min)),
        (Ma("money").textContent = e.money.toLocaleString("es-CO") + " G"));
      const a = Ma("stbar");
      ((a.style.width = (e.st / $e()) * 100 + "%"),
        a.classList.toggle("low", e.st < 25),
        (Ma("fatbar").style.width = (e.fat || 0) + "%"));
      const o = Ma("stline").querySelector("span");
      ((o.textContent = e.fat >= 50 ? "Cansado" : "Energía"),
        o.classList.toggle("tired", e.fat >= 50),
        Le());
      const n = Ba.weatherIcon() || e.weather;
      Yn !== n && ((Yn = n), (Ma("wicon").src = pa[n]));
      const t = Math.floor(e.min / 10);
      (t !== Qn && ((Qn = t), (Ma("dial").src = V.url(tc(e.min), 3))),
        Kn !== e.season && ((Kn = e.season), (Ma("sicon").src = pa["s" + e.season])));
      const s = pe[e.tool];
      ((Ma("ticon").src = pa[s.id === "semillas" && e.seeds[e.sel] ? e.sel : s.id]),
        (Ma("tname").textContent = Ba.toolName(s.id, s.n)),
        (Ma("toolsub").textContent =
          s.id === "regadera"
            ? `Agua ${e.water}/${Dt[e.lvl.regadera]}`
            : s.id === "semillas"
              ? e.seeds[e.sel]
                ? `${La[e.sel].n} ×${e.seeds[e.sel]}`
                : "Sin semillas"
              : s.d),
        y());
    },
    Sn = function (a) {
      const o = Math.min(0.05, (a - Xn) / 1e3);
      ((Xn = a),
        sr(o),
        e &&
          (pt(),
          Oa ? (e.min = 360 + Math.floor((((a / 1e3) * 14) % 960) / 5) * 5) : Wa || Os(o),
          Hs(o),
          Zs(o),
          tr(o),
          (Qt -= o),
          Qt <= 0 && ($t(), (Qt = 0.2))),
        Qo > 0 && ((Qo -= o), Qo <= 0 && Ma("toast").classList.remove("on")),
        requestAnimationFrame(Sn));
    },
    Cn = function () {
      const a = matchMedia("(pointer:coarse)").matches || navigator.maxTouchPoints > 0,
        o = !a || (innerWidth >= 1e3 && matchMedia("(hover:hover)").matches),
        n = !o && innerWidth > innerHeight;
      (document.body.classList.toggle("desk", o),
        document.body.classList.toggle("land", n),
        document.body.classList.toggle("wide", o || n));
    },
    $n = function () {
      Cn();
      const a = Ia.getBoundingClientRect(),
        o = Math.min(window.devicePixelRatio || 1, 3);
      ((Ia.width = Math.max(1, Math.round(a.width * o))),
        (Ia.height = Math.max(1, Math.round(a.height * o))));
      const n = document.body.classList.contains("wide"),
        t = n ? (document.body.classList.contains("desk") ? 24 : 18) : 11.5;
      ((ca = Math.max(2, Math.round(Ia.width / (u * t)))),
        (ca = Math.max(2, Math.min(ca, Math.floor(Ia.height / (u * 8.5))))),
        (q.imageSmoothingEnabled = !1));
    },
    jt = function () {
      if (!Fo.fullscreen())
        try {
          document.fullscreenElement
            ? document.exitFullscreen()
            : (
                document.documentElement.requestFullscreen ||
                document.documentElement.webkitRequestFullscreen
              )
                .call(document.documentElement)
                .catch(() =>
                  G(
                    "Este navegador no permite pantalla completa aquí. Abre el juego en su propia pestaña.",
                  ),
                );
        } catch {
          G("Este navegador no permite pantalla completa aquí.");
        }
    },
    nr = function () {
      const a = Ma("title").classList.contains("on")
        ? Ma("title")
        : Ma("dlg").classList.contains("on")
          ? Ma("dlgp")
          : null;
      return a ? [...a.querySelectorAll("button:not([disabled]),input")] : [];
    },
    sr = function (a) {
      const o = navigator.getGamepads ? navigator.getGamepads() : [];
      let n = null;
      for (const H of o)
        if (H && H.connected) {
          n = H;
          break;
        }
      if (!n) return;
      const t = (H) => !!(n.buttons[H] && n.buttons[H].pressed),
        s = n.axes[0] || 0,
        r = n.axes[1] || 0,
        m = {
          up: t(12) || r < -0.5,
          down: t(13) || r > 0.5,
          left: t(14) || s < -0.5,
          right: t(15) || s > 0.5,
          a: t(0),
          b: t(1),
          x: t(2),
          y: t(3),
          lb: t(4) || t(6),
          rb: t(5) || t(7),
          start: t(9),
          back: t(8),
        },
        $ = (H) => m[H] && !Xt[H];
      (m.up || m.down || m.left || m.right || m.a || m.start) && Q.init();
      const j = nr();
      if (j.length) {
        ((ne = {}), (ko -= a));
        let H = j.indexOf(document.activeElement);
        const L = m.up || m.left ? -1 : m.down || m.right ? 1 : 0,
          N = document.activeElement;
        if (
          (L && N && N.type === "range" && (m.left || m.right) && ko <= 0
            ? ((N.value = +N.value + (m.right ? 0.05 : -0.05)),
              N.dispatchEvent(new Event("input")),
              (ko = 0.12))
            : L &&
              ko <= 0 &&
              ((H = H < 0 ? 0 : (H + L + j.length) % j.length),
              j[H].focus(),
              j[H].scrollIntoView({ block: "nearest" }),
              (ko = 0.18),
              Q.sfx("blip")),
          L || (ko = 0),
          $("a"))
        ) {
          const ea =
            document.activeElement && j.includes(document.activeElement)
              ? document.activeElement
              : j[0];
          ea && ea.click && ea.click();
        }
        if ($("b") && Ma("dlg").classList.contains("on")) {
          const ea = Ma("dlgp").querySelector(".btns .b");
          ea && ea.click();
        }
      } else
        !Wa &&
          !Oa &&
          ((ne = { up: m.up, down: m.down, left: m.left, right: m.right }),
          $("a") && kt(),
          !m.a && Xt.a && bt(),
          ($("x") || $("rb") || $("b")) && xt(),
          $("lb") && vn(),
          ($("y") || $("start")) && P());
      Xt = m;
    },
    ro = function () {
      document.querySelectorAll(".d.on").forEach((a) => a.classList.remove("on"));
    },
    jn = function (a, o, n) {
      const t = Ma(a);
      (t.addEventListener("pointerdown", (s) => {
        (s.preventDefault(), Q.init(), t.classList.add("on"), o());
      }),
        ["pointerup", "pointercancel", "pointerleave"].forEach((s) =>
          t.addEventListener(s, () => {
            (t.classList.remove("on"), n && n());
          }),
        ));
    },
    lo = function () {
      ((Oa = !0), T(!0), (Wa = !0), Ma("dlg").classList.remove("on"));
      const a = x(),
        o = Ma("title");
      ((o.querySelector(".tb").innerHTML =
        `${a ? '<button class="b pri" id="tC">Continuar</button>' : ""}<button class="b${a ? "" : " pri"}" id="tN">Nueva partida</button><button class="b" id="tH">Cómo jugar</button><button class="b" id="tO">Opciones</button>`),
        o.classList.add("on"),
        document.body.classList.add("ontitle"));
      const n = () => {
        (o.classList.remove("on"),
          document.body.classList.remove("ontitle"),
          (Oa = !1),
          _o(),
          (po = []),
          (Go = []),
          (Zo = []),
          (Jo = []));
      };
      (a &&
        (Ma("tC").onclick = () => {
          (Q.init(),
            Q.sfx("menu"),
            b("", () => {
              (n(), d(), Sa(), G(`${Oe[e.season]} ${e.day}. ¡Bienvenido de vuelta!`));
            }));
        }),
        (Ma("tN").onclick = () => {
          (Q.init(), Q.sfx("menu"));
          const t = () =>
            b("", () => {
              (n(),
                T(!1),
                k(),
                setTimeout(
                  () =>
                    h(
                      "Doña Rosa",
                      "¡Bienvenido al valle! Tu abuelo te dejó esta granja. Limpia el campo, siembra estos nabos y ven a verme a la tienda cuando quieras.",
                      [{ t: "¡Gracias!", f: () => vs() }],
                      pa.rosa,
                    ),
                  500,
                ));
            });
          a
            ? (o.classList.remove("on"),
              ya("<h2>¿Empezar de nuevo?</h2><p>Se borrará tu partida guardada.</p>", [
                { t: "Sí, empezar", f: t },
                { t: "Volver", f: lo },
              ]))
            : t();
        }),
        (Ma("tH").onclick = () => {
          (Q.init(), o.classList.remove("on"), ha(!0));
        }),
        (Ma("tO").onclick = () => {
          (Q.init(), o.classList.remove("on"), na(!0));
        }));
    };
  const u = 16,
    xe = 86,
    Ce = 20,
    At = "valle-sereno-v1",
    Oe = ["Primavera", "Verano", "Otoño", "Invierno"],
    Et = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
    An = { sol: "Soleado", lluvia: "Lluvia", nieve: "Nieve" },
    rr = ["primavera", "verano", "otono", "invierno"],
    La = Za.crops,
    pe = Za.tools,
    Tt = 10,
    qt = 1500,
    En = {
      C: 1,
      cwall: 1,
      palm: 1,
      tree: 1,
      fence: 1,
      rock: 1,
      weed: 1,
      water: 1,
      bld: 1,
      bush: 1,
      lamp: 1,
      trough: 1,
      bench: 1,
      branch: 1,
      stump: 1,
      incub: 1,
      W: 1,
      w: 1,
      c: 1,
      B: 1,
      T: 1,
      S: 1,
      t: 1,
      X: 1,
      K: 1,
      F: 1,
      Q: 1,
      H: 1,
      I: 1,
    },
    io = [
      { id: "casa", x: 2, y: 1, w: 5, h: 3 },
      { id: "caja", x: 8, y: 3, w: 1, h: 1 },
      { id: "tienda", x: 11, y: 1, w: 3, h: 2 },
      { id: "establo", x: 20, y: 7, w: 4, h: 3, spr: "establo" },
      { id: "gallinero", x: 15, y: 1, w: 4, h: 3, spr: "gallinero" },
      { id: "herreria", x: 28, y: 1, w: 4, h: 3, spr: "herreria" },
      { id: "ganaderia", x: 33, y: 1, w: 5, h: 3, spr: "ganaderia" },
      { id: "ayunt", x: 44, y: 1, w: 6, h: 3, spr: "ayunt" },
      { id: "casaL", x: 30, y: 7, w: 4, h: 3, spr: "casaL" },
      { id: "casaT", x: 50, y: 7, w: 4, h: 3, spr: "casaT" },
      { id: "super", x: 57, y: 1, w: 5, h: 3, spr: "super", d: 1 },
      { id: "clinica", x: 63, y: 1, w: 4, h: 3, spr: "clinica", d: 1 },
      { id: "iglesia", x: 70, y: 1, w: 6, h: 3, spr: "iglesia", d: 1 },
      { id: "biblio", x: 78, y: 1, w: 5, h: 3, spr: "biblio", d: 1 },
      { id: "taberna", x: 58, y: 7, w: 5, h: 3, spr: "taberna", d: 1 },
      { id: "carpin", x: 66, y: 7, w: 5, h: 3, spr: "carpin", d: 1 },
      { id: "casaA", x: 72, y: 7, w: 4, h: 3, spr: "casaA", d: 1 },
      { id: "casaB", x: 79, y: 7, w: 4, h: 3, spr: "casaB", d: 1 },
      { id: "mina", x: 8, y: 2, w: 3, h: 3, spr: "mina", d: 1, scene: "hill" },
    ],
    Tn = [
      "WWWWWWWWWW",
      "WwWWcWwWWW",
      "WBBffffTSW",
      "WBBffffffW",
      "WfffttfffW",
      "WfffrrfffW",
      "WfffrrfffW",
      "XXXXDXXXXX",
    ],
    Ao = 10,
    co = 8,
    qn = Za.quests,
    Ia = document.getElementById("cv"),
    q = Ia.getContext("2d"),
    fo = document.createElement("canvas"),
    Qe = fo.getContext("2d");
  let Ko = null,
    uo = null;
  const Gn = V.cnv(Ao * 16, co * 16),
    ho = Gn.getContext("2d"),
    Ma = (a) => document.getElementById(a),
    He = Za.looks,
    lr = Jt(He.farmer),
    ir = Jt(He.rosa);
  for (const a in He) a !== "farmer" && a !== "rosa" && (V.npcs[a] = Jt(He[a]));
  let e = null,
    C = null,
    ca = 3,
    $a = { x: 0, y: 0 },
    Wa = !0,
    ne = {},
    Qo = 0,
    Oa = !1,
    Gt = 0,
    Ha = null,
    Eo = [],
    To = [],
    mo = 0,
    zt = 0,
    Xo = 0,
    qo = -1,
    bo = !1,
    po = [],
    Go = [],
    Jo = [],
    Zo = [],
    Lt = !1,
    Pt = "";
  const Ro = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] },
    zo = () => e.scene === "house",
    Te = () => e.scene === "house" || e.scene === "in",
    pa = {},
    zn = Za.dialogue.rosa,
    cr = Za.dialogue.rosaSeason;
  let Ln = "",
    Lo = 0;
  const le = Za.items,
    ye = Za.ores,
    ee = () => ((e.year - 1) * 4 + e.season) * 30 + e.day,
    $e = () => 100 + [0, 30, 60][e.house || 0] + Object.keys(e.berry || {}).length * 10,
    fr = (a, o) => a >= 1 && a <= 17 && o >= 7 && o <= 18,
    Pn = (a, o) => a >= 38 && a <= 49 && o >= 5 && o <= 12,
    We = { x0: 42, y0: 8, x1: 45, y1: 10 },
    ve = Za.npcs;
  let Be = [],
    Qa = null,
    Ba = null,
    se = null;
  const Dn = Za.dialogue.animalNames;
  let Xa = null;
  const Dt = [0, 20, 40, 60, 90],
    On = Za.toolUpgrades.costs,
    dr = Za.toolUpgrades.text,
    Hn = Za.houseUpgrades,
    Ot = Za.festivals;
  let go = [],
    Ht = 0,
    at = 0;
  const ur = {
      minero: () => (e.stats.mineFloor || 0) >= 10,
      lector: () => Object.keys(e.books || {}).length >= Nt.length,
      recolector: () => (e.stats.forage || 0) >= 50,
      vecindario: () => ve.every((a) => e.talk[a.id]),
      primera: () => (e.stats.harvested || 0) >= 1,
      cien: () => (e.stats.crops || 0) >= 100,
      g10: () => e.total >= 1e4,
      g50: () => e.total >= 5e4,
      g200: () => e.total >= 2e5,
      corral: () => e.hens.length >= 4,
      ganadero: () =>
        e.animals.some((a) => a.type === "vaca") && e.animals.some((a) => a.type === "oveja"),
      pez: () => (e.stats.pezL || 0) >= 1,
      oro: () => (e.stats.oro || 0) >= 1,
      forja: () => e.lvl.azada >= 3 && e.lvl.regadera >= 3 && e.lvl.martillo >= 3,
      amigo: () => ve.some((a) => (e.fr[a.id] || 0) >= 100),
      boda: () => !!(e.rom && e.rom.spouse),
      familia: () => !!(e.rom && e.rom.child),
      todos: () => ve.every((a) => (e.fr[a.id] || 0) >= 50),
      fiesta: () => (e.stats.fests || 0) >= 4,
      hogar: () => (e.house || 0) >= 2,
      chef: () => Ba.ach.chef(),
      duendes: () => Ba.ach.duendes(),
      bendita: () => Ba.ach.bendita(),
      fiestero: () => Ba.ach.fiestero(),
    },
    Xe = Za.achievements.map((a) => [a.id, a.n, a.d, ur[a.id]]),
    Po = (a, o) => (a.s === -1 ? o < 3 : a.s === o),
    hr = (a) => (a.s === -1 ? "primavera a otoño" : Oe[a.s]),
    mr = { azada: 1, regadera: 1, hoz: 1 },
    Bn = [8, 16, 32],
    Do = () => Bn[e.bagLv || 0];
  let he = null;
  const In = {};
  let me = [],
    Bt = "";
  const It = Za.shops,
    Nn = Za.forage,
    Fn = Za.mine,
    Nt = Za.books,
    Ft = () => (e.day - 1) % 7;
  let Ya = null,
    de = 86,
    re = 20,
    yo = null,
    vo = new Set();
  const Je = {},
    te = { hill: null, beach: null, mine: { map: null, floor: 0, gen: 0 } },
    Ze = () => (e.scene === "mine" ? "cave" : e.scene === "beach" ? "sand" : "grass"),
    Wt = (a, o) =>
      Be.find(
        (n) => n.vis && n.scene === e.scene && Math.abs(n.x - a) < 12 && Math.abs(n.y - o) < 12,
      ),
    ue = {
      coop: { g: 3e3, w: 150, t: "Gallinero más grande", d: "Hasta 10 gallinas." },
      barn: { g: 5e3, w: 300, t: "Establo más grande", d: "Hasta 10 vacas y ovejas." },
    },
    Wn = {},
    Ie = (a) => [
      parseInt(a.slice(1, 3), 16),
      parseInt(a.slice(3, 5), 16),
      parseInt(a.slice(5, 7), 16),
    ],
    we = (a, o, n) => [
      a[0] + (o[0] - a[0]) * n,
      a[1] + (o[1] - a[1]) * n,
      a[2] + (o[2] - a[2]) * n,
    ],
    br = [
      ["#2f6a2c", "#468e3a", "#5aa846", "#72bd54", "#94d46a"],
      ["#285e28", "#3c7f34", "#4f9840", "#66ae4c", "#86c85c"],
      ["#6a4e1e", "#8a682a", "#a8843a", "#c29e4e", "#d9b866"],
      ["#aebccb", "#c8d3de", "#dde5ee", "#eef3f8", "#ffffff"],
    ],
    pr = [
      ["#8a6640", "#a8834e", "#c09c66", "#d4b480", "#e8cfa0"],
      ["#8a6640", "#a8834e", "#c09c66", "#d4b480", "#e8cfa0"],
      ["#7e5e3a", "#9c7a4a", "#b49262", "#c8aa7c", "#ddc49a"],
      ["#8c8278", "#a89e94", "#c0b8ae", "#d6d0c8", "#ece8e2"],
    ],
    gr = ["#4a2c16", "#64401f", "#7e552c", "#97693a", "#b4854e"],
    yr = ["#26160c", "#352012", "#452c1a", "#583a24", "#86684e"],
    Vt = [
      ["#1e3e1c", "#284c24", "#32582c", "#40683a"],
      ["#1a381a", "#244622", "#2e522a", "#3a6034"],
      ["#3e3418", "#4c4020", "#5a4c28", "#6a5a34"],
      ["#98a6b4", "#aab8c4", "#bcc8d2", "#d0dae2"],
    ],
    vr = ["#5e5034", "#8a7a50", "#b8a676", "#d4c494", "#e6d8ac"],
    kr = ["#7a8696", "#98a6b6", "#b8c4d2", "#d0dae4", "#e6edf4"];
  let Ut = null,
    ka = null,
    Oo = [],
    Ho = [];
  const Ea = V.h3,
    xr = [
      [1, 0, 1],
      [-1, 0, 1],
      [0, 1, 1],
      [0, -1, 1],
      [2, 0, 2],
      [-2, 0, 2],
      [0, 2, 2],
      [0, -2, 2],
      [2, 1, 2],
      [-2, -1, 2],
      [3, 0, 3],
      [-3, 0, 3],
      [0, 3, 3],
      [0, -3, 3],
      [2, 2, 3],
      [-2, 2, 3],
      [2, -2, 3],
      [-2, -2, 3],
    ],
    Vn = "#2b1a10",
    Ve = document.createElement("canvas"),
    Bo = Ve.getContext("2d");
  let Io = [];
  const qe = document.createElement("canvas"),
    je = qe.getContext("2d");
  let et = [],
    _t = 0,
    Un = {},
    Yt = null,
    Kt = null;
  const _n = {},
    Ue = [
      [0, "#323c7a"],
      [5.6, "#323c7a"],
      [6.2, "#7a6aa0"],
      [7, "#f0c4b4"],
      [8.4, "#ffffff"],
      [15.6, "#ffffff"],
      [17, "#ffe2b4"],
      [18.1, "#f0a07e"],
      [19.1, "#8a6ca4"],
      [20.2, "#3a4484"],
      [26, "#323c7a"],
    ];
  let Yn = "",
    Kn = -1,
    Qn = -1,
    Xn = performance.now(),
    Qt = 0;
  addEventListener("resize", Cn);
  let Xt = {},
    ko = 0;
  (addEventListener("gamepadconnected", (a) => {
    G("Mando conectado: A usar · X herramienta · Y bolsa · B volver");
  }),
    document.querySelectorAll(".d").forEach((a) => {
      const o = a.dataset.d;
      a.addEventListener("pointerdown", (t) => {
        (t.preventDefault(), Q.init(), (ne = {}), (ne[o] = 1), ro(), a.classList.add("on"));
        try {
          a.releasePointerCapture(t.pointerId);
        } catch {}
      });
      const n = (t) => {
        (t.preventDefault(), (ne[o] = 0), a.classList.remove("on"));
      };
      (a.addEventListener("pointerup", n),
        a.addEventListener("pointercancel", n),
        a.addEventListener("pointerleave", n));
    }),
    Ma("dpad").addEventListener("pointermove", (a) => {
      if (a.pointerType === "mouse" && !a.buttons) return;
      const o = document.elementFromPoint(a.clientX, a.clientY),
        n = o && o.closest(".d");
      n && !ne[n.dataset.d] && ((ne = {}), (ne[n.dataset.d] = 1), ro(), n.classList.add("on"));
    }),
    jn("bA", kt, bt),
    Ma("quest").addEventListener("pointerdown", (a) => {
      (a.preventDefault(), (Lo = Lo > 0 ? 0 : 6), y());
    }),
    jn("bB", xt),
    (Ma("bag").onclick = () => {
      (Q.init(), !Wa && !Oa && P());
    }));
  const ot = {
    ArrowUp: "up",
    KeyW: "up",
    ArrowDown: "down",
    KeyS: "down",
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
  };
  (addEventListener("keydown", (a) => {
    Q.init();
    const o = Ma("dlg").classList.contains("on") || Ma("title").classList.contains("on");
    if (ot[a.code]) o || ((ne[ot[a.code]] = 1), a.preventDefault());
    else if (!a.repeat && (a.code === "KeyZ" || a.code === "Space" || a.code === "Enter"))
      o || (kt(), a.preventDefault());
    else if (a.code === "KeyX" || a.code === "KeyE") xt();
    else if (a.code === "KeyQ") vn();
    else if (a.code === "KeyF") jt();
    else if (a.code === "KeyC" || a.code === "Escape")
      if (Ma("dlg").classList.contains("on")) {
        const n = Ma("dlgp").querySelector(".btns .b");
        n && n.click();
      } else !Wa && !Oa && P();
  }),
    addEventListener("keyup", (a) => {
      (ot[a.code] && (ne[ot[a.code]] = 0),
        (a.code === "KeyZ" || a.code === "Space" || a.code === "Enter") && bt());
    }),
    addEventListener("blur", () => {
      ((ne = {}), ro());
    }),
    new ResizeObserver($n).observe(Ia),
    (() => {
      const a = document.documentElement.style;
      for (const o in V.frames)
        (a.setProperty("--f-" + o, `url(${V.url(V.frames[o], 3)})`),
          a.setProperty("--f2-" + o, `url(${V.url(V.frames[o], 2)})`));
      for (const o in V.orbs) a.setProperty("--o-" + o, `url(${V.url(V.orbs[o], 4)})`);
    })(),
    location.search.includes("debug") &&
      (window.__vs = {
        get G() {
          return e;
        },
        get P() {
          return C;
        },
        get npcs() {
          return Be;
        },
        get fishing() {
          return Xa;
        },
        sleep: (a) => A(a),
        get R() {
          return Qa;
        },
        get P4() {
          return Ba;
        },
      }),
    (Ma("logoimg").src = V.url(oc(), 4)),
    (se = bc({
      get G() {
        return e;
      },
      get P() {
        return C;
      },
      ctx: q,
      AUD: Q,
      toast: G,
      float: U,
      emit: ta,
      lift: Pe,
      shipValue: ht,
      checkQuest: i,
      dayId: ee,
      fillTrough: Da,
      animalAct: fa,
      incubate: rn,
      tool: () => pe[e.tool].id,
      demo: () => Oa,
    })),
    (Ba = cc({
      get G() {
        return e;
      },
      get P() {
        return C;
      },
      ctx: q,
      NPCS: ve,
      ICON: pa,
      AUD: Q,
      CROPS: La,
      ITEMS: le,
      WNAME: An,
      say: h,
      dialog: ya,
      toast: G,
      addFr: D,
      dayId: ee,
      wd: Ft,
      float: U,
      emit: ta,
      save: k,
      stat: R,
      checkAch: Le,
      powerBerry: Ke,
      itemName: oa,
      nextFest: on,
      $: Ma,
      fireworks: (a) => {
        at = a;
      },
    })),
    (Qa = nc({
      get G() {
        return e;
      },
      NPCS: ve,
      ICON: pa,
      AUD: Q,
      say: h,
      dialog: ya,
      fade: b,
      toast: G,
      addFr: D,
      dayId: ee,
      float: U,
      emit: ta,
      save: k,
      checkAch: Le,
      giftPick: xa,
      $: Ma,
    })),
    V.shopBack(),
    V.shopFront(),
    _s(),
    v(),
    $n(),
    lo(),
    requestAnimationFrame(Sn));
}
