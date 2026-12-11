import type {
  EkskulFasilitasItem,
  FaqItem,
  GaleriItem,
  GuruProfile,
  PpdbSettings,
  RubrikArticle,
  SchoolIdentity,
} from "../types";

export const SCHOOL_IDENTITY: SchoolIdentity = {
  name: "MTs. Manbail Futuh",
  npsn: "20582677",
  status: "Swasta",
  accreditation: "A",
  headmaster: "M. Nastain, S.Pd., S.Kom.",
  foundation: "Yayasan Pendidikan & Pondok Pesantren Manbail Futuh",
  affiliation: "Lembaga Pendidikan Ma'arif Nahdlatul Ulama (NU)",
  motto: "Unggul dalam prestasi, Berakhlak Mulia dan Berbudaya Lingkungan",
  address:
    "Jl. Masjid Besar Baiturrahman, Desa Beji, Kec. Jenu, Kab. Tuban, Jawa Timur 62319",
  phonePlaceholder: "[Nomor WhatsApp / Telepon TU - Isi via CMS]",
  emailPlaceholder: "[Email Resmi Madrasah - Isi via CMS]",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=MTs+Manbail+Futuh+Beji+Jenu+Tuban",
};

export const FALLBACK_RUBRIK: RubrikArticle[] = [
  {
    _id: "rubrik-sample-1",
    title: "Contoh Edisi Mingguan: Pembukaan Tahun Ajaran dan Pengenalan Lingkungan Madrasah",
    slug: "contoh-edisi-mingguan-matsama-manbail-futuh",
    category: "Kegiatan",
    publishedAt: "2026-12-07T08:00:00.000Z",
    author: "Tim Redaksi MTs. Manbail Futuh (Contoh)",
    excerpt:
      "Slot berita utama mingguan ini siap diisi liputan kegiatan aktual madrasah melalui Sanity Studio (/studio).",
    coverImageAlt: "Ilustrasi sementara kegiatan pengenalan lingkungan madrasah",
    bodyText: [
      "Halaman artikel Rubrik ini disiapkan khusus sebagai ruang berita mingguan resmi MTs. Manbail Futuh. Admin atau guru yang ditunjuk dapat langsung menulis berita, mengunggah foto kegiatan, serta menentukan apakah berita menjadi sorotan utama di halaman depan.",
      "Konten pada contoh ini bersifat placeholder agar struktur tata letak majalah digital madrasah dapat ditinjau sebelum berita asli diterbitkan melalui Sanity CMS.",
      "Setiap berita yang terbit dilengkapi kategori, tanggal edisi, ringkasan, serta tombol bagikan ke WhatsApp dan salin tautan untuk memudahkan distribusi ke grup wali murid.",
    ],
    featured: true,
    isPlaceholder: true,
  },
  {
    _id: "rubrik-sample-2",
    title: "Contoh Rubrik Ke-NU-an: Pembiasaan Amaliyah Aswaja dan Sholat Dhuha Berjamaah",
    slug: "contoh-rubrik-ke-nu-an-pembiasaan-aswaja",
    category: "Ke-NU-an",
    publishedAt: "2026-12-01T08:00:00.000Z",
    author: "Tim Keagamaan (Contoh)",
    excerpt:
      "Slot artikel untuk melaporkan kegiatan keagamaan, istighosah, pembacaan tahlil, dan pembiasaan ibadah harian siswa.",
    coverImageAlt: "Ilustrasi sementara kegiatan keagamaan madrasah",
    bodyText: [
      "Rubrik Ke-NU-an menjadi wadah dokumentasi pembinaan karakter Ahlussunnah wal Jama'ah An-Nahdliyah di lingkungan MTs. Manbail Futuh.",
      "Silakan ubah atau tambahkan artikel asli melalui menu Rubrik di Sanity Studio (/studio).",
    ],
    featured: false,
    isPlaceholder: true,
  },
  {
    _id: "rubrik-sample-3",
    title: "Contoh Rubrik Prestasi: Ruang Dokumentasi Capaian Akademik dan Non-Akademik",
    slug: "contoh-rubrik-prestasi-siswa",
    category: "Prestasi",
    publishedAt: "2026-11-24T08:00:00.000Z",
    author: "Tim Kesiswaan (Contoh)",
    excerpt:
      "Gunakan kategori Prestasi di CMS untuk menampilkan penghargaan siswa pada ajang KSM, PORSENI, pramuka, maupun lomba daerah.",
    coverImageAlt: "Ilustrasi sementara dokumentasi prestasi siswa",
    bodyText: [
      "Seluruh prestasi siswa di tingkat kecamatan, kabupaten, provinsi, maupun nasional dapat dipublikasikan di kategori ini agar menjadi inspirasi bagi adik kelas dan informasi terbuka bagi wali murid.",
      "Belum ada angka atau nama pemenang fiktif yang dimasukkan. Data asli dapat diinput kapan saja melalui /studio.",
    ],
    featured: false,
    isPlaceholder: true,
  },
  {
    _id: "rubrik-sample-4",
    title: "Contoh Karya Siswa: Cerpen, Puisi, dan Opini Pelajar Beji Jenu",
    slug: "contoh-karya-siswa-literasi-madrasah",
    category: "Karya Siswa",
    publishedAt: "2026-11-17T08:00:00.000Z",
    author: "Ekskul Literasi (Contoh)",
    excerpt:
      "Wadah publikasi tulisan kreatif siswa MTs. Manbail Futuh dalam mendukung gerakan literasi madrasah.",
    coverImageAlt: "Ilustrasi sementara karya literasi siswa",
    bodyText: [
      "Siswa yang aktif menulis di mading atau ekstrakurikuler jurnalistik dapat mempublikasikan karyanya secara rutin setiap minggu di kategori Karya Siswa.",
    ],
    featured: false,
    isPlaceholder: true,
  },
  {
    _id: "rubrik-sample-5",
    title: "Contoh Pengumuman: Panduan Informasi Kalender Akademik dan PPDB",
    slug: "contoh-pengumuman-kalender-akademik-ppdb",
    category: "Pengumuman",
    publishedAt: "2026-11-10T08:00:00.000Z",
    author: "Tata Usaha Madrasah (Contoh)",
    excerpt:
      "Slot pengumuman resmi terkait jadwal ujian, libur madrasah, maupun jadwal daftar ulang peserta didik.",
    coverImageAlt: "Ilustrasi sementara pengumuman resmi madrasah",
    bodyText: [
      "Gunakan kategori Pengumuman untuk menyampaikan edaran penting madrasah kepada orang tua dan wali murid secara cepat dan mudah dibagikan lewat WhatsApp.",
    ],
    featured: false,
    isPlaceholder: true,
  },
];

export const FALLBACK_GALERI: GaleriItem[] = [
  {
    _id: "galeri-1",
    title: "Upacara & Apel Pagi Lingkungan Madrasah",
    category: "Kegiatan",
    eventDate: "2026-12-01",
    imageAlt: "Foto sementara kegiatan apel pagi madrasah",
    caption: "Slot dokumentasi kegiatan rutin madrasah (ganti foto lewat Sanity CMS).",
    aspect: "landscape",
    isPlaceholder: true,
  },
  {
    _id: "galeri-2",
    title: "Penyerahan Piagam Penghargaan Siswa",
    category: "Prestasi",
    eventDate: "2026-11-20",
    imageAlt: "Foto sementara penyerahan piagam prestasi siswa",
    caption: "Slot dokumentasi prestasi lomba akademik dan non-akademik.",
    aspect: "portrait",
    isPlaceholder: true,
  },
  {
    _id: "galeri-3",
    title: "Latihan Hadrah & Rebana Al-Banjari",
    category: "Ekstrakurikuler",
    eventDate: "2026-11-15",
    imageAlt: "Foto sementara latihan ekstrakurikuler hadrah",
    caption: "Slot dokumentasi kegiatan ekstrakurikuler seni Islami.",
    aspect: "square",
    isPlaceholder: true,
  },
  {
    _id: "galeri-4",
    title: "Lingkungan Hijau & Taman Belajar Madrasah",
    category: "Fasilitas",
    eventDate: "2026-11-10",
    imageAlt: "Foto sementara lingkungan hijau madrasah",
    caption: "Slot dokumentasi sarana prasarana dan program berbudaya lingkungan.",
    aspect: "landscape",
    isPlaceholder: true,
  },
  {
    _id: "galeri-5",
    title: "Kegiatan Pramuka Gugus Depan",
    category: "Ekstrakurikuler",
    eventDate: "2026-11-03",
    imageAlt: "Foto sementara latihan pramuka siswa",
    caption: "Slot dokumentasi kegiatan kepanduan dan kemandirian siswa.",
    aspect: "portrait",
    isPlaceholder: true,
  },
  {
    _id: "galeri-6",
    title: "Pembelajaran Praktik Laboratorium",
    category: "Fasilitas",
    eventDate: "2026-10-25",
    imageAlt: "Foto sementara pembelajaran laboratorium",
    caption: "Slot dokumentasi aktivitas belajar di ruang laboratorium.",
    aspect: "landscape",
    isPlaceholder: true,
  },
];

export const FALLBACK_GURU: GuruProfile[] = [
  {
    _id: "guru-1",
    name: "M. Nastain, S.Pd., S.Kom.",
    role: "Kepala Madrasah",
    subject: "Pimpinan Madrasah",
    group: "Pimpinan",
    order: 1,
    isPlaceholder: false,
  },
  {
    _id: "guru-2",
    name: "[Nama Waka Kurikulum - Isi via CMS]",
    role: "Wakil Kepala Bidang Kurikulum",
    subject: "Bidang Kurikulum",
    group: "Pimpinan",
    order: 2,
    isPlaceholder: true,
  },
  {
    _id: "guru-3",
    name: "[Nama Guru PAI & Aswaja - Isi via CMS]",
    role: "Guru Mata Pelajaran",
    subject: "Fiqih, Akidah Akhlak & Ke-NU-an",
    group: "PAI & Aswaja",
    order: 3,
    isPlaceholder: true,
  },
  {
    _id: "guru-4",
    name: "[Nama Guru Al-Quran Hadits - Isi via CMS]",
    role: "Guru Mata Pelajaran",
    subject: "Al-Quran Hadits & Tahfidz",
    group: "PAI & Aswaja",
    order: 4,
    isPlaceholder: true,
  },
  {
    _id: "guru-5",
    name: "[Nama Guru Matematika - Isi via CMS]",
    role: "Guru Mata Pelajaran",
    subject: "Matematika",
    group: "Sains & Matematika",
    order: 5,
    isPlaceholder: true,
  },
  {
    _id: "guru-6",
    name: "[Nama Guru IPA - Isi via CMS]",
    role: "Guru Mata Pelajaran",
    subject: "Ilmu Pengetahuan Alam",
    group: "Sains & Matematika",
    order: 6,
    isPlaceholder: true,
  },
  {
    _id: "guru-7",
    name: "[Nama Guru Bahasa Arab & Inggris - Isi via CMS]",
    role: "Guru Mata Pelajaran",
    subject: "Bahasa Arab / Bahasa Inggris",
    group: "Bahasa",
    order: 7,
    isPlaceholder: true,
  },
  {
    _id: "guru-8",
    name: "[Nama Tenaga Kependidikan - Isi via CMS]",
    role: "Staf Tata Usaha & Operator",
    subject: "Administrasi & SiMadDu",
    group: "Umum & Tendik",
    order: 8,
    isPlaceholder: true,
  },
];

export const FALLBACK_PPDB: PpdbSettings = {
  isOpen: true,
  academicYear: "2027/2028",
  tickerText:
    "PPDB MTs. MANBAIL FUTUH DIBUKA • AKREDITASI A • DESA BEJI JENU TUBAN • INFO PENDAFTARAN DI HALAMAN PPDB",
  waveSchedule: [
    {
      waveName: "Gelombang 1 (Jadwal Contoh)",
      dateRange: "[Isi tanggal mulai - selesai via CMS]",
      note: "Pendaftaran awal dan verifikasi berkas",
    },
    {
      waveName: "Gelombang 2 (Jadwal Contoh)",
      dateRange: "[Isi tanggal mulai - selesai via CMS]",
      note: "Pendaftaran reguler dan pemetaan bakat",
    },
  ],
  requirements: [
    "Mengisi formulir pendaftaran peserta didik baru",
    "Fotokopi Kartu Keluarga (KK) dan Akta Kelahiran",
    "Fotokopi Ijazah / Surat Keterangan Lulus SD/MI (menyusul bila belum terbit)",
    "Pas foto berwarna sesuai ketentuan panitia PPDB",
    "Fotokopi KIP/PKH/KKS bagi pendaftar yang memiliki",
  ],
  steps: [
    {
      number: "01",
      title: "Isi Formulir Minat / Pendaftaran",
      description:
        "Calon siswa atau wali murid mengisi data awal melalui formulir PPDB di halaman ini atau datang langsung ke sekretariat madrasah.",
    },
    {
      number: "02",
      title: "Konfirmasi dengan Panitia PPDB",
      description:
        "Kirim ringkasan pendaftaran melalui WhatsApp panitia atau hubungi bagian pendaftaran untuk penjadwalan verifikasi.",
    },
    {
      number: "03",
      title: "Penyerahan & Verifikasi Berkas",
      description:
        "Menyerahkan kelengkapan berkas fisik ke kantor MTs. Manbail Futuh di Desa Beji, Kec. Jenu, Tuban.",
    },
    {
      number: "04",
      title: "Daftar Ulang & Masuk Madrasah",
      description:
        "Peserta didik menyelesaikan proses daftar ulang dan siap mengikuti Masa Ta'aruf Siswa Madrasah (MATSAMA).",
    },
  ],
  whatsappNumber: "",
  faq: [
    {
      question: "Di mana lokasi pendaftaran langsung MTs. Manbail Futuh?",
      answer:
        "Pendaftaran langsung dilayani di Kampus MTs. Manbail Futuh, Jl. Masjid Besar Baiturrahman, Desa Beji, Kec. Jenu, Kab. Tuban pada jam kerja madrasah.",
    },
    {
      question: "Apakah siswa dari luar Desa Beji atau yang bermukim di pondok pesantren bisa mendaftar?",
      answer:
        "Bisa. MTs. Manbail Futuh menerima siswa dari berbagai wilayah serta terintegrasi dengan lingkungan Pondok Pesantren Manbail Futuh bagi siswa yang ingin sekaligus mondok.",
    },
    {
      question: "Bagaimana jika ijazah SD/MI belum keluar saat mendaftar?",
      answer:
        "Calon siswa tetap bisa mendaftar terlebih dahulu menggunakan Surat Keterangan Aktif / NISN dari sekolah asal, lalu ijazah atau SKL disusulkan setelah resmi terbit.",
    },
  ],
  isPlaceholder: true,
};

export const FALLBACK_EKSKUL_FASILITAS: EkskulFasilitasItem[] = [
  {
    _id: "ekskul-atletik",
    kind: "ekstrakurikuler",
    name: "Atletik",
    category: "Olahraga",
    schedule: "Sabtu, 07.30 WIB",
    description:
      "Pembinaan fisik, lari jarak pendek dan menengah, lompat jauh, serta persiapan siswa mengikuti kejuaraan atletik pelajar.",
    order: 1,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-b-inggris",
    kind: "ekstrakurikuler",
    name: "Bahasa Inggris",
    category: "Bahasa",
    schedule: "Selasa, 14.30 WIB",
    description:
      "Latihan percakapan sehari-hari, pengayaan kosakata, storytelling, serta pembinaan kompetisi bahasa Inggris tingkat pelajar.",
    imageUrl: "/images/ekskul/b-inggris.jpg",
    order: 2,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-baca-kitab",
    kind: "ekstrakurikuler",
    name: "Baca Kitab",
    category: "Keagamaan",
    schedule: "Kamis, 14.30 WIB",
    description:
      "Pendalaman membaca dan memahami kitab kuning dasar disertai praktik ilmu nahwu dan shorof bagi santri maupun siswa reguler.",
    imageUrl: "/images/ekskul/baca-kitab.jpg",
    order: 3,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-badminton",
    kind: "ekstrakurikuler",
    name: "Badminton",
    category: "Olahraga",
    schedule: "Rabu, 15.00 WIB",
    description:
      "Latihan teknik dasar pukulan, footwork, ketangkasan, serta pertandingan persahabatan bulu tangkis antarpelajar.",
    order: 4,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-banjari",
    kind: "ekstrakurikuler",
    name: "Banjari",
    category: "Seni Islami",
    schedule: "Jumat, 14.00 WIB",
    description:
      "Pelatihan vokal shalawat dan pukulan rebana Al-Banjari untuk memeriahkan peringatan hari besar Islam serta ajang festival.",
    imageUrl: "/images/ekskul/banjari.jpg",
    order: 5,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-catur",
    kind: "ekstrakurikuler",
    name: "Catur",
    category: "Olahraga",
    schedule: "Senin, 15.00 WIB",
    description:
      "Pengembangan daya konsentrasi, strategi pembukaan dan akhir permainan, serta persiapan turnamen catur pelajar.",
    imageUrl: "/images/ekskul/catur.jpg",
    order: 6,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-desain-grafis",
    kind: "ekstrakurikuler",
    name: "Desain Grafis",
    category: "Teknologi & Kreativitas",
    schedule: "Sabtu, 10.00 WIB",
    description:
      "Pengenalan olah tata letak visual, pembuatan poster kegiatan madrasah, serta dasar penyuntingan grafis digital.",
    imageUrl: "/images/ekskul/desain-grafis.jpg",
    order: 7,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-futsal",
    kind: "ekstrakurikuler",
    name: "Futsal",
    category: "Olahraga",
    schedule: "Jumat, 15.30 WIB",
    description:
      "Latihan teknik mengolah bola, kerja sama tim, strategi bertahan dan menyerang, serta kesiapan turnamen futsal pelajar.",
    imageUrl: "/images/ekskul/futsal.jpg",
    order: 8,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-kaligrafi",
    kind: "ekstrakurikuler",
    name: "Kaligrafi",
    category: "Seni Islami",
    schedule: "Selasa, 15.00 WIB",
    description:
      "Pembinaan seni menulis indah huruf Arab (khat naskhi, tsuluts, dan kontemporer) untuk penyaluran bakat serta lomba MTQ dan PORSENI.",
    imageUrl: "/images/ekskul/kaligrafi.jpg",
    order: 9,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-kir",
    kind: "ekstrakurikuler",
    name: "KIR",
    category: "Akademik & Riset",
    schedule: "Rabu, 14.30 WIB",
    description:
      "Kelompok Karya Ilmiah Remaja yang melatih kepekaan observasi, penulisan karya tulis ilmiah, dan presentasi gagasan siswa.",
    imageUrl: "/images/ekskul/kir.jpg",
    order: 10,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-osn-ipa",
    kind: "ekstrakurikuler",
    name: "OSN IPA",
    category: "Akademik",
    schedule: "Senin, 14.30 WIB",
    description:
      "Pembinaan intensif konsep fisika dan biologi tingkat madrasah untuk persiapan Olimpiade Sains Nasional (OSN) dan KSM.",
    order: 11,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-osn-mtk",
    kind: "ekstrakurikuler",
    name: "OSN MTK",
    category: "Akademik",
    schedule: "Kamis, 15.00 WIB",
    description:
      "Pendalaman pemecahan masalah matematika, penalaran logis, serta latihan soal Olimpiade Sains Nasional (OSN) dan KSM.",
    imageUrl: "/images/ekskul/osn-mtk.jpg",
    order: 12,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-padus",
    kind: "ekstrakurikuler",
    name: "Padus",
    category: "Seni & Musik",
    schedule: "Rabu, 15.30 WIB",
    description:
      "Paduan suara madrasah yang melatih olah vokal, harmoni nada, serta pengisian lagu wajib dan mars pada upacara resmi.",
    imageUrl: "/images/ekskul/padus.jpg",
    order: 13,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-pencak-silat",
    kind: "ekstrakurikuler",
    name: "Pencak Silat",
    category: "Olahraga & Bela Diri",
    schedule: "Minggu, 08.00 WIB",
    description:
      "Pembinaan seni bela diri pencak silat yang menanamkan kebugaran jasmani, disiplin diri, serta sportivitas.",
    imageUrl: "/images/ekskul/pencak-silat.jpg",
    order: 14,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-pmr",
    kind: "ekstrakurikuler",
    name: "PMR",
    category: "Sosial & Kesehatan",
    schedule: "Sabtu, 09.00 WIB",
    description:
      "Palang Merah Remaja yang membekali siswa keterampilan pertolongan pertama, siaga UKS, dan kepedulian sosial.",
    imageUrl: "/images/ekskul/pmr.jpg",
    order: 15,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-tahfidz",
    kind: "ekstrakurikuler",
    name: "Tahfidz",
    category: "Keagamaan",
    schedule: "Senin & Kamis, 07.00 WIB",
    description:
      "Program hafalan Al-Quran secara bertahap dengan bimbingan tahsin, makharijul huruf, serta setoran hafalan berkala.",
    imageUrl: "/images/ekskul/tahfidz.jpg",
    order: 16,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-tari",
    kind: "ekstrakurikuler",
    name: "Tari",
    category: "Seni & Budaya",
    schedule: "Jumat, 15.00 WIB",
    description:
      "Latihan tari tradisional dan kreasi Nusantara untuk mengasah keluwesan gerak, kekompakan, serta tampil di acara madrasah.",
    order: 17,
    isPlaceholder: false,
  },
  {
    _id: "ekskul-voli",
    kind: "ekstrakurikuler",
    name: "Voli",
    category: "Olahraga",
    schedule: "Selasa, 15.30 WIB",
    description:
      "Latihan servis, passing, smash, dan kekompakan tim bola voli putra maupun putri pada jam ekstrakurikuler sore.",
    imageUrl: "/images/ekskul/voli.jpg",
    order: 18,
    isPlaceholder: false,
  },
  {
    _id: "fasilitas-1",
    kind: "fasilitas",
    name: "Ruang Kelas Pembelajaran",
    category: "Akademik",
    schedule: "Gedung Utama MTs",
    description:
      "Ruang kelas tertata rapi untuk kegiatan belajar mengajar kurikulum madrasah.",
    order: 1,
    isPlaceholder: true,
  },
  {
    _id: "fasilitas-2",
    kind: "fasilitas",
    name: "Masjid / Mushola Lingkungan Pondok",
    category: "Ibadah",
    schedule: "Kawasan Manbail Futuh",
    description:
      "Pusat kegiatan sholat berjamaah, dhuha, istighosah, serta pembinaan amaliyah Aswaja.",
    order: 2,
    isPlaceholder: true,
  },
  {
    _id: "fasilitas-3",
    kind: "fasilitas",
    name: "Laboratorium Komputer & IPA",
    category: "Praktikum",
    schedule: "Sarana Penunjang",
    description:
      "Mendukung praktik sains, asesmen berbasis komputer, dan pengenalan literasi digital siswa.",
    order: 3,
    isPlaceholder: true,
  },
  {
    _id: "fasilitas-4",
    kind: "fasilitas",
    name: "Perpustakaan & Taman Hijau",
    category: "Literasi & Lingkungan",
    schedule: "Area Madrasah",
    description:
      "Menyediakan koleksi bacaan penunjang serta ruang terbuka hijau yang nyaman bagi siswa.",
    order: 4,
    isPlaceholder: true,
  },
];

export const TENTANG_FAQ: FaqItem[] = [
  {
    question: "Apa perbedaan kurikulum MTs. Manbail Futuh dengan SMP biasa?",
    answer:
      "MTs. Manbail Futuh memadukan kurikulum resmi Kementerian Agama RI dengan muatan kepesantrenan dan nilai Ahlussunnah wal Jama'ah An-Nahdliyah (Aswaja NU), pembiasaan ibadah, serta budaya peduli lingkungan.",
  },
  {
    question: "Apakah MTs. Manbail Futuh berada di dalam kompleks Pondok Pesantren?",
    answer:
      "Ya, MTs. Manbail Futuh berada di bawah naungan Yayasan Pendidikan dan Pondok Pesantren Manbail Futuh di Desa Beji, Kec. Jenu, Kab. Tuban, sehingga lingkungan belajarnya kondusif bagi siswa reguler maupun santri mukim.",
  },
  {
    question: "Bagaimana wali murid memantau kegiatan mingguan anak di sekolah?",
    answer:
      "Wali murid dapat membaca laporan kegiatan terbaru setiap pekan di halaman Rubrik, melihat dokumentasi di halaman Galeri, serta mengakses layanan internal sekolah melalui tombol SiMadDu (/login).",
  },
  {
    question: "Bagaimana cara mendaftar atau bertanya soal biaya masuk?",
    answer:
      "Silakan buka halaman PPDB untuk melihat alur dan formulir pendaftaran, atau hubungi panitia PPDB dan tata usaha melalui kontak resmi di bagian bawah halaman Tentang Kami.",
  },
];
