// Datos: crops. Extraído sin cambios de lógica del bundle original.

const wr = {
  n: "Nabo",
  s: 0,
  days: 4,
  regrow: 0,
  seed: 120,
  sell: 60,
  col: "#f6f1fa",
  col2: "#b06ad0",
  kind: "root",
};

const Mr = {
  n: "Papa",
  s: 0,
  days: 7,
  regrow: 0,
  seed: 150,
  sell: 80,
  col: "#d4ac72",
  col2: "#9c7442",
  kind: "root",
};

const Sr = {
  n: "Pepino",
  s: 0,
  days: 9,
  regrow: 5,
  seed: 200,
  sell: 60,
  col: "#3f9a3a",
  col2: "#2a6e27",
  kind: "vine",
  long: 1,
};

const Cr = {
  n: "Tomate",
  s: 1,
  days: 9,
  regrow: 3,
  seed: 200,
  sell: 60,
  col: "#e8412f",
  col2: "#a82a1c",
  kind: "vine",
};

const $r = {
  n: "Maíz",
  s: 1,
  days: 14,
  regrow: 3,
  seed: 300,
  sell: 100,
  col: "#f6d040",
  col2: "#c99a1a",
  kind: "corn",
};

const jr = {
  n: "Cebolla",
  s: 1,
  days: 7,
  regrow: 0,
  seed: 150,
  sell: 80,
  col: "#ecc890",
  col2: "#b8884a",
  kind: "root",
};

const Ar = {
  n: "Berenjena",
  s: 2,
  days: 9,
  regrow: 3,
  seed: 120,
  sell: 80,
  col: "#7a44a0",
  col2: "#4a2466",
  kind: "vine",
  long: 1,
};

const Er = {
  n: "Zanahoria",
  s: 2,
  days: 7,
  regrow: 0,
  seed: 300,
  sell: 120,
  col: "#f08a2a",
  col2: "#c0601a",
  kind: "root",
};

const Tr = {
  n: "Batata",
  s: 2,
  days: 5,
  regrow: 4,
  seed: 300,
  sell: 120,
  col: "#c05a78",
  col2: "#82344a",
  kind: "root",
};

const qr = {
  n: "Pasto",
  s: -1,
  days: 8,
  regrow: 5,
  seed: 500,
  sell: 0,
  col: "#86d65e",
  col2: "#4caf3c",
  kind: "grass",
};

const Gr = {
  n: "Fresa",
  s: 0,
  days: 8,
  regrow: 2,
  seed: 200,
  sell: 40,
  col: "#e8414a",
  col2: "#a82a2a",
  kind: "vine",
  shop: "super",
};

const zr = {
  n: "Piña",
  s: 1,
  days: 20,
  regrow: 5,
  seed: 1e3,
  sell: 500,
  col: "#f0c040",
  col2: "#c08a20",
  kind: "root",
  shop: "super",
};

const Lr = {
  n: "Pimiento",
  s: 2,
  days: 8,
  regrow: 3,
  seed: 150,
  sell: 50,
  col: "#e85a2a",
  col2: "#a83a1a",
  kind: "vine",
  long: 1,
  shop: "super",
};

const bushes = {
  arandano: { n: "Arándano", s: 0, days: 9, regrow: 3, seed: 380, sell: 85, col: "#5a5ad8", col2: "#33338f", kind: "bush", shop: "super" },
  mora: { n: "Mora", s: 1, days: 9, regrow: 3, seed: 420, sell: 95, col: "#8a2a6a", col2: "#511040", kind: "bush", shop: "super" },
  grosella: { n: "Grosella", s: 2, days: 10, regrow: 3, seed: 460, sell: 110, col: "#e8414a", col2: "#a82a2a", kind: "bush", shop: "super" },
};

const Pr = {
  ...bushes,
  nabo: wr,
  papa: Mr,
  pepino: Sr,
  tomate: Cr,
  maiz: $r,
  cebolla: jr,
  berenjena: Ar,
  zanahoria: Er,
  batata: Tr,
  pasto: qr,
  fresa: Gr,
  pina: zr,
  pimiento: Lr,
};


export const crops = Pr;
