import type { TkaPredictionQuestion } from "./prediksiMatematika2026";

const image = (name: string) => `/tka-prediksi-paket-4/${name}.png`;

export const tkaPrediksiMatematika2026Paket4: TkaPredictionQuestion[] = [
  {
    kind: "multiple",
    number: 1,
    prompt:
      "Diketahui bilangan a = −6, b = 4, dan c = −8. Berdasarkan informasi tersebut, pilih semua jawaban yang benar.",
    options: [
      "Hasil dari a − b sama dengan b − a.",
      "Hasil dari b × c adalah −32.",
      "Hasil dari a + b + c adalah −10.",
      "Hasil dari (a × b) − (b × c) adalah −56.",
    ],
    answers: [1, 2],
    explanation:
      "a − b = −10 sedangkan b − a = 10. b × c = −32 dan a + b + c = −10. Nilai (a × b) − (b × c) = −24 − (−32) = 8.",
  },
  {
    kind: "single",
    number: 2,
    prompt:
      "Suhu di dalam freezer menunjukkan −12°C, sedangkan suhu di dapur 29°C. Selisih suhu di kedua tempat tersebut adalah ….",
    options: ["17°C", "41°C", "31°C", "43°C"],
    answer: 1,
    explanation: "Selisih suhu = 29 − (−12) = 29 + 12 = 41°C.",
  },
  {
    kind: "multiple",
    number: 3,
    prompt:
      "Bu Sari mencampur 30 kg gula jenis A seharga Rp14.000/kg dan 20 kg gula jenis B seharga Rp9.000/kg. Campuran dikemas dalam kemasan 1 kg dengan komposisi sama. Setiap kemasan dijual Rp13.200. Pilih semua jawaban yang benar.",
    options: [
      "Bagian gula A dalam setiap kemasan adalah 0,6 kg.",
      "Bagian gula B dalam setiap kemasan adalah 0,5 kg.",
      "Penghasilan Bu Sari setelah menjual semua gula adalah Rp660.000.",
      "Bu Sari memperoleh keuntungan sebesar 12%.",
    ],
    answers: [0, 2],
    explanation:
      "Total gula 50 kg menjadi 50 kemasan. Setiap kemasan berisi 0,6 kg gula A dan 0,4 kg gula B. Penghasilan Rp660.000, modal Rp600.000, sehingga untung 10%, bukan 12%.",
  },
  {
    kind: "multiple",
    number: 4,
    prompt:
      "Kartu pecahan terkecil, A, bernilai 2/3 dan kartu terbesar, D, bernilai 5/6. Pecahan manakah yang mungkin menjadi nilai kartu B dan C? Pilih semua jawaban yang benar.",
    options: ["7/10", "17/24", "9/10", "3/5"],
    optionImages: [
      image("q04-option-a"),
      image("q04-option-b"),
      image("q04-option-c"),
      image("q04-option-d"),
    ],
    answers: [0, 1],
    explanation:
      "Nilainya harus lebih besar dari 2/3 dan lebih kecil dari 5/6. Pecahan 7/10 dan 17/24 berada di antara kedua batas tersebut.",
  },
  {
    kind: "single",
    number: 5,
    prompt:
      "Diketahui bilangan berpangkat A = (−8)⁴ dan B = 4⁶. Pernyataan yang benar adalah ….",
    options: ["A = B", "A > B", "A < B", "A = −B"],
    answer: 0,
    explanation:
      "A = (−8)⁴ = 2¹² dan B = 4⁶ = (2²)⁶ = 2¹². Jadi A = B.",
  },
  {
    kind: "single",
    number: 6,
    prompt: "Bentuk sederhana dari pecahan bentuk akar berikut adalah ….",
    images: [image("q06-expression")],
    options: ["28√6/5", "14√6/15", "28√6/15", "28√2/15"],
    optionImages: [
      image("q06-option-a"),
      image("q06-option-b"),
      image("q06-option-c"),
      image("q06-option-d"),
    ],
    answer: 2,
    explanation:
      "Sederhanakan pembilang menjadi 28√2 dan penyebut menjadi 5√3. Rasionalisasi penyebut memberi 28√6/15, yaitu pilihan C.",
  },
  {
    kind: "true-false",
    number: 7,
    prompt:
      "Satu botol minuman berisi 400 mL campuran susu, air, dan sirup dengan perbandingan 4 : 3 : 1. Tentukan Benar atau Salah.",
    statements: [
      "Banyak susu dalam satu botol adalah 200 mL.",
      "Banyak sirup dalam satu botol adalah 40 mL.",
      "Dalam 1 liter minuman terdapat air sebanyak 375 mL.",
    ],
    answers: [true, false, true],
    explanation:
      "Jumlah bagian adalah 8. Dalam 400 mL, satu bagian 50 mL, sehingga susu 200 mL dan sirup 50 mL. Dalam 1 liter, air sebanyak 3/8 × 1.000 = 375 mL.",
  },
  {
    kind: "true-false",
    number: 8,
    prompt:
      "Pesanan A dikerjakan 12 penjahit dalam 30 hari, sedangkan pesanan B dikerjakan 10 penjahit dalam 48 hari. Keduanya harus selesai dalam 24 hari tanpa mengurangi pekerja yang sudah ada. Tentukan Benar atau Salah.",
    statements: [
      "Pesanan A perlu tambahan penjahit sebanyak 3 orang.",
      "Pesanan B cukup dikerjakan oleh 18 penjahit.",
      "Konveksi membutuhkan tambahan penjahit baru sebanyak 13 orang.",
    ],
    answers: [true, false, true],
    explanation:
      "Beban kerja A adalah 12 × 30 = 360 hari-orang, jadi perlu 15 penjahit (tambah 3). Beban B 10 × 48 = 480 hari-orang, jadi perlu 20 penjahit (tambah 10). Total tambahan 13 orang.",
  },
  {
    kind: "multiple",
    number: 9,
    prompt:
      "Kebun berbentuk persegi panjang memiliki keliling tidak lebih dari 86 m. Panjangnya 7 m lebih dari lebarnya. Pilih semua jawaban yang benar.",
    options: [
      "Panjang kebun ≤ 25 m.",
      "Lebar kebun > 18 m.",
      "Jumlah panjang dan lebar kebun ≤ 43 m.",
      "Luas kebun ≤ 400 m².",
    ],
    answers: [0, 2],
    explanation:
      "Jika lebar l, panjangnya l + 7. Dari 2(2l + 7) ≤ 86 diperoleh l ≤ 18 dan panjang ≤ 25. Jumlah panjang dan lebar paling besar 43 m. Luas maksimum 18 × 25 = 450 m².",
  },
  {
    kind: "true-false",
    number: 10,
    prompt:
      "Diketahui bentuk aljabar 4(3x − 5) − 7x + 6 + 2x − 9. Tentukan Benar atau Salah.",
    statements: [
      "Bentuk aljabar tersebut ekuivalen dengan 12x − 20 − 5x − 3.",
      "Bentuk sederhana dari suku konstanta adalah −14.",
      "Bentuk sederhana dari suku yang memuat variabel adalah 7x.",
    ],
    answers: [true, false, true],
    explanation:
      "Bentuk sederhana ialah 12x − 20 − 7x + 6 + 2x − 9 = 7x − 23. Bentuk 12x − 20 − 5x − 3 juga sama dengan 7x − 23.",
  },
  {
    kind: "multiple",
    number: 11,
    prompt:
      "Diketahui x adalah penyelesaian dari 4(2x − 3) = 3(x + 6). Pilih semua jawaban yang benar.",
    options: [
      "Hasil dari 3x − 4 adalah 14.",
      "Hasil dari 2x + 5 adalah 15.",
      "Persamaan tersebut ekuivalen dengan 5x = 30.",
      "Persamaan tersebut ekuivalen dengan 8x − 3 = 3x + 18.",
    ],
    answers: [0, 2],
    explanation:
      "Persamaan menjadi 8x − 12 = 3x + 18, sehingga 5x = 30 dan x = 6. Maka 3x − 4 = 14, sedangkan 2x + 5 = 17.",
  },
  {
    kind: "true-false",
    number: 12,
    prompt:
      "Perhatikan diagram panah berikut dan tentukan Benar atau Salah untuk setiap pernyataan.",
    images: [image("q12-function-mapping")],
    statements: [
      "Rumus fungsi f(x) = 3x + 1.",
      "Untuk domain x = −4, nilai fungsi adalah −13.",
      "Untuk domain x = 2h − 1, nilai fungsi adalah 6h − 2.",
    ],
    answers: [true, false, true],
    explanation:
      "Pola pemetaan memberi f(x) = 3x + 1. Nilai f(−4) = −11, bukan −13. Sementara f(2h − 1) = 3(2h − 1) + 1 = 6h − 2.",
  },
  {
    kind: "single",
    number: 13,
    prompt: "Grafik fungsi linear f(x) = −2x + 4 adalah ….",
    images: [image("q13-linear-graphs")],
    options: ["Grafik A", "Grafik B", "Grafik C", "Grafik D"],
    answer: 3,
    explanation:
      "Grafik yang benar memiliki gradien −2 dan memotong sumbu Y di (0, 4) serta sumbu X di (2, 0), yaitu grafik D.",
  },
  {
    kind: "true-false",
    number: 14,
    prompt:
      "Gunakan informasi berikut tentang ragi untuk menjawab soal 14–16. Ragi mula-mula berjumlah 5 sel pada pukul 06.00 dan membelah menjadi dua setiap 20 menit. Tentukan Benar atau Salah.",
    images: [image("q14-yeast"), image("q14-cell-cycle")],
    statements: [
      "Pada pukul 07.00, ragi telah membelah diri sebanyak 3 kali.",
      "Banyak sel ragi setelah pembelahan keempat adalah 100.",
      "Banyak sel ragi setelah 4 jam adalah 5 × 2¹².",
    ],
    answers: [true, false, true],
    explanation:
      "Siklus berlangsung tiap 20 menit. Dalam satu jam ada 3 siklus, setelah empat pembelahan ada 5 × 2⁴ = 80 sel, dan dalam 4 jam ada 12 siklus.",
  },
  {
    kind: "multiple",
    number: 15,
    prompt:
      "Dengan informasi pertumbuhan ragi pada soal sebelumnya, pilih semua jawaban yang benar.",
    images: [image("q14-cell-cycle")],
    options: [
      "Banyak sel ragi pada pukul 06.40 adalah 20.",
      "Banyak sel ragi pada pukul 07.00 adalah 30.",
      "Banyak sel ragi pada pukul 07.20 adalah 80.",
      "Banyak sel ragi pada pukul 08.00 adalah 640.",
    ],
    answers: [0, 2],
    explanation:
      "Jumlah sel berturut-turut: pukul 06.40 = 5 × 2² = 20, 07.00 = 40, 07.20 = 80, dan 08.00 = 320.",
  },
  {
    kind: "single",
    number: 16,
    prompt:
      "Ukuran sel ragi adalah 0,00054 cm. Bentuk notasi ilmiahnya dalam meter adalah ….",
    options: [
      "5,4 × 10⁻⁴ m",
      "5,4 × 10⁻⁶ m",
      "54 × 10⁻⁵ m",
      "54 × 10⁻⁶ m",
    ],
    answer: 1,
    explanation:
      "0,00054 cm = 5,4 × 10⁻⁴ cm. Karena 1 cm = 10⁻² m, ukurannya menjadi 5,4 × 10⁻⁶ m.",
  },
  {
    kind: "multiple",
    number: 17,
    prompt:
      "Harga 4 donat sama dengan harga 3 roti. Harga 2 donat dan 5 roti adalah Rp26.000. Pilih semua jawaban yang benar.",
    options: [
      "Harga satu donat adalah Rp3.000.",
      "Harga satu roti adalah Rp5.000.",
      "Selisih harga roti dan donat adalah Rp1.000.",
      "Harga 3 donat dan 2 roti adalah Rp18.000.",
    ],
    answers: [0, 2],
    explanation:
      "Misalkan harga donat d dan roti r. Dari 4d = 3r diperoleh d = 3r/4. Substitusi ke 2d + 5r = 26.000 memberi r = 4.000 dan d = 3.000. Selisihnya Rp1.000.",
  },
  {
    kind: "true-false",
    number: 18,
    prompt:
      "Sudut siku-siku dibagi menjadi dua bagian. Besar salah satu bagian 1,5 kali bagian lainnya. Tentukan Benar atau Salah.",
    statements: [
      "Besar sudut yang lebih besar adalah 54°.",
      "Besar sudut yang lebih kecil adalah 30°.",
      "Selisih besar kedua sudut adalah 18°.",
    ],
    answers: [true, false, true],
    explanation:
      "Jika sudut kecil x, maka x + 1,5x = 90°, sehingga x = 36° dan sudut besar 54°. Selisihnya 18°.",
  },
  {
    kind: "multiple",
    number: 19,
    prompt:
      "Perhatikan ukuran sisi berikut: (i) 6, 8, 10 cm; (ii) 7, 9, 12 cm; (iii) 9, 12, 14 cm; (iv) 12, 16, 21 cm. Pilih semua klasifikasi yang benar.",
    options: [
      "Ukuran (i) membentuk segitiga siku-siku.",
      "Ukuran (ii) membentuk segitiga lancip.",
      "Ukuran (iii) membentuk segitiga lancip.",
      "Ukuran (iv) membentuk segitiga tumpul.",
    ],
    answers: [0, 2, 3],
    explanation:
      "(i) memenuhi 6² + 8² = 10². (ii) tumpul karena 7² + 9² < 12². (iii) lancip karena 9² + 12² > 14². (iv) tumpul karena 12² + 16² < 21².",
  },
  {
    kind: "true-false",
    number: 20,
    prompt:
      "Gunakan informasi berikut untuk soal 20–21. Layar perahu berbentuk segitiga siku-siku ABC, dengan siku-siku di B, AB = 20 cm, BC = 15 cm, AD : DB = 3 : 2, dan DE sejajar BC. Tentukan Benar atau Salah.",
    images: [image("q20-boat-sail")],
    statements: [
      "Segitiga ADE sebangun dengan segitiga ABC.",
      "Panjang sisi DE adalah 10 cm.",
      "Panjang sisi AC adalah 25 cm.",
    ],
    answers: [true, false, true],
    explanation:
      "Karena DE sejajar BC, segitiga ADE sebangun dengan ABC. AD = 12 cm sehingga DE = (12/20) × 15 = 9 cm. AC = √(20² + 15²) = 25 cm.",
  },
  {
    kind: "multiple",
    number: 21,
    prompt:
      "Berdasarkan informasi layar perahu pada soal sebelumnya, pilih semua jawaban yang benar.",
    images: [image("q20-boat-sail")],
    options: [
      "Panjang sisi AE adalah 15 cm.",
      "Panjang sisi EC adalah 12 cm.",
      "Keliling trapesium DBCE adalah 42 cm.",
      "Perbandingan luas segitiga ADE dengan luas segitiga ABC adalah 3 : 5.",
    ],
    answers: [0, 2],
    explanation:
      "Rasio kesebangunan adalah 12:20 = 3:5, sehingga AE = 15 cm dan EC = 10 cm. Keliling DBCE = 8 + 15 + 10 + 9 = 42 cm. Perbandingan luas adalah 9:25.",
  },
  {
    kind: "true-false",
    number: 22,
    prompt:
      "Kipas kertas berbentuk juring dengan jari-jari 15 cm dan sudut pusat 120°. Tentukan Benar atau Salah.",
    images: [image("q23-folding-fan")],
    statements: [
      "Panjang pita pada tepi lengkung sebuah kipas adalah 10π cm.",
      "Luas kertas minimum untuk sebuah kipas adalah 90π cm².",
      "Perbandingan luas kipas dengan luas lingkaran berjari-jari 15 cm adalah 1 : 3.",
    ],
    answers: [true, false, true],
    explanation:
      "Panjang busur = 120/360 × 2π × 15 = 10π cm. Luas juring = 75π cm², bukan 90π cm². Juring menempati 1/3 lingkaran.",
  },
  {
    kind: "true-false",
    number: 23,
    prompt:
      "Garis PQ pada gambar mengalami rotasi, translasi, atau refleksi. Tentukan Benar atau Salah.",
    images: [image("q24-coordinate-line")],
    statements: [
      "Rotasi 90° berlawanan arah jarum jam berpusat di O(0, 0) menghasilkan persamaan x + y = −1.",
      "Translasi oleh (3, −2) menghasilkan persamaan y = x − 2.",
      "Refleksi terhadap sumbu Y menghasilkan persamaan y = −x + 1.",
    ],
    answers: [true, false, true],
    explanation:
      "Garis awal y = x + 1. Rotasi 90° menghasilkan y = −x − 1. Translasi (3, −2) menghasilkan y = x − 4, sedangkan refleksi sumbu Y menghasilkan y = −x + 1.",
  },
  {
    kind: "single",
    number: 24,
    prompt:
      "Kolam renang memiliki kedalaman 2 m di sisi dangkal dan 4 m di sisi dalam. Permukaan kolam berukuran 12 m × 5 m dan dasarnya miring teratur. Volume air maksimum adalah ….",
    images: [image("q25-pool")],
    options: ["120 m³", "180 m³", "240 m³", "360 m³"],
    answer: 1,
    explanation:
      "Penampang memanjang berbentuk trapesium dengan luas ½(2 + 4) × 12 = 36 m². Volume = 36 × 5 = 180 m³.",
  },
  {
    kind: "single",
    number: 25,
    prompt:
      "Hiasan pagar berbentuk bola beton berdiameter 42 cm. Jika 1 m³ beton bermassa 2.500 kg dan π = 22/7, perkiraan berat bola adalah ….",
    images: [image("q26-concrete-sphere")],
    options: ["49 kg", "73 kg", "85 kg", "97 kg"],
    answer: 3,
    explanation:
      "Jari-jari 0,21 m. Volume bola = 4/3 × 22/7 × 0,21³ ≈ 0,0388 m³. Massanya sekitar 0,0388 × 2.500 ≈ 97 kg.",
  },
  {
    kind: "true-false",
    number: 26,
    prompt:
      "Peta menunjukkan jalan R–T sepanjang 9 km, T–S sepanjang 12 km, P–S sepanjang 9 km, dan R–P sepanjang 12 km. Jalan R–T tegak lurus T–S. Tentukan Benar atau Salah.",
    images: [image("q28-route-map")],
    statements: [
      "Panjang jalan pintas dari R ke S adalah 15 km.",
      "Melalui jalan pintas, Dika menghemat 5 km dibandingkan melewati toko.",
      "Keliling lintasan R–T–S–P–R adalah 42 km.",
    ],
    answers: [true, false, true],
    explanation:
      "Jalan pintas = √(9² + 12²) = 15 km. Lewat toko jaraknya 21 km, jadi penghematan 6 km. Keliling lintasan = 9 + 12 + 9 + 12 = 42 km.",
  },
  {
    kind: "single",
    number: 27,
    prompt:
      "Survei kegiatan ekstrakurikuler favorit 40 siswa menghasilkan tabel berikut. Diagram lingkaran yang tepat adalah ….",
    images: [image("q29-pie-chart-options")],
    table: {
      headers: ["Kegiatan", "Frekuensi"],
      rows: [
        ["Pramuka", "12"],
        ["Futsal", "10"],
        ["Paduan suara", "8"],
        ["Robotik", "6"],
        ["Seni lukis", "4"],
      ],
    },
    options: ["Diagram A", "Diagram B", "Diagram C", "Diagram D"],
    answer: 0,
    explanation:
      "Persentase tiap kegiatan berturut-turut adalah 30%, 25%, 20%, 15%, dan 10%. Diagram A menunjukkan persentase tersebut.",
  },
  {
    kind: "multiple",
    number: 28,
    prompt:
      "Diagram batang menunjukkan nilai kuis Matematika dari 15 siswa kelas IX-B. Pilih semua jawaban yang benar.",
    images: [image("q30-score-chart")],
    options: [
      "Modus data tersebut adalah 8.",
      "Median data tersebut adalah 8.",
      "Jangkauan data tersebut adalah 4.",
      "Banyak siswa yang nilainya lebih dari 6 adalah 10.",
    ],
    answers: [0, 2],
    explanation:
      "Data berurutan memiliki modus 8. Data ke-8 (median) adalah 7. Jangkauan 8 − 4 = 4, dan jumlah siswa dengan nilai di atas 6 adalah 4 + 5 = 9.",
  },
  {
    kind: "true-false",
    number: 29,
    prompt:
      "Roda spin memiliki 8 bagian sama besar, dengan warna dan nomor seperti pada gambar. Tentukan Benar atau Salah.",
    images: [image("q31-spinner")],
    statements: [
      "Peluang jarum berhenti di warna merah adalah 3/8.",
      "Peluang jarum berhenti pada bilangan genap adalah 3/8.",
      "Jika roda diputar 80 kali, frekuensi harapan jarum berhenti di warna biru adalah 20 kali.",
    ],
    answers: [true, false, true],
    explanation:
      "Ada 3 bidang merah dari 8 dan 4 bilangan genap dari 8. Warna biru ada 2 bidang, sehingga frekuensi harapan 80 × 2/8 = 20 kali.",
  },
  {
    kind: "true-false",
    number: 30,
    prompt:
      "Rani melempar sebuah dadu 60 kali. Hasilnya disajikan dalam tabel berikut. Tentukan Benar atau Salah.",
    images: [image("q32-dice")],
    table: {
      headers: ["Mata dadu", "1", "2", "3", "4", "5", "6"],
      rows: [["Frekuensi", "8", "12", "9", "11", "10", "10"]],
    },
    statements: [
      "Frekuensi relatif munculnya mata dadu 2 adalah 1/5.",
      "Frekuensi relatif munculnya mata dadu ganjil adalah 1/2.",
      "Frekuensi relatif munculnya mata dadu lebih dari 4 sama dengan peluang teoretisnya.",
    ],
    answers: [true, false, true],
    explanation:
      "Frekuensi relatif angka 2 ialah 12/60 = 1/5. Frekuensi angka ganjil = 27/60 = 9/20, bukan 1/2. Frekuensi angka 5 atau 6 = 20/60 = 1/3, sama dengan peluang teoretis 2/6.",
  },
];
