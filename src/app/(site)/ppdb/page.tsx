import type { Metadata } from "next";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PpdbHeroInteractive } from "@/components/PpdbHeroInteractive";
import { PpdbJourneyClient } from "@/components/PpdbJourneyClient";
import { ScrollReveal } from "@/components/ScrollReveal";
import { getPpdbSettings } from "@/lib/data/repository";
import { PpdbFormClient } from "./PpdbFormClient";

export const metadata: Metadata = {
  title: "PPDB - Penerimaan Peserta Didik Baru",
  description:
    "Informasi alur pendaftaran, jadwal gelombang, persyaratan berkas, dan formulir minat PPDB MTs. Manbail Futuh Beji Jenu Tuban.",
};

export default async function PpdbPage() {
  const { data: ppdb } = await getPpdbSettings();

  return (
    <>
      <PpdbHeroInteractive
        isOpen={ppdb.isOpen}
        academicYear={ppdb.academicYear}
      />

      <PpdbJourneyClient
        steps={ppdb.steps}
        requirements={ppdb.requirements}
        waveSchedule={ppdb.waveSchedule}
      />

      {/* Formulir Minat & FAQ PPDB */}
      <section
        id="formulir-ppdb"
        className="bg-white px-4 py-12 sm:px-8 sm:py-20"
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-7">
            <PpdbFormClient
              whatsappNumber={ppdb.whatsappNumber}
              academicYear={ppdb.academicYear}
              waves={ppdb.waveSchedule}
            />
          </ScrollReveal>
          <ScrollReveal delayMs={100} className="lg:col-span-5">
            <span className="mono-outlined-badge inline-block rounded-[var(--radius-control)] border border-[var(--color-nu-50)]/40 bg-[var(--color-nu-10)] px-2.5 py-1.5 text-[var(--color-nu-60)]">
              FAQ PPDB
            </span>
            <h2 className="font-display mt-3 text-2xl font-extrabold text-[var(--color-ink-90)] sm:text-3xl">
              Pertanyaan Seputar{" "}
              <span className="font-editorial italic text-[var(--color-nu-60)]">
                Pendaftaran
              </span>
            </h2>
            <div className="mt-5">
              <FaqAccordion items={ppdb.faq} />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
