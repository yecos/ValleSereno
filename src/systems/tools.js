// Uso de herramientas sobre la tierra, maleza y rocas.
// Extraído de game.js; los nombres internos siguen minificados.
import { Q } from '../audio/audio.js';
import { S } from '../render/character.js';
import { st } from '../render/color.js';
import { Ri } from '../render/furniture.js';
import { STATE } from '../core/store.js';
import { Dt, La, Oe, Po, Te, Wt, Ze, ee, fr, hr, mr, pe, u, ye, zo } from '../core/state.js';
import { Ws } from '../render/terrain.js';
import { Ke, Le, Pe, gs, ks, ln, ms, mt, ps, ys } from './farm.js';
import { Da, Fe, Ka, ae, fa, ra, ze } from './interactions.js';
import { an, en, is, on } from './livestock.js';
import { Me, bn, gn, mn, no, pn, so, vt, yn } from '../ui/building-menus.js';
import { G, R, U, Z, h, ta, va, ya, z } from '../ui/dialogs.js';
import { w } from '../ui/panels.js';
import { A, B, _, i } from '../world/doors-and-sleep.js';
import { Gs, Ts, oo } from '../world/scenes.js';

export const kt = function () {
      if (STATE.Wa || STATE.Ha || STATE.Oa) return;
      const { x: a, y: o } = so(),
        n = Z(a, o),
        t = pe[STATE.e.tool].id;
      if (STATE.e.scene === "in") {
        if (STATE.se.is(STATE.e.inside)) return STATE.se.act(a, o, n);
        const H = no(STATE.e.inside);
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
          }[STATE.e.inside];
          return (Q.sfx("menu"), L());
        }
        return n.k === "X" && STATE.e.inside === "biblio"
          ? vt()
          : n.k === "X" && STATE.e.inside === "iglesia"
            ? gn()
            : n.k === "X" && STATE.e.inside === "taberna"
              ? h("Mesa", "Huele a sopa caliente y a pan recién hecho.", [{ t: "Cerrar" }])
              : void 0;
      }
      if (zo()) {
        const H = Wt(a * u + 8, o * u + 8);
        if (H)
          return ((H.dir = { up: "down", down: "up", left: "right", right: "left" }[STATE.C.dir]), ra(H));
        if (STATE.Qa.houseAct(a, o)) return;
        if (n.k === "B")
          return ya(
            `<h2>Tu cama</h2><p>Son las ${z(STATE.e.min)}. ¿Dormir hasta mañana? La partida se guarda.</p>`,
            [{ t: "Dormir", f: () => A("cama") }, { t: "Todavía no" }],
          );
        if (n.k === "T") return (Q.sfx("blip"), STATE.Ba.tv());
        if (n.k === "K") return (Q.sfx("menu"), STATE.Ba.kitchen());
        if (n.k === "c") {
          const L = on();
          return h(
            "Calendario",
            `${Oe[STATE.e.season]} ${STATE.e.day}, año ${STATE.e.year}. Faltan ${30 - STATE.e.day} días para ${Oe[(STATE.e.season + 1) % 4]}.${L ? ` Próximo festival: ${L.f.n} (${Oe[L.f.s]} ${L.f.d}).` : ""}${STATE.Qa.calText()}`,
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
      if (STATE.Xa) return ae();
      if (STATE.C.ride) return ln();
      if (
        STATE.C.hold &&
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
      const s = STATE.e.ground.findIndex((H) => H.x === a && H.y === o);
      if (s >= 0) {
        (Pe(STATE.e.ground[s].id), STATE.e.ground.splice(s, 1));
        return;
      }
      if (
        STATE.e.horse &&
        Math.abs(STATE.e.horse.x - (a * u + 8)) < 16 &&
        Math.abs(STATE.e.horse.y - (o * u + 8)) < 14
      )
        return ys(t);
      if (n.hot) return ps();
      if (n.k === "forage") {
        (Pe(n.id),
          (STATE.Ya[o][a] = { k: Ze(), g: n.g }),
          R("forage"),
          ta("spark", a * u + 8, o * u + 8, 6),
          Le());
        return;
      }
      if (n.k === "incub")
        return G(
          STATE.e.incub
            ? `Un huevo se incuba: nace en ${STATE.e.incub.until - ee()} días.`
            : "La incubadora. Trae un huevo en las manos para que nazca un pollito.",
        );
      if (n.k === "bld" && n.b === "silo")
        return G(`Silo: ${STATE.e.fodder} de forraje. Córtalo con la hoz o cómpralo con Julián.`);
      const r = Wt(a * u + 8, o * u + 8);
      if (r)
        return ((r.dir = { up: "down", down: "up", left: "right", right: "left" }[STATE.C.dir]), ra(r));
      if (STATE.e.dog && Math.abs(STATE.e.dog.x - (a * u + 8)) < 12 && Math.abs(STATE.e.dog.y - (o * u + 8)) < 12)
        return gs();
      const m = STATE.e.animals.find(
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
          if (STATE.C.hold) {
            const H = STATE.C.hold;
            return ((STATE.C.hold = null), STATE.Ba.giveSprite(H));
          }
          return (Q.sfx("menu"), STATE.Ba.hutMenu());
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
          return STATE.e.min >= 1020
            ? (Q.sfx("error"), G("La tienda de Doña Rosa abre de 6:00 a 17:00."))
            : (Q.sfx("menu"), w());
        if (n.b === "caja") {
          const H = va();
          if (!H) return G("La caja de envíos: deja aquí tu cosecha.");
          let L = 0,
            N = 0;
          for (const [ua, X] of Object.entries(STATE.e.bag)) ((L += X * B(ua)), La[ua] && (N += X));
          ((STATE.e.ship += L), (STATE.e.shipN += H));
          const ea = {};
          for (const ua of ["pluma", "almuerzo"]) STATE.e.bag[ua] && (ea[ua] = STATE.e.bag[ua]);
          ((STATE.e.bag = ea),
            R("shipped", H),
            R("crops", N),
            (STATE.e.seasonShip = (STATE.e.seasonShip || 0) + H),
            Q.sfx("moneda"),
            ta("spark", a * u + 8, o * u + 4, 10),
            U(a * u + 8, o * u - 2, `+${L} G mañana`, "#ffe27a"),
            i());
          return;
        }
      }
      const $ = STATE.e.hens.find((H) => Math.floor(H.x / u) === a && Math.floor(H.y / u) === o);
      if ($)
        return (
          Q.sfx("gallina"),
          $.fed
            ? G("Esta gallina ya comió hoy.")
            : STATE.e.feed <= 0
              ? G("No tienes alimento. Cómpralo con Doña Rosa.")
              : (STATE.e.feed--,
                ($.fed = !0),
                ta("feather", $.x, $.y - 4, 6),
                U($.x, $.y - 12, "¡Co-co!"))
        );
      const j = STATE.e.eggs.findIndex((H) => H.x === a && H.y === o);
      if (j >= 0) {
        (STATE.e.eggs.splice(j, 1), Pe("huevo"), ta("spark", a * u + 8, o * u + 10, 6));
        return;
      }
      if (!(STATE.e.st <= 0)) {
        if (mr[t] && (STATE.e.lvl[t] || 1) > 1) return ks(t);
        STATE.Ha = { t: 0, dur: 0.3, tool: t, x: a, y: o, done: !1, lvl: 1 };
      }
    };

export const Ds = function (a, o, n, t = 1) {
      const s = Z(a, o),
        r = a * u + 8,
        m = o * u + 10,
        $ = Dt[STATE.e.lvl.regadera];
      let j = 0;
      const H = (L) => {
        L && G(L);
      };
      if (n === "regadera" && s.k === "water")
        return (
          (STATE.e.water = $),
          Q.sfx("llenar"),
          ta("water", r, m, 10),
          U(r, m - 8, `Agua ${$}/${$}`, "#bfe6ff")
        );
      if (n === "azada") {
        let L = 0;
        for (const [N, ea] of mt(a, o, t)) {
          const ua = Z(N, ea);
          ua.k === "grass" && STATE.e.scene === "farm" && fr(N, ea)
            ? ((STATE.e.map[ea][N] = { k: "soil", wet: STATE.e.weather === "lluvia" }),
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
        if (STATE.e.water <= 0)
          return (Q.sfx("error"), H("La regadera está vacía. Rellénala en el estanque o el río."));
        let L = 0;
        for (const [N, ea] of mt(a, o, t)) {
          const ua = Z(N, ea);
          ua.k === "soil" &&
            STATE.e.water > 0 &&
            (STATE.e.water--,
            ua.wet || R("watered"),
            (ua.wet = !0),
            L++,
            ta("water", N * u + 8, ea * u + 10, 4));
        }
        L ? ((j = t), Q.sfx("agua")) : (Q.sfx("agua"), ta("water", r, m, 4));
      } else if (n === "martillo")
        if (s.k === "rock" && STATE.e.scene === "mine")
          (Gs(a, o, s),
            (j = [0, 4, 3, 2, 1][STATE.e.lvl.martillo]),
            Q.sfx("roca"),
            ta("rock", r, m, 14),
            (STATE.mo = 0.18));
        else if (s.k === "rock") {
          ((STATE.Ya[o][a] = { k: Ze(), g: s.g }),
            (j = [0, 4, 3, 2, 1][STATE.e.lvl.martillo]),
            Math.random() < 0.015 && Ke("roca", "Dentro de la roca había una baya de poder."),
            R("rocks"),
            Q.sfx("roca"),
            ta("rock", r, m, 14),
            (STATE.mo = 0.18));
          const L = Fe();
          L &&
            (STATE.e.ores[L]++,
            R(L),
            Q.sfx("mision"),
            ta("spark", r, m - 6, 10),
            U(r, m - 12, `¡${ye[L].n}!`, L === "oro" ? "#ffe27a" : "#ffffff"));
        } else
          s.k === "soil" && !s.crop
            ? ((STATE.Ya[o][a] = { k: Ze() }), (j = 1), Q.sfx("martillo"), ta("dirt", r, m))
            : Q.sfx("martillo");
      else if (n === "semillas") {
        const L = STATE.e.sel;
        if (!STATE.e.seeds[L])
          return (
            Q.sfx("error"),
            H("No tienes esas semillas. Abre la Bolsa o visita a Doña Rosa.")
          );
        if (!Po(La[L], STATE.e.season))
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
        (STATE.e.seeds[L]--,
          (j = 1),
          R("planted"),
          Q.sfx("sembrar"),
          U(r, m - 8, `Sembraste ${N} ${La[L].n.toLowerCase()}`));
      } else if (n === "mano") {
        if (s.k === "weed")
          ((STATE.Ya[o][a] = { k: Ze() }), (j = 1), R("weeds"), Q.sfx("arrancar"), ta("weed", r, m, 10));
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
            ? ((STATE.Ya[ua][ea] = { k: Ze() }), L++, R("weeds"), ta("weed", ea * u + 8, ua * u + 10, 6))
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
              ((STATE.e.fodder += N),
              R("fodderCut", N),
              U(r, m - 10, `+${N} forraje al silo`, "#d8f2a8")))
          : Q.sfx("arrancar");
      } else
        n === "hacha"
          ? s.k === "branch"
            ? ((STATE.Ya[o][a] = { k: Ze() }),
              (STATE.e.wood += 1),
              (j = 2),
              Q.sfx("martillo"),
              ta("dirt", r, m, 8),
              U(r, m - 10, "+1 madera"))
            : s.k === "stump"
              ? ((s.hp = (s.hp ?? [0, 3, 2, 1, 1][STATE.e.lvl.hacha]) - 1),
                (j = [0, 4, 3, 2, 1][STATE.e.lvl.hacha]),
                Q.sfx("martillo"),
                ta("dirt", r, m, 10),
                (STATE.mo = 0.12),
                s.hp <= 0 &&
                  ((STATE.Ya[o][a] = { k: Ze() }),
                  (STATE.e.wood += 6),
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
      (j && (j = STATE.Ba.cost(n, j)),
        j && STATE.e.st < 30 && (STATE.e.fat = Math.min(100, STATE.e.fat + j * 1.5)),
        STATE.e.fat >= 100 &&
          !STATE.bo &&
          ((STATE.bo = !0),
          setTimeout(() => {
            ((STATE.bo = !1), A("cansancio"));
          }, 500)),
        j &&
          ((STATE.e.st = Math.max(0, STATE.e.st - j)),
          STATE.e.st <= 0 && !STATE.bo
            ? ((STATE.bo = !0),
              setTimeout(() => {
                ((STATE.bo = !1), A("cansancio"));
              }, 500))
            : STATE.e.st < 20 && STATE.e.st + j >= 20 && G("Estás muy cansado. Come algo o ve a descansar.")),
        Te() || Ws(a, o),
        i(),
        Le());
    };
