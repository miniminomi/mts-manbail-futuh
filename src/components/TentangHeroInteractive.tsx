"use client";

import { useEffect, useRef, useState } from "react";
import { SantriMascot } from "./SantriMascot";

const HERO_WORDS = [
  "Tumbuh",
  "Bersama",
  "Nilai",
  "Pesantren",
  "dan",
  "Semangat",
  "Belajar",
];

const CHAR_TILTS = ["-7deg", "6deg", "-5deg", "8deg", "-6deg", "5deg"];

export function TentangHeroInteractive() {
  const heroRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const charRefs = useRef<Array<HTMLSpanElement | null>>([]);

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

  // Hero geometry parallax + scroll parting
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

  // Kinetic font proximity wave when pointer approaches / glides across heading
  useEffect(() => {
    const heading = headingRef.current;
    if (!heading || reducedMotion) return;

    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;
    let isActive = false;
    const radius = 128;

    const resetChars = () => {
      for (const span of charRefs.current) {
        if (!span) continue;
        span.style.setProperty("--prox", "0");
        span.removeAttribute("data-hot");
      }
    };

    const updateChars = () => {
      rafId = 0;
      if (!isActive) {
        resetChars();
        return;
      }

      for (const span of charRefs.current) {
        if (!span) continue;
        const rect = span.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(pointerX - cx, pointerY - cy);

        if (dist >= radius) {
          span.style.setProperty("--prox", "0");
          span.removeAttribute("data-hot");
        } else {
          // Kurva halus agar huruf terdekat naik maksimal dan sekitarnya ikut bergelombang
          const norm = 1 - dist / radius;
          const eased = norm * norm * (3 - 2 * norm);
          span.style.setProperty("--prox", eased.toFixed(3));
          if (eased > 0.55) {
            span.setAttribute("data-hot", "true");
          } else {
            span.removeAttribute("data-hot");
          }
        }
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateChars);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      isActive = true;
      pointerX = e.clientX;
      pointerY = e.clientY;
      scheduleUpdate();
    };

    const onPointerLeave = () => {
      isActive = false;
      scheduleUpdate();
    };

    heading.addEventListener("pointermove", onPointerMove);
    heading.addEventListener("pointerleave", onPointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      heading.removeEventListener("pointermove", onPointerMove);
      heading.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reducedMotion]);

  const bumpShape = (idx: 0 | 1 | 2 | 3, deg: number) => {
    if (reducedMotion) return;
    setSpins((prev) => {
      const next: [number, number, number, number] = [...prev] as [
        number,
        number,
        number,
        number,
      ];
      next[idx] += deg;
      return next;
    });
  };

  let runningCharIdx = 0;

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
      className="relative overflow-hidden bg-[var(--color-gold-50)] px-4 pb-16 pt-28 text-[var(--color-ink-90)] sm:px-8 sm:pb-24 sm:pt-36"
    >
      {/* Layer 1: Pentagon Hijau NU di kiri atas */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(0, 45)}
        title="Klik untuk memutar geometri"
        className="hero-shape-layer hero-shape-pentagon cursor-pointer opacity-90 will-change-transform hover:opacity-100"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * -26px + var(--hero-scroll, 0) * -96px), calc(var(--hero-py, 0) * -22px + var(--hero-scroll, 0) * -68px), 0) rotate(calc(-10deg + var(--hero-px, 0) * -8deg + var(--hero-scroll, 0) * -32deg)) scale(calc(1 + var(--hero-scroll, 0) * 0.1))",
        }}
      >
        <svg
          viewBox="0 0 220 220"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[0]}deg)` }}
        >
          <polygon
            points="110,16 204,84 168,196 52,196 16,84"
            fill="var(--color-nu-50)"
          />
          <circle cx="110" cy="116" r="28" fill="var(--color-gold-50)" />
        </svg>
      </div>

      {/* Layer 2: Kubah Biru Langit di kanan atas */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(1, -60)}
        title="Klik untuk memutar kubah"
        className="hero-shape-layer hero-shape-arch cursor-pointer opacity-95 will-change-transform hover:opacity-100"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * 26px + var(--hero-scroll, 0) * 96px), calc(var(--hero-py, 0) * -20px + var(--hero-scroll, 0) * -72px), 0) rotate(calc(var(--hero-px, 0) * 8deg + var(--hero-scroll, 0) * 26deg)) scale(calc(1 + var(--hero-scroll, 0) * 0.08))",
        }}
      >
        <svg
          viewBox="0 0 240 240"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[1]}deg)` }}
        >
          <path
            d="M32 224 V112 A88 88 0 0 1 208 112 V224 Z"
            fill="var(--color-sky-50)"
          />
          <circle cx="120" cy="120" r="24" fill="var(--color-nu-50)" />
        </svg>
      </div>

      {/* Layer 3: Lingkaran Putih cincin Hijau NU di kiri bawah */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(2, 60)}
        title="Klik untuk memutar lingkaran"
        className="hero-shape-layer hero-shape-circle cursor-pointer opacity-85 will-change-transform hover:opacity-100"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * -20px + var(--hero-scroll, 0) * -76px), calc(var(--hero-py, 0) * 24px + var(--hero-scroll, 0) * 52px), 0) scale(calc(1 + var(--hero-scroll, 0) * 0.14))",
        }}
      >
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[2]}deg)` }}
        >
          <circle cx="100" cy="100" r="84" fill="var(--color-white)" />
          <circle
            cx="100"
            cy="100"
            r="52"
            fill="none"
            stroke="var(--color-nu-50)"
            strokeWidth="12"
          />
        </svg>
      </div>

      {/* Layer 4: Bintang Hijau NU di kanan bawah */}
      <div
        aria-hidden="true"
        onClick={() => bumpShape(3, 72)}
        title="Klik untuk memutar bintang"
        className="hero-shape-layer hero-shape-star cursor-pointer opacity-90 will-change-transform hover:opacity-100"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * 28px + var(--hero-scroll, 0) * 90px), calc(var(--hero-py, 0) * 24px + var(--hero-scroll, 0) * 58px), 0) rotate(calc(var(--hero-px, 0) * 18deg + var(--hero-scroll, 0) * 78deg)) scale(calc(1 + var(--hero-scroll, 0) * 0.12))",
        }}
      >
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-95"
          style={{ transform: `rotate(${spins[3]}deg)` }}
        >
          <polygon
            points="100,14 124,72 186,74 136,112 154,174 100,138 46,174 64,112 14,74 76,72"
            fill="var(--color-nu-60)"
          />
          <circle cx="100" cy="102" r="16" fill="var(--color-gold-50)" />
        </svg>
      </div>

      {/* Konten Utama Hero */}
      <div
        className="hero-center-parallax pointer-events-none relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center will-change-transform"
        style={{
          transform:
            "translate3d(0, calc(var(--hero-scroll, 0) * 26px), 0) scale(calc(1 - var(--hero-scroll, 0) * 0.03))",
          opacity: "calc(1 - var(--hero-scroll, 0) * 0.25)",
        }}
      >
        <div
          className="hero-shape-layer pointer-events-auto will-change-transform"
          style={{
            transform:
              "translate3d(calc(var(--hero-px, 0) * 8px), calc(var(--hero-py, 0) * 6px), 0) rotate(calc(var(--hero-px, 0) * 5deg))",
          }}
        >
          <SantriMascot pose="wave" size={82} />
        </div>

        <span className="font-mono-label pointer-events-auto mt-4 inline-flex rounded-full border border-[var(--color-ink-90)]/20 bg-white/65 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-nu-60)] backdrop-blur-sm">
          TENTANG MADRASAH
        </span>

        <h1
          ref={headingRef}
          aria-label="Tumbuh Bersama Nilai Pesantren dan Semangat Belajar"
          className="font-display pointer-events-auto mt-5 cursor-default select-none font-extrabold text-[var(--color-ink-90)]"
          style={{ fontSize: "var(--text-h1)", lineHeight: 1.08 }}
        >
          <span className="sr-only">
            Tumbuh Bersama Nilai Pesantren dan Semangat Belajar
          </span>
          <span
            aria-hidden="true"
            className="inline-flex flex-wrap justify-center gap-x-[0.28em] gap-y-1"
          >
            {HERO_WORDS.map((word) => {
              const chars = Array.from(word);
              return (
                <span
                  key={word}
                  className="inline-block whitespace-nowrap"
                >
                  {chars.map((char) => {
                    const charIdx = runningCharIdx++;
                    const tilt = CHAR_TILTS[charIdx % CHAR_TILTS.length];
                    return (
                      <span
                        key={`${word}-${charIdx}`}
                        ref={(node) => {
                          charRefs.current[charIdx] = node;
                        }}
                        style={
                          {
                            "--prox": "0",
                            "--char-tilt": tilt,
                          } as React.CSSProperties
                        }
                        className="tentang-kinetic-char"
                      >
                        {char}
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </span>
        </h1>

        <p className="pointer-events-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-ink-90)]/90">
          Mengenal sejarah perjalanan, nilai Ahlussunnah wal Jama&apos;ah
          An-Nahdliyah, serta lokasi sekolah MTs. Manbail Futuh di{" "}
          <span className="font-script tentang-lead-script inline-block px-1 text-[1.65rem] leading-none text-[var(--color-nu-60)] underline decoration-[var(--color-nu-50)]/40 decoration-2 underline-offset-4">
            Beji, Jenu, Tuban
          </span>
          .
        </p>
      </div>
    </section>
  );
}
