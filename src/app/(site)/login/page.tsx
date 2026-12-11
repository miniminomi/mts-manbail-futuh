import type { Metadata } from "next";
import { SiMadDuLoginClient } from "./SiMadDuLoginClient";

export const metadata: Metadata = {
  title: "Login SiMadDu",
  description: "Portal akses sistem informasi internal SiMadDu MTs. Manbail Futuh.",
};

export default function LoginPage() {
  return (
    <section className="bg-[var(--color-nu-20)] px-4 pb-14 pt-28 sm:px-8 sm:pb-24 sm:pt-36">
      <SiMadDuLoginClient />
    </section>
  );
}
