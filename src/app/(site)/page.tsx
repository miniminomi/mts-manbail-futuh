import Link from "next/link";
import {
  HomeGaleriShowcase,
  type ShowcasePhotoItem,
} from "@/components/HomeGaleriShowcase";
import { HomeHeroSection } from "@/components/HomeHeroSection";
import { HomeProfilSection } from "@/components/HomeProfilSection";
import { HomeQuickTabs } from "@/components/HomeQuickTabs";
import { PlaceholderPhoto } from "@/components/PlaceholderPhoto";
import { SantriMascot } from "@/components/SantriMascot";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  formatIndonesianDate,
  getEkskulFasilitas,
  getGaleriItems,
  getPpdbSettings,
  getRubrikArticles,
} from "@/lib/data/repository";

export default async function HomePage() {
  const [rubrikRes, galeriRes, ppdbRes, ekskulRes] = await Promise.all([
    getRubrikArticles(),
    getGaleriItems(),
    getPpdbSettings(),
    getEkskulFasilitas(),
  ]);

  const articles = rubrikRes.data;
  const featuredArticle =
    articles.find((a) => a.featured) || articles[0];
  const secondaryArticles = articles
    .filter((a) => a._id !== featuredArticle?._id)
    .slice(0, 3);
  const galeriPreview = galeriRes.data.slice(0, 4);
  const preferredEkskulNames = ["Banjari", "Voli", "PMR", "Tahfidz"];
  const realEkskulPhotos = ekskulRes.data.filter(
    (item) => item.kind === "ekstrakurikuler" && Boolean(item.imageUrl)
  );
  const pickedEkskulPhotos = preferredEkskulNames
    .map((name) => realEkskulPhotos.find((item) => item.name === name))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const showcaseSumber =
    pickedEkskulPhotos.length >= 4
      ? pickedEkskulPhotos
      : realEkskulPhotos.slice(0, 4);

  const showcaseItems: ShowcasePhotoItem[] = galeriRes.fromCms
    ? galeriPreview.map((item) => ({
        id: item._id,
        title: item.title,
        category: item.category,
        caption: item.caption,
        imageUrl: item.imageUrl,
        imageAlt: item.imageAlt,
      }))
    : showcaseSumber.length > 0
      ? showcaseSumber.map((item) => ({
          id: item._id,
          title: item.name,
          category: item.category || "Ekstrakurikuler",
          caption: item.description,
          imageUrl: item.imageUrl,
          imageAlt: `Potret kegiatan ${item.name} siswa MTs. Manbail Futuh`,
        }))
      : galeriPreview.map((item) => ({
          id: item._id,
          title: item.title,
          category: item.category,
          caption: item.caption,
          imageUrl: item.imageUrl,
          imageAlt: item.imageAlt,
        }));
  const ppdb = ppdbRes.data;
  const ekskulCount = ekskulRes.data.filter(
    (item) => item.kind === "ekstrakurikuler"
  ).length;
  const fasilitasCount = ekskulRes.data.filter(
    (item) => item.kind === "fasilitas"
  ).length;

  return (
    <>
      {/* 1. Hero Geometris Pop (Interaktif + Scroll Parallax) */}
      <HomeHeroSection />

      {/* 2. Sorotan Rubrik Mingguan (Komposisi Editorial Asimetris 60/40) */}
      <section className="bg-[var(--color-nu-10)] px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-label inline-block uppercase text-[var(--color-nu-60)]">
                RUBRIK MINGGUAN MADRASAH
              </span>
              <h2
                className="font-display mt-2 font-extrabold text-[var(--color-ink-90)]"
                style={{ fontSize: "var(--text-h2)", lineHeight: 1.08 }}
              >
                Kabar Terbaru Pekan Ini
              </h2>
            </div>
            <Link
              href="/rubrik"
              className="spring-hover inline-flex min-h-[44px] items-center self-start rounded-full border border-[var(--color-border-control)] bg-white px-5 py-2 text-sm font-bold text-[var(--color-ink-90)] hover:bg-[var(--color-nu-20)] sm:self-auto"
            >
              Lihat Semua Rubrik
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {featuredArticle && (
              <ScrollReveal className="lg:col-span-7">
                <article>
                  <Link
                    href={`/rubrik/${featuredArticle.slug}`}
                    className="spring-hover group block overflow-hidden rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-white"
                  >
                    <PlaceholderPhoto
                      src={featuredArticle.coverImageUrl}
                      alt={featuredArticle.coverImageAlt}
                      aspect="landscape"
                      tone="nu"
                      priority
                    />
                    <div className="p-6 sm:p-8">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono-label rounded-[var(--radius-control)] bg-[var(--color-nu-20)] px-2.5 py-1 uppercase text-[var(--color-nu-60)]">
                          {featuredArticle.category}
                        </span>
                        <span className="font-mono-label text-[var(--color-ink-60)] uppercase">
                          {formatIndonesianDate(featuredArticle.publishedAt)}
                        </span>
                      </div>
                      <h3 className="font-display mt-3 text-2xl font-extrabold leading-snug text-[var(--color-ink-90)] group-hover:text-[var(--color-nu-50)] sm:text-3xl">
                        {featuredArticle.title}
                      </h3>
                      <p className="mt-2.5 text-base leading-relaxed text-[var(--color-ink-60)]">
                        {featuredArticle.excerpt}
                      </p>
                    </div>
                  </Link>
                </article>
              </ScrollReveal>
            )}

            <div className="flex flex-col gap-4 lg:col-span-5">
              {secondaryArticles.map((article, idx) => (
                <ScrollReveal
                  key={article._id}
                  delayMs={(idx + 1) * 90}
                  className="flex flex-1"
                >
                  <article className="flex-1">
                    <Link
                      href={`/rubrik/${article.slug}`}
                      className="spring-hover group flex h-full flex-col justify-between rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-white p-5 sm:p-6 hover:border-[var(--color-nu-50)]"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono-label rounded-[var(--radius-control)] border border-[var(--color-border-subtle)] px-2 py-0.5 uppercase text-[var(--color-nu-60)]">
                            {article.category}
                          </span>
                          <span className="font-mono-label text-[var(--color-ink-60)] uppercase">
                            {formatIndonesianDate(article.publishedAt)}
                          </span>
                        </div>
                        <h3 className="font-display mt-2.5 text-lg font-bold leading-snug text-[var(--color-ink-90)] group-hover:text-[var(--color-nu-50)] sm:text-xl">
                          {article.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm text-[var(--color-ink-60)]">
                          {article.excerpt}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center text-sm font-bold text-[var(--color-nu-50)] underline-offset-4 group-hover:underline">
                        Baca berita
                      </span>
                    </Link>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Empat Pilar Profil Madrasah (Interaktif + Scroll Reveal) */}
      <HomeProfilSection
        ekskulCount={ekskulCount}
        fasilitasCount={fasilitasCount}
      />

      {/* 4. Cuplikan Galeri Madrasah (Horizontal Expanding Showcase) */}
      <HomeGaleriShowcase items={showcaseItems} />

      {/* 5. Panel Interaktif 3 Tab Akses Cepat */}
      <section className="bg-[var(--color-white)] px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-6 max-w-2xl">
            <span className="font-mono-label inline-block uppercase text-[var(--color-nu-50)]">
              NAVIGASI CEPAT
            </span>
            <h2
              className="font-display mt-2 font-extrabold text-[var(--color-ink-90)]"
              style={{ fontSize: "var(--text-h2)", lineHeight: 1.08 }}
            >
              Mulai Sesuai Kebutuhan Anda
            </h2>
          </div>
          <HomeQuickTabs />
        </div>
      </section>

      {/* 6. Blok Ajakan PPDB Penutup (Color-Block Kuning Emas) */}
      <section className="px-4 pb-6 sm:px-8">
        <div className="mx-auto max-w-[1360px] rounded-[var(--radius-panel)] bg-[var(--color-gold-50)] p-6 sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-4 lg:col-span-8">
              <div className="flex items-center gap-4">
                <SantriMascot pose="invite" size={64} />
                <span className="font-mono-label rounded-[var(--radius-control)] bg-[var(--color-ink-90)] px-3 py-1.5 uppercase text-white">
                  PPDB TAHUN PELAJARAN {ppdb.academicYear}
                </span>
              </div>
              <h2
                className="font-display font-extrabold text-[var(--color-ink-90)]"
                style={{ fontSize: "var(--text-h2)", lineHeight: 1.06 }}
              >
                Penerimaan Peserta Didik Baru MTs. Manbail Futuh
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-[var(--color-ink-90)]/90 sm:text-lg">
                {ppdb.isOpen
                  ? "Pendaftaran peserta didik baru sedang dibuka. Cek jadwal gelombang, persyaratan berkas, dan isi formulir minat pendaftaran secara langsung."
                  : "Informasi PPDB dan jadwal pendaftaran tahun ajaran mendatang tersedia di halaman resmi PPDB madrasah."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                href="/ppdb"
                className="spring-hover inline-flex min-h-[48px] items-center rounded-full bg-[var(--color-nu-50)] px-7 py-3 text-base font-bold text-white hover:bg-[var(--color-nu-60)]"
              >
                Lihat Syarat & Alur PPDB
              </Link>
              <Link
                href="/tentang-kami#kontak"
                className="inline-flex min-h-[48px] items-center rounded-full border border-[var(--color-ink-90)] bg-white px-6 py-3 text-base font-bold text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
              >
                Hubungi Panitia
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
