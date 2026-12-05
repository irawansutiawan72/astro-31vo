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
  title: "Menggambar Grafik Fungsi Kuadrat",
  subtitle: "SMA · Fungsi Kuadrat · Menggambar Grafik Fungsi Kuadrat",
  greeting: "Hai, Sobat Numatik!",
  intro: "Grafik fungsi kuadrat berbentuk parabola. Dengan menemukan arah buka, titik puncak, dan beberapa titik penting, kita bisa menggambarnya dengan rapi tanpa menebak-nebak. Cara ini berguna untuk membaca lintasan, tinggi puncak, atau posisi potong sebuah grafik.",
  summaryTitle: "Ringkasan Intisari",
  summary: "Sketsa parabola menjadi lebih mudah jika kita menentukan ciri-ciri utama terlebih dahulu, lalu memilih titik-titik yang simetris. Tandai titik penting pada bidang koordinat dan hubungkan dengan kurva mulus yang sesuai arah bukanya.",
  generalTitle: "Bentuk umum",
  directionTitle: "Arah buka",
  opensUp: "Koefisien kuadrat positif membuat parabola membuka ke atas.",
  opensDown: "Koefisien kuadrat negatif membuat parabola membuka ke bawah.",
  vertexTitle: "Titik puncak dan sumbu simetri",
  interceptTitle: "Titik potong",
  interceptDescription: "Titik potong sumbu tegak diperoleh saat input nol. Titik potong sumbu mendatar diperoleh dari akar real; diskriminan membantu memeriksa keberadaannya.",
  drawingTitle: "Urutan menggambar grafik",
  drawingSteps: [
    "Identifikasi koefisien dan tentukan arah buka parabola.",
    "Cari sumbu simetri dan titik puncak sebagai acuan utama.",
    "Cari titik potong sumbu tegak dan, jika ada, titik potong sumbu mendatar.",
    "Pilih beberapa input di sekitar sumbu simetri, lalu hitung nilai fungsinya. Pasangkan input yang jaraknya sama.",
    "Plot semua titik, buat garis bantu sumbu simetri, lalu hubungkan titik-titik dengan kurva parabola yang mulus.",
  ],
  interactiveTitle: "Studio Menggambar Parabola",
  interactiveIntro: "Geser koefisien dan amati sketsanya berubah langsung. Bintang menandai puncak, garis putus-putus menunjukkan sumbu simetri, titik biru muda menandai akar, dan titik kuning menandai potongan sumbu tegak.",
  coefficientA: "Koefisien kuadrat",
  coefficientB: "Koefisien linear",
  coefficientC: "Konstanta",
  functionLabel: "Fungsi saat ini",
  axisLabel: "Sumbu simetri",
  vertexLabel: "Titik puncak",
  yInterceptLabel: "Potongan sumbu tegak",
  xInterceptLabel: "Potongan sumbu mendatar",
  discriminantLabel: "Diskriminan",
  rootsTwo: "Grafik memotong sumbu mendatar di dua titik.",
  rootsOne: "Grafik menyinggung sumbu mendatar di satu titik.",
  rootsNone: "Grafik tidak memiliki potongan real dengan sumbu mendatar.",
  graphAria: "Grafik parabola interaktif dengan sumbu simetri, titik puncak, dan titik-titik potong.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Bertahap",
  question: "Soal",
  solution: "Pembahasan",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  prompts: [
    "Buat sketsa grafik fungsi berikut dengan menentukan titik-titik pentingnya.",
    "Gambar grafik fungsi berikut, termasuk arah buka, titik puncak, dan titik potongnya.",
    "Sketsalah grafik fungsi berikut. Periksa diskriminan dan gunakan titik-titik bantu yang simetris.",
  ],
  stepTexts: [
    ["Kenali koefisien dan arah buka.", "Tentukan sumbu simetri dan titik puncak.", "Cari potongan dengan sumbu tegak.", "Cari akar untuk memperoleh potongan dengan sumbu mendatar.", "Susun tabel titik bantu di sekitar sumbu simetri.", "Plot titik-titik, lalu hubungkan menjadi parabola mulus."],
    ["Tentukan koefisien dan arah buka parabola.", "Cari titik puncak serta garis sumbu simetrinya.", "Substitusikan input nol untuk memperoleh potongan sumbu tegak.", "Faktorkan untuk mencari potongan sumbu mendatar.", "Hitung beberapa titik yang berjarak sama dari sumbu.", "Plot semua titik dan gambar parabola yang membuka ke bawah."],
    ["Baca koefisien dan tentukan arah buka.", "Cari potongan sumbu tegak.", "Gunakan diskriminan untuk memeriksa apakah akar real ada.", "Temukan sumbu simetri dan titik puncak.", "Buat tabel beberapa titik yang simetris.", "Gambar parabola melalui titik-titik; grafik tidak memotong sumbu mendatar."],
  ],
  conclusions: [
    "Parabola membuka ke atas, memiliki titik puncak minimum, dan memotong kedua sumbu.",
    "Parabola membuka ke bawah, sehingga puncaknya menjadi titik maksimum.",
    "Parabola membuka ke atas dan seluruh grafik berada di atas sumbu mendatar.",
  ],
  tipsTitle: "Tips & trik",
  tips: [
    "Tandai titik puncak dan sumbu simetri lebih dahulu agar sketsa tetap seimbang.",
    "Gunakan pasangan input yang berjarak sama dari sumbu simetri; nilai fungsinya akan sama.",
    "Periksa arah buka dari tanda koefisien kuadrat sebelum menggambar kurva.",
    "Jika diskriminan negatif, grafik tidak memotong sumbu mendatar.",
    "Plot titik potong dan titik bantu dengan teliti, lalu gambar kurva mulus—bukan garis patah.",
  ],
  closing: "Keren! Kamu sudah punya langkah sistematis untuk mengubah persamaan menjadi sketsa parabola. Coba utak-atik koefisien di studio dan amati setiap titik pentingnya!",
};

type T = typeof id;

const en: T = {
  title: "Sketching the Graph of a Quadratic Function",
  subtitle: "High School · Quadratic Functions · Sketching a Quadratic Graph",
  greeting: "Hi, Numatik friends!",
  intro: "A quadratic function graphs as a parabola. By finding its opening direction, vertex, and a few key points, we can sketch it accurately instead of guessing. This helps us read a path, its peak height, or where a graph crosses an axis.",
  summaryTitle: "Key Idea",
  summary: "Sketching a parabola is easier when we identify its main features first, then choose symmetric points. Plot the key coordinates and connect them with a smooth curve that matches the opening direction.",
  generalTitle: "General form",
  directionTitle: "Opening direction",
  opensUp: "A positive quadratic coefficient makes the parabola open upward.",
  opensDown: "A negative quadratic coefficient makes the parabola open downward.",
  vertexTitle: "Vertex and axis of symmetry",
  interceptTitle: "Intercepts",
  interceptDescription: "The vertical-axis intercept is found when the input is zero. Horizontal-axis intercepts come from real roots; the discriminant helps check whether they exist.",
  drawingTitle: "Steps for sketching the graph",
  drawingSteps: [
    "Identify the coefficients and determine the parabola's opening direction.",
    "Find the axis of symmetry and vertex as the main reference points.",
    "Find the vertical-axis intercept and, if they exist, the horizontal-axis intercepts.",
    "Choose inputs around the axis of symmetry and evaluate the function. Pair inputs that are equally far away.",
    "Plot all points, draw the symmetry axis as a guide, and connect the points with a smooth parabolic curve.",
  ],
  interactiveTitle: "Parabola Sketch Studio",
  interactiveIntro: "Move the coefficients and watch the sketch update. The star marks the vertex, the dashed line is the axis of symmetry, cyan dots mark roots, and the yellow dot marks the vertical-axis intercept.",
  coefficientA: "Quadratic coefficient",
  coefficientB: "Linear coefficient",
  coefficientC: "Constant",
  functionLabel: "Current function",
  axisLabel: "Axis of symmetry",
  vertexLabel: "Vertex",
  yInterceptLabel: "Vertical-axis intercept",
  xInterceptLabel: "Horizontal-axis intercepts",
  discriminantLabel: "Discriminant",
  rootsTwo: "The graph crosses the horizontal axis at two points.",
  rootsOne: "The graph touches the horizontal axis at one point.",
  rootsNone: "The graph has no real horizontal-axis intercepts.",
  graphAria: "An interactive parabola showing its axis of symmetry, vertex, and axis intercepts.",
  animate: "Play animation",
  pause: "Pause animation",
  examplesTitle: "Worked Examples",
  question: "Question",
  solution: "Working",
  result: "Conclusion",
  difficulty: ["Easy", "Medium", "Hard"],
  prompts: [
    "Sketch the graph of the function by finding its key points.",
    "Graph the function, including its opening direction, vertex, and intercepts.",
    "Sketch the function. Check the discriminant and use symmetric guide points.",
  ],
  stepTexts: [
    ["Identify the coefficients and opening direction.", "Find the axis of symmetry and vertex.", "Find the vertical-axis intercept.", "Find the roots to locate the horizontal-axis intercepts.", "Make a table of guide points around the symmetry axis.", "Plot the points and connect them with a smooth parabola."],
    ["Identify the coefficients and the parabola's opening direction.", "Find the vertex and its symmetry axis.", "Substitute a zero input to find the vertical-axis intercept.", "Factor the function to find the horizontal-axis intercepts.", "Calculate points equally far from the axis.", "Plot the points and sketch a downward-opening parabola."],
    ["Read the coefficients and determine the opening.", "Find the vertical-axis intercept.", "Use the discriminant to check for real roots.", "Find the axis of symmetry and vertex.", "Make a table of symmetric guide points.", "Draw the parabola through the points; it does not cross the horizontal axis."],
  ],
  conclusions: [
    "The parabola opens upward, has a minimum vertex, and crosses both axes.",
    "The parabola opens downward, so its vertex is a maximum.",
    "The parabola opens upward and lies entirely above the horizontal axis.",
  ],
  tipsTitle: "Tips & tricks",
  tips: [
    "Mark the vertex and symmetry axis first to keep the sketch balanced.",
    "Use inputs equally far from the axis of symmetry; their function values will match.",
    "Check the sign of the quadratic coefficient before drawing the curve.",
    "If the discriminant is negative, the graph has no horizontal-axis intercepts.",
    "Plot intercepts and guide points carefully, then draw a smooth curve—not a jagged line.",
  ],
  closing: "Nice work! You now have a systematic way to turn an equation into a parabolic sketch. Adjust the coefficients in the studio and watch each key point move!",
};

const msMY: T = {
  title: "Melakar Graf Fungsi Kuadratik",
  subtitle: "Sekolah Menengah · Fungsi Kuadratik · Melakar Graf Fungsi Kuadratik",
  greeting: "Hai, Sobat Numatik!",
  intro: "Graf fungsi kuadratik berbentuk parabola. Dengan menentukan arah buka, titik puncak dan beberapa titik penting, kita boleh melakarnya dengan tepat tanpa meneka. Cara ini membantu kita membaca lintasan, ketinggian puncak atau kedudukan persilangan graf dengan paksi.",
  summaryTitle: "Inti Pati",
  summary: "Lakaran parabola lebih mudah apabila ciri utamanya dikenal pasti dahulu, kemudian beberapa titik simetri dipilih. Plot koordinat penting dan sambungkan dengan lengkung licin mengikut arah buka.",
  generalTitle: "Bentuk umum",
  directionTitle: "Arah buka",
  opensUp: "Pekali kuadratik positif menyebabkan parabola membuka ke atas.",
  opensDown: "Pekali kuadratik negatif menyebabkan parabola membuka ke bawah.",
  vertexTitle: "Titik puncak dan paksi simetri",
  interceptTitle: "Pintasan",
  interceptDescription: "Pintasan paksi tegak diperoleh apabila input sifar. Pintasan paksi mengufuk datang daripada punca nyata; pembeza membantu menyemak kewujudannya.",
  drawingTitle: "Langkah melakar graf",
  drawingSteps: [
    "Kenal pasti pekali dan tentukan arah buka parabola.",
    "Cari paksi simetri dan titik puncak sebagai rujukan utama.",
    "Cari pintasan paksi tegak dan, jika ada, pintasan paksi mengufuk.",
    "Pilih beberapa input di sekitar paksi simetri dan hitung nilai fungsi. Pasangkan input yang sama jauh.",
    "Plot semua titik, lukis paksi simetri sebagai panduan, kemudian sambungkan titik dengan lengkung parabola yang licin.",
  ],
  interactiveTitle: "Studio Lakaran Parabola",
  interactiveIntro: "Gerakkan pekali dan lihat lakaran berubah serta-merta. Bintang menandakan puncak, garis putus-putus ialah paksi simetri, titik sian menandakan punca, dan titik kuning menandakan pintasan paksi tegak.",
  coefficientA: "Pekali kuadratik",
  coefficientB: "Pekali linear",
  coefficientC: "Pemalar",
  functionLabel: "Fungsi semasa",
  axisLabel: "Paksi simetri",
  vertexLabel: "Titik puncak",
  yInterceptLabel: "Pintasan paksi tegak",
  xInterceptLabel: "Pintasan paksi mengufuk",
  discriminantLabel: "Pembeza",
  rootsTwo: "Graf memotong paksi mengufuk pada dua titik.",
  rootsOne: "Graf menyentuh paksi mengufuk pada satu titik.",
  rootsNone: "Graf tidak mempunyai pintasan nyata pada paksi mengufuk.",
  graphAria: "Graf parabola interaktif dengan paksi simetri, titik puncak dan pintasan paksi.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Berperingkat",
  question: "Soalan",
  solution: "Langkah penyelesaian",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  prompts: [
    "Lakarkan graf fungsi berikut dengan mencari titik-titik pentingnya.",
    "Gambarkan graf fungsi berikut, termasuk arah buka, titik puncak dan pintasannya.",
    "Lakarkan fungsi berikut. Semak pembeza dan gunakan titik panduan yang simetri.",
  ],
  stepTexts: [
    ["Kenal pasti pekali dan arah buka.", "Cari paksi simetri dan titik puncak.", "Cari pintasan paksi tegak.", "Cari punca untuk menentukan pintasan paksi mengufuk.", "Bina jadual titik panduan di sekitar paksi simetri.", "Plot titik dan sambungkannya menjadi parabola yang licin."],
    ["Kenal pasti pekali dan arah buka parabola.", "Cari titik puncak serta paksi simetrinya.", "Gantikan input sifar untuk mencari pintasan paksi tegak.", "Faktorkan fungsi untuk mencari pintasan paksi mengufuk.", "Hitung titik yang sama jauh daripada paksi.", "Plot titik dan lakar parabola yang membuka ke bawah."],
    ["Baca pekali dan tentukan arah buka.", "Cari pintasan paksi tegak.", "Gunakan pembeza untuk menyemak kewujudan punca nyata.", "Cari paksi simetri dan titik puncak.", "Bina jadual titik panduan simetri.", "Lukis parabola melalui titik; graf tidak memotong paksi mengufuk."],
  ],
  conclusions: [
    "Parabola membuka ke atas, mempunyai titik puncak minimum dan memotong kedua-dua paksi.",
    "Parabola membuka ke bawah, maka titik puncaknya ialah maksimum.",
    "Parabola membuka ke atas dan seluruh graf berada di atas paksi mengufuk.",
  ],
  tipsTitle: "Petua & helah",
  tips: [
    "Tandakan titik puncak dan paksi simetri dahulu supaya lakaran seimbang.",
    "Gunakan input yang sama jauh daripada paksi simetri; nilai fungsinya akan sama.",
    "Semak tanda pekali kuadratik sebelum melukis lengkung.",
    "Jika pembeza negatif, graf tidak mempunyai pintasan paksi mengufuk.",
    "Plot pintasan dan titik panduan dengan teliti, kemudian lukis lengkung licin—bukan garis bersudut.",
  ],
  closing: "Hebat! Kini kamu mempunyai langkah sistematik untuk menukar persamaan menjadi lakaran parabola. Ubah pekali dalam studio dan perhatikan setiap titik penting bergerak!",
};

const ja: T = {
  title: "二次関数のグラフをかく",
  subtitle: "高校 · 二次関数 · 二次関数のグラフ",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "二次関数のグラフは放物線です。開く向き、頂点、いくつかの大切な点を調べれば、勘に頼らず正確にスケッチできます。軌道や最高点、軸との交点を読み取るときにも役立ちます。",
  summaryTitle: "要点",
  summary: "放物線の主な特徴を先に調べ、対称な点を選ぶとスケッチしやすくなります。大切な座標をプロットし、開く向きに合うなめらかな曲線で結びましょう。",
  generalTitle: "一般形",
  directionTitle: "開く向き",
  opensUp: "二次の係数が正なら、放物線は上に開きます。",
  opensDown: "二次の係数が負なら、放物線は下に開きます。",
  vertexTitle: "頂点と対称軸",
  interceptTitle: "軸との交点",
  interceptDescription: "縦軸との交点は入力を0にして求めます。横軸との交点は実数解から求まり、判別式で存在を確かめられます。",
  drawingTitle: "グラフをスケッチする手順",
  drawingSteps: [
    "係数を確認し、放物線の開く向きを決めます。",
    "基準となる対称軸と頂点を求めます。",
    "縦軸との交点と、存在する場合は横軸との交点を求めます。",
    "対称軸の近くでいくつかの入力を選び、関数値を計算します。同じ距離にある入力を組にします。",
    "点をプロットし、対称軸を補助線として描いてから、なめらかな放物線で結びます。",
  ],
  interactiveTitle: "放物線スケッチスタジオ",
  interactiveIntro: "係数を動かすとスケッチがすぐに変わります。星は頂点、点線は対称軸、水色の点は解、黄色の点は縦軸との交点です。",
  coefficientA: "二次の係数",
  coefficientB: "一次の係数",
  coefficientC: "定数項",
  functionLabel: "現在の関数",
  axisLabel: "対称軸",
  vertexLabel: "頂点",
  yInterceptLabel: "縦軸との交点",
  xInterceptLabel: "横軸との交点",
  discriminantLabel: "判別式",
  rootsTwo: "グラフは横軸と2点で交わります。",
  rootsOne: "グラフは横軸に1点で接します。",
  rootsNone: "グラフと横軸の実数の交点はありません。",
  graphAria: "対称軸、頂点、軸との交点を示すインタラクティブな放物線グラフです。",
  animate: "アニメーション再生",
  pause: "アニメーション一時停止",
  examplesTitle: "段階別の例題",
  question: "問題",
  solution: "解き方",
  result: "結論",
  difficulty: ["基本", "標準", "発展"],
  prompts: [
    "大切な点を求めて、次の関数のグラフをスケッチしましょう。",
    "開く向き、頂点、交点を含めて次の関数をグラフにしましょう。",
    "次の関数をスケッチしましょう。判別式を確認し、対称な補助点を使います。",
  ],
  stepTexts: [
    ["係数と開く向きを確認します。", "対称軸と頂点を求めます。", "縦軸との交点を求めます。", "解を求めて横軸との交点を見つけます。", "対称軸の近くの補助点を表にまとめます。", "点をプロットし、なめらかな放物線で結びます。"],
    ["係数と放物線の開く向きを確認します。", "頂点と対称軸を求めます。", "入力を0にして縦軸との交点を求めます。", "因数分解して横軸との交点を求めます。", "対称軸から同じ距離にある点を計算します。", "点をプロットし、下に開く放物線を描きます。"],
    ["係数を読み取り、開く向きを決めます。", "縦軸との交点を求めます。", "判別式で実数解の有無を確認します。", "対称軸と頂点を求めます。", "対称な補助点の表を作ります。", "点を通る放物線を描きます。横軸とは交わりません。"],
  ],
  conclusions: [
    "上に開く放物線で、頂点は最小点となり、両方の軸と交わります。",
    "下に開く放物線なので、頂点は最大点です。",
    "上に開き、グラフ全体が横軸より上にあります。",
  ],
  tipsTitle: "ヒント",
  tips: [
    "スケッチの左右をそろえるため、最初に頂点と対称軸を記します。",
    "対称軸から等しい距離にある入力を使うと、関数値も等しくなります。",
    "曲線を描く前に、二次の係数の符号で開く向きを確認します。",
    "判別式が負なら、グラフは横軸と交わりません。",
    "交点と補助点を正確にプロットし、折れ線ではなくなめらかな曲線で結びます。",
  ],
  closing: "よくできました！式を放物線のスケッチに変える手順が身につきましたね。スタジオで係数を動かし、大切な点の変化を観察しましょう！",
};

const zhCN: T = {
  title: "绘制二次函数图像",
  subtitle: "高中 · 二次函数 · 绘制二次函数图像",
  greeting: "嗨，Numatik伙伴们！",
  intro: "二次函数的图像是抛物线。先找出开口方向、顶点和几个关键点，就能有条理地作图，而不必凭感觉猜测。这种方法也能帮助我们读出运动轨迹、最高点或图像与坐标轴的交点。",
  summaryTitle: "核心要点",
  summary: "先确定抛物线的主要特征，再选择对称的点，作图会更轻松。标出关键坐标，并按照开口方向用平滑曲线连接。",
  generalTitle: "一般形式",
  directionTitle: "开口方向",
  opensUp: "二次项系数为正时，抛物线开口向上。",
  opensDown: "二次项系数为负时，抛物线开口向下。",
  vertexTitle: "顶点与对称轴",
  interceptTitle: "与坐标轴的交点",
  interceptDescription: "令输入为零即可求与竖轴的交点。水平轴交点来自实根；判别式可用于判断它们是否存在。",
  drawingTitle: "绘制图像的步骤",
  drawingSteps: [
    "确定各项系数，并判断抛物线的开口方向。",
    "求出作为主要参照的对称轴和顶点。",
    "求与竖轴的交点；若存在，再求与水平轴的交点。",
    "在对称轴附近选择几个输入并计算函数值，将距离对称轴相等的输入配成一组。",
    "标出所有点，画出对称轴作为辅助线，再用平滑的抛物线连接各点。",
  ],
  interactiveTitle: "抛物线作图实验室",
  interactiveIntro: "拖动系数，观察图像实时变化。星形标出顶点，虚线表示对称轴，青色点表示根，黄色点表示与竖轴的交点。",
  coefficientA: "二次项系数",
  coefficientB: "一次项系数",
  coefficientC: "常数项",
  functionLabel: "当前函数",
  axisLabel: "对称轴",
  vertexLabel: "顶点",
  yInterceptLabel: "与竖轴的交点",
  xInterceptLabel: "与水平轴的交点",
  discriminantLabel: "判别式",
  rootsTwo: "图像与水平轴有两个交点。",
  rootsOne: "图像与水平轴有一个切点。",
  rootsNone: "图像没有与水平轴的实数交点。",
  graphAria: "交互式抛物线图显示对称轴、顶点和坐标轴交点。",
  animate: "播放动画",
  pause: "暂停动画",
  examplesTitle: "分级例题",
  question: "题目",
  solution: "解题过程",
  result: "结论",
  difficulty: ["简单", "中等", "困难"],
  prompts: [
    "找出关键点，并绘制下列函数的图像。",
    "绘制下列函数图像，并标出开口方向、顶点和交点。",
    "绘制下列函数图像。先检查判别式，再选择对称的辅助点。",
  ],
  stepTexts: [
    ["确定系数和开口方向。", "求对称轴和顶点。", "求与竖轴的交点。", "求根，确定与水平轴的交点。", "整理对称轴附近的辅助点表。", "标出各点，并用平滑曲线连接成抛物线。"],
    ["确定系数和抛物线的开口方向。", "求顶点和对称轴。", "令输入为零，求与竖轴的交点。", "因式分解，求与水平轴的交点。", "计算到对称轴距离相等的点。", "标出各点并画出开口向下的抛物线。"],
    ["读取系数并判断开口方向。", "求与竖轴的交点。", "用判别式检查是否有实根。", "求对称轴和顶点。", "列出一组对称辅助点。", "经过这些点画出抛物线；它不与水平轴相交。"],
  ],
  conclusions: [
    "抛物线开口向上，顶点为最低点，并与两条坐标轴相交。",
    "抛物线开口向下，因此顶点是最高点。",
    "抛物线开口向上，整个图像都在水平轴上方。",
  ],
  tipsTitle: "技巧提示",
  tips: [
    "先标出顶点和对称轴，让图像两侧保持平衡。",
    "选取到对称轴距离相等的输入，它们的函数值也相等。",
    "作曲线前，先根据二次项系数的符号判断开口方向。",
    "如果判别式为负，图像就没有水平轴交点。",
    "准确标出交点和辅助点，再画平滑曲线，不要画成折线。",
  ],
  closing: "做得好！现在你可以按步骤把方程变成抛物线图像了。调整实验室中的系数，观察关键点如何变化吧！",
};

const ru: T = {
  title: "Построение графика квадратичной функции",
  subtitle: "Старшая школа · Квадратичная функция · Построение графика",
  greeting: "Привет, друзья Numatik!",
  intro: "График квадратичной функции — парабола. Если определить направление ветвей, вершину и несколько важных точек, её можно построить последовательно, не гадая. Это помогает изучать траекторию, наибольшую высоту и пересечения графика с осями.",
  summaryTitle: "Главная идея",
  summary: "Построить параболу проще, если сначала найти её основные свойства, а затем выбрать симметричные точки. Отметьте важные координаты и соедините их плавной кривой с правильным направлением ветвей.",
  generalTitle: "Общий вид",
  directionTitle: "Направление ветвей",
  opensUp: "При положительном квадратичном коэффициенте ветви параболы направлены вверх.",
  opensDown: "При отрицательном квадратичном коэффициенте ветви параболы направлены вниз.",
  vertexTitle: "Вершина и ось симметрии",
  interceptTitle: "Пересечения с осями",
  interceptDescription: "Чтобы найти пересечение с вертикальной осью, подставьте нулевой аргумент. Пересечения с горизонтальной осью задаются действительными корнями; их наличие можно проверить по дискриминанту.",
  drawingTitle: "Порядок построения графика",
  drawingSteps: [
    "Определите коэффициенты и направление ветвей параболы.",
    "Найдите ось симметрии и вершину — главные ориентиры.",
    "Найдите пересечение с вертикальной осью и, если оно есть, пересечения с горизонтальной осью.",
    "Выберите несколько аргументов около оси симметрии и вычислите значения функции. Объедините аргументы на одинаковом расстоянии от оси.",
    "Отметьте все точки, проведите ось симметрии как вспомогательную линию и соедините точки плавной параболой.",
  ],
  interactiveTitle: "Студия построения параболы",
  interactiveIntro: "Меняйте коэффициенты и следите за обновлением графика. Звезда отмечает вершину, пунктир — ось симметрии, голубые точки — корни, жёлтая точка — пересечение с вертикальной осью.",
  coefficientA: "Квадратичный коэффициент",
  coefficientB: "Линейный коэффициент",
  coefficientC: "Свободный член",
  functionLabel: "Текущая функция",
  axisLabel: "Ось симметрии",
  vertexLabel: "Вершина",
  yInterceptLabel: "Пересечение с вертикальной осью",
  xInterceptLabel: "Пересечения с горизонтальной осью",
  discriminantLabel: "Дискриминант",
  rootsTwo: "График пересекает горизонтальную ось в двух точках.",
  rootsOne: "График касается горизонтальной оси в одной точке.",
  rootsNone: "Действительных пересечений с горизонтальной осью нет.",
  graphAria: "Интерактивная парабола с осью симметрии, вершиной и пересечениями с осями.",
  animate: "Запустить анимацию",
  pause: "Приостановить анимацию",
  examplesTitle: "Примеры по шагам",
  question: "Задача",
  solution: "Решение",
  result: "Вывод",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  prompts: [
    "Постройте график функции, предварительно найдя важные точки.",
    "Постройте график функции и укажите направление ветвей, вершину и пересечения.",
    "Постройте график функции. Проверьте дискриминант и используйте симметричные вспомогательные точки.",
  ],
  stepTexts: [
    ["Определите коэффициенты и направление ветвей.", "Найдите ось симметрии и вершину.", "Найдите пересечение с вертикальной осью.", "Найдите корни, задающие пересечения с горизонтальной осью.", "Составьте таблицу вспомогательных точек около оси симметрии.", "Отметьте точки и соедините их плавной параболой."],
    ["Определите коэффициенты и направление ветвей.", "Найдите вершину и ось симметрии.", "Подставьте нулевой аргумент, чтобы найти пересечение с вертикальной осью.", "Разложите функцию на множители, чтобы найти пересечения с горизонтальной осью.", "Вычислите точки на одинаковом расстоянии от оси.", "Отметьте точки и нарисуйте параболу с ветвями вниз."],
    ["Определите коэффициенты и направление ветвей.", "Найдите пересечение с вертикальной осью.", "Проверьте наличие действительных корней по дискриминанту.", "Найдите ось симметрии и вершину.", "Составьте таблицу симметричных вспомогательных точек.", "Проведите параболу через точки; она не пересекает горизонтальную ось."],
  ],
  conclusions: [
    "Парабола направлена вверх, имеет минимум в вершине и пересекает обе оси.",
    "Ветви направлены вниз, поэтому вершина является точкой максимума.",
    "Парабола направлена вверх, и весь график расположен выше горизонтальной оси.",
  ],
  tipsTitle: "Советы и приёмы",
  tips: [
    "Сначала отметьте вершину и ось симметрии, чтобы сохранить симметрию эскиза.",
    "Используйте аргументы на одинаковом расстоянии от оси симметрии: значения функции совпадут.",
    "Перед построением кривой определите направление ветвей по знаку квадратичного коэффициента.",
    "Если дискриминант отрицателен, график не пересекает горизонтальную ось.",
    "Точно отметьте пересечения и вспомогательные точки, затем проведите плавную кривую, а не ломаную.",
  ],
  closing: "Отлично! Теперь у вас есть последовательный способ превращать уравнение в эскиз параболы. Меняйте коэффициенты в студии и наблюдайте, как перемещаются важные точки!",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const problemMath = [
  String.raw`f(x)=x^2-4x+3`,
  String.raw`f(x)=-x^2+2x+3`,
  String.raw`f(x)=2x^2+4x+5`,
];

const workedMath = [
  [
    String.raw`a=1,\quad b=-4,\quad c=3,\quad a>0`,
    String.raw`x_v=-\frac{b}{2a}=2,\quad f(2)=-1,\quad V=(2,-1)`,
    String.raw`f(0)=3\Rightarrow(0,3)`,
    String.raw`f(x)=0\Rightarrow(x-1)(x-3)=0\Rightarrow x=1,\ 3`,
    String.raw`\begin{array}{c|ccccc}x&0&1&2&3&4\\\hline f(x)&3&0&-1&0&3\end{array}`,
    String.raw`(0,3),\ (1,0),\ (2,-1),\ (3,0),\ (4,3),\qquad x_v=2`,
  ],
  [
    String.raw`a=-1,\quad b=2,\quad c=3,\quad a<0`,
    String.raw`x_v=-\frac{b}{2a}=1,\quad f(1)=4,\quad V=(1,4)`,
    String.raw`f(0)=3\Rightarrow(0,3)`,
    String.raw`-x^2+2x+3=-(x-3)(x+1)=0\Rightarrow x=-1,\ 3`,
    String.raw`\begin{array}{c|ccccc}x&-1&0&1&2&3\\\hline f(x)&0&3&4&3&0\end{array}`,
    String.raw`(-1,0),\ (0,3),\ (1,4),\ (2,3),\ (3,0),\qquad x_v=1`,
  ],
  [
    String.raw`a=2,\quad b=4,\quad c=5,\quad a>0`,
    String.raw`f(0)=5\Rightarrow(0,5)`,
    String.raw`\Delta=b^2-4ac=4^2-4(2)(5)=-24<0`,
    String.raw`x_v=-\frac{b}{2a}=-1,\quad f(-1)=3,\quad V=(-1,3)`,
    String.raw`\begin{array}{c|ccccc}x&-3&-2&-1&0&1\\\hline f(x)&11&5&3&5&11\end{array}`,
    String.raw`(-3,11),\ (-2,5),\ (-1,3),\ (0,5),\ (1,11),\qquad x_v=-1`,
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

const QuadraticSketch = ({ a, b, c, t, playing }: { a: number; b: number; c: number; t: T; playing: boolean }) => {
  const discriminant = b * b - 4 * a * c;
  const roots = discriminant < 0
    ? []
    : discriminant === 0
      ? [-b / (2 * a)]
      : [(-b - Math.sqrt(discriminant)) / (2 * a), (-b + Math.sqrt(discriminant)) / (2 * a)];
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;
  const xMin = Math.min(-5, vertexX - 4, ...(roots.length ? [roots[0] - 1] : []));
  const xMax = Math.max(5, vertexX + 4, ...(roots.length ? [roots[roots.length - 1] + 1] : []));
  const samples = Array.from({ length: 81 }, (_, index) => xMin + index * (xMax - xMin) / 80);
  const values = samples.map((x) => a * x * x + b * x + c);
  const scale = Math.max(4, ...values.map(Math.abs), Math.abs(c), Math.abs(vertexY)) * 1.12;
  const xPosition = (x: number) => 42 + ((x - xMin) / (xMax - xMin)) * 444;
  const yPosition = (y: number) => 150 - (y / scale) * 112;
  const path = samples.map((x, index) => `${index === 0 ? "M" : "L"}${xPosition(x).toFixed(1)} ${yPosition(values[index]).toFixed(1)}`).join(" ");
  const gridValues = Array.from({ length: 5 }, (_, index) => -scale + (2 * scale * index) / 4);

  return (
    <svg viewBox="0 0 520 300" role="img" aria-label={t.graphAria} className={`mx-auto block h-auto w-full max-w-2xl ${playing ? "quadratic-sketch-playing" : ""}`}>
      <defs><linearGradient id="quadratic-sketch-curve" x1="0" x2="1"><stop stopColor="#22d3ee" /><stop offset=".52" stopColor="#a78bfa" /><stop offset="1" stopColor="#f472b6" /></linearGradient></defs>
      {gridValues.map((value, index) => <line key={`grid-y-${index}`} x1="38" y1={yPosition(value)} x2="490" y2={yPosition(value)} stroke={index === 2 ? "#94a3b8" : "#334155"} strokeWidth={index === 2 ? "2" : "1"} strokeDasharray={index === 2 ? undefined : "2 6"} />)}
      <line x1={xPosition(0)} y1="24" x2={xPosition(0)} y2="276" stroke="#64748b" strokeWidth="1.5" />
      <line className="sketch-axis" x1={xPosition(vertexX)} y1="24" x2={xPosition(vertexX)} y2="276" stroke="#f0abfc" strokeWidth="2" strokeDasharray="5 6" />
      <path d={path} fill="none" stroke="url(#quadratic-sketch-curve)" strokeWidth="4" strokeLinecap="round" />
      {roots.map((root, index) => (
        <g key={`root-${index}`} className={`sketch-root sketch-root-${index}`}>
          <circle cx={xPosition(root)} cy={yPosition(0)} r="7" fill={index === 0 ? "#22d3ee" : "#38bdf8"} stroke="#fff" strokeWidth="2" />
        </g>
      ))}
      <g className="sketch-y-intercept">
        <circle cx={xPosition(0)} cy={yPosition(c)} r="7" fill="#fbbf24" stroke="#fff" strokeWidth="2" />
      </g>
      <g className="sketch-vertex">
        <path d={`M${xPosition(vertexX)} ${yPosition(vertexY) - 10}l2.5 5.2 5.7.8-4.1 4 .9 5.7-5-2.7-5 2.7.9-5.7-4.1-4 5.7-.8z`} fill="#fde68a" stroke="#fff" strokeWidth="1" />
      </g>
      <text x="482" y={yPosition(0) + 19} fill="#cbd5e1" fontSize="13">x</text>
      <text x={xPosition(0) + 7} y="32" fill="#cbd5e1" fontSize="13">y</text>
    </svg>
  );
};

const SmaMenggambarGrafikFungsiKuadratPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [coefficients, setCoefficients] = useState({ a: 1, b: -4, c: 3 });
  const [playing, setPlaying] = useState(false);
  const { a, b, c } = coefficients;
  const discriminant = b * b - 4 * a * c;
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;
  const roots = discriminant < 0
    ? []
    : discriminant === 0
      ? [-b / (2 * a)]
      : [(-b - Math.sqrt(discriminant)) / (2 * a), (-b + Math.sqrt(discriminant)) / (2 * a)];
  const rootStatus = roots.length === 0 ? t.rootsNone : roots.length === 1 ? t.rootsOne : t.rootsTwo;
  const formatCoordinate = (x: number) => String.raw`\left(${formatValue(x, language)},0\right)`;
  const rootsMath = roots.length === 0 ? String.raw`\varnothing` : roots.map(formatCoordinate).join(String.raw`,\ `);
  const updateCoefficient = (key: "a" | "b" | "c", value: number) => {
    setCoefficients((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes sketch-point-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        @keyframes sketch-axis-glow{0%,100%{filter:drop-shadow(0 0 2px rgba(240,171,252,.15))}50%{filter:drop-shadow(0 0 10px rgba(240,171,252,.8))}}
        .quadratic-sketch-playing .sketch-root,.quadratic-sketch-playing .sketch-y-intercept{transform-box:fill-box;transform-origin:center;animation:sketch-point-bounce 1.1s ease-in-out infinite}
        .quadratic-sketch-playing .sketch-root-1{animation-delay:.2s}
        .quadratic-sketch-playing .sketch-vertex{transform-box:fill-box;transform-origin:center;animation:sketch-point-bounce 1.1s ease-in-out infinite,sketch-axis-glow 1.8s ease-in-out infinite}
        .quadratic-sketch-playing .sketch-axis{animation:sketch-axis-glow 1.8s ease-in-out infinite}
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
            <div className="mt-5 space-y-3">
              <EquationCard math={String.raw`f(x)=ax^2+bx+c,\qquad a\ne0`} />
              <EquationCard math={String.raw`x_v=-\frac{b}{2a},\qquad V=\left(x_v,f(x_v)\right)`} tone="amber" />
            </div>
          </article>
          <article className="rounded-[2rem] border border-violet-300/20 bg-violet-300/[.055] p-5 sm:p-7">
            <h2 className="font-display text-xl font-black text-violet-100">{t.drawingTitle}</h2>
            <ol className="mt-3 space-y-2">
              {t.drawingSteps.map((step, index) => (
                <li key={step} className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/45 p-3 text-sm leading-6 text-slate-200">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-violet-300/15 font-black text-violet-100">{index + 1}</span>{step}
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
            <h2 className="font-display text-lg font-black text-fuchsia-100">{t.vertexTitle}</h2>
            <div className="my-3"><EquationCard math={String.raw`x_v=-\frac{b}{2a}`} /></div>
            <EquationCard math={String.raw`V=\left(x_v,f(x_v)\right)`} tone="amber" />
          </article>
          <article className="rounded-[1.5rem] border border-amber-300/20 bg-amber-300/[.055] p-5">
            <h2 className="font-display text-lg font-black text-amber-100">{t.interceptTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-200">{t.interceptDescription}</p>
            <div className="my-3"><EquationCard math={String.raw`f(0)=c`} tone="amber" /></div>
            <EquationCard math={String.raw`\Delta=b^2-4ac`} />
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
              </div>
              <button type="button" onClick={() => { playPopSound(); setPlaying((current) => !current); }} aria-pressed={playing} className="mt-5 rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-bold text-amber-100">
                {playing ? <Pause className="mr-2 inline h-4 w-4" /> : <Play className="mr-2 inline h-4 w-4" />}{playing ? t.pause : t.animate}
              </button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <QuadraticSketch a={a} b={b} c={c} t={t} playing={playing} />
              <p className="mt-2 text-xs font-black uppercase tracking-wider text-cyan-100">{t.functionLabel}</p>
              <EquationCard math={formatFunction(a, b, c)} tone="amber" />
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.axisLabel}</p><EquationCard math={String.raw`x=${formatValue(vertexX, language)}`} /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.vertexLabel}</p><EquationCard math={String.raw`V=\left(${formatValue(vertexX, language)},${formatValue(vertexY, language)}\right)`} tone="green" /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.yInterceptLabel}</p><EquationCard math={String.raw`\left(0,${formatValue(c, language)}\right)`} tone="amber" /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.xInterceptLabel}</p><EquationCard math={rootsMath} /></div>
                <div className="sm:col-span-2"><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.discriminantLabel}</p><EquationCard math={String.raw`\Delta=${formatValue(discriminant, language)}`} /></div>
              </div>
              <p className={`mt-3 rounded-xl px-3 py-2 text-center text-sm font-bold ${roots.length === 0 ? "bg-rose-400/10 text-rose-100" : roots.length === 1 ? "bg-amber-400/10 text-amber-100" : "bg-cyan-400/10 text-cyan-100"}`}>{rootStatus}</p>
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

export default SmaMenggambarGrafikFungsiKuadratPage;
