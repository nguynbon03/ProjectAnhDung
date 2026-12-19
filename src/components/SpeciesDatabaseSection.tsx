import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  FlaskConical,
  Image as ImageIcon,
  Layers,
  MapPin,
  Printer,
  QrCode,
  Search,
  Sprout,
  X,
  ZoomIn,
} from 'lucide-react';
import { SPECIES_DATABASE, type SpeciesRecord } from '../data/speciesData';

interface SpeciesDatabaseSectionProps {
  selectedSpeciesId: string;
  onSelectSpecies: (id: string) => void;
}

type DetailTab = 'part1' | 'part2' | 'part3';

export function SpeciesDatabaseSection({
  selectedSpeciesId,
  onSelectSpecies,
}: SpeciesDatabaseSectionProps) {
  const [query, setQuery] = useState('');
  const [zoneFilter, setZoneFilter] = useState<'ALL' | 'GREENHOUSE' | 'OUTDOOR' | 'REDBOOK'>('ALL');
  const [detailTab, setDetailTab] = useState<DetailTab>('part1');
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const filteredSpecies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SPECIES_DATABASE.filter((sp) => {
      if (zoneFilter === 'GREENHOUSE' && !sp.zone.startsWith('Trong')) return false;
      if (zoneFilter === 'OUTDOOR' && !sp.zone.startsWith('Ngoài')) return false;
      if (zoneFilter === 'REDBOOK' && !sp.redBookListed) return false;
      if (!q) return true;
      return (
        sp.commonName.toLowerCase().includes(q) ||
        sp.scientificName.toLowerCase().includes(q) ||
        sp.otherNames.toLowerCase().includes(q) ||
        sp.familyLat.toLowerCase().includes(q) ||
        sp.familyVi.toLowerCase().includes(q) ||
        sp.part1.uses.some((u) => u.toLowerCase().includes(q))
      );
    });
  }, [query, zoneFilter]);

  const activeSpecies: SpeciesRecord =
    SPECIES_DATABASE.find((s) => s.id === selectedSpeciesId) ?? SPECIES_DATABASE[0];

  return (
    <div className="space-y-6">
      {/* Search & Filter Bar */}
      <div className="no-print rounded-lg border border-[#DDE4DC] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-xs font-semibold text-[#1F6E43]">
              Mục 1 • Nội dung 4 — Cơ sở dữ liệu nguồn gen
            </div>
            <h2 className="font-serif-sci mt-0.5 text-xl font-semibold text-[#173428]">
              Tra cứu khoa học 5 loài cây thuốc bản địa quý, hiếm của Cao Bằng
            </h2>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#4A5D54]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm tên Việt, tên Latin, họ, công dụng..."
                className="w-full rounded-md border border-[#CFD8CE] bg-[#F8F9F6] py-2 pr-3 pl-9 text-sm text-[#173428] placeholder:text-[#6B7F74] focus:border-[#1F6E43] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43]/40 sm:w-72"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'ALL', label: 'Tất cả (5)' },
                  { id: 'GREENHOUSE', label: 'Nhà màng (2)' },
                  { id: 'OUTDOOR', label: 'Ngoài nhà màng (3)' },
                  { id: 'REDBOOK', label: 'Sách Đỏ / Quý hiếm' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setZoneFilter(f.id)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    zoneFilter === f.id
                      ? 'bg-[#173428] text-white'
                      : 'border border-[#DDE4DC] bg-white text-[#314A3E] hover:bg-[#EDF5F0]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Master-Detail Layout */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Sidebar: Species List */}
        <aside className="no-print space-y-2.5 lg:col-span-3">
          {filteredSpecies.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#CFD8CE] bg-white p-5 text-center text-sm text-[#4A5D54]">
              Không tìm thấy loài phù hợp với từ khóa “{query}”.
            </div>
          ) : (
            filteredSpecies.map((sp) => {
              const isSelected = sp.id === activeSpecies.id;
              return (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => {
                    onSelectSpecies(sp.id);
                    setDetailTab('part1');
                  }}
                  className={`w-full rounded-lg border p-3.5 text-left transition-colors ${
                    isSelected
                      ? 'border-[#1F6E43] bg-[#EDF5F0]/70 shadow-xs'
                      : 'border-[#DDE4DC] bg-white hover:border-[#9EB8A9]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-sci text-[11px] font-semibold text-[#1F6E43]">
                      {sp.code}
                    </span>
                    <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#4A5D54] border border-[#DDE4DC]">
                      {sp.familyLat}
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-bold text-[#173428]">{sp.commonName}</div>
                  <div className="font-serif-sci text-xs italic text-[#4A5D54]">
                    {sp.scientificName}
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-[#4A5D54]">
                    <span>{sp.zone.startsWith('Trong') ? 'Nhà màng 150 m²' : 'Vườn bảo tồn'}</span>
                    <span className="font-mono-sci">
                      {sp.images.length > 0 ? `${sp.images.length} ảnh` : 'Biển QR'}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </aside>

        {/* Right Monograph Content */}
        <article className="space-y-6 lg:col-span-9">
          {/* Specimen Header Card */}
          <div className="rounded-lg border border-[#DDE4DC] bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6ECE5] pb-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-sci rounded bg-[#173428] px-2 py-0.5 text-xs font-semibold text-white">
                    {activeSpecies.code}
                  </span>
                  <span className="rounded bg-[#EDF5F0] px-2 py-0.5 text-xs font-semibold text-[#1F6E43]">
                    {activeSpecies.zone}
                  </span>
                  {activeSpecies.redBookListed && (
                    <span className="rounded border border-[#C25934]/30 bg-[#FDF3EF] px-2 py-0.5 text-xs font-medium text-[#9A3F1E]">
                      Ưu tiên bảo tồn
                    </span>
                  )}
                </div>
                <h1 className="font-serif-sci text-2xl font-bold text-[#173428] sm:text-3xl">
                  {activeSpecies.commonName}
                </h1>
                <p className="font-serif-sci text-base italic text-[#314A3E]">
                  {activeSpecies.scientificName}
                </p>
                <p className="text-xs text-[#4A5D54]">
                  <strong>Họ:</strong> {activeSpecies.familyVi} ({activeSpecies.familyLat}) •{' '}
                  <strong>Tình trạng:</strong> {activeSpecies.conservationStatus}
                </p>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-1.5 rounded-md border border-[#DDE4DC] bg-[#F8F9F6] px-3 py-2 text-xs font-semibold text-[#173428] hover:bg-[#EDF5F0]"
              >
                <Printer className="h-3.5 w-3.5 text-[#1F6E43]" />
                <span>In phiếu mẫu loài</span>
              </button>
            </div>

            {/* Key Quick Metadata Strip */}
            <div className="mt-4 grid gap-3 text-xs sm:grid-cols-3">
              <div className="rounded-md bg-[#F8F9F6] p-3">
                <div className="text-[#4A5D54]">Bộ phận dùng</div>
                <div className="mt-0.5 font-semibold text-[#173428]">{activeSpecies.partUsed}</div>
              </div>
              <div className="rounded-md bg-[#F8F9F6] p-3">
                <div className="text-[#4A5D54]">Độ cao phân bố tự nhiên</div>
                <div className="font-mono-sci mt-0.5 font-semibold text-[#173428]">
                  {activeSpecies.altitudeRange}
                </div>
              </div>
              <div className="rounded-md bg-[#F8F9F6] p-3">
                <div className="text-[#4A5D54]">Tài liệu nguồn (Word)</div>
                <div className="mt-0.5 truncate font-semibold text-[#173428]" title={activeSpecies.sourceDoc}>
                  {activeSpecies.sourceDoc}
                </div>
              </div>
            </div>

            {/* Photo Gallery from Word Documents + Official QR Plaque */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold text-[#1F6E43]">
                  <ImageIcon className="h-4 w-4" />
                  <span>
                    Ảnh tư liệu thực vật trích xuất từ hồ sơ Word ({activeSpecies.images.length} ảnh) &amp; Biển QR định danh
                  </span>
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {activeSpecies.images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setLightbox({ src: img.src, caption: img.caption })}
                    className="group relative overflow-hidden rounded-md border border-[#DDE4DC] bg-[#EEF2ED] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43]"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={img.src}
                        alt={img.caption}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105 motion-reduce:transition-none"
                      />
                    </div>
                    <div className="bg-white p-2.5 text-[11px] leading-snug text-[#314A3E]">
                      <div className="line-clamp-2 font-medium">{img.caption}</div>
                      <div className="mt-1 flex items-center justify-between text-[10px] text-[#6B7F74]">
                        <span>Ảnh {i + 1}</span>
                        <span className="inline-flex items-center gap-0.5 text-[#1F6E43]">
                          <ZoomIn className="h-3 w-3" /> Phóng to
                        </span>
                      </div>
                    </div>
                  </button>
                ))}

                {/* Official NACENTECH QR Plaque */}
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: activeSpecies.qrPlaque,
                      caption: `Biển mã QR chính thức — ${activeSpecies.commonName} (${activeSpecies.scientificName})`,
                    })
                  }
                  className="group relative overflow-hidden rounded-md border border-[#1F6E43]/30 bg-white text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43]"
                >
                  <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#F8F9F6] p-2">
                    <img
                      src={activeSpecies.qrPlaque}
                      alt={`Biển QR ${activeSpecies.commonName}`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="border-t border-[#E6ECE5] bg-white p-2.5 text-[11px] leading-snug text-[#314A3E]">
                    <div className="flex items-center gap-1 font-semibold text-[#1F6E43]">
                      <QrCode className="h-3.5 w-3.5" />
                      <span>Biển mã QR chính thức (NACENTECH)</span>
                    </div>
                    <div className="mt-0.5 text-[10px] text-[#6B7F74]">
                      {activeSpecies.images.length === 0
                        ? 'Ảnh mẫu thực địa đang được cập nhật bổ sung từ vườn bảo tồn'
                        : 'Nhấn để phóng to mã QR tra cứu'}
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* 3-Part Scientific Monograph Tabs */}
          <div className="rounded-lg border border-[#DDE4DC] bg-white">
            <div
              role="tablist"
              aria-label="Các phần cơ sở dữ liệu loài"
              className="no-print flex flex-wrap border-b border-[#DDE4DC] bg-[#F8F9F6] px-2 pt-2"
            >
              {(
                [
                  { id: 'part1', label: 'Phần 1. Thông tin chung & Sinh thái', icon: BookOpen },
                  { id: 'part2', label: 'Phần 2. Nhân giống & Trồng trọt GACP-WHO', icon: Sprout },
                  { id: 'part3', label: 'Phần 3. Đặc điểm Dược liệu (DĐVN V)', icon: FlaskConical },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = detailTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDetailTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-t-md px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'border border-b-0 border-[#DDE4DC] bg-white text-[#1F6E43]'
                        : 'text-[#4A5D54] hover:text-[#173428]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-5 sm:p-6">
              {detailTab === 'part1' && (
                <div className="space-y-6">
                  {/* 1.1 & 1.2 Nomenclature + Taxonomy */}
                  <div className="grid gap-6 md:grid-cols-12">
                    <div className="space-y-3 md:col-span-7">
                      <h3 className="text-sm font-bold text-[#173428]">1.1. Tên gọi &amp; Định danh</h3>
                      <dl className="space-y-2 text-sm">
                        <div>
                          <dt className="text-xs font-semibold text-[#4A5D54]">Tên khoa học</dt>
                          <dd className="font-serif-sci italic text-[#173428]">{activeSpecies.scientificName}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-[#4A5D54]">Tên đồng nghĩa</dt>
                          <dd className="font-serif-sci italic text-[#314A3E]">{activeSpecies.synonyms}</dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-[#4A5D54]">Tên địa phương / Tên khác</dt>
                          <dd className="text-[#314A3E]">{activeSpecies.otherNames}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="rounded-md border border-[#DDE4DC] bg-[#F8F9F6] p-4 md:col-span-5">
                      <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-[#1F6E43]">
                        <Layers className="h-3.5 w-3.5" />
                        <span>1.2. Vị trí phân loại thực vật</span>
                      </h3>
                      <table className="w-full text-xs">
                        <tbody className="divide-y divide-[#E5EAE4]">
                          {[
                            ['Giới', activeSpecies.taxonomy.kingdom],
                            ['Ngành', activeSpecies.taxonomy.phylum],
                            ['Lớp', activeSpecies.taxonomy.className],
                            ['Bộ', activeSpecies.taxonomy.order],
                            ['Họ', activeSpecies.taxonomy.family],
                            ['Chi', activeSpecies.taxonomy.genus],
                            ['Loài', activeSpecies.taxonomy.species],
                          ].map(([k, v]) => (
                            <tr key={k}>
                              <td className="py-1.5 pr-2 font-semibold text-[#4A5D54]">{k}</td>
                              <td className="py-1.5 text-right text-[#173428]">{v}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* 1.3 Morphology */}
                  <div className="space-y-2.5 border-t border-[#E6ECE5] pt-5">
                    <h3 className="text-sm font-bold text-[#173428]">1.3. Đặc điểm hình thái</h3>
                    <div className="space-y-2 text-sm leading-relaxed text-[#2C4036]">
                      {activeSpecies.part1.morphology.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                    {activeSpecies.part1.botanicalNotes.length > 0 && (
                      <div className="mt-3 rounded-md border border-[#1F6E43]/25 bg-[#EDF5F0]/60 p-3.5 text-xs leading-relaxed text-[#243B30]">
                        <div className="mb-1 font-semibold text-[#1F6E43]">Thông tin thực vật &amp; bảo tồn bổ sung</div>
                        <ul className="list-disc space-y-1 pl-4">
                          {activeSpecies.part1.botanicalNotes.map((n, idx) => (
                            <li key={idx}>{n}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* 1.4 Distribution & Ecology */}
                  <div className="space-y-3 border-t border-[#E6ECE5] pt-5">
                    <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#173428]">
                      <MapPin className="h-4 w-4 text-[#1F6E43]" />
                      <span>1.4. Phân bố, đặc điểm sinh học và sinh thái</span>
                    </h3>
                    <div className="grid gap-3 md:grid-cols-3">
                      <div className="rounded-md border border-[#DDE4DC] bg-[#F8F9F6] p-3.5 text-xs leading-relaxed">
                        <div className="mb-1 font-bold text-[#1F6E43]">Tại tỉnh Cao Bằng</div>
                        <p className="text-[#2C4036]">{activeSpecies.part1.distributionCaoBang}</p>
                      </div>
                      <div className="rounded-md border border-[#DDE4DC] bg-[#F8F9F6] p-3.5 text-xs leading-relaxed">
                        <div className="mb-1 font-bold text-[#173428]">Tại Việt Nam</div>
                        <p className="text-[#2C4036]">{activeSpecies.part1.distributionVietnam}</p>
                      </div>
                      <div className="rounded-md border border-[#DDE4DC] bg-[#F8F9F6] p-3.5 text-xs leading-relaxed">
                        <div className="mb-1 font-bold text-[#173428]">Trên thế giới</div>
                        <p className="text-[#2C4036]">{activeSpecies.part1.distributionWorld}</p>
                      </div>
                    </div>
                    <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#2C4036]">
                      {activeSpecies.part1.ecology.map((e, idx) => (
                        <li key={idx}>{e}</li>
                      ))}
                    </ul>
                  </div>

                  {/* 1.5 Parts used, chemistry, uses */}
                  <div className="space-y-3 border-t border-[#E6ECE5] pt-5">
                    <h3 className="text-sm font-bold text-[#173428]">
                      1.5. Bộ phận dùng, thành phần hóa học &amp; công dụng
                    </h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-md border border-[#DDE4DC] p-4 text-sm">
                        <div className="text-xs font-bold text-[#1F6E43]">Bộ phận dùng</div>
                        <p className="mt-1 text-[#2C4036]">{activeSpecies.part1.partUsedDetail}</p>
                        <div className="mt-3 text-xs font-bold text-[#1F6E43]">Thành phần hóa học</div>
                        <p className="mt-1 text-xs leading-relaxed text-[#2C4036]">
                          {activeSpecies.part1.chemicalComposition}
                        </p>
                      </div>
                      <div className="rounded-md border border-[#DDE4DC] p-4 text-sm">
                        <div className="text-xs font-bold text-[#1F6E43]">Công dụng chính</div>
                        <ul className="mt-1.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#2C4036]">
                          {activeSpecies.part1.uses.map((u, idx) => (
                            <li key={idx}>{u}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    {activeSpecies.part1.remedies.length > 0 && (
                      <div className="rounded-md bg-[#F8F9F6] p-4">
                        <div className="text-xs font-bold text-[#173428]">
                          Một số bài thuốc &amp; ứng dụng y học cổ truyền
                        </div>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#2C4036]">
                          {activeSpecies.part1.remedies.map((r, idx) => (
                            <li key={idx}>{r}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {detailTab === 'part2' && (
                <div className="space-y-6 text-sm leading-relaxed text-[#2C4036]">
                  <div>
                    <h3 className="text-sm font-bold text-[#173428]">2.1. Kỹ thuật nhân giống</h3>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5">
                      {activeSpecies.part2.propagation.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                    <div className="mt-3 rounded-md border border-[#1F6E43]/25 bg-[#EDF5F0]/60 p-3 text-xs">
                      <strong className="text-[#1F6E43]">Tiêu chuẩn cây con xuất vườn:</strong>{' '}
                      {activeSpecies.part2.seedlingStandard}
                    </div>
                  </div>

                  <div className="grid gap-4 border-t border-[#E6ECE5] pt-5 md:grid-cols-3">
                    <div className="rounded-md border border-[#DDE4DC] bg-[#F8F9F6] p-3.5 text-xs">
                      <div className="font-bold text-[#1F6E43]">Thời vụ trồng</div>
                      <p className="mt-1">{activeSpecies.part2.plantingSeason}</p>
                    </div>
                    <div className="rounded-md border border-[#DDE4DC] bg-[#F8F9F6] p-3.5 text-xs">
                      <div className="font-bold text-[#1F6E43]">Đất trồng &amp; Khoảng cách</div>
                      <p className="mt-1">{activeSpecies.part2.soilAndSpacing}</p>
                    </div>
                    <div className="rounded-md border border-[#DDE4DC] bg-[#F8F9F6] p-3.5 text-xs">
                      <div className="font-bold text-[#1F6E43]">Phân bón (GACP-WHO)</div>
                      <p className="mt-1">{activeSpecies.part2.fertilization}</p>
                    </div>
                  </div>

                  <div className="border-t border-[#E6ECE5] pt-5">
                    <h3 className="text-sm font-bold text-[#173428]">
                      2.2. Kỹ thuật trồng, chăm sóc &amp; quản lý dịch hại tổng hợp (IPM)
                    </h3>
                    <div className="mt-3 grid gap-5 md:grid-cols-2">
                      <div>
                        <div className="mb-1.5 text-xs font-bold text-[#1F6E43]">Chăm sóc &amp; Canh tác</div>
                        <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed">
                          {activeSpecies.part2.cultivationAndCare.map((c, idx) => (
                            <li key={idx}>{c}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="mb-1.5 text-xs font-bold text-[#9A3F1E]">Phòng trừ sâu bệnh (IPM)</div>
                        <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed">
                          {activeSpecies.part2.pestManagement.map((p, idx) => (
                            <li key={idx}>{p}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[#E6ECE5] pt-5">
                    <h3 className="text-sm font-bold text-[#173428]">
                      2.3. Thu hoạch, sơ chế, đóng gói &amp; bảo quản
                    </h3>
                    <div className="mt-3 grid gap-5 md:grid-cols-2">
                      <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed">
                        {activeSpecies.part2.harvestAndProcessing.map((h, idx) => (
                          <li key={idx}>{h}</li>
                        ))}
                      </ul>
                      <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed">
                        {activeSpecies.part2.storageAndLabeling.map((s, idx) => (
                          <li key={idx}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {detailTab === 'part3' && (
                <div className="space-y-6 text-sm leading-relaxed text-[#2C4036]">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-[#EDF5F0] px-4 py-2.5 text-xs">
                    <span className="font-bold text-[#173428]">Tiêu chuẩn tham chiếu</span>
                    <span className="font-mono-sci font-semibold text-[#1F6E43]">
                      {activeSpecies.part3.standardRef}
                    </span>
                  </div>

                  {/* Quality Threshold Table */}
                  <div>
                    <h3 className="mb-2.5 text-xs font-bold text-[#173428]">
                      Chỉ tiêu kiểm nghiệm &amp; định lượng dược liệu
                    </h3>
                    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {activeSpecies.part3.qualityMetrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-md border border-[#DDE4DC] bg-[#F8F9F6] p-3"
                        >
                          <div className="text-[11px] text-[#4A5D54]">{m.label}</div>
                          <div className="font-mono-sci mt-0.5 text-sm font-bold text-[#173428]">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 border-t border-[#E6ECE5] pt-5 md:grid-cols-2">
                    <div>
                      <div className="text-xs font-bold text-[#1F6E43]">Mô tả đại thể</div>
                      <p className="mt-1 text-xs leading-relaxed">{activeSpecies.part3.macroscopic}</p>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#1F6E43]">Vi phẫu</div>
                      <p className="mt-1 text-xs leading-relaxed">{activeSpecies.part3.microscopic}</p>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#1F6E43]">Đặc điểm bột</div>
                      <p className="mt-1 text-xs leading-relaxed">{activeSpecies.part3.powder}</p>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#1F6E43]">Định tính / Định lượng</div>
                      <p className="mt-1 text-xs leading-relaxed">{activeSpecies.part3.identification}</p>
                    </div>
                  </div>

                  <div className="grid gap-4 border-t border-[#E6ECE5] pt-5 md:grid-cols-2">
                    <div className="space-y-2 rounded-md border border-[#DDE4DC] bg-[#F8F9F6] p-4 text-xs">
                      <div>
                        <strong className="text-[#173428]">Chế biến:</strong> {activeSpecies.part3.processing}
                      </div>
                      <div>
                        <strong className="text-[#173428]">Bào chế:</strong> {activeSpecies.part3.preparation}
                      </div>
                      <div>
                        <strong className="text-[#173428]">Bảo quản:</strong> {activeSpecies.part3.storage}
                      </div>
                    </div>
                    <div className="space-y-2 rounded-md border border-[#DDE4DC] bg-[#F8F9F6] p-4 text-xs">
                      <div>
                        <strong className="text-[#173428]">Tính vị, quy kinh:</strong>{' '}
                        {activeSpecies.part3.propertiesMeridians}
                      </div>
                      <div>
                        <strong className="text-[#173428]">Công năng, chủ trị:</strong>{' '}
                        {activeSpecies.part3.indications}
                      </div>
                      <div>
                        <strong className="text-[#173428]">Cách dùng, liều lượng:</strong>{' '}
                        {activeSpecies.part3.dosage}
                      </div>
                      {activeSpecies.part3.contraindications && (
                        <div className="text-[#9A3F1E]">
                          <strong>Kiêng kỵ:</strong> {activeSpecies.part3.contraindications}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F221A]/85 p-4"
        >
          <button
            type="button"
            aria-label="Đóng cửa sổ xem ảnh"
            onClick={() => setLightbox(null)}
            className="fixed inset-0 h-full w-full cursor-default"
          />
          <div className="relative z-10 max-w-4xl rounded-lg bg-white p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between gap-4">
              <div className="text-sm font-semibold text-[#173428]">{lightbox.caption}</div>
              <button
                type="button"
                aria-label="Đóng ảnh"
                onClick={() => setLightbox(null)}
                className="rounded-md p-1 text-[#4A5D54] hover:bg-[#EDF5F0] hover:text-[#173428]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={lightbox.src}
              alt={lightbox.caption}
              className="max-h-[78vh] w-full rounded object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
