const TITULO = "Cocina sin manos · Tortilla de patatas";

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

const PASOS = [
  "Pela 4 patatas y córtalas en láminas finas.",
  "Pica media cebolla.",
  "Fríe la patata y la cebolla en aceite a fuego medio unos 20 minutos.",
  "Bate 6 huevos con una pizca de sal.",
  "Escurre la patata y mézclala con el huevo. Deja reposar 5 minutos.",
  "Cuaja la tortilla en la sartén 3 minutos por cada lado.",
  "¡Listo! Sirve la tortilla.",
];
const INGREDIENTES = "4 patatas · 6 huevos · ½ cebolla · aceite de oliva · sal";

let paso = 0;

function textoPaso() {
  return "PASO " + (paso + 1) + " DE " + PASOS.length + ": " + PASOS[paso];
}

const ACCIONES = {
  indice: () => {
    if (paso < PASOS.length - 1) paso++;
    mostrar(textoPaso(), "#D7261E");
    decir("Paso " + (paso + 1) + ". Venga, que no tenemos todo el día");
  },
  paz: () => {
    if (paso > 0) paso--;
    mostrar(textoPaso(), "#111111");
    decir("Volvemos al paso " + (paso + 1));
  },
  abierta: () => mostrar("INGREDIENTES: " + INGREDIENTES, "#B8860B"),
  "puño": () => {
    paso = 0;
    mostrar("¡DESDE EL PRINCIPIO! " + textoPaso(), "#7A0F0A");
    decir("Esto se empieza otra vez desde cero");
  },
};
