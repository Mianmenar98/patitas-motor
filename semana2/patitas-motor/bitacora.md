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