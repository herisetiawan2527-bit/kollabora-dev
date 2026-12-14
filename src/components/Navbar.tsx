import { useEffect, useState } from 'react';
import { ArrowRight, Menu, MessageCircle, X } from 'lucide-react';
import { WHATSAPP_URL } from '../data/kollaboraData';
import CompanyLogo from './CompanyLogo';

const NAV_ITEMS = [
  { label: 'Keunggulan', href: '#pendekatan' },
  { label: 'Tampilan', href: '#tampilan' },
  { label: 'Modul', href: '#solusi' },
  { label: 'Tahapan', href: '#tahapan' },
  { label: 'Kerja Sama', href: '#paket' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-[#0A1628] via-[#0F2140] to-[#0A1628] text-[#F1F5F9] text-xs py-2.5 px-4 text-center border-b border-white/10">
        <span className="font-display font-bold text-[#A3E635] mr-1.5">
          PT Kollabora Karya Nusantara ·
        </span>
        Sistem Klinik RME Multi-Poli &amp; <em className="italic">Accounting</em> Terintegrasi (ISAK 35 &amp; PSAK) dalam satu platform.
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#A3E635] font-semibold underline underline-offset-4 ml-1.5 hover:text-[#BEF264] transition-colors whitespace-nowrap"
        >
          Contact Us →
        </a>
      </div>

      {/* Sticky 3-Zone Header */}
      <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-xl border-b border-[#E2E8F0]">
        <div className="max-w-[1180px] mx-auto px-6 h-[74px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark + Official Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded-lg"
          >
            <CompanyLogo className="h-11 w-auto" />
            <span className="font-display font-extrabold text-[1.16rem] text-[#0A1628] tracking-tight">
              Kollabora <span className="text-[#2563EB]">Dev</span>
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav aria-label="Navigasi Utama" className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[0.875rem] font-semibold text-[#334155] hover:text-[#2563EB] hover:underline underline-offset-4 decoration-2 decoration-[#A3E635] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white font-display font-bold text-[0.875rem] px-5 py-2.5 rounded-xl shadow-[0_6px_18px_-4px_rgba(37,99,235,0.45)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              Contact Us
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka Navigasi"
              aria-expanded={drawerOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#E2E8F0] text-[#0A1628] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi"
          className="fixed inset-0 z-50 bg-[#0A1628] text-white p-6 flex flex-col justify-between lg:hidden"
        >
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="bg-white rounded-lg p-1 inline-flex items-center justify-center shrink-0">
                  <CompanyLogo className="h-8 w-auto" />
                </span>
                <span className="font-display font-extrabold text-xl text-white">
                  Kollabora <span className="text-[#A3E635]">Dev</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tutup Navigasi"
                className="w-11 h-11 flex items-center justify-center rounded-xl border border-white/15 text-white cursor-pointer hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ul className="mt-8 divide-y divide-white/10">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className="block py-4 font-display text-[1.1rem] font-bold text-[#F1F5F9] hover:text-[#A3E635]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setDrawerOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#A3E635] to-[#84CC16] hover:from-[#BEF264] hover:to-[#A3E635] text-[#0A1628] font-display font-extrabold text-base px-6 py-3.5 rounded-xl transition-all"
          >
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </>
  );
}
