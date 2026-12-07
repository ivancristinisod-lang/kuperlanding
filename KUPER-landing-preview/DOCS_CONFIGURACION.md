# KUPER Medicina Estética — Guía de Configuración y Mantenimiento

Este documento detalla dónde modificar cada dato, fotografía y contenido antes de publicar la versión definitiva de **KUPER Medicina Estética**.

## 1. Configuración general, WhatsApp y redes sociales
Archivo: `src/config/site.ts`

- `whatsappNumber` y `whatsappDisplay`: Configurados con la línea oficial (`5493512692711` / `+54 9 351 269-2711`). Todas las acciones y formularios de WhatsApp ya generan enlaces directos.
- `instagramUrl` y `instagramHandle`: Enlace y usuario oficial de Instagram (`@kuper_medicina_estetica`).
- `tiktokUrl` y `tiktokHandle`: Enlace y usuario oficial de TikTok (`@kuper_medicina_estetica`).
- `isProductionDataReady`: Cambiar a `true` una vez cargadas las fotografías definitivas y validados todos los textos para ocultar las notas provisionales de desarrollo.

## 2. Fotografías y recursos gráficos
Archivo: `src/config/assets.ts`

- Reemplazar las rutas `src` de `heroDoctor`, `treatmentsBanner`, `doctorPortrait`, `doctorConsultation`, `welcomeVideoCover`, `contactSidebar` y `treatments` con las fotografías definitivas.
- Ajustar `objectPosition` si fuera necesario para encuadrar correctamente los retratos.
- Cambiar `isProvisionalMock` a `false` en cada recurso sustituido.

## 3. Catálogo de tratamientos
Archivo: `src/data/treatments.ts`

- Cada tratamiento es un objeto editable con `id`, `order`, `category`, `isPublished`, `isProvisional`, `image`, `name`, `shortDescription`, `extendedDescription`, `authorizedInfo` y `faqs`.
- Validar nombres, descripciones, indicaciones médicas autorizadas y preguntas frecuentes antes de publicar.

## 4. Perfil de la Dra. Eve y Video de Bienvenida
Archivo: `src/data/doctor.ts`

- Completar o ajustar los bloques `Trayectoria`, `Formación` y `Filosofía profesional` con información real aprobada por la Dra. Eve.
- Para habilitar el video de bienvenida: cargar `localVideoSrc` o `externalVideoUrl` y cambiar `welcomeVideo.isPublished` a `true`.

## 5. Casos y resultados (Antes y Después / Instagram)
Archivo: `src/data/results.ts`

- Incorporar únicamente fotografías reales con consentimiento expreso (`hasPatientConsent: true`) y cambiar `isProvisional` a `false`.
- Cuando un caso incluya `beforeImage`, `afterImage` y `hasPatientConsent: true`, el componente `BeforeAfterSlider` se activará automáticamente en el modal del caso.
- Agregar el enlace real de Instagram en `instagramUrl` cuando corresponda.

## 6. Traducciones (ES / EN) y mensajes de WhatsApp
- Textos en español argentino: `src/i18n/es.ts`
- Textos en inglés: `src/i18n/en.ts`
- Plantillas de mensajes de WhatsApp: `src/utils/whatsapp.ts`
