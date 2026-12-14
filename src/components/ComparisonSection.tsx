import {
  Activity,
  ArrowRight,
  Calculator,
  Check,
  MessageCircle,
  MonitorCheck,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  COMPLEMENTARY_SPOTLIGHTS,
  SUPPORTED_POLIS,
  USER_ROLES,
  WHATSAPP_URL,
} from '../data/kollaboraData';
import FormattedText from './FormattedText';

const COMPLEMENTARY_ICONS = [MonitorCheck, TrendingUp, ShieldCheck];

export default function ComparisonSection() {
  return (
    <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]" id="pendekatan">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-[740px]">
            <span className="inline-block text-xs font-bold tracking-wide text-[#2563EB] mb-2.5">
              Keunggulan Utama Aplikasi Klinik &amp; <em className="italic">Accounting</em>
            </span>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold text-[#0A1628] leading-[1.2] mb-3.5">
              Satu sistem RME multi-poli terpadu hingga akuntansi dan aset otomatis
            </h2>
            <p className="text-[1rem] text-[#334155] leading-[1.7]">
              Dirancang menyeluruh untuk operasional klinik modern: mulai dari Rekam Medis Elektronik (RME) lintas poli, manajemen hak akses seluruh peran, multi-gudang dengan deteksi obat{' '}
              <em className="italic">expired</em> otomatis, kasir anti bocor, hingga{' '}
              <em className="italic">accounting real-time</em>.
            </p>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white font-display font-bold text-[0.9rem] px-5 py-3 rounded-xl shadow-[0_6px_18px_-4px_rgba(37,99,235,0.4)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <MessageCircle className="w-4 h-4" />
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 3 Flagship Spotlight Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-10 items-stretch">
          {/* Spotlight 1: Sudah RME & Multi-Poli */}
          <div className="rounded-2xl p-6 sm:p-7 bg-gradient-to-br from-[#0A1628] via-[#0F2140] to-[#162E57] text-white border border-[#1E293B] shadow-[0_18px_40px_-14px_rgba(10,22,40,0.35)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="w-10 h-10 rounded-xl bg-[#2563EB]/30 border border-[#3B82F6]/40 text-[#A3E635] inline-flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </span>
                <span className="font-display text-[0.72rem] font-extrabold text-[#A3E635] tracking-wide uppercase">
                  Sudah RME · SatuSehat
                </span>
              </div>
              <h3 className="text-[1.25rem] font-extrabold text-white mb-2 leading-snug">
                RME Lengkap untuk Banyak Poli
              </h3>
              <p className="text-[0.86rem] text-[#CBD5E1] leading-relaxed mb-5">
                Mendukung pencatatan Rekam Medis Elektronik terpusat untuk berbagai jenis layanan dan poliklinik dalam satu sistem:
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[0.77rem] font-semibold">
              {SUPPORTED_POLIS.map((poli) => (
                <div
                  key={poli}
                  className="px-2.5 py-2 rounded-lg bg-white/8 border border-white/12 text-[#F1F5F9] truncate"
                >
                  {poli}
                </div>
              ))}
            </div>
          </div>

          {/* Spotlight 2: User & Role Management */}
          <div className="rounded-2xl p-6 sm:p-7 bg-gradient-to-br from-[#EFF6FF] via-[#F5F9FF] to-[#DBEAFE]/70 border border-[#93C5FD] shadow-[0_12px_30px_-10px_rgba(37,99,235,0.16)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="w-10 h-10 rounded-xl bg-[#2563EB] text-white inline-flex items-center justify-center shadow-xs">
                  <Users className="w-5 h-5" />
                </span>
                <span className="font-display text-[0.72rem] font-extrabold text-[#1D4ED8] tracking-wide uppercase">
                  <em className="italic">Role Management</em> Fleksibel
                </span>
              </div>
              <h3 className="text-[1.25rem] font-extrabold text-[#0A1628] mb-2 leading-snug">
                Semua Peran <em className="italic">User</em> Bisa Diatur
              </h3>
              <p className="text-[0.86rem] text-[#334155] leading-relaxed mb-5">
                Hak akses menu, tindakan, stok, hingga laporan keuangan dikontrol sesuai jabatan organisasi hingga level{' '}
                <em className="italic">server</em>:
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 text-[0.75rem] font-semibold">
              {USER_ROLES.map((role) => (
                <span
                  key={role}
                  className="px-2.5 py-1.5 rounded-lg bg-white border border-[#BFDBFE] text-[#0A1628]"
                >
                  <FormattedText text={role} />
                </span>
              ))}
            </div>
          </div>

          {/* Spotlight 3: Anti Bocor, Multi-Gudang & Accounting Real-Time */}
          <div className="rounded-2xl p-6 sm:p-7 bg-white border border-[#E2E8F0] shadow-[0_12px_30px_-10px_rgba(10,22,40,0.08)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#A3E635] to-[#84CC16] text-[#0A1628] inline-flex items-center justify-center">
                  <Calculator className="w-5 h-5" />
                </span>
                <span className="font-display text-[0.72rem] font-extrabold text-[#15803D] tracking-wide uppercase">
                  Anti Bocor &amp; <em className="italic">Real-Time</em>
                </span>
              </div>
              <h3 className="text-[1.25rem] font-extrabold text-[#0A1628] mb-2 leading-snug">
                Operasional, Gudang &amp; <em className="italic">Accounting</em> Menyatu
              </h3>
              <p className="text-[0.86rem] text-[#475569] leading-relaxed mb-5">
                Kontrol penuh atas pergerakan obat, kasir harian, jasa medis, dan pembukuan tanpa pekerjaan rekap ganda:
              </p>
            </div>

            <ul className="space-y-2 text-[0.81rem] font-semibold text-[#1E293B]">
              {[
                'Multi-Gudang & deteksi *expired* otomatis',
                '*Stock opname* persediaan tanpa tutup layanan',
                'Kasir anti bocor & tutup *shift* uang fisik',
                'Keuangan & jasa medis dokter *real-time*',
                'Aset tercatat baik & penyusutan otomatis',
                'Laporan fleksibel standar ISAK 35 & PSAK',
              ].map((item) => (
                <li
                  key={item}
                  className="px-3 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#0A1628]"
                >
                  <FormattedText text={item} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Complementary Spotlight Cards (3-Card Row Matching Upper Format) */}
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 pt-2">
          <div>
            <span className="block text-xs font-bold tracking-wide text-[#2563EB] mb-1">
              Kelengkapan Ekosistem Tambahan
            </span>
            <h3 className="text-[1.3rem] sm:text-[1.45rem] font-extrabold text-[#0A1628]">
              Pelayanan Pasien, Kontrol Piutang &amp; Infrastruktur <em className="italic">Server</em>
            </h3>
          </div>
          <span className="text-[0.82rem] font-semibold text-[#475569]">
            Melengkapi alur klinis dan akuntansi dalam satu platform
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {COMPLEMENTARY_SPOTLIGHTS.map((card, idx) => {
            const Icon = COMPLEMENTARY_ICONS[idx % COMPLEMENTARY_ICONS.length];
            const isDark = card.theme === 'dark';
            const isBlue = card.theme === 'blue';

            return (
              <div
                key={card.id}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between ${
                  isDark
                    ? 'bg-gradient-to-br from-[#0A1628] via-[#0F2140] to-[#162E57] text-white border border-[#1E293B] shadow-[0_18px_40px_-14px_rgba(10,22,40,0.35)]'
                    : isBlue
                    ? 'bg-gradient-to-br from-[#EFF6FF] via-[#F5F9FF] to-[#DBEAFE]/70 border border-[#93C5FD] shadow-[0_12px_30px_-10px_rgba(37,99,235,0.16)]'
                    : 'bg-white border border-[#E2E8F0] shadow-[0_12px_30px_-10px_rgba(10,22,40,0.08)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`w-10 h-10 rounded-xl inline-flex items-center justify-center ${
                        isDark
                          ? 'bg-[#2563EB]/30 border border-[#3B82F6]/40 text-[#A3E635]'
                          : isBlue
                          ? 'bg-[#2563EB] text-white shadow-xs'
                          : 'bg-gradient-to-br from-[#A3E635] to-[#84CC16] text-[#0A1628]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span
                      className={`font-display text-[0.72rem] font-extrabold tracking-wide uppercase ${
                        isDark
                          ? 'text-[#A3E635]'
                          : isBlue
                          ? 'text-[#1D4ED8]'
                          : 'text-[#15803D]'
                      }`}
                    >
                      <FormattedText text={card.kicker} />
                    </span>
                  </div>

                  <h4
                    className={`text-[1.25rem] font-extrabold mb-2 leading-snug ${
                      isDark ? 'text-white' : 'text-[#0A1628]'
                    }`}
                  >
                    <FormattedText text={card.title} />
                  </h4>
                  <p
                    className={`text-[0.86rem] leading-relaxed mb-5 ${
                      isDark ? 'text-[#CBD5E1]' : isBlue ? 'text-[#334155]' : 'text-[#475569]'
                    }`}
                  >
                    <FormattedText text={card.description} />
                  </p>
                </div>

                <ul className="space-y-2 text-[0.81rem] font-semibold">
                  {card.items.map((item) => (
                    <li
                      key={item}
                      className={`px-3 py-2 rounded-lg border flex items-start gap-2 ${
                        isDark
                          ? 'bg-white/8 border-white/12 text-[#F1F5F9]'
                          : isBlue
                          ? 'bg-white border-[#BFDBFE] text-[#0A1628]'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0A1628]'
                      }`}
                    >
                      <Check
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 stroke-[2.75] ${
                          isDark ? 'text-[#A3E635]' : 'text-[#2563EB]'
                        }`}
                      />
                      <span>
                        <FormattedText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
