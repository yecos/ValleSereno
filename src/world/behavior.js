// Comportamiento de PNJ y animales: búsqueda de rutas y ayudas de dirección. Módulo puro.

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

/**
 * Ruta más corta (BFS, 4 vecinos) entre dos casillas.
 * @param {(x:number,y:number)=>boolean} walk si la casilla se puede pisar
 * @returns {{x:number,y:number}[]|null} casillas a recorrer (sin la de partida) o null
 */
export function findPath(walk, from, to, maxNodes = 6000) {
  if (from.x === to.x && from.y === to.y) return [];
  if (!walk(to.x, to.y)) return null;
  const key = (x, y) => x + ',' + y;
  const prev = new Map([[key(from.x, from.y), null]]);
  let frontier = [from];
  let seen = 1;
  while (frontier.length && seen < maxNodes) {
    const next = [];
    for (const c of frontier) {
      for (const [dx, dy] of DIRS) {
        const nx = c.x + dx, ny = c.y + dy, k = key(nx, ny);
        if (prev.has(k) || !walk(nx, ny)) continue;
        prev.set(k, c);
        seen++;
        if (nx === to.x && ny === to.y) {
          const out = [];
          for (let cur = { x: nx, y: ny }; cur && !(cur.x === from.x && cur.y === from.y); cur = prev.get(key(cur.x, cur.y))) out.push(cur);
          return out.reverse();
        }
        next.push({ x: nx, y: ny });
      }
    }
    frontier = next;
  }
  return null;
}

/** Dirección cardinal "left|right|up|down" hacia (dx,dy). */
export function facing(dx, dy) {
  return Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down';
}

/** Punto medio del rebaño (animales de la lista) o null si hay menos de 2. */
export function herdCenter(list) {
  if (!list || list.length < 2) return null;
  let sx = 0, sy = 0;
  for (const a of list) { sx += a.x; sy += a.y; }
  return { x: sx / list.length, y: sy / list.length };
}
