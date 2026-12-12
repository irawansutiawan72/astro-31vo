import type { TkaPredictionQuestion } from "./prediksiMatematika2026";

const image = (name: string) => `/tka-try-out-paket-6/${name}.png`;

export const tryOut6QuestionsSource: TkaPredictionQuestion[] = [
  {
    kind: "single",
    number: 1,
    prompt: "Hasil dari 18 + 6 × (−5) − 42 : (−7) adalah ....",
    options: ["−18", "−6", "6", "18"],
    answer: 1,
    explanation:
      "Kerjakan perkalian dan pembagian terlebih dahulu: 18 + (−30) − (−6) = −6.",
  },
  {
    kind: "single",
    number: 2,
    prompt:
      "Operasi “#” berarti kalikan bilangan pertama dengan dua, kemudian kurangkan hasilnya dengan tiga kali bilangan kedua. Hasil dari 4 # (−2 # 3) adalah ....",
    options: ["19", "31", "47", "59"],
    answer: 2,
    explanation:
      "−2 # 3 = 2(−2) − 3(3) = −13. Maka 4 # (−13) = 2(4) − 3(−13) = 47.",
  },
  {
    kind: "true-false",
    number: 3,
    prompt:
      "Jika a = −4, b = 6, dan c = −3, tentukan Benar atau Salah untuk setiap pernyataan berikut!",
    statements: [
      "Nilai ab + c² − b adalah −18.",
      "Nilai a(b − c) + 2bc adalah −72.",
      "Selisih dari 2abc dengan (a − b) adalah 134.",
    ],
    answers: [false, true, false],
    explanation:
      "ab + c² − b = −21, a(b − c) + 2bc = −72, dan 2abc − (a − b) = 154. Jadi pernyataannya Salah, Benar, Salah.",
  },
  {
    kind: "multiple",
    number: 4,
    prompt:
      "Pak Anto membeli 50 kg jeruk seharga Rp19.000 per kilogram dan membayar ongkos angkut Rp50.000. Sebanyak 5 kg jeruk busuk. Sisa jeruk dijual Rp24.000 per kilogram. Pilih semua pernyataan yang benar!",
    options: [
      "Modal total Pak Anto adalah Rp950.000.",
      "Hasil penjualan jeruk yang tidak busuk adalah Rp1.080.000.",
      "Persentase keuntungan Pak Anto adalah 10%.",
      "Jika semua jeruk terjual dengan harga yang sama, keuntungannya Rp200.000.",
    ],
    answers: [1, 3],
    explanation:
      "Modal termasuk ongkos angkut adalah Rp1.000.000. Penjualan 45 kg menghasilkan Rp1.080.000, jadi keuntungan 8%. Jika semua 50 kg terjual, pendapatan Rp1.200.000 dan keuntungan Rp200.000.",
  },
  {
    kind: "true-false",
    number: 5,
    prompt:
      "Dinda membeli sepatu. Sepatu seharga Rp250.000 mendapat diskon 20%, lalu diskon tambahan 10% dari harga setelah diskon pertama. Tentukan Benar atau Salah!",
    statements: [
      "Harga sepatu setelah diskon pertama adalah Rp200.000.",
      "Total diskon Dinda adalah 30% sehingga ia membayar Rp175.000.",
      "Dinda menghemat Rp70.000 dari harga semula.",
    ],
    answers: [true, false, true],
    explanation:
      "Setelah diskon pertama, harga menjadi Rp200.000. Diskon kedua adalah Rp20.000 sehingga harga akhir Rp180.000 (total diskon 28%), dan penghematannya Rp70.000.",
  },
  {
    kind: "single",
    number: 6,
    prompt:
      "Untuk mengecat dinding seluas 48 m² diperlukan 6 liter cat. Banyak cat yang diperlukan untuk mengecat dinding seluas 120 m² adalah ....",
    options: ["15 liter", "18 liter", "20 liter", "24 liter"],
    answer: 0,
    explanation:
      "Perbandingan luasnya 120 : 48 = 2,5, sehingga cat yang diperlukan 2,5 × 6 = 15 liter.",
  },
  {
    kind: "multiple",
    number: 7,
    prompt:
      "Perhatikan peta skema berikut. Dimas berkendara dari Kota K ke Kota N melalui Kota L, sedangkan Sari melalui Kota M. Jarak antarkota pada peta ditunjukkan pada gambar. Pilih semua pernyataan yang benar!",
    images: [image("q07")],
    options: [
      "Jarak tempuh yang dilalui Dimas adalah 210 km.",
      "Jarak tempuh yang dilalui Sari adalah 190 km.",
      "Selisih jarak tempuh Dimas dan Sari adalah 30 km.",
      "Jika kecepatan keduanya sama, perbandingan waktu Dimas dan Sari adalah 6 : 7.",
    ],
    answers: [0, 2],
    explanation:
      "Skala peta 1 cm = 15 km. Dimas menempuh (6 + 8) × 15 = 210 km dan Sari (5 + 7) × 15 = 180 km. Selisihnya 30 km; perbandingan waktu mereka 210 : 180 = 7 : 6.",
  },
  {
    kind: "true-false",
    number: 8,
    prompt:
      "Dina memperbesar foto berukuran 8 cm × 6 cm sehingga panjangnya 24 cm. Foto hasil pembesaran sebangun dengan foto semula. Tentukan Benar atau Salah!",
    images: [image("q08")],
    statements: [
      "Lebar foto yang sudah diperbesar adalah 16 cm.",
      "Perbandingan luas foto sebelum dan sesudah diperbesar adalah 1 : 9.",
      "Jika foto baru diberi bingkai selebar 2 cm pada setiap sisi, luas bingkai adalah 184 cm².",
    ],
    answers: [false, true, true],
    explanation:
      "Faktor pembesaran 24 : 8 = 3, sehingga lebarnya 18 cm. Perbandingan luasnya 1 : 9. Luas bingkai = (28 × 22) − (24 × 18) = 184 cm².",
  },
  {
    kind: "single",
    number: 9,
    prompt:
      "Pembangunan jembatan direncanakan selesai dalam 20 hari oleh 12 pekerja. Setelah 5 hari bekerja, proyek berhenti selama 5 hari karena hujan. Agar selesai tepat waktu, berapa tambahan pekerja yang diperlukan?",
    options: ["3 pekerja", "4 pekerja", "5 pekerja", "6 pekerja"],
    answer: 3,
    explanation:
      "Total pekerjaan 12 × 20 = 240 hari-orang. Dalam 5 hari terselesaikan 60 hari-orang, sehingga tersisa 180 hari-orang untuk 10 hari. Diperlukan 18 pekerja, atau tambahan 6 pekerja.",
  },
  {
    kind: "single",
    number: 10,
    prompt:
      "Tangga sepanjang 17 m disandarkan pada dinding. Jarak kaki tangga ke dinding mula-mula 8 m, lalu digeser menjauh sehingga jaraknya menjadi 15 m. Ujung atas tangga turun sejauh ....",
    images: [image("q10")],
    options: ["5 m", "6 m", "7 m", "8 m"],
    answer: 2,
    explanation:
      "Tinggi awal = √(17² − 8²) = 15 m. Tinggi setelah digeser = √(17² − 15²) = 8 m. Ujung atas turun 15 − 8 = 7 m.",
  },
  {
    kind: "true-false",
    number: 11,
    prompt:
      "Sebuah persegi panjang memiliki panjang 24 cm dan lebar 10 cm. Tentukan Benar atau Salah!",
    statements: [
      "Panjang diagonal persegi panjang tersebut adalah 26 cm.",
      "Keliling persegi panjang tersebut adalah 70 cm.",
      "Segitiga dengan panjang sisi 7 cm, 24 cm, dan 26 cm adalah segitiga siku-siku.",
    ],
    answers: [true, false, false],
    explanation:
      "Diagonalnya √(24² + 10²) = 26 cm. Kelilingnya 2(24 + 10) = 68 cm. Karena 7² + 24² = 625, bukan 26², segitiga tersebut tidak siku-siku.",
  },
  {
    kind: "multiple",
    number: 12,
    prompt:
      "Perhatikan trapesium siku-siku ABCD berikut. Diketahui AB + CD = 40 cm, AB : CD = 3 : 2, dan BC = 17 cm. Pilih semua pernyataan yang benar!",
    images: [image("q12")],
    options: [
      "Panjang AB dan CD adalah 24 cm dan 16 cm.",
      "Tinggi trapesium tersebut adalah 16 cm.",
      "Keliling trapesium ABCD adalah 72 cm.",
      "Luas trapesium ABCD adalah 320 cm².",
    ],
    answers: [0, 2],
    explanation:
      "Dari jumlah dan perbandingan, AB = 24 cm dan CD = 16 cm. Selisihnya 8 cm, jadi tinggi = √(17² − 8²) = 15 cm. Kelilingnya 72 cm dan luasnya 300 cm².",
  },
  {
    kind: "single",
    number: 13,
    prompt:
      "Ani membeli 3 mangkuk bakso dan 2 gelas es teh seharga Rp56.000. Budi membeli 2 mangkuk bakso dan 3 gelas es teh seharga Rp49.000. Harga 4 mangkuk bakso dan 5 gelas es teh adalah ....",
    options: ["Rp84.000", "Rp91.000", "Rp98.000", "Rp105.000"],
    answer: 1,
    explanation:
      "Dari sistem persamaan diperoleh harga bakso Rp14.000 dan es teh Rp7.000. Maka 4 × Rp14.000 + 5 × Rp7.000 = Rp91.000.",
  },
  {
    kind: "true-false",
    number: 14,
    prompt:
      "Perhatikan gambar persegi panjang berikut. Tentukan Benar atau Salah untuk setiap pernyataan!",
    images: [image("q14")],
    statements: [
      "Nilai x yang memenuhi adalah 4.",
      "Nilai y yang memenuhi adalah 3.",
      "Keliling persegi panjang tersebut adalah 62 cm.",
    ],
    answers: [false, false, true],
    explanation:
      "Dari gambar diperoleh x + 3y = 17 dan 2x + y = 14, sehingga x = 5 dan y = 4. Sisi-sisinya 17 cm dan 14 cm, jadi kelilingnya 62 cm.",
  },
  {
    kind: "single",
    number: 15,
    prompt:
      "Misalkan p dan q bilangan real sehingga sistem 3x + py = 12 dan qx + 4y = 16 mempunyai tak hingga banyak solusi (x, y). Nilai p + q adalah ....",
    options: ["7", "8", "9", "10"],
    answer: 0,
    explanation:
      "Agar kedua persamaan mewakili garis yang sama, perbandingan koefisiennya 12/16 = 3/4. Maka q = 4 dan p = 3, sehingga p + q = 7.",
  },
  {
    kind: "multiple",
    number: 16,
    prompt:
      "Grafik menunjukkan volume air dalam kolam yang dikuras. Volume setelah t menit dinyatakan V(t) = V₀ − at. Pilih semua pernyataan yang benar!",
    images: [image("q16")],
    options: [
      "Volume air mula-mula dalam kolam adalah 600 liter.",
      "Debit air yang keluar dari pipa adalah 30 liter/menit.",
      "Rumus volume air setelah t menit adalah V(t) = 600 − 20t.",
      "Setelah pipa dibuka selama 25 menit, tersisa 150 liter air.",
    ],
    answers: [0, 2],
    explanation:
      "Grafik menunjukkan V₀ = 600 liter dan volume menjadi 0 pada menit ke-30, sehingga debitnya 20 liter/menit. Rumusnya V(t) = 600 − 20t dan V(25) = 100 liter.",
  },
  {
    kind: "multiple",
    number: 17,
    prompt:
      "Diketahui garis a sejajar dengan garis b, sedangkan garis c memotong keduanya seperti pada gambar. Pilih semua pernyataan yang benar!",
    images: [image("q17")],
    options: [
      "Gradien garis b adalah −2.",
      "Persamaan garis a adalah y = 2x + 2.",
      "Garis c memotong garis a di titik (1, 4).",
      "Persamaan garis c adalah y = x + 5.",
    ],
    answers: [1, 2],
    explanation:
      "Garis b bergradien 2 dan garis a sejajar dengannya, dengan persamaan y = 2x + 2. Garis c adalah y = −x + 5; perpotongannya dengan a adalah (1, 4).",
  },
  {
    kind: "true-false",
    number: 18,
    prompt:
      "Titik B(p, q) direfleksikan terhadap sumbu X, kemudian ditranslasikan oleh (3, −2), sehingga bayangannya B′(7, −5). Tentukan Benar atau Salah!",
    statements: [
      "q adalah bilangan prima.",
      "p adalah bilangan genap.",
      "2p − q = 6.",
    ],
    answers: [true, true, false],
    explanation:
      "Bayangan akhirnya (p + 3, −q − 2) = (7, −5), sehingga p = 4 dan q = 3. Jadi q prima, p genap, dan 2p − q = 5, bukan 6.",
  },
  {
    kind: "multiple",
    number: 19,
    prompt:
      "Segitiga A′B′C′ merupakan bayangan segitiga ABC hasil transformasi seperti pada gambar. Pilih semua pernyataan yang benar!",
    images: [image("q19")],
    options: [
      "Segitiga A′B′C′ diperoleh dari rotasi 90° searah jarum jam terhadap titik asal.",
      "Koordinat titik C′ adalah (−3, 1).",
      "Luas segitiga A′B′C′ adalah 6 satuan luas.",
      "Jika A′B′C′ ditranslasikan oleh (4, −3), bayangan titik B′ adalah (3, 1).",
    ],
    answers: [1, 3],
    explanation:
      "Transformasinya adalah rotasi 90° berlawanan arah jarum jam. Koordinat C′ = (−3, 1), luas segitiga 3 satuan luas, dan B′(−1, 4) setelah translasi menjadi (3, 1).",
  },
  {
    kind: "multiple",
    number: 20,
    prompt:
      "Roda spin dibagi menjadi 10 juring sama besar bernomor 1 sampai 10. Pilih semua pernyataan yang benar!",
    images: [image("q20")],
    options: [
      "Peluang muncul bilangan genap adalah 1/2.",
      "Peluang muncul bilangan prima adalah 3/10.",
      "Jika roda diputar 200 kali, harapan muncul bilangan kurang dari 4 adalah 60 kali.",
      "Peluang muncul bilangan kelipatan 3 sama dengan peluang muncul bilangan kelipatan 5.",
    ],
    answers: [0, 2],
    explanation:
      "Ada 5 bilangan genap dari 10, sehingga peluangnya 1/2. Bilangan kurang dari 4 ada 3, maka frekuensi harapannya 3/10 × 200 = 60. Peluang prima 4/10 dan peluang kelipatan 3 tidak sama dengan kelipatan 5.",
  },
  {
    kind: "single",
    number: 21,
    prompt:
      "Rani melambungkan sebuah dadu 50 kali dan mencatat hasilnya pada tabel. Frekuensi relatif muncul mata dadu bilangan prima adalah ....",
    table: {
      headers: ["Mata dadu", "Frekuensi"],
      rows: [
        ["1", "6"],
        ["2", "12"],
        ["3", "9"],
        ["4", "7"],
        ["5", "9"],
        ["6", "7"],
      ],
    },
    options: ["1/5", "2/5", "1/2", "3/5"],
    answer: 3,
    explanation:
      "Mata dadu prima adalah 2, 3, dan 5. Frekuensinya 12 + 9 + 9 = 30, sehingga frekuensi relatifnya 30/50 = 3/5.",
  },
  {
    kind: "true-false",
    number: 22,
    prompt:
      "Perhatikan diagram hasil ulangan IPA siswa kelas IX C. Tentukan Benar atau Salah untuk setiap pernyataan!",
    images: [image("q22")],
    statements: [
      "Nilai modus lebih kecil dari nilai median.",
      "Nilai rata-rata dari data tersebut adalah 76.",
      "Jangkauan antarkuartil dari data tersebut adalah 20.",
    ],
    answers: [true, true, false],
    explanation:
      "Modus data adalah 70 dan mediannya 75. Rata-ratanya 1.520/20 = 76. Kuartil bawah 70 dan kuartil atas 85, sehingga jangkauan antarkuartilnya 15.",
  },
  {
    kind: "multiple",
    number: 23,
    prompt:
      "Sebanyak 120 siswa memilih satu kegiatan ekstrakurikuler olahraga. Hasilnya disajikan pada diagram lingkaran. Pilih semua pernyataan yang benar!",
    images: [image("q23")],
    options: [
      "Banyak siswa yang memilih voli adalah 30 siswa.",
      "Besar sudut juring untuk renang adalah 36°.",
      "Selisih banyak siswa yang memilih futsal dan badminton adalah 10 siswa.",
      "Banyak siswa yang memilih basket atau renang adalah 32 siswa.",
    ],
    answers: [0, 1],
    explanation:
      "Voli dipilih 25% × 120 = 30 siswa. Sudut renang adalah 10% × 360° = 36°. Selisih futsal dan badminton adalah 12 siswa, sedangkan basket dan renang berjumlah 30 siswa.",
  },
  {
    kind: "single",
    number: 24,
    prompt:
      "Rata-rata nilai ulangan 9 siswa adalah 78. Setelah nilai Dito digabungkan, rata-rata 10 siswa menjadi 80. Nilai ulangan Dito adalah ....",
    options: ["96", "98", "100", "102"],
    answer: 1,
    explanation:
      "Jumlah nilai 9 siswa = 9 × 78 = 702. Jumlah nilai 10 siswa = 10 × 80 = 800. Nilai Dito = 800 − 702 = 98.",
  },
  {
    kind: "single",
    number: 25,
    prompt:
      "Perhatikan gambar jaring-jaring berikut. Jaring-jaring yang dapat dibentuk menjadi kubus adalah ....",
    images: [image("q25")],
    options: ["A", "B", "C", "D"],
    answer: 2,
    explanation:
      "Jaring-jaring C memiliki susunan 1–4–1 yang dapat dilipat menjadi enam sisi kubus tanpa sisi bertumpuk.",
  },
  {
    kind: "multiple",
    number: 26,
    prompt:
      "Jaring-jaring kubus berikut diberi titik seperti pada mata dadu. Pilih semua pernyataan yang benar!",
    images: [image("q26")],
    options: [
      "Sisi bertitik 6 berhadapan dengan sisi bertitik 1.",
      "Sisi bertitik 2 berhadapan dengan sisi bertitik 3.",
      "Sisi bertitik 3 berhadapan dengan sisi bertitik 4.",
      "Jumlah titik pada empat sisi yang mengelilingi sisi bertitik 3 adalah 15.",
    ],
    answers: [0, 2],
    explanation:
      "Pasangan sisi berhadapan adalah 6–1, 2–5, dan 3–4. Sisi yang mengelilingi sisi 3 bertitik 6, 2, 1, dan 5, berjumlah 14.",
  },
  {
    kind: "multiple",
    number: 27,
    prompt:
      "Bilangan-bilangan genap disusun menurut baris dan kolom dengan pola pada gambar. Pilih semua pernyataan yang benar!",
    images: [image("q27")],
    options: [
      "Bilangan terakhir pada baris ke-8 adalah 70.",
      "Bilangan pertama pada baris ke-6 adalah 32.",
      "Jumlah semua bilangan pada baris ke-4 adalah 68.",
      "Bilangan terakhir pada baris ke-10 adalah 100.",
    ],
    answers: [1, 2],
    explanation:
      "Baris ke-6 dimulai dengan bilangan genap ke-16, yaitu 32. Baris ke-4 berisi 14, 16, 18, dan 20 dengan jumlah 68. Baris ke-8 dan ke-10 berakhir masing-masing pada 72 dan 110.",
  },
  {
    kind: "multiple",
    number: 28,
    prompt:
      "Bangun pada gambar merupakan gabungan tabung dan kerucut dengan diameter yang sama. Pilih semua pernyataan yang benar!",
    images: [image("q28")],
    options: [
      "Panjang garis pelukis kerucut adalah 10 cm.",
      "Luas selimut kerucut adalah 48π cm².",
      "Luas selimut tabung adalah 144π cm².",
      "Luas permukaan bangun ruang tersebut adalah 276π cm².",
    ],
    answers: [0, 2],
    explanation:
      "Jari-jari 6 cm, tinggi kerucut 8 cm, dan garis pelukisnya 10 cm. Selimut kerucut 60π cm², selimut tabung 144π cm², serta alas terbuka 36π cm²; luas permukaan total 240π cm².",
  },
  {
    kind: "true-false",
    number: 29,
    prompt:
      "Puskesmas keliling mengunjungi Desa Sukamaju setiap 5 hari, Cikaret setiap 6 hari, dan Mekar setiap 15 hari. Pada 2 November 2026 ketiganya dikunjungi bersama. Tentukan Benar atau Salah!",
    statements: [
      "Ketiga desa kembali dikunjungi pada hari yang sama setiap 15 hari.",
      "Kunjungan serentak berikutnya jatuh pada 2 Desember 2026.",
      "Pada 14 November 2026, Cikaret dikunjungi sedangkan Mekar tidak dikunjungi.",
    ],
    answers: [false, true, true],
    explanation:
      "KPK dari 5, 6, dan 15 adalah 30 hari, sehingga kunjungan serentak berikutnya pada 2 Desember 2026. Pada 14 November, sudah lewat 12 hari: 12 kelipatan 6, tetapi bukan kelipatan 15.",
  },
  {
    kind: "true-false",
    number: 30,
    prompt:
      "Kebun berbentuk persegi panjang memiliki panjang p yang 3 m lebih dari dua kali lebarnya l. Panjang pagar yang tersedia adalah 54 m. Tentukan Benar atau Salah!",
    statements: [
      "Lebar kebun adalah 8 m.",
      "Panjang kebun adalah 20 m.",
      "Luas kebun adalah 152 m².",
    ],
    answers: [true, false, true],
    explanation:
      "Dari p = 2l + 3 dan 2(p + l) = 54 diperoleh l = 8 m dan p = 19 m. Luasnya 19 × 8 = 152 m².",
  },
];
