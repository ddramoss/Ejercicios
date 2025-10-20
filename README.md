# Desafíos Algorítmicos – Optimización y Análisis de Patrones

Este proyecto contiene la implementación de dos algoritmos avanzados en JavaScript, diseñados para evaluar habilidades de resolución de problemas, optimización y análisis de datos.

---

## Contenido

### Algoritmo 1: LRU Cache (Least Recently Used)

Implementa un sistema de **cache LRU** eficiente que mantiene una capacidad máxima y elimina los elementos menos usados recientemente.

#### Requisitos
- Las operaciones `get` y `put` deben tener **complejidad O(1)**.
- Se debe respetar la **capacidad máxima**.
- Se deben usar **estructuras de datos eficientes** (por ejemplo: `Map`, `Set`, `LinkedList`).

#### Ejemplo de uso:
```js
const cache = new LRUCache(3);

cache.put("a", 1);
cache.put("b", 2);
cache.put("c", 3);

console.log(cache.get("a")); // 1 (mueve "a" al final como más reciente)

cache.put("d", 4); // elimina "b" (menos usado recientemente)
```

#### Estructura esperada:
```js
class LRUCache {
  constructor(capacity) {
    // Inicializa la capacidad y la estructura interna
  }

  get(key) {
    // Retorna el valor si existe, o null si no
  }

  put(key, value) {
    // Inserta o actualiza un valor en el cache
  }
}
```

---

### Algoritmo 2: Detección de Actividad Sospechosa en Logs

Analiza registros de acceso (logs) para **detectar patrones sospechosos**, como ataques de fuerza bruta, spam o comportamiento anómalo.

#### Estructura de los logs:
```js
{
  ip: "192.168.1.1",
  endpoint: "/api/login",
  timestamp: 1697123456789,
  status: 401,
  user_agent: "Mozilla/5.0...",
  response_time: 150
}
```

#### Ejemplo de configuración:
```js
{
  max_requests_per_minute: 60,
  max_failed_logins: 5,
  suspicious_endpoints: ["/api/login", "/api/admin"],
  time_window: 300000 // 5 minutos en milisegundos
}
```

#### Objetivos del análisis:
1. Detectar **IPs con exceso de requests** por minuto.  
2. Identificar **patrones de fuerza bruta** (múltiples fallos de login).  
3. Analizar **acceso masivo a endpoints sensibles**.  
4. Detectar **anomalías por User-Agent o frecuencia irregular**.  

#### Ejemplo de función:
```js
function detectarActividadSospechosa(logs, config) {
  return {
    ips_sospechosas: [],
    ataques_fuerza_bruta: [],
    endpoints_bajo_ataque: [],
    anomalias_detectadas: [],
    total_eventos_sospechosos: 0,
  };
}
```

#### Consideraciones:
- Eficiencia máxima: **O(n log n)**.  
- Uso de **ventanas de tiempo deslizantes** para el análisis temporal.  
- Detección simultánea de múltiples tipos de patrones.  
- Posible extensión para reportes visuales o métricas agregadas.

---

## Tecnologías

- **Lenguaje:** JavaScript (ES6+)
- **Dependencias:** ninguna (implementación pura en JS)

---

## Ejecución

Clona el repositorio:
   ```bash
   git clone https://github.com/ddramoss/Ejercicios.git
   cd Ejercicios
   ```
---

## Autor
**Diego Ramos**  
Desarrollador Full Stack - Colombia  
