// Punto de arranque del juego: carga los módulos y ejecuta la inicialización.
import { audioEngine } from './audio/audio.js';
import { Jt } from './render/character.js';
import { loadHdArt, spriteLib } from './render/sprites.js';
import { buildPerson } from './render/hd/person.js';
import { buildAnimals } from './render/hd/animals.js';
import { oc } from './render/title.js';
import { cc } from './systems/phase4.js';
import { nc } from './systems/romance.js';
import { bc } from './world/farm-buildings.js';
import { STATE } from './core/store.js';
import { resizeCanvas, updateDeviceLayout, gameLoop, bindHoldButton, toggleFullscreen, showTitle, clearButtonHighlight } from './core/loop-and-input.js';
import { saveGame } from './core/save.js';
import { ICON_URLS } from './core/caches.js';
import { byId, gameCanvas, gameCtx } from './core/canvas.js';
import { KEY_DIRECTIONS, WEATHER_NAMES } from './core/constants.js';
import { CROP_DEFS, ITEM_DEFS, LOOKS, NPC_LIST, TOOLS } from './core/content.js';
import { dayNumber, weekday } from './core/helpers.js';
import { paintHouseInterior } from './render/atmosphere.js';
import { eatPowerBerry, checkAchievements, holdItem, releaseCharge, shipItem, putEggInIncubator } from './systems/farm.js';
import { feedTrough, interactAnimal, openGiftMenu } from './systems/interactions.js';
import { nextFestival } from './systems/livestock.js';
import { cycleToolBack, cycleToolForward } from './systems/mine-and-fishing.js';
import { performAction } from './systems/tools.js';
import { showToast, bumpStat, floatText, fadeTo, sayDialog, spawnBurst, buildIcons, openDialog } from './ui/dialogs.js';
import { openBag } from './ui/panels.js';
import { goToSleep, addFriendship, checkQuestProgress, itemDisplayName, renderQuestHud } from './world/doors-and-sleep.js';
import './world/generation.js';
import './world/scenes.js';
import './ui/building-menus.js';
import './render/terrain.js';
import './render/entities.js';
import './render/scene.js';
import './render/lighting.js';
import { openMinimap } from './ui/minimap.js';

loadHdArt();
{
  const hdAnimals = buildAnimals();
  Object.assign(spriteLib.animals, hdAnimals.animals);
  Object.assign(spriteLib.dog, hdAnimals.dog);
  Object.assign(spriteLib.horse, hdAnimals.horse);
}
for (const a in LOOKS) a !== "farmer" && a !== "rosa" && (spriteLib.npcs[a] = buildPerson(LOOKS[a]));

addEventListener("resize", updateDeviceLayout);

(addEventListener("gamepadconnected", (a) => {
    showToast("Mando conectado: A usar · X herramienta · Y bolsa · B volver");
  }),
    document.querySelectorAll(".d").forEach((a) => {
      const o = a.dataset.d;
      a.addEventListener("pointerdown", (t) => {
        (t.preventDefault(), audioEngine.init(), (STATE.inputDirs = {}), (STATE.inputDirs[o] = 1), clearButtonHighlight(), a.classList.add("on"));
        try {
          a.releasePointerCapture(t.pointerId);
        } catch {}
      });
      const n = (t) => {
        (t.preventDefault(), (STATE.inputDirs[o] = 0), a.classList.remove("on"));
      };
      (a.addEventListener("pointerup", n),
        a.addEventListener("pointercancel", n),
        a.addEventListener("pointerleave", n));
    }),
    byId("dpad").addEventListener("pointermove", (a) => {
      if (a.pointerType === "mouse" && !a.buttons) return;
      const o = document.elementFromPoint(a.clientX, a.clientY),
        n = o && o.closest(".d");
      n && !STATE.inputDirs[n.dataset.d] && ((STATE.inputDirs = {}), (STATE.inputDirs[n.dataset.d] = 1), clearButtonHighlight(), n.classList.add("on"));
    }),
    bindHoldButton("bA", performAction, releaseCharge),
    byId("quest").addEventListener("pointerdown", (a) => {
      (a.preventDefault(), (STATE.questTimer = STATE.questTimer > 0 ? 0 : 6), renderQuestHud());
    }),
    bindHoldButton("bB", cycleToolForward),
    (byId("bag").onclick = () => {
      (audioEngine.init(), !STATE.dialogOpen && !STATE.onTitle && openBag());
    }));

(addEventListener("keydown", (a) => {
    audioEngine.init();
    const o = byId("dlg").classList.contains("on") || byId("title").classList.contains("on");
    if (KEY_DIRECTIONS[a.code]) o || ((STATE.inputDirs[KEY_DIRECTIONS[a.code]] = 1), a.preventDefault());
    else if (!a.repeat && (a.code === "KeyZ" || a.code === "Space" || a.code === "Enter"))
      o || (performAction(), a.preventDefault());
    else if (a.code === "KeyX" || a.code === "KeyE") cycleToolForward();
    else if (a.code === "KeyQ") cycleToolBack();
    else if (a.code === "KeyM") !STATE.dialogOpen && !STATE.onTitle && openMinimap();
    else if (a.code === "KeyF") toggleFullscreen();
    else if (a.code === "KeyC" || a.code === "Escape")
      if (byId("dlg").classList.contains("on")) {
        const n = byId("dlgp").querySelector(".btns .b");
        n && n.click();
      } else !STATE.dialogOpen && !STATE.onTitle && openBag();
  }),
    addEventListener("keyup", (a) => {
      (KEY_DIRECTIONS[a.code] && (STATE.inputDirs[KEY_DIRECTIONS[a.code]] = 0),
        (a.code === "KeyZ" || a.code === "Space" || a.code === "Enter") && releaseCharge());
    }),
    addEventListener("blur", () => {
      ((STATE.inputDirs = {}), clearButtonHighlight());
    }),
    new ResizeObserver(resizeCanvas).observe(gameCanvas),
    (() => {
      const a = document.documentElement.style;
      for (const o in spriteLib.frames)
        (a.setProperty("--f-" + o, `url(${spriteLib.url(spriteLib.frames[o], 3)})`),
          a.setProperty("--f2-" + o, `url(${spriteLib.url(spriteLib.frames[o], 2)})`));
      for (const o in spriteLib.orbs) a.setProperty("--o-" + o, `url(${spriteLib.url(spriteLib.orbs[o], 4)})`);
    })(),
    location.search.includes("debug") &&
      (window.__vs = {
        get G() {
          return STATE.game;
        },
        get P() {
          return STATE.player;
        },
        get npcs() {
          return STATE.npcs;
        },
        get fishing() {
          return STATE.fishing;
        },
        sleep: (a) => goToSleep(a),
        get R() {
          return STATE.romance;
        },
        get P4() {
          return STATE.phase4;
        },
      }),
    (byId("logoimg").src = spriteLib.url(oc(), 4)),
    (STATE.farmBuildings = bc({
      get G() {
        return STATE.game;
      },
      get P() {
        return STATE.player;
      },
      ctx: gameCtx,
      AUD: audioEngine,
      toast: showToast,
      float: floatText,
      emit: spawnBurst,
      lift: holdItem,
      shipValue: shipItem,
      checkQuest: checkQuestProgress,
      dayId: dayNumber,
      fillTrough: feedTrough,
      animalAct: interactAnimal,
      incubate: putEggInIncubator,
      tool: () => TOOLS[STATE.game.tool].id,
      demo: () => STATE.onTitle,
    })),
    (STATE.phase4 = cc({
      get G() {
        return STATE.game;
      },
      get P() {
        return STATE.player;
      },
      ctx: gameCtx,
      NPCS: NPC_LIST,
      ICON: ICON_URLS,
      AUD: audioEngine,
      CROPS: CROP_DEFS,
      ITEMS: ITEM_DEFS,
      WNAME: WEATHER_NAMES,
      say: sayDialog,
      dialog: openDialog,
      toast: showToast,
      addFr: addFriendship,
      dayId: dayNumber,
      wd: weekday,
      float: floatText,
      emit: spawnBurst,
      save: saveGame,
      stat: bumpStat,
      checkAch: checkAchievements,
      powerBerry: eatPowerBerry,
      itemName: itemDisplayName,
      nextFest: nextFestival,
      $: byId,
      fireworks: (a) => {
        STATE.fireworkTime = a;
      },
    })),
    (STATE.romance = nc({
      get G() {
        return STATE.game;
      },
      NPCS: NPC_LIST,
      ICON: ICON_URLS,
      AUD: audioEngine,
      say: sayDialog,
      dialog: openDialog,
      fade: fadeTo,
      toast: showToast,
      addFr: addFriendship,
      dayId: dayNumber,
      float: floatText,
      emit: spawnBurst,
      save: saveGame,
      checkAch: checkAchievements,
      giftPick: openGiftMenu,
      $: byId,
    })),
    spriteLib.shopBack(),
    spriteLib.shopFront(),
    paintHouseInterior(),
    buildIcons(),
    resizeCanvas(),
    showTitle(),
    requestAnimationFrame(gameLoop));

// Autoguardado cada 90 s reales, solo con partida en curso y sin diálogos abiertos.
setInterval(() => {
  if (STATE.onTitle || STATE.dialogOpen || STATE.fishing || STATE.toolSwing) return;
  saveGame();
  showToast('Partida guardada');
}, 90000);
