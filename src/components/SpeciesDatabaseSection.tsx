import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Image as ImageIcon,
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

interface LightboxItem {
  src: string;
  caption: string;
}

export function SpeciesDatabaseSection({
  selectedSpeciesId,
  onSelectSpecies,
}: SpeciesDatabaseSectionProps) {
  const [query, setQuery] = useState('');
  const [zoneFilter, setZoneFilter] = useState<'ALL' | 'GREENHOUSE' | 'OUTDOOR' | 'REDBOOK'>('ALL');
  const [detailTab, setDetailTab] = useState<DetailTab>('part1');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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

  const galleryItems: LightboxItem[] = useMemo(
    () => [
      ...activeSpecies.images.map((img) => ({ src: img.src, caption: img.caption })),
      {
        src: activeSpecies.qrPlaque,
        caption: `Biển mã QR chính thức — ${activeSpecies.commonName} (${activeSpecies.scientificName})`,
      },
    ],
    [activeSpecies]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % galleryItems.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, galleryItems.length]);

  const currentLightbox = lightboxIndex !== null ? galleryItems[lightboxIndex] : null;

  return (
    <div className="space-y-8">
      {/* Open Editorial Header & Search */}
      <div className="no-print border-b border-hairline pb-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="text-xs font-semibold text-emerald">
              Mục 1 • Nội dung 4 — Cơ sở dữ liệu nguồn gen
            </div>
            <h2 className="font-serif-sci mt-1 text-2xl font-semibold text-ink">
              Tra cứu khoa học 5 loài cây thuốc bản địa quý, hiếm của Cao Bằng
            </h2>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
              />
              <input
                type="search"
                aria-label="Tìm kiếm loài dược liệu"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm tên Việt, tên Latin, họ, công dụng..."
                className="w-full rounded border border-hairline-strong bg-surface py-2 pr-3 pl-9 text-sm text-ink placeholder:text-muted focus:border-emerald focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald/35 sm:w-72"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'ALL', label: 'Tất cả (5)' },
                  { id: 'GREENHOUSE', label: 'Nhà màng (2)' },
                  { id: 'OUTDOOR', label: 'Ngoài nhà màng (3)' },
                  { id: 'REDBOOK', label: 'Sách Đỏ' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setZoneFilter(f.id)}
                  className={`rounded px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    zoneFilter === f.id
                      ? 'bg-ink text-white'
                      : 'border border-hairline bg-surface text-ink-body hover:bg-paper-subtle'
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
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Mobile/Tablet Quick Horizontal Species Selector (1-Tap Switching) */}
        <div className="no-print -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden">
          {filteredSpecies.map((sp) => {
            const isSelected = sp.id === activeSpecies.id;
            return (
              <button
                key={sp.id}
                type="button"
                onClick={() => {
                  onSelectSpecies(sp.id);
                  setDetailTab('part1');
                  setLightboxIndex(null);
                }}
                className={`shrink-0 rounded border px-3 py-2 text-left text-xs font-semibold whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'border-emerald bg-emerald text-white'
                    : 'border-hairline bg-surface text-ink'
                }`}
              >
                {sp.commonName}
              </button>
            );
          })}
        </div>

        {/* Desktop Left Sidebar: Grouped Species Index */}
        <aside className="no-print hidden space-y-2 lg:col-span-3 lg:block">
          {filteredSpecies.length === 0 ? (
            <div className="rounded border border-dashed border-hairline-strong bg-surface p-5 text-center text-sm text-muted">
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
                    setLightboxIndex(null);
                  }}
                  className={`w-full rounded border p-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald ${
                    isSelected
                      ? 'border-emerald bg-emerald-tint/80'
                      : 'border-hairline bg-surface hover:border-hairline-strong'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-sci text-[11px] font-semibold text-emerald">
                      {sp.code}
                    </span>
                    <span className="rounded border border-hairline bg-surface px-1.5 py-0.5 text-[10px] font-medium text-muted">
                      {sp.familyLat}
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-bold text-ink">{sp.commonName}</div>
                  <div className="font-serif-sci text-xs italic text-muted">
                    {sp.scientificName}
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-muted">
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
        <article className="space-y-8 lg:col-span-9">
          {/* Specimen Editorial Masthead */}
          <div className="rounded border border-hairline bg-surface p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-sci rounded bg-ink px-2 py-0.5 text-xs font-semibold text-white">
                    {activeSpecies.code}
                  </span>
                  <span className="rounded bg-emerald-tint px-2 py-0.5 text-xs font-semibold text-emerald">
                    {activeSpecies.zone}
                  </span>
                  {activeSpecies.redBookListed && (
                    <span className="rounded border border-terracotta/30 bg-terracotta-tint px-2 py-0.5 text-xs font-medium text-terracotta">
                      Ưu tiên bảo tồn
                    </span>
                  )}
                </div>
                <h1 className="font-serif-sci text-2xl font-bold text-ink sm:text-3xl">
                  {activeSpecies.commonName}
                </h1>
                <p className="font-serif-sci text-base italic text-ink-body">
                  {activeSpecies.scientificName}
                </p>
                <p className="text-xs text-muted">
                  <strong>Họ:</strong> {activeSpecies.familyVi} ({activeSpecies.familyLat}) •{' '}
                  <strong>Tình trạng:</strong> {activeSpecies.conservationStatus}
                </p>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-1.5 rounded border border-hairline-strong bg-paper px-3 py-2 text-xs font-semibold text-ink hover:bg-paper-subtle"
              >
                <Printer className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                <span>In phiếu mẫu loài</span>
              </button>
            </div>

            {/* Horizontal Taxonomy Breadcrumb */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs text-muted">
              {[
                activeSpecies.taxonomy.kingdom,
                activeSpecies.taxonomy.phylum,
                activeSpecies.taxonomy.className,
                activeSpecies.taxonomy.order,
                activeSpecies.taxonomy.family,
                activeSpecies.taxonomy.genus,
              ].map((rank, idx, arr) => (
                <span key={rank} className="inline-flex items-center gap-1.5">
                  <span className={idx === arr.length - 1 ? 'font-semibold text-ink' : ''}>
                    {rank}
                  </span>
                  {idx < arr.length - 1 && <span aria-hidden="true">→</span>}
                </span>
              ))}
            </div>

            {/* Unified Hairline Metadata Strip */}
            <div className="mt-5 grid divide-y divide-hairline border-y border-hairline text-xs sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-3 sm:pr-4">
                <div className="text-muted">Bộ phận dùng</div>
                <div className="mt-0.5 font-semibold text-ink">{activeSpecies.partUsed}</div>
              </div>
              <div className="py-3 sm:px-4">
                <div className="text-muted">Độ cao phân bố tự nhiên</div>
                <div className="font-mono-sci mt-0.5 font-semibold text-ink">
                  {activeSpecies.altitudeRange}
                </div>
              </div>
              <div className="py-3 sm:pl-4">
                <div className="text-muted">Tài liệu nguồn (Word)</div>
                <div className="mt-0.5 truncate font-semibold text-ink" title={activeSpecies.sourceDoc}>
                  {activeSpecies.sourceDoc}
                </div>
              </div>
            </div>

            {/* Word Photo Gallery + NACENTECH QR Plaque */}
            <div className="mt-6 space-y-3">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold text-emerald">
                <ImageIcon className="h-4 w-4" aria-hidden="true" />
                <span>
                  Ảnh tư liệu thực vật từ hồ sơ Word ({activeSpecies.images.length} ảnh) &amp; Biển mã QR định danh
                </span>
              </h3>

              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {activeSpecies.images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setLightboxIndex(i)}
                    className="group relative overflow-hidden rounded border border-hairline bg-paper-subtle text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={img.src}
                        alt={img.caption}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105 motion-reduce:transition-none"
                      />
                    </div>
                    <div className="bg-surface p-2.5 text-[11px] leading-snug text-ink-body">
                      <div className="line-clamp-2 font-medium">{img.caption}</div>
                      <div className="mt-1 flex items-center justify-between text-[10px] text-muted">
                        <span>Ảnh {i + 1}</span>
                        <span className="inline-flex items-center gap-0.5 text-emerald">
                          <ZoomIn className="h-3 w-3" aria-hidden="true" /> Phóng to
                        </span>
                      </div>
                    </div>
                  </button>
                ))}

                {/* Official NACENTECH QR Plaque */}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(activeSpecies.images.length)}
                  className="group relative overflow-hidden rounded border border-emerald/30 bg-surface text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
                >
                  <div className="flex aspect-[4/3] w-full items-center justify-center bg-paper p-2">
                    <img
                      src={activeSpecies.qrPlaque}
                      alt={`Biển QR ${activeSpecies.commonName}`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="border-t border-hairline bg-surface p-2.5 text-[11px] leading-snug text-ink-body">
                    <div className="flex items-center gap-1 font-semibold text-emerald">
                      <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Biển mã QR chính thức (NACENTECH)</span>
                    </div>
                    <div className="mt-0.5 text-[10px] text-muted">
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
          <div className="rounded border border-hairline bg-surface">
            <div
              role="tablist"
              aria-label="Các phần cơ sở dữ liệu loài"
              className="no-print flex flex-wrap border-b border-hairline bg-paper px-3 pt-2"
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
                    className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'border-emerald text-emerald'
                        : 'border-transparent text-muted hover:text-ink'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-6">
              {detailTab === 'part1' && (
                <div className="space-y-7">
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-ink">1.1. Tên gọi &amp; Định danh</h3>
                    <dl className="grid gap-3 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-semibold text-muted">Tên khoa học</dt>
                        <dd className="font-serif-sci mt-0.5 italic text-ink">
                          {activeSpecies.scientificName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-muted">Tên đồng nghĩa</dt>
                        <dd className="font-serif-sci mt-0.5 italic text-ink-body">
                          {activeSpecies.synonyms}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-semibold text-muted">Tên địa phương / Tên khác</dt>
                        <dd className="mt-0.5 text-ink-body">{activeSpecies.otherNames}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="space-y-3 border-t border-hairline pt-6">
                    <h3 className="text-sm font-bold text-ink">1.2. Đặc điểm hình thái</h3>
                    <div className="max-w-[70ch] space-y-2.5 text-sm leading-7 text-ink-body">
                      {activeSpecies.part1.morphology.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                    {activeSpecies.part1.botanicalNotes.length > 0 && (
                      <div className="mt-3 rounded border border-emerald/25 bg-emerald-tint/60 p-4 text-xs leading-relaxed text-ink-body">
                        <div className="mb-1.5 font-semibold text-emerald">
                          Thông tin thực vật &amp; bảo tồn bổ sung
                        </div>
                        <ul className="list-disc space-y-1.5 pl-4">
                          {activeSpecies.part1.botanicalNotes.map((n, idx) => (
                            <li key={idx}>{n}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3 border-t border-hairline pt-6">
                    <h3 className="flex items-center gap-1.5 text-sm font-bold text-ink">
                      <MapPin className="h-4 w-4 text-emerald" aria-hidden="true" />
                      <span>1.3. Phân bố, đặc điểm sinh học và sinh thái</span>
                    </h3>
                    <div className="grid gap-3 md:grid-cols-3">
                      <div className="rounded border border-hairline bg-paper p-3.5 text-xs leading-relaxed">
                        <div className="mb-1 font-bold text-emerald">Tại tỉnh Cao Bằng</div>
                        <p className="text-ink-body">{activeSpecies.part1.distributionCaoBang}</p>
                      </div>
                      <div className="rounded border border-hairline bg-paper p-3.5 text-xs leading-relaxed">
                        <div className="mb-1 font-bold text-ink">Tại Việt Nam</div>
                        <p className="text-ink-body">{activeSpecies.part1.distributionVietnam}</p>
                      </div>
                      <div className="rounded border border-hairline bg-paper p-3.5 text-xs leading-relaxed">
                        <div className="mb-1 font-bold text-ink">Trên thế giới</div>
                        <p className="text-ink-body">{activeSpecies.part1.distributionWorld}</p>
                      </div>
                    </div>
                    <ul className="max-w-[70ch] list-disc space-y-1.5 pl-5 text-sm leading-7 text-ink-body">
                      {activeSpecies.part1.ecology.map((e, idx) => (
                        <li key={idx}>{e}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3 border-t border-hairline pt-6">
                    <h3 className="text-sm font-bold text-ink">
                      1.4. Bộ phận dùng, thành phần hóa học &amp; công dụng
                    </h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded border border-hairline p-4 text-sm">
                        <div className="text-xs font-bold text-emerald">Bộ phận dùng</div>
                        <p className="mt-1 text-ink-body">{activeSpecies.part1.partUsedDetail}</p>
                        <div className="mt-3 text-xs font-bold text-emerald">Thành phần hóa học</div>
                        <p className="mt-1 text-xs leading-relaxed text-ink-body">
                          {activeSpecies.part1.chemicalComposition}
                        </p>
                      </div>
                      <div className="rounded border border-hairline p-4 text-sm">
                        <div className="text-xs font-bold text-emerald">Công dụng chính</div>
                        <ul className="mt-1.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-ink-body">
                          {activeSpecies.part1.uses.map((u, idx) => (
                            <li key={idx}>{u}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    {activeSpecies.part1.remedies.length > 0 && (
                      <div className="rounded bg-paper p-4">
                        <div className="text-xs font-bold text-ink">
                          Một số bài thuốc &amp; ứng dụng y học cổ truyền
                        </div>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-ink-body">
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
                <div className="space-y-6 text-sm leading-7 text-ink-body">
                  <div>
                    <h3 className="text-sm font-bold text-ink">2.1. Kỹ thuật nhân giống</h3>
                    <ul className="mt-2 max-w-[70ch] list-disc space-y-1.5 pl-5">
                      {activeSpecies.part2.propagation.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                    <div className="mt-3 rounded border border-emerald/25 bg-emerald-tint/60 p-3.5 text-xs">
                      <strong className="text-emerald">Tiêu chuẩn cây con xuất vườn:</strong>{' '}
                      {activeSpecies.part2.seedlingStandard}
                    </div>
                  </div>

                  <div className="grid gap-4 border-t border-hairline pt-6 md:grid-cols-3">
                    <div className="rounded border border-hairline bg-paper p-3.5 text-xs leading-relaxed">
                      <div className="font-bold text-emerald">Thời vụ trồng</div>
                      <p className="mt-1">{activeSpecies.part2.plantingSeason}</p>
                    </div>
                    <div className="rounded border border-hairline bg-paper p-3.5 text-xs leading-relaxed">
                      <div className="font-bold text-emerald">Đất trồng &amp; Khoảng cách</div>
                      <p className="mt-1">{activeSpecies.part2.soilAndSpacing}</p>
                    </div>
                    <div className="rounded border border-hairline bg-paper p-3.5 text-xs leading-relaxed">
                      <div className="font-bold text-emerald">Phân bón (GACP-WHO)</div>
                      <p className="mt-1">{activeSpecies.part2.fertilization}</p>
                    </div>
                  </div>

                  <div className="border-t border-hairline pt-6">
                    <h3 className="text-sm font-bold text-ink">
                      2.2. Kỹ thuật trồng, chăm sóc &amp; quản lý dịch hại tổng hợp (IPM)
                    </h3>
                    <div className="mt-3 grid gap-6 md:grid-cols-2">
                      <div>
                        <div className="mb-1.5 text-xs font-bold text-emerald">Chăm sóc &amp; Canh tác</div>
                        <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed">
                          {activeSpecies.part2.cultivationAndCare.map((c, idx) => (
                            <li key={idx}>{c}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="mb-1.5 text-xs font-bold text-terracotta">Phòng trừ sâu bệnh (IPM)</div>
                        <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed">
                          {activeSpecies.part2.pestManagement.map((p, idx) => (
                            <li key={idx}>{p}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-hairline pt-6">
                    <h3 className="text-sm font-bold text-ink">
                      2.3. Thu hoạch, sơ chế, đóng gói &amp; bảo quản
                    </h3>
                    <div className="mt-3 grid gap-6 md:grid-cols-2">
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
                <div className="space-y-6 text-sm leading-7 text-ink-body">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded bg-emerald-tint px-4 py-2.5 text-xs">
                    <span className="font-bold text-ink">Tiêu chuẩn tham chiếu</span>
                    <span className="font-mono-sci font-semibold text-emerald">
                      {activeSpecies.part3.standardRef}
                    </span>
                  </div>

                  <div>
                    <h3 className="mb-2.5 text-xs font-bold text-ink">
                      Chỉ tiêu kiểm nghiệm &amp; định lượng dược liệu
                    </h3>
                    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {activeSpecies.part3.qualityMetrics.map((m) => (
                        <div key={m.label} className="rounded border border-hairline bg-paper p-3">
                          <div className="text-[11px] text-muted">{m.label}</div>
                          <div className="font-mono-sci mt-0.5 text-sm font-bold text-ink">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-5 border-t border-hairline pt-6 md:grid-cols-2">
                    <div>
                      <div className="text-xs font-bold text-emerald">Mô tả đại thể</div>
                      <p className="mt-1 text-xs leading-relaxed">{activeSpecies.part3.macroscopic}</p>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-emerald">Vi phẫu</div>
                      <p className="mt-1 text-xs leading-relaxed">{activeSpecies.part3.microscopic}</p>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-emerald">Đặc điểm bột</div>
                      <p className="mt-1 text-xs leading-relaxed">{activeSpecies.part3.powder}</p>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-emerald">Định tính / Định lượng</div>
                      <p className="mt-1 text-xs leading-relaxed">{activeSpecies.part3.identification}</p>
                    </div>
                  </div>

                  <div className="grid gap-4 border-t border-hairline pt-6 md:grid-cols-2">
                    <div className="space-y-2 rounded border border-hairline bg-paper p-4 text-xs leading-relaxed">
                      <div>
                        <strong className="text-ink">Chế biến:</strong> {activeSpecies.part3.processing}
                      </div>
                      <div>
                        <strong className="text-ink">Bào chế:</strong> {activeSpecies.part3.preparation}
                      </div>
                      <div>
                        <strong className="text-ink">Bảo quản:</strong> {activeSpecies.part3.storage}
                      </div>
                    </div>
                    <div className="space-y-2 rounded border border-hairline bg-paper p-4 text-xs leading-relaxed">
                      <div>
                        <strong className="text-ink">Tính vị, quy kinh:</strong>{' '}
                        {activeSpecies.part3.propertiesMeridians}
                      </div>
                      <div>
                        <strong className="text-ink">Công năng, chủ trị:</strong>{' '}
                        {activeSpecies.part3.indications}
                      </div>
                      <div>
                        <strong className="text-ink">Cách dùng, liều lượng:</strong>{' '}
                        {activeSpecies.part3.dosage}
                      </div>
                      {activeSpecies.part3.contraindications && (
                        <div className="text-terracotta">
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

      {/* Multi-photo Keyboard-Accessible Lightbox */}
      {currentLightbox && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentLightbox.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4"
        >
          <button
            type="button"
            aria-label="Đóng cửa sổ xem ảnh"
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 h-full w-full cursor-default"
          />
          <div className="relative z-10 w-full max-w-4xl rounded bg-surface p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between gap-4">
              <div className="text-sm font-semibold text-ink">
                {currentLightbox.caption}{' '}
                <span className="font-mono-sci text-xs font-normal text-muted">
                  ({lightboxIndex + 1}/{galleryItems.length})
                </span>
              </div>
              <button
                type="button"
                aria-label="Đóng ảnh"
                onClick={() => setLightboxIndex(null)}
                className="rounded p-1 text-muted hover:bg-paper-subtle hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex items-center justify-center bg-paper">
              {galleryItems.length > 1 && (
                <button
                  type="button"
                  aria-label="Ảnh trước"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + galleryItems.length) % galleryItems.length)
                  }
                  className="absolute left-2 rounded-full bg-surface/90 p-2 text-ink shadow hover:bg-surface"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}
              <img
                src={currentLightbox.src}
                alt={currentLightbox.caption}
                className="max-h-[75vh] w-full rounded object-contain"
              />
              {galleryItems.length > 1 && (
                <button
                  type="button"
                  aria-label="Ảnh tiếp theo"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % galleryItems.length)}
                  className="absolute right-2 rounded-full bg-surface/90 p-2 text-ink shadow hover:bg-surface"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
