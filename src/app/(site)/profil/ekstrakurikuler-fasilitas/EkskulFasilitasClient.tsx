"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { EmptyState } from "@/components/DataStates";
import { CloseIcon, SearchIcon } from "@/components/Icons";
import { PlaceholderPhoto } from "@/components/PlaceholderPhoto";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { EkskulFasilitasItem } from "@/lib/types";

interface CategoryStyle {
  dot: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
}

function getCategoryStyle(category: string): CategoryStyle {
  const normalized = category.toLowerCase();
  if (normalized.includes("agama") || normalized.includes("islami")) {
    return {
      dot: "#007A3D",
      badgeBg: "#D5F2E1",
      badgeBorder: "#007A3D",
      badgeText: "#005A2B",
    };
  }
  if (
    normalized.includes("akademik") ||
    normalized.includes("riset") ||
    normalized.includes("teknologi")
  ) {
    return {
      dot: "#8AD8EC",
      badgeBg: "#DDF4FA",
      badgeBorder: "#005A2B",
      badgeText: "#111814",
    };
  }
  if (
    normalized.includes("olahraga") ||
    normalized.includes("bela diri") ||
    normalized.includes("sosial") ||
    normalized.includes("kesehatan")
  ) {
    return {
      dot: "#FFDA00",
      badgeBg: "#FFF4B2",
      badgeBorder: "#111814",
      badgeText: "#111814",
    };
  }
  return {
    dot: "#16AB59",
    badgeBg: "#F3FAF6",
    badgeBorder: "#005A2B",
    badgeText: "#005A2B",
  };
}

export function EkskulFasilitasClient({
  items,
}: {
  items: EkskulFasilitasItem[];
}) {
  const [activeTab, setActiveTab] = useState<"ekstrakurikuler" | "fasilitas">(
    "ekstrakurikuler"
  );
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [search, setSearch] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#fasilitas") {
        setActiveTab("fasilitas");
      } else if (window.location.hash === "#ekstrakurikuler") {
        setActiveTab("ekstrakurikuler");
      }
    };
    const timer = window.setTimeout(syncHash, 0);
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  const ekskulItems = useMemo(
    () => items.filter((i) => i.kind === "ekstrakurikuler"),
    [items]
  );
  const fasilitasItems = useMemo(
    () => items.filter((i) => i.kind === "fasilitas"),
    [items]
  );

  const categories = useMemo(() => {
    const unique = new Set<string>();
    for (const item of ekskulItems) {
      if (item.category) unique.add(item.category);
    }
    return ["Semua", ...Array.from(unique)];
  }, [ekskulItems]);

  const filteredEkskul = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ekskulItems.filter((item) => {
      const matchCat =
        selectedCategory === "Semua" || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.schedule.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [ekskulItems, search, selectedCategory]);

  const ekskulWithPhotos = useMemo(
    () => filteredEkskul.filter((item) => Boolean(item.imageUrl)),
    [filteredEkskul]
  );
  const ekskulWithoutPhotos = useMemo(
    () => filteredEkskul.filter((item) => !item.imageUrl),
    [filteredEkskul]
  );

  const lightboxPool =
    activeTab === "ekstrakurikuler" ? ekskulWithPhotos : fasilitasItems;
  const activeLightboxItem =
    lightboxIndex !== null && lightboxIndex < lightboxPool.length
      ? lightboxPool[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight" && lightboxPool.length > 1) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % lightboxPool.length
        );
      } else if (e.key === "ArrowLeft" && lightboxPool.length > 1) {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + lightboxPool.length) % lightboxPool.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, lightboxPool.length]);

  return (
    <div>
      {/* Main Tab Switcher */}
      <div
        role="tablist"
        aria-label="Pilih Ekstrakurikuler atau Fasilitas"
        className="flex flex-wrap gap-3"
      >
        <button
          type="button"
          role="tab"
          id="ekstrakurikuler"
          aria-selected={activeTab === "ekstrakurikuler"}
          onClick={() => {
            setActiveTab("ekstrakurikuler");
            setLightboxIndex(null);
          }}
          className={`spring-hover inline-flex min-h-[48px] items-center gap-2 rounded-[var(--radius-control)] px-6 py-2.5 text-base font-bold ${
            activeTab === "ekstrakurikuler"
              ? "bg-[var(--color-nu-50)] text-white"
              : "border border-[var(--color-border-subtle)] bg-white text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
          }`}
        >
          <span>Ekstrakurikuler</span>
          <span
            className={`mono-outlined-badge rounded-[var(--radius-control)] px-2 py-1 ${
              activeTab === "ekstrakurikuler"
                ? "bg-white/20 text-white"
                : "bg-[var(--color-nu-10)] text-[var(--color-nu-60)]"
            }`}
          >
            {ekskulItems.length}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          id="fasilitas"
          aria-selected={activeTab === "fasilitas"}
          onClick={() => {
            setActiveTab("fasilitas");
            setLightboxIndex(null);
          }}
          className={`spring-hover inline-flex min-h-[48px] items-center gap-2 rounded-[var(--radius-control)] px-6 py-2.5 text-base font-bold ${
            activeTab === "fasilitas"
              ? "bg-[var(--color-nu-50)] text-white"
              : "border border-[var(--color-border-subtle)] bg-white text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
          }`}
        >
          <span>Fasilitas Madrasah</span>
          <span
            className={`mono-outlined-badge rounded-[var(--radius-control)] px-2 py-1 ${
              activeTab === "fasilitas"
                ? "bg-white/20 text-white"
                : "bg-[var(--color-nu-10)] text-[var(--color-nu-60)]"
            }`}
          >
            {fasilitasItems.length}
          </span>
        </button>
      </div>

      {activeTab === "ekstrakurikuler" ? (
        <div className="mt-8">
          {/* Category Filter Bar + Search (SuperHi /about inspired color-coded pills) */}
          <div className="flex flex-col gap-5 rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-alt)] p-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex-1">
              <p className="font-mono-label mb-2.5 uppercase text-[var(--color-ink-60)]">
                Filter Bidang Ekstrakurikuler
              </p>
              <div
                role="group"
                aria-label="Filter bidang ekstrakurikuler"
                className="flex flex-wrap gap-2"
              >
                {categories.map((cat) => {
                  const selected = selectedCategory === cat;
                  const style = getCategoryStyle(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setLightboxIndex(null);
                      }}
                      className={`spring-hover inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${
                        selected
                          ? "bg-[var(--color-ink-90)] text-white"
                          : "border border-[var(--color-border-subtle)] bg-white text-[var(--color-ink-90)] hover:border-[var(--color-nu-50)]"
                      }`}
                    >
                      {cat !== "Semua" && (
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: style.dot }}
                        />
                      )}
                      <span>{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="w-full lg:w-72">
              <label
                htmlFor="ekskul-search"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-60)]"
              >
                Cari ekstrakurikuler atau jadwal
              </label>
              <div className="relative">
                <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-60)]" />
                <input
                  id="ekskul-search"
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setLightboxIndex(null);
                  }}
                  placeholder="Contoh: Futsal, Sabtu, Banjari..."
                  className="min-h-[44px] w-full rounded-[var(--radius-control)] border border-[var(--color-border-control)] bg-white pl-10 pr-3 text-sm text-[var(--color-ink-90)]"
                />
              </div>
            </div>
          </div>

          {/* Results */}
          {filteredEkskul.length === 0 ? (
            <div className="mt-8">
              <EmptyState
                title="Ekstrakurikuler tidak ditemukan"
                description="Tidak ada kegiatan yang cocok dengan filter bidang atau kata pencarian Anda."
                action={
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("Semua");
                      setSearch("");
                    }}
                    className="spring-hover inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-nu-50)] px-5 py-2 text-sm font-bold text-white"
                  >
                    Tampilkan Semua Ekstrakurikuler
                  </button>
                }
              />
            </div>
          ) : (
            <>
              {/* Visual Grid: Ekstrakurikuler dengan Foto */}
              {ekskulWithPhotos.length > 0 && (
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {ekskulWithPhotos.map((item, idx) => {
                    const catStyle = getCategoryStyle(item.category);
                    return (
                      <ScrollReveal
                        key={item._id}
                        delayMs={(idx % 3) * 70}
                        className="flex"
                      >
                        <article className="spring-hover group flex w-full flex-col overflow-hidden rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-white hover:border-[var(--color-nu-50)]">
                          <button
                            type="button"
                            onClick={() => setLightboxIndex(idx)}
                            aria-label={`Perbesar foto ${item.name}`}
                            className="block w-full overflow-hidden text-left"
                          >
                            <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                              <PlaceholderPhoto
                                src={item.imageUrl}
                                alt={`Foto ${item.name}`}
                                aspect="landscape"
                                tone={idx % 3 === 0 ? "nu" : idx % 3 === 1 ? "gold" : "sky"}
                                variant={idx}
                              />
                            </div>
                          </button>

                          <div className="flex flex-1 flex-col justify-between p-6">
                            <div>
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span
                                  className="mono-outlined-badge rounded-[var(--radius-control)] border px-2.5 py-1.5"
                                  style={{
                                    backgroundColor: catStyle.badgeBg,
                                    borderColor: catStyle.badgeBorder,
                                    color: catStyle.badgeText,
                                  }}
                                >
                                  {item.category || "Ekstrakurikuler"}
                                </span>
                                {item.schedule && (
                                  <span className="font-mono-label text-[var(--color-ink-60)]">
                                    {item.schedule}
                                  </span>
                                )}
                              </div>
                              <h2 className="font-display mt-3.5 text-2xl font-extrabold text-[var(--color-ink-90)]">
                                {item.name}
                              </h2>
                              <p className="mt-2 text-base leading-relaxed text-[var(--color-ink-60)]">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </article>
                      </ScrollReveal>
                    );
                  })}
                </div>
              )}

              {/* Compact Editorial List: Ekstrakurikuler Tanpa Foto */}
              {ekskulWithoutPhotos.length > 0 && (
                <section
                  aria-labelledby="ekskul-lainnya-heading"
                  className="mt-12 rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-alt)] p-6 sm:p-8"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <span className="mono-outlined-badge inline-block rounded-[var(--radius-control)] border border-[var(--color-border-control)] bg-white px-2.5 py-1.5 text-[var(--color-ink-60)]">
                        Dokumentasi Menyusul
                      </span>
                      <h2
                        id="ekskul-lainnya-heading"
                        className="font-display mt-2.5 text-2xl font-extrabold text-[var(--color-ink-90)] sm:text-3xl"
                      >
                        Ekstrakurikuler{" "}
                        <span className="font-editorial italic text-[var(--color-nu-60)]">
                          Lainnya
                        </span>
                      </h2>
                    </div>
                    <p className="text-sm text-[var(--color-ink-60)]">
                      Foto kegiatan belum diunggah dan akan dilengkapi melalui CMS madrasah.
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {ekskulWithoutPhotos.map((item) => {
                      const catStyle = getCategoryStyle(item.category);
                      return (
                        <article
                          key={item._id}
                          className="spring-hover rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-white p-5 hover:border-[var(--color-nu-50)]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className="mono-outlined-badge rounded-[var(--radius-control)] border px-2.5 py-1.5"
                              style={{
                                backgroundColor: catStyle.badgeBg,
                                borderColor: catStyle.badgeBorder,
                                color: catStyle.badgeText,
                              }}
                            >
                              {item.category || "Ekstrakurikuler"}
                            </span>
                            {item.schedule && (
                              <span className="font-mono-label text-[var(--color-ink-60)]">
                                {item.schedule}
                              </span>
                            )}
                          </div>
                          <h3 className="font-display mt-3 text-xl font-extrabold text-[var(--color-ink-90)]">
                            {item.name}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-60)]">
                            {item.description}
                          </p>
                        </article>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      ) : (
        <div className="mt-8">
          {fasilitasItems.length === 0 ? (
            <EmptyState
              title="Belum ada data fasilitas"
              description="Tambahkan daftar fasilitas madrasah melalui Sanity Studio (/studio)."
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {fasilitasItems.map((item, idx) => (
                <ScrollReveal
                  key={item._id}
                  delayMs={(idx % 2) * 80}
                  className="flex"
                >
                  <article className="spring-hover group flex w-full flex-col overflow-hidden rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-white hover:border-[var(--color-nu-50)]">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Perbesar gambar ${item.name}`}
                      className="block w-full overflow-hidden text-left"
                    >
                      <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                        <PlaceholderPhoto
                          src={item.imageUrl}
                          alt={`Foto ${item.name}`}
                          aspect="landscape"
                          tone={idx % 3 === 0 ? "nu" : idx % 3 === 1 ? "gold" : "sky"}
                          variant={idx}
                          label="Foto Sementara (Klik Perbesar)"
                        />
                      </div>
                    </button>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="mono-outlined-badge rounded-[var(--radius-control)] border border-[var(--color-nu-50)] bg-[var(--color-nu-20)] px-2.5 py-1.5 text-[var(--color-nu-60)]">
                            {item.category || "Fasilitas"}
                          </span>
                          {item.schedule && (
                            <span className="font-mono-label text-[var(--color-ink-60)]">
                              {item.schedule}
                            </span>
                          )}
                        </div>
                        <h2 className="font-display mt-3.5 text-2xl font-extrabold text-[var(--color-ink-90)]">
                          {item.name}
                        </h2>
                        <p className="mt-2 text-base leading-relaxed text-[var(--color-ink-60)]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Lightbox Modal with Prev/Next Navigation (portaled to body above navbar) */}
      {activeLightboxItem &&
        lightboxIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.name}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111814]/85 p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxIndex(null);
            }}
          >
            <div className="w-full max-w-3xl overflow-hidden rounded-[var(--radius-panel)] bg-white">
              <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] px-5 py-3">
                <div className="flex items-center gap-3">
                  <p className="font-display text-lg font-bold text-[var(--color-ink-90)]">
                    {activeLightboxItem.name}
                  </p>
                  {lightboxPool.length > 1 && (
                    <span className="font-mono-label text-[var(--color-ink-60)]">
                      {lightboxIndex + 1} / {lightboxPool.length}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Tutup tampilan gambar"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-ink-90)] hover:bg-[var(--color-surface-alt)]"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
              <PlaceholderPhoto
                src={activeLightboxItem.imageUrl}
                alt={activeLightboxItem.name}
                aspect="wide"
                tone="nu"
              />
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-relaxed text-[var(--color-ink-60)] sm:text-base">
                  {activeLightboxItem.description}
                </p>
                {lightboxPool.length > 1 && (
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + lightboxPool.length) %
                            lightboxPool.length
                        )
                      }
                      className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--color-border-control)] px-4 text-sm font-bold text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
                    >
                      Sebelumnya
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % lightboxPool.length)
                      }
                      className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-nu-50)] px-4 text-sm font-bold text-white hover:bg-[var(--color-nu-60)]"
                    >
                      Berikutnya
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
