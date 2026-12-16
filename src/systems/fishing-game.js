// Minijuego de pesca: mantén el anzuelo sobre el pez. Lógica pura (sin DOM ni STATE).
// Posiciones y progreso en 0..1. Cada toque da un impulso hacia arriba; la gravedad lo baja.

const DIFFICULTY = {
  pezS: { zone: 0.34, speed: 0.55, drain: 0.12 },
  pezM: { zone: 0.28, speed: 0.8, drain: 0.16 },
  pezL: { zone: 0.25, speed: 0.95, drain: 0.18 },
};
const FILL = 0.3;
const GRAVITY = 0.9;
const TAP_IMPULSE = 0.55;

export function createReel(kind, rng = Math.random) {
  const d = DIFFICULTY[kind] || DIFFICULTY.pezS;
  return { kind, d, hook: 0.2, vel: 0, fish: 0.5, target: 0.5, retarget: 0, progress: 0.3, rng };
}

export function tapReel(r) {
  r.vel = Math.min(r.vel + TAP_IMPULSE, 0.9);
}

/** Avanza dt segundos. Devuelve 'win', 'lose' o null. */
export function stepReel(r, dt) {
  r.vel -= GRAVITY * dt;
  r.hook += r.vel * dt;
  if (r.hook < 0) { r.hook = 0; r.vel = 0; }
  if (r.hook > 1 - r.d.zone) { r.hook = 1 - r.d.zone; r.vel = 0; }
  r.retarget -= dt;
  if (r.retarget <= 0) { r.target = r.rng(); r.retarget = 0.5 + r.rng() * 1.1; }
  const dir = Math.sign(r.target - r.fish);
  r.fish += dir * Math.min(Math.abs(r.target - r.fish), r.d.speed * dt);
  const inside = r.fish >= r.hook && r.fish <= r.hook + r.d.zone;
  r.progress += (inside ? FILL : -r.d.drain) * dt;
  if (r.progress >= 1) return 'win';
  if (r.progress <= 0) return 'lose';
  return null;
}
