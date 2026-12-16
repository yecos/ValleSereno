// Iluminación, noche y clima visual.
// Extraído de game.js; los nombres internos siguen minificados.
import { Ri, ac } from './furniture.js';
import { STATE } from '../core/store.js';
import { $a, Ia, Ie, Qe, Te, Ue, Un, _n, fo, q, u, we } from '../core/state.js';
import { no } from '../ui/building-menus.js';
import { Z } from '../ui/dialogs.js';

export const wn = function () {
      if (STATE.Kt !== STATE.Ya) {
        ((STATE.Kt = STATE.Ya), (STATE.Yt = []));
        for (let a = 0; a < STATE.re; a++)
          for (let o = 0; o < STATE.de; o++) STATE.Ya[a][o].k === "lamp" && STATE.Yt.push([o, a]);
      }
      return STATE.Yt;
    };

export const Rs = function () {
      return Un[STATE.e.season] || (Un[STATE.e.season] = Ri(STATE.e.season));
    };

export const ar = function () {
      return _n[STATE.e.season] || (_n[STATE.e.season] = ac(STATE.e.season));
    };

export const Ct = function (a) {
      const o = Z(a.x, a.y).k;
      if (o === "tree" || o === "X") return;
      const n = 0.55 + Math.sin(performance.now() / 160) * 0.3;
      ((q.strokeStyle = `rgba(255,246,168,${n})`),
        (q.lineWidth = 1),
        q.strokeRect(a.x * u + 0.5, a.y * u + 0.5, u - 1, u - 1),
        (q.fillStyle = `rgba(255,246,168,${n * 0.15})`),
        q.fillRect(a.x * u + 1, a.y * u + 1, u - 2, u - 2));
    };

export const Mn = function () {
      const a = STATE.e.min;
      return STATE.e.weather !== "sol"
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

export const er = function () {
      const a = STATE.e.min / 60;
      let o = Ue[0],
        n = Ue[Ue.length - 1];
      for (let s = 0; s < Ue.length - 1; s++)
        if (a >= Ue[s][0] && a < Ue[s + 1][0]) {
          ((o = Ue[s]), (n = Ue[s + 1]));
          break;
        }
      let t = we(Ie(o[1]), Ie(n[1]), (a - o[0]) / (n[0] - o[0] || 1));
      return (
        STATE.e.weather === "lluvia"
          ? (t = we(t, [128, 140, 162], 0.5))
          : STATE.e.weather === "nieve" && (t = we(t, [205, 214, 236], 0.3)),
        Te() && (t = we(t, [210, 170, 130], 0.45)),
        STATE.e.scene === "mine" && (t = [72, 62, 92]),
        t
      );
    };

export const or = function (a, o) {
      q.setTransform(1, 0, 0, 1, 0, 0);
      const n = Ia.width,
        t = Ia.height,
        s = er(),
        r = (s[0] + s[1] + s[2]) / 765,
        m = Math.max(0, 1 - r * 1.15),
        $ = STATE.e.min / 60,
        j = [];
      if (STATE.e.scene === "in") {
        for (const L of no(STATE.e.inside).lights) j.push(L);
        j.push([STATE.C.x, STATE.C.y, 30, 0.6]);
      } else if (a) j.push([5 * u + 8, 4 * u - 2, 80, 1], [7 * u + 7, 2 * u + 6, 30, 0.6]);
      else {
        if (
          (STATE.e.scene === "farm" &&
            j.push(
              [44, 44, 30, 0.9],
              [100, 44, 30, 0.9],
              [4 * u + 8, 52, 20, 0.6],
              [29.5 * u + 8, 3 * u + 4, 34, 0.8],
            ),
          STATE.e.scene === "mine")
        )
          for (let L = 0; L < STATE.re; L++)
            for (let N = 0; N < STATE.de; N++) STATE.Ya[L][N].gem && j.push([N * u + 8, L * u + 8, 22, 0.7]);
        for (const [L, N] of wn()) j.push([L * u + 8, N * u - 6, 64, 1]);
        STATE.Oa || j.push([STATE.C.x, STATE.C.y - 4, STATE.e.scene === "mine" ? 70 : 38, STATE.e.scene === "mine" ? 1 : 0.55]);
      }
      if (r < 0.985) {
        if (
          ((fo.width !== n || fo.height !== t) && ((fo.width = n), (fo.height = t)),
          (Qe.globalCompositeOperation = "source-over"),
          (Qe.fillStyle = `rgb(${s.map(Math.round).join(",")})`),
          Qe.fillRect(0, 0, n, t),
          m > 0.05)
        ) {
          Qe.globalCompositeOperation = "lighter";
          for (const [L, N, ea, ua] of j) {
            const X = (L - $a.x) * STATE.ca,
              wa = (N - $a.y) * STATE.ca,
              Ta = ea * STATE.ca * (1 + Math.sin(o / 280 + L) * 0.025),
              ba = Qe.createRadialGradient(X, wa, 0, X, wa, Ta);
            (ba.addColorStop(0, `rgba(255,214,150,${m * ua})`),
              ba.addColorStop(0.45, `rgba(255,170,90,${m * ua * 0.55})`),
              ba.addColorStop(1, "rgba(255,150,70,0)"),
              (Qe.fillStyle = ba),
              Qe.fillRect(X - Ta, wa - Ta, Ta * 2, Ta * 2));
          }
        }
        ((q.globalCompositeOperation = "multiply"), q.drawImage(fo, 0, 0));
      }
      if (m > 0.15) {
        if (((q.globalCompositeOperation = "source-over"), !a && STATE.e.scene === "farm")) {
          q.fillStyle = `rgba(255,214,120,${Math.min(1, m * 1.4)})`;
          for (const L of [38, 94])
            (q.fillRect((L - $a.x) * STATE.ca, (38 - $a.y) * STATE.ca, 5 * STATE.ca, 5 * STATE.ca),
              q.fillRect((L + 7 - $a.x) * STATE.ca, (38 - $a.y) * STATE.ca, 5 * STATE.ca, 5 * STATE.ca),
              q.fillRect((L - $a.x) * STATE.ca, (44 - $a.y) * STATE.ca, 5 * STATE.ca, 5 * STATE.ca),
              q.fillRect((L + 7 - $a.x) * STATE.ca, (44 - $a.y) * STATE.ca, 5 * STATE.ca, 5 * STATE.ca));
          q.fillStyle = `rgba(255,240,180,${Math.min(1, m * 1.6)})`;
          for (const [L, N] of wn())
            q.fillRect((L * u + 5 - $a.x) * STATE.ca, (N * u - 9 - $a.y) * STATE.ca, 6 * STATE.ca, 5 * STATE.ca);
        }
        q.globalCompositeOperation = "screen";
        for (const [L, N, ea, ua] of j) {
          const X = (L - $a.x) * STATE.ca,
            wa = (N - $a.y) * STATE.ca,
            Ta = ea * STATE.ca * 0.45,
            ba = q.createRadialGradient(X, wa, 0, X, wa, Ta);
          (ba.addColorStop(0, `rgba(255,190,100,${m * ua * 0.4})`),
            ba.addColorStop(1, "rgba(255,190,100,0)"),
            (q.fillStyle = ba),
            q.fillRect(X - Ta, wa - Ta, Ta * 2, Ta * 2));
        }
      }
      if (a && STATE.e.weather === "sol" && $ > 6.5 && $ < 18.5) {
        q.globalCompositeOperation = "screen";
        const L = (($ - 12.5) / 6) * -10,
          N = Math.min(1, (1 - Math.abs($ - 12.5) / 6) * 2.5) * 0.2;
        for (const ea of [1, 6]) {
          const ua = (ea * u + 3 - $a.x) * STATE.ca,
            X = (2 * u - $a.y) * STATE.ca,
            wa = (3 * u + 8 - $a.y) * STATE.ca;
          ((q.fillStyle = `rgba(255,236,190,${N})`),
            q.beginPath(),
            q.moveTo(ua, X),
            q.lineTo(ua + 10 * STATE.ca, X),
            q.lineTo(ua + (10 + L) * STATE.ca, wa),
            q.lineTo(ua + L * STATE.ca, wa),
            q.fill());
        }
      }
      if (!a && STATE.e.weather === "sol" && (($ > 6.4 && $ < 9.5) || ($ > 15.5 && $ < 18.4))) {
        q.globalCompositeOperation = "screen";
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
          ((q.fillStyle = `rgba(${ea},${0.07 * N * (0.6 + 0.4 * Math.sin(X * 0.5 + wa))})`),
            q.beginPath(),
            q.moveTo(Ta, 0),
            q.lineTo(Ta + ba, 0),
            q.lineTo(Ta + ba + ua * t * 0.5, t),
            q.lineTo(Ta + ua * t * 0.5, t),
            q.fill());
        }
      }
      if (
        ((q.globalCompositeOperation = "lighter"),
        !a && STATE.e.season < 2 && m > 0.35 && STATE.e.weather === "sol")
      )
        for (const L of STATE.po) {
          const N = (Math.sin(o / 400 + L.p * 3) + 1) / 2,
            ea = (L.x - $a.x) * STATE.ca,
            ua = (L.y - $a.y) * STATE.ca,
            X = q.createRadialGradient(ea, ua, 0, ea, ua, STATE.ca * 5);
          (X.addColorStop(0, `rgba(220,255,120,${N})`),
            X.addColorStop(0.3, `rgba(180,255,90,${N * 0.4})`),
            X.addColorStop(1, "rgba(180,255,90,0)"),
            (q.fillStyle = X),
            q.fillRect(ea - STATE.ca * 5, ua - STATE.ca * 5, STATE.ca * 10, STATE.ca * 10));
        }
      q.globalCompositeOperation = "source-over";
      const H = q.createRadialGradient(
        n / 2,
        t / 2,
        Math.min(n, t) * 0.35,
        n / 2,
        t / 2,
        Math.hypot(n, t) * 0.6,
      );
      (H.addColorStop(0, "rgba(12,8,24,0)"),
        H.addColorStop(1, `rgba(12,8,24,${0.3 + m * 0.25})`),
        (q.fillStyle = H),
        q.fillRect(0, 0, n, t));
    };

export const tr = function (a) {
      q.setTransform(1, 0, 0, 1, 0, 0);
      const o = Ia.width,
        n = Ia.height,
        t = Te() || STATE.e.scene === "mine";
      if (!t && STATE.e.weather !== "sol") {
        const s = STATE.e.weather === "lluvia";
        if (STATE.Zo.length < 140)
          for (let r = 0; r < 140; r++)
            STATE.Zo.push({ x: Math.random(), y: Math.random(), z: r % 3, v: 0.7 + Math.random() * 0.5 });
        for (const r of STATE.Zo)
          if (
            ((r.y += (s ? 1.3 + r.z * 0.35 : 0.08 + r.z * 0.07) * r.v * a),
            (r.x += s ? 0.22 * a : (Math.sin(r.y * 12 + r.v * 9) * 0.02 + 0.01) * a * (1 + r.z)),
            r.y > 1 && ((r.y = 0), (r.x = Math.random())),
            r.x > 1 && (r.x = 0),
            s)
          )
            ((q.strokeStyle = `rgba(200,222,255,${0.25 + r.z * 0.2})`),
              (q.lineWidth = Math.max(1, STATE.ca * (0.3 + r.z * 0.2))),
              q.beginPath(),
              q.moveTo(r.x * o, r.y * n),
              q.lineTo(r.x * o - STATE.ca * 1.2, r.y * n - STATE.ca * (4 + r.z * 2)),
              q.stroke());
          else {
            const m = STATE.ca * (0.6 + r.z * 0.55);
            ((q.fillStyle = `rgba(255,255,255,${0.6 + r.z * 0.2})`),
              q.fillRect(r.x * o, r.y * n, m, m));
          }
      }
      if (!t && (STATE.e.season === 2 || STATE.e.season === 0) && STATE.e.weather === "sol") {
        if (!STATE.Jo.length)
          for (let s = 0; s < 12; s++)
            STATE.Jo.push({ x: Math.random(), y: Math.random(), p: Math.random() * 6 });
        for (const s of STATE.Jo) {
          ((s.p += a),
            (s.y += 0.04 * a),
            (s.x += (Math.sin(s.p * 1.5) * 0.03 + 0.01) * a),
            s.y > 1 && ((s.y = 0), (s.x = Math.random())),
            s.x > 1 && (s.x = 0),
            (q.fillStyle = STATE.e.season === 2 ? (s.p % 2 > 1 ? "#e8892e" : "#c8501e") : "#ffc0d8"));
          const r = Math.sin(s.p * 4) > 0;
          q.fillRect(s.x * o, s.y * n, STATE.ca * (r ? 2 : 1), STATE.ca);
        }
      }
    };
