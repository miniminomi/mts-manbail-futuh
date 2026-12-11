import { defineField, defineType } from "sanity";

export const ppdbSettingsType = defineType({
  name: "ppdbSettings",
  title: "Pengaturan PPDB",
  type: "document",
  fields: [
    defineField({
      name: "isOpen",
      title: "Pendaftaran Sedang Dibuka",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "academicYear",
      title: "Tahun Pelajaran",
      type: "string",
      initialValue: "2027/2028",
    }),
    defineField({
      name: "tickerText",
      title: "Teks Ticker Pengumuman Atas",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "waveSchedule",
      title: "Jadwal Gelombang Pendaftaran",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "waveName", title: "Nama Gelombang", type: "string" }),
            defineField({ name: "dateRange", title: "Rentang Tanggal", type: "string" }),
            defineField({ name: "note", title: "Keterangan", type: "string" }),
          ],
        },
      ],
    }),
    defineField({
      name: "requirements",
      title: "Persyaratan Berkas",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "steps",
      title: "Alur Pendaftaran",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "number", title: "Nomor (contoh: 01)", type: "string" }),
            defineField({ name: "title", title: "Judul Langkah", type: "string" }),
            defineField({ name: "description", title: "Penjelasan", type: "text", rows: 2 }),
          ],
        },
      ],
    }),
    defineField({
      name: "whatsappNumber",
      title: "Nomor WhatsApp Panitia PPDB (format 628...)",
      type: "string",
    }),
    defineField({
      name: "registrationUrl",
      title: "Tautan Formulir Pendaftaran Eksternal (opsional)",
      type: "url",
    }),
    defineField({
      name: "faq",
      title: "Pertanyaan Umum PPDB",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "question", title: "Pertanyaan", type: "string" }),
            defineField({ name: "answer", title: "Jawaban", type: "text", rows: 3 }),
          ],
        },
      ],
    }),
  ],
});
