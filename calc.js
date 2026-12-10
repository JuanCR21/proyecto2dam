const CONVERSION = [
  { min: 0,   max: 44,       goles: 0 },
  { min: 45,  max: 58,       goles: 1 },
  { min: 59,  max: 69,       goles: 2 },
  { min: 70,  max: 77,       goles: 3 },
  { min: 78,  max: 84,       goles: 4 },
  { min: 85,  max: 90,       goles: 5 },
  { min: 91,  max: 100,      goles: 6 },
  { min: 101, max: Infinity, goles: 7 }
];

function pointsToGoals(points) {
  if (points === "" || points === null || points === undefined) return null;
  const n = Number(points);
  if (!Number.isInteger(n) || n < 0) return null;

  for (const tramo of CONVERSION) {
    if (n >= tramo.min && n <= tramo.max) return tramo.goles;
  }
  return null;
}

function resultadoCruce(pHome, pAway) {
  const gHome = pointsToGoals(pHome);
  const gAway = pointsToGoals(pAway);
  if (gHome === null || gAway === null) return null;

  let ganador = "empate";
  let ptsHome = 1;
  let ptsAway = 1;

  if (gHome > gAway) {
    ganador = "local";
    ptsHome = 3;
    ptsAway = 0;
  } else if (gAway > gHome) {
    ganador = "visitante";
    ptsHome = 0;
    ptsAway = 3;
  }

  return { gHome, gAway, ganador, ptsHome, ptsAway };
}

if (typeof module !== "undefined") {
  module.exports = { CONVERSION, pointsToGoals, resultadoCruce };
}
