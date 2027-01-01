import TKAPemantapanLayout from "@/components/tka/TKAPemantapanLayout";
import type { MateriSection, LatihanSoal } from "@/components/tka/TKAPemantapanLayout";

const materiSections: MateriSection[] = [
  { heading: "A. Bentuk Aljabar", content: `Bentuk aljabar tersusun dari bilangan, variabel, dan operasi. Contoh: $3x^2 - 2x + 5$.\n\n$x$ disebut variabel. Bilangan yang mengalikan suku ber-variabel disebut koefisien, misalnya $3$ dan $-2$ pada contoh. Bilangan tanpa variabel disebut konstanta, misalnya $5$.\n\nSuku sejenis memiliki bagian variabel dan pangkat yang sama. Untuk bentuk aljabar satu variabel, derajatnya adalah pangkat terbesar dari variabel pada suku dengan koefisien tak nol.` },
  { heading: "B. Operasi", content: `1. Banyak suku\n   - Monomial: satu suku\n   - Binomial: dua suku\n   - Trinomial: tiga suku\n   - Polinomial: bentuk aljabar yang tersusun dari satu atau lebih suku\n\n2. Penjumlahan dan pengurangan\n   Jumlahkan atau kurangkan koefisien pada suku-suku sejenis.\n\n3. Perkalian\n   $a(b+c) = ab + ac$\n   $(a+b)(c+d) = ac + ad + bc + bd$\n   $(a+b)^2 = a^2 + 2ab + b^2$\n   $a^m \\times a^n = a^{m+n}$\n\n4. Pembagian\n   $\\frac{a^m}{a^n} = a^{m-n}$, dengan $a \\neq 0$.` },
  { heading: "C. Faktorisasi", content: `1. Faktor persekutuan\n   $ab \\pm ac = a(b \\pm c)$\n\n2. Selisih dua kuadrat\n   $a^2 - b^2 = (a+b)(a-b)$\n\n3. Bentuk kuadrat $ax^2 + bx + c$, dengan $a \\neq 0$\n   - Jika $a = 1$: $x^2 + bx + c = (x + p)(x + q)$ dengan $p + q = b$ dan $pq = c$\n   - Jika $a \\neq 1$: $ax^2 + bx + c = \\frac{(ax + p)(ax + q)}{a}$ dengan $p + q = b$ dan $pq = ac$` },
];

// ─── Contoh Soal — TES KEMAMPUAN AKADEMIK · MODUL PEMANTAPAN 2026–2027 ───
// Sumber: soal dan pembahasan yang diunggah pengguna.
const contohSoal: LatihanSoal[] = [
  {
    no: 1, type: "pg",
    soal: "Bentuk paling sederhana dari aljabar $8x + 5y - 3z - 2x - 8y + 7z$ adalah …",
    options: ["A. $6x - 3y + 4z$", "B. $6x + 3y + 4z$", "C. $10x - 3y + 4z$", "D. $6x - 3y - 4z$"],
    jawaban: "A",
    pembahasan: "Trik dan Tips:\nGunakan prinsip \"Suku Sejenis\": kerjakan variabel yang sama secara terpisah.\n\nStep by Step Penyelesaian:\nKelompokkan suku-suku sejenis:\n$$(8x - 2x) + (5y - 8y) + (-3z + 7z)$$\n\nVariabel $x$: $8 - 2 = 6 \\longrightarrow 6x$\nVariabel $y$: $5 - 8 = -3 \\longrightarrow -3y$\nVariabel $z$: $-3 + 7 = 4 \\longrightarrow 4z$\n\nHasil akhir: $$6x - 3y + 4z$$\n\nJawaban: A",
  },
  {
    no: 2, type: "pgk",
    soal: "Cermati beberapa bentuk pemfaktoran aljabar berikut!\nManakah dari pemfaktoran di bawah yang bernilai benar?",
    pernyataan: [
      "(i) $9x^2 - 16 = (3x - 4)(3x + 4)$",
      "(ii) $3x^2 + 5x - 2 = (3x - 1)(x - 2)$",
      "(iii) $x^2 + 2x - 15 = (x + 5)(x - 3)$",
      "(iv) $x^2 + 5x - 6 = (x - 6)(x + 1)$",
    ],
    jawaban: "Pernyataan (i) dan (iii) BENAR", jawabanPGK: [0, 2],
    pembahasan: "(i) BENAR karena $9x^2-16=(3x)^2-4^2=(3x-4)(3x+4)$.\n\n(ii) SALAH: $(3x-1)(x-2)=3x^2-7x+2$, tidak cocok.\n\n(iii) BENAR karena $+5\\times(-3)=-15$ dan $+5+(-3)=+2$.\n\n(iv) SALAH: $(x-6)(x+1)=x^2-5x-6$, bukan $x^2+5x-6$.\n\nJawaban: Pernyataan (i) dan (iii) BENAR",
  },
  {
    no: 3, type: "pgkbs",
    sourceLabel: "TKA Matematika 2026",
    soal: "Diketahui bentuk aljabar berikut: $2ab-b^2+3a^2b+ab^2-5$. Tentukan Benar atau Salah pada setiap pernyataan berikut!",
    pernyataan: ["Terdapat 2 variabel yaitu a dan b.", "Konstanta pada bentuk aljabar tersebut adalah 5.", "Bilangan 2, −1, 3, dan 1 merupakan koefisien."],
    jawabanBS: ["B", "S", "B"],
    pembahasan: "Variabelnya adalah a dan b. Konstanta adalah −5, sehingga pernyataan kedua salah. Koefisien suku-sukunya adalah 2, −1, 3, dan 1.",
  },
  {
    no: 4, type: "pg",
    soal: "Sebuah kebun berbentuk persegi panjang memiliki panjang $(3x+2)$ m dan lebar $(x-1)$ m, dengan $x>1$. Jika keliling kebun dinyatakan dengan $K=2(p+l)$, persamaan aljabar paling sederhana yang menyatakan keliling kebun adalah ...",
    options: ["A. $K=8x+2$", "B. $K=8x+1$", "C. $K=4x+2$", "D. $K=6x+2$"], jawaban: "A",
    pembahasan: "Substitusikan $p=3x+2$ dan $l=x-1$ ke rumus keliling:\n$K=2((3x+2)+(x-1))$\n$K=2(4x+1)$\n$K=8x+2$.\n\nJadi, persamaan aljabar paling sederhana untuk keliling kebun adalah $K=8x+2$ → Jawaban A.",
  },
  {
    no: 5, type: "pg",
    soal: "Bentuk sederhana dari pecahan aljabar $\\dfrac{3x^2 - 7x - 6}{9x^2 - 4}$, dengan $x\\neq\\pm\\dfrac{2}{3}$, adalah …",
    options: ["A. $\\dfrac{x - 3}{3x - 2}$", "B. $\\dfrac{x - 3}{3x + 2}$", "C. $\\dfrac{x + 3}{3x - 2}$", "D. $\\dfrac{x + 3}{3x + 2}$"], jawaban: "A",
    pembahasan: "Pembilang: $3x^2-7x-6=(3x+2)(x-3)$. Penyebut: $9x^2-4=(3x-2)(3x+2)$.\n\nSetelah mencoret faktor yang sama, diperoleh $$\\frac{(3x+2)(x-3)}{(3x-2)(3x+2)}=\\frac{x-3}{3x-2}$$. Syarat $x\\neq\\pm\\frac{2}{3}$ tetap berlaku karena bentuk awal tidak terdefinisi pada nilai tersebut.\n\nJawaban: A",
  },
];

const urutanContohSoal = [1, 3, 4, 2, 5];
const contohSoalByNomor = new Map(contohSoal.map((soal) => [soal.no, soal]));
const nomorContohSoalTerurut = new Set(urutanContohSoal);
if (
  contohSoalByNomor.size !== contohSoal.length
  || urutanContohSoal.length !== contohSoal.length
  || nomorContohSoalTerurut.size !== urutanContohSoal.length
  || contohSoal.some((soal) => !nomorContohSoalTerurut.has(soal.no))
) {
  throw new Error("Urutan contoh soal aljabar harus mencakup setiap soal tepat satu kali.");
}
const contohSoalTerurut = urutanContohSoal.map((nomorAsal, index) => {
  const soal = contohSoalByNomor.get(nomorAsal);
  if (!soal) throw new Error(`Contoh soal nomor ${nomorAsal} tidak ditemukan.`);
  return { ...soal, no: index + 1 };
});

// ─── Latihan Soal — 20 soal: pilihan ganda, PG kompleks, dan benar-salah ───
const latihanDasar: LatihanSoal[] = [
  {
    no: 3, type: "pgkbs",
    soal: "Sederhanakan bentuk aljabar $4x + 12y - 10z - 8x + 5y - 7z$. Tentukan Benar atau Salah!",
    pernyataan: [
      "Koefisien $x$ pada hasil sederhana adalah $-4$.",
      "Koefisien $y$ pada hasil sederhana adalah $17$.",
      "Hasil sederhananya adalah $-4x + 17y - 17z$.",
    ],
    jawabanBS: ["B", "B", "B"],
    pembahasan: "Gabungkan suku sejenis: $4x-8x=-4x$, $12y+5y=17y$, dan $-10z-7z=-17z$. Jadi hasilnya $-4x+17y-17z$.",
  },
  {
    no: 4, type: "pg",
    soal: "Bentuk sederhana dari $5ab + 4bc - 3ac - 2ac - 8bc - ab$ adalah ...",
    options: ["A. $4ab - 4bc - 5ac$", "B. $4ab + 2bc - 11ac$", "C. $6ab - 2bc + 5ac$", "D. $6ab + 4bc + 5ac$"], jawaban: "A",
    pembahasan: "$5ab-ab=4ab$, $4bc-8bc=-4bc$, dan $-3ac-2ac=-5ac$. Hasilnya $4ab-4bc-5ac$ → Jawaban A",
  },
  {
    no: 5, type: "pgk",
    soal: "Diberikan bentuk $P=-3p(p^3-2p^2)+2(p^2-3p+6)$. Pernyataan yang benar adalah ...",
    pernyataan: [
      "$-3p(p^3-2p^2)=-3p^4+6p^3$.",
      "$2(p^2-3p+6)=2p^2-6p+12$.",
      "Bentuk sederhana $P=-3p^4+6p^3+2p^2-6p+12$.",
      "Derajat tertinggi dari $P$ adalah $3$.",
    ],
    options: ["A. (1) dan (2) saja", "B. (1), (2), dan (3)", "C. (2) dan (4) saja", "D. Semua pernyataan benar"],
    jawaban: "B", jawabanPGK: [0, 1, 2],
    pembahasan: "(1), (2), dan (3) benar berdasarkan distributif. (4) salah karena suku tertinggi adalah $-3p^4$, sehingga derajatnya $4$. → Jawaban B",
  },
  {
    no: 7, type: "pg",
    soal: "Hasil dari $(-8m^2n^3) \\cdot (2k^3n^2)$ adalah ...",
    options: ["A. $-16k^3m^2n^{12}$", "B. $-16k^3m^3n^2$", "C. $16k^3m^2n^{12}$", "D. $-16k^3m^2n^5$"], jawaban: "D",
    pembahasan: "Kalikan koefisien dan jumlahkan pangkat $n$: $(-8)(2)k^3m^2n^{3+2}=-16k^3m^2n^5$ → Jawaban D",
  },
  {
    no: 10, type: "pg",
    soal: "Hasil dari $(-3x-4y)^2$ adalah ...",
    options: ["A. $-9x^2-24xy-16y^2$", "B. $9x^2-24xy-16y^2$", "C. $-9x^2+24xy-16y^2$", "D. $9x^2+24xy+16y^2$"], jawaban: "D",
    pembahasan: "$(u+v)^2=u^2+2uv+v^2$. Jadi $(-3x-4y)^2=9x^2+24xy+16y^2$ → Jawaban D",
  },
  {
    no: 11, type: "pgk",
    soal: "Perhatikan penyederhanaan $(2x+3)^2-(x-2)^2$. Pernyataan yang benar adalah ...",
    pernyataan: [
      "$(2x+3)^2=4x^2+12x+9$.",
      "$(x-2)^2=x^2-4x+4$.",
      "Hasil pengurangannya adalah $3x^2+16x+5$.",
      "Koefisien $x$ pada hasil akhir adalah $8$.",
    ],
    options: ["A. (1) dan (2) saja", "B. (1), (2), dan (3)", "C. (2) dan (4) saja", "D. Semua pernyataan benar"],
    jawaban: "B", jawabanPGK: [0, 1, 2],
    pembahasan: "(1) dan (2) adalah pengembangan yang benar. Selisihnya $3x^2+16x+5$, sehingga (3) benar dan (4) salah → Jawaban B",
  },
  {
    no: 12, type: "pgkbs",
    soal: "Perhatikan pemfaktoran $6x^2+3x-18$ dan $4x^2-9$. Tentukan Benar atau Salah!",
    pernyataan: [
      "$6x^2+3x-18=3(2x-3)(x+2)$.",
      "$4x^2-9=(2x-3)(2x+3)$.",
      "Faktor persekutuan kedua bentuk tersebut adalah $2x-3$.",
    ],
    jawabanBS: ["B", "B", "B"],
    pembahasan: "$6x^2+3x-18=3(2x^2+x-6)=3(2x-3)(x+2)$ dan $4x^2-9=(2x-3)(2x+3)$. Faktor persekutuannya $2x-3$.",
  },
  {
    no: 14, type: "pgk",
    soal: "Perhatikan pemfaktoran berikut. Pernyataan yang benar adalah ...",
    pernyataan: [
      "$4x^2-9=(2x-3)(2x+3)$.",
      "$2x^2+x-3=(2x-3)(x+1)$.",
      "$x^2+x-6=(x+3)(x-2)$.",
      "$x^2+4x-5=(x-5)(x+1)$.",
    ],
    options: ["A. (1) dan (2) saja", "B. (2) dan (3) saja", "C. (1) dan (3) saja", "D. (2) dan (4) saja"],
    jawaban: "C", jawabanPGK: [0, 2],
    pembahasan: "(1) benar dan (3) benar. (2) menghasilkan $2x^2-x-3$, sedangkan (4) menghasilkan $x^2-4x-5$. Jadi jawaban C.",
  },
  {
    no: 16, type: "pg",
    soal: "Bentuk paling sederhana dari $\\frac{2x^2+5x-12}{4x^2-9}$, dengan $x\\neq\\pm\\frac{3}{2}$, adalah ...",
    options: ["A. $\\frac{x+4}{2x-3}$", "B. $\\frac{x+4}{2x+3}$", "C. $\\frac{x-4}{2x-3}$", "D. $\\frac{x-4}{2x+3}$"], jawaban: "B",
    pembahasan: "$2x^2+5x-12=(2x-3)(x+4)$ dan $4x^2-9=(2x-3)(2x+3)$. Setelah mencoret faktor yang sama, diperoleh $\\frac{x+4}{2x+3}$. Syarat $x\\neq\\pm\\frac{3}{2}$ tetap berlaku karena bentuk awal tidak terdefinisi pada nilai tersebut → Jawaban B",
  },
  {
    no: 20, type: "pgk",
    soal: "Kebun Pak Ogah berbentuk persegi panjang. Panjang diagonalnya dinyatakan dengan $(5x-15)$ meter dan $(3x+5)$ meter. Pernyataan yang benar adalah ...",
    pernyataan: [
      "Karena keduanya menyatakan diagonal yang sama, $5x-15=3x+5$.",
      "Nilai $x$ adalah $10$.",
      "Panjang diagonal kebun adalah $35$ meter.",
      "Panjang diagonal kebun adalah $50$ meter.",
    ],
    options: ["A. (1) dan (2) saja", "B. (1), (2), dan (3)", "C. (2) dan (4) saja", "D. Semua pernyataan benar"],
    jawaban: "B", jawabanPGK: [0, 1, 2],
    pembahasan: "$5x-15=3x+5$ memberi $2x=20$, sehingga $x=10$. Diagonal $=5(10)-15=35$ meter. Jadi (1), (2), dan (3) benar → Jawaban B",
  },
  {
    no: 22, type: "pg",
    soal: "Diberikan dua bentuk aljabar $P = -5m + 8$ dan $Q = 4m - 3$. Hasil dari pengurangan $P$ dari $Q$ ($Q - P$) adalah ....",
    options: ["A. $9m - 11$", "B. $9m + 5$", "C. $-9m + 11$", "D. $-m + 5$"],
    jawaban: "A",
    pembahasan: "$$Q - P = (4m - 3) - (-5m + 8) = 4m - 3 + 5m - 8 = 9m - 11$$\n\nJawaban: A",
  },
  {
    no: 23, type: "pg",
    soal: "Bentuk paling sederhana dari $(3x - 2)(x + 4) - 3x^2 + 10$ adalah ....",
    options: ["A. $10x + 2$", "B. $10x - 2$", "C. $6x^2 + 10x - 2$", "D. $10x + 18$"],
    jawaban: "A",
    pembahasan: "Jabarkan dahulu:\n$$(3x - 2)(x + 4) = 3x^2 + 12x - 2x - 8 = 3x^2 + 10x - 8$$\n\nSubstitusikan:\n$$3x^2 + 10x - 8 - 3x^2 + 10 = 10x + 2$$\n\nJawaban: A",
  },
  {
    no: 26, type: "pg",
    soal: "Suatu segitiga $PQR$ memiliki panjang sisi-sisi sebagai berikut: $PQ = 5x - 3$, $QR = 4x + 6$, dan $PR = 7x - 1$. Rumus keliling segitiga $PQR$ dalam bentuk aljabar adalah ....",
    options: ["A. $16x + 2$", "B. $16x + 10$", "C. $12x + 2$", "D. $16x - 2$"],
    jawaban: "A",
    pembahasan: "Keliling = jumlah ketiga sisi:\n$$(5x - 3) + (4x + 6) + (7x - 1) = 16x + 2$$\n\nJawaban: A",
  },
  {
    no: 27, type: "pgk",
    soal: "Cermati beberapa bentuk pemfaktoran aljabar berikut! Manakah dari pemfaktoran di atas yang bernilai benar?",
    pernyataan: [
      "$16x^2 - 25 = (4x - 5)(4x + 5)$",
      "$3x^2 + 5x - 2 = (x + 2)(3x - 1)$",
      "$x^2 - 8x + 12 = (x - 6)(x - 2)$",
      "$4x^2 + x - 3 = (2x - 1)(2x + 3)$",
    ],
    jawabanPGK: [0, 1, 2],
    pembahasan: "(1) BENAR: $(4x-5)(4x+5) = 16x^2 - 25$.\n\n(2) BENAR: $(x+2)(3x-1) = 3x^2 - x + 6x - 2 = 3x^2 + 5x - 2$.\n\n(3) BENAR: $(x-6)(x-2) = x^2 - 8x + 12$.\n\n(4) SALAH: $(2x-1)(2x+3) = 4x^2 + 4x - 3$, bukan $4x^2 + x - 3$.",
  },
  {
    no: 28, type: "pgkbs",
    soal: "Taman Pak Budi berbentuk trapesium sama kaki. Sisi-sisi sejajarnya berturut-turut sepanjang $(6x - 4)$ m dan $(4x + 8)$ m, sedangkan sisi miringnya masing-masing $(5x + 2)$ m. Di sekeliling taman akan ditanami pohon pucuk merah dengan jarak antarpohon $(2x - 2)$ m. Harga per pohon adalah Rp200.000.\n\nBerdasarkan data di atas, tentukan kebenaran pernyataan berikut!",
    pernyataan: [
      "Keliling taman Pak Budi adalah $(20x + 8)$ m.",
      "Jika nilai $x = 3$, maka banyak pohon yang dibutuhkan adalah $17$ buah.",
      "Total biaya pembelian seluruh pohon untuk $x = 3$ adalah Rp3.400.000.",
    ],
    jawabanBS: ["B", "B", "B"],
    pembahasan: "Keliling $= (6x-4) + (4x+8) + 2(5x+2) = 20x + 8$ (BENAR).\n\nUntuk $x=3$: keliling $= 20(3)+8 = 68$ m dan jarak antarpohon $= 2(3)-2 = 4$ m. Banyak pohon $= 68 \\div 4 = 17$ buah (BENAR).\n\nTotal biaya $=17\\times Rp200.000=Rp3.400.000$ (BENAR).",
  },
  {
    no: 29, type: "pg",
    soal: "Bentuk sederhana dari pecahan aljabar $\\frac{9x^2 - 4}{6x^2 + x - 2}$, dengan $x\\neq-\\frac{2}{3}$ dan $x\\neq\\frac{1}{2}$, adalah ....",
    options: ["A. $\\frac{3x - 2}{2x - 1}$", "B. $\\frac{3x + 2}{2x + 1}$", "C. $\\frac{3x - 2}{2x + 1}$", "D. $\\frac{3x + 2}{2x - 1}$"],
    jawaban: "A",
    pembahasan: "Faktorkan pembilang: $9x^2 - 4 = (3x-2)(3x+2)$.\n\nFaktorkan penyebut: $6x^2 + x - 2 = (3x+2)(2x-1)$.\n\nSetelah mencoret faktor yang sama, diperoleh:\n$$\\frac{(3x-2)(3x+2)}{(3x+2)(2x-1)} = \\frac{3x-2}{2x-1}$$\n\nSyarat $x\\neq-\\frac{2}{3}$ dan $x\\neq\\frac{1}{2}$ tetap berlaku karena bentuk awal tidak terdefinisi pada nilai tersebut → Jawaban A",
  },
  {
    no: 30, type: "pg",
    soal: "Salah satu faktor dari bentuk kuadrat $4x^2 - 40x + 84$ adalah ....",
    options: ["A. $(x - 7)$", "B. $(x + 3)$", "C. $(2x - 3)$", "D. $(4x + 12)$"],
    jawaban: "A",
    pembahasan: "Keluarkan faktor persekutuan $4$: $4x^2-40x+84 = 4(x^2-10x+21)$.\n\nFaktorkan $x^2-10x+21$: cari dua bilangan berjumlah $-10$ dan berkali $21$, yaitu $-7$ dan $-3$:\n$$4(x-7)(x-3)$$\n\nSalah satu faktornya adalah $(x-7)$ → Jawaban A",
  },
  {
    no: 32, type: "pg",
    soal: "Hasil dari penjabaran dan penyederhanaan $3(x - 4)^2 - 4(x + 1)$ adalah ....",
    options: ["A. $3x^2 - 28x + 44$", "B. $3x^2 - 24x + 44$", "C. $3x^2 - 28x + 48$", "D. $3x^2 - 20x + 44$"],
    jawaban: "A",
    pembahasan: "Jabarkan $(x-4)^2 = x^2-8x+16$, kalikan $3$: $3x^2-24x+48$.\n\nJabarkan $-4(x+1) = -4x-4$.\n\nGabungkan:\n$$3x^2-24x+48-4x-4 = 3x^2-28x+44$$\n\nJawaban: A",
  },
  {
    no: 35, type: "pgkbs",
    soal: "Tiga generasi dalam satu keluarga terdiri dari Cucu, Ibu, dan Nenek. Tiga tahun yang lalu, usia Nenek tepat tiga kali usia Ibu, dan usia Ibu pada saat itu kurang lima tahun dari empat kali usia Cucu pada saat itu. Jika tahun ini usia Cucu adalah $y$ tahun, tentukan apakah pernyataan berikut Benar (B) atau Salah (S):",
    pernyataan: [
      "Usia Ibu tahun ini dapat dinyatakan sebagai $(4y - 14)$ tahun.",
      "Usia Nenek dua tahun yang akan datang adalah $(12y - 46)$ tahun.",
      "Jumlah total usia mereka bertiga tahun ini adalah $(17y - 50)$ tahun.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Tiga tahun lalu, usia Cucu $=y-3$.\n\nUsia Ibu tiga tahun lalu $=4(y-3)-5=4y-17$, sehingga usia Ibu tahun ini $=4y-17+3=4y-14$ (BENAR).\n\nUsia Nenek tiga tahun lalu $=3(4y-17)=12y-51$, sehingga usia Nenek tahun ini $=12y-51+3=12y-48$, dan dua tahun akan datang $=12y-48+2=12y-46$ (BENAR).\n\nTotal usia ketiganya tahun ini $=y+(4y-14)+(12y-48)=17y-62$, BUKAN $17y-50$ (SALAH).",
  },
];

const soalBentukAljabarTka: LatihanSoal = {
  no: 36,
  type: "pgkbs",
  sourceLabel: "TKA Matematika 2026",
  soal: "Diketahui bentuk aljabar berikut ini.\n\n$2ab-b^2+3a^2b+ab^2-5$\n\nTentukan Benar atau Salah pada setiap pernyataan berikut terkait bentuk aljabar tersebut!",
  pernyataan: [
    "Terdapat 2 variabel yaitu $a$ dan $b$.",
    "Konstanta pada bentuk aljabar tersebut adalah $5$.",
    "Bilangan $2$, $-1$, $3$, dan $1$ merupakan koefisien.",
  ],
  jawabanBS: ["B", "S", "B"],
  pembahasan: "Variabel pada bentuk aljabar tersebut adalah $a$ dan $b$, sehingga pernyataan (1) benar. Konstanta adalah $-5$, bukan $5$, sehingga pernyataan (2) salah. Koefisien suku-suku yang memuat variabel adalah $2$, $-1$, $3$, dan $1$, sehingga pernyataan (3) benar.",
};
const semuaLatihanAljabar = [...latihanDasar, soalBentukAljabarTka];
const latihanAljabarByNomor = new Map(semuaLatihanAljabar.map((soal) => [soal.no, soal]));
const urutanLatihanAljabar = [3, 4, 36, 5, 7, 10, 11, 12, 14, 16, 20, 22, 23, 26, 27, 28, 29, 30, 32, 35];
const nomorLatihanAljabarTerurut = new Set(urutanLatihanAljabar);
if (
  latihanAljabarByNomor.size !== semuaLatihanAljabar.length
  || urutanLatihanAljabar.length !== semuaLatihanAljabar.length
  || nomorLatihanAljabarTerurut.size !== urutanLatihanAljabar.length
  || semuaLatihanAljabar.some((soal) => !nomorLatihanAljabarTerurut.has(soal.no))
) {
  throw new Error("Urutan latihan bentuk aljabar harus mencakup setiap soal tepat satu kali.");
}
const latihanDasarAljabarTerurut = urutanLatihanAljabar.map((nomorAsal, index) => {
  const soal = latihanAljabarByNomor.get(nomorAsal);
  if (!soal) throw new Error(`Latihan bentuk aljabar nomor ${nomorAsal} tidak ditemukan.`);
  return { ...soal, no: index + 1 };
});

const AljabarPage = () => (
  <TKAPemantapanLayout
    title="BENTUK ALJABAR"
    backPath="/smp/tka/modul-pemantapan"
    materiSections={materiSections}
    contohSoal={contohSoalTerurut}
    latihanDasar={latihanDasarAljabarTerurut}
  />
);

export default AljabarPage;
