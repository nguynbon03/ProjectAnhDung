import { useEffect, useState } from 'react';
import { ExternalLink, FileText, X, ZoomIn } from 'lucide-react';
import { SPECIES_DATABASE } from '../data/speciesData';

interface QrPlaquesSectionProps {
  onOpenSpecies: (speciesId: string) => void;
}

export function QrPlaquesSection({ onOpenSpecies }: QrPlaquesSectionProps) {
  const [zoomed, setZoomed] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomed]);

  return (
    <div className="space-y-8">
      <div className="border-b border-hairline pb-5">
        <div className="text-xs font-semibold text-emerald">Biển định danh thực địa &amp; Hồ sơ nguồn</div>
        <h2 className="font-serif-sci mt-1 text-2xl font-semibold text-ink">
          Biển mã QR 5 loài cây thuốc bản địa — NACENTECH Cao Bằng
        </h2>
        <p className="mt-1.5 max-w-[70ch] text-sm leading-relaxed text-muted">
          Bộ biển tên thực vật kèm mã QR gắn tại Khu Nông nghiệp ứng dụng công nghệ cao xã Lê Chung, huyện Hòa An,
          tỉnh Cao Bằng. Nhấn vào từng biển để phóng to hoặc mở thẳng hồ sơ cơ sở dữ liệu loài tương ứng.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SPECIES_DATABASE.map((sp) => (
          <div
            key={sp.id}
            className="flex flex-col overflow-hidden rounded border border-hairline bg-surface"
          >
            <button
              type="button"
              onClick={() => setZoomed({ src: sp.qrPlaque, title: `${sp.commonName} (${sp.scientificName})` })}
              className="group relative bg-paper p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
            >
              <img
                src={sp.qrPlaque}
                alt={`Biển mã QR ${sp.commonName}`}
                className="w-full rounded border border-hairline object-contain"
              />
              <span className="absolute right-5 bottom-5 inline-flex items-center gap-1 rounded bg-ink/85 px-2 py-1 text-[11px] font-medium text-white opacity-90 group-hover:opacity-100">
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                Phóng to
              </span>
            </button>

            <div className="flex flex-1 flex-col justify-between gap-3 border-t border-hairline p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-sci text-xs font-semibold text-emerald">{sp.code}</span>
                  <span className="text-xs text-muted">{sp.familyLat}</span>
                </div>
                <div className="mt-1 text-base font-bold text-ink">{sp.commonName}</div>
                <div className="font-serif-sci text-xs italic text-muted">{sp.scientificName}</div>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                  <FileText className="h-3.5 w-3.5 shrink-0 text-emerald" aria-hidden="true" />
                  <span className="truncate">{sp.sourceDoc}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenSpecies(sp.id)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded border border-emerald px-3 py-2 text-xs font-semibold text-emerald transition-colors hover:bg-emerald hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
              >
                <span>Mở hồ sơ CSDL loài này</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4"
        >
          <button
            type="button"
            aria-label="Đóng cửa sổ phóng to"
            onClick={() => setZoomed(null)}
            className="fixed inset-0 h-full w-full cursor-default"
          />
          <div className="relative z-10 max-w-3xl rounded bg-surface p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between gap-4">
              <div className="text-sm font-semibold text-ink">{zoomed.title}</div>
              <button
                type="button"
                aria-label="Đóng"
                onClick={() => setZoomed(null)}
                className="rounded p-1 text-muted hover:bg-paper-subtle hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img src={zoomed.src} alt={zoomed.title} className="max-h-[75vh] w-full object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}
