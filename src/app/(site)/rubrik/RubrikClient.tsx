"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/DataStates";
import { ArrowRightIcon, SearchIcon } from "@/components/Icons";
import { PlaceholderPhoto } from "@/components/PlaceholderPhoto";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { RubrikArticle, RubrikCategory } from "@/lib/types";

const CATEGORIES: Array<"Semua" | RubrikCategory> = [
  "Semua",
  "Kegiatan",
  "Prestasi",
  "Karya Siswa",
  "Pengumuman",
  "Ke-NU-an",
];

function getCategoryChipColors(cat: "Semua" | RubrikCategory): string {
  switch (cat) {
    case "Kegiatan":
      return "bg-[#D5F2E1] text-[#111814]";
    case "Prestasi":
      return "bg-[#FFDA00] text-[#111814]";
    case "Karya Siswa":
      return "bg-[#8AD8EC] text-[#111814]";
    case "Pengumuman":
      return "bg-[#FFF4B2] text-[#111814]";
    case "Ke-NU-an":
      return "bg-[#007A3D] text-white";
    default:
      return "bg-[#111814] text-white";
  }
}

function formatDateId(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(d);
}

export function RubrikClient({ articles }: { articles: RubrikArticle[] }) {
  const [category, setCategory] = useState<"Semua" | RubrikCategory>("Semua");
  const [query, setQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { Semua: articles.length };
    for (const a of articles) {
      map[a.category] = (map[a.category] || 0) + 1;
    }
    return map;
  }, [articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const matchCat = category === "Semua" || a.category === category;
      const matchQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [articles, category, query]);

  const featured =
    filtered.find((a) => a.featured) || filtered[0] || null;
  const archive = featured
    ? filtered.filter((a) => a._id !== featured._id)
    : [];

  return (
    <div>
      {/* Neo-Brutalist Filter Bar */}
      <div className="nb-card rounded-[var(--radius-panel)] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-label mb-2.5 uppercase text-[var(--color-ink-60)]">
              Pilih Topik Rubrik
            </p>
            <div
              role="tablist"
              aria-label="Filter kategori berita Rubrik"
              className="flex flex-wrap gap-2.5"
            >
              {CATEGORIES.map((cat) => {
                const selected = category === cat;
                const count = categoryCounts[cat] || 0;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setCategory(cat)}
                    className={`nb-pill inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-control)] px-4 py-2 text-sm font-extrabold ${
                      selected
                        ? getCategoryChipColors(cat)
                        : "bg-white text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`font-mono-label rounded px-1.5 py-0.5 text-[11px] ${
                        selected
                          ? "bg-black/15 text-current"
                          : "bg-[var(--color-surface-alt)] text-[var(--color-ink-60)]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="w-full lg:w-80">
            <label
              htmlFor="rubrik-search"
              className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-[var(--color-ink-90)]"
            >
              Cari berita mingguan
            </label>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-90)]" />
              <input
                id="rubrik-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ketik judul atau topik..."
                className="min-h-[44px] w-full rounded-[var(--radius-control)] border-2 border-[var(--color-ink-90)] bg-white pl-10 pr-3 text-sm font-medium text-[var(--color-ink-90)] shadow-[3px_3px_0_#111814] transition-colors focus:bg-[var(--color-nu-10)]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        {filtered.length === 0 ? (
          <div className="nb-card rounded-[var(--radius-panel)] bg-white p-6">
            <EmptyState
              title="Belum ada berita pada kategori ini"
              description="Pilih kategori Semua atau hapus kata pencarian untuk melihat arsip berita mingguan."
              action={
                <button
                  type="button"
                  onClick={() => {
                    setCategory("Semua");
                    setQuery("");
                  }}
                  className="nb-pill inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-gold-50)] px-5 py-2 text-sm font-extrabold text-[var(--color-ink-90)]"
                >
                  Reset Filter Rubrik
                </button>
              }
            />
          </div>
        ) : (
          <div className="space-y-10">
            {/* Featured Lead Card */}
            {featured && (
              <ScrollReveal>
                <article>
                  <Link
                    href={`/rubrik/${featured.slug}`}
                    className="nb-card group grid grid-cols-1 overflow-hidden rounded-[var(--radius-panel)] bg-[var(--color-nu-20)] lg:grid-cols-12"
                  >
                    <div className="overflow-hidden border-b-2 border-[var(--color-ink-90)] lg:col-span-6 lg:border-b-0 lg:border-r-2">
                      <div className="h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                        <PlaceholderPhoto
                          src={featured.coverImageUrl}
                          alt={featured.coverImageAlt}
                          aspect="landscape"
                          tone="nu"
                          priority
                          className="h-full"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="mono-outlined-badge nb-pill inline-block -rotate-1 rounded-[var(--radius-control)] bg-[var(--color-gold-50)] px-3 py-1.5 font-extrabold text-[var(--color-ink-90)]">
                            Sorotan / {featured.category}
                          </span>
                          <span className="font-mono-label font-bold uppercase text-[var(--color-ink-90)]">
                            {formatDateId(featured.publishedAt)}
                          </span>
                        </div>
                        <h2 className="font-display mt-5 text-2xl font-extrabold leading-snug text-[var(--color-ink-90)] sm:text-3xl">
                          {featured.title}
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-90)]/85">
                          {featured.excerpt}
                        </p>
                      </div>
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[var(--color-ink-90)] pt-4">
                        <span className="text-xs font-bold uppercase tracking-wide text-[var(--color-ink-90)]">
                          Oleh: {featured.author}
                        </span>
                        <span className="nb-pill inline-flex items-center gap-2 rounded-full bg-[var(--color-nu-50)] px-4 py-2 text-sm font-extrabold text-white">
                          <span>Baca selengkapnya</span>
                          <ArrowRightIcon className="h-3.5 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              </ScrollReveal>
            )}

            {/* Archive Grid */}
            {archive.length > 0 && (
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {archive.map((article, idx) => {
                  const cardSurface =
                    idx % 3 === 0
                      ? "bg-white"
                      : idx % 3 === 1
                        ? "bg-[var(--color-sky-10)]"
                        : "bg-[var(--color-nu-10)]";
                  return (
                    <ScrollReveal
                      key={article._id}
                      delayMs={(idx % 3) * 80}
                      className="flex"
                    >
                      <article className="flex w-full">
                        <Link
                          href={`/rubrik/${article.slug}`}
                          className={`nb-card group flex w-full flex-col overflow-hidden rounded-[var(--radius-panel)] ${cardSurface}`}
                        >
                          <div className="overflow-hidden border-b-2 border-[var(--color-ink-90)]">
                            <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                              <PlaceholderPhoto
                                src={article.coverImageUrl}
                                alt={article.coverImageAlt}
                                aspect="landscape"
                                tone={idx % 2 === 0 ? "sky" : "gold"}
                                variant={idx + 1}
                              />
                            </div>
                          </div>
                          <div className="flex flex-1 flex-col justify-between p-6">
                            <div>
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span
                                  className={`mono-outlined-badge rounded-[var(--radius-control)] border-2 border-[var(--color-ink-90)] px-2.5 py-1 font-bold ${getCategoryChipColors(
                                    article.category
                                  )}`}
                                >
                                  {article.category}
                                </span>
                                <span className="font-mono-label font-semibold uppercase text-[var(--color-ink-60)]">
                                  {formatDateId(article.publishedAt)}
                                </span>
                              </div>
                              <h3 className="font-display mt-3.5 text-xl font-extrabold leading-snug text-[var(--color-ink-90)] group-hover:text-[var(--color-nu-60)]">
                                {article.title}
                              </h3>
                              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-60)]">
                                {article.excerpt}
                              </p>
                            </div>
                            <div className="mt-5 flex items-center justify-between border-t-2 border-[var(--color-ink-90)]/20 pt-3">
                              <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[var(--color-ink-90)]">
                                <span>Baca berita</span>
                                <ArrowRightIcon className="h-3.5 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                              </span>
                            </div>
                          </div>
                        </Link>
                      </article>
                    </ScrollReveal>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
