// Mina, escaleras, pesca y movimiento.
// Extraído de game.js; los nombres internos siguen minificados.
import { audioEngine } from '../audio/audio.js';
import { STATE } from '../core/store.js';
import { updateHud } from '../core/loop-and-input.js';
import { MAP_H, MAP_W, SEASON_IDS, SHORE_PROBES, SOLID_TILES, TILE } from '../core/constants.js';
import { TOOLS } from '../core/content.js';
import { hash3, isInHouse, isIndoors } from '../core/helpers.js';
import { FOLIAGE_COLORS, GRASS_COLORS, PATH_COLORS, SAND_COLORS, SOIL_DRY_COLORS, SOIL_WET_COLORS, WINTER_SAND_COLORS, hexToRgb } from '../core/palette.js';
import { stowHeldItem, updateCharge } from './farm.js';
import { checkFestivalStart, updateFireworks } from './livestock.js';
import { useToolOnTile } from './tools.js';
import { exitBuilding, getInterior, facingTile } from '../ui/building-menus.js';
import { showToast, tileAt, spawnBurst } from '../ui/dialogs.js';
import { goToSleep, leaveHouse, enterHouse } from '../world/doors-and-sleep.js';
import { updateNpcSchedule, changeScene, nextMineFloor, updateCompanions } from '../world/scenes.js';
import { WORLD, districtAt } from '../data/world.js';
import { stepReel } from './fishing-game.js';
import { finishCatch } from './interactions.js';
import { herdCenter } from '../world/behavior.js';

export const cycleToolBack = function () {
      if (STATE.dialogOpen || STATE.onTitle) return;
      let a = STATE.game.tool;
      do a = (a - 1 + TOOLS.length) % TOOLS.length;
      while (!STATE.game.own.includes(TOOLS[a].id));
      ((STATE.game.tool = a), audioEngine.sfx("blip"), updateHud());
    };

export const cycleToolForward = function () {
      if (STATE.dialogOpen || STATE.onTitle) return;
      if (STATE.player.hold) {
        stowHeldItem();
        return;
      }
      let a = STATE.game.tool;
      do a = (a + 1) % TOOLS.length;
      while (!STATE.game.own.includes(TOOLS[a].id));
      ((STATE.game.tool = a), audioEngine.sfx("blip"), updateHud());
    };

export const isSolidAt = function (a, o) {
      return SOLID_TILES[tileAt(Math.floor(a / TILE), Math.floor(o / TILE)).k];
    };

export const canStandAt = function (a, o) {
      return !isSolidAt(a - 5, o - 2) && !isSolidAt(a + 5, o - 2) && !isSolidAt(a - 5, o + 5) && !isSolidAt(a + 5, o + 5);
    };

export const updateFishing = function (a) {
      if (STATE.fishing && STATE.fishing.state === "reel") {
        const r = stepReel(STATE.fishing.reel, a);
        if (r === "win") finishCatch(STATE.fishing, STATE.fishing.kind);
        else if (r === "lose") ((STATE.fishing = null), audioEngine.sfx("error"), showToast("¡Se escapó! Toca más rápido para subir el anzuelo."));
      } else if (STATE.fishing)
        ((STATE.fishing.t += a),
          STATE.fishing.state === "wait" && STATE.fishing.t >= STATE.fishing.bite
            ? ((STATE.fishing.state = "bite"), audioEngine.sfx("huevo"), spawnBurst("water", STATE.fishing.x * TILE + 8, STATE.fishing.y * TILE + 8, 5))
            : STATE.fishing.state === "bite" &&
              STATE.fishing.t >= STATE.fishing.bite + 0.8 &&
              ((STATE.fishing = null),
              audioEngine.sfx("error"),
              showToast("¡Se escapó! Tira apenas veas el signo de exclamación.")));
      else if (STATE.toolCharge) updateCharge(a);
      else if (STATE.toolSwing)
        ((STATE.toolSwing.t += a),
          !STATE.toolSwing.done &&
            STATE.toolSwing.t >= STATE.toolSwing.dur * 0.5 &&
            ((STATE.toolSwing.done = !0), useToolOnTile(STATE.toolSwing.x, STATE.toolSwing.y, STATE.toolSwing.tool, STATE.toolSwing.lvl || 1)),
          STATE.toolSwing.t >= STATE.toolSwing.dur && (STATE.toolSwing = null));
      else {
        let o = 0,
          n = 0;
        if ((STATE.inputDirs.left && o--, STATE.inputDirs.right && o++, STATE.inputDirs.up && n--, STATE.inputDirs.down && n++, o || n)) {
          STATE.player.dir = o ? (o < 0 ? "left" : "right") : n < 0 ? "up" : "down";
          const t = 60 * a * (STATE.player.ride ? 1.9 : 1) * (STATE.game.fat >= 50 ? 0.75 : 1),
            s = Math.hypot(o, n),
            r = (o / s) * t,
            m = (n / s) * t,
            $ = STATE.player.x,
            j = STATE.player.y;
          if (
            (canStandAt(STATE.player.x + r, STATE.player.y) && (STATE.player.x += r),
            canStandAt(STATE.player.x, STATE.player.y + m) && (STATE.player.y += m),
            (STATE.player.walk += a * 8),
            (STATE.footstepTimer -= a),
            STATE.footstepTimer <= 0)
          ) {
            ((STATE.footstepTimer = 0.27), audioEngine.sfx("paso"));
            const L = tileAt(Math.floor(STATE.player.x / TILE), Math.floor(STATE.player.y / TILE)).k;
            (L === "path" || L === "soil") && spawnBurst("dust", STATE.player.x, STATE.player.y + 5, 2);
          }
          const H = Math.abs(STATE.player.x - $) + Math.abs(STATE.player.y - j) > 0.01;
          if (STATE.game.scene === "in" && Math.floor(STATE.player.y / TILE) >= getInterior(STATE.game.inside).h - 1) {
            exitBuilding();
            return;
          }
          if (!isIndoors() && !H && STATE.player.dir === "up") {
            const L = facingTile();
            tileAt(L.x, L.y).b === "casa" && L.x === WORLD.houseDoorX && ((STATE.doorTimer += a), STATE.doorTimer > 0.2 && ((STATE.doorTimer = 0), enterHouse()));
          } else STATE.doorTimer = 0;
          if (STATE.game.scene === "farm") {
            const d = districtAt(Math.floor(STATE.player.x / TILE), Math.floor(STATE.player.y / TILE));
            if (d !== STATE.district) {
              STATE.district = d;
              d && showToast(d.name);
            }
          }
          if (!isIndoors()) {
            const L = tileAt(Math.floor(STATE.player.x / TILE), Math.floor(STATE.player.y / TILE));
            if (L.k === "exit") {
              changeScene(L.to, L.tx, L.ty);
              return;
            }
            if (L.k === "ladder") {
              nextMineFloor();
              return;
            }
            if (L.k === "up" && H) {
              changeScene("hill", 9, 5);
              return;
            }
          }
          if (isInHouse() && Math.floor(STATE.player.y / TILE) >= 7) {
            leaveHouse();
            return;
          }
          if (
            isInHouse() &&
            STATE.player.dir === "down" &&
            !H &&
            Math.floor(STATE.player.x / TILE) === 4 &&
            Math.floor(STATE.player.y / TILE) === 6
          ) {
            leaveHouse();
            return;
          }
        } else STATE.player.walk = 0;
      }
      for (checkFestivalStart(), STATE.clockAccumulator += a; STATE.clockAccumulator >= 1.2;)
        if (
          ((STATE.clockAccumulator -= 1.2),
          (STATE.game.min += 5),
          STATE.game.min % 60 === 0 && STATE.game.min >= 1200 && (STATE.game.fat = Math.min(100, STATE.game.fat + 3)),
          STATE.game.min === 1320 && showToast("Ya es tarde. Ve a dormir pronto."),
          STATE.game.min >= 1560)
        ) {
          goToSleep("tarde");
          return;
        }
    };

export const updateLivestock = function (a) {
      const herd = herdCenter(STATE.game.animals);
      if ((STATE.farmBuildings.update(a), updateNpcSchedule(a), STATE.farmBuildings.out()))
        for (const t of STATE.game.animals) {
          ((t.t -= a),
            t.t <= 0 &&
              ((t.t = 2 + Math.random() * 4),
              (t.tx = (Math.random() * 2 - 1) * 24),
              (t.ty = (Math.random() * 2 - 1) * 14),
              Math.random() < 0.4 && ((t.tx = 0), (t.ty = 0), (t.t += 2)),
              Math.random() < 0.3 && herd && ((t.tx = Math.max(-24, Math.min(24, (herd.x - t.x) * 0.5))), (t.ty = Math.max(-14, Math.min(14, (herd.y - t.y) * 0.5))))));
          if (Math.hypot(STATE.player.x - t.x, STATE.player.y - t.y) < 36) {
            ((t.tx = 0), (t.ty = 0), (t.face = STATE.player.x < t.x ? "left" : "right"));
          }
          const s = Math.sign(t.tx) * Math.min(Math.abs(t.tx), 8 * a),
            r = Math.sign(t.ty) * Math.min(Math.abs(t.ty), 8 * a);
          ((t.tx -= s),
            (t.ty -= r),
            s && (t.face = s < 0 ? "left" : "right"),
            (t.walk = (t.walk || 0) + (s || r ? a * 4 : 0)));
          const m = t.x + s,
            $ = t.y + r;
          m > WORLD.yard.x0 * TILE &&
            m < WORLD.yard.x1 * TILE &&
            $ > WORLD.yard.y0 * TILE &&
            $ < WORLD.yard.y1 * TILE &&
            !(m > WORLD.yard.blocked.x0 * TILE && m < WORLD.yard.blocked.x1 * TILE && $ > WORLD.yard.blocked.y0 * TILE && $ < WORLD.yard.blocked.y1 * TILE) &&
            ((t.x = m), (t.y = $));
        }
      (updateFireworks(a), updateCompanions(a));
      for (const t of STATE.particles)
        ((t.life += a),
          (t.vy += t.g * a),
          (t.x += t.vx * a),
          (t.y += t.vy * a),
          t.g > 50 && t.y > t.floor && ((t.y = t.floor), (t.vy *= -0.3), (t.vx *= 0.5)));
      STATE.particles = STATE.particles.filter((t) => t.life < t.max);
      for (const t of STATE.floatingTexts) t.t += a;
      ((STATE.floatingTexts = STATE.floatingTexts.filter((t) => t.t < 1.4)), STATE.shakeTime > 0 && (STATE.shakeTime -= a));
      const o = STATE.game.min < 18 * 60,
        n = STATE.game.season < 2;
      if (!STATE.butterflies.length)
        for (let t = 0; t < 16; t++)
          STATE.butterflies.push({
            x: Math.random() * MAP_W * TILE,
            y: 40 + Math.random() * (MAP_H * TILE - 60),
            p: Math.random() * 9,
            c: ["#ffffff", "#ffd25a", "#ff9ac0", "#9ac8ff"][t % 4],
          });
      for (const t of STATE.butterflies)
        ((t.p += a),
          (t.x += Math.cos(t.p * 0.7) * 14 * a + 4 * a),
          (t.y += Math.sin(t.p * 1.3) * 10 * a),
          t.x > MAP_W * TILE && (t.x = 0));
      if (!STATE.clouds.length)
        for (let t = 0; t < 3; t++)
          STATE.clouds.push({
            x: Math.random() * MAP_W * TILE,
            y: Math.random() * MAP_H * TILE,
            r: 40 + Math.random() * 30,
          });
      for (const t of STATE.clouds)
        ((t.x += 5 * a), t.x - t.r > MAP_W * TILE && ((t.x = -t.r), (t.y = Math.random() * MAP_H * TILE)));
      (audioEngine.setNight(STATE.game.min >= 1140 || STATE.game.min < 360),
        audioEngine.music(STATE.onTitle ? "primavera" : isIndoors() || STATE.game.scene === "mine" ? "casa" : SEASON_IDS[STATE.game.season]),
        audioEngine.ambient(a, {
          rain: STATE.game.weather === "lluvia" && STATE.game.scene !== "mine",
          indoor: isIndoors() || STATE.game.scene === "mine",
          birds: o && STATE.game.min < 900 && n && STATE.game.weather === "sol",
          crickets: !o && STATE.game.season < 3,
        }));
    };

export const buildPalette = function () {
      const a = STATE.game.season;
      STATE.palette = {
        g: GRASS_COLORS[a].map(hexToRgb),
        p: PATH_COLORS[a].map(hexToRgb),
        sd: SOIL_DRY_COLORS.map(hexToRgb),
        sw: SOIL_WET_COLORS.map(hexToRgb),
        f: FOLIAGE_COLORS[a].map(hexToRgb),
        sand: (a === 3 ? WINTER_SAND_COLORS : SAND_COLORS).map(hexToRgb),
        s: a,
      };
    };

export const valueNoise = function (a, o, n) {
      const t = Math.floor(a),
        s = Math.floor(o),
        r = a - t,
        m = o - s,
        $ = r * r * (3 - 2 * r),
        j = m * m * (3 - 2 * m),
        H = hash3(t, s, n),
        L = hash3(t + 1, s, n),
        N = hash3(t, s + 1, n),
        ea = hash3(t + 1, s + 1, n);
      return H + (L - H) * $ + (N - H) * j + (H - L - N + ea) * $ * j;
    };

export const terrainTypeAt = function (a, o) {
      const n = Math.floor(a / TILE),
        t = Math.floor(o / TILE);
      if (n < 0 || t < 0 || n >= STATE.mapW || t >= STATE.mapH) return STATE.game.scene === "mine" ? 8 : 5;
      const s = STATE.map[t][n];
      if (s.g === "stone") return 6;
      if (s.g === "cave") return 7;
      if (s.g === "sand") return 9;
      switch (s.k) {
        case "sand":
          return 9;
        case "cave":
        case "ladder":
        case "up":
          return 7;
        case "cwall":
          return 8;
        case "bridge":
          return 4;
        case "path":
          return 1;
        case "soil":
          return s.wet ? 3 : 2;
        case "water":
          return 4;
        case "tree":
          return 5;
        case "stone":
          return 6;
        default:
          return 0;
      }
    };

export const smoothTerrainTypeAt = function (a, o) {
      const n = terrainTypeAt(a, o),
        t = (valueNoise(a / 6, o / 6, 11) - 0.5) * 6,
        s = (valueNoise(a / 6, o / 6, 23) - 0.5) * 6,
        r = terrainTypeAt(a + t, o + s);
      return n === 2 || n === 3 || r === 2 || r === 3 || n === 6 || r === 6
        ? terrainTypeAt(a + t * 0.22, o + s * 0.22)
        : r;
    };

export const shoreDistance = function (a, o) {
      const n = a / TILE,
        t = o / TILE;
      if (!STATE.water || n < STATE.water.x0 / TILE - 1 || n > STATE.water.x1 / TILE + 1 || t < STATE.water.y0 / TILE - 1 || t > STATE.water.y1 / TILE + 1)
        return 9;
      let s = 9;
      for (const [r, m, $] of SHORE_PROBES) $ < s && smoothTerrainTypeAt(a + r, o + m) === 4 && (s = $);
      return s;
    };
