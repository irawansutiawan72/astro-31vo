import type { TkaPredictionQuestion } from "./prediksiMatematika2026";
import type { TkaPredictionDiscussion } from "./prediksiMatematika2026Paket2Pembahasan";

const image = (question: number) => [
  `/tka-sma-2025-paket-2/q${String(question).padStart(2, "0")}-01.png`,
];

export const tkaSma2025Paket2Questions: TkaPredictionQuestion[] = [
  {
    kind: "single",
    number: 1,
    prompt: "Diketahui matriks $F=\\begin{pmatrix}2&0\\\\0&\\frac12\\end{pmatrix}$. Invers dari matriks F adalah ....",
    options: [
      "$\\begin{pmatrix}1&0\\\\0&2\\end{pmatrix}$",
      "$\\begin{pmatrix}-1&0\\\\0&-2\\end{pmatrix}$",
      "$\\begin{pmatrix}2&0\\\\0&1\\end{pmatrix}$",
      "$\\begin{pmatrix}-\\frac12&0\\\\0&-2\\end{pmatrix}$",
      "$\\begin{pmatrix}\\frac12&0\\\\0&2\\end{pmatrix}$",
    ],
    answer: 4,
    explanation: "Matriks diagonal dibalik dengan mengambil kebalikan setiap elemen diagonalnya.",
  },
  {
    kind: "single",
    number: 2,
    prompt:
      "Pak Andi memberi pakan campuran rumput gajah dan rumput gamal. Setiap sapi memerlukan 10 kg masing-masing rumput per hari, sedangkan setiap kambing memerlukan 2 kg rumput gajah dan 1 kg rumput gamal. Persediaan hari itu 38 kg rumput gajah dan 34 kg rumput gamal. Jika banyak sapi dan kambing berturut-turut adalah x dan y, nilai xy adalah ....",
    images: image(2),
    options: ["4", "7", "10", "12", "15"],
    answer: 3,
    explanation: "Modelkan kebutuhan dua jenis rumput sebagai sistem persamaan linear.",
  },
  {
    kind: "single",
    number: 3,
    prompt:
      "Pabrik membuat wedang jahe, beras kencur, dan kunir asem. Pesanan masing-masing adalah 100, 120, dan 80 botol. Total air yang diperlukan 13.000 ml. Jika wedang jahe memerlukan 50 ml air per botol dan beras kencur 40 ml, kebutuhan air untuk satu botol kunir asem adalah ....",
    promptMath:
      "\\begin{aligned}100(50)+120(40)+80k&=13.000\\end{aligned}",
    options: ["30 ml", "35 ml", "40 ml", "45 ml", "50 ml"],
    answer: 2,
    explanation: "Gunakan jumlah air total untuk menentukan k, yaitu kebutuhan air per botol kunir asem.",
  },
  {
    kind: "multiple",
    number: 4,
    prompt:
      "Setiap hotel mempunyai kamar Standard, Deluxe, dan Suite dengan harga per malam berturut-turut Rp150.000, Rp500.000, dan Rp1.000.000. Data kamar penuh ditunjukkan pada gambar. Pilih semua pernyataan yang benar.",
    images: image(4),
    options: [
      "Pendapatan Hotel A dan Hotel C sama.",
      "Pendapatan Hotel B lebih besar daripada Hotel A.",
      "Pendapatan paling besar diperoleh Hotel C.",
      "Selisih pendapatan ketiga hotel sama besar.",
      "Total pendapatan ketiga hotel lebih dari Rp20.000.000.",
    ],
    answers: [2, 4],
    explanation:
      "Pendapatan hotel A, B, dan C berturut-turut Rp7.350.000, Rp5.400.000, dan Rp7.550.000; totalnya Rp20.300.000.",
  },
  {
    kind: "multiple",
    number: 5,
    prompt:
      "Titik potong grafik $f(x)=x^3+3x^2-10x-24$ terhadap sumbu-x adalah .... Pilih semua jawaban yang benar.",
    options: ["(−2, 0)", "(−1, 0)", "(3, 0)", "(4, 0)", "(5, 0)"],
    answers: [0, 2],
    explanation: "$f(x)=(x+4)(x+2)(x-3)$, sehingga akar yang tersedia adalah −2 dan 3.",
  },
  {
    kind: "single",
    number: 6,
    prompt:
      "Suku banyak $f(x)=x^4+ax^3+bx^2+x-6$ dibagi $x^2+x+1$ menghasilkan sisa $5x-1$. Nilai $a+b$ adalah ....",
    options: ["11", "5", "−1", "−5", "−7"],
    answer: 2,
    explanation:
      "Modulo $x^2+x+1$, berlaku $x^3=1$ dan $x^4=x$. Samakan koefisien dengan sisa $5x-1$.",
  },
  {
    kind: "single",
    number: 7,
    prompt:
      "Penambahan volume sebuah drum pada suhu T °C adalah $V(T)=0{,}05T^3+0{,}4T^2+20T$ liter. Total penambahan volume 10 drum sejenis adalah ....",
    options: [
      "$50T^3+40T^2+200T$",
      "$50T^3+4T^2+200T$",
      "$5T^3+4T^2+200T$",
      "$0{,}5T^3+4T^2+200T$",
      "$0{,}5T^3+0{,}4T^2+200T$",
    ],
    answer: 3,
    explanation: "Kalikan setiap suku fungsi volume dengan 10 drum.",
  },
  {
    kind: "true-false",
    number: 8,
    prompt:
      "Modal saham dinyatakan oleh $f(x)=x^3-70x^2-600x+74.000$ juta rupiah, dengan x banyak unit saham. Jika modal yang dimiliki Rp2 miliar, tentukan mungkin atau tidak mungkin untuk jumlah unit berikut.",
    trueFalseLabels: { true: "Mungkin", false: "Tidak mungkin" },
    statements: ["30 unit", "40 unit", "60 unit"],
    answers: [false, true, true],
    explanation:
      "Substitusi x=30, 40, dan 60 ke fungsi. Nilai Rp2.000 juta tercapai untuk 40 dan 60 unit.",
  },
  {
    kind: "true-false",
    number: 9,
    prompt:
      "Populasi kelinci dimodelkan dengan $K(t)=4\\cdot2^{t/4}$, dengan t dalam tahun dan K dalam ribu ekor. Tentukan benar atau salah.",
    statements: [
      "Setiap 4 tahun populasi menjadi 4 kali lipat.",
      "Pada awal pengamatan terdapat 4 ribu kelinci.",
      "Populasi mencapai 1 juta ekor sebelum 20 tahun.",
    ],
    answers: [false, true, false],
    explanation:
      "Setiap 4 tahun faktor pertumbuhan adalah 2. Nilai awal 4 ribu; 1 juta ribu ekor belum tercapai dalam 20 tahun.",
  },
  {
    kind: "multiple",
    number: 10,
    prompt:
      "Grafik pertumbuhan tanaman eceng gondok menunjukkan luas area setelah 3 tahun di Danau A–E berturut-turut 15.000, 16.500, 17.000, 17.500, dan 18.000 m². Grafik menunjukkan pertumbuhan $A(t)=10\\cdot7^t$. Wilayah yang luas tertutupnya pada awal pengamatan lebih dari 49 m² adalah ....",
    images: image(10),
    options: ["Danau A", "Danau B", "Danau C", "Danau D", "Danau E"],
    answers: [2, 3, 4],
    explanation:
      "Pada awal pengamatan, luas adalah luas tahun ketiga dibagi $7^3=343$. Nilai yang melebihi 49 m² berasal dari 17.000, 17.500, dan 18.000 m².",
  },
  {
    kind: "single",
    number: 11,
    prompt:
      "Kedalaman air laut dimodelkan oleh $y=a+b\\cos(\\frac{\\pi}{6}t)$. Grafik menunjukkan nilai maksimum 14,3 m pada t=0 dan t=12, serta minimum 10,3 m pada t=6. Waktu kedalaman mencapai garis tengah 12,3 m untuk ketiga kalinya setelah pukul 00.00 adalah ....",
    images: image(11),
    options: ["3 jam", "9 jam", "10 jam", "12 jam", "15 jam"],
    answer: 4,
    explanation: "Garis tengah dicapai setiap 6 jam mulai t=3: waktu pertama 3, kedua 9, ketiga 15 jam.",
  },
  {
    kind: "single",
    number: 12,
    prompt:
      "Diketahui vektor $\\overrightarrow{AB}$ dengan bentuk komponen seperti pada naskah. Jika panjang $\\overrightarrow{AB}=9$ satuan, nilai m yang memenuhi adalah ....",
    promptMath: "\\overrightarrow{AB}=\\begin{pmatrix}2m&m\\\\m+3&m\\end{pmatrix}",
    options: ["−4 atau −3", "−4 atau 3", "−3 atau 4", "3 atau 4", "4 atau 3"],
    answer: 1,
    explanation:
      "Gunakan definisi panjang vektor dan samakan dengan 9, lalu selesaikan persamaan untuk m.",
  },
  {
    kind: "single",
    number: 13,
    prompt:
      "Trapesium sama kaki ABCD memiliki $\\overrightarrow{AD}=\\begin{pmatrix}1\\\\4\\end{pmatrix}$, $\\overrightarrow{AB}=\\begin{pmatrix}6\\\\0\\end{pmatrix}$, dan $\\overrightarrow{BC}=\\begin{pmatrix}a\\\\b\\end{pmatrix}$. Nilai $a^2+2b$ adalah ....",
    options: ["5", "7", "9", "10", "13"],
    answer: 2,
    explanation:
      "Karena trapesium sama kaki, sisi kaki BC memiliki panjang sama dan arah berlawanan secara horizontal dengan AD. Maka $(a,b)=(-1,4)$.",
  },
  {
    kind: "multiple",
    number: 14,
    prompt:
      "Stasiun A dan E berada pada koordinat (2,3,5) dan (11,6,8) km. Kereta melaju konstan; waktu tempuh AB, BC, CD, dan DE berturut-turut 5, 3, 2, dan 3 menit. Pasangan stasiun yang jaraknya kurang dari 3,5 km adalah ....",
    images: image(14),
    options: ["AB", "BC", "CD", "DE", "CE"],
    answers: [1, 2, 3],
    explanation:
      "Jarak AE adalah $\\sqrt{9^2+3^2+3^2}=3\\sqrt{11}$ km dalam 13 menit. Jarak tiap ruas sebanding dengan waktunya; BC, CD, dan DE kurang dari 3,5 km.",
  },
  {
    kind: "single",
    number: 15,
    prompt:
      "Lingkaran pada gambar berdiameter 4 satuan dan berpusat di (−3,4). Persamaan lingkaran yang sepusat dengan lingkaran tersebut adalah ....",
    images: image(15),
    options: [
      "$x^2+6x+y^2-8y+16=0$",
      "$x^2-6x+y^2-8y+21=0$",
      "$x^2+6x+y^2+8y+16=0$",
      "$x^2-8x+y^2-6y+16=0$",
      "$x^2+8x+y^2-6y+21=0$",
    ],
    answer: 0,
    explanation:
      "Lingkaran sepusat harus memiliki pusat (−3,4). Bentuk yang memiliki pusat tersebut adalah $(x+3)^2+(y-4)^2=9$, yaitu pilihan A.",
  },
  {
    kind: "multiple",
    number: 16,
    prompt:
      "Lingkaran berpusat A(2,−3) melalui B(3,−1). Garis f melalui C(−1,0) dan D(0,2). Koordinat titik singgung garis-garis singgung yang tegak lurus f adalah ....",
    images: image(16),
    options: ["(3, 1)", "(1, −5)", "(−1, 5)", "(3, −1)", "(−3, −1)"],
    answers: [1, 3],
    explanation:
      "Garis f berslope 2. Garis singgung tegak lurus f memiliki slope −1/2, sehingga jari-jari ke titik singgung berslope 2. Titiknya B dan titik antipodanya (1,−5).",
  },
  {
    kind: "multiple",
    number: 17,
    prompt:
      "Rambu rumah makan berbentuk persegi 40 cm × 40 cm dengan lingkaran luar berjari-jari 20 cm dan lingkaran dalam berjari-jari 14 cm. Bandingkan luas bidang warna pada gambar dengan luas warna hitam. Pilih semua pasangan bidang yang luas gabungannya lebih besar daripada hitam.",
    images: image(17),
    options: [
      "Setengah hitam dan biru",
      "Setengah hitam dan merah",
      "Setengah hitam dan putih",
      "Biru dan putih",
      "Biru dan merah",
    ],
    answers: [0, 1, 4],
    explanation:
      "Luas hitam adalah luas cincin antara jari-jari 20 dan 14. Luas biru berasal dari persegi di luar lingkaran; bandingkan tiap kombinasi dengan luas cincin menggunakan data pada gambar.",
  },
  {
    kind: "true-false",
    number: 18,
    prompt:
      "Empat bidang kaca merah masing-masing luasnya 456 cm². Gunakan $\\pi=3{,}14$. Kerangka logam mencakup lingkaran, dua diameter, dan empat sisi belah ketupat di dalamnya. Sisa logam tidak boleh lebih dari 1 m. Tentukan apakah tiap pilihan pas.",
    images: image(18),
    trueFalseLabels: { true: "Pas", false: "Tidak pas" },
    statements: [
      "Membeli 2 buah logam A, masing-masing 4 m.",
      "Membeli 1 buah logam B sepanjang 5 m.",
      "Membeli 1 buah logam C sepanjang 6,5 m.",
    ],
    answers: [false, false, true],
    explanation:
      "Luas segmen lingkaran 456 cm² memberi jari-jari 40 cm. Total panjang kerangka sekitar 6,38 m, sehingga hanya logam C yang cukup dengan sisa paling banyak 1 m.",
  },
  {
    kind: "single",
    number: 19,
    prompt:
      "Garis $ax+y-9=0$ dan $x+by+6=0$ dicerminkan terhadap garis $y=x$, lalu ditranslasi oleh $T=(1,-1)$. Bayangannya berturut-turut $x+2y-8=0$ dan $2x-y-9=0$. Nilai $2a-b$ adalah ....",
    options: ["−6", "−2", "0", "2", "6"],
    answer: 4,
    explanation:
      "Substitusi transformasi pada persamaan pertama memberi a=2. Persamaan kedua memberi b=−2 setelah menyamakan koefisien, jadi $2a-b=6$.",
  },
  {
    kind: "single",
    number: 20,
    prompt:
      "Lingkaran L berpusat di (−5,3) berjari-jari 2. Lingkaran L′ adalah bayangan L oleh translasi T, lalu L″ hasil dilatasi L′ berpusat di O dengan faktor skala positif. Persamaan L″ adalah $(x+4)^2+(y-4)^2=16$. Pasangan translasi dan faktor skala yang benar adalah ....",
    options: [
      "$T=(3,-1)$ dan faktor 8",
      "$T=(3,-1)$ dan faktor 4",
      "$T=(3,-1)$ dan faktor 2",
      "$T=(1,1)$ dan faktor 2",
      "$T=(1,1)$ dan faktor 8",
    ],
    answer: 2,
    explanation:
      "Jari-jari berubah dari 2 ke 4, sehingga faktor dilatasi 2. Sebelum dilatasi pusat L′ harus (−2,2), yaitu hasil translasi T=(3,−1).",
  },
  {
    kind: "multiple",
    number: 21,
    prompt:
      "Garis l adalah bayangan garis $3x+2y=6$ setelah rotasi 90° berlawanan arah jarum jam berpusat di (2,0). Titik yang terletak pada garis l adalah ....",
    options: ["(−3, −2)", "(−2, −1)", "(1, 2)", "(2, 0)", "(5, 2)"],
    answers: [3, 4],
    explanation:
      "Persamaan bayangannya adalah $2x-3y-4=0$. Substitusi titik pilihan menunjukkan bahwa (2,0) dan (5,2) memenuhi.",
  },
  {
    kind: "multiple",
    number: 22,
    prompt:
      "Segitiga sama kaki pada gambar memiliki sudut puncak θ dan alas AB sebagai diameter setengah lingkaran. Jika luas segitiga X dan luas setengah lingkaran Y, tentukan pernyataan yang benar mengenai $\\lim_{\\theta\\to a}X/Y$.",
    images: image(24),
    options: [
      "Besar jari-jari memengaruhi nilai limit.",
      "Besar sudut tidak memengaruhi nilai limit.",
      "Nilai X/Y selalu sama untuk berapa pun θ.",
      "$\\lim_{\\theta\\to\\pi/6}X/Y=2/\\pi$.",
      "Jika θ=π, maka X/Y=0.",
    ],
    answers: [4],
    explanation:
      "Rasio luas menyederhana menjadi fungsi θ, yaitu $\\frac{2}{\\pi}\\cot(\\theta/2)$. Jari-jari saling menghilangkan; saat θ=π, rasio bernilai 0.",
  },
  {
    kind: "single",
    number: 23,
    prompt:
      "Nilai limit berikut adalah ....",
    promptMath:
      "\\lim_{x\\to3}\\frac{x^3-3x^2+2x+1}{5+3x-9x^2}",
    options: [
      "$-\\frac{7}{67}$",
      "$-\\frac{6}{67}$",
      "$\\frac{6}{76}$",
      "$\\frac{7}{67}$",
      "$\\frac{7}{76}$",
    ],
    answer: 0,
    explanation: "Substitusi langsung x=3 memberi pembilang 7 dan penyebut −67.",
  },
  {
    kind: "single",
    number: 24,
    prompt:
      "Keuntungan Roni (dalam jutaan rupiah) setelah menjual p porsi nasi goreng dimodelkan oleh $K(p)=\\frac{9p^2+2p+10}{3p^2+3p+2}$. Keuntungan saat porsi yang terjual sangat banyak mendekati ....",
    options: [
      "Rp2.000.000,00",
      "Rp3.000.000,00",
      "Rp5.000.000,00",
      "Rp9.000.000,00",
      "Rp10.000.000,00",
    ],
    answer: 1,
    explanation:
      "Untuk p sangat besar, rasio suku berpangkat tertinggi adalah $9p^2/(3p^2)=3$ juta rupiah.",
  },
  {
    kind: "single",
    number: 25,
    prompt:
      "Nilai limit trigonometri berikut adalah ....",
    promptMath:
      "\\lim_{x\\to3}\\frac{1-\\cos(6x-18)}{\\left(x-\\frac9x\\right)\\sin(6x-18)}",
    options: ["$-\\frac32$", "$-\\frac23$", "0", "$\\frac23$", "$\\frac32$"],
    answer: 4,
    explanation:
      "Dengan $h=x-3$, pembilang mendekati $18h^2$ dan penyebut mendekati $12h^2$, sehingga limitnya $3/2$.",
  },
];

export const tkaSma2025Paket2Discussions: Record<
  number,
  TkaPredictionDiscussion
> = {
  1: {
    concept: "Invers matriks diagonal diperoleh dengan mengambil kebalikan setiap elemen diagonal.",
    trick: "Periksa bahwa hasil kali matriks awal dan inversnya adalah matriks identitas.",
    steps: [
      "Kebalikan dari 2 adalah $1/2$.",
      "Kebalikan dari $1/2$ adalah 2.",
      "$F^{-1}=\\begin{pmatrix}1/2&0\\\\0&2\\end{pmatrix}$.",
    ],
  },
  2: {
    concept: "Kebutuhan dua jenis pakan membentuk sistem persamaan dua variabel.",
    trick: "Kurangkan dua persamaan agar jumlah kambing langsung diperoleh.",
    steps: [
      "Misalkan x sapi dan y kambing. Rumput gajah: $10x+2y=38$; rumput gamal: $10x+y=34$.",
      "Selisih kedua persamaan memberi $y=4$.",
      "$10x+4=34$, jadi $x=3$. Maka $xy=12$.",
    ],
  },
  3: {
    concept: "Kebutuhan total bahan sama dengan jumlah kebutuhan setiap produk dikalikan banyak botolnya.",
    trick: "Kurangi kontribusi dua produk yang diketahui dari total air sebelum membagi jumlah botol kunir asem.",
    steps: [
      "Wedang jahe memakai $100(50)=5.000$ ml dan beras kencur $120(40)=4.800$ ml.",
      "Sisa untuk 80 botol kunir asem adalah $13.000-9.800=3.200$ ml.",
      "$k=3.200/80=40$ ml per botol.",
    ],
  },
  4: {
    concept: "Pendapatan hotel adalah jumlah kapasitas tiap tipe kamar dikalikan tarifnya.",
    trick: "Hitung pendapatan tiap hotel secara terpisah sebelum membandingkan.",
    steps: [
      "Hotel A: $9(150.000)+6(500.000)+3(1.000.000)=7.350.000$.",
      "Hotel B: Rp5.400.000; Hotel C: Rp7.550.000.",
      "Hotel C paling tinggi dan total pendapatan Rp20.300.000; pernyataan 3 dan 5 benar.",
    ],
  },
  5: {
    concept: "Titik potong sumbu-x adalah akar polinomial.",
    trick: "Uji akar bilangan bulat yang ditawarkan lalu faktorkan.",
    steps: [
      "Faktorkan $f(x)=(x+4)(x+2)(x-3)$.",
      "Akar yang tersedia pada pilihan adalah x=−2 dan x=3.",
      "Titik potongnya (−2,0) dan (3,0).",
    ],
  },
  6: {
    concept: "Sisa pembagian polinomial dapat dicari dengan mereduksi pangkat menggunakan polinom pembagi.",
    trick: "Dari $x^2+x+1=0$, gunakan $x^3=1$ dan $x^4=x$.",
    steps: [
      "Sisa f menjadi $(2-b)x+(a-b-6)$.",
      "Samakan dengan $5x-1$: $2-b=5$, sehingga b=−3.",
      "$a-b-6=-1$ memberi a=2; jadi a+b=−1.",
    ],
  },
  7: {
    concept: "Penambahan volume total untuk drum identik adalah kelipatan fungsi satu drum.",
    trick: "Kalikan semua suku dengan 10, termasuk koefisien desimal.",
    steps: [
      "$10V(T)=10(0{,}05T^3+0{,}4T^2+20T)$.",
      "Hasilnya $0{,}5T^3+4T^2+200T$ liter.",
    ],
  },
  8: {
    concept: "Nilai fungsi menunjukkan modal yang dapat dibentuk oleh jumlah unit saham tertentu.",
    trick: "Substitusikan setiap nilai x ke fungsi; jangan menilai berdasarkan tren.",
    steps: [
      "$f(30)=20.000$ juta, bukan 2.000 juta.",
      "$f(40)=2.000$ juta dan $f(60)=2.000$ juta.",
      "Jadi 30 unit tidak mungkin; 40 dan 60 unit mungkin.",
    ],
  },
  9: {
    concept: "Model eksponensial ditafsirkan dari nilai awal dan faktor pengali per periode.",
    trick: "Bandingkan pangkat t dengan panjang periode pertumbuhan.",
    steps: [
      "$K(0)=4$ ribu ekor.",
      "Untuk setiap kenaikan 4 tahun, populasi dikali $2$, bukan 4.",
      "Pada t=20, $K=4(2^5)=128$ ribu, jauh di bawah 1 juta; hasilnya salah, benar, salah.",
    ],
  },
  10: {
    concept: "Model pertumbuhan menghubungkan luas akhir dengan luas awal melalui faktor pengali.",
    trick: "Mundur tiga tahun dengan membagi hasil pengamatan oleh $7^3$.",
    steps: [
      "Luas awal Danau A–E adalah data setelah tiga tahun dibagi 343.",
      "Ambang 49 m² setara dengan luas tahun ketiga lebih dari $49(343)=16.807$ m².",
      "Danau C, D, dan E melampaui ambang itu.",
    ],
  },
  11: {
    concept: "Pada fungsi kosinus, garis tengah adalah rata-rata nilai maksimum dan minimum.",
    trick: "Sudut kosinus bernilai nol pada seperempat periode dan berulang setiap setengah periode.",
    steps: [
      "Garis tengah $(14{,}3+10{,}3)/2=12{,}3$ m.",
      "$\\cos(\\pi t/6)=0$ pertama kali pada t=3 dan berulang tiap 6 jam.",
      "Tiga waktu pertama adalah 3, 9, dan 15 jam.",
    ],
  },
  12: {
    concept: "Panjang vektor ditentukan dari komponen-komponennya dengan rumus Euclid.",
    trick: "Kuadratkan kedua sisi panjang vektor sebelum menyelesaikan persamaan m.",
    steps: [
      "Kuadratkan dan jumlahkan komponen pada bentuk matriks: $(2m)^2+m^2+(m+3)^2+m^2=9^2$.",
      "Sederhanakan menjadi $6m^2+6m+9=81$, atau $m^2+m-12=0$.",
      "$(m+4)(m-3)=0$, sehingga $m=-4$ atau $m=3$.",
    ],
  },
  13: {
    concept: "Vektor sisi pada trapesium dapat ditentukan dari arah sisi sejajar dan kesamaan panjang kaki.",
    trick: "Karena sisi alas horizontal, komponen vertikal kedua kaki harus sama.",
    steps: [
      "$\\overrightarrow{AD}=(1,4)$, sehingga panjangnya $\\sqrt{17}$.",
      "BC memiliki panjang sama dan komponen vertikal 4; untuk bentuk trapesium pada soal, komponennya $(-1,4)$.",
      "$a^2+2b=(-1)^2+2(4)=9$.",
    ],
  },
  14: {
    concept: "Gerak berkecepatan konstan membuat jarak sebanding dengan waktu tempuh.",
    trick: "Hitung kecepatan dari jarak total dan waktu total, lalu kalikan waktu tiap ruas.",
    steps: [
      "$AE=\\sqrt{(11-2)^2+(6-3)^2+(8-5)^2}=3\\sqrt{11}$ km.",
      "Waktu total 13 menit, jadi kecepatan $3\\sqrt{11}/13$ km per menit.",
      "Ruas BC, CD, dan DE masing-masing berdurasi 3, 2, dan 3 menit; jaraknya kurang dari 3,5 km.",
    ],
  },
  15: {
    concept: "Persamaan lingkaran berpusat (h,k) berjari-jari r adalah $(x-h)^2+(y-k)^2=r^2$.",
    trick: "Tentukan pusat dan jari-jari sebelum mengembangkan persamaan.",
    steps: [
      "Pusatnya (−3,4), jadi bentuk pusat-jari-jari adalah $(x+3)^2+(y-4)^2=4$.",
      "Kembangkan: $x^2+6x+y^2-8y+21=0$.",
    ],
  },
  16: {
    concept: "Jari-jari ke titik singgung tegak lurus garis singgung.",
    trick: "Titik antipoda pada satu diameter juga menjadi titik singgung dengan arah yang sama.",
    steps: [
      "Kemiringan CA dan garis f adalah 2; vektor AB=(1,2).",
      "Titik B=(3,−1) berada pada lingkaran; titik antipodanya terhadap pusat (2,−3) adalah (1,−5).",
      "Keduanya merupakan pilihan titik singgung yang dicari.",
    ],
  },
  17: {
    concept: "Luas bidang warna dibandingkan dengan luas cincin hitam.",
    trick: "Hitung dahulu luas hitam dari selisih luas dua lingkaran.",
    steps: [
      "Luas hitam $=\\pi(20^2-14^2)=204\\pi$ cm².",
      "Luas biru adalah luas persegi dikurangi lingkaran luar.",
      "Bandingkan jumlah luas tiap pasangan warna dengan luas hitam; pasangan yang memenuhi adalah pilihan 1, 2, dan 5.",
    ],
  },
  18: {
    concept: "Luas segmen lingkaran adalah luas juring dikurangi luas segitiga di dalamnya.",
    trick: "Cari jari-jari dari luas satu segmen, lalu jumlahkan semua bagian kerangka.",
    steps: [
      "$456=(3{,}14/4-1/2)r^2$, sehingga $r=40$ cm.",
      "Panjang lingkaran $=2\\pi r=251{,}2$ cm; diameter-diameternya 160 cm dan belah ketupatnya $160\\sqrt2$ cm.",
      "Total sekitar 638 cm. Logam 4 m dua buah menyisakan terlalu banyak, 5 m kurang, sedangkan 6,5 m menyisakan kurang dari 1 m.",
    ],
  },
  19: {
    concept: "Refleksi terhadap y=x menukar koordinat; translasi mengubah suku konstanta persamaan garis.",
    trick: "Substitusikan koordinat balik ke persamaan awal, lalu samakan koefisien tanpa mengubah perbandingannya.",
    steps: [
      "Untuk garis pertama, refleksi dan translasi menghasilkan persamaan yang sebanding dengan $x+2y-8=0$, sehingga a=2.",
      "Untuk garis kedua, persamaan bayangan sebanding dengan $2x-y-9=0$, sehingga b=−2.",
      "$2a-b=4-(-2)=6$.",
    ],
  },
  20: {
    concept: "Translasi memindahkan pusat lingkaran, sedangkan dilatasi dari O mengalikan pusat dan jari-jari dengan faktor yang sama.",
    trick: "Gunakan jari-jari untuk mencari faktor skala lebih dulu.",
    steps: [
      "Jari-jari akhir 4 dan awal 2, maka faktor skala 2.",
      "Pusat sebelum dilatasi harus (−2,2), sebab setelah dikali 2 menjadi (−4,4).",
      "Perpindahan pusat (−5,3) ke (−2,2) adalah T=(3,−1).",
    ],
  },
  21: {
    concept: "Rotasi titik dilakukan pada koordinat terhadap pusat rotasi.",
    trick: "Gunakan transformasi titik balik untuk memperoleh persamaan garis bayangan.",
    steps: [
      "Untuk titik bayangan (x,y), koordinat asalnya adalah $(y+2,2-x)$.",
      "Substitusi ke $3x+2y=6$ menghasilkan $2x-3y-4=0$.",
      "(2,0) dan (5,2) memenuhi persamaan.",
    ],
  },
  22: {
    concept: "Rasio luas dapat disederhanakan dengan menuliskan kedua luas menggunakan jari-jari yang sama.",
    trick: "Sederhanakan faktor $r^2$ sebelum mengambil limit terhadap sudut.",
    steps: [
      "Tinggi segitiga sama kaki adalah $r\\cot(\\theta/2)$ dan luasnya $r^2\\cot(\\theta/2)$.",
      "Luas setengah lingkaran adalah $\\pi r^2/2$, sehingga $X/Y=(2/\\pi)\\cot(\\theta/2)$.",
      "Jari-jari tidak memengaruhi rasio; saat θ=π, rasio 0. Hanya pernyataan terakhir yang benar.",
    ],
  },
  23: {
    concept: "Jika penyebut tidak nol pada titik limit, limit fungsi rasional dapat dihitung dengan substitusi langsung.",
    trick: "Periksa nilai penyebut agar substitusi langsung sah.",
    steps: [
      "Pembilang pada x=3: $27-27+6+1=7$.",
      "Penyebut: $5+9-81=-67$.",
      "Limitnya $7/(-67)=-7/67$.",
    ],
  },
  24: {
    concept: "Limit rasio polinomial dengan derajat sama adalah rasio koefisien suku pangkat tertinggi.",
    trick: "Abaikan suku berderajat lebih rendah saat p menuju tak hingga.",
    steps: [
      "$\\lim_{p\\to\\infty}\\frac{9p^2+2p+10}{3p^2+3p+2}=9/3$.",
      "Nilainya 3 juta rupiah, yaitu Rp3.000.000,00.",
    ],
  },
  25: {
    concept: "Limit trigonometri dapat diperiksa dengan perilaku pembilang dan penyebut di sekitar titik pendekatan.",
    trick: "Substitusi titik limit untuk memastikan apakah penyebut mendekati nol.",
    steps: [
      "Misalkan $h=x-3$, maka $6x-18=6h$.",
      "Untuk h kecil, $1-\\cos(6h)\\sim18h^2$ dan $\\sin(6h)\\sim6h$.",
      "$x-9/x\\sim2h$, jadi penyebut mendekati $12h^2$.",
      "Rasionya mendekati $18/12=3/2$.",
    ],
  },
};
