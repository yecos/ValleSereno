// Arranque de interfaz, bucle principal, tamaño y punteros.
// Extraído de game.js; los nombres internos siguen minificados.
import { Q } from '../audio/audio.js';
import { Fo } from '../platform/platform.js';
import { S } from '../render/character.js';
import { st } from '../render/color.js';
import { V } from '../render/sprites.js';
import { tc } from '../render/title.js';
import { STATE } from './store.js';
import { d, k, x } from './save.js';
import { $e, Dt, Et, Ia, La, Ma, Oe, pa, pe, q, u } from './state.js';
import { tr } from '../render/lighting.js';
import { Zs } from '../render/scene.js';
import { Le, bt, vs } from '../systems/farm.js';
import { Hs, Os, vn, xt } from '../systems/mine-and-fishing.js';
import { kt } from '../systems/tools.js';
import { G, Sa, b, h, ya, z } from '../ui/dialogs.js';
import { P, ha, na } from '../ui/panels.js';
import { y } from '../world/doors-and-sleep.js';
import { T } from '../world/generation.js';
import { _o, pt } from '../world/scenes.js';

export const $t = function () {
      if (!STATE.e) return;
      ((Ma("date").textContent = `${Oe[STATE.e.season]} ${STATE.e.day} · ${Et[(STATE.e.day - 1) % 7]}`),
        (Ma("clock").textContent = z(STATE.e.min)),
        (Ma("money").textContent = STATE.e.money.toLocaleString("es-CO") + " G"));
      const a = Ma("stbar");
      ((a.style.width = (STATE.e.st / $e()) * 100 + "%"),
        a.classList.toggle("low", STATE.e.st < 25),
        (Ma("fatbar").style.width = (STATE.e.fat || 0) + "%"));
      const o = Ma("stline").querySelector("span");
      ((o.textContent = STATE.e.fat >= 50 ? "Cansado" : "Energía"),
        o.classList.toggle("tired", STATE.e.fat >= 50),
        Le());
      const n = STATE.Ba.weatherIcon() || STATE.e.weather;
      STATE.Yn !== n && ((STATE.Yn = n), (Ma("wicon").src = pa[n]));
      const t = Math.floor(STATE.e.min / 10);
      (t !== STATE.Qn && ((STATE.Qn = t), (Ma("dial").src = V.url(tc(STATE.e.min), 3))),
        STATE.Kn !== STATE.e.season && ((STATE.Kn = STATE.e.season), (Ma("sicon").src = pa["s" + STATE.e.season])));
      const s = pe[STATE.e.tool];
      ((Ma("ticon").src = pa[s.id === "semillas" && STATE.e.seeds[STATE.e.sel] ? STATE.e.sel : s.id]),
        (Ma("tname").textContent = STATE.Ba.toolName(s.id, s.n)),
        (Ma("toolsub").textContent =
          s.id === "regadera"
            ? `Agua ${STATE.e.water}/${Dt[STATE.e.lvl.regadera]}`
            : s.id === "semillas"
              ? STATE.e.seeds[STATE.e.sel]
                ? `${La[STATE.e.sel].n} ×${STATE.e.seeds[STATE.e.sel]}`
                : "Sin semillas"
              : s.d),
        y());
    };

export const Sn = function (a) {
      const o = Math.min(0.05, (a - STATE.Xn) / 1e3);
      ((STATE.Xn = a),
        sr(o),
        STATE.e &&
          (pt(),
          STATE.Oa ? (STATE.e.min = 360 + Math.floor((((a / 1e3) * 14) % 960) / 5) * 5) : STATE.Wa || Os(o),
          Hs(o),
          Zs(o),
          tr(o),
          (STATE.Qt -= o),
          STATE.Qt <= 0 && ($t(), (STATE.Qt = 0.2))),
        STATE.Qo > 0 && ((STATE.Qo -= o), STATE.Qo <= 0 && Ma("toast").classList.remove("on")),
        requestAnimationFrame(Sn));
    };

export const Cn = function () {
      const a = matchMedia("(pointer:coarse)").matches || navigator.maxTouchPoints > 0,
        o = !a || (innerWidth >= 1e3 && matchMedia("(hover:hover)").matches),
        n = !o && innerWidth > innerHeight;
      (document.body.classList.toggle("desk", o),
        document.body.classList.toggle("land", n),
        document.body.classList.toggle("wide", o || n));
    };

export const $n = function () {
      Cn();
      const a = Ia.getBoundingClientRect(),
        o = Math.min(window.devicePixelRatio || 1, 3);
      ((Ia.width = Math.max(1, Math.round(a.width * o))),
        (Ia.height = Math.max(1, Math.round(a.height * o))));
      const n = document.body.classList.contains("wide"),
        t = n ? (document.body.classList.contains("desk") ? 24 : 18) : 11.5;
      ((STATE.ca = Math.max(2, Math.round(Ia.width / (u * t)))),
        (STATE.ca = Math.max(2, Math.min(STATE.ca, Math.floor(Ia.height / (u * 8.5))))),
        (q.imageSmoothingEnabled = !1));
    };

export const jt = function () {
      if (!Fo.fullscreen())
        try {
          document.fullscreenElement
            ? document.exitFullscreen()
            : (
                document.documentElement.requestFullscreen ||
                document.documentElement.webkitRequestFullscreen
              )
                .call(document.documentElement)
                .catch(() =>
                  G(
                    "Este navegador no permite pantalla completa aquí. Abre el juego en su propia pestaña.",
                  ),
                );
        } catch {
          G("Este navegador no permite pantalla completa aquí.");
        }
    };

export const nr = function () {
      const a = Ma("title").classList.contains("on")
        ? Ma("title")
        : Ma("dlg").classList.contains("on")
          ? Ma("dlgp")
          : null;
      return a ? [...a.querySelectorAll("button:not([disabled]),input")] : [];
    };

export const sr = function (a) {
      const o = navigator.getGamepads ? navigator.getGamepads() : [];
      let n = null;
      for (const H of o)
        if (H && H.connected) {
          n = H;
          break;
        }
      if (!n) return;
      const t = (H) => !!(n.buttons[H] && n.buttons[H].pressed),
        s = n.axes[0] || 0,
        r = n.axes[1] || 0,
        m = {
          up: t(12) || r < -0.5,
          down: t(13) || r > 0.5,
          left: t(14) || s < -0.5,
          right: t(15) || s > 0.5,
          a: t(0),
          b: t(1),
          x: t(2),
          y: t(3),
          lb: t(4) || t(6),
          rb: t(5) || t(7),
          start: t(9),
          back: t(8),
        },
        $ = (H) => m[H] && !STATE.Xt[H];
      (m.up || m.down || m.left || m.right || m.a || m.start) && Q.init();
      const j = nr();
      if (j.length) {
        ((STATE.ne = {}), (STATE.ko -= a));
        let H = j.indexOf(document.activeElement);
        const L = m.up || m.left ? -1 : m.down || m.right ? 1 : 0,
          N = document.activeElement;
        if (
          (L && N && N.type === "range" && (m.left || m.right) && STATE.ko <= 0
            ? ((N.value = +N.value + (m.right ? 0.05 : -0.05)),
              N.dispatchEvent(new Event("input")),
              (STATE.ko = 0.12))
            : L &&
              STATE.ko <= 0 &&
              ((H = H < 0 ? 0 : (H + L + j.length) % j.length),
              j[H].focus(),
              j[H].scrollIntoView({ block: "nearest" }),
              (STATE.ko = 0.18),
              Q.sfx("blip")),
          L || (STATE.ko = 0),
          $("a"))
        ) {
          const ea =
            document.activeElement && j.includes(document.activeElement)
              ? document.activeElement
              : j[0];
          ea && ea.click && ea.click();
        }
        if ($("b") && Ma("dlg").classList.contains("on")) {
          const ea = Ma("dlgp").querySelector(".btns .b");
          ea && ea.click();
        }
      } else
        !STATE.Wa &&
          !STATE.Oa &&
          ((STATE.ne = { up: m.up, down: m.down, left: m.left, right: m.right }),
          $("a") && kt(),
          !m.a && STATE.Xt.a && bt(),
          ($("x") || $("rb") || $("b")) && xt(),
          $("lb") && vn(),
          ($("y") || $("start")) && P());
      STATE.Xt = m;
    };

export const ro = function () {
      document.querySelectorAll(".d.on").forEach((a) => a.classList.remove("on"));
    };

export const jn = function (a, o, n) {
      const t = Ma(a);
      (t.addEventListener("pointerdown", (s) => {
        (s.preventDefault(), Q.init(), t.classList.add("on"), o());
      }),
        ["pointerup", "pointercancel", "pointerleave"].forEach((s) =>
          t.addEventListener(s, () => {
            (t.classList.remove("on"), n && n());
          }),
        ));
    };

export const lo = function () {
      ((STATE.Oa = !0), T(!0), (STATE.Wa = !0), Ma("dlg").classList.remove("on"));
      const a = x(),
        o = Ma("title");
      ((o.querySelector(".tb").innerHTML =
        `${a ? '<button class="b pri" id="tC">Continuar</button>' : ""}<button class="b${a ? "" : " pri"}" id="tN">Nueva partida</button><button class="b" id="tH">Cómo jugar</button><button class="b" id="tO">Opciones</button>`),
        o.classList.add("on"),
        document.body.classList.add("ontitle"));
      const n = () => {
        (o.classList.remove("on"),
          document.body.classList.remove("ontitle"),
          (STATE.Oa = !1),
          _o(),
          (STATE.po = []),
          (STATE.Go = []),
          (STATE.Zo = []),
          (STATE.Jo = []));
      };
      (a &&
        (Ma("tC").onclick = () => {
          (Q.init(),
            Q.sfx("menu"),
            b("", () => {
              (n(), d(), Sa(), G(`${Oe[STATE.e.season]} ${STATE.e.day}. ¡Bienvenido de vuelta!`));
            }));
        }),
        (Ma("tN").onclick = () => {
          (Q.init(), Q.sfx("menu"));
          const t = () =>
            b("", () => {
              (n(),
                T(!1),
                k(),
                setTimeout(
                  () =>
                    h(
                      "Doña Rosa",
                      "¡Bienvenido al valle! Tu abuelo te dejó esta granja. Limpia el campo, siembra estos nabos y ven a verme a la tienda cuando quieras.",
                      [{ t: "¡Gracias!", f: () => vs() }],
                      pa.rosa,
                    ),
                  500,
                ));
            });
          a
            ? (o.classList.remove("on"),
              ya("<h2>¿Empezar de nuevo?</h2><p>Se borrará tu partida guardada.</p>", [
                { t: "Sí, empezar", f: t },
                { t: "Volver", f: lo },
              ]))
            : t();
        }),
        (Ma("tH").onclick = () => {
          (Q.init(), o.classList.remove("on"), ha(!0));
        }),
        (Ma("tO").onclick = () => {
          (Q.init(), o.classList.remove("on"), na(!0));
        }));
    };
