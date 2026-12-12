import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

type ExampleCopy = {
  title: string;
  prompt: string;
  questionMath: string;
  steps: string[];
  math: string[];
  answerMath: string;
  conclusion: string;
};

const id = {
  title: "Asosiasi Data Kategorikal dengan Tabel Dua Arah",
  eyebrow: "STATISTIKA BIVARIAT · BUKU ANIMASI SMA",
  intro:
    "Data berbentuk kategori juga punya cerita seru! Yuk, susun ke dalam tabel dua arah, bandingkan proporsinya, lalu cari tahu apakah dua karakteristik tampak berasosiasi.",
  back: "Kembali ke Statistika Bivariat",
  summaryTitle: "Ringkasan Intisari",
  summary:
    "Tabel dua arah merangkum frekuensi untuk dua karakteristik kategorikal secara bersamaan. Untuk membaca asosiasi, bandingkan proporsi bersyarat dengan penyebut yang tepat. Proporsi yang berbeda menunjukkan pola asosiasi pada data, tetapi tidak membuktikan sebab-akibat.",
  tableIntro:
    "Contoh data latihan: kebiasaan olahraga dan sarapan dari 80 siswa. Angka dapat diubah untuk melihat bagaimana total dan proporsi ikut bergerak.",
  definitionsTitle: "Kenali isi tabelnya",
  cellCountTitle: "Frekuensi sel",
  cellCountText:
    "Angka di dalam sel menghitung banyak data yang memenuhi dua kategori sekaligus, misalnya siswa yang rutin berolahraga dan rutin sarapan.",
  marginalTitle: "Frekuensi marginal",
  marginalText:
    "Jumlah di tepi tabel diperoleh dengan menjumlahkan baris atau kolom. Total seluruh sel adalah banyak data yang diamati.",
  conditionalTitle: "Proporsi bersyarat",
  conditionalText:
    "Untuk membandingkan kategori baris, gunakan jumlah baris sebagai penyebut. Pastikan proporsi yang dibandingkan berasal dari kelompok dengan arah kondisi yang sama.",
  independenceTitle: "Kapan tampak berasosiasi?",
  independenceText:
    "Jika proporsi kategori kolom berbeda antarbaris, kedua karakteristik tampak berasosiasi pada data. Proporsi yang sama menunjukkan tidak ada asosiasi yang terlihat dalam tabel tersebut—bukan bukti bahwa hubungan mustahil ada di populasi.",
  formulaTitle: "Rumus inti",
  visualTitle: "Laboratorium Tabel Dua Arah",
  visualInstructions:
    "Ubah angka di sel, pilih pola contoh, atau tekan Putar untuk melihat tiga pola bergantian. Bandingkan proporsi siswa yang rutin sarapan pada tiap kelompok olahraga; diagram ikut berubah secara langsung.",
  tableAria:
    "Tabel dua arah interaktif tentang kebiasaan olahraga dan sarapan. Frekuensi sel dapat diedit.",
  rowColumn: "Kebiasaan olahraga",
  rowActive: "Rutin",
  rowOther: "Jarang",
  columnRegular: "Rutin sarapan",
  columnRare: "Jarang sarapan",
  rowTotal: "Jumlah baris",
  columnTotal: "Jumlah kolom",
  grandTotal: "Total data",
  adjustCount: "Ubah frekuensi",
  noData: "Belum ada data",
  rowProportions: "Proporsi yang rutin sarapan",
  chartDescription:
    "Perbandingan proporsi siswa yang rutin sarapan pada kelompok olahraga rutin dan jarang.",
  chartAxis: "Proporsi rutin sarapan",
  patternTitle: "Pilih pola data",
  positivePattern: "Asosiasi terlihat",
  equalPattern: "Proporsi sama",
  negativePattern: "Arah berlawanan",
  customPattern: "Pola buatanmu",
  play: "Putar pola",
  pause: "Jeda pola",
  reset: "Atur ulang",
  sameResult:
    "Proporsi kedua kelompok sama. Tidak tampak asosiasi antara kategori pada tabel ini.",
  differentResult:
    "Proporsi berbeda sebesar {{difference}}. Ini menunjukkan asosiasi pada data yang diamati, bukan bukti sebab-akibat.",
  cautionTitle: "Jangan salah membaca!",
  caution:
    "Jangan membandingkan frekuensi mentah jika ukuran kelompoknya berbeda. Gunakan proporsi dengan penyebut yang sesuai, periksa total data, dan hindari menyimpulkan bahwa satu kebiasaan menyebabkan kebiasaan lain.",
  examplesTitle: "Contoh Soal dan Pembahasan",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  questionLabel: "Soal",
  discussionLabel: "Pembahasan langkah demi langkah",
  answerLabel: "Jawaban dan makna",
  examples: [
    {
      title: "Membaca satu proporsi baris",
      prompt:
        "Dari siswa yang rutin berolahraga, 24 orang juga rutin sarapan. Jika jumlah siswa pada kelompok itu 40 orang, berapa persentase yang rutin sarapan?",
      questionMath: "n_{11}=24,\\quad n_{1\\cdot}=40",
      steps: [
        "Tentukan kelompok yang menjadi penyebut: siswa yang rutin berolahraga.",
        "Bagi banyak siswa yang rutin sarapan dengan jumlah seluruh siswa dalam kelompok tersebut.",
        "Ubah hasilnya menjadi persentase.",
      ],
      math: [
        "n_{1\\cdot}=40",
        "\\frac{24}{40}=0.6",
        "0.6\\times100\\%=60\\%",
      ],
      answerMath: "\\frac{24}{40}\\times100\\%=60\\%",
      conclusion:
        "Sebanyak 60% siswa yang rutin berolahraga juga rutin sarapan. Penyebutnya adalah total kelompok olahraga rutin, bukan total semua siswa.",
    },
    {
      title: "Membandingkan proporsi untuk melihat asosiasi",
      prompt:
        "Tabel menunjukkan 24 dari 40 siswa yang rutin berolahraga rutin sarapan. Pada kelompok yang jarang berolahraga, 12 dari 40 siswa rutin sarapan. Apa yang dapat dibaca dari perbandingan ini?",
      questionMath:
        "\\frac{24}{40}=60\\%,\\quad\\frac{12}{40}=30\\%",
      steps: [
        "Hitung proporsi rutin sarapan pada kelompok olahraga rutin.",
        "Hitung proporsi dengan cara yang sama pada kelompok yang jarang berolahraga.",
        "Bandingkan kedua proporsi dengan penyebut kelompok masing-masing.",
        "Simpulkan pola asosiasi pada data, tetapi jangan mengubahnya menjadi sebab-akibat.",
      ],
      math: [
        "\\frac{24}{40}\\times100\\%=60\\%",
        "\\frac{12}{40}\\times100\\%=30\\%",
        "0.6-0.3=0.3",
        "\\hat{p}_1\\ne\\hat{p}_2",
      ],
      answerMath: "0.6-0.3=0.3",
      conclusion:
        "Proporsi rutin sarapan lebih tinggi 30 poin persentase pada kelompok yang rutin berolahraga. Dua karakteristik ini tampak berasosiasi dalam data latihan, tetapi tabel saja tidak membuktikan bahwa olahraga menyebabkan kebiasaan sarapan.",
    },
    {
      title: "Membandingkan frekuensi harapan dan pengamatan",
      prompt:
        "Dalam tabel latihan terdapat 80 siswa. Sebanyak 40 rutin berolahraga dan 36 rutin sarapan. Jika kedua karakteristik tidak berasosiasi, berapa frekuensi harapan siswa yang rutin berolahraga sekaligus rutin sarapan? Bandingkan dengan frekuensi pengamatan 24.",
      questionMath:
        "n_{1\\cdot}=40,\\quad n_{\\cdot1}=36,\\quad n=80,\\quad O_{11}=24",
      steps: [
        "Gunakan hasil kali jumlah baris dan jumlah kolom sebagai pembilang.",
        "Bagi hasil tersebut dengan total seluruh siswa untuk memperoleh frekuensi harapan.",
        "Bandingkan frekuensi harapan dengan frekuensi yang diamati.",
        "Perbedaan memberi petunjuk asosiasi dalam tabel; uji statistik diperlukan jika ingin menilai kekuatan bukti pada populasi.",
      ],
      math: [
        "E_{11}=\\frac{n_{1\\cdot}n_{\\cdot1}}{n}",
        "E_{11}=\\frac{40\\times36}{80}=18",
        "O_{11}=24\\ne E_{11}=18",
        "O_{11}-E_{11}=6",
      ],
      answerMath:
        "E_{11}=18,\\quad O_{11}=24",
      conclusion:
        "Jika tidak ada asosiasi, frekuensi harapannya 18 siswa, sedangkan yang diamati ada 24. Selisih ini menunjukkan pola yang patut diperiksa, tetapi satu sel saja belum cukup untuk menyatakan hasil signifikan secara statistik.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Trik jitu",
  tip:
    "Sebelum membagi, ucapkan dulu: “proporsi siapa di antara siapa?” Kalimat itu langsung membantu memilih penyebut yang benar. Setelah itu bandingkan proporsi, bukan hanya banyak orang.",
  outroTitle: "Ayo utak-atik tabelnya!",
  outro:
    "Coba ubah angka sel dan lihat batang proporsinya bergerak. Bisakah kamu membuat proporsi sama, lalu membuat perbedaan yang jelas sambil tetap ingat bahwa asosiasi bukan sebab-akibat?",
};

type LessonCopy = typeof id;

const en: LessonCopy = {
  title: "Associations in Categorical Data with Two-Way Tables",
  eyebrow: "BIVARIATE STATISTICS · HIGH SCHOOL ANIMATED BOOK",
  intro:
    "Categorical data have stories to tell, too! Let’s organize them in a two-way table, compare proportions, and see whether two characteristics appear to be associated.",
  back: "Back to Bivariate Statistics",
  summaryTitle: "Key Takeaways",
  summary:
    "A two-way table summarizes frequencies for two categorical characteristics at once. To read association, compare conditional proportions using the right denominator. Different proportions indicate an association pattern in the data, but do not prove cause and effect.",
  tableIntro:
    "Practice data: exercise and breakfast habits for 80 students. Change the counts to see the totals and proportions update.",
  definitionsTitle: "Explore the table",
  cellCountTitle: "Cell frequency",
  cellCountText:
    "A number inside a cell counts observations that fit both categories, such as students who exercise regularly and eat breakfast regularly.",
  marginalTitle: "Marginal frequency",
  marginalText:
    "Totals at the edges come from adding a row or column. The sum of all cells is the number of observations.",
  conditionalTitle: "Conditional proportion",
  conditionalText:
    "To compare row categories, use the row total as the denominator. Make sure the proportions you compare condition on the same direction.",
  independenceTitle: "When does an association appear?",
  independenceText:
    "If the proportions for a column differ across rows, the two characteristics appear associated in the data. Equal proportions mean no association is visible in this table—not proof that a relationship cannot exist in the population.",
  formulaTitle: "Core formulas",
  visualTitle: "Two-Way Table Lab",
  visualInstructions:
    "Edit cell counts, choose a sample pattern, or press Play to cycle through three patterns. Compare the share of students who eat breakfast regularly in each exercise group; the chart updates live.",
  tableAria:
    "Interactive two-way table about exercise and breakfast habits. Cell frequencies can be edited.",
  rowColumn: "Exercise habit",
  rowActive: "Regular",
  rowOther: "Rarely",
  columnRegular: "Regular breakfast",
  columnRare: "Rare breakfast",
  rowTotal: "Row total",
  columnTotal: "Column total",
  grandTotal: "Grand total",
  adjustCount: "Edit frequency",
  noData: "No data yet",
  rowProportions: "Share with regular breakfast",
  chartDescription:
    "Comparison of the proportion eating breakfast regularly in the regular-exercise and infrequent-exercise groups.",
  chartAxis: "Regular-breakfast proportion",
  patternTitle: "Choose a data pattern",
  positivePattern: "Association appears",
  equalPattern: "Equal proportions",
  negativePattern: "Opposite pattern",
  customPattern: "Your pattern",
  play: "Play patterns",
  pause: "Pause patterns",
  reset: "Reset",
  sameResult:
    "The two group proportions are equal. No association is visible between the categories in this table.",
  differentResult:
    "The proportions differ by {{difference}}. This indicates an association in the observed data, not proof of cause and effect.",
  cautionTitle: "Read with care!",
  caution:
    "Do not compare raw counts when group sizes differ. Use proportions with the right denominator, check the totals, and avoid concluding that one habit causes another.",
  examplesTitle: "Worked Examples",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  questionLabel: "Question",
  discussionLabel: "Step-by-step discussion",
  answerLabel: "Answer and meaning",
  examples: [
    {
      title: "Reading a row proportion",
      prompt:
        "Of the students who exercise regularly, 24 also eat breakfast regularly. If there are 40 students in that group, what percentage eats breakfast regularly?",
      questionMath: "n_{11}=24,\\quad n_{1\\cdot}=40",
      steps: [
        "Identify the group that provides the denominator: students who exercise regularly.",
        "Divide the number who eat breakfast regularly by the total in that group.",
        "Convert the result to a percentage.",
      ],
      math: [
        "n_{1\\cdot}=40",
        "\\frac{24}{40}=0.6",
        "0.6\\times100\\%=60\\%",
      ],
      answerMath: "\\frac{24}{40}\\times100\\%=60\\%",
      conclusion:
        "Sixty percent of students who exercise regularly also eat breakfast regularly. The denominator is the regular-exercise group, not all students.",
    },
    {
      title: "Comparing proportions to spot an association",
      prompt:
        "The table shows that 24 of 40 students who exercise regularly eat breakfast regularly. In the infrequent-exercise group, 12 of 40 eat breakfast regularly. What can we learn from the comparison?",
      questionMath:
        "\\frac{24}{40}=60\\%,\\quad\\frac{12}{40}=30\\%",
      steps: [
        "Calculate the regular-breakfast proportion in the regular-exercise group.",
        "Calculate the proportion in the infrequent-exercise group in the same way.",
        "Compare the proportions using each group's own total.",
        "Describe the association pattern in the data, but do not turn it into a causal claim.",
      ],
      math: [
        "\\frac{24}{40}\\times100\\%=60\\%",
        "\\frac{12}{40}\\times100\\%=30\\%",
        "0.6-0.3=0.3",
        "\\hat{p}_1\\ne\\hat{p}_2",
      ],
      answerMath: "0.6-0.3=0.3",
      conclusion:
        "The regular-breakfast proportion is 30 percentage points higher in the regular-exercise group. The two characteristics appear associated in these practice data, but the table alone does not prove that exercise causes breakfast habits.",
    },
    {
      title: "Comparing expected and observed frequencies",
      prompt:
        "The practice table has 80 students. Forty exercise regularly and 36 eat breakfast regularly. If the characteristics were not associated, what would be the expected count of students who do both? Compare it with the observed count of 24.",
      questionMath:
        "n_{1\\cdot}=40,\\quad n_{\\cdot1}=36,\\quad n=80,\\quad O_{11}=24",
      steps: [
        "Multiply the row total by the column total.",
        "Divide by the grand total to find the expected frequency.",
        "Compare the expected frequency with the observed count.",
        "The difference suggests a pattern to investigate; a statistical test is needed to assess evidence in the population.",
      ],
      math: [
        "E_{11}=\\frac{n_{1\\cdot}n_{\\cdot1}}{n}",
        "E_{11}=\\frac{40\\times36}{80}=18",
        "O_{11}=24\\ne E_{11}=18",
        "O_{11}-E_{11}=6",
      ],
      answerMath: "E_{11}=18,\\quad O_{11}=24",
      conclusion:
        "If there were no association, the expected count would be 18, while 24 students were observed. This difference is worth investigating, but one cell alone is not enough to claim statistical significance.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Quick tip",
  tip:
    "Before dividing, ask: “What proportion, among whom?” That question helps you choose the right denominator. Then compare proportions, not just head counts.",
  outroTitle: "Play with the table!",
  outro:
    "Change the cell counts and watch the proportion bars move. Can you make the proportions equal, then create a clear difference while remembering that association is not causation?",
};

const msMY: LessonCopy = {
  title: "Asosiasi Data Kategori dengan Jadual Dua Hala",
  eyebrow: "STATISTIK BIVARIAT · BUKU ANIMASI SEKOLAH MENENGAH",
  intro:
    "Data kategori pun ada cerita yang menarik! Jom susun dalam jadual dua hala, bandingkan perkadaran dan lihat sama ada dua ciri kelihatan berasosiasi.",
  back: "Kembali ke Statistik Bivariat",
  summaryTitle: "Inti Pati",
  summary:
    "Jadual dua hala merumuskan kekerapan bagi dua ciri kategori serentak. Untuk membaca asosiasi, bandingkan perkadaran bersyarat dengan penyebut yang betul. Perkadaran berbeza menunjukkan corak asosiasi dalam data, tetapi tidak membuktikan sebab dan akibat.",
  tableIntro:
    "Data latihan: tabiat bersenam dan bersarapan bagi 80 orang pelajar. Ubah bilangannya untuk melihat jumlah dan perkadaran dikemas kini.",
  definitionsTitle: "Kenali kandungan jadual",
  cellCountTitle: "Kekerapan sel",
  cellCountText:
    "Angka dalam sel mengira pemerhatian yang memenuhi kedua-dua kategori, contohnya pelajar yang kerap bersenam dan selalu bersarapan.",
  marginalTitle: "Kekerapan marginal",
  marginalText:
    "Jumlah di tepi jadual diperoleh dengan menjumlahkan baris atau lajur. Jumlah semua sel ialah bilangan pemerhatian.",
  conditionalTitle: "Perkadaran bersyarat",
  conditionalText:
    "Untuk membandingkan kategori baris, gunakan jumlah baris sebagai penyebut. Pastikan perkadaran yang dibandingkan menggunakan arah syarat yang sama.",
  independenceTitle: "Bilakah asosiasi kelihatan?",
  independenceText:
    "Jika perkadaran bagi satu lajur berbeza antara baris, kedua-dua ciri kelihatan berasosiasi dalam data. Perkadaran yang sama bermakna tiada asosiasi yang kelihatan dalam jadual ini—bukan bukti bahawa hubungan tidak mungkin wujud dalam populasi.",
  formulaTitle: "Rumus utama",
  visualTitle: "Makmal Jadual Dua Hala",
  visualInstructions:
    "Ubah kekerapan sel, pilih corak contoh atau tekan Main untuk menukar antara tiga corak. Bandingkan bahagian pelajar yang selalu bersarapan dalam setiap kumpulan senaman; carta dikemas kini serta-merta.",
  tableAria:
    "Jadual dua hala interaktif tentang tabiat bersenam dan bersarapan. Kekerapan sel boleh diubah.",
  rowColumn: "Tabiat bersenam",
  rowActive: "Kerap",
  rowOther: "Jarang",
  columnRegular: "Selalu bersarapan",
  columnRare: "Jarang bersarapan",
  rowTotal: "Jumlah baris",
  columnTotal: "Jumlah lajur",
  grandTotal: "Jumlah keseluruhan",
  adjustCount: "Ubah kekerapan",
  noData: "Belum ada data",
  rowProportions: "Bahagian yang selalu bersarapan",
  chartDescription:
    "Perbandingan perkadaran yang selalu bersarapan dalam kumpulan kerap bersenam dan jarang bersenam.",
  chartAxis: "Perkadaran selalu bersarapan",
  patternTitle: "Pilih corak data",
  positivePattern: "Asosiasi kelihatan",
  equalPattern: "Perkadaran sama",
  negativePattern: "Corak bertentangan",
  customPattern: "Corak pilihan anda",
  play: "Mainkan corak",
  pause: "Jeda corak",
  reset: "Tetapkan semula",
  sameResult:
    "Perkadaran kedua-dua kumpulan sama. Tiada asosiasi yang kelihatan antara kategori dalam jadual ini.",
  differentResult:
    "Perkadaran berbeza sebanyak {{difference}}. Ini menunjukkan asosiasi dalam data yang diperhatikan, bukan bukti sebab dan akibat.",
  cautionTitle: "Baca dengan cermat!",
  caution:
    "Jangan bandingkan bilangan mentah jika saiz kumpulan berbeza. Gunakan perkadaran dengan penyebut yang sesuai, semak jumlah data dan elakkan kesimpulan bahawa satu tabiat menyebabkan tabiat yang lain.",
  examplesTitle: "Contoh dan Perbincangan",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  questionLabel: "Soalan",
  discussionLabel: "Perbincangan langkah demi langkah",
  answerLabel: "Jawapan dan makna",
  examples: [
    {
      title: "Membaca satu perkadaran baris",
      prompt:
        "Daripada pelajar yang kerap bersenam, 24 orang juga selalu bersarapan. Jika jumlah pelajar dalam kumpulan itu 40 orang, berapakah peratus yang selalu bersarapan?",
      questionMath: "n_{11}=24,\\quad n_{1\\cdot}=40",
      steps: [
        "Kenal pasti kumpulan yang menjadi penyebut: pelajar yang kerap bersenam.",
        "Bahagikan bilangan yang selalu bersarapan dengan jumlah pelajar dalam kumpulan itu.",
        "Tukarkan hasilnya kepada peratus.",
      ],
      math: [
        "n_{1\\cdot}=40",
        "\\frac{24}{40}=0.6",
        "0.6\\times100\\%=60\\%",
      ],
      answerMath: "\\frac{24}{40}\\times100\\%=60\\%",
      conclusion:
        "Sebanyak 60% pelajar yang kerap bersenam juga selalu bersarapan. Penyebutnya ialah kumpulan yang kerap bersenam, bukan semua pelajar.",
    },
    {
      title: "Membandingkan perkadaran untuk melihat asosiasi",
      prompt:
        "Jadual menunjukkan 24 daripada 40 pelajar yang kerap bersenam selalu bersarapan. Dalam kumpulan yang jarang bersenam, 12 daripada 40 selalu bersarapan. Apakah yang boleh dibaca daripada perbandingan ini?",
      questionMath:
        "\\frac{24}{40}=60\\%,\\quad\\frac{12}{40}=30\\%",
      steps: [
        "Kira perkadaran yang selalu bersarapan dalam kumpulan kerap bersenam.",
        "Kira perkadaran dengan cara yang sama dalam kumpulan jarang bersenam.",
        "Bandingkan perkadaran menggunakan jumlah kumpulan masing-masing.",
        "Rumuskan corak asosiasi dalam data, tetapi jangan jadikannya dakwaan sebab-akibat.",
      ],
      math: [
        "\\frac{24}{40}\\times100\\%=60\\%",
        "\\frac{12}{40}\\times100\\%=30\\%",
        "0.6-0.3=0.3",
        "\\hat{p}_1\\ne\\hat{p}_2",
      ],
      answerMath: "0.6-0.3=0.3",
      conclusion:
        "Perkadaran yang selalu bersarapan adalah 30 mata peratusan lebih tinggi dalam kumpulan yang kerap bersenam. Kedua-dua ciri kelihatan berasosiasi dalam data latihan ini, tetapi jadual sahaja tidak membuktikan senaman menyebabkan tabiat bersarapan.",
    },
    {
      title: "Membandingkan kekerapan jangkaan dan pemerhatian",
      prompt:
        "Jadual latihan mengandungi 80 orang pelajar. Seramai 40 kerap bersenam dan 36 selalu bersarapan. Jika kedua-dua ciri tidak berasosiasi, berapakah bilangan jangkaan pelajar yang melakukan kedua-duanya? Bandingkan dengan bilangan pemerhatian 24.",
      questionMath:
        "n_{1\\cdot}=40,\\quad n_{\\cdot1}=36,\\quad n=80,\\quad O_{11}=24",
      steps: [
        "Darabkan jumlah baris dengan jumlah lajur.",
        "Bahagikan hasil darab itu dengan jumlah keseluruhan untuk mendapatkan kekerapan jangkaan.",
        "Bandingkan kekerapan jangkaan dengan bilangan yang diperhatikan.",
        "Perbezaan memberi petunjuk corak untuk disiasat; ujian statistik diperlukan untuk menilai kekuatan bukti dalam populasi.",
      ],
      math: [
        "E_{11}=\\frac{n_{1\\cdot}n_{\\cdot1}}{n}",
        "E_{11}=\\frac{40\\times36}{80}=18",
        "O_{11}=24\\ne E_{11}=18",
        "O_{11}-E_{11}=6",
      ],
      answerMath: "E_{11}=18,\\quad O_{11}=24",
      conclusion:
        "Jika tiada asosiasi, bilangan jangkaan ialah 18 orang, sedangkan 24 orang diperhatikan. Perbezaan ini wajar disiasat, tetapi satu sel sahaja tidak cukup untuk mendakwa hasil signifikan secara statistik.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Petua pantas",
  tip:
    "Sebelum membahagi, tanya: “Perkadaran siapa dalam kalangan siapa?” Soalan itu membantu memilih penyebut yang tepat. Kemudian bandingkan perkadaran, bukan bilangan orang sahaja.",
  outroTitle: "Jom ubah suai jadual!",
  outro:
    "Cuba ubah angka sel dan perhatikan bar perkadaran bergerak. Bolehkah kamu menyamakan perkadaran, kemudian menghasilkan perbezaan yang jelas sambil mengingati bahawa asosiasi bukan sebab-akibat?",
};

const ja: LessonCopy = {
  title: "2方向表で見るカテゴリーデータの関連",
  eyebrow: "2変量統計 · 高校アニメーション教材",
  intro:
    "カテゴリーで表すデータにも、面白い発見があります！2方向表にまとめ、割合を比べて、2つの特徴に関連が見られるか確かめましょう。",
  back: "2変量統計に戻る",
  summaryTitle: "要点まとめ",
  summary:
    "2方向表は、2つのカテゴリ変数の度数を同時にまとめます。関連を調べるには、適切な分母で条件付き割合を比べます。割合が異なればデータに関連のパターンが見られますが、因果関係の証明にはなりません。",
  tableIntro:
    "練習データ：80人の生徒の運動習慣と朝食習慣です。数を変えると、合計と割合も更新されます。",
  definitionsTitle: "表の中身を確認",
  cellCountTitle: "セル度数",
  cellCountText:
    "セルの数は、両方のカテゴリーに当てはまるデータ数です。たとえば、定期的に運動し、いつも朝食を食べる生徒の人数です。",
  marginalTitle: "周辺度数",
  marginalText:
    "表の端にある合計は、行または列を足して求めます。すべてのセルの合計が観測数です。",
  conditionalTitle: "条件付き割合",
  conditionalText:
    "行カテゴリーを比べるときは、行合計を分母にします。同じ条件の向きで計算した割合どうしを比べましょう。",
  independenceTitle: "どんなときに関連が見える？",
  independenceText:
    "列の割合が行によって異なると、データ上で2つの特徴に関連が見られます。割合が同じならこの表では関連が見えませんが、母集団に関係があり得ないと証明されたわけではありません。",
  formulaTitle: "基本の式",
  visualTitle: "2方向表ラボ",
  visualInstructions:
    "セルの度数を編集するか、例のパターンを選びます。「再生」を押すと3つのパターンが切り替わります。各運動グループで朝食を食べる生徒の割合を比べると、図もすぐに変わります。",
  tableAria:
    "運動習慣と朝食習慣のインタラクティブな2方向表。セル度数を編集できます。",
  rowColumn: "運動習慣",
  rowActive: "定期的",
  rowOther: "少ない",
  columnRegular: "朝食を食べる",
  columnRare: "朝食は少ない",
  rowTotal: "行合計",
  columnTotal: "列合計",
  grandTotal: "総数",
  adjustCount: "度数を変更",
  noData: "データがありません",
  rowProportions: "朝食を食べる割合",
  chartDescription:
    "定期的に運動するグループとあまり運動しないグループの朝食習慣の割合を比較します。",
  chartAxis: "朝食を食べる割合",
  patternTitle: "データパターンを選ぶ",
  positivePattern: "関連が見える",
  equalPattern: "割合が同じ",
  negativePattern: "逆のパターン",
  customPattern: "自分のパターン",
  play: "パターンを再生",
  pause: "一時停止",
  reset: "リセット",
  sameResult:
    "2つのグループの割合は同じです。この表ではカテゴリー間の関連は見られません。",
  differentResult:
    "割合の差は{{difference}}です。これは観測データの関連を示しますが、因果関係の証明ではありません。",
  cautionTitle: "読み違いに注意！",
  caution:
    "グループの人数が違うときは、単純な人数だけを比べないでください。適切な分母で割合を使い、合計を確かめ、片方の習慣がもう片方を引き起こすと決めつけないようにしましょう。",
  examplesTitle: "例題と解説",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  questionLabel: "問題",
  discussionLabel: "段階ごとの解説",
  answerLabel: "答えと意味",
  examples: [
    {
      title: "行の割合を読む",
      prompt:
        "定期的に運動する生徒のうち、24人はいつも朝食を食べています。そのグループが40人なら、朝食を食べる生徒は何パーセントですか。",
      questionMath: "n_{11}=24,\\quad n_{1\\cdot}=40",
      steps: [
        "分母になるグループ、つまり定期的に運動する生徒を確認します。",
        "朝食を食べる人数を、そのグループ全体の人数で割ります。",
        "結果をパーセントに直します。",
      ],
      math: [
        "n_{1\\cdot}=40",
        "\\frac{24}{40}=0.6",
        "0.6\\times100\\%=60\\%",
      ],
      answerMath: "\\frac{24}{40}\\times100\\%=60\\%",
      conclusion:
        "定期的に運動する生徒の60%が、いつも朝食を食べています。分母は全生徒ではなく、定期的に運動するグループです。",
    },
    {
      title: "割合を比べて関連を見つける",
      prompt:
        "表では、定期的に運動する生徒40人のうち24人がいつも朝食を食べています。運動が少ないグループでは40人のうち12人です。この比較から何が分かりますか。",
      questionMath:
        "\\frac{24}{40}=60\\%,\\quad\\frac{12}{40}=30\\%",
      steps: [
        "定期的に運動するグループの朝食割合を計算します。",
        "運動が少ないグループについても同じ方法で計算します。",
        "各グループの合計を分母にした割合を比べます。",
        "データに見られる関連を述べますが、因果関係の主張にはしません。",
      ],
      math: [
        "\\frac{24}{40}\\times100\\%=60\\%",
        "\\frac{12}{40}\\times100\\%=30\\%",
        "0.6-0.3=0.3",
        "\\hat{p}_1\\ne\\hat{p}_2",
      ],
      answerMath: "0.6-0.3=0.3",
      conclusion:
        "定期的に運動するグループでは、朝食を食べる割合が30パーセントポイント高くなっています。この練習データでは2つの特徴に関連が見られますが、運動が朝食習慣を引き起こす証明ではありません。",
    },
    {
      title: "期待度数と観測度数を比べる",
      prompt:
        "練習表には80人います。40人が定期的に運動し、36人がいつも朝食を食べます。2つの特徴に関連がないとしたとき、両方に当てはまる人数の期待度数はいくつですか。観測度数24と比べましょう。",
      questionMath:
        "n_{1\\cdot}=40,\\quad n_{\\cdot1}=36,\\quad n=80,\\quad O_{11}=24",
      steps: [
        "行合計と列合計を掛けます。",
        "その積を総数で割り、期待度数を求めます。",
        "期待度数と観測度数を比べます。",
        "差は表のパターンを調べる手掛かりです。母集団の証拠を評価するには統計的検定が必要です。",
      ],
      math: [
        "E_{11}=\\frac{n_{1\\cdot}n_{\\cdot1}}{n}",
        "E_{11}=\\frac{40\\times36}{80}=18",
        "O_{11}=24\\ne E_{11}=18",
        "O_{11}-E_{11}=6",
      ],
      answerMath: "E_{11}=18,\\quad O_{11}=24",
      conclusion:
        "関連がなければ期待度数は18人ですが、実際には24人でした。この差は調べる価値がありますが、1つのセルだけで統計的に有意とは言えません。",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "コツ",
  tip:
    "割り算の前に「誰の割合を、誰の中で見るの？」と考えましょう。分母を正しく選びやすくなります。その後は人数だけでなく割合を比べます。",
  outroTitle: "表を動かしてみよう！",
  outro:
    "セルの数を変えて、割合の棒が動く様子を見ましょう。割合を同じにしたり、差をはっきりさせたりしながら、関連と因果を区別できますか。",
};

const zhCN: LessonCopy = {
  title: "用双向表分析分类数据的关联",
  eyebrow: "双变量统计 · 高中动画教材",
  intro:
    "分类数据也藏着有趣的信息！让我们用双向表整理数据、比较比例，并看看两个特征是否表现出关联。",
  back: "返回双变量统计",
  summaryTitle: "核心要点",
  summary:
    "双向表同时汇总两个分类特征的频数。分析关联时，要用合适的分母比较条件比例。比例不同表示数据中出现了关联模式，但不能证明因果关系。",
  tableIntro:
    "练习数据：80名学生的运动和早餐习惯。修改频数，观察总数和比例如何同步变化。",
  definitionsTitle: "认识表格内容",
  cellCountTitle: "单元格频数",
  cellCountText:
    "单元格中的数字统计同时符合两个类别的数据，例如经常运动并经常吃早餐的学生人数。",
  marginalTitle: "边际频数",
  marginalText:
    "表格边缘的合计由行或列相加得到。所有单元格之和就是观察总数。",
  conditionalTitle: "条件比例",
  conditionalText:
    "比较行类别时，用该行合计作分母。要确保比较的比例采用相同方向的条件。",
  independenceTitle: "什么时候能看出关联？",
  independenceText:
    "如果某一列的比例在不同行之间不同，两个特征在数据中就表现出关联。比例相同表示这张表中没有观察到关联，但不能证明总体中绝不可能存在关系。",
  formulaTitle: "核心公式",
  visualTitle: "双向表实验室",
  visualInstructions:
    "修改单元格频数、选择示例模式，或点击“播放”轮换三种模式。比较不同运动组中经常吃早餐的比例，图表会实时更新。",
  tableAria:
    "关于运动和早餐习惯的交互式双向表，可以编辑单元格频数。",
  rowColumn: "运动习惯",
  rowActive: "经常",
  rowOther: "较少",
  columnRegular: "经常吃早餐",
  columnRare: "较少吃早餐",
  rowTotal: "行合计",
  columnTotal: "列合计",
  grandTotal: "总数",
  adjustCount: "修改频数",
  noData: "暂无数据",
  rowProportions: "经常吃早餐的比例",
  chartDescription:
    "比较经常运动组和较少运动组中经常吃早餐的比例。",
  chartAxis: "经常吃早餐的比例",
  patternTitle: "选择数据模式",
  positivePattern: "呈现关联",
  equalPattern: "比例相同",
  negativePattern: "相反模式",
  customPattern: "自定义模式",
  play: "播放模式",
  pause: "暂停模式",
  reset: "重置",
  sameResult:
    "两组比例相同。这张表中没有观察到类别之间的关联。",
  differentResult:
    "比例相差{{difference}}。这表示观察数据中存在关联，不是因果关系的证明。",
  cautionTitle: "小心解读！",
  caution:
    "如果组别人数不同，不要直接比较人数。要使用分母合适的比例，检查总数，并避免断言一种习惯导致另一种习惯。",
  examplesTitle: "例题与解析",
  easyLabel: "简单",
  mediumLabel: "中等",
  hardLabel: "困难",
  questionLabel: "题目",
  discussionLabel: "分步解析",
  answerLabel: "答案与含义",
  examples: [
    {
      title: "读取一行中的比例",
      prompt:
        "在经常运动的学生中，有24人也经常吃早餐。如果这一组共有40人，经常吃早餐的学生占百分之几？",
      questionMath: "n_{11}=24,\\quad n_{1\\cdot}=40",
      steps: [
        "确定分母所属的组别：经常运动的学生。",
        "用经常吃早餐的人数除以该组总人数。",
        "把结果换算成百分数。",
      ],
      math: [
        "n_{1\\cdot}=40",
        "\\frac{24}{40}=0.6",
        "0.6\\times100\\%=60\\%",
      ],
      answerMath: "\\frac{24}{40}\\times100\\%=60\\%",
      conclusion:
        "经常运动的学生中，有60%也经常吃早餐。分母是经常运动组，而不是全体学生。",
    },
    {
      title: "比较比例来判断关联",
      prompt:
        "表中，经常运动的40名学生有24人经常吃早餐。在较少运动组中，40人有12人经常吃早餐。比较后能读出什么？",
      questionMath:
        "\\frac{24}{40}=60\\%,\\quad\\frac{12}{40}=30\\%",
      steps: [
        "计算经常运动组中经常吃早餐的比例。",
        "用同样的方法计算较少运动组的比例。",
        "使用各组自己的总人数作分母来比较比例。",
        "描述数据中的关联模式，但不要把它说成因果关系。",
      ],
      math: [
        "\\frac{24}{40}\\times100\\%=60\\%",
        "\\frac{12}{40}\\times100\\%=30\\%",
        "0.6-0.3=0.3",
        "\\hat{p}_1\\ne\\hat{p}_2",
      ],
      answerMath: "0.6-0.3=0.3",
      conclusion:
        "经常运动组中经常吃早餐的比例高出30个百分点。这些练习数据呈现出两个特征之间的关联，但表格本身不能证明运动导致了早餐习惯。",
    },
    {
      title: "比较期望频数与观察频数",
      prompt:
        "练习表共有80名学生，其中40人经常运动，36人经常吃早餐。如果两个特征没有关联，同时符合这两项的学生期望人数是多少？请与观察到的24人比较。",
      questionMath:
        "n_{1\\cdot}=40,\\quad n_{\\cdot1}=36,\\quad n=80,\\quad O_{11}=24",
      steps: [
        "将行合计与列合计相乘。",
        "用乘积除以总人数，得到期望频数。",
        "比较期望频数和观察频数。",
        "差异提示我们进一步检查模式；要评估总体证据，还需要统计检验。",
      ],
      math: [
        "E_{11}=\\frac{n_{1\\cdot}n_{\\cdot1}}{n}",
        "E_{11}=\\frac{40\\times36}{80}=18",
        "O_{11}=24\\ne E_{11}=18",
        "O_{11}-E_{11}=6",
      ],
      answerMath: "E_{11}=18,\\quad O_{11}=24",
      conclusion:
        "如果没有关联，期望人数为18，实际观察到24人。这个差异值得进一步检查，但单个单元格不足以证明结果具有统计显著性。",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "小窍门",
  tip:
    "除法前先问：“谁的比例，是在谁当中计算？”这有助于选对分母。接着比较比例，而不只是人数。",
  outroTitle: "动手调整表格吧！",
  outro:
    "修改单元格数字，观察比例条移动。你能让比例相同，再制造明显差异，同时记住关联不等于因果吗？",
};

const ru: LessonCopy = {
  title: "Связь категориальных данных в таблице сопряжённости",
  eyebrow: "ДВУМЕРНАЯ СТАТИСТИКА · АНИМИРОВАННЫЙ УЧЕБНИК ДЛЯ СТАРШЕЙ ШКОЛЫ",
  intro:
    "Категориальные данные тоже рассказывают интересные истории! Составим таблицу сопряжённости, сравним доли и проверим, есть ли связь между двумя признаками.",
  back: "Назад к двумерной статистике",
  summaryTitle: "Главное",
  summary:
    "Таблица сопряжённости одновременно суммирует частоты для двух категориальных признаков. Чтобы оценить связь, сравнивайте условные доли с правильным знаменателем. Различие долей указывает на связь в данных, но не доказывает причинность.",
  tableIntro:
    "Учебные данные: привычки к физической активности и завтраку у 80 учащихся. Меняйте числа и наблюдайте, как обновляются суммы и доли.",
  definitionsTitle: "Изучаем таблицу",
  cellCountTitle: "Частота в ячейке",
  cellCountText:
    "Число в ячейке показывает количество наблюдений, подходящих сразу к двум категориям, например учащихся, которые регулярно занимаются спортом и завтракают.",
  marginalTitle: "Маргинальная частота",
  marginalText:
    "Итоги по краям таблицы получают сложением строки или столбца. Сумма всех ячеек равна числу наблюдений.",
  conditionalTitle: "Условная доля",
  conditionalText:
    "Для сравнения категорий строк используйте итог строки в качестве знаменателя. Сравниваемые доли должны быть рассчитаны при одинаковом условии.",
  independenceTitle: "Когда видна связь?",
  independenceText:
    "Если доли в столбце различаются между строками, в данных видна связь между признаками. Равные доли означают, что в этой таблице связь не наблюдается, но не доказывают, что её не может быть в генеральной совокупности.",
  formulaTitle: "Основные формулы",
  visualTitle: "Лаборатория таблиц сопряжённости",
  visualInstructions:
    "Изменяйте частоты в ячейках, выбирайте пример или нажмите «Пуск», чтобы переключаться между тремя схемами. Сравните доли учащихся, которые регулярно завтракают, в каждой группе активности; диаграмма обновляется сразу.",
  tableAria:
    "Интерактивная таблица сопряжённости привычек к физической активности и завтраку. Частоты в ячейках можно менять.",
  rowColumn: "Физическая активность",
  rowActive: "Регулярно",
  rowOther: "Редко",
  columnRegular: "Регулярно завтракают",
  columnRare: "Редко завтракают",
  rowTotal: "Итог строки",
  columnTotal: "Итог столбца",
  grandTotal: "Общий итог",
  adjustCount: "Изменить частоту",
  noData: "Данных пока нет",
  rowProportions: "Доля регулярно завтракающих",
  chartDescription:
    "Сравнение долей регулярно завтракающих в группах с регулярной и редкой физической активностью.",
  chartAxis: "Доля регулярно завтракающих",
  patternTitle: "Выберите схему данных",
  positivePattern: "Видна связь",
  equalPattern: "Доли равны",
  negativePattern: "Обратная схема",
  customPattern: "Своя схема",
  play: "Запустить схемы",
  pause: "Приостановить",
  reset: "Сбросить",
  sameResult:
    "Доли в обеих группах равны. В этой таблице связь между категориями не наблюдается.",
  differentResult:
    "Доли различаются на {{difference}}. Это указывает на связь в наблюдаемых данных, но не доказывает причинность.",
  cautionTitle: "Будьте внимательны!",
  caution:
    "Не сравнивайте простые количества, если размеры групп различаются. Используйте доли с подходящим знаменателем, проверяйте итоги и не делайте вывод, что одна привычка вызывает другую.",
  examplesTitle: "Примеры с решениями",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  questionLabel: "Задание",
  discussionLabel: "Решение по шагам",
  answerLabel: "Ответ и смысл",
  examples: [
    {
      title: "Чтение доли в строке",
      prompt:
        "Среди учащихся, которые регулярно занимаются спортом, 24 человека также регулярно завтракают. Если в этой группе 40 человек, какой процент регулярно завтракает?",
      questionMath: "n_{11}=24,\\quad n_{1\\cdot}=40",
      steps: [
        "Определите группу для знаменателя: учащиеся, регулярно занимающиеся спортом.",
        "Разделите число регулярно завтракающих на размер этой группы.",
        "Переведите результат в проценты.",
      ],
      math: [
        "n_{1\\cdot}=40",
        "\\frac{24}{40}=0.6",
        "0.6\\times100\\%=60\\%",
      ],
      answerMath: "\\frac{24}{40}\\times100\\%=60\\%",
      conclusion:
        "60% учащихся, регулярно занимающихся спортом, также регулярно завтракают. Знаменатель — группа регулярно занимающихся, а не все учащиеся.",
    },
    {
      title: "Сравнение долей для обнаружения связи",
      prompt:
        "В таблице указано: 24 из 40 регулярно занимающихся спортом учащихся регулярно завтракают. В группе с редкой физической активностью таких 12 из 40. Что показывает сравнение?",
      questionMath:
        "\\frac{24}{40}=60\\%,\\quad\\frac{12}{40}=30\\%",
      steps: [
        "Вычислите долю регулярно завтракающих в группе с регулярной физической активностью.",
        "Таким же способом вычислите долю в группе с редкой активностью.",
        "Сравните доли, используя размер каждой группы.",
        "Опишите связь в данных, но не превращайте её в причинное утверждение.",
      ],
      math: [
        "\\frac{24}{40}\\times100\\%=60\\%",
        "\\frac{12}{40}\\times100\\%=30\\%",
        "0.6-0.3=0.3",
        "\\hat{p}_1\\ne\\hat{p}_2",
      ],
      answerMath: "0.6-0.3=0.3",
      conclusion:
        "Доля регулярно завтракающих в группе с регулярной физической активностью выше на 30 процентных пунктов. В этих учебных данных признаки связаны, но таблица сама по себе не доказывает, что спорт вызывает привычку завтракать.",
    },
    {
      title: "Сравнение ожидаемой и наблюдаемой частот",
      prompt:
        "В учебной таблице 80 учащихся. 40 регулярно занимаются спортом, а 36 регулярно завтракают. Если связи между признаками нет, какова ожидаемая численность учащихся, которым подходят оба признака? Сравните её с наблюдаемым числом 24.",
      questionMath:
        "n_{1\\cdot}=40,\\quad n_{\\cdot1}=36,\\quad n=80,\\quad O_{11}=24",
      steps: [
        "Перемножьте итог строки и итог столбца.",
        "Разделите произведение на общее число учащихся, чтобы получить ожидаемую частоту.",
        "Сравните ожидаемую частоту с наблюдаемым числом.",
        "Различие подсказывает, что закономерность стоит изучить; для оценки доказательств в популяции нужен статистический тест.",
      ],
      math: [
        "E_{11}=\\frac{n_{1\\cdot}n_{\\cdot1}}{n}",
        "E_{11}=\\frac{40\\times36}{80}=18",
        "O_{11}=24\\ne E_{11}=18",
        "O_{11}-E_{11}=6",
      ],
      answerMath: "E_{11}=18,\\quad O_{11}=24",
      conclusion:
        "При отсутствии связи ожидаемая частота равна 18, а наблюдаемая — 24. Различие заслуживает внимания, но одной ячейки недостаточно, чтобы утверждать статистическую значимость.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Полезный совет",
  tip:
    "Перед делением спросите себя: «Чью долю среди кого я ищу?» Так проще выбрать верный знаменатель. Затем сравнивайте доли, а не только количество человек.",
  outroTitle: "Поиграйте с таблицей!",
  outro:
    "Меняйте числа в ячейках и наблюдайте за столбцами долей. Получится сделать доли равными, а затем создать заметное различие, помня, что связь не равна причинности?",
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, LessonCopy>;

const numberLocales: Record<Language, string> = {
  id: "id-ID",
  en: "en-US",
  "ms-MY": "ms-MY",
  ja: "ja-JP",
  "zh-CN": "zh-CN",
  ru: "ru-RU",
};

const localizeFormula = (formula: string, language: Language) =>
  language === "id" || language === "ru"
    ? formula.replace(/(\d)\.(\d)/g, "$1{,}$2")
    : formula;

const formatPercent = (value: number, language: Language) =>
  new Intl.NumberFormat(numberLocales[language], {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(value);

type TableCounts = [[number, number], [number, number]];
type Pattern = "associated" | "equal" | "reversed";

const PATTERN_ORDER: Pattern[] = ["associated", "equal", "reversed"];
const PATTERN_COUNTS: Record<Pattern, TableCounts> = {
  associated: [[24, 16], [12, 28]],
  equal: [[18, 22], [18, 22]],
  reversed: [[12, 28], [24, 16]],
};

const cloneCounts = (counts: TableCounts): TableCounts => [
  [counts[0][0], counts[0][1]],
  [counts[1][0], counts[1][1]],
];

const difficultyStyles = [
  "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
  "border-amber-300/25 bg-amber-300/10 text-amber-100",
  "border-rose-300/25 bg-rose-300/10 text-rose-100",
];

const TwoWayTableLab = ({
  copy,
  language,
}: {
  copy: LessonCopy;
  language: Language;
}) => {
  const [counts, setCounts] = useState<TableCounts>(() => cloneCounts(PATTERN_COUNTS.associated));
  const [activePattern, setActivePattern] = useState<Pattern | "custom">("associated");
  const [patternIndex, setPatternIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setInterval(() => {
      setPatternIndex((current) => (current + 1) % PATTERN_ORDER.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;
    const pattern = PATTERN_ORDER[patternIndex];
    setCounts(cloneCounts(PATTERN_COUNTS[pattern]));
    setActivePattern(pattern);
  }, [isPlaying, patternIndex]);

  const rowTotals: [number, number] = [
    counts[0][0] + counts[0][1],
    counts[1][0] + counts[1][1],
  ];
  const columnTotals: [number, number] = [
    counts[0][0] + counts[1][0],
    counts[0][1] + counts[1][1],
  ];
  const grandTotal = rowTotals[0] + rowTotals[1];
  const rowProportions: [number | null, number | null] = [
    rowTotals[0] === 0 ? null : counts[0][0] / rowTotals[0],
    rowTotals[1] === 0 ? null : counts[1][0] / rowTotals[1],
  ];
  const proportionDifference =
    rowProportions[0] === null || rowProportions[1] === null
      ? null
      : Math.abs(rowProportions[0] - rowProportions[1]);
  const resultText =
    proportionDifference === null
      ? copy.noData
      : proportionDifference < 1e-12
        ? copy.sameResult
        : copy.differentResult.replace(
            "{{difference}}",
            formatPercent(proportionDifference, language),
          );
  const rowNames = [copy.rowActive, copy.rowOther] as const;
  const columnNames = [copy.columnRegular, copy.columnRare] as const;

  const setCell = (row: 0 | 1, column: 0 | 1, value: number) => {
    setCounts((current) => {
      const next: TableCounts = [
        [current[0][0], current[0][1]],
        [current[1][0], current[1][1]],
      ];
      next[row][column] = Math.max(0, Math.floor(value));
      return next;
    });
    setActivePattern("custom");
    setIsPlaying(false);
  };

  const applyPattern = (pattern: Pattern) => {
    setCounts(cloneCounts(PATTERN_COUNTS[pattern]));
    setActivePattern(pattern);
    setPatternIndex(PATTERN_ORDER.indexOf(pattern));
    setIsPlaying(false);
  };

  const reset = () => {
    setCounts(cloneCounts(PATTERN_COUNTS.associated));
    setActivePattern("associated");
    setPatternIndex(0);
    setIsPlaying(false);
  };

  const barWidth = (proportion: number | null) =>
    proportion === null ? 0 : Math.max(0, proportion * 220);

  return (
    <section className="overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-900 shadow-xl">
      <div className="border-b border-white/10 p-5 sm:p-6">
        <div className="mb-2 flex items-center gap-2 text-cyan-100">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-display text-xl font-black sm:text-2xl">{copy.visualTitle}</h2>
        </div>
        <p className="max-w-3xl text-sm leading-6 text-slate-300">{copy.visualInstructions}</p>
        <p className="mt-2 text-xs leading-5 text-indigo-200">{copy.tableIntro}</p>
      </div>

      <div className="grid gap-5 p-4 sm:p-6">
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/50">
          <table aria-label={copy.tableAria} className="w-full min-w-[680px] border-collapse text-center text-sm">
            <caption className="caption-bottom px-3 py-2 text-right text-xs text-slate-300">
              {copy.grandTotal}: <strong className="text-white">{grandTotal}</strong>
            </caption>
            <thead>
              <tr className="bg-white/5 text-cyan-100">
                <th scope="col" className="p-3 text-left">{copy.rowColumn}</th>
                {columnNames.map((name) => (
                  <th scope="col" key={name} className="p-3">{name}</th>
                ))}
                <th scope="col" className="p-3">{copy.rowTotal}</th>
              </tr>
            </thead>
            <tbody>
              {([0, 1] as const).map((rowIndex) => (
                <tr key={rowIndex} className="border-t border-white/10">
                  <th scope="row" className="p-3 text-left font-bold text-slate-200">
                    {rowNames[rowIndex]}
                  </th>
                  {([0, 1] as const).map((columnIndex) => (
                    <td key={columnIndex} className="p-2">
                      <input
                        type="number"
                        min="0"
                        step="1"
                        inputMode="numeric"
                        value={counts[rowIndex][columnIndex]}
                        aria-label={`${copy.adjustCount}: ${rowNames[rowIndex]}, ${columnNames[columnIndex]}`}
                        onChange={(event) => {
                          const value = Number(event.currentTarget.value);
                          setCell(rowIndex, columnIndex, Number.isFinite(value) ? value : 0);
                        }}
                        className="w-24 rounded-lg border border-cyan-300/20 bg-slate-900 px-2 py-2 text-center font-bold text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
                      />
                    </td>
                  ))}
                  <td className="p-3 font-black text-cyan-100">{rowTotals[rowIndex]}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-white/15 bg-white/5 font-black text-amber-100">
                <th scope="row" className="p-3 text-left">{copy.columnTotal}</th>
                {columnTotals.map((total, index) => (
                  <td key={index} className="p-3">{total}</td>
                ))}
                <td className="p-3 text-white">{grandTotal}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-3">
            <div className="rounded-2xl border border-indigo-300/20 bg-indigo-400/10 p-4">
              <h3 className="mb-2 font-bold text-indigo-100">{copy.formulaTitle}</h3>
              <div className="overflow-x-auto text-center text-white">
                <BlockMath math="P(B\\mid A)=\\frac{n(A\\cap B)}{n(A)}" />
                <BlockMath math="E_{ij}=\\frac{n_{i\\cdot}n_{\\cdot j}}{n}" />
              </div>
            </div>
            <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4">
              <h3 className="mb-3 font-bold text-cyan-100">{copy.rowProportions}</h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {rowNames.map((name, rowIndex) => (
                  <div key={name} className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-300">{name}</p>
                    <p className="mt-1 text-2xl font-black text-white">
                      {rowProportions[rowIndex] === null
                        ? copy.noData
                        : formatPercent(rowProportions[rowIndex], language)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="overflow-hidden rounded-2xl border border-violet-300/20 bg-[#07101f] p-3">
              <svg
                viewBox="0 0 500 205"
                role="img"
                aria-label={copy.chartDescription}
                className="w-full"
              >
                <rect x="1" y="1" width="498" height="203" rx="18" fill="#0b1730" />
                <text x="20" y="30" fill="#c4b5fd" fontSize="13" fontWeight="700">
                  {copy.chartAxis}
                </text>
                <path d="M155 48 L155 174" stroke="#64748b" strokeWidth="2" />
                <path d="M155 174 L415 174" stroke="#64748b" strokeWidth="2" />
                {[0, 0.5, 1].map((fraction) => {
                  const x = 155 + fraction * 220;
                  return (
                    <g key={fraction}>
                      <path d={`M${x} 50 L${x} 174`} stroke="#334155" strokeDasharray="3 5" />
                      <text x={x} y="192" textAnchor="middle" fill="#94a3b8" fontSize="11">
                        {formatPercent(fraction, language)}
                      </text>
                    </g>
                  );
                })}
                <text x="12" y="91" fill="#cffafe" fontSize="12" fontWeight="700">
                  {rowNames[0]}
                </text>
                <text x="12" y="151" fill="#ddd6fe" fontSize="12" fontWeight="700">
                  {rowNames[1]}
                </text>
                <rect x="155" y="69" width="220" height="28" rx="14" fill="#164e63" />
                <rect
                  x="155"
                  y="69"
                  width={barWidth(rowProportions[0])}
                  height="28"
                  rx="14"
                  fill="#22d3ee"
                  className="transition-all duration-700"
                />
                <rect x="155" y="129" width="220" height="28" rx="14" fill="#4c1d95" />
                <rect
                  x="155"
                  y="129"
                  width={barWidth(rowProportions[1])}
                  height="28"
                  rx="14"
                  fill="#c4b5fd"
                  className="transition-all duration-700"
                />
                {rowProportions.map((proportion, index) => {
                  const centerX = 155 + barWidth(proportion);
                  const centerY = index === 0 ? 83 : 143;
                  return proportion === null ? null : (
                    <g
                      key={index}
                      transform={`translate(${centerX}, ${centerY})`}
                      className="transition-all duration-700"
                    >
                      <circle r="13" fill={index === 0 ? "#facc15" : "#fb923c"} />
                      <circle cx="-4" cy="-2" r="1.5" fill="#172033" />
                      <circle cx="4" cy="-2" r="1.5" fill="#172033" />
                      <path d="M-4 4 Q0 8 4 4" fill="none" stroke="#172033" strokeWidth="1.5" strokeLinecap="round" />
                    </g>
                  );
                })}
                <text x="390" y="88" fill="#ecfeff" fontSize="12" fontWeight="700">
                  {rowProportions[0] === null ? "—" : formatPercent(rowProportions[0], language)}
                </text>
                <text x="390" y="148" fill="#f5f3ff" fontSize="12" fontWeight="700">
                  {rowProportions[1] === null ? "—" : formatPercent(rowProportions[1], language)}
                </text>
              </svg>
            </div>
            <p className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4 text-sm leading-6 text-emerald-50" aria-live="polite">
              {resultText}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-fuchsia-300/20 bg-fuchsia-400/10 p-4">
          <p className="mb-2 text-xs font-black uppercase tracking-wider text-fuchsia-100">
            {copy.patternTitle}
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            {([
              ["associated", copy.positivePattern],
              ["equal", copy.equalPattern],
              ["reversed", copy.negativePattern],
            ] as const).map(([pattern, label]) => (
              <button
                key={pattern}
                type="button"
                aria-pressed={activePattern === pattern}
                onClick={() => applyPattern(pattern)}
                className={`rounded-xl border px-3 py-2 text-sm font-bold transition ${
                  activePattern === pattern
                    ? "border-fuchsia-200/50 bg-fuchsia-300/20 text-white"
                    : "border-white/10 bg-slate-950/30 text-slate-300 hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {activePattern === "custom" && (
            <p className="mt-2 text-xs text-fuchsia-100">{copy.customPattern}</p>
          )}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              aria-label={isPlaying ? copy.pause : copy.play}
              aria-pressed={isPlaying}
              onClick={() => setIsPlaying((playing) => !playing)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500/20 px-3 py-2.5 text-xs font-bold text-cyan-100 ring-1 ring-cyan-300/25 transition hover:bg-cyan-500/30 sm:text-sm"
            >
              {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              {isPlaying ? copy.pause : copy.play}
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-3 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {copy.reset}
            </button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <article className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4">
            <h3 className="mb-2 font-bold text-cyan-100">{copy.cellCountTitle}</h3>
            <p className="text-sm leading-6 text-slate-200">{copy.cellCountText}</p>
          </article>
          <article className="rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4">
            <h3 className="mb-2 font-bold text-amber-100">{copy.marginalTitle}</h3>
            <p className="text-sm leading-6 text-slate-200">{copy.marginalText}</p>
          </article>
          <article className="rounded-2xl border border-indigo-300/20 bg-indigo-400/10 p-4">
            <h3 className="mb-2 font-bold text-indigo-100">{copy.conditionalTitle}</h3>
            <p className="text-sm leading-6 text-slate-200">{copy.conditionalText}</p>
          </article>
        </div>

        <div className="rounded-2xl border border-rose-300/20 bg-rose-400/10 p-4">
          <h3 className="mb-2 font-bold text-rose-100">{copy.independenceTitle}</h3>
          <p className="text-sm leading-6 text-slate-200">{copy.independenceText}</p>
        </div>
        <div className="rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4">
          <h3 className="mb-2 font-bold text-amber-100">{copy.cautionTitle}</h3>
          <p className="text-sm leading-6 text-slate-200">{copy.caution}</p>
        </div>
      </div>
    </section>
  );
};

const ExampleCard = ({
  copy,
  index,
  level,
  language,
}: {
  copy: LessonCopy;
  index: number;
  level: string;
  language: Language;
}) => {
  const example = copy.examples[index];
  return (
    <article className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 shadow-lg">
      <div className="border-b border-white/10 bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 p-4 sm:p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-3 py-1 text-xs font-black ${difficultyStyles[index]}`}>
            {level}
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
            {copy.examplesTitle} {index + 1}
          </span>
        </div>
        <h3 className="text-lg font-black text-white sm:text-xl">{example.title}</h3>
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <div className="rounded-2xl border border-blue-300/15 bg-blue-400/5 p-4">
          <p className="mb-2 text-xs font-black uppercase tracking-wider text-blue-200">
            {copy.questionLabel}
          </p>
          <p className="text-sm leading-6 text-slate-200">{example.prompt}</p>
          <div className="mt-3 overflow-x-auto rounded-xl border border-blue-300/15 bg-blue-400/5 px-2 py-1 text-center text-blue-50">
            <BlockMath math={localizeFormula(example.questionMath, language)} />
          </div>
        </div>
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-wider text-cyan-200">
            {copy.discussionLabel}
          </p>
          <ol className="space-y-3">
            {example.steps.map((step, stepIndex) => (
              <li key={`${example.title}-${stepIndex}`} className="flex gap-3 text-sm leading-6 text-slate-300">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-300/15 text-xs font-black text-cyan-100">
                  {stepIndex + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p>{step}</p>
                  <div className="mt-2 overflow-x-auto rounded-xl border border-cyan-300/15 bg-cyan-300/5 px-2 py-1 text-center text-slate-100">
                    <BlockMath math={localizeFormula(example.math[stepIndex], language)} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4">
          <p className="mb-1 text-xs font-black uppercase tracking-wider text-emerald-200">
            {copy.answerLabel}
          </p>
          <div className="mb-2 overflow-x-auto text-emerald-50">
            <BlockMath math={localizeFormula(example.answerMath, language)} />
          </div>
          <p className="text-sm leading-6 text-emerald-50">{example.conclusion}</p>
        </div>
      </div>
    </article>
  );
};

const SmaBivariatTabelDuaArahPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);
  const levels = [copy.easyLabel, copy.mediumLabel, copy.hardLabel];

  return (
    <div className="animation-submaterial-route sma-statistika-route relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/statistika-data-bivariat" />
      <main className="relative z-10 mx-auto w-full max-w-5xl space-y-6 px-4 pb-14 pt-20 sm:px-6">
        <header className="relative overflow-hidden rounded-3xl border border-indigo-300/20 bg-gradient-to-br from-indigo-950/90 via-slate-900/90 to-cyan-950/80 p-5 shadow-2xl shadow-indigo-950/30 sm:p-8">
          <div className="absolute -right-8 -top-10 opacity-20" aria-hidden="true">
            <svg viewBox="0 0 180 140" className="w-44">
              <path d="M15 120 L15 18 M15 120 L165 120" stroke="#67e8f9" strokeWidth="3" />
              <rect x="34" y="68" width="26" height="52" rx="5" fill="#22d3ee" />
              <rect x="73" y="44" width="26" height="76" rx="5" fill="#a78bfa" />
              <rect x="112" y="83" width="26" height="37" rx="5" fill="#facc15" />
              <circle cx="149" cy="27" r="12" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
              <circle cx="145" cy="25" r="1.5" fill="#0f172a" />
              <circle cx="153" cy="25" r="1.5" fill="#0f172a" />
              <path d="M145 31 Q149 35 153 31" fill="none" stroke="#0f172a" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-300/10 px-3 py-1.5 text-[10px] font-black tracking-[0.16em] text-cyan-100 sm:text-xs">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.eyebrow}
            </div>
            <h1 className="max-w-3xl font-display text-2xl font-black leading-tight text-white sm:text-4xl">
              {copy.title}
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
              {copy.intro}
            </p>
          </div>
        </header>

        <section className="rounded-3xl border border-violet-300/20 bg-violet-500/10 p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-200" aria-hidden="true" />
            <h2 className="font-display text-xl font-black text-violet-100">{copy.summaryTitle}</h2>
          </div>
          <p className="text-sm leading-7 text-slate-200">{copy.summary}</p>
          <div className="my-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4">
              <h3 className="mb-2 font-bold text-cyan-100">{copy.conditionalTitle}</h3>
              <p className="mb-2 text-sm leading-6 text-slate-200">{copy.conditionalText}</p>
              <div className="overflow-x-auto rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
                <BlockMath math="P(B\\mid A)=\\frac{n(A\\cap B)}{n(A)}" />
              </div>
            </div>
            <div className="rounded-2xl border border-fuchsia-300/20 bg-fuchsia-400/10 p-4">
              <h3 className="mb-2 font-bold text-fuchsia-100">{copy.independenceTitle}</h3>
              <p className="mb-2 text-sm leading-6 text-slate-200">{copy.independenceText}</p>
              <div className="overflow-x-auto rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
                <BlockMath math="E_{ij}=\\frac{n_{i\\cdot}n_{\\cdot j}}{n}" />
              </div>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <article className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4">
              <h3 className="mb-2 font-bold text-cyan-100">{copy.cellCountTitle}</h3>
              <p className="text-sm leading-6 text-slate-200">{copy.cellCountText}</p>
            </article>
            <article className="rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4">
              <h3 className="mb-2 font-bold text-amber-100">{copy.marginalTitle}</h3>
              <p className="text-sm leading-6 text-slate-200">{copy.marginalText}</p>
            </article>
            <article className="rounded-2xl border border-indigo-300/20 bg-indigo-400/10 p-4">
              <h3 className="mb-2 font-bold text-indigo-100">{copy.definitionsTitle}</h3>
              <p className="text-sm leading-6 text-slate-200">{copy.tableIntro}</p>
            </article>
          </div>
        </section>

        <TwoWayTableLab copy={copy} language={language} />

        <section>
          <div className="mb-4">
            <h2 className="font-display text-2xl font-black text-white">{copy.examplesTitle}</h2>
          </div>
          <div className="grid gap-4">
            {levels.map((level, index) => (
              <ExampleCard
                key={`${level}-${index}`}
                copy={copy}
                index={index}
                level={level}
                language={language}
              />
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-amber-300/20 bg-gradient-to-r from-amber-500/10 to-orange-500/10 p-5 sm:p-6">
          <h2 className="mb-2 font-display text-xl font-black text-amber-100">{copy.tipTitle}</h2>
          <p className="text-sm leading-7 text-amber-50">{copy.tip}</p>
        </section>

        <section className="rounded-3xl border border-fuchsia-300/20 bg-gradient-to-r from-fuchsia-500/10 to-indigo-500/10 p-5 sm:p-6">
          <h2 className="mb-2 font-display text-xl font-black text-fuchsia-100">{copy.outroTitle}</h2>
          <p className="text-sm leading-7 text-slate-200">{copy.outro}</p>
        </section>
      </main>
      <div className="pointer-events-none fixed bottom-5 left-5 z-20 hidden md:block">
        <a
          href="/ruang-untuk-guru/sma/buku-animasi/statistika-data-bivariat"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-sm font-bold text-slate-200 shadow-lg backdrop-blur transition hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {copy.back}
        </a>
      </div>
    </div>
  );
};

export default SmaBivariatTabelDuaArahPage;
