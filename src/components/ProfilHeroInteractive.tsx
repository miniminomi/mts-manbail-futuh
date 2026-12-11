"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type ProfilTone = "mint" | "sky" | "nu" | "sage";
export type ProfilRouteSlug =
  | "sekolah"
  | "guru"
  | "proses-pendidikan"
  | "ekstrakurikuler-fasilitas";

interface ProfilHeroInteractiveProps {
  tone: ProfilTone;
  activeSlug: ProfilRouteSlug;
  badgeText: string;
  titlePrefix?: string;
  titleAccent: string;
  titleSuffix?: string;
  subtitle: string;
}

const SUB_NAV_ITEMS: Array<{
  slug: ProfilRouteSlug;
  num: string;
  label: string;
  href: string;
}> = [
  {
    slug: "sekolah",
    num: "01",
    label: "Profil Sekolah",
    href: "/profil/sekolah",
  },
  {
    slug: "guru",
    num: "02",
    label: "Profil Guru",
    href: "/profil/guru",
  },
  {
    slug: "proses-pendidikan",
    num: "03",
    label: "Proses Pendidikan",
    href: "/profil/proses-pendidikan",
  },
  {
    slug: "ekstrakurikuler-fasilitas",
    num: "04",
    label: "Ekskul & Fasilitas",
    href: "/profil/ekstrakurikuler-fasilitas",
  },
];

const TONE_CLASSES: Record<
  ProfilTone,
  {
    bg: string;
    heading: string;
    accent: string;
    subtitle: string;
    badge: string;
    activePill: string;
    idlePill: string;
  }
> = {
  mint: {
    bg: "bg-[var(--color-nu-20)]",
    heading: "text-[var(--color-ink-90)]",
    accent: "text-[var(--color-nu-60)]",
    subtitle: "text-[var(--color-ink-90)]/85",
    badge:
      "border-[var(--color-nu-60)] bg-white/70 text-[var(--color-nu-60)]",
    activePill: "bg-[var(--color-ink-90)] text-white border-transparent",
    idlePill:
      "border-[var(--color-nu-60)]/25 bg-white/75 text-[var(--color-ink-90)] hover:border-[var(--color-nu-60)] hover:bg-white",
  },
  sky: {
    bg: "bg-[var(--color-sky-50)]",
    heading: "text-[var(--color-ink-90)]",
    accent: "text-[var(--color-nu-70)]",
    subtitle: "text-[var(--color-ink-90)]/90",
    badge:
      "border-[var(--color-ink-90)]/35 bg-white/80 text-[var(--color-ink-90)]",
    activePill: "bg-[var(--color-ink-90)] text-white border-transparent",
    idlePill:
      "border-[var(--color-ink-90)]/20 bg-white/80 text-[var(--color-ink-90)] hover:border-[var(--color-ink-90)] hover:bg-white",
  },
  nu: {
    bg: "bg-[var(--color-nu-50)] surface-dark",
    heading: "text-white",
    accent: "text-[var(--color-gold-50)]",
    subtitle: "text-[var(--color-nu-10)]",
    badge:
      "border-[var(--color-gold-50)]/70 bg-[var(--color-nu-60)]/60 text-[var(--color-gold-50)]",
    activePill:
      "bg-[var(--color-gold-50)] text-[var(--color-ink-90)] border-transparent",
    idlePill:
      "border-white/30 bg-white/10 text-white hover:border-[var(--color-gold-50)] hover:bg-white/20",
  },
  sage: {
    bg: "bg-[var(--color-nu-10)]",
    heading: "text-[var(--color-ink-90)]",
    accent: "text-[var(--color-nu-60)]",
    subtitle: "text-[var(--color-ink-60)]",
    badge:
      "border-[var(--color-nu-50)]/50 bg-white text-[var(--color-nu-60)]",
    activePill: "bg-[var(--color-nu-50)] text-white border-transparent",
    idlePill:
      "border-[var(--color-border-subtle)] bg-white text-[var(--color-ink-90)] hover:border-[var(--color-nu-50)] hover:bg-[var(--color-nu-20)]/40",
  },
};

export function ProfilHeroInteractive({
  tone,
  activeSlug,
  badgeText,
  titlePrefix,
  titleAccent,
  titleSuffix,
  subtitle,
}: ProfilHeroInteractiveProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [spins, setSpins] = useState<[number, number, number]>([0, 0, 0]);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);
    return () => mq.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || reducedMotion) return;

    let rafId = 0;
    let targetPx = 0;
    let targetPy = 0;
    let targetScroll = 0;

    const flush = () => {
      rafId = 0;
      el.style.setProperty("--hero-px", targetPx.toFixed(4));
      el.style.setProperty("--hero-py", targetPy.toFixed(4));
      el.style.setProperty("--hero-scroll", targetScroll.toFixed(4));
    };

    const scheduleFlush = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const denom = Math.max(rect.height * 0.9, 320);
      const raw = -rect.top / denom;
      targetScroll = Math.max(0, Math.min(1, raw));
      scheduleFlush();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetPx = Math.max(-1, Math.min(1, nx));
      targetPy = Math.max(-1, Math.min(1, ny));
      scheduleFlush();
    };

    const handlePointerLeave = () => {
      targetPx = 0;
      targetPy = 0;
      scheduleFlush();
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    el.addEventListener("pointermove", handlePointerMove);
    el.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      el.removeEventListener("pointermove", handlePointerMove);
      el.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [reducedMotion]);

  const bumpShape = (idx: 0 | 1 | 2, deg: number) => {
    if (reducedMotion) return;
    setSpins((prev) => {
      const next: [number, number, number] = [...prev] as [
        number,
        number,
        number,
      ];
      next[idx] += deg;
      return next;
    });
  };

  const styles = TONE_CLASSES[tone];

  return (
    <section
      ref={heroRef}
      data-profil-hero="true"
      className={`relative overflow-hidden px-4 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32 ${styles.bg}`}
    >
      {/* Interactive Corner Geometric Layers (Pointer Parallax + Scroll Kinetic + Click Spin) */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(0, 60)}
        className="hero-shape-layer pointer-events-auto absolute -right-10 -top-6 h-36 w-36 cursor-pointer will-change-transform sm:right-6 sm:top-6 sm:h-48 sm:w-48 lg:right-14 lg:top-8 lg:h-56 lg:w-56"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * 22px + var(--hero-scroll, 0) * 76px), calc(var(--hero-py, 0) * -18px + var(--hero-scroll, 0) * -48px), 0) rotate(calc(var(--hero-px, 0) * 12deg + var(--hero-scroll, 0) * 34deg))",
        }}
      >
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[0]}deg)` }}
        >
          {tone === "nu" ? (
            <polygon
              points="100,10 125,64 184,50 150,98 188,146 130,146 110,194 86,146 28,158 62,110 20,64 76,64"
              fill="#FFDA00"
              opacity="0.92"
            />
          ) : tone === "sky" ? (
            <circle cx="100" cy="100" r="88" fill="#007A3D" opacity="0.24" />
          ) : (
            <path
              d="M24 190V96C24 52 58 18 100 18C142 18 176 52 176 96V190H24Z"
              fill="#007A3D"
              opacity="0.22"
            />
          )}
        </svg>
      </div>

      <div
        aria-hidden="true"
        onClick={() => bumpShape(1, -72)}
        className="hero-shape-layer pointer-events-auto absolute -bottom-10 right-16 h-24 w-24 cursor-pointer will-change-transform sm:bottom-6 sm:right-40 sm:h-32 sm:w-32 lg:right-64"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * -20px + var(--hero-scroll, 0) * 56px), calc(var(--hero-py, 0) * 16px + var(--hero-scroll, 0) * 40px), 0) rotate(calc(var(--hero-px, 0) * -14deg + var(--hero-scroll, 0) * -42deg))",
        }}
      >
        <svg
          viewBox="0 0 140 140"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[1]}deg)` }}
        >
          {tone === "nu" ? (
            <circle cx="70" cy="70" r="56" fill="#8AD8EC" opacity="0.32" />
          ) : (
            <polygon
              points="22,12 118,28 130,112 46,132 10,76"
              fill="#FFDA00"
              opacity="0.72"
            />
          )}
        </svg>
      </div>

      <div
        aria-hidden="true"
        onClick={() => bumpShape(2, 90)}
        className="hero-shape-layer pointer-events-auto absolute -left-10 bottom-2 hidden h-28 w-28 cursor-pointer will-change-transform lg:block"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * -16px + var(--hero-scroll, 0) * -64px), calc(var(--hero-py, 0) * 18px + var(--hero-scroll, 0) * 32px), 0) scale(calc(1 + var(--hero-scroll, 0) * 0.12))",
        }}
      >
        <svg
          viewBox="0 0 120 120"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[2]}deg)` }}
        >
          <circle
            cx="60"
            cy="60"
            r="52"
            fill={tone === "nu" ? "#D5F2E1" : "#8AD8EC"}
            opacity={tone === "nu" ? "0.24" : "0.45"}
          />
        </svg>
      </div>

      {/* Main Hero Content with Depth Parallax */}
      <div
        className="hero-center-parallax pointer-events-none relative z-10 mx-auto max-w-[1360px]"
        style={{
          transform: "translate3d(0, calc(var(--hero-scroll, 0) * 26px), 0)",
        }}
      >
        <span
          className={`mono-outlined-badge pointer-events-auto inline-block rounded-[var(--radius-control)] border px-3 py-1.5 ${styles.badge}`}
        >
          {badgeText}
        </span>

        <h1
          className={`font-display pointer-events-auto mt-4 max-w-4xl font-extrabold ${styles.heading}`}
          style={{ fontSize: "var(--text-h1)", lineHeight: 1.04 }}
        >
          {titlePrefix ? `${titlePrefix} ` : null}
          <span className={`font-editorial italic ${styles.accent}`}>
            {titleAccent}
          </span>
          {titleSuffix ? ` ${titleSuffix}` : null}
        </h1>

        <p
          className={`pointer-events-auto mt-4 max-w-2xl text-lg leading-relaxed ${styles.subtitle}`}
        >
          {subtitle}
        </p>

        {/* Interactive 4-Pillar Sub-Navigation Strip */}
        <nav
          aria-label="Navigasi antar sub-halaman Profil"
          className="pointer-events-auto mt-8 flex w-fit flex-wrap gap-2.5"
        >
          {SUB_NAV_ITEMS.map((item) => {
            const isCurrent = item.slug === activeSlug;
            return (
              <Link
                key={item.slug}
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={`spring-hover inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold ${
                  isCurrent ? styles.activePill : styles.idlePill
                }`}
              >
                <span className="font-mono-label opacity-80">{item.num}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
