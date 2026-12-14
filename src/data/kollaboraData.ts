export const WHATSAPP_URL = 'https://wa.me/628112844456';

export interface ModuleTab {
  id: string;
  tabLabel: string;
  kicker: string;
  title: string;
  description: string;
  points: string[];
  ctaLabel: string;
  windowTitle: string;
  columns: string[];
  rows: {
    cells: string[];
    badgeText?: string;
    badgeTone?: 'ok' | 'warn';
  }[];
}

export interface CapabilityItem {
  num: string;
  title: string;
  description: string;
}

export interface CoreAdvantageItem {
  num: string;
  title: string;
  highlight: string;
  description: string;
}

export interface SprintItem {
  week: string;
  title: string;
  description: string;
}

export interface PackageItem {
  id: string;
  name: string;
  subtitle: string;
  scopeBadge: string;
  term: string;
  features: string[];
  ctaLabel: string;
  featured?: boolean;
  ribbon?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FinanceMenuSummary {
  group: string;
  items: string[];
}

export type AppScreenId =
  | 'dashboard-keuangan'
  | 'pemeriksaan-fefo'
  | 'apotek-etiket'
  | 'kasir-jurnal'
  | 'antrian-rm'
  | 'shift-isak35';

export interface AppScreenTab {
  id: AppScreenId;
  appName: 'SIMKlinik RME' | 'Aplikasi Accounting';
  label: string;
  shortDesc: string;
}

export const SECTORS = [
  'Sudah RME & SatuSehat',
  'Multi-Poli (Umum, Gigi, Spesialis, Psikologi, Gizi, Lab)',
  '*Role Management* Lengkap',
  '*Accounting* ISAK 35 & PSAK',
];

export const SYSTEM_HIGHLIGHTS = [
  { val: 'RME', label: 'Rekam Medis Elektronik' },
  { val: 'Multi', label: 'Poli & Gudang FEFO' },
  { val: '11+', label: 'Peran *User* Terkontrol' },
  { val: '14+', label: 'Laporan ISAK 35 & PSAK' },
];

export const SUPPORTED_POLIS = [
  'Poli Umum',
  'Poli Gigi',
  'Poli Spesialis',
  'Poli Psikologi',
  'Poli Gizi',
  'Laboratorium',
  'Farmasi & Apotek',
  'Unit Penunjang Lainnya',
];

export const USER_ROLES = [
  'Administrasi',
  'Kasir',
  'Tenaga Kesehatan',
  'Dokter',
  'Dokter Spesialis',
  'Perawat',
  'Apoteker',
  'Petugas Gudang',
  'Akuntan',
  '*Finance*',
  'Manajemen',
];

export const CORE_ADVANTAGES: CoreAdvantageItem[] = [
  {
    num: '01',
    title: 'Sudah RME (Rekam Medis Elektronik)',
    highlight: 'Terstandar SatuSehat',
    description:
      'Pencatatan riwayat medis, tanda vital desimal, diagnosa ICD-10, tindakan, dan resep berlangsung digital seutuhnya serta tersinkron ke SatuSehat.',
  },
  {
    num: '02',
    title: 'Multi-Poli Tanpa Batas',
    highlight: 'Semua Layanan Klinik',
    description:
      'Mendukung Poli Umum, Poli Gigi, Poli Spesialis, Psikologi, Poli Gizi, hingga Laboratorium dengan antrian TV masing-masing poli.',
  },
  {
    num: '03',
    title: '*User* & *Role Management Granular*',
    highlight: '11+ Peran Terkontrol',
    description:
      'Hak akses dapat diatur spesifik untuk Administrasi, Kasir, Nakes, Dokter, Dokter Spesialis, Perawat, Apoteker, Gudang, Akuntan, *Finance*, hingga Manajemen.',
  },
  {
    num: '04',
    title: 'Multi-Gudang & Deteksi *Expired* Otomatis',
    highlight: 'FEFO & Blokir Kedaluwarsa',
    description:
      'Mengelola Gudang Utama dan Gudang Apotek secara terpisah, mengeluarkan *batch* kedaluwarsa terdekat otomatis, serta memblokir obat *expired*.',
  },
  {
    num: '05',
    title: 'Kasir Anti Bocor',
    highlight: 'Audit *Shift* & Uang Fisik',
    description:
      'Mendukung *split payment* (tunai, QRIS, EDC, transfer, klaim penjamin) dilengkapi tutup *shift* wajib hitung uang fisik dan kunci selisih.',
  },
  {
    num: '06',
    title: 'Keuangan & Jasa Medis *Real-Time*',
    highlight: 'Langsung Tercatat Saat Transaksi',
    description:
      'Arus kas, omzet per poli, piutang penjamin, hingga pembagian jasa medis dokter dan dokter spesialis langsung terhitung otomatis seketika.',
  },
  {
    num: '07',
    title: 'Aplikasi *Accounting* Terintegrasi',
    highlight: 'Standar ISAK 35 & PSAK',
    description:
      'Setiap transaksi klinis, farmasi, dan kasir otomatis membentuk jurnal buku besar seimbang hingga laporan keuangan ISAK 35 maupun PSAK umum.',
  },
  {
    num: '08',
    title: 'Aset Tercatat & Penyusutan Otomatis',
    highlight: 'Manajemen Aset Tetap',
    description:
      'Daftar alat medis, bangunan, dan inventaris tercatat rapi lengkap dengan perhitungan penyusutan bulanan otomatis masuk ke laporan keuangan.',
  },
  {
    num: '09',
    title: '*Stock Opname* Tanpa Tutup Layanan',
    highlight: 'Paralel & Berita Acara',
    description:
      'Pemeriksaan stok fisik per nomor *batch* dapat dilakukan tanpa menghentikan operasional klinik dan langsung menerbitkan berita acara selisih.',
  },
  {
    num: '10',
    title: 'Keamanan Data & *Server* Fleksibel',
    highlight: '*Server* Klien / *Cloud* Kami',
    description:
      'Validasi akses hingga level *server* dengan *audit log* lengkap; bebas dipasang di *server* klien sendiri maupun layanan *server cloud* dari kami serta *backup* harian teruji.',
  },
];

export const APP_SCREEN_TABS: AppScreenTab[] = [
  {
    id: 'dashboard-keuangan',
    appName: 'Aplikasi Accounting',
    label: '*Dashboard* Keuangan *Real-Time*',
    shortDesc: 'Pantau kas, pendapatan per poli, performa obat, dan 4 rasio kesehatan keuangan secara *real-time*.',
  },
  {
    id: 'pemeriksaan-fefo',
    appName: 'SIMKlinik RME',
    label: 'RME Dokter & Deteksi *Expired*',
    shortDesc: 'Rekam medis elektronik lintas poli dengan stok apotek *real-time*, aturan pakai baku, dan blokir obat *expired*.',
  },
  {
    id: 'apotek-etiket',
    appName: 'SIMKlinik RME',
    label: 'Multi-Gudang & Cetak Etiket',
    shortDesc: 'Alokasi *batch* FEFO otomatis oleh apoteker dan cetak etiket label *barcode* per obat.',
  },
  {
    id: 'kasir-jurnal',
    appName: 'Aplikasi Accounting',
    label: 'Kasir Anti Bocor & *Auto-Journal*',
    shortDesc: '*Split payment* multi-metode yang otomatis membentuk jurnal seimbang & jasa medis dokter.',
  },
  {
    id: 'antrian-rm',
    appName: 'SIMKlinik RME',
    label: 'Monitor Multi-Poli & Kelola RM',
    shortDesc: 'Layar antrian multi-poli (Umum, Gigi, Spesialis, Psikologi, Gizi, Lab) & pengelolaan RME terpusat.',
  },
  {
    id: 'shift-isak35',
    appName: 'Aplikasi Accounting',
    label: 'Tutup *Shift* & Laporan ISAK 35 / PSAK',
    shortDesc: 'Rekonsiliasi tutup *shift* kasir, penyusutan aset otomatis, serta laporan ISAK 35 maupun PSAK umum.',
  },
];

export const MODULE_TABS: ModuleTab[] = [
  {
    id: 'tab-ops',
    tabLabel: '1. RME & Multi-Poli',
    kicker: 'Modul Rekam Medis Elektronik & Layanan',
    title: 'Sudah RME untuk Poli Umum, Gigi, Spesialis, Psikologi, Gizi, & Lab',
    description:
      'Seluruh alur dari pendaftaran, antrian TV per poli, pengisian RME dokter umum/spesialis/psikolog/ahli gizi, hingga hasil alat laboratorium terhubung dalam satu platform.',
    points: [
      'Rekam Medis Elektronik (RME) lengkap dengan tanda vital desimal & diagnosa ICD-10',
      'Mendukung Poli Umum, Poli Gigi, Poli Spesialis, Psikologi, Poli Gizi, & Laboratorium',
      'Penghubung alat lab otomatis sehingga hasil pemeriksaan masuk langsung ke RME pasien',
      'Pendaftaran *online* via ponsel, monitor antrian TV per poli, & sinkronisasi SatuSehat',
    ],
    ctaLabel: 'Contact Us via WhatsApp',
    windowTitle: 'SIMKlinik RME — Monitor Multi-Poli & SatuSehat',
    columns: ['Unit Poli / Layanan', 'Antrian Aktif', 'Alur RME', 'SatuSehat'],
    rows: [
      {
        cells: ['Poli Umum & Spesialis', 'U1-012', 'RME Dokter → Apotek'],
        badgeText: 'Terkirim',
        badgeTone: 'ok',
      },
      {
        cells: ['Poli Gigi', 'G1-004', 'Odontogram & Tindakan'],
        badgeText: 'Terkirim',
        badgeTone: 'ok',
      },
      {
        cells: ['Psikologi & Poli Gizi', 'P1-007', 'Catatan Konseling & Gizi'],
        badgeText: 'Tersimpan RME',
        badgeTone: 'ok',
      },
      {
        cells: ['Laboratorium', 'L-009', 'Hasil Alat Otomatis'],
        badgeText: 'Terverifikasi',
        badgeTone: 'ok',
      },
    ],
  },
  {
    id: 'tab-role',
    tabLabel: '2. *User* & *Role Management*',
    kicker: 'Modul Hak Akses & Keamanan Data',
    title: 'Pengaturan akses presisi untuk seluruh struktur organisasi klinik',
    description:
      'Setiap *user* diatur berdasarkan tugasnya mulai dari *front-office*, klinis, farmasi, gudang, akuntansi, hingga pimpinan manajemen dengan proteksi validasi hingga level *server*.',
    points: [
      '*Role* Administrasi, Kasir, Tenaga Kesehatan, Dokter, Dokter Spesialis, & Perawat',
      '*Role* Apoteker, Petugas Gudang, Akuntan, *Finance*, hingga *Dashboard* Manajemen',
      'Hak lihat, tambah, ubah, hapus, dan otorisasi jurnal dikunci per *role* hingga level *server*',
      '*Audit log* lengkap mencatat identitas petugas dan waktu di setiap perubahan data',
    ],
    ctaLabel: 'Contact Us via WhatsApp',
    windowTitle: 'Matriks *Role Management* & Keamanan Data',
    columns: ['Peran Pengguna', 'Ruang Lingkup Utama', 'Otorisasi Khusus', 'Keamanan'],
    rows: [
      {
        cells: ['Dokter & Spesialis', 'RME Lintas Poli & Resep', 'Akses Penuh Klinis + Jasa Medis'],
        badgeText: 'Terkunci *Role*',
        badgeTone: 'ok',
      },
      {
        cells: ['Apoteker & Gudang', 'Multi-Gudang & *Stock Opname*', 'Mutasi Gudang & Blokir *Expired*'],
        badgeText: '*Audit Log* Aktif',
        badgeTone: 'ok',
      },
      {
        cells: ['Kasir & Administrasi', 'Antrian, *Billing* & Tutup *Shift*', 'Wajib Hitung Fisik & Alasan Selisih'],
        badgeText: 'Anti Bocor',
        badgeTone: 'ok',
      },
      {
        cells: ['Akuntan, *Finance* & Manajemen', 'Buku Besar, Aset & Laporan', 'ISAK 35 / PSAK & Tutup Buku'],
        badgeText: 'Level *Server*',
        badgeTone: 'ok',
      },
    ],
  },
  {
    id: 'tab-inv',
    tabLabel: '3. Multi-Gudang & *Expired*',
    kicker: 'Modul Farmasi, Multi-Gudang & *Stock Opname*',
    title: 'Deteksi *expired* otomatis, pengeluaran FEFO, & *stock opname* tanpa tutup',
    description:
      'Pisahkan stok Gudang Utama dan Gudang Apotek dengan kontrol ketat per nomor *batch*. Obat mendekati atau melewati kedaluwarsa terdeteksi dan terblokir otomatis.',
    points: [
      'Multi-gudang terintegrasi (Gudang Utama & Gudang Apotek) dengan mutasi serah terima',
      'Deteksi obat *expired* otomatis + pemblokiran *batch* kedaluwarsa agar tidak diresepkan',
      'Pengeluaran *batch* otomatis FEFO & cetak etiket *printer* label apotek per obat',
      '*Stock opname* persediaan per *batch* tanpa perlu menutup pelayanan klinik',
    ],
    ctaLabel: 'Contact Us via WhatsApp',
    windowTitle: 'Kontrol Multi-Gudang & Deteksi *Expired* Otomatis (FEFO)',
    columns: ['Kode *Batch*', 'Kedaluwarsa', 'Stok Tersedia', 'Keputusan Sistem'],
    rows: [
      {
        cells: ['*Batch* ANT-EXP', 'Agu 2026', '2 Strip'],
        badgeText: '*Expired* · Diblokir',
        badgeTone: 'warn',
      },
      {
        cells: ['*Batch* IBU-B', 'Jun 2027', '3 Tablet'],
        badgeText: 'Ambil 3 (FEFO 1)',
        badgeTone: 'ok',
      },
      {
        cells: ['*Batch* IBU-A', 'Des 2027', '4 Tablet'],
        badgeText: 'Ambil 4 (FEFO 2)',
        badgeTone: 'ok',
      },
      {
        cells: ['*Batch* IBU-C', 'Mar 2028', '50 Tablet'],
        badgeText: 'Ambil 3 (Sisa)',
        badgeTone: 'ok',
      },
    ],
  },
  {
    id: 'tab-fin',
    tabLabel: '4. Kasir, *Accounting* & Aset',
    kicker: 'Modul Keuangan *Real-Time* & Akuntansi Terintegrasi',
    title: 'Kasir anti bocor, jasa medis *real-time*, aset & penyusutan otomatis',
    description:
      'Setiap transaksi pasien, pembelian obat, penggajian, hingga penyusutan aset tetap langsung membentuk jurnal pembukuan *real-time* dengan dukungan penuh standar ISAK 35 maupun PSAK.',
    points: [
      'Kasir anti bocor dengan *split payment* campuran & rekonsiliasi *shift* uang fisik',
      'Perhitungan jasa medis dokter umum, spesialis, & nakes tercatat *real-time* per tindakan',
      'Aset klinik tercatat baik dengan perhitungan penyusutan otomatis tiap bulan',
      'Laporan keuangan otomatis fleksibel: Standar ISAK 35 (Nirlaba) & PSAK (Perusahaan Umum)',
    ],
    ctaLabel: 'Contact Us via WhatsApp',
    windowTitle: '*Auto-Journal Real-Time* — *Billing*, HPP & Jasa Medis',
    columns: ['Kode & Nama Akun', 'Keterangan', 'Debit', 'Kredit'],
    rows: [
      { cells: ['1-1101 Kas Kasir', 'Pelunasan Tunai/QRIS', '75.000', '-'] },
      { cells: ['1-1301 Piutang Penjamin', 'Klaim Penjamin Mitra', '75.000', '-'] },
      { cells: ['4-1101 Pendapatan Jasa', 'Poli & Tindakan Medis', '-', '80.000'] },
      { cells: ['6-1101 Beban Jasa Medis', 'Hitung Otomatis Dokter', '30.000', '-'] },
    ],
  },
  {
    id: 'tab-security',
    tabLabel: '5. Keamanan & Pilihan *Server*',
    kicker: 'Keandalan Infrastruktur & *Maintenance*',
    title: 'Fleksibel di *server* klien sendiri atau *cloud* kami, lengkap dengan *backup* otomatis',
    description:
      'Sistem dapat dipasang pada *server* milik klien agar tetap aktif meski koneksi internet terputus, atau menggunakan layanan *server cloud* terkelola dari kami tanpa repot pengadaan perangkat.',
    points: [
      'Bisa instalasi di *server* klien sendiri (tetap aktif *offline*) atau menggunakan layanan *server cloud* kami',
      '*Backup* otomatis harian ke lokasi terpisah dengan uji pemulihan (*restore*) setiap bulan',
      '100% kepemilikan data dan *database* oleh instansi dengan perjanjian kerahasiaan (NDA)',
      'SLA respon mendesak 1 jam dengan laporan evaluasi *uptime* & konsistensi data bulanan',
    ],
    ctaLabel: 'Contact Us via WhatsApp',
    windowTitle: 'Indikator Keandalan & Keamanan Operasional',
    columns: ['Indikator Sistem', 'Standar Layanan', 'Status'],
    rows: [
      {
        cells: ['Ketersediaan Aplikasi', '99,8% *Uptime* Terpantau'],
        badgeText: 'Optimal',
        badgeTone: 'ok',
      },
      {
        cells: ['Uji Pemulihan *Backup*', 'Harian Otomatis + *Restore* Bulanan'],
        badgeText: 'Teruji',
        badgeTone: 'ok',
      },
      {
        cells: ['Keamanan Akses', '*Role Management* Level *Server* + *Audit Log*'],
        badgeText: 'Terenkripsi',
        badgeTone: 'ok',
      },
      {
        cells: ['Waktu Tanggap Darurat', 'Target Respon Maksimal 1 Jam'],
        badgeText: 'SLA Terjamin',
        badgeTone: 'ok',
      },
    ],
  },
];

export const FINANCE_MENU_GROUPS: FinanceMenuSummary[] = [
  {
    group: 'Inti *Accounting* & Kas',
    items: ['*Dashboard Real-Time*', 'Buku Besar', 'Kas dan Bank', 'Tutup Periode', 'Pengaturan *Role* & Akun'],
  },
  {
    group: 'Operasional, Stok & Piutang',
    items: [
      'Penjualan dan Pelayanan',
      'Pembelian Pemasok',
      'Piutang Penjamin',
      'Utang Pemasok',
      'Persediaan Multi-Gudang FEFO',
    ],
  },
  {
    group: 'SDM, Aset & Laporan ISAK 35 / PSAK',
    items: [
      'Biaya dan Penggajian (PPh 21 & BPJS)',
      'Jasa Medis Dokter *Real-Time*',
      'Aset Tetap & Penyusutan Otomatis',
      'Dana, Donasi, dan Hibah',
      'Laporan Keuangan (ISAK 35 & PSAK)',
    ],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    num: '01',
    title: '*Server* Klien Sendiri atau *Server Cloud* Kami',
    description:
      'Fleksibel diinstal di *server* milik klinik agar RME, apotek, dan kasir tetap beroperasi saat internet terputus, atau memakai layanan *server cloud* dari kami untuk kemudahan akses dan *maintenance* terpusat.',
  },
  {
    num: '02',
    title: 'Satu Akun Login (SSO) Semua Modul',
    description:
      'Seluruh modul klinik RME hingga aplikasi *accounting* terhubung dalam satu pintu masuk sesuai *role* masing-masing pegawai.',
  },
  {
    num: '03',
    title: 'Keamanan Hak Akses Level *Server*',
    description:
      'Validasi peran tidak hanya di antarmuka, melainkan dikunci hingga level *server*, dilengkapi *audit log* aktivitas siapa mengubah data apa.',
  },
  {
    num: '04',
    title: 'Integrasi Alat Lab, TV Antrian & Label',
    description:
      'Terhubung langsung dengan alat laboratorium hematologi otomatis, layar TV antrian per poli, serta *printer* label etiket farmasi.',
  },
  {
    num: '05',
    title: 'Standar Akuntansi ISAK 35 & PSAK',
    description:
      'Menyajikan Laporan Posisi Keuangan/Neraca, Laba Rugi/Penghasilan Komprehensif, Arus Kas, Perubahan Ekuitas/Aset Neto, hingga rasio keuangan yang dapat disesuaikan untuk nirlaba (ISAK 35) maupun perusahaan umum (PSAK).',
  },
  {
    num: '06',
    title: '100% Kepemilikan Data & NDA',
    description:
      'Seluruh *database* RME, persediaan, dan keuangan sepenuhnya menjadi milik klien dengan perjanjian kerahasiaan data serta implementasi yang terukur.',
  },
];

export const SPRINTS: SprintItem[] = [
  {
    week: 'Minggu 1 – 3',
    title: '*Setup* Arsitektur, *Role* & Keamanan',
    description:
      'Penyiapan lingkungan *server* (instalasi di *server* klien sendiri maupun layanan *server cloud* kami), konfigurasi struktur poli, pengaturan *user role management* lengkap, dan integrasi satu kali login (SSO).',
  },
  {
    week: 'Minggu 3 – 8',
    title: 'Aktivasi RME, Multi-Poli & Multi-Gudang',
    description:
      'Penerapan RME lintas poli (Umum, Gigi, Spesialis, Psikologi, Gizi, Lab), penghubung alat lab, multi-gudang deteksi *expired* otomatis, dan kasir anti bocor.',
  },
  {
    week: 'Minggu 6 – 9',
    title: 'Aktivasi *Accounting*, Aset & Jasa Medis',
    description:
      'Konfigurasi *auto-journal real-time*, jasa medis dokter otomatis, penggajian PPh 21 & BPJS, pencatatan aset & penyusutan otomatis, serta laporan ISAK 35 / PSAK.',
  },
  {
    week: 'Minggu 9 – 12',
    title: 'Uji Coba Per *Role*, Pelatihan & *Go-Live*',
    description:
      'Simulasi *end-to-end* bersama seluruh peran pegawai, penyusunan panduan pengguna, peluncuran sistem secara resmi, serta garansi penuh 3 bulan.',
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'ekspansi',
    name: 'Ekspansi Cabang / Klinik Baru',
    subtitle: 'Menghubungkan unit atau cabang klinik baru ke ekosistem SIMKlinik RME & *Accounting* terpusat.',
    scopeBadge: 'Multi-Unit & Cabang',
    term: 'Estimasi implementasi 3 minggu per cabang',
    features: [
      'Instalasi sistem RME & *Accounting* terhubung satu kali login (SSO)',
      'Konfigurasi daftar poli, tarif layanan, *role user* cabang, & format cetak',
      'Migrasi data pasien, *stock opname* awal per *batch*, & saldo awal neraca',
      'Pemisahan laporan keuangan per cabang + laporan konsolidasi manajemen',
      'Pelatihan pegawai per *role* & pendampingan operasional 30 hari',
    ],
    ctaLabel: 'Contact Us',
  },
  {
    id: 'integrasi',
    name: 'Implementasi Lengkap RME & *Accounting*',
    subtitle: 'Paket sistem klinik baru terlengkap: RME multi-poli, multi-gudang FEFO, kasir anti bocor, & *accounting* ISAK 35 / PSAK.',
    scopeBadge: 'Paket Utama Terlengkap',
    term: 'Estimasi 12 minggu pengerjaan · Garansi penuh 3 bulan',
    features: [
      'SIMKlinik RME lengkap untuk Poli Umum, Gigi, Spesialis, Psikologi, Gizi, & Lab',
      '*Role management* menyeluruh (Admin, Kasir, Dokter, Spesialis, Nakes, Apoteker, Gudang, *Finance*, Manajemen)',
      'Multi-gudang deteksi *expired* otomatis, *stock opname* tanpa tutup layanan, & kasir anti bocor',
      '*Accounting real-time*, jasa medis dokter otomatis, aset & penyusutan, serta laporan ISAK 35 / PSAK',
      'Integrasi SatuSehat, keamanan level *server*, *backup* otomatis harian, & garansi 3 bulan',
    ],
    ctaLabel: 'Contact Us',
    featured: true,
    ribbon: 'Solusi Terlengkap',
  },
  {
    id: 'maintenance',
    name: '*Maintenance* & Audit Bulanan',
    subtitle: 'Pendampingan berkelanjutan untuk menjaga *uptime server*, *backup* teruji, dan keselarasan API.',
    scopeBadge: 'Operasional & SLA Terjamin',
    term: 'Pemantauan proaktif · Laporan evaluasi setiap bulan',
    features: [
      'SLA respon mendesak 1 jam (target selesai hari yang sama), penting 1 hari kerja',
      'Pemantauan *uptime server*, ruang *disk*, & status sinkronisasi SatuSehat',
      'Uji pemulihan (*restore*) *backup* otomatis terjadwal setiap bulan',
      'Pembaruan keamanan sistem di luar jam pelayanan operasional',
      'Laporan bulanan: tren kunjungan per poli, jam tersibuk, & pemeriksaan konsistensi data',
    ],
    ctaLabel: 'Contact Us',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Poli dan layanan apa saja yang didukung di Kolla Medica?',
    answer:
      'Kolla Medica sudah mendukung Rekam Medis Elektronik (RME) untuk banyak poli sekaligus dalam satu platform, mulai dari Poli Umum, Poli Gigi, Poli Spesialis, Poli Psikologi, Poli Gizi, Laboratorium, hingga layanan apotek. Pengisian tanda vital, diagnosa ICD-10, dan pengiriman data kunjungan ke SatuSehat terpantau statusnya secara langsung, lengkap dengan keterangan alasan dan fitur kirim ulang apabila terjadi kendala koneksi.',
  },
  {
    id: 'faq-2',
    question: 'Apakah akses pegawai, tenaga medis, dan manajemen bisa dibatasi sesuai jabatan?',
    answer:
      'Bisa. Pengguna cukup masuk dengan satu akun terpadu (SSO) untuk mengakses layanan klinik maupun akuntansi sesuai kewenangannya. *Role management* dapat diatur terperinci untuk Administrasi, Kasir, Tenaga Kesehatan, Dokter, Dokter Spesialis, Perawat, Apoteker, Petugas Gudang, Akuntan, *Finance*, hingga Manajemen, dengan validasi keamanan hingga level *server* serta catatan *audit log* pada setiap perubahan data.',
  },
  {
    id: 'faq-3',
    question: 'Apakah sistem harus di *server* klien sendiri atau bisa memakai *server cloud* dari Kollabora Dev?',
    answer:
      'Keduanya tersedia dan dapat disesuaikan dengan kebutuhan klinik Anda. Aplikasi bisa diinstal di *server* klien sendiri—sehingga pendaftaran, RME multi-poli, apotek, dan kasir tetap berjalan normal meski koneksi internet terputus (*offline*)—atau menggunakan layanan *server cloud* dari kami jika Anda ingin langsung siap pakai tanpa menyiapkan perangkat *server* fisik.',
  },
  {
    id: 'faq-4',
    question: 'Bagaimana pengelolaan banyak gudang, deteksi obat *expired*, dan *stock opname*?',
    answer:
      'Sistem mendukung pengelolaan multi-gudang (misalnya Gudang Utama/Belakang dan Gudang Apotek yang dipetakan per poli) lengkap dengan proses mutasi serah terima. Pengeluaran stok otomatis mendahulukan *batch* kedaluwarsa terdekat (FEFO), obat yang *expired* langsung diblokir di layar dokter maupun apotek, pemakaian BHP per tindakan otomatis memotong stok, tersedia cetak etiket label obat, dan *stock opname* per gudang serta per *batch* dapat dilakukan tanpa menutup pelayanan klinik.',
  },
  {
    id: 'faq-5',
    question: 'Bagaimana cara sistem mencegah kebocoran kasir dan menghitung jasa medis dokter?',
    answer:
      'Kasir mendukung *split payment* dalam satu tagihan (tunai, QRIS, transfer bank, kartu EDC, hingga klaim penjamin/asuransi yang otomatis masuk sebagai piutang per penjamin) dan menolak transaksi jika nominal tidak tepat. Saat tutup *shift*, kasir wajib menghitung uang fisik laci dan mengisi alasan untuk setiap selisih sekecil apa pun, lalu data *shift* terkunci permanen. Jasa medis dokter, spesialis, perawat, dan analis dihitung otomatis secara *real-time* saat tagihan lunas hingga tahap verifikasi, potongan PPh 21, dan pembayaran.',
  },
  {
    id: 'faq-6',
    question: 'Apakah laporan keuangan hanya untuk yayasan/nirlaba (ISAK 35) atau bisa perusahaan umum (PSAK)?',
    answer:
      'Aplikasi *Accounting* terintegrasi dapat disesuaikan untuk standar ISAK 35 (organisasi nirlaba/yayasan) maupun PSAK untuk perusahaan umum. Seluruh transaksi kasir, pemakaian obat/BHP, pembelian pemasok, dan jasa medis langsung membentuk jurnal otomatis dengan fitur penelusuran angka laporan hingga transaksi asal (*drill-down*), pencatatan serta penyusutan aset tetap otomatis per bulan, pengelolaan dana/hibah, hingga penggajian karyawan beserta PPh 21, BPJS, dan slip gaji siap cetak.',
  },
  {
    id: 'faq-7',
    question: 'Apakah tersedia pendaftaran *online*, antrian ruang tunggu, integrasi alat lab, dan penyatuan RM ganda?',
    answer:
      'Tersedia. Pasien dapat mendaftar secara *online* melalui *browser* HP tanpa perlu menginstal aplikasi tambahan, terhubung dengan nomor antrian tertib per poli dan tampilan monitor TV ruang tunggu. Sistem juga mendukung penghubung satu alat laboratorium pemeriksaan darah elektronik agar hasil masuk tanpa ketik ulang, serta fitur deteksi dan penyatuan Rekam Medis ganda—termasuk pasien anak-anak atau tanpa KTP/NIK—tanpa menghapus riwayat kunjungan.',
  },
  {
    id: 'faq-8',
    question: 'Berapa estimasi waktu implementasi, penambahan cabang, dan bagaimana migrasi data awal?',
    answer:
      'Estimasi implementasi paket lengkap adalah sekitar 12 minggu (3 bulan) dengan demo progres berkala setiap 2 minggu, pelatihan per *role*, serta pemasangan di luar jam operasional agar pelayanan tidak terhenti. Untuk penambahan cabang atau unit klinik baru, estimasi penerapan sekitar 3 minggu per klinik. Tim kami juga mendampingi migrasi data pasien, stok awal per *batch*, dan saldo awal keuangan dari Excel maupun catatan operasional klinik sebelumnya.',
  },
  {
    id: 'faq-9',
    question: 'Bagaimana garansi, keamanan data, *maintenance*, dan batasan ruang lingkupnya?',
    answer:
      'Data sepenuhnya 100% milik klinik dengan perjanjian kerahasiaan (NDA), *backup* otomatis harian, dan uji pemulihan (*restore*) rutin setiap bulan. Setiap penerapan dilengkapi masa garansi 3 bulan setelah operasional berjalan penuh serta dukungan *maintenance* dengan SLA respon 1 jam untuk kendala mendesak. Pengadaan perangkat keras (komputer, *printer* label/kartu, TV antrian, maupun perangkat *server* bila memilih instalasi di *server* klien sendiri), jaringan antar cabang, absensi karyawan, pelaporan e-Bupot/SPT DJP, serta integrasi BPJS Kesehatan dibahas terpisah sesuai kebutuhan klinik.',
  },
];
