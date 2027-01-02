type QuestionBase = {
  number: number;
  prompt: string;
  promptMath?: string;
  explanation: string;
  passage?: {
    instruction: string;
    title: string;
    image?: string;
    text: string;
  };
  promptBefore?: string;
  promptAfter?: string;
  imageAfterTable?: boolean;
  images?: string[];
  optionImages?: string[];
  table?: { headers: string[]; rows: string[][] };
};

export type TkaPredictionQuestion =
  | (QuestionBase & {
      kind: "single";
      options: string[];
      optionMath?: string[];
      answer: number;
    })
  | (QuestionBase & {
      kind: "multiple";
      options: string[];
      answers: number[];
    })
  | (QuestionBase & {
      kind: "true-false";
      statements: string[];
      answers: boolean[];
      trueFalseLabels?: { true: string; false: string };
      answerOption?: number;
    });

const image = (number: number, count = 1) =>
  Array.from(
    { length: count },
    (_, index) =>
      `/tka-prediksi-2026-2027/q${String(number).padStart(2, "0")}-${String(index + 1).padStart(2, "0")}.png`,
  );

export const tkaPrediksiMatematika2026Questions: TkaPredictionQuestion[] = [
  {
    kind: "single",
    number: 1,
    prompt:
      "Bu Guru meminta empat murid menentukan hasil operasi hitung 48 − 3 × 6 + 72 : 8. Langkah penyelesaian mereka ditunjukkan pada tabel. Murid yang menjawab dengan tepat adalah ....",
    options: ["Raka", "Sinta", "Tono", "Wulan"],
    answer: 1,
    explanation:
      "Kerjakan perkalian dan pembagian terlebih dahulu: 48 − 18 + 9 = 39. Langkah yang benar adalah milik Sinta.",
    table: {
      headers: ["Murid", "Langkah penyelesaian"],
      rows: [
        ["Raka", "48 − 3×6 + 72/8 = 45×6 + 9 = 270 + 9 = 279"],
        ["Sinta", "48 − 3×6 + 72/8 = 48 − 18 + 9 = 30 + 9 = 39"],
        ["Tono", "48 − 3×6 + 72/8 = 48 − 18 + 9 = 48 − 27 = 21"],
        ["Wulan", "48 − 3×6 + 72/8 = 48 − 18 + 72/8 = 30 + 9 = 39"],
      ],
    },
  },
  {
    kind: "single",
    number: 2,
    prompt:
      "Pada pukul 13.15 listrik padam dan baru menyala kembali pukul 15.45. Selama padam, suhu setiap freezer naik 5 °C setiap 30 menit. Freezer yang suhunya tepat mencapai 0 °C saat listrik menyala kembali adalah ....",
    options: ["Freezer P", "Freezer Q", "Freezer R", "Freezer S"],
    answer: 2,
    explanation:
      "Listrik padam selama 150 menit atau 5 interval 30 menit, sehingga suhu naik 25 °C. Freezer R yang semula −25 °C mencapai 0 °C.",
    images: image(2),
  },
  {
    kind: "single",
    number: 3,
    prompt:
      "Bu Dewi membeli tas seharga Rp150.000,00 dan ingin memperoleh keuntungan 40%. Agar keuntungan itu tetap tercapai setelah promo pada gambar, harga yang tertera pada label tas adalah ....",
    options: [
      "Rp262.500,00",
      "Rp300.000,00",
      "Rp315.000,00",
      "Rp280.000,00",
    ],
    answer: 3,
    explanation:
      "Harga jual yang direncanakan = Rp150.000 × 140% = Rp210.000. Setelah diskon 25%, harga label harus Rp210.000 ÷ 0,75 = Rp280.000.",
    images: image(3),
  },
  {
    kind: "single",
    number: 4,
    prompt:
      "Bu Ratna akan membuat 3 resep bolu pandan dan 2 resep kue lapis. Tiap resep bolu memerlukan 200 g tepung, 4 telur, dan 150 g gula. Tiap resep kue lapis memerlukan 250 g tepung, 3 telur, dan 100 g gula. Persediaan: 1,2 kg tepung, 18 telur, dan 600 g gula. Pernyataan yang benar adalah ....",
    options: [
      "Semua bahan cukup untuk membuat kedua kue.",
      "Gula pasir kurang 50 gram.",
      "Tepung terigu kurang 100 gram.",
      "Telur kurang 2 butir.",
    ],
    answer: 1,
    explanation:
      "Kebutuhan tepung 1.100 g (cukup), telur 18 butir (cukup), dan gula 650 g. Jadi gula kurang 50 g.",
  },
  {
    kind: "single",
    number: 5,
    prompt: "Keliling daerah pada gambar adalah .... (√2 = 1,41)",
    options: ["25,38 cm", "45,12 cm", "50,76 cm", "63,45 cm"],
    answer: 2,
    explanation:
      "Keliling = 2 × (√200 + √128) = 2 × (10√2 + 8√2) = 36√2 = 36 × 1,41 = 50,76 cm.",
    images: image(5),
  },
  {
    kind: "single",
    number: 6,
    prompt:
      "Kelompok PKK Desa Sukamaju mengumpulkan bahan pokok seperti pada diagram. Semua bahan akan dikemas dengan isi yang sama tanpa sisa. Banyak paket terbanyak yang dapat dibuat adalah ....",
    options: ["6 paket", "12 paket", "24 paket", "48 paket"],
    answer: 2,
    explanation: "FPB dari 144, 96, 72, dan 48 adalah 24 paket.",
    images: image(6),
  },
  {
    kind: "single",
    number: 7,
    prompt:
      "Gaya gravitasi dirumuskan dengan persamaan berikut. Dengan G = 6,7 × 10⁻¹¹ N m²/kg², berdasarkan massa kedua benda dan jarak pada gambar, besar gaya gravitasi adalah ....",
    promptMath: "F = \\dfrac{Gm_1m_2}{r^2}",
    options: [
      "4,02 × 10⁻² N",
      "4,02 × 10⁻⁴ N",
      "4,02 × 10⁻⁶ N",
      "4,02 × 10⁻⁸ N",
    ],
    answer: 1,
    explanation:
      "F = 6,7 × 10⁻¹¹ × 2 × 10⁵ × 3 × 10³ ÷ 10² = 4,02 × 10⁻⁴ N.",
    images: image(7),
  },
  {
    kind: "multiple",
    number: 8,
    prompt:
      "Skala gambar warung adalah 1 : 50. Pilih semua pernyataan yang benar berdasarkan gambar.",
    options: [
      "Lebar warung sebenarnya 7 m.",
      "Tinggi bagian atap sebenarnya 3 m.",
      "Luas pintu sebenarnya 2 m².",
      "Jika kedua jendela kongruen, luas gabungan kedua jendela sebenarnya 3 m².",
    ],
    answers: [0, 2],
    explanation:
      "Lebar sebenarnya 14 × 50 = 700 cm = 7 m (benar). Tinggi atap 3 × 50 = 150 cm = 1,5 m (salah). Luas pintu = 1 × 2 = 2 m² (benar). Luas gabungan kedua jendela = 6 m², bukan 3 m².",
    images: image(8),
  },
  {
    kind: "single",
    number: 9,
    prompt:
      "Tabel campuran air dan gula: Gelas A 150 ml dan 18 g; B 200 ml dan 28 g; C 250 ml dan 30 g; D 300 ml dan 45 g. Larutan gula yang paling pekat terdapat pada ....",
    options: ["Gelas A", "Gelas B", "Gelas C", "Gelas D"],
    answer: 3,
    explanation:
      "Bandingkan gula terhadap air: A = 0,12; B = 0,14; C = 0,12; D = 0,15. Larutan D paling pekat.",
    images: ["/tka-prediksi-2026-2027/q09-01.svg"],
  },
  {
    kind: "true-false",
    number: 10,
    prompt:
      "Bu Sari membuat 6 resep adonan donat. Berdasarkan banyak bahan per resep pada gambar, tentukan Benar atau Salah. Satu kantong tepung = 8 mangkuk, satu kemasan gula = 3 mangkuk, dan satu karton susu = 4 mangkuk.",
    statements: [
      "Banyak tepung yang dibutuhkan 3 kantong.",
      "Banyak gula yang dibutuhkan 3 kemasan.",
      "Banyak susu yang dibutuhkan 3 karton.",
      "Jumlah seluruh bahan yang dibutuhkan 36 mangkuk.",
    ],
    answers: [true, false, true, false],
    explanation:
      "Tepung: 6 × 4 = 24 mangkuk = 3 kantong (Benar). Gula: 6 mangkuk = 2 kemasan (Salah). Susu: 12 mangkuk = 3 karton (Benar). Total bahan = 6 × 7 = 42 mangkuk (Salah).",
    images: image(10),
  },
  {
    kind: "single",
    number: 11,
    prompt:
      "Proyek pagar direncanakan selesai dalam 18 hari oleh 12 pekerja. Setelah bekerja 6 hari, proyek terhenti 3 hari karena hujan. Agar selesai tepat waktu, berapa pekerja tambahan yang dibutuhkan?",
    options: ["2 orang", "3 orang", "4 orang", "6 orang"],
    answer: 2,
    explanation:
      "Total pekerjaan 12 × 18 = 216 hari-orang. Setelah 6 hari selesai 72, tersisa 144. Waktu tersisa 18 − 6 − 3 = 9 hari, jadi diperlukan 144 ÷ 9 = 16 pekerja, atau tambahan 4 orang.",
    images: image(11),
  },
  {
    kind: "single",
    number: 12,
    prompt:
      "Semua kubus (K) memiliki berat yang sama dan semua bola (B) memiliki berat yang sama. Berdasarkan gambar, berat sebuah bola adalah ....",
    options: ["400 gram", "350 gram", "300 gram", "450 gram"],
    answer: 0,
    explanation:
      "Dari gambar: K + B = 700 dan 2K = B + 200. Maka 3K = 900, K = 300 g, sehingga B = 400 g.",
    images: image(12),
  },
  {
    kind: "true-false",
    number: 13,
    prompt:
      "Sistem persamaan ax + 2y = 5 dan 3x − by = 13 memiliki penyelesaian (x, y) = (3, −2). Tentukan Benar atau Salah.",
    statements: [
      "a merupakan bilangan prima.",
      "b merupakan bilangan ganjil.",
      "2a − b = 4.",
    ],
    answers: [true, false, true],
    explanation:
      "Substitusi menghasilkan 3a − 4 = 5, jadi a = 3 (prima), dan 9 + 2b = 13, jadi b = 2 (genap). Kemudian 2a − b = 6 − 2 = 4.",
  },
  {
    kind: "single",
    number: 14,
    prompt:
      "Pupuk I mengandung 10% nitrogen dan 20% fosfor. Pupuk II mengandung 30% nitrogen dan 10% fosfor. Banyak pupuk yang diperlukan untuk campuran dengan 90 kg nitrogen dan 80 kg fosfor adalah ....",
    options: [
      "300 kg pupuk I dan 200 kg pupuk II",
      "200 kg pupuk I dan 300 kg pupuk II",
      "400 kg pupuk I dan 100 kg pupuk II",
      "100 kg pupuk I dan 400 kg pupuk II",
    ],
    answer: 0,
    explanation:
      "Misalkan x dan y adalah banyak pupuk I dan II. Persamaannya 0,1x + 0,3y = 90 dan 0,2x + 0,1y = 80. Hasilnya x = 300 dan y = 200.",
  },
  {
    kind: "single",
    number: 15,
    prompt:
      "Gambar menunjukkan pemetaan fungsi f(x) = ax + b. Pernyataan yang benar adalah ....",
    options: [
      "Nilai a = −3.",
      "Nilai b = −4.",
      "Rumus fungsi f(x) = 3x + 4.",
      "Nilai m (gradien) = −5.",
    ],
    answer: 1,
    explanation:
      "Gradien a = (5 − (−1)) ÷ (3 − 1) = 3. Dari titik (1, −1), b = −1 − 3 = −4, sehingga pernyataan B benar.",
    images: image(15),
  },
  {
    kind: "multiple",
    number: 16,
    prompt:
      "Tarif sewa sepeda berlaku minimal 2 jam. PedalGo: Rp10.000 untuk 2 jam pertama dan Rp4.000 per jam berikutnya. EcoRide: Rp12.000 dan Rp3.500. BikeKu: Rp9.000 dan Rp4.500. Pilih semua pernyataan yang benar.",
    options: [
      "Untuk penyewaan 3 jam, BikeKu yang paling murah.",
      "Untuk penyewaan 6 jam, PedalGo dan EcoRide memberikan biaya yang sama.",
      "Untuk penyewaan 4 jam, PedalGo yang paling mahal.",
      "Untuk penyewaan 5 jam menggunakan EcoRide, biayanya Rp22.000,00.",
    ],
    answers: [0, 1],
    explanation:
      "Untuk 3 jam, BikeKu Rp13.500 (termurah). Untuk 6 jam, PedalGo dan EcoRide sama-sama Rp26.000. Untuk 4 jam EcoRide paling mahal (Rp19.000). EcoRide 5 jam = Rp22.500, bukan Rp22.000.",
    images: ["/tka-prediksi-2026-2027/q16-01.svg"],
  },
  {
    kind: "single",
    number: 17,
    prompt:
      "Kartu antrean pada gambar menunjukkan nomor dan waktu Dina dan Eko dilayani di Loket B. Jika lama pelayanan setiap nomor sama dan Fani mendapat nomor 44 di Loket B pada hari yang sama, Fani akan dilayani sekitar pukul ....",
    options: ["10.15", "10.35", "11.15", "10.55"],
    answer: 3,
    explanation:
      "Nomor 12 sampai 20 berjarak 8 nomor dalam 40 menit, berarti 5 menit per nomor. Dari nomor 20 ke 44 ada 24 nomor atau 120 menit. Pukul 08.55 + 2 jam = 10.55.",
    images: image(17),
  },
  {
    kind: "multiple",
    number: 18,
    prompt: "Berdasarkan pola susunan persegi pada gambar, pilih semua pernyataan yang benar.",
    options: [
      "Banyak persegi pada pola ke-7 adalah 28.",
      "Tinggi susunan persegi pada pola ke-9 adalah 45 cm.",
      "Banyak persegi pada baris paling bawah pola ke-10 adalah 11.",
      "Selisih banyak persegi pada pola ke-8 dan ke-7 adalah 9.",
    ],
    answers: [0, 1],
    explanation:
      "Banyak persegi pola ke-n = n(n + 1) ÷ 2. Pola ke-7 berisi 28 persegi dan tinggi pola ke-9 adalah 9 × 5 = 45 cm. Baris bawah pola ke-10 berisi 10 persegi, sedangkan selisih pola ke-8 dan ke-7 adalah 36 − 28 = 8.",
    images: image(18),
  },
  {
    kind: "single",
    number: 19,
    prompt:
      "Garis p sejajar dengan garis q. Berdasarkan gambar, pernyataan yang benar adalah ....",
    options: ["Nilai a = 72°", "Nilai b = 72°", "Nilai c = 72°", "Nilai d = 108°"],
    answer: 1,
    explanation:
      "Sudut b sehadap atau dalam berseberangan dengan sudut 72°, sehingga b = 72°. Sudut a dan c = 108°, sedangkan d = 72°.",
    images: image(19),
  },
  {
    kind: "single",
    number: 20,
    prompt:
      "Tangga sepanjang 5 m bersandar pada dinding. Mula-mula kaki tangga berjarak 3 m dari dinding, lalu digeser menjauhi dinding sejauh 1 m. Ujung atas tangga turun sejauh ....",
    options: ["0,5 m", "1 m", "1,5 m", "2 m"],
    answer: 1,
    explanation:
      "Tinggi awal = √(5² − 3²) = 4 m. Setelah kaki tangga berjarak 4 m, tinggi = √(5² − 4²) = 3 m. Ujung tangga turun 1 m.",
    images: image(20),
  },
  {
    kind: "multiple",
    number: 21,
    prompt:
      "Gambar berukuran 12 cm × 18 cm diperbesar sehingga sisi terpanjangnya menjadi 27 cm. Pilih semua pernyataan yang benar.",
    options: [
      "Luas gambar baru adalah 2,25 kali luas gambar lama.",
      "Keliling gambar baru adalah 2 kali keliling gambar lama.",
      "Faktor skala pembesarannya adalah 3 : 2.",
      "Ukuran gambar baru adalah 16 cm × 24 cm.",
    ],
    answers: [0, 2],
    explanation:
      "Faktor skala = 27 ÷ 18 = 3/2, sehingga ukuran baru 18 cm × 27 cm. Luas bertambah 2,25 kali (benar), keliling menjadi 1,5 kali (bukan 2 kali), skala 3 : 2 (benar), dan ukuran 16 × 24 salah.",
    images: image(21),
  },
  {
    kind: "single",
    number: 22,
    prompt:
      "Dina akan membuat kaleng seperti pada gambar dari karton. Jaring-jaring yang tepat adalah ....",
    options: ["Jaring-jaring A", "Jaring-jaring B", "Jaring-jaring C", "Jaring-jaring D"],
    answer: 2,
    explanation:
      "Jaring-jaring tabung terdiri atas satu persegi panjang dan dua lingkaran pada sisi panjang yang berlawanan, yaitu pilihan C.",
    images: image(22, 2),
  },
  {
    kind: "single",
    number: 23,
    prompt:
      "Segiempat ABCD dengan titik A(1, 3), B(4, 2), C(5, −1), dan D(2, −2) memiliki bayangan A′(3, 1), B′(2, 4), C′(−1, 5), dan D′(−2, 2). Transformasi yang terjadi adalah ....",
    options: [
      "Translasi (2, −2)",
      "Rotasi 90° searah jarum jam dengan pusat O",
      "Rotasi 90° berlawanan arah jarum jam dengan pusat O",
      "Refleksi terhadap garis y = x",
    ],
    answer: 3,
    explanation:
      "Setiap titik berubah menurut (x, y) → (y, x), yaitu refleksi terhadap garis y = x.",
    images: image(23),
  },
  {
    kind: "single",
    number: 24,
    prompt:
      "Pak Hendra akan mengecat dinding depan gudang. Pintu dan dua jendela tidak dicat. Pilihan cat: A berisi 1 liter, daya tutup 4 m², Rp22.000; B 2,5 liter, 9 m², Rp42.000; C 5 liter, 17 m², Rp80.000. Jika menginginkan biaya paling murah, pilih ....",
    options: [
      "Cat A saja",
      "Cat B saja",
      "Cat C saja",
      "Campuran 2 kaleng cat C dan 1 kaleng cat A",
    ],
    answer: 1,
    explanation:
      "Luas yang dicat = 12 × 4 − 2 × 3 − 2 × (2 × 1,5) = 36 m². Biaya cat A saja Rp198.000; B saja Rp168.000; C saja Rp240.000. Campuran 2C + 1A berharga Rp182.000 tetapi hanya menutup 38 m². Cat B paling murah.",
    images: image(24),
  },
  {
    kind: "single",
    number: 25,
    prompt:
      "Lintasan lari mini berbentuk persegi panjang dengan kedua ujung berupa setengah lingkaran seperti pada gambar. Keliling lintasan adalah .... (π = 22/7)",
    options: ["64 cm", "84 cm", "104 cm", "124 cm"],
    answer: 1,
    explanation: "Keliling = 2 × 20 + π × 14 = 40 + 44 = 84 cm.",
    images: image(25),
  },
  {
    kind: "single",
    number: 26,
    prompt:
      "Bak air berbentuk balok berukuran 11 dm × 8 dm × 7 dm terisi 3/4 bagian. Air dituang ke dalam tiga drum identik berbentuk tabung berdiameter 7 dm. Tinggi air pada masing-masing drum adalah .... (π = 22/7)",
    options: ["2 dm", "3 dm", "4 dm", "5 dm"],
    answer: 2,
    explanation:
      "Volume air = 3/4 × 11 × 8 × 7 = 462 dm³. Luas alas satu drum = 22/7 × 3,5² = 38,5 dm². Tinggi air = 462 ÷ (3 × 38,5) = 4 dm.",
    images: image(26),
  },
  {
    kind: "true-false",
    number: 27,
    prompt:
      "Berdasarkan infografik jumlah dan asal pengunjung, tentukan Benar atau Salah untuk setiap pernyataan.",
    statements: [
      "Pengunjung usia 18–50 tahun pada semester I-2026 mencapai 56% dari seluruh pengunjung.",
      "Selisih pengunjung dari Jawa Barat dan DKI Jakarta pada semester I-2026 adalah 15 ribu orang.",
      "Pengunjung dari Jawa Tengah dua kali banyak pengunjung dari kelompok “Lainnya”.",
      "Kenaikan jumlah pengunjung dari semester II-2025 ke semester I-2026 sebesar 10 ribu orang.",
    ],
    answers: [true, true, false, false],
    explanation:
      "Usia 18–50 tahun = 56% (Benar). Selisih Jawa Barat dan DKI Jakarta = 40 − 25 = 15 ribu (Benar). Jawa Tengah 15 ribu, sedangkan Lainnya 20 ribu (Salah). Kenaikan = 100 − 92 = 8 ribu, bukan 10 ribu (Salah).",
    images: image(27),
  },
  {
    kind: "true-false",
    number: 28,
    prompt:
      "Data banyak buku yang dibaca 24 siswa: 2 buku (3 siswa), 3 buku (5 siswa), 4 buku (8 siswa), 5 buku (6 siswa), dan 6 buku (2 siswa). Tentukan Benar atau Salah.",
    statements: [
      "Median data tersebut adalah 4 buku.",
      "Jumlah siswa yang membaca buku di bawah rata-rata adalah 16 orang.",
      "Jangkauan data tersebut adalah 4 buku.",
      "Rata-rata banyak buku yang dibaca tepat 4 buku.",
    ],
    answers: [true, false, true, false],
    explanation:
      "Median adalah 4. Rata-rata = 95/24 ≈ 3,96; di bawah rata-rata ada 3 + 5 = 8 siswa, bukan 16. Jangkauan = 6 − 2 = 4. Rata-ratanya tidak tepat 4.",
  },
  {
    kind: "single",
    number: 29,
    prompt:
      "Bunga merah (M) dominan terhadap putih (m), dan batang tinggi (T) dominan terhadap pendek (t). Persilangan MmTt dengan mmTt menghasilkan keturunan seperti pada tabel. Peluang keturunan berbunga putih dan berbatang tinggi adalah ....",
    options: ["1/8", "1/4", "3/8", "1/2"],
    optionMath: [
      "\\dfrac{1}{8}",
      "\\dfrac{1}{4}",
      "\\dfrac{3}{8}",
      "\\dfrac{1}{2}",
    ],
    answer: 2,
    explanation:
      "Keturunan putih-tinggi adalah mmTT, mmTt, dan mmTt: 3 dari 8 kemungkinan, sehingga peluangnya 3/8.",
    table: {
      headers: ["×", "MT", "Mt", "mT", "mt"],
      rows: [
        ["mT", "MmTT", "MmTt", "mmTT", "mmTt"],
        ["mt", "MmTt", "Mmtt", "mmTt", "mmtt"],
      ],
    },
  },
  {
    kind: "single",
    number: 30,
    prompt:
      "Nanda memasukkan 28 dari 40 lemparan, Oki 30 dari 40, dan Putri 35 dari 50. Frekuensi relatif lemparan Oki yang tidak masuk ring adalah ....",
    options: ["0,15", "0,20", "0,25", "0,75"],
    answer: 2,
    explanation:
      "Lemparan Oki yang tidak masuk = 40 − 30 = 10. Frekuensi relatif = 10/40 = 0,25.",
  },
];
