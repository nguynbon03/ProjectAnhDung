import { useState } from 'react';
import { BookOpen, ClipboardList, LayoutGrid, Menu, QrCode, X } from 'lucide-react';
import { PROJECT_METADATA } from '../data/speciesData';

export type ActiveTab = 'overview' | 'species' | 'greenhouse' | 'qr';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string; shortLabel: string; icon: typeof LayoutGrid }[] = [
  { id: 'overview', label: 'Tổng quan đề tài', shortLabel: 'Tổng quan', icon: LayoutGrid },
  { id: 'species', label: 'CSDL 5 loài (ND 4)', shortLabel: 'CSDL 5 loài', icon: BookOpen },
  { id: 'greenhouse', label: 'Nhật ký nhà màng (ND 5)', shortLabel: 'Nhật ký số', icon: ClipboardList },
  { id: 'qr', label: 'Biển mã QR & Nguồn', shortLabel: 'Mã QR', icon: QrCode },
];

export function Header({ activeTab, onSelectTab }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: ActiveTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDE4DC] bg-[#FFFFFF]/95 backdrop-blur-sm">
      {/* Top Institutional Strip */}
      <div className="bg-[#173428] text-[#E9F1EC]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] font-medium tracking-wide sm:px-6">
          <span>{PROJECT_METADATA.centerName}</span>
          <span className="font-mono-sci text-[#B6D4C2]">{PROJECT_METADATA.instituteName}</span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => handleNavClick('overview')}
          className="flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E43]"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#1F6E43]/25 bg-[#EDF5F0] text-[#1F6E43]">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 21V9" strokeLinecap="round" />
              <path d="M12 13C7.5 13 4.5 9.8 4.5 5.5C8.8 5.5 12 8.5 12 13Z" strokeLinejoin="round" />
              <path d="M12 10C16 10 19.5 7.2 19.5 3.5C15.5 3.5 12 6.2 12 10Z" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-[#173428] sm:text-base">
              CSDL Nguồn Gen Dược Liệu Cao Bằng
            </div>
            <div className="text-xs text-[#4A5D54]">
              Xã Lê Chung, huyện Hòa An • Vườn bảo tồn &amp; Nhật ký nhà màng số hóa
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#1F6E43] text-white'
                    : 'text-[#314A3E] hover:bg-[#EDF5F0] hover:text-[#173428]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Mở trình đơn điều hướng"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-[#DDE4DC] bg-white p-2 text-[#173428] hover:bg-[#EDF5F0] lg:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Điều hướng di động"
          className="border-t border-[#DDE4DC] bg-white px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2.5 rounded-md px-3 py-2.5 text-left text-sm font-medium ${
                    isActive
                      ? 'bg-[#1F6E43] text-white'
                      : 'text-[#173428] hover:bg-[#EDF5F0]'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
