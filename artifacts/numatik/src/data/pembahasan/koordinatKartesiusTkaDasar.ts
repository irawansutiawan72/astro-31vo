import type { Pembahasan } from "@/components/PembahasanCard";

export const koordinatKartesiusTkaDasarPembahasan: Record<number, Pembahasan> = {
  1: {
    jawaban: "A. Titik A (sesuai gambar)",
    konsepTrik:
      "Pasangan koordinat $(x, y)$ dibaca dengan $x$ dahulu (jarak horizontal dari sumbu-Y) lalu $y$ (jarak vertikal dari sumbu-X).",
    stepByStep:
      "Titik berkoordinat $(1, 3)$ berarti:\n• Bergeser $1$ satuan ke kanan dari sumbu-Y\n• Bergeser $3$ satuan ke atas dari sumbu-X\nLetaknya di kuadran I.\nIdentifikasi titik pada gambar yang berada di posisi tersebut.",
    tips:
      "Selalu baca koordinat dalam urutan (absis, ordinat) atau (x, y).",
    kesimpulan:
      "Titik dengan koordinat $(1, 3)$ adalah titik yang ditunjukkan pada gambar (sesuai kunci A).",
  },
  4: {
    jawaban: "C. $E(0, 0)$ dan $G(a, a)$",
    konsepTrik:
      "Pada persegi EFGH dengan sisi $a$ dan satu sudut di titik asal, sudut diagonal berseberangan berada di $(a, a)$.",
    stepByStep:
      "Bila $E$ di titik asal $(0, 0)$, maka:\n• $F$ di $(a, 0)$\n• $G$ di $(a, a)$ (sudut diagonal terhadap $E$)\n• $H$ di $(0, a)$\n$E$ dan $G$ adalah dua sudut diagonal, sehingga $G(a, a)$.",
    tips:
      "Titik diagonal dari $(0,0)$ pada persegi sisi $a$ selalu berada di $(a, a)$.",
    kesimpulan:
      "$E(0, 0)$ dan $G(a, a)$.",
  },
  7: {
    jawaban: "C. Segitiga sama kaki",
    konsepTrik:
      "Hitung panjang ketiga sisi dengan rumus jarak dua titik. Sama kaki bila tepat dua sisinya sama panjang.",
    stepByStep:
      "$M(0, 3), N(0, -3), O(7, 0)$.\n$MN = \\sqrt{0 + 36} = 6$\n$MO = \\sqrt{49 + 9} = \\sqrt{58}$\n$NO = \\sqrt{49 + 9} = \\sqrt{58}$\nKarena $MO = NO$, segitiga adalah sama kaki.",
    tips:
      "Untuk segitiga, hitung semua tiga sisi sebelum menyimpulkan jenisnya.",
    kesimpulan:
      "Segitiga $MNO$ adalah segitiga sama kaki.",
  },
  10: {
    jawaban: "B. Persegi panjang",
    konsepTrik:
      "Hitung panjang sisi-sisinya. Bila dua pasang sisi sejajar sama panjang dan sudut siku-siku, maka persegi panjang.",
    stepByStep:
      "$A(-2, 5), B(-2, 1), C(4, 1), D(4, 5)$.\n$AB$: vertikal, panjang $4$.\n$BC$: horizontal, panjang $6$.\n$CD$: vertikal, panjang $4$.\n$DA$: horizontal, panjang $6$.\nDua pasang sisi sejajar sama panjang, sisi bersebelahan tidak sama → persegi panjang.",
    tips:
      "Bila keempat sisinya sama panjang, hasilnya adalah persegi.",
    kesimpulan:
      "Bangun ABCD adalah persegi panjang.",
  },
  15: {
    jawaban: "D. 5",
    konsepTrik:
      "Jarak titik $(x_0, y_0)$ ke garis vertikal $x = k$ adalah $|x_0 - k|$.",
    stepByStep:
      "$P(3, 5)$, garis $x = -2$.\nJarak = $|3 - (-2)| = |5| = 5$",
    tips:
      "Garis $x = k$ adalah garis vertikal; garis $y = k$ adalah garis horizontal.",
    kesimpulan:
      "Jarak titik $P$ ke garis $x = -2$ adalah $5$ satuan.",
  },
  16: {
    jawaban: "C. 10",
    konsepTrik:
      "Rumus jarak dua titik: $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.",
    stepByStep:
      "$A(2, 3), B(10, -3)$.\n$d = \\sqrt{(10 - 2)^2 + (-3 - 3)^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10$",
    tips:
      "Hapalkan tripel Pythagoras seperti $6\\text{-}8\\text{-}10$ untuk hitungan cepat.",
    kesimpulan:
      "Jarak antara titik $A$ dan $B$ adalah $10$ satuan.",
  },
};
