# Estructura propuesta (pendiente de aprobar)

Hoy: un solo JS minificado de ~258 KB (≈291 funciones, ≈105 clases, sin assets
externos: sprites y sonido se generan por código) + 1 CSS de 18 KB.

Objetivo: proyecto Vite con módulos ES y datos separados de la lógica.

    valle-sereno/
      index.html
      package.json, vite.config.js
      src/
        main.js              arranque y bucle principal
        core/                bucle, input (teclado/táctil/mando), cámara, estado, guardado
        world/               mapa, tiles, estaciones/clima, reloj
        entities/            jugador, NPC, animales, cultivos
        systems/             cultivo, herramientas, tienda, misiones, relaciones, logros
        render/              sprites procedurales, paleta, canvas
        audio/               música y efectos (AudioContext)
        ui/                  HUD, diálogos, bolsa, menús (DOM)
        data/                objetos, cultivos, NPC, diálogos, misiones (JSON/JS puro)
        styles/              base.css, hud.css, panels.css, controls.css
      public/
      legacy/dist/           original, solo referencia

Los nombres de módulos son una hipótesis: se confirman al leer el código
formateado, antes de mover nada.

## Mapa real del bundle (legacy/formatted/index.js, 12 839 líneas)
Formateado con Prettier 3 (solo espacios; sintaxis verificada con `node --check`).
Los identificadores de este archivo siguen minificados (`Pr`, `Ll`, `Za`…); en `src/` los de módulo ya se renombraron (ver `docs/GLOSARIO.md`).

| Líneas | Contenido | Destino propuesto |
| --- | --- | --- |
| 1–29 | polyfill modulepreload de Vite | se descarta |
| 30–2233 | `V`: motor de dibujo en canvas / sprites procedurales | `src/render/` |
| 2234–2614 | `Q`: opciones (`valle-sereno-opts`), audio y música | `src/audio/`, `src/core/options.js` |
| 2615–4345 | datos: cultivos, herramientas, misiones, objetos, minerales, NPC, festivales, mejoras, diálogos, logros, tiendas, recolección, mina, libros, romance (`Za`) | `src/data/*.js` (uno por clave de `Za`) |
| 4346–12838 | lógica: estado, mundo, entidades, UI/DOM, guardado, bucle (`requestAnimationFrame`) | `src/core`, `world`, `entities`, `systems`, `ui` |

Siguiente paso seguro: extraer `src/data/` (datos puros) y renombrar sus
identificadores; después render y audio; la lógica al final, de a un sistema.

## Progreso
- [x] Datos → `src/data/` (18 módulos + `index.js` que exporta `Za`). Comprobado en Node:
  el objeto resultante es idéntico al original. Probado en navegador: menú y partida nueva sin errores.
- [ ] Renombrar identificadores internos de `src/data/`.
- [x] Render → `src/render/sprites.js` (export `V`).
- [x] Audio y opciones → `src/audio/audio.js` (export `Q`; las opciones aún viven dentro, separarlas a `core/options.js` queda pendiente).
- [x] Lógica, parte 1 (de `main.js`): `render/color.js`, `render/character.js`, `render/furniture.js`,
  `render/title.js`, `world/interiors.js`, `world/farm-buildings.js`, `systems/romance.js`,
  `systems/phase4.js`, `platform/platform.js`. Imports/exports calculados por análisis de nombres; sin ciclos.
  `main.js` ahora solo importa `game.js`.
- [x] Lógica, parte 2: `game.js` (5 556 líneas) dividido por análisis de AST con resolución de ámbitos.
  Las 58 variables mutables del bloque pasaron a un objeto compartido `STATE` (`core/store.js`);
  el resto son funciones/constantes exportadas. Módulos: `world/generation`, `world/doors-and-sleep`,
  `world/scenes`, `core/save`, `core/loop-and-input`, `core/state`, `ui/dialogs`, `ui/panels`,
  `ui/building-menus`, `systems/interactions`, `systems/livestock`, `systems/farm`, `systems/tools`,
  `systems/mine-and-fishing`, `render/terrain`, `render/atmosphere`, `render/entities`, `render/scene`,
  `render/lighting`. `game.js` queda como arranque (~200 líneas).
- [x] Renombrado de identificadores de módulo: 203 nombres exportados y 58 propiedades de `STATE`
  (`STATE.e` → `STATE.game`, `Za` → `GAME_DATA`…). Hecho con análisis de AST y resolución de ámbitos, sin tocar
  variables locales con el mismo nombre. Tabla completa en `docs/GLOSARIO.md`.
- [x] `core/state.js` repartido: `constants`, `content`, `achievements`, `palette`, `canvas`, `caches`, `helpers`;
  el estado inicial de `STATE` vive ahora en `core/store.js`.
- [x] Renombradas también ~65 funciones exportadas más (tercera pasada; ya no queda ninguna función exportada con nombre minificado). Pendiente: nombres privados de `systems/phase4.js` y `systems/romance.js`, y variables
  locales/parámetros (`a`, `o`, `n`…) dentro de las funciones. Revisar que los nombres de módulos reflejen su contenido.
- [ ] Pendiente: pruebas de jugabilidad completas (tienda, dormir, estaciones, guardado/carga, mina, festivales).
