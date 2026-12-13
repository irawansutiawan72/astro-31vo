import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Waves,
} from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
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

const localizeFormula = (formula: string | undefined, language: Language): string => {
  if (!formula?.trim()) return "";
  return language === "id" || language === "ru"
    ? formula.replace(/(\d)\.(\d)/g, "$1{,}$2")
    : formula;
};

const id = {
  title: "Mengukur Kekuatan Hubungan: Korelasi dan Koefisien Determinasi",
  eyebrow: "STATISTIKA BIVARIAT · BUKU ANIMASI SMA",
  intro:
    "Titik-titik data bisa bercerita lebih dari sekadar naik atau turun. Yuk, ukur arah dan kekuatan pola linearnya, lalu bongkar arti persentase yang tersembunyi di baliknya!",
  back: "Kembali ke Statistika Bivariat",
  summaryTitle: "Ringkasan Intisari",
  summary:
    "Koefisien korelasi mengukur arah dan kekuatan hubungan linear antara dua variabel kuantitatif. Koefisien determinasi menunjukkan bagian variasi respons yang dapat diterangkan oleh model linear sederhana.",
  correlationTitle: "Koefisien korelasi",
  correlationText:
    "Nilainya berada dari −1 sampai 1. Tanda menunjukkan arah pola, sedangkan besar nilai mutlaknya menunjukkan seberapa rapat pola linear.",
  formulaTitle: "Rumus inti",
  flowTitle: "Cara membaca hasil",
  flowSteps: [
    "Cek tanda korelasi untuk mengetahui arah hubungan.",
    "Bandingkan nilai mutlaknya dengan 1 untuk menilai kekuatan pola linear.",
    "Kuadratkan korelasi untuk memperoleh koefisien determinasi pada regresi linear sederhana.",
    "Tafsirkan persentase dalam konteks, tanpa mengubah hubungan menjadi klaim sebab-akibat.",
  ],
  directionTitle: "Arah hubungan",
  positiveTitle: "Korelasi positif",
  positiveText:
    "Saat satu variabel cenderung bertambah, variabel lain juga cenderung bertambah.",
  negativeTitle: "Korelasi negatif",
  negativeText:
    "Saat satu variabel cenderung bertambah, variabel lain cenderung berkurang.",
  strengthTitle: "Kekuatan pola linear",
  strengthText:
    "Nilai mutlak yang makin dekat ke 1 menandakan pola linear makin kuat. Nilai yang dekat ke 0 menandakan pola linearnya lemah; belum tentu kedua variabel sama sekali tidak berhubungan. Tidak ada batas kategori yang berlaku mutlak untuk semua konteks.",
  determinationTitle: "Koefisien determinasi",
  determinationText:
    "Pada regresi linear sederhana yang memiliki konstanta, kuadrat korelasi sama dengan koefisien determinasi. Nilai ini menyatakan proporsi variasi respons dalam data yang diterangkan oleh model linear.",
  cautionTitle: "Jangan terkecoh angka",
  caution:
    "Korelasi dekat nol bisa saja menyembunyikan pola melengkung. Pencilan dapat mengubah nilai korelasi secara drastis, dan hubungan yang kuat tidak membuktikan sebab-akibat. Selalu intip diagram pencar dan pahami konteks datanya.",
  visualTitle: "Laboratorium Korelasi",
  visualInstructions:
    "Pilih pola, ubah sebaran, atau pilih satu titik lalu geser posisinya. Perhatikan bagaimana garis tren, nilai korelasi, dan persentase variasi berubah. Tekan Putar untuk menggerakkan sebaran secara otomatis.",
  plotAria:
    "Diagram pencar interaktif dengan garis tren linear. Titik dapat diubah dan korelasi dihitung ulang.",
  xAxis: "Variabel pertama",
  yAxis: "Variabel kedua",
  observedLegend: "Pasangan data",
  trendLegend: "Garis regresi",
  choosePattern: "Pilih pola awal",
  positiveMode: "Positif kuat",
  noLinearMode: "Tanpa pola linear",
  negativeMode: "Negatif kuat",
  scatterLabel: "Atur sebaran titik",
  selectPoint: "Pilih titik untuk diubah",
  adjustPoint: "Atur nilai variabel kedua",
  metricsTitle: "Hasil hitung langsung",
  correlationLabel: "Koefisien korelasi",
  determinationLabel: "Koefisien determinasi",
  explainedLabel: "Variasi respons yang diterangkan model",
  play: "Putar simulasi",
  pause: "Jeda simulasi",
  reset: "Atur ulang",
  examplesTitle: "Contoh Soal dan Pembahasan",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  questionLabel: "Soal",
  discussionLabel: "Pembahasan langkah demi langkah",
  answerLabel: "Jawaban dan makna",
  examples: [
    {
      title: "Membaca tanda dan besar korelasi",
      prompt:
        "Dalam suatu pengamatan, hubungan lama latihan dan skor kuis sudah diringkas dengan koefisien korelasi. Jelaskan arah dan kekuatannya, lalu tafsirkan koefisien determinasinya.",
      questionMath: "r=0.82",
      steps: [
        "Periksa tanda korelasi untuk menentukan arah hubungan.",
        "Nilai mutlak yang dekat ke 1 menunjukkan pola linear yang kuat.",
        "Kuadratkan korelasi untuk memperoleh koefisien determinasi.",
        "Ubah hasil kuadrat menjadi persentase agar mudah ditafsirkan.",
      ],
      math: [
        "r>0",
        "|r|=0.82",
        "r^2=(0.82)^2=0.6724",
        "0.6724\\times100\\%=67.24\\%",
      ],
      answerMath: "r=0.82,\\quad r^2=0.6724=67.24\\%",
      conclusion:
        "Hubungannya positif dan kuat. Model linear yang memakai lama latihan menerangkan sebagian variasi skor kuis dalam data. Ini bukan persentase siswa yang pasti mendapat skor tertentu.",
    },
    {
      title: "Menghitung korelasi dari ringkasan data",
      prompt:
        "Diketahui ringkasan hasil kali simpangan kedua variabel serta jumlah kuadrat simpangan masing-masing variabel. Hitung korelasi dan koefisien determinasinya.",
      questionMath: "S_{xy}=-36,\\quad S_{xx}=16,\\quad S_{yy}=144",
      steps: [
        "Tuliskan rumus korelasi menggunakan jumlah simpangan yang tersedia.",
        "Hitung penyebut berupa akar hasil kali kedua jumlah kuadrat simpangan.",
        "Bagi pembilang dengan penyebut, lalu baca tanda dan besar korelasinya.",
        "Kuadratkan korelasi dan nyatakan hasilnya sebagai persentase.",
      ],
      math: [
        "r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}",
        "\\sqrt{16\\times144}=\\sqrt{2304}=48",
        "r=\\frac{-36}{48}=-0.75",
        "r^2=(-0.75)^2=0.5625=56.25\\%",
      ],
      answerMath: "r=-0.75,\\quad r^2=0.5625=56.25\\%",
      conclusion:
        "Pola linearnya negatif dan cukup kuat. Model linear menerangkan lebih dari setengah variasi respons pada data; sisanya tidak diterangkan oleh model tersebut.",
    },
    {
      title: "Menguji klaim tentang koefisien determinasi",
      prompt:
        "Sebuah laporan membahas hubungan waktu tempuh dan kecepatan rata-rata pada rute yang diamati. Seorang pembaca berkata, “Sebagian besar variasi kecepatan disebabkan oleh waktu tempuh dan arah hubungannya positif.” Periksa klaim itu.",
      questionMath: "r=-0.80",
      steps: [
        "Gunakan tanda korelasi untuk membaca arah pola.",
        "Kuadratkan korelasi untuk memperoleh proporsi variasi yang diterangkan model.",
        "Jelaskan arti persentase tersebut pada model linear sederhana.",
        "Pisahkan makna hubungan statistik dari klaim sebab-akibat dan arah korelasi.",
      ],
      math: [
        "r<0",
        "r^2=(-0.80)^2=0.64=64\\%",
        "r^2=0.64",
        "(-0.80)^2=(0.80)^2=0.64",
      ],
      answerMath: "r=-0.80,\\quad r^2=0.64",
      conclusion:
        "Koefisien determinasi menunjukkan bagian variasi kecepatan rata-rata dalam data yang diterangkan model linear, bukan bukti bahwa waktu tempuh menyebabkan perubahan tersebut. Arah hubungan tetap negatif karena nilai korelasinya bertanda minus.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Trik jitu",
  tip:
    "Baca korelasi dalam dua bagian: tanda untuk arah, nilai mutlak untuk kekuatan. Setelah dikuadratkan, tanda hilang—jadi jangan gunakan koefisien determinasi untuk menebak arah hubungan.",
  outroTitle: "Ayo bedah pola datanya!",
  outro:
    "Coba beberapa pola di Laboratorium Korelasi. Geser satu titik dan amati perubahannya. Bisakah kamu menjelaskan mengapa satu titik ekstrem dapat membuat hubungan terlihat jauh lebih kuat atau lebih lemah?",
};

type LessonCopy = typeof id;

const en: LessonCopy = {
  title: "Measuring Relationship Strength: Correlation and Coefficient of Determination",
  eyebrow: "BIVARIATE STATISTICS · HIGH SCHOOL ANIMATED BOOK",
  intro:
    "Data points can tell us more than whether values rise or fall. Let’s measure the direction and strength of a linear pattern, then unpack the percentage behind it!",
  back: "Back to Bivariate Statistics",
  summaryTitle: "Key Takeaways",
  summary:
    "The correlation coefficient measures the direction and strength of a linear relationship between two quantitative variables. The coefficient of determination describes the share of response variation accounted for by a simple linear model.",
  correlationTitle: "Correlation coefficient",
  correlationText:
    "Its values range from −1 to 1. The sign gives the direction, while the absolute value indicates how closely the points follow a linear pattern.",
  formulaTitle: "Core formulas",
  flowTitle: "How to read the result",
  flowSteps: [
    "Check the sign to identify the relationship's direction.",
    "Compare the absolute value with 1 to judge the linear pattern's strength.",
    "Square the correlation to get the coefficient of determination for simple linear regression.",
    "Interpret the percentage in context without turning association into a cause-and-effect claim.",
  ],
  directionTitle: "Relationship direction",
  positiveTitle: "Positive correlation",
  positiveText:
    "As one variable tends to increase, the other tends to increase too.",
  negativeTitle: "Negative correlation",
  negativeText:
    "As one variable tends to increase, the other tends to decrease.",
  strengthTitle: "Strength of a linear pattern",
  strengthText:
    "An absolute value closer to 1 indicates a stronger linear pattern. A value near 0 indicates a weak linear pattern; it does not necessarily mean the variables have no relationship at all. No single cutoff applies to every context.",
  determinationTitle: "Coefficient of determination",
  determinationText:
    "In simple linear regression with an intercept, the squared correlation equals the coefficient of determination. It represents the share of response variation in the data accounted for by the linear model.",
  cautionTitle: "Don't be fooled by the number",
  caution:
    "A correlation near zero can hide a curved pattern. Outliers can drastically change correlation, and a strong relationship does not prove cause and effect. Always inspect the scatter plot and understand the data context.",
  visualTitle: "Correlation Lab",
  visualInstructions:
    "Choose a pattern, adjust the spread, or select a point and move it. Watch the trend line, correlation, and explained-variation percentage change. Press Play to animate the spread.",
  plotAria:
    "Interactive scatter plot with a linear trend line. Points can be adjusted and the correlation recalculated.",
  xAxis: "First variable",
  yAxis: "Second variable",
  observedLegend: "Data pairs",
  trendLegend: "Regression line",
  choosePattern: "Choose a starting pattern",
  positiveMode: "Strong positive",
  noLinearMode: "No linear pattern",
  negativeMode: "Strong negative",
  scatterLabel: "Adjust point spread",
  selectPoint: "Choose a point to edit",
  adjustPoint: "Adjust the second variable",
  metricsTitle: "Live results",
  correlationLabel: "Correlation coefficient",
  determinationLabel: "Coefficient of determination",
  explainedLabel: "Response variation accounted for by the model",
  play: "Play simulation",
  pause: "Pause simulation",
  reset: "Reset",
  examplesTitle: "Worked Examples",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  questionLabel: "Question",
  discussionLabel: "Step-by-step solution",
  answerLabel: "Answer and meaning",
  examples: [
    {
      title: "Read the sign and size",
      prompt:
        "In one study, the relationship between practice time and quiz scores is summarized by a correlation coefficient. Describe its direction and strength, then interpret its coefficient of determination.",
      questionMath: "r=0.82",
      steps: [
        "Check the sign to determine the relationship's direction.",
        "An absolute value close to 1 indicates a strong linear pattern.",
        "Square the correlation to get the coefficient of determination.",
        "Convert the squared value to a percentage for interpretation.",
      ],
      math: [
        "r>0",
        "|r|=0.82",
        "r^2=(0.82)^2=0.6724",
        "0.6724\\times100\\%=67.24\\%",
      ],
      answerMath: "r=0.82,\\quad r^2=0.6724=67.24\\%",
      conclusion:
        "The relationship is positive and strong. A linear model using practice time accounts for a substantial share of quiz-score variation in these data. This is not the percentage of students guaranteed to earn a particular score.",
    },
    {
      title: "Calculate correlation from summary data",
      prompt:
        "A summary provides the sum of products of deviations and the sum of squared deviations for each variable. Find the correlation and coefficient of determination.",
      questionMath: "S_{xy}=-36,\\quad S_{xx}=16,\\quad S_{yy}=144",
      steps: [
        "Write the correlation formula using the available deviation sums.",
        "Find the denominator by taking the square root of the product of both sums of squares.",
        "Divide the numerator by the denominator, then read the sign and size.",
        "Square the correlation and express it as a percentage.",
      ],
      math: [
        "r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}",
        "\\sqrt{16\\times144}=\\sqrt{2304}=48",
        "r=\\frac{-36}{48}=-0.75",
        "r^2=(-0.75)^2=0.5625=56.25\\%",
      ],
      answerMath: "r=-0.75,\\quad r^2=0.5625=56.25\\%",
      conclusion:
        "The linear pattern is negative and fairly strong. The linear model accounts for more than half of the response variation in the data; it does not account for the rest.",
    },
    {
      title: "Check a claim about determination",
      prompt:
        "A report examines the relationship between travel time and average speed on the routes studied. A reader says, “Most variation in average speed is caused by travel time, and the relationship is positive.” Check the claim.",
      questionMath: "r=-0.80",
      steps: [
        "Use the correlation's sign to identify the pattern's direction.",
        "Square the correlation to find the share of variation accounted for by the model.",
        "Explain what that percentage means for a simple linear model.",
        "Separate statistical association from cause-and-effect claims and direction.",
      ],
      math: [
        "r<0",
        "r^2=(-0.80)^2=0.64=64\\%",
        "r^2=0.64",
        "(-0.80)^2=(0.80)^2=0.64",
      ],
      answerMath: "r=-0.80,\\quad r^2=0.64",
      conclusion:
        "The coefficient of determination refers to variation in average speed accounted for by the linear model, not variation caused by travel time. The relationship remains negative because the correlation has a minus sign.",
    },
  ],
  tipTitle: "A handy tip",
  tip:
    "Read correlation in two parts: the sign gives direction, and the absolute value gives strength. Squaring removes the sign, so the coefficient of determination cannot tell you the relationship's direction.",
  outroTitle: "Let's explore the pattern!",
  outro:
    "Try a few patterns in the Correlation Lab. Move one point and watch what changes. Can you explain why one extreme point can make a relationship appear much stronger or weaker?",
};

const msMY: LessonCopy = {
  title: "Mengukur Kekuatan Hubungan: Korelasi dan Pekali Penentuan",
  eyebrow: "STATISTIK BIVARIAT · BUKU ANIMASI SEKOLAH MENENGAH",
  intro:
    "Titik data boleh menceritakan lebih daripada sekadar nilai yang naik atau turun. Mari ukur arah dan kekuatan corak linear, kemudian fahami maksud peratus di sebaliknya!",
  back: "Kembali ke Statistik Bivariat",
  summaryTitle: "Inti Pati",
  summary:
    "Pekali korelasi mengukur arah dan kekuatan hubungan linear antara dua pemboleh ubah kuantitatif. Pekali penentuan menunjukkan bahagian variasi respons yang diterangkan oleh model linear mudah.",
  correlationTitle: "Pekali korelasi",
  correlationText:
    "Nilainya antara −1 hingga 1. Tanda menunjukkan arah, manakala nilai mutlaknya menunjukkan sejauh mana titik mengikuti corak linear.",
  formulaTitle: "Rumus utama",
  flowTitle: "Cara membaca hasil",
  flowSteps: [
    "Semak tanda korelasi untuk mengetahui arah hubungan.",
    "Bandingkan nilai mutlak dengan 1 untuk menilai kekuatan corak linear.",
    "Kuasa duakan korelasi untuk memperoleh pekali penentuan bagi regresi linear mudah.",
    "Tafsirkan peratus mengikut konteks tanpa menyamakan perkaitan dengan sebab dan akibat.",
  ],
  directionTitle: "Arah hubungan",
  positiveTitle: "Korelasi positif",
  positiveText:
    "Apabila satu pemboleh ubah cenderung meningkat, pemboleh ubah yang satu lagi juga cenderung meningkat.",
  negativeTitle: "Korelasi negatif",
  negativeText:
    "Apabila satu pemboleh ubah cenderung meningkat, pemboleh ubah yang satu lagi cenderung menurun.",
  strengthTitle: "Kekuatan corak linear",
  strengthText:
    "Nilai mutlak yang semakin hampir kepada 1 menandakan corak linear yang semakin kuat. Nilai hampir 0 menandakan corak linear yang lemah; ini tidak semestinya bermaksud langsung tiada hubungan. Tiada satu ambang yang sesuai untuk semua konteks.",
  determinationTitle: "Pekali penentuan",
  determinationText:
    "Dalam regresi linear mudah yang mempunyai pemalar, kuasa dua korelasi sama dengan pekali penentuan. Nilai ini mewakili bahagian variasi respons dalam data yang diterangkan oleh model linear.",
  cautionTitle: "Jangan terpedaya dengan angka",
  caution:
    "Korelasi hampir sifar mungkin menyembunyikan corak melengkung. Pencilan boleh mengubah korelasi dengan ketara dan hubungan yang kuat tidak membuktikan sebab dan akibat. Sentiasa perhatikan plot serakan serta konteks data.",
  visualTitle: "Makmal Korelasi",
  visualInstructions:
    "Pilih corak, ubah serakan atau pilih satu titik lalu gerakkannya. Perhatikan perubahan garis trend, korelasi dan peratus variasi yang diterangkan. Tekan Main untuk menggerakkan serakan secara automatik.",
  plotAria:
    "Plot serakan interaktif dengan garis trend linear. Titik boleh diubah dan korelasi dikira semula.",
  xAxis: "Pemboleh ubah pertama",
  yAxis: "Pemboleh ubah kedua",
  observedLegend: "Pasangan data",
  trendLegend: "Garis regresi",
  choosePattern: "Pilih corak awal",
  positiveMode: "Positif kuat",
  noLinearMode: "Tiada corak linear",
  negativeMode: "Negatif kuat",
  scatterLabel: "Laraskan serakan titik",
  selectPoint: "Pilih titik untuk diubah",
  adjustPoint: "Laraskan nilai pemboleh ubah kedua",
  metricsTitle: "Hasil secara langsung",
  correlationLabel: "Pekali korelasi",
  determinationLabel: "Pekali penentuan",
  explainedLabel: "Variasi respons yang diterangkan oleh model",
  play: "Mainkan simulasi",
  pause: "Jeda simulasi",
  reset: "Tetapkan semula",
  examplesTitle: "Contoh Soalan dan Huraian",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  questionLabel: "Soalan",
  discussionLabel: "Penyelesaian langkah demi langkah",
  answerLabel: "Jawapan dan makna",
  examples: [
    {
      title: "Baca tanda dan nilai korelasi",
      prompt:
        "Dalam satu kajian, hubungan masa latihan dengan markah kuiz diringkaskan menggunakan pekali korelasi. Huraikan arah dan kekuatannya, kemudian tafsirkan pekali penentuannya.",
      questionMath: "r=0.82",
      steps: [
        "Semak tanda untuk menentukan arah hubungan.",
        "Nilai mutlak yang hampir kepada 1 menandakan corak linear yang kuat.",
        "Kuasa duakan korelasi untuk mendapatkan pekali penentuan.",
        "Tukarkan nilai kuasa dua kepada peratus supaya mudah ditafsir.",
      ],
      math: [
        "r>0",
        "|r|=0.82",
        "r^2=(0.82)^2=0.6724",
        "0.6724\\times100\\%=67.24\\%",
      ],
      answerMath: "r=0.82,\\quad r^2=0.6724=67.24\\%",
      conclusion:
        "Hubungannya positif dan kuat. Model linear yang menggunakan masa latihan menerangkan sebahagian besar variasi markah kuiz dalam data. Ini bukan peratus murid yang dijamin memperoleh markah tertentu.",
    },
    {
      title: "Hitung korelasi daripada ringkasan data",
      prompt:
        "Ringkasan data memberikan jumlah hasil darab sisihan dan jumlah kuasa dua sisihan bagi setiap pemboleh ubah. Cari korelasi dan pekali penentuan.",
      questionMath: "S_{xy}=-36,\\quad S_{xx}=16,\\quad S_{yy}=144",
      steps: [
        "Tulis rumus korelasi menggunakan jumlah sisihan yang diberikan.",
        "Cari penyebut dengan mengambil punca kuasa dua hasil darab kedua-dua jumlah kuasa dua.",
        "Bahagikan pembilang dengan penyebut, kemudian baca tanda dan nilainya.",
        "Kuasa duakan korelasi dan nyatakan hasil sebagai peratus.",
      ],
      math: [
        "r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}",
        "\\sqrt{16\\times144}=\\sqrt{2304}=48",
        "r=\\frac{-36}{48}=-0.75",
        "r^2=(-0.75)^2=0.5625=56.25\\%",
      ],
      answerMath: "r=-0.75,\\quad r^2=0.5625=56.25\\%",
      conclusion:
        "Corak linearnya negatif dan agak kuat. Model linear menerangkan lebih separuh variasi respons dalam data; selebihnya tidak diterangkan oleh model itu.",
    },
    {
      title: "Semak dakwaan tentang penentuan",
      prompt:
        "Satu laporan membincangkan hubungan masa perjalanan dengan kelajuan purata pada laluan yang dikaji. Seorang pembaca berkata, “Kebanyakan variasi kelajuan disebabkan oleh masa perjalanan dan arahnya positif.” Semak dakwaan itu.",
      questionMath: "r=-0.80",
      steps: [
        "Gunakan tanda korelasi untuk membaca arah corak.",
        "Kuasa duakan korelasi untuk mendapatkan bahagian variasi yang diterangkan model.",
        "Terangkan maksud peratus itu bagi model linear mudah.",
        "Bezakan perkaitan statistik daripada sebab dan akibat serta arah korelasi.",
      ],
      math: [
        "r<0",
        "r^2=(-0.80)^2=0.64=64\\%",
        "r^2=0.64",
        "(-0.80)^2=(0.80)^2=0.64",
      ],
      answerMath: "r=-0.80,\\quad r^2=0.64",
      conclusion:
        "Pekali penentuan merujuk kepada variasi kelajuan purata yang diterangkan oleh model linear dalam data, bukan variasi yang disebabkan oleh masa perjalanan. Arah hubungan kekal negatif kerana korelasi bertanda tolak.",
    },
  ],
  tipTitle: "Petua berguna",
  tip:
    "Baca korelasi dalam dua bahagian: tanda menunjukkan arah dan nilai mutlak menunjukkan kekuatan. Selepas dikuasa duakan, tandanya hilang—jadi pekali penentuan tidak boleh digunakan untuk meneka arah hubungan.",
  outroTitle: "Mari selidik coraknya!",
  outro:
    "Cuba beberapa corak dalam Makmal Korelasi. Gerakkan satu titik dan perhatikan perubahan. Bolehkah anda jelaskan mengapa satu titik terpencil boleh membuat hubungan kelihatan jauh lebih kuat atau lemah?",
};

const ja: LessonCopy = {
  title: "関係の強さを測る：相関と決定係数",
  eyebrow: "2変量統計 · 高校アニメーション教材",
  intro:
    "点の集まりからは、増減だけでなくさまざまな情報が読み取れます。線形パターンの向きと強さを測り、その背後にある割合も確かめましょう。",
  back: "2変量統計に戻る",
  summaryTitle: "要点まとめ",
  summary:
    "相関係数は、2つの量的変数の線形関係の向きと強さを測ります。決定係数は、単回帰モデルが応答の変動のうちどれだけを説明するかを示します。",
  correlationTitle: "相関係数",
  correlationText:
    "値は−1から1の範囲です。符号は関係の向きを、絶対値は点がどれほど直線的に並ぶかを表します。",
  formulaTitle: "基本公式",
  flowTitle: "結果の読み方",
  flowSteps: [
    "符号を見て関係の向きを確認します。",
    "絶対値と1との差から線形パターンの強さを見ます。",
    "単回帰では相関係数を2乗して決定係数を求めます。",
    "割合を文脈に沿って解釈し、因果関係と混同しません。",
  ],
  directionTitle: "関係の向き",
  positiveTitle: "正の相関",
  positiveText:
    "一方の変数が大きくなる傾向にあると、もう一方も大きくなる傾向があります。",
  negativeTitle: "負の相関",
  negativeText:
    "一方の変数が大きくなる傾向にあると、もう一方は小さくなる傾向があります。",
  strengthTitle: "線形パターンの強さ",
  strengthText:
    "絶対値が1に近いほど線形パターンは強くなります。0に近いと線形パターンは弱いですが、変数同士に何の関係もないとは限りません。すべての状況に当てはまる一律の基準はありません。",
  determinationTitle: "決定係数",
  determinationText:
    "切片を含む単回帰では、相関係数の2乗が決定係数になります。これはデータの応答の変動のうち、線形モデルで説明される割合です。",
  cautionTitle: "数字だけに惑わされない",
  caution:
    "相関がほぼ0でも、曲線状のパターンが隠れていることがあります。外れ値は相関を大きく変えることがあり、強い関係があっても因果関係の証明にはなりません。散布図とデータの背景を必ず確認しましょう。",
  visualTitle: "相関ラボ",
  visualInstructions:
    "パターンを選び、点の散らばりを調整するか、点を選んで位置を動かしましょう。回帰直線、相関係数、説明される変動の割合が変化します。「再生」で散らばりを自動的に動かせます。",
  plotAria:
    "線形傾向線を表示するインタラクティブな散布図。点を動かすと相関係数が再計算されます。",
  xAxis: "1つ目の変数",
  yAxis: "2つ目の変数",
  observedLegend: "データの組",
  trendLegend: "回帰直線",
  choosePattern: "最初のパターンを選ぶ",
  positiveMode: "強い正の相関",
  noLinearMode: "線形パターンなし",
  negativeMode: "強い負の相関",
  scatterLabel: "点の散らばりを調整",
  selectPoint: "動かす点を選ぶ",
  adjustPoint: "2つ目の変数の値を調整",
  metricsTitle: "リアルタイムの結果",
  correlationLabel: "相関係数",
  determinationLabel: "決定係数",
  explainedLabel: "モデルで説明される応答の変動",
  play: "シミュレーション再生",
  pause: "シミュレーション一時停止",
  reset: "リセット",
  examplesTitle: "例題と解説",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  questionLabel: "問題",
  discussionLabel: "手順を追った解き方",
  answerLabel: "答えと意味",
  examples: [
    {
      title: "符号と大きさを読む",
      prompt:
        "ある調査で、練習時間と小テスト得点の関係は相関係数で要約されています。向きと強さを説明し、決定係数も解釈しましょう。",
      questionMath: "r=0.82",
      steps: [
        "符号を確認して関係の向きを判断します。",
        "絶対値が1に近いほど線形パターンは強くなります。",
        "相関係数を2乗して決定係数を求めます。",
        "解釈しやすいように百分率にします。",
      ],
      math: [
        "r>0",
        "|r|=0.82",
        "r^2=(0.82)^2=0.6724",
        "0.6724\\times100\\%=67.24\\%",
      ],
      answerMath: "r=0.82,\\quad r^2=0.6724=67.24\\%",
      conclusion:
        "関係は正で強いといえます。このデータでは、練習時間を使う線形モデルが小テスト得点の変動の大きな部分を説明します。特定の得点を取る生徒の割合ではありません。",
    },
    {
      title: "要約データから相関を計算する",
      prompt:
        "要約データとして、偏差積和と各変数の偏差平方和が与えられています。相関係数と決定係数を求めましょう。",
      questionMath: "S_{xy}=-36,\\quad S_{xx}=16,\\quad S_{yy}=144",
      steps: [
        "与えられた偏差の和を使って相関係数の公式を書きます。",
        "2つの偏差平方和の積の平方根を分母として計算します。",
        "分子を分母で割り、符号と大きさを読み取ります。",
        "相関係数を2乗し、百分率で表します。",
      ],
      math: [
        "r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}",
        "\\sqrt{16\\times144}=\\sqrt{2304}=48",
        "r=\\frac{-36}{48}=-0.75",
        "r^2=(-0.75)^2=0.5625=56.25\\%",
      ],
      answerMath: "r=-0.75,\\quad r^2=0.5625=56.25\\%",
      conclusion:
        "線形パターンは負で、比較的強いといえます。線形モデルはデータの応答の変動の半分以上を説明します。",
    },
    {
      title: "決定係数についての主張を確かめる",
      prompt:
        "調査した経路で、移動時間と平均速度の関係を分析しました。ある人は「平均速度の変動の大部分は移動時間が原因で、関係の向きは正だ」と言います。この主張を検討しましょう。",
      questionMath: "r=-0.80",
      steps: [
        "相関係数の符号からパターンの向きを読み取ります。",
        "相関係数を2乗し、モデルで説明される変動の割合を求めます。",
        "単回帰モデルでその割合が何を意味するか説明します。",
        "統計的な関係と因果の主張、関係の向きを区別します。",
      ],
      math: [
        "r<0",
        "r^2=(-0.80)^2=0.64=64\\%",
        "r^2=0.64",
        "(-0.80)^2=(0.80)^2=0.64",
      ],
      answerMath: "r=-0.80,\\quad r^2=0.64",
      conclusion:
        "決定係数は、データの平均速度の変動のうち線形モデルが説明する割合を表し、移動時間が原因となった割合ではありません。相関係数に負の符号があるため、関係の向きは負です。",
    },
  ],
  tipTitle: "覚えておきたいコツ",
  tip:
    "相関は2つに分けて読みます。符号は向き、絶対値は強さです。2乗すると符号が消えるので、決定係数から関係の向きは分かりません。",
  outroTitle: "パターンを探ってみよう！",
  outro:
    "相関ラボでいくつかのパターンを試し、点を1つ動かしてみましょう。外れ値1つで関係が強く見えたり弱く見えたりする理由を説明できますか。",
};

const zhCN: LessonCopy = {
  title: "衡量关系强度：相关系数与决定系数",
  eyebrow: "双变量统计 · 高中动画教材",
  intro:
    "数据点不只告诉我们数值上升还是下降。来测量线性模式的方向和强度，再理解背后那个百分比吧！",
  back: "返回双变量统计",
  summaryTitle: "核心摘要",
  summary:
    "相关系数衡量两个定量变量之间线性关系的方向和强度。决定系数表示简单线性模型能够解释的响应变量变异比例。",
  correlationTitle: "相关系数",
  correlationText:
    "取值范围是−1到1。正负号表示方向，绝对值表示数据点与线性模式贴合的程度。",
  formulaTitle: "核心公式",
  flowTitle: "解读结果的方法",
  flowSteps: [
    "查看符号，判断关系方向。",
    "比较绝对值与1的距离，判断线性模式强度。",
    "在简单线性回归中，将相关系数平方得到决定系数。",
    "结合情境解释百分比，不要把关联说成因果。",
  ],
  directionTitle: "关系方向",
  positiveTitle: "正相关",
  positiveText: "一个变量倾向于增大时，另一个变量也倾向于增大。",
  negativeTitle: "负相关",
  negativeText: "一个变量倾向于增大时，另一个变量倾向于减小。",
  strengthTitle: "线性模式的强度",
  strengthText:
    "绝对值越接近1，线性模式越强。绝对值接近0表示线性模式较弱，但不一定表示两个变量完全没有关系。没有适用于所有情境的统一界限。",
  determinationTitle: "决定系数",
  determinationText:
    "对于含截距的简单线性回归，相关系数的平方等于决定系数。它表示线性模型所解释的数据中响应变量变异的比例。",
  cautionTitle: "别被数字误导",
  caution:
    "相关系数接近0时，数据仍可能呈现弯曲模式。离群点可能大幅改变相关系数；强关联也不能证明因果关系。记得查看散点图并了解数据背景。",
  visualTitle: "相关实验室",
  visualInstructions:
    "选择一种模式、调整点的离散程度，或选中一个点并移动它。观察趋势线、相关系数和解释变异百分比如何变化。点击播放可自动改变离散程度。",
  plotAria:
    "带有线性趋势线的互动散点图。可以调整数据点并重新计算相关系数。",
  xAxis: "第一个变量",
  yAxis: "第二个变量",
  observedLegend: "数据对",
  trendLegend: "回归直线",
  choosePattern: "选择初始模式",
  positiveMode: "强正相关",
  noLinearMode: "无线性模式",
  negativeMode: "强负相关",
  scatterLabel: "调整点的离散程度",
  selectPoint: "选择要编辑的点",
  adjustPoint: "调整第二个变量的数值",
  metricsTitle: "实时结果",
  correlationLabel: "相关系数",
  determinationLabel: "决定系数",
  explainedLabel: "模型解释的响应变异",
  play: "播放模拟",
  pause: "暂停模拟",
  reset: "重置",
  examplesTitle: "例题与解析",
  easyLabel: "简单",
  mediumLabel: "中等",
  hardLabel: "困难",
  questionLabel: "题目",
  discussionLabel: "分步解答",
  answerLabel: "答案与含义",
  examples: [
    {
      title: "读懂符号和大小",
      prompt:
        "一项观测中，练习时间与测验成绩的关系用相关系数进行了概括。说明它的方向和强度，并解读决定系数。",
      questionMath: "r=0.82",
      steps: [
        "查看符号，判断关系方向。",
        "绝对值接近1表示线性模式较强。",
        "将相关系数平方，得到决定系数。",
        "把平方结果换成百分比，便于解释。",
      ],
      math: [
        "r>0",
        "|r|=0.82",
        "r^2=(0.82)^2=0.6724",
        "0.6724\\times100\\%=67.24\\%",
      ],
      answerMath: "r=0.82,\\quad r^2=0.6724=67.24\\%",
      conclusion:
        "关系为强正相关。在这组数据中，练习时间的线性模型解释了测验成绩变异的很大一部分。这不是保证取得某个分数的学生比例。",
    },
    {
      title: "用汇总数据计算相关系数",
      prompt:
        "汇总数据给出了两个变量的离差乘积和以及各自的离差平方和。求相关系数和决定系数。",
      questionMath: "S_{xy}=-36,\\quad S_{xx}=16,\\quad S_{yy}=144",
      steps: [
        "用给定的离差和写出相关系数公式。",
        "计算分母，即两个离差平方和乘积的平方根。",
        "用分子除以分母，再判断符号和大小。",
        "将相关系数平方，并换算成百分比。",
      ],
      math: [
        "r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}",
        "\\sqrt{16\\times144}=\\sqrt{2304}=48",
        "r=\\frac{-36}{48}=-0.75",
        "r^2=(-0.75)^2=0.5625=56.25\\%",
      ],
      answerMath: "r=-0.75,\\quad r^2=0.5625=56.25\\%",
      conclusion:
        "线性模式为负相关且较强。线性模型解释了这组数据中响应变异的一半以上，其余变异无法由该模型解释。",
    },
    {
      title: "检验关于决定系数的说法",
      prompt:
        "一份报告分析了所研究路线中的行程时间与平均速度。有人说：“平均速度变异的大部分是由行程时间造成的，而且关系方向为正。”请检查这句话。",
      questionMath: "r=-0.80",
      steps: [
        "根据相关系数的符号判断模式方向。",
        "将相关系数平方，求出模型解释的变异比例。",
        "说明这个百分比在简单线性模型中的含义。",
        "区分统计关联、因果说法和关系方向。",
      ],
      math: [
        "r<0",
        "r^2=(-0.80)^2=0.64=64\\%",
        "r^2=0.64",
        "(-0.80)^2=(0.80)^2=0.64",
      ],
      answerMath: "r=-0.80,\\quad r^2=0.64",
      conclusion:
        "决定系数表示线性模型解释的数据中平均速度变异的比例，不表示行程时间造成变异的比例。相关系数带负号，因此关系方向仍为负。",
    },
  ],
  tipTitle: "实用小提示",
  tip:
    "分两步读相关系数：符号表示方向，绝对值表示强度。平方后符号消失，因此不能用决定系数判断关系方向。",
  outroTitle: "一起来探索模式！",
  outro:
    "在相关实验室中尝试不同模式，移动一个点并观察变化。你能解释为什么一个极端点会让关系看起来强得多或弱得多吗？",
};

const ru: LessonCopy = {
  title: "Измерение силы связи: корреляция и коэффициент детерминации",
  eyebrow: "ДВУМЕРНАЯ СТАТИСТИКА · АНИМИРОВАННЫЙ УЧЕБНИК ДЛЯ СТАРШЕЙ ШКОЛЫ",
  intro:
    "Точки данных рассказывают не только о росте и снижении значений. Давай измерим направление и силу линейной связи и разберёмся, что означает скрытый за ней процент!",
  back: "Назад к двумерной статистике",
  summaryTitle: "Краткий итог",
  summary:
    "Коэффициент корреляции измеряет направление и силу линейной связи между двумя количественными переменными. Коэффициент детерминации показывает долю вариации отклика, объясняемую простой линейной моделью.",
  correlationTitle: "Коэффициент корреляции",
  correlationText:
    "Значения лежат от −1 до 1. Знак показывает направление, а абсолютное значение — насколько тесно точки следуют линейной закономерности.",
  formulaTitle: "Основные формулы",
  flowTitle: "Как читать результат",
  flowSteps: [
    "Посмотри на знак корреляции, чтобы определить направление связи.",
    "Сравни абсолютное значение с 1, чтобы оценить силу линейной закономерности.",
    "Возведи корреляцию в квадрат, чтобы получить коэффициент детерминации для простой линейной регрессии.",
    "Истолкуй процент в контексте и не превращай связь в утверждение о причине.",
  ],
  directionTitle: "Направление связи",
  positiveTitle: "Положительная корреляция",
  positiveText:
    "Когда одна переменная обычно увеличивается, другая тоже имеет тенденцию увеличиваться.",
  negativeTitle: "Отрицательная корреляция",
  negativeText:
    "Когда одна переменная обычно увеличивается, другая имеет тенденцию уменьшаться.",
  strengthTitle: "Сила линейной закономерности",
  strengthText:
    "Чем ближе абсолютное значение к 1, тем сильнее линейная закономерность. Значение около 0 означает слабую линейную связь, но не обязательно полное отсутствие любой связи. Единого порога для всех ситуаций нет.",
  determinationTitle: "Коэффициент детерминации",
  determinationText:
    "В простой линейной регрессии со свободным членом квадрат корреляции равен коэффициенту детерминации. Он показывает долю вариации отклика в данных, объясняемую линейной моделью.",
  cautionTitle: "Не дай числу себя обмануть",
  caution:
    "Корреляция около нуля может скрывать криволинейную закономерность. Выбросы способны сильно изменить корреляцию, а сильная связь не доказывает причинно-следственную зависимость. Всегда изучай диаграмму рассеяния и контекст данных.",
  visualTitle: "Лаборатория корреляции",
  visualInstructions:
    "Выбери закономерность, измени разброс или выбери точку и передвинь её. Следи за изменениями линии тренда, корреляции и доли объяснённой вариации. Нажми «Пуск», чтобы автоматически менять разброс.",
  plotAria:
    "Интерактивная диаграмма рассеяния с линейной линией тренда. Точки можно менять, а корреляция пересчитывается.",
  xAxis: "Первая переменная",
  yAxis: "Вторая переменная",
  observedLegend: "Пары данных",
  trendLegend: "Линия регрессии",
  choosePattern: "Выбери исходную закономерность",
  positiveMode: "Сильная положительная",
  noLinearMode: "Нет линейной закономерности",
  negativeMode: "Сильная отрицательная",
  scatterLabel: "Измени разброс точек",
  selectPoint: "Выбери точку для изменения",
  adjustPoint: "Измени значение второй переменной",
  metricsTitle: "Результаты в реальном времени",
  correlationLabel: "Коэффициент корреляции",
  determinationLabel: "Коэффициент детерминации",
  explainedLabel: "Вариация отклика, объясняемая моделью",
  play: "Запустить симуляцию",
  pause: "Приостановить симуляцию",
  reset: "Сбросить",
  examplesTitle: "Примеры с решениями",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  questionLabel: "Задача",
  discussionLabel: "Пошаговое решение",
  answerLabel: "Ответ и смысл",
  examples: [
    {
      title: "Прочитай знак и величину",
      prompt:
        "В одном исследовании связь между временем занятий и результатом теста обобщили коэффициентом корреляции. Определи направление и силу, затем истолкуй коэффициент детерминации.",
      questionMath: "r=0.82",
      steps: [
        "Проверь знак, чтобы определить направление связи.",
        "Абсолютное значение, близкое к 1, означает сильную линейную закономерность.",
        "Возведи корреляцию в квадрат, чтобы получить коэффициент детерминации.",
        "Переведи результат в проценты для удобства толкования.",
      ],
      math: [
        "r>0",
        "|r|=0.82",
        "r^2=(0.82)^2=0.6724",
        "0.6724\\times100\\%=67.24\\%",
      ],
      answerMath: "r=0.82,\\quad r^2=0.6724=67.24\\%",
      conclusion:
        "Связь положительная и сильная. В этих данных линейная модель с временем занятий объясняет значительную часть вариации результатов теста. Это не доля учеников, которым гарантирован определённый результат.",
    },
    {
      title: "Вычисли корреляцию по сводным данным",
      prompt:
        "В сводных данных приведены сумма произведений отклонений и суммы квадратов отклонений для каждой переменной. Найди корреляцию и коэффициент детерминации.",
      questionMath: "S_{xy}=-36,\\quad S_{xx}=16,\\quad S_{yy}=144",
      steps: [
        "Запиши формулу корреляции с данными суммами отклонений.",
        "Вычисли знаменатель — корень из произведения двух сумм квадратов.",
        "Раздели числитель на знаменатель и определи знак и величину.",
        "Возведи корреляцию в квадрат и представь результат в процентах.",
      ],
      math: [
        "r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}",
        "\\sqrt{16\\times144}=\\sqrt{2304}=48",
        "r=\\frac{-36}{48}=-0.75",
        "r^2=(-0.75)^2=0.5625=56.25\\%",
      ],
      answerMath: "r=-0.75,\\quad r^2=0.5625=56.25\\%",
      conclusion:
        "Линейная закономерность отрицательная и достаточно сильная. Модель объясняет более половины вариации отклика в данных; остальное этой моделью не объясняется.",
    },
    {
      title: "Проверь утверждение о детерминации",
      prompt:
        "В отчёте анализируется связь времени поездки со средней скоростью на изученных маршрутах. Читатель говорит: «Большая часть вариации средней скорости вызвана временем поездки, и связь положительная». Проверь это утверждение.",
      questionMath: "r=-0.80",
      steps: [
        "Используй знак корреляции, чтобы определить направление закономерности.",
        "Возведи корреляцию в квадрат и найди долю вариации, объясняемую моделью.",
        "Объясни смысл этого процента для простой линейной модели.",
        "Раздели статистическую связь, утверждение о причине и направление корреляции.",
      ],
      math: [
        "r<0",
        "r^2=(-0.80)^2=0.64=64\\%",
        "r^2=0.64",
        "(-0.80)^2=(0.80)^2=0.64",
      ],
      answerMath: "r=-0.80,\\quad r^2=0.64",
      conclusion:
        "Коэффициент детерминации — это доля вариации средней скорости, объясняемая линейной моделью в данных, а не доля, вызванная временем поездки. Связь остаётся отрицательной, потому что корреляция имеет знак минус.",
    },
  ],
  tipTitle: "Полезный совет",
  tip:
    "Читай корреляцию в два шага: знак показывает направление, абсолютное значение — силу. После возведения в квадрат знак исчезает, поэтому коэффициент детерминации не показывает направление связи.",
  outroTitle: "Исследуй закономерность!",
  outro:
    "Попробуй разные закономерности в Лаборатории корреляции. Перемести одну точку и наблюдай за изменениями. Сможешь объяснить, почему одна крайняя точка может сделать связь намного сильнее или слабее?",
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, LessonCopy>;

type Point = { x: number; y: number };
type Pattern = "positive" | "none" | "negative";

const difficultyStyles = [
  "border-emerald-300/20 bg-emerald-400/10 text-emerald-200",
  "border-amber-300/20 bg-amber-400/10 text-amber-200",
  "border-rose-300/20 bg-rose-400/10 text-rose-200",
];

const X_OFFSETS = [-3, -2, -1, 0, 1, 2, 3];
const NOISE_PATTERN = [1, -2, 1, 0, 1, -2, 1];

const makePoints = (pattern: Pattern, spread: number): Point[] => {
  const slope = pattern === "positive" ? 8 : pattern === "negative" ? -8 : 0;
  return X_OFFSETS.map((offset, index) => ({
    x: index + 1,
    y: 50 + slope * offset + spread * NOISE_PATTERN[index],
  }));
};

const getStats = (points: Point[]) => {
  const meanX = points.reduce((sum, point) => sum + point.x, 0) / points.length;
  const meanY = points.reduce((sum, point) => sum + point.y, 0) / points.length;
  const sxx = points.reduce((sum, point) => sum + (point.x - meanX) ** 2, 0);
  const syy = points.reduce((sum, point) => sum + (point.y - meanY) ** 2, 0);
  const sxy = points.reduce(
    (sum, point) => sum + (point.x - meanX) * (point.y - meanY),
    0,
  );
  const correlation = sxy / Math.sqrt(sxx * syy);
  const r = Math.max(-1, Math.min(1, correlation));
  const slope = sxy / sxx;
  return { r, rSquared: r ** 2, slope, intercept: meanY - slope * meanX };
};

const formatNumber = (value: number, language: Language) =>
  new Intl.NumberFormat(language, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: false,
  }).format(value);

const formatMathNumber = (value: number, language: Language) => {
  const formatted = formatNumber(value, language);
  return language === "id" || language === "ru"
    ? formatted.replace(",", "{,}")
    : formatted;
};

const patternStyles: Record<Pattern, string> = {
  positive: "border-emerald-300/30 bg-emerald-400/15 text-emerald-100",
  none: "border-amber-300/30 bg-amber-400/15 text-amber-100",
  negative: "border-rose-300/30 bg-rose-400/15 text-rose-100",
};

const CorrelationLab = ({
  copy,
  language,
}: {
  copy: LessonCopy;
  language: Language;
}) => {
  const [simulation, setSimulation] = useState(() => ({
    pattern: "positive" as Pattern,
    spread: 3,
    points: makePoints("positive", 3),
  }));
  const [selectedIndex, setSelectedIndex] = useState(6);
  const [isPlaying, setIsPlaying] = useState(false);
  const stats = getStats(simulation.points);
  const selectedPoint = simulation.points[selectedIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSimulation((current) => {
        const spread = current.spread >= 12 ? 1 : current.spread + 1;
        return {
          ...current,
          spread,
          points: makePoints(current.pattern, spread),
        };
      });
    }, 500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const choosePattern = (pattern: Pattern) => {
    setSimulation((current) => ({
      ...current,
      pattern,
      points: makePoints(pattern, current.spread),
    }));
  };

  const changeSpread = (spread: number) => {
    setSimulation((current) => ({
      ...current,
      spread,
      points: makePoints(current.pattern, spread),
    }));
  };

  const changeSelectedY = (y: number) => {
    setSimulation((current) => ({
      ...current,
      points: current.points.map((point, index) =>
        index === selectedIndex ? { ...point, y } : point,
      ),
    }));
  };

  const reset = () => {
    setIsPlaying(false);
    setSelectedIndex(6);
    setSimulation({
      pattern: "positive",
      spread: 3,
      points: makePoints("positive", 3),
    });
  };

  const xPosition = (value: number) => 70 + ((value - 1) / 6) * 380;
  const yPosition = (value: number) => 278 - (value / 100) * 230;
  const lineStart = stats.intercept + stats.slope;
  const lineEnd = stats.intercept + stats.slope * 7;

  return (
    <section className="rounded-3xl border border-cyan-300/20 bg-slate-900/80 p-4 shadow-xl shadow-cyan-950/30 sm:p-6">
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-200">
          <Waves aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-xl font-black text-cyan-100">
            {copy.visualTitle}
          </h2>
          <p className="mt-1 text-sm leading-6 text-slate-300">
            {copy.visualInstructions}
          </p>
        </div>
        <div className="hidden motion-safe:animate-bounce sm:block" aria-hidden="true">
          <svg viewBox="0 0 64 64" className="h-14 w-14">
            <circle cx="32" cy="32" r="27" fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
            <circle cx="23" cy="28" r="3" fill="#0f172a" />
            <circle cx="41" cy="28" r="3" fill="#0f172a" />
            <path d="M22 38 Q32 48 42 38" fill="none" stroke="#0f172a" strokeLinecap="round" strokeWidth="3" />
            <path d="M8 16 L12 10 M52 10 L56 16" stroke="#f97316" strokeLinecap="round" strokeWidth="4" />
          </svg>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(260px,0.8fr)]">
        <div className="overflow-hidden rounded-2xl border border-sky-200 bg-slate-50 p-2 sm:p-3">
          <svg
            viewBox="0 0 490 340"
            className="h-auto w-full"
            role="img"
            aria-label={copy.plotAria}
          >
            <rect x="0" y="0" width="490" height="340" rx="14" fill="#f8fafc" />
            <rect x="58" y="34" width="404" height="250" rx="8" fill="#ffffff" stroke="#cbd5e1" />
            {[0, 20, 40, 60, 80, 100].map((tick) => (
              <g key={`y-${tick}`}>
                <line
                  x1="70"
                  y1={yPosition(tick)}
                  x2="450"
                  y2={yPosition(tick)}
                  stroke="#dbeafe"
                  strokeDasharray="4 5"
                />
                <text
                  x="58"
                  y={yPosition(tick) + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="#475569"
                >
                  {tick}
                </text>
              </g>
            ))}
            {[1, 2, 3, 4, 5, 6, 7].map((tick) => (
              <g key={`x-${tick}`}>
                <line
                  x1={xPosition(tick)}
                  y1="48"
                  x2={xPosition(tick)}
                  y2="278"
                  stroke="#e2e8f0"
                  strokeDasharray="4 5"
                />
                <text
                  x={xPosition(tick)}
                  y="296"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#475569"
                >
                  {tick}
                </text>
              </g>
            ))}
            <line x1="70" y1="278" x2="450" y2="278" stroke="#334155" strokeWidth="2" />
            <line x1="70" y1="278" x2="70" y2="48" stroke="#334155" strokeWidth="2" />
            <line
              x1={xPosition(1)}
              y1={yPosition(lineStart)}
              x2={xPosition(7)}
              y2={yPosition(lineEnd)}
              stroke="#7c3aed"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {simulation.points.map((point, index) => (
              <circle
                key={`point-${index}`}
                cx={xPosition(point.x)}
                cy={yPosition(point.y)}
                r={index === selectedIndex ? 9 : 6}
                fill={index === selectedIndex ? "#facc15" : "#0ea5e9"}
                stroke={index === selectedIndex ? "#a16207" : "#ffffff"}
                strokeWidth="2"
                style={{ transition: "cx 220ms ease, cy 220ms ease" }}
              >
                <title>{copy.observedLegend} {index + 1}</title>
              </circle>
            ))}
            <text
              x="260"
              y="325"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#0f172a"
            >
              {copy.xAxis}
            </text>
            <text
              x="16"
              y="160"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#0f172a"
              transform="rotate(-90 16 160)"
            >
              {copy.yAxis}
            </text>
          </svg>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 px-2 pb-2 text-xs font-semibold text-slate-700">
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-sky-500" aria-hidden="true" />
              {copy.observedLegend}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1 w-5 rounded-full bg-violet-600" aria-hidden="true" />
              {copy.trendLegend}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div
            role="group"
            aria-label={copy.choosePattern}
            className="rounded-2xl border border-white/10 bg-white/5 p-3"
          >
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-slate-300">
              {copy.choosePattern}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {([
                ["positive", copy.positiveMode],
                ["none", copy.noLinearMode],
                ["negative", copy.negativeMode],
              ] as const).map(([pattern, label]) => (
                <button
                  key={pattern}
                  type="button"
                  aria-pressed={simulation.pattern === pattern}
                  onClick={() => choosePattern(pattern)}
                  className={`rounded-lg border px-2 py-2 text-[10px] font-bold leading-4 transition sm:text-xs ${
                    simulation.pattern === pattern
                      ? patternStyles[pattern]
                      : "border-white/10 bg-slate-950/30 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <label className="block rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-slate-200">
            <span className="mb-2 flex justify-between gap-2 font-semibold">
              <span>{copy.scatterLabel}</span>
              <InlineMath math={`${simulation.spread}`} />
            </span>
            <input
              type="range"
              min="1"
              max="12"
              step="1"
              value={simulation.spread}
              onChange={(event) => {
                setIsPlaying(false);
                changeSpread(Number(event.target.value));
              }}
              className="w-full accent-cyan-400"
              aria-label={copy.scatterLabel}
            />
          </label>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-slate-300">
              {copy.selectPoint}
            </p>
            <div className="flex flex-wrap gap-2">
              {simulation.points.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`${copy.selectPoint} ${index + 1}`}
                  aria-pressed={selectedIndex === index}
                  onClick={() => setSelectedIndex(index)}
                  className={`h-8 w-8 rounded-lg border text-xs font-bold ${
                    selectedIndex === index
                      ? "border-amber-300 bg-amber-300/20 text-amber-100"
                      : "border-white/10 bg-slate-950/30 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>

          <label className="block rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-slate-200">
            <span className="mb-2 flex justify-between gap-2 font-semibold">
              <span>{copy.adjustPoint}</span>
              <InlineMath math={`y=${selectedPoint.y}`} />
            </span>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={selectedPoint.y}
              onChange={(event) => {
                setIsPlaying(false);
                changeSelectedY(Number(event.target.value));
              }}
              className="w-full accent-amber-300"
              aria-label={copy.adjustPoint}
            />
          </label>

          <div
            aria-live="polite"
            className="space-y-2 rounded-2xl border border-white/10 bg-slate-950/50 p-3 text-xs text-slate-300"
          >
            <p className="mb-1 text-xs font-black uppercase tracking-wider text-cyan-200">
              {copy.metricsTitle}
            </p>
            <p>
              {copy.correlationLabel}:{" "}
              <InlineMath math={`r=${formatMathNumber(stats.r, language)}`} />
            </p>
            <p>
              {copy.determinationLabel}:{" "}
              <InlineMath math={`r^2=${formatMathNumber(stats.rSquared, language)}`} />
            </p>
            <p>
              {copy.explainedLabel}:{" "}
              <InlineMath math={`${formatMathNumber(stats.rSquared * 100, language)}\\%`} />
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              aria-pressed={isPlaying}
              onClick={() => setIsPlaying((playing) => !playing)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500/20 px-3 py-2.5 text-xs font-bold text-cyan-100 ring-1 ring-cyan-300/25 transition hover:bg-cyan-500/30"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4" aria-hidden="true" />
              )}
              {isPlaying ? copy.pause : copy.play}
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-3 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {copy.reset}
            </button>
          </div>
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
          <span className={`rounded-full border px-3 py-1 text-xs font-black ${
            difficultyStyles[index]
          }`}>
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
            {example.steps.map((step, stepIndex) => {
              const formula = localizeFormula(example.math[stepIndex], language);
              return (
                <li
                  key={`${example.title}-${stepIndex}`}
                  className="flex gap-3 text-sm leading-6 text-slate-300"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-300/15 text-xs font-black text-cyan-100">
                    {stepIndex + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p>{step}</p>
                    {formula && (
                      <div className="mt-2 overflow-x-auto rounded-xl border border-cyan-300/15 bg-cyan-300/5 px-2 py-1 text-center text-slate-100">
                        <BlockMath math={formula} />
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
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

const SmaBivariatKorelasiPage = () => {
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
              <path d="M28 105 Q65 83 92 66 T153 25" fill="none" stroke="#a78bfa" strokeWidth="5" strokeLinecap="round" />
              {[[30, 104], [56, 88], [87, 67], [118, 52], [151, 26]].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#facc15" />
              ))}
              <circle cx="147" cy="24" r="12" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
              <circle cx="143" cy="22" r="1.5" fill="#0f172a" />
              <circle cx="151" cy="22" r="1.5" fill="#0f172a" />
              <path d="M143 28 Q147 32 151 28" fill="none" stroke="#0f172a" strokeWidth="1.5" />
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
            <h2 className="font-display text-xl font-black text-violet-100">
              {copy.summaryTitle}
            </h2>
          </div>
          <p className="text-sm leading-7 text-slate-200">{copy.summary}</p>
          <div className="my-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-center text-cyan-50">
              <p className="mb-2 text-xs font-black uppercase tracking-wider text-cyan-200">
                {copy.correlationTitle}
              </p>
              <BlockMath math="r=\\frac{\\sum_{i=1}^{n}(x_i-\\bar{x})(y_i-\\bar{y})}{\\sqrt{\\sum_{i=1}^{n}(x_i-\\bar{x})^2\\sum_{i=1}^{n}(y_i-\\bar{y})^2}}" />
              <p className="text-sm leading-6 text-slate-200">{copy.correlationText}</p>
              <div className="mt-2 rounded-xl bg-slate-950/40 px-2 py-1">
                <BlockMath math="-1\\le r\\le1" />
              </div>
            </div>
            <div className="rounded-2xl border border-fuchsia-300/20 bg-fuchsia-400/10 p-4 text-center text-fuchsia-50">
              <p className="mb-2 text-xs font-black uppercase tracking-wider text-fuchsia-200">
                {copy.determinationTitle}
              </p>
              <BlockMath math="R^2=r^2" />
              <p className="text-sm leading-6 text-slate-200">{copy.determinationText}</p>
              <div className="mt-2 rounded-xl bg-slate-950/40 px-2 py-1">
                <BlockMath math="0\\le R^2\\le1" />
              </div>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4">
              <h3 className="mb-2 font-bold text-emerald-100">{copy.flowTitle}</h3>
              <ol className="space-y-2 text-sm leading-6 text-slate-200">
                {copy.flowSteps.map((step, index) => (
                  <li key={step} className="flex gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-300/15 text-xs font-black text-emerald-100">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="mb-3 font-bold text-indigo-100">{copy.directionTitle} · {copy.strengthTitle}</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <article className="rounded-2xl border border-sky-300/20 bg-sky-400/10 p-4">
                  <h4 className="mb-2 font-bold text-sky-100">{copy.positiveTitle}</h4>
                  <p className="text-sm leading-6 text-slate-200">{copy.positiveText}</p>
                  <div className="mt-2 rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
                    <BlockMath math="r>0" />
                  </div>
                </article>
                <article className="rounded-2xl border border-rose-300/20 bg-rose-400/10 p-4">
                  <h4 className="mb-2 font-bold text-rose-100">{copy.negativeTitle}</h4>
                  <p className="text-sm leading-6 text-slate-200">{copy.negativeText}</p>
                  <div className="mt-2 rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
                    <BlockMath math="r<0" />
                  </div>
                </article>
              </div>
              <article className="mt-3 rounded-2xl border border-orange-300/20 bg-orange-400/10 p-4">
                <h4 className="mb-2 font-bold text-orange-100">{copy.strengthTitle}</h4>
                <p className="text-sm leading-6 text-slate-200">{copy.strengthText}</p>
                <div className="mt-2 rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
                  <BlockMath math="|r|\\to1" />
                </div>
              </article>
            </div>
          </div>
          <blockquote className="mt-4 rounded-2xl border-l-4 border-amber-300 bg-amber-300/10 p-4">
            <p className="mb-1 text-xs font-black uppercase tracking-wider text-amber-200">
              {copy.cautionTitle}
            </p>
            <p className="text-sm leading-6 text-amber-50">{copy.caution}</p>
          </blockquote>
        </section>

        <CorrelationLab copy={copy} language={language} />

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-black text-white">{copy.examplesTitle}</h2>
          {copy.examples.map((example, index) => (
            <ExampleCard
              key={example.title}
              copy={copy}
              index={index}
              level={levels[index]}
              language={language}
            />
          ))}
        </section>

        <aside className="rounded-3xl border border-amber-300/25 bg-gradient-to-r from-amber-400/10 to-orange-400/10 p-5 sm:p-6">
          <h2 className="mb-2 font-display text-lg font-black text-amber-100">{copy.tipTitle}</h2>
          <p className="text-sm leading-7 text-amber-50">{copy.tip}</p>
        </aside>

        <section className="rounded-3xl border border-cyan-300/20 bg-cyan-400/10 p-5 text-center sm:p-6">
          <h2 className="font-display text-xl font-black text-cyan-100">{copy.outroTitle}</h2>
          <p className="mx-auto mt-2 max-w-3xl text-sm leading-7 text-slate-200">{copy.outro}</p>
        </section>

        <div className="pb-2 text-center">
          <a
            href="/ruang-untuk-guru/sma/buku-animasi/statistika-data-bivariat"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {copy.back}
          </a>
        </div>
      </main>
    </div>
  );
};

export default SmaBivariatKorelasiPage;
