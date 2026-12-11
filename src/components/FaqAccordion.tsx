"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/types";
import { PlusIcon } from "./Icons";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[var(--color-border-subtle)] rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-[var(--color-white)]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question} className="p-2 sm:p-3">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${index}`}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex min-h-[48px] w-full items-center justify-between gap-4 rounded-[var(--radius-card)] px-3 py-3 text-left font-display text-base font-bold text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)] sm:text-lg"
            >
              <span>{item.question}</span>
              <span
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-subtle)] transition-transform duration-200 ${
                  isOpen
                    ? "rotate-45 bg-[var(--color-nu-50)] text-white"
                    : "bg-white text-[var(--color-ink-90)]"
                }`}
              >
                <PlusIcon className="h-4 w-4" />
              </span>
            </button>
            {isOpen && (
              <div
                id={`faq-answer-${index}`}
                className="px-3 pb-4 pt-1 text-base leading-relaxed text-[var(--color-ink-60)]"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
