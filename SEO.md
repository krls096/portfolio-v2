# Plan SEO — carlos.ponentlabs.com

Creado el 2026-12-17. Se sigue como el kit Remotion: **una fase = un PR**,
en orden, autorrevisión y checks antes de entregar, y **no se fusiona nada
a `main` sin revisión de Claude Code o de Carlos**.

## Estado de partida (auditoría 2026-12-17, en vivo)

Bien: título y descripción con «Automatización e IA en Valencia», canonical,
Open Graph completo con imagen 1200×630, robots y sitemap correctos,
`lang="es"`, un solo H1, JSON-LD Person con `sameAs` (LinkedIn, GitHub),
web en Vercel, HTTPS con HSTS.

Huecos: una sola página para todas las intenciones de búsqueda; sin FAQ ni
schema de servicio local; `og:locale:alternate en_US` sin versión inglesa
(`/en` da 404) y sin hreflang; enlazado de retorno desde ponentlabs.com
sin constar; sin datos de Search Console para decidir con consultas reales.

## Fases

- [x] **F1 · Medición y base técnica.** Verificar Search Console y Bing
  Webmaster, enviar sitemap, quitar o corregir el `og:locale:alternate`,
  revisar rendimiento (Core Web Vitals) y accesibilidad básica. Sin cambios
  visibles. *Necesita: acceso al repo y a Search Console (o que Carlos
  pegue el código de verificación).*
- [x] **F2 · Datos estructurados y FAQ.** Añadir `ProfessionalService` con
  zona de servicio (Valencia y Castellón), email y teléfono, enlazado al
  Person; sección FAQ visible con schema `FAQPage` (precio orientativo,
  zona, plazos, qué necesita el cliente para empezar).
- [x] **F3 · Página de servicio: automatización en Valencia.**
  `/automatizacion-valencia` (URL a confirmar): H1 con la búsqueda,
  problema → sistema → caso de los pedidos → CTA WhatsApp. Enlace desde la
  home y en el sitemap.
- [ ] **F4 · Página de servicio: agente IA para WhatsApp.**
  `/agente-ia-whatsapp`: pedidos y atención por WhatsApp con IA, caso real
  de la distribuidora (+1.800 clientes), objeciones y CTA. Es la página que
  conecta con Umbral sin duplicar ponentlabs.com/umbral.
- [ ] **F5 · Página de servicio: IA para inmobiliarias.**
  `/ia-inmobiliarias`: puente hacia Umbral e Inmovilla, enlazando a
  ponentlabs.com/umbral. Solo si F3/F4 muestran impresiones; si no, se
  sustituye por la consulta que Search Console enseñe.
- [ ] **F6 · Enlazado y autoridad.** Enlaces de retorno desde
  ponentlabs.com y /umbral con ancla descriptiva, perfil de Google Business
  si procede, y menciones locales (gestorías, asociaciones) cuando la ruta
  de enero dé pie.
- [ ] **F7 · Revisión con datos (a los 30 días de F3).** Consultas e
  impresiones en Search Console, qué páginas traen contactos por WhatsApp,
  y decidir siguiente contenido (casos, guías) con esos datos.

## Reglas

- Textos sin datos inventados: cifras solo las ya públicas en la web
  (+1.800 clientes, caso distribuidora) o las que Carlos confirme.
- Cada página nueva: título y descripción propios, canonical, OG, un H1,
  enlace desde la home y entrada en el sitemap.
- Antes de abrir cada PR: build en verde, revisión visual de la página y
  validación del JSON-LD.
- Nada de comprar enlaces ni textos generados en masa por ciudad.
