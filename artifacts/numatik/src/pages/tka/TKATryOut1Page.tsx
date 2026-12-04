import TkaTryOutPage, {
  type TkaTryOutQuestion,
} from "@/components/tka/TkaTryOutPage";

type Question = TkaTryOutQuestion;

const QUESTIONS: Question[] = [
  {
    number: 1,
    topic: "Bilangan berpangkat",
    prompt: (
      <>
        Hasil dari operasi berikut adalah .... <strong>(5⁴ × 5⁻²) ÷ 5³</strong>
      </>
    ),
    options: ["A. 5⁻³", "B. 5⁻¹", "C. 5¹", "D. 5³"],
  },
  {
    number: 2,
    topic: "Aritmetika sosial",
    prompt: (
      <>
        Sebuah tas seharga Rp240.000,00 mendapat diskon 25%. Besar potongan
        harga yang diperoleh adalah ....
      </>
    ),
    options: [
      "A. Rp60.000,00",
      "B. Rp65.000,00",
      "C. Rp75.000,00",
      "D. Rp80.000,00",
    ],
  },
  {
    number: 3,
    topic: "Membaca data",
    prompt: (
      <>
        Data berat empat buah adalah P = 142,5 gram, Q = 156,2 gram, R = 151,8
        gram, dan S = 148,6 gram. Buah dengan berat paling besar adalah ....
      </>
    ),
    options: ["A. Buah P", "B. Buah Q", "C. Buah R", "D. Buah S"],
  },
  {
    number: 4,
    topic: "Bilangan bulat",
    prompt: (
      <>
        Suhu penyimpanan Vaksin K adalah −18°C. Pernyataan yang tepat tentang
        suhu tersebut adalah ....
      </>
    ),
    options: [
      "A. 18°C di bawah titik beku",
      "B. 18°C di atas titik beku",
      "C. 8°C di bawah titik beku",
      "D. 8°C di atas titik beku",
    ],
  },
  {
    number: 5,
    topic: "Bentuk aljabar",
    prompt: (
      <>
        Sederhanakan bentuk aljabar berikut: <strong>4x + 3y + 2x − y</strong>.
      </>
    ),
    options: ["A. 6x + 2y", "B. 6x + 4y", "C. 2x + 2y", "D. 2x + 4y"],
  },
  {
    number: 6,
    topic: "Relasi dan fungsi",
    prompt: (
      <>
        Diketahui pasangan (2, 9.000) dan (4, 15.000). Jika hubungan harga
        dinyatakan dengan f(x) = ax + b, rumus fungsi yang sesuai adalah ....
      </>
    ),
    options: [
      "A. f(x) = 3.000x + 3.000",
      "B. f(x) = 3.000x + 1.000",
      "C. f(x) = 2.000x + 5.000",
      "D. f(x) = 2.500x + 4.000",
    ],
  },
  {
    number: 7,
    topic: "Pola bilangan",
    prompt: (
      <>
        Banyak ubin pada pola ke-n dirumuskan dengan 3n + 2. Banyak ubin pada
        pola ke-8 adalah ....
      </>
    ),
    options: ["A. 22 ubin", "B. 24 ubin", "C. 26 ubin", "D. 28 ubin"],
  },
  {
    number: 8,
    topic: "Pertidaksamaan linear",
    prompt: (
      <>
        Himpunan penyelesaian dari <strong>4x − 7 &gt; x + 5</strong> adalah
        ....
      </>
    ),
    options: ["A. x &gt; 4", "B. x &lt; 4", "C. x ≥ 4", "D. x ≤ 4"],
  },
  {
    number: 9,
    topic: "SPLDV",
    prompt: (
      <>Diketahui 2p + q = 23 dan p + q = 13. Nilai 3p + 2q adalah ....</>
    ),
    options: ["A. 30", "B. 33", "C. 36", "D. 39"],
  },
  {
    number: 10,
    topic: "Barisan aritmetika",
    prompt: <>Barisan 5, 8, 11, 14, ... memiliki suku ke-12 sebesar ....</>,
    options: ["A. 35", "B. 36", "C. 38", "D. 40"],
  },
  {
    number: 11,
    topic: "Garis dan sudut",
    prompt: (
      <>
        Dua sudut bertolak belakang sama besar. Jika salah satunya (4x + 8)° dan
        yang lain 72°, nilai x adalah ....
      </>
    ),
    options: ["A. 14", "B. 16", "C. 18", "D. 20"],
  },
  {
    number: 12,
    topic: "Bangun ruang",
    prompt: <>Banyak rusuk prisma segi enam adalah ....</>,
    options: ["A. 12", "B. 15", "C. 18", "D. 24"],
  },
  {
    number: 13,
    topic: "Garis sejajar",
    prompt: (
      <>
        Dua garis sejajar dipotong dua garis miring. Sudut kemiringan terhadap
        garis sejajar masing-masing 70° dan 50°. Besar sudut di antara kedua
        garis miring pada puncaknya adalah ....
      </>
    ),
    options: ["A. 100°", "B. 110°", "C. 120°", "D. 130°"],
  },
  {
    number: 14,
    topic: "Teorema Pythagoras",
    prompt: (
      <>
        Tiang setinggi 9 m diberi kabel ke titik tanah yang berjarak 12 m dari
        kaki tiang. Pilihan kabel paling pendek yang cukup adalah ....
      </>
    ),
    options: ["A. 15,5 m", "B. 14 m", "C. 13 m", "D. 12 m"],
  },
  {
    number: 15,
    topic: "Transformasi geometri",
    prompt: (
      <>
        Titik A(4, −2) dicerminkan terhadap sumbu-y. Koordinat bayangannya
        adalah ....
      </>
    ),
    options: ["A. (4, 2)", "B. (−4, −2)", "C. (−4, 2)", "D. (2, −4)"],
  },
  {
    number: 16,
    topic: "Lingkaran",
    prompt: (
      <>
        Dua juring memiliki sudut pusat 120° dan 40° pada lingkaran yang sama.
        Luas juring dengan sudut 120° adalah .... kali luas juring dengan sudut
        40°.
      </>
    ),
    options: ["A. 2", "B. 2,5", "C. 3", "D. 4"],
  },
  {
    number: 17,
    topic: "Kesebangunan",
    prompt: (
      <>
        Persegi panjang besar berukuran 30 cm × 18 cm. Persegi panjang kecil
        sebangun dan tingginya 6 cm. Keliling persegi panjang kecil adalah ....
      </>
    ),
    options: ["A. 28 cm", "B. 30 cm", "C. 32 cm", "D. 36 cm"],
  },
  {
    number: 18,
    topic: "Volume dan satuan",
    prompt: (
      <>
        Sebuah tangki berukuran 4 dm × 1,2 m × 0,5 m berisi penuh. Setelah 400
        botol berukuran 0,5 liter diisi, sisa cairan dapat memenuhi jeriken 2
        liter sebanyak ....
      </>
    ),
    options: [
      "A. 10 jeriken",
      "B. 20 jeriken",
      "C. 25 jeriken",
      "D. 30 jeriken",
    ],
  },
  {
    number: 19,
    topic: "Pembagian volume",
    prompt: (
      <>
        Tersedia 450 liter madu A dan 960 liter madu B. Pak Budi membawa jeriken
        15 liter. Kombinasi yang mungkin dibawa Pak Budi adalah ....
      </>
    ),
    options: [
      "A. 10 jeriken A dan 24 jeriken B",
      "B. 8 jeriken A dan 40 jeriken B",
      "C. 12 jeriken A dan 25 jeriken B",
      "D. 7 jeriken A dan 31 jeriken B",
    ],
  },
  {
    number: 20,
    topic: "Statistika",
    prompt: (
      <>
        Produksi kopi berturut-turut 1,20; 1,15; 1,05; 0,98 juta ton, sedangkan
        produksi teh 1,05; 1,06; 1,08; 1,10 juta ton. Kesimpulan yang benar
        adalah ....
      </>
    ),
    options: [
      "A. Kopi dan teh sama-sama meningkat",
      "B. Kopi menurun dan teh meningkat",
      "C. Kopi meningkat dan teh menurun",
      "D. Kopi dan teh sama-sama menurun",
    ],
  },
  {
    number: 21,
    topic: "Modus",
    prompt: <>Modus dari data 8, 11, 9, 10, 9, 12, 9, 8, 10, 9 adalah ....</>,
    options: ["A. 8", "B. 9", "C. 10", "D. 11"],
  },
  {
    number: 22,
    topic: "Rata-rata",
    prompt: <>Rata-rata data 7, 8, 9, 10, 9, 8, 11, 10, 9 adalah ....</>,
    options: ["A. 8", "B. 9", "C. 10", "D. 11"],
  },
  {
    number: 23,
    topic: "Peluang",
    prompt: (
      <>
        Dalam kotak terdapat 7 bola merah, 5 bola biru, dan 8 bola hijau. Jika 3
        bola hijau diambil, peluang terambil bola merah pada pengambilan
        berikutnya adalah ....
      </>
    ),
    options: ["A. 7/17", "B. 7/20", "C. 5/17", "D. 8/17"],
  },
  {
    number: 24,
    topic: "Frekuensi relatif",
    prompt: (
      <>
        Dari 60 percobaan, suatu kejadian muncul 18 kali. Frekuensi relatif
        kejadian tersebut adalah ....
      </>
    ),
    options: ["A. 20%", "B. 25%", "C. 30%", "D. 35%"],
  },
  {
    number: 25,
    topic: "Peluang teoretik",
    prompt: (
      <>
        Dua dadu dilempar bersamaan. Peluang jumlah mata dadu sama dengan 9
        adalah ....
      </>
    ),
    options: ["A. 1/9", "B. 1/8", "C. 1/6", "D. 1/4"],
  },
  {
    number: 26,
    topic: "Rata-rata data",
    prompt: (
      <>
        Nilai lima siswa adalah 12, 15, 11, 14, dan 18. Rata-rata nilai mereka
        adalah ....
      </>
    ),
    options: ["A. 13", "B. 14", "C. 15", "D. 16"],
  },
  {
    number: 27,
    topic: "Keliling lingkaran",
    prompt: (
      <>Keliling lingkaran dengan jari-jari 14 cm (π = 22/7) adalah ....</>
    ),
    options: ["A. 44 cm", "B. 66 cm", "C. 77 cm", "D. 88 cm"],
  },
  {
    number: 28,
    topic: "Volume kerucut",
    prompt: (
      <>
        Volume kerucut dengan jari-jari 7 cm dan tinggi 12 cm (π = 22/7) adalah
        ....
      </>
    ),
    options: ["A. 308 cm³", "B. 616 cm³", "C. 924 cm³", "D. 1.232 cm³"],
  },
  {
    number: 29,
    topic: "Persamaan kuadrat",
    prompt: <>Himpunan penyelesaian persamaan x² − 7x + 12 = 0 adalah ....</>,
    options: ["A. {1, 2}", "B. {2, 5}", "C. {3, 4}", "D. {4, 5}"],
  },
  {
    number: 30,
    topic: "Peluang komplemen",
    prompt: (
      <>
        Sebuah kantong berisi 5 kelereng merah, 3 biru, dan 2 hijau. Peluang
        mengambil kelereng yang bukan biru adalah ....
      </>
    ),
    options: ["A. 3/10", "B. 7/10", "C. 1/2", "D. 2/5"],
  },
];

const TKATryOut1Page = () => (
  <TkaTryOutPage packageNumber={1} questions={QUESTIONS} />
);

export default TKATryOut1Page;
