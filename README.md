# Liga Imperium Fantasy

Liga fantasy entre amigos: los puntos fantasy de cada jornada se convierten en goles, se calculan los cruces y se muestra la clasificación.

Proyecto Intermodular · 2.º DAM · IES Gregorio Prieto.

## Estado

- **v0.1 (T01):** `check-api.html` consulta la API y comprueba que los datos tienen el formato esperado.

## Cómo probar la API

Desde GitHub Pages (el origen permitido por la API es el de `juancr21.github.io`) abre `check-api.html`.

Desde terminal:

```
curl https://liga-imperium-api.juanchicharro2007.workers.dev/ping
curl -H "Origin: https://juancr21.github.io" https://liga-imperium-api.juanchicharro2007.workers.dev/liga
```
