// Punto de arranque del juego: carga los módulos y ejecuta la inicialización.
import { Q } from './audio/audio.js';
import { Jt } from './render/character.js';
import { V } from './render/sprites.js';
import { oc } from './render/title.js';
import { cc } from './systems/phase4.js';
import { nc } from './systems/romance.js';
import { bc } from './world/farm-buildings.js';
import { STATE } from './core/store.js';
import { $n, Cn, Sn, jn, jt, lo, ro } from './core/loop-and-input.js';
import { k } from './core/save.js';
import { An, Ft, He, Ia, La, Ma, ee, le, ot, pa, pe, q, ve } from './core/state.js';
import { _s } from './render/atmosphere.js';
import { Ke, Le, Pe, bt, ht, rn } from './systems/farm.js';
import { Da, fa, xa } from './systems/interactions.js';
import { on } from './systems/livestock.js';
import { vn, xt } from './systems/mine-and-fishing.js';
import { kt } from './systems/tools.js';
import { G, R, U, b, h, ta, v, ya } from './ui/dialogs.js';
import { P } from './ui/panels.js';
import { A, D, i, oa, y } from './world/doors-and-sleep.js';
import './world/generation.js';
import './world/scenes.js';
import './ui/building-menus.js';
import './render/terrain.js';
import './render/entities.js';
import './render/scene.js';
import './render/lighting.js';

for (const a in He) a !== "farmer" && a !== "rosa" && (V.npcs[a] = Jt(He[a]));

addEventListener("resize", Cn);

(addEventListener("gamepadconnected", (a) => {
    G("Mando conectado: A usar · X herramienta · Y bolsa · B volver");
  }),
    document.querySelectorAll(".d").forEach((a) => {
      const o = a.dataset.d;
      a.addEventListener("pointerdown", (t) => {
        (t.preventDefault(), Q.init(), (STATE.ne = {}), (STATE.ne[o] = 1), ro(), a.classList.add("on"));
        try {
          a.releasePointerCapture(t.pointerId);
        } catch {}
      });
      const n = (t) => {
        (t.preventDefault(), (STATE.ne[o] = 0), a.classList.remove("on"));
      };
      (a.addEventListener("pointerup", n),
        a.addEventListener("pointercancel", n),
        a.addEventListener("pointerleave", n));
    }),
    Ma("dpad").addEventListener("pointermove", (a) => {
      if (a.pointerType === "mouse" && !a.buttons) return;
      const o = document.elementFromPoint(a.clientX, a.clientY),
        n = o && o.closest(".d");
      n && !STATE.ne[n.dataset.d] && ((STATE.ne = {}), (STATE.ne[n.dataset.d] = 1), ro(), n.classList.add("on"));
    }),
    jn("bA", kt, bt),
    Ma("quest").addEventListener("pointerdown", (a) => {
      (a.preventDefault(), (STATE.Lo = STATE.Lo > 0 ? 0 : 6), y());
    }),
    jn("bB", xt),
    (Ma("bag").onclick = () => {
      (Q.init(), !STATE.Wa && !STATE.Oa && P());
    }));

(addEventListener("keydown", (a) => {
    Q.init();
    const o = Ma("dlg").classList.contains("on") || Ma("title").classList.contains("on");
    if (ot[a.code]) o || ((STATE.ne[ot[a.code]] = 1), a.preventDefault());
    else if (!a.repeat && (a.code === "KeyZ" || a.code === "Space" || a.code === "Enter"))
      o || (kt(), a.preventDefault());
    else if (a.code === "KeyX" || a.code === "KeyE") xt();
    else if (a.code === "KeyQ") vn();
    else if (a.code === "KeyF") jt();
    else if (a.code === "KeyC" || a.code === "Escape")
      if (Ma("dlg").classList.contains("on")) {
        const n = Ma("dlgp").querySelector(".btns .b");
        n && n.click();
      } else !STATE.Wa && !STATE.Oa && P();
  }),
    addEventListener("keyup", (a) => {
      (ot[a.code] && (STATE.ne[ot[a.code]] = 0),
        (a.code === "KeyZ" || a.code === "Space" || a.code === "Enter") && bt());
    }),
    addEventListener("blur", () => {
      ((STATE.ne = {}), ro());
    }),
    new ResizeObserver($n).observe(Ia),
    (() => {
      const a = document.documentElement.style;
      for (const o in V.frames)
        (a.setProperty("--f-" + o, `url(${V.url(V.frames[o], 3)})`),
          a.setProperty("--f2-" + o, `url(${V.url(V.frames[o], 2)})`));
      for (const o in V.orbs) a.setProperty("--o-" + o, `url(${V.url(V.orbs[o], 4)})`);
    })(),
    location.search.includes("debug") &&
      (window.__vs = {
        get G() {
          return STATE.e;
        },
        get P() {
          return STATE.C;
        },
        get npcs() {
          return STATE.Be;
        },
        get fishing() {
          return STATE.Xa;
        },
        sleep: (a) => A(a),
        get R() {
          return STATE.Qa;
        },
        get P4() {
          return STATE.Ba;
        },
      }),
    (Ma("logoimg").src = V.url(oc(), 4)),
    (STATE.se = bc({
      get G() {
        return STATE.e;
      },
      get P() {
        return STATE.C;
      },
      ctx: q,
      AUD: Q,
      toast: G,
      float: U,
      emit: ta,
      lift: Pe,
      shipValue: ht,
      checkQuest: i,
      dayId: ee,
      fillTrough: Da,
      animalAct: fa,
      incubate: rn,
      tool: () => pe[STATE.e.tool].id,
      demo: () => STATE.Oa,
    })),
    (STATE.Ba = cc({
      get G() {
        return STATE.e;
      },
      get P() {
        return STATE.C;
      },
      ctx: q,
      NPCS: ve,
      ICON: pa,
      AUD: Q,
      CROPS: La,
      ITEMS: le,
      WNAME: An,
      say: h,
      dialog: ya,
      toast: G,
      addFr: D,
      dayId: ee,
      wd: Ft,
      float: U,
      emit: ta,
      save: k,
      stat: R,
      checkAch: Le,
      powerBerry: Ke,
      itemName: oa,
      nextFest: on,
      $: Ma,
      fireworks: (a) => {
        STATE.at = a;
      },
    })),
    (STATE.Qa = nc({
      get G() {
        return STATE.e;
      },
      NPCS: ve,
      ICON: pa,
      AUD: Q,
      say: h,
      dialog: ya,
      fade: b,
      toast: G,
      addFr: D,
      dayId: ee,
      float: U,
      emit: ta,
      save: k,
      checkAch: Le,
      giftPick: xa,
      $: Ma,
    })),
    V.shopBack(),
    V.shopFront(),
    _s(),
    v(),
    $n(),
    lo(),
    requestAnimationFrame(Sn));
