import type { Metadata } from "next";
import { HomeProfilSection } from "@/components/HomeProfilSection";
import { getEkskulFasilitas } from "@/lib/data/repository";

export const metadata: Metadata = {
  title: "Profil Madrasah",
  description:
    "Ringkasan profil MTs. Manbail Futuh: profil sekolah, profil guru, proses pendidikan, serta ekstrakurikuler dan fasilitas.",
};

export default async function ProfilIndexPage() {
  const ekskulRes = await getEkskulFasilitas();
  const ekskulCount = ekskulRes.data.filter(
    (item) => item.kind === "ekstrakurikuler"
  ).length;
  const fasilitasCount = ekskulRes.data.filter(
    (item) => item.kind === "fasilitas"
  ).length;

  return (
    <div className="pt-16 sm:pt-20">
      <HomeProfilSection
        ekskulCount={ekskulCount}
        fasilitasCount={fasilitasCount}
      />
    </div>
  );
}
