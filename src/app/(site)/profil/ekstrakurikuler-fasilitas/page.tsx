import type { Metadata } from "next";
import { ProfilHeroInteractive } from "@/components/ProfilHeroInteractive";
import { getEkskulFasilitas } from "@/lib/data/repository";
import { EkskulFasilitasClient } from "./EkskulFasilitasClient";

export const metadata: Metadata = {
  title: "Ekstrakurikuler & Fasilitas",
  description:
    "Kegiatan ekstrakurikuler pengembangan bakat siswa dan fasilitas belajar MTs. Manbail Futuh Beji Jenu Tuban.",
};

export default async function EkstrakurikulerFasilitasPage() {
  const { data: items } = await getEkskulFasilitas();

  return (
    <>
      <ProfilHeroInteractive
        tone="sage"
        activeSlug="ekstrakurikuler-fasilitas"
        badgeText="04 / KEGIATAN & SARANA"
        titlePrefix="Ruang Tumbuh"
        titleAccent="Bakat"
        titleSuffix="& Sarana Belajar"
        subtitle="Selain pelajaran kelas, siswa didorong menyalurkan bakat seni, kepanduan, olahraga, dan kepekaan lingkungan dengan dukungan sarana madrasah."
      />

      <section className="bg-white px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-[1360px]">
          <EkskulFasilitasClient items={items} />
        </div>
      </section>
    </>
  );
}
