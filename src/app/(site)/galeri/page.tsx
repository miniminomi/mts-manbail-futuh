import type { Metadata } from "next";
import { GaleriHeroInteractive } from "@/components/GaleriHeroInteractive";
import { getEkskulFasilitas, getGaleriItems } from "@/lib/data/repository";
import type { GaleriItem } from "@/lib/types";
import { GaleriClient } from "./GaleriClient";

export const metadata: Metadata = {
  title: "Galeri Kegiatan",
  description:
    "Dokumentasi foto kegiatan madrasah, prestasi siswa, ekstrakurikuler, dan fasilitas MTs. Manbail Futuh.",
};

const ASPECT_RHYTHM: Array<"landscape" | "portrait" | "square"> = [
  "landscape",
  "portrait",
  "square",
  "landscape",
];

export default async function GaleriPage() {
  const [galeriRes, ekskulRes] = await Promise.all([
    getGaleriItems(),
    getEkskulFasilitas(),
  ]);

  let items: GaleriItem[] = galeriRes.data;

  // Saat dokumen galeri di Sanity masih kosong, tampilkan foto asli kegiatan dari data ekstrakurikuler
  if (!galeriRes.fromCms) {
    const realEkskulPhotos: GaleriItem[] = ekskulRes.data
      .filter((ekskul) => Boolean(ekskul.imageUrl))
      .map((ekskul, idx) => ({
        _id: `ekskul-galeri-${ekskul._id}`,
        title: `Dokumentasi ${ekskul.name}`,
        category: ekskul.kind === "fasilitas" ? "Fasilitas" : "Ekstrakurikuler",
        eventDate: "2026-08-18",
        imageUrl: ekskul.imageUrl,
        imageAlt: `Kegiatan ${ekskul.name} MTs. Manbail Futuh`,
        caption: ekskul.description,
        aspect: ASPECT_RHYTHM[idx % ASPECT_RHYTHM.length],
        isPlaceholder: false,
      }));

    if (realEkskulPhotos.length > 0) {
      const nonEkskulFallbacks = galeriRes.data.filter(
        (item) => item.category !== "Ekstrakurikuler"
      );
      items = [...realEkskulPhotos, ...nonEkskulFallbacks];
    }
  }

  const realPhotoCount = items.filter((item) => Boolean(item.imageUrl)).length;

  return (
    <>
      <GaleriHeroInteractive
        totalCount={items.length}
        realPhotoCount={realPhotoCount}
      />

      {/* Dark Gallery Surface */}
      <section
        id="pameran-foto"
        className="surface-dark bg-[var(--color-ink-90)] px-4 py-12 text-white sm:px-8 sm:py-16"
      >
        <div className="mx-auto max-w-[1360px]">
          <GaleriClient items={items} />
        </div>
      </section>
    </>
  );
}
