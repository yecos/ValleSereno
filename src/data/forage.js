// Datos: forage. Extraído sin cambios de lógica del bundle original.

const oi = {
  0: ["hierba", "hierba", "brote", "florLuna"],
  1: ["hierbaRoja", "hierba", "hierbaRoja"],
  2: ["hongo", "hongo", "uva", "uva", "trufa"],
  3: [],
  n: 8,
};

const ti = { 0: ["concha"], 1: ["concha", "coral"], 2: ["concha"], 3: ["concha"], n: 5 };

const ni = { hill: oi, beach: ti };


export const forage = ni;
