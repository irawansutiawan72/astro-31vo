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
  title: "Bentuk Umum dan Karakteristik Grafik Fungsi Kuadrat",
  subtitle: "SMA · Fungsi Kuadrat · Bentuk Umum dan Karakteristik Grafik",
  greeting: "Hai, Sobat Numatik!",
  intro: "Grafik fungsi kuadrat muncul sebagai parabola—bentuk yang bisa membantu kita membaca lintasan, tinggi maksimum, atau nilai minimum. Yuk kenali bentuk umumnya dan cari tahu bagaimana koefisien mengubah arah buka, titik potong, sumbu simetri, serta titik puncaknya!",
  summaryTitle: "Ringkasan Intisari",
  summary: "Fungsi kuadrat memiliki suku berpangkat tertinggi dua dan grafik berbentuk parabola. Koefisien menentukan arah buka dan bentuknya, sedangkan akar serta titik puncak membantu kita membaca grafik.",
  generalTitle: "Bentuk umum",
  characteristicTitle: "Karakteristik utama",
  characteristics: [
    "Koefisien suku kuadrat tidak boleh nol.",
    "Nilai koefisien suku kuadrat menentukan arah buka parabola.",
    "Grafik memotong sumbu tegak pada titik yang ordinatnya sama dengan konstanta.",
    "Akar real menunjukkan titik potong grafik dengan sumbu mendatar.",
    "Sumbu simetri melalui titik puncak dan membagi parabola menjadi dua bagian cermin.",
    "Titik puncak memberi nilai minimum atau maksimum; daerah hasil ditentukan oleh nilai tersebut.",
  ],
  directionTitle: "Arah buka parabola",
  opensUp: "Jika koefisien kuadrat positif, parabola membuka ke atas dan titik puncaknya minimum.",
  opensDown: "Jika koefisien kuadrat negatif, parabola membuka ke bawah dan titik puncaknya maksimum.",
  axisTitle: "Sumbu simetri dan titik puncak",
  interceptTitle: "Hubungan diskriminan dan titik potong",
  interceptCases: [
    "Dua titik potong pada sumbu mendatar.",
    "Satu titik singgung pada sumbu mendatar.",
    "Tidak ada titik potong real pada sumbu mendatar.",
  ],
  domainRangeTitle: "Domain dan daerah hasil",
  domain: "Domain fungsi kuadrat adalah semua bilangan real.",
  interactiveTitle: "Studio Parabola",
  interactiveIntro: "Ubah koefisien dan amati perubahan parabola. Titik berwarna menunjukkan akar real, sedangkan bintang menandai titik puncak.",
  coefficientA: "Koefisien kuadrat",
  coefficientB: "Koefisien linear",
  coefficientC: "Konstanta",
  functionLabel: "Fungsi saat ini",
  discriminantLabel: "Diskriminan",
  vertexLabel: "Titik puncak",
  axisLabel: "Sumbu simetri",
  rangeLabel: "Daerah hasil",
  opensUpStatus: "Parabola membuka ke atas.",
  opensDownStatus: "Parabola membuka ke bawah.",
  twoInterceptStatus: "Grafik memotong sumbu mendatar di dua titik.",
  oneInterceptStatus: "Grafik menyinggung sumbu mendatar di satu titik.",
  noInterceptStatus: "Grafik tidak memotong sumbu mendatar.",
  graphAria: "Grafik fungsi kuadrat menampilkan akar real, sumbu simetri, dan titik puncak.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Bertahap",
  question: "Soal",
  solution: "Pembahasan",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  prompts: [
    "Identifikasi karakteristik grafik fungsi berikut, termasuk titik puncak dan nilai optimumnya.",
    "Tentukan arah buka, titik potong, sumbu simetri, titik puncak, dan daerah hasil fungsi berikut.",
    "Selidiki karakteristik grafik fungsi berikut, termasuk apakah grafik memotong sumbu mendatar.",
  ],
  stepTexts: [
    ["Baca koefisien dari bentuk umum.", "Tanda koefisien kuadrat menentukan arah buka.", "Substitusi nilai nol untuk memperoleh titik potong sumbu tegak.", "Faktorkan untuk menemukan akar dan titik potong sumbu mendatar.", "Hitung sumbu simetri, lalu cari nilai fungsi di sana.", "Titik puncak memberi nilai minimum dan batas daerah hasil."],
    ["Identifikasi koefisien dan arah buka.", "Tentukan titik potong sumbu tegak.", "Cari akar untuk memperoleh titik potong sumbu mendatar.", "Hitung sumbu simetri.", "Substitusikan absis puncak untuk memperoleh ordinatnya.", "Gunakan arah buka dan titik puncak untuk menentukan daerah hasil."],
    ["Catat koefisien dan tentukan arah buka.", "Tentukan titik potong sumbu tegak.", "Periksa diskriminan untuk mengetahui banyaknya akar real.", "Hitung sumbu simetri.", "Cari ordinat titik puncak.", "Simpulkan nilai optimum dan daerah hasil."],
  ],
  conclusions: [
    "Parabola membuka ke atas, memiliki dua titik potong mendatar, dan nilai minimumnya −1.",
    "Parabola membuka ke bawah dengan nilai maksimum 2.",
    "Parabola tidak memotong sumbu mendatar dan memiliki nilai minimum 3.",
  ],
  tipsTitle: "Tips & trik",
  tips: [
    "Pastikan koefisien suku kuadrat tidak nol agar fungsinya benar-benar kuadrat.",
    "Gunakan tanda koefisien kuadrat untuk menentukan arah buka.",
    "Titik potong sumbu tegak diperoleh dengan memasukkan nilai x sama dengan nol.",
    "Gunakan diskriminan untuk memastikan banyaknya akar real sebelum mencari titik potong mendatar.",
    "Nilai fungsi di sumbu simetri adalah ordinat titik puncak dan nilai optimum.",
    "Daerah hasil dimulai dari nilai minimum untuk parabola terbuka ke atas, atau berakhir di nilai maksimum untuk parabola terbuka ke bawah.",
  ],
  closing: "Hebat! Sekarang bentuk aljabar dan parabola tidak lagi terasa terpisah. Coba geser koefisien, lalu amati bagaimana setiap bagian grafik berubah!",
};

type T = typeof id;

const en: T = {
  title: "The General Form and Graph Characteristics of a Quadratic Function",
  subtitle: "High School · Quadratic Functions · General Form and Graph",
  greeting: "Hi, Numatik friends!",
  intro: "A quadratic function graphs as a parabola—a shape that can describe a path, a maximum height, or a minimum value. Let’s explore its general form and see how the coefficients affect its opening, intercepts, symmetry axis, and vertex!",
  summaryTitle: "Key Idea",
  summary: "A quadratic function has a highest power of two and a parabolic graph. Its coefficients determine the opening and shape, while its roots and vertex help us read the graph.",
  generalTitle: "General form",
  characteristicTitle: "Key characteristics",
  characteristics: [
    "The coefficient of the quadratic term cannot be zero.",
    "The quadratic coefficient determines which way the parabola opens.",
    "The graph crosses the vertical axis at a point whose vertical coordinate equals the constant term.",
    "Real roots give the graph’s intersections with the horizontal axis.",
    "The symmetry axis passes through the vertex and divides the parabola into mirror halves.",
    "The vertex gives the minimum or maximum value; it also determines the range.",
  ],
  directionTitle: "How the parabola opens",
  opensUp: "A positive quadratic coefficient makes the parabola open upward, with a minimum at its vertex.",
  opensDown: "A negative quadratic coefficient makes the parabola open downward, with a maximum at its vertex.",
  axisTitle: "Symmetry axis and vertex",
  interceptTitle: "Discriminant and intercepts",
  interceptCases: [
    "Two intersections with the horizontal axis.",
    "One point of tangency with the horizontal axis.",
    "No real intersection with the horizontal axis.",
  ],
  domainRangeTitle: "Domain and range",
  domain: "The domain of a quadratic function is all real numbers.",
  interactiveTitle: "Parabola Studio",
  interactiveIntro: "Change the coefficients and watch the parabola respond. Coloured points mark real roots, and the star marks the vertex.",
  coefficientA: "Quadratic coefficient",
  coefficientB: "Linear coefficient",
  coefficientC: "Constant",
  functionLabel: "Current function",
  discriminantLabel: "Discriminant",
  vertexLabel: "Vertex",
  axisLabel: "Symmetry axis",
  rangeLabel: "Range",
  opensUpStatus: "The parabola opens upward.",
  opensDownStatus: "The parabola opens downward.",
  twoInterceptStatus: "The graph crosses the horizontal axis twice.",
  oneInterceptStatus: "The graph touches the horizontal axis once.",
  noInterceptStatus: "The graph does not cross the horizontal axis.",
  graphAria: "A quadratic-function graph showing real roots, its symmetry axis, and its vertex.",
  animate: "Play animation",
  pause: "Pause animation",
  examplesTitle: "Worked Examples",
  question: "Question",
  solution: "Working",
  result: "Conclusion",
  difficulty: ["Easy", "Medium", "Hard"],
  prompts: [
    "Identify the graph characteristics of the function, including its vertex and optimum.",
    "Find the opening, intercepts, symmetry axis, vertex, and range of the function.",
    "Investigate the graph characteristics, including whether it crosses the horizontal axis.",
  ],
  stepTexts: [
    ["Read the coefficients from the general form.", "The sign of the quadratic coefficient determines the opening.", "Substitute zero to find the vertical-axis intercept.", "Factor to find the roots and horizontal-axis intercepts.", "Find the symmetry axis, then evaluate the function there.", "The vertex gives the minimum and the boundary of the range."],
    ["Identify the coefficients and the opening direction.", "Find the vertical-axis intercept.", "Find the roots to locate the horizontal-axis intercepts.", "Calculate the symmetry axis.", "Substitute the vertex’s horizontal coordinate to find its vertical coordinate.", "Use the opening and vertex to determine the range."],
    ["Record the coefficients and determine the opening.", "Find the vertical-axis intercept.", "Check the discriminant to learn how many real roots there are.", "Calculate the symmetry axis.", "Find the vertex’s vertical coordinate.", "State the optimum and the range."],
  ],
  conclusions: [
    "The parabola opens upward, has two horizontal-axis intercepts, and a minimum of −1.",
    "The parabola opens downward and has a maximum of 2.",
    "The parabola has no horizontal-axis intercept and a minimum of 3.",
  ],
  tipsTitle: "Tips & tricks",
  tips: [
    "The quadratic coefficient must be nonzero for the function to be quadratic.",
    "Use the sign of the quadratic coefficient to determine the opening.",
    "Find the vertical-axis intercept by setting the input to zero.",
    "Use the discriminant to check the number of real roots before finding horizontal intercepts.",
    "The function value on the symmetry axis is the vertex’s vertical coordinate and the optimum.",
    "The range starts at the minimum for an upward-opening parabola, or ends at the maximum for a downward-opening one.",
  ],
  closing: "Great work! The algebraic form and the parabola now fit together. Try moving the coefficients and watch each graph feature change!",
};

const msMY: T = {
  title: "Bentuk Umum dan Ciri Graf Fungsi Kuadratik",
  subtitle: "Sekolah Menengah · Fungsi Kuadratik · Bentuk Umum dan Graf",
  greeting: "Hai, Sobat Numatik!",
  intro: "Graf fungsi kuadratik berbentuk parabola—bentuk yang boleh menggambarkan lintasan, ketinggian maksimum atau nilai minimum. Mari kenali bentuk umumnya dan lihat bagaimana pekali mengubah arah buka, pintasan, paksi simetri serta puncaknya!",
  summaryTitle: "Inti Pati",
  summary: "Fungsi kuadratik mempunyai kuasa tertinggi dua dan graf berbentuk parabola. Pekalinya menentukan arah buka dan bentuk, manakala punca dan titik puncak membantu kita membaca graf.",
  generalTitle: "Bentuk umum",
  characteristicTitle: "Ciri-ciri utama",
  characteristics: [
    "Pekali sebutan kuadratik tidak boleh sifar.",
    "Pekali kuadratik menentukan arah parabola membuka.",
    "Graf memotong paksi tegak pada titik yang ordinatnya sama dengan pemalar.",
    "Punca nyata menunjukkan titik persilangan graf dengan paksi mengufuk.",
    "Paksi simetri melalui titik puncak dan membahagikan parabola kepada dua bahagian cermin.",
    "Titik puncak memberikan nilai minimum atau maksimum serta menentukan julat.",
  ],
  directionTitle: "Arah buka parabola",
  opensUp: "Pekali kuadratik positif menyebabkan parabola membuka ke atas dan titik puncaknya ialah minimum.",
  opensDown: "Pekali kuadratik negatif menyebabkan parabola membuka ke bawah dan titik puncaknya ialah maksimum.",
  axisTitle: "Paksi simetri dan titik puncak",
  interceptTitle: "Pembeza dan pintasan",
  interceptCases: [
    "Dua titik persilangan dengan paksi mengufuk.",
    "Satu titik sentuhan dengan paksi mengufuk.",
    "Tiada persilangan nyata dengan paksi mengufuk.",
  ],
  domainRangeTitle: "Domain dan julat",
  domain: "Domain fungsi kuadratik ialah semua nombor nyata.",
  interactiveTitle: "Studio Parabola",
  interactiveIntro: "Ubah pekali dan perhatikan perubahan parabola. Titik berwarna menandakan punca nyata, manakala bintang menunjukkan titik puncak.",
  coefficientA: "Pekali kuadratik",
  coefficientB: "Pekali linear",
  coefficientC: "Pemalar",
  functionLabel: "Fungsi semasa",
  discriminantLabel: "Pembeza",
  vertexLabel: "Titik puncak",
  axisLabel: "Paksi simetri",
  rangeLabel: "Julat",
  opensUpStatus: "Parabola membuka ke atas.",
  opensDownStatus: "Parabola membuka ke bawah.",
  twoInterceptStatus: "Graf memotong paksi mengufuk pada dua titik.",
  oneInterceptStatus: "Graf menyentuh paksi mengufuk pada satu titik.",
  noInterceptStatus: "Graf tidak memotong paksi mengufuk.",
  graphAria: "Graf fungsi kuadratik yang menunjukkan punca nyata, paksi simetri dan titik puncak.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Berperingkat",
  question: "Soalan",
  solution: "Langkah penyelesaian",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  prompts: [
    "Kenal pasti ciri graf fungsi ini, termasuk titik puncak dan nilai optimumnya.",
    "Tentukan arah buka, pintasan, paksi simetri, titik puncak dan julat fungsi ini.",
    "Teliti ciri graf fungsi ini, termasuk sama ada graf memotong paksi mengufuk.",
  ],
  stepTexts: [
    ["Baca pekali daripada bentuk umum.", "Tanda pekali kuadratik menentukan arah buka.", "Gantikan nilai input sifar untuk mencari pintasan paksi tegak.", "Faktorkan untuk mencari punca dan pintasan paksi mengufuk.", "Cari paksi simetri, kemudian hitung nilai fungsi di situ.", "Titik puncak memberikan nilai minimum dan sempadan julat."],
    ["Kenal pasti pekali dan arah buka.", "Tentukan pintasan paksi tegak.", "Cari punca untuk memperoleh pintasan paksi mengufuk.", "Hitung paksi simetri.", "Gantikan koordinat mengufuk titik puncak untuk mencari koordinat tegaknya.", "Gunakan arah buka dan titik puncak untuk menentukan julat."],
    ["Catat pekali dan tentukan arah buka.", "Tentukan pintasan paksi tegak.", "Semak pembeza untuk mengetahui bilangan punca nyata.", "Hitung paksi simetri.", "Cari koordinat tegak titik puncak.", "Nyatakan nilai optimum dan julat."],
  ],
  conclusions: [
    "Parabola membuka ke atas, mempunyai dua pintasan mengufuk dan nilai minimum −1.",
    "Parabola membuka ke bawah dengan nilai maksimum 2.",
    "Parabola tidak memotong paksi mengufuk dan mempunyai nilai minimum 3.",
  ],
  tipsTitle: "Petua & helah",
  tips: [
    "Pekali kuadratik mesti bukan sifar supaya fungsinya benar-benar kuadratik.",
    "Gunakan tanda pekali kuadratik untuk menentukan arah buka.",
    "Cari pintasan paksi tegak dengan menetapkan input kepada sifar.",
    "Gunakan pembeza untuk menyemak bilangan punca nyata sebelum mencari pintasan mengufuk.",
    "Nilai fungsi pada paksi simetri ialah koordinat tegak titik puncak dan nilai optimum.",
    "Julat bermula pada nilai minimum bagi parabola yang membuka ke atas, atau berakhir pada nilai maksimum bagi parabola yang membuka ke bawah.",
  ],
  closing: "Bagus! Bentuk algebra dan parabola kini saling berkait. Cuba ubah pekali dan perhatikan perubahan pada graf!",
};

const ja: T = {
  title: "二次関数の一般形とグラフの特徴",
  subtitle: "高校 · 二次関数 · 一般形とグラフ",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "二次関数のグラフは放物線です。物体の軌道や最高点、最小値を表すときにも役立ちます。一般形を確認し、係数が開く向き、交点、対称軸、頂点にどう影響するか見ていきましょう！",
  summaryTitle: "要点",
  summary: "二次関数は最高次数が2で、グラフは放物線になります。係数が開く向きや形を決め、解と頂点からグラフの特徴を読み取れます。",
  generalTitle: "一般形",
  characteristicTitle: "主な特徴",
  characteristics: [
    "二次の項の係数は0ではありません。",
    "二次の係数によって放物線の開く向きが決まります。",
    "グラフは縦軸と、縦座標が定数項に等しい点で交わります。",
    "実数解はグラフと横軸の交点を表します。",
    "対称軸は頂点を通り、放物線を左右対称な2つに分けます。",
    "頂点は最小値または最大値を示し、値域も決めます。",
  ],
  directionTitle: "放物線の開く向き",
  opensUp: "二次の係数が正なら上に開き、頂点で最小値をとります。",
  opensDown: "二次の係数が負なら下に開き、頂点で最大値をとります。",
  axisTitle: "対称軸と頂点",
  interceptTitle: "判別式と交点",
  interceptCases: [
    "横軸と異なる2点で交わります。",
    "横軸に1点で接します。",
    "横軸との実数の交点はありません。",
  ],
  domainRangeTitle: "定義域と値域",
  domain: "二次関数の定義域はすべての実数です。",
  interactiveTitle: "放物線スタジオ",
  interactiveIntro: "係数を変えて放物線の変化を観察しましょう。色付きの点は実数解、星印は頂点を表します。",
  coefficientA: "二次の係数",
  coefficientB: "一次の係数",
  coefficientC: "定数項",
  functionLabel: "現在の関数",
  discriminantLabel: "判別式",
  vertexLabel: "頂点",
  axisLabel: "対称軸",
  rangeLabel: "値域",
  opensUpStatus: "放物線は上に開きます。",
  opensDownStatus: "放物線は下に開きます。",
  twoInterceptStatus: "グラフは横軸と2点で交わります。",
  oneInterceptStatus: "グラフは横軸に1点で接します。",
  noInterceptStatus: "グラフは横軸と交わりません。",
  graphAria: "実数解、対称軸、頂点を示す二次関数のグラフです。",
  animate: "アニメーション再生",
  pause: "アニメーション一時停止",
  examplesTitle: "段階別の例題",
  question: "問題",
  solution: "解き方",
  result: "結論",
  difficulty: ["基本", "標準", "発展"],
  prompts: [
    "頂点と最適値を含め、この関数のグラフの特徴を調べましょう。",
    "この関数の開く向き、交点、対称軸、頂点、値域を求めましょう。",
    "横軸と交わるかどうかを含め、この関数のグラフを調べましょう。",
  ],
  stepTexts: [
    ["一般形から係数を読み取ります。", "二次の係数の符号から開く向きを判断します。", "入力を0にして縦軸との交点を求めます。", "因数分解して解と横軸との交点を求めます。", "対称軸を求め、その位置で関数の値を計算します。", "頂点から最小値と値域の境界が分かります。"],
    ["係数と開く向きを確認します。", "縦軸との交点を求めます。", "解を求めて横軸との交点を見つけます。", "対称軸を計算します。", "頂点の横座標を代入して縦座標を求めます。", "開く向きと頂点から値域を決めます。"],
    ["係数を書き出し、開く向きを判断します。", "縦軸との交点を求めます。", "判別式で実数解の個数を確認します。", "対称軸を計算します。", "頂点の縦座標を求めます。", "最適値と値域をまとめます。"],
  ],
  conclusions: [
    "上に開き、横軸と2点で交わり、最小値は−1です。",
    "下に開き、最大値は2です。",
    "横軸と交わらず、最小値は3です。",
  ],
  tipsTitle: "ヒント",
  tips: [
    "二次関数であるためには、二次の係数が0でないことを確認します。",
    "二次の係数の符号で放物線の開く向きを判断します。",
    "入力を0にすると縦軸との交点が求められます。",
    "横軸との交点を求める前に、判別式で実数解の個数を確認しましょう。",
    "対称軸上の関数値が頂点の縦座標であり、最適値です。",
    "上に開く場合、値域は最小値以上。下に開く場合は最大値以下です。",
  ],
  closing: "よくできました！式と放物線のつながりが見えてきましたね。係数を動かし、グラフの特徴がどう変わるか試しましょう！",
};

const zhCN: T = {
  title: "二次函数的一般形式与图像特征",
  subtitle: "高中 · 二次函数 · 一般形式与图像",
  greeting: "嗨，Numatik伙伴们！",
  intro: "二次函数的图像是抛物线，可以用来描述运动轨迹、最高点或最小值。让我们认识它的一般形式，看看系数如何影响开口方向、交点、对称轴和顶点！",
  summaryTitle: "核心要点",
  summary: "二次函数的最高次数为二，图像是抛物线。系数决定开口方向和形状，根与顶点则帮助我们读取图像特征。",
  generalTitle: "一般形式",
  characteristicTitle: "主要特征",
  characteristics: [
    "二次项系数不能为零。",
    "二次项系数决定抛物线的开口方向。",
    "图像与竖轴交于纵坐标等于常数项的点。",
    "实根表示图像与水平轴的交点。",
    "对称轴经过顶点，把抛物线分成镜像的两部分。",
    "顶点给出最小值或最大值，也决定值域。",
  ],
  directionTitle: "抛物线的开口方向",
  opensUp: "二次项系数为正时，抛物线开口向上，顶点处取得最小值。",
  opensDown: "二次项系数为负时，抛物线开口向下，顶点处取得最大值。",
  axisTitle: "对称轴与顶点",
  interceptTitle: "判别式与交点",
  interceptCases: [
    "与水平轴有两个交点。",
    "与水平轴有一个切点。",
    "与水平轴没有实数交点。",
  ],
  domainRangeTitle: "定义域和值域",
  domain: "二次函数的定义域是全体实数。",
  interactiveTitle: "抛物线实验室",
  interactiveIntro: "调整系数，观察抛物线如何变化。彩色点表示实根，星号标出顶点。",
  coefficientA: "二次项系数",
  coefficientB: "一次项系数",
  coefficientC: "常数项",
  functionLabel: "当前函数",
  discriminantLabel: "判别式",
  vertexLabel: "顶点",
  axisLabel: "对称轴",
  rangeLabel: "值域",
  opensUpStatus: "抛物线开口向上。",
  opensDownStatus: "抛物线开口向下。",
  twoInterceptStatus: "图像与水平轴有两个交点。",
  oneInterceptStatus: "图像与水平轴有一个切点。",
  noInterceptStatus: "图像与水平轴没有交点。",
  graphAria: "二次函数图像显示实根、对称轴和顶点。",
  animate: "播放动画",
  pause: "暂停动画",
  examplesTitle: "分级例题",
  question: "题目",
  solution: "解题过程",
  result: "结论",
  difficulty: ["简单", "中等", "困难"],
  prompts: [
    "找出函数图像的特征，包括顶点和最值。",
    "求函数的开口方向、交点、对称轴、顶点和值域。",
    "分析函数图像特征，并判断它是否与水平轴相交。",
  ],
  stepTexts: [
    ["从一般形式中读出各项系数。", "根据二次项系数的符号判断开口方向。", "令输入为零，求与竖轴的交点。", "因式分解，求根及水平轴交点。", "求对称轴，再计算该处的函数值。", "顶点给出最小值和值域边界。"],
    ["确定系数和开口方向。", "求与竖轴的交点。", "求根，确定与水平轴的交点。", "计算对称轴。", "代入顶点的横坐标，求出纵坐标。", "根据开口方向和顶点确定值域。"],
    ["记录系数并判断开口方向。", "求与竖轴的交点。", "检查判别式，确定实根个数。", "计算对称轴。", "求顶点的纵坐标。", "总结最值和值域。"],
  ],
  conclusions: [
    "抛物线开口向上，与水平轴有两个交点，最小值为−1。",
    "抛物线开口向下，最大值为2。",
    "抛物线不与水平轴相交，最小值为3。",
  ],
  tipsTitle: "技巧提示",
  tips: [
    "二次项系数不为零，函数才是二次函数。",
    "根据二次项系数的正负判断开口方向。",
    "令输入为零即可求出与竖轴的交点。",
    "求水平轴交点前，先用判别式判断实根个数。",
    "对称轴处的函数值就是顶点纵坐标和最值。",
    "开口向上时，值域从最小值开始；开口向下时，值域到最大值为止。",
  ],
  closing: "做得好！代数式和抛物线已经联系起来了。试着调整系数，观察图像特征如何变化！",
};

const ru: T = {
  title: "Общий вид и свойства графика квадратичной функции",
  subtitle: "Старшая школа · Квадратичная функция · Общий вид и график",
  greeting: "Привет, друзья Numatik!",
  intro: "График квадратичной функции — парабола. С её помощью можно описывать траекторию, максимальную высоту или минимальное значение. Разберём общий вид и посмотрим, как коэффициенты влияют на направление ветвей, точки пересечения, ось симметрии и вершину!",
  summaryTitle: "Главная идея",
  summary: "Старшая степень квадратичной функции равна двум, а её график является параболой. Коэффициенты задают направление ветвей и форму, а корни и вершина помогают исследовать график.",
  generalTitle: "Общий вид",
  characteristicTitle: "Основные свойства",
  characteristics: [
    "Коэффициент при квадратичном члене не может быть равен нулю.",
    "Знак квадратичного коэффициента определяет направление ветвей параболы.",
    "График пересекает вертикальную ось в точке, ордината которой равна свободному члену.",
    "Действительные корни задают точки пересечения графика с горизонтальной осью.",
    "Ось симметрии проходит через вершину и делит параболу на зеркальные части.",
    "Вершина задаёт минимум или максимум, а также определяет область значений.",
  ],
  directionTitle: "Направление ветвей параболы",
  opensUp: "При положительном квадратичном коэффициенте ветви направлены вверх, а в вершине достигается минимум.",
  opensDown: "При отрицательном квадратичном коэффициенте ветви направлены вниз, а в вершине достигается максимум.",
  axisTitle: "Ось симметрии и вершина",
  interceptTitle: "Дискриминант и пересечения",
  interceptCases: [
    "Два пересечения с горизонтальной осью.",
    "Одно касание горизонтальной оси.",
    "Действительных пересечений с горизонтальной осью нет.",
  ],
  domainRangeTitle: "Область определения и область значений",
  domain: "Область определения квадратичной функции — все действительные числа.",
  interactiveTitle: "Студия параболы",
  interactiveIntro: "Меняйте коэффициенты и наблюдайте за параболой. Цветные точки отмечают действительные корни, а звезда — вершину.",
  coefficientA: "Квадратичный коэффициент",
  coefficientB: "Линейный коэффициент",
  coefficientC: "Свободный член",
  functionLabel: "Текущая функция",
  discriminantLabel: "Дискриминант",
  vertexLabel: "Вершина",
  axisLabel: "Ось симметрии",
  rangeLabel: "Область значений",
  opensUpStatus: "Ветви параболы направлены вверх.",
  opensDownStatus: "Ветви параболы направлены вниз.",
  twoInterceptStatus: "График пересекает горизонтальную ось в двух точках.",
  oneInterceptStatus: "График касается горизонтальной оси в одной точке.",
  noInterceptStatus: "График не пересекает горизонтальную ось.",
  graphAria: "График квадратичной функции показывает действительные корни, ось симметрии и вершину.",
  animate: "Запустить анимацию",
  pause: "Приостановить анимацию",
  examplesTitle: "Примеры по шагам",
  question: "Задача",
  solution: "Решение",
  result: "Вывод",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  prompts: [
    "Найдите характеристики графика, включая вершину и экстремальное значение.",
    "Определите направление ветвей, пересечения, ось симметрии, вершину и область значений.",
    "Исследуйте график и выясните, пересекает ли он горизонтальную ось.",
  ],
  stepTexts: [
    ["Определите коэффициенты по общему виду.", "Знак квадратичного коэффициента задаёт направление ветвей.", "Подставьте ноль, чтобы найти пересечение с вертикальной осью.", "Разложите на множители, чтобы найти корни и пересечения с горизонтальной осью.", "Найдите ось симметрии и вычислите значение функции на ней.", "Вершина задаёт минимум и границу области значений."],
    ["Определите коэффициенты и направление ветвей.", "Найдите пересечение с вертикальной осью.", "Найдите корни, задающие пересечения с горизонтальной осью.", "Вычислите ось симметрии.", "Подставьте абсциссу вершины, чтобы найти её ординату.", "Определите область значений по направлению ветвей и вершине."],
    ["Запишите коэффициенты и определите направление ветвей.", "Найдите пересечение с вертикальной осью.", "Проверьте дискриминант, чтобы определить число действительных корней.", "Вычислите ось симметрии.", "Найдите ординату вершины.", "Укажите экстремум и область значений."],
  ],
  conclusions: [
    "Парабола направлена вверх, пересекает горизонтальную ось в двух точках и имеет минимум −1.",
    "Парабола направлена вниз и имеет максимум 2.",
    "Парабола не пересекает горизонтальную ось и имеет минимум 3.",
  ],
  tipsTitle: "Советы и приёмы",
  tips: [
    "Квадратичный коэффициент должен быть ненулевым, иначе функция не будет квадратичной.",
    "По знаку квадратичного коэффициента определите направление ветвей.",
    "Чтобы найти пересечение с вертикальной осью, подставьте нулевое значение аргумента.",
    "Перед поиском пересечений с горизонтальной осью проверьте число действительных корней по дискриминанту.",
    "Значение функции на оси симметрии — ордината вершины и экстремум.",
    "Для ветвей вверх область значений начинается с минимума; для ветвей вниз заканчивается максимумом.",
  ],
  closing: "Отлично! Теперь вы видите связь между формулой и параболой. Меняйте коэффициенты и наблюдайте, как меняются свойства графика!",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const problemMath = [
  String.raw`f(x)=x^2-4x+3`,
  String.raw`f(x)=-2x^2+8x-6`,
  String.raw`f(x)=2x^2+4x+5`,
];

const workedMath = [
  [
    String.raw`a=1,\quad b=-4,\quad c=3`,
    String.raw`a>0`,
    String.raw`f(0)=3\Rightarrow(0,3)`,
    String.raw`x^2-4x+3=(x-1)(x-3)\Rightarrow x=1,\ 3`,
    String.raw`x_v=-\frac{b}{2a}=2,\quad f(2)=-1`,
    String.raw`V=(2,-1),\quad f_{\min}=-1,\quad y\ge-1`,
  ],
  [
    String.raw`a=-2,\quad b=8,\quad c=-6`,
    String.raw`a<0`,
    String.raw`f(0)=-6\Rightarrow(0,-6)`,
    String.raw`-2x^2+8x-6=-2(x-1)(x-3)\Rightarrow x=1,\ 3`,
    String.raw`x_v=-\frac{b}{2a}=2,\quad f(2)=2`,
    String.raw`V=(2,2),\quad f_{\max}=2,\quad y\le2`,
  ],
  [
    String.raw`a=2,\quad b=4,\quad c=5`,
    String.raw`a>0`,
    String.raw`f(0)=5\Rightarrow(0,5)`,
    String.raw`\Delta=b^2-4ac=4^2-4(2)(5)=-24<0`,
    String.raw`x_v=-\frac{b}{2a}=-1,\quad f(-1)=3`,
    String.raw`V=(-1,3),\quad f_{\min}=3,\quad y\ge3`,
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

const QuadraticFunctionGraph = ({ a, b, c, t, playing }: { a: number; b: number; c: number; t: T; playing: boolean }) => {
  const discriminant = b * b - 4 * a * c;
  const roots = discriminant < 0
    ? []
    : discriminant === 0
      ? [-b / (2 * a)]
      : [(-b - Math.sqrt(discriminant)) / (2 * a), (-b + Math.sqrt(discriminant)) / (2 * a)];
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;
  const samples = Array.from({ length: 41 }, (_, index) => -5 + index * 0.25);
  const values = samples.map((x) => a * x * x + b * x + c);
  const scale = Math.max(4, ...values.map(Math.abs), Math.abs(vertexY)) * 1.12;
  const xPosition = (x: number) => 38 + ((x + 5) / 10) * 444;
  const yPosition = (y: number) => 92 - (y / scale) * 68;
  const path = samples.map((x, index) => `${index === 0 ? "M" : "L"}${xPosition(x).toFixed(1)} ${yPosition(values[index]).toFixed(1)}`).join(" ");

  return (
    <svg viewBox="0 0 520 180" role="img" aria-label={t.graphAria} className={`mx-auto block h-auto w-full max-w-2xl ${playing ? "quadratic-function-playing" : ""}`}>
      <defs><linearGradient id="quadratic-function-curve" x1="0" x2="1"><stop stopColor="#22d3ee" /><stop offset=".55" stopColor="#a78bfa" /><stop offset="1" stopColor="#f472b6" /></linearGradient></defs>
      <line x1="30" y1={yPosition(0)} x2="490" y2={yPosition(0)} stroke="#94a3b8" strokeWidth="2" />
      <path d={`M490 ${yPosition(0)}l-10-6v12z`} fill="#cbd5e1" />
      <line x1={xPosition(0)} y1="18" x2={xPosition(0)} y2="162" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 5" />
      <path d={path} fill="none" stroke="url(#quadratic-function-curve)" strokeWidth="4" strokeLinecap="round" />
      {roots.filter((root) => root >= -5 && root <= 5).map((root, index) => (
        <g key={`${root}-${index}`} className={`function-root function-root-${index}`}>
          <circle cx={xPosition(root)} cy={yPosition(0)} r="7" fill={index === 0 ? "#22d3ee" : "#f472b6"} stroke="#fff" strokeWidth="2" />
        </g>
      ))}
      {vertexX >= -5 && vertexX <= 5 && Math.abs(vertexY) <= scale && (
        <g className="function-vertex">
          <path d={`M${xPosition(vertexX)} ${yPosition(vertexY) - 8}l2.5 5.2 5.7.8-4.1 4 .9 5.7-5-2.7-5 2.7.9-5.7-4.1-4 5.7-.8z`} fill="#fde68a" stroke="#fff" strokeWidth="1" />
        </g>
      )}
      <text x="480" y={yPosition(0) + 20} fill="#cbd5e1" fontSize="12">x</text>
      <text x={xPosition(0) + 7} y="28" fill="#cbd5e1" fontSize="12">y</text>
    </svg>
  );
};

const SmaBentukUmumKarakteristikFungsiKuadratPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [coefficients, setCoefficients] = useState({ a: 1, b: -4, c: 3 });
  const [playing, setPlaying] = useState(false);
  const { a, b, c } = coefficients;
  const discriminant = b * b - 4 * a * c;
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;
  const rootsStatus = discriminant > 0 ? t.twoInterceptStatus : discriminant === 0 ? t.oneInterceptStatus : t.noInterceptStatus;
  const range = a > 0
    ? String.raw`f(x)\ge${formatValue(vertexY, language)}`
    : String.raw`f(x)\le${formatValue(vertexY, language)}`;
  const updateCoefficient = (key: "a" | "b" | "c", value: number) => {
    setCoefficients((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes function-point-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        @keyframes function-point-glow{0%,100%{filter:drop-shadow(0 0 2px rgba(34,211,238,.15))}50%{filter:drop-shadow(0 0 12px rgba(244,114,182,.7))}}
        .quadratic-function-playing .function-root{animation:function-point-bounce 1.1s ease-in-out infinite}
        .quadratic-function-playing .function-root-1{animation-delay:.2s}
        .quadratic-function-playing .function-vertex{animation:function-point-bounce 1.1s ease-in-out infinite,function-point-glow 1.8s ease-in-out infinite}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;scroll-behavior:auto!important}}
      `}</style>
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/fungsi-kuadrat" />
      <main className="relative z-10 mx-auto w-full max-w-6xl space-y-8 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
        <header className="relative overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(125deg,#08243a,#181735_55%,#4b1e48)] px-5 py-8 shadow-2xl sm:px-9 sm:py-11">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-cyan-100/10" />
          <div className="relative">
            <div className="mb-5 inline-flex rounded-full border border-cyan-200/25 bg-cyan-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">{t.subtitle}</div>
            <p className="mb-2 text-sm font-black text-amber-200">{t.greeting}</p>
            <h1 className="max-w-4xl font-display text-3xl font-black leading-tight text-white sm:text-5xl">{t.title}</h1>
            <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-200 sm:text-base">{t.intro}</p>
          </div>
        </header>

        <section className="grid gap-5 lg:grid-cols-[1fr_.85fr]">
          <article className="rounded-[2rem] border border-cyan-300/20 bg-cyan-300/[.055] p-5 sm:p-7">
            <h2 className="flex items-center gap-2 font-display text-2xl font-black text-cyan-100"><Sparkles className="h-5 w-5" />{t.summaryTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-200">{t.summary}</p>
            <p className="mt-5 text-xs font-black uppercase tracking-[.18em] text-amber-200">{t.generalTitle}</p>
            <div className="my-3"><EquationCard math={String.raw`f(x)=ax^2+bx+c,\qquad a\ne0`} /></div>
            <EquationCard math={String.raw`f(x)=a(x-h)^2+k`} tone="amber" />
          </article>
          <article className="rounded-[2rem] border border-violet-300/20 bg-violet-300/[.055] p-5 sm:p-7">
            <h2 className="font-display text-xl font-black text-violet-100">{t.characteristicTitle}</h2>
            <ol className="mt-3 space-y-2">
              {t.characteristics.map((item, index) => (
                <li key={item} className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/45 p-3 text-sm leading-6 text-slate-200">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-violet-300/15 font-black text-violet-100">{index + 1}</span>{item}
                </li>
              ))}
            </ol>
          </article>
        </section>

        <section className="grid gap-5 lg:grid-cols-3">
          <article className="rounded-[1.5rem] border border-emerald-300/20 bg-emerald-300/[.055] p-5">
            <h2 className="font-display text-lg font-black text-emerald-100">{t.directionTitle}</h2>
            <div className="my-3"><EquationCard math={String.raw`a>0`} tone="green" /></div>
            <p className="text-sm leading-6 text-slate-200">{t.opensUp}</p>
            <div className="my-3"><EquationCard math={String.raw`a<0`} tone="amber" /></div>
            <p className="text-sm leading-6 text-slate-200">{t.opensDown}</p>
          </article>
          <article className="rounded-[1.5rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5">
            <h2 className="font-display text-lg font-black text-fuchsia-100">{t.axisTitle}</h2>
            <div className="my-3"><EquationCard math={String.raw`x_v=-\frac{b}{2a}`} /></div>
            <EquationCard math={String.raw`V=\left(-\frac{b}{2a},\,f\left(-\frac{b}{2a}\right)\right)`} tone="amber" />
          </article>
          <article className="rounded-[1.5rem] border border-amber-300/20 bg-amber-300/[.055] p-5">
            <h2 className="font-display text-lg font-black text-amber-100">{t.interceptTitle}</h2>
            <div className="my-3"><EquationCard math={String.raw`\Delta=b^2-4ac`} tone="amber" /></div>
            <div className="space-y-2">
              {t.interceptCases.map((item, index) => (
                <div key={item} className="grid grid-cols-[auto_1fr] items-center gap-2 rounded-xl border border-white/10 bg-slate-950/45 px-3 py-2 text-sm text-slate-200">
                  <BlockMath math={[String.raw`\Delta>0`, String.raw`\Delta=0`, String.raw`\Delta<0`][index]} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="rounded-[1.5rem] border border-sky-300/20 bg-sky-300/[.05] p-5 sm:p-7">
          <h2 className="font-display text-xl font-black text-sky-100">{t.domainRangeTitle}</h2>
          <p className="mt-2 text-sm text-slate-300">{t.domain}</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <EquationCard math={String.raw`x\in\mathbb{R}`} />
            <EquationCard math={String.raw`a>0:\ y\ge k\qquad a<0:\ y\le k`} tone="green" />
          </div>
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
              </div>
              <button type="button" onClick={() => { playPopSound(); setPlaying((current) => !current); }} aria-pressed={playing} className="mt-5 rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-bold text-amber-100">
                {playing ? <Pause className="mr-2 inline h-4 w-4" /> : <Play className="mr-2 inline h-4 w-4" />}{playing ? t.pause : t.animate}
              </button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <QuadraticFunctionGraph a={a} b={b} c={c} t={t} playing={playing} />
              <p className="mt-2 text-xs font-black uppercase tracking-wider text-cyan-100">{t.functionLabel}</p>
              <EquationCard math={formatFunction(a, b, c)} tone="amber" />
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.discriminantLabel}</p><EquationCard math={String.raw`\Delta=${discriminant}`} /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.axisLabel}</p><EquationCard math={String.raw`x=${formatValue(vertexX, language)}`} /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.vertexLabel}</p><EquationCard math={String.raw`V=\left(${formatValue(vertexX, language)},${formatValue(vertexY, language)}\right)`} tone="green" /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.rangeLabel}</p><EquationCard math={range} tone="amber" /></div>
              </div>
              <p className={`mt-3 rounded-xl px-3 py-2 text-center text-sm font-bold ${a > 0 ? "bg-emerald-400/10 text-emerald-100" : "bg-violet-400/10 text-violet-100"}`}>{a > 0 ? t.opensUpStatus : t.opensDownStatus}</p>
              <p className={`mt-2 rounded-xl px-3 py-2 text-center text-sm font-bold ${discriminant > 0 ? "bg-cyan-400/10 text-cyan-100" : discriminant === 0 ? "bg-amber-400/10 text-amber-100" : "bg-rose-400/10 text-rose-100"}`}>{rootsStatus}</p>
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

export default SmaBentukUmumKarakteristikFungsiKuadratPage;
