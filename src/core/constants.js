// Constantes del juego: tamaños del mundo, claves, listas y tablas fijas.
import { WORLD } from '../data/world.js';

export const TILE = 16;

export const MAP_W = WORLD.size.w;

export const CORE_W = WORLD.core.w;

export const CORE_H = WORLD.core.h;

export const MAP_H = WORLD.size.h;

/** v2: mapa ampliado (120×56); las partidas v1 no son compatibles y se ignoran. */
export const SAVE_KEY = "valle-sereno-v2";

export const SEASON_NAMES = ["Primavera", "Verano", "Otoño", "Invierno"];

export const WEEKDAY_NAMES = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

export const WEATHER_NAMES = { sol: "Soleado", lluvia: "Lluvia", nieve: "Nieve" };

export const SEASON_IDS = ["primavera", "verano", "otono", "invierno"];

export const FEED_PRICE = 10;

export const HEN_PRICE = 1500;

export const SOLID_TILES = {
      C: 1,
      cwall: 1,
      palm: 1,
      tree: 1,
      fence: 1,
      rock: 1,
      weed: 1,
      water: 1,
      bld: 1,
      bush: 1,
      lamp: 1,
      trough: 1,
      bench: 1,
      branch: 1,
      stump: 1,
      incub: 1,
      W: 1,
      w: 1,
      c: 1,
      B: 1,
      T: 1,
      S: 1,
      t: 1,
      X: 1,
      K: 1,
      F: 1,
      Q: 1,
      H: 1,
      I: 1,
    };

export const FARM_BUILDINGS = [
      { id: "casa", x: 2, y: 1, w: 5, h: 3 },
      { id: "caja", x: 8, y: 3, w: 1, h: 1 },
      { id: "tienda", x: 11, y: 1, w: 3, h: 2 },
      { id: "establo", x: 20, y: 7, w: 4, h: 3, spr: "establo" },
      { id: "gallinero", x: 15, y: 1, w: 4, h: 3, spr: "gallinero" },
      { id: "herreria", x: 28, y: 1, w: 4, h: 3, spr: "herreria" },
      { id: "ganaderia", x: 33, y: 1, w: 5, h: 3, spr: "ganaderia" },
      { id: "ayunt", x: 44, y: 1, w: 6, h: 3, spr: "ayunt" },
      { id: "casaL", x: 68, y: 25, w: 4, h: 3, spr: "casaL", zone: "prado" },
      { id: "casaT", x: 75, y: 25, w: 4, h: 3, spr: "casaT", zone: "prado" },
      { id: "super", x: 57, y: 1, w: 5, h: 3, spr: "super", d: 1 },
      { id: "clinica", x: 63, y: 1, w: 4, h: 3, spr: "clinica", d: 1 },
      { id: "iglesia", x: 70, y: 1, w: 6, h: 3, spr: "iglesia", d: 1 },
      { id: "biblio", x: 78, y: 1, w: 5, h: 3, spr: "biblio", d: 1 },
      { id: "taberna", x: 58, y: 7, w: 5, h: 3, spr: "taberna", d: 1 },
      { id: "carpin", x: 66, y: 7, w: 5, h: 3, spr: "carpin", d: 1 },
      { id: "casaA", x: 82, y: 25, w: 4, h: 3, spr: "casaA", d: 1, zone: "prado" },
      { id: "casaB", x: 89, y: 25, w: 4, h: 3, spr: "casaB", d: 1, zone: "prado" },
      { id: "mina", x: 8, y: 2, w: 3, h: 3, spr: "mina", d: 1, scene: "hill" },
    ];

/** Busca un edificio exterior por id. */
export const getBuilding = (id) => FARM_BUILDINGS.find((b) => b.id === id);

export const HOUSE_LAYOUT = [
      "WWWWWWWWWW",
      "WwWWcWwWWW",
      "WBBffffTSW",
      "WBBffffffW",
      "WfffttfffW",
      "WfffrrfffW",
      "WfffrrfffW",
      "XXXXDXXXXX",
    ];

export const INTERIOR_W = 10;

export const INTERIOR_H = 8;

export const DIR_VECTORS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

export const FOUNTAIN_AREA = WORLD.fountain;

export const WATER_CAPACITY = [0, 20, 40, 60, 90];

export const CHARGEABLE_TOOLS = { azada: 1, regadera: 1, hoz: 1 };

export const BAG_SIZES = [8, 16, 32];

export const BUILDING_UPGRADES = {
      coop: { g: 3e3, w: 150, t: "Gallinero más grande", d: "Hasta 10 gallinas." },
      barn: { g: 5e3, w: 300, t: "Establo más grande", d: "Hasta 10 vacas y ovejas." },
    };

export const SHORE_PROBES = [
      [1, 0, 1],
      [-1, 0, 1],
      [0, 1, 1],
      [0, -1, 1],
      [2, 0, 2],
      [-2, 0, 2],
      [0, 2, 2],
      [0, -2, 2],
      [2, 1, 2],
      [-2, -1, 2],
      [3, 0, 3],
      [-3, 0, 3],
      [0, 3, 3],
      [0, -3, 3],
      [2, 2, 3],
      [-2, 2, 3],
      [2, -2, 3],
      [-2, -2, 3],
    ];

export const OUTLINE_COLOR = "#2b1a10";

export const SKY_COLOR_STOPS = [
      [0, "#323c7a"],
      [5.6, "#323c7a"],
      [6.2, "#7a6aa0"],
      [7, "#f0c4b4"],
      [8.4, "#ffffff"],
      [15.6, "#ffffff"],
      [17, "#ffe2b4"],
      [18.1, "#f0a07e"],
      [19.1, "#8a6ca4"],
      [20.2, "#3a4484"],
      [26, "#323c7a"],
    ];

export const KEY_DIRECTIONS = {
    ArrowUp: "up",
    KeyW: "up",
    ArrowDown: "down",
    KeyS: "down",
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
  };
