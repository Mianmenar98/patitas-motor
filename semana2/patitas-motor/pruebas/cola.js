const assert = require("assert");
const Cola = require("../src/cola");

const colaTurnos = new Cola();

// Verificar estado inicial vacío
assert.strictEqual(colaTurnos.estaVacia(), true);
assert.strictEqual(colaTurnos.desencolar(), null);
assert.strictEqual(colaTurnos.frente, null);
assert.strictEqual(colaTurnos.final, null);

// 1. Encolar 5 turnos en orden de llegada
const turnos = [
  { mascota: "Lola", tutor: "Camila", horaLlegada: "08:00", motivo: "Vacunación" },
  { mascota: "Toby", tutor: "Andrés", horaLlegada: "08:10", motivo: "Control general" },
  { mascota: "Mía", tutor: "Valeria", horaLlegada: "08:15", motivo: "Dermatología" },
  { mascota: "Max", tutor: "Julián", horaLlegada: "08:25", motivo: "Desparasitación" },
  { mascota: "Kiara", tutor: "Sofía", horaLlegada: "08:40", motivo: "Limpieza dental" },
];

turnos.forEach((turno) => colaTurnos.encolar(turno));

assert.strictEqual(colaTurnos.tamanio(), 5);
assert.strictEqual(colaTurnos.verFrente().mascota, "Lola");

// 2. Desencolar y verificar principio FIFO estricto
console.log("=== Atención en Sala de Espera (FIFO) ===");
const ordenAtencion = [];
while (!colaTurnos.estaVacia()) {
  const siguiente = colaTurnos.verFrente();
  const atendido = colaTurnos.desencolar();
  assert.strictEqual(siguiente, atendido);
  ordenAtencion.push(atendido.mascota);
  console.log(
    `[${atendido.horaLlegada}] Atendiendo a${atendido.mascota} (Tutor: ${atendido.tutor}) -${atendido.motivo}`
  );
}

assert.deepStrictEqual(ordenAtencion, ["Lola", "Toby", "Mía", "Max", "Kiara"]);

// 3. Verificar estado válido al quedar vacía
assert.strictEqual(colaTurnos.estaVacia(), true);
assert.strictEqual(colaTurnos.tamanio(), 0);
assert.strictEqual(colaTurnos.frente, null);
assert.strictEqual(colaTurnos.final, null);
assert.strictEqual(colaTurnos.desencolar(), null);
console.log("✔ Verificación FIFO y estado vacío superados.\n");

// 4. Benchmark: Cola con nodos vs Array (push + shift) con 100.000 turnos
const N = 100000;
console.log(`=== Benchmark con ${N.toLocaleString("es-CO")} turnos ===`);

console.time("Cola con Nodos (encolar + desencolar)");
const colaNodos = new Cola();
for (let i = 0; i < N; i++) {
  colaNodos.encolar({ mascota: `Mascota_${i}`, tutor: "Tutor", horaLlegada: "09:00", motivo: "Consulta" }); } while (!colaNodos.estaVacia()) { colaNodos.desencolar(); } console.timeEnd("Cola con Nodos (encolar + desencolar)");  console.time("Arreglo nativo (push + shift)"); const colaArreglo = []; for (let i = 0; i < N; i++) { colaArreglo.push({ mascota: `Mascota_${i}`, tutor: "Tutor", horaLlegada: "09:00", motivo: "Consulta" });
}
while (colaArreglo.length > 0) {
  colaArreglo.shift();
}
console.timeEnd("Arreglo nativo (push + shift)");