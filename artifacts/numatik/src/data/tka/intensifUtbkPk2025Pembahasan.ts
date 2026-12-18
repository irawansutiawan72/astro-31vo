import type { TkaPredictionDiscussion } from "./prediksiMatematika2026Pembahasan";

export const intensifUtbkPk2025Discussions: Record<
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
            ? "Gunakan konsep aljabar, fungsi, geometri, atau bangun datar yang sesuai dengan soal."
            : number <= 17
              ? "Gunakan konsep bilangan, pertidaksamaan, logika pilihan, atau hubungan kuantitas."
              : "Gunakan konsep statistik, barisan, atau kecukupan informasi.",
        trick:
          "Tulis diketahui dan ditanyakan, ubah ke model matematika sesederhana mungkin, lalu cek setiap pilihan.",
        steps:
          number === 1
            ? [
                "Hitung $4÷\\frac12=8$.",
                "Samakan $\\sqrt t=8$.",
                "Kuadratkan kedua ruas: $t=64$.",
              ]
            : number === 2
              ? [
                  "Substitusikan $x=2$ dan $f(2)=17$.",
                  "Diperoleh $17=4-2r+33$.",
                  "Sehingga $r=10$.",
                ]
              : number === 3
                ? [
                    "Urutkan dari terbesar: 8,8,7,6,5,4,4,3,2.",
                    "Posisi ke-3 adalah 7 dan posisi ke-8 adalah 3.",
                    "Maka $2u-t=14-3=11$.",
                  ]
                : number === 6
                  ? [
                      "Samakan $g(x)$ dan $h(x)$.",
                      "Diperoleh $2x^2-6x-8=0$.",
                      "Akar-akarnya $-1$ dan $4$, dengan $a=-1$.",
                    ]
                  : number === 7
                    ? [
                        "Titik potong pada $x=-1$ dan $x=4$.",
                        "Ordinatnya adalah 0 dan 35.",
                        "Gradien $=(35-0)/(4-(-1))=7$.",
                      ]
                    : number === 8
                      ? [
                          "Garis sejajar memiliki gradien 7.",
                          "Substitusikan titik $(-1,2)$ ke $y=7x+c$.",
                          "Diperoleh $c=9$, yaitu $y=7x+9$.",
                        ]
                      : [
                          "Identifikasi informasi utama dan variabel yang belum diketahui.",
                          "Susun persamaan atau pertidaksamaan dari kondisi soal.",
                          "Selesaikan langkah-langkahnya dan cek syarat eksistensi.",
                          "Pilih jawaban pada PG yang paling sesuai dengan hasil.",
                        ],
      },
    ];
  }),
);
