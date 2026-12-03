const assert = require("assert");
const ListaEnlazada = require("../src/listaenlazada");

const atencion1 = {
  fecha: "02/02",
  motivo: "Vacunación",
  veterinario: "Dra. Ríos",
  costo: 85000,
};

const atencion2 = {
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
};

const atencion3 = {
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
};

console.log("=== Pruebas de agregarAlFinal ===");
const listaFinal = new ListaEnlazada();
assert.strictEqual(listaFinal.estaVacia(), true);
assert.strictEqual(listaFinal.obtenerTamanio(), 0);
assert.strictEqual(listaFinal.cabeza, null);
assert.strictEqual(listaFinal.cola, null);

// Caso 1A: agregarAlFinal en lista vacía
listaFinal.agregarAlFinal(atencion1);
assert.strictEqual(listaFinal.estaVacia(), false);
assert.strictEqual(listaFinal.obtenerTamanio(), 1);
assert.strictEqual(listaFinal.cabeza, listaFinal.cola);
assert.deepStrictEqual(listaFinal.cabeza.dato, atencion1);
assert.deepStrictEqual(listaFinal.aArreglo(), [atencion1]);
console.log("✔ Caso 1A (vacía -> 1 nodo): cabeza === cola, tamanio = 1");

// Caso 1B: agregarAlFinal en lista con 1 nodo
listaFinal.agregarAlFinal(atencion2);
assert.strictEqual(listaFinal.obtenerTamanio(), 2);
assert.notStrictEqual(listaFinal.cabeza, listaFinal.cola);
assert.deepStrictEqual(listaFinal.cabeza.dato, atencion1);
assert.deepStrictEqual(listaFinal.cola.dato, atencion2);
assert.deepStrictEqual(listaFinal.aArreglo(), [atencion1, atencion2]);
console.log("✔ Caso 1B (1 nodo -> 2 nodos): cabeza = 02/02, cola = 15/03, tamanio = 2");

// Caso 1C: agregarAlFinal en lista con varios nodos
listaFinal.agregarAlFinal(atencion3);
assert.strictEqual(listaFinal.obtenerTamanio(), 3);
assert.deepStrictEqual(listaFinal.cabeza.dato, atencion1);
assert.deepStrictEqual(listaFinal.cola.dato, atencion3);
assert.deepStrictEqual(listaFinal.aArreglo(), [atencion1, atencion2, atencion3]);
console.log("✔ Caso 1C (varios nodos -> 3 nodos): cabeza = 02/02, cola = 20/05, tamanio = 3");

console.log("\n=== Pruebas de agregarAlInicio ===");
const listaInicio = new ListaEnlazada();

// Caso 2A: agregarAlInicio en lista vacía
listaInicio.agregarAlInicio(atencion2);
assert.strictEqual(listaInicio.obtenerTamanio(), 1);
assert.strictEqual(listaInicio.cabeza, listaInicio.cola);
assert.deepStrictEqual(listaInicio.cabeza.dato, atencion2);
assert.deepStrictEqual(listaInicio.aArreglo(), [atencion2]);
console.log("✔ Caso 2A (vacía -> 1 nodo): cabeza === cola, tamanio = 1");

// Caso 2B: agregarAlInicio en lista con 1 nodo (digitalizando atención antigua)
listaInicio.agregarAlInicio(atencion1);
assert.strictEqual(listaInicio.obtenerTamanio(), 2);
assert.notStrictEqual(listaInicio.cabeza, listaInicio.cola);
assert.deepStrictEqual(listaInicio.cabeza.dato, atencion1);
assert.deepStrictEqual(listaInicio.cola.dato, atencion2);
assert.deepStrictEqual(listaInicio.aArreglo(), [atencion1, atencion2]);
console.log("✔ Caso 2B (1 nodo -> 2 nodos): cabeza = 02/02, cola = 15/03, tamanio = 2");

// Caso 2C: agregarAlInicio en lista con varios nodos
const atencionAntigua = {
  fecha: "10/01",
  motivo: "Desparasitación (registro en papel)",
  veterinario: "Dra. Ríos",
  costo: 35000,
};
listaInicio.agregarAlInicio(atencionAntigua);
assert.strictEqual(listaInicio.obtenerTamanio(), 3);
assert.deepStrictEqual(listaInicio.cabeza.dato, atencionAntigua);
assert.deepStrictEqual(listaInicio.cola.dato, atencion2);
assert.deepStrictEqual(listaInicio.aArreglo(), [
  atencionAntigua,
  atencion1,
  atencion2,
]);
console.log("✔ Caso 2C (varios nodos -> 3 nodos): cabeza = 10/01, cola = 15/03, tamanio = 3");

console.log("\n=== Prueba de recorrer(callback) ===");
let costoTotal = 0;
listaFinal.recorrer((atencion) => {
  costoTotal += atencion.costo;
  console.log(`- [${atencion.fecha}] ${atencion.motivo}: $${atencion.costo}`);
});
assert.strictEqual(costoTotal, 275000);
console.log(`✔ Costo total calculado con callback: $${costoTotal}`);