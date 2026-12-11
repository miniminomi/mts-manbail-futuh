"use client";

import { useState, type FormEvent } from "react";
import { ArrowRightIcon, CheckMarkIcon } from "@/components/Icons";
import type { PpdbWave } from "@/lib/types";

interface FormState {
  namaSiswa: string;
  asalSekolah: string;
  namaWali: string;
  nomorWa: string;
  jalur: "Reguler" | "Sekaligus Pondok Pesantren";
  gelombang: string;
  catatan: string;
}

export function PpdbFormClient({
  whatsappNumber,
  academicYear,
  waves = [],
}: {
  whatsappNumber?: string;
  academicYear: string;
  waves?: PpdbWave[];
}) {
  const defaultWave = waves[0]?.waveName || "";
  const initialState: FormState = {
    namaSiswa: "",
    asalSekolah: "",
    namaWali: "",
    nomorWa: "",
    jalur: "Reguler",
    gelombang: defaultWave,
    catatan: "",
  };

  const [form, setForm] = useState<FormState>(initialState);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const filledRequired = [
    form.namaSiswa.trim(),
    form.asalSekolah.trim(),
    form.namaWali.trim(),
    form.nomorWa.trim(),
  ].filter(Boolean).length;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCopied(false);

    if (
      !form.namaSiswa.trim() ||
      !form.asalSekolah.trim() ||
      !form.namaWali.trim() ||
      !form.nomorWa.trim()
    ) {
      setErrorMsg(
        "Lengkapi Nama Calon Siswa, Asal SD/MI, Nama Wali Murid, dan Nomor WhatsApp sebelum mengirim."
      );
      setSubmittedSummary(null);
      return;
    }

    const cleanWa = form.nomorWa.replace(/[^0-9+]/g, "");
    if (cleanWa.length < 9) {
      setErrorMsg("Masukkan nomor WhatsApp aktif yang valid (minimal 9 digit).");
      setSubmittedSummary(null);
      return;
    }

    setErrorMsg(null);
    const summary = [
      `Pendaftaran Minat PPDB MTs. Manbail Futuh (${academicYear})`,
      form.gelombang ? `Pilihan Gelombang: ${form.gelombang}` : null,
      `Nama Calon Siswa: ${form.namaSiswa.trim()}`,
      `Asal SD/MI: ${form.asalSekolah.trim()}`,
      `Pilihan Jalur: ${form.jalur}`,
      `Nama Orang Tua/Wali: ${form.namaWali.trim()}`,
      `No. WhatsApp: ${form.nomorWa.trim()}`,
      form.catatan.trim() ? `Catatan: ${form.catatan.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    setSubmittedSummary(summary);
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const cleanTargetWa = (whatsappNumber || "").replace(/[^0-9]/g, "");
  const waHref =
    cleanTargetWa.length >= 9 && submittedSummary
      ? `https://wa.me/${cleanTargetWa}?text=${encodeURIComponent(submittedSummary)}`
      : null;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="mono-outlined-badge inline-block rounded-[var(--radius-control)] border border-[var(--color-nu-50)]/40 bg-[var(--color-nu-10)] px-2.5 py-1.5 text-[var(--color-nu-60)]">
            Pendaftaran Daring
          </span>
          <h2 className="font-display mt-2.5 text-2xl font-extrabold text-[var(--color-ink-90)] sm:text-3xl">
            Formulir Minat PPDB {academicYear}
          </h2>
        </div>
        <span
          className={`mono-outlined-badge rounded-full border px-3 py-1.5 font-bold ${
            filledRequired === 4
              ? "border-[var(--color-nu-50)] bg-[var(--color-nu-20)] text-[var(--color-nu-60)]"
              : "border-[var(--color-border-subtle)] bg-[var(--color-surface-alt)] text-[var(--color-ink-60)]"
          }`}
        >
          {filledRequired} / 4 Wajib Terisi
        </span>
      </div>
      <p className="mt-1.5 text-sm text-[var(--color-ink-60)]">
        Isi data awal calon peserta didik di bawah ini untuk dicatat atau
        diteruskan ke panitia pendaftaran.
      </p>

      {errorMsg && (
        <div
          role="alert"
          className="mt-4 rounded-[var(--radius-card)] border border-[var(--color-error-text)] bg-[var(--color-error-bg)] p-4 text-sm font-semibold text-[var(--color-error-text)]"
        >
          Perhatian: {errorMsg}
        </div>
      )}

      {submittedSummary && (
        <div
          role="status"
          className="mt-4 rounded-[var(--radius-card)] border border-[var(--color-nu-50)] bg-[var(--color-success-bg)] p-5 text-[var(--color-success-text)]"
        >
          <div className="flex items-center gap-2 font-display text-lg font-bold">
            <CheckMarkIcon className="h-4 w-4 shrink-0" />
            <span>Data pendaftaran awal siap dikirim</span>
          </div>
          <pre className="mt-3 whitespace-pre-wrap rounded-[var(--radius-control)] bg-white p-3 font-sans text-sm text-[var(--color-ink-90)]">
            {submittedSummary}
          </pre>
          <div className="mt-4 flex flex-wrap gap-3">
            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-nu-50)] px-5 py-2 text-sm font-bold text-white hover:bg-[var(--color-nu-60)]"
              >
                Kirim ke WhatsApp Panitia
              </a>
            ) : (
              <span className="inline-flex min-h-[44px] items-center rounded-[var(--radius-control)] border border-[var(--color-nu-60)]/30 bg-white px-3.5 py-2 text-xs font-semibold text-[var(--color-ink-90)]">
                Nomor WhatsApp panitia belum diisi di CMS (/studio). Salin ringkasan di samping untuk diserahkan ke madrasah.
              </span>
            )}
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--color-border-control)] bg-white px-5 py-2 text-sm font-bold text-[var(--color-ink-90)]"
            >
              {copied ? "Ringkasan tersalin" : "Salin Ringkasan Data"}
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="ppdb-nama-siswa"
            className="mb-1.5 block text-sm font-semibold text-[var(--color-ink-90)]"
          >
            Nama Lengkap Calon Siswa <span aria-hidden="true">*</span>
          </label>
          <input
            id="ppdb-nama-siswa"
            name="namaSiswa"
            type="text"
            required
            value={form.namaSiswa}
            onChange={(e) => setForm({ ...form, namaSiswa: e.target.value })}
            placeholder="Nama lengkap sesuai akta / KK"
            className="min-h-[48px] w-full rounded-[var(--radius-control)] border border-[var(--color-border-control)] bg-white px-3.5 text-base text-[var(--color-ink-90)]"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="ppdb-asal-sekolah"
            className="mb-1.5 block text-sm font-semibold text-[var(--color-ink-90)]"
          >
            Asal SD / MI <span aria-hidden="true">*</span>
          </label>
          <input
            id="ppdb-asal-sekolah"
            name="asalSekolah"
            type="text"
            required
            value={form.asalSekolah}
            onChange={(e) => setForm({ ...form, asalSekolah: e.target.value })}
            placeholder="Nama sekolah asal SD atau MI"
            className="min-h-[48px] w-full rounded-[var(--radius-control)] border border-[var(--color-border-control)] bg-white px-3.5 text-base text-[var(--color-ink-90)] transition-colors focus:border-[var(--color-nu-50)]"
          />
        </div>

        <div className="sm:col-span-2">
          <p className="mb-2 block text-sm font-semibold text-[var(--color-ink-90)]">
            Pilihan Jalur Belajar
          </p>
          <div
            role="radiogroup"
            aria-label="Pilihan Jalur Belajar"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            {(
              [
                {
                  value: "Reguler",
                  title: "Reguler (Pulang Pergi)",
                  desc: "Mengikuti pembelajaran pagi hingga siang di madrasah.",
                },
                {
                  value: "Sekaligus Pondok Pesantren",
                  title: "Sekaligus Pondok Pesantren",
                  desc: "Belajar di MTs disertai pembinaan santri mukim asrama.",
                },
              ] as const
            ).map((opt) => {
              const selected = form.jalur === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setForm({ ...form, jalur: opt.value })}
                  className={`spring-hover rounded-[var(--radius-card)] border p-4 text-left transition-colors ${
                    selected
                      ? "border-[var(--color-nu-50)] bg-[var(--color-nu-10)] ring-2 ring-[var(--color-nu-50)]"
                      : "border-[var(--color-border-subtle)] bg-white hover:border-[var(--color-nu-50)]"
                  }`}
                >
                  <span className="font-display block text-base font-bold text-[var(--color-ink-90)]">
                    {opt.title}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[var(--color-ink-60)]">
                    {opt.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {waves.length > 0 && (
          <div className="sm:col-span-2">
            <p className="mb-2 block text-sm font-semibold text-[var(--color-ink-90)]">
              Pilihan Gelombang Pendaftaran
            </p>
            <div className="flex flex-wrap gap-2">
              {waves.map((wave) => {
                const selected = form.gelombang === wave.waveName;
                return (
                  <button
                    key={wave.waveName}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      setForm({ ...form, gelombang: wave.waveName })
                    }
                    className={`spring-hover inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
                      selected
                        ? "border-[var(--color-ink-90)] bg-[var(--color-ink-90)] text-white"
                        : "border-[var(--color-border-subtle)] bg-white text-[var(--color-ink-90)] hover:border-[var(--color-nu-50)]"
                    }`}
                  >
                    {wave.waveName}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="ppdb-nama-wali"
            className="mb-1.5 block text-sm font-semibold text-[var(--color-ink-90)]"
          >
            Nama Orang Tua / Wali <span aria-hidden="true">*</span>
          </label>
          <input
            id="ppdb-nama-wali"
            name="namaWali"
            type="text"
            required
            value={form.namaWali}
            onChange={(e) => setForm({ ...form, namaWali: e.target.value })}
            placeholder="Nama lengkap orang tua atau wali"
            className="min-h-[48px] w-full rounded-[var(--radius-control)] border border-[var(--color-border-control)] bg-white px-3.5 text-base text-[var(--color-ink-90)]"
          />
        </div>

        <div>
          <label
            htmlFor="ppdb-wa"
            className="mb-1.5 block text-sm font-semibold text-[var(--color-ink-90)]"
          >
            Nomor WhatsApp Aktif <span aria-hidden="true">*</span>
          </label>
          <input
            id="ppdb-wa"
            name="nomorWa"
            type="tel"
            required
            value={form.nomorWa}
            onChange={(e) => setForm({ ...form, nomorWa: e.target.value })}
            placeholder="08xxxxxxxxxx"
            className="min-h-[48px] w-full rounded-[var(--radius-control)] border border-[var(--color-border-control)] bg-white px-3.5 text-base text-[var(--color-ink-90)]"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="ppdb-catatan"
            className="mb-1.5 block text-sm font-semibold text-[var(--color-ink-90)]"
          >
            Catatan Tambahan (Opsional)
          </label>
          <textarea
            id="ppdb-catatan"
            name="catatan"
            rows={3}
            value={form.catatan}
            onChange={(e) => setForm({ ...form, catatan: e.target.value })}
            placeholder="Pertanyaan tentang asrama, berkas, atau jadwal kunjungan..."
            className="w-full rounded-[var(--radius-control)] border border-[var(--color-border-control)] bg-white p-3.5 text-base text-[var(--color-ink-90)]"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="spring-hover group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--color-nu-50)] px-7 py-3 text-base font-bold text-white hover:bg-[var(--color-nu-60)]"
        >
          <span>Siapkan Data Pendaftaran</span>
          <ArrowRightIcon className="h-3.5 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
        <button
          type="button"
          onClick={() => {
            setForm(initialState);
            setErrorMsg(null);
            setSubmittedSummary(null);
          }}
          className="spring-hover inline-flex min-h-[48px] items-center rounded-full border border-[var(--color-border-subtle)] px-5 py-3 text-sm font-semibold text-[var(--color-ink-60)] hover:bg-[var(--color-surface-alt)]"
        >
          Kosongkan Formulir
        </button>
      </div>
    </form>
  );
}
