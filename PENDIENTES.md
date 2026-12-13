# Pendientes que solo tú puedes resolver

Cada punto dice qué falta, qué hace el sitio mientras tanto y dónde se pone el
dato cuando lo tengas. Ninguno está marcado como «TODO» en lo publicado: el
sitio funciona sin ellos. Cuando agregues un dato al repositorio, cualquier
sesión nueva puede integrarlo con estas instrucciones.

## Decisiones antes de publicar la transformación empresarial

La rama `transformacion-empresarial` está lista y verificada en local, pero
**no está publicada**: el encargo pide autorización explícita para desplegar.
Detalle en `CHANGELOG-transformacion-empresarial.md`.

| Decisión | Qué hice mientras tanto |
|---|---|
| **Autorizar la publicación** | Nada publicado ni subido a GitHub. Para publicar: fusionar la rama en `main` y hacer push (comandos al final del CHANGELOG) |
| **Plataforma para contadores** (`/es/para-asesores/`, `/es/precios/`, `/es/plataforma/`, con la oferta de 3 meses gratis) | Se conserva tal cual, fuera del menú y enlazada desde el pie en español. Si ya no la ofreces, se redirige y se quita del pie |
| **Ofertas anteriores retiradas** (paquetes con precio en pesos para pequeños negocios y entrada a México en dólares) | Sus URL redirigen a Servicios. Si quieres conservar alguna, dime cuál |
| **«Fundada en Estonia en 2024»** en Nosotros | Puesto tal como lo pide el encargo. Hasta ahora ese dato se había tratado como interno: confirma que quieres publicarlo y que el año es correcto |

## Datos para el sitio

| Pendiente | Qué hace el sitio mientras tanto | Dónde va |
|---|---|---|
| **Foto del fundador** | Nosotros y About se muestran sin foto, solo con el texto | `src/assets/equipo/emmanuel.jpg` (retrato 4:5, unos 1200×1500). Aparece sola en las dos páginas |
| **LinkedIn personal del fundador** | No se enlaza (la página de empresa sí: `url_linkedin_empresa`) | `url_linkedin` en `src/config/negocio.ts` |
| **Correo de contacto del negocio** | No se publica ningún correo; el contacto es por el calendario y el formulario | Variable `PUBLIC_CONTACT_EMAIL` en GitHub (Settings → Secrets and variables → Actions → Variables) + descomentar su línea en `.github/workflows/deploy.yml`. Que sea de rol (`contacto@…`), no personal |
| **Entregables con la marca del asesor** | Precios y Para asesores dicen «por confirmar» y la pregunta frecuente dice que está en verificación | Confirmar si el producto ya lo hace. Si sí: cambiar los textos «por confirmar» en `src/locales/es/pricing.json` y la respuesta en `src/locales/es/advisors.json` |
| **Licencias de Futura y Gotham** | Se usan Jost y Montserrat, sus sustitutos libres; las pilas ya ponen Futura y Gotham primero | Si compras las licencias web: poner los `.woff2` en `public/fonts/` y declarar sus `@font-face` en `src/styles/global.css`. Para que el logotipo use Futura, apuntar `FUENTE_LOGO` en `scripts/build-brand.mjs` a su archivo y correr `npm run build:brand` |
| **Enlace de agenda** | Ya está puesto (Google Calendar) | `url_agenda` en `src/config/negocio.ts`, por si cambia |
| **Fotos de cabecera** (opcional) | Las cabeceras oscuras llevan el símbolo de la marca; las claras, la franja del patrón | `src/assets/heroes/<pagina>.jpg` (ver su README). Solo fotos propias o con licencia, nunca datos inventados |

## Comprobar tú mismo

| Pendiente | Por qué |
|---|---|
| **Un envío real de cada formulario** | Verifiqué que los formularios arman el envío con los campos, el `tipo` y el área correctos (y la campaña UTM), pero interceptándolo en el navegador: **no mandé ningún mensaje real**. Después de publicar, llena una vez `/es/contacto/?tipo=alianza` y otra `/en/contact/`, y revisa que los correos lleguen con todos los campos |
| **La cuenta de Web3Forms** | Que el correo de destino configurado ahí sea el que quieres para las solicitudes |

## Seguridad y cuentas

| Pendiente | Por qué | Cómo |
|---|---|---|
| **Crear el repositorio privado `forcelis-private` en GitHub** | Los documentos internos se sacaron de este repositorio público y viven solo en tu disco (`Code/forcelis-private/`, sincronizado por OneDrive). Desde esta sesión no había `gh` ni sesión de GitHub para crearlo | Desde esa carpeta: `gh repo create EmmanuelForcelledoMena/forcelis-private --private --source . --push` |
| **Ocultar tu correo en los commits** | Tu correo personal aparece como autor en los commits hechos desde tu cuenta, y GitHub lo muestra | GitHub → Settings → Emails → «Keep my email addresses private» y «Block command line pushes that expose my email». Después: `git config --global user.email "<tu-id>+EmmanuelForcelledoMena@users.noreply.github.com"` |
| **(Opcional) Reescribir el historial** | Solo si quieres borrar del historial la mención del correo en un mensaje de commit antiguo. Ver `CHANGELOG-rebranding.md`, sección 1: no se hizo porque no resuelve los metadatos de autor y no había dónde respaldar | 1) `git clone --mirror` a una carpeta aparte y súbela al repositorio privado. 2) `pip install git-filter-repo`. 3) `git filter-repo --replace-message <archivo-con-reemplazos>`. 4) `git push --force --all && git push --force --tags`. 5) Verificar que Pages publique |
| **Ramas viejas en el remoto** | Quedan ramas de sesiones anteriores (`claude/sharp-knuth-dlgq8m`, `deps/npm-audit-fix-lockfile`, `etapa-a/responsive-accesibilidad`, `saas/oferta-precios-y-conversion`, `reestructura-cfdi`, `auditoria-producto-local`, `giro-consultoria`). No publican nada, pero tienen la versión anterior del sitio | Borrarlas desde GitHub cuando ya no las necesites. No las borré: no eran mías de decidir |
| **Credenciales a rotar** | **Ninguna.** No se encontró ninguna credencial en el repositorio ni en su historial | — |

## Legal

| Pendiente | Estado |
|---|---|
| **Datos de la sociedad** (denominación social, domicilio, número de registro) | Sin ellos, el aviso de privacidad y los términos no pueden decir con precisión quién es el responsable. Los textos ya cubren la consultoría, la plataforma y la oferta gratuita; falta esa identificación |
| **Ley aplicable** | La cláusula «se rigen por las leyes de los Estados Unidos Mexicanos» y la referencia a derechos ARCO vienen del sitio anterior y suponen ley mexicana. Confírmalo con el abogado según dónde esté constituida la sociedad y cámbialo en `src/locales/*/legal.json` |
| **Revisión por un abogado** | De los dos legales en ambos idiomas, y de las condiciones de la oferta de lanzamiento, antes de cobrar el primer servicio |
| **Analítica** | Antes de poner un `ga4_id` (u otro) en `negocio.ts`, actualizar «Cookies y analítica» del aviso de privacidad, que hoy dice que no hay ningún servicio activo |
