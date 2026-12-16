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
