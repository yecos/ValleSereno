// Punto de entrada: carga el juego (y la consola de depuración con ?debug).
import './game.js';

if (new URLSearchParams(location.search).has('debug')) import('./debug.js');
