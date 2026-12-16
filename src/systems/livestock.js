// Animales, pedidos, festivales e iluminación del día.
// Extraído de game.js; los nombres internos siguen minificados.
import { audioEngine } from '../audio/audio.js';
import { STATE } from '../core/store.js';
import { ICON_URLS } from '../core/caches.js';
import { camera, gameCtx } from '../core/canvas.js';
import { SEASON_NAMES, TILE, WATER_CAPACITY } from '../core/constants.js';
import { CROP_DEFS, FESTIVALS, HOUSE_UPGRADES, NPC_LIST, ORES, TOOLS, TOOL_UPGRADE_COSTS, TOOL_UPGRADE_TEXT } from '../core/content.js';
import { inPlaza } from '../core/helpers.js';
import { eatPowerBerry, checkAchievements, openAchievements } from './farm.js';
import { newAnimal, shopRowHtml, bindShopButtons } from './interactions.js';
import { showToast, bumpStat, sayDialog, openDialog } from '../ui/dialogs.js';
import { addFriendship } from '../world/doors-and-sleep.js';

export const openForge = function () {
      const a = ["azada", "regadera", "martillo", "hoz", "hacha"]
          .map((t) => {
            const s = STATE.game.lvl[t],
              r = TOOL_UPGRADE_COSTS[s + 1];
            return r
              ? shopRowHtml(
                  ICON_URLS[t],
                  `${TOOLS.find((m) => m.id === t).n} ${r.name}`,
                  `${r.g} G + ${r.n} ${ORES[r.ore].n.toLowerCase()}`,
                  `Ahora ${TOOL_UPGRADE_TEXT[t][s - 1]}. Tienes ${STATE.game.ores[r.ore]} ${ORES[r.ore].n.toLowerCase()}.`,
                  "u_" + t,
                  STATE.game.money >= r.g && STATE.game.ores[r.ore] >= r.n,
                  "Mejorar",
                )
              : shopRowHtml(
                  ICON_URLS[t],
                  `${TOOLS.find((m) => m.id === t).n} de oro`,
                  "",
                  "Nivel máximo. ¡Una joya!",
                  "x",
                  !1,
                  "Listo",
                );
          })
          .join(""),
        o = Object.keys(ORES)
          .map((t) =>
            shopRowHtml(
              ICON_URLS[t],
              `Vender ${ORES[t].n.toLowerCase()}`,
              `${ORES[t].sell} G`,
              `Tienes ${STATE.game.ores[t]}.`,
              "s_" + t,
              STATE.game.ores[t] > 0,
              "Vender",
            ),
          )
          .join(""),
        n = STATE.game.own.includes("cana")
          ? ""
          : shopRowHtml(
              ICON_URLS.cana,
              "Caña de pescar",
              "1200 G",
              "Pesca en el estanque y el río.",
              "cana",
              STATE.game.money >= 1200,
            );
      (openDialog(
        `<div class="say"><img class="por" src="${ICON_URLS.npc_marta}" alt=""><div><div class="tag">Herrería de Marta</div><p>Trae mineral de las rocas y te dejo las herramientas como nuevas.</p></div></div><div class="wallet">Tienes <b>${STATE.game.money} G</b> · Cobre ${STATE.game.ores.cobre} · Plata ${STATE.game.ores.plata} · Oro ${STATE.game.ores.oro}</div>${a}${n}<h3>Vender mineral</h3>${o}`,
        [{ t: "Salir" }],
      ),
        bindShopButtons((t) => {
          if (t.startsWith("u_")) {
            const s = t.slice(2),
              r = TOOL_UPGRADE_COSTS[STATE.game.lvl[s] + 1];
            ((STATE.game.money -= r.g),
              (STATE.game.ores[r.ore] -= r.n),
              STATE.game.lvl[s]++,
              s === "regadera" && (STATE.game.water = WATER_CAPACITY[STATE.game.lvl.regadera]),
              audioEngine.sfx("martillo"),
              showToast(`¡${TOOLS.find((m) => m.id === s).n} mejorada!`));
          } else if (t.startsWith("s_")) {
            const s = t.slice(2);
            (STATE.game.ores[s]--, (STATE.game.money += ORES[s].sell), (STATE.game.total += ORES[s].sell));
          } else t === "cana" && ((STATE.game.money -= 1200), STATE.game.own.push("cana"));
        }, openForge));
    };

export const openRanch = function () {
      const a = STATE.game.animals.length >= (STATE.game.barnCap || 6),
        o =
          shopRowHtml(
            ICON_URLS.vaca,
            "Vaca",
            "4000 G",
            `Da leche cada día si comió. Tienes ${STATE.game.animals.filter((n) => n.type === "vaca").length}.`,
            "vaca",
            STATE.game.money >= 4e3 && !a,
          ) +
          shopRowHtml(
            ICON_URLS.oveja,
            "Oveja",
            "3000 G",
            `Da lana cada 3 días si come. Tienes ${STATE.game.animals.filter((n) => n.type === "oveja").length}.`,
            "oveja",
            STATE.game.money >= 3e3 && !a,
          ) +
          shopRowHtml(
            ICON_URLS.forraje,
            "Forraje ×5",
            "100 G",
            `Una ración por animal al día. Tienes ${STATE.game.fodder}.`,
            "f5",
            STATE.game.money >= 100,
          ) +
          shopRowHtml(ICON_URLS.forraje, "Forraje ×20", "380 G", "Precio de mayorista.", "f20", STATE.game.money >= 380) +
          (STATE.game.own.includes("ordenadora")
            ? ""
            : shopRowHtml(
                ICON_URLS.ordenadora,
                "Ordeñadora",
                "1500 G",
                "Para ordeñar las vacas.",
                "ordenadora",
                STATE.game.money >= 1500,
              )) +
          (STATE.game.own.includes("tijeras")
            ? ""
            : shopRowHtml(
                ICON_URLS.tijeras,
                "Tijeras",
                "1500 G",
                "Para esquilar las ovejas.",
                "tijeras",
                STATE.game.money >= 1500,
              )) +
          (STATE.game.own.includes("cepillo")
            ? ""
            : shopRowHtml(
                ICON_URLS.cepillo,
                "Cepillo",
                "800 G",
                "Cepilla vacas, ovejas y tu caballo cada día.",
                "cepillo",
                STATE.game.money >= 800,
              )) +
          shopRowHtml(
            ICON_URLS.medicina,
            "Medicina",
            "1000 G",
            `Cura animales enfermos. Tienes ${STATE.game.bag.medicina || 0}.`,
            "medicina",
            STATE.game.money >= 1e3,
          ) +
          shopRowHtml(
            ICON_URLS.pasto,
            "Semillas de pasto",
            "500 G",
            "Siembra pasto en el campo y córtalo con la hoz: llena el silo.",
            "pasto",
            STATE.game.money >= 500 && STATE.game.season < 3,
          );
      (openDialog(
        `<div class="say"><img class="por" src="${ICON_URLS.npc_julian}" alt=""><div><div class="tag">Ganadería de Julián</div><p>${a ? "Tu potrero está lleno: máximo 6 animales." : "Los animales viven en tu establo y salen al potrero los días de sol."}</p></div></div><div class="wallet">Tienes <b>${STATE.game.money} G</b></div>${o}`,
        [{ t: "Salir" }],
      ),
        bindShopButtons((n) => {
          n === "vaca" || n === "oveja"
            ? ((STATE.game.money -= n === "vaca" ? 4e3 : 3e3),
              STATE.game.animals.push(newAnimal(n)),
              showToast(`¡Llegó ${STATE.game.animals[STATE.game.animals.length - 1].name} a tu establo!`))
            : n === "f5"
              ? ((STATE.game.money -= 100), (STATE.game.fodder += 5))
              : n === "f20"
                ? ((STATE.game.money -= 380), (STATE.game.fodder += 20))
                : n === "medicina"
                  ? ((STATE.game.money -= 1e3), (STATE.game.bag.medicina = (STATE.game.bag.medicina || 0) + 1))
                  : n === "pasto"
                    ? ((STATE.game.money -= 500), (STATE.game.seeds.pasto = (STATE.game.seeds.pasto || 0) + 1))
                    : ((STATE.game.money -= n === "cepillo" ? 800 : 1500),
                      STATE.game.own.push(n),
                      showToast(`Compraste ${TOOLS.find((t) => t.id === n).n}. Selecciónala con Herr.`));
        }, openRanch));
    };

export const openTownHall = function () {
      const a = HOUSE_UPGRADES[(STATE.game.house || 0) + 1];
      a &&
        shopRowHtml(
          ICON_URLS.casa,
          a.t,
          `${a.g} G + ${a.wood} madera`,
          `${a.d} Tienes ${STATE.game.wood} de madera: córtala con el hacha.`,
          "casa",
          STATE.game.money >= a.g && STATE.game.wood >= a.wood,
          "Encargar",
        );
      const o = FESTIVALS.map(
        (n) =>
          `<li><b>${n.n}</b>: ${SEASON_NAMES[n.s]} ${n.d}, ${n.h[0]}:00 a ${n.h[1]}:00 en la plaza.</li>`,
      ).join("");
      openDialog(
        `<div class="say"><img class="por" src="${ICON_URLS.npc_ernesto}" alt=""><div><div class="tag">Ayuntamiento</div><p>¿En qué te puedo ayudar, vecino?</p></div></div><div class="wallet">Tienes <b>${STATE.game.money} G</b></div><h3>Proyectos para tu casa</h3><p>Ahora las ampliaciones las hace Gonzalo en la carpintería del barrio.</p><h3>Festivales del año</h3><ul class="cal">${o}</ul>`,
        [{ t: "Salir" }, { t: "Logros", f: openAchievements }],
      );
    };

export const todaysFestival = function () {
      return STATE.game && FESTIVALS.find((a) => a.s === STATE.game.season && a.d === STATE.game.day);
    };

export const nextFestival = function () {
      for (let a = 0; a < 120; a++) {
        const o = (STATE.game.season + Math.floor((STATE.game.day - 1 + a) / 30)) % 4,
          n = ((STATE.game.day - 1 + a) % 30) + 1,
          t = FESTIVALS.find((s) => s.s === o && s.d === n);
        if (t) return { f: t, k: a };
      }
      return null;
    };

export const checkFestivalStart = function () {
      const a = todaysFestival();
      if (!a || STATE.game.scene !== "farm" || STATE.onTitle) return;
      const o = STATE.game.min / 60,
        n = a.id + STATE.game.year,
        t = Math.floor(STATE.player.x / TILE),
        s = Math.floor(STATE.player.y / TILE);
      if (o < a.h[0] || o >= a.h[1] || STATE.game.fest[n] || !inPlaza(t, s)) return;
      ((STATE.game.fest[n] = 1), bumpStat("fests"));
      const r = () => {
        checkAchievements();
      };
      if (a.id === "flores") {
        (NPC_LIST.forEach(($) => addFriendship($.id, 5)),
          setTimeout(() => eatPowerBerry("flores", "En la corona de flores había una baya de poder."), 4e3));
        const m = ["pepino", "papa"][STATE.game.year % 2];
        ((STATE.game.seeds[m] = (STATE.game.seeds[m] || 0) + 2),
          sayDialog(
            "Lucía",
            `¡Bienvenido al Festival de las Flores! La plaza entera huele a primavera. Toma, dos bolsas de ${CROP_DEFS[m].n.toLowerCase()} para tu campo. ¡Y gracias por venir!`,
            [{ t: "¡Qué lindo!", f: r }],
            ICON_URLS.npc_lucia,
          ));
      } else if (a.id === "fuegos")
        (NPC_LIST.forEach((m) => addFriendship(m.id, 5)),
          (STATE.fireworkTime = 30),
          sayDialog(
            "Don Ernesto",
            "¡Atención, vecinos! Como cada verano… ¡miren el cielo! Que empiecen los fuegos artificiales.",
            [{ t: "¡Ooooh!", f: r }],
            ICON_URLS.npc_ernesto,
          ));
      else if (a.id === "cosecha") {
        const m = STATE.game.seasonShip || 0,
          $ = m >= 60 ? 3e3 : m >= 25 ? 1500 : 500,
          j =
            m >= 60
              ? "el primer lugar"
              : m >= 25
                ? "el segundo lugar"
                : "el premio de participación";
        ((STATE.game.money += $),
          sayDialog(
            "Don Ernesto",
            `En esta temporada enviaste ${m} productos. ¡El jurado te da ${j}! Aquí tienes ${$} G.`,
            [
              {
                t: "¡Gracias!",
                f: () => {
                  (audioEngine.sfx("moneda"), r());
                },
              },
            ],
            ICON_URLS.npc_ernesto,
          ));
      } else if (a.id !== "estrellas") STATE.phase4.festival(a, r) || r();
      else {
        const m = NPC_LIST.slice().sort(($, j) => (STATE.game.fr[j.id] || 0) - (STATE.game.fr[$.id] || 0))[0];
        (addFriendship(m.id, 10),
          (STATE.game.bag.pastel = (STATE.game.bag.pastel || 0) + 1),
          sayDialog(
            m.n,
            "La Noche de Estrellas es para pasarla con quien uno quiere. Te traje un pastel que hice para ti. Mira esas estrellas…",
            [{ t: "Gracias, de verdad", f: r }],
            ICON_URLS["npc_" + m.id],
          ));
      }
      audioEngine.sfx("mision");
    };

export const updateFireworks = function (a) {
      if (STATE.fireworkTime > 0 && ((STATE.fireworkTime -= a), (STATE.fireworkTimer -= a), STATE.fireworkTimer <= 0)) {
        STATE.fireworkTimer = 0.5 + Math.random() * 0.7;
        const o = (39 + Math.random() * 10) * TILE,
          n = (2 + Math.random() * 5) * TILE,
          t = ["#ff6a8a", "#ffd25a", "#8ad0ff", "#a8ff8a", "#ffffff", "#ff9a4a"][
            Math.floor(Math.random() * 6)
          ];
        for (let s = 0; s < 48; s++) {
          const r = (s / 48) * 6.283,
            m = 26 + Math.random() * 22;
          STATE.fireworks.push({
            x: o,
            y: n,
            vx: Math.cos(r) * m,
            vy: Math.sin(r) * m,
            l: 0,
            m: 1.4 + Math.random() * 0.8,
            col: t,
          });
        }
        audioEngine.sfx("roca");
      }
      for (const o of STATE.fireworks)
        ((o.l += a), (o.vy += 18 * a), (o.vx *= 0.985), (o.x += o.vx * a), (o.y += o.vy * a));
      STATE.fireworks = STATE.fireworks.filter((o) => o.l < o.m);
    };

export const drawFireworks = function () {
      if (STATE.fireworks.length) {
        (gameCtx.setTransform(1, 0, 0, 1, 0, 0), (gameCtx.globalCompositeOperation = "lighter"));
        for (const a of STATE.fireworks) {
          const o = 1 - a.l / a.m,
            n = (a.x - camera.x) * STATE.zoom,
            t = (a.y - camera.y) * STATE.zoom;
          ((gameCtx.fillStyle = a.col),
            (gameCtx.globalAlpha = o),
            gameCtx.fillRect(n, t, STATE.zoom * 1.6, STATE.zoom * 1.6),
            (gameCtx.globalAlpha = o * 0.3),
            gameCtx.fillRect(n - STATE.zoom * 1.5, t - STATE.zoom * 1.5, STATE.zoom * 4.6, STATE.zoom * 4.6),
            (gameCtx.globalAlpha = o * 0.5),
            gameCtx.fillRect(n - a.vx * STATE.zoom * 0.05, t - a.vy * STATE.zoom * 0.05, STATE.zoom, STATE.zoom));
        }
        ((gameCtx.globalAlpha = 1), (gameCtx.globalCompositeOperation = "source-over"));
      }
    };
