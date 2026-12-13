# Transformación empresarial — registro de trabajo

Inicio: 2026-12-13. Rama: `transformacion-empresarial`, a partir de `main`
(`1685f08`, el sitio del rebranding de noviembre).

**Estado: publicado el 2026-12-13** (commit `579eac2` en `main`), con la
autorización explícita del dueño que pedía el encargo. Verificado en
producción (sección 4).

---

## 1. Qué cambió

Forcelis pasa de tres líneas (consultoría para pequeños negocios en `/es/`,
plataforma para contadores, entrada a México en `/en/`) a un solo
posicionamiento: **Business Transformation & Strategic Equity Partners /
Socios en Transformación Empresarial y Alianzas Estratégicas**, para empresas
establecidas, pymes y empresas medianas.

### Arquitectura

| Página | Inglés | Español |
|---|---|---|
| Inicio | `/en/` | `/es/` |
| Servicios | `/en/services/` | `/es/servicios/` |
| Nuestro enfoque | `/en/our-approach/` | `/es/nuestro-enfoque/` |
| Alianzas estratégicas | `/en/strategic-partnerships/` | `/es/alianzas-estrategicas/` |
| Nosotros | `/en/about/` | `/es/nosotros/` |
| Contacto | `/en/contact/` | `/es/contacto/` |
| Gracias, privacidad, términos | `/en/thank-you/`, `/en/privacy/`, `/en/terms/` | `/es/gracias/`, `/es/privacidad/`, `/es/terminos/` |

- Las páginas son **traducciones una de otra**: `hreflang` entre cada par, en
  el `<head>` y en el sitemap, con `x-default` en inglés.
- Menú en los dos idiomas: Home · Services · Our Approach · Strategic
  Partnerships · About · Contact, y el botón «Book a Consultation» / «Agenda
  una consulta».
- El selector de idioma vuelve a traducir la página actual.
- La raíz `/` lleva al idioma que la persona eligió antes o, si no, al de su
  navegador (español → `/es/`, cualquier otro → `/en/`).

### Contenido (por sección del encargo)

- **Inicio**: las 10 secciones — encabezado con las cuatro áreas a la vista,
  retos, servicios, por qué Forcelis, ciclo de transformación, alianzas
  estratégicas (banda de tamaño medio, con la advertencia de que se evalúan
  caso por caso), modelos de trabajo, industrias, sobre Forcelis y cierre con
  «Book a Business Consultation» y «Request a Business Assessment».
- **Servicios**: las cuatro áreas con su explicación, los retos que resuelven,
  la lista completa de servicios del encargo y salida a consulta o evaluación.
  Anclas: `#financial #operations #data #technology` /
  `#finanzas #operaciones #datos #tecnologia`.
- **Nuestro enfoque**: de la recomendación a la ejecución, el ciclo de seis
  etapas, los cuatro modelos de trabajo y los principios.
- **Alianzas estratégicas**: cómo funciona, para quién, esquemas posibles,
  proceso, lo que hay que saber (riesgos) y lo que Forcelis no es.
- **Nosotros**: el texto del encargo, lo que reunimos, el fundador y los
  principios; enlace a la página de empresa en LinkedIn.
- **Contacto**: dos caminos — la agenda real de Google Calendar y una solicitud
  de reunión «sujeta a confirmación» con los campos del encargo.
- **Legales**: privacidad con los campos nuevos del formulario; términos con
  servicios cotizados y una sección de alianzas estratégicas (no es oferta de
  valores ni asesoría de inversión, riesgos, sin obligación de ceder
  participación).
- **Pie**: aviso de que Forcelis no es fondo ni banco de inversión, no ofrece
  valores ni da asesoría legal, fiscal o de inversión.

### Redirecciones nuevas o cambiadas

| URL | Ahora |
|---|---|
| `/es/estudio-de-expansion/` | `/es/servicios/#operaciones` |
| `/es/diagnostico-empresarial/`, `/es/para-empresas/`, `/es/industrias/`, `/es/soluciones/` | `/es/servicios/` |
| `/en/expansion-study/` | `/en/services/#operations` |
| `/en/for-businesses/`, `/en/business-diagnostic/`, `/en/industries/`, `/en/solutions/` | `/en/services/` |
| `/en/accountants-and-advisors/`, `/en/platform/`, `/en/pricing/` | `/en/` |
| `/es/contadores-y-consultores/` | `/es/para-asesores/` (sin cambio) |

---

## 2. Decisiones tomadas

- **Se publicó solo después de la autorización explícita.** Hasta entonces la
  rama estuvo solo en local: el repositorio es público y los textos nuevos no
  estaban aprobados.
- **La plataforma para contadores se conserva** (`/es/para-asesores/`,
  `/es/precios/`, `/es/plataforma/`), fuera del menú y enlazada desde el pie,
  con su oferta de 3 meses gratis y sus precios. El encargo no la menciona y
  pide preservar lo que funciona; retirarla habría dejado sin respuesta a
  quien ya llegó por esa oferta. **Pendiente de tu decisión** (ver PENDIENTES).
- **Se retiraron las ofertas anteriores** que no encajan con el nuevo modelo:
  los paquetes de consultoría para pequeños negocios con precio en pesos
  (Diagnóstico de Negocio, Estudio de Expansión, Estudio de Mercado, Sesión,
  Acompañamiento, Proyecto de Franquicia) y la línea de entrada a México en
  dólares. Sus URL redirigen a Servicios; sus precios salieron de
  `negocio.ts`. El contenido anterior completo sigue en la etiqueta
  `pre-rebranding-2026` y en `main` hasta que se publique esta rama.
- **Sin precios publicados** para los servicios de transformación: el encargo
  describe honorarios por proyecto, igualas y esquemas por desempeño, sin
  cifras. Los únicos importes del sitio siguen siendo los de la plataforma.
- **«Business Assessment»** se tradujo como «evaluación empresarial».
- **Agenda**: se usa la agenda de citas de Google Calendar que ya estaba
  configurada (es la integración autorizada que pide el encargo). Se abre en
  una pestaña nueva en lugar de incrustarse, para no cargar contenido de
  Google en el sitio sin que la persona lo pida. Si no hubiera agenda, el
  formulario dice que la cita queda sujeta a confirmación; nunca se muestra un
  calendario ni una confirmación falsos.
- **LinkedIn**: se usa la URL pública `https://www.linkedin.com/company/forcelis-group/`,
  sin el `/posts/?viewAsMember=true` del encargo, que es una vista de
  administrador.
- **«Fundada en Estonia en 2024»** aparece en Nosotros porque el encargo lo
  pide textualmente. Hasta ahora ese dato se trataba como interno: confirma que
  quieres publicarlo (ver PENDIENTES).
- **El fundador sigue en Nosotros** (economista UNAM, finanzas, planeación,
  cadena de suministro y datos en México, Canadá y Japón; idiomas), sin
  empleadores: es información real y le da cara a la empresa.
- **Datos estructurados**: `Organization` y `ProfessionalService` solo con lo
  comprobable (nombre, URL, logotipo, LinkedIn, descripción, tipos de
  servicio). Sin dirección, teléfono, fecha de fundación ni valoraciones.
- **Rendimiento**: se quitó un desenfoque de fondo (`backdrop-blur`) del
  recuadro del encabezado que costaba casi un segundo de cálculo de estilos.
- **Estilo**: se conserva la marca del rebranding (colores, Jost/Montserrat,
  logotipo, patrón). Encabezado oscuro en Inicio y Alianzas; claro en las
  demás páginas.

---

## 3. Verificación previa (sobre el build local, servido como estático)

| Criterio | Resultado |
|---|---|
| `npm run verify` (tipos, diccionarios, calculadora, build, auditoría, precios) | Todo pasa; 0 errores, 0 avisos |
| Paridad inglés/español | Los 9 diccionarios paralelos con las mismas claves y listas del mismo largo |
| Texto del otro idioma en una página | Ninguno |
| Enlaces internos rotos o a URL viejas | 0 |
| 375, 768 y 1280 px | 45 capturas de página completa, 0 px de desplazamiento horizontal |
| Consola del navegador | 0 errores en las 45 cargas |
| Lighthouse móvil, portadas | Accesibilidad 100 · Buenas prácticas 100 · SEO 100 · Rendimiento 99 en la mayoría de las corridas (88 la más baja, por carga de la máquina; el servidor local no comprime) |
| Lighthouse, otras 10 páginas | 100/100/100 en accesibilidad, buenas prácticas y SEO |
| Formulario | Validación en el idioma de la página; `tipo` y área desde la URL; campaña UTM; la plataforma solo se ofrece en español. Verificado interceptando el envío: **no se mandó ningún mensaje** |
| Sitemap | 19 URL indexables (16 con su alternativa de idioma; las 3 de la plataforma solo en español); sin gracias ni redirecciones |



---

## 4. Verificación en producción

Medido sobre `https://forcelis-group.com` tras el despliegue (unos 45 s
después del push).

| Criterio | Resultado |
|---|---|
| Páginas | Las 22 páginas y la raíz responden 200 |
| Redirecciones | Las 14 URL anteriores redirigen a su destino |
| Formularios | Conectados a Web3Forms en los dos idiomas; el envío lleva `tipo`, área e idioma correctos (verificado interceptando el envío: **no se mandó ningún mensaje real**) |
| Agenda | Los botones de consulta abren la agenda de Google Calendar |
| `hreflang`, sitemap, datos estructurados | Alternativas en el `<head>` y en el sitemap (19 URL); `Organization` y `ProfessionalService` |
| 375, 768 y 1280 px | 45 capturas de página completa, 0 px de desplazamiento horizontal |
| Consola | 0 errores en las 45 cargas |
| Lighthouse móvil, portada en inglés | Accesibilidad 100 · Buenas prácticas 100 · SEO 100 · Rendimiento 85–97 en cuatro corridas |
| Lighthouse móvil, portada en español | Accesibilidad 100 · Buenas prácticas 100 · SEO 100 · Rendimiento 91 |
| Contraste | Análisis de cada texto (incluido el que se revela al hacer scroll) sin ningún caso bajo AA ni texto rojo o vino sobre negro |

Las capturas de `docs/capturas-transformacion-empresarial/` son del sitio
publicado.

Para volver al sitio de noviembre: `git revert 579eac2` y push.
