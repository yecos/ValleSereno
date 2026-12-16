// Uso de herramientas sobre la tierra, maleza y rocas.
// Extraído de game.js; los nombres internos siguen minificados.
import { audioEngine } from '../audio/audio.js';
import { S } from '../render/character.js';
import { st } from '../render/color.js';
import { buildHouseSprite } from '../render/furniture.js';
import { STATE } from '../core/store.js';
import { CHARGEABLE_TOOLS, SEASON_NAMES, TILE, WATER_CAPACITY } from '../core/constants.js';
import { CROP_DEFS, ORES, TOOLS } from '../core/content.js';
import { cropSeasonLabel, dayNumber, groundKind, growsInSeason, inFarmField, isInHouse, isIndoors, npcNear } from '../core/helpers.js';
import { refreshTerrainAround } from '../render/terrain.js';
import { eatPowerBerry, checkAchievements, holdItem, petDog, startCharge, dismountHorse, useHeldItem, getToolTargets, openHotSprings, mountOrBrushHorse } from './farm.js';
import { feedTrough, rollOreDrop, startFishing, reelIn, interactAnimal, talkToNpc, checkShopHours } from './interactions.js';
import { openForge, openRanch, openTownHall, nextFestival } from './livestock.js';
import { tryEnterBuilding, openClinic, openChurch, openSupermarket, getInterior, openTavern, facingTile, openLibrary, openCarpenter } from '../ui/building-menus.js';
import { showToast, bumpStat, floatText, tileAt, sayDialog, spawnBurst, bagCount, openDialog, formatTime } from '../ui/dialogs.js';
import { openSeedShop } from '../ui/panels.js';
import { goToSleep, itemSellPrice, enterHouse, checkQuestProgress } from '../world/doors-and-sleep.js';
import { breakMineRock, openMineElevator, openShop } from '../world/scenes.js';

export const performAction = function () {
      if (STATE.dialogOpen || STATE.toolSwing || STATE.onTitle) return;
      const { x: a, y: o } = facingTile(),
        n = tileAt(a, o),
        t = TOOLS[STATE.game.tool].id;
      if (STATE.game.scene === "in") {
        if (STATE.farmBuildings.is(STATE.game.inside)) return STATE.farmBuildings.act(a, o, n);
        const H = getInterior(STATE.game.inside);
        if (n.k === "C" || (a === H.owner[0] && o === H.owner[1])) {
          const L = {
            super: openSupermarket,
            clinica: openClinic,
            taberna: openTavern,
            iglesia: openChurch,
            biblio: openLibrary,
            carpin: openCarpenter,
            herreria: openForge,
            ganaderia: openRanch,
            ayunt: openTownHall,
          }[STATE.game.inside];
          return (audioEngine.sfx("menu"), L());
        }
        return n.k === "X" && STATE.game.inside === "biblio"
          ? openLibrary()
          : n.k === "X" && STATE.game.inside === "iglesia"
            ? openChurch()
            : n.k === "X" && STATE.game.inside === "taberna"
              ? sayDialog("Mesa", "Huele a sopa caliente y a pan recién hecho.", [{ t: "Cerrar" }])
              : void 0;
      }
      if (isInHouse()) {
        const H = npcNear(a * TILE + 8, o * TILE + 8);
        if (H)
          return ((H.dir = { up: "down", down: "up", left: "right", right: "left" }[STATE.player.dir]), talkToNpc(H));
        if (STATE.romance.houseAct(a, o)) return;
        if (n.k === "B")
          return openDialog(
            `<h2>Tu cama</h2><p>Son las ${formatTime(STATE.game.min)}. ¿Dormir hasta mañana? La partida se guarda.</p>`,
            [{ t: "Dormir", f: () => goToSleep("cama") }, { t: "Todavía no" }],
          );
        if (n.k === "T") return (audioEngine.sfx("blip"), STATE.phase4.tv());
        if (n.k === "K") return (audioEngine.sfx("menu"), STATE.phase4.kitchen());
        if (n.k === "c") {
          const L = nextFestival();
          return sayDialog(
            "Calendario",
            `${SEASON_NAMES[STATE.game.season]} ${STATE.game.day}, año ${STATE.game.year}. Faltan ${30 - STATE.game.day} días para ${SEASON_NAMES[(STATE.game.season + 1) % 4]}.${L ? ` Próximo festival: ${L.f.n} (${SEASON_NAMES[L.f.s]} ${L.f.d}).` : ""}${STATE.romance.calText()}`,
            [{ t: "Cerrar" }],
          );
        }
        return n.k === "S"
          ? sayDialog(
              "Estante",
              'Los cuadernos del abuelo: "Riega cada mañana, cosecha con paciencia y nunca trabajes de noche".',
              [{ t: "Cerrar" }],
            )
          : n.k === "t"
            ? sayDialog("Mesa", "La mesa que hizo el abuelo con madera del valle. Aún huele a pino.", [
                { t: "Cerrar" },
              ])
            : void 0;
      }
      if (STATE.fishing) return reelIn();
      if (STATE.player.ride) return dismountHorse();
      if (
        STATE.player.hold &&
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
        return useHeldItem(a, o, n);
      const s = STATE.game.ground.findIndex((H) => H.x === a && H.y === o);
      if (s >= 0) {
        (holdItem(STATE.game.ground[s].id), STATE.game.ground.splice(s, 1));
        return;
      }
      if (
        STATE.game.horse &&
        Math.abs(STATE.game.horse.x - (a * TILE + 8)) < 16 &&
        Math.abs(STATE.game.horse.y - (o * TILE + 8)) < 14
      )
        return mountOrBrushHorse(t);
      if (n.hot) return openHotSprings();
      if (n.k === "forage") {
        (holdItem(n.id),
          (STATE.map[o][a] = { k: groundKind(), g: n.g }),
          bumpStat("forage"),
          spawnBurst("spark", a * TILE + 8, o * TILE + 8, 6),
          checkAchievements());
        return;
      }
      if (n.k === "incub")
        return showToast(
          STATE.game.incub
            ? `Un huevo se incuba: nace en ${STATE.game.incub.until - dayNumber()} días.`
            : "La incubadora. Trae un huevo en las manos para que nazca un pollito.",
        );
      if (n.k === "bld" && n.b === "silo")
        return showToast(`Silo: ${STATE.game.fodder} de forraje. Córtalo con la hoz o cómpralo con Julián.`);
      const r = npcNear(a * TILE + 8, o * TILE + 8);
      if (r)
        return ((r.dir = { up: "down", down: "up", left: "right", right: "left" }[STATE.player.dir]), talkToNpc(r));
      if (STATE.game.dog && Math.abs(STATE.game.dog.x - (a * TILE + 8)) < 12 && Math.abs(STATE.game.dog.y - (o * TILE + 8)) < 12)
        return petDog();
      const m = STATE.game.animals.find(
        (H) => Math.abs(H.x - (a * TILE + 8)) < 13 && Math.abs(H.y - (o * TILE + 8)) < 12,
      );
      if (m) return interactAnimal(m, t);
      if (n.k === "trough") return feedTrough();
      if (t === "cana" && n.k === "water") return startFishing(a, o);
      if (n.k === "bld") {
        if (n.b === "casa") return enterHouse();
        if (n.b === "herreria") return checkShopHours("La herrería") && tryEnterBuilding("herreria");
        if (n.b === "ganaderia") return checkShopHours("La ganadería") && tryEnterBuilding("ganaderia");
        if (n.b === "ayunt") return checkShopHours("El ayuntamiento") && tryEnterBuilding("ayunt");
        if (n.b === "establo") return tryEnterBuilding("establo");
        if (n.b === "gallinero") return tryEnterBuilding("gallinero");
        if (n.b === "duendes") {
          if (STATE.player.hold) {
            const H = STATE.player.hold;
            return ((STATE.player.hold = null), STATE.phase4.giveSprite(H));
          }
          return (audioEngine.sfx("menu"), STATE.phase4.hutMenu());
        }
        if (n.b === "mina") return openMineElevator();
        if (n.b === "super") return openShop("super") && tryEnterBuilding("super");
        if (n.b === "clinica") return openShop("clinica") && tryEnterBuilding("clinica");
        if (n.b === "taberna") return openShop("taberna") && tryEnterBuilding("taberna");
        if (n.b === "iglesia") return openShop("iglesia") && tryEnterBuilding("iglesia");
        if (n.b === "biblio") return openShop("biblio") && tryEnterBuilding("biblio");
        if (n.b === "carpin") return openShop("carpin") && tryEnterBuilding("carpin");
        if (n.b === "casaA" || n.b === "casaB")
          return showToast(
            n.b === "casaA"
              ? "La casa de Gonzalo y Samuel. Huele a aserrín."
              : "La casa de la abuela Carmen. Se oye una radio vieja.",
          );
        if (n.b === "casaL") return showToast("La casa de Lucía. Huele a flores.");
        if (n.b === "casaT") return showToast("La casa de Tomás. Hay redes colgadas en la ventana.");
        if (n.b === "tienda")
          return STATE.game.min >= 1020
            ? (audioEngine.sfx("error"), showToast("La tienda de Doña Rosa abre de 6:00 a 17:00."))
            : (audioEngine.sfx("menu"), openSeedShop());
        if (n.b === "caja") {
          const H = bagCount();
          if (!H) return showToast("La caja de envíos: deja aquí tu cosecha.");
          let L = 0,
            N = 0;
          for (const [ua, X] of Object.entries(STATE.game.bag)) ((L += X * itemSellPrice(ua)), CROP_DEFS[ua] && (N += X));
          ((STATE.game.ship += L), (STATE.game.shipN += H));
          const ea = {};
          for (const ua of ["pluma", "almuerzo"]) STATE.game.bag[ua] && (ea[ua] = STATE.game.bag[ua]);
          ((STATE.game.bag = ea),
            bumpStat("shipped", H),
            bumpStat("crops", N),
            (STATE.game.seasonShip = (STATE.game.seasonShip || 0) + H),
            audioEngine.sfx("moneda"),
            spawnBurst("spark", a * TILE + 8, o * TILE + 4, 10),
            floatText(a * TILE + 8, o * TILE - 2, `+${L} G mañana`, "#ffe27a"),
            checkQuestProgress());
          return;
        }
      }
      const $ = STATE.game.hens.find((H) => Math.floor(H.x / TILE) === a && Math.floor(H.y / TILE) === o);
      if ($)
        return (
          audioEngine.sfx("gallina"),
          $.fed
            ? showToast("Esta gallina ya comió hoy.")
            : STATE.game.feed <= 0
              ? showToast("No tienes alimento. Cómpralo con Doña Rosa.")
              : (STATE.game.feed--,
                ($.fed = !0),
                spawnBurst("feather", $.x, $.y - 4, 6),
                floatText($.x, $.y - 12, "¡Co-co!"))
        );
      const j = STATE.game.eggs.findIndex((H) => H.x === a && H.y === o);
      if (j >= 0) {
        (STATE.game.eggs.splice(j, 1), holdItem("huevo"), spawnBurst("spark", a * TILE + 8, o * TILE + 10, 6));
        return;
      }
      if (!(STATE.game.st <= 0)) {
        if (CHARGEABLE_TOOLS[t] && (STATE.game.lvl[t] || 1) > 1) return startCharge(t);
        STATE.toolSwing = { t: 0, dur: 0.3, tool: t, x: a, y: o, done: !1, lvl: 1 };
      }
    };

export const useToolOnTile = function (a, o, n, t = 1) {
      const s = tileAt(a, o),
        r = a * TILE + 8,
        m = o * TILE + 10,
        $ = WATER_CAPACITY[STATE.game.lvl.regadera];
      let j = 0;
      const H = (L) => {
        L && showToast(L);
      };
      if (n === "regadera" && s.k === "water")
        return (
          (STATE.game.water = $),
          audioEngine.sfx("llenar"),
          spawnBurst("water", r, m, 10),
          floatText(r, m - 8, `Agua ${$}/${$}`, "#bfe6ff")
        );
      if (n === "azada") {
        let L = 0;
        for (const [N, ea] of getToolTargets(a, o, t)) {
          const ua = tileAt(N, ea);
          ua.k === "grass" && STATE.game.scene === "farm" && inFarmField(N, ea)
            ? ((STATE.game.map[ea][N] = { k: "soil", wet: STATE.game.weather === "lluvia" }),
              L++,
              spawnBurst("dirt", N * TILE + 8, ea * TILE + 10, 5))
            : ua.k === "soil" && ua.crop && ua.crop.dead && ((ua.crop = null), L++);
        }
        L
          ? ((j = 1 + t), bumpStat("tilled", L), audioEngine.sfx("azada"))
          : (audioEngine.sfx("tierra"),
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
        if (STATE.game.water <= 0)
          return (audioEngine.sfx("error"), H("La regadera está vacía. Rellénala en el estanque o el río."));
        let L = 0;
        for (const [N, ea] of getToolTargets(a, o, t)) {
          const ua = tileAt(N, ea);
          ua.k === "soil" &&
            STATE.game.water > 0 &&
            (STATE.game.water--,
            ua.wet || bumpStat("watered"),
            (ua.wet = !0),
            L++,
            spawnBurst("water", N * TILE + 8, ea * TILE + 10, 4));
        }
        L ? ((j = t), audioEngine.sfx("agua")) : (audioEngine.sfx("agua"), spawnBurst("water", r, m, 4));
      } else if (n === "martillo")
        if (s.k === "rock" && STATE.game.scene === "mine")
          (breakMineRock(a, o, s),
            (j = [0, 4, 3, 2, 1][STATE.game.lvl.martillo]),
            audioEngine.sfx("roca"),
            spawnBurst("rock", r, m, 14),
            (STATE.shakeTime = 0.18));
        else if (s.k === "rock") {
          ((STATE.map[o][a] = { k: groundKind(), g: s.g }),
            (j = [0, 4, 3, 2, 1][STATE.game.lvl.martillo]),
            Math.random() < 0.015 && eatPowerBerry("roca", "Dentro de la roca había una baya de poder."),
            bumpStat("rocks"),
            audioEngine.sfx("roca"),
            spawnBurst("rock", r, m, 14),
            (STATE.shakeTime = 0.18));
          const L = rollOreDrop();
          L &&
            (STATE.game.ores[L]++,
            bumpStat(L),
            audioEngine.sfx("mision"),
            spawnBurst("spark", r, m - 6, 10),
            floatText(r, m - 12, `¡${ORES[L].n}!`, L === "oro" ? "#ffe27a" : "#ffffff"));
        } else
          s.k === "soil" && !s.crop
            ? ((STATE.map[o][a] = { k: groundKind() }), (j = 1), audioEngine.sfx("martillo"), spawnBurst("dirt", r, m))
            : audioEngine.sfx("martillo");
      else if (n === "semillas") {
        const L = STATE.game.sel;
        if (!STATE.game.seeds[L])
          return (
            audioEngine.sfx("error"),
            H("No tienes esas semillas. Abre la Bolsa o visita a Doña Rosa.")
          );
        if (!growsInSeason(CROP_DEFS[L], STATE.game.season))
          return (audioEngine.sfx("error"), H(`${CROP_DEFS[L].n} solo crece en ${cropSeasonLabel(CROP_DEFS[L])}.`));
        let N = 0;
        for (let ea = o - 1; ea <= o + 1; ea++)
          for (let ua = a - 1; ua <= a + 1; ua++) {
            const X = tileAt(ua, ea);
            X.k === "soil" &&
              !X.crop &&
              ((X.crop = { type: L, age: 0 }), N++, spawnBurst("seed", ua * TILE + 8, ea * TILE + 10, 3));
          }
        if (!N) return (audioEngine.sfx("error"), H("Necesitas tierra arada para sembrar."));
        (STATE.game.seeds[L]--,
          (j = 1),
          bumpStat("planted"),
          audioEngine.sfx("sembrar"),
          floatText(r, m - 8, `Sembraste ${N} ${CROP_DEFS[L].n.toLowerCase()}`));
      } else if (n === "mano") {
        if (s.k === "weed")
          ((STATE.map[o][a] = { k: groundKind() }), (j = 1), bumpStat("weeds"), audioEngine.sfx("arrancar"), spawnBurst("weed", r, m, 10));
        else if (s.k === "soil" && s.crop) {
          const L = s.crop,
            N = CROP_DEFS[L.type];
          L.dead
            ? ((s.crop = null), audioEngine.sfx("arrancar"), spawnBurst("weed", r, m))
            : N.kind === "grass"
              ? showToast("El pasto se corta con la hoz y va directo al silo.")
              : L.age >= N.days
                ? (holdItem(L.type),
                  N.regrow ? (L.age = N.days - N.regrow) : (s.crop = null),
                  bumpStat("harvested"),
                  audioEngine.sfx("cosecha"),
                  spawnBurst("spark", r, m - 6, 12),
                  floatText(r, m - 10, `+1 ${N.n}`))
                : showToast(`${N.n}: faltan ${N.days - L.age} días${s.wet ? "" : ". ¡Riégalo hoy!"}`);
        }
      } else if (n === "hoz") {
        let L = 0,
          N = 0;
        for (const [ea, ua] of getToolTargets(a, o, t)) {
          const X = tileAt(ea, ua);
          X.k === "weed"
            ? ((STATE.map[ua][ea] = { k: groundKind() }), L++, bumpStat("weeds"), spawnBurst("weed", ea * TILE + 8, ua * TILE + 10, 6))
            : X.k === "soil" &&
                X.crop &&
                CROP_DEFS[X.crop.type].kind === "grass" &&
                X.crop.age >= CROP_DEFS[X.crop.type].days
              ? ((X.crop.age = CROP_DEFS[X.crop.type].days - CROP_DEFS[X.crop.type].regrow),
                N++,
                spawnBurst("weed", ea * TILE + 8, ua * TILE + 10, 6))
              : X.k === "soil" && X.crop && X.crop.dead && ((X.crop = null), L++);
        }
        L || N
          ? ((j = t),
            audioEngine.sfx("arrancar"),
            N &&
              ((STATE.game.fodder += N),
              bumpStat("fodderCut", N),
              floatText(r, m - 10, `+${N} forraje al silo`, "#d8f2a8")))
          : audioEngine.sfx("arrancar");
      } else
        n === "hacha"
          ? s.k === "branch"
            ? ((STATE.map[o][a] = { k: groundKind() }),
              (STATE.game.wood += 1),
              (j = 2),
              audioEngine.sfx("martillo"),
              spawnBurst("dirt", r, m, 8),
              floatText(r, m - 10, "+1 madera"))
            : s.k === "stump"
              ? ((s.hp = (s.hp ?? [0, 3, 2, 1, 1][STATE.game.lvl.hacha]) - 1),
                (j = [0, 4, 3, 2, 1][STATE.game.lvl.hacha]),
                audioEngine.sfx("martillo"),
                spawnBurst("dirt", r, m, 10),
                (STATE.shakeTime = 0.12),
                s.hp <= 0 &&
                  ((STATE.map[o][a] = { k: groundKind() }),
                  (STATE.game.wood += 6),
                  bumpStat("stumps"),
                  floatText(r, m - 10, "+6 madera"),
                  audioEngine.sfx("roca")))
              : audioEngine.sfx("martillo")
          : n === "cepillo"
            ? (audioEngine.sfx("blip"), H("Ponte frente a un animal o a tu caballo para cepillarlo."))
            : n === "cana"
              ? (audioEngine.sfx("blip"), H("Lanza la caña frente al agua: el estanque o el río."))
              : (n === "ordenadora" || n === "tijeras") &&
                (audioEngine.sfx("blip"),
                H(
                  n === "ordenadora"
                    ? "Ponte frente a una vaca para ordeñarla."
                    : "Ponte frente a una oveja para esquilarla.",
                ));
      (j && (j = STATE.phase4.cost(n, j)),
        j && STATE.game.st < 30 && (STATE.game.fat = Math.min(100, STATE.game.fat + j * 1.5)),
        STATE.game.fat >= 100 &&
          !STATE.collapsing &&
          ((STATE.collapsing = !0),
          setTimeout(() => {
            ((STATE.collapsing = !1), goToSleep("cansancio"));
          }, 500)),
        j &&
          ((STATE.game.st = Math.max(0, STATE.game.st - j)),
          STATE.game.st <= 0 && !STATE.collapsing
            ? ((STATE.collapsing = !0),
              setTimeout(() => {
                ((STATE.collapsing = !1), goToSleep("cansancio"));
              }, 500))
            : STATE.game.st < 20 && STATE.game.st + j >= 20 && showToast("Estás muy cansado. Come algo o ve a descansar.")),
        isIndoors() || refreshTerrainAround(a, o),
        checkQuestProgress(),
        checkAchievements());
    };
