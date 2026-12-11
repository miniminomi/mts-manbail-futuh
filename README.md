# Website Resmi MTs. Manbail Futuh

Website resmi MTs. Manbail Futuh (Desa Beji, Kec. Jenu, Kab. Tuban, Jawa Timur) yang dibangun dengan **Next.js App Router**, **TypeScript**, **Tailwind CSS**, dan **Sanity CMS**.

## Fitur Utama
- **Desain Playful-Editorial Hijau NU:** Mengikuti spesifikasi pada `DESIGN.md` dengan verifikasi kontras WCAG 2.x dan aturan aksesibilitas.
- **Navigasi Lengkap:** Home, Profil (`Profil Sekolah`, `Profil Guru`, `Proses Pendidikan`, `Ekstrakurikuler & Fasilitas`), Rubrik (Berita Mingguan), Galeri (latar gelap + Lightbox), Tentang Kami, PPDB, serta rute `/login` untuk akses SiMadDu.
- **CMS Terintegrasi (`/studio`):** Admin dan guru dapat mengelola berita mingguan Rubrik, Galeri, Direktori Guru, Ekstrakurikuler & Fasilitas, serta pengaturan PPDB secara mandiri.

## Cara Menjalankan di Komputer Lokal

1. Masuk ke folder proyek dan pasang dependensi:
   ```bash
   npm install
   ```
2. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
3. Buka `http://localhost:3000` di browser. Tanpa konfigurasi `.env.local`, website tetap berjalan menggunakan data dan foto placeholder sementara yang siap diganti.

## Cara Menghubungkan Sanity CMS

1. Buat akun dan proyek baru di [sanity.io/manage](https://www.sanity.io/manage) (paket gratis sudah mencukupi untuk skala sekolah).
2. Salin **Project ID** dan nama dataset (biasanya `production`).
3. Salin file `.env.example` menjadi `.env.local` dan isi nilainya:
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=project_id_anda
   NEXT_PUBLIC_SANITY_DATASET=production
   NEXT_PUBLIC_SANITY_API_VERSION=2026-01-01
   ```
4. Pada pengaturan proyek di sanity.io/manage -> **API -> CORS Origins**, tambahkan `http://localhost:3000` dan domain produksi Anda (aktifkan *Allow credentials*).
5. Restart `npm run dev`, lalu buka `http://localhost:3000/studio` untuk mulai login dan mengisi konten.

## Mengganti Logo & Foto Sementara
- **Logo Sekolah:** Ubah properti `logoSrc` pada komponen `src/components/SchoolLogo.tsx` atau simpan file logo di folder `public/` lalu arahkan komponen ke file tersebut.
- **Foto & Berita:** Unggah langsung melalui dashboard `/studio` pada koleksi **Rubrik**, **Galeri**, **Guru**, **Ekskul & Fasilitas**, dan **Pengaturan PPDB**.
