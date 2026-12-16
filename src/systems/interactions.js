// Interacciones con NPC, regalos, cosecha y acciones sobre animales.
// Extraído de game.js; los nombres internos siguen minificados.
import { audioEngine } from '../audio/audio.js';
import { st } from '../render/color.js';
import { STATE } from '../core/store.js';
import { ICON_URLS } from '../core/caches.js';
import { byId } from '../core/canvas.js';
import { FOUNTAIN_AREA, TILE } from '../core/constants.js';
import { ANIMAL_NAMES, ITEM_DEFS } from '../core/content.js';
import { dayNumber } from '../core/helpers.js';
import { eatPowerBerry, checkAchievements, holdItem } from './farm.js';
import { todaysFestival } from './livestock.js';
import { typewrite, showToast, bumpStat, floatText, sayDialog, spawnBurst, openDialog } from '../ui/dialogs.js';
import { addFriendship, friendHearts, heartsHtml, iconFor, itemDisplayName } from '../world/doors-and-sleep.js';
import { WORLD, spawnPx } from '../data/world.js';
import { createReel, tapReel } from './fishing-game.js';

export const talkToNpc = function (a) {
      const o = a.d,
        n = dayNumber(),
        t = STATE.game.talk[o.id] !== n;
      if ((t && ((STATE.game.talk[o.id] = n), addFriendship(o.id, 2)), STATE.romance.talk(a))) return;
      const s = friendHearts(o.id) >= 7 ? 2 : friendHearts(o.id) >= 3 ? 1 : 0,
        r = o.l[s];
      let m = r[(n + o.id.length) % r.length],
        $ = null;
      (o.id === "tomas" &&
        !STATE.game.own.includes("cana") &&
        (STATE.game.own.push("cana"),
        (m =
          "Oye, ¿no tienes caña? Toma la mía vieja, yo tengo otra. Úsala en el estanque o en el río y tira cuando la boya se hunda."),
        setTimeout(() => showToast("¡Recibiste la Caña de pescar!"), 400),
        audioEngine.sfx("mision")),
        o.id === "julian" &&
          !STATE.game.horse &&
          dayNumber() >= 3 &&
          ((STATE.game.horse = { name: "Trueno", aff: 0, x: spawnPx(WORLD.spawn.horse, TILE).x, y: spawnPx(WORLD.spawn.horse, TILE).y, brushed: !1 }),
          (m =
            "Tengo un regalo para ti: un caballo joven que se llama Trueno. Ya lo llevé a tu granja. Móntalo con Usar y cepíllalo para que te quiera."),
          audioEngine.sfx("mision")),
        o.id === "lucia" &&
          friendHearts("lucia") >= 5 &&
          !STATE.game.berry.lucia &&
          ((m = "Encontré esto entre mis flores y pensé en ti. Dicen que da fuerzas."),
          ($ = () => eatPowerBerry("lucia", "Lucía te regaló una baya de poder."))),
        o.id === "tomas" &&
          friendHearts("tomas") >= 7 &&
          !STATE.game.berry.tomas &&
          ((m = "Te llevé a mi lugar secreto del río… y mira lo que encontramos."),
          ($ = () => eatPowerBerry("tomas", "Tomás compartió contigo una baya de poder."))),
        $ || (m = STATE.romance.line(o.id, m)),
        STATE.romance.isBday(o.id) && (m = "¡Hoy es mi cumpleaños! " + m));
      const j = todaysFestival();
      (j && !t && (m = `¡Hoy es el ${j.n}! Ven a la plaza.`),
        audioEngine.sfx("blip"),
        openDialog(
          `<div class="say"><img class="por" src="${ICON_URLS["npc_" + o.id]}" alt=""><div><div class="tag">${o.n}</div>${STATE.romance.hearts(o.id) || heartsHtml(o.id)}<p class="tw"></p></div></div>`,
          $
            ? [{ t: "¡Gracias!", f: $ }]
            : [
                { t: "Adiós" },
                {
                  t: STATE.game.gift[o.id] === n ? "Ya le regalaste hoy" : "Regalar",
                  f: () => (STATE.game.gift[o.id] === n ? null : openGiftMenu(a)),
                },
                ...STATE.romance.buttons(a),
              ],
        ),
        typewrite(byId("dlgp").querySelector(".tw"), m));
    };

export const openGiftMenu = function (a) {
      const o = a.d,
        n = { ...STATE.game.bag };
      for (const s in STATE.game.ores) STATE.game.ores[s] && (n[s] = STATE.game.ores[s]);
      const t = Object.entries(n).filter(([s, r]) => r > 0 && s !== "pluma");
      (openDialog(
        `<h2>Regalar a ${o.n}</h2><div class="grid">${t.map(([s, r]) => `<button class="slot" data-g="${s}"><img src="${iconFor(s)}" alt=""><b>${itemDisplayName(s)}</b><i>×${r}</i></button>`).join("") || "<p>No tienes nada para regalar.</p>"}</div>`,
        [{ t: "Cancelar" }],
      ),
        byId("dlgp")
          .querySelectorAll("[data-g]")
          .forEach(
            (s) =>
              (s.onclick = () => {
                const r = s.dataset.g;
                (STATE.game.ores[r] ? STATE.game.ores[r]-- : STATE.game.bag[r]--, (STATE.game.gift[o.id] = dayNumber()));
                const m = o.likes.includes(r),
                  $ = o.hates.includes(r),
                  j = STATE.romance.giftDelta(o.id, m, $);
                (addFriendship(o.id, j.delta),
                  audioEngine.sfx(m || j.bday ? "mision" : $ ? "error" : "cosecha"),
                  sayDialog(
                    o.n,
                    (j.bday && !$ ? "¡Te acordaste de mi cumpleaños! " : "") +
                      (m
                        ? "¡Me encanta! Gracias de corazón."
                        : $
                          ? "Eh… gracias, supongo."
                          : "Gracias, qué detalle tan bonito."),
                    [{ t: "De nada" }],
                    ICON_URLS["npc_" + o.id],
                  ),
                  m && floatText(a.x, a.y - 22, "♥ ♥", "#ff8aa0"));
              }),
          ));
    };

export const newAnimal = function (a) {
      const o = STATE.game.animals.length;
      return {
        type: a,
        name: ANIMAL_NAMES[(o + (a === "oveja" ? 3 : 0)) % ANIMAL_NAMES.length],
        aff: 20,
        x: (20 + (o % 4)) * TILE + 8,
        y: (12 + (o % 3) * 2) * TILE + 8,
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

export const interactAnimal = function (a, o) {
      if (a.sick)
        return STATE.game.bag.medicina > 0
          ? (STATE.game.bag.medicina--,
            (a.sick = !1),
            (a.hungry = 0),
            audioEngine.sfx("mision"),
            floatText(a.x, a.y - 14, `${a.name} se curó`, "#a8ff8a"))
          : (audioEngine.sfx("error"), showToast(`${a.name} está enferma. Compra medicina con Julián.`));
      if (o === "cepillo")
        return a.brushed
          ? showToast(`${a.name} ya está brillante hoy.`)
          : ((a.brushed = !0),
            (a.aff = Math.min(100, a.aff + 2)),
            audioEngine.sfx("arrancar"),
            spawnBurst("spark", a.x, a.y - 8, 8),
            floatText(a.x, a.y - 14, "♥", "#ff8aa0"));
      if (o === "ordenadora" && a.type === "vaca") {
        if (!a.milk)
          return (
            audioEngine.sfx("error"),
            showToast(`${a.name} no tiene leche hoy. Aliméntala para que produzca mañana.`)
          );
        const n = a.aff >= 70 ? "lecheO" : a.aff >= 35 ? "lecheB" : "leche";
        return (
          (a.milk = !1),
          (a.aff = Math.min(100, a.aff + 1)),
          STATE.player.hold ? (STATE.game.bag[n] = (STATE.game.bag[n] || 0) + 1) : holdItem(n),
          bumpStat("milk"),
          audioEngine.sfx("cosecha"),
          spawnBurst("spark", a.x, a.y - 6, 8),
          floatText(a.x, a.y - 14, `+1 ${ITEM_DEFS[n].n}`)
        );
      }
      if (o === "tijeras" && a.type === "oveja") {
        if (a.wool < 3)
          return (audioEngine.sfx("error"), showToast(`A ${a.name} le falta lana. Crece si come cada día.`));
        const n = a.aff >= 60 ? "lanaF" : "lana";
        return (
          (a.wool = 0),
          STATE.player.hold ? (STATE.game.bag[n] = (STATE.game.bag[n] || 0) + 1) : holdItem(n),
          bumpStat("wool"),
          audioEngine.sfx("arrancar"),
          spawnBurst("feather", a.x, a.y - 4, 10),
          floatText(a.x, a.y - 14, `+1 ${ITEM_DEFS[n].n}`)
        );
      }
      if (a.petted)
        return (
          audioEngine.sfx("blip"),
          showToast(`${a.name} está contenta. Afecto: ${"♥".repeat(Math.round(a.aff / 20))}`)
        );
      ((a.petted = !0),
        (a.aff = Math.min(100, a.aff + 3)),
        audioEngine.sfx(a.type === "vaca" ? "cansado" : "gallina"),
        floatText(a.x, a.y - 14, "♥", "#ff8aa0"));
    };

export const feedTrough = function () {
      const a = STATE.game.animals.length;
      if (!a) return showToast("El comedero del potrero. Compra animales en la tienda de Julián.");
      if (STATE.game.trough === dayNumber()) return showToast("El comedero ya tiene forraje para hoy.");
      if (STATE.game.fodder < a)
        return (
          audioEngine.sfx("error"),
          showToast(`Necesitas ${a} de forraje y tienes ${STATE.game.fodder}. Cómpralo con Julián.`)
        );
      ((STATE.game.fodder -= a),
        (STATE.game.trough = dayNumber()),
        audioEngine.sfx("sembrar"),
        spawnBurst("seed", STATE.player.x, STATE.player.y - 6, 8),
        floatText(STATE.player.x, STATE.player.y - 22, `Forraje para ${a}`));
    };

export const startFishing = function (a, o) {
      if (a >= FOUNTAIN_AREA.x0 && a <= FOUNTAIN_AREA.x1 && o >= FOUNTAIN_AREA.y0 && o <= FOUNTAIN_AREA.y1)
        return showToast("No se pesca en la fuente de la plaza.");
      if (STATE.game.map[o][a].hot) return showToast("En las aguas termales no hay peces.");
      STATE.game.st <= 0 ||
        ((STATE.game.st = Math.max(0, STATE.game.st - 2)),
        (STATE.fishing = { x: a, y: o, t: 0, bite: 1.2 + Math.random() * 3.2, state: "wait" }),
        audioEngine.sfx("agua"),
        spawnBurst("water", a * TILE + 8, o * TILE + 8, 6));
    };

export const reelIn = function () {
      const a = STATE.fishing;
      if (a.state === "reel") return void tapReel(a.reel);
      if (a.state !== "bite") return ((STATE.fishing = null), audioEngine.sfx("blip"), showToast("Recogiste la línea. Espera a que la boya se hunda."));
      const o =
          Math.random() + (STATE.game.weather === "lluvia" ? 0.12 : 0) + (STATE.game.scene === "beach" ? 0.1 : 0) +
          (STATE.game.scene === "farm" && a.y >= WORLD.core.h && Math.hypot(a.x - 64, a.y - 41) < 14 ? 0.12 : 0),
        n = o > 0.9 ? "pezL" : o > 0.58 ? "pezM" : "pezS";
      ((a.state = "reel"), (a.kind = n), (a.reel = createReel(n)), audioEngine.sfx("blip"), showToast("¡Pica! Toca para subir el anzuelo y mantén al pez dentro."));
    };

export const finishCatch = function (a, n) {
      (STATE.fishing = null);
      (Math.random() < 0.03 && eatPowerBerry("pesca", "Algo brillaba en el anzuelo: ¡una baya de poder!")) ||
        ((STATE.game.bag[n] = (STATE.game.bag[n] || 0) + 1),
        bumpStat("fish"),
        bumpStat(n),
        audioEngine.sfx("cosecha"),
        spawnBurst("water", a.x * TILE + 8, a.y * TILE + 8, 12),
        floatText(STATE.player.x, STATE.player.y - 22, `¡${ITEM_DEFS[n].n}!`, "#bfe6ff"));
    };

export const rollOreDrop = function () {
      const a = STATE.game.lvl.martillo >= 3 ? 1.5 : 1,
        o = Math.random();
      return o < 0.008 * a ? "oro" : o < 0.075 * a ? "plata" : o < 0.28 * a ? "cobre" : null;
    };

export const checkShopHours = function (a) {
      const o = STATE.game.min / 60;
      return o < 9 || o >= 17 ? (audioEngine.sfx("error"), showToast(`${a} abre de 9:00 a 17:00.`), !1) : !0;
    };

export const shopRowHtml = function (a, o, n, t, s, r, m = "Comprar") {
      return `<div class="row"><img src="${a}" alt=""><div><b>${o}</b> ${n ? `<span class="pr">${n}</span>` : ""}<small>${t}</small></div><button class="b" data-k="${s}" ${r ? "" : "disabled"}>${m}</button></div>`;
    };

export const bindShopButtons = function (a, o) {
      byId("dlgp")
        .querySelectorAll("[data-k]")
        .forEach(
          (n) =>
            (n.onclick = () => {
              if (a(n.dataset.k) !== !1) {
                audioEngine.sfx("moneda");
                const t = byId("dlgp").scrollTop;
                (o(), (byId("dlgp").scrollTop = t), checkAchievements());
              }
            }),
        );
    };
