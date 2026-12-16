import { buildCottage } from "./house.js";

// Sprites HD por id de edificio (mismos ids que usa spriteLib.building / spriteLib.district).
export const buildHdArt = () => ({
  casaL: buildCottage({ seed: 11, roof: ["#a8331f", "#c4452a", "#d85a30", "#e8793a"], shutters: "#4f8f86", flowers: ["#e8414a", "#ff7a7a"], door: "#8a3a52" }),
  casaT: buildCottage({ seed: 23, roof: ["#2e5a6a", "#3a7080", "#4a8a98", "#5ea0a8"], shutters: "#b8553a", flowers: ["#ffffff", "#ffd0e0"], wall: "#e6e8dc", door: "#3a5a8a", flip: true, pots: [["#ff9ac0", "#ffc0d8", "#ff7aa8"], ["#ffffff", "#e8e8f8", "#c8d8f0"]] }),
  casaA: buildCottage({ seed: 37, roof: ["#b8651e", "#d4792a", "#e8923a", "#f0a850"], shutters: "#5a7a3a", flowers: ["#f0c030", "#ff9a3a"], wall: "#f4e4c0", door: "#5a8a52", pots: [["#e8414a", "#ff6a6a", "#c82a3a"], ["#9a5ad0", "#b07ae0", "#c89af0"]] }),
  casaB: buildCottage({ seed: 41, roof: ["#5a3a78", "#7a4a98", "#9a62b8", "#b07ad0"], shutters: "#d8a030", flowers: ["#9a5ad0", "#ffffff"], wall: "#ece0d0", door: "#c0402e", flip: true, pots: [["#4caf3c", "#6ac85a", "#8ee070"], ["#f0c030", "#ffd84a", "#e8a820"]] }),
});
