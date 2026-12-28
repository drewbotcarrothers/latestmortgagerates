export interface ChartSeries {
  label: string;
  color: string;
  points: { date: string; value: number | null }[];
  step?: boolean;
}

export interface MultiSeriesChartInput {
  title: string;
  ariaLabel: string;
  series: ChartSeries[];
  width?: number;
  height?: number;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function extent(values: number[]): { min: number; max: number } {
  let min = values[0];
  let max = values[0];
  for (const value of values) {
    if (value < min) min = value;
    if (value > max) max = value;
  }
  if (min === max) {
    min -= 0.25;
    max += 0.25;
  }
  const pad = (max - min) * 0.12;
  return { min: min - pad, max: max + pad };
}

/** Inline SVG so the chart is in the HTML at build time. Gaps stay gaps. */
export function multiSeriesChartSvg(input: MultiSeriesChartInput): string {
  const width = input.width ?? 720;
  const height = input.height ?? 300;
  const pad = { left: 48, right: 16, top: 28, bottom: 52 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const dates = [...new Set(input.series.flatMap((series) => series.points.map((point) => point.date)))].sort();
  const values = input.series.flatMap((series) =>
    series.points.map((point) => point.value).filter((value): value is number => value != null && Number.isFinite(value)),
  );
  if (dates.length === 0 || values.length === 0) return "";
  const { min, max } = extent(values);
  const xAt = (date: string) => {
    const index = dates.indexOf(date);
    return pad.left + (dates.length === 1 ? innerW / 2 : (index / (dates.length - 1)) * innerW);
  };
  const yAt = (value: number) => pad.top + (1 - (value - min) / (max - min)) * innerH;

  const ticks = [max, (max + min) / 2, min]
    .map((tick) => {
      const y = yAt(tick).toFixed(1);
      return `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="#e2e8f0" stroke-width="1"></line><text x="${pad.left - 6}" y="${Number(y) + 4}" text-anchor="end" font-size="11" fill="#64748b">${tick.toFixed(2)}</text>`;
    })
    .join("");

  const paths = input.series
    .map((series) => {
      const usable = series.points.filter((point) => point.value != null && Number.isFinite(point.value));
      if (usable.length === 0) return "";
      let path = "";
      let drawing = false;
      let lastY = 0;
      for (const date of dates) {
        const point = series.points.find((item) => item.date === date);
        if (!point || point.value == null || !Number.isFinite(point.value)) {
          drawing = false;
          continue;
        }
        const x = xAt(date).toFixed(1);
        const y = yAt(point.value).toFixed(1);
        if (!drawing) {
          path += `M${x},${y}`;
          drawing = true;
        } else if (series.step) {
          path += `H${x}V${y}`;
        } else {
          path += `L${x},${y}`;
        }
        lastY = point.value;
      }
      void lastY;
      return `<path d="${path}" fill="none" stroke="${series.color}" stroke-width="2"></path>`;
    })
    .join("");

  const legend = input.series
    .map((series, index) => {
      const x = pad.left + index * 170;
      const y = height - 18;
      return `<rect x="${x}" y="${y - 8}" width="10" height="10" fill="${series.color}"></rect><text x="${x + 14}" y="${y + 1}" font-size="11" fill="#334155">${escapeXml(series.label)}</text>`;
    })
    .join("");

  const first = dates[0];
  const last = dates[dates.length - 1];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${escapeXml(input.ariaLabel)}"><title>${escapeXml(input.title)}</title><rect width="${width}" height="${height}" fill="#ffffff"></rect>${ticks}${paths}<text x="${pad.left}" y="${height - 32}" font-size="11" fill="#64748b">${escapeXml(first)}</text><text x="${width - pad.right}" y="${height - 32}" text-anchor="end" font-size="11" fill="#64748b">${escapeXml(last)}</text>${legend}</svg>`;
}
