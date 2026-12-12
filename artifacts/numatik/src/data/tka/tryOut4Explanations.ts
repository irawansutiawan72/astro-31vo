import type { TkaPredictionDiscussion } from "./prediksiMatematika2026Paket2Pembahasan";

export const tryOut4Explanations: Record<number, TkaPredictionDiscussion> = {
  1: {
    concept: "Urutan operasi: perkalian dan pembagian lebih dulu.",
    trick: "Negatif dibagi negatif hasilnya positif.",
    steps: ["7 × 6 = 42 dan 45 : (−5) = −9.", "36 − 42 − (−9).", "= 3."],
  },
  2: {
    concept: "Operasi baru: a # b = 4ab − 3b.",
    trick: "Kerjakan yang di dalam kurung dulu.",
    steps: ["2 # 3 = 4 × 2 × 3 − 9 = 15.", "−3 # 15 = 4 × (−3) × 15 − 45.", "= −225."],
  },
  3: {
    concept: "Substitusikan nilai variabel.",
    trick: "Hitung abc dan bc sekali saja: abc = 24, bc = −6.",
    steps: ["abc + 3bc : c = 24 + 6 = 30. Benar.", "a(b − c) + bc = −20 − 6 = −26. Salah.", "2abc − (a − bc) = 48 − 2 = 46. Benar."],
  },
  4: {
    concept: "Kebutuhan = luas ÷ 20 × 450 gram.",
    trick: "Samakan satuan ke kg.",
    steps: ["Seluruh lahan: 30 × 450 g = 13,5 kg.", "Persediaan: 5 × 2,6 = 13 kg, tidak cukup.", "Lahan 150 m²: 3,375 kg, perlu 2 kantong.", "Pernyataan yang benar: pertama, kedua, dan keempat."],
  },
  5: {
    concept: "Volume balok = p × l × t, dengan 1.000 cm³ = 1 liter.",
    trick: "32 × 5/4 = 40.",
    steps: ["Volume bak = 360 liter.", "Air terpakai = 40 liter. Benar.", "Sisa = 320 liter. Benar.", "Perbandingan 40 : 320 = 1 : 8. Salah."],
  },
  6: {
    concept: "Tinggi benda sebanding dengan panjang bayangannya.",
    trick: "Tinggi menara 3 kali bayangannya.",
    steps: ["36 : 12 = 3.", "Tinggi pohon = 3 × 5 = 15 m."],
  },
  7: {
    concept: "Jarak sebenarnya = jarak peta × skala.",
    trick: "1 cm di peta = 15 km.",
    steps: ["Eko: (6 + 8) × 15 = 210 km.", "Fani: (5 + 6) × 15 = 165 km.", "Selisih 45 km, bukan 55 km.", "Perbandingan waktu = 210 : 165 = 14 : 11."],
  },
  8: {
    concept: "Pada bangun sebangun, perbandingan luas = kuadrat perbandingan sisi.",
    trick: "Skala = 21/15 = 7/5.",
    steps: ["Lebar baru = 10 × 7/5 = 14 cm. Benar.", "Perbandingan luas = 49 : 25. Benar.", "Luas bingkai = 25 × 18 − 21 × 14 = 156 cm², bukan 172. Salah."],
  },
  9: {
    concept: "Perbandingan senilai.",
    trick: "1 loyang = 150 gram.",
    steps: ["600 ÷ 4 = 150 gram.", "10 × 150 = 1.500 gram."],
  },
  10: {
    concept: "Pakan sebanding dengan banyak bebek.",
    trick: "Cari kebutuhan 1 bebek dulu.",
    steps: ["16 ÷ 80 = 1/5 kg. Benar.", "105 ekor: 21 kg. Benar.", "150 ekor: 30 kg. Benar.", "Mati 20 ekor: tak terpakai 4 kg, bukan 5. Salah."],
  },
  11: {
    concept: "Gabungkan dua perbandingan dengan menyamakan bagian Tono.",
    trick: "KPK dari 3 dan 4 adalah 12.",
    steps: ["Sari : Tono : Umar = 8 : 12 : 15. Benar.", "Tono 24, Sari = 16. Benar.", "Tono 12, Umar = 15, tiga tahun lagi 18, bukan 20. Salah."],
  },
  12: {
    concept: "Perbandingan berbalik nilai.",
    trick: "Beban kerja = 36 × 10 = 360.",
    steps: ["Pekerja baru = 360 ÷ 8 = 45.", "Tambahan = 45 − 36 = 9 orang."],
  },
  13: {
    concept: "Sisa beban dibagi sisa waktu efektif.",
    trick: "Waktu berhenti mengurangi waktu kerja, bukan beban.",
    steps: ["Sisa beban = 12 × (24 − 6) = 216.", "Sisa waktu = 24 − 6 − 6 = 12 hari.", "Pekerja = 216 ÷ 12 = 18.", "Tambahan = 6 pekerja."],
  },
  14: {
    concept: "Ketiga sisi segitiga sama sisi sama panjang.",
    trick: "Buat dua persamaan dari tiga sisi.",
    steps: ["4y − 3 = x + 5 = 2x + y − 2.", "Diperoleh x = 4 dan y = 3.", "Sisi = 9 cm, keliling = 27 cm.", "Jadi Benar, Salah, Benar."],
  },
  15: {
    concept: "Faktorkan suku yang sama.",
    trick: "Jumlahkan koefisien: 5 + 2 − 3 = 4.",
    steps: ["Pembilang = 4p(q + r).", "Penyebut = p(q + r).", "Hasil = 4."],
  },
  16: {
    concept: "Gabungkan suku sejenis.",
    trick: "Hati-hati: minus dikali minus menjadi plus.",
    steps: ["x/3 + y/3 − x/4 + y/2.", "x: 1/3 − 1/4 = 1/12.", "y: 1/3 + 1/2 = 5/6.", "Hasil x/12 + 5y/6."],
  },
  17: {
    concept: "\"Tidak kurang dari\" berarti ≥.",
    trick: "Sisi: x, 3x, 3x.",
    steps: ["Keliling = 7x.", "7x ≥ 105.", "x ≥ 15."],
  },
  18: {
    concept: "Luas trapesium = ½ × jumlah sisi sejajar × tinggi.",
    trick: "Selisih alas 6 dan sisi miring 10 memberi tinggi 8.",
    steps: ["PQ = 4/7 × 42 = 24 dan RS = 18. Benar.", "t = √(10² − 6²) = 8. Benar.", "Keliling = 24 + 10 + 18 + 8 = 60. Benar.", "Luas = ½ × 42 × 8 = 168, bukan 210. Salah."],
  },
  19: {
    concept: "Luas gabungan hanya mencakup sisi bagian luar.",
    trick: "Tinggi kerucut = 44 − 20 = 24; tripel 7, 24, 25.",
    steps: ["s = 25 cm. Benar.", "Selimut kerucut = π × 7 × 25 = 175π. Benar.", "Selimut tabung = 2π × 7 × 20 = 280π. Benar.", "Permukaan = 175π + 280π + 49π = 504π, bukan 553π. Salah."],
  },
  20: {
    concept: "Peluang empiris = frekuensi kejadian ÷ total percobaan.",
    trick: "Atau 1 − peluang tanpa angka (G, G).",
    steps: ["Total = 75.", "Paling sedikit satu angka = 18 + 22 + 20 = 60.", "Peluang = 60/75 = 4/5."],
  },
  21: {
    concept: "Baris ke-n berisi n bilangan ganjil berurutan.",
    trick: "Bilangan pertama baris ke-n = n² − n + 1.",
    steps: ["Baris 10 mulai 91. Benar.", "Bilangan terakhirnya 91 + 18 = 109. Benar.", "Kolom 4 = 97. Benar.", "Baris 9 terakhir = 89, bukan 87. Salah."],
  },
  22: {
    concept: "Fungsi linear V(t) = V₀ + at.",
    trick: "Debit = kenaikan volume per menit.",
    steps: ["Debit = (60 − 30) ÷ 2 = 15 liter/menit. Benar.", "V(t) = 30 + 15t. Benar.", "V(10) = 180 liter, bukan 200. Salah.", "450 = 30 + 15t memberi t = 28. Benar."],
  },
  23: {
    concept: "Gradien dua garis tegak lurus hasil kalinya −1.",
    trick: "Baca titik potong dengan sumbu.",
    steps: ["Gradien b = −3/4. Benar.", "Gradien c = 4/3, bukan 3/4. Salah.", "Garis b: 3x + 4y = −12. Benar.", "Garis c melalui (3, 0): 4x − 3y = 12. Benar."],
  },
  24: {
    concept: "Tak hingga penyelesaian berarti kedua persamaan merupakan garis yang sama.",
    trick: "Samakan konstanta: kalikan persamaan pertama dengan −5.",
    steps: ["Persamaan kedua: bx + 10y = −20.", "−5(3x − ay) = −5 × 4 menjadi −15x + 5ay = −20.", "b = −15 dan a = 2.", "a prima: Benar. b genap: Salah. 10a − b = 35: Benar."],
  },
  25: {
    concept: "Sudut pada garis sejajar: sehadap sama besar, berpelurus berjumlah 180°.",
    trick: "Semua sudut hanya bernilai 55° atau 125°.",
    steps: ["a = 125, d = 55.", "b = 55, c = 125.", "a + b = 180, c − d = 70, b + d = 110 benar.", "c − a = 0, bukan 70."],
  },
  26: {
    concept: "Segitiga kongruen: sisi di hadapan sudut yang sama besar adalah sama panjang.",
    trick: "Cocokkan sudut: A dengan P, B dengan Q, C dengan R.",
    steps: ["PQ = 6, QR = 5, PR = 8.", "Pernyataan 1, 2, dan 3 sesuai.", "AC − PQ = 2, bukan 1, sehingga pernyataan 4 salah."],
  },
  27: {
    concept: "Modus, median, rata-rata, dan kuartil dihitung dari tabel frekuensi.",
    trick: "Buat frekuensi kumulatif: 2, 5, 11, 15, 22, 25.",
    steps: ["Modus = 90, median = 80. Benar.", "Rata-rata = 1.950 ÷ 25 = 78. Benar.", "Q1 = 70 dan Q3 = 90, jangkauan interkuartil 20. Salah."],
  },
  28: {
    concept: "Rotasi 90° berlawanan arah jarum jam: (p, q) menjadi (−q, p).",
    trick: "Samakan komponen satu per satu.",
    steps: ["−q = −7 sehingga q = 7.", "p = 2, bilangan prima. Benar.", "q negatif: Salah.", "4p − q = 1: Benar."],
  },
  29: {
    concept: "Pengiriman bersamaan berulang setiap KPK hari.",
    trick: "KPK 3, 5, 8 = 120.",
    steps: ["Setiap 120 hari. Benar.", "15 Juni + 120 hari = 13 Oktober 2027, bukan 15 Oktober. Salah.", "15 Juli (30 hari): A dan B saja. Benar."],
  },
  30: {
    concept: "Ubah kalimat menjadi model matematika.",
    trick: "Keliling < 40 berarti p + l < 20.",
    steps: ["p = l + 8. Benar.", "p + l < 20, sehingga pasti juga < 40. Benar.", "(l + 8) + l < 20 memberi l < 6. Benar."],
  },
};
