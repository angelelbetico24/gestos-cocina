const TITULO = "Marcador verdiblanco · Betis";

function distancia(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function levantado(puntos, punta, nudillo) {
  return puntos[punta].y < puntos[nudillo].y;
}

function contarDedos(puntos) {
  let total = 0;
  if (levantado(puntos, 8, 6)) total++;
  if (levantado(puntos, 12, 10)) total++;
  if (levantado(puntos, 16, 14)) total++;
  if (levantado(puntos, 20, 18)) total++;
  return total;
}

function interpretar(puntos) {
  const indice = levantado(puntos, 8, 6);
  const corazon = levantado(puntos, 12, 10);
  const anular = levantado(puntos, 16, 14);
  const menique = levantado(puntos, 20, 18);

  // MANO ABIERTA: los cuatro dedos levantados (8, 12, 16 y 20 por encima de
  // sus nudillos 6, 10, 14 y 18).
  if (indice && corazon && anular && menique) return "abierta";

  // PAZ (V): índice 8 y corazón 12 por encima de sus nudillos 6 y 10;
  // anular 16 y meñique 20 por debajo de sus nudillos 14 y 18.
  if (indice && corazon && !anular && !menique) return "paz";

  // SOLO EL ÍNDICE: punta del índice 8 por encima de su nudillo 6
  // y corazón 12, anular 16 y meñique 20 doblados (por debajo de 10, 14 y 18).
  if (indice && !corazon && !anular && !menique) return "indice";

  // PUÑO: ningún dedo levantado.
  if (contarDedos(puntos) === 0) return "puño";

  return "ninguno";
}

let betis = 0;
let rival = 0;

function marcador() {
  return "BETIS " + betis + " - " + rival + " RIVAL";
}

const ACCIONES = {
  indice: () => {
    betis++;
    mostrar("⚽ ¡Gol del Betis! " + marcador(), "#00954C");
    decir("¡Gol del Betis!");
  },
  paz: () => {
    rival++;
    mostrar("😬 Gol del rival. " + marcador(), "#7B7D7D");
    decir("Gol del rival");
  },
  abierta: () => {
    mostrar("📋 " + marcador(), "#05592F");
    decir("Betis " + betis + ", rival " + rival);
  },
  "puño": () => {
    betis = 0;
    rival = 0;
    mostrar("🔄 Partido nuevo. " + marcador(), "#1E8449");
    decir("Empieza un partido nuevo");
  },
};
