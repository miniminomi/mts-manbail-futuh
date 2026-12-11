import type { Metadata } from "next";
import { RubrikHeroInteractive } from "@/components/RubrikHeroInteractive";
import { getRubrikArticles } from "@/lib/data/repository";
import { RubrikClient } from "./RubrikClient";

export const metadata: Metadata = {
  title: "Rubrik Mingguan",
  description:
    "Berita mingguan resmi MTs. Manbail Futuh: laporan kegiatan, prestasi siswa, karya tulis, pengumuman, dan amaliyah Ke-NU-an.",
};

export default async function RubrikPage() {
  const { data: articles, fromCms } = await getRubrikArticles();

  return (
    <>
      <RubrikHeroInteractive fromCms={fromCms} totalCount={articles.length} />

      <section className="bg-[var(--color-surface-alt)] px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-[1360px]">
          <RubrikClient articles={articles} />
        </div>
      </section>
    </>
  );
}
