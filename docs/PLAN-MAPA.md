# Plan: mapa más amplio y organizado + mejora visual

Estado: fases 1 y 2a hechas en la rama `mapa-amplio` (anclas en `src/data/world.js`; mapa 120×56 con mitad sur nueva en `src/world/wilds.js`). Fase 2b hecha (Barrio del Prado, solares reconvertidos y rótulos de barrio). Falta lo visual. Basado en el mapa actual leído del juego en ejecución.

## 1. Cómo es el mapa hoy

- Una sola tira de **86 × 20 casillas** (16 px cada una, zoom ×3): muy ancha y poco profunda.
- De izquierda a derecha: campo de cultivo (x 1–17) → corral/establo (19–24) → tienda y herrería → plaza con fuente (38–49) → barrio comercial (57–83).
- Una carretera recta en `y = 4` y un río recto en `y = 14–15` cortan todo de lado a lado.
- Todo está **escrito a mano con coordenadas** (`generateFarm`, `buildPasture`, `generateTownWest`, `generateTownEast`, `addTownExits`, `addHotSprings`, `scatterRocks`…). Tocar una coordenada obliga a revisar otras: casas de PNJ, horarios, zona de festival (`inPlaza`), zona sin pesca (`FOUNTAIN_AREA`), salidas a colina/playa.
- Zonas fuera del mapa principal: colina, playa y mina (mapas propios).
- Lo bueno: el terreno se dibuja por trozos de 8×8 y con caché, así que un mapa mayor **no** penaliza el rendimiento de dibujo.

## 2. Propuesta de distribución (≈ 120 × 64 casillas)

Pasar de “pasillo” a **barrios con función**, unidos por una calle principal en cruz:

```
        N  → salida a la Colina
 +------------------+-----------------------+---------------------+
 |  GRANJA          |  PLAZA + AYUNTAMIENTO |  BARRIO COMERCIAL   |
 |  casa, campo     |  fuente, festivales   |  súper, clínica,    |
 |  corral, establo |  tienda de Doña Rosa  |  taberna, carpintería|
 +------------------+-----------------------+---------------------+
 |  BOSQUE / RECOLECCIÓN | RÍO con puentes   |  BARRIO RESIDENCIAL |
 |  setas, frutas        | muelle de pesca   |  casas de los PNJ   |
 +------------------+-----------------------+---------------------+
 |  PLAYA (sur)      |  AGUAS TERMALES       |  IGLESIA + BIBLIOTECA|
 +------------------+-----------------------+---------------------+
        S  → Playa        E  → Mina
```

Principios:
1. **Cada barrio tiene una sola función** (producir, comprar, vivir, recolectar, descansar).
2. **Calles principales anchas (3 casillas) y secundarias (1–2)**, con cruces y plazas pequeñas; el río con 2–3 puentes, no una línea recta.
3. **Distancias medidas**: de la casa a la tienda, ≈ 40 casillas (unos 20 s a pie). Caballo y atajos desbloquean viajes largos.
4. **Relleno con intención**: bosques, lagunas y colinas que ocultan fruta, setas y secretos, no casillas vacías.

## 3. Mejora visual

| Área | Idea | Esfuerzo |
| --- | --- | --- |
| Suelo | Más variación de hierba y tierra; caminos con borde suave (auto-tile) en vez de bloques planos | medio |
| Agua | Orillas con espuma, reflejos más claros, nenúfares, puentes de madera con sombra | medio |
| Vegetación | Árboles de 2–3 tamaños, arbustos con flores por estación, hojas cayendo en otoño | medio |
| Edificios | Techos y paredes por barrio (estilo propio para granja, comercio y casas) | alto |
| Props | Faroles, bancos, cercas, carteles de calle, huertas decorativas | bajo |
| Luz y clima | Sombras largas al amanecer/atardecer, niebla matinal, charcos más visibles | medio |
| Interfaz | Minimapa, marcas de lugares, iconos de cultivo listo, rótulos de barrio al entrar | medio |

## 4. Cómo hacerlo sin romper el juego

1. **Mapa por datos, no por coordenadas.** Un archivo `src/data/world.js` con zonas (`{ id, x, y, w, h, tipo }`), edificios, salidas, casas de PNJ y áreas especiales. Los generadores leen de ahí, y `inPlaza`, `FOUNTAIN_AREA`, horarios de PNJ y festivales consultan las mismas zonas.
2. **Pruebas automáticas** (Vitest) que comprueban: ningún edificio solapado, todas las puertas alcanzables por camino, casas de PNJ dentro del mapa, salidas coherentes.
3. **Tamaño variable**: `MAP_W/MAP_H` ya son constantes únicas; hay que buscar los números “86”, “20”, “55”, “26” escritos a mano en `src/` (los listo antes de empezar).
4. **Guardados antiguos**: subir la versión de guardado (ya existe el mecanismo de migración). Dos caminos:
   - **A. Migrar**: se coloca la granja antigua en la esquina de la granja nueva y el resto se genera.
   - **B. Partida nueva**: más simple y sin riesgo, pero se pierden partidas viejas.
5. **Por fases**, cada una jugable y con commit: (1) datos + pruebas, (2) nuevo tamaño con el mismo contenido recolocado, (3) barrios y calles, (4) pulido visual, (5) minimapa.

## 5. Decisiones que necesito de ti

1. **Tamaño**: ¿≈ 120×64 (recomendado), algo más pequeño (100×50) o más grande?
2. **Guardados**: ¿migrar (A) o partida nueva (B)? (Recomiendo B mientras el juego esté en desarrollo.)
3. **Orden**: ¿primero el mapa y luego lo visual, o al revés?
4. ¿La granja sigue en la esquina izquierda o la quieres en otro lugar?

## Estado de la implementación (fase 2a)

- Mapa **120 × 56** (antes 86 × 20, ≈ 5,6 veces más casillas). El bloque original (granja + pueblo, 86 × 20) queda intacto arriba a la izquierda, así que PNJ, horarios y sprites siguen valiendo.
- `src/world/wilds.js` (módulo puro, probado en Node) añade: calle y mirador al este, el río continúa con un segundo puente, camino real E–O (y = 30), cruce con plaza pequeña, lago con muelle, estanques, bosque con 4 claros (bancos, flores, tocones), huerto, prado con flores, campamento, recursos (tocones, ramas, rocas) y la salida a la playa al sur.
- Guardados: la clave pasó a `valle-sereno-v2`; las partidas antiguas se ignoran.
- Pruebas: `tests/wilds.test.js` (alcanzabilidad desde la calle a todos los puntos clave con 4 semillas) y `valle.checkMap()` en la consola de depuración para el mapa real.
- Rendimiento medido: ~60 fps en el lago; el agua solo calcula píxeles de casillas cercanas a ella.


## Estado de la implementación (fase 2b)

- Las cuatro casas decorativas (`casaL`, `casaT`, `casaA`, `casaB`; no tienen interior) se mudaron al **Barrio del Prado** (y = 25–27, junto al camino real) con calle de acceso, enlaces al camino, setos, flores, farolas y árboles de fondo. Lo hace `src/world/district.js` (módulo puro, probado).
- Los cuatro solares que quedaron libres en la calle principal pasaron a ser un jardín, una plazoleta con bancos (junto a la plaza), una plazoleta con farola y un parque (`WORLD.freedSites`).
- **Barrios con nombre** (`WORLD.districts`, `districtAt`): se anuncian al entrar. Granja del Abuelo, Plaza del Valle, Calle del Comercio, La Ribera, Mirador del Sauce, El Cruce, Barrio del Prado, Lago Espejo, Bosque Susurrante y Prado Florido.
- Pruebas nuevas (`tests/district.test.js`): edificios sin solapes y dentro del mapa, solares sin pisar edificios, fachadas de las casas alcanzables con 3 semillas, anclas dentro de un barrio.
- Observación previa al cambio: el horario 0 de Gloria ([70,7]) cae sobre un tile de la carpintería (ya ocurría en el juego original); no se tocó.
- Pendiente (visual): rótulos propios en el mapa, minimapa, autotiles en caminos y agua, estilos de edificio por barrio.
