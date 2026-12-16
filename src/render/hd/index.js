import { buildCottage } from "./house.js";
import { buildPerson } from "./person.js";
import { buildAnimals } from "./animals.js";
import { buildShop } from "./shop.js";
import { buildChurch, buildTownHall } from "./civic.js";
import { buildBarn, buildCoop, buildRanch, buildSmithy } from "./rural.js";

// Sprites HD por id de edificio (mismos ids que usa spriteLib.building / spriteLib.district).
export const buildHdArt = () => ({
  casaL: buildCottage({ seed: 11, roof: ["#a8331f", "#c4452a", "#d85a30", "#e8793a"], shutters: "#4f8f86", flowers: ["#e8414a", "#ff7a7a"], door: "#8a3a52" }),
  casaT: buildCottage({ seed: 23, roof: ["#2e5a6a", "#3a7080", "#4a8a98", "#5ea0a8"], shutters: "#b8553a", flowers: ["#ffffff", "#ffd0e0"], wall: "#e6e8dc", door: "#3a5a8a", flip: true, pots: [["#ff9ac0", "#ffc0d8", "#ff7aa8"], ["#ffffff", "#e8e8f8", "#c8d8f0"]] }),
  casaA: buildCottage({ seed: 37, roof: ["#b8651e", "#d4792a", "#e8923a", "#f0a850"], shutters: "#5a7a3a", flowers: ["#f0c030", "#ff9a3a"], wall: "#f4e4c0", door: "#5a8a52", pots: [["#e8414a", "#ff6a6a", "#c82a3a"], ["#9a5ad0", "#b07ae0", "#c89af0"]] }),
  casaB: buildCottage({ seed: 41, roof: ["#5a3a78", "#7a4a98", "#9a62b8", "#b07ad0"], shutters: "#d8a030", flowers: ["#9a5ad0", "#ffffff"], wall: "#ece0d0", door: "#c0402e", flip: true, pots: [["#4caf3c", "#6ac85a", "#8ee070"], ["#f0c030", "#ffd84a", "#e8a820"]] }),
  super: buildShop({ seed: 5, tiles: 5, wall: "#f0e0b8", roof: ["#2e6a4a", "#3a8058", "#4a9a68", "#5eb07a"], awning: ["#e8414a", "#fff4e0"], door: "#3a7a4a", emblem: "basket" }),
  taberna: buildShop({ seed: 7, tiles: 5, wall: "#d8b890", roof: ["#6a3a24", "#8a4a2c", "#a85e38", "#c4784a"], awning: ["#f0a030", "#7a3a1c"], door: "#5a3418", emblem: "mug", board: "#4a2a14" }),
  carpin: buildShop({ seed: 9, tiles: 5, wall: "#e4cfa0", roof: ["#5a4a3a", "#7a6450", "#94806a", "#ac9a84"], awning: ["#4a7a3a", "#e8e0c0"], door: "#7a4a24", emblem: "saw" }),
  clinica: buildShop({ seed: 13, tiles: 4, wall: "#f4f0e8", roof: ["#3a5a8a", "#4a72a8", "#5e8ac4", "#78a2d8"], awning: ["#ffffff", "#e8414a"], door: "#5a8ad0", emblem: "cross", board: "#cfd4dc", crates: false }),
  biblio: buildShop({ seed: 17, tiles: 5, wall: "#e6dcc8", roof: ["#4a3a78", "#5e4a96", "#7a62b4", "#947acc"], awning: ["#5a4a96", "#f0e8d8"], door: "#4a3a6a", emblem: "book", board: "#3a2a58" }),
  establo: buildBarn({ tiles: 4, seed: 19 }),
  ganaderia: buildRanch({ tiles: 5, seed: 23 }),
  herreria: buildSmithy({ tiles: 4, seed: 29 }),
  gallinero: buildCoop({ tiles: 4, seed: 31 }),
  iglesia: buildChurch({ tiles: 6, seed: 37 }),
  ayunt: buildTownHall({ tiles: 6, seed: 41 }),
});
