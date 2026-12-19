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
  },
  {
    href: "/profil/guru",
    label: "Profil Guru",
  },
  {
    href: "/profil/proses-pendidikan",
    label: "Proses Pendidikan",
  },
  {
    href: "/profil/ekstrakurikuler-fasilitas",
    label: "Ekstrakurikuler & Fasilitas",
  },
];

const TENTANG_LINKS = [
  {
    href: "/tentang-kami",
    label: "Profil & Sejarah",
  },
  {
    href: "/tentang-kami#alumni",
    label: "Alumni",
  },
];

export function Navbar({
  searchEntries,
}: {
  searchEntries: SearchableEntry[];
}) {
  const pathname = usePathname();
  const [profilOpenPath, setProfilOpenPath] = useState<string | null>(null);
  const [tentangOpenPath, setTentangOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileProfilOpen, setMobileProfilOpen] = useState(true);
  const [mobileTentangOpen, setMobileTentangOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const tentangDropdownRef = useRef<HTMLDivElement>(null);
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
    setTentangOpenPath(null);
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
  const tentangOpen = tentangOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;
  const setProfilOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const current = profilOpenPath === pathname;
    const resolved = typeof next === "function" ? next(current) : next;
    setProfilOpenPath(resolved ? pathname : null);
  };
  const setTentangOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const current = tentangOpenPath === pathname;
    const resolved = typeof next === "function" ? next(current) : next;
    setTentangOpenPath(resolved ? pathname : null);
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
        tentangDropdownRef.current &&
        !tentangDropdownRef.current.contains(target)
      ) {
        setTentangOpenPath(null);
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
        setTentangOpenPath(null);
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
                      setTentangOpenPath(null);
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
                      className="search-popover-bounce absolute left-0 top-[calc(100%+12px)] z-50 w-[300px] rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-3"
                      style={{ boxShadow: "var(--elevation-dropdown)" }}
                    >
                      <div className="mb-2 flex items-center justify-between gap-2 px-2">
                        <span className="font-mono-label text-[11px] uppercase text-[var(--color-nu-60)]">
                          Sub-Menu Profil
                        </span>
                        <Link
                          href="/profil"
                          onClick={() => setProfilOpen(false)}
                          className="text-xs font-semibold text-[var(--color-nu-50)] underline"
                        >
                          Lihat Ringkasan
                        </Link>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        {PROFIL_LINKS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setProfilOpen(false)}
                            className={`spring-hover flex min-h-[44px] items-center rounded-[var(--radius-card)] border px-3.5 py-2.5 font-display text-[15px] font-bold text-[var(--color-ink-90)] ${
                              pathname === item.href
                                ? "border-[var(--color-nu-50)] bg-[var(--color-nu-10)] text-[var(--color-nu-60)]"
                                : "border-[var(--color-border-subtle)] bg-[var(--color-surface-alt)] hover:border-[var(--color-nu-50)] hover:bg-[var(--color-nu-10)]"
                            }`}
                          >
                            {item.label}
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
              <li className="relative">
                <div ref={tentangDropdownRef}>
                  <button
                    type="button"
                    aria-expanded={tentangOpen}
                    aria-controls="desktop-tentang-dropdown"
                    onClick={() => {
                      setSearchOpen(false);
                      setProfilOpenPath(null);
                      setTentangOpen((v) => !v);
                    }}
                    className={`${navLinkClass(pathname.startsWith("/tentang-kami"))} gap-1.5`}
                  >
                    <span>Tentang Kami</span>
                    <ChevronDownIcon
                      className={`h-3 w-3 transition-transform duration-200 ${
                        tentangOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {tentangOpen && (
                    <div
                      id="desktop-tentang-dropdown"
                      className="search-popover-bounce absolute left-0 top-[calc(100%+12px)] z-50 w-[230px] rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-3"
                      style={{ boxShadow: "var(--elevation-dropdown)" }}
                    >
                      <div className="mb-2 px-2">
                        <span className="font-mono-label text-[11px] uppercase text-[var(--color-nu-60)]">
                          Tentang Kami
                        </span>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        {TENTANG_LINKS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setTentangOpen(false)}
                            className="spring-hover flex min-h-[44px] items-center rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-alt)] px-3.5 py-2.5 font-display text-[15px] font-bold text-[var(--color-ink-90)] hover:border-[var(--color-nu-50)] hover:bg-[var(--color-nu-10)]"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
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
                setTentangOpenPath(null);
                setSearchOpen((v) => !v);
              }}
              aria-label="Cari berita atau profil"
              className="spring-hover inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
            >
              <SearchIcon className="h-4 w-4" />
            </button>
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
            <div className="rounded-[var(--radius-card)] bg-white p-2">
              <button
                type="button"
                aria-expanded={mobileTentangOpen}
                onClick={() => setMobileTentangOpen((v) => !v)}
                className="flex min-h-[48px] w-full items-center justify-between rounded-[var(--radius-control)] px-3 py-2 font-display text-lg font-bold text-[var(--color-ink-90)]"
              >
                <span>Tentang Kami</span>
                <ChevronDownIcon
                  className={`h-3.5 w-3.5 transition-transform ${
                    mobileTentangOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileTentangOpen && (
                <ul className="mt-1 flex flex-col gap-1 pl-2">
                  {TENTANG_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[44px] items-center rounded-[var(--radius-control)] px-3 py-2 text-base font-semibold text-[var(--color-nu-60)] hover:bg-[var(--color-nu-10)]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3">
            <Link
              href="/ppdb"
              className="flex min-h-[48px] items-center justify-center rounded-full bg-[var(--color-nu-50)] px-6 py-3 text-base font-bold text-white"
            >
              Daftar PPDB
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
