"use client";

import { useEffect, useRef, useState } from "react";

export function ScrollReveal({
  children,
  delayMs = 0,
  immediate = false,
  className = "",
}: {
  children: React.ReactNode;
  delayMs?: number;
  immediate?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate || visible) return;
    const el = ref.current;
    if (!el) return;

    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setVisible(true);
    };

    const checkViewport = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 160) {
        reveal();
        return true;
      }
      return false;
    };

    if (checkViewport()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: "160px 0px" }
    );

    observer.observe(el);

    const onScrollOrResize = () => {
      if (checkViewport()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScrollOrResize);
        window.removeEventListener("resize", onScrollOrResize);
      }
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [immediate, visible]);

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : "false"}
      className={`pillar-reveal-card ${className}`}
      style={{
        animationDelay: visible ? `${delayMs}ms` : "0ms",
      }}
    >
      {children}
    </div>
  );
}
