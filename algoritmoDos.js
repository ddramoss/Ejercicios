/**********************************************************
 *                  Optimización de Cache
 ***********************************************************/

/**
 * Analiza logs de acceso a una API para detectar patrones sospechosos
 * y posibles ataques de fuerza bruta o spam
 *
 * @param {Array<Object>} logs - Array de logs de acceso
 * @param {Object} config - Configuración de detección
 * @returns {Object} Reporte de actividad sospechosa
 * 
 */
function detectarActividadSospechosa(logs, config) {
    // Ordenamos los logs por timestamp
    logs.sort((a, b) => a.timestamp - b.timestamp);

    // Estructuras para análisis
    const peticionesPorIP = new Map(); // ip -> timestamps
    const fallosPorIP = new Map(); // ip -> cantidad de fallos en login
    const accesosPorEndpoint = new Map(); // endpoint -> cantidad de accesos
    const userAgents = new Map(); // user_agent -> contador
    const anomalias = []; // lista de patrones raros

    // Umbrales de configuración
    const {
        max_requests_per_minute,
        max_failed_logins,
        suspicious_endpoints,
        time_window,
    } = config;

    // Recorremos cada log en orden
    for (const log of logs) {
        const {
            ip,
            endpoint,
            timestamp,
            status,
            user_agent,
            response_time
        } = log;

        // Tiempo por IP
        if (!peticionesPorIP.has(ip)) peticionesPorIP.set(ip, []);
        const timestamps = peticionesPorIP.get(ip);
        timestamps.push(timestamp);

        // Quita las peticiones que sean más viejos de 1 minuto.
        const limite = timestamp - 60000; // 1 minuto
        while (timestamps.length && timestamps[0] < limite) timestamps.shift();

        // Si excede el máximo por minuto -> IP sospechosa.
        if (timestamps.length > max_requests_per_minute) {
            anomalias.push({
                tipo: "exceso_requests",
                ip,
                count: timestamps.length
            });
        }


        // Detección de fuerza bruta.
        if (endpoint === "/api/login") {
            if (status === 401) {
                // fallo
                fallosPorIP.set(ip, (fallosPorIP.get(ip) || 0) + 1);
                if (fallosPorIP.get(ip) >= max_failed_logins) {
                    anomalias.push({
                        tipo: "fuerza_bruta",
                        ip,
                        intentos: fallosPorIP.get(ip)
                    });
                }
            } else {
                // Reinicia contador.
                fallosPorIP.set(ip, 0);
            }
        }

        // Endpoints sensibles
        if (suspicious_endpoints.includes(endpoint)) {
            accesosPorEndpoint.set(endpoint, (accesosPorEndpoint.get(endpoint) || 0) + 1);
            //Si pasa un número grande (por ejemplo 100 veces), lo marcamos como "bajo ataque".
            if (accesosPorEndpoint.get(endpoint) > 100) {
                anomalias.push({
                    tipo: "endpoint_bajo_ataque",
                    endpoint
                });
            }
        }

        // Anomalías por User-Agent o latencia
        userAgents.set(user_agent, (userAgents.get(user_agent) || 0) + 1);

        // Si la respuesta tarda más de 2 segundos -> posible ataque o saturación.
        if (response_time > 2000) {
            anomalias.push({
                tipo: "respuesta_lenta",
                ip,
                response_time
            });
        }

        // Si el user_agent contiene palabras como: bot, crawler o spider -> sospechoso.
        if (/bot|crawler|spider/i.test(user_agent)) {
            anomalias.push({
                tipo: "user_agent_sospechoso",
                ip,
                user_agent
            });
        }
    }

    // Resumen
    const ipsSospechosas = Array.from(peticionesPorIP.keys()).filter(ip => {
        const tiempos = peticionesPorIP.get(ip);
        return tiempos.length > max_requests_per_minute;
    });

    const ataquesFuerzaBruta = Array.from(fallosPorIP.entries())
        .filter(([_, fallos]) => fallos >= max_failed_logins)
        .map(([ip]) => ip);

    const endpointsBajoAtaque = Array.from(accesosPorEndpoint.entries())
        .filter(([_, count]) => count > 100)
        .map(([endpoint]) => endpoint);

    return {
        ips_sospechosas: ipsSospechosas,
        ataques_fuerza_bruta: ataquesFuerzaBruta,
        endpoints_bajo_ataque: endpointsBajoAtaque,
        anomalias_detectadas: anomalias,
        total_eventos_sospechosos: anomalias.length,
    };
}

const logs = [
  { ip: "192.168.1.1", endpoint: "/api/login", timestamp: 1000, status: 401, user_agent: "Mozilla", response_time: 150 },
  { ip: "192.168.1.1", endpoint: "/api/login", timestamp: 2000, status: 401, user_agent: "Mozilla", response_time: 200 },
  { ip: "192.168.1.1", endpoint: "/api/login", timestamp: 3000, status: 401, user_agent: "Mozilla", response_time: 180 },
  { ip: "192.168.1.1", endpoint: "/api/login", timestamp: 4000, status: 401, user_agent: "Mozilla", response_time: 200 },
  { ip: "192.168.1.1", endpoint: "/api/login", timestamp: 5000, status: 401, user_agent: "Mozilla", response_time: 220 },
  { ip: "192.168.1.1", endpoint: "/api/login", timestamp: 6000, status: 200, user_agent: "Mozilla", response_time: 250 },
  { ip: "192.168.1.2", endpoint: "/api/admin", timestamp: 7000, status: 200, user_agent: "bot-scan", response_time: 1500 },
];

const config = {
  max_requests_per_minute: 5,
  max_failed_logins: 3,
  suspicious_endpoints: ["/api/login", "/api/admin"],
  time_window: 300000, // 5 minutos en ms
};

console.log(detectarActividadSospechosa(logs, config));