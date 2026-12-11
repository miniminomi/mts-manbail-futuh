"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SCHOOL_IDENTITY } from "@/lib/data/fallback";
import { ArrowDownIcon, ArrowUpIcon } from "./Icons";
import { SantriMascot } from "./SantriMascot";
import { SchoolLogo } from "./SchoolLogo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Rubrik Mingguan", href: "/rubrik" },
  { label: "Profil Sekolah", href: "/profil/sekolah" },
  { label: "Galeri", href: "/galeri" },
  { label: "Profil Guru", href: "/profil/guru" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Proses Pendidikan", href: "/profil/proses-pendidikan" },
  { label: "Ekskul & Fasilitas", href: "/profil/ekstrakurikuler-fasilitas" },
];

export function Footer() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [manualOverride, setManualOverride] = useState<boolean | null>(null);

  useEffect(() => {
    const updateOnScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const visibleHeight = window.innerHeight - rect.top;
      const shouldExpand = visibleHeight >= 180;
      setExpanded(shouldExpand);
      if (visibleHeight < 40) {
        setManualOverride(null);
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", updateOnScroll, { passive: true });
    window.addEventListener("resize", updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateOnScroll);
      window.removeEventListener("resize", updateOnScroll);
    };
  }, []);

  const isExpanded = manualOverride !== null ? manualOverride : expanded;
  const year = new Date().getFullYear();

  return (
    <footer className="relative">
      {/* Desktop Curtain-Reveal Expanding Footer (>= 1024px, hidden on reduced-motion) */}
      <div
        ref={wrapperRef}
        className="footer-curtain-desktop relative hidden h-[480px] lg:block"
      >
        <div className="fixed inset-x-0 bottom-0 z-[1] h-[480px] overflow-hidden bg-[var(--color-nu-70)]">
          {/* Lightweight Pure-SVG NU Geometric Curtain Backdrop */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <svg
              viewBox="0 0 1440 480"
              preserveAspectRatio="xMidYMid slice"
              className="h-full w-full"
            >
              <circle cx="110" cy="115" r="95" fill="#007A3D" opacity="0.55" />
              <path
                d="M270 210 C270 120 340 56 420 56 C500 56 570 120 570 210 L570 300 L270 300 Z"
                fill="#005A2B"
                opacity="0.72"
              />
              <polygon
                points="720,44 734,76 768,79 742,101 750,135 720,117 690,135 698,101 672,79 706,76"
                fill="#FFDA00"
                opacity="0.92"
              />
              <circle cx="980" cy="120" r="68" fill="#8AD8EC" opacity="0.28" />
              <path
                d="M1130 220 C1130 145 1190 88 1265 88 C1340 88 1400 145 1400 220 L1400 320 L1130 320 Z"
                fill="#007A3D"
                opacity="0.48"
              />
              <circle cx="1325" cy="86" r="24" fill="#FFDA00" opacity="0.88" />
            </svg>
            <div className="absolute left-10 top-10 max-w-2xl">
              <span className="mono-outlined-badge inline-block rounded-[var(--radius-control)] border border-[var(--color-gold-50)]/60 px-2.5 py-1 text-[var(--color-gold-50)]">
                NPSN {SCHOOL_IDENTITY.npsn} * AKREDITASI {SCHOOL_IDENTITY.accreditation}
              </span>
              <p className="font-display mt-3 text-3xl font-extrabold leading-tight text-white">
                {SCHOOL_IDENTITY.name}{" "}
                <span className="font-script text-[2.45rem] leading-none text-[var(--color-gold-50)]">
                  Beji, Jenu, Tuban
                </span>
              </p>
            </div>
            <div className="absolute right-12 top-8 rounded-[var(--radius-panel)] bg-[var(--color-nu-60)]/70 p-4">
              <SantriMascot pose="wave" size={76} />
            </div>
          </div>

          {/* Expanding Frosted-Glass Footer Pill Card */}
          <div className="pointer-events-none absolute inset-x-0 bottom-6 mx-auto max-w-[1320px] px-6">
            <div
              data-expanded={isExpanded ? "true" : "false"}
              onFocusCapture={() => setManualOverride(true)}
              className="footer-curtain-card pointer-events-auto overflow-hidden rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] text-[var(--color-ink-90)] shadow-[var(--elevation-dropdown)]"
            >
              <div className="flex h-full flex-col justify-between px-7 py-4">
                {/* Compact Header Row (always visible at 76px collapsed height) */}
                <div className="grid min-h-[44px] grid-cols-12 items-center gap-6">
                  <div className="col-span-4 flex items-center">
                    <SchoolLogo href="/" />
                  </div>
                  <div className="col-span-5 flex items-center justify-between">
                    <span className="font-mono-label uppercase text-[var(--color-nu-60)]">
                      Navigasi Madrasah
                    </span>
                  </div>
                  <div className="col-span-3 flex items-center justify-between gap-2">
                    <span className="font-mono-label uppercase text-[var(--color-nu-60)]">
                      Layanan & Akses
                    </span>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-label={isExpanded ? "Ringkas footer" : "Buka footer"}
                      title={isExpanded ? "Ringkas footer" : "Buka footer"}
                      onClick={() => setManualOverride((prev) => !(prev ?? expanded))}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border-control)] text-[var(--color-ink-90)] transition-colors hover:bg-[var(--color-nu-10)]"
                    >
                      {isExpanded ? (
                        <ArrowDownIcon className="h-4 w-4" />
                      ) : (
                        <ArrowUpIcon className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Columns (staggered fade-in) */}
                <div className="footer-curtain-links grid grid-cols-12 gap-6 pt-3">
                  <div className="col-span-4 pr-4">
                    <p className="text-sm font-semibold leading-relaxed text-[var(--color-nu-60)]">
                      {SCHOOL_IDENTITY.motto}.
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-60)]">
                      {SCHOOL_IDENTITY.address}
                    </p>
                  </div>

                  <nav aria-label="Navigasi Footer" className="col-span-5">
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                      {NAV_LINKS.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="inline-flex min-h-[34px] items-center font-medium text-[var(--color-ink-90)] hover:text-[var(--color-nu-50)] hover:underline"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  <div className="col-span-3 flex flex-col gap-1.5 text-sm">
                    <Link
                      href="/ppdb"
                      className="spring-hover inline-flex min-h-[40px] w-fit items-center rounded-full bg-[var(--color-nu-50)] px-4 py-1.5 font-bold text-white hover:bg-[var(--color-nu-60)]"
                    >
                      Pendaftaran PPDB
                    </Link>
                    <Link
                      href="/login"
                      className="inline-flex min-h-[32px] items-center font-medium text-[var(--color-ink-90)] hover:text-[var(--color-nu-50)] hover:underline"
                    >
                      Portal SiMadDu (/login)
                    </Link>
                    <Link
                      href="/studio"
                      className="inline-flex min-h-[32px] items-center font-medium text-[var(--color-ink-90)] hover:text-[var(--color-nu-50)] hover:underline"
                    >
                      Studio CMS Guru (/studio)
                    </Link>
                  </div>
                </div>

                {/* Bottom Copyright Bar */}
                <div className="footer-curtain-meta flex items-center justify-between border-t border-[var(--color-border-subtle)] pt-3 text-xs text-[var(--color-ink-60)]">
                  <p className="font-mono-label uppercase">
                    © {year} {SCHOOL_IDENTITY.name}
                  </p>
                  <p>{SCHOOL_IDENTITY.affiliation}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Static Stacked Footer for Mobile/Tablet (< 1024px) & Reduced Motion */}
      <div className="footer-static-fallback footer-dark mt-16 rounded-t-[var(--radius-footer)] bg-[var(--color-nu-70)] text-white lg:hidden">
        <div className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8 sm:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <SchoolLogo inverted href="/" />
              <p className="mt-4 max-w-md text-base font-medium leading-relaxed text-[var(--color-nu-20)]">
                {SCHOOL_IDENTITY.motto}.
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85">
                {SCHOOL_IDENTITY.address}
              </p>
              <p className="font-mono-label mt-3 uppercase text-[var(--color-gold-50)]">
                NPSN {SCHOOL_IDENTITY.npsn} * AKREDITASI {SCHOOL_IDENTITY.accreditation}
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-mono-label uppercase text-[var(--color-gold-50)]">
                Navigasi Madrasah
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-mono-label uppercase text-[var(--color-gold-50)]">
                Layanan & Akses
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <Link
                    href="/ppdb"
                    className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-gold-50)] px-5 py-2 font-bold text-[var(--color-ink-90)] hover:bg-[var(--color-gold-20)]"
                  >
                    Pendaftaran PPDB
                  </Link>
                </li>
                <li>
                  <Link
                    href="/login"
                    className="inline-flex min-h-[44px] items-center text-[var(--color-nu-20)] hover:text-white hover:underline"
                  >
                    Portal SiMadDu (/login)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/studio"
                    className="inline-flex min-h-[44px] items-center text-[var(--color-nu-20)] hover:text-white hover:underline"
                  >
                    Studio CMS Guru (/studio)
                  </Link>
                </li>
                <li className="pt-2 text-xs text-white/80">
                  {SCHOOL_IDENTITY.phonePlaceholder}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/80 sm:flex-row sm:items-center">
            <p className="font-mono-label uppercase">
              © {year} {SCHOOL_IDENTITY.name}. {SCHOOL_IDENTITY.affiliation}.
            </p>
            <p>Desa Beji, Kec. Jenu, Kab. Tuban, Jawa Timur</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
