import type { TkaPredictionQuestion } from "./prediksiMatematika2026";

const img = (number: number, count = 1) =>
  Array.from(
    { length: count },
    (_, index) =>
      `/tka-prediksi-paket-5/q${String(number).padStart(2, "0")}-${String(index + 1).padStart(2, "0")}.png`,
  );

export const tkaPrediksiMatematika2026Paket5: TkaPredictionQuestion[] = [
  {
    kind: "single",
    number: 1,
    prompt:
      "Bu Ratna ditawari sebidang tanah berukuran 38 m × 21 m dengan harga Rp1.980.000 per meter persegi. Perkiraan harga seluruh tanah yang paling mendekati adalah …",
    options: ["1,2 miliar rupiah", "1,6 miliar rupiah", "2,5 miliar rupiah", "900 juta rupiah"],
    answer: 1,
    explanation:
      "Luas tanah = 38 × 21 = 798 m². Harganya Rp1.580.040.000, paling dekat dengan Rp1,6 miliar.",
  },
  {
    kind: "true-false",
    number: 2,
    prompt:
      "Andi berdiri di dermaga yang tingginya sama dengan permukaan laut. Bayu berada di puncak menara pantai, sedangkan Candra sedang menyelam. Tentukan Benar atau Salah.",
    statements: [
      "Ketinggian posisi Andi dinyatakan dengan 0 m.",
      "Ketinggian posisi Bayu dinyatakan dengan bilangan bulat positif.",
      "Dalam bilangan bulat, posisi Candra lebih tinggi daripada posisi Bayu.",
    ],
    answers: [true, true, false],
    explanation:
      "Permukaan laut dinyatakan 0, posisi di atasnya positif, dan posisi di bawah permukaan laut negatif.",
  },
  {
    kind: "true-false",
    number: 3,
    prompt:
      "Dani membeli Paket X berisi 8 GB. Ia memakai 25% kuota untuk media sosial, 2,6 GB untuk menonton video, 2/5 GB untuk pesan singkat, dan sisanya untuk gim. Tentukan Benar atau Salah.",
    statements: [
      "Kuota untuk gim adalah 3/8 bagian.",
      "Kuota untuk gim sebanyak 2,5 GB.",
      "Kuota terbanyak dipakai untuk gim.",
    ],
    answers: [true, false, true],
    explanation:
      "Media sosial memakai 2 GB dan pesan singkat 0,4 GB. Sisa untuk gim = 8 − 2 − 2,6 − 0,4 = 3 GB, yaitu 3/8 dari kuota.",
    images: img(3),
  },
  {
    kind: "single",
    number: 4,
    prompt:
      "Gaji Wulan dipakai 1/5 bagian untuk sewa kos. Dari sisanya, 1/4 untuk makan. Dari sisa berikutnya, 1/3 dikirim ke orang tua. Sisa terakhir ditabung. Bagian gaji yang ditabung adalah …",
    options: ["1/5", "3/10", "2/5", "1/2"],
    answer: 2,
    explanation:
      "Setelah sewa tersisa 4/5. Setelah makan tersisa 3/4 dari 4/5, lalu setelah mengirim uang tersisa 2/3 dari jumlah itu. Jadi tabungan = 4/5 × 3/4 × 2/3 = 2/5.",
  },
  {
    kind: "single",
    number: 5,
    prompt:
      "Urutan bilangan 0,6; 3/4; 5/8; dan 7% dari yang terkecil adalah …",
    options: [
      "0,6; 5/8; 3/4; 7%",
      "7%; 0,6; 5/8; 3/4",
      "7%; 5/8; 0,6; 3/4",
      "3/4; 5/8; 0,6; 7%",
    ],
    answer: 1,
    explanation: "Dalam desimal, nilainya berturut-turut 0,6; 0,75; 0,625; dan 0,07.",
  },
  {
    kind: "single",
    number: 6,
    prompt: "Hasil dari (−2)⁴ + (−2)³ + (−2)² + (−2)¹ + (−2)⁰ adalah …",
    options: ["−31", "11", "15", "31"],
    answer: 1,
    explanation: "Hitung setiap pangkat: 16 − 8 + 4 − 2 + 1 = 11.",
  },
  {
    kind: "multiple",
    number: 7,
    prompt:
      "Pada peta, jarak kota K–L 8 cm, K–M 14 cm, dan L–M 17 cm. Jarak sebenarnya K–L adalah 40 km. Pilih semua jawaban yang benar.",
    options: [
      "Skala peta 1 : 500.000.",
      "Jarak sebenarnya K–M 70 km.",
      "Jarak sebenarnya L–M 80 km.",
      "Selisih jarak sebenarnya L–M dan K–L 45 km.",
    ],
    answers: [0, 1, 3],
    explanation:
      "40 km ÷ 8 cm menghasilkan skala 1 : 500.000. Maka K–M = 70 km dan L–M = 85 km; selisih L–M dan K–L adalah 45 km.",
  },
  {
    kind: "true-false",
    number: 8,
    prompt:
      "Harga beras dinyatakan dengan Rp144.000 per 12 kg. Tentukan Benar atau Salah.",
    statements: [
      "Harga satuannya Rp12.000/kg.",
      "Laju tersebut ekuivalen dengan Rp60.000/5 kg.",
      "Harga 35 kg beras Rp400.000.",
    ],
    answers: [true, true, false],
    explanation:
      "Harga per kilogram = Rp144.000 ÷ 12 = Rp12.000. Lima kilogram berharga Rp60.000 dan 35 kg berharga Rp420.000.",
  },
  {
    kind: "true-false",
    number: 9,
    prompt:
      "Diketahui pertidaksamaan 3(2x + 4) − 5 < −2(x − 3) + 13. Tentukan Benar atau Salah.",
    statements: [
      "Batas nilainya x < 1½.",
      "Bilangan bulat terbesar yang memenuhi adalah 1.",
      "Nilai x terkecil yang memenuhi adalah 1½.",
    ],
    answers: [true, true, false],
    explanation:
      "Pertidaksamaan setara dengan 6x + 7 < −2x + 19, sehingga 8x < 12 atau x < 1½. Tidak ada nilai terkecil karena himpunan penyelesaian tak berbatas ke bawah.",
  },
  {
    kind: "multiple",
    number: 10,
    prompt:
      "Pada tahun 2026, jumlah usia Paman dan dua kali usia Kakak adalah 56 tahun. Selisih usia mereka 20 tahun, dan Paman lebih tua. Pilih semua jawaban yang benar.",
    options: [
      "Usia Paman 32 tahun.",
      "Usia Kakak 12 tahun.",
      "Paman lahir pada tahun 1996.",
      "Kakak lahir pada tahun 2014.",
    ],
    answers: [0, 1, 3],
    explanation:
      "Jika usia Paman p dan Kakak k, p + 2k = 56 serta p − k = 20. Diperoleh p = 32 dan k = 12. Tahun lahir mereka 1994 dan 2014.",
  },
  {
    kind: "true-false",
    number: 11,
    prompt:
      "Ibu memakai habis 4 kg terigu dan 5 kg gula. Satu adonan kue A memerlukan 200 g terigu dan 100 g gula; kue B memerlukan 100 g terigu dan 200 g gula. Satu adonan menghasilkan satu kue. Harga kue A Rp30.000 dan kue B Rp20.000. Tentukan Benar atau Salah.",
    statements: [
      "Ibu membuat 10 kue A.",
      "Total kue yang dibuat 40 buah.",
      "Total penjualan Rp700.000.",
    ],
    answers: [true, false, true],
    explanation:
      "Misalkan banyak adonan A dan B berturut-turut a dan b. Dari bahan diperoleh 2a + b = 40 dan a + 2b = 50, sehingga a = 10 dan b = 20. Total kue 30 dan penjualan Rp700.000.",
  },
  {
    kind: "single",
    number: 12,
    prompt: "Hasil pengurangan 7mn − 9 oleh 4 + 2mn adalah …",
    options: ["5mn − 13", "5mn − 5", "9mn − 5", "9mn − 13"],
    answer: 0,
    explanation: "(7mn − 9) − (4 + 2mn) = 7mn − 9 − 4 − 2mn = 5mn − 13.",
  },
  {
    kind: "multiple",
    number: 13,
    prompt:
      "Perhatikan grafik tarif pengiriman barang. Pola garis berlaku juga untuk jarak yang lebih jauh. Pilih semua jawaban yang benar.",
    options: [
      "Kenaikan tarif setiap 1 km adalah Rp4.000.",
      "Konstanta fungsi tarif adalah Rp3.000.",
      "Tarif untuk 10 km Rp43.000.",
      "Tarif untuk 21 km Rp90.000.",
    ],
    answers: [0, 1, 2],
    explanation:
      "Kenaikan dari 2 km ke 4 km adalah Rp8.000, jadi gradien Rp4.000/km. Fungsi tarifnya f(x) = 4.000x + 3.000; f(10) = Rp43.000 dan f(21) = Rp87.000.",
    images: img(13),
  },
  {
    kind: "multiple",
    number: 14,
    prompt:
      "Perhatikan diagram Cartesius relasi dari himpunan X ke himpunan Y. Pilih semua jawaban yang benar.",
    options: [
      "Relasinya adalah “faktor dari”.",
      "Domain = {2, 3, 5}.",
      "Kodomain = {4, 6, 9, 10}.",
      "Range = {4, 6, 10}.",
    ],
    answers: [0, 1, 2],
    explanation:
      "Titik-titiknya (2,4), (2,6), (2,10), (3,6), (3,9), dan (5,10). Setiap nilai X merupakan faktor dari pasangannya; domain dan kodomain seperti pada diagram, sedangkan range juga memuat 9.",
    images: img(14),
  },
  {
    kind: "true-false",
    number: 15,
    prompt:
      "Sebuah bola dijatuhkan dari ketinggian 8 m. Setiap memantul, tingginya menjadi setengah dari tinggi sebelumnya. Tentukan Benar atau Salah.",
    statements: [
      "Tinggi pantulan ke-2 adalah 2 m.",
      "Tinggi pantulan ke-4 adalah seperdelapan tinggi awal.",
      "Panjang lintasan sampai bola jatuh kembali setelah pantulan ke-4 adalah 23 m.",
    ],
    answers: [true, false, true],
    explanation:
      "Tinggi pantulan berturut-turut adalah 4, 2, 1, dan 0,5 m. Lintasan sampai kembali ke tanah setelah pantulan ke-4 ialah 8 + 2(4 + 2 + 1 + 0,5) = 23 m.",
  },
  {
    kind: "true-false",
    number: 16,
    prompt:
      "Atap pendopo berbentuk limas dengan alas persegi 10 m × 10 m dan tinggi 12 m. Tentukan Benar atau Salah.",
    statements: [
      "Luas alas atap 100 m².",
      "Luas genting minimum yang menutup sisi tegak 260 m².",
      "Volume ruang atap 1.200 m³.",
    ],
    answers: [true, true, false],
    explanation:
      "Tinggi sisi tegak = √(12² + 5²) = 13 m. Luas selimut = 4 × ½ × 10 × 13 = 260 m². Volume limas = ⅓ × 100 × 12 = 400 m³.",
  },
  {
    kind: "true-false",
    number: 17,
    prompt:
      "Pada gambar, titik B, C, dan D segaris. Tentukan Benar atau Salah.",
    statements: [
      "Nilai x adalah 15.",
      "Besar ∠BAC adalah 40°.",
      "Besar ∠ACD adalah 95°.",
    ],
    answers: [true, true, false],
    explanation:
      "Sudut luar di C sama dengan jumlah dua sudut dalam tak berdekatan: 5x + 10 = (2x + 10) + (x + 30), sehingga x = 15. Maka ∠BAC = 40° dan ∠ACD = 85°.",
    images: img(17),
  },
  {
    kind: "multiple",
    number: 18,
    prompt:
      "Pengamatan dari Menara Suar: petugas berada 120 m di atas permukaan laut. Kapal A dan B berada pada satu garis lurus di sisi menara yang sama. Jarak pandang ke kapal A 130 m dan ke kapal B 200 m. Pilih semua jawaban yang benar.",
    options: [
      "Jarak kaki menara ke kapal A 50 m.",
      "Jarak kaki menara ke kapal B 160 m.",
      "Jarak kapal A dan B 110 m.",
      "Jarak menara ke kapal B empat kali jarak menara ke kapal A.",
    ],
    answers: [0, 1, 2],
    explanation:
      "Dengan Teorema Pythagoras, jarak mendatar ke A = √(130² − 120²) = 50 m, dan ke B = √(200² − 120²) = 160 m. Jarak kedua kapal 110 m, sedangkan 160 bukan empat kali 50.",
    images: img(18),
  },
  {
    kind: "true-false",
    number: 19,
    prompt:
      "Berdasarkan informasi Menara Suar: jarak mendatar menara ke kapal A 50 m dan ke kapal B 160 m. Kecepatan kapal A 25 m/menit dan kapal B 64 m/menit. Tentukan Benar atau Salah.",
    statements: [
      "Kapal A tiba 30 detik lebih cepat daripada kapal B.",
      "Dengan kecepatan 20 m/menit, kapal A tiba dalam 2 menit 30 detik.",
      "Dengan kecepatan 80 m/menit, kapal B tiba dalam 2 menit 24 detik.",
    ],
    answers: [true, true, false],
    explanation:
      "Waktu awal A = 50/25 = 2 menit dan B = 160/64 = 2,5 menit, selisih 30 detik. Jika kecepatan A 20 m/menit, waktunya 2,5 menit; jika B 80 m/menit, waktunya 2 menit.",
  },
  {
    kind: "single",
    number: 20,
    prompt:
      "Kapal B bergerak 40 m mendekati menara. Jika tinggi petugas 120 m dan jarak mendatar awal menara ke kapal B 160 m, jarak petugas ke kapal B sekarang sekitar … (√2 = 1,41).",
    options: ["150 m", "169 m", "180 m", "200 m"],
    answer: 1,
    explanation:
      "Jarak mendatar baru = 160 − 40 = 120 m. Jarak pandang = √(120² + 120²) = 120√2 ≈ 169 m.",
  },
  {
    kind: "single",
    number: 21,
    prompt:
      "Trapesium ABCD memiliki AB ∥ CD, AB = 10 cm, dan CD = 20 cm. Titik Q pada AD dan P pada BC sehingga PQ ∥ AB dan AQ : QD = 2 : 3. Panjang PQ adalah …",
    options: ["12 cm", "14 cm", "15 cm", "16 cm"],
    answer: 1,
    explanation:
      "Q berada 2/5 bagian dari A menuju D. Panjang ruas sejajar berubah linier dari 10 cm menjadi 20 cm, sehingga PQ = 10 + 2/5(20 − 10) = 14 cm.",
  },
  {
    kind: "multiple",
    number: 22,
    prompt:
      "Pada segitiga ABC dan PQR diketahui AB = PQ, BC = QR, dan ∠B = ∠Q. Pilih semua jawaban yang benar.",
    options: [
      "Segitiga ABC dan PQR kongruen.",
      "∠A = ∠P.",
      "∠C = ∠P.",
      "AC = PR.",
    ],
    answers: [0, 1, 3],
    explanation:
      "Dua sisi dan sudut apit yang bersesuaian sama, maka segitiga kongruen dengan korespondensi A↔P, B↔Q, C↔R. Jadi ∠A = ∠P dan AC = PR.",
  },
  {
    kind: "true-false",
    number: 23,
    prompt:
      "Pak Arif mengolah lahan belakang rumahnya. ABDE berbentuk persegi panjang, BD ⟂ DC, BD = DC = 14 m, BC = 14√2 m, dan AB = 7 m. Setengah lingkaran berdiameter AE menjadi kolam, sedangkan bagian lainnya ditanami sayuran. Gunakan π = 22/7. Tentukan Benar atau Salah.",
    statements: [
      "Diameter setengah lingkaran sama dengan panjang DC.",
      "Jari-jari setengah lingkaran sama dengan panjang AB.",
      "Luas daerah sayuran sama dengan dua kali luas kolam.",
    ],
    answers: [true, true, false],
    explanation:
      "AE = BD = 14 m = DC, sehingga jari-jari kolam 7 m = AB. Luas kolam 77 m², sedangkan luas sayuran 119 m², bukan 154 m².",
    images: img(23, 2),
  },
  {
    kind: "multiple",
    number: 24,
    prompt:
      "Pada lahan Pak Arif, ABDE berbentuk persegi panjang dengan BD = DC = 14 m dan AB = 7 m. Setengah lingkaran berdiameter AE menjadi kolam (π = 22/7). Pilih semua jawaban yang benar.",
    options: [
      "Jari-jari kolam 7 m.",
      "Panjang EC = 21 m.",
      "Luas kolam 154 m².",
      "Panjang busur kolam 22 m.",
    ],
    answers: [0, 1, 3],
    explanation:
      "Jari-jari kolam = 7 m. EC = ED + DC = AB + DC = 7 + 14 = 21 m. Luas kolam setengah lingkaran = 77 m², dan panjang busur setengah lingkaran = πr = 22 m.",
    images: ["/tka-prediksi-paket-5/q23-02.png"],
  },
  {
    kind: "single",
    number: 25,
    prompt:
      "Pada lahan Pak Arif, ABDE berbentuk persegi panjang dengan BD = DC = 14 m dan AB = 7 m. Setengah lingkaran berdiameter AE menjadi kolam (π = 22/7). Luas daerah yang ditanami sayuran adalah …",
    options: ["98 m²", "119 m²", "154 m²", "196 m²"],
    answer: 1,
    explanation:
      "Luas daerah gabungan = luas persegi panjang ABDE + luas segitiga BDC − luas kolam. Hasilnya 7×14 + ½×14×14 − ½×(22/7)×7² = 98 + 98 − 77 = 119 m².",
    images: ["/tka-prediksi-paket-5/q23-02.png"],
  },
  {
    kind: "multiple",
    number: 26,
    prompt:
      "Persegi ABCD memiliki titik A(2, 1), B(5, 1), dan C(5, 4). Pilih semua jawaban yang benar.",
    options: [
      "Translasi (−4, 3) membawa D ke (−2, 7).",
      "Rotasi B 90° searah jarum jam berpusat (2, 2) menghasilkan (1, −1).",
      "Pencerminan terhadap y = x mengubah ABCD menjadi persegi panjang bukan persegi.",
      "Dilatasi [O, 2] membuat luasnya menjadi 4 kali luas semula.",
    ],
    answers: [0, 1, 3],
    explanation:
      "Titik D = (2,4), sehingga translasi menghasilkan (−2,7). Rotasi B: vektor relatif (3,−1) berubah menjadi (−1,−3), jadi titik bayangannya (1,−1). Refleksi mempertahankan bentuk persegi; dilatasi faktor 2 mengalikan luas dengan 4.",
  },
  {
    kind: "true-false",
    number: 27,
    prompt:
      "Tabel nilai ulangan berikut memiliki rata-rata 79. Tentukan Benar atau Salah.",
    table: {
      headers: ["Nilai", "60", "70", "80", "90", "100"],
      rows: [["Frekuensi", "2", "5", "x", "3", "2"]],
    },
    statements: [
      "Banyak siswa bernilai 80 adalah 8 orang.",
      "Median data tersebut 75.",
      "Jangkauan data tersebut 40.",
    ],
    answers: [true, false, true],
    explanation:
      "Persamaan rata-rata (940 + 80x)/(12 + x) = 79 memberi x = 8. Ada 20 data; posisi ke-10 dan ke-11 bernilai 80, jadi median 80. Jangkauan = 100 − 60 = 40.",
  },
  {
    kind: "multiple",
    number: 28,
    prompt:
      "Prisma ABC.FED beralas segitiga siku-siku di B dengan AB = 12 cm, BC = 5 cm, dan tinggi prisma 20 cm. Pilih semua jawaban yang benar.",
    options: [
      "Luas alas prisma 30 cm².",
      "Luas seluruh sisi tegak 600 cm².",
      "Volume prisma 600 cm³.",
      "Luas permukaan prisma 630 cm².",
    ],
    answers: [0, 1, 2],
    explanation:
      "Sisi miring alas AC = 13 cm. Luas alas = ½×12×5 = 30 cm². Luas sisi tegak = (12+5+13)×20 = 600 cm²; volume = 30×20 = 600 cm³ dan luas permukaan = 600+2×30 = 660 cm².",
    images: img(28),
  },
  {
    kind: "true-false",
    number: 29,
    prompt:
      "Survei hobi kepada 50 siswa menghasilkan data berikut. Tentukan Benar atau Salah.",
    table: {
      headers: ["Hobi", "Jumlah siswa"],
      rows: [
        ["Membaca", "8"],
        ["Olahraga", "21"],
        ["Musik", "14"],
        ["Menggambar", "7"],
      ],
    },
    statements: [
      "Pertanyaan survei yang sesuai: “Apa hobi yang paling kamu sukai?”",
      "Persentase siswa yang berhobi olahraga 42%.",
      "Jika 50% penggemar membaca beralih ke olahraga, penggemar olahraga menjadi 24 siswa.",
    ],
    answers: [true, true, false],
    explanation:
      "Pertanyaan tersebut sesuai untuk mengelompokkan hobi. Persentase olahraga = 21/50 × 100% = 42%. Setengah dari 8 siswa adalah 4, sehingga jumlah penggemar olahraga menjadi 21+4=25.",
  },
  {
    kind: "multiple",
    number: 30,
    prompt:
      "Sebuah dadu dilempar 60 kali dengan frekuensi mata dadu 1 sampai 6 berturut-turut 9, 12, 11, 10, 8, dan 10. Pilih semua jawaban yang benar.",
    options: [
      "Frekuensi relatif mata dadu 2 adalah 1/5.",
      "Frekuensi relatif mata dadu lebih dari 3 adalah 1/2.",
      "Peluang muncul mata dadu 3 pada setiap lemparan 1/6.",
      "Frekuensi harapan mata dadu prima dalam 60 lemparan 30 kali.",
    ],
    answers: [0, 2, 3],
    explanation:
      "Frekuensi relatif mata 2 = 12/60 = 1/5. Frekuensi relatif hasil lebih dari 3 = (10+8+10)/60 = 28/60 = 7/15. Peluang teoretis mata 3 adalah 1/6; peluang mata prima (2, 3, 5) = 3/6, sehingga frekuensi harapan = 30.",
  },
];
