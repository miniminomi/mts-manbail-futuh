import type { PortableTextBlock } from "@portabletext/react";

export type RubrikCategory =
  | "Kegiatan"
  | "Prestasi"
  | "Karya Siswa"
  | "Pengumuman"
  | "Ke-NU-an";

export interface RubrikArticle {
  _id: string;
  title: string;
  slug: string;
  category: RubrikCategory;
  publishedAt: string;
  author: string;
  excerpt: string;
  coverImageUrl?: string | null;
  coverImageAlt: string;
  bodyText?: string[];
  portableBody?: PortableTextBlock[];
  featured?: boolean;
  isPlaceholder?: boolean;
}

export type GaleriCategory =
  | "Kegiatan"
  | "Prestasi"
  | "Ekstrakurikuler"
  | "Fasilitas";

export interface GaleriItem {
  _id: string;
  title: string;
  category: GaleriCategory;
  eventDate: string;
  imageUrl?: string | null;
  imageAlt: string;
  caption: string;
  aspect?: "landscape" | "portrait" | "square";
  isPlaceholder?: boolean;
}

export type GuruGroup =
  | "Pimpinan"
  | "PAI & Aswaja"
  | "Sains & Matematika"
  | "Bahasa"
  | "Umum & Tendik";

export interface GuruProfile {
  _id: string;
  name: string;
  role: string;
  subject: string;
  group: GuruGroup;
  photoUrl?: string | null;
  order: number;
  isPlaceholder?: boolean;
}

export interface PpdbWave {
  waveName: string;
  dateRange: string;
  note: string;
}

export interface PpdbStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PpdbSettings {
  isOpen: boolean;
  academicYear: string;
  tickerText: string;
  waveSchedule: PpdbWave[];
  requirements: string[];
  steps: PpdbStep[];
  whatsappNumber: string;
  registrationUrl?: string;
  faq: FaqItem[];
  isPlaceholder?: boolean;
}

export interface EkskulFasilitasItem {
  _id: string;
  kind: "ekstrakurikuler" | "fasilitas";
  name: string;
  category: string;
  schedule: string;
  description: string;
  imageUrl?: string | null;
  order: number;
  isPlaceholder?: boolean;
}

export interface SchoolIdentity {
  name: string;
  npsn: string;
  status: string;
  accreditation: string;
  headmaster: string;
  foundation: string;
  affiliation: string;
  motto: string;
  address: string;
  phonePlaceholder: string;
  emailPlaceholder: string;
  mapsQueryUrl: string;
}
