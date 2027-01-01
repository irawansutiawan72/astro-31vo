import TKAPemantapanLayout from "@/components/tka/TKAPemantapanLayout";
import type { MateriSection, LatihanSoal } from "@/components/tka/TKAPemantapanLayout";
import { BlockMath, InlineMath } from "react-katex";

const materiSections: MateriSection[] = [
  { heading: "A. Persamaan Linear Satu Variabel (PLSV)", content: `Persamaan linear satu variabel adalah kalimat matematika terbuka yang hanya memuat satu variabel dan berpangkat satu.\n\nBentuk umum: $ax + b = 0$, dengan $a \\neq 0$, $x$ variabel, $a$ koefisien, $b$ konstanta.\n\nSifat-sifat kesetaraan persamaan:\n1. Kedua ruas ditambah/dikurang bilangan yang sama.\n2. Kedua ruas dikali/dibagi bilangan yang sama (bukan nol).` },
  { heading: "B. Pertidaksamaan Linear Satu Variabel (PtLSV)", content: `PtLSV adalah kalimat matematika terbuka yang menggunakan tanda ketidaksamaan: $<$, $>$, $\\leq$, $\\geq$.\n\nBentuk umum: $ax + b < 0$, $ax + b > 0$, $ax + b \\leq 0$, $ax + b \\geq 0$, dengan $a \\neq 0$.\n\nHimpunan penyelesaian PtLSV dapat digambarkan pada garis bilangan.\n\nPerhatikan: jika kedua ruas dikalikan atau dibagi dengan bilangan negatif, tanda ketidaksamaan harus dibalik.` },
  {
    heading: "C. Metode Penyelesaian",
    content: `Langkah-langkah menyelesaikan PLSV/PtLSV:\n1. Kumpulkan suku yang memuat variabel di ruas kiri.\n2. Kumpulkan konstanta di ruas kanan.\n3. Sederhanakan hingga bentuk $ax = b$ atau $ax$ (tanda) $b$.\n4. Bagi kedua ruas dengan koefisien $a$.\n5. Untuk PtLSV: perhatikan arah tanda ketidaksamaan bila mengalikan/membagi bilangan negatif.`,
    jsxAfter: (
      <div className="mt-4 space-y-4">
        {/* ── Aturan Pembalikan Tanda ── */}
        <div className="rounded-xl overflow-hidden border"
          style={{ background: "var(--rule-panel-bg)", borderColor: "var(--rule-panel-border)" }}>
          <div className="px-4 py-3 flex items-center gap-2 border-b"
            style={{ background: "var(--rule-header-bg)", borderColor: "var(--rule-header-border)" }}>
            <span className="text-base">⚠️</span>
            <span className="font-display text-xs font-bold tracking-wide uppercase"
              style={{ color: "var(--rule-header-text)" }}>
              Aturan Penting — Pembalikan Tanda Pertidaksamaan
            </span>
          </div>
          <div className="px-4 py-3">
            <p className="font-body text-sm leading-relaxed mb-3"
              style={{ color: "var(--rule-body-text)" }}>
              Jika kedua ruas pertidaksamaan <strong style={{ color: "var(--rule-accent-text)" }}>dikalikan</strong> atau{" "}
              <strong style={{ color: "var(--rule-accent-text)" }}>dibagi</strong> dengan bilangan{" "}
              <strong style={{ color: "var(--rule-accent-text)" }}>NEGATIF</strong>, maka tanda pertidaksamaan harus{" "}
              <strong style={{ color: "var(--rule-highlight-text)" }}>DIBALIK</strong>.
            </p>

            {/* Symbol flip table */}
            <div className="rounded-xl overflow-hidden border mb-3"
              style={{ borderColor: "var(--rule-table-border)" }}>
              <div className="grid grid-cols-3 border-b text-center"
                style={{ background: "var(--rule-table-header-bg)", borderColor: "var(--rule-table-border)" }}>
                <div className="py-2 text-[10px] font-bold font-display uppercase tracking-widest" style={{ color: "var(--rule-muted-text)" }}>Tanda Asal</div>
                <div className="py-2 text-[10px] font-bold font-display uppercase tracking-widest border-x" style={{ color: "var(--rule-highlight-text)", borderColor: "var(--rule-table-border)" }}>Perubahan</div>
                <div className="py-2 text-[10px] font-bold font-display uppercase tracking-widest" style={{ color: "var(--rule-muted-text)" }}>Tanda Baru</div>
              </div>
              {[
                { from: "<", arrow: "→", to: ">" },
                { from: ">", arrow: "→", to: "<" },
                { from: "\\leq", arrow: "→", to: "\\geq" },
                { from: "\\geq", arrow: "→", to: "\\leq" },
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-3 text-center items-center ${i < 3 ? "border-b" : ""}`}
                  style={{ background: i % 2 === 0 ? "var(--rule-table-even-bg)" : "transparent", borderColor: "var(--rule-table-border)" }}>
                  <div className="py-3 text-lg font-bold" style={{ color: "var(--rule-sky-text)" }}>
                    <InlineMath math={row.from} />
                  </div>
                  <div className="py-3 border-x" style={{ borderColor: "var(--rule-table-border)" }}>
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold"
                      style={{ color: "var(--rule-highlight-text)", background: "var(--rule-arrow-bg)", border: "1px solid var(--rule-arrow-border)" }}>
                      ×(−)
                    </span>
                  </div>
                  <div className="py-3 text-lg font-bold" style={{ color: "var(--rule-accent-text)" }}>
                    <InlineMath math={row.to} />
                  </div>
                </div>
              ))}
            </div>

            {/* Example */}
            <div className="rounded-xl border overflow-hidden"
              style={{ background: "var(--rule-example-bg)", borderColor: "var(--rule-example-border)" }}>
              <div className="px-4 py-2 border-b flex items-center gap-2"
                style={{ borderColor: "var(--rule-example-header-border)" }}>
                <span className="text-xs font-bold font-display" style={{ color: "var(--rule-example-title)" }}>📌 Contoh Penerapan</span>
              </div>
              <div className="px-4 py-3 space-y-2 font-body text-sm"
                style={{ color: "var(--rule-body-text)" }}>
                <p>Selesaikan: <InlineMath math="-2x \geq 24" /></p>
                <div className="rounded-lg p-3 text-center space-y-1"
                  style={{ background: "var(--rule-example-inner-bg)" }}>
                  <BlockMath math="-2x \geq 24" />
                  <p className="text-xs font-body" style={{ color: "var(--rule-highlight-text)" }}>
                    ÷ (−2) kedua ruas → tanda <InlineMath math="\geq" /> berubah menjadi <InlineMath math="\leq" />
                  </p>
                  <BlockMath math="x \leq -12" />
                </div>
                <p className="text-xs" style={{ color: "var(--rule-muted-text)" }}>
                  Jika dibagi <strong style={{ color: "var(--rule-accent-text)" }}>+2</strong> (positif): tanda tetap.{" "}
                  Jika dibagi <strong style={{ color: "var(--rule-accent-text)" }}>−2</strong> (negatif): tanda <strong style={{ color: "var(--rule-highlight-text)" }}>dibalik</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  { heading: "D. Memodelkan Masalah", content: `Soal cerita dapat dimodelkan ke dalam PLSV/PtLSV:\n1. Tetapkan variabel untuk besaran yang dicari.\n2. Ubah kalimat soal menjadi kalimat matematika.\n3. Selesaikan persamaan atau pertidaksamaan.\n4. Periksa jawaban dengan mensubstitusi kembali.` },
];

const contohSoal: LatihanSoal[] = [
  {
    no: 1,
    type: "pg",
    soal: "Apabila $x$ merupakan penyelesaian dari persamaan $4x - 5 = 2x + 11$, berapakah nilai dari $x + 4$?",
    options: ["A. $2$", "B. $8$", "C. $12$", "D. $15$"],
    jawaban: "C",
    pembahasan: "Kelompokkan suku berpangkat/bervariabel dan konstanta pada ruas yang berbeda:\n$4x - 5 = 2x + 11$\n$4x - 2x = 11 + 5$\n$2x = 16$\nKalikan kedua ruas dengan $\\frac{1}{2}$ untuk mendapatkan nilai $x$:\n$x = 8$\nTentukan nilai $x + 4$:\n$x + 4 = 8 + 4 = 12$\nJawaban: C",
  },
  {
    no: 2,
    type: "pg",
    soal: "Tentukan himpunan penyelesaian dari pertidaksamaan $6x - 4 \\ge 20 + 8x$, di mana $x$ adalah anggota bilangan bulat!",
    options: [
      "A. $\\{\\dots, -15, -14, -13\\}$",
      "B. $\\{\\dots, -14, -13, -12\\}$",
      "C. $\\{\\dots, -14, -13, -12, -11\\}$",
      "D. $\\{-11, -10, -9, \\dots\\}$",
    ],
    jawaban: "B",
    pembahasan: "Pindahkan variabel ke ruas kiri dan konstanta ke ruas kanan:\n$6x - 4 \\ge 20 + 8x$\n$6x - 8x \\ge 20 + 4$\n$-2x \\ge 24$\nBagi kedua ruas dengan $-2$ (ingat: tanda pertidaksamaan akan berbalik jika dibagi/dikalikan bilangan negatif):\n$x \\le -12$\nAnggota bilangan bulat yang memenuhi adalah $\\{\\dots, -15, -14, -13, -12\\}$, sesuai pilihan B.\nJawaban: B",
  },
  {
    no: 3,
    type: "pgkbs",
    soal: "Sebuah kebun berbentuk persegi panjang memiliki ukuran panjang $(4x + 3)\\text{ cm}$ dan lebar $(2x - 1)\\text{ cm}$. Jika keliling kebun tersebut diketahui $76\\text{ cm}$, beri tanda centang ($\\checkmark$) pada pernyataan yang bernilai benar!",
    pernyataan: [
      "Panjang kebun tersebut adalah $27\\text{ cm}$.",
      "Lebar kebun tersebut adalah $11\\text{ cm}$.",
      "Selisih antara panjang dan lebar kebun adalah $16\\text{ cm}$.",
    ],
    jawabanBS: ["B", "B", "B"],
    pembahasan: "Mencari nilai $x$ melalui rumus keliling:\n$K = 2 \\times (p + l)$\n$76 = 2 \\times \\big((4x + 3) + (2x - 1)\\big)$\n$76 = 2 \\times (6x + 2)$\n$76 = 12x + 4$\n$12x = 72 \\implies x = 6$\nPanjang: $p = 4(6) + 3 = 27\\text{ cm}$ → BENAR.\nLebar: $l = 2(6) - 1 = 11\\text{ cm}$ → BENAR.\nSelisih: $p - l = 27 - 11 = 16\\text{ cm}$ → BENAR.\nJadi ketiga pernyataan BENAR.",
  },
  {
    no: 4,
    type: "pgkbs",
    soal: "Pak Budi mempunyai sebidang tanah berbentuk belah ketupat dengan panjang diagonal masing-masing $(2x + 6)\\text{ meter}$ dan $(4x - 10)\\text{ meter}$. Jika kedua diagonal tersebut sama panjang, tanah itu dibagi menjadi 4 bagian sama besar. Tentukan apakah pernyataan berikut Benar atau Salah!",
    pernyataan: [
      "Panjang diagonal tanah tersebut adalah $22\\text{ meter}$.",
      "Luas seluruh tanah tersebut adalah $242\\text{ m}^2$.",
      "Luas setiap bagian tanah yang telah dibagi adalah $121\\text{ m}^2$.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Karena kedua diagonal sama panjang:\n$2x + 6 = 4x - 10$\n$2x = 16 \\implies x = 8$\nPanjang masing-masing diagonal adalah $2(8) + 6 = 22\\text{ m}$ → Pernyataan (1) BENAR.\n\nLuas belah ketupat:\n$L = \\frac{1}{2}d_1d_2 = \\frac{1}{2}\\times22\\times22 = 242\\text{ m}^2$ → Pernyataan (2) BENAR.\n\nKarena tanah dibagi menjadi 4 bagian sama besar, luas tiap bagian adalah $\\frac{242}{4}=60{,}5\\text{ m}^2$, bukan $121\\text{ m}^2$ → Pernyataan (3) SALAH.",
  },
  {
    no: 5,
    type: "pg",
    soal: "Tentukan himpunan penyelesaian dari pertidaksamaan $\\dfrac{1}{3}x - 3 > \\dfrac{3}{5}x + 5$!",
    options: ["A. $x < -30$", "B. $x < -20$", "C. $x > -30$", "D. $x > -20$"],
    jawaban: "A",
    pembahasan: "KPK dari penyebut 3 dan 5 adalah 15. Kalikan semua suku di kedua ruas dengan 15 untuk menghilangkan penyebut:\n$15\\left(\\frac{1}{3}x - 3\\right) > 15\\left(\\frac{3}{5}x + 5\\right)$\n$5x - 45 > 9x + 75$\n$-4x > 120$\nBagi kedua ruas dengan $-4$. Karena dibagi bilangan negatif, tanda pertidaksamaan dibalik:\n$x < -30$\nJawaban: A",
  },
  {
    no: 6,
    type: "pgk",
    soal: "Untuk pameran sekolah, Maya memiliki anggaran paling banyak Rp200.000,00. Ia perlu membayar biaya tetap Rp20.000,00 untuk menyewa meja dan Rp12.000,00 untuk bahan setiap model yang dibuat. Misalkan $x$ adalah banyak model yang dibuat. Pernyataan yang BENAR adalah ...",
    pernyataan: [
      "Model pertidaksamaannya adalah $12.000x + 20.000 \\leq 200.000$.",
      "Maya dapat membuat paling banyak 15 model.",
      "Jika Maya membuat 16 model, biaya seluruhnya Rp212.000,00.",
      "Jika Maya membuat 10 model, sisa anggarannya Rp70.000,00.",
    ],
    jawabanPGK: [0, 1, 2],
    pembahasan: "Biaya total terdiri dari biaya bahan dan sewa meja. Karena anggaran paling banyak Rp200.000,00, modelnya $12.000x+20.000\\leq200.000$.\nKurangi kedua ruas dengan Rp20.000,00: $12.000x\\leq180.000$. Bagi dengan Rp12.000,00: $x\\leq15$. Jadi Maya dapat membuat paling banyak 15 model.\n\n1. Model pertidaksamaan sesuai dengan informasi soal. BENAR.\n2. Batas maksimum $x=15$. BENAR.\n3. Untuk 16 model, biaya $=16(12.000)+20.000=212.000$. BENAR.\n4. Untuk 10 model, biaya $=10(12.000)+20.000=140.000$, sehingga sisa anggaran $=200.000-140.000=60.000$, bukan Rp70.000,00. SALAH.\n\nJawaban: Pernyataan (1), (2), dan (3).",
  },
];

const latihanDasar: LatihanSoal[] = [
  // ── No. 1 — PG ──────────────────────────────────────────────────────────────
  {
    no: 1, type: "pg",
    soal: "Jika $p$ merupakan penyelesaian dari $6(2x + 5) = 3(3x - 2) + 6$, maka nilai $p + 2$ adalah ...",
    options: ["A. $-4$", "B. $-6$", "C. $-8$", "D. $-10$"],
    jawaban: "C",
    pembahasan: "Uraikan kedua ruas:\n$12x + 30 = 9x - 6 + 6$\n$12x + 30 = 9x$\n$3x = -30$\n$x = p = -10$\n$p + 2 = -10 + 2 = -8$ → Jawaban C",
  },

  // ── No. 2 — PGK ─────────────────────────────────────────────────────────────
  {
    no: 2, type: "pgk",
    soal: "Perhatikan pertidaksamaan $6x - 4 \\geq 20 + 8x$. Pernyataan-pernyataan berikut berkaitan dengan penyelesaiannya.",
    pernyataan: [
      "Setelah pengelompokan suku, diperoleh $-2x \\geq 24$.",
      "Ketika membagi kedua ruas dengan $-2$, tanda pertidaksamaan harus dibalik menjadi $x \\geq -12$.",
      "Nilai $x = -12$ memenuhi pertidaksamaan tersebut.",
      "Nilai $x = -11$ termasuk dalam himpunan penyelesaian.",
    ],
    options: [
      "A. 1 dan 3",
      "B. 1 dan 4",
      "C. 2 dan 4",
      "D. 1, 2, dan 3",
    ],
    jawaban: "A",
    pembahasan: "Langkah penyelesaian:\n$6x - 4 \\geq 20 + 8x$\n$6x - 8x \\geq 20 + 4$\n$-2x \\geq 24$ → Pernyataan (1) BENAR.\n\nBagi dengan $-2$ (negatif), tanda harus dibalik sehingga diperoleh $x \\leq -12$, bukan $x \\geq -12$ → Pernyataan (2) SALAH.\n\nCek $x=-12$: $6(-12)-4=-76$ dan $20+8(-12)=-76$, sehingga memenuhi → Pernyataan (3) BENAR.\nCek $x=-11$: karena $-11>-12$, nilai ini tidak memenuhi $x\\leq-12$ → Pernyataan (4) SALAH.\n\nPernyataan yang benar adalah 1 dan 3 → Jawaban A",
  },

  // ── No. 4 — PG ──────────────────────────────────────────────────────────────
  {
    no: 4, type: "pg",
    soal: "Persamaan $5(2x - 3) + 4 = 2(3x + 1) - (-3)$ mempunyai penyelesaian $n$. Nilai dari $3n + 5$ adalah ...",
    options: ["A. $4$", "B. $7$", "C. $13$", "D. $17$"],
    jawaban: "D",
    pembahasan: "$10x - 15 + 4 = 6x + 2 + 3$\n$10x - 11 = 6x + 5$\n$4x = 16 \\Rightarrow x = n = 4$\n$3n + 5 = 12 + 5 = 17$ → Jawaban D",
  },

  // ── No. 5 — PGK ─────────────────────────────────────────────────────────────
  {
    no: 5, type: "pgk",
    soal: "Diberikan persamaan $\\dfrac{1}{2}(x - 6) = 2 + 3x$. Pernyataan-pernyataan di bawah ini berkaitan dengan penyelesaiannya.",
    pernyataan: [
      "Mengalikan kedua ruas dengan 2 menghasilkan $x - 6 = 4 + 6x$.",
      "Koefisien $x$ setelah pengelompokan suku adalah $-5$.",
      "Penyelesaian persamaan adalah $x = -3$.",
      "Nilai $x + 5 = -7$ untuk nilai $x$ yang diperoleh.",
    ],
    options: [
      "A. 1 dan 2",
      "B. 1 dan 4",
      "C. 1, 2, dan 3",
      "D. 2, 3, dan 4",
    ],
    jawaban: "A",
    pembahasan: "Kalikan kedua ruas dengan 2:\n$x - 6 = 4 + 6x$ → Pernyataan (1) BENAR.\n\nKelompokkan suku:\n$x-6x=4+6 \\Rightarrow -5x=10$, sehingga koefisien $x$ adalah $-5$ → Pernyataan (2) BENAR.\n\nDari $-5x=10$ diperoleh $x=-2$, bukan $x=-3$ → Pernyataan (3) SALAH.\nUntuk $x=-2$, $x+5=3$, bukan $-7$ → Pernyataan (4) SALAH.\n\nPernyataan yang benar adalah 1 dan 2 → Jawaban A",
  },

  // ── No. 10 — PG ─────────────────────────────────────────────────────────────
  {
    no: 10, type: "pg",
    soal: "Himpunan penyelesaian dari $2x - 3 \\geq 21 + 4x$ dengan $x$ bilangan bulat adalah ...",
    options: [
      "A. $\\{-12, -11, -10, \\ldots\\}$",
      "B. $\\{\\ldots, -14, -13, -12\\}$",
      "C. $\\{-11, -10, -9, \\ldots\\}$",
      "D. $\\{\\ldots, -13, -12, -11\\}$",
    ],
    jawaban: "B",
    pembahasan: "$2x - 3 \\geq 21 + 4x$\n$2x - 4x \\geq 21 + 3$\n$-2x \\geq 24$\nBagi dengan $-2$ (tanda dibalik): $x \\leq -12$\nHP bilangan bulat: $\\{\\ldots, -14, -13, -12\\}$ → Jawaban B",
  },

  // ── No. 11 — PGK ────────────────────────────────────────────────────────────
  {
    no: 11, type: "pgk",
    soal: "Harga sebuah buku Rp4.000,00 lebihnya dari harga bolpoin. Carrisa membeli dua buah buku dan sebuah bolpoin seharga Rp26.000,00. Pernyataan-pernyataan berikut berkaitan dengan situasi tersebut.",
    pernyataan: [
      "Jika harga bolpoin $x$ rupiah, maka harga buku $(x + 4.000)$ rupiah.",
      "Model matematika yang tepat adalah $3x + 8.000 = 26.000$.",
      "Harga bolpoin adalah Rp7.000,00.",
      "Harga buku adalah Rp12.000,00.",
    ],
    options: [
      "A. 1 dan 2",
      "B. 2 dan 4",
      "C. 1, 2, dan 3",
      "D. 1, 3, dan 4",
    ],
    jawaban: "A",
    pembahasan: "Harga buku $=x+4.000$ → Pernyataan (1) BENAR.\n\nModel pembelian:\n$2(x+4.000)+x=26.000 \\Rightarrow 3x+8.000=26.000$ → Pernyataan (2) BENAR.\n\n$3x=18.000 \\Rightarrow x=6.000$, sehingga harga bolpoin Rp6.000,00, bukan Rp7.000,00 → Pernyataan (3) SALAH.\nHarga buku $=6.000+4.000=10.000$, bukan Rp12.000,00 → Pernyataan (4) SALAH.\n\nPernyataan yang benar adalah 1 dan 2 → Jawaban A",
  },

  // ── No. 12 — PGKBS ──────────────────────────────────────────────────────────
  {
    no: 12, type: "pgkbs",
    soal: "Umur ayah $p$ tahun dan ayah 6 tahun lebih tua dari paman. Jika jumlah umur paman dan ayah adalah 38 tahun, tentukan kebenaran setiap pernyataan berikut!",
    pernyataan: [
      "Model matematika yang tepat adalah $2p - 6 = 38$.",
      "Umur ayah adalah 22 tahun.",
      "Umur paman adalah 10 tahun.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Umur paman $= p - 6$\n$p + (p - 6) = 38 \\Rightarrow 2p - 6 = 38$ → Pernyataan (1) BENAR\n$2p = 44 \\Rightarrow p = 22$ → Pernyataan (2) BENAR\nUmur paman $= 22 - 6 = 16 \\neq 10$ → Pernyataan (3) SALAH",
  },

  // ── No. 14 — PGK ────────────────────────────────────────────────────────────
  {
    no: 14, type: "pgk",
    soal: "Jumlah tiga bilangan ganjil berurutan adalah 45. Pernyataan-pernyataan berikut berkaitan dengan situasi tersebut.",
    pernyataan: [
      "Jika bilangan terkecil adalah $n$, maka persamaannya adalah $3n = 45$.",
      "Bilangan tengah dari ketiga bilangan tersebut adalah 15.",
      "Tiga bilangan ganjil berurutan tersebut adalah 13, 15, dan 17.",
      "Jumlah bilangan terbesar dan terkecil adalah 32.",
    ],
    options: [
      "A. 1 dan 4",
      "B. 2 dan 4",
      "C. 2 dan 3",
      "D. 1, 2, dan 3",
    ],
    jawaban: "C",
    pembahasan: "Misalkan bilangan tengah adalah $n$. Karena bilangan-bilangannya ganjil berurutan, ketiganya dapat ditulis sebagai $(n-2), n, (n+2)$.\nJumlahnya $3n=45 \\Rightarrow n=15$.\n\nPernyataan (1) SALAH karena jika $n$ menyatakan bilangan terkecil, jumlahnya bukan $3n$; bentuknya harus $n+(n+2)+(n+4)=45$.\nPernyataan (2) BENAR karena bilangan tengah adalah $15$.\nPernyataan (3) BENAR karena bilangannya $13,15,17$.\nPernyataan (4) SALAH karena $17+13=30$, bukan $32$.\n\nPernyataan yang benar adalah 2 dan 3 → Jawaban C",
  },

  // ── No. 15 — PGKBS ──────────────────────────────────────────────────────────
  {
    no: 15, type: "pgkbs",
    soal: "Sebuah taman berbentuk persegi panjang dengan panjang $(2x + 5)$ m dan lebar $(3x - 2)$ m. Kelilingnya adalah 46 m. Tentukan kebenaran setiap pernyataan berikut!",
    pernyataan: [
      "Nilai $x$ yang memenuhi adalah $x = 4$.",
      "Panjang taman adalah 13 m.",
      "Luas taman adalah 140 m².",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "$2[(2x+5)+(3x-2)] = 46$\n$2(5x+3) = 46 \\Rightarrow 5x+3 = 23 \\Rightarrow 5x = 20 \\Rightarrow x = 4$ → Pernyataan (1) BENAR\nPanjang $= 2(4)+5 = 13$ m → Pernyataan (2) BENAR\nLebar $= 3(4)-2 = 10$ m; Luas $= 13 \\times 10 = 130 \\neq 140$ m² → Pernyataan (3) SALAH",
  },

  // ── No. 16 — PG ─────────────────────────────────────────────────────────────
  {
    no: 16, type: "pg",
    soal: "Diketahui taman berbentuk persegi panjang dengan panjang $(2x - 6)$ cm dan lebar $x$ cm. Jika kelilingnya tidak lebih dari 48 cm, maka lebar taman $l$ yang mungkin adalah ...",
    options: [
      "A. $0 < l \\leq 10$",
      "B. $0 < l \\leq 12$",
      "C. $3 < l \\leq 10$",
      "D. $3 < l \\leq 12$",
    ],
    jawaban: "C",
    pembahasan: "$2[(2x-6)+x] \\leq 48$\n$2(3x-6) \\leq 48 \\Rightarrow 3x-6 \\leq 24 \\Rightarrow x \\leq 10$\nSyarat: panjang $> 0 \\Rightarrow 2x-6 > 0 \\Rightarrow x > 3$\nJadi $3 < x \\leq 10$, sehingga $3 < l \\leq 10$ → Jawaban C",
  },

  // ── No. 17 — PGK ────────────────────────────────────────────────────────────
  {
    no: 17, type: "pgk",
    soal: "Kebun Pak Gamal berbentuk persegi panjang. Panjang dan lebarnya berturut-turut dinyatakan sebagai $(4x - 10)$ meter dan $(3x - 5)$ meter. Jika keliling kebun $110$ meter, pernyataan-pernyataan berikut berkaitan dengan situasi tersebut.",
    pernyataan: [
      "Persamaan yang terbentuk adalah $2\\big((4x - 10) + (3x - 5)\\big)=110$.",
      "Nilai $x$ yang memenuhi adalah $x = 11$.",
      "Panjang kebun Pak Gamal adalah $30$ meter.",
      "Lebar kebun Pak Gamal adalah $20$ meter.",
    ],
    options: [
      "A. 1 dan 4",
      "B. 1 dan 3",
      "C. 2, 3, dan 4",
      "D. 1, 2, dan 3",
    ],
    jawaban: "B",
    pembahasan: "Gunakan rumus keliling persegi panjang:\n$2\\big((4x - 10)+(3x - 5)\\big)=110$\n$2(7x-15)=110$\n$14x-30=110 \\Rightarrow 14x=140 \\Rightarrow x=10$.\nJadi, pernyataan (1) BENAR, sedangkan pernyataan (2) SALAH karena nilai $x$ adalah $10$, bukan $11$.\n\nPanjang $=4(10)-10=30$ meter → Pernyataan (3) BENAR.\nLebar $=3(10)-5=25$ meter, bukan $20$ meter → Pernyataan (4) SALAH.\n\nPernyataan yang benar adalah 1 dan 3 → Jawaban B",
  },

  // ── No. 24 — PG ─────────────────────────────────────────────────────────────
  {
    no: 24, type: "pg",
    soal: "Jika $x$ adalah penyelesaian dari $\\dfrac{3}{5}x - 5 = \\dfrac{1}{5}x + 7$, maka nilai dari $x - 4$ adalah ...",
    options: ["A. $18$", "B. $26$", "C. $30$", "D. $34$"],
    jawaban: "B",
    pembahasan: "Kelompokkan suku-suku sejenis:\n$\\dfrac{3}{5}x - \\dfrac{1}{5}x = 7 + 5$\n$\\dfrac{2}{5}x = 12$\n$x = 30$\n$x - 4 = 30 - 4 = 26$ → Jawaban B",
  },

  // ── No. 25 — PGK ────────────────────────────────────────────────────────────
  {
    no: 25, type: "pgk",
    soal: "Diberikan persamaan $9x - 4 = 5x + 12$. Pernyataan-pernyataan berikut berkaitan dengan penyelesaian dan nilai-nilai turunannya.",
    pernyataan: [
      "Nilai $x$ yang memenuhi persamaan tersebut adalah $x = 4$.",
      "Nilai $x + 7 = 12$ untuk penyelesaian yang diperoleh.",
      "Nilai $2x - 3 = 5$ untuk penyelesaian yang diperoleh.",
      "Nilai $x^2 - 5 = 9$ untuk penyelesaian yang diperoleh.",
    ],
    options: [
      "A. 1 dan 4",
      "B. 2 dan 4",
      "C. 1 dan 3",
      "D. 1, 2, dan 3",
    ],
    jawaban: "C",
    pembahasan: "$9x - 4 = 5x + 12 \\Rightarrow 4x = 16 \\Rightarrow x = 4$ → Pernyataan (1) BENAR.\n\n$x+7=4+7=11$, bukan $12$ → Pernyataan (2) SALAH.\n$2x-3=8-3=5$ → Pernyataan (3) BENAR.\n$x^2-5=16-5=11$, bukan $9$ → Pernyataan (4) SALAH.\n\nPernyataan yang benar adalah 1 dan 3 → Jawaban C",
  },

  // ── No. 26 — PGKBS ──────────────────────────────────────────────────────────
  {
    no: 26, type: "pgkbs",
    soal: "Sebuah segitiga siku-siku memiliki kaki terpendek $a$ cm. Kaki lainnya 5 cm lebih panjang dari kaki terpendek, dan sisi miringnya 10 cm lebih panjang dari kaki terpendek. Keliling segitiga tersebut 60 cm. Tentukan kebenaran setiap pernyataan berikut!",
    pernyataan: [
      "Panjang kaki terpendek segitiga tersebut adalah 15 cm.",
      "Panjang sisi miring (hipotenusa) segitiga tersebut adalah 30 cm.",
      "Luas segitiga tersebut adalah 150 cm².",
    ],
    jawabanBS: ["B", "S", "B"],
    pembahasan: "Misalkan kaki terpendek $= a$, kaki lain $= a+5$, hipotenusa $= a+10$\n$a + (a+5) + (a+10) = 3a + 15 = 60 \\Rightarrow a = 15$ → Pernyataan (1) BENAR\nHipotenusa $= 15 + 10 = 25$ cm, bukan 30 cm → Pernyataan (2) SALAH\nCek Pythagoras: $15^2 + 20^2 = 225 + 400 = 625 = 25^2$ ✓\nLuas $= \\frac{1}{2} \\times 15 \\times 20 = 150$ cm² → Pernyataan (3) BENAR",
  },

  // ── No. 30 — PG ─────────────────────────────────────────────────────────────
  {
    no: 30, type: "pg",
    soal: "Pak Dika mempunyai sejumlah uang. Seperempat bagian dipakai membayar tagihan listrik, kemudian sepertiga dari sisa uang dibelanjakan kebutuhan dapur. Jika uang yang tersisa adalah Rp150.000,00, maka uang Pak Dika mula-mula adalah ...",
    options: ["A. Rp200.000,00", "B. Rp240.000,00", "C. Rp300.000,00", "D. Rp360.000,00"],
    jawaban: "C",
    pembahasan: "Misalkan uang mula-mula $= T$\nListrik $= \\frac{T}{4}$; sisa $= \\frac{3T}{4}$\nDapur $= \\frac{1}{3} \\times \\frac{3T}{4} = \\frac{T}{4}$\nSisa akhir $= \\frac{3T}{4} - \\frac{T}{4} = \\frac{T}{2} = 150.000$\n$T = 300.000$ → Jawaban C",
  },

  // ── No. 33 — PG ────────────────────────���────────────────────────────────────
  {
    no: 33, type: "pg",
    soal: "Penyelesaian dari pertidaksamaan $\\dfrac{x + 3}{2} > \\dfrac{2x - 1}{3}$ adalah ...",
    options: ["A. $x > 3$", "B. $x < 3$", "C. $x > 11$", "D. $x < 11$"],
    jawaban: "D",
    pembahasan: "Kalikan dengan KPK(2, 3) = 6:\n$3(x + 3) > 2(2x - 1)$\n$3x + 9 > 4x - 2$\n$-x > -11$\nBagi dengan $-1$ (tanda dibalik): $x < 11$ → Jawaban D",
  },

  // ── No. 36 — PG ─────────────────────────────────────────────────────────────
  {
    no: 36, type: "pg",
    soal: "Diketahui $4(3x - 2) = 2(5x + 1) - 4$. Nilai dari $3x + 2$ adalah ...",
    options: ["A. $5$", "B. $7$", "C. $11$", "D. $14$"],
    jawaban: "C",
    pembahasan: "$12x - 8 = 10x + 2 - 4$\n$12x - 8 = 10x - 2$\n$2x = 6 \\Rightarrow x = 3$\n$3x + 2 = 9 + 2 = 11$ → Jawaban C",
  },

  // ── No. 38 — PGKBS ──────────────────────────────────────────────────────────
  {
    no: 38, type: "pgkbs",
    soal: "Suatu persegi panjang memiliki ukuran panjang $(4x + 1)$ cm dan lebar $(x + 4)$ cm. Kelilingnya adalah 70 cm. Tentukan kebenaran setiap pernyataan berikut!",
    pernyataan: [
      "Nilai $x$ yang memenuhi adalah $x = 6$.",
      "Panjang persegi panjang tersebut adalah 25 cm.",
      "Luas persegi panjang tersebut adalah 300 cm².",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "$2[(4x+1)+(x+4)] = 70$\n$2(5x+5) = 70 \\Rightarrow 5x+5 = 35 \\Rightarrow x = 6$ → Pernyataan (1) BENAR\nPanjang $= 4(6)+1 = 25$ cm → Pernyataan (2) BENAR\nLebar $= 6+4 = 10$ cm; Luas $= 25 \\times 10 = 250$ cm², bukan 300 cm² → Pernyataan (3) SALAH",
  },
];



const soalTkaGarisBilangan: LatihanSoal = {
  no: 3,
  type: "pg",
  soal: "Diketahui pertidaksamaan sebagai berikut.\n\n$3x + 17 \\leq 7 - 2x$\n\nManakah garis bilangan yang menunjukkan himpunan penyelesaian dari pertidaksamaan tersebut?",
  options: ["A", "B", "C", "D"],
  optionsJsx: [
    <img
      src="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_auto,dpr_auto,c_limit/v1793734322/A1_noik1j.png"
      alt="Garis bilangan pilihan A"
      className="h-auto w-full max-w-[270px] rounded bg-white p-1 object-contain"
    />,
    <img
      src="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_auto,dpr_auto,c_limit/v1793734322/A2_pkehhm.png"
      alt="Garis bilangan pilihan B"
      className="h-auto w-full max-w-[270px] rounded bg-white p-1 object-contain"
    />,
    <img
      src="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_auto,dpr_auto,c_limit/v1793734322/A3_ohqcr8.png"
      alt="Garis bilangan pilihan C"
      className="h-auto w-full max-w-[270px] rounded bg-white p-1 object-contain"
    />,
    <img
      src="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_auto,dpr_auto,c_limit/v1793734322/A4_ix9sdi.png"
      alt="Garis bilangan pilihan D"
      className="h-auto w-full max-w-[270px] rounded bg-white p-1 object-contain"
    />,
  ],
  jawaban: "A",
  pembahasan: "$3x + 17 \\leq 7 - 2x$\n$5x \\leq -10$\n$x \\leq -2$\nJadi, himpunan penyelesaiannya ditunjukkan oleh garis bilangan dengan titik penuh di $-2$ dan arsiran ke kiri, yaitu pilihan A.",
  sourceLabel: "TKA Matematika 2026",
};

const soalAnggaranRafi: LatihanSoal = {
  no: 20,
  type: "pgk",
  soal: "Rafi memiliki uang Rp180.000,00 untuk membeli buku tulis. Harga satu buku tulis Rp12.000,00. Misalkan $x$ adalah banyak buku tulis yang dibeli. Pernyataan yang BENAR adalah ...",
  pernyataan: [
    "Model pertidaksamaannya adalah $12.000x \\leq 180.000$.",
    "Rafi dapat membeli paling banyak 15 buku tulis.",
    "Uang Rafi cukup untuk membeli 16 buku tulis.",
    "Jika Rafi membeli 10 buku tulis, uangnya tersisa Rp60.000,00.",
  ],
  jawabanPGK: [0, 1, 3],
  pembahasan: "Misalkan $x$ adalah banyak buku tulis. Harga totalnya $12.000x$ dan tidak boleh melebihi uang Rafi, sehingga $12.000x\\leq180.000$. Bagi kedua ruas dengan 12.000, diperoleh $x\\leq15$. Karena jumlah buku harus bilangan bulat, Rafi dapat membeli paling banyak 15 buku.\n\n1. Model pertidaksamaan $12.000x\\leq180.000$ benar.\n2. Jumlah maksimum 15 buku benar.\n3. Harga 16 buku $=16\\times12.000=192.000$, lebih besar dari uang Rafi, jadi pernyataan salah.\n4. Harga 10 buku $=10\\times12.000=120.000$, sehingga sisa uang $=180.000-120.000=60.000$. Pernyataan benar.\n\nJawaban: Pernyataan (1), (2), dan (4).",
};

const latihanLengkap = [...latihanDasar, soalTkaGarisBilangan, soalAnggaranRafi];
const urutanNomorLatihan = [1, 4, 36, 24, 25, 5, 2, 10, 33, 3, 11, 12, 14, 15, 16, 17, 26, 30, 38, 20];
const latihanByNomor = new Map<number, LatihanSoal>();

latihanLengkap.forEach((soal) => {
  if (latihanByNomor.has(soal.no)) {
    throw new Error(`Nomor sumber soal PLSV ${soal.no} tidak unik.`);
  }
  latihanByNomor.set(soal.no, soal);
});

if (
  urutanNomorLatihan.length !== latihanLengkap.length ||
  new Set(urutanNomorLatihan).size !== urutanNomorLatihan.length ||
  urutanNomorLatihan.some((nomor) => !latihanByNomor.has(nomor))
) {
  throw new Error("Urutan latihan PLSV harus mencakup setiap soal tepat satu kali.");
}

const latihanDasarBernomor: LatihanSoal[] = urutanNomorLatihan.map((nomor, index) => {
  const soal = latihanByNomor.get(nomor);
  if (!soal) throw new Error(`Soal latihan PLSV nomor ${nomor} tidak ditemukan.`);
  return { ...soal, no: index + 1 };
});

const PLSVPage = () => (
  <TKAPemantapanLayout
    title="Persamaan Dan Pertidaksamaan Linear Satu Variabel"
    materiSections={materiSections}
    contohSoal={contohSoal}
    latihanDasar={latihanDasarBernomor}
  />
);

export default PLSVPage;
