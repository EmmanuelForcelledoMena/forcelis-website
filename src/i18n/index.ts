/**
 * Carga de diccionarios.
 *
 * Un archivo JSON por página y por idioma, en `src/locales/<idioma>/`.
 *
 *  - PARALELOS: las páginas que existen en los dos idiomas (y la barra, el pie,
 *    el formulario y los legales). Tienen la misma forma en inglés y en
 *    español y se piden con `t(lang, ns)`. El tipo es el del inglés y el
 *    español se comprueba contra él aquí mismo: si a `es/home.json` le falta
 *    una clave, no compila. `npm run i18n:check` vigila además el largo de las
 *    listas.
 *
 *  - SOLO ESPAÑOL: la página para contadores y los precios. Se piden con `es(ns)`.
 */
import type { Lang } from './routes';

import enCommon from '../locales/en/common.json';
import enHome from '../locales/en/home.json';
import enServices from '../locales/en/services.json';
import enApproach from '../locales/en/approach.json';
import enPartnerships from '../locales/en/partnerships.json';
import enAbout from '../locales/en/about.json';
import enContact from '../locales/en/contact.json';
import enThanks from '../locales/en/thanks.json';
import enLegal from '../locales/en/legal.json';
import enPlatform from '../locales/en/platform.json';

import esCommon from '../locales/es/common.json';
import esHome from '../locales/es/home.json';
import esServices from '../locales/es/services.json';
import esApproach from '../locales/es/approach.json';
import esPartnerships from '../locales/es/partnerships.json';
import esAbout from '../locales/es/about.json';
import esContact from '../locales/es/contact.json';
import esThanks from '../locales/es/thanks.json';
import esLegal from '../locales/es/legal.json';
import esAdvisors from '../locales/es/advisors.json';
import esPricing from '../locales/es/pricing.json';
import esPlatform from '../locales/es/platform.json';

const EN = {
  common: enCommon,
  home: enHome,
  services: enServices,
  approach: enApproach,
  partnerships: enPartnerships,
  about: enAbout,
  contact: enContact,
  thanks: enThanks,
  legal: enLegal,
  platform: enPlatform,
};

type Paralelos = typeof EN;
type Ns = keyof Paralelos;

// La anotación es la comprobación: el español tiene la forma del inglés.
const ES: Paralelos = {
  common: esCommon,
  home: esHome,
  services: esServices,
  approach: esApproach,
  partnerships: esPartnerships,
  about: esAbout,
  contact: esContact,
  thanks: esThanks,
  legal: esLegal,
  platform: esPlatform,
};

const SOLO_ES = {
  advisors: esAdvisors,
  pricing: esPricing,
};

/** Diccionario de una página paralela en un idioma: `t(lang, 'home').hero.title`. */
export function t<N extends Ns>(lang: Lang, ns: N): Paralelos[N] {
  return (lang === 'es' ? ES : EN)[ns];
}

/** Diccionario de una página que solo existe en español. */
export function es<N extends keyof typeof SOLO_ES>(ns: N): (typeof SOLO_ES)[N] {
  return SOLO_ES[ns];
}

/** Atajo para el diccionario común, que lo usan todas las páginas. */
export function common(lang: Lang) {
  return t(lang, 'common');
}
