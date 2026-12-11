"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { SCHOOL_IDENTITY } from "@/lib/data/fallback";

export function SiMadDuLoginClient() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "error" | "info";
    text: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setFeedback({
        type: "error",
        text: "Masukkan Username dan Password SiMadDu Anda terlebih dahulu.",
      });
      return;
    }

    setFeedback({
      type: "info",
      text: "Permintaan login diterima di antarmuka baru. Saat deploy ke server mtsmanbailfutuh.com, rute /login dihubungkan langsung ke backend atau subdomain SiMadDu eksisting.",
    });
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-[var(--radius-panel)] border border-[var(--color-border-subtle)] bg-white p-7 sm:p-9">
      <span className="font-mono-label inline-block rounded-[var(--radius-control)] bg-[var(--color-nu-20)] px-3 py-1 uppercase text-[var(--color-nu-60)]">
        PORTAL AKADEMIK INTERNAL
      </span>
      <h1 className="font-display mt-3 text-3xl font-extrabold text-[var(--color-ink-90)]">
        Login SiMadDu®
      </h1>
      <p className="mt-1.5 text-sm text-[var(--color-ink-60)]">
        Masuk ke Sistem Informasi Madrasah Terpadu {SCHOOL_IDENTITY.name}.
      </p>

      {feedback && (
        <div
          role={feedback.type === "error" ? "alert" : "status"}
          className={`mt-5 rounded-[var(--radius-card)] border p-4 text-sm font-medium ${
            feedback.type === "error"
              ? "border-[var(--color-error-text)] bg-[var(--color-error-bg)] text-[var(--color-error-text)]"
              : "border-[var(--color-nu-50)] bg-[var(--color-success-bg)] text-[var(--color-success-text)]"
          }`}
        >
          {feedback.text}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="simaddu-username"
            className="mb-1.5 block text-sm font-semibold text-[var(--color-ink-90)]"
          >
            Username
          </label>
          <input
            id="simaddu-username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Masukkan username SiMadDu"
            className="min-h-[48px] w-full rounded-[var(--radius-control)] border border-[var(--color-border-control)] bg-white px-3.5 text-base text-[var(--color-ink-90)]"
          />
        </div>

        <div>
          <label
            htmlFor="simaddu-password"
            className="mb-1.5 block text-sm font-semibold text-[var(--color-ink-90)]"
          >
            Password
          </label>
          <div className="flex gap-2">
            <input
              id="simaddu-password"
              type={showPass ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              className="min-h-[48px] min-w-0 flex-1 rounded-[var(--radius-control)] border border-[var(--color-border-control)] bg-white px-3.5 text-base text-[var(--color-ink-90)]"
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              className="min-h-[48px] rounded-[var(--radius-control)] border border-[var(--color-border-control)] px-3.5 text-xs font-bold text-[var(--color-ink-90)] hover:bg-[var(--color-nu-10)]"
            >
              {showPass ? "Tutup" : "Lihat"}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="spring-hover min-h-[48px] w-full rounded-full bg-[var(--color-nu-50)] px-6 py-3 text-base font-bold text-white hover:bg-[var(--color-nu-60)]"
        >
          Masuk ke SiMadDu
        </button>
      </form>

      <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-4 text-center">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[var(--color-nu-60)] hover:underline"
        >
          Kembali ke Beranda MTs. Manbail Futuh
        </Link>
      </div>
    </div>
  );
}
