"use client";

import { useState } from "react";

interface SantriMascotProps {
  pose?: "greet" | "wave" | "invite";
  size?: number;
  className?: string;
}

export function SantriMascot({
  pose = "greet",
  size = 76,
  className = "",
}: SantriMascotProps) {
  const [blinking, setBlinking] = useState(false);

  const triggerBlink = () => {
    setBlinking(true);
    window.setTimeout(() => setBlinking(false), 220);
  };

  return (
    <button
      type="button"
      onClick={triggerBlink}
      onMouseEnter={triggerBlink}
      aria-label="Maskot geometris santri MTs. Manbail Futuh"
      className={`group inline-flex items-center justify-center rounded-full bg-transparent p-0 border-0 focus-visible:outline-2 focus-visible:outline-[var(--color-nu-50)] ${className}`}
      style={{ width: size, height: size + 16 }}
    >
      <svg
        width={size}
        height={size + 16}
        viewBox="0 0 96 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1"
      >
        {/* Peci hitam geometris miring ringan -4 derajat */}
        <g transform="rotate(-4 48 26)">
          <path
            d="M25 34L29 14C29.6 11 32.2 9 35.2 9H60.8C63.8 9 66.4 11 67 14L71 34H25Z"
            fill="#111814"
          />
          <rect x="27.5" y="25.5" width="41" height="3" rx="1.5" fill="#FFFFFF" />
        </g>

        {/* Wajah lingkaran Hijau NU */}
        <circle cx="48" cy="64" r="34" fill="#007A3D" />

        {/* Mata */}
        {blinking ? (
          <>
            <path
              d="M34 59H41"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M55 59H62"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <circle cx="37.5" cy="58.5" r="3.4" fill="#FFFFFF" />
            <circle cx="58.5" cy="58.5" r="3.4" fill="#FFFFFF" />
          </>
        )}

        {/* Senyum */}
        {pose === "invite" ? (
          <path
            d="M35 71C38.5 78.5 57.5 78.5 61 71H35Z"
            fill="#FFFFFF"
          />
        ) : (
          <path
            d="M36 70.5C39.5 77 56.5 77 60 70.5"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}

        {/* Aksen pose melambai untuk Tentang Kami */}
        {pose === "wave" && (
          <g className="transition-transform duration-300 origin-[82px_54px] group-hover:rotate-12">
            <rect
              x="76"
              y="32"
              width="12"
              height="24"
              rx="6"
              transform="rotate(14 76 32)"
              fill="#005A2B"
            />
            <circle cx="84" cy="30" r="4" fill="#FFDA00" />
          </g>
        )}

        {/* Aksen bintang kecil pengarah untuk PPDB */}
        {pose === "invite" && (
          <polygon
            points="84,42 87,49 94,52 87,55 84,62 81,55 74,52 81,49"
            fill="#FFDA00"
          />
        )}
      </svg>
    </button>
  );
}
