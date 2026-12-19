import { useEffect, useState } from 'react';
import { ExternalLink, FileText, ZoomIn, X } from 'lucide-react';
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
    <div className="space-y-6">
      <div className="rounded-lg border border-[#DDE4DC] bg-white p-5 sm:p-6">
        <div className="text-xs font-semibold text-[#1F6E43]">
          Biển định danh thực địa &amp; Hồ sơ nguồn
        </div>
        <h2 className="font-serif-sci mt-1 text-xl font-semibold text-[#173428]">
          Biển mã QR 5 loài cây thuốc bản địa — NACENTECH Cao Bằng
        </h2>
        <p className="mt-1.5 text-sm text-[#4A5D54]">
          Bộ biển tên thực vật kèm mã QR gắn tại Khu Nông nghiệp ứng dụng công nghệ cao xã Lê Chung, huyện Hòa An,
          tỉnh Cao Bằng. Nhấn vào từng biển để phóng to hoặc mở thẳng hồ sơ cơ sở dữ liệu loài tương ứng.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SPECIES_DATABASE.map((sp) => (
          <div
            key={sp.id}
            className="flex flex-col overflow-hidden rounded-lg border border-[#DDE4DC] bg-white"
          >
            <button
              type="button"
              onClick={() => setZoomed({ src: sp.qrPlaque, title: `${sp.commonName} (${sp.scientificName})` })}
              className="group relative bg-[#F8F9F6] p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43]"
            >
              <img
                src={sp.qrPlaque}
                alt={`Biển mã QR ${sp.commonName}`}
                className="w-full rounded border border-[#E5EAE4] object-contain"
              />
              <span className="absolute right-5 bottom-5 inline-flex items-center gap-1 rounded bg-[#173428]/85 px-2 py-1 text-[11px] font-medium text-white opacity-90 group-hover:opacity-100">
                <ZoomIn className="h-3.5 w-3.5" />
                Phóng to
              </span>
            </button>

            <div className="flex flex-1 flex-col justify-between gap-3 border-t border-[#E6ECE5] p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-sci text-xs font-semibold text-[#1F6E43]">{sp.code}</span>
                  <span className="text-xs text-[#4A5D54]">{sp.familyLat}</span>
                </div>
                <div className="mt-1 text-base font-bold text-[#173428]">{sp.commonName}</div>
                <div className="font-serif-sci text-xs italic text-[#4A5D54]">{sp.scientificName}</div>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-[#4A5D54]">
                  <FileText className="h-3.5 w-3.5 shrink-0 text-[#1F6E43]" />
                  <span className="truncate">{sp.sourceDoc}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenSpecies(sp.id)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#1F6E43] px-3 py-2 text-xs font-semibold text-[#1F6E43] transition-colors hover:bg-[#1F6E43] hover:text-white"
              >
                <span>Mở hồ sơ CSDL loài này</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F221A]/80 p-4"
        >
          <button
            type="button"
            aria-label="Đóng cửa sổ phóng to"
            onClick={() => setZoomed(null)}
            className="fixed inset-0 h-full w-full cursor-default"
          />
          <div className="relative z-10 max-w-3xl rounded-lg bg-white p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between gap-4">
              <div className="text-sm font-semibold text-[#173428]">{zoomed.title}</div>
              <button
                type="button"
                aria-label="Đóng"
                onClick={() => setZoomed(null)}
                className="rounded-md p-1 text-[#4A5D54] hover:bg-[#EDF5F0] hover:text-[#173428]"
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
