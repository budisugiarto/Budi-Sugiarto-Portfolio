export const profileIdentity = {
  name: 'Budi Sugiarto',
  email: 'budisugiartofoam@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/budi-sugiarto-a1691518b',
  cvUrl: '/assets/aistudio/Profile_d3dfb689.pdf',
  location: 'Jakarta Metropolitan Area · Incoming NTU Singapore',
  themeHeadline: 'From Opportunity to Impact',
  themeSubtitle: 'A Journey of Learning, Technology, and Contribution',
  shortRole: 'Digital Transformation Practitioner · Incoming M.Sc. Blockchain, NTU ’27',
  heroEyebrow: 'Publikasi · Karir Industri · Share Teknologi',
  heroSummary:
    'Praktisi transformasi digital dan komunikasi korporat dengan 8 tahun pengalaman di ekosistem United Tractors, lulusan Software Engineering UGM, dan penerima beasiswa LPDP untuk M.Sc. Blockchain di NTU Singapore ’27.',
  footerTagline: 'Publikasi · Karir · Share Teknologi · M.Sc. Blockchain NTU ’27',
  credentials: [
    {
      label: 'Publikasi & Riset',
      value: 'Paper VR · UGM 2026',
      detail: 'Riset sistem tur pameran virtual Unreal Engine 5.7 & pengujian UAT',
    },
    {
      label: 'Rekam Jejak Karir',
      value: '8 Tahun · United Tractors',
      detail: 'Transformasi digital, Executive Dashboard, merek & edukasi vokasi SOBAT',
    },
    {
      label: 'Teknologi & Produk',
      value: 'VR · IoT · Blockchain',
      detail: 'UGMVerse, keterlibatan UTGRID, Digital Signage & konsep Money Tracker DLT',
    },
    {
      label: 'Riset Pascasarjana',
      value: 'M.Sc. Blockchain · NTU ’27',
      detail: 'Nanyang Technological University · LPDP Fully Funded (Intake Aug 2027)',
    },
  ],
  portalTracks: [
    {
      id: 'publications',
      trackCode: 'Track 01 · Publikasi & Riset',
      theme: 'sage' as const,
      title: 'Publikasi Ilmiah & Kajian Blockchain',
      description:
        'Dokumentasi riset terapan Unreal Engine di Sekolah Vokasi UGM (2026) serta analisis peluang dan batasan Distributed Ledger Technology (DLT) untuk keandalan data.',
      highlights: [
        'Paper VR Virtual Exhibition Tour (GDLC & UAT)',
        'Matriks Peluang vs. Limitasi Blockchain',
        'Riset Integritas Data · NTU Singapore ’27',
      ],
      href: '/journal#vr-exhibition-ugm',
      linkLabel: 'Buka publikasi & jurnal',
    },
    {
      id: 'career',
      trackCode: 'Track 02 · Karir & Sistem Korporat',
      theme: 'forest' as const,
      title: 'Portfolio of Impact · 8 Tahun Industri',
      description:
        'Kepemimpinan proyek digital dan komunikasi strategis di ekosistem United Tractors—memadukan revitalisasi web, dashboard eksekutif, pelaporan korporat, dan program vokasi.',
      highlights: [
        'Website Revitalization & Executive Dashboard Direksi',
        'Digital Signage Management · 100% sinkronisasi',
        'Program SOBAT · 1.700+ sekolah & 25.000+ penerima',
      ],
      href: '/experience',
      linkLabel: 'Lihat rekam jejak karier',
    },
    {
      id: 'tech-sharing',
      trackCode: 'Track 03 · Share Teknologi',
      theme: 'paper' as const,
      title: 'Arsitektur, Pipeline & Konsep Produk',
      description:
        'Berbagi catatan teknis dan pembelajaran implementasi—mulai dari pipeline 3D real-time menuju Oculus Quest 2, sistem IoT/UTGRID, hingga rancangan aplikasi keuangan berbasis DLT.',
      highlights: [
        'Pipeline SketchUp → Twinmotion → Datasmith → UE 5.7',
        'Keterlibatan dashboard & solusi IoT UTGRID',
        'Konsep Money Tracker berbasis Blockchain (DLT)',
      ],
      href: '/portfolio',
      linkLabel: 'Jelajahi karya teknologi',
    },
  ],
  portalShowcase: [
    {
      id: 'publications',
      title: 'Publikasi Riset VR UGM',
      meta: 'Paper & GDLC',
      href: '/journal#vr-exhibition-ugm',
      image: '/images/studio-riset.jpg',
      alt: 'Visualisasi riset sistem pameran virtual berbasis Unreal Engine UGM',
    },
    {
      id: 'career',
      title: 'Portfolio of Impact UT',
      meta: '8 Tahun Industri',
      href: '/experience',
      image: '/images/studio-produk.jpg',
      alt: 'Rekam jejak transformasi digital dan komunikasi korporat United Tractors',
    },
    {
      id: 'tech-sharing',
      title: 'Arsitektur VR, IoT & DLT',
      meta: 'Share Teknologi',
      href: '/portfolio',
      image: '/images/studio-teknologi.jpg',
      alt: 'Arsitektur teknologi Unreal Engine 5.7, UTGRID, dan konsep DLT',
    },
    {
      id: 'contribution',
      title: 'Agenda Blockchain NTU ’27',
      meta: 'Riset & Kontribusi',
      href: '/contribution',
      image: '/images/dark-wall.jpg',
      alt: 'Agenda studi M.Sc. Blockchain NTU Singapore dan kontribusi Indonesia',
    },
  ],
  homeMetrics: [
    {
      id: 'tenure',
      target: 8,
      suffix: '+',
      label: 'Year Career Digital Transformation',
    },
    {
      id: 'projects',
      target: 6,
      suffix: '+',
      label: 'Project',
    },
    {
      id: 'awards',
      target: 6,
      suffix: '+',
      label: 'Recognitions',
    },
  ],
  capabilityLogos: [
    {
      id: 'sketchup',
      name: 'SketchUp Pro',
      proof: 'Pemodelan arsitektur ruang pameran 3D · UGMVerse',
      href: '/portfolio/ugmverse',
    },
    {
      id: 'unreal',
      name: 'Unreal Engine',
      proof: 'Real-time VR Engine 5.7 & interaksi GDLC · UGMVerse',
      href: '/portfolio/ugmverse',
    },
    {
      id: 'twinmotion',
      name: 'Twinmotion',
      proof: 'Eksplorasi tata cahaya & material spasial · Riset VR UGM',
      href: '/portfolio/ugmverse',
    },
    {
      id: 'web3',
      name: 'Web3 & DLT',
      proof: 'Riset integritas data & konsep Money Tracker · NTU ’27',
      href: '/contribution',
    },
    {
      id: 'ai',
      name: 'Generative AI',
      proof: 'Gemini Student Certification & otomasi riset akademik',
      href: '/journal',
    },
    {
      id: 'vr',
      name: 'Meta Quest',
      proof: 'Pengujian kenyamanan UAT pada headset Oculus Quest 2',
      href: '/portfolio/ugmverse',
    },
    {
      id: 'react',
      name: 'React & Next.js',
      proof: 'Revitalisasi Website Korporat & Executive Dashboard UT',
      href: '/portfolio/website-revitalization',
    },
    {
      id: 'iot',
      name: 'IoT & UTGRID',
      proof: 'Visualisasi data operasional UTGRID & Digital Signage',
      href: '/portfolio/utgrid',
    },
  ],
  researchAgenda: {
    label: 'Agenda Riset · NTU Singapore (Aug 2027)',
    program: 'Master of Science in Blockchain',
    funding: 'LPDP Fully Funded · Incoming Intake 2 August 2027',
    summary:
      'Memperdalam riset Distributed Ledger Technology untuk menjembatani sistem enterprise dengan tata kelola data yang dapat diverifikasi.',
    directions: [
      {
        title: 'Data Integrity & Verifiable Systems',
        detail: 'Memastikan validitas data dari hulu hingga pencatatan kriptografis lintas sistem.',
      },
      {
        title: 'Smart Contract Governance & Auditability',
        detail: 'Mengevaluasi aturan bisnis deterministik beserta kepatuhan audit dan regulasi.',
      },
      {
        title: 'Enterprise & Vocational Tech Transfer',
        detail: 'Menerjemahkan riset global NTU ke solusi praktis industri dan literasi talenta digital.',
      },
    ],
    href: '/contribution',
    ctaLabel: 'Buka Contribution Blueprint',
  },
  homeTechNotes: [
    {
      tag: 'Publikasi Ilmiah · 2026',
      title: 'Development of a VR-Based Virtual Exhibition Tour System Using Unreal Engine (UGM)',
      summary:
        'Studi terapan merancang ruang pameran virtual Sekolah Vokasi UGM dengan Unreal Engine 5.7, Oculus Quest 2, metode GDLC, dan validasi UAT.',
      ctaLabel: 'Baca publikasi',
      href: '/journal#vr-exhibition-ugm',
    },
    {
      tag: 'Catatan Teknologi · VR & GDLC',
      title: 'Dari Aset CAD ke Real-Time VR: Pipeline SketchUp, Twinmotion, Datasmith & UE 5.7',
      summary:
        'Berbagi arsitektur konversi model 3D, optimasi frame rate headset VR mandiri, dan struktur evaluasi User Acceptance Testing.',
      ctaLabel: 'Baca catatan teknologi',
      href: '/journal#pipeline-vr-unreal-gdlc',
    },
    {
      tag: 'Catatan Teknologi · DLT',
      title: 'Peluang & Keterbatasan Blockchain untuk Integritas Data: Pelajaran dari Konsep Money Tracker',
      summary:
        'Membedah di mana kriptografi & distributed ledger memberi nilai nyata—serta di mana batas “garbage in, garbage out” dan biaya komputasi harus diantisipasi.',
      ctaLabel: 'Baca analisis DLT',
      href: '/journal#dlt-integrity-opportunities-limits',
    },
    {
      tag: 'Sistem Korporat · Enterprise',
      title: 'Menyelaraskan Revitalisasi Website, UTGRID & Digital Signage di Ekosistem United Tractors',
      summary:
        'Bagaimana tata kelola konten, arsitektur informasi, dan dashboard eksekutif disatukan dalam transformasi komunikasi digital perusahaan.',
      ctaLabel: 'Lihat studi proyek',
      href: '/portfolio/website-revitalization',
    },
  ],
  threeQuestions: [
    {
      question: 'Publikasi & Riset',
      answer:
        'Menghasilkan karya ilmiah VR di UGM (2026) dan mempersiapkan riset M.Sc. Blockchain di NTU Singapore untuk sistem data yang transparan dan terverifikasi.',
      href: '/journal',
      cta: 'Lihat publikasi & catatan',
    },
    {
      question: 'Karir & Sistem Korporat',
      answer:
        'Delapan tahun mengelola komunikasi korporat, revitalisasi website, Executive Dashboard, UTGRID, serta program edukasi vokasi SOBAT (1.700+ sekolah).',
      href: '/experience',
      cta: 'Lihat Portfolio of Impact',
    },
    {
      question: 'Share Teknologi & Blueprint',
      answer:
        'Berbagi rancangan pipeline Unreal Engine 5.7, tata kelola sistem digital, kajian peluang vs. limitasi DLT, serta roadmap kontribusi Indonesia.',
      href: '/contribution',
      cta: 'Baca blueprint kontribusi',
    },
  ],
};

export const personalStory = {
  intro:
    'Kesempatan tidak selalu datang dari kondisi yang sempurna. Terkadang, kesempatan justru tumbuh dari kemauan untuk mencoba, belajar, dan memanfaatkan apa yang tersedia.',
  paragraphs: [
    'Saya tumbuh dalam keluarga sederhana—dengan Bapak yang menjalani pekerjaan terkait limbah styrofoam dan Ibu yang berjualan makanan ringan. Dari keseharian itu saya belajar tentang rasa cukup, kerja keras, dan menghargai setiap peluang kecil tanpa kehilangan rasa ingin tahu.',
    'Semasa menempuh pendidikan di SMK Negeri 7 Jakarta, ketertarikan pada teknologi, kreativitas, dan lingkungan mendorong saya terlibat aktif dalam kegiatan pengolahan limbah styrofoam, pameran, serta kompetisi inovasi—hingga dipercaya menjadi salah satu perwakilan inovasi lingkungan DKI Jakarta.',
    'Nilai tersebut terus terbawa saat memasuki dunia profesional di lingkungan United Tractors dan menempuh pendidikan tinggi di Universitas Gadjah Mada sambil bekerja penuh waktu. Setiap tahap bukan semata pencapaian pribadi, melainkan amanah untuk terus belajar dan memberi manfaat balik.',
  ],
  values: [
    {
      title: 'Rasa Cukup & Konsistensi',
      detail: 'Tetap berpijak pada kenyataan, menjaga komitmen hingga selesai (a promise to finish) meski di tengah beban kerja dan studi.',
    },
    {
      title: 'Pembelajaran Lintas Disiplin',
      detail: 'Menggabungkan kepekaan komunikasi dan kebutuhan manusia dengan ketelitian rekayasa perangkat lunak.',
    },
    {
      title: 'Teknologi yang Bermanfaat Nyata',
      detail: 'Menggunakan teknologi—mulai dari VR, dashboard operasional, hingga blockchain—untuk menjawab masalah nyata, bukan sekadar mengikuti tren.',
    },
  ],
};

export const educationTimeline = [
  {
    period: 'SMK',
    institution: 'SMK Negeri 7 Jakarta',
    track: 'Pendidikan Awal · Fondasi dan Eksplorasi',
    valueHighlighted: 'Fondasi dan eksplorasi',
    summary:
      'Menumbuhkan ketertarikan pada teknologi, kreativitas, dan lingkungan melalui pengolahan limbah styrofoam, pameran karya, hingga menjadi perwakilan inovasi lingkungan DKI Jakarta.',
    reflection: 'Langkah awal belajar bahwa keterbatasan kondisi tidak menghalangi kemauan mencoba.',
    journalSlug: 'from-smk-to-ugm',
    tags: ['Inovasi Lingkungan', 'Pengolahan Styrofoam', 'DKI Jakarta'],
  },
  {
    period: '2021',
    institution: 'United Tractors Inspiring Youth Scholarship',
    track: 'Beasiswa · Kesempatan Pendidikan',
    valueHighlighted: 'Kesempatan pendidikan',
    summary:
      'Memperoleh dukungan beasiswa kepemimpinan dan prestasi di lingkungan United Tractors yang membuka jalan menuju bangku perkuliahan.',
    reflection: 'Pintu kepercayaan yang mengubah arah pendidikan dan tanggung jawab masa depan.',
    journalSlug: 'the-opportunity-that-changed-my-life',
    tags: ['UT Inspiring Youth', 'Beasiswa Prestasi'],
  },
  {
    period: '2021–2026',
    institution: 'D4 Teknologi Rekayasa Perangkat Lunak, Universitas Gadjah Mada (UGM)',
    track: 'Sarjana Terapan · Konsistensi dan Pembelajaran',
    valueHighlighted: 'Konsistensi dan pembelajaran',
    summary:
      'Menjalani perkuliahan Computer Software Engineering di Sekolah Vokasi UGM secara penuh komitmen sambil tetap menjalankan tanggung jawab profesional di Jakarta.',
    reflection: 'Ritme kerja di siang hari dan kuliah rekayasa perangkat lunak di malam hari melatih ketahanan.',
    journalSlug: 'working-while-studying',
    tags: ['Software Engineering', 'Kuliah Sambil Bekerja', 'VR & Web/API'],
  },
  {
    period: '2026',
    institution: 'Lulus Universitas Gadjah Mada — IPK 3,52',
    track: 'Kelulusan · Menuntaskan Komitmen',
    valueHighlighted: 'Menuntaskan komitmen',
    summary:
      'Menyelesaikan gelar Bachelor of Applied Science (B.ASc.) dengan IPK 3,52 beserta publikasi riset sistem tur pameran virtual berbasis Unreal Engine (UGMVerse).',
    reflection: 'Membuktikan janji pada diri sendiri untuk menuntaskan apa yang sudah dimulai.',
    journalSlug: 'a-promise-to-finish',
    tags: ['B.ASc. TRPL', 'IPK 3,52', 'Publikasi Ilmiah VR'],
  },
  {
    period: '2026',
    institution: 'Penerima Beasiswa LPDP',
    track: 'Amanah Negara · Kesempatan Melanjutkan Kontribusi',
    valueHighlighted: 'Kesempatan melanjutkan kontribusi',
    summary:
      'Ditetapkan sebagai Awardee Beasiswa LPDP (Fully Funded) untuk memperdalam kapabilitas teknologi terpercaya dan membawanya kembali bagi transformasi digital Indonesia.',
    reflection: 'Amanah publik yang menuntut kejujuran arah riset dan rencana kontribusi nyata.',
    journalSlug: 'the-journey-to-lpdp',
    tags: ['LPDP Fully Funded', 'Komitmen Indonesia'],
  },
  {
    period: '2027',
    institution: 'Nanyang Technological University (NTU), Singapore',
    track: 'Rencana Studi Pascasarjana · Pengembangan Keahlian Global',
    valueHighlighted: 'Pengembangan keahlian global',
    summary:
      'Melanjutkan studi Master of Science in Blockchain (intake 2 Agustus 2027) dengan fokus pada Distributed Ledger Technology, tata kelola data, dan sistem digital terpercaya.',
    reflection: 'Menyiapkan lompatan dari pendidikan vokasi Indonesia ke riset teknologi terpercaya global.',
    journalSlug: 'from-ugm-to-ntu',
    tags: ['M.Sc. Blockchain', 'Intake 2 Aug 2027', 'Blockchain & DLT'],
  },
];

export const professionalImpactAreas = [
  {
    area: 'Corporate Communication',
    focus: 'Pengelolaan komunikasi dan identitas perusahaan',
    detail:
      'Menjaga konsistensi narasi strategis perusahaan di berbagai kanal internal maupun eksternal bersama tim lintas fungsi.',
  },
  {
    area: 'Brand Identity',
    focus: 'Pedoman logo, uniform branding, dan pengelolaan aset merek',
    detail:
      'Mengawasi kepatuhan implementasi pedoman visual korporat, aset merek, dan standar kualitas presentasi perusahaan.',
  },
  {
    area: 'Digital Communication',
    focus: 'Website revitalization dan digital signage management',
    detail:
      'Memimpin peremajaan website korporat United Tractors serta sinkronisasi distribusi konten digital signage operasional.',
  },
  {
    area: 'Technology & Innovation',
    focus: 'Keterlibatan dalam pengembangan solusi digital dan UTGRID',
    detail:
      'Berkolaborasi membangun Executive Dashboard Board of Directors serta solusi dashboard dan IoT melalui inisiatif UTGRID.',
  },
  {
    area: 'CSR & Education',
    focus: 'Program SOBAT dan dukungan pendidikan vokasi',
    detail:
      'Berkontribusi dalam program sosial dan pendidikan vokasi (Sekolah Binaan United Tractors / SOBAT) yang menjangkau ribuan penerima manfaat.',
  },
  {
    area: 'Corporate Projects',
    focus: 'Annual Report, Public Expose, serta berbagai kegiatan korporasi',
    detail:
      'Anggota tim penyusun Annual & Sustainability Report (2019–2026) serta koordinator pelaksanaan RUPS / AGMS dan Public Expose.',
  },
];

export const impactMetrics = [
  {
    label: 'Jangkauan Program SOBAT',
    value: '1.700+ Sekolah',
    detail: 'Cakupan sekolah vokasi dalam program SOBAT yang pernah disosialisasikan bersama tim CSR & Pendidikan UT.',
  },
  {
    label: 'Skala Penerima Manfaat',
    value: '25.000+ Penerima',
    detail: 'Penerima manfaat ekosistem Program SOBAT dalam inisiatif kolaboratif pendidikan vokasi.',
  },
  {
    label: 'Komunikasi Visual Digital',
    value: '100% Sinkronisasi',
    detail: 'Capaian keterpaduan distribusi konten pada pengelolaan sistem Digital Signage komunikasi internal.',
  },
  {
    label: 'Perjalanan Profesional',
    value: '8 Tahun',
    detail: 'Pengabdian dan kolaborasi profesional di ekosistem PT Global Service Indonesia & United Tractors (2018–sekarang).',
  },
];

export type ProjectCategory =
  | 'Riset & VR'
  | 'Produk & IoT'
  | 'Ide Blockchain'
  | 'Komunikasi Korporat';

export type PortfolioProject = {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  format: string;
  status: string;
  role: string;
  featuredOnHome?: boolean;
  homeSummary: string;
  homeOutcomeLabel: string;
  homeOutcome: string;
  stack?: string[];
  methodology?: string[];
  gdlcSteps?: Array<{ stage: string; detail: string }>;
  uatSummary?: string;
  challenge: string;
  purpose: string;
  approach: string;
  result: string;
  learnings: string;
};

export const projects: PortfolioProject[] = [
  {
    slug: 'ugmverse',
    title: 'UGMVerse — VR Virtual Tour Exhibition',
    summary:
      'Sistem tur pameran virtual imersif berbasis Virtual Reality menggunakan Unreal Engine 5.7 dan Oculus Quest 2 di Sekolah Vokasi Universitas Gadjah Mada.',
    category: 'Riset & VR',
    format: 'Studi Kasus Utama · UGM',
    status: 'Selesai & Terpublikasi (2026)',
    role: 'Peneliti & Pengembang Utama (B.ASc. UGM)',
    featuredOnHome: true,
    homeSummary:
      'Merancang tur pameran virtual interaktif di Sekolah Vokasi UGM menggunakan Unreal Engine 5.7, SketchUp Pro, Twinmotion, Datasmith, dan Oculus Quest 2.',
    homeOutcomeLabel: 'Hasil & Publikasi',
    homeOutcome:
      'Aplikasi VR teruji melalui UAT menggunakan metode GDLC serta terbit sebagai publikasi ilmiah resmi UGM.',
    stack: ['Unreal Engine 5.7', 'SketchUp Pro', 'Twinmotion', 'Datasmith', 'Oculus Quest 2'],
    methodology: ['GDLC (Game Development Life Cycle)', 'User Acceptance Testing (UAT)', '3D Spatial Modeling'],
    gdlcSteps: [
      {
        stage: 'Initiation & Pre-Production',
        detail: 'Identifikasi kebutuhan pameran Sekolah Vokasi UGM, pemetaan skenario eksplorasi, serta pemodelan objek dan ruang 3D di SketchUp Pro dan Twinmotion.',
      },
      {
        stage: 'Production & Datasmith Pipeline',
        detail: 'Ekspor aset presisi melalui Datasmith ke Unreal Engine 5.7, tata cahaya interaktif, dan integrasi mekanik navigasi VR untuk Oculus Quest 2.',
      },
      {
        stage: 'Testing (UAT) & Release',
        detail: 'Uji implementasi perangkat Oculus Quest 2, validasi fungsi serta kenyamanan pengguna melalui User Acceptance Testing (UAT), hingga dokumentasi dan publikasi.',
      },
    ],
    uatSummary:
      'Pengujian User Acceptance Testing (UAT) dilakukan terhadap alur navigasi ruang pameran, interaksi objek karya, kenyamanan tampilan pada headset Oculus Quest 2, dan stabilitas sistem sebelum dokumentasi akhir dan publikasi karya ilmiah.',
    challenge:
      'Pameran karya akademik dan prototipe fisik di Sekolah Vokasi UGM memiliki keterbatasan waktu, ruang, serta aksesibilitas bagi pengunjung jarak jauh.',
    purpose:
      'Menghadirkan sistem pameran virtual 3D yang imersif, realistis, dan mudah dinavigasi sehingga karya mahasiswa dapat dieksplorasi secara interaktif kapan saja.',
    approach:
      'Mengembangkan sistem secara terstruktur dengan Game Development Life Cycle (GDLC): pemodelan aset arsitektural di SketchUp Pro dan Twinmotion, integrasi ke Unreal Engine 5.7 melalui Datasmith, serta optimasi interaksi VR untuk Oculus Quest 2.',
    result:
      'Berhasil melewati pengujian implementasi dan User Acceptance Testing (UAT) dengan dokumentasi penuh serta resmi terpublikasi sebagai karya ilmiah “Development of a Virtual Reality Based Virtual Exhibition Tour System Using Unreal Engine at The Vocational College of UGM”.',
    learnings:
      'Membuktikan secara konkret bagaimana latar belakang pendidikan vokasi dan rekayasa perangkat lunak mampu menjembatani desain spasial, optimasi performa real-time, dan validasi pengguna nyata.',
  },
  {
    slug: 'website-revitalization',
    title: 'Website Revitalization & Executive Dashboard UT',
    summary:
      'Memimpin peremajaan website korporat United Tractors, pengembangan Executive Dashboard Direksi, serta ekosistem komunikasi digital internal.',
    category: 'Produk & IoT',
    format: 'Corporate Digital · PM',
    status: '2023 – Sekarang',
    role: 'Project Manager · IT Multimedia (PT GSI / UT)',
    featuredOnHome: true,
    homeSummary:
      'Memimpin peremajaan website korporat United Tractors, Executive Dashboard Board of Directors, serta tata kelola aset merek digital.',
    homeOutcomeLabel: 'Hasil utama',
    homeOutcome:
      'Website korporat terbarukan, dashboard informasi eksekutif, dan tata kelola brand identity yang terintegrasi.',
    stack: ['Web Architecture', 'Executive Dashboard', 'Brand Governance', 'Cross-functional PM'],
    challenge:
      'Menyelaraskan kebutuhan informasi investor, publik, dan manajemen eksekutif dalam ekosistem web korporat yang andal serta seragam secara identitas merek.',
    purpose:
      'Menghadirkan pengalaman website korporat yang modern, terpercaya, dan memudahkan pemantauan informasi strategis oleh pemangku kepentingan.',
    approach:
      'Mengelola kolaborasi tim lintas fungsi—desain, pengembang, komunikasi korporat, dan pemangku kepentingan bisnis—mulai dari pemetaan struktur informasi hingga peluncuran dan Brand Identity Management.',
    result:
      'Terwujudnya pembaruan website korporat United Tractors yang lebih terstruktur bersama peluncuran Executive Dashboard bagi Board of Directors.',
    learnings:
      'Transformasi digital perusahaan menuntut penyelarasan antara arsitektur teknis, kejelasan narasi publik, dan tata kelola lintas divisi.',
  },
  {
    slug: 'utgrid',
    title: 'UTGRID — Dashboard & Solusi IoT',
    summary:
      'Keterlibatan dalam pengembangan platform dashboard analitik dan solusi Internet of Things (IoT) untuk pemantauan data operasional yang terstruktur.',
    category: 'Produk & IoT',
    format: 'Dashboard & IoT Solution',
    status: 'Kolaborasi Tim Teknologi',
    role: 'Kontributor Pengembangan Solusi Digital',
    homeSummary:
      'Mendukung pengembangan antarmuka dashboard dan solusi pemantauan berbasis IoT agar data lapangan terbaca jelas bagi pengambilan keputusan.',
    homeOutcomeLabel: 'Fokus solusi',
    homeOutcome: 'Integrasi visualisasi data operasional dan dukungan pengambilan keputusan.',
    stack: ['IoT Monitoring', 'Operational Dashboard', 'Data Visualization'],
    challenge:
      'Data operasional dari perangkat terhubung kerap tersebar dan sulit dibaca secara cepat tanpa struktur visualisasi yang kontekstual.',
    purpose:
      'Membantu menghadirkan dashboard pemantauan terpusat yang mudah dipahami pengguna teknis maupun nonteknis.',
    approach:
      'Terlibat dalam penyusunan alur informasi dashboard, keselarasan tampilan visual, dan pemahaman kebutuhan pengguna atas metrik IoT.',
    result:
      'Kontribusi aktif dalam pengembangan solusi digital dan dashboard UTGRID yang mendukung keterbacaan informasi operasional.',
    learnings:
      'Memperkuat keyakinan bahwa keandalan solusi digital sangat bergantung pada integritas dan keterbacaan sumber datanya.',
  },
  {
    slug: 'money-tracker',
    title: 'Money Tracker — Konsep Keuangan Berbasis Blockchain',
    summary:
      'Ide produk pengelolaan keuangan berbasis aplikasi yang memadukan keteraturan pencatatan finansial dengan pendekatan pencatatan blockchain.',
    category: 'Ide Blockchain',
    format: 'Product Concept · Ideasi',
    status: 'Tahap Konsep Produk',
    role: 'Inisiator Konsep Produk',
    homeSummary:
      'Konsep aplikasi manajemen keuangan dengan pendekatan transparansi dan ketertelusuran data ala blockchain.',
    homeOutcomeLabel: 'Status inisiatif',
    homeOutcome: 'Konsep produk aktif sebagai eksplorasi penerapan DLT pada pencatatan keuangan.',
    stack: ['Product Concept', 'Financial Tracking', 'Blockchain Approach', 'Data Integrity'],
    challenge:
      'Banyak pencatatan keuangan personal maupun kelompok kecil rentan terhadap selisih data, minim rekam jejak audit, dan kurang transparan saat digunakan bersama.',
    purpose:
      'Merancang ide produk pengelolaan keuangan yang tetap ramah digunakan sehari-hari sekaligus menjaga integritas histori transaksi menggunakan prinsip blockchain.',
    approach:
      'Mengeksplorasi pemetaan alur transaksi pengguna, desain struktur pencatatan yang dapat diverifikasi, serta evaluasi kapan pendekatan blockchain relevan vs kapan cukup memakai basis data konvensional.',
    result:
      'Dokumen konsep produk Money Tracker yang menjadi jembatan eksplorasi awal antara rekayasa aplikasi dan studi M.Sc. Blockchain di NTU.',
    learnings:
      'Mengajarkan pentingnya melihat nilai praktis dan batasan teknologi blockchain sebelum merancang arsitektur aplikasi finansial.',
  },
  {
    slug: 'digital-signage-management',
    title: 'Digital Signage Management & Komunikasi Internal',
    summary:
      'Pengelolaan sistem digital signage dan distribusi konten komunikasi visual internal yang tersinkronisasi di lingkungan perusahaan.',
    category: 'Produk & IoT',
    format: 'Sistem Komunikasi Digital',
    status: 'Operasional · 100% Sinkronisasi',
    role: 'Penanggung Jawab Sistem & Distribusi Konten',
    homeSummary:
      'Mengelola jaringan konten digital signage agar pesan korporat dan informasi operasional terdistribusi seragam.',
    homeOutcomeLabel: 'Capaian operasional',
    homeOutcome: '100% sinkronisasi distribusi konten digital signage di titik layanan.',
    stack: ['Digital Signage', 'Content Distribution', 'Internal Communication'],
    challenge:
      'Pesan internal dan materi identitas perusahaan pada berbagai titik layar sebelumnya memerlukan keseragaman jadwal serta kontrol pembaruan yang andal.',
    purpose:
      'Membangun alur distribusi konten komunikasi digital yang terpusat, tepat waktu, dan konsisten dengan pedoman merek.',
    approach:
      'Menata tata kelola jadwal tayang, standardisasi format visual, serta pemantauan berkala untuk memastikan sinkronisasi layar tetap terjaga.',
    result:
      'Mencapai target 100% sinkronisasi konten digital signage sebagai kanal efektif komunikasi internal korporat.',
    learnings:
      'Keberhasilan sistem komunikasi tidak hanya ditentukan desain visual, tetapi juga keandalan alur distribusi di lapangan.',
  },
  {
    slug: 'komunikasi-korporat',
    title: 'Annual & Sustainability Report serta Koordinasi RUPS',
    summary:
      'Penyusunan Annual Report dan Sustainability Report United Tractors (2019–2026) serta koordinasi acara RUPS / AGMS perusahaan terbuka.',
    category: 'Komunikasi Korporat',
    format: 'Laporan Tahunan, ESG & RUPS',
    status: 'Siklus 2019 – 2026',
    role: 'Anggota Tim Penyusun & Koordinator Acara',
    homeSummary:
      'Menghubungkan narasi kinerja bisnis, inisiatif keberlanjutan (ESG), dan tata kelola komunikasi pemegang saham.',
    homeOutcomeLabel: 'Cakupan',
    homeOutcome: '8 tahun siklus pelaporan keberlanjutan & koordinasi pelaksanaan RUPS / AGMS.',
    stack: ['Annual Report', 'Sustainability Report (ESG)', 'AGMS / RUPS Coordination'],
    challenge:
      'Menyajikan capaian bisnis, tata kelola, dan dampak keberlanjutan perusahaan secara akurat, konsisten, dan transparan bagi pemegang saham.',
    purpose:
      'Menjaga kualitas pelaporan publik dan kelancaran forum tertinggi pemegang saham agar standar tata kelola perusahaan terbuka terpenuhi.',
    approach:
      'Berkoordinasi erat dengan tim lintas divisi, auditor narasi, serta pemangku kepentingan dalam penyusunan laporan tahunan, Public Expose, dan alur eksekusi RUPS.',
    result:
      'Terbitnya Annual Report dan Sustainability Report United Tractors (2019–2026) serta kelancaran koordinasi acara Annual General Meeting of Shareholders.',
    learnings:
      'Pengalaman menyusun pelaporan akuntabilitas publik membentuk ketertarikan mendalam pada integritas data dan transparansi sistem—yang kelak mengarah ke studi Blockchain.',
  },
];

export type ExperienceType = 'Penuh waktu' | 'Magang & Program';

export const experiences: Array<{
  period: string;
  location: string;
  role: string;
  organization: string;
  type: ExperienceType;
  summary: string;
  highlights: string[];
}> = [
  {
    period: 'Jan 2023 – Sekarang',
    location: 'Indonesia',
    role: 'IT Multimedia (Project Manager)',
    organization: 'PT Global Service Indonesia · Ekosistem United Tractors',
    type: 'Penuh waktu',
    summary:
      'Memimpin peremajaan website korporat United Tractors, pengembangan Executive Dashboard Direksi, Brand Identity Management, keterlibatan solusi UTGRID, serta koordinasi tata kelola pemegang saham.',
    highlights: [
      'Memimpin Website Revitalization United Tractors serta pengelolaan sistem Digital Signage dengan target 100% sinkronisasi konten.',
      'Mengelola pengembangan Executive Dashboard untuk Board of Directors dan terlibat dalam pengembangan solusi digital UTGRID.',
      'Mengawasi Brand Identity Management (pedoman logo, uniform branding, dan aset merek) serta memimpin koordinasi acara RUPS / AGMS.',
      'Anggota tim penyusun Annual Report & Sustainability Report United Tractors (siklus 2019–2026) dan Public Expose.',
    ],
  },
  {
    period: 'Jan 2019 – Des 2022',
    location: 'Jakarta, Indonesia',
    role: 'Associate of Social Responsibility & Communication',
    organization: 'PT Global Service Indonesia · Ekosistem United Tractors',
    type: 'Penuh waktu',
    summary:
      'Mengelola komunikasi korporat, program CSR dan pendidikan vokasi (Program SOBAT), acara korporat, serta penyusunan Annual Report dan Sustainability Report United Tractors.',
    highlights: [
      'Berkontribusi dalam sosialisasi dan pelaksanaan Program SOBAT bersama tim CSR UT yang menjangkau 1.700+ sekolah dan 25.000+ penerima manfaat.',
      'Menghubungkan agenda keberlanjutan, dokumentasi sosial (SOBAT Bercerita & Peduli Lombok), serta komunikasi pemangku kepentingan.',
      'Terlibat aktif dalam penyusunan laporan tahunan dan keberlanjutan perusahaan.',
    ],
  },
  {
    period: 'Sep 2018 – Des 2018',
    location: 'Jakarta, Indonesia',
    role: 'Intern — Corporate Communication & Sustainability Division',
    organization: 'PT United Tractors Tbk',
    type: 'Magang & Program',
    summary:
      'Langkah awal berkontribusi langsung pada inisiatif komunikasi korporat dan program keberlanjutan di kantor pusat PT United Tractors Tbk.',
    highlights: [
      'Mendukung operasional komunikasi eksternal, dokumentasi kegiatan korporat, dan program keberlanjutan perusahaan.',
    ],
  },
  {
    period: 'Agu 2017 – Des 2017',
    location: 'Indonesia · Regional ASEAN',
    role: 'Participant — AWARE2 (Work Readiness & Employment)',
    organization: 'JPMorganChase · Indonesia',
    type: 'Magang & Program',
    summary:
      'Terpilih mengikuti program kesiapan kerja digital tingkat Asia Tenggara dengan kurikulum Work Ready Now! serta bootcamp TIK intensif di bidang branding daring, desain grafis, animasi, dan pemrograman.',
    highlights: [
      'Menyelesaikan kurikulum Work Ready Now! (komunikasi, kolaborasi, pemecahan masalah, dan profesionalisme kerja).',
      'Mengikuti pembelajaran berbasis proyek bersama pelaku usaha lokal dan membangun portofolio digital profesional.',
    ],
  },
  {
    period: 'Agu 2016 – Des 2016',
    location: 'Jakarta, Indonesia',
    role: 'Intern — Environment & Social Responsibility',
    organization: 'PT Astra International Tbk · Jakarta',
    type: 'Magang & Program',
    summary:
      'Mengembangkan materi komunikasi berbasis panduan SATU Indonesia, mendukung kampanye nasional, serta memperbarui database flora-fauna langka bersama LIPI.',
    highlights: [
      'Mendukung kampanye nasional: Indonesia Ayo Aman Berlalu Lintas, Astra untuk Indonesia Sehat (Kemenkes RI), dan GenerAKSI Sehat Indonesia (donasi 2.000 kacamata siswa 3T).',
      'Mengelola materi informasi Rumah Pintar Astra, Beasiswa Lestari Astra, Astra Green Energy & Green Run 2016, serta dokumentasi Avicenna Astra Award 2016.',
    ],
  },
];

export const honorsAwards = [
  {
    badge: 'Scholarship',
    scope: 'Nasional · Kementerian Keuangan RI',
    featured: true,
    title: 'Awardee Beasiswa LPDP (Fully Funded — NTU Singapore ’27)',
    description:
      'Penerima amanah beasiswa penuh pemerintah Indonesia untuk studi Master of Science in Blockchain di Nanyang Technological University.',
  },
  {
    badge: 'Champion',
    scope: 'Korporat · United Tractors',
    featured: true,
    title: 'United Tractors Virtual Innovation (UTVI) Competition',
    description: 'Pemenang utama kompetisi inovasi virtual di lingkungan United Tractors.',
  },
  {
    badge: 'Finalist',
    scope: 'Internasional · Seoul National University',
    featured: false,
    title: 'Global Startup SNU Biz Innovation Program',
    description: 'Finalis program inovasi bisnis dan rintisan global yang diselenggarakan Seoul National University.',
  },
  {
    badge: 'Awardee',
    scope: 'Beasiswa Prestasi · United Tractors',
    featured: false,
    title: 'United Tractors Inspiring Youth Scholarship Program (2021)',
    description: 'Penerima beasiswa pendidikan dan kepemimpinan generasi muda dari United Tractors.',
  },
  {
    badge: 'Finalist',
    scope: 'Nasional · Kemdikbudristek & Kampus Merdeka',
    featured: false,
    title: 'PKM-VGK Nasional & MBKM Innovation Competition',
    description: 'Finalis kompetisi inovasi dan gagasan konstruktif mahasiswa tingkat nasional (PKM-VGK & MBKM).',
  },
  {
    badge: 'Representative',
    scope: 'Daerah · DKI Jakarta',
    featured: false,
    title: 'Perwakilan Inovasi Lingkungan DKI Jakarta (Masa SMK)',
    description: 'Pengakuan awal atas keterlibatan aktif pengolahan limbah styrofoam dan kreativitas ramah lingkungan.',
  },
];

export const certifications = [
  {
    domain: 'Komunikasi Korporat',
    title: 'Komunikator Korporasi Muda (Astra)',
    issuer: 'Grup Astra',
    description: 'Kompetensi komunikasi strategis dan representasi korporasi di lingkungan Grup Astra.',
  },
  {
    domain: 'Keberlanjutan',
    title: 'Astra Friendly Company',
    issuer: 'Grup Astra',
    description: 'Standar implementasi komunikasi keberlanjutan dan tanggung jawab sosial korporasi.',
  },
  {
    domain: 'Kecerdasan Buatan',
    title: 'Gemini Student Certification — University',
    issuer: 'Google',
    description: 'Sertifikasi pemanfaatan kecerdasan buatan generatif untuk riset dan produktivitas akademik.',
  },
];

export const contributionBlueprint = {
  studyProfile: {
    program: 'Master of Science in Blockchain',
    university: 'Nanyang Technological University · Singapore',
    scholarship: 'LPDP Fully Funded',
    intake: '2 August 2027',
    direction: 'Blockchain & Distributed Ledger Technology (DLT)',
  },
  theProblem: [
    {
      title: 'Transformasi Digital yang Perlu Dapat Dipercaya',
      description:
        'Transformasi digital di Indonesia melaju cepat menuju otomatisasi dan efisiensi, tetapi efisiensi saja belum cukup tanpa fondasi sistem yang menjaga kepercayaan para pemangku kepentingan.',
    },
    {
      title: 'Integritas, Transparansi & Keterlacakan Data',
      description:
        'Berbagai sektor—mulai dari rantai pasok, pelaporan keberlanjutan, layanan publik hingga transaksi digital—membutuhkan keutuhan data, transparansi proses, keamanan informasi, dan rekam audit yang dapat dilacak.',
    },
    {
      title: 'Berorientasi Manfaat Praktis, Bukan Tren',
      description:
        'Pengembangan teknologi harus berangkat dari masalah nyata di lapangan yang memberi dampak terukur bagi masyarakat dan organisasi, bukan sekadar mengikuti hype teknologi baru.',
    },
  ],
  whyBlockchainAspects: [
    {
      aspect: 'Teknologi',
      subtitle: 'Distributed Ledger Technology (DLT)',
      opportunity:
        'Memungkinkan pencatatan terdistribusi yang mengurangi ketergantungan pada satu titik kendali tunggal ketika banyak pihak perlu berbagi kebenaran data yang sama.',
      limitation:
        'Tidak cocok untuk semua kasus—untuk basis data internal tunggal atau kebutuhan throughput sangat tinggi tanpa isu kepercayaan antar-pihak, arsitektur terpusat tetap jauh lebih efisien.',
    },
    {
      aspect: 'Kepercayaan',
      subtitle: 'Data Integrity & Transparency',
      opportunity:
        'Catatan transaksi yang sulit diubah sepihak memperkuat integritas data dan mempermudah proses verifikasi lintas lembaga.',
      limitation:
        'Teknologi tidak otomatis menjamin keakuratan data dari hulu (“garbage in, garbage out”), sehingga tata kelola input dan verifikasi dunia nyata tetap krusial.',
    },
    {
      aspect: 'Keamanan',
      subtitle: 'Mekanisme Kriptografi & Validasi',
      opportunity:
        'Tanda tangan kriptografi dan mekanisme konsensus memberikan jaminan otentikasi serta ketahanan terhadap manipulasi catatan.',
      limitation:
        'Kelemahan pada manajemen kunci privat atau bug dalam implementasi tetap dapat menimbulkan risiko besar bagi pengguna.',
    },
    {
      aspect: 'Efisiensi',
      subtitle: 'Potensi Penyederhanaan Proses Verifikasi',
      opportunity:
        'Dapat memangkas proses rekonsiliasi manual dan verifikasi berulang antar organisasi yang berbeda sistem.',
      limitation:
        'Biaya komputasi, latensi jaringan, dan kebutuhan kesepakatan standar antar-pihak perlu diperhitungkan secara cermat.',
    },
    {
      aspect: 'Implementasi',
      subtitle: 'Smart Contracts & Use Case Nyata',
      opportunity:
        'Aturan bisnis dan alur persetujuan dapat dieksekusi secara deterministik, misalnya pada pelacakan sertifikasi, pelaporan dampak sosial, atau sistem keuangan.',
      limitation:
        'Membutuhkan audit keamanan kode yang ketat serta kesesuaian dengan regulasi hukum dan kesiapan infrastruktur lokal.',
    },
    {
      aspect: 'Ekosistem',
      subtitle: 'Kolaborasi Industri, Pemerintah & Akademisi',
      opportunity:
        'Menjadi jembatan kolaborasi antara kebutuhan praktis industri, kebijakan publik, dan riset perguruan tinggi.',
      limitation:
        'Adopsi teknologi sering terhambat bukan oleh kode programnya, melainkan kurangnya literasi, komunikasi yang jelas, dan keselarasan tata kelola.',
    },
  ],
  whyNtuReasons: [
    'Program Master of Science in Blockchain yang terfokus dan terstruktur secara akademik maupun terapan.',
    'Menyelaraskan fondasi rekayasa perangkat lunak dari UGM dengan kompetensi mendalam di arsitektur DLT, kriptografi, dan tata kelola sistem.',
    'Ekosistem riset dan teknologi Singapura yang matang sebagai titik temu praktisi industri global, akademisi, dan regulator.',
    'Pengalaman komunikasi strategis dan manajemen proyek sebelumnya mempermudah penerjemahan riset NTU ke konteks kebutuhan organisasi Indonesia sepulang studi.',
  ],
  roadmapStages: [
    {
      id: 'short',
      horizon: 'Short-term · During Study',
      period: '2027 dan Masa Studi di NTU',
      focus: 'Pengembangan kompetensi teknis, riset relevan, dan jejaring kolaborasi',
      items: [
        'Mendalami arsitektur blockchain dan Distributed Ledger Technology secara akademis dan eksperimental.',
        'Mempelajari studi kasus implementasi blockchain di berbagai sektor beserta faktor keberhasilan maupun kegagalannya.',
        'Mengembangkan proyek akademik dan riset terapan yang relevan dengan tantangan integritas data di Indonesia.',
        'Membangun jejaring dengan akademisi, peneliti, dan praktisi ekosistem teknologi di NTU maupun komunitas Indonesia di luar negeri.',
        'Berbagi pembelajaran studi secara terbuka melalui tulisan reflektif di Jurnal dan kegiatan edukasi komunitas.',
      ],
    },
    {
      id: 'medium',
      horizon: 'Medium-term · Knowledge Application',
      period: 'Setelah Menyelesaikan Studi',
      focus: 'Penerapan ilmu pada kebutuhan nyata organisasi, industri, dan edukasi',
      items: [
        'Mengaplikasikan pemahaman blockchain dan sistem terpercaya pada proyek transformasi digital organisasi dan industri.',
        'Merancang solusi digital yang berangkat dari kebutuhan praktis dan tata kelola komunikasi yang jernih.',
        'Membangun kolaborasi lintas sektor antara institusi, perusahaan, perguruan tinggi (termasuk jejaring vokasi), dan komunitas.',
        'Membagikan pengetahuan melalui kelas praktik, diskusi terbuka, serta pendampingan talenta muda.',
      ],
    },
    {
      id: 'long',
      horizon: 'Long-term · National Impact',
      period: 'Visi Jangka Panjang untuk Indonesia',
      focus: 'Penguatan ekosistem teknologi yang bertanggung jawab dan berkelanjutan',
      items: [
        'Berkontribusi dalam pengembangan ekosistem blockchain dan sistem kepercayaan digital di Indonesia.',
        'Mendorong adopsi teknologi yang bertanggung jawab—kritis terhadap risiko, fokus pada manfaat sosial dan tata kelola.',
        'Mendukung peningkatan kapasitas dan literasi talenta digital nasional agar tidak hanya menjadi pengguna teknologi.',
        'Berperan sebagai penghubung antara kebutuhan industri, pengembangan teknologi, dan dunia pendidikan.',
      ],
    },
  ],
  expectedImpact: [
    {
      dimension: 'Knowledge',
      description:
        'Bertambahnya pemahaman yang seimbang dan objektif mengenai peluang serta keterbatasan blockchain di Indonesia.',
    },
    {
      dimension: 'Technology',
      description:
        'Solusi dan rancangan sistem digital yang dapat diterapkan secara realistis untuk menjawab kebutuhan integritas data nyata.',
    },
    {
      dimension: 'Human Capital',
      description:
        'Peningkatan kapasitas serta literasi talenta digital muda melalui berbagi ilmu, dokumentasi terbuka, dan kolaborasi edukasi.',
    },
    {
      dimension: 'Collaboration',
      description:
        'Terbangunnya jembatan kerja sama antara industri, institusi pendidikan, dan komunitas teknologi.',
    },
  ],
};

export type JournalCategory =
  | 'Publikasi Ilmiah'
  | 'Catatan Teknologi'
  | 'Sosial & Kemanusiaan'
  | 'Refleksi Perjalanan';

export type JournalEntry = {
  slug: string;
  category: JournalCategory;
  meta: string;
  featured?: boolean;
  title: string;
  angle: string;
  summary: string;
  body: string[];
  linkHref?: string;
  linkLabel?: string;
};

export const journalEntries: JournalEntry[] = [
  {
    slug: 'vr-exhibition-ugm',
    category: 'Publikasi Ilmiah',
    meta: 'Publikasi Ilmiah · Sekolah Vokasi UGM · 2026',
    featured: true,
    title:
      'Development of a Virtual Reality Based Virtual Exhibition Tour System Using Unreal Engine at The Vocational College of Universitas Gadjah Mada',
    angle: 'Riset terapan & teknologi imersif',
    summary:
      'Karya ilmiah yang mendokumentasikan perancangan, implementasi menggunakan Unreal Engine 5.7 dan Oculus Quest 2, serta pengujian UAT sistem pameran virtual di Sekolah Vokasi UGM.',
    body: [
      'Publikasi ini lahir dari kebutuhan menghadirkan ruang pameran karya akademik yang dapat diakses lebih luas tanpa batas geografis, menggunakan pipeline SketchUp Pro, Twinmotion, Datasmith, dan Unreal Engine 5.7.',
      'Melalui pendekatan Game Development Life Cycle (GDLC) dan evaluasi User Acceptance Testing (UAT), proyek ini membuktikan keterpaduan antara rekayasa perangkat lunak, desain spasial 3D, dan pengalaman pengguna nyata.',
    ],
    linkHref: '/portfolio/ugmverse',
    linkLabel: 'Buka studi kasus UGMVerse',
  },
  {
    slug: 'pipeline-vr-unreal-gdlc',
    category: 'Catatan Teknologi',
    meta: 'Share Teknologi · Spatial Computing & Unreal Engine 5.7',
    title: 'Dari Model CAD ke Real-Time VR: Pipeline SketchUp, Twinmotion, Datasmith & GDLC',
    angle: 'Arsitektur pipeline 3D dan pengujian UAT pada headset Oculus Quest 2',
    summary:
      'Catatan teknis mengenai pemisahan tahap pemodelan geometri, material real-time, integrasi aset melalui Datasmith, hingga alur Game Development Life Cycle untuk target perangkat VR mandiri.',
    body: [
      'Tantangan utama membangun pameran virtual berbasis VR bukanlah sekadar membuat ruangan 3D tampak realistis, melainkan menjaga performa tetap stabil saat dijalankan secara interaktif di headset seperti Oculus Quest 2.',
      'Pemisahan tanggung jawab—SketchUp Pro untuk struktur presisi, Twinmotion untuk eksplorasi pencahayaan, serta Datasmith menuju Unreal Engine 5.7—memungkinkan iterasi visual berlangsung cepat tanpa merusak hirarki objek. Setiap iterasi diuji bertahap mengikuti siklus GDLC dan divalidasi langsung bersama pengguna melalui skenario User Acceptance Testing (UAT).',
    ],
    linkHref: '/portfolio/ugmverse',
    linkLabel: 'Lihat detail arsitektur UGMVerse',
  },
  {
    slug: 'dlt-integrity-opportunities-limits',
    category: 'Catatan Teknologi',
    meta: 'Share Teknologi · Distributed Ledger Technology & Integritas Data',
    title: 'Peluang & Keterbatasan Blockchain untuk Integritas Data: Pelajaran dari Konsep Money Tracker',
    angle: 'Evaluasi objektif kriptografi, smart contracts, dan batasan adopsi DLT',
    summary:
      'Berbagi kerangka berpikir kritis tentang kapan Distributed Ledger Technology relevan digunakan untuk auditabilitas dan verifikasi lintas pihak, serta risiko yang tetap harus dikelola.',
    body: [
      'Dalam diskusi transformasi digital, blockchain sering diposisikan secara berlebihan seolah menjadi solusi semua persoalan. Padahal, Distributed Ledger Technology hanya efektif jika masalah utamanya menyangkut kebutuhan verifikasi lintas organisasi, jejak perubahan yang tidak dapat dimanipulasi sepihak, dan mekanisme persetujuan terdistribusi.',
      'Saat merumuskan konsep produk Money Tracker berbasis blockchain, pelajaran terpentingnya adalah batasan “garbage in, garbage out”: tanda tangan kriptografi menjamin integritas catatan di dalam ledger, tetapi keakuratan data dari hulu, keamanan manajemen kunci, efisiensi jaringan, serta tata kelola regulasi tetap menentukan keberhasilan implementasi nyata.',
    ],
    linkHref: '/contribution#blockchain-matrix',
    linkLabel: 'Lihat Matriks Peluang vs. Keterbatasan DLT',
  },
  {
    slug: 'from-smk-to-ugm',
    category: 'Refleksi Perjalanan',
    meta: 'Refleksi · Pendidikan & Keberanian Mencoba',
    title: 'From SMK to UGM: Membuka Pintu Kesempatan dari Langkah Kecil',
    angle: 'Perjalanan pendidikan dan keberanian mencoba',
    summary:
      'Bagaimana latar belakang SMK Negeri 7 Jakarta, rasa ingin tahu pada pengolahan limbah styrofoam, dan kemauan mencoba perlahan mengantarkan langkah menuju bangku kuliah di UGM.',
    body: [
      'Berangkat dari sekolah kejuruan dan keluarga sederhana, jalan menuju universitas riset tidak selalu tampak lurus sejak awal. Namun rasa ingin tahu lewat proyek lingkungan kecil di sekolah justru mengajarkan satu hal penting: kesempatan sering muncul saat kita bersungguh-sungguh mengerjakan apa yang ada di tangan.',
      'Pengalaman awal membangun karya dari bahan sederhana dan memperkenalkannya di ajang inovasi lingkungan DKI Jakarta menjadi latihan pertama untuk berpikir solutif dan percaya diri menghadapi ruang yang lebih besar.',
    ],
    linkHref: '/about',
    linkLabel: 'Lihat linimasa pendidikan',
  },
  {
    slug: 'the-opportunity-that-changed-my-life',
    category: 'Refleksi Perjalanan',
    meta: 'Refleksi · Beasiswa UT Inspiring Youth (2021)',
    title: 'The Opportunity That Changed My Life: Arti Sebuah Kepercayaan',
    angle: 'Kesempatan beasiswa United Tractors',
    summary:
      'Catatan tentang bagaimana kesempatan berkarya di ekosistem United Tractors dan dukungan UT Inspiring Youth 2021 mengubah arah masa depan akademik dan profesional.',
    body: [
      'Ada momen dalam hidup ketika kerja keras bertemu dengan pintu kesempatan yang tepat. Bergabung sebagai intern hingga dipercaya berkarya penuh waktu, lalu menerima amanah UT Inspiring Youth Scholarship pada 2021, membuka akses pendidikan tinggi yang sebelumnya terasa jauh.',
      'Beasiswa dan lingkungan kerja yang suportif mengajarkan bahwa dukungan yang diterima bukanlah titik akhir untuk berpuas diri, melainkan tanggung jawab untuk terus berkembang dan memberi balik.',
    ],
  },
  {
    slug: 'working-while-studying',
    category: 'Refleksi Perjalanan',
    meta: 'Refleksi · 2021–2026',
    title: 'Working While Studying: Menjaga Ritme Dua Dunia',
    angle: 'Tantangan menjalani pekerjaan dan pendidikan',
    summary:
      'Realitas menyeimbangkan tanggung jawab pekerjaan penuh waktu di Jakarta dengan ritme perkuliahan D4 Teknologi Rekayasa Perangkat Lunak UGM selama lima tahun.',
    body: [
      'Menjalani pekerjaan penuh waktu di bidang komunikasi digital dan manajemen proyek sambil menempuh studi Software Engineering di UGM menuntut disiplin ritme harian yang ketat—berpindah dari koordinasi pemangku kepentingan di kantor ke tugas rekayasa perangkat lunak di malam hari dan akhir pekan.',
      'Di tengah keterbatasan waktu, tantangan terbesarnya bukan semata lelah fisik, melainkan menjaga kehadiran fokus di kedua sisi tanpa mengorbankan kualitas pekerjaan maupun integritas akademik.',
    ],
    linkHref: '/experience',
    linkLabel: 'Lihat perjalanan karier',
  },
  {
    slug: 'a-promise-to-finish',
    category: 'Refleksi Perjalanan',
    meta: 'Refleksi · Kelulusan UGM 2026 (IPK 3,52)',
    title: 'A Promise to Finish: Menuntaskan Apa yang Dimulai',
    angle: 'Komitmen menyelesaikan pendidikan',
    summary:
      'Makna di balik kelulusan D4 UGM tahun 2026 dengan IPK 3,52 beserta penyelesaian proyek UGMVerse—sebuah janji personal untuk tidak berhenti di tengah jalan.',
    body: [
      'Memulai kuliah saat sudah bekerja penuh waktu jauh lebih mudah daripada menuntaskannya sampai garis akhir. Ada saat-saat di mana prioritas pekerjaan mendesak dan revisi sistem menumpuk bersamaan.',
      'Menyelesaikan studi pada 2026 dengan IPK 3,52 sekaligus menuntaskan publikasi UGMVerse adalah pengingat pribadi: setiap kesempatan yang dipercayakan—termasuk beasiswa—harus dijawab dengan ketuntasan komitmen.',
    ],
    linkHref: '/about#pendidikan',
    linkLabel: 'Lihat linimasa pendidikan',
  },
  {
    slug: 'the-journey-to-lpdp',
    category: 'Refleksi Perjalanan',
    meta: 'Refleksi · Beasiswa LPDP 2026',
    title: 'The Journey to LPDP: Menyusun Arah Kontribusi yang Jujur',
    angle: 'Perjalanan dan pembelajaran mendapatkan beasiswa',
    summary:
      'Refleksi di balik proses seleksi LPDP—tentang menyelaraskan pengalaman masa lalu dengan masalah nyata yang ingin dibantu selesaikan bagi Indonesia.',
    body: [
      'Proses mempersiapkan pendaftaran dan esai kontribusi LPDP memaksa saya berhenti sejenak dan merangkai benang merah perjalanan: mengapa latar komunikasi korporat, pelaporan keberlanjutan, dan rekayasa perangkat lunak bermuara pada kebutuhan integritas data.',
      'Mendapatkan amanah LPDP bukan garis finis yang membanggakan secara personal saja, melainkan kontrak kepercayaan publik untuk kembali membawa dampak terukur.',
    ],
    linkHref: '/contribution',
    linkLabel: 'Lihat My Contribution Blueprint',
  },
  {
    slug: 'from-ugm-to-ntu',
    category: 'Refleksi Perjalanan',
    meta: 'Refleksi · Persiapan NTU Singapore (Intake 2027)',
    title: 'From UGM to NTU: Melangkah ke Ekosistem Riset Internasional',
    angle: 'Perjalanan menuju studi internasional',
    summary:
      'Persiapan menempuh Master of Science in Blockchain di Nanyang Technological University (intake 2 Agustus 2027) serta rencana mendokumentasikan pembelajaran studi secara berkelanjutan.',
    body: [
      'Berpindah dari lulusan vokasi UGM dan praktisi industri di Jakarta menuju program Master of Science in Blockchain di NTU Singapore adalah langkah untuk memperdalam fondasi ilmiah Distributed Ledger Technology secara serius.',
      'Mulai Agustus 2027 nanti, halaman Jurnal ini akan terus diperbarui dengan catatan kuliah, proyek riset, serta refleksi kolaborasi selama studi di Singapura.',
    ],
    linkHref: '/contribution#why-ntu',
    linkLabel: 'Lihat Study Profile NTU',
  },
  {
    slug: 'a-tribute-to-my-parents',
    category: 'Refleksi Perjalanan',
    meta: 'Refleksi · Nilai Keluarga',
    title: 'A Tribute to My Parents: Pelajaran tentang Rasa Cukup dan Kerja Keras',
    angle: 'Peran keluarga dalam perjalanan hidup',
    summary:
      'Penghormatan sederhana untuk keteguhan Bapak dan Ibu yang menanamkan kejujuran, rasa cukup, dan keberanian bermimpi di tengah kesederhanaan.',
    body: [
      'Jauh sebelum mengenal ruang rapat korporat, laboratorium rekayasa perangkat lunak, atau kampus internasional, sekolah karakter pertama saya ada di rumah. Dari kerja keras Bapak di bidang pengelolaan limbah styrofoam dan ketekunan Ibu berjualan makanan ringan, saya belajar bahwa martabat lahir dari ketulusan bekerja.',
      'Rasa cukup yang mereka ajarkan membuat setiap langkah—baik saat menghadapi keterbatasan maupun ketika menerima amanah besar—tetap tenang dan membumi.',
    ],
  },
  {
    slug: 'sobat-bercerita',
    category: 'Sosial & Kemanusiaan',
    meta: 'Publikasi Sosial & Edukasi · Ekosistem UT',
    title: 'SOBAT Bercerita',
    angle: 'Komunikasi pemberdayaan masyarakat dan pendidikan vokasi',
    summary:
      'Publikasi cerita dan dokumentasi inisiatif sosial pendidikan vokasi SOBAT yang menjembatani program pemberdayaan masyarakat dengan khalayak luas.',
    body: [
      'Melalui pendekatan bercerita yang manusiawi, publikasi SOBAT Bercerita mendokumentasikan kisah para pelajar, pendidik vokasi, dan komunitas binaan agar dampak inisiatif sosial terasa nyata dan menginspirasi kolaborasi lebih luas.',
    ],
    linkHref: '/experience',
    linkLabel: 'Lihat konteks Program SOBAT',
  },
  {
    slug: 'ut-group-peduli-lombok',
    category: 'Sosial & Kemanusiaan',
    meta: 'Publikasi Kemanusiaan · United Tractors Group',
    title: 'United Tractors Group Peduli Lombok',
    angle: 'Dokumentasi komunikasi tanggap darurat dan pemulihan sosial',
    summary:
      'Dokumentasi komunikasi atas program tanggap darurat, solidaritas kemanusiaan, dan pemulihan masyarakat oleh United Tractors Group di Lombok.',
    body: [
      'Mendokumentasikan kolaborasi kemanusiaan di lapangan untuk memastikan informasi bantuan, proses pemulihan warga, dan akuntabilitas program tersampaikan dengan empati dan kejelasan kepada seluruh pemangku kepentingan.',
    ],
    linkHref: '/portfolio/komunikasi-korporat',
    linkLabel: 'Lihat konteks komunikasi',
  },
];

export type ExternalTalkSession = {
  id: string;
  shortcode?: string;
  fallbackImage?: string;
  title: string;
  year: string;
  instagramUrl?: string;
};

export const externalTalkSessions: ExternalTalkSession[] = [
  {
    id: 'sobat-coaching-2026',
    shortcode: 'DcF2Kf7zJZn',
    title: 'Coaching Clinic #1 SOBAT Competition',
    year: '2026',
    instagramUrl: 'https://www.instagram.com/p/DcF2Kf7zJZn/',
  },
  {
    id: 'sobat-rakornas-2024',
    fallbackImage: '/images/studio-riset.jpg',
    title: 'Rakornas & Edukasi Vokasi SOBAT',
    year: '2024',
  },
  {
    id: 'sobat-competition-2023',
    fallbackImage: '/images/studio-teknologi.jpg',
    title: 'Pembinaan & Sosialisasi SOBAT Competition',
    year: '2023',
  },
  {
    id: 'pkm-sharing-2021',
    fallbackImage: '/images/studio-produk.jpg',
    title: 'Berbagi Inovasi Teknologi & PKM-VGK',
    year: '2021',
  },
];

