import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { ProfilHeroInteractive } from "@/components/ProfilHeroInteractive";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Proses Pendidikan",
  description:
    "Integrasi kurikulum Kementerian Agama RI, muatan kepesantrenan Aswaja NU, dan pembiasaan harian di MTs. Manbail Futuh.",
};

const DAILY_FLOW = [
  {
    num: "01",
    title: "Penyambutan & Pembiasaan Pagi",
    detail:
      "Siswa memulai pagi dengan budaya salam, pembacaan doa belajar, Asmaul Husna, dan sholat Dhuha berjamaah sebelum jam pelajaran pertama.",
  },
  {
    num: "02",
    title: "Pembelajaran Kurikulum Madrasah (Kemenag RI)",
    detail:
      "Materi umum (Matematika, IPA, IPS, Bahasa Indonesia, Bahasa Inggris) diajarkan sejajar dengan rumpun Pendidikan Agama Islam dan Bahasa Arab.",
  },
  {
    num: "03",
    title: "Muatan Kepesantrenan & Ke-NU-an (Aswaja)",
    detail:
      "Penguatan pemahaman akhlak, fiqih amaliyah warga Nahdlatul Ulama, serta pengenalan kitab dasar bagi siswa reguler maupun santri mukim.",
  },
  {
    num: "04",
    title: "Pembelajaran Berbudaya Lingkungan",
    detail:
      "Penerapan kebiasaan menjaga kebersihan ruang kelas, pengelolaan sampah terpilah, dan perawatan taman hijau madrasah.",
  },
  {
    num: "05",
    title: "Pengembangan Bakat di Ekstrakurikuler",
    detail:
      "Pendampingan minat siswa di luar jam intrakurikuler melalui Pramuka, Hadrah, Kaligrafi, PMR, olahraga, dan bimbingan lomba.",
  },
];

export default function ProsesPendidikanPage() {
  return (
    <>
      <ProfilHeroInteractive
        tone="nu"
        activeSlug="proses-pendidikan"
        badgeText="03 / KURIKULUM & PEMBIASAAN"
        titlePrefix="Ilmu Pengetahuan,"
        titleAccent="Adab Santri,"
        titleSuffix="dan Peduli Lingkungan"
        subtitle="Pendidikan di MTs. Manbail Futuh dirancang utuh antara pembelajaran kelas, pembiasaan ibadah harian, dan lingkungan pesantren yang kondusif."
      />

      <section className="bg-white px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[1360px]">
          <div className="max-w-2xl">
            <span className="mono-outlined-badge inline-block rounded-[var(--radius-control)] border border-[var(--color-nu-50)]/40 bg-[var(--color-nu-10)] px-2.5 py-1.5 text-[var(--color-nu-60)]">
              Alur Pembinaan Harian
            </span>
            <h2
              className="font-display mt-3 font-extrabold text-[var(--color-ink-90)]"
              style={{ fontSize: "var(--text-h2)", lineHeight: 1.08 }}
            >
              Lima Pilar{" "}
              <span className="font-editorial italic text-[var(--color-nu-60)]">
                Proses Belajar
              </span>{" "}
              di Madrasah
            </h2>
          </div>

          <ol className="mt-10 divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
            {DAILY_FLOW.map((step, idx) => (
              <li key={step.num}>
                <ScrollReveal delayMs={idx * 80}>
                  <div className="group grid grid-cols-1 gap-4 rounded-[var(--radius-card)] px-2 py-7 transition-colors hover:bg-[var(--color-nu-10)]/80 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:px-4">
                    <div className="sm:col-span-2">
                      <span className="mono-outlined-badge inline-flex min-h-[36px] min-w-[56px] items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-nu-50)]/40 bg-[var(--color-nu-10)] text-base font-bold text-[var(--color-nu-60)] transition-colors group-hover:bg-[var(--color-nu-50)] group-hover:text-white">
                        {step.num}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-extrabold text-[var(--color-ink-90)] transition-colors group-hover:text-[var(--color-nu-60)] sm:col-span-4 sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[var(--color-ink-60)] sm:col-span-6">
                      {step.detail}
                    </p>
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/profil/ekstrakurikuler-fasilitas"
              className="spring-hover group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--color-nu-50)] px-6 py-3 text-sm font-bold text-white"
            >
              <span>Lihat Ekstrakurikuler & Fasilitas</span>
              <ArrowRightIcon className="h-3.5 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/ppdb"
              className="spring-hover inline-flex min-h-[48px] items-center rounded-full border border-[var(--color-border-control)] px-6 py-3 text-sm font-bold text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
            >
              Informasi Pendaftaran PPDB
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
