import { PortableText } from "@portabletext/react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";
import { PlaceholderPhoto } from "@/components/PlaceholderPhoto";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ShareButtons } from "@/components/ShareButtons";
import {
  formatIndonesianDate,
  getRubrikArticles,
  getRubrikBySlug,
} from "@/lib/data/repository";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getRubrikBySlug(slug);
  if (!article) {
    return { title: "Berita Tidak Ditemukan" };
  }
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
    },
  };
}

export default async function RubrikDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allRes] = await Promise.all([
    getRubrikBySlug(slug),
    getRubrikArticles(),
  ]);

  if (!article) {
    notFound();
  }

  const related = allRes.data
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);

  return (
    <article className="bg-[var(--color-surface-alt)] px-4 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/rubrik"
          className="nb-pill inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-extrabold text-[var(--color-ink-90)] hover:bg-[var(--color-gold-50)]"
        >
          <ArrowLeftIcon className="h-3.5 w-4" />
          <span>Kembali ke Rubrik Mingguan</span>
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="mono-outlined-badge nb-pill rounded-[var(--radius-control)] bg-[var(--color-gold-50)] px-3 py-1.5 font-extrabold text-[var(--color-ink-90)]">
            {article.category}
          </span>
          <span className="font-mono-label font-bold uppercase text-[var(--color-ink-60)]">
            {formatIndonesianDate(article.publishedAt)}
          </span>
        </div>

        <h1
          className="font-display mt-4 font-extrabold text-[var(--color-ink-90)]"
          style={{ fontSize: "clamp(2rem, 4.2vw, 3.25rem)", lineHeight: 1.08 }}
        >
          {article.title}
        </h1>

        <p className="mt-3 text-sm font-bold text-[var(--color-ink-60)]">
          Ditulis oleh {article.author}
        </p>

        <div className="mt-7 overflow-hidden rounded-[var(--radius-panel)] border-2 border-[var(--color-ink-90)] shadow-[6px_6px_0_#111814]">
          <PlaceholderPhoto
            src={article.coverImageUrl}
            alt={article.coverImageAlt}
            aspect="wide"
            tone="nu"
            priority
          />
        </div>

        <div className="mt-8 rounded-[var(--radius-panel)] border-2 border-[var(--color-ink-90)] bg-white p-6 shadow-[6px_6px_0_#111814] sm:p-10">
          <div className="space-y-5 text-lg leading-[1.75] text-[var(--color-ink-90)]">
            {article.portableBody && article.portableBody.length > 0 ? (
              <PortableText value={article.portableBody} />
            ) : (
              (article.bodyText || [article.excerpt]).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))
            )}
          </div>
        </div>

        <ScrollReveal className="mt-10">
          <div className="nb-card rounded-[var(--radius-panel)] bg-[var(--color-gold-20)] p-6 sm:p-8">
            <p className="font-display text-xl font-extrabold text-[var(--color-ink-90)]">
              Bagikan kabar madrasah ini
            </p>
            <p className="mt-1 text-sm text-[var(--color-ink-90)]/80">
              Kirim tautan artikel ke grup wali murid atau salin alamat halaman.
            </p>
            <div className="mt-4">
              <ShareButtons title={article.title} slug={article.slug} />
            </div>
          </div>
        </ScrollReveal>
      </div>

      {related.length > 0 && (
        <section className="mx-auto mt-16 max-w-[1360px] border-t-2 border-[var(--color-ink-90)] pt-12">
          <h2 className="font-display text-2xl font-extrabold text-[var(--color-ink-90)] sm:text-3xl">
            Berita Mingguan{" "}
            <span className="font-editorial italic text-[var(--color-nu-60)]">
              Lainnya
            </span>
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((item, idx) => (
              <ScrollReveal
                key={item._id}
                delayMs={idx * 80}
                className="flex"
              >
                <Link
                  href={`/rubrik/${item.slug}`}
                  className="nb-card group flex w-full flex-col justify-between rounded-[var(--radius-panel)] bg-white p-6"
                >
                  <div>
                    <span className="mono-outlined-badge inline-block rounded-[var(--radius-control)] border-2 border-[var(--color-ink-90)] bg-[var(--color-nu-20)] px-2.5 py-1 font-bold text-[var(--color-ink-90)]">
                      {item.category}
                    </span>
                    <h3 className="font-display mt-3 text-lg font-extrabold text-[var(--color-ink-90)] group-hover:text-[var(--color-nu-60)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[var(--color-ink-60)]">
                      {item.excerpt}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-[var(--color-ink-90)]">
                    <span>Baca berita</span>
                    <ArrowRightIcon className="h-3.5 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
