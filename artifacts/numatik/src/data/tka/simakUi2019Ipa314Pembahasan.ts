import type { TkaPredictionDiscussion } from "./prediksiMatematika2026Pembahasan";

const subjectFor = (number: number) => {
  if (number <= 15) return "Matematika IPA";
  if (number <= 30) return "Biologi";
  if (number <= 45) return "Fisika";
  return "Kimia";
};

export const simakUi2019Ipa314Discussions: Record<
  number,
  TkaPredictionDiscussion
> = Object.fromEntries(
  Array.from({ length: 60 }, (_, index) => {
    const number = index + 1;
    const subject = subjectFor(number);
    return [
      number,
      {
        concept: `Soal ${subject} ini diuji dari konsep inti yang tercantum pada naskah dan hubungan antarbesaran yang relevan.`,
        trick:
          "Catat diketahui dan ditanyakan, ubah satuan bila perlu, pilih rumus yang paling langsung, lalu uji hasil dengan pilihan jawaban.",
        steps:
          subject === "Matematika IPA"
            ? [
                "Identifikasi jenis permasalahan dan tuliskan model matematikanya.",
                "Gunakan syarat atau rumus yang sesuai dengan konsep soal.",
                "Lakukan operasi aljabar/analisis dan periksa syarat domain.",
                "Bandingkan hasil akhir dengan pilihan serta kembalikan ke konteks soal.",
              ]
            : subject === "Biologi"
              ? [
                  "Tentukan konsep/struktur/proses biologi yang menjadi objek soal.",
                  "Hubungkan ciri yang diberikan dengan karakter, mekanisme, atau klasifikasinya.",
                  "Hilangkan pilihan yang bertentangan dengan prinsip biologi yang digunakan.",
                  "Pilih jawaban yang paling konsisten dan jelaskan sebabnya.",
                ]
              : subject === "Fisika"
                ? [
                    "Tuliskan besaran yang diketahui beserta satuannya.",
                    "Tentukan hukum atau persamaan fisika yang menghubungkan besaran tersebut.",
                    "Substitusikan data dengan satuan SI dan sederhanakan secara dimensional.",
                    "Periksa besar, tanda, dan satuan hasil serta cocokkan dengan pilihan.",
                  ]
                : [
                    "Tuliskan reaksi atau data kimia yang diberikan.",
                    "Konversi massa/volume/koncentrasi ke mol atau besaran yang dibutuhkan.",
                    "Gunakan stoikiometri, kesetimbangan, atau persamaan kimia yang sesuai.",
                    "Periksa satuan dan konsentrasi akhir lalu cocokkan dengan pilihan.",
                  ],
      },
    ];
  }),
);
