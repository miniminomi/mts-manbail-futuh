"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { EmptyState } from "@/components/DataStates";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "@/components/Icons";
import { PlaceholderPhoto } from "@/components/PlaceholderPhoto";
import { ScrollReveal } from "@/components/ScrollReveal";
import { formatIndonesianDate } from "@/lib/data/repository";
import type { GaleriCategory, GaleriItem } from "@/lib/types";

const CATEGORIES: Array<"Semua" | GaleriCategory> = [
  "Semua",
  "Kegiatan",
  "Prestasi",
  "Ekstrakurikuler",
  "Fasilitas",
];

const DECK_TILTS = ["-1.6deg", "1.3deg", "-1deg", "1.5deg", "-1.3deg", "1deg"];

export function GaleriClient({ items }: { items: GaleriItem[] }) {
  const [activeCategory, setActiveCategory] = useState<"Semua" | GaleriCategory>(
    "Semua"
  );
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<"Semua" | GaleriCategory, number> = {
      Semua: items.length,
      Kegiatan: 0,
      Prestasi: 0,
      Ekstrakurikuler: 0,
      Fasilitas: 0,
    };
    for (const item of items) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, [items]);

  const filtered = useMemo(() => {
    if (activeCategory === "Semua") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    closeBtnRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      lastTriggerRef.current?.focus();
    };
  }, [activeIndex, filtered.length]);

  const formatNum = (n: number) => String(n).padStart(2, "0");

  return (
    <div>
      {/* Filter Kategori */}
      <div className="border-b border-white/15 pb-6">
        <div
          role="tablist"
          aria-label="Filter kategori galeri"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            const count = categoryCounts[cat];
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(cat);
                  setActiveIndex(null);
                }}
                className={`spring-hover inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-control)] px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[var(--color-gold-50)] text-[var(--color-ink-90)]"
                    : "border border-white/20 bg-white/5 text-white hover:border-[var(--color-gold-50)]/50 hover:bg-white/10"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono-label rounded-full px-2 py-0.5 text-[11px] ${
                    active
                      ? "bg-[var(--color-ink-90)]/15 text-[var(--color-ink-90)]"
                      : "bg-white/10 text-white/80"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Info Status Ringkas */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono-label text-xs uppercase tracking-[0.08em] text-[var(--color-sky-50)]">
          Menampilkan {filtered.length} potret{" "}
          {activeCategory === "Semua" ? "semua kategori" : activeCategory}
        </p>
        <p className="text-xs text-white/65">
          Klik foto mana saja untuk membuka mode pameran layar penuh
        </p>
      </div>

      <div className="mt-6">
        {filtered.length === 0 ? (
          <EmptyState
            dark
            title="Belum ada dokumentasi di kategori ini"
            description="Admin madrasah dapat menambahkan foto melalui Sanity Studio atau pilih kategori lain."
            action={
              <button
                type="button"
                onClick={() => setActiveCategory("Semua")}
                className="min-h-[44px] rounded-[var(--radius-control)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-ink-90)]"
              >
                Tampilkan Semua Foto
              </button>
            }
          />
        ) : (
          <div className="galeri-spotlight-grid grid grid-cols-1 gap-6 py-4 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {filtered.map((item, idx) => {
              const tilt = DECK_TILTS[idx % DECK_TILTS.length];
              return (
                <ScrollReveal key={item._id} delayMs={(idx % 6) * 55}>
                  <article
                    style={{ "--deck-tilt": tilt } as React.CSSProperties}
                    className="galeri-deck-card group relative overflow-hidden rounded-[var(--radius-panel)] border border-white/15 bg-[#19231d] p-3 pb-5 shadow-xl"
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        lastTriggerRef.current = e.currentTarget;
                        setActiveIndex(idx);
                      }}
                      className="galeri-photo-media relative block w-full overflow-hidden rounded-[var(--radius-card)] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-gold-50)]"
                      aria-label={`Perbesar foto ${item.title}`}
                    >
                      <PlaceholderPhoto
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        label={
                          item.isPlaceholder ? "FOTO SEMENTARA" : undefined
                        }
                        aspect="square"
                        tone="dark"
                        variant={idx}
                      />

                      {/* Nomor Bingkai & Hover Cue */}
                      <span
                        aria-hidden="true"
                        className="font-mono-label absolute left-3 top-3 rounded-full border border-white/25 bg-[var(--color-ink-90)]/80 px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-[var(--color-gold-50)] backdrop-blur-sm"
                      >
                        #{formatNum(idx + 1)}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-mono-label pointer-events-none absolute bottom-3 right-3 translate-y-2 rounded-full bg-[var(--color-gold-50)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--color-ink-90)] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
                      >
                        Lihat Besar
                      </span>
                    </button>

                    <div className="px-2 pt-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-label text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--color-gold-50)]">
                          {item.category}
                        </span>
                        <span className="text-xs text-white/60">
                          {formatIndonesianDate(item.eventDate)}
                        </span>
                      </div>
                      <h2 className="font-display mt-2 text-lg font-bold leading-snug text-white">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 line-clamp-2 text-sm text-white/75">
                        {item.caption}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible Lightbox Modal (portaled to body above navbar) */}
      {activeItem &&
        activeIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveIndex(null);
            }}
          >
            <div className="lightbox-enter relative w-full max-w-4xl overflow-hidden rounded-[var(--radius-panel)] border border-white/20 bg-[var(--color-ink-90)] text-white shadow-2xl">
              {/* Header Bar Lightbox */}
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono-label rounded-full border border-[var(--color-gold-50)]/45 bg-[var(--color-gold-50)]/15 px-3 py-1 text-xs font-semibold text-[var(--color-gold-50)]">
                    {formatNum(activeIndex + 1)} / {formatNum(filtered.length)}
                  </span>
                  <span className="font-mono-label hidden text-xs uppercase tracking-[0.08em] text-white/70 sm:inline">
                    {activeItem.category} *{" "}
                    {formatIndonesianDate(activeItem.eventDate)}
                  </span>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="inline-flex h-11 min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-white/15"
                  aria-label="Tutup lightbox"
                >
                  <span>Tutup</span>
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>

              {/* Frame Gambar Utama */}
              <div className="relative bg-black/50">
                <PlaceholderPhoto
                  src={activeItem.imageUrl}
                  alt={activeItem.imageAlt}
                  label={
                    activeItem.isPlaceholder ? "FOTO SEMENTARA" : undefined
                  }
                  aspect="landscape"
                  tone="dark"
                  variant={activeIndex}
                  className="max-h-[55vh] rounded-none"
                />

                {filtered.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + filtered.length) % filtered.length
                        )
                      }
                      aria-label="Foto sebelumnya"
                      className="spring-hover absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[var(--color-ink-90)]/85 text-white hover:border-[var(--color-gold-50)] hover:text-[var(--color-gold-50)]"
                    >
                      <ArrowLeftIcon className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((activeIndex + 1) % filtered.length)
                      }
                      aria-label="Foto berikutnya"
                      className="spring-hover absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[var(--color-ink-90)]/85 text-white hover:border-[var(--color-gold-50)] hover:text-[var(--color-gold-50)]"
                    >
                      <ArrowRightIcon className="h-5 w-5" />
                    </button>
                  </>
                ) : null}
              </div>

              {/* Detail Caption + Filmstrip Thumbnail */}
              <div className="p-5 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-mono-label text-xs uppercase tracking-[0.08em] text-[var(--color-gold-50)] sm:hidden">
                      {activeItem.category} *{" "}
                      {formatIndonesianDate(activeItem.eventDate)}
                    </p>
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {activeItem.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                      {activeItem.caption}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + filtered.length) % filtered.length
                        )
                      }
                      className="min-h-[44px] rounded-[var(--radius-control)] border border-white/25 px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
                    >
                      Sebelumnya
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((activeIndex + 1) % filtered.length)
                      }
                      className="min-h-[44px] rounded-[var(--radius-control)] bg-[var(--color-gold-50)] px-4 py-2 text-sm font-semibold text-[var(--color-ink-90)]"
                    >
                      Berikutnya
                    </button>
                  </div>
                </div>

                {/* Filmstrip Lompat Cepat */}
                {filtered.length > 1 ? (
                  <div
                    aria-label="Daftar thumbnail galeri"
                    className="mt-5 flex gap-2 overflow-x-auto pb-1"
                  >
                    {filtered.map((thumb, tIdx) => {
                      const isCurrent = tIdx === activeIndex;
                      return (
                        <button
                          key={thumb._id}
                          type="button"
                          onClick={() => setActiveIndex(tIdx)}
                          aria-label={`Pilih foto ${tIdx + 1}: ${thumb.title}`}
                          aria-current={isCurrent ? "true" : undefined}
                          className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                            isCurrent
                              ? "scale-105 border-[var(--color-gold-50)] opacity-100"
                              : "border-white/15 opacity-55 hover:opacity-90"
                          }`}
                        >
                          <PlaceholderPhoto
                            src={thumb.imageUrl}
                            alt={thumb.imageAlt}
                            aspect="landscape"
                            tone="dark"
                            variant={tIdx}
                            className="h-full w-full rounded-none"
                          />
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
