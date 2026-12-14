# Resultados — 14 diciembre 2026

## Instancia preparada
Python 3.12.14, Node 24.22.3; venv /workspace/.venvs/construccion-segura con requirements y Pillow 11.3.0/tinycss2 1.4.0. Playwright 1.55.0 instalado fuera del checkout con caché en /workspace (el intento inicial falló por caché npm no escribible en HOME; corregido sin modificar manifests). Chromium del sistema. Generación repetida de public: 127 archivos. Dependencias instaladas con verificación TLS normal. Sin secretos adicionales.

## Comparación inicial/final
|Comprobación|Inicial|Final|
|---|---|---|
|prepare_frontend.py|Pasa|Pasa, repetido|
|check_assets|30 raster pasan|30 raster pasan|
|check_resources|Pasa|Pasa|
|check_site|Falla en tres páginas por Ingeniero Civil|Pasa en 40 HTML; regla de especialidad actualizada según encargo|
|check_normativa|2323 parámetros, 1398 elementos, 80 categorías|Mismos conteos, pasa|
|check_app_content|14 preguntas destacadas válidas|Pasa|
|check_phase0_cleanup|Pasa|Pasa|
|check_app_architecture|Exige v26 frente a v27|Pasa: expectativa actualizada a v27, recursos y lógica aún verificados|
|check_phase1_mvp|Exige v26 frente a v27|Pasa: expectativa actualizada a v27, recursos y lógica aún verificados|
|check_normative_frontend|Exige v26 frente a v27|Pasa: expectativa actualizada a v27, recursos y lógica aún verificados|
|check_seo.py|No existía|35 URL de sitemap con H1/descripción/canonical, parseo JSON-LD y seis grafos pasan|
|Sintaxis de todos los JS de public|No ejecutada como conjunto inicial|Pasa con node --check|
|Chromium móvil|Sin medición inicial|8 rutas, H1 único, ancho 390 sin overflow, cero errores JavaScript|
|Analítica consentida y revocación|Inspección: URL y texto completos enviados|Prueba local pasa; payload sin mensaje, query/hash ni destino WhatsApp|
|Búsqueda de app con API local|Sin medición inicial|Pasa: petición real, CORS permitido y respuesta visible|

## Pruebas funcionales ejecutadas
- Web y API en puertos 5500 y 9000. HTTP 200 con cuerpo para /, /app/, robots y ambos sitemaps.
- API /salud: activo, 3786 preguntas, 2323 parámetros. /buscar?termino=concreto: 217 encontrados, diez mostrados. Consulta normativa concreto: 148 encontrados. Los conteos prueban acceso a datos, no exactitud normativa.
- Chromium en /, nosotros, contacto, servicios, visita técnica, saneamiento, biblioteca y app. No sustituye una auditoría WCAG o de rendimiento.
- Prueba de consentimiento: sin loader GA inicialmente, aceptar inicializa, clic WhatsApp genera evento de contacto y generate_lead sin texto/destino; retirar consentimiento impide nuevos eventos propios. HTTPS externo bloqueado deliberadamente por el runner; no se comprobó recepción en GA.
- /backend/api.py, /AGENTS.md, /docs/seo-geo/AUDITORIA_INICIAL.md y /scripts/check_seo.py devuelven 404 desde public.
- CSV: 50 filas de consultas pendientes y columnas consistentes; no contiene resultados experimentales.
- git diff --check: pasa. Precios, credenciales, datos de contacto y contenido visual se conservaron.

## Cómo repetir
Desde /workspace/construccion-segura, activar venv y ejecutar python scripts/prepare_frontend.py; luego python scripts/check_seo.py y los tres run_frontend_validator por separado. Con servidor public en 5500, ejecutar NODE_PATH=/workspace/tools/seo-browser/node_modules node scripts/check_seo_browser.cjs. El runner usa /usr/bin/chromium, bloquea HTTPS externo y guarda captura en /tmp/seo-mobile-contact.png. Para API: uvicorn backend.api:app --port 9000; probar rutas descritas. No servir raíz.

## Límites
Parseo JSON-LD y coherencia local no equivalen a validación de Schema.org completa, Rich Results Test ni elegibilidad comercial. Se ejecutaron Lighthouse y axe locales; no se ejecutaron CWV de campo, revisión manual exhaustiva de accesibilidad, Android, comparación visual exhaustiva manual, verificación de enlaces externos, pruebas de motores de IA o consolas. HTTPS público/documentación oficial: denegados por proxy 403; pendientes tras configuración de red. No se aplicaron cambios en producción.

## Configuración reutilizable
Guardados install_script y start_skill y propuesta de acceso restringido a documentación oficial, dominio público, Render y fuentes de Google, preservando presets. El guardado confirmó status saved y requires_publish true. No ejecuta ni publica por sí mismo. Instalación y arranque están probados en esta instancia; restauración en tarea nueva y publicación del entorno aún no verificadas.

## Continuación: validación ampliada y correcciones
Los cuatro fallos iniciales están corregidos. La especialidad Ingeniería Civil ya figura en las páginas y fue solicitada por el propietario; se retiró la prohibición histórica de los validadores y su duplicado de CI, manteniendo controles de enlaces, ID y títulos técnicos. La expectativa v27 coincide con la versión de la PWA ya existente, sin alterar su caché ni retirar comprobaciones funcionales.

Diez comandos de validación pasan; sus códigos y salidas completas están en validadores-locales.json. Se repitió el smoke móvil después de los cambios. Nuevo workflow seo-validation.yml prepara Chromium y ejecuta metadatos, consentimiento, rutas móviles y accesibilidad; sus resultados de GitHub se registrarán por separado.

Axe-core 4.11.0 / Playwright 1.55.0: nueve rutas (incluida una ficha técnica) con reglas WCAG 2 A/AA y 2.1 AA. Al inicio: 18 nodos con contraste insuficiente en la app. Después de oscurecer texto dorado/verde y usar texto azul oscuro en botones amarillos: cero infracciones automáticas en las nueve rutas. No equivale a conformidad WCAG completa: estados interactivos, teclado y revisión humana siguen pendientes. Ejecutar NODE_PATH=/workspace/tools/seo-browser/node_modules node scripts/check_seo_accessibility.cjs con servidor 5500; salida /tmp/seo-accessibility.json.

Lighthouse 12.8.2 en portada móvil local: accesibilidad 99→100, SEO 100→100, buenas prácticas 96→96. Se corrigió role dialog sobre aside usando contenedor neutro y dimensiones faltantes de una imagen. El encabezado principal ya no se oculta durante la inicialización de animaciones. La prueba de carga asíncrona de fuentes no mejoró el resultado y se retiró; la carga de fuentes conserva su configuración original.

Rendimiento: 74→74/100; LCP local 9.5→9.7 s, CLS 0.000. La portada aún requiere optimización; las fuentes externas fallan por restricciones del proxy y el servidor simple no reproduce CDN/compresión de Pages. No se afirma mejora de velocidad ni cumplimiento de CWV. Datos resumidos en accesibilidad-rendimiento.json.

## Validación en GitHub y discrepancia visual preexistente
PR: https://github.com/Candido25/construccion-segura/pull/110 — rama sprint/seo-geo-aeo, sin fusión ni despliegue.

GitHub confirmó las suites validate-static-site, validate-repository, validar-aplicacion y seo-browser (rutas móviles, consentimiento y axe). El runner ubuntu-latest pasó a Ubuntu 26.04, incompatible con Playwright 1.55.0; se fijaron ambos workflows de navegador a Ubuntu 24.04. Las anotaciones de errores de instalación y comparación permiten diagnosticar sin descargar logs bloqueados por la red local.

La suite Visual regression ejecutó las interacciones normativas correctamente y completó las capturas. Falla al comparar con backup/estable: dimensiones distintas en home-desktop-full, home-tablet-full y home-mobile-full; diferencia de píxeles de 0.009265 en home-desktop-viewport, sobre umbral 0.001.

Se ejecutó un control con el código original de main (644da3049db0eabee9944211b71126965e100887), usando el mismo workflow y respaldo. Reprodujo las mismas cuatro discrepancias: https://github.com/Candido25/construccion-segura/actions/runs/49392211163 (job 152019180444). El control prueba que el fallo de la suite ya existe antes de este sprint; no prueba igualdad visual completa ni descarta toda diferencia menor. En el control, MAE de viewport 1.0365; en la rama 1.0759, ambos fuera del umbral original.

El respaldo está ocho commits por detrás de main y todavía contiene «Saneamiento predial» y la cobertura anterior, frente a «Saneamiento físico-legal» y el nuevo contenido ya incorporado en main. No se revirtió contenido vigente ni se modificaron umbrales o referencia para forzar un aprobado. Revisar y aprobar una nueva referencia visual en tarea separada.

Ejecuciones de la rama con resultados: SEO/accessibilidad https://github.com/Candido25/construccion-segura/actions/runs/49391792676 ; comparación con respaldo https://github.com/Candido25/construccion-segura/actions/runs/49391792728 . Las ejecuciones posteriores a cambios de documentación se muestran en el PR.
