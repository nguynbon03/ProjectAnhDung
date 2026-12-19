import { ArrowRight, BookOpen, ClipboardList, Droplets, MapPin, ShieldCheck, Thermometer } from 'lucide-react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PROJECT_METADATA, SPECIES_DATABASE } from '../data/speciesData';
import type { MicroclimateEntry, SurvivalPlot } from '../utils/greenhouseAnalytics';
import { computeMicroclimateSummary, computeMonthlySurvivalSeries } from '../utils/greenhouseAnalytics';

interface OverviewSectionProps {
  microclimate: MicroclimateEntry[];
  dangSamSurvival: SurvivalPlot[];
  thatDiepSurvival: SurvivalPlot[];
  onOpenSpecies: (speciesId: string) => void;
  onOpenGreenhouse: () => void;
}

export function OverviewSection({
  microclimate,
  dangSamSurvival,
  thatDiepSurvival,
  onOpenSpecies,
  onOpenGreenhouse,
}: OverviewSectionProps) {
  const summary = computeMicroclimateSummary(microclimate);
  const dsSeries = computeMonthlySurvivalSeries(dangSamSurvival);
  const tdSeries = computeMonthlySurvivalSeries(thatDiepSurvival);
  const dsFinalRate = dsSeries[dsSeries.length - 1]?.ratePct ?? 0;
  const tdFinalRate = tdSeries[tdSeries.length - 1]?.ratePct ?? 0;

  return (
    <div className="space-y-10">
      {/* Scientific Hero + Live Interactive Telemetry Artifact */}
      <section className="rounded-lg border border-[#DDE4DC] bg-white p-6 shadow-xs sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1F6E43]/25 bg-[#EDF5F0] px-3 py-1 text-xs font-semibold text-[#1F6E43]">
              <span>NHIỆM VỤ KH&amp;CN CẤP TỈNH • CAO BẰNG</span>
              <span className="text-[#8DA898]">|</span>
              <span className="font-mono-sci">2025–2026</span>
            </div>

            <h1 className="font-serif-sci text-2xl leading-tight font-semibold text-[#173428] sm:text-3xl">
              {PROJECT_METADATA.taskTitle}
            </h1>

            <p className="text-sm leading-relaxed text-[#4A5D54] sm:text-[15px]">
              Hệ thống tra cứu khoa học hợp nhất <strong className="text-[#173428]">Nội dung 4</strong>{' '}
              (Cơ sở dữ liệu nguồn gen 5 loài cây thuốc bản địa quý, hiếm theo chuẩn Dược điển Việt Nam V &amp; GACP-WHO)
              và <strong className="text-[#173428]">Nội dung 5</strong> (Sổ nhật ký số hóa quản lý tiểu khí hậu, tỷ lệ sống
              và sinh trưởng cây Đẳng sâm, Thất diệp nhất chi hoa trong nhà màng 300 m² giai đoạn 04/2026–10/2026).
            </p>

            <div className="grid gap-3 border-y border-[#E6ECE5] py-4 text-xs text-[#3A4F45] sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6E43]" />
                <div>
                  <div className="font-semibold text-[#173428]">Địa điểm triển khai</div>
                  <div>{PROJECT_METADATA.location}</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6E43]" />
                <div>
                  <div className="font-semibold text-[#173428]">Quy mô vườn bảo tồn</div>
                  <div>300 m² trong nhà màng • 750 m² ngoài nhà màng</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenSpecies('dang-sam')}
                className="inline-flex items-center gap-2 rounded-md bg-[#1F6E43] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#175534]"
              >
                <BookOpen className="h-4 w-4" />
                <span>Tra cứu CSDL 5 loài</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenGreenhouse}
                className="inline-flex items-center gap-2 rounded-md border border-[#173428]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#173428] transition-colors hover:bg-[#EDF5F0]"
              >
                <ClipboardList className="h-4 w-4 text-[#1F6E43]" />
                <span>Mở Nhật ký nhà màng số hóa</span>
              </button>
            </div>
          </div>

          {/* Interactive Microclimate Telemetry Artifact */}
          <div className="rounded-lg border border-[#DDE4DC] bg-[#F8F9F6] p-4 sm:p-5 lg:col-span-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-[#1F6E43]">
                  Biểu đồ tiểu khí hậu nhà màng (13–14h)
                </div>
                <div className="text-xs text-[#4A5D54]">
                  So sánh nhiệt độ Trong vs. Ngoài nhà màng • {summary.count} kỳ đo (T4–T10/2026)
                </div>
              </div>
              <span className="font-mono-sci rounded bg-[#1F6E43]/10 px-2 py-0.5 text-xs font-semibold text-[#1F6E43]">
                −{summary.avgTempDiff}°C TB
              </span>
            </div>

            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={microclimate} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#DDE4DC" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 10, fill: '#4A5D54' }}
                    tickFormatter={(v: string) => v.replace('/2026', '')}
                    interval={3}
                  />
                  <YAxis tick={{ fontSize: 10, fill: '#4A5D54' }} domain={[18, 42]} unit="°" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#DDE4DC',
                      fontSize: '12px',
                    }}
                    formatter={(value: number, name: string) => [`${value} °C`, name]}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Line
                    type="monotone"
                    dataKey="indoorTemp"
                    name="Trong nhà màng"
                    stroke="#1F6E43"
                    strokeWidth={2.2}
                    dot={{ r: 2.5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="outdoorTemp"
                    name="Ngoài nhà màng"
                    stroke="#C25934"
                    strokeWidth={2}
                    strokeDasharray="4 3"
                    dot={{ r: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Key KPI Strip */}
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#DDE4DC] pt-3">
              <div>
                <div className="flex items-center gap-1 text-[11px] text-[#4A5D54]">
                  <Thermometer className="h-3.5 w-3.5 text-[#1F6E43]" />
                  <span>Nhiệt TB trong</span>
                </div>
                <div className="font-mono-sci text-base font-semibold text-[#173428]">
                  {summary.avgIndoorTemp}°C
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1 text-[11px] text-[#4A5D54]">
                  <Droplets className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>Ẩm TB trong</span>
                </div>
                <div className="font-mono-sci text-base font-semibold text-[#173428]">
                  {summary.avgIndoorHumidity}%
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#4A5D54]">Tỷ lệ sống T10</div>
                <div className="font-mono-sci text-sm font-semibold text-[#1F6E43]">
                  {dsFinalRate}% / {tdFinalRate}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Species Quick Herbarium Index */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-[#1F6E43]">
              Mục 1 • Nội dung 4
            </div>
            <h2 className="font-serif-sci text-xl font-semibold text-[#173428]">
              Danh mục 5 loài cây thuốc bản địa quý, hiếm của tỉnh Cao Bằng
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenSpecies('dang-sam')}
            className="text-sm font-semibold text-[#1F6E43] hover:underline"
          >
            Xem toàn bộ cơ sở dữ liệu →
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SPECIES_DATABASE.map((sp) => {
            const thumb = sp.images[0]?.src ?? sp.qrPlaque;
            return (
              <button
                key={sp.id}
                type="button"
                onClick={() => onOpenSpecies(sp.id)}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#DDE4DC] bg-white text-left transition-[border-color,box-shadow] hover:border-[#1F6E43] hover:shadow-sm"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF2ED]">
                  <img
                    src={thumb}
                    alt={sp.commonName}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-300 motion-safe:group-hover:scale-103 motion-reduce:transition-none ${
                      sp.images.length > 0 ? 'object-cover' : 'object-contain bg-white p-2'
                    }`}
                  />
                  <span className="font-mono-sci absolute top-2 left-2 rounded bg-[#173428]/85 px-1.5 py-0.5 text-[10px] font-medium text-white">
                    {sp.code}
                  </span>
                  {sp.images.length > 0 && (
                    <span className="font-mono-sci absolute right-2 bottom-2 rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-medium text-[#173428]">
                      {sp.images.length} ảnh mẫu
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-3.5">
                  <div className="text-sm font-bold text-[#173428] group-hover:text-[#1F6E43]">
                    {sp.commonName}
                  </div>
                  <div className="font-serif-sci mt-0.5 text-xs italic text-[#4A5D54]">
                    {sp.scientificName}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    <span className="rounded bg-[#EDF5F0] px-1.5 py-0.5 text-[10px] font-medium text-[#1F6E43]">
                      {sp.familyLat}
                    </span>
                    <span className="rounded bg-[#F3F5F2] px-1.5 py-0.5 text-[10px] text-[#4A5D54]">
                      {sp.zone.startsWith('Trong') ? 'Nhà màng' : 'Vườn bảo tồn'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
