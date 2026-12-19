export type MonthKey = 'T4' | 'T5' | 'T6' | 'T7' | 'T8' | 'T9' | 'T10';

export const MONTH_KEYS: MonthKey[] = ['T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10'];

export interface WorkLogEntry {
  id: number;
  date: string;
  content: string;
  isCustom?: boolean;
}

export interface MicroclimateEntry {
  id: number;
  date: string;
  timeWindow: string;
  indoorTemp: number;
  indoorHumidity: number;
  adjusted: boolean;
  adjustmentAction: string;
  note: string;
  outdoorTemp: number;
  outdoorHumidity: number;
  isCustom?: boolean;
}

export interface SurvivalPlot {
  plot: string;
  initialCount: number;
  months: Record<MonthKey, number>;
}

export interface PlantGrowthRow {
  plot: string;
  plantNo: number;
  values: Record<MonthKey, number | null>;
}

export interface MicroclimateSummary {
  count: number;
  avgIndoorTemp: number;
  avgOutdoorTemp: number;
  avgTempDiff: number;
  avgIndoorHumidity: number;
  avgOutdoorHumidity: number;
  adjustedCount: number;
  maxIndoorTemp: number;
  maxIndoorTempDate: string;
  minIndoorTemp: number;
}

export function computeMicroclimateSummary(entries: MicroclimateEntry[]): MicroclimateSummary {
  if (entries.length === 0) {
    return {
      count: 0,
      avgIndoorTemp: 0,
      avgOutdoorTemp: 0,
      avgTempDiff: 0,
      avgIndoorHumidity: 0,
      avgOutdoorHumidity: 0,
      adjustedCount: 0,
      maxIndoorTemp: 0,
      maxIndoorTempDate: '—',
      minIndoorTemp: 0,
    };
  }
  const n = entries.length;
  const sumInT = entries.reduce((acc, e) => acc + e.indoorTemp, 0);
  const sumOutT = entries.reduce((acc, e) => acc + e.outdoorTemp, 0);
  const sumInH = entries.reduce((acc, e) => acc + e.indoorHumidity, 0);
  const sumOutH = entries.reduce((acc, e) => acc + e.outdoorHumidity, 0);
  const adjustedCount = entries.filter((e) => e.adjusted).length;
  let peakEntry = entries[0];
  for (const e of entries) {
    if (e.indoorTemp >= peakEntry.indoorTemp) {
      peakEntry = e;
    }
  }
  const minIndoorTemp = Math.min(...entries.map((e) => e.indoorTemp));

  return {
    count: n,
    avgIndoorTemp: Number((sumInT / n).toFixed(1)),
    avgOutdoorTemp: Number((sumOutT / n).toFixed(1)),
    avgTempDiff: Number(((sumOutT - sumInT) / n).toFixed(1)),
    avgIndoorHumidity: Number((sumInH / n).toFixed(1)),
    avgOutdoorHumidity: Number((sumOutH / n).toFixed(1)),
    adjustedCount,
    maxIndoorTemp: peakEntry.indoorTemp,
    maxIndoorTempDate: peakEntry.date,
    minIndoorTemp,
  };
}

export function formatTempDelta(outdoorTemp: number, indoorTemp: number): string {
  const diff = Number((outdoorTemp - indoorTemp).toFixed(1));
  if (diff > 0) return `−${diff.toFixed(1)}°C`;
  if (diff < 0) return `+${Math.abs(diff).toFixed(1)}°C`;
  return '0.0°C';
}

export function computeMonthlySurvivalSeries(plots: SurvivalPlot[]) {
  const totalInitial = plots.reduce((acc, p) => acc + p.initialCount, 0);
  return MONTH_KEYS.map((m) => {
    const aliveTotal = plots.reduce((acc, p) => acc + p.months[m], 0);
    const rate = totalInitial > 0 ? Number(((aliveTotal / totalInitial) * 100).toFixed(1)) : 0;
    const row: Record<string, string | number> = {
      month: m,
      aliveTotal,
      ratePct: rate,
    };
    plots.forEach((p) => {
      row[p.plot] = p.months[m];
      row[`${p.plot}_pct`] = p.initialCount > 0 ? Number(((p.months[m] / p.initialCount) * 100).toFixed(1)) : 0;
    });
    return row;
  });
}

export function computeMonthlyGrowthAverages(rows: PlantGrowthRow[], plotFilter = 'ALL') {
  const filtered = plotFilter === 'ALL' ? rows : rows.filter((r) => r.plot === plotFilter);
  return MONTH_KEYS.map((m) => {
    const valid = filtered
      .map((r) => r.values[m])
      .filter((v): v is number => typeof v === 'number' && !Number.isNaN(v));
    const avg = valid.length > 0 ? Number((valid.reduce((a, b) => a + b, 0) / valid.length).toFixed(2)) : null;
    const min = valid.length > 0 ? Math.min(...valid) : null;
    const max = valid.length > 0 ? Math.max(...valid) : null;
    return {
      month: m,
      sampleCount: valid.length,
      avg,
      min,
      max,
    };
  });
}

export function formatCsvCell(val: unknown): string {
  const str = val === null || val === undefined ? '' : String(val);
  // Prevent CSV/Excel formula injection including leading whitespace/tab/CR prefixes
  const safe = /^[\s\t\r]*[=+\-@]|^[\t\r]/.test(str) ? `'${str}` : str;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function buildCsvContent(headers: string[], rows: unknown[][]): string {
  const bom = '\uFEFF';
  const lines = [headers.map(formatCsvCell).join(',')];
  for (const row of rows) {
    lines.push(row.map(formatCsvCell).join(','));
  }
  return bom + lines.join('\r\n');
}

export function isValidViDate(input: string): boolean {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(input.trim());
  if (!match) return false;
  const d = Number(match[1]);
  const m = Number(match[2]);
  const y = Number(match[3]);
  if (m < 1 || m > 12 || d < 1 || d > 31 || y < 2020 || y > 2035) return false;
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

export function normalizeViDate(input: string): string {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(input.trim());
  if (!match) return input.trim();
  const d = match[1].padStart(2, '0');
  const m = match[2].padStart(2, '0');
  return `${d}/${m}/${match[3]}`;
}
