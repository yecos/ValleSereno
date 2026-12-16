// Misiones en pantalla, clima, dormir, puertas y colisiones.
// Extraído de game.js; los nombres internos siguen minificados.
import { Q } from '../audio/audio.js';
import { st } from '../render/color.js';
import { STATE } from '../core/store.js';
import { ro } from '../core/loop-and-input.js';
import { k } from '../core/save.js';
import { $e, An, Ce, Et, La, Ma, Oe, Pn, Po, We, ee, io, le, pa, qn, u, xe, ye } from '../core/state.js';
import { ln, us } from '../systems/farm.js';
import { So } from '../systems/livestock.js';
import { G, R, U, b, ta, ya } from '../ui/dialogs.js';
import { g } from '../ui/panels.js';
import { Ms, _o } from './scenes.js';

export const i = function () {
      const a = qn[STATE.e.quest];
      !a ||
        STATE.Oa ||
        (g(a) >= a.n &&
          (STATE.e.quest++,
          (STATE.e.money += a.r),
          Q.sfx("mision"),
          ta("spark", STATE.C.x, STATE.C.y - 14, 14),
          U(
            STATE.C.x,
            STATE.C.y - 22,
            a.r ? `¡Objetivo cumplido! +${a.r} G` : "¡Objetivo cumplido!",
            "#ffe27a",
          )));
    };

export const y = function () {
      const a = qn[STATE.e.quest],
        o = Ma("quest");
      if (!a || STATE.Oa || STATE.Wa) {
        o.classList.remove("on");
        return;
      }
      const n = STATE.e.quest + ":" + g(a);
      (n !== STATE.Ln && ((STATE.Ln = n), (STATE.Lo = 6)),
        (STATE.Lo -= 0.2),
        o.classList.toggle("mini", STATE.Lo <= 0),
        o.classList.add("on"),
        (o.querySelector("b").textContent = a.t),
        (o.querySelector("i").textContent = `${Math.min(g(a), a.n)}/${a.n}`));
    };

export const f = function (a) {
      const o = Math.random();
      return a === 3 ? (o < 0.3 ? "nieve" : "sol") : o < [0.25, 0.15, 0.22][a] ? "lluvia" : "sol";
    };

export const p = function (a) {
      const o = STATE.e.min >= 1440;
      for (let j = 0; j < Ce; j++)
        for (let H = 0; H < xe; H++) {
          const L = STATE.e.map[j][H];
          if (L.k !== "soil") continue;
          const N = L.crop;
          (N && !N.dead && L.wet && N.age < La[N.type].days && N.age++, (L.wet = !1));
        }
      const n = STATE.e.trough === ee();
      Ms(n);
      for (const j of STATE.e.animals)
        j.sick ||
          (n
            ? ((j.aff = Math.min(100, j.aff + 1)),
              j.type === "vaca" ? (j.milk = !0) : (j.wool = Math.min(3, j.wool + 1)))
            : ((j.aff = Math.max(0, j.aff - 4)), (j.milk = !1)),
          (j.petted = !1));
      STATE.se.lay();
      const t = STATE.e.ship;
      ((STATE.e.money += t), (STATE.e.total += t), (STATE.e.ship = 0), (STATE.e.shipN = 0), STATE.e.day++);
      let s = !1;
      if (
        (STATE.e.day > 30 &&
          ((STATE.e.day = 1), STATE.e.season++, (s = !0), STATE.e.season > 3 && ((STATE.e.season = 0), STATE.e.year++)),
        s)
      ) {
        STATE.e.seasonShip = 0;
        for (const j of STATE.e.map)
          for (const H of j) H.crop && !Po(La[H.crop.type], STATE.e.season) && (H.crop.dead = !0);
      }
      fe();
      const r = STATE.e.year === 4 && STATE.e.season === 0 && STATE.e.day === 1 && !STATE.e.ended;
      for (let j = 0; j < 5; j++) {
        const H = 1 + Math.floor(Math.random() * 17),
          L = 7 + Math.floor(Math.random() * (Ce - 8));
        STATE.e.map[L][H].k === "grass" && STATE.e.season !== 3 && (STATE.e.map[L][H] = { k: "weed" });
      }
      if (
        ((STATE.e.weather = STATE.e.tomorrow), (STATE.e.tomorrow = f(STATE.e.season)), STATE.Ba.weather(), STATE.e.weather === "lluvia")
      )
        for (const j of STATE.e.map) for (const H of j) H.k === "soil" && (H.wet = !0);
      ((STATE.e.min = 360),
        (STATE.e.st = Math.round($e() * (a === "cama" ? (o ? 0.75 : 1) : 0.5))),
        (STATE.e.fat = a === "cama" ? (o ? 25 : 0) : 40),
        STATE.C.ride && ln(),
        STATE.e.dog && ((STATE.e.dog.x = 4 * u + 8), (STATE.e.dog.y = 5 * u + 8)),
        (STATE.e.scene = "house"),
        (STATE.C.x = 3 * u + 8),
        (STATE.C.y = 3 * u + 8),
        (STATE.C.dir = "down"),
        R("slept"),
        s ? _o() : (STATE.Lt = !0),
        (STATE.Pt = ""),
        k());
      const m = [];
      (a === "cansancio" &&
        m.push("Te desmayaste de cansancio. Alguien te llevó a casa. Hoy tienes media energía."),
        a === "tarde" && m.push("Te quedaste dormido afuera. Hoy tienes media energía."),
        s &&
          m.push(`¡Comienza ${Oe[STATE.e.season]}! Los cultivos de la estación anterior se marchitaron.`),
        t && m.push(`El comprador pasó por la caja de envíos: ganaste <b>${t} G</b>.`),
        m.push(
          `Clima: ${STATE.Ba.wname() || An[STATE.e.weather]}${STATE.e.weather === "lluvia" ? ". La lluvia regó tus cultivos." : "."}`,
        ),
        STATE.e.animals.some((j) => j.sick) &&
          m.push(
            "Algún animal está enfermo. Dale medicina (la vende Julián) y aliméntalo cada día.",
          ),
        STATE.e.animals.length &&
          !n &&
          m.push("Tus animales no comieron ayer y están tristes. Pon forraje en el comedero."));
      const $ = So();
      return (
        $ &&
          m.push(
            `¡Hoy es el <b>${$.n}</b>! En la plaza del pueblo de ${$.h[0]}:00 a ${$.h[1]}:00.`,
          ),
        STATE.Qa.day(m),
        STATE.Ba.day(m),
        k(),
        { lines: m, paid: t, ending: r }
      );
    };

export const A = function (a) {
      STATE.Oa ||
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
    };

export const W = function (a) {
      (ya(
        `<div class="morning"><img src="${pa["s" + STATE.e.season]}" alt=""><div><h2>${Oe[STATE.e.season]} ${STATE.e.day}</h2><span>${Et[(STATE.e.day - 1) % 7]} · Año ${STATE.e.year} · Partida guardada</span></div><img src="${pa[STATE.Ba.weatherIcon() || STATE.e.weather]}" alt=""></div>` +
          a.lines.map((o) => `<p>${o}</p>`).join(""),
        [
          {
            t: "¡A trabajar!",
            f: () => {
              (i(), STATE.Qa.morning());
            },
          },
        ],
      ),
        a.paid && Q.sfx("moneda"));
    };

export const _ = function () {
      if (STATE.C.ride) return G("Bájate del caballo para entrar.");
      (Q.sfx("puerta"),
        b("", () => {
          ((STATE.e.scene = "house"), (STATE.C.x = 4 * u + 8), (STATE.C.y = 6 * u + 8), (STATE.C.dir = "up"), (STATE.Wa = !1));
        }));
    };

export const K = function () {
      const a = STATE.Ba.blockedExit();
      if (a) return ((STATE.C.y = 6 * u + 2), (STATE.C.dir = "up"), (STATE.ne = {}), ro(), Q.sfx("error"), G(a));
      (Q.sfx("puerta"),
        b("", () => {
          ((STATE.e.scene = "farm"), (STATE.C.x = 4 * u + 8), (STATE.C.y = 4 * u + 10), (STATE.C.dir = "down"), (STATE.Wa = !1));
        }));
    };

export const oa = function (a) {
      return La[a] ? La[a].n : le[a] ? le[a].n : ye[a] ? ye[a].n : a;
    };

export const B = function (a) {
      return La[a] ? La[a].sell : le[a] ? le[a].sell : ye[a] ? ye[a].sell : 0;
    };

export const sa = function (a) {
      return La[a] ? Math.round(La[a].sell / 6) + 5 : le[a] ? le[a].eat : 0;
    };

export const ia = function (a) {
      return pa[a] || pa[a.replace(/[BOF]$/, "")] || "";
    };

export const Ca = function (a) {
      a[4][25] = { k: "path" };
      for (let o = 7; o <= 18; o++) a[o][18] = o === 12 ? { k: "grass" } : { k: "fence" };
      for (let o = 7; o <= 18; o++) for (let n = 19; n <= 24; n++) a[o][n] = { k: "grass" };
      a[10][19] = { k: "trough" };
      for (const o of io)
        if (o.x >= 18 && o.x < 26)
          for (let n = o.y; n < o.y + o.h; n++)
            for (let t = o.x; t < o.x + o.w; t++) a[n][t] = { k: "bld", b: o.id };
    };

export const Fa = function (a, o) {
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
    };

export const fe = function () {
      for (let a = 11; a <= 13; a++)
        for (let o = 27; o <= 34; o++)
          STATE.e.map[a][o].k === "grass" && Math.random() < 0.35 && (STATE.e.map[a][o] = { k: "rock" });
    };

export const E = function (a) {
      return Math.floor((STATE.e.fr[a] || 0) / 10);
    };

export const O = function (a) {
      const o = E(a);
      return `<span class="hearts">${"♥".repeat(o)}<span>${"♥".repeat(10 - o)}</span></span>`;
    };

export const D = function (a, o) {
      STATE.e.fr[a] = Math.max(0, Math.min(100, (STATE.e.fr[a] || 0) + o));
    };
