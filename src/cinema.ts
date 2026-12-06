/*
 * Cinema Seat Manager
 * Gestión de asientos de un cine usando solo arreglos 2D y funciones
 * (sin clases ni objetos).
 */

console.log("Cinema Seat Manager listo");

// Crea una sala de cine como matriz (arreglo 2D) de filas x columnas.
// Cada asiento empieza en 0, que significa "libre".
function crearSala(filas: number, columnas: number): number[][] {
  const sala: number[][] = [];
  for (let i = 0; i < filas; i++) {
    const fila: number[] = [];
    for (let j = 0; j < columnas; j++) {
      fila.push(0);
    }
    sala.push(fila);
  }
  return sala;
}

// Imprime la sala en consola: "L" = libre (0), "X" = ocupado (1).
// Muestra un encabezado con los números de columna y el número de fila al inicio de cada línea.
function mostrarSala(sala: number[][]): void {
  let encabezado = "   ";
  for (let j = 0; j < sala[0].length; j++) {
    encabezado += String(j + 1).padStart(3);
  }
  console.log(encabezado);

  for (let i = 0; i < sala.length; i++) {
    let linea = String(i + 1).padStart(3);
    for (let j = 0; j < sala[i].length; j++) {
      if (sala[i][j] === 1) {
        linea += "X".padStart(3);
      } else {
        linea += "L".padStart(3);
      }
    }
    console.log(linea);
  }
}

// Reserva un asiento usando la numeración del cliente (fila 1..8, columna 1..10).
// Devuelve un mensaje: error si el asiento no existe, fallo si ya está ocupado,
// o confirmación si estaba libre (en ese caso lo marca con 1).
function reservarAsiento(sala: number[][], fila: number, columna: number): string {
  const i = fila - 1;
  const j = columna - 1;

  if (!Number.isInteger(fila) || i < 0 || i >= sala.length) {
    return `Error: la fila ${fila} no existe (debe ser de 1 a ${sala.length}).`;
  } else if (!Number.isInteger(columna) || j < 0 || j >= sala[i].length) {
    return `Error: la columna ${columna} no existe (debe ser de 1 a ${sala[i].length}).`;
  } else if (sala[i][j] === 1) {
    return `No se pudo reservar: el asiento fila ${fila}, columna ${columna} ya está ocupado.`;
  } else {
    sala[i][j] = 1;
    return `Reserva confirmada: fila ${fila}, columna ${columna}.`;
  }
}

// Recorre toda la sala y cuenta cuántos asientos están ocupados (1) y cuántos libres (0).
// Devuelve ambos totales juntos en un objeto literal simple.
function contarAsientos(sala: number[][]): { ocupados: number; libres: number } {
  let ocupados = 0;
  let libres = 0;
  for (let i = 0; i < sala.length; i++) {
    for (let j = 0; j < sala[i].length; j++) {
      if (sala[i][j] === 1) {
        ocupados++;
      } else {
        libres++;
      }
    }
  }
  return { ocupados: ocupados, libres: libres };
}

// Busca, fila por fila y de izquierda a derecha, el primer par de asientos libres (0) seguidos.
// Devuelve un mensaje con la numeración del cliente, o un aviso si no hay ningún par.
function buscarAsientosContiguos(sala: number[][]): string {
  for (let i = 0; i < sala.length; i++) {
    // j llega hasta el penúltimo asiento para que j + 1 siempre exista en la fila
    for (let j = 0; j < sala[i].length - 1; j++) {
      if (sala[i][j] === 0 && sala[i][j + 1] === 0) {
        return `Asientos contiguos disponibles: fila ${i + 1}, columnas ${j + 1} y ${j + 2}`;
      }
    }
  }
  return "No hay dos asientos contiguos disponibles";
}

// Imprime el resumen de una sala: conteo, búsqueda de contiguos y el dibujo de la sala.
function imprimirResumen(sala: number[][]): void {
  const conteo = contarAsientos(sala);
  console.log(`Ocupados: ${conteo.ocupados}, Libres: ${conteo.libres}`);
  console.log(buscarAsientosContiguos(sala));
  mostrarSala(sala);
  console.log("");
}

// Escenario 1: sala recién creada, sin ninguna reserva.
console.log("=== Escenario 1: sala vacía ===");
const sala1: number[][] = crearSala(8, 10);
imprimirResumen(sala1);

// Escenario 2: algunas reservas sueltas, incluyendo un intento repetido que debe fallar.
console.log("=== Escenario 2: parcialmente ocupada ===");
const sala2: number[][] = crearSala(8, 10);
console.log(reservarAsiento(sala2, 1, 1));
console.log(reservarAsiento(sala2, 1, 2));
console.log(reservarAsiento(sala2, 3, 5));
console.log(reservarAsiento(sala2, 3, 5)); // Repetido: debe fallar
console.log(reservarAsiento(sala2, 5, 10));
console.log(reservarAsiento(sala2, 8, 1));
imprimirResumen(sala2);

// Escenario 3: se ocupa todo menos un asiento por fila, alternando entre la columna 2
// (filas impares) y la 9 (filas pares). Ningún libre tiene otro libre al lado.
console.log("=== Escenario 3: casi llena, solo asientos sueltos ===");
const sala3: number[][] = crearSala(8, 10);
for (let fila = 1; fila <= 8; fila++) {
  let columnaLibre: number;
  if (fila % 2 === 1) {
    columnaLibre = 2;
  } else {
    columnaLibre = 9;
  }
  for (let columna = 1; columna <= 10; columna++) {
    if (columna !== columnaLibre) {
      reservarAsiento(sala3, fila, columna);
    }
  }
}
imprimirResumen(sala3);

// Escenario 4: se reservan los 80 asientos recorriendo toda la sala.
console.log("=== Escenario 4: llena ===");
const sala4: number[][] = crearSala(8, 10);
for (let fila = 1; fila <= 8; fila++) {
  for (let columna = 1; columna <= 10; columna++) {
    reservarAsiento(sala4, fila, columna);
  }
}
imprimirResumen(sala4);
