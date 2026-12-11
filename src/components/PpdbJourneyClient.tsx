"use client";

import Link from "next/link";
import { useState } from "react";
import type { PpdbStep, PpdbWave } from "@/lib/types";
import { ArrowRightIcon, CheckMarkIcon } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

export function PpdbJourneyClient({
  steps,
  requirements,
  waveSchedule,
}: {
  steps: PpdbStep[];
  requirements: string[];
  waveSchedule: PpdbWave[];
}) {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [checkedReqs, setCheckedReqs] = useState<Record<number, boolean>>({});
  const [selectedWaveIdx, setSelectedWaveIdx] = useState<number>(0);

  const toggleReq = (idx: number) => {
    setCheckedReqs((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const completedCount = requirements.filter((_, i) => checkedReqs[i]).length;
  const progressPct =
    requirements.length > 0
      ? Math.round((completedCount / requirements.length) * 100)
      : 0;

  return (
    <section
      id="alur-ppdb"
      className="bg-[var(--color-nu-10)] px-4 py-12 sm:px-8 sm:py-20"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Kiri: Alur Pendaftaran Interaktif */}
        <div className="lg:col-span-7">
          <span className="mono-outlined-badge inline-block rounded-[var(--radius-control)] border border-[var(--color-nu-60)]/35 bg-white px-2.5 py-1.5 text-[var(--color-nu-60)]">
            Tahapan Pendaftaran
          </span>
          <h2
            className="font-display mt-3 font-extrabold text-[var(--color-ink-90)]"
            style={{ fontSize: "var(--text-h2)", lineHeight: 1.08 }}
          >
            Alur Pendaftaran{" "}
            <span className="font-editorial italic text-[var(--color-nu-60)]">
              Siswa Baru
            </span>
          </h2>

          <ol className="mt-6 space-y-4">
            {steps.map((step, idx) => {
              const isSelected = activeStepIdx === idx;
              return (
                <li key={step.number}>
                  <ScrollReveal delayMs={idx * 75}>
                    <button
                      type="button"
                      aria-expanded={isSelected}
                      onClick={() => setActiveStepIdx(idx)}
                      className={`spring-hover flex w-full gap-4 rounded-[var(--radius-panel)] border p-5 text-left transition-colors sm:p-6 ${
                        isSelected
                          ? "border-[var(--color-nu-50)] bg-white ring-2 ring-[var(--color-nu-50)]"
                          : "border-[var(--color-border-subtle)] bg-white/90 hover:border-[var(--color-nu-50)] hover:bg-white"
                      }`}
                    >
                      <span
                        className={`font-mono-label flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-control)] text-base font-bold transition-colors ${
                          isSelected
                            ? "bg-[var(--color-nu-50)] text-white"
                            : "bg-[var(--color-nu-20)] text-[var(--color-nu-60)]"
                        }`}
                      >
                        {step.number}
                      </span>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-lg font-extrabold text-[var(--color-ink-90)] sm:text-xl">
                            {step.title}
                          </h3>
                          <span className="mono-outlined-badge rounded-[var(--radius-control)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-alt)] px-2 py-1 text-[var(--color-ink-60)]">
                            {isSelected ? "Tahap Dipilih" : `Tahap ${step.number}`}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-60)] sm:text-base">
                          {step.description}
                        </p>
                      </div>
                    </button>
                  </ScrollReveal>
                </li>
              );
            })}
          </ol>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="#formulir-ppdb"
              className="spring-hover group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-nu-50)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--color-nu-60)]"
            >
              <span>Lanjut ke Formulir Pendaftaran</span>
              <ArrowRightIcon className="h-3.5 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Kanan: Checklist Berkas Interaktif + Jadwal Gelombang */}
        <div className="space-y-6 lg:col-span-5">
          <ScrollReveal>
            <div className="rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="mono-outlined-badge rounded-[var(--radius-control)] border border-[var(--color-nu-60)]/35 bg-[var(--color-nu-10)] px-2.5 py-1.5 text-[var(--color-nu-60)]">
                  Checklist Persiapan
                </span>
                <span className="font-mono-label font-bold text-[var(--color-nu-60)]">
                  {completedCount} / {requirements.length} Siap
                </span>
              </div>

              <h2 className="font-display mt-3 text-2xl font-extrabold text-[var(--color-ink-90)]">
                Persyaratan Pendaftaran
              </h2>
              <p className="mt-1 text-xs text-[var(--color-ink-60)]">
                Centang berkas yang sudah Anda siapkan agar tidak ada yang tertinggal.
              </p>

              {/* Progress Bar */}
              <div
                aria-label={`Kesiapan berkas ${progressPct}%`}
                className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[var(--color-nu-10)]"
              >
                <div
                  className="h-full rounded-full bg-[var(--color-nu-50)] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <ul className="mt-5 space-y-2.5">
                {requirements.map((req, idx) => {
                  const checked = Boolean(checkedReqs[idx]);
                  return (
                    <li key={req}>
                      <button
                        type="button"
                        aria-pressed={checked}
                        onClick={() => toggleReq(idx)}
                        className={`flex min-h-[44px] w-full items-start gap-3 rounded-[var(--radius-card)] border p-3 text-left text-sm transition-colors sm:text-base ${
                          checked
                            ? "border-[var(--color-nu-50)] bg-[var(--color-nu-10)] text-[var(--color-ink-90)]"
                            : "border-[var(--color-border-subtle)] bg-white text-[var(--color-ink-90)] hover:border-[var(--color-nu-50)]"
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            checked
                              ? "border-[var(--color-nu-50)] bg-[var(--color-nu-50)] text-white"
                              : "border-[var(--color-border-control)] bg-white text-transparent"
                          }`}
                        >
                          <CheckMarkIcon className="h-3.5 w-3.5" />
                        </span>
                        <span className={checked ? "font-semibold" : ""}>
                          {req}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100}>
            <div className="rounded-[var(--radius-panel)] bg-[var(--color-gold-20)] p-6 sm:p-8">
              <span className="mono-outlined-badge inline-block rounded-[var(--radius-control)] border border-[var(--color-ink-90)]/30 bg-white/80 px-2.5 py-1.5 text-[var(--color-ink-90)]">
                Jadwal Gelombang
              </span>
              <h2 className="font-display mt-3 text-2xl font-extrabold text-[var(--color-ink-90)]">
                Kalender Pendaftaran
              </h2>
              <div className="mt-4 space-y-3">
                {waveSchedule.map((wave, idx) => {
                  const active = selectedWaveIdx === idx;
                  return (
                    <button
                      key={wave.waveName}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedWaveIdx(idx)}
                      className={`spring-hover block w-full rounded-[var(--radius-card)] border p-4 text-left transition-colors ${
                        active
                          ? "border-[var(--color-ink-90)] bg-white ring-2 ring-[var(--color-ink-90)]"
                          : "border-transparent bg-white/85 hover:bg-white"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-display font-bold text-[var(--color-ink-90)]">
                          {wave.waveName}
                        </p>
                        {active && (
                          <span className="mono-outlined-badge rounded-[var(--radius-control)] bg-[var(--color-gold-50)] px-2 py-1 font-bold text-[var(--color-ink-90)]">
                            Aktif Ditinjau
                          </span>
                        )}
                      </div>
                      <p className="font-mono-label mt-1.5 text-[var(--color-nu-60)]">
                        {wave.dateRange}
                      </p>
                      <p className="mt-1 text-sm text-[var(--color-ink-60)]">
                        {wave.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
