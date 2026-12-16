import { buildCottage } from "./house.js";

// Sprites HD por id de edificio (mismos ids que usa spriteLib.district).
export const buildHdArt = () => ({
  casaL: buildCottage({ seed: 11, roof: ["#a8331f", "#c4452a", "#d85a30", "#e8793a"], shutters: "#4f8f86", flowers: ["#e8414a", "#ff7a7a"] }),
});
