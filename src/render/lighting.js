// Iluminación, noche y clima visual.
// Extraído de game.js; los nombres internos siguen minificados.
import { buildHouseSprite, buildShopSprite } from './furniture.js';
import { STATE } from '../core/store.js';
import { houseSpriteCache, shopSpriteCache } from '../core/caches.js';
import { camera, gameCanvas, gameCtx, lightCanvas, lightCtx } from '../core/canvas.js';
import { SKY_COLOR_STOPS, TILE, getBuilding } from '../core/constants.js';
import { isIndoors } from '../core/helpers.js';
import { hexToRgb, lerpRgb } from '../core/palette.js';
import { getInterior } from '../ui/building-menus.js';
import { tileAt } from '../ui/dialogs.js';
import { WORLD } from '../data/world.js';

export const getLampPositions = function () {
      if (STATE.lampMap !== STATE.map) {
        ((STATE.lampMap = STATE.map), (STATE.lampList = []));
        for (let a = 0; a < STATE.mapH; a++)
          for (let o = 0; o < STATE.mapW; o++) STATE.map[a][o].k === "lamp" && STATE.lampList.push([o, a]);
      }
      return STATE.lampList;
    };

export const getHouseSprite = function () {
      return houseSpriteCache[STATE.game.season] || (houseSpriteCache[STATE.game.season] = buildHouseSprite(STATE.game.season));
    };

export const getShopSprite = function () {
      return shopSpriteCache[STATE.game.season] || (shopSpriteCache[STATE.game.season] = buildShopSprite(STATE.game.season));
    };

export const drawTileHighlight = function (a) {
      const o = tileAt(a.x, a.y).k;
      if (o === "tree" || o === "X") return;
      const n = 0.55 + Math.sin(performance.now() / 160) * 0.3;
      ((gameCtx.strokeStyle = `rgba(255,246,168,${n})`),
        (gameCtx.lineWidth = 1),
        gameCtx.strokeRect(a.x * TILE + 0.5, a.y * TILE + 0.5, TILE - 1, TILE - 1),
        (gameCtx.fillStyle = `rgba(255,246,168,${n * 0.15})`),
        gameCtx.fillRect(a.x * TILE + 1, a.y * TILE + 1, TILE - 2, TILE - 2));
    };

export const getSkyColor = function () {
      const a = STATE.game.min;
      return STATE.game.weather !== "sol"
        ? "#9aa8b8"
        : a < 420
          ? "#f4b8a0"
          : a < 960
            ? "#9fd8f2"
            : a < 1080
              ? "#f2a060"
              : a < 1170
                ? "#6a5a9a"
                : "#1e2448";
    };

export const getAmbientColor = function () {
      const a = STATE.game.min / 60;
      let o = SKY_COLOR_STOPS[0],
        n = SKY_COLOR_STOPS[SKY_COLOR_STOPS.length - 1];
      for (let s = 0; s < SKY_COLOR_STOPS.length - 1; s++)
        if (a >= SKY_COLOR_STOPS[s][0] && a < SKY_COLOR_STOPS[s + 1][0]) {
          ((o = SKY_COLOR_STOPS[s]), (n = SKY_COLOR_STOPS[s + 1]));
          break;
        }
      let t = lerpRgb(hexToRgb(o[1]), hexToRgb(n[1]), (a - o[0]) / (n[0] - o[0] || 1));
      return (
        STATE.game.weather === "lluvia"
          ? (t = lerpRgb(t, [128, 140, 162], 0.5))
          : STATE.game.weather === "nieve" && (t = lerpRgb(t, [205, 214, 236], 0.3)),
        isIndoors() && (t = lerpRgb(t, [210, 170, 130], 0.45)),
        STATE.game.scene === "mine" && (t = [72, 62, 92]),
        t
      );
    };

export const drawLighting = function (a, o) {
      gameCtx.setTransform(1, 0, 0, 1, 0, 0);
      const n = gameCanvas.width,
        t = gameCanvas.height,
        s = getAmbientColor(),
        r = (s[0] + s[1] + s[2]) / 765,
        m = Math.max(0, 1 - r * 1.15),
        $ = STATE.game.min / 60,
        j = [];
      if (STATE.game.scene === "in") {
        for (const L of getInterior(STATE.game.inside).lights) j.push(L);
        j.push([STATE.player.x, STATE.player.y, 30, 0.6]);
      } else if (a) j.push([(WORLD.house.x + 3) * TILE + 8, (WORLD.house.y + 3) * TILE - 2, 80, 1], [(WORLD.house.x + 5) * TILE + 7, (WORLD.house.y + 1) * TILE + 6, 30, 0.6]);
      else {
        if (
          (STATE.game.scene === "farm" &&
            j.push(
              [WORLD.house.x * TILE + 12, WORLD.house.y * TILE + 28, 30, 0.9],
              [WORLD.house.x * TILE + 68, WORLD.house.y * TILE + 28, 30, 0.9],
              [(WORLD.house.x + 2) * TILE + 8, WORLD.house.y * TILE + 36, 20, 0.6],
              [(getBuilding('herreria').x + 1.5) * TILE + 8, (getBuilding('herreria').y + 2) * TILE + 4, 34, 0.8],
            ),
          STATE.game.scene === "mine")
        )
          for (let L = 0; L < STATE.mapH; L++)
            for (let N = 0; N < STATE.mapW; N++) STATE.map[L][N].gem && j.push([N * TILE + 8, L * TILE + 8, 22, 0.7]);
        for (const [L, N] of getLampPositions()) j.push([L * TILE + 8, N * TILE - 6, 64, 1]);
        STATE.onTitle || j.push([STATE.player.x, STATE.player.y - 4, STATE.game.scene === "mine" ? 70 : 38, STATE.game.scene === "mine" ? 1 : 0.55]);
      }
      if (r < 0.985) {
        if (
          ((lightCanvas.width !== n || lightCanvas.height !== t) && ((lightCanvas.width = n), (lightCanvas.height = t)),
          (lightCtx.globalCompositeOperation = "source-over"),
          (lightCtx.fillStyle = `rgb(${s.map(Math.round).join(",")})`),
          lightCtx.fillRect(0, 0, n, t),
          m > 0.05)
        ) {
          lightCtx.globalCompositeOperation = "lighter";
          for (const [L, N, ea, ua] of j) {
            const X = (L - camera.x) * STATE.zoom,
              wa = (N - camera.y) * STATE.zoom,
              Ta = ea * STATE.zoom * (1 + Math.sin(o / 280 + L) * 0.025),
              ba = lightCtx.createRadialGradient(X, wa, 0, X, wa, Ta);
            (ba.addColorStop(0, `rgba(255,214,150,${m * ua})`),
              ba.addColorStop(0.45, `rgba(255,170,90,${m * ua * 0.55})`),
              ba.addColorStop(1, "rgba(255,150,70,0)"),
              (lightCtx.fillStyle = ba),
              lightCtx.fillRect(X - Ta, wa - Ta, Ta * 2, Ta * 2));
          }
        }
        ((gameCtx.globalCompositeOperation = "multiply"), gameCtx.drawImage(lightCanvas, 0, 0));
      }
      if (m > 0.15) {
        if (((gameCtx.globalCompositeOperation = "source-over"), !a && STATE.game.scene === "farm")) {
          gameCtx.fillStyle = `rgba(255,214,120,${Math.min(1, m * 1.4)})`;
          for (const L of [38, 94])
            (gameCtx.fillRect((L - camera.x) * STATE.zoom, (38 - camera.y) * STATE.zoom, 5 * STATE.zoom, 5 * STATE.zoom),
              gameCtx.fillRect((L + 7 - camera.x) * STATE.zoom, (38 - camera.y) * STATE.zoom, 5 * STATE.zoom, 5 * STATE.zoom),
              gameCtx.fillRect((L - camera.x) * STATE.zoom, (44 - camera.y) * STATE.zoom, 5 * STATE.zoom, 5 * STATE.zoom),
              gameCtx.fillRect((L + 7 - camera.x) * STATE.zoom, (44 - camera.y) * STATE.zoom, 5 * STATE.zoom, 5 * STATE.zoom));
          gameCtx.fillStyle = `rgba(255,240,180,${Math.min(1, m * 1.6)})`;
          for (const [L, N] of getLampPositions())
            gameCtx.fillRect((L * TILE + 5 - camera.x) * STATE.zoom, (N * TILE - 9 - camera.y) * STATE.zoom, 6 * STATE.zoom, 5 * STATE.zoom);
        }
        gameCtx.globalCompositeOperation = "screen";
        for (const [L, N, ea, ua] of j) {
          const X = (L - camera.x) * STATE.zoom,
            wa = (N - camera.y) * STATE.zoom,
            Ta = ea * STATE.zoom * 0.45,
            ba = gameCtx.createRadialGradient(X, wa, 0, X, wa, Ta);
          (ba.addColorStop(0, `rgba(255,190,100,${m * ua * 0.4})`),
            ba.addColorStop(1, "rgba(255,190,100,0)"),
            (gameCtx.fillStyle = ba),
            gameCtx.fillRect(X - Ta, wa - Ta, Ta * 2, Ta * 2));
        }
      }
      if (a && STATE.game.weather === "sol" && $ > 6.5 && $ < 18.5) {
        gameCtx.globalCompositeOperation = "screen";
        const L = (($ - 12.5) / 6) * -10,
          N = Math.min(1, (1 - Math.abs($ - 12.5) / 6) * 2.5) * 0.2;
        for (const ea of [1, 6]) {
          const ua = (ea * TILE + 3 - camera.x) * STATE.zoom,
            X = (2 * TILE - camera.y) * STATE.zoom,
            wa = (3 * TILE + 8 - camera.y) * STATE.zoom;
          ((gameCtx.fillStyle = `rgba(255,236,190,${N})`),
            gameCtx.beginPath(),
            gameCtx.moveTo(ua, X),
            gameCtx.lineTo(ua + 10 * STATE.zoom, X),
            gameCtx.lineTo(ua + (10 + L) * STATE.zoom, wa),
            gameCtx.lineTo(ua + L * STATE.zoom, wa),
            gameCtx.fill());
        }
      }
      if (!a && STATE.game.weather === "sol" && (($ > 6.4 && $ < 9.5) || ($ > 15.5 && $ < 18.4))) {
        gameCtx.globalCompositeOperation = "screen";
        const L = $ < 12,
          N = L
            ? Math.min(1, ($ - 6.4) * 2) * Math.min(1, 9.5 - $)
            : Math.min(1, $ - 15.5) * Math.min(1, (18.4 - $) * 1.5),
          ea = L ? "255,226,190" : "255,190,120",
          ua = L ? 1 : -1,
          X = o / 1e3;
        for (let wa = 0; wa < 4; wa++) {
          const Ta = (((wa * 0.3 + X * 0.006) % 1.3) - 0.15) * n,
            ba = n * (0.06 + (wa % 2) * 0.05);
          ((gameCtx.fillStyle = `rgba(${ea},${0.07 * N * (0.6 + 0.4 * Math.sin(X * 0.5 + wa))})`),
            gameCtx.beginPath(),
            gameCtx.moveTo(Ta, 0),
            gameCtx.lineTo(Ta + ba, 0),
            gameCtx.lineTo(Ta + ba + ua * t * 0.5, t),
            gameCtx.lineTo(Ta + ua * t * 0.5, t),
            gameCtx.fill());
        }
      }
      if (
        ((gameCtx.globalCompositeOperation = "lighter"),
        !a && STATE.game.season < 2 && m > 0.35 && STATE.game.weather === "sol")
      )
        for (const L of STATE.butterflies) {
          const N = (Math.sin(o / 400 + L.p * 3) + 1) / 2,
            ea = (L.x - camera.x) * STATE.zoom,
            ua = (L.y - camera.y) * STATE.zoom,
            X = gameCtx.createRadialGradient(ea, ua, 0, ea, ua, STATE.zoom * 5);
          (X.addColorStop(0, `rgba(220,255,120,${N})`),
            X.addColorStop(0.3, `rgba(180,255,90,${N * 0.4})`),
            X.addColorStop(1, "rgba(180,255,90,0)"),
            (gameCtx.fillStyle = X),
            gameCtx.fillRect(ea - STATE.zoom * 5, ua - STATE.zoom * 5, STATE.zoom * 10, STATE.zoom * 10));
        }
      gameCtx.globalCompositeOperation = "source-over";
      const H = gameCtx.createRadialGradient(
        n / 2,
        t / 2,
        Math.min(n, t) * 0.35,
        n / 2,
        t / 2,
        Math.hypot(n, t) * 0.6,
      );
      (H.addColorStop(0, "rgba(12,8,24,0)"),
        H.addColorStop(1, `rgba(12,8,24,${0.3 + m * 0.25})`),
        (gameCtx.fillStyle = H),
        gameCtx.fillRect(0, 0, n, t));
    };

export const drawWeather = function (a) {
      gameCtx.setTransform(1, 0, 0, 1, 0, 0);
      const o = gameCanvas.width,
        n = gameCanvas.height,
        t = isIndoors() || STATE.game.scene === "mine";
      if (!t && STATE.game.weather !== "sol") {
        const s = STATE.game.weather === "lluvia";
        if (STATE.weatherParticles.length < 140)
          for (let r = 0; r < 140; r++)
            STATE.weatherParticles.push({ x: Math.random(), y: Math.random(), z: r % 3, v: 0.7 + Math.random() * 0.5 });
        for (const r of STATE.weatherParticles)
          if (
            ((r.y += (s ? 1.3 + r.z * 0.35 : 0.08 + r.z * 0.07) * r.v * a),
            (r.x += s ? 0.22 * a : (Math.sin(r.y * 12 + r.v * 9) * 0.02 + 0.01) * a * (1 + r.z)),
            r.y > 1 && ((r.y = 0), (r.x = Math.random())),
            r.x > 1 && (r.x = 0),
            s)
          )
            ((gameCtx.strokeStyle = `rgba(200,222,255,${0.25 + r.z * 0.2})`),
              (gameCtx.lineWidth = Math.max(1, STATE.zoom * (0.3 + r.z * 0.2))),
              gameCtx.beginPath(),
              gameCtx.moveTo(r.x * o, r.y * n),
              gameCtx.lineTo(r.x * o - STATE.zoom * 1.2, r.y * n - STATE.zoom * (4 + r.z * 2)),
              gameCtx.stroke());
          else {
            const m = STATE.zoom * (0.6 + r.z * 0.55);
            ((gameCtx.fillStyle = `rgba(255,255,255,${0.6 + r.z * 0.2})`),
              gameCtx.fillRect(r.x * o, r.y * n, m, m));
          }
      }
      if (!t && (STATE.game.season === 2 || STATE.game.season === 0) && STATE.game.weather === "sol") {
        if (!STATE.petals.length)
          for (let s = 0; s < 12; s++)
            STATE.petals.push({ x: Math.random(), y: Math.random(), p: Math.random() * 6 });
        for (const s of STATE.petals) {
          ((s.p += a),
            (s.y += 0.04 * a),
            (s.x += (Math.sin(s.p * 1.5) * 0.03 + 0.01) * a),
            s.y > 1 && ((s.y = 0), (s.x = Math.random())),
            s.x > 1 && (s.x = 0),
            (gameCtx.fillStyle = STATE.game.season === 2 ? (s.p % 2 > 1 ? "#e8892e" : "#c8501e") : "#ffc0d8"));
          const r = Math.sin(s.p * 4) > 0;
          gameCtx.fillRect(s.x * o, s.y * n, STATE.zoom * (r ? 2 : 1), STATE.zoom);
        }
      }
    };
