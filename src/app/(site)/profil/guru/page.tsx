import type { Metadata } from "next";
import { ProfilHeroInteractive } from "@/components/ProfilHeroInteractive";
import { getGuruList } from "@/lib/data/repository";
import { GuruDirectoryClient } from "./GuruDirectoryClient";

export const metadata: Metadata = {
  title: "Profil Guru & Tendik",
  description:
    "Direktori pimpinan, guru mata pelajaran, dan tenaga kependidikan MTs. Manbail Futuh Beji Jenu Tuban.",
};

export default async function ProfilGuruPage() {
  const { data: teachers } = await getGuruList();

  return (
    <>
      <ProfilHeroInteractive
        tone="sky"
        activeSlug="guru"
        badgeText="02 / PENDIDIK & TENDIK"
        titleAccent="Pendidik"
        titleSuffix="& Tenaga Kependidikan"
        subtitle="Daftar pengajar dan pengelola MTs. Manbail Futuh tahun ajaran 2026/2027."
      />

      <section className="bg-white px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-[1360px]">
          <GuruDirectoryClient items={teachers} />
        </div>
      </section>
    </>
  );
}
