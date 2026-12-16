// Utilidades de dibujo en alta resolución (lienzos a 3x). Todo es código: se puede ajustar paleta y formas.
export const HD = 3;

export const rng = (seed) => {
  let s = seed >>> 0 || 1;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
};

export const canvas = (w, h) => {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  cv.hd = HD;
  const ctx = cv.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  return [cv, ctx];
};

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const toHex = (a) => "#" + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
export const mix = (a, b, t) => {
  const x = hex(a), y = hex(b);
  return toHex(x.map((v, i) => v + (y[i] - v) * t));
};
export const shade = (c, t) => mix(c, "#2a1530", t);
export const light = (c, t) => mix(c, "#fff2c8", t);

export const rect = (g, x, y, w, h, c) => ((g.fillStyle = c), g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)));

export const poly = (g, pts, c) => {
  g.fillStyle = c;
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fill();
};

export const disc = (g, cx, cy, r, c) => {
  g.fillStyle = c;
  for (let y = -r; y <= r; y++) {
    const w = Math.floor(Math.sqrt(r * r - y * y) + 0.5);
    g.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2 + 1, 1);
  }
};

// Superficie con degradado vertical por bandas (sin suavizado): da volumen sin perder el aspecto pixel.
export const gradient = (g, x, y, w, h, top, bottom, bands = 6) => {
  for (let i = 0; i < bands; i++) rect(g, x, y + (h * i) / bands, w, h / bands + 1, mix(top, bottom, i / (bands - 1 || 1)));
};

// Tejas de arcilla sobre un polígono: hileras con desfase, luz arriba-izquierda y sombra bajo cada teja.
export const tileFill = (g, pts, opts) => {
  const { x0, y0, x1, y1, tw = 15, th = 11, colors, rand } = opts;
  g.save();
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.clip();
  rect(g, x0, y0, x1 - x0, y1 - y0, shade(colors[0], 0.35));
  let row = 0;
  for (let y = y0; y < y1 + th; y += th, row++) {
    for (let x = x0 - (row % 2 ? tw / 2 : 0); x < x1 + tw; x += tw) {
      const c = colors[Math.floor(rand() * colors.length)];
      rect(g, x + 1, y, tw - 1, th - 1, c);
      rect(g, x + 2, y, tw - 4, 2, light(c, 0.35));
      rect(g, x + 1, y + th - 4, tw - 1, 2, shade(c, 0.22));
      rect(g, x + 1, y + th - 2, tw - 1, 1, shade(c, 0.5));
      rect(g, x + 1, y, 1, th - 2, light(c, 0.12));
      rect(g, x + tw - 2, y + 2, 1, th - 5, shade(c, 0.28));
    }
  }
  g.restore();
};

// Contorno selectivo: cada píxel del borde toma una versión oscura y cálida del color vecino.
export const outline = (cv, t = 0.62) => {
  const w = cv.width, h = cv.height;
  const src = cv.getContext("2d").getImageData(0, 0, w, h);
  const [out, o] = canvas(w, h);
  const dst = o.createImageData(w, h);
  const A = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : src.data[(y * w + x) * 4 + 3]);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (src.data[i + 3] > 0) {
        dst.data.set(src.data.subarray(i, i + 4), i);
        continue;
      }
      let r = 0, gg = 0, b = 0, n = 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        if (A(x + dx, y + dy) > 0) {
          const j = ((y + dy) * w + x + dx) * 4;
          r += src.data[j]; gg += src.data[j + 1]; b += src.data[j + 2]; n++;
        }
      }
      if (!n) continue;
      dst.data[i] = (r / n) * (1 - t) + 42 * t * 0.9;
      dst.data[i + 1] = (gg / n) * (1 - t) + 22 * t * 0.9;
      dst.data[i + 2] = (b / n) * (1 - t) + 30 * t * 0.9;
      dst.data[i + 3] = 255;
    }
  o.putImageData(dst, 0, 0);
  o.drawImage(cv, 0, 0);
  return out;
};

export const ell = (g, cx, cy, rx, ry, c) => {
  g.fillStyle = c;
  for (let y = -ry; y <= ry; y++) {
    const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry))) + 0.5);
    g.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2, 1);
  }
};
