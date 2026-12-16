// Datos: toolUpgrades. Extraído sin cambios de lógica del bundle original.

const Fl = [
  null,
  null,
  { g: 2e3, ore: "cobre", n: 5, name: "de cobre" },
  { g: 5e3, ore: "plata", n: 6, name: "de plata" },
  { g: 1e4, ore: "oro", n: 8, name: "de oro" },
];

const Wl = {
  azada: ["carga hasta 3 casillas en línea", "carga hasta un cuadro de 3×3", "carga hasta 3×6"],
  regadera: [
    "40 de agua y carga hasta 3 en línea",
    "60 de agua y carga hasta 3×3",
    "90 de agua y carga hasta 3×6",
  ],
  martillo: [
    "cuesta menos energía",
    "casi sin esfuerzo y encuentra más mineral",
    "rompe sin cansarte y encuentra aún más mineral",
  ],
  hoz: ["carga hasta 3 en línea", "carga hasta 3×3", "carga hasta 3×6"],
  hacha: [
    "parte tocones en 2 golpes",
    "parte tocones de un golpe",
    "de un golpe y gasta menos energía",
  ],
};

const Vl = { costs: Fl, text: Wl };


export const toolUpgrades = Vl;
