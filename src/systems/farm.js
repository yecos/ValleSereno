// Terreno de la granja, incubadora, huevos y mascota.
// Extraído de game.js; los nombres internos siguen minificados.
import { audioEngine } from '../audio/audio.js';
import { desktopAdapter } from '../platform/platform.js';
import { st } from '../render/color.js';
import { spriteLib } from '../render/sprites.js';
import { STATE } from '../core/store.js';
import { saveGame } from '../core/save.js';
import { ACHIEVEMENTS } from '../core/achievements.js';
import { ICON_URLS, cropIconCache } from '../core/caches.js';
import { byId } from '../core/canvas.js';
import { DIR_VECTORS, SOLID_TILES, TILE } from '../core/constants.js';
import { CROP_DEFS, NPC_LIST } from '../core/content.js';
import { bagCapacity, dayNumber, maxStamina, npcNear } from '../core/helpers.js';
import { canStandAt } from './mine-and-fishing.js';
import { facingTile } from '../ui/building-menus.js';
import { showToast, bumpStat, floatText, fadeTo, sayDialog, spawnBurst, bagCount, openDialog } from '../ui/dialogs.js';
import { itemSellPrice, addFriendship, friendHearts, checkQuestProgress, itemDisplayName } from '../world/doors-and-sleep.js';
import { WORLD, spawnPx } from '../data/world.js';

export const checkAchievements = function () {
      if (!(!STATE.game || STATE.onTitle)) {
        for (const [a, o] of ACHIEVEMENTS)
          if (!STATE.game.ach[a] && ACHIEVEMENTS.find((n) => n[0] === a)[3]()) {
            ((STATE.game.ach[a] = dayNumber()),
              desktopAdapter.achievement(a),
              audioEngine.sfx("mision"),
              showToast(`Logro desbloqueado: ${o}`),
              spawnBurst("spark", STATE.player.x, STATE.player.y - 14, 10));
            return;
          }
      }
    };

export const openAchievements = function () {
      const a = ACHIEVEMENTS.filter((o) => STATE.game.ach[o[0]]).length;
      openDialog(
        `<h2>Logros</h2><p class="foot">${a} de ${ACHIEVEMENTS.length} desbloqueados</p><ul class="ach">${ACHIEVEMENTS.map(([o, n, t]) => `<li class="${STATE.game.ach[o] ? "on" : ""}"><b>${n}</b><small>${t}</small></li>`).join("")}</ul>`,
        [{ t: "Cerrar" }],
      );
    };

export const endingSummaryHtml = function () {
      const a = ACHIEVEMENTS.filter((s) => STATE.game.ach[s[0]]).length,
        o = NPC_LIST.reduce((s, r) => s + friendHearts(r.id), 0),
        n =
          Math.min(40, Math.floor(STATE.game.total / 2e4)) +
          a * 3 +
          STATE.game.animals.length * 2 +
          STATE.game.hens.length +
          Math.floor(o / 2) +
          (STATE.game.house || 0) * 3 +
          (STATE.game.rom && STATE.game.rom.spouse ? 8 : 0) +
          (STATE.game.rom && STATE.game.rom.child ? 6 : 0),
        t =
          n >= 170
            ? "Leyenda del valle"
            : n >= 120
              ? "Gran granjero"
              : n >= 70
                ? "Buen granjero"
                : "Aprendiz con corazón";
      return (
        (STATE.game.ended = !0),
        `<h2>Carta del abuelo</h2><p>Querido nieto: han pasado tres años desde que te dejé la granja. Los vecinos me escriben y me cuentan todo.</p>
    <ul class="cal"><li>Ganancias totales: <b>${STATE.game.total.toLocaleString("es-CO")} G</b></li><li>Logros: <b>${a} de ${ACHIEVEMENTS.length}</b></li><li>Animales: <b>${STATE.game.animals.length + STATE.game.hens.length}</b></li><li>Corazones con los vecinos: <b>${o}</b></li></ul>
    ${STATE.romance.evalLine() ? `<p>${STATE.romance.evalLine()}</p>` : ""}<p>Para mí eres: <b class="rank">${t}</b></p><p>Gracias por cuidar esta tierra. Ahora es tuya para siempre. Sigue sembrando.</p>`
      );
    };

export const migrateToV4 = function (a) {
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
      ((a.dog = a.dog || { name: "Canelo", aff: 10, x: spawnPx(WORLD.spawn.dog, TILE).x, y: spawnPx(WORLD.spawn.dog, TILE).y, petted: !1 }),
        (a.horse = a.horse || null));
    };

export const scatterStumps = function (a, o, n, t = Math.random) {
      let s = 0,
        r = 0;
      for (; s < o + n && r++ < 500;) {
        const m = 1 + Math.floor(t() * 17),
          $ = 7 + Math.floor(t() * 12);
        a[$][m].k === "grass" && ((a[$][m] = s < n ? { k: "stump" } : { k: "branch" }), s++);
      }
    };

export const relocateCoop = function (a) {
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

export const clearTreesNearPaths = function (a) {
      const o = (n) => n === "path" || n === "bridge" || n === "stone" || n === "exit";
      for (let n = 0; n < a.length; n++)
        for (let t = 0; t < a[0].length; t++)
          a[n][t].k === "tree" &&
            ((n >= 1 && o(a[n - 1][t].k)) || (n >= 2 && o(a[n - 2][t].k))
              ? (a[n][t] = { k: "bush", g: a[n][t].g })
              : [-2, -1, 1, 2].some((s) => a[n][t + s] && a[n][t + s].k === "exit") &&
                (a[n][t] = { k: "bush", g: a[n][t].g }));
    };

export const addHotSprings = function (a) {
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

export const itemIcon = function (a) {
      return CROP_DEFS[a]
        ? cropIconCache[a] || (cropIconCache[a] = spriteLib.cropIcon(CROP_DEFS[a]))
        : spriteLib.ICON5[a] ||
            spriteLib.ICON3[a.replace(/[BOF]$/, "")] ||
            spriteLib.ICON4[a] ||
            spriteLib.ICONS[a] ||
            spriteLib.ICON3.leche;
    };

export const holdItem = function (a) {
      ((STATE.player.hold = a), audioEngine.sfx("huevo"));
    };

export const shipItem = function (a, o = 1) {
      const n = itemSellPrice(a) * o;
      return (
        (STATE.game.ship += n),
        (STATE.game.shipN += o),
        bumpStat("shipped", o),
        CROP_DEFS[a] && bumpStat("crops", o),
        (STATE.game.seasonShip = (STATE.game.seasonShip || 0) + o),
        n
      );
    };

export const stowHeldItem = function () {
      return STATE.player.hold
        ? bagCount() >= bagCapacity()
          ? (audioEngine.sfx("error"),
            showToast(
              `La mochila está llena (${bagCapacity()}). Envía cosas o compra una mochila más grande con Doña Rosa.`,
            ),
            !0)
          : ((STATE.game.bag[STATE.player.hold] = (STATE.game.bag[STATE.player.hold] || 0) + 1),
            floatText(STATE.player.x, STATE.player.y - 24, `${itemDisplayName(STATE.player.hold)} a la mochila`),
            (STATE.player.hold = null),
            audioEngine.sfx("blip"),
            !0)
        : !1;
    };

export const putEggInIncubator = function (a, o) {
      return STATE.player.hold !== "huevo"
        ? showToast("La incubadora solo recibe huevos.")
        : STATE.game.incub
          ? showToast("Ya hay un huevo incubándose.")
          : STATE.game.hens.length + STATE.game.chicks.length >= (STATE.game.coopCap || 6)
            ? showToast(`El gallinero está lleno (${STATE.game.coopCap || 6} gallinas). Gonzalo puede ampliarlo.`)
            : ((STATE.game.incub = { until: dayNumber() + 3 }),
              (STATE.player.hold = null),
              audioEngine.sfx("sembrar"),
              floatText(a, o - 10, "Nacerá en 3 días"));
    };

export const useHeldItem = function (a, o, n) {
      const t = STATE.player.hold,
        s = a * TILE + 8,
        r = o * TILE + 8,
        m = npcNear(s, r);
      if (m) {
        if (STATE.game.gift[m.d.id] === dayNumber()) return showToast(`Ya le diste un regalo a ${m.d.n} hoy.`);
        (giftNpc(m, t), (STATE.player.hold = null));
        return;
      }
      if (n.k === "bld" && n.b === "caja") {
        const j = shipItem(t);
        ((STATE.player.hold = null),
          audioEngine.sfx("moneda"),
          spawnBurst("spark", s, r - 4, 8),
          floatText(s, r - 10, `+${j} G mañana`, "#ffe27a"),
          checkQuestProgress());
        return;
      }
      if (STATE.game.horse && !STATE.player.ride && Math.abs(STATE.game.horse.x - s) < 16 && Math.abs(STATE.game.horse.y - r) < 14) {
        const j = shipItem(t);
        ((STATE.player.hold = null),
          audioEngine.sfx("moneda"),
          floatText(STATE.game.horse.x, STATE.game.horse.y - 22, `Alforjas: +${j} G mañana`, "#ffe27a"));
        return;
      }
      if (n.k === "incub") return putEggInIncubator(s, r);
      if (n.k === "bld" && n.b === "duendes") return ((STATE.player.hold = null), STATE.phase4.giveSprite(t));
      if (n.k === "water" && STATE.game.scene === "hill" && STATE.phase4.offer(t, s, r)) {
        STATE.player.hold = null;
        return;
      }
      if (n.k === "water")
        return (
          (STATE.player.hold = null),
          audioEngine.sfx("agua"),
          spawnBurst("water", s, r, 10),
          floatText(s, r - 10, "Lo lanzaste al agua")
        );
      if (
        STATE.game.scene === "farm" &&
        !SOLID_TILES[n.k] &&
        n.k !== "bld" &&
        !(n.k === "soil" && n.crop) &&
        !STATE.game.ground.some((j) => j.x === a && j.y === o)
      ) {
        (STATE.game.ground.push({ x: a, y: o, id: t }), (STATE.player.hold = null), audioEngine.sfx("tierra"));
        return;
      }
      (audioEngine.sfx("error"), showToast("No puedes soltarlo aquí. Usa Herr. para guardarlo en la mochila."));
    };

export const giftNpc = function (a, o, n) {
      const t = a.d;
      STATE.game.gift[t.id] = dayNumber();
      const s = t.likes.includes(o),
        r = t.hates.includes(o);
      (addFriendship(t.id, s ? 8 : r ? -3 : 3),
        audioEngine.sfx(s ? "mision" : r ? "error" : "cosecha"),
        sayDialog(
          t.n,
          s
            ? "¡Me encanta! Gracias de corazón."
            : r
              ? "Eh… gracias, supongo."
              : "Gracias, qué detalle tan bonito.",
          [{ t: "De nada" }],
          ICON_URLS["npc_" + t.id],
        ),
        s && floatText(a.x, a.y - 22, "♥ ♥", "#ff8aa0"));
    };

export const eatPowerBerry = function (a, o) {
      return STATE.game.berry[a]
        ? !1
        : ((STATE.game.berry[a] = 1),
          (STATE.game.st = Math.min(maxStamina(), STATE.game.st + 10)),
          audioEngine.sfx("mision"),
          spawnBurst("spark", STATE.player.x, STATE.player.y - 14, 16),
          setTimeout(
            () =>
              sayDialog(
                "Baya de poder",
                `${o} Tu energía máxima sube a ${maxStamina()}.`,
                [{ t: "¡Genial!" }],
                ICON_URLS.baya,
              ),
            300,
          ),
          !0);
    };

export const openHotSprings = function () {
      openDialog(
        "<h2>Aguas termales</h2><p>¿Darte un baño caliente? Pasa una hora y recuperas toda la energía y el cansancio.</p>",
        [
          {
            t: "Bañarme",
            f: () => {
              (audioEngine.sfx("agua"),
                fadeTo(
                  "…",
                  () => {
                    ((STATE.game.min += 60),
                      (STATE.game.st = maxStamina()),
                      (STATE.game.fat = 0),
                      bumpStat("baths"),
                      (STATE.dialogOpen = !1),
                      floatText(STATE.player.x, STATE.player.y - 22, "Como nuevo", "#a8ff8a"));
                  },
                  700,
                ));
            },
          },
          { t: "Ahora no" },
        ],
      );
    };

export const petDog = function () {
      const a = STATE.game.dog;
      if ((audioEngine.sfx("gallina"), a.petted)) return floatText(a.x, a.y - 14, "¡Guau!");
      ((a.petted = !0), (a.aff = Math.min(100, a.aff + 3)), floatText(a.x, a.y - 16, "♥", "#ff8aa0"));
    };

export const mountOrBrushHorse = function (a) {
      const o = STATE.game.horse;
      if (a === "cepillo" && !o.brushed)
        return (
          (o.brushed = !0),
          (o.aff = Math.min(100, o.aff + 3)),
          audioEngine.sfx("arrancar"),
          spawnBurst("spark", o.x, o.y - 10, 8),
          floatText(o.x, o.y - 24, "♥", "#ff8aa0")
        );
      ((STATE.player.ride = !0),
        (STATE.player.x = o.x),
        (STATE.player.y = o.y),
        audioEngine.sfx("puerta"),
        showToast(`Montaste a ${o.name}. Pulsa Usar para bajarte.`));
    };

export const dismountHorse = function () {
      const a = STATE.game.horse;
      ((a.x = STATE.player.x), (a.y = STATE.player.y), (STATE.player.ride = !1));
      for (const [o, n] of [
        [0, 14],
        [14, 0],
        [-14, 0],
        [0, -14],
      ])
        if (canStandAt(STATE.player.x + o, STATE.player.y + n)) {
          ((STATE.player.x += o), (STATE.player.y += n));
          break;
        }
      audioEngine.sfx("puerta");
    };

export const nameDogDialog = function (a) {
      (openDialog(
        `<h2>Un nuevo amigo</h2><p>Junto a la puerta te espera un cachorro que cuidaba tu abuelo. ¿Cómo se va a llamar?</p><input id="dogname" class="namein" maxlength="12" value="${STATE.game.dog.name}">`,
        [
          {
            t: "Listo",
            f: () => {
              const o = (byId("dogname").value || "").trim();
              (o && (STATE.game.dog.name = o.replace(/[<>&"']/g, "")), saveGame());
            },
          },
        ],
      ),
        setTimeout(() => {
          const o = byId("dogname");
          o && o.select();
        }, 50));
    };

export const getToolTargets = function (a, o, n) {
      const [t, s] = DIR_VECTORS[STATE.player.dir];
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

export const startCharge = function (a, o, n) {
      STATE.toolCharge = { t: 0, tool: a, lvl: 1 };
    };

export const releaseCharge = function () {
      if (!STATE.toolCharge) return;
      const a = STATE.toolCharge;
      if (((STATE.toolCharge = null), STATE.dialogOpen || STATE.game.st <= 0)) return;
      const { x: o, y: n } = facingTile();
      STATE.toolSwing = { t: 0, dur: 0.3, tool: a.tool, x: o, y: n, done: !1, lvl: a.lvl };
    };

export const updateCharge = function (a) {
      if (!STATE.toolCharge) return;
      STATE.toolCharge.t += a;
      const o = STATE.game.lvl[STATE.toolCharge.tool] || 1,
        n = Math.min(o, 1 + Math.floor(STATE.toolCharge.t / 0.45));
      n > STATE.toolCharge.lvl && ((STATE.toolCharge.lvl = n), audioEngine.sfx("blip"), spawnBurst("spark", STATE.player.x, STATE.player.y - 8, 4 + n * 2));
    };
