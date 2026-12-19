"use client";

import Link from "next/link";
import { useState } from "react";

const TABS = [
  {
    id: "calon-siswa",
    label: "Calon Siswa & PPDB",
    heading: "Alur pendaftaran jelas dan ramah bagi lulusan SD/MI",
    body: "Lihat syarat berkas, jadwal gelombang pendaftaran, serta isi formulir minat PPDB secara daring sebelum menyerahkan berkas ke madrasah.",
    ctaLabel: "Buka Halaman PPDB",
    ctaHref: "/ppdb",
    secondaryLabel: "Lihat Ekstrakurikuler",
    secondaryHref: "/profil/ekstrakurikuler-fasilitas",
    bg: "var(--color-nu-20)",
  },
  {
    id: "wali-murid",
    label: "Wali Murid",
    heading: "Pantau kabar madrasah dan pembiasaan harian siswa",
    body: "Berita mingguan di Rubrik menyajikan laporan kegiatan, prestasi siswa, dan pengumuman resmi madrasah yang mudah dibagikan ke WhatsApp keluarga.",
    ctaLabel: "Baca Rubrik Mingguan",
    ctaHref: "/rubrik",
    secondaryLabel: "Kenali Proses Pendidikan",
    secondaryHref: "/profil/proses-pendidikan",
    bg: "var(--color-sky-10)",
  },
  {
    id: "guru-cms",
    label: "Guru & Redaksi",
    heading: "Kelola berita mingguan, galeri, dan profil guru madrasah",
    body: "Admin dan guru dapat menerbitkan berita Rubrik mingguan, memperbarui foto galeri, data ekstrakurikuler, serta jadwal PPDB langsung melalui Studio CMS.",
    ctaLabel: "Buka Studio CMS",
    ctaHref: "/studio",
    secondaryLabel: "Lihat Profil Guru",
    secondaryHref: "/profil/guru",
    bg: "var(--color-gold-20)",
  },
] as const;

export function HomeQuickTabs() {
  const [activeId, setActiveId] = useState<(typeof TABS)[number]["id"]>(
    TABS[0].id
  );
  const current = TABS.find((t) => t.id === activeId) || TABS[0];

  return (
    <div className="rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-4 sm:p-8">
      <div
        role="tablist"
        aria-label="Pilih kebutuhan pengunjung"
        className="flex flex-wrap gap-2"
      >
        {TABS.map((tab) => {
          const selected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActiveId(tab.id)}
              className={`min-h-[44px] rounded-[var(--radius-control)] px-5 py-2.5 text-sm font-bold transition-colors ${
                selected
                  ? "bg-[var(--color-ink-90)] text-white"
                  : "border border-[var(--color-border-subtle)] bg-[var(--color-surface-alt)] text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${current.id}`}
        aria-labelledby={`tab-${current.id}`}
        className="mt-6 rounded-[var(--radius-panel)] p-6 sm:p-10 transition-colors duration-200"
        style={{ backgroundColor: current.bg }}
      >
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono-label inline-block uppercase text-[var(--color-ink-90)]">
              {current.label}
            </span>
            <h3 className="font-display mt-2 text-2xl font-extrabold leading-tight text-[var(--color-ink-90)] sm:text-3xl">
              {current.heading}
            </h3>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-ink-90)]/85">
              {current.body}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href={current.ctaHref}
              className="spring-hover inline-flex min-h-[48px] items-center rounded-full bg-[var(--color-nu-50)] px-6 py-3 text-sm font-bold text-white hover:bg-[var(--color-nu-60)]"
            >
              {current.ctaLabel}
            </Link>
            <Link
              href={current.secondaryHref}
              className="inline-flex min-h-[48px] items-center rounded-full border border-[var(--color-ink-90)] bg-white px-5 py-3 text-sm font-bold text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
            >
              {current.secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
