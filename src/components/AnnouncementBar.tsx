import Link from "next/link";

export function AnnouncementBar({ text }: { text: string }) {
  return (
    <div
      className="relative z-50 w-full overflow-hidden bg-[var(--color-nu-50)] text-[var(--color-white)]"
      role="region"
      aria-label="Pengumuman PPDB"
    >
      <Link
        href="/ppdb"
        className="marquee-link font-mono-label flex min-h-[44px] w-full items-center whitespace-nowrap uppercase hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[var(--color-gold-50)]"
      >
        <span className="marquee-track items-center gap-8 px-4">
          <span>{text}</span>
          <span aria-hidden="true">*</span>
          <span>{text}</span>
          <span aria-hidden="true">*</span>
          <span aria-hidden="true">{text}</span>
          <span aria-hidden="true">*</span>
          <span aria-hidden="true">{text}</span>
        </span>
      </Link>
    </div>
  );
}
