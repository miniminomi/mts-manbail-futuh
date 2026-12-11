"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "./Icons";
import { SantriMascot } from "./SantriMascot";

export function PpdbHeroInteractive({
  isOpen,
  academicYear,
}: {
  isOpen: boolean;
  academicYear: string;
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
      const denom = Math.max(rect.height * 0.9, 340);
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
      data-ppdb-hero="true"
      className="surface-dark relative overflow-hidden bg-[var(--color-nu-50)] px-4 pb-14 pt-28 text-white sm:px-8 sm:pb-20 sm:pt-32"
    >
      {/* 1. Bintang Emas (Kanan Atas) */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(0, 60)}
        className="hero-shape-layer pointer-events-auto absolute -right-10 -top-6 h-36 w-36 cursor-pointer will-change-transform sm:right-6 sm:top-6 sm:h-48 sm:w-48 lg:right-12 lg:top-8 lg:h-52 lg:w-52"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * 24px + var(--hero-scroll, 0) * 80px), calc(var(--hero-py, 0) * -20px + var(--hero-scroll, 0) * -52px), 0) rotate(calc(var(--hero-px, 0) * 14deg + var(--hero-scroll, 0) * 40deg))",
        }}
      >
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[0]}deg)` }}
        >
          <polygon
            points="100,10 125,64 184,50 150,98 188,146 130,146 110,194 86,146 28,158 62,110 20,64 76,64"
            fill="#FFDA00"
            opacity="0.22"
          />
        </svg>
      </div>

      {/* 2. Lengkung Biru Langit (Kiri Bawah) */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(1, -45)}
        className="hero-shape-layer pointer-events-auto absolute -bottom-10 -left-10 h-28 w-28 cursor-pointer will-change-transform sm:h-36 sm:w-36"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * -20px + var(--hero-scroll, 0) * -68px), calc(var(--hero-py, 0) * 18px + var(--hero-scroll, 0) * 44px), 0) rotate(calc(var(--hero-px, 0) * -10deg + var(--hero-scroll, 0) * -28deg))",
        }}
      >
        <svg
          viewBox="0 0 160 160"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[1]}deg)` }}
        >
          <path
            d="M20 150V76C20 40 48 12 80 12C112 12 140 40 140 76V150H20Z"
            fill="#8AD8EC"
            opacity="0.24"
          />
        </svg>
      </div>

      {/* 3. Lingkaran Mint (Tengah Bawah Kanan) */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(2, 90)}
        className="hero-shape-layer pointer-events-auto absolute -bottom-8 right-24 hidden h-24 w-24 cursor-pointer will-change-transform lg:block"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * 18px + var(--hero-scroll, 0) * 52px), calc(var(--hero-py, 0) * 14px + var(--hero-scroll, 0) * 36px), 0) scale(calc(1 + var(--hero-scroll, 0) * 0.14))",
        }}
      >
        <svg
          viewBox="0 0 120 120"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[2]}deg)` }}
        >
          <circle cx="60" cy="60" r="52" fill="#D5F2E1" opacity="0.2" />
        </svg>
      </div>

      {/* Main Content */}
      <div
        className="hero-center-parallax pointer-events-none relative z-10 mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-8 lg:grid-cols-12"
        style={{
          transform: "translate3d(0, calc(var(--hero-scroll, 0) * 24px), 0)",
        }}
      >
        <div className="lg:col-span-9">
          <div className="pointer-events-auto flex w-fit flex-wrap items-center gap-3">
            <span
              className="mono-outlined-badge inline-flex items-center gap-2 rounded-[var(--radius-control)] px-3 py-1.5 font-bold"
              style={{
                backgroundColor: isOpen ? "#FFDA00" : "#FFFFFF",
                color: "#111814",
              }}
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: isOpen ? "#007A3D" : "#4B5951",
                }}
              />
              {isOpen ? "Pendaftaran Dibuka" : "Pendaftaran Ditutup"}
            </span>
            <span className="mono-outlined-badge rounded-[var(--radius-control)] border border-white/40 bg-[var(--color-nu-60)]/55 px-3 py-1.5 text-white">
              Tahun Pelajaran {academicYear}
            </span>
          </div>

          <h1
            className="font-display pointer-events-auto mt-5 font-extrabold text-white"
            style={{ fontSize: "var(--text-h1)", lineHeight: 1.04 }}
          >
            PPDB{" "}
            <span className="font-editorial italic text-[var(--color-gold-50)]">
              MTs. Manbail Futuh
            </span>
          </h1>
          <p className="pointer-events-auto mt-4 max-w-2xl text-lg leading-relaxed text-[var(--color-nu-10)]">
            Mari bergabung bersama keluarga besar MTs. Manbail Futuh Beji,
            Jenu, Tuban. Pendaftaran dapat diawali secara daring melalui
            halaman ini maupun langsung di sekretariat madrasah.
          </p>

          <div className="pointer-events-auto mt-7 flex w-fit flex-wrap gap-3">
            <Link
              href="#formulir-ppdb"
              className="spring-hover group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--color-gold-50)] px-6 py-3 text-sm font-bold text-[var(--color-ink-90)] hover:bg-[var(--color-gold-20)]"
            >
              <span>Isi Formulir Pendaftaran</span>
              <ArrowRightIcon className="h-3.5 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="#alur-ppdb"
              className="spring-hover inline-flex min-h-[48px] items-center rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:border-[var(--color-gold-50)] hover:bg-white/20"
            >
              Cek Syarat & Gelombang
            </Link>
          </div>
        </div>

        <div className="pointer-events-auto flex justify-start lg:col-span-3 lg:justify-end">
          <div
            className="hero-shape-layer spring-hover rounded-[var(--radius-panel)] bg-[var(--color-gold-50)] p-6 shadow-[var(--elevation-dropdown)]"
            style={{
              transform:
                "translate3d(calc(var(--hero-px, 0) * 10px), calc(var(--hero-py, 0) * 8px), 0) rotate(calc(var(--hero-px, 0) * 4deg))",
            }}
          >
            <SantriMascot pose="invite" size={84} />
          </div>
        </div>
      </div>
    </section>
  );
}
