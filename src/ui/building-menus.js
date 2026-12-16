// Menús de edificios y casa: mejoras, pedidos, platos.
// Extraído de game.js; los nombres internos siguen minificados.
import { Q } from '../audio/audio.js';
import { st } from '../render/color.js';
import { Zi } from '../world/interiors.js';
import { STATE } from '../core/store.js';
import { $e, Hn, It, La, Ma, Nt, Po, Ro, Wn, ee, le, pa, u, ue } from '../core/state.js';
import { Le } from '../systems/farm.js';
import { Va, eo } from '../systems/interactions.js';
import { G, R, U, b, h, ya } from './dialogs.js';
import { hn, to } from '../world/scenes.js';

export const mn = function () {
      const a = Object.entries(La)
          .filter(([, n]) => n.shop === "super" && Po(n, STATE.e.season))
          .map(([n, t]) =>
            Va(
              pa[n],
              `Semillas de ${t.n.toLowerCase()}`,
              `${t.seed} G`,
              `${t.days} días${t.regrow ? " · rebrota cada " + t.regrow : ""} · vende a ${t.sell} G`,
              "s_" + n,
              STATE.e.money >= t.seed,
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
              STATE.e.money >= t,
            ),
          )
          .join("");
      (ya(
        to("gloria", It.super.n, "Pan fresco y semillas especiales de temporada.") +
          (a
            ? `<h3>Semillas especiales</h3>${a}`
            : "<p>Esta estación no tengo semillas especiales.</p>") +
          `<h3>Comida</h3>${o}` +
          STATE.Qa.shopRow(Va),
        [{ t: "Salir" }],
      ),
        eo((n) => {
          const [t, s, r] = n.split("_");
          t === "s"
            ? ((STATE.e.money -= La[s].seed), (STATE.e.seeds[s] = (STATE.e.seeds[s] || 0) + 1), (STATE.e.sel = s))
            : hn(s, +r);
        }, mn));
    };

export const bn = function () {
      const a =
          STATE.e.fat >= 70
            ? "Estás agotado. Duerme temprano hoy, en serio."
            : STATE.e.fat >= 40
              ? "Tienes algo de cansancio acumulado. Un baño en las termales te haría bien."
              : "Estás en muy buena forma.",
        o = [
          ["bebida", 150, "Energía +20 y quita cansancio."],
          ["tonico", 500, "Energía +50 y quita mucho cansancio."],
        ]
          .map(([n, t, s]) => Va(pa[n], le[n].n, `${t} G`, s, n + "_" + t, STATE.e.money >= t))
          .join("");
      (ya(
        to(
          "andres",
          "Clínica del valle",
          `Revisión gratis: energía ${Math.round(STATE.e.st)} de ${$e()}. ${a}`,
        ) + o,
        [{ t: "Salir" }],
      ),
        eo((n) => {
          const [t, s] = n.split("_");
          hn(t, +s);
        }, bn));
    };

export const pn = function () {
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
            STATE.e.money >= n,
            "Pedir",
          ),
        )
        .join("");
      (ya(to("ines", It.taberna.n, "Siéntate, mijo. ¿Qué te sirvo?") + a, [{ t: "Salir" }]),
        eo((o) => {
          const [n, t] = o.split("_");
          ((STATE.e.money -= +t),
            (STATE.e.st = Math.min($e(), STATE.e.st + le[n].eat)),
            n === "plato" && (STATE.e.fat = Math.max(0, STATE.e.fat - 30)),
            R("meals"),
            U(STATE.C.x, STATE.C.y - 22, `+${le[n].eat} energía`, "#a8ff8a"));
        }, pn));
    };

export const gn = function () {
      const a = STATE.e.prayed === ee();
      ya(
        to(
          "ramiro",
          "Iglesia de Valle Sereno",
          STATE.Qa.churchLine() ||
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
                  ((STATE.e.prayed = ee()),
                    (STATE.e.st = Math.min($e(), STATE.e.st + 10)),
                    (STATE.e.fat = Math.max(0, STATE.e.fat - 10)),
                    Q.sfx("dormir"),
                    U(STATE.C.x, STATE.C.y - 22, "Te sientes en paz", "#fff4d8"));
                  const o = STATE.Ba.pray();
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
    };

export const vt = function () {
      STATE.e.books = STATE.e.books || {};
      const a = Nt.map((o, n) =>
        Va(pa.libro, o.t, STATE.e.books[n] ? "Leído" : "", o.x.slice(0, 60) + "…", "b_" + n, !0, "Leer"),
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
                ((STATE.e.books[n] = 1),
                  Q.sfx("blip"),
                  Le(),
                  h(t.t, t.x, [{ t: "Volver", f: vt }, { t: "Salir" }], pa.libro));
              }),
          ));
    };

export const yn = function () {
      const a = Hn[(STATE.e.house || 0) + 1],
        o = a
          ? Va(
              pa.casa,
              a.t,
              `${a.g} G + ${a.wood} madera`,
              a.d,
              "casa",
              STATE.e.money >= a.g && STATE.e.wood >= a.wood,
              "Encargar",
            )
          : Va(pa.casa, "Casa completa", "", "Ya no hay más que ampliar.", "x", !1, "Listo"),
        n =
          (STATE.e.coopCap || 6) < 10
            ? Va(
                pa.hen,
                ue.coop.t,
                `${ue.coop.g} G + ${ue.coop.w} madera`,
                ue.coop.d,
                "coop",
                STATE.e.money >= ue.coop.g && STATE.e.wood >= ue.coop.w,
                "Encargar",
              )
            : "",
        t =
          (STATE.e.barnCap || 6) < 10
            ? Va(
                pa.vaca,
                ue.barn.t,
                `${ue.barn.g} G + ${ue.barn.w} madera`,
                ue.barn.d,
                "barn",
                STATE.e.money >= ue.barn.g && STATE.e.wood >= ue.barn.w,
                "Encargar",
              )
            : "",
        s = Va(
          pa.madera,
          "Madera ×10",
          "500 G",
          `Tienes ${STATE.e.wood}. Mejor córtala tú con el hacha.`,
          "wood",
          STATE.e.money >= 500,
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
            ? ((STATE.e.money -= a.g),
              (STATE.e.wood -= a.wood),
              (STATE.e.house = (STATE.e.house || 0) + 1),
              (STATE.e.st = $e()),
              G("¡Obra terminada! Tu casa quedó más amplia."))
            : r === "coop"
              ? ((STATE.e.money -= ue.coop.g),
                (STATE.e.wood -= ue.coop.w),
                (STATE.e.coopCap = 10),
                G("El gallinero ahora recibe hasta 10 gallinas."))
              : r === "barn"
                ? ((STATE.e.money -= ue.barn.g),
                  (STATE.e.wood -= ue.barn.w),
                  (STATE.e.barnCap = 10),
                  G("El establo ahora recibe hasta 10 animales."))
                : r === "wood" && ((STATE.e.money -= 500), (STATE.e.wood += 10));
        }, yn));
    };

export const no = function (a) {
      return Wn[a] || (Wn[a] = STATE.se && STATE.se.is(a) ? STATE.se.interior(a) : Zi(a));
    };

export const Me = function (a) {
      return STATE.C.ride
        ? (G("Bájate del caballo para entrar."), !0)
        : (STATE.C._going ||
            ((STATE.C._going = !0),
            Q.sfx("puerta"),
            (STATE.e.inRet = { x: STATE.C.x, y: STATE.C.y + 6 }),
            b("", () => {
              ((STATE.e.scene = "in"), (STATE.e.inside = a));
              const o = no(a);
              ((STATE.C.x = 6 * u + 8),
                (STATE.C.y = (o.h - 2) * u + 8),
                (STATE.C.dir = "up"),
                (STATE.C._going = !1),
                (STATE.Wa = !1));
            })),
          !0);
    };

export const Ps = function () {
      STATE.C._going ||
        ((STATE.C._going = !0),
        Q.sfx("puerta"),
        b("", () => {
          ((STATE.e.scene = "farm"),
            (STATE.C.x = STATE.e.inRet ? STATE.e.inRet.x : 40 * u),
            (STATE.C.y = STATE.e.inRet ? STATE.e.inRet.y : 5 * u),
            (STATE.C.dir = "down"),
            (STATE.C._going = !1),
            (STATE.Wa = !1));
        }));
    };

export const so = function () {
      const [a, o] = Ro[STATE.C.dir];
      return { x: Math.floor(STATE.C.x / u) + a, y: Math.floor(STATE.C.y / u) + o };
    };
