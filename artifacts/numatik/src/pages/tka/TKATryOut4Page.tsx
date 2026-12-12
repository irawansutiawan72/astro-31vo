import ExamBrowserTryOutBasePage, {
  type TryOutContext,
  type TryOutQuestion,
} from "../exam-browser/ExamBrowserTryOutBasePage";
import { tryOut4Explanations } from "@/data/tka/tryOut4Explanations";

const CONTEXTS: TryOutContext[] = [
  {
    title: "Frekuensi hasil pelemparan dua koin",
    range: "20–20",
    body: (
      <table className="w-full border-collapse text-left text-xs text-white/75">
        <thead>
          <tr className="border-b border-white/15 text-cyan-100">
            <th className="py-1.5 pr-4">Kejadian</th>
            <th className="py-1.5">Frekuensi</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className="py-1 pr-4">(A, A)</td><td>18</td></tr>
          <tr><td className="py-1 pr-4">(A, G)</td><td>22</td></tr>
          <tr><td className="py-1 pr-4">(G, A)</td><td>20</td></tr>
          <tr><td className="py-1 pr-4">(G, G)</td><td>15</td></tr>
        </tbody>
      </table>
    ),
  },
];

const QUESTIONS: TryOutQuestion[] = [
  {
    number: 1,
    prompt: "Hasil dari 36 − 7 × 6 − 45 : (−5) adalah …",
    options: ["A. −3", "B. 3", "C. 15", "D. 21"],
    correct: 1,
  },
  {
    number: 2,
    prompt: "Operasi “#” berarti kalikan bilangan pertama dengan empat kali bilangan kedua, lalu kurangi hasilnya dengan tiga kali bilangan kedua. Hasil dari −3 # (2 # 3) adalah …",
    options: ["A. −135", "B. −180", "C. −225", "D. −240"],
    correct: 2,
  },
  {
    number: 3,
    prompt: "Jika a = −4, b = 2, dan c = −3, tentukan benar atau salah untuk setiap pernyataan berikut.",
    kind: "true-false",
    statements: [
      "Nilai abc + 3bc : c adalah 30.",
      "Nilai a(b − c) + bc adalah −14.",
      "Selisih 2abc dengan (a − bc) adalah 46.",
    ],
    correct: 23,
  },
  {
    number: 4,
    prompt: "Pak Darto memiliki lahan 600 m² yang terdiri atas 2 petak sama luas. Setiap 20 m² memerlukan 450 gram pupuk. Ia memiliki 5 kantong pupuk, masing-masing berisi 2 3/5 kg. Pilih semua jawaban yang benar.",
    kind: "multiple",
    statements: [
      "Kebutuhan pupuk seluruh lahan 13,5 kg.",
      "Persediaan pupuk 13 kg.",
      "Persediaan pupuk cukup untuk seluruh lahan.",
      "Lahan baru 150 m² memerlukan minimal 2 kantong pupuk tersendiri.",
    ],
    correct: 11,
  },
  {
    number: 5,
    prompt: "Bak mandi berbentuk balok berukuran 90 cm × 50 cm × 80 cm terisi penuh. Lala mandi memakai 32 gayung, tiap gayung berisi 5/4 liter. Tentukan benar atau salah untuk setiap pernyataan berikut.",
    kind: "true-false",
    statements: [
      "Air yang dipakai Lala 40 liter.",
      "Sisa air dalam bak 320 liter.",
      "Perbandingan air terpakai dan sisa air 1 : 9.",
    ],
    correct: 17,
  },
  {
    number: 6,
    prompt: "Menara setinggi 36 m memiliki bayangan 12 m. Pada saat yang sama, bayangan sebuah pohon 5 m. Tinggi pohon adalah …",
    options: ["A. 12 m", "B. 15 m", "C. 17 m", "D. 29 m"],
    correct: 1,
  },
  {
    number: 7,
    prompt: "Peta berskala 1 : 1.500.000 memuat jarak P–Q = 6 cm, Q–R = 8 cm, P–S = 5 cm, dan S–R = 6 cm. Eko berkendara dari P ke R melalui Q, sedangkan Fani melalui S. Pilih semua jawaban yang benar.",
    kind: "multiple",
    statements: [
      "Jarak tempuh Eko 210 km.",
      "Jarak tempuh Fani 165 km.",
      "Selisih jarak tempuh mereka 55 km.",
      "Dengan kecepatan sama, perbandingan waktu Eko dan Fani 14 : 11.",
    ],
    correct: 11,
  },
  {
    number: 8,
    prompt: "Foto berukuran panjang 15 cm dan lebar 10 cm diperbesar sehingga panjangnya bertambah 6 cm. Foto sebelum dan sesudah diperbesar sebangun. Tentukan benar atau salah untuk setiap pernyataan berikut.",
    kind: "true-false",
    statements: [
      "Lebar foto baru 14 cm.",
      "Perbandingan luas foto baru dan lama 49 : 25.",
      "Jika foto baru diberi bingkai selebar 2 cm di setiap sisi, luas bingkainya 172 cm².",
    ],
    correct: 17,
  },
  {
    number: 9,
    prompt: "Untuk membuat 4 loyang kue diperlukan 600 gram tepung. Tepung yang diperlukan untuk 10 loyang adalah …",
    options: ["A. 1.200 gram", "B. 1.500 gram", "C. 1.800 gram", "D. 2.400 gram"],
    correct: 1,
  },
  {
    number: 10,
    prompt: "Bu Yuni memelihara 80 bebek yang memerlukan 16 kg pakan per hari. Pilih semua jawaban yang benar.",
    kind: "multiple",
    statements: [
      "Kebutuhan tiap bebek 1/5 kg per hari.",
      "Jika bertambah 25 ekor, pakan per hari 21 kg.",
      "Untuk 150 bebek diperlukan 30 kg per hari.",
      "Jika seperempat dari 80 bebek mati, pakan tak terpakai per hari 5 kg.",
    ],
    correct: 7,
  },
  {
    number: 11,
    prompt: "Perbandingan umur Sari dan Tono 2 : 3, sedangkan umur Tono dan Umar 4 : 5. Tentukan benar atau salah untuk setiap pernyataan berikut.",
    kind: "true-false",
    statements: [
      "Perbandingan umur Sari, Tono, dan Umar 8 : 12 : 15.",
      "Jika umur Tono 24 tahun, umur Sari 16 tahun.",
      "Jika umur Tono 12 tahun, umur Umar 3 tahun lagi 20 tahun.",
    ],
    correct: 17,
  },
  {
    number: 12,
    prompt: "Suatu pekerjaan diselesaikan 36 orang dalam 10 bulan. Agar selesai dalam 8 bulan, tambahan pekerja yang diperlukan adalah …",
    options: ["A. 9 orang", "B. 12 orang", "C. 45 orang", "D. 54 orang"],
    correct: 0,
  },
  {
    number: 13,
    prompt: "Pembangunan gudang direncanakan selesai dalam 24 hari oleh 12 pekerja. Setelah 6 hari, pekerjaan terhenti 6 hari. Agar selesai tepat waktu, tambahan pekerja yang diperlukan adalah …",
    options: ["A. 4 pekerja", "B. 6 pekerja", "C. 8 pekerja", "D. 18 pekerja"],
    correct: 1,
  },
  {
    number: 14,
    prompt: "Perhatikan segitiga sama sisi berikut. Tentukan benar atau salah untuk setiap pernyataan berikut.",
    kind: "true-false",
    image: "/tka-try-out-paket-4/q14.png",
    statements: [
      "Nilai x adalah 4.",
      "Nilai y adalah 2.",
      "Keliling segitiga 27 cm.",
    ],
    correct: 23,
  },
  {
    number: 15,
    prompt: "Bentuk sederhana dari [5p(q + r) + 2p(q + r) − 3p(q + r)] : (pq + pr) adalah …",
    options: ["A. 1", "B. 4", "C. p", "D. q"],
    correct: 1,
  },
  {
    number: 16,
    prompt: "Bentuk paling sederhana dari 1/3 (x + y) − 1/4 (x − 2y) adalah …",
    options: [
      "A. x/12 − y/6",
      "B. x/12 + 5y/6",
      "C. 7x/12 + 5y/6",
      "D. 7x/12 − y/6",
    ],
    correct: 1,
  },
  {
    number: 17,
    prompt: "Panjang sisi yang sama pada segitiga sama kaki adalah tiga kali sisi lainnya. Kelilingnya tidak kurang dari 105 cm. Jika sisi terpendek x cm, batasan x adalah …",
    options: ["A. x ≥ 15", "B. x ≥ 21", "C. x ≥ 35", "D. x ≤ 15"],
    correct: 0,
  },
  {
    number: 18,
    prompt: "Pada trapesium siku-siku PQRS, PQ + RS = 42 cm, PQ : RS = 4 : 3, dan QR = 10 cm. Pilih semua jawaban yang benar.",
    kind: "multiple",
    image: "/tka-try-out-paket-4/q18.png",
    statements: [
      "PQ = 24 cm dan RS = 18 cm.",
      "Tinggi trapesium 8 cm.",
      "Keliling trapesium 60 cm.",
      "Luas trapesium 210 cm².",
    ],
    correct: 7,
  },
  {
    number: 19,
    prompt: "Bangun berikut gabungan tabung dan kerucut yang berdiameter sama. Pilih semua jawaban yang benar.",
    kind: "multiple",
    image: "/tka-try-out-paket-4/q19.png",
    statements: [
      "Garis pelukis kerucut 25 cm.",
      "Luas selimut kerucut 175π cm².",
      "Luas selimut tabung 280π cm².",
      "Luas permukaan bangun 553π cm².",
    ],
    correct: 7,
  },
  {
    number: 20,
    prompt: "Gilang melempar dua koin bersamaan berulang kali (A = angka, G = gambar). Peluang empiris muncul paling sedikit satu angka adalah …",
    options: ["A. 8/25", "B. 1/2", "C. 3/4", "D. 4/5"],
    correct: 3,
  },
  {
    number: 21,
    prompt: "Bilangan ganjil disusun menurut baris dan kolom seperti pada gambar. Pilih semua jawaban yang benar.",
    kind: "multiple",
    image: "/tka-try-out-paket-4/q21.png",
    statements: [
      "Bilangan pada kolom pertama baris ke-10 adalah 91.",
      "Bilangan terakhir baris ke-10 adalah 109.",
      "Bilangan baris ke-10 kolom ke-4 adalah 97.",
      "Bilangan terakhir baris ke-9 adalah 87.",
    ],
    correct: 7,
  },
  {
    number: 22,
    prompt: "Grafik berikut menunjukkan volume air dalam bak yang diisi melalui keran. Pilih semua jawaban yang benar.",
    kind: "multiple",
    image: "/tka-try-out-paket-4/q22.png",
    statements: [
      "Debit keran 15 liter/menit.",
      "Rumus volume V(t) = 30 + 15t.",
      "Volume air setelah 10 menit 200 liter.",
      "Bak penuh setelah 28 menit.",
    ],
    correct: 11,
  },
  {
    number: 23,
    prompt: "Pada gambar, garis a sejajar garis b, dan garis c tegak lurus garis b. Pilih semua jawaban yang benar.",
    kind: "multiple",
    image: "/tka-try-out-paket-4/q23.png",
    statements: [
      "Gradien garis b adalah −3/4.",
      "Gradien garis c adalah 3/4.",
      "Persamaan garis b adalah 3x + 4y = −12.",
      "Persamaan garis c adalah 4x − 3y = 12.",
    ],
    correct: 13,
  },
  {
    number: 24,
    prompt: "Sistem persamaan 3x − ay = 4 dan bx + 10y + 20 = 0 mempunyai tak hingga banyak penyelesaian. Tentukan benar atau salah untuk setiap pernyataan berikut.",
    kind: "true-false",
    statements: [
      "a merupakan bilangan prima.",
      "b merupakan bilangan genap.",
      "10a − b = 35.",
    ],
    correct: 23,
  },
  {
    number: 25,
    prompt: "Garis k sejajar l dan garis m sejajar n. Busur derajat menunjukkan sudut antara garis l dan m sebesar 55°. Pilih semua jawaban yang benar.",
    kind: "multiple",
    image: "/tka-try-out-paket-4/q25.png",
    statements: [
      "a + b = 180.",
      "c − d = 70.",
      "b + d = 110.",
      "c − a = 70.",
    ],
    correct: 7,
  },
  {
    number: 26,
    prompt: "Segitiga ABC dan PQR kongruen. Pilih semua jawaban yang benar.",
    kind: "multiple",
    image: "/tka-try-out-paket-4/q26.png",
    statements: [
      "AC + QR = 13 cm dan BC + PQ = 11 cm.",
      "AC + PQ = 14 cm dan BC + QR = 10 cm.",
      "AB + QR = 11 cm dan AB + PQ = 12 cm.",
      "AC − QR = 3 cm dan AC − PQ = 1 cm.",
    ],
    correct: 7,
  },
  {
    number: 27,
    prompt: "Perhatikan diagram hasil ulangan berikut. Tentukan benar atau salah untuk setiap pernyataan berikut.",
    kind: "true-false",
    image: "/tka-try-out-paket-4/q27.png",
    statements: [
      "Modus lebih besar daripada median.",
      "Rata-rata data tersebut 78.",
      "Jangkauan interkuartil data tersebut 10.",
    ],
    correct: 17,
  },
  {
    number: 28,
    prompt: "Bayangan titik A(p, q) oleh rotasi 90° berlawanan arah jarum jam terhadap titik asal adalah A′(−7, 2). Tentukan benar atau salah untuk setiap pernyataan berikut.",
    kind: "true-false",
    statements: [
      "p adalah bilangan prima.",
      "q adalah bilangan negatif.",
      "4p − q = 1.",
    ],
    correct: 23,
  },
  {
    number: 29,
    prompt: "Pada 15 Juni 2027, agen air minum mengirim galon bersamaan ke Warung A, B, dan C. Selanjutnya A dikirimi setiap 3 hari, B setiap 5 hari, dan C setiap 8 hari. Tentukan benar atau salah untuk setiap pernyataan berikut.",
    kind: "true-false",
    statements: [
      "Pengiriman bersamaan ke semua warung terjadi setiap 120 hari.",
      "Pengiriman bersamaan berikutnya pada 15 Oktober 2027.",
      "Pada 15 Juli 2027 ada pengiriman ke Warung A dan B saja.",
    ],
    correct: 23,
  },
  {
    number: 30,
    prompt: "Paman akan membuat kandang merpati berlantai persegi panjang. Panjangnya (p) 8 meter lebih dari lebarnya (l), dan kelilingnya kurang dari 40 meter. Tentukan benar atau salah untuk setiap pernyataan berikut.",
    kind: "true-false",
    image: "/tka-try-out-paket-4/q30.png",
    statements: [
      "p = l + 8.",
      "p + l < 40.",
      "l < 6.",
    ],
    correct: 26,
  },
];

const TKATryOut4Page = () => (
  <ExamBrowserTryOutBasePage
    packageNumber={4}
    questions={QUESTIONS.map((question) => ({
      ...question,
      discussion: tryOut4Explanations[question.number],
    }))}
    contexts={CONTEXTS}
  />
);

export default TKATryOut4Page;
