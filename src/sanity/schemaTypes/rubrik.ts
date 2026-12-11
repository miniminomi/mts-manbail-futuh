import { defineField, defineType } from "sanity";

export const rubrikType = defineType({
  name: "rubrik",
  title: "Rubrik (Berita Mingguan)",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Judul Berita",
      type: "string",
      validation: (rule) => rule.required().min(5),
    }),
    defineField({
      name: "slug",
      title: "Slug URL",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Kategori",
      type: "string",
      options: {
        list: [
          { title: "Kegiatan", value: "Kegiatan" },
          { title: "Prestasi", value: "Prestasi" },
          { title: "Karya Siswa", value: "Karya Siswa" },
          { title: "Pengumuman", value: "Pengumuman" },
          { title: "Ke-NU-an", value: "Ke-NU-an" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Tanggal Terbit",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "Penulis / Tim Redaksi",
      type: "string",
      initialValue: "Tim Humas MTs. Manbail Futuh",
    }),
    defineField({
      name: "excerpt",
      title: "Ringkasan Singkat",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(240),
    }),
    defineField({
      name: "coverImage",
      title: "Foto Sampul",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Deskripsi Foto (Alt Text)",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "body",
      title: "Isi Berita",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "featured",
      title: "Tampilkan sebagai Sorotan Utama Minggu Ini",
      type: "boolean",
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: "Terbaru",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
});
