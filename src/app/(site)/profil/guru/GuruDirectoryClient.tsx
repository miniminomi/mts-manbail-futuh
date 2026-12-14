"use client";

import { useMemo, useState } from "react";
import { EmptyState } from "@/components/DataStates";
import { SearchIcon } from "@/components/Icons";
import { PlaceholderPhoto } from "@/components/PlaceholderPhoto";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { GuruGroup, GuruProfile } from "@/lib/types";

const GROUPS: Array<"Semua" | GuruGroup> = [
  "Semua",
  "Pimpinan",
  "PAI & Aswaja",
  "Sains & Matematika",
  "Bahasa",
  "Umum & Tendik",
];

export function GuruDirectoryClient({ items }: { items: GuruProfile[] }) {
  const [group, setGroup] = useState<"Semua" | GuruGroup>("Semua");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchGroup = group === "Semua" || item.group === group;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q);
      return matchGroup && matchQuery;
    });
  }, [group, items, search]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter rumpun guru"
          className="flex flex-wrap gap-2"
        >
          {GROUPS.map((g) => {
            const selected = group === g;
            return (
              <button
                key={g}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setGroup(g)}
                className={`spring-hover min-h-[44px] rounded-full px-4 py-2 text-sm font-bold ${
                  selected
                    ? "bg-[var(--color-ink-90)] text-white"
                    : "border border-[var(--color-border-subtle)] bg-white text-[var(--color-ink-90)] hover:border-[var(--color-nu-50)] hover:bg-[var(--color-nu-10)]"
                }`}
              >
                {g}
              </button>
            );
          })}
        </div>

        <div className="w-full lg:w-72">
          <label
            htmlFor="guru-search"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-60)]"
          >
            Cari nama guru atau mapel
          </label>
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-60)]" />
            <input
              id="guru-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Contoh: Matematika, Aswaja..."
              className="min-h-[44px] w-full rounded-[var(--radius-control)] border border-[var(--color-border-control)] bg-white pl-10 pr-3 text-sm text-[var(--color-ink-90)]"
            />
          </div>
        </div>
      </div>

      <div className="mt-8">
        {filtered.length === 0 ? (
          <EmptyState
            title="Data guru tidak ditemukan"
            description="Tidak ada pendidik yang cocok dengan filter atau kata pencarian Anda."
            action={
              <button
                type="button"
                onClick={() => {
                  setGroup("Semua");
                  setSearch("");
                }}
                className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-nu-50)] px-5 py-2 text-sm font-bold text-white"
              >
                Tampilkan Semua Guru
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((teacher, idx) => (
              <ScrollReveal
                key={teacher._id}
                delayMs={(idx % 4) * 70}
                immediate={idx < 4}
                className="flex"
              >
                <article className="spring-hover group flex w-full flex-col overflow-hidden rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-white hover:border-[var(--color-nu-50)]">
                  <div className="overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <PlaceholderPhoto
                        src={teacher.photoUrl}
                        alt={`Foto profil ${teacher.name}`}
                        aspect="portrait"
                        tone={teacher.group === "Pimpinan" ? "nu" : "sky"}
                        variant={idx}
                        objectPosition="top"
                        label="Foto Profil (Sementara)"
                      />
                    </div>
                  </div>
                  <div className="p-5">
                    <span className="mono-outlined-badge inline-block rounded-[var(--radius-control)] border border-[var(--color-nu-50)]/40 bg-[var(--color-nu-10)] px-2.5 py-1 text-[var(--color-nu-60)]">
                      {teacher.group}
                    </span>
                    <h2 className="font-display mt-2.5 text-lg font-extrabold text-[var(--color-ink-90)]">
                      {teacher.name}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-[var(--color-nu-60)]">
                      {teacher.role}
                    </p>
                    {teacher.subject && (
                      <p className="mt-1 text-sm text-[var(--color-ink-60)]">
                        {teacher.subject}
                      </p>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
