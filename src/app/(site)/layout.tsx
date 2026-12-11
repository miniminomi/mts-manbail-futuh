import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import type { SearchableEntry } from "@/components/SearchModal";
import {
  getEkskulFasilitas,
  getGuruList,
  getPpdbSettings,
  getRubrikArticles,
} from "@/lib/data/repository";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [ppdbRes, rubrikRes, guruRes, ekskulRes] = await Promise.all([
    getPpdbSettings(),
    getRubrikArticles(),
    getGuruList(),
    getEkskulFasilitas(),
  ]);

  const searchEntries: SearchableEntry[] = [
    ...rubrikRes.data.map((item) => ({
      id: `rubrik-${item._id}`,
      title: item.title,
      subtitle: item.excerpt,
      category: `Rubrik / ${item.category}`,
      href: `/rubrik/${item.slug}`,
    })),
    ...guruRes.data.map((item) => ({
      id: `guru-${item._id}`,
      title: item.name,
      subtitle: `${item.role}${item.subject ? ` (${item.subject})` : ""}`,
      category: `Guru / ${item.group}`,
      href: "/profil/guru",
    })),
    ...ekskulRes.data.map((item) => ({
      id: `ekskul-${item._id}`,
      title: item.name,
      subtitle: item.description,
      category:
        item.kind === "ekstrakurikuler" ? "Ekstrakurikuler" : "Fasilitas",
      href:
        item.kind === "ekstrakurikuler"
          ? "/profil/ekstrakurikuler-fasilitas#ekstrakurikuler"
          : "/profil/ekstrakurikuler-fasilitas#fasilitas",
    })),
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>
      <AnnouncementBar text={ppdbRes.data.tickerText} />
      <Navbar searchEntries={searchEntries} />
      <main id="main-content" className="relative z-10 flex-1 bg-white">
        {children}
      </main>
      <Footer />
    </div>
  );
}
