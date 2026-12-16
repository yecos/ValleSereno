// Constantes, estado mutable y utilidades de arranque (nombres aún minificados).
// Extraído de game.js; los nombres internos siguen minificados.
import { Q } from '../audio/audio.js';
import { Za } from '../data/index.js';
import { Jt, S } from '../render/character.js';
import { V } from '../render/sprites.js';
import { STATE } from './store.js';

export const u = 16;

export const xe = 86;

export const Ce = 20;

export const At = "valle-sereno-v1";

export const Oe = ["Primavera", "Verano", "Otoño", "Invierno"];

export const Et = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

export const An = { sol: "Soleado", lluvia: "Lluvia", nieve: "Nieve" };

export const rr = ["primavera", "verano", "otono", "invierno"];

export const La = Za.crops;

export const pe = Za.tools;

export const Tt = 10;

export const qt = 1500;

export const En = {
      C: 1,
      cwall: 1,
      palm: 1,
      tree: 1,
      fence: 1,
      rock: 1,
      weed: 1,
      water: 1,
      bld: 1,
      bush: 1,
      lamp: 1,
      trough: 1,
      bench: 1,
      branch: 1,
      stump: 1,
      incub: 1,
      W: 1,
      w: 1,
      c: 1,
      B: 1,
      T: 1,
      S: 1,
      t: 1,
      X: 1,
      K: 1,
      F: 1,
      Q: 1,
      H: 1,
      I: 1,
    };

export const io = [
      { id: "casa", x: 2, y: 1, w: 5, h: 3 },
      { id: "caja", x: 8, y: 3, w: 1, h: 1 },
      { id: "tienda", x: 11, y: 1, w: 3, h: 2 },
      { id: "establo", x: 20, y: 7, w: 4, h: 3, spr: "establo" },
      { id: "gallinero", x: 15, y: 1, w: 4, h: 3, spr: "gallinero" },
      { id: "herreria", x: 28, y: 1, w: 4, h: 3, spr: "herreria" },
      { id: "ganaderia", x: 33, y: 1, w: 5, h: 3, spr: "ganaderia" },
      { id: "ayunt", x: 44, y: 1, w: 6, h: 3, spr: "ayunt" },
      { id: "casaL", x: 30, y: 7, w: 4, h: 3, spr: "casaL" },
      { id: "casaT", x: 50, y: 7, w: 4, h: 3, spr: "casaT" },
      { id: "super", x: 57, y: 1, w: 5, h: 3, spr: "super", d: 1 },
      { id: "clinica", x: 63, y: 1, w: 4, h: 3, spr: "clinica", d: 1 },
      { id: "iglesia", x: 70, y: 1, w: 6, h: 3, spr: "iglesia", d: 1 },
      { id: "biblio", x: 78, y: 1, w: 5, h: 3, spr: "biblio", d: 1 },
      { id: "taberna", x: 58, y: 7, w: 5, h: 3, spr: "taberna", d: 1 },
      { id: "carpin", x: 66, y: 7, w: 5, h: 3, spr: "carpin", d: 1 },
      { id: "casaA", x: 72, y: 7, w: 4, h: 3, spr: "casaA", d: 1 },
      { id: "casaB", x: 79, y: 7, w: 4, h: 3, spr: "casaB", d: 1 },
      { id: "mina", x: 8, y: 2, w: 3, h: 3, spr: "mina", d: 1, scene: "hill" },
    ];

export const Tn = [
      "WWWWWWWWWW",
      "WwWWcWwWWW",
      "WBBffffTSW",
      "WBBffffffW",
      "WfffttfffW",
      "WfffrrfffW",
      "WfffrrfffW",
      "XXXXDXXXXX",
    ];

export const Ao = 10;

export const co = 8;

export const qn = Za.quests;

export const Ia = document.getElementById("cv");

export const q = Ia.getContext("2d");

export const fo = document.createElement("canvas");

export const Qe = fo.getContext("2d");

STATE.Ko = null;

STATE.uo = null;

export const Gn = V.cnv(Ao * 16, co * 16);

export const ho = Gn.getContext("2d");

export const Ma = (a) => document.getElementById(a);

export const He = Za.looks;

export const lr = Jt(He.farmer);

export const ir = Jt(He.rosa);

STATE.e = null;

STATE.C = null;

STATE.ca = 3;

export const $a = { x: 0, y: 0 };

STATE.Wa = !0;

STATE.ne = {};

STATE.Qo = 0;

STATE.Oa = !1;

STATE.Gt = 0;

STATE.Ha = null;

STATE.Eo = [];

STATE.To = [];

STATE.mo = 0;

STATE.zt = 0;

STATE.Xo = 0;

STATE.qo = -1;

STATE.bo = !1;

STATE.po = [];

STATE.Go = [];

STATE.Jo = [];

STATE.Zo = [];

STATE.Lt = !1;

STATE.Pt = "";

export const Ro = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

export const zo = () => STATE.e.scene === "house";

export const Te = () => STATE.e.scene === "house" || STATE.e.scene === "in";

export const pa = {};

export const zn = Za.dialogue.rosa;

export const cr = Za.dialogue.rosaSeason;

STATE.Ln = "";

STATE.Lo = 0;

export const le = Za.items;

export const ye = Za.ores;

export const ee = () => ((STATE.e.year - 1) * 4 + STATE.e.season) * 30 + STATE.e.day;

export const $e = () => 100 + [0, 30, 60][STATE.e.house || 0] + Object.keys(STATE.e.berry || {}).length * 10;

export const fr = (a, o) => a >= 1 && a <= 17 && o >= 7 && o <= 18;

export const Pn = (a, o) => a >= 38 && a <= 49 && o >= 5 && o <= 12;

export const We = { x0: 42, y0: 8, x1: 45, y1: 10 };

export const ve = Za.npcs;

STATE.Be = [];

STATE.Qa = null;

STATE.Ba = null;

STATE.se = null;

export const Dn = Za.dialogue.animalNames;

STATE.Xa = null;

export const Dt = [0, 20, 40, 60, 90];

export const On = Za.toolUpgrades.costs;

export const dr = Za.toolUpgrades.text;

export const Hn = Za.houseUpgrades;

export const Ot = Za.festivals;

STATE.go = [];

STATE.Ht = 0;

STATE.at = 0;

export const ur = {
      minero: () => (STATE.e.stats.mineFloor || 0) >= 10,
      lector: () => Object.keys(STATE.e.books || {}).length >= Nt.length,
      recolector: () => (STATE.e.stats.forage || 0) >= 50,
      vecindario: () => ve.every((a) => STATE.e.talk[a.id]),
      primera: () => (STATE.e.stats.harvested || 0) >= 1,
      cien: () => (STATE.e.stats.crops || 0) >= 100,
      g10: () => STATE.e.total >= 1e4,
      g50: () => STATE.e.total >= 5e4,
      g200: () => STATE.e.total >= 2e5,
      corral: () => STATE.e.hens.length >= 4,
      ganadero: () =>
        STATE.e.animals.some((a) => a.type === "vaca") && STATE.e.animals.some((a) => a.type === "oveja"),
      pez: () => (STATE.e.stats.pezL || 0) >= 1,
      oro: () => (STATE.e.stats.oro || 0) >= 1,
      forja: () => STATE.e.lvl.azada >= 3 && STATE.e.lvl.regadera >= 3 && STATE.e.lvl.martillo >= 3,
      amigo: () => ve.some((a) => (STATE.e.fr[a.id] || 0) >= 100),
      boda: () => !!(STATE.e.rom && STATE.e.rom.spouse),
      familia: () => !!(STATE.e.rom && STATE.e.rom.child),
      todos: () => ve.every((a) => (STATE.e.fr[a.id] || 0) >= 50),
      fiesta: () => (STATE.e.stats.fests || 0) >= 4,
      hogar: () => (STATE.e.house || 0) >= 2,
      chef: () => STATE.Ba.ach.chef(),
      duendes: () => STATE.Ba.ach.duendes(),
      bendita: () => STATE.Ba.ach.bendita(),
      fiestero: () => STATE.Ba.ach.fiestero(),
    };

export const Xe = Za.achievements.map((a) => [a.id, a.n, a.d, ur[a.id]]);

export const Po = (a, o) => (a.s === -1 ? o < 3 : a.s === o);

export const hr = (a) => (a.s === -1 ? "primavera a otoño" : Oe[a.s]);

export const mr = { azada: 1, regadera: 1, hoz: 1 };

export const Bn = [8, 16, 32];

export const Do = () => Bn[STATE.e.bagLv || 0];

STATE.he = null;

export const In = {};

STATE.me = [];

STATE.Bt = "";

export const It = Za.shops;

export const Nn = Za.forage;

export const Fn = Za.mine;

export const Nt = Za.books;

export const Ft = () => (STATE.e.day - 1) % 7;

STATE.Ya = null;

STATE.de = 86;

STATE.re = 20;

STATE.yo = null;

STATE.vo = new Set();

export const Je = {};

export const te = { hill: null, beach: null, mine: { map: null, floor: 0, gen: 0 } };

export const Ze = () => (STATE.e.scene === "mine" ? "cave" : STATE.e.scene === "beach" ? "sand" : "grass");

export const Wt = (a, o) =>
      STATE.Be.find(
        (n) => n.vis && n.scene === STATE.e.scene && Math.abs(n.x - a) < 12 && Math.abs(n.y - o) < 12,
      );

export const ue = {
      coop: { g: 3e3, w: 150, t: "Gallinero más grande", d: "Hasta 10 gallinas." },
      barn: { g: 5e3, w: 300, t: "Establo más grande", d: "Hasta 10 vacas y ovejas." },
    };

export const Wn = {};

export const Ie = (a) => [
      parseInt(a.slice(1, 3), 16),
      parseInt(a.slice(3, 5), 16),
      parseInt(a.slice(5, 7), 16),
    ];

export const we = (a, o, n) => [
      a[0] + (o[0] - a[0]) * n,
      a[1] + (o[1] - a[1]) * n,
      a[2] + (o[2] - a[2]) * n,
    ];

export const br = [
      ["#2f6a2c", "#468e3a", "#5aa846", "#72bd54", "#94d46a"],
      ["#285e28", "#3c7f34", "#4f9840", "#66ae4c", "#86c85c"],
      ["#6a4e1e", "#8a682a", "#a8843a", "#c29e4e", "#d9b866"],
      ["#aebccb", "#c8d3de", "#dde5ee", "#eef3f8", "#ffffff"],
    ];

export const pr = [
      ["#8a6640", "#a8834e", "#c09c66", "#d4b480", "#e8cfa0"],
      ["#8a6640", "#a8834e", "#c09c66", "#d4b480", "#e8cfa0"],
      ["#7e5e3a", "#9c7a4a", "#b49262", "#c8aa7c", "#ddc49a"],
      ["#8c8278", "#a89e94", "#c0b8ae", "#d6d0c8", "#ece8e2"],
    ];

export const gr = ["#4a2c16", "#64401f", "#7e552c", "#97693a", "#b4854e"];

export const yr = ["#26160c", "#352012", "#452c1a", "#583a24", "#86684e"];

export const Vt = [
      ["#1e3e1c", "#284c24", "#32582c", "#40683a"],
      ["#1a381a", "#244622", "#2e522a", "#3a6034"],
      ["#3e3418", "#4c4020", "#5a4c28", "#6a5a34"],
      ["#98a6b4", "#aab8c4", "#bcc8d2", "#d0dae2"],
    ];

export const vr = ["#5e5034", "#8a7a50", "#b8a676", "#d4c494", "#e6d8ac"];

export const kr = ["#7a8696", "#98a6b6", "#b8c4d2", "#d0dae4", "#e6edf4"];

STATE.Ut = null;

STATE.ka = null;

STATE.Oo = [];

STATE.Ho = [];

export const Ea = V.h3;

export const xr = [
      [1, 0, 1],
      [-1, 0, 1],
      [0, 1, 1],
      [0, -1, 1],
      [2, 0, 2],
      [-2, 0, 2],
      [0, 2, 2],
      [0, -2, 2],
      [2, 1, 2],
      [-2, -1, 2],
      [3, 0, 3],
      [-3, 0, 3],
      [0, 3, 3],
      [0, -3, 3],
      [2, 2, 3],
      [-2, 2, 3],
      [2, -2, 3],
      [-2, -2, 3],
    ];

export const Vn = "#2b1a10";

export const Ve = document.createElement("canvas");

export const Bo = Ve.getContext("2d");

STATE.Io = [];

export const qe = document.createElement("canvas");

export const je = qe.getContext("2d");

STATE.et = [];

STATE._t = 0;

export const Un = {};

STATE.Yt = null;

STATE.Kt = null;

export const _n = {};

export const Ue = [
      [0, "#323c7a"],
      [5.6, "#323c7a"],
      [6.2, "#7a6aa0"],
      [7, "#f0c4b4"],
      [8.4, "#ffffff"],
      [15.6, "#ffffff"],
      [17, "#ffe2b4"],
      [18.1, "#f0a07e"],
      [19.1, "#8a6ca4"],
      [20.2, "#3a4484"],
      [26, "#323c7a"],
    ];

STATE.Yn = "";

STATE.Kn = -1;

STATE.Qn = -1;

STATE.Xn = performance.now();

STATE.Qt = 0;

STATE.Xt = {};

STATE.ko = 0;

export const ot = {
    ArrowUp: "up",
    KeyW: "up",
    ArrowDown: "down",
    KeyS: "down",
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
  };
