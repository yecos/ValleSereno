// Constantes, estado mutable y utilidades de arranque (nombres aún minificados).
// Extraído de game.js; los nombres internos siguen minificados.
import { audioEngine } from '../audio/audio.js';
import { GAME_DATA } from '../data/index.js';
import { Jt, S } from '../render/character.js';
import { spriteLib } from '../render/sprites.js';
import { STATE } from './store.js';

export const TILE = 16;

export const MAP_W = 86;

export const MAP_H = 20;

export const SAVE_KEY = "valle-sereno-v1";

export const SEASON_NAMES = ["Primavera", "Verano", "Otoño", "Invierno"];

export const WEEKDAY_NAMES = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

export const WEATHER_NAMES = { sol: "Soleado", lluvia: "Lluvia", nieve: "Nieve" };

export const SEASON_IDS = ["primavera", "verano", "otono", "invierno"];

export const CROP_DEFS = GAME_DATA.crops;

export const TOOLS = GAME_DATA.tools;

export const FEED_PRICE = 10;

export const HEN_PRICE = 1500;

export const SOLID_TILES = {
      C: 1,
      cwall: 1,
      palm: 1,
      tree: 1,
      fence: 1,
      rock: 1,
      weed: 1,
      water: 1,
      bld: 1,
      bush: 1,
      lamp: 1,
      trough: 1,
      bench: 1,
      branch: 1,
      stump: 1,
      incub: 1,
      W: 1,
      w: 1,
      c: 1,
      B: 1,
      T: 1,
      S: 1,
      t: 1,
      X: 1,
      K: 1,
      F: 1,
      Q: 1,
      H: 1,
      I: 1,
    };

export const FARM_BUILDINGS = [
      { id: "casa", x: 2, y: 1, w: 5, h: 3 },
      { id: "caja", x: 8, y: 3, w: 1, h: 1 },
      { id: "tienda", x: 11, y: 1, w: 3, h: 2 },
      { id: "establo", x: 20, y: 7, w: 4, h: 3, spr: "establo" },
      { id: "gallinero", x: 15, y: 1, w: 4, h: 3, spr: "gallinero" },
      { id: "herreria", x: 28, y: 1, w: 4, h: 3, spr: "herreria" },
      { id: "ganaderia", x: 33, y: 1, w: 5, h: 3, spr: "ganaderia" },
      { id: "ayunt", x: 44, y: 1, w: 6, h: 3, spr: "ayunt" },
      { id: "casaL", x: 30, y: 7, w: 4, h: 3, spr: "casaL" },
      { id: "casaT", x: 50, y: 7, w: 4, h: 3, spr: "casaT" },
      { id: "super", x: 57, y: 1, w: 5, h: 3, spr: "super", d: 1 },
      { id: "clinica", x: 63, y: 1, w: 4, h: 3, spr: "clinica", d: 1 },
      { id: "iglesia", x: 70, y: 1, w: 6, h: 3, spr: "iglesia", d: 1 },
      { id: "biblio", x: 78, y: 1, w: 5, h: 3, spr: "biblio", d: 1 },
      { id: "taberna", x: 58, y: 7, w: 5, h: 3, spr: "taberna", d: 1 },
      { id: "carpin", x: 66, y: 7, w: 5, h: 3, spr: "carpin", d: 1 },
      { id: "casaA", x: 72, y: 7, w: 4, h: 3, spr: "casaA", d: 1 },
      { id: "casaB", x: 79, y: 7, w: 4, h: 3, spr: "casaB", d: 1 },
      { id: "mina", x: 8, y: 2, w: 3, h: 3, spr: "mina", d: 1, scene: "hill" },
    ];

export const HOUSE_LAYOUT = [
      "WWWWWWWWWW",
      "WwWWcWwWWW",
      "WBBffffTSW",
      "WBBffffffW",
      "WfffttfffW",
      "WfffrrfffW",
      "WfffrrfffW",
      "XXXXDXXXXX",
    ];

export const INTERIOR_W = 10;

export const INTERIOR_H = 8;

export const QUESTS = GAME_DATA.quests;

export const gameCanvas = document.getElementById("cv");

export const gameCtx = gameCanvas.getContext("2d");

export const lightCanvas = document.createElement("canvas");

export const lightCtx = lightCanvas.getContext("2d");

STATE.terrainCanvas = null;

STATE.terrainCtx = null;

export const interiorCanvas = spriteLib.cnv(INTERIOR_W * 16, INTERIOR_H * 16);

export const interiorCtx = interiorCanvas.getContext("2d");

export const byId = (a) => document.getElementById(a);

export const LOOKS = GAME_DATA.looks;

export const FARMER_SPRITES = Jt(LOOKS.farmer);

export const ROSA_SPRITES = Jt(LOOKS.rosa);

STATE.game = null;

STATE.player = null;

STATE.zoom = 3;

export const camera = { x: 0, y: 0 };

STATE.dialogOpen = !0;

STATE.inputDirs = {};

STATE.toastTimer = 0;

STATE.onTitle = !1;

STATE.clockAccumulator = 0;

STATE.toolSwing = null;

STATE.particles = [];

STATE.floatingTexts = [];

STATE.shakeTime = 0;

STATE.footstepTimer = 0;

STATE.doorTimer = 0;

STATE.terrainSeason = -1;

STATE.collapsing = !1;

STATE.butterflies = [];

STATE.clouds = [];

STATE.petals = [];

STATE.weatherParticles = [];

STATE.bladesDirty = !1;

STATE.npcScheduleKey = "";

export const DIR_VECTORS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

export const isInHouse = () => STATE.game.scene === "house";

export const isIndoors = () => STATE.game.scene === "house" || STATE.game.scene === "in";

export const ICON_URLS = {};

export const ROSA_DIALOGUE = GAME_DATA.dialogue.rosa;

export const ROSA_SEASON_DIALOGUE = GAME_DATA.dialogue.rosaSeason;

STATE.questText = "";

STATE.questTimer = 0;

export const ITEM_DEFS = GAME_DATA.items;

export const ORES = GAME_DATA.ores;

export const dayNumber = () => ((STATE.game.year - 1) * 4 + STATE.game.season) * 30 + STATE.game.day;

export const maxStamina = () => 100 + [0, 30, 60][STATE.game.house || 0] + Object.keys(STATE.game.berry || {}).length * 10;

export const inFarmField = (a, o) => a >= 1 && a <= 17 && o >= 7 && o <= 18;

export const inPlaza = (a, o) => a >= 38 && a <= 49 && o >= 5 && o <= 12;

export const FOUNTAIN_AREA = { x0: 42, y0: 8, x1: 45, y1: 10 };

export const NPC_LIST = GAME_DATA.npcs;

STATE.npcs = [];

STATE.romance = null;

STATE.phase4 = null;

STATE.farmBuildings = null;

export const ANIMAL_NAMES = GAME_DATA.dialogue.animalNames;

STATE.fishing = null;

export const WATER_CAPACITY = [0, 20, 40, 60, 90];

export const TOOL_UPGRADE_COSTS = GAME_DATA.toolUpgrades.costs;

export const TOOL_UPGRADE_TEXT = GAME_DATA.toolUpgrades.text;

export const HOUSE_UPGRADES = GAME_DATA.houseUpgrades;

export const FESTIVALS = GAME_DATA.festivals;

STATE.fireworks = [];

STATE.fireworkTimer = 0;

STATE.fireworkTime = 0;

export const ACHIEVEMENT_CHECKS = {
      minero: () => (STATE.game.stats.mineFloor || 0) >= 10,
      lector: () => Object.keys(STATE.game.books || {}).length >= BOOKS.length,
      recolector: () => (STATE.game.stats.forage || 0) >= 50,
      vecindario: () => NPC_LIST.every((a) => STATE.game.talk[a.id]),
      primera: () => (STATE.game.stats.harvested || 0) >= 1,
      cien: () => (STATE.game.stats.crops || 0) >= 100,
      g10: () => STATE.game.total >= 1e4,
      g50: () => STATE.game.total >= 5e4,
      g200: () => STATE.game.total >= 2e5,
      corral: () => STATE.game.hens.length >= 4,
      ganadero: () =>
        STATE.game.animals.some((a) => a.type === "vaca") && STATE.game.animals.some((a) => a.type === "oveja"),
      pez: () => (STATE.game.stats.pezL || 0) >= 1,
      oro: () => (STATE.game.stats.oro || 0) >= 1,
      forja: () => STATE.game.lvl.azada >= 3 && STATE.game.lvl.regadera >= 3 && STATE.game.lvl.martillo >= 3,
      amigo: () => NPC_LIST.some((a) => (STATE.game.fr[a.id] || 0) >= 100),
      boda: () => !!(STATE.game.rom && STATE.game.rom.spouse),
      familia: () => !!(STATE.game.rom && STATE.game.rom.child),
      todos: () => NPC_LIST.every((a) => (STATE.game.fr[a.id] || 0) >= 50),
      fiesta: () => (STATE.game.stats.fests || 0) >= 4,
      hogar: () => (STATE.game.house || 0) >= 2,
      chef: () => STATE.phase4.ach.chef(),
      duendes: () => STATE.phase4.ach.duendes(),
      bendita: () => STATE.phase4.ach.bendita(),
      fiestero: () => STATE.phase4.ach.fiestero(),
    };

export const ACHIEVEMENTS = GAME_DATA.achievements.map((a) => [a.id, a.n, a.d, ACHIEVEMENT_CHECKS[a.id]]);

export const growsInSeason = (a, o) => (a.s === -1 ? o < 3 : a.s === o);

export const cropSeasonLabel = (a) => (a.s === -1 ? "primavera a otoño" : SEASON_NAMES[a.s]);

export const CHARGEABLE_TOOLS = { azada: 1, regadera: 1, hoz: 1 };

export const BAG_SIZES = [8, 16, 32];

export const bagCapacity = () => BAG_SIZES[STATE.game.bagLv || 0];

STATE.toolCharge = null;

export const cropIconCache = {};

STATE.playerTrail = [];

STATE.lastOutdoorScene = "";

export const SHOPS = GAME_DATA.shops;

export const FORAGE = GAME_DATA.forage;

export const MINE = GAME_DATA.mine;

export const BOOKS = GAME_DATA.books;

export const weekday = () => (STATE.game.day - 1) % 7;

STATE.map = null;

STATE.mapW = 86;

STATE.mapH = 20;

STATE.cachedSceneKey = null;

STATE.terrainDone = new Set();

export const sceneCache = {};

export const EXTRA_SCENES = { hill: null, beach: null, mine: { map: null, floor: 0, gen: 0 } };

export const groundKind = () => (STATE.game.scene === "mine" ? "cave" : STATE.game.scene === "beach" ? "sand" : "grass");

export const npcNear = (a, o) =>
      STATE.npcs.find(
        (n) => n.vis && n.scene === STATE.game.scene && Math.abs(n.x - a) < 12 && Math.abs(n.y - o) < 12,
      );

export const BUILDING_UPGRADES = {
      coop: { g: 3e3, w: 150, t: "Gallinero más grande", d: "Hasta 10 gallinas." },
      barn: { g: 5e3, w: 300, t: "Establo más grande", d: "Hasta 10 vacas y ovejas." },
    };

export const interiorCache = {};

export const hexToRgb = (a) => [
      parseInt(a.slice(1, 3), 16),
      parseInt(a.slice(3, 5), 16),
      parseInt(a.slice(5, 7), 16),
    ];

export const lerpRgb = (a, o, n) => [
      a[0] + (o[0] - a[0]) * n,
      a[1] + (o[1] - a[1]) * n,
      a[2] + (o[2] - a[2]) * n,
    ];

export const GRASS_COLORS = [
      ["#2f6a2c", "#468e3a", "#5aa846", "#72bd54", "#94d46a"],
      ["#285e28", "#3c7f34", "#4f9840", "#66ae4c", "#86c85c"],
      ["#6a4e1e", "#8a682a", "#a8843a", "#c29e4e", "#d9b866"],
      ["#aebccb", "#c8d3de", "#dde5ee", "#eef3f8", "#ffffff"],
    ];

export const PATH_COLORS = [
      ["#8a6640", "#a8834e", "#c09c66", "#d4b480", "#e8cfa0"],
      ["#8a6640", "#a8834e", "#c09c66", "#d4b480", "#e8cfa0"],
      ["#7e5e3a", "#9c7a4a", "#b49262", "#c8aa7c", "#ddc49a"],
      ["#8c8278", "#a89e94", "#c0b8ae", "#d6d0c8", "#ece8e2"],
    ];

export const SOIL_DRY_COLORS = ["#4a2c16", "#64401f", "#7e552c", "#97693a", "#b4854e"];

export const SOIL_WET_COLORS = ["#26160c", "#352012", "#452c1a", "#583a24", "#86684e"];

export const FOLIAGE_COLORS = [
      ["#1e3e1c", "#284c24", "#32582c", "#40683a"],
      ["#1a381a", "#244622", "#2e522a", "#3a6034"],
      ["#3e3418", "#4c4020", "#5a4c28", "#6a5a34"],
      ["#98a6b4", "#aab8c4", "#bcc8d2", "#d0dae2"],
    ];

export const SAND_COLORS = ["#5e5034", "#8a7a50", "#b8a676", "#d4c494", "#e6d8ac"];

export const WINTER_SAND_COLORS = ["#7a8696", "#98a6b6", "#b8c4d2", "#d0dae4", "#e6edf4"];

STATE.palette = null;

STATE.water = null;

STATE.grassBlades = [];

STATE.puddles = [];

export const hash3 = spriteLib.h3;

export const SHORE_PROBES = [
      [1, 0, 1],
      [-1, 0, 1],
      [0, 1, 1],
      [0, -1, 1],
      [2, 0, 2],
      [-2, 0, 2],
      [0, 2, 2],
      [0, -2, 2],
      [2, 1, 2],
      [-2, -1, 2],
      [3, 0, 3],
      [-3, 0, 3],
      [0, 3, 3],
      [0, -3, 3],
      [2, 2, 3],
      [-2, 2, 3],
      [2, -2, 3],
      [-2, -2, 3],
    ];

export const OUTLINE_COLOR = "#2b1a10";

export const shadowCanvas = document.createElement("canvas");

export const shadowCtx = shadowCanvas.getContext("2d");

STATE.ripples = [];

export const reflectionCanvas = document.createElement("canvas");

export const reflectionCtx = reflectionCanvas.getContext("2d");

STATE.smoke = [];

STATE.smokeTimer = 0;

export const Un = {};

STATE.lampList = null;

STATE.lampMap = null;

export const _n = {};

export const SKY_COLOR_STOPS = [
      [0, "#323c7a"],
      [5.6, "#323c7a"],
      [6.2, "#7a6aa0"],
      [7, "#f0c4b4"],
      [8.4, "#ffffff"],
      [15.6, "#ffffff"],
      [17, "#ffe2b4"],
      [18.1, "#f0a07e"],
      [19.1, "#8a6ca4"],
      [20.2, "#3a4484"],
      [26, "#323c7a"],
    ];

STATE.hudWeatherIcon = "";

STATE.hudSeasonIcon = -1;

STATE.hudDialFrame = -1;

STATE.lastFrameTime = performance.now();

STATE.hudTimer = 0;

STATE.padPrev = {};

STATE.padRepeatTimer = 0;

export const KEY_DIRECTIONS = {
    ArrowUp: "up",
    KeyW: "up",
    ArrowDown: "down",
    KeyS: "down",
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
  };
