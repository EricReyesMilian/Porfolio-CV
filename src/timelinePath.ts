export type Point = { x: number; y: number };

/**
 * Traza la línea serpenteante de la trayectoria a partir de las posiciones
 * reales (en píxeles) del centro de cada marcador.
 *
 * - `rows` contiene los marcadores de cada fila, en orden cronológico.
 * - Las filas pares avanzan hacia la derecha y las impares hacia la izquierda,
 *   así que el trazo pasa por los marcadores exactamente en el orden de la lista.
 * - La línea empieza en el primer marcador y termina en el último; entre filas
 *   baja por el borde exterior (`left` o `right`) con esquinas redondeadas.
 */
export function buildTimelinePath(
  rows: Point[][],
  left: number,
  right: number,
  radius = 14,
): string {
  const filled = rows.filter((row) => row.length > 0);
  if (filled.length === 0) return "";

  const n = (value: number) => Number(value.toFixed(2));
  const start = filled[0][0];
  const parts = [`M ${n(start.x)} ${n(start.y)}`];

  filled.forEach((row, index) => {
    const direction = index % 2 === 0 ? 1 : -1;
    const next = filled[index + 1];
    const lastMarker = row[row.length - 1];

    if (!next) {
      parts.push(`H ${n(lastMarker.x)}`);
      return;
    }

    const edge = direction === 1 ? right : left;
    const sweep = direction === 1 ? 1 : 0;
    const y = row[0].y;
    const nextY = next[0].y;

    parts.push(
      `H ${n(edge - direction * radius)}`,
      `A ${radius} ${radius} 0 0 ${sweep} ${n(edge)} ${n(y + radius)}`,
      `V ${n(nextY - radius)}`,
      `A ${radius} ${radius} 0 0 ${sweep} ${n(edge - direction * radius)} ${n(nextY)}`,
    );
  });

  return parts.join(" ");
}

/**
 * En móvil los hitos se apilan en una sola columna: un único trazo vertical
 * recorre todos los marcadores en orden cronológico (de arriba abajo).
 */
export function buildVerticalTimelinePath(markers: Point[]): string {
  if (markers.length === 0) return "";
  const n = (value: number) => Number(value.toFixed(2));
  const points = [...markers].sort((a, b) => a.y - b.y);
  const x = n(points[0].x);
  return [
    `M ${x} ${n(points[0].y)}`,
    ...points.slice(1).map((point) => `V ${n(point.y)}`),
  ].join(" ");
}
