import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { PlaceholderPhoto } from "@/components/PlaceholderPhoto";
import { ProfilHeroInteractive } from "@/components/ProfilHeroInteractive";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SCHOOL_IDENTITY } from "@/lib/data/fallback";

export const metadata: Metadata = {
  title: "Profil Sekolah",
  description:
    "Identitas resmi, sambutan Kepala Madrasah, visi, misi, dan struktur organisasi MTs. Manbail Futuh Beji, Jenu, Tuban.",
};

const IDENTITY_ROWS = [
  { label: "Nama Madrasah", value: SCHOOL_IDENTITY.name },
  { label: "NPSN", value: SCHOOL_IDENTITY.npsn },
  { label: "Status / Akreditasi", value: `${SCHOOL_IDENTITY.status} / Akreditasi ${SCHOOL_IDENTITY.accreditation}` },
  { label: "Kepala Madrasah", value: SCHOOL_IDENTITY.headmaster },
  { label: "Naungan Yayasan", value: SCHOOL_IDENTITY.foundation },
  { label: "Afiliasi", value: SCHOOL_IDENTITY.affiliation },
  { label: "Alamat Lengkap", value: SCHOOL_IDENTITY.address },
];

export default function ProfilSekolahPage() {
  return (
    <>
      <ProfilHeroInteractive
        tone="mint"
        activeSlug="sekolah"
        badgeText={`NPSN ${SCHOOL_IDENTITY.npsn} * AKREDITASI ${SCHOOL_IDENTITY.accreditation} * ${SCHOOL_IDENTITY.status.toUpperCase()}`}
        titlePrefix="Identitas &"
        titleAccent="Arah Pendidikan"
        titleSuffix="Madrasah"
        subtitle={`${SCHOOL_IDENTITY.motto}.`}
      />

      {/* Tabel Identitas + Sambutan */}
      <section className="bg-white px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-5">
            <h2 className="font-display text-2xl font-extrabold text-[var(--color-ink-90)] sm:text-3xl">
              Data Pokok Madrasah
            </h2>
            <dl className="mt-5 divide-y divide-[var(--color-border-subtle)] rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-alt)] px-5">
              {IDENTITY_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="-mx-2 rounded-[var(--radius-control)] px-2 py-3.5 transition-colors hover:bg-white"
                >
                  <dt className="font-mono-label uppercase text-[var(--color-ink-60)]">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[var(--color-ink-90)]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="lg:col-span-7">
            <div className="spring-hover rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-[var(--color-nu-10)] p-6 hover:border-[var(--color-nu-50)] sm:p-10">
              <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-12">
                <div className="sm:col-span-4">
                  <PlaceholderPhoto
                    src="/images/kepala-madrasah.png"
                    alt={`Foto Kepala MTs. Manbail Futuh ${SCHOOL_IDENTITY.headmaster}`}
                    aspect="portrait"
                    tone="nu"
                    objectPosition="top"
                    priority
                    className="rounded-[var(--radius-card)] border border-[var(--color-nu-50)]/20"
                  />
                </div>
                <div className="sm:col-span-8">
                  <span className="mono-outlined-badge inline-block rounded-[var(--radius-control)] border border-[var(--color-nu-60)]/35 bg-white px-2.5 py-1.5 text-[var(--color-nu-60)]">
                    Sambutan Kepala Madrasah
                  </span>
                  <h2 className="font-display mt-3 text-2xl font-extrabold text-[var(--color-ink-90)] sm:text-3xl">
                    {SCHOOL_IDENTITY.headmaster}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-60)]">
                    Assalamu&apos;alaikum warahmatullahi wabarakatuh. Selamat
                    datang di portal resmi MTs. Manbail Futuh Desa Beji, Kec.
                    Jenu, Kab. Tuban. Website ini hadir sebagai jendela informasi
                    terbuka bagi wali murid, calon peserta didik, alumni, serta
                    masyarakat luas.
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-60)]">
                    Kami berkomitmen mendampingi siswa meraih prestasi akademik
                    dan non-akademik sekaligus menanamkan akhlakul karimah
                    berlandaskan Ahlussunnah wal Jama&apos;ah dan kepedulian
                    terhadap lingkungan madrasah.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Visi & Misi 2 Kolom Kontras */}
      <section className="bg-[var(--color-surface-alt)] px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-6 lg:grid-cols-2">
          <ScrollReveal className="flex">
            <div className="surface-dark spring-hover flex w-full flex-col justify-between rounded-[var(--radius-panel)] bg-[var(--color-nu-50)] p-7 text-white sm:p-10">
              <div>
                <span className="mono-outlined-badge inline-block rounded-[var(--radius-control)] border border-[var(--color-gold-50)]/60 bg-[var(--color-nu-60)] px-2.5 py-1.5 text-[var(--color-gold-50)]">
                  Visi Madrasah
                </span>
                <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
                  {SCHOOL_IDENTITY.motto}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/90">
                  Menjadi madrasah tsanawiyah rujukan di wilayah Tuban yang
                  menyeimbangkan kecakapan ilmu pengetahuan, karakter santri
                  Nahdlatul Ulama, dan kesadaran merawat lingkungan hidup.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={110} className="flex">
            <div className="spring-hover w-full rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-white p-7 hover:border-[var(--color-nu-50)] sm:p-10">
              <span className="mono-outlined-badge inline-block rounded-[var(--radius-control)] border border-[var(--color-nu-50)]/40 bg-[var(--color-nu-10)] px-2.5 py-1.5 text-[var(--color-nu-60)]">
                Misi & Fokus Pembinaan
              </span>
              <ul className="mt-5 space-y-2.5 text-base text-[var(--color-ink-90)]">
                <li className="flex gap-3 rounded-[var(--radius-control)] p-2 transition-colors hover:bg-[var(--color-nu-10)]">
                  <span className="font-mono-label mt-1 text-[var(--color-nu-50)]">01</span>
                  <span>Menyelenggarakan pembelajaran aktif yang memadukan kurikulum madrasah dan muatan kepesantrenan.</span>
                </li>
                <li className="flex gap-3 rounded-[var(--radius-control)] p-2 transition-colors hover:bg-[var(--color-nu-10)]">
                  <span className="font-mono-label mt-1 text-[var(--color-nu-50)]">02</span>
                  <span>Membiasakan ibadah harian, tadarus Al-Quran, serta amaliyah Ahlussunnah wal Jama&apos;ah An-Nahdliyah.</span>
                </li>
                <li className="flex gap-3 rounded-[var(--radius-control)] p-2 transition-colors hover:bg-[var(--color-nu-10)]">
                  <span className="font-mono-label mt-1 text-[var(--color-nu-50)]">03</span>
                  <span>Mengembangkan potensi siswa melalui bimbingan prestasi akademik, seni Islami, dan ekstrakurikuler.</span>
                </li>
                <li className="flex gap-3 rounded-[var(--radius-control)] p-2 transition-colors hover:bg-[var(--color-nu-10)]">
                  <span className="font-mono-label mt-1 text-[var(--color-nu-50)]">04</span>
                  <span>Mewujudkan lingkungan belajar yang bersih, hijau, nyaman, dan ramah bagi seluruh warga madrasah.</span>
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/profil/guru"
                  className="spring-hover group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-ink-90)] px-5 py-2 text-sm font-bold text-white"
                >
                  <span>Lihat Profil Guru</span>
                  <ArrowRightIcon className="h-3.5 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/profil/proses-pendidikan"
                  className="spring-hover inline-flex min-h-[44px] items-center rounded-full border border-[var(--color-border-control)] px-5 py-2 text-sm font-bold text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
                >
                  Lihat Proses Pendidikan
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
