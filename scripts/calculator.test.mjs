/**
 * Casos de la calculadora de margen.
 *
 *     npm run test:calc
 *
 * La calculadora es la única pieza del sitio que hace aritmética con el dinero
 * del cliente, y se equivoca en silencio: un plan mal elegido justo en el
 * umbral —16 empresas, 36 empresas— se ve perfectamente razonable en pantalla.
 * Por eso los casos están escritos aquí, con los números aprobados, y corren en
 * la misma orden que la auditoría.
 *
 * Importa `negocio.ts` TAL CUAL, con el borrado de tipos nativo de Node
 * (`--experimental-strip-types`). No hay una segunda copia de la fórmula ni de
 * los precios que pueda desincronizarse: si alguien cambia una mensualidad en
 * la configuración y rompe un umbral, esto falla.
 */
import { strict as assert } from 'node:assert';
import { capacidad, capacidadPublicada, funcionesNuevas, incluye, negocio, planRecomendado } from '../src/config/negocio.ts';

/** Lo que enseña la calculadora para unas entradas dadas. */
function resultado(N, n, p) {
  const r = planRecomendado(N);
  const ingreso = n * p;
  // Fuera de los planes publicados: Enterprise, a cotizar, sin margen.
  if (!r) return { plan: 'enterprise', costo: null, ingreso, margen: null };
  return { plan: r.plan.id, costo: r.costo, ingreso, margen: ingreso - r.costo };
}

/**
 * La línea de la oferta de lanzamiento: con las empresas que caben en el plan
 * de la oferta, el margen de esos meses es todo el ingreso; con más, no se
 * calcula (la calculadora lo dice con texto).
 */
function margenPrueba(N, n, p) {
  const o = negocio.oferta_lanzamiento;
  const incluidas = negocio.planes.find((pl) => pl.id === o.plan).empresas;
  return N <= incluidas ? n * p : null;
}

// N, n, p, plan esperado, costo, ingreso, margen
// Los umbrales son los topes de empresas adicionales: 15, 35 y 60.
const casos = [
  [5, 2, 500, 'profesional', 799, 1000, 201],
  [10, 4, 500, 'profesional', 799, 2000, 1201],
  [15, 6, 500, 'profesional', 1094, 3000, 1906],
  [16, 6, 500, 'despacho', 1990, 3000, 1010],
  [25, 10, 500, 'despacho', 1990, 5000, 3010],
  [35, 15, 500, 'despacho', 2580, 7500, 4920],
  [36, 15, 500, 'firma', 3990, 7500, 3510],
  [50, 20, 500, 'firma', 3990, 10000, 6010],
  [60, 30, 500, 'firma', 4580, 15000, 10420],
  [61, 30, 500, 'enterprise', null, 15000, null],
];

let fallos = 0;

const comprobar = (etiqueta, obtenido, esperado) => {
  try {
    assert.deepEqual(obtenido, esperado);
    console.log(`  ok    ${etiqueta}`);
  } catch {
    console.log(
      `  FALLA ${etiqueta}\n` +
        `        esperado ${esperado.plan} · costo ${esperado.costo} · margen ${esperado.margen}\n` +
        `        obtenido ${obtenido.plan} · costo ${obtenido.costo} · margen ${obtenido.margen}`,
    );
    fallos++;
  }
};

for (const [N, n, p, plan, costo, ingreso, margen] of casos) {
  comprobar(`N=${N} n=${n} p=${p}`, resultado(N, n, p), { plan, costo, ingreso, margen });
}

const comprobarPrueba = (etiqueta, obtenido, esperado) => {
  if (obtenido === esperado) console.log(`  ok    ${etiqueta}`);
  else {
    console.log(`  FALLA ${etiqueta}: esperado ${esperado}, obtenido ${obtenido}`);
    fallos++;
  }
};
comprobarPrueba('oferta: N=10 n=4 p=500, margen 2000 en los meses gratis', margenPrueba(10, 4, 500), 2000);
comprobarPrueba('oferta: N=11, fuera del plan de la oferta', margenPrueba(11, 4, 500), null);

// --- Los planes suben de verdad -----------------------------------------------
// Cada plan publicado da más que el anterior en todo lo que se vende: empresas,
// usuarios y al menos una función propia. Y cuesta más. Un cambio que deje dos
// planes iguales, o uno caro que dé menos, falla aquí.
const publicados = negocio.planes.filter((p) => p.precio !== null);
const exigir = (etiqueta, ok) => {
  if (ok) console.log(`  ok    ${etiqueta}`);
  else {
    console.log(`  FALLA ${etiqueta}`);
    fallos++;
  }
};
let extras = 0;
const revisar = (etiqueta, ok) => {
  extras++;
  exigir(etiqueta, ok);
};
publicados.forEach((p, i) => {
  revisar(`${p.id}: agrega al menos una función`, funcionesNuevas(p.id).length > 0);
  const antes = publicados[i - 1];
  if (!antes) return;
  revisar(`${p.id}: más precio, empresas y usuarios que ${antes.id}`,
    p.precio > antes.precio && p.empresas > antes.empresas && p.usuarios > antes.usuarios);
  // Si con adicionales el plan de abajo llegara a lo que incluye el de arriba,
  // nadie subiría de plan.
  revisar(`${p.id}: incluye más empresas que ${antes.id} lleno`, p.empresas > capacidad(antes));
  revisar(`${p.id}: trae todo lo de ${antes.id}`,
    negocio.funciones.every((f) => !incluye(antes.id, f.id) || incluye(p.id, f.id)));
  // Llenar el plan de abajo no puede costar más que subir al siguiente.
  revisar(`${antes.id} lleno cuesta menos que ${p.id}`,
    antes.precio + antes.adicionales_max * negocio.empresa_adicional < p.precio);
});
revisar('cada función está una sola vez', new Set(negocio.funciones.map((f) => f.id)).size === negocio.funciones.length);
revisar('Enterprise empieza donde se llena Firma', capacidadPublicada === capacidad(publicados.at(-1)));

if (fallos) {
  console.log(`\n${fallos} caso(s) fallando.`);
  process.exit(1);
}
console.log(`\nLos ${casos.length + 2 + extras} casos pasan.`);
