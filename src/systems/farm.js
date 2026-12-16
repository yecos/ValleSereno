// Terreno de la granja, incubadora, huevos y mascota.
// Extraído de game.js; los nombres internos siguen minificados.
import { Q } from '../audio/audio.js';
import { Fo } from '../platform/platform.js';
import { st } from '../render/color.js';
import { V } from '../render/sprites.js';
import { STATE } from '../core/store.js';
import { k } from '../core/save.js';
import { $e, Do, En, In, La, Ma, Ro, Wt, Xe, ee, pa, u, ve } from '../core/state.js';
import { $o } from './mine-and-fishing.js';
import { so } from '../ui/building-menus.js';
import { G, R, U, b, h, ta, va, ya } from '../ui/dialogs.js';
import { B, D, E, i, oa } from '../world/doors-and-sleep.js';

export const Le = function () {
      if (!(!STATE.e || STATE.Oa)) {
        for (const [a, o] of Xe)
          if (!STATE.e.ach[a] && Xe.find((n) => n[0] === a)[3]()) {
            ((STATE.e.ach[a] = ee()),
              Fo.achievement(a),
              Q.sfx("mision"),
              G(`Logro desbloqueado: ${o}`),
              ta("spark", STATE.C.x, STATE.C.y - 14, 10));
            return;
          }
      }
    };

export const tn = function () {
      const a = Xe.filter((o) => STATE.e.ach[o[0]]).length;
      ya(
        `<h2>Logros</h2><p class="foot">${a} de ${Xe.length} desbloqueados</p><ul class="ach">${Xe.map(([o, n, t]) => `<li class="${STATE.e.ach[o] ? "on" : ""}"><b>${n}</b><small>${t}</small></li>`).join("")}</ul>`,
        [{ t: "Cerrar" }],
      );
    };

export const us = function () {
      const a = Xe.filter((s) => STATE.e.ach[s[0]]).length,
        o = ve.reduce((s, r) => s + E(r.id), 0),
        n =
          Math.min(40, Math.floor(STATE.e.total / 2e4)) +
          a * 3 +
          STATE.e.animals.length * 2 +
          STATE.e.hens.length +
          Math.floor(o / 2) +
          (STATE.e.house || 0) * 3 +
          (STATE.e.rom && STATE.e.rom.spouse ? 8 : 0) +
          (STATE.e.rom && STATE.e.rom.child ? 6 : 0),
        t =
          n >= 170
            ? "Leyenda del valle"
            : n >= 120
              ? "Gran granjero"
              : n >= 70
                ? "Buen granjero"
                : "Aprendiz con corazón";
      return (
        (STATE.e.ended = !0),
        `<h2>Carta del abuelo</h2><p>Querido nieto: han pasado tres años desde que te dejé la granja. Los vecinos me escriben y me cuentan todo.</p>
    <ul class="cal"><li>Ganancias totales: <b>${STATE.e.total.toLocaleString("es-CO")} G</b></li><li>Logros: <b>${a} de ${Xe.length}</b></li><li>Animales: <b>${STATE.e.animals.length + STATE.e.hens.length}</b></li><li>Corazones con los vecinos: <b>${o}</b></li></ul>
    ${STATE.Qa.evalLine() ? `<p>${STATE.Qa.evalLine()}</p>` : ""}<p>Para mí eres: <b class="rank">${t}</b></p><p>Gracias por cuidar esta tierra. Ahora es tuya para siempre. Sigue sembrando.</p>`
      );
    };

export const nn = function (a) {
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
    };

export const ft = function (a, o, n, t = Math.random) {
      let s = 0,
        r = 0;
      for (; s < o + n && r++ < 500;) {
        const m = 1 + Math.floor(t() * 17),
          $ = 7 + Math.floor(t() * 12);
        a[$][m].k === "grass" && ((a[$][m] = s < n ? { k: "stump" } : { k: "branch" }), s++);
      }
    };

export const dt = function (a) {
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
    };

export const Co = function (a) {
      const o = (n) => n === "path" || n === "bridge" || n === "stone" || n === "exit";
      for (let n = 0; n < a.length; n++)
        for (let t = 0; t < a[0].length; t++)
          a[n][t].k === "tree" &&
            ((n >= 1 && o(a[n - 1][t].k)) || (n >= 2 && o(a[n - 2][t].k))
              ? (a[n][t] = { k: "bush", g: a[n][t].g })
              : [-2, -1, 1, 2].some((s) => a[n][t + s] && a[n][t + s].k === "exit") &&
                (a[n][t] = { k: "bush", g: a[n][t].g }));
    };

export const sn = function (a) {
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
    };

export const ut = function (a) {
      return La[a]
        ? In[a] || (In[a] = V.cropIcon(La[a]))
        : V.ICON5[a] ||
            V.ICON3[a.replace(/[BOF]$/, "")] ||
            V.ICON4[a] ||
            V.ICONS[a] ||
            V.ICON3.leche;
    };

export const Pe = function (a) {
      ((STATE.C.hold = a), Q.sfx("huevo"));
    };

export const ht = function (a, o = 1) {
      const n = B(a) * o;
      return (
        (STATE.e.ship += n),
        (STATE.e.shipN += o),
        R("shipped", o),
        La[a] && R("crops", o),
        (STATE.e.seasonShip = (STATE.e.seasonShip || 0) + o),
        n
      );
    };

export const hs = function () {
      return STATE.C.hold
        ? va() >= Do()
          ? (Q.sfx("error"),
            G(
              `La mochila está llena (${Do()}). Envía cosas o compra una mochila más grande con Doña Rosa.`,
            ),
            !0)
          : ((STATE.e.bag[STATE.C.hold] = (STATE.e.bag[STATE.C.hold] || 0) + 1),
            U(STATE.C.x, STATE.C.y - 24, `${oa(STATE.C.hold)} a la mochila`),
            (STATE.C.hold = null),
            Q.sfx("blip"),
            !0)
        : !1;
    };

export const rn = function (a, o) {
      return STATE.C.hold !== "huevo"
        ? G("La incubadora solo recibe huevos.")
        : STATE.e.incub
          ? G("Ya hay un huevo incubándose.")
          : STATE.e.hens.length + STATE.e.chicks.length >= (STATE.e.coopCap || 6)
            ? G(`El gallinero está lleno (${STATE.e.coopCap || 6} gallinas). Gonzalo puede ampliarlo.`)
            : ((STATE.e.incub = { until: ee() + 3 }),
              (STATE.C.hold = null),
              Q.sfx("sembrar"),
              U(a, o - 10, "Nacerá en 3 días"));
    };

export const ms = function (a, o, n) {
      const t = STATE.C.hold,
        s = a * u + 8,
        r = o * u + 8,
        m = Wt(s, r);
      if (m) {
        if (STATE.e.gift[m.d.id] === ee()) return G(`Ya le diste un regalo a ${m.d.n} hoy.`);
        (bs(m, t), (STATE.C.hold = null));
        return;
      }
      if (n.k === "bld" && n.b === "caja") {
        const j = ht(t);
        ((STATE.C.hold = null),
          Q.sfx("moneda"),
          ta("spark", s, r - 4, 8),
          U(s, r - 10, `+${j} G mañana`, "#ffe27a"),
          i());
        return;
      }
      if (STATE.e.horse && !STATE.C.ride && Math.abs(STATE.e.horse.x - s) < 16 && Math.abs(STATE.e.horse.y - r) < 14) {
        const j = ht(t);
        ((STATE.C.hold = null),
          Q.sfx("moneda"),
          U(STATE.e.horse.x, STATE.e.horse.y - 22, `Alforjas: +${j} G mañana`, "#ffe27a"));
        return;
      }
      if (n.k === "incub") return rn(s, r);
      if (n.k === "bld" && n.b === "duendes") return ((STATE.C.hold = null), STATE.Ba.giveSprite(t));
      if (n.k === "water" && STATE.e.scene === "hill" && STATE.Ba.offer(t, s, r)) {
        STATE.C.hold = null;
        return;
      }
      if (n.k === "water")
        return (
          (STATE.C.hold = null),
          Q.sfx("agua"),
          ta("water", s, r, 10),
          U(s, r - 10, "Lo lanzaste al agua")
        );
      if (
        STATE.e.scene === "farm" &&
        !En[n.k] &&
        n.k !== "bld" &&
        !(n.k === "soil" && n.crop) &&
        !STATE.e.ground.some((j) => j.x === a && j.y === o)
      ) {
        (STATE.e.ground.push({ x: a, y: o, id: t }), (STATE.C.hold = null), Q.sfx("tierra"));
        return;
      }
      (Q.sfx("error"), G("No puedes soltarlo aquí. Usa Herr. para guardarlo en la mochila."));
    };

export const bs = function (a, o, n) {
      const t = a.d;
      STATE.e.gift[t.id] = ee();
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
    };

export const Ke = function (a, o) {
      return STATE.e.berry[a]
        ? !1
        : ((STATE.e.berry[a] = 1),
          (STATE.e.st = Math.min($e(), STATE.e.st + 10)),
          Q.sfx("mision"),
          ta("spark", STATE.C.x, STATE.C.y - 14, 16),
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
    };

export const ps = function () {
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
                    ((STATE.e.min += 60),
                      (STATE.e.st = $e()),
                      (STATE.e.fat = 0),
                      R("baths"),
                      (STATE.Wa = !1),
                      U(STATE.C.x, STATE.C.y - 22, "Como nuevo", "#a8ff8a"));
                  },
                  700,
                ));
            },
          },
          { t: "Ahora no" },
        ],
      );
    };

export const gs = function () {
      const a = STATE.e.dog;
      if ((Q.sfx("gallina"), a.petted)) return U(a.x, a.y - 14, "¡Guau!");
      ((a.petted = !0), (a.aff = Math.min(100, a.aff + 3)), U(a.x, a.y - 16, "♥", "#ff8aa0"));
    };

export const ys = function (a) {
      const o = STATE.e.horse;
      if (a === "cepillo" && !o.brushed)
        return (
          (o.brushed = !0),
          (o.aff = Math.min(100, o.aff + 3)),
          Q.sfx("arrancar"),
          ta("spark", o.x, o.y - 10, 8),
          U(o.x, o.y - 24, "♥", "#ff8aa0")
        );
      ((STATE.C.ride = !0),
        (STATE.C.x = o.x),
        (STATE.C.y = o.y),
        Q.sfx("puerta"),
        G(`Montaste a ${o.name}. Pulsa Usar para bajarte.`));
    };

export const ln = function () {
      const a = STATE.e.horse;
      ((a.x = STATE.C.x), (a.y = STATE.C.y), (STATE.C.ride = !1));
      for (const [o, n] of [
        [0, 14],
        [14, 0],
        [-14, 0],
        [0, -14],
      ])
        if ($o(STATE.C.x + o, STATE.C.y + n)) {
          ((STATE.C.x += o), (STATE.C.y += n));
          break;
        }
      Q.sfx("puerta");
    };

export const vs = function (a) {
      (ya(
        `<h2>Un nuevo amigo</h2><p>Junto a la puerta te espera un cachorro que cuidaba tu abuelo. ¿Cómo se va a llamar?</p><input id="dogname" class="namein" maxlength="12" value="${STATE.e.dog.name}">`,
        [
          {
            t: "Listo",
            f: () => {
              const o = (Ma("dogname").value || "").trim();
              (o && (STATE.e.dog.name = o.replace(/[<>&"']/g, "")), k());
            },
          },
        ],
      ),
        setTimeout(() => {
          const o = Ma("dogname");
          o && o.select();
        }, 50));
    };

export const mt = function (a, o, n) {
      const [t, s] = Ro[STATE.C.dir];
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
    };

export const ks = function (a, o, n) {
      STATE.he = { t: 0, tool: a, lvl: 1 };
    };

export const bt = function () {
      if (!STATE.he) return;
      const a = STATE.he;
      if (((STATE.he = null), STATE.Wa || STATE.e.st <= 0)) return;
      const { x: o, y: n } = so();
      STATE.Ha = { t: 0, dur: 0.3, tool: a.tool, x: o, y: n, done: !1, lvl: a.lvl };
    };

export const xs = function (a) {
      if (!STATE.he) return;
      STATE.he.t += a;
      const o = STATE.e.lvl[STATE.he.tool] || 1,
        n = Math.min(o, 1 + Math.floor(STATE.he.t / 0.45));
      n > STATE.he.lvl && ((STATE.he.lvl = n), Q.sfx("blip"), ta("spark", STATE.C.x, STATE.C.y - 8, 4 + n * 2));
    };
