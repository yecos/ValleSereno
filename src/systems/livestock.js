// Animales, pedidos, festivales e iluminación del día.
// Extraído de game.js; los nombres internos siguen minificados.
import { Q } from '../audio/audio.js';
import { STATE } from '../core/store.js';
import { $a, Dt, Hn, La, Oe, On, Ot, Pn, dr, pa, pe, q, u, ve, ye } from '../core/state.js';
import { Ke, Le, tn } from './farm.js';
import { Aa, Va, eo } from './interactions.js';
import { G, R, h, ya } from '../ui/dialogs.js';
import { D } from '../world/doors-and-sleep.js';

export const an = function () {
      const a = ["azada", "regadera", "martillo", "hoz", "hacha"]
          .map((t) => {
            const s = STATE.e.lvl[t],
              r = On[s + 1];
            return r
              ? Va(
                  pa[t],
                  `${pe.find((m) => m.id === t).n} ${r.name}`,
                  `${r.g} G + ${r.n} ${ye[r.ore].n.toLowerCase()}`,
                  `Ahora ${dr[t][s - 1]}. Tienes ${STATE.e.ores[r.ore]} ${ye[r.ore].n.toLowerCase()}.`,
                  "u_" + t,
                  STATE.e.money >= r.g && STATE.e.ores[r.ore] >= r.n,
                  "Mejorar",
                )
              : Va(
                  pa[t],
                  `${pe.find((m) => m.id === t).n} de oro`,
                  "",
                  "Nivel máximo. ¡Una joya!",
                  "x",
                  !1,
                  "Listo",
                );
          })
          .join(""),
        o = Object.keys(ye)
          .map((t) =>
            Va(
              pa[t],
              `Vender ${ye[t].n.toLowerCase()}`,
              `${ye[t].sell} G`,
              `Tienes ${STATE.e.ores[t]}.`,
              "s_" + t,
              STATE.e.ores[t] > 0,
              "Vender",
            ),
          )
          .join(""),
        n = STATE.e.own.includes("cana")
          ? ""
          : Va(
              pa.cana,
              "Caña de pescar",
              "1200 G",
              "Pesca en el estanque y el río.",
              "cana",
              STATE.e.money >= 1200,
            );
      (ya(
        `<div class="say"><img class="por" src="${pa.npc_marta}" alt=""><div><div class="tag">Herrería de Marta</div><p>Trae mineral de las rocas y te dejo las herramientas como nuevas.</p></div></div><div class="wallet">Tienes <b>${STATE.e.money} G</b> · Cobre ${STATE.e.ores.cobre} · Plata ${STATE.e.ores.plata} · Oro ${STATE.e.ores.oro}</div>${a}${n}<h3>Vender mineral</h3>${o}`,
        [{ t: "Salir" }],
      ),
        eo((t) => {
          if (t.startsWith("u_")) {
            const s = t.slice(2),
              r = On[STATE.e.lvl[s] + 1];
            ((STATE.e.money -= r.g),
              (STATE.e.ores[r.ore] -= r.n),
              STATE.e.lvl[s]++,
              s === "regadera" && (STATE.e.water = Dt[STATE.e.lvl.regadera]),
              Q.sfx("martillo"),
              G(`¡${pe.find((m) => m.id === s).n} mejorada!`));
          } else if (t.startsWith("s_")) {
            const s = t.slice(2);
            (STATE.e.ores[s]--, (STATE.e.money += ye[s].sell), (STATE.e.total += ye[s].sell));
          } else t === "cana" && ((STATE.e.money -= 1200), STATE.e.own.push("cana"));
        }, an));
    };

export const en = function () {
      const a = STATE.e.animals.length >= (STATE.e.barnCap || 6),
        o =
          Va(
            pa.vaca,
            "Vaca",
            "4000 G",
            `Da leche cada día si comió. Tienes ${STATE.e.animals.filter((n) => n.type === "vaca").length}.`,
            "vaca",
            STATE.e.money >= 4e3 && !a,
          ) +
          Va(
            pa.oveja,
            "Oveja",
            "3000 G",
            `Da lana cada 3 días si come. Tienes ${STATE.e.animals.filter((n) => n.type === "oveja").length}.`,
            "oveja",
            STATE.e.money >= 3e3 && !a,
          ) +
          Va(
            pa.forraje,
            "Forraje ×5",
            "100 G",
            `Una ración por animal al día. Tienes ${STATE.e.fodder}.`,
            "f5",
            STATE.e.money >= 100,
          ) +
          Va(pa.forraje, "Forraje ×20", "380 G", "Precio de mayorista.", "f20", STATE.e.money >= 380) +
          (STATE.e.own.includes("ordenadora")
            ? ""
            : Va(
                pa.ordenadora,
                "Ordeñadora",
                "1500 G",
                "Para ordeñar las vacas.",
                "ordenadora",
                STATE.e.money >= 1500,
              )) +
          (STATE.e.own.includes("tijeras")
            ? ""
            : Va(
                pa.tijeras,
                "Tijeras",
                "1500 G",
                "Para esquilar las ovejas.",
                "tijeras",
                STATE.e.money >= 1500,
              )) +
          (STATE.e.own.includes("cepillo")
            ? ""
            : Va(
                pa.cepillo,
                "Cepillo",
                "800 G",
                "Cepilla vacas, ovejas y tu caballo cada día.",
                "cepillo",
                STATE.e.money >= 800,
              )) +
          Va(
            pa.medicina,
            "Medicina",
            "1000 G",
            `Cura animales enfermos. Tienes ${STATE.e.bag.medicina || 0}.`,
            "medicina",
            STATE.e.money >= 1e3,
          ) +
          Va(
            pa.pasto,
            "Semillas de pasto",
            "500 G",
            "Siembra pasto en el campo y córtalo con la hoz: llena el silo.",
            "pasto",
            STATE.e.money >= 500 && STATE.e.season < 3,
          );
      (ya(
        `<div class="say"><img class="por" src="${pa.npc_julian}" alt=""><div><div class="tag">Ganadería de Julián</div><p>${a ? "Tu potrero está lleno: máximo 6 animales." : "Los animales viven en tu establo y salen al potrero los días de sol."}</p></div></div><div class="wallet">Tienes <b>${STATE.e.money} G</b></div>${o}`,
        [{ t: "Salir" }],
      ),
        eo((n) => {
          n === "vaca" || n === "oveja"
            ? ((STATE.e.money -= n === "vaca" ? 4e3 : 3e3),
              STATE.e.animals.push(Aa(n)),
              G(`¡Llegó ${STATE.e.animals[STATE.e.animals.length - 1].name} a tu establo!`))
            : n === "f5"
              ? ((STATE.e.money -= 100), (STATE.e.fodder += 5))
              : n === "f20"
                ? ((STATE.e.money -= 380), (STATE.e.fodder += 20))
                : n === "medicina"
                  ? ((STATE.e.money -= 1e3), (STATE.e.bag.medicina = (STATE.e.bag.medicina || 0) + 1))
                  : n === "pasto"
                    ? ((STATE.e.money -= 500), (STATE.e.seeds.pasto = (STATE.e.seeds.pasto || 0) + 1))
                    : ((STATE.e.money -= n === "cepillo" ? 800 : 1500),
                      STATE.e.own.push(n),
                      G(`Compraste ${pe.find((t) => t.id === n).n}. Selecciónala con Herr.`));
        }, en));
    };

export const is = function () {
      const a = Hn[(STATE.e.house || 0) + 1];
      a &&
        Va(
          pa.casa,
          a.t,
          `${a.g} G + ${a.wood} madera`,
          `${a.d} Tienes ${STATE.e.wood} de madera: córtala con el hacha.`,
          "casa",
          STATE.e.money >= a.g && STATE.e.wood >= a.wood,
          "Encargar",
        );
      const o = Ot.map(
        (n) =>
          `<li><b>${n.n}</b>: ${Oe[n.s]} ${n.d}, ${n.h[0]}:00 a ${n.h[1]}:00 en la plaza.</li>`,
      ).join("");
      ya(
        `<div class="say"><img class="por" src="${pa.npc_ernesto}" alt=""><div><div class="tag">Ayuntamiento</div><p>¿En qué te puedo ayudar, vecino?</p></div></div><div class="wallet">Tienes <b>${STATE.e.money} G</b></div><h3>Proyectos para tu casa</h3><p>Ahora las ampliaciones las hace Gonzalo en la carpintería del barrio.</p><h3>Festivales del año</h3><ul class="cal">${o}</ul>`,
        [{ t: "Salir" }, { t: "Logros", f: tn }],
      );
    };

export const So = function () {
      return STATE.e && Ot.find((a) => a.s === STATE.e.season && a.d === STATE.e.day);
    };

export const on = function () {
      for (let a = 0; a < 120; a++) {
        const o = (STATE.e.season + Math.floor((STATE.e.day - 1 + a) / 30)) % 4,
          n = ((STATE.e.day - 1 + a) % 30) + 1,
          t = Ot.find((s) => s.s === o && s.d === n);
        if (t) return { f: t, k: a };
      }
      return null;
    };

export const cs = function () {
      const a = So();
      if (!a || STATE.e.scene !== "farm" || STATE.Oa) return;
      const o = STATE.e.min / 60,
        n = a.id + STATE.e.year,
        t = Math.floor(STATE.C.x / u),
        s = Math.floor(STATE.C.y / u);
      if (o < a.h[0] || o >= a.h[1] || STATE.e.fest[n] || !Pn(t, s)) return;
      ((STATE.e.fest[n] = 1), R("fests"));
      const r = () => {
        Le();
      };
      if (a.id === "flores") {
        (ve.forEach(($) => D($.id, 5)),
          setTimeout(() => Ke("flores", "En la corona de flores había una baya de poder."), 4e3));
        const m = ["pepino", "papa"][STATE.e.year % 2];
        ((STATE.e.seeds[m] = (STATE.e.seeds[m] || 0) + 2),
          h(
            "Lucía",
            `¡Bienvenido al Festival de las Flores! La plaza entera huele a primavera. Toma, dos bolsas de ${La[m].n.toLowerCase()} para tu campo. ¡Y gracias por venir!`,
            [{ t: "¡Qué lindo!", f: r }],
            pa.npc_lucia,
          ));
      } else if (a.id === "fuegos")
        (ve.forEach((m) => D(m.id, 5)),
          (STATE.at = 30),
          h(
            "Don Ernesto",
            "¡Atención, vecinos! Como cada verano… ¡miren el cielo! Que empiecen los fuegos artificiales.",
            [{ t: "¡Ooooh!", f: r }],
            pa.npc_ernesto,
          ));
      else if (a.id === "cosecha") {
        const m = STATE.e.seasonShip || 0,
          $ = m >= 60 ? 3e3 : m >= 25 ? 1500 : 500,
          j =
            m >= 60
              ? "el primer lugar"
              : m >= 25
                ? "el segundo lugar"
                : "el premio de participación";
        ((STATE.e.money += $),
          h(
            "Don Ernesto",
            `En esta temporada enviaste ${m} productos. ¡El jurado te da ${j}! Aquí tienes ${$} G.`,
            [
              {
                t: "¡Gracias!",
                f: () => {
                  (Q.sfx("moneda"), r());
                },
              },
            ],
            pa.npc_ernesto,
          ));
      } else if (a.id !== "estrellas") STATE.Ba.festival(a, r) || r();
      else {
        const m = ve.slice().sort(($, j) => (STATE.e.fr[j.id] || 0) - (STATE.e.fr[$.id] || 0))[0];
        (D(m.id, 10),
          (STATE.e.bag.pastel = (STATE.e.bag.pastel || 0) + 1),
          h(
            m.n,
            "La Noche de Estrellas es para pasarla con quien uno quiere. Te traje un pastel que hice para ti. Mira esas estrellas…",
            [{ t: "Gracias, de verdad", f: r }],
            pa["npc_" + m.id],
          ));
      }
      Q.sfx("mision");
    };

export const fs = function (a) {
      if (STATE.at > 0 && ((STATE.at -= a), (STATE.Ht -= a), STATE.Ht <= 0)) {
        STATE.Ht = 0.5 + Math.random() * 0.7;
        const o = (39 + Math.random() * 10) * u,
          n = (2 + Math.random() * 5) * u,
          t = ["#ff6a8a", "#ffd25a", "#8ad0ff", "#a8ff8a", "#ffffff", "#ff9a4a"][
            Math.floor(Math.random() * 6)
          ];
        for (let s = 0; s < 48; s++) {
          const r = (s / 48) * 6.283,
            m = 26 + Math.random() * 22;
          STATE.go.push({
            x: o,
            y: n,
            vx: Math.cos(r) * m,
            vy: Math.sin(r) * m,
            l: 0,
            m: 1.4 + Math.random() * 0.8,
            col: t,
          });
        }
        Q.sfx("roca");
      }
      for (const o of STATE.go)
        ((o.l += a), (o.vy += 18 * a), (o.vx *= 0.985), (o.x += o.vx * a), (o.y += o.vy * a));
      STATE.go = STATE.go.filter((o) => o.l < o.m);
    };

export const ds = function () {
      if (STATE.go.length) {
        (q.setTransform(1, 0, 0, 1, 0, 0), (q.globalCompositeOperation = "lighter"));
        for (const a of STATE.go) {
          const o = 1 - a.l / a.m,
            n = (a.x - $a.x) * STATE.ca,
            t = (a.y - $a.y) * STATE.ca;
          ((q.fillStyle = a.col),
            (q.globalAlpha = o),
            q.fillRect(n, t, STATE.ca * 1.6, STATE.ca * 1.6),
            (q.globalAlpha = o * 0.3),
            q.fillRect(n - STATE.ca * 1.5, t - STATE.ca * 1.5, STATE.ca * 4.6, STATE.ca * 4.6),
            (q.globalAlpha = o * 0.5),
            q.fillRect(n - a.vx * STATE.ca * 0.05, t - a.vy * STATE.ca * 0.05, STATE.ca, STATE.ca));
        }
        ((q.globalAlpha = 1), (q.globalCompositeOperation = "source-over"));
      }
    };
