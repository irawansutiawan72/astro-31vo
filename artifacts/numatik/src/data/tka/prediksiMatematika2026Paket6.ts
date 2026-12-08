import type { TkaPredictionQuestion } from "./prediksiMatematika2026";

const image = (name: string) => `/tka-prediksi-paket-6/${name}.png`;

export const tkaPrediksiMatematika2026Paket6: TkaPredictionQuestion[] = [
  {
    kind: "multiple",
    number: 1,
    prompt:
      "Bu Rina mengadakan ulangan harian Matematika dengan sistem poin berikut. Siswa dinyatakan tuntas jika memperoleh minimal 60 poin. Ulangan terdiri atas 20 soal. Kombinasi jawaban yang membuat Dimas tuntas adalah .... Pilihlah semua pernyataan yang benar!",
    table: {
      headers: ["Jawaban", "Poin"],
      rows: [
        ["Benar", "+5"],
        ["Salah", "−2"],
        ["Tidak dijawab", "0"],
        ["Streak (setiap 4 soal benar berturut-turut)", "+4"],
      ],
    },
    options: [
      "13 benar dan 3 salah, tanpa streak.",
      "12 benar dan 4 salah, dengan 2 streak.",
      "12 benar, sisanya tidak dijawab, tanpa streak.",
      "11 benar, sisanya tidak dijawab, dengan 2 streak.",
    ],
    answers: [1, 2, 3],
    explanation:
      "Poin tiap kombinasi berturut-turut 59, 60, 60, dan 63. Jadi kombinasi 2, 3, dan 4 mencapai minimal 60 poin.",
  },
  {
    kind: "true-false",
    number: 2,
    prompt:
      "Perhatikan resep brownies kukus berikut. Ibu akan membuat 4 loyang brownies. Saat ini Ibu memiliki 1/4 kg tepung terigu dan 3/4 kg gula pasir. Tentukan Benar atau Salah untuk setiap pernyataan berikut!",
    images: [image("q02-recipe")],
    table: {
      headers: ["Bahan untuk 1 loyang", "Jumlah"],
      rows: [
        ["Vanili", "1/3 sdt"],
        ["Tepung terigu", "125 gram"],
        ["Gula pasir", "150 gram"],
        ["Telur", "3 butir"],
        ["Mentega cair", "2 sdm"],
      ],
    },
    statements: [
      "Ibu memerlukan vanili sebanyak 1 1/3 sdt.",
      "Ibu perlu membeli tepung terigu minimal 1/4 kg.",
      "Setelah membuat brownies, sisa gula pasir Ibu 1/4 kg.",
    ],
    answers: [true, true, false],
    explanation:
      "Empat resep memerlukan 1 1/3 sdt vanili, 500 g tepung, dan 600 g gula. Tepung yang tersedia 250 g sehingga perlu membeli 250 g. Gula tersisa 750 − 600 = 150 g, bukan 250 g.",
  },
  {
    kind: "multiple",
    number: 3,
    prompt:
      "Diketahui tiga bilangan: 168, 420, dan 588. Manakah perkalian faktor prima berikut yang merupakan faktor persekutuan ketiga bilangan tersebut? Jawaban benar lebih dari satu.",
    options: ["2 × 7", "2² × 3", "2³ × 3", "2² × 3 × 7"],
    answers: [0, 1, 3],
    explanation:
      "Faktorisasi: 168 = 2³ × 3 × 7, 420 = 2² × 3 × 5 × 7, dan 588 = 2² × 3 × 7². FPB-nya 2² × 3 × 7, sehingga pilihan 1, 2, dan 4 adalah faktor persekutuan.",
  },
  {
    kind: "multiple",
    number: 4,
    prompt:
      "Perhatikan peta skematik berikut. Jarak sebenarnya Sukamaju ke Cibening adalah 27 km. Pilihlah semua pernyataan yang benar!",
    images: [image("q04-map")],
    options: [
      "Skala peta tersebut 1 : 300.000.",
      "Jarak sebenarnya Mekarsari ke Pasirwangi adalah 24 km.",
      "Jika jarak sebenarnya Wanasari ke Karangjati 18 km, jaraknya pada peta 6 cm.",
      "Selisih jarak sebenarnya Sukamaju–Cibening dan Mekarsari–Pasirwangi adalah 6 km.",
    ],
    answers: [0, 1, 2],
    explanation:
      "9 cm pada peta mewakili 27 km, jadi 1 cm mewakili 3 km dan skalanya 1 : 300.000. Jarak peta Mekarsari–Pasirwangi 8 cm mewakili 24 km; 18 km setara 6 cm. Selisih 27 km dan 24 km adalah 3 km.",
  },
  {
    kind: "single",
    number: 5,
    prompt:
      "Pak Dadan membutuhkan 45 ton pakan untuk 1.800 ekor ayam. Jika sekarang ada tambahan 600 ekor ayam, untuk jangka waktu yang sama banyak pakan yang dibutuhkan adalah ....",
    images: [image("q05-feed")],
    options: ["55 ton", "60 ton", "70 ton", "75 ton"],
    answer: 1,
    explanation:
      "Jumlah ayam menjadi 1.800 + 600 = 2.400 ekor. Pakan per ekor tetap, sehingga kebutuhan pakan = 45 × (2.400/1.800) = 60 ton.",
  },
  {
    kind: "multiple",
    number: 6,
    prompt:
      "Lima pengendara A, B, C, D, dan E menempuh jarak yang sama dengan kecepatan berbeda seperti pada grafik. Pilihlah semua pernyataan yang benar!",
    images: [image("q06-speeds")],
    options: [
      "Jarak yang ditempuh adalah 120 km.",
      "Waktu tempuh A lebih lama daripada waktu tempuh E.",
      "Selisih waktu tempuh B dan E adalah 3 jam.",
      "Perbandingan kecepatan rata-rata A dan D adalah 5 : 2.",
    ],
    answers: [0, 2, 3],
    explanation:
      "Setiap titik menunjukkan jarak yang sama: misalnya A menempuh 2 jam dengan 60 km/jam, yaitu 120 km. A lebih cepat daripada E sehingga waktunya lebih singkat. Waktu B dan E berselisih 6 − 3 = 3 jam, dan rasio kecepatan A:D = 60:24 = 5:2.",
  },
  {
    kind: "single",
    number: 7,
    prompt:
      "Perhatikan Ibu Guru yang sedang mengajar dan empat langkah penyelesaian siswa berikut. Langkah penyelesaian siswa manakah yang benar?",
    images: [
      image("q07-teacher"),
      image("q07-student-1"),
      image("q07-student-2"),
      image("q07-student-3"),
      image("q07-student-4"),
    ],
    options: [
      "Siswa 1 dan 2",
      "Siswa 1 dan 4",
      "Siswa 2 dan 3",
      "Siswa 3 dan 4",
    ],
    answer: 1,
    explanation:
      "Pembilang 3⁵ + 3⁵ + 3⁵ = 3 × 3⁵ = 3⁶. Penyebut 3⁰ × 3¹ × 3² = 3³. Nilai pecahan = 3⁶/3³ = 3³ = 27. Langkah siswa 1 dan 4 benar.",
  },
  {
    kind: "single",
    number: 8,
    prompt:
      "Sinta membaca buku setebal 196 halaman. Jumlah tiga nomor halaman ganjil berurutan yang terakhir dibacanya adalah 171. Nomor halaman ganjil terbesar di antara ketiganya adalah ....",
    options: ["55", "57", "59", "61"],
    answer: 2,
    explanation:
      "Misalkan nomor ganjil terbesar x. Dua nomor sebelumnya adalah x − 2 dan x − 4. Maka 3x − 6 = 171, sehingga x = 59.",
  },
  {
    kind: "multiple",
    number: 9,
    prompt:
      "Tarif parkir sepeda motor adalah x rupiah per jam dan tarif mobil y rupiah per jam. Pengelola pertama membayar Rp11.000,00 untuk 3 jam motor dan 1 jam mobil. Pengelola lain membayar Rp12.000,00 untuk 1 jam motor dan 2 jam mobil. Pilihlah semua pernyataan yang benar!",
    options: [
      "Model SPLDV-nya adalah 3x + y = 11.000 dan x + 2y = 12.000.",
      "Tarif motor Rp5.000,00 dan tarif mobil Rp2.000,00 per jam.",
      "Selisih tarif parkir mobil dan motor per jam adalah Rp3.000,00.",
      "Biaya parkir 2 jam motor dan 2 jam mobil adalah Rp14.000,00.",
    ],
    answers: [0, 2, 3],
    explanation:
      "Model persamaannya sesuai informasi. Dari sistem diperoleh x = Rp2.000 dan y = Rp5.000. Selisih tarif Rp3.000, dan biaya dua jam masing-masing = 2(2.000) + 2(5.000) = Rp14.000.",
  },
  {
    kind: "multiple",
    number: 10,
    prompt:
      "Perhatikan gambar persegi panjang ABCD. EFGD juga persegi panjang. Diketahui AB = (5x + 4) cm, BC = (3x + 2) cm, AE = (2x + 3) cm, dan GC = (3x + 3) cm. Pilihlah semua pernyataan yang benar!",
    images: [image("q10-rectangle")],
    options: [
      "Luas ABCD adalah (15x² + 22x + 8) cm².",
      "Luas EFGD adalah (2x² − x − 1) cm².",
      "Luas daerah yang diarsir adalah (13x² + 21x + 9) cm².",
      "Keliling ABCD adalah (16x + 12) cm.",
    ],
    answers: [0, 1, 3],
    explanation:
      "Luas ABCD = (5x + 4)(3x + 2) = 15x² + 22x + 8. Ukuran EFGD adalah (2x + 1) dan (x − 1), sehingga luasnya 2x² − x − 1. Luas daerah diarsir adalah selisih, 13x² + 23x + 9, bukan 13x² + 21x + 9. Keliling ABCD = 2[(5x + 4) + (3x + 2)] = 16x + 12.",
  },
  {
    kind: "single",
    number: 11,
    prompt:
      "Perhatikan diagram panah fungsi f(x) = ax + b berikut. Nilai m + n adalah ....",
    images: [image("q11-function")],
    options: ["−16", "−2", "2", "16"],
    answer: 2,
    explanation:
      "Dari f(1) = 5 dan f(4) = 14, gradien a = (14 − 5)/(4 − 1) = 3 dan b = 2. Maka m = f(−3) = −7 dan 3n + 2 = 29 memberi n = 9. Jadi m + n = 2.",
  },
  {
    kind: "true-false",
    number: 12,
    prompt:
      "Perhatikan gambar garis k, g, dan h. Tentukan Benar atau Salah untuk setiap pernyataan berikut!",
    images: [image("q12-lines")],
    statements: [
      "Gradien garis k = −1.",
      "Gradien garis g = 1.",
      "Gradien garis h = 1.",
      "Karena g tegak lurus h, gradien garis g sama dengan gradien garis h.",
    ],
    answers: [true, false, true, false],
    explanation:
      "Garis k melalui (−2, 0) dan (0, −2), sehingga gradiennya −1. Garis g memiliki gradien −1 dan garis h memiliki gradien 1. Garis yang tegak lurus memiliki gradien yang saling berlawanan kebalikan, bukan sama.",
  },
  {
    kind: "single",
    number: 13,
    prompt:
      "Seorang pedagang membeli 40 tas dengan harga Rp60.000,00 per tas. Sebanyak 30 tas terjual Rp80.000,00 per tas. Sisanya dijual dengan diskon 25% dari harga Rp80.000,00. Jika semua tas terjual, persentase keuntungan pedagang adalah ....",
    options: ["20%", "25%", "30%", "35%"],
    answer: 1,
    explanation:
      "Modal = 40 × Rp60.000 = Rp2.400.000. Hasil penjualan = 30 × Rp80.000 + 10 × Rp60.000 = Rp3.000.000. Untung Rp600.000, yaitu 600.000/2.400.000 × 100% = 25%.",
  },
  {
    kind: "true-false",
    number: 14,
    prompt:
      "Jalan Melati sejajar dengan Jalan Kenanga. Perbandingan besar sudut P dan sudut Q adalah 5 : 4. Tentukan Benar atau Salah untuk setiap pernyataan berikut!",
    images: [image("q14-street")],
    statements: [
      "Besar sudut Q adalah 80°.",
      "Besar sudut S adalah 80°.",
      "Besar sudut T sama dengan besar sudut Q.",
    ],
    answers: [true, false, true],
    explanation:
      "P dan Q membentuk sudut lurus, sehingga P + Q = 180°. Rasio 5:4 memberi P = 100° dan Q = 80°. Sudut S bertolak belakang dengan P sehingga 100°, sedangkan T sama dengan Q yaitu 80°.",
  },
  {
    kind: "multiple",
    number: 15,
    prompt:
      "Segitiga KLM kongruen dengan segitiga PQR (K↔P, L↔Q, M↔R). Pilihlah semua pernyataan yang benar!",
    images: [image("q15-congruent-triangles")],
    options: [
      "Besar ∠KML = 40°.",
      "Besar ∠QPR = 32°.",
      "Panjang PQ + LM = 22 cm.",
      "Panjang PR + KL = 28 cm.",
    ],
    answers: [0, 1, 2],
    explanation:
      "Karena kongruen, ∠KML bersesuaian dengan sudut R = 40°. Pada segitiga PQR, sudut P = 180° − 108° − 40° = 32°. PQ = KL = 12 cm dan LM = 10 cm, jadi jumlahnya 22 cm. PR = 18 cm, sehingga PR + KL = 30 cm.",
  },
  {
    kind: "true-false",
    number: 16,
    prompt:
      "Berikut penerapan konsep kesebangunan dalam kehidupan sehari-hari. Tentukan Benar atau Salah untuk setiap pernyataan berikut!",
    statements: [
      "Foto berukuran 3 cm × 4 cm dan 6 cm × 8 cm sebangun karena perbandingan sisi yang bersesuaian sama.",
      "Dua ubin persegi dengan ukuran sisi berbeda pasti sebangun.",
      "Dua layar berbentuk persegi panjang dengan ukuran berbeda pasti sebangun karena semua sudutnya 90°.",
    ],
    answers: [true, true, false],
    explanation:
      "Rasio sisi foto sama-sama 3:4. Semua persegi sebangun karena sudut bersesuaian sama dan rasio sisi 1:1. Persegi panjang memang memiliki sudut 90°, tetapi rasio panjang dan lebarnya belum tentu sama.",
  },
  {
    kind: "single",
    number: 17,
    prompt:
      "Segitiga ABC dengan A(−3, 4), B(2, 1), dan C(−1, 6) dicerminkan terhadap sumbu X. Koordinat bayangannya adalah ....",
    options: [
      "A′(3, 4), B′(−2, 1), C′(1, 6)",
      "A′(4, −3), B′(1, 2), C′(6, −1)",
      "A′(−3, −4), B′(2, −1), C′(−1, −6)",
      "A′(3, −4), B′(−2, −1), C′(1, −6)",
    ],
    answer: 2,
    explanation:
      "Pencerminan terhadap sumbu X mengubah (x, y) menjadi (x, −y). Maka A′(−3, −4), B′(2, −1), dan C′(−1, −6), yaitu pilihan C.",
  },
  {
    kind: "single",
    number: 18,
    prompt:
      "Pola pada selembar kain tersusun dari sebuah persegi bersisi 12 cm dan empat segitiga siku-siku yang kongruen. Sisi siku-siku terpendek tiap segitiga 5 cm. Keliling pola kain tersebut adalah ....",
    images: [image("q18-fabric")],
    options: ["72 cm", "68 cm", "100 cm", "120 cm"],
    answer: 0,
    explanation:
      "Setiap segitiga memiliki sisi siku-siku 5 cm dan 12 cm, sehingga sisi miringnya √(5² + 12²) = 13 cm. Sisi yang tampak pada keliling dari tiap segitiga adalah 5 cm dan 13 cm. Keliling = 4(5 + 13) = 72 cm.",
  },
  {
    kind: "single",
    number: 19,
    prompt:
      "Tiga potong kertas disusun menjadi layang-layang. ABGH dan BCDE adalah jajargenjang yang kongruen, sedangkan BEFG berbentuk layang-layang. Diketahui EG = 24 cm, BE = BG = 15 cm, EF = FG = 20 cm, dan DE = GH = 22 cm. Luas seluruh bagian layang-layang adalah ....",
    images: [image("q19-kite")],
    options: ["600 cm²", "636 cm²", "672 cm²", "696 cm²"],
    answer: 3,
    explanation:
      "Setengah diagonal EG = 12 cm. Tinggi segitiga atas = √(15² − 12²) = 9 cm dan tinggi segitiga bawah = √(20² − 12²) = 16 cm. Luas layang-layang BEFG = ½ × 24 × (9 + 16) = 300 cm². Luas tiap jajargenjang = 22 × 9 = 198 cm², jadi luas total = 300 + 2(198) = 696 cm².",
  },
  {
    kind: "single",
    number: 20,
    prompt:
      "Di halaman sekolah terdapat dua tiang tegak setinggi 10 m dan 15 m yang berjarak 20 m. Tali ditarik dari puncak tiap tiang ke pangkal tiang lainnya. Jika luas seluruh area bermain adalah 130 m², luas taman mini yang diarsir adalah ....",
    images: [image("q20-poles")],
    options: ["40 m²", "50 m²", "60 m²", "80 m²"],
    answer: 2,
    explanation:
      "Titik perpotongan tali berada 6 m di atas tanah: dengan kesebangunan atau persamaan garis, tinggi itu = (10 × 15)/(10 + 15) = 6 m. Taman mini berbentuk segitiga dengan alas 20 m dan tinggi 6 m. Luasnya = ½ × 20 × 6 = 60 m².",
  },
  {
    kind: "single",
    number: 21,
    prompt:
      "Perhatikan desain pola batik berikut. Jari-jari lingkaran besar 28 cm dan diameter tiap lingkaran kecil 28 cm. Dengan π = 22/7, luas daerah berwarna biru di luar kedua lingkaran kecil adalah ....",
    images: [image("q21-pattern")],
    options: ["616 cm²", "1.232 cm²", "1.848 cm²", "2.464 cm²"],
    answer: 1,
    explanation:
      "Luas lingkaran besar = π × 28² = 784π. Jari-jari tiap lingkaran kecil 14 cm, sehingga jumlah luas keduanya = 2 × π × 14² = 392π. Luas biru = 392π = 392 × 22/7 = 1.232 cm².",
  },
  {
    kind: "single",
    number: 22,
    prompt:
      "Kolam renang memiliki kedalaman paling dangkal (D1) 1 m dan paling dalam (D2) 3 m. Panjang kolam (L) 25 m dan lebarnya (W) 12 m. Dasar kolam melandai rata. Banyak air untuk mengisi kolam hingga penuh adalah ....",
    images: [image("q22-pool")],
    options: [
      "300.000 liter",
      "360.000 liter",
      "480.000 liter",
      "600.000 liter",
    ],
    answer: 3,
    explanation:
      "Kedalaman rata-rata = (1 + 3)/2 = 2 m. Volume = panjang × lebar × kedalaman rata-rata = 25 × 12 × 2 = 600 m³. Karena 1 m³ = 1.000 liter, volumenya 600.000 liter.",
  },
  {
    kind: "single",
    number: 23,
    prompt:
      "Ayah akan membuat topi pesulap dari karton. Perhatikan topi dan jaring-jaringnya; bagian bawah tabung terbuka. Dengan π = 22/7, luas karton minimal yang dibutuhkan adalah ....",
    images: [image("q23-hat-net")],
    options: ["1.034 cm²", "1.342 cm²", "1.496 cm²", "1.650 cm²"],
    answer: 2,
    explanation:
      "Jari-jari tabung 7 cm, jari-jari tepi 14 cm, dan tinggi 20 cm. Luas selimut tabung = 2πrh = 880 cm². Tutup atas = πr² = 154 cm². Tepi berbentuk cincin = π(14² − 7²) = 462 cm². Totalnya 1.496 cm².",
  },
  {
    kind: "true-false",
    number: 24,
    prompt:
      "Lani memiliki melon berbentuk bola berdiameter 28 cm. Seperempat bagian melon (dibelah melalui pusat) diberikan kepada Bima. Gunakan π = 22/7. Tentukan Benar atau Salah untuk setiap pernyataan berikut!",
    images: [image("q24-melon")],
    statements: [
      "Luas permukaan melon utuh adalah 2.464 cm².",
      "Luas kulit melon yang diterima Bima adalah 616 cm².",
      "Luas seluruh permukaan sisa melon Lani, termasuk bidang potongnya, adalah 1.848 cm².",
    ],
    answers: [true, true, false],
    explanation:
      "Jari-jari melon 14 cm, jadi luas permukaan bola = 4π(14²) = 2.464 cm². Kulit lengkung seperempat melon = 1/4 × 2.464 = 616 cm². Sisa 3/4 melon memiliki kulit lengkung 1.848 cm² ditambah bidang potong, sehingga luas seluruh permukaannya bukan 1.848 cm².",
  },
  {
    kind: "multiple",
    number: 25,
    prompt:
      "Infografik berikut menunjukkan banyak anak putus sekolah di suatu provinsi fiktif tahun 2019–2024 (data rekaan untuk latihan). Pilihlah semua pernyataan yang benar!",
    images: [image("q25-infographic"), image("q25-chart")],
    options: [
      "Pada tahun 2020, semua jenjang mengalami penurunan.",
      "Pada tahun 2022, semua jenjang mengalami kenaikan.",
      "Kenaikan terbesar dalam satu tahun terjadi pada jenjang SD.",
      "Pada tahun 2024, penurunan terbanyak terjadi pada jenjang SD.",
    ],
    answers: [0, 1, 2],
    explanation:
      "Semua garis turun dari 2019 ke 2020 dan naik dari 2021 ke 2022. Kenaikan terbesar adalah SD dari 3.600 ke 5.200, yaitu 1.600. Pada 2024 penurunan terbesar terjadi pada SMA, bukan SD.",
  },
  {
    kind: "single",
    number: 26,
    prompt:
      "Diagram lingkaran berikut menunjukkan banyak hewan ternak di Desa Sukatani. Jika banyak kambing 36 ekor, jumlah sapi dan kuda adalah ....",
    images: [image("q26-livestock")],
    options: ["90 ekor", "108 ekor", "126 ekor", "144 ekor"],
    answer: 3,
    explanation:
      "Bagian kambing = 100% − 30% − 15% − 20% − 25% = 10%. Jika 10% = 36 ekor, seluruh hewan ada 360 ekor. Sapi dan kuda = 25% + 15% = 40%, yaitu 144 ekor.",
  },
  {
    kind: "true-false",
    number: 27,
    prompt:
      "Berikut harga rata-rata bahan pangan di suatu pasar pada bulan Oktober dan November (data rekaan). Tentukan Benar atau Salah untuk setiap pernyataan berikut!",
    images: [image("q27-prices")],
    statements: [
      "Jangkauan harga bulan November adalah Rp28.000,00.",
      "Selisih jangkauan harga Oktober dan November adalah Rp4.000,00.",
      "Median harga bulan November lebih kecil daripada bulan Oktober.",
      "Modus harga bulan Oktober adalah Rp12.000,00.",
    ],
    answers: [true, true, false, true],
    explanation:
      "Jangkauan November = Rp40.000 − Rp12.000 = Rp28.000. Jangkauan Oktober = Rp36.000 − Rp12.000 = Rp24.000, selisihnya Rp4.000. Median Oktober Rp17.000 dan median November Rp17.500, jadi median November tidak lebih kecil. Harga Rp12.000 muncul dua kali pada Oktober, sehingga menjadi modus.",
  },
  {
    kind: "single",
    number: 28,
    prompt:
      "Dani menemukan sobekan majalah dinding berisi data pengunjung Perpustakaan “Pelita Ilmu”. Rata-rata pengunjung selama 5 hari adalah 40 orang. Banyak pengunjung pada hari Rabu adalah ....",
    images: [image("q28-visitors")],
    options: ["50 orang", "60 orang", "70 orang", "80 orang"],
    answer: 2,
    explanation:
      "Total pengunjung lima hari = 5 × 40 = 200 orang. Dari diagram, Senin 46, Selasa 38, Kamis 24, dan Jumat 22 orang, sehingga jumlah hari selain Rabu 130. Pengunjung Rabu = 200 − 130 = 70 orang.",
  },
  {
    kind: "true-false",
    number: 29,
    prompt:
      "Sebuah toko mengadakan promosi dengan roda spin yang terbagi atas 10 bagian sama besar. Tentukan Benar atau Salah untuk setiap pernyataan berikut!",
    images: [image("q29-spinner")],
    statements: [
      "Peluang pelanggan mendapat hadiah apa pun (diskon atau bonus) adalah 4/5.",
      "Peluang tidak mendapat hadiah lebih kecil daripada peluang mendapat bonus 1 produk.",
      "Peluang mendapat diskon 10% atau 20% adalah 1/2.",
      "Jika dalam 200 putaran roda berhenti di bonus sebanyak 46 kali, frekuensi relatifnya 23/100.",
    ],
    answers: [true, false, true, true],
    explanation:
      "Ada 8 bidang berhadiah dari 10, jadi peluangnya 4/5. Peluang tidak mendapat hadiah dan mendapat bonus masing-masing 2/10, sehingga peluang tidak mendapat hadiah tidak lebih kecil. Diskon 10% atau 20% menempati 5 bidang dari 10. Frekuensi relatif bonus = 46/200 = 23/100.",
  },
  {
    kind: "single",
    number: 30,
    prompt:
      "Raka mengikuti kuis daring. Nomor yang berwarna abu-abu pada layar sudah terjawab. Raka memilih satu nomor secara acak dari soal yang belum terjawab. Peluang terpilih nomor bilangan prima adalah ....",
    images: [image("q30-quiz-screen")],
    options: ["7/20", "7/30", "1/2", "1/3"],
    answer: 0,
    explanation:
      "Ada 20 soal yang belum terjawab. Bilangan prima yang belum terjawab adalah 2, 3, 7, 13, 19, 23, dan 29, sebanyak 7 nomor. Peluangnya 7/20.",
  },
];
