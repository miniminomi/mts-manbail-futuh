import type { Metadata } from "next";
import Link from "next/link";
import { AlumniSection } from "@/components/AlumniSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TentangHeroInteractive } from "@/components/TentangHeroInteractive";
import { SCHOOL_IDENTITY, TENTANG_FAQ } from "@/lib/data/fallback";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Sejarah, nilai kepesantrenan Aswaja NU, pertanyaan umum (FAQ), lokasi Desa Beji Jenu Tuban, dan kontak resmi MTs. Manbail Futuh.",
};

export default function TentangKamiPage() {
  return (
    <>
      <TentangHeroInteractive />

      {/* Cerita & Nilai Madrasah */}
      <section className="bg-white px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="font-mono-label uppercase text-[var(--color-nu-50)]">
              AKAR SEJARAH & YAYASAN
            </span>
            <h2
              className="font-display mt-2 font-extrabold text-[var(--color-ink-90)]"
              style={{ fontSize: "var(--text-h2)", lineHeight: 1.08 }}
            >
              Bagian dari Ekosistem Pendidikan Manbail Futuh
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-60)] sm:text-lg">
              MTs. Manbail Futuh berdiri di bawah naungan{" "}
              <strong className="text-[var(--color-ink-90)]">
                {SCHOOL_IDENTITY.foundation}
              </strong>{" "}
              di Desa Beji, Kecamatan Jenu, Kabupaten Tuban. Di kawasan yang
              sama terdapat jenjang pendidikan terpadu mulai dari RA, MI, MTs,
              MA, hingga SMK Manbail Futuh.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-60)] sm:text-lg">
              Dengan akreditasi {SCHOOL_IDENTITY.accreditation}, madrasah
              membimbing peserta didik agar siap melanjutkan studi ke jenjang
              atas sekaligus menjaga akhlak dan tradisi keilmuan warga
              Nahdlatul Ulama.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            <ScrollReveal delayMs={40}>
              <div className="spring-hover h-full rounded-[var(--radius-panel)] bg-[var(--color-nu-20)] p-6">
                <span className="font-mono-label uppercase text-[var(--color-nu-60)]">
                  NILAI 01
                </span>
                <h3 className="font-display mt-2 text-xl font-extrabold text-[var(--color-ink-90)]">
                  Amaliyah Aswaja NU
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-90)]/85">
                  Menumbuhkan sikap moderat, hormat kepada guru dan orang tua,
                  serta istiqamah dalam ibadah sehari-hari.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={100}>
              <div className="spring-hover h-full rounded-[var(--radius-panel)] bg-[var(--color-sky-10)] p-6">
                <span className="font-mono-label uppercase text-[var(--color-ink-90)]">
                  NILAI 02
                </span>
                <h3 className="font-display mt-2 text-xl font-extrabold text-[var(--color-ink-90)]">
                  Berbudaya Lingkungan
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-90)]/85">
                  Membiasakan kepedulian nyata terhadap kebersihan ruang belajar,
                  penghijauan halaman, dan hemat energi.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delayMs={160} className="sm:col-span-2">
              <div className="spring-hover rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-alt)] p-6">
                <span className="font-mono-label uppercase text-[var(--color-nu-50)]">
                  NILAI 03
                </span>
                <h3 className="font-display mt-2 text-xl font-extrabold text-[var(--color-ink-90)]">
                  Terbuka untuk Wali Murid
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-60)]">
                  Informasi perkembangan kegiatan mingguan dipublikasikan lewat
                  Rubrik dan Galeri resmi madrasah.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FAQ Khusus Madrasah */}
      <section className="bg-[var(--color-nu-10)] px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="font-mono-label uppercase text-[var(--color-nu-60)]">
              TANYA JAWAB
            </span>
            <h2
              className="font-display mt-2 font-extrabold text-[var(--color-ink-90)]"
              style={{ fontSize: "var(--text-h2)", lineHeight: 1.08 }}
            >
              Pertanyaan Umum Wali Murid
            </h2>
          </div>
          <div className="mt-8">
            <FaqAccordion items={TENTANG_FAQ} />
          </div>
        </div>
      </section>

      {/* Bagian Khusus Alumni */}
      <AlumniSection />

      {/* Lokasi & Kontak Resmi */}
      <section id="kontak" className="bg-white px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[1360px] rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-alt)] p-6 sm:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono-label uppercase text-[var(--color-nu-50)]">
                LOKASI & KONTAK RESMI
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold text-[var(--color-ink-90)]">
                Kunjungi Sekolah MTs. Manbail Futuh
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-60)]">
                {SCHOOL_IDENTITY.address}
              </p>
              <dl className="mt-6 space-y-3 text-sm">
                <div>
                  <dt className="font-semibold text-[var(--color-ink-90)]">
                    Telepon / WhatsApp Tata Usaha & Panitia PPDB
                  </dt>
                  <dd className="text-[var(--color-ink-60)]">
                    {SCHOOL_IDENTITY.phonePlaceholder}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--color-ink-90)]">
                    Email Madrasah
                  </dt>
                  <dd className="text-[var(--color-ink-60)]">
                    {SCHOOL_IDENTITY.emailPlaceholder}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--color-ink-90)]">
                    Jam Pelayanan Kantor
                  </dt>
                  <dd className="text-[var(--color-ink-60)]">
                    Hari aktif belajar (Sabtu sampai Kamis, sesuai jam kerja madrasah)
                  </dd>
                </div>
              </dl>
            </div>
            <div className="flex flex-col justify-center gap-3 lg:col-span-5 lg:items-end">
              <a
                href={SCHOOL_IDENTITY.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="spring-hover inline-flex min-h-[48px] items-center rounded-full bg-[var(--color-nu-50)] px-6 py-3 text-base font-bold text-white hover:bg-[var(--color-nu-60)]"
              >
                Buka Lokasi di Google Maps
              </a>
              <Link
                href="/ppdb"
                className="inline-flex min-h-[48px] items-center rounded-full border border-[var(--color-border-control)] bg-white px-6 py-3 text-base font-bold text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
              >
                Daftar PPDB Sekarang
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
