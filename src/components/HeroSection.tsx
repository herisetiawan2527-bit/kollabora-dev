import { useState } from 'react';
import { ArrowRight, Check, Cpu, Layers, MessageCircle, RefreshCw } from 'lucide-react';
import { SECTORS, SYSTEM_HIGHLIGHTS, WHATSAPP_URL } from '../data/kollaboraData';
import FormattedText from './FormattedText';

export default function HeroSection() {
  const [selectedLayer, setSelectedLayer] = useState<'front' | 'finance'>('finance');

  return (
    <>
      <section
        className="relative py-14 lg:py-20 border-b border-[#E2E8F0] tech-grid-bg overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle at 86% 18%, rgba(37, 99, 235, 0.10) 0%, rgba(37, 99, 235, 0) 45%), radial-gradient(circle at 12% 85%, rgba(163, 230, 53, 0.10) 0%, rgba(163, 230, 53, 0) 40%), linear-gradient(to right, rgba(37, 99, 235, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.04) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 100% 100%, 40px 40px, 40px 40px',
          backgroundColor: '#FFFFFF',
        }}
      >
        <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div>
            <p className="text-[0.82rem] font-bold text-[#2563EB] tracking-wide mb-4">
              PT Kollabora Karya Nusantara · SIMKlinik RME &amp; Aplikasi{' '}
              <em className="italic">Accounting</em> Terintegrasi
            </p>

            <h1 className="text-[clamp(2.2rem,3.9vw,3.35rem)] font-extrabold leading-[1.13] text-[#0A1628] mb-5">
              Aplikasi klinik RME multi-poli hingga{' '}
              <span className="hero-accent-underline">
                <em className="italic">accounting real-time</em>
              </span>
            </h1>

            <p className="text-[1.03rem] text-[#334155] leading-[1.75] mb-7 max-w-[575px]">
              <strong className="font-semibold text-[#0A1628]">Kollabora Dev</strong> menghadirkan sistem klinik terpadu yang sudah mendukung{' '}
              <strong className="font-semibold text-[#0A1628]">RME lengkap berbagai poli</strong>, pengaturan hak akses seluruh peran pegawai, multi-gudang deteksi{' '}
              <em className="italic">expired</em> otomatis, kasir anti bocor, hingga{' '}
              <strong className="font-semibold text-[#0A1628]">
                <em className="italic">accounting</em> terintegrasi (ISAK 35 &amp; PSAK)
              </strong>
              .
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#1E40AF] hover:from-[#1D4ED8] hover:to-[#1E3A8A] text-white font-display font-bold text-[0.92rem] px-6 py-3.5 rounded-xl shadow-[0_8px_22px_-4px_rgba(37,99,235,0.45)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                Contact Us
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#pendekatan"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F8FAFC] text-[#0A1628] border border-[#CBD5E1] hover:border-[#2563EB] font-display font-bold text-[0.92rem] px-6 py-3.5 rounded-xl transition-colors duration-150 whitespace-nowrap"
              >
                Lihat Keunggulan Aplikasi
              </a>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-5 border-t border-[#E2E8F0] text-[0.84rem] text-[#334155] font-semibold">
              {[
                'Sudah RME & SatuSehat',
                'Multi-Poli & Multi-Gudang',
                'Kasir Anti Bocor & *Real-Time*',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] inline-flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                  </span>
                  <span>
                    <FormattedText text={item} />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive IT Architecture Blueprint Card */}
          <div className="bg-gradient-to-br from-[#0A1628] via-[#0E1E3A] to-[#14294D] text-white rounded-2xl p-6 sm:p-7 shadow-[0_24px_54px_-12px_rgba(10,22,40,0.34)] border border-[#1E293B]">
            <div className="flex flex-wrap justify-between items-center gap-2 pb-4 border-b border-white/10 mb-4">
              <div className="flex items-center gap-2 text-[0.86rem] font-display font-bold text-white">
                <Layers className="w-4 h-4 text-[#A3E635] shrink-0" />
                <span>Ekosistem Kolla Medica · Kollabora Dev</span>
              </div>
              <span className="font-sans text-[0.74rem] font-semibold text-[#93C5FD]">
                <em className="italic">Server</em> Klien / <em className="italic">Cloud</em> Kami
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setSelectedLayer('front')}
                className={`text-left rounded-xl p-4 border transition-all duration-150 cursor-pointer ${
                  selectedLayer === 'front'
                    ? 'bg-gradient-to-r from-[#2563EB]/25 to-[#0EA5E9]/15 border-[#3B82F6] shadow-[0_0_0_1px_rgba(59,130,246,0.35)]'
                    : 'bg-[#1E293B]/65 border-[#334155]/70 hover:bg-[#1E293B]'
                }`}
              >
                <div className="flex justify-between items-center gap-3 mb-1.5">
                  <strong className="font-display text-[0.93rem] text-white">
                    01. SIMKlinik RME &amp; Multi-Poli
                  </strong>
                  <span
                    className={`font-display text-[0.69rem] font-bold px-2.5 py-0.5 rounded shrink-0 tabular-nums ${
                      selectedLayer === 'front'
                        ? 'bg-[#A3E635] text-[#0A1628]'
                        : 'bg-white/10 text-[#CBD5E1]'
                    }`}
                  >
                    RME · Multi-Gudang
                  </span>
                </div>
                <p className="text-[0.79rem] text-[#CBD5E1] leading-relaxed">
                  Poli Umum, Gigi, Spesialis, Psikologi, Gizi, Lab, multi-gudang deteksi{' '}
                  <em className="italic">expired</em> otomatis, cetak etiket, &amp;{' '}
                  <em className="italic">stock opname</em> tanpa tutup.
                </p>
              </button>

              <div className="flex items-center justify-center gap-2 text-[0.75rem] text-[#A3E635] font-semibold py-0.5">
                <RefreshCw className="w-3.5 h-3.5" />
                <span>
                  Satu Akun Login (SSO) &amp; <em className="italic">Role Management</em> Menyeluruh
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedLayer('finance')}
                className={`text-left rounded-xl p-4 border transition-all duration-150 cursor-pointer ${
                  selectedLayer === 'finance'
                    ? 'bg-gradient-to-r from-[#2563EB]/25 to-[#0EA5E9]/15 border-[#3B82F6] shadow-[0_0_0_1px_rgba(59,130,246,0.35)]'
                    : 'bg-[#1E293B]/65 border-[#334155]/70 hover:bg-[#1E293B]'
                }`}
              >
                <div className="flex justify-between items-center gap-3 mb-1.5">
                  <strong className="font-display text-[0.93rem] text-white">
                    02. Aplikasi <em className="italic">Accounting</em> &amp; Keuangan
                  </strong>
                  <span
                    className={`font-display text-[0.69rem] font-bold px-2.5 py-0.5 rounded shrink-0 tabular-nums ${
                      selectedLayer === 'finance'
                        ? 'bg-[#A3E635] text-[#0A1628]'
                        : 'bg-white/10 text-[#CBD5E1]'
                    }`}
                  >
                    <em className="italic">Real-Time</em> · Anti Bocor
                  </span>
                </div>
                <p className="text-[0.79rem] text-[#CBD5E1] leading-relaxed">
                  Kasir anti bocor, keuangan &amp; jasa medis dokter <em className="italic">real-time</em>, aset &amp; penyusutan otomatis, serta laporan ISAK 35 &amp; PSAK.
                </p>
              </button>
            </div>

            {/* Active Layer Inspection Note */}
            <div className="mt-4 px-3.5 py-2.5 rounded-lg bg-[#111D35] border border-[#1E293B] flex items-center gap-2.5 text-[0.75rem] text-[#CBD5E1]">
              <Cpu className="w-4 h-4 text-[#60A5FA] shrink-0" />
              <span>
                {selectedLayer === 'front' ? (
                  <>
                    RME Terintegrasi: Pengisian rekam medis lintas poli fleksibel di{' '}
                    <em className="italic">server</em> klien sendiri maupun{' '}
                    <em className="italic">server cloud</em> kami, alat lab masuk otomatis, &amp;{' '}
                    <em className="italic">stock opname</em> berjalan tanpa tutup.
                  </>
                ) : (
                  <>
                    <em className="italic">Accounting Real-Time</em>: Kasir anti bocor, jasa medis dokter terhitung seketika, penyusutan aset otomatis, &amp; siap laporan ISAK 35 atau PSAK.
                  </>
                )}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4 pt-4 border-t border-white/10">
              {SYSTEM_HIGHLIGHTS.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-[#111D35] border border-[#1E293B] py-2.5 px-2 rounded-lg text-center"
                >
                  <div className="font-display text-[1.08rem] font-extrabold text-[#A3E635] tabular-nums">
                    {metric.val}
                  </div>
                  <div className="text-[0.66rem] text-[#94A3B8] mt-0.5 leading-tight">
                    <FormattedText text={metric.label} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sector Proof Strip */}
      <div className="py-6 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1180px] mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-bold tracking-wide text-[#475569]">
            Standar &amp; Cakupan Sistem:
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.84rem] font-semibold text-[#1E293B]">
            {SECTORS.map((sector, idx) => (
              <div key={sector} className="flex items-center gap-5">
                <span>
                  <FormattedText text={sector} />
                </span>
                {idx < SECTORS.length - 1 && (
                  <span aria-hidden="true" className="hidden sm:inline text-[#CBD5E1]">
                    ·
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
