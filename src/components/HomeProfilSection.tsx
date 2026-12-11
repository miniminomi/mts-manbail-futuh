"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "./Icons";

interface PillarDef {
  id: string;
  href: string;
  tag: string;
  title: string;
  desc: string;
  meta: string;
  bg: string;
  span: string;
}

function PillarMotif({ id }: { id: string }) {
  if (id === "01") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute -bottom-3 -right-3 h-28 w-28 opacity-20 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:rotate-6 group-hover:opacity-40"
      >
        <path
          d="M15 115V55C15 28 36 10 60 10C84 10 105 28 105 55V115H15Z"
          fill="#007A3D"
        />
        <circle cx="60" cy="52" r="14" fill="#FFDA00" />
      </svg>
    );
  }
  if (id === "02") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute -bottom-3 -right-3 h-28 w-28 opacity-25 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-6 group-hover:opacity-45"
      >
        <circle cx="44" cy="48" r="20" fill="#007A3D" />
        <path
          d="M14 110C14 87 28 74 44 74C60 74 74 87 74 110"
          fill="#005A2B"
        />
        <circle cx="88" cy="40" r="14" fill="#FFDA00" />
      </svg>
    );
  }
  if (id === "03") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute -bottom-3 -right-3 h-28 w-28 opacity-20 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:rotate-6 group-hover:opacity-40"
      >
        <polygon
          points="60,12 72,38 100,34 82,58 102,82 72,82 60,108 48,82 18,82 38,58 20,34 48,38"
          fill="#007A3D"
        />
        <circle cx="60" cy="60" r="16" fill="#FFFFFF" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      className="pointer-events-none absolute -bottom-3 -right-3 h-28 w-28 opacity-20 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-6 group-hover:opacity-40"
    >
      <circle cx="46" cy="72" r="30" fill="#007A3D" />
      <polygon points="62,22 108,34 92,76" fill="#FFDA00" />
      <circle cx="94" cy="86" r="14" fill="#8AD8EC" />
    </svg>
  );
}

export function HomeProfilSection({
  ekskulCount,
  fasilitasCount,
}: {
  ekskulCount: number;
  fasilitasCount: number;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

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

  const pillars: PillarDef[] = [
    {
      id: "01",
      href: "/profil/sekolah",
      tag: "01 / IDENTITAS",
      title: "Profil Sekolah",
      desc: "Mengenal sejarah, NPSN 20582677, Akreditasi A, visi misi, dan sambutan Kepala MTs. Manbail Futuh.",
      meta: "NPSN 20582677 • Akreditasi A",
      bg: "var(--color-nu-20)",
      span: "lg:col-span-7",
    },
    {
      id: "02",
      href: "/profil/guru",
      tag: "02 / PENDIDIK",
      title: "Profil Guru & Tendik",
      desc: "Direktori pimpinan madrasah, guru rumpun PAI & Aswaja, sains, bahasa, serta tenaga kependidikan.",
      meta: "Direktori Pendidik",
      bg: "var(--color-sky-10)",
      span: "lg:col-span-5",
    },
    {
      id: "03",
      href: "/profil/proses-pendidikan",
      tag: "03 / KURIKULUM",
      title: "Proses Pendidikan",
      desc: "Perpaduan kurikulum Kementerian Agama dengan pembiasaan ibadah dan nilai Ahlussunnah wal Jama'ah.",
      meta: "Kemenag RI + Aswaja NU",
      bg: "var(--color-gold-20)",
      span: "lg:col-span-5",
    },
    {
      id: "04",
      href: "/profil/ekstrakurikuler-fasilitas",
      tag: "04 / KEGIATAN & SARANA",
      title: "Ekstrakurikuler & Fasilitas",
      desc: "Pengembangan bakat olahraga, seni Islami, akademik, serta sarana ruang belajar, masjid, dan laboratorium.",
      meta: `${ekskulCount} Ekstrakurikuler • ${fasilitasCount} Fasilitas`,
      bg: "var(--color-nu-10)",
      span: "lg:col-span-7",
    },
  ];

  const activeHighlight = hoveredId;

  return (
    <section
      ref={sectionRef}
      id="profil-madrasah"
      className="bg-[var(--color-white)] px-4 py-12 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="max-w-2xl">
          <span className="font-mono-label inline-block uppercase text-[var(--color-nu-50)]">
            KENALI LEBIH DEKAT
          </span>
          <h2
            className="font-display mt-2 font-extrabold text-[var(--color-ink-90)]"
            style={{ fontSize: "var(--text-h2)", lineHeight: 1.08 }}
          >
            Profil{" "}
            <span className="font-editorial italic text-[var(--color-nu-60)]">
              MTs. Manbail Futuh
            </span>
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {pillars.map((pillar, idx) => {
            const isDimmed =
              activeHighlight !== null && activeHighlight !== pillar.id;
            const isHighlighted = activeHighlight === pillar.id;

            return (
              <Link
                key={pillar.href}
                href={pillar.href}
                data-visible={visible ? "true" : "false"}
                data-highlighted={isHighlighted ? "true" : "false"}
                onMouseEnter={() => setHoveredId(pillar.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(pillar.id)}
                onBlur={() => setHoveredId(null)}
                className={`pillar-reveal-card group relative flex min-h-[236px] flex-col justify-between overflow-hidden rounded-[var(--radius-panel)] border p-6 sm:p-8 ${pillar.span} ${
                  isHighlighted
                    ? "border-[var(--color-ink-90)] ring-2 ring-[var(--color-ink-90)]"
                    : "border-transparent hover:border-[var(--color-nu-50)]"
                } ${isDimmed ? "opacity-65" : ""}`}
                style={{
                  backgroundColor: pillar.bg,
                  animationDelay: visible ? `${idx * 90}ms` : "0ms",
                }}
              >
                <PillarMotif id={pillar.id} />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="mono-outlined-badge rounded-[var(--radius-control)] border border-[var(--color-ink-90)]/25 bg-white/75 px-2.5 py-1.5 text-[var(--color-ink-90)]">
                      {pillar.tag}
                    </span>
                    <span className="font-mono-label text-[var(--color-ink-90)]/75">
                      {pillar.meta}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-extrabold text-[var(--color-ink-90)] sm:text-3xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-base leading-relaxed text-[var(--color-ink-90)]/85">
                    {pillar.desc}
                  </p>
                </div>

                <div className="relative z-10 mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[var(--color-ink-90)]/20 bg-white/85 px-4 py-2 text-sm font-bold text-[var(--color-ink-90)] transition-colors duration-200 group-hover:border-[var(--color-ink-90)] group-hover:bg-[var(--color-ink-90)] group-hover:text-white">
                  <span>Buka halaman</span>
                  <ArrowRightIcon className="h-3.5 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
