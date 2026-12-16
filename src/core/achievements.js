// Logros: condiciones y lista final.
import { GAME_DATA } from '../data/index.js';
import { STATE } from './store.js';
import { BOOKS, NPC_LIST } from './content.js';

export const ACHIEVEMENT_CHECKS = {
      minero: () => (STATE.game.stats.mineFloor || 0) >= 10,
      lector: () => Object.keys(STATE.game.books || {}).length >= BOOKS.length,
      recolector: () => (STATE.game.stats.forage || 0) >= 50,
      vecindario: () => NPC_LIST.every((a) => STATE.game.talk[a.id]),
      primera: () => (STATE.game.stats.harvested || 0) >= 1,
      cien: () => (STATE.game.stats.crops || 0) >= 100,
      g10: () => STATE.game.total >= 1e4,
      g50: () => STATE.game.total >= 5e4,
      g200: () => STATE.game.total >= 2e5,
      corral: () => STATE.game.hens.length >= 4,
      ganadero: () =>
        STATE.game.animals.some((a) => a.type === "vaca") && STATE.game.animals.some((a) => a.type === "oveja"),
      pez: () => (STATE.game.stats.pezL || 0) >= 1,
      oro: () => (STATE.game.stats.oro || 0) >= 1,
      forja: () => STATE.game.lvl.azada >= 3 && STATE.game.lvl.regadera >= 3 && STATE.game.lvl.martillo >= 3,
      amigo: () => NPC_LIST.some((a) => (STATE.game.fr[a.id] || 0) >= 100),
      boda: () => !!(STATE.game.rom && STATE.game.rom.spouse),
      familia: () => !!(STATE.game.rom && STATE.game.rom.child),
      todos: () => NPC_LIST.every((a) => (STATE.game.fr[a.id] || 0) >= 50),
      fiesta: () => (STATE.game.stats.fests || 0) >= 4,
      hogar: () => (STATE.game.house || 0) >= 2,
      chef: () => STATE.phase4.ach.chef(),
      duendes: () => STATE.phase4.ach.duendes(),
      bendita: () => STATE.phase4.ach.bendita(),
      fiestero: () => STATE.phase4.ach.fiestero(),
    };

export const ACHIEVEMENTS = GAME_DATA.achievements.map((a) => [a.id, a.n, a.d, ACHIEVEMENT_CHECKS[a.id]]);
