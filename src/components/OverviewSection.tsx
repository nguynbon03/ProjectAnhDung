import { ArrowRight, BookOpen, ClipboardList, MapPin, ShieldCheck } from 'lucide-react';
import {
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
import { PROJECT_METADATA, SPECIES_DATABASE } from '../data/speciesData';
import type { MicroclimateEntry, SurvivalPlot } from '../utils/greenhouseAnalytics';
import {
  computeMicroclimateSummary,
  computeMonthlySurvivalSeries,
  formatTempDelta,
} from '../utils/greenhouseAnalytics';

interface OverviewSectionProps {
  microclimate: MicroclimateEntry[];
  dangSamSurvival: SurvivalPlot[];
  thatDiepSurvival: SurvivalPlot[];
  workLogCount: number;
  onOpenSpecies: (speciesId: string) => void;
  onOpenGreenhouse: () => void;
}

export function OverviewSection({
  microclimate,
  dangSamSurvival,
  thatDiepSurvival,
  workLogCount,
  onOpenSpecies,
  onOpenGreenhouse,
}: OverviewSectionProps) {
  const summary = computeMicroclimateSummary(microclimate);
  const dsSeries = computeMonthlySurvivalSeries(dangSamSurvival);
  const tdSeries = computeMonthlySurvivalSeries(thatDiepSurvival);
  const dsFinalRate = dsSeries[dsSeries.length - 1]?.ratePct ?? 0;
  const tdFinalRate = tdSeries[tdSeries.length - 1]?.ratePct ?? 0;

  return (
    <div className="space-y-12">
      {/* Open Editorial Hero (Zero Box-in-Box) */}
      <section className="grid gap-10 border-b border-hairline pb-10 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald">
            <span>Nhiệm vụ KH&amp;CN cấp tỉnh Cao Bằng</span>
            <span className="text-hairline-strong">•</span>
            <span className="font-mono-sci text-muted">2025–2026</span>
          </div>

          <h1 className="font-serif-sci text-3xl leading-[1.22] font-semibold tracking-tight text-ink sm:text-[34px]">
            {PROJECT_METADATA.taskTitle}
          </h1>

          <p className="max-w-[65ch] text-[15px] leading-relaxed text-ink-body">
            Cổng tra cứu khoa học hợp nhất <strong className="font-semibold text-ink">Nội dung 4</strong>{' '}
            (Cơ sở dữ liệu nguồn gen 5 loài cây thuốc bản địa quý, hiếm theo chuẩn Dược điển Việt Nam V &amp; GACP-WHO)
            và <strong className="font-semibold text-ink">Nội dung 5</strong> (Sổ nhật ký ứng dụng công nghệ số quản lý
            nhà màng 300 m² giai đoạn 04/2026–10/2026).
          </p>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs text-muted">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-emerald" aria-hidden="true" />
              <span>Xã Lê Chung, huyện Hòa An, tỉnh Cao Bằng</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald" aria-hidden="true" />
              <span>300 m² trong nhà màng • 750 m² ngoài nhà màng</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenSpecies('dang-sam')}
              className="inline-flex items-center gap-2 rounded bg-emerald px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Tra cứu CSDL 5 loài</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenGreenhouse}
              className="inline-flex items-center gap-2 rounded border border-hairline-strong bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-paper-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
            >
              <ClipboardList className="h-4 w-4 text-emerald" aria-hidden="true" />
              <span>Mở Sổ nhật ký nhà màng</span>
            </button>
          </div>
        </div>

        {/* Live Telemetry Figure Panel */}
        <div className="rounded border border-hairline bg-surface p-5 lg:col-span-5">
          <div className="mb-3 flex items-baseline justify-between gap-2">
            <div>
              <div className="text-xs font-semibold text-emerald">
                Biến thiên nhiệt độ nhà màng (13–14h)
              </div>
              <div className="text-xs text-muted">
                Vùng xanh: ngưỡng tối ưu 20–28°C • {summary.count} kỳ đo
              </div>
            </div>
            <span className="font-mono-sci rounded bg-emerald-tint px-2 py-0.5 text-xs font-semibold text-emerald">
              {formatTempDelta(summary.avgOutdoorTemp, summary.avgIndoorTemp)} TB
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={microclimate} margin={{ top: 8, right: 10, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E3E1D8" />
                <ReferenceArea y1={20} y2={28} fill="#1B5E3A" fillOpacity={0.07} />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 10, fill: '#53665D' }}
                  tickFormatter={(v: string) => v.replace('/2026', '')}
                  interval={3}
                />
                <YAxis tick={{ fontSize: 10, fill: '#53665D' }} domain={[18, 42]} unit="°" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E3E1D8',
                    fontSize: '12px',
                  }}
                  formatter={(value: number, name: string) => [`${value} °C`, name]}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Line
                  type="monotone"
                  dataKey="indoorTemp"
                  name="Trong nhà màng"
                  stroke="#1B5E3A"
                  strokeWidth={2.2}
                  dot={{ r: 2.5 }}
                />
                <Line
                  type="monotone"
                  dataKey="outdoorTemp"
                  name="Ngoài nhà màng"
                  stroke="#B8502D"
                  strokeWidth={1.8}
                  strokeDasharray="4 3"
                  dot={{ r: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Unified Swiss Hairline Metric Strip (No Floating Boxes) */}
      <section aria-label="Chỉ số tổng hợp đề tài">
        <div className="grid grid-cols-2 divide-y divide-hairline border-y border-hairline bg-surface sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-4 sm:p-5">
            <div className="text-xs text-muted">Nguồn gen bảo tồn (ND 4)</div>
            <div className="font-mono-sci mt-1 text-2xl font-bold text-ink">5 loài</div>
            <div className="mt-0.5 text-xs text-emerald">3 loài Sách Đỏ / ưu tiên</div>
          </div>
          <div className="p-4 sm:p-5">
            <div className="text-xs text-muted">Chênh nhiệt nhà màng</div>
            <div className="font-mono-sci mt-1 text-2xl font-bold text-emerald">
              {formatTempDelta(summary.avgOutdoorTemp, summary.avgIndoorTemp)}
            </div>
            <div className="mt-0.5 text-xs text-muted">
              Trong {summary.avgIndoorTemp}°C vs. Ngoài {summary.avgOutdoorTemp}°C
            </div>
          </div>
          <div className="p-4 sm:p-5">
            <div className="text-xs text-muted">Tỷ lệ sống cuối kỳ (T10)</div>
            <div className="font-mono-sci mt-1 text-2xl font-bold text-ink">
              {dsFinalRate}% / {tdFinalRate}%
            </div>
            <div className="mt-0.5 text-xs text-muted">Đẳng sâm / Thất diệp</div>
          </div>
          <div className="p-4 sm:p-5">
            <div className="text-xs text-muted">Nhật ký số hóa (ND 5)</div>
            <div className="font-mono-sci mt-1 text-2xl font-bold text-ink">{workLogCount} mốc</div>
            <div className="mt-0.5 text-xs text-muted">
              {summary.adjustedCount}/{summary.count} kỳ điều chỉnh tiểu khí hậu
            </div>
          </div>
        </div>
      </section>

      {/* 5-Species Herbarium Folio Cards */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-emerald">Mục 1 • Nội dung 4</div>
            <h2 className="font-serif-sci mt-0.5 text-2xl font-semibold text-ink">
              Danh mục 5 loài cây thuốc bản địa quý, hiếm
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenSpecies('dang-sam')}
            className="text-sm font-semibold text-emerald hover:underline"
          >
            Mở toàn bộ cơ sở dữ liệu →
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {SPECIES_DATABASE.map((sp) => {
            const thumb = sp.images[0]?.src ?? sp.qrPlaque;
            return (
              <button
                key={sp.id}
                type="button"
                onClick={() => onOpenSpecies(sp.id)}
                className="group flex flex-col overflow-hidden rounded border border-hairline bg-surface text-left transition-[border-color,box-shadow] hover:border-emerald hover:shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-paper-subtle">
                  <img
                    src={thumb}
                    alt={sp.commonName}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-300 motion-safe:group-hover:scale-103 motion-reduce:transition-none ${
                      sp.images.length > 0 ? 'object-cover' : 'bg-surface object-contain p-2'
                    }`}
                  />
                  <span className="font-mono-sci absolute top-2 left-2 rounded bg-ink/85 px-1.5 py-0.5 text-[10px] font-medium text-white">
                    {sp.code}
                  </span>
                  {sp.images.length > 0 && (
                    <span className="font-mono-sci absolute right-2 bottom-2 rounded bg-surface/95 px-1.5 py-0.5 text-[10px] font-medium text-ink">
                      {sp.images.length} ảnh mẫu
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="text-sm font-bold text-ink group-hover:text-emerald">
                    {sp.commonName}
                  </div>
                  <div className="font-serif-sci mt-0.5 text-xs italic text-muted">
                    {sp.scientificName}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded bg-emerald-tint px-1.5 py-0.5 text-[10px] font-medium text-emerald">
                      {sp.familyLat}
                    </span>
                    <span className="rounded bg-paper-subtle px-1.5 py-0.5 text-[10px] text-muted">
                      {sp.zone.startsWith('Trong') ? 'Nhà màng' : 'Ngoài nhà màng'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Scientific Comparison Matrix */}
      <section className="space-y-4">
        <div>
          <div className="text-xs font-semibold text-emerald">Bảng đối chiếu nhanh</div>
          <h2 className="font-serif-sci mt-0.5 text-xl font-semibold text-ink">
            Tổng hợp đặc tính sinh thái &amp; khu vực bảo tồn 5 loài
          </h2>
        </div>

        <div className="overflow-x-auto rounded border border-hairline bg-surface">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-hairline bg-paper text-muted">
                <th className="px-4 py-3 font-semibold">Mã &amp; Tên loài</th>
                <th className="px-4 py-3 font-semibold">Tên khoa học</th>
                <th className="px-4 py-3 font-semibold">Họ thực vật</th>
                <th className="px-4 py-3 font-semibold">Khu bảo tồn</th>
                <th className="px-4 py-3 font-semibold">Độ cao</th>
                <th className="px-4 py-3 font-semibold">Bộ phận dùng</th>
                <th className="px-4 py-3 text-right font-semibold">Tra cứu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {SPECIES_DATABASE.map((sp) => (
                <tr key={sp.id} className="hover:bg-paper/70">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-ink">{sp.commonName}</div>
                    <div className="font-mono-sci text-[10px] text-muted">{sp.code}</div>
                  </td>
                  <td className="font-serif-sci px-4 py-3 italic text-ink-body">{sp.scientificName}</td>
                  <td className="px-4 py-3 text-ink-body">
                    {sp.familyVi} ({sp.familyLat})
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded px-2 py-0.5 text-[11px] font-medium ${
                        sp.zone.startsWith('Trong')
                          ? 'bg-emerald-tint text-emerald'
                          : 'bg-paper-subtle text-muted'
                      }`}
                    >
                      {sp.zone}
                    </span>
                  </td>
                  <td className="font-mono-sci px-4 py-3 text-ink-body">{sp.altitudeRange}</td>
                  <td className="px-4 py-3 text-ink-body">{sp.partUsed}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onOpenSpecies(sp.id)}
                      className="font-semibold text-emerald hover:underline"
                    >
                      Chi tiết →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
