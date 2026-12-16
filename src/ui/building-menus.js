// Menús de edificios y casa: mejoras, pedidos, platos.
// Extraído de game.js; los nombres internos siguen minificados.
import { audioEngine } from '../audio/audio.js';
import { st } from '../render/color.js';
import { Zi } from '../world/interiors.js';
import { STATE } from '../core/store.js';
import { ICON_URLS, interiorCache } from '../core/caches.js';
import { byId } from '../core/canvas.js';
import { BUILDING_UPGRADES, DIR_VECTORS, TILE } from '../core/constants.js';
import { BOOKS, CROP_DEFS, HOUSE_UPGRADES, ITEM_DEFS, SHOPS } from '../core/content.js';
import { dayNumber, growsInSeason, maxStamina } from '../core/helpers.js';
import { checkAchievements } from '../systems/farm.js';
import { shopRowHtml, bindShopButtons } from '../systems/interactions.js';
import { showToast, bumpStat, floatText, fadeTo, sayDialog, openDialog } from './dialogs.js';
import { buyItem, shopDialogHtml } from '../world/scenes.js';
import { WORLD, spawnPx } from '../data/world.js';

export const openSupermarket = function () {
      const a = Object.entries(CROP_DEFS)
          .filter(([, n]) => n.shop === "super" && growsInSeason(n, STATE.game.season))
          .map(([n, t]) =>
            shopRowHtml(
              ICON_URLS[n],
              `Semillas de ${t.n.toLowerCase()}`,
              `${t.seed} G`,
              `${t.days} días${t.regrow ? " · rebrota cada " + t.regrow : ""} · vende a ${t.sell} G`,
              "s_" + n,
              STATE.game.money >= t.seed,
            ),
          )
          .join(""),
        o = [
          ["pan", 60],
          ["jugo", 40],
        ]
          .map(([n, t]) =>
            shopRowHtml(
              ICON_URLS[n],
              ITEM_DEFS[n].n,
              `${t} G`,
              `+${ITEM_DEFS[n].eat} de energía al comerlo.`,
              "f_" + n + "_" + t,
              STATE.game.money >= t,
            ),
          )
          .join("");
      (openDialog(
        shopDialogHtml("gloria", SHOPS.super.n, "Pan fresco y semillas especiales de temporada.") +
          (a
            ? `<h3>Semillas especiales</h3>${a}`
            : "<p>Esta estación no tengo semillas especiales.</p>") +
          `<h3>Comida</h3>${o}` +
          STATE.romance.shopRow(shopRowHtml),
        [{ t: "Salir" }],
      ),
        bindShopButtons((n) => {
          const [t, s, r] = n.split("_");
          t === "s"
            ? ((STATE.game.money -= CROP_DEFS[s].seed), (STATE.game.seeds[s] = (STATE.game.seeds[s] || 0) + 1), (STATE.game.sel = s))
            : buyItem(s, +r);
        }, openSupermarket));
    };

export const openClinic = function () {
      const a =
          STATE.game.fat >= 70
            ? "Estás agotado. Duerme temprano hoy, en serio."
            : STATE.game.fat >= 40
              ? "Tienes algo de cansancio acumulado. Un baño en las termales te haría bien."
              : "Estás en muy buena forma.",
        o = [
          ["bebida", 150, "Energía +20 y quita cansancio."],
          ["tonico", 500, "Energía +50 y quita mucho cansancio."],
        ]
          .map(([n, t, s]) => shopRowHtml(ICON_URLS[n], ITEM_DEFS[n].n, `${t} G`, s, n + "_" + t, STATE.game.money >= t))
          .join("");
      (openDialog(
        shopDialogHtml(
          "andres",
          "Clínica del valle",
          `Revisión gratis: energía ${Math.round(STATE.game.st)} de ${maxStamina()}. ${a}`,
        ) + o,
        [{ t: "Salir" }],
      ),
        bindShopButtons((n) => {
          const [t, s] = n.split("_");
          buyItem(t, +s);
        }, openClinic));
    };

export const openTavern = function () {
      const a = [
        ["cafe", 80],
        ["sopa", 200],
        ["plato", 400],
      ]
        .map(([o, n]) =>
          shopRowHtml(
            ICON_URLS[o],
            ITEM_DEFS[o].n,
            `${n} G`,
            `Te lo sirven en la mesa: +${ITEM_DEFS[o].eat} de energía${o === "plato" ? " y quita cansancio" : ""}.`,
            o + "_" + n,
            STATE.game.money >= n,
            "Pedir",
          ),
        )
        .join("");
      (openDialog(shopDialogHtml("ines", SHOPS.taberna.n, "Siéntate, mijo. ¿Qué te sirvo?") + a, [{ t: "Salir" }]),
        bindShopButtons((o) => {
          const [n, t] = o.split("_");
          ((STATE.game.money -= +t),
            (STATE.game.st = Math.min(maxStamina(), STATE.game.st + ITEM_DEFS[n].eat)),
            n === "plato" && (STATE.game.fat = Math.max(0, STATE.game.fat - 30)),
            bumpStat("meals"),
            floatText(STATE.player.x, STATE.player.y - 22, `+${ITEM_DEFS[n].eat} energía`, "#a8ff8a"));
        }, openTavern));
    };

export const openChurch = function () {
      const a = STATE.game.prayed === dayNumber();
      openDialog(
        shopDialogHtml(
          "ramiro",
          "Iglesia de Valle Sereno",
          STATE.romance.churchLine() ||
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
                  ((STATE.game.prayed = dayNumber()),
                    (STATE.game.st = Math.min(maxStamina(), STATE.game.st + 10)),
                    (STATE.game.fat = Math.max(0, STATE.game.fat - 10)),
                    audioEngine.sfx("dormir"),
                    floatText(STATE.player.x, STATE.player.y - 22, "Te sientes en paz", "#fff4d8"));
                  const o = STATE.phase4.pray();
                  o &&
                    sayDialog(
                      "Iglesia",
                      "Rezas en silencio con la herramienta maldita en las manos." + o,
                      [{ t: "Amén" }],
                      ICON_URLS.npc_ramiro,
                    );
                },
              },
              { t: "Salir" },
            ],
      );
    };

export const openLibrary = function () {
      STATE.game.books = STATE.game.books || {};
      const a = BOOKS.map((o, n) =>
        shopRowHtml(ICON_URLS.libro, o.t, STATE.game.books[n] ? "Leído" : "", o.x.slice(0, 60) + "…", "b_" + n, !0, "Leer"),
      ).join("");
      (openDialog(shopDialogHtml("clara", "Biblioteca", "Los libros no se prestan, pero puedes leerlos aquí.") + a, [
        { t: "Salir" },
      ]),
        byId("dlgp")
          .querySelectorAll("[data-k]")
          .forEach(
            (o) =>
              (o.onclick = () => {
                const n = +o.dataset.k.slice(2),
                  t = BOOKS[n];
                ((STATE.game.books[n] = 1),
                  audioEngine.sfx("blip"),
                  checkAchievements(),
                  sayDialog(t.t, t.x, [{ t: "Volver", f: openLibrary }, { t: "Salir" }], ICON_URLS.libro));
              }),
          ));
    };

export const openCarpenter = function () {
      const a = HOUSE_UPGRADES[(STATE.game.house || 0) + 1],
        o = a
          ? shopRowHtml(
              ICON_URLS.casa,
              a.t,
              `${a.g} G + ${a.wood} madera`,
              a.d,
              "casa",
              STATE.game.money >= a.g && STATE.game.wood >= a.wood,
              "Encargar",
            )
          : shopRowHtml(ICON_URLS.casa, "Casa completa", "", "Ya no hay más que ampliar.", "x", !1, "Listo"),
        n =
          (STATE.game.coopCap || 6) < 10
            ? shopRowHtml(
                ICON_URLS.hen,
                BUILDING_UPGRADES.coop.t,
                `${BUILDING_UPGRADES.coop.g} G + ${BUILDING_UPGRADES.coop.w} madera`,
                BUILDING_UPGRADES.coop.d,
                "coop",
                STATE.game.money >= BUILDING_UPGRADES.coop.g && STATE.game.wood >= BUILDING_UPGRADES.coop.w,
                "Encargar",
              )
            : "",
        t =
          (STATE.game.barnCap || 6) < 10
            ? shopRowHtml(
                ICON_URLS.vaca,
                BUILDING_UPGRADES.barn.t,
                `${BUILDING_UPGRADES.barn.g} G + ${BUILDING_UPGRADES.barn.w} madera`,
                BUILDING_UPGRADES.barn.d,
                "barn",
                STATE.game.money >= BUILDING_UPGRADES.barn.g && STATE.game.wood >= BUILDING_UPGRADES.barn.w,
                "Encargar",
              )
            : "",
        s = shopRowHtml(
          ICON_URLS.madera,
          "Madera ×10",
          "500 G",
          `Tienes ${STATE.game.wood}. Mejor córtala tú con el hacha.`,
          "wood",
          STATE.game.money >= 500,
        );
      (openDialog(
        shopDialogHtml("gonzalo", "Carpintería Gonzalo", "Tráeme madera y te construyo lo que necesites.") +
          o +
          n +
          t +
          s,
        [{ t: "Salir" }],
      ),
        bindShopButtons((r) => {
          r === "casa"
            ? ((STATE.game.money -= a.g),
              (STATE.game.wood -= a.wood),
              (STATE.game.house = (STATE.game.house || 0) + 1),
              (STATE.game.st = maxStamina()),
              showToast("¡Obra terminada! Tu casa quedó más amplia."))
            : r === "coop"
              ? ((STATE.game.money -= BUILDING_UPGRADES.coop.g),
                (STATE.game.wood -= BUILDING_UPGRADES.coop.w),
                (STATE.game.coopCap = 10),
                showToast("El gallinero ahora recibe hasta 10 gallinas."))
              : r === "barn"
                ? ((STATE.game.money -= BUILDING_UPGRADES.barn.g),
                  (STATE.game.wood -= BUILDING_UPGRADES.barn.w),
                  (STATE.game.barnCap = 10),
                  showToast("El establo ahora recibe hasta 10 animales."))
                : r === "wood" && ((STATE.game.money -= 500), (STATE.game.wood += 10));
        }, openCarpenter));
    };

export const getInterior = function (a) {
      return interiorCache[a] || (interiorCache[a] = STATE.farmBuildings && STATE.farmBuildings.is(a) ? STATE.farmBuildings.interior(a) : Zi(a));
    };

export const tryEnterBuilding = function (a) {
      return STATE.player.ride
        ? (showToast("Bájate del caballo para entrar."), !0)
        : (STATE.player._going ||
            ((STATE.player._going = !0),
            audioEngine.sfx("puerta"),
            (STATE.game.inRet = { x: STATE.player.x, y: STATE.player.y + 6 }),
            fadeTo("", () => {
              ((STATE.game.scene = "in"), (STATE.game.inside = a));
              const o = getInterior(a);
              ((STATE.player.x = 6 * TILE + 8),
                (STATE.player.y = (o.h - 2) * TILE + 8),
                (STATE.player.dir = "up"),
                (STATE.player._going = !1),
                (STATE.dialogOpen = !1));
            })),
          !0);
    };

export const exitBuilding = function () {
      STATE.player._going ||
        ((STATE.player._going = !0),
        audioEngine.sfx("puerta"),
        fadeTo("", () => {
          ((STATE.game.scene = "farm"),
            (STATE.player.x = STATE.game.inRet ? STATE.game.inRet.x : spawnPx(WORLD.spawn.town, TILE).x),
            (STATE.player.y = STATE.game.inRet ? STATE.game.inRet.y : spawnPx(WORLD.spawn.town, TILE).y),
            (STATE.player.dir = "down"),
            (STATE.player._going = !1),
            (STATE.dialogOpen = !1));
        }));
    };

export const facingTile = function () {
      const [a, o] = DIR_VECTORS[STATE.player.dir];
      return { x: Math.floor(STATE.player.x / TILE) + a, y: Math.floor(STATE.player.y / TILE) + o };
    };
