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
| `src/game/core.ts` | Núcleo: escenas (granja y pueblo, casa, colina, playa, mina), reglas, interfaz y dibujo. Se dividirá en sistemas en próximas versiones. |
| `src/platform/` | Capa de plataforma: guardado, logros y pantalla completa para web o escritorio/Steam. |
| `desktop/` | App de escritorio con Electron y puente a Steamworks (logros, guardado en archivo). |

## Camino a Steam

1. Dividir `core.ts` en sistemas (mundo, entidades, interfaz, guardado) y pasar textos a `src/i18n/` para traducir al inglés.
2. Arte final en hojas de sprites (Aseprite) con el mismo motor.
3. Empaquetar con Electron (`npm i -D electron steamworks.js`, `npm run desktop`) y electron-builder.
4. Steamworks: App ID, logros (los ids de `achievements.json`), guardado en la nube, página de tienda.

Controles: pantalla táctil, teclado (flechas/WASD, Z usar, X/Q/E herramienta, C bolsa, F pantalla completa) o mando.

## Hoja de ruta (referencia: los clásicos de granja de 32 bits)

- [x] Granja, cultivos por estación, clima, día y noche
- [x] Pueblo con 5 vecinos, amistad y regalos; herrería, ganadería, ayuntamiento
- [x] Vacas, ovejas, gallinas; pesca; minerales y mejoras de herramientas; 4 festivales; logros; final de 3 años
- [x] **Fase 1:** cargar y lanzar objetos, hoz y silo, hacha y madera, herramientas cargadas (nivel oro), perro, caballo con alforjas, cepillo, enfermedad y medicina, incubadora y pollitos, cansancio, aguas termales, bayas de poder
- [x] **Fase 2:** 16 vecinos con horarios por día de la semana y clima (`npcs.json`); barrio con supermercado, clínica, taberna, iglesia, biblioteca y carpintería (`shops.json`); colina con lago y recolección por estación (`forage.json`); playa; mina con pisos generados, escaleras ocultas y gemas (`mine.json`); libros (`books.json`); motor de escenas con pintado del suelo por bloques
- [x] **Mejora visual (v0.8):** personajes y retratos nuevos con generador por capas (`art/chars.ts`, `looks.json`); interiores visitables de 9 negocios con dueño tras el mostrador (`art/interiors.ts`); casa de la granja y puesto de Rosa rehechos, humo de chimeneas; reflejos en el agua y peces que saltan; logo pixel art, dial del día, barra de energía segmentada y flecha de continuar en diálogos (`art/ui.ts`)
- [x] **Fase 3:** cinco candidatas (Lucía, Elena, Valentina, Clara, Marta) con corazón de color y 4 eventos cada una; pluma azul en el supermercado, propuesta y boda en la iglesia; esposa que vive en casa y prepara almuerzo; embarazo, hijo con 4 etapas; rivales que se casan en el año 3; cumpleaños de los 16 vecinos con regalo doble; página de Vecinos en la bolsa (`romance.json`, `game/romance.ts`)
- [x] **Granja reorganizada (v1.1.1):** fila de edificios frente al camino (casa, caja, puesto de Rosa, gallinero, estanque), campo libre, jardín y senderos, potrero con entrada propia
- [x] **Gallinero y establo (v1.1):** interiores como en BTN con comedero por animal, huevos en la paja, incubadora, tolva del silo y caja de envíos; los animales salen al potrero los días de sol (`game/barns.ts`)
- [x] **Fase 4:** 15 festivales (carrera de caballos, concursos de cocina, vacas, ovejas y gallinas, torneo de pesca, calabazas, nieve, año nuevo y fin de año…); cocina con 15 recetas que se aprenden en la TV; 3 duendes ayudantes en la colina (cosecha, riego, animales); TV con clima, noticias, cocina y telenovela; herramientas malditas en la mina profunda que se purifican rezando; tifones y ventiscas; la Diosa de la Cosecha y el Kappa en el lago (`phase4.json`, `game/phase4.ts`)
- [ ] **Steam:** dividir `core.ts` en sistemas, i18n (inglés), arte final en hojas de sprites, Electron + Steamworks

## Balance

`tools/sim_economia.py` simula 3 años de juego con un jugador dedicado y uno casual, con las velocidades reales del juego. `python3 tools/sim_final.py` imprime cuándo se alcanza cada meta. Ajustes de la v1.0.1: duendes con capacidad limitada, batata rebrota cada 4 días, lana cada 3 días y mejor pagada, mejoras de herramientas y casa más caras, mina con escaleras más fáciles de encontrar y elevador cada 5 pisos, oro más raro, reloj 20 % más lento y la carta del abuelo recalibrada.
