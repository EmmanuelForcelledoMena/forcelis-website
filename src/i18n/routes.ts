/**
 * Rutas del sitio.
 *
 * Forcelis es una plataforma de control financiero y tres servicios
 * (diagnóstico, servicio mensual y proyectos). La plataforma va primero en el
 * menú. Las páginas principales existen en los dos idiomas y cada una es la
 * traducción de la otra: entre ellas se anuncia `hreflang`.
 *
 * Solo en español: la página para profesionistas (`/es/para-profesionistas/`) y los
 * precios (`/es/precios/`), porque el producto está en español y es para
 * quien factura en México. La página de la plataforma sí existe en inglés,
 * para que quien llega por ahí entienda qué es.
 *
 * El mapa de slugs es PARCIAL: `path()` falla en la build si se le pide una
 * página que no existe en ese idioma.
 */

export const LANGS = ['en', 'es'] as const;
export type Lang = (typeof LANGS)[number];

/** Idioma del `x-default` y de la raíz cuando el navegador no pide español. */
export const DEFAULT_LANG: Lang = 'en';

export const LANG_META: Record<
  Lang,
  { label: string; short: string; hreflang: string; ogLocale: string }
> = {
  en: { label: 'English', short: 'EN', hreflang: 'en', ogLocale: 'en_US' },
  es: { label: 'Español', short: 'ES', hreflang: 'es-MX', ogLocale: 'es_MX' },
};

export type PageKey =
  | 'home'
  | 'services'
  | 'approach'
  | 'partnerships'
  | 'about'
  | 'contact'
  | 'thanks'
  | 'privacy'
  | 'terms'
  | 'advisors'
  | 'pricing'
  | 'platform';

export const SLUGS: Record<PageKey, Partial<Record<Lang, string>>> = {
  home: { en: '', es: '' },
  services: { en: 'services', es: 'servicios' },
  approach: { en: 'our-approach', es: 'nuestro-enfoque' },
  partnerships: { en: 'strategic-partnerships', es: 'alianzas-estrategicas' },
  about: { en: 'about', es: 'nosotros' },
  contact: { en: 'contact', es: 'contacto' },
  thanks: { en: 'thank-you', es: 'gracias' },
  privacy: { en: 'privacy', es: 'privacidad' },
  terms: { en: 'terms', es: 'terminos' },
  platform: { en: 'platform', es: 'plataforma' },
  // Solo en español: el producto está en español y es para México.
  advisors: { es: 'para-profesionistas' },
  pricing: { es: 'precios' },
};

/** ¿Existe esta página en este idioma? */
export function hasPage(key: PageKey, lang: Lang): boolean {
  return SLUGS[key][lang] !== undefined;
}

/** Ruta absoluta de una página en un idioma, siempre con barra final. */
export function path(key: PageKey, lang: Lang): string {
  const slug = SLUGS[key][lang];
  if (slug === undefined) {
    throw new Error(`La página «${key}» no existe en «${lang}»`);
  }
  return slug ? `/${lang}/${slug}/` : `/${lang}/`;
}

/** Todas las rutas publicadas, para el sitemap y las comprobaciones. */
export function allPaths(): { key: PageKey; lang: Lang; path: string }[] {
  return (Object.keys(SLUGS) as PageKey[]).flatMap((key) =>
    LANGS.filter((lang) => hasPage(key, lang)).map((lang) => ({ key, lang, path: path(key, lang) })),
  );
}

/** El otro idioma. */
export function otherLangs(lang: Lang): Lang[] {
  return LANGS.filter((l) => l !== lang);
}

/**
 * Menú principal: qué es (plataforma), para quién (profesionistas), qué más hay
 * (servicios) y cuánto cuesta (precios). El inicio es el logotipo; «Cómo
 * trabajamos» y «Alianzas estratégicas» se alcanzan desde Servicios y el pie.
 * El botón de la barra lo pinta `Nav.astro`.
 */
export const NAV_PAGES_BY_LANG: Record<Lang, PageKey[]> = {
  en: ['platform', 'services', 'approach', 'about', 'contact'],
  es: ['platform', 'advisors', 'services', 'pricing', 'about', 'contact'],
};

/** El menú de un idioma. Solo incluye páginas que existen en ese idioma. */
export function navPages(lang: Lang): PageKey[] {
  return NAV_PAGES_BY_LANG[lang].filter((key) => hasPage(key, lang));
}

/**
 * Una página es equivalente —y lleva `hreflang`— cuando existe en los dos
 * idiomas. Se deduce del mapa de slugs para que no pueda desincronizarse.
 */
export function isEquivalent(key: PageKey): boolean {
  return LANGS.every((lang) => hasPage(key, lang));
}

/**
 * Páginas que no se indexan: solo el acuse del formulario. La MISMA lista
 * alimenta la etiqueta `robots` y el filtro del sitemap.
 */
export const NOINDEX_PAGES: PageKey[] = ['thanks'];

export function isNoindex(key: PageKey): boolean {
  return NOINDEX_PAGES.includes(key);
}
