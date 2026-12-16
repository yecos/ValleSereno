// Paneles: tienda, bolsa, opciones y ayuda.
// Extraído de game.js; los nombres internos siguen minificados.
import { audioEngine } from '../audio/audio.js';
import { GAME_DATA } from '../data/index.js';
import { st } from '../render/color.js';
import { STATE } from '../core/store.js';
import { toggleFullscreen, showTitle } from '../core/loop-and-input.js';
import { saveGame } from '../core/save.js';
import { ICON_URLS } from '../core/caches.js';
import { byId } from '../core/canvas.js';
import { BAG_SIZES, FEED_PRICE, HEN_PRICE } from '../core/constants.js';
import { CROP_DEFS, NPC_LIST, ROSA_DIALOGUE, ROSA_SEASON_DIALOGUE, TOOLS } from '../core/content.js';
import { bagCapacity, growsInSeason, maxStamina } from '../core/helpers.js';
import { eatPowerBerry, holdItem, openAchievements } from '../systems/farm.js';
import { typewrite, showToast, bumpStat, floatText, bagCount, openDialog } from './dialogs.js';
import { heartsHtml, checkQuestProgress, iconFor, itemDisplayName, itemEnergy } from '../world/doors-and-sleep.js';
import { openMinimap } from './minimap.js';

export const openSeedShop = function () {
      const o = Object.entries(CROP_DEFS)
          .filter(([, m]) => growsInSeason(m, STATE.game.season) && !m.shop && m.kind !== "grass")
          .map(
            ([m, $]) =>
              `<div class="row"><img src="${ICON_URLS[m]}" alt=""><div><b>${$.n}</b> <span class="pr">${$.seed} G</span><small>${$.days} días${$.regrow ? " · rebrota cada " + $.regrow : ""} · vende a ${$.sell} G c/u</small></div><button class="b" data-buy="${m}" ${STATE.game.money < $.seed ? "disabled" : ""}>Comprar</button></div>`,
          )
          .join(""),
        n = `<div class="row"><img src="${ICON_URLS.feed}" alt=""><div><b>Alimento</b> <span class="pr">${FEED_PRICE} G</span><small>Una ración por gallina al día. Tienes ${STATE.game.feed}.</small></div><button class="b" data-buy="feed" ${STATE.game.money < FEED_PRICE ? "disabled" : ""}>Comprar</button></div>
  <div class="row"><img src="${ICON_URLS.hen}" alt=""><div><b>Gallina</b> <span class="pr">${HEN_PRICE} G</span><small>Pone un huevo si comió el día anterior. Tienes ${STATE.game.hens.length}/${STATE.game.coopCap || 6}.</small></div><button class="b" data-buy="hen" ${STATE.game.money < HEN_PRICE || STATE.game.hens.length + STATE.game.chicks.length >= (STATE.game.coopCap || 6) ? "disabled" : ""}>Comprar</button></div>`,
        t = BAG_SIZES[(STATE.game.bagLv || 0) + 1],
        s = [0, 3e3, 8e3][(STATE.game.bagLv || 0) + 1],
        r =
          `<div class="row"><img src="${ICON_URLS.bebida}" alt=""><div><b>Bebida energética</b> <span class="pr">150 G</span><small>+20 energía y quita cansancio.</small></div><button class="b" data-buy="bebida" ${STATE.game.money < 150 ? "disabled" : ""}>Comprar</button></div>` +
          (t
            ? `<div class="row"><img src="${ICON_URLS.mochila}" alt=""><div><b>Mochila de ${t}</b> <span class="pr">${s} G</span><small>Ahora llevas hasta ${bagCapacity()} objetos.</small></div><button class="b" data-buy="mochila" ${STATE.game.money < s ? "disabled" : ""}>Comprar</button></div>`
            : "") +
          (STATE.game.berry.rosa
            ? ""
            : `<div class="row"><img src="${ICON_URLS.baya}" alt=""><div><b>Baya de poder</b> <span class="pr">5000 G</span><small>Solo tengo una. Sube tu energía máxima.</small></div><button class="b" data-buy="baya" ${STATE.game.money < 5e3 ? "disabled" : ""}>Comprar</button></div>`);
      (openDialog(
        `<div class="say"><img class="por" src="${ICON_URLS.rosa}" alt=""><div><div class="tag">Doña Rosa</div><p class="tw"></p></div></div>
    <div class="wallet">Tienes <b>${STATE.game.money} G</b> · cada bolsa siembra 3×3</div>${o || "<p>No hay semillas esta estación.</p>"}${n}${r}`,
        [{ t: "Salir" }],
      ),
        typewrite(
          byId("dlgp").querySelector(".tw"),
          Math.random() < 0.5 ? ROSA_SEASON_DIALOGUE[STATE.game.season] : ROSA_DIALOGUE[Math.floor(Math.random() * ROSA_DIALOGUE.length)],
        ),
        byId("dlgp")
          .querySelectorAll("[data-buy]")
          .forEach(
            (m) =>
              (m.onclick = () => {
                const $ = m.dataset.buy;
                ($ === "bebida"
                  ? ((STATE.game.money -= 150), (STATE.game.bag.bebida = (STATE.game.bag.bebida || 0) + 1))
                  : $ === "mochila"
                    ? ((STATE.game.money -= [0, 3e3, 8e3][(STATE.game.bagLv || 0) + 1]),
                      (STATE.game.bagLv = (STATE.game.bagLv || 0) + 1),
                      showToast(`Ahora llevas hasta ${bagCapacity()} objetos.`))
                    : $ === "baya"
                      ? ((STATE.game.money -= 5e3), eatPowerBerry("rosa", "Doña Rosa te vendió su baya de poder."))
                      : $ === "feed"
                        ? ((STATE.game.money -= FEED_PRICE), STATE.game.feed++)
                        : $ === "hen"
                          ? ((STATE.game.money -= HEN_PRICE), STATE.game.hens.push(STATE.farmBuildings.newHen()), bumpStat("hens"))
                          : ((STATE.game.money -= CROP_DEFS[$].seed),
                            (STATE.game.seeds[$] = (STATE.game.seeds[$] || 0) + 1),
                            (STATE.game.sel = $)),
                  audioEngine.sfx("moneda"),
                  checkQuestProgress());
                const j = byId("dlgp").scrollTop;
                (openSeedShop(), (byId("dlgp").scrollTop = j));
              }),
          ));
    };

export const openBag = function () {
      audioEngine.sfx("menu");
      const a = TOOLS
          .map((s, r) =>
            STATE.game.own.includes(s.id)
              ? `<button class="slot${STATE.game.tool === r ? " sel" : ""}" data-tool="${r}"><img src="${ICON_URLS[s.id]}" alt=""><b>${s.n}</b>${STATE.game.lvl[s.id] > 1 ? `<i>${"★".repeat(STATE.game.lvl[s.id] - 1)}</i>` : s.id === "regadera" ? `<i>${STATE.game.water}</i>` : ""}</button>`
              : "",
          )
          .join(""),
        o =
          Object.entries(STATE.game.seeds)
            .filter(([, s]) => s > 0)
            .map(
              ([s, r]) =>
                `<button class="slot${STATE.game.sel === s ? " sel" : ""}${growsInSeason(CROP_DEFS[s], STATE.game.season) ? "" : " off"}" data-seed="${s}"><img src="${ICON_URLS[s]}" alt=""><b>${CROP_DEFS[s].n}</b><i>×${r}</i></button>`,
            )
            .join("") || "<p>No tienes semillas. Cómpralas con Doña Rosa.</p>",
        n = Object.entries(STATE.game.bag)
          .filter(([, s]) => s > 0)
          .map(
            ([s, r]) =>
              `<button class="slot" data-eat="${s}"><img src="${iconFor(s)}" alt=""><b>${itemDisplayName(s)}</b><i>×${r}</i></button>`,
          )
          .join(""),
        t = [
          ["madera", "Madera", STATE.game.wood],
          ["feed", "Alimento", STATE.game.feed],
          ["forraje", "Forraje (silo)", STATE.game.fodder],
          ["cobre", "Cobre", STATE.game.ores.cobre],
          ["plata", "Plata", STATE.game.ores.plata],
          ["oro", "Oro", STATE.game.ores.oro],
        ]
          .filter((s) => s[2])
          .map(
            ([s, r, m]) =>
              `<div class="slot"><img src="${ICON_URLS[s]}" alt=""><b>${r}</b><i>×${m}</i></div>`,
          )
          .join("");
      (openDialog(
        `<h2>Bolsa</h2><h3>Herramientas</h3><div class="grid">${a}</div><h3>Semillas</h3><div class="grid">${o}</div><h3>Mochila ${bagCount()}/${bagCapacity()} <small>(toca un objeto para comerlo o sacarlo)</small></h3><div class="grid">${n || "<p>Vacía. Cosecha con la Mano y deja todo en la caja roja.</p>"}</div>${t ? `<h3>Materiales</h3><div class="grid">${t}</div>` : ""}
    <p class="foot">Envíos de hoy: ${STATE.game.shipN} (${STATE.game.ship} G) · Ganado en total: ${STATE.game.total.toLocaleString("es-CO")} G · Animales: ${STATE.game.animals.length}</p>`,
        [
          { t: "Cerrar" },
          { t: "Mapa", f: openMinimap },
          { t: "Vecinos", f: openNeighbors },
          { t: "Logros", f: openAchievements },
          { t: "Opciones", f: openOptions },
          { t: "Ayuda", f: openHelp },
        ],
      ),
        byId("dlgp")
          .querySelectorAll("[data-tool]")
          .forEach(
            (s) =>
              (s.onclick = () => {
                ((STATE.game.tool = +s.dataset.tool), audioEngine.sfx("blip"), openBag());
              }),
          ),
        byId("dlgp")
          .querySelectorAll("[data-seed]")
          .forEach(
            (s) =>
              (s.onclick = () => {
                ((STATE.game.sel = s.dataset.seed), (STATE.game.tool = 3), audioEngine.sfx("blip"), openBag());
              }),
          ),
        byId("dlgp")
          .querySelectorAll("[data-eat]")
          .forEach(
            (s) =>
              (s.onclick = () => {
                const r = s.dataset.eat,
                  m = itemEnergy(r),
                  $ = {
                    t: "Sacar a la mano",
                    f: () => {
                      if (STATE.player.hold) return showToast("Ya tienes algo en las manos.");
                      (STATE.game.bag[r]--, holdItem(r));
                    },
                  };
                if (!m)
                  return openDialog(
                    `<h2>${itemDisplayName(r)}</h2><p>No se come. Puedes sacarlo para enviarlo, regalarlo o usarlo.</p>`,
                    [$, { t: "Volver", f: openBag }],
                  );
                openDialog(
                  `<h2>${itemDisplayName(r)}</h2><p>Comerlo recupera ${m} de energía${r === "bebida" ? " y quita cansancio" : ""}. Tienes ${Math.round(STATE.game.st)} de ${maxStamina()}.</p>`,
                  [
                    {
                      t: "Comer",
                      f: () => {
                        (STATE.game.bag[r]--,
                          (STATE.game.st = Math.min(maxStamina(), STATE.game.st + m)),
                          (STATE.game.fat = Math.max(0, STATE.game.fat - (r === "bebida" ? 30 : Math.round(m / 3)))),
                          audioEngine.sfx("huevo"),
                          floatText(STATE.player.x, STATE.player.y - 22, `+${m} energía`, "#a8ff8a"));
                      },
                    },
                    $,
                    { t: "Volver", f: openBag },
                  ],
                );
              }),
          ));
    };

export const openNeighbors = function () {
      const a = ["Prim.", "Ver.", "Oto.", "Inv."],
        o = GAME_DATA.romance.bdays,
        n = NPC_LIST.filter((r) => STATE.romance.isCand(r.id)),
        t = NPC_LIST.filter((r) => !STATE.romance.isCand(r.id)),
        s = (r) =>
          `<div class="rel"><img class="por" src="${ICON_URLS["npc_" + r.id]}" alt=""><div><b>${r.n}</b>${STATE.romance.hearts(r.id) || heartsHtml(r.id)}<small>🎂 ${o[r.id] ? o[r.id][1] + " " + a[o[r.id][0]] : "—"}${STATE.romance.isBday(r.id) ? " · ¡hoy!" : ""}</small></div></div>`;
      openDialog(
        `<h2>Vecinos</h2><h3>Corazones de color</h3><p class="foot">Gánate a una de ellas con charlas, regalos y sus 4 eventos. Con corazón rojo y la casa ampliada, busca la pluma azul en el supermercado.</p><div class="rels">${n.map(s).join("")}</div><h3>Amigos</h3><div class="rels">${t.map(s).join("")}</div>`,
        [{ t: "Volver", f: openBag }],
      );
    };

export const openOptions = function (a) {
      (openDialog(
        `<h2>Opciones</h2><label class="sl">Música<input type="range" id="vm" min="0" max="1" step=".05" value="${audioEngine.vol.m}"></label><label class="sl">Efectos y ambiente<input type="range" id="vs" min="0" max="1" step=".05" value="${audioEngine.vol.s}"></label>`,
        a
          ? [
              { t: "Listo", f: showTitle },
              {
                t: "Pantalla completa",
                f: () => {
                  (toggleFullscreen(), showTitle());
                },
              },
            ]
          : [
              { t: "Listo" },
              { t: "Pantalla completa", f: toggleFullscreen },
              {
                t: "Volver al título",
                f: () => {
                  (saveGame(), showTitle());
                },
              },
            ],
      ),
        (byId("vm").oninput = (o) => audioEngine.setVol(+o.target.value, null)),
        (byId("vs").oninput = (o) => {
          audioEngine.setVol(null, +o.target.value);
        }),
        (byId("vs").onchange = () => audioEngine.sfx("cosecha")));
    };

export const openHelp = function (a) {
      openDialog(
        `<h2>Cómo jugar</h2>
  <p><b>Usar</b> aplica la herramienta en la casilla marcada frente a ti, o habla con quien tengas enfrente. <b>Herr.</b> cambia de herramienta.</p>
  <ol><li>Limpia el campo: maleza con la <b>Mano</b>, rocas con el <b>Martillo</b>. Ara con la <b>Azada</b>, siembra y riega cada día.</li><li>Cosecha y deja todo en la caja roja. Te pagan al día siguiente.</li><li>Sal por el camino del este hacia el <b>pueblo</b>: herrería, ganadería, ayuntamiento, la plaza y el río.</li><li>Tus gallinas viven en el <b>gallinero</b> (esquina del campo): llénales el comedero y recoge los huevos de la paja. Las vacas y ovejas viven en el <b>establo</b>: pon forraje en su comedero; adentro las ordeñas, esquilas y cepillas. Los días de sol salen solas al potrero.</li><li>Habla con los vecinos y hazles regalos para ganar corazones.</li><li>Rompe rocas para encontrar mineral y mejora tus herramientas con Marta. Con herramientas mejoradas, <b>mantén presionado Usar</b> para trabajar un área más grande.</li><li>Lo que cosechas queda <b>en tus manos</b>: llévalo a la caja, regálalo, suéltalo o guárdalo en la mochila con Herr.</li><li>Corta ramas y tocones con el <b>hacha</b> para juntar madera, y pasto con la <b>hoz</b> para llenar el silo.</li><li>Si trabajas cansado, sube el cansancio. Báñate en las aguas termales del pueblo.</li><li>Al norte de la plaza está la <b>colina</b> (recolección y mina) y al sur, cruzando el puente, la <b>playa</b>. Al este hay un barrio con supermercado, clínica, taberna, iglesia, biblioteca y carpintería. Cada vecino sigue su propio horario.</li><li>Lucía, Elena, Valentina, Clara y Marta tienen <b>corazón de color</b>. Al subirlo vivirás sus eventos. Con corazón rojo, sus 4 eventos y la casa ampliada, compra la <b>pluma azul</b> en el supermercado y dásela para pedirle matrimonio. Revisa todo en Bolsa → Vecinos.</li><li>Con la casa completa tienes <b>cocina</b>: aprende recetas en el canal de cocina de la TV. En la colina viven los <b>duendes</b>, que trabajan en tu granja si son tus amigos, y en su lago aparece la <b>Diosa de la Cosecha</b> si le lanzas una ofrenda. Ojo con el pronóstico: en verano hay tifones y en invierno ventiscas.</li></ol>
  <p>Duerme antes de medianoche. Al final del tercer año, tu abuelo evaluará tu granja.</p>
  <p class="foot">Teclado: flechas o WASD mover, Z o Espacio usar, X/Q/E herramienta, C bolsa, F pantalla completa.<br>Mando: stick o cruceta mover, A usar, X o gatillos herramienta, Y o Start bolsa, B volver.</p>`,
        [{ t: "Entendido", f: a === !0 ? showTitle : null }],
      );
    };

export const achievementProgress = function (a) {
      return a.k === "hens" ? STATE.game.hens.length : STATE.game.stats[a.k] || 0;
    };
