// Avisos, diálogos, partículas y utilidades de interfaz.
// Extraído de game.js; los nombres internos siguen minificados.
import { audioEngine } from '../audio/audio.js';
import { lt } from '../render/character.js';
import { spriteLib } from '../render/sprites.js';
import { Mo } from '../systems/romance.js';
import { STATE } from '../core/store.js';
import { clearButtonHighlight } from '../core/loop-and-input.js';
import { ICON_URLS } from '../core/caches.js';
import { byId } from '../core/canvas.js';
import { HOUSE_LAYOUT, INTERIOR_H, INTERIOR_W } from '../core/constants.js';
import { CROP_DEFS, LOOKS, TOOLS } from '../core/content.js';
import { isInHouse } from '../core/helpers.js';
import { getInterior } from './building-menus.js';

export const tileAt = function (a, o) {
      if (STATE.game.scene === "in") {
        const t = getInterior(STATE.game.inside);
        return a < 0 || o < 0 || a >= t.w || o >= t.h ? { k: "W" } : { k: t.map[o][a] };
      }
      if (isInHouse())
        return a < 0 || o < 0 || a >= INTERIOR_W || o >= INTERIOR_H
          ? { k: "X" }
          : { k: STATE.phase4 ? STATE.phase4.houseTile(a, o, HOUSE_LAYOUT[o][a]) : HOUSE_LAYOUT[o][a] };
      const n = STATE.map || STATE.game.map;
      return a < 0 || o < 0 || a >= n[0].length || o >= n.length
        ? { k: STATE.game.scene === "mine" ? "cwall" : "tree" }
        : n[o][a];
    };

export const showToast = function (a) {
      const o = byId("toast");
      ((o.textContent = a), o.classList.add("on"), (STATE.toastTimer = 2.8));
    };

export const bumpStat = function (a, o = 1) {
      STATE.game.stats[a] = (STATE.game.stats[a] || 0) + o;
    };

export const bagCount = function () {
      return Object.values(STATE.game.bag).reduce((a, o) => a + o, 0);
    };

export const formatTime = function (a) {
      return (Math.floor(a / 60) % 24) + ":" + String(a % 60).padStart(2, "0");
    };

export const cropStage = function (a) {
      const o = CROP_DEFS[a.type];
      if (a.age >= o.days) return 4;
      if (a.age === 0) return 0;
      const n = a.age / o.days;
      return n < 0.34 ? 1 : n < 0.67 ? 2 : 3;
    };

export const floatText = function (a, o, n, t = "#fff4d8") {
      STATE.floatingTexts.push({ x: a, y: o, text: n, col: t, t: 0 });
    };

export const spawnBurst = function (a, o, n, t) {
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
        STATE.particles.push({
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

export const openDialog = function (a, o, n = "") {
      ((STATE.dialogOpen = !0), (STATE.inputDirs = {}), clearButtonHighlight());
      const t = byId("dlgp");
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
              audioEngine.sfx("blip");
              const m = o[+r.dataset.i];
              (m.keep || closeDialog(), m.f && m.f());
            }),
        ),
        byId("dlg").classList.add("on"));
      const s = t.querySelector(".btns .b");
      (s && s.focus({ preventScroll: !0 }), (t.scrollTop = 0));
    };

export const closeDialog = function () {
      (byId("dlg").classList.remove("on"), (STATE.dialogOpen = !1));
    };

export const typewrite = function (a, o) {
      let n = 0;
      const t = () => {
        a.isConnected &&
          ((n += 2),
          (a.textContent = o.slice(0, n)),
          n < o.length
            ? (n % 6 === 0 && audioEngine.sfx("tick"), setTimeout(t, 22))
            : a.classList.add("done"));
      };
      ((a.parentElement.onclick = () => {
        ((n = o.length), (a.textContent = o), a.classList.add("done"));
      }),
        t());
    };

export const sayDialog = function (a, o, n, t) {
      (openDialog(
        `<div class="say">${t ? `<img class="por" src="${t}" alt="">` : ""}<div><div class="tag">${a}</div><p class="tw"></p></div></div>`,
        n,
      ),
        typewrite(byId("dlgp").querySelector(".tw"), o));
    };

export const fadeTo = function (a, o, n = 350) {
      const t = byId("fade");
      ((t.querySelector("span").textContent = a || ""),
        t.classList.add("on"),
        (STATE.dialogOpen = !0),
        (STATE.inputDirs = {}),
        clearButtonHighlight(),
        setTimeout(() => {
          (o(),
            setTimeout(() => {
              t.classList.remove("on");
            }, n));
        }, 420));
    };

export const buildIcons = function () {
      for (const a of TOOLS) ICON_URLS[a.id] = spriteLib.url(spriteLib.TOOLART[a.id], 4);
      for (const a in CROP_DEFS) ICON_URLS[a] = spriteLib.url(spriteLib.cropIcon(CROP_DEFS[a]), 3);
      for (const a of ["huevo", "feed", "sol", "lluvia", "nieve", "s0", "s1", "s2", "s3"])
        ICON_URLS[a] = spriteLib.url(spriteLib.ICONS[a], 3);
      ((ICON_URLS.hen = spriteLib.url(spriteLib.hen.right[0], 3)),
        (ICON_URLS.rosa = spriteLib.url(lt(LOOKS.rosa), 3)),
        (ICON_URLS.farmer = spriteLib.url(lt(LOOKS.farmer), 3)));
      for (const a in spriteLib.ICON3) ICON_URLS[a] = spriteLib.url(spriteLib.ICON3[a], 3);
      for (const a in spriteLib.npcs)
        ICON_URLS["npc_" + a] = LOOKS[a] ? spriteLib.url(lt(LOOKS[a]), 3) : spriteLib.url(spriteLib.npcs[a].down[0], 4);
      for (const a in spriteLib.ICON4) ICON_URLS[a] = spriteLib.url(spriteLib.ICON4[a], 3);
      for (const a in spriteLib.ICON5) ICON_URLS[a] = spriteLib.url(spriteLib.ICON5[a], 3);
      for (const a in Mo.icons) ICON_URLS[a] = spriteLib.url(Mo.icons[a], 3);
      (STATE.phase4 && Object.assign(ICON_URLS, STATE.phase4.icons()),
        (ICON_URLS.lecheB = ICON_URLS.lecheO = ICON_URLS.leche),
        (ICON_URLS.lanaF = ICON_URLS.lana),
        (ICON_URLS.casa = spriteLib.url(spriteLib.house(0), 1)));
    };
