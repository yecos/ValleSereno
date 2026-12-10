// @ts-nocheck
// Valle Sereno — arte en pixel art generado con código
export const SPR: any = (() => {
  const K = '#2b1a10';
  function cnv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function fromMap(rows, pal) {
    const w = Math.max(...rows.map(r => r.length)), c = cnv(w, rows.length), x = c.getContext('2d');
    rows.forEach((r, y) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch === '.' || ch === ' ') continue; x.fillStyle = pal[ch] || '#f0f'; x.fillRect(i, y, 1, 1); } });
    return c;
  }
  function outline(c, col = K) {
    const o = cnv(c.width + 2, c.height + 2), x = o.getContext('2d'), s = cnv(c.width, c.height), sx = s.getContext('2d');
    sx.drawImage(c, 0, 0); sx.globalCompositeOperation = 'source-in'; sx.fillStyle = col; sx.fillRect(0, 0, s.width, s.height);
    for (const [a, b] of [[0, 1], [2, 1], [1, 0], [1, 2]]) x.drawImage(s, a, b);
    x.drawImage(c, 1, 1); return o;
  }
  function paint(w, h, fn) {
    const c = cnv(w, h), x = c.getContext('2d');
    const R = (a, b, ww, hh, col) => { x.fillStyle = col; x.fillRect(a, b, ww, hh); };
    fn(R, x); return c;
  }
  function disc(R, cx, cy, r, col) { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * .8) R(cx + x, cy + y, 1, 1, col); }
  function flip(c) { const o = cnv(c.width, c.height), x = o.getContext('2d'); x.translate(c.width, 0); x.scale(-1, 1); x.drawImage(c, 0, 0); return o; }
  function hash(x, y) { let h = x * 374761393 + y * 668265263; h = (h ^ h >>> 13) * 1274126177; return ((h ^ h >>> 16) >>> 0) / 4294967296; }

  /* ---------- personas ---------- */
  const FARMER = { k: K, h: '#e8892e', H: '#b65f1c', j: '#ffb35a', s: '#f5c79a', S: '#d99a6c', r: '#6b3d1e', e: K, b: '#3c66b8', B: '#2a4884', l: '#5f8de0', c: '#d8453a', C: '#a32e26', o: '#5a3418', y: '#ffd25a' };
  const ROSA = { ...FARMER, h: '#a8a09a', H: '#857b74', j: '#cdc5be', r: '#a8a09a', b: '#4f8a4a', B: '#376334', l: '#78b06c', c: '#8a4fa0', C: '#653a76', y: '#fff4d8' };
  const HEAD = {
    down: ['....kkkkkkkk....', '...khjjjhhhhk...', '..khhhhhhhhhhk..', '.kHHHHHHHHHHHHk.', '.kkrrssssssrrkk.', '..krsessssesrk..', '..krsessssesrk..', '..kSssssssssSk..', '...kSssCCssSk...', '....kkSSSSkk....'],
    up: ['....kkkkkkkk....', '...khhhhhhjhk...', '..khhhhhhhhhhk..', '.kHHHHHHHHHHHHk.', '.kkrrrrrrrrrrkk.', '..krrrrrrrrrrk..', '..krrrrrrrrrrk..', '..kSrrrrrrrrSk..', '...kSSrrrrSSk...', '....kkSSSSkk....'],
    side: ['.....kkkkkkk....', '....khhhjjhhk...', '...khhhhhhhhhk..', '...kHHHHHHHHHHHk', '...krrrrsssskkk.', '...krrrssssesk..', '...krrrssssesk..', '...kSrrsssssssk.', '....kSSssssCsk..', '.....kkSSSSkk...']
  };
  const TORSO = {
    down: ['...kkcccccckk...', '..kccbyccybcck..', '.kcckbbbbbbkcck.', '.kcCkbbllbbkCck.', '.kSskbbbbbbksSk.', '..kkkBbbbbBkkk..', '....kBBkkBBk....'],
    up: ['...kkcccccckk...', '..kccbccccbcck..', '.kcckbbbbbbkcck.', '.kcCkbbbbbbkCck.', '.kSskbbbbbbksSk.', '..kkkBbbbbBkkk..', '....kBBkkBBk....'],
    side: ['....kkcccckk....', '....kcbyccbk....', '....kbbcccbk....', '....kbbcCcbk....', '....kbbsSbbk....', '....kBbbbbBk....', '.....kBkkBk.....']
  };
  const LEGS = {
    stand: ['....kBk..kBk....', '....kBk..kBk....', '....koo..ook....', '....kkk..kkk....'],
    a: ['....kBk..kBk....', '....koo..kBk....', '....kkk..ook....', '.........kkk....'],
    b: ['....kBk..kBk....', '....kBk..koo....', '....ook..kkk....', '....kkk.........'],
    sstand: ['.....kBBBk......', '.....kBBBk......', '.....kooook.....', '.....kkkkkk.....'],
    sa: ['....kBk.kBk.....', '...kBk...kBk....', '..kook....kook..', '..kkk......kkk..']
  };
  function person(pal) {
    const out = {};
    for (const d of ['down', 'up', 'side']) {
      const head = fromMap(HEAD[d], pal), tor = fromMap(TORSO[d], pal);
      const legs = d === 'side' ? [LEGS.sstand, LEGS.sa, LEGS.sstand, LEGS.sa] : [LEGS.stand, LEGS.a, LEGS.stand, LEGS.b];
      out[d] = legs.map((lg, i) => {
        const c = cnv(16, 22), x = c.getContext('2d'), bob = i % 2;
        x.drawImage(fromMap(lg, pal), 0, 18); x.drawImage(tor, 0, 11 + bob); x.drawImage(head, 0, 1 + bob);
        return c;
      });
      if (d === 'side') out.left = out.side.map(flip);
    }
    out.right = out.side; return out;
  }

  /* ---------- animales ---------- */
  const HEN_P = { w: '#fffaf0', W: '#e0d4bc', r: '#e2412f', e: K, y: '#f3a43a' };
  const henA = outline(fromMap(['......rr...', '.....wwww..', '.....wwewyy', 'w...wwwwr..', 'ww.wwwwww..', 'wwwwwwwwW..', '.wWwwwwWW..', '..WWWWWW...', '...y..y....', '..yy.yy....'], HEN_P));
  const henB = outline(fromMap(['...........', '......rr...', '.....wwww..', 'w....wwewyy', 'ww.wwwwwr..', 'wwwwwwwwW..', '.wWwwwwWW..', '..WWWWWW...', '...y..y....', '..yy.yy....'], HEN_P));
  const hen = { right: [henA, henB], left: [flip(henA), flip(henB)] };
  const egg = outline(fromMap(['.ww.', 'wwww', 'wwwW', 'wwWW', '.WW.'], { w: '#fffaf0', W: '#e6dac2' }));

  /* ---------- herramientas ---------- */
  function diag(R, x0, y0, n, c1, c2) { for (let i = 0; i < n; i++) { R(x0 + i, y0 - i, 1, 1, c1); if (c2) R(x0 + i + 1, y0 - i, 1, 1, c2); } }
  const TOOLART = {
    azada: outline(paint(10, 10, R => { diag(R, 1, 9, 7, '#c48a52', '#8a5a32'); R(5, 0, 5, 2, '#c3c6cc'); R(8, 2, 2, 2, '#9b9ea6'); R(5, 0, 5, 1, '#e8eaee'); })),
    regadera: outline(paint(10, 9, R => { R(1, 3, 6, 5, '#4f93d6'); R(1, 3, 6, 1, '#8cc4f2'); R(1, 7, 6, 1, '#2f6aa6'); R(7, 4, 1, 2, '#4f93d6'); R(8, 3, 1, 1, '#4f93d6'); R(9, 2, 1, 1, '#4f93d6'); R(2, 1, 4, 1, '#2f6aa6'); R(2, 1, 1, 3, '#2f6aa6'); R(5, 1, 1, 3, '#2f6aa6'); })),
    martillo: outline(paint(10, 10, R => { diag(R, 1, 9, 6, '#c48a52', '#8a5a32'); R(4, 0, 6, 3, '#7d7f86'); R(4, 0, 6, 1, '#c3c6cc'); R(4, 2, 6, 1, '#55575d'); })),
    semillas: outline(paint(9, 9, R => { R(1, 3, 7, 6, '#d9b680'); R(1, 3, 7, 1, '#f0d4a0'); R(1, 8, 7, 1, '#b08a52'); R(2, 1, 5, 2, '#d9b680'); R(3, 2, 3, 1, '#8a5a32'); R(3, 5, 3, 2, '#5aa83a'); })),
    mano: outline(paint(9, 9, R => { R(1, 3, 6, 5, '#f5c79a'); R(1, 7, 6, 1, '#d99a6c'); R(1, 1, 1, 3, '#f5c79a'); R(3, 0, 1, 4, '#f5c79a'); R(5, 1, 1, 3, '#f5c79a'); R(7, 4, 2, 2, '#f5c79a'); }))
  };

  /* ---------- terreno y objetos ---------- */
  const SEASON_TREE = [
    ['#2d6e30', '#3f9443', '#6cc05a'], ['#25622a', '#358a3a', '#58b04c'],
    ['#a8481a', '#d9702a', '#f2a84a'], ['#3e5a48', '#5a7a64', '#f4f8fb']
  ];
  const trees = SEASON_TREE.map((c, s) => outline(paint(26, 32, R => {
    R(11, 20, 5, 11, '#6b4224'); R(11, 20, 2, 11, '#8a5a32'); R(10, 29, 7, 2, '#5a3418');
    disc(R, 13, 12, 11, c[0]); disc(R, 12, 10, 9, c[1]); disc(R, 9, 7, 4, c[2]);
    disc(R, 18, 13, 3, c[1]); disc(R, 6, 15, 3, c[1]);
    if (s === 3) { disc(R, 12, 5, 5, '#ffffff'); disc(R, 18, 9, 2, '#ffffff'); }
    for (let i = 0; i < 9; i++) R(4 + Math.floor(hash(i, s) * 18), 4 + Math.floor(hash(s, i) * 16), 1, 1, s === 3 ? '#ffffff' : c[2]);
  })));
  const rock = outline(paint(14, 11, R => { disc(R, 7, 6, 5, '#8c8f97'); disc(R, 6, 5, 4, '#a5a8b0'); disc(R, 5, 4, 2, '#c8cbd2'); R(1, 9, 12, 2, '#6d7077'); R(9, 7, 3, 2, '#6d7077'); }));
  const weeds = [0, 1, 2, 3].map(s => outline(paint(14, 12, R => {
    const c = s === 2 ? ['#9a8a2a', '#c8b84a'] : s === 3 ? ['#7a8a7a', '#c8d4c8'] : ['#2f7a2a', '#5aaa3a'];
    R(2, 5, 2, 7, c[0]); R(5, 2, 2, 10, c[0]); R(8, 1, 2, 11, c[0]); R(11, 4, 2, 8, c[0]);
    R(2, 5, 1, 2, c[1]); R(5, 2, 1, 3, c[1]); R(8, 1, 1, 3, c[1]); R(11, 4, 1, 2, c[1]); R(3, 9, 9, 3, c[0]);
  })));
  const bush = [0, 1, 2, 3].map(s => outline(paint(16, 13, R => {
    const c = SEASON_TREE[s];
    disc(R, 8, 7, 6, c[0]); disc(R, 7, 6, 5, c[1]); disc(R, 5, 4, 2, c[2]);
    if (s < 2) for (const [x, y] of [[4, 8], [10, 5], [11, 9]]) R(x, y, 2, 2, s ? '#3a5ad8' : '#e2412f');
    if (s === 3) disc(R, 7, 3, 3, '#ffffff');
  })));
  const flowers = ['#ff7aa8', '#ffd25a', '#9ab8ff', '#ffffff'].map(col => paint(12, 10, R => {
    R(2, 4, 1, 6, '#3f9443'); R(6, 3, 1, 7, '#3f9443'); R(9, 5, 1, 5, '#3f9443');
    for (const [x, y] of [[2, 3], [6, 2], [9, 4]]) { R(x - 1, y, 3, 1, col); R(x, y - 1, 1, 3, col); R(x, y, 1, 1, '#ffd25a'); }
  }));
  const fence = outline(paint(16, 12, R => {
    R(0, 3, 16, 2, '#c48a52'); R(0, 8, 16, 2, '#c48a52'); R(0, 3, 16, 1, '#e0aa70');
    for (const x of [1, 11]) { R(x, 0, 4, 12, '#a06a38'); R(x, 0, 4, 1, '#d9a46a'); R(x + 3, 1, 1, 11, '#7a4a26'); }
  }));
  const lamp = outline(paint(8, 26, R => {
    R(3, 8, 2, 17, '#4a4a52'); R(1, 24, 6, 2, '#4a4a52'); R(1, 0, 6, 1, '#4a4a52'); R(0, 1, 8, 1, '#4a4a52');
    R(1, 2, 6, 5, '#ffe7a0'); R(1, 2, 1, 5, '#4a4a52'); R(6, 2, 1, 5, '#4a4a52'); R(1, 7, 6, 1, '#4a4a52');
  }));
  const bin = outline(paint(16, 15, R => {
    R(0, 5, 16, 10, '#c23a26'); R(0, 5, 16, 1, '#e8553a'); for (let i = 3; i < 16; i += 4) R(i, 6, 1, 9, '#a32e1c');
    R(0, 0, 16, 5, '#d8453a'); R(0, 0, 16, 1, '#f07a5a'); R(0, 4, 16, 1, '#8a2216'); R(6, 1, 4, 3, '#ffd25a'); R(7, 2, 2, 1, '#fff4c0');
  }));

  /* ---------- cultivos ---------- */
  const G1 = '#2f7a2a', G2 = '#4caf3c', G3 = '#86d65e';
  function cropSprite(type, st, def, dead) {
    const tall = def.kind === 'corn';
    const c = paint(16, tall ? 24 : 16, (R) => {
      const o = tall ? 8 : 0;
      if (dead) { R(7, 5 + o, 2, 9, '#7a5a3a'); R(4, 7 + o, 3, 1, '#7a5a3a'); R(9, 9 + o, 3, 1, '#7a5a3a'); return; }
      if (st === 1) { R(7, 9 + o, 2, 4, G1); R(4, 7 + o, 3, 2, G2); R(3, 8 + o, 1, 1, G2); R(9, 7 + o, 3, 2, G2); R(12, 8 + o, 1, 1, G2); R(5, 7 + o, 1, 1, G3); R(10, 7 + o, 1, 1, G3); return; }
      if (st === 2) { R(7, 9 + o, 2, 5, G1); disc(R, 5, 9 + o, 2, G2); disc(R, 11, 9 + o, 2, G2); disc(R, 8, 6 + o, 2, G2); R(4, 8 + o, 1, 1, G3); R(10, 8 + o, 1, 1, G3); R(7, 5 + o, 1, 1, G3); return; }
      if (def.kind === 'grass') {
        const hh = st === 4 ? 13 : 9;
        for (const [x, d] of [[2, 2], [4, 0], [6, 3], [8, 1], [10, 2], [12, 0], [5, 4], [9, 4]]) { const h = hh - d; R(x, 15 - h, 1, h, G1); R(x + 1, 15 - h + 1, 1, h - 1, G2); R(x, 15 - h, 1, 2, st === 4 ? '#b8d860' : G3); }
        return;
      }
      if (def.kind === 'root') {
        R(4, 3, 2, 9, G2); R(7, 1, 2, 11, G1); R(10, 3, 2, 9, G2); R(5, 2, 1, 4, G3); R(8, 0, 1, 4, G3); R(11, 2, 1, 4, G3);
        if (st === 4) { disc(R, 8, 12, 3, def.col); R(5, 13, 7, 2, def.col2); R(6, 10, 2, 2, '#ffffffaa'); }
        else { R(5, 12, 6, 2, '#7a4a26'); }
        return;
      }
      if (def.kind === 'vine') {
        R(7, 0, 2, 15, '#b08048'); R(7, 0, 1, 15, '#d0a068');
        for (const [x, y] of [[4, 5], [11, 4], [5, 10], [11, 10]]) { disc(R, x, y, 3, G1); disc(R, x - 1, y - 1, 2, G2); }
        if (st === 4) for (const [x, y] of [[4, 7], [11, 8], [6, 12]]) {
          if (def.long) { R(x - 1, y - 2, 3, 6, def.col); R(x - 1, y + 3, 3, 1, def.col2); R(x - 1, y - 2, 1, 2, '#ffffff88'); }
          else { disc(R, x, y, 2, def.col); R(x - 1, y - 1, 1, 1, '#ffffffaa'); R(x - 1, y + 2, 3, 1, def.col2); }
        }
        return;
      }
      // maíz
      R(7, 1, 2, 22, G1); R(8, 1, 1, 22, G2);
      R(2, 10, 5, 2, G2); R(1, 9, 2, 1, G2); R(9, 14, 5, 2, G2); R(13, 13, 2, 1, G2); R(3, 18, 4, 2, G1); R(9, 6, 4, 2, G1);
      R(6, 0, 4, 2, '#d9c070');
      if (st === 4) { R(10, 7, 3, 7, def.col); R(10, 7, 1, 7, def.col2); R(11, 6, 1, 1, '#f5f0c0'); R(12, 13, 2, 3, G2); }
    });
    return st === 0 ? c : outline(c);
  }
  const cropCache = {};
  function crop(type, st, def, dead) { const k = type + st + (dead ? 'd' : ''); return cropCache[k] || (cropCache[k] = cropSprite(type, st, def, dead)); }
  function cropIcon(def) {
    return outline(paint(12, 12, R => {
      if (def.kind === 'corn') { R(4, 1, 4, 10, def.col); R(4, 1, 1, 10, def.col2); R(2, 6, 2, 5, G2); R(8, 6, 2, 5, G2); return; }
      if (def.long) { R(3, 2, 6, 9, def.col); R(4, 1, 4, 1, def.col); R(3, 10, 6, 1, def.col2); R(4, 3, 1, 3, '#ffffff88'); R(5, 0, 2, 2, G1); return; }
      if (def.kind === 'root') { R(4, 0, 1, 4, G2); R(6, 0, 1, 4, G1); R(8, 1, 1, 3, G2); }
      else { R(5, 1, 2, 2, G1); R(3, 2, 6, 1, G2); }
      disc(R, 6, 7, 4, def.col); R(3, 9, 7, 2, def.col2); R(4, 5, 2, 2, '#ffffffaa');
    }));
  }

  /* ---------- edificios ---------- */
  function house(season) {
    return outline(paint(88, 64, R => {
      R(6, 30, 76, 34, '#e8c48a'); for (let y = 33; y < 62; y += 4) R(6, y, 76, 1, '#c9a06a');
      R(6, 30, 3, 34, '#a06a38'); R(79, 30, 3, 34, '#a06a38'); R(6, 60, 76, 4, '#8a8a8a'); for (let x = 8; x < 82; x += 6) R(x, 61, 1, 3, '#6d6d6d');
      // techo
      for (let y = 4; y <= 31; y++) { const t = (y - 4) / 27, x0 = Math.round(16 - 16 * t), x1 = Math.round(72 + 16 * t); R(x0, y, x1 - x0, 1, (Math.floor((y - 4) / 3) % 2) ? '#c23a26' : '#d6442e'); }
      for (let y = 7; y < 31; y += 3) for (let x = 2 + (y % 2) * 4; x < 86; x += 8) R(x, y, 1, 2, '#a32e1c');
      R(14, 3, 60, 2, '#8a2216'); R(0, 31, 88, 2, '#8a2216');
      if (season === 3) { for (let y = 3; y < 14; y++) { const t = (y - 4) / 27, x0 = Math.round(16 - 16 * t), x1 = Math.round(72 + 16 * t); R(x0, y, x1 - x0, 1, '#f4f8fb'); } R(0, 29, 88, 2, '#f4f8fb'); }
      R(62, 0, 9, 14, '#9a5a40'); R(62, 0, 9, 2, '#6b3a28'); R(65, 4, 3, 1, '#7a4430'); R(63, 8, 3, 1, '#7a4430');
      // puerta
      R(36, 42, 16, 22, '#5a3418'); R(38, 44, 12, 20, '#8a5a32'); R(38, 52, 12, 1, '#6b4224'); R(40, 46, 8, 4, '#9fd8f2'); R(47, 54, 2, 2, '#ffd25a');
      R(34, 62, 20, 2, '#b0a090');
      // ventanas
      for (const wx of [12, 62]) {
        R(wx, 38, 16, 14, '#5a3418'); R(wx + 2, 40, 12, 10, '#9fd8f2'); R(wx + 2, 40, 5, 4, '#d6f0fb'); R(wx + 7, 40, 2, 10, '#5a3418'); R(wx + 2, 44, 12, 2, '#5a3418');
        R(wx - 1, 52, 18, 4, '#8a5a32'); for (let i = 0; i < 5; i++) R(wx + 1 + i * 3, 50, 2, 2, ['#ff7aa8', '#ffd25a', '#ff7aa8', '#ffffff', '#ffd25a'][i]);
      }
    }));
  }
  function shopBack() {
    return outline(paint(52, 30, R => {
      R(2, 6, 4, 24, '#6b4224'); R(46, 6, 4, 24, '#6b4224'); R(6, 12, 40, 18, '#8a5a32'); for (let x = 8; x < 46; x += 5) R(x, 12, 1, 18, '#74482a');
      for (let i = 0; i < 52; i += 8) { R(i, 0, 8, 10, (i / 8) % 2 ? '#fff4d8' : '#2f8a5a'); R(i + 2, 10, 4, 2, (i / 8) % 2 ? '#fff4d8' : '#2f8a5a'); }
      R(0, 9, 52, 1, '#1f6a44');
    }));
  }
  function shopFront() {
    return outline(paint(52, 16, R => {
      R(0, 0, 52, 16, '#c48a52'); R(0, 0, 52, 2, '#e0aa70'); for (let x = 4; x < 52; x += 8) R(x, 3, 1, 13, '#a06a38');
      const cols = [['#e2412f', '#a82a1c'], ['#f3cc3a', '#c99a1a'], ['#f6f1fa', '#b06ad0'], ['#ef8a2a', '#c0601a'], ['#3f9a3a', '#2a6e27']];
      cols.forEach((c, i) => { R(3 + i * 10, 5, 8, 9, '#8a5a32'); R(4 + i * 10, 3, 6, 3, c[0]); R(5 + i * 10, 2, 2, 2, c[0]); R(4 + i * 10, 5, 6, 1, c[1]); });
    }));
  }

  /* ---------- íconos de interfaz ---------- */
  const ICONS = {
    sol: outline(paint(12, 12, R => { disc(R, 6, 6, 3, '#ffcc33'); for (const [x, y] of [[6, 0], [6, 11], [0, 6], [11, 6], [2, 2], [10, 2], [2, 10], [10, 10]]) R(x, y, 1, 1, '#ffcc33'); R(5, 5, 2, 2, '#fff3a0'); })),
    lluvia: outline(paint(12, 12, R => { disc(R, 4, 4, 3, '#c8d4e4'); disc(R, 8, 4, 3, '#c8d4e4'); R(2, 5, 9, 2, '#a8b4c4'); for (const x of [3, 6, 9]) R(x, 9, 1, 2, '#4f93d6'); })),
    nieve: outline(paint(12, 12, R => { R(5, 0, 2, 12, '#ffffff'); R(0, 5, 12, 2, '#ffffff'); R(2, 2, 2, 2, '#ffffff'); R(8, 2, 2, 2, '#ffffff'); R(2, 8, 2, 2, '#ffffff'); R(8, 8, 2, 2, '#ffffff'); })),
    s0: outline(paint(12, 12, R => { for (const [x, y] of [[6, 2], [3, 5], [9, 5], [4, 9], [8, 9]]) disc(R, x, y, 2, '#ff8ab8'); disc(R, 6, 6, 1, '#ffd25a'); })),
    s1: outline(paint(12, 12, R => { disc(R, 6, 6, 4, '#ffb020'); disc(R, 6, 6, 2, '#ffd860'); })),
    s2: outline(paint(12, 12, R => { for (let y = 0; y < 10; y++) R(6 - Math.min(y, 9 - y) / 1.6 | 0, y, (Math.min(y, 9 - y) / 1.6 | 0) * 2 + 1, 1, '#e07a2a'); R(6, 9, 1, 3, '#7a4a26'); R(6, 1, 1, 8, '#b0501a'); })),
    s3: outline(paint(12, 12, R => { R(5, 0, 2, 12, '#cfe8ff'); R(0, 5, 12, 2, '#cfe8ff'); R(2, 2, 2, 2, '#cfe8ff'); R(8, 2, 2, 2, '#cfe8ff'); R(2, 8, 2, 2, '#cfe8ff'); R(8, 8, 2, 2, '#cfe8ff'); })),
    feed: outline(paint(12, 12, R => { R(2, 3, 8, 9, '#c9a06a'); R(2, 3, 8, 1, '#e0c08a'); R(3, 1, 6, 2, '#a07040'); R(4, 6, 4, 3, '#f3cc3a'); })),
    huevo: outline(paint(10, 12, R => { disc(R, 5, 7, 4, '#fffaf0'); R(3, 2, 4, 2, '#fffaf0'); R(2, 9, 6, 2, '#e6dac2'); R(3, 5, 1, 2, '#ffffff'); }))
  };
  function url(c, scale = 3) { const o = cnv(c.width * scale, c.height * scale), x = o.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, o.width, o.height); return o.toDataURL(); }

  return { cnv, paint, disc, outline, flip, hash, person, FARMER, ROSA, hen, egg, TOOLART, trees, rock, weeds, bush, flowers, fence, lamp, bin, crop, cropIcon, house, shopBack, shopFront, ICONS, url };
})();
