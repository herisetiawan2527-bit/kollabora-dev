import { ArrowRight, CheckCircle2, MessageCircle, PhoneCall } from 'lucide-react';
import { WHATSAPP_URL } from '../data/kollaboraData';
import FormattedText from './FormattedText';

export default function ConsultationSection() {
  return (
    <section className="py-16 lg:py-20 bg-white" id="konsultasi">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="rounded-3xl bg-gradient-to-br from-[#0A1628] via-[#0F2140] to-[#1E3A8A] text-white p-8 sm:p-11 lg:p-12 shadow-[0_24px_55px_-16px_rgba(10,22,40,0.4)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block font-display text-xs font-bold tracking-wider uppercase text-[#A3E635] mb-3">
              Konsultasi &amp; Demo Sistem
            </span>
            <h2 className="text-[clamp(1.7rem,3vw,2.35rem)] font-extrabold text-white leading-[1.2] mb-4">
              Siap membawa operasional klinik &amp; keuangan Anda lebih terkendali?
            </h2>
            <p className="text-[0.98rem] text-[#CBD5E1] leading-[1.7] mb-6 max-w-[580px]">
              Hubungi tim PT Kollabora Karya Nusantara untuk demo langsung SIMKlinik RME Multi-Poli dan Aplikasi{' '}
              <em className="italic">Accounting</em> terintegrasi (ISAK 35 &amp; PSAK) sesuai struktur klinik Anda.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[0.86rem] text-[#E2E8F0]">
              {[
                'Demo RME Lintas Poli & SatuSehat',
                'Simulasi 11+ *User Role Management*',
                'Uji Coba Multi-Gudang & Kasir Anti Bocor',
                'Contoh Laporan Keuangan ISAK 35 & PSAK',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#A3E635] shrink-0" />
                  <span>
                    <FormattedText text={point} />
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white text-[#0A1628] rounded-2xl p-6 sm:p-7 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.35)]">
              <div className="flex items-center gap-2.5 text-xs font-bold text-[#2563EB] uppercase tracking-wider mb-2">
                <PhoneCall className="w-4 h-4" />
                Hubungi Kami Langsung
              </div>
              <h3 className="text-[1.25rem] font-extrabold text-[#0A1628] mb-1.5">
                Konsultasi Resmi via WhatsApp
              </h3>
              <p className="text-[0.86rem] text-[#475569] leading-relaxed mb-5">
                Terhubung langsung dengan tim analis dan pengembang untuk diskusi kebutuhan modul serta jadwal presentasi sistem.
              </p>

              <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 mb-5 space-y-2">
                <div>
                  <span className="block text-[0.72rem] font-bold text-[#64748B] uppercase">
                    WhatsApp Resmi
                  </span>
                  <span className="font-display text-[1.1rem] font-extrabold text-[#0A1628] tabular-nums">
                    +62 811-2844-456
                  </span>
                </div>
                <div className="pt-2 border-t border-[#E2E8F0]">
                  <span className="block text-[0.72rem] font-bold text-[#64748B] uppercase">
                    Cakupan Solusi
                  </span>
                  <span className="text-[0.85rem] font-semibold text-[#1E293B]">
                    SIMKlinik RME Multi-Poli &amp; <em className="italic">Accounting</em> (ISAK 35 / PSAK)
                  </span>
                </div>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white font-display font-extrabold text-[0.95rem] px-6 py-3.5 rounded-xl shadow-[0_8px_22px_-6px_rgba(37,99,235,0.45)] transition-all duration-150 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4" />
                Contact Us
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
