# Modelo plataforma + servicios — registro de trabajo

Fecha: 2026-12-31. Rama: `modelo-plataforma`, a partir de `main` (`d883d3f`).

## Qué cambió

El sitio pasa de «transformación empresarial» con la plataforma en segundo plano
a decir primero qué es Forcelis: una **plataforma y servicios de control
financiero**. Los colores, la tipografía, el logotipo y el patrón no cambian.

| Página | Cambio |
|---|---|
| **Inicio** | Reescrita: qué hace (con una muestra del producto), las dos formas de trabajar, «¿Por dónde empiezo?» por situación, qué preguntas responde, tres pasos, precios y dudas |
| **Plataforma** | Seis módulos por lo que alguien quiere saber, tabla de archivos que lee, para quién es, qué no es y lo que viene. Nueva en inglés |
| **Servicios** | Tres servicios comparables lado a lado: para quién, qué recibes, cómo se paga. Las cuatro áreas de proyecto, plegadas; sus anclas siguen funcionando |
| **Precios** | Los cuatro planes juntos y cómo se cobran los servicios |
| **Para profesionistas** (antes, para contadores) | Reescrita por lo que hace cada quien; su URL es nueva y la anterior redirige |
| **Contacto** | Formulario de cinco campos (los demás, opcionales y plegados), con la opción ya marcada según el botón de origen |
| **Menú** | De siete entradas a seis; visible desde 1024 px |
| **Legales** | La plataforma ya no se describe como «para contadores» solamente |

## Decisiones del dueño (2026-12-31)

- **Se ofrecen el libro contable, la descarga desde el SAT y Alegra.** El libro es
  opcional: Forcelis propone las pólizas y el contador de la empresa las revisa, las
  aprueba y responde por ellas. El sitio no dice que un contador haya validado la
  herramienta. El SAT y Alegra van como **beta**. En «Lo que viene» queda solo la
  comparación por sector, sin mencionar al INEGI: esa comparación no existe.

- **«Para contadores» pasa a «Para profesionistas»**, y su contenido con ella:
  contadores y despachos, consultores, finanzas y FP&A, y ventas. La oferta de
  lanzamiento es para los primeros 50 profesionistas.

- **La oferta de lanzamiento es una prueba de 3 meses** del plan Profesional, sin
  costo. Mismo cupo; cambia cómo se nombra en todo el sitio.
- **El diagnóstico se cotiza.** Ninguna página publica una cantidad, y
  `npm run check:precios` falla si alguien escribe una.

## Defectos corregidos

- **La imagen para redes salía cortada**: decía «force» en lugar del dominio. La
  biblioteca de fuentes escribía `NaN` en algunos trazos. Ahora el trazo se
  escribe en `scripts/trazos.mjs`, que falla si una coordenada no es un número.
- **La nómina**: Plataforma decía que se cargaba y Para contadores que no. No se
  carga.
- **El eje del tablero** empezaba en diciembre si la build se hacía en México.
- **El tipo de solicitud** no cambiaba al elegir otra opción en el formulario, y
  la página de gracias podía hablar de otra cosa.

## Redirecciones

| URL | Ahora |
|---|---|
| `/es/diagnostico-empresarial/` | `/es/servicios/#diagnostico` |
| `/en/business-diagnostic/` | `/en/services/#assessment` |
| `/en/accountants-and-advisors/`, `/en/pricing/` | `/en/platform/` |
| `/en/platform/` | Ya no redirige: es una página |
| `/es/para-asesores/`, `/es/contadores-y-consultores/` | `/es/para-profesionistas/` |

## Verificación (sobre el build local)

| Criterio | Resultado |
|---|---|
| `npm run verify` | Todo pasa: 0 errores, 0 avisos |
| axe (WCAG 2.1 A y AA y buenas prácticas), 15 páginas a 1280 y 375 px, con todo desplegado | 0 hallazgos |
| Desplazamiento horizontal | 0 px en las 30 cargas |
| Botones → formulario | 8 recorridos, con su opción, tipo y campaña correctos |
| Envío del formulario | Interceptado en el navegador: no se mandó ningún mensaje real |
