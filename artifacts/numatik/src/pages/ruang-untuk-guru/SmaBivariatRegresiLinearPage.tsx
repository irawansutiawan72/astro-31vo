import { useState } from "react";
import { ArrowLeft, BookOpen, RotateCcw, Sparkles, TrendingUp } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

type Point = { x: number; y: number };

const id = {
  title: "Menentukan Garis Regresi Linear",
  eyebrow: "STATISTIKA BIVARIAT · BUKU ANIMASI SMA",
  intro: "Dari sekumpulan titik, kita bisa mencari garis yang paling mewakili arah data. Ayo hitung garisnya, uji prediksi, lalu lihat apa yang terjadi saat satu titik digeser.",
  back: "Kembali ke Statistika Bivariat",
  summaryTitle: "Ringkasan Intisari",
  summary: "Garis regresi linear merangkum kecenderungan hubungan dua variabel kuantitatif. Garis ini membantu memperkirakan nilai variabel respons dari nilai prediktor, selama pola cukup linear dan penggunaannya masih masuk akal.",
  modelTitle: "Model garis",
  modelText: "Kita menulis nilai taksiran sebagai gabungan titik awal dan perubahan rata-rata pada setiap kenaikan satu satuan prediktor.",
  slopeTitle: "Kemiringan",
  slopeText: "Kemiringan menunjukkan perubahan taksiran respons ketika prediktor bertambah satu satuan.",
  interceptTitle: "Titik awal",
  interceptText: "Titik awal adalah nilai taksiran respons saat prediktor bernilai nol. Tafsirkan dalam konteks; kadang nilai nol berada di luar situasi data.",
  leastSquaresTitle: "Metode kuadrat terkecil",
  leastSquaresText: "Garis terbaik dipilih agar jumlah kuadrat selisih antara data asli dan nilai pada garis sekecil mungkin.",
  residualTitle: "Residual",
  residualText: "Residual adalah selisih nilai yang diamati dengan nilai taksirannya. Residual positif berarti titik berada di atas garis, sedangkan residual negatif berarti titik berada di bawah garis.",
  cautionTitle: "Jangan asal meramal",
  cautionText: "Gunakan garis terutama di dalam rentang data yang diamati. Prediksi jauh di luar rentang disebut ekstrapolasi dan bisa menyesatkan. Garis regresi juga tidak membuktikan hubungan sebab-akibat.",
  formulaTitle: "Rumus yang dipakai",
  visualTitle: "Bengkel Garis Regresi",
  visualInstructions: "Pilih satu titik, lalu geser posisinya dengan pengatur di bawah. Garis terbaik, residual, dan jumlah kesalahan kuadrat akan langsung berubah.",
  plotAria: "Diagram pencar dan garis regresi yang diperbarui saat data diubah.",
  xAxis: "Variabel prediktor",
  yAxis: "Variabel respons",
  point: "Titik",
  choosePoint: "Pilih titik yang akan digeser",
  adjustX: "Nilai variabel prediktor",
  adjustY: "Nilai variabel respons",
  fittedLine: "Garis regresi",
  prediction: "Taksiran pada titik terpilih",
  observed: "Nilai pengamatan",
  residualLabel: "Residual titik terpilih",
  sumSquares: "Jumlah kuadrat residual",
  reset: "Atur ulang data",
  examplesTitle: "Contoh Soal dan Pembahasan",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  questionLabel: "Soal",
  discussionLabel: "Pembahasan langkah demi langkah",
  conclusionLabel: "Jawaban dan makna",
  examples: [
    {
      title: "Garis dari pola yang sempurna",
      prompt: "Empat pengamatan mencatat lama latihan dan jumlah soal benar. Tentukan garis regresi, lalu gunakan garis itu untuk membuat taksiran pada waktu yang ditanyakan.",
      questionMath: "x=3.5",
      steps: [
        "Hitung rata-rata kedua kolom data.",
        "Hitung jumlah hasil kali simpangan dan jumlah kuadrat simpangan prediktor.",
        "Gunakan hasil itu untuk mencari kemiringan, lalu tentukan titik awal garis.",
        "Masukkan nilai waktu latihan yang ditanyakan ke garis regresi.",
      ],
      math: [
        "\\bar{x}=\\frac{1+2+3+4}{4}=2.5,\\quad \\bar{y}=\\frac{3+5+7+9}{4}=6",
        "\\sum (x_i-\\bar{x})(y_i-\\bar{y})=10,\\quad \\sum (x_i-\\bar{x})^2=5",
        "b=\\frac{10}{5}=2,\\quad a=\\bar{y}-b\\bar{x}=6-2(2.5)=1",
        "\\hat{y}=1+2(3.5)=8",
      ],
      answerMath: "\\hat{y}=1+2x,\\quad \\hat{y}(3.5)=8",
      conclusion: "Setiap pengamatan pada contoh ini tepat berada pada garis, sehingga taksirannya mengikuti pola data tanpa sisa.",
    },
    {
      title: "Menghitung garis dan membuat taksiran",
      prompt: "Tabel memuat lama belajar dan skor kuis dari lima pengamatan. Tentukan garis regresi, lalu taksir skor pada waktu yang ditanyakan.",
      questionMath: "x=4.5",
      steps: [
        "Cari rata-rata prediktor dan respons dari lima pasangan data.",
        "Jumlahkan hasil kali simpangan untuk pembilang dan kuadrat simpangan prediktor untuk penyebut.",
        "Hitung kemiringan dan titik awal, kemudian tulis persamaan garisnya.",
        "Substitusikan nilai 4,5 ke persamaan untuk memperoleh taksiran.",
      ],
      math: [
        "\\bar{x}=3,\\quad \\bar{y}=\\frac{28}{5}=5.6",
        "\\sum (x_i-\\bar{x})(y_i-\\bar{y})=13,\\quad \\sum (x_i-\\bar{x})^2=10",
        "b=\\frac{13}{10}=1.3,\\quad a=5.6-1.3(3)=1.7,\\quad \\hat{y}=1.7+1.3x",
        "\\hat{y}(4.5)=1.7+1.3(4.5)=7.55",
      ],
      answerMath: "\\hat{y}=1.7+1.3x,\\quad \\hat{y}(4.5)=7.55",
      conclusion: "Nilai prediktor yang ditanyakan berada di dalam rentang pengamatan, sehingga taksiran ini berupa interpolasi.",
    },
    {
      title: "Memeriksa residual dan pengaruh titik ekstrem",
      prompt: "Tabel memuat lima pasangan pengamatan. Tentukan garis regresi dan residual pada nilai prediktor yang ditanyakan, lalu bandingkan kemiringannya jika pengamatan terakhir tidak disertakan.",
      questionMath: "x=4",
      steps: [
        "Hitung rata-rata prediktor dan respons, lalu dapatkan jumlah simpangan hasil kali serta kuadrat simpangan.",
        "Gunakan rumus kuadrat terkecil untuk mencari kemiringan dan titik awal.",
        "Taksir respons pada nilai prediktor 4. Kurangi taksiran dari nilai pengamatan untuk memperoleh residual.",
        "Hitung ulang garis tanpa pasangan terakhir. Perubahan kemiringan menunjukkan bahwa titik ekstrem dapat memengaruhi model.",
      ],
      math: [
        "\\bar{x}=3,\\quad \\bar{y}=4.6,\\quad \\sum (x_i-\\bar{x})(y_i-\\bar{y})=15,\\quad \\sum (x_i-\\bar{x})^2=10",
        "b=\\frac{15}{10}=1.5,\\quad a=4.6-1.5(3)=0.1,\\quad \\hat{y}=0.1+1.5x",
        "\\hat{y}(4)=0.1+1.5(4)=6.1,\\quad e=4-6.1=-2.1",
        "b'=\\frac{4}{5}=0.8,\\quad \\hat{y}'=1.5+0.8x",
      ],
      answerMath: "\\hat{y}=0.1+1.5x,\\quad e_4=-2.1,\\quad b'=0.8",
      conclusion: "Pengamatan terakhir cukup berpengaruh terhadap kemiringan garis. Periksa apakah titik itu valid; jangan menghapusnya hanya karena mengubah hasil model.",
    },
  ],
  tipTitle: "Catatan penting",
  tip: "Sebutkan satuan kemiringan dan variabel yang diprediksi. Taksiran adalah perkiraan, bukan kepastian; konteks data selalu ikut menentukan apakah hasilnya masuk akal.",
  outroTitle: "Eksperimen dengan datamu!",
  outro: "Geser titik terpilih. Perhatikan apakah garis berputar, residual membesar, atau jumlah kuadrat residual berubah. Coba jelaskan mengapa satu titik bisa menggeser garis.",
} satisfies LessonCopy;

type RegressionExampleCopy = {
  title: string;
  prompt: string;
  questionMath: string;
  steps: [string, string, string, string];
  math: [string, string, string, string];
  answerMath: string;
  conclusion: string;
};

type LessonCopy = {
  title: string;
  eyebrow: string;
  intro: string;
  back: string;
  summaryTitle: string;
  summary: string;
  modelTitle: string;
  modelText: string;
  slopeTitle: string;
  slopeText: string;
  interceptTitle: string;
  interceptText: string;
  leastSquaresTitle: string;
  leastSquaresText: string;
  residualTitle: string;
  residualText: string;
  cautionTitle: string;
  cautionText: string;
  formulaTitle: string;
  visualTitle: string;
  visualInstructions: string;
  plotAria: string;
  xAxis: string;
  yAxis: string;
  point: string;
  choosePoint: string;
  adjustX: string;
  adjustY: string;
  fittedLine: string;
  prediction: string;
  observed: string;
  residualLabel: string;
  sumSquares: string;
  reset: string;
  examplesTitle: string;
  easyLabel: string;
  mediumLabel: string;
  hardLabel: string;
  questionLabel: string;
  discussionLabel: string;
  conclusionLabel: string;
  examples: [RegressionExampleCopy, RegressionExampleCopy, RegressionExampleCopy];
  tipTitle: string;
  tip: string;
  outroTitle: string;
  outro: string;
};

const en: LessonCopy = {
  title: "Finding the Linear Regression Line",
  eyebrow: "BIVARIATE STATISTICS · HIGH SCHOOL ANIMATED BOOK",
  intro: "A set of points can be summarized by a line that best follows its direction. Calculate that line, test a prediction, and see what happens when one point moves.",
  back: "Back to Bivariate Statistics",
  summaryTitle: "Key Takeaways",
  summary: "A linear regression line summarizes the trend between two quantitative variables. It estimates a response from a predictor when the pattern is reasonably linear and the prediction makes sense in context.",
  modelTitle: "The model",
  modelText: "We write the estimated value as a starting level plus the average change for each one-unit increase in the predictor.",
  slopeTitle: "Slope",
  slopeText: "The slope tells us how much the estimated response changes when the predictor increases by one unit.",
  interceptTitle: "Intercept",
  interceptText: "The intercept is the estimated response when the predictor is zero. Interpret it in context; zero may not be realistic for the data.",
  leastSquaresTitle: "Least squares",
  leastSquaresText: "The best-fit line is chosen to make the sum of squared differences between observed values and values on the line as small as possible.",
  residualTitle: "Residual",
  residualText: "A residual is the observed value minus its estimate. A positive residual puts the point above the line; a negative one puts it below.",
  cautionTitle: "Predict with care",
  cautionText: "Use the line mainly within the observed data range. A prediction far beyond that range is extrapolation and can mislead. Regression does not prove cause and effect.",
  formulaTitle: "Formulas to use",
  visualTitle: "Regression Line Workshop",
  visualInstructions: "Choose a point and move it with the controls below. The best-fit line, residual, and total squared error update right away.",
  plotAria: "Scatter plot and regression line that update when data points change.",
  xAxis: "Predictor variable",
  yAxis: "Response variable",
  point: "Point",
  choosePoint: "Choose a point to move",
  adjustX: "Predictor value",
  adjustY: "Response value",
  fittedLine: "Regression line",
  prediction: "Estimate for selected point",
  observed: "Observed value",
  residualLabel: "Selected-point residual",
  sumSquares: "Sum of squared residuals",
  reset: "Reset data",
  examplesTitle: "Worked Examples",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  questionLabel: "Question",
  discussionLabel: "Step-by-step solution",
  conclusionLabel: "Answer and meaning",
  examples: [
    {
      title: "A line through a perfect pattern",
      prompt: "Four observations record practice time and the number of correct answers. Find the regression line, then use it to estimate the response for the given predictor value.",
      questionMath: "x=3.5",
      steps: [
        "Find the mean of each data column.",
        "Calculate the sum of products of deviations and the sum of squared predictor deviations.",
        "Use these results to find the slope, then determine the line's intercept.",
        "Substitute the practice time from the question into the regression line.",
      ],
      math: [
        "\\bar{x}=\\frac{1+2+3+4}{4}=2.5,\\quad \\bar{y}=\\frac{3+5+7+9}{4}=6",
        "\\sum (x_i-\\bar{x})(y_i-\\bar{y})=10,\\quad \\sum (x_i-\\bar{x})^2=5",
        "b=\\frac{10}{5}=2,\\quad a=\\bar{y}-b\\bar{x}=6-2(2.5)=1",
        "\\hat{y}=1+2(3.5)=8",
      ],
      answerMath: "\\hat{y}=1+2x,\\quad \\hat{y}(3.5)=8",
      conclusion: "Every observation in this example lies exactly on the line, so the estimate follows the data pattern with no residual.",
    },
    {
      title: "Calculate a line and make an estimate",
      prompt: "The table records study time and quiz scores for five observations. Find the regression line and estimate the score for the predictor value given below.",
      questionMath: "x=4.5",
      steps: [
        "Find the means of the predictor and response across the five pairs.",
        "Sum the deviation products for the numerator and squared predictor deviations for the denominator.",
        "Calculate the slope and intercept, then write the line equation.",
        "Substitute 4.5 into the equation to get the estimate.",
      ],
      math: [
        "\\bar{x}=3,\\quad \\bar{y}=\\frac{28}{5}=5.6",
        "\\sum (x_i-\\bar{x})(y_i-\\bar{y})=13,\\quad \\sum (x_i-\\bar{x})^2=10",
        "b=\\frac{13}{10}=1.3,\\quad a=5.6-1.3(3)=1.7,\\quad \\hat{y}=1.7+1.3x",
        "\\hat{y}(4.5)=1.7+1.3(4.5)=7.55",
      ],
      answerMath: "\\hat{y}=1.7+1.3x,\\quad \\hat{y}(4.5)=7.55",
      conclusion: "The requested predictor value is inside the observed range, so this estimate is interpolation.",
    },
    {
      title: "Check a residual and an influential point",
      prompt: "The table contains five observation pairs. Find the regression line and residual for the requested predictor value, then compare the slope with the line formed without the final observation.",
      questionMath: "x=4",
      steps: [
        "Find the means, then the sum of deviation products and squared predictor deviations.",
        "Use least squares to find the slope and intercept.",
        "Estimate the response at predictor value 4. Subtract the estimate from the observed value to get the residual.",
        "Recalculate without the last pair. The slope change shows how an extreme point can influence the model.",
      ],
      math: [
        "\\bar{x}=3,\\quad \\bar{y}=4.6,\\quad \\sum (x_i-\\bar{x})(y_i-\\bar{y})=15,\\quad \\sum (x_i-\\bar{x})^2=10",
        "b=\\frac{15}{10}=1.5,\\quad a=4.6-1.5(3)=0.1,\\quad \\hat{y}=0.1+1.5x",
        "\\hat{y}(4)=0.1+1.5(4)=6.1,\\quad e=4-6.1=-2.1",
        "b'=\\frac{4}{5}=0.8,\\quad \\hat{y}'=1.5+0.8x",
      ],
      answerMath: "\\hat{y}=0.1+1.5x,\\quad e_4=-2.1,\\quad b'=0.8",
      conclusion: "The final observation has a noticeable effect on the slope. Check whether it is valid; do not remove it just because it changes the model.",
    },
  ],
  tipTitle: "Important note",
  tip: "State the slope's units and which variable is being predicted. An estimate is not a guarantee; the data's context determines whether it is sensible.",
  outroTitle: "Experiment with the data!",
  outro: "Move the selected point. Watch the line rotate, the residual grow, or the sum of squared residuals change. Explain why one point can shift the line.",
};

const msMY: LessonCopy = {
  title: "Menentukan Garis Regresi Linear",
  eyebrow: "STATISTIK BIVARIAT · BUKU ANIMASI SEKOLAH MENENGAH",
  intro: "Sekumpulan titik boleh diringkaskan dengan garis yang paling mewakili arahnya. Mari hitung garis itu, cuba satu anggaran dan lihat kesan apabila satu titik digerakkan.",
  back: "Kembali ke Statistik Bivariat",
  summaryTitle: "Inti Pati",
  summary: "Garis regresi linear merumuskan kecenderungan hubungan antara dua pemboleh ubah kuantitatif. Garis ini menganggarkan nilai respons daripada nilai peramal apabila polanya cukup linear dan anggaran itu munasabah.",
  modelTitle: "Model garis",
  modelText: "Nilai anggaran ditulis sebagai nilai permulaan ditambah perubahan purata bagi setiap kenaikan satu unit peramal.",
  slopeTitle: "Kecerunan",
  slopeText: "Kecerunan menunjukkan perubahan anggaran respons apabila peramal bertambah satu unit.",
  interceptTitle: "Pintasan",
  interceptText: "Pintasan ialah anggaran respons apabila peramal bernilai sifar. Tafsirkan mengikut konteks kerana sifar mungkin tidak munasabah dalam data.",
  leastSquaresTitle: "Kaedah kuasa dua terkecil",
  leastSquaresText: "Garis terbaik dipilih supaya jumlah kuasa dua beza antara nilai cerapan dengan nilai pada garis menjadi sekecil mungkin.",
  residualTitle: "Baki",
  residualText: "Baki ialah nilai cerapan ditolak nilai anggaran. Baki positif meletakkan titik di atas garis, manakala baki negatif meletakkannya di bawah garis.",
  cautionTitle: "Buat anggaran dengan cermat",
  cautionText: "Gunakan garis terutamanya dalam julat data yang diperhatikan. Anggaran jauh di luar julat ialah ekstrapolasi dan boleh mengelirukan. Regresi tidak membuktikan sebab dan akibat.",
  formulaTitle: "Rumus yang digunakan",
  visualTitle: "Bengkel Garis Regresi",
  visualInstructions: "Pilih satu titik dan gerakkannya menggunakan kawalan di bawah. Garis terbaik, baki dan jumlah kuasa dua ralat akan berubah serta-merta.",
  plotAria: "Plot serakan dan garis regresi yang berubah apabila titik data diubah.",
  xAxis: "Pemboleh ubah peramal",
  yAxis: "Pemboleh ubah respons",
  point: "Titik",
  choosePoint: "Pilih titik untuk digerakkan",
  adjustX: "Nilai pemboleh ubah peramal",
  adjustY: "Nilai pemboleh ubah respons",
  fittedLine: "Garis regresi",
  prediction: "Anggaran bagi titik terpilih",
  observed: "Nilai cerapan",
  residualLabel: "Baki titik terpilih",
  sumSquares: "Jumlah kuasa dua baki",
  reset: "Tetapkan semula data",
  examplesTitle: "Contoh Soalan dan Penyelesaian",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  questionLabel: "Soalan",
  discussionLabel: "Penyelesaian langkah demi langkah",
  conclusionLabel: "Jawapan dan makna",
  examples: [
    {
      title: "Garis bagi pola yang sempurna",
      prompt: "Empat cerapan merekodkan tempoh latihan dan bilangan jawapan betul. Tentukan garis regresi, kemudian gunakan garis itu untuk menganggarkan respons bagi nilai peramal yang diberikan.",
      questionMath: "x=3.5",
      steps: [
        "Cari min bagi setiap lajur data.",
        "Hitung jumlah hasil darab sisihan dan jumlah kuasa dua sisihan peramal.",
        "Gunakan hasil itu untuk mencari kecerunan, kemudian tentukan pintasan garis.",
        "Gantikan tempoh latihan yang ditanya ke dalam garis regresi.",
      ],
      math: [
        "\\bar{x}=\\frac{1+2+3+4}{4}=2.5,\\quad \\bar{y}=\\frac{3+5+7+9}{4}=6",
        "\\sum (x_i-\\bar{x})(y_i-\\bar{y})=10,\\quad \\sum (x_i-\\bar{x})^2=5",
        "b=\\frac{10}{5}=2,\\quad a=\\bar{y}-b\\bar{x}=6-2(2.5)=1",
        "\\hat{y}=1+2(3.5)=8",
      ],
      answerMath: "\\hat{y}=1+2x,\\quad \\hat{y}(3.5)=8",
      conclusion: "Semua cerapan contoh ini terletak tepat pada garis, jadi anggarannya mengikuti pola data tanpa baki.",
    },
    {
      title: "Mengira garis dan membuat anggaran",
      prompt: "Jadual merekodkan tempoh belajar dan markah kuiz bagi lima cerapan. Tentukan garis regresi dan anggarkan markah bagi nilai peramal yang diberikan.",
      questionMath: "x=4.5",
      steps: [
        "Cari min peramal dan respons daripada lima pasangan data.",
        "Jumlahkan hasil darab sisihan sebagai pengangka dan kuasa dua sisihan peramal sebagai penyebut.",
        "Hitung kecerunan dan pintasan, kemudian tulis persamaan garis.",
        "Gantikan 4.5 ke dalam persamaan untuk mendapatkan anggaran.",
      ],
      math: [
        "\\bar{x}=3,\\quad \\bar{y}=\\frac{28}{5}=5.6",
        "\\sum (x_i-\\bar{x})(y_i-\\bar{y})=13,\\quad \\sum (x_i-\\bar{x})^2=10",
        "b=\\frac{13}{10}=1.3,\\quad a=5.6-1.3(3)=1.7,\\quad \\hat{y}=1.7+1.3x",
        "\\hat{y}(4.5)=1.7+1.3(4.5)=7.55",
      ],
      answerMath: "\\hat{y}=1.7+1.3x,\\quad \\hat{y}(4.5)=7.55",
      conclusion: "Nilai peramal yang ditanya berada dalam julat cerapan, maka anggaran ini ialah interpolasi.",
    },
    {
      title: "Menyemak baki dan titik berpengaruh",
      prompt: "Jadual memuatkan lima pasangan cerapan. Tentukan garis regresi dan baki bagi nilai peramal yang ditanya, kemudian bandingkan kecerunannya tanpa cerapan terakhir.",
      questionMath: "x=4",
      steps: [
        "Cari min, kemudian jumlah hasil darab sisihan dan kuasa dua sisihan peramal.",
        "Gunakan kaedah kuasa dua terkecil untuk mendapatkan kecerunan dan pintasan.",
        "Anggarkan respons pada nilai peramal 4. Tolak anggaran daripada nilai cerapan untuk memperoleh baki.",
        "Kira semula tanpa pasangan terakhir. Perubahan kecerunan menunjukkan pengaruh titik ekstrem terhadap model.",
      ],
      math: [
        "\\bar{x}=3,\\quad \\bar{y}=4.6,\\quad \\sum (x_i-\\bar{x})(y_i-\\bar{y})=15,\\quad \\sum (x_i-\\bar{x})^2=10",
        "b=\\frac{15}{10}=1.5,\\quad a=4.6-1.5(3)=0.1,\\quad \\hat{y}=0.1+1.5x",
        "\\hat{y}(4)=0.1+1.5(4)=6.1,\\quad e=4-6.1=-2.1",
        "b'=\\frac{4}{5}=0.8,\\quad \\hat{y}'=1.5+0.8x",
      ],
      answerMath: "\\hat{y}=0.1+1.5x,\\quad e_4=-2.1,\\quad b'=0.8",
      conclusion: "Cerapan terakhir memberi kesan yang ketara pada kecerunan. Semak kesahihannya; jangan membuangnya hanya kerana garis berubah.",
    },
  ],
  tipTitle: "Catatan penting",
  tip: "Nyatakan unit kecerunan dan pemboleh ubah yang dianggarkan. Anggaran bukan kepastian; konteks data menentukan sama ada hasilnya munasabah.",
  outroTitle: "Eksperimen dengan data!",
  outro: "Gerakkan titik terpilih. Perhatikan garis berpusing, baki bertambah atau jumlah kuasa dua baki berubah. Cuba jelaskan mengapa satu titik boleh mengubah garis.",
};

const ja: LessonCopy = {
  title: "線形回帰直線を求める",
  eyebrow: "二変量統計 · 高校アニメーション教材",
  intro: "点の集まりを、その傾向に最もよく沿う直線でまとめられます。直線を計算し、予測を試し、点を動かしたときの変化を見てみましょう。",
  back: "二変量統計に戻る",
  summaryTitle: "要点まとめ",
  summary: "線形回帰直線は、2つの量的変数の傾向を要約します。関係がほぼ直線的で、予測が状況に合う場合に、説明変数から目的変数を推定するために使います。",
  modelTitle: "直線のモデル",
  modelText: "推定値は、基準となる値と、説明変数が1単位増えるごとの平均的な変化で表します。",
  slopeTitle: "傾き",
  slopeText: "説明変数が1単位増えたとき、推定される目的変数がどれだけ変化するかを表します。",
  interceptTitle: "切片",
  interceptText: "説明変数が0のときの目的変数の推定値です。データの状況によっては、0が現実的でない場合もあります。",
  leastSquaresTitle: "最小二乗法",
  leastSquaresText: "観測値と直線上の値との差の二乗和が最小になるように、最もよく当てはまる直線を選びます。",
  residualTitle: "残差",
  residualText: "残差は観測値から推定値を引いた差です。正なら点は直線より上、負なら下にあります。",
  cautionTitle: "予測は慎重に",
  cautionText: "直線は主に観測データの範囲内で使います。範囲を大きく外れた予測は外挿と呼ばれ、誤解を招くことがあります。回帰は因果関係の証明ではありません。",
  formulaTitle: "使用する公式",
  visualTitle: "回帰直線ワークショップ",
  visualInstructions: "点を選び、下の操作で位置を動かしましょう。最適な直線、残差、残差平方和がすぐに更新されます。",
  plotAria: "データ点を動かすと更新される散布図と回帰直線。",
  xAxis: "説明変数",
  yAxis: "目的変数",
  point: "点",
  choosePoint: "動かす点を選ぶ",
  adjustX: "説明変数の値",
  adjustY: "目的変数の値",
  fittedLine: "回帰直線",
  prediction: "選択した点の推定値",
  observed: "観測値",
  residualLabel: "選択点の残差",
  sumSquares: "残差平方和",
  reset: "データをリセット",
  examplesTitle: "例題と詳しい解説",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  questionLabel: "問題",
  discussionLabel: "段階的な解き方",
  conclusionLabel: "答えと意味",
  examples: [
    {
      title: "完全な傾向から直線を求める",
      prompt: "練習時間と正解数を4回記録しました。回帰直線を求め、指定された説明変数の値に対する応答を推定してください。",
      questionMath: "x=3.5",
      steps: [
        "データの各列の平均を求めます。",
        "偏差の積の和と、説明変数の偏差平方和を計算します。",
        "結果から傾きを求め、直線の切片を計算します。",
        "問われた練習時間を回帰直線に代入します。",
      ],
      math: [
        "\\bar{x}=\\frac{1+2+3+4}{4}=2.5,\\quad \\bar{y}=\\frac{3+5+7+9}{4}=6",
        "\\sum (x_i-\\bar{x})(y_i-\\bar{y})=10,\\quad \\sum (x_i-\\bar{x})^2=5",
        "b=\\frac{10}{5}=2,\\quad a=\\bar{y}-b\\bar{x}=6-2(2.5)=1",
        "\\hat{y}=1+2(3.5)=8",
      ],
      answerMath: "\\hat{y}=1+2x,\\quad \\hat{y}(3.5)=8",
      conclusion: "この例では、すべての観測点が直線上にあるため、推定値は残差なくデータの傾向に一致します。",
    },
    {
      title: "直線を計算して値を推定する",
      prompt: "表は5回分の学習時間と小テストの点数を記録しています。回帰直線を求め、指定された説明変数の値で点数を推定してください。",
      questionMath: "x=4.5",
      steps: [
        "5組のデータから説明変数と目的変数の平均を求めます。",
        "偏差の積の和を分子、説明変数の偏差平方和を分母として計算します。",
        "傾きと切片を求め、直線の式を書きます。",
        "式に4.5を代入して推定値を求めます。",
      ],
      math: [
        "\\bar{x}=3,\\quad \\bar{y}=\\frac{28}{5}=5.6",
        "\\sum (x_i-\\bar{x})(y_i-\\bar{y})=13,\\quad \\sum (x_i-\\bar{x})^2=10",
        "b=\\frac{13}{10}=1.3,\\quad a=5.6-1.3(3)=1.7,\\quad \\hat{y}=1.7+1.3x",
        "\\hat{y}(4.5)=1.7+1.3(4.5)=7.55",
      ],
      answerMath: "\\hat{y}=1.7+1.3x,\\quad \\hat{y}(4.5)=7.55",
      conclusion: "指定された説明変数の値は観測範囲内なので、この推定は内挿です。",
    },
    {
      title: "残差と影響の大きい点を確認する",
      prompt: "表には5組の観測値があります。回帰直線と指定された値での残差を求め、最後の観測を除いた直線の傾きと比べてください。",
      questionMath: "x=4",
      steps: [
        "平均を求め、偏差の積の和と説明変数の偏差平方和を計算します。",
        "最小二乗法で傾きと切片を求めます。",
        "説明変数が4のときの推定値を計算し、観測値から引いて残差を求めます。",
        "最後の組を除いて再計算します。傾きの変化から、極端な点の影響を確認します。",
      ],
      math: [
        "\\bar{x}=3,\\quad \\bar{y}=4.6,\\quad \\sum (x_i-\\bar{x})(y_i-\\bar{y})=15,\\quad \\sum (x_i-\\bar{x})^2=10",
        "b=\\frac{15}{10}=1.5,\\quad a=4.6-1.5(3)=0.1,\\quad \\hat{y}=0.1+1.5x",
        "\\hat{y}(4)=0.1+1.5(4)=6.1,\\quad e=4-6.1=-2.1",
        "b'=\\frac{4}{5}=0.8,\\quad \\hat{y}'=1.5+0.8x",
      ],
      answerMath: "\\hat{y}=0.1+1.5x,\\quad e_4=-2.1,\\quad b'=0.8",
      conclusion: "最後の観測は傾きに大きな影響を与えています。その値が正しいか確認し、直線が変わるという理由だけで削除してはいけません。",
    },
  ],
  tipTitle: "大切な注意",
  tip: "傾きの単位と、どの変数を予測するかを示しましょう。推定値は確実な値ではありません。妥当性はデータの状況によって決まります。",
  outroTitle: "データを動かしてみよう！",
  outro: "選んだ点を動かして、直線の回転、残差、残差平方和の変化を観察しましょう。1つの点が直線を動かす理由を説明してください。",
};

const zhCN: LessonCopy = {
  title: "求线性回归直线",
  eyebrow: "双变量统计 · 高中动画教材",
  intro: "可以用一条最能体现点群趋势的直线来概括数据。一起计算直线、尝试预测，再观察移动一个点会发生什么。",
  back: "返回双变量统计",
  summaryTitle: "核心要点",
  summary: "线性回归直线概括两个定量变量之间的趋势。当关系大致呈线性且预测符合实际背景时，可以用它根据预测变量估计响应变量。",
  modelTitle: "直线模型",
  modelText: "估计值由起始水平和预测变量每增加一个单位时的平均变化组成。",
  slopeTitle: "斜率",
  slopeText: "斜率表示预测变量增加一个单位时，响应变量的估计值会改变多少。",
  interceptTitle: "截距",
  interceptText: "截距是预测变量为零时响应变量的估计值。要结合背景解释；零值有时不符合数据情境。",
  leastSquaresTitle: "最小二乘法",
  leastSquaresText: "选择一条直线，使观测值与直线上估计值之差的平方和尽可能小。",
  residualTitle: "残差",
  residualText: "残差等于观测值减去估计值。残差为正时点在直线上方，为负时点在直线下方。",
  cautionTitle: "谨慎预测",
  cautionText: "主要在观测数据范围内使用这条直线。远超范围的预测称为外推，可能造成误导。回归也不能证明因果关系。",
  formulaTitle: "使用的公式",
  visualTitle: "回归直线工作坊",
  visualInstructions: "选择一个点，用下面的控件移动它。最佳拟合直线、残差和残差平方和会立即更新。",
  plotAria: "数据点变化时同步更新的散点图和回归直线。",
  xAxis: "预测变量",
  yAxis: "响应变量",
  point: "点",
  choosePoint: "选择要移动的点",
  adjustX: "预测变量的值",
  adjustY: "响应变量的值",
  fittedLine: "回归直线",
  prediction: "所选点的估计值",
  observed: "观测值",
  residualLabel: "所选点的残差",
  sumSquares: "残差平方和",
  reset: "重置数据",
  examplesTitle: "例题与详细解析",
  easyLabel: "简单",
  mediumLabel: "中等",
  hardLabel: "困难",
  questionLabel: "题目",
  discussionLabel: "分步解答",
  conclusionLabel: "答案与含义",
  examples: [
    {
      title: "从完美趋势求直线",
      prompt: "四次观测记录了练习时间和答对题数。求回归直线，并根据给出的预测变量取值估计响应。",
      questionMath: "x=3.5",
      steps: [
        "分别求出两列数据的平均值。",
        "计算偏差乘积之和，以及预测变量偏差平方和。",
        "用这些结果求斜率，再求直线截距。",
        "把题目中的练习时间代入回归直线。",
      ],
      math: [
        "\\bar{x}=\\frac{1+2+3+4}{4}=2.5,\\quad \\bar{y}=\\frac{3+5+7+9}{4}=6",
        "\\sum (x_i-\\bar{x})(y_i-\\bar{y})=10,\\quad \\sum (x_i-\\bar{x})^2=5",
        "b=\\frac{10}{5}=2,\\quad a=\\bar{y}-b\\bar{x}=6-2(2.5)=1",
        "\\hat{y}=1+2(3.5)=8",
      ],
      answerMath: "\\hat{y}=1+2x,\\quad \\hat{y}(3.5)=8",
      conclusion: "本例中的每个观测点都恰好落在直线上，因此估计值没有残差并符合数据趋势。",
    },
    {
      title: "计算直线并作出估计",
      prompt: "表格记录了五次学习时间和测验分数。求回归直线，并估计给定预测变量取值对应的分数。",
      questionMath: "x=4.5",
      steps: [
        "根据五组数据求预测变量和响应变量的平均值。",
        "把偏差乘积之和作为分子，把预测变量偏差平方和作为分母。",
        "求斜率和截距，再写出直线方程。",
        "把4.5代入方程，得到估计值。",
      ],
      math: [
        "\\bar{x}=3,\\quad \\bar{y}=\\frac{28}{5}=5.6",
        "\\sum (x_i-\\bar{x})(y_i-\\bar{y})=13,\\quad \\sum (x_i-\\bar{x})^2=10",
        "b=\\frac{13}{10}=1.3,\\quad a=5.6-1.3(3)=1.7,\\quad \\hat{y}=1.7+1.3x",
        "\\hat{y}(4.5)=1.7+1.3(4.5)=7.55",
      ],
      answerMath: "\\hat{y}=1.7+1.3x,\\quad \\hat{y}(4.5)=7.55",
      conclusion: "题目给出的预测变量取值位于观测范围内，因此这是内插估计。",
    },
    {
      title: "检查残差和影响较大的点",
      prompt: "表格中有五组观测数据。求回归直线和指定预测变量取值时的残差，再与去掉最后一组观测后的斜率比较。",
      questionMath: "x=4",
      steps: [
        "求平均值，再计算偏差乘积之和和预测变量偏差平方和。",
        "用最小二乘法求斜率和截距。",
        "计算预测变量为4时的估计值，用观测值减去估计值求残差。",
        "去掉最后一组后重新计算。斜率变化体现了极端点对模型的影响。",
      ],
      math: [
        "\\bar{x}=3,\\quad \\bar{y}=4.6,\\quad \\sum (x_i-\\bar{x})(y_i-\\bar{y})=15,\\quad \\sum (x_i-\\bar{x})^2=10",
        "b=\\frac{15}{10}=1.5,\\quad a=4.6-1.5(3)=0.1,\\quad \\hat{y}=0.1+1.5x",
        "\\hat{y}(4)=0.1+1.5(4)=6.1,\\quad e=4-6.1=-2.1",
        "b'=\\frac{4}{5}=0.8,\\quad \\hat{y}'=1.5+0.8x",
      ],
      answerMath: "\\hat{y}=0.1+1.5x,\\quad e_4=-2.1,\\quad b'=0.8",
      conclusion: "最后一组观测会明显影响斜率。先检查它是否有效，不要只因为它改变了直线就删除。",
    },
  ],
  tipTitle: "重要提示",
  tip: "说明斜率的单位以及要预测哪个变量。估计值并非保证值；是否合理要结合数据背景判断。",
  outroTitle: "动手试试这些数据！",
  outro: "移动选中的点，观察直线旋转、残差增大或残差平方和变化。试着解释为什么一个点能改变直线。",
};

const ru: LessonCopy = {
  title: "Как найти линейную регрессионную прямую",
  eyebrow: "ДВУМЕРНАЯ СТАТИСТИКА · ШКОЛЬНЫЙ ИНТЕРАКТИВНЫЙ УРОК",
  intro: "Облако точек можно описать прямой, которая лучше всего передаёт его направление. Рассчитай прямую, проверь прогноз и посмотри, что изменится, если передвинуть точку.",
  back: "К двумерной статистике",
  summaryTitle: "Главное",
  summary: "Линейная регрессионная прямая описывает тенденцию между двумя количественными переменными. Она помогает оценить отклик по предиктору, если зависимость примерно линейна и прогноз имеет смысл в контексте.",
  modelTitle: "Модель прямой",
  modelText: "Оценка состоит из начального значения и среднего изменения при увеличении предиктора на одну единицу.",
  slopeTitle: "Наклон",
  slopeText: "Наклон показывает, насколько изменится оценка отклика при увеличении предиктора на одну единицу.",
  interceptTitle: "Свободный член",
  interceptText: "Это оценка отклика при нулевом значении предиктора. Учитывай контекст: ноль может быть нереалистичным для этих данных.",
  leastSquaresTitle: "Метод наименьших квадратов",
  leastSquaresText: "Выбирается прямая, для которой сумма квадратов разностей между наблюдениями и значениями на прямой минимальна.",
  residualTitle: "Остаток",
  residualText: "Остаток равен наблюдаемому значению минус оценка. Положительный остаток означает, что точка выше прямой, отрицательный — ниже.",
  cautionTitle: "Прогнозируй осторожно",
  cautionText: "Используй прямую главным образом в пределах наблюдаемого диапазона. Далёкий прогноз за его границами называется экстраполяцией и может ввести в заблуждение. Регрессия не доказывает причинно-следственную связь.",
  formulaTitle: "Используемые формулы",
  visualTitle: "Мастерская регрессии",
  visualInstructions: "Выбери точку и передвинь её с помощью элементов управления. Прямая, остаток и сумма квадратов остатков обновятся сразу.",
  plotAria: "Диаграмма рассеяния и регрессионная прямая обновляются при изменении точек.",
  xAxis: "Переменная-предиктор",
  yAxis: "Переменная отклика",
  point: "Точка",
  choosePoint: "Выбери точку для перемещения",
  adjustX: "Значение предиктора",
  adjustY: "Значение отклика",
  fittedLine: "Регрессионная прямая",
  prediction: "Оценка для выбранной точки",
  observed: "Наблюдаемое значение",
  residualLabel: "Остаток выбранной точки",
  sumSquares: "Сумма квадратов остатков",
  reset: "Сбросить данные",
  examplesTitle: "Примеры с решениями",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  questionLabel: "Задача",
  discussionLabel: "Решение по шагам",
  conclusionLabel: "Ответ и смысл",
  examples: [
    {
      title: "Прямая для идеальной тенденции",
      prompt: "В четырёх наблюдениях записали время тренировки и число правильных ответов. Найди регрессионную прямую и оцени отклик для указанного значения предиктора.",
      questionMath: "x=3.5",
      steps: [
        "Найди среднее значение в каждом столбце данных.",
        "Вычисли сумму произведений отклонений и сумму квадратов отклонений предиктора.",
        "Найди наклон по этим значениям, затем вычисли свободный член.",
        "Подставь указанное время тренировки в регрессионную прямую.",
      ],
      math: [
        "\\bar{x}=\\frac{1+2+3+4}{4}=2.5,\\quad \\bar{y}=\\frac{3+5+7+9}{4}=6",
        "\\sum (x_i-\\bar{x})(y_i-\\bar{y})=10,\\quad \\sum (x_i-\\bar{x})^2=5",
        "b=\\frac{10}{5}=2,\\quad a=\\bar{y}-b\\bar{x}=6-2(2.5)=1",
        "\\hat{y}=1+2(3.5)=8",
      ],
      answerMath: "\\hat{y}=1+2x,\\quad \\hat{y}(3.5)=8",
      conclusion: "В этом примере все наблюдения лежат точно на прямой, поэтому оценка соответствует тенденции данных без остатка.",
    },
    {
      title: "Вычисляем прямую и делаем оценку",
      prompt: "В таблице записаны время подготовки и баллы теста для пяти наблюдений. Найди регрессионную прямую и оцени результат для заданного значения предиктора.",
      questionMath: "x=4.5",
      steps: [
        "Найди средние значения предиктора и отклика по пяти парам.",
        "Сложи произведения отклонений для числителя и квадраты отклонений предиктора для знаменателя.",
        "Вычисли наклон и свободный член, затем запиши уравнение прямой.",
        "Подставь 4,5 в уравнение и найди оценку.",
      ],
      math: [
        "\\bar{x}=3,\\quad \\bar{y}=\\frac{28}{5}=5.6",
        "\\sum (x_i-\\bar{x})(y_i-\\bar{y})=13,\\quad \\sum (x_i-\\bar{x})^2=10",
        "b=\\frac{13}{10}=1.3,\\quad a=5.6-1.3(3)=1.7,\\quad \\hat{y}=1.7+1.3x",
        "\\hat{y}(4.5)=1.7+1.3(4.5)=7.55",
      ],
      answerMath: "\\hat{y}=1.7+1.3x,\\quad \\hat{y}(4.5)=7.55",
      conclusion: "Заданное значение предиктора находится внутри наблюдаемого диапазона, поэтому это интерполяция.",
    },
    {
      title: "Проверяем остаток и влияние точки",
      prompt: "В таблице приведены пять пар наблюдений. Найди регрессионную прямую и остаток для заданного значения предиктора, затем сравни наклон без последнего наблюдения.",
      questionMath: "x=4",
      steps: [
        "Найди средние, сумму произведений отклонений и сумму квадратов отклонений предиктора.",
        "По методу наименьших квадратов вычисли наклон и свободный член.",
        "Оцени отклик при значении предиктора 4. Вычти оценку из наблюдения, чтобы получить остаток.",
        "Пересчитай прямую без последней пары. Изменение наклона показывает влияние крайней точки.",
      ],
      math: [
        "\\bar{x}=3,\\quad \\bar{y}=4.6,\\quad \\sum (x_i-\\bar{x})(y_i-\\bar{y})=15,\\quad \\sum (x_i-\\bar{x})^2=10",
        "b=\\frac{15}{10}=1.5,\\quad a=4.6-1.5(3)=0.1,\\quad \\hat{y}=0.1+1.5x",
        "\\hat{y}(4)=0.1+1.5(4)=6.1,\\quad e=4-6.1=-2.1",
        "b'=\\frac{4}{5}=0.8,\\quad \\hat{y}'=1.5+0.8x",
      ],
      answerMath: "\\hat{y}=0.1+1.5x,\\quad e_4=-2.1,\\quad b'=0.8",
      conclusion: "Последнее наблюдение заметно влияет на наклон. Проверь, верно ли оно; не удаляй его лишь потому, что оно меняет модель.",
    },
  ],
  tipTitle: "Важное замечание",
  tip: "Укажи единицы наклона и переменную, которую оцениваешь. Оценка не является гарантией; её разумность зависит от контекста данных.",
  outroTitle: "Поэкспериментируй с данными!",
  outro: "Перемещай выбранную точку и наблюдай, как меняется наклон прямой, остаток и сумма квадратов остатков. Объясни, почему одна точка может сдвинуть прямую.",
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, LessonCopy>;

const INITIAL_POINTS: Point[] = [
  { x: 1, y: 2 },
  { x: 2, y: 3 },
  { x: 3, y: 5 },
  { x: 4, y: 4 },
  { x: 5, y: 9 },
];

const EXAMPLE_DATA: Point[][] = [
  [{ x: 1, y: 3 }, { x: 2, y: 5 }, { x: 3, y: 7 }, { x: 4, y: 9 }],
  [{ x: 1, y: 3 }, { x: 2, y: 4 }, { x: 3, y: 6 }, { x: 4, y: 7 }, { x: 5, y: 8 }],
  INITIAL_POINTS,
];

const difficultyStyles = [
  "border-emerald-300/20 bg-emerald-400/10 text-emerald-200",
  "border-amber-300/20 bg-amber-400/10 text-amber-200",
  "border-rose-300/20 bg-rose-400/10 text-rose-200",
];

const formatMathNumber = (value: number, language: Language) => {
  const rounded = Number(value.toFixed(2));
  const decimal = String(rounded);
  return language === "id" || language === "ru" ? decimal.replace(".", "{,}") : decimal;
};

const localizeFormula = (formula: string, language: Language) =>
  language === "id" || language === "ru"
    ? formula.replace(/(\d)\.(\d)/g, "$1{,}$2")
    : formula;

const calculateFit = (points: Point[]) => {
  const xMean = points.reduce((sum, point) => sum + point.x, 0) / points.length;
  const yMean = points.reduce((sum, point) => sum + point.y, 0) / points.length;
  const sxx = points.reduce((sum, point) => sum + (point.x - xMean) ** 2, 0);
  const sxy = points.reduce((sum, point) => sum + (point.x - xMean) * (point.y - yMean), 0);
  const slope = sxy / sxx;
  const intercept = yMean - slope * xMean;
  const sumSquaredResiduals = points.reduce((sum, point) => {
    const residual = point.y - (intercept + slope * point.x);
    return sum + residual ** 2;
  }, 0);
  return { slope, intercept, sumSquaredResiduals };
};

const RegressionLab = ({ copy, language }: { copy: LessonCopy; language: Language }) => {
  const [points, setPoints] = useState<Point[]>(INITIAL_POINTS);
  const [selectedIndex, setSelectedIndex] = useState(INITIAL_POINTS.length - 1);
  const fit = calculateFit(points);
  const selectedPoint = points[selectedIndex];
  const estimate = fit.intercept + fit.slope * selectedPoint.x;
  const residual = selectedPoint.y - estimate;
  const lineEquation = `\\hat{y}=${formatMathNumber(fit.intercept, language)} ${fit.slope < 0 ? "-" : "+"} ${formatMathNumber(Math.abs(fit.slope), language)}x`;

  const updateSelectedPoint = (coordinate: keyof Point, value: number) => {
    setPoints((current) =>
      current.map((point, index) =>
        index === selectedIndex ? { ...point, [coordinate]: value } : point,
      ),
    );
  };
  const reset = () => {
    setPoints(INITIAL_POINTS);
    setSelectedIndex(INITIAL_POINTS.length - 1);
  };

  const xPosition = (value: number) => 62 + value * 34;
  const yPosition = (value: number) => 250 - value * 22;
  const lineStartY = fit.intercept;
  const lineEndY = fit.intercept + fit.slope * 10;

  return (
    <section className="rounded-3xl border border-cyan-300/20 bg-slate-900/80 p-4 shadow-xl shadow-cyan-950/30 sm:p-6">
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-200">
          <TrendingUp aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-xl font-black text-cyan-100">{copy.visualTitle}</h2>
          <p className="mt-1 text-sm leading-6 text-slate-300">{copy.visualInstructions}</p>
        </div>
        <div className="hidden motion-safe:animate-bounce sm:block" aria-hidden="true">
          <svg viewBox="0 0 64 64" className="h-14 w-14">
            <circle cx="32" cy="32" r="27" fill="#fde68a" stroke="#f59e0b" strokeWidth="3" />
            <circle cx="23" cy="28" r="3" fill="#713f12" />
            <circle cx="41" cy="28" r="3" fill="#713f12" />
            <path d="M22 38 Q32 48 42 38" fill="none" stroke="#713f12" strokeLinecap="round" strokeWidth="3" />
            <path d="M8 16 L12 10 M52 10 L56 16" stroke="#fb7185" strokeLinecap="round" strokeWidth="4" />
          </svg>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(250px,0.8fr)]">
        <div className="overflow-hidden rounded-2xl border border-sky-200 bg-slate-50 p-2 sm:p-3">
          <svg viewBox="0 0 440 310" className="h-auto w-full" role="img" aria-label={copy.plotAria}>
            <defs>
              <clipPath id="regression-plot-clip">
                <rect x="62" y="30" width="340" height="220" />
              </clipPath>
            </defs>
            <rect x="0" y="0" width="440" height="310" rx="14" fill="#f8fafc" />
            <rect x="57" y="24" width="350" height="226" rx="8" fill="#ffffff" stroke="#cbd5e1" />
            {[0, 2, 4, 6, 8, 10].map((tick) => (
              <g key={tick}>
                <line x1="62" y1={yPosition(tick)} x2="402" y2={yPosition(tick)} stroke="#dbeafe" strokeDasharray="4 5" />
                <line x1={xPosition(tick)} y1="30" x2={xPosition(tick)} y2="250" stroke="#e2e8f0" strokeDasharray="4 5" />
                <text x="49" y={yPosition(tick) + 4} textAnchor="end" fontSize="10" fill="#475569">{tick}</text>
                <text x={xPosition(tick)} y="267" textAnchor="middle" fontSize="10" fill="#475569">{tick}</text>
              </g>
            ))}
            <line x1="62" y1="250" x2="402" y2="250" stroke="#334155" strokeWidth="2" />
            <line x1="62" y1="250" x2="62" y2="30" stroke="#334155" strokeWidth="2" />
            <g clipPath="url(#regression-plot-clip)">
              <line
                x1={xPosition(0)}
                y1={yPosition(lineStartY)}
                x2={xPosition(10)}
                y2={yPosition(lineEndY)}
                stroke="#7c3aed"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <line
                x1={xPosition(selectedPoint.x)}
                y1={yPosition(selectedPoint.y)}
                x2={xPosition(selectedPoint.x)}
                y2={yPosition(estimate)}
                stroke="#f97316"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              {points.map((point, index) => (
                <circle
                  key={`${index}-${point.x}-${point.y}`}
                  cx={xPosition(point.x)}
                  cy={yPosition(point.y)}
                  r={index === selectedIndex ? 8 : 6}
                  fill={index === selectedIndex ? "#facc15" : "#0ea5e9"}
                  stroke={index === selectedIndex ? "#a16207" : "#ffffff"}
                  strokeWidth="2"
                  style={{ transition: "cx 220ms ease, cy 220ms ease" }}
                >
                  <title>{copy.point} {index + 1}</title>
                </circle>
              ))}
            </g>
            <text x="232" y="296" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">{copy.xAxis}</text>
            <text x="16" y="140" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a" transform="rotate(-90 16 140)">{copy.yAxis}</text>
          </svg>
        </div>

        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-violet-300/20 bg-violet-400/10 p-3">
            <p className="mb-1 text-xs font-black uppercase tracking-wider text-violet-200">{copy.fittedLine}</p>
            <div className="overflow-x-auto text-violet-50"><BlockMath math={lineEquation} /></div>
          </div>
          <div>
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-slate-300">{copy.choosePoint}</p>
            <div className="flex flex-wrap gap-2">
              {points.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-pressed={selectedIndex === index}
                  onClick={() => setSelectedIndex(index)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold ${
                    selectedIndex === index
                      ? "border-amber-300 bg-amber-300/20 text-amber-100"
                      : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {copy.point} {index + 1}
                </button>
              ))}
            </div>
          </div>
          {([
            { key: "x", label: copy.adjustX },
            { key: "y", label: copy.adjustY },
          ] as const).map(({ key, label }) => (
            <label key={key} className="block rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-slate-200">
              <span className="mb-2 flex justify-between gap-2 font-semibold">
                <span>{label}</span>
                <InlineMath math={`${selectedPoint[key]}`} />
              </span>
              <input
                type="range"
                min="0"
                max="10"
                step="1"
                value={selectedPoint[key]}
                onChange={(event) => updateSelectedPoint(key, Number(event.target.value))}
                className="w-full accent-cyan-400"
                aria-label={label}
              />
            </label>
          ))}
          <div aria-live="polite" className="space-y-2 rounded-2xl border border-white/10 bg-slate-950/50 p-3 text-xs text-slate-300">
            <p>{copy.observed}: <InlineMath math={`${selectedPoint.y}`} /></p>
            <p>{copy.prediction}: <InlineMath math={formatMathNumber(estimate, language)} /></p>
            <p>{copy.residualLabel}: <InlineMath math={formatMathNumber(residual, language)} /></p>
            <p>{copy.sumSquares}: <InlineMath math={formatMathNumber(fit.sumSquaredResiduals, language)} /></p>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {copy.reset}
          </button>
        </div>
      </div>
    </section>
  );
};

const ExampleCard = ({ copy, index, level, language }: {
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
          <span className={`rounded-full border px-3 py-1 text-xs font-black ${difficultyStyles[index]}`}>{level}</span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{copy.examplesTitle} {index + 1}</span>
        </div>
        <h3 className="text-lg font-black text-white sm:text-xl">{example.title}</h3>
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <div className="rounded-2xl border border-blue-300/15 bg-blue-400/5 p-4">
          <p className="mb-2 text-xs font-black uppercase tracking-wider text-blue-200">{copy.questionLabel}</p>
          <p className="text-sm leading-6 text-slate-200">{example.prompt}</p>
          <div className="mt-2 overflow-x-auto rounded-xl border border-blue-300/15 bg-blue-400/5 px-2 py-1 text-center text-blue-50">
            <BlockMath math={localizeFormula(example.questionMath, language)} />
          </div>
          <div className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-white/5">
            <table className="w-full min-w-[220px] text-center text-sm">
              <thead className="bg-white/5 text-slate-200">
                <tr>
                  <th scope="col" className="px-3 py-2 font-semibold"><InlineMath math="x" /></th>
                  <th scope="col" className="px-3 py-2 font-semibold"><InlineMath math="y" /></th>
                </tr>
              </thead>
              <tbody>
                {EXAMPLE_DATA[index].map((point) => (
                  <tr key={`${point.x}-${point.y}`} className="border-t border-white/10">
                    <td className="px-3 py-1.5"><InlineMath math={`${point.x}`} /></td>
                    <td className="px-3 py-1.5"><InlineMath math={`${point.y}`} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-wider text-cyan-200">{copy.discussionLabel}</p>
          <ol className="space-y-3">
            {example.steps.map((step, stepIndex) => (
              <li key={step} className="flex gap-3 text-sm leading-6 text-slate-300">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-300/15 text-xs font-black text-cyan-100">{stepIndex + 1}</span>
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
          <p className="mb-1 text-xs font-black uppercase tracking-wider text-emerald-200">{copy.conclusionLabel}</p>
          <div className="mb-2 overflow-x-auto text-emerald-50">
            <BlockMath math={localizeFormula(example.answerMath, language)} />
          </div>
          <p className="text-sm leading-6 text-emerald-50">{example.conclusion}</p>
        </div>
      </div>
    </article>
  );
};

const SmaBivariatRegresiLinearPage = () => {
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
            </svg>
          </div>
          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-300/10 px-3 py-1.5 text-[10px] font-black tracking-[0.16em] text-cyan-100 sm:text-xs">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.eyebrow}
            </div>
            <h1 className="max-w-3xl font-display text-2xl font-black leading-tight text-white sm:text-4xl">{copy.title}</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">{copy.intro}</p>
          </div>
        </header>

        <section className="rounded-3xl border border-violet-300/20 bg-violet-500/10 p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-200" aria-hidden="true" />
            <h2 className="font-display text-xl font-black text-violet-100">{copy.summaryTitle}</h2>
          </div>
          <p className="text-sm leading-7 text-slate-200">{copy.summary}</p>
          <div className="my-4 rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-center text-cyan-50">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-cyan-200">{copy.modelTitle}</p>
            <BlockMath math="\\hat{y}=a+bx" />
            <p className="text-sm leading-6 text-slate-200">{copy.modelText}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4">
              <h3 className="mb-1 font-bold text-emerald-100">{copy.slopeTitle} (<InlineMath math="b" />)</h3>
              <p className="text-sm leading-6 text-slate-200">{copy.slopeText}</p>
            </div>
            <div className="rounded-2xl border border-orange-300/20 bg-orange-400/10 p-4">
              <h3 className="mb-1 font-bold text-orange-100">{copy.interceptTitle} (<InlineMath math="a" />)</h3>
              <p className="text-sm leading-6 text-slate-200">{copy.interceptText}</p>
            </div>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-fuchsia-300/20 bg-fuchsia-400/10 p-4">
              <h3 className="mb-2 font-bold text-fuchsia-100">{copy.leastSquaresTitle}</h3>
              <p className="text-sm leading-6 text-slate-200">{copy.leastSquaresText}</p>
              <div className="mt-3 overflow-x-auto rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
                <BlockMath math="\\min_{a,b}\\sum_{i=1}^{n}(y_i-(a+bx_i))^2" />
              </div>
            </div>
            <div className="rounded-2xl border border-sky-300/20 bg-sky-400/10 p-4">
              <h3 className="mb-2 font-bold text-sky-100">{copy.residualTitle}</h3>
              <p className="text-sm leading-6 text-slate-200">{copy.residualText}</p>
              <div className="mt-3 overflow-x-auto rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
                <BlockMath math="e_i=y_i-\\hat{y}_i" />
              </div>
            </div>
          </div>
          <div className="mt-3 rounded-2xl border border-indigo-300/20 bg-indigo-400/10 p-4">
            <h3 className="mb-2 font-bold text-indigo-100">{copy.formulaTitle}</h3>
            <div className="overflow-x-auto rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
              <BlockMath math="b=\\frac{\\sum_{i=1}^{n}(x_i-\\bar{x})(y_i-\\bar{y})}{\\sum_{i=1}^{n}(x_i-\\bar{x})^2},\\quad a=\\bar{y}-b\\bar{x}" />
            </div>
          </div>
          <blockquote className="mt-4 rounded-2xl border-l-4 border-amber-300 bg-amber-300/10 p-4">
            <p className="mb-1 text-xs font-black uppercase tracking-wider text-amber-200">{copy.cautionTitle}</p>
            <p className="text-sm leading-6 text-amber-50">{copy.cautionText}</p>
          </blockquote>
        </section>

        <RegressionLab copy={copy} language={language} />

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-black text-white">{copy.examplesTitle}</h2>
          {copy.examples.map((example, index) => (
            <ExampleCard key={example.title} copy={copy} index={index} level={levels[index]} language={language} />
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

export default SmaBivariatRegresiLinearPage;
