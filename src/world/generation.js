// Generación del mundo y estado inicial de una partida nueva.
// Extraído de game.js; los nombres internos siguen minificados.
import { st } from '../render/color.js';
import { STATE } from '../core/store.js';
import { Ce, La, io, u, xe } from '../core/state.js';
import { Co, dt, ft, nn, sn } from '../systems/farm.js';
import { Aa } from '../systems/interactions.js';
import { Ca, Fa } from './doors-and-sleep.js';
import { _o, dn, un } from './scenes.js';

export const l = function (a) {
      return () => {
        ((a |= 0), (a = (a + 1831565813) | 0));
        let o = Math.imul(a ^ (a >>> 15), 1 | a);
        return (
          (o = (o + Math.imul(o ^ (o >>> 7), 61 | o)) ^ o),
          ((o ^ (o >>> 14)) >>> 0) / 4294967296
        );
      };
    };

export const c = function (a) {
      const o = (n, t, s) => {
        a[t][n].k === "grass" && (a[t][n] = s);
      };
      (o(10, 3, { k: "lamp" }),
        o(1, 2, { k: "flower", v: 0 }),
        o(1, 3, { k: "flower", v: 1 }),
        o(7, 1, { k: "flower", v: 2 }),
        o(7, 2, { k: "flower", v: 0 }),
        o(24, 5, { k: "bush" }),
        o(1, 5, { k: "bush" }),
        o(9, 1, { k: "flower", v: 3 }),
        o(14, 3, { k: "flower", v: 1 }));
    };

export const T = function (a) {
      const o = l(a ? 7 : Date.now() & 65535),
        n = [];
      for (let t = 0; t < Ce; t++) {
        const s = [];
        for (let r = 0; r < xe; r++) {
          let m = "grass";
          if (r >= 26) m = "grass";
          else if (r === 0 || t === 0 || r === 25 || t === Ce - 1) m = "tree";
          else if (t === 4) m = "path";
          else if (t === 6) m = r === 12 || r === 13 ? "path" : "fence";
          else if (r >= 20 && r <= 23 && t >= 1 && t <= 3) m = "water";
          else if (t >= 7 && r <= 17) {
            const $ = o();
            m = $ < 0.13 ? "rock" : $ < 0.33 ? "weed" : "grass";
          }
          s.push({ k: m });
        }
        n.push(s);
      }
      for (const t of io)
        if (t.x < 18 && !t.scene)
          for (let s = t.y; s < t.y + t.h; s++)
            for (let r = t.x; r < t.x + t.w; r++) n[s][r] = { k: "bld", b: t.id };
      if (
        (c(n),
        Ca(n),
        Fa(n, o),
        un(n),
        sn(n),
        dn(n),
        dt(n),
        Co(n),
        ft(n, 14, 5, o),
        (STATE.e = {
          v: 3,
          own: ["azada", "regadera", "martillo", "semillas", "mano"],
          lvl: { azada: 1, regadera: 1, martillo: 1 },
          ores: { cobre: 0, plata: 0, oro: 0 },
          animals: [],
          fodder: 0,
          trough: 0,
          fr: {},
          talk: {},
          gift: {},
          house: 0,
          fest: {},
          ach: {},
          seasonShip: 0,
          ended: !1,
          day: 1,
          season: 0,
          year: 1,
          min: 360,
          money: 500,
          st: 100,
          tool: 0,
          sel: "nabo",
          seeds: { nabo: 1 },
          bag: {},
          feed: 0,
          water: 20,
          weather: "sol",
          tomorrow: "sol",
          ship: 0,
          shipN: 0,
          map: n,
          hens: [],
          eggs: [],
          total: 0,
          scene: "farm",
          stats: {},
          quest: 0,
        }),
        (STATE.C = { x: 4 * u + 8, y: 5 * u + 8, dir: "down", walk: 0, hold: null, ride: !1 }),
        nn(STATE.e),
        (STATE.e.v = 11),
        a)
      ) {
        const t = ["nabo", "papa", "pepino", "nabo", "papa", "pepino"];
        for (let s = 8; s <= 11; s++)
          for (let r = 3; r <= 10; r++) {
            const m = t[(r + s) % 6];
            n[s][r] = {
              k: "soil",
              wet: (r + s) % 3 > 0,
              crop: { type: m, age: r < 7 ? La[m].days : 2 + (r % 3) },
            };
          }
        for (let s = 0; s < 3; s++) STATE.e.hens.push(STATE.se.newHen());
        STATE.e.animals.push(Aa("vaca"), Aa("oveja"), Aa("vaca"));
      }
      _o();
    };

export const M = function () {
      if (
        ((!STATE.e.v || STATE.e.v < 2) &&
          ((STATE.e.v = 2),
          (STATE.e.scene = "farm"),
          (STATE.e.stats = STATE.e.stats || {}),
          (STATE.e.quest = STATE.e.quest ?? 0),
          c(STATE.e.map)),
        STATE.e.v < 3)
      ) {
        for (const a of STATE.e.map) for (; a.length < xe;) a.push({ k: "grass" });
        (Ca(STATE.e.map),
          Fa(STATE.e.map, l(42)),
          Object.assign(STATE.e, {
            v: 3,
            own: ["azada", "regadera", "martillo", "semillas", "mano"],
            lvl: { azada: 1, regadera: 1, martillo: 1 },
            ores: { cobre: 0, plata: 0, oro: 0 },
            animals: [],
            fodder: 0,
            trough: 0,
            fr: {},
            talk: {},
            gift: {},
            house: 0,
            fest: {},
            ach: {},
            seasonShip: 0,
            ended: !1,
          }),
          STATE.e.tool > 4 && (STATE.e.tool = 0));
      }
      if ((STATE.e.v < 4 && (sn(STATE.e.map), ft(STATE.e.map, 12, 4), nn(STATE.e)), STATE.e.v < 5)) {
        for (const a of STATE.e.map) for (; a.length < xe;) a.push({ k: "grass" });
        (un(STATE.e.map), dn(STATE.e.map), (STATE.e.v = 5));
      }
      (STATE.e.v < 6 && (STATE.se.migrate(STATE.e), (STATE.e.v = 6)),
        STATE.e.v < 7 && (dt(STATE.e.map), (STATE.e.v = 7)),
        STATE.e.v < 8 && (Co(STATE.e.map), (STATE.e.v = 8)),
        STATE.e.v < 9 && (dt(STATE.e.map), (STATE.e.v = 9)),
        STATE.e.v < 11 && (Co(STATE.e.map), (STATE.e.v = 11)),
        (STATE.e.coopCap = STATE.e.coopCap || 6),
        (STATE.e.barnCap = STATE.e.barnCap || 6),
        (STATE.e.books = STATE.e.books || {}));
    };
