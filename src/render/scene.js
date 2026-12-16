// Dibujo principal de la escena (NPC, cultivos, árboles, cercas).
// Extraído de game.js; los nombres internos siguen minificados.
import { spriteLib } from './sprites.js';
import { STATE } from '../core/store.js';
import { camera, gameCanvas, gameCtx, interiorCanvas, shadowCanvas, shadowCtx } from '../core/canvas.js';
import { DIR_VECTORS, FARM_BUILDINGS, INTERIOR_H, INTERIOR_W, OUTLINE_COLOR, TILE } from '../core/constants.js';
import { CROP_DEFS, ROSA_SPRITES } from '../core/content.js';
import { dayNumber, hash3, isInHouse } from '../core/helpers.js';
import { FOLIAGE_COLORS } from '../core/palette.js';
import { drawSprite, getShadowSkew, playerBrushOffset, isCharacterBehind, drawSkewed, drawShadow, windSway } from './atmosphere.js';
import { drawGrassBlades, drawReflections, drawPlayer, drawWater } from './entities.js';
import { drawTileHighlight, getSkyColor, getHouseSprite, getShopSprite, drawLighting } from './lighting.js';
import { rebuildTerrain, rebuildGrassBlades } from './terrain.js';
import { itemIcon } from '../systems/farm.js';
import { todaysFestival, drawFireworks } from '../systems/livestock.js';
import { getInterior, facingTile } from '../ui/building-menus.js';
import { cropStage, tileAt } from '../ui/dialogs.js';
import { renderVisibleTerrain, syncSceneMap } from '../world/scenes.js';
import { WORLD } from '../data/world.js';

export const renderScene = function (a) {
      syncSceneMap();
      const o = STATE.game.scene === "in",
        n = o ? getInterior(STATE.game.inside) : null,
        t = gameCanvas.width / STATE.zoom,
        s = gameCanvas.height / STATE.zoom,
        r = isInHouse() || o,
        m = (o ? n.w : r ? INTERIOR_W : STATE.mapW) * TILE,
        $ = (o ? n.h : r ? INTERIOR_H : STATE.mapH) * TILE,
        j = performance.now(),
        H = j / 1e3,
        L = STATE.game.scene === "mine",
        N = r || L ? 0 : 14,
        ea = r || L ? 0 : 30;
      STATE.onTitle
        ? ((camera.x = (m - t) / 2 + Math.sin(H * 0.08) * Math.max(0, (m - t) / 2)),
          (camera.y = Math.max(-ea, Math.min($ - s, 50 + Math.sin(H * 0.05) * 40))))
        : ((camera.x = m + 2 * N < t ? (m - t) / 2 : Math.max(-N, Math.min(m - t + N, STATE.player.x - t / 2))),
          (camera.y = $ + ea + N < s ? ($ - s) / 2 : Math.max(-ea, Math.min($ - s + N, STATE.player.y - s / 2))));
      let ua = 0,
        X = 0;
      STATE.shakeTime > 0 && ((ua = (Math.random() - 0.5) * 2), (X = (Math.random() - 0.5) * 2));
      const wa = Math.round((camera.x + ua) * STATE.zoom),
        Ta = Math.round((camera.y + X) * STATE.zoom);
      (gameCtx.setTransform(1, 0, 0, 1, 0, 0),
        (gameCtx.fillStyle = r || L ? "#120c0a" : FOLIAGE_COLORS[STATE.game.season][0]),
        gameCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height),
        gameCtx.setTransform(STATE.zoom, 0, 0, STATE.zoom, -wa, -Ta));
      const ba = [],
        Na = windSway(H);
      if (o) {
        (gameCtx.drawImage(n.c, 0, 0), !STATE.onTitle && !STATE.dialogOpen && !STATE.toolSwing && drawTileHighlight(facingTile()));
        const qa = n.ownerId && spriteLib.npcs[n.ownerId] && spriteLib.npcs[n.ownerId].down[0],
          za = n.owner[0] * TILE + 8,
          ja = n.owner[1] * TILE + 8;
        (STATE.farmBuildings.is(STATE.game.inside) && STATE.farmBuildings.draw(ba, drawSprite, drawShadow, j),
          qa &&
            ba.push({
              y: ja + 5,
              f: () => {
                (drawShadow(za, ja + 6, 10),
                  drawSprite(qa, za - 9, ja + 8 - qa.height / (qa.hd || 1) + (Math.floor(j / 800) % 2)));
              },
            }),
          drawPlayer(ba),
          ba.sort((Ja, ie) => Ja.y - ie.y));
        for (const Ja of ba) Ja.f();
      } else if (r) {
        gameCtx.drawImage(interiorCanvas, 0, 0);
        const qa = getSkyColor();
        for (const za of [1, 6])
          ((gameCtx.fillStyle = qa),
            gameCtx.fillRect(za * TILE + 3, 6, 4, 4),
            gameCtx.fillRect(za * TILE + 9, 6, 4, 4),
            gameCtx.fillRect(za * TILE + 3, 12, 4, 4),
            gameCtx.fillRect(za * TILE + 9, 12, 4, 4),
            (gameCtx.fillStyle = "rgba(255,255,255,.35)"),
            gameCtx.fillRect(za * TILE + 3, 6, 2, 1),
            gameCtx.fillRect(za * TILE + 9, 6, 2, 1));
        ((gameCtx.fillStyle = `hsl(${(j / 20) % 360},40%,${45 + Math.sin(j / 90) * 8}%)`),
          gameCtx.fillRect((WORLD.house.x + 5) * TILE + 2, (WORLD.house.y + 1) * TILE + 3, 9, 8),
          (gameCtx.fillStyle = "rgba(255,255,255,.25)"),
          gameCtx.fillRect((WORLD.house.x + 5) * TILE + 2, (WORLD.house.y + 1) * TILE + 3 + (Math.floor(j / 40) % 8), 9, 1),
          !STATE.onTitle && !STATE.dialogOpen && !STATE.toolSwing && drawTileHighlight(facingTile()));
        for (const za of STATE.npcs) {
          if (!za.vis || za.scene !== "house") continue;
          const ja = spriteLib.npcs[za.d.id][za.dir][za.walk ? Math.floor(za.walk) % 4 : 0];
          ba.push({
            y: za.y + 5,
            f: () => {
              (drawShadow(za.x, za.y + 6, 10), drawSprite(ja, za.x - 9, za.y + 8 - ja.height / (ja.hd || 1)));
            },
          });
        }
        (STATE.romance.drawHouse(ba, drawSprite, drawShadow, j, STATE.dialogOpen ? 0 : a),
          STATE.phase4.drawHouse(ba, drawSprite, j),
          drawPlayer(ba),
          ba.sort((za, ja) => za.y - ja.y));
        for (const za of ba) za.f();
      } else {
        if (STATE.terrainSeason !== STATE.game.season) rebuildTerrain();
        else if (STATE.bladesDirty && STATE.game.scene === "farm") {
          for (const Y of [...STATE.terrainDone]) +Y.split(",")[0] * 8 < 26 && STATE.terrainDone.delete(Y);
          (rebuildGrassBlades(), (STATE.bladesDirty = !1));
        }
        const qa = Math.max(-1, Math.floor(camera.x / TILE) - 2),
          za = Math.max(-1, Math.floor(camera.y / TILE) - 1),
          ja = Math.min(STATE.mapW + 1, Math.ceil((camera.x + t) / TILE) + 2),
          Ja = Math.min(STATE.mapH + 1, Math.ceil((camera.y + s) / TILE) + 4);
        if ((renderVisibleTerrain(qa, za, ja, Ja), gameCtx.drawImage(STATE.terrainCanvas, 0, 0), drawWater(j), !L && STATE.game.weather === "lluvia"))
          for (const Y of STATE.puddles)
            Y.x < qa * TILE ||
              Y.x > ja * TILE ||
              Y.y < za * TILE ||
              Y.y > Ja * TILE ||
              ((gameCtx.fillStyle = "rgba(60,92,138,.5)"),
              gameCtx.fillRect(Y.x + 1, Y.y, Y.w - 2, 1),
              gameCtx.fillRect(Y.x, Y.y + 1, Y.w, 2),
              gameCtx.fillRect(Y.x + 1, Y.y + 3, Y.w - 2, 1),
              (gameCtx.fillStyle = "rgba(200,226,255,.55)"),
              gameCtx.fillRect(Y.x + 2, Y.y + 1, 2, 1),
              Math.random() < 0.05 &&
                STATE.ripples.push({ x: Y.x + Math.random() * Y.w, y: Y.y + 2, t: 0, ring: 1 }));
        (drawGrassBlades(j, qa, za, ja, Ja),
          !L &&
            (qa < 0 || za < 0 || ja > STATE.mapW || Ja > STATE.mapH) &&
            ((gameCtx.fillStyle = FOLIAGE_COLORS[STATE.game.season][1]),
            gameCtx.fillRect(-TILE * 2, -TILE * 2, (STATE.mapW + 4) * TILE, TILE * 2),
            gameCtx.fillRect(-TILE * 2, 0, TILE * 2, STATE.mapH * TILE),
            gameCtx.fillRect(STATE.mapW * TILE, 0, TILE * 2, STATE.mapH * TILE),
            gameCtx.fillRect(-TILE * 2, STATE.mapH * TILE, (STATE.mapW + 4) * TILE, TILE * 2)));
        for (let Y = za; Y < Ja; Y++)
          for (let ga = qa; ga < ja; ga++) {
            if (Y >= STATE.mapH && !L) continue;
            const J =
                ga < 0 || Y < 0 || ga >= STATE.mapW || Y >= STATE.mapH ? { k: L ? "cwall" : "tree" } : STATE.map[Y][ga],
              ma = ga * TILE,
              da = Y * TILE,
              _a = da + TILE;
            switch (J.k) {
              case "tree": {
                const Pa = spriteLib.trees2[STATE.game.season][(hash3(ga, Y, 90) * 3) | 0],
                  Re = Math.round((hash3(ga, Y, 91) - 0.5) * 6),
                  xo = Math.round((hash3(ga, Y, 92) - 0.5) * 4) + (Y === STATE.mapH - 1 ? 18 : 0),
                  wo = ma + 8 - (Pa.trunk.width >> 1) + Re,
                  Ne = da + 17 - Pa.trunk.height + xo,
                  ao = Ne + Pa.trunk.height - 3,
                  tt = Math.round(Math.sin(H * 1.25 + ga * 0.9 + Y * 1.7) * Na * 1.1);
                ba.push({
                  y: _a + xo,
                  sh: [Pa.full, wo, Ne, ao],
                  f: () => {
                    (drawShadow(ma + 8 + Re, ao, 14),
                      drawSprite(Pa.trunk, wo, Ne),
                      isCharacterBehind(wo - 2, Ne, Pa.canopy.width + 4, ao - Ne - 2, ao) &&
                        (gameCtx.globalAlpha = 0.42),
                      drawSprite(Pa.canopy, wo + tt, Ne),
                      (gameCtx.globalAlpha = 1));
                  },
                });
                break;
              }
              case "rock": {
                const Pa = (hash3(ga, Y, 93) * 3) | 0,
                  Re = J.gem
                    ? spriteLib.crystal[(ga + Y) % 2]
                    : (STATE.game.season < 2 && !L && hash3(ga, Y, 94) > 0.6 ? spriteLib.moss : spriteLib.rocks2)[Pa];
                ba.push({
                  y: _a - 2,
                  sh: [Re, ma - 1, da + 2, da + 14],
                  f: () => {
                    (drawShadow(ma + 8, da + 14, 13), drawSprite(Re, ma - 1, da + 2));
                  },
                });
                break;
              }
              case "weed": {
                const Pa = spriteLib.weeds2[STATE.game.season][(hash3(ga, Y, 95) * 3) | 0];
                ba.push({
                  y: _a - 2,
                  sh: [Pa, ma, da + 2, da + 15],
                  f: () =>
                    drawSkewed(
                      Pa,
                      ma,
                      da + 2,
                      da + 15,
                      Math.sin(H * 2.4 + ga + Y) * 0.12 * Na + playerBrushOffset(ma + 8, da + 10),
                    ),
                });
                break;
              }
              case "bush": {
                const Pa = spriteLib.bush[STATE.game.season];
                ba.push({
                  y: _a - 1,
                  sh: [Pa, ma - 1, da + 2, da + 15],
                  f: () => {
                    (drawShadow(ma + 8, da + 14, 14),
                      drawSkewed(Pa, ma - 1, da + 2, da + 15, Math.sin(H * 1.6 + ga) * 0.05 * Na));
                  },
                });
                break;
              }
              case "flower":
                if (STATE.game.season < 3) {
                  const Pa = spriteLib.flowers[J.v || 0];
                  ba.push({
                    y: _a - 4,
                    f: () =>
                      drawSkewed(
                        Pa,
                        ma + 2,
                        da + 4,
                        da + 14,
                        Math.sin(H * 2.6 + ga * 2) * 0.14 * Na + playerBrushOffset(ma + 8, da + 10),
                      ),
                  });
                }
                break;
              case "fence": {
                (tileAt(ga, Y - 1).k === "fence" || tileAt(ga, Y + 1).k === "fence") &&
                tileAt(ga - 1, Y).k !== "fence" &&
                tileAt(ga + 1, Y).k !== "fence"
                  ? ba.push({
                      y: _a - 2,
                      sh: [spriteLib.fenceV, ma + 3, da - 2, da + 15],
                      f: () => drawSprite(spriteLib.fenceV, ma + 3, da - 2),
                    })
                  : ba.push({
                      y: _a - 3,
                      sh: [spriteLib.fence, ma - 1, da + 1, da + 13],
                      f: () => drawSprite(spriteLib.fence, ma - 1, da + 1),
                    });
                break;
              }
              case "trough": {
                const Pa = spriteLib.trough[STATE.game.trough === dayNumber() ? 1 : 0];
                ba.push({
                  y: _a - 3,
                  sh: [Pa, ma - 1, da + 4, da + 14],
                  f: () => {
                    (drawShadow(ma + 8, da + 14, 14), drawSprite(Pa, ma - 1, da + 4));
                  },
                });
                break;
              }
              case "bridge":
                ba.push({ y: da - 20, f: () => drawSprite(spriteLib.bridge, ma, da) });
                break;
              case "palm":
                ba.push({
                  y: _a - 2,
                  sh: [spriteLib.palm, ma - 6, da - 26, da + 14],
                  f: () => {
                    (drawShadow(ma + 8, da + 14, 10),
                      drawSkewed(spriteLib.palm, ma - 6, da - 26, da + 14, Math.sin(H * 1.4 + ga) * 0.04 * Na));
                  },
                });
                break;
              case "forage": {
                const Pa = itemIcon(J.id);
                ba.push({
                  y: _a - 4,
                  f: () => {
                    (drawSprite(
                      Pa,
                      ma + 8 - (Pa.width >> 1),
                      da + 13 - Pa.height + Math.round(Math.sin(H * 2 + ga) * 0.6),
                    ),
                      Math.floor(j / 500 + ga * 7) % 6 === 0 &&
                        ((gameCtx.fillStyle = "#fff6a8"),
                        gameCtx.fillRect(ma + 12, da + 2, 1, 3),
                        gameCtx.fillRect(ma + 11, da + 3, 3, 1)));
                  },
                });
                break;
              }
              case "ladder":
                ba.push({ y: da - 20, f: () => drawSprite(spriteLib.ladder, ma, da) });
                break;
              case "up":
                ba.push({ y: da - 20, f: () => drawSprite(spriteLib.stairsUp, ma, da) });
                break;
              case "branch":
                ba.push({ y: _a - 4, f: () => drawSprite(spriteLib.branch, ma, da + 5) });
                break;
              case "stump":
                ba.push({
                  y: _a - 2,
                  sh: [spriteLib.stump, ma - 1, da + 2, da + 14],
                  f: () => {
                    (drawShadow(ma + 8, da + 14, 14), drawSprite(spriteLib.stump, ma - 1, da + 2));
                  },
                });
                break;
              case "incub": {
                const Pa = spriteLib.incub[STATE.game.incub ? 1 : 0];
                ba.push({
                  y: _a - 2,
                  sh: [Pa, ma, da + 1, da + 15],
                  f: () => {
                    (drawShadow(ma + 8, da + 15, 12), drawSprite(Pa, ma, da + 1));
                  },
                });
                break;
              }
              case "water": {
                if (!J.hot && STATE.game.season < 3) {
                  const wk = (xx, yy) => {
                      const q = STATE.map[yy] && STATE.map[yy][xx];
                      return !q || q.k === "water" || q.k === "bridge";
                    },
                    edges = [!wk(ga, Y - 1), !wk(ga, Y + 1), !wk(ga - 1, Y), !wk(ga + 1, Y)];
                  if (edges.some(Boolean))
                    ba.push({
                      y: da,
                      f: () => {
                        const ph = (Math.sin(j / 420 + ga * 1.7 + Y * 2.3) + 1) / 2;
                        gameCtx.fillStyle = `rgba(236,248,255,${0.25 + ph * 0.4})`;
                        for (let i = 1; i < TILE - 1; i += 3) {
                          const o = Math.round(ph * 1.5 + (hash3(ga, Y + i, 96) > 0.5 ? 1 : 0));
                          edges[0] && gameCtx.fillRect(ma + i, da + o, 2, 1);
                          edges[1] && gameCtx.fillRect(ma + i, da + TILE - 1 - o, 2, 1);
                          edges[2] && gameCtx.fillRect(ma + o, da + i, 1, 2);
                          edges[3] && gameCtx.fillRect(ma + TILE - 1 - o, da + i, 1, 2);
                        }
                      },
                    });
                  else if (hash3(ga, Y, 95) > 0.94)
                    ba.push({
                      y: da,
                      f: () => {
                        const bob = Math.round(Math.sin(j / 700 + ga + Y));
                        gameCtx.fillStyle = "#2f7a2a";
                        gameCtx.fillRect(ma + 4, da + 6 + bob, 8, 4);
                        gameCtx.fillRect(ma + 3, da + 7 + bob, 10, 2);
                        gameCtx.fillStyle = "#4caf3c";
                        gameCtx.fillRect(ma + 5, da + 6 + bob, 5, 1);
                        gameCtx.fillStyle = "#1e5a1c";
                        gameCtx.fillRect(ma + 8, da + 8 + bob, 4, 1);
                        if (hash3(ga, Y, 97) > 0.55) {
                          gameCtx.fillStyle = "#ff9ac0";
                          gameCtx.fillRect(ma + 7, da + 4 + bob, 3, 3);
                          gameCtx.fillStyle = "#fff4d8";
                          gameCtx.fillRect(ma + 8, da + 5 + bob, 1, 1);
                        }
                      },
                    });
                }
                J.hot &&
                  Math.floor(j / 260 + ga * 3) % 3 === 0 &&
                  ba.push({
                    y: _a + 20,
                    f: () => {
                      ((gameCtx.globalAlpha = 0.7),
                        drawSprite(spriteLib.steam, ma + 4 + (ga % 2) * 4, da - 6 - Math.floor((j / 200) % 6)),
                        (gameCtx.globalAlpha = 1));
                    },
                  });
                break;
              }
              case "bench":
                ba.push({
                  y: _a - 3,
                  sh: [spriteLib.bench, ma - 2, da + 4, da + 14],
                  f: () => drawSprite(spriteLib.bench, ma - 2, da + 4),
                });
                break;
              case "lamp":
                ba.push({
                  y: _a - 2,
                  sh: [spriteLib.lamp, ma + 3, da - 12, da + 15],
                  f: () => {
                    (drawShadow(ma + 8, da + 14, 8), drawSprite(spriteLib.lamp, ma + 3, da - 12));
                  },
                });
                break;
              case "soil":
                if (J.crop) {
                  const Pa = cropStage(J.crop),
                    Re = CROP_DEFS[J.crop.type],
                    xo = spriteLib.crop(J.crop.type, Pa, Re, J.crop.dead),
                    wo = xo.height > 20,
                    Ne = ma + (Pa ? -1 : 0),
                    ao = da + (Pa ? -1 : 0) - (wo ? 8 : 0),
                    tt = da + 14;
                  Pa === 4 &&
                    !J.crop.dead &&
                    ba.push({
                      y: _a + 30,
                      f: () => {
                        const bob = Math.round(Math.sin(j / 260 + ga * 1.3 + Y) * 1.5),
                          tw = Math.floor(j / 300 + ga + Y) % 2 === 0,
                          cx = ma + 8,
                          cy = da - (wo ? 14 : 5) + bob;
                        ((gameCtx.fillStyle = "#3a2412"), gameCtx.fillRect(cx - 3, cy - 1, 7, 7), gameCtx.fillRect(cx - 1, cy + 6, 3, 2));
                        ((gameCtx.fillStyle = "#fff4d8"), gameCtx.fillRect(cx - 2, cy, 5, 5), gameCtx.fillRect(cx, cy + 5, 1, 1));
                        ((gameCtx.fillStyle = Re.col), gameCtx.fillRect(cx - 1, cy + 1, 3, 3));
                        tw && ((gameCtx.fillStyle = "#ffe27a"), gameCtx.fillRect(cx + 4, cy - 3, 1, 3), gameCtx.fillRect(cx + 3, cy - 2, 3, 1));
                      },
                    });
                  ba.push({
                    y: _a - 4,
                    sh: Pa >= 2 ? [xo, Ne, ao, tt] : null,
                    f: () => {
                      (drawSkewed(
                        xo,
                        Ne,
                        ao,
                        tt,
                        Pa
                          ? Math.sin(H * 2.2 + ga * 0.7 + Y * 0.4) * 0.07 * Na + playerBrushOffset(ma + 8, da + 10)
                          : 0,
                      ),
                        Pa === 4 &&
                          !J.crop.dead &&
                          Math.floor(j / 400 + ga * 7 + Y * 3) % 7 === 0 &&
                          ((gameCtx.fillStyle = "#fff6a8"),
                          gameCtx.fillRect(ma + 12, da + 1, 1, 3),
                          gameCtx.fillRect(ma + 11, da + 2, 3, 1)));
                    },
                  });
                }
                break;
            }
          }
        if (STATE.game.scene === "farm") {
          const Y = getHouseSprite();
          (ba.push({ y: (WORLD.house.y + 3) * TILE, sh: [Y, WORLD.house.x * TILE - 5, WORLD.house.y * TILE - 19, (WORLD.house.y + 3) * TILE - 1], f: () => drawSprite(Y, WORLD.house.x * TILE - 5, WORLD.house.y * TILE - 19) }),
            ba.push({
              y: (WORLD.bin.y + 1) * TILE - 2,
              sh: [spriteLib.bin, WORLD.bin.x * TILE - 1, WORLD.bin.y * TILE, (WORLD.bin.y + 1) * TILE - 1],
              f: () => {
                (drawShadow(WORLD.bin.x * TILE + 8, (WORLD.bin.y + 1) * TILE - 1, 16), drawSprite(spriteLib.bin, WORLD.bin.x * TILE - 1, WORLD.bin.y * TILE));
              },
            }));
          const ga = getShopSprite();
          (ba.push({
            y: (WORLD.shop.y + 2) * TILE - 6,
            sh: [ga.back, WORLD.shop.x * TILE - 4, WORLD.shop.y * TILE - 13, (WORLD.shop.y + 2) * TILE + 1],
            f: () => {
              (drawSprite(ga.back, WORLD.shop.x * TILE - 4, WORLD.shop.y * TILE - 13),
                (STATE.game.min < 1020 || STATE.onTitle) &&
                  drawSprite(ROSA_SPRITES.down[0], (WORLD.shop.x + 1) * TILE - 1, WORLD.shop.y * TILE - 3 + (Math.floor(j / 700) % 2)));
            },
          }),
            ba.push({ y: (WORLD.shop.y + 2) * TILE, f: () => drawSprite(ga.front, WORLD.shop.x * TILE - 4, (WORLD.shop.y + 1) * TILE + 1) }));
          for (const J of FARM_BUILDINGS)
            if (J.spr && !J.d && J.x * TILE < camera.x + t + 64 && (J.x + J.w) * TILE > camera.x - 64) {
              const ma =
                  J.spr === "gallinero" && !spriteLib.hd("gallinero") ? STATE.farmBuildings.coopSprite(STATE.game.season) : spriteLib.building(J.spr, STATE.game.season),
                mw = ma.width / (ma.hd || 1),
                mh = ma.height / (ma.hd || 1),
                da = J.x * TILE + Math.round((J.w * TILE - mw) / 2),
                _a = (J.y + J.h) * TILE - mh + 2;
              ba.push({
                y: (J.y + J.h) * TILE,
                sh: [ma, da, _a, (J.y + J.h) * TILE - 1],
                f: () => drawSprite(ma, da, _a),
              });
            }
          {
            const J = spriteLib.siloS(STATE.game.season);
            ba.push({
              y: WORLD.silo.y * TILE,
              sh: [J, WORLD.silo.x * TILE - 3, WORLD.silo.y * TILE - J.height + 1, WORLD.silo.y * TILE - 1],
              f: () => drawSprite(J, WORLD.silo.x * TILE - 3, WORLD.silo.y * TILE - J.height + 1),
            });
          }
          for (const J of STATE.game.ground) {
            const ma = itemIcon(J.id);
            ba.push({
              y: J.y * TILE + 12,
              f: () => {
                (drawShadow(J.x * TILE + 8, J.y * TILE + 13, 8),
                  drawSprite(ma, J.x * TILE + 8 - (ma.width >> 1), J.y * TILE + 12 - ma.height));
              },
            });
          }
          if (STATE.game.dog && !STATE.onTitle) {
            const J = STATE.game.dog,
              ma = J.run
                ? spriteLib.dog[J.face || "right"][Math.floor(J.walk) % 2]
                : (J.idle || 0) < 0.8
                  ? spriteLib.dog[J.face || "right"][0]
                  : J.face === "left"
                    ? spriteLib.dog.sitL
                    : spriteLib.dog.sit;
            ba.push({
              y: J.y + 4,
              sh: [ma, J.x - 7, J.y - ma.height / (ma.hd || 1) + 5, J.y + 5],
              f: () => {
                (drawShadow(J.x, J.y + 5, 10), drawSprite(ma, J.x - 7, J.y - ma.height / (ma.hd || 1) + 5));
              },
            });
          }
          if (STATE.game.horse && !STATE.player.ride && !STATE.onTitle) {
            const J = STATE.game.horse,
              ma = spriteLib.horse[J.face || "right"][0];
            ba.push({
              y: J.y + 5,
              sh: [ma, J.x - 13, J.y - 17, J.y + 6],
              f: () => {
                (drawShadow(J.x, J.y + 6, 20), drawSprite(ma, J.x - 13, J.y - 17));
              },
            });
          }
          if (
            (camera.x + t > (WORLD.statue.x - 4) * TILE &&
              camera.x < (WORLD.statue.x + 4) * TILE &&
              ba.push({
                y: (WORLD.statue.y + 1) * TILE,
                sh: [spriteLib.statue, WORLD.statue.x * TILE - 8, WORLD.statue.y * TILE - 14, (WORLD.statue.y + 1) * TILE],
                f: () => drawSprite(spriteLib.statue, WORLD.statue.x * TILE - 8, WORLD.statue.y * TILE - 14),
              }),
            STATE.farmBuildings.out())
          )
            for (const J of STATE.game.animals) {
              const ma =
                  spriteLib.animals[J.type === "oveja" && J.wool < 2 ? "ovejaP" : J.type][
                    J.face || "right"
                  ],
                da = ma[Math.floor(J.walk || 0) % 2],
                dw = Math.round(da.width / (da.hd || 1)),
                dh = Math.round(da.height / (da.hd || 1)),
                mv = (J.walk || 0) > 0 && (J.tx || J.ty),
                ab = mv ? (Math.floor((J.walk || 0) * 2) % 2 ? -1 : 0) : Math.floor(j / 900 + J.x * 0.05) % 4 === 0 ? 1 : 0;
              ba.push({
                y: J.y + 5,
                sh: [da, J.x - (dw >> 1), J.y - dh + 6 + ab, J.y + 6],
                f: () => {
                  (drawShadow(J.x, J.y + 6, dw - 4),
                    drawSprite(da, J.x - (dw >> 1), J.y - dh + 6 + ab),
                    ((J.type === "vaca" && J.milk) || (J.type === "oveja" && J.wool >= 3)) &&
                      Math.floor(j / 500) % 2 &&
                      ((gameCtx.fillStyle = "#fff6a8"),
                      gameCtx.fillRect(Math.round(J.x) + 4, Math.round(J.y) - dh + 2, 1, 3),
                      gameCtx.fillRect(Math.round(J.x) + 3, Math.round(J.y) - dh + 3, 3, 1)));
                },
              });
            }
        }
        for (const Y of FARM_BUILDINGS)
          if (
            Y.d &&
            (Y.scene || "farm") === STATE.game.scene &&
            Y.x * TILE < camera.x + t + 64 &&
            (Y.x + Y.w) * TILE > camera.x - 64
          ) {
            const ga = spriteLib.district(Y.spr, STATE.game.season),
              gw = ga.width / (ga.hd || 1),
              gh = ga.height / (ga.hd || 1),
              J = Y.x * TILE + Math.round((Y.w * TILE - gw) / 2),
              ma = (Y.y + Y.h) * TILE - gh + 2;
            ba.push({
              y: (Y.y + Y.h) * TILE,
              sh: [ga, J, ma, (Y.y + Y.h) * TILE - 1],
              f: () => drawSprite(ga, J, ma),
            });
          }
        for (const Y of STATE.npcs) {
          if (!Y.vis || Y.scene !== STATE.game.scene || Y.x < camera.x - 20 || Y.x > camera.x + t + 20) continue;
          const ga = spriteLib.npcs[Y.d.id][Y.dir][Y.walk ? Math.floor(Y.walk) % 4 : 0],
            bob = Y.walk && Math.floor(Y.walk * 2) % 2 ? -1 : 0,
            thinks = !Y.walk && Math.floor(j / 4000 + Y.d.id.length * 3.1) % 7 === 0 && Math.floor(j / 400) % 4 !== 3;
          ba.push({
            y: Y.y + 5,
            sh: [ga, Y.x - 9, Y.y + 8 - ga.height / (ga.hd || 1) + bob, Y.y + 7],
            f: () => {
              (drawShadow(Y.x, Y.y + 6, bob ? 8 : 10), drawSprite(ga, Y.x - 9, Y.y + 8 - ga.height / (ga.hd || 1) + bob));
              if (thinks) {
                const bx = Math.round(Y.x) + 6,
                  by = Math.round(Y.y) - ga.height / (ga.hd || 1) - 2;
                ((gameCtx.fillStyle = "#3a2412"), gameCtx.fillRect(bx - 1, by - 1, 9, 6));
                ((gameCtx.fillStyle = "#fff4d8"), gameCtx.fillRect(bx, by, 7, 4));
                ((gameCtx.fillStyle = "#3a2412"), gameCtx.fillRect(bx + 1, by + 2, 1, 1), gameCtx.fillRect(bx + 3, by + 2, 1, 1), gameCtx.fillRect(bx + 5, by + 2, 1, 1));
              }
            },
          });
        }
        (!STATE.onTitle && !STATE.dialogOpen && !STATE.toolSwing && drawTileHighlight(facingTile()),
          STATE.onTitle || drawPlayer(ba),
          STATE.phase4.drawScene(STATE.game.scene, ba, drawSprite, drawShadow, j, STATE.dialogOpen ? 0 : a),
          drawReflections(ba, wa, Ta, j));
        const ie = getShadowSkew();
        if (ie) {
          ((shadowCanvas.width !== gameCanvas.width || shadowCanvas.height !== gameCanvas.height) &&
            ((shadowCanvas.width = gameCanvas.width), (shadowCanvas.height = gameCanvas.height)),
            shadowCtx.setTransform(1, 0, 0, 1, 0, 0),
            shadowCtx.clearRect(0, 0, shadowCanvas.width, shadowCanvas.height),
            (shadowCtx.imageSmoothingEnabled = !1));
          for (const Y of ba)
            if (Y.sh) {
              const [ga, J, ma, da] = Y.sh;
              (shadowCtx.setTransform(
                STATE.zoom,
                0,
                STATE.zoom * ie.kx,
                STATE.zoom * ie.sy,
                Math.round(J) * STATE.zoom - wa,
                Math.round(da) * STATE.zoom - Ta,
              ),
                ga.hd
                  ? shadowCtx.drawImage(spriteLib.sil(ga), 0, Math.round(ma) - Math.round(da), ga.width / ga.hd, ga.height / ga.hd)
                  : shadowCtx.drawImage(spriteLib.sil(ga), 0, Math.round(ma) - Math.round(da)));
            }
          (gameCtx.setTransform(1, 0, 0, 1, 0, 0),
            (gameCtx.globalAlpha = ie.a),
            gameCtx.drawImage(shadowCanvas, 0, 0),
            (gameCtx.globalAlpha = 1),
            gameCtx.setTransform(STATE.zoom, 0, 0, STATE.zoom, -wa, -Ta));
        }
        ba.sort((Y, ga) => Y.y - ga.y);
        for (const Y of ba) Y.f();
        if (STATE.fishing) {
          const Y = STATE.fishing.x * TILE + 8,
            ga = STATE.fishing.y * TILE + 8 + (STATE.fishing.state === "bite" ? 2 : Math.round(Math.sin(j / 300)));
          ((gameCtx.strokeStyle = "rgba(255,255,255,.7)"),
            (gameCtx.lineWidth = 0.5),
            gameCtx.beginPath(),
            gameCtx.moveTo(STATE.player.x + DIR_VECTORS[STATE.player.dir][0] * 10, STATE.player.y - 14),
            gameCtx.quadraticCurveTo((STATE.player.x + Y) / 2, Math.min(STATE.player.y, ga) - 14, Y, ga),
            gameCtx.stroke(),
            drawSprite(spriteLib.bobber, Y - 2, ga - 3),
            STATE.fishing.state === "bite" &&
              ((gameCtx.fillStyle = "#fff4d8"),
              gameCtx.fillRect(Math.round(STATE.player.x) - 3, Math.round(STATE.player.y) - 34, 7, 10),
              (gameCtx.fillStyle = "#e8414a"),
              gameCtx.fillRect(Math.round(STATE.player.x), Math.round(STATE.player.y) - 32, 1, 4),
              gameCtx.fillRect(Math.round(STATE.player.x), Math.round(STATE.player.y) - 27, 1, 1)));
        }
        if (STATE.fishing && STATE.fishing.state === "reel") {
          const R = STATE.fishing.reel,
            bx = Math.round(STATE.player.x) + 12,
            by = Math.round(STATE.player.y) - 52,
            bh = 40;
          ((gameCtx.fillStyle = "#3a2412"), gameCtx.fillRect(bx - 1, by - 1, 8, bh + 2));
          ((gameCtx.fillStyle = "#4f93d6"), gameCtx.fillRect(bx, by, 6, bh));
          ((gameCtx.fillStyle = "rgba(120,230,120,.75)"), gameCtx.fillRect(bx, by + Math.round((1 - R.hook - R.d.zone) * bh), 6, Math.round(R.d.zone * bh)));
          ((gameCtx.fillStyle = "#ffe27a"), gameCtx.fillRect(bx + 1, by + Math.round((1 - R.fish) * bh) - 1, 4, 3));
          ((gameCtx.fillStyle = "#3a2412"), gameCtx.fillRect(bx + 8, by - 1, 4, bh + 2));
          ((gameCtx.fillStyle = "#e8414a"), gameCtx.fillRect(bx + 9, by + Math.round((1 - R.progress) * bh), 2, Math.round(R.progress * bh)));
        }
        if (STATE.game.scene === "farm" && camera.x + t > 57 * TILE && camera.x < 84 * TILE) {
          const pal = ["#4f93d6", "#fff4d8", "#ffd25a"],
            gx0 = 57 * TILE + 8,
            gx1 = 83 * TILE + 8,
            gy = 4 * TILE - 4;
          for (let seg = 0; seg < 3; seg++) {
            const sx = gx0 + ((gx1 - gx0) / 3) * seg,
              ex = gx0 + ((gx1 - gx0) / 3) * (seg + 1);
            ((gameCtx.strokeStyle = "#5a3418"),
              (gameCtx.lineWidth = 0.6),
              gameCtx.beginPath(),
              gameCtx.moveTo(sx, gy),
              gameCtx.quadraticCurveTo((sx + ex) / 2, gy + 8, ex, gy),
              gameCtx.stroke());
            for (let J = 1; J < 10; J++) {
              const ma = J / 10,
                da = sx + ma * (ex - sx),
                _a = gy + Math.sin(ma * Math.PI) * 4;
              ((gameCtx.fillStyle = pal[(J + seg) % 3]),
                gameCtx.beginPath(),
                gameCtx.moveTo(da - 2, _a),
                gameCtx.lineTo(da + 2, _a),
                gameCtx.lineTo(da, _a + 4),
                gameCtx.fill());
            }
          }
        }
        if (STATE.game.scene === "farm" && todaysFestival() && camera.x + t > (WORLD.plaza.x0 - 1) * TILE) {
          const Y = ["#e8414a", "#ffd25a", "#4f93d6", "#4caf3c", "#ff8ab8"];
          for (const ga of [WORLD.plaza.y0 * TILE + 2, WORLD.plaza.y1 * TILE + 2]) {
            ((gameCtx.strokeStyle = "#5a3418"),
              (gameCtx.lineWidth = 0.6),
              gameCtx.beginPath(),
              gameCtx.moveTo(WORLD.plaza.x0 * TILE + 8, ga - 10),
              gameCtx.quadraticCurveTo(((WORLD.plaza.x0 + WORLD.plaza.x1 + 1) / 2) * TILE, ga - 2, WORLD.plaza.x1 * TILE + 8, ga - 10),
              gameCtx.stroke());
            for (let J = 1; J < 18; J++) {
              const ma = J / 18,
                da = WORLD.plaza.x0 * TILE + 8 + ma * ((WORLD.plaza.x1 - WORLD.plaza.x0) * TILE),
                _a = ga - 10 + Math.sin(ma * Math.PI) * 6;
              ((gameCtx.fillStyle = Y[J % 5]),
                gameCtx.beginPath(),
                gameCtx.moveTo(da - 2, _a),
                gameCtx.lineTo(da + 2, _a),
                gameCtx.lineTo(da, _a + 4),
                gameCtx.fill());
            }
          }
        }
        if (STATE.game.scene === "farm") {
          if (((STATE.smokeTimer -= a), STATE.smokeTimer <= 0)) {
            STATE.smokeTimer = 0.45;
            for (const [Y, ga] of [
              [94, -3],
              [499, 3],
            ])
              STATE.smoke.push({ x: Y + Math.random() * 3, y: ga, t: 0 });
            if (STATE.game.season >= 2 || STATE.game.min < 9 * 60 || STATE.game.min >= 17 * 60)
              for (const b of FARM_BUILDINGS)
                b.zone === "prado" && b.x * TILE + 70 > camera.x && b.x * TILE < camera.x + t && STATE.smoke.push({ x: b.x * TILE + 50 + Math.random() * 3, y: b.y * TILE - 5, t: 0 });
          }
          for (const Y of STATE.smoke) {
            ((Y.t += a), (Y.y -= 9 * a), (Y.x += (4 + Na * 6) * a));
            const ga = Math.max(0, 0.45 - Y.t * 0.12),
              J = 1 + Math.floor(Y.t * 1.4);
            ((gameCtx.fillStyle = `rgba(220,220,225,${ga})`),
              gameCtx.fillRect(Math.round(Y.x - J), Math.round(Y.y - J), J * 2, J * 2));
          }
          STATE.smoke = STATE.smoke.filter((Y) => Y.t < 3.6);
        }
        if (!L && STATE.game.weather === "sol" && STATE.game.min < 1080)
          for (const Y of STATE.clouds) {
            const ga = gameCtx.createRadialGradient(Y.x, Y.y, 0, Y.x, Y.y, Y.r);
            (ga.addColorStop(0, "rgba(20,24,48,.13)"),
              ga.addColorStop(1, "rgba(20,24,48,0)"),
              (gameCtx.fillStyle = ga),
              gameCtx.fillRect(Y.x - Y.r, Y.y - Y.r, Y.r * 2, Y.r * 2));
          }
        if (!L && STATE.game.season < 2 && STATE.game.weather === "sol" && STATE.game.min < 1080)
          for (const Y of STATE.butterflies.slice(0, 6)) {
            const ga = Math.floor(j / 120 + Y.p) % 2,
              J = Math.round(Y.x),
              ma = Math.round(Y.y);
            ((gameCtx.fillStyle = "rgba(26,20,48,.2)"),
              gameCtx.fillRect(J - 1, ma + 8, 3, 1),
              (gameCtx.fillStyle = Y.c),
              gameCtx.fillRect(J - (ga ? 2 : 1), ma, ga ? 2 : 1, 2),
              gameCtx.fillRect(J + 1, ma, ga ? 2 : 1, 2),
              (gameCtx.fillStyle = OUTLINE_COLOR),
              gameCtx.fillRect(J, ma, 1, 2));
          }
        if (!L && STATE.game.weather === "lluvia")
          for (let Y = 0; Y < 4; Y++)
            STATE.ripples.push({ x: camera.x + Math.random() * t, y: camera.y + Math.random() * s, t: 0 });
        for (const Y of STATE.ripples) {
          Y.t += a;
          const ga = Math.round(Y.x),
            J = Math.round(Y.y);
          if (((gameCtx.fillStyle = "rgba(214,234,255,.85)"), Y.ring)) {
            const ma = Math.round(Y.t * 14);
            (gameCtx.fillRect(ga - ma, J, 1, 1),
              gameCtx.fillRect(ga + ma, J, 1, 1),
              gameCtx.fillRect(ga, J - (ma >> 1), 1, 1));
          } else
            Y.t < 0.06
              ? gameCtx.fillRect(ga, J, 1, 1)
              : Y.t < 0.12
                ? (gameCtx.fillRect(ga - 1, J - 1, 1, 1),
                  gameCtx.fillRect(ga + 1, J - 1, 1, 1),
                  gameCtx.fillRect(ga, J, 1, 1))
                : (gameCtx.fillRect(ga - 2, J - 1, 1, 1), gameCtx.fillRect(ga + 2, J - 1, 1, 1));
        }
        STATE.ripples = STATE.ripples.filter((Y) => Y.t < (Y.ring ? 0.3 : 0.18));
      }
      for (const qa of STATE.particles)
        ((gameCtx.globalAlpha = Math.min(1, (qa.max - qa.life) * 4)),
          (gameCtx.fillStyle = qa.col),
          gameCtx.fillRect(Math.round(qa.x), Math.round(qa.y), qa.sz, qa.sz));
      ((gameCtx.globalAlpha = 1),
        drawLighting(r, j),
        r || drawFireworks(),
        gameCtx.setTransform(1, 0, 0, 1, 0, 0),
        (gameCtx.textAlign = "center"),
        (gameCtx.font = `600 ${Math.round(STATE.zoom * 6.5)}px "Pixelify Sans",system-ui,sans-serif`),
        (gameCtx.lineJoin = "round"));
      for (const qa of STATE.floatingTexts) {
        const za = Math.min(1, (1.4 - qa.t) * 3),
          ja = (qa.x - camera.x) * STATE.zoom,
          Ja = (qa.y - camera.y - qa.t * 14) * STATE.zoom;
        ((gameCtx.globalAlpha = za),
          (gameCtx.lineWidth = STATE.zoom * 1.6),
          (gameCtx.strokeStyle = OUTLINE_COLOR),
          gameCtx.strokeText(qa.text, ja, Ja),
          (gameCtx.fillStyle = qa.col),
          gameCtx.fillText(qa.text, ja, Ja));
      }
      gameCtx.globalAlpha = 1;
    };
