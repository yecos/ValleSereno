// Establo, gallinero, animales y su dibujo.
// Extraído de main.js sin cambios de lógica; nombres aún minificados.
import { spriteLib } from '../render/sprites.js';

const la = 16,
  Ee = 12,
  { cnv: fc, paint: ls, outline: dc } = spriteLib;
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
      aa = spriteLib.animals,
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
        F.push({ y: g.y * la + 13, f: () => h(spriteLib.egg, g.x * la + 5, g.y * la + 7) });
      F.push({ y: 6 * la + 15, f: () => h(spriteLib.incub[w.incub ? 1 : 0], 9 * la, 6 * la + 1) });
      for (const g of w.hens) {
        const i = Math.abs(g.itx || 0) > 0.2 || Math.abs(g.ity || 0) > 0.2,
          y = !i && Math.sin(v / 260 + g.ix * 3) > 0.55,
          f = spriteLib.hen[g.face || "right"][i ? Math.floor(g.walk || 0) % 2 : y ? 1 : 0];
        F.push({
          y: g.iy + 4,
          f: () => {
            (b(g.ix, g.iy + 4, 9), h(f, g.ix - 6, g.iy - 8));
          },
        });
      }
      for (const g of w.chicks) {
        const i = spriteLib.chicks[g.face || "right"][Math.floor(g.walk || 0) % 2];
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

export { bc };
