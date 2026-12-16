// Datos: mine. Extraído sin cambios de lógica del bundle original.

const si = [
  { from: 1, t: [["cobre", 0.3]] },
  {
    from: 5,
    t: [
      ["cobre", 0.25],
      ["plata", 0.12],
    ],
  },
  {
    from: 10,
    t: [
      ["cobre", 0.15],
      ["plata", 0.18],
      ["oro", 0.05],
    ],
  },
  {
    from: 20,
    t: [
      ["cobre", 0.1],
      ["plata", 0.2],
      ["oro", 0.09],
    ],
  },
];

const ri = [
  { from: 1, t: [["amatista", 0.6]] },
  {
    from: 6,
    t: [
      ["amatista", 0.4],
      ["esmeralda", 0.4],
    ],
  },
  {
    from: 12,
    t: [
      ["esmeralda", 0.4],
      ["rubi", 0.4],
      ["diamante", 0.1],
    ],
  },
];

const li = { ore: si, gem: ri };


export const mine = li;
