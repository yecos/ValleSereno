// Avisos, diálogos, partículas y utilidades de interfaz.
// Extraído de game.js; los nombres internos siguen minificados.
import { Q } from '../audio/audio.js';
import { lt } from '../render/character.js';
import { V } from '../render/sprites.js';
import { Mo } from '../systems/romance.js';
import { STATE } from '../core/store.js';
import { ro } from '../core/loop-and-input.js';
import { Ao, He, La, Ma, Tn, co, pa, pe, zo } from '../core/state.js';
import { no } from './building-menus.js';

export const Z = function (a, o) {
      if (STATE.e.scene === "in") {
        const t = no(STATE.e.inside);
        return a < 0 || o < 0 || a >= t.w || o >= t.h ? { k: "W" } : { k: t.map[o][a] };
      }
      if (zo())
        return a < 0 || o < 0 || a >= Ao || o >= co
          ? { k: "X" }
          : { k: STATE.Ba ? STATE.Ba.houseTile(a, o, Tn[o][a]) : Tn[o][a] };
      const n = STATE.Ya || STATE.e.map;
      return a < 0 || o < 0 || a >= n[0].length || o >= n.length
        ? { k: STATE.e.scene === "mine" ? "cwall" : "tree" }
        : n[o][a];
    };

export const G = function (a) {
      const o = Ma("toast");
      ((o.textContent = a), o.classList.add("on"), (STATE.Qo = 2.8));
    };

export const R = function (a, o = 1) {
      STATE.e.stats[a] = (STATE.e.stats[a] || 0) + o;
    };

export const va = function () {
      return Object.values(STATE.e.bag).reduce((a, o) => a + o, 0);
    };

export const z = function (a) {
      return (Math.floor(a / 60) % 24) + ":" + String(a % 60).padStart(2, "0");
    };

export const I = function (a) {
      const o = La[a.type];
      if (a.age >= o.days) return 4;
      if (a.age === 0) return 0;
      const n = a.age / o.days;
      return n < 0.34 ? 1 : n < 0.67 ? 2 : 3;
    };

export const U = function (a, o, n, t = "#fff4d8") {
      STATE.To.push({ x: a, y: o, text: n, col: t, t: 0 });
    };

export const ta = function (a, o, n, t) {
      const s = {
        dirt: ["#8a5a34", "#6b4224", "#b08050"],
        water: ["#8fd0f5", "#4f93d6", "#ffffff"],
        rock: ["#9b9ea6", "#6d7077", "#c8cbd2"],
        weed: ["#4caf3c", "#2f7a2a", "#86d65e"],
        spark: ["#fff6a8", "#ffd25a", "#ffffff"],
        dust: ["#e8d0a0", "#d9b680"],
        seed: ["#5a3418", "#8a5a32"],
        feather: ["#ffffff", "#f0e6d0"],
      }[a];
      for (let r = 0; r < (t || 8); r++) {
        const m = Math.random() * Math.PI * 2,
          $ = a === "dust" ? 8 : a === "spark" ? 18 : 30 + Math.random() * 30;
        STATE.Eo.push({
          x: o + (Math.random() - 0.5) * 6,
          y: n + (Math.random() - 0.5) * 4,
          vx: Math.cos(m) * $ * 0.6,
          vy: a === "spark" ? -20 - Math.random() * 20 : -Math.abs(Math.sin(m)) * $ - 10,
          g: a === "spark" || a === "feather" ? 10 : 140,
          life: 0,
          max: 0.45 + Math.random() * 0.4,
          col: s[r % s.length],
          sz: a === "spark" ? 1 : 1 + (Math.random() < 0.4),
          floor: n + 4 + Math.random() * 4,
        });
      }
    };

export const ya = function (a, o, n = "") {
      ((STATE.Wa = !0), (STATE.ne = {}), ro());
      const t = Ma("dlgp");
      ((t.className = "panel " + n),
        (t.innerHTML =
          a +
          (o.length
            ? '<div class="btns">' +
              o
                .map(
                  (r, m) =>
                    `<button class="b${m === 0 ? " pri" : ""}" data-i="${m}">${r.t}</button>`,
                )
                .join("") +
              "</div>"
            : "")),
        t.querySelectorAll(".btns>.b").forEach(
          (r) =>
            (r.onclick = () => {
              Q.sfx("blip");
              const m = o[+r.dataset.i];
              (m.keep || Sa(), m.f && m.f());
            }),
        ),
        Ma("dlg").classList.add("on"));
      const s = t.querySelector(".btns .b");
      (s && s.focus({ preventScroll: !0 }), (t.scrollTop = 0));
    };

export const Sa = function () {
      (Ma("dlg").classList.remove("on"), (STATE.Wa = !1));
    };

export const F = function (a, o) {
      let n = 0;
      const t = () => {
        a.isConnected &&
          ((n += 2),
          (a.textContent = o.slice(0, n)),
          n < o.length
            ? (n % 6 === 0 && Q.sfx("tick"), setTimeout(t, 22))
            : a.classList.add("done"));
      };
      ((a.parentElement.onclick = () => {
        ((n = o.length), (a.textContent = o), a.classList.add("done"));
      }),
        t());
    };

export const h = function (a, o, n, t) {
      (ya(
        `<div class="say">${t ? `<img class="por" src="${t}" alt="">` : ""}<div><div class="tag">${a}</div><p class="tw"></p></div></div>`,
        n,
      ),
        F(Ma("dlgp").querySelector(".tw"), o));
    };

export const b = function (a, o, n = 350) {
      const t = Ma("fade");
      ((t.querySelector("span").textContent = a || ""),
        t.classList.add("on"),
        (STATE.Wa = !0),
        (STATE.ne = {}),
        ro(),
        setTimeout(() => {
          (o(),
            setTimeout(() => {
              t.classList.remove("on");
            }, n));
        }, 420));
    };

export const v = function () {
      for (const a of pe) pa[a.id] = V.url(V.TOOLART[a.id], 4);
      for (const a in La) pa[a] = V.url(V.cropIcon(La[a]), 3);
      for (const a of ["huevo", "feed", "sol", "lluvia", "nieve", "s0", "s1", "s2", "s3"])
        pa[a] = V.url(V.ICONS[a], 3);
      ((pa.hen = V.url(V.hen.right[0], 3)),
        (pa.rosa = V.url(lt(He.rosa), 3)),
        (pa.farmer = V.url(lt(He.farmer), 3)));
      for (const a in V.ICON3) pa[a] = V.url(V.ICON3[a], 3);
      for (const a in V.npcs)
        pa["npc_" + a] = He[a] ? V.url(lt(He[a]), 3) : V.url(V.npcs[a].down[0], 4);
      for (const a in V.ICON4) pa[a] = V.url(V.ICON4[a], 3);
      for (const a in V.ICON5) pa[a] = V.url(V.ICON5[a], 3);
      for (const a in Mo.icons) pa[a] = V.url(Mo.icons[a], 3);
      (STATE.Ba && Object.assign(pa, STATE.Ba.icons()),
        (pa.lecheB = pa.lecheO = pa.leche),
        (pa.lanaF = pa.lana),
        (pa.casa = V.url(V.house(0), 1)));
    };
