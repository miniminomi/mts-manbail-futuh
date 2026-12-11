"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "./Icons";
import { PlaceholderPhoto } from "./PlaceholderPhoto";

export interface ShowcasePhotoItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageUrl?: string | null;
  imageAlt: string;
}

export function HomeGaleriShowcase({
  items,
}: {
  items: ShowcasePhotoItem[];
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const checkImmediate = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkImmediate()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (lightboxIndex === null || items.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight" && items.length > 1) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (e.key === "ArrowLeft" && items.length > 1) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, items.length]);

  if (items.length === 0) return null;

  const safeActive = Math.min(activeIndex, items.length - 1);
  const activeItem = items[safeActive];
  const activeLightboxItem =
    lightboxIndex !== null && lightboxIndex < items.length
      ? items[lightboxIndex]
      : null;

  return (
    <section
      ref={sectionRef}
      id="potret-aktivitas"
      className="surface-dark bg-[var(--color-ink-90)] px-4 py-14 text-white sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Header Bar */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="mono-outlined-badge rounded-[var(--radius-control)] border border-white/30 px-2.5 py-1.5 text-[var(--color-nu-20)]">
                GALERI
              </span>
              <span className="mono-outlined-badge rounded-[var(--radius-control)] border border-white/30 px-2.5 py-1.5 text-[var(--color-gold-50)]">
                KEGIATAN & PRESTASI
              </span>
            </div>
            <h2
              className="font-display mt-3 font-extrabold text-white"
              style={{ fontSize: "var(--text-h2)", lineHeight: 1.08 }}
            >
              Potret{" "}
              <span className="font-editorial italic text-[var(--color-gold-50)]">
                Aktivitas
              </span>{" "}
              Siswa
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {items.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Potret sebelumnya"
                  onClick={() =>
                    setActiveIndex(
                      (safeActive - 1 + items.length) % items.length
                    )
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[var(--color-gold-50)] hover:text-[var(--color-gold-50)]"
                >
                  <ArrowLeftIcon className="h-3.5 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Potret berikutnya"
                  onClick={() =>
                    setActiveIndex((safeActive + 1) % items.length)
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[var(--color-gold-50)] hover:text-[var(--color-gold-50)]"
                >
                  <ArrowRightIcon className="h-3.5 w-4" />
                </button>
              </div>
            )}

            <Link
              href="/galeri"
              className="spring-hover inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-nu-50)] px-6 py-2.5 text-sm font-bold text-white hover:bg-[var(--color-nu-45)] hover:text-[var(--color-ink-90)]"
            >
              Buka Galeri Lengkap
            </Link>
          </div>
        </div>

        {/* Desktop Expanding Horizontal Accordion Strip (>= 1024px) */}
        <div className="mt-10 hidden h-[460px] gap-4 lg:flex">
          {items.map((item, idx) => {
            const isExpanded = idx === safeActive;
            return (
              <button
                key={item.id}
                type="button"
                data-visible={visible ? "true" : "false"}
                data-active={isExpanded ? "true" : "false"}
                aria-label={`${isExpanded ? "Perbesar foto" : "Sorot aktivitas"}: ${item.title}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => {
                  if (isExpanded) {
                    setLightboxIndex(idx);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                style={{
                  flex: isExpanded ? 2.5 : 0.72,
                  animationDelay: visible ? `${idx * 80}ms` : "0ms",
                }}
                className={`galeri-expand-panel pillar-reveal-card group relative h-full min-w-0 overflow-hidden rounded-[var(--radius-panel)] border text-left ${
                  isExpanded
                    ? "border-[var(--color-gold-50)]/70"
                    : "border-white/15 hover:border-white/40"
                }`}
              >
                {item.imageUrl ? (
                  <Image
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 55vw"
                    className={`object-cover transition-all duration-700 ease-out ${
                      isExpanded
                        ? "scale-100 brightness-95 group-hover:scale-[1.03]"
                        : "scale-105 brightness-50 saturate-75"
                    }`}
                  />
                ) : (
                  <div className="h-full w-full">
                    <PlaceholderPhoto
                      alt={item.imageAlt}
                      aspect="portrait"
                      tone="dark"
                      variant={idx}
                      className="h-full w-full !aspect-auto"
                    />
                  </div>
                )}

                {/* Scrim for guaranteed legibility */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isExpanded
                      ? "bg-gradient-to-t from-[#111814]/95 via-[#111814]/45 to-transparent opacity-100"
                      : "bg-[#111814]/55 opacity-100"
                  }`}
                />

                {/* Top Index Badge */}
                <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-2">
                  <span
                    className={`mono-outlined-badge rounded-[var(--radius-control)] border px-2.5 py-1.5 transition-colors ${
                      isExpanded
                        ? "border-[var(--color-gold-50)] bg-[var(--color-gold-50)] text-[var(--color-ink-90)]"
                        : "border-white/30 bg-[#111814]/70 text-white"
                    }`}
                  >
                    0{idx + 1}
                  </span>

                  {isExpanded && (
                    <span className="mono-outlined-badge rounded-[var(--radius-control)] border border-white/25 bg-[#111814]/75 px-2.5 py-1.5 text-[var(--color-nu-20)]">
                      {item.category}
                    </span>
                  )}
                </div>

                {/* Expanded Content vs Collapsed Vertical Label */}
                {isExpanded ? (
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-2xl font-extrabold text-white xl:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 max-w-xl text-sm leading-relaxed text-white/85 xl:text-base">
                      {item.caption}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-bold text-white transition-colors group-hover:border-[var(--color-gold-50)] group-hover:bg-[var(--color-gold-50)] group-hover:text-[var(--color-ink-90)]">
                      <span>Perbesar Foto</span>
                      <ArrowRightIcon className="h-3 w-3.5" />
                    </span>
                  </div>
                ) : (
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-mono-label truncate uppercase text-[var(--color-gold-50)]">
                      {item.category}
                    </p>
                    <p className="font-display mt-1 truncate text-lg font-bold text-white">
                      {item.title}
                    </p>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile & Tablet Spotlight View (< 1024px) */}
        <div className="mt-8 lg:hidden">
          <div className="overflow-hidden rounded-[var(--radius-panel)] border border-white/20 bg-white/5">
            <button
              type="button"
              onClick={() => setLightboxIndex(safeActive)}
              aria-label={`Perbesar foto ${activeItem.title}`}
              className="relative block aspect-[16/10] w-full overflow-hidden text-left"
            >
              {activeItem.imageUrl ? (
                <Image
                  src={activeItem.imageUrl}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              ) : (
                <PlaceholderPhoto
                  alt={activeItem.imageAlt}
                  aspect="landscape"
                  tone="dark"
                  variant={safeActive}
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#111814]/85 via-transparent to-transparent"
              />
              <span className="mono-outlined-badge absolute bottom-3 left-3 rounded-[var(--radius-control)] border border-[var(--color-gold-50)] bg-[#111814]/85 px-2.5 py-1.5 text-[var(--color-gold-50)]">
                0{safeActive + 1} / {activeItem.category}
              </span>
            </button>
            <div className="p-5">
              <h3 className="font-display text-xl font-extrabold text-white">
                {activeItem.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                {activeItem.caption}
              </p>
            </div>
          </div>

          {/* Mobile selector buttons */}
          <div
            role="tablist"
            aria-label="Pilih potret aktivitas siswa"
            className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {items.map((item, idx) => {
              const selected = idx === safeActive;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex min-h-[48px] flex-col justify-center rounded-[var(--radius-card)] border px-3 py-2 text-left transition-colors ${
                    selected
                      ? "border-[var(--color-gold-50)] bg-[var(--color-gold-50)] text-[var(--color-ink-90)]"
                      : "border-white/20 bg-white/5 text-white hover:border-white/40"
                  }`}
                >
                  <span
                    className={`font-mono-label text-[10px] uppercase ${
                      selected ? "text-[var(--color-ink-90)]" : "text-[var(--color-gold-50)]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="truncate text-xs font-bold">{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Progress Indicator Bar */}
        {items.length > 1 && (
          <div className="mt-5 hidden items-center justify-between gap-4 lg:flex">
            <div className="flex flex-1 gap-2">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Tampilkan potret ${idx + 1}: ${item.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className="group flex h-6 flex-1 items-center"
                >
                  <span
                    className={`block h-1.5 w-full rounded-full transition-all duration-300 ${
                      idx === safeActive
                        ? "bg-[var(--color-gold-50)]"
                        : "bg-white/20 group-hover:bg-white/45"
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="font-mono-label text-white/75">
              0{safeActive + 1} / 0{items.length}
            </span>
          </div>
        )}
      </div>

      {/* Portaled Lightbox Modal */}
      {activeLightboxItem &&
        lightboxIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau foto ${activeLightboxItem.title}`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxIndex(null);
            }}
          >
            <div className="w-full max-w-4xl overflow-hidden rounded-[var(--radius-panel)] border border-white/20 bg-[var(--color-ink-90)] text-white">
              <div className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-3">
                <span className="font-mono-label uppercase text-[var(--color-gold-50)]">
                  {activeLightboxItem.category} ({lightboxIndex + 1}/
                  {items.length})
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Tutup lightbox potret"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>

              <PlaceholderPhoto
                src={activeLightboxItem.imageUrl}
                alt={activeLightboxItem.imageAlt}
                aspect="wide"
                tone="dark"
              />

              <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/80">
                    {activeLightboxItem.caption}
                  </p>
                </div>
                {items.length > 1 && (
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      aria-label="Potret sebelumnya di lightbox"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + items.length) % items.length
                        )
                      }
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10"
                    >
                      <ArrowLeftIcon className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Potret berikutnya di lightbox"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % items.length)
                      }
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10"
                    >
                      <ArrowRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
