import type { TkaPredictionQuestion } from "./prediksiMatematika2026";

const image = (name: string) => `/tka-prediksi-paket-9/${name}.png`;

export const tkaPrediksiMatematika2026Paket9: TkaPredictionQuestion[] = [
  {
    kind: "single",
    number: 1,
    prompt:
      "Bu Guru meminta murid menentukan hasil operasi hitung 48 − 3 × 6 + 60 : 5. Langkah penyelesaian empat murid ditunjukkan pada tabel. Murid yang menjawab dengan tepat adalah ....",
    table: {
      headers: ["Murid", "Langkah penyelesaian"],
      rows: [
        ["Murid 1", "48 − 3 × 6 + 60/5 = 45 × 6 + 12 = 282"],
        ["Murid 2", "48 − 3 × 6 + 60/5 = 48 − 18 + 12 = 48 − 30 = 18"],
        ["Murid 3", "48 − 3 × 6 + 60/5 = 48 − 18 + 12 = 30 + 12 = 42"],
        ["Murid 4", "48 − 3 × 6 + 60/5 = 48 − 3 × 18 = 48 − 54 = −6"],
      ],
    },
    options: ["Murid 1", "Murid 2", "Murid 3", "Murid 4"],
    answer: 2,
    explanation:
      "Perkalian dan pembagian dikerjakan lebih dahulu: 48 − 18 + 12 = 42. Jadi, Murid 3 menjawab dengan tepat.",
  },
  {
    kind: "single",
    number: 2,
    prompt:
      "Perhatikan gambar lemari es berikut. Saat listrik padam dari pukul 10.10 sampai 13.30 WIB, suhu setiap lemari es naik 4 °C setiap 20 menit. Jika suhu normal ruangan 25 °C, lemari es yang suhunya tepat 25 °C pada saat listrik menyala kembali adalah ....",
    images: [image("q02")],
    options: [
      "Lemari es merek A",
      "Lemari es merek B",
      "Lemari es merek C",
      "Lemari es merek D",
    ],
    answer: 3,
    explanation:
      "Pemadaman berlangsung 200 menit atau 10 interval 20 menit. Suhu naik 10 × 4 = 40 °C, sehingga suhu awal lemari es yang mencapai 25 °C adalah −15 °C. Pada gambar, suhu tersebut milik lemari es merek D.",
  },
  {
    kind: "single",
    number: 3,
    prompt:
      "Bu Sari membeli kemeja seharga Rp150.000,00 per buah dan merencanakan keuntungan 40%. Jika kemeja diberi promo seperti pada gambar, harga yang harus tertera pada label agar keuntungan tersebut tetap tercapai adalah ....",
    images: [image("q03")],
    options: [
      "Rp240.000,00",
      "Rp300.000,00",
      "Rp273.000,00",
      "Rp350.000,00",
    ],
    answer: 1,
    explanation:
      "Harga jual yang ditargetkan = 140% × Rp150.000 = Rp210.000. Setelah diskon 30%, pembeli membayar 70% dari harga label. Jadi harga label = Rp210.000 ÷ 0,7 = Rp300.000.",
  },
  {
    kind: "single",
    number: 4,
    prompt:
      "Bunda akan membuat 60 buah kue pukis menggunakan resep pada gambar. Persediaan tepung terigu Bunda adalah ½ kg. Jika 1 sdm tepung setara dengan 10 gram, sisa tepung Bunda adalah ....",
    images: [image("q04")],
    options: [
      "Persediaan cukup, masih terdapat sisa 140 gram.",
      "Persediaan tidak cukup, harus menambah 40 gram.",
      "Persediaan tidak cukup, harus menambah 14 sdm.",
      "Persediaan cukup, masih terdapat sisa 40 gram.",
    ],
    answer: 0,
    explanation:
      "Untuk 60 kue diperlukan 3 kali resep, yaitu 36 sdm tepung. Beratnya 360 gram. Persediaan ½ kg = 500 gram, sehingga tersisa 500 − 360 = 140 gram.",
  },
  {
    kind: "single",
    number: 5,
    prompt: "Keliling daerah pada gambar berikut adalah ....",
    images: [image("q05")],
    options: ["68 cm", "76 cm", "80 cm", "92 cm"],
    answer: 1,
    explanation:
      "Selisih sisi sejajar adalah 30 − 14 = 16 cm. Sisi miring = √(12² + 16²) = 20 cm. Kelilingnya 30 + 12 + 14 + 20 = 76 cm.",
  },
  {
    kind: "single",
    number: 6,
    prompt:
      "Pengurus OSIS mengumpulkan sembako seperti pada gambar untuk dibagikan dalam bentuk paket. Setiap paket berisi beras, gula pasir, minyak goreng, dan telur, dengan berat tiap jenis sama pada setiap paket. Banyak paket terbanyak yang dapat dibuat adalah ....",
    images: [image("q06")],
    options: ["10 paket", "14 paket", "15 paket", "21 paket"],
    answer: 1,
    explanation:
      "Banyak paket terbanyak = FPB(84, 56, 42, 28) = 14 paket. Setiap paket berisi 6 kg beras, 4 kg gula pasir, 3 kg minyak goreng, dan 2 kg telur.",
  },
  {
    kind: "single",
    number: 7,
    prompt:
      "Hukum Joule dinyatakan dengan Q = I² × R × t, dengan Q dalam joule, I dalam ampere, R dalam ohm, dan t dalam sekon. Sebuah setrika dialiri arus 5 A pada hambatan 20 Ω selama 3 menit. Kalor yang dihasilkan adalah .... (1 menit = 60 sekon)",
    options: ["3 × 10⁴ J", "5 × 10⁴ J", "9 × 10³ J", "9 × 10⁴ J"],
    answer: 3,
    explanation:
      "Waktu = 3 × 60 = 180 sekon. Q = 5² × 20 × 180 = 90.000 J = 9 × 10⁴ J.",
  },
  {
    kind: "multiple",
    number: 8,
    prompt:
      "Perhatikan gambar rumah dengan skala 1 : 50. Pilihlah semua pernyataan yang benar!",
    images: [image("q08")],
    options: [
      "Tinggi rumah sebenarnya 4 m.",
      "Lebar rumah sebenarnya 8 m.",
      "Luas area yang ditempeli batu alam sebenarnya 20 m².",
      "Jika kedua jendela kongruen, luas keduanya sebenarnya 8 m².",
    ],
    answers: [0, 3],
    explanation:
      "Tinggi pada gambar 8 cm mewakili 4 m, sedangkan lebar 24 cm mewakili 12 m. Area batu alam berukuran 5 m × 2 m = 10 m². Kedua jendela masing-masing 4 m², jadi luas gabungannya 8 m². Pernyataan benar adalah 1 dan 4.",
  },
  {
    kind: "single",
    number: 9,
    prompt:
      "Tabel berikut menunjukkan banyak larutan dan gula dalam beberapa botol minuman. Larutan yang paling pekat (manis) terdapat pada ....",
    table: {
      headers: ["Botol", "Banyak larutan", "Banyak gula"],
      rows: [
        ["A", "200 ml", "30 g"],
        ["B", "250 ml", "60 g"],
        ["C", "300 ml", "60 g"],
        ["D", "400 ml", "80 g"],
      ],
    },
    options: ["Botol A", "Botol B", "Botol C", "Botol D"],
    answer: 1,
    explanation:
      "Kadar gula per 100 ml berturut-turut adalah 15 g, 24 g, 20 g, dan 20 g. Nilai tertinggi ada pada Botol B.",
  },
  {
    kind: "true-false",
    number: 10,
    prompt:
      "Tabel pada gambar menunjukkan perbandingan bahan media tanam. Untuk tanaman buah, 1 karung kompos setara dengan 4 ember dan Pak Dani menggunakan 6 karung kompos. Tentukan Benar atau Salah untuk setiap pernyataan berikut!",
    images: [image("q10")],
    statements: [
      "Banyak tanah yang dibutuhkan adalah 36 ember.",
      "Banyak sekam yang dibutuhkan adalah 12 ember.",
      "Banyak air yang dibutuhkan adalah 24 ember.",
      "Jumlah seluruh bahan yang dibutuhkan adalah 72 ember.",
    ],
    answers: [false, true, false, true],
    explanation:
      "Kompos = 6 × 4 = 24 ember. Karena perbandingan tanah : kompos : sekam : air adalah 2 : 2 : 1 : 1, satu bagian = 12 ember. Kebutuhannya 24, 24, 12, dan 12 ember, total 72 ember.",
  },
  {
    kind: "single",
    number: 11,
    prompt:
      "Renovasi balai desa dimulai Selasa, 1 Desember 2026, dengan 8 pekerja dan dijadwalkan selesai Kamis, 24 Desember 2026. Pekerja libur setiap hari Minggu. Setelah 6 hari kerja, proyek berhenti selama 3 hari kerja karena hujan. Tambahan pekerja yang dibutuhkan agar proyek selesai tepat waktu adalah ....",
    images: [image("q11")],
    options: ["2 orang", "3 orang", "4 orang", "6 orang"],
    answer: 0,
    explanation:
      "Ada 21 hari kerja dalam jadwal. Total pekerjaan = 8 × 21 = 168 hari-orang. Setelah 6 hari, terselesaikan 48 hari-orang; tersisa 120. Waktu kerja yang tersisa setelah jeda adalah 12 hari, jadi dibutuhkan 10 pekerja. Tambahannya 10 − 8 = 2 orang.",
  },
  {
    kind: "single",
    number: 12,
    prompt:
      "Perhatikan dua timbangan pada gambar. Jika semua batang logam memiliki berat yang sama dan beratnya bilangan bulat dalam gram, berat satu batang logam yang mungkin adalah ....",
    images: [image("q12")],
    options: ["3 gram", "4 gram", "5 gram", "6 gram"],
    answer: 2,
    explanation:
      "Gambar pertama memberi batas 2 batang < 8 + 3, sehingga berat satu batang < 5,5 gram. Gambar kedua memberi 4 batang > 8 + 8 + 3, sehingga beratnya > 4,75 gram. Bilangan bulat yang memenuhi kedua syarat hanya 5 gram.",
  },
  {
    kind: "true-false",
    number: 13,
    prompt:
      "Sistem persamaan px − 2y = −4 dan 3x + qy = 26 memiliki penyelesaian (x, y) = (2, 5). Tentukan Benar atau Salah untuk setiap pernyataan tentang p dan q!",
    statements: [
      "p merupakan bilangan prima.",
      "q merupakan bilangan ganjil.",
      "2p − q = 0.",
      "p × q = 12.",
    ],
    answers: [true, false, false, true],
    explanation:
      "Substitusi (2, 5) memberi 2p − 10 = −4 sehingga p = 3, dan 6 + 5q = 26 sehingga q = 4. Maka pernyataannya berturut-turut Benar, Salah, Salah, Benar.",
  },
  {
    kind: "single",
    number: 14,
    prompt:
      "Pupuk pertama mengandung 30% nitrogen dan 10% fosfor, sedangkan pupuk kedua mengandung 20% nitrogen dan 40% fosfor. Banyak masing-masing pupuk untuk memperoleh campuran dengan 90 gram nitrogen dan 80 gram fosfor adalah ....",
    options: [
      "150 g pupuk pertama dan 200 g pupuk kedua",
      "100 g pupuk pertama dan 300 g pupuk kedua",
      "200 g pupuk pertama dan 150 g pupuk kedua",
      "300 g pupuk pertama dan 100 g pupuk kedua",
    ],
    answer: 2,
    explanation:
      "Misalkan berat pupuk pertama a dan kedua b. Persamaannya 0,3a + 0,2b = 90 dan 0,1a + 0,4b = 80. Penyelesaiannya a = 200 dan b = 150 gram.",
  },
  {
    kind: "single",
    number: 15,
    prompt:
      "Diagram Cartesius pada gambar menunjukkan pemetaan fungsi f(x) = ax + b. Pernyataan yang benar adalah ....",
    images: [image("q15")],
    options: [
      "Nilai a = 2.",
      "Nilai b = 5.",
      "Nilai m = 6.",
      "Rumus fungsi f(x) = 3x − 5.",
    ],
    answer: 3,
    explanation:
      "Dari titik (1, −2) dan (3, 4), gradien a = 3 dan b = −5. Jadi f(x) = 3x − 5, sedangkan m = f(4) = 7.",
  },
  {
    kind: "multiple",
    number: 16,
    prompt:
      "Tarif tiga aplikasi taksi online ditunjukkan pada tabel. Pilihlah semua pernyataan yang benar!",
    table: {
      headers: ["Aplikasi", "Biaya 3 km pertama", "Tarif tiap km berikutnya"],
      rows: [
        ["Taksiku", "Rp9.000", "Rp3.000"],
        ["Ngebut", "Rp12.000", "Rp2.000"],
        ["Antarin", "Rp10.000", "Rp2.500"],
      ],
    },
    options: [
      "Untuk jarak 7 km, tarif Taksiku paling tinggi.",
      "Pada jarak 7 km, ketiga aplikasi memberi tarif yang sama.",
      "Untuk jarak lebih dari 9 km, tarif Ngebut paling rendah.",
      "Antarin untuk jarak 11 km dikenakan tarif Rp32.000.",
    ],
    answers: [0, 2],
    explanation:
      "Pada 7 km, tarif Taksiku Rp21.000, Ngebut Rp20.000, dan Antarin Rp20.000. Untuk jarak lebih dari 9 km, kenaikan tarif per kilometer Ngebut paling rendah. Antarin 11 km = Rp10.000 + 8 × Rp2.500 = Rp30.000, bukan Rp32.000.",
  },
  {
    kind: "single",
    number: 17,
    prompt:
      "Dewi dan Eko dilayani pada hari yang sama di Loket B seperti pada gambar. Jika Rina mendapat nomor antrean 50 di loket yang sama, ia akan dilayani sekitar pukul ....",
    images: [image("q17")],
    options: ["11.40", "11.35", "11.50", "12.40"],
    answer: 0,
    explanation:
      "Dari nomor 4 ke nomor 12 terdapat 8 nomor dalam 40 menit, jadi satu nomor memerlukan 5 menit. Dari nomor 12 ke nomor 50 ada 38 nomor atau 190 menit. Jika Eko dilayani pukul 08.30, Rina dilayani sekitar pukul 11.40.",
  },
  {
    kind: "multiple",
    number: 18,
    prompt:
      "Perhatikan susunan kubus berpola pada gambar. Pilihlah semua pernyataan yang benar!",
    images: [image("q18")],
    options: [
      "Banyak kubus pada pola ke-6 adalah 21.",
      "Tinggi susunan pada pola ke-7 adalah 18 cm.",
      "Banyak kubus pada susunan paling bawah pola ke-7 adalah 8.",
      "Selisih banyak kubus pada pola ke-9 dan pola ke-8 adalah 9.",
    ],
    answers: [0, 3],
    explanation:
      "Pola ke-n memuat 1 + 2 + … + n kubus. Pola ke-6 memuat 21 kubus. Tinggi pola ke-7 adalah 7 × 3 = 21 cm dan susunan paling bawahnya terdiri dari 7 kubus. Pola ke-9 memuat 45 kubus dan pola ke-8 memuat 36, selisihnya 9.",
  },
  {
    kind: "single",
    number: 19,
    prompt:
      "Garis k sejajar dengan garis l seperti pada gambar. Pernyataan yang benar adalah ....",
    images: [image("q19")],
    options: [
      "Nilai a = 60°.",
      "Nilai b = 125°.",
      "Nilai d = 55°.",
      "Nilai c = 65°.",
    ],
    answer: 3,
    explanation:
      "Sudut c = 180° − 60° − 55° = 65°. Sudut a = 120°, b = 55°, dan d = 125°. Jadi pernyataan yang benar adalah D.",
  },
  {
    kind: "single",
    number: 20,
    prompt:
      "Tiang bendera setinggi 120 cm ditarik dengan tiga tali yang masing-masing berjarak 50 cm dari pangkal tiang. Setiap tali kemudian dipindahkan sehingga jaraknya menjadi 90 cm. Selisih jumlah panjang ketiga tali setelah dan sebelum dipindahkan adalah ....",
    images: [image("q20")],
    options: ["60 cm", "40 cm", "80 cm", "120 cm"],
    answer: 0,
    explanation:
      "Panjang tali semula = √(120² + 50²) = 130 cm. Setelah dipindahkan panjangnya = √(120² + 90²) = 150 cm. Setiap tali bertambah 20 cm, sehingga tiga tali bertambah 60 cm.",
  },
  {
    kind: "multiple",
    number: 21,
    prompt:
      "Foto berukuran 24 cm × 36 cm diperkecil sehingga sisi terpanjangnya menjadi 12 cm. Pilihlah semua pernyataan yang benar!",
    options: [
      "Luas foto baru adalah 1/6 dari luas foto lama.",
      "Keliling foto lama 3 kali keliling foto baru.",
      "Perbandingan ukuran foto lama terhadap foto baru adalah 3 : 1.",
      "Ukuran foto baru adalah 9 cm × 12 cm.",
    ],
    answers: [1, 2],
    explanation:
      "Faktor pengecilan adalah 12/36 = 1/3, sehingga ukuran baru 8 cm × 12 cm dan perbandingan ukuran foto lama terhadap foto baru 3:1. Luasnya menjadi 1/9 luas semula, sedangkan keliling foto lama tiga kali keliling foto baru. Jadi pernyataan benar adalah 2 dan 3.",
  },
  {
    kind: "single",
    number: 22,
    prompt:
      "Perhatikan bentuk kemasan oleh-oleh pada gambar. Jaring-jaring yang tepat untuk membuat kemasan tersebut adalah ....",
    images: [image("q22-1"), image("q22-2")],
    options: [
      "Jaring-jaring A",
      "Jaring-jaring B",
      "Jaring-jaring C",
      "Jaring-jaring D",
    ],
    answer: 2,
    explanation:
      "Kemasan berbentuk limas segiempat, jaring-jaringnya terdiri atas satu persegi dan empat segitiga. Hanya gambar C yang lengkap; D kekurangan satu sisi tegak.",
  },
  {
    kind: "single",
    number: 23,
    prompt:
      "Segiempat ABCD memiliki titik A(1, 3), B(4, 2), C(5, −1), dan D(2, −3). Bayangannya berturut-turut adalah A′(3, −1), B′(2, −4), C′(−1, −5), dan D′(−3, −2). Transformasi yang terjadi adalah ....",
    options: [
      "Translasi dengan vektor (2, −4).",
      "Rotasi 90° berlawanan arah jarum jam.",
      "Refleksi terhadap garis y = −x.",
      "Rotasi 90° searah jarum jam.",
    ],
    answer: 3,
    explanation:
      "Setiap titik berubah menurut aturan (x, y) → (y, −x). Aturan ini adalah rotasi 90° searah jarum jam dengan pusat di titik asal.",
  },
  {
    kind: "single",
    number: 24,
    prompt:
      "Pak Rudi akan mengecat tembok depan rumah tanpa jendela dan pintu. Bentuk tembok ditunjukkan pada gambar, sedangkan pilihan cat dan daya tutupnya tersedia pada tabel. Jika kemasan harus dibeli utuh dan biaya ingin dibuat paling murah, pilih jenis cat ....",
    images: [image("q24")],
    table: {
      headers: ["Cat", "Isi", "Daya tutup", "Harga"],
      rows: [
        ["A", "1 liter", "4 m²", "Rp32.000"],
        ["B", "2,5 liter", "10 m²", "Rp70.000"],
        ["C", "5 liter", "20 m²", "Rp160.000"],
      ],
    },
    options: ["Cat A", "Cat B", "Cat C", "Campuran cat A dan C"],
    answer: 1,
    explanation:
      "Luas tembok = 10 × 6 + ½ × 10 × 4 = 80 m². Biaya cat A adalah Rp640.000, cat B Rp560.000, dan cat C Rp640.000. Pilihan termurah adalah cat B.",
  },
  {
    kind: "single",
    number: 25,
    prompt:
      "Pelat besi berbentuk persegi dengan sisi 28 cm dipotong seperempat lingkaran berjari-jari 7 cm pada setiap sudut dan dilubangi lingkaran berjari-jari 7 cm di tengah seperti pada gambar. Keliling seluruh tepi pelat adalah .... (π = 22/7)",
    images: [image("q25")],
    options: ["144 cm", "100 cm", "112 cm", "188 cm"],
    answer: 0,
    explanation:
      "Bagian sisi lurus yang tersisa = 4(28 − 2 × 7) = 56 cm. Empat busur sudut membentuk satu lingkaran berkeliling 44 cm, dan tepi lubang tengah juga 44 cm. Total keliling = 56 + 44 + 44 = 144 cm.",
  },
  {
    kind: "single",
    number: 26,
    prompt:
      "Bak air berbentuk kubus dengan rusuk 20 dm berisi air sebanyak tiga perempat volumenya. Air dialirkan sama banyak ke tiga bak berbentuk balok dengan alas 20 dm × 10 dm. Tinggi air pada masing-masing bak adalah ....",
    images: [image("q26")],
    options: ["5 dm", "8 dm", "10 dm", "12 dm"],
    answer: 2,
    explanation:
      "Volume air = ¾ × 20³ = 6.000 dm³. Setiap bak menerima 6.000/3 = 2.000 dm³. Luas alas 20 × 10 = 200 dm², sehingga tinggi air = 2.000/200 = 10 dm.",
  },
  {
    kind: "true-false",
    number: 27,
    prompt:
      "Perhatikan infografik jumlah siswa SMP berikut. Tentukan Benar atau Salah untuk setiap pernyataan!",
    images: [image("q27")],
    statements: [
      "Banyak siswa kelas VIII pada tahun 2026 adalah 42 ribu siswa.",
      "Selisih siswa laki-laki dan perempuan pada tahun 2026 adalah 12 ribu siswa.",
      "Kecamatan Utara memiliki lebih dari 30% seluruh siswa SMP pada tahun 2026.",
      "Jumlah siswa bertambah 8 ribu dari tahun 2025 ke tahun 2026.",
    ],
    answers: [true, true, false, false],
    explanation:
      "Siswa kelas VIII = 35% × 120 ribu = 42 ribu. Selisih siswa laki-laki dan perempuan = 66 − 54 = 12 ribu. Kecamatan Utara menyumbang tepat 30%, bukan lebih dari 30%. Total siswa bertambah 12 ribu, bukan 8 ribu.",
  },
  {
    kind: "true-false",
    number: 28,
    prompt:
      "Tabel berikut menunjukkan banyak buku cerita yang dipinjam 25 siswa selama satu semester. Tentukan Benar atau Salah untuk setiap pernyataan!",
    table: {
      headers: ["Banyak buku", "Frekuensi"],
      rows: [
        ["6", "3"],
        ["7", "8"],
        ["8", "4"],
        ["9", "6"],
        ["10", "4"],
      ],
    },
    statements: [
      "Jangkauan data adalah 5 buku.",
      "Median data adalah 8 buku.",
      "Selisih median dan modus adalah 1 buku.",
      "Jumlah siswa dengan banyak buku di bawah rata-rata adalah 12 orang.",
    ],
    answers: [false, true, true, false],
    explanation:
      "Jangkauan = 10 − 6 = 4. Data ke-13 adalah 8, jadi mediannya 8; modusnya 7, sehingga selisihnya 1. Rata-rata = 200/25 = 8, dan jumlah siswa yang meminjam kurang dari 8 buku = 3 + 8 = 11.",
  },
  {
    kind: "single",
    number: 29,
    prompt:
      "Pada mawar, warna merah (M) dominan terhadap putih (m), dan batang tinggi (T) dominan terhadap pendek (t). Persilangan MmTt dengan mawar putih berbatang tinggi heterozigot (mmTt) ditunjukkan pada tabel. Peluang keturunan berwarna merah dan berbatang tinggi adalah ....",
    table: {
      headers: ["×", "MT", "Mt", "mT", "mt"],
      rows: [
        ["mT", "MmTT", "MmTt", "mmTT", "mmTt"],
        ["mt", "MmTt", "Mmtt", "mmTt", "mmtt"],
      ],
    },
    options: ["1/8", "3/8", "1/2", "3/4"],
    answer: 1,
    explanation:
      "Dari 8 kombinasi pada tabel, 3 menghasilkan mawar merah berbatang tinggi (MmTT atau MmTt). Peluangnya 3/8.",
  },
  {
    kind: "single",
    number: 30,
    prompt:
      "Tiga murid memutar roda dengan 8 juring sama besar, terdiri dari 3 juring merah, 2 biru, 2 kuning, dan 1 hijau. Hasil percobaan ditunjukkan pada tabel. Frekuensi relatif putaran Rafi yang tidak berhenti di warna merah adalah ....",
    images: [image("q30")],
    table: {
      headers: ["Siswa", "Banyak putaran", "Berhenti di merah"],
      rows: [
        ["Dina", "20", "8"],
        ["Rafi", "25", "10"],
        ["Sari", "30", "12"],
      ],
    },
    options: ["0,2", "0,4", "0,5", "0,6"],
    answer: 3,
    explanation:
      "Rafi tidak berhenti di merah sebanyak 25 − 10 = 15 kali. Frekuensi relatifnya = 15/25 = 0,6.",
  },
];
