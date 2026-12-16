// Romance, matrimonio, bebé e hijos (sprites y sistema).
// Extraído de main.js sin cambios de lógica; nombres aún minificados.
import { GAME_DATA } from '../data/index.js';
import { spriteLib } from '../render/sprites.js';

const Ua = GAME_DATA.romance,
  Ae = 16,
  Jn = ["Primavera", "Verano", "Otoño", "Invierno"],
  { paint: Wo, outline: Vo } = spriteLib;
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

export { Mo, nc };
