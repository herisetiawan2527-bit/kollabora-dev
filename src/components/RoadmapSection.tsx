import { ArrowRight, MessageCircle } from 'lucide-react';
import { SPRINTS, WHATSAPP_URL } from '../data/kollaboraData';
import FormattedText from './FormattedText';

export default function RoadmapSection() {
  return (
    <section
      className="py-16 lg:py-20 bg-gradient-to-br from-[#0A1628] via-[#0D1E3B] to-[#0A1628] text-white border-b border-white/10"
      id="tahapan"
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="max-w-[740px] mb-12">
          <span className="inline-block text-xs font-bold tracking-wide text-[#A3E635] mb-2.5">
            Tahapan Implementasi Terstruktur
          </span>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold text-white leading-[1.2] mb-3.5">
            Dari penataan <em className="italic">role</em> hingga <em className="italic">go-live</em> dalam 12 minggu terukur
          </h2>
          <p className="text-[1rem] text-[#CBD5E1] leading-[1.7]">
            Proses penerapan dirancang bertahap agar seluruh unit layanan—dari pendaftaran, poli, laboratorium, gudang, apotek, kasir, hingga tim akuntansi—dapat beradaptasi dengan lancar tanpa mengganggu pelayanan pasien.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SPRINTS.map((sprint, idx) => (
            <div
              key={sprint.week}
              className="rounded-2xl p-6 bg-white/5 border border-white/12 hover:border-[#3B82F6]/60 hover:bg-white/[0.08] transition-all duration-150 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-display text-[0.75rem] font-extrabold text-[#0A1628] bg-gradient-to-r from-[#A3E635] to-[#84CC16] px-2.5 py-1 rounded-md tabular-nums">
                    {sprint.week}
                  </span>
                  <span className="font-display text-[0.75rem] font-bold text-[#94A3B8] tabular-nums">
                    Fase 0{idx + 1}
                  </span>
                </div>
                <h3 className="text-[1.06rem] font-extrabold text-white mb-2.5 leading-snug">
                  <FormattedText text={sprint.title} />
                </h3>
                <p className="text-[0.85rem] text-[#CBD5E1] leading-relaxed">
                  <FormattedText text={sprint.description} />
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl p-6 sm:p-7 bg-gradient-to-r from-[#13294B] to-[#1D3E73] border border-[#3B82F6]/35 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <strong className="block font-display text-[1.05rem] font-extrabold text-white mb-1">
              Siap menjadwalkan demo aplikasi dan konsultasi alur klinik Anda?
            </strong>
            <p className="text-[0.87rem] text-[#CBD5E1]">
              Diskusikan kebutuhan poli, skema <em className="italic">user role management</em>, hingga penyesuaian standar laporan keuangan ISAK 35 atau PSAK bersama tim kami.
            </p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#A3E635] to-[#84CC16] hover:from-[#BEF264] hover:to-[#A3E635] text-[#0A1628] font-display font-extrabold text-[0.9rem] px-6 py-3 rounded-xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
