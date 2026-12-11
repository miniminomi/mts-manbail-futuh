import type { Metadata, Viewport } from "next";
import {
  Imperial_Script,
  Instrument_Serif,
  Martian_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

const martianMono = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-martian-mono",
  display: "swap",
  weight: ["300", "600"],
});

const imperialScript = Imperial_Script({
  subsets: ["latin"],
  variable: "--font-imperial-script",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "MTs. Manbail Futuh | Beji, Jenu, Tuban",
    template: "%s | MTs. Manbail Futuh",
  },
  description:
    "Website resmi MTs. Manbail Futuh Desa Beji, Kec. Jenu, Kab. Tuban. Unggul dalam prestasi, Berakhlak Mulia dan Berbudaya Lingkungan.",
  openGraph: {
    title: "MTs. Manbail Futuh | Beji, Jenu, Tuban",
    description:
      "Unggul dalam prestasi, Berakhlak Mulia dan Berbudaya Lingkungan. Informasi profil madrasah, rubrik mingguan, galeri, dan PPDB.",
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable} ${martianMono.variable} ${imperialScript.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
