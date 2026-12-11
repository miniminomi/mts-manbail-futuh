import type { ReactNode } from "react";

export function LoadingState({
  label = "Memuat data...",
}: {
  label?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-[var(--color-nu-10)] p-8 text-center"
    >
      <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-[var(--color-nu-20)] border-t-[var(--color-nu-50)]" />
      <p className="text-sm font-medium text-[var(--color-ink-60)]">{label}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  dark = false,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      className={`rounded-[var(--radius-panel)] border p-8 text-center sm:p-10 ${
        dark
          ? "border-white/20 bg-white/5 text-white"
          : "border-[var(--color-border-subtle)] bg-[var(--color-nu-10)] text-[var(--color-ink-90)]"
      }`}
    >
      <p className="font-display text-xl font-bold">{title}</p>
      <p
        className={`mx-auto mt-2 max-w-md text-sm ${
          dark ? "text-[var(--color-nu-20)]" : "text-[var(--color-ink-60)]"
        }`}
      >
        {description}
      </p>
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  );
}

export function ErrorState({
  title = "Terjadi kendala saat memuat data",
  description,
  onRetry,
}: {
  title?: string;
  description: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-[var(--radius-panel)] border border-[var(--color-error-text)] bg-[var(--color-error-bg)] p-6 text-[var(--color-error-text)] sm:p-8"
    >
      <p className="font-display text-lg font-bold">{title}</p>
      <p className="mt-1 text-sm">{description}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-error-text)] px-5 py-2 text-sm font-semibold text-white"
        >
          Muat Ulang
        </button>
      ) : null}
    </div>
  );
}
