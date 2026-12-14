import { useState } from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { FINANCE_MENU_GROUPS, MODULE_TABS, WHATSAPP_URL } from '../data/kollaboraData';
import FormattedText from './FormattedText';

export default function ModulesTabsSection() {
  const [activeTabId, setActiveTabId] = useState<string>(MODULE_TABS[0].id);
  const activeTab = MODULE_TABS.find((t) => t.id === activeTabId) ?? MODULE_TABS[0];

  return (
    <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]" id="solusi">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="max-w-[740px] mb-10">
          <span className="inline-block text-xs font-bold tracking-wide text-[#2563EB] mb-2.5">
            Arsitektur Modul &amp; <em className="italic">Role Management</em>
          </span>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold text-[#0A1628] leading-[1.2] mb-3.5">
            5 pilar utama SIMKlinik RME dan 15 modul Aplikasi <em className="italic">Accounting</em>
          </h2>
          <p className="text-[1rem] text-[#334155] leading-[1.7]">
            Seluruh modul klinis multi-poli, pengaturan peran <em className="italic">user</em>, multi-gudang deteksi{' '}
            <em className="italic">expired</em>, kasir anti bocor, hingga akuntansi dan manajemen aset terhubung otomatis dalam satu ekosistem.
          </p>
        </div>

        {/* Interactive Tab Controls */}
        <div
          role="tablist"
          aria-label="5 Pilar Sistem RME dan Accounting"
          className="inline-flex flex-wrap gap-1.5 mb-8 bg-white p-1.5 rounded-2xl border border-[#E2E8F0] w-full shadow-xs"
        >
          {MODULE_TABS.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                id={tab.id}
                onClick={() => setActiveTabId(tab.id)}
                className={`px-3.5 sm:px-4 py-2.5 rounded-xl font-display text-[0.83rem] font-bold transition-colors duration-150 cursor-pointer whitespace-nowrap flex-1 text-center ${
                  isActive
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white shadow-[0_4px_12px_-2px_rgba(37,99,235,0.4)]'
                    : 'bg-transparent text-[#334155] hover:text-[#0A1628] hover:bg-[#F1F5F9]'
                }`}
              >
                <FormattedText text={tab.tabLabel} />
              </button>
            );
          })}
        </div>

        {/* Active Tab Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeTab.id}`}
          aria-labelledby={activeTab.id}
          className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-9 shadow-[0_12px_32px_-8px_rgba(10,22,40,0.08)] grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-10 items-center"
        >
          {/* Left Explanation */}
          <div>
            <span className="block text-xs font-bold tracking-wide text-[#2563EB] mb-2">
              <FormattedText text={activeTab.kicker} />
            </span>
            <h3 className="text-[1.45rem] sm:text-[1.6rem] font-extrabold text-[#0A1628] leading-[1.25] mb-3.5">
              <FormattedText text={activeTab.title} />
            </h3>
            <p className="text-[0.95rem] text-[#334155] leading-relaxed mb-5">
              <FormattedText text={activeTab.description} />
            </p>

            <ul className="flex flex-col gap-2.5 mb-7">
              {activeTab.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[0.9rem] text-[#1E293B] font-medium leading-relaxed"
                >
                  <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-1 stroke-[2.75]" />
                  <span>
                    <FormattedText text={point} />
                  </span>
                </li>
              ))}
            </ul>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#0A1628] to-[#173058] hover:from-[#173058] hover:to-[#1E3A8A] text-white font-display font-bold text-[0.9rem] px-6 py-3 rounded-xl transition-all duration-150 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#A3E635]" />
              {activeTab.ctaLabel}
              <ArrowRight className="w-4 h-4 text-[#A3E635]" />
            </a>
          </div>

          {/* Right Preview Window */}
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl overflow-hidden">
            <div className="bg-gradient-to-r from-[#0A1628] to-[#14294A] text-white px-4 py-3 text-[0.79rem] font-semibold flex justify-between items-center gap-3 border-b border-[#1E293B]">
              <span className="truncate">
                <FormattedText text={activeTab.windowTitle} />
              </span>
              <span className="text-[0.72rem] text-[#A3E635] font-display font-bold shrink-0">
                Simulasi Modul
              </span>
            </div>

            <div className="p-4 sm:p-5 overflow-x-auto">
              <table className="w-full border-collapse text-[0.8rem] bg-white rounded-lg overflow-hidden border border-[#E2E8F0]">
                <thead>
                  <tr className="bg-[#F1F5F9]">
                    {activeTab.columns.map((col) => (
                      <th
                        key={col}
                        className="text-left px-3 py-2.5 text-[#334155] font-bold whitespace-nowrap"
                      >
                        <FormattedText text={col} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {activeTab.rows.map((row, rowIndex) => (
                    <tr key={rowIndex} className="border-t border-[#E2E8F0]">
                      {row.cells.map((cell, cellIndex) => (
                        <td
                          key={cellIndex}
                          className={`px-3 py-2.5 text-[#0A1628] tabular-nums ${
                            cellIndex === 0 ? 'font-semibold' : 'text-[#334155]'
                          }`}
                        >
                          <FormattedText text={cell} />
                        </td>
                      ))}
                      {row.badgeText && (
                        <td className="px-3 py-2.5">
                          <span
                            className={`inline-block font-semibold text-[0.72rem] px-2.5 py-0.5 rounded-md whitespace-nowrap ${
                              row.badgeTone === 'warn'
                                ? 'bg-[#FEF3C7] text-[#92400E]'
                                : 'bg-[#ECFCCB] text-[#3F6212]'
                            }`}
                          >
                            <FormattedText text={row.badgeText} />
                          </span>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 15 Modul Aplikasi Accounting Directory */}
        <div className="mt-8 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E2E8F0]">
            <div>
              <h3 className="font-display font-extrabold text-[1.15rem] text-[#0A1628]">
                Struktur 15 Modul Aplikasi <em className="italic">Accounting</em> Terintegrasi (ISAK 35 &amp; PSAK)
              </h3>
              <p className="text-[0.85rem] text-[#475569] mt-0.5">
                Mencakup kasir anti bocor, keuangan &amp; jasa medis dokter <em className="italic">real-time</em>, pencatatan aset &amp; penyusutan otomatis, hingga laporan standar ISAK 35 (nirlaba) maupun PSAK (perusahaan umum).
              </p>
            </div>
            <span className="font-display text-[0.78rem] font-bold text-[#2563EB] tabular-nums">
              15 Modul · 14+ Laporan
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FINANCE_MENU_GROUPS.map((group) => (
              <div key={group.group}>
                <div className="text-[0.78rem] font-bold text-[#2563EB] uppercase tracking-wide mb-2.5">
                  <FormattedText text={group.group} />
                </div>
                <ul className="space-y-2 text-[0.87rem] text-[#1E293B] font-medium">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0 stroke-[2.5]" />
                      <span>
                        <FormattedText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
