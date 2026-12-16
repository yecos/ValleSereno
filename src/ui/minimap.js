// Minimapa del mundo exterior: tiles coloreados por tipo, barrios con nombre y posición del jugador.
import { STATE } from '../core/store.js';
import { TILE } from '../core/constants.js';
import { byId } from '../core/canvas.js';
import { GRASS_COLORS, PATH_COLORS, SAND_COLORS } from '../core/palette.js';
import { WORLD } from '../data/world.js';
import { openDialog, showToast } from './dialogs.js';

const PX = 5; // píxeles por casilla

const colorOf = (t, season) => {
  switch (t.k) {
    case 'grass': case 'weed': case 'rock': case 'stump': case 'branch': return GRASS_COLORS[season][2];
    case 'flower': return ['#ff9ac0', '#ffd25a', '#ffffff', '#b58aff'][(t.v || 0) % 4];
    case 'bush': return GRASS_COLORS[season][0];
    case 'tree': return season === 3 ? '#8fa6a0' : '#2f6a2c';
    case 'path': return PATH_COLORS[season][2];
    case 'stone': return '#b9b3a8';
    case 'water': return '#4f93d6';
    case 'bridge': return '#8a5a34';
    case 'bld': return '#c0504a';
    case 'fence': return '#8a5a34';
    case 'soil': return '#6b4224';
    case 'lamp': case 'bench': return '#e8d28a';
    case 'exit': return '#ffe27a';
    case 'trough': case 'incub': return '#5a8aa0';
    default: return GRASS_COLORS[season][2];
  }
};

/** Dibuja el minimapa en un canvas ya creado. */
export function drawMinimap(cv) {
  const map = STATE.game.map, h = map.length, w = map[0].length, season = STATE.game.season;
  cv.width = w * PX; cv.height = h * PX;
  const c = cv.getContext('2d');
  c.imageSmoothingEnabled = false;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { c.fillStyle = colorOf(map[y][x], season); c.fillRect(x * PX, y * PX, PX, PX); }
  // Contornos y nombres de barrios.
  c.font = 'bold 9px "Pixelify Sans", sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.lineJoin = 'round';
  for (const d of WORLD.districts) {
    const x0 = d.x0 * PX, y0 = d.y0 * PX, ww = (d.x1 - d.x0 + 1) * PX, hh = (d.y1 - d.y0 + 1) * PX;
    c.strokeStyle = 'rgba(255,244,216,.35)'; c.lineWidth = 1; c.strokeRect(x0 + 0.5, y0 + 0.5, ww - 1, hh - 1);
    const label = d.name;
    c.lineWidth = 3; c.strokeStyle = 'rgba(40,24,10,.85)'; c.strokeText(label, x0 + ww / 2, y0 + hh / 2);
    c.fillStyle = '#fff4d8'; c.fillText(label, x0 + ww / 2, y0 + hh / 2);
  }
  // Jugador (anillo + punto).
  if (STATE.game.scene === 'farm') {
    const px = (STATE.player.x / TILE) * PX, py = (STATE.player.y / TILE) * PX;
    c.fillStyle = '#e8414a'; c.strokeStyle = '#fff'; c.lineWidth = 2;
    c.beginPath(); c.arc(px, py, 4, 0, Math.PI * 2); c.fill(); c.stroke();
  }
}

export function openMinimap() {
  if (STATE.game.scene !== 'farm') { showToast('El mapa solo muestra el valle.'); return; }
  openDialog('<h2>Mapa del valle</h2><canvas id="minimap" style="width:100%;image-rendering:pixelated;border:2px solid #5a3418;border-radius:6px;background:#2f5d2a"></canvas><p class="foot">Punto rojo: tú · Cuadros rojos: edificios · Amarillo: salidas</p>', [{ t: 'Cerrar' }]);
  drawMinimap(byId('minimap'));
}
