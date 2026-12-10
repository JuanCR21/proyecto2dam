function ejecutarPruebas() {
  const resultados = [];

  function prueba(nombre, obtenido, esperado) {
    resultados.push({
      nombre: `${nombre} => ${JSON.stringify(obtenido)}`,
      ok: JSON.stringify(obtenido) === JSON.stringify(esperado)
    });
  }

  [
    [0, 0], [44, 0], [45, 1], [58, 1], [59, 2], [65, 2], [69, 2],
    [70, 3], [77, 3], [78, 4], [80, 4], [84, 4], [85, 5], [87, 5],
    [90, 5], [91, 6], [95, 6], [100, 6], [101, 7], [150, 7]
  ].forEach(([puntos, goles]) => {
    prueba(`${puntos} puntos dan ${goles} goles`, pointsToGoals(puntos), goles);
  });

  ["", null, undefined, "abc", -5, 80.5].forEach(valor => {
    prueba(`Valor no válido (${JSON.stringify(valor)}) se rechaza`, pointsToGoals(valor), null);
  });

  prueba("80 y 65 => 4-2 gana el primero",
    resultadoCruce(80, 65),
    { gHome: 4, gAway: 2, ganador: "local", ptsHome: 3, ptsAway: 0 });
  prueba("65 y 80 => 2-4 gana el segundo",
    resultadoCruce(65, 80),
    { gHome: 2, gAway: 4, ganador: "visitante", ptsHome: 0, ptsAway: 3 });
  prueba("66 y 62 => 2-2 empate",
    resultadoCruce(66, 62),
    { gHome: 2, gAway: 2, ganador: "empate", ptsHome: 1, ptsAway: 1 });
  prueba("Puntuación vacía => no se calcula", resultadoCruce("", 70), null);
  prueba("Puntuación no numérica => no se calcula", resultadoCruce(70, "x"), null);

  return resultados;
}

if (typeof module !== "undefined") {
  module.exports = { ejecutarPruebas };
}
