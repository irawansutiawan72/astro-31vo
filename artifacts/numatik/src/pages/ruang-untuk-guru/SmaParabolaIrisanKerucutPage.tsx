import { useEffect, useState } from "react";
import { BlockMath, InlineMath } from "react-katex";
import { useReducedMotion } from "framer-motion";
import { Check, Lightbulb, Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

const id = {
  title: "Parabola",
  badge: "Buku Animasi Matematika · SMA · Irisan Kerucut",
  greeting: "Hai, penjelajah kurva!",
  intro: "Parabola bukan sekadar lengkungan yang sering muncul di soal. Bentuk ini lahir saat sebuah bidang memotong kerucut dengan arah khusus, dan setiap titiknya punya jarak yang sama ke fokus dan direktriks. Yuk, bongkar bentuk, sifat, dan kegunaannya!",
  goal: "Setelah belajar, kamu dapat mengenali persamaan parabola, menentukan unsur-unsurnya, melengkapkan kuadrat, dan menyusun persamaan garis singgung.",
  keyIdeaTitle: "Ringkasan intisari",
  keyIdea: "Parabola adalah himpunan titik yang jaraknya ke satu titik tetap (fokus) sama dengan jaraknya ke satu garis tetap (direktriks). Parameter p mengatur jarak puncak ke fokus sekaligus arah buka parabola.",
  formulaTitle: "Dua bentuk baku",
  vertical: "Sumbu simetri vertikal",
  horizontal: "Sumbu simetri horizontal",
  vertexLabel: "Puncak",
  focusLabel: "Fokus",
  directrixLabel: "Direktriks",
  axisLabel: "Sumbu simetri",
  latusLabel: "Panjang latus rectum",
  lessonTitle: "Jelajahi konsep dan contoh",
  problem: "Soal",
  solution: "Pembahasan langkah demi langkah",
  answer: "Kesimpulan",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  lessons: [
    {
      title: "Bentuk baku, puncak, dan arah buka",
      summary: "Bentuk baku memperlihatkan puncak dan arah sumbu simetri. Bentuk pertama berlaku untuk sumbu vertikal, sedangkan bentuk kedua untuk sumbu horizontal. Pada sumbu vertikal, parameter positif membuka parabola ke atas dan negatif ke bawah; pada sumbu horizontal, positif membuka ke kanan dan negatif ke kiri.",
      task: "Gunakan bentuk baku untuk menulis persamaan atau membaca puncak, parameter, dan sumbu simetri.",
    },
    {
      title: "Fokus, direktriks, dan latus rectum",
      summary: "Fokus berada pada sumbu simetri dan berjarak sama dari puncak seperti direktriks di sisi sebaliknya. Tali busur yang melalui fokus dan tegak lurus sumbu simetri disebut latus rectum; panjangnya empat kali jarak fokus ke puncak.",
      task: "Tentukan unsur parabola dari persamaannya, atau susun persamaannya dari informasi fokus dan direktriks.",
    },
    {
      title: "Melengkapkan kuadrat dari bentuk umum",
      summary: "Persamaan yang memuat satu variabel kuadrat dapat diubah ke bentuk baku dengan melengkapkan kuadrat sempurna. Kelompokkan suku kuadrat sejenis, keluarkan koefisiennya, lalu tambahkan dan kurangi kuadrat setengah koefisien linear.",
      task: "Ubah persamaan menjadi bentuk baku, kemudian baca puncak, fokus, dan direktriksnya.",
    },
    {
      title: "Garis singgung dan model lintasan",
      summary: "Garis singgung menyentuh parabola di satu titik dan kemiringannya mengikuti arah kurva pada titik itu. Bentuk parabola juga cocok untuk memodelkan lintasan benda yang bergerak, misalnya bola yang melambung.",
      task: "Cari persamaan garis singgung atau tafsirkan puncak dan titik potong pada model parabola.",
    },
  ],
  labTitle: "Studio potong kerucut",
  labIntro: "Ubah kemiringan bidang potong. Saat bidang sejajar dengan salah satu garis pembentuk kerucut, jejak irisan berubah menjadi parabola!",
  angleLabel: "Kemiringan bidang potong",
  reset: "Atur ulang",
  play: "Mainkan animasi",
  pause: "Jeda",
  cutCircle: "Lingkaran",
  cutEllipse: "Elips",
  cutParabola: "Parabola",
  cutHyperbola: "Hiperbola",
  generatorNote: "Ilustrasi ini menggunakan sudut garis pembentuk kerucut tersebut.",
  coneSvgLabel: "Animasi kerucut ganda yang dipotong bidang dengan kemiringan yang dapat diatur.",
  graphTitle: "Bengkel grafik parabola",
  graphIntro: "Geser puncak dan ubah p untuk mengamati pergeseran parabola, fokus, serta direktriksnya.",
  horizontalShift: "Pergeseran mendatar h",
  verticalShift: "Pergeseran tegak k",
  focalParameter: "Parameter p",
  openUp: "Buka ke atas",
  openDown: "Buka ke bawah",
  graphSvgLabel: "Grafik parabola yang menunjukkan puncak, fokus, dan direktriks.",
  tipsTitle: "Tips dan trik cepat",
  tips: [
    "Ingat pola “variabel kuadrat = 4p × variabel linear”: yang dikuadratkan menunjukkan arah sumbu simetri.",
    "Tanda p positif berarti fokus berada di arah positif sumbu; tanda negatif berarti arah sebaliknya.",
    "Jarak fokus dari puncak adalah |p|, tetapi koefisien pada bentuk baku selalu 4p.",
    "Saat melengkapkan kuadrat, separuh koefisien linear dikuadratkan. Jangan lupa menyeimbangkan ruas persamaan.",
    "Cek cepat persamaan: parabola hanya punya satu variabel yang berpangkat dua.",
  ],
  closing: "Mantap! Sekarang kamu bisa membaca parabola dari persamaan, geometri, maupun lintasan yang dibentuknya.",
  motionNote: "Animasi otomatis dijeda sesuai preferensi perangkat; kemiringan tetap bisa diubah dengan penggeser.",
};
type Copy = typeof id;

const en: Copy = {
  title: "Parabolas",
  badge: "Animated Mathematics Book · High School · Conic Sections",
  greeting: "Hello, curve explorers!",
  intro: "A parabola is more than a familiar curve in a problem. It appears when a plane cuts a cone in a special direction, and every point on it is equally distant from a fixed point called the focus and a fixed line called the directrix. Let’s explore its equations, features, and uses!",
  goal: "By the end, you can recognize a parabola’s equation, find its features, complete the square, and write a tangent line equation.",
  keyIdeaTitle: "Key idea",
  keyIdea: "A parabola is the set of points whose distance from a fixed point (the focus) equals their distance from a fixed line (the directrix). The parameter p determines the focus-to-vertex distance and the opening direction.",
  formulaTitle: "Two standard forms",
  vertical: "Vertical axis of symmetry",
  horizontal: "Horizontal axis of symmetry",
  vertexLabel: "Vertex",
  focusLabel: "Focus",
  directrixLabel: "Directrix",
  axisLabel: "Axis of symmetry",
  latusLabel: "Latus rectum length",
  lessonTitle: "Explore the ideas and examples",
  problem: "Problem",
  solution: "Step-by-step solution",
  answer: "Conclusion",
  difficulty: ["Easy", "Medium", "Hard"],
  lessons: [
    { title: "Standard forms, vertex, and opening", summary: "The standard form reveals the vertex and axis of symmetry. The first form applies to a vertical axis, and the second to a horizontal axis. On a vertical axis, a positive parameter opens upward and a negative one downward; on a horizontal axis, positive opens right and negative left.", task: "Use the standard form to write an equation or identify the vertex, parameter, and axis of symmetry." },
    { title: "Focus, directrix, and latus rectum", summary: "The focus lies on the axis of symmetry, as far from the vertex as the directrix on the opposite side. The chord through the focus and perpendicular to the axis is the latus rectum; its length is four times the focus-to-vertex distance.", task: "Find a parabola’s features from its equation, or build its equation from the focus and directrix." },
    { title: "Completing the square from general form", summary: "An equation with a squared variable can be converted to standard form by completing the square. Group like terms, factor out the quadratic coefficient, then add and subtract the square of half the linear coefficient.", task: "Convert the equation to standard form, then identify its vertex, focus, and directrix." },
    { title: "Tangents and trajectory models", summary: "A tangent touches a parabola at one point, and its slope follows the curve’s direction there. Parabolas also model moving objects’ paths, such as a ball in flight.", task: "Find a tangent-line equation or interpret the vertex and intercepts of a parabolic model." },
  ],
  labTitle: "Cone-cutting studio",
  labIntro: "Change the cutting plane’s tilt. When the plane runs parallel to a generator of the cone, its intersection becomes a parabola!",
  angleLabel: "Cutting plane tilt",
  reset: "Reset",
  play: "Play animation",
  pause: "Pause",
  cutCircle: "Circle",
  cutEllipse: "Ellipse",
  cutParabola: "Parabola",
  cutHyperbola: "Hyperbola",
  generatorNote: "This illustration uses the cone generator’s angle.",
  coneSvgLabel: "An animated double cone cut by a plane whose tilt can be adjusted.",
  graphTitle: "Parabola graph workshop",
  graphIntro: "Move the vertex and change p to observe how the parabola, focus, and directrix shift.",
  horizontalShift: "Horizontal shift h",
  verticalShift: "Vertical shift k",
  focalParameter: "Parameter p",
  openUp: "Open upward",
  openDown: "Open downward",
  graphSvgLabel: "A parabola graph showing its vertex, focus, and directrix.",
  tipsTitle: "Quick tips and tricks",
  tips: [
    "Remember the pattern “squared variable = 4p × linear variable”: the squared variable reveals the axis direction.",
    "Positive p places the focus along the positive axis direction; negative p points the other way.",
    "The focus-to-vertex distance is |p|, while the standard-form coefficient is 4p.",
    "When completing the square, square half the linear coefficient. Balance both sides of the equation.",
    "Quick check: a parabola has only one variable raised to the second power.",
  ],
  closing: "Great work! You can now read a parabola from its equation, geometry, or the path it traces.",
  motionNote: "Automatic animation is paused to respect your device preference; you can still adjust the plane tilt.",
};
const msMY: Copy = {
  title: "Parabola",
  badge: "Buku Animasi Matematik · Sekolah Menengah · Keratan Kon",
  greeting: "Hai, peneroka lengkung!",
  intro: "Parabola bukan sekadar lengkung yang sering muncul dalam soalan. Bentuk ini terhasil apabila satah memotong kon pada arah tertentu, dan setiap titiknya mempunyai jarak yang sama daripada fokus dan direktriks. Mari terokai persamaan, ciri dan kegunaannya!",
  goal: "Selepas belajar, kamu boleh mengenal pasti persamaan parabola, menentukan ciri-cirinya, melengkapkan kuasa dua dan membina persamaan garis tangen.",
  keyIdeaTitle: "Inti pati",
  keyIdea: "Parabola ialah himpunan titik yang jaraknya daripada satu titik tetap (fokus) sama dengan jaraknya daripada satu garis tetap (direktriks). Parameter p menentukan jarak puncak ke fokus serta arah buka parabola.",
  formulaTitle: "Dua bentuk piawai",
  vertical: "Paksi simetri menegak",
  horizontal: "Paksi simetri mengufuk",
  vertexLabel: "Puncak",
  focusLabel: "Fokus",
  directrixLabel: "Direktriks",
  axisLabel: "Paksi simetri",
  latusLabel: "Panjang latus rectum",
  lessonTitle: "Terokai konsep dan contoh",
  problem: "Soalan",
  solution: "Penyelesaian langkah demi langkah",
  answer: "Kesimpulan",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  lessons: [
    { title: "Bentuk piawai, puncak dan arah buka", summary: "Bentuk piawai menunjukkan puncak dan paksi simetri. Bentuk pertama digunakan untuk paksi menegak, manakala bentuk kedua untuk paksi mengufuk. Pada paksi menegak, parameter positif membuka parabola ke atas dan negatif ke bawah; pada paksi mengufuk, positif ke kanan dan negatif ke kiri.", task: "Gunakan bentuk piawai untuk menulis persamaan atau mengenal pasti puncak, parameter dan paksi simetri." },
    { title: "Fokus, direktriks dan latus rectum", summary: "Fokus terletak pada paksi simetri dan jaraknya dari puncak sama dengan jarak direktriks di sebelah bertentangan. Perentas melalui fokus yang berserenjang dengan paksi simetri dinamakan latus rectum; panjangnya empat kali jarak fokus ke puncak.", task: "Tentukan ciri parabola daripada persamaannya atau bina persamaan daripada fokus dan direktriks." },
    { title: "Melengkapkan kuasa dua daripada bentuk umum", summary: "Persamaan yang mengandungi satu pemboleh ubah kuasa dua boleh ditukar kepada bentuk piawai dengan melengkapkan kuasa dua sempurna. Kumpulkan sebutan sejenis, keluarkan pekali kuasa dua, kemudian tambah dan tolak kuasa dua separuh pekali linear.", task: "Tukarkan persamaan kepada bentuk piawai, kemudian kenal pasti puncak, fokus dan direktriks." },
    { title: "Garis tangen dan model lintasan", summary: "Garis tangen menyentuh parabola pada satu titik dan kecerunannya mengikut arah lengkung pada titik itu. Parabola juga sesuai untuk memodelkan laluan objek yang bergerak, seperti bola yang dilambungkan.", task: "Cari persamaan garis tangen atau tafsirkan puncak dan pintasan model parabola." },
  ],
  labTitle: "Studio potongan kon",
  labIntro: "Ubah kecondongan satah pemotong. Apabila satah selari dengan salah satu garis pembentuk kon, keratan yang terhasil ialah parabola!",
  angleLabel: "Kecondongan satah pemotong",
  reset: "Tetapkan semula",
  play: "Mainkan animasi",
  pause: "Jeda",
  cutCircle: "Bulatan",
  cutEllipse: "Elips",
  cutParabola: "Parabola",
  cutHyperbola: "Hiperbola",
  generatorNote: "Ilustrasi ini menggunakan sudut garis pembentuk kon tersebut.",
  coneSvgLabel: "Animasi kon berganda yang dipotong oleh satah dengan kecondongan boleh laras.",
  graphTitle: "Bengkel graf parabola",
  graphIntro: "Gerakkan puncak dan ubah p untuk melihat perubahan pada parabola, fokus dan direktriks.",
  horizontalShift: "Anjakan mengufuk h",
  verticalShift: "Anjakan menegak k",
  focalParameter: "Parameter p",
  openUp: "Buka ke atas",
  openDown: "Buka ke bawah",
  graphSvgLabel: "Graf parabola yang menunjukkan puncak, fokus dan direktriks.",
  tipsTitle: "Petua dan helah pantas",
  tips: [
    "Ingat pola “pemboleh ubah kuasa dua = 4p × pemboleh ubah linear”: pemboleh ubah kuasa dua menunjukkan arah paksi simetri.",
    "Tanda p positif meletakkan fokus pada arah positif paksi; tanda negatif menunjukkan arah sebaliknya.",
    "Jarak fokus daripada puncak ialah |p|, tetapi pekali dalam bentuk piawai sentiasa 4p.",
    "Semasa melengkapkan kuasa dua, kuasa duakan separuh pekali linear. Seimbangkan kedua-dua belah persamaan.",
    "Semakan pantas: parabola hanya mempunyai satu pemboleh ubah berpangkat dua.",
  ],
  closing: "Syabas! Kini kamu boleh memahami parabola melalui persamaan, geometri atau lintasan yang dibentuknya.",
  motionNote: "Animasi automatik dijeda mengikut keutamaan peranti; kecondongan masih boleh diubah menggunakan peluncur.",
};
const ja: Copy = {
  title: "放物線",
  badge: "アニメーション数学 · 高校 · 円錐曲線",
  greeting: "曲線を探検しよう！",
  intro: "放物線は、問題によく登場する曲線というだけではありません。円錐を特別な向きの平面で切ると現れ、曲線上の各点は焦点と準線から等距離にあります。式や性質、活用法を楽しく探りましょう！",
  goal: "学習後は、放物線の式を見分け、各要素を求め、平方完成し、接線の式を作れるようになります。",
  keyIdeaTitle: "大切な考え方",
  keyIdea: "放物線は、固定された点（焦点）と固定された直線（準線）からの距離が等しい点の集まりです。パラメーター p は頂点から焦点までの距離と開く向きを決めます。",
  formulaTitle: "二つの標準形",
  vertical: "対称軸が垂直",
  horizontal: "対称軸が水平",
  vertexLabel: "頂点",
  focusLabel: "焦点",
  directrixLabel: "準線",
  axisLabel: "対称軸",
  latusLabel: "通径の長さ",
  lessonTitle: "概念と例題を見てみよう",
  problem: "問題",
  solution: "解き方",
  answer: "結論",
  difficulty: ["基本", "標準", "発展"],
  lessons: [
    { title: "標準形・頂点・開く向き", summary: "標準形から頂点と対称軸が分かります。最初の形は垂直な対称軸、二つ目の形は水平な対称軸に使います。垂直軸ではパラメーターが正なら上向き、負なら下向きに開きます。水平軸では正なら右向き、負なら左向きです。", task: "標準形を使って式を作るか、頂点・パラメーター・対称軸を読み取りましょう。" },
    { title: "焦点・準線・通径", summary: "焦点は対称軸上にあり、頂点からの距離は反対側にある準線までの距離と等しくなります。焦点を通り対称軸に垂直な弦を通径といい、その長さは焦点から頂点までの距離の4倍です。", task: "式から放物線の要素を求めるか、焦点と準線から式を作りましょう。" },
    { title: "一般形から平方完成", summary: "一方の変数だけが二乗されている式は、平方完成で標準形にできます。同じ種類の項をまとめ、二次の係数をくくり、一次係数の半分の二乗を足して引きます。", task: "式を標準形に直し、頂点・焦点・準線を読み取りましょう。" },
    { title: "接線と軌道モデル", summary: "接線は放物線に一点で接し、その傾きはその点での曲線の向きを表します。放物線は、飛んでいるボールのような物体の軌道モデルにも使えます。", task: "接線の式を求めるか、放物線モデルの頂点と交点を読み取りましょう。" },
  ],
  labTitle: "円錐カットスタジオ",
  labIntro: "切断面の傾きを変えてみよう。円錐の母線と平行になると、切り口は放物線になります！",
  angleLabel: "切断面の傾き",
  reset: "リセット",
  play: "アニメーション再生",
  pause: "一時停止",
  cutCircle: "円",
  cutEllipse: "楕円",
  cutParabola: "放物線",
  cutHyperbola: "双曲線",
  generatorNote: "この図では円錐の母線の傾きを使っています。",
  coneSvgLabel: "傾きを調整できる平面で切断される二重円錐のアニメーション。",
  graphTitle: "放物線グラフ工房",
  graphIntro: "頂点を動かし、p を変えて、放物線・焦点・準線の動きを観察しましょう。",
  horizontalShift: "水平方向の移動 h",
  verticalShift: "垂直方向の移動 k",
  focalParameter: "パラメーター p",
  openUp: "上に開く",
  openDown: "下に開く",
  graphSvgLabel: "頂点・焦点・準線を示す放物線のグラフ。",
  tipsTitle: "すばやく解くコツ",
  tips: [
    "「二乗の変数 = 4p × 一次の変数」と覚えよう。二乗される変数から対称軸の向きが分かります。",
    "p が正なら焦点は軸の正方向、負なら反対方向にあります。",
    "焦点と頂点の距離は |p|、標準形の係数は 4p です。",
    "平方完成では一次係数の半分を二乗し、式の両辺のつり合いを保ちましょう。",
    "確認ポイント：放物線では二乗される変数は一つだけです。",
  ],
  closing: "よくできました！式や図形、物体の軌道から放物線を読み取れるようになりましたね。",
  motionNote: "端末の設定に合わせて自動アニメーションを停止しています。スライダーで傾きを調整できます。",
};
const zhCN: Copy = {
  title: "抛物线",
  badge: "数学动画书 · 高中 · 圆锥曲线",
  greeting: "曲线探索开始啦！",
  intro: "抛物线不只是题目里常见的一条曲线。用特定方向的平面切割圆锥，就会得到抛物线；曲线上每一点到焦点和准线的距离都相等。一起探索它的方程、性质和应用吧！",
  goal: "学完后，你将能够识别抛物线方程、求出各要素、配方，并写出切线方程。",
  keyIdeaTitle: "核心概念",
  keyIdea: "抛物线是到一个定点（焦点）和一条定直线（准线）距离相等的点的集合。参数 p 决定顶点到焦点的距离以及抛物线的开口方向。",
  formulaTitle: "两种标准形式",
  vertical: "对称轴为竖直方向",
  horizontal: "对称轴为水平方向",
  vertexLabel: "顶点",
  focusLabel: "焦点",
  directrixLabel: "准线",
  axisLabel: "对称轴",
  latusLabel: "通径长度",
  lessonTitle: "探索概念与例题",
  problem: "题目",
  solution: "逐步解答",
  answer: "结论",
  difficulty: ["简单", "中等", "困难"],
  lessons: [
    { title: "标准形式、顶点与开口方向", summary: "标准形式能直接显示顶点和对称轴。第一种形式适用于竖直对称轴，第二种适用于水平对称轴。竖直对称轴的参数为正时开口向上，为负时向下；水平对称轴的参数为正时向右，为负时向左。", task: "利用标准形式写出方程，或读出顶点、参数和对称轴。" },
    { title: "焦点、准线与通径", summary: "焦点位于对称轴上，到顶点的距离与另一侧准线的距离相同。经过焦点且垂直于对称轴的弦称为通径，长度是焦点到顶点距离的四倍。", task: "根据方程求抛物线的要素，或利用焦点和准线写出方程。" },
    { title: "一般形式配方", summary: "只含一个变量平方项的方程可以通过配方化为标准形式。合并同类项，提出二次项系数，再加上并减去一次项系数一半的平方。", task: "把方程化为标准形式，再读出顶点、焦点和准线。" },
    { title: "切线与轨迹模型", summary: "切线在一点处与抛物线相切，其斜率反映曲线在该点的方向。抛物线也适合描述运动物体的轨迹，例如飞行中的球。", task: "求切线方程，或解释抛物线模型的顶点和交点。" },
  ],
  labTitle: "圆锥切割实验室",
  labIntro: "改变切割平面的倾斜角。当平面与圆锥的一条母线平行时，截线就会变成抛物线！",
  angleLabel: "切割平面倾斜角",
  reset: "重置",
  play: "播放动画",
  pause: "暂停",
  cutCircle: "圆",
  cutEllipse: "椭圆",
  cutParabola: "抛物线",
  cutHyperbola: "双曲线",
  generatorNote: "此图使用圆锥母线的倾斜角。",
  coneSvgLabel: "可调节切割平面倾角的双圆锥动画。",
  graphTitle: "抛物线图像实验台",
  graphIntro: "移动顶点并改变 p，观察抛物线、焦点和准线的变化。",
  horizontalShift: "水平移动 h",
  verticalShift: "竖直移动 k",
  focalParameter: "参数 p",
  openUp: "向上开口",
  openDown: "向下开口",
  graphSvgLabel: "显示顶点、焦点和准线的抛物线图像。",
  tipsTitle: "快速技巧",
  tips: [
    "记住“平方变量 = 4p × 一次变量”：平方项能显示对称轴的方向。",
    "p 为正时焦点沿坐标轴正方向，p 为负时则沿相反方向。",
    "焦点到顶点的距离为 |p|，标准形式中的系数为 4p。",
    "配方时，将一次项系数的一半平方，并保持方程两边平衡。",
    "快速检查：抛物线只有一个变量带平方项。",
  ],
  closing: "太棒了！现在你能从方程、几何图形和运动轨迹中识别抛物线了。",
  motionNote: "已根据设备偏好暂停自动动画；仍可使用滑块调整倾角。",
};
const ru: Copy = {
  title: "Парабола",
  badge: "Анимированный учебник математики · Старшая школа · Конические сечения",
  greeting: "Привет, исследователи кривых!",
  intro: "Парабола — это не просто знакомая кривая из задач. Она возникает, когда плоскость пересекает конус под особым углом; каждая точка параболы равноудалена от фокуса и директрисы. Давайте изучим её уравнения, свойства и применение!",
  goal: "После занятия вы научитесь распознавать уравнение параболы, находить её элементы, выделять полный квадрат и составлять уравнение касательной.",
  keyIdeaTitle: "Главная идея",
  keyIdea: "Парабола — это множество точек, равноудалённых от фиксированной точки (фокуса) и фиксированной прямой (директрисы). Параметр p задаёт расстояние от вершины до фокуса и направление раскрытия.",
  formulaTitle: "Две канонические формы",
  vertical: "Вертикальная ось симметрии",
  horizontal: "Горизонтальная ось симметрии",
  vertexLabel: "Вершина",
  focusLabel: "Фокус",
  directrixLabel: "Директриса",
  axisLabel: "Ось симметрии",
  latusLabel: "Длина фокальной хорды",
  lessonTitle: "Изучаем понятия и примеры",
  problem: "Задача",
  solution: "Решение по шагам",
  answer: "Вывод",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  lessons: [
    { title: "Каноническая форма, вершина и направление", summary: "Каноническая форма показывает вершину и ось симметрии. Первая форма применяется для вертикальной оси, вторая — для горизонтальной. При вертикальной оси положительный параметр направляет ветви вверх, отрицательный — вниз; при горизонтальной положительный направляет их вправо, отрицательный — влево.", task: "Запишите уравнение по канонической форме или найдите вершину, параметр и ось симметрии." },
    { title: "Фокус, директриса и фокальная хорда", summary: "Фокус лежит на оси симметрии; расстояние от него до вершины равно расстоянию до директрисы с противоположной стороны. Хорда через фокус, перпендикулярная оси, называется фокальной; её длина в четыре раза больше расстояния от фокуса до вершины.", task: "Найдите элементы по уравнению или составьте уравнение по фокусу и директрисе." },
    { title: "Выделение полного квадрата", summary: "Уравнение, в котором квадрат имеет только одна переменная, можно привести к канонической форме выделением полного квадрата. Сгруппируйте подобные члены, вынесите коэффициент и добавьте с вычитанием квадрат половины линейного коэффициента.", task: "Преобразуйте уравнение к канонической форме, затем найдите вершину, фокус и директрису." },
    { title: "Касательная и модели траекторий", summary: "Касательная касается параболы в одной точке, а её наклон показывает направление кривой в этой точке. Парабола также подходит для моделирования траектории движущегося объекта, например летящего мяча.", task: "Найдите уравнение касательной или определите вершину и пересечения модели параболы." },
  ],
  labTitle: "Студия сечения конуса",
  labIntro: "Изменяйте наклон секущей плоскости. Когда плоскость параллельна образующей конуса, сечение становится параболой!",
  angleLabel: "Наклон секущей плоскости",
  reset: "Сбросить",
  play: "Запустить анимацию",
  pause: "Пауза",
  cutCircle: "Окружность",
  cutEllipse: "Эллипс",
  cutParabola: "Парабола",
  cutHyperbola: "Гипербола",
  generatorNote: "На этой схеме используется угол наклона образующей конуса.",
  coneSvgLabel: "Анимация двойного конуса с регулируемым наклоном секущей плоскости.",
  graphTitle: "Мастерская графиков параболы",
  graphIntro: "Перемещайте вершину и меняйте p, чтобы наблюдать сдвиг параболы, фокуса и директрисы.",
  horizontalShift: "Горизонтальный сдвиг h",
  verticalShift: "Вертикальный сдвиг k",
  focalParameter: "Параметр p",
  openUp: "Ветви вверх",
  openDown: "Ветви вниз",
  graphSvgLabel: "График параболы с вершиной, фокусом и директрисой.",
  tipsTitle: "Быстрые подсказки",
  tips: [
    "Запомните схему «переменная в квадрате = 4p × линейная переменная»: квадрат указывает направление оси.",
    "При положительном p фокус расположен в положительном направлении оси; при отрицательном — в обратном.",
    "Расстояние от вершины до фокуса равно |p|, а коэффициент в канонической форме — 4p.",
    "При выделении полного квадрата возведите половину линейного коэффициента в квадрат и уравновесьте обе части.",
    "Быстрая проверка: в уравнении параболы в квадрате только одна переменная.",
  ],
  closing: "Отлично! Теперь вы умеете распознавать параболу по уравнению, геометрии и траектории.",
  motionNote: "Автоматическая анимация приостановлена согласно настройкам устройства; наклон можно менять ползунком.",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, Copy>;

const examples = [
  [
    {
      question: String.raw`V(2,-1),\quad p=2`,
      steps: [      String.raw`(x-h)^2=4p(y-k)`, String.raw`(x-2)^2=4(2)\bigl(y-(-1)\bigr)`],
      result: String.raw`(x-2)^2=8(y+1)`,
    },
    {
      question: String.raw`(y+3)^2=-12(x-1)`,
      steps: [String.raw`(y-k)^2=4p(x-h)`, String.raw`h=1,\quad k=-3,\quad 4p=-12\Rightarrow p=-3`, String.raw`y=-3`],
      result: String.raw`V(1,-3),\quad p=-3,\quad p<0`,
    },
    {
      question: String.raw`F(4,1),\quad d:y=-3`,
      steps: [String.raw`k=\frac{1+(-3)}2=-1,\quad h=4`, String.raw`p=1-(-1)=2`, String.raw`(x-h)^2=4p(y-k)`],
      result: String.raw`(x-4)^2=8(y+1)`,
    },
  ],
  [
    {
      question: String.raw`(x+2)^2=16(y-1)`,
      steps: [String.raw`V(-2,1),\quad 4p=16\Rightarrow p=4`, String.raw`F(h,k+p)=(-2,5)`, String.raw`y=k-p=1-4=-3,\quad \ell=4|p|`],
      result: String.raw`F(-2,5),\quad y=-3,\quad x=-2,\quad \ell=16`,
    },
    {
      question: String.raw`(y-2)^2=-8(x+1)`,
      steps: [String.raw`V(-1,2),\quad 4p=-8\Rightarrow p=-2`, String.raw`F(h+p,k)=(-3,2)`, String.raw`x=h-p=-1-(-2)=1,\quad \ell=4|p|`],
      result: String.raw`F(-3,2),\quad x=1,\quad y=2,\quad \ell=8`,
    },
    {
      question: String.raw`F(3,-1),\quad d:x=-5`,
      steps: [String.raw`h=\frac{3+(-5)}2=-1,\quad k=-1`, String.raw`p=3-(-1)=4`, String.raw`(y-k)^2=4p(x-h),\quad \ell=4|p|`],
      result: String.raw`(y+1)^2=16(x+1),\quad \ell=16`,
    },
  ],
  [
    {
      question: String.raw`y=x^2-6x+11`,
      steps: [String.raw`y=(x^2-6x+9)+2`, String.raw`(x-3)^2=y-2`, String.raw`4p=1\Rightarrow p=\frac14`],
      result: String.raw`V(3,2),\quad F\left(3,\frac94\right),\quad y=\frac74`,
    },
    {
      question: String.raw`2y^2+8y-12x+4=0`,
      steps: [String.raw`2(y^2+4y)=12x-4`, String.raw`2\bigl((y+2)^2-4\bigr)=12x-4`, String.raw`(y+2)^2=6\left(x+\frac13\right),\quad 4p=6`],
      result: String.raw`V\left(-\frac13,-2\right),\quad F\left(\frac76,-2\right),\quad x=-\frac{11}{6}`,
    },
    {
      question: String.raw`3x^2+12x-8y+4=0`,
      steps: [String.raw`3(x^2+4x)=8y-4`, String.raw`3\bigl((x+2)^2-4\bigr)=8y-4`, String.raw`(x+2)^2=\frac83(y+1),\quad 4p=\frac83`],
      result: String.raw`V(-2,-1),\quad F\left(-2,-\frac13\right),\quad y=-\frac53`,
    },
  ],
  [
    {
      question: String.raw`y=x^2,\quad P(1,1)`,
      steps: [String.raw`y'=2x`, String.raw`m_{\mathrm{tan}}=y'(1)=2`, String.raw`y-1=2(x-1)`],
      result: String.raw`y=2x-1`,
    },
    {
      question: String.raw`(x-1)^2=8(y+2),\quad P(5,0)`,
      steps: [String.raw`(x_1-h)(x-h)=2p(y+y_1-2k)`, String.raw`4(x-1)=4(y+4)`, String.raw`x-1=y+4`],
      result: String.raw`y=x-5`,
    },
    {
      question: String.raw`y=-\frac1{20}(x-10)^2+5`,
      steps: [String.raw`V(10,5),\quad p=-5`, String.raw`0=-\frac1{20}(x-10)^2+5`, String.raw`(x-10)^2=100\Rightarrow x\in\{0,20\}`],
      result: String.raw`y_{\max}=5,\quad R=20`,
    },
  ],
] as const;

const Formula = ({ math, tone = "cyan" }: { math: string; tone?: "cyan" | "amber" | "emerald" | "violet" }) => {
  const toneClass = {
    cyan: "border-cyan-200/20 bg-cyan-300/[.06] text-cyan-50",
    amber: "border-amber-200/20 bg-amber-300/[.06] text-amber-50",
    emerald: "border-emerald-200/20 bg-emerald-300/[.06] text-emerald-50",
    violet: "border-violet-200/20 bg-violet-300/[.06] text-violet-50",
  }[tone];
  return <div className={`overflow-x-auto rounded-2xl border px-3 py-3 text-center sm:px-5 ${toneClass}`}><BlockMath math={math} /></div>;
};

const LessonSection = ({ index, lesson, copy }: { index: number; lesson: Copy["lessons"][number]; copy: Copy }) => (
  <section id={`parabola-lesson-${index + 1}`} className="scroll-mt-8 space-y-5">
    <header className="flex items-start gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-cyan-200/20 bg-cyan-300/[.08] font-display text-sm font-black text-cyan-100">{String(index + 1).padStart(2, "0")}</span>
      <div>
        <h2 className="font-display text-2xl font-black text-white sm:text-3xl">{lesson.title}</h2>
        <p className="mt-2 text-sm leading-7 text-slate-300"><strong className="text-cyan-100">{copy.keyIdeaTitle}:</strong> {lesson.summary}</p>
      </div>
    </header>
    <div className="rounded-2xl border border-amber-200/15 bg-amber-200/[.045] p-4 text-sm leading-6 text-amber-50"><strong>{copy.problem}:</strong> {lesson.task}</div>
    <div className="grid gap-4 lg:grid-cols-3">
      {examples[index].map((example, exampleIndex) => (
        <article key={`${index}-${exampleIndex}`} className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b1425]/95">
          <header className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-orange-300/15 font-black text-orange-200">{exampleIndex + 1}</span>
            <span className="rounded-full bg-white/[.08] px-3 py-1 text-xs font-black text-white">{copy.difficulty[exampleIndex]}</span>
          </header>
          <div className="space-y-3 p-4">
            <p className="text-[10px] font-black uppercase tracking-[.18em] text-amber-200">{copy.problem}</p>
            <Formula math={example.question} tone="amber" />
            <p className="text-[10px] font-black uppercase tracking-[.18em] text-cyan-200">{copy.solution}</p>
            {example.steps.map((step, stepIndex) => <Formula key={stepIndex} math={step} tone={stepIndex === example.steps.length - 1 ? "emerald" : "cyan"} />)}
            <p className="flex items-center gap-2 text-xs font-bold text-emerald-100"><Check className="h-4 w-4" aria-hidden="true" />{copy.answer}</p>
            <Formula math={example.result} tone="violet" />
          </div>
        </article>
      ))}
    </div>
  </section>
);

const ConicCutLab = ({ copy }: { copy: Copy }) => {
  const [angle, setAngle] = useState(65);
  const [playing, setPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const sectionName = angle === 0
    ? copy.cutCircle
    : angle < 65
      ? copy.cutEllipse
      : angle === 65
        ? copy.cutParabola
        : copy.cutHyperbola;

  useEffect(() => {
    if (!playing || shouldReduceMotion) return;
    const timer = window.setInterval(() => setAngle((current) => current >= 80 ? 0 : current + 1), 90);
    return () => window.clearInterval(timer);
  }, [playing, shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) setPlaying(false);
  }, [shouldReduceMotion]);

  return (
    <section className="overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(145deg,rgba(8,47,73,.8),rgba(12,18,39,.97))]">
      <header className="border-b border-white/10 px-5 py-5 sm:px-7">
        <h2 className="flex items-center gap-2 font-display text-xl font-black text-white sm:text-2xl"><Sparkles className="h-5 w-5 text-amber-200" aria-hidden="true" />{copy.labTitle}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">{copy.labIntro}</p>
      </header>
      <div className="grid items-center gap-4 p-3 sm:p-6 lg:grid-cols-[1.2fr_.8fr]">
        <div className="rounded-2xl border border-white/10 bg-[#07101f]/80 p-2">
          <svg viewBox="0 0 600 330" role="img" aria-label={copy.coneSvgLabel} className="h-auto w-full">
            <defs>
              <linearGradient id="parabola-cone-fill" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#22d3ee" stopOpacity=".26" /><stop offset="1" stopColor="#8b5cf6" stopOpacity=".12" /></linearGradient>
              <linearGradient id="parabola-plane-fill"><stop stopColor="#fbbf24" stopOpacity=".03" /><stop offset=".5" stopColor="#fbbf24" stopOpacity=".32" /><stop offset="1" stopColor="#fb7185" stopOpacity=".12" /></linearGradient>
              <pattern id="parabola-cone-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#64748b" strokeOpacity=".15" /></pattern>
            </defs>
            <rect width="600" height="330" rx="20" fill="url(#parabola-cone-grid)" />
            <path d="M300 156 L245 38 A65 15 0 0 0 355 38 Z" fill="url(#parabola-cone-fill)" stroke="#67e8f9" strokeOpacity=".8" strokeWidth="2" />
            <path d="M300 156 L245 274 A65 15 0 0 1 355 274 Z" fill="url(#parabola-cone-fill)" stroke="#67e8f9" strokeOpacity=".55" strokeWidth="2" />
            <ellipse cx="300" cy="38" rx="55" ry="15" fill="none" stroke="#67e8f9" strokeOpacity=".55" strokeWidth="1.5" />
            <ellipse cx="300" cy="274" rx="55" ry="15" fill="none" stroke="#67e8f9" strokeOpacity=".45" strokeWidth="1.5" />
            <line x1="300" y1="19" x2="300" y2="300" stroke="#94a3b8" strokeOpacity=".45" strokeDasharray="5 6" />
            <g transform={`rotate(${-angle} 350 145)`}>
              <path d="M135 126 H465 V164 H135 Z" fill="url(#parabola-plane-fill)" stroke="#fbbf24" strokeWidth="2" />
              <line x1="135" y1="145" x2="465" y2="145" stroke="#fde68a" strokeWidth="2.5" />
            </g>
            <path d={angle === 65 ? "M300 156 C285 136 273 111 262 88 C254 68 249 51 245 38" : angle < 65 ? "M300 156 C285 138 276 116 265 94 C257 72 251 54 247 42" : "M300 156 C287 137 276 113 264 90 C255 68 249 51 245 38"} fill="none" stroke={angle === 65 ? "#fb7185" : "#fbbf24"} strokeWidth="4" strokeLinecap="round" strokeDasharray={angle === 65 ? "0" : "7 5"} />
            <circle cx="300" cy="156" r="7" fill="#f472b6" stroke="white" strokeWidth="2" />
            <g transform="translate(270 210)">
              <circle cx="20" cy="15" r="18" fill="#fbbf24" />
              <circle cx="14" cy="12" r="2" fill="#172554" /><circle cx="26" cy="12" r="2" fill="#172554" />
              <path d="M13 20Q20 27 27 20" fill="none" stroke="#172554" strokeWidth="2" strokeLinecap="round" />
            </g>
            <text x="430" y="302" fill="#fde68a" fontSize="14" fontWeight="900">{sectionName}</text>
          </svg>
        </div>
        <div className="space-y-4">
          <div className="mx-auto w-36 rounded-2xl border border-white/10 bg-[#07101f]/80 p-2" aria-hidden="true">
            <svg viewBox="0 0 140 110" className="h-auto w-full">
              <line x1="12" y1="55" x2="128" y2="55" stroke="#94a3b8" strokeOpacity=".5" />
              <line x1="70" y1="8" x2="70" y2="102" stroke="#94a3b8" strokeOpacity=".5" />
              {angle === 0 ? (
                <circle cx="70" cy="55" r="31" fill="#22d3ee" fillOpacity=".08" stroke="#67e8f9" strokeWidth="3" />
              ) : angle < 65 ? (
                <ellipse cx="70" cy="55" rx="43" ry="25" fill="#22d3ee" fillOpacity=".08" stroke="#67e8f9" strokeWidth="3" />
              ) : angle === 65 ? (
                <path d="M42 20 Q42 55 70 92 Q98 55 98 20" fill="none" stroke="#fb7185" strokeWidth="3.5" strokeLinecap="round" />
              ) : (
                <><path d="M49 10 Q51 32 68 51" fill="none" stroke="#fbbf24" strokeWidth="3.5" /><path d="M72 59 Q89 78 91 100" fill="none" stroke="#fbbf24" strokeWidth="3.5" /><path d="M91 10 Q89 32 72 51" fill="none" stroke="#fbbf24" strokeWidth="3.5" /><path d="M68 59 Q51 78 49 100" fill="none" stroke="#fbbf24" strokeWidth="3.5" /></>
              )}
            </svg>
          </div>
          <div className="rounded-2xl border border-rose-200/20 bg-rose-300/[.07] p-4">
            <p className="text-xs font-black uppercase tracking-wider text-rose-100">{copy.answer}</p>
            <p className="mt-1 font-display text-3xl font-black text-white">{sectionName}</p>
            <p className="mt-2 text-xs leading-5 text-slate-300"><InlineMath math="65^\circ" /> {copy.generatorNote}</p>
          </div>
          <label htmlFor="parabola-cut-angle" className="block text-sm font-bold text-slate-200">{copy.angleLabel} · <InlineMath math={`\\theta=${angle}^\\circ`} /></label>
          <input id="parabola-cut-angle" type="range" min="0" max="80" step="1" value={angle} onChange={(event) => { setPlaying(false); setAngle(Number(event.target.value)); }} className="w-full accent-pink-400" />
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
            <p><InlineMath math="0^\circ" /> · {copy.cutCircle}</p>
            <p><InlineMath math="1^\circ\!-\!64^\circ" /> · {copy.cutEllipse}</p>
            <p><InlineMath math="65^\circ" /> · {copy.cutParabola}</p>
            <p><InlineMath math="66^\circ\!-\!80^\circ" /> · {copy.cutHyperbola}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { playPopSound(); setPlaying((current) => !current); }} disabled={shouldReduceMotion} className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/20 bg-cyan-300/[.08] px-4 py-2 text-xs font-bold text-cyan-50 disabled:cursor-not-allowed disabled:opacity-50">
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{playing ? copy.pause : copy.play}
            </button>
            <button type="button" onClick={() => { setPlaying(false); setAngle(65); }} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.05] px-4 py-2 text-xs font-bold text-white"><RotateCcw className="h-4 w-4" aria-hidden="true" />{copy.reset}</button>
          </div>
          {shouldReduceMotion && <p className="text-xs leading-5 text-slate-400">{copy.motionNote}</p>}
        </div>
      </div>
    </section>
  );
};

const ParabolaGraphLab = ({ copy }: { copy: Copy }) => {
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);
  const [pMagnitude, setPMagnitude] = useState(2);
  const [opensUp, setOpensUp] = useState(true);
  const p = opensUp ? pMagnitude : -pMagnitude;
  const width = 560;
  const height = 300;
  const originX = width / 2;
  const originY = height / 2;
  const scale = 28;
  const xSvg = (x: number) => originX + x * scale;
  const ySvg = (y: number) => originY - y * scale;
  const shift = (value: number) => value < 0 ? `+${Math.abs(value)}` : value > 0 ? `-${value}` : "";
  const graphPath = Array.from({ length: 161 }, (_, index) => {
    const x = -10 + (index / 160) * 20;
    const y = ((x - h) ** 2) / (4 * p) + k;
    return `${index === 0 ? "M" : "L"}${xSvg(x).toFixed(2)},${ySvg(y).toFixed(2)}`;
  }).join(" ");
  const focusX = opensUp ? h : h + p;
  const focusY = opensUp ? k + p : k;
  const directrix = opensUp ? k - p : h - p;

  return (
    <section className="overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[linear-gradient(145deg,rgba(46,16,101,.36),rgba(12,18,39,.97))]">
      <header className="border-b border-white/10 px-5 py-5 sm:px-7">
        <h2 className="font-display text-xl font-black text-white sm:text-2xl">{copy.graphTitle}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">{copy.graphIntro}</p>
      </header>
      <div className="grid gap-4 p-3 sm:p-6 lg:grid-cols-[1.1fr_.9fr]">
        <div className="rounded-2xl border border-white/10 bg-[#07101f]/80 p-2">
          <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={copy.graphSvgLabel} className="h-auto w-full">
            <defs><pattern id="parabola-graph-grid" width={scale} height={scale} patternUnits="userSpaceOnUse"><path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="#64748b" strokeOpacity=".25" /></pattern><clipPath id="parabola-graph-clip"><rect x="1" y="1" width={width - 2} height={height - 2} /></clipPath></defs>
            <rect width={width} height={height} rx="16" fill="url(#parabola-graph-grid)" />
            <line x1="0" y1={originY} x2={width} y2={originY} stroke="#cbd5e1" strokeOpacity=".65" />
            <line x1={originX} y1="0" x2={originX} y2={height} stroke="#cbd5e1" strokeOpacity=".65" />
            <g clipPath="url(#parabola-graph-clip)">
              {opensUp
                ? <line x1="0" y1={ySvg(directrix)} x2={width} y2={ySvg(directrix)} stroke="#fbbf24" strokeWidth="2" strokeDasharray="7 6" />
                : <line x1={xSvg(directrix)} y1="0" x2={xSvg(directrix)} y2={height} stroke="#fbbf24" strokeWidth="2" strokeDasharray="7 6" />}
              <path d={graphPath} fill="none" stroke="#67e8f9" strokeWidth="4" strokeLinecap="round" />
              <circle cx={xSvg(h)} cy={ySvg(k)} r="6" fill="#f472b6" stroke="white" strokeWidth="2" />
              <circle cx={xSvg(focusX)} cy={ySvg(focusY)} r="6" fill="#fbbf24" stroke="white" strokeWidth="2" />
            </g>
            <text x={xSvg(h) + 9} y={ySvg(k) - 7} fill="#f9a8d4" fontSize="12">V</text>
            <text x={xSvg(focusX) + 9} y={ySvg(focusY) - 7} fill="#fde68a" fontSize="12">F</text>
          </svg>
        </div>
        <div className="space-y-4">
          <Formula math={`(x${shift(h)})^2=${4 * p}(y${shift(k)})`} tone="cyan" />
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-pink-200/15 bg-pink-300/[.06] p-3 text-xs text-slate-200">{copy.vertexLabel} <InlineMath math={`V(${h},${k})`} /></div>
            <div className="rounded-xl border border-amber-200/15 bg-amber-300/[.06] p-3 text-xs text-slate-200">{copy.focusLabel} <InlineMath math={`F(${focusX},${focusY})`} /></div>
            <div className="col-span-2 rounded-xl border border-amber-200/15 bg-amber-300/[.06] p-3 text-xs text-slate-200">{copy.directrixLabel} <InlineMath math={opensUp ? `y=${directrix}` : `x=${directrix}`} /></div>
          </div>
          <label className="block text-xs font-bold text-slate-200" htmlFor="parabola-h">{copy.horizontalShift} · <InlineMath math={`h=${h}`} /></label>
          <input id="parabola-h" type="range" min="-3" max="3" step="1" value={h} onChange={(event) => setH(Number(event.target.value))} className="w-full accent-cyan-400" />
          <label className="block text-xs font-bold text-slate-200" htmlFor="parabola-k">{copy.verticalShift} · <InlineMath math={`k=${k}`} /></label>
          <input id="parabola-k" type="range" min="-3" max="3" step="1" value={k} onChange={(event) => setK(Number(event.target.value))} className="w-full accent-pink-400" />
          <label className="block text-xs font-bold text-slate-200" htmlFor="parabola-p">{copy.focalParameter} · <InlineMath math={`p=${p}`} /></label>
          <input id="parabola-p" type="range" min="1" max="4" step="1" value={pMagnitude} onChange={(event) => setPMagnitude(Number(event.target.value))} className="w-full accent-amber-400" />
          <button type="button" onClick={() => setOpensUp((current) => !current)} className="w-full rounded-xl border border-violet-200/20 bg-violet-300/[.08] px-4 py-2.5 text-sm font-bold text-violet-50">{opensUp ? copy.openDown : copy.openUp}</button>
        </div>
      </div>
    </section>
  );
};

const SmaParabolaIrisanKerucutPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes parabola-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        .parabola-bob{animation:parabola-bob 4s ease-in-out infinite}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
      `}</style>
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/irisan-kerucut" />
      <main className="relative z-10 mx-auto w-full max-w-7xl space-y-10 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
        <header className="relative overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(125deg,#08243a,#181735_55%,#4b1e48)] px-5 py-8 shadow-2xl sm:px-9 sm:py-11">
          <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-cyan-100/10" />
          <div className="relative max-w-5xl">
            <div className="mb-5 inline-flex rounded-full border border-cyan-200/25 bg-cyan-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.18em] text-cyan-100">{copy.badge}</div>
            <p className="mb-2 text-sm font-black text-amber-200">{copy.greeting}</p>
            <h1 className="font-display text-4xl font-black leading-tight text-white sm:text-6xl">{copy.title}</h1>
            <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-200 sm:text-base">{copy.intro}</p>
            <div className="mt-5 grid gap-4 md:grid-cols-[1.1fr_.9fr]">
              <div className="rounded-2xl border border-amber-200/20 bg-amber-300/[.07] p-4">
                <p className="text-xs font-black uppercase tracking-wider text-amber-200">{copy.keyIdeaTitle}</p>
                <p className="mt-2 text-sm leading-6 text-amber-50">{copy.keyIdea}</p>
              </div>
              <div className="parabola-bob rounded-2xl border border-cyan-200/20 bg-slate-950/35 p-4">
                <p className="mb-2 text-xs font-black uppercase tracking-wider text-cyan-100">{copy.formulaTitle}</p>
                <p className="text-[11px] text-slate-300">{copy.vertical}</p>
                <BlockMath math="(x-h)^2=4p(y-k)" />
                <p className="text-[11px] text-slate-300">{copy.horizontal}</p>
                <BlockMath math="(y-k)^2=4p(x-h)" />
              </div>
            </div>
            <p className="mt-4 max-w-4xl rounded-xl border border-violet-200/15 bg-violet-300/[.06] px-4 py-3 text-sm leading-6 text-violet-50"><strong>{copy.goal}</strong></p>
          </div>
        </header>

        <ConicCutLab copy={copy} />
        <ParabolaGraphLab copy={copy} />

        <section className="space-y-12">
          <h2 className="font-display text-2xl font-black text-white sm:text-3xl">{copy.lessonTitle}</h2>
          {copy.lessons.map((lesson, index) => <LessonSection key={lesson.title} index={index} lesson={lesson} copy={copy} />)}
        </section>

        <section className="rounded-[2rem] border border-amber-200/20 bg-[linear-gradient(120deg,rgba(245,158,11,.09),rgba(244,114,182,.07),rgba(34,211,238,.08))] p-5 sm:p-7">
          <h2 className="flex items-center gap-2 font-display text-xl font-black text-amber-100"><Lightbulb className="h-5 w-5" aria-hidden="true" />{copy.tipsTitle}</h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {copy.tips.map((tip, index) => <li key={tip} className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="mr-2 text-cyan-100">{index + 1}.</strong>{tip}</li>)}
          </ul>
          <p className="mt-5 flex items-center gap-2 text-sm font-bold text-fuchsia-100"><Sparkles className="h-4 w-4" aria-hidden="true" />{copy.closing}</p>
        </section>
      </main>
    </div>
  );
};

export default SmaParabolaIrisanKerucutPage;
