// Consola de depuración: se carga solo con ?debug en la URL. Expone `window.valle`.
import { STATE } from './core/store.js';
import { SEASON_NAMES, TILE } from './core/constants.js';
import { ITEM_DEFS, ORES, TOOLS } from './core/content.js';
import { showToast } from './ui/dialogs.js';
import { saveGame } from './core/save.js';
import { goToSleep } from './world/doors-and-sleep.js';
import { changeScene } from './world/scenes.js';
import { WORLD } from './data/world.js';
import { validateWorld } from './world/validate.js';

const g = () => STATE.game;

window.valle = {
  STATE,
  /** Suma dinero. valle.money(5000) */
  money(n = 1000) { g().money += n; g().total = (g().total || 0) + Math.max(0, n); showToast(`+${n} G`); },
  /** Fija hora (0-24). valle.time(18) */
  time(h) { g().min = Math.round(h * 60); },
  /** Salta a un día/estación y duerme: valle.day(30, 0) */
  day(d, season = g().season) { g().day = d; g().season = season; g().min = 1300; goToSleep('cama'); },
  /** Estación 0-3 */
  season(s) { g().season = s; showToast(SEASON_NAMES[s]); },
  /** Clima: sol | lluvia | nieve */
  weather(w) { g().weather = w; },
  /** Rellena energía */
  energy() { g().st = 999; },
  /** Da items al bolso: valle.give('nabo', 5) */
  give(id, n = 1) { g().bag[id] = (g().bag[id] || 0) + n; },
  /** Da minerales: valle.ore('oro', 5) */
  ore(id, n = 1) { g().ores[id] = (g().ores[id] || 0) + n; },
  /** Teletransporte: valle.go('mine') | 'hill' | 'beach' */
  go(scene, x = 2, y = 2) { STATE.player._going = false; changeScene(scene, x, y, scene); },
  save: saveGame,
  /** Comprueba alcanzabilidad del mapa real. */
  checkMap() {
    const p = WORLD.spawn.player;
    return validateWorld(g().map, {
      spawn: { x: p.x, y: p.y },
      points: { cruce: { x: 41, y: 30 }, mirador: { x: 112, y: 4 }, muelle: { x: 64, y: 33 }, plaza: { x: 40, y: 6 }, 'calle este': { x: 100, y: 4 } },
      exits: [{ to: 'beach', x: 41, y: WORLD.size.h - 1 }, { to: 'hill', x: 40, y: 0 }],
    });
  },
  items: () => Object.keys(ITEM_DEFS),
  ores: () => Object.keys(ORES),
  tools: () => TOOLS.map((t) => t.id),
  TILE,
};
console.info('[valle] consola de depuración lista: usa window.valle (money, time, day, season, weather, energy, give, ore, go)');
