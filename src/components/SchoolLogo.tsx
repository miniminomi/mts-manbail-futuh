import Image from "next/image";
import Link from "next/link";

interface SchoolLogoProps {
  logoSrc?: string;
  inverted?: boolean;
  href?: string;
}

export function SchoolLogo({
  logoSrc = "/Logo MTs Manbail Futuh.svg",
  inverted = false,
  href = "/",
}: SchoolLogoProps) {
  const content = (
    <span className="inline-flex items-center gap-2.5">
      {logoSrc ? (
        <Image
          src={logoSrc}
          alt="Logo MTs. Manbail Futuh"
          width={36}
          height={36}
          unoptimized
          className="h-9 w-9 shrink-0 object-contain"
        />
      ) : (
        <span
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold tracking-tight ${
            inverted
              ? "border-[var(--color-gold-50)] bg-[var(--color-nu-50)] text-[var(--color-white)]"
              : "border-[var(--color-nu-50)] bg-[var(--color-nu-20)] text-[var(--color-nu-60)]"
          }`}
          style={{ fontFamily: "var(--font-mono)" }}
          aria-label="Slot logo resmi MTs. Manbail Futuh"
        >
          LOGO
        </span>
      )}
      <span className="flex flex-col leading-tight">
        <span
          className={`whitespace-nowrap text-sm font-extrabold tracking-tight sm:text-base ${
            inverted ? "text-[var(--color-white)]" : "text-[var(--color-ink-90)]"
          }`}
        >
          MTs. Manbail Futuh
        </span>
        <span
          className={`text-[10px] uppercase tracking-wider ${
            inverted ? "text-[var(--color-nu-20)]" : "text-[var(--color-ink-60)]"
          }`}
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Beji Jenu Tuban
        </span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-flex min-h-[44px] items-center rounded-full px-1 py-1 focus-visible:outline-2"
    >
      {content}
    </Link>
  );
}
