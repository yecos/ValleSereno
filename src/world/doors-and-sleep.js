// Misiones en pantalla, clima, dormir, puertas y colisiones.
// Extraído de game.js; los nombres internos siguen minificados.
import { audioEngine } from '../audio/audio.js';
import { st } from '../render/color.js';
import { STATE } from '../core/store.js';
import { clearButtonHighlight } from '../core/loop-and-input.js';
import { saveGame } from '../core/save.js';
import { ICON_URLS } from '../core/caches.js';
import { byId } from '../core/canvas.js';
import { CORE_H, CORE_W, FARM_BUILDINGS, FOUNTAIN_AREA, MAP_H, MAP_W, SEASON_NAMES, TILE, WEATHER_NAMES, WEEKDAY_NAMES } from '../core/constants.js';
import { CROP_DEFS, ITEM_DEFS, ORES, QUESTS } from '../core/content.js';
import { dayNumber, growsInSeason, inPlaza, maxStamina } from '../core/helpers.js';
import { dismountHorse, endingSummaryHtml } from '../systems/farm.js';
import { todaysFestival } from '../systems/livestock.js';
import { showToast, bumpStat, floatText, fadeTo, spawnBurst, openDialog } from '../ui/dialogs.js';
import { achievementProgress } from '../ui/panels.js';
import { updateAnimalsOvernight, invalidateTerrain } from './scenes.js';
import { WORLD, spawnPx } from '../data/world.js';

export const checkQuestProgress = function () {
      const a = QUESTS[STATE.game.quest];
      !a ||
        STATE.onTitle ||
        (achievementProgress(a) >= a.n &&
          (STATE.game.quest++,
          (STATE.game.money += a.r),
          audioEngine.sfx("mision"),
          spawnBurst("spark", STATE.player.x, STATE.player.y - 14, 14),
          floatText(
            STATE.player.x,
            STATE.player.y - 22,
            a.r ? `¡Objetivo cumplido! +${a.r} G` : "¡Objetivo cumplido!",
            "#ffe27a",
          )));
    };

export const renderQuestHud = function () {
      const a = QUESTS[STATE.game.quest],
        o = byId("quest");
      if (!a || STATE.onTitle || STATE.dialogOpen) {
        o.classList.remove("on");
        return;
      }
      const n = STATE.game.quest + ":" + achievementProgress(a);
      (n !== STATE.questText && ((STATE.questText = n), (STATE.questTimer = 6)),
        (STATE.questTimer -= 0.2),
        o.classList.toggle("mini", STATE.questTimer <= 0),
        o.classList.add("on"),
        (o.querySelector("b").textContent = a.t),
        (o.querySelector("i").textContent = `${Math.min(achievementProgress(a), a.n)}/${a.n}`));
    };

export const rollWeather = function (a) {
      const o = Math.random();
      return a === 3 ? (o < 0.3 ? "nieve" : "sol") : o < [0.25, 0.15, 0.22][a] ? "lluvia" : "sol";
    };

export const advanceDay = function (a) {
      const o = STATE.game.min >= 1440;
      for (let j = 0; j < MAP_H; j++)
        for (let H = 0; H < MAP_W; H++) {
          const L = STATE.game.map[j][H];
          if (L.k !== "soil") continue;
          const N = L.crop;
          (N && !N.dead && L.wet && N.age < CROP_DEFS[N.type].days && N.age++, (L.wet = !1));
        }
      const n = STATE.game.trough === dayNumber();
      updateAnimalsOvernight(n);
      for (const j of STATE.game.animals)
        j.sick ||
          (n
            ? ((j.aff = Math.min(100, j.aff + 1)),
              j.type === "vaca" ? (j.milk = !0) : (j.wool = Math.min(3, j.wool + 1)))
            : ((j.aff = Math.max(0, j.aff - 4)), (j.milk = !1)),
          (j.petted = !1));
      STATE.farmBuildings.lay();
      const t = STATE.game.ship;
      ((STATE.game.money += t), (STATE.game.total += t), (STATE.game.ship = 0), (STATE.game.shipN = 0), STATE.game.day++);
      let s = !1;
      if (
        (STATE.game.day > 30 &&
          ((STATE.game.day = 1), STATE.game.season++, (s = !0), STATE.game.season > 3 && ((STATE.game.season = 0), STATE.game.year++)),
        s)
      ) {
        STATE.game.seasonShip = 0;
        for (const j of STATE.game.map)
          for (const H of j) H.crop && !growsInSeason(CROP_DEFS[H.crop.type], STATE.game.season) && (H.crop.dead = !0);
      }
      scatterRocks();
      const r = STATE.game.year === 4 && STATE.game.season === 0 && STATE.game.day === 1 && !STATE.game.ended;
      for (let j = 0; j < 5; j++) {
        const H = WORLD.field.x0 + Math.floor(Math.random() * (WORLD.field.x1 - WORLD.field.x0 + 1)),
          L = WORLD.field.y0 + Math.floor(Math.random() * (WORLD.field.y1 - WORLD.field.y0 + 1));
        STATE.game.map[L][H].k === "grass" && STATE.game.season !== 3 && (STATE.game.map[L][H] = { k: "weed" });
      }
      if (
        ((STATE.game.weather = STATE.game.tomorrow), (STATE.game.tomorrow = rollWeather(STATE.game.season)), STATE.phase4.weather(), STATE.game.weather === "lluvia")
      )
        for (const j of STATE.game.map) for (const H of j) H.k === "soil" && (H.wet = !0);
      ((STATE.game.min = 360),
        (STATE.game.st = Math.round(maxStamina() * (a === "cama" ? (o ? 0.75 : 1) : 0.5))),
        (STATE.game.fat = a === "cama" ? (o ? 25 : 0) : 40),
        STATE.player.ride && dismountHorse(),
        STATE.game.dog && ((STATE.game.dog.x = spawnPx(WORLD.spawn.player, TILE).x), (STATE.game.dog.y = spawnPx(WORLD.spawn.player, TILE).y)),
        (STATE.game.scene = "house"),
        (STATE.player.x = 3 * TILE + 8),
        (STATE.player.y = 3 * TILE + 8),
        (STATE.player.dir = "down"),
        bumpStat("slept"),
        s ? invalidateTerrain() : (STATE.bladesDirty = !0),
        (STATE.npcScheduleKey = ""),
        saveGame());
      const m = [];
      (a === "cansancio" &&
        m.push("Te desmayaste de cansancio. Alguien te llevó a casa. Hoy tienes media energía."),
        a === "tarde" && m.push("Te quedaste dormido afuera. Hoy tienes media energía."),
        s &&
          m.push(`¡Comienza ${SEASON_NAMES[STATE.game.season]}! Los cultivos de la estación anterior se marchitaron.`),
        t && m.push(`El comprador pasó por la caja de envíos: ganaste <b>${t} G</b>.`),
        m.push(
          `Clima: ${STATE.phase4.wname() || WEATHER_NAMES[STATE.game.weather]}${STATE.game.weather === "lluvia" ? ". La lluvia regó tus cultivos." : "."}`,
        ),
        STATE.game.animals.some((j) => j.sick) &&
          m.push(
            "Algún animal está enfermo. Dale medicina (la vende Julián) y aliméntalo cada día.",
          ),
        STATE.game.animals.length &&
          !n &&
          m.push("Tus animales no comieron ayer y están tristes. Pon forraje en el comedero."));
      const $ = todaysFestival();
      return (
        $ &&
          m.push(
            `¡Hoy es el <b>${$.n}</b>! En la plaza del pueblo de ${$.h[0]}:00 a ${$.h[1]}:00.`,
          ),
        STATE.romance.day(m),
        STATE.phase4.day(m),
        saveGame(),
        { lines: m, paid: t, ending: r }
      );
    };

export const goToSleep = function (a) {
      STATE.onTitle ||
        (audioEngine.sfx(a === "cama" ? "dormir" : "cansado"),
        fadeTo(
          a === "cama" ? "Zzz…" : "…",
          () => {
            const o = advanceDay(a);
            setTimeout(() => {
              if (o.ending) {
                (openDialog(endingSummaryHtml(), [{ t: "Seguir jugando", f: () => showMorningSummary(o) }]), audioEngine.sfx("mision"));
                return;
              }
              showMorningSummary(o);
            }, 900);
          },
          1300,
        ));
    };

export const showMorningSummary = function (a) {
      (openDialog(
        `<div class="morning"><img src="${ICON_URLS["s" + STATE.game.season]}" alt=""><div><h2>${SEASON_NAMES[STATE.game.season]} ${STATE.game.day}</h2><span>${WEEKDAY_NAMES[(STATE.game.day - 1) % 7]} · Año ${STATE.game.year} · Partida guardada</span></div><img src="${ICON_URLS[STATE.phase4.weatherIcon() || STATE.game.weather]}" alt=""></div>` +
          a.lines.map((o) => `<p>${o}</p>`).join(""),
        [
          {
            t: "¡A trabajar!",
            f: () => {
              (checkQuestProgress(), STATE.romance.morning());
            },
          },
        ],
      ),
        a.paid && audioEngine.sfx("moneda"));
    };

export const enterHouse = function () {
      if (STATE.player.ride) return showToast("Bájate del caballo para entrar.");
      (audioEngine.sfx("puerta"),
        fadeTo("", () => {
          ((STATE.game.scene = "house"), (STATE.player.x = 4 * TILE + 8), (STATE.player.y = 6 * TILE + 8), (STATE.player.dir = "up"), (STATE.dialogOpen = !1));
        }));
    };

export const leaveHouse = function () {
      const a = STATE.phase4.blockedExit();
      if (a) return ((STATE.player.y = 6 * TILE + 2), (STATE.player.dir = "up"), (STATE.inputDirs = {}), clearButtonHighlight(), audioEngine.sfx("error"), showToast(a));
      (audioEngine.sfx("puerta"),
        fadeTo("", () => {
          ((STATE.game.scene = "farm"), (STATE.player.x = spawnPx(WORLD.spawn.houseExit, TILE).x), (STATE.player.y = spawnPx(WORLD.spawn.houseExit, TILE).y), (STATE.player.dir = "down"), (STATE.dialogOpen = !1));
        }));
    };

export const itemDisplayName = function (a) {
      return CROP_DEFS[a] ? CROP_DEFS[a].n : ITEM_DEFS[a] ? ITEM_DEFS[a].n : ORES[a] ? ORES[a].n : a;
    };

export const itemSellPrice = function (a) {
      return CROP_DEFS[a] ? CROP_DEFS[a].sell : ITEM_DEFS[a] ? ITEM_DEFS[a].sell : ORES[a] ? ORES[a].sell : 0;
    };

export const itemEnergy = function (a) {
      return CROP_DEFS[a] ? Math.round(CROP_DEFS[a].sell / 6) + 5 : ITEM_DEFS[a] ? ITEM_DEFS[a].eat : 0;
    };

export const iconFor = function (a) {
      return ICON_URLS[a] || ICON_URLS[a.replace(/[BOF]$/, "")] || "";
    };

export const buildPasture = function (a) {
      a[4][25] = { k: "path" };
      for (let o = 7; o <= 18; o++) a[o][18] = o === 12 ? { k: "grass" } : { k: "fence" };
      for (let o = 7; o <= 18; o++) for (let n = 19; n <= 24; n++) a[o][n] = { k: "grass" };
      a[10][19] = { k: "trough" };
      for (const o of FARM_BUILDINGS)
        if (o.x >= 18 && o.x < 26)
          for (let n = o.y; n < o.y + o.h; n++)
            for (let t = o.x; t < o.x + o.w; t++) a[n][t] = { k: "bld", b: o.id };
    };

export const generateTownWest = function (a, o) {
      for (let t = 0; t < CORE_H; t++)
        for (let s = 26; s < CORE_W; s++) {
          let r = "grass";
          (t === 0 || t === CORE_H - 1 || s === CORE_W - 1
            ? (r = "tree")
            : t === 4
              ? (r = "path")
              : t >= 15 && t <= 16 && s >= 27
                ? (r = "water")
                : inPlaza(s, t)
                  ? (r = s >= FOUNTAIN_AREA.x0 && s <= FOUNTAIN_AREA.x1 && t >= FOUNTAIN_AREA.y0 && t <= FOUNTAIN_AREA.y1 ? "water" : "stone")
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
      for (const t of FARM_BUILDINGS)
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

export const scatterRocks = function () {
      for (let a = 11; a <= 13; a++)
        for (let o = 27; o <= 34; o++)
          STATE.game.map[a][o].k === "grass" && Math.random() < 0.35 && (STATE.game.map[a][o] = { k: "rock" });
    };

export const friendHearts = function (a) {
      return Math.floor((STATE.game.fr[a] || 0) / 10);
    };

export const heartsHtml = function (a) {
      const o = friendHearts(a);
      return `<span class="hearts">${"♥".repeat(o)}<span>${"♥".repeat(10 - o)}</span></span>`;
    };

export const addFriendship = function (a, o) {
      STATE.game.fr[a] = Math.max(0, Math.min(100, (STATE.game.fr[a] || 0) + o));
    };
