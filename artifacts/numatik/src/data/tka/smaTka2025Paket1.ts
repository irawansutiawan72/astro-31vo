import type { TkaPredictionQuestion } from "./prediksiMatematika2026";
import type { TkaPredictionDiscussion } from "./prediksiMatematika2026Paket2Pembahasan";

const image = (question: number, count = 1) =>
  Array.from(
    { length: count },
    (_, index) =>
      `/tka-sma-2025-paket-1/q${String(question).padStart(2, "0")}-${String(index + 1).padStart(2, "0")}.png`,
  );

export const tkaSma2025Paket1Questions: TkaPredictionQuestion[] = [
  {
    kind: "single",
    number: 1,
    prompt:
      "Diberikan himpunan $A=\\{x\\mid x<6,\\ x\\in\\text{bilangan asli}\\}$, $B=\\{x\\mid x\\text{ genap},\\ x\\in\\text{bilangan cacah}\\}$, dan $C=\\{x\\mid x\\leq10,\\ x\\text{ prima}\\}$. Hasil dari $(A\\cap B)\\cup C$ adalah ....",
    options: [
      "{2, 3, 5, 7}",
      "{0, 2, 3, 5, 7}",
      "{2, 3, 4, 5, 7}",
      "{0, 2, 3, 4, 5, 7}",
      "{2, 3, 4, 5, 7, 10}",
    ],
    answer: 2,
    explanation: "Irisan A dan B adalah {2, 4}; gabungkan dengan bilangan prima C.",
  },
  {
    kind: "single",
    number: 2,
    prompt: "Bentuk sederhana dari pecahan berpangkat berikut adalah ....",
    promptMath:
      "\\dfrac{3^{\\frac{2}{3}}\\times 8^{\\frac{3}{2}}}{2^{\\frac{5}{2}}\\times 9^{\\frac{5}{6}}}",
    options: ["$\\frac{1}{42}$", "$\\frac{2}{3}$", "$\\frac{4}{3}$", "6", "12"],
    answer: 2,
    explanation: "Ubah 8 menjadi $2^3$ dan 9 menjadi $3^2$, lalu kurangi pangkat dengan basis sama.",
  },
  {
    kind: "true-false",
    number: 3,
    prompt:
      "Operasi biner didefinisikan untuk bilangan real tidak negatif dengan $a\\odot b=\\frac{(a-b)^2+2ab}{a+b}$. Jika $a\\odot2=5$, tentukan benar atau salah.",
    statements: [
      "$a$ merupakan kelipatan 3.",
      "$a$ merupakan bilangan prima.",
      "$a\\odot0=6$.",
    ],
    answers: [true, false, true],
    explanation: "Persamaan menghasilkan $a=6$ karena $a$ tidak negatif.",
  },
  {
    kind: "single",
    number: 4,
    prompt:
      "Peningkatan suhu global dimodelkan oleh $y=0{,}02x-39{,}9$, dengan $x$ menyatakan tahun dan $y$ peningkatan suhu (°C). Pada tahun berapakah peningkatan suhu diperkirakan mencapai 0,7 °C?",
    options: ["2000", "2003", "2025", "2030", "2345"],
    answer: 3,
    explanation: "Substitusikan $y=0{,}7$, lalu selesaikan persamaan linear untuk $x$.",
  },
  {
    kind: "single",
    number: 5,
    prompt:
      "Biaya normal kursus adalah $x$. Pendaftar 50 pertama membayar $y=0{,}9x$. Siswa berprestasi membayar $g(y)=0{,}7y$ jika nilai rapor di atas 90, atau $g(y)=0{,}8y$ jika nilainya 85–90. Fira adalah pendaftar ke-50 dan membayar Rp180.000,00. Empat pendaftar berikutnya memiliki data berikut. Siapa yang pasti mampu membayar kursus?",
    table: {
      headers: ["Nama", "Nilai rapor", "Uang (Rp)"],
      rows: [
        ["Andi", "90", "285.000"],
        ["Budi", "92", "286.000"],
        ["Cici", "89", "280.000"],
        ["Dini", "95", "287.000"],
      ],
    },
    options: [
      "Dini",
      "Dini dan Budi",
      "Dini, Budi, dan Andi",
      "Dini, Cici, Budi, dan Andi",
      "Cici dan Andi",
    ],
    answer: 3,
    explanation:
      "Biaya normal Rp200.000. Setelah diskon rapor, biaya pendaftar berikutnya Rp140.000 atau Rp160.000; uang keempat siswa mencukupi.",
  },
  {
    kind: "single",
    number: 6,
    prompt:
      "Baris paling bawah pada koreo memakai 400 lembar kertas, baris kedua 550 lembar, dan jumlahnya bertambah dengan selisih tetap pada setiap baris. Banyak kertas pada baris ke-5 adalah ....",
    options: ["700", "850", "1.000", "1.150", "1.300"],
    answer: 2,
    explanation: "Barisan aritmetika memiliki beda $550-400=150$.",
  },
  {
    kind: "multiple",
    number: 7,
    prompt:
      "Kadar asam urat pasien pada hari pertama 13 mg/dL dan turun 20% setiap hari. Pasien merasa nyaman jika kadarnya di bawah 7 mg/dL dan dinyatakan sembuh klinis jika di bawah 5 mg/dL. Pada hari mana pasien sudah nyaman tetapi belum sembuh?",
    options: ["Hari ke-2", "Hari ke-3", "Hari ke-4", "Hari ke-5", "Hari ke-6"],
    answers: [2, 3],
    explanation:
      "Kalikan kadar sebelumnya dengan 0,8 setiap hari: hari ke-4 dan ke-5 berada antara 5 dan 7 mg/dL.",
  },
  {
    kind: "single",
    number: 8,
    prompt:
      "Daerah yang diarsir pada gambar merupakan himpunan penyelesaian sistem pertidaksamaan ....",
    images: image(8),
    options: [
      "$x-2y\\geq-4;\\ x+y\\leq2;\\ x\\geq0;\\ y\\geq0$",
      "$x-2y\\geq-4;\\ x+y\\leq2;\\ y\\geq0$",
      "$x-2y\\geq-4;\\ x+y\\geq2;\\ y\\geq0$",
      "$2x-y\\leq4;\\ x+y\\leq2;\\ y\\geq0$",
      "$2x-y\\geq4;\\ x+y\\leq2;\\ y\\geq0$",
    ],
    answer: 1,
    explanation:
      "Garis pembatas melalui A(−4,0) dan B(0,2) adalah $x-2y=-4$; garis melalui B dan C(2,0) adalah $x+y=2$. Arsiran berada di atas sumbu-x dan di sisi yang memuat titik (0,0).",
  },
  {
    kind: "single",
    number: 9,
    prompt:
      "Harga buket ditentukan oleh harga satuan mawar, lili, dan anyelir seperti pada gambar. Jika pembeli memilih buket tipe C lalu menambahkan 2 tangkai lili dan 1 tangkai anyelir, total harga yang dibayar adalah ....",
    images: image(9),
    options: [
      "Rp75.000,00",
      "Rp102.000,00",
      "Rp110.000,00",
      "Rp115.000,00",
      "Rp116.000,00",
    ],
    answer: 2,
    explanation:
      "Bentuk tiga persamaan dari komposisi buket A, B, dan C untuk memperoleh harga tiap bunga. Tambahan 2 lili dan 1 anyelir bernilai Rp35.000,00; tambahkan ke harga buket C Rp75.000,00.",
  },
  {
    kind: "multiple",
    number: 10,
    prompt:
      "Perhatikan gambar garis-garis sejajar. Pasangan sudut yang membentuk sudut 180° adalah ....",
    images: image(10),
    options: [
      "∠A dan ∠B",
      "∠A dan ∠E",
      "∠B dan ∠C",
      "∠B dan ∠D",
      "∠E dan ∠C",
    ],
    answers: [2, 3],
    explanation:
      "Pasangan sudut dalam sepihak ∠B dan ∠C, serta pasangan sudut berpelurus ∠B dan ∠D, masing-masing berjumlah 180°.",
  },
  {
    kind: "multiple",
    number: 11,
    prompt:
      "Rak buku gantung terpasang pada salah satu dinding kamar seperti pada gambar. Papan jadwal tidak boleh dipasang pada dinding yang sejajar dengan rak. Pilih dinding yang dapat digunakan.",
    images: image(11),
    options: ["CDHG", "BCGF", "ABFE", "BCFA", "ADHE"],
    answers: [1, 4],
    explanation:
      "Dinding yang tegak lurus terhadap dinding tempat rak berada adalah BCGF dan ADHE. Dinding CDHG dan ABFE sejajar.",
  },
  {
    kind: "single",
    number: 12,
    prompt:
      "Pada gambar, trapesium KLMN dan NMPO sebangun. Diketahui OP=18 cm, KN=16 cm, dan KL=32 cm. Panjang sisi LM adalah ....",
    images: image(12),
    options: [
      "$6\\sqrt5$ cm",
      "$8\\sqrt5$ cm",
      "$9\\sqrt5$ cm",
      "$10\\sqrt5$ cm",
      "$14\\sqrt5$ cm",
    ],
    answer: 1,
    explanation:
      "Kesebangunan memberi $NM/32=18/NM$, sehingga $NM=24$ cm. Selisih sisi sejajar 8 cm dan tinggi 16 cm, maka $LM=\\sqrt{8^2+16^2}=8\\sqrt5$ cm.",
  },
  {
    kind: "true-false",
    number: 13,
    prompt:
      "Pot-pot diletakkan berjajar di sisi miring kebun pada gambar. Ukuran diameter pot jahe 15 cm, kunyit 26 cm, dan lengkuas 30 cm. Tentukan benar atau salah.",
    images: image(13),
    statements: [
      "Ada 25 pot jahe yang dapat ditanam.",
      "Ada 15 pot kunyit yang dapat ditanam.",
      "Ada 10 pot lengkuas yang dapat ditanam.",
    ],
    answers: [false, true, false],
    explanation:
      "Sisi miring kebun adalah $\\sqrt{360^2+150^2}=390$ cm. Kapasitas berturut-turut adalah 26, 15, dan 13 pot.",
  },
  {
    kind: "single",
    number: 14,
    prompt:
      "Titik B direfleksikan terhadap garis $y=1$, lalu dirotasi 180° searah jarum jam berpusat di O. Gambar menunjukkan titik bayangan B′(−4,1). Gambar titik B yang sesuai adalah ....",
    images: image(14),
    options: ["Titik A", "Titik B", "Titik C", "Titik D", "Titik E"],
    optionImages: [
      ...image(14, 6).slice(1),
    ],
    answer: 2,
    explanation:
      "Komposisi transformasi mengubah $(x,y)$ menjadi $(-x,y-2)$. Dari B′(−4,1), diperoleh B=(4,3), yaitu gambar C.",
  },
  {
    kind: "single",
    number: 15,
    prompt:
      "Tali hiasan dipasang dari pojok dinding ke titik tengah langit-langit seperti pada gambar. Tali kedua sama panjang dan dipasang dari pojok lain. Jika tersedia gulungan 20 m, sisa tali adalah ....",
    images: image(15),
    options: ["6 m", "10 m", "11 m", "13 m", "15 m"],
    answer: 1,
    explanation:
      "Setiap tali membentuk segitiga siku-siku 3–4–5 sehingga panjangnya 5 m. Dua tali memakai 10 m dan menyisakan 10 m.",
  },
  {
    kind: "single",
    number: 16,
    prompt:
      "Ornamen jam terdiri atas segitiga dan lingkaran dengan ukuran pada gambar. Kayu tipis dipasang di seluruh keliling luar. Untuk membuat dua ornamen, panjang kayu yang diperlukan adalah ....",
    images: image(16),
    options: [
      "322,8 cm",
      "352,8 cm",
      "362,8 cm",
      "382,8 cm",
      "445,6 cm",
    ],
    answer: 4,
    explanation:
      "Keliling luar satu ornamen adalah dua sisi miring segitiga, bagian alas yang terbuka, dan keliling lingkaran. Dengan Pythagoras dan $\\pi=3{,}14$, dua ornamen memerlukan 445,6 cm.",
  },
  {
    kind: "single",
    number: 17,
    prompt:
      "Panjang salah satu diagonal layang-layang adalah 20 cm. Tentukan apakah informasi (1) luas layang-layang 160 cm² dan (2) salah satu sisinya 10 cm cukup untuk menentukan keliling.",
    images: image(17),
    options: [
      "Pernyataan (1) saja cukup, tetapi (2) saja tidak.",
      "Pernyataan (2) saja cukup, tetapi (1) saja tidak.",
      "Kedua pernyataan bersama cukup, tetapi masing-masing sendiri tidak.",
      "Masing-masing pernyataan sendiri cukup.",
      "Kedua pernyataan bersama tidak cukup.",
    ],
    answer: 2,
    explanation:
      "Luas menentukan diagonal kedua menjadi 16 cm. Panjang sisi 10 cm kemudian menentukan pembagian diagonal dan sisi lainnya; informasi gabungan menetapkan keliling.",
  },
  {
    kind: "single",
    number: 18,
    prompt:
      "Kardus berukuran 20 cm × 20 cm × 30 cm dimuat dalam bak truk berukuran 240 cm × 150 cm × 120 cm. Bagian atas kardus tidak boleh dibalik, tetapi kardus boleh dihadapkan ke depan atau ke samping. Kapasitas maksimum truk adalah ....",
    images: image(18),
    options: ["336", "360", "384", "432", "504"],
    answer: 1,
    explanation:
      "Setiap lapisan alas 240×150 cm dapat memuat 60 kardus beralas 20×30 cm. Tinggi 120 cm memuat 6 lapisan, jadi total 360 kardus.",
  },
  {
    kind: "single",
    number: 19,
    prompt:
      "Lampu tidur berbentuk tabung tanpa alas dan tutup, berdiameter 14 cm dan tinggi 25 cm. Stiker menutup sisi luar seluas 300 cm² per lembar dan harganya Rp9.000,00. Biaya minimum untuk 8 lampu adalah ....",
    images: image(19),
    options: [
      "Rp72.000,00",
      "Rp108.000,00",
      "Rp252.000,00",
      "Rp270.000,00",
      "Rp288.000,00",
    ],
    answer: 3,
    explanation:
      "Luas selimut satu tabung $2\\pi rh=1.100$ cm². Delapan tabung memerlukan 8.800 cm² atau 30 lembar stiker; biayanya Rp270.000,00.",
  },
  {
    kind: "true-false",
    number: 20,
    prompt:
      "Pada gambar, $AB=4$ cm, $AB=DC$, dan $AD\\perp BC$. Diketahui $\\cos\\alpha=\\frac35$. Tentukan benar atau salah.",
    images: image(20),
    statements: [
      "$\\sin\\beta=\\frac{\\sqrt7}{4}$.",
      "$\\cos\\beta=\\frac{\\sqrt7}{5}$.",
      "$\\tan\\beta=\\frac{3\\sqrt7}{7}$.",
    ],
    answers: [false, false, true],
    explanation:
      "Segitiga ADC memiliki perbandingan 3:4:5 dan DC=4, sehingga AD=3 serta AC=5. Pada segitiga ABD, sisi-sisinya 3, $\\sqrt7$, dan 4.",
  },
  {
    kind: "multiple",
    number: 21,
    prompt:
      "Grafik menunjukkan banyak lulusan tiga sekolah pada 2017–2025. Pilih semua pernyataan yang tepat.",
    images: image(21),
    options: [
      "Lulusan SMA 1 Bintang selalu bertambah mulai tahun 2020.",
      "Pada 2017–2020, lulusan ketiga sekolah selalu bertambah.",
      "Lulusan SMK Kejora konsisten naik selama lima tahun terakhir.",
      "Lulusan SMA 2 Bintang tetap sama selama tiga tahun terakhir.",
      "Lulusan ketiga sekolah pada 2023 menurun dari tahun sebelumnya.",
    ],
    answers: [0, 3],
    explanation:
      "Kurva SMA 1 meningkat tiap tahun sejak 2020; kurva SMA 2 datar pada 2023–2025. Pernyataan lain bertentangan dengan perubahan grafik.",
  },
  {
    kind: "single",
    number: 22,
    prompt:
      "Ada lima stan yang dikelola pedagang berbeda. Stan C harus berada tepat di antara stan A dan D dengan urutan A–C–D. Banyak susunan stan yang mungkin adalah ....",
    images: image(22),
    options: ["6", "2", "120", "240", "720"],
    answer: 0,
    explanation:
      "Anggap urutan A–C–D sebagai satu blok. Bersama dua stan lain, ada $3! = 6$ susunan.",
  },
  {
    kind: "true-false",
    number: 23,
    prompt:
      "Pengunjung perpustakaan Senin sampai Jumat berjumlah 4, 5, 6, x, dan y. Rata-ratanya 6; setiap hari jumlahnya 2–10; median data adalah 6. Tentukan benar atau salah.",
    table: {
      headers: ["Hari", "Senin", "Selasa", "Rabu", "Kamis", "Jumat"],
      rows: [["Pengunjung", "4", "5", "6", "x", "y"]],
    },
    statements: [
      "Selasa pasti memiliki pengunjung paling banyak.",
      "Pengunjung Kamis pasti lebih dari 5 orang.",
      "Jumlah pengunjung Kamis dan Jumat mungkin sama.",
    ],
    answers: [false, true, false],
    explanation:
      "Karena jumlah lima hari 30, $x+y=15$. Agar median 6 dengan data 4, 5, 6, x, y, kedua nilai harus lebih dari 5; keduanya tidak mungkin sama sebagai bilangan bulat.",
  },
  {
    kind: "single",
    number: 24,
    prompt:
      "Dari 60 angpao, 15 berisi kupon Rp25.000,00, 12 berisi kupon Rp50.000,00, 10 berisi set sendok-garpu, 8 berisi pemanas air, dan sisanya kosong. Peluang angpao pertama yang diambil Rini kosong adalah ....",
    options: ["$\\frac{1}{5}$", "$\\frac{1}{4}$", "$\\frac{1}{4}$", "$\\frac{1}{15}$", "$\\frac{1}{11}$"],
    answer: 2,
    explanation:
      "Angpao kosong berjumlah $60-(15+12+10+8)=15$, jadi peluangnya $15/60=1/4$.",
  },
  {
    kind: "single",
    number: 25,
    prompt:
      "Kotak undian berisi 6 kertas minuman gratis, 4 makanan gratis, dan 5 kertas kosong. Kertas kosong selalu dikembalikan. Ani mengambil giliran kelima. Urutan pengambilan sebelumnya yang membuat peluang Ani mendapat hadiah menjadi $\\frac23$ adalah ....",
    images: image(25),
    options: [
      "1 minuman, 1 makanan, dan 2 kertas kosong",
      "2 makanan dan 2 minuman",
      "2 minuman dan 2 kertas kosong",
      "4 kertas kosong",
      "4 minuman",
    ],
    answer: 3,
    explanation:
      "Jika empat pengambilan sebelumnya semuanya kertas kosong, isi hadiah tetap 10 dari total 15 kertas, sehingga peluang mendapat hadiah $10/15=2/3$.",
  },
];

export const tkaSma2025Paket1Discussions: Record<
  number,
  TkaPredictionDiscussion
> = {
  1: {
    concept: "Irisan mengambil anggota yang sama; gabungan mengumpulkan anggota dari kedua himpunan tanpa pengulangan.",
    trick: "Tuliskan anggota tiap himpunan terlebih dahulu agar 0 tidak keliru dianggap bilangan asli.",
    steps: [
      "$A=\\{1,2,3,4,5\\}$ dan $B$ memuat bilangan cacah genap.",
      "$A\\cap B=\\{2,4\\}$.",
      "$C=\\{2,3,5,7\\}$, sehingga gabungannya $\\{2,3,4,5,7\\}$.",
    ],
  },
  2: {
    concept: "Pangkat pecahan diterapkan dengan mengubah bilangan menjadi faktor prima.",
    trick: "Tuliskan 8 sebagai $2^3$ dan 9 sebagai $3^2$ sebelum menggabungkan pangkat.",
    steps: [
      "$8^{3/2}=2^{9/2}$ dan $9^{5/6}=3^{5/3}$.",
      "Pangkat basis 2 menjadi $9/2-5/2=2$; pangkat basis 3 menjadi $2/3-5/3=-1$.",
      "Hasilnya $2^2/3=4/3$.",
    ],
  },
  3: {
    concept: "Operasi biner diberikan sebagai fungsi dua masukan; substitusi harus mengikuti definisinya.",
    trick: "Gunakan syarat $a\\geq0$ untuk memilih akar persamaan yang memenuhi domain.",
    steps: [
      "$a\\odot2=5$ memberi $((a-2)^2+4a)/(a+2)=5$.",
      "Setelah disederhanakan, $a^2-5a-6=0$, sehingga $a=6$ atau $a=-1$.",
      "Karena $a$ tidak negatif, $a=6$. Maka pernyataan: benar, salah, benar.",
    ],
  },
  4: {
    concept: "Nilai fungsi linear diperoleh dengan memasukkan nilai output lalu menyelesaikan inputnya.",
    trick: "Pisahkan suku x dahulu, baru bagi dengan koefisiennya.",
    steps: [
      "$0{,}7=0{,}02x-39{,}9$.",
      "$40{,}6=0{,}02x$.",
      "$x=2.030$, jadi tahun yang dimaksud adalah 2030.",
    ],
  },
  5: {
    concept: "Diskon berturut-turut dikalikan pada harga sebelumnya, bukan dijumlahkan.",
    trick: "Gunakan harga yang dibayar Fira untuk memperoleh harga normal.",
    steps: [
      "$0{,}9x=180.000$, sehingga $x=200.000$.",
      "Siswa berikutnya tidak mendapat diskon pendaftar awal; biaya rapor 90 atau 89 adalah $0{,}8x=160.000$.",
      "Biaya rapor 92 atau 95 adalah $0{,}7x=140.000$. Semua uang yang tersedia cukup.",
    ],
  },
  6: {
    concept: "Barisan aritmetika memiliki beda tetap.",
    trick: "Cari beda dari dua suku awal, lalu tambahkan empat kali untuk mencapai suku kelima.",
    steps: [
      "$d=550-400=150$.",
      "$U_5=400+4(150)=1.000$ lembar.",
    ],
  },
  7: {
    concept: "Penurunan 20% berarti setiap hari tersisa 80% dari kadar hari sebelumnya.",
    trick: "Bandingkan hasil berurutan dengan dua ambang: di bawah 7 dan belum di bawah 5.",
    steps: [
      "Hari ke-2 sampai ke-6: 10,4; 8,32; 6,656; 5,3248; 4,25984 mg/dL.",
      "Hari ke-4 dan ke-5 sudah di bawah 7, tetapi belum di bawah 5 mg/dL.",
    ],
  },
  8: {
    concept: "Titik diarsir memenuhi semua pertidaksamaan sekaligus.",
    trick: "Uji titik dalam daerah, misalnya (0,0), untuk menentukan arah tanda pertidaksamaan.",
    steps: [
      "Garis AB melalui (−4,0) dan (0,2): $x-2y=-4$.",
      "Garis BC melalui (0,2) dan (2,0): $x+y=2$.",
      "Arsiran berada di atas sumbu-x, memenuhi $y\\geq0$, $x-2y\\geq-4$, dan $x+y\\leq2$.",
    ],
  },
  9: {
    concept: "Harga buket merupakan jumlah harga semua tangkai bunga penyusunnya.",
    trick: "Misalkan harga mawar, lili, dan anyelir sebagai variabel lalu susun tiga persamaan dari ilustrasi.",
    steps: [
      "Gunakan banyak tiap bunga pada buket A, B, dan C sebagai koefisien tiga persamaan.",
      "Selesaikan sistem untuk mendapatkan jumlah harga 2 lili dan 1 anyelir, yaitu Rp35.000,00.",
      "Tambahkan ke harga buket C: Rp75.000,00 + Rp35.000,00 = Rp110.000,00.",
    ],
  },
  10: {
    concept: "Sudut berpelurus dan sudut dalam sepihak pada garis sejajar berjumlah 180°.",
    trick: "Cari pasangan yang membentuk satu garis lurus atau berada di dalam garis sejajar pada sisi yang sama transversal.",
    steps: [
      "∠B dan ∠D berpelurus pada titik potong, sehingga jumlahnya 180°.",
      "∠B dan ∠C adalah sudut dalam sepihak pada garis sejajar, sehingga jumlahnya 180°.",
    ],
  },
  11: {
    concept: "Dua bidang yang berhadapan pada balok sejajar; bidang sisi lainnya saling tegak lurus.",
    trick: "Tentukan dulu nama bidang tempat rak berada, lalu pilih bidang yang tidak sejajar dengannya.",
    steps: [
      "Dinding yang berhadapan dengan dinding rak adalah ABFE; keduanya sejajar.",
      "Dua dinding samping yang tegak lurus terhadapnya adalah BCGF dan ADHE.",
    ],
  },
  12: {
    concept: "Kesebangunan mempertahankan rasio sisi yang bersesuaian.",
    trick: "Cari sisi atas NM dari perbandingan kedua trapesium sebelum memakai Teorema Pythagoras.",
    steps: [
      "$NM/32=18/NM$, maka $NM=24$ cm.",
      "Selisih alas trapesium besar adalah $32-24=8$ cm dan tingginya 16 cm.",
      "$LM=\\sqrt{8^2+16^2}=8\\sqrt5$ cm.",
    ],
  },
  13: {
    concept: "Banyak pot yang muat berjajar adalah panjang sisi dibagi diameter, dibulatkan ke bawah.",
    trick: "Hitung sisi miring dengan Pythagoras dan jangan membulatkan hasil pembagian ke atas.",
    steps: [
      "Panjang sisi miring $=\\sqrt{360^2+(500-350)^2}=390$ cm.",
      "Kapasitas jahe $390/15=26$, kunyit $390/26=15$, dan lengkuas $390/30=13$.",
      "Pernyataan benar hanya jumlah kunyit.",
    ],
  },
  14: {
    concept: "Refleksi terhadap garis horizontal mengubah koordinat y; rotasi 180° mengubah tanda kedua koordinat.",
    trick: "Gabungkan transformasi aljabar dan kerjakan dalam urutan yang diberikan.",
    steps: [
      "Refleksi terhadap $y=1$: $(x,y)\\mapsto(x,2-y)$.",
      "Rotasi 180°: $(x,2-y)\\mapsto(-x,y-2)$.",
      "Dari $(-x,y-2)=(-4,1)$, diperoleh $B=(4,3)$, yaitu gambar C.",
    ],
  },
  15: {
    concept: "Panjang tali diagonal dapat dicari dengan Teorema Pythagoras.",
    trick: "Gunakan setengah sisi 6 m, yaitu 3 m, bersama lebar 4 m.",
    steps: [
      "Panjang satu tali $=\\sqrt{3^2+4^2}=5$ m.",
      "Dua tali memakai 10 m.",
      "Sisa gulungan $20-10=10$ m.",
    ],
  },
  16: {
    concept: "Keliling gabungan dihitung dari garis lengkung dan sisi lurus yang tampak pada batas luar.",
    trick: "Bagian alas yang tertutup lingkaran tidak ikut dihitung.",
    steps: [
      "Tinggi segitiga sampai garis alas adalah $70-10=60$ cm; setengah alasnya 25 cm.",
      "Setiap sisi miring $=\\sqrt{60^2+25^2}=65$ cm.",
      "Keliling satu ornamen $=2(65)+(50-20)+20\\pi=222{,}8$ cm.",
      "Dua ornamen memerlukan $2(222{,}8)=445{,}6$ cm.",
    ],
  },
  17: {
    concept: "Informasi cukup jika menetapkan satu nilai keliling secara unik.",
    trick: "Uji kecukupan masing-masing data sendiri sebelum menggabungkannya.",
    steps: [
      "Luas 160 cm² dan diagonal 20 cm menentukan diagonal lainnya 16 cm, tetapi tidak menentukan bentuk sisi secara tunggal.",
      "Satu sisi 10 cm saja juga tidak menentukan sisi lainnya.",
      "Gabungan diagonal dan panjang satu sisi menetapkan pembagian diagonal dan seluruh sisi; jawaban C.",
    ],
  },
  18: {
    concept: "Pengisian ruang dapat dihitung per lapisan setelah menentukan orientasi alas kardus.",
    trick: "Susun kardus beralas 20×30 cm pada bidang lantai, lalu kalikan dengan banyak lapisan.",
    steps: [
      "Satu lapisan memuat $(240/30)(150/20)=8\\times7=56$ kardus dengan susunan seragam.",
      "Ruang sisa dapat diisi dengan orientasi lain hingga 60 kardus per lapisan.",
      "Tinggi truk memuat $120/20=6$ lapisan, jadi maksimum $60\\times6=360$ kardus.",
    ],
  },
  19: {
    concept: "Stiker menutup luas selimut tabung, bukan alas dan tutup.",
    trick: "Bulatkan jumlah lembar ke atas karena stiker dibeli utuh.",
    steps: [
      "Jari-jari tabung 7 cm; selimut satu tabung $2\\pi rh=2\\times\\frac{22}{7}\\times7\\times25=1.100$ cm².",
      "Delapan tabung memerlukan 8.800 cm² atau $8.800/300=29{,}34$, jadi 30 lembar.",
      "Biaya $30\\times Rp9.000=Rp270.000,00$.",
    ],
  },
  20: {
    concept: "Gunakan rasio trigonometri pada dua segitiga siku-siku yang berbagi tinggi.",
    trick: "Tentukan panjang AD dan DC dari rasio 3:4:5 terlebih dahulu.",
    steps: [
      "$\\cos\\alpha=AD/AC=3/5$ dan $DC=AB=4$, sehingga segitiga ADC bersisi 3, 4, 5.",
      "Pada ABD, $BD=\\sqrt{4^2-3^2}=\\sqrt7$.",
      "$\\sin\\beta=3/4$, $\\cos\\beta=\\sqrt7/4$, dan $\\tan\\beta=3/\\sqrt7=3\\sqrt7/7$.",
    ],
  },
  21: {
    concept: "Grafik garis dibaca dengan membandingkan nilai pada tahun berurutan.",
    trick: "Periksa hanya rentang waktu yang disebutkan dalam tiap pernyataan.",
    steps: [
      "Garis SMA 1 naik setiap tahun dari 2020 hingga 2025.",
      "Garis SMA 2 bernilai 300 pada 2023, 2024, dan 2025.",
      "Pernyataan 1 dan 4 benar; pernyataan lainnya salah.",
    ],
  },
  22: {
    concept: "Permutasi dengan beberapa unsur berurutan dihitung dengan menganggapnya sebagai satu blok.",
    trick: "Pastikan apakah arah urutan A–C–D sudah ditentukan; di soal ini urutannya A–C–D.",
    steps: [
      "Anggap A–C–D sebagai satu blok.",
      "Blok tersebut bersama dua stan lain menghasilkan tiga objek.",
      "Banyak susunan $3!=6$.",
    ],
  },
  23: {
    concept: "Rata-rata menentukan jumlah data; median membatasi urutan nilai.",
    trick: "Tentukan jumlah dua nilai yang belum diketahui sebelum menguji pernyataan.",
    steps: [
      "Jumlah seluruh pengunjung $=5(6)=30$, jadi $x+y=30-(4+5+6)=15$.",
      "Agar median 6, kedua nilai x dan y harus lebih besar dari 5; Kamis pasti lebih dari 5.",
      "Dua bilangan bulat berjumlah 15 tidak mungkin sama, jadi Kamis dan Jumat tidak mungkin sama.",
    ],
  },
  24: {
    concept: "Peluang kejadian sama dengan banyak hasil yang diinginkan dibagi banyak seluruh hasil.",
    trick: "Hitung isi kosong dengan mengurangi seluruh hadiah dari 60 angpao.",
    steps: [
      "Isi hadiah $=15+12+10+8=45$.",
      "Angpao kosong $=60-45=15$.",
      "Peluang $=15/60=1/4$.",
    ],
  },
  25: {
    concept: "Peluang bergantung pada isi kotak saat giliran Ani; kertas kosong dikembalikan sehingga jumlahnya tetap.",
    trick: "Setelah empat pengambilan, hitung sisa hadiah dan jumlah total kertas.",
    steps: [
      "Jika empat kertas kosong terambil, semuanya kembali ke kotak.",
      "Tersisa 10 kertas hadiah dari total 15 kertas.",
      "Peluang Ani mendapat hadiah $=10/15=2/3$.",
    ],
  },
};
