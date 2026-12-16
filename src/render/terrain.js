// Dibujo del terreno: pasto, agua, puente.
// Extraído de game.js; los nombres internos siguen minificados.
import { spriteLib } from './sprites.js';
import { STATE } from '../core/store.js';
import { TILE } from '../core/constants.js';
import { hash3 } from '../core/helpers.js';
import { GRASS_COLORS } from '../core/palette.js';
import { buildPalette, valueNoise, shoreDistance, terrainTypeAt, smoothTerrainTypeAt } from '../systems/mine-and-fishing.js';

export const terrainTileColor = function (a, o) {
      const n = smoothTerrainTypeAt(a, o),
        t = hash3(a, o, 7),
        s = STATE.palette;
      if (n === 0) {
        const $ = shoreDistance(a, o);
        if ($ < 4) {
          const N = $ === 1 ? 1 : $ === 2 ? 2 : t > 0.5 ? 3 : -1;
          if (N >= 0) return s.sand[t > 0.9 ? Math.min(4, N + 1) : N];
        }
        const j = valueNoise(a / 30, o / 30, 3) * 0.55 + valueNoise(a / 7, o / 7, 4) * 0.45;
        let H = j < 0.38 ? 1 : j < 0.6 ? 2 : 3;
        (t > 0.93 ? (H = Math.min(4, H + 1)) : t < 0.06 && (H = Math.max(0, H - 1)),
          (a * 3 + o * 7) % 13 === 0 && hash3(a >> 1, o >> 2, 9) > 0.55 && (H = Math.max(0, H - 1)));
        const L = smoothTerrainTypeAt(a, o + 1);
        return ((L === 1 || L === 2 || L === 3) && (H = Math.min(4, H + 1)), s.g[H]);
      }
      if (n === 1) {
        const $ = valueNoise(a / 5, o / 5, 5);
        let j = $ < 0.3 ? 1 : $ > 0.72 ? 3 : 2;
        const H = o % TILE;
        return (
          (H === 5 || H === 11) && hash3(a >> 2, o, 3) > 0.25
            ? (j = 1)
            : (H === 6 || H === 12) && hash3(a >> 2, o, 3) > 0.4 && (j = 3),
          t > 0.975 ? (j = 4) : t < 0.02 && (j = 0),
          smoothTerrainTypeAt(a, o - 1) !== 1 ? (j = 0) : smoothTerrainTypeAt(a, o - 2) !== 1 && (j = Math.max(0, j - 1)),
          smoothTerrainTypeAt(a, o + 1) !== 1 && (j = Math.min(4, j + 1)),
          s.p[j]
        );
      }
      if (n === 2 || n === 3) {
        const $ = n === 3 ? s.sw : s.sd,
          j = o % 4;
        let H = [3, 2, 1, 0][j];
        t > 0.9 ? (H = Math.min(4, H + 1)) : t < 0.08 && (H = Math.max(0, H - 1));
        const L = smoothTerrainTypeAt(a, o - 1);
        if (L !== 2 && L !== 3) H = 0;
        else {
          const N = smoothTerrainTypeAt(a, o + 1);
          if (N !== 2 && N !== 3) H = 4;
          else {
            const ea = smoothTerrainTypeAt(a - 1, o);
            if (ea !== 2 && ea !== 3) H = 3;
            else {
              const ua = smoothTerrainTypeAt(a + 1, o);
              ua !== 2 && ua !== 3 && (H = 1);
            }
          }
        }
        return (n === 3 && t > 0.985 && (H = 4), $[H]);
      }
      if (n === 4) return [40, 110, 190];
      if (n === 7) {
        const $ = valueNoise(a / 5, o / 5, 12);
        let j = $ < 0.35 ? 0 : $ < 0.7 ? 1 : 2;
        return (
          t > 0.96 && (j = 3),
          (terrainTypeAt(a, o - 1) === 8 || terrainTypeAt(a, o - 2) === 8) && (j = 0),
          [
            [52, 44, 50],
            [66, 56, 62],
            [80, 70, 74],
            [104, 92, 96],
          ][j]
        );
      }
      if (n === 8) {
        const $ = valueNoise(a / 4, o / 4, 13),
          j = terrainTypeAt(a, o + 1) !== 8,
          H = terrainTypeAt(a, o + 2) !== 8;
        let L = $ < 0.4 ? 0 : 1;
        return (
          H && (L = 2),
          j && (L = 3),
          [
            [30, 24, 30],
            [40, 32, 40],
            [74, 66, 72],
            [96, 88, 92],
          ][L]
        );
      }
      if (n === 9) {
        const $ = valueNoise(a / 6, o / 6, 14);
        let j = $ < 0.35 ? 1 : $ < 0.7 ? 2 : 3;
        return (
          t > 0.97 ? (j = 4) : t < 0.03 && (j = 0),
          (terrainTypeAt(a, o + 1) === 4 || terrainTypeAt(a, o + 2) === 4) && (j = 1),
          (s.s === 3
            ? [
                [150, 156, 166],
                [196, 200, 206],
                [214, 218, 224],
                [228, 232, 236],
                [244, 246, 248],
              ]
            : [
                [176, 150, 104],
                [214, 190, 140],
                [232, 210, 160],
                [242, 224, 180],
                [252, 240, 210],
              ])[j]
        );
      }
      if (n === 6) {
        const $ = Math.floor(o / 6),
          j = ($ % 2) * 4,
          H = (a + j) % 8,
          L = o % 6,
          N = hash3(Math.floor((a + j) / 8), $, 33),
          ea =
            s.s === 3
              ? [
                  [150, 156, 166],
                  [182, 188, 198],
                  [206, 212, 222],
                  [230, 234, 240],
                ]
              : [
                  [120, 112, 104],
                  [168, 158, 146],
                  [194, 184, 170],
                  [218, 208, 192],
                ];
        for (const [X, wa] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
          [2, 0],
          [-2, 0],
          [0, 2],
          [0, -2],
        ])
          if (terrainTypeAt(a + X, o + wa) === 4) return ea[3];
        if (H === 7 || L === 5) return ea[0];
        let ua = N < 0.3 ? 1 : N < 0.8 ? 2 : 3;
        return (
          (H === 0 || L === 0) && (ua = Math.min(3, ua + 1)),
          (H === 6 || L === 4) && (ua = Math.max(1, ua - 1)),
          t > 0.97 && (ua = 1),
          ea[ua]
        );
      }
      const r = valueNoise(a / 6, o / 6, 8);
      let m = r < 0.4 ? 0 : r < 0.7 ? 1 : 2;
      return (t > 0.95 && (m = 3), s.f[m]);
    };

export const renderTerrainTile = function (a, o) {
      const n = STATE.map[o][a],
        t = a * TILE,
        s = o * TILE,
        r = STATE.game.season,
        m = ($, j, H, L, N) => {
          ((STATE.terrainCtx.fillStyle = N), STATE.terrainCtx.fillRect(t + $, s + j, H, L));
        };
      if (n.k === "grass" && r < 3) {
        if (hash3(a, o, 51) > 0.82) {
          const $ = 3 + ((hash3(a, o, 52) * 9) | 0),
            j = 3 + ((hash3(a, o, 53) * 9) | 0),
            H = ["#ffffff", "#ffe066", "#ff9ac0", "#b8a0ff"][(hash3(a, o, 54) * 4) | 0];
          for (const [L, N] of [
            [0, 0],
            [3, 2],
            [-2, 3],
          ])
            hash3(a + L, o + N, 55) < 0.3 ||
              (m($ + L, j + N, 1, 1, H),
              m($ + L - 1, j + N + 1, 3, 1, H),
              m($ + L, j + N + 2, 1, 1, H),
              m($ + L, j + N + 1, 1, 1, "#f3a43a"),
              m($ + L, j + N + 3, 1, 1, "#2f6a2c"));
        }
        if (hash3(a, o, 56) > 0.86) {
          const $ = 2 + ((hash3(a, o, 57) * 10) | 0),
            j = 2 + ((hash3(a, o, 58) * 10) | 0);
          (m($, j, 2, 2, "#3c7f34"),
            m($ + 2, j + 1, 2, 2, "#3c7f34"),
            m($ + 1, j + 2, 2, 2, "#468e3a"),
            m($, j, 1, 1, "#72bd54"));
        }
        if (r === 2 && hash3(a, o, 59) > 0.6)
          for (let $ = 0; $ < 3; $++)
            m(
              (hash3(a, $, 60) * 14) | 0,
              (hash3($, o, 61) * 14) | 0,
              2,
              1,
              ["#c8501e", "#e8892e", "#a8401a"][$],
            );
      }
      if (n.k === "path" && hash3(a, o, 62) > 0.55) {
        const $ = 2 + ((hash3(a, o, 63) * 11) | 0),
          j = 2 + ((hash3(a, o, 64) * 10) | 0);
        (m($, j, 3, 2, "#b4aca0"), m($, j, 2, 1, "#e0dad0"), m($, j + 2, 3, 1, "#7e5e3a"));
      }
      if (n.k === "grass" && hash3(a, o, 80) > 0.5) {
        const wat = (dx, dy) => {
          const q = STATE.map[o + dy] && STATE.map[o + dy][a + dx];
          return q && q.k === "water";
        };
        if (wat(0, 1) || wat(1, 0) || wat(-1, 0) || wat(0, -1))
          for (let i = 0; i < 3; i++) {
            const x0 = 2 + ((hash3(a, i, 81) * 11) | 0),
              hh = 5 + ((hash3(i, o, 82) * 5) | 0);
            (m(x0, TILE - hh, 1, hh, r === 3 ? "#b8a888" : r === 2 ? "#a88a4a" : "#4f8a3a"), m(x0 - 1, TILE - hh - 1, 3, 2, r === 3 ? "#8a7a5a" : "#7a4a24"));
          }
      }
      if (n.k === "path") {
        const g = GRASS_COLORS[r],
          nb = (dx, dy) => (STATE.map[o + dy] && STATE.map[o + dy][a + dx] ? STATE.map[o + dy][a + dx].k : "path"),
          soft = (k) => k === "grass" || k === "flower" || k === "weed" || k === "bush" || k === "rock" || k === "stump" || k === "branch",
          rag = (i, sd) => 1 + (hash3(a * 16 + i, o * 16 + sd, 70) > 0.55 ? 1 : 0);
        for (let i = 0; i < TILE; i++) {
          if (soft(nb(0, -1))) m(i, 0, 1, rag(i, 1), g[1]);
          if (soft(nb(0, 1))) m(i, TILE - rag(i, 2), 1, rag(i, 2), g[1]);
          if (soft(nb(-1, 0))) m(0, i, rag(i, 3), 1, g[1]);
          if (soft(nb(1, 0))) m(TILE - rag(i, 4), i, rag(i, 4), 1, g[1]);
        }
        if (hash3(a, o, 71) > 0.7) m(2 + ((hash3(a, o, 72) * 11) | 0), 2 + ((hash3(a, o, 73) * 11) | 0), 1, 1, g[3]);
      }
      if (n.k === "grass" && r < 3 && hash3(a, o, 74) > 0.5) {
        const $ = (hash3(a, o, 75) * 8) | 0,
          j = (hash3(a, o, 76) * 8) | 0;
        for (let i = 0; i < 6; i++) m($ + ((hash3(a, i, 77) * 7) | 0), j + ((hash3(i, o, 78) * 7) | 0), 2, 1, GRASS_COLORS[r][hash3(a + i, o, 79) > 0.5 ? 1 : 3]);
      }
      if (n.k === "tree")
        for (let $ = 0; $ < 3; $++)
          m(
            (hash3(a, $, 65) * 14) | 0,
            (hash3($, o, 66) * 14) | 0,
            2,
            1,
            r === 3 ? "#e8eef4" : r === 2 ? "#c8601e" : "#4a7a3a",
          );
    };

export const renderTerrainRegion = function (a, o, n, t) {
      ((a = Math.max(0, a)), (o = Math.max(0, o)), (n = Math.min(STATE.mapW, n)), (t = Math.min(STATE.mapH, t)));
      const s = (n - a) * TILE,
        r = (t - o) * TILE;
      if (s <= 0 || r <= 0) return;
      const m = STATE.terrainCtx.createImageData(s, r),
        $ = m.data;
      for (let j = 0; j < r; j++)
        for (let H = 0; H < s; H++) {
          const L = terrainTileColor(a * TILE + H, o * TILE + j),
            N = (j * s + H) * 4;
          (($[N] = L[0]), ($[N + 1] = L[1]), ($[N + 2] = L[2]), ($[N + 3] = 255));
        }
      STATE.terrainCtx.putImageData(m, a * TILE, o * TILE);
      for (let j = o; j < t; j++) for (let H = a; H < n; H++) renderTerrainTile(H, j);
    };

export const refreshTerrainAround = function (a, o) {
      STATE.palette && (renderTerrainRegion(a - 1, o - 1, a + 2, o + 2), rebuildGrassBlades());
    };

export const computeWaterBounds = function () {
      let a = 1e9,
        o = 1e9,
        n = -1,
        t = -1;
      for (let N = 0; N < STATE.mapH; N++)
        for (let ea = 0; ea < STATE.mapW; ea++)
          (STATE.map[N][ea].k === "water" || STATE.map[N][ea].k === "bridge") &&
            ((a = Math.min(a, ea)),
            (o = Math.min(o, N)),
            (n = Math.max(n, ea)),
            (t = Math.max(t, N)));
      if (n < 0) {
        STATE.water = null;
        return;
      }
      ((a = (a - 1) * TILE), (o = (o - 1) * TILE), (n = (n + 2) * TILE), (t = (t + 2) * TILE));
      const s = n - a,
        r = t - o,
        m = new Float32Array(s * r),
        $ = [];
      // Solo se evalúan los píxeles de casillas de agua o vecinas (el desplazamiento del ruido es < 1 casilla).
      const isWater = (tx, ty) => {
        const k = STATE.map[ty] && STATE.map[ty][tx] && STATE.map[ty][tx].k;
        return k === "water" || k === "bridge";
      };
      for (let ty = 0; ty < STATE.mapH; ty++)
        for (let tx = 0; tx < STATE.mapW; tx++) {
          let near = false;
          for (let dy = -1; dy <= 1 && !near; dy++) for (let dx = -1; dx <= 1; dx++) if (isWater(tx + dx, ty + dy)) { near = true; break; }
          if (!near) continue;
          for (let py = 0; py < TILE; py++)
            for (let px = 0; px < TILE; px++) {
              const ex = tx * TILE + px - a, ey = ty * TILE + py - o;
              if (ex < 0 || ey < 0 || ex >= s || ey >= r) continue;
              smoothTerrainTypeAt(a + ex, o + ey) === 4 && (m[ey * s + ex] = 99);
            }
        }
      for (let N = 0; N < r; N++)
        for (let ea = 0; ea < s; ea++) {
          const ua = N * s + ea;
          if (!m[ua]) continue;
          let X = m[ua];
          (ea && (X = Math.min(X, m[ua - 1] + 1)),
            N && (X = Math.min(X, m[ua - s] + 1)),
            ea && N && (X = Math.min(X, m[ua - s - 1] + 1.4)),
            N && ea < s - 1 && (X = Math.min(X, m[ua - s + 1] + 1.4)),
            (m[ua] = X));
        }
      for (let N = r - 1; N >= 0; N--)
        for (let ea = s - 1; ea >= 0; ea--) {
          const ua = N * s + ea;
          if (!m[ua]) continue;
          let X = m[ua];
          (ea < s - 1 && (X = Math.min(X, m[ua + 1] + 1)),
            N < r - 1 && (X = Math.min(X, m[ua + s] + 1)),
            ea < s - 1 && N < r - 1 && (X = Math.min(X, m[ua + s + 1] + 1.4)),
            N < r - 1 && ea && (X = Math.min(X, m[ua + s - 1] + 1.4)),
            (m[ua] = X));
        }
      for (let N = 0; N < r; N++)
        for (let ea = 0; ea < s; ea++) {
          const ua = N * s + ea;
          m[ua] && $.push(ea, N, m[ua]);
        }
      const j = spriteLib.cnv(s, r),
        H = j.getContext("2d"),
        L = [];
      for (let N = 0; N < $.length; N += 3)
        $[N + 2] > 4 &&
          !(STATE.map[Math.floor((o + $[N + 1]) / TILE)][Math.floor((a + $[N]) / TILE)] || {}).hot &&
          hash3($[N] >> 3, $[N + 1] >> 3, 70) > 0.9 &&
          L.length < 5 &&
          !L.some((ea) => Math.abs(ea.x - $[N]) < 12 && Math.abs(ea.y - $[N + 1]) < 10) &&
          L.push({ x: $[N], y: $[N + 1], f: L.length % 2 === 0 });
      STATE.water = {
        x0: a,
        y0: o,
        x1: n,
        y1: t,
        w: s,
        h: r,
        px: $,
        c: j,
        wctx: H,
        img: H.createImageData(s, r),
        pads: L,
        rip: [],
      };
    };

export const rebuildGrassBlades = function () {
      if (((STATE.grassBlades = []), (STATE.puddles = []), !!spriteLib.blades[STATE.game.season]))
        for (let a = 1; a < STATE.mapH - 1; a++)
          for (let o = 1; o < STATE.mapW - 1; o++) {
            const n = STATE.map[a][o].k;
            if (
              (n === "path" &&
                hash3(o, a, 80) > 0.72 &&
                STATE.puddles.push({
                  x: o * TILE + 3 + ((hash3(o, a, 81) * 6) | 0),
                  y: a * TILE + 5 + ((hash3(o, a, 82) * 5) | 0),
                  w: 6 + ((hash3(o, a, 83) * 5) | 0),
                }),
              n === "grass")
            ) {
              for (let t = 0; t < 3; t++)
                if (hash3(o, a, 40 + t) > 0.42) {
                  const s = o * TILE + ((hash3(o, a, 43 + t) * 11) | 0),
                    r = a * TILE + 3 + ((hash3(o, a, 46 + t) * 11) | 0);
                  smoothTerrainTypeAt(s + 3, r + 6) === 0 && STATE.grassBlades.push({ x: s, y: r, v: (hash3(o, a, 49 + t) * 3) | 0 });
                }
            }
          }
    };

export const rebuildTerrain = function () {
      (buildPalette(), computeWaterBounds(), STATE.terrainDone.clear(), STATE.terrainCtx.clearRect(0, 0, STATE.terrainCanvas.width, STATE.terrainCanvas.height), (STATE.terrainSeason = STATE.game.season), rebuildGrassBlades());
    };
