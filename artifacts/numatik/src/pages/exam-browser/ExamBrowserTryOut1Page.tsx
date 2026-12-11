import ExamBrowserTryOutBasePage, {
  type TryOutContext,
  type TryOutQuestion,
} from "./ExamBrowserTryOutBasePage";

const CONTEXTS: TryOutContext[] = [
  {
    title: "Frekuensi hasil pemutaran roda spin",
    range: "23–23",
    body: "Angka 1 sampai 8 muncul dengan frekuensi berturut-turut 6, 9, 7, 8, 5, 10, 8, dan 7 kali dalam 60 putaran.",
  },
];

const QUESTIONS: TryOutQuestion[] = [
  {
    number: 1,
    prompt: "Hasil dari 48 − 6 × 7 + 36 : (−4) adalah ....",
    options: ["A. −9", "B. −3", "C. 3", "D. 9"],
    correct: 1,
  },
  {
    number: 2,
    prompt:
      "Operasi “#” berarti kurangkan empat kali bilangan pertama dengan bilangan kedua, kemudian kalikan hasilnya dengan bilangan kedua. Hasil dari 3 # (2 # (−1)) adalah ....",
    options: ["A. −189", "B. −99", "C. 99", "D. 189"],
    correct: 0,
  },
  {
    number: 3,
    prompt:
      "Jika p = −4, q = 6, dan r = −3, tentukan Benar atau Salah untuk setiap pernyataan berikut!",
    kind: "true-false",
    statements: [
      "Nilai pq + 2r adalah −30.",
      "Nilai p(q − r) + qr adalah −18.",
      "Selisih dari pqr dengan (p − q) adalah 82.",
    ],
    correct: 23,
  },
  {
    number: 4,
    prompt:
      "Toko Maju Jaya membeli 40 kaos dengan harga Rp60.000 per potong. Sebanyak 30 kaos dijual Rp80.000 per potong dan sisanya mendapat diskon 25%. Semua kaos habis terjual. Pilih semua pernyataan yang benar!",
    kind: "multiple",
    statements: [
      "Modal pembelian seluruh kaos adalah Rp2.400.000.",
      "Harga jual kaos setelah diskon adalah Rp65.000 per potong.",
      "Total hasil penjualan seluruh kaos adalah Rp3.000.000.",
      "Persentase keuntungan toko terhadap modal adalah 30%.",
    ],
    correct: 5,
  },
  {
    number: 5,
    prompt:
      "Sebuah tas dijual seharga Rp400.000. Toko memberikan diskon 15%, lalu potongan tambahan Rp20.000 untuk pembeli dengan kartu member. Tentukan Benar atau Salah!",
    kind: "true-false",
    statements: [
      "Besar diskon 15% adalah Rp60.000.",
      "Harga yang dibayar Bu Rani adalah Rp330.000.",
      "Jika harga beli tas oleh toko Rp250.000, persentase keuntungan toko adalah 28%.",
    ],
    correct: 23,
  },
  {
    number: 6,
    prompt:
      "Sebuah mobil menempuh jarak 180 km dengan menghabiskan 15 liter bensin. Dengan konsumsi yang sama, bensin yang diperlukan untuk menempuh 252 km adalah ....",
    options: ["A. 18 liter", "B. 20 liter", "C. 21 liter", "D. 24 liter"],
    correct: 2,
  },
  {
    number: 7,
    prompt:
      "Proyek pembangunan jembatan direncanakan selesai dalam 30 hari oleh 18 pekerja. Setelah 10 hari, proyek dihentikan selama 5 hari karena cuaca buruk. Banyak tambahan pekerja agar proyek selesai tepat waktu adalah ....",
    options: ["A. 4 pekerja", "B. 5 pekerja", "C. 6 pekerja", "D. 8 pekerja"],
    correct: 2,
  },
  {
    number: 8,
    prompt:
      "Perhatikan peta skema berikut. Lina berkendara dari Kota A ke Kota D melalui Kota B, sedangkan Doni melalui Kota C. Pilih semua pernyataan yang benar!",
    kind: "multiple",
    image: "/tka-try-out-paket-1/q08.png",
    statements: [
      "Jarak tempuh Lina adalah 330 km.",
      "Jarak tempuh Doni adalah 360 km.",
      "Selisih jarak tempuh Lina dan Doni adalah 60 km.",
      "Jika kecepatan keduanya sama, perbandingan waktu tempuh Lina dan Doni adalah 13 : 11.",
    ],
    correct: 5,
  },
  {
    number: 9,
    prompt:
      "Rina memperbesar foto berukuran 20 cm × 12 cm. Panjang foto baru 10 cm lebih panjang daripada foto semula dan kedua foto sebangun. Tentukan Benar atau Salah!",
    kind: "true-false",
    statements: [
      "Lebar foto yang sudah diperbesar adalah 18 cm.",
      "Perbandingan luas foto baru dengan foto semula adalah 3 : 2.",
      "Jika foto baru diberi bingkai selebar 2 cm pada setiap sisi, luas bingkai adalah 208 cm².",
    ],
    correct: 23,
  },
  {
    number: 10,
    prompt:
      "Perbandingan umur Dika dan Eka saat ini adalah 2 : 3, sedangkan perbandingan umur Eka dan Fani adalah 6 : 7. Tentukan Benar atau Salah!",
    kind: "true-false",
    statements: [
      "Perbandingan umur Dika, Eka, dan Fani sekarang adalah 2 : 3 : 7.",
      "Jika usia Eka 18 tahun, usia Dika adalah 12 tahun.",
      "Jika usia Fani 21 tahun, jumlah usia ketiganya adalah 51 tahun.",
    ],
    correct: 25,
  },
  {
    number: 11,
    prompt:
      "Persediaan pakan cukup untuk 40 ekor ayam selama 15 hari. Jika jumlah ayam menjadi 60 ekor, pakan tersebut habis dalam ....",
    options: ["A. 8 hari", "B. 9 hari", "C. 10 hari", "D. 12 hari"],
    correct: 2,
  },
  {
    number: 12,
    prompt:
      "Tiang bendera setinggi 12 m ditopang kawat yang dipasang dari puncak tiang ke tanah. Jarak kaki tiang ke ujung kawat di tanah 9 m. Panjang kawat adalah ....",
    image: "/tka-try-out-paket-1/q12.png",
    options: ["A. 13 m", "B. 15 m", "C. 17 m", "D. 21 m"],
    correct: 1,
  },
  {
    number: 13,
    prompt:
      "Perhatikan trapesium siku-siku berikut. Diketahui AB + DC = 40 cm, AB : DC = 3 : 2, dan BC = 17 cm. Pilih semua pernyataan yang benar!",
    kind: "multiple",
    image: "/tka-try-out-paket-1/q13.png",
    statements: [
      "Panjang AB dan DC berturut-turut adalah 24 cm dan 16 cm.",
      "Tinggi trapesium tersebut adalah 12 cm.",
      "Keliling trapesium ABCD adalah 72 cm.",
      "Luas trapesium ABCD adalah 320 cm².",
    ],
    correct: 5,
  },
  {
    number: 14,
    prompt:
      "Lapangan berbentuk persegi panjang memiliki lebar 15 m dan diagonal 25 m. Keliling lapangan tersebut adalah ....",
    options: ["A. 60 m", "B. 70 m", "C. 80 m", "D. 100 m"],
    correct: 1,
  },
  {
    number: 15,
    prompt:
      "Perhatikan gambar segitiga sama sisi berikut. Tentukan Benar atau Salah untuk setiap pernyataan!",
    kind: "true-false",
    image: "/tka-try-out-paket-1/q15.png",
    statements: [
      "Nilai x yang memenuhi adalah 3.",
      "Nilai y yang memenuhi adalah 3.",
      "Keliling segitiga tersebut adalah 24 cm.",
    ],
    correct: 23,
  },
  {
    number: 16,
    prompt:
      "Harga 3 buku tulis dan 2 pensil adalah Rp19.000, sedangkan harga 2 buku tulis dan 4 pensil adalah Rp18.000. Harga 4 buku tulis dan 3 pensil adalah ....",
    options: ["A. Rp24.000", "B. Rp25.000", "C. Rp26.000", "D. Rp28.000"],
    correct: 2,
  },
  {
    number: 17,
    prompt:
      "Sistem persamaan 2x + ay = 8 dan bx − 6y = −16 mempunyai tak hingga banyak solusi. Pilih semua pernyataan yang benar!",
    kind: "multiple",
    statements: [
      "Nilai a = 3.",
      "Nilai b = 4.",
      "Nilai a + b = −1.",
      "Nilai a − b = −7.",
    ],
    correct: 5,
  },
  {
    number: 18,
    prompt:
      "Diketahui fungsi f(x) = ax + b dengan f(2) = 7 dan f(−1) = −2. Nilai f(5) adalah ....",
    options: ["A. 13", "B. 15", "C. 16", "D. 18"],
    correct: 2,
  },
  {
    number: 19,
    prompt:
      "Grafik menunjukkan volume air dalam sebuah tangki yang dikuras melalui keran. Pilih semua pernyataan yang benar!",
    kind: "multiple",
    image: "/tka-try-out-paket-1/q19.png",
    statements: [
      "Debit air yang keluar dari keran adalah 40 liter/menit.",
      "Rumus volume air setelah t menit adalah V(t) = 480 + 40t.",
      "Volume air setelah keran dibuka selama 5 menit adalah 280 liter.",
      "Tangki kosong setelah keran dibuka selama 10 menit.",
    ],
    correct: 5,
  },
  {
    number: 20,
    prompt:
      "Garis k sejajar dengan garis l, sedangkan garis m tegak lurus dengan garis k. Pilih semua pernyataan yang benar!",
    kind: "multiple",
    image: "/tka-try-out-paket-1/q20.png",
    statements: [
      "Gradien garis k adalah −2.",
      "Gradien garis m adalah 2.",
      "Persamaan garis l adalah 2x + y = −4.",
      "Persamaan garis m adalah x − 2y = 0.",
    ],
    correct: 13,
  },
  {
    number: 21,
    prompt:
      "Titik B(p, q) ditranslasikan oleh (3, −4), kemudian dicerminkan terhadap sumbu X sehingga diperoleh B″(7, 2). Tentukan Benar atau Salah!",
    kind: "true-false",
    statements: [
      "p adalah bilangan prima.",
      "q adalah bilangan genap.",
      "3p − q = 10.",
    ],
    correct: 25,
  },
  {
    number: 22,
    prompt:
      "Bayangan titik P(−2, 3) oleh dilatasi berpusat di O(0, 0) dengan faktor skala 3, kemudian translasi (4, −5), adalah ....",
    options: ["A. (−2, 4)", "B. (−10, 14)", "C. (−6, 9)", "D. (2, 4)"],
    correct: 0,
  },
  {
    number: 23,
    prompt:
      "Roda spin dengan 8 sektor sama besar bernomor 1 sampai 8 diputar 60 kali. Pilih semua pernyataan yang benar!",
    kind: "multiple",
    image: "/tka-try-out-paket-1/q23.png",
    statements: [
      "Frekuensi relatif muncul angka 6 adalah 1/6.",
      "Peluang empiris muncul bilangan prima adalah 29/60.",
      "Peluang teoretis muncul bilangan genap adalah 3/8.",
      "Peluang empiris muncul angka kurang dari 3 adalah 1/3.",
    ],
    correct: 3,
  },
  {
    number: 24,
    prompt:
      "Sebuah kantong berisi 5 bola merah, 7 bola biru, dan 8 bola kuning identik. Peluang terambil bola yang bukan berwarna biru adalah ....",
    options: ["A. 7/20", "B. 2/5", "C. 13/20", "D. 3/4"],
    correct: 2,
  },
  {
    number: 25,
    prompt:
      "Perhatikan diagram hasil ulangan Matematika 20 siswa kelas IX C. Tentukan Benar atau Salah!",
    kind: "true-false",
    image: "/tka-try-out-paket-1/q25.png",
    statements: [
      "Nilai modus lebih besar dari nilai median.",
      "Nilai rata-rata dari data tersebut adalah 75.",
      "Jangkauan kuartil data tersebut adalah 15.",
    ],
    correct: 23,
  },
  {
    number: 26,
    prompt:
      "Bak air berbentuk balok berukuran 120 cm × 50 cm × 80 cm terisi penuh. Pak Hadi mengambil 18 ember air, masing-masing berisi 2,5 liter. Tentukan Benar atau Salah!",
    kind: "true-false",
    statements: [
      "Volume air dalam bak ketika terisi penuh adalah 480 liter.",
      "Banyak air yang dipakai Pak Hadi adalah 40 liter.",
      "Jika bak tidak diisi lagi, volume sisa air adalah 435 liter.",
    ],
    correct: 23,
  },
  {
    number: 27,
    prompt:
      "Diagram lingkaran menunjukkan kegiatan ekstrakurikuler 120 siswa. Tentukan Benar atau Salah!",
    kind: "true-false",
    image: "/tka-try-out-paket-1/q27.png",
    statements: [
      "Besar sudut sektor Seni (x) adalah 72°.",
      "Banyak siswa peserta Robotik adalah 15 orang.",
      "Selisih banyak peserta Pramuka dan PMR adalah 18 orang.",
    ],
    correct: 23,
  },
  {
    number: 28,
    prompt:
      "Perhatikan jaring-jaring kubus berikut. Panjang sisi setiap persegi adalah 6 cm. Pilih semua pernyataan yang benar!",
    kind: "multiple",
    image: "/tka-try-out-paket-1/q28.png",
    statements: [
      "Persegi bernomor 1 berhadapan dengan persegi bernomor 3.",
      "Persegi bernomor 5 berhadapan dengan persegi bernomor 2.",
      "Luas jaring-jaring kubus tersebut adalah 216 cm².",
      "Volume kubus yang terbentuk adalah 180 cm³.",
    ],
    correct: 5,
  },
  {
    number: 29,
    prompt:
      "Bangun pada gambar merupakan gabungan tabung dan kerucut dengan diameter sama. Tinggi tabung 14 cm dan tinggi seluruh bangun 22 cm. Pilih semua pernyataan yang benar!",
    kind: "multiple",
    image: "/tka-try-out-paket-1/q29.png",
    statements: [
      "Panjang garis pelukis kerucut adalah 10 cm.",
      "Luas selimut kerucut adalah 60π cm².",
      "Luas selimut tabung adalah 148π cm².",
      "Luas permukaan bangun ruang tersebut adalah 264π cm².",
    ],
    correct: 11,
  },
  {
    number: 30,
    prompt:
      "Pak Joko membuat kolam ikan berbentuk persegi panjang dengan panjang p 4 m lebih dari lebarnya ℓ dan keliling kurang dari 40 m. Tentukan Benar atau Salah!",
    kind: "true-false",
    statements: [
      "p = ℓ − 4.",
      "p + ℓ < 20.",
      "ℓ < 8.",
    ],
    correct: 25,
  },
];

const ExamBrowserTryOut1Page = () => (
  <ExamBrowserTryOutBasePage packageNumber={1} questions={QUESTIONS} contexts={CONTEXTS} />
);

export default ExamBrowserTryOut1Page;
