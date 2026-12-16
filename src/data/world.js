// Anclas y zonas del mapa exterior. Coordenadas en casillas (1 casilla = TILE px).
// Todo lo que el código necesita saber "dónde está" vive aquí; mover el mundo = editar este archivo.
export const WORLD = {
  /** Tamaño total del mapa exterior. */
  size: { w: 120, h: 56 },
  /** Bloque original (granja + pueblo) en la esquina superior izquierda. */
  core: { w: 86, h: 20 },
  /** Casa del jugador (esquina superior izquierda del edificio). */
  house: { x: 2, y: 1 },
  /** Caja de envíos. */
  bin: { x: 8, y: 3 },
  /** Puesto de Doña Rosa. */
  shop: { x: 11, y: 1 },
  /** Silo del establo. */
  silo: { x: 24, y: 10 },
  /** Estatua de la plaza. */
  statue: { x: 44, y: 9 },
  /** Campo de cultivo (casillas labrables). */
  field: { x0: 1, y0: 7, x1: 17, y1: 18 },
  /** Plaza (festivales, mercado). */
  plaza: { x0: 38, y0: 5, x1: 49, y1: 12 },
  /** Fuente (no se pesca aquí). */
  fountain: { x0: 42, y0: 8, x1: 45, y1: 10 },
  /** Corral de animales en píxeles/TILE, con una zona bloqueada (silo y establo). */
  yard: { x0: 19.6, y0: 10.8, x1: 24.5, y1: 18.4, blocked: { x0: 22.2, y0: 10.4, x1: 24.2, y1: 12.2 } },
  /** Puntos de aparición (casillas, desplazamiento en píxeles dentro de la casilla). */
  spawn: {
    player: { x: 4, y: 5, dx: 8, dy: 8 },
    dog: { x: 6, y: 5, dx: 8, dy: 8 },
    horse: { x: 9, y: 5, dx: 8, dy: 10 },
    /** Al salir de la casa. */
    houseExit: { x: 4, y: 4, dx: 8, dy: 10 },
    /** Al volver de un interior sin posición guardada. */
    town: { x: 40, y: 5, dx: 0, dy: 0 },
  },
  /** Columna de la puerta de la casa (los PNJ entran por aquí). */
  houseDoorX: 4,
};

/** Convierte un punto de aparición a píxeles. */
export const spawnPx = (p, TILE) => ({ x: p.x * TILE + p.dx, y: p.y * TILE + p.dy });
