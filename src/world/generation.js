// Generación del mundo y estado inicial de una partida nueva.
// Extraído de game.js; los nombres internos siguen minificados.
import { st } from '../render/color.js';
import { STATE } from '../core/store.js';
import { CORE_H, FARM_BUILDINGS, MAP_H, MAP_W, TILE } from '../core/constants.js';
import { CROP_DEFS } from '../core/content.js';
import { clearTreesNearPaths, relocateCoop, scatterStumps, migrateToV4, addHotSprings } from '../systems/farm.js';
import { newAnimal } from '../systems/interactions.js';
import { buildPasture, generateTownWest } from './doors-and-sleep.js';
import { invalidateTerrain, addTownExits, generateTownEast } from './scenes.js';
import { WORLD, spawnPx } from '../data/world.js';
import { generateWilds } from './wilds.js';
import { buildNeighborhood } from './district.js';

export const makeRng = function (a) {
      return () => {
        ((a |= 0), (a = (a + 1831565813) | 0));
        let o = Math.imul(a ^ (a >>> 15), 1 | a);
        return (
          (o = (o + Math.imul(o ^ (o >>> 7), 61 | o)) ^ o),
          ((o ^ (o >>> 14)) >>> 0) / 4294967296
        );
      };
    };

export const decorateFarm = function (a) {
      const o = (n, t, s) => {
        a[t][n].k === "grass" && (a[t][n] = s);
      };
      (o(10, 3, { k: "lamp" }),
        o(1, 2, { k: "flower", v: 0 }),
        o(1, 3, { k: "flower", v: 1 }),
        o(7, 1, { k: "flower", v: 2 }),
        o(7, 2, { k: "flower", v: 0 }),
        o(24, 5, { k: "bush" }),
        o(1, 5, { k: "bush" }),
        o(9, 1, { k: "flower", v: 3 }),
        o(14, 3, { k: "flower", v: 1 }));
    };

export const generateFarm = function (a) {
      const o = makeRng(a ? 7 : Date.now() & 65535),
        n = [];
      for (let t = 0; t < MAP_H; t++) {
        const s = [];
        for (let r = 0; r < MAP_W; r++) {
          let m = "grass";
          if (r >= 26 || t >= CORE_H) m = "grass";
          else if (r === 0 || t === 0 || r === 25 || t === CORE_H - 1) m = "tree";
          else if (t === 4) m = "path";
          else if (t === 6) m = r === 12 || r === 13 ? "path" : "fence";
          else if (r >= 20 && r <= 23 && t >= 1 && t <= 3) m = "water";
          else if (t >= 7 && r <= 17) {
            const $ = o();
            m = $ < 0.13 ? "rock" : $ < 0.33 ? "weed" : "grass";
          }
          s.push({ k: m });
        }
        n.push(s);
      }
      for (const t of FARM_BUILDINGS)
        if (t.x < 18 && !t.scene)
          for (let s = t.y; s < t.y + t.h; s++)
            for (let r = t.x; r < t.x + t.w; r++) n[s][r] = { k: "bld", b: t.id };
      if (
        (decorateFarm(n),
        buildPasture(n),
        generateTownWest(n, o),
        generateTownEast(n),
        addHotSprings(n),
        addTownExits(n),
        relocateCoop(n),
        generateWilds(n, o, { w: MAP_W, h: MAP_H, core: WORLD.core }),
        buildNeighborhood(n, FARM_BUILDINGS, WORLD.freedSites, o),
        clearTreesNearPaths(n),
        scatterStumps(n, 14, 5, o),
        (STATE.game = {
          v: 3,
          own: ["azada", "regadera", "martillo", "semillas", "mano"],
          lvl: { azada: 1, regadera: 1, martillo: 1 },
          ores: { cobre: 0, plata: 0, oro: 0 },
          animals: [],
          fodder: 0,
          trough: 0,
          fr: {},
          talk: {},
          gift: {},
          house: 0,
          fest: {},
          ach: {},
          seasonShip: 0,
          ended: !1,
          day: 1,
          season: 0,
          year: 1,
          min: 360,
          money: 500,
          st: 100,
          tool: 0,
          sel: "nabo",
          seeds: { nabo: 1 },
          bag: {},
          feed: 0,
          water: 20,
          weather: "sol",
          tomorrow: "sol",
          ship: 0,
          shipN: 0,
          map: n,
          hens: [],
          eggs: [],
          total: 0,
          scene: "farm",
          stats: {},
          quest: 0,
        }),
        (STATE.player = { x: spawnPx(WORLD.spawn.player, TILE).x, y: spawnPx(WORLD.spawn.player, TILE).y, dir: "down", walk: 0, hold: null, ride: !1 }),
        migrateToV4(STATE.game),
        (STATE.game.v = 11),
        a)
      ) {
        const t = ["nabo", "papa", "pepino", "nabo", "papa", "pepino"];
        for (let s = 8; s <= 11; s++)
          for (let r = 3; r <= 10; r++) {
            const m = t[(r + s) % 6];
            n[s][r] = {
              k: "soil",
              wet: (r + s) % 3 > 0,
              crop: { type: m, age: r < 7 ? CROP_DEFS[m].days : 2 + (r % 3) },
            };
          }
        for (let s = 0; s < 3; s++) STATE.game.hens.push(STATE.farmBuildings.newHen());
        STATE.game.animals.push(newAnimal("vaca"), newAnimal("oveja"), newAnimal("vaca"));
      }
      invalidateTerrain();
    };

export const migrateSave = function () {
      if (
        ((!STATE.game.v || STATE.game.v < 2) &&
          ((STATE.game.v = 2),
          (STATE.game.scene = "farm"),
          (STATE.game.stats = STATE.game.stats || {}),
          (STATE.game.quest = STATE.game.quest ?? 0),
          decorateFarm(STATE.game.map)),
        STATE.game.v < 3)
      ) {
        for (const a of STATE.game.map) for (; a.length < MAP_W;) a.push({ k: "grass" });
        (buildPasture(STATE.game.map),
          generateTownWest(STATE.game.map, makeRng(42)),
          Object.assign(STATE.game, {
            v: 3,
            own: ["azada", "regadera", "martillo", "semillas", "mano"],
            lvl: { azada: 1, regadera: 1, martillo: 1 },
            ores: { cobre: 0, plata: 0, oro: 0 },
            animals: [],
            fodder: 0,
            trough: 0,
            fr: {},
            talk: {},
            gift: {},
            house: 0,
            fest: {},
            ach: {},
            seasonShip: 0,
            ended: !1,
          }),
          STATE.game.tool > 4 && (STATE.game.tool = 0));
      }
      if ((STATE.game.v < 4 && (addHotSprings(STATE.game.map), scatterStumps(STATE.game.map, 12, 4), migrateToV4(STATE.game)), STATE.game.v < 5)) {
        for (const a of STATE.game.map) for (; a.length < MAP_W;) a.push({ k: "grass" });
        (generateTownEast(STATE.game.map), addTownExits(STATE.game.map), (STATE.game.v = 5));
      }
      (STATE.game.v < 6 && (STATE.farmBuildings.migrate(STATE.game), (STATE.game.v = 6)),
        STATE.game.v < 7 && (relocateCoop(STATE.game.map), (STATE.game.v = 7)),
        STATE.game.v < 8 && (clearTreesNearPaths(STATE.game.map), (STATE.game.v = 8)),
        STATE.game.v < 9 && (relocateCoop(STATE.game.map), (STATE.game.v = 9)),
        STATE.game.v < 11 && (clearTreesNearPaths(STATE.game.map), (STATE.game.v = 11)),
        (STATE.game.coopCap = STATE.game.coopCap || 6),
        (STATE.game.barnCap = STATE.game.barnCap || 6),
        (STATE.game.books = STATE.game.books || {}));
    };
