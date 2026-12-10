export function generarTorneo(participantes) {
  // 1. Mezclar participantes (algoritmo Fisher-Yates)
  const mezclados = [...participantes];
  for (let i = mezclados.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [mezclados[i], mezclados[j]] = [mezclados[j], mezclados[i]];
  }

  const rondas = [];
  let cantidadEnRonda = mezclados.length;
  let numeroRonda = 0;

  // 2. Construir cada ronda (Cuartos, Semis, Final...)
  while (cantidadEnRonda >= 2) {
    const partidos = [];
    const numPartidos = cantidadEnRonda / 2;

    for (let i = 0; i < numPartidos; i++) {
      partidos.push({
        id: `r${numeroRonda}-p${i}`,
        jugador1: numeroRonda === 0 ? mezclados[i * 2] : null,
        jugador2: numeroRonda === 0 ? mezclados[i * 2 + 1] : null,
        ganador: null,
      });
    }

    rondas.push(partidos);
    cantidadEnRonda /= 2;
    numeroRonda++;
  }

  return rondas;
}