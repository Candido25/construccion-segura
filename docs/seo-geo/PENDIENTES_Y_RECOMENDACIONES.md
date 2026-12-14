# Pendientes y limitaciones

## Antes de integrar
- Los validadores de identidad y caché se corrigieron en este sprint: Ingeniería Civil es parte del encargo del propietario; v27 es la versión existente de la PWA. No se cambiaron credenciales ni se rebajó la caché.
- Revisar diff y contenido con el profesional; las plantillas/editorial son borradores privados. No se añadieron nuevas afirmaciones normativas.
- Rama subida y PR #110 abierto. Acceso de escritura GitHub confirmado; la fusión y el despliegue siguen pendientes.
- Revisar referencia visual backup/estable: la comparación falla también con el main original, según el control documentado en RESULTADOS_VALIDACION.md. No se cambiaron umbrales ni se sustituyó la referencia.

## Acceso externo
El proxy denegó consultas de documentación oficial y sitio público. Se proponen dominios necesarios en configuración, conservando los presets. Guardar/publicar la configuración no demuestra que las URLs ya funcionen: repetir comprobaciones tras propagación. Las fuentes listadas están pendientes, no consultadas exitosamente.

Revisar producción: HTTPS, redirects www/apex e index.html, 404 real, cabeceras, robots servido, CDN/WAF, enlaces externos, Google Search Console, Bing Webmaster Tools y GA. No se dispone de acceso a consolas o perfiles empresariales. No compartir claves en chat; usar conexiones/configuración seguras cuando un paso concreto lo requiera.

## Trabajo posterior
WCAG manual completa y estados adicionales, CWV de campo, vigencia RNE/SUNARP, propiedad y coherencia de perfiles, permisos documentales de casos existentes, métricas comerciales. No hay presupuesto ni autorización para pagos. No se promete indexación ni recomendación.

## Despliegue futuro autorizado
1. Revisar rama y resolver fallos previos; preparar PR con alcance, riesgos y validación.
2. Ejecutar prepare_frontend.py y validadores; comprobar que solo public se publica.
3. Propietario autoriza integración. Merge en main activa .github/workflows/static.yml y Pages; no hacerlo antes.
4. Después del despliegue, repetir HTTP/robots/sitemap/canonical/contacto y comprobar cobertura en consolas.
5. Revertir PR si aparece regresión, reconstruir y seguir el mismo flujo autorizado.

La preparación del entorno está separada de la aprobación editorial y la publicación del sitio. El estado de pruebas se detalla en RESULTADOS_VALIDACION.md.
