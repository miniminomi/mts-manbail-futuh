"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "./Icons";

export function GaleriHeroInteractive({
  totalCount,
  realPhotoCount,
}: {
  totalCount: number;
  realPhotoCount: number;
}) {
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

  return (
    <section
      ref={heroRef}
      style={
        {
          "--hero-px": "0",
          "--hero-py": "0",
          "--hero-scroll": "0",
        } as React.CSSProperties
      }
      className="relative overflow-hidden bg-[var(--color-nu-50)] px-4 pb-16 pt-28 text-white sm:px-8 sm:pb-24 sm:pt-32"
    >
      {/* Layer 1: Bingkai view-finder miring kuning di kiri atas */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(0, 45)}
        title="Klik untuk memutar bingkai"
        className="hero-shape-layer hero-shape-pentagon cursor-pointer opacity-25 will-change-transform hover:opacity-45"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * -22px + var(--hero-scroll, 0) * -72px), calc(var(--hero-py, 0) * -18px + var(--hero-scroll, 0) * -48px), 0) rotate(calc(-8deg + var(--hero-px, 0) * -6deg + var(--hero-scroll, 0) * -24deg)) scale(calc(1 + var(--hero-scroll, 0) * 0.08))",
        }}
      >
        <svg
          viewBox="0 0 220 220"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[0]}deg)` }}
        >
          <rect
            x="24"
            y="24"
            width="172"
            height="172"
            rx="24"
            fill="none"
            stroke="var(--color-gold-50)"
            strokeWidth="12"
          />
          <rect
            x="64"
            y="64"
            width="92"
            height="92"
            rx="16"
            fill="var(--color-gold-50)"
          />
        </svg>
      </div>

      {/* Layer 2: Lensa setengah kubah biru langit di kanan atas */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(1, -60)}
        title="Klik untuk memutar lensa"
        className="hero-shape-layer hero-shape-arch cursor-pointer opacity-25 will-change-transform hover:opacity-45"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * 24px + var(--hero-scroll, 0) * 72px), calc(var(--hero-py, 0) * -18px + var(--hero-scroll, 0) * -44px), 0) rotate(calc(var(--hero-px, 0) * 8deg + var(--hero-scroll, 0) * 24deg)) scale(calc(1 + var(--hero-scroll, 0) * 0.08))",
        }}
      >
        <svg
          viewBox="0 0 240 240"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[1]}deg)` }}
        >
          <path
            d="M36 220 V116 A84 84 0 0 1 204 116 V220 Z"
            fill="var(--color-sky-50)"
          />
          <circle cx="120" cy="118" r="34" fill="var(--color-nu-50)" />
          <circle cx="120" cy="118" r="14" fill="var(--color-gold-50)" />
        </svg>
      </div>

      {/* Layer 3: Bintang NU kuning di kanan bawah */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(2, 72)}
        title="Klik untuk memutar bintang"
        className="hero-shape-layer hero-shape-star cursor-pointer opacity-30 will-change-transform hover:opacity-50"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * 26px + var(--hero-scroll, 0) * 76px), calc(var(--hero-py, 0) * 20px + var(--hero-scroll, 0) * 48px), 0) rotate(calc(var(--hero-px, 0) * 14deg + var(--hero-scroll, 0) * 54deg)) scale(calc(1 + var(--hero-scroll, 0) * 0.1))",
        }}
      >
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[2]}deg)` }}
        >
          <polygon
            points="100,14 123,72 186,74 136,112 154,174 100,138 46,174 64,112 14,74 77,72"
            fill="var(--color-gold-50)"
          />
        </svg>
      </div>

      <div className="hero-center-parallax pointer-events-none relative z-10 mx-auto max-w-[1360px]">
        <div className="pointer-events-auto inline-flex flex-wrap items-center gap-2">
          <span className="font-mono-label inline-flex rounded-full border border-[var(--color-gold-50)]/45 bg-black/15 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--color-gold-50)]">
            PAMERAN FOTO * {totalCount} DOKUMENTASI
          </span>
          {realPhotoCount > 0 ? (
            <span className="font-mono-label inline-flex rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-white">
              {realPhotoCount} POTRET ASLI KEGIATAN
            </span>
          ) : null}
        </div>

        <h1
          className="font-display pointer-events-auto mt-6 max-w-4xl font-extrabold text-white"
          style={{ fontSize: "var(--text-h1)", lineHeight: 1.04 }}
        >
          Dokumentasi Kegiatan &{" "}
          <span className="font-editorial font-normal italic text-[var(--color-gold-50)]">
            Karya Siswa
          </span>
        </h1>

        <p className="pointer-events-auto mt-5 max-w-2xl text-lg text-[var(--color-nu-10)]">
          Kumpulan potret aktivitas belajar, peringatan hari besar Islam,
          ekstrakurikuler, dan capaian siswa MTs. Manbail Futuh.
        </p>

        <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#pameran-foto"
            className="spring-hover inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-control)] bg-[var(--color-gold-50)] px-5 py-2.5 text-sm font-bold text-[var(--color-ink-90)]"
          >
            Jelajahi Pameran
            <ArrowRightIcon className="h-4 w-4" />
          </a>
          <Link
            href="/profil/ekstrakurikuler-fasilitas"
            className="spring-hover inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-control)] border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
          >
            Lihat Ekstrakurikuler
          </Link>
        </div>
      </div>
    </section>
  );
}
