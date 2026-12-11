"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon, CloseIcon, SearchIcon } from "./Icons";
import { SchoolLogo } from "./SchoolLogo";
import { SearchModal, type SearchableEntry } from "./SearchModal";

const PROFIL_LINKS = [
  {
    href: "/profil/sekolah",
    label: "Profil Sekolah",
    desc: "Identitas NPSN, sambutan kepala madrasah, visi, dan misi.",
  },
  {
    href: "/profil/guru",
    label: "Profil Guru",
    desc: "Direktori pendidik dan tenaga kependidikan madrasah.",
  },
  {
    href: "/profil/proses-pendidikan",
    label: "Proses Pendidikan",
    desc: "Integrasi kurikulum Kemenag, Aswaja NU, dan pembiasaan harian.",
  },
  {
    href: "/profil/ekstrakurikuler-fasilitas",
    label: "Ekstrakurikuler & Fasilitas",
    desc: "Pengembangan bakat siswa dan sarana prasarana belajar.",
  },
];

export function Navbar({
  searchEntries,
}: {
  searchEntries: SearchableEntry[];
}) {
  const pathname = usePathname();
  const [profilOpenPath, setProfilOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileProfilOpen, setMobileProfilOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);
  const searchBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const hoverCloseTimerRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  const clearHoverCloseTimer = () => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  };

  const openSearchOnHover = () => {
    clearHoverCloseTimer();
    setProfilOpenPath(null);
    if (!searchOpen) {
      hoverOpenedAtRef.current = Date.now();
      setSearchOpen(true);
    }
  };

  const scheduleCloseSearch = () => {
    clearHoverCloseTimer();
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setSearchOpen(false);
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (hoverCloseTimerRef.current !== null) {
        window.clearTimeout(hoverCloseTimerRef.current);
      }
    };
  }, []);

  const profilOpen = profilOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;
  const setProfilOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const current = profilOpenPath === pathname;
    const resolved = typeof next === "function" ? next(current) : next;
    setProfilOpenPath(resolved ? pathname : null);
  };
  const setMobileOpen = (next: boolean) => {
    setMobileOpenPath(next ? pathname : null);
  };

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setProfilOpenPath(null);
      }
      if (
        searchPanelRef.current &&
        !searchPanelRef.current.contains(target) &&
        !searchBtnRef.current?.contains(target)
      ) {
        setSearchOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProfilOpenPath(null);
        if (searchOpen) {
          setSearchOpen(false);
          searchBtnRef.current?.focus();
        }
        if (mobileOpenPath === pathname) {
          setMobileOpenPath(null);
          menuBtnRef.current?.focus();
        }
      }
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [mobileOpenPath, pathname, searchOpen]);

  const isProfilActive = pathname.startsWith("/profil");
  const navLinkClass = (active: boolean) =>
    `inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
      active
        ? "bg-[var(--color-nu-20)] text-[var(--color-nu-60)]"
        : "text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)] hover:text-[var(--color-nu-60)]"
    }`;

  return (
    <>
      <header className="pointer-events-none sticky top-0 z-40 h-0 w-full shrink-0 overflow-visible">
        <div className="mx-auto w-full max-w-[1360px] px-3 pt-3 sm:px-6">
          <nav
            aria-label="Navigasi Utama"
            className="pointer-events-auto relative flex min-h-[56px] items-center justify-between gap-3 rounded-full border border-[var(--color-border-subtle)] px-3 py-1.5 backdrop-blur-[var(--glass-nav-blur)] lg:min-h-[62px] lg:px-5"
            style={{
              backgroundColor: "var(--glass-nav-bg)",
              boxShadow: "var(--elevation-nav)",
            }}
          >
          <div className="flex items-center gap-2 lg:gap-4">
            <SchoolLogo />

            {/* Menu Desktop */}
            <ul className="hidden items-center gap-1 lg:flex">
              <li>
                <Link href="/" className={navLinkClass(pathname === "/")}>
                  Home
                </Link>
              </li>

              <li className="relative">
                <div ref={dropdownRef}>
                  <button
                    type="button"
                    aria-expanded={profilOpen}
                    aria-controls="desktop-profil-dropdown"
                    onClick={() => {
                      setSearchOpen(false);
                      setProfilOpen((v) => !v);
                    }}
                    className={`${navLinkClass(isProfilActive)} gap-1.5`}
                  >
                    <span>Profil</span>
                    <ChevronDownIcon
                      className={`h-3 w-3 transition-transform duration-200 ${
                        profilOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {profilOpen && (
                    <div
                      id="desktop-profil-dropdown"
                      className="absolute left-0 top-[calc(100%+12px)] z-50 w-[560px] rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-4"
                      style={{ boxShadow: "var(--elevation-dropdown)" }}
                    >
                      <div className="mb-2 flex items-center justify-between px-2">
                        <span className="font-mono-label text-[var(--color-nu-60)] uppercase">
                          Sub-Menu Profil Madrasah
                        </span>
                        <Link
                          href="/profil"
                          onClick={() => setProfilOpen(false)}
                          className="text-xs font-semibold text-[var(--color-nu-50)] underline"
                        >
                          Lihat Ringkasan
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        {PROFIL_LINKS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setProfilOpen(false)}
                            className={`spring-hover block rounded-[var(--radius-card)] border p-3.5 ${
                              pathname === item.href
                                ? "border-[var(--color-nu-50)] bg-[var(--color-nu-10)]"
                                : "border-[var(--color-border-subtle)] bg-[var(--color-surface-alt)] hover:border-[var(--color-nu-50)] hover:bg-[var(--color-nu-10)]"
                            }`}
                          >
                            <p className="font-display text-base font-bold text-[var(--color-ink-90)]">
                              {item.label}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-60)]">
                              {item.desc}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </li>

              <li>
                <Link
                  href="/rubrik"
                  className={navLinkClass(pathname.startsWith("/rubrik"))}
                >
                  Rubrik
                </Link>
              </li>
              <li>
                <Link
                  href="/galeri"
                  className={navLinkClass(pathname.startsWith("/galeri"))}
                >
                  Galeri
                </Link>
              </li>
              <li>
                <Link
                  href="/tentang-kami"
                  className={navLinkClass(pathname.startsWith("/tentang-kami"))}
                >
                  Tentang Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Aksi Kanan Desktop */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              ref={searchBtnRef}
              type="button"
              aria-expanded={searchOpen}
              aria-controls="site-search-panel"
              onMouseEnter={openSearchOnHover}
              onMouseLeave={scheduleCloseSearch}
              onClick={() => {
                clearHoverCloseTimer();
                if (searchOpen && Date.now() - hoverOpenedAtRef.current < 400) {
                  return;
                }
                setProfilOpen(false);
                setSearchOpen((v) => !v);
              }}
              aria-label="Cari berita atau profil"
              className="spring-hover inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
            >
              <SearchIcon className="h-4 w-4" />
            </button>
            <Link
              href="/login"
              className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--color-border-control)] px-4 py-2 text-sm font-semibold text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
            >
              SiMadDu
            </Link>
            <Link
              href="/ppdb"
              className="spring-hover inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-nu-50)] px-5 py-2 text-sm font-bold text-white hover:bg-[var(--color-nu-60)]"
            >
              PPDB
            </Link>
          </div>

          {/* Aksi Mobile & Tablet */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <Link
              href="/ppdb"
              className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-nu-50)] px-3.5 py-2 text-sm font-bold text-white hover:bg-[var(--color-nu-60)]"
            >
              PPDB
            </Link>
            <button
              ref={menuBtnRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--color-border-control)] bg-white px-3.5 py-2 text-sm font-bold text-[var(--color-ink-90)]"
            >
              <span>Menu</span>
            </button>
          </div>

          <SearchModal
            panelRef={searchPanelRef}
            open={searchOpen}
            onClose={() => {
              clearHoverCloseTimer();
              setSearchOpen(false);
            }}
            onMouseEnter={clearHoverCloseTimer}
            onMouseLeave={scheduleCloseSearch}
            entries={searchEntries}
          />
        </nav>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Navigasi Madrasah"
          className="fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-[var(--color-nu-10)] p-5 lg:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <SchoolLogo />
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                menuBtnRef.current?.focus();
              }}
              aria-label="Tutup menu"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--color-border-control)] bg-white px-4 py-2 text-sm font-bold text-[var(--color-ink-90)]"
            >
              <span>Tutup</span>
              <CloseIcon className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-6 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              className="flex min-h-[48px] w-full items-center gap-3 rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-white px-4 py-3 text-left text-base font-semibold text-[var(--color-ink-90)]"
            >
              <SearchIcon className="h-4 w-4 text-[var(--color-nu-50)]" />
              <span>Cari Berita, Guru, atau Ekskul</span>
            </button>

            <Link
              href="/"
              className="flex min-h-[48px] items-center rounded-[var(--radius-card)] bg-white px-4 py-3 font-display text-lg font-bold text-[var(--color-ink-90)]"
            >
              Home
            </Link>

            <div className="rounded-[var(--radius-card)] bg-white p-2">
              <button
                type="button"
                aria-expanded={mobileProfilOpen}
                onClick={() => setMobileProfilOpen((v) => !v)}
                className="flex min-h-[48px] w-full items-center justify-between rounded-[var(--radius-control)] px-3 py-2 font-display text-lg font-bold text-[var(--color-ink-90)]"
              >
                <span>Profil</span>
                <ChevronDownIcon
                  className={`h-3.5 w-3.5 transition-transform ${
                    mobileProfilOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileProfilOpen && (
                <ul className="mt-1 flex flex-col gap-1 pl-2">
                  {PROFIL_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="flex min-h-[44px] items-center rounded-[var(--radius-control)] px-3 py-2 text-base font-semibold text-[var(--color-nu-60)] hover:bg-[var(--color-nu-10)]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Link
              href="/rubrik"
              className="flex min-h-[48px] items-center rounded-[var(--radius-card)] bg-white px-4 py-3 font-display text-lg font-bold text-[var(--color-ink-90)]"
            >
              Rubrik (Berita Mingguan)
            </Link>
            <Link
              href="/galeri"
              className="flex min-h-[48px] items-center rounded-[var(--radius-card)] bg-white px-4 py-3 font-display text-lg font-bold text-[var(--color-ink-90)]"
            >
              Galeri
            </Link>
            <Link
              href="/tentang-kami"
              className="flex min-h-[48px] items-center rounded-[var(--radius-card)] bg-white px-4 py-3 font-display text-lg font-bold text-[var(--color-ink-90)]"
            >
              Tentang Kami
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Link
              href="/ppdb"
              className="flex min-h-[48px] items-center justify-center rounded-full bg-[var(--color-nu-50)] px-6 py-3 text-base font-bold text-white"
            >
              Daftar PPDB
            </Link>
            <Link
              href="/login"
              className="flex min-h-[48px] items-center justify-center rounded-full border border-[var(--color-border-control)] bg-white px-6 py-3 text-base font-bold text-[var(--color-ink-90)]"
            >
              Login SiMadDu (/login)
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
