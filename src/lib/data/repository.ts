import type { SanityImageSource } from "@sanity/image-url";
import { getSanityClient } from "@/sanity/client";
import { urlForImage } from "@/sanity/image";
import type {
  EkskulFasilitasItem,
  GaleriItem,
  GuruProfile,
  PpdbSettings,
  RubrikArticle,
} from "../types";
import {
  FALLBACK_EKSKUL_FASILITAS,
  FALLBACK_GALERI,
  FALLBACK_GURU,
  FALLBACK_PPDB,
  FALLBACK_RUBRIK,
} from "./fallback";

export interface DataResult<T> {
  data: T;
  fromCms: boolean;
  error?: string;
}

export async function getRubrikArticles(): Promise<DataResult<RubrikArticle[]>> {
  const client = getSanityClient();
  if (!client) {
    return { data: FALLBACK_RUBRIK, fromCms: false };
  }
  try {
    const query = `*[_type == "rubrik"] | order(publishedAt desc) {
      _id,
      title,
      "slug": slug.current,
      category,
      publishedAt,
      author,
      excerpt,
      coverImage,
      featured
    }`;
    const rows = await client.fetch<
      Array<
        Omit<RubrikArticle, "coverImageUrl" | "coverImageAlt"> & {
          coverImage?: { alt?: string; asset?: unknown };
        }
      >
    >(query, {}, { next: { revalidate: 60 } });

    if (!rows || rows.length === 0) {
      return { data: FALLBACK_RUBRIK, fromCms: false };
    }

    const mapped: RubrikArticle[] = rows.map((row) => ({
      _id: row._id,
      title: row.title,
      slug: row.slug,
      category: row.category,
      publishedAt: row.publishedAt,
      author: row.author || "Tim Redaksi MTs. Manbail Futuh",
      excerpt: row.excerpt,
      coverImageUrl: urlForImage(row.coverImage),
      coverImageAlt: row.coverImage?.alt || row.title,
      featured: Boolean(row.featured),
      isPlaceholder: false,
    }));

    return { data: mapped, fromCms: true };
  } catch {
    return {
      data: FALLBACK_RUBRIK,
      fromCms: false,
      error: "Koneksi CMS sedang tidak tersedia. Menampilkan data cadangan.",
    };
  }
}

export async function getRubrikBySlug(
  slug: string
): Promise<RubrikArticle | null> {
  const client = getSanityClient();
  if (!client) {
    return FALLBACK_RUBRIK.find((item) => item.slug === slug) || null;
  }
  try {
    const query = `*[_type == "rubrik" && slug.current == $slug][0] {
      _id,
      title,
      "slug": slug.current,
      category,
      publishedAt,
      author,
      excerpt,
      coverImage,
      body,
      featured
    }`;
    const row = await client.fetch<
      | (Omit<RubrikArticle, "coverImageUrl" | "coverImageAlt" | "portableBody"> & {
          coverImage?: { alt?: string; asset?: unknown };
          body?: RubrikArticle["portableBody"];
        })
      | null
    >(query, { slug }, { next: { revalidate: 60 } });

    if (!row) {
      return FALLBACK_RUBRIK.find((item) => item.slug === slug) || null;
    }

    return {
      _id: row._id,
      title: row.title,
      slug: row.slug,
      category: row.category,
      publishedAt: row.publishedAt,
      author: row.author || "Tim Redaksi MTs. Manbail Futuh",
      excerpt: row.excerpt,
      coverImageUrl: urlForImage(row.coverImage),
      coverImageAlt: row.coverImage?.alt || row.title,
      portableBody: row.body,
      featured: Boolean(row.featured),
      isPlaceholder: false,
    };
  } catch {
    return FALLBACK_RUBRIK.find((item) => item.slug === slug) || null;
  }
}

export async function getGaleriItems(): Promise<DataResult<GaleriItem[]>> {
  const client = getSanityClient();
  if (!client) {
    return { data: FALLBACK_GALERI, fromCms: false };
  }
  try {
    const query = `*[_type == "galeri"] | order(eventDate desc) {
      _id,
      title,
      category,
      eventDate,
      image,
      caption
    }`;
    const rows = await client.fetch<
      Array<
        Omit<GaleriItem, "imageUrl" | "imageAlt"> & {
          image?: { alt?: string };
        }
      >
    >(query, {}, { next: { revalidate: 60 } });

    if (!rows || rows.length === 0) {
      return { data: FALLBACK_GALERI, fromCms: false };
    }

    const mapped: GaleriItem[] = rows.map((row, idx) => ({
      _id: row._id,
      title: row.title,
      category: row.category,
      eventDate: row.eventDate || "",
      imageUrl: urlForImage(row.image),
      imageAlt: row.image?.alt || row.title,
      caption: row.caption || row.title,
      aspect: idx % 3 === 1 ? "portrait" : idx % 3 === 2 ? "square" : "landscape",
      isPlaceholder: false,
    }));

    return { data: mapped, fromCms: true };
  } catch {
    return {
      data: FALLBACK_GALERI,
      fromCms: false,
      error: "Gagal mengambil foto dari CMS.",
    };
  }
}

export async function getGuruList(): Promise<DataResult<GuruProfile[]>> {
  const client = getSanityClient();
  if (!client) {
    return { data: FALLBACK_GURU, fromCms: false };
  }
  try {
    const query = `*[_type == "guru"] | order(order asc, name asc) {
      _id,
      name,
      role,
      subject,
      group,
      photo,
      order
    }`;
    const rows = await client.fetch<
      Array<Omit<GuruProfile, "photoUrl"> & { photo?: SanityImageSource | null }>
    >(query, {}, { next: { revalidate: 60 } });

    if (!rows || rows.length === 0) {
      return { data: FALLBACK_GURU, fromCms: false };
    }

    return {
      data: rows.map((row) => ({
        ...row,
        subject: row.subject || "",
        photoUrl: urlForImage(row.photo),
        isPlaceholder: false,
      })),
      fromCms: true,
    };
  } catch {
    return { data: FALLBACK_GURU, fromCms: false };
  }
}

export async function getPpdbSettings(): Promise<DataResult<PpdbSettings>> {
  const client = getSanityClient();
  if (!client) {
    return { data: FALLBACK_PPDB, fromCms: false };
  }
  try {
    const query = `*[_type == "ppdbSettings"][0]`;
    const row = await client.fetch<PpdbSettings | null>(
      query,
      {},
      { next: { revalidate: 60 } }
    );
    if (!row) {
      return { data: FALLBACK_PPDB, fromCms: false };
    }
    return {
      data: {
        ...FALLBACK_PPDB,
        ...row,
        waveSchedule: row.waveSchedule?.length ? row.waveSchedule : FALLBACK_PPDB.waveSchedule,
        requirements: row.requirements?.length ? row.requirements : FALLBACK_PPDB.requirements,
        steps: row.steps?.length ? row.steps : FALLBACK_PPDB.steps,
        faq: row.faq?.length ? row.faq : FALLBACK_PPDB.faq,
        isPlaceholder: false,
      },
      fromCms: true,
    };
  } catch {
    return { data: FALLBACK_PPDB, fromCms: false };
  }
}

export async function getEkskulFasilitas(): Promise<
  DataResult<EkskulFasilitasItem[]>
> {
  const client = getSanityClient();
  if (!client) {
    return { data: FALLBACK_EKSKUL_FASILITAS, fromCms: false };
  }
  try {
    const query = `*[_type == "ekskulFasilitas"] | order(order asc, name asc) {
      _id,
      kind,
      name,
      category,
      schedule,
      description,
      image,
      order
    }`;
    const rows = await client.fetch<
      Array<
        Omit<EkskulFasilitasItem, "imageUrl"> & {
          image?: SanityImageSource | null;
        }
      >
    >(query, {}, { next: { revalidate: 60 } });

    if (!rows || rows.length === 0) {
      return { data: FALLBACK_EKSKUL_FASILITAS, fromCms: false };
    }
    return {
      data: rows.map((row) => ({
        ...row,
        category: row.category || "",
        schedule: row.schedule || "",
        description: row.description || "",
        imageUrl: urlForImage(row.image),
        isPlaceholder: false,
      })),
      fromCms: true,
    };
  } catch {
    return { data: FALLBACK_EKSKUL_FASILITAS, fromCms: false };
  }
}

export function formatIndonesianDate(isoDate: string): string {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}
