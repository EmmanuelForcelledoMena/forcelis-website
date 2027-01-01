/**
 * Configuración comercial del sitio. ARCHIVO ÚNICO.
 *
 * Aquí viven **todos** los precios, los interruptores, las ligas externas y los
 * identificadores de analítica. Ni una cifra de dinero ni una URL de agenda
 * puede escribirse en una plantilla ni en un diccionario: si la encuentras
 * ahí, está mal y hay que traerla a este archivo.
 *
 * Lo que NO vive aquí es el texto: los nombres de los planes y lo que incluye
 * cada uno están en `src/locales/es/pricing.json`, indexados por el mismo `id`.
 *
 * Desde diciembre de 2026 los servicios de transformación empresarial NO
 * publican precio: se cotizan por proyecto, por iguala mensual o como alianza
 * estratégica, según el alcance. Los únicos importes publicados del sitio son
 * los de la plataforma para contadores (`/es/precios/`).
 *
 * Los nombres de las claves están en español y con guion bajo a propósito:
 * quien venga a cambiar `mostrar_precios` lo busca por ese nombre exacto.
 *
 * `mostrar_precios: false` apaga todos los importes de la plataforma (planes,
 * calculadora) en todas las páginas.
 */

export type PlanId = 'individual' | 'profesional' | 'despacho' | 'firma' | 'enterprise';

export interface Plan {
  id: PlanId;
  /** Empresas incluidas en la mensualidad. `null` = se cotiza (Enterprise). */
  empresas: number | null;
  /**
   * Cuántas empresas sueltas se pueden sumar, a `empresa_adicional` cada una.
   * Es un tope: pasado ese número toca subir de plan. `0` = no admite.
   */
  adicionales_max: number;
  /**
   * Personas que trabajan en la cuenta. Quien solo consulta —el cliente de un
   * despacho— no ocupa lugar desde Profesional (`consulta`, en `funciones`).
   * `null` = se cotiza (Enterprise).
   */
  usuarios: number | null;
  /** Mensualidad en `moneda`. `null` = se muestra «Cotización». */
  precio: number | null;
  /** Entra en la calculadora de margen. Individual y Enterprise no. */
  en_calculadora: boolean;
}

/** Una función de la plataforma y el primer plan que la trae. */
export interface Funcion {
  id: string;
  desde: PlanId;
}

export const negocio = {
  // ----------------------------------------------------------- interruptores
  mostrar_precios: true,

  // ------------------------------------------------------------------- ligas
  // Vacías, cada botón cae al formulario de contacto con su `?tipo=`. Nunca se
  // publica una liga rota ni un botón que no lleva a ningún lado.
  /**
   * Agenda de citas de Google Calendar: la persona elige fecha y hora y
   * confirma ahí mismo. Es la integración de agenda autorizada del sitio.
   */
  url_agenda: 'https://calendar.app.google/dnCoNyo4MGYBV6yw5',
  /** Página de empresa en LinkedIn (la URL pública, sin parámetros de vista). */
  url_linkedin_empresa: 'https://www.linkedin.com/company/forcelis-group/',
  /** Perfil de LinkedIn del fundador. Vacío = no se enlaza. */
  url_linkedin: '',
  url_registro: '',
  /** Enlace «Entrar» a la plataforma. Vacío = no se muestra en la barra. */
  url_app: '',

  // --------------------------------------------------------------- analítica
  // Cada script se carga SOLO si su identificador tiene valor Y la persona
  // aceptó las cookies. Vacíos, el sitio no habla con ningún tercero.
  ga4_id: '',
  meta_pixel_id: '',
  google_ads_id: '',
  google_ads_conversion_label: '',

  // ------------------------------------------- plataforma para contadores
  moneda: 'MXN',
  /** Mensualidad por cada empresa que pase de las incluidas, hasta `adicionales_max`. */
  empresa_adicional: 59,
  uso_justo_cfdi_por_empresa_mes: 10000,

  /**
   * Los planes, de menor a mayor. El orden importa: cada uno trae todas las
   * funciones del anterior (`funciones`, abajo) y suma empresas y usuarios.
   */
  planes: [
    { id: 'individual',  empresas: 1,    adicionales_max: 0,  usuarios: 1,    precio: 299,  en_calculadora: false },
    { id: 'profesional', empresas: 10,   adicionales_max: 5,  usuarios: 3,    precio: 799,  en_calculadora: true },
    { id: 'despacho',    empresas: 25,   adicionales_max: 10, usuarios: 10,   precio: 1990, en_calculadora: true },
    { id: 'firma',       empresas: 50,   adicionales_max: 10, usuarios: 20,   precio: 3990, en_calculadora: true },
    // Enterprise se cotiza y no tiene capacidad fija.
    { id: 'enterprise',  empresas: null, adicionales_max: 0,  usuarios: null, precio: null, en_calculadora: false },
  ] as const satisfies readonly Plan[],

  /**
   * Qué trae cada plan. Una función se escribe UNA vez, con el primer plan que
   * la incluye; los planes de arriba la heredan. Las tarjetas, la comparación y
   * las etiquetas «Desde…» de las demás páginas salen de aquí. Los textos están
   * en `src/locales/es/pricing.json` (`features`), por el mismo `id`.
   */
  funciones: [
    // Individual: ver tu empresa.
    { id: 'resultados',   desde: 'individual' },
    { id: 'cobranza',     desde: 'individual' },
    { id: 'clientes',     desde: 'individual' },
    { id: 'costos',       desde: 'individual' },
    { id: 'reportes',     desde: 'individual' },
    { id: 'sat',          desde: 'individual' },
    // Profesional: presentarlo a otros.
    { id: 'marca',        desde: 'profesional' },
    { id: 'equipo',       desde: 'profesional' },
    { id: 'consulta',     desde: 'profesional' },
    { id: 'presupuesto',  desde: 'profesional' },
    { id: 'pronostico',   desde: 'profesional' },
    { id: 'contabilidad', desde: 'profesional' },
    { id: 'fiscal',       desde: 'profesional' },
    { id: 'alegra',       desde: 'profesional' },
    // Despacho: operar la contabilidad en equipo.
    { id: 'libro',        desde: 'despacho' },
    { id: 'aprobacion',   desde: 'despacho' },
    { id: 'banco',        desde: 'despacho' },
    // Firma: controlar una cartera grande.
    { id: 'consolidado',  desde: 'firma' },
    { id: 'papeles',      desde: 'firma' },
  ] as const satisfies readonly Funcion[],

  /**
   * Oferta de lanzamiento de la plataforma.
   *
   * Los primeros `cupo` asesores usan el plan `plan` gratis durante
   * `meses_gratis` meses. Al terminar pagan el precio regular, o
   * `descuento_despues` de descuento durante `meses_descuento` meses más si
   * dan su testimonio. Sin requisitos de uso ni plazos para subir datos.
   */
  oferta_lanzamiento: {
    plan: 'profesional',
    meses_gratis: 3,
    cupo: 50,
    /** 0.5 = la mitad. */
    descuento_despues: 0.5,
    meses_descuento: 3,
  },
} as const;

// ---------------------------------------------------------------------------
// Ayudas
// ---------------------------------------------------------------------------

/** Un plan por su id. Lanza si no existe: un id mal escrito es un error de build. */
export function plan(id: Plan['id']): Plan {
  const found = negocio.planes.find((p) => p.id === id);
  if (!found) throw new Error(`Plan desconocido: ${id}`);
  return found;
}

/**
 * Cifra con formato de moneda y SIN decimales: los precios de la lista son
 * cantidades redondas y «$1,990.00» solo añade ruido.
 */
export function precio(valor: number, lang: 'en' | 'es'): string {
  return new Intl.NumberFormat(lang === 'es' ? 'es-MX' : 'en-US', {
    style: 'currency',
    currency: negocio.moneda,
    // `narrowSymbol`: en inglés, el símbolo por omisión de MXN es «MX$».
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
  }).format(valor);
}

/** Un descuento como porcentaje: 0.5 → «50%». */
export function porcentaje(valor: number): string {
  return `${Math.round(valor * 100)}%`;
}

export type FuncionId = (typeof negocio.funciones)[number]['id'];

const nivel = (id: PlanId) => negocio.planes.findIndex((p) => p.id === id);

/** El primer plan que trae una función. Lanza si no existe: un id mal escrito es un error de build. */
export function planDe(funcion: string): PlanId {
  const f = negocio.funciones.find((x) => x.id === funcion);
  if (!f) throw new Error(`Función desconocida: ${funcion}`);
  return f.desde;
}

/** Si el plan trae la función, propia o heredada de un plan menor. */
export function incluye(id: PlanId, funcion: FuncionId): boolean {
  return nivel(id) >= nivel(planDe(funcion));
}

/** Lo que el plan agrega sobre el anterior. */
export function funcionesNuevas(id: PlanId): FuncionId[] {
  return negocio.funciones.filter((f) => f.desde === id).map((f) => f.id);
}

/** El plan anterior, o `null` en el primero. */
export function planAnterior(id: PlanId): PlanId | null {
  return negocio.planes[nivel(id) - 1]?.id ?? null;
}

/** Empresas con las que se llena un plan: las incluidas más el tope de adicionales. */
export const capacidad = (p: Plan): number | null => (p.empresas === null ? null : p.empresas + p.adicionales_max);

/** Lo más que cabe en un plan publicado. Con más, Enterprise. */
export const capacidadPublicada = Math.max(...negocio.planes.map((p) => capacidad(p) ?? 0));

/**
 * Rellena en un texto del diccionario las cifras de los planes: `{max}` (lo más
 * que cabe en un plan publicado) y, por plan, `{companiesFirma}`,
 * `{extraFirma}` y `{usersFirma}`. Así ningún texto escribe un límite a mano.
 */
export function cifrasPlanes(texto: string): string {
  let salida = texto.replaceAll('{max}', String(capacidadPublicada));
  for (const p of negocio.planes) {
    const sufijo = p.id[0]!.toUpperCase() + p.id.slice(1);
    salida = salida
      .replaceAll(`{companies${sufijo}}`, String(p.empresas ?? ''))
      .replaceAll(`{extra${sufijo}}`, String(p.adicionales_max))
      .replaceAll(`{users${sufijo}}`, String(p.usuarios ?? ''));
  }
  return salida;
}

/**
 * Planes que entran en la calculadora, en el orden en que están declarados:
 * de menos a más empresas incluidas. El orden importa — ver `planRecomendado`.
 */
export const planesCalculadora = negocio.planes.filter((p) => p.en_calculadora);

/**
 * Plan más barato para administrar `empresas` empresas, y su costo mensual.
 *
 * costo = mensualidad + max(0, empresas − incluidas) × empresa_adicional
 *
 * Solo cuentan los planes donde caben: las adicionales tienen tope. `null` si
 * no caben en ninguno (Enterprise, a cotizar). En empate gana el que incluye
 * más empresas. Lo cubren las pruebas de `scripts/calculator.test.mjs`.
 */
export function planRecomendado(empresas: number): { plan: Plan; costo: number } | null {
  let mejor: { plan: Plan; costo: number } | null = null;
  for (const p of planesCalculadora) {
    const extra = Math.max(0, empresas - p.empresas);
    if (extra > p.adicionales_max) continue;
    const costo = p.precio + extra * negocio.empresa_adicional;
    // `<=` y no `<`: al empatar se queda el que incluye más empresas.
    if (!mejor || costo <= mejor.costo) mejor = { plan: p, costo };
  }
  return mejor;
}
