// Utilidades de color y la constante de contorno.
// Extraído de main.js sin cambios de lógica; nombres aún minificados.

const ns = "#2b1a10";
function it(l) {
  const c = parseInt(l.slice(1), 16);
  return [(c >> 16) & 255, (c >> 8) & 255, c & 255];
}
function ct(l) {
  return (
    "#" +
    l
      .map((c) =>
        Math.max(0, Math.min(255, Math.round(c)))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}
const be = (l, c = 0.72) => ct(it(l).map((T) => T * c)),
  ke = (l, c = 0.3) => ct(it(l).map((T) => T + (255 - T) * c));
function st(l, c = 0.75) {
  const T = parseInt(l.slice(1), 16);
  return (
    "#" +
    [(T >> 16) & 255, (T >> 8) & 255, T & 255]
      .map((M) =>
        Math.round(M * c)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}
function No(l, c = 0.3) {
  const T = parseInt(l.slice(1), 16);
  return (
    "#" +
    [(T >> 16) & 255, (T >> 8) & 255, T & 255]
      .map((M) =>
        Math.round(M + (255 - M) * c)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

export { No, be, ct, it, ke, ns, st };
