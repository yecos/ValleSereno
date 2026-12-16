// Guardado y carga de la partida.
// Extraído de game.js; los nombres internos siguen minificados.
import { desktopAdapter } from '../platform/platform.js';
import { STATE } from './store.js';
import { SAVE_KEY } from './constants.js';
import { migrateSave } from '../world/generation.js';
import { invalidateTerrain } from '../world/scenes.js';

export const saveGame = function () {
      STATE.onTitle ||
        desktopAdapter.store.set(
          SAVE_KEY,
          JSON.stringify({
            G: STATE.game,
            P: { x: STATE.player.x, y: STATE.player.y, dir: STATE.player.dir, hold: STATE.player.hold || null, ride: !!STATE.player.ride },
          }),
        );
    };

export const loadGame = function () {
      try {
        const a = JSON.parse(desktopAdapter.store.get(SAVE_KEY));
        if (a && a.G) return ((STATE.game = a.G), (STATE.player = { ...a.P, walk: 0 }), migrateSave(), invalidateTerrain(), !0);
      } catch {}
      return !1;
    };

export const hasSave = function () {
      return !!desktopAdapter.store.get(SAVE_KEY);
    };
