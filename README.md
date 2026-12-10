# Liga Imperium Fantasy

Liga fantasy entre amigos: los puntos fantasy de cada jornada se convierten en goles, se calculan los cruces y se muestra la clasificación.

Proyecto Intermodular · 2º DAM · IES Gregorio Prieto · Juan Chicharro Ruiz

## Estado

- **v0.1 (T01):** `check-api.html` consulta la API y comprueba que los datos tienen el formato esperado.
- **v0.2 (T02 y T03):** `docs/datos.md` define los datos de la liga; `index.html` carga la API con `loader.js` y muestra participantes, jornada en curso y clasificación (aún sin ordenar).
- **v0.3 (T04 y T05):** `calc.js` convierte puntos fantasy en goles y calcula el resultado de un cruce. `cruce.html` permite probarlo y `pruebas.html` ejecuta los casos de prueba. Reglas en `docs/reglas.md`.
- Pendiente: clasificación ordenada (T06), interfaz (T07) y pruebas en varios dispositivos (T08).

## Cómo probar

Desde GitHub Pages:

- `index.html`: datos de la liga cargados desde la API (el origen permitido por la API es `juancr21.github.io`).
- `cruce.html`: introduce los puntos de dos participantes y muestra el resultado.
- `pruebas.html`: lista de pruebas de cálculo con su resultado.

Desde terminal:

```
node -e "const {ejecutarPruebas}=require('./pruebas.js');global.pointsToGoals=require('./calc.js').pointsToGoals;global.resultadoCruce=require('./calc.js').resultadoCruce;const r=ejecutarPruebas();console.log(r.filter(x=>!x.ok).length,'fallos de',r.length)"
```
