// Mina, escaleras, pesca y movimiento.
// Extraído de game.js; los nombres internos siguen minificados.
import { Q } from '../audio/audio.js';
import { STATE } from '../core/store.js';
import { $t } from '../core/loop-and-input.js';
import { Ce, Ea, En, Ie, Te, Vt, br, gr, kr, pe, pr, rr, u, vr, xe, xr, yr, zo } from '../core/state.js';
import { hs, xs } from './farm.js';
import { cs, fs } from './livestock.js';
import { Ds } from './tools.js';
import { Ps, no, so } from '../ui/building-menus.js';
import { G, Z, ta } from '../ui/dialogs.js';
import { A, K, _ } from '../world/doors-and-sleep.js';
import { Ls, gt, qs, ws } from '../world/scenes.js';

export const vn = function () {
      if (STATE.Wa || STATE.Oa) return;
      let a = STATE.e.tool;
      do a = (a - 1 + pe.length) % pe.length;
      while (!STATE.e.own.includes(pe[a].id));
      ((STATE.e.tool = a), Q.sfx("blip"), $t());
    };

export const xt = function () {
      if (STATE.Wa || STATE.Oa) return;
      if (STATE.C.hold) {
        hs();
        return;
      }
      let a = STATE.e.tool;
      do a = (a + 1) % pe.length;
      while (!STATE.e.own.includes(pe[a].id));
      ((STATE.e.tool = a), Q.sfx("blip"), $t());
    };

export const Yo = function (a, o) {
      return En[Z(Math.floor(a / u), Math.floor(o / u)).k];
    };

export const $o = function (a, o) {
      return !Yo(a - 5, o - 2) && !Yo(a + 5, o - 2) && !Yo(a - 5, o + 5) && !Yo(a + 5, o + 5);
    };

export const Os = function (a) {
      if (STATE.Xa)
        ((STATE.Xa.t += a),
          STATE.Xa.state === "wait" && STATE.Xa.t >= STATE.Xa.bite
            ? ((STATE.Xa.state = "bite"), Q.sfx("huevo"), ta("water", STATE.Xa.x * u + 8, STATE.Xa.y * u + 8, 5))
            : STATE.Xa.state === "bite" &&
              STATE.Xa.t >= STATE.Xa.bite + 0.8 &&
              ((STATE.Xa = null),
              Q.sfx("error"),
              G("¡Se escapó! Tira apenas veas el signo de exclamación.")));
      else if (STATE.he) xs(a);
      else if (STATE.Ha)
        ((STATE.Ha.t += a),
          !STATE.Ha.done &&
            STATE.Ha.t >= STATE.Ha.dur * 0.5 &&
            ((STATE.Ha.done = !0), Ds(STATE.Ha.x, STATE.Ha.y, STATE.Ha.tool, STATE.Ha.lvl || 1)),
          STATE.Ha.t >= STATE.Ha.dur && (STATE.Ha = null));
      else {
        let o = 0,
          n = 0;
        if ((STATE.ne.left && o--, STATE.ne.right && o++, STATE.ne.up && n--, STATE.ne.down && n++, o || n)) {
          STATE.C.dir = o ? (o < 0 ? "left" : "right") : n < 0 ? "up" : "down";
          const t = 60 * a * (STATE.C.ride ? 1.9 : 1) * (STATE.e.fat >= 50 ? 0.75 : 1),
            s = Math.hypot(o, n),
            r = (o / s) * t,
            m = (n / s) * t,
            $ = STATE.C.x,
            j = STATE.C.y;
          if (
            ($o(STATE.C.x + r, STATE.C.y) && (STATE.C.x += r),
            $o(STATE.C.x, STATE.C.y + m) && (STATE.C.y += m),
            (STATE.C.walk += a * 8),
            (STATE.zt -= a),
            STATE.zt <= 0)
          ) {
            ((STATE.zt = 0.27), Q.sfx("paso"));
            const L = Z(Math.floor(STATE.C.x / u), Math.floor(STATE.C.y / u)).k;
            (L === "path" || L === "soil") && ta("dust", STATE.C.x, STATE.C.y + 5, 2);
          }
          const H = Math.abs(STATE.C.x - $) + Math.abs(STATE.C.y - j) > 0.01;
          if (STATE.e.scene === "in" && Math.floor(STATE.C.y / u) >= no(STATE.e.inside).h - 1) {
            Ps();
            return;
          }
          if (!Te() && !H && STATE.C.dir === "up") {
            const L = so();
            Z(L.x, L.y).b === "casa" && L.x === 4 && ((STATE.Xo += a), STATE.Xo > 0.2 && ((STATE.Xo = 0), _()));
          } else STATE.Xo = 0;
          if (!Te()) {
            const L = Z(Math.floor(STATE.C.x / u), Math.floor(STATE.C.y / u));
            if (L.k === "exit") {
              gt(L.to, L.tx, L.ty);
              return;
            }
            if (L.k === "ladder") {
              qs();
              return;
            }
            if (L.k === "up" && H) {
              gt("hill", 9, 5);
              return;
            }
          }
          if (zo() && Math.floor(STATE.C.y / u) >= 7) {
            K();
            return;
          }
          if (
            zo() &&
            STATE.C.dir === "down" &&
            !H &&
            Math.floor(STATE.C.x / u) === 4 &&
            Math.floor(STATE.C.y / u) === 6
          ) {
            K();
            return;
          }
        } else STATE.C.walk = 0;
      }
      for (cs(), STATE.Gt += a; STATE.Gt >= 1.2;)
        if (
          ((STATE.Gt -= 1.2),
          (STATE.e.min += 5),
          STATE.e.min % 60 === 0 && STATE.e.min >= 1200 && (STATE.e.fat = Math.min(100, STATE.e.fat + 3)),
          STATE.e.min === 1320 && G("Ya es tarde. Ve a dormir pronto."),
          STATE.e.min >= 1560)
        ) {
          A("tarde");
          return;
        }
    };

export const Hs = function (a) {
      if ((STATE.se.update(a), Ls(a), STATE.se.out()))
        for (const t of STATE.e.animals) {
          ((t.t -= a),
            t.t <= 0 &&
              ((t.t = 2 + Math.random() * 4),
              (t.tx = (Math.random() * 2 - 1) * 24),
              (t.ty = (Math.random() * 2 - 1) * 14)));
          const s = Math.sign(t.tx) * Math.min(Math.abs(t.tx), 8 * a),
            r = Math.sign(t.ty) * Math.min(Math.abs(t.ty), 8 * a);
          ((t.tx -= s),
            (t.ty -= r),
            s && (t.face = s < 0 ? "left" : "right"),
            (t.walk = (t.walk || 0) + (s || r ? a * 4 : 0)));
          const m = t.x + s,
            $ = t.y + r;
          m > 19.6 * u &&
            m < 24.5 * u &&
            $ > 10.8 * u &&
            $ < 18.4 * u &&
            !(m > 22.2 * u && m < 24.2 * u && $ > 10.4 * u && $ < 12.2 * u) &&
            ((t.x = m), (t.y = $));
        }
      (fs(a), ws(a));
      for (const t of STATE.Eo)
        ((t.life += a),
          (t.vy += t.g * a),
          (t.x += t.vx * a),
          (t.y += t.vy * a),
          t.g > 50 && t.y > t.floor && ((t.y = t.floor), (t.vy *= -0.3), (t.vx *= 0.5)));
      STATE.Eo = STATE.Eo.filter((t) => t.life < t.max);
      for (const t of STATE.To) t.t += a;
      ((STATE.To = STATE.To.filter((t) => t.t < 1.4)), STATE.mo > 0 && (STATE.mo -= a));
      const o = STATE.e.min < 18 * 60,
        n = STATE.e.season < 2;
      if (!STATE.po.length)
        for (let t = 0; t < 16; t++)
          STATE.po.push({
            x: Math.random() * xe * u,
            y: 40 + Math.random() * (Ce * u - 60),
            p: Math.random() * 9,
            c: ["#ffffff", "#ffd25a", "#ff9ac0", "#9ac8ff"][t % 4],
          });
      for (const t of STATE.po)
        ((t.p += a),
          (t.x += Math.cos(t.p * 0.7) * 14 * a + 4 * a),
          (t.y += Math.sin(t.p * 1.3) * 10 * a),
          t.x > xe * u && (t.x = 0));
      if (!STATE.Go.length)
        for (let t = 0; t < 3; t++)
          STATE.Go.push({
            x: Math.random() * xe * u,
            y: Math.random() * Ce * u,
            r: 40 + Math.random() * 30,
          });
      for (const t of STATE.Go)
        ((t.x += 5 * a), t.x - t.r > xe * u && ((t.x = -t.r), (t.y = Math.random() * Ce * u)));
      (Q.setNight(STATE.e.min >= 1140 || STATE.e.min < 360),
        Q.music(STATE.Oa ? "primavera" : Te() || STATE.e.scene === "mine" ? "casa" : rr[STATE.e.season]),
        Q.ambient(a, {
          rain: STATE.e.weather === "lluvia" && STATE.e.scene !== "mine",
          indoor: Te() || STATE.e.scene === "mine",
          birds: o && STATE.e.min < 900 && n && STATE.e.weather === "sol",
          crickets: !o && STATE.e.season < 3,
        }));
    };

export const Bs = function () {
      const a = STATE.e.season;
      STATE.Ut = {
        g: br[a].map(Ie),
        p: pr[a].map(Ie),
        sd: gr.map(Ie),
        sw: yr.map(Ie),
        f: Vt[a].map(Ie),
        sand: (a === 3 ? kr : vr).map(Ie),
        s: a,
      };
    };

export const De = function (a, o, n) {
      const t = Math.floor(a),
        s = Math.floor(o),
        r = a - t,
        m = o - s,
        $ = r * r * (3 - 2 * r),
        j = m * m * (3 - 2 * m),
        H = Ea(t, s, n),
        L = Ea(t + 1, s, n),
        N = Ea(t, s + 1, n),
        ea = Ea(t + 1, s + 1, n);
      return H + (L - H) * $ + (N - H) * j + (H - L - N + ea) * $ * j;
    };

export const Se = function (a, o) {
      const n = Math.floor(a / u),
        t = Math.floor(o / u);
      if (n < 0 || t < 0 || n >= STATE.de || t >= STATE.re) return STATE.e.scene === "mine" ? 8 : 5;
      const s = STATE.Ya[t][n];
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

export const ge = function (a, o) {
      const n = Se(a, o),
        t = (De(a / 6, o / 6, 11) - 0.5) * 6,
        s = (De(a / 6, o / 6, 23) - 0.5) * 6,
        r = Se(a + t, o + s);
      return n === 2 || n === 3 || r === 2 || r === 3 || n === 6 || r === 6
        ? Se(a + t * 0.22, o + s * 0.22)
        : r;
    };

export const Is = function (a, o) {
      const n = a / u,
        t = o / u;
      if (!STATE.ka || n < STATE.ka.x0 / u - 1 || n > STATE.ka.x1 / u + 1 || t < STATE.ka.y0 / u - 1 || t > STATE.ka.y1 / u + 1)
        return 9;
      let s = 9;
      for (const [r, m, $] of xr) $ < s && ge(a + r, o + m) === 4 && (s = $);
      return s;
    };
