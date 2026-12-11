"use client";

import { useState } from "react";

export function ShareButtons({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);

  const getUrl = () => {
    if (typeof window !== "undefined") {
      return `${window.location.origin}/rubrik/${slug}`;
    }
    return `/rubrik/${slug}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleWhatsApp = () => {
    const url = getUrl();
    const message = encodeURIComponent(
      `${title} - Rubrik MTs. Manbail Futuh: ${url}`
    );
    window.open(`https://wa.me/?text=${message}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleWhatsApp}
        className="spring-hover inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-nu-50)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--color-nu-60)]"
      >
        Bagikan ke WhatsApp
      </button>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--color-border-control)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
      >
        {copied ? "Tautan tersalin" : "Salin Tautan"}
      </button>
    </div>
  );
}
