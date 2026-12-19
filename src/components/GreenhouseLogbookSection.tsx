import { useMemo, useState } from 'react';
import {
  Activity,
  CalendarDays,
  CheckCircle2,
  Download,
  Droplets,
  Plus,
  RotateCcw,
  Search,
  Sprout,
  Thermometer,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  MONTH_KEYS,
  buildCsvContent,
  computeMicroclimateSummary,
  computeMonthlyGrowthAverages,
  computeMonthlySurvivalSeries,
  formatTempDelta,
  isValidViDate,
  normalizeViDate,
  type MicroclimateEntry,
  type PlantGrowthRow,
  type SurvivalPlot,
  type WorkLogEntry,
} from '../utils/greenhouseAnalytics';

interface GreenhouseDataBundle {
  workLogs: WorkLogEntry[];
  microclimate: MicroclimateEntry[];
  dangSam: {
    areaM2: number;
    survival: SurvivalPlot[];
    stemLengthCm: PlantGrowthRow[];
    branchCount: PlantGrowthRow[];
    stemDiameterCm: PlantGrowthRow[];
  };
  thatDiep: {
    areaM2: number;
    survival: SurvivalPlot[];
    plantHeightCm: PlantGrowthRow[];
    stemDiameterCm: PlantGrowthRow[];
    leafLengthCm: PlantGrowthRow[];
  };
}

interface GreenhouseLogbookSectionProps {
  data: GreenhouseDataBundle;
  onAddMicroclimate: (entry: Omit<MicroclimateEntry, 'id'>) => void;
  onDeleteMicroclimate: (id: number) => void;
  onAddWorkLog: (entry: Omit<WorkLogEntry, 'id'>) => void;
  onDeleteWorkLog: (id: number) => void;
  onImportBackup: (payload: { microclimate?: MicroclimateEntry[]; workLogs?: WorkLogEntry[] }) => void;
  onResetCustomData: () => void;
  hasCustomEntries: boolean;
}

type LogSubTab = 'microclimate' | 'dang-sam' | 'that-diep' | 'worklog';

function triggerDownloadCsv(filename: string, csvText: string) {
  const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function GreenhouseLogbookSection({
  data,
  onAddMicroclimate,
  onDeleteMicroclimate,
  onAddWorkLog,
  onDeleteWorkLog,
  onImportBackup,
  onResetCustomData,
  hasCustomEntries,
}: GreenhouseLogbookSectionProps) {
  const [subTab, setSubTab] = useState<LogSubTab>('microclimate');
  const [backupMsg, setBackupMsg] = useState('');

  // Microclimate filters & new entry form
  const [mcSearch, setMcSearch] = useState('');
  const [mcFilterAdjusted, setMcFilterAdjusted] = useState<'ALL' | 'YES' | 'NO'>('ALL');
  const [showMcForm, setShowMcForm] = useState(false);
  const [mcDate, setMcDate] = useState('05/11/2026');
  const [mcInTemp, setMcInTemp] = useState('21.4');
  const [mcInHum, setMcInHum] = useState('76.5');
  const [mcOutTemp, setMcOutTemp] = useState('29.0');
  const [mcOutHum, setMcOutHum] = useState('52.0');
  const [mcAdjusted, setMcAdjusted] = useState(true);
  const [mcAction, setMcAction] = useState('Mở thông gió nhẹ, kiểm tra độ ẩm luống');
  const [mcNote, setMcNote] = useState('Ghi nhận bổ sung qua sổ nhật ký số');
  const [mcError, setMcError] = useState('');

  // Growth sub-tabs state
  const [dsPlotFilter, setDsPlotFilter] = useState('ALL');
  const [dsMetric, setDsMetric] = useState<'stemLengthCm' | 'branchCount' | 'stemDiameterCm'>('stemLengthCm');
  const [tdPlotFilter, setTdPlotFilter] = useState('ALL');
  const [tdMetric, setTdMetric] = useState<'plantHeightCm' | 'stemDiameterCm' | 'leafLengthCm'>('plantHeightCm');

  // Work log filters & new entry form
  const [wlSearch, setWlSearch] = useState('');
  const [wlMonth, setWlMonth] = useState('ALL');
  const [showWlForm, setShowWlForm] = useState(false);
  const [wlDate, setWlDate] = useState('05/11/2026');
  const [wlContent, setWlContent] = useState('');
  const [wlError, setWlError] = useState('');

  const mcSummary = useMemo(() => computeMicroclimateSummary(data.microclimate), [data.microclimate]);

  const filteredMicroclimate = useMemo(() => {
    const q = mcSearch.trim().toLowerCase();
    return data.microclimate.filter((e) => {
      if (mcFilterAdjusted === 'YES' && !e.adjusted) return false;
      if (mcFilterAdjusted === 'NO' && e.adjusted) return false;
      if (!q) return true;
      return (
        e.date.toLowerCase().includes(q) ||
        e.adjustmentAction.toLowerCase().includes(q) ||
        e.note.toLowerCase().includes(q)
      );
    });
  }, [data.microclimate, mcSearch, mcFilterAdjusted]);

  const filteredWorkLogs = useMemo(() => {
    const q = wlSearch.trim().toLowerCase();
    return data.workLogs.filter((w) => {
      if (wlMonth !== 'ALL' && !w.date.includes(`/${wlMonth}/`)) return false;
      if (!q) return true;
      return w.date.toLowerCase().includes(q) || w.content.toLowerCase().includes(q);
    });
  }, [data.workLogs, wlSearch, wlMonth]);

  const dsSurvivalSeries = useMemo(
    () => computeMonthlySurvivalSeries(data.dangSam.survival),
    [data.dangSam.survival]
  );
  const tdSurvivalSeries = useMemo(
    () => computeMonthlySurvivalSeries(data.thatDiep.survival),
    [data.thatDiep.survival]
  );

  const dsGrowthAvg = useMemo(
    () => computeMonthlyGrowthAverages(data.dangSam[dsMetric], dsPlotFilter),
    [data.dangSam, dsMetric, dsPlotFilter]
  );
  const tdGrowthAvg = useMemo(
    () => computeMonthlyGrowthAverages(data.thatDiep[tdMetric], tdPlotFilter),
    [data.thatDiep, tdMetric, tdPlotFilter]
  );

  const handleSubmitMicroclimate = (e: React.FormEvent) => {
    e.preventDefault();
    setMcError('');
    if (!isValidViDate(mcDate)) {
      setMcError('Ngày theo dõi phải đúng định dạng dd/mm/yyyy (ví dụ: 05/11/2026).');
      return;
    }
    const inT = Number(mcInTemp);
    const inH = Number(mcInHum);
    const outT = Number(mcOutTemp);
    const outH = Number(mcOutHum);
    if ([inT, inH, outT, outH].some((v) => Number.isNaN(v))) {
      setMcError('Nhiệt độ và độ ẩm phải là số hợp lệ.');
      return;
    }
    if (inH < 0 || inH > 100 || outH < 0 || outH > 100) {
      setMcError('Độ ẩm không khí phải nằm trong khoảng 0–100%.');
      return;
    }
    onAddMicroclimate({
      date: normalizeViDate(mcDate),
      timeWindow: '13–14 giờ',
      indoorTemp: inT,
      indoorHumidity: inH,
      outdoorTemp: outT,
      outdoorHumidity: outH,
      adjusted: mcAdjusted,
      adjustmentAction: mcAction.trim() || 'Duy trì chế độ vận hành',
      note: mcNote.trim() || 'Cập nhật sổ nhật ký điện tử',
      isCustom: true,
    });
    setShowMcForm(false);
  };

  const handleSubmitWorkLog = (e: React.FormEvent) => {
    e.preventDefault();
    setWlError('');
    if (!isValidViDate(wlDate)) {
      setWlError('Ngày thực hiện phải đúng định dạng dd/mm/yyyy.');
      return;
    }
    if (wlContent.trim().length < 8) {
      setWlError('Nội dung công việc cần tối thiểu 8 ký tự.');
      return;
    }
    onAddWorkLog({
      date: normalizeViDate(wlDate),
      content: wlContent.trim(),
      isCustom: true,
    });
    setWlContent('');
    setShowWlForm(false);
  };

  const exportMicroclimateCsv = () => {
    const csv = buildCsvContent(
      [
        'TT',
        'Ngày theo dõi',
        'Khung giờ',
        'Nhiệt độ trong nhà màng (°C)',
        'Độ ẩm trong nhà màng (%)',
        'Nhiệt độ ngoài nhà màng (°C)',
        'Độ ẩm ngoài nhà màng (%)',
        'Điều chỉnh',
        'Biện pháp thực hiện',
        'Ghi chú',
      ],
      data.microclimate.map((m) => [
        m.id,
        m.date,
        m.timeWindow,
        m.indoorTemp,
        m.indoorHumidity,
        m.outdoorTemp,
        m.outdoorHumidity,
        m.adjusted ? 'Có' : 'Không',
        m.adjustmentAction,
        m.note,
      ])
    );
    triggerDownloadCsv('nhat-ky-tieu-khi-hau-nha-mang-2026.csv', csv);
  };

  const exportGrowthCsv = (speciesLabel: string, metricLabel: string, rows: PlantGrowthRow[]) => {
    const csv = buildCsvContent(
      ['Ô theo dõi', 'Số cây', ...MONTH_KEYS],
      rows.map((r) => [r.plot, r.plantNo, ...MONTH_KEYS.map((k) => r.values[k] ?? '')])
    );
    triggerDownloadCsv(`${speciesLabel}-${metricLabel}-2026.csv`, csv);
  };

  const exportWorkLogCsv = () => {
    const csv = buildCsvContent(
      ['TT', 'Thời gian', 'Nội dung công việc'],
      data.workLogs.map((w) => [w.id, w.date, w.content])
    );
    triggerDownloadCsv('so-nhat-ky-cong-viec-nha-mang-2026.csv', csv);
  };

  const exportFullBackupJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      customMicroclimate: data.microclimate.filter((m) => m.isCustom),
      customWorkLogs: data.workLogs.filter((w) => w.isCustom),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sao-luu-nhat-ky-nha-mang-caobang.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setBackupMsg('Đã tải file sao lưu JSON thành công.');
  };

  const handleImportJsonFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        onImportBackup({
          microclimate: Array.isArray(parsed.customMicroclimate) ? parsed.customMicroclimate : [],
          workLogs: Array.isArray(parsed.customWorkLogs) ? parsed.customWorkLogs : [],
        });
        setBackupMsg('Đã khôi phục dữ liệu nhật ký từ file sao lưu JSON.');
      } catch {
        setBackupMsg('File JSON không hợp lệ. Vui lòng chọn đúng file sao lưu đã xuất từ hệ thống.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const dsMetricMeta = {
    stemLengthCm: { label: 'Chiều dài thân (cm)', unit: 'cm' },
    branchCount: { label: 'Số nhánh (nhánh)', unit: 'nhánh' },
    stemDiameterCm: { label: 'Đường kính thân (cm)', unit: 'cm' },
  };

  const tdMetricMeta = {
    plantHeightCm: { label: 'Chiều cao thân (cm)', unit: 'cm' },
    stemDiameterCm: { label: 'Đường kính thân (cm)', unit: 'cm' },
    leafLengthCm: { label: 'Chiều dài lá (cm)', unit: 'cm' },
  };

  return (
    <div className="space-y-8">
      {/* Open Editorial Header + Underline Sub-Tabs */}
      <div className="border-b border-hairline">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-emerald">
              Mục 2 • Nội dung 5 — Số hóa sổ nhật ký thực địa
            </div>
            <h2 className="font-serif-sci text-2xl font-semibold text-ink">
              Sổ Nhật ký Ứng dụng Công nghệ số Quản lý Nhà màng (300 m²)
            </h2>
            <p className="max-w-[74ch] text-sm text-muted">
              Theo dõi tập trung tiểu khí hậu (Trong vs. Ngoài nhà màng), tỷ lệ sống và sinh trưởng cây{' '}
              <strong className="text-ink">Đẳng sâm (150 m²)</strong> &amp;{' '}
              <strong className="text-ink">Thất diệp nhất chi hoa (150 m²)</strong> giai đoạn{' '}
              <span className="font-mono-sci">04/2026–10/2026</span> • Tưới tự động:{' '}
              <span className="font-mono-sci">06:15 &amp; 16:30</span> hằng ngày.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={exportFullBackupJson}
              className="inline-flex items-center gap-1.5 rounded border border-hairline-strong bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:bg-paper-subtle"
            >
              <Download className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
              <span>Sao lưu JSON</span>
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-hairline-strong bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:bg-paper-subtle">
              <Upload className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
              <span>Nhập JSON</span>
              <input
                type="file"
                accept="application/json,.json"
                onChange={handleImportJsonFile}
                className="sr-only"
              />
            </label>
            {hasCustomEntries && (
              <button
                type="button"
                onClick={onResetCustomData}
                className="inline-flex items-center gap-1.5 rounded border border-terracotta/40 bg-terracotta-tint px-3 py-1.5 text-xs font-semibold text-terracotta hover:bg-terracotta/15"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Khôi phục gốc Word</span>
              </button>
            )}
          </div>
        </div>

        {backupMsg && (
          <div className="mb-4 rounded bg-emerald-tint px-3 py-2 text-xs font-medium text-emerald">
            {backupMsg}
          </div>
        )}

        <div role="tablist" aria-label="Phân mục nhật ký nhà màng" className="flex flex-wrap gap-1">
          {(
            [
              { id: 'microclimate', label: '3.1–3.2. Tiểu khí hậu (Trong & Ngoài)', icon: Thermometer },
              { id: 'dang-sam', label: '3.3. Đẳng sâm (150 m²)', icon: Sprout },
              { id: 'that-diep', label: '3.4. Thất diệp nhất chi hoa (150 m²)', icon: Activity },
              { id: 'worklog', label: `II. Nhật ký công việc (${data.workLogs.length})`, icon: CalendarDays },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(t.id)}
                className={`inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'border-emerald text-emerald'
                    : 'border-transparent text-muted hover:text-ink'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: MICROCLIMATE */}
      {subTab === 'microclimate' && (
        <div className="space-y-8">
          {/* Unified Hairline KPI Strip */}
          <div className="grid grid-cols-2 divide-y divide-hairline border-y border-hairline bg-surface lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <Thermometer className="h-4 w-4 text-emerald" aria-hidden="true" />
                <span>Nhiệt độ TB Trong / Ngoài</span>
              </div>
              <div className="font-mono-sci mt-1.5 text-xl font-bold text-ink">
                {mcSummary.avgIndoorTemp}°C{' '}
                <span className="text-sm font-normal text-terracotta">/ {mcSummary.avgOutdoorTemp}°C</span>
              </div>
              <div className="mt-1 text-xs text-emerald">
                Chênh lệch TB {formatTempDelta(mcSummary.avgOutdoorTemp, mcSummary.avgIndoorTemp)} lúc 13–14h
              </div>
            </div>

            <div className="p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <Droplets className="h-4 w-4 text-humidity" aria-hidden="true" />
                <span>Độ ẩm TB Trong / Ngoài</span>
              </div>
              <div className="font-mono-sci mt-1.5 text-xl font-bold text-ink">
                {mcSummary.avgIndoorHumidity}%{' '}
                <span className="text-sm font-normal text-muted">/ {mcSummary.avgOutdoorHumidity}%</span>
              </div>
              <div className="mt-1 text-xs text-muted">Duy trì ẩm độ tối ưu cho cây ưa bóng</div>
            </div>

            <div className="p-4 sm:p-5">
              <div className="text-xs text-muted">Biên độ nhiệt trong nhà màng</div>
              <div className="font-mono-sci mt-1.5 text-xl font-bold text-ink">
                {mcSummary.minIndoorTemp}°C – {mcSummary.maxIndoorTemp}°C
              </div>
              <div className="mt-1 text-xs text-muted">
                Đỉnh nóng: {mcSummary.maxIndoorTempDate} ({mcSummary.maxIndoorTemp.toFixed(1)}°C)
              </div>
            </div>

            <div className="p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <CheckCircle2 className="h-4 w-4 text-emerald" aria-hidden="true" />
                <span>Số đợt điều chỉnh tiểu khí hậu</span>
              </div>
              <div className="font-mono-sci mt-1.5 text-xl font-bold text-ink">
                {mcSummary.adjustedCount} / {mcSummary.count} lần
              </div>
              <div className="mt-1 text-xs text-muted">Thông gió mái/vách, lưới che &amp; tưới</div>
            </div>
          </div>

          {/* Dual Charts */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded border border-hairline bg-surface p-5">
              <h3 className="text-sm font-bold text-ink">
                Biến thiên Nhiệt độ không khí (°C) — Trong vs. Ngoài nhà màng
              </h3>
              <p className="text-xs text-muted">
                Khung giờ đo 13–14 giờ, 3 lần/tháng • Vùng xanh: ngưỡng tối ưu 20–28°C
              </p>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.microclimate} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E3E1D8" />
                    <ReferenceArea y1={20} y2={28} fill="#1B5E3A" fillOpacity={0.07} />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 10, fill: '#53665D' }}
                      tickFormatter={(v: string) => v.replace('/2026', '')}
                      interval={2}
                    />
                    <YAxis domain={[18, 42]} tick={{ fontSize: 11, fill: '#53665D' }} unit="°C" />
                    <Tooltip formatter={(val: number, name: string) => [`${val} °C`, name]} />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Line
                      type="monotone"
                      dataKey="indoorTemp"
                      name="Trong nhà màng"
                      stroke="#1B5E3A"
                      strokeWidth={2.4}
                      dot={{ r: 3 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="outdoorTemp"
                      name="Ngoài nhà màng"
                      stroke="#B8502D"
                      strokeWidth={2}
                      strokeDasharray="5 3"
                      dot={{ r: 2.5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded border border-hairline bg-surface p-5">
              <h3 className="text-sm font-bold text-ink">
                Biến thiên Độ ẩm không khí (%) — Trong vs. Ngoài nhà màng
              </h3>
              <p className="text-xs text-muted">
                Vùng xanh: ẩm độ lý tưởng 70–85% trong nhà màng bảo tồn
              </p>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.microclimate} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E3E1D8" />
                    <ReferenceArea y1={70} y2={85} fill="#1E5AA8" fillOpacity={0.06} />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 10, fill: '#53665D' }}
                      tickFormatter={(v: string) => v.replace('/2026', '')}
                      interval={2}
                    />
                    <YAxis domain={[30, 95]} tick={{ fontSize: 11, fill: '#53665D' }} unit="%" />
                    <Tooltip formatter={(val: number, name: string) => [`${val} %`, name]} />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Line
                      type="monotone"
                      dataKey="indoorHumidity"
                      name="Độ ẩm trong nhà màng"
                      stroke="#1E5AA8"
                      strokeWidth={2.4}
                      dot={{ r: 3 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="outdoorHumidity"
                      name="Độ ẩm ngoài nhà màng"
                      stroke="#64748B"
                      strokeWidth={2}
                      strokeDasharray="5 3"
                      dot={{ r: 2.5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Digital Log Table & Add Entry */}
          <div className="rounded border border-hairline bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <div>
                <h3 className="text-sm font-bold text-ink">
                  Bảng 3.1 &amp; 3.2 — Nhật ký số hóa nhiệt độ, độ ẩm &amp; biện pháp điều chỉnh
                </h3>
                <p className="text-xs text-muted">
                  Hiển thị {filteredMicroclimate.length}/{data.microclimate.length} kỳ theo dõi
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                  />
                  <input
                    type="search"
                    aria-label="Lọc nhật ký tiểu khí hậu"
                    value={mcSearch}
                    onChange={(e) => setMcSearch(e.target.value)}
                    placeholder="Lọc ngày, biện pháp..."
                    className="rounded border border-hairline-strong bg-paper py-1.5 pr-3 pl-8 text-xs focus:border-emerald focus:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald/35"
                  />
                </div>
                <select
                  aria-label="Lọc theo trạng thái điều chỉnh"
                  value={mcFilterAdjusted}
                  onChange={(e) => setMcFilterAdjusted(e.target.value as 'ALL' | 'YES' | 'NO')}
                  className="rounded border border-hairline-strong bg-surface px-2.5 py-1.5 text-xs text-ink"
                >
                  <option value="ALL">Tất cả trạng thái</option>
                  <option value="YES">Có điều chỉnh</option>
                  <option value="NO">Không điều chỉnh</option>
                </select>
                <button
                  type="button"
                  onClick={() => setShowMcForm((v) => !v)}
                  className="inline-flex items-center gap-1 rounded bg-emerald px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-hover"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ghi nhật ký mới</span>
                </button>
                <button
                  type="button"
                  onClick={exportMicroclimateCsv}
                  className="inline-flex items-center gap-1 rounded border border-hairline-strong bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:bg-paper-subtle"
                >
                  <Download className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                  <span>Xuất CSV</span>
                </button>
              </div>
            </div>

            {showMcForm && (
              <form
                onSubmit={handleSubmitMicroclimate}
                className="mb-5 rounded border border-emerald/30 bg-paper p-4"
              >
                <div className="mb-3 text-xs font-bold text-emerald">
                  Nhập kỳ theo dõi tiểu khí hậu mới (Lưu tự động trên trình duyệt)
                </div>
                {mcError && (
                  <div
                    role="alert"
                    className="mb-3 rounded bg-terracotta-tint px-3 py-2 text-xs font-medium text-terracotta"
                  >
                    {mcError}
                  </div>
                )}
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  <label className="text-xs">
                    <span className="font-semibold text-ink-body">Ngày đo (dd/mm/yyyy)</span>
                    <input
                      type="text"
                      value={mcDate}
                      onChange={(e) => setMcDate(e.target.value)}
                      placeholder="05/11/2026"
                      className="font-mono-sci mt-1 w-full rounded border border-hairline-strong bg-surface px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-xs">
                    <span className="font-semibold text-ink-body">Nhiệt độ trong (°C)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={mcInTemp}
                      onChange={(e) => setMcInTemp(e.target.value)}
                      className="font-mono-sci mt-1 w-full rounded border border-hairline-strong bg-surface px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-xs">
                    <span className="font-semibold text-ink-body">Độ ẩm trong (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={mcInHum}
                      onChange={(e) => setMcInHum(e.target.value)}
                      className="font-mono-sci mt-1 w-full rounded border border-hairline-strong bg-surface px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-xs">
                    <span className="font-semibold text-ink-body">Nhiệt độ ngoài (°C)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={mcOutTemp}
                      onChange={(e) => setMcOutTemp(e.target.value)}
                      className="font-mono-sci mt-1 w-full rounded border border-hairline-strong bg-surface px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-xs">
                    <span className="font-semibold text-ink-body">Độ ẩm ngoài (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={mcOutHum}
                      onChange={(e) => setMcOutHum(e.target.value)}
                      className="font-mono-sci mt-1 w-full rounded border border-hairline-strong bg-surface px-2.5 py-1.5 text-xs"
                    />
                  </label>
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-12">
                  <label className="text-xs sm:col-span-5">
                    <span className="font-semibold text-ink-body">Biện pháp điều chỉnh</span>
                    <input
                      type="text"
                      value={mcAction}
                      onChange={(e) => setMcAction(e.target.value)}
                      className="mt-1 w-full rounded border border-hairline-strong bg-surface px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-xs sm:col-span-4">
                    <span className="font-semibold text-ink-body">Ghi chú hiện trường</span>
                    <input
                      type="text"
                      value={mcNote}
                      onChange={(e) => setMcNote(e.target.value)}
                      className="mt-1 w-full rounded border border-hairline-strong bg-surface px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="flex items-end gap-2 pb-1.5 text-xs sm:col-span-3">
                    <input
                      type="checkbox"
                      checked={mcAdjusted}
                      onChange={(e) => setMcAdjusted(e.target.checked)}
                      className="h-4 w-4 accent-emerald"
                    />
                    <span className="font-semibold text-ink">Có điều chỉnh vận hành</span>
                  </label>
                </div>
                <div className="mt-3 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowMcForm(false)}
                    className="rounded border border-hairline-strong bg-surface px-3 py-1.5 text-xs font-medium text-muted"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="rounded bg-emerald px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-hover"
                  >
                    Lưu vào sổ nhật ký
                  </button>
                </div>
              </form>
            )}

            {/* Mobile Card View (Zero Sideways Scrolling on Phones) */}
            <div className="space-y-3 md:hidden">
              {filteredMicroclimate.map((row) => (
                <div
                  key={row.id}
                  className={`rounded border border-hairline p-3.5 text-xs ${
                    row.isCustom ? 'bg-emerald-tint/50' : 'bg-paper/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-sci font-bold text-ink">
                      #{row.id} • {row.date}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${
                          row.adjusted
                            ? 'bg-emerald-tint text-emerald'
                            : 'bg-paper-subtle text-muted'
                        }`}
                      >
                        {row.adjusted ? 'Có điều chỉnh' : 'Ổn định'}
                      </span>
                      {row.isCustom && (
                        <button
                          type="button"
                          aria-label={`Xóa bản ghi ngày ${row.date}`}
                          onClick={() => onDeleteMicroclimate(row.id)}
                          className="rounded p-1 text-terracotta hover:bg-terracotta-tint"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 border-y border-hairline py-2">
                    <div>
                      <div className="text-[11px] text-muted">Nhiệt độ Trong / Ngoài</div>
                      <div className="font-mono-sci mt-0.5 font-semibold text-emerald">
                        {row.indoorTemp.toFixed(1)}°C{' '}
                        <span className="font-normal text-terracotta">/ {row.outdoorTemp.toFixed(1)}°C</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-muted">Độ ẩm Trong / Ngoài</div>
                      <div className="font-mono-sci mt-0.5 font-semibold text-humidity">
                        {row.indoorHumidity.toFixed(1)}%{' '}
                        <span className="font-normal text-muted">/ {row.outdoorHumidity.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 text-ink-body">
                    <strong>Biện pháp:</strong> {row.adjustmentAction}
                  </div>
                  <div className="mt-1 text-muted">{row.note}</div>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[840px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-y border-hairline bg-paper text-muted">
                    <th className="px-2.5 py-2.5 font-semibold">TT</th>
                    <th className="px-2.5 py-2.5 font-semibold">Ngày đo</th>
                    <th className="px-2.5 py-2.5 text-right font-semibold">Trong (°C)</th>
                    <th className="px-2.5 py-2.5 text-right font-semibold">Ngoài (°C)</th>
                    <th className="px-2.5 py-2.5 text-right font-semibold">Chênh lệch</th>
                    <th className="px-2.5 py-2.5 text-right font-semibold">Ẩm trong (%)</th>
                    <th className="px-2.5 py-2.5 text-right font-semibold">Ẩm ngoài (%)</th>
                    <th className="px-2.5 py-2.5 font-semibold">Điều chỉnh</th>
                    <th className="px-2.5 py-2.5 font-semibold">Biện pháp thực hiện</th>
                    <th className="px-2.5 py-2.5 font-semibold">Ghi chú</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {filteredMicroclimate.map((row) => (
                    <tr
                      key={row.id}
                      className={row.isCustom ? 'bg-emerald-tint/50' : 'hover:bg-paper/70'}
                    >
                      <td className="font-mono-sci px-2.5 py-2.5 text-muted">{row.id}</td>
                      <td className="font-mono-sci px-2.5 py-2.5 font-medium text-ink">
                        {row.date}
                        {row.isCustom && (
                          <span className="ml-1.5 rounded bg-emerald px-1 py-0.5 text-[9px] text-white">
                            Mới
                          </span>
                        )}
                      </td>
                      <td className="font-mono-sci px-2.5 py-2.5 text-right font-semibold text-emerald">
                        {row.indoorTemp.toFixed(1)}
                      </td>
                      <td className="font-mono-sci px-2.5 py-2.5 text-right text-terracotta">
                        {row.outdoorTemp.toFixed(1)}
                      </td>
                      <td className="font-mono-sci px-2.5 py-2.5 text-right text-ink-body">
                        {formatTempDelta(row.outdoorTemp, row.indoorTemp)}
                      </td>
                      <td className="font-mono-sci px-2.5 py-2.5 text-right text-humidity">
                        {row.indoorHumidity.toFixed(1)}
                      </td>
                      <td className="font-mono-sci px-2.5 py-2.5 text-right text-muted">
                        {row.outdoorHumidity.toFixed(1)}
                      </td>
                      <td className="px-2.5 py-2.5">
                        <span
                          className={`inline-block rounded px-1.5 py-0.5 text-[11px] font-medium ${
                            row.adjusted
                              ? 'bg-emerald-tint text-emerald'
                              : 'bg-paper-subtle text-muted'
                          }`}
                        >
                          {row.adjusted ? 'Có' : 'Không'}
                        </span>
                      </td>
                      <td className="px-2.5 py-2.5 text-ink-body">{row.adjustmentAction}</td>
                      <td className="px-2.5 py-2.5 text-muted">
                        <div className="flex items-center justify-between gap-2">
                          <span>{row.note}</span>
                          {row.isCustom && (
                            <button
                              type="button"
                              aria-label={`Xóa bản ghi ngày ${row.date}`}
                              onClick={() => onDeleteMicroclimate(row.id)}
                              className="rounded p-1 text-terracotta hover:bg-terracotta-tint"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DANG SAM GROWTH */}
      {subTab === 'dang-sam' && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded border border-hairline bg-surface p-5">
              <h3 className="text-sm font-bold text-ink">
                Tỷ lệ sống cây Đẳng sâm theo 3 ô thí nghiệm (40 cây/ô)
              </h3>
              <p className="text-xs text-muted">
                Diện tích 150 m² • T10/2026: 102/120 cây sống (85,0%)
              </p>
              <div className="mt-4 h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dsSurvivalSeries} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E3E1D8" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#53665D' }} />
                    <YAxis domain={[0, 42]} tick={{ fontSize: 11, fill: '#53665D' }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="Ô 1" fill="#1B5E3A" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="Ô 2" fill="#3B8D60" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="Ô 3" fill="#77B390" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded border border-hairline bg-surface p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-ink">
                    Diễn biến sinh trưởng TB — {dsMetricMeta[dsMetric].label}
                  </h3>
                  <p className="text-xs text-muted">
                    Tính trên các cây mẫu còn sống theo từng tháng (T4–T10/2026)
                  </p>
                </div>
                <select
                  aria-label="Chọn chỉ tiêu sinh trưởng Đẳng sâm"
                  value={dsMetric}
                  onChange={(e) =>
                    setDsMetric(e.target.value as 'stemLengthCm' | 'branchCount' | 'stemDiameterCm')
                  }
                  className="rounded border border-hairline-strong bg-paper px-2.5 py-1 text-xs font-medium text-ink"
                >
                  <option value="stemLengthCm">Chiều dài thân (cm)</option>
                  <option value="branchCount">Số nhánh (nhánh)</option>
                  <option value="stemDiameterCm">Đường kính thân (cm)</option>
                </select>
              </div>
              <div className="mt-4 h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dsGrowthAvg} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E3E1D8" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#53665D' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#53665D' }} />
                    <Tooltip
                      formatter={(val: number) => [`${val} ${dsMetricMeta[dsMetric].unit}`, 'Trung bình']}
                    />
                    <Line
                      type="monotone"
                      dataKey="avg"
                      name="Giá trị TB"
                      stroke="#1B5E3A"
                      strokeWidth={2.4}
                      dot={{ r: 3.5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="rounded border border-hairline bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <div>
                <h3 className="text-sm font-bold text-ink">
                  Số liệu đo đếm 30 cây mẫu Đẳng sâm — {dsMetricMeta[dsMetric].label}
                </h3>
                <p className="text-xs text-muted">
                  Trích xuất nguyên bản từ Bảng 3.3 (Ô 1–3, mỗi ô 10 cây mẫu cố định; “—” là cây lụi/chết)
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(['ALL', 'Ô 1', 'Ô 2', 'Ô 3'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setDsPlotFilter(p)}
                    className={`rounded px-2.5 py-1 text-xs font-medium ${
                      dsPlotFilter === p
                        ? 'bg-ink text-white'
                        : 'border border-hairline bg-surface text-ink-body hover:bg-paper-subtle'
                    }`}
                  >
                    {p === 'ALL' ? 'Cả 3 ô' : p}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => exportGrowthCsv('dang-sam', dsMetric, data.dangSam[dsMetric])}
                  className="inline-flex items-center gap-1 rounded border border-hairline-strong bg-surface px-3 py-1 text-xs font-semibold text-ink hover:bg-paper-subtle"
                >
                  <Download className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                  <span>Xuất CSV</span>
                </button>
              </div>
            </div>

            {/* Mobile Card View (Zero Sideways Scrolling on Phones) */}
            <div className="space-y-3 md:hidden">
              {filteredMicroclimate.map((row) => (
                <div
                  key={row.id}
                  className={`rounded border border-hairline p-3.5 text-xs ${
                    row.isCustom ? 'bg-emerald-tint/50' : 'bg-paper/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-sci font-bold text-ink">
                      #{row.id} • {row.date}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${
                          row.adjusted
                            ? 'bg-emerald-tint text-emerald'
                            : 'bg-paper-subtle text-muted'
                        }`}
                      >
                        {row.adjusted ? 'Có điều chỉnh' : 'Ổn định'}
                      </span>
                      {row.isCustom && (
                        <button
                          type="button"
                          aria-label={`Xóa bản ghi ngày ${row.date}`}
                          onClick={() => onDeleteMicroclimate(row.id)}
                          className="rounded p-1 text-terracotta hover:bg-terracotta-tint"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 border-y border-hairline py-2">
                    <div>
                      <div className="text-[11px] text-muted">Nhiệt độ Trong / Ngoài</div>
                      <div className="font-mono-sci mt-0.5 font-semibold text-emerald">
                        {row.indoorTemp.toFixed(1)}°C{' '}
                        <span className="font-normal text-terracotta">/ {row.outdoorTemp.toFixed(1)}°C</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-muted">Độ ẩm Trong / Ngoài</div>
                      <div className="font-mono-sci mt-0.5 font-semibold text-humidity">
                        {row.indoorHumidity.toFixed(1)}%{' '}
                        <span className="font-normal text-muted">/ {row.outdoorHumidity.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 text-ink-body">
                    <strong>Biện pháp:</strong> {row.adjustmentAction}
                  </div>
                  <div className="mt-1 text-muted">{row.note}</div>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[640px] border-collapse text-xs">
                <thead>
                  <tr className="border-y border-hairline bg-paper text-muted">
                    <th className="px-3 py-2 text-left font-semibold">Ô theo dõi</th>
                    <th className="px-3 py-2 text-center font-semibold">Cây số</th>
                    {MONTH_KEYS.map((m) => (
                      <th key={m} className="font-mono-sci px-3 py-2 text-right font-semibold">
                        {m}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {data.dangSam[dsMetric]
                    .filter((r) => dsPlotFilter === 'ALL' || r.plot === dsPlotFilter)
                    .map((row) => (
                      <tr key={`${row.plot}-${row.plantNo}`} className="hover:bg-paper/70">
                        <td className="px-3 py-2 font-semibold text-ink">{row.plot}</td>
                        <td className="font-mono-sci px-3 py-2 text-center text-muted">
                          #{row.plantNo}
                        </td>
                        {MONTH_KEYS.map((m) => {
                          const v = row.values[m];
                          return (
                            <td
                              key={m}
                              className={`font-mono-sci px-3 py-2 text-right ${
                                v === null ? 'text-hairline-strong' : 'text-ink'
                              }`}
                            >
                              {v === null ? '—' : v}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: THAT DIEP GROWTH */}
      {subTab === 'that-diep' && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded border border-hairline bg-surface p-5">
              <h3 className="text-sm font-bold text-ink">
                Tỷ lệ sống Thất diệp nhất chi hoa theo 3 ô (40 cây/ô)
              </h3>
              <p className="text-xs text-muted">
                Diện tích 150 m² • T10/2026: 105/120 cây sống (87,5%)
              </p>
              <div className="mt-4 h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={tdSurvivalSeries} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E3E1D8" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#53665D' }} />
                    <YAxis domain={[0, 42]} tick={{ fontSize: 11, fill: '#53665D' }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="Ô 1" fill="#162B22" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="Ô 2" fill="#1B5E3A" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="Ô 3" fill="#529972" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded border border-hairline bg-surface p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-ink">
                    Diễn biến sinh trưởng TB — {tdMetricMeta[tdMetric].label}
                  </h3>
                  <p className="text-xs text-muted">
                    Tính trên các cây mẫu còn sống theo từng tháng (T4–T10/2026)
                  </p>
                </div>
                <select
                  aria-label="Chọn chỉ tiêu sinh trưởng Thất diệp nhất chi hoa"
                  value={tdMetric}
                  onChange={(e) =>
                    setTdMetric(e.target.value as 'plantHeightCm' | 'stemDiameterCm' | 'leafLengthCm')
                  }
                  className="rounded border border-hairline-strong bg-paper px-2.5 py-1 text-xs font-medium text-ink"
                >
                  <option value="plantHeightCm">Chiều cao thân (cm)</option>
                  <option value="stemDiameterCm">Đường kính thân (cm)</option>
                  <option value="leafLengthCm">Chiều dài lá (cm)</option>
                </select>
              </div>
              <div className="mt-4 h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={tdGrowthAvg} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E3E1D8" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#53665D' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#53665D' }} />
                    <Tooltip
                      formatter={(val: number) => [`${val} ${tdMetricMeta[tdMetric].unit}`, 'Trung bình']}
                    />
                    <Line
                      type="monotone"
                      dataKey="avg"
                      name="Giá trị TB"
                      stroke="#162B22"
                      strokeWidth={2.4}
                      dot={{ r: 3.5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="rounded border border-hairline bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <div>
                <h3 className="text-sm font-bold text-ink">
                  Số liệu đo đếm 30 cây mẫu Thất diệp nhất chi hoa — {tdMetricMeta[tdMetric].label}
                </h3>
                <p className="text-xs text-muted">
                  Trích xuất nguyên bản từ Bảng 3.4 (Ô 1–3, mỗi ô 10 cây mẫu cố định)
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(['ALL', 'Ô 1', 'Ô 2', 'Ô 3'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setTdPlotFilter(p)}
                    className={`rounded px-2.5 py-1 text-xs font-medium ${
                      tdPlotFilter === p
                        ? 'bg-ink text-white'
                        : 'border border-hairline bg-surface text-ink-body hover:bg-paper-subtle'
                    }`}
                  >
                    {p === 'ALL' ? 'Cả 3 ô' : p}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => exportGrowthCsv('that-diep', tdMetric, data.thatDiep[tdMetric])}
                  className="inline-flex items-center gap-1 rounded border border-hairline-strong bg-surface px-3 py-1 text-xs font-semibold text-ink hover:bg-paper-subtle"
                >
                  <Download className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                  <span>Xuất CSV</span>
                </button>
              </div>
            </div>

            {/* Mobile Card View (Zero Sideways Scrolling on Phones) */}
            <div className="space-y-3 md:hidden">
              {filteredMicroclimate.map((row) => (
                <div
                  key={row.id}
                  className={`rounded border border-hairline p-3.5 text-xs ${
                    row.isCustom ? 'bg-emerald-tint/50' : 'bg-paper/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-sci font-bold text-ink">
                      #{row.id} • {row.date}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${
                          row.adjusted
                            ? 'bg-emerald-tint text-emerald'
                            : 'bg-paper-subtle text-muted'
                        }`}
                      >
                        {row.adjusted ? 'Có điều chỉnh' : 'Ổn định'}
                      </span>
                      {row.isCustom && (
                        <button
                          type="button"
                          aria-label={`Xóa bản ghi ngày ${row.date}`}
                          onClick={() => onDeleteMicroclimate(row.id)}
                          className="rounded p-1 text-terracotta hover:bg-terracotta-tint"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 border-y border-hairline py-2">
                    <div>
                      <div className="text-[11px] text-muted">Nhiệt độ Trong / Ngoài</div>
                      <div className="font-mono-sci mt-0.5 font-semibold text-emerald">
                        {row.indoorTemp.toFixed(1)}°C{' '}
                        <span className="font-normal text-terracotta">/ {row.outdoorTemp.toFixed(1)}°C</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-muted">Độ ẩm Trong / Ngoài</div>
                      <div className="font-mono-sci mt-0.5 font-semibold text-humidity">
                        {row.indoorHumidity.toFixed(1)}%{' '}
                        <span className="font-normal text-muted">/ {row.outdoorHumidity.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 text-ink-body">
                    <strong>Biện pháp:</strong> {row.adjustmentAction}
                  </div>
                  <div className="mt-1 text-muted">{row.note}</div>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[640px] border-collapse text-xs">
                <thead>
                  <tr className="border-y border-hairline bg-paper text-muted">
                    <th className="px-3 py-2 text-left font-semibold">Ô theo dõi</th>
                    <th className="px-3 py-2 text-center font-semibold">Cây số</th>
                    {MONTH_KEYS.map((m) => (
                      <th key={m} className="font-mono-sci px-3 py-2 text-right font-semibold">
                        {m}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {data.thatDiep[tdMetric]
                    .filter((r) => tdPlotFilter === 'ALL' || r.plot === tdPlotFilter)
                    .map((row) => (
                      <tr key={`${row.plot}-${row.plantNo}`} className="hover:bg-paper/70">
                        <td className="px-3 py-2 font-semibold text-ink">{row.plot}</td>
                        <td className="font-mono-sci px-3 py-2 text-center text-muted">
                          #{row.plantNo}
                        </td>
                        {MONTH_KEYS.map((m) => {
                          const v = row.values[m];
                          return (
                            <td
                              key={m}
                              className={`font-mono-sci px-3 py-2 text-right ${
                                v === null ? 'text-hairline-strong' : 'text-ink'
                              }`}
                            >
                              {v === null ? '—' : v}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: DIGITAL FIELD WORK LOG */}
      {subTab === 'worklog' && (
        <div className="rounded border border-hairline bg-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div>
              <h3 className="text-sm font-bold text-ink">
                Sổ Nhật ký Công việc Thực địa — Quản lý nhà màng (04/2026 – 10/2026)
              </h3>
              <p className="text-xs text-muted">
                Hiển thị {filteredWorkLogs.length}/{data.workLogs.length} bản ghi nhật ký công việc
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                />
                <input
                  type="search"
                  aria-label="Tìm kiếm nhật ký công việc"
                  value={wlSearch}
                  onChange={(e) => setWlSearch(e.target.value)}
                  placeholder="Tìm công việc, ngày..."
                  className="rounded border border-hairline-strong bg-paper py-1.5 pr-3 pl-8 text-xs focus:border-emerald focus:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald/35"
                />
              </div>
              <select
                aria-label="Lọc theo tháng"
                value={wlMonth}
                onChange={(e) => setWlMonth(e.target.value)}
                className="rounded border border-hairline-strong bg-surface px-2.5 py-1.5 text-xs text-ink"
              >
                <option value="ALL">Tất cả tháng</option>
                {['04', '05', '06', '07', '08', '09', '10', '11'].map((m) => (
                  <option key={m} value={m}>
                    Tháng {m}/2026
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setShowWlForm((v) => !v)}
                className="inline-flex items-center gap-1 rounded bg-emerald px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-hover"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Thêm nhật ký</span>
              </button>
              <button
                type="button"
                onClick={exportWorkLogCsv}
                className="inline-flex items-center gap-1 rounded border border-hairline-strong bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:bg-paper-subtle"
              >
                <Download className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                <span>Xuất CSV</span>
              </button>
            </div>
          </div>

          {showWlForm && (
            <form
              onSubmit={handleSubmitWorkLog}
              className="mb-5 rounded border border-emerald/30 bg-paper p-4"
            >
              <div className="mb-2.5 text-xs font-bold text-emerald">
                Ghi nhận công việc thực địa mới
              </div>
              {wlError && (
                <div
                  role="alert"
                  className="mb-2.5 rounded bg-terracotta-tint px-3 py-2 text-xs font-medium text-terracotta"
                >
                  {wlError}
                </div>
              )}
              <div className="grid gap-3 sm:grid-cols-12">
                <label className="text-xs sm:col-span-3">
                  <span className="font-semibold text-ink-body">Ngày thực hiện (dd/mm/yyyy)</span>
                  <input
                    type="text"
                    value={wlDate}
                    onChange={(e) => setWlDate(e.target.value)}
                    className="font-mono-sci mt-1 w-full rounded border border-hairline-strong bg-surface px-2.5 py-1.5 text-xs"
                  />
                </label>
                <label className="text-xs sm:col-span-9">
                  <span className="font-semibold text-ink-body">Nội dung công việc</span>
                  <input
                    type="text"
                    value={wlContent}
                    onChange={(e) => setWlContent(e.target.value)}
                    placeholder="Ví dụ: Kiểm tra hệ thống tưới nhỏ giọt, đo bổ sung sinh trưởng ô 1–3..."
                    className="mt-1 w-full rounded border border-hairline-strong bg-surface px-2.5 py-1.5 text-xs"
                  />
                </label>
              </div>
              <div className="mt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowWlForm(false)}
                  className="rounded border border-hairline-strong bg-surface px-3 py-1.5 text-xs font-medium text-muted"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="rounded bg-emerald px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-hover"
                >
                  Lưu nhật ký
                </button>
              </div>
            </form>
          )}

          <div className="divide-y divide-hairline border-t border-hairline">
            {filteredWorkLogs.map((log) => (
              <div
                key={log.id}
                className={`flex flex-col gap-1.5 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-5 ${
                  log.isCustom ? 'rounded bg-emerald-tint/50 px-2.5' : ''
                }`}
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-5">
                  <div className="font-mono-sci shrink-0 text-xs font-semibold text-emerald sm:w-28">
                    {log.date}
                    {log.isCustom && (
                      <span className="ml-1.5 rounded bg-emerald px-1 py-0.5 text-[9px] text-white">
                        Mới
                      </span>
                    )}
                  </div>
                  <div className="text-xs leading-relaxed text-ink-body sm:text-sm">{log.content}</div>
                </div>
                {log.isCustom && (
                  <button
                    type="button"
                    aria-label={`Xóa nhật ký ngày ${log.date}`}
                    onClick={() => onDeleteWorkLog(log.id)}
                    className="self-end rounded p-1 text-terracotta hover:bg-terracotta-tint sm:self-start"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
