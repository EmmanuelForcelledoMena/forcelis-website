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
 *   consulta    agendar una consulta (la acción principal del sitio)
 *   evaluacion  pedir un Business Assessment / evaluación empresarial
 *   alianza     explorar una alianza estratégica
 *   asesor      contador o consultor interesado en la plataforma (solo ES)
 *   prueba      los meses gratis de la plataforma (solo ES)
 */
export const TIPOS = ['consulta', 'evaluacion', 'alianza', 'asesor', 'prueba'] as const;
export type Tipo = (typeof TIPOS)[number];

/**
 * Áreas de interés del formulario. Las cuatro áreas de servicio, más la alianza
 * estratégica, la evaluación y, solo en español, la plataforma.
 */
export const AREAS = [
  'financiera',
  'operativa',
  'datos',
  'tecnologia',
  'alianza',
  'evaluacion',
  'plataforma',
  'otra',
] as const;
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
  return `${path('contact', lang)}?${q.toString()}`;
}

/** «Agenda una consulta»: la agenda si hay liga; si no, el formulario. */
export function agenda(lang: Lang, tipo: Tipo = 'consulta'): string {
  return negocio.url_agenda || contacto(tipo, lang);
}

/** «Solicita una evaluación empresarial». */
export function evaluacion(lang: Lang): string {
  return contacto('evaluacion', lang);
}

/** «Explora una alianza estratégica». */
export function alianza(lang: Lang): string {
  return contacto('alianza', lang);
}

/** Solicitar un plan de la plataforma desde su tarjeta. */
export function solicitarPlan(plan: Plan['id'], lang: Lang): string {
  return contacto('asesor', lang, { plan });
}

/** «Quiero mis 3 meses gratis». */
export function pedirPrueba(): string {
  return contacto('prueba', 'es');
}

/** Si la liga sale del sitio, el enlace necesita `rel` y `target` propios. */
export function esExterno(href: string): boolean {
  return /^https?:\/\//i.test(href);
}
