// @ts-nocheck
// Fase 3: romance, matrimonio, familia, rivales y cumpleaños.
// El núcleo le pasa una API (estado y funciones de interfaz) y llama a los ganchos que exporta este módulo.
import { D } from '../data';
import { SPR } from '../art/sprites';

const RD = D.romance, T = 16;
const SEASONS = ['Primavera', 'Verano', 'Otoño', 'Invierno'];

/* ---------- arte de familia ---------- */
const { paint, outline } = SPR;
function crib(baby) {
  return outline(paint(20, 18, r => {
    r(1, 4, 18, 12, '#c48a52'); r(1, 4, 18, 2, '#e0a86a'); r(1, 14, 18, 2, '#8a5a32');
    r(3, 7, 14, 6, '#fffaf0'); r(3, 7, 14, 1, '#ffffff');
    if (baby) { r(6, 6, 6, 5, '#f2c7a0'); r(6, 6, 6, 2, '#6b4224'); r(7, 8, 1, 1, '#2b1a10'); r(10, 8, 1, 1, '#2b1a10'); r(8, 10, 2, 1, '#e88a8a'); r(5, 10, 10, 4, '#8fd0f5'); r(5, 10, 10, 1, '#bfe6ff'); }
    for (let x = 2; x < 19; x += 3) r(x, 2, 1, 12, '#8a5a32');
    r(1, 1, 18, 2, '#a06a38'); r(1, 16, 2, 2, '#6b4224'); r(17, 16, 2, 2, '#6b4224');
  }));
}
function crawler(f) {
  return outline(paint(13, 10, r => {
    r(2, 4, 8, 4, '#8fd0f5'); r(2, 4, 8, 1, '#bfe6ff');
    r(8, 1, 5, 5, '#f2c7a0'); r(8, 1, 5, 2, '#6b4224'); r(10, 3, 1, 1, '#2b1a10');
    r(2 + (f ? 1 : 0), 8, 2, 2, '#f2c7a0'); r(7 - (f ? 1 : 0), 8, 2, 2, '#f2c7a0');
  }));
}
function kid(f, big) {
  const h = big ? 18 : 15;
  return outline(paint(11, h, r => {
    const hy = 0, by = 6;
    r(2, hy, 7, 6, '#f2c7a0'); r(2, hy, 7, 2, '#6b4224'); r(1, hy + 1, 1, 3, '#6b4224'); r(9, hy + 1, 1, 3, '#6b4224');
    r(3, hy + 3, 1, 1, '#2b1a10'); r(7, hy + 3, 1, 1, '#2b1a10'); r(4, hy + 5, 3, 1, '#e88a8a');
    r(2, by, 7, big ? 7 : 5, '#e8414a'); r(2, by, 7, 1, '#ff7a6a'); r(4, by + 1, 3, 1, '#ffd25a');
    const ly = by + (big ? 7 : 5), ll = h - ly;
    r(3, ly, 2, ll - (f ? 1 : 0), '#3c66b8'); r(6, ly, 2, ll - (f ? 0 : 1), '#3c66b8');
  }));
}
export const FAMILY = (() => {
  const o = { crib0: crib(false), crib1: crib(true), crawl: [crawler(0), crawler(1)], walk: [kid(0, false), kid(1, false)], talk: [kid(0, true), kid(1, true)] };
  o.icons = {
    pluma: outline(paint(12, 12, r => { r(5, 1, 3, 2, '#7ab8f0'); r(4, 3, 5, 3, '#4f93d6'); r(3, 6, 5, 2, '#3c78c0'); r(3, 8, 3, 1, '#2a5a9a'); r(6, 2, 1, 6, '#d6ecff'); r(2, 9, 2, 1, '#8a6a4a'); r(1, 10, 2, 1, '#8a6a4a'); r(5, 1, 1, 1, '#ffffff'); })),
    almuerzo: outline(paint(12, 10, r => { r(0, 2, 12, 8, '#d8453a'); r(0, 2, 12, 1, '#ff7a6a'); r(1, 4, 10, 5, '#fffaf0'); r(2, 5, 3, 3, '#4caf3c'); r(6, 5, 4, 2, '#f3cc3a'); r(6, 7, 2, 1, '#e88a8a'); r(5, 0, 2, 2, '#8a5a32'); }))
  };
  return o;
})();

export function makeRomance(api) {
  const S = () => { const G = api.G; if (!G.rom) G.rom = { ev: {}, rival: {}, evDay: 0 }; if (!G.rom.rival) G.rom.rival = {}; if (!G.rom.ev) G.rom.ev = {}; return G.rom; };
  const fr = id => api.G.fr[id] || 0;
  const npcD = id => api.NPCS.find(n => n.id === id);
  const nameOf = id => id === 'yo' ? 'Tú' : (npcD(id) || { n: id }).n;
  const por = id => id === 'yo' ? api.ICON.farmer : api.ICON['npc_' + id];
  const isCand = id => !!RD.cands[id];
  const spouse = () => S().spouse;
  const status = id => { const s = S(); if (!isCand(id)) return 'none'; if (s.spouse === id) return 'spouse'; if (s.eng && s.eng.id === id) return 'eng'; if (s.rival[id]) return 'rival'; if (s.spouse) return 'taken'; return 'free'; };
  function color(id) { const v = fr(id); let c = RD.colors[0], i = 0; RD.colors.forEach((k, j) => { if (v >= k[0]) { c = k; i = j; } }); return { name: c[1], col: c[2], i }; }
  const isBday = id => { const b = RD.bdays[id], G = api.G; return b && b[0] === G.season && b[1] === G.day; };

  // Diálogo encadenado: [[quién, texto], ...] y luego un final opcional.
  function chain(lines, end) {
    const step = i => {
      if (i >= lines.length) return end && end();
      const [who, text] = lines[i];
      api.say(nameOf(who), text, [{ t: i === lines.length - 1 && !end ? 'Cerrar' : '…', f: () => step(i + 1) }], por(who));
    };
    step(0);
  }

  function playEvent(id, idx) {
    const ev = RD.cands[id].events[idx], s = S();
    s.evDay = api.dayId();
    api.AUD.sfx('mision');
    api.fade(ev.place, () => {
      chain(ev.lines, () => {
        api.dialog(`<div class="say"><img class="por" src="${por(id)}" alt=""><div><div class="tag">${nameOf(id)}</div><p>¿Qué le respondes?</p></div></div>`,
          ev.a.map(([t, delta, reply]) => ({ t, f: () => { api.addFr(id, delta); s.ev[id] = idx + 1; api.save(); api.AUD.sfx(delta > 0 ? 'cosecha' : 'error'); api.say(nameOf(id), reply, [{ t: delta > 0 ? '♥' : '…', f: () => { api.toast(`${nameOf(id)}: corazón ${color(id).name}`); } }], por(id)); } })));
      });
    }, 900);
  }

  function propose(n) {
    const id = n.d.id, s = S(), G = api.G, c = color(id), ok = c.name === 'rojo' && (s.ev[id] || 0) >= 4 && (G.house || 0) >= RD.feather.house;
    if (!ok) { api.AUD.sfx('error'); let why = RD.noFeather; if ((G.house || 0) < RD.feather.house) why += ' Además… ¿dónde viviríamos? Tu casa es muy pequeña.'; return api.say(nameOf(id), why, [{ t: 'Entiendo' }], por(id)); }
    G.bag.pluma--; const wed = api.dayId() + 7; s.eng = { id, day: wed }; api.save();
    const d = (G.day - 1 + 7) % 30 + 1, se = (G.season + Math.floor((G.day - 1 + 7) / 30)) % 4;
    api.AUD.sfx('mision'); api.emit('spark', n.x, n.y - 14, 18); api.float(n.x, n.y - 24, '♥ ♥ ♥', '#ff8aa0');
    chain([[id, RD.cands[id].yes], ['ramiro', 'Ya me enteré, ¡en este pueblo todo se sabe! La boda será en la iglesia en una semana, el ' + d + ' de ' + SEASONS[se] + '. Vengan temprano.']]);
  }

  function wedding() {
    const s = S(), id = s.eng.id, c = RD.cands[id];
    api.AUD.sfx('mision');
    api.fade('Iglesia · el día de la boda', () => {
      chain([
        ['ramiro', 'Queridos vecinos de Valle Sereno, estamos aquí para unir a dos personas que se encontraron entre surcos y estaciones.'],
        [id, c.wedding],
        ['ramiro', '¿Aceptas a ' + nameOf(id) + ' para compartir la granja, las cosechas y la vida entera?']
      ], () => api.dialog(`<div class="say"><img class="por" src="${api.ICON.farmer}" alt=""><div><div class="tag">Tú</div><p>Todo el pueblo te mira…</p></div></div>`, [{ t: 'Sí, acepto', f: () => {
        s.spouse = id; s.married = api.dayId(); delete s.eng; api.addFr(id, 10);
        for (const n of api.NPCS) if (n.id !== id) api.addFr(n.id, 3);
        api.save(); api.AUD.sfx('cosecha'); api.checkAch();
        chain([['ramiro', '¡Los declaro marido y mujer! Pueden besarse.'], ['carmen', '¡Ay, qué bonito! Tu abuelo estaría llorando de alegría.'], [id, 'Vamos a casa. A nuestra casa.']], () => api.toast(`${nameOf(id)} ahora vive contigo en la granja.`));
      } }]));
    }, 1100);
  }

  function nameChild() {
    const s = S();
    api.AUD.sfx('mision');
    api.dialog(`<div class="say"><img class="por" src="${por(s.spouse)}" alt=""><div><div class="tag">${nameOf(s.spouse)}</div><p>${RD.baby}</p></div></div><input id="kidname" class="namein" maxlength="12" value="Nico">`, [{ t: 'Listo', f: () => {
      const v = ((api.$('kidname') || {}).value || '').trim().replace(/[<>&"']/g, '') || 'Nico';
      s.child = { name: v, born: api.dayId() }; delete s.preg; api.save(); api.checkAch(); api.toast(`¡Bienvenido al mundo, ${v}!`);
    } }]);
    setTimeout(() => { const i = api.$('kidname'); i && i.select(); }, 50);
  }

  const childStage = () => { const c = S().child; if (!c) return -1; const a = api.dayId() - c.born; return a < 30 ? 0 : a < 60 ? 1 : a < 120 ? 2 : 3; };
  const kidPos = { x: 7 * T + 8, y: 5 * T + 8, gx: 7 * T + 8, gy: 5 * T + 8, t: 0, walk: 0 };

  return {
    isCand, status, color, isBday,
    // Corazón de color en la ficha de diálogo
    hearts(id) {
      if (!isCand(id)) return null;
      const c = color(id), st = status(id), tag = st === 'spouse' ? 'Tu esposa' : st === 'eng' ? 'Comprometidos' : st === 'rival' ? 'Casada' : '';
      return `<span class="lheart" style="--hc:${c.col}"><i></i><b>${tag || 'Corazón ' + c.name}</b></span>`;
    },
    // Devuelve true si el gancho se encargó de la conversación
    talk(n) {
      const id = n.d.id, s = S(), st = status(id), today = api.dayId();
      if (st === 'spouse') {
        const lines = RD.cands[id].spouse, kid = s.child ? ` ¿Ya saludaste a ${s.child.name}?` : '', preg = s.preg ? ' El bebé se movió hoy, ¿sabes?' : '';
        api.say(nameOf(id), lines[(today + id.length) % lines.length] + (Math.random() < .4 ? kid + preg : ''), [{ t: 'Te quiero' }, { t: api.G.gift[id] === today ? 'Ya le regalaste hoy' : 'Regalar', f: () => api.G.gift[id] === today ? null : api.giftPick(n) }], por(id));
        return true;
      }
      if (st === 'free' && !s.spouse && s.evDay !== today) {
        const idx = s.ev[id] || 0, ev = RD.cands[id].events[idx];
        if (ev && fr(id) >= ev.lv) { playEvent(id, idx); return true; }
      }
      return false;
    },
    // Texto alternativo para candidatas con rival cuando la relación va floja
    line(id, text) {
      const G = api.G, c = RD.cands[id];
      if (!c) return text;
      if (status(id) === 'rival') return `Soy muy feliz con ${nameOf(c.rival)}. Gracias por ser tan buen amigo.`;
      if (status(id) === 'eng') return '¡Ya falta poco para la boda! Estoy nerviosa y feliz.';
      if (G.year >= 2 && fr(id) < 60 && !S().spouse && (api.dayId() + id.length) % 3 === 0) return `${nameOf(c.rival)} me invitó a pasear el domingo… no sé qué decirle.`;
      return text;
    },
    buttons(n) {
      const id = n.d.id, G = api.G;
      if (status(id) === 'free' && (G.bag.pluma || 0) > 0 && !S().eng) return [{ t: 'Dar la pluma azul', f: () => propose(n) }];
      return [];
    },
    giftDelta(id, like, hate) {
      const b = isBday(id), base = like ? 8 : hate ? -3 : 3;
      return { delta: b && !hate ? base * 2 : base, bday: b };
    },
    // Vecinos fuera de su horario normal (esposa en casa)
    spot(d) {
      if (spouse() === d.id) { const h = api.G.min / 60; return h >= 6 && h < 23 ? { s: 'house', at: [6, 4], r: 1 } : { s: 'house', at: [5, 3], r: .2 }; }
      return undefined;
    },
    // Gancho del nuevo día: agrega líneas al resumen de la mañana
    day(lines) {
      const s = S(), G = api.G, today = api.dayId();
      for (const id in RD.bdays) if (isBday(id)) lines.push(`🎂 Hoy es el cumpleaños de <b>${nameOf(id)}</b>. Un regalo hoy vale el doble.`);
      if (s.eng && today >= s.eng.day) { lines.push(`💍 ¡Hoy es tu boda con <b>${nameOf(s.eng.id)}</b>!`); s.pending = 'boda'; }
      if (s.spouse) {
        if (fr(s.spouse) >= 60 && Math.random() < .5) { G.bag.almuerzo = (G.bag.almuerzo || 0) + 1; lines.push(`${nameOf(s.spouse)} te preparó un almuerzo casero para hoy.`); }
        if (!s.child && !s.preg && today - s.married >= 30 && fr(s.spouse) >= 90) { s.preg = today; s.pending = 'preg'; }
        else if (s.preg && today - s.preg >= 60) s.pending = 'bebe';
      }
      if (G.year >= RD.rivalYear && G.season === 0 && G.day >= 7) {
        for (const id in RD.cands) if (!s.rival[id] && (status(id) === 'free' || status(id) === 'taken') && fr(id) < 60) { s.rival[id] = today; lines.push(`📰 ${RD.cands[id].rivalNews}`); }
      }
    },
    // Después del resumen de la mañana: escenas pendientes
    morning() {
      const s = S(), p = s.pending; delete s.pending;
      if (p === 'boda' && s.eng) wedding();
      else if (p === 'preg' && s.spouse) { api.AUD.sfx('mision'); api.say(nameOf(s.spouse), RD.pregnant, [{ t: '¡Vamos a ser papás!', f: () => api.toast('El bebé llegará en unos 60 días.') }], por(s.spouse)); }
      else if (p === 'bebe' && s.spouse) nameChild();
    },
    // Fila de la pluma azul en el supermercado
    shopRow(row) {
      const G = api.G, s = S();
      if (s.spouse || s.eng || (G.bag.pluma || 0) > 0) return '';
      const any = Object.keys(RD.cands).some(id => status(id) === 'free' && color(id).name === 'rojo');
      if (!any) return '';
      const p = RD.feather.price, house = (G.house || 0) >= RD.feather.house;
      return `<h3>Algo especial</h3>` + row(api.ICON.pluma, 'Pluma azul', `${p} G`, house ? 'Según la tradición, se le da a la persona con quien quieres casarte.' : 'Para casarte necesitas ampliar tu casa en el ayuntamiento.', 'f_pluma_' + p, G.money >= p);
    },
    // Dibujo de la familia dentro de la casa
    drawHouse(list, dImg, shadow, now, dt) {
      const st = childStage();
      if (st < 0) return;
      if (st === 0) { const img = FAMILY.crib1; list.push({ y: 6 * T, f: () => dImg(img, 7 * T + 6, 5 * T + 1) }); return; }
      const k = kidPos; k.t -= dt;
      if (k.t <= 0) { k.t = 1.5 + Math.random() * 2.5; k.gx = (5 + Math.random() * 3) * T + 8; k.gy = (5 + Math.random() * 1.2) * T + 8; }
      const dx = k.gx - k.x, dy = k.gy - k.y, d = Math.hypot(dx, dy), sp = (st === 1 ? 8 : 16) * dt;
      if (d > 1) { k.x += dx / d * Math.min(sp, d); k.y += dy / d * Math.min(sp, d); k.walk += dt * 5; } else k.walk = 0;
      const fr2 = Math.floor(k.walk) % 2, img = st === 1 ? FAMILY.crawl[fr2] : st === 2 ? FAMILY.walk[fr2] : FAMILY.talk[fr2];
      list.push({ y: k.y + 3, f: () => { shadow(k.x, k.y + 4, 7); dImg(img, k.x - (img.width >> 1), k.y + 5 - img.height); } });
    },
    houseAct(x, y) {
      const s = S(), st = childStage();
      if (st < 0) return false;
      const cx = x * T + 8, cy = y * T + 8;
      const near = st === 0 ? (x >= 7 && x <= 8 && y >= 5 && y <= 6) : Math.abs(kidPos.x - cx) < 12 && Math.abs(kidPos.y - cy) < 12;
      if (!near) return false;
      const ls = RD.child[st], today = api.dayId();
      if (s.kidDay !== today) { s.kidDay = today; api.float(cx, cy - 16, '♥', '#ff8aa0'); }
      api.AUD.sfx('blip');
      api.say(s.child.name, ls[(today + st) % ls.length], [{ t: 'Cerrar' }], api.ICON.farmer);
      return true;
    },
    calText() {
      const G = api.G; let out = [];
      for (let k = 0; k < 30 && out.length < 2; k++) { const se = (G.season + Math.floor((G.day - 1 + k) / 30)) % 4, d = (G.day - 1 + k) % 30 + 1; for (const id in RD.bdays) { const b = RD.bdays[id]; if (b[0] === se && b[1] === d) out.push(`${nameOf(id)} (${d} de ${SEASONS[se]})`); } }
      const s = S(); let t = out.length ? ` Próximos cumpleaños: ${out.join(', ')}.` : '';
      if (s.eng) t += ` Tu boda con ${nameOf(s.eng.id)} es en ${Math.max(0, s.eng.day - api.dayId())} días.`;
      return t;
    },
    churchLine() { const s = S(); return s.eng ? `La boda con ${nameOf(s.eng.id)} será en ${Math.max(0, s.eng.day - api.dayId())} días. Aquí los espero.` : null; },
    evalLine() { const s = S(); if (!s.spouse) return ''; return `Te casaste con ${nameOf(s.spouse)}${s.child ? ` y tienen un hijo, ${s.child.name}` : ''}. Tu abuelo estaría feliz de ver la granja llena de vida.`; }
  };
}
