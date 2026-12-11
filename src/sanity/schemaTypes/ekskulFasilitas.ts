import { defineField, defineType } from "sanity";

export const ekskulFasilitasType = defineType({
  name: "ekskulFasilitas",
  title: "Ekstrakurikuler & Fasilitas",
  type: "document",
  fields: [
    defineField({
      name: "kind",
      title: "Jenis",
      type: "string",
      options: {
        list: [
          { title: "Ekstrakurikuler", value: "ekstrakurikuler" },
          { title: "Fasilitas", value: "fasilitas" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "name",
      title: "Nama Ekstrakurikuler / Fasilitas",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Kategori / Bidang",
      type: "string",
    }),
    defineField({
      name: "schedule",
      title: "Jadwal / Keterangan Singkat",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Deskripsi",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "image",
      title: "Foto",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "order",
      title: "Urutan",
      type: "number",
      initialValue: 10,
    }),
  ],
});
