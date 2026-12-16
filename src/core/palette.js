// Paletas de color por estación y utilidades de color.


export const hexToRgb = (a) => [
      parseInt(a.slice(1, 3), 16),
      parseInt(a.slice(3, 5), 16),
      parseInt(a.slice(5, 7), 16),
    ];

export const lerpRgb = (a, o, n) => [
      a[0] + (o[0] - a[0]) * n,
      a[1] + (o[1] - a[1]) * n,
      a[2] + (o[2] - a[2]) * n,
    ];

export const GRASS_COLORS = [
      ["#2f6a2c", "#468e3a", "#5aa846", "#72bd54", "#94d46a"],
      ["#285e28", "#3c7f34", "#4f9840", "#66ae4c", "#86c85c"],
      ["#6a4e1e", "#8a682a", "#a8843a", "#c29e4e", "#d9b866"],
      ["#aebccb", "#c8d3de", "#dde5ee", "#eef3f8", "#ffffff"],
    ];

export const PATH_COLORS = [
      ["#8a6640", "#a8834e", "#c09c66", "#d4b480", "#e8cfa0"],
      ["#8a6640", "#a8834e", "#c09c66", "#d4b480", "#e8cfa0"],
      ["#7e5e3a", "#9c7a4a", "#b49262", "#c8aa7c", "#ddc49a"],
      ["#8c8278", "#a89e94", "#c0b8ae", "#d6d0c8", "#ece8e2"],
    ];

export const SOIL_DRY_COLORS = ["#4a2c16", "#64401f", "#7e552c", "#97693a", "#b4854e"];

export const SOIL_WET_COLORS = ["#26160c", "#352012", "#452c1a", "#583a24", "#86684e"];

export const FOLIAGE_COLORS = [
      ["#1e3e1c", "#284c24", "#32582c", "#40683a"],
      ["#1a381a", "#244622", "#2e522a", "#3a6034"],
      ["#3e3418", "#4c4020", "#5a4c28", "#6a5a34"],
      ["#98a6b4", "#aab8c4", "#bcc8d2", "#d0dae2"],
    ];

export const SAND_COLORS = ["#5e5034", "#8a7a50", "#b8a676", "#d4c494", "#e6d8ac"];

export const WINTER_SAND_COLORS = ["#7a8696", "#98a6b6", "#b8c4d2", "#d0dae4", "#e6edf4"];
