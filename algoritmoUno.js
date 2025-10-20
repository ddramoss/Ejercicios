/**********************************************************
 *                  Análisis de Patrones
***********************************************************/

/**
* Clase Node usada para los nodos de la lista doblemente enlazada.
* Cada nodo representa una entrada del cache (clave + valor) y sus punteros (enlaces).
*/
class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}
/**
 * @param {number} capacity - Capacidad máxima del cache
 */
class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;

        // Map para hacer búsquedas por clave.
        this.map = new Map();


        this.head = new Node(null, null); // Inicio de la lista (más reciente)
        this.tail = new Node(null, null); // Fin de la lista (menos reciente)

        // Enlaces entre los nodos.
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }
    /**
     * Obtiene un valor del cache
     * @param {string} key - Clave a buscar
     * @returns {any} Valor encontrado o null
     */
    get(key) {
        // Si la clave no está en el mapa, retornamos null
        if (!this.map.has(key)) 
            return null;

        // Si existe, obtenemos el nodo
        const node = this.map.get(key);
        // Lo movemos al frente (más recientemente usado)
        this.moveToFront(node);
        // Devolvemos su valor
        return node.value;
    }
    /**
     * Almacena un valor en el cache
     * @param {string} key - Clave
     * @param {any} value - Valor a almacenar
     */
    put(key, value) {
        // Si la clave ya existe, actualizamos el valor y movemos el nodo al frente
        if (this.map.has(key)) {
            const node = this.map.get(key);
            node.value = value;
            this.moveToFront(node);
            return;
        }

        // Si está lleno, elimina el menos usado
        if (this.map.size >= this.capacity) {
            this.removeLeastUsed();
        }

        // Crea nodo nuevo y lo agrega al frente
        const newNode = new Node(key, value);
        this.addToFront(newNode);
        this.map.set(key, newNode);
    }

     // Mueve nodo al frente (más recientemente usado)
    moveToFront(node) {
        this.removeNode(node);
        this.addToFront(node);
    }

    // Agrega un nodo después del head
    addToFront(node) {
        node.next = this.head.next;
        node.prev = this.head;
        this.head.next.prev = node;
        this.head.next = node;
    }

    // Elimina un nodo de la lista (Se modifican los enlaces)
    removeNode(node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    // Elimina el menos recientemente usado (último antes del tail)
    removeLeastUsed() {
        const lru = this.tail.prev;
        this.removeNode(lru);
        this.map.delete(lru.key);
    }
}

// Ejemplo de uso:
const cache = new LRUCache(3);
cache.put("a", 1);
cache.put("b", 2);
cache.put("c", 3);
cache.get("a"); // Mueve "a" al final
cache.put("d", 4); // Elimina "b" (menos usado recientemente)