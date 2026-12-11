import { defineField, defineType } from "sanity";

export const galeriType = defineType({
  name: "galeri",
  title: "Galeri Foto",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Judul Kegiatan / Foto",
      type: "string",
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
          { title: "Ekstrakurikuler", value: "Ekstrakurikuler" },
          { title: "Fasilitas", value: "Fasilitas" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "eventDate",
      title: "Tanggal Kegiatan",
      type: "date",
    }),
    defineField({
      name: "image",
      title: "Foto",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Deskripsi Foto (Alt Text)",
          type: "string",
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "caption",
      title: "Keterangan Foto",
      type: "text",
      rows: 2,
    }),
  ],
});
