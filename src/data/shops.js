// Datos: shops. Extraído sin cambios de lógica del bundle original.

const Xl = { n: "La clínica", owner: "andres", h: [9, 16], closed: [6] };

const Jl = { n: "La taberna El Fogón", owner: "ines", h: [17, 23], closed: [] };

const Zl = { n: "La iglesia", owner: "ramiro", h: [7, 19], closed: [] };

const Rl = { n: "La biblioteca", owner: "clara", h: [10, 17], closed: [0] };

const ai = { n: "La carpintería", owner: "gonzalo", h: [9, 17], closed: [6] };

const ei = {
  super: { n: "Abarrotes Gloria", owner: "gloria", h: [9, 17], closed: [6] },
  clinica: Xl,
  taberna: Jl,
  iglesia: Zl,
  biblio: Rl,
  carpin: ai,
};


export const shops = ei;
