"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "./Icons";
import { SantriMascot } from "./SantriMascot";

export function HomeHeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [spins, setSpins] = useState<[number, number, number, number]>([
    0, 0, 0, 0,
  ]);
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
      const denom = Math.max(rect.height * 0.85, 420);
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

  const bumpShape = (index: 0 | 1 | 2 | 3, deg: number) => {
    if (reducedMotion) return;
    setSpins((prev) => {
      const next: [number, number, number, number] = [...prev] as [
        number,
        number,
        number,
        number,
      ];
      next[index] += deg;
      return next;
    });
  };

  return (
    <section
      ref={heroRef}
      id="hero-geometris"
      className="relative overflow-hidden bg-[var(--color-white)] px-4 pb-24 pt-24 sm:px-8 sm:pb-32 sm:pt-32 lg:pb-36 lg:pt-36"
    >
      {/* 1. Segi Lima Kuning Emas (Kiri Atas) */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(0, 72)}
        className="hero-shape-layer hero-shape-pentagon cursor-pointer will-change-transform"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * -26px + var(--hero-scroll, 0) * -96px), calc(var(--hero-py, 0) * -22px + var(--hero-scroll, 0) * -68px), 0) rotate(calc(var(--hero-px, 0) * -8deg + var(--hero-scroll, 0) * -32deg)) scale(calc(1 + var(--hero-scroll, 0) * 0.1))",
        }}
      >
        <svg
          viewBox="0 0 220 220"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[0]}deg)` }}
        >
          <polygon
            points="30,10 190,35 210,175 70,210 10,120"
            fill="#FFDA00"
          />
        </svg>
      </div>

      {/* 2. Lengkung Kubah Biru Langit (Kanan Atas) */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(1, -45)}
        className="hero-shape-layer hero-shape-arch cursor-pointer will-change-transform"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * 26px + var(--hero-scroll, 0) * 96px), calc(var(--hero-py, 0) * -20px + var(--hero-scroll, 0) * -72px), 0) rotate(calc(var(--hero-px, 0) * 8deg + var(--hero-scroll, 0) * 26deg)) scale(calc(1 + var(--hero-scroll, 0) * 0.08))",
        }}
      >
        <svg
          viewBox="0 0 220 220"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[1]}deg)` }}
        >
          <path
            d="M110 10C49.2 10 0 59.2 0 120V220H220V120C220 59.2 170.8 10 110 10Z"
            fill="#8AD8EC"
          />
        </svg>
      </div>

      {/* 3. Lingkaran Hijau NU (Kiri Bawah) */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(2, 90)}
        className="hero-shape-layer hero-shape-circle cursor-pointer will-change-transform"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * -20px + var(--hero-scroll, 0) * -76px), calc(var(--hero-py, 0) * 24px + var(--hero-scroll, 0) * 52px), 0) scale(calc(1 + var(--hero-scroll, 0) * 0.14))",
        }}
      >
        <svg
          viewBox="0 0 220 220"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[2]}deg)` }}
        >
          <circle cx="110" cy="110" r="105" fill="#007A3D" />
          <circle cx="110" cy="110" r="24" fill="#FFDA00" opacity="0.9" />
        </svg>
      </div>

      {/* 4. Bintang Hijau Vibrant (Kanan Bawah) */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(3, 60)}
        className="hero-shape-layer hero-shape-star cursor-pointer will-change-transform"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * 28px + var(--hero-scroll, 0) * 90px), calc(var(--hero-py, 0) * 24px + var(--hero-scroll, 0) * 58px), 0) rotate(calc(var(--hero-px, 0) * 18deg + var(--hero-scroll, 0) * 78deg)) scale(calc(1 + var(--hero-scroll, 0) * 0.12))",
        }}
      >
        <svg
          viewBox="0 0 220 220"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[3]}deg)` }}
        >
          <polygon
            points="110,10 138,68 202,52 166,105 208,158 144,158 122,214 96,158 32,172 68,118 22,68 84,68"
            fill="#16AB59"
          />
        </svg>
      </div>

      {/* Konten Utama Hero dengan Parallax Kedalaman */}
      <div
        className="hero-center-parallax relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
        style={{
          transform:
            "translate3d(0, calc(var(--hero-scroll, 0) * 44px), 0)",
          opacity: "calc(1 - var(--hero-scroll, 0) * 0.55)",
        }}
      >
        <div
          className="hero-shape-layer will-change-transform"
          style={{
            transform:
              "translate3d(calc(var(--hero-px, 0) * 10px), calc(var(--hero-py, 0) * 8px), 0) rotate(calc(var(--hero-px, 0) * 5deg))",
          }}
        >
          <SantriMascot pose="greet" size={78} />
        </div>

        <h1
          className="font-display mt-5 font-extrabold text-[var(--color-ink-90)]"
          style={{ fontSize: "var(--text-h1)", lineHeight: 1.04 }}
        >
          Unggul dalam Prestasi, Berakhlak Mulia & Berbudaya Lingkungan
        </h1>

        <p
          className="mt-5 max-w-2xl text-[var(--color-ink-60)]"
          style={{ fontSize: "var(--text-body-lg)", lineHeight: 1.55 }}
        >
          Madrasah Tsanawiyah di Desa Beji, Kec. Jenu, Kab. Tuban yang
          memadukan kurikulum Kementerian Agama dengan nilai Ahlussunnah wal
          Jama&apos;ah An-Nahdliyah.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/ppdb"
            className="spring-hover inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[var(--color-nu-50)] px-7 py-3 text-base font-bold text-white hover:bg-[var(--color-nu-60)]"
          >
            <span>Daftar PPDB</span>
            <ArrowRightIcon className="h-3.5 w-4" />
          </Link>
          <Link
            href="/rubrik"
            className="spring-hover inline-flex min-h-[48px] items-center rounded-full bg-[var(--color-ink-90)] px-7 py-3 text-base font-bold text-white hover:bg-[var(--color-nu-70)]"
          >
            Baca Rubrik Mingguan
          </Link>
        </div>
      </div>
    </section>
  );
}
