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

export interface Plan {
  id: 'individual' | 'profesional' | 'despacho' | 'firma' | 'enterprise';
  /** Empresas incluidas en la mensualidad. `null` = se cotiza (Enterprise). */
  empresas: number | null;
  /** Mensualidad en `moneda`. `null` = se muestra «Cotización». */
  precio: number | null;
  /**
   * Los entregables salen con la marca del asesor. `null` = no se publica:
   * se define en la cotización (Enterprise, hasta que se confirme).
   */
  marca_propia: boolean | null;
  /** Se le pueden sumar empresas sueltas a `empresa_adicional` cada una. */
  admite_adicionales: boolean;
  /** Entra en la calculadora de margen. Individual y Enterprise no. */
  en_calculadora: boolean;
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
  /** Mensualidad por cada empresa que pase de las incluidas en el plan. */
  empresa_adicional: 59,
  uso_justo_cfdi_por_empresa_mes: 10000,

  planes: [
    { id: 'individual',  empresas: 1,    precio: 299,  marca_propia: false, admite_adicionales: false, en_calculadora: false },
    { id: 'profesional', empresas: 10,   precio: 799,  marca_propia: true,  admite_adicionales: true,  en_calculadora: true },
    { id: 'despacho',    empresas: 40,   precio: 1990, marca_propia: true,  admite_adicionales: true,  en_calculadora: true },
    { id: 'firma',       empresas: 100,  precio: 3990, marca_propia: true,  admite_adicionales: true,  en_calculadora: true },
    // Enterprise se cotiza y no tiene capacidad fija. La marca propia queda en
    // `null` (no se promete) hasta que se confirme que se incluye.
    { id: 'enterprise',  empresas: null, precio: null, marca_propia: null,  admite_adicionales: false, en_calculadora: false },
  ] as const satisfies readonly Plan[],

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
 * En empate gana el que incluye más empresas. Lo cubren las pruebas de
 * `scripts/calculator.test.mjs`.
 */
export function planRecomendado(empresas: number): { plan: Plan; costo: number } {
  let mejor: { plan: Plan; costo: number } | null = null;
  for (const p of planesCalculadora) {
    const incluidas = p.empresas ?? 0;
    const base = p.precio ?? 0;
    const costo = base + Math.max(0, empresas - incluidas) * negocio.empresa_adicional;
    // `<=` y no `<`: al empatar se queda el que incluye más empresas.
    if (!mejor || costo <= mejor.costo) mejor = { plan: p, costo };
  }
  return mejor!;
}
