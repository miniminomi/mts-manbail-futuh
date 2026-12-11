# DESIGN.md: Website Resmi MTs. Manbail Futuh

Dokumen ini menjadi sumber arah visual, tipografi, warna, ritme tata letak, gerak, dan aturan antarmuka untuk pembangunan website resmi MTs. Manbail Futuh (Desa Beji, Kec. Jenu, Kab. Tuban, Jawa Timur). Seluruh keputusan desain disusun dari hasil audit teknis `superhi.com` (melalui REA) yang diadaptasi ke identitas Hijau Nahdlatul Ulama (NU) dan disaring menggunakan standar `antislop` sejak tahap perencanaan.

---

## 1. Design Read & Three Dials

> **Design Read:** Reading this as: Portal resmi madrasah (MTs. Manbail Futuh) untuk calon siswa, wali murid, guru, dan masyarakat Tuban, dengan gaya playful-editorial Hijau NU terinspirasi struktur visual SuperHi, dial **ENERGY 3 / RHYTHM 3 / MOTION 2**.

| Dial | Nilai | Arti Praktis pada Desain Ini |
| :--- | :---: | :--- |
| **ENERGY** | **3 (Bold)** | Tipografi display berukuran besar, color-blocking penuh yang berbeda pada tiap hero halaman, dan potongan geometri datar berwarna cerah di tepi hero Home. |
| **RHYTHM** | **3 (Varied)** | Komposisi antar seksi sengaja dibuat berbeda (asimetris, editorial 2 kolom, strip galeri gelap, panel tab interaktif, daftar bernomor), tidak mengulang pola "judul tengah + 3 kartu sama persis". |
| **MOTION** | **2 (Balanced)** | Transisi membal halus (`cubic-bezier(0.34, 1.56, 0.64, 1)`, 0.4s) pada interaksi tombol, kartu, dan dropdown, serta reveal ringan saat scroll. Tanpa animasi mengambang terus-menerus tanpa pemicu. |

### Lima Tuas Liveliness (Levers)
1. **Satu titik fokus per layar:** Di atas lipatan (*above the fold*) Home, fokus tunggal adalah Headline utama beserta maskot geometris santri di atasnya. Elemen geometri tepi berfungsi sebagai bingkai, bukan pesaing teks.
2. **Kontras hierarki tegas:** Perbedaan ukuran H1 (hingga 84px) dengan body (16px) sangat jelas, dipadu kontras warna hitam kehijauan (`#111814`) di atas latar bersih (`#FFFFFF` / `#F3FAF6`).
3. **Whitespace sebagai struktur:** Ruang kosong memisahkan alur informasi madrasah agar orang tua dan siswa tidak kewalahan membaca dinding teks.
4. **Satu aksen terukur:** Kuning Emas (`#FFDA00`) dan Biru Langit (`#8AD8EC`) hanya hadir pada titik kunci (hero color-block halaman tertentu, potongan geometri hero, dan sorotan PPDB), tidak disebar ke setiap komponen.
5. **Motif identitas berulang:** Bentuk geometris datar (bintang delapan/sembilan terinspirasi lambang NU, lengkung kubah, lingkaran) dipadukan dengan label metadata `Martian Mono` berbingkai tipis.

---

## 2. Alasan Keputusan Desain (R-31 One-Line Rationale)

Setiap keputusan visual utama memiliki alasan fungsional dan identitas yang dapat dipertanggungjawabkan:

- **Palet Hijau NU + Kuning Emas + Biru Langit:** Hijau NU (`#007A3D`) merepresentasikan identitas resmi Nahdlatul Ulama dan MTs. Manbail Futuh, sedangkan Kuning Emas (`#FFDA00`) dan Biru Langit (`#8AD8EC`) diambil langsung dari elemen bintang dan kubah pada logo Yayasan Manbail Futuh agar palet tetap ceria tanpa melanggar batas 2 warna inti + 1 aksen (R-29).
- **Tipografi Multi-Voice (Plus Jakarta Sans + Instrument Serif + Martian Mono):** `Plus Jakarta Sans` memberi karakter Neo-Grotesque yang ramah dan tajam untuk judul dan teks utama bahasa Indonesia, `Instrument Serif` hadir terbatas sebagai aksen editorial italic/display pada sorotan kata kunci halaman, sedangkan `Martian Mono` (`wdth 90`, `tabular-nums`) dipertahankan dari audit SuperHi khusus untuk penanda kategori berbingkai (*outlined badges*), jadwal latihan, NPSN, copyright, dan ticker pengumuman PPDB (R-06).
- **Floating Pill Navbar & Expanding Footer Pill dengan glass tipis:** Dibatasi tepat 2 elemen berkaca (`backdrop-filter: blur(8px-10px)`): Floating Navbar dan Kartu Footer Memanjang di desktop (`>= 1024px`) yang mengembang dari `76px` menjadi `316px` saat digulir ke bawah di atas kanvas tirai geometri NU datar (tanpa Three.js berat, R-10 & R-40). Di layar `< 1024px` dan mode `prefers-reduced-motion`, footer otomatis kembali statis bertumpuk.
- **Shadow hanya pada Navbar dan Dropdown Profil:** Menandai dua elemen yang benar-benar melayang di atas konten; kartu artikel, profil guru, dan blok informasi duduk rata (*flat*) dengan kontras permukaan atau garis tepi 1px agar hierarki tetap jernih, tanpa glow di elemen mana pun (R-12, R-13).
- **Halaman Galeri memakai latar gelap (`#111814`):** Mengikuti pola `/student-work` SuperHi agar foto kegiatan dan prestasi siswa tampil kontras dan tajam, sementara halaman bacaan (Home, Profil, Rubrik, Tentang Kami, PPDB) tetap terang demi kenyamanan membaca wali murid (R-21).
- **Maskot Geometris Santri:** Menggantikan maskot Wilson di SuperHi dengan karakter yang langsung terhubung ke identitas santri madrasah (peci geometris, ekspresi ramah) sehingga situs terasa hangat bagi anak usia MTs (R-22).

---

## 3. Palet Warna & Verifikasi Kontras WCAG 2.x (R-25, R-29)

Palet aktif dibatasi pada **2 warna inti** (Hijau NU, Kuning Emas) + **1 warna aksen** (Biru Langit) + **netral** (Putih, Sage Pucat, Charcoal Kehijauan). Seluruh rasio di bawah ini telah dihitung menggunakan formula luminansi relatif WCAG 2.x.

### 3.1 Tabel Verifikasi Kontras Teks & Komponen
| Pasangan Warna | Foreground | Background | Rasio | Teks Normal (4.5:1) | Teks Besar / UI (3.0:1) | Penggunaan |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| Putih di atas Hijau NU Primary | `#FFFFFF` | `#007A3D` | **5.45:1** | PASS | PASS | Tombol CTA utama, ticker PPDB, hero Galeri & PPDB |
| Putih di atas Hijau NU Deep | `#FFFFFF` | `#005A2B` | **8.41:1** | PASS | PASS | Hover CTA utama, tombol aktif |
| Putih di atas Hijau Forest | `#FFFFFF` | `#003B1C` | **12.79:1** | PASS | PASS | Footer madrasah, blok kontras gelap |
| Ink 90 di atas Putih | `#111814` | `#FFFFFF` | **18.03:1** | PASS | PASS | Judul & teks utama di latar putih |
| Ink 90 di atas Pale Sage | `#111814` | `#F3FAF6` | **17.02:1** | PASS | PASS | Teks utama di latar seksi alternatif |
| Ink 90 di atas Soft Mint | `#111814` | `#D5F2E1` | **15.13:1** | PASS | PASS | Hero Profil Sekolah, panel highlight |
| Hijau Deep di atas Soft Mint | `#005A2B` | `#D5F2E1` | **7.05:1** | PASS | PASS | Label kategori, link aksen di panel mint |
| Hijau Primary di atas Putih | `#007A3D` | `#FFFFFF` | **5.45:1** | PASS | PASS | Link teks, status aktif navigasi |
| Hijau Primary di atas Pale Sage | `#007A3D` | `#F3FAF6` | **5.15:1** | PASS | PASS | Label edisi Rubrik, tautan baca |
| Ink 90 di atas Kuning Emas | `#111814` | `#FFDA00` | **13.12:1** | PASS | PASS | Hero Tentang Kami, blok CTA PPDB |
| Ink 90 di atas Biru Langit | `#111814` | `#8AD8EC` | **11.26:1** | PASS | PASS | Hero Profil Guru, label sorotan |
| Ink 90 di atas Biru Langit Pucat | `#111814` | `#DDF4FA` | **15.80:1** | PASS | PASS | Kartu informasi pendukung |
| Ink 60 di atas Putih | `#4B5951` | `#FFFFFF` | **7.38:1** | PASS | PASS | Paragraf sekunder, caption, tanggal |
| Ink 60 di atas Pale Sage | `#4B5951` | `#F3FAF6` | **6.96:1** | PASS | PASS | Metadata kartu di latar sage |
| Putih di atas Galeri Gelap | `#FFFFFF` | `#111814` | **18.03:1** | PASS | PASS | Judul & caption di halaman Galeri |
| Soft Mint di atas Galeri Gelap | `#D5F2E1` | `#111814` | **15.13:1** | PASS | PASS | Label metadata poligon di Galeri |
| Kuning Emas di atas Forest | `#FFDA00` | `#003B1C` | **9.30:1** | PASS | PASS | Aksen tautan & sorotan di Footer |
| Border Input di atas Putih | `#758A7E` | `#FFFFFF` | **3.69:1** | N/A (Non-teks) | PASS | Batas input form & kontrol (WCAG 1.4.11) |

### 3.2 Blok Token CSS (`:root`) Siap Pakai
```css
:root {
  /* Core 1: Hijau Nahdlatul Ulama (NU) */
  --color-nu-10: #f3faf6;
  --color-nu-20: #d5f2e1;
  --color-nu-45: #16ab59;
  --color-nu-50: #007a3d;
  --color-nu-60: #005a2b;
  --color-nu-70: #003b1c;

  /* Core 2: Kuning Emas Bintang */
  --color-gold-20: #fff4b2;
  --color-gold-50: #ffda00;

  /* Accent: Biru Langit Kubah */
  --color-sky-10: #ddf4fa;
  --color-sky-50: #8ad8ec;

  /* Neutrals (green-tinted charcoal for harmony) */
  --color-white: #ffffff;
  --color-surface-alt: #f7faf8;
  --color-border-subtle: #d5e2da;
  --color-border-control: #758a7e;
  --color-ink-60: #4b5951;
  --color-ink-90: #111814;

  /* Semantic States (always paired with icon + text, never color alone) */
  --color-error-bg: #fef2f2;
  --color-error-text: #b91c1c;
  --color-success-bg: #ecfdf3;
  --color-success-text: #005a2b;

  /* Typography */
  --font-disp: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
  --font-text: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
  --font-serif: "Instrument Serif", Georgia, serif;
  --font-mono: "Martian Mono", ui-monospace, monospace;

  /* Fluid Type Scale (mobile -> desktop) */
  --text-h1: clamp(2.35rem, 5.8vw, 5.25rem);
  --text-h2: clamp(1.85rem, 4.2vw, 3.75rem);
  --text-h3: clamp(1.4rem, 2.8vw, 2.35rem);
  --text-h4: clamp(1.2rem, 2vw, 1.65rem);
  --text-body-lg: clamp(1.05rem, 1.4vw, 1.25rem);
  --text-body: 1rem;
  --text-caption: 0.875rem;
  --text-mono-xs: 0.75rem;

  /* Spacing Scale (8px rhythm) */
  --space-4: 0.25rem;
  --space-8: 0.5rem;
  --space-12: 0.75rem;
  --space-16: 1rem;
  --space-24: 1.5rem;
  --space-32: 2rem;
  --space-48: 3rem;
  --space-64: 4rem;
  --space-96: 6rem;
  --space-120: 7.5rem;

  /* Deliberate Radius Variation (R-11: not everything is a pill) */
  --radius-control: 8px;     /* Form inputs, search fields, metadata tags */
  --radius-card: 16px;       /* Foto guru, kartu artikel, kartu ekskul */
  --radius-panel: 24px;      /* Panel besar, dropdown Profil, featured card */
  --radius-footer: 32px;     /* Sudut atas footer */
  --radius-pill: 9999px;     /* Khusus Floating Navbar & tombol CTA */

  /* Dose-Capped Elevation & Glass (R-10, R-12, R-13: zero glow) */
  --glass-nav-bg: color-mix(in srgb, var(--color-white) 92%, transparent);
  --glass-nav-blur: 8px;
  --elevation-nav: 0 4px 12px rgba(0, 59, 28, 0.08);
  --elevation-dropdown: 0 12px 28px rgba(0, 59, 28, 0.14);

  /* Focus Indicator (R-32: >= 3:1 contrast) */
  --focus-ring: 2px solid var(--color-nu-50);
  --focus-ring-offset: 3px;

  /* Motion Signature (adapted from SuperHi audit) */
  --timing-fade: 0.2s;
  --easing-fade: cubic-bezier(0.37, 0, 0.63, 1);
  --timing-move: 0.4s;
  --easing-move: cubic-bezier(0.34, 1.56, 0.64, 1);
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --timing-fade: 0s;
    --timing-move: 0s;
  }
}
```

---

## 4. Identitas Maskot Geometris Santri, Slot Logo, & Kebijakan Foto Dump

Sesuai keputusan pemilik proyek (poin 3 dan 5):

### 4.1 Maskot Geometris Santri ("Si Santri Geometris")
- **Bentuk Dasar:** Lingkaran berdiameter 64px hingga 80px berwarna Hijau NU (`#007A3D`) dengan **peci hitam geometris** (trapesium membulat `#111814` dengan garis aksen putih tipis) miring ringan 4 derajat di bagian atas.
- **Ekspresi Wajah:** Mata titik/lengkung sederhana dan senyum lebar berwarna putih (`#FFFFFF`), gaya vektor datar (*flat geometric SVG*) agar ringan (< 3 KB), tajam di segala layar, dan memiliki karakter hangat seperti Wilson milik SuperHi.
- **Tiga Variasi Pose Kontekstual (Bukan Loop Tanpa Henti):**
  1. *Pose Menyapa (Hero Home):* Wajah tersenyum penuh; berkedip lembut satu kali saat halaman termuat atau saat diarahkan kursor/diklik.
  2. *Pose Melambai (Hero Tentang Kami):* Tangan geometris kecil melambai di sisi kanan atas lingkaran di atas latar Kuning Emas (`#FFDA00`).
  3. *Pose Mengajak (Banner & Hero PPDB):* Ekspresi antusias mengarah ke tombol pendaftaran PPDB.

### 4.2 Slot Logo MTs. Manbail Futuh (Sementara)
- Di pojok kiri Floating Pill Navbar dan Footer dipasang komponen `<SchoolLogo />` terpusat.
- Selama file SVG/PNG resolusi tinggi belum diserahkan, tampilkan emblem geometris bersih bertuliskan **`[LOGO]`** + teks **`MTs. Manbail Futuh`** dalam `Plus Jakarta Sans` Bold, dengan properti `src` yang tinggal diganti satu baris ketika logo final tersedia (patuh R-23).

### 4.3 Kebijakan Foto Dump & Data Placeholder (R-23, R-38)
- **Foto Dump:** Semua slot foto kegiatan, profil guru, fasilitas, dan galeri menggunakan komponen gambar dengan rasio terkunci (`aspect-ratio` + `width` & `height` eksplisit sesuai R-40) berwujud ilustrasi/kartu placeholder geometris atau foto stok yang diberi label halus di sudut gambar seperti `Foto Sementara` (atau `Ilustrasi Sementara`) agar tidak pernah menyamar sebagai dokumentasi asli sekolah.
- **Data Teks & Angka:** Data resmi yang sudah terverifikasi (Nama MTs. Manbail Futuh, NPSN `20582677`, Akreditasi A, Alamat Jl. Masjid Besar Baiturrahman Desa Beji Kec. Jenu Kab. Tuban, motto resmi, Kepala Madrasah Ahmad Zaki Huda, S.Ag., M.Pd.I) ditampilkan secara utuh. Data yang belum diserahkan (daftar nama guru lengkap, jadwal jam pelajaran detail, nomor WhatsApp panitia PPDB, tanggal gelombang PPDB, testimoni wali murid) ditulis sebagai placeholder jujur yang mudah diedit lewat CMS, contoh: `[NOMOR WA PANITIA PPDB]`, `[NAMA GURU - ISI VIA CMS]`. **Tidak ada statistik atau testimoni fiktif.**

---

## 5. Spesifikasi Komponen Global

### 5.1 Top Announcement Marquee Bar (Pengumuman PPDB)
- **Tampilan:** Pita penuh di paling atas halaman (tinggi 40px), latar Hijau NU (`#007A3D`), teks `Martian Mono` 12px uppercase putih (`#FFFFFF`).
- **Isi:** Pengumuman PPDB yang dapat dikelola dari CMS, contoh: `PPDB MTs. MANBAIL FUTUH DIBUKA • AKREDITASI A • DESA BEJI JENU TUBAN • DAFTAR SEKARANG`.
- **Aksesibilitas & Preferensi Pemilik:** Sesuai keputusan pemilik proyek (override R-39 untuk tombol jeda/tutup eksplisit), bilah pengumuman tampil penuh tanpa tombol Jeda maupun Tutup. Gerak marquee tetap berhenti saat pointer hover, fokus keyboard (`:focus-visible`), dan saat `prefers-reduced-motion: reduce` aktif.

### 5.2 Floating Pill Navbar
- **Desktop (`>= 1024px`):** Melayang (`position: sticky; top: 12px`), kapsul (`border-radius: 9999px`), tinggi 60px, latar `--glass-nav-bg`, `backdrop-filter: blur(8px)`, shadow `--elevation-nav`.
  - **Kiri:** `<SchoolLogo />` + 5 menu utama: `Home`, `Profil` (tombol dropdown dengan chevron, mendukung klik dan keyboard `Enter`/`Escape`), `Rubrik`, `Galeri`, `Tentang Kami`.
  - **Kanan:** Tombol ikon `Cari` (`aria-label="Cari berita atau profil"`) + tombol teks/outline **`SiMadDu`** (tautan ke `/login`) + tombol pill primer Hijau NU **`PPDB`** (tautan ke `/ppdb`).
- **Dropdown `Profil`:** Panel melayang (`border-radius: 24px`, latar putih, border `1px solid #d5e2da`, `--elevation-dropdown`) menampilkan 4 sub-menu dalam grid 2x2:
  1. `Profil Sekolah` (Identitas, Visi Misi, Sambutan Kepala Madrasah)
  2. `Profil Guru` (Direktori pendidik dan tenaga kependidikan)
  3. `Proses Pendidikan` (Kurikulum Kemenag, Aswaja NU, pembiasaan harian)
  4. `Ekstrakurikuler & Fasilitas` (Pengembangan bakat siswa dan sarana madrasah)
- **Tablet (`640px - 1023px`) & Mobile (`< 640px`):**
  - Navbar kapsul tetap ringkas (tinggi 56px) agar tidak menyita layar (patuh `antislop-layoutmobile`): kiri `<SchoolLogo />`, kanan tombol pill **`PPDB`** + tombol **`Menu`** berlabel teks jelas (bukan ikon garis tiga tanpa label).
  - Klik **`Menu`** membuka *full-screen drawer* yang menutup saat `Escape`, menampilkan seluruh 5 menu utama, accordion `Profil` (4 sub-menu), kolom pencarian cepat, dan tombol **`Login SiMadDu (/login)`**. Semua tautan memiliki tinggi sentuh minimal **44px** dengan jarak antar tombol minimal 8px.

### 5.3 Footer
- Panel berujung atas membulat (`32px 32px 0 0`), latar Hijau Forest (`#003B1C`), teks putih dan aksen Kuning Emas (`#FFDA00`).
- **Struktur 3 Kolom Sesuai Kebutuhan Nyata (Bukan 4 Kolom Template):**
  1. Identitas MTs. Manbail Futuh, motto resmi, alamat Jl. Masjid Besar Baiturrahman, Desa Beji, Kec. Jenu, Kab. Tuban, Jawa Timur.
  2. Navigasi Cepat: Home, Profil (4 sub-halaman), Rubrik, Galeri, Tentang Kami.
  3. Layanan: Pendaftaran PPDB (`/ppdb`), Login SiMadDu (`/login`), Kontak Resmi (`[WA / Email dari CMS]`).

---

## 6. Variasi Komposisi & Rencana Halaman (RHYTHM 3)

Setiap halaman memiliki hero *color-block* khas dan urutan seksi yang disusun berdasarkan kebutuhan informasi madrasah, bukan urutan template AI generik.

### 6.1 Halaman `Home` (`/`)
1. **Hero Geometris Pop (Latar Putih `#FFFFFF`):**
   - Potongan bentuk geometris datar di 4 sudut tepi layar (segi lima Kuning Emas di kiri atas, lengkung kubah Biru Langit di kanan atas, lingkaran Hijau NU di kiri bawah, bintang delapan Hijau Vibrant di kanan bawah).
   - Tengah: Maskot Geometris Santri menyapa, Headline H1 besar *"Unggul dalam Prestasi, Berakhlak Mulia & Berbudaya Lingkungan"*, subheadline singkat tentang MTs. Manbail Futuh Beji Jenu Tuban, dan 2 tombol CTA spesifik: **`Daftar PPDB`** (Hijau NU) dan **`Baca Rubrik Mingguan`** (Charcoal).
2. **Sorotan Rubrik Mingguan (Komposisi Editorial Asimetris 2 Kolom):**
   - Latar Pale Sage (`#F3FAF6`). Kiri (60%): 1 kartu berita utama minggu ini (foto rasio 16:10, badge `Martian Mono` kategori & tanggal, judul H3, ringkasan 2 baris). Kanan (40%): daftar vertikal 3 berita mingguan terbaru tanpa duplikasi ukuran kartu.
3. **Empat Pilar Profil Madrasah (Panel Terstruktur Bervariasi):**
   - Latar Putih (`#FFFFFF`). Judul rata kiri + 4 panel menuju sub-halaman Profil (*Profil Sekolah*, *Profil Guru*, *Proses Pendidikan*, *Ekstrakurikuler & Fasilitas*) dengan tata letak 2 baris asimetris (7:5 lalu 5:7 pada desktop, 2 kolom pada tablet, 1 kolom pada ponsel) dan pewarnaan lembut berbeda per panel (`#D5F2E1`, `#DDF4FA`, `#FFF4B2`, `#F3FAF6`) agar tidak seragam seperti *copy-paste feature cards* (R-14).
4. **Cuplikan Galeri Madrasah (Strip Gelap Kontras `#111814`):**
   - Transisi tegas ke kanvas gelap. Header rata kiri dengan label poligon `Martian Mono` (`GALERI` `KEGIATAN`) + 3–4 foto pilihan berasio variatif dengan caption singkat dan tautan **`Lihat Semua Galeri`** menuju `/galeri`.
5. **Panel Interaktif 3 Tab "Akses Cepat" (Adaptasi SuperHi):**
   - Latar Putih (`#FFFFFF`). Tiga tab interaktif (`Calon Siswa & PPDB` | `Wali Murid` | `Guru & SiMadDu`) yang mengganti isi panel tanpa perpindahan halaman, masing-masing memiliki penjelasan konkret dan tombol tujuan nyata (`/ppdb`, `/rubrik`, `/login`).
6. **Blok Ajakan PPDB Penutup (Color-Block Kuning Emas `#FFDA00`):**
   - Panel melengkung (`24px`) berisi Maskot Santri pose mengajak, jadwal ringkas pendaftaran (diisi via CMS), tombol **`Lihat Syarat & Alur PPDB`** (`/ppdb`), dan tombol **`Hubungi Panitia`**.

### 6.2 Halaman `Profil` (4 Sub-Halaman)
- **`/profil/sekolah`:** Hero Soft Mint (`#D5F2E1`). Tabel ringkas identitas resmi (NPSN `20582677`, Akreditasi A, Status Swasta, Yayasan Manbail Futuh), seksi Sambutan Kepala Madrasah (2 kolom: foto placeholder + teks), panel Visi dan Misi (2 kolom kontras, bukan daftar bullet polos), dan bagan ringkas struktur organisasi.
- **`/profil/guru`:** Hero Biru Langit (`#8AD8EC`). Filter rumpun pelajaran berbentuk tab (`Semua`, `Pimpinan`, `PAI & Aswaja`, `Sains & Matematika`, `Bahasa`, `Umum & Tendik`) yang menyaring daftar guru secara instan. Grid responsif: 1 kolom (mobile), 2 kolom (tablet), 4 kolom (desktop). Setiap kartu guru menampilkan foto 4:5 (placeholder inisial/geometris bila kosong), nama, dan mata pelajaran.
- **`/profil/proses-pendidikan`:** Hero Hijau NU (`#007A3D`, teks putih). Penjelasan perpaduan Kurikulum Kemenag RI dan Kurikulum Kepesantrenan Aswaja NU. Alur pembiasaan harian disajikan dalam format **daftar editorial bernomor `Martian Mono` (`01`, `02`, `03`, dst.)** sesuai jumlah kegiatan nyata madrasah (bukan paksaan 3 langkah template).
- **`/profil/ekstrakurikuler-fasilitas`:** Hero Pale Sage (`#F3FAF6`) dengan aksen tipografi editorial `Instrument Serif`, *tab switcher* utama `Ekstrakurikuler` dan `Fasilitas Madrasah` lengkap dengan jumlah item nyata (mendukung hash `#ekstrakurikuler` dan `#fasilitas`), bar filter bidang berwarna fungsional dan pencarian instan. Ekstrakurikuler berfoto tampil pada grid 3 kolom dengan `.spring-hover`, zoom gambar halus, badge kategori `Martian Mono` berbingkai, serta lightbox dengan navigasi Sebelumnya/Berikutnya; ekstrakurikuler tanpa foto ditampilkan terpisah pada seksi daftar editorial 2 kolom yang ringkas tanpa kotak kosong raksasa.

### 6.3 Halaman `Rubrik` (`/rubrik` & `/rubrik/[slug]`)
- **`/rubrik`:** Hero ringkas Putih + aksen label `Martian Mono` edisi terbaru. Filter kategori (`Semua`, `Kegiatan`, `Prestasi`, `Karya Siswa`, `Pengumuman`, `Ke-NU-an`) + kotak pencarian judul berita (dengan `<label>` terlihat). Berita terbaru tampil sebagai *featured horizontal card*, diikuti grid 2–3 kolom untuk arsip berita mingguan.
- **`/rubrik/[slug]`:** Tata letak artikel fokus baca (`max-width: 720px`, `line-height: 1.7`), breadcrumb (`Home / Rubrik / Kategori`), gambar cover `16:9` (`radius: 24px`), metadata penulis dan tanggal, isi artikel terstruktur, tombol **Bagikan ke WhatsApp** dan **Salin Tautan** (dengan umpan balik teks "Tautan tersalin"), serta 3 berita terkait.

### 6.4 Halaman `Galeri` (`/galeri`)
- **Hero:** Penuh Hijau NU (`#007A3D`), teks putih rata kiri, badge poligon garis putih `Martian Mono` (`GALERI` `MTs.` `MANBAIL` `FUTUH`).
- **Area Konten:** Latar gelap `#111814`. Filter kategori (`Semua`, `Kegiatan`, `Prestasi`, `Ekstrakurikuler`, `Fasilitas`), grid foto responsif dengan rasio terkunci agar tidak terjadi *layout shift*, dan **Lightbox Modal** (navigasi panah kiri/kanan, tombol tutup jelas, dukungan `Escape` dan fokus kembali ke pemicu saat ditutup).

### 6.5 Halaman `Tentang Kami` (`/tentang-kami`)
- **Hero:** Penuh Kuning Emas (`#FFDA00`), Maskot Santri melambai, headline hitam kontras tinggi.
- **Isi:** Sejarah singkat MTs. Manbail Futuh dan keterkaitannya dengan Pondok Pesantren Manbail Futuh Beji Jenu Tuban, nilai pendidikan (Aswaja NU dan Berbudaya Lingkungan), accordion **FAQ spesifik calon wali murid MTs** (kurikulum pesantren/reguler, jam belajar, cara daftar PPDB, kontak TU), dan kartu lokasi + kontak (embed peta ringan/tautan Google Maps, tombol WhatsApp, alamat lengkap).

### 6.6 Halaman `PPDB` (`/ppdb`)
- **Hero:** Penuh Hijau NU (`#007A3D`) dengan aksen Kuning Emas (`#FFDA00`) dan Maskot Santri pose mengajak.
- **Isi:** Status gelombang pendaftaran (dikelola dari CMS), **Alur Pendaftaran** bernomor `Martian Mono`, **Persyaratan Berkas** dalam checklist bersih, **Jadwal Penting**, **Formulir Minat / Pendaftaran Online** (atau tombol langsung ke formulir resmi / WhatsApp Panitia PPDB dengan validasi input dan umpan balik nyata), serta **FAQ Khusus PPDB**.

### 6.7 Halaman `/login` (Portal SiMadDu®)
- Rute `/login` dipersiapkan secara khusus agar akses **SiMadDu®** tidak pernah mati: pada implementasi frontend, `/login` berfungsi sebagai rute gerbang/redirect ke portal SiMadDu® eksisting, dilengkapi tautan kembali ke halaman utama MTs. Manbail Futuh.

---

## 7. Standar State UI, CMS, & Responsivitas (R-03, R-27, R-39, R-40)

### 7.1 Tiga State Wajib pada Setiap Tampilan Data (Rubrik, Guru, Galeri, Pencarian)
Setiap komponen yang mengambil data dari CMS wajib merancang 3 state secara eksplisit:
- **Loading State:** Teks status terbaca pembaca layar (*"Memuat berita Rubrik..."*) disertai kerangka pemuatan proporsional dengan dimensi tinggi tetap agar tidak melompat.
- **Empty State:** Menjelaskan penyebab kekosongan dan tindakan selanjutnya. Contoh saat filter Rubrik kosong: *"Belum ada berita pada kategori ini. Pilih kategori Semua atau hapus kata pencarian."*
- **Error State:** Menjelaskan kegagalan dengan bahasa lugas dan tombol coba lagi: *"Gagal memuat data Rubrik. Periksa koneksi internet Anda lalu tekan Muat Ulang."*

### 7.2 Skema Koleksi CMS (Untuk Admin & Guru)
Agar guru dan tim humas bisa mengelola konten mingguan tanpa menyentuh kode, CMS (rekomendasi: **Sanity CMS** atau **Keystatic / Supabase Admin**) menyediakan 5 koleksi sederhana:
1. **`rubrik`** (Berita Mingguan): Judul, slug, kategori, tanggal terbit, penulis, ringkasan, gambar cover, isi artikel, status *featured*.
2. **`galeri`**: Judul foto/album, kategori, tanggal kegiatan, gambar, deskripsi singkat.
3. **`guru`**: Nama lengkap, jabatan/mapel, rumpun, foto (opsional), urutan tampil.
4. **`ppdb_settings`**: Status buka/tutup pendaftaran, teks ticker pengumuman atas, jadwal gelombang, syarat berkas, nomor WhatsApp panitia, tautan formulir.
5. **`ekskul_fasilitas`**: Tipe (Ekstrakurikuler / Fasilitas), nama, jadwal (untuk ekskul), deskripsi singkat, foto.

### 7.3 Aturan Responsif 3-State (`antislop-layoutmobile`)
| Rentang Lebar | Perilaku Tata Letak |
| :--- | :--- |
| **Ponsel (`< 640px`)** | Semua grid multi-kolom runtuh ke 1 kolom. Padding seksi turun menjadi `48px` (bukan `96px` desktop). Tinggi hero menyesuaikan konten (`auto`, dilarang `100vh`). Semua target sentuh minimal `44x44px` dengan jarak minimal `8px`. Nol *horizontal overflow*. |
| **Tablet (`640px - 1023px`)** | Grid artikel, guru, galeri, dan profil masuk ke tata letak **2 kolom** agar kartu tidak terlalu lebar melar ataupun sempit berdesakan. |
| **Desktop (`>= 1024px`)** | Navbar pill lengkap dengan dropdown Profil 2x2. Grid editorial asimetris (60/40, 7:5, 4 kolom direktori guru) dan padding seksi lega `80px - 112px`. |

### 7.4 Standar Aksesibilitas & Performa
- Base CSS menetapkan `cursor: pointer` pada seluruh elemen interaktif aktif dan `cursor: not-allowed` pada kontrol nonaktif (R-39).
- Seluruh dokumen HTML memiliki `<html lang="id">`, `<title>` unik per halaman, landmark `<header>`, `<nav>`, `<main>`, `<footer>`, skip link *"Lewati ke konten utama"*, satu `<h1>` per halaman, dan urutan heading berjenjang tanpa lompatan.
- Fokus keyboard (`:focus-visible`) menggunakan ring 2px Hijau NU (`#007A3D`) di mode terang dan Kuning Emas (`#FFDA00`) di mode gelap Galeri (rasio kontras jauh di atas 3:1).
- Gambar hero tidak memakai `loading="lazy"` dan memakai `fetchpriority="high"`; seluruh gambar lain memiliki dimensi intrinsik / `aspect-ratio` untuk mencegah pergeseran tata letak (R-40).
