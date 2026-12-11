import type { Metadata } from "next";
import Link from "next/link";
import { isSanityConfigured } from "@/sanity/env";
import { StudioView } from "./StudioView";

export const metadata: Metadata = {
  title: "Studio CMS | MTs. Manbail Futuh",
  description: "Dashboard admin dan guru untuk mengelola Rubrik mingguan, Galeri, Guru, dan PPDB.",
};

export default function StudioPage() {
  if (isSanityConfigured) {
    return <StudioView />;
  }

  return (
    <main className="min-h-screen bg-[var(--color-nu-10)] px-4 py-14 sm:px-8">
      <div className="mx-auto max-w-2xl rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-white p-7 sm:p-10">
        <span className="font-mono-label inline-block rounded-[var(--radius-control)] bg-[var(--color-gold-50)] px-3 py-1 uppercase text-[var(--color-ink-90)]">
          SANITY STUDIO BELUM TERHUBUNG
        </span>
        <h1 className="font-display mt-4 text-3xl font-extrabold text-[var(--color-ink-90)]">
          Hubungkan Project ID Sanity Anda
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-60)]">
          Dashboard guru di rute /studio sudah siap, tetapi belum ada Project ID
          Sanity yang diisi di environment project ini. Ikuti 3 langkah berikut:
        </p>

        <ol className="mt-6 space-y-4 text-sm sm:text-base">
          <li className="rounded-[var(--radius-card)] bg-[var(--color-surface-alt)] p-4">
            <strong className="text-[var(--color-ink-90)]">
              1. Buat proyek gratis di sanity.io/manage
            </strong>
            <p className="mt-1 text-[var(--color-ink-60)]">
              Salin Project ID dan pastikan dataset bernama production.
            </p>
          </li>
          <li className="rounded-[var(--radius-card)] bg-[var(--color-surface-alt)] p-4">
            <strong className="text-[var(--color-ink-90)]">
              2. Isi file .env.local di folder proyek
            </strong>
            <pre className="mt-2 overflow-x-auto rounded-[var(--radius-control)] bg-[var(--color-ink-90)] p-3 font-mono text-xs text-[var(--color-nu-20)]">
              {`NEXT_PUBLIC_SANITY_PROJECT_ID=project_id_anda\nNEXT_PUBLIC_SANITY_DATASET=production\nNEXT_PUBLIC_SANITY_API_VERSION=2026-01-01`}
            </pre>
          </li>
          <li className="rounded-[var(--radius-card)] bg-[var(--color-surface-alt)] p-4">
            <strong className="text-[var(--color-ink-90)]">
              3. Tambahkan CORS Origin & restart server
            </strong>
            <p className="mt-1 text-[var(--color-ink-60)]">
              Di sanity.io/manage menu API &gt; CORS Origins, tambahkan alamat
              website Anda lalu restart npm run dev.
            </p>
          </li>
        </ol>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center rounded-full bg-[var(--color-nu-50)] px-6 py-3 text-sm font-bold text-white hover:bg-[var(--color-nu-60)]"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </main>
  );
}
