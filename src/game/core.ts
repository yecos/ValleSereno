// @ts-nocheck
// Núcleo del juego. Se irá dividiendo en sistemas (mundo, entidades, interfaz) en próximas versiones.
import { SPR } from '../art/sprites';
import '../art/art2';
import '../art/art3';
import '../art/art4';
import '../art/art5';
import { AUD } from '../audio/audio';
import { D } from '../data';
import { character, portrait } from '../art/chars';
import { interior, farmhouse, stall } from '../art/interiors';
import { logo, dayDial } from '../art/ui';
import { makeRomance, FAMILY } from './romance';
import { makePhase4 } from './phase4';
import { makeBarns } from './barns';
import { PLATFORM } from '../platform/platform';
// Valle Sereno — lógica, escenas y presentación
{
const T = 16, MW = 86, MH = 20, SAVE = 'valle-sereno-v1';
const SEASONS = ['Primavera', 'Verano', 'Otoño', 'Invierno'];
const WEEK = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const WNAME = { sol: 'Soleado', lluvia: 'Lluvia', nieve: 'Nieve' };
const SONG = ['primavera', 'verano', 'otono', 'invierno'];
const CROPS = D.crops;
const TOOLS = D.tools;
const EGG = 50, FEED = 10, HEN = 1500;
const SOLID = { C: 1, cwall: 1, palm: 1, tree: 1, fence: 1, rock: 1, weed: 1, water: 1, bld: 1, bush: 1, lamp: 1, trough: 1, bench: 1, branch: 1, stump: 1, incub: 1, W: 1, w: 1, c: 1, B: 1, T: 1, S: 1, t: 1, X: 1, K: 1, F: 1, Q: 1, H: 1, I: 1 };
const BLDS = [{ id: 'casa', x: 2, y: 1, w: 5, h: 3 }, { id: 'caja', x: 8, y: 3, w: 1, h: 1 }, { id: 'tienda', x: 11, y: 1, w: 3, h: 2 }, { id: 'establo', x: 20, y: 7, w: 4, h: 3, spr: 'establo' }, { id: 'gallinero', x: 15, y: 1, w: 4, h: 3, spr: 'gallinero' }, { id: 'herreria', x: 28, y: 1, w: 4, h: 3, spr: 'herreria' }, { id: 'ganaderia', x: 33, y: 1, w: 5, h: 3, spr: 'ganaderia' }, { id: 'ayunt', x: 44, y: 1, w: 6, h: 3, spr: 'ayunt' }, { id: 'casaL', x: 30, y: 7, w: 4, h: 3, spr: 'casaL' }, { id: 'casaT', x: 50, y: 7, w: 4, h: 3, spr: 'casaT' }, { id: 'super', x: 57, y: 1, w: 5, h: 3, spr: 'super', d: 1 }, { id: 'clinica', x: 63, y: 1, w: 4, h: 3, spr: 'clinica', d: 1 }, { id: 'iglesia', x: 70, y: 1, w: 6, h: 3, spr: 'iglesia', d: 1 }, { id: 'biblio', x: 78, y: 1, w: 5, h: 3, spr: 'biblio', d: 1 }, { id: 'taberna', x: 58, y: 7, w: 5, h: 3, spr: 'taberna', d: 1 }, { id: 'carpin', x: 66, y: 7, w: 5, h: 3, spr: 'carpin', d: 1 }, { id: 'casaA', x: 72, y: 7, w: 4, h: 3, spr: 'casaA', d: 1 }, { id: 'casaB', x: 79, y: 7, w: 4, h: 3, spr: 'casaB', d: 1 }, { id: 'mina', x: 8, y: 2, w: 3, h: 3, spr: 'mina', d: 1, scene: 'hill' }];
const HOUSE = ['WWWWWWWWWW', 'WwWWcWwWWW', 'WBBffffTSW', 'WBBffffffW', 'WfffttfffW', 'WfffrrfffW', 'WfffrrfffW', 'XXXXDXXXXX'];
const HW = 10, HH = 8;
const QUESTS = D.quests;

const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
const lc = document.createElement('canvas'), lx = lc.getContext('2d');
let ground = null, gx = null;
const houseC = SPR.cnv(HW * T, HH * T), hx = houseC.getContext('2d');
const $ = id => document.getElementById(id);
const LOOKS = D.looks;
const FARMER = character(LOOKS.farmer), ROSA = character(LOOKS.rosa);
for (const id in LOOKS) if (id !== 'farmer' && id !== 'rosa') SPR.npcs[id] = character(LOOKS[id]);
let G = null, P = null, S = 3, cam = { x: 0, y: 0 }, paused = true, held = {}, toastT = 0, demo = false, clock = 0;
let swing = null, parts = [], floats = [], shake = 0, stepT = 0, blockedT = 0, groundSeason = -1, collapsing = false;
let bugs = [], clouds = [], leaves = [], precip = [], repaintFarm = false, npcKey = '';

/* ---------- partida ---------- */
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function decorate(map) {
  const put = (x, y, o) => { if (map[y][x].k === 'grass') map[y][x] = o; };
  put(10, 3, { k: 'lamp' });
  put(1, 2, { k: 'flower', v: 0 }); put(1, 3, { k: 'flower', v: 1 }); put(7, 1, { k: 'flower', v: 2 }); put(7, 2, { k: 'flower', v: 0 });
  put(24, 5, { k: 'bush' }); put(1, 5, { k: 'bush' });
  put(9, 1, { k: 'flower', v: 3 }); put(14, 3, { k: 'flower', v: 1 });
}
function newGame(isDemo) {
  const r = rng(isDemo ? 7 : Date.now() & 0xffff), map = [];
  for (let y = 0; y < MH; y++) { const row = []; for (let x = 0; x < MW; x++) {
    let k = 'grass';
    if (x >= 26) k = 'grass';
    else if (x === 0 || y === 0 || x === 25 || y === MH - 1) k = 'tree';
    else if (y === 4) k = 'path';
    else if (y === 6) k = (x === 12 || x === 13) ? 'path' : 'fence';
    else if (x >= 20 && x <= 23 && y >= 1 && y <= 3) k = 'water';
    else if (y >= 7 && x <= 17) { const v = r(); k = v < .13 ? 'rock' : v < .33 ? 'weed' : 'grass'; }
    row.push({ k }); } map.push(row); }
  for (const b of BLDS) if (b.x < 18 && !b.scene) for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) map[y][x] = { k: 'bld', b: b.id };
  decorate(map); farmExtras(map); buildTown(map, r); buildDistrict(map, r); townExtras(map); farmExits(map); layoutFarm(map); clearPathTrees(map); sprinkleWood(map, 14, 5, r);
  G = { v: 3, own: ['azada', 'regadera', 'martillo', 'semillas', 'mano'], lvl: { azada: 1, regadera: 1, martillo: 1 }, ores: { cobre: 0, plata: 0, oro: 0 }, animals: [], fodder: 0, trough: 0, fr: {}, talk: {}, gift: {}, house: 0, fest: {}, ach: {}, seasonShip: 0, ended: false, day: 1, season: 0, year: 1, min: 360, money: 500, st: 100, tool: 0, sel: 'nabo', seeds: { nabo: 1 }, bag: {}, feed: 0, water: 20,
    weather: 'sol', tomorrow: 'sol', ship: 0, shipN: 0, map, hens: [], eggs: [], total: 0, scene: 'farm', stats: {}, quest: 0 };
  P = { x: 4 * T + 8, y: 5 * T + 8, dir: 'down', walk: 0, hold: null, ride: false };
  phase1Defaults(G); G.v = 11;
  if (isDemo) {
    const kinds = ['nabo', 'papa', 'pepino', 'nabo', 'papa', 'pepino'];
    for (let y = 8; y <= 11; y++) for (let x = 3; x <= 10; x++) { const id = kinds[(x + y) % 6]; map[y][x] = { k: 'soil', wet: (x + y) % 3 > 0, crop: { type: id, age: x < 7 ? CROPS[id].days : 2 + (x % 3) } }; }
    for (let i = 0; i < 3; i++) G.hens.push(B.newHen());
    G.animals.push(newAnimal('vaca'), newAnimal('oveja'), newAnimal('vaca'));
  }
  invalidateGround();
}
function migrate() {
  if (!G.v || G.v < 2) { G.v = 2; G.scene = 'farm'; G.stats = G.stats || {}; G.quest = G.quest ?? 0; decorate(G.map); }
  if (G.v < 3) {
    for (const row of G.map) while (row.length < MW) row.push({ k: 'grass' });
    farmExtras(G.map); buildTown(G.map, rng(42));
    Object.assign(G, { v: 3, own: ['azada', 'regadera', 'martillo', 'semillas', 'mano'], lvl: { azada: 1, regadera: 1, martillo: 1 }, ores: { cobre: 0, plata: 0, oro: 0 }, animals: [], fodder: 0, trough: 0, fr: {}, talk: {}, gift: {}, house: 0, fest: {}, ach: {}, seasonShip: 0, ended: false });
    if (G.tool > 4) G.tool = 0;
  }
  if (G.v < 4) { townExtras(G.map); sprinkleWood(G.map, 12, 4); phase1Defaults(G); }
  if (G.v < 5) { for (const row of G.map) while (row.length < MW) row.push({ k: 'grass' }); buildDistrict(G.map, rng(55)); farmExits(G.map); G.v = 5; }
  if (G.v < 6) { B.migrate(G); G.v = 6; }
  if (G.v < 7) { layoutFarm(G.map); G.v = 7; }
  if (G.v < 8) { clearPathTrees(G.map); G.v = 8; }
  if (G.v < 9) { layoutFarm(G.map); G.v = 9; }
  if (G.v < 11) { clearPathTrees(G.map); G.v = 11; }
  G.coopCap = G.coopCap || 6; G.barnCap = G.barnCap || 6; G.books = G.books || {};
}
function save() { if (demo) return; PLATFORM.store.set(SAVE, JSON.stringify({ G, P: { x: P.x, y: P.y, dir: P.dir, hold: P.hold || null, ride: !!P.ride } })); }
function load() { try { const d = JSON.parse(PLATFORM.store.get(SAVE)); if (d && d.G) { G = d.G; P = { ...d.P, walk: 0 }; migrate(); invalidateGround(); return true; } } catch (e) { } return false; }
function hasSave() { return !!PLATFORM.store.get(SAVE); }

/* ---------- utilidades ---------- */
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const inHouse = () => G.scene === 'house';
const indoor = () => G.scene === 'house' || G.scene === 'in';
function tile(x, y) {
  if (G.scene === 'in') { const I2 = intr(G.inside); return (x < 0 || y < 0 || x >= I2.w || y >= I2.h) ? { k: 'W' } : { k: I2.map[y][x] }; }
  if (inHouse()) return (x < 0 || y < 0 || x >= HW || y >= HH) ? { k: 'X' } : { k: P4 ? P4.houseTile(x, y, HOUSE[y][x]) : HOUSE[y][x] };
  const m = M || G.map; return (x < 0 || y < 0 || x >= m[0].length || y >= m.length) ? { k: G.scene === 'mine' ? 'cwall' : 'tree' } : m[y][x];
}
function toast(s) { const t = $('toast'); t.textContent = s; t.classList.add('on'); toastT = 2.8; }
function stat(k, n = 1) { G.stats[k] = (G.stats[k] || 0) + n; }
function bagCount() { return Object.values(G.bag).reduce((a, b) => a + b, 0); }
function fmtTime(m) { const h = Math.floor(m / 60) % 24; return h + ':' + String(m % 60).padStart(2, '0'); }
function cropStage(c) { const d = CROPS[c.type]; if (c.age >= d.days) return 4; if (c.age === 0) return 0; const f = c.age / d.days; return f < .34 ? 1 : f < .67 ? 2 : 3; }
function float(x, y, text, col = '#fff4d8') { floats.push({ x, y, text, col, t: 0 }); }
function emit(kind, x, y, n) {
  const P0 = { dirt: ['#8a5a34', '#6b4224', '#b08050'], water: ['#8fd0f5', '#4f93d6', '#ffffff'], rock: ['#9b9ea6', '#6d7077', '#c8cbd2'], weed: ['#4caf3c', '#2f7a2a', '#86d65e'], spark: ['#fff6a8', '#ffd25a', '#ffffff'], dust: ['#e8d0a0', '#d9b680'], seed: ['#5a3418', '#8a5a32'], feather: ['#ffffff', '#f0e6d0'] }[kind];
  for (let i = 0; i < (n || 8); i++) {
    const a = Math.random() * Math.PI * 2, sp = kind === 'dust' ? 8 : kind === 'spark' ? 18 : 30 + Math.random() * 30;
    parts.push({ x: x + (Math.random() - .5) * 6, y: y + (Math.random() - .5) * 4, vx: Math.cos(a) * sp * .6, vy: kind === 'spark' ? -20 - Math.random() * 20 : -Math.abs(Math.sin(a)) * sp - 10, g: kind === 'spark' || kind === 'feather' ? 10 : 140, life: 0, max: .45 + Math.random() * .4, col: P0[i % P0.length], sz: kind === 'spark' ? 1 : 1 + (Math.random() < .4), floor: y + 4 + Math.random() * 4 });
  }
}

/* ---------- interfaz ---------- */
function dialog(html, btns, cls = '') {
  paused = true; held = {}; clearPad(); const p = $('dlgp');
  p.className = 'panel ' + cls;
  p.innerHTML = html + (btns.length ? '<div class="btns">' + btns.map((b, i) => `<button class="b${i === 0 ? ' pri' : ''}" data-i="${i}">${b.t}</button>`).join('') + '</div>' : '');
  p.querySelectorAll('.btns>.b').forEach(el => el.onclick = () => { AUD.sfx('blip'); const b = btns[+el.dataset.i]; if (!b.keep) close(); b.f && b.f(); });
  $('dlg').classList.add('on');
  const f = p.querySelector('.btns .b'); f && f.focus({ preventScroll: true }); p.scrollTop = 0;
}
function close() { $('dlg').classList.remove('on'); paused = false; }
function typeInto(el, text) { let i = 0; const go = () => { if (!el.isConnected) return; i += 2; el.textContent = text.slice(0, i); if (i < text.length) { if (i % 6 === 0) AUD.sfx('tick'); setTimeout(go, 22); } else el.classList.add('done'); }; el.parentElement.onclick = () => { i = text.length; el.textContent = text; el.classList.add('done'); }; go(); }
function say(name, text, btns, portrait) {
  dialog(`<div class="say">${portrait ? `<img class="por" src="${portrait}" alt="">` : ''}<div><div class="tag">${name}</div><p class="tw"></p></div></div>`, btns);
  typeInto($('dlgp').querySelector('.tw'), text);
}
function fade(label, cb, hold = 350) {
  const f = $('fade'); f.querySelector('span').textContent = label || ''; f.classList.add('on'); paused = true; held = {}; clearPad();
  setTimeout(() => { cb(); setTimeout(() => { f.classList.remove('on'); }, hold); }, 420);
}
const ICON = {};
function icons() {
  for (const t of TOOLS) ICON[t.id] = SPR.url(SPR.TOOLART[t.id], 4);
  for (const id in CROPS) ICON[id] = SPR.url(SPR.cropIcon(CROPS[id]), 3);
  for (const k of ['huevo', 'feed', 'sol', 'lluvia', 'nieve', 's0', 's1', 's2', 's3']) ICON[k] = SPR.url(SPR.ICONS[k], 3);
  ICON.hen = SPR.url(SPR.hen.right[0], 3); ICON.rosa = SPR.url(portrait(LOOKS.rosa), 3); ICON.farmer = SPR.url(portrait(LOOKS.farmer), 3);
  for (const k in SPR.ICON3) ICON[k] = SPR.url(SPR.ICON3[k], 3);
  for (const k in SPR.npcs) ICON['npc_' + k] = LOOKS[k] ? SPR.url(portrait(LOOKS[k]), 3) : SPR.url(SPR.npcs[k].down[0], 4);
  for (const k in SPR.ICON4) ICON[k] = SPR.url(SPR.ICON4[k], 3);
  for (const k in SPR.ICON5) ICON[k] = SPR.url(SPR.ICON5[k], 3);
  for (const k in FAMILY.icons) ICON[k] = SPR.url(FAMILY.icons[k], 3);
  if (P4) Object.assign(ICON, P4.icons());
  ICON.lecheB = ICON.lecheO = ICON.leche; ICON.lanaF = ICON.lana; ICON.casa = SPR.url(SPR.house(0), 1);
}
const ROSA_LINES = D.dialogue.rosa;
const ROSA_SEASON = D.dialogue.rosaSeason;
function shop() {
  const list = Object.entries(CROPS).filter(([, c]) => inSeason(c, G.season) && !c.shop && c.kind !== 'grass');
  const rows = list.map(([id, c]) => `<div class="row"><img src="${ICON[id]}" alt=""><div><b>${c.n}</b> <span class="pr">${c.seed} G</span><small>${c.days} días${c.regrow ? ' · rebrota cada ' + c.regrow : ''} · vende a ${c.sell} G c/u</small></div><button class="b" data-buy="${id}" ${G.money < c.seed ? 'disabled' : ''}>Comprar</button></div>`).join('');
  const extra = `<div class="row"><img src="${ICON.feed}" alt=""><div><b>Alimento</b> <span class="pr">${FEED} G</span><small>Una ración por gallina al día. Tienes ${G.feed}.</small></div><button class="b" data-buy="feed" ${G.money < FEED ? 'disabled' : ''}>Comprar</button></div>
  <div class="row"><img src="${ICON.hen}" alt=""><div><b>Gallina</b> <span class="pr">${HEN} G</span><small>Pone un huevo si comió el día anterior. Tienes ${G.hens.length}/${G.coopCap || 6}.</small></div><button class="b" data-buy="hen" ${G.money < HEN || G.hens.length + G.chicks.length >= (G.coopCap || 6) ? 'disabled' : ''}>Comprar</button></div>`;
  const nb = BAG_CAPS[(G.bagLv || 0) + 1], bagPrice = [0, 3000, 8000][(G.bagLv || 0) + 1];
  const extra2 = `<div class="row"><img src="${ICON.bebida}" alt=""><div><b>Bebida energética</b> <span class="pr">150 G</span><small>+20 energía y quita cansancio.</small></div><button class="b" data-buy="bebida" ${G.money < 150 ? 'disabled' : ''}>Comprar</button></div>`
    + (nb ? `<div class="row"><img src="${ICON.mochila}" alt=""><div><b>Mochila de ${nb}</b> <span class="pr">${bagPrice} G</span><small>Ahora llevas hasta ${bagCap()} objetos.</small></div><button class="b" data-buy="mochila" ${G.money < bagPrice ? 'disabled' : ''}>Comprar</button></div>` : '')
    + (G.berry.rosa ? '' : `<div class="row"><img src="${ICON.baya}" alt=""><div><b>Baya de poder</b> <span class="pr">5000 G</span><small>Solo tengo una. Sube tu energía máxima.</small></div><button class="b" data-buy="baya" ${G.money < 5000 ? 'disabled' : ''}>Comprar</button></div>`);
  dialog(`<div class="say"><img class="por" src="${ICON.rosa}" alt=""><div><div class="tag">Doña Rosa</div><p class="tw"></p></div></div>
    <div class="wallet">Tienes <b>${G.money} G</b> · cada bolsa siembra 3×3</div>${rows || '<p>No hay semillas esta estación.</p>'}${extra}${extra2}`, [{ t: 'Salir' }]);
  typeInto($('dlgp').querySelector('.tw'), Math.random() < .5 ? ROSA_SEASON[G.season] : ROSA_LINES[Math.floor(Math.random() * ROSA_LINES.length)]);
  $('dlgp').querySelectorAll('[data-buy]').forEach(b => b.onclick = () => {
    const id = b.dataset.buy;
    if (id === 'bebida') { G.money -= 150; G.bag.bebida = (G.bag.bebida || 0) + 1; }
    else if (id === 'mochila') { G.money -= [0, 3000, 8000][(G.bagLv || 0) + 1]; G.bagLv = (G.bagLv || 0) + 1; toast(`Ahora llevas hasta ${bagCap()} objetos.`); }
    else if (id === 'baya') { G.money -= 5000; powerBerry('rosa', 'Doña Rosa te vendió su baya de poder.'); }
    else if (id === 'feed') { G.money -= FEED; G.feed++; }
    else if (id === 'hen') { G.money -= HEN; G.hens.push(B.newHen()); stat('hens'); }
    else { G.money -= CROPS[id].seed; G.seeds[id] = (G.seeds[id] || 0) + 1; G.sel = id; }
    AUD.sfx('moneda'); checkQuest(); const sc = $('dlgp').scrollTop; shop(); $('dlgp').scrollTop = sc;
  });
}
function bag() {
  AUD.sfx('menu');
  const tools = TOOLS.map((t, i) => G.own.includes(t.id) ? `<button class="slot${G.tool === i ? ' sel' : ''}" data-tool="${i}"><img src="${ICON[t.id]}" alt=""><b>${t.n}</b>${G.lvl[t.id] > 1 ? `<i>${'★'.repeat(G.lvl[t.id] - 1)}</i>` : t.id === 'regadera' ? `<i>${G.water}</i>` : ''}</button>` : '').join('');
  const seeds = Object.entries(G.seeds).filter(([, n]) => n > 0).map(([id, n]) => `<button class="slot${G.sel === id ? ' sel' : ''}${!inSeason(CROPS[id], G.season) ? ' off' : ''}" data-seed="${id}"><img src="${ICON[id]}" alt=""><b>${CROPS[id].n}</b><i>×${n}</i></button>`).join('') || '<p>No tienes semillas. Cómpralas con Doña Rosa.</p>';
  const items = Object.entries(G.bag).filter(([, n]) => n > 0).map(([id, n]) => `<button class="slot" data-eat="${id}"><img src="${iconOf(id)}" alt=""><b>${itemName(id)}</b><i>×${n}</i></button>`).join('');
  const misc = [['madera', 'Madera', G.wood], ['feed', 'Alimento', G.feed], ['forraje', 'Forraje (silo)', G.fodder], ['cobre', 'Cobre', G.ores.cobre], ['plata', 'Plata', G.ores.plata], ['oro', 'Oro', G.ores.oro]].filter(m => m[2]).map(([k, n, v]) => `<div class="slot"><img src="${ICON[k]}" alt=""><b>${n}</b><i>×${v}</i></div>`).join('');
  dialog(`<h2>Bolsa</h2><h3>Herramientas</h3><div class="grid">${tools}</div><h3>Semillas</h3><div class="grid">${seeds}</div><h3>Mochila ${bagCount()}/${bagCap()} <small>(toca un objeto para comerlo o sacarlo)</small></h3><div class="grid">${items || '<p>Vacía. Cosecha con la Mano y deja todo en la caja roja.</p>'}</div>${misc ? `<h3>Materiales</h3><div class="grid">${misc}</div>` : ''}
    <p class="foot">Envíos de hoy: ${G.shipN} (${G.ship} G) · Ganado en total: ${G.total.toLocaleString('es-CO')} G · Animales: ${G.animals.length}</p>`, [{ t: 'Cerrar' }, { t: 'Vecinos', f: relations }, { t: 'Logros', f: achievements }, { t: 'Opciones', f: options }, { t: 'Ayuda', f: help }]);
  $('dlgp').querySelectorAll('[data-tool]').forEach(b => b.onclick = () => { G.tool = +b.dataset.tool; AUD.sfx('blip'); bag(); });
  $('dlgp').querySelectorAll('[data-seed]').forEach(b => b.onclick = () => { G.sel = b.dataset.seed; G.tool = 3; AUD.sfx('blip'); bag(); });
  $('dlgp').querySelectorAll('[data-eat]').forEach(b => b.onclick = () => {
    const id = b.dataset.eat, e = itemEat(id);
    const take = { t: 'Sacar a la mano', f: () => { if (P.hold) return toast('Ya tienes algo en las manos.'); G.bag[id]--; lift(id); } };
    if (!e) return dialog(`<h2>${itemName(id)}</h2><p>No se come. Puedes sacarlo para enviarlo, regalarlo o usarlo.</p>`, [take, { t: 'Volver', f: bag }]);
    dialog(`<h2>${itemName(id)}</h2><p>Comerlo recupera ${e} de energía${id === 'bebida' ? ' y quita cansancio' : ''}. Tienes ${Math.round(G.st)} de ${maxSt()}.</p>`, [{ t: 'Comer', f: () => { G.bag[id]--; G.st = Math.min(maxSt(), G.st + e); G.fat = Math.max(0, G.fat - (id === 'bebida' ? 30 : Math.round(e / 3))); AUD.sfx('huevo'); float(P.x, P.y - 22, `+${e} energía`, '#a8ff8a'); } }, take, { t: 'Volver', f: bag }]);
  });
}
function relations() {
  const SE = ['Prim.', 'Ver.', 'Oto.', 'Inv.'], bd = D.romance.bdays, cands = NPCS.filter(n => R.isCand(n.id)), rest = NPCS.filter(n => !R.isCand(n.id));
  const card = n => `<div class="rel"><img class="por" src="${ICON['npc_' + n.id]}" alt=""><div><b>${n.n}</b>${R.hearts(n.id) || heartRow(n.id)}<small>🎂 ${bd[n.id] ? bd[n.id][1] + ' ' + SE[bd[n.id][0]] : '—'}${R.isBday(n.id) ? ' · ¡hoy!' : ''}</small></div></div>`;
  dialog(`<h2>Vecinos</h2><h3>Corazones de color</h3><p class="foot">Gánate a una de ellas con charlas, regalos y sus 4 eventos. Con corazón rojo y la casa ampliada, busca la pluma azul en el supermercado.</p><div class="rels">${cands.map(card).join('')}</div><h3>Amigos</h3><div class="rels">${rest.map(card).join('')}</div>`, [{ t: 'Volver', f: bag }]);
}
function options(fromTitle) {
  dialog(`<h2>Opciones</h2><label class="sl">Música<input type="range" id="vm" min="0" max="1" step=".05" value="${AUD.vol.m}"></label><label class="sl">Efectos y ambiente<input type="range" id="vs" min="0" max="1" step=".05" value="${AUD.vol.s}"></label>`,
    fromTitle ? [{ t: 'Listo', f: title }, { t: 'Pantalla completa', f: () => { fullscreen(); title(); } }] : [{ t: 'Listo' }, { t: 'Pantalla completa', f: fullscreen }, { t: 'Volver al título', f: () => { save(); title(); } }]);
  $('vm').oninput = e => AUD.setVol(+e.target.value, null);
  $('vs').oninput = e => { AUD.setVol(null, +e.target.value); };
  $('vs').onchange = () => AUD.sfx('cosecha');
}
function help(fromTitle) {
  dialog(`<h2>Cómo jugar</h2>
  <p><b>Usar</b> aplica la herramienta en la casilla marcada frente a ti, o habla con quien tengas enfrente. <b>Herr.</b> cambia de herramienta.</p>
  <ol><li>Limpia el campo: maleza con la <b>Mano</b>, rocas con el <b>Martillo</b>. Ara con la <b>Azada</b>, siembra y riega cada día.</li><li>Cosecha y deja todo en la caja roja. Te pagan al día siguiente.</li><li>Sal por el camino del este hacia el <b>pueblo</b>: herrería, ganadería, ayuntamiento, la plaza y el río.</li><li>Tus gallinas viven en el <b>gallinero</b> (esquina del campo): llénales el comedero y recoge los huevos de la paja. Las vacas y ovejas viven en el <b>establo</b>: pon forraje en su comedero; adentro las ordeñas, esquilas y cepillas. Los días de sol salen solas al potrero.</li><li>Habla con los vecinos y hazles regalos para ganar corazones.</li><li>Rompe rocas para encontrar mineral y mejora tus herramientas con Marta. Con herramientas mejoradas, <b>mantén presionado Usar</b> para trabajar un área más grande.</li><li>Lo que cosechas queda <b>en tus manos</b>: llévalo a la caja, regálalo, suéltalo o guárdalo en la mochila con Herr.</li><li>Corta ramas y tocones con el <b>hacha</b> para juntar madera, y pasto con la <b>hoz</b> para llenar el silo.</li><li>Si trabajas cansado, sube el cansancio. Báñate en las aguas termales del pueblo.</li><li>Al norte de la plaza está la <b>colina</b> (recolección y mina) y al sur, cruzando el puente, la <b>playa</b>. Al este hay un barrio con supermercado, clínica, taberna, iglesia, biblioteca y carpintería. Cada vecino sigue su propio horario.</li><li>Lucía, Elena, Valentina, Clara y Marta tienen <b>corazón de color</b>. Al subirlo vivirás sus eventos. Con corazón rojo, sus 4 eventos y la casa ampliada, compra la <b>pluma azul</b> en el supermercado y dásela para pedirle matrimonio. Revisa todo en Bolsa → Vecinos.</li><li>Con la casa completa tienes <b>cocina</b>: aprende recetas en el canal de cocina de la TV. En la colina viven los <b>duendes</b>, que trabajan en tu granja si son tus amigos, y en su lago aparece la <b>Diosa de la Cosecha</b> si le lanzas una ofrenda. Ojo con el pronóstico: en verano hay tifones y en invierno ventiscas.</li></ol>
  <p>Duerme antes de medianoche. Al final del tercer año, tu abuelo evaluará tu granja.</p>
  <p class="foot">Teclado: flechas o WASD mover, Z o Espacio usar, X/Q/E herramienta, C bolsa, F pantalla completa.<br>Mando: stick o cruceta mover, A usar, X o gatillos herramienta, Y o Start bolsa, B volver.</p>`, [{ t: 'Entendido', f: fromTitle === true ? title : null }]);
}

/* ---------- misiones ---------- */
function questVal(q) { return q.k === 'hens' ? G.hens.length : (G.stats[q.k] || 0); }
function checkQuest() {
  const q = QUESTS[G.quest]; if (!q || demo) return;
  if (questVal(q) >= q.n) {
    G.quest++; G.money += q.r; AUD.sfx('mision'); emit('spark', P.x, P.y - 14, 14);
    float(P.x, P.y - 22, q.r ? `¡Objetivo cumplido! +${q.r} G` : '¡Objetivo cumplido!', '#ffe27a');
  }
}
let qKey = '', qShow = 0;
function questCard() {
  const q = QUESTS[G.quest], el = $('quest');
  if (!q || demo || paused) { el.classList.remove('on'); return; }
  const key = G.quest + ':' + questVal(q); if (key !== qKey) { qKey = key; qShow = 6; }
  qShow -= .2; el.classList.toggle('mini', qShow <= 0);
  el.classList.add('on'); el.querySelector('b').textContent = q.t; el.querySelector('i').textContent = `${Math.min(questVal(q), q.n)}/${q.n}`;
}

/* ---------- días ---------- */
function rollWeather(s) { const r = Math.random(); if (s === 3) return r < .3 ? 'nieve' : 'sol'; return r < [.25, .15, .22][s] ? 'lluvia' : 'sol'; }
function newDay(why) {
  const late = G.min >= 24 * 60;
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { const t = G.map[y][x]; if (t.k !== 'soil') continue; const c = t.crop; if (c && !c.dead && t.wet && c.age < CROPS[c.type].days) c.age++; t.wet = false; }
  const fedToday = G.trough === dayId();
  phase1Day(fedToday);
  for (const a of G.animals) { if (a.sick) continue; if (fedToday) { a.aff = Math.min(100, a.aff + 1); if (a.type === 'vaca') a.milk = true; else a.wool = Math.min(3, a.wool + 1); } else { a.aff = Math.max(0, a.aff - 4); a.milk = false; } a.petted = false; }
  B.lay();
  const paid = G.ship; G.money += paid; G.total += paid; G.ship = 0; G.shipN = 0;
  G.day++; let ns = false;
  if (G.day > 30) { G.day = 1; G.season++; ns = true; if (G.season > 3) { G.season = 0; G.year++; } }
  if (ns) { G.seasonShip = 0; for (const row of G.map) for (const t of row) if (t.crop && !inSeason(CROPS[t.crop.type], G.season)) t.crop.dead = true; }
  respawnQuarry();
  const ending = G.year === 4 && G.season === 0 && G.day === 1 && !G.ended;
  for (let i = 0; i < 5; i++) { const x = 1 + Math.floor(Math.random() * 17), y = 7 + Math.floor(Math.random() * (MH - 8)); if (G.map[y][x].k === 'grass' && G.season !== 3) G.map[y][x] = { k: 'weed' }; }
  G.weather = G.tomorrow; G.tomorrow = rollWeather(G.season); P4.weather();
  if (G.weather === 'lluvia') for (const row of G.map) for (const t of row) if (t.k === 'soil') t.wet = true;
  G.min = 360; G.st = Math.round(maxSt() * (why === 'cama' ? (late ? .75 : 1) : .5)); G.fat = why === 'cama' ? (late ? 25 : 0) : 40; if (P.ride) dismount(); if (G.dog) { G.dog.x = 4 * T + 8; G.dog.y = 5 * T + 8; }
  G.scene = 'house'; P.x = 3 * T + 8; P.y = 3 * T + 8; P.dir = 'down';
  stat('slept'); if (ns) invalidateGround(); else repaintFarm = true; npcKey = ''; save();
  const lines = [];
  if (why === 'cansancio') lines.push('Te desmayaste de cansancio. Alguien te llevó a casa. Hoy tienes media energía.');
  if (why === 'tarde') lines.push('Te quedaste dormido afuera. Hoy tienes media energía.');
  if (ns) lines.push(`¡Comienza ${SEASONS[G.season]}! Los cultivos de la estación anterior se marchitaron.`);
  if (paid) lines.push(`El comprador pasó por la caja de envíos: ganaste <b>${paid} G</b>.`);
  lines.push(`Clima: ${P4.wname() || WNAME[G.weather]}${G.weather === 'lluvia' ? '. La lluvia regó tus cultivos.' : '.'}`);
  if (G.animals.some(a => a.sick)) lines.push('Algún animal está enfermo. Dale medicina (la vende Julián) y aliméntalo cada día.');
  if (G.animals.length && !fedToday) lines.push('Tus animales no comieron ayer y están tristes. Pon forraje en el comedero.');
  const f = festToday(); if (f) lines.push(`¡Hoy es el <b>${f.n}</b>! En la plaza del pueblo de ${f.h[0]}:00 a ${f.h[1]}:00.`);
  R.day(lines); P4.day(lines); save();
  return { lines, paid, ending };
}
function sleep(why) {
  if (demo) return;
  AUD.sfx(why === 'cama' ? 'dormir' : 'cansado');
  fade(why === 'cama' ? 'Zzz…' : '…', () => {
    const r = newDay(why);
    setTimeout(() => {
      if (r.ending) { dialog(evaluation(), [{ t: 'Seguir jugando', f: () => sleepMorning(r) }]); AUD.sfx('mision'); return; }
      sleepMorning(r);
    }, 900);
  }, 1300);
}
function sleepMorning(r) {
      dialog(`<div class="morning"><img src="${ICON['s' + G.season]}" alt=""><div><h2>${SEASONS[G.season]} ${G.day}</h2><span>${WEEK[(G.day - 1) % 7]} · Año ${G.year} · Partida guardada</span></div><img src="${ICON[P4.weatherIcon() || G.weather]}" alt=""></div>` + r.lines.map(l => `<p>${l}</p>`).join(''), [{ t: '¡A trabajar!', f: () => { checkQuest(); R.morning(); } }]);
      if (r.paid) AUD.sfx('moneda');
}
function enterHouse() { if (P.ride) return toast('Bájate del caballo para entrar.'); AUD.sfx('puerta'); fade('', () => { G.scene = 'house'; P.x = 4 * T + 8; P.y = 6 * T + 8; P.dir = 'up'; paused = false; }); }
function exitHouse() { const bx = P4.blockedExit(); if (bx) { P.y = 6 * T + 2; P.dir = 'up'; held = {}; clearPad(); AUD.sfx('error'); return toast(bx); }
  AUD.sfx('puerta'); fade('', () => { G.scene = 'farm'; P.x = 4 * T + 8; P.y = 4 * T + 10; P.dir = 'down'; paused = false; }); }

/* ---------- contenido: pueblo, vecinos, animales, pesca, tiendas, festivales, logros ---------- */
const ITEMS = D.items;
const ORES = D.ores;
function itemName(id) { return CROPS[id] ? CROPS[id].n : ITEMS[id] ? ITEMS[id].n : ORES[id] ? ORES[id].n : id; }
function itemSell(id) { return CROPS[id] ? CROPS[id].sell : ITEMS[id] ? ITEMS[id].sell : ORES[id] ? ORES[id].sell : 0; }
function itemEat(id) { return CROPS[id] ? Math.round(CROPS[id].sell / 6) + 5 : ITEMS[id] ? ITEMS[id].eat : 0; }
function iconOf(id) { return ICON[id] || ICON[id.replace(/[BOF]$/, '')] || ''; }
const dayId = () => ((G.year - 1) * 4 + G.season) * 30 + G.day;
const maxSt = () => 100 + [0, 30, 60][G.house || 0] + Object.keys(G.berry || {}).length * 10;
const isField = (x, y) => x >= 1 && x <= 17 && y >= 7 && y <= 18;
const inPlaza = (x, y) => x >= 38 && x <= 49 && y >= 5 && y <= 12;
const FOUNTAIN = { x0: 42, y0: 8, x1: 45, y1: 10 };

/* ---------- mapa: granja ampliada y pueblo ---------- */
function farmExtras(map) {
  map[4][25] = { k: 'path' };
  for (let y = 7; y <= 18; y++) map[y][18] = y === 12 ? { k: 'grass' } : { k: 'fence' };
  for (let y = 7; y <= 18; y++) for (let x = 19; x <= 24; x++) map[y][x] = { k: 'grass' };
  map[10][19] = { k: 'trough' };
  for (const b of BLDS) if (b.x >= 18 && b.x < 26) for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) map[y][x] = { k: 'bld', b: b.id };
}
function buildTown(map, r) {
  for (let y = 0; y < MH; y++) for (let x = 26; x < MW; x++) {
    let k = 'grass';
    if (y === 0 || y === MH - 1 || x === MW - 1) k = 'tree';
    else if (y === 4) k = 'path';
    else if (y >= 15 && y <= 16 && x >= 27) k = 'water';
    else if (inPlaza(x, y)) k = (x >= FOUNTAIN.x0 && x <= FOUNTAIN.x1 && y >= FOUNTAIN.y0 && y <= FOUNTAIN.y1) ? 'water' : 'stone';
    else if ((x === 31 || x === 51) && (y === 5 || y === 6)) k = 'path';
    else if (x === 36 && y >= 5 && y <= 13) k = 'path';
    else if (y === 13 && x >= 36 && x <= 43) k = 'path';
    else if (x >= 27 && x <= 34 && y >= 11 && y <= 13) k = r() < .5 ? 'rock' : 'grass';
    map[y][x] = { k };
  }
  for (const b of BLDS) if (b.x >= 26) for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) map[y][x] = { k: 'bld', b: b.id };
  const put = (x, y, o) => { const k = map[y][x].k; if (k === 'grass' || k === 'stone') { if (k === 'stone') o.g = 'stone'; map[y][x] = o; } };
  for (const [x, y] of [[38, 5], [49, 5], [38, 12], [49, 12], [27, 5], [53, 5]]) put(x, y, { k: 'lamp' });
  for (const [x, y] of [[40, 7], [47, 7], [40, 11], [47, 11]]) put(x, y, { k: 'bench' });
  for (const [x, y] of [[26, 8], [26, 9], [37, 14], [48, 14], [54, 11], [52, 13], [35, 9], [27, 7], [42, 14], [45, 13]]) put(x, y, { k: 'tree' });
  for (const [x, y] of [[32, 6], [39, 6], [48, 6], [41, 12], [46, 12], [50, 10], [29, 6], [55, 6], [53, 6]]) put(x, y, { k: 'flower', v: (x + y) % 4 });
  for (const [x, y] of [[37, 6], [50, 12], [26, 12], [33, 14], [44, 14]]) put(x, y, { k: 'bush' });
}
function respawnQuarry() { for (let y = 11; y <= 13; y++) for (let x = 27; x <= 34; x++) if (G.map[y][x].k === 'grass' && Math.random() < .35) G.map[y][x] = { k: 'rock' }; }

/* ---------- vecinos ---------- */
const NPCS = D.npcs;
let npcs = [], R: any = null, P4: any = null, B: any = null;
function hearts(id) { return Math.floor((G.fr[id] || 0) / 10); }
function heartRow(id) { const h = hearts(id); return `<span class="hearts">${'♥'.repeat(h)}<span>${'♥'.repeat(10 - h)}</span></span>`; }
function addFr(id, n) { G.fr[id] = Math.max(0, Math.min(100, (G.fr[id] || 0) + n)); }
function talk(n) {
  const d = n.d, today = dayId(), first = G.talk[d.id] !== today;
  if (first) { G.talk[d.id] = today; addFr(d.id, 2); }
  if (R.talk(n)) return;
  const tier = hearts(d.id) >= 7 ? 2 : hearts(d.id) >= 3 ? 1 : 0, lines = d.l[tier];
  let text = lines[(today + d.id.length) % lines.length], berry = null;
  if (d.id === 'tomas' && !G.own.includes('cana')) { G.own.push('cana'); text = 'Oye, ¿no tienes caña? Toma la mía vieja, yo tengo otra. Úsala en el estanque o en el río y tira cuando la boya se hunda.'; setTimeout(() => toast('¡Recibiste la Caña de pescar!'), 400); AUD.sfx('mision'); }
  if (d.id === 'julian' && !G.horse && dayId() >= 3) { G.horse = { name: 'Trueno', aff: 0, x: 9 * T + 8, y: 5 * T + 10, brushed: false }; text = 'Tengo un regalo para ti: un caballo joven que se llama Trueno. Ya lo llevé a tu granja. Móntalo con Usar y cepíllalo para que te quiera.'; AUD.sfx('mision'); }
  if (d.id === 'lucia' && hearts('lucia') >= 5 && !G.berry.lucia) { text = 'Encontré esto entre mis flores y pensé en ti. Dicen que da fuerzas.'; berry = () => powerBerry('lucia', 'Lucía te regaló una baya de poder.'); }
  if (d.id === 'tomas' && hearts('tomas') >= 7 && !G.berry.tomas) { text = 'Te llevé a mi lugar secreto del río… y mira lo que encontramos.'; berry = () => powerBerry('tomas', 'Tomás compartió contigo una baya de poder.'); }
  if (!berry) text = R.line(d.id, text); if (R.isBday(d.id)) text = '¡Hoy es mi cumpleaños! ' + text;
  const f = festToday(); if (f && !first) text = `¡Hoy es el ${f.n}! Ven a la plaza.`;
  AUD.sfx('blip');
  dialog(`<div class="say"><img class="por" src="${ICON['npc_' + d.id]}" alt=""><div><div class="tag">${d.n}</div>${R.hearts(d.id) || heartRow(d.id)}<p class="tw"></p></div></div>`,
    berry ? [{ t: '¡Gracias!', f: berry }] : [{ t: 'Adiós' }, { t: G.gift[d.id] === today ? 'Ya le regalaste hoy' : 'Regalar', f: () => G.gift[d.id] === today ? null : giftPick(n) }, ...R.buttons(n)]);
  typeInto($('dlgp').querySelector('.tw'), text);
}
function giftPick(n) {
  const d = n.d, all = { ...G.bag }; for (const k in G.ores) if (G.ores[k]) all[k] = G.ores[k];
  const items = Object.entries(all).filter(([k, v]) => v > 0 && k !== 'pluma');
  dialog(`<h2>Regalar a ${d.n}</h2><div class="grid">${items.map(([id, v]) => `<button class="slot" data-g="${id}"><img src="${iconOf(id)}" alt=""><b>${itemName(id)}</b><i>×${v}</i></button>`).join('') || '<p>No tienes nada para regalar.</p>'}</div>`, [{ t: 'Cancelar' }]);
  $('dlgp').querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
    const id = b.dataset.g; if (G.ores[id]) G.ores[id]--; else G.bag[id]--;
    G.gift[d.id] = dayId(); const like = d.likes.includes(id), hate = d.hates.includes(id);
    const gd = R.giftDelta(d.id, like, hate); addFr(d.id, gd.delta); AUD.sfx(like || gd.bday ? 'mision' : hate ? 'error' : 'cosecha');
    say(d.n, (gd.bday && !hate ? '¡Te acordaste de mi cumpleaños! ' : '') + (like ? '¡Me encanta! Gracias de corazón.' : hate ? 'Eh… gracias, supongo.' : 'Gracias, qué detalle tan bonito.'), [{ t: 'De nada' }], ICON['npc_' + d.id]);
    if (like) float(n.x, n.y - 22, '♥ ♥', '#ff8aa0');
  });
}

/* ---------- animales ---------- */
const ANIMAL_NAMES = D.dialogue.animalNames;
function newAnimal(type) { const i = G.animals.length; return { type, name: ANIMAL_NAMES[(i + (type === 'oveja' ? 3 : 0)) % ANIMAL_NAMES.length], aff: 20, x: (20 + (i % 4)) * T + 8, y: (12 + (i % 3) * 2) * T + 8, tx: 0, ty: 0, t: 0, face: 'right', walk: 0, milk: false, wool: 4, petted: false }; }
function animalAct(a, tool) {
  if (a.sick) { if (G.bag.medicina > 0) { G.bag.medicina--; a.sick = false; a.hungry = 0; AUD.sfx('mision'); return float(a.x, a.y - 14, `${a.name} se curó`, '#a8ff8a'); } AUD.sfx('error'); return toast(`${a.name} está enferma. Compra medicina con Julián.`); }
  if (tool === 'cepillo') { if (a.brushed) return toast(`${a.name} ya está brillante hoy.`); a.brushed = true; a.aff = Math.min(100, a.aff + 2); AUD.sfx('arrancar'); emit('spark', a.x, a.y - 8, 8); return float(a.x, a.y - 14, '♥', '#ff8aa0'); }
  if (tool === 'ordenadora' && a.type === 'vaca') {
    if (!a.milk) { AUD.sfx('error'); return toast(`${a.name} no tiene leche hoy. Aliméntala para que produzca mañana.`); }
    const id = a.aff >= 70 ? 'lecheO' : a.aff >= 35 ? 'lecheB' : 'leche'; a.milk = false; a.aff = Math.min(100, a.aff + 1);
    if (!P.hold) lift(id); else G.bag[id] = (G.bag[id] || 0) + 1; stat('milk'); AUD.sfx('cosecha'); emit('spark', a.x, a.y - 6, 8); return float(a.x, a.y - 14, `+1 ${ITEMS[id].n}`);
  }
  if (tool === 'tijeras' && a.type === 'oveja') {
    if (a.wool < 3) { AUD.sfx('error'); return toast(`A ${a.name} le falta lana. Crece si come cada día.`); }
    const id = a.aff >= 60 ? 'lanaF' : 'lana'; a.wool = 0; if (!P.hold) lift(id); else G.bag[id] = (G.bag[id] || 0) + 1; stat('wool'); AUD.sfx('arrancar'); emit('feather', a.x, a.y - 4, 10); return float(a.x, a.y - 14, `+1 ${ITEMS[id].n}`);
  }
  if (a.petted) { AUD.sfx('blip'); return toast(`${a.name} está contenta. Afecto: ${'♥'.repeat(Math.round(a.aff / 20))}`); }
  a.petted = true; a.aff = Math.min(100, a.aff + 3); AUD.sfx(a.type === 'vaca' ? 'cansado' : 'gallina'); float(a.x, a.y - 14, '♥', '#ff8aa0');
}
function fillTrough() {
  const n = G.animals.length;
  if (!n) return toast('El comedero del potrero. Compra animales en la tienda de Julián.');
  if (G.trough === dayId()) return toast('El comedero ya tiene forraje para hoy.');
  if (G.fodder < n) { AUD.sfx('error'); return toast(`Necesitas ${n} de forraje y tienes ${G.fodder}. Cómpralo con Julián.`); }
  G.fodder -= n; G.trough = dayId(); AUD.sfx('sembrar'); emit('seed', P.x, P.y - 6, 8); float(P.x, P.y - 22, `Forraje para ${n}`);
}

/* ---------- pesca ---------- */
let fishing = null;
function startFishing(x, y) {
  if (x >= FOUNTAIN.x0 && x <= FOUNTAIN.x1 && y >= FOUNTAIN.y0 && y <= FOUNTAIN.y1) return toast('No se pesca en la fuente de la plaza.');
  if (G.map[y][x].hot) return toast('En las aguas termales no hay peces.');
  if (G.st <= 0) return;
  G.st = Math.max(0, G.st - 2); fishing = { x, y, t: 0, bite: 1.2 + Math.random() * 3.2, state: 'wait' }; AUD.sfx('agua'); emit('water', x * T + 8, y * T + 8, 6);
}
function reel() {
  const f = fishing; fishing = null;
  if (f.state !== 'bite') { AUD.sfx('blip'); return toast('Recogiste la línea. Espera a que la boya se hunda.'); }
  const r = Math.random() + (G.weather === 'lluvia' ? .12 : 0) + (G.scene === 'beach' ? .1 : 0), id = r > .9 ? 'pezL' : r > .58 ? 'pezM' : 'pezS';
  if (Math.random() < .03 && powerBerry('pesca', 'Algo brillaba en el anzuelo: ¡una baya de poder!')) return;
  G.bag[id] = (G.bag[id] || 0) + 1; stat('fish'); stat(id); AUD.sfx('cosecha'); emit('water', f.x * T + 8, f.y * T + 8, 12); float(P.x, P.y - 22, `¡${ITEMS[id].n}!`, '#bfe6ff');
}

/* ---------- herramientas mejoradas ---------- */
const CAP = [0, 20, 40, 60, 90];
function area(x, y, lvl) {
  const [dx, dy] = DIRS[P.dir];
  if (lvl <= 1) return [[x, y]];
  if (lvl === 2) return [[x, y], [x + dx, y + dy], [x + 2 * dx, y + 2 * dy]];
  const cx = x + dx, cy = y + dy, out = []; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) out.push([cx + i, cy + j]); return out;
}
function rollOre() {
  const k = G.lvl.martillo >= 3 ? 1.5 : 1, r = Math.random();
  if (r < .008 * k) return 'oro'; if (r < .075 * k) return 'plata'; if (r < .28 * k) return 'cobre'; return null;
}

/* ---------- tiendas del pueblo ---------- */
function shopOpen(name) { const h = G.min / 60; if (h < 9 || h >= 17) { AUD.sfx('error'); toast(`${name} abre de 9:00 a 17:00.`); return false; } return true; }
function row(img, title, price, sub, key, ok, label = 'Comprar') { return `<div class="row"><img src="${img}" alt=""><div><b>${title}</b> ${price ? `<span class="pr">${price}</span>` : ''}<small>${sub}</small></div><button class="b" data-k="${key}" ${ok ? '' : 'disabled'}>${label}</button></div>`; }
function bindShop(handler, again) { $('dlgp').querySelectorAll('[data-k]').forEach(b => b.onclick = () => { if (handler(b.dataset.k) !== false) { AUD.sfx('moneda'); const sc = $('dlgp').scrollTop; again(); $('dlgp').scrollTop = sc; checkAch(); } }); }
const UPG = D.toolUpgrades.costs;
const UPG_TXT = D.toolUpgrades.text;
function herreria() {
  const rows = ['azada', 'regadera', 'martillo', 'hoz', 'hacha'].map(id => {
    const lv = G.lvl[id], u = UPG[lv + 1];
    if (!u) return row(ICON[id], `${TOOLS.find(t => t.id === id).n} de oro`, '', 'Nivel máximo. ¡Una joya!', 'x', false, 'Listo');
    return row(ICON[id], `${TOOLS.find(t => t.id === id).n} ${u.name}`, `${u.g} G + ${u.n} ${ORES[u.ore].n.toLowerCase()}`, `Ahora ${UPG_TXT[id][lv - 1]}. Tienes ${G.ores[u.ore]} ${ORES[u.ore].n.toLowerCase()}.`, 'u_' + id, G.money >= u.g && G.ores[u.ore] >= u.n, 'Mejorar');
  }).join('');
  const sell = Object.keys(ORES).map(o => row(ICON[o], `Vender ${ORES[o].n.toLowerCase()}`, `${ORES[o].sell} G`, `Tienes ${G.ores[o]}.`, 's_' + o, G.ores[o] > 0, 'Vender')).join('');
  const rod = G.own.includes('cana') ? '' : row(ICON.cana, 'Caña de pescar', '1200 G', 'Pesca en el estanque y el río.', 'cana', G.money >= 1200);
  dialog(`<div class="say"><img class="por" src="${ICON.npc_marta}" alt=""><div><div class="tag">Herrería de Marta</div><p>Trae mineral de las rocas y te dejo las herramientas como nuevas.</p></div></div><div class="wallet">Tienes <b>${G.money} G</b> · Cobre ${G.ores.cobre} · Plata ${G.ores.plata} · Oro ${G.ores.oro}</div>${rows}${rod}<h3>Vender mineral</h3>${sell}`, [{ t: 'Salir' }]);
  bindShop(k => {
    if (k.startsWith('u_')) { const id = k.slice(2), u = UPG[G.lvl[id] + 1]; G.money -= u.g; G.ores[u.ore] -= u.n; G.lvl[id]++; if (id === 'regadera') G.water = CAP[G.lvl.regadera]; AUD.sfx('martillo'); toast(`¡${TOOLS.find(t => t.id === id).n} mejorada!`); }
    else if (k.startsWith('s_')) { const o = k.slice(2); G.ores[o]--; G.money += ORES[o].sell; G.total += ORES[o].sell; }
    else if (k === 'cana') { G.money -= 1200; G.own.push('cana'); }
  }, herreria);
}
function ganaderia() {
  const full = G.animals.length >= (G.barnCap || 6);
  const rows = row(ICON.vaca, 'Vaca', '4000 G', `Da leche cada día si comió. Tienes ${G.animals.filter(a => a.type === 'vaca').length}.`, 'vaca', G.money >= 4000 && !full)
    + row(ICON.oveja, 'Oveja', '3000 G', `Da lana cada 3 días si come. Tienes ${G.animals.filter(a => a.type === 'oveja').length}.`, 'oveja', G.money >= 3000 && !full)
    + row(ICON.forraje, 'Forraje ×5', '100 G', `Una ración por animal al día. Tienes ${G.fodder}.`, 'f5', G.money >= 100)
    + row(ICON.forraje, 'Forraje ×20', '380 G', 'Precio de mayorista.', 'f20', G.money >= 380)
    + (G.own.includes('ordenadora') ? '' : row(ICON.ordenadora, 'Ordeñadora', '1500 G', 'Para ordeñar las vacas.', 'ordenadora', G.money >= 1500))
    + (G.own.includes('tijeras') ? '' : row(ICON.tijeras, 'Tijeras', '1500 G', 'Para esquilar las ovejas.', 'tijeras', G.money >= 1500))
    + (G.own.includes('cepillo') ? '' : row(ICON.cepillo, 'Cepillo', '800 G', 'Cepilla vacas, ovejas y tu caballo cada día.', 'cepillo', G.money >= 800))
    + row(ICON.medicina, 'Medicina', '1000 G', `Cura animales enfermos. Tienes ${G.bag.medicina || 0}.`, 'medicina', G.money >= 1000)
    + row(ICON.pasto, 'Semillas de pasto', '500 G', 'Siembra pasto en el campo y córtalo con la hoz: llena el silo.', 'pasto', G.money >= 500 && G.season < 3);
  dialog(`<div class="say"><img class="por" src="${ICON.npc_julian}" alt=""><div><div class="tag">Ganadería de Julián</div><p>${full ? 'Tu potrero está lleno: máximo 6 animales.' : 'Los animales viven en tu establo y salen al potrero los días de sol.'}</p></div></div><div class="wallet">Tienes <b>${G.money} G</b></div>${rows}`, [{ t: 'Salir' }]);
  bindShop(k => {
    if (k === 'vaca' || k === 'oveja') { G.money -= k === 'vaca' ? 4000 : 3000; G.animals.push(newAnimal(k)); toast(`¡Llegó ${G.animals[G.animals.length - 1].name} a tu establo!`); }
    else if (k === 'f5') { G.money -= 100; G.fodder += 5; }
    else if (k === 'f20') { G.money -= 380; G.fodder += 20; }
    else if (k === 'medicina') { G.money -= 1000; G.bag.medicina = (G.bag.medicina || 0) + 1; }
    else if (k === 'pasto') { G.money -= 500; G.seeds.pasto = (G.seeds.pasto || 0) + 1; }
    else { G.money -= k === 'cepillo' ? 800 : 1500; G.own.push(k); toast(`Compraste ${TOOLS.find(t => t.id === k).n}. Selecciónala con Herr.`); }
  }, ganaderia);
}
const HOUSE_UP = D.houseUpgrades;
function ayuntamiento() {
  const nx = HOUSE_UP[(G.house || 0) + 1];
  const up = nx ? row(ICON.casa, nx.t, `${nx.g} G + ${nx.wood} madera`, `${nx.d} Tienes ${G.wood} de madera: córtala con el hacha.`, 'casa', G.money >= nx.g && G.wood >= nx.wood, 'Encargar') : '<p>Tu casa ya está completa. ¡Es la más linda del valle!</p>';
  const cal = FEST.map(f => `<li><b>${f.n}</b>: ${SEASONS[f.s]} ${f.d}, ${f.h[0]}:00 a ${f.h[1]}:00 en la plaza.</li>`).join('');
  dialog(`<div class="say"><img class="por" src="${ICON.npc_ernesto}" alt=""><div><div class="tag">Ayuntamiento</div><p>¿En qué te puedo ayudar, vecino?</p></div></div><div class="wallet">Tienes <b>${G.money} G</b></div><h3>Proyectos para tu casa</h3><p>Ahora las ampliaciones las hace Gonzalo en la carpintería del barrio.</p><h3>Festivales del año</h3><ul class="cal">${cal}</ul>`, [{ t: 'Salir' }, { t: 'Logros', f: achievements }]);
  if (false) bindShop(k => { G.money -= nx.g; G.wood -= nx.wood; G.house = (G.house || 0) + 1; G.st = maxSt(); toast('¡Obra terminada! Tu casa quedó más amplia.'); }, ayuntamiento);
}

/* ---------- festivales ---------- */
const FEST = D.festivals;
function festToday() { return G && FEST.find(f => f.s === G.season && f.d === G.day); }
function nextFest() { for (let k = 0; k < 120; k++) { const s = (G.season + Math.floor((G.day - 1 + k) / 30)) % 4, d = (G.day - 1 + k) % 30 + 1, f = FEST.find(f => f.s === s && f.d === d); if (f) return { f, k }; } return null; }
let fireworks = [], fwT = 0, fwLeft = 0;
function checkFestival() {
  const f = festToday(); if (!f || G.scene !== 'farm' || demo) return;
  const h = G.min / 60, key = f.id + G.year, tx = Math.floor(P.x / T), ty = Math.floor(P.y / T);
  if (h < f.h[0] || h >= f.h[1] || G.fest[key] || !inPlaza(tx, ty)) return;
  G.fest[key] = 1; stat('fests');
  const done = () => { checkAch(); };
  if (f.id === 'flores') { NPCS.forEach(n => addFr(n.id, 5)); setTimeout(() => powerBerry('flores', 'En la corona de flores había una baya de poder.'), 4000); const s = ['pepino', 'papa'][G.year % 2]; G.seeds[s] = (G.seeds[s] || 0) + 2; say('Lucía', `¡Bienvenido al Festival de las Flores! La plaza entera huele a primavera. Toma, dos bolsas de ${CROPS[s].n.toLowerCase()} para tu campo. ¡Y gracias por venir!`, [{ t: '¡Qué lindo!', f: done }], ICON.npc_lucia); }
  else if (f.id === 'fuegos') { NPCS.forEach(n => addFr(n.id, 5)); fwLeft = 30; say('Don Ernesto', '¡Atención, vecinos! Como cada verano… ¡miren el cielo! Que empiecen los fuegos artificiales.', [{ t: '¡Ooooh!', f: done }], ICON.npc_ernesto); }
  else if (f.id === 'cosecha') { const n = G.seasonShip || 0, prize = n >= 60 ? 3000 : n >= 25 ? 1500 : 500, place = n >= 60 ? 'el primer lugar' : n >= 25 ? 'el segundo lugar' : 'el premio de participación'; G.money += prize; say('Don Ernesto', `En esta temporada enviaste ${n} productos. ¡El jurado te da ${place}! Aquí tienes ${prize} G.`, [{ t: '¡Gracias!', f: () => { AUD.sfx('moneda'); done(); } }], ICON.npc_ernesto); }
  else if (f.id !== 'estrellas') { if (!P4.festival(f, done)) done(); }
  else { const best = NPCS.slice().sort((a, b) => (G.fr[b.id] || 0) - (G.fr[a.id] || 0))[0]; addFr(best.id, 10); G.bag.pastel = (G.bag.pastel || 0) + 1; say(best.n, 'La Noche de Estrellas es para pasarla con quien uno quiere. Te traje un pastel que hice para ti. Mira esas estrellas…', [{ t: 'Gracias, de verdad', f: done }], ICON['npc_' + best.id]); }
  AUD.sfx('mision');
}
function updateFireworks(dt) {
  if (fwLeft > 0) { fwLeft -= dt; fwT -= dt; if (fwT <= 0) { fwT = .5 + Math.random() * .7; const cx = (39 + Math.random() * 10) * T, cy = (2 + Math.random() * 5) * T, col = ['#ff6a8a', '#ffd25a', '#8ad0ff', '#a8ff8a', '#ffffff', '#ff9a4a'][Math.floor(Math.random() * 6)]; for (let i = 0; i < 48; i++) { const a = i / 48 * 6.283, sp = 26 + Math.random() * 22; fireworks.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, l: 0, m: 1.4 + Math.random() * .8, col }); } AUD.sfx('roca'); } }
  for (const p of fireworks) { p.l += dt; p.vy += 18 * dt; p.vx *= .985; p.x += p.vx * dt; p.y += p.vy * dt; }
  fireworks = fireworks.filter(p => p.l < p.m);
}
function drawFireworks() {
  if (!fireworks.length) return;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  for (const p of fireworks) { const a = 1 - p.l / p.m, X = (p.x - cam.x) * S, Y = (p.y - cam.y) * S; ctx.fillStyle = p.col; ctx.globalAlpha = a; ctx.fillRect(X, Y, S * 1.6, S * 1.6); ctx.globalAlpha = a * .3; ctx.fillRect(X - S * 1.5, Y - S * 1.5, S * 4.6, S * 4.6); ctx.globalAlpha = a * .5; ctx.fillRect(X - p.vx * S * .05, Y - p.vy * S * .05, S, S); }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
}

/* ---------- logros y final ---------- */
const ACH_CHECK = {minero: () => (G.stats.mineFloor || 0) >= 10, lector: () => Object.keys(G.books || {}).length >= BOOKS.length, recolector: () => (G.stats.forage || 0) >= 50, vecindario: () => NPCS.every(n => G.talk[n.id]),
primera: () => (G.stats.harvested || 0) >= 1,
  cien: () => (G.stats.crops || 0) >= 100,
  g10: () => G.total >= 10000,
  g50: () => G.total >= 50000,
  g200: () => G.total >= 200000,
  corral: () => G.hens.length >= 4,
  ganadero: () => G.animals.some(a => a.type === 'vaca') && G.animals.some(a => a.type === 'oveja'),
  pez: () => (G.stats.pezL || 0) >= 1,
  oro: () => (G.stats.oro || 0) >= 1,
  forja: () => G.lvl.azada >= 3 && G.lvl.regadera >= 3 && G.lvl.martillo >= 3,
  amigo: () => NPCS.some(n => (G.fr[n.id] || 0) >= 100),
  boda: () => !!(G.rom && G.rom.spouse),
  familia: () => !!(G.rom && G.rom.child),
  todos: () => NPCS.every(n => (G.fr[n.id] || 0) >= 50),
  fiesta: () => (G.stats.fests || 0) >= 4,
  hogar: () => (G.house || 0) >= 2,
  chef: () => P4.ach.chef(), duendes: () => P4.ach.duendes(), bendita: () => P4.ach.bendita(), fiestero: () => P4.ach.fiestero()};
const ACH = D.achievements.map(a => [a.id, a.n, a.d, ACH_CHECK[a.id]]);
function checkAch() {
  if (!G || demo) return;
  for (const [id, n] of ACH) if (!G.ach[id] && ACH.find(a => a[0] === id)[3]()) { G.ach[id] = dayId(); PLATFORM.achievement(id); AUD.sfx('mision'); toast(`Logro desbloqueado: ${n}`); emit('spark', P.x, P.y - 14, 10); return; }
}
function achievements() {
  const got = ACH.filter(a => G.ach[a[0]]).length;
  dialog(`<h2>Logros</h2><p class="foot">${got} de ${ACH.length} desbloqueados</p><ul class="ach">${ACH.map(([id, n, d]) => `<li class="${G.ach[id] ? 'on' : ''}"><b>${n}</b><small>${d}</small></li>`).join('')}</ul>`, [{ t: 'Cerrar' }]);
}
function evaluation() {
  const ach = ACH.filter(a => G.ach[a[0]]).length, fr = NPCS.reduce((s, n) => s + hearts(n.id), 0);
  const score = Math.min(40, Math.floor(G.total / 20000)) + ach * 3 + G.animals.length * 2 + G.hens.length + Math.floor(fr / 2) + (G.house || 0) * 3 + (G.rom && G.rom.spouse ? 8 : 0) + (G.rom && G.rom.child ? 6 : 0);
  const rank = score >= 170 ? 'Leyenda del valle' : score >= 120 ? 'Gran granjero' : score >= 70 ? 'Buen granjero' : 'Aprendiz con corazón';
  G.ended = true;
  return `<h2>Carta del abuelo</h2><p>Querido nieto: han pasado tres años desde que te dejé la granja. Los vecinos me escriben y me cuentan todo.</p>
    <ul class="cal"><li>Ganancias totales: <b>${G.total.toLocaleString('es-CO')} G</b></li><li>Logros: <b>${ach} de ${ACH.length}</b></li><li>Animales: <b>${G.animals.length + G.hens.length}</b></li><li>Corazones con los vecinos: <b>${fr}</b></li></ul>
    ${R.evalLine() ? `<p>${R.evalLine()}</p>` : ''}<p>Para mí eres: <b class="rank">${rank}</b></p><p>Gracias por cuidar esta tierra. Ahora es tuya para siempre. Sigue sembrando.</p>`;
}

/* ---------- fase 1: cargar objetos, hoz, hacha, herramientas cargadas, perro, caballo, cuidado animal, cansancio ---------- */
const inSeason = (c, s) => c.s === -1 ? s < 3 : c.s === s;
const seasonName = c => c.s === -1 ? 'primavera a otoño' : SEASONS[c.s];
const CHARGEABLE = { azada: 1, regadera: 1, hoz: 1 };
const BAG_CAPS = [8, 16, 32];
const bagCap = () => BAG_CAPS[G.bagLv || 0];
let charge = null;
function phase1Defaults(g) {
  g.v = 4; g.wood = g.wood || 0; g.bagLv = g.bagLv || 0; g.fat = g.fat || 0; g.berry = g.berry || {}; g.chicks = g.chicks || []; g.incub = g.incub || null; g.ground = g.ground || [];
  g.lvl = Object.assign({ hoz: 1, hacha: 1 }, g.lvl); for (const t of ['hoz', 'hacha']) if (!g.own.includes(t)) g.own.push(t);
  g.dog = g.dog || { name: 'Canelo', aff: 10, x: 6 * T + 8, y: 5 * T + 8, petted: false };
  g.horse = g.horse || null;
}
function sprinkleWood(map, n, stumps, rnd = Math.random) {
  let placed = 0, tries = 0;
  while (placed < n + stumps && tries++ < 500) { const x = 1 + Math.floor(rnd() * 17), y = 7 + Math.floor(rnd() * 12); if (map[y][x].k !== 'grass') continue; map[y][x] = placed < stumps ? { k: 'stump' } : { k: 'branch' }; placed++; }
}
/* Distribución de la granja: fila de edificios arriba frente al camino, campo libre a la izquierda,
   zona de animales a la derecha con su propia entrada. Es idempotente: sirve para partidas nuevas y viejas. */
function layoutFarm(map) {
  const set = (x, y, o) => { map[y][x] = o; };
  const free = (x, y) => { const k = map[y][x].k; return k === 'grass' || k === 'flower' || k === 'weed' || k === 'rock' || k === 'branch' || k === 'bush' || k === 'lamp' || k === 'water' || k === 'incub' || (k === 'bld' && map[y][x].b === 'gallinero'); };
  // el campo recupera la esquina donde estaba el gallinero
  for (let y = 7; y <= 9; y++) for (let x = 14; x <= 17; x++) if (map[y][x].k === 'bld' && map[y][x].b === 'gallinero') set(x, y, { k: 'grass' });
  // fila de edificios: casa · caja · puesto de Rosa · gallinero · estanque
  for (let y = 1; y <= 3; y++) for (let x = 14; x <= 24; x++) if (free(x, y)) set(x, y, { k: 'grass' });
  for (let y = 1; y <= 3; y++) for (let x = 15; x <= 18; x++) set(x, y, { k: 'bld', b: 'gallinero' });
  for (let y = 1; y <= 3; y++) for (let x = 20; x <= 23; x++) set(x, y, { k: 'water' });
  set(19, 3, { k: 'lamp' }); set(24, 1, { k: 'bush' }); set(14, 3, { k: 'flower', v: 1 }); set(19, 1, { k: 'flower', v: 2 });
  if (map[5][16].k === 'incub') set(16, 5, { k: 'grass' });
  // jardín frente a la casa y senderos al campo y al potrero
  [[2, 5, 0], [3, 5, 3], [5, 5, 1], [6, 5, 2]].forEach(([x, y, v]) => { if (free(x, y)) set(x, y, { k: 'flower', v }); });
  for (const x of [12, 13, 19]) set(x, 5, { k: 'path' });
  set(19, 6, { k: 'path' }); for (let y = 7; y <= 9; y++) set(19, y, { k: 'path' });
  for (let x = 19; x <= 22; x++) if (map[10][x].k !== 'trough') set(x, 10, { k: 'path' });
  // comedero del potrero a un costado, para no tapar la entrada del establo
  if (map[10][19].k === 'trough') set(19, 10, { k: 'grass' });
  set(23, 11, { k: 'trough' });
  // borde este de la granja: seto bajo en vez de árboles altos, para ver el potrero y el silo
  for (let y = 5; y <= 18; y++) if (map[y][25].k === 'tree') set(25, y, { k: 'bush' });
}
function clearPathTrees(map) {
  const walk = k => k === 'path' || k === 'bridge' || k === 'stone' || k === 'exit';
  for (let y = 0; y < map.length; y++) for (let x = 0; x < map[0].length; x++) {
    if (map[y][x].k !== 'tree') continue;
    if ((y >= 1 && walk(map[y - 1][x].k)) || (y >= 2 && walk(map[y - 2][x].k))) map[y][x] = { k: 'bush', g: map[y][x].g };
    else if ([-2, -1, 1, 2].some(d => map[y][x + d] && map[y][x + d].k === 'exit')) map[y][x] = { k: 'bush', g: map[y][x].g };
  }
}
function townExtras(map) {
  for (let y = 1; y <= 3; y++) { map[y][50] = { k: 'stone' }; map[y][54] = { k: 'stone' }; for (let x = 51; x <= 53; x++) map[y][x] = { k: 'water', hot: 1 }; }
  for (const [x, y] of [[28, 14], [34, 13], [53, 14], [27, 10]]) if (map[y][x].k === 'grass') map[y][x] = { k: 'stump' };
  if (map[7][24].k !== 'bld') for (let y = 7; y <= 9; y++) map[y][24] = { k: 'bld', b: 'silo' };
}
function itemCanvas(id) {
  return CROPS[id] ? (ITEM_CV[id] || (ITEM_CV[id] = SPR.cropIcon(CROPS[id]))) : SPR.ICON5[id] || SPR.ICON3[id.replace(/[BOF]$/, '')] || SPR.ICON4[id] || SPR.ICONS[id] || SPR.ICON3.leche;
}
const ITEM_CV = {};
function lift(id) { P.hold = id; AUD.sfx('huevo'); }
function shipValue(id, n = 1) { const v = itemSell(id) * n; G.ship += v; G.shipN += n; stat('shipped', n); if (CROPS[id]) stat('crops', n); G.seasonShip = (G.seasonShip || 0) + n; return v; }
function storeHeld() {
  if (!P.hold) return false;
  if (bagCount() >= bagCap()) { AUD.sfx('error'); toast(`La mochila está llena (${bagCap()}). Envía cosas o compra una mochila más grande con Doña Rosa.`); return true; }
  G.bag[P.hold] = (G.bag[P.hold] || 0) + 1; float(P.x, P.y - 24, `${itemName(P.hold)} a la mochila`); P.hold = null; AUD.sfx('blip'); return true;
}
function incubate(cx, cy) {
  const id = P.hold;
  if (id !== 'huevo') return toast('La incubadora solo recibe huevos.');
  if (G.incub) return toast('Ya hay un huevo incubándose.');
  if (G.hens.length + G.chicks.length >= (G.coopCap || 6)) return toast(`El gallinero está lleno (${G.coopCap || 6} gallinas). Gonzalo puede ampliarlo.`);
  G.incub = { until: dayId() + 3 }; P.hold = null; AUD.sfx('sembrar'); return float(cx, cy - 10, 'Nacerá en 3 días');
}
function actHolding(x, y, t) {
  const id = P.hold, cx = x * T + 8, cy = y * T + 8;
  const npc = npcAt(cx, cy);
  if (npc) { if (G.gift[npc.d.id] === dayId()) return toast(`Ya le diste un regalo a ${npc.d.n} hoy.`); giveGift(npc, id, true); P.hold = null; return; }
  if (t.k === 'bld' && t.b === 'caja') { const v = shipValue(id); P.hold = null; AUD.sfx('moneda'); emit('spark', cx, cy - 4, 8); float(cx, cy - 10, `+${v} G mañana`, '#ffe27a'); checkQuest(); return; }
  if (G.horse && !P.ride && Math.abs(G.horse.x - cx) < 16 && Math.abs(G.horse.y - cy) < 14) { const v = shipValue(id); P.hold = null; AUD.sfx('moneda'); float(G.horse.x, G.horse.y - 22, `Alforjas: +${v} G mañana`, '#ffe27a'); return; }
  if (t.k === 'incub') return incubate(cx, cy);
  if (t.k === 'bld' && t.b === 'duendes') { P.hold = null; return P4.giveSprite(id); }
  if (t.k === 'water' && G.scene === 'hill' && P4.offer(id, cx, cy)) { P.hold = null; return; }
  if (t.k === 'water') { P.hold = null; AUD.sfx('agua'); emit('water', cx, cy, 10); return float(cx, cy - 10, 'Lo lanzaste al agua'); }
  const walk = G.scene === 'farm' && !SOLID[t.k] && t.k !== 'bld' && !(t.k === 'soil' && t.crop) && !G.ground.some(g => g.x === x && g.y === y);
  if (walk) { G.ground.push({ x, y, id }); P.hold = null; AUD.sfx('tierra'); return; }
  AUD.sfx('error'); toast('No puedes soltarlo aquí. Usa Herr. para guardarlo en la mochila.');
}
function giveGift(n, id, fromHands) {
  const d = n.d; G.gift[d.id] = dayId(); const like = d.likes.includes(id), hate = d.hates.includes(id);
  addFr(d.id, like ? 8 : hate ? -3 : 3); AUD.sfx(like ? 'mision' : hate ? 'error' : 'cosecha');
  say(d.n, like ? '¡Me encanta! Gracias de corazón.' : hate ? 'Eh… gracias, supongo.' : 'Gracias, qué detalle tan bonito.', [{ t: 'De nada' }], ICON['npc_' + d.id]);
  if (like) float(n.x, n.y - 22, '♥ ♥', '#ff8aa0');
}
function powerBerry(key, why) {
  if (G.berry[key]) return false;
  G.berry[key] = 1; G.st = Math.min(maxSt(), G.st + 10); AUD.sfx('mision'); emit('spark', P.x, P.y - 14, 16);
  setTimeout(() => say('Baya de poder', `${why} Tu energía máxima sube a ${maxSt()}.`, [{ t: '¡Genial!' }], ICON.baya), 300);
  return true;
}
function bathe() {
  dialog('<h2>Aguas termales</h2><p>¿Darte un baño caliente? Pasa una hora y recuperas toda la energía y el cansancio.</p>', [{ t: 'Bañarme', f: () => { AUD.sfx('agua'); fade('…', () => { G.min += 60; G.st = maxSt(); G.fat = 0; stat('baths'); paused = false; float(P.x, P.y - 22, 'Como nuevo', '#a8ff8a'); }, 700); } }, { t: 'Ahora no' }]);
}
function dogAct() {
  const d = G.dog; AUD.sfx('gallina');
  if (d.petted) return float(d.x, d.y - 14, '¡Guau!');
  d.petted = true; d.aff = Math.min(100, d.aff + 3); float(d.x, d.y - 16, '♥', '#ff8aa0');
}
function horseAct(tool) {
  const h = G.horse;
  if (tool === 'cepillo' && !h.brushed) { h.brushed = true; h.aff = Math.min(100, h.aff + 3); AUD.sfx('arrancar'); emit('spark', h.x, h.y - 10, 8); return float(h.x, h.y - 24, '♥', '#ff8aa0'); }
  P.ride = true; P.x = h.x; P.y = h.y; AUD.sfx('puerta'); toast(`Montaste a ${h.name}. Pulsa Usar para bajarte.`);
}
function dismount() {
  const h = G.horse; h.x = P.x; h.y = P.y; P.ride = false;
  for (const [dx, dy] of [[0, 14], [14, 0], [-14, 0], [0, -14]]) if (free(P.x + dx, P.y + dy)) { P.x += dx; P.y += dy; break; }
  AUD.sfx('puerta');
}
function nameDog(after) {
  dialog(`<h2>Un nuevo amigo</h2><p>Junto a la puerta te espera un cachorro que cuidaba tu abuelo. ¿Cómo se va a llamar?</p><input id="dogname" class="namein" maxlength="12" value="${G.dog.name}">`, [{ t: 'Listo', f: () => { const v = ($('dogname').value || '').trim(); if (v) G.dog.name = v.replace(/[<>&"']/g, ''); save(); after && after(); } }]);
  setTimeout(() => { const i = $('dogname'); i && i.select(); }, 50);
}
function areaFor(x, y, lvl) {
  const [dx, dy] = DIRS[P.dir];
  if (lvl <= 1) return [[x, y]];
  if (lvl === 2) return [[x, y], [x + dx, y + dy], [x + 2 * dx, y + 2 * dy]];
  const depth = lvl === 3 ? 3 : 6, out = [], px = -dy, py = dx;
  for (let k = 0; k < depth; k++) for (let s = -1; s <= 1; s++) out.push([x + dx * k + px * s, y + dy * k + py * s]);
  return out;
}
function startCharge(tool, x, y) { charge = { t: 0, tool, lvl: 1 }; }
function releaseCharge() {
  if (!charge) return;
  const c = charge; charge = null;
  if (paused || G.st <= 0) return;
  const { x, y } = target(); swing = { t: 0, dur: .3, tool: c.tool, x, y, done: false, lvl: c.lvl };
}
function updateCharge(dt) {
  if (!charge) return;
  charge.t += dt; const max = G.lvl[charge.tool] || 1, lv = Math.min(max, 1 + Math.floor(charge.t / .45));
  if (lv > charge.lvl) { charge.lvl = lv; AUD.sfx('blip'); emit('spark', P.x, P.y - 8, 4 + lv * 2); }
}
// El perro sigue el rastro de tus pasos (como en BTN): nunca te cruza, no tiembla al frenar
// y se sienta cuando te detienes. El rastro va por donde tú caminaste, así no se atasca en cercas.
let dogTrail = [], dogScene = '';
function updatePets(dt) {
  const d = G.dog; if (!d || demo) { if (P.ride && G.horse) { G.horse.x = P.x; G.horse.y = P.y; } return; }
  if (G.scene !== 'farm') { dogScene = G.scene; dogTrail = []; }
  else {
    if (dogScene !== 'farm') { dogScene = 'farm'; dogTrail = []; if (Math.hypot(d.x - P.x, d.y - P.y) > 48) { d.x = P.x - 12; d.y = P.y + 4; } }
    const last = dogTrail[dogTrail.length - 1];
    if (!last || Math.hypot(P.x - last.x, P.y - last.y) >= 3) { dogTrail.push({ x: P.x, y: P.y + 4 }); if (dogTrail.length > 90) dogTrail.shift(); }
    // punto del rastro a ~22 px detrás del jugador
    let k = dogTrail.length - 1, acc = 0;
    while (k > 0 && acc < 22) { acc += Math.hypot(dogTrail[k].x - dogTrail[k - 1].x, dogTrail[k].y - dogTrail[k - 1].y); k--; }
    const tgt = dogTrail[k] || { x: P.x - 12, y: P.y + 4 }, dx = tgt.x - d.x, dy = tgt.y - d.y, dist = Math.hypot(dx, dy), far = Math.hypot(P.x - d.x, P.y - d.y);
    if (far > 200) { d.x = tgt.x; d.y = tgt.y; dogTrail = dogTrail.slice(-2); }
    // arranca si quedó lejos y frena al llegar (con margen, para no alternar cada cuadro)
    if (!d.run && dist > 10) d.run = true;
    if (d.run && dist < 2) d.run = false;
    if (d.run) {
      const sp = Math.min(dist, (far > 70 ? 96 : 66) * dt), vx = dx / dist * sp, vy = dy / dist * sp;
      d.x += vx; d.y += vy;
      if (Math.abs(vx) > Math.abs(vy) * .6 && Math.abs(vx) > .05) d.face = vx < 0 ? 'left' : 'right';
      d.walk = (d.walk || 0) + dt * (far > 70 ? 11 : 8); d.idle = 0;
    } else { d.walk = 0; d.idle = (d.idle || 0) + dt; }
    // ya quieto, mira hacia el jugador
    if (!d.run && Math.abs(P.x - d.x) > 4) d.face = P.x < d.x ? 'left' : 'right';
  }
  if (P.ride && G.horse) { G.horse.x = P.x; G.horse.y = P.y; }
}
function phase1Day(fedToday) {
  for (const a of G.animals) {
    a.brushed = false;
    if (fedToday) a.hungry = 0; else { a.hungry = (a.hungry || 0) + 1; if (a.hungry >= 2 && !a.sick) a.sick = true; }
    if (a.sick) { a.aff = Math.max(0, a.aff - 2); a.milk = false; }
  }
  if (G.dog) G.dog.petted = false; if (G.horse) G.horse.brushed = false;
  if (G.incub && dayId() >= G.incub.until) { G.chicks.push(B.newChick()); G.incub = null; stat('chicks'); }
  for (const c of G.chicks) c.age++;
  for (const c of G.chicks.filter(c => c.age >= 5)) { G.hens.push({ ...B.newHen(), ix: c.ix, iy: c.iy }); }
  G.chicks = G.chicks.filter(c => c.age < 5);
  if (G.season < 3) sprinkleWood(G.map, 2, 0);
  G.ground = G.ground.filter(g => !CROPS[g.id] || Math.random() < .7);
}

/* ---------- fase 2: escenas (colina, playa, mina), barrio nuevo, vecinos con horarios, negocios ---------- */
const SHOPS = D.shops, FORAGE = D.forage, MINE = D.mine, BOOKS = D.books;
const wd = () => (G.day - 1) % 7;
let M = null, MWc = MW, MHc = MH, curKey = null, doneChunks = new Set();
const GC = {};
const SC = { hill: null, beach: null, mine: { map: null, floor: 0, gen: 0 } };
const floorKind = () => G.scene === 'mine' ? 'cave' : G.scene === 'beach' ? 'sand' : 'grass';
function sceneMap(sc) { return sc === 'farm' || sc === 'house' || sc === 'in' ? G.map : sc === 'mine' ? SC.mine.map : SC[sc].map; }
function useScene() {
  if (!SC.hill) { SC.hill = { map: genHill() }; SC.beach = { map: genBeach() }; }
  if (G.scene === 'mine' && !SC.mine.map) genMine(Math.max(1, SC.mine.floor || 1));
  M = sceneMap(G.scene); MWc = M[0].length; MHc = M.length;
  const key = G.scene === 'mine' ? 'mine' + SC.mine.gen : G.scene === 'house' || G.scene === 'in' ? 'farm' : G.scene;
  if (key === curKey) return;
  if (curKey && GC[curKey]) Object.assign(GC[curKey], { water, bladeList, puddles, season: groundSeason });
  curKey = key; let c = GC[key];
  if (!c) { const cn = SPR.cnv(MWc * T, MHc * T); c = GC[key] = { c: cn, gx: cn.getContext('2d'), season: -1, done: new Set(), water: null, bladeList: [], puddles: [] }; }
  ground = c.c; gx = c.gx; water = c.water; bladeList = c.bladeList; puddles = c.puddles; groundSeason = c.season; doneChunks = c.done;
}
function invalidateGround() { for (const k in GC) GC[k].season = -1; groundSeason = -1; lampsMap = null; if (G && G.map && GC.farm && curKey !== 'farm') { /* se repinta al volver */ } }
function ensureChunks(x0, y0, x1, y1) {
  const C = 8;
  for (let cy = Math.max(0, Math.floor(y0 / C)); cy <= Math.floor(Math.min(MHc - 1, y1) / C); cy++)
    for (let cx = Math.max(0, Math.floor(x0 / C)); cx <= Math.floor(Math.min(MWc - 1, x1) / C); cx++) {
      const k = cx + ',' + cy; if (doneChunks.has(k)) continue; doneChunks.add(k); paintRegion(cx * C, cy * C, cx * C + C, cy * C + C);
    }
}
function go(scene, tx, ty, label = '') {
  if (P.ride) return toast('Bájate del caballo para salir de aquí.');
  if (P._going) return; P._going = true; AUD.sfx('puerta');
  fade(label, () => {
    G.scene = scene; P.x = tx * T + 8; P.y = ty * T + 8; P._going = false;
    if (scene === 'hill' || scene === 'beach') refreshForage(scene);
    paused = false;
  });
}

/* ---------- mapas nuevos ---------- */
function frame(w, h, fill, border = 'tree') { const m = []; for (let y = 0; y < h; y++) { const r = []; for (let x = 0; x < w; x++) r.push({ k: (x === 0 || y === 0 || x === w - 1 || y === h - 1) ? border : fill }); m.push(r); } return m; }
function genHill() {
  const r = rng(77), W = 40, H = 26, m = frame(W, H, 'grass');
  for (let y = 14; y <= 19; y++) for (let x = 26; x <= 33; x++) if (!((x === 26 || x === 33) && (y === 14 || y === 19))) m[y][x] = { k: 'water' };
  for (let y = 5; y < H - 1; y++) m[y][20] = { k: 'path' };
  for (let x = 9; x <= 20; x++) m[5][x] = { k: 'path' };
  m[H - 1][20] = { k: 'exit', to: 'farm', tx: 40, ty: 1 };
  for (let y = 1; y <= 4; y++) for (let x = 6; x <= 12; x++) m[y][x] = { k: 'grass' };
  for (let y = 2; y <= 4; y++) for (let x = 8; x <= 10; x++) m[y][x] = { k: 'bld', b: 'mina' };
  for (let y = 7; y <= 11; y++) for (let x = 2; x <= 6; x++) m[y][x] = { k: 'grass' };
  for (let y = 8; y <= 9; y++) for (let x = 3; x <= 5; x++) m[y][x] = { k: 'bld', b: 'duendes' };
  const keep = [[20, 12], [15, 10], [28, 12], [18, 8], [9, 5], [4, 9], [4, 10]];
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    if (m[y][x].k !== 'grass' || keep.some(([a, b]) => Math.abs(a - x) <= 1 && Math.abs(b - y) <= 1)) continue;
    const v = r(); m[y][x] = v < .07 ? { k: 'tree' } : v < .1 ? { k: 'bush' } : v < .12 ? { k: 'rock' } : v < .135 ? { k: 'stump' } : v < .17 ? { k: 'flower', v: Math.floor(r() * 4) } : { k: 'grass' };
  }
  clearPathTrees(m); return m;
}
function genBeach() {
  const r = rng(91), W = 40, H = 16, m = frame(W, H, 'sand');
  for (let x = 0; x < W; x++) { m[0][x] = { k: 'tree' }; m[1][x] = { k: x === 0 || x === W - 1 ? 'tree' : 'grass' }; for (let y = 11; y < H; y++) m[y][x] = { k: 'water' }; }
  for (let y = 2; y < 11; y++) { m[y][0] = { k: 'tree' }; m[y][W - 1] = { k: 'tree' }; }
  m[0][20] = { k: 'exit', to: 'farm', tx: 41, ty: 18 }; m[1][20] = { k: 'path' };
  for (let i = 0; i < 9; i++) { const x = 2 + Math.floor(r() * 36), y = 2 + Math.floor(r() * 6); if (m[y][x].k === 'sand' && Math.abs(x - 20) > 2) m[y][x] = { k: 'palm', g: 'sand' }; }
  for (let i = 0; i < 4; i++) { const x = 2 + Math.floor(r() * 36), y = 3 + Math.floor(r() * 6); if (m[y][x].k === 'sand') m[y][x] = { k: 'rock', g: 'sand' }; }
  clearPathTrees(m); return m;
}
function genMine(floor) {
  const r = Math.random, W = 18, H = 13, m = frame(W, H, 'cave', 'cwall');
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) if (r() < .06) m[y][x] = { k: 'cwall' };
  m[1][2] = { k: 'up' }; m[2][2] = { k: 'cave' }; m[1][3] = { k: 'cave' }; m[2][3] = { k: 'cave' };
  const rocks = [];
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { if (m[y][x].k !== 'cave' || (x < 5 && y < 4)) continue; if (r() < .26) { const gem = r() < .06 + floor * .004; m[y][x] = { k: 'rock', g: 'cave', gem }; rocks.push([x, y]); } }
  if (rocks.length) { const [lx, ly] = rocks[Math.floor(r() * rocks.length)]; M_ladder(m, lx, ly); }
  SC.mine.map = m; SC.mine.floor = floor; SC.mine.gen++; SC.mine.found = false;
  G.stats.mineFloor = Math.max(G.stats.mineFloor || 0, floor);
}
function M_ladder(m, x, y) { m[y][x].ladder = 1; }
function refreshForage(sc) {
  const S2 = SC[sc]; if (!S2 || S2.day === dayId()) return; S2.day = dayId();
  const m = S2.map, list = FORAGE[sc][String(G.season)] || [], base = sc === 'beach' ? 'sand' : 'grass';
  for (const row of m) for (let i = 0; i < row.length; i++) if (row[i].k === 'forage') row[i] = { k: base };
  if (!list.length) return;
  for (let n = 0, tries = 0; n < FORAGE[sc].n && tries < 300; tries++) { const x = 1 + Math.floor(Math.random() * (m[0].length - 2)), y = 2 + Math.floor(Math.random() * (m.length - 3)); if (m[y][x].k !== base || (sc === 'beach' && y > 9)) continue; m[y][x] = { k: 'forage', id: list[Math.floor(Math.random() * list.length)], g: sc === 'beach' ? 'sand' : undefined }; n++; }
}
function mineEnter() {
  const deep = G.stats.mineFloor || 0, opts = [1]; for (let f = 5; f <= deep; f += 5) opts.push(f);
  const goF = f => { SC.mine.map = null; SC.mine.floor = f; go('mine', 2, 2, `Piso ${f}`); };
  if (opts.length === 1) return goF(1);
  dialog('<h2>Elevador de la mina</h2><p>Cada 5 pisos que alcanzas queda una estación. ¿A qué piso bajas?</p>', opts.slice(-4).reverse().map(f => ({ t: `Piso ${f}`, f: () => goF(f) })).concat([{ t: 'Cancelar' }]));
}
function nextFloor() { if (P._going) return; P._going = true; const f = SC.mine.floor + 1; AUD.sfx('puerta'); fade(`Piso ${f}`, () => { genMine(f); useScene(); P.x = 2 * T + 8; P.y = 2 * T + 8; P._going = false; paused = false; checkAch(); }, 600); }
function rollTable(tables, floor) { let t = tables[0]; for (const x of tables) if (floor >= x.from) t = x; const r = Math.random(); let acc = 0; for (const [id, p] of t.t) { acc += p; if (r < acc) return id; } return null; }
function mineRock(x, y, t) {
  const cx = x * T + 8, cy = y * T + 10, f = SC.mine.floor;
  if (!t.ladder && !SC.mine.found && Math.random() < .12) t.ladder = 1;
  if (t.ladder) SC.mine.found = true;
  M[y][x] = t.ladder ? { k: 'ladder' } : { k: 'cave' };
  if (t.ladder) { AUD.sfx('mision'); float(cx, cy - 10, '¡Una escalera!', '#ffe27a'); }
  P4.mineFind(f, cx, cy);
  const id = t.gem ? rollTable(MINE.gem, f) : rollTable(MINE.ore, f);
  if (!id) return;
  if (ORES[id]) { G.ores[id]++; stat(id); } else { if (!P.hold) lift(id); else G.bag[id] = (G.bag[id] || 0) + 1; stat('gems'); }
  AUD.sfx('mision'); emit('spark', cx, cy - 6, 10); float(cx, cy - 14, `¡${itemName(id)}!`, '#ffe27a');
}

/* ---------- barrio y salidas del mapa principal ---------- */
function farmExits(map) {
  for (let y = 0; y <= 3; y++) map[y][40] = { k: 'path' }; map[0][40] = { k: 'exit', to: 'hill', tx: 20, ty: 24 };
  map[15][41] = { k: 'bridge' }; map[16][41] = { k: 'bridge' }; map[17][41] = { k: 'path' }; map[18][41] = { k: 'path' }; map[19][41] = { k: 'exit', to: 'beach', tx: 20, ty: 2 };
}
function buildDistrict(map, r) {
  for (let y = 0; y < MH; y++) for (let x = 55; x < MW; x++) {
    let k = 'grass';
    if (x === 55) k = y === 4 ? 'path' : (y === 15 || y === 16) ? 'water' : 'tree';
    else if (y === 0 || y === MH - 1 || x === MW - 1) k = 'tree';
    else if (y === 4) k = 'path';
    else if (y >= 15 && y <= 16) k = 'water';
    else if ((x === 60 || x === 68) && y === 5) k = 'path';
    else if (x === 76 && y >= 5 && y <= 10) k = 'path';
    else if (y === 10 && x >= 56 && x <= 76) k = 'path';
    map[y][x] = { k };
  }
  for (const b of BLDS) if (b.x >= 56) for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) map[y][x] = { k: 'bld', b: b.id };
  const put = (x, y, o) => { if (map[y][x].k === 'grass') map[y][x] = o; };
  for (const [x, y] of [[62, 5], [69, 5], [77, 5], [57, 11], [73, 11], [83, 9]]) put(x, y, { k: 'lamp' });
  for (const [x, y] of [[65, 12], [71, 12]]) put(x, y, { k: 'bench' });
  for (const [x, y] of [[57, 13], [63, 13], [73, 13], [83, 13], [78, 12], [84, 6], [56, 7]]) put(x, y, { k: 'tree' });
  for (const [x, y] of [[66, 11], [70, 11], [68, 13], [58, 12], [81, 6], [83, 11], [62, 12]]) put(x, y, { k: 'flower', v: (x + y) % 4 });
  for (const [x, y] of [[64, 11], [72, 13], [79, 14]]) put(x, y, { k: 'bush' });
}

/* ---------- vecinos con horario ---------- */
function npcSpot(d) {
  const h = G.min / 60, rain = G.weather !== 'sol', f = festToday();
  if (f && h >= f.h[0] && h < f.h[1]) { const i = NPCS.indexOf(d), slots = [[39, 6], [41, 6], [47, 6], [48, 7], [39, 9], [40, 11], [47, 9], [48, 11], [43, 11], [44, 6], [46, 11], [39, 12], [42, 12], [45, 12], [48, 12], [41, 9]]; const s = slots[i % slots.length]; return { s: 'farm', at: s, crowd: true }; }
  const rs = R.spot(d); if (rs !== undefined) return rs;
  for (const e of d.sched || []) {
    if (e.d && !e.d.includes(wd())) continue;
    if (e.w && e.w !== G.weather) continue;
    if (e.nw && rain) continue;
    if (h < e.h[0] || h >= e.h[1]) continue;
    return { s: e.s || 'farm', at: e.at };
  }
  return null;
}
function updateNpcs(dt) {
  const key = dayId() + ':' + Math.floor(G.min / 30) + ':' + G.weather;
  if (key !== npcKey) {
    npcKey = key;
    if (!npcs.length) npcs = NPCS.map(d => ({ d, x: 0, y: 0, dir: 'down', walk: 0, t: Math.random() * 2, vis: false }));
    for (const n of npcs) {
      const sp = npcSpot(n.d);
      if (!sp) { n.vis = false; continue; }
      const ax = sp.at[0] * T + 8, ay = sp.at[1] * T + 8, moved = n.ax !== ax || n.ay !== ay || n.scene !== sp.s;
      n.scene = sp.s; n.ax = ax; n.ay = ay; n.crowd = !!sp.crowd; n.r = sp.r || (n.crowd ? 1 : n.d.r || 2);
      if (moved || !n.vis) { n.x = ax; n.y = ay; n.gx = ax; n.gy = ay; }
      n.vis = true;
    }
  }
  if (paused) return;
  for (const n of npcs) {
    if (!n.vis || n.scene !== G.scene) continue;
    n.t -= dt;
    if (n.t <= 0) { n.t = 1.5 + Math.random() * 3; n.gx = n.ax + (Math.random() * 2 - 1) * n.r * T; n.gy = n.ay + (Math.random() * 2 - 1) * n.r * T * .6; if (Math.random() < .35) { n.gx = n.x; n.gy = n.y; } }
    const dx = n.gx - n.x, dy = n.gy - n.y, d = Math.hypot(dx, dy);
    if (d > 1.5) { const sp = 26 * dt, mx = dx / d * sp, my = dy / d * sp; let moved = false; if (free(n.x + mx, n.y)) { n.x += mx; moved = true; } if (free(n.x, n.y + my)) { n.y += my; moved = true; } if (!moved) n.t = 0; n.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down'); n.walk += dt * 6; } else n.walk = 0;
  }
}
const npcAt = (cx, cy) => npcs.find(n => n.vis && n.scene === G.scene && Math.abs(n.x - cx) < 12 && Math.abs(n.y - cy) < 12);

/* ---------- negocios del barrio ---------- */
function open2(id) {
  const s = SHOPS[id], h = G.min / 60;
  if (s.closed.includes(wd())) { AUD.sfx('error'); toast(`${s.n} cierra los ${WEEK[s.closed[0]].toLowerCase()}.`); return false; }
  if (h < s.h[0] || h >= s.h[1]) { AUD.sfx('error'); toast(`${s.n} abre de ${s.h[0]}:00 a ${s.h[1]}:00.`); return false; }
  AUD.sfx('menu'); return true;
}
function head(npc, title, line) { return `<div class="say"><img class="por" src="${ICON['npc_' + npc]}" alt=""><div><div class="tag">${title}</div><p>${line}</p></div></div><div class="wallet">Tienes <b>${G.money} G</b></div>`; }
function buyItem(id, price, toBag = true) { G.money -= price; if (toBag) G.bag[id] = (G.bag[id] || 0) + 1; }
function supermercado() {
  const seeds = Object.entries(CROPS).filter(([, c]) => c.shop === 'super' && inSeason(c, G.season)).map(([id, c]) => row(ICON[id], `Semillas de ${c.n.toLowerCase()}`, `${c.seed} G`, `${c.days} días${c.regrow ? ' · rebrota cada ' + c.regrow : ''} · vende a ${c.sell} G`, 's_' + id, G.money >= c.seed)).join('');
  const food = [['pan', 60], ['jugo', 40]].map(([id, p]) => row(ICON[id], ITEMS[id].n, `${p} G`, `+${ITEMS[id].eat} de energía al comerlo.`, 'f_' + id + '_' + p, G.money >= p)).join('');
  dialog(head('gloria', SHOPS.super.n, 'Pan fresco y semillas especiales de temporada.') + (seeds ? `<h3>Semillas especiales</h3>${seeds}` : '<p>Esta estación no tengo semillas especiales.</p>') + `<h3>Comida</h3>${food}` + R.shopRow(row), [{ t: 'Salir' }]);
  bindShop(k => { const [a, id, p] = k.split('_'); if (a === 's') { G.money -= CROPS[id].seed; G.seeds[id] = (G.seeds[id] || 0) + 1; G.sel = id; } else buyItem(id, +p); }, supermercado);
}
function clinica() {
  const fatTxt = G.fat >= 70 ? 'Estás agotado. Duerme temprano hoy, en serio.' : G.fat >= 40 ? 'Tienes algo de cansancio acumulado. Un baño en las termales te haría bien.' : 'Estás en muy buena forma.';
  const items = [['bebida', 150, 'Energía +20 y quita cansancio.'], ['tonico', 500, 'Energía +50 y quita mucho cansancio.']].map(([id, p, d]) => row(ICON[id], ITEMS[id].n, `${p} G`, d, id + '_' + p, G.money >= p)).join('');
  dialog(head('andres', 'Clínica del valle', `Revisión gratis: energía ${Math.round(G.st)} de ${maxSt()}. ${fatTxt}`) + items, [{ t: 'Salir' }]);
  bindShop(k => { const [id, p] = k.split('_'); buyItem(id, +p); }, clinica);
}
function taberna() {
  const meals = [['cafe', 80], ['sopa', 200], ['plato', 400]].map(([id, p]) => row(ICON[id], ITEMS[id].n, `${p} G`, `Te lo sirven en la mesa: +${ITEMS[id].eat} de energía${id === 'plato' ? ' y quita cansancio' : ''}.`, id + '_' + p, G.money >= p, 'Pedir')).join('');
  dialog(head('ines', SHOPS.taberna.n, 'Siéntate, mijo. ¿Qué te sirvo?') + meals, [{ t: 'Salir' }]);
  bindShop(k => { const [id, p] = k.split('_'); G.money -= +p; G.st = Math.min(maxSt(), G.st + ITEMS[id].eat); if (id === 'plato') G.fat = Math.max(0, G.fat - 30); stat('meals'); float(P.x, P.y - 22, `+${ITEMS[id].eat} energía`, '#a8ff8a'); }, taberna);
}
function iglesia() {
  const prayed = G.prayed === dayId();
  dialog(head('ramiro', 'Iglesia de Valle Sereno', R.churchLine() || (prayed ? 'Ya rezaste hoy. Ve en paz, hijo.' : 'La puerta siempre está abierta. ¿Quieres rezar un momento?')), prayed ? [{ t: 'Salir' }] : [{ t: 'Rezar', f: () => { G.prayed = dayId(); G.st = Math.min(maxSt(), G.st + 10); G.fat = Math.max(0, G.fat - 10); AUD.sfx('dormir'); float(P.x, P.y - 22, 'Te sientes en paz', '#fff4d8'); const pm = P4.pray(); if (pm) say('Iglesia', 'Rezas en silencio con la herramienta maldita en las manos.' + pm, [{ t: 'Amén' }], ICON.npc_ramiro); } }, { t: 'Salir' }]);
}
function biblioteca() {
  G.books = G.books || {};
  const rows = BOOKS.map((b, i) => row(ICON.libro, b.t, G.books[i] ? 'Leído' : '', b.x.slice(0, 60) + '…', 'b_' + i, true, 'Leer')).join('');
  dialog(head('clara', 'Biblioteca', 'Los libros no se prestan, pero puedes leerlos aquí.') + rows, [{ t: 'Salir' }]);
  $('dlgp').querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const i = +b.dataset.k.slice(2), bk = BOOKS[i]; G.books[i] = 1; AUD.sfx('blip'); checkAch(); say(bk.t, bk.x, [{ t: 'Volver', f: biblioteca }, { t: 'Salir' }], ICON.libro); });
}
const CARP = { coop: { g: 3000, w: 150, t: 'Gallinero más grande', d: 'Hasta 10 gallinas.' }, barn: { g: 5000, w: 300, t: 'Establo más grande', d: 'Hasta 10 vacas y ovejas.' } };
function carpinteria() {
  const nx = HOUSE_UP[(G.house || 0) + 1];
  const up = nx ? row(ICON.casa, nx.t, `${nx.g} G + ${nx.wood} madera`, nx.d, 'casa', G.money >= nx.g && G.wood >= nx.wood, 'Encargar') : row(ICON.casa, 'Casa completa', '', 'Ya no hay más que ampliar.', 'x', false, 'Listo');
  const coop = (G.coopCap || 6) < 10 ? row(ICON.hen, CARP.coop.t, `${CARP.coop.g} G + ${CARP.coop.w} madera`, CARP.coop.d, 'coop', G.money >= CARP.coop.g && G.wood >= CARP.coop.w, 'Encargar') : '';
  const barn = (G.barnCap || 6) < 10 ? row(ICON.vaca, CARP.barn.t, `${CARP.barn.g} G + ${CARP.barn.w} madera`, CARP.barn.d, 'barn', G.money >= CARP.barn.g && G.wood >= CARP.barn.w, 'Encargar') : '';
  const wood = row(ICON.madera, 'Madera ×10', '500 G', `Tienes ${G.wood}. Mejor córtala tú con el hacha.`, 'wood', G.money >= 500);
  dialog(head('gonzalo', 'Carpintería Gonzalo', 'Tráeme madera y te construyo lo que necesites.') + up + coop + barn + wood, [{ t: 'Salir' }]);
  bindShop(k => {
    if (k === 'casa') { G.money -= nx.g; G.wood -= nx.wood; G.house = (G.house || 0) + 1; G.st = maxSt(); toast('¡Obra terminada! Tu casa quedó más amplia.'); }
    else if (k === 'coop') { G.money -= CARP.coop.g; G.wood -= CARP.coop.w; G.coopCap = 10; toast('El gallinero ahora recibe hasta 10 gallinas.'); }
    else if (k === 'barn') { G.money -= CARP.barn.g; G.wood -= CARP.barn.w; G.barnCap = 10; toast('El establo ahora recibe hasta 10 animales.'); }
    else if (k === 'wood') { G.money -= 500; G.wood += 10; }
  }, carpinteria);
}

/* ---------- interiores ---------- */
const INT = {};
function intr(id) { return INT[id] || (INT[id] = B && B.is(id) ? B.interior(id) : interior(id)); }
function enterInterior(id) {
  if (P.ride) { toast('Bájate del caballo para entrar.'); return true; }
  if (P._going) return true; P._going = true; AUD.sfx('puerta');
  G.inRet = { x: P.x, y: P.y + 6 };
  fade('', () => { G.scene = 'in'; G.inside = id; const I2 = intr(id); P.x = 6 * T + 8; P.y = (I2.h - 2) * T + 8; P.dir = 'up'; P._going = false; paused = false; });
  return true;
}
function leaveInterior() {
  if (P._going) return; P._going = true; AUD.sfx('puerta');
  fade('', () => { G.scene = 'farm'; P.x = G.inRet ? G.inRet.x : 40 * T; P.y = G.inRet ? G.inRet.y : 5 * T; P.dir = 'down'; P._going = false; paused = false; });
}

/* ---------- acción ---------- */
function target() { const [dx, dy] = DIRS[P.dir]; return { x: Math.floor(P.x / T) + dx, y: Math.floor(P.y / T) + dy }; }
function act() {
  if (paused || swing || demo) return;
  const { x, y } = target(), t = tile(x, y), tool = TOOLS[G.tool].id;
  if (G.scene === 'in') {
    if (B.is(G.inside)) return B.act(x, y, t);
    const I2 = intr(G.inside);
    if (t.k === 'C' || (x === I2.owner[0] && y === I2.owner[1])) { const fn = { super: supermercado, clinica, taberna, iglesia, biblio: biblioteca, carpin: carpinteria, herreria, ganaderia, ayunt: ayuntamiento }[G.inside]; AUD.sfx('menu'); return fn(); }
    if (t.k === 'X' && G.inside === 'biblio') return biblioteca();
    if (t.k === 'X' && G.inside === 'iglesia') return iglesia();
    if (t.k === 'X' && G.inside === 'taberna') return say('Mesa', 'Huele a sopa caliente y a pan recién hecho.', [{ t: 'Cerrar' }]);
    return;
  }
  if (inHouse()) {
    const hn = npcAt(x * T + 8, y * T + 8); if (hn) { hn.dir = { up: 'down', down: 'up', left: 'right', right: 'left' }[P.dir]; return talk(hn); }
    if (R.houseAct(x, y)) return;
    if (t.k === 'B') return dialog(`<h2>Tu cama</h2><p>Son las ${fmtTime(G.min)}. ¿Dormir hasta mañana? La partida se guarda.</p>`, [{ t: 'Dormir', f: () => sleep('cama') }, { t: 'Todavía no' }]);
    if (t.k === 'T') { AUD.sfx('blip'); return P4.tv(); }
    if (t.k === 'K') { AUD.sfx('menu'); return P4.kitchen(); }
    if (t.k === 'c') { const nf = nextFest(); return say('Calendario', `${SEASONS[G.season]} ${G.day}, año ${G.year}. Faltan ${30 - G.day} días para ${SEASONS[(G.season + 1) % 4]}.${nf ? ` Próximo festival: ${nf.f.n} (${SEASONS[nf.f.s]} ${nf.f.d}).` : ''}${R.calText()}`, [{ t: 'Cerrar' }]); }
    if (t.k === 'S') return say('Estante', 'Los cuadernos del abuelo: "Riega cada mañana, cosecha con paciencia y nunca trabajes de noche".', [{ t: 'Cerrar' }]);
    if (t.k === 't') return say('Mesa', 'La mesa que hizo el abuelo con madera del valle. Aún huele a pino.', [{ t: 'Cerrar' }]);
    return;
  }
  if (fishing) return reel();
  if (P.ride) return dismount();
  if (P.hold && !(t.k === 'bld' && !['caja', 'casa', 'establo', 'gallinero', 'silo', 'casaL', 'casaT', 'casaA', 'casaB'].includes(t.b))) return actHolding(x, y, t);
  const gi = G.ground.findIndex(g => g.x === x && g.y === y);
  if (gi >= 0) { lift(G.ground[gi].id); G.ground.splice(gi, 1); return; }
  if (G.horse && Math.abs(G.horse.x - (x * T + 8)) < 16 && Math.abs(G.horse.y - (y * T + 8)) < 14) return horseAct(tool);
  if (t.hot) return bathe();
  if (t.k === 'forage') { lift(t.id); M[y][x] = { k: floorKind(), g: t.g }; stat('forage'); emit('spark', x * T + 8, y * T + 8, 6); checkAch(); return; }
  if (t.k === 'incub') return toast(G.incub ? `Un huevo se incuba: nace en ${G.incub.until - dayId()} días.` : 'La incubadora. Trae un huevo en las manos para que nazca un pollito.');
  if (t.k === 'bld' && t.b === 'silo') return toast(`Silo: ${G.fodder} de forraje. Córtalo con la hoz o cómpralo con Julián.`);
  const npc = npcAt(x * T + 8, y * T + 8);
  if (npc) { npc.dir = { up: 'down', down: 'up', left: 'right', right: 'left' }[P.dir]; return talk(npc); }
  if (G.dog && Math.abs(G.dog.x - (x * T + 8)) < 12 && Math.abs(G.dog.y - (y * T + 8)) < 12) return dogAct();
  const an = G.animals.find(a => Math.abs(a.x - (x * T + 8)) < 13 && Math.abs(a.y - (y * T + 8)) < 12);
  if (an) return animalAct(an, tool);
  if (t.k === 'trough') return fillTrough();
  if (tool === 'cana' && t.k === 'water') return startFishing(x, y);
  if (t.k === 'bld') {
    if (t.b === 'casa') return enterHouse();
    if (t.b === 'herreria') return shopOpen('La herrería') && enterInterior('herreria');
    if (t.b === 'ganaderia') return shopOpen('La ganadería') && enterInterior('ganaderia');
    if (t.b === 'ayunt') return shopOpen('El ayuntamiento') && enterInterior('ayunt');
    if (t.b === 'establo') return enterInterior('establo');
    if (t.b === 'gallinero') return enterInterior('gallinero');
    if (t.b === 'duendes') { if (P.hold) { const id = P.hold; P.hold = null; return P4.giveSprite(id); } AUD.sfx('menu'); return P4.hutMenu(); }
    if (t.b === 'mina') return mineEnter();
    if (t.b === 'super') return open2('super') && enterInterior('super');
    if (t.b === 'clinica') return open2('clinica') && enterInterior('clinica');
    if (t.b === 'taberna') return open2('taberna') && enterInterior('taberna');
    if (t.b === 'iglesia') return open2('iglesia') && enterInterior('iglesia');
    if (t.b === 'biblio') return open2('biblio') && enterInterior('biblio');
    if (t.b === 'carpin') return open2('carpin') && enterInterior('carpin');
    if (t.b === 'casaA' || t.b === 'casaB') return toast(t.b === 'casaA' ? 'La casa de Gonzalo y Samuel. Huele a aserrín.' : 'La casa de la abuela Carmen. Se oye una radio vieja.');
    if (t.b === 'casaL') return toast('La casa de Lucía. Huele a flores.');
    if (t.b === 'casaT') return toast('La casa de Tomás. Hay redes colgadas en la ventana.');
    if (t.b === 'tienda') { if (G.min >= 17 * 60) { AUD.sfx('error'); return toast('La tienda de Doña Rosa abre de 6:00 a 17:00.'); } AUD.sfx('menu'); return shop(); }
    if (t.b === 'caja') {
      const n = bagCount(); if (!n) return toast('La caja de envíos: deja aquí tu cosecha.');
      let v = 0, crops = 0; for (const [id, c] of Object.entries(G.bag)) { v += c * itemSell(id); if (CROPS[id]) crops += c; }
      G.ship += v; G.shipN += n; const keep = {}; for (const k of ['pluma', 'almuerzo']) if (G.bag[k]) keep[k] = G.bag[k]; G.bag = keep; stat('shipped', n); stat('crops', crops); G.seasonShip = (G.seasonShip || 0) + n; AUD.sfx('moneda'); emit('spark', x * T + 8, y * T + 4, 10); float(x * T + 8, y * T - 2, `+${v} G mañana`, '#ffe27a'); checkQuest(); return;
    }
  }
  const hen = G.hens.find(h => Math.floor(h.x / T) === x && Math.floor(h.y / T) === y);
  if (hen) { AUD.sfx('gallina'); if (hen.fed) return toast('Esta gallina ya comió hoy.'); if (G.feed <= 0) return toast('No tienes alimento. Cómpralo con Doña Rosa.'); G.feed--; hen.fed = true; emit('feather', hen.x, hen.y - 4, 6); return float(hen.x, hen.y - 12, '¡Co-co!'); }
  const ei = G.eggs.findIndex(e => e.x === x && e.y === y);
  if (ei >= 0) { G.eggs.splice(ei, 1); lift('huevo'); emit('spark', x * T + 8, y * T + 10, 6); return; }
  if (G.st <= 0) return;
  if (CHARGEABLE[tool] && (G.lvl[tool] || 1) > 1) return startCharge(tool, x, y);
  swing = { t: 0, dur: .3, tool, x, y, done: false, lvl: 1 };
}
function useTool(x, y, tool, lvl = 1) {
  const t = tile(x, y), cx = x * T + 8, cy = y * T + 10, cap = CAP[G.lvl.regadera];
  let cost = 0;
  const no = msg => { if (msg) toast(msg); };
  if (tool === 'regadera' && t.k === 'water') { G.water = cap; AUD.sfx('llenar'); emit('water', cx, cy, 10); return float(cx, cy - 8, `Agua ${cap}/${cap}`, '#bfe6ff'); }
  if (tool === 'azada') {
    let n = 0;
    for (const [ax, ay] of areaFor(x, y, lvl)) { const s2 = tile(ax, ay); if (s2.k === 'grass' && G.scene === 'farm' && isField(ax, ay)) { G.map[ay][ax] = { k: 'soil', wet: G.weather === 'lluvia' }; n++; emit('dirt', ax * T + 8, ay * T + 10, 5); } else if (s2.k === 'soil' && s2.crop && s2.crop.dead) { s2.crop = null; n++; } }
    if (n) { cost = 1 + lvl; stat('tilled', n); AUD.sfx('azada'); }
    else { AUD.sfx('tierra'); no(t.k === 'grass' ? 'Ara dentro del campo cercado.' : t.k === 'weed' ? 'Primero arranca la maleza con la Mano.' : t.k === 'rock' ? 'Usa el Martillo para la roca.' : ''); }
  } else if (tool === 'regadera') {
    if (G.water <= 0) { AUD.sfx('error'); return no('La regadera está vacía. Rellénala en el estanque o el río.'); }
    let n = 0;
    for (const [ax, ay] of areaFor(x, y, lvl)) { const s2 = tile(ax, ay); if (s2.k === 'soil' && G.water > 0) { G.water--; if (!s2.wet) stat('watered'); s2.wet = true; n++; emit('water', ax * T + 8, ay * T + 10, 4); } }
    if (n) { cost = lvl; AUD.sfx('agua'); } else { AUD.sfx('agua'); emit('water', cx, cy, 4); }
  } else if (tool === 'martillo') {
    if (t.k === 'rock' && G.scene === 'mine') { mineRock(x, y, t); cost = [0, 4, 3, 2, 1][G.lvl.martillo]; AUD.sfx('roca'); emit('rock', cx, cy, 14); shake = .18; }
    else if (t.k === 'rock') {
      M[y][x] = { k: floorKind(), g: t.g }; cost = [0, 4, 3, 2, 1][G.lvl.martillo]; if (Math.random() < .015 && powerBerry('roca', 'Dentro de la roca había una baya de poder.')) { } stat('rocks'); AUD.sfx('roca'); emit('rock', cx, cy, 14); shake = .18;
      const ore = rollOre(); if (ore) { G.ores[ore]++; stat(ore); AUD.sfx('mision'); emit('spark', cx, cy - 6, 10); float(cx, cy - 12, `¡${ORES[ore].n}!`, ore === 'oro' ? '#ffe27a' : '#ffffff'); }
    }
    else if (t.k === 'soil' && !t.crop) { M[y][x] = { k: floorKind() }; cost = 1; AUD.sfx('martillo'); emit('dirt', cx, cy); }
    else AUD.sfx('martillo');
  } else if (tool === 'semillas') {
    const id = G.sel; if (!G.seeds[id]) { AUD.sfx('error'); return no('No tienes esas semillas. Abre la Bolsa o visita a Doña Rosa.'); }
    if (!inSeason(CROPS[id], G.season)) { AUD.sfx('error'); return no(`${CROPS[id].n} solo crece en ${seasonName(CROPS[id])}.`); }
    let n = 0; for (let yy = y - 1; yy <= y + 1; yy++) for (let xx = x - 1; xx <= x + 1; xx++) { const s2 = tile(xx, yy); if (s2.k === 'soil' && !s2.crop) { s2.crop = { type: id, age: 0 }; n++; emit('seed', xx * T + 8, yy * T + 10, 3); } }
    if (!n) { AUD.sfx('error'); return no('Necesitas tierra arada para sembrar.'); }
    G.seeds[id]--; cost = 1; stat('planted'); AUD.sfx('sembrar'); float(cx, cy - 8, `Sembraste ${n} ${CROPS[id].n.toLowerCase()}`);
  } else if (tool === 'mano') {
    if (t.k === 'weed') { M[y][x] = { k: floorKind() }; cost = 1; stat('weeds'); AUD.sfx('arrancar'); emit('weed', cx, cy, 10); }
    else if (t.k === 'soil' && t.crop) {
      const c = t.crop, d = CROPS[c.type];
      if (c.dead) { t.crop = null; AUD.sfx('arrancar'); emit('weed', cx, cy); }
      else if (d.kind === 'grass') toast('El pasto se corta con la hoz y va directo al silo.');
      else if (c.age >= d.days) { lift(c.type); if (d.regrow) c.age = d.days - d.regrow; else t.crop = null; stat('harvested'); AUD.sfx('cosecha'); emit('spark', cx, cy - 6, 12); float(cx, cy - 10, `+1 ${d.n}`); }
      else toast(`${d.n}: faltan ${d.days - c.age} días${t.wet ? '' : '. ¡Riégalo hoy!'}`);
    }
  } else if (tool === 'hoz') {
    let n = 0, fod = 0;
    for (const [ax, ay] of areaFor(x, y, lvl)) { const s2 = tile(ax, ay); if (s2.k === 'weed') { M[ay][ax] = { k: floorKind() }; n++; stat('weeds'); emit('weed', ax * T + 8, ay * T + 10, 6); } else if (s2.k === 'soil' && s2.crop && CROPS[s2.crop.type].kind === 'grass' && s2.crop.age >= CROPS[s2.crop.type].days) { s2.crop.age = CROPS[s2.crop.type].days - CROPS[s2.crop.type].regrow; fod++; emit('weed', ax * T + 8, ay * T + 10, 6); } else if (s2.k === 'soil' && s2.crop && s2.crop.dead) { s2.crop = null; n++; } }
    if (n || fod) { cost = lvl; AUD.sfx('arrancar'); if (fod) { G.fodder += fod; stat('fodderCut', fod); float(cx, cy - 10, `+${fod} forraje al silo`, '#d8f2a8'); } } else AUD.sfx('arrancar');
  } else if (tool === 'hacha') {
    if (t.k === 'branch') { M[y][x] = { k: floorKind() }; G.wood += 1; cost = 2; AUD.sfx('martillo'); emit('dirt', cx, cy, 8); float(cx, cy - 10, '+1 madera'); }
    else if (t.k === 'stump') { t.hp = (t.hp ?? [0, 3, 2, 1, 1][G.lvl.hacha]) - 1; cost = [0, 4, 3, 2, 1][G.lvl.hacha]; AUD.sfx('martillo'); emit('dirt', cx, cy, 10); shake = .12; if (t.hp <= 0) { M[y][x] = { k: floorKind() }; G.wood += 6; stat('stumps'); float(cx, cy - 10, '+6 madera'); AUD.sfx('roca'); } }
    else AUD.sfx('martillo');
  } else if (tool === 'cepillo') { AUD.sfx('blip'); no('Ponte frente a un animal o a tu caballo para cepillarlo.');
  } else if (tool === 'cana') { AUD.sfx('blip'); no('Lanza la caña frente al agua: el estanque o el río.'); }
  else if (tool === 'ordenadora' || tool === 'tijeras') { AUD.sfx('blip'); no(tool === 'ordenadora' ? 'Ponte frente a una vaca para ordeñarla.' : 'Ponte frente a una oveja para esquilarla.'); }
  if (cost) cost = P4.cost(tool, cost);
  if (cost && G.st < 30) G.fat = Math.min(100, G.fat + cost * 1.5);
  if (G.fat >= 100 && !collapsing) { collapsing = true; setTimeout(() => { collapsing = false; sleep('cansancio'); }, 500); }
  if (cost) { G.st = Math.max(0, G.st - cost); if (G.st <= 0 && !collapsing) { collapsing = true; setTimeout(() => { collapsing = false; sleep('cansancio'); }, 500); } else if (G.st < 20 && G.st + cost >= 20) toast('Estás muy cansado. Come algo o ve a descansar.'); }
  if (!indoor()) drawGroundTile(x, y);
  checkQuest(); checkAch();
}
function prevTool() { if (paused || demo) return; let i = G.tool; do { i = (i - 1 + TOOLS.length) % TOOLS.length; } while (!G.own.includes(TOOLS[i].id)); G.tool = i; AUD.sfx('blip'); hud(); }
function cycleTool() { if (paused || demo) return; if (P.hold) { storeHeld(); return; } let i = G.tool; do { i = (i + 1) % TOOLS.length; } while (!G.own.includes(TOOLS[i].id)); G.tool = i; AUD.sfx('blip'); hud(); }

/* ---------- actualización ---------- */
function solidAt(px, py) { return SOLID[tile(Math.floor(px / T), Math.floor(py / T)).k]; }
function free(x, y) { const r = 5; return !solidAt(x - r, y - 2) && !solidAt(x + r, y - 2) && !solidAt(x - r, y + 5) && !solidAt(x + r, y + 5); }
function update(dt) {
  if (fishing) {
    fishing.t += dt;
    if (fishing.state === 'wait' && fishing.t >= fishing.bite) { fishing.state = 'bite'; AUD.sfx('huevo'); emit('water', fishing.x * T + 8, fishing.y * T + 8, 5); }
    else if (fishing.state === 'bite' && fishing.t >= fishing.bite + .8) { fishing = null; AUD.sfx('error'); toast('¡Se escapó! Tira apenas veas el signo de exclamación.'); }
  } else if (charge) { updateCharge(dt);
  } else if (swing) {
    swing.t += dt;
    if (!swing.done && swing.t >= swing.dur * .5) { swing.done = true; useTool(swing.x, swing.y, swing.tool, swing.lvl || 1); }
    if (swing.t >= swing.dur) swing = null;
  } else {
    let dx = 0, dy = 0;
    if (held.left) dx--; if (held.right) dx++; if (held.up) dy--; if (held.down) dy++;
    if (dx || dy) {
      P.dir = dx ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
      const sp = 60 * dt * (P.ride ? 1.9 : 1) * (G.fat >= 50 ? .75 : 1), l = Math.hypot(dx, dy), mx = dx / l * sp, my = dy / l * sp, ox = P.x, oy = P.y;
      if (free(P.x + mx, P.y)) P.x += mx;
      if (free(P.x, P.y + my)) P.y += my;
      P.walk += dt * 8;
      stepT -= dt; if (stepT <= 0) { stepT = .27; AUD.sfx('paso'); const k = tile(Math.floor(P.x / T), Math.floor(P.y / T)).k; if (k === 'path' || k === 'soil') emit('dust', P.x, P.y + 5, 2); }
      const moved = Math.abs(P.x - ox) + Math.abs(P.y - oy) > .01;
      if (G.scene === 'in' && Math.floor(P.y / T) >= intr(G.inside).h - 1) { leaveInterior(); return; }
      if (!indoor() && !moved && P.dir === 'up') { const t = target(); if (tile(t.x, t.y).b === 'casa' && t.x === 4) { blockedT += dt; if (blockedT > .2) { blockedT = 0; enterHouse(); } } } else blockedT = 0;
      if (!indoor()) { const tk = tile(Math.floor(P.x / T), Math.floor(P.y / T)); if (tk.k === 'exit') { go(tk.to, tk.tx, tk.ty); return; } if (tk.k === 'ladder') { nextFloor(); return; } if (tk.k === 'up' && moved) { go('hill', 9, 5); return; } }
      if (inHouse() && Math.floor(P.y / T) >= 7) { exitHouse(); return; }
      if (inHouse() && P.dir === 'down' && !moved && Math.floor(P.x / T) === 4 && Math.floor(P.y / T) === 6) { exitHouse(); return; }
    } else P.walk = 0;
  }
  checkFestival();
  clock += dt;
  while (clock >= 1.2) { clock -= 1.2; G.min += 5; if (G.min % 60 === 0 && G.min >= 20 * 60) G.fat = Math.min(100, G.fat + 3); if (G.min === 22 * 60) toast('Ya es tarde. Ve a dormir pronto.'); if (G.min >= 26 * 60) { sleep('tarde'); return; } }
}
function updateWorld(dt) {
  B.update(dt);
  // vecinos
  updateNpcs(dt);
  // animales (en el potrero solo los días buenos; si no, están en el establo)
  if (B.out()) for (const a of G.animals) {
    a.t -= dt; if (a.t <= 0) { a.t = 2 + Math.random() * 4; a.tx = (Math.random() * 2 - 1) * 24; a.ty = (Math.random() * 2 - 1) * 14; }
    const sx = Math.sign(a.tx) * Math.min(Math.abs(a.tx), 8 * dt), sy = Math.sign(a.ty) * Math.min(Math.abs(a.ty), 8 * dt);
    a.tx -= sx; a.ty -= sy; if (sx) a.face = sx < 0 ? 'left' : 'right'; a.walk = (a.walk || 0) + (sx || sy ? dt * 4 : 0);
    const nx = a.x + sx, ny = a.y + sy; if (nx > 19.6 * T && nx < 24.5 * T && ny > 10.8 * T && ny < 18.4 * T && !(nx > 22.2 * T && nx < 24.2 * T && ny > 10.4 * T && ny < 12.2 * T)) { a.x = nx; a.y = ny; }
  }
  updateFireworks(dt); updatePets(dt);
  for (const p of parts) { p.life += dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.g > 50 && p.y > p.floor) { p.y = p.floor; p.vy *= -.3; p.vx *= .5; } }
  parts = parts.filter(p => p.life < p.max);
  for (const f of floats) f.t += dt; floats = floats.filter(f => f.t < 1.4);
  if (shake > 0) shake -= dt;
  const day = G.min < 18 * 60, warm = G.season < 2;
  if (!bugs.length) for (let i = 0; i < 16; i++) bugs.push({ x: Math.random() * MW * T, y: 40 + Math.random() * (MH * T - 60), p: Math.random() * 9, c: ['#ffffff', '#ffd25a', '#ff9ac0', '#9ac8ff'][i % 4] });
  for (const b of bugs) { b.p += dt; b.x += Math.cos(b.p * .7) * 14 * dt + 4 * dt; b.y += Math.sin(b.p * 1.3) * 10 * dt; if (b.x > MW * T) b.x = 0; }
  if (!clouds.length) for (let i = 0; i < 3; i++) clouds.push({ x: Math.random() * MW * T, y: Math.random() * MH * T, r: 40 + Math.random() * 30 });
  for (const c of clouds) { c.x += 5 * dt; if (c.x - c.r > MW * T) { c.x = -c.r; c.y = Math.random() * MH * T; } }
  AUD.setNight(G.min >= 19 * 60 || G.min < 6 * 60);
  AUD.music(demo ? 'primavera' : indoor() || G.scene === 'mine' ? 'casa' : SONG[G.season]);
  AUD.ambient(dt, { rain: G.weather === 'lluvia' && G.scene !== 'mine', indoor: indoor() || G.scene === 'mine', birds: day && G.min < 15 * 60 && warm && G.weather === 'sol', crickets: !day && G.season < 3 });
}

/* ---------- suelo ---------- */
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mixC = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const GRASSP = [['#2f6a2c', '#468e3a', '#5aa846', '#72bd54', '#94d46a'], ['#285e28', '#3c7f34', '#4f9840', '#66ae4c', '#86c85c'], ['#6a4e1e', '#8a682a', '#a8843a', '#c29e4e', '#d9b866'], ['#aebccb', '#c8d3de', '#dde5ee', '#eef3f8', '#ffffff']];
const PATHP = [['#8a6640', '#a8834e', '#c09c66', '#d4b480', '#e8cfa0'], ['#8a6640', '#a8834e', '#c09c66', '#d4b480', '#e8cfa0'], ['#7e5e3a', '#9c7a4a', '#b49262', '#c8aa7c', '#ddc49a'], ['#8c8278', '#a89e94', '#c0b8ae', '#d6d0c8', '#ece8e2']];
const SOILD = ['#4a2c16', '#64401f', '#7e552c', '#97693a', '#b4854e'], SOILW = ['#26160c', '#352012', '#452c1a', '#583a24', '#86684e'];
const FORP = [['#1e3e1c', '#284c24', '#32582c', '#40683a'], ['#1a381a', '#244622', '#2e522a', '#3a6034'], ['#3e3418', '#4c4020', '#5a4c28', '#6a5a34'], ['#98a6b4', '#aab8c4', '#bcc8d2', '#d0dae2']];
const SANDP = ['#5e5034', '#8a7a50', '#b8a676', '#d4c494', '#e6d8ac'], SANDW = ['#7a8696', '#98a6b6', '#b8c4d2', '#d0dae4', '#e6edf4'];
let PAL = null, water = null, bladeList = [], puddles = [];
function buildPal() { const s = G.season; PAL = { g: GRASSP[s].map(hex), p: PATHP[s].map(hex), sd: SOILD.map(hex), sw: SOILW.map(hex), f: FORP[s].map(hex), sand: (s === 3 ? SANDW : SANDP).map(hex), s }; }
const h3 = SPR.h3;
function vn(x, y, s) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); const a = h3(xi, yi, s), b = h3(xi + 1, yi, s), c = h3(xi, yi + 1, s), d = h3(xi + 1, yi + 1, s); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
function matRaw(px, py) { const x = Math.floor(px / T), y = Math.floor(py / T); if (x < 0 || y < 0 || x >= MWc || y >= MHc) return G.scene === 'mine' ? 8 : 5; const t = M[y][x]; if (t.g === 'stone') return 6; if (t.g === 'cave') return 7; if (t.g === 'sand') return 9; switch (t.k) { case 'sand': return 9; case 'cave': case 'ladder': case 'up': return 7; case 'cwall': return 8; case 'bridge': return 4; case 'path': return 1; case 'soil': return t.wet ? 3 : 2; case 'water': return 4; case 'tree': return 5; case 'stone': return 6; default: return 0; } }
function mat(px, py) {
  const m0 = matRaw(px, py), wx = (vn(px / 6, py / 6, 11) - .5) * 6, wy = (vn(px / 6, py / 6, 23) - .5) * 6, m = matRaw(px + wx, py + wy);
  if (m0 === 2 || m0 === 3 || m === 2 || m === 3 || m0 === 6 || m === 6) return matRaw(px + wx * .22, py + wy * .22);
  return m;
}
const SH = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [2, 0, 2], [-2, 0, 2], [0, 2, 2], [0, -2, 2], [2, 1, 2], [-2, -1, 2], [3, 0, 3], [-3, 0, 3], [0, 3, 3], [0, -3, 3], [2, 2, 3], [-2, 2, 3], [2, -2, 3], [-2, -2, 3]];
function nearWater(px, py) {
  const tx = px / T, ty = py / T; if (!water || tx < water.x0 / T - 1 || tx > water.x1 / T + 1 || ty < water.y0 / T - 1 || ty > water.y1 / T + 1) return 9;
  let d = 9; for (const [dx, dy, w] of SH) if (w < d && mat(px + dx, py + dy) === 4) d = w; return d;
}
function gcol(px, py) {
  const m = mat(px, py), hh = h3(px, py, 7), P = PAL;
  if (m === 0) {
    const sd = nearWater(px, py);
    if (sd < 4) { const i = sd === 1 ? 1 : sd === 2 ? 2 : (hh > .5 ? 3 : -1); if (i >= 0) return P.sand[hh > .9 ? Math.min(4, i + 1) : i]; }
    const n = vn(px / 30, py / 30, 3) * .55 + vn(px / 7, py / 7, 4) * .45;
    let i = n < .38 ? 1 : n < .6 ? 2 : 3;
    if (hh > .93) i = Math.min(4, i + 1); else if (hh < .06) i = Math.max(0, i - 1);
    if ((px * 3 + py * 7) % 13 === 0 && h3(px >> 1, py >> 2, 9) > .55) i = Math.max(0, i - 1);
    const below = mat(px, py + 1); if (below === 1 || below === 2 || below === 3) i = Math.min(4, i + 1);
    return P.g[i];
  }
  if (m === 1) {
    const n = vn(px / 5, py / 5, 5); let i = n < .3 ? 1 : n > .72 ? 3 : 2;
    const r = py % T; if ((r === 5 || r === 11) && h3(px >> 2, py, 3) > .25) i = 1; else if ((r === 6 || r === 12) && h3(px >> 2, py, 3) > .4) i = 3;
    if (hh > .975) i = 4; else if (hh < .02) i = 0;
    const up = mat(px, py - 1); if (up !== 1) i = 0; else if (mat(px, py - 2) !== 1) i = Math.max(0, i - 1);
    if (mat(px, py + 1) !== 1) i = Math.min(4, i + 1);
    return P.p[i];
  }
  if (m === 2 || m === 3) {
    const Sx = m === 3 ? P.sw : P.sd, r = py % 4; let i = [3, 2, 1, 0][r];
    if (hh > .9) i = Math.min(4, i + 1); else if (hh < .08) i = Math.max(0, i - 1);
    const up = mat(px, py - 1); if (up !== 2 && up !== 3) i = 0;
    else { const dn = mat(px, py + 1); if (dn !== 2 && dn !== 3) i = 4; else { const l = mat(px - 1, py); if (l !== 2 && l !== 3) i = 3; else { const rr = mat(px + 1, py); if (rr !== 2 && rr !== 3) i = 1; } } }
    if (m === 3 && hh > .985) i = 4;
    return Sx[i];
  }
  if (m === 4) return [40, 110, 190];
  if (m === 7) { const n = vn(px / 5, py / 5, 12); let i = n < .35 ? 0 : n < .7 ? 1 : 2; if (hh > .96) i = 3; if (matRaw(px, py - 1) === 8 || matRaw(px, py - 2) === 8) i = 0; return [[52, 44, 50], [66, 56, 62], [80, 70, 74], [104, 92, 96]][i]; }
  if (m === 8) { const n = vn(px / 4, py / 4, 13), below = matRaw(px, py + 1) !== 8, b2 = matRaw(px, py + 2) !== 8; let i = n < .4 ? 0 : 1; if (b2) i = 2; if (below) i = 3; return [[30, 24, 30], [40, 32, 40], [74, 66, 72], [96, 88, 92]][i]; }
  if (m === 9) { const n = vn(px / 6, py / 6, 14); let i = n < .35 ? 1 : n < .7 ? 2 : 3; if (hh > .97) i = 4; else if (hh < .03) i = 0; const sd = matRaw(px, py + 1) === 4 || matRaw(px, py + 2) === 4; if (sd) i = 1; const W2 = P.s === 3 ? [[150, 156, 166], [196, 200, 206], [214, 218, 224], [228, 232, 236], [244, 246, 248]] : [[176, 150, 104], [214, 190, 140], [232, 210, 160], [242, 224, 180], [252, 240, 210]]; return W2[i]; }
  if (m === 6) {
    const row = Math.floor(py / 6), off = (row % 2) * 4, cx = (px + off) % 8, cy = py % 6, id = h3(Math.floor((px + off) / 8), row, 33);
    const SP = P.s === 3 ? [[150, 156, 166], [182, 188, 198], [206, 212, 222], [230, 234, 240]] : [[120, 112, 104], [168, 158, 146], [194, 184, 170], [218, 208, 192]];
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]]) if (matRaw(px + dx, py + dy) === 4) return SP[3];
    if (cx === 7 || cy === 5) return SP[0];
    let i = id < .3 ? 1 : id < .8 ? 2 : 3; if (cx === 0 || cy === 0) i = Math.min(3, i + 1); if (cx === 6 || cy === 4) i = Math.max(1, i - 1); if (hh > .97) i = 1;
    return SP[i];
  }
  const n = vn(px / 6, py / 6, 8); let i = n < .4 ? 0 : n < .7 ? 1 : 2; if (hh > .95) i = 3; return P.f[i];
}
function decorTile(x, y) {
  const t = M[y][x], px = x * T, py = y * T, s = G.season;
  const R = (a, b, w, h, c) => { gx.fillStyle = c; gx.fillRect(px + a, py + b, w, h); };
  if (t.k === 'grass' && s < 3) {
    if (h3(x, y, 51) > .82) { const fx = 3 + (h3(x, y, 52) * 9 | 0), fy = 3 + (h3(x, y, 53) * 9 | 0), fc = ['#ffffff', '#ffe066', '#ff9ac0', '#b8a0ff'][(h3(x, y, 54) * 4) | 0];
      for (const [dx, dy] of [[0, 0], [3, 2], [-2, 3]]) { if (h3(x + dx, y + dy, 55) < .3) continue; R(fx + dx, fy + dy, 1, 1, fc); R(fx + dx - 1, fy + dy + 1, 3, 1, fc); R(fx + dx, fy + dy + 2, 1, 1, fc); R(fx + dx, fy + dy + 1, 1, 1, '#f3a43a'); R(fx + dx, fy + dy + 3, 1, 1, '#2f6a2c'); } }
    if (h3(x, y, 56) > .86) { const cx = 2 + (h3(x, y, 57) * 10 | 0), cy = 2 + (h3(x, y, 58) * 10 | 0); R(cx, cy, 2, 2, '#3c7f34'); R(cx + 2, cy + 1, 2, 2, '#3c7f34'); R(cx + 1, cy + 2, 2, 2, '#468e3a'); R(cx, cy, 1, 1, '#72bd54'); }
    if (s === 2 && h3(x, y, 59) > .6) for (let i = 0; i < 3; i++) R(h3(x, i, 60) * 14 | 0, h3(i, y, 61) * 14 | 0, 2, 1, ['#c8501e', '#e8892e', '#a8401a'][i]);
  }
  if (t.k === 'path' && h3(x, y, 62) > .55) { const sx = 2 + (h3(x, y, 63) * 11 | 0), sy = 2 + (h3(x, y, 64) * 10 | 0); R(sx, sy, 3, 2, '#b4aca0'); R(sx, sy, 2, 1, '#e0dad0'); R(sx, sy + 2, 3, 1, '#7e5e3a'); }
  if (t.k === 'tree') for (let i = 0; i < 3; i++) R(h3(x, i, 65) * 14 | 0, h3(i, y, 66) * 14 | 0, 2, 1, s === 3 ? '#e8eef4' : s === 2 ? '#c8601e' : '#4a7a3a');
}
function paintRegion(x0, y0, x1, y1) {
  x0 = Math.max(0, x0); y0 = Math.max(0, y0); x1 = Math.min(MWc, x1); y1 = Math.min(MHc, y1);
  const w = (x1 - x0) * T, h = (y1 - y0) * T; if (w <= 0 || h <= 0) return;
  const img = gx.createImageData(w, h), d = img.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const c = gcol(x0 * T + i, y0 * T + j), k = (j * w + i) * 4; d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255; }
  gx.putImageData(img, x0 * T, y0 * T);
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) decorTile(x, y);
}
function drawGroundTile(x, y) { if (!PAL) return; paintRegion(x - 1, y - 1, x + 2, y + 2); buildBlades(); }
function buildWater() {
  let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
  for (let y = 0; y < MHc; y++) for (let x = 0; x < MWc; x++) if (M[y][x].k === 'water' || M[y][x].k === 'bridge') { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  if (x1 < 0) { water = null; return; }
  x0 = (x0 - 1) * T; y0 = (y0 - 1) * T; x1 = (x1 + 2) * T; y1 = (y1 + 2) * T;
  const w = x1 - x0, h = y1 - y0, dist = new Float32Array(w * h).fill(99), px = [];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (mat(x0 + i, y0 + j) !== 4) dist[j * w + i] = 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i; if (!dist[k]) continue; let v = dist[k]; if (i) v = Math.min(v, dist[k - 1] + 1); if (j) v = Math.min(v, dist[k - w] + 1); if (i && j) v = Math.min(v, dist[k - w - 1] + 1.4); if (j && i < w - 1) v = Math.min(v, dist[k - w + 1] + 1.4); dist[k] = v; }
  for (let j = h - 1; j >= 0; j--) for (let i = w - 1; i >= 0; i--) { const k = j * w + i; if (!dist[k]) continue; let v = dist[k]; if (i < w - 1) v = Math.min(v, dist[k + 1] + 1); if (j < h - 1) v = Math.min(v, dist[k + w] + 1); if (i < w - 1 && j < h - 1) v = Math.min(v, dist[k + w + 1] + 1.4); if (j < h - 1 && i) v = Math.min(v, dist[k + w - 1] + 1.4); dist[k] = v; }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i; if (dist[k]) px.push(i, j, dist[k]); }
  const c = SPR.cnv(w, h), wctx = c.getContext('2d');
  const pads = []; for (let i = 0; i < px.length; i += 3) if (px[i + 2] > 4 && !(M[Math.floor((y0 + px[i + 1]) / T)][Math.floor((x0 + px[i]) / T)] || {}).hot && h3(px[i] >> 3, px[i + 1] >> 3, 70) > .9 && pads.length < 5 && !pads.some(p => Math.abs(p.x - px[i]) < 12 && Math.abs(p.y - px[i + 1]) < 10)) pads.push({ x: px[i], y: px[i + 1], f: pads.length % 2 === 0 });
  water = { x0, y0, x1, y1, w, h, px, c, wctx, img: wctx.createImageData(w, h), pads, rip: [] };
}
function buildBlades() {
  bladeList = []; puddles = [];
  if (!SPR.blades[G.season]) return;
  for (let y = 1; y < MHc - 1; y++) for (let x = 1; x < MWc - 1; x++) {
    const k = M[y][x].k;
    if (k === 'path' && h3(x, y, 80) > .72) puddles.push({ x: x * T + 3 + (h3(x, y, 81) * 6 | 0), y: y * T + 5 + (h3(x, y, 82) * 5 | 0), w: 6 + (h3(x, y, 83) * 5 | 0) });
    if (k !== 'grass') continue;
    for (let i = 0; i < 3; i++) if (h3(x, y, 40 + i) > .42) { const bx = x * T + (h3(x, y, 43 + i) * 11 | 0), by = y * T + 3 + (h3(x, y, 46 + i) * 11 | 0); if (mat(bx + 3, by + 6) === 0) bladeList.push({ x: bx, y: by, v: (h3(x, y, 49 + i) * 3) | 0 }); }
  }
}
function drawGround() { buildPal(); buildWater(); doneChunks.clear(); gx.clearRect(0, 0, ground.width, ground.height); groundSeason = G.season; buildBlades(); }
function drawHouseInterior() {
  const R = (a, b, w, h, c) => { hx.fillStyle = c; hx.fillRect(a, b, w, h); };
  R(0, 0, HW * T, HH * T, '#4a2c16');
  // suelo
  R(T, 2 * T, 8 * T, 5 * T, '#c58c52');
  for (let y = 2 * T; y < 7 * T; y += 4) { R(T, y + 3, 8 * T, 1, '#a06a38'); for (let x = T + ((y / 4) % 3) * 9; x < 9 * T; x += 26) R(x, y, 1, 3, '#a87240'); }
  // pared
  R(T, 0, 8 * T, 2 * T, '#f2deb2'); for (let x = T + 2; x < 9 * T; x += 6) R(x, 0, 2, 2 * T, '#e6cc98');
  R(T, 0, 8 * T, 3, '#6b4224'); R(T, 2 * T - 7, 8 * T, 7, '#a06a38'); R(T, 2 * T - 7, 8 * T, 1, '#c48a52'); R(T, 2 * T, 8 * T, 2, '#00000030');
  R(0, 0, T, HH * T, '#4a2c16'); R(9 * T, 0, T, HH * T, '#4a2c16'); R(T - 1, 0, 1, 7 * T, '#6b4224'); R(9 * T, 0, 1, 7 * T, '#6b4224');
  R(0, 7 * T, HW * T, T, '#4a2c16'); R(T, 7 * T, 8 * T, 1, '#6b4224');
  // puerta y tapete
  R(4 * T, 7 * T, T, T, '#2a1a0c'); R(4 * T + 1, 6 * T + 10, T - 2, 6, '#7a8a3a'); R(4 * T + 2, 6 * T + 11, T - 4, 4, '#8a9a4a');
  // ventanas
  for (const wx of [1, 6]) { R(wx * T + 1, 4, 14, 14, '#6b4224'); R(wx * T + 3, 6, 10, 10, '#9fd8f2'); R(wx * T + 7, 6, 2, 10, '#6b4224'); R(wx * T + 3, 10, 10, 2, '#6b4224'); R(wx * T, 18, 16, 3, '#8a5a32'); }
  // calendario
  R(4 * T + 3, 5, 10, 13, '#fffaf0'); R(4 * T + 3, 5, 10, 3, '#d8453a'); for (let i = 0; i < 3; i++) R(4 * T + 4, 10 + i * 3, 8, 1, '#c8b8a0');
  // alfombra
  R(4 * T - 4, 5 * T - 2, 2 * T + 8, 2 * T + 2, '#b8443a'); R(4 * T - 2, 5 * T, 2 * T + 4, 2 * T - 2, '#d4604a'); for (let i = 0; i < 4; i++) R(4 * T + 2 + i * 7, 5 * T + 6, 3, 3, '#f2c060'); R(4 * T - 2, 5 * T, 2 * T + 4, 1, '#f2c060'); R(4 * T - 2, 7 * T - 3, 2 * T + 4, 1, '#f2c060');
  // cama
  const bed = SPR.outline(SPR.paint(30, 30, r => { r(0, 0, 30, 30, '#8a5a32'); r(0, 0, 30, 4, '#6b4224'); r(2, 4, 26, 8, '#fffaf0'); r(3, 5, 24, 1, '#ffffff'); r(2, 12, 26, 16, '#d8453a'); for (let y = 12; y < 28; y += 4) for (let x = 2 + (y % 8 ? 0 : 4); x < 28; x += 8) r(x, y, 4, 4, '#f2deb2'); r(2, 12, 26, 1, '#a32e26'); }));
  hx.drawImage(bed, T, 2 * T + 1);
  // tele
  const tv = SPR.outline(SPR.paint(14, 15, r => { r(0, 3, 14, 12, '#8a5a32'); r(1, 4, 9, 8, '#3a3a42'); r(11, 5, 2, 2, '#ffd25a'); r(11, 9, 2, 2, '#c8b8a0'); r(1, 13, 12, 1, '#6b4224'); r(4, 0, 1, 3, '#55575d'); r(9, 0, 1, 3, '#55575d'); }));
  hx.drawImage(tv, 7 * T, 2 * T - 2);
  const shelf = SPR.outline(SPR.paint(14, 20, r => { r(0, 0, 14, 20, '#6b4224'); r(1, 1, 12, 18, '#4a2c16'); for (const yy of [1, 7, 13]) { r(1, yy + 5, 12, 1, '#8a5a32'); ['#d8453a', '#3c66b8', '#4caf3c', '#f3cc3a', '#8a4fa0', '#ef8a2a'].forEach((c, i) => r(2 + i * 2, yy + (i % 2), 2, 5 - (i % 2), c)); } }));
  hx.drawImage(shelf, 8 * T, 2 * T - 8);
  const table = SPR.outline(SPR.paint(30, 16, r => { r(0, 2, 30, 6, '#a06a38'); r(0, 2, 30, 1, '#c48a52'); r(2, 8, 3, 8, '#6b4224'); r(25, 8, 3, 8, '#6b4224'); r(6, 0, 4, 3, '#4f93d6'); r(7, -1, 1, 1, '#ff8ab8'); r(22, -2, 5, 4, '#ffe7a0'); r(24, 2, 1, 1, '#6b4224'); }));
  hx.drawImage(table, 4 * T - 1, 4 * T - 2);
}

/* ---------- dibujo ---------- */
const DARK = '#2b1a10';
const sc = document.createElement('canvas'), sx2 = sc.getContext('2d');
let splashes = [];
function shadow(x, y, w) { ctx.fillStyle = 'rgba(26,20,48,.26)'; ctx.fillRect(Math.round(x - w / 2) + 1, Math.round(y) - 1, w - 2, 1); ctx.fillRect(Math.round(x - w / 2), Math.round(y), w, 2); ctx.fillRect(Math.round(x - w / 2) + 1, Math.round(y) + 2, w - 2, 1); }
// ¿Hay alguien (jugador o vecino) detrás de este follaje? Así el árbol se vuelve translúcido y no tapa el camino.
function behind(x, y, w, h, base) {
  const inside = (px, py) => px > x && px < x + w && py - 10 > y && py < base;
  if (inside(P.x, P.y)) return true;
  if (G.dog && G.scene === 'farm' && inside(G.dog.x, G.dog.y)) return true;
  for (const n of npcs) if (n.vis && n.scene === G.scene && inside(n.x, n.y)) return true;
  return false;
}
function dImg(img, x, y) { ctx.drawImage(img, Math.round(x), Math.round(y)); }
function dSkew(img, x, y, base, k) { if (Math.abs(k) < .015) return dImg(img, x, y); ctx.save(); ctx.transform(1, 0, k, 1, -k * base, 0); ctx.drawImage(img, Math.round(x), Math.round(y)); ctx.restore(); }
function wind(t) { return (G.weather === 'lluvia' ? .9 : .5) + .3 * Math.sin(t * .37) + .22 * Math.sin(t * 1.13 + 1); }
function push(x, y) { if (demo || indoor()) return 0; const dx = x - P.x, dy = y - P.y; if (Math.abs(dx) < 11 && Math.abs(dy) < 9) return (dx > 0 ? -.28 : .28) * (1 - Math.abs(dx) / 11); return 0; }
function sun() {
  if (indoor() || G.scene === 'mine' || G.weather !== 'sol') return null; const h = G.min / 60; if (h < 6.4 || h > 18.6) return null;
  const t = (h - 12.4) / 6.2; return { kx: -t * 1.15, sy: -(.36 + Math.abs(t) * .6), a: Math.min(1, (1 - Math.abs(t)) * 3.2) * (G.season === 3 ? .2 : .3) };
}
function drawPlayer(list) {
  const fr = P.walk ? Math.floor(P.walk) % 4 : 0, img = FARMER[P.dir][fr], x = P.x - 9, y = P.y + 8 - img.height, now = performance.now();
  const dip = swing && swing.t > swing.dur * .5 ? 1 : 0;
  list.push({ y: P.y + 5, sh: [img, x, y + dip, P.y + 7], f: () => {
    shadow(P.x, P.y + 6, P.ride ? 20 : 10);
    let toolDraw = null;
    if (swing) {
      const p = swing.t / swing.dur, art = SPR.TOOLART[swing.tool], [dx, dy] = DIRS[P.dir], up = p < .5, ox = P.dir === 'left' ? -1 : 1;
      let tx, ty, rot;
      if (P.dir === 'down') { tx = up ? P.x + 6 : P.x + 2; ty = up ? P.y - 20 : P.y + 6; rot = up ? -1.2 : .6; }
      else if (P.dir === 'up') { tx = up ? P.x + 4 : P.x + 2; ty = P.y - 22; rot = up ? -.4 : -2.4; }
      else { tx = up ? P.x - ox * 6 : P.x + ox * 12; ty = up ? P.y - 20 : P.y; rot = (up ? -1.1 : .9) * ox; }
      if (swing.tool === 'regadera') { tx = P.x + dx * 11; ty = P.y + dy * 6 - 4; rot = up ? 0 : .5 * (dx || 1); }
      if (swing.tool === 'semillas' || swing.tool === 'mano') { tx = P.x + dx * 10; ty = P.y + dy * 6 - 4; rot = 0; }
      toolDraw = () => { ctx.save(); ctx.translate(Math.round(tx), Math.round(ty)); ctx.rotate(rot); if (P.dir === 'left') ctx.scale(-1, 1); ctx.drawImage(art, -Math.round(art.width / 2), -Math.round(art.height / 2)); ctx.restore(); };
      if (P.dir === 'up') toolDraw();
    }
    if (P.ride) { const hs = SPR.horse[P.dir === 'left' ? 'left' : P.dir === 'right' ? 'right' : (G.horse.face || 'right')][P.walk ? Math.floor(P.walk) % 2 : 0]; if (P.dir === 'left' || P.dir === 'right') G.horse.face = P.dir; dImg(hs, P.x - 13, P.y - 17); }
    dImg(img, x, y + dip - (P.ride ? 10 : 0));
    if (P.hold) { const ic = itemCanvas(P.hold); dImg(ic, P.x - (ic.width >> 1), y - ic.height + 3 - (P.ride ? 10 : 0)); }
    if (charge && charge.lvl > 1) { const r = 9 + charge.lvl * 2, a = (now / 90) % 6.283; ctx.fillStyle = ['', '', '#bfe6ff', '#ffe27a', '#ff9a4a'][charge.lvl]; for (let i = 0; i < 6; i++) { const aa = a + i * 1.047; ctx.fillRect(Math.round(P.x + Math.cos(aa) * r), Math.round(P.y - 6 + Math.sin(aa) * r * .5), 2, 2); } }
    // parpadeo
    if (P.dir !== 'up' && (now % 3700) < 130) { const bob = fr % 2, X = Math.round(x), Y = Math.round(y + dip - (P.ride ? 10 : 0)) + 8 + bob; ctx.fillStyle = LOOKS.farmer.skin; if (P.dir === 'down') { ctx.fillRect(X + 7, Y, 1, 2); ctx.fillRect(X + 11, Y, 1, 2); } else ctx.fillRect(X + (P.dir === 'right' ? 11 : 6), Y, 1, 2); }
    if (toolDraw && P.dir !== 'up') toolDraw();
    if (G.st < 25 && !indoor()) { const s = Math.floor(now / 300) % 3; ctx.fillStyle = '#8fd0f5'; ctx.fillRect(Math.round(P.x + 6), Math.round(P.y - 16 + s), 1, 2); }
  } });
}
const rc = document.createElement('canvas'), rcx = rc.getContext('2d');
function reflections(list, camX, camY, now) {
  if (!water || G.scene === 'mine') return;
  const vx0 = cam.x - 8, vy0 = cam.y - 8, vx1 = cam.x + cv.width / S + 8, vy1 = cam.y + cv.height / S + 8;
  if (water.x1 < vx0 || water.x0 > vx1 || water.y1 < vy0 || water.y0 > vy1) return;
  if (rc.width !== cv.width || rc.height !== cv.height) { rc.width = cv.width; rc.height = cv.height; }
  rcx.setTransform(1, 0, 0, 1, 0, 0); rcx.globalCompositeOperation = 'source-over'; rcx.clearRect(0, 0, rc.width, rc.height); rcx.imageSmoothingEnabled = false;
  let any = false; const tt = now / 1000;
  for (const o of list) {
    if (!o.sh) continue; const [img, ix0, iy0, b0] = o.sh, ix = Math.round(ix0), iy = Math.round(iy0), base = Math.round(b0), w = img.width;
    if (base < water.y0 - 4 || base > water.y1 || ix > water.x1 || ix + w < water.x0) continue;
    let near = false; for (const fx of [.25, .5, .75]) { for (const dy of [3, 9, 18]) if (mat(ix + w * fx, base + dy) === 4) { near = true; break; } if (near) break; }
    if (!near) continue; any = true;
    const rows = Math.min(img.height, base - iy + 1);
    for (let r = 0; r < rows; r++) {
      const yy = 2 * base - (iy + r) + 1, off = Math.round(Math.sin(tt * 2.1 + yy * .55) * (r % 3 === 0 ? 1 : .6));
      rcx.drawImage(img, 0, r, w, 1, (ix + off) * S - camX, yy * S - camY, w * S, S);
    }
  }
  if (!any) return;
  rcx.globalCompositeOperation = 'destination-in'; rcx.drawImage(water.c, water.x0 * S - camX, water.y0 * S - camY, water.w * S, water.h * S);
  rcx.globalCompositeOperation = 'source-atop'; rcx.fillStyle = G.season === 3 ? 'rgba(200,220,240,.5)' : 'rgba(30,80,150,.38)'; rcx.fillRect(0, 0, rc.width, rc.height);
  rcx.globalCompositeOperation = 'source-over';
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = G.season === 3 ? .22 : .42; ctx.drawImage(rc, 0, 0); ctx.globalAlpha = 1; ctx.setTransform(S, 0, 0, S, -camX, -camY);
}
function drawWater(now) {
  if (!water) return;
  const t = now / 1000, d = water.img.data, w = water.w, sky = hex(skyColor()), sunny = G.weather === 'sol';
  const SHL = [96, 196, 214], MID = [50, 138, 204], DEEP = [28, 86, 166];
  const vx0 = cam.x - 8, vy0 = cam.y - 8, vx1 = cam.x + cv.width / S + 8, vy1 = cam.y + cv.height / S + 8;
  if (water.x1 < vx0 || water.x0 > vx1 || water.y1 < vy0 || water.y0 > vy1) return;
  for (let n = 0; n < water.px.length; n += 3) {
    const i = water.px[n], j = water.px[n + 1], dd = water.px[n + 2], wx = water.x0 + i, wy = water.y0 + j;
    if (wx < vx0 || wx > vx1 || wy < vy0 || wy > vy1) continue;
    const k = Math.min(1, dd / 7); let c = k < .5 ? mixC(SHL, MID, k * 2) : mixC(MID, DEEP, (k - .5) * 2);
    if (G.season === 3) { c = mixC(c, [196, 222, 240], .62); if (dd < 1.7) c = [240, 246, 252]; else if (h3(wx >> 1, wy >> 1, 77) > .9 && h3(wx, wy, 78) > .4) c = [150, 186, 212]; else if (h3(wx, wy, 79) > .97) c = [255, 255, 255]; const q = (j * w + i) * 4; d[q] = c[0]; d[q + 1] = c[1]; d[q + 2] = c[2]; d[q + 3] = 255; continue; }
    if (dd < 1.7) { const pl = .5 + .5 * Math.sin(t * 2.2 + wx * .3 + wy * .2); c = pl > .55 ? [236, 248, 255] : mixC(c, [196, 234, 250], .65); }
    else {
      const wv = Math.sin(wx * .21 + wy * 1.3 + t * 1.8) * Math.sin(wx * .06 - t * .5 + wy * .27);
      if (wv > .78) c = mixC(c, [196, 238, 255], .75); else if (wv < -.82) c = mixC(c, [18, 66, 136], .45);
      if (sunny && h3(wx, wy, Math.floor(t * 3)) > .9965) c = [255, 255, 255];
    }
    if (G.map[Math.floor(wy / T)] && G.map[Math.floor(wy / T)][Math.floor(wx / T)] && G.map[Math.floor(wy / T)][Math.floor(wx / T)].hot) c = mixC(c, [150, 210, 205], .45);
    c = mixC(c, sky, .14);
    const q = (j * w + i) * 4; d[q] = c[0]; d[q + 1] = c[1]; d[q + 2] = c[2]; d[q + 3] = 255;
  }
  water.wctx.putImageData(water.img, 0, 0); ctx.drawImage(water.c, water.x0, water.y0);
  // ondas
  if (G.season < 3 && (G.weather === 'lluvia' && Math.random() < .5 || Math.random() < .008)) { const p = water.px, n = Math.floor(Math.random() * p.length / 3) * 3; if (p[n + 2] > 2.5) water.rip.push({ x: water.x0 + p[n], y: water.y0 + p[n + 1], r: 0 }); }
  ctx.fillStyle = 'rgba(220,244,255,.7)';
  for (const r of water.rip) { r.r += .12; const R = Math.round(r.r); for (let a = 0; a < 12; a++) { const xx = Math.round(r.x + Math.cos(a / 12 * 6.283) * R * 1.4), yy = Math.round(r.y + Math.sin(a / 12 * 6.283) * R * .8); if (matRaw(xx, yy) === 4) ctx.fillRect(xx, yy, 1, 1); } }
  water.rip = water.rip.filter(r => r.r < 5);
  // peces que saltan
  if (!water.jumps) water.jumps = [];
  const hr = G.min / 60;
  if (G.season < 3 && hr > 6 && hr < 19 && Math.random() < .004 && water.jumps.length < 2) { const p = water.px, n = Math.floor(Math.random() * p.length / 3) * 3; if (p[n + 2] > 5) water.jumps.push({ x: water.x0 + p[n], y: water.y0 + p[n + 1], t: 0, d: Math.random() < .5 ? -1 : 1 }); }
  for (const j of water.jumps) {
    j.t += 1 / 60; const k = j.t / .7;
    if (k < 1) { const fx = Math.round(j.x + j.d * k * 8), fy = Math.round(j.y - Math.sin(k * Math.PI) * 7); ctx.fillStyle = '#2a4a6a'; ctx.fillRect(fx - 1, fy, 3, 1); ctx.fillRect(fx - j.d * 2, fy - (k < .5 ? 1 : -1), 1, 1); ctx.fillStyle = '#cfe8f5'; ctx.fillRect(fx + j.d, fy, 1, 1); if (k < .12 || k > .88) { ctx.fillStyle = 'rgba(236,248,255,.9)'; ctx.fillRect(Math.round(j.x + j.d * (k > .5 ? 8 : 0)) - 1, Math.round(j.y) - 1, 1, 1); ctx.fillRect(Math.round(j.x + j.d * (k > .5 ? 8 : 0)) + 1, Math.round(j.y) - 2, 1, 1); } }
    if (!j.r1 && k > .05) { j.r1 = 1; water.rip.push({ x: j.x, y: j.y, r: 0 }); }
    if (!j.r2 && k > .95) { j.r2 = 1; water.rip.push({ x: j.x + j.d * 8, y: j.y, r: 0 }); }
  }
  water.jumps = water.jumps.filter(j => j.t < .8);
  if (G.season < 3) for (const p of water.pads) { const bob = Math.round(Math.sin(t * 1.4 + p.x) * .6); dImg(SPR.lily, water.x0 + p.x - 5, water.y0 + p.y - 3 + bob); if (p.f && G.season < 2) dImg(SPR.lilyF, water.x0 + p.x - 3, water.y0 + p.y - 5 + bob); }
}
function drawBlades(now, x0, y0, x1, y1) {
  const bl = SPR.blades[G.season]; if (!bl) return;
  const t = now / 1000, wn = wind(t);
  for (const b of bladeList) {
    if (b.x < x0 * T - 8 || b.x > x1 * T || b.y < y0 * T - 8 || b.y > y1 * T) continue;
    let sw = Math.round(Math.sin(t * 2.3 + b.x * .15 + b.y * .05) * wn * 1.1);
    if (!demo) { const dx = b.x + 3 - P.x, dy = b.y + 6 - P.y - 4; if (Math.abs(dx) < 7 && Math.abs(dy) < 6) sw = dx > 0 ? 2 : -2; }
    const s = bl[b.v]; ctx.drawImage(s.bot, b.x, b.y + 4); ctx.drawImage(s.top, b.x + sw, b.y);
  }
}
function render(dt) {
  useScene();
  const inside = G.scene === 'in', I2 = inside ? intr(G.inside) : null;
  const vw = cv.width / S, vh = cv.height / S, house = inHouse() || inside, mw = (inside ? I2.w : house ? HW : MWc) * T, mh = (inside ? I2.h : house ? HH : MHc) * T, now = performance.now(), t = now / 1000, mine = G.scene === 'mine';
  const mg = house || mine ? 0 : 14, mt = house || mine ? 0 : 30;
  if (demo) { cam.x = (mw - vw) / 2 + Math.sin(t * .08) * Math.max(0, (mw - vw) / 2); cam.y = Math.max(-mt, Math.min(mh - vh, 50 + Math.sin(t * .05) * 40)); }
  else { cam.x = mw + 2 * mg < vw ? (mw - vw) / 2 : Math.max(-mg, Math.min(mw - vw + mg, P.x - vw / 2)); cam.y = mh + mt + mg < vh ? (mh - vh) / 2 : Math.max(-mt, Math.min(mh - vh + mg, P.y - vh / 2)); }
  let shx = 0, shy = 0; if (shake > 0) { shx = (Math.random() - .5) * 2; shy = (Math.random() - .5) * 2; }
  const camX = Math.round((cam.x + shx) * S), camY = Math.round((cam.y + shy) * S);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = house || mine ? '#120c0a' : FORP[G.season][0]; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.setTransform(S, 0, 0, S, -camX, -camY);
  const list = [], wn = wind(t);
  if (inside) {
    ctx.drawImage(I2.c, 0, 0);
    if (!demo && !paused && !swing) target2(target());
    const oimg = I2.ownerId && SPR.npcs[I2.ownerId] && SPR.npcs[I2.ownerId].down[0], ox = I2.owner[0] * T + 8, oy = I2.owner[1] * T + 8;
    if (B.is(G.inside)) B.draw(list, dImg, shadow, now);
    if (oimg) list.push({ y: oy + 5, f: () => { shadow(ox, oy + 6, 10); dImg(oimg, ox - 9, oy + 8 - oimg.height + (Math.floor(now / 800) % 2)); } });
    drawPlayer(list);
    list.sort((a, b) => a.y - b.y); for (const o of list) o.f();
  } else if (house) {
    ctx.drawImage(houseC, 0, 0);
    const sky = skyColor(); for (const wx of [1, 6]) { ctx.fillStyle = sky; ctx.fillRect(wx * T + 3, 6, 4, 4); ctx.fillRect(wx * T + 9, 6, 4, 4); ctx.fillRect(wx * T + 3, 12, 4, 4); ctx.fillRect(wx * T + 9, 12, 4, 4); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(wx * T + 3, 6, 2, 1); ctx.fillRect(wx * T + 9, 6, 2, 1); }
    ctx.fillStyle = `hsl(${(now / 20) % 360},40%,${45 + Math.sin(now / 90) * 8}%)`; ctx.fillRect(7 * T + 2, 2 * T + 3, 9, 8); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(7 * T + 2, 2 * T + 3 + (Math.floor(now / 40) % 8), 9, 1);
    if (!demo && !paused && !swing) target2(target());
    for (const n of npcs) { if (!n.vis || n.scene !== 'house') continue; const img = SPR.npcs[n.d.id][n.dir][n.walk ? Math.floor(n.walk) % 4 : 0]; list.push({ y: n.y + 5, f: () => { shadow(n.x, n.y + 6, 10); dImg(img, n.x - 9, n.y + 8 - img.height); } }); }
    R.drawHouse(list, dImg, shadow, now, paused ? 0 : dt); P4.drawHouse(list, dImg, now);
    drawPlayer(list);
    list.sort((a, b) => a.y - b.y); for (const o of list) o.f();
  } else {
    if (groundSeason !== G.season) drawGround(); else if (repaintFarm && G.scene === 'farm') { for (const k of [...doneChunks]) if (+k.split(',')[0] * 8 < 26) doneChunks.delete(k); buildBlades(); repaintFarm = false; }
    const x0 = Math.max(-1, Math.floor(cam.x / T) - 2), y0 = Math.max(-1, Math.floor(cam.y / T) - 1), x1 = Math.min(MWc + 1, Math.ceil((cam.x + vw) / T) + 2), y1 = Math.min(MHc + 1, Math.ceil((cam.y + vh) / T) + 4);
    ensureChunks(x0, y0, x1, y1);
    ctx.drawImage(ground, 0, 0);
    drawWater(now);
    if (!mine && G.weather === 'lluvia') for (const p of puddles) { if (p.x < x0 * T || p.x > x1 * T || p.y < y0 * T || p.y > y1 * T) continue; ctx.fillStyle = 'rgba(60,92,138,.5)'; ctx.fillRect(p.x + 1, p.y, p.w - 2, 1); ctx.fillRect(p.x, p.y + 1, p.w, 2); ctx.fillRect(p.x + 1, p.y + 3, p.w - 2, 1); ctx.fillStyle = 'rgba(200,226,255,.55)'; ctx.fillRect(p.x + 2, p.y + 1, 2, 1); if (Math.random() < .05) splashes.push({ x: p.x + Math.random() * p.w, y: p.y + 2, t: 0, ring: 1 }); }
    drawBlades(now, x0, y0, x1, y1);
    if (!mine && (x0 < 0 || y0 < 0 || x1 > MWc || y1 > MHc)) { ctx.fillStyle = FORP[G.season][1]; ctx.fillRect(-T * 2, -T * 2, (MWc + 4) * T, T * 2); ctx.fillRect(-T * 2, 0, T * 2, MHc * T); ctx.fillRect(MWc * T, 0, T * 2, MHc * T); ctx.fillRect(-T * 2, MHc * T, (MWc + 4) * T, T * 2); }
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      if (y >= MHc && !mine) continue; // fuera del mapa por abajo: sin árboles que tapen la última fila
      const tl = (x < 0 || y < 0 || x >= MWc || y >= MHc) ? { k: mine ? 'cwall' : 'tree' } : M[y][x], px = x * T, py = y * T, by = py + T;
      switch (tl.k) {
        case 'tree': {
          const tr = SPR.trees2[G.season][(h3(x, y, 90) * 3) | 0], ox = Math.round((h3(x, y, 91) - .5) * 6), oy = Math.round((h3(x, y, 92) - .5) * 4) + (y === MHc - 1 ? 18 : 0);
          const dx = px + 8 - (tr.trunk.width >> 1) + ox, dy = py + 17 - tr.trunk.height + oy, base = dy + tr.trunk.height - 3;
          const sw = Math.round(Math.sin(t * 1.25 + x * .9 + y * 1.7) * wn * 1.1);
          list.push({ y: by + oy, sh: [tr.full, dx, dy, base], f: () => { shadow(px + 8 + ox, base, 14); dImg(tr.trunk, dx, dy); const hid = behind(dx - 2, dy, tr.canopy.width + 4, base - dy - 2, base); if (hid) ctx.globalAlpha = .42; dImg(tr.canopy, dx + sw, dy); ctx.globalAlpha = 1; } });
          break;
        }
        case 'rock': { const v = (h3(x, y, 93) * 3) | 0, img = tl.gem ? SPR.crystal[(x + y) % 2] : (G.season < 2 && !mine && h3(x, y, 94) > .6 ? SPR.moss : SPR.rocks2)[v]; list.push({ y: by - 2, sh: [img, px - 1, py + 2, py + 14], f: () => { shadow(px + 8, py + 14, 13); dImg(img, px - 1, py + 2); } }); break; }
        case 'weed': { const img = SPR.weeds2[G.season][(h3(x, y, 95) * 3) | 0]; list.push({ y: by - 2, sh: [img, px, py + 2, py + 15], f: () => dSkew(img, px, py + 2, py + 15, Math.sin(t * 2.4 + x + y) * .12 * wn + push(px + 8, py + 10)) }); break; }
        case 'bush': { const img = SPR.bush[G.season]; list.push({ y: by - 1, sh: [img, px - 1, py + 2, py + 15], f: () => { shadow(px + 8, py + 14, 14); dSkew(img, px - 1, py + 2, py + 15, Math.sin(t * 1.6 + x) * .05 * wn); } }); break; }
        case 'flower': if (G.season < 3) { const img = SPR.flowers[tl.v || 0]; list.push({ y: by - 4, f: () => dSkew(img, px + 2, py + 4, py + 14, Math.sin(t * 2.6 + x * 2) * .14 * wn + push(px + 8, py + 10)) }); } break;
        case 'fence': { const v = (tile(x, y - 1).k === 'fence' || tile(x, y + 1).k === 'fence') && tile(x - 1, y).k !== 'fence' && tile(x + 1, y).k !== 'fence';
          if (v) list.push({ y: by - 2, sh: [SPR.fenceV, px + 3, py - 2, py + 15], f: () => dImg(SPR.fenceV, px + 3, py - 2) }); else list.push({ y: by - 3, sh: [SPR.fence, px - 1, py + 1, py + 13], f: () => dImg(SPR.fence, px - 1, py + 1) }); break; }
        case 'trough': { const img = SPR.trough[G.trough === dayId() ? 1 : 0]; list.push({ y: by - 3, sh: [img, px - 1, py + 4, py + 14], f: () => { shadow(px + 8, py + 14, 14); dImg(img, px - 1, py + 4); } }); break; }
        case 'bridge': list.push({ y: py - 20, f: () => dImg(SPR.bridge, px, py) }); break;
        case 'palm': list.push({ y: by - 2, sh: [SPR.palm, px - 6, py - 26, py + 14], f: () => { shadow(px + 8, py + 14, 10); dSkew(SPR.palm, px - 6, py - 26, py + 14, Math.sin(t * 1.4 + x) * .04 * wn); } }); break;
        case 'forage': { const ic = itemCanvas(tl.id); list.push({ y: by - 4, f: () => { dImg(ic, px + 8 - (ic.width >> 1), py + 13 - ic.height + Math.round(Math.sin(t * 2 + x) * .6)); if (Math.floor(now / 500 + x * 7) % 6 === 0) { ctx.fillStyle = '#fff6a8'; ctx.fillRect(px + 12, py + 2, 1, 3); ctx.fillRect(px + 11, py + 3, 3, 1); } } }); break; }
        case 'ladder': list.push({ y: py - 20, f: () => dImg(SPR.ladder, px, py) }); break;
        case 'up': list.push({ y: py - 20, f: () => dImg(SPR.stairsUp, px, py) }); break;
        case 'branch': list.push({ y: by - 4, f: () => dImg(SPR.branch, px, py + 5) }); break;
        case 'stump': list.push({ y: by - 2, sh: [SPR.stump, px - 1, py + 2, py + 14], f: () => { shadow(px + 8, py + 14, 14); dImg(SPR.stump, px - 1, py + 2); } }); break;
        case 'incub': { const img = SPR.incub[G.incub ? 1 : 0]; list.push({ y: by - 2, sh: [img, px, py + 1, py + 15], f: () => { shadow(px + 8, py + 15, 12); dImg(img, px, py + 1); } }); break; }
        case 'water': if (tl.hot && Math.floor(now / 260 + x * 3) % 3 === 0) list.push({ y: by + 20, f: () => { ctx.globalAlpha = .7; dImg(SPR.steam, px + 4 + (x % 2) * 4, py - 6 - Math.floor(now / 200 % 6)); ctx.globalAlpha = 1; } }); break;
        case 'bench': list.push({ y: by - 3, sh: [SPR.bench, px - 2, py + 4, py + 14], f: () => dImg(SPR.bench, px - 2, py + 4) }); break;
        case 'lamp': list.push({ y: by - 2, sh: [SPR.lamp, px + 3, py - 12, py + 15], f: () => { shadow(px + 8, py + 14, 8); dImg(SPR.lamp, px + 3, py - 12); } }); break;
        case 'soil': if (tl.crop) {
          const st = cropStage(tl.crop), d = CROPS[tl.crop.type], img = SPR.crop(tl.crop.type, st, d, tl.crop.dead), tall = img.height > 20, X = px + (st ? -1 : 0), Y = py + (st ? -1 : 0) - (tall ? 8 : 0), base = py + 14;
          list.push({ y: by - 4, sh: st >= 2 ? [img, X, Y, base] : null, f: () => {
            dSkew(img, X, Y, base, st ? Math.sin(t * 2.2 + x * .7 + y * .4) * .07 * wn + push(px + 8, py + 10) : 0);
            if (st === 4 && !tl.crop.dead && Math.floor(now / 400 + x * 7 + y * 3) % 7 === 0) { ctx.fillStyle = '#fff6a8'; ctx.fillRect(px + 12, py + 1, 1, 3); ctx.fillRect(px + 11, py + 2, 3, 1); }
          } });
        } break;
      }
    }
    if (G.scene === 'farm') {
    const hs = houseSprite();
    list.push({ y: 4 * T, sh: [hs, 2 * T - 5, -3, 4 * T - 1], f: () => dImg(hs, 2 * T - 5, -3) });
    list.push({ y: 4 * T - 2, sh: [SPR.bin, 8 * T - 1, 3 * T, 4 * T - 1], f: () => { shadow(8 * T + 8, 4 * T - 1, 16); dImg(SPR.bin, 8 * T - 1, 3 * T); } });
    const st2 = stallS(); list.push({ y: 3 * T - 6, sh: [st2.back, 11 * T - 4, T - 13, 3 * T + 1], f: () => { dImg(st2.back, 11 * T - 4, T - 13); if (G.min < 17 * 60 || demo) dImg(ROSA.down[0], 12 * T - 1, T - 3 + (Math.floor(now / 700) % 2)); } });
    list.push({ y: 3 * T, f: () => dImg(st2.front, 11 * T - 4, 2 * T + 1) });
    for (const b of BLDS) if (b.spr && !b.d && b.x * T < cam.x + vw + 64 && (b.x + b.w) * T > cam.x - 64) { const img = b.spr === 'gallinero' ? B.coopSprite(G.season) : SPR.building(b.spr, G.season), bx = b.x * T + Math.round((b.w * T - img.width) / 2), by2 = (b.y + b.h) * T - img.height + 2; list.push({ y: (b.y + b.h) * T, sh: [img, bx, by2, (b.y + b.h) * T - 1], f: () => dImg(img, bx, by2) }); }
    { const si = SPR.siloS(G.season); list.push({ y: 10 * T, sh: [si, 24 * T - 3, 10 * T - si.height + 1, 10 * T - 1], f: () => dImg(si, 24 * T - 3, 10 * T - si.height + 1) }); }
    for (const g of G.ground) { const ic = itemCanvas(g.id); list.push({ y: g.y * T + 12, f: () => { shadow(g.x * T + 8, g.y * T + 13, 8); dImg(ic, g.x * T + 8 - (ic.width >> 1), g.y * T + 12 - ic.height); } }); }
    if (G.dog && !demo) { const d = G.dog, img = d.run ? SPR.dog[d.face || 'right'][Math.floor(d.walk) % 2] : (d.idle || 0) < .8 ? SPR.dog[d.face || 'right'][0] : (d.face === 'left' ? SPR.dog.sitL : SPR.dog.sit); list.push({ y: d.y + 4, sh: [img, d.x - 7, d.y - img.height + 5, d.y + 5], f: () => { shadow(d.x, d.y + 5, 10); dImg(img, d.x - 7, d.y - img.height + 5); } }); }
    if (G.horse && !P.ride && !demo) { const h = G.horse, img = SPR.horse[h.face || 'right'][0]; list.push({ y: h.y + 5, sh: [img, h.x - 13, h.y - 17, h.y + 6], f: () => { shadow(h.x, h.y + 6, 20); dImg(img, h.x - 13, h.y - 17); } }); }
    if (cam.x + vw > 40 * T && cam.x < 48 * T) list.push({ y: 10 * T, sh: [SPR.statue, 44 * T - 8, 9 * T - 14, 10 * T], f: () => dImg(SPR.statue, 44 * T - 8, 9 * T - 14) });
    if (false) for (const n of npcs) { if (n.x < cam.x - 20 || n.x > cam.x + vw + 20) continue; const img = SPR.npcs[n.d.id][n.dir][n.walk ? Math.floor(n.walk) % 4 : 0]; list.push({ y: n.y + 5, sh: [img, n.x - 9, n.y + 8 - img.height, n.y + 7], f: () => { shadow(n.x, n.y + 6, 10); dImg(img, n.x - 9, n.y + 8 - img.height); } }); }
    if (B.out()) for (const a of G.animals) { const set = SPR.animals[a.type === 'oveja' && a.wool < 2 ? 'ovejaP' : a.type][a.face || 'right'], img = set[Math.floor(a.walk || 0) % 2]; list.push({ y: a.y + 5, sh: [img, a.x - (img.width >> 1), a.y - img.height + 6, a.y + 6], f: () => { shadow(a.x, a.y + 6, img.width - 4); dImg(img, a.x - (img.width >> 1), a.y - img.height + 6); if ((a.type === 'vaca' && a.milk) || (a.type === 'oveja' && a.wool >= 3)) { if (Math.floor(now / 500) % 2) { ctx.fillStyle = '#fff6a8'; ctx.fillRect(Math.round(a.x) + 4, Math.round(a.y) - img.height + 2, 1, 3); ctx.fillRect(Math.round(a.x) + 3, Math.round(a.y) - img.height + 3, 3, 1); } } } }); }
    }
    for (const b of BLDS) if (b.d && (b.scene || 'farm') === G.scene && b.x * T < cam.x + vw + 64 && (b.x + b.w) * T > cam.x - 64) { const img = SPR.district(b.spr, G.season), bx = b.x * T + Math.round((b.w * T - img.width) / 2), by2 = (b.y + b.h) * T - img.height + 2; list.push({ y: (b.y + b.h) * T, sh: [img, bx, by2, (b.y + b.h) * T - 1], f: () => dImg(img, bx, by2) }); }
    for (const n of npcs) { if (!n.vis || n.scene !== G.scene || n.x < cam.x - 20 || n.x > cam.x + vw + 20) continue; const img = SPR.npcs[n.d.id][n.dir][n.walk ? Math.floor(n.walk) % 4 : 0]; list.push({ y: n.y + 5, sh: [img, n.x - 9, n.y + 8 - img.height, n.y + 7], f: () => { shadow(n.x, n.y + 6, 10); dImg(img, n.x - 9, n.y + 8 - img.height); } }); }
    if (!demo && !paused && !swing) target2(target());
    if (!demo) drawPlayer(list);
    P4.drawScene(G.scene, list, dImg, shadow, now, paused ? 0 : dt);
    reflections(list, camX, camY, now);
    // sombras proyectadas por el sol
    const sn = sun();
    if (sn) {
      if (sc.width !== cv.width || sc.height !== cv.height) { sc.width = cv.width; sc.height = cv.height; }
      sx2.setTransform(1, 0, 0, 1, 0, 0); sx2.clearRect(0, 0, sc.width, sc.height); sx2.imageSmoothingEnabled = false;
      for (const o of list) if (o.sh) { const [img, ix, iy, base] = o.sh; sx2.setTransform(S, 0, S * sn.kx, S * sn.sy, Math.round(ix) * S - camX, Math.round(base) * S - camY); sx2.drawImage(SPR.sil(img), 0, Math.round(iy) - Math.round(base)); }
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = sn.a; ctx.drawImage(sc, 0, 0); ctx.globalAlpha = 1; ctx.setTransform(S, 0, 0, S, -camX, -camY);
    }
    list.sort((a, b) => a.y - b.y); for (const o of list) o.f();
    if (fishing) { const bx = fishing.x * T + 8, byy = fishing.y * T + 8 + (fishing.state === 'bite' ? 2 : Math.round(Math.sin(now / 300))); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(P.x + DIRS[P.dir][0] * 10, P.y - 14); ctx.quadraticCurveTo((P.x + bx) / 2, Math.min(P.y, byy) - 14, bx, byy); ctx.stroke(); dImg(SPR.bobber, bx - 2, byy - 3); if (fishing.state === 'bite') { ctx.fillStyle = '#fff4d8'; ctx.fillRect(Math.round(P.x) - 3, Math.round(P.y) - 34, 7, 10); ctx.fillStyle = '#e8414a'; ctx.fillRect(Math.round(P.x), Math.round(P.y) - 32, 1, 4); ctx.fillRect(Math.round(P.x), Math.round(P.y) - 27, 1, 1); } }
    const fd = G.scene === 'farm' && festToday(); if (fd && cam.x + vw > 37 * T) { const cols = ['#e8414a', '#ffd25a', '#4f93d6', '#4caf3c', '#ff8ab8']; for (const yy of [5 * T + 2, 12 * T + 2]) { ctx.strokeStyle = '#5a3418'; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(38 * T + 8, yy - 10); ctx.quadraticCurveTo(44 * T, yy - 2, 49 * T + 8, yy - 10); ctx.stroke(); for (let i = 1; i < 18; i++) { const tt = i / 18, fx = 38 * T + 8 + tt * (11 * T), fy = yy - 10 + Math.sin(tt * Math.PI) * 6; ctx.fillStyle = cols[i % 5]; ctx.beginPath(); ctx.moveTo(fx - 2, fy); ctx.lineTo(fx + 2, fy); ctx.lineTo(fx, fy + 4); ctx.fill(); } } }
    if (G.scene === 'farm') {
      smokeT -= dt; if (smokeT <= 0) { smokeT = .45; for (const [cx, cy] of [[94, -3], [499, 3]]) smoke.push({ x: cx + Math.random() * 3, y: cy, t: 0 }); }
      for (const sm of smoke) { sm.t += dt; sm.y -= 9 * dt; sm.x += (4 + wn * 6) * dt; const a = Math.max(0, .45 - sm.t * .12), r = 1 + Math.floor(sm.t * 1.4); ctx.fillStyle = `rgba(220,220,225,${a})`; ctx.fillRect(Math.round(sm.x - r), Math.round(sm.y - r), r * 2, r * 2); }
      smoke = smoke.filter(sm => sm.t < 3.6);
    }
    // nubes, mariposas, salpicaduras
    if (!mine && G.weather === 'sol' && G.min < 18 * 60) for (const c of clouds) { const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r); g.addColorStop(0, 'rgba(20,24,48,.13)'); g.addColorStop(1, 'rgba(20,24,48,0)'); ctx.fillStyle = g; ctx.fillRect(c.x - c.r, c.y - c.r, c.r * 2, c.r * 2); }
    if (!mine && G.season < 2 && G.weather === 'sol' && G.min < 18 * 60) for (const b of bugs.slice(0, 6)) { const w = Math.floor(now / 120 + b.p) % 2, X = Math.round(b.x), Y = Math.round(b.y); ctx.fillStyle = 'rgba(26,20,48,.2)'; ctx.fillRect(X - 1, Y + 8, 3, 1); ctx.fillStyle = b.c; ctx.fillRect(X - (w ? 2 : 1), Y, w ? 2 : 1, 2); ctx.fillRect(X + 1, Y, w ? 2 : 1, 2); ctx.fillStyle = DARK; ctx.fillRect(X, Y, 1, 2); }
    if (!mine && G.weather === 'lluvia') { for (let i = 0; i < 4; i++) splashes.push({ x: cam.x + Math.random() * vw, y: cam.y + Math.random() * vh, t: 0 }); }
    for (const s of splashes) { s.t += dt; const X = Math.round(s.x), Y = Math.round(s.y); ctx.fillStyle = 'rgba(214,234,255,.85)'; if (s.ring) { const r = Math.round(s.t * 14); ctx.fillRect(X - r, Y, 1, 1); ctx.fillRect(X + r, Y, 1, 1); ctx.fillRect(X, Y - (r >> 1), 1, 1); } else if (s.t < .06) ctx.fillRect(X, Y, 1, 1); else if (s.t < .12) { ctx.fillRect(X - 1, Y - 1, 1, 1); ctx.fillRect(X + 1, Y - 1, 1, 1); ctx.fillRect(X, Y, 1, 1); } else { ctx.fillRect(X - 2, Y - 1, 1, 1); ctx.fillRect(X + 2, Y - 1, 1, 1); } }
    splashes = splashes.filter(s => s.t < (s.ring ? .3 : .18));
  }
  for (const p of parts) { ctx.globalAlpha = Math.min(1, (p.max - p.life) * 4); ctx.fillStyle = p.col; ctx.fillRect(Math.round(p.x), Math.round(p.y), p.sz, p.sz); }
  ctx.globalAlpha = 1;
  lighting(house, now);
  if (!house) drawFireworks();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.textAlign = 'center'; ctx.font = `600 ${Math.round(S * 6.5)}px "Pixelify Sans",system-ui,sans-serif`; ctx.lineJoin = 'round';
  for (const f of floats) { const a = Math.min(1, (1.4 - f.t) * 3), X = (f.x - cam.x) * S, Y = (f.y - cam.y - f.t * 14) * S; ctx.globalAlpha = a; ctx.lineWidth = S * 1.6; ctx.strokeStyle = DARK; ctx.strokeText(f.text, X, Y); ctx.fillStyle = f.col; ctx.fillText(f.text, X, Y); }
  ctx.globalAlpha = 1;
}
let smoke = [], smokeT = 0;
let houseCache = {}, shopB = null, shopF = null, lamps = null, lampsMap = null;
function lampList() { if (lampsMap !== M) { lampsMap = M; lamps = []; for (let y = 0; y < MHc; y++) for (let x = 0; x < MWc; x++) if (M[y][x].k === 'lamp') lamps.push([x, y]); } return lamps; }
function houseSprite() { return houseCache[G.season] || (houseCache[G.season] = farmhouse(G.season)); }
const stallCache = {};
function stallS() { return stallCache[G.season] || (stallCache[G.season] = stall(G.season)); }
function target2(t) { const k = tile(t.x, t.y).k; if (k === 'tree' || k === 'X') return; const a = .55 + Math.sin(performance.now() / 160) * .3; ctx.strokeStyle = `rgba(255,246,168,${a})`; ctx.lineWidth = 1; ctx.strokeRect(t.x * T + .5, t.y * T + .5, T - 1, T - 1); ctx.fillStyle = `rgba(255,246,168,${a * .15})`; ctx.fillRect(t.x * T + 1, t.y * T + 1, T - 2, T - 2); }
function skyColor() { const m = G.min; if (G.weather !== 'sol') return '#9aa8b8'; if (m < 7 * 60) return '#f4b8a0'; if (m < 16 * 60) return '#9fd8f2'; if (m < 18 * 60) return '#f2a060'; if (m < 19.5 * 60) return '#6a5a9a'; return '#1e2448'; }
const AMB = [[0, '#323c7a'], [5.6, '#323c7a'], [6.2, '#7a6aa0'], [7, '#f0c4b4'], [8.4, '#ffffff'], [15.6, '#ffffff'], [17, '#ffe2b4'], [18.1, '#f0a07e'], [19.1, '#8a6ca4'], [20.2, '#3a4484'], [26, '#323c7a']];
function ambient() {
  const h = G.min / 60; let a = AMB[0], b = AMB[AMB.length - 1];
  for (let i = 0; i < AMB.length - 1; i++) if (h >= AMB[i][0] && h < AMB[i + 1][0]) { a = AMB[i]; b = AMB[i + 1]; break; }
  let c = mixC(hex(a[1]), hex(b[1]), (h - a[0]) / ((b[0] - a[0]) || 1));
  if (G.weather === 'lluvia') c = mixC(c, [128, 140, 162], .5); else if (G.weather === 'nieve') c = mixC(c, [205, 214, 236], .3);
  if (indoor()) c = mixC(c, [210, 170, 130], .45);
  if (G.scene === 'mine') c = [72, 62, 92];
  return c;
}
function lighting(house, now) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const W = cv.width, H = cv.height, amb = ambient(), lum = (amb[0] + amb[1] + amb[2]) / 765, dark = Math.max(0, 1 - lum * 1.15), h = G.min / 60;
  const lights = [];
  if (G.scene === 'in') { for (const l of intr(G.inside).lights) lights.push(l); lights.push([P.x, P.y, 30, .6]); }
  else if (house) { lights.push([5 * T + 8, 4 * T - 2, 80, 1], [7 * T + 7, 2 * T + 6, 30, .6]); }
  else {
    if (G.scene === 'farm') lights.push([44, 44, 30, .9], [100, 44, 30, .9], [4 * T + 8, 52, 20, .6], [29.5 * T + 8, 3 * T + 4, 34, .8]);
    if (G.scene === 'mine') { for (let y = 0; y < MHc; y++) for (let x = 0; x < MWc; x++) if (M[y][x].gem) lights.push([x * T + 8, y * T + 8, 22, .7]); }
    for (const [lx2, ly2] of lampList()) lights.push([lx2 * T + 8, ly2 * T - 6, 64, 1]);
    if (!demo) lights.push([P.x, P.y - 4, G.scene === 'mine' ? 70 : 38, G.scene === 'mine' ? 1 : .55]);
  }
  if (lum < .985) {
    if (lc.width !== W || lc.height !== H) { lc.width = W; lc.height = H; }
    lx.globalCompositeOperation = 'source-over'; lx.fillStyle = `rgb(${amb.map(Math.round).join(',')})`; lx.fillRect(0, 0, W, H);
    if (dark > .05) {
      lx.globalCompositeOperation = 'lighter';
      for (const [wx, wy, r, k] of lights) { const X = (wx - cam.x) * S, Y = (wy - cam.y) * S, R = r * S * (1 + Math.sin(now / 280 + wx) * .025); const g = lx.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, `rgba(255,214,150,${dark * k})`); g.addColorStop(.45, `rgba(255,170,90,${dark * k * .55})`); g.addColorStop(1, 'rgba(255,150,70,0)'); lx.fillStyle = g; lx.fillRect(X - R, Y - R, R * 2, R * 2); }
    }
    ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(lc, 0, 0);
  }
  // ventanas encendidas y resplandor
  if (dark > .15) {
    ctx.globalCompositeOperation = 'source-over';
    if (!house && G.scene === 'farm') { ctx.fillStyle = `rgba(255,214,120,${Math.min(1, dark * 1.4)})`; for (const wx of [38, 94]) { ctx.fillRect((wx - cam.x) * S, (38 - cam.y) * S, 5 * S, 5 * S); ctx.fillRect((wx + 7 - cam.x) * S, (38 - cam.y) * S, 5 * S, 5 * S); ctx.fillRect((wx - cam.x) * S, (44 - cam.y) * S, 5 * S, 5 * S); ctx.fillRect((wx + 7 - cam.x) * S, (44 - cam.y) * S, 5 * S, 5 * S); }
      ctx.fillStyle = `rgba(255,240,180,${Math.min(1, dark * 1.6)})`; for (const [x, y] of lampList()) ctx.fillRect((x * T + 5 - cam.x) * S, (y * T - 9 - cam.y) * S, 6 * S, 5 * S); }
    ctx.globalCompositeOperation = 'screen';
    for (const [wx, wy, r, k] of lights) { const X = (wx - cam.x) * S, Y = (wy - cam.y) * S, R = r * S * .45; const g = ctx.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, `rgba(255,190,100,${dark * k * .4})`); g.addColorStop(1, 'rgba(255,190,100,0)'); ctx.fillStyle = g; ctx.fillRect(X - R, Y - R, R * 2, R * 2); }
  }
  // luz de ventanas sobre el suelo del interior
  if (house && G.weather === 'sol' && h > 6.5 && h < 18.5) {
    ctx.globalCompositeOperation = 'screen'; const sk = (h - 12.5) / 6 * -10, a = Math.min(1, (1 - Math.abs(h - 12.5) / 6) * 2.5) * .2;
    for (const wx of [1, 6]) { const X0 = (wx * T + 3 - cam.x) * S, Y0 = (2 * T - cam.y) * S, Y1 = (3 * T + 8 - cam.y) * S; ctx.fillStyle = `rgba(255,236,190,${a})`; ctx.beginPath(); ctx.moveTo(X0, Y0); ctx.lineTo(X0 + 10 * S, Y0); ctx.lineTo(X0 + (10 + sk) * S, Y1); ctx.lineTo(X0 + sk * S, Y1); ctx.fill(); }
  }
  // rayos de sol
  if (!house && G.weather === 'sol' && ((h > 6.4 && h < 9.5) || (h > 15.5 && h < 18.4))) {
    ctx.globalCompositeOperation = 'screen'; const morning = h < 12, k = morning ? Math.min(1, (h - 6.4) * 2) * Math.min(1, (9.5 - h)) : Math.min(1, (h - 15.5)) * Math.min(1, (18.4 - h) * 1.5);
    const col = morning ? '255,226,190' : '255,190,120', dir = morning ? 1 : -1, tt = now / 1000;
    for (let i = 0; i < 4; i++) { const x = ((i * .3 + tt * .006) % 1.3 - .15) * W, wdt = W * (.06 + i % 2 * .05); ctx.fillStyle = `rgba(${col},${.07 * k * (.6 + .4 * Math.sin(tt * .5 + i))})`; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + wdt, 0); ctx.lineTo(x + wdt + dir * H * .5, H); ctx.lineTo(x + dir * H * .5, H); ctx.fill(); }
  }
  // luciérnagas
  ctx.globalCompositeOperation = 'lighter';
  if (!house && G.season < 2 && dark > .35 && G.weather === 'sol') for (const b of bugs) { const a = (Math.sin(now / 400 + b.p * 3) + 1) / 2, X = (b.x - cam.x) * S, Y = (b.y - cam.y) * S, g = ctx.createRadialGradient(X, Y, 0, X, Y, S * 5); g.addColorStop(0, `rgba(220,255,120,${a})`); g.addColorStop(.3, `rgba(180,255,90,${a * .4})`); g.addColorStop(1, 'rgba(180,255,90,0)'); ctx.fillStyle = g; ctx.fillRect(X - S * 5, Y - S * 5, S * 10, S * 10); }
  // viñeta
  ctx.globalCompositeOperation = 'source-over';
  const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.hypot(W, H) * .6); vg.addColorStop(0, 'rgba(12,8,24,0)'); vg.addColorStop(1, `rgba(12,8,24,${.3 + dark * .25})`); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}
function weather(dt) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const W = cv.width, H = cv.height, house = indoor() || G.scene === 'mine';
  if (!house && G.weather !== 'sol') {
    const rain = G.weather === 'lluvia';
    if (precip.length < 140) for (let i = 0; i < 140; i++) precip.push({ x: Math.random(), y: Math.random(), z: i % 3, v: .7 + Math.random() * .5 });
    for (const p of precip) {
      p.y += (rain ? 1.3 + p.z * .35 : .08 + p.z * .07) * p.v * dt; p.x += rain ? .22 * dt : (Math.sin(p.y * 12 + p.v * 9) * .02 + .01) * dt * (1 + p.z);
      if (p.y > 1) { p.y = 0; p.x = Math.random(); } if (p.x > 1) p.x = 0;
      if (rain) { ctx.strokeStyle = `rgba(200,222,255,${.25 + p.z * .2})`; ctx.lineWidth = Math.max(1, S * (.3 + p.z * .2)); ctx.beginPath(); ctx.moveTo(p.x * W, p.y * H); ctx.lineTo(p.x * W - S * 1.2, p.y * H - S * (4 + p.z * 2)); ctx.stroke(); }
      else { const sz = S * (.6 + p.z * .55); ctx.fillStyle = `rgba(255,255,255,${.6 + p.z * .2})`; ctx.fillRect(p.x * W, p.y * H, sz, sz); }
    }
  }
  if (!house && (G.season === 2 || G.season === 0) && G.weather === 'sol') {
    if (!leaves.length) for (let i = 0; i < 12; i++) leaves.push({ x: Math.random(), y: Math.random(), p: Math.random() * 6 });
    for (const l of leaves) { l.p += dt; l.y += .04 * dt; l.x += (Math.sin(l.p * 1.5) * .03 + .01) * dt; if (l.y > 1) { l.y = 0; l.x = Math.random(); } if (l.x > 1) l.x = 0; ctx.fillStyle = G.season === 2 ? (l.p % 2 > 1 ? '#e8892e' : '#c8501e') : '#ffc0d8'; const f = Math.sin(l.p * 4) > 0; ctx.fillRect(l.x * W, l.y * H, S * (f ? 2 : 1), S); }
  }
}

/* ---------- HUD ---------- */
let lastW = '', lastS = -1, lastDial = -1;
function hud() {
  if (!G) return;
  $('date').textContent = `${SEASONS[G.season]} ${G.day} · ${WEEK[(G.day - 1) % 7]}`;
  $('clock').textContent = fmtTime(G.min); $('money').textContent = G.money.toLocaleString('es-CO') + ' G';
  const bar = $('stbar'); bar.style.width = (G.st / maxSt() * 100) + '%'; bar.classList.toggle('low', G.st < 25); $('fatbar').style.width = (G.fat || 0) + '%'; const lab = $('stline').querySelector('span'); lab.textContent = G.fat >= 50 ? 'Cansado' : 'Energía'; lab.classList.toggle('tired', G.fat >= 50); checkAch();
  const wk = P4.weatherIcon() || G.weather; if (lastW !== wk) { lastW = wk; $('wicon').src = ICON[wk]; }
  const dk = Math.floor(G.min / 10); if (dk !== lastDial) { lastDial = dk; $('dial').src = SPR.url(dayDial(G.min), 3); }
  if (lastS !== G.season) { lastS = G.season; $('sicon').src = ICON['s' + G.season]; }
  const t = TOOLS[G.tool]; $('ticon').src = ICON[t.id === 'semillas' && G.seeds[G.sel] ? G.sel : t.id]; $('tname').textContent = P4.toolName(t.id, t.n);
  $('toolsub').textContent = t.id === 'regadera' ? `Agua ${G.water}/${CAP[G.lvl.regadera]}` : t.id === 'semillas' ? (G.seeds[G.sel] ? `${CROPS[G.sel].n} ×${G.seeds[G.sel]}` : 'Sin semillas') : t.d;
  questCard();
}

/* ---------- bucle ---------- */
let last = performance.now(), hudT = 0;
function loop(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  pollPad(dt);
  if (G) {
    useScene();
    if (demo) { G.min = 360 + Math.floor((now / 1000 * 14) % (16 * 60) / 5) * 5; }
    else if (!paused) update(dt);
    updateWorld(dt); render(dt); weather(dt);
    hudT -= dt; if (hudT <= 0) { hud(); hudT = .2; }
  }
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) $('toast').classList.remove('on'); }
  requestAnimationFrame(loop);
}
function layout() {
  const touch = matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0, desk = !touch || (innerWidth >= 1000 && matchMedia('(hover:hover)').matches), land = !desk && innerWidth > innerHeight;
  document.body.classList.toggle('desk', desk); document.body.classList.toggle('land', land); document.body.classList.toggle('wide', desk || land);
}
function resize() {
  layout();
  const r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 3); cv.width = Math.max(1, Math.round(r.width * dpr)); cv.height = Math.max(1, Math.round(r.height * dpr));
  const wide = document.body.classList.contains('wide'), tiles = wide ? (document.body.classList.contains('desk') ? 24 : 18) : 11.5;
  S = Math.max(2, Math.round(cv.width / (T * tiles))); S = Math.max(2, Math.min(S, Math.floor(cv.height / (T * 8.5)))); ctx.imageSmoothingEnabled = false;
}
addEventListener('resize', layout);
function fullscreen() {
  if (PLATFORM.fullscreen()) return;
  try { if (document.fullscreenElement) document.exitFullscreen(); else (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen).call(document.documentElement).catch(() => toast('Este navegador no permite pantalla completa aquí. Abre el juego en su propia pestaña.')); }
  catch (e) { toast('Este navegador no permite pantalla completa aquí.'); }
}
/* ---------- mando ---------- */
let padPrev = {}, padNav = 0, padOn = false;
addEventListener('gamepadconnected', e => { padOn = true; toast('Mando conectado: A usar · X herramienta · Y bolsa · B volver'); });
function focusables() { const root = $('title').classList.contains('on') ? $('title') : $('dlg').classList.contains('on') ? $('dlgp') : null; return root ? [...root.querySelectorAll('button:not([disabled]),input')] : []; }
function pollPad(dt) {
  const gps = navigator.getGamepads ? navigator.getGamepads() : []; let g = null; for (const p of gps) if (p && p.connected) { g = p; break; }
  if (!g) return;
  const B = i => !!(g.buttons[i] && g.buttons[i].pressed), ax = g.axes[0] || 0, ay = g.axes[1] || 0;
  const now = { up: B(12) || ay < -.5, down: B(13) || ay > .5, left: B(14) || ax < -.5, right: B(15) || ax > .5, a: B(0), b: B(1), x: B(2), y: B(3), lb: B(4) || B(6), rb: B(5) || B(7), start: B(9), back: B(8) };
  const hit = k => now[k] && !padPrev[k];
  if (now.up || now.down || now.left || now.right || now.a || now.start) AUD.init();
  const list = focusables();
  if (list.length) {
    held = {}; padNav -= dt;
    let i = list.indexOf(document.activeElement);
    const dir = now.up || now.left ? -1 : now.down || now.right ? 1 : 0, el = document.activeElement;
    if (dir && el && el.type === 'range' && (now.left || now.right) && padNav <= 0) { el.value = +el.value + (now.right ? .05 : -.05); el.dispatchEvent(new Event('input')); padNav = .12; }
    else if (dir && padNav <= 0) { i = i < 0 ? 0 : (i + dir + list.length) % list.length; list[i].focus(); list[i].scrollIntoView({ block: 'nearest' }); padNav = .18; AUD.sfx('blip'); }
    if (!dir) padNav = 0;
    if (hit('a')) { const t = document.activeElement && list.includes(document.activeElement) ? document.activeElement : list[0]; if (t && t.click) t.click(); }
    if (hit('b') && $('dlg').classList.contains('on')) { const b = $('dlgp').querySelector('.btns .b'); b && b.click(); }
  } else if (!paused && !demo) {
    held = { up: now.up, down: now.down, left: now.left, right: now.right };
    if (hit('a')) act(); if (!now.a && padPrev.a) releaseCharge(); if (hit('x') || hit('rb') || hit('b')) cycleTool(); if (hit('lb')) prevTool(); if (hit('y') || hit('start')) bag();
  }
  padPrev = now;
}

/* ---------- controles ---------- */
function clearPad() { document.querySelectorAll('.d.on').forEach(o => o.classList.remove('on')); }
document.querySelectorAll('.d').forEach(b => {
  const d = b.dataset.d;
  b.addEventListener('pointerdown', e => { e.preventDefault(); AUD.init(); held = {}; held[d] = 1; clearPad(); b.classList.add('on'); try { b.releasePointerCapture(e.pointerId); } catch (_) { } });
  const off = e => { e.preventDefault(); held[d] = 0; b.classList.remove('on'); };
  b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('pointerleave', off);
});
$('dpad').addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !e.buttons) return; const el = document.elementFromPoint(e.clientX, e.clientY), b = el && el.closest('.d'); if (b && !held[b.dataset.d]) { held = {}; held[b.dataset.d] = 1; clearPad(); b.classList.add('on'); } });
function press(id, f, up) { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); AUD.init(); b.classList.add('on'); f(); }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => b.addEventListener(t, () => { b.classList.remove('on'); up && up(); })); }
press('bA', act, releaseCharge);
$('quest').addEventListener('pointerdown', e => { e.preventDefault(); qShow = qShow > 0 ? 0 : 6; questCard(); }); press('bB', cycleTool);
$('bag').onclick = () => { AUD.init(); if (!paused && !demo) bag(); };
const KEYS = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };
addEventListener('keydown', e => {
  AUD.init();
  const open = $('dlg').classList.contains('on') || $('title').classList.contains('on');
  if (KEYS[e.code]) { if (!open) { held[KEYS[e.code]] = 1; e.preventDefault(); } }
  else if (!e.repeat && (e.code === 'KeyZ' || e.code === 'Space' || e.code === 'Enter')) { if (!open) { act(); e.preventDefault(); } }
  else if (e.code === 'KeyX' || e.code === 'KeyE') cycleTool();
  else if (e.code === 'KeyQ') prevTool();
  else if (e.code === 'KeyF') fullscreen();
  else if (e.code === 'KeyC' || e.code === 'Escape') { if ($('dlg').classList.contains('on')) { const b = $('dlgp').querySelector('.btns .b'); b && b.click(); } else if (!paused && !demo) bag(); }
});
addEventListener('keyup', e => { if (KEYS[e.code]) held[KEYS[e.code]] = 0; if (e.code === 'KeyZ' || e.code === 'Space' || e.code === 'Enter') releaseCharge(); });
addEventListener('blur', () => { held = {}; clearPad(); });
new ResizeObserver(resize).observe(cv);

/* ---------- título ---------- */
function title() {
  demo = true; newGame(true); paused = true; $('dlg').classList.remove('on');
  const saved = hasSave(), t = $('title');
  t.querySelector('.tb').innerHTML = `${saved ? '<button class="b pri" id="tC">Continuar</button>' : ''}<button class="b${saved ? '' : ' pri'}" id="tN">Nueva partida</button><button class="b" id="tH">Cómo jugar</button><button class="b" id="tO">Opciones</button>`;
  t.classList.add('on'); document.body.classList.add('ontitle');
  const start = () => { t.classList.remove('on'); document.body.classList.remove('ontitle'); demo = false; invalidateGround(); bugs = []; clouds = []; precip = []; leaves = []; };
  if (saved) $('tC').onclick = () => { AUD.init(); AUD.sfx('menu'); fade('', () => { start(); load(); close(); toast(`${SEASONS[G.season]} ${G.day}. ¡Bienvenido de vuelta!`); }); };
  $('tN').onclick = () => {
    AUD.init(); AUD.sfx('menu');
    const go = () => fade('', () => { start(); newGame(false); save(); setTimeout(() => say('Doña Rosa', '¡Bienvenido al valle! Tu abuelo te dejó esta granja. Limpia el campo, siembra estos nabos y ven a verme a la tienda cuando quieras.', [{ t: '¡Gracias!', f: () => nameDog() }], ICON.rosa), 500); });
    if (saved) { t.classList.remove('on'); dialog('<h2>¿Empezar de nuevo?</h2><p>Se borrará tu partida guardada.</p>', [{ t: 'Sí, empezar', f: go }, { t: 'Volver', f: title }]); } else go();
  };
  $('tH').onclick = () => { AUD.init(); t.classList.remove('on'); help(true); };
  $('tO').onclick = () => { AUD.init(); t.classList.remove('on'); options(true); };
}


(() => { const st = document.documentElement.style; for (const k in SPR.frames) { st.setProperty('--f-' + k, `url(${SPR.url(SPR.frames[k], 3)})`); st.setProperty('--f2-' + k, `url(${SPR.url(SPR.frames[k], 2)})`); } for (const k in SPR.orbs) st.setProperty('--o-' + k, `url(${SPR.url(SPR.orbs[k], 4)})`); })();

if (location.search.includes('debug')) (window as any).__vs = { get G() { return G; }, get P() { return P; }, get npcs() { return npcs; }, get fishing() { return fishing; }, sleep: w => sleep(w), get R() { return R; }, get P4() { return P4; } };
($('logoimg') as any).src = SPR.url(logo(), 4);
B = makeBarns({ get G() { return G; }, get P() { return P; }, ctx, AUD, toast, float, emit, lift, shipValue, checkQuest, dayId, fillTrough, animalAct, incubate, tool: () => TOOLS[G.tool].id, demo: () => demo });
P4 = makePhase4({ get G() { return G; }, get P() { return P; }, ctx, NPCS, ICON, AUD, CROPS, ITEMS, WNAME, say, dialog, toast, addFr, dayId, wd, float, emit, save, stat, checkAch, powerBerry, itemName, nextFest, $, fireworks: n => { fwLeft = n; } });
R = makeRomance({ get G() { return G; }, NPCS, ICON, AUD, say, dialog, fade, toast, addFr, dayId, float, emit, save, checkAch, giftPick, $ });
shopB = SPR.shopBack(); shopF = SPR.shopFront(); drawHouseInterior(); icons();
resize(); title(); requestAnimationFrame(loop);
}
