import { defineField, defineType } from "sanity";

export const guruType = defineType({
  name: "guru",
  title: "Profil Guru & Tendik",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nama Lengkap & Gelar",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "Jabatan",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subject",
      title: "Mata Pelajaran / Bidang Tugas",
      type: "string",
    }),
    defineField({
      name: "group",
      title: "Rumpun",
      type: "string",
      options: {
        list: [
          { title: "Pimpinan", value: "Pimpinan" },
          { title: "PAI & Aswaja", value: "PAI & Aswaja" },
          { title: "Sains & Matematika", value: "Sains & Matematika" },
          { title: "Bahasa", value: "Bahasa" },
          { title: "Umum & Tendik", value: "Umum & Tendik" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "photo",
      title: "Foto Profil",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "order",
      title: "Urutan Tampil",
      type: "number",
      initialValue: 10,
    }),
  ],
});
