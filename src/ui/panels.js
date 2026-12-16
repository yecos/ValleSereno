// Paneles: tienda, bolsa, opciones y ayuda.
// Extraído de game.js; los nombres internos siguen minificados.
import { Q } from '../audio/audio.js';
import { Za } from '../data/index.js';
import { st } from '../render/color.js';
import { STATE } from '../core/store.js';
import { jt, lo } from '../core/loop-and-input.js';
import { k } from '../core/save.js';
import { $e, Bn, Do, La, Ma, Po, Tt, cr, pa, pe, qt, ve, zn } from '../core/state.js';
import { Ke, Pe, tn } from '../systems/farm.js';
import { F, G, R, U, va, ya } from './dialogs.js';
import { O, i, ia, oa, sa } from '../world/doors-and-sleep.js';

export const w = function () {
      const o = Object.entries(La)
          .filter(([, m]) => Po(m, STATE.e.season) && !m.shop && m.kind !== "grass")
          .map(
            ([m, $]) =>
              `<div class="row"><img src="${pa[m]}" alt=""><div><b>${$.n}</b> <span class="pr">${$.seed} G</span><small>${$.days} días${$.regrow ? " · rebrota cada " + $.regrow : ""} · vende a ${$.sell} G c/u</small></div><button class="b" data-buy="${m}" ${STATE.e.money < $.seed ? "disabled" : ""}>Comprar</button></div>`,
          )
          .join(""),
        n = `<div class="row"><img src="${pa.feed}" alt=""><div><b>Alimento</b> <span class="pr">${Tt} G</span><small>Una ración por gallina al día. Tienes ${STATE.e.feed}.</small></div><button class="b" data-buy="feed" ${STATE.e.money < Tt ? "disabled" : ""}>Comprar</button></div>
  <div class="row"><img src="${pa.hen}" alt=""><div><b>Gallina</b> <span class="pr">${qt} G</span><small>Pone un huevo si comió el día anterior. Tienes ${STATE.e.hens.length}/${STATE.e.coopCap || 6}.</small></div><button class="b" data-buy="hen" ${STATE.e.money < qt || STATE.e.hens.length + STATE.e.chicks.length >= (STATE.e.coopCap || 6) ? "disabled" : ""}>Comprar</button></div>`,
        t = Bn[(STATE.e.bagLv || 0) + 1],
        s = [0, 3e3, 8e3][(STATE.e.bagLv || 0) + 1],
        r =
          `<div class="row"><img src="${pa.bebida}" alt=""><div><b>Bebida energética</b> <span class="pr">150 G</span><small>+20 energía y quita cansancio.</small></div><button class="b" data-buy="bebida" ${STATE.e.money < 150 ? "disabled" : ""}>Comprar</button></div>` +
          (t
            ? `<div class="row"><img src="${pa.mochila}" alt=""><div><b>Mochila de ${t}</b> <span class="pr">${s} G</span><small>Ahora llevas hasta ${Do()} objetos.</small></div><button class="b" data-buy="mochila" ${STATE.e.money < s ? "disabled" : ""}>Comprar</button></div>`
            : "") +
          (STATE.e.berry.rosa
            ? ""
            : `<div class="row"><img src="${pa.baya}" alt=""><div><b>Baya de poder</b> <span class="pr">5000 G</span><small>Solo tengo una. Sube tu energía máxima.</small></div><button class="b" data-buy="baya" ${STATE.e.money < 5e3 ? "disabled" : ""}>Comprar</button></div>`);
      (ya(
        `<div class="say"><img class="por" src="${pa.rosa}" alt=""><div><div class="tag">Doña Rosa</div><p class="tw"></p></div></div>
    <div class="wallet">Tienes <b>${STATE.e.money} G</b> · cada bolsa siembra 3×3</div>${o || "<p>No hay semillas esta estación.</p>"}${n}${r}`,
        [{ t: "Salir" }],
      ),
        F(
          Ma("dlgp").querySelector(".tw"),
          Math.random() < 0.5 ? cr[STATE.e.season] : zn[Math.floor(Math.random() * zn.length)],
        ),
        Ma("dlgp")
          .querySelectorAll("[data-buy]")
          .forEach(
            (m) =>
              (m.onclick = () => {
                const $ = m.dataset.buy;
                ($ === "bebida"
                  ? ((STATE.e.money -= 150), (STATE.e.bag.bebida = (STATE.e.bag.bebida || 0) + 1))
                  : $ === "mochila"
                    ? ((STATE.e.money -= [0, 3e3, 8e3][(STATE.e.bagLv || 0) + 1]),
                      (STATE.e.bagLv = (STATE.e.bagLv || 0) + 1),
                      G(`Ahora llevas hasta ${Do()} objetos.`))
                    : $ === "baya"
                      ? ((STATE.e.money -= 5e3), Ke("rosa", "Doña Rosa te vendió su baya de poder."))
                      : $ === "feed"
                        ? ((STATE.e.money -= Tt), STATE.e.feed++)
                        : $ === "hen"
                          ? ((STATE.e.money -= qt), STATE.e.hens.push(STATE.se.newHen()), R("hens"))
                          : ((STATE.e.money -= La[$].seed),
                            (STATE.e.seeds[$] = (STATE.e.seeds[$] || 0) + 1),
                            (STATE.e.sel = $)),
                  Q.sfx("moneda"),
                  i());
                const j = Ma("dlgp").scrollTop;
                (w(), (Ma("dlgp").scrollTop = j));
              }),
          ));
    };

export const P = function () {
      Q.sfx("menu");
      const a = pe
          .map((s, r) =>
            STATE.e.own.includes(s.id)
              ? `<button class="slot${STATE.e.tool === r ? " sel" : ""}" data-tool="${r}"><img src="${pa[s.id]}" alt=""><b>${s.n}</b>${STATE.e.lvl[s.id] > 1 ? `<i>${"★".repeat(STATE.e.lvl[s.id] - 1)}</i>` : s.id === "regadera" ? `<i>${STATE.e.water}</i>` : ""}</button>`
              : "",
          )
          .join(""),
        o =
          Object.entries(STATE.e.seeds)
            .filter(([, s]) => s > 0)
            .map(
              ([s, r]) =>
                `<button class="slot${STATE.e.sel === s ? " sel" : ""}${Po(La[s], STATE.e.season) ? "" : " off"}" data-seed="${s}"><img src="${pa[s]}" alt=""><b>${La[s].n}</b><i>×${r}</i></button>`,
            )
            .join("") || "<p>No tienes semillas. Cómpralas con Doña Rosa.</p>",
        n = Object.entries(STATE.e.bag)
          .filter(([, s]) => s > 0)
          .map(
            ([s, r]) =>
              `<button class="slot" data-eat="${s}"><img src="${ia(s)}" alt=""><b>${oa(s)}</b><i>×${r}</i></button>`,
          )
          .join(""),
        t = [
          ["madera", "Madera", STATE.e.wood],
          ["feed", "Alimento", STATE.e.feed],
          ["forraje", "Forraje (silo)", STATE.e.fodder],
          ["cobre", "Cobre", STATE.e.ores.cobre],
          ["plata", "Plata", STATE.e.ores.plata],
          ["oro", "Oro", STATE.e.ores.oro],
        ]
          .filter((s) => s[2])
          .map(
            ([s, r, m]) =>
              `<div class="slot"><img src="${pa[s]}" alt=""><b>${r}</b><i>×${m}</i></div>`,
          )
          .join("");
      (ya(
        `<h2>Bolsa</h2><h3>Herramientas</h3><div class="grid">${a}</div><h3>Semillas</h3><div class="grid">${o}</div><h3>Mochila ${va()}/${Do()} <small>(toca un objeto para comerlo o sacarlo)</small></h3><div class="grid">${n || "<p>Vacía. Cosecha con la Mano y deja todo en la caja roja.</p>"}</div>${t ? `<h3>Materiales</h3><div class="grid">${t}</div>` : ""}
    <p class="foot">Envíos de hoy: ${STATE.e.shipN} (${STATE.e.ship} G) · Ganado en total: ${STATE.e.total.toLocaleString("es-CO")} G · Animales: ${STATE.e.animals.length}</p>`,
        [
          { t: "Cerrar" },
          { t: "Vecinos", f: aa },
          { t: "Logros", f: tn },
          { t: "Opciones", f: na },
          { t: "Ayuda", f: ha },
        ],
      ),
        Ma("dlgp")
          .querySelectorAll("[data-tool]")
          .forEach(
            (s) =>
              (s.onclick = () => {
                ((STATE.e.tool = +s.dataset.tool), Q.sfx("blip"), P());
              }),
          ),
        Ma("dlgp")
          .querySelectorAll("[data-seed]")
          .forEach(
            (s) =>
              (s.onclick = () => {
                ((STATE.e.sel = s.dataset.seed), (STATE.e.tool = 3), Q.sfx("blip"), P());
              }),
          ),
        Ma("dlgp")
          .querySelectorAll("[data-eat]")
          .forEach(
            (s) =>
              (s.onclick = () => {
                const r = s.dataset.eat,
                  m = sa(r),
                  $ = {
                    t: "Sacar a la mano",
                    f: () => {
                      if (STATE.C.hold) return G("Ya tienes algo en las manos.");
                      (STATE.e.bag[r]--, Pe(r));
                    },
                  };
                if (!m)
                  return ya(
                    `<h2>${oa(r)}</h2><p>No se come. Puedes sacarlo para enviarlo, regalarlo o usarlo.</p>`,
                    [$, { t: "Volver", f: P }],
                  );
                ya(
                  `<h2>${oa(r)}</h2><p>Comerlo recupera ${m} de energía${r === "bebida" ? " y quita cansancio" : ""}. Tienes ${Math.round(STATE.e.st)} de ${$e()}.</p>`,
                  [
                    {
                      t: "Comer",
                      f: () => {
                        (STATE.e.bag[r]--,
                          (STATE.e.st = Math.min($e(), STATE.e.st + m)),
                          (STATE.e.fat = Math.max(0, STATE.e.fat - (r === "bebida" ? 30 : Math.round(m / 3)))),
                          Q.sfx("huevo"),
                          U(STATE.C.x, STATE.C.y - 22, `+${m} energía`, "#a8ff8a"));
                      },
                    },
                    $,
                    { t: "Volver", f: P },
                  ],
                );
              }),
          ));
    };

export const aa = function () {
      const a = ["Prim.", "Ver.", "Oto.", "Inv."],
        o = Za.romance.bdays,
        n = ve.filter((r) => STATE.Qa.isCand(r.id)),
        t = ve.filter((r) => !STATE.Qa.isCand(r.id)),
        s = (r) =>
          `<div class="rel"><img class="por" src="${pa["npc_" + r.id]}" alt=""><div><b>${r.n}</b>${STATE.Qa.hearts(r.id) || O(r.id)}<small>🎂 ${o[r.id] ? o[r.id][1] + " " + a[o[r.id][0]] : "—"}${STATE.Qa.isBday(r.id) ? " · ¡hoy!" : ""}</small></div></div>`;
      ya(
        `<h2>Vecinos</h2><h3>Corazones de color</h3><p class="foot">Gánate a una de ellas con charlas, regalos y sus 4 eventos. Con corazón rojo y la casa ampliada, busca la pluma azul en el supermercado.</p><div class="rels">${n.map(s).join("")}</div><h3>Amigos</h3><div class="rels">${t.map(s).join("")}</div>`,
        [{ t: "Volver", f: P }],
      );
    };

export const na = function (a) {
      (ya(
        `<h2>Opciones</h2><label class="sl">Música<input type="range" id="vm" min="0" max="1" step=".05" value="${Q.vol.m}"></label><label class="sl">Efectos y ambiente<input type="range" id="vs" min="0" max="1" step=".05" value="${Q.vol.s}"></label>`,
        a
          ? [
              { t: "Listo", f: lo },
              {
                t: "Pantalla completa",
                f: () => {
                  (jt(), lo());
                },
              },
            ]
          : [
              { t: "Listo" },
              { t: "Pantalla completa", f: jt },
              {
                t: "Volver al título",
                f: () => {
                  (k(), lo());
                },
              },
            ],
      ),
        (Ma("vm").oninput = (o) => Q.setVol(+o.target.value, null)),
        (Ma("vs").oninput = (o) => {
          Q.setVol(null, +o.target.value);
        }),
        (Ma("vs").onchange = () => Q.sfx("cosecha")));
    };

export const ha = function (a) {
      ya(
        `<h2>Cómo jugar</h2>
  <p><b>Usar</b> aplica la herramienta en la casilla marcada frente a ti, o habla con quien tengas enfrente. <b>Herr.</b> cambia de herramienta.</p>
  <ol><li>Limpia el campo: maleza con la <b>Mano</b>, rocas con el <b>Martillo</b>. Ara con la <b>Azada</b>, siembra y riega cada día.</li><li>Cosecha y deja todo en la caja roja. Te pagan al día siguiente.</li><li>Sal por el camino del este hacia el <b>pueblo</b>: herrería, ganadería, ayuntamiento, la plaza y el río.</li><li>Tus gallinas viven en el <b>gallinero</b> (esquina del campo): llénales el comedero y recoge los huevos de la paja. Las vacas y ovejas viven en el <b>establo</b>: pon forraje en su comedero; adentro las ordeñas, esquilas y cepillas. Los días de sol salen solas al potrero.</li><li>Habla con los vecinos y hazles regalos para ganar corazones.</li><li>Rompe rocas para encontrar mineral y mejora tus herramientas con Marta. Con herramientas mejoradas, <b>mantén presionado Usar</b> para trabajar un área más grande.</li><li>Lo que cosechas queda <b>en tus manos</b>: llévalo a la caja, regálalo, suéltalo o guárdalo en la mochila con Herr.</li><li>Corta ramas y tocones con el <b>hacha</b> para juntar madera, y pasto con la <b>hoz</b> para llenar el silo.</li><li>Si trabajas cansado, sube el cansancio. Báñate en las aguas termales del pueblo.</li><li>Al norte de la plaza está la <b>colina</b> (recolección y mina) y al sur, cruzando el puente, la <b>playa</b>. Al este hay un barrio con supermercado, clínica, taberna, iglesia, biblioteca y carpintería. Cada vecino sigue su propio horario.</li><li>Lucía, Elena, Valentina, Clara y Marta tienen <b>corazón de color</b>. Al subirlo vivirás sus eventos. Con corazón rojo, sus 4 eventos y la casa ampliada, compra la <b>pluma azul</b> en el supermercado y dásela para pedirle matrimonio. Revisa todo en Bolsa → Vecinos.</li><li>Con la casa completa tienes <b>cocina</b>: aprende recetas en el canal de cocina de la TV. En la colina viven los <b>duendes</b>, que trabajan en tu granja si son tus amigos, y en su lago aparece la <b>Diosa de la Cosecha</b> si le lanzas una ofrenda. Ojo con el pronóstico: en verano hay tifones y en invierno ventiscas.</li></ol>
  <p>Duerme antes de medianoche. Al final del tercer año, tu abuelo evaluará tu granja.</p>
  <p class="foot">Teclado: flechas o WASD mover, Z o Espacio usar, X/Q/E herramienta, C bolsa, F pantalla completa.<br>Mando: stick o cruceta mover, A usar, X o gatillos herramienta, Y o Start bolsa, B volver.</p>`,
        [{ t: "Entendido", f: a === !0 ? lo : null }],
      );
    };

export const g = function (a) {
      return a.k === "hens" ? STATE.e.hens.length : STATE.e.stats[a.k] || 0;
    };
