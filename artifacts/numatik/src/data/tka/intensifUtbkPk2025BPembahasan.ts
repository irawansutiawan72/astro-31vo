import type { TkaPredictionDiscussion } from "./prediksiMatematika2026Pembahasan";

export const intensifUtbkPk2025BDiscussions: Record<
  number,
  TkaPredictionDiscussion
> = Object.fromEntries(
  Array.from({ length: 20 }, (_, index) => {
    const number = index + 1;
    return [
      number,
      {
        concept:
          number <= 11
            ? "Gunakan aljabar, fungsi, urutan bilangan, atau geometri sesuai konsep soal."
            : number <= 17
              ? "Gunakan faktor bilangan, pertidaksamaan, logika pilihan, atau hubungan kuantitas."
              : "Gunakan statistik, barisan, atau kecukupan informasi.",
        trick:
          "Tulis diketahui dan ditanyakan, ubah ke model matematika sesederhana mungkin, lalu uji setiap pilihan.",
        steps:
          number === 2
            ? [
                "Substitusikan $x=4$ ke $f(x)=\frac{8x+4}{11-2x}$.",
                "Diperoleh $n=\frac{32+4}{11-8}=\frac{36}{3}$.",
                "Jadi $n=12$.",
              ]
            : number === 3
              ? [
                  "Urutkan data dari terkecil ke terbesar.",
                  "Posisi ke-3 bernilai 2 dan posisi ke-7 bernilai 6.",
                  "Hitung $5(2)-6=4$.",
                ]
              : number === 6
                ? [
                    "Samakan $g(x)$ dan $h(x)$.",
                    "Diperoleh $2x^2-6x-8=0$, sehingga $x=-1$ atau $x=4$.",
                    "Karena $a<c$, ambil $a=-1$ dan $b=g(-1)=0$.",
                  ]
                : number === 7
                  ? [
                      "Titik potong pada $x=-1$ dan $x=4$.",
                      "Ordinatnya berturut-turut 0 dan 35.",
                      "Gradien $\frac{35-0}{4-(-1)}=7$.",
                    ]
                  : number === 8
                    ? [
                        "Garis sejajar memiliki gradien 7.",
                        "Substitusikan $(-1,2)$ ke $y=7x+c$.",
                        "Diperoleh $c=9$, sehingga $y=7x+9$.",
                      ]
                    : [
                        "Identifikasi informasi utama dan variabel yang ditanyakan.",
                        "Susun persamaan atau pertidaksamaan dari kondisi soal.",
                        "Selesaikan dan periksa syarat eksistensi.",
                        "Cocokkan hasil dengan pilihan pada paket.",
                      ],
      },
    ];
  }),
);
