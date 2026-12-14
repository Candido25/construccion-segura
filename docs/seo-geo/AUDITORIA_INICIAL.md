# Auditoría inicial — 14 de diciembre de 2026

Base: main, commit 644da3049db0eabee9944211b71126965e100887. Árbol inicialmente limpio. Rama sprint/seo-geo-aeo. Auditoría del código local; la versión publicada no pudo consultarse por denegación del proxy (403).

## Arquitectura y despliegue
HTML/CSS/JS estáticos en raíz; cliente PWA en frontend/app; API FastAPI en backend con 3786 preguntas y 2323 parámetros normativos. Python 3.12 y Node 24 disponibles. requirements.txt fija FastAPI y Uvicorn; no hay paquete npm ni compilación web. prepare_frontend.py genera public con 127 archivos mediante manifiesto explícito. GitHub Pages publica exclusivamente public al cambiar main. Android es un componente independiente, fuera del objetivo SEO; no se compiló ni se solicitaron claves de firma.

## Matriz de evidencia
|Parámetro|Estado inicial / evidencia|Deficiencia|Criticidad|Mejora|Archivo|Verificación|
|---|---|---|---|---|---|---|
|HTML recuperable|Contenido principal en HTML|Secciones y navegación adicionales se inyectan por JS|Media|Migración futura revisada de módulos técnicos|site-global.js, recubrimiento-observation.js|Comparar HTML y DOM|
|Metadatos/canonical|35 URL en dos sitemaps, títulos y descripciones presentes|Faltaba prueba integrada sitemap/canonical|Media|Validador SEO|scripts/check_seo.py|35 URL coherentes|
|Entidades|Person/Service/ProfessionalService aislados|Sin identificadores compartidos|Media|Relacionar entidades y páginas|seis HTML principales|JSON-LD local|
|Identidad profesional|CIP y CIV ya visibles|check_site rechaza Ingeniero Civil en tres páginas|Alta|Resolver conflicto editorial con propietario; conservar credenciales|nosotros, servicios, saneamiento|Fallo inicial documentado|
|Rastreo|robots permite / y declara dos sitemaps|No se confirmó configuración HTTP de producción|Media|Consultar fuentes y producción antes de modificar|robots.txt|Solicitud externa pendiente|
|Enlaces locales|check_site no informó destinos ausentes ni ID duplicados|Enlaces externos no comprobados|Media|Comprobación HTTP posterior|public/**/*.html|Validador local / acceso pendiente|
|Analítica|GA4 después de consentimiento|Enviaba URL completa y texto del enlace; URL de página con query|Alta|Minimizar payload y comprobar revocación|privacy.js, script.js|Prueba Chromium|
|Caché PWA|service-worker v27|Tres validadores esperan v26|Media|Corregir contrato en tarea separada, sin degradar caché|scripts/check_*|Fallos reproducidos|
|Imágenes|30 raster pasan check_assets|CWV y presupuesto de bytes sin medición de campo|Media|Medir con Search Console/Lighthouse|assets, styles.css|Pendiente datos reales|
|Seguridad de publicación|public excluye backend/docs/scripts|Publicar raíz expondría archivos internos|Alta|Mantener empaquetado explícito|prepare_frontend.py, static.yml|Comprobación de exclusión|
|Móvil y accesibilidad|viewport, lang y controles presentes|Sin auditoría WCAG completa|Media|Smoke responsive y revisión posterior de teclado/contraste|HTML/CSS|Ocho rutas en Chromium|
|Biblioteca|errores/, casos/, biblioteca-tecnica.html y fuentes RNE|No se verificó vigencia legal ni consentimiento de casos|Alta|Inventario y revisión por responsable|docs existentes, errores/, casos/|No añadir casos ni normas sin revisión|
|Autoridad externa|LinkedIn existente enlazado|Sin acceso a perfiles GBP, Bing, redes ni consolas|Media|Plan de consistencia, sin modificaciones externas|nosotros.html, contacto.html|Revisión manual pendiente|

No se halló un bloqueo de instalación. Los fallos de identidad/caché son inconsistencias preexistentes del repositorio, no fallos del entorno. No se afirma que todos los requisitos SEO estén resueltos.
