// Guardado y carga de la partida.
// Extraído de game.js; los nombres internos siguen minificados.
import { Fo } from '../platform/platform.js';
import { STATE } from './store.js';
import { At } from './state.js';
import { M } from '../world/generation.js';
import { _o } from '../world/scenes.js';

export const k = function () {
      STATE.Oa ||
        Fo.store.set(
          At,
          JSON.stringify({
            G: STATE.e,
            P: { x: STATE.C.x, y: STATE.C.y, dir: STATE.C.dir, hold: STATE.C.hold || null, ride: !!STATE.C.ride },
          }),
        );
    };

export const d = function () {
      try {
        const a = JSON.parse(Fo.store.get(At));
        if (a && a.G) return ((STATE.e = a.G), (STATE.C = { ...a.P, walk: 0 }), M(), _o(), !0);
      } catch {}
      return !1;
    };

export const x = function () {
      return !!Fo.store.get(At);
    };
