"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "./Icons";

export function RubrikHeroInteractive({
  fromCms,
  totalCount,
}: {
  fromCms: boolean;
  totalCount: number;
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
      data-rubrik-hero="true"
      className="relative overflow-hidden border-b-2 border-[var(--color-ink-90)] bg-[var(--color-gold-20)] px-4 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32"
    >
      {/* 1. Bintang Hijau NU Berbingkai Hitam (Kanan Atas) */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(0, 60)}
        className="hero-shape-layer pointer-events-auto absolute -right-8 -top-4 h-32 w-32 cursor-pointer will-change-transform sm:right-10 sm:top-6 sm:h-44 sm:w-44"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * 22px + var(--hero-scroll, 0) * 72px), calc(var(--hero-py, 0) * -18px + var(--hero-scroll, 0) * -44px), 0) rotate(calc(var(--hero-px, 0) * 14deg + var(--hero-scroll, 0) * 38deg))",
        }}
      >
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[0]}deg)` }}
        >
          <polygon
            points="100,14 124,66 180,52 148,98 184,144 128,144 108,190 86,144 30,156 64,108 24,66 78,66"
            fill="#007A3D"
            stroke="#111814"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <circle
            cx="100"
            cy="104"
            r="22"
            fill="#FFDA00"
            stroke="#111814"
            strokeWidth="4"
          />
        </svg>
      </div>

      {/* 2. Kotak Biru Langit Miring Berbingkai (Kanan Bawah) */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(1, -45)}
        className="hero-shape-layer pointer-events-auto absolute -bottom-8 right-24 hidden h-28 w-28 cursor-pointer will-change-transform sm:block lg:right-56"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * -20px + var(--hero-scroll, 0) * 52px), calc(var(--hero-py, 0) * 18px + var(--hero-scroll, 0) * 34px), 0) rotate(calc(-8deg + var(--hero-px, 0) * -12deg + var(--hero-scroll, 0) * -30deg))",
        }}
      >
        <svg
          viewBox="0 0 140 140"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[1]}deg)` }}
        >
          <rect
            x="16"
            y="16"
            width="108"
            height="108"
            rx="16"
            fill="#8AD8EC"
            stroke="#111814"
            strokeWidth="5"
          />
        </svg>
      </div>

      {/* 3. Lingkaran Mint Berbingkai (Kiri Bawah) */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(2, 90)}
        className="hero-shape-layer pointer-events-auto absolute -left-8 bottom-3 hidden h-24 w-24 cursor-pointer will-change-transform lg:block"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * -16px + var(--hero-scroll, 0) * -54px), calc(var(--hero-py, 0) * 16px + var(--hero-scroll, 0) * 28px), 0) scale(calc(1 + var(--hero-scroll, 0) * 0.12))",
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
            r="48"
            fill="#D5F2E1"
            stroke="#111814"
            strokeWidth="5"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div
        className="hero-center-parallax pointer-events-none relative z-10 mx-auto max-w-[1360px]"
        style={{
          transform: "translate3d(0, calc(var(--hero-scroll, 0) * 22px), 0)",
        }}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="pointer-events-auto flex w-fit flex-wrap items-center gap-2.5">
              <span className="mono-outlined-badge nb-pill inline-block rounded-[var(--radius-control)] bg-[var(--color-nu-50)] px-3 py-1.5 font-bold text-white">
                Edisi Mingguan
              </span>
              <span className="mono-outlined-badge nb-pill inline-block rounded-[var(--radius-control)] bg-white px-3 py-1.5 font-bold text-[var(--color-ink-90)]">
                {totalCount} Artikel Tersedia
              </span>
            </div>

            <h1
              className="font-display pointer-events-auto mt-5 font-extrabold text-[var(--color-ink-90)]"
              style={{ fontSize: "var(--text-h1)", lineHeight: 1.04 }}
            >
              Warta & Kabar{" "}
              <span className="font-editorial italic text-[var(--color-nu-60)] underline decoration-[var(--color-ink-90)] decoration-4 underline-offset-4">
                Pekanan
              </span>
            </h1>
            <p className="pointer-events-auto mt-4 max-w-2xl text-lg leading-relaxed text-[var(--color-ink-90)]/85">
              Liputan mingguan kegiatan siswa, prestasi madrasah, karya tulis,
              dan pengumuman resmi MTs. Manbail Futuh.
            </p>
          </div>

          <Link
            href="/studio"
            className="nb-pill pointer-events-auto group inline-flex min-h-[48px] w-fit shrink-0 items-center gap-2.5 rounded-full bg-[var(--color-gold-50)] px-6 py-3 text-sm font-extrabold text-[var(--color-ink-90)] hover:bg-white"
          >
            <span>
              {fromCms ? "Tulis Berita di CMS" : "Kelola via Sanity Studio"}
            </span>
            <ArrowRightIcon className="h-3.5 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
