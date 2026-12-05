import { useState } from "react";
import { Check, Lightbulb, Pause, Play, Sparkles } from "lucide-react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

const id = {
  title: "Sumbu Simetri dan Titik Puncak Fungsi Kuadrat",
  subtitle: "SMA · Fungsi Kuadrat · Sumbu Simetri & Titik Puncak (Optimum)",
  greeting: "Hai, Sobat Numatik!",
  intro: "Sumbu simetri membelah parabola menjadi dua sisi yang saling bercermin, sedangkan titik puncak menunjukkan titik tertinggi atau terendahnya. Keduanya membantu kita membaca grafik dan menemukan nilai maksimum atau minimum, misalnya saat memperkirakan tinggi tertinggi suatu lintasan.",
  summaryTitle: "Ringkasan Intisari",
  summary: "Fungsi kuadrat memiliki satu garis yang membagi parabolanya menjadi dua sisi cermin. Garis ini melewati titik puncak. Substitusikan absis puncak ke fungsi untuk memperoleh ordinatnya; arah buka parabola menentukan apakah nilai di puncak merupakan maksimum atau minimum.",
  axisTitle: "Sumbu simetri",
  axisDescription: "Sumbu simetri adalah garis tegak yang membagi parabola menjadi dua bagian cermin. Garis ini melewati titik puncak dan menjadi garis lipat grafik.",
  vertexTitle: "Koordinat titik puncak",
  vertexDescription: "Titik puncak berada tepat pada sumbu simetri. Masukkan absis puncak ke fungsi untuk memperoleh koordinat tegaknya.",
  optimumTitle: "Nilai optimum",
  opensUp: "Saat koefisien kuadrat positif, parabola membuka ke atas. Titik puncak menjadi titik terendah dan nilainya merupakan minimum.",
  opensDown: "Saat koefisien kuadrat negatif, parabola membuka ke bawah. Titik puncak menjadi titik tertinggi dan nilainya merupakan maksimum.",
  methodTitle: "Langkah menentukan sumbu dan puncak",
  methodSteps: [
    "Kenali koefisien kuadrat dan koefisien linear dari bentuk umum fungsi kuadrat.",
    "Hitung absis puncak menggunakan rumus yang tersedia.",
    "Tuliskan sumbu simetri sebagai garis tegak yang melalui absis puncak.",
    "Substitusikan absis puncak ke fungsi untuk memperoleh ordinat puncak.",
    "Tulis koordinat titik puncak, lalu gunakan arah buka parabola untuk menentukan maksimum atau minimum.",
  ],
  interactiveTitle: "Studio Sumbu & Puncak",
  interactiveIntro: "Ubah koefisien untuk menggeser atau membalik parabola. Atur jarak pasangan titik, lalu mainkan animasi untuk melihat bahwa dua titik yang berjarak sama dari sumbu memiliki tinggi yang sama.",
  coefficientA: "Koefisien kuadrat",
  coefficientB: "Koefisien linear",
  coefficientC: "Konstanta",
  distanceLabel: "Jarak dari sumbu simetri",
  functionLabel: "Fungsi saat ini",
  symmetryLabel: "Sumbu simetri",
  vertexLabel: "Titik puncak",
  optimumLabel: "Nilai optimum",
  minimum: "Minimum",
  maximum: "Maksimum",
  mirrorLabel: "Pasangan titik yang simetris",
  graphAria: "Grafik parabola interaktif dengan sumbu simetri, titik puncak, dan pasangan titik yang simetris.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Bertahap",
  question: "Soal",
  solution: "Pembahasan",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  prompts: [
    "Tentukan sumbu simetri, titik puncak, dan nilai optimum fungsi berikut.",
    "Tentukan sumbu simetri, ubah fungsi ke bentuk puncak, lalu nyatakan titik puncak dan nilai optimumnya.",
    "Gunakan pelengkap kuadrat untuk menemukan sumbu simetri, titik puncak, serta nilai optimum. Periksa juga pasangan nilai fungsi yang simetris.",
  ],
  stepTexts: [
    [    "Baca nilai koefisien dari fungsi.", "Hitung absis puncak yang menjadi sumbu simetri.", "Masukkan absis tersebut ke fungsi untuk mencari ordinat puncak.", "Tentukan jenis nilai optimum dari tanda koefisien kuadrat."],
    ["Identifikasi koefisien kuadrat dan koefisien linear.", "Hitung absis titik puncak.", "Susun ulang fungsi menjadi bentuk puncak.", "Baca titik puncak dan nilai optimum dari bentuk tersebut."],
    ["Kelompokkan suku kuadrat dan suku linear.", "Lengkapi kuadrat sempurna di dalam kurung.", "Sederhanakan hingga diperoleh bentuk puncak.", "Baca sumbu simetri, titik puncak, dan nilai optimum.", "Uji dua input yang berjarak sama dari sumbu."],
  ],
  conclusions: [
    "Parabola membuka ke atas, sehingga nilai di titik puncak merupakan minimum.",
    "Parabola membuka ke bawah, sehingga nilai di titik puncak merupakan maksimum.",
    "Pasangan input yang berjarak sama dari sumbu simetri menghasilkan nilai fungsi yang sama.",
  ],
  tipsTitle: "Tips & trik",
  tips: [
    "Perhatikan tanda negatif pada rumus absis puncak, terutama jika koefisien linear bernilai negatif.",
    "Sumbu simetri berupa garis tegak, bukan titik koordinat.",
    "Titik puncak memiliki koordinat mendatar dan tegak.",
    "Arah buka parabola memberi tahu apakah nilai puncak merupakan minimum atau maksimum.",
    "Titik-titik yang berjarak sama dari sumbu simetri memiliki nilai fungsi yang sama.",
  ],
  closing: "Mantap! Sekarang kamu bisa menemukan garis cermin parabola sekaligus titik ekstremnya. Coba geser koefisien di studio dan amati perubahan puncaknya!",
};

type T = typeof id;

const en: T = {
  title: "The Axis of Symmetry and Vertex of a Quadratic Function",
  subtitle: "High School · Quadratic Functions · Axis of Symmetry & Vertex (Optimum)",
  greeting: "Hi, Numatik friends!",
  intro: "The axis of symmetry divides a parabola into two mirror-image sides, while the vertex marks its highest or lowest point. These features help us read graphs and find maximum or minimum values—for example, the peak height of a path.",
  summaryTitle: "Key Idea",
  summary: "A quadratic function has a line that divides its parabola into two mirror-image sides. This line passes through the vertex. Substitute the vertex's x-coordinate into the function to find its y-coordinate; the direction of the parabola determines whether the vertex value is a maximum or minimum.",
  axisTitle: "Axis of symmetry",
  axisDescription: "The axis of symmetry is a vertical line that divides the parabola into two mirror-image halves. It passes through the vertex and acts as a fold line for the graph.",
  vertexTitle: "Vertex coordinates",
  vertexDescription: "The vertex lies on the axis of symmetry. Substitute its x-coordinate into the function to find its y-coordinate.",
  optimumTitle: "Optimum value",
  opensUp: "When the quadratic coefficient is positive, the parabola opens upward. Its vertex is the lowest point, so its value is the minimum.",
  opensDown: "When the quadratic coefficient is negative, the parabola opens downward. Its vertex is the highest point, so its value is the maximum.",
  methodTitle: "Finding the axis and vertex",
  methodSteps: [
    "Identify the quadratic and linear coefficients in the function's general form.",
    "Calculate the vertex's x-coordinate using the displayed formula.",
    "Write the symmetry axis as the vertical line through the vertex's x-coordinate.",
    "Substitute the vertex's x-coordinate into the function to find its y-coordinate.",
    "Write the vertex coordinates, then use the parabola's opening direction to decide whether it is a maximum or minimum.",
  ],
  interactiveTitle: "Axis & Vertex Studio",
  interactiveIntro: "Change the coefficients to shift or flip the parabola. Set the distance between a pair of points, then play the animation to see that points equally far from the axis have the same height.",
  coefficientA: "Quadratic coefficient",
  coefficientB: "Linear coefficient",
  coefficientC: "Constant",
  distanceLabel: "Distance from the symmetry axis",
  functionLabel: "Current function",
  symmetryLabel: "Axis of symmetry",
  vertexLabel: "Vertex",
  optimumLabel: "Optimum value",
  minimum: "Minimum",
  maximum: "Maximum",
  mirrorLabel: "Symmetric point pair",
  graphAria: "An interactive parabola showing its axis of symmetry, vertex, and a pair of symmetric points.",
  animate: "Play animation",
  pause: "Pause animation",
  examplesTitle: "Worked Examples",
  question: "Question",
  solution: "Working",
  result: "Conclusion",
  difficulty: ["Easy", "Medium", "Hard"],
  prompts: [
    "Find the axis of symmetry, vertex, and optimum value of the function.",
    "Find the axis of symmetry, rewrite the function in vertex form, and state its vertex and optimum value.",
    "Complete the square to find the axis of symmetry, vertex, and optimum value. Also check a symmetric pair of function values.",
  ],
  stepTexts: [
    ["Read the coefficients from the function.", "Calculate the vertex's x-coordinate, which gives the symmetry axis.", "Substitute that coordinate into the function to find the vertex's y-coordinate.", "Use the sign of the quadratic coefficient to identify the optimum."],
    ["Identify the quadratic and linear coefficients.", "Calculate the vertex's x-coordinate.", "Rewrite the function in vertex form.", "Read the vertex and optimum value from that form."],
    ["Group the quadratic and linear terms.", "Complete the square inside the parentheses.", "Simplify to obtain vertex form.", "Read the symmetry axis, vertex, and optimum value.", "Test two inputs equally far from the axis."],
  ],
  conclusions: [
    "The parabola opens upward, so the vertex value is a minimum.",
    "The parabola opens downward, so the vertex value is a maximum.",
    "Inputs equally far from the symmetry axis give the same function value.",
  ],
  tipsTitle: "Tips & tricks",
  tips: [
    "Watch the negative sign in the vertex-coordinate formula, especially when the linear coefficient is negative.",
    "The symmetry axis is a vertical line, not a coordinate point.",
    "A vertex has both a horizontal and a vertical coordinate.",
    "The parabola's opening direction tells you whether its vertex value is a minimum or maximum.",
    "Inputs equally far from the symmetry axis have the same function value.",
  ],
  closing: "Great work! You can now find a parabola's mirror line and its extreme point. Adjust the coefficients in the studio and watch the vertex move!",
};

const msMY: T = {
  title: "Paksi Simetri dan Titik Puncak Fungsi Kuadratik",
  subtitle: "Sekolah Menengah · Fungsi Kuadratik · Paksi Simetri & Titik Puncak (Optimum)",
  greeting: "Hai, Sobat Numatik!",
  intro: "Paksi simetri membahagikan parabola kepada dua bahagian bercermin, manakala titik puncak menunjukkan titik paling tinggi atau paling rendah. Kedua-duanya membantu kita membaca graf dan mencari nilai maksimum atau minimum, contohnya ketinggian tertinggi sesuatu lintasan.",
  summaryTitle: "Inti Pati",
  summary: "Fungsi kuadratik mempunyai satu garis yang membahagikan parabolanya kepada dua bahagian bercermin. Garis ini melalui titik puncak. Gantikan koordinat mengufuk puncak ke dalam fungsi untuk mendapatkan koordinat tegaknya; arah buka parabola menentukan sama ada nilai di puncak ialah maksimum atau minimum.",
  axisTitle: "Paksi simetri",
  axisDescription: "Paksi simetri ialah garis tegak yang membahagikan parabola kepada dua bahagian bercermin. Garis ini melalui titik puncak dan menjadi garis lipat graf.",
  vertexTitle: "Koordinat titik puncak",
  vertexDescription: "Titik puncak terletak pada paksi simetri. Gantikan koordinat mengufuknya ke dalam fungsi untuk mencari koordinat tegak.",
  optimumTitle: "Nilai optimum",
  opensUp: "Apabila pekali kuadratik positif, parabola membuka ke atas. Titik puncak ialah titik terendah, maka nilainya ialah minimum.",
  opensDown: "Apabila pekali kuadratik negatif, parabola membuka ke bawah. Titik puncak ialah titik tertinggi, maka nilainya ialah maksimum.",
  methodTitle: "Langkah mencari paksi dan puncak",
  methodSteps: [
    "Kenal pasti pekali kuadratik dan pekali linear dalam bentuk umum fungsi kuadratik.",
    "Hitung koordinat mengufuk puncak menggunakan rumus yang dipaparkan.",
    "Tulis paksi simetri sebagai garis tegak melalui koordinat mengufuk puncak.",
    "Gantikan koordinat mengufuk puncak ke dalam fungsi untuk mendapatkan koordinat tegaknya.",
    "Tulis koordinat titik puncak, kemudian gunakan arah buka parabola untuk menentukan maksimum atau minimum.",
  ],
  interactiveTitle: "Studio Paksi & Puncak",
  interactiveIntro: "Ubah pekali untuk mengalih atau membalikkan parabola. Tetapkan jarak pasangan titik, kemudian mainkan animasi untuk melihat bahawa titik yang sama jauh daripada paksi mempunyai ketinggian yang sama.",
  coefficientA: "Pekali kuadratik",
  coefficientB: "Pekali linear",
  coefficientC: "Pemalar",
  distanceLabel: "Jarak dari paksi simetri",
  functionLabel: "Fungsi semasa",
  symmetryLabel: "Paksi simetri",
  vertexLabel: "Titik puncak",
  optimumLabel: "Nilai optimum",
  minimum: "Minimum",
  maximum: "Maksimum",
  mirrorLabel: "Pasangan titik simetri",
  graphAria: "Graf parabola interaktif yang menunjukkan paksi simetri, titik puncak dan pasangan titik simetri.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Berperingkat",
  question: "Soalan",
  solution: "Langkah penyelesaian",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  prompts: [
    "Tentukan paksi simetri, titik puncak dan nilai optimum fungsi berikut.",
    "Tentukan paksi simetri, tulis fungsi dalam bentuk puncak, kemudian nyatakan titik puncak dan nilai optimumnya.",
    "Lengkapkan kuasa dua untuk mencari paksi simetri, titik puncak dan nilai optimum. Semak juga pasangan nilai fungsi yang simetri.",
  ],
  stepTexts: [
    ["Baca nilai pekali daripada fungsi.", "Hitung koordinat mengufuk puncak yang menjadi paksi simetri.", "Gantikan koordinat itu ke dalam fungsi untuk mencari koordinat tegak puncak.", "Tentukan jenis nilai optimum daripada tanda pekali kuadratik."],
    ["Kenal pasti pekali kuadratik dan pekali linear.", "Hitung koordinat mengufuk titik puncak.", "Susun semula fungsi kepada bentuk puncak.", "Baca titik puncak dan nilai optimum daripada bentuk itu."],
    ["Kumpulkan sebutan kuadratik dan linear.", "Lengkapkan kuasa dua sempurna di dalam kurungan.", "Ringkaskan sehingga memperoleh bentuk puncak.", "Kenal pasti paksi simetri, titik puncak dan nilai optimum.", "Uji dua input yang sama jauh daripada paksi."],
  ],
  conclusions: [
    "Parabola membuka ke atas, maka nilai di titik puncak ialah minimum.",
    "Parabola membuka ke bawah, maka nilai di titik puncak ialah maksimum.",
    "Input yang sama jauh daripada paksi simetri memberikan nilai fungsi yang sama.",
  ],
  tipsTitle: "Petua & helah",
  tips: [
    "Perhatikan tanda negatif dalam rumus koordinat mengufuk puncak, terutamanya apabila pekali linear negatif.",
    "Paksi simetri ialah garis tegak, bukannya satu titik koordinat.",
    "Titik puncak mempunyai koordinat mengufuk dan tegak.",
    "Arah buka parabola menentukan sama ada nilai di puncak ialah minimum atau maksimum.",
    "Input yang sama jauh daripada paksi simetri mempunyai nilai fungsi yang sama.",
  ],
  closing: "Bagus! Kini kamu boleh mencari garis cermin parabola serta titik ekstremnya. Ubah pekali dalam studio dan perhatikan pergerakan titik puncak!",
};

const ja: T = {
  title: "二次関数の対称軸と頂点",
  subtitle: "高校 · 二次関数 · 対称軸と頂点（最適値）",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "対称軸は放物線を鏡に映したような二つの部分に分け、頂点は最も高い点または低い点を示します。グラフの読み取りや最大値・最小値を求めるのに役立ちます。たとえば、物体の軌道の最高点を考えるときにも使えます。",
  summaryTitle: "要点",
  summary: "二次関数の放物線には、左右を鏡映する一本の直線があります。この直線は頂点を通ります。頂点のx座標を関数に代入するとy座標が求まり、放物線の開く向きから最大値か最小値かを判断できます。",
  axisTitle: "対称軸",
  axisDescription: "対称軸は放物線を鏡映する垂直な直線です。頂点を通り、グラフを折り返す線になります。",
  vertexTitle: "頂点の座標",
  vertexDescription: "頂点は対称軸上にあります。頂点のx座標を関数に代入してy座標を求めます。",
  optimumTitle: "最適値",
  opensUp: "二次の係数が正なら放物線は上に開き、頂点が最も低い点になります。その値は最小値です。",
  opensDown: "二次の係数が負なら放物線は下に開き、頂点が最も高い点になります。その値は最大値です。",
  methodTitle: "対称軸と頂点を求める手順",
  methodSteps: [
    "二次関数の一般形から二次の係数と一次の係数を確認します。",
    "表示された公式を使って頂点のx座標を計算します。",
    "頂点のx座標を通る垂直な直線として対称軸を表します。",
    "頂点のx座標を関数に代入し、y座標を求めます。",
    "頂点の座標を書き、放物線の開く向きから最大値か最小値かを判断します。",
  ],
  interactiveTitle: "対称軸・頂点スタジオ",
  interactiveIntro: "係数を変えて放物線を移動させたり、上下に反転させたりできます。点の距離を調整し、アニメーションを再生して、対称軸から同じ距離にある点の高さが等しいことを確かめましょう。",
  coefficientA: "二次の係数",
  coefficientB: "一次の係数",
  coefficientC: "定数項",
  distanceLabel: "対称軸からの距離",
  functionLabel: "現在の関数",
  symmetryLabel: "対称軸",
  vertexLabel: "頂点",
  optimumLabel: "最適値",
  minimum: "最小値",
  maximum: "最大値",
  mirrorLabel: "対称な点の組",
  graphAria: "対称軸、頂点、対称な点の組を示すインタラクティブな放物線グラフです。",
  animate: "アニメーション再生",
  pause: "アニメーション一時停止",
  examplesTitle: "段階別の例題",
  question: "問題",
  solution: "解き方",
  result: "結論",
  difficulty: ["基本", "標準", "発展"],
  prompts: [
    "次の関数の対称軸、頂点、最適値を求めましょう。",
    "対称軸を求め、関数を頂点形式に直して、頂点と最適値を答えましょう。",
    "平方完成を使って対称軸、頂点、最適値を求めましょう。対称な二つの関数値も確かめます。",
  ],
  stepTexts: [
    ["関数から係数を読み取ります。", "対称軸となる頂点のx座標を計算します。", "その値を関数に代入し、頂点のy座標を求めます。", "二次の係数の符号から最適値の種類を判断します。"],
    ["係数aとbを確認します。", "頂点のx座標を計算します。", "関数を頂点形式に変形します。", "その形から頂点と最適値を読み取ります。"],
    ["二次の項と一次の項をまとめます。", "括弧内で平方完成します。", "整理して頂点形式にします。", "対称軸、頂点、最適値を読み取ります。", "対称軸から同じ距離にある二つの入力を調べます。"],
  ],
  conclusions: [
    "上に開く放物線なので、頂点の値は最小値です。",
    "下に開く放物線なので、頂点の値は最大値です。",
    "対称軸から同じ距離にある二つの入力では、関数値が等しくなります。",
  ],
  tipsTitle: "ヒント",
  tips: [
    "特に一次の係数が負のとき、頂点のx座標を求める公式の負号を見落とさないようにしましょう。",
    "対称軸は垂直な直線であり、座標の点ではありません。",
    "頂点には横座標と縦座標の両方があります。",
    "放物線の開く向きから、頂点の値が最小か最大かを判断できます。",
    "対称軸から等しい距離にある入力では、関数値も等しくなります。",
  ],
  closing: "よくできました！放物線の鏡となる直線と極値を求められるようになりましたね。スタジオで係数を動かし、頂点の変化を観察しましょう！",
};

const zhCN: T = {
  title: "二次函数的对称轴与顶点",
  subtitle: "高中 · 二次函数 · 对称轴与顶点（最值）",
  greeting: "嗨，Numatik伙伴们！",
  intro: "对称轴把抛物线分成镜像的两部分，顶点则是图像的最高点或最低点。它们能帮助我们读图并求最大值或最小值，例如估计运动轨迹的最高点。",
  summaryTitle: "核心要点",
  summary: "二次函数的抛物线有一条把图像分成镜像两部分的直线，这条直线经过顶点。把顶点的横坐标代入函数即可求纵坐标；抛物线的开口方向决定顶点处是最大值还是最小值。",
  axisTitle: "对称轴",
  axisDescription: "对称轴是一条竖直直线，它把抛物线分成镜像的两部分。这条直线经过顶点，也是图像的折叠线。",
  vertexTitle: "顶点坐标",
  vertexDescription: "顶点位于对称轴上。把顶点的横坐标代入函数，即可求出纵坐标。",
  optimumTitle: "最值",
  opensUp: "二次项系数为正时，抛物线开口向上，顶点是最低点，因此顶点处取得最小值。",
  opensDown: "二次项系数为负时，抛物线开口向下，顶点是最高点，因此顶点处取得最大值。",
  methodTitle: "求对称轴和顶点的步骤",
  methodSteps: [
    "从二次函数的一般形式中确定二次项系数和一次项系数。",
    "使用页面显示的公式计算顶点的横坐标。",
    "把对称轴写成经过顶点横坐标的竖直直线。",
    "将顶点的横坐标代入函数，求出纵坐标。",
    "写出顶点坐标，再根据抛物线的开口方向判断最值类型。",
  ],
  interactiveTitle: "对称轴与顶点实验室",
  interactiveIntro: "调整系数，让抛物线平移或翻转。设置一对点到对称轴的距离，再播放动画，观察距对称轴相等的两个点高度相同。",
  coefficientA: "二次项系数",
  coefficientB: "一次项系数",
  coefficientC: "常数项",
  distanceLabel: "到对称轴的距离",
  functionLabel: "当前函数",
  symmetryLabel: "对称轴",
  vertexLabel: "顶点",
  optimumLabel: "最值",
  minimum: "最小值",
  maximum: "最大值",
  mirrorLabel: "对称点对",
  graphAria: "交互式抛物线图显示对称轴、顶点和一对对称点。",
  animate: "播放动画",
  pause: "暂停动画",
  examplesTitle: "分级例题",
  question: "题目",
  solution: "解题过程",
  result: "结论",
  difficulty: ["简单", "中等", "困难"],
  prompts: [
    "求下列函数的对称轴、顶点和最值。",
    "求对称轴，将函数改写为顶点式，并写出顶点和最值。",
    "通过配方求对称轴、顶点和最值，并检查一对对称的函数值。",
  ],
  stepTexts: [
    ["从函数中读出各项系数。", "计算顶点横坐标，即对称轴的位置。", "将该横坐标代入函数，求顶点纵坐标。", "根据二次项系数的符号判断最值类型。"],
    ["确定系数a和b。", "计算顶点的横坐标。", "把函数改写为顶点式。", "从顶点式读出顶点和最值。"],
    ["将二次项和一次项分组。", "在括号内配成完全平方。", "整理得到顶点式。", "读出对称轴、顶点和最值。", "检验两个距对称轴相等的输入值。"],
  ],
  conclusions: [
    "抛物线开口向上，因此顶点处取得最小值。",
    "抛物线开口向下，因此顶点处取得最大值。",
    "到对称轴距离相等的两个输入值，对应相同的函数值。",
  ],
  tipsTitle: "技巧提示",
  tips: [
    "记住顶点横坐标公式中的负号，尤其是一次项系数为负数时。",
    "对称轴是一条竖直直线，不是一个坐标点。",
    "顶点同时具有横坐标和纵坐标。",
    "抛物线的开口方向决定顶点处是最小值还是最大值。",
    "到对称轴距离相等的输入，对应相同的函数值。",
  ],
  closing: "做得好！现在你能找出抛物线的对称轴和极值点了。试着调整实验室中的系数，观察顶点如何移动！",
};

const ru: T = {
  title: "Ось симметрии и вершина квадратичной функции",
  subtitle: "Старшая школа · Квадратичная функция · Ось симметрии и вершина (экстремум)",
  greeting: "Привет, друзья Numatik!",
  intro: "Ось симметрии делит параболу на зеркальные части, а вершина показывает её наивысшую или наинизшую точку. Эти особенности помогают читать график и находить максимум или минимум, например наибольшую высоту траектории.",
  summaryTitle: "Главная идея",
  summary: "У параболы есть прямая, которая делит её на зеркальные части и проходит через вершину. Подставьте абсциссу вершины в функцию, чтобы найти ординату; направление ветвей показывает, является ли значение в вершине максимумом или минимумом.",
  axisTitle: "Ось симметрии",
  axisDescription: "Ось симметрии — вертикальная прямая, которая делит параболу на зеркальные части. Она проходит через вершину и служит линией сгиба графика.",
  vertexTitle: "Координаты вершины",
  vertexDescription: "Вершина лежит на оси симметрии. Подставьте её абсциссу в функцию, чтобы найти ординату.",
  optimumTitle: "Экстремальное значение",
  opensUp: "При положительном квадратичном коэффициенте ветви направлены вверх. Вершина — самая нижняя точка, поэтому в ней достигается минимум.",
  opensDown: "При отрицательном квадратичном коэффициенте ветви направлены вниз. Вершина — самая верхняя точка, поэтому в ней достигается максимум.",
  methodTitle: "Как найти ось и вершину",
  methodSteps: [
    "Определите квадратичный и линейный коэффициенты в общем виде функции.",
    "Вычислите абсциссу вершины по формуле, показанной на странице.",
    "Запишите ось симметрии как вертикальную прямую через абсциссу вершины.",
    "Подставьте абсциссу вершины в функцию, чтобы найти её ординату.",
    "Запишите координаты вершины и по направлению ветвей определите максимум или минимум.",
  ],
  interactiveTitle: "Студия оси и вершины",
  interactiveIntro: "Меняйте коэффициенты, чтобы сдвигать параболу или менять направление её ветвей. Задайте расстояние для пары точек и запустите анимацию: точки на одинаковом расстоянии от оси имеют одинаковую высоту.",
  coefficientA: "Квадратичный коэффициент",
  coefficientB: "Линейный коэффициент",
  coefficientC: "Свободный член",
  distanceLabel: "Расстояние от оси симметрии",
  functionLabel: "Текущая функция",
  symmetryLabel: "Ось симметрии",
  vertexLabel: "Вершина",
  optimumLabel: "Экстремальное значение",
  minimum: "Минимум",
  maximum: "Максимум",
  mirrorLabel: "Симметричная пара точек",
  graphAria: "Интерактивная парабола с осью симметрии, вершиной и парой симметричных точек.",
  animate: "Запустить анимацию",
  pause: "Приостановить анимацию",
  examplesTitle: "Примеры по шагам",
  question: "Задача",
  solution: "Решение",
  result: "Вывод",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  prompts: [
    "Найдите ось симметрии, вершину и экстремальное значение функции.",
    "Найдите ось симметрии, преобразуйте функцию к виду с вершиной и укажите вершину и экстремум.",
    "Выделите полный квадрат, чтобы найти ось симметрии, вершину и экстремум. Проверьте также пару симметричных значений функции.",
  ],
  stepTexts: [
    ["Определите коэффициенты функции.", "Вычислите абсциссу вершины, задающую ось симметрии.", "Подставьте эту абсциссу в функцию, чтобы найти ординату вершины.", "По знаку квадратичного коэффициента определите вид экстремума."],
    ["Определите коэффициенты a и b.", "Вычислите абсциссу вершины.", "Преобразуйте функцию к виду с вершиной.", "По этому виду найдите вершину и экстремум."],
    ["Сгруппируйте квадратичный и линейный члены.", "Выделите полный квадрат в скобках.", "Упростите выражение до вида с вершиной.", "Укажите ось симметрии, вершину и экстремум.", "Проверьте два аргумента на одинаковом расстоянии от оси."],
  ],
  conclusions: [
    "Ветви направлены вверх, поэтому значение в вершине является минимумом.",
    "Ветви направлены вниз, поэтому значение в вершине является максимумом.",
    "Аргументы на одинаковом расстоянии от оси симметрии дают одинаковое значение функции.",
  ],
  tipsTitle: "Советы и приёмы",
  tips: [
    "Не забывайте минус в формуле абсциссы вершины, особенно если линейный коэффициент отрицателен.",
    "Ось симметрии — вертикальная прямая, а не точка с координатами.",
    "У вершины есть абсцисса и ордината.",
    "Направление ветвей показывает, является ли значение в вершине минимумом или максимумом.",
    "Аргументы на одинаковом расстоянии от оси симметрии дают одинаковые значения функции.",
  ],
  closing: "Отлично! Теперь вы умеете находить ось симметрии параболы и её экстремум. Меняйте коэффициенты в студии и наблюдайте за вершиной!",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const problemMath = [
  String.raw`f(x)=x^2-6x+5`,
  String.raw`f(x)=-2x^2+8x-3`,
  String.raw`f(x)=3x^2+12x+7`,
];

const workedMath = [
  [
    String.raw`a=1,\quad b=-6,\quad c=5`,
    String.raw`x_v=-\frac{b}{2a}=-\frac{-6}{2(1)}=3`,
    String.raw`f(3)=3^2-6(3)+5=-4`,
    String.raw`V=(3,-4),\quad a>0\Rightarrow f_{\min}=-4`,
  ],
  [
    String.raw`a=-2,\quad b=8,\quad c=-3`,
    String.raw`x_v=-\frac{8}{2(-2)}=2`,
    String.raw`-2x^2+8x-3=-2(x-2)^2+5`,
    String.raw`V=(2,5),\quad a<0\Rightarrow f_{\max}=5`,
  ],
  [
    String.raw`3x^2+12x+7=3(x^2+4x)+7`,
    String.raw`=3\left[(x+2)^2-4\right]+7`,
    String.raw`=3(x+2)^2-5`,
    String.raw`x_v=-2,\quad V=(-2,-5),\quad a>0\Rightarrow f_{\min}=-5`,
    String.raw`f(-1)=f(-3)=-2`,
  ],
];

const signedTerm = (coefficient: number, variable: string) => {
  if (coefficient === 0) return "";
  const sign = coefficient < 0 ? "-" : "+";
  const magnitude = Math.abs(coefficient);
  return `${sign}${variable && magnitude === 1 ? variable : `${magnitude}${variable}`}`;
};

const formatFunction = (a: number, b: number, c: number) => {
  const leading = a === 1 ? "" : a === -1 ? "-" : `${a}`;
  return `f(x)=${leading}x^2${signedTerm(b, "x")}${signedTerm(c, "")}`;
};

const formatValue = (value: number, language: Language) => {
  const rounded = Number(value.toFixed(2)).toString();
  return ["id", "ru"].includes(language) ? rounded.replace(".", "{,}") : rounded;
};

const EquationCard = ({ math, tone = "cyan" }: { math: string; tone?: "cyan" | "amber" | "green" }) => {
  const tones = {
    cyan: "border-cyan-300/20 bg-cyan-300/[.07] text-cyan-50",
    amber: "border-amber-300/20 bg-amber-300/[.07] text-amber-50",
    green: "border-emerald-300/20 bg-emerald-300/[.07] text-emerald-50",
  };
  return <div className={`overflow-x-auto rounded-2xl border px-3 py-3 text-center sm:px-5 ${tones[tone]}`}><BlockMath math={math} /></div>;
};

const SymmetryGraph = ({ a, b, c, distance, t, playing }: { a: number; b: number; c: number; distance: number; t: T; playing: boolean }) => {
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;
  const leftX = vertexX - distance;
  const rightX = vertexX + distance;
  const mirrorY = a * distance * distance + vertexY;
  const xMin = Math.min(-5, leftX - 1);
  const xMax = Math.max(5, rightX + 1);
  const samples = Array.from({ length: 61 }, (_, index) => xMin + index * (xMax - xMin) / 60);
  const values = samples.map((x) => a * x * x + b * x + c);
  const scale = Math.max(4, ...values.map(Math.abs), Math.abs(vertexY), Math.abs(mirrorY)) * 1.12;
  const xPosition = (x: number) => 38 + ((x - xMin) / (xMax - xMin)) * 444;
  const yPosition = (y: number) => 92 - (y / scale) * 68;
  const path = samples.map((x, index) => `${index === 0 ? "M" : "L"}${xPosition(x).toFixed(1)} ${yPosition(values[index]).toFixed(1)}`).join(" ");
  const showVertex = Math.abs(vertexY) <= scale;
  const showMirrorPoints = Math.abs(mirrorY) <= scale;

  return (
    <svg viewBox="0 0 520 180" role="img" aria-label={t.graphAria} className={`mx-auto block h-auto w-full max-w-2xl ${playing ? "quadratic-symmetry-playing" : ""}`}>
      <defs><linearGradient id="quadratic-symmetry-curve" x1="0" x2="1"><stop stopColor="#22d3ee" /><stop offset=".55" stopColor="#a78bfa" /><stop offset="1" stopColor="#f472b6" /></linearGradient></defs>
      <line x1="30" y1={yPosition(0)} x2="490" y2={yPosition(0)} stroke="#94a3b8" strokeWidth="2" />
      <line x1={xPosition(0)} y1="18" x2={xPosition(0)} y2="162" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 5" />
      <line className="symmetry-axis-line" x1={xPosition(vertexX)} y1="18" x2={xPosition(vertexX)} y2="162" stroke="#f0abfc" strokeWidth="2" strokeDasharray="5 5" />
      <path d={path} fill="none" stroke="url(#quadratic-symmetry-curve)" strokeWidth="4" strokeLinecap="round" />
      {showMirrorPoints && (
        <g className="symmetric-points">
          <circle cx={xPosition(leftX)} cy={yPosition(mirrorY)} r="6" fill="#22d3ee" stroke="#fff" strokeWidth="2" />
          <circle cx={xPosition(rightX)} cy={yPosition(mirrorY)} r="6" fill="#f472b6" stroke="#fff" strokeWidth="2" />
        </g>
      )}
      {showVertex && (
        <g className="symmetry-vertex">
          <path d={`M${xPosition(vertexX)} ${yPosition(vertexY) - 9}l2.5 5.2 5.7.8-4.1 4 .9 5.7-5-2.7-5 2.7.9-5.7-4.1-4 5.7-.8z`} fill="#fde68a" stroke="#fff" strokeWidth="1" />
        </g>
      )}
      <text x="480" y={yPosition(0) + 20} fill="#cbd5e1" fontSize="12">x</text>
      <text x={xPosition(0) + 7} y="28" fill="#cbd5e1" fontSize="12">y</text>
    </svg>
  );
};

const SmaSumbuSimetriTitikPuncakFungsiKuadratPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [coefficients, setCoefficients] = useState({ a: 1, b: -4, c: 3 });
  const [distance, setDistance] = useState(1);
  const [playing, setPlaying] = useState(false);
  const { a, b, c } = coefficients;
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;
  const mirrorY = vertexY + a * distance * distance;
  const optimum = a > 0 ? t.minimum : t.maximum;
  const updateCoefficient = (key: "a" | "b" | "c", value: number) => {
    setCoefficients((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes symmetry-point-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        @keyframes symmetry-axis-glow{0%,100%{filter:drop-shadow(0 0 2px rgba(240,171,252,.2))}50%{filter:drop-shadow(0 0 9px rgba(240,171,252,.9))}}
        .quadratic-symmetry-playing .symmetric-points{transform-box:fill-box;transform-origin:center;animation:symmetry-point-bounce 1.1s ease-in-out infinite}
        .quadratic-symmetry-playing .symmetry-vertex{transform-box:fill-box;transform-origin:center;animation:symmetry-point-bounce 1.1s ease-in-out infinite,symmetry-axis-glow 1.8s ease-in-out infinite}
        .quadratic-symmetry-playing .symmetry-axis-line{animation:symmetry-axis-glow 1.8s ease-in-out infinite}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;scroll-behavior:auto!important}}
      `}</style>
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/fungsi-kuadrat" />
      <main className="relative z-10 mx-auto w-full max-w-6xl space-y-8 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
        <header className="relative overflow-hidden rounded-[2rem] border border-fuchsia-200/20 bg-[linear-gradient(125deg,#08243a,#29143b_55%,#4b1e48)] px-5 py-8 shadow-2xl sm:px-9 sm:py-11">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-fuchsia-100/10" />
          <div className="relative">
            <div className="mb-5 inline-flex rounded-full border border-fuchsia-200/25 bg-fuchsia-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-fuchsia-100">{t.subtitle}</div>
            <p className="mb-2 text-sm font-black text-amber-200">{t.greeting}</p>
            <h1 className="max-w-4xl font-display text-3xl font-black leading-tight text-white sm:text-5xl">{t.title}</h1>
            <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-200 sm:text-base">{t.intro}</p>
          </div>
        </header>

        <section className="grid gap-5 lg:grid-cols-[1fr_.85fr]">
          <article className="rounded-[2rem] border border-cyan-300/20 bg-cyan-300/[.055] p-5 sm:p-7">
            <h2 className="flex items-center gap-2 font-display text-2xl font-black text-cyan-100"><Sparkles className="h-5 w-5" />{t.summaryTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-200">{t.summary}</p>
            <div className="mt-5 space-y-3">
              <EquationCard math={String.raw`f(x)=ax^2+bx+c,\qquad a\ne0`} />
              <EquationCard math={String.raw`x_v=-\frac{b}{2a}`} tone="amber" />
              <EquationCard math={String.raw`V=\left(x_v,f(x_v)\right)`} tone="green" />
            </div>
          </article>
          <article className="rounded-[2rem] border border-violet-300/20 bg-violet-300/[.055] p-5 sm:p-7">
            <h2 className="font-display text-xl font-black text-violet-100">{t.methodTitle}</h2>
            <ol className="mt-3 space-y-2">
              {t.methodSteps.map((step, index) => (
                <li key={step} className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/45 p-3 text-sm leading-6 text-slate-200">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-violet-300/15 font-black text-violet-100">{index + 1}</span>{step}
                </li>
              ))}
            </ol>
          </article>
        </section>

        <section className="grid gap-5 lg:grid-cols-3">
          <article className="rounded-[1.5rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5">
            <h2 className="font-display text-lg font-black text-fuchsia-100">{t.axisTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-200">{t.axisDescription}</p>
            <div className="mt-3"><EquationCard math={String.raw`x=x_v=-\frac{b}{2a}`} /></div>
          </article>
          <article className="rounded-[1.5rem] border border-cyan-300/20 bg-cyan-300/[.055] p-5">
            <h2 className="font-display text-lg font-black text-cyan-100">{t.vertexTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-200">{t.vertexDescription}</p>
            <div className="mt-3"><EquationCard math={String.raw`V=\left(-\frac{b}{2a},\,f\left(-\frac{b}{2a}\right)\right)`} tone="amber" /></div>
          </article>
          <article className="rounded-[1.5rem] border border-amber-300/20 bg-amber-300/[.055] p-5">
            <h2 className="font-display text-lg font-black text-amber-100">{t.optimumTitle}</h2>
            <div className="my-3"><EquationCard math={String.raw`y_v=f(x_v)`} tone="green" /></div>
            <p className="text-sm leading-6 text-slate-200">{t.opensUp}</p>
            <p className="mt-3 text-sm leading-6 text-slate-200">{t.opensDown}</p>
          </article>
        </section>

        <section className="rounded-[2rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5 sm:p-7">
          <div className="grid items-center gap-6 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[.18em] text-fuchsia-200">{t.interactiveTitle}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{t.interactiveIntro}</p>
              <div className="mt-5 space-y-4">
                <label className="block text-sm font-semibold text-slate-100">
                  {t.coefficientA}: <strong className="text-fuchsia-200">{a}</strong>
                  <select value={a} onChange={(event) => updateCoefficient("a", Number(event.target.value))} aria-label={t.coefficientA} className="mt-2 w-full rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-slate-100 accent-fuchsia-300">
                    {[-3, -2, -1, 1, 2, 3].map((value) => <option key={value} value={value}>{value}</option>)}
                  </select>
                </label>
                {([
                  ["b", t.coefficientB, b],
                  ["c", t.coefficientC, c],
                ] as const).map(([key, label, value]) => (
                  <label key={key} className="block text-sm font-semibold text-slate-100">
                    {label}: <strong className="text-fuchsia-200">{value}</strong>
                    <input type="range" min="-6" max="6" step="1" value={value} onChange={(event) => updateCoefficient(key, Number(event.target.value))} aria-label={label} className="mt-2 w-full accent-fuchsia-300" />
                  </label>
                ))}
                <label className="block text-sm font-semibold text-slate-100">
                  {t.distanceLabel}: <strong className="text-fuchsia-200">{distance}</strong>
                  <input type="range" min="0.5" max="3" step="0.5" value={distance} onChange={(event) => setDistance(Number(event.target.value))} aria-label={t.distanceLabel} className="mt-2 w-full accent-fuchsia-300" />
                </label>
              </div>
              <button type="button" onClick={() => { playPopSound(); setPlaying((current) => !current); }} aria-pressed={playing} className="mt-5 rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-bold text-amber-100">
                {playing ? <Pause className="mr-2 inline h-4 w-4" /> : <Play className="mr-2 inline h-4 w-4" />}{playing ? t.pause : t.animate}
              </button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <SymmetryGraph a={a} b={b} c={c} distance={distance} t={t} playing={playing} />
              <p className="mt-2 text-xs font-black uppercase tracking-wider text-cyan-100">{t.functionLabel}</p>
              <EquationCard math={formatFunction(a, b, c)} tone="amber" />
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.symmetryLabel}</p><EquationCard math={String.raw`x=${formatValue(vertexX, language)}`} /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.vertexLabel}</p><EquationCard math={String.raw`V=\left(${formatValue(vertexX, language)},${formatValue(vertexY, language)}\right)`} tone="green" /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.optimumLabel}</p><EquationCard math={String.raw`\textstyle ${a > 0 ? "f_{\min}" : "f_{\max}"}=${formatValue(vertexY, language)}`} tone="amber" /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.mirrorLabel}</p><EquationCard math={String.raw`f(x_v-${formatValue(distance, language)})=f(x_v+${formatValue(distance, language)})=${formatValue(mirrorY, language)}`} /></div>
              </div>
              <p className={`mt-3 rounded-xl px-3 py-2 text-center text-sm font-bold ${a > 0 ? "bg-emerald-400/10 text-emerald-100" : "bg-violet-400/10 text-violet-100"}`}>{a > 0 ? t.opensUp : t.opensDown}</p>
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="font-display text-2xl font-black text-white sm:text-3xl">{t.examplesTitle}</h2>
          <div className="grid gap-4 lg:grid-cols-3">
            {t.prompts.map((prompt, index) => (
              <article key={prompt} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
                <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-300/15 font-black text-orange-200">{index + 1}</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black text-white">{t.difficulty[index]}</span>
                </div>
                <div className="space-y-3 p-4">
                  <p className="text-xs font-black uppercase tracking-wider text-amber-200">{t.question}</p>
                  <p className="text-sm leading-6 text-slate-200">{prompt}</p>
                  <EquationCard math={problemMath[index]} tone="amber" />
                  <p className="text-xs font-black uppercase tracking-wider text-cyan-200">{t.solution}</p>
                  {t.stepTexts[index].map((step, stepIndex) => (
                    <div key={step} className="rounded-xl border border-white/10 bg-white/[.035] p-3">
                      <p className="text-sm leading-6 text-slate-300">{step}</p>
                      <div className="mt-2"><EquationCard math={workedMath[index][stepIndex]} /></div>
                    </div>
                  ))}
                  <p className="flex items-start gap-2 rounded-xl bg-emerald-300/[.08] p-3 text-sm leading-6 text-emerald-100"><Check className="mt-1 h-4 w-4 shrink-0" />{t.conclusions[index]}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-amber-300/20 bg-[linear-gradient(120deg,rgba(245,158,11,.09),rgba(244,114,182,.07),rgba(34,211,238,.08))] p-5 sm:p-7">
          <h2 className="flex items-center gap-2 font-display text-xl font-black text-amber-100"><Lightbulb className="h-5 w-5" />{t.tipsTitle}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {t.tips.map((tip, index) => <blockquote key={tip} className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="mr-2 text-cyan-200">{index + 1}.</strong>{tip}</blockquote>)}
          </div>
          <p className="mt-5 text-sm font-bold text-fuchsia-100">{t.closing}</p>
        </section>
      </main>
    </div>
  );
};

export default SmaSumbuSimetriTitikPuncakFungsiKuadratPage;
