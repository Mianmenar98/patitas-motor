class Nodo {
  constructor(dato) {
    this.dato = dato;
    this.siguiente = null;
  }
}

module.exports = Nodo;


// 1. Creación de los nodos con las atenciones de Lola (gata de 4 años)
const nodo1 = new Nodo({
  fecha: "02/02",
  motivo: "Vacunación",
  veterinario: "Dra. Ríos",
  costo: 85000,
});

const nodo2 = new Nodo({
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
});

const nodo3 = new Nodo({
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});

// 2. Enlace manual en orden cronológico
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

// 3. Referencia al primer nodo de la cadena
const cabeza = nodo1;

const formatearPesos = (valor) =>
  `$${valor.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;

// 4. Primer recorrido: imprimir cada atención en orden
console.log("=== Historial Clínico de Lola (Gata, 4 años) ===");
let actual = cabeza;
while (actual !== null) {
  const { fecha, motivo, veterinario, costo } = actual.dato;
  console.log(
    `- [${fecha}] ${motivo} | ${veterinario} | ${formatearPesos(costo)}`
  );
  actual = actual.siguiente;
}

// 5. Segundo recorrido: calcular el costo total del historial
let costoTotal = 0;
actual = cabeza;
while (actual !== null) {
  costoTotal += actual.dato.costo;
  actual = actual.siguiente;
}

console.log(`\nCosto total del historial: ${formatearPesos(costoTotal)}`);