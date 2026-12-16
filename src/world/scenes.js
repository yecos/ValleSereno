// Escenas y transiciones: granja, cueva, mina, playa, puente.
// Extraído de game.js; los nombres internos siguen minificados.
import { audioEngine } from '../audio/audio.js';
import { spriteLib } from '../render/sprites.js';
import { STATE } from '../core/store.js';
import { EXTRA_SCENES, ICON_URLS, sceneCache } from '../core/caches.js';
import { CORE_H, CORE_W, FARM_BUILDINGS, MAP_H, MAP_W, SOLID_TILES, TILE, WEEKDAY_NAMES } from '../core/constants.js';
import { CROP_DEFS, FORAGE, MINE, NPC_LIST, ORES, SHOPS } from '../core/content.js';
import { dayNumber, weekday } from '../core/helpers.js';
import { renderTerrainRegion } from '../render/terrain.js';
import { clearTreesNearPaths, checkAchievements, holdItem, scatterStumps } from '../systems/farm.js';
import { todaysFestival } from '../systems/livestock.js';
import { canStandAt } from '../systems/mine-and-fishing.js';
import { showToast, bumpStat, floatText, fadeTo, spawnBurst, openDialog } from '../ui/dialogs.js';
import { itemDisplayName } from './doors-and-sleep.js';
import { makeRng } from './generation.js';
import { findPath, facing } from './behavior.js';

export const updateCompanions = function (a) {
      const o = STATE.game.dog;
      if (!o || STATE.onTitle) {
        STATE.player.ride && STATE.game.horse && ((STATE.game.horse.x = STATE.player.x), (STATE.game.horse.y = STATE.player.y));
        return;
      }
      if (STATE.game.scene !== "farm") ((STATE.lastOutdoorScene = STATE.game.scene), (STATE.playerTrail = []));
      else {
        STATE.lastOutdoorScene !== "farm" &&
          ((STATE.lastOutdoorScene = "farm"),
          (STATE.playerTrail = []),
          Math.hypot(o.x - STATE.player.x, o.y - STATE.player.y) > 48 && ((o.x = STATE.player.x - 12), (o.y = STATE.player.y + 4)));
        const n = STATE.playerTrail[STATE.playerTrail.length - 1];
        (!n || Math.hypot(STATE.player.x - n.x, STATE.player.y - n.y) >= 3) &&
          (STATE.playerTrail.push({ x: STATE.player.x, y: STATE.player.y + 4 }), STATE.playerTrail.length > 90 && STATE.playerTrail.shift());
        let t = STATE.playerTrail.length - 1,
          s = 0;
        for (; t > 0 && s < 22;)
          ((s += Math.hypot(STATE.playerTrail[t].x - STATE.playerTrail[t - 1].x, STATE.playerTrail[t].y - STATE.playerTrail[t - 1].y)), t--);
        const r = STATE.playerTrail[t] || { x: STATE.player.x - 12, y: STATE.player.y + 4 },
          m = r.x - o.x,
          $ = r.y - o.y,
          j = Math.hypot(m, $),
          H = Math.hypot(STATE.player.x - o.x, STATE.player.y - o.y);
        if (
          (H > 200 && ((o.x = r.x), (o.y = r.y), (STATE.playerTrail = STATE.playerTrail.slice(-2))),
          !o.run && j > 10 && (o.run = !0),
          o.run && j < 2 && (o.run = !1),
          o.run)
        ) {
          const L = Math.min(j, (H > 70 ? 96 : 66) * a),
            N = (m / j) * L,
            ea = ($ / j) * L;
          ((o.x += N),
            (o.y += ea),
            Math.abs(N) > Math.abs(ea) * 0.6 &&
              Math.abs(N) > 0.05 &&
              (o.face = N < 0 ? "left" : "right"),
            (o.walk = (o.walk || 0) + a * (H > 70 ? 11 : 8)),
            (o.idle = 0));
        } else ((o.walk = 0), (o.idle = (o.idle || 0) + a));
        !o.run && Math.abs(STATE.player.x - o.x) > 4 && (o.face = STATE.player.x < o.x ? "left" : "right");
      }
      STATE.player.ride && STATE.game.horse && ((STATE.game.horse.x = STATE.player.x), (STATE.game.horse.y = STATE.player.y));
    };

export const updateAnimalsOvernight = function (a) {
      for (const o of STATE.game.animals)
        ((o.brushed = !1),
          a
            ? (o.hungry = 0)
            : ((o.hungry = (o.hungry || 0) + 1), o.hungry >= 2 && !o.sick && (o.sick = !0)),
          o.sick && ((o.aff = Math.max(0, o.aff - 2)), (o.milk = !1)));
      (STATE.game.dog && (STATE.game.dog.petted = !1),
        STATE.game.horse && (STATE.game.horse.brushed = !1),
        STATE.game.incub &&
          dayNumber() >= STATE.game.incub.until &&
          (STATE.game.chicks.push(STATE.farmBuildings.newChick()), (STATE.game.incub = null), bumpStat("chicks")));
      for (const o of STATE.game.chicks) o.age++;
      for (const o of STATE.game.chicks.filter((n) => n.age >= 5))
        STATE.game.hens.push({ ...STATE.farmBuildings.newHen(), ix: o.ix, iy: o.iy });
      ((STATE.game.chicks = STATE.game.chicks.filter((o) => o.age < 5)),
        STATE.game.season < 3 && scatterStumps(STATE.game.map, 2, 0),
        (STATE.game.ground = STATE.game.ground.filter((o) => !CROP_DEFS[o.id] || Math.random() < 0.7)));
    };

export const mapForScene = function (a) {
      return a === "farm" || a === "house" || a === "in"
        ? STATE.game.map
        : a === "mine"
          ? EXTRA_SCENES.mine.map
          : EXTRA_SCENES[a].map;
    };

export const syncSceneMap = function () {
      (EXTRA_SCENES.hill || ((EXTRA_SCENES.hill = { map: generateHill() }), (EXTRA_SCENES.beach = { map: generateBeach() })),
        STATE.game.scene === "mine" && !EXTRA_SCENES.mine.map && generateMineFloor(Math.max(1, EXTRA_SCENES.mine.floor || 1)),
        (STATE.map = mapForScene(STATE.game.scene)),
        (STATE.mapW = STATE.map[0].length),
        (STATE.mapH = STATE.map.length));
      const a =
        STATE.game.scene === "mine"
          ? "mine" + EXTRA_SCENES.mine.gen
          : STATE.game.scene === "house" || STATE.game.scene === "in"
            ? "farm"
            : STATE.game.scene;
      if (a === STATE.cachedSceneKey) return;
      (STATE.cachedSceneKey && sceneCache[STATE.cachedSceneKey] && Object.assign(sceneCache[STATE.cachedSceneKey], { water: STATE.water, bladeList: STATE.grassBlades, puddles: STATE.puddles, season: STATE.terrainSeason }),
        (STATE.cachedSceneKey = a));
      let o = sceneCache[a];
      if (!o) {
        const n = spriteLib.cnv(STATE.mapW * TILE, STATE.mapH * TILE);
        o = sceneCache[a] = {
          c: n,
          gx: n.getContext("2d"),
          season: -1,
          done: new Set(),
          water: null,
          bladeList: [],
          puddles: [],
        };
      }
      ((STATE.terrainCanvas = o.c),
        (STATE.terrainCtx = o.gx),
        (STATE.water = o.water),
        (STATE.grassBlades = o.bladeList),
        (STATE.puddles = o.puddles),
        (STATE.terrainSeason = o.season),
        (STATE.terrainDone = o.done));
    };

export const invalidateTerrain = function () {
      for (const a in sceneCache) sceneCache[a].season = -1;
      ((STATE.terrainSeason = -1), (STATE.lampMap = null), STATE.game && STATE.game.map && sceneCache.farm);
    };

export const renderVisibleTerrain = function (a, o, n, t) {
      for (let r = Math.max(0, Math.floor(o / 8)); r <= Math.floor(Math.min(STATE.mapH - 1, t) / 8); r++)
        for (
          let m = Math.max(0, Math.floor(a / 8));
          m <= Math.floor(Math.min(STATE.mapW - 1, n) / 8);
          m++
        ) {
          const $ = m + "," + r;
          STATE.terrainDone.has($) || (STATE.terrainDone.add($), renderTerrainRegion(m * 8, r * 8, m * 8 + 8, r * 8 + 8));
        }
    };

export const changeScene = function (a, o, n, t = "") {
      if (STATE.player.ride) return showToast("Bájate del caballo para salir de aquí.");
      STATE.player._going ||
        ((STATE.player._going = !0),
        audioEngine.sfx("puerta"),
        fadeTo(t, () => {
          ((STATE.game.scene = a),
            (STATE.player.x = o * TILE + 8),
            (STATE.player.y = n * TILE + 8),
            (STATE.player._going = !1),
            (a === "hill" || a === "beach") && refreshForage(a),
            (STATE.dialogOpen = !1));
        }));
    };

export const createTileGrid = function (a, o, n, t = "tree") {
      const s = [];
      for (let r = 0; r < o; r++) {
        const m = [];
        for (let $ = 0; $ < a; $++)
          m.push({ k: $ === 0 || r === 0 || $ === a - 1 || r === o - 1 ? t : n });
        s.push(m);
      }
      return s;
    };

export const generateHill = function () {
      const a = makeRng(77),
        o = 40,
        n = 26,
        t = createTileGrid(o, n, "grass");
      for (let r = 14; r <= 19; r++)
        for (let m = 26; m <= 33; m++)
          ((m === 26 || m === 33) && (r === 14 || r === 19)) || (t[r][m] = { k: "water" });
      for (let r = 5; r < n - 1; r++) t[r][20] = { k: "path" };
      for (let r = 9; r <= 20; r++) t[5][r] = { k: "path" };
      t[n - 1][20] = { k: "exit", to: "farm", tx: 40, ty: 1 };
      for (let r = 1; r <= 4; r++) for (let m = 6; m <= 12; m++) t[r][m] = { k: "grass" };
      for (let r = 2; r <= 4; r++) for (let m = 8; m <= 10; m++) t[r][m] = { k: "bld", b: "mina" };
      for (let r = 7; r <= 11; r++) for (let m = 2; m <= 6; m++) t[r][m] = { k: "grass" };
      for (let r = 8; r <= 9; r++)
        for (let m = 3; m <= 5; m++) t[r][m] = { k: "bld", b: "duendes" };
      const s = [
        [20, 12],
        [15, 10],
        [28, 12],
        [18, 8],
        [9, 5],
        [4, 9],
        [4, 10],
      ];
      for (let r = 1; r < n - 1; r++)
        for (let m = 1; m < o - 1; m++) {
          if (
            t[r][m].k !== "grass" ||
            s.some(([j, H]) => Math.abs(j - m) <= 1 && Math.abs(H - r) <= 1)
          )
            continue;
          const $ = a();
          t[r][m] =
            $ < 0.07
              ? { k: "tree" }
              : $ < 0.1
                ? { k: "bush" }
                : $ < 0.12
                  ? { k: "rock" }
                  : $ < 0.135
                    ? { k: "stump" }
                    : $ < 0.17
                      ? { k: "flower", v: Math.floor(a() * 4) }
                      : { k: "grass" };
        }
      return (clearTreesNearPaths(t), t);
    };

export const generateBeach = function () {
      const a = makeRng(91),
        o = 40,
        n = 16,
        t = createTileGrid(o, n, "sand");
      for (let s = 0; s < o; s++) {
        ((t[0][s] = { k: "tree" }), (t[1][s] = { k: s === 0 || s === o - 1 ? "tree" : "grass" }));
        for (let r = 11; r < n; r++) t[r][s] = { k: "water" };
      }
      for (let s = 2; s < 11; s++) ((t[s][0] = { k: "tree" }), (t[s][o - 1] = { k: "tree" }));
      ((t[0][20] = { k: "exit", to: "farm", tx: 41, ty: MAP_H - 2 }), (t[1][20] = { k: "path" }));
      for (let s = 0; s < 9; s++) {
        const r = 2 + Math.floor(a() * 36),
          m = 2 + Math.floor(a() * 6);
        t[m][r].k === "sand" && Math.abs(r - 20) > 2 && (t[m][r] = { k: "palm", g: "sand" });
      }
      for (let s = 0; s < 4; s++) {
        const r = 2 + Math.floor(a() * 36),
          m = 3 + Math.floor(a() * 6);
        t[m][r].k === "sand" && (t[m][r] = { k: "rock", g: "sand" });
      }
      return (clearTreesNearPaths(t), t);
    };

export const generateMineFloor = function (a) {
      const o = Math.random,
        n = 18,
        t = 13,
        s = createTileGrid(n, t, "cave", "cwall");
      for (let m = 1; m < t - 1; m++)
        for (let $ = 1; $ < n - 1; $++) o() < 0.06 && (s[m][$] = { k: "cwall" });
      ((s[1][2] = { k: "up" }),
        (s[2][2] = { k: "cave" }),
        (s[1][3] = { k: "cave" }),
        (s[2][3] = { k: "cave" }));
      const r = [];
      for (let m = 1; m < t - 1; m++)
        for (let $ = 1; $ < n - 1; $++)
          if (!(s[m][$].k !== "cave" || ($ < 5 && m < 4)) && o() < 0.26) {
            const j = o() < 0.06 + a * 0.004;
            ((s[m][$] = { k: "rock", g: "cave", gem: j }), r.push([$, m]));
          }
      if (r.length) {
        const [m, $] = r[Math.floor(o() * r.length)];
        placeLadder(s, m, $);
      }
      ((EXTRA_SCENES.mine.map = s),
        (EXTRA_SCENES.mine.floor = a),
        EXTRA_SCENES.mine.gen++,
        (EXTRA_SCENES.mine.found = !1),
        (STATE.game.stats.mineFloor = Math.max(STATE.game.stats.mineFloor || 0, a)));
    };

export const placeLadder = function (a, o, n) {
      a[n][o].ladder = 1;
    };

export const refreshForage = function (a) {
      const o = EXTRA_SCENES[a];
      if (!o || o.day === dayNumber()) return;
      o.day = dayNumber();
      const n = o.map,
        t = FORAGE[a][String(STATE.game.season)] || [],
        s = a === "beach" ? "sand" : "grass";
      for (const r of n)
        for (let m = 0; m < r.length; m++) r[m].k === "forage" && (r[m] = { k: s });
      if (t.length)
        for (let r = 0, m = 0; r < FORAGE[a].n && m < 300; m++) {
          const $ = 1 + Math.floor(Math.random() * (n[0].length - 2)),
            j = 2 + Math.floor(Math.random() * (n.length - 3));
          n[j][$].k !== s ||
            (a === "beach" && j > 9) ||
            ((n[j][$] = {
              k: "forage",
              id: t[Math.floor(Math.random() * t.length)],
              g: a === "beach" ? "sand" : void 0,
            }),
            r++);
        }
    };

export const openMineElevator = function () {
      const a = STATE.game.stats.mineFloor || 0,
        o = [1];
      for (let t = 5; t <= a; t += 5) o.push(t);
      const n = (t) => {
        ((EXTRA_SCENES.mine.map = null), (EXTRA_SCENES.mine.floor = t), changeScene("mine", 2, 2, `Piso ${t}`));
      };
      if (o.length === 1) return n(1);
      openDialog(
        "<h2>Elevador de la mina</h2><p>Cada 5 pisos que alcanzas queda una estación. ¿A qué piso bajas?</p>",
        o
          .slice(-4)
          .reverse()
          .map((t) => ({ t: `Piso ${t}`, f: () => n(t) }))
          .concat([{ t: "Cancelar" }]),
      );
    };

export const nextMineFloor = function () {
      if (STATE.player._going) return;
      STATE.player._going = !0;
      const a = EXTRA_SCENES.mine.floor + 1;
      (audioEngine.sfx("puerta"),
        fadeTo(
          `Piso ${a}`,
          () => {
            (generateMineFloor(a), syncSceneMap(), (STATE.player.x = 2 * TILE + 8), (STATE.player.y = 2 * TILE + 8), (STATE.player._going = !1), (STATE.dialogOpen = !1), checkAchievements());
          },
          600,
        ));
    };

export const pickWeighted = function (a, o) {
      let n = a[0];
      for (const r of a) o >= r.from && (n = r);
      const t = Math.random();
      let s = 0;
      for (const [r, m] of n.t) if (((s += m), t < s)) return r;
      return null;
    };

export const breakMineRock = function (a, o, n) {
      const t = a * TILE + 8,
        s = o * TILE + 10,
        r = EXTRA_SCENES.mine.floor;
      (!n.ladder && !EXTRA_SCENES.mine.found && Math.random() < 0.12 && (n.ladder = 1),
        n.ladder && (EXTRA_SCENES.mine.found = !0),
        (STATE.map[o][a] = n.ladder ? { k: "ladder" } : { k: "cave" }),
        n.ladder && (audioEngine.sfx("mision"), floatText(t, s - 10, "¡Una escalera!", "#ffe27a")),
        STATE.phase4.mineFind(r, t, s));
      const m = n.gem ? pickWeighted(MINE.gem, r) : pickWeighted(MINE.ore, r);
      m &&
        (ORES[m]
          ? (STATE.game.ores[m]++, bumpStat(m))
          : (STATE.player.hold ? (STATE.game.bag[m] = (STATE.game.bag[m] || 0) + 1) : holdItem(m), bumpStat("gems")),
        audioEngine.sfx("mision"),
        spawnBurst("spark", t, s - 6, 10),
        floatText(t, s - 14, `¡${itemDisplayName(m)}!`, "#ffe27a"));
    };

export const addTownExits = function (a) {
      for (let o = 0; o <= 3; o++) a[o][40] = { k: "path" };
      ((a[0][40] = { k: "exit", to: "hill", tx: 20, ty: 24 }),
        (a[15][41] = { k: "bridge" }),
        (a[16][41] = { k: "bridge" }),
        (a[17][41] = { k: "path" }),
        (a[18][41] = { k: "path" }),
        (a[19][41] = { k: "path" }));
    };

export const generateTownEast = function (a, o) {
      for (let t = 0; t < CORE_H; t++)
        for (let s = 55; s < CORE_W; s++) {
          let r = "grass";
          (s === 55
            ? (r = t === 4 ? "path" : t === 15 || t === 16 ? "water" : "tree")
            : t === 0 || t === CORE_H - 1 || s === CORE_W - 1
              ? (r = "tree")
              : t === 4
                ? (r = "path")
                : t >= 15 && t <= 16
                  ? (r = "water")
                  : (((s === 60 || s === 68) && t === 5) ||
                      (s === 76 && t >= 5 && t <= 10) ||
                      (t === 10 && s >= 56 && s <= 76)) &&
                    (r = "path"),
            (a[t][s] = { k: r }));
        }
      for (const t of FARM_BUILDINGS)
        if (t.x >= 56)
          for (let s = t.y; s < t.y + t.h; s++)
            for (let r = t.x; r < t.x + t.w; r++) a[s][r] = { k: "bld", b: t.id };
      const n = (t, s, r) => {
        a[s][t].k === "grass" && (a[s][t] = r);
      };
      for (const [t, s] of [
        [62, 5],
        [69, 5],
        [77, 5],
        [57, 11],
        [73, 11],
        [83, 9],
      ])
        n(t, s, { k: "lamp" });
      for (const [t, s] of [
        [65, 12],
        [71, 12],
      ])
        n(t, s, { k: "bench" });
      for (const [t, s] of [
        [57, 13],
        [63, 13],
        [73, 13],
        [83, 13],
        [78, 12],
        [84, 6],
        [56, 7],
      ])
        n(t, s, { k: "tree" });
      for (const [t, s] of [
        [66, 11],
        [70, 11],
        [68, 13],
        [58, 12],
        [81, 6],
        [83, 11],
        [62, 12],
      ])
        n(t, s, { k: "flower", v: (t + s) % 4 });
      for (const [t, s] of [
        [64, 11],
        [72, 13],
        [79, 14],
      ])
        n(t, s, { k: "bush" });
    };

export const getNpcTarget = function (a) {
      const o = STATE.game.min / 60,
        n = STATE.game.weather !== "sol",
        t = todaysFestival();
      if (t && o >= t.h[0] && o < t.h[1]) {
        const r = NPC_LIST.indexOf(a),
          m = [
            [39, 6],
            [41, 6],
            [47, 6],
            [48, 7],
            [39, 9],
            [40, 11],
            [47, 9],
            [48, 11],
            [43, 11],
            [44, 6],
            [46, 11],
            [39, 12],
            [42, 12],
            [45, 12],
            [48, 12],
            [41, 9],
          ];
        return { s: "farm", at: m[r % m.length], crowd: !0 };
      }
      const s = STATE.romance.spot(a);
      if (s !== void 0) return s;
      for (const r of a.sched || [])
        if (
          !(r.d && !r.d.includes(weekday())) &&
          !(r.w && r.w !== STATE.game.weather) &&
          !(r.nw && n) &&
          !(o < r.h[0] || o >= r.h[1])
        )
          return { s: r.s || "farm", at: r.at };
      return null;
    };

export const updateNpcSchedule = function (a) {
      const o = dayNumber() + ":" + Math.floor(STATE.game.min / 30) + ":" + STATE.game.weather;
      if (o !== STATE.npcScheduleKey) {
        ((STATE.npcScheduleKey = o),
          STATE.npcs.length ||
            (STATE.npcs = NPC_LIST.map((n) => ({
              d: n,
              x: 0,
              y: 0,
              dir: "down",
              walk: 0,
              t: Math.random() * 2,
              vis: !1,
            }))));
        for (const n of STATE.npcs) {
          const t = getNpcTarget(n.d);
          if (!t) {
            n.vis = !1;
            continue;
          }
          const s = t.at[0] * TILE + 8,
            r = t.at[1] * TILE + 8,
            m = n.ax !== s || n.ay !== r || n.scene !== t.s,
            was = { vis: n.vis, scene: n.scene, x: n.x, y: n.y };
          ((n.scene = t.s),
            (n.ax = s),
            (n.ay = r),
            (n.crowd = !!t.crowd),
            (n.r = t.r || (n.crowd ? 1 : n.d.r || 2)),
            (n.path = null),
            (m || !n.vis) && npcArrive(n, was, t, s, r),
            (n.vis = !0));
        }
      }
      if (!STATE.dialogOpen)
        for (const n of STATE.npcs) {
          if (!n.vis || n.scene !== STATE.game.scene) continue;
          if (n.path && n.path.length) {
            const wp = n.path[0],
              wx = wp.x * TILE + 8,
              wy = wp.y * TILE + 8,
              dx = wx - n.x,
              dy = wy - n.y,
              d = Math.hypot(dx, dy);
            if (d < 2) {
              n.path.shift();
              if (!n.path.length) ((n.path = null), (n.t = 1 + Math.random() * 2), (n.gx = n.x), (n.gy = n.y));
            } else {
              const step = Math.min(d, 34 * a);
              ((n.x += (dx / d) * step), (n.y += (dy / d) * step), (n.dir = facing(dx, dy)), (n.walk += a * 7));
            }
            continue;
          }
          ((n.t -= a),
            n.t <= 0 &&
              ((n.t = 1.5 + Math.random() * 3),
              (n.gx = n.ax + (Math.random() * 2 - 1) * n.r * TILE),
              (n.gy = n.ay + (Math.random() * 2 - 1) * n.r * TILE * 0.6),
              Math.random() < 0.35 && ((n.gx = n.x), (n.gy = n.y))));
          const t = n.gx - n.x,
            s = n.gy - n.y,
            r = Math.hypot(t, s);
          if (r > 1.5) {
            const m = 26 * a,
              $ = (t / r) * m,
              j = (s / r) * m;
            let H = !1;
            (canStandAt(n.x + $, n.y) && ((n.x += $), (H = !0)),
              canStandAt(n.x, n.y + j) && ((n.y += j), (H = !0)),
              H || (n.t = 0),
              (n.dir =
                Math.abs(t) > Math.abs(s) ? (t < 0 ? "left" : "right") : s < 0 ? "up" : "down"),
              (n.walk += a * 6));
          } else {
            n.walk = 0;
            const pdx = STATE.player.x - n.x,
              pdy = STATE.player.y - n.y;
            Math.hypot(pdx, pdy) < 34 && STATE.game.scene === n.scene && (n.dir = facing(pdx, pdy));
          }
        }
    };

const npcWalkable = (x, y) => {
  const q = STATE.map[y] && STATE.map[y][x];
  return !!q && !SOLID_TILES[q.k] && q.k !== "exit";
};

function npcArrive(n, was, t, s, r) {
  const canWalk = was.vis && was.scene === t.s && t.s === "farm" && STATE.game.scene === "farm" && Math.hypot(was.x - s, was.y - r) > 24;
  const path = canWalk ? findPath(npcWalkable, { x: Math.floor(was.x / TILE), y: Math.floor(was.y / TILE) }, { x: t.at[0], y: t.at[1] }) : null;
  if (path && path.length) {
    ((n.x = was.x), (n.y = was.y), (n.gx = was.x), (n.gy = was.y), (n.path = path));
  } else ((n.x = s), (n.y = r), (n.gx = s), (n.gy = r));
}

export const openShop = function (a) {
      const o = SHOPS[a],
        n = STATE.game.min / 60;
      return o.closed.includes(weekday())
        ? (audioEngine.sfx("error"), showToast(`${o.n} cierra los ${WEEKDAY_NAMES[o.closed[0]].toLowerCase()}.`), !1)
        : n < o.h[0] || n >= o.h[1]
          ? (audioEngine.sfx("error"), showToast(`${o.n} abre de ${o.h[0]}:00 a ${o.h[1]}:00.`), !1)
          : (audioEngine.sfx("menu"), !0);
    };

export const shopDialogHtml = function (a, o, n) {
      return `<div class="say"><img class="por" src="${ICON_URLS["npc_" + a]}" alt=""><div><div class="tag">${o}</div><p>${n}</p></div></div><div class="wallet">Tienes <b>${STATE.game.money} G</b></div>`;
    };

export const buyItem = function (a, o, n = !0) {
      ((STATE.game.money -= o), n && (STATE.game.bag[a] = (STATE.game.bag[a] || 0) + 1));
    };
