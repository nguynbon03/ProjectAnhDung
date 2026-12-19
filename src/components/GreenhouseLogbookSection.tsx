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
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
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
  isValidViDate,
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
  onAddWorkLog: (entry: Omit<WorkLogEntry, 'id'>) => void;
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
  onAddWorkLog,
  onResetCustomData,
  hasCustomEntries,
}: GreenhouseLogbookSectionProps) {
  const [subTab, setSubTab] = useState<LogSubTab>('microclimate');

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
      date: mcDate.trim(),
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
      date: wlDate.trim(),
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
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-lg border border-[#DDE4DC] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[#1F6E43]">
              Mục 2 • Nội dung 5 — Số hóa sổ nhật ký thực địa
            </div>
            <h2 className="font-serif-sci text-xl font-semibold text-[#173428] sm:text-2xl">
              Sổ Nhật ký Ứng dụng Công nghệ số Quản lý Nhà màng (300 m²)
            </h2>
            <p className="text-sm text-[#4A5D54]">
              Theo dõi tập trung tiểu khí hậu (Trong vs. Ngoài nhà màng), tỷ lệ sống và sinh trưởng cây{' '}
              <strong className="text-[#173428]">Đẳng sâm (150 m²)</strong> &amp;{' '}
              <strong className="text-[#173428]">Thất diệp nhất chi hoa (150 m²)</strong> giai đoạn{' '}
              <span className="font-mono-sci">04/2026 – 10/2026</span> • Lịch tưới tự động:{' '}
              <span className="font-mono-sci">06:15 &amp; 16:30</span> hằng ngày.
            </p>
          </div>

          {hasCustomEntries && (
            <button
              type="button"
              onClick={onResetCustomData}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#C25934]/40 bg-[#FDF3EF] px-3 py-1.5 text-xs font-semibold text-[#9A3F1E] hover:bg-[#FBE4DB]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Khôi phục dữ liệu gốc Word</span>
            </button>
          )}
        </div>

        {/* Sub-navigation Tabs */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E6ECE5] pt-4">
          {(
            [
              { id: 'microclimate', label: '3.1–3.2. Tiểu khí hậu (Trong & Ngoài)', icon: Thermometer },
              { id: 'dang-sam', label: '3.3. Đẳng sâm (150 m²)', icon: Sprout },
              { id: 'that-diep', label: '3.4. Thất diệp nhất chi hoa (150 m²)', icon: Activity },
              { id: 'worklog', label: `II. Nhật ký công việc (${data.workLogs.length} mốc)`, icon: CalendarDays },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[#1F6E43] text-white'
                    : 'border border-[#DDE4DC] bg-[#F8F9F6] text-[#314A3E] hover:bg-[#EDF5F0]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: MICROCLIMATE */}
      {subTab === 'microclimate' && (
        <div className="space-y-6">
          {/* KPI Summary Strip */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-[#DDE4DC] bg-white p-4">
              <div className="flex items-center gap-1.5 text-xs text-[#4A5D54]">
                <Thermometer className="h-4 w-4 text-[#1F6E43]" />
                <span>Nhiệt độ TB Trong / Ngoài</span>
              </div>
              <div className="font-mono-sci mt-1.5 text-xl font-bold text-[#173428]">
                {mcSummary.avgIndoorTemp}°C{' '}
                <span className="text-sm font-normal text-[#C25934]">/ {mcSummary.avgOutdoorTemp}°C</span>
              </div>
              <div className="mt-1 text-xs text-[#1F6E43]">
                Nhà màng mát hơn TB {mcSummary.avgTempDiff}°C lúc 13–14h
              </div>
            </div>

            <div className="rounded-lg border border-[#DDE4DC] bg-white p-4">
              <div className="flex items-center gap-1.5 text-xs text-[#4A5D54]">
                <Droplets className="h-4 w-4 text-[#2563EB]" />
                <span>Độ ẩm TB Trong / Ngoài</span>
              </div>
              <div className="font-mono-sci mt-1.5 text-xl font-bold text-[#173428]">
                {mcSummary.avgIndoorHumidity}%{' '}
                <span className="text-sm font-normal text-[#4A5D54]">/ {mcSummary.avgOutdoorHumidity}%</span>
              </div>
              <div className="mt-1 text-xs text-[#4A5D54]">Duy trì ẩm độ tối ưu cho cây ưa bóng</div>
            </div>

            <div className="rounded-lg border border-[#DDE4DC] bg-white p-4">
              <div className="text-xs text-[#4A5D54]">Biên độ nhiệt trong nhà màng</div>
              <div className="font-mono-sci mt-1.5 text-xl font-bold text-[#173428]">
                {mcSummary.minIndoorTemp}°C – {mcSummary.maxIndoorTemp}°C
              </div>
              <div className="mt-1 text-xs text-[#4A5D54]">
                Đỉnh nóng: {mcSummary.maxIndoorTempDate} ({mcSummary.maxIndoorTemp.toFixed(1)}°C)
              </div>
            </div>

            <div className="rounded-lg border border-[#DDE4DC] bg-white p-4">
              <div className="flex items-center gap-1.5 text-xs text-[#4A5D54]">
                <CheckCircle2 className="h-4 w-4 text-[#1F6E43]" />
                <span>Số đợt điều chỉnh tiểu khí hậu</span>
              </div>
              <div className="font-mono-sci mt-1.5 text-xl font-bold text-[#173428]">
                {mcSummary.adjustedCount} / {mcSummary.count} lần
              </div>
              <div className="mt-1 text-xs text-[#4A5D54]">Thông gió mái/vách, lưới che &amp; tưới</div>
            </div>
          </div>

          {/* Dual Charts */}
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-lg border border-[#DDE4DC] bg-white p-5">
              <h3 className="text-sm font-bold text-[#173428]">
                Biến thiên Nhiệt độ không khí (°C) — Trong vs. Ngoài nhà màng
              </h3>
              <p className="text-xs text-[#4A5D54]">Khung giờ đo cố định 13–14 giờ, 3 lần/tháng</p>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.microclimate} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5EAE4" />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 10, fill: '#4A5D54' }}
                      tickFormatter={(v: string) => v.replace('/2026', '')}
                      interval={2}
                    />
                    <YAxis domain={[18, 42]} tick={{ fontSize: 11, fill: '#4A5D54' }} unit="°C" />
                    <Tooltip formatter={(val: number, name: string) => [`${val} °C`, name]} />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Line
                      type="monotone"
                      dataKey="indoorTemp"
                      name="Trong nhà màng"
                      stroke="#1F6E43"
                      strokeWidth={2.5}
                      dot={{ r: 3 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="outdoorTemp"
                      name="Ngoài nhà màng"
                      stroke="#C25934"
                      strokeWidth={2}
                      strokeDasharray="5 3"
                      dot={{ r: 2.5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-lg border border-[#DDE4DC] bg-white p-5">
              <h3 className="text-sm font-bold text-[#173428]">
                Biến thiên Độ ẩm không khí (%) — Trong vs. Ngoài nhà màng
              </h3>
              <p className="text-xs text-[#4A5D54]">So sánh hiệu quả giữ ẩm của kết cấu nhà màng</p>
              <div className="mt-4 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.microclimate} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5EAE4" />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 10, fill: '#4A5D54' }}
                      tickFormatter={(v: string) => v.replace('/2026', '')}
                      interval={2}
                    />
                    <YAxis domain={[30, 95]} tick={{ fontSize: 11, fill: '#4A5D54' }} unit="%" />
                    <Tooltip formatter={(val: number, name: string) => [`${val} %`, name]} />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Line
                      type="monotone"
                      dataKey="indoorHumidity"
                      name="Độ ẩm trong nhà màng"
                      stroke="#2563EB"
                      strokeWidth={2.5}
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
          <div className="rounded-lg border border-[#DDE4DC] bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <div>
                <h3 className="text-sm font-bold text-[#173428]">
                  Bảng 3.1 &amp; 3.2 — Nhật ký số hóa nhiệt độ, độ ẩm &amp; biện pháp điều chỉnh
                </h3>
                <p className="text-xs text-[#4A5D54]">
                  Hiển thị {filteredMicroclimate.length}/{data.microclimate.length} kỳ theo dõi
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#4A5D54]" />
                  <input
                    type="search"
                    value={mcSearch}
                    onChange={(e) => setMcSearch(e.target.value)}
                    placeholder="Lọc ngày, biện pháp..."
                    className="rounded-md border border-[#CFD8CE] bg-[#F8F9F6] py-1.5 pr-3 pl-8 text-xs focus:border-[#1F6E43] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43]/40"
                  />
                </div>
                <select
                  aria-label="Lọc theo trạng thái điều chỉnh"
                  value={mcFilterAdjusted}
                  onChange={(e) => setMcFilterAdjusted(e.target.value as 'ALL' | 'YES' | 'NO')}
                  className="rounded-md border border-[#CFD8CE] bg-white px-2.5 py-1.5 text-xs text-[#173428]"
                >
                  <option value="ALL">Tất cả trạng thái</option>
                  <option value="YES">Có điều chỉnh</option>
                  <option value="NO">Không điều chỉnh</option>
                </select>
                <button
                  type="button"
                  onClick={() => setShowMcForm((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-md bg-[#1F6E43] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#175534]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Ghi nhật ký mới</span>
                </button>
                <button
                  type="button"
                  onClick={exportMicroclimateCsv}
                  className="inline-flex items-center gap-1 rounded-md border border-[#DDE4DC] bg-white px-3 py-1.5 text-xs font-semibold text-[#173428] hover:bg-[#EDF5F0]"
                >
                  <Download className="h-3.5 w-3.5 text-[#1F6E43]" />
                  <span>Xuất CSV</span>
                </button>
              </div>
            </div>

            {showMcForm && (
              <form
                onSubmit={handleSubmitMicroclimate}
                className="mb-5 rounded-md border border-[#1F6E43]/30 bg-[#F8F9F6] p-4"
              >
                <div className="mb-3 text-xs font-bold text-[#1F6E43]">
                  Nhập kỳ theo dõi tiểu khí hậu mới (Lưu tự động trên trình duyệt)
                </div>
                {mcError && (
                  <div className="mb-3 rounded bg-[#FDF3EF] px-3 py-2 text-xs font-medium text-[#9A3F1E]">
                    {mcError}
                  </div>
                )}
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  <label className="text-xs">
                    <span className="font-semibold text-[#314A3E]">Ngày đo (dd/mm/yyyy)</span>
                    <input
                      type="text"
                      value={mcDate}
                      onChange={(e) => setMcDate(e.target.value)}
                      placeholder="05/11/2026"
                      className="font-mono-sci mt-1 w-full rounded border border-[#CFD8CE] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-xs">
                    <span className="font-semibold text-[#314A3E]">Nhiệt độ trong (°C)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={mcInTemp}
                      onChange={(e) => setMcInTemp(e.target.value)}
                      className="font-mono-sci mt-1 w-full rounded border border-[#CFD8CE] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-xs">
                    <span className="font-semibold text-[#314A3E]">Độ ẩm trong (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={mcInHum}
                      onChange={(e) => setMcInHum(e.target.value)}
                      className="font-mono-sci mt-1 w-full rounded border border-[#CFD8CE] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-xs">
                    <span className="font-semibold text-[#314A3E]">Nhiệt độ ngoài (°C)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={mcOutTemp}
                      onChange={(e) => setMcOutTemp(e.target.value)}
                      className="font-mono-sci mt-1 w-full rounded border border-[#CFD8CE] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-xs">
                    <span className="font-semibold text-[#314A3E]">Độ ẩm ngoài (%)</span>
                    <input
                      type="number"
                      step="0.1"
                      value={mcOutHum}
                      onChange={(e) => setMcOutHum(e.target.value)}
                      className="font-mono-sci mt-1 w-full rounded border border-[#CFD8CE] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-12">
                  <label className="text-xs sm:col-span-5">
                    <span className="font-semibold text-[#314A3E]">Biện pháp điều chỉnh</span>
                    <input
                      type="text"
                      value={mcAction}
                      onChange={(e) => setMcAction(e.target.value)}
                      className="mt-1 w-full rounded border border-[#CFD8CE] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-xs sm:col-span-4">
                    <span className="font-semibold text-[#314A3E]">Ghi chú hiện trường</span>
                    <input
                      type="text"
                      value={mcNote}
                      onChange={(e) => setMcNote(e.target.value)}
                      className="mt-1 w-full rounded border border-[#CFD8CE] bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="flex items-end gap-2 pb-1.5 text-xs sm:col-span-3">
                    <input
                      type="checkbox"
                      checked={mcAdjusted}
                      onChange={(e) => setMcAdjusted(e.target.checked)}
                      className="h-4 w-4 accent-[#1F6E43]"
                    />
                    <span className="font-semibold text-[#173428]">Có điều chỉnh vận hành</span>
                  </label>
                </div>
                <div className="mt-3 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowMcForm(false)}
                    className="rounded border border-[#CFD8CE] bg-white px-3 py-1.5 text-xs font-medium text-[#4A5D54]"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="rounded bg-[#1F6E43] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#175534]"
                  >
                    Lưu vào sổ nhật ký
                  </button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-y border-[#DDE4DC] bg-[#F8F9F6] text-[#314A3E]">
                    <th className="px-2.5 py-2.5 font-semibold">TT</th>
                    <th className="px-2.5 py-2.5 font-semibold">Ngày đo</th>
                    <th className="px-2.5 py-2.5 font-semibold text-right">Trong (°C)</th>
                    <th className="px-2.5 py-2.5 font-semibold text-right">Ngoài (°C)</th>
                    <th className="px-2.5 py-2.5 font-semibold text-right">Chênh lệch</th>
                    <th className="px-2.5 py-2.5 font-semibold text-right">Ẩm trong (%)</th>
                    <th className="px-2.5 py-2.5 font-semibold text-right">Ẩm ngoài (%)</th>
                    <th className="px-2.5 py-2.5 font-semibold">Điều chỉnh</th>
                    <th className="px-2.5 py-2.5 font-semibold">Biện pháp thực hiện</th>
                    <th className="px-2.5 py-2.5 font-semibold">Ghi chú</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBF0EA]">
                  {filteredMicroclimate.map((row) => {
                    const diff = Number((row.outdoorTemp - row.indoorTemp).toFixed(1));
                    return (
                      <tr
                        key={row.id}
                        className={row.isCustom ? 'bg-[#EDF5F0]/50' : 'hover:bg-[#F8F9F6]'}
                      >
                        <td className="font-mono-sci px-2.5 py-2 text-[#4A5D54]">{row.id}</td>
                        <td className="font-mono-sci px-2.5 py-2 font-medium text-[#173428]">
                          {row.date}
                          {row.isCustom && (
                            <span className="ml-1.5 rounded bg-[#1F6E43] px-1 py-0.5 text-[9px] text-white">
                              Mới
                            </span>
                          )}
                        </td>
                        <td className="font-mono-sci px-2.5 py-2 text-right font-semibold text-[#1F6E43]">
                          {row.indoorTemp.toFixed(1)}
                        </td>
                        <td className="font-mono-sci px-2.5 py-2 text-right text-[#C25934]">
                          {row.outdoorTemp.toFixed(1)}
                        </td>
                        <td className="font-mono-sci px-2.5 py-2 text-right text-[#314A3E]">
                          −{diff.toFixed(1)}°C
                        </td>
                        <td className="font-mono-sci px-2.5 py-2 text-right text-[#2563EB]">
                          {row.indoorHumidity.toFixed(1)}
                        </td>
                        <td className="font-mono-sci px-2.5 py-2 text-right text-[#4A5D54]">
                          {row.outdoorHumidity.toFixed(1)}
                        </td>
                        <td className="px-2.5 py-2">
                          <span
                            className={`inline-block rounded px-1.5 py-0.5 text-[11px] font-medium ${
                              row.adjusted
                                ? 'bg-[#EDF5F0] text-[#1F6E43]'
                                : 'bg-[#F3F5F2] text-[#5B6D64]'
                            }`}
                          >
                            {row.adjusted ? 'Có' : 'Không'}
                          </span>
                        </td>
                        <td className="px-2.5 py-2 text-[#2C4036]">{row.adjustmentAction}</td>
                        <td className="px-2.5 py-2 text-[#4A5D54]">{row.note}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DANG SAM GROWTH */}
      {subTab === 'dang-sam' && (
        <div className="space-y-6">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-lg border border-[#DDE4DC] bg-white p-5">
              <h3 className="text-sm font-bold text-[#173428]">
                Tỷ lệ sống cây Đẳng sâm theo 3 ô thí nghiệm (40 cây/ô)
              </h3>
              <p className="text-xs text-[#4A5D54]">
                Diện tích 150 m² • T10/2026: 102/120 cây sống (85,0%)
              </p>
              <div className="mt-4 h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dsSurvivalSeries} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5EAE4" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#4A5D54' }} />
                    <YAxis domain={[0, 42]} tick={{ fontSize: 11, fill: '#4A5D54' }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="Ô 1" fill="#1F6E43" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="Ô 2" fill="#3B8D60" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="Ô 3" fill="#77B390" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-lg border border-[#DDE4DC] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-[#173428]">
                    Diễn biến sinh trưởng TB — {dsMetricMeta[dsMetric].label}
                  </h3>
                  <p className="text-xs text-[#4A5D54]">
                    Tính trên các cây mẫu còn sống theo từng tháng (T4–T10/2026)
                  </p>
                </div>
                <select
                  aria-label="Chọn chỉ tiêu sinh trưởng Đẳng sâm"
                  value={dsMetric}
                  onChange={(e) =>
                    setDsMetric(e.target.value as 'stemLengthCm' | 'branchCount' | 'stemDiameterCm')
                  }
                  className="rounded border border-[#CFD8CE] bg-[#F8F9F6] px-2.5 py-1 text-xs font-medium text-[#173428]"
                >
                  <option value="stemLengthCm">Chiều dài thân (cm)</option>
                  <option value="branchCount">Số nhánh (nhánh)</option>
                  <option value="stemDiameterCm">Đường kính thân (cm)</option>
                </select>
              </div>
              <div className="mt-4 h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dsGrowthAvg} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5EAE4" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#4A5D54' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#4A5D54' }} />
                    <Tooltip
                      formatter={(val: number) => [`${val} ${dsMetricMeta[dsMetric].unit}`, 'Trung bình']}
                    />
                    <Line
                      type="monotone"
                      dataKey="avg"
                      name="Giá trị TB"
                      stroke="#1F6E43"
                      strokeWidth={2.5}
                      dot={{ r: 3.5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Raw 30-plant Matrix */}
          <div className="rounded-lg border border-[#DDE4DC] bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <div>
                <h3 className="text-sm font-bold text-[#173428]">
                  Số liệu đo đếm 30 cây mẫu Đẳng sâm — {dsMetricMeta[dsMetric].label}
                </h3>
                <p className="text-xs text-[#4A5D54]">
                  Trích xuất nguyên bản từ Bảng 3.3 (Ô 1–3, mỗi ô 10 cây mẫu cố định; ô trống là cây lụi/chết)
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
                        ? 'bg-[#173428] text-white'
                        : 'border border-[#DDE4DC] bg-white text-[#314A3E]'
                    }`}
                  >
                    {p === 'ALL' ? 'Cả 3 ô' : p}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => exportGrowthCsv('dang-sam', dsMetric, data.dangSam[dsMetric])}
                  className="inline-flex items-center gap-1 rounded border border-[#DDE4DC] bg-white px-3 py-1 text-xs font-semibold text-[#173428] hover:bg-[#EDF5F0]"
                >
                  <Download className="h-3.5 w-3.5 text-[#1F6E43]" />
                  <span>Xuất CSV</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-xs">
                <thead>
                  <tr className="border-y border-[#DDE4DC] bg-[#F8F9F6] text-[#314A3E]">
                    <th className="px-3 py-2 text-left font-semibold">Ô theo dõi</th>
                    <th className="px-3 py-2 text-center font-semibold">Cây số</th>
                    {MONTH_KEYS.map((m) => (
                      <th key={m} className="font-mono-sci px-3 py-2 text-right font-semibold">
                        {m}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBF0EA]">
                  {data.dangSam[dsMetric]
                    .filter((r) => dsPlotFilter === 'ALL' || r.plot === dsPlotFilter)
                    .map((row) => (
                      <tr key={`${row.plot}-${row.plantNo}`} className="hover:bg-[#F8F9F6]">
                        <td className="px-3 py-1.5 font-semibold text-[#173428]">{row.plot}</td>
                        <td className="font-mono-sci px-3 py-1.5 text-center text-[#4A5D54]">
                          #{row.plantNo}
                        </td>
                        {MONTH_KEYS.map((m) => {
                          const v = row.values[m];
                          return (
                            <td
                              key={m}
                              className={`font-mono-sci px-3 py-1.5 text-right ${
                                v === null ? 'text-[#B4C0B9]' : 'text-[#173428]'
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
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-lg border border-[#DDE4DC] bg-white p-5">
              <h3 className="text-sm font-bold text-[#173428]">
                Tỷ lệ sống Thất diệp nhất chi hoa theo 3 ô (40 cây/ô)
              </h3>
              <p className="text-xs text-[#4A5D54]">
                Diện tích 150 m² • T10/2026: 105/120 cây sống (87,5%)
              </p>
              <div className="mt-4 h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={tdSurvivalSeries} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5EAE4" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#4A5D54' }} />
                    <YAxis domain={[0, 42]} tick={{ fontSize: 11, fill: '#4A5D54' }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="Ô 1" fill="#173428" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="Ô 2" fill="#1F6E43" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="Ô 3" fill="#529972" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-lg border border-[#DDE4DC] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-[#173428]">
                    Diễn biến sinh trưởng TB — {tdMetricMeta[tdMetric].label}
                  </h3>
                  <p className="text-xs text-[#4A5D54]">
                    Tính trên các cây mẫu còn sống theo từng tháng (T4–T10/2026)
                  </p>
                </div>
                <select
                  aria-label="Chọn chỉ tiêu sinh trưởng Thất diệp nhất chi hoa"
                  value={tdMetric}
                  onChange={(e) =>
                    setTdMetric(e.target.value as 'plantHeightCm' | 'stemDiameterCm' | 'leafLengthCm')
                  }
                  className="rounded border border-[#CFD8CE] bg-[#F8F9F6] px-2.5 py-1 text-xs font-medium text-[#173428]"
                >
                  <option value="plantHeightCm">Chiều cao thân (cm)</option>
                  <option value="stemDiameterCm">Đường kính thân (cm)</option>
                  <option value="leafLengthCm">Chiều dài lá (cm)</option>
                </select>
              </div>
              <div className="mt-4 h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={tdGrowthAvg} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5EAE4" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#4A5D54' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#4A5D54' }} />
                    <Tooltip
                      formatter={(val: number) => [`${val} ${tdMetricMeta[tdMetric].unit}`, 'Trung bình']}
                    />
                    <Line
                      type="monotone"
                      dataKey="avg"
                      name="Giá trị TB"
                      stroke="#173428"
                      strokeWidth={2.5}
                      dot={{ r: 3.5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[#DDE4DC] bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <div>
                <h3 className="text-sm font-bold text-[#173428]">
                  Số liệu đo đếm 30 cây mẫu Thất diệp nhất chi hoa — {tdMetricMeta[tdMetric].label}
                </h3>
                <p className="text-xs text-[#4A5D54]">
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
                        ? 'bg-[#173428] text-white'
                        : 'border border-[#DDE4DC] bg-white text-[#314A3E]'
                    }`}
                  >
                    {p === 'ALL' ? 'Cả 3 ô' : p}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => exportGrowthCsv('that-diep', tdMetric, data.thatDiep[tdMetric])}
                  className="inline-flex items-center gap-1 rounded border border-[#DDE4DC] bg-white px-3 py-1 text-xs font-semibold text-[#173428] hover:bg-[#EDF5F0]"
                >
                  <Download className="h-3.5 w-3.5 text-[#1F6E43]" />
                  <span>Xuất CSV</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-xs">
                <thead>
                  <tr className="border-y border-[#DDE4DC] bg-[#F8F9F6] text-[#314A3E]">
                    <th className="px-3 py-2 text-left font-semibold">Ô theo dõi</th>
                    <th className="px-3 py-2 text-center font-semibold">Cây số</th>
                    {MONTH_KEYS.map((m) => (
                      <th key={m} className="font-mono-sci px-3 py-2 text-right font-semibold">
                        {m}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBF0EA]">
                  {data.thatDiep[tdMetric]
                    .filter((r) => tdPlotFilter === 'ALL' || r.plot === tdPlotFilter)
                    .map((row) => (
                      <tr key={`${row.plot}-${row.plantNo}`} className="hover:bg-[#F8F9F6]">
                        <td className="px-3 py-1.5 font-semibold text-[#173428]">{row.plot}</td>
                        <td className="font-mono-sci px-3 py-1.5 text-center text-[#4A5D54]">
                          #{row.plantNo}
                        </td>
                        {MONTH_KEYS.map((m) => {
                          const v = row.values[m];
                          return (
                            <td
                              key={m}
                              className={`font-mono-sci px-3 py-1.5 text-right ${
                                v === null ? 'text-[#B4C0B9]' : 'text-[#173428]'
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
        <div className="rounded-lg border border-[#DDE4DC] bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div>
              <h3 className="text-sm font-bold text-[#173428]">
                Sổ Nhật ký Công việc Thực địa — Quản lý nhà màng (04/2026 – 10/2026)
              </h3>
              <p className="text-xs text-[#4A5D54]">
                Hiển thị {filteredWorkLogs.length}/{data.workLogs.length} bản ghi nhật ký công việc
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#4A5D54]" />
                <input
                  type="search"
                  value={wlSearch}
                  onChange={(e) => setWlSearch(e.target.value)}
                  placeholder="Tìm công việc, ngày..."
                  className="rounded-md border border-[#CFD8CE] bg-[#F8F9F6] py-1.5 pr-3 pl-8 text-xs focus:border-[#1F6E43] focus:bg-white focus:outline-none"
                />
              </div>
              <select
                aria-label="Lọc theo tháng"
                value={wlMonth}
                onChange={(e) => setWlMonth(e.target.value)}
                className="rounded-md border border-[#CFD8CE] bg-white px-2.5 py-1.5 text-xs text-[#173428]"
              >
                <option value="ALL">Tất cả tháng</option>
                {['04', '05', '06', '07', '08', '09', '10'].map((m) => (
                  <option key={m} value={m}>
                    Tháng {m}/2026
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setShowWlForm((v) => !v)}
                className="inline-flex items-center gap-1 rounded-md bg-[#1F6E43] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#175534]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Thêm nhật ký</span>
              </button>
              <button
                type="button"
                onClick={exportWorkLogCsv}
                className="inline-flex items-center gap-1 rounded-md border border-[#DDE4DC] bg-white px-3 py-1.5 text-xs font-semibold text-[#173428] hover:bg-[#EDF5F0]"
              >
                <Download className="h-3.5 w-3.5 text-[#1F6E43]" />
                <span>Xuất CSV</span>
              </button>
            </div>
          </div>

          {showWlForm && (
            <form
              onSubmit={handleSubmitWorkLog}
              className="mb-5 rounded-md border border-[#1F6E43]/30 bg-[#F8F9F6] p-4"
            >
              <div className="mb-2.5 text-xs font-bold text-[#1F6E43]">
                Ghi nhận công việc thực địa mới
              </div>
              {wlError && (
                <div className="mb-2.5 rounded bg-[#FDF3EF] px-3 py-2 text-xs font-medium text-[#9A3F1E]">
                  {wlError}
                </div>
              )}
              <div className="grid gap-3 sm:grid-cols-12">
                <label className="text-xs sm:col-span-3">
                  <span className="font-semibold text-[#314A3E]">Ngày thực hiện (dd/mm/yyyy)</span>
                  <input
                    type="text"
                    value={wlDate}
                    onChange={(e) => setWlDate(e.target.value)}
                    className="font-mono-sci mt-1 w-full rounded border border-[#CFD8CE] bg-white px-2.5 py-1.5 text-xs"
                  />
                </label>
                <label className="text-xs sm:col-span-9">
                  <span className="font-semibold text-[#314A3E]">Nội dung công việc</span>
                  <input
                    type="text"
                    value={wlContent}
                    onChange={(e) => setWlContent(e.target.value)}
                    placeholder="Ví dụ: Kiểm tra hệ thống tưới nhỏ giọt, đo bổ sung sinh trưởng ô 1–3..."
                    className="mt-1 w-full rounded border border-[#CFD8CE] bg-white px-2.5 py-1.5 text-xs"
                  />
                </label>
              </div>
              <div className="mt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowWlForm(false)}
                  className="rounded border border-[#CFD8CE] bg-white px-3 py-1.5 text-xs font-medium text-[#4A5D54]"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="rounded bg-[#1F6E43] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#175534]"
                >
                  Lưu nhật ký
                </button>
              </div>
            </form>
          )}

          <div className="divide-y divide-[#EBF0EA] border-t border-[#DDE4DC]">
            {filteredWorkLogs.map((log) => (
              <div
                key={log.id}
                className={`flex flex-col gap-1.5 py-3 sm:flex-row sm:items-start sm:gap-5 ${
                  log.isCustom ? 'bg-[#EDF5F0]/50 px-2 rounded' : ''
                }`}
              >
                <div className="font-mono-sci shrink-0 text-xs font-semibold text-[#1F6E43] sm:w-28">
                  {log.date}
                  {log.isCustom && (
                    <span className="ml-1.5 rounded bg-[#1F6E43] px-1 py-0.5 text-[9px] text-white">
                      Mới
                    </span>
                  )}
                </div>
                <div className="text-xs leading-relaxed text-[#2C4036] sm:text-sm">{log.content}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
