import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  TrendingUp,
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

const id = {
  title: "Memprediksi Data dengan Garis Regresi",
  eyebrow: "STATISTIKA BIVARIAT · BUKU ANIMASI SMA",
  intro:
    "Garis regresi bukan bola kristal, tetapi bisa membantu kita membuat taksiran yang masuk akal. Yuk, masukkan nilai, baca hasilnya, dan uji batas prediksi lewat simulasi!",
  back: "Kembali ke Statistika Bivariat",
  summaryTitle: "Ringkasan Intisari",
  summary:
    "Garis regresi mengubah nilai variabel prediktor menjadi taksiran nilai variabel respons. Masukkan nilai prediktor ke model, lalu tafsirkan hasilnya sesuai konteks dan rentang data yang tersedia.",
  modelTitle: "Model prediksi",
  modelText:
    "Tanda topi pada respons menandakan bahwa nilainya merupakan taksiran, bukan hasil pengamatan yang dijamin tepat.",
  flowTitle: "Misi prediksi dalam 4 langkah",
  flowSteps: [
    "Kenali variabel prediktor, variabel respons, dan satuannya.",
    "Periksa persamaan garis regresi yang akan digunakan.",
    "Ganti nilai prediktor pada persamaan, lalu hitung taksirannya.",
    "Sampaikan hasil beserta satuan dan batas pemakaiannya.",
  ],
  ideaTitle: "Baca hasilnya dengan cermat",
  interpolationTitle: "Masih di wilayah data",
  interpolation:
    "Jika nilai prediktor berada di antara nilai terkecil dan terbesar pada data, prediksi disebut interpolasi. Biasanya ini lebih masuk akal daripada menebak jauh di luar data.",
  extrapolationTitle: "Melangkah ke luar rentang",
  extrapolation:
    "Jika nilai prediktor lebih kecil atau lebih besar daripada rentang pengamatan, prediksi disebut ekstrapolasi. Pola lama belum tentu berlanjut, jadi hasilnya perlu ekstra hati-hati.",
  residualTitle: "Ramalan dibanding kenyataan",
  residual:
    "Setelah nilai sebenarnya diketahui, bandingkan dengan taksiran. Selisih ini disebut residual: tanda positif berarti hasil nyata lebih tinggi daripada taksiran, sedangkan tanda negatif berarti lebih rendah.",
  cautionTitle: "Prediksi bukan kepastian",
  caution:
    "Garis regresi merangkum pola, bukan menjamin nilai setiap individu. Hubungan yang terlihat juga tidak otomatis membuktikan sebab-akibat. Sebutkan konteks, satuan, rentang data, dan ketidakpastian saat menyampaikan taksiran.",
  formulaTitle: "Rumus penting",
  visualTitle: "Studio Prediksi",
  visualInstructions:
    "Geser pengatur untuk memilih nilai prediktor. Titik ungu akan meluncur di garis dan menampilkan taksiran. Tekan Putar untuk melihatnya berjalan dari luar hingga ke dalam rentang pengamatan.",
  plotAria:
    "Diagram pencar data latihan dan skor kuis dengan garis regresi serta titik taksiran yang bergerak.",
  xAxis: "Waktu latihan (jam)",
  yAxis: "Skor kuis (poin)",
  observedLegend: "Data pengamatan",
  predictedLegend: "Taksiran model",
  chooseX: "Pilih lama latihan",
  currentPrediction: "Taksiran untuk nilai pilihan",
  insideRange: "Mantap! Nilai ini masih di dalam rentang pengamatan.",
  outsideRange: "Perhatian: ini ekstrapolasi, jadi hasilnya lebih berisiko meleset.",
  play: "Putar simulasi",
  pause: "Jeda simulasi",
  reset: "Kembali ke awal",
  examplesTitle: "Contoh Soal dan Pembahasan",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  questionLabel: "Soal",
  discussionLabel: "Pembahasan langkah demi langkah",
  answerLabel: "Jawaban dan makna",
  examples: [
    {
      title: "Tinggal masukkan nilainya",
      prompt:
        "Model skor kuis berdasarkan lama belajar sudah tersedia. Berapa skor yang ditaksir untuk siswa yang belajar selama lima jam?",
      questionMath: "\\hat{y}=40+6x,\\quad x=5",
      steps: [
        "Masukkan nilai lama belajar ke model.",
        "Kalikan kemiringan garis dengan lama belajar.",
        "Tambahkan hasilnya dengan nilai awal model.",
        "Tulis taksiran dengan satuan skor.",
      ],
      math: [
        "\\hat{y}=40+6(5)",
        "\\hat{y}=40+30",
        "\\hat{y}=70",
        "70",
      ],
      answerMath: "\\hat{y}(5)=70",
      conclusion:
        "Model memperkirakan skor kuis sebesar 70 poin untuk lama belajar lima jam. Ini taksiran rata-rata pola, bukan janji nilai setiap siswa.",
    },
    {
      title: "Bangun garis, lalu perkirakan",
      prompt:
        "Dari ringkasan data lama latihan dan skor, diperoleh rata-rata serta jumlah hasil kali simpangan berikut. Tentukan garis regresinya dan taksir skor saat latihan enam jam.",
      questionMath:
        "\\bar{x}=4,\\quad\\bar{y}=70,\\quad S_{xy}=48,\\quad S_{xx}=12,\\quad x=6",
      steps: [
        "Hitung kemiringan dengan membagi jumlah hasil kali simpangan dengan jumlah kuadrat simpangan prediktor.",
        "Gunakan rata-rata kedua variabel untuk mendapatkan titik awal garis.",
        "Susun persamaan garis regresi dari titik awal dan kemiringannya.",
        "Masukkan lama latihan yang diminta untuk memperoleh taksiran skor.",
      ],
      math: [
        "b=\\frac{S_{xy}}{S_{xx}}=\\frac{48}{12}=4",
        "a=\\bar{y}-b\\bar{x}=70-4(4)=54",
        "\\hat{y}=54+4x",
        "\\hat{y}(6)=54+4(6)=78",
      ],
      answerMath: "\\hat{y}=54+4x,\\quad\\hat{y}(6)=78",
      conclusion:
        "Taksiran skor untuk enam jam latihan adalah 78. Karena nilai enam jam masih berada dalam rentang pengamatan, ini merupakan interpolasi.",
    },
    {
      title: "Taksiran, residual, dan batas model",
      prompt:
        "Model jumlah pelanggan per jam dibuat dari pengamatan saat toko buka selama satu hingga enam jam. Untuk delapan jam, model memberi taksiran; setelahnya jumlah nyata tercatat 101 pelanggan. Hitung taksiran dan residual, lalu nilai kehati-hatiannya.",
      questionMath:
        "\\hat{y}=35+9x,\\quad 1\\le x\\le6,\\quad x=8,\\quad y=101",
      steps: [
        "Bandingkan nilai yang akan diprediksi dengan rentang prediktor pada data awal.",
        "Substitusikan delapan jam ke model untuk mendapatkan jumlah taksiran.",
        "Hitung residual sebagai nilai nyata dikurangi nilai taksiran.",
        "Jelaskan arah selisih dan ingat bahwa prediksi ini berada di luar rentang data.",
      ],
      math: [
        "8>6",
        "\\hat{y}(8)=35+9(8)=107",
        "e=y-\\hat{y}=101-107=-6",
        "e=-6",
      ],
      answerMath:
        "\\hat{y}(8)=107,\\quad e=-6",
      conclusion:
        "Model menaksir 107 pelanggan, enam lebih banyak daripada hasil nyata. Karena delapan jam melampaui rentang pengamatan, hasil ini adalah ekstrapolasi dan lebih baik diperlakukan sebagai perkiraan kasar.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Trik jitu",
  tip:
    "Sebelum menghitung, cek satuan input dan output. Sesudah menghitung, tanyakan: apakah nilai prediktor masih berada di rentang data, dan apakah hasilnya masuk akal di dunia nyata?",
  outroTitle: "Sekarang giliranmu!",
  outro:
    "Coba beberapa nilai pada Studio Prediksi. Bandingkan taksiran di dalam dan di luar rentang pengamatan, lalu ceritakan kapan kamu berani memakai hasilnya dan kapan perlu lebih waspada.",
};

type LessonCopy = typeof id;

const en: LessonCopy = {
  title: "Predicting Data with a Regression Line",
  eyebrow: "BIVARIATE STATISTICS · HIGH SCHOOL ANIMATED BOOK",
  intro:
    "A regression line is no crystal ball, but it can help us make sensible estimates. Enter a value, read the result, and test prediction limits in the simulator!",
  back: "Back to Bivariate Statistics",
  summaryTitle: "Key Takeaways",
  summary:
    "A regression line turns a predictor value into an estimated response. Substitute the predictor into the model, then interpret the result in context and within the available data range.",
  modelTitle: "Prediction model",
  modelText:
    "The hat on the response tells us that this is an estimate, not a guaranteed observed value.",
  flowTitle: "Your 4-step prediction mission",
  flowSteps: [
    "Identify the predictor, response, and their units.",
    "Check the regression equation you will use.",
    "Substitute the predictor value and calculate the estimate.",
    "Report the result with its unit and limits.",
  ],
  ideaTitle: "Read the result carefully",
  interpolationTitle: "Inside the data range",
  interpolation:
    "If the predictor falls between the smallest and largest observed values, the prediction is interpolation. It is usually more reasonable than guessing far beyond the data.",
  extrapolationTitle: "Stepping beyond the range",
  extrapolation:
    "If the predictor is below or above the observed range, the prediction is extrapolation. The old pattern may not continue, so treat the result with extra care.",
  residualTitle: "Estimate versus reality",
  residual:
    "Once the actual value is known, compare it with the estimate. Their difference is the residual: a positive sign means the actual value is higher; a negative sign means it is lower.",
  cautionTitle: "A prediction is not a promise",
  caution:
    "A regression line summarizes a pattern; it does not guarantee every individual's value. An observed relationship does not automatically prove cause and effect. Include context, units, data range, and uncertainty when sharing an estimate.",
  formulaTitle: "Key formulas",
  visualTitle: "Prediction Studio",
  visualInstructions:
    "Move the slider to choose a predictor value. The purple marker travels along the line and shows its estimate. Press Play to watch it move from outside into the observed range.",
  plotAria:
    "Scatter plot of study time and quiz scores with a regression line and a moving prediction marker.",
  xAxis: "Study time (hours)",
  yAxis: "Quiz score (points)",
  observedLegend: "Observed data",
  predictedLegend: "Model estimate",
  chooseX: "Choose study time",
  currentPrediction: "Estimate for selected value",
  insideRange: "Nice! This value is within the observed range.",
  outsideRange: "Caution: this is extrapolation, so the estimate is more likely to miss.",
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
      title: "Just substitute the value",
      prompt:
        "A model for quiz scores based on study time is given. What score does it estimate for a student who studies for five hours?",
      questionMath: "\\hat{y}=40+6x,\\quad x=5",
      steps: [
        "Substitute the study time into the model.",
        "Multiply the line's slope by the study time.",
        "Add the result to the model's starting value.",
        "State the estimate with its score unit.",
      ],
      math: [
        "\\hat{y}=40+6(5)",
        "\\hat{y}=40+30",
        "\\hat{y}=70",
        "70",
      ],
      answerMath: "\\hat{y}(5)=70",
      conclusion:
        "The model estimates a quiz score of 70 points for five hours of study. This is an estimate of the pattern, not a promise about any student's score.",
    },
    {
      title: "Build the line, then estimate",
      prompt:
        "A summary of study time and quiz scores gives the means and the sum of products of deviations below. Find the regression line and estimate the score for six hours of practice.",
      questionMath:
        "\\bar{x}=4,\\quad\\bar{y}=70,\\quad S_{xy}=48,\\quad S_{xx}=12,\\quad x=6",
      steps: [
        "Find the slope by dividing the sum of products of deviations by the predictor's sum of squared deviations.",
        "Use the two means to find the line's starting value.",
        "Write the regression equation using its starting value and slope.",
        "Substitute the requested practice time to estimate the score.",
      ],
      math: [
        "b=\\frac{S_{xy}}{S_{xx}}=\\frac{48}{12}=4",
        "a=\\bar{y}-b\\bar{x}=70-4(4)=54",
        "\\hat{y}=54+4x",
        "\\hat{y}(6)=54+4(6)=78",
      ],
      answerMath: "\\hat{y}=54+4x,\\quad\\hat{y}(6)=78",
      conclusion:
        "The estimated score for six hours of practice is 78. Since six hours is within the observed range, this is interpolation.",
    },
    {
      title: "Estimate, residual, and model limits",
      prompt:
        "A model for customers per hour was built from observations when a shop was open for one to six hours. At eight hours, the model makes an estimate; the actual count is later recorded as 101 customers. Find the estimate and residual, then judge how cautiously to use it.",
      questionMath:
        "\\hat{y}=35+9x,\\quad 1\\le x\\le6,\\quad x=8,\\quad y=101",
      steps: [
        "Compare the value to be predicted with the predictor range in the original data.",
        "Substitute eight hours into the model to find the estimate.",
        "Calculate the residual as the actual value minus the estimate.",
        "Explain the direction of the difference and note that this prediction is outside the data range.",
      ],
      math: [
        "8>6",
        "\\hat{y}(8)=35+9(8)=107",
        "e=y-\\hat{y}=101-107=-6",
        "e=-6",
      ],
      answerMath: "\\hat{y}(8)=107,\\quad e=-6",
      conclusion:
        "The model estimates 107 customers, six more than the actual count. Since eight hours is beyond the observed range, this is extrapolation and should be treated as a rough estimate.",
    },
  ],
  tipTitle: "A handy tip",
  tip:
    "Check the input and output units before calculating. Afterward, ask: is the predictor within the data range, and does the result make sense in the real world?",
  outroTitle: "Your turn!",
  outro:
    "Try a few values in the Prediction Studio. Compare estimates inside and outside the observed range, then explain when you would use the result and when you would be more cautious.",
};

const msMY: LessonCopy = {
  title: "Meramal Data dengan Garis Regresi",
  eyebrow: "STATISTIK BIVARIAT · BUKU ANIMASI SEKOLAH MENENGAH",
  intro:
    "Garis regresi bukan bola kristal, tetapi boleh membantu kita membuat anggaran yang munasabah. Masukkan nilai, baca hasilnya dan uji had ramalan melalui simulasi!",
  back: "Kembali ke Statistik Bivariat",
  summaryTitle: "Inti Pati",
  summary:
    "Garis regresi menukar nilai pemboleh ubah peramal kepada anggaran pemboleh ubah respons. Gantikan nilai peramal dalam model, kemudian tafsirkan hasil mengikut konteks dan julat data yang tersedia.",
  modelTitle: "Model ramalan",
  modelText:
    "Tanda topi pada respons menunjukkan bahawa nilainya ialah anggaran, bukannya nilai cerapan yang pasti tepat.",
  flowTitle: "Misi ramalan dalam 4 langkah",
  flowSteps: [
    "Kenal pasti pemboleh ubah peramal, respons dan unitnya.",
    "Semak persamaan garis regresi yang akan digunakan.",
    "Gantikan nilai peramal dalam persamaan, kemudian hitung anggaran.",
    "Nyatakan hasil bersama unit dan batas penggunaannya.",
  ],
  ideaTitle: "Baca hasil dengan teliti",
  interpolationTitle: "Masih dalam julat data",
  interpolation:
    "Jika nilai peramal berada antara nilai terkecil dan terbesar dalam data, ramalan itu ialah interpolasi. Biasanya cara ini lebih munasabah berbanding meneka jauh di luar data.",
  extrapolationTitle: "Melangkah ke luar julat",
  extrapolation:
    "Jika nilai peramal lebih kecil atau lebih besar daripada julat cerapan, ramalan itu ialah ekstrapolasi. Corak lama mungkin tidak berterusan, jadi hasilnya perlu ditafsir dengan lebih berhati-hati.",
  residualTitle: "Anggaran berbanding kenyataan",
  residual:
    "Selepas nilai sebenar diketahui, bandingkannya dengan anggaran. Beza ini disebut residual: tanda positif bermaksud nilai sebenar lebih tinggi, manakala tanda negatif bermaksud lebih rendah.",
  cautionTitle: "Ramalan bukan kepastian",
  caution:
    "Garis regresi merumuskan corak, bukannya menjamin nilai setiap individu. Hubungan yang kelihatan juga tidak semestinya membuktikan sebab dan akibat. Nyatakan konteks, unit, julat data dan ketidakpastian apabila berkongsi anggaran.",
  formulaTitle: "Rumus penting",
  visualTitle: "Studio Ramalan",
  visualInstructions:
    "Gerakkan peluncur untuk memilih nilai peramal. Penanda ungu bergerak di sepanjang garis dan menunjukkan anggaran. Tekan Main untuk melihatnya bergerak dari luar ke dalam julat cerapan.",
  plotAria:
    "Plot serakan masa belajar dan markah kuiz dengan garis regresi serta penanda ramalan yang bergerak.",
  xAxis: "Masa belajar (jam)",
  yAxis: "Markah kuiz (mata)",
  observedLegend: "Data cerapan",
  predictedLegend: "Anggaran model",
  chooseX: "Pilih masa belajar",
  currentPrediction: "Anggaran bagi nilai pilihan",
  insideRange: "Bagus! Nilai ini masih dalam julat cerapan.",
  outsideRange: "Perhatian: ini ekstrapolasi, jadi anggaran lebih berisiko tersasar.",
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
      title: "Terus gantikan nilainya",
      prompt:
        "Model markah kuiz berdasarkan masa belajar diberikan. Berapakah markah yang dianggarkan bagi murid yang belajar selama lima jam?",
      questionMath: "\\hat{y}=40+6x,\\quad x=5",
      steps: [
        "Gantikan masa belajar ke dalam model.",
        "Darabkan kecerunan garis dengan masa belajar.",
        "Tambah hasilnya dengan nilai permulaan model.",
        "Nyatakan anggaran bersama unit markah.",
      ],
      math: [
        "\\hat{y}=40+6(5)",
        "\\hat{y}=40+30",
        "\\hat{y}=70",
        "70",
      ],
      answerMath: "\\hat{y}(5)=70",
      conclusion:
        "Model menganggarkan markah kuiz sebanyak 70 mata bagi lima jam belajar. Ini anggaran corak, bukannya jaminan markah setiap murid.",
    },
    {
      title: "Bina garis, kemudian anggarkan",
      prompt:
        "Ringkasan data masa latihan dan markah kuiz memberikan min serta jumlah hasil darab sisihan di bawah. Cari garis regresi dan anggarkan markah bagi enam jam latihan.",
      questionMath:
        "\\bar{x}=4,\\quad\\bar{y}=70,\\quad S_{xy}=48,\\quad S_{xx}=12,\\quad x=6",
      steps: [
        "Cari kecerunan dengan membahagikan jumlah hasil darab sisihan dengan jumlah kuasa dua sisihan peramal.",
        "Gunakan min kedua-dua pemboleh ubah untuk mencari nilai permulaan garis.",
        "Bina persamaan garis regresi daripada nilai permulaan dan kecerunannya.",
        "Gantikan masa latihan yang diminta untuk mendapatkan anggaran markah.",
      ],
      math: [
        "b=\\frac{S_{xy}}{S_{xx}}=\\frac{48}{12}=4",
        "a=\\bar{y}-b\\bar{x}=70-4(4)=54",
        "\\hat{y}=54+4x",
        "\\hat{y}(6)=54+4(6)=78",
      ],
      answerMath: "\\hat{y}=54+4x,\\quad\\hat{y}(6)=78",
      conclusion:
        "Anggaran markah bagi enam jam latihan ialah 78. Oleh sebab enam jam masih dalam julat cerapan, ini ialah interpolasi.",
    },
    {
      title: "Anggaran, residual dan had model",
      prompt:
        "Model bilangan pelanggan sejam dibina daripada cerapan ketika kedai dibuka selama satu hingga enam jam. Pada jam kelapan, model membuat anggaran; bilangan sebenar kemudian direkodkan sebagai 101 pelanggan. Hitung anggaran dan residual, kemudian nilai tahap kewaspadaannya.",
      questionMath:
        "\\hat{y}=35+9x,\\quad 1\\le x\\le6,\\quad x=8,\\quad y=101",
      steps: [
        "Bandingkan nilai yang hendak diramal dengan julat peramal dalam data asal.",
        "Gantikan lapan jam ke dalam model untuk mendapatkan anggaran.",
        "Hitung residual sebagai nilai sebenar ditolak nilai anggaran.",
        "Terangkan arah perbezaan dan ingat bahawa ramalan ini berada di luar julat data.",
      ],
      math: [
        "8>6",
        "\\hat{y}(8)=35+9(8)=107",
        "e=y-\\hat{y}=101-107=-6",
        "e=-6",
      ],
      answerMath: "\\hat{y}(8)=107,\\quad e=-6",
      conclusion:
        "Model menganggarkan 107 pelanggan, iaitu enam lebih ramai daripada bilangan sebenar. Oleh sebab lapan jam melebihi julat cerapan, ini ialah ekstrapolasi dan wajar dianggap sebagai anggaran kasar.",
    },
  ],
  tipTitle: "Petua berguna",
  tip:
    "Semak unit input dan output sebelum mengira. Selepas itu, tanya: adakah nilai peramal masih dalam julat data, dan adakah hasilnya munasabah dalam situasi sebenar?",
  outroTitle: "Sekarang giliran anda!",
  outro:
    "Cuba beberapa nilai dalam Studio Ramalan. Bandingkan anggaran dalam dan luar julat cerapan, kemudian jelaskan bila anda akan menggunakan hasilnya dan bila perlu lebih berhati-hati.",
};

const ja: LessonCopy = {
  title: "回帰直線でデータを予測する",
  eyebrow: "2変量統計 · 高校アニメーション教材",
  intro:
    "回帰直線は水晶玉ではありませんが、筋の通った予測に役立ちます。値を入力して結果を読み、シミュレーションで予測の限界も確かめましょう。",
  back: "2変量統計に戻る",
  summaryTitle: "要点まとめ",
  summary:
    "回帰直線に説明変数の値を代入すると、目的変数の推定値が得られます。結果は文脈と観測データの範囲に照らして解釈しましょう。",
  modelTitle: "予測モデル",
  modelText:
    "目的変数の上のハットは、その値が確定した観測値ではなく推定値であることを表します。",
  flowTitle: "4ステップで予測しよう",
  flowSteps: [
    "説明変数、目的変数とそれぞれの単位を確認します。",
    "使う回帰直線の式を確認します。",
    "説明変数の値を代入し、推定値を計算します。",
    "単位と利用できる範囲を添えて結果を伝えます。",
  ],
  ideaTitle: "結果を丁寧に読み取ろう",
  interpolationTitle: "データの範囲内",
  interpolation:
    "説明変数の値が観測された最小値と最大値の間にある予測を補間といいます。データの範囲を大きく外れた予測より、一般に妥当性があります。",
  extrapolationTitle: "範囲の外へ進むとき",
  extrapolation:
    "説明変数の値が観測範囲より小さい、または大きい予測を外挿といいます。これまでの傾向が続くとは限らないため、慎重に扱いましょう。",
  residualTitle: "予測と実際の差",
  residual:
    "実際の値が分かったら推定値と比べます。この差を残差といい、正なら実際の値が推定値より大きく、負なら小さいことを表します。",
  cautionTitle: "予測は確約ではない",
  caution:
    "回帰直線は傾向を要約するもので、一人ひとりの値を保証しません。また、関係が見えても因果関係の証明にはなりません。推定値を伝えるときは、文脈、単位、データの範囲、不確かさを示しましょう。",
  formulaTitle: "大切な公式",
  visualTitle: "予測スタジオ",
  visualInstructions:
    "スライダーで説明変数の値を選びます。紫の点が直線上を動き、推定値を表示します。「再生」を押すと、観測範囲の外から中へ点が動きます。",
  plotAria:
    "学習時間と小テスト得点の散布図、回帰直線、移動する予測点。",
  xAxis: "学習時間（時間）",
  yAxis: "小テスト得点（点）",
  observedLegend: "観測データ",
  predictedLegend: "モデルの推定値",
  chooseX: "学習時間を選ぶ",
  currentPrediction: "選んだ値での推定",
  insideRange: "いいですね。値は観測範囲内です。",
  outsideRange: "注意：これは外挿なので、推定が外れる可能性が高くなります。",
  play: "シミュレーション再生",
  pause: "シミュレーション一時停止",
  reset: "最初に戻す",
  examplesTitle: "例題と解説",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  questionLabel: "問題",
  discussionLabel: "手順を追った解き方",
  answerLabel: "答えと意味",
  examples: [
    {
      title: "値を代入するだけ",
      prompt:
        "学習時間から小テスト得点を予測するモデルが与えられています。5時間学習した場合、得点はいくつと予測されますか。",
      questionMath: "\\hat{y}=40+6x,\\quad x=5",
      steps: [
        "学習時間をモデルに代入します。",
        "傾きと学習時間を掛けます。",
        "結果をモデルの初期値に加えます。",
        "得点の単位を付けて推定値を示します。",
      ],
      math: [
        "\\hat{y}=40+6(5)",
        "\\hat{y}=40+30",
        "\\hat{y}=70",
        "70",
      ],
      answerMath: "\\hat{y}(5)=70",
      conclusion:
        "5時間学習した場合の推定得点は70点です。これは傾向からの推定であり、個人の得点を約束するものではありません。",
    },
    {
      title: "直線を求めてから予測する",
      prompt:
        "学習時間と小テスト得点の要約から、平均と偏差積和が分かっています。回帰直線を求め、練習時間が6時間のときの得点を予測しましょう。",
      questionMath:
        "\\bar{x}=4,\\quad\\bar{y}=70,\\quad S_{xy}=48,\\quad S_{xx}=12,\\quad x=6",
      steps: [
        "偏差積和を説明変数の偏差平方和で割り、傾きを求めます。",
        "2つの変数の平均から直線の初期値を求めます。",
        "初期値と傾きで回帰直線の式を作ります。",
        "求める練習時間を代入し、得点を推定します。",
      ],
      math: [
        "b=\\frac{S_{xy}}{S_{xx}}=\\frac{48}{12}=4",
        "a=\\bar{y}-b\\bar{x}=70-4(4)=54",
        "\\hat{y}=54+4x",
        "\\hat{y}(6)=54+4(6)=78",
      ],
      answerMath: "\\hat{y}=54+4x,\\quad\\hat{y}(6)=78",
      conclusion:
        "練習6時間の推定得点は78点です。6時間は観測範囲内なので、これは補間です。",
    },
    {
      title: "推定値、残差、モデルの限界",
      prompt:
        "店の営業時間が1時間から6時間までの観測から、1時間あたりの来客数モデルを作りました。8時間の場合の推定値を求め、実際の来客数101人と比べて残差を出し、予測の注意点を考えましょう。",
      questionMath:
        "\\hat{y}=35+9x,\\quad 1\\le x\\le6,\\quad x=8,\\quad y=101",
      steps: [
        "予測したい値が、元データの説明変数の範囲内か確認します。",
        "8時間をモデルに代入して推定値を求めます。",
        "実際の値から推定値を引いて残差を計算します。",
        "差の向きを説明し、データ範囲外の予測であることを確認します。",
      ],
      math: [
        "8>6",
        "\\hat{y}(8)=35+9(8)=107",
        "e=y-\\hat{y}=101-107=-6",
        "e=-6",
      ],
      answerMath: "\\hat{y}(8)=107,\\quad e=-6",
      conclusion:
        "モデルは107人と推定し、実際より6人多く見積もりました。8時間は観測範囲外なので外挿です。大まかな推定として慎重に扱いましょう。",
    },
  ],
  tipTitle: "覚えておきたいコツ",
  tip:
    "計算前に入力と出力の単位を確認しましょう。計算後は、説明変数がデータ範囲内か、結果が現実の状況に合っているかを確かめます。",
  outroTitle: "次はあなたの番！",
  outro:
    "予測スタジオでいくつか値を試しましょう。観測範囲内外の推定を比べ、どんなときに使えるか、いつ慎重になるべきか説明してみてください。",
};

const zhCN: LessonCopy = {
  title: "用回归直线预测数据",
  eyebrow: "双变量统计 · 高中动画教材",
  intro:
    "回归直线不是水晶球，但能帮助我们作出合理估计。输入一个数值、读取结果，再用互动模拟探索预测的边界吧！",
  back: "返回双变量统计",
  summaryTitle: "核心摘要",
  summary:
    "回归直线把预测变量的数值转换为响应变量的估计值。将预测变量代入模型，再结合情境和已有数据范围解释结果。",
  modelTitle: "预测模型",
  modelText:
    "响应变量上方的帽子表示这是估计值，而不是保证准确的观测结果。",
  flowTitle: "预测四步走",
  flowSteps: [
    "确认预测变量、响应变量及其单位。",
    "检查要使用的回归直线方程。",
    "代入预测变量的数值并计算估计值。",
    "说明结果、单位以及适用范围。",
  ],
  ideaTitle: "仔细解读结果",
  interpolationTitle: "在数据范围内",
  interpolation:
    "如果预测变量处在观测到的最小值和最大值之间，这种预测叫插值。通常它比远离数据范围的猜测更合理。",
  extrapolationTitle: "走出数据范围",
  extrapolation:
    "如果预测变量小于或大于观测范围，这种预测叫外推。原有趋势未必继续，因此要格外谨慎。",
  residualTitle: "预测与实际的差值",
  residual:
    "知道实际值后，可以将它与估计值比较，这个差叫残差。残差为正表示实际值较高，为负表示实际值较低。",
  cautionTitle: "预测不等于保证",
  caution:
    "回归直线总结的是趋势，并不保证每个人的数值。观察到关联也不代表证明了因果关系。报告估计值时，要说明情境、单位、数据范围和不确定性。",
  formulaTitle: "重要公式",
  visualTitle: "预测工作室",
  visualInstructions:
    "拖动滑块选择预测变量的数值。紫色点会沿直线移动并显示估计值。点击播放，观察它从观测范围外移动到范围内。",
  plotAria:
    "学习时间与测验成绩的散点图、回归直线和移动的预测点。",
  xAxis: "学习时间（小时）",
  yAxis: "测验成绩（分）",
  observedLegend: "观测数据",
  predictedLegend: "模型估计",
  chooseX: "选择学习时间",
  currentPrediction: "所选数值的估计",
  insideRange: "很好！这个数值在观测范围内。",
  outsideRange: "注意：这是外推，估计结果更容易偏离实际。",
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
      title: "直接代入数值",
      prompt:
        "已知根据学习时间预测测验成绩的模型。学习五小时的学生，估计成绩是多少？",
      questionMath: "\\hat{y}=40+6x,\\quad x=5",
      steps: [
        "把学习时间代入模型。",
        "用直线斜率乘以学习时间。",
        "将结果加到模型的起始值上。",
        "写出带单位的估计成绩。",
      ],
      math: [
        "\\hat{y}=40+6(5)",
        "\\hat{y}=40+30",
        "\\hat{y}=70",
        "70",
      ],
      answerMath: "\\hat{y}(5)=70",
      conclusion:
        "学习五小时的估计测验成绩为70分。这是对数据趋势的估计，不是对每位学生成绩的保证。",
    },
    {
      title: "先求直线，再作估计",
      prompt:
        "学习时间与测验成绩的摘要数据给出了平均值和离差乘积和。求回归直线，并估计练习六小时后的成绩。",
      questionMath:
        "\\bar{x}=4,\\quad\\bar{y}=70,\\quad S_{xy}=48,\\quad S_{xx}=12,\\quad x=6",
      steps: [
        "用离差乘积和除以预测变量的离差平方和，求出斜率。",
        "利用两个变量的平均值求直线的起始值。",
        "根据起始值和斜率写出回归方程。",
        "代入题目给出的练习时间，求成绩估计值。",
      ],
      math: [
        "b=\\frac{S_{xy}}{S_{xx}}=\\frac{48}{12}=4",
        "a=\\bar{y}-b\\bar{x}=70-4(4)=54",
        "\\hat{y}=54+4x",
        "\\hat{y}(6)=54+4(6)=78",
      ],
      answerMath: "\\hat{y}=54+4x,\\quad\\hat{y}(6)=78",
      conclusion:
        "练习六小时的估计成绩为78分。六小时仍在观测范围内，因此这是插值。",
    },
    {
      title: "估计、残差与模型边界",
      prompt:
        "商店开门一至六小时的观测数据建立了每小时顾客数模型。模型预测开门八小时的顾客数，后来实际记录为101人。求估计值和残差，并判断应如何谨慎使用结果。",
      questionMath:
        "\\hat{y}=35+9x,\\quad 1\\le x\\le6,\\quad x=8,\\quad y=101",
      steps: [
        "比较要预测的数值与原始数据中的预测变量范围。",
        "把八小时代入模型，计算估计值。",
        "用实际值减去估计值，计算残差。",
        "说明差值方向，并留意预测超出了数据范围。",
      ],
      math: [
        "8>6",
        "\\hat{y}(8)=35+9(8)=107",
        "e=y-\\hat{y}=101-107=-6",
        "e=-6",
      ],
      answerMath: "\\hat{y}(8)=107,\\quad e=-6",
      conclusion:
        "模型估计有107位顾客，比实际多6位。八小时超过观测范围，这是外推，应将结果视为粗略估计。",
    },
  ],
  tipTitle: "实用小提示",
  tip:
    "计算前先检查输入和输出的单位。计算后再问自己：预测变量是否在数据范围内？结果在现实情境中是否合理？",
  outroTitle: "轮到你来试试！",
  outro:
    "在预测工作室中尝试几个数值。比较观测范围内外的估计，并说明什么时候可以使用结果、什么时候需要更加谨慎。",
};

const ru: LessonCopy = {
  title: "Прогнозирование данных по линии регрессии",
  eyebrow: "ДВУМЕРНАЯ СТАТИСТИКА · АНИМИРОВАННЫЙ УЧЕБНИК ДЛЯ СТАРШЕЙ ШКОЛЫ",
  intro:
    "Линия регрессии — не хрустальный шар, но она помогает делать разумные оценки. Введи значение, посмотри результат и проверь границы прогноза в симуляторе!",
  back: "Назад к двумерной статистике",
  summaryTitle: "Краткий итог",
  summary:
    "Линия регрессии преобразует значение предиктора в оценку отклика. Подставь значение предиктора в модель и истолкуй результат с учётом контекста и диапазона имеющихся данных.",
  modelTitle: "Модель прогноза",
  modelText:
    "Шляпка над откликом означает, что это оценка, а не гарантированное наблюдаемое значение.",
  flowTitle: "Прогноз за 4 шага",
  flowSteps: [
    "Определи предиктор, отклик и их единицы измерения.",
    "Проверь уравнение линии регрессии.",
    "Подставь значение предиктора и вычисли оценку.",
    "Укажи результат, единицу измерения и границы применения.",
  ],
  ideaTitle: "Внимательно прочитай результат",
  interpolationTitle: "Внутри диапазона данных",
  interpolation:
    "Если значение предиктора находится между наименьшим и наибольшим наблюдаемыми значениями, такой прогноз называют интерполяцией. Обычно он разумнее, чем оценка далеко за пределами данных.",
  extrapolationTitle: "Выход за диапазон",
  extrapolation:
    "Если значение предиктора меньше или больше наблюдаемого диапазона, это экстраполяция. Прежняя тенденция может не продолжиться, поэтому результат нужно оценивать особенно осторожно.",
  residualTitle: "Оценка и реальность",
  residual:
    "Когда известно фактическое значение, сравни его с оценкой. Разность называется остатком: положительный знак означает, что факт выше оценки, отрицательный — что ниже.",
  cautionTitle: "Прогноз — не обещание",
  caution:
    "Линия регрессии обобщает тенденцию, но не гарантирует значение для каждого человека. Наблюдаемая связь также не доказывает причинно-следственную зависимость. Указывай контекст, единицы, диапазон данных и неопределённость.",
  formulaTitle: "Важные формулы",
  visualTitle: "Студия прогнозов",
  visualInstructions:
    "Передвигай ползунок, чтобы выбрать значение предиктора. Фиолетовая точка движется по линии и показывает оценку. Нажми «Пуск», чтобы увидеть движение из-за пределов наблюдаемого диапазона внутрь него.",
  plotAria:
    "Диаграмма рассеяния времени занятий и результатов теста с линией регрессии и движущейся точкой прогноза.",
  xAxis: "Время занятий (часы)",
  yAxis: "Результат теста (баллы)",
  observedLegend: "Наблюдаемые данные",
  predictedLegend: "Оценка модели",
  chooseX: "Выбери время занятий",
  currentPrediction: "Оценка для выбранного значения",
  insideRange: "Отлично! Значение находится в наблюдаемом диапазоне.",
  outsideRange: "Внимание: это экстраполяция, поэтому оценка может сильнее отличаться от факта.",
  play: "Запустить симуляцию",
  pause: "Приостановить симуляцию",
  reset: "Сначала",
  examplesTitle: "Примеры с решениями",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  questionLabel: "Задача",
  discussionLabel: "Пошаговое решение",
  answerLabel: "Ответ и смысл",
  examples: [
    {
      title: "Просто подставь значение",
      prompt:
        "Дана модель, которая прогнозирует результат теста по времени занятий. Какой результат она оценивает для ученика, занимавшегося пять часов?",
      questionMath: "\\hat{y}=40+6x,\\quad x=5",
      steps: [
        "Подставь время занятий в модель.",
        "Умножь наклон линии на время занятий.",
        "Прибавь результат к начальному значению модели.",
        "Запиши оценку с единицей измерения результата.",
      ],
      math: [
        "\\hat{y}=40+6(5)",
        "\\hat{y}=40+30",
        "\\hat{y}=70",
        "70",
      ],
      answerMath: "\\hat{y}(5)=70",
      conclusion:
        "При пяти часах занятий модель оценивает результат теста в 70 баллов. Это оценка тенденции, а не обещание результата каждого ученика.",
    },
    {
      title: "Сначала найди линию, затем оцени",
      prompt:
        "Для сводных данных о времени занятий и результатах теста известны средние и сумма произведений отклонений. Найди линию регрессии и оцени результат после шести часов занятий.",
      questionMath:
        "\\bar{x}=4,\\quad\\bar{y}=70,\\quad S_{xy}=48,\\quad S_{xx}=12,\\quad x=6",
      steps: [
        "Раздели сумму произведений отклонений на сумму квадратов отклонений предиктора, чтобы найти наклон.",
        "Используй средние двух переменных, чтобы найти начальное значение линии.",
        "Запиши уравнение регрессии через начальное значение и наклон.",
        "Подставь заданное время занятий и вычисли оценку результата.",
      ],
      math: [
        "b=\\frac{S_{xy}}{S_{xx}}=\\frac{48}{12}=4",
        "a=\\bar{y}-b\\bar{x}=70-4(4)=54",
        "\\hat{y}=54+4x",
        "\\hat{y}(6)=54+4(6)=78",
      ],
      answerMath: "\\hat{y}=54+4x,\\quad\\hat{y}(6)=78",
      conclusion:
        "Оценка результата при шести часах занятий равна 78. Шесть часов входят в наблюдаемый диапазон, поэтому это интерполяция.",
    },
    {
      title: "Оценка, остаток и границы модели",
      prompt:
        "Модель числа посетителей в час построена по наблюдениям за работой магазина от одного до шести часов. Для восьми часов модель даёт оценку, а затем фактически зарегистрировано 101 посещение. Найди оценку и остаток, затем оцени, насколько осторожно нужно использовать результат.",
      questionMath:
        "\\hat{y}=35+9x,\\quad 1\\le x\\le6,\\quad x=8,\\quad y=101",
      steps: [
        "Сравни прогнозируемое значение с диапазоном предиктора в исходных данных.",
        "Подставь восемь часов в модель и найди оценку.",
        "Вычти оценку из фактического значения, чтобы получить остаток.",
        "Объясни направление разности и отметь, что прогноз выходит за диапазон данных.",
      ],
      math: [
        "8>6",
        "\\hat{y}(8)=35+9(8)=107",
        "e=y-\\hat{y}=101-107=-6",
        "e=-6",
      ],
      answerMath: "\\hat{y}(8)=107,\\quad e=-6",
      conclusion:
        "Модель оценивает число посетителей как 107, то есть на шесть больше фактического. Восемь часов выходят за наблюдаемый диапазон: это экстраполяция, поэтому результат следует считать приблизительным.",
    },
  ],
  tipTitle: "Полезный совет",
  tip:
    "До вычислений проверь единицы входных и выходных данных. После вычислений спроси себя: попадает ли предиктор в диапазон данных и разумен ли результат в реальной ситуации?",
  outroTitle: "Теперь твоя очередь!",
  outro:
    "Попробуй разные значения в Студии прогнозов. Сравни оценки внутри и за пределами наблюдаемого диапазона и объясни, когда можно использовать результат, а когда нужна осторожность.",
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

const OBSERVED_POINTS: Point[] = [
  { x: 1, y: 47 },
  { x: 2, y: 51 },
  { x: 3, y: 58 },
  { x: 4, y: 64 },
  { x: 5, y: 69 },
  { x: 6, y: 77 },
];

const difficultyStyles = [
  "border-emerald-300/20 bg-emerald-400/10 text-emerald-200",
  "border-amber-300/20 bg-amber-400/10 text-amber-200",
  "border-rose-300/20 bg-rose-400/10 text-rose-200",
];

const formatNumber = (value: number, language: Language) =>
  new Intl.NumberFormat(language, {
    maximumFractionDigits: 2,
    useGrouping: false,
  }).format(value);

const formatMathNumber = (value: number, language: Language) => {
  const formatted = formatNumber(value, language);
  return language === "id" || language === "ru"
    ? formatted.replace(",", "{,}")
    : formatted;
};

const PredictionLab = ({
  copy,
  language,
}: {
  copy: LessonCopy;
  language: Language;
}) => {
  const [x, setX] = useState(3);
  const [isPlaying, setIsPlaying] = useState(false);
  const estimate = 40 + 6 * x;
  const isInsideRange = x >= 1 && x <= 6;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setX((current) => (current >= 8 ? 0 : current + 0.5));
    }, 500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const xPosition = (value: number) => 62 + (value / 8) * 380;
  const yPosition = (value: number) => 266 - ((value - 30) / 70) * 218;

  return (
    <section className="rounded-3xl border border-cyan-300/20 bg-slate-900/80 p-4 shadow-xl shadow-cyan-950/30 sm:p-6">
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-200">
          <TrendingUp aria-hidden="true" />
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
          <svg
            viewBox="0 0 480 320"
            className="h-auto w-full"
            role="img"
            aria-label={copy.plotAria}
          >
            <rect x="0" y="0" width="480" height="320" rx="14" fill="#f8fafc" />
            <rect x="58" y="34" width="390" height="234" rx="8" fill="#ffffff" stroke="#cbd5e1" />
            {[30, 40, 50, 60, 70, 80, 90, 100].map((tick) => (
              <g key={`y-${tick}`}>
                <line
                  x1="62"
                  y1={yPosition(tick)}
                  x2="442"
                  y2={yPosition(tick)}
                  stroke="#dbeafe"
                  strokeDasharray="4 5"
                />
                <text
                  x="50"
                  y={yPosition(tick) + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="#475569"
                >
                  {formatNumber(tick, language)}
                </text>
              </g>
            ))}
            {[0, 2, 4, 6, 8].map((tick) => (
              <g key={`x-${tick}`}>
                <line
                  x1={xPosition(tick)}
                  y1="48"
                  x2={xPosition(tick)}
                  y2="266"
                  stroke="#e2e8f0"
                  strokeDasharray="4 5"
                />
                <text
                  x={xPosition(tick)}
                  y="283"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#475569"
                >
                  {formatNumber(tick, language)}
                </text>
              </g>
            ))}
            <line x1="62" y1="266" x2="442" y2="266" stroke="#334155" strokeWidth="2" />
            <line x1="62" y1="266" x2="62" y2="48" stroke="#334155" strokeWidth="2" />
            <line
              x1={xPosition(0)}
              y1={yPosition(40)}
              x2={xPosition(8)}
              y2={yPosition(88)}
              stroke="#7c3aed"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {OBSERVED_POINTS.map((point, index) => (
              <circle
                key={`${point.x}-${point.y}`}
                cx={xPosition(point.x)}
                cy={yPosition(point.y)}
                r="6"
                fill="#0ea5e9"
                stroke="#ffffff"
                strokeWidth="2"
              >
                <title>{copy.observedLegend} {index + 1}</title>
              </circle>
            ))}
            <line
              x1={xPosition(x)}
              y1={yPosition(estimate)}
              x2={xPosition(x)}
              y2="266"
              stroke="#f97316"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <circle
              cx={xPosition(x)}
              cy={yPosition(estimate)}
              r="9"
              fill="#facc15"
              stroke="#7c3aed"
              strokeWidth="4"
              style={{ transition: "cx 220ms ease, cy 220ms ease" }}
            >
              <title>{copy.predictedLegend}</title>
            </circle>
            <text
              x="252"
              y="307"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#0f172a"
            >
              {copy.xAxis}
            </text>
            <text
              x="16"
              y="155"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#0f172a"
              transform="rotate(-90 16 155)"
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
              <span className="h-3 w-3 rounded-full border-2 border-violet-600 bg-yellow-300" aria-hidden="true" />
              {copy.predictedLegend}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-violet-300/20 bg-violet-400/10 p-3 text-center text-violet-50">
            <p className="mb-1 text-xs font-black uppercase tracking-wider text-violet-200">
              {copy.modelTitle}
            </p>
            <BlockMath math="\\hat{y}=40+6x" />
          </div>
          <label className="block rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-slate-200">
            <span className="mb-2 flex justify-between gap-2 font-semibold">
              <span>{copy.chooseX}</span>
              <InlineMath math={`x=${formatMathNumber(x, language)}`} />
            </span>
            <input
              type="range"
              min="0"
              max="8"
              step="0.5"
              value={x}
              onChange={(event) => {
                setIsPlaying(false);
                setX(Number(event.target.value));
              }}
              className="w-full accent-cyan-400"
              aria-label={copy.chooseX}
            />
          </label>
          <div
            aria-live="polite"
            className="space-y-2 rounded-2xl border border-white/10 bg-slate-950/50 p-3 text-sm text-slate-200"
          >
            <p className="text-xs font-black uppercase tracking-wider text-cyan-200">
              {copy.currentPrediction}
            </p>
            <div className="overflow-x-auto text-center text-cyan-50">
              <BlockMath
                math={`\\hat{y}=40+6(${formatMathNumber(x, language)})=${formatMathNumber(estimate, language)}`}
              />
            </div>
            <p
              className={`rounded-xl px-3 py-2 text-xs leading-5 ${
                isInsideRange
                  ? "bg-emerald-400/10 text-emerald-200"
                  : "bg-amber-400/10 text-amber-100"
              }`}
            >
              {isInsideRange ? copy.insideRange : copy.outsideRange}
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
              onClick={() => {
                setIsPlaying(false);
                setX(3);
              }}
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
}: {
  copy: LessonCopy;
  index: number;
  level: string;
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
            <BlockMath math={example.questionMath} />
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
                    <BlockMath math={example.math[stepIndex]} />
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
            <BlockMath math={example.answerMath} />
          </div>
          <p className="text-sm leading-6 text-emerald-50">{example.conclusion}</p>
        </div>
      </div>
    </article>
  );
};

const SmaBivariatPrediksiRegresiPage = () => {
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
              <circle cx="147" cy="24" r="12" fill="#fde68a" stroke="#f59e0b" strokeWidth="2" />
              <circle cx="143" cy="22" r="1.5" fill="#713f12" />
              <circle cx="151" cy="22" r="1.5" fill="#713f12" />
              <path d="M143 28 Q147 32 151 28" fill="none" stroke="#713f12" strokeWidth="1.5" />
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
          <div className="my-4 rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-center text-cyan-50">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-cyan-200">
              {copy.modelTitle}
            </p>
            <BlockMath math="\\hat{y}=a+bx" />
            <p className="text-sm leading-6 text-slate-200">{copy.modelText}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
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
            <div className="rounded-2xl border border-fuchsia-300/20 bg-fuchsia-400/10 p-4">
              <h3 className="mb-2 font-bold text-fuchsia-100">{copy.formulaTitle}</h3>
              <div className="overflow-x-auto rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
                <BlockMath math="\\hat{y}=a+bx" />
                <BlockMath math="e=y-\\hat{y}" />
              </div>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="mb-3 font-bold text-indigo-100">{copy.ideaTitle}</h3>
            <div className="grid gap-3 md:grid-cols-3">
              <article className="rounded-2xl border border-sky-300/20 bg-sky-400/10 p-4">
                <h4 className="mb-2 font-bold text-sky-100">{copy.interpolationTitle}</h4>
                <p className="text-sm leading-6 text-slate-200">{copy.interpolation}</p>
                <div className="mt-3 rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
                  <BlockMath math="x_{\\min}\\le x\\le x_{\\max}" />
                </div>
              </article>
              <article className="rounded-2xl border border-orange-300/20 bg-orange-400/10 p-4">
                <h4 className="mb-2 font-bold text-orange-100">{copy.extrapolationTitle}</h4>
                <p className="text-sm leading-6 text-slate-200">{copy.extrapolation}</p>
                <div className="mt-3 rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
                  <BlockMath math="x<x_{\\min}\\quad\\lor\\quad x>x_{\\max}" />
                </div>
              </article>
              <article className="rounded-2xl border border-violet-300/20 bg-violet-400/10 p-4">
                <h4 className="mb-2 font-bold text-violet-100">{copy.residualTitle}</h4>
                <p className="text-sm leading-6 text-slate-200">{copy.residual}</p>
                <div className="mt-3 rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
                  <BlockMath math="e=y-\\hat{y}" />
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

        <PredictionLab copy={copy} language={language} />

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-black text-white">{copy.examplesTitle}</h2>
          {copy.examples.map((example, index) => (
            <ExampleCard
            key={example.title}
            copy={copy}
            index={index}
            level={levels[index]}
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

export default SmaBivariatPrediksiRegresiPage;
