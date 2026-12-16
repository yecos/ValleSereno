// Utilidades del estado de juego: calendario, zonas, capacidad y búsqueda.
import { spriteLib } from '../render/sprites.js';
import { STATE } from './store.js';
import { BAG_SIZES, SEASON_NAMES } from './constants.js';
import { WORLD } from '../data/world.js';

export const isInHouse = () => STATE.game.scene === "house";

export const isIndoors = () => STATE.game.scene === "house" || STATE.game.scene === "in";

export const dayNumber = () => ((STATE.game.year - 1) * 4 + STATE.game.season) * 30 + STATE.game.day;

export const maxStamina = () => 100 + [0, 30, 60][STATE.game.house || 0] + Object.keys(STATE.game.berry || {}).length * 10;

export const inFarmField = (a, o) => a >= WORLD.field.x0 && a <= WORLD.field.x1 && o >= WORLD.field.y0 && o <= WORLD.field.y1;

export const inPlaza = (a, o) => a >= WORLD.plaza.x0 && a <= WORLD.plaza.x1 && o >= WORLD.plaza.y0 && o <= WORLD.plaza.y1;

export const growsInSeason = (a, o) => (a.s === -1 ? o < 3 : a.s === o);

export const cropSeasonLabel = (a) => (a.s === -1 ? "primavera a otoño" : SEASON_NAMES[a.s]);

export const bagCapacity = () => BAG_SIZES[STATE.game.bagLv || 0];

export const weekday = () => (STATE.game.day - 1) % 7;

export const groundKind = () => (STATE.game.scene === "mine" ? "cave" : STATE.game.scene === "beach" ? "sand" : "grass");

export const npcNear = (a, o) =>
      STATE.npcs.find(
        (n) => n.vis && n.scene === STATE.game.scene && Math.abs(n.x - a) < 12 && Math.abs(n.y - o) < 12,
      );

export const hash3 = spriteLib.h3;
