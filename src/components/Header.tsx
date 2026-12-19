import { useState } from 'react';
import { BookOpen, ClipboardList, LayoutGrid, Menu, QrCode, X } from 'lucide-react';
import { PROJECT_METADATA } from '../data/speciesData';

export type ActiveTab = 'overview' | 'species' | 'greenhouse' | 'qr';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string; mobileLabel: string; icon: typeof LayoutGrid }[] = [
  { id: 'overview', label: 'Tổng quan', mobileLabel: 'Tổng quan', icon: LayoutGrid },
  { id: 'species', label: 'Mục 1: CSDL 5 loài', mobileLabel: 'CSDL 5 loài', icon: BookOpen },
  { id: 'greenhouse', label: 'Mục 2: Nhật ký nhà màng', mobileLabel: 'Nhật ký số', icon: ClipboardList },
  { id: 'qr', label: 'Biển mã QR', mobileLabel: 'Mã QR', icon: QrCode },
];

export function Header({ activeTab, onSelectTab }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: ActiveTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-hairline bg-surface">
        {/* Institutional Strip */}
        <div className="border-b border-ink/10 bg-ink text-paper">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] font-medium sm:px-6">
            <span className="truncate">{PROJECT_METADATA.centerName}</span>
            <span className="font-mono-sci hidden shrink-0 text-paper/75 sm:inline">
              {PROJECT_METADATA.instituteName}
            </span>
          </div>
        </div>

        {/* Main Single-Line Editorial Navigation */}
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => handleNavClick('overview')}
            className="flex min-w-0 items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-emerald/25 bg-emerald-tint text-emerald">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path d="M12 21V9" strokeLinecap="round" />
                <path d="M12 13C7.5 13 4.5 9.8 4.5 5.5C8.8 5.5 12 8.5 12 13Z" strokeLinejoin="round" />
                <path d="M12 10C16 10 19.5 7.2 19.5 3.5C15.5 3.5 12 6.2 12 10Z" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="truncate font-serif-sci text-base font-bold tracking-tight text-ink">
                Dược Liệu Cao Bằng
              </div>
              <div className="truncate text-[11px] text-muted">
                Vườn bảo tồn nguồn gen • Xã Lê Chung, Hòa An
              </div>
            </div>
          </button>

          {/* Desktop Single-Line Nav */}
          <nav aria-label="Điều hướng chính" className="hidden h-full items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative inline-flex h-full shrink-0 items-center gap-2 whitespace-nowrap px-3.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald ${
                    isActive ? 'text-emerald' : 'text-muted hover:text-ink'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-0 left-3 h-0.5 rounded-t bg-emerald"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Tablet/Mobile Hamburger */}
          <button
            type="button"
            aria-label="Mở trình đơn điều hướng"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded border border-hairline bg-surface p-2 text-ink hover:bg-paper-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Tablet/Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Điều hướng di động"
            className="border-t border-hairline bg-surface px-4 py-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-2.5 rounded px-3 py-2.5 text-left text-sm font-medium ${
                      isActive
                        ? 'bg-emerald-tint text-emerald'
                        : 'text-ink hover:bg-paper-subtle'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Mobile Sticky Bottom Quick-Nav (1-Thumb Greenhouse Access) */}
      <nav
        aria-label="Điều hướng nhanh di động"
        className="no-print fixed right-0 bottom-0 left-0 z-40 grid grid-cols-4 border-t border-hairline bg-surface/95 md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => handleNavClick(item.id)}
              className={`flex flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium transition-colors ${
                isActive ? 'text-emerald' : 'text-muted'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.mobileLabel}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
