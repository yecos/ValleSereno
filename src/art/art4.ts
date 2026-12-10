// @ts-nocheck
// Arte de la fase 1: ramas, tocones, silo, termales, perro, caballo, pollitos, incubadora, pasto e íconos.
import { SPR } from './sprites';
(() => {
  const { cnv, paint, outline, disc, flip } = SPR;
  const branch = outline(paint(14, 9, R => { R(1, 4, 12, 2, '#8a5a32'); R(1, 4, 12, 1, '#b07a48'); R(4, 1, 2, 4, '#8a5a32'); R(9, 5, 2, 3, '#8a5a32'); R(5, 0, 2, 1, '#5aa83a'); R(11, 7, 2, 1, '#5aa83a'); }));
  const stump = outline(paint(16, 13, R => { R(2, 4, 12, 9, '#7a4a26'); R(2, 4, 3, 9, '#9a6a3a'); R(11, 4, 3, 9, '#5a3418'); disc(R, 8, 4, 6, '#c8975a'); disc(R, 8, 4, 4, '#b08048'); disc(R, 8, 4, 2, '#c8975a'); R(8, 4, 1, 1, '#8a5a32'); R(0, 11, 4, 2, '#5a3418'); R(12, 11, 4, 2, '#5a3418'); }));
  const silo = (s) => outline(paint(22, 48, R => {
    R(2, 10, 18, 38, '#c8cbd2'); R(2, 10, 4, 38, '#e4e6ea'); R(15, 10, 5, 38, '#9ea1a8'); for (let y = 14; y < 46; y += 6) R(2, y, 18, 1, '#8a8c94');
    disc(R, 11, 10, 9, '#b8402e'); R(2, 10, 18, 3, '#b8402e'); disc(R, 9, 7, 3, '#d8604a'); if (s === 3) disc(R, 11, 6, 6, '#f4f8fb');
    R(8, 34, 6, 12, '#5a3418'); R(9, 35, 4, 11, '#8a5a32');
  }));
  const dogF = f => outline(paint(14, 11, R => { const lg = f ? [2, 5, 9, 11] : [3, 4, 9, 10]; for (const x of lg) R(x, 8, 2, 3, '#8a5228'); R(2, 4, 10, 5, '#c07838'); R(2, 7, 10, 1, '#a0602a'); R(9, 1, 5, 5, '#c07838'); R(10, 0, 2, 2, '#8a5228'); R(13, 3, 1, 2, '#2b1a10'); R(11, 2, 1, 1, '#2b1a10'); R(0, 3, 2, 2, '#c07838'); R(5, 5, 3, 2, '#f0d8b0'); }));
  const dogSit = outline(paint(12, 12, R => { R(2, 5, 7, 7, '#c07838'); R(3, 7, 4, 4, '#f0d8b0'); R(5, 0, 6, 6, '#c07838'); R(5, 0, 2, 2, '#8a5228'); R(10, 3, 1, 2, '#2b1a10'); R(8, 2, 1, 1, '#2b1a10'); R(0, 10, 3, 2, '#c07838'); R(3, 10, 2, 2, '#8a5228'); R(7, 10, 2, 2, '#8a5228'); }));
  const horseF = f => outline(paint(26, 21, R => {
    const lg = f ? [4, 8, 16, 20] : [5, 7, 17, 19]; for (const x of lg) { R(x, 13, 2, 7, '#6a3a1e'); R(x, 19, 2, 2, '#2b1a10'); }
    R(3, 6, 19, 9, '#8a4a24'); R(3, 6, 19, 2, '#a8602e'); R(3, 13, 19, 2, '#6a3a1e');
    R(18, 1, 5, 9, '#8a4a24'); R(20, 0, 6, 5, '#8a4a24'); R(24, 3, 2, 2, '#5a3018'); R(22, 1, 1, 1, '#2b1a10'); R(19, 0, 2, 2, '#6a3a1e');
    R(16, 1, 3, 8, '#2b1a10'); R(0, 6, 4, 2, '#2b1a10'); R(0, 7, 2, 6, '#2b1a10'); R(9, 7, 7, 4, '#5a3418'); R(9, 7, 7, 1, '#8a5a32');
  }));
  const chick = [0, 1].map(f => outline(paint(7, 7, R => { R(1, 2, 5, 4, '#ffe066'); R(3, 0, 3, 3, '#ffe066'); R(5, 1, 1, 1, '#2b1a10'); R(6, 1, 1, 1, '#f3a43a'); R(2, 6, 1, 1, '#f3a43a'); R(4, 6, 1, 1, '#f3a43a'); if (f) R(0, 3, 1, 2, '#f8d040'); })));
  const incub = [0, 1].map(on => outline(paint(14, 14, R => { R(1, 4, 12, 10, '#d8d0c4'); R(1, 4, 12, 2, '#f0eadf'); R(3, 7, 8, 5, on ? '#ffcf70' : '#8a8c94'); if (on) { disc(R, 7, 9, 2, '#fffaf0'); } R(5, 0, 4, 4, '#b8402e'); R(6, 1, 2, 2, on ? '#ffe066' : '#6a2a20'); })));
  const steam = paint(5, 9, R => { R(1, 6, 2, 3, 'rgba(255,255,255,.5)'); R(2, 3, 2, 3, 'rgba(255,255,255,.4)'); R(1, 0, 2, 3, 'rgba(255,255,255,.3)'); });
  const I = {
    hoz: outline(paint(10, 10, R => { for (let i = 0; i < 6; i++) R(1 + i, 9 - i, 1, 1, '#c48a52'); R(6, 1, 3, 1, '#c8cbd2'); R(8, 2, 2, 1, '#c8cbd2'); R(9, 3, 1, 2, '#c8cbd2'); R(5, 2, 2, 1, '#e8eaee'); })),
    hacha: outline(paint(10, 10, R => { for (let i = 0; i < 7; i++) R(1 + i, 9 - i, 1, 1, '#c48a52'); R(5, 0, 3, 5, '#9ea1a8'); R(4, 1, 1, 3, '#c8cbd2'); R(7, 1, 2, 3, '#7d7f86'); })),
    cepillo: outline(paint(10, 10, R => { R(1, 2, 8, 4, '#c48a52'); R(1, 2, 8, 1, '#e0aa70'); for (let x = 1; x < 9; x += 2) R(x, 6, 1, 3, '#f0e6d0'); })),
    medicina: outline(paint(8, 11, R => { R(2, 0, 4, 2, '#8a8c94'); R(1, 2, 6, 9, '#e8f4ff'); R(1, 5, 6, 3, '#e8414a'); R(3, 5, 2, 3, '#ffffff'); R(1, 6, 6, 1, '#ffffff'); })),
    bebida: outline(paint(7, 11, R => { R(2, 0, 3, 2, '#c8cbd2'); R(1, 2, 5, 9, '#4caf3c'); R(1, 2, 2, 9, '#86d65e'); R(2, 6, 3, 2, '#ffe066'); })),
    baya: outline(paint(10, 10, R => { disc(R, 5, 6, 3, '#c83ac8'); R(3, 4, 2, 2, '#f0a0f0'); R(4, 0, 2, 3, '#4caf3c'); R(6, 1, 2, 1, '#4caf3c'); })),
    madera: outline(paint(12, 9, R => { R(0, 1, 12, 3, '#a06a38'); R(0, 5, 12, 3, '#8a5a32'); R(0, 1, 12, 1, '#c48a52'); disc(R, 1, 2, 1, '#e0b070'); disc(R, 1, 6, 1, '#e0b070'); })),
    mochila: outline(paint(11, 12, R => { R(1, 3, 9, 9, '#8a5a32'); R(1, 3, 9, 2, '#a87444'); R(3, 0, 5, 3, '#5a3418'); R(3, 6, 5, 3, '#c48a52'); R(5, 7, 1, 1, '#ffd25a'); })),
    perro: dogSit, caballo: horseF(0), pasto: outline(paint(10, 10, R => { for (const [x, h] of [[1, 6], [3, 9], [5, 7], [7, 9], [9, 5]]) { R(x, 10 - h, 1, h, '#4caf3c'); R(x, 10 - h, 1, 1, '#86d65e'); } }))
  };
  const dog = { right: [dogF(0), dogF(1)], left: [flip(dogF(0)), flip(dogF(1))], sit: dogSit, sitL: flip(dogSit) };
  const horse = { right: [horseF(0), horseF(1)], left: [flip(horseF(0)), flip(horseF(1))] };
  const chicks = { right: chick, left: chick.map(flip) };
  const siloC = {}; const siloS = s => siloC[s] || (siloC[s] = silo(s));
  Object.assign(SPR, { branch, stump, siloS, dog, horse, chicks, incub, steam, ICON4: I });
  Object.assign(SPR.TOOLART, { hoz: I.hoz, hacha: I.hacha, cepillo: I.cepillo });
})();
