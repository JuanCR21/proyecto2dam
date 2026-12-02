# Modelo de datos (T02)

La API devuelve un único JSON en `/liga`:

```
{
  actualizado: "fecha ISO de la última actualización",
  currentSeason: "I",
  seasons: {
    "I": {
      label, reglas[],
      teams:     { "Nombre equipo": { manager, img } },
      standings: { "Nombre equipo": { pts, pj, g, e, p, gf, gc } },
      currentJornada: { number, type, matches: [ { home, away } ] },
      history: [ { number, type, matches: [ { home, away, pHome, pAway, gHome, gAway } ] } ]
    }
  }
}
```

## Participante (teams)
| Campo | Descripción |
|---|---|
| nombre del equipo | clave del objeto |
| manager | quién lo gestiona |
| img | ruta del escudo |

## Jornada
| Campo | Descripción |
|---|---|
| number | número de jornada |
| type | `normal` (cruces) o caos (jornadas 37 y 38) |
| matches | lista de enfrentamientos |

## Enfrentamiento
| Campo | Descripción |
|---|---|
| home, away | equipos que se enfrentan |
| pHome, pAway | puntos fantasy de cada uno |
| gHome, gAway | goles calculados a partir de los puntos |

## Clasificación (standings)
| Campo | Descripción |
|---|---|
| pts | puntos de liga |
| pj | partidos jugados |
| g, e, p | ganados, empatados, perdidos |
| gf, gc | goles a favor y en contra |

La diferencia de goles no se guarda: se calcula como `gf - gc`.
