// Cocina, diosa/kappa, recetas, concursos y noticias (fase 4).
// Extraído de main.js sin cambios de lógica; nombres aún minificados.
import { GAME_DATA } from '../data/index.js';
import { lt } from '../render/character.js';
import { spriteLib } from '../render/sprites.js';

const Ra = GAME_DATA.phase4,
  ce = 16,
  sc = ["Primavera", "Verano", "Otoño", "Invierno"],
  { paint: Ye, outline: Uo } = spriteLib;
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
  const Z = () => x || (x = spriteLib.url(lt(d), 3));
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
      for (const y in Ge.icons) i[y] = spriteLib.url(Ge.icons[y], 3);
      for (const y of Ra.sprites) i["spr_" + y.id] = spriteLib.url(Ge.sprites[y.id][0], 4);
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

export { cc };
