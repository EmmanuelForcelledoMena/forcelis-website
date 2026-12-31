/**
 * Resolución de las ligas de conversión.
 *
 * «Agenda una consulta» lleva a la agenda de Google Calendar si está
 * configurada, y si no, al formulario de contacto con su `?tipo=`. Esa
 * decisión se toma AQUÍ y en ningún otro sitio, para que ninguna plantilla
 * publique un `href=""`.
 *
 * El `?tipo=` viaja en el envío y llega a la página de gracias, donde se
 * dispara la conversión. Así se sabe de dónde vino cada solicitud.
 */
import { negocio, type Plan } from './negocio';
import { path, type Lang } from '../i18n/routes';

/**
 * Tipos de solicitud. Son los mismos en los dos idiomas: son identificadores,
 * no texto.
 *
 *   consulta    agendar una consulta (servicios y proyectos)
 *   evaluacion  pedir un diagnóstico empresarial / Business Assessment
 *   mensual     pedir el servicio mensual
 *   alianza     explorar una alianza estratégica
 *   acceso      pedir acceso a la plataforma (la acción principal del sitio)
 *   asesor      pedir un plan de la plataforma para un despacho (solo ES)
 *   prueba      los meses de prueba de la plataforma para asesores
 */
export const TIPOS = ['consulta', 'evaluacion', 'mensual', 'alianza', 'acceso', 'asesor', 'prueba'] as const;
export type Tipo = (typeof TIPOS)[number];

/**
 * Lo que ofrece el formulario, agrupado como se vende: la plataforma, los
 * servicios, los proyectos por área y lo demás.
 */
export const GRUPOS_AREAS = {
  platform: ['plataforma'],
  services: ['evaluacion', 'mensual'],
  projects: ['financiera', 'operativa', 'datos', 'tecnologia'],
  other: ['alianza', 'otra'],
} as const;
export const AREAS = Object.values(GRUPOS_AREAS).flat();
export type Area = (typeof AREAS)[number];

/** Planes de la plataforma que se pueden pedir desde una tarjeta (`?plan=`). */
export const PLANES_SOLICITABLES = negocio.planes.map((p) => p.id);

/**
 * Formulario de contacto con la intención ya marcada. El formulario deduce el
 * área de interés del `tipo` (alianza → alianza, asesor y prueba → plataforma…);
 * `area` solo hace falta para marcar un área de servicio concreta.
 */
export function contacto(tipo: Tipo, lang: Lang, extra?: { plan?: Plan['id']; area?: Area }): string {
  const q = new URLSearchParams({ tipo });
  if (extra?.plan) q.set('plan', extra.plan);
  if (extra?.area) q.set('area', extra.area);
  // `#solicitud`: quien ya eligió aterriza en el formulario, no en la cabecera.
  return `${path('contact', lang)}?${q.toString()}#solicitud`;
}

/** «Agenda una consulta»: la agenda si hay liga; si no, el formulario. */
export function agenda(lang: Lang, tipo: Tipo = 'consulta'): string {
  return negocio.url_agenda || contacto(tipo, lang);
}

/** «Solicita acceso» a la plataforma: la acción principal del sitio. */
export function acceso(lang: Lang): string {
  return contacto('acceso', lang);
}

/** «Solicita un diagnóstico». */
export function evaluacion(lang: Lang): string {
  return contacto('evaluacion', lang);
}

/** «Explora una alianza estratégica». */
export function alianza(lang: Lang): string {
  return contacto('alianza', lang);
}

/** Solicitar un plan de la plataforma desde su tarjeta. */
export function solicitarPlan(plan: Plan['id'], lang: Lang): string {
  // Individual es para el dueño de una empresa; los demás, para un asesor.
  return contacto(plan === 'individual' ? 'acceso' : 'asesor', lang, { plan });
}

/** «Quiero mis 3 meses de prueba». */
export function pedirPrueba(lang: Lang = 'es'): string {
  return contacto('prueba', lang);
}

/** Si la liga sale del sitio, el enlace necesita `rel` y `target` propios. */
export function esExterno(href: string): boolean {
  return /^https?:\/\//i.test(href);
}
