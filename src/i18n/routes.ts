/**
 * Rutas del sitio.
 *
 * Desde diciembre de 2026 Forcelis se presenta como socio de transformación
 * empresarial («Business Transformation & Strategic Equity Partners»). El sitio
 * principal existe en los dos idiomas con las mismas páginas —inglés para la
 * audiencia internacional, español adaptado al mercado mexicano— y cada una es
 * la traducción de la otra: entre ellas se anuncia `hreflang`.
 *
 * Aparte, solo en español, la plataforma de análisis para contadores
 * (`/es/para-asesores/`, `/es/precios/`, `/es/plataforma/`). Desde el
 * 2026-12-13 está en el menú en español («Para contadores»); en inglés no
 * existe y no se anuncia.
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
  // Plataforma para contadores: solo en español y fuera del menú.
  advisors: { es: 'para-asesores' },
  pricing: { es: 'precios' },
  platform: { es: 'plataforma' },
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
 * Menú principal. El botón «Book a Consultation» / «Agenda una consulta» no está
 * aquí: lo pinta `Nav.astro` siempre. En español lleva además la plataforma para
 * contadores, que solo existe en español (decisión del dueño, 2026-12-13).
 */
export const NAV_PAGES_BY_LANG: Record<Lang, PageKey[]> = {
  en: ['home', 'services', 'approach', 'partnerships', 'about', 'contact'],
  es: ['home', 'services', 'advisors', 'approach', 'partnerships', 'about', 'contact'],
};

/** El menú de un idioma. Solo incluye páginas que existen en ese idioma. */
export function navPages(lang: Lang): PageKey[] {
  return NAV_PAGES_BY_LANG[lang].filter((key) => hasPage(key, lang));
}

/** Páginas de la plataforma para contadores (estilo oscuro, solo español). */
export const ADVISOR_PAGES: PageKey[] = ['advisors', 'pricing', 'platform'];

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
