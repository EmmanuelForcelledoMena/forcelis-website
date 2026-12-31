/**
 * Texto convertido a trazos, para las imágenes de marca. Así ninguna depende de
 * una fuente instalada en la máquina que las genera. Lo usan `build-brand.mjs`
 * y `build-linkedin.mjs`.
 */
import { readFileSync } from 'node:fs';
import opentype from 'opentype.js';

export const cargar = (file) => {
  const buf = readFileSync(file);
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};

/**
 * Texto suelto a trazos alineado por la izquierda.
 *
 * Escribe el `d` a mano y no con `toPathData()`: al redondear, la biblioteca
 * devuelve `NaN` en algunas coordenadas y el dibujo se corta ahí sin avisar. Así
 * se publicó una tarjeta que decía «force» en lugar del dominio.
 */
export function texto(font, str, x, baseline, size, tracking = 0) {
  const n = (v) => {
    if (!Number.isFinite(v)) throw new Error(`Trazo inválido en «${str}»`);
    return v.toFixed(2);
  };
  return font
    .getPath(str, x, baseline, size, { tracking })
    .commands.map((c) => {
      if (c.type === 'Z') return 'Z';
      const pares = [c.x1, c.y1, c.x2, c.y2, c.x, c.y].filter((v) => v !== undefined);
      return `${c.type}${pares.map(n).join(' ')}`;
    })
    .join('');
}
export function anchoTexto(font, str, size, tracking = 0) {
  const b = font.getPath(str, 0, 0, size, { tracking }).getBoundingBox();
  return b.x2 - b.x1;
}
