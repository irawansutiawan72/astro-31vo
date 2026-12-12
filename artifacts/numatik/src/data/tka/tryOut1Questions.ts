type QuestionBase = {
  number: number;
  prompt: string;
  explanation: string;
  images?: string[];
  optionImages?: string[];
  imageLayout?: "feature-grid";
  table?: { headers: string[]; rows: string[][] };
};

type TryOutSourceQuestion =
  | (QuestionBase & { kind: "single"; options: string[]; answer: number })
  | (QuestionBase & { kind: "multiple"; options: string[]; answers: number[] })
  | (QuestionBase & { kind: "true-false"; statements: string[]; answers: boolean[] });

const image = (number: number, count = 1, start = 1) =>
  Array.from(
    { length: count },
    (_, index) =>
      `/tka-try-out-paket-1/q${String(number).padStart(2, "0")}-${String(index + start).padStart(2, "0")}.png`,
  );

const svgImage = (name: string) => `/tka-try-out-paket-1/${name}.svg`;

export const tryOut1Questions: TryOutSourceQuestion[] = [
  {
    kind: "single",
    number: 1,
    prompt: "Hasil dari operasi bilangan berpangkat berikut adalah ....",
    options: ["5⁻⁹", "5⁻¹", "5⁻⁵", "5⁵"],
    answer: 2,
    explanation: "(5⁴ × 5⁻⁷) ÷ 5² = 5⁴⁻⁷⁻² = 5⁻⁵.",
    images: [svgImage("q01-equation")],
  },
  {
    kind: "multiple",
    number: 2,
    prompt:
      "Tari membeli dua hadiah seharga Rp100.000,00 untuk dikirim ke alamat berbeda, sehingga melakukan dua transaksi. Pada setiap transaksi ia dapat memilih satu voucher cashback. Jika Tari menginginkan cashback lebih dari Rp10.000,00, voucher mana saja yang harus dipilih?",
    options: ["Voucher A", "Voucher B", "Voucher C", "Voucher D"],
    answers: [0, 2],
    explanation:
      "Voucher A memberikan Rp20.000,00 dan voucher C memberikan Rp15.000,00 setelah dibatasi. Voucher B dan D memberikan kurang dari Rp10.000,00.",
    images: image(2),
  },
  {
    kind: "true-false",
    number: 3,
    prompt:
      "Tari memiliki voucher A, B, dan C untuk berbelanja online. Tentukan Benar atau Salah untuk setiap pernyataan berikut!",
    statements: [
      "Untuk transaksi Rp40.000,00, voucher C memberikan cashback terbesar.",
      "Untuk transaksi Rp500.000,00, voucher A memberikan cashback terbesar.",
      "Untuk transaksi Rp1.500.000,00, voucher B memberikan cashback terbesar.",
    ],
    answers: [true, false, true],
    explanation:
      "Cashback terbesar berturut-turut adalah voucher C, B, dan B untuk nominal Rp40.000, Rp500.000, dan Rp1.500.000.",
    imageLayout: "feature-grid",
    images: image(3, 4),
  },
  {
    kind: "single",
    number: 4,
    prompt:
      "Buah yang akan diteliti pertama adalah buah yang memiliki berat terbesar dan kandungan air paling banyak. Buah yang dipilih adalah ....",
    options: ["Buah A", "Buah B", "Buah C", "Buah D"],
    answer: 3,
    explanation:
      "Buah D memiliki berat terbesar, 96,35 g, dan kandungan air terbanyak, 140,25 mL.",
    table: {
      headers: ["Buah", "Berat (g)", "Kandungan air (mL)"],
      rows: [
        ["A", "96,305", "140,2"],
        ["B", "89,9", "139,95"],
        ["C", "96,3", "140,205"],
        ["D", "96,35", "140,25"],
      ],
    },
  },
  {
    kind: "single",
    number: 5,
    prompt:
      "Berdasarkan panduan penyimpanan makanan pada gambar, berapa suhu yang direkomendasikan untuk menyimpan es krim?",
    options: [
      "23 derajat di atas 0 °C",
      "23 derajat di bawah 0 °C",
      "21 derajat di bawah 0 °C",
      "21 derajat di atas 0 °C",
    ],
    answer: 1,
    explanation: "Suhu rekomendasi es krim adalah −23 °C, yaitu 23 derajat di bawah 0 °C.",
    images: image(5),
  },
  {
    kind: "true-false",
    number: 6,
    prompt:
      "Diketahui bentuk aljabar 3mn − n² + 4m²n + mn² + 8. Tentukan Benar atau Salah untuk setiap pernyataan berikut!",
    statements: [
      "Terdapat 3 variabel, yaitu m, n, dan mn.",
      "Konstanta pada bentuk aljabar tersebut adalah 8.",
      "Bilangan 3, −1, 4, dan 1 merupakan koefisien.",
    ],
    answers: [false, true, true],
    explanation:
      "Variabelnya hanya m dan n. Konstanta adalah 8 dan koefisien suku berturut-turut adalah 3, −1, 4, dan 1.",
  },
  {
    kind: "true-false",
    number: 7,
    prompt:
      "Perhatikan diagram panah pada gambar. Tentukan apakah diagram 1, diagram 2, dan diagram 3 merupakan fungsi!",
    statements: ["Diagram 1", "Diagram 2", "Diagram 3"],
    answers: [true, false, true],
    explanation:
      "Diagram 1 dan 3 memasangkan setiap anggota domain tepat satu kali. Pada diagram 2, anggota 9 memiliki dua pasangan.",
    images: image(7),
  },
  {
    kind: "true-false",
    number: 8,
    prompt:
      "Biaya pemasangan awal PDAM adalah Rp600.000,00 dan tarif pemakaian ditunjukkan pada grafik. Tentukan Benar atau Salah untuk setiap pernyataan berikut!",
    statements: [
      "Jumlah pemakaian air mencapai 70 m³.",
      "Tanpa pemasangan baru, biaya pemakaian adalah Rp300.000,00.",
      "Tarif Rp1.100.000,00 tercapai pada pemakaian 100 m³ dengan pemasangan baru.",
    ],
    answers: [true, false, true],
    explanation:
      "Grafik menunjukkan tarif 600.000 + 5.000x. Untuk biaya Rp950.000, pemakaian 70 m³; tanpa pemasangan biayanya Rp350.000.",
    images: image(8),
  },
  {
    kind: "true-false",
    number: 9,
    prompt:
      "Lestari hanya akan menanam pohon jambu di lokasi 1, 3, dan 4 pada lahan yang masih kosong. Tentukan apakah koordinat berikut dapat ditanami pohon jambu!",
    statements: ["(7, 8)", "(−5, 4)", "(8, −3)", "(−7, −2)"],
    answers: [true, false, false, true],
    explanation:
      "(7, 8) dan (−7, −2) berada pada lokasi yang memenuhi syarat. Koordinat (−5, 4) berada di lokasi 2 dan (8, −3) berada pada petak yang sudah ditanami.",
    images: image(9),
  },
  {
    kind: "single",
    number: 10,
    prompt:
      "Diketahui pertidaksamaan 5x + 6 > 2x − 15. Garis bilangan yang menunjukkan himpunan penyelesaiannya adalah ....",
    options: ["A", "B", "C", "D"],
    answer: 2,
    explanation:
      "5x + 6 > 2x − 15 menghasilkan x > −7. Titik −7 tidak termasuk dan arsiran mengarah ke kanan.",
    optionImages: image(10, 4),
  },
  {
    kind: "single",
    number: 11,
    prompt:
      "Harga dua kotak kue lapis dan tiga kotak kue nagasari adalah Rp31.000,00. Harga tiga kotak kue lapis dan dua kotak kue nagasari adalah Rp34.000,00. Berapa harga empat kotak kue lapis dan satu kotak kue nagasari?",
    options: ["Rp13.000,00", "Rp29.000,00", "Rp37.000,00", "Rp65.000,00"],
    answer: 2,
    explanation:
      "Diperoleh harga kue lapis Rp8.000,00 dan kue nagasari Rp5.000,00, sehingga 4L + N = Rp37.000,00.",
    images: image(11),
  },
  {
    kind: "single",
    number: 12,
    prompt:
      "Andi, Bima, dan Citra membeli buku gambar dan spidol. Jika harga satu buku gambar adalah x dan harga satu spidol adalah y, bentuk aljabar untuk total belanja ketiganya adalah ....",
    options: ["15x + 6y", "40x + 16y", "35x + 14y", "5x + 2y"],
    answer: 1,
    explanation:
      "Jumlah buku adalah 5 + 15 + 20 = 40 dan jumlah spidol adalah 2 + 6 + 8 = 16.",
    images: image(12),
  },
  {
    kind: "single",
    number: 13,
    prompt:
      "Jika x adalah berat cucian dalam kilogram, rumus fungsi f(x) yang menyatakan biaya laundry adalah ....",
    options: [
      "f(x) = 1.500x + 3.000",
      "f(x) = 1.500x + 9.000",
      "f(x) = 2.000x + 1.000",
      "f(x) = 2.000x + 3.000",
    ],
    answer: 0,
    explanation:
      "Gradien adalah (15.000 − 9.000) ÷ (8 − 4) = 1.500. Dengan (4, 9.000), diperoleh b = 3.000.",
    images: image(13),
  },
  {
    kind: "single",
    number: 14,
    prompt:
      "Jika dinding dihias dengan 10 tingkat susunan keramik, jumlah total keramik pada tingkat ke-10 adalah ....",
    options: ["20 keramik", "22 keramik", "24 keramik", "44 keramik"],
    answer: 1,
    explanation:
      "Tingkat ke-n memuat 2n + 2 keramik, sehingga tingkat ke-10 memuat 22 keramik.",
    images: image(14),
  },
  {
    kind: "true-false",
    number: 15,
    prompt:
      "Dua dinding dengan 8 tingkat akan dihias, tetapi tersedia 60 keramik lingkaran dan 90 keramik persegi. Tentukan Benar atau Salah untuk setiap pernyataan berikut!",
    statements: [
      "Diperlukan tambahan 14 keramik lingkaran.",
      "Diperlukan tambahan 14 keramik persegi.",
      "Diperlukan tambahan total 26 keramik.",
    ],
    answers: [false, true, true],
    explanation:
      "Dua dinding memerlukan 72 lingkaran dan 104 persegi, sehingga kekurangannya berturut-turut 12 dan 14, atau 26 seluruhnya.",
    images: image(15),
  },
  {
    kind: "single",
    number: 16,
    prompt: "Garis AB dan garis PQ berpotongan di titik Q. Nilai x yang tepat adalah ....",
    options: ["11°", "15°", "17°", "30°"],
    answer: 1,
    explanation:
      "Sudut AQP dan PQB berpelurus, sehingga 78 + 6x + 12 = 180 dan x = 15.",
    images: image(16),
  },
  {
    kind: "single",
    number: 17,
    prompt:
      "Rusuk AC pada sisi tutup ABC akan berhimpit dengan rusuk pada sisi tegak prisma nomor ....",
    options: ["1", "2", "3", "4"],
    answer: 3,
    explanation:
      "Rusuk AC berukuran 3 dan berhimpit dengan sisi tegak yang bersebelahan di titik A, yaitu nomor 4.",
    images: image(17),
  },
  {
    kind: "single",
    number: 18,
    prompt: "Garis l sejajar dengan garis m. Berdasarkan gambar, nilai b adalah ....",
    options: ["48", "62", "70", "110"],
    answer: 2,
    explanation:
      "Sudut dalam berseberangan menghasilkan 48°. Pada garis lurus, 48 + b + 62 = 180, sehingga b = 70°.",
    images: image(18),
  },
  {
    kind: "single",
    number: 19,
    prompt:
      "Tangga memiliki 9 anak tangga dengan tinggi 20 cm dan panjang mendatar 240 cm. Jenis bahan pagar yang cukup dengan sisa paling sedikit adalah ....",
    options: ["Pagar kayu jati", "Pagar kayu meranti", "Pagar besi", "Pagar aluminium"],
    answer: 2,
    explanation:
      "Panjang pagar satu sisi adalah 3 m, sehingga dua sisi membutuhkan 6 m. Besi sepanjang 6,5 m memiliki sisa paling sedikit.",
    images: image(19),
  },
  {
    kind: "single",
    number: 20,
    prompt:
      "Segitiga ABC ditranslasikan oleh T = (−2, −3). Bayangan segitiga ABC dan segitiga DEF akan saling ....",
    options: ["sejajar", "tegak lurus", "berhimpit", "berpotongan"],
    answer: 0,
    explanation:
      "Kedua segitiga kongruen dan sisi-sisi bersesuaiannya sejajar, tetapi tidak berhimpit atau berpotongan.",
    images: image(20),
  },
  {
    kind: "single",
    number: 21,
    prompt:
      "Luas juring A, B, dan C berbanding dengan sudut pusatnya. Pernyataan yang benar adalah ....",
    options: [
      "Luas juring B tiga kali luas juring C",
      "Luas juring A setengah dari luas juring B",
      "Luas juring C dua kali luas juring A",
      "Luas juring A empat kali luas juring C",
    ],
    answer: 1,
    explanation:
      "Perbandingan sudut pusat A : B : C = 2 : 4 : 1, sehingga luas A adalah setengah luas B.",
    images: image(21),
  },
  {
    kind: "single",
    number: 22,
    prompt:
      "Dua persegi panjang sebangun dan luas persegi panjang besar adalah 270 cm². Keliling persegi panjang kecil adalah ....",
    options: ["11 cm", "22 cm", "30 cm", "66 cm"],
    answer: 1,
    explanation:
      "Skala panjang adalah 1 : 3, sehingga lebar kecil adalah 5 cm dan kelilingnya 2(6 + 5) = 22 cm.",
    images: image(22),
  },
  {
    kind: "multiple",
    number: 23,
    prompt:
      "Tangki minyak jenis B berisi 1.200 liter. Sebanyak 150 botol berukuran 2 liter telah diisi, dan sisa minyak dikemas ke jeriken 5 liter. Pilih semua pernyataan yang benar!",
    options: [
      "Jumlah kemasan botol lebih banyak daripada jeriken.",
      "Total kemasan botol dan jeriken yang terisi adalah 330.",
      "Sisa minyak di tangki cukup untuk mengisi 1 kemasan botol.",
      "Banyak kemasan jeriken yang terisi minyak adalah 180.",
    ],
    answers: [1, 3],
    explanation:
      "Sisa minyak 900 liter menghasilkan 180 jeriken, sehingga total kemasan adalah 330.",
    images: image(23),
  },
  {
    kind: "true-false",
    number: 24,
    prompt:
      "Tangki minyak jenis A berisi 900 liter dan jenis B berisi 1.200 liter. Tentukan apakah setiap kemungkinan pembagian jeriken berikut mungkin!",
    statements: [
      "Bu Susi membawa 28 jeriken jenis A dan 36 jeriken jenis B.",
      "Pak Angga membawa 45 jeriken jenis A dan 30 jeriken jenis B.",
      "Bu Susi membawa 20 jeriken jenis A dan Pak Angga membawa 45 jeriken jenis B.",
    ],
    answers: [true, false, true],
    explanation:
      "Kemungkinan pertama dan ketiga dapat memenuhi seluruh volume tangki, sedangkan kemungkinan kedua tidak karena jenis A habis tanpa bagian untuk Bu Susi.",
    images: image(24),
  },
  {
    kind: "single",
    number: 25,
    prompt:
      "Diagram garis manakah yang menunjukkan penyajian data dari salah satu hasil produksi kopi atau kakao dengan benar?",
    options: ["A", "B", "C", "D"],
    answer: 2,
    explanation:
      "Diagram C menyajikan data kakao secara benar dan berurutan dari tahun 2018 hingga 2024.",
    optionImages: image(25, 4),
  },
  {
    kind: "single",
    number: 26,
    prompt:
      "Dalam 12 minggu terakhir, waktu menonton video pendek yang paling sering dihabiskan Mira setiap minggunya adalah ....",
    options: ["18 jam", "22 jam", "24 jam", "28 jam"],
    answer: 2,
    explanation: "Durasi 24 jam muncul tiga kali, lebih sering daripada durasi lainnya.",
    images: image(26),
  },
  {
    kind: "multiple",
    number: 27,
    prompt:
      "Pilih semua pernyataan yang benar mengenai perkembangan kebiasaan menonton Mira!",
    options: [
      "Fase kedua berkurang 3 jam.",
      "Fase pertama berkurang 5 jam.",
      "Fase penyembuhan berkurang 7 jam.",
      "Fase akhir berkurang 6 jam.",
    ],
    answers: [0, 2],
    explanation:
      "Rata-rata fase pertama, kedua, dan ketiga berturut-turut 28, 24, dan 21 jam. Jadi fase kedua turun 3 jam dan fase penyembuhan turun 7 jam.",
    images: image(27),
  },
  {
    kind: "single",
    number: 28,
    prompt:
      "Setelah Dika mengambil 3 Bimo dan 1 Nala dari 24 kotak misteri, Sari mengambil satu kotak. Peluang Sari mendapatkan Bimo adalah ....",
    options: ["6/24", "9/24", "9/20", "6/20"],
    answer: 3,
    explanation: "Tersisa 20 kotak dengan 6 Bimo, sehingga peluangnya 6/20.",
    images: image(28),
    optionImages: ["q28-choice-a", "q28-choice-b", "q28-choice-c", "q28-choice-d"].map(svgImage),
  },
  {
    kind: "single",
    number: 29,
    prompt:
      "Jika satu telur dipilih secara acak dari 100 telur, peluang telur tersebut menetas dalam 14 hari ke depan adalah ....",
    options: ["1/4", "1/5", "9/20", "11/20"],
    answer: 1,
    explanation:
      "Hanya 20 telur berusia 16 hari yang menetas dalam 12 hari, sehingga peluangnya 20/100 = 1/5.",
    images: image(29),
    optionImages: ["q29-choice-a", "q29-choice-b", "q29-choice-c", "q29-choice-d"].map(svgImage),
  },
  {
    kind: "multiple",
    number: 30,
    prompt:
      "Setelah tiga kertas dengan kode sama diambil, tersisa 33 lembar dan peluang kertas kode C adalah 4/11. Pilih semua kemungkinan jumlah kertas kode B mula-mula!",
    options: ["11 lembar", "12 lembar", "13 lembar", "15 lembar"],
    answers: [2, 3],
    explanation:
      "Kertas C tersisa 12 lembar dan kertas B harus lebih banyak dari C. Jumlah B mula-mula yang mungkin adalah 13 atau 15 lembar.",
    images: image(30),
  },
];
