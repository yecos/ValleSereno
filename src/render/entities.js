// Dibujo de herramientas, jugador, caballo y lirios.
// Extraído de game.js; los nombres internos siguen minificados.
import { st } from './color.js';
import { V } from './sprites.js';
import { STATE } from '../core/store.js';
import { $a, Ea, He, Ia, Ie, Ro, Te, je, lr, q, qe, u, we } from '../core/state.js';
import { Ga, oe, xn } from './atmosphere.js';
import { Mn } from './lighting.js';
import { ut } from '../systems/farm.js';
import { Se, ge } from '../systems/mine-and-fishing.js';

export const St = function (a) {
      const o = STATE.C.walk ? Math.floor(STATE.C.walk) % 4 : 0,
        n = lr[STATE.C.dir][o],
        t = STATE.C.x - 9,
        s = STATE.C.y + 8 - n.height,
        r = performance.now(),
        m = STATE.Ha && STATE.Ha.t > STATE.Ha.dur * 0.5 ? 1 : 0;
      a.push({
        y: STATE.C.y + 5,
        sh: [n, t, s + m, STATE.C.y + 7],
        f: () => {
          oe(STATE.C.x, STATE.C.y + 6, STATE.C.ride ? 20 : 10);
          let $ = null;
          if (STATE.Ha) {
            const j = STATE.Ha.t / STATE.Ha.dur,
              H = V.TOOLART[STATE.Ha.tool],
              [L, N] = Ro[STATE.C.dir],
              ea = j < 0.5,
              ua = STATE.C.dir === "left" ? -1 : 1;
            let X, wa, Ta;
            (STATE.C.dir === "down"
              ? ((X = ea ? STATE.C.x + 6 : STATE.C.x + 2),
                (wa = ea ? STATE.C.y - 20 : STATE.C.y + 6),
                (Ta = ea ? -1.2 : 0.6))
              : STATE.C.dir === "up"
                ? ((X = ea ? STATE.C.x + 4 : STATE.C.x + 2), (wa = STATE.C.y - 22), (Ta = ea ? -0.4 : -2.4))
                : ((X = ea ? STATE.C.x - ua * 6 : STATE.C.x + ua * 12),
                  (wa = ea ? STATE.C.y - 20 : STATE.C.y),
                  (Ta = (ea ? -1.1 : 0.9) * ua)),
              STATE.Ha.tool === "regadera" &&
                ((X = STATE.C.x + L * 11), (wa = STATE.C.y + N * 6 - 4), (Ta = ea ? 0 : 0.5 * (L || 1))),
              (STATE.Ha.tool === "semillas" || STATE.Ha.tool === "mano") &&
                ((X = STATE.C.x + L * 10), (wa = STATE.C.y + N * 6 - 4), (Ta = 0)),
              ($ = () => {
                (q.save(),
                  q.translate(Math.round(X), Math.round(wa)),
                  q.rotate(Ta),
                  STATE.C.dir === "left" && q.scale(-1, 1),
                  q.drawImage(H, -Math.round(H.width / 2), -Math.round(H.height / 2)),
                  q.restore());
              }),
              STATE.C.dir === "up" && $());
          }
          if (STATE.C.ride) {
            const j =
              V.horse[
                STATE.C.dir === "left" ? "left" : STATE.C.dir === "right" ? "right" : STATE.e.horse.face || "right"
              ][STATE.C.walk ? Math.floor(STATE.C.walk) % 2 : 0];
            ((STATE.C.dir === "left" || STATE.C.dir === "right") && (STATE.e.horse.face = STATE.C.dir),
              Ga(j, STATE.C.x - 13, STATE.C.y - 17));
          }
          if ((Ga(n, t, s + m - (STATE.C.ride ? 10 : 0)), STATE.C.hold)) {
            const j = ut(STATE.C.hold);
            Ga(j, STATE.C.x - (j.width >> 1), s - j.height + 3 - (STATE.C.ride ? 10 : 0));
          }
          if (STATE.he && STATE.he.lvl > 1) {
            const j = 9 + STATE.he.lvl * 2,
              H = (r / 90) % 6.283;
            q.fillStyle = ["", "", "#bfe6ff", "#ffe27a", "#ff9a4a"][STATE.he.lvl];
            for (let L = 0; L < 6; L++) {
              const N = H + L * 1.047;
              q.fillRect(
                Math.round(STATE.C.x + Math.cos(N) * j),
                Math.round(STATE.C.y - 6 + Math.sin(N) * j * 0.5),
                2,
                2,
              );
            }
          }
          if (STATE.C.dir !== "up" && r % 3700 < 130) {
            const j = o % 2,
              H = Math.round(t),
              L = Math.round(s + m - (STATE.C.ride ? 10 : 0)) + 8 + j;
            ((q.fillStyle = He.farmer.skin),
              STATE.C.dir === "down"
                ? (q.fillRect(H + 7, L, 1, 2), q.fillRect(H + 11, L, 1, 2))
                : q.fillRect(H + (STATE.C.dir === "right" ? 11 : 6), L, 1, 2));
          }
          if (($ && STATE.C.dir !== "up" && $(), STATE.e.st < 25 && !Te())) {
            const j = Math.floor(r / 300) % 3;
            ((q.fillStyle = "#8fd0f5"),
              q.fillRect(Math.round(STATE.C.x + 6), Math.round(STATE.C.y - 16 + j), 1, 2));
          }
        },
      });
    };

export const Qs = function (a, o, n, t) {
      if (!STATE.ka || STATE.e.scene === "mine") return;
      const s = $a.x - 8,
        r = $a.y - 8,
        m = $a.x + Ia.width / STATE.ca + 8,
        $ = $a.y + Ia.height / STATE.ca + 8;
      if (STATE.ka.x1 < s || STATE.ka.x0 > m || STATE.ka.y1 < r || STATE.ka.y0 > $) return;
      ((qe.width !== Ia.width || qe.height !== Ia.height) &&
        ((qe.width = Ia.width), (qe.height = Ia.height)),
        je.setTransform(1, 0, 0, 1, 0, 0),
        (je.globalCompositeOperation = "source-over"),
        je.clearRect(0, 0, qe.width, qe.height),
        (je.imageSmoothingEnabled = !1));
      let j = !1;
      const H = t / 1e3;
      for (const L of a) {
        if (!L.sh) continue;
        const [N, ea, ua, X] = L.sh,
          wa = Math.round(ea),
          Ta = Math.round(ua),
          ba = Math.round(X),
          Na = N.width;
        if (ba < STATE.ka.y0 - 4 || ba > STATE.ka.y1 || wa > STATE.ka.x1 || wa + Na < STATE.ka.x0) continue;
        let qa = !1;
        for (const ja of [0.25, 0.5, 0.75]) {
          for (const Ja of [3, 9, 18])
            if (ge(wa + Na * ja, ba + Ja) === 4) {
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
          je.drawImage(N, 0, ja, Na, 1, (wa + ie) * STATE.ca - o, Ja * STATE.ca - n, Na * STATE.ca, STATE.ca);
        }
      }
      j &&
        ((je.globalCompositeOperation = "destination-in"),
        je.drawImage(STATE.ka.c, STATE.ka.x0 * STATE.ca - o, STATE.ka.y0 * STATE.ca - n, STATE.ka.w * STATE.ca, STATE.ka.h * STATE.ca),
        (je.globalCompositeOperation = "source-atop"),
        (je.fillStyle = STATE.e.season === 3 ? "rgba(200,220,240,.5)" : "rgba(30,80,150,.38)"),
        je.fillRect(0, 0, qe.width, qe.height),
        (je.globalCompositeOperation = "source-over"),
        q.setTransform(1, 0, 0, 1, 0, 0),
        (q.globalAlpha = STATE.e.season === 3 ? 0.22 : 0.42),
        q.drawImage(qe, 0, 0),
        (q.globalAlpha = 1),
        q.setTransform(STATE.ca, 0, 0, STATE.ca, -o, -n));
    };

export const Xs = function (a) {
      if (!STATE.ka) return;
      const o = a / 1e3,
        n = STATE.ka.img.data,
        t = STATE.ka.w,
        s = Ie(Mn()),
        r = STATE.e.weather === "sol",
        m = [96, 196, 214],
        $ = [50, 138, 204],
        j = [28, 86, 166],
        H = $a.x - 8,
        L = $a.y - 8,
        N = $a.x + Ia.width / STATE.ca + 8,
        ea = $a.y + Ia.height / STATE.ca + 8;
      if (STATE.ka.x1 < H || STATE.ka.x0 > N || STATE.ka.y1 < L || STATE.ka.y0 > ea) return;
      for (let X = 0; X < STATE.ka.px.length; X += 3) {
        const wa = STATE.ka.px[X],
          Ta = STATE.ka.px[X + 1],
          ba = STATE.ka.px[X + 2],
          Na = STATE.ka.x0 + wa,
          qa = STATE.ka.y0 + Ta;
        if (Na < H || Na > N || qa < L || qa > ea) continue;
        const za = Math.min(1, ba / 7);
        let ja = za < 0.5 ? we(m, $, za * 2) : we($, j, (za - 0.5) * 2);
        if (STATE.e.season === 3) {
          ((ja = we(ja, [196, 222, 240], 0.62)),
            ba < 1.7
              ? (ja = [240, 246, 252])
              : Ea(Na >> 1, qa >> 1, 77) > 0.9 && Ea(Na, qa, 78) > 0.4
                ? (ja = [150, 186, 212])
                : Ea(Na, qa, 79) > 0.97 && (ja = [255, 255, 255]));
          const ie = (Ta * t + wa) * 4;
          ((n[ie] = ja[0]), (n[ie + 1] = ja[1]), (n[ie + 2] = ja[2]), (n[ie + 3] = 255));
          continue;
        }
        if (ba < 1.7)
          ja =
            0.5 + 0.5 * Math.sin(o * 2.2 + Na * 0.3 + qa * 0.2) > 0.55
              ? [236, 248, 255]
              : we(ja, [196, 234, 250], 0.65);
        else {
          const ie =
            Math.sin(Na * 0.21 + qa * 1.3 + o * 1.8) * Math.sin(Na * 0.06 - o * 0.5 + qa * 0.27);
          (ie > 0.78
            ? (ja = we(ja, [196, 238, 255], 0.75))
            : ie < -0.82 && (ja = we(ja, [18, 66, 136], 0.45)),
            r && Ea(Na, qa, Math.floor(o * 3)) > 0.9965 && (ja = [255, 255, 255]));
        }
        (STATE.e.map[Math.floor(qa / u)] &&
          STATE.e.map[Math.floor(qa / u)][Math.floor(Na / u)] &&
          STATE.e.map[Math.floor(qa / u)][Math.floor(Na / u)].hot &&
          (ja = we(ja, [150, 210, 205], 0.45)),
          (ja = we(ja, s, 0.14)));
        const Ja = (Ta * t + wa) * 4;
        ((n[Ja] = ja[0]), (n[Ja + 1] = ja[1]), (n[Ja + 2] = ja[2]), (n[Ja + 3] = 255));
      }
      if (
        (STATE.ka.wctx.putImageData(STATE.ka.img, 0, 0),
        q.drawImage(STATE.ka.c, STATE.ka.x0, STATE.ka.y0),
        STATE.e.season < 3 && ((STATE.e.weather === "lluvia" && Math.random() < 0.5) || Math.random() < 0.008))
      ) {
        const X = STATE.ka.px,
          wa = Math.floor((Math.random() * X.length) / 3) * 3;
        X[wa + 2] > 2.5 && STATE.ka.rip.push({ x: STATE.ka.x0 + X[wa], y: STATE.ka.y0 + X[wa + 1], r: 0 });
      }
      q.fillStyle = "rgba(220,244,255,.7)";
      for (const X of STATE.ka.rip) {
        X.r += 0.12;
        const wa = Math.round(X.r);
        for (let Ta = 0; Ta < 12; Ta++) {
          const ba = Math.round(X.x + Math.cos((Ta / 12) * 6.283) * wa * 1.4),
            Na = Math.round(X.y + Math.sin((Ta / 12) * 6.283) * wa * 0.8);
          Se(ba, Na) === 4 && q.fillRect(ba, Na, 1, 1);
        }
      }
      ((STATE.ka.rip = STATE.ka.rip.filter((X) => X.r < 5)), STATE.ka.jumps || (STATE.ka.jumps = []));
      const ua = STATE.e.min / 60;
      if (STATE.e.season < 3 && ua > 6 && ua < 19 && Math.random() < 0.004 && STATE.ka.jumps.length < 2) {
        const X = STATE.ka.px,
          wa = Math.floor((Math.random() * X.length) / 3) * 3;
        X[wa + 2] > 5 &&
          STATE.ka.jumps.push({
            x: STATE.ka.x0 + X[wa],
            y: STATE.ka.y0 + X[wa + 1],
            t: 0,
            d: Math.random() < 0.5 ? -1 : 1,
          });
      }
      for (const X of STATE.ka.jumps) {
        X.t += 0.016666666666666666;
        const wa = X.t / 0.7;
        if (wa < 1) {
          const Ta = Math.round(X.x + X.d * wa * 8),
            ba = Math.round(X.y - Math.sin(wa * Math.PI) * 7);
          ((q.fillStyle = "#2a4a6a"),
            q.fillRect(Ta - 1, ba, 3, 1),
            q.fillRect(Ta - X.d * 2, ba - (wa < 0.5 ? 1 : -1), 1, 1),
            (q.fillStyle = "#cfe8f5"),
            q.fillRect(Ta + X.d, ba, 1, 1),
            (wa < 0.12 || wa > 0.88) &&
              ((q.fillStyle = "rgba(236,248,255,.9)"),
              q.fillRect(Math.round(X.x + X.d * (wa > 0.5 ? 8 : 0)) - 1, Math.round(X.y) - 1, 1, 1),
              q.fillRect(
                Math.round(X.x + X.d * (wa > 0.5 ? 8 : 0)) + 1,
                Math.round(X.y) - 2,
                1,
                1,
              )));
        }
        (!X.r1 && wa > 0.05 && ((X.r1 = 1), STATE.ka.rip.push({ x: X.x, y: X.y, r: 0 })),
          !X.r2 && wa > 0.95 && ((X.r2 = 1), STATE.ka.rip.push({ x: X.x + X.d * 8, y: X.y, r: 0 })));
      }
      if (((STATE.ka.jumps = STATE.ka.jumps.filter((X) => X.t < 0.8)), STATE.e.season < 3))
        for (const X of STATE.ka.pads) {
          const wa = Math.round(Math.sin(o * 1.4 + X.x) * 0.6);
          (Ga(V.lily, STATE.ka.x0 + X.x - 5, STATE.ka.y0 + X.y - 3 + wa),
            X.f && STATE.e.season < 2 && Ga(V.lilyF, STATE.ka.x0 + X.x - 3, STATE.ka.y0 + X.y - 5 + wa));
        }
    };

export const Js = function (a, o, n, t, s) {
      const r = V.blades[STATE.e.season];
      if (!r) return;
      const m = a / 1e3,
        $ = xn(m);
      for (const j of STATE.Oo) {
        if (j.x < o * u - 8 || j.x > t * u || j.y < n * u - 8 || j.y > s * u) continue;
        let H = Math.round(Math.sin(m * 2.3 + j.x * 0.15 + j.y * 0.05) * $ * 1.1);
        if (!STATE.Oa) {
          const N = j.x + 3 - STATE.C.x,
            ea = j.y + 6 - STATE.C.y - 4;
          Math.abs(N) < 7 && Math.abs(ea) < 6 && (H = N > 0 ? 2 : -2);
        }
        const L = r[j.v];
        (q.drawImage(L.bot, j.x, j.y + 4), q.drawImage(L.top, j.x + H, j.y));
      }
    };
