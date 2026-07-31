export interface Metric {
  label: string;
  value: string;
  subtext: string;
  icon: string;
}

export interface VisionPillar {
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  highlightText: string;
}

export interface TechInnovation {
  id: string;
  challengeTitle: string;
  challengeDesc: string;
  solutionTitle: string;
  solutionDesc: string;
  techSpecs: string[];
  icon: string;
}

export interface Commodity {
  id: string;
  name: string;
  latinName: string;
  category: 'fase1' | 'fase2';
  tagline: string;
  description: string;
  harvestPeriod: string;
  marketPotential: string;
  ecoBenefit: string;
  image: string;
  features: string[];
}

export interface PartnerRole {
  title: string;
  entity: string;
  color: string;
  icon: string;
  responsibilities: string[];
}

export interface RABItem {
  id: number;
  category: 'Persiapan & Infrastruktur' | 'Teknologi Energi & Air' | 'Agrikultur & Bibit' | 'Operasional & Manpower' | 'Cadangan';
  description: string;
  cost: number;
  percentage: number;
  specification: string;
}

export interface RoadmapStage {
  stage: string;
  title: string;
  duration: string;
  description: string;
  deliverables: string[];
  status: 'Complete' | 'In Progress' | 'Planned';
}

export interface MultiYearMilestone {
  year: string;
  title: string;
  description: string;
  badge: string;
}

export interface StandardBook {
  bookNo: string;
  title: string;
  description: string;
  code: string;
}

export interface DocumentCode {
  code: string;
  name: string;
  category: string;
}

export const companyInfo = {
  name: "PT ARKA NAGA WULENG TANETE",
  shortName: "PT ARKA",
  motto: "SATU PELURU HARAPAN",
  projectName: "Proyek Pengembangan Kawasan Agroforestri Terpadu Berbasis Konservasi, Digitalisasi, dan Energi Terbarukan",
  programName: "Master Development Plan 2026–2036",
  programSubtitle: "Kawasan Agroforestri Terpadu Berbasis Konservasi, Digitalisasi, dan Energi Terbarukan",
  projectVision: "ARKA SMART AGROFORESTRY & HILL ECOSYSTEM DEVELOPMENT",
  tagline: "Membangun masa depan rempah dunia dari akar yang kuat di wilayah Sulawesi.",
  headline: "Pengelolaan Lahan Agroforestri Multistrata Lereng 60° Berbasis PLTS Off-Grid & Pompanisasi Vertikal",
  location: "Wilayah Sulawesi, Indonesia",
  projectSize: "1.5 Hektar (Kawasan Percontohan)",
  standardYear: "2026",
  totalInvestment: 271700000,
  formattedInvestment: "Rp 271,7 Juta",
  vision: "Menjadi Model Nasional Pengelolaan Lahan Lereng Berkelanjutan yang Mengintegrasikan Energi Terbarukan, Kesejahteraan Masyarakat Petani, dan Kualitas Rempah Dunia."
};

export const declarationData = {
  title: "Deklarasi 17 Agustus 2026",
  subtitle: "Kemerdekaan Kelompok Tani Hutan Desa (HD)",
  quote: "Setiap langkah di lapangan dicatat. Setiap data menjadi dasar keputusan. Setiap keputusan membawa manfaat bagi masyarakat dan kelestarian alam.",
  whyBuilt: "Proyek ini lahir dari keyakinan bahwa lahan lereng dapat dikelola secara produktif tanpa mengorbankan kelestarian alam. Melalui pendekatan agroforestri, konservasi tanah dan air, pemanfaatan energi terbarukan, serta tata kelola berbasis data, kawasan ini diharapkan menjadi contoh bahwa pembangunan ekonomi dapat berjalan seiring dengan pelestarian lingkungan dan pemberdayaan masyarakat.",
  freedoms: [
    { title: "Dokumentasi Digital", desc: "Kemerdekaan dari pengelolaan yang tidak terdokumentasi" },
    { title: "Sistem Otomatisasi", desc: "Kemerdekaan dari ketergantungan pada pencatatan manual" },
    { title: "Tata Kelola Profesional", desc: "Kemerdekaan menuju sistem manajemen korporat modern" },
    { title: "Nilai Tambah Petani", desc: "Kemerdekaan petani melalui peningkatan kapasitas & nilai tambah komoditas" }
  ]
};

export const multiYearMilestones: MultiYearMilestone[] = [
  { year: "2026", title: "Fondasi Proyek & Digitalisasi", description: "Perampungan pemetaan batas lahan, pembentukan struktur Project Management Book, sistem QR Code, dan inisialisasi master database.", badge: "Fase 0 (Sekarang)" },
  { year: "2027", title: "Infrastruktur & Penanaman", description: "Pemasangan sistem PLTS Off-Grid 5 kWp, jaringan pompa vertikal, terasering anti-erosi, dan penanaman komoditas utama.", badge: "Fase Konstruksi" },
  { year: "2028", title: "Produksi Awal Rempah", description: "Panen perdana Sereh Wangi dan Cabe Jamu fase awal serta optimalisasi irigasi tetes presisi.", badge: "Fase Produksi" },
  { year: "2029", title: "Pengolahan Hasil & Atsiri", description: "Pembangunan unit penyulingan minyak atsiri dan pengolahan pasca-panen rempah grade ekspor.", badge: "Fase Downstream" },
  { year: "2030", title: "Kemitraan Pemerintah & Pasar", description: "Penguatan kerjasama strategis dengan kementerian, pemerintah daerah, serta off-taker pasar internasional.", badge: "Fase Skala Pasar" },
  { year: "2031–2036", title: "Smart Agroforestry Center", description: "Replikasi model ke seluruh Wilayah Sulawesi sebagai pusat pelatihan petani dan studi banding nasional.", badge: "Master Plan 2026-2036" }
];

export const standardBooks: StandardBook[] = [
  { bookNo: "Buku 1", title: "Project Management Book", description: "Dokumen induk tata kelola, filosofi, dan manual operasional proyek.", code: "ARKA-PMB-001" },
  { bookNo: "Buku 2", title: "Master Plan & Site Development", description: "Peta tata guna lahan, zonasi blok, dan tata letak kawasan agroforestri.", code: "ARKA-MP-001" },
  { bookNo: "Buku 3", title: "Detail Engineering Design (DED)", description: "Desain teknis detail instalasi PLTS 5 kWp, perpipaan vertikal, dan terasering.", code: "ARKA-DED-001" },
  { bookNo: "Buku 4", title: "RAB, BoQ & Jadwal Pelaksanaan", description: "Rincian biaya Rp 271.7M, Bill of Quantities, dan timeline eksekusi.", code: "ARKA-RAB-001" },
  { bookNo: "Buku 5", title: "Analisis Finansial & Proposal Investasi", description: "Valuasi proyek, cashflow 10 tahun, NPV, IRR, dan pitch deck investor.", code: "ARKA-FIN-001" },
  { bookNo: "Buku 6", title: "SOP Operasional & Sistem Digital", description: "Prosedur operasional standar, arsitektur QR Code asset, dan dashboard GIS.", code: "ARKA-SOP-001" },
  { bookNo: "Buku 7", title: "Monitoring, Evaluasi & Laporan Berkala", description: "Sistem pengawasan dampak ekologi, audit berkala, dan laporan kinerja.", code: "ARKA-MON-001" }
];

export const documentCodes: DocumentCode[] = [
  { code: "ARKA-MP-001", name: "Master Plan Kawasan", category: "Perencanaan" },
  { code: "ARKA-CT-001", name: "Peta Kontur & GIS Lereng", category: "Survey & Topografi" },
  { code: "ARKA-BLK-001", name: "Pembagian Blok Lahan", category: "Tata Guna Lahan" },
  { code: "ARKA-IRG-001", name: "Sistem Irigasi Vertikal", category: "Infrastruktur Air" },
  { code: "ARKA-SOL-001", name: "PLTS Off-Grid 5 kWp", category: "Energi Terbarukan" },
  { code: "ARKA-QR-001", name: "Sistem Penomoran QR Code", category: "Digitalisasi Aset" }
];

export const keyMetrics: Metric[] = [
  {
    label: "Kemiringan Lahan",
    value: "60°",
    subtext: "Teknik Konservasi Multistrata",
    icon: "mountain"
  },
  {
    label: "Sistem Energi Surya",
    value: "5 kWp",
    subtext: "PLTS Off-Grid Mandiri 100%",
    icon: "sun"
  },
  {
    label: "Luas Area Proyek",
    value: "1.5 Ha",
    subtext: "Kawasan Lereng Produktif",
    icon: "map-pin"
  },
  {
    label: "Total Nilai Investasi",
    value: "Rp 271.7M",
    subtext: "Standar Proyek Tahun 2026",
    icon: "trending-up"
  }
];

export const visionPillars: VisionPillar[] = [
  {
    title: "Konservasi Lereng Multistrata",
    subtitle: "Anti-Erosi & Restorasi Ekosistem",
    description: "Menjaga hutan, menjaga mata air, dan menjaga tanah dengan memanfaatkan perakaran komoditas bertingkat untuk mengikat tanah lereng 60°.",
    icon: "shield-check",
    highlightText: "Mencegah longsor & menjaga kesuburan humus topsoil"
  },
  {
    title: "Sinergi Energi Terbarukan",
    subtitle: "PLTS Off-Grid & Pompanisasi Vertikal",
    description: "Mengintegrasikan pembangkit listrik tenaga surya 5 kWp tanpa emisi dan biaya bahan bakar untuk menggerakkan pompa vertikal presisi.",
    icon: "zap",
    highlightText: "Efisiensi energi 100% ramah lingkungan & bebas biaya solar"
  },
  {
    title: "Tata Kelola & Kesejahteraan",
    subtitle: "Digitalisasi, Transparansi & Kemitraan",
    description: "Perencanaan yang terstruktur, pencatatan berbasis QR Code, dan transparansi untuk membuka lapangan kerja serta meningkatkan pendapatan petani.",
    icon: "users",
    highlightText: "Skema kemitraan berkeadilan & digitalisasi asset"
  }
];

export const techInnovations: TechInnovation[] = [
  {
    id: "slope-conservation",
    challengeTitle: "Tantangan Lereng 60°",
    challengeDesc: "Kemiringan lahan yang sangat curam memicu erosi hebat saat curah hujan tinggi dan menyulitkan pengolahan lahan konvensional.",
    solutionTitle: "Agroforestri Multistrata",
    solutionDesc: "Penataan pola tanam berlapis (Tajuk Atas: Durian, Tajuk Menengah: Kopi/Pala, Tajuk Bawah: Cabe Jamu & Kapulaga, Penutup Tanah: Sereh Wangi) yang saling memperkuat struktur lereng.",
    techSpecs: [
      "Perakaran dalam Durian & Kopi sebagai tiang pancang alami",
      "Rumpun Sereh Wangi penahan aliran limpasan permukaan (runoff)",
      "Peningkatan retensi kelembaban tanah hingga 40%"
    ],
    icon: "layers"
  },
  {
    id: "plts-vertikal",
    challengeTitle: "Defisit Air di Ketinggian",
    challengeDesc: "Lokasi di atas bukit mengalami krisis pasokan air saat musim kemarau serta ketiadaan jaringan listrik PLN di area elevasi tinggi.",
    solutionTitle: "PLTS 5 kWp & Irigasi Vertikal",
    solutionDesc: "Sistem daya surya mandiri 5 kWp menggerakkan submersible pump head tinggi untuk mentransfer air secara vertikal ke tandon puncak hill-top storage.",
    techSpecs: [
      "Panel Surya Monokristalin Efficiency high-grade 5 kWp",
      "Pompa Vertikal Head 80m dengan controller otomatis",
      "Irigasi Tetes Presisi (Drip Irrigation) hemat air 65%"
    ],
    icon: "droplets"
  }
];

export const commodities: Commodity[] = [
  {
    id: "cabe-jamu",
    name: "Cabe Jamu",
    latinName: "Piper retrofractum",
    category: "fase1",
    tagline: "Bahan Baku Farmasi & Jamu Ekspor Utama",
    description: "Tanaman rempah merambat unggulan yang membutuhkan tiang ajir vertikal di lereng. Berfungsi sebagai komoditas utama bernilai ekonomi tinggi untuk industri herbal & ekspor Asia/Eropa.",
    harvestPeriod: "Panen Mulai Bulan ke-10 (Produktif 10-15 Tahun)",
    marketPotential: "Tinggi - Permintaan pasar farmasi & herbal ekspor masif",
    ecoBenefit: "Kanopi merambat membantu peneduhan & kelembaban tanah",
    image: "/images/cabe-jamu.png",
    features: [
      "Komoditas Utama Fase 1",
      "Kebutuhan pasar ekspor Jepang & Eropa",
      "Sangat cocok ditanam merambat pada tiang lereng",
      "Harga stabil & daya simpan kering sangat tahan lama"
    ]
  },
  {
    id: "kapulaga-india",
    name: "Kapulaga India",
    latinName: "Elettaria cardamomum",
    category: "fase1",
    tagline: "Rempah Termahal Ke-3 di Dunia",
    description: "Varietas unggulan kapulaga hijau yang tumbuh sangat optimal pada iklim mikro lereng lembab di bawah naungan pohon agroforestri.",
    harvestPeriod: "Panen Mulai Bulan ke-12 s/d 14",
    marketPotential: "Sangat Tinggi - Nilai jual rempah premium per kg tinggi",
    ecoBenefit: "Mencegah penguapan tanah & menjaga microclimate lereng",
    image: "/images/kapulaga-india.png",
    features: [
      "Rempah Termahal Ke-3 Dunia",
      "Hasil panen bernilai jual tinggi per kilogram",
      "Cocok pada naungan lembab lereng pegunungan",
      "Permintaan industri kuliner & minyak atsiri dunia"
    ]
  },
  {
    id: "sereh-wangi",
    name: "Sereh Wangi",
    latinName: "Cymbopogon nardus",
    category: "fase1",
    tagline: "Minyak Atsiri & Penahan Erosi Utama",
    description: "Tanaman berakar serabut sangat padat yang ditanam pada kontur terasering terdepan untuk mengikat tanah lereng 60° secara langsung.",
    harvestPeriod: "Panen Cepat 6–8 Bulan (Panen Ulang Tiap 3 Bulan)",
    marketPotential: "Cepat Cashflow - Bahan baku minyak atsiri & kosmetik",
    ecoBenefit: "Akar serabut lebat mengunci topsoil dari ancaman longsor",
    image: "/images/sereh-wangi.png",
    features: [
      "Penahan Erosi Lereng 60° Utama",
      "Siklus panen cepat 6-8 bulan pertama",
      "Bahan baku penyulingan minyak atsiri (Citronella Oil)",
      "Cashflow awal tercepat untuk pendukung operasional"
    ]
  },
  {
    id: "durian-kopi-pala",
    name: "Durian Montong, Kopi & Pala",
    latinName: "Durio zibethinus & Coffea sp.",
    category: "fase2",
    tagline: "Tajuk Pelindung & Diversifikasi Nilai Tinggi",
    description: "Tanaman tajuk tinggi dan menengah yang ditanam pada Tahun ke-2 sebagai pilar investasi jangka panjang, penaung tanaman rempah, dan produk ekspor bernilai tambah tinggi.",
    harvestPeriod: "Tahun ke-3 s/d ke-5 (Investasi Jangka Panjang)",
    marketPotential: "Sangat Besar - Komoditas buah & rempah eksklusif",
    ecoBenefit: "Akar tunggang dalam sebagai jangkar alami lereng bukit",
    image: "/images/durian-kopi.png",
    features: [
      "Tanaman Tajuk Atas & Menengah (Multistrata)",
      "Durian Montong bernilai ekonomi buah sangat tinggi",
      "Kopi & Pala sebagai rempah ekspor berkelanjutan",
      "Jengkol & Kunyit sebagai pelindung tanah dasar"
    ]
  }
];

export const partnershipRoles: PartnerRole[] = [
  {
    title: "PT ARKA NAGA WULENG TANETE",
    entity: "Pengelola & Off-Taker Ekspor",
    color: "emerald",
    icon: "building-2",
    responsibilities: [
      "Manajemen operasional & pendampingan teknis agroforestri profesional",
      "Investasi penyediaan teknologi PLTS Off-Grid 5 kWp & Pompa Vertikal",
      "Jaminan off-taker (penyerapan hasil panen) & akses rantai pasok ekspor global",
      "Penerapan sistem digital QR Code & Master Book standar proyek 2026"
    ]
  },
  {
    title: "BUMDes / Kelompok Tani HD",
    entity: "Mitra Kelembagaan Desa",
    color: "amber",
    icon: "landmark",
    responsibilities: [
      "Koordinasi kelembagaan tingkat desa & Kemerdekaan Kelompok Tani HD",
      "Pengawasan operasional lapangan dan mediation sosial masyarakat",
      "Pengelolaan dana bagi hasil desa untuk pembangunan infrastruktur lokal",
      "Integrasi program ketahanan pangan & ekonomi desa"
    ]
  },
  {
    title: "Masyarakat Petani",
    entity: "Pemilik Lahan & Tenaga Ahli Budidaya",
    color: "stone",
    icon: "sprout",
    responsibilities: [
      "Penyediaan hak guna lahan lereng 60° (1.5 Hektar proyek awal)",
      "Tenaga kerja utama pengelolaan & perawatan tanaman harian",
      "Penerima porsi bagi hasil terbesar dari keuntungan panen komoditas",
      "Peningkatan kapasitas lewat pelatihan di ARKA Smart Agroforestry Center"
    ]
  }
];

export const rabItems: RABItem[] = [
  {
    id: 1,
    category: "Persiapan & Infrastruktur",
    description: "Persiapan Lahan & Land Clearing (Terasering Lereng 60°)",
    cost: 25000000,
    percentage: 9.2,
    specification: "Pembersihan semak, pemetaan kontur GIS (ARKA-CT-001), pembuat galengan terasering anti-erosi"
  },
  {
    id: 2,
    category: "Teknologi Energi & Air",
    description: "Sistem PLTS Off-Grid Mandiri 5 kWp (ARKA-SOL-001)",
    cost: 65000000,
    percentage: 23.9,
    specification: "Solar panel 5 kWp monokristalin, inverter hybrid, battery storage capacity & mounting frame"
  },
  {
    id: 3,
    category: "Teknologi Energi & Air",
    description: "Sistem Pompanisasi Vertikal & Distribusi Irigasi Tetes (ARKA-IRG-001)",
    cost: 45000000,
    percentage: 16.6,
    specification: "Submersible pump 80m head, tandon elevasi puncak 5000L, perpipaan & drip emitter 1.5 Ha"
  },
  {
    id: 4,
    category: "Agrikultur & Bibit",
    description: "Pengadaan Bibit Utama (Cabe Jamu, Kapulaga India, Sereh Wangi)",
    cost: 35000000,
    percentage: 12.9,
    specification: "Bibit sertifikasi unggulan: 3.500 stik Cabe Jamu, 2.000 polibag Kapulaga, rumpun Sereh"
  },
  {
    id: 5,
    category: "Agrikultur & Bibit",
    description: "Bibit Diversifikasi (Durian Montong, Kopi, Pala, Jengkol, Kunyit)",
    cost: 15000000,
    percentage: 5.5,
    specification: "Bibit tajuk atas & menengah untuk persiapan penanaman intercropping Fase 2"
  },
  {
    id: 6,
    category: "Agrikultur & Bibit",
    description: "Pupuk Organik, Dasaran Tanam & Nutrisi Hayati (Fase Awal)",
    cost: 12000000,
    percentage: 4.4,
    specification: "Pupuk kandang terfermentasi 15 ton, pembenah tanah humat, agen hayati Trichoderma"
  },
  {
    id: 7,
    category: "Persiapan & Infrastruktur",
    description: "Sarana Pendukung (Ajir Panjat, Pagar Keliling, Gudang Peralatan)",
    cost: 10000000,
    percentage: 3.7,
    specification: "Ajir kayu keras 3.500 unit, pagar kawat keliling lahan, shelter saung & gudang mini"
  },
  {
    id: 8,
    category: "Operasional & Manpower",
    description: "Tenaga Kerja & Operasional Pengelolaan Tahun ke-1",
    cost: 40000000,
    percentage: 14.7,
    specification: "Upah tenaga kerja penanaman & perawatan berkala 12 bulan, pengawasan agronomi"
  },
  {
    id: 9,
    category: "Cadangan",
    description: "Biaya Tak Terduga & Dana Darurat (Contingency 10%)",
    cost: 24700000,
    percentage: 9.1,
    specification: "Dana cadangan mitigasi cuaca ekstrem, penanganan hama awal, & kontingensi operasional"
  }
];

export const roadmapStages: RoadmapStage[] = [
  {
    stage: "Tahap A",
    title: "Feasibility Study & Analisis Lahan",
    duration: "Bulan 1",
    description: "Studi kelayakan teknis topografi 60°, uji sampel tanah laboratorium, pengukuran debit air, dan studi proyeksi harga rempah pasar ekspor.",
    deliverables: [
      "Dokumen Laporan Feasibility Study",
      "Hasil Uji Laboratorium Kesuburan Tanah",
      "Rekomendasi Agronomi & Varietas Unggul"
    ],
    status: "Complete"
  },
  {
    stage: "Tahap B",
    title: "Engineering Design & Master Plan",
    duration: "Bulan 1 - 2",
    description: "Perancangan teknis detail layout terasering, pemetaan kontur GIS (ARKA-CT-001), desain kapasitas PLTS 5 kWp, dan spesifikasi pompanisasi vertikal.",
    deliverables: [
      "Peta Kontur & Land Use GIS 1.5 Ha",
      "Blue Print Teknik PLTS & Pompanisasi Vertikal",
      "Desain Pola Tanam Multistrata"
    ],
    status: "In Progress"
  },
  {
    stage: "Tahap C",
    title: "Financial Modeling & Valuasi",
    duration: "Bulan 2",
    description: "Penyusunan Rincian Anggaran Biaya (RAB) Standar 2026, Bill of Quantities (BoQ), proyeksi cash flow 10 tahun, perhitungan NPV, IRR, dan Break-Even Point (BEP).",
    deliverables: [
      "Tabel RAB Standar Proyek 2026 (Rp 271.7 Juta)",
      "Model Keuangan Proyeksi Cashflow 10 Tahun",
      "Analisis Kelayakan Finansial (NPV, IRR, Payback)"
    ],
    status: "Planned"
  },
  {
    stage: "Tahap D",
    title: "Investor Package & Project Management Book",
    duration: "Bulan 3+",
    description: "Penerbitan 7 Dokumen Induk resmi (Project Management Book, Master Plan, SOP Digital QR Code), pitch deck investor, dan launching groundbreaking.",
    deliverables: [
      "Dokumen Induk Buku 1 s/d Buku 7",
      "Executive Summary & Pitch Deck Investor",
      "MoU Kemitraan Tripartit (PT ARKA, BUMDes, Petani HD)"
    ],
    status: "Planned"
  }
];
