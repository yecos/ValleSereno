// Lienzos principal y auxiliares, contextos 2D y cámara.
import { spriteLib } from '../render/sprites.js';
import { INTERIOR_H, INTERIOR_W } from './constants.js';

export const gameCanvas = document.getElementById("cv");

export const gameCtx = gameCanvas.getContext("2d");

export const lightCanvas = document.createElement("canvas");

export const lightCtx = lightCanvas.getContext("2d");

export const interiorCanvas = spriteLib.cnv(INTERIOR_W * 16, INTERIOR_H * 16);

export const interiorCtx = interiorCanvas.getContext("2d");

export const byId = (a) => document.getElementById(a);

export const camera = { x: 0, y: 0 };

export const shadowCanvas = document.createElement("canvas");

export const shadowCtx = shadowCanvas.getContext("2d");

export const reflectionCanvas = document.createElement("canvas");

export const reflectionCtx = reflectionCanvas.getContext("2d");
