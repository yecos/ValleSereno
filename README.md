# Valle Sereno

Juego de granja 2D (canvas, pixel art, táctil/teclado/mando). Idioma: español.

## Jugar ahora (versión legacy)
Solo se conserva el bundle compilado (Vite, minificado) publicado como artifact
`https://claude.ai/artifact/79BpMp2GRDtjduQwfrHAEh` (versión 1796883453-8b0a).
No existe código fuente legible: `legacy/dist/` es lo único que hay.

    python3 -m http.server 8080 -d legacy/dist     # http://localhost:8080

(La fuente Pixelify Sans se carga de Google Fonts: sin internet cae a `system-ui`.)

## Versión modular (en progreso)
    python3 -m http.server 8080      # http://localhost:8080  (usa módulos ES nativos, sin instalar nada)

- `src/main.js` → `src/game.js` — arranque; el cuerpo del juego está en `core/`, `ui/`, `systems/`, `world/`, `render/`.
- `src/systems/`, `src/world/`, `src/platform/` — romance, cocina (fase 4), interiores, establos, guardado/escritorio.
- `src/render/` — sprites e iconos procedurales.
- `src/audio/` — audio y opciones.
- `src/data/` — datos del juego, un archivo por tema (verificado idéntico al original).
- `src/styles/main.css` — estilos.

## Estado
- `legacy/dist/` — copia byte a byte del artifact (ver `legacy/SHA256SUMS`). No editar.
- `legacy/formatted/index.js` — mismo código con Prettier, para leer.
- `docs/ARQUITECTURA.md` — estructura propuesta para hacerlo escalable.

Para cruzar el código con el bundle original (nombres minificados) usa `docs/GLOSARIO.md`.

## Desarrollo

```bash
npm install        # una vez
npm run dev        # servidor con recarga en http://localhost:5173
npm run build      # compilación en dist/
npm test           # pruebas de integridad de datos (Vitest)
```

Consola de trucos: abre `http://localhost:5173/?debug` y usa `window.valle`
(`money`, `time`, `day`, `season`, `weather`, `energy`, `give`, `ore`, `go`, `save`).
Código en `src/debug.js`; no se carga sin `?debug`.
