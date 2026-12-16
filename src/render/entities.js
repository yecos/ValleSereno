// Dibujo de herramientas, jugador, caballo y lirios.
// Extraído de game.js; los nombres internos siguen minificados.
import { st } from './color.js';
import { spriteLib } from './sprites.js';
import { STATE } from '../core/store.js';
import { camera, gameCanvas, gameCtx, reflectionCanvas, reflectionCtx } from '../core/canvas.js';
import { DIR_VECTORS, TILE } from '../core/constants.js';
import { FARMER_SPRITES, LOOKS } from '../core/content.js';
import { hash3, isIndoors } from '../core/helpers.js';
import { hexToRgb, lerpRgb } from '../core/palette.js';
import { drawSprite, drawShadow, windSway } from './atmosphere.js';
import { getSkyColor } from './lighting.js';
import { itemIcon } from '../systems/farm.js';
import { terrainTypeAt, smoothTerrainTypeAt } from '../systems/mine-and-fishing.js';

export const drawPlayer = function (a) {
      const o = STATE.player.walk ? Math.floor(STATE.player.walk) % 4 : 0,
        n = FARMER_SPRITES[STATE.player.dir][o],
        t = STATE.player.x - 9,
        s = STATE.player.y + 8 - n.height / (n.hd || 1),
        r = performance.now(),
        m = STATE.toolSwing && STATE.toolSwing.t > STATE.toolSwing.dur * 0.5 ? 1 : 0;
      a.push({
        y: STATE.player.y + 5,
        sh: [n, t, s + m, STATE.player.y + 7],
        f: () => {
          drawShadow(STATE.player.x, STATE.player.y + 6, STATE.player.ride ? 20 : 10);
          let $ = null;
          if (STATE.toolSwing) {
            const j = STATE.toolSwing.t / STATE.toolSwing.dur,
              H = spriteLib.TOOLART[STATE.toolSwing.tool],
              [L, N] = DIR_VECTORS[STATE.player.dir],
              ea = j < 0.5,
              ua = STATE.player.dir === "left" ? -1 : 1;
            let X, wa, Ta;
            (STATE.player.dir === "down"
              ? ((X = ea ? STATE.player.x + 6 : STATE.player.x + 2),
                (wa = ea ? STATE.player.y - 20 : STATE.player.y + 6),
                (Ta = ea ? -1.2 : 0.6))
              : STATE.player.dir === "up"
                ? ((X = ea ? STATE.player.x + 4 : STATE.player.x + 2), (wa = STATE.player.y - 22), (Ta = ea ? -0.4 : -2.4))
                : ((X = ea ? STATE.player.x - ua * 6 : STATE.player.x + ua * 12),
                  (wa = ea ? STATE.player.y - 20 : STATE.player.y),
                  (Ta = (ea ? -1.1 : 0.9) * ua)),
              STATE.toolSwing.tool === "regadera" &&
                ((X = STATE.player.x + L * 11), (wa = STATE.player.y + N * 6 - 4), (Ta = ea ? 0 : 0.5 * (L || 1))),
              (STATE.toolSwing.tool === "semillas" || STATE.toolSwing.tool === "mano") &&
                ((X = STATE.player.x + L * 10), (wa = STATE.player.y + N * 6 - 4), (Ta = 0)),
              ($ = () => {
                (gameCtx.save(),
                  gameCtx.translate(Math.round(X), Math.round(wa)),
                  gameCtx.rotate(Ta),
                  STATE.player.dir === "left" && gameCtx.scale(-1, 1),
                  gameCtx.drawImage(H, -Math.round(H.width / 2), -Math.round(H.height / 2)),
                  gameCtx.restore());
              }),
              STATE.player.dir === "up" && $());
          }
          if (STATE.player.ride) {
            const j =
              spriteLib.horse[
                STATE.player.dir === "left" ? "left" : STATE.player.dir === "right" ? "right" : STATE.game.horse.face || "right"
              ][STATE.player.walk ? Math.floor(STATE.player.walk) % 2 : 0];
            ((STATE.player.dir === "left" || STATE.player.dir === "right") && (STATE.game.horse.face = STATE.player.dir),
              drawSprite(j, STATE.player.x - 13, STATE.player.y - 17));
          }
          if ((drawSprite(n, t, s + m - (STATE.player.ride ? 10 : 0)), STATE.player.hold)) {
            const j = itemIcon(STATE.player.hold);
            drawSprite(j, STATE.player.x - (j.width >> 1), s - j.height + 3 - (STATE.player.ride ? 10 : 0));
          }
          if (STATE.toolCharge && STATE.toolCharge.lvl > 1) {
            const j = 9 + STATE.toolCharge.lvl * 2,
              H = (r / 90) % 6.283;
            gameCtx.fillStyle = ["", "", "#bfe6ff", "#ffe27a", "#ff9a4a"][STATE.toolCharge.lvl];
            for (let L = 0; L < 6; L++) {
              const N = H + L * 1.047;
              gameCtx.fillRect(
                Math.round(STATE.player.x + Math.cos(N) * j),
                Math.round(STATE.player.y - 6 + Math.sin(N) * j * 0.5),
                2,
                2,
              );
            }
          }
          if (STATE.player.dir !== "up" && r % 3700 < 130) {
            const j = o % 2,
              H = Math.round(t),
              L = Math.round(s + m - (STATE.player.ride ? 10 : 0)) + 8 + j;
            ((gameCtx.fillStyle = LOOKS.farmer.skin),
              STATE.player.dir === "down"
                ? (gameCtx.fillRect(H + 7, L, 1, 2), gameCtx.fillRect(H + 11, L, 1, 2))
                : gameCtx.fillRect(H + (STATE.player.dir === "right" ? 11 : 6), L, 1, 2));
          }
          if (($ && STATE.player.dir !== "up" && $(), STATE.game.st < 25 && !isIndoors())) {
            const j = Math.floor(r / 300) % 3;
            ((gameCtx.fillStyle = "#8fd0f5"),
              gameCtx.fillRect(Math.round(STATE.player.x + 6), Math.round(STATE.player.y - 16 + j), 1, 2));
          }
        },
      });
    };

export const drawReflections = function (a, o, n, t) {
      if (!STATE.water || STATE.game.scene === "mine") return;
      const s = camera.x - 8,
        r = camera.y - 8,
        m = camera.x + gameCanvas.width / STATE.zoom + 8,
        $ = camera.y + gameCanvas.height / STATE.zoom + 8;
      if (STATE.water.x1 < s || STATE.water.x0 > m || STATE.water.y1 < r || STATE.water.y0 > $) return;
      ((reflectionCanvas.width !== gameCanvas.width || reflectionCanvas.height !== gameCanvas.height) &&
        ((reflectionCanvas.width = gameCanvas.width), (reflectionCanvas.height = gameCanvas.height)),
        reflectionCtx.setTransform(1, 0, 0, 1, 0, 0),
        (reflectionCtx.globalCompositeOperation = "source-over"),
        reflectionCtx.clearRect(0, 0, reflectionCanvas.width, reflectionCanvas.height),
        (reflectionCtx.imageSmoothingEnabled = !1));
      let j = !1;
      const H = t / 1e3;
      for (const L of a) {
        if (!L.sh) continue;
        const [N, ea, ua, X] = L.sh,
          wa = Math.round(ea),
          Ta = Math.round(ua),
          ba = Math.round(X),
          Na = N.width;
        if (ba < STATE.water.y0 - 4 || ba > STATE.water.y1 || wa > STATE.water.x1 || wa + Na < STATE.water.x0) continue;
        let qa = !1;
        for (const ja of [0.25, 0.5, 0.75]) {
          for (const Ja of [3, 9, 18])
            if (smoothTerrainTypeAt(wa + Na * ja, ba + Ja) === 4) {
              qa = !0;
              break;
            }
          if (qa) break;
        }
        if (!qa) continue;
        j = !0;
        const za = Math.min(N.height, ba - Ta + 1);
        for (let ja = 0; ja < za; ja++) {
          const Ja = 2 * ba - (Ta + ja) + 1,
            ie = Math.round(Math.sin(H * 2.1 + Ja * 0.55) * (ja % 3 === 0 ? 1 : 0.6));
          reflectionCtx.drawImage(N, 0, ja, Na, 1, (wa + ie) * STATE.zoom - o, Ja * STATE.zoom - n, Na * STATE.zoom, STATE.zoom);
        }
      }
      j &&
        ((reflectionCtx.globalCompositeOperation = "destination-in"),
        reflectionCtx.drawImage(STATE.water.c, STATE.water.x0 * STATE.zoom - o, STATE.water.y0 * STATE.zoom - n, STATE.water.w * STATE.zoom, STATE.water.h * STATE.zoom),
        (reflectionCtx.globalCompositeOperation = "source-atop"),
        (reflectionCtx.fillStyle = STATE.game.season === 3 ? "rgba(200,220,240,.5)" : "rgba(30,80,150,.38)"),
        reflectionCtx.fillRect(0, 0, reflectionCanvas.width, reflectionCanvas.height),
        (reflectionCtx.globalCompositeOperation = "source-over"),
        gameCtx.setTransform(1, 0, 0, 1, 0, 0),
        (gameCtx.globalAlpha = STATE.game.season === 3 ? 0.22 : 0.42),
        gameCtx.drawImage(reflectionCanvas, 0, 0),
        (gameCtx.globalAlpha = 1),
        gameCtx.setTransform(STATE.zoom, 0, 0, STATE.zoom, -o, -n));
    };

export const drawWater = function (a) {
      if (!STATE.water) return;
      const o = a / 1e3,
        n = STATE.water.img.data,
        t = STATE.water.w,
        s = hexToRgb(getSkyColor()),
        r = STATE.game.weather === "sol",
        m = [96, 196, 214],
        $ = [50, 138, 204],
        j = [28, 86, 166],
        H = camera.x - 8,
        L = camera.y - 8,
        N = camera.x + gameCanvas.width / STATE.zoom + 8,
        ea = camera.y + gameCanvas.height / STATE.zoom + 8;
      if (STATE.water.x1 < H || STATE.water.x0 > N || STATE.water.y1 < L || STATE.water.y0 > ea) return;
      for (let X = 0; X < STATE.water.px.length; X += 3) {
        const wa = STATE.water.px[X],
          Ta = STATE.water.px[X + 1],
          ba = STATE.water.px[X + 2],
          Na = STATE.water.x0 + wa,
          qa = STATE.water.y0 + Ta;
        if (Na < H || Na > N || qa < L || qa > ea) continue;
        const za = Math.min(1, ba / 7);
        let ja = za < 0.5 ? lerpRgb(m, $, za * 2) : lerpRgb($, j, (za - 0.5) * 2);
        if (STATE.game.season === 3) {
          ((ja = lerpRgb(ja, [196, 222, 240], 0.62)),
            ba < 1.7
              ? (ja = [240, 246, 252])
              : hash3(Na >> 1, qa >> 1, 77) > 0.9 && hash3(Na, qa, 78) > 0.4
                ? (ja = [150, 186, 212])
                : hash3(Na, qa, 79) > 0.97 && (ja = [255, 255, 255]));
          const ie = (Ta * t + wa) * 4;
          ((n[ie] = ja[0]), (n[ie + 1] = ja[1]), (n[ie + 2] = ja[2]), (n[ie + 3] = 255));
          continue;
        }
        if (ba < 1.7)
          ja =
            0.5 + 0.5 * Math.sin(o * 2.2 + Na * 0.3 + qa * 0.2) > 0.55
              ? [236, 248, 255]
              : lerpRgb(ja, [196, 234, 250], 0.65);
        else {
          const ie =
            Math.sin(Na * 0.21 + qa * 1.3 + o * 1.8) * Math.sin(Na * 0.06 - o * 0.5 + qa * 0.27);
          (ie > 0.78
            ? (ja = lerpRgb(ja, [196, 238, 255], 0.75))
            : ie < -0.82 && (ja = lerpRgb(ja, [18, 66, 136], 0.45)),
            r && hash3(Na, qa, Math.floor(o * 3)) > 0.9965 && (ja = [255, 255, 255]));
        }
        (STATE.game.map[Math.floor(qa / TILE)] &&
          STATE.game.map[Math.floor(qa / TILE)][Math.floor(Na / TILE)] &&
          STATE.game.map[Math.floor(qa / TILE)][Math.floor(Na / TILE)].hot &&
          (ja = lerpRgb(ja, [150, 210, 205], 0.45)),
          (ja = lerpRgb(ja, s, 0.14)));
        const Ja = (Ta * t + wa) * 4;
        ((n[Ja] = ja[0]), (n[Ja + 1] = ja[1]), (n[Ja + 2] = ja[2]), (n[Ja + 3] = 255));
      }
      if (
        (STATE.water.wctx.putImageData(STATE.water.img, 0, 0),
        gameCtx.drawImage(STATE.water.c, STATE.water.x0, STATE.water.y0),
        STATE.game.season < 3 && ((STATE.game.weather === "lluvia" && Math.random() < 0.5) || Math.random() < 0.008))
      ) {
        const X = STATE.water.px,
          wa = Math.floor((Math.random() * X.length) / 3) * 3;
        X[wa + 2] > 2.5 && STATE.water.rip.push({ x: STATE.water.x0 + X[wa], y: STATE.water.y0 + X[wa + 1], r: 0 });
      }
      gameCtx.fillStyle = "rgba(220,244,255,.7)";
      for (const X of STATE.water.rip) {
        X.r += 0.12;
        const wa = Math.round(X.r);
        for (let Ta = 0; Ta < 12; Ta++) {
          const ba = Math.round(X.x + Math.cos((Ta / 12) * 6.283) * wa * 1.4),
            Na = Math.round(X.y + Math.sin((Ta / 12) * 6.283) * wa * 0.8);
          terrainTypeAt(ba, Na) === 4 && gameCtx.fillRect(ba, Na, 1, 1);
        }
      }
      ((STATE.water.rip = STATE.water.rip.filter((X) => X.r < 5)), STATE.water.jumps || (STATE.water.jumps = []));
      const ua = STATE.game.min / 60;
      if (STATE.game.season < 3 && ua > 6 && ua < 19 && Math.random() < 0.004 && STATE.water.jumps.length < 2) {
        const X = STATE.water.px,
          wa = Math.floor((Math.random() * X.length) / 3) * 3;
        X[wa + 2] > 5 &&
          STATE.water.jumps.push({
            x: STATE.water.x0 + X[wa],
            y: STATE.water.y0 + X[wa + 1],
            t: 0,
            d: Math.random() < 0.5 ? -1 : 1,
          });
      }
      for (const X of STATE.water.jumps) {
        X.t += 0.016666666666666666;
        const wa = X.t / 0.7;
        if (wa < 1) {
          const Ta = Math.round(X.x + X.d * wa * 8),
            ba = Math.round(X.y - Math.sin(wa * Math.PI) * 7);
          ((gameCtx.fillStyle = "#2a4a6a"),
            gameCtx.fillRect(Ta - 1, ba, 3, 1),
            gameCtx.fillRect(Ta - X.d * 2, ba - (wa < 0.5 ? 1 : -1), 1, 1),
            (gameCtx.fillStyle = "#cfe8f5"),
            gameCtx.fillRect(Ta + X.d, ba, 1, 1),
            (wa < 0.12 || wa > 0.88) &&
              ((gameCtx.fillStyle = "rgba(236,248,255,.9)"),
              gameCtx.fillRect(Math.round(X.x + X.d * (wa > 0.5 ? 8 : 0)) - 1, Math.round(X.y) - 1, 1, 1),
              gameCtx.fillRect(
                Math.round(X.x + X.d * (wa > 0.5 ? 8 : 0)) + 1,
                Math.round(X.y) - 2,
                1,
                1,
              )));
        }
        (!X.r1 && wa > 0.05 && ((X.r1 = 1), STATE.water.rip.push({ x: X.x, y: X.y, r: 0 })),
          !X.r2 && wa > 0.95 && ((X.r2 = 1), STATE.water.rip.push({ x: X.x + X.d * 8, y: X.y, r: 0 })));
      }
      if (((STATE.water.jumps = STATE.water.jumps.filter((X) => X.t < 0.8)), STATE.game.season < 3))
        for (const X of STATE.water.pads) {
          const wa = Math.round(Math.sin(o * 1.4 + X.x) * 0.6);
          (drawSprite(spriteLib.lily, STATE.water.x0 + X.x - 5, STATE.water.y0 + X.y - 3 + wa),
            X.f && STATE.game.season < 2 && drawSprite(spriteLib.lilyF, STATE.water.x0 + X.x - 3, STATE.water.y0 + X.y - 5 + wa));
        }
    };

export const drawGrassBlades = function (a, o, n, t, s) {
      const r = spriteLib.blades[STATE.game.season];
      if (!r) return;
      const m = a / 1e3,
        $ = windSway(m);
      for (const j of STATE.grassBlades) {
        if (j.x < o * TILE - 8 || j.x > t * TILE || j.y < n * TILE - 8 || j.y > s * TILE) continue;
        let H = Math.round(Math.sin(m * 2.3 + j.x * 0.15 + j.y * 0.05) * $ * 1.1);
        if (!STATE.onTitle) {
          const N = j.x + 3 - STATE.player.x,
            ea = j.y + 6 - STATE.player.y - 4;
          Math.abs(N) < 7 && Math.abs(ea) < 6 && (H = N > 0 ? 2 : -2);
        }
        const L = r[j.v];
        (gameCtx.drawImage(L.bot, j.x, j.y + 4), gameCtx.drawImage(L.top, j.x + H, j.y));
      }
    };
