"use client";

import { useState } from "react";
import { ArrowRightIcon, CheckMarkIcon, CloseIcon } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

interface AlumniStory {
  id: string;
  year: string;
  authorLabel: string;
  track: string;
  quote: string;
}

const ALUMNI_STORIES: AlumniStory[] = [
  {
    id: "angkatan-2018",
    year: "Angkatan 2018",
    authorLabel: "Alumni Angkatan 2018",
    track: "Contoh: Melanjutkan ke Perguruan Tinggi",
    quote:
      "Kebiasaan mengaji, disiplin pagi, dan bimbingan guru di MTs. Manbail Futuh menjadi bekal berharga saat saya menempuh pendidikan di jenjang yang lebih tinggi.",
  },
  {
    id: "angkatan-2020",
    year: "Angkatan 2020",
    authorLabel: "Alumni Angkatan 2020",
    track: "Contoh: Santri & Pelajar MA/SMK",
    quote:
      "Di sekolah ini saya belajar bahwa prestasi akademik dan akhlak pesantren bisa berjalan beriringan. Suasana kebersamaannya selalu membuat rindu.",
  },
  {
    id: "angkatan-2022",
    year: "Angkatan 2022",
    authorLabel: "Alumni Angkatan 2022",
    track: "Contoh: Aktif di Organisasi Pemuda & Wirausaha",
    quote:
      "Pengalaman ikut ekstrakurikuler dan organisasi siswa melatih saya berani tampil, bekerja sama dalam tim, dan peduli pada lingkungan sekitar.",
  },
];

export function AlumniSection() {
  const [selectedId, setSelectedId] = useState<string>(ALUMNI_STORIES[0].id);
  const [formOpen, setFormOpen] = useState(false);

  const [fullName, setFullName] = useState("");
  const [gradYear, setGradYear] = useState("");
  const [activity, setActivity] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [summaryText, setSummaryText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const activeStory =
    ALUMNI_STORIES.find((story) => story.id === selectedId) ?? ALUMNI_STORIES[0];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedYear = gradYear.trim();

    if (!trimmedName || !trimmedYear) {
      setErrorMsg("Mohon isi Nama Lengkap dan Tahun Lulus terlebih dahulu.");
      return;
    }

    setErrorMsg("");
    const lines = [
      "Pendataan Alumni MTs. Manbail Futuh",
      `Nama: ${trimmedName}`,
      `Tahun Lulus: ${trimmedYear}`,
      activity.trim() ? `Aktivitas / Profesi: ${activity.trim()}` : null,
      whatsapp.trim() ? `No. WhatsApp: ${whatsapp.trim()}` : null,
      message.trim() ? `Pesan / Kesan: ${message.trim()}` : null,
    ].filter(Boolean);

    setSummaryText(lines.join("\n"));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!summaryText) return;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="alumni"
      className="surface-dark relative scroll-mt-24 overflow-hidden bg-[var(--color-nu-70)] px-4 py-16 text-white sm:px-8 sm:py-24"
    >
      {/* Aksen geometri lembut di latar belakang */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 opacity-15 sm:h-80 sm:w-80"
      >
        <svg viewBox="0 0 240 240" className="h-full w-full">
          <path
            d="M28 220V112A92 92 0 0 1 212 112V220Z"
            fill="var(--color-sky-50)"
          />
          <circle cx="120" cy="116" r="28" fill="var(--color-nu-70)" />
        </svg>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-14 h-52 w-52 opacity-15 sm:h-64 sm:w-64"
      >
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <polygon
            points="100,14 123,72 186,74 136,112 154,174 100,138 46,174 64,112 14,74 77,72"
            fill="var(--color-gold-50)"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px]">
        {/* Header & Sambutan Ikatan Alumni */}
        <ScrollReveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="mono-outlined-badge inline-flex rounded-[var(--radius-control)] border border-[var(--color-gold-50)]/50 bg-black/20 px-3 py-1.5 text-[var(--color-gold-50)]">
                IKATAN ALUMNI * JEJAK LULUSAN
              </span>
              <h2
                className="font-display mt-4 font-extrabold text-white"
                style={{ fontSize: "var(--text-h2)", lineHeight: 1.06 }}
              >
                Tetap Terhubung Bersama{" "}
                <span className="font-editorial font-normal italic text-[var(--color-gold-50)]">
                  Keluarga Alumni
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-nu-10)] sm:text-lg">
                Selamat datang kembali di rumah bersama lulusan MTs. Manbail
                Futuh Beji, Jenu, Tuban. Ruang ini hadir untuk menjaga
                silaturahmi lintas angkatan, berbagi cerita perjalanan setelah
                lulus, dan memudahkan pendataan alumni.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                aria-expanded={formOpen}
                onClick={() => {
                  setFormOpen((v) => !v);
                  setErrorMsg("");
                }}
                className="spring-hover inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--color-gold-50)] px-6 py-3 text-sm font-bold text-[var(--color-ink-90)]"
              >
                <span>
                  {formOpen ? "Tutup Form Pendataan" : "Isi Pendataan Alumni"}
                </span>
                {formOpen ? (
                  <CloseIcon className="h-3.5 w-3.5" />
                ) : (
                  <ArrowRightIcon className="h-4 w-4" />
                )}
              </button>
              <a
                href="#kontak"
                className="spring-hover inline-flex min-h-[48px] items-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                Info Grup & Kontak Sekolah
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* Bento Testimoni Interaktif */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ScrollReveal delayMs={60} className="lg:col-span-7">
            <article
              key={activeStory.id}
              className="lightbox-enter flex h-full flex-col justify-between rounded-[var(--radius-panel)] border border-white/20 bg-white/10 p-7 backdrop-blur-sm sm:p-10"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-label rounded-full bg-[var(--color-sky-50)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--color-ink-90)]">
                    {activeStory.year}
                  </span>
                  <span className="font-mono-label rounded-full border border-white/25 px-3 py-1 text-[11px] uppercase tracking-[0.06em] text-[var(--color-gold-50)]">
                    TESTIMONI CONTOH
                  </span>
                </div>

                <blockquote className="font-editorial mt-6 text-2xl italic leading-snug text-white sm:text-4xl">
                  &ldquo;{activeStory.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-8 border-t border-white/15 pt-5">
                <p className="font-display text-lg font-extrabold text-white">
                  {activeStory.authorLabel}
                </p>
                <p className="mt-1 text-sm text-[var(--color-nu-20)]">
                  {activeStory.track} (dapat diperbarui dengan testimoni resmi
                  alumni)
                </p>
              </div>
            </article>
          </ScrollReveal>

          <ScrollReveal delayMs={120} className="lg:col-span-5">
            <div
              role="tablist"
              aria-label="Pilih angkatan testimoni alumni"
              className="flex h-full flex-col justify-between gap-3"
            >
              {ALUMNI_STORIES.map((story) => {
                const isActive = story.id === selectedId;
                return (
                  <button
                    key={story.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(story.id)}
                    className={`spring-hover flex min-h-[44px] flex-1 flex-col justify-center rounded-[var(--radius-panel)] border p-5 text-left transition-colors ${
                      isActive
                        ? "border-[var(--color-gold-50)] bg-[var(--color-gold-50)] text-[var(--color-ink-90)]"
                        : "border-white/15 bg-white/5 text-white hover:border-[var(--color-sky-50)]/60 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono-label text-[11px] font-bold uppercase tracking-[0.08em] ${
                          isActive
                            ? "text-[var(--color-nu-70)]"
                            : "text-[var(--color-gold-50)]"
                        }`}
                      >
                        {story.year}
                      </span>
                      <ArrowRightIcon
                        className={`h-4 w-4 transition-transform ${
                          isActive
                            ? "translate-x-0.5 text-[var(--color-ink-90)]"
                            : "text-white/60"
                        }`}
                      />
                    </div>
                    <p className="font-display mt-1.5 text-lg font-extrabold">
                      {story.authorLabel}
                    </p>
                    <p
                      className={`mt-1 text-xs ${
                        isActive
                          ? "text-[var(--color-ink-90)]/80"
                          : "text-white/75"
                      }`}
                    >
                      {story.track}
                    </p>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Bar Info Grup Alumni & Form Pendataan Interaktif */}
        <ScrollReveal delayMs={160}>
          <div className="mt-8 rounded-[var(--radius-panel)] border border-white/20 bg-black/20 p-6 sm:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="font-display text-xl font-extrabold text-white">
                  Grup Silaturahmi & Buku Alumni
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--color-nu-10)]">
                  Tautan grup WhatsApp atau Google Form pendataan resmi dapat
                  dihubungkan oleh admin madrasah. Sementara ini, isi data
                  singkat Anda untuk membuat ringkasan siap kirim ke sekolah.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFormOpen((v) => !v)}
                className="spring-hover inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full border border-[var(--color-gold-50)]/60 bg-transparent px-5 py-2 text-sm font-bold text-[var(--color-gold-50)] hover:bg-[var(--color-gold-50)] hover:text-[var(--color-ink-90)]"
              >
                {formOpen ? "Sembunyikan Form" : "Buka Form Ringkas"}
              </button>
            </div>

            {formOpen && (
              <div className="lightbox-enter mt-6 border-t border-white/15 pt-6">
                {summaryText ? (
                  <div className="rounded-[var(--radius-card)] border border-[var(--color-gold-50)]/50 bg-white/10 p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-[var(--color-gold-50)]">
                      <CheckMarkIcon className="h-5 w-5" />
                      <h4 className="font-display text-lg font-extrabold text-white">
                        Ringkasan Data Alumni Siap Dikirim
                      </h4>
                    </div>
                    <p className="mt-2 text-sm text-[var(--color-nu-10)]">
                      Salin ringkasan di bawah ini untuk dikirimkan kepada
                      panitia atau admin ikatan alumni MTs. Manbail Futuh.
                    </p>
                    <pre className="mt-4 overflow-x-auto rounded-[var(--radius-control)] bg-black/35 p-4 font-mono text-xs leading-relaxed text-white">
                      {summaryText}
                    </pre>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="spring-hover inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-gold-50)] px-5 py-2 text-sm font-bold text-[var(--color-ink-90)]"
                      >
                        {copied ? "Ringkasan Tersalin" : "Salin Ringkasan Data"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSummaryText(null)}
                        className="inline-flex min-h-[44px] items-center rounded-full border border-white/30 px-5 py-2 text-sm font-semibold text-white hover:bg-white/10"
                      >
                        Ubah Data
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                    noValidate
                  >
                    <div>
                      <label
                        htmlFor="alumni-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-nu-20)]"
                      >
                        Nama Lengkap *
                      </label>
                      <input
                        id="alumni-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Masukkan nama lengkap Anda"
                        className="min-h-[44px] w-full rounded-[var(--radius-control)] border border-white/25 bg-white px-3.5 text-sm text-[var(--color-ink-90)] placeholder:text-[var(--color-ink-60)]/70"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="alumni-year"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-nu-20)]"
                      >
                        Tahun Lulus / Angkatan *
                      </label>
                      <input
                        id="alumni-year"
                        type="text"
                        inputMode="numeric"
                        value={gradYear}
                        onChange={(e) => setGradYear(e.target.value)}
                        placeholder="Contoh: 2020"
                        className="min-h-[44px] w-full rounded-[var(--radius-control)] border border-white/25 bg-white px-3.5 text-sm text-[var(--color-ink-90)] placeholder:text-[var(--color-ink-60)]/70"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="alumni-activity"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-nu-20)]"
                      >
                        Aktivitas / Profesi Saat Ini
                      </label>
                      <input
                        id="alumni-activity"
                        type="text"
                        value={activity}
                        onChange={(e) => setActivity(e.target.value)}
                        placeholder="Contoh: Pelajar / Mahasiswa / Wirausaha"
                        className="min-h-[44px] w-full rounded-[var(--radius-control)] border border-white/25 bg-white px-3.5 text-sm text-[var(--color-ink-90)] placeholder:text-[var(--color-ink-60)]/70"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="alumni-wa"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-nu-20)]"
                      >
                        Nomor WhatsApp (Opsional)
                      </label>
                      <input
                        id="alumni-wa"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="Contoh: 08xxxxxxxxxx"
                        className="min-h-[44px] w-full rounded-[var(--radius-control)] border border-white/25 bg-white px-3.5 text-sm text-[var(--color-ink-90)] placeholder:text-[var(--color-ink-60)]/70"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="alumni-message"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--color-nu-20)]"
                      >
                        Pesan / Kesan Singkat (Opsional)
                      </label>
                      <textarea
                        id="alumni-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Bagikan kenangan atau pesan untuk adik kelas dan dewan guru"
                        className="w-full rounded-[var(--radius-control)] border border-white/25 bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink-90)] placeholder:text-[var(--color-ink-60)]/70"
                      />
                    </div>

                    {errorMsg ? (
                      <p
                        role="alert"
                        className="text-sm font-semibold text-[var(--color-gold-50)] sm:col-span-2"
                      >
                        {errorMsg}
                      </p>
                    ) : null}

                    <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                      <button
                        type="submit"
                        className="spring-hover inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-gold-50)] px-6 py-2.5 text-sm font-bold text-[var(--color-ink-90)]"
                      >
                        Buat Ringkasan Data
                        <ArrowRightIcon className="h-4 w-4" />
                      </button>
                      <span className="text-xs text-white/75">
                        Formulir tidak mengirim data otomatis ke server.
                      </span>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
