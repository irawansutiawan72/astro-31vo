import type { TkaPredictionQuestion } from "./prediksiMatematika2026";

const single = (
  number: number,
  prompt: string,
  options: string[],
  answer: number,
  explanation: string,
  images?: string[],
): TkaPredictionQuestion => ({
  kind: "single",
  number,
  prompt,
  options,
  answer,
  explanation,
  images,
});
const multiple = (
  number: number,
  prompt: string,
  options: string[],
  answers: number[],
  explanation: string,
  images?: string[],
): TkaPredictionQuestion => ({
  kind: "multiple",
  number,
  prompt,
  options,
  answers,
  explanation,
  images,
});
const tf = (
  number: number,
  prompt: string,
  statements: string[],
  answers: boolean[],
  explanation: string,
  images?: string[],
): TkaPredictionQuestion => ({
  kind: "true-false",
  number,
  prompt,
  statements,
  answers,
  explanation,
  images,
});

export const paket6VariasiQuestions: TkaPredictionQuestion[] = [
  multiple(
    1,
    "Bima, Citra, Dewi, dan Eko memanen jeruk. Jeruk rusak Bima 10% dari 600 kg, Citra 25% dari 400 kg, Dewi 20% dari 900 kg, dan Eko 30% dari 500 kg. Pernyataan yang benar adalah ...",
    [
      "Jeruk Citra yang rusak lebih banyak daripada jeruk rusak Bima.",
      "Jeruk Eko yang rusak lebih banyak daripada jeruk rusak Dewi.",
      "Jeruk Bima yang rusak lebih banyak daripada jeruk rusak Citra.",
      "Jeruk Dewi yang rusak lebih banyak daripada jeruk rusak Eko.",
    ],
    [0, 3],
    "Bima 60 kg, Citra 100 kg, Dewi 180 kg, dan Eko 150 kg.",
  ),
  tf(
    2,
    "Bak 3 m³ = 3.000 liter. Bu Sari mencuci pakaian 6 ember × 15 liter, menyiram taman $1/60$ volume awal, dan mengisi kolam $1/2$ drum (drum 200 liter). Tentukan benar/salah.",
    [
      "Setelah mencuci pakaian, sisa air adalah 2.910 liter.",
      "Untuk menyiram taman digunakan air setara 4 ember.",
      "Setelah semua kegiatan, sisa air adalah 2.760 liter.",
    ],
    [true, false, true],
    "Pakaian 90 liter, taman 50 liter atau $3\\frac13$ ember, kolam 100 liter.",
  ),
  single(
    3,
    "Dengan $p\\sqrt q+r\\sqrt q=(p+r)\\sqrt q$ dan $p\\sqrt q-r\\sqrt q=(p-r)\\sqrt q$, bentuk sederhana dari $\\sqrt{48}+\\sqrt{12}-\\sqrt{27}$ adalah ....",
    ["$2\\sqrt3$", "$3\\sqrt3$", "$4\\sqrt3$", "$5\\sqrt3$"],
    1,
    "$\\sqrt{48}=4\\sqrt3$, $\\sqrt{12}=2\\sqrt3$, $\\sqrt{27}=3\\sqrt3$.",
  ),
  tf(
    4,
    "Uang tabungan Dimas Rp600.000/bulan mulai 1 Agustus 2024. Tablet Rp9.000.000 turun 20% per 1 Januari 2025. Pada 1 Februari 2025, setelah menabung bulan itu, sepertiga dari seluruh tabungannya digunakan untuk keperluan lain. Tentukan benar/salah.",
    [
      "Harga tablet per 1 Januari 2025 adalah Rp7.200.000.",
      "Dimas dapat membeli tablet pada 1 September 2025.",
      "Tanpa penurunan harga, Dimas dapat membeli pada 1 Januari 2026.",
    ],
    [true, false, true],
    "Pada Februari 2025 tabungan terkena penggunaan $1/3$; hitung akumulasi sesuai jadwal.",
  ),
  multiple(
    5,
    "Pasangan bilangan asli berikut yang memiliki FPB 15 adalah ...",
    ["45 dan 60", "90 dan 135", "105 dan 180", "150 dan 200"],
    [0, 2],
    "FPB(45,60)=15 dan FPB(105,180)=15.",
  ),
  single(
    6,
    "Pak Hendra berkendara 60 km/jam dari pukul 07.30 sampai 11.30. Jarak pada peta 8 cm. Skala peta adalah ....",
    ["1 : 2.000.000", "1 : 2.500.000", "1 : 3.000.000", "1 : 4.000.000"],
    2,
    "Jarak sebenarnya 240 km = 24.000.000 cm; 8 cm mewakili itu, jadi 1 : 3.000.000.",
  ),
  single(
    7,
    "Bu Rina menjahit rata-rata 4 potong/hari selama 25 hari pada tarif Rp90.000/potong. Estimasi pendapatan bulanan adalah ....",
    ["Rp7.500.000", "Rp9.000.000", "Rp10.500.000", "Rp12.000.000"],
    1,
    "$4\\times25=100$ potong; $100\\times90.000=9.000.000$.",
  ),
  multiple(
    8,
    "Harga apel: Bu Tini membeli 3 kg seharga Rp84.000. Bu Lia membayar dengan uang Rp150.000,00. Pernyataan pembelian Bu Lia yang benar adalah ...",
    [
      "2 kg, kembalian Rp94.000",
      "3 kg, kembalian Rp64.000",
      "4 kg, kembalian Rp38.000",
      "5 kg, kembalian Rp8.000",
    ],
    [0, 2],
    "Harga apel Rp28.000/kg.",
  ),
  single(
    9,
    "Selesaikan pertidaksamaan $5n-9>8n+6$ dengan sifat urutan bilangan real.",
    ["$n>5$", "$n>-5$", "$n<5$", "$n<-5$"],
    3,
    "$-3n>15$, sehingga $n<-5$.",
  ),
  tf(
    10,
    "Dua campuran berat total 400 g mengandung 15% dan 40% protein; campuran mengandung 25% protein. Tentukan benar/salah.",
    [
      "Berat produk pertama 240 g.",
      "Produk kedua mengandung 60 g protein.",
      "Campuran mengandung zat selain protein 300 g.",
    ],
    [true, false, true],
    "Produk pertama 240 g dan kedua 160 g; protein campuran 100 g.",
  ),
  multiple(
    11,
    "Dengan batas protein 50 g/hari, pilihan pasangan (produk pertama, produk kedua) yang memenuhi adalah ...",
    ["100 g dan 70 g", "120 g dan 90 g", "180 g dan 50 g", "160 g dan 80 g"],
    [0, 2],
    "Hitung $0,15x+0,40y\\le50$.",
  ),
  single(
    12,
    "Bentuk $x^2-8x+5$ dapat ditulis sebagai $p(x-h)^2+k$. Bentuknya adalah ....",
    ["$(x+4)^2-11$", "$(x+4)^2+11$", "$(x-4)^2-11$", "$(x-4)^2+11$"],
    2,
    "$(x-4)^2-16+5=(x-4)^2-11$.",
  ),
  multiple(
    13,
    "Fungsi linear berbentuk $f(x)=px+q$ dengan $p\\ne0$. Pilihan fungsi linear yang benar adalah ...",
    [
      "$f(x)=7-3x$",
      "$f(x)=\\frac{x+4}{x-2}$",
      "$f(x)=\\frac{x}{5}+1$",
      "$f(x)=x^2+3x$",
    ],
    [0, 2],
    "Pilihan rasional dan kuadrat bukan linear.",
  ),
  tf(
    14,
    "Mobil mainan memiliki $s(t)=2,5t$ meter. Tentukan benar/salah.",
    [
      "Pada 10 sekon jarak 25 m.",
      "Waktu untuk 30 m adalah 10 sekon.",
      "Jika waktu bertambah, jarak bertambah.",
    ],
    [true, false, true],
    "Untuk 30 m dibutuhkan 12 sekon.",
  ),
  multiple(
    15,
    "Zat 120 g waktu paruh 3 tahun mengikuti $N(t)=120(\\frac12)^{t/3}$. Pernyataan yang benar adalah ...",
    [
      "Setelah 3 tahun tersisa 60 g.",
      "Setelah 6 tahun tersisa 40 g.",
      "Setelah 9 tahun tersisa 15 g.",
      "Setelah 12 tahun tersisa 5 g.",
    ],
    [0, 2],
    "Pada 6 tahun 30 g, pada 12 tahun 7,5 g.",
  ),
  single(
    16,
    "Panitia menata 1.260 kursi dalam 12 baris dengan beda 10 kursi. Kursi baris ke-9 adalah ....",
    ["110 kursi", "120 kursi", "130 kursi", "140 kursi"],
    2,
    "Jumlah: $12(2a+110)/2=1260$, $a=50$; baris 9 $50+80=130$.",
  ),
  single(
    17,
    "Pada dua garis sejajar dipotong transversal, $\\angle BGE=70^\\circ$ dan $\\angle CHF=4m-10^\\circ$. Nilai $2m$ adalah ....",
    ["20", "40", "60", "80"],
    1,
    "Sudut $CHF$ sehadap dengan BGE, jadi $4m-10=70$, $m=20$, $2m=40$.",
  ),
  multiple(
    18,
    "Untuk gambar garis sejajar-transversal, pernyataan yang benar terkait $\\angle DHG$ dan $\\angle BGH$ adalah ...",
    [
      "Kedua sudut saling berpelurus.",
      "Besar $\\angle BGH$ adalah $110^\\circ$.",
      "Besar $\\angle DHG$ sama dengan $\\angle BGH$.",
      "Besar $\\angle DHG$ adalah $70^\\circ$.",
    ],
    [0, 1, 3],
    "$\\angle BGH=180^\\circ-70^\\circ=110^\\circ$ dan $\\angle DHG=70^\\circ$. Jadi A, B, dan D benar; C salah.",
  ),
  single(
    19,
    "Segitiga ADE memiliki $\\angle DAE=60^\\circ$ dan $\\angle ADE=45^\\circ$. Segitiga digabung trapesium siku-siku ABCE membentuk trapesium ABCD. Besar $\\angle BAE$ adalah ....",
    ["65°", "75°", "85°", "105°"],
    1,
    "$\\angle AED=180^\\circ-60^\\circ-45^\\circ=75^\\circ$. Karena D, E, C segaris, $\\angle AEC=180^\\circ-75^\\circ=105^\\circ$. AB sejajar CE, sehingga $\\angle BAE+\\angle AEC=180^\\circ$ dan $\\angle BAE=75^\\circ$.",
  ),
  tf(
    20,
    "Segitiga ABC siku-siku di B dan PQR siku-siku di Q kongruen; AB=5 cm dan QR=$5\\sqrt3$ cm. Tentukan benar/salah.",
    [
      "$\\angle BAC$ dan $\\angle QPR$ sama besar.",
      "Sisi BC dan PQ sama panjang.",
      "Panjang sisi PR adalah 10 cm.",
    ],
    [true, false, true],
    "AB dan QR adalah sisi siku-siku dengan panjang berbeda, maka AB berkorespondensi dengan PQ (5 cm) dan BC dengan QR ($5\\sqrt3$ cm). Kedua sudut yang ditanyakan sama-sama $60^\\circ$, BC dan PQ berbeda panjang, dan $PR=\\sqrt{5^2+(5\\sqrt3)^2}=10$ cm.",
  ),
  single(
    21,
    "Tinggi pohon 12 m, tinggi murid 1,6 m, bayangan pohon 9 m. Bayangan murid adalah ....",
    ["0,8 m", "1,2 m", "1,5 m", "2,0 m"],
    1,
    "$1,6/12=x/9$, sehingga $x=1,2$ m.",
  ),
  multiple(
    22,
    "Kubus rusuk 6 cm luas permukaan 216 cm². Balok dengan luas permukaan sedikitnya 648 cm² dan ukuran pilihan berikut adalah ...",
    [
      "15 cm, 10 cm, 8 cm",
      "18 cm, 6 cm, 6 cm",
      "20 cm, 12 cm, 5 cm",
      "24 cm, 8 cm, 4 cm",
    ],
    [0, 2],
    "Luas: 700 dan 800 memenuhi; 504 dan 640 tidak.",
  ),
  single(
    23,
    "P(5,2) direfleksikan sumbu X, kemudian dirotasikan 90° searah jarum jam. Untuk kembali ke P, transformasi terakhir yang tepat adalah ....",
    [
      "Refleksi sumbu X",
      "Refleksi sumbu Y",
      "Refleksi garis y=x",
      "Refleksi garis y=-x",
    ],
    3,
    "P→(5,-2)→(-2,-5); refleksi y=-x menghasilkan (5,2).",
  ),
  multiple(
    24,
    "Denah rumah Bu Laras luas tanah 72 m² dan bangunan 51 m². Pilih pernyataan benar.",
    [
      "Keramik 50 cm diperlukan 36 buah untuk ruang tamu.",
      "Keramik 30 cm untuk kamar mandi paling sedikit 34 buah.",
      "Tanah tanpa bangunan 21 m².",
      "Luas kamar 1 dan 2 seluruhnya 15 m².",
    ],
    [0, 1, 2],
    "Ruang tamu 3 m × 3 m = 9 m²; tiap ubin 50 cm × 50 cm = 0,25 m², jadi perlu 36 ubin. Kamar mandi 2 m × 1,5 m = 30.000 cm²; tiap ubin 900 cm², jadi $30.000\\div900=33\\frac13$ dan perlu 34 ubin. Tanah tanpa bangunan $=72-51=21$ m². Kamar 1 dan 2 masing-masing 9 m², total 18 m².",
  ),
  tf(
    25,
    "Untuk rumah Bu Laras, keramik 50 cm × 50 cm dijual Rp95.000,00 per dus (isi 10 buah); keramik 30 cm × 30 cm dijual Rp35.000,00 per dus (isi 10 buah). Tentukan benar/salah.",
    [
      "Paling sedikit 20 dus keramik 50 cm untuk lantai selain kamar mandi.",
      "Biaya kamar mandi paling sedikit Rp105.000.",
      "Paling sedikit Rp2.040.000 untuk seluruh lantai.",
    ],
    [true, false, true],
    "Keramik 50 cm sekitar 192 buah =20 dus; kamar mandi sekitar 4 dus; total estimasi Rp2.040.000.",
  ),
  single(
    26,
    "Bak tabung $r=18$ cm, $t=48$ cm. Setengah bola mangkuk $r=6$ cm. Dibutuhkan paling sedikit ... mangkuk.",
    ["96 kali", "108 kali", "120 kali", "144 kali"],
    1,
    "$V_{tabung}=15552\\pi$, setengah bola $144\\pi$, rasio 108.",
  ),
  multiple(
    27,
    "Dari diagram batang produksi sayuran semester II 2025, pernyataan yang benar adalah ...",
    [
      "Cabai terbanyak September.",
      "Tomat terbanyak November.",
      "Terong terbanyak November.",
      "Kol terbanyak Agustus.",
    ],
    [0, 2],
    "Cabai tertinggi September (1.800 kg), tomat tertinggi Oktober (1.700 kg), terong tertinggi November (1.600 kg), dan kol tertinggi Desember (1.600 kg).",
  ),
  {
    kind: "single",
    number: 28,
    prompt: "Nilai ujian IPA 40 murid disajikan dalam tabel frekuensi berikut. Median dan modus berturut-turut adalah ....",
    table: {
      headers: ["Nilai", "Frekuensi"],
      rows: [
        ["50", "3"],
        ["60", "9"],
        ["70", "12"],
        ["80", "10"],
        ["90", "6"],
      ],
    },
    options: ["70 dan 70", "75 dan 70", "75 dan 80", "80 dan 70"],
    answer: 0,
    explanation:
      "Frekuensi kumulatif sampai nilai 60 adalah $3+9=12$; sampai nilai 70 adalah $3+9+12=24$. Data ke-20 dan ke-21 berada pada nilai 70, jadi median = 70. Frekuensi terbesar adalah 12 pada nilai 70, jadi modus = 70.",
  },
  tf(
    29,
    "Nilai kemampuan 80 murid: 20(6),40(14),60(24),80(20),100(16). Tentukan benar/salah.",
    ["Rata-rata 66,5.", "Selisih rata-rata dan median 7.", "Jangkauan 80."],
    [true, false, true],
    "Rata-rata 66,5; median 60; jangkauan 80.",
  ),
  tf(
    30,
    "Dadu dilempar 120 kali; mata 4 ada 30 kali, mata 2 ada 24, mata 1 ada 18. Tentukan benar/salah.",
    [
      "Peluang empiris mata kurang dari 3 adalah $42/120$.",
      "Frekuensi relatif mata 4 adalah $1/4$.",
      "Frekuensi relatif mata 2 adalah $1/5.",
    ],
    [true, true, true],
    "Frekuensi mata 1 atau 2 =42.",
  ),
];

paket6VariasiQuestions.forEach((question) => {
  if ([17, 18].includes(question.number)) {
    question.images = ["/tka-paket10-variasi/image1.png"];
  } else if (question.number === 21) {
    question.images = ["/tka-paket10-variasi/image2.png"];
  } else if ([24, 25].includes(question.number)) {
    question.images = ["/tka-paket10-variasi/image3.png"];
  } else if (question.number === 27) {
    question.images = ["/tka-paket10-variasi/image4.png"];
  }
});
