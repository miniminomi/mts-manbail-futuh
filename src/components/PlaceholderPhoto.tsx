import Image from "next/image";

type AspectType = "landscape" | "portrait" | "square" | "wide";

interface PlaceholderPhotoProps {
  src?: string | null;
  alt: string;
  label?: string;
  aspect?: AspectType;
  tone?: "nu" | "gold" | "sky" | "dark";
  variant?: number;
  priority?: boolean;
  objectPosition?: "center" | "top";
  className?: string;
}

const ASPECT_MAP: Record<AspectType, { css: string; w: number; h: number }> = {
  wide: { css: "aspect-[16/9]", w: 1280, h: 720 },
  landscape: { css: "aspect-[16/10]", w: 1200, h: 750 },
  square: { css: "aspect-square", w: 900, h: 900 },
  portrait: { css: "aspect-[4/5]", w: 800, h: 1000 },
};

const TONE_PALETTE = {
  nu: {
    bg: "#D5F2E1",
    shapeA: "#007A3D",
    shapeB: "#FFDA00",
    shapeC: "#8AD8EC",
    ink: "#005A2B",
  },
  gold: {
    bg: "#FFF4B2",
    shapeA: "#FFDA00",
    shapeB: "#007A3D",
    shapeC: "#8AD8EC",
    ink: "#111814",
  },
  sky: {
    bg: "#DDF4FA",
    shapeA: "#8AD8EC",
    shapeB: "#007A3D",
    shapeC: "#FFDA00",
    ink: "#111814",
  },
  dark: {
    bg: "#1B2821",
    shapeA: "#007A3D",
    shapeB: "#FFDA00",
    shapeC: "#8AD8EC",
    ink: "#D5F2E1",
  },
};

function hashText(input: string): number {
  let sum = 0;
  for (let i = 0; i < input.length; i++) {
    sum = (sum + input.charCodeAt(i) * (i + 1)) % 997;
  }
  return sum;
}

export function PlaceholderPhoto({
  src,
  alt,
  label = "Foto Sementara",
  aspect = "landscape",
  tone = "nu",
  variant,
  priority = false,
  objectPosition = "center",
  className = "",
}: PlaceholderPhotoProps) {
  const dim = ASPECT_MAP[aspect];
  const pal = TONE_PALETTE[tone];
  const shapeIndex =
    typeof variant === "number" ? Math.abs(variant) % 4 : hashText(alt) % 4;
  const imgPositionClass =
    objectPosition === "top" ? "object-cover object-top" : "object-cover";

  return (
    <div
      className={`relative overflow-hidden ${dim.css} ${className}`}
      style={{ backgroundColor: pal.bg }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={dim.w}
          height={dim.h}
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          className={`h-full w-full ${imgPositionClass}`}
        />
      ) : (
        <>
          <svg
            viewBox="0 0 400 300"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            role="img"
            aria-label={alt}
          >
            <rect width="400" height="300" fill={pal.bg} />

            {shapeIndex === 0 && (
              <>
                <path
                  d="M70 300V180C70 108 128 50 200 50C272 50 330 108 330 180V300H70Z"
                  fill={pal.shapeA}
                  opacity="0.92"
                />
                <circle cx="308" cy="76" r="36" fill={pal.shapeB} />
                <polygon points="0,240 135,175 160,300 0,300" fill={pal.shapeC} />
                <polygon
                  points="200,115 209,134 230,136 214,150 219,170 200,159 181,170 186,150 170,136 191,134"
                  fill={pal.shapeB}
                />
              </>
            )}

            {shapeIndex === 1 && (
              <>
                <polygon
                  points="25,40 195,20 225,180 80,225 10,135"
                  fill={pal.shapeC}
                />
                <circle cx="295" cy="175" r="88" fill={pal.shapeA} />
                <polygon
                  points="295,120 309,153 345,156 317,179 326,214 295,194 264,214 273,179 245,156 281,153"
                  fill={pal.shapeB}
                />
                <rect x="0" y="252" width="180" height="48" fill={pal.shapeB} />
              </>
            )}

            {shapeIndex === 2 && (
              <>
                <path
                  d="M42 300V130C42 96 69 68 104 68C139 68 166 96 166 130V300H42Z"
                  fill={pal.shapeA}
                />
                <path
                  d="M150 300V95C150 61 177 34 212 34C247 34 274 61 274 95V300H150Z"
                  fill={pal.shapeC}
                />
                <path
                  d="M258 300V165C258 131 285 104 320 104C355 104 382 131 382 165V300H258Z"
                  fill={pal.shapeB}
                />
                <circle cx="96" cy="128" r="18" fill={pal.shapeB} />
              </>
            )}

            {shapeIndex === 3 && (
              <>
                <path d="M0 0H210C210 116 116 210 0 210V0Z" fill={pal.shapeA} />
                <circle cx="300" cy="110" r="64" fill={pal.shapeC} />
                <polygon
                  points="210,300 280,180 390,210 400,300"
                  fill={pal.shapeB}
                />
                <polygon
                  points="105,65 114,88 138,90 119,105 125,128 105,115 85,128 91,105 72,90 96,88"
                  fill={pal.shapeB}
                />
              </>
            )}
          </svg>
          <span
            className="font-mono-label absolute bottom-3 left-3 rounded-[var(--radius-control)] px-2.5 py-1 uppercase"
            style={{
              backgroundColor:
                tone === "dark" ? "rgba(17,24,20,0.86)" : "rgba(255,255,255,0.92)",
              color: tone === "dark" ? "#D5F2E1" : "#111814",
              border: "1px solid rgba(17,24,20,0.14)",
            }}
          >
            {label}
          </span>
        </>
      )}
    </div>
  );
}
