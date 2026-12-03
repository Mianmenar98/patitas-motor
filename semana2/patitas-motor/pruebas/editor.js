const assert = require("assert");
const ListaEnlazada = require("../src/listaenlazada");
const Editor = require("../src/Editor");

// RegistroClinico compatible (usa src/RegistroClinico si ya lo tienes creado)
let RegistroClinico;
try {
  RegistroClinico = require("../src/RegistroClinico");
} catch {
  RegistroClinico = class {
    constructor() {
      this.historiales = new Map();
    }
    obtenerHistorial(mascota) {
      if (!this.historiales.has(mascota)) {
        this.historiales.set(mascota, new ListaEnlazada());
      }
      return this.historiales.get(mascota);
    }
  };
}

const registro = new RegistroClinico();
const editor = new Editor(registro);

// Pruebas borde con pilas vacías
assert.strictEqual(editor.deshacer(), null);
assert.strictEqual(editor.rehacer(), null);

const A = { id: "A", fecha: "01/06", motivo: "Vacuna triple", veterinario: "Dra. Ríos", costo: 85000 };
const B = { id: "B", fecha: "02/06", motivo: "Control peso", veterinario: "Dr. Gómez", costo: 40000 };
const C = { id: "C", fecha: "03/06", motivo: "Urgencia leve", veterinario: "Dra. Ríos", costo: 95000 };

const resumirPila = (pila) =>
  pila.estaVacia()
    ? "[]"
    : `[${pila
        .aArreglo()
        .map((acc) => `${acc.tipo}(${acc.atencion.id})`)
        .join(" -> ")}]`;

const resumirHistorial = () =>
  `[${registro
    .obtenerHistorial("Lola")
    .aArreglo()
    .map((x) => x.id)
    .join(", ")}]`;

const imprimirPaso = (num, descripcion) => {
  console.log(
    `Paso ${num}: ${descripcion.padEnd(14)} | Historial: ${resumirHistorial().padEnd(12)} | Deshacer: ${resumirPila(
      editor.pilaDeshacer
    ).padEnd(36)} | Rehacer: ${resumirPila(editor.pilaRehacer)}`
  );
};

console.log("=== Secuencia de Prueba Deshacer / Rehacer ===");

// 1. agregar A
editor.agregar("Lola", A);
assert.deepStrictEqual(registro.obtenerHistorial("Lola").aArreglo(), [A]);
imprimirPaso(1, "agregar A");

// 2. agregar B
editor.agregar("Lola", B);
assert.deepStrictEqual(registro.obtenerHistorial("Lola").aArreglo(), [A, B]);
imprimirPaso(2, "agregar B");

// 3. eliminar A
editor.eliminar("Lola", (item) => item.id === "A");
assert.deepStrictEqual(registro.obtenerHistorial("Lola").aArreglo(), [B]);
imprimirPaso(3, "eliminar A");

// 4. deshacer (revierte eliminar A)
editor.deshacer();
assert.deepStrictEqual(registro.obtenerHistorial("Lola").aArreglo(), [A, B]);
imprimirPaso(4, "deshacer");

// 5. deshacer (revierte agregar B)
editor.deshacer();
assert.deepStrictEqual(registro.obtenerHistorial("Lola").aArreglo(), [A]);
imprimirPaso(5, "deshacer");

// 6. rehacer (reaplica agregar B)
editor.rehacer();
assert.deepStrictEqual(registro.obtenerHistorial("Lola").aArreglo(), [A, B]);
imprimirPaso(6, "rehacer");

// 7. agregar C (vacía pilaRehacer)
editor.agregar("Lola", C);
assert.deepStrictEqual(registro.obtenerHistorial("Lola").aArreglo(), [A, B, C]);
assert.strictEqual(editor.pilaRehacer.estaVacia(), true);
imprimirPaso(7, "agregar C");

// 8. rehacer (no hace nada porque pilaRehacer está vacía)
const efectoPaso8 = editor.rehacer();
assert.strictEqual(efectoPaso8, null);
assert.deepStrictEqual(registro.obtenerHistorial("Lola").aArreglo(), [A, B, C]);
imprimirPaso(8, "rehacer");

console.log("\n✔ Todas las aserciones de los 8 pasos pasaron correctamente.");