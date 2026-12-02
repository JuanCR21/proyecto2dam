# Liga Imperium Fantasy

Liga fantasy entre amigos: los puntos fantasy de cada jornada se convierten en goles, se calculan los cruces y se muestra la clasificación.

Proyecto Intermodular · 2º DAM · IES Gregorio Prieto · Juan Chicharro Ruiz

## Estado

- **v0.1 (T01):** `check-api.html` consulta la API y comprueba que los datos tienen el formato esperado.
- **v0.2 (T02 y T03):** `docs/datos.md` define los datos de la liga; `index.html` carga la API con `loader.js` y muestra participantes, jornada en curso y clasificación (aún sin ordenar).
- Pendiente: conversión de puntos a goles (T04), resultado de cruces (T05), clasificación ordenada (T06), interfaz (T07) y pruebas (T08).

## Cómo probar la API

Desde GitHub Pages (el origen permitido por la API es el de `juancr21.github.io`) abre `index.html` o `check-api.html`.

Desde terminal:

```
curl https://liga-imperium-api.juanchicharro2007.workers.dev/ping
curl -H "Origin: https://juancr21.github.io" https://liga-imperium-api.juanchicharro2007.workers.dev/liga
```
