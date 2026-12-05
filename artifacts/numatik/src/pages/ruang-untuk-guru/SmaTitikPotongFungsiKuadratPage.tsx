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
  title: "Titik Potong Fungsi Kuadrat terhadap Sumbu-Sumbu",
  subtitle: "SMA · Fungsi Kuadrat · Titik Potong terhadap Sumbu-Sumbu",
  greeting: "Hai, Sobat Numatik!",
  intro: "Saat membaca grafik, titik potong dengan sumbu membantu kita menemukan nilai awal dan akar fungsi dengan cepat. Kita akan belajar cara mencari titik potong sumbu tegak dan mendatar, lalu melihat bagaimana diskriminan menentukan jumlah titik potongnya.",
  summaryTitle: "Ringkasan Intisari",
  summary: "Untuk menemukan titik potong sumbu tegak, masukkan nilai input nol. Untuk titik potong sumbu mendatar, cari akar dengan menyelesaikan fungsi sama dengan nol. Diskriminan menunjukkan berapa banyak akar real yang ada.",
  generalTitle: "Bentuk umum",
  yInterceptTitle: "Titik potong sumbu tegak",
  yInterceptDescription: "Set nilai input menjadi nol. Titik potong sumbu tegak selalu memiliki koordinat pertama nol.",
  xInterceptTitle: "Titik potong sumbu mendatar",
  xInterceptDescription: "Titik potong sumbu mendatar ditemukan dengan mencari nilai input yang membuat fungsi bernilai nol.",
  discriminantTitle: "Jumlah titik potong mendatar",
  discriminantCases: [
    "Dua titik potong karena ada dua akar real berbeda.",
    "Satu titik singgung karena ada akar real kembar.",
    "Tidak ada titik potong real karena tidak ada akar real.",
  ],
  methodTitle: "Langkah mencari titik potong",
  methodSteps: [
    "Tulis fungsi dalam bentuk umum dan kenali koefisiennya.",
    "Cari titik potong sumbu tegak dengan memasukkan nilai input nol.",
    "Untuk sumbu mendatar, susun fungsi sama dengan nol.",
    "Selesaikan persamaan dan tentukan jenis akar menggunakan diskriminan bila diperlukan.",
    "Tuliskan akar sebagai koordinat titik potong dan periksa kembali.",
  ],
  interactiveTitle: "Studio Titik Potong",
  interactiveIntro: "Ubah koefisien dan amati perpotongan grafik. Titik kuning menandai sumbu tegak, sementara titik berwarna menandai akar pada sumbu mendatar.",
  coefficientA: "Koefisien kuadrat",
  coefficientB: "Koefisien linear",
  coefficientC: "Konstanta",
  functionLabel: "Fungsi saat ini",
  discriminantLabel: "Diskriminan",
  yInterceptLabel: "Titik potong sumbu tegak",
  xInterceptLabel: "Titik potong sumbu mendatar",
  twoRootsStatus: "Ada dua titik potong real pada sumbu mendatar.",
  oneRootStatus: "Ada satu titik singgung pada sumbu mendatar.",
  noRootsStatus: "Tidak ada titik potong real pada sumbu mendatar.",
  graphAria: "Grafik parabola interaktif dengan titik potong sumbu tegak dan akar real pada sumbu mendatar.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Bertahap",
  question: "Soal",
  solution: "Pembahasan",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  prompts: [
    "Tentukan titik potong fungsi dengan kedua sumbu.",
    "Tentukan titik potong kedua sumbu dan jelaskan mengapa grafik hanya menyentuh sumbu mendatar sekali.",
    "Cari titik potong sumbu tegak dan selidiki apakah ada titik potong real dengan sumbu mendatar.",
  ],
  stepTexts: [
    ["Masukkan nilai input nol untuk mendapatkan titik potong sumbu tegak.", "Samakan fungsi dengan nol untuk mencari titik potong mendatar.", "Faktorkan persamaan kuadrat.", "Ubah setiap akar menjadi koordinat pada sumbu mendatar."],
    ["Cari titik potong sumbu tegak dengan memasukkan nilai input nol.", "Susun persamaan untuk mencari akar.", "Kenali bentuk kuadrat sempurna.", "Akar kembar berarti satu titik singgung pada sumbu mendatar.", "Tuliskan titik singgung sebagai koordinat."],
    ["Substitusikan nilai input nol untuk memperoleh titik potong sumbu tegak.", "Susun persamaan untuk titik potong sumbu mendatar.", "Gunakan diskriminan untuk menentukan banyaknya akar real.", "Diskriminan negatif memastikan tidak ada titik potong real mendatar."],
  ],
  conclusions: [
    "Titik potongnya adalah (0, 6), (2, 0), dan (3, 0).",
    "Grafik memotong sumbu tegak di (0, 4) dan menyinggung sumbu mendatar di (−2, 0).",
    "Titik potong sumbu tegaknya (0, 5); tidak ada titik potong real dengan sumbu mendatar.",
  ],
  tipsTitle: "Tips & trik",
  tips: [
    "Sumbu tegak: masukkan nilai input nol; koordinat pertamanya selalu nol.",
    "Sumbu mendatar: selesaikan fungsi sama dengan nol; koordinat keduanya nol.",
    "Jangan tertukar antara nilai akar dan koordinat titik potong.",
    "Diskriminan positif, nol, atau negatif memberi dua, satu, atau nol titik potong real.",
    "Substitusikan koordinat yang ditemukan ke fungsi untuk memeriksa hasil.",
  ],
  closing: "Asyik! Sekarang kamu bisa membaca titik potong langsung dari persamaan dan grafik. Ingat, akar memberi posisi mendatar, lalu pasangkan dengan koordinat tegak nol!",
};

type T = typeof id;

const en: T = {
  title: "Intercepts of a Quadratic Function with the Axes",
  subtitle: "High School · Quadratic Functions · Axis Intercepts",
  greeting: "Hi, Numatik friends!",
  intro: "Intercepts help us read a graph by revealing its starting value and its roots. We will find the vertical- and horizontal-axis intercepts, then see how the discriminant determines their number.",
  summaryTitle: "Key Idea",
  summary: "To find the vertical-axis intercept, set the input to zero. To find horizontal-axis intercepts, solve for the roots by setting the function equal to zero. The discriminant tells us how many real roots there are.",
  generalTitle: "General form",
  yInterceptTitle: "Vertical-axis intercept",
  yInterceptDescription: "Set the input to zero. The first coordinate of the vertical-axis intercept is always zero.",
  xInterceptTitle: "Horizontal-axis intercepts",
  xInterceptDescription: "Find the inputs that make the function equal to zero.",
  discriminantTitle: "Number of horizontal intercepts",
  discriminantCases: [
    "Two intercepts because there are two distinct real roots.",
    "One point of tangency because there is a repeated real root.",
    "No real intercept because there are no real roots.",
  ],
  methodTitle: "Steps for finding intercepts",
  methodSteps: [
    "Write the function in general form and identify its coefficients.",
    "Find the vertical-axis intercept by setting the input to zero.",
    "For the horizontal axis, set the function equal to zero.",
    "Solve the equation and use the discriminant to classify the roots when helpful.",
    "Write each root as an intercept coordinate and check it.",
  ],
  interactiveTitle: "Intercept Studio",
  interactiveIntro: "Change the coefficients and watch the graph intersections. The yellow point marks the vertical-axis intercept; coloured points mark roots on the horizontal axis.",
  coefficientA: "Quadratic coefficient",
  coefficientB: "Linear coefficient",
  coefficientC: "Constant",
  functionLabel: "Current function",
  discriminantLabel: "Discriminant",
  yInterceptLabel: "Vertical-axis intercept",
  xInterceptLabel: "Horizontal-axis intercepts",
  twoRootsStatus: "There are two real horizontal-axis intercepts.",
  oneRootStatus: "There is one point of tangency with the horizontal axis.",
  noRootsStatus: "There are no real horizontal-axis intercepts.",
  graphAria: "An interactive parabola showing its vertical-axis intercept and real roots on the horizontal axis.",
  animate: "Play animation",
  pause: "Pause animation",
  examplesTitle: "Worked Examples",
  question: "Question",
  solution: "Working",
  result: "Conclusion",
  difficulty: ["Easy", "Medium", "Hard"],
  prompts: [
    "Find the function's intercepts with both axes.",
    "Find both axis intercepts and explain why the graph touches the horizontal axis only once.",
    "Find the vertical-axis intercept and determine whether any real horizontal-axis intercepts exist.",
  ],
  stepTexts: [
    ["Set the input to zero to find the vertical-axis intercept.", "Set the function equal to zero to find horizontal intercepts.", "Factor the quadratic equation.", "Write each root as a coordinate on the horizontal axis."],
    ["Set the input to zero to find the vertical-axis intercept.", "Form an equation to find the roots.", "Recognize the perfect-square form.", "A repeated root gives one point of tangency with the horizontal axis.", "Write the tangency point as a coordinate."],
    ["Substitute zero for the input to find the vertical-axis intercept.", "Form an equation for horizontal-axis intersections.", "Use the discriminant to determine the number of real roots.", "A negative discriminant confirms there are no real horizontal-axis intercepts."],
  ],
  conclusions: [
    "The intercepts are (0, 6), (2, 0), and (3, 0).",
    "The graph crosses the vertical axis at (0, 4) and touches the horizontal axis at (−2, 0).",
    "The vertical-axis intercept is (0, 5); there are no real horizontal-axis intercepts.",
  ],
  tipsTitle: "Tips & tricks",
  tips: [
    "Vertical axis: set the input to zero; its first coordinate is always zero.",
    "Horizontal axis: solve the function equal to zero; the second coordinate is zero.",
    "Do not confuse a root's value with the full intercept coordinate.",
    "A positive, zero, or negative discriminant gives two, one, or no real intercepts.",
    "Substitute each coordinate into the function to verify it.",
  ],
  closing: "Nice! You can now read intercepts from both the equation and the graph. A root gives the horizontal position, paired with a vertical coordinate of zero!",
};

const msMY: T = {
  title: "Pintasan Fungsi Kuadratik pada Paksi",
  subtitle: "Sekolah Menengah · Fungsi Kuadratik · Pintasan Paksi",
  greeting: "Hai, Sobat Numatik!",
  intro: "Pintasan membantu kita membaca graf kerana menunjukkan nilai awal dan punca fungsi. Kita akan mencari pintasan pada paksi tegak dan mengufuk, kemudian melihat bagaimana pembeza menentukan bilangannya.",
  summaryTitle: "Inti Pati",
  summary: "Untuk mencari pintasan paksi tegak, tetapkan input kepada sifar. Untuk pintasan paksi mengufuk, selesaikan punca dengan menyamakan fungsi kepada sifar. Pembeza menunjukkan bilangan punca nyata.",
  generalTitle: "Bentuk piawai",
  yInterceptTitle: "Pintasan paksi tegak",
  yInterceptDescription: "Tetapkan input kepada sifar. Koordinat pertama pintasan paksi tegak sentiasa sifar.",
  xInterceptTitle: "Pintasan paksi mengufuk",
  xInterceptDescription: "Cari input yang menjadikan nilai fungsi sifar.",
  discriminantTitle: "Bilangan pintasan mengufuk",
  discriminantCases: [
    "Dua pintasan kerana terdapat dua punca nyata berbeza.",
    "Satu titik sentuhan kerana terdapat punca nyata berulang.",
    "Tiada pintasan nyata kerana tiada punca nyata.",
  ],
  methodTitle: "Langkah mencari pintasan",
  methodSteps: [
    "Tulis fungsi dalam bentuk piawai dan kenal pasti pekalinya.",
    "Cari pintasan paksi tegak dengan menetapkan input kepada sifar.",
    "Untuk paksi mengufuk, samakan fungsi dengan sifar.",
    "Selesaikan persamaan dan gunakan pembeza untuk mengelaskan punca jika perlu.",
    "Tulis setiap punca sebagai koordinat pintasan dan semak semula.",
  ],
  interactiveTitle: "Studio Pintasan",
  interactiveIntro: "Ubah pekali dan perhatikan persilangan graf. Titik kuning menandakan pintasan paksi tegak, manakala titik berwarna menandakan punca pada paksi mengufuk.",
  coefficientA: "Pekali kuadratik",
  coefficientB: "Pekali linear",
  coefficientC: "Pemalar",
  functionLabel: "Fungsi semasa",
  discriminantLabel: "Pembeza",
  yInterceptLabel: "Pintasan paksi tegak",
  xInterceptLabel: "Pintasan paksi mengufuk",
  twoRootsStatus: "Terdapat dua pintasan nyata pada paksi mengufuk.",
  oneRootStatus: "Terdapat satu titik sentuhan dengan paksi mengufuk.",
  noRootsStatus: "Tiada pintasan nyata pada paksi mengufuk.",
  graphAria: "Graf parabola interaktif menunjukkan pintasan paksi tegak dan punca nyata pada paksi mengufuk.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Berperingkat",
  question: "Soalan",
  solution: "Langkah penyelesaian",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  prompts: [
    "Tentukan pintasan fungsi dengan kedua-dua paksi.",
    "Tentukan kedua-dua pintasan paksi dan jelaskan sebab graf hanya menyentuh paksi mengufuk sekali.",
    "Cari pintasan paksi tegak dan tentukan sama ada terdapat pintasan nyata dengan paksi mengufuk.",
  ],
  stepTexts: [
    ["Tetapkan input kepada sifar untuk mencari pintasan paksi tegak.", "Samakan fungsi dengan sifar untuk mencari pintasan mengufuk.", "Faktorkan persamaan kuadratik.", "Tulis setiap punca sebagai koordinat pada paksi mengufuk."],
    ["Tetapkan input kepada sifar untuk mencari pintasan paksi tegak.", "Bina persamaan untuk mencari punca.", "Kenal pasti bentuk kuasa dua sempurna.", "Punca berulang menghasilkan satu titik sentuhan dengan paksi mengufuk.", "Tulis titik sentuhan sebagai koordinat."],
    ["Gantikan input sifar untuk mendapatkan pintasan paksi tegak.", "Bina persamaan bagi pintasan paksi mengufuk.", "Gunakan pembeza untuk menentukan bilangan punca nyata.", "Pembeza negatif mengesahkan tiada pintasan nyata pada paksi mengufuk."],
  ],
  conclusions: [
    "Pintasannya ialah (0, 6), (2, 0) dan (3, 0).",
    "Graf memotong paksi tegak di (0, 4) dan menyentuh paksi mengufuk di (−2, 0).",
    "Pintasan paksi tegak ialah (0, 5); tiada pintasan nyata pada paksi mengufuk.",
  ],
  tipsTitle: "Petua & helah",
  tips: [
    "Paksi tegak: tetapkan input kepada sifar; koordinat pertamanya sentiasa sifar.",
    "Paksi mengufuk: selesaikan fungsi yang disamakan dengan sifar; koordinat keduanya sifar.",
    "Jangan keliru antara nilai punca dengan keseluruhan koordinat pintasan.",
    "Pembeza positif, sifar atau negatif memberikan dua, satu atau tiada pintasan nyata.",
    "Gantikan koordinat ke dalam fungsi untuk mengesahkannya.",
  ],
  closing: "Bagus! Kini kamu boleh membaca pintasan daripada persamaan dan graf. Punca memberikan kedudukan mengufuk, kemudian pasangkan dengan koordinat tegak sifar!",
};

const ja: T = {
  title: "二次関数と各軸との交点",
  subtitle: "高校 · 二次関数 · 各軸との交点",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "軸との交点を調べると、関数の初期値や解が分かり、グラフを読み取りやすくなります。縦軸と横軸との交点の求め方を学び、判別式が交点の個数をどう決めるか確認しましょう。",
  summaryTitle: "要点",
  summary: "縦軸との交点は入力を0にして求めます。横軸との交点は関数の値を0とする解を求めます。判別式から実数解の個数が分かります。",
  generalTitle: "一般形",
  yInterceptTitle: "縦軸との交点",
  yInterceptDescription: "入力を0にします。縦軸との交点の第1座標は必ず0です。",
  xInterceptTitle: "横軸との交点",
  xInterceptDescription: "関数の値を0にする入力を求めます。",
  discriminantTitle: "横軸との交点の個数",
  discriminantCases: [
    "異なる2つの実数解があり、交点は2つです。",
    "重解が1つあり、横軸に1点で接します。",
    "実数解がなく、実数の交点はありません。",
  ],
  methodTitle: "交点を求める手順",
  methodSteps: [
    "関数を一般形で表し、係数を確認します。",
    "入力を0にして縦軸との交点を求めます。",
    "横軸との交点を求めるため、関数を0と等しくします。",
    "方程式を解き、必要なら判別式で解の種類を調べます。",
    "解を交点の座標で表し、代入して確かめます。",
  ],
  interactiveTitle: "交点スタジオ",
  interactiveIntro: "係数を変えてグラフの交わり方を観察しましょう。黄色の点は縦軸との交点、色付きの点は横軸上の解です。",
  coefficientA: "二次の係数",
  coefficientB: "一次の係数",
  coefficientC: "定数項",
  functionLabel: "現在の関数",
  discriminantLabel: "判別式",
  yInterceptLabel: "縦軸との交点",
  xInterceptLabel: "横軸との交点",
  twoRootsStatus: "横軸と実数の交点が2つあります。",
  oneRootStatus: "横軸に1点で接します。",
  noRootsStatus: "横軸との実数の交点はありません。",
  graphAria: "縦軸との交点と横軸上の実数解を示す、操作できる放物線のグラフです。",
  animate: "アニメーション再生",
  pause: "アニメーション一時停止",
  examplesTitle: "段階別の例題",
  question: "問題",
  solution: "解き方",
  result: "結論",
  difficulty: ["基本", "標準", "発展"],
  prompts: [
    "関数と2つの軸との交点を求めましょう。",
    "両方の軸との交点を求め、横軸に1回だけ接する理由を説明しましょう。",
    "縦軸との交点を求め、横軸と実数の交点があるか調べましょう。",
  ],
  stepTexts: [
    ["入力を0にして縦軸との交点を求めます。", "横軸との交点を求めるため関数を0と等しくします。", "二次方程式を因数分解します。", "各解を横軸上の座標で表します。"],
    ["入力を0にして縦軸との交点を求めます。", "解を求める方程式を作ります。", "完全平方の形を見つけます。", "重解は横軸との接点が1つであることを示します。", "接点を座標で表します。"],
    ["入力を0にして縦軸との交点を求めます。", "横軸との交点を求める方程式を作ります。", "判別式で実数解の個数を調べます。", "判別式が負なので、横軸との実数の交点はありません。"],
  ],
  conclusions: [
    "交点は(0, 6)、(2, 0)、(3, 0)です。",
    "縦軸との交点は(0, 4)、横軸との接点は(−2, 0)です。",
    "縦軸との交点は(0, 5)で、横軸との実数の交点はありません。",
  ],
  tipsTitle: "ヒント",
  tips: [
    "縦軸との交点は入力を0にして求め、第1座標は必ず0です。",
    "横軸との交点は関数を0とする解から求め、第2座標は0です。",
    "解の値だけでなく、交点の座標全体を書きましょう。",
    "判別式が正、0、負なら、実数の交点はそれぞれ2つ、1つ、0個です。",
    "求めた座標を関数に代入して確かめます。",
  ],
  closing: "よくできました！式とグラフから交点を読み取れるようになりましたね。解が横方向の位置を示し、縦座標は0になります！",
};

const zhCN: T = {
  title: "二次函数与坐标轴的交点",
  subtitle: "高中 · 二次函数 · 坐标轴交点",
  greeting: "嗨，Numatik伙伴们！",
  intro: "坐标轴交点能帮助我们读出函数的初始值和根。我们将学习求图像与竖轴、水平轴的交点，并观察判别式如何决定交点个数。",
  summaryTitle: "核心要点",
  summary: "令输入为零即可求与竖轴的交点。令函数值为零并求根，就能找到与水平轴的交点。判别式可以判断实根的个数。",
  generalTitle: "一般形式",
  yInterceptTitle: "与竖轴的交点",
  yInterceptDescription: "令输入为零。与竖轴交点的第一个坐标总是零。",
  xInterceptTitle: "与水平轴的交点",
  xInterceptDescription: "求出使函数值为零的输入。",
  discriminantTitle: "水平轴交点的个数",
  discriminantCases: [
    "有两个不同的实根，因此有两个交点。",
    "有一个重根，图像与水平轴相切。",
    "没有实根，因此没有实数交点。",
  ],
  methodTitle: "求交点的步骤",
  methodSteps: [
    "写出函数的一般形式，并确定系数。",
    "令输入为零，求与竖轴的交点。",
    "令函数等于零，求与水平轴的交点。",
    "解方程；必要时用判别式判断根的类型。",
    "把根写成交点坐标，并代入检查。",
  ],
  interactiveTitle: "交点实验室",
  interactiveIntro: "调整系数并观察图像交点。黄色点表示与竖轴的交点，彩色点表示水平轴上的根。",
  coefficientA: "二次项系数",
  coefficientB: "一次项系数",
  coefficientC: "常数项",
  functionLabel: "当前函数",
  discriminantLabel: "判别式",
  yInterceptLabel: "与竖轴的交点",
  xInterceptLabel: "与水平轴的交点",
  twoRootsStatus: "与水平轴有两个实数交点。",
  oneRootStatus: "与水平轴有一个切点。",
  noRootsStatus: "与水平轴没有实数交点。",
  graphAria: "交互式抛物线图显示与竖轴的交点及水平轴上的实根。",
  animate: "播放动画",
  pause: "暂停动画",
  examplesTitle: "分级例题",
  question: "题目",
  solution: "解题过程",
  result: "结论",
  difficulty: ["简单", "中等", "困难"],
  prompts: [
    "求函数图像与两条坐标轴的交点。",
    "求与两条坐标轴的交点，并说明图像为何只与水平轴相切一次。",
    "求与竖轴的交点，并判断是否有与水平轴的实数交点。",
  ],
  stepTexts: [
    ["令输入为零，求与竖轴的交点。", "令函数等于零，求水平轴交点。", "将二次方程因式分解。", "把每个根写成水平轴上的坐标。"],
    ["令输入为零，求与竖轴的交点。", "列方程求根。", "识别完全平方形式。", "重根表示图像与水平轴只有一个切点。", "把切点写成坐标。"],
    ["令输入为零，求与竖轴的交点。", "列出求水平轴交点的方程。", "用判别式判断实根个数。", "判别式为负，说明没有与水平轴的实数交点。"],
  ],
  conclusions: [
    "交点为(0, 6)、(2, 0)和(3, 0)。",
    "图像与竖轴交于(0, 4)，与水平轴相切于(−2, 0)。",
    "与竖轴的交点为(0, 5)；没有与水平轴的实数交点。",
  ],
  tipsTitle: "技巧提示",
  tips: [
    "求竖轴交点时令输入为零，其第一个坐标总是零。",
    "求水平轴交点时解函数等于零的方程，其第二个坐标为零。",
    "不要只写根的数值，要写出完整的交点坐标。",
    "判别式为正、零、负时，实数交点分别有两个、一个、零个。",
    "把求出的坐标代入函数进行验证。",
  ],
  closing: "做得好！现在你能从方程和图像中找到交点了。根表示水平位置，而交点的纵坐标为零！",
};

const ru: T = {
  title: "Пересечения квадратичной функции с осями",
  subtitle: "Старшая школа · Квадратичная функция · Пересечения с осями",
  greeting: "Привет, друзья Numatik!",
  intro: "Точки пересечения с осями помогают читать график: они показывают начальное значение и корни функции. Научимся находить пересечения с вертикальной и горизонтальной осями и выясним, как дискриминант определяет их количество.",
  summaryTitle: "Главная идея",
  summary: "Чтобы найти пересечение с вертикальной осью, подставьте нулевое значение аргумента. Для пересечений с горизонтальной осью найдите корни, приравняв функцию к нулю. Дискриминант показывает число действительных корней.",
  generalTitle: "Общий вид",
  yInterceptTitle: "Пересечение с вертикальной осью",
  yInterceptDescription: "Подставьте ноль вместо аргумента. Первая координата этой точки всегда равна нулю.",
  xInterceptTitle: "Пересечения с горизонтальной осью",
  xInterceptDescription: "Найдите значения аргумента, при которых функция равна нулю.",
  discriminantTitle: "Число пересечений с горизонтальной осью",
  discriminantCases: [
    "Два пересечения, так как есть два различных действительных корня.",
    "Одно касание, так как есть кратный действительный корень.",
    "Действительных пересечений нет, так как нет действительных корней.",
  ],
  methodTitle: "Как найти точки пересечения",
  methodSteps: [
    "Запишите функцию в общем виде и определите её коэффициенты.",
    "Подставьте ноль вместо аргумента, чтобы найти пересечение с вертикальной осью.",
    "Приравняйте функцию к нулю для поиска пересечений с горизонтальной осью.",
    "Решите уравнение и при необходимости определите тип корней по дискриминанту.",
    "Запишите корни как координаты точек пересечения и проверьте ответ.",
  ],
  interactiveTitle: "Студия пересечений",
  interactiveIntro: "Меняйте коэффициенты и наблюдайте за пересечениями графика. Жёлтая точка отмечает пересечение с вертикальной осью, цветные точки — корни на горизонтальной оси.",
  coefficientA: "Квадратичный коэффициент",
  coefficientB: "Линейный коэффициент",
  coefficientC: "Свободный член",
  functionLabel: "Текущая функция",
  discriminantLabel: "Дискриминант",
  yInterceptLabel: "Пересечение с вертикальной осью",
  xInterceptLabel: "Пересечения с горизонтальной осью",
  twoRootsStatus: "Есть два действительных пересечения с горизонтальной осью.",
  oneRootStatus: "Есть одно касание горизонтальной оси.",
  noRootsStatus: "Действительных пересечений с горизонтальной осью нет.",
  graphAria: "Интерактивная парабола показывает пересечение с вертикальной осью и действительные корни на горизонтальной оси.",
  animate: "Запустить анимацию",
  pause: "Приостановить анимацию",
  examplesTitle: "Примеры по шагам",
  question: "Задача",
  solution: "Решение",
  result: "Вывод",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  prompts: [
    "Найдите точки пересечения функции с обеими осями.",
    "Найдите пересечения с обеими осями и объясните, почему график касается горизонтальной оси только один раз.",
    "Найдите пересечение с вертикальной осью и проверьте, есть ли действительные пересечения с горизонтальной осью.",
  ],
  stepTexts: [
    ["Подставьте ноль вместо аргумента, чтобы найти пересечение с вертикальной осью.", "Приравняйте функцию к нулю для поиска горизонтальных пересечений.", "Разложите квадратное уравнение на множители.", "Запишите каждый корень как координату на горизонтальной оси."],
    ["Подставьте ноль вместо аргумента, чтобы найти пересечение с вертикальной осью.", "Составьте уравнение для нахождения корней.", "Распознайте полный квадрат.", "Кратный корень означает одно касание горизонтальной оси.", "Запишите точку касания координатами."],
    ["Подставьте ноль вместо аргумента для пересечения с вертикальной осью.", "Составьте уравнение для поиска пересечений с горизонтальной осью.", "Используйте дискриминант, чтобы определить число действительных корней.", "Отрицательный дискриминант означает отсутствие действительных пересечений с горизонтальной осью."],
  ],
  conclusions: [
    "Точки пересечения: (0, 6), (2, 0) и (3, 0).",
    "График пересекает вертикальную ось в точке (0, 4) и касается горизонтальной в точке (−2, 0).",
    "Пересечение с вертикальной осью — (0, 5); действительных пересечений с горизонтальной осью нет.",
  ],
  tipsTitle: "Советы и приёмы",
  tips: [
    "Для пересечения с вертикальной осью подставьте ноль; первая координата всегда будет нулевой.",
    "Для пересечения с горизонтальной осью решите уравнение с нулём справа; вторая координата равна нулю.",
    "Не путайте значение корня с полной координатой точки пересечения.",
    "Положительный, нулевой или отрицательный дискриминант даёт два, одно или ни одного действительного пересечения.",
    "Подставьте найденные координаты в функцию для проверки.",
  ],
  closing: "Отлично! Теперь вы умеете находить пересечения по формуле и графику. Корень задаёт горизонтальную координату, а вертикальная координата точки равна нулю!",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const problemMath = [
  String.raw`f(x)=x^2-5x+6`,
  String.raw`f(x)=x^2+4x+4`,
  String.raw`f(x)=2x^2-4x+5`,
];

const workedMath = [
  [
    String.raw`f(0)=6\Rightarrow(0,6)`,
    String.raw`f(x)=0`,
    String.raw`x^2-5x+6=(x-2)(x-3)=0`,
    String.raw`x=2\lor x=3\Rightarrow(2,0),\ (3,0)`,
  ],
  [
    String.raw`f(0)=4\Rightarrow(0,4)`,
    String.raw`x^2+4x+4=0`,
    String.raw`(x+2)^2=0`,
    String.raw`x=-2`,
    String.raw`(-2,0)`,
  ],
  [
    String.raw`f(0)=5\Rightarrow(0,5)`,
    String.raw`2x^2-4x+5=0`,
    String.raw`\Delta=(-4)^2-4(2)(5)=16-40=-24`,
    String.raw`\Delta<0`,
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

const InterceptsGraph = ({ a, b, c, t, playing }: { a: number; b: number; c: number; t: T; playing: boolean }) => {
  const discriminant = b * b - 4 * a * c;
  const roots = discriminant < 0
    ? []
    : discriminant === 0
      ? [-b / (2 * a)]
      : [(-b - Math.sqrt(discriminant)) / (2 * a), (-b + Math.sqrt(discriminant)) / (2 * a)];
  const samples = Array.from({ length: 41 }, (_, index) => -5 + index * 0.25);
  const values = samples.map((x) => a * x * x + b * x + c);
  const scale = Math.max(4, ...values.map(Math.abs), Math.abs(c)) * 1.12;
  const xPosition = (x: number) => 38 + ((x + 5) / 10) * 444;
  const yPosition = (y: number) => 92 - (y / scale) * 68;
  const path = samples.map((x, index) => `${index === 0 ? "M" : "L"}${xPosition(x).toFixed(1)} ${yPosition(values[index]).toFixed(1)}`).join(" ");

  return (
    <svg viewBox="0 0 520 180" role="img" aria-label={t.graphAria} className={`mx-auto block h-auto w-full max-w-2xl ${playing ? "quadratic-intercepts-playing" : ""}`}>
      <defs><linearGradient id="quadratic-intercepts-curve" x1="0" x2="1"><stop stopColor="#22d3ee" /><stop offset=".55" stopColor="#a78bfa" /><stop offset="1" stopColor="#f472b6" /></linearGradient></defs>
      <line x1="30" y1={yPosition(0)} x2="490" y2={yPosition(0)} stroke="#94a3b8" strokeWidth="2" />
      <path d={`M490 ${yPosition(0)}l-10-6v12z`} fill="#cbd5e1" />
      <line x1={xPosition(0)} y1="18" x2={xPosition(0)} y2="162" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 5" />
      <path d={path} fill="none" stroke="url(#quadratic-intercepts-curve)" strokeWidth="4" strokeLinecap="round" />
      {roots.filter((root) => root >= -5 && root <= 5).map((root, index) => (
        <g key={`${root}-${index}`} className={`intercept-root intercept-root-${index}`}>
          <circle cx={xPosition(root)} cy={yPosition(0)} r="7" fill={index === 0 ? "#22d3ee" : "#f472b6"} stroke="#fff" strokeWidth="2" />
        </g>
      ))}
      <g className="intercept-y-point">
        <circle cx={xPosition(0)} cy={yPosition(c)} r="7" fill="#fbbf24" stroke="#fff" strokeWidth="2" />
      </g>
      <text x="480" y={yPosition(0) + 20} fill="#cbd5e1" fontSize="12">x</text>
      <text x={xPosition(0) + 7} y="28" fill="#cbd5e1" fontSize="12">y</text>
    </svg>
  );
};

const SmaTitikPotongFungsiKuadratPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [coefficients, setCoefficients] = useState({ a: 1, b: -4, c: 3 });
  const [playing, setPlaying] = useState(false);
  const { a, b, c } = coefficients;
  const discriminant = b * b - 4 * a * c;
  const roots = discriminant < 0
    ? []
    : discriminant === 0
      ? [-b / (2 * a)]
      : [(-b - Math.sqrt(discriminant)) / (2 * a), (-b + Math.sqrt(discriminant)) / (2 * a)];
  const status = discriminant > 0 ? t.twoRootsStatus : discriminant === 0 ? t.oneRootStatus : t.noRootsStatus;
  const updateCoefficient = (key: "a" | "b" | "c", value: number) => {
    setCoefficients((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes intercept-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}
        @keyframes intercept-glow{0%,100%{filter:drop-shadow(0 0 2px rgba(34,211,238,.15))}50%{filter:drop-shadow(0 0 12px rgba(244,114,182,.7))}}
        .quadratic-intercepts-playing .intercept-root{transform-box:fill-box;transform-origin:center;animation:intercept-pulse 1.1s ease-in-out infinite,intercept-glow 1.8s ease-in-out infinite}
        .quadratic-intercepts-playing .intercept-root-1{animation-delay:.2s}
        .quadratic-intercepts-playing .intercept-y-point{transform-box:fill-box;transform-origin:center;animation:intercept-pulse 1.4s ease-in-out infinite}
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
            <EquationCard math={String.raw`f(x)=ax^2+bx+c,\qquad a\ne0`} />
          </article>
          <article className="rounded-[2rem] border border-violet-300/20 bg-violet-300/[.055] p-5 sm:p-7">
            <h2 className="font-display text-xl font-black text-violet-100">{t.yInterceptTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">{t.yInterceptDescription}</p>
            <div className="my-3"><EquationCard math={String.raw`f(0)=c\Rightarrow(0,c)`} tone="amber" /></div>
            <h2 className="mt-5 font-display text-xl font-black text-violet-100">{t.xInterceptTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">{t.xInterceptDescription}</p>
            <div className="my-3"><EquationCard math={String.raw`f(x)=0\Rightarrow(x,0)`} tone="green" /></div>
          </article>
        </section>

        <section className="rounded-[1.5rem] border border-amber-300/20 bg-amber-300/[.045] p-5 sm:p-7">
          <h2 className="font-display text-xl font-black text-amber-100">{t.discriminantTitle}</h2>
          <div className="my-3 max-w-sm"><EquationCard math={String.raw`\Delta=b^2-4ac`} tone="amber" /></div>
          <div className="grid gap-3 md:grid-cols-3">
            {t.discriminantCases.map((item, index) => (
              <div key={item} className="grid grid-cols-[auto_1fr] items-center gap-3 rounded-xl border border-white/10 bg-slate-950/45 px-3 py-2 text-sm text-slate-200">
                <BlockMath math={[String.raw`\Delta>0`, String.raw`\Delta=0`, String.raw`\Delta<0`][index]} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-orange-300/20 bg-orange-300/[.045] p-5 sm:p-7">
          <h2 className="font-display text-xl font-black text-orange-100">{t.methodTitle}</h2>
          <ol className="mt-4 grid gap-3 md:grid-cols-2">
            {t.methodSteps.map((step, index) => (
              <li key={step} className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/45 p-3 text-sm leading-6 text-slate-200">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-orange-300/15 font-black text-orange-100">{index + 1}</span>{step}
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-[2rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5 sm:p-7">
          <div className="grid items-center gap-6 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[.18em] text-fuchsia-200">{t.interactiveTitle}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{t.interactiveIntro}</p>
              <div className="mt-5 space-y-4">
                <label className="block text-sm font-semibold text-slate-100">
                  {t.coefficientA}: <strong className="text-fuchsia-200">{a}</strong>
                  <select value={a} onChange={(event) => updateCoefficient("a", Number(event.target.value))} aria-label={t.coefficientA} className="mt-2 w-full rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-slate-100">
                    {[-2, -1, 1, 2].map((value) => <option key={value} value={value}>{value}</option>)}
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
              <InterceptsGraph a={a} b={b} c={c} t={t} playing={playing} />
              <p className="mt-2 text-xs font-black uppercase tracking-wider text-cyan-100">{t.functionLabel}</p>
              <EquationCard math={formatFunction(a, b, c)} tone="amber" />
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.discriminantLabel}</p><EquationCard math={String.raw`\Delta=${discriminant}`} /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.yInterceptLabel}</p><EquationCard math={String.raw`(0,${c})`} tone="green" /></div>
              </div>
              <p className="mt-3 text-xs font-black uppercase tracking-wider text-cyan-100">{t.xInterceptLabel}</p>
              <EquationCard math={roots.length === 0 ? String.raw`\varnothing` : roots.length === 1 ? String.raw`\left(${formatValue(roots[0], language)},0\right)` : String.raw`\left(${formatValue(roots[0], language)},0\right),\ \left(${formatValue(roots[1], language)},0\right)`} />
              <p className={`mt-3 rounded-xl px-3 py-2 text-center text-sm font-bold ${discriminant > 0 ? "bg-emerald-400/10 text-emerald-100" : discriminant === 0 ? "bg-amber-400/10 text-amber-100" : "bg-rose-400/10 text-rose-100"}`}>{status}</p>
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

export default SmaTitikPotongFungsiKuadratPage;
