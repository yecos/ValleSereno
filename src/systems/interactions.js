// Interacciones con NPC, regalos, cosecha y acciones sobre animales.
// Extraído de game.js; los nombres internos siguen minificados.
import { Q } from '../audio/audio.js';
import { st } from '../render/color.js';
import { STATE } from '../core/store.js';
import { Dn, Ma, We, ee, le, pa, u } from '../core/state.js';
import { Ke, Le, Pe } from './farm.js';
import { So } from './livestock.js';
import { F, G, R, U, h, ta, ya } from '../ui/dialogs.js';
import { D, E, O, ia, oa } from '../world/doors-and-sleep.js';

export const ra = function (a) {
      const o = a.d,
        n = ee(),
        t = STATE.e.talk[o.id] !== n;
      if ((t && ((STATE.e.talk[o.id] = n), D(o.id, 2)), STATE.Qa.talk(a))) return;
      const s = E(o.id) >= 7 ? 2 : E(o.id) >= 3 ? 1 : 0,
        r = o.l[s];
      let m = r[(n + o.id.length) % r.length],
        $ = null;
      (o.id === "tomas" &&
        !STATE.e.own.includes("cana") &&
        (STATE.e.own.push("cana"),
        (m =
          "Oye, ¿no tienes caña? Toma la mía vieja, yo tengo otra. Úsala en el estanque o en el río y tira cuando la boya se hunda."),
        setTimeout(() => G("¡Recibiste la Caña de pescar!"), 400),
        Q.sfx("mision")),
        o.id === "julian" &&
          !STATE.e.horse &&
          ee() >= 3 &&
          ((STATE.e.horse = { name: "Trueno", aff: 0, x: 9 * u + 8, y: 5 * u + 10, brushed: !1 }),
          (m =
            "Tengo un regalo para ti: un caballo joven que se llama Trueno. Ya lo llevé a tu granja. Móntalo con Usar y cepíllalo para que te quiera."),
          Q.sfx("mision")),
        o.id === "lucia" &&
          E("lucia") >= 5 &&
          !STATE.e.berry.lucia &&
          ((m = "Encontré esto entre mis flores y pensé en ti. Dicen que da fuerzas."),
          ($ = () => Ke("lucia", "Lucía te regaló una baya de poder."))),
        o.id === "tomas" &&
          E("tomas") >= 7 &&
          !STATE.e.berry.tomas &&
          ((m = "Te llevé a mi lugar secreto del río… y mira lo que encontramos."),
          ($ = () => Ke("tomas", "Tomás compartió contigo una baya de poder."))),
        $ || (m = STATE.Qa.line(o.id, m)),
        STATE.Qa.isBday(o.id) && (m = "¡Hoy es mi cumpleaños! " + m));
      const j = So();
      (j && !t && (m = `¡Hoy es el ${j.n}! Ven a la plaza.`),
        Q.sfx("blip"),
        ya(
          `<div class="say"><img class="por" src="${pa["npc_" + o.id]}" alt=""><div><div class="tag">${o.n}</div>${STATE.Qa.hearts(o.id) || O(o.id)}<p class="tw"></p></div></div>`,
          $
            ? [{ t: "¡Gracias!", f: $ }]
            : [
                { t: "Adiós" },
                {
                  t: STATE.e.gift[o.id] === n ? "Ya le regalaste hoy" : "Regalar",
                  f: () => (STATE.e.gift[o.id] === n ? null : xa(a)),
                },
                ...STATE.Qa.buttons(a),
              ],
        ),
        F(Ma("dlgp").querySelector(".tw"), m));
    };

export const xa = function (a) {
      const o = a.d,
        n = { ...STATE.e.bag };
      for (const s in STATE.e.ores) STATE.e.ores[s] && (n[s] = STATE.e.ores[s]);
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
                (STATE.e.ores[r] ? STATE.e.ores[r]-- : STATE.e.bag[r]--, (STATE.e.gift[o.id] = ee()));
                const m = o.likes.includes(r),
                  $ = o.hates.includes(r),
                  j = STATE.Qa.giftDelta(o.id, m, $);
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
    };

export const Aa = function (a) {
      const o = STATE.e.animals.length;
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
    };

export const fa = function (a, o) {
      if (a.sick)
        return STATE.e.bag.medicina > 0
          ? (STATE.e.bag.medicina--,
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
          STATE.C.hold ? (STATE.e.bag[n] = (STATE.e.bag[n] || 0) + 1) : Pe(n),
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
          STATE.C.hold ? (STATE.e.bag[n] = (STATE.e.bag[n] || 0) + 1) : Pe(n),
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
    };

export const Da = function () {
      const a = STATE.e.animals.length;
      if (!a) return G("El comedero del potrero. Compra animales en la tienda de Julián.");
      if (STATE.e.trough === ee()) return G("El comedero ya tiene forraje para hoy.");
      if (STATE.e.fodder < a)
        return (
          Q.sfx("error"),
          G(`Necesitas ${a} de forraje y tienes ${STATE.e.fodder}. Cómpralo con Julián.`)
        );
      ((STATE.e.fodder -= a),
        (STATE.e.trough = ee()),
        Q.sfx("sembrar"),
        ta("seed", STATE.C.x, STATE.C.y - 6, 8),
        U(STATE.C.x, STATE.C.y - 22, `Forraje para ${a}`));
    };

export const Ka = function (a, o) {
      if (a >= We.x0 && a <= We.x1 && o >= We.y0 && o <= We.y1)
        return G("No se pesca en la fuente de la plaza.");
      if (STATE.e.map[o][a].hot) return G("En las aguas termales no hay peces.");
      STATE.e.st <= 0 ||
        ((STATE.e.st = Math.max(0, STATE.e.st - 2)),
        (STATE.Xa = { x: a, y: o, t: 0, bite: 1.2 + Math.random() * 3.2, state: "wait" }),
        Q.sfx("agua"),
        ta("water", a * u + 8, o * u + 8, 6));
    };

export const ae = function () {
      const a = STATE.Xa;
      if (((STATE.Xa = null), a.state !== "bite"))
        return (Q.sfx("blip"), G("Recogiste la línea. Espera a que la boya se hunda."));
      const o =
          Math.random() + (STATE.e.weather === "lluvia" ? 0.12 : 0) + (STATE.e.scene === "beach" ? 0.1 : 0),
        n = o > 0.9 ? "pezL" : o > 0.58 ? "pezM" : "pezS";
      (Math.random() < 0.03 && Ke("pesca", "Algo brillaba en el anzuelo: ¡una baya de poder!")) ||
        ((STATE.e.bag[n] = (STATE.e.bag[n] || 0) + 1),
        R("fish"),
        R(n),
        Q.sfx("cosecha"),
        ta("water", a.x * u + 8, a.y * u + 8, 12),
        U(STATE.C.x, STATE.C.y - 22, `¡${le[n].n}!`, "#bfe6ff"));
    };

export const Fe = function () {
      const a = STATE.e.lvl.martillo >= 3 ? 1.5 : 1,
        o = Math.random();
      return o < 0.008 * a ? "oro" : o < 0.075 * a ? "plata" : o < 0.28 * a ? "cobre" : null;
    };

export const ze = function (a) {
      const o = STATE.e.min / 60;
      return o < 9 || o >= 17 ? (Q.sfx("error"), G(`${a} abre de 9:00 a 17:00.`), !1) : !0;
    };

export const Va = function (a, o, n, t, s, r, m = "Comprar") {
      return `<div class="row"><img src="${a}" alt=""><div><b>${o}</b> ${n ? `<span class="pr">${n}</span>` : ""}<small>${t}</small></div><button class="b" data-k="${s}" ${r ? "" : "disabled"}>${m}</button></div>`;
    };

export const eo = function (a, o) {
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
    };
