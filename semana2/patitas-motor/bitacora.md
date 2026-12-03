# Bitácora — MiniReto 2: Lista Enlazada (`ListaEnlazada`)

## 1. Cambios de referencias en `agregarAlFinal(dato)`

### Caso 1A: Lista vacía (`tamanio: 0` → `1`)
`cabeza` y `cola` apuntaban a `null`. Al insertar el primer nodo (`N1`), **ambas referencias** pasan a apuntar a `N1`.

```mermaid
flowchart LR
    subgraph Antes
        c1((cabeza)) --> null1([null])
        t1((cola)) --> null1
    end
    subgraph Después
        c2((cabeza)) --> N1["N1 (02/02)"]
        t2((cola)) --> N1
        N1 --> null2([null])
    end
```

### Caso 1B: Lista con un nodo (`tamanio: 1` → `2`)
`cabeza` y `cola` apuntan a `N1`. Se enlaza `cola.siguiente = N2` y se mueve únicamente `cola` hacia `N2`. `cabeza` no cambia.

```mermaid
flowchart LR
    subgraph Antes
        c1((cabeza)) --> N1["N1 (02/02)"]
        t1((cola)) --> N1
        N1 --> null1([null])
    end
    subgraph Después
        c2((cabeza)) --> N1b["N1 (02/02)"] --> N2["N2 (15/03)"] --> null2([null])
        t2((cola)) --> N2
    end
```

### Caso 1C: Lista con varios nodos (`tamanio: 2` → `3`)
`cabeza` está en `N1` y `cola` en `N2`. Solo se modifica `cola.siguiente` (`N2.siguiente = N3`) y se actualiza `cola = N3`. No se recorren los nodos intermedios.

```mermaid
flowchart LR
    subgraph Antes
        c1((cabeza)) --> N1["N1 (02/02)"] --> N2["N2 (15/03)"] --> null1([null])
        t1((cola)) --> N2
    end
    subgraph Después
        c2((cabeza)) --> N1b["N1 (02/02)"] --> N2b["N2 (15/03)"] --> N3["N3 (20/05)"] --> null2([null])
        t2((cola)) --> N3
    end
```

---

## 2. Cambios de referencias en `agregarAlInicio(dato)`

### Caso 2A: Lista vacía (`tamanio: 0` → `1`)
Idéntico al Caso 1A: tanto `cabeza` como `cola` pasan de `null` a apuntar al nuevo nodo `N1`.

```mermaid
flowchart LR
    subgraph Antes
        c1((cabeza)) --> null1([null])
        t1((cola)) --> null1
    end
    subgraph Después
        c2((cabeza)) --> N1["N1 (15/03)"]
        t2((cola)) --> N1
        N1 --> null2([null])
    end
```

### Caso 2B: Lista con un nodo (`tamanio: 1` → `2`)
El nuevo nodo antiguo (`N0`) apunta hacia la `cabeza` actual (`N0.siguiente = cabeza`), y luego `cabeza` se actualiza a `N0`. `cola` permanece apuntando a `N1`.

```mermaid
flowchart LR
    subgraph Antes
        c1((cabeza)) --> N1["N1 (15/03)"] --> null1([null])
        t1((cola)) --> N1
    end
    subgraph Después
        c2((cabeza)) --> N0["N0 (02/02 - papel)"] --> N1b["N1 (15/03)"] --> null2([null])
        t2((cola)) --> N1b
    end
```

### Caso 2C: Lista con varios nodos (`tamanio: 2` → `3`)
`N0.siguiente` apunta a `cabeza` (`N1`), y `cabeza` se mueve a `N0`. Ni `N1`, ni `N2`, ni `cola` requieren modificarse.

```mermaid
flowchart LR
    subgraph Antes
        c1((cabeza)) --> N1["N1 (15/03)"] --> N2["N2 (20/05)"] --> null1([null])
        t1((cola)) --> N2
    end
    subgraph Después
        c2((cabeza)) --> N0["N0 (02/02 - papel)"] --> N1b["N1 (15/03)"] --> N2b["N2 (20/05)"] --> null2([null])
        t2((cola)) --> N2b
    end
```

---

## 3. Análisis de complejidad temporal (Big O)

| Método | Complejidad | Justificación |
| :--- | :---: | :--- |
| `agregarAlFinal(dato)` | **$O(1)$** | Gracias al puntero directo `this.cola`, enlazar el nuevo nodo y mover `cola` toma un número fijo de asignaciones sin importar si la lista tiene 3 o 10.000 atenciones. |
| `agregarAlInicio(dato)` | **$O(1)$** | Solo enlaza `nuevoNodo.siguiente = this.cabeza` y actualiza `this.cabeza = nuevoNodo` en tiempo constante, sin ciclos. |
| `estaVacia()` | **$O(1)$** | Evalúa directamente `this.tamanio === 0`. |
| `obtenerTamanio()` | **$O(1)$** | Retorna el contador `this.tamanio` mantenido en cada inserción, evitando contar nodos con un bucle. |
| `recorrer(callback)` | **$O(n)$** | Visita cada uno de los $n$ nodos exactamente una vez siguiendo `actual = actual.siguiente` hasta `null`. |
| `aArreglo()` | **$O(n)$** | Recorre toda la lista de $n$ elementos para construir y devolver el arreglo resultante. |


## MiniReto 5 — Cola de Turnos (`Cola`)

### 1. Estado de la cola tras encolar a Lola, Toby y Mía, y desencolar una vez

Al encolar a Lola, Toby y Mía, `frente` apunta a Lola y `final` a Mía. Al ejecutar `desencolar()`, `frente` avanza hacia Toby (`frente = frente.siguiente`), Lola sale de la estructura y `final` permanece en Mía:

```mermaid
flowchart LR
    subgraph Antes_de_desencolar["Después de encolar Lola, Toby y Mía"]
        f1((frente)) --> N1["Lola (08:00)"] --> N2["Toby (08:10)"] --> N3["Mía (08:15)"] --> null1([null])
        fin1((final)) --> N3
    end
    subgraph Despues_de_desencolar["Después de desencolar() 1 vez"]
        f2((frente)) --> N2b["Toby (08:10)"] --> N3b["Mía (08:15)"] --> null2([null])
        fin2((final)) --> N3b
    end
```

### 2. Comparación de rendimiento y complejidad: `Cola` (Nodos) vs `Array` (`push`/`shift`)

| Operación | `Cola` con Nodos | `Array` nativo (`push` / `shift`) |
| :--- | :---: | :---: |
| Encolar (`encolar` / `push`) | **$O(1)$** | **$O(1)$** amortizado |
| Desencolar (`desencolar` / `shift`) | **$O(1)$** | **$O(n)$** |
| Ver frente (`verFrente` / `arr[0]`) | **$O(1)$** | **$O(1)$** |
| Tamaño / Vacía | **$O(1)$** | **$O(1)$** |
| **Total para $n = 100.000$ turnos** | **$O(n)$** (~5–15 ms) | **$O(n^2)$** (~1.500–3.500 ms) |

**Explicación de la diferencia:**
* En un arreglo, los elementos ocupan posiciones contiguas en memoria (`0, 1, 2, ...`). Cada llamada a `shift()` elimina el índice `0` y obliga al motor de JavaScript a **desplazar uno por uno** los $n - 1$ elementos restantes hacia la izquierda para reindexarlos. Repetir esto $100.000$ veces genera $\approx \frac{n(n-1)}{2} \approx 5 \times 10^9$ movimientos ($O(n^2)$).
* En nuestra `Cola`, los nodos están enlazados por referencias. `desencolar()` únicamente reasigna `this.frente = this.frente.siguiente` en tiempo constante $O(1)$, sin tocar los demás nodos de la fila.

## MiniReto 7 — Pila y Sistema Deshacer/Rehacer (`Pila` y `Editor`)

### 1. Decisión de diseño de `Pila` (Nodos vs Arreglo)
Se implementó `Pila` utilizando `Nodo` (enlazando cada elemento nuevo sobre `this.tope`). Aunque un arreglo con `push` y `pop` ofrece $O(1)$ amortizado, la implementación con nodos garantiza **$O(1)$ estricto en el peor caso** (nunca necesita redimensionar ni copiar bloques de memoria al crecer), mantiene el espacio proporcional exacto a los elementos activos y conserva la misma arquitectura de referencias usada en `ListaEnlazada` y `Cola`.

### 2. Traza de estados en los 8 pasos de prueba (`tope` a la izquierda)

| Paso | Operación | Historial de Lola | `pilaDeshacer` (`tope -> base`) | `pilaRehacer` (`tope -> base`) |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `agregar A` | `[A]` | `[AGREGAR(A)]` | `[]` |
| **2** | `agregar B` | `[A, B]` | `[AGREGAR(B) -> AGREGAR(A)]` | `[]` |
| **3** | `eliminar A` | `[B]` | `[ELIMINAR(A) -> AGREGAR(B) -> AGREGAR(A)]` | `[]` |
| **4** | `deshacer` | `[A, B]` | `[AGREGAR(B) -> AGREGAR(A)]` | `[ELIMINAR(A)]` |
| **5** | `deshacer` | `[A]` | `[AGREGAR(A)]` | `[AGREGAR(B) -> ELIMINAR(A)]` |
| **6** | `rehacer` | `[A, B]` | `[AGREGAR(B) -> AGREGAR(A)]` | `[ELIMINAR(A)]` |
| **7** | `agregar C` | `[A, B, C]` | `[AGREGAR(C) -> AGREGAR(B) -> AGREGAR(A)]` | `[]` *(vaciada por nueva acción)* |
| **8** | `rehacer` | `[A, B, C]` | `[AGREGAR(C) -> AGREGAR(B) -> AGREGAR(A)]` | `[]` *(sin efecto)* |