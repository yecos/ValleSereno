// @ts-nocheck
// Fase 4: cocina, 11 festivales nuevos, duendes ayudantes, canales de TV,
// herramientas malditas y benditas, tifones y ventiscas, la Diosa y el Kappa del lago.
import { D } from '../data';
import { SPR } from '../art/sprites';
import { portrait } from '../art/chars';

const PD = D.phase4, T = 16;
const SEASONS = ['Primavera', 'Verano', 'Otoño', 'Invierno'];
const { paint, outline } = SPR;

/* ---------- arte ---------- */
function stove(f) {
  return outline(paint(16, 22, r => {
    r(0, 6, 16, 16, '#5a5c64'); r(0, 6, 16, 2, '#7a7c84'); r(1, 8, 14, 1, '#3a3c44');
    r(2, 11, 12, 8, '#2a2a30'); r(3, 12, 10, 6, '#3a1a10');
    const fl = f ? ['#ffd25a', '#ef8a2a'] : ['#ef8a2a', '#ffd25a']; r(4, 14, 8, 4, fl[1]); r(5 + f, 13, 3, 3, fl[0]); r(9 - f, 14, 2, 2, fl[0]);
    r(3, 3, 4, 3, '#2a2a30'); r(4, 2, 2, 1, '#8a8c94'); r(9, 4, 5, 2, '#8a5a32'); r(11, 2, 1, 2, '#8a5a32');
    r(6, 0, 1, 2, 'rgba(255,255,255,.5)');
  }));
}
function dishIcon(rc) {
  return outline(paint(14, 12, r => {
    if (rc.cup) { r(3, 2, 8, 9, '#fffaf0'); r(3, 2, 8, 1, '#ffffff'); r(4, 3, 6, 3, rc.col); r(11, 4, 2, 4, '#fffaf0'); r(4, 10, 6, 1, '#d8c8b0'); return; }
    if (rc.bowl) { r(1, 5, 12, 6, '#f4ece0'); r(2, 10, 10, 1, '#c8b8a0'); r(1, 5, 12, 1, '#ffffff'); r(2, 4, 10, 2, rc.col); r(3, 3, 3, 1, rc.col); r(8, 3, 2, 1, '#ffffff'); return; }
    r(0, 7, 14, 4, '#ffffff'); r(1, 10, 12, 1, '#d8d0c4'); r(3, 3, 8, 5, rc.col); r(4, 2, 6, 1, rc.col); r(4, 3, 2, 1, 'rgba(255,255,255,.6)'); r(9, 5, 1, 1, '#4caf3c'); r(6, 6, 1, 1, '#2b1a10');
  }));
}
function hut() {
  return outline(paint(44, 40, r => {
    r(10, 18, 24, 20, '#f4ecd8'); r(10, 18, 24, 2, '#ffffff'); r(10, 36, 24, 2, '#c8b8a0');
    r(18, 24, 8, 14, '#8a5a32'); r(19, 25, 6, 12, '#a06a38'); r(23, 31, 1, 1, '#ffd25a');
    r(12, 23, 4, 4, '#9fd8f2'); r(28, 23, 4, 4, '#9fd8f2'); r(12, 23, 4, 1, '#4a2c16'); r(28, 23, 4, 1, '#4a2c16');
    for (let y = 0; y < 18; y++) { const w = Math.round(8 + y * 1.95); r(22 - w, y + 2, w * 2, 1, y < 3 ? '#ff6a5a' : '#e8414a'); }
    for (const [x, y, s] of [[10, 8, 4], [24, 6, 3], [30, 13, 4], [16, 14, 3], [36, 16, 2], [6, 16, 2]]) r(x, y, s, s - 1, '#fff4e8');
    r(2, 19, 40, 2, '#a8282a');
  }));
}
function sprite(hat, f) {
  return outline(paint(10, 13, r => {
    r(3, 0, 4, 1, hat); r(2, 1, 6, 2, hat); r(1, 3, 8, 1, hat); r(4, -1, 2, 1, hat);
    r(2, 4, 6, 4, '#f6d0b0'); r(3, 6, 1, 1, '#2b1a10'); r(6, 6, 1, 1, '#2b1a10'); r(4, 7, 2, 1, '#e88a8a');
    r(2, 8, 6, 3, hat); r(3, 8, 4, 1, '#ffffff');
    r(2 + f, 11, 2, 2, '#4a2c16'); r(6 - f, 11, 2, 2, '#4a2c16');
  }));
}
function kappaPor() {
  return paint(40, 40, r => {
    r(0, 0, 40, 40, '#c8ecd8'); r(8, 10, 24, 22, '#5ab84a'); r(10, 8, 20, 4, '#5ab84a'); r(11, 6, 18, 4, '#e8e4d0'); r(13, 5, 14, 2, '#f4f0e0');
    r(12, 16, 5, 5, '#ffffff'); r(23, 16, 5, 5, '#ffffff'); r(14, 18, 2, 2, '#2b1a10'); r(25, 18, 2, 2, '#2b1a10');
    r(15, 24, 10, 4, '#f3cc3a'); r(16, 27, 8, 1, '#c8a02a'); r(6, 32, 28, 8, '#3f8a34'); r(10, 33, 20, 6, '#8a6a3a');
  });
}
function goddessSpr(f) {
  return outline(paint(18, 30, r => {
    r(4, 2, 10, 14, '#7ad0c0'); r(5, 3, 8, 7, '#f8e4d4'); r(7, 6, 1, 1, '#2b4a6a'); r(10, 6, 1, 1, '#2b4a6a'); r(8, 8, 2, 1, '#e88a8a');
    r(5, 1, 8, 2, '#7ad0c0'); r(8, 0, 2, 1, '#ffd25a');
    r(3, 12, 12, 16, '#f4f8ff'); r(3, 12, 12, 1, '#ffffff'); r(2, 14, 2, 8, '#f4f8ff'); r(14, 14, 2, 8, '#f4f8ff'); r(4, 18, 10, 1, '#c8e0f0');
    r(1 + f, 26, 16 - f * 2, 3, 'rgba(180,230,255,.8)');
  }));
}
export const P4ART = (() => {
  const o = { stove: [stove(0), stove(1)], hut: hut(), sprites: {}, goddess: [goddessSpr(0), goddessSpr(1)], icons: {} };
  for (const s of PD.sprites) o.sprites[s.id] = [sprite(s.hat, 0), sprite(s.hat, 1)];
  for (const rc of PD.recipes) o.icons[rc.id] = dishIcon(rc);
  o.icons.kappa = kappaPor();
  o.icons.tifon = paint(12, 12, r => { r(2, 2, 8, 4, '#6a7a8a'); r(1, 4, 10, 3, '#8a9aaa'); for (let i = 0; i < 4; i++) r(2 + i * 2, 8 + (i % 2), 1, 3, '#4f93d6'); r(7, 7, 2, 1, '#ffd25a'); r(6, 8, 2, 1, '#ffd25a'); r(7, 9, 1, 2, '#ffd25a'); });
  o.icons.ventisca = paint(12, 12, r => { r(2, 2, 8, 4, '#c8d4e4'); r(1, 4, 10, 3, '#e4ecf6'); for (const [x, y] of [[2, 8], [5, 9], [8, 8], [3, 11], [7, 11], [10, 10]]) r(x, y, 1, 1, '#ffffff'); r(0, 9, 4, 1, '#ffffff'); r(6, 10, 5, 1, '#ffffff'); });
  return o;
})();

export function makePhase4(api) {
  const S = () => { const G = api.G; if (!G.p4) G.p4 = { rec: PD.recipes.filter(r => r.known).map(r => r.id), cooked: 0, spr: {}, hire: {}, sprDay: {}, god: 0, godDay: 0, kappa: 0, tv: 0 }; return G.p4; };
  const REC = Object.fromEntries(PD.recipes.map(r => [r.id, r]));
  const have = id => { const al = PD.alias[id] || [id]; return al.find(a => (api.G.bag[a] || 0) > 0); };
  const say = (who, text, btns, por) => api.say(who, text, btns || [{ t: 'Cerrar' }], por);
  const godLook = { skin: '#f8e4d4', hair: '#7ad0c0', hairStyle: 'long', top: '#f4f8ff', topStyle: 'robe', bottom: '#f4f8ff', shoes: '#f4f8ff', bg: '#d8f4ff' };
  let godPor = null; const gp = () => godPor || (godPor = SPR.url(portrait(godLook), 3));
  let apparition = null; // { kind, x, y, t }

  /* ----- cocina ----- */
  function kitchen() {
    const s = S(), G = api.G;
    const rows = s.rec.map(id => { const r = REC[id], ok = r.in.every(have); return `<div class="row"><img src="${api.ICON[id]}" alt=""><div><b>${r.n}</b> <span class="pr">+${r.eat}</span><small>${r.in.map(i => `${have(i) ? '✔' : '✘'} ${api.itemName(i)}`).join(' · ')} · vale ${r.sell} G</small></div><button class="b" data-ck="${id}" ${ok ? '' : 'disabled'}>Cocinar</button></div>`; }).join('');
    const unknown = PD.recipes.length - s.rec.length;
    api.dialog(`<h2>Cocina</h2><p class="foot">Los ingredientes salen de tu mochila. ${unknown ? `Te faltan ${unknown} recetas: míralas en el canal de cocina los lunes y jueves.` : '¡Conoces todas las recetas!'}</p>${rows}`, [{ t: 'Salir' }]);
    api.$('dlgp').querySelectorAll('[data-ck]').forEach(b => b.onclick = () => {
      const r = REC[b.dataset.ck]; for (const i of r.in) { const a = have(i); G.bag[a]--; }
      G.bag[r.id] = (G.bag[r.id] || 0) + 1; s.cooked++; api.stat('cooked'); api.AUD.sfx('cosecha'); api.float(api.P.x, api.P.y - 22, `¡${r.n}!`, '#ffe27a'); api.checkAch();
      const sc = api.$('dlgp').scrollTop; kitchen(); api.$('dlgp').scrollTop = sc;
    });
  }

  /* ----- TV ----- */
  function learnToday() {
    const s = S(), d = api.wd();
    if (d !== 0 && d !== 3) return null;
    if (s.tv === api.dayId()) return 'visto';
    const next = PD.recipes.find(r => !s.rec.includes(r.id));
    return next || 'todas';
  }
  function tv() {
    const G = api.G;
    api.dialog(`<h2>Televisión</h2><p>¿Qué canal quieres ver?</p>`, [
      { t: 'Clima', f: () => { const nf = api.nextFest(), st = G.tomorrowStorm; say('Canal del clima', `Pronóstico para mañana: ${st ? (st === 'tifon' ? '¡ALERTA DE TIFÓN! Quédese en casa.' : '¡ALERTA DE VENTISCA! No salga de casa.') : api.WNAME[G.tomorrow] + '. ' + (G.tomorrow === 'lluvia' ? 'No hará falta regar.' : G.tomorrow === 'nieve' ? 'Abríguese bien.' : 'Un buen día para trabajar el campo.')}${nf ? (nf.k === 0 ? ` ¡Hoy es el ${nf.f.n}!` : ` Faltan ${nf.k} días para el ${nf.f.n}.`) : ''}`, [{ t: 'Otro canal', f: tv }, { t: 'Apagar' }]); } },
      { t: 'Noticias', f: () => { const nf = api.nextFest(), n = PD.news[(api.dayId() * 7) % PD.news.length]; say('Noticias del Valle', `${n}${nf && nf.k > 0 ? ` Recuerde: el ${nf.f.n} es el ${nf.f.d} de ${SEASONS[nf.f.s]}.` : ''}`, [{ t: 'Otro canal', f: tv }, { t: 'Apagar' }]); } },
      { t: 'Cocina', f: () => {
        const s = S(), L = learnToday();
        if (L && typeof L === 'object') { s.rec.push(L.id); s.tv = api.dayId(); api.AUD.sfx('mision'); return say('Cocinando con Inés', `¡Hola, cocineros! Hoy preparamos ${L.n}. Solo necesitan: ${L.in.map(i => api.itemName(i)).join(', ')}. ¡Anótenlo!`, [{ t: '¡Aprendí una receta!', f: () => api.toast(`Nueva receta: ${L.n}`) }]); }
        const r = REC[s.rec[api.dayId() % s.rec.length]];
        say('Cocinando con Inés', L === 'todas' ? 'Ya conoces todas mis recetas. ¡Eres un chef de verdad!' : `Hoy repetimos ${r.n}: ${r.in.map(i => api.itemName(i)).join(', ')}. Recetas nuevas los lunes y jueves.${(api.G.house || 0) < 2 ? ' Para cocinar necesitas la cocina de la casa completa.' : ''}`, [{ t: 'Otro canal', f: tv }, { t: 'Apagar' }]);
      } },
      { t: 'Telenovela', f: () => say('Corazones del Valle', PD.novela[api.dayId() % PD.novela.length], [{ t: 'Otro canal', f: tv }, { t: 'Apagar' }]) }
    ]);
  }

  /* ----- duendes ----- */
  const hired = id => (S().hire[id] || 0) >= api.dayId();
  function hutMenu() {
    const s = S(), today = api.dayId();
    const rows = PD.sprites.map(sp => { const a = s.spr[sp.id] || 0, h = hired(sp.id); return `<div class="row"><img src="${api.ICON['spr_' + sp.id]}" alt=""><div><b>${sp.n}</b> <span class="pr">${'♥'.repeat(Math.floor(a / 20))}${'♡'.repeat(5 - Math.floor(a / 20))}</span><small>${sp.jobN}. ${h ? `Trabaja hasta el día ${((s.hire[sp.id] - 1) % 30) + 1}.` : a >= 20 ? 'Acepta trabajar para ti.' : 'Aún no confía en ti (habla y regálale).'}</small></div><span class="col2"><button class="b" data-sp="t_${sp.id}" ${s.sprDay[sp.id] === today ? 'disabled' : ''}>Hablar</button><button class="b" data-sp="h_${sp.id}" ${a >= 20 && !h ? '' : 'disabled'}>Contratar</button></span></div>`; }).join('');
    api.dialog(`<h2>Casita de los duendes</h2><p class="foot">Habla con ellos cada día y dales regalos en las manos. Contratados, trabajan desde temprano en tu granja. ¡Gratis!</p>${rows}`, [{ t: 'Salir' }]);
    api.$('dlgp').querySelectorAll('[data-sp]').forEach(b => b.onclick = () => {
      const [k, id] = b.dataset.sp.split('_'), sp = PD.sprites.find(x => x.id === id);
      if (k === 't') { s.sprDay[id] = today; s.spr[id] = Math.min(100, (s.spr[id] || 0) + 4); api.AUD.sfx('blip'); return say(sp.n, ['¡Hola, hola! ¿Quieres jugar?', '¡Somos los duendes de la colina!', '¿Me traes algo rico?', 'Trabajar en tu granja es divertido.'][today % 4], [{ t: 'Volver', f: hutMenu }], api.ICON['spr_' + id]); }
      api.dialog(`<h2>Contratar a ${sp.n}</h2><p>${sp.jobN}. ¿Por cuántos días?</p>`, [1, 3, 7].map(n => ({ t: `${n} día${n > 1 ? 's' : ''}`, f: () => { s.hire[id] = today + n; api.stat('hired'); api.AUD.sfx('mision'); api.checkAch(); say(sp.n, `¡Trato hecho! Empiezo mañana temprano y trabajo ${n} día${n > 1 ? 's' : ''}.`, [{ t: 'Gracias', f: hutMenu }], api.ICON['spr_' + id]); } })).concat([{ t: 'Volver', f: hutMenu }]));
    });
  }
  function giveSprite(id) { // regalo que llevas en las manos a la casita
    const s = S(), today = api.dayId();
    api.dialog(`<h2>¿A qué duende le das ${api.itemName(id).toLowerCase()}?</h2>`, PD.sprites.map(sp => ({ t: sp.n, f: () => {
      const like = sp.likes.includes(id); s.spr[sp.id] = Math.min(100, (s.spr[sp.id] || 0) + (like ? 10 : 4)); api.AUD.sfx(like ? 'mision' : 'cosecha');
      say(sp.n, like ? '¡Mi favorito! ¡Gracias, gracias!' : '¡Oh, un regalo! Gracias.', [{ t: 'De nada' }], api.ICON['spr_' + sp.id]);
    } })));
  }
  function workDay(lines) {
    const s = S(), G = api.G, today = api.dayId(), names = [];
    if (hired('chispa')) {
      let n = 0, v = 0; const cap = Math.min(45, 20 + Math.floor((s.spr.chispa || 0) * .25));
      for (const row of G.map) for (const t of row) if (t.k === 'soil' && t.crop && !t.crop.dead) { const d = api.CROPS[t.crop.type]; if (n < cap && d.kind !== 'grass' && t.crop.age >= d.days) { v += d.sell; n++; if (d.regrow) t.crop.age = d.days - d.regrow; else t.crop = null; } }
      if (n) { G.ship += v; G.shipN += n; api.stat('crops', n); api.stat('harvested', n); names.push(`Chispa cosechó ${n} y los dejó en la caja (${v} G)`); }
    }
    if (hired('gota')) { const cap = Math.min(80, 40 + Math.floor((s.spr.gota || 0) * .4)); let n = 0; for (const row of G.map) for (const t of row) if (n < cap && t.k === 'soil' && t.crop && !t.crop.dead && !t.wet) { t.wet = true; n++; } if (n) names.push(`Gota regó ${n} cultivos${n >= cap ? ' (no le alcanzó para todos)' : ''}`); }
    if (hired('trebol')) { const need = G.animals.length; if (need && G.fodder >= need) { G.fodder -= need; G.trough = today; names.push('Trébol puso forraje en el comedero'); } for (const h of G.hens) if (!h.fed && G.feed > 0) { G.feed--; h.fed = true; } }
    if (names.length) lines.push('🍄 ' + names.join('. ') + '.');
  }

  /* ----- herramientas malditas ----- */
  function mineFind(floor, cx, cy) {
    const s = S(), G = api.G;
    if (floor < 10 || s.cursed || Math.random() > .04) return false;
    const pool = ['azada', 'regadera', 'martillo'].filter(t => !(s.blessed || []).includes(t));
    if (!pool.length) return false;
    const tool = pool[Math.floor(Math.random() * pool.length)];
    s.cursed = { tool, pray: 0, prev: G.lvl[tool] || 1, day: 0 }; G.lvl[tool] = 4;
    api.AUD.sfx('cansado'); api.emit('spark', cx, cy, 16);
    setTimeout(() => say('Herramienta maldita', `Entre las rocas encontraste ${tool === 'martillo' ? 'un martillo antiguo' : 'una ' + toolN(tool) + ' antigua'} que brilla con un aura oscura. Se pegó a tu mano: es poderosa, pero gasta el doble de energía. Dicen que rezar en la iglesia rompe las maldiciones…`, [{ t: 'Uy…' }]), 300);
    return true;
  }
  const toolN = t => ({ azada: 'azada', regadera: 'regadera', martillo: 'martillo' }[t]);
  function cost(tool, c) { const s = S(); if (s.cursed && s.cursed.tool === tool) return c * 2; if ((s.blessed || []).includes(tool)) return Math.ceil(c / 2); return c; }
  function toolName(id, n) { const s = S(); const m = id === 'martillo'; if (s.cursed && s.cursed.tool === id) return n + (m ? ' maldito' : ' maldita'); if ((s.blessed || []).includes(id)) return n + (m ? ' bendito' : ' bendita'); return n; }
  function pray() { // al rezar en la iglesia
    const s = S(); if (!s.cursed) return '';
    s.cursed.pray++;
    if (s.cursed.pray >= 10) { const t = s.cursed.tool; s.blessed = (s.blessed || []).concat(t); delete s.cursed; api.AUD.sfx('mision'); api.checkAch(); return ` ¡La maldición se rompió! Tu herramienta ahora está bendita: trabaja como la de oro y gasta la mitad de energía.`; }
    return ` Sientes que la maldición se debilita (${s.cursed.pray}/10).`;
  }

  /* ----- clima extremo ----- */
  function weather() {
    const G = api.G;
    G.storm = G.tomorrowStorm || null;
    if (G.storm) G.weather = G.storm === 'tifon' ? 'lluvia' : 'nieve';
    const r = Math.random();
    G.tomorrowStorm = G.season === 1 && r < .06 ? 'tifon' : G.season === 3 && r < .06 ? 'ventisca' : null;
    if (G.tomorrowStorm) G.tomorrow = G.tomorrowStorm === 'tifon' ? 'lluvia' : 'nieve';
  }
  function stormDebris() {
    const G = api.G; let n = 0;
    for (let i = 0; i < 40 && n < 10; i++) { const x = 1 + Math.floor(Math.random() * 17), y = 7 + Math.floor(Math.random() * 12), t = G.map[y][x]; if (t.k === 'grass') { G.map[y][x] = { k: Math.random() < .5 ? 'branch' : 'weed' }; n++; } }
    let dead = 0; for (const row of G.map) for (const t of row) if (t.k === 'soil' && t.crop && !t.crop.dead && Math.random() < .08) { t.crop.dead = true; dead++; }
    return { n, dead };
  }

  /* ----- Diosa y Kappa ----- */
  function offer(id, cx, cy) {
    const s = S(), today = api.dayId();
    if (id === 'pepino') {
      s.kappa++; apparition = { kind: 'kappa', x: cx, y: cy, t: 0 }; api.AUD.sfx('agua'); api.emit('water', cx, cy, 14);
      if (s.kappa === 10) say('Kappa', PD.kappa.gift, [{ t: '¡Gracias, Kappa!', f: () => api.powerBerry('kappa', 'El Kappa te regaló una baya de poder.') }], api.ICON.kappa);
      else say('Kappa', PD.kappa.hi + (s.kappa < 10 ? ` (${s.kappa}/10)` : ''), [{ t: 'Kyuu' }], api.ICON.kappa);
      return true;
    }
    if (!api.CROPS[id] && !api.ITEMS[id]) return false;
    apparition = { kind: 'diosa', x: cx, y: cy, t: 0 }; api.AUD.sfx('mision'); api.emit('spark', cx, cy, 16);
    if (s.godDay === today) { say('Diosa de la Cosecha', PD.goddess.again, null, gp()); return true; }
    s.godDay = today; s.god++;
    if (s.god === 10) say('Diosa de la Cosecha', PD.goddess.gift, [{ t: 'Gracias, Diosa', f: () => api.powerBerry('diosa', 'La Diosa de la Cosecha te dio una baya de poder.') }], gp());
    else say('Diosa de la Cosecha', PD.goddess.hi + ` (Ofrendas: ${s.god})`, null, gp());
    return true;
  }

  /* ----- festivales nuevos ----- */
  function festival(f, done) {
    const G = api.G, all = n => api.NPCS.forEach(x => api.addFr(x.id, n)), por = id => api.ICON['npc_' + id];
    const prize = (who, title, score, tiers, extra) => {
      const place = score >= tiers[0] ? 0 : score >= tiers[1] ? 1 : 2, money = [2000, 1000, 300][place];
      G.money += money; api.AUD.sfx('moneda');
      say(api.NPCS.find(n => n.id === who).n, `${title} ¡${['Primer lugar', 'Segundo lugar', 'Premio de participación'][place]}! Te llevas ${money} G.${extra && place === 0 ? ' ' + extra : ''}`, [{ t: '¡Gracias!', f: done }], por(who));
      return place;
    };
    switch (f.id) {
      case 'anonuevo': all(4); G.bag.pastel = (G.bag.pastel || 0) + 1; say('Don Ernesto', '¡Feliz año nuevo, vecinos! Que este año traiga buenas cosechas. Toma, un pastel para empezar con dulzura.', [{ t: '¡Feliz año!', f: done }], por('ernesto')); return true;
      case 'carrera': {
        if (!G.horse) { say('Julián', 'Esta es la carrera de caballos. Cuando tengas uno, ¡inscríbete! Hoy puedes mirar desde las gradas.', [{ t: 'Animar', f: done }], por('julian')); return true; }
        const score = (G.horse.aff || 0) + Math.random() * 40;
        const place = prize('julian', `${G.horse.name} corrió con todo el corazón…`, score, [70, 40]);
        if (place === 0) setTimeout(() => api.powerBerry('carrera', 'Con la medalla de oro venía una baya de poder.'), 600);
        return true;
      }
      case 'playa': all(4); G.bag.coral = (G.bag.coral || 0) + 1; say('Samuel', '¡Día del Mar! Todo el pueblo se baña hoy en el río y en la playa. Encontré este coral para ti.', [{ t: '¡Al agua!', f: done }], por('samuel')); return true;
      case 'cocina': {
        const dishes = Object.keys(G.bag).filter(k => G.bag[k] > 0 && REC[k]).sort((a, b) => REC[b].sell - REC[a].sell);
        if (!dishes.length) { say('Doña Inés', '¡Bienvenido al Concurso de Cocina! Trae un plato en tu mochila para participar. Aprende recetas en el canal de cocina.', [{ t: 'Otra vez será', f: done }], por('ines')); return true; }
        const d = dishes[0]; G.bag[d]--; prize('ines', `El jurado probó tu ${REC[d].n}…`, REC[d].sell + Math.random() * 150, [400, 200]); return true;
      }
      case 'vacas': case 'ovejas': {
        const type = f.id === 'vacas' ? 'vaca' : 'oveja', best = G.animals.filter(a => a.type === type).sort((a, b) => b.aff - a.aff)[0];
        if (!best) { say('Julián', `Hoy es el ${f.n}. Compra ${type === 'vaca' ? 'una vaca' : 'una oveja'} y cuídala mucho para el próximo año.`, [{ t: 'Entendido', f: done }], por('julian')); return true; }
        best.aff = Math.min(100, best.aff + 10); prize('julian', `${best.name} está preciosa. El jurado la revisó con lupa…`, best.aff, [80, 50]); return true;
      }
      case 'pesca': {
        const n = (G.bag.pezS || 0) + (G.bag.pezM || 0) * 2 + (G.bag.pezL || 0) * 4;
        prize('tomas', `Torneo de pesca: contamos los peces de tu mochila (los grandes valen más). Sumaste ${n} puntos…`, n, [10, 4]); return true;
      }
      case 'calabazas': {
        const treat = ['pastel', 'pastelF', 'pan', 'fresa', 'jugo', 'palomitas', 'mermelada'].find(k => (G.bag[k] || 0) > 0);
        if (treat) { G.bag[treat]--; api.addFr('pablo', 12); say('Pablo', `¡Dulce o truco! ¿Me das ${api.itemName(treat).toLowerCase()}? ¡Sííí! Eres el mejor.`, [{ t: '¡Feliz noche!', f: done }], por('pablo')); }
        else { api.addFr('pablo', -2); say('Pablo', '¡Dulce o truco! ¿No tienes nada dulce? Entonces… ¡truco! (Te llenó los bolsillos de hojas secas.)', [{ t: 'Jaja, perdón', f: done }], por('pablo')); }
        return true;
      }
      case 'nieve': { all(3); const score = Object.values(G.fr).reduce((a, b) => a + b, 0) / 20 + Math.random() * 40; prize('carmen', 'Hiciste un muñeco de nieve con bufanda y sombrero. Los vecinos votaron…', score, [60, 35]); return true; }
      case 'gallinas': { const n = G.hens.length + (G.hens.filter(h => h.fed).length); prize('ernesto', `Concurso de gallinas: trajiste a tus ${G.hens.length} gallinas…`, n + Math.random() * 3, [8, 4]); return true; }
      case 'finano': all(4); api.fireworks(25); say('Padre Ramiro', 'Diez, nueve, ocho… ¡Feliz fin de año! Gracias por un año más en Valle Sereno. Que el próximo sea aún mejor.', [{ t: '¡Salud!', f: done }], por('ramiro')); return true;
    }
    return false;
  }

  /* ----- dibujo ----- */
  function drawScene(scene, list, dImg, shadow, now, dt) {
    const t = now / 1000, G = api.G;
    if (scene === 'hill') {
      list.push({ y: 10 * T, sh: [P4ART.hut, 3 * T - 6, 10 * T - 38, 10 * T - 1], f: () => { shadow(4 * T + 8, 10 * T - 1, 30); dImg(P4ART.hut, 3 * T - 6, 10 * T - 38); } });
      PD.sprites.forEach((sp, i) => { if (hired(sp.id) && G.min < 18 * 60) return; const x = (3 + i * 1.3) * T + 4 + Math.sin(t * .8 + i) * 6, y = 10 * T + 10, img = P4ART.sprites[sp.id][Math.floor(t * 3 + i) % 2]; list.push({ y: y + 2, f: () => { shadow(x, y + 3, 6); dImg(img, x - 5, y - 10 + Math.round(Math.abs(Math.sin(t * 4 + i)) * -2)); } }); });
      if (apparition) {
        apparition.t += dt; const a = apparition, k = Math.min(1, a.t * 2), out = a.t > 3.5;
        if (a.kind === 'diosa') list.push({ y: 999, f: () => { api.ctx.globalAlpha = out ? Math.max(0, 1 - (a.t - 3.5) * 2) : k; dImg(P4ART.goddess[Math.floor(t * 3) % 2], a.x - 9, a.y - 28 - Math.round(k * 4)); api.ctx.globalAlpha = 1; if (Math.random() < .3) api.emit('spark', a.x + (Math.random() - .5) * 20, a.y - 20, 1); } });
        else list.push({ y: 999, f: () => { const img = P4ART.icons.kappa; api.ctx.save(); api.ctx.globalAlpha = out ? Math.max(0, 1 - (a.t - 3.5) * 2) : k; api.ctx.drawImage(img, 8, 6, 24, 20, Math.round(a.x - 8), Math.round(a.y - 10 - k * 3), 16, 13); api.ctx.restore(); } });
        if (a.t > 4) apparition = null;
      }
    }
    if (scene === 'farm' && G.min >= 6 * 60 && G.min < 12 * 60) {
      PD.sprites.forEach((sp, i) => {
        if (!hired(sp.id)) return;
        const px = sp.id === 'trebol' ? (19 + 2 * Math.sin(t * .3)) * T : (4 + i * 5 + 3 * Math.sin(t * .25 + i)) * T, py = sp.id === 'trebol' ? 11 * T : (10 + i * 2 + 1.5 * Math.cos(t * .2 + i)) * T;
        const img = P4ART.sprites[sp.id][Math.floor(t * 5) % 2];
        list.push({ y: py + 2, f: () => { shadow(px, py + 3, 6); dImg(img, px - 5, py - 10); if (Math.random() < .04) api.emit(sp.id === 'gota' ? 'water' : sp.id === 'chispa' ? 'spark' : 'weed', px, py, 3); } });
      });
    }
  }
  function drawHouse(list, dImg, now) {
    if ((api.G.house || 0) < 2) return;
    const img = P4ART.stove[Math.floor(now / 250) % 2];
    list.push({ y: 4 * T - 2, f: () => dImg(img, 8 * T, 3 * T - 6) });
  }

  return {
    kitchen, tv, hutMenu, giveSprite, mineFind, cost, toolName, pray, weather, offer, festival, drawScene, drawHouse,
    houseTile(x, y, k) { return (api.G.house || 0) >= 2 && x === 8 && y === 3 ? 'K' : k; },
    icons() { const o = {}; for (const k in P4ART.icons) o[k] = SPR.url(P4ART.icons[k], 3); for (const sp of PD.sprites) o['spr_' + sp.id] = SPR.url(P4ART.sprites[sp.id][0], 4); return o; },
    day(lines) {
      const G = api.G, s = S();
      if (G.storm) lines.unshift(G.storm === 'tifon' ? '🌀 <b>¡Hay un tifón!</b> El viento no te deja salir de casa. Descansa hoy.' : '❄️ <b>¡Hay una ventisca!</b> No se puede salir de casa. Descansa hoy.');
      else if (s.stormed) { const r = stormDebris(); lines.push(`La tormenta dejó ${r.n} ramas y malezas en tu campo${r.dead ? ` y arruinó ${r.dead} cultivos` : ''}.`); }
      s.stormed = !!G.storm;
      if (!G.storm) workDay(lines);
      if (G.tomorrowStorm) lines.push(`⚠️ El canal del clima anuncia ${G.tomorrowStorm === 'tifon' ? 'un tifón' : 'una ventisca'} para mañana.`);
    },
    blockedExit() { const G = api.G; return G.storm ? (G.storm === 'tifon' ? 'Afuera ruge el tifón. Es peligroso salir hoy.' : 'La ventisca no deja ver nada. Mejor quédate en casa.') : null; },
    wname(w) { const G = api.G; return G.storm ? (G.storm === 'tifon' ? 'Tifón' : 'Ventisca') : null; },
    weatherIcon() { const G = api.G; return G.storm || null; },
    ach: { chef: () => (S().cooked || 0) >= 10, duendes: () => (api.G.stats.hired || 0) >= 1, bendita: () => (S().blessed || []).length >= 1, fiestero: () => (api.G.stats.fests || 0) >= 12 }
  };
}
