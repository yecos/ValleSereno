// Capas atmosféricas: tinte, clima, sol.
// Extraído de game.js; los nombres internos siguen minificados.
import { spriteLib } from './sprites.js';
import { STATE } from '../core/store.js';
import { gameCtx, interiorCtx } from '../core/canvas.js';
import { INTERIOR_H, INTERIOR_W, TILE } from '../core/constants.js';
import { isIndoors } from '../core/helpers.js';

export const paintHouseInterior = function () {
      const a = (r, m, $, j, H) => {
        ((interiorCtx.fillStyle = H), interiorCtx.fillRect(r, m, $, j));
      };
      (a(0, 0, INTERIOR_W * TILE, INTERIOR_H * TILE, "#4a2c16"), a(TILE, 2 * TILE, 8 * TILE, 5 * TILE, "#c58c52"));
      for (let r = 2 * TILE; r < 7 * TILE; r += 4) {
        a(TILE, r + 3, 8 * TILE, 1, "#a06a38");
        for (let m = TILE + ((r / 4) % 3) * 9; m < 9 * TILE; m += 26) a(m, r, 1, 3, "#a87240");
      }
      a(TILE, 0, 8 * TILE, 2 * TILE, "#f2deb2");
      for (let r = TILE + 2; r < 9 * TILE; r += 6) a(r, 0, 2, 2 * TILE, "#e6cc98");
      (a(TILE, 0, 8 * TILE, 3, "#6b4224"),
        a(TILE, 2 * TILE - 7, 8 * TILE, 7, "#a06a38"),
        a(TILE, 2 * TILE - 7, 8 * TILE, 1, "#c48a52"),
        a(TILE, 2 * TILE, 8 * TILE, 2, "#00000030"),
        a(0, 0, TILE, INTERIOR_H * TILE, "#4a2c16"),
        a(9 * TILE, 0, TILE, INTERIOR_H * TILE, "#4a2c16"),
        a(TILE - 1, 0, 1, 7 * TILE, "#6b4224"),
        a(9 * TILE, 0, 1, 7 * TILE, "#6b4224"),
        a(0, 7 * TILE, INTERIOR_W * TILE, TILE, "#4a2c16"),
        a(TILE, 7 * TILE, 8 * TILE, 1, "#6b4224"),
        a(4 * TILE, 7 * TILE, TILE, TILE, "#2a1a0c"),
        a(4 * TILE + 1, 6 * TILE + 10, TILE - 2, 6, "#7a8a3a"),
        a(4 * TILE + 2, 6 * TILE + 11, TILE - 4, 4, "#8a9a4a"));
      for (const r of [1, 6])
        (a(r * TILE + 1, 4, 14, 14, "#6b4224"),
          a(r * TILE + 3, 6, 10, 10, "#9fd8f2"),
          a(r * TILE + 7, 6, 2, 10, "#6b4224"),
          a(r * TILE + 3, 10, 10, 2, "#6b4224"),
          a(r * TILE, 18, 16, 3, "#8a5a32"));
      (a(4 * TILE + 3, 5, 10, 13, "#fffaf0"), a(4 * TILE + 3, 5, 10, 3, "#d8453a"));
      for (let r = 0; r < 3; r++) a(4 * TILE + 4, 10 + r * 3, 8, 1, "#c8b8a0");
      (a(4 * TILE - 4, 5 * TILE - 2, 2 * TILE + 8, 2 * TILE + 2, "#b8443a"),
        a(4 * TILE - 2, 5 * TILE, 2 * TILE + 4, 2 * TILE - 2, "#d4604a"));
      for (let r = 0; r < 4; r++) a(4 * TILE + 2 + r * 7, 5 * TILE + 6, 3, 3, "#f2c060");
      (a(4 * TILE - 2, 5 * TILE, 2 * TILE + 4, 1, "#f2c060"),
        a(4 * TILE - 2, 7 * TILE - 3, 2 * TILE + 4, 1, "#f2c060"));
      const o = spriteLib.outline(
        spriteLib.paint(30, 30, (r) => {
          (r(0, 0, 30, 30, "#8a5a32"),
            r(0, 0, 30, 4, "#6b4224"),
            r(2, 4, 26, 8, "#fffaf0"),
            r(3, 5, 24, 1, "#ffffff"),
            r(2, 12, 26, 16, "#d8453a"));
          for (let m = 12; m < 28; m += 4)
            for (let $ = 2 + (m % 8 ? 0 : 4); $ < 28; $ += 8) r($, m, 4, 4, "#f2deb2");
          r(2, 12, 26, 1, "#a32e26");
        }),
      );
      interiorCtx.drawImage(o, TILE, 2 * TILE + 1);
      const n = spriteLib.outline(
        spriteLib.paint(14, 15, (r) => {
          (r(0, 3, 14, 12, "#8a5a32"),
            r(1, 4, 9, 8, "#3a3a42"),
            r(11, 5, 2, 2, "#ffd25a"),
            r(11, 9, 2, 2, "#c8b8a0"),
            r(1, 13, 12, 1, "#6b4224"),
            r(4, 0, 1, 3, "#55575d"),
            r(9, 0, 1, 3, "#55575d"));
        }),
      );
      interiorCtx.drawImage(n, 7 * TILE, 2 * TILE - 2);
      const t = spriteLib.outline(
        spriteLib.paint(14, 20, (r) => {
          (r(0, 0, 14, 20, "#6b4224"), r(1, 1, 12, 18, "#4a2c16"));
          for (const m of [1, 7, 13])
            (r(1, m + 5, 12, 1, "#8a5a32"),
              ["#d8453a", "#3c66b8", "#4caf3c", "#f3cc3a", "#8a4fa0", "#ef8a2a"].forEach(($, j) =>
                r(2 + j * 2, m + (j % 2), 2, 5 - (j % 2), $),
              ));
        }),
      );
      interiorCtx.drawImage(t, 8 * TILE, 2 * TILE - 8);
      const s = spriteLib.outline(
        spriteLib.paint(30, 16, (r) => {
          (r(0, 2, 30, 6, "#a06a38"),
            r(0, 2, 30, 1, "#c48a52"),
            r(2, 8, 3, 8, "#6b4224"),
            r(25, 8, 3, 8, "#6b4224"),
            r(6, 0, 4, 3, "#4f93d6"),
            r(7, -1, 1, 1, "#ff8ab8"),
            r(22, -2, 5, 4, "#ffe7a0"),
            r(24, 2, 1, 1, "#6b4224"));
        }),
      );
      interiorCtx.drawImage(s, 4 * TILE - 1, 4 * TILE - 2);
    };

export const drawShadow = function (a, o, n) {
      ((gameCtx.fillStyle = "rgba(26,20,48,.26)"),
        gameCtx.fillRect(Math.round(a - n / 2) + 1, Math.round(o) - 1, n - 2, 1),
        gameCtx.fillRect(Math.round(a - n / 2), Math.round(o), n, 2),
        gameCtx.fillRect(Math.round(a - n / 2) + 1, Math.round(o) + 2, n - 2, 1));
    };

export const isCharacterBehind = function (a, o, n, t, s) {
      const r = (m, $) => m > a && m < a + n && $ - 10 > o && $ < s;
      if (r(STATE.player.x, STATE.player.y) || (STATE.game.dog && STATE.game.scene === "farm" && r(STATE.game.dog.x, STATE.game.dog.y))) return !0;
      for (const m of STATE.npcs) if (m.vis && m.scene === STATE.game.scene && r(m.x, m.y)) return !0;
      return !1;
    };

export const drawSprite = function (a, o, n) {
      a.hd ? gameCtx.drawImage(a, Math.round(o), Math.round(n), a.width / a.hd, a.height / a.hd) : gameCtx.drawImage(a, Math.round(o), Math.round(n));
    };

export const drawSkewed = function (a, o, n, t, s) {
      if (Math.abs(s) < 0.015) return drawSprite(a, o, n);
      (gameCtx.save(),
        gameCtx.transform(1, 0, s, 1, -s * t, 0),
        gameCtx.drawImage(a, Math.round(o), Math.round(n)),
        gameCtx.restore());
    };

export const windSway = function (a) {
      return (
        (STATE.game.weather === "lluvia" ? 0.9 : 0.5) +
        0.3 * Math.sin(a * 0.37) +
        0.22 * Math.sin(a * 1.13 + 1)
      );
    };

export const playerBrushOffset = function (a, o) {
      if (STATE.onTitle || isIndoors()) return 0;
      const n = a - STATE.player.x,
        t = o - STATE.player.y;
      return Math.abs(n) < 11 && Math.abs(t) < 9
        ? (n > 0 ? -0.28 : 0.28) * (1 - Math.abs(n) / 11)
        : 0;
    };

export const getShadowSkew = function () {
      if (isIndoors() || STATE.game.scene === "mine" || STATE.game.weather !== "sol") return null;
      const a = STATE.game.min / 60;
      if (a < 6.4 || a > 18.6) return null;
      const o = (a - 12.4) / 6.2;
      return {
        kx: -o * 1.15,
        sy: -(0.36 + Math.abs(o) * 0.6),
        a: Math.min(1, (1 - Math.abs(o)) * 3.2) * (STATE.game.season === 3 ? 0.2 : 0.3),
      };
    };
