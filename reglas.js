// reglas.js · TU PARTE. Aquí conviertes los puntos de la mano en gestos y los gestos en acciones.
// (No hace falta tocar index.html.)
//
// TEMA: "Cocina sin manos". Mientras cocinas tienes las manos sucias y no quieres tocar
// el móvil: con gestos pasas los pasos de la receta, vuelves atrás, ves los ingredientes
// y vuelves a empezar.

const TITULO = "Cocina sin manos · Tortilla de patatas";

// `puntos` son los 21 puntos de UNA mano. Cada punto tiene x e y (entre 0 y 1).
// OJO: la y crece HACIA ABAJO (arriba del todo es y = 0).
//
//   0 muñeca
//   4 punta del pulgar     8 punta del índice     12 punta del corazón
//   16 punta del anular    20 punta del meñique
//   nudillos (la articulación de en medio):  6 índice · 10 corazón · 14 anular · 18 meñique
//   9 base del corazón (la usamos para saber el tamaño de la mano)
//
// Todas las reglas suponen la mano con los dedos hacia ARRIBA.
// Marca «Mostrar el número de cada punto» en la página para verlos.

// Distancia entre dos puntos.
function distancia(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

// ¿Está levantado un dedo? Sí si su punta está más arriba (y menor) que su nudillo.
function levantado(puntos, punta, nudillo) {
  return puntos[punta].y < puntos[nudillo].y;
}

// Cuántos dedos hay levantados (sin contar el pulgar).
function contarDedos(puntos) {
  let total = 0;
  if (levantado(puntos, 8, 6)) total++;
  if (levantado(puntos, 12, 10)) total++;
  if (levantado(puntos, 16, 14)) total++;
  if (levantado(puntos, 20, 18)) total++;
  return total;
}

// Devuelve el NOMBRE del gesto que reconoces, o "ninguno".
function interpretar(puntos) {
  const indice = levantado(puntos, 8, 6);    // punta del índice 8 más arriba que su nudillo 6
  const corazon = levantado(puntos, 12, 10); // punta del corazón 12 más arriba que su nudillo 10
  const anular = levantado(puntos, 16, 14);  // punta del anular 16 más arriba que su nudillo 14
  const menique = levantado(puntos, 20, 18); // punta del meñique 20 más arriba que su nudillo 18

  // MANO ABIERTA (ejemplo): los cuatro dedos levantados (8, 12, 16 y 20 por encima de
  // sus nudillos 6, 10, 14 y 18).
  if (indice && corazon && anular && menique) return "abierta";

  // PAZ (V): índice 8 y corazón 12 por encima de sus nudillos 6 y 10;
  // anular 16 y meñique 20 por debajo de sus nudillos 14 y 18.
  if (indice && corazon && !anular && !menique) return "paz";

  // SOLO EL ÍNDICE (señalar): punta del índice 8 por encima de su nudillo 6
  // y corazón 12, anular 16 y meñique 20 doblados (por debajo de 10, 14 y 18).
  if (indice && !corazon && !anular && !menique) return "indice";

  // PUÑO (ejemplo): ningún dedo levantado.
  if (contarDedos(puntos) === 0) return "puño";

  return "ninguno";
}

// ---------------------------------------------------------------------------
// La receta y las acciones
// ---------------------------------------------------------------------------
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

let paso = 0; // en qué paso de la receta estamos

function textoPaso() {
  return "Paso " + (paso + 1) + " de " + PASOS.length + ": " + PASOS[paso];
}

// Qué pasa con cada gesto. Puedes usar mostrar(texto, color) y decir(frase).
const ACCIONES = {
  // ☝️ Siguiente paso
  indice: () => {
    if (paso < PASOS.length - 1) paso++;
    mostrar("☝️ " + textoPaso(), "#2E5597");
    decir("Paso " + (paso + 1));
  },
  // ✌️ Paso anterior
  paz: () => {
    if (paso > 0) paso--;
    mostrar("✌️ " + textoPaso(), "#7D3C98");
    decir("Volvemos al paso " + (paso + 1));
  },
  // ✋ Muestra los ingredientes
  abierta: () => mostrar("✋ Ingredientes: " + INGREDIENTES, "#2E8B57"),
  // ✊ Vuelve a empezar la receta
  "puño": () => {
    paso = 0;
    mostrar("✊ Receta reiniciada. " + textoPaso(), "#C0392B");
    decir("Empezamos de nuevo");
  },
};
