# Guía de monitoreo

Cada mes ejecutar las mismas 50 consultas del CSV. Mantener plataforma/modelo, país Perú/Lima, sesión y personalización, búsqueda activada o no y fecha. Separar pruebas con sesión nueva de pruebas personalizadas. Guardar URL de fuente o captura con datos personales ocultos. No automatizar plataformas si no está permitido; no se ejecutó ninguna consulta en este trabajo.

Registrar por consulta: fecha, plataforma, modelo identificable, ubicación, búsqueda web, personalización, marca, profesional, cita web, recomendación comercial, competidores, fuentes y evidencia. Campos vacíos significan pendiente, no resultado negativo. Repetir en varios momentos; las respuestas varían. No extrapolar una posición fija ni causalidad desde una mención.

- Mención = consultas con marca / consultas efectivamente evaluadas ×100.
- Citación = consultas con cita al dominio / consultas efectivamente evaluadas ×100.
- Recomendación = consultas comerciales con recomendación / consultas comerciales evaluadas ×100.
- Contratación = contrataciones atribuidas a IA / contactos identificados de IA ×100.
- Con denominador cero, resultado no disponible.

## Analítica y conversiones
GA existente G-P6R5L9D52M solo tras consentimiento. Eventos existentes de WhatsApp/teléfono/correo y generate_lead representan clics, no contratación. service_line separa saneamiento/orientación. Revisar en GA los eventos de acceso a app y el conjunto de eventos data-track; no hay formulario propio que justifique inventar envíos.

Configurar generate_lead como evento clave desde GA si procede; verificar primero en DebugView con consentimiento y sin datos personales. Revisar medición mejorada y desactivar captura automática de formularios/búsquedas/salidas si recoge texto o URLs. Esta configuración externa no fue auditada ni modificada.

Referencias conocidas (ChatGPT, Gemini, Copilot, Perplexity, Google, Bing y redes seleccionadas) conservan solo origen, nunca ruta ni query. Si no hay referrer, la atribución permanece desconocida. No se persisten ni se transmiten UTM arbitrarios: las URLs del visitante permanecen intactas, pero page_location analítico elimina query/hash por privacidad. Diseñar una lista cerrada de códigos de campaña antes de activar atribución detallada; no registrar consultas libres como campaign ni mensajes de WhatsApp.

Solicitar al cliente, de forma voluntaria: «¿Cómo nos encontró? Buscador, IA, red social, recomendación, otro; ¿qué plataforma?». Registrar conteos mensuales separados de clics y contrataciones, sin nombres/teléfonos en la hoja analítica. Las llamadas por recomendación de IA pueden no generar visita web.

Search Console/Bing: verificar propiedad mediante métodos oficiales, sitemap, cobertura, CTR y consultas. Priorizar impresiones altas, posición 4–15 y CTR bajo. Sin acceso actual, no existen cifras base. Bing AI Performance e IndexNow quedan sujetos a disponibilidad y revisión oficial.
