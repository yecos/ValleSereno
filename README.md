# Valle Sereno

Juego de granja en pixel art, inspirado en los clásicos del género. Hecho con TypeScript + Vite, sin motor externo: todo el arte y la música se generan con código.

## Desarrollo

```bash
npm install
npm run dev       # servidor local con recarga
npm run build     # compila a dist/
```

## Estructura

| Carpeta | Contenido |
|---|---|
| `src/data/` | Contenido como datos (JSON): cultivos, herramientas, objetos, vecinos y diálogos, festivales, logros, misiones, mejoras. Agregar contenido = editar estos archivos. |
| `src/art/` | Arte en pixel art generado por código (sprites, árboles, edificios, animales, íconos, marcos de interfaz). |
| `src/audio/` | Música chiptune por estación y efectos sintetizados (Web Audio). |
| `src/game/core.ts` | Núcleo: mundo, reglas, interfaz y dibujo. Se dividirá en sistemas en próximas versiones. |
| `src/platform/` | Capa de plataforma: guardado, logros y pantalla completa para web o escritorio/Steam. |
| `desktop/` | App de escritorio con Electron y puente a Steamworks (logros, guardado en archivo). |

## Camino a Steam

1. Dividir `core.ts` en sistemas (mundo, entidades, interfaz, guardado) y pasar textos a `src/i18n/` para traducir al inglés.
2. Arte final en hojas de sprites (Aseprite) con el mismo motor.
3. Empaquetar con Electron (`npm i -D electron steamworks.js`, `npm run desktop`) y electron-builder.
4. Steamworks: App ID, logros (los ids de `achievements.json`), guardado en la nube, página de tienda.

Controles: pantalla táctil, teclado (flechas/WASD, Z usar, X/Q/E herramienta, C bolsa, F pantalla completa) o mando.
