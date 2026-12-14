import { MapPin, MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../data/kollaboraData';
import CompanyLogo from './CompanyLogo';

const FOOTER_LINKS = [
  { label: 'Keunggulan', href: '#pendekatan' },
  { label: 'Tampilan Aplikasi', href: '#tampilan' },
  { label: 'Modul & Menu', href: '#solusi' },
  { label: 'Tahapan Kerja', href: '#tahapan' },
  { label: 'Skema Kerja Sama', href: '#paket' },
  { label: 'FAQ', href: '#faq' },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0A1628] to-[#07101E] text-[#CBD5E1] border-t border-white/10">
      <div className="max-w-[1180px] mx-auto px-6 py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand & Address Column */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-white rounded-xl p-1.5 inline-flex items-center justify-center shrink-0 shadow-xs">
                <CompanyLogo className="h-11 w-auto" />
              </span>
              <div>
                <div className="font-display font-extrabold text-[1.25rem] text-white tracking-tight leading-tight">
                  Kollabora <span className="text-[#A3E635]">Dev</span>
                </div>
                <div className="text-xs font-semibold text-[#94A3B8]">
                  PT Kollabora Karya Nusantara
                </div>
              </div>
            </div>

            <p className="text-[0.88rem] text-[#CBD5E1] leading-relaxed max-w-[520px] mb-5">
              Pengembang sistem klinik terpadu: SIMKlinik RME Multi-Poli (Umum, Gigi, Spesialis, Psikologi, Gizi, Lab),{' '}
              <em className="italic">user role management</em> menyeluruh, multi-gudang dengan deteksi{' '}
              <em className="italic">expired</em> otomatis, kasir anti bocor, jasa medis &amp; keuangan{' '}
              <em className="italic">real-time</em>, pencatatan aset &amp; penyusutan otomatis, hingga Aplikasi{' '}
              <em className="italic">Accounting</em> berstandar ISAK 35 dan PSAK.
            </p>

            <div className="inline-flex items-start gap-2.5 rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-[0.82rem] text-[#F1F5F9]">
              <MapPin className="w-4 h-4 text-[#A3E635] shrink-0 mt-0.5" />
              <span className="font-semibold tracking-wide">
                JALAN RAYA KARANGNANGKA NO. 87 KARANGNANGKA, BANYUMAS
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-[0.88rem]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#CBD5E1] hover:text-[#A3E635] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">
              Kontak Langsung
            </h3>
            <p className="text-[0.85rem] text-[#94A3B8] leading-relaxed mb-4">
              Diskusikan kebutuhan RME multi-poli, hak akses <em className="italic">user</em>, hingga{' '}
              <em className="italic">accounting</em> ISAK 35 / PSAK bersama tim kami.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#A3E635] to-[#84CC16] hover:from-[#BEF264] hover:to-[#A3E635] text-[#0A1628] font-display font-extrabold text-[0.88rem] px-5 py-2.5 rounded-xl transition-all duration-150"
            >
              <MessageCircle className="w-4 h-4" />
              Contact Us
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[0.8rem] text-[#94A3B8]">
          <span>
            &copy; 2026 PT Kollabora Karya Nusantara (Kollabora Dev).{' '}
            <em className="italic">All rights reserved.</em>
          </span>
          <span>
            SIMKlinik RME &amp; Aplikasi <em className="italic">Accounting</em> ISAK 35 / PSAK
          </span>
        </div>
      </div>
    </footer>
  );
}
