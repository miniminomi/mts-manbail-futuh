"use client";

import Link from "next/link";
import { type Ref, useEffect, useMemo, useRef, useState } from "react";
import { EmptyState } from "./DataStates";
import { CloseIcon, SearchIcon } from "./Icons";

export interface SearchableEntry {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  href: string;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  entries: SearchableEntry[];
  panelRef?: Ref<HTMLDivElement>;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export function SearchModal({
  open,
  onClose,
  entries,
  panelRef,
  onMouseEnter,
  onMouseLeave,
}: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(
      () => inputRef.current?.focus({ preventScroll: true }),
      20
    );
    return () => {
      window.clearTimeout(id);
    };
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 6);
    return entries.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [entries, query]);

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      id="site-search-panel"
      role="region"
      aria-label="Panel pencarian madrasah"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="search-popover-bounce absolute right-0 top-[calc(100%+12px)] z-50 w-[min(420px,calc(100vw-24px))] rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-4 before:absolute before:inset-x-0 before:-top-4 before:h-4 before:content-[''] sm:p-5"
      style={{ boxShadow: "var(--elevation-dropdown)" }}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono-label uppercase text-[var(--color-nu-60)]">
          Cari Informasi Madrasah
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pencarian"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3">
        <label htmlFor="site-search-input" className="sr-only">
          Kata kunci berita Rubrik, nama guru, atau ekstrakurikuler
        </label>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-60)]" />
          <input
            ref={inputRef}
            id="site-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik judul berita, guru, ekskul..."
            className="min-h-[44px] w-full rounded-[var(--radius-control)] border border-[var(--color-border-control)] bg-[var(--color-white)] pl-10 pr-3 text-sm text-[var(--color-ink-90)]"
          />
        </div>
      </div>

      <div className="mt-4 max-h-[min(52vh,380px)] overflow-y-auto pr-1">
        {results.length === 0 ? (
          <EmptyState
            title="Tidak ada hasil yang cocok"
            description={`Tidak ditemukan data untuk "${query}". Coba kata kunci lain atau hapus pencarian.`}
            action={
              <button
                type="button"
                onClick={() => setQuery("")}
                className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-nu-50)] px-5 py-2 text-sm font-semibold text-white"
              >
                Hapus Kata Kunci
              </button>
            }
          />
        ) : (
          <ul className="space-y-2">
            {results.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="spring-hover flex min-h-[48px] items-center justify-between gap-3 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-alt)] px-3.5 py-2.5 hover:border-[var(--color-nu-50)] hover:bg-[var(--color-nu-10)]"
                >
                  <div className="min-w-0">
                    <span className="font-mono-label inline-block uppercase text-[var(--color-nu-60)]">
                      {item.category}
                    </span>
                    <p className="truncate text-sm font-semibold text-[var(--color-ink-90)]">
                      {item.title}
                    </p>
                    <p className="truncate text-xs text-[var(--color-ink-60)]">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="font-mono-label shrink-0 uppercase text-[var(--color-nu-60)]">
                    Buka
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
