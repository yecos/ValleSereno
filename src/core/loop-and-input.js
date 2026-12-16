// Arranque de interfaz, bucle principal, tamaño y punteros.
// Extraído de game.js; los nombres internos siguen minificados.
import { audioEngine } from '../audio/audio.js';
import { desktopAdapter } from '../platform/platform.js';
import { S } from '../render/character.js';
import { st } from '../render/color.js';
import { spriteLib } from '../render/sprites.js';
import { tc } from '../render/title.js';
import { STATE } from './store.js';
import { loadGame, saveGame, hasSave } from './save.js';
import { ICON_URLS } from './caches.js';
import { byId, gameCanvas, gameCtx } from './canvas.js';
import { SEASON_NAMES, TILE, WATER_CAPACITY, WEEKDAY_NAMES } from './constants.js';
import { CROP_DEFS, TOOLS } from './content.js';
import { maxStamina } from './helpers.js';
import { drawWeather } from '../render/lighting.js';
import { renderScene } from '../render/scene.js';
import { checkAchievements, releaseCharge, nameDogDialog } from '../systems/farm.js';
import { updateLivestock, updateFishing, cycleToolBack, cycleToolForward } from '../systems/mine-and-fishing.js';
import { performAction } from '../systems/tools.js';
import { showToast, closeDialog, fadeTo, sayDialog, openDialog, formatTime } from '../ui/dialogs.js';
import { openBag, openHelp, openOptions } from '../ui/panels.js';
import { renderQuestHud } from '../world/doors-and-sleep.js';
import { generateFarm } from '../world/generation.js';
import { invalidateTerrain, syncSceneMap } from '../world/scenes.js';

export const updateHud = function () {
      if (!STATE.game) return;
      ((byId("date").textContent = `${SEASON_NAMES[STATE.game.season]} ${STATE.game.day} · ${WEEKDAY_NAMES[(STATE.game.day - 1) % 7]}`),
        (byId("clock").textContent = formatTime(STATE.game.min)),
        (byId("money").textContent = STATE.game.money.toLocaleString("es-CO") + " G"));
      const a = byId("stbar");
      ((a.style.width = (STATE.game.st / maxStamina()) * 100 + "%"),
        a.classList.toggle("low", STATE.game.st < 25),
        (byId("fatbar").style.width = (STATE.game.fat || 0) + "%"));
      const o = byId("stline").querySelector("span");
      ((o.textContent = STATE.game.fat >= 50 ? "Cansado" : "Energía"),
        o.classList.toggle("tired", STATE.game.fat >= 50),
        checkAchievements());
      const n = STATE.phase4.weatherIcon() || STATE.game.weather;
      STATE.hudWeatherIcon !== n && ((STATE.hudWeatherIcon = n), (byId("wicon").src = ICON_URLS[n]));
      const t = Math.floor(STATE.game.min / 10);
      (t !== STATE.hudDialFrame && ((STATE.hudDialFrame = t), (byId("dial").src = spriteLib.url(tc(STATE.game.min), 3))),
        STATE.hudSeasonIcon !== STATE.game.season && ((STATE.hudSeasonIcon = STATE.game.season), (byId("sicon").src = ICON_URLS["s" + STATE.game.season])));
      const s = TOOLS[STATE.game.tool];
      ((byId("ticon").src = ICON_URLS[s.id === "semillas" && STATE.game.seeds[STATE.game.sel] ? STATE.game.sel : s.id]),
        (byId("tname").textContent = STATE.phase4.toolName(s.id, s.n)),
        (byId("toolsub").textContent =
          s.id === "regadera"
            ? `Agua ${STATE.game.water}/${WATER_CAPACITY[STATE.game.lvl.regadera]}`
            : s.id === "semillas"
              ? STATE.game.seeds[STATE.game.sel]
                ? `${CROP_DEFS[STATE.game.sel].n} ×${STATE.game.seeds[STATE.game.sel]}`
                : "Sin semillas"
              : s.d),
        renderQuestHud());
    };

export const gameLoop = function (a) {
      const o = Math.min(0.05, (a - STATE.lastFrameTime) / 1e3);
      ((STATE.lastFrameTime = a),
        pollGamepad(o),
        STATE.game &&
          (syncSceneMap(),
          STATE.onTitle ? (STATE.game.min = 360 + Math.floor((((a / 1e3) * 14) % 960) / 5) * 5) : STATE.dialogOpen || updateFishing(o),
          updateLivestock(o),
          renderScene(o),
          drawWeather(o),
          (STATE.hudTimer -= o),
          STATE.hudTimer <= 0 && (updateHud(), (STATE.hudTimer = 0.2))),
        STATE.toastTimer > 0 && ((STATE.toastTimer -= o), STATE.toastTimer <= 0 && byId("toast").classList.remove("on")),
        requestAnimationFrame(gameLoop));
    };

export const updateDeviceLayout = function () {
      const a = matchMedia("(pointer:coarse)").matches || navigator.maxTouchPoints > 0,
        o = !a || (innerWidth >= 1e3 && matchMedia("(hover:hover)").matches),
        n = !o && innerWidth > innerHeight;
      (document.body.classList.toggle("desk", o),
        document.body.classList.toggle("land", n),
        document.body.classList.toggle("wide", o || n));
    };

export const resizeCanvas = function () {
      updateDeviceLayout();
      const a = gameCanvas.getBoundingClientRect(),
        o = Math.min(window.devicePixelRatio || 1, 3);
      ((gameCanvas.width = Math.max(1, Math.round(a.width * o))),
        (gameCanvas.height = Math.max(1, Math.round(a.height * o))));
      const n = document.body.classList.contains("wide"),
        t = n ? (document.body.classList.contains("desk") ? 24 : 18) : 11.5;
      ((STATE.zoom = Math.max(2, Math.round(gameCanvas.width / (TILE * t)))),
        (STATE.zoom = Math.max(2, Math.min(STATE.zoom, Math.floor(gameCanvas.height / (TILE * 8.5))))),
        (gameCtx.imageSmoothingEnabled = !1));
    };

export const toggleFullscreen = function () {
      if (!desktopAdapter.fullscreen())
        try {
          document.fullscreenElement
            ? document.exitFullscreen()
            : (
                document.documentElement.requestFullscreen ||
                document.documentElement.webkitRequestFullscreen
              )
                .call(document.documentElement)
                .catch(() =>
                  showToast(
                    "Este navegador no permite pantalla completa aquí. Abre el juego en su propia pestaña.",
                  ),
                );
        } catch {
          showToast("Este navegador no permite pantalla completa aquí.");
        }
    };

export const getFocusableElements = function () {
      const a = byId("title").classList.contains("on")
        ? byId("title")
        : byId("dlg").classList.contains("on")
          ? byId("dlgp")
          : null;
      return a ? [...a.querySelectorAll("button:not([disabled]),input")] : [];
    };

export const pollGamepad = function (a) {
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
        $ = (H) => m[H] && !STATE.padPrev[H];
      (m.up || m.down || m.left || m.right || m.a || m.start) && audioEngine.init();
      const j = getFocusableElements();
      if (j.length) {
        ((STATE.inputDirs = {}), (STATE.padRepeatTimer -= a));
        let H = j.indexOf(document.activeElement);
        const L = m.up || m.left ? -1 : m.down || m.right ? 1 : 0,
          N = document.activeElement;
        if (
          (L && N && N.type === "range" && (m.left || m.right) && STATE.padRepeatTimer <= 0
            ? ((N.value = +N.value + (m.right ? 0.05 : -0.05)),
              N.dispatchEvent(new Event("input")),
              (STATE.padRepeatTimer = 0.12))
            : L &&
              STATE.padRepeatTimer <= 0 &&
              ((H = H < 0 ? 0 : (H + L + j.length) % j.length),
              j[H].focus(),
              j[H].scrollIntoView({ block: "nearest" }),
              (STATE.padRepeatTimer = 0.18),
              audioEngine.sfx("blip")),
          L || (STATE.padRepeatTimer = 0),
          $("a"))
        ) {
          const ea =
            document.activeElement && j.includes(document.activeElement)
              ? document.activeElement
              : j[0];
          ea && ea.click && ea.click();
        }
        if ($("b") && byId("dlg").classList.contains("on")) {
          const ea = byId("dlgp").querySelector(".btns .b");
          ea && ea.click();
        }
      } else
        !STATE.dialogOpen &&
          !STATE.onTitle &&
          ((STATE.inputDirs = { up: m.up, down: m.down, left: m.left, right: m.right }),
          $("a") && performAction(),
          !m.a && STATE.padPrev.a && releaseCharge(),
          ($("x") || $("rb") || $("b")) && cycleToolForward(),
          $("lb") && cycleToolBack(),
          ($("y") || $("start")) && openBag());
      STATE.padPrev = m;
    };

export const clearButtonHighlight = function () {
      document.querySelectorAll(".d.on").forEach((a) => a.classList.remove("on"));
    };

export const bindHoldButton = function (a, o, n) {
      const t = byId(a);
      (t.addEventListener("pointerdown", (s) => {
        (s.preventDefault(), audioEngine.init(), t.classList.add("on"), o());
      }),
        ["pointerup", "pointercancel", "pointerleave"].forEach((s) =>
          t.addEventListener(s, () => {
            (t.classList.remove("on"), n && n());
          }),
        ));
    };

export const showTitle = function () {
      ((STATE.onTitle = !0), generateFarm(!0), (STATE.dialogOpen = !0), byId("dlg").classList.remove("on"));
      const a = hasSave(),
        o = byId("title");
      ((o.querySelector(".tb").innerHTML =
        `${a ? '<button class="b pri" id="tC">Continuar</button>' : ""}<button class="b${a ? "" : " pri"}" id="tN">Nueva partida</button><button class="b" id="tH">Cómo jugar</button><button class="b" id="tO">Opciones</button>`),
        o.classList.add("on"),
        document.body.classList.add("ontitle"));
      const n = () => {
        (o.classList.remove("on"),
          document.body.classList.remove("ontitle"),
          (STATE.onTitle = !1),
          invalidateTerrain(),
          (STATE.butterflies = []),
          (STATE.clouds = []),
          (STATE.weatherParticles = []),
          (STATE.petals = []));
      };
      (a &&
        (byId("tC").onclick = () => {
          (audioEngine.init(),
            audioEngine.sfx("menu"),
            fadeTo("", () => {
              (n(), loadGame(), closeDialog(), showToast(`${SEASON_NAMES[STATE.game.season]} ${STATE.game.day}. ¡Bienvenido de vuelta!`));
            }));
        }),
        (byId("tN").onclick = () => {
          (audioEngine.init(), audioEngine.sfx("menu"));
          const t = () =>
            fadeTo("", () => {
              (n(),
                generateFarm(!1),
                saveGame(),
                setTimeout(
                  () =>
                    sayDialog(
                      "Doña Rosa",
                      "¡Bienvenido al valle! Tu abuelo te dejó esta granja. Limpia el campo, siembra estos nabos y ven a verme a la tienda cuando quieras.",
                      [{ t: "¡Gracias!", f: () => nameDogDialog() }],
                      ICON_URLS.rosa,
                    ),
                  500,
                ));
            });
          a
            ? (o.classList.remove("on"),
              openDialog("<h2>¿Empezar de nuevo?</h2><p>Se borrará tu partida guardada.</p>", [
                { t: "Sí, empezar", f: t },
                { t: "Volver", f: showTitle },
              ]))
            : t();
        }),
        (byId("tH").onclick = () => {
          (audioEngine.init(), o.classList.remove("on"), openHelp(!0));
        }),
        (byId("tO").onclick = () => {
          (audioEngine.init(), o.classList.remove("on"), openOptions(!0));
        }));
    };
