// Escenas y transiciones: granja, cueva, mina, playa, puente.
// Extraído de game.js; los nombres internos siguen minificados.
import { Q } from '../audio/audio.js';
import { V } from '../render/sprites.js';
import { STATE } from '../core/store.js';
import { Ce, Et, Fn, Ft, It, Je, La, Nn, ee, io, pa, te, u, ve, xe, ye } from '../core/state.js';
import { kn } from '../render/terrain.js';
import { Co, Le, Pe, ft } from '../systems/farm.js';
import { So } from '../systems/livestock.js';
import { $o } from '../systems/mine-and-fishing.js';
import { G, R, U, b, ta, ya } from '../ui/dialogs.js';
import { oa } from './doors-and-sleep.js';
import { l } from './generation.js';

export const ws = function (a) {
      const o = STATE.e.dog;
      if (!o || STATE.Oa) {
        STATE.C.ride && STATE.e.horse && ((STATE.e.horse.x = STATE.C.x), (STATE.e.horse.y = STATE.C.y));
        return;
      }
      if (STATE.e.scene !== "farm") ((STATE.Bt = STATE.e.scene), (STATE.me = []));
      else {
        STATE.Bt !== "farm" &&
          ((STATE.Bt = "farm"),
          (STATE.me = []),
          Math.hypot(o.x - STATE.C.x, o.y - STATE.C.y) > 48 && ((o.x = STATE.C.x - 12), (o.y = STATE.C.y + 4)));
        const n = STATE.me[STATE.me.length - 1];
        (!n || Math.hypot(STATE.C.x - n.x, STATE.C.y - n.y) >= 3) &&
          (STATE.me.push({ x: STATE.C.x, y: STATE.C.y + 4 }), STATE.me.length > 90 && STATE.me.shift());
        let t = STATE.me.length - 1,
          s = 0;
        for (; t > 0 && s < 22;)
          ((s += Math.hypot(STATE.me[t].x - STATE.me[t - 1].x, STATE.me[t].y - STATE.me[t - 1].y)), t--);
        const r = STATE.me[t] || { x: STATE.C.x - 12, y: STATE.C.y + 4 },
          m = r.x - o.x,
          $ = r.y - o.y,
          j = Math.hypot(m, $),
          H = Math.hypot(STATE.C.x - o.x, STATE.C.y - o.y);
        if (
          (H > 200 && ((o.x = r.x), (o.y = r.y), (STATE.me = STATE.me.slice(-2))),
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
        !o.run && Math.abs(STATE.C.x - o.x) > 4 && (o.face = STATE.C.x < o.x ? "left" : "right");
      }
      STATE.C.ride && STATE.e.horse && ((STATE.e.horse.x = STATE.C.x), (STATE.e.horse.y = STATE.C.y));
    };

export const Ms = function (a) {
      for (const o of STATE.e.animals)
        ((o.brushed = !1),
          a
            ? (o.hungry = 0)
            : ((o.hungry = (o.hungry || 0) + 1), o.hungry >= 2 && !o.sick && (o.sick = !0)),
          o.sick && ((o.aff = Math.max(0, o.aff - 2)), (o.milk = !1)));
      (STATE.e.dog && (STATE.e.dog.petted = !1),
        STATE.e.horse && (STATE.e.horse.brushed = !1),
        STATE.e.incub &&
          ee() >= STATE.e.incub.until &&
          (STATE.e.chicks.push(STATE.se.newChick()), (STATE.e.incub = null), R("chicks")));
      for (const o of STATE.e.chicks) o.age++;
      for (const o of STATE.e.chicks.filter((n) => n.age >= 5))
        STATE.e.hens.push({ ...STATE.se.newHen(), ix: o.ix, iy: o.iy });
      ((STATE.e.chicks = STATE.e.chicks.filter((o) => o.age < 5)),
        STATE.e.season < 3 && ft(STATE.e.map, 2, 0),
        (STATE.e.ground = STATE.e.ground.filter((o) => !La[o.id] || Math.random() < 0.7)));
    };

export const Ss = function (a) {
      return a === "farm" || a === "house" || a === "in"
        ? STATE.e.map
        : a === "mine"
          ? te.mine.map
          : te[a].map;
    };

export const pt = function () {
      (te.hill || ((te.hill = { map: $s() }), (te.beach = { map: js() })),
        STATE.e.scene === "mine" && !te.mine.map && cn(Math.max(1, te.mine.floor || 1)),
        (STATE.Ya = Ss(STATE.e.scene)),
        (STATE.de = STATE.Ya[0].length),
        (STATE.re = STATE.Ya.length));
      const a =
        STATE.e.scene === "mine"
          ? "mine" + te.mine.gen
          : STATE.e.scene === "house" || STATE.e.scene === "in"
            ? "farm"
            : STATE.e.scene;
      if (a === STATE.yo) return;
      (STATE.yo && Je[STATE.yo] && Object.assign(Je[STATE.yo], { water: STATE.ka, bladeList: STATE.Oo, puddles: STATE.Ho, season: STATE.qo }),
        (STATE.yo = a));
      let o = Je[a];
      if (!o) {
        const n = V.cnv(STATE.de * u, STATE.re * u);
        o = Je[a] = {
          c: n,
          gx: n.getContext("2d"),
          season: -1,
          done: new Set(),
          water: null,
          bladeList: [],
          puddles: [],
        };
      }
      ((STATE.Ko = o.c),
        (STATE.uo = o.gx),
        (STATE.ka = o.water),
        (STATE.Oo = o.bladeList),
        (STATE.Ho = o.puddles),
        (STATE.qo = o.season),
        (STATE.vo = o.done));
    };

export const _o = function () {
      for (const a in Je) Je[a].season = -1;
      ((STATE.qo = -1), (STATE.Kt = null), STATE.e && STATE.e.map && Je.farm);
    };

export const Cs = function (a, o, n, t) {
      for (let r = Math.max(0, Math.floor(o / 8)); r <= Math.floor(Math.min(STATE.re - 1, t) / 8); r++)
        for (
          let m = Math.max(0, Math.floor(a / 8));
          m <= Math.floor(Math.min(STATE.de - 1, n) / 8);
          m++
        ) {
          const $ = m + "," + r;
          STATE.vo.has($) || (STATE.vo.add($), kn(m * 8, r * 8, m * 8 + 8, r * 8 + 8));
        }
    };

export const gt = function (a, o, n, t = "") {
      if (STATE.C.ride) return G("Bájate del caballo para salir de aquí.");
      STATE.C._going ||
        ((STATE.C._going = !0),
        Q.sfx("puerta"),
        b(t, () => {
          ((STATE.e.scene = a),
            (STATE.C.x = o * u + 8),
            (STATE.C.y = n * u + 8),
            (STATE.C._going = !1),
            (a === "hill" || a === "beach") && Es(a),
            (STATE.Wa = !1));
        }));
    };

export const yt = function (a, o, n, t = "tree") {
      const s = [];
      for (let r = 0; r < o; r++) {
        const m = [];
        for (let $ = 0; $ < a; $++)
          m.push({ k: $ === 0 || r === 0 || $ === a - 1 || r === o - 1 ? t : n });
        s.push(m);
      }
      return s;
    };

export const $s = function () {
      const a = l(77),
        o = 40,
        n = 26,
        t = yt(o, n, "grass");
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
      return (Co(t), t);
    };

export const js = function () {
      const a = l(91),
        o = 40,
        n = 16,
        t = yt(o, n, "sand");
      for (let s = 0; s < o; s++) {
        ((t[0][s] = { k: "tree" }), (t[1][s] = { k: s === 0 || s === o - 1 ? "tree" : "grass" }));
        for (let r = 11; r < n; r++) t[r][s] = { k: "water" };
      }
      for (let s = 2; s < 11; s++) ((t[s][0] = { k: "tree" }), (t[s][o - 1] = { k: "tree" }));
      ((t[0][20] = { k: "exit", to: "farm", tx: 41, ty: 18 }), (t[1][20] = { k: "path" }));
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
      return (Co(t), t);
    };

export const cn = function (a) {
      const o = Math.random,
        n = 18,
        t = 13,
        s = yt(n, t, "cave", "cwall");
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
        As(s, m, $);
      }
      ((te.mine.map = s),
        (te.mine.floor = a),
        te.mine.gen++,
        (te.mine.found = !1),
        (STATE.e.stats.mineFloor = Math.max(STATE.e.stats.mineFloor || 0, a)));
    };

export const As = function (a, o, n) {
      a[n][o].ladder = 1;
    };

export const Es = function (a) {
      const o = te[a];
      if (!o || o.day === ee()) return;
      o.day = ee();
      const n = o.map,
        t = Nn[a][String(STATE.e.season)] || [],
        s = a === "beach" ? "sand" : "grass";
      for (const r of n)
        for (let m = 0; m < r.length; m++) r[m].k === "forage" && (r[m] = { k: s });
      if (t.length)
        for (let r = 0, m = 0; r < Nn[a].n && m < 300; m++) {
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

export const Ts = function () {
      const a = STATE.e.stats.mineFloor || 0,
        o = [1];
      for (let t = 5; t <= a; t += 5) o.push(t);
      const n = (t) => {
        ((te.mine.map = null), (te.mine.floor = t), gt("mine", 2, 2, `Piso ${t}`));
      };
      if (o.length === 1) return n(1);
      ya(
        "<h2>Elevador de la mina</h2><p>Cada 5 pisos que alcanzas queda una estación. ¿A qué piso bajas?</p>",
        o
          .slice(-4)
          .reverse()
          .map((t) => ({ t: `Piso ${t}`, f: () => n(t) }))
          .concat([{ t: "Cancelar" }]),
      );
    };

export const qs = function () {
      if (STATE.C._going) return;
      STATE.C._going = !0;
      const a = te.mine.floor + 1;
      (Q.sfx("puerta"),
        b(
          `Piso ${a}`,
          () => {
            (cn(a), pt(), (STATE.C.x = 2 * u + 8), (STATE.C.y = 2 * u + 8), (STATE.C._going = !1), (STATE.Wa = !1), Le());
          },
          600,
        ));
    };

export const fn = function (a, o) {
      let n = a[0];
      for (const r of a) o >= r.from && (n = r);
      const t = Math.random();
      let s = 0;
      for (const [r, m] of n.t) if (((s += m), t < s)) return r;
      return null;
    };

export const Gs = function (a, o, n) {
      const t = a * u + 8,
        s = o * u + 10,
        r = te.mine.floor;
      (!n.ladder && !te.mine.found && Math.random() < 0.12 && (n.ladder = 1),
        n.ladder && (te.mine.found = !0),
        (STATE.Ya[o][a] = n.ladder ? { k: "ladder" } : { k: "cave" }),
        n.ladder && (Q.sfx("mision"), U(t, s - 10, "¡Una escalera!", "#ffe27a")),
        STATE.Ba.mineFind(r, t, s));
      const m = n.gem ? fn(Fn.gem, r) : fn(Fn.ore, r);
      m &&
        (ye[m]
          ? (STATE.e.ores[m]++, R(m))
          : (STATE.C.hold ? (STATE.e.bag[m] = (STATE.e.bag[m] || 0) + 1) : Pe(m), R("gems")),
        Q.sfx("mision"),
        ta("spark", t, s - 6, 10),
        U(t, s - 14, `¡${oa(m)}!`, "#ffe27a"));
    };

export const dn = function (a) {
      for (let o = 0; o <= 3; o++) a[o][40] = { k: "path" };
      ((a[0][40] = { k: "exit", to: "hill", tx: 20, ty: 24 }),
        (a[15][41] = { k: "bridge" }),
        (a[16][41] = { k: "bridge" }),
        (a[17][41] = { k: "path" }),
        (a[18][41] = { k: "path" }),
        (a[19][41] = { k: "exit", to: "beach", tx: 20, ty: 2 }));
    };

export const un = function (a, o) {
      for (let t = 0; t < Ce; t++)
        for (let s = 55; s < xe; s++) {
          let r = "grass";
          (s === 55
            ? (r = t === 4 ? "path" : t === 15 || t === 16 ? "water" : "tree")
            : t === 0 || t === Ce - 1 || s === xe - 1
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
      for (const t of io)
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

export const zs = function (a) {
      const o = STATE.e.min / 60,
        n = STATE.e.weather !== "sol",
        t = So();
      if (t && o >= t.h[0] && o < t.h[1]) {
        const r = ve.indexOf(a),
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
      const s = STATE.Qa.spot(a);
      if (s !== void 0) return s;
      for (const r of a.sched || [])
        if (
          !(r.d && !r.d.includes(Ft())) &&
          !(r.w && r.w !== STATE.e.weather) &&
          !(r.nw && n) &&
          !(o < r.h[0] || o >= r.h[1])
        )
          return { s: r.s || "farm", at: r.at };
      return null;
    };

export const Ls = function (a) {
      const o = ee() + ":" + Math.floor(STATE.e.min / 30) + ":" + STATE.e.weather;
      if (o !== STATE.Pt) {
        ((STATE.Pt = o),
          STATE.Be.length ||
            (STATE.Be = ve.map((n) => ({
              d: n,
              x: 0,
              y: 0,
              dir: "down",
              walk: 0,
              t: Math.random() * 2,
              vis: !1,
            }))));
        for (const n of STATE.Be) {
          const t = zs(n.d);
          if (!t) {
            n.vis = !1;
            continue;
          }
          const s = t.at[0] * u + 8,
            r = t.at[1] * u + 8,
            m = n.ax !== s || n.ay !== r || n.scene !== t.s;
          ((n.scene = t.s),
            (n.ax = s),
            (n.ay = r),
            (n.crowd = !!t.crowd),
            (n.r = t.r || (n.crowd ? 1 : n.d.r || 2)),
            (m || !n.vis) && ((n.x = s), (n.y = r), (n.gx = s), (n.gy = r)),
            (n.vis = !0));
        }
      }
      if (!STATE.Wa)
        for (const n of STATE.Be) {
          if (!n.vis || n.scene !== STATE.e.scene) continue;
          ((n.t -= a),
            n.t <= 0 &&
              ((n.t = 1.5 + Math.random() * 3),
              (n.gx = n.ax + (Math.random() * 2 - 1) * n.r * u),
              (n.gy = n.ay + (Math.random() * 2 - 1) * n.r * u * 0.6),
              Math.random() < 0.35 && ((n.gx = n.x), (n.gy = n.y))));
          const t = n.gx - n.x,
            s = n.gy - n.y,
            r = Math.hypot(t, s);
          if (r > 1.5) {
            const m = 26 * a,
              $ = (t / r) * m,
              j = (s / r) * m;
            let H = !1;
            ($o(n.x + $, n.y) && ((n.x += $), (H = !0)),
              $o(n.x, n.y + j) && ((n.y += j), (H = !0)),
              H || (n.t = 0),
              (n.dir =
                Math.abs(t) > Math.abs(s) ? (t < 0 ? "left" : "right") : s < 0 ? "up" : "down"),
              (n.walk += a * 6));
          } else n.walk = 0;
        }
    };

export const oo = function (a) {
      const o = It[a],
        n = STATE.e.min / 60;
      return o.closed.includes(Ft())
        ? (Q.sfx("error"), G(`${o.n} cierra los ${Et[o.closed[0]].toLowerCase()}.`), !1)
        : n < o.h[0] || n >= o.h[1]
          ? (Q.sfx("error"), G(`${o.n} abre de ${o.h[0]}:00 a ${o.h[1]}:00.`), !1)
          : (Q.sfx("menu"), !0);
    };

export const to = function (a, o, n) {
      return `<div class="say"><img class="por" src="${pa["npc_" + a]}" alt=""><div><div class="tag">${o}</div><p>${n}</p></div></div><div class="wallet">Tienes <b>${STATE.e.money} G</b></div>`;
    };

export const hn = function (a, o, n = !0) {
      ((STATE.e.money -= o), n && (STATE.e.bag[a] = (STATE.e.bag[a] || 0) + 1));
    };
