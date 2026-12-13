// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { LANG_META, NOINDEX_PAGES, allPaths, isEquivalent, path } from './src/i18n/routes.ts';

const paginas = allPaths();

/** Rutas que no entran al sitemap porque se sirven con `noindex`. */
const excluidas = allPaths()
  .filter((p) => NOINDEX_PAGES.includes(p.key))
  .map((p) => p.path);

// En GitHub Pages no hay redirecciones de servidor (ver `redirects` abajo).
const redirects = {
  // --- Español ------------------------------------------------------------
  '/es/contadores-y-consultores/': '/es/para-asesores/',
  // Los servicios de la etapa anterior viven ahora dentro de las cuatro
  // áreas de transformación.
  '/es/estudio-de-expansion/': '/es/servicios/#operaciones',
  '/es/diagnostico-empresarial/': '/es/servicios/',
  '/es/para-empresas/': '/es/servicios/',
  '/es/industrias/': '/es/servicios/',
  '/es/soluciones/': '/es/servicios/',

  // --- Inglés -------------------------------------------------------------
  '/en/accountants-and-advisors/': '/en/',
  '/en/for-businesses/': '/en/services/',
  '/en/business-diagnostic/': '/en/services/',
  '/en/expansion-study/': '/en/services/#operations',
  '/en/platform/': '/en/',
  '/en/pricing/': '/en/',
  '/en/industries/': '/en/services/',
  '/en/solutions/': '/en/services/',
};

// El sitio se sirve desde el apex con dominio propio, no desde
// usuario.github.io/repo, así que `base` es la raíz. Si algún día se publicara
// en la URL de proyecto de GitHub Pages habría que fijar `base: '/forcelis-website'`
// y todas las rutas construidas con `ruta()` seguirían funcionando.
export default defineConfig({
  site: 'https://forcelis-group.com',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      // Los dos idiomas llevan prefijo: /es/ y /en/. La URL es la única
      // fuente de verdad del idioma.
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  // En GitHub Pages no hay redirecciones de servidor: Astro genera para cada
  // ruta una página con `meta refresh`, canónica al destino, `noindex` y un
  // enlace visible. Es lo máximo que puede hacer un sitio estático, y conserva
  // el enlace para quien lo tenga guardado o publicado en algún lado.
  //
  // Ninguna URL publicada antes del rebranding termina en un 404: las que
  // salieron del sitio caen en la página que hoy cubre lo mismo.
  redirects,
  integrations: [
    sitemap({
      // Las páginas que existen en los dos idiomas se anuncian con sus
      // alternativas (`xhtml:link`), igual que en el `<head>`. No se usa la
      // opción `i18n` del plugin porque empareja por ruta idéntica, y aquí
      // los slugs están traducidos (`/en/services/` ↔ `/es/servicios/`).
      // Fuera la raíz. `/` es una página de reenvío sin contenido propio, y
      // dejarla dentro producía DOS entradas `hreflang="en"` en cada grupo —la
      // raíz y `/en/`—, que es una anotación ambigua: ante dos candidatos para
      // el mismo idioma, el buscador descarta el bloque entero.
      //
      // Fuera también lo que lleva `noindex`. La lista de exclusión NO se
      // escribe aquí: se deriva de `NOINDEX_PAGES` en `src/i18n/routes.ts`, que
      // es la misma que decide la etiqueta `robots` del `<head>`. Anunciar en
      // el sitemap una URL marcada `noindex` es una señal contradictoria, y
      // mantener dos listas a mano garantiza que acaben diciendo cosas
      // distintas.
      serialize(item) {
        const { pathname } = new URL(item.url);
        const pagina = paginas.find((p) => p.path === pathname);
        if (pagina && isEquivalent(pagina.key)) {
          item.links = /** @type {const} */ (['en', 'es']).map((lang) => ({
            lang: LANG_META[lang].hreflang,
            url: new URL(path(pagina.key, lang), 'https://forcelis-group.com').href,
          }));
        }
        return item;
      },
      filter: (page) => {
        const { pathname } = new URL(page);
        if (pathname === '/') return false;
        if (pathname in redirects) return false;
        return !excluidas.some((ruta) => pathname === ruta);
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: 'auto' },
});
