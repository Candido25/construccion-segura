# Registro de cambios

Rama sprint/seo-geo-aeo. Sin cambios en main ni despliegue. Rama subida y PR #110 abierto: https://github.com/Candido25/construccion-segura/pull/110 .

- index.html, nosotros.html, servicios.html, saneamiento-fisico-legal.html, visita-tecnica-obra-lima.html, contacto.html: IDs persistentes en datos existentes, WebSite/WebPage, AboutPage/ContactPage y BreadcrumbList según corresponda. No cambia el contenido visual, precios, teléfono, correo ni credenciales.
- privacy.js: consentimiento de ejecución explícito; page_location sin query/hash; referrer limitado a orígenes reconocidos, sin rutas ni consultas; se conserva elección de solo necesarias y retirada.
- script.js: eventos propios sin URL de destino ni texto de enlace; conserva tipo de evento y línea de servicio, sin mensajes de clientes.
- scripts/check_seo.py: verifica URL de sitemap, canonical, H1, descripción y parseo JSON-LD del paquete público.
- docs/seo-geo/: auditoría, diagnóstico, plan, mapa, calendario, banco y plantillas, validación y pendientes.

Se conservan robots, sitemaps, caché PWA, política de entrenamiento, aplicación y API. No se habilitaron servicios de pago, IndexNow, llms.txt ni nuevas integraciones externas.

Reversión: revisar git diff y restaurar únicamente los archivos de este sprint desde el commit base si aún no hay otros cambios. Si se integra en el futuro, revertir el commit/PR del sprint, reconstruir public y desplegar mediante el flujo autorizado. No usar reset --hard ni descartar trabajo ajeno.

## Continuación autorizada
- 14 artículos en errores/ y casos/: los autores y editores existentes se enlazan con los mismos identificadores de Person/Organization; la firma visible enlaza al perfil. Sin cambiar fechas de revisión ni atribuir revisiones nuevas.
- Validadores de identidad: retirada la prohibición de Ingeniería Civil, incompatible con el encargo profesional; se mantienen controles de títulos técnicos y enlaces. Se elimina su comprobación duplicada de CI.
- Tres validadores de caché: expectativa v27, manteniendo comprobaciones de recursos y funciones. Service worker intacto.
- App brand.css/phase1-mvp.css: colores de texto más oscuros y legibles, conservando el amarillo de marca y el diseño.
- privacy.js: contenedor neutro compatible con role dialog. index.html: dimensiones de una imagen ya existente. script.js: la presentación principal permanece visible sin esperar al observador de animación.
- CI: check_seo.py en site-checks y nuevo workflow de rutas móviles, consentimiento y axe-core, con dependencias externas al checkout.

- Workflows de navegador fijados a Ubuntu 24.04, compatible con Playwright 1.55.0. Diagnóstico de fallos en anotaciones y ejecución manual con ref opcional para verificar defectos previos sin modificar umbrales.
- Control independiente sobre main original confirma cuatro discrepancias visuales previas respecto del respaldo. No se forzó un aprobado. Las otras cuatro suites pasan en GitHub.
