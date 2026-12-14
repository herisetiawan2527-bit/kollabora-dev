import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  FileSpreadsheet,
  Layers,
  Monitor,
  Pill,
  Printer,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { APP_SCREEN_TABS, AppScreenId, WHATSAPP_URL } from '../data/kollaboraData';
import FormattedText from './FormattedText';

const SIDEBAR_FINANCE_ITEMS = [
  '*Dashboard*',
  'Buku Besar',
  'Biaya dan Penggajian',
  'Kas dan Bank',
  'Penjualan dan Pelayanan',
  'Pembelian',
  'Piutang',
  'Utang',
  'Persediaan',
  'Jasa Medis',
  'Aset Tetap',
  'Dana, Donasi, & Hibah',
  'Tutup Periode',
  'Laporan (ISAK 35 & PSAK)',
];

const SIDEBAR_CLINIC_ITEMS = [
  '*Dashboard*',
  'Pendaftaran & Antrian',
  'Kelola Rekam Medis',
  'Pemeriksaan Dokter',
  'Laboratorium (*Auto-Lab*)',
  'Apotek & Etiket',
  'Multi-Gudang & FEFO',
  '*Stock Opname Batch*',
  'SatuSehat Monitor',
];

export default function AppShowcaseSection() {
  const [activeScreen, setActiveScreen] = useState<AppScreenId>('dashboard-keuangan');
  const [kasirSubView, setKasirSubView] = useState<'pembayaran' | 'jurnal'>('pembayaran');
  const [reportStandard, setReportStandard] = useState<'isak35' | 'psak'>('isak35');

  const currentTab =
    APP_SCREEN_TABS.find((tab) => tab.id === activeScreen) ?? APP_SCREEN_TABS[0];

  const isFinanceApp = currentTab.appName === 'Aplikasi Accounting';

  return (
    <section
      className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0]"
      id="tampilan"
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-[720px]">
            <span className="inline-block text-xs font-bold tracking-wide text-[#2563EB] mb-2.5">
              Contoh Tampilan Aplikasi · Kolla Medica RME &amp; <em className="italic">Accounting</em>
            </span>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold text-[#0A1628] leading-[1.2] mb-3.5">
              Lihat langsung alur SIMKlinik RME dan Aplikasi <em className="italic">Accounting</em>
            </h2>
            <p className="text-[1rem] text-[#334155] leading-[1.7]">
              Antarmuka modern yang tersambung satu akun login (SSO) dengan{' '}
              <em className="italic">role management</em> lengkap, multi-poli, deteksi{' '}
              <em className="italic">expired</em> otomatis, hingga laporan akuntansi standar ISAK 35 dan PSAK umum.
            </p>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white font-display font-bold text-[0.9rem] px-5 py-3 rounded-xl shadow-[0_6px_18px_-4px_rgba(37,99,235,0.4)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            Contact Us untuk Demo Langsung
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Screen Selector Buttons */}
        <div
          role="tablist"
          aria-label="Contoh Layar Aplikasi Kolla Medica"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-6"
        >
          {APP_SCREEN_TABS.map((tab) => {
            const isActive = tab.id === activeScreen;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveScreen(tab.id)}
                className={`text-left px-3.5 py-3 rounded-xl border transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-br from-[#0A1628] to-[#162C52] text-white border-[#0A1628] shadow-[0_8px_20px_-6px_rgba(10,22,40,0.35)]'
                    : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:border-[#2563EB]/60 hover:bg-white'
                }`}
              >
                <div
                  className={`text-[0.69rem] font-display font-bold mb-1 truncate ${
                    isActive ? 'text-[#A3E635]' : 'text-[#2563EB]'
                  }`}
                >
                  {tab.appName === 'Aplikasi Accounting' ? (
                    <>
                      Aplikasi <em className="italic">Accounting</em>
                    </>
                  ) : (
                    tab.appName
                  )}
                </div>
                <div className="font-display font-bold text-[0.82rem] leading-snug line-clamp-2">
                  <FormattedText text={tab.label} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Browser-Framed Application Mockup */}
        <div className="rounded-2xl border border-[#CBD5E1] bg-[#0A1628] overflow-hidden shadow-[0_24px_60px_-16px_rgba(10,22,40,0.28)]">
          {/* Mockup Window Top Bar */}
          <div className="px-4 sm:px-6 py-3.5 bg-[#0A1628] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              </div>
              <div className="text-[0.8rem] text-[#E2E8F0] font-semibold truncate">
                Kolla Medica ·{' '}
                {isFinanceApp ? (
                  <>
                    Aplikasi <em className="italic">Accounting</em>
                  </>
                ) : (
                  currentTab.appName
                )}{' '}
                — <FormattedText text={currentTab.label} />
              </div>
            </div>
            <div className="text-[0.72rem] font-sans font-semibold text-[#94A3B8] whitespace-nowrap">
              Tampilan Contoh · Data Ilustrasi · SSO Aktif
            </div>
          </div>

          {/* App Shell: Sidebar + Screen Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-[225px_1fr] bg-[#F8FAFC]">
            {/* App Sidebar */}
            <aside className="bg-gradient-to-b from-[#0A1628] via-[#0F1E36] to-[#13284A] text-[#CBD5E1] p-4 border-b lg:border-b-0 lg:border-r border-[#1E293B] hidden sm:block">
              <div className="pb-3 mb-3 border-b border-white/10">
                <div className="font-display font-extrabold text-[0.95rem] text-white">
                  Kolla Medica
                </div>
                <div className="text-[0.72rem] text-[#93C5FD] mt-0.5">
                  {isFinanceApp ? (
                    <>
                      Aplikasi <em className="italic">Accounting</em>
                    </>
                  ) : (
                    currentTab.appName
                  )}
                </div>
              </div>
              <ul className="space-y-1 text-[0.75rem]">
                {(isFinanceApp ? SIDEBAR_FINANCE_ITEMS : SIDEBAR_CLINIC_ITEMS).map((item, idx) => {
                  const isHighlighted =
                    (activeScreen === 'dashboard-keuangan' && idx === 0) ||
                    (activeScreen === 'pemeriksaan-fefo' && item.includes('Pemeriksaan')) ||
                    (activeScreen === 'apotek-etiket' && item.includes('Apotek')) ||
                    (activeScreen === 'kasir-jurnal' && item.includes('Penjualan')) ||
                    (activeScreen === 'antrian-rm' && item.includes('Pendaftaran')) ||
                    (activeScreen === 'shift-isak35' && item.includes('Laporan'));

                  return (
                    <li
                      key={item}
                      className={`px-2.5 py-1.5 rounded-lg truncate ${
                        isHighlighted
                          ? 'bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white font-semibold'
                          : 'text-[#94A3B8]'
                      }`}
                    >
                      <FormattedText text={item} />
                    </li>
                  );
                })}
              </ul>
            </aside>

            {/* Active Screen Canvas */}
            <div className="p-4 sm:p-6 bg-[#F8FAFC] text-[#0A1628] min-w-0">
              {/* Screen Context Banner */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E2E8F0]">
                <div>
                  <h3 className="font-display font-extrabold text-[1.05rem] text-[#0A1628]">
                    <FormattedText text={currentTab.label} />
                  </h3>
                  <p className="text-[0.8rem] text-[#475569] mt-0.5">
                    <FormattedText text={currentTab.shortDesc} />
                  </p>
                </div>
                <span className="font-display text-[0.72rem] font-bold text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] px-2.5 py-1 rounded-md whitespace-nowrap">
                  Data Contoh (Ilustrasi)
                </span>
              </div>

              {/* Screen 1: Dashboard Keuangan */}
              {activeScreen === 'dashboard-keuangan' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
                    {[
                      {
                        title: 'Pendapatan Bulan Ini',
                        value: '148.250.000',
                        sub: '+8,4% vs bulan lalu',
                        tone: 'text-[#15803D]',
                      },
                      {
                        title: 'Kas & Bank',
                        value: '312.400.000',
                        sub: 'Rekonsiliasi harian aktif',
                        tone: 'text-[#2563EB]',
                      },
                      {
                        title: 'Piutang Penjamin',
                        value: '68.500.000',
                        sub: '14 faktur siap ditagih',
                        tone: 'text-[#92400E]',
                      },
                      {
                        title: 'Utang Pemasok',
                        value: '24.800.000',
                        sub: 'Jatuh tempo 14 hari',
                        tone: 'text-[#475569]',
                      },
                    ].map((kpi) => (
                      <div
                        key={kpi.title}
                        className="bg-white border border-[#E2E8F0] rounded-xl p-3.5"
                      >
                        <div className="text-[0.72rem] font-semibold text-[#64748B]">
                          {kpi.title}
                        </div>
                        <div className="font-display font-extrabold text-[1.12rem] text-[#0A1628] mt-1 tabular-nums">
                          {kpi.value}
                        </div>
                        <div className={`text-[0.7rem] font-semibold mt-1 ${kpi.tone}`}>
                          {kpi.sub}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_0.85fr] gap-4">
                    {/* Pendapatan & Beban + Per Poli */}
                    <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <strong className="font-display text-[0.86rem] text-[#0A1628]">
                          Pendapatan &amp; Beban per Unit Layanan (Contoh)
                        </strong>
                        <span className="text-[0.71rem] text-[#2563EB] font-display font-bold">
                          ISAK 35 &amp; PSAK <em className="italic">Ready</em>
                        </span>
                      </div>
                      <div className="space-y-3 text-[0.78rem]">
                        {[
                          { unit: 'Poli Umum & Spesialis', share: '42%', amount: '62.265.000' },
                          { unit: 'Apotek & Multi-Gudang (FEFO)', share: '31%', amount: '45.957.500' },
                          { unit: 'Poli Gigi, Psikologi & Gizi', share: '16%', amount: '23.720.000' },
                          { unit: 'Laboratorium (Alat Otomatis)', share: '11%', amount: '16.307.500' },
                        ].map((row) => (
                          <div key={row.unit}>
                            <div className="flex justify-between font-semibold text-[#1E293B] mb-1">
                              <span>{row.unit}</span>
                              <span className="font-semibold tabular-nums">
                                {row.amount} ({row.share})
                              </span>
                            </div>
                            <div className="h-2 rounded-full bg-[#F1F5F9] overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8] rounded-full"
                                style={{ width: row.share }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 4 Rasio Kesehatan Keuangan */}
                    <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
                      <strong className="block font-display text-[0.86rem] text-[#0A1628] mb-3">
                        4 Rasio Kesehatan Keuangan
                      </strong>
                      <div className="grid grid-cols-2 gap-2.5">
                        {[
                          { label: 'Kemampuan Bayar', val: '4,2x', note: 'Likuiditas aman' },
                          { label: 'Surplus / Margin', val: '12,5%', note: 'Kinerja sehat' },
                          { label: 'Perputaran Obat', val: '1,4x', note: 'FEFO terkendali' },
                          { label: 'Penagihan Klaim', val: '38 hari', note: 'Rata-rata penjamin' },
                        ].map((ratio) => (
                          <div
                            key={ratio.label}
                            className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]"
                          >
                            <div className="text-[0.7rem] text-[#64748B] font-semibold">
                              {ratio.label}
                            </div>
                            <div className="font-display font-extrabold text-[1.1rem] text-[#2563EB] tabular-nums mt-0.5">
                              {ratio.val}
                            </div>
                            <div className="text-[0.68rem] text-[#334155] mt-0.5">
                              {ratio.note}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Screen 2: Pemeriksaan Dokter & Resep FEFO */}
              {activeScreen === 'pemeriksaan-fefo' && (
                <div className="space-y-4">
                  {/* Patient Header */}
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                        <Stethoscope className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-display font-extrabold text-[0.95rem] text-[#0A1628]">
                          Dwi Setiawan · <span className="text-[#2563EB] tabular-nums">RM911597</span>
                        </div>
                        <div className="text-[0.76rem] text-[#475569]">
                          Poli Umum 1 · dr. Andi Wijaya · Antrian U1-012 · Tanda Vital: TD 120/80, Suhu 36,7°C
                        </div>
                      </div>
                    </div>
                    <div className="text-[0.75rem] font-semibold text-[#15803D] bg-[#ECFCCB] px-3 py-1 rounded-md">
                      Tab Aktif: RME Resep &amp; Stok Apotek <em className="italic">Real-Time</em>
                    </div>
                  </div>

                  {/* Medicine Selection & FEFO Quarantine Alert */}
                  <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-4">
                    <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 overflow-x-auto">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <strong className="font-display text-[0.86rem] text-[#0A1628]">
                          Daftar Obat Diresepkan (Alokasi <em className="italic">Batch</em> FEFO Otomatis)
                        </strong>
                        <span className="text-[0.72rem] text-[#2563EB] font-bold tabular-nums">
                          Stok Apotek Ibuprofen: 412 Tablet
                        </span>
                      </div>
                      <table className="w-full text-[0.76rem] border-collapse">
                        <thead>
                          <tr className="bg-[#F1F5F9] text-left text-[#334155]">
                            <th className="px-3 py-2 font-bold">Nama Obat</th>
                            <th className="px-3 py-2 font-bold">Jml</th>
                            <th className="px-3 py-2 font-bold">Aturan Pakai Baku</th>
                            <th className="px-3 py-2 font-bold">
                              <em className="italic">Batch</em> FEFO
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                          <tr>
                            <td className="px-3 py-2.5 font-semibold text-[#0A1628]">
                              Ibuprofen 400 mg Tablet
                            </td>
                            <td className="px-3 py-2.5 tabular-nums">10</td>
                            <td className="px-3 py-2.5 text-[#334155]">
                              3 x sehari 1 tablet, sesudah makan
                            </td>
                            <td className="px-3 py-2.5 text-[#15803D] font-bold tabular-nums">
                              IBU2610C
                            </td>
                          </tr>
                          <tr>
                            <td className="px-3 py-2.5 font-semibold text-[#0A1628]">
                              Amoxicillin 500 mg Kaplet
                            </td>
                            <td className="px-3 py-2.5 tabular-nums">15</td>
                            <td className="px-3 py-2.5 text-[#334155]">
                              3 x sehari 1 kaplet, habiskan
                            </td>
                            <td className="px-3 py-2.5 text-[#15803D] font-bold tabular-nums">
                              AMX2610C/D
                            </td>
                          </tr>
                          <tr>
                            <td className="px-3 py-2.5 font-semibold text-[#0A1628]">
                              Simvastatin 10 mg Tablet
                            </td>
                            <td className="px-3 py-2.5 tabular-nums">10</td>
                            <td className="px-3 py-2.5 text-[#334155]">
                              1 x sehari 1 tablet, malam, sesudah makan
                            </td>
                            <td className="px-3 py-2.5 text-[#15803D] font-bold tabular-nums">
                              SIM2610C
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="space-y-3">
                      <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
                        <div className="text-[0.74rem] font-bold text-[#2563EB] mb-1.5">
                          <em className="italic">Preview</em> Aturan Pakai Baku di Etiket
                        </div>
                        <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[0.78rem] text-[#0A1628]">
                          <div className="font-bold">Simvastatin 10 mg · 10 Tablet</div>
                          <div className="text-[#334155] mt-1">
                            “1 x sehari 1 tablet, malam, sesudah makan”
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4 flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                        <div className="text-[0.76rem] text-[#78350F] leading-relaxed">
                          <strong className="block font-bold">
                            Deteksi &amp; Blokir Obat <em className="italic">Expired</em> Otomatis
                          </strong>
                          Antasida Doen (<em className="italic">Batch</em> ANT2508) otomatis diblokir dari pilihan resep karena melewati batas kedaluwarsa &amp; masuk daftar karantina.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Screen 3: Penyiapan Resep Apotek & Cetak Etiket */}
              {activeScreen === 'apotek-etiket' && (
                <div className="space-y-4">
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                        <Pill className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-display font-extrabold text-[0.95rem] text-[#0A1628]">
                          Penyiapan Resep Multi-Gudang &amp; Cetak Etiket 3-Kolom
                        </div>
                        <div className="text-[0.76rem] text-[#475569]">
                          Pasien: Dwi Setiawan (RM911597) · Gudang Apotek · Siap Cetak ke{' '}
                          <em className="italic">Printer</em> Label Termal
                        </div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[0.76rem] font-bold text-[#0A1628] bg-[#A3E635] px-3 py-1.5 rounded-lg">
                      <Printer className="w-3.5 h-3.5" />
                      Format Label Terpasang
                    </span>
                  </div>

                  {/* 3-Column Etiket Print Preview */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      {
                        med: 'Ibuprofen 400 mg',
                        qty: '10 Tablet · *Batch* IBU2610C',
                        exp: '*Exp*: Okt 2027',
                        rule: '3 x sehari 1 tablet\nSesudah makan',
                      },
                      {
                        med: 'Amoxicillin 500 mg',
                        qty: '15 Kaplet · *Batch* AMX2610C',
                        exp: '*Exp*: Nov 2027',
                        rule: '3 x sehari 1 kaplet\nHabiskan sesuai anjuran',
                      },
                      {
                        med: 'Simvastatin 10 mg',
                        qty: '10 Tablet · *Batch* SIM2610C',
                        exp: '*Exp*: Jan 2028',
                        rule: '1 x sehari 1 tablet\nMalam sesudah makan',
                      },
                    ].map((etiket) => (
                      <div
                        key={etiket.med}
                        className="bg-white border border-dashed border-[#94A3B8] rounded-xl p-4 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex justify-between items-center border-b border-[#E2E8F0] pb-2 mb-2.5 text-[0.69rem]">
                            <span className="font-display font-extrabold text-[#0A1628]">
                              KOLLA MEDICA APOTEK
                            </span>
                            <span className="font-semibold text-[#64748B] tabular-nums">
                              RM911597
                            </span>
                          </div>
                          <div className="text-[0.72rem] text-[#475569] mb-1">
                            Pasien: <strong className="text-[#0A1628]">Dwi Setiawan</strong>
                          </div>
                          <div className="font-display font-bold text-[0.88rem] text-[#2563EB] mb-1">
                            {etiket.med}
                          </div>
                          <div className="text-[0.76rem] font-semibold text-[#0A1628] whitespace-pre-line bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-2.5 my-2">
                            {etiket.rule}
                          </div>
                        </div>
                        <div className="flex justify-between items-center text-[0.68rem] font-semibold text-[#64748B] pt-2 border-t border-[#E2E8F0] tabular-nums">
                          <span>
                            <FormattedText text={etiket.qty} />
                          </span>
                          <span>
                            <FormattedText text={etiket.exp} />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Screen 4: Kasir Multi-Metode & Auto-Jurnal */}
              {activeScreen === 'kasir-jurnal' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <CreditCard className="w-5 h-5 text-[#2563EB]" />
                      <span className="font-display font-bold text-[0.92rem] text-[#0A1628]">
                        Faktur Kunjungan #INV-2026-0018 · Dwi Setiawan (RM911597)
                      </span>
                    </div>

                    <div className="inline-flex bg-white border border-[#E2E8F0] rounded-lg p-1 gap-1">
                      <button
                        type="button"
                        onClick={() => setKasirSubView('pembayaran')}
                        className={`px-3 py-1.5 rounded-md text-[0.75rem] font-bold cursor-pointer transition-colors ${
                          kasirSubView === 'pembayaran'
                            ? 'bg-[#2563EB] text-white'
                            : 'text-[#334155] hover:bg-[#F1F5F9]'
                        }`}
                      >
                        1. Pembayaran Campuran
                      </button>
                      <button
                        type="button"
                        onClick={() => setKasirSubView('jurnal')}
                        className={`px-3 py-1.5 rounded-md text-[0.75rem] font-bold cursor-pointer transition-colors ${
                          kasirSubView === 'jurnal'
                            ? 'bg-[#2563EB] text-white'
                            : 'text-[#334155] hover:bg-[#F1F5F9]'
                        }`}
                      >
                        2. Rincian Jurnal Otomatis
                      </button>
                    </div>
                  </div>

                  {kasirSubView === 'pembayaran' ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
                        <strong className="block font-display text-[0.84rem] mb-3">
                          Rincian Tagihan Layanan
                        </strong>
                        <div className="space-y-2 text-[0.78rem] divide-y divide-[#F1F5F9]">
                          <div className="flex justify-between py-1.5">
                            <span>Konsultasi &amp; Tindakan Poli Umum</span>
                            <span className="font-semibold tabular-nums">60.000</span>
                          </div>
                          <div className="flex justify-between py-1.5">
                            <span>Pemeriksaan Lab Hematologi</span>
                            <span className="font-semibold tabular-nums">20.000</span>
                          </div>
                          <div className="flex justify-between py-1.5">
                            <span>Resep Obat Apotek (3 *item* FEFO)</span>
                            <span className="font-semibold tabular-nums">70.000</span>
                          </div>
                          <div className="flex justify-between pt-2.5 font-display font-extrabold text-[0.92rem] text-[#0A1628]">
                            <span>Total Tagihan</span>
                            <span className="tabular-nums">150.000</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
                        <strong className="block font-display text-[0.84rem] mb-3">
                          <em className="italic">Split Payment</em> Multi-Metode
                        </strong>
                        <div className="space-y-2.5 text-[0.78rem]">
                          <div className="flex justify-between items-center p-2.5 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE]">
                            <span className="font-semibold text-[#1D4ED8]">
                              Metode 1 · Klaim Penjamin / Asuransi
                            </span>
                            <span className="font-bold text-[#0A1628] tabular-nums">
                              75.000
                            </span>
                          </div>
                          <div className="flex justify-between items-center p-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                            <span className="font-semibold text-[#334155]">
                              Metode 2 · Tunai Diterima (Sisa 75.000)
                            </span>
                            <span className="font-bold text-[#0A1628] tabular-nums">
                              100.000
                            </span>
                          </div>
                          <div className="flex justify-between items-center pt-2 text-[0.82rem] font-bold text-[#15803D]">
                            <span>Kembalian Tunai</span>
                            <span className="tabular-nums">25.000</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 overflow-x-auto">
                      <table className="w-full text-[0.76rem] border-collapse">
                        <thead>
                          <tr className="bg-[#F1F5F9] text-left text-[#334155]">
                            <th className="px-3 py-2 font-bold">Kode Akun</th>
                            <th className="px-3 py-2 font-bold">Nama Akun Perkiraan</th>
                            <th className="px-3 py-2 font-bold text-right">Debit</th>
                            <th className="px-3 py-2 font-bold text-right">Kredit</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] tabular-nums">
                          {[
                            ['1-1301', 'Piutang Penjamin', '75.000', '-'],
                            ['1-1101', 'Kas Kasir (*Shift* Pagi)', '75.000', '-'],
                            ['4-1101', 'Pendapatan Jasa Pelayanan', '-', '60.000'],
                            ['4-1401', 'Pendapatan Laboratorium', '-', '20.000'],
                            ['4-1201', 'Pendapatan Penjualan Obat', '-', '70.000'],
                            ['5-1101', 'HPP Obat (Otomatis FEFO)', '44.000', '-'],
                            ['1-1401', 'Persediaan Obat Apotek', '-', '44.000'],
                            ['6-1101', 'Beban Jasa Medis Dokter *Real-Time*', '30.000', '-'],
                            ['2-1201', 'Utang Jasa Medis Dokter/Perawat', '-', '30.000'],
                          ].map(([code, name, dr, cr]) => (
                            <tr key={code}>
                              <td className="px-3 py-2 font-bold text-[#2563EB] tabular-nums">
                                {code}
                              </td>
                              <td className="px-3 py-2 text-[#0A1628]">
                                <FormattedText text={name} />
                              </td>
                              <td className="px-3 py-2 text-right font-medium">{dr}</td>
                              <td className="px-3 py-2 text-right font-medium">{cr}</td>
                            </tr>
                          ))}
                          <tr className="bg-[#EFF6FF] font-bold text-[#0A1628]">
                            <td colSpan={2} className="px-3 py-2">
                              Total Jurnal Otomatis (Seimbang)
                            </td>
                            <td className="px-3 py-2 text-right font-display">224.000</td>
                            <td className="px-3 py-2 text-right font-display">224.000</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Screen 5: Monitor Antrian & Kelola RM */}
              {activeScreen === 'antrian-rm' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      { poli: 'Poli Umum & Spesialis', code: 'U1-012', doc: 'dr. Andi / Sp.PD' },
                      { poli: 'Poli Gigi, Psikologi & Gizi', code: 'G1-004', doc: 'drg. Laras / Psikolog / Gizi' },
                      { poli: 'Laboratorium (Alat Otomatis)', code: 'L-009', doc: 'Hasil Terhubung RME' },
                    ].map((q) => (
                      <div
                        key={q.poli}
                        className="bg-[#0A1628] text-white rounded-xl p-4 border border-[#1E293B]"
                      >
                        <div className="flex items-center justify-between text-[0.72rem] text-[#93C5FD] mb-1">
                          <span>{q.poli}</span>
                          <Monitor className="w-3.5 h-3.5 text-[#A3E635]" />
                        </div>
                        <div className="font-display font-extrabold text-[1.5rem] text-[#A3E635] tabular-nums">
                          {q.code}
                        </div>
                        <div className="text-[0.74rem] text-[#CBD5E1] mt-1">{q.doc}</div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
                      <strong className="block font-display text-[0.84rem] mb-3">
                        Kelola Rekam Medis — Penyatuan RM Ganda Aman
                      </strong>
                      <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[0.77rem] space-y-2">
                        <div className="flex justify-between">
                          <span className="font-semibold text-[#0A1628]">Pasien Terdeteksi Serupa</span>
                          <span className="text-[#B45309] font-bold">2 RM Ganda</span>
                        </div>
                        <div className="text-[#334155]">
                          Nama: <strong>Sri Wahyuni</strong> · RM Utama{' '}
                          <span className="font-bold text-[#2563EB] tabular-nums">RM999001</span> + RM Ganda{' '}
                          <span className="font-semibold text-[#64748B] tabular-nums">RM999214</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[#15803D] font-semibold">
                          <Check className="w-3.5 h-3.5" />
                          <span>
                            Seluruh riwayat kunjungan &amp; resep digabung utuh + tercatat di{' '}
                            <em className="italic">Audit Log</em>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
                      <strong className="block font-display text-[0.84rem] mb-3">
                        Alur Status Kunjungan 5 Tahap &amp; <em className="italic">Stock Opname Batch</em>
                      </strong>
                      <div className="flex flex-wrap items-center gap-1.5 text-[0.73rem] font-semibold mb-3">
                        {['1. Daftar', '2. Awal', '3. Dokter', '4. Apotek', '5. Kasir'].map(
                          (step, idx) => (
                            <span
                              key={step}
                              className={`px-2.5 py-1 rounded-md ${
                                idx <= 3
                                  ? 'bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]'
                                  : 'bg-[#ECFCCB] text-[#3F6212] border border-[#D9F99D]'
                              }`}
                            >
                              {step}
                            </span>
                          )
                        )}
                      </div>
                      <div className="text-[0.76rem] text-[#475569] flex items-center gap-2">
                        <ClipboardList className="w-4 h-4 text-[#2563EB] shrink-0" />
                        <span>
                          <em className="italic">Stock Opname</em> aktif{' '}
                          <strong className="text-[#0A1628] tabular-nums">OP/2026/11/001</strong> — berjalan tanpa menutup pelayanan.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Screen 6: Tutup Shift Kasir & Laporan ISAK 35 / PSAK */}
              {activeScreen === 'shift-isak35' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Tutup Shift Kasir */}
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <strong className="font-display text-[0.86rem] text-[#0A1628]">
                        Tutup <em className="italic">Shift</em> Kasir (<em className="italic">Shift</em> Pagi · 07.00–14.00)
                      </strong>
                      <span className="text-[0.72rem] text-[#2563EB] font-bold tabular-nums">
                        42 Transaksi
                      </span>
                    </div>
                    <div className="space-y-2 text-[0.77rem] divide-y divide-[#F1F5F9] tabular-nums">
                      {[
                        ['Tunai (Sistem vs Fisik Laci)', '2.450.000'],
                        ['QRIS & Transfer Bank', '1.875.000'],
                        ['Kartu Debit / EDC', '920.000'],
                        ['Klaim Penjamin / Asuransi', '3.150.000'],
                      ].map(([method, val]) => (
                        <div key={method} className="flex justify-between py-1.5">
                          <span className="text-[#334155]">{method}</span>
                          <span className="font-semibold text-[#0A1628]">{val}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 p-2.5 rounded-lg bg-[#ECFCCB] text-[#3F6212] text-[0.75rem] font-semibold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Selisih kas fisik: 0 · Wajib keterangan jika ada selisih</span>
                    </div>
                  </div>

                  {/* Laporan Keuangan Fleksibel: ISAK 35 (Nirlaba) & PSAK (Perusahaan Umum) */}
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <strong className="font-display text-[0.86rem] text-[#0A1628]">
                        {reportStandard === 'isak35'
                          ? 'Laporan Posisi Keuangan (ISAK 35)'
                          : 'Neraca / Posisi Keuangan (PSAK Umum)'}
                      </strong>
                      <div className="inline-flex bg-[#F1F5F9] rounded-lg p-0.5 gap-0.5 text-[0.7rem] font-bold">
                        <button
                          type="button"
                          onClick={() => setReportStandard('isak35')}
                          className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                            reportStandard === 'isak35'
                              ? 'bg-[#2563EB] text-white'
                              : 'text-[#475569] hover:text-[#0A1628]'
                          }`}
                        >
                          ISAK 35 (Nirlaba)
                        </button>
                        <button
                          type="button"
                          onClick={() => setReportStandard('psak')}
                          className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                            reportStandard === 'psak'
                              ? 'bg-[#2563EB] text-white'
                              : 'text-[#475569] hover:text-[#0A1628]'
                          }`}
                        >
                          PSAK (Perusahaan)
                        </button>
                      </div>
                    </div>

                    {reportStandard === 'isak35' ? (
                      <>
                        <div className="space-y-2 text-[0.77rem] divide-y divide-[#F1F5F9] tabular-nums">
                          <div className="flex justify-between py-1.5">
                            <span className="text-[#334155]">Aset Lancar (Kas, Piutang, Persediaan)</span>
                            <span className="font-semibold text-[#0A1628]">496.320.000</span>
                          </div>
                          <div className="flex justify-between py-1.5">
                            <span className="text-[#334155]">Aset Tetap (Nilai Buku Setelah Penyusutan Otomatis)</span>
                            <span className="font-semibold text-[#0A1628]">640.000.000</span>
                          </div>
                          <div className="flex justify-between py-1.5">
                            <span className="text-[#334155]">Liabilitas (Utang Pemasok, Jasa Medis, Pajak)</span>
                            <span className="font-semibold text-[#0A1628]">84.200.000</span>
                          </div>
                          <div className="flex justify-between py-1.5 font-bold text-[#2563EB]">
                            <span>Aset Neto (Tanpa &amp; Dengan Pembatasan)</span>
                            <span>1.052.120.000</span>
                          </div>
                        </div>
                        <div className="mt-3 p-2.5 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] text-[0.75rem] font-semibold flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 shrink-0" />
                          <span>Format Nirlaba: Penghasilan Komprehensif, Perubahan Aset Neto, &amp; Arus Kas</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="space-y-2 text-[0.77rem] divide-y divide-[#F1F5F9] tabular-nums">
                          <div className="flex justify-between py-1.5">
                            <span className="text-[#334155]">Aset Lancar &amp; Aset Tetap Bersih (Penyusutan Otomatis)</span>
                            <span className="font-semibold text-[#0A1628]">1.136.320.000</span>
                          </div>
                          <div className="flex justify-between py-1.5">
                            <span className="text-[#334155]">Liabilitas Jangka Pendek &amp; Panjang</span>
                            <span className="font-semibold text-[#0A1628]">84.200.000</span>
                          </div>
                          <div className="flex justify-between py-1.5">
                            <span className="text-[#334155]">Modal Disetor &amp; Laba Ditahan</span>
                            <span className="font-semibold text-[#0A1628]">940.000.000</span>
                          </div>
                          <div className="flex justify-between py-1.5 font-bold text-[#2563EB]">
                            <span>Laba Bersih Periode Berjalan (Ekuitas Total 1.052.120.000)</span>
                            <span>112.120.000</span>
                          </div>
                        </div>
                        <div className="mt-3 p-2.5 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] text-[0.75rem] font-semibold flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 shrink-0" />
                          <span>Format Perusahaan Umum: Laba Rugi, Neraca, Perubahan Ekuitas, &amp; Arus Kas</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Architecture Legend Below Preview */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-[0.85rem]">
          {[
            {
              icon: Layers,
              title: 'Sudah RME & Multi-Poli Lengkap',
              desc: 'Mendukung Poli Umum, Gigi, Spesialis, Psikologi, Gizi, hingga Laboratorium dengan antrian TV & penghubung alat lab.',
            },
            {
              icon: FileSpreadsheet,
              title: '15 Modul *Accounting* & Aset Otomatis',
              desc: 'Kasir anti bocor, jasa medis dokter *real-time*, pencatatan & penyusutan aset otomatis, serta laporan ISAK 35 & PSAK.',
            },
            {
              icon: ShieldCheck,
              title: '*Role Management* & *Server* Fleksibel',
              desc: 'Hak akses lengkap dari Admin, Dokter, Nakes, Apoteker, Gudang hingga Manajemen; bisa di *server* klien sendiri atau *cloud* kami.',
            },
          ].map((note) => {
            const Icon = note.icon;
            return (
              <div
                key={note.title}
                className="flex items-start gap-3 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"
              >
                <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block font-display text-[#0A1628] text-[0.9rem]">
                    <FormattedText text={note.title} />
                  </strong>
                  <p className="text-[#475569] text-[0.8rem] leading-relaxed mt-0.5">
                    <FormattedText text={note.desc} />
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
