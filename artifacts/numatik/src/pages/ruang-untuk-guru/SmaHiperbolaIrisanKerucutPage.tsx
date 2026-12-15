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
  title: "Hiperbola",
  badge: "Buku Animasi Matematika · SMA · Irisan Kerucut",
  greeting: "Hai, penjelajah dua cabang!",
  intro: "Hiperbola punya dua cabang yang saling berhadapan dan terus menjauh. Keunikannya? Untuk setiap titik pada kurva, selisih jarak ke dua fokus selalu tetap. Yuk, kenali persamaan, fokus, asimtot, dan cara kerucut membentuknya!",
  goal: "Setelah belajar, kamu dapat menulis persamaan hiperbola, menentukan fokus dan asimtot, melengkapkan kuadrat, serta menyusun garis singgung.",
  keyIdeaTitle: "Ringkasan intisari",
  keyIdea: "Hiperbola adalah himpunan titik yang nilai mutlak selisih jaraknya ke dua fokus selalu tetap. Sumbu transversal melewati kedua puncak dan fokus; sumbu konjugat mengatur lebar cabang.",
  formulaTitle: "Bentuk baku berdasarkan pusat",
  horizontal: "Sumbu transversal horizontal",
  vertical: "Sumbu transversal vertikal",
  focusLabel: "Fokus",
  vertexLabel: "Puncak",
  coVertexLabel: "Ujung sumbu konjugat",
  directrixLabel: "Direktriks",
  asymptoteLabel: "Asimtot",
  lessonTitle: "Jelajahi konsep dan contoh",
  problem: "Soal",
  solution: "Pembahasan langkah demi langkah",
  answer: "Kesimpulan",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  lessons: [
    { title: "Bentuk baku, pusat, dan sumbu hiperbola", summary: "Hiperbola memiliki dua bentuk baku. Suku kuadrat yang positif menentukan arah sumbu transversal, yaitu arah puncak dan fokus. Pusat berada di titik tengah antara kedua puncak; parameter a mengukur jarak pusat ke puncak.", task: "Tuliskan persamaan dari pusat dan ukuran sumbu, atau bacalah pusat serta arah sumbu dari persamaan baku." },
    { title: "Fokus, eksentrisitas, dan asimtot", summary: "Fokus berada di luar puncak pada sumbu transversal. Hubungan jaraknya mengikuti Teorema Pythagoras dengan penjumlahan kuadrat. Asimtot melewati pusat dan menunjukkan arah yang didekati kedua cabang.", task: "Tentukan fokus, eksentrisitas, asimtot, direktriks, dan panjang latus rectum dari persamaan hiperbola." },
    { title: "Melengkapkan kuadrat dari bentuk umum", summary: "Kelompokkan suku kuadrat berdasarkan variabel, lalu lengkapi setiap kuadrat sempurna. Karena hiperbola memiliki tanda berbeda pada dua kuadrat, pastikan tanda negatif tidak ikut berubah saat suku dipindahkan.", task: "Ubah persamaan umum menjadi bentuk baku dan identifikasi pusat serta arah sumbu transversalnya." },
    { title: "Garis singgung dan model selisih jarak", summary: "Garis singgung menyentuh salah satu cabang di satu titik. Sifat fokus membantu memodelkan situasi ketika selisih dua jarak tetap, misalnya pada rancangan reflektor dan sistem navigasi tertentu.", task: "Cari persamaan garis singgung atau susun model hiperbola dari jarak fokus dan selisih jarak yang diketahui." },
  ],
  labTitle: "Studio potong kerucut",
  labIntro: "Miringkan bidang potong lebih tajam daripada garis pembentuk kerucut. Bidang akan mengenai kedua bagian kerucut dan menghasilkan dua cabang hiperbola.",
  angleLabel: "Kemiringan bidang potong",
  reset: "Atur ulang",
  play: "Mainkan animasi",
  pause: "Jeda",
  cutCircle: "Lingkaran",
  cutEllipse: "Elips",
  cutParabola: "Parabola",
  cutHyperbola: "Hiperbola",
  generatorNote: "Garis pembentuk pada ilustrasi memiliki sudut tersebut.",
  coneSvgLabel: "Animasi kerucut ganda yang dipotong bidang dengan kemiringan yang dapat diatur.",
  graphTitle: "Bengkel grafik hiperbola",
  graphIntro: "Geser pusat, ubah ukuran sumbu, dan ganti arah sumbu transversal untuk mengamati cabang, fokus, serta asimtot.",
  horizontalShift: "Pergeseran mendatar h",
  verticalShift: "Pergeseran tegak k",
  transverseAxis: "Setengah sumbu transversal a",
  conjugateAxis: "Setengah sumbu konjugat b",
  tipsTitle: "Tips dan trik cepat",
  tips: [
    "Suku kuadrat bertanda positif menunjukkan arah sumbu transversal dan lokasi kedua puncak.",
    "Hubungan fokus berbeda dari elips: jumlahkan kuadrat kedua setengah sumbu untuk memperoleh jarak pusat ke fokus.",
    "Eksentrisitas hiperbola selalu lebih besar dari satu; fokus berada di luar puncak.",
    "Asimtot bertemu di pusat dan melewati sudut-sudut persegi panjang bantu.",
    "Saat melengkapkan kuadrat, pertahankan tanda minus pada seluruh kelompok suku yang negatif.",
  ],
  closing: "Mantap! Sekarang kamu bisa membaca hiperbola dari persamaan, fokus, asimtot, maupun sifat selisih jaraknya.",
  motionNote: "Animasi otomatis dijeda sesuai preferensi perangkat; kemiringan tetap bisa diubah dengan penggeser.",
};
type Copy = typeof id;

const en: Copy = {
  title: "Hyperbolas",
  badge: "Animated Mathematics Book · High School · Conic Sections",
  greeting: "Hello, explorer of two branches!",
  intro: "A hyperbola has two branches facing away from each other. Its special feature is that, at every point on the curve, the absolute difference between the distances to two foci stays constant. Let’s explore its equations, foci, asymptotes, and how a cone creates it!",
  goal: "By the end, you can write a hyperbola equation, find its foci and asymptotes, complete the square, and construct a tangent line.",
  keyIdeaTitle: "Key idea",
  keyIdea: "A hyperbola is the set of points for which the absolute difference of the distances to two foci is constant. The transverse axis passes through both vertices and foci; the conjugate axis controls the branch width.",
  formulaTitle: "Standard forms by center",
  horizontal: "Horizontal transverse axis",
  vertical: "Vertical transverse axis",
  focusLabel: "Focus",
  vertexLabel: "Vertex",
  coVertexLabel: "Conjugate-axis endpoint",
  directrixLabel: "Directrix",
  asymptoteLabel: "Asymptotes",
  lessonTitle: "Explore the ideas and examples",
  problem: "Problem",
  solution: "Step-by-step solution",
  answer: "Conclusion",
  difficulty: ["Easy", "Medium", "Hard"],
  lessons: [
    { title: "Standard forms, center, and axes", summary: "A hyperbola has two standard forms. The positive squared term identifies the transverse-axis direction, which contains the vertices and foci. The center is halfway between the vertices; parameter a is the center-to-vertex distance.", task: "Write an equation from the center and axis dimensions, or read the center and axis direction from a standard equation." },
    { title: "Foci, eccentricity, and asymptotes", summary: "The foci lie beyond the vertices along the transverse axis. Their distance follows a Pythagorean relationship with a sum of squares. Asymptotes pass through the center and show the directions approached by both branches.", task: "Find the foci, eccentricity, asymptotes, directrices, and latus rectum length from a hyperbola equation." },
    { title: "Completing the square from general form", summary: "Group squared terms by variable and complete each square. A hyperbola has opposite signs on its squared terms, so keep the negative sign with its entire group when moving terms.", task: "Convert a general equation to standard form and identify its center and transverse-axis direction." },
    { title: "Tangents and distance-difference models", summary: "A tangent touches one branch at a single point. The focus property helps model situations with a constant difference between two distances, such as certain reflector designs and navigation systems.", task: "Find a tangent equation or build a hyperbola model from the foci and a known distance difference." },
  ],
  labTitle: "Cone-cutting studio",
  labIntro: "Tilt the cutting plane more steeply than a cone generator. It will intersect both cone nappes and produce the two branches of a hyperbola.",
  angleLabel: "Cutting plane tilt",
  reset: "Reset",
  play: "Play animation",
  pause: "Pause",
  cutCircle: "Circle",
  cutEllipse: "Ellipse",
  cutParabola: "Parabola",
  cutHyperbola: "Hyperbola",
  generatorNote: "The illustrated cone generator has this angle.",
  coneSvgLabel: "An animated double cone cut by a plane whose tilt can be adjusted.",
  graphTitle: "Hyperbola graph workshop",
  graphIntro: "Move the center, change the axis dimensions, and switch the transverse-axis direction to explore the branches, foci, and asymptotes.",
  horizontalShift: "Horizontal shift h",
  verticalShift: "Vertical shift k",
  transverseAxis: "Semi-transverse axis a",
  conjugateAxis: "Semi-conjugate axis b",
  tipsTitle: "Quick tips and tricks",
  tips: [
    "The positive squared term points along the transverse axis and locates both vertices.",
    "Unlike an ellipse, add the squared semi-axis lengths to find the center-to-focus distance.",
    "A hyperbola’s eccentricity is always greater than one; its foci lie beyond its vertices.",
    "The asymptotes meet at the center and pass through the corners of the auxiliary rectangle.",
    "When completing the square, keep the minus sign attached to the entire negative group.",
  ],
  closing: "Great work! You can now read a hyperbola from its equation, foci, asymptotes, or distance-difference property.",
  motionNote: "Automatic animation is paused to respect your device preference; you can still adjust the plane tilt.",
};
const msMY: Copy = {
  title: "Hiperbola",
  badge: "Buku Animasi Matematik · Sekolah Menengah · Keratan Kon",
  greeting: "Hai, peneroka dua cabang!",
  intro: "Hiperbola mempunyai dua cabang yang saling menjauhi. Keistimewaannya, bagi setiap titik pada lengkung, beza mutlak jarak ke dua fokus sentiasa tetap. Mari terokai persamaan, fokus, asimptot dan cara kon membentuknya!",
  goal: "Selepas belajar, kamu boleh menulis persamaan hiperbola, menentukan fokus dan asimptot, melengkapkan kuasa dua serta membina garis tangen.",
  keyIdeaTitle: "Inti pati",
  keyIdea: "Hiperbola ialah himpunan titik yang beza mutlak jaraknya kepada dua fokus sentiasa tetap. Paksi transversal melalui kedua-dua puncak dan fokus; paksi konjugat mengawal lebar cabang.",
  formulaTitle: "Bentuk piawai berdasarkan pusat",
  horizontal: "Paksi transversal mengufuk",
  vertical: "Paksi transversal menegak",
  focusLabel: "Fokus",
  vertexLabel: "Puncak",
  coVertexLabel: "Hujung paksi konjugat",
  directrixLabel: "Direktriks",
  asymptoteLabel: "Asimptot",
  lessonTitle: "Terokai konsep dan contoh",
  problem: "Soalan",
  solution: "Penyelesaian langkah demi langkah",
  answer: "Kesimpulan",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  lessons: [
    { title: "Bentuk piawai, pusat dan paksi hiperbola", summary: "Hiperbola mempunyai dua bentuk piawai. Sebutan kuasa dua yang positif menunjukkan arah paksi transversal, iaitu arah puncak dan fokus. Pusat berada di tengah-tengah antara dua puncak; parameter a mengukur jarak pusat ke puncak.", task: "Tulis persamaan daripada pusat dan ukuran paksi, atau kenal pasti pusat serta arah paksi daripada persamaan piawai." },
    { title: "Fokus, kesipian dan asimptot", summary: "Fokus berada di luar puncak pada paksi transversal. Hubungan jaraknya mengikut Teorem Pythagoras dengan hasil tambah kuasa dua. Asimptot melalui pusat dan menunjukkan arah yang dihampiri kedua-dua cabang.", task: "Tentukan fokus, kesipian, asimptot, direktriks dan panjang latus rectum daripada persamaan hiperbola." },
    { title: "Melengkapkan kuasa dua daripada bentuk umum", summary: "Kumpulkan sebutan kuasa dua mengikut pemboleh ubah, kemudian lengkapkan setiap kuasa dua. Hiperbola mempunyai tanda yang berbeza pada dua sebutan kuasa duanya, jadi kekalkan tanda negatif pada seluruh kumpulan yang berkaitan.", task: "Tukarkan persamaan umum kepada bentuk piawai dan kenal pasti pusat serta arah paksi transversal." },
    { title: "Garis tangen dan model beza jarak", summary: "Garis tangen menyentuh satu cabang pada satu titik. Sifat fokus membantu memodelkan keadaan apabila beza dua jarak tetap, misalnya pada reka bentuk pemantul dan sistem navigasi tertentu.", task: "Cari persamaan tangen atau bina model hiperbola daripada fokus dan beza jarak yang diketahui." },
  ],
  labTitle: "Studio potongan kon",
  labIntro: "Miringkan satah pemotong lebih tajam daripada garis pembentuk kon. Satah akan memotong kedua-dua bahagian kon lalu menghasilkan dua cabang hiperbola.",
  angleLabel: "Kecondongan satah pemotong",
  reset: "Tetapkan semula",
  play: "Mainkan animasi",
  pause: "Jeda",
  cutCircle: "Bulatan",
  cutEllipse: "Elips",
  cutParabola: "Parabola",
  cutHyperbola: "Hiperbola",
  generatorNote: "Garis pembentuk pada ilustrasi mempunyai sudut ini.",
  coneSvgLabel: "Animasi kon berganda yang dipotong oleh satah dengan kecondongan boleh laras.",
  graphTitle: "Bengkel graf hiperbola",
  graphIntro: "Gerakkan pusat, ubah ukuran paksi dan tukar arah paksi transversal untuk melihat cabang, fokus serta asimptot.",
  horizontalShift: "Anjakan mengufuk h",
  verticalShift: "Anjakan menegak k",
  transverseAxis: "Separuh paksi transversal a",
  conjugateAxis: "Separuh paksi konjugat b",
  tipsTitle: "Petua dan helah pantas",
  tips: [
    "Sebutan kuasa dua positif menunjukkan arah paksi transversal dan lokasi kedua-dua puncak.",
    "Berbeza daripada elips, jumlahkan kuasa dua separuh paksi untuk mendapatkan jarak pusat ke fokus.",
    "Kesipian hiperbola sentiasa lebih besar daripada satu; fokus berada di luar puncak.",
    "Asimptot bertemu di pusat dan melalui bucu segi empat tepat bantu.",
    "Semasa melengkapkan kuasa dua, kekalkan tanda negatif pada seluruh kumpulan sebutan negatif.",
  ],
  closing: "Syabas! Kini kamu boleh memahami hiperbola melalui persamaan, fokus, asimptot atau sifat beza jaraknya.",
  motionNote: "Animasi automatik dijeda mengikut keutamaan peranti; kecondongan masih boleh diubah menggunakan peluncur.",
};
const ja: Copy = {
  title: "双曲線",
  badge: "アニメーション数学 · 高校 · 円錐曲線",
  greeting: "二つの枝を探検しよう！",
  intro: "双曲線は、互いに離れていく二つの枝をもつ曲線です。曲線上のどの点でも、二つの焦点までの距離の差の絶対値は一定です。方程式や焦点、漸近線、円錐からできる仕組みを見てみましょう！",
  goal: "学習後は、双曲線の方程式を作り、焦点と漸近線を求め、平方完成し、接線の式を作れるようになります。",
  keyIdeaTitle: "大切な考え方",
  keyIdea: "双曲線は、二つの焦点までの距離の差の絶対値が一定となる点の集まりです。実軸は二つの頂点と焦点を通り、共役軸は枝の広がりを決めます。",
  formulaTitle: "中心に基づく標準形",
  horizontal: "実軸が水平",
  vertical: "実軸が垂直",
  focusLabel: "焦点",
  vertexLabel: "頂点",
  coVertexLabel: "共役軸の端点",
  directrixLabel: "準線",
  asymptoteLabel: "漸近線",
  lessonTitle: "概念と例題を見てみよう",
  problem: "問題",
  solution: "解き方",
  answer: "結論",
  difficulty: ["基本", "標準", "発展"],
  lessons: [
    { title: "標準形・中心・双曲線の軸", summary: "双曲線には二つの標準形があります。二乗項の正の項から、頂点と焦点が並ぶ実軸の向きが分かります。中心は二つの頂点の中点で、パラメーター a は中心から頂点までの距離です。", task: "中心と軸の大きさから方程式を作るか、標準形から中心と軸の向きを読み取りましょう。" },
    { title: "焦点・離心率・漸近線", summary: "焦点は実軸上で頂点の外側にあります。その距離は二乗の和を使う三平方の関係で求めます。漸近線は中心を通り、二つの枝が近づく方向を示します。", task: "方程式から焦点、離心率、漸近線、準線、通径の長さを求めましょう。" },
    { title: "一般形から平方完成", summary: "変数ごとに二乗項をまとめ、それぞれ平方完成します。双曲線では二つの二乗項の符号が異なるため、項を移項するときも負の符号をグループ全体に付けます。", task: "一般形を標準形に変換し、中心と実軸の向きを求めましょう。" },
    { title: "接線と距離差のモデル", summary: "接線は双曲線の一方の枝に一点で接します。焦点の性質は、二つの距離の差が一定となる状況のモデルに役立ちます。反射板の設計や一部の航法システムなどが例です。", task: "接線の式を求めるか、焦点と距離差から双曲線のモデルを作りましょう。" },
  ],
  labTitle: "円錐カットスタジオ",
  labIntro: "切断面を母線より急な角度に傾けよう。平面が円錐の上下両方を切り、双曲線の二つの枝ができます。",
  angleLabel: "切断面の傾き",
  reset: "リセット",
  play: "アニメーション再生",
  pause: "一時停止",
  cutCircle: "円",
  cutEllipse: "楕円",
  cutParabola: "放物線",
  cutHyperbola: "双曲線",
  generatorNote: "図の母線の傾きはこの角度です。",
  coneSvgLabel: "傾きを調整できる平面で切断される二重円錐のアニメーション。",
  graphTitle: "双曲線グラフ工房",
  graphIntro: "中心を動かし、軸の大きさと実軸の向きを変えて、枝・焦点・漸近線を観察しましょう。",
  horizontalShift: "水平方向の移動 h",
  verticalShift: "垂直方向の移動 k",
  transverseAxis: "実半軸 a",
  conjugateAxis: "共役半軸 b",
  tipsTitle: "すばやく解くコツ",
  tips: [
    "正の二乗項から実軸の向きと二つの頂点の位置が分かります。",
    "楕円とは異なり、焦点までの距離を求めるときは二つの半軸の二乗を足します。",
    "双曲線の離心率は必ず一より大きく、焦点は頂点の外側にあります。",
    "漸近線は中心で交わり、補助長方形の四隅を通ります。",
    "平方完成では、負のグループ全体に付くマイナス符号を保ちましょう。",
  ],
  closing: "よくできました！方程式や焦点、漸近線、距離差の性質から双曲線を読み取れます。",
  motionNote: "端末の設定に合わせて自動アニメーションを停止しています。スライダーで傾きを調整できます。",
};
const zhCN: Copy = {
  title: "双曲线",
  badge: "数学动画书 · 高中 · 圆锥曲线",
  greeting: "双曲线探索开始啦！",
  intro: "双曲线由两条彼此远离的曲线分支组成。它的特点是：曲线上任意一点到两个焦点的距离差的绝对值始终不变。一起探索方程、焦点、渐近线，以及圆锥如何切出双曲线吧！",
  goal: "学完后，你将能够写出双曲线方程、求焦点和渐近线、配方，并写出切线方程。",
  keyIdeaTitle: "核心概念",
  keyIdea: "双曲线是到两个焦点的距离差的绝对值为定值的点的集合。实轴经过两个顶点和焦点；共轭轴决定两支曲线的张开程度。",
  formulaTitle: "按中心表示的标准形式",
  horizontal: "实轴水平",
  vertical: "实轴竖直",
  focusLabel: "焦点",
  vertexLabel: "顶点",
  coVertexLabel: "共轭轴端点",
  directrixLabel: "准线",
  asymptoteLabel: "渐近线",
  lessonTitle: "探索概念与例题",
  problem: "题目",
  solution: "逐步解答",
  answer: "结论",
  difficulty: ["简单", "中等", "困难"],
  lessons: [
    { title: "标准形式、中心与双曲线的轴", summary: "双曲线有两种标准形式。平方项中带正号的变量决定实轴方向，顶点和焦点都位于实轴上。中心是两个顶点的中点；参数 a 表示中心到顶点的距离。", task: "根据中心和轴的尺寸写出方程，或从标准方程读出中心和轴的方向。" },
    { title: "焦点、离心率与渐近线", summary: "焦点位于实轴上，并在顶点之外。焦点距离满足平方和形式的勾股关系。渐近线经过中心，表示两支曲线逐渐靠近的方向。", task: "根据双曲线方程求焦点、离心率、渐近线、准线和通径长度。" },
    { title: "一般形式配方", summary: "按变量归类平方项，再分别配方。双曲线的两个平方项符号相反，移项时要让负号始终作用于整个负项组。", task: "把一般方程化为标准形式，并确定中心与实轴方向。" },
    { title: "切线与距离差模型", summary: "切线在一点处与双曲线的一支相切。焦点性质可以用于建立两段距离之差恒定的模型，例如某些反射器设计和导航系统。", task: "求切线方程，或根据焦点和已知距离差建立双曲线模型。" },
  ],
  labTitle: "圆锥切割实验室",
  labIntro: "让切割平面比圆锥母线倾斜得更陡。平面将同时切到圆锥的上下两部分，形成双曲线的两支。",
  angleLabel: "切割平面倾斜角",
  reset: "重置",
  play: "播放动画",
  pause: "暂停",
  cutCircle: "圆",
  cutEllipse: "椭圆",
  cutParabola: "抛物线",
  cutHyperbola: "双曲线",
  generatorNote: "图中圆锥母线的倾角就是这个角度。",
  coneSvgLabel: "可调节切割平面倾角的双圆锥动画。",
  graphTitle: "双曲线图像实验台",
  graphIntro: "移动中心、调整轴的尺寸并切换实轴方向，观察曲线分支、焦点与渐近线。",
  horizontalShift: "水平移动 h",
  verticalShift: "竖直移动 k",
  transverseAxis: "实半轴 a",
  conjugateAxis: "共轭半轴 b",
  tipsTitle: "快速技巧",
  tips: [
    "带正号的平方项显示实轴方向和两个顶点的位置。",
    "与椭圆不同，求焦点距离时要把两条半轴长度的平方相加。",
    "双曲线的离心率总是大于一；焦点位于顶点之外。",
    "渐近线在中心相交，并经过辅助矩形的四个角。",
    "配方时，负号必须保留在整个负项组前。",
  ],
  closing: "太棒了！现在你能从方程、焦点、渐近线和距离差性质中认识双曲线了。",
  motionNote: "已根据设备偏好暂停自动动画；仍可使用滑块调整倾角。",
};
const ru: Copy = {
  title: "Гипербола",
  badge: "Анимированный учебник математики · Старшая школа · Конические сечения",
  greeting: "Привет, исследователи двух ветвей!",
  intro: "Гипербола состоит из двух расходящихся ветвей. Её особенность: для любой точки кривой модуль разности расстояний до двух фокусов постоянен. Давайте изучим уравнения, фокусы, асимптоты и сечение конуса!",
  goal: "После занятия вы научитесь составлять уравнение гиперболы, находить фокусы и асимптоты, выделять полный квадрат и записывать уравнение касательной.",
  keyIdeaTitle: "Главная идея",
  keyIdea: "Гипербола — это множество точек с постоянным модулем разности расстояний до двух фокусов. Поперечная ось проходит через обе вершины и фокусы; сопряжённая ось задаёт ширину ветвей.",
  formulaTitle: "Канонические формы по центру",
  horizontal: "Поперечная ось горизонтальна",
  vertical: "Поперечная ось вертикальна",
  focusLabel: "Фокус",
  vertexLabel: "Вершина",
  coVertexLabel: "Конец сопряжённой оси",
  directrixLabel: "Директриса",
  asymptoteLabel: "Асимптоты",
  lessonTitle: "Изучаем понятия и примеры",
  problem: "Задача",
  solution: "Решение по шагам",
  answer: "Вывод",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  lessons: [
    { title: "Каноническая форма, центр и оси гиперболы", summary: "У гиперболы две канонические формы. Переменная с положительным квадратом задаёт направление поперечной оси, на которой находятся вершины и фокусы. Центр — середина между вершинами; параметр a равен расстоянию от центра до вершины.", task: "Составьте уравнение по центру и размерам осей или определите центр и направление осей по канонической форме." },
    { title: "Фокусы, эксцентриситет и асимптоты", summary: "Фокусы находятся за вершинами на поперечной оси. Их расстояние связано с полуосями теоремой Пифагора с суммой квадратов. Асимптоты проходят через центр и показывают направления, к которым приближаются ветви.", task: "Найдите фокусы, эксцентриситет, асимптоты, директрисы и длину фокальной хорды по уравнению." },
    { title: "Выделение полного квадрата", summary: "Сгруппируйте квадратичные члены по переменным и выделите полный квадрат в каждой группе. У гиперболы знаки квадратов противоположны, поэтому сохраняйте минус перед всей отрицательной группой при переносе.", task: "Преобразуйте общее уравнение к канонической форме и определите центр и направление поперечной оси." },
    { title: "Касательные и модели разности расстояний", summary: "Касательная касается одной ветви в одной точке. Свойство фокусов помогает моделировать ситуации с постоянной разностью двух расстояний, например в некоторых отражателях и навигационных системах.", task: "Найдите касательную или составьте модель гиперболы по фокусам и известной разности расстояний." },
  ],
  labTitle: "Студия сечения конуса",
  labIntro: "Наклоните секущую плоскость круче образующей конуса. Плоскость пересечёт обе части конуса и образует две ветви гиперболы.",
  angleLabel: "Наклон секущей плоскости",
  reset: "Сбросить",
  play: "Запустить анимацию",
  pause: "Пауза",
  cutCircle: "Окружность",
  cutEllipse: "Эллипс",
  cutParabola: "Парабола",
  cutHyperbola: "Гипербола",
  generatorNote: "На схеме образующая конуса наклонена под этим углом.",
  coneSvgLabel: "Анимация двойного конуса с регулируемым наклоном секущей плоскости.",
  graphTitle: "Мастерская графиков гиперболы",
  graphIntro: "Перемещайте центр, меняйте размеры осей и направление поперечной оси, чтобы исследовать ветви, фокусы и асимптоты.",
  horizontalShift: "Горизонтальный сдвиг h",
  verticalShift: "Вертикальный сдвиг k",
  transverseAxis: "Поперечная полуось a",
  conjugateAxis: "Сопряжённая полуось b",
  tipsTitle: "Быстрые подсказки",
  tips: [
    "Положительный квадратный член показывает направление поперечной оси и положение обеих вершин.",
    "В отличие от эллипса, для расстояния до фокуса складывают квадраты полуосей.",
    "Эксцентриситет гиперболы всегда больше единицы; фокусы расположены за вершинами.",
    "Асимптоты пересекаются в центре и проходят через углы вспомогательного прямоугольника.",
    "При выделении полного квадрата сохраняйте минус перед всей отрицательной группой.",
  ],
  closing: "Отлично! Теперь вы умеете распознавать гиперболу по уравнению, фокусам, асимптотам и свойству разности расстояний.",
  motionNote: "Автоматическая анимация приостановлена согласно настройкам устройства; наклон можно менять ползунком.",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, Copy>;

const examples = [
  [
    { question: String.raw`C(1,-2),\quad a=4,\quad b=3,\quad \vec a\parallel x`, steps: [String.raw`a^2=16,\quad b^2=9`, String.raw`\frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1`, String.raw`\frac{(x-1)^2}{16}-\frac{(y+2)^2}{9}=1`], result: String.raw`\frac{(x-1)^2}{16}-\frac{(y+2)^2}{9}=1` },
    { question: String.raw`\frac{(y-1)^2}{25}-\frac{(x+2)^2}{9}=1`, steps: [String.raw`C(-2,1)`, String.raw`a^2=25,\quad b^2=9`, String.raw`V_{1,2}(-2,1\pm5)`], result: String.raw`V_1(-2,6),\quad V_2(-2,-4)` },
    { question: String.raw`C(3,-1),\quad a=4,\quad b=\sqrt7,\quad \vec a\parallel y`, steps: [String.raw`a^2=16,\quad b^2=7`, String.raw`\frac{(y-k)^2}{a^2}-\frac{(x-h)^2}{b^2}=1`, String.raw`\frac{(y+1)^2}{16}-\frac{(x-3)^2}{7}=1`], result: String.raw`\frac{(y+1)^2}{16}-\frac{(x-3)^2}{7}=1` },
  ],
  [
    { question: String.raw`\frac{x^2}{9}-\frac{y^2}{16}=1`, steps: [String.raw`a=3,\quad b=4`, String.raw`c^2=a^2+b^2=9+16=25\Rightarrow c=5`, String.raw`e=\frac ca=\frac53,\quad \ell=\frac{2b^2}{a}=\frac{32}{3}`], result: String.raw`F(\pm5,0),\quad x=\pm\frac95,\quad y=\pm\frac43x,\quad e=\frac53,\quad \ell=\frac{32}{3}` },
    { question: String.raw`\frac{(y+2)^2}{16}-\frac{(x-1)^2}{9}=1`, steps: [String.raw`C(1,-2),\quad a=4,\quad b=3`, String.raw`c=\sqrt{16+9}=5,\quad e=\frac54`, String.raw`y+2=\pm\frac43(x-1)`], result: String.raw`F(1,3),(1,-7),\quad y+2=\pm\frac43(x-1),\quad y=\frac65,-\frac{26}{5}` },
    { question: String.raw`V_1(-4,0),\quad V_2(4,0),\quad b=3`, steps: [String.raw`C(0,0),\quad a=4`, String.raw`c^2=a^2+b^2=16+9=25\Rightarrow c=5`, String.raw`e=\frac54,\quad \ell=\frac{2b^2}{a}=\frac92,\quad y=\pm\frac34x`], result: String.raw`\frac{x^2}{16}-\frac{y^2}{9}=1,\quad F(\pm5,0),\quad y=\pm\frac34x,\quad \ell=\frac92` },
  ],
  [
    { question: String.raw`16x^2-9y^2-144=0`, steps: [String.raw`16x^2-9y^2=144`, String.raw`\frac{x^2}{9}-\frac{y^2}{16}=1`, String.raw`a=3,\quad b=4`], result: String.raw`C(0,0),\quad \vec a\parallel x` },
    { question: String.raw`4x^2-9y^2-8x-36y-68=0`, steps: [String.raw`4(x^2-2x)-9(y^2+4y)=68`, String.raw`4\bigl((x-1)^2-1\bigr)-9\bigl((y+2)^2-4\bigr)=68`, String.raw`4(x-1)^2-9(y+2)^2=36`], result: String.raw`\frac{(x-1)^2}{9}-\frac{(y+2)^2}{4}=1,\quad C(1,-2)` },
    { question: String.raw`9y^2-4x^2+18y+16x-43=0`, steps: [String.raw`9(y^2+2y)-4(x^2-4x)=43`, String.raw`9\bigl((y+1)^2-1\bigr)-4\bigl((x-2)^2-4\bigr)=43`, String.raw`9(y+1)^2-4(x-2)^2=36`], result: String.raw`\frac{(y+1)^2}{4}-\frac{(x-2)^2}{9}=1,\quad C(2,-1)` },
  ],
  [
    { question: String.raw`\frac{x^2}{9}-\frac{y^2}{4}=1,\quad P(3\sqrt2,2)`, steps: [String.raw`\frac{xx_1}{a^2}-\frac{yy_1}{b^2}=1`, String.raw`\frac{3\sqrt2}{9}x-\frac24y=1`, String.raw`2\sqrt2x-3y=6`], result: String.raw`2\sqrt2x-3y=6` },
    { question: String.raw`\frac{(x-1)^2}{16}-\frac{(y+2)^2}{9}=1,\quad P(5,-2)`, steps: [String.raw`\frac{(x_1-h)(x-h)}{a^2}-\frac{(y_1-k)(y-k)}{b^2}=1`, String.raw`\frac{4(x-1)}{16}=1`, String.raw`x-1=4`], result: String.raw`x=5` },
    { question: String.raw`F_1(-5,0),\quad F_2(5,0),\quad |PF_1-PF_2|=8`, steps: [String.raw`2c=10\Rightarrow c=5,\quad 2a=8\Rightarrow a=4`, String.raw`b^2=c^2-a^2=25-16=9\Rightarrow b=3`, String.raw`y=\pm\frac ba x`], result: String.raw`\frac{x^2}{16}-\frac{y^2}{9}=1,\quad y=\pm\frac34x` },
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
  <section id={`hyperbola-lesson-${index + 1}`} className="scroll-mt-8 space-y-5">
    <header className="flex items-start gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-cyan-200/20 bg-cyan-300/[.08] font-display text-sm font-black text-cyan-100">{String(index + 1).padStart(2, "0")}</span>
      <div>
        <h2 className="font-display text-2xl font-black text-white sm:text-3xl">{lesson.title}</h2>
        <p className="mt-2 text-sm leading-7 text-slate-300"><strong className="text-cyan-100">{copy.keyIdeaTitle}:</strong> {lesson.summary}</p>
      </div>
    </header>
    <div className="rounded-2xl border border-amber-200/15 bg-amber-200/[.045] p-4 text-sm leading-6 text-amber-50"><strong>{copy.problem}:</strong> {lesson.task}</div>
    {index === 1 && <div className="grid gap-3 md:grid-cols-2"><Formula math="c^2=a^2+b^2,\quad e=\frac ca,\quad \ell=\frac{2b^2}{a},\quad |PF_1-PF_2|=2a" tone="violet" /><Formula math="y-k=\pm\frac ba(x-h),\quad y-k=\pm\frac ab(x-h)" tone="amber" /><Formula math="x=h\pm\frac ae,\quad y=k\pm\frac ae" tone="emerald" /></div>}
    {index === 3 && <div className="grid gap-3 md:grid-cols-2"><Formula math="\frac{(x_1-h)(x-h)}{a^2}-\frac{(y_1-k)(y-k)}{b^2}=1" tone="cyan" /><Formula math="\frac{(y_1-k)(y-k)}{a^2}-\frac{(x_1-h)(x-h)}{b^2}=1" tone="emerald" /></div>}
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
  const [angle, setAngle] = useState(75);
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
              <linearGradient id="hyperbola-cone-fill" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#22d3ee" stopOpacity=".26" /><stop offset="1" stopColor="#8b5cf6" stopOpacity=".12" /></linearGradient>
              <linearGradient id="hyperbola-plane-fill"><stop stopColor="#fbbf24" stopOpacity=".03" /><stop offset=".5" stopColor="#fbbf24" stopOpacity=".32" /><stop offset="1" stopColor="#fb7185" stopOpacity=".12" /></linearGradient>
              <pattern id="hyperbola-cone-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#64748b" strokeOpacity=".15" /></pattern>
            </defs>
            <rect width="600" height="330" rx="20" fill="url(#hyperbola-cone-grid)" />
            <path d="M300 156 L245 38 A65 15 0 0 0 355 38 Z" fill="url(#hyperbola-cone-fill)" stroke="#67e8f9" strokeOpacity=".8" strokeWidth="2" />
            <path d="M300 156 L245 274 A65 15 0 0 1 355 274 Z" fill="url(#hyperbola-cone-fill)" stroke="#67e8f9" strokeOpacity=".55" strokeWidth="2" />
            <ellipse cx="300" cy="38" rx="55" ry="15" fill="none" stroke="#67e8f9" strokeOpacity=".55" strokeWidth="1.5" />
            <ellipse cx="300" cy="274" rx="55" ry="15" fill="none" stroke="#67e8f9" strokeOpacity=".45" strokeWidth="1.5" />
            <line x1="300" y1="19" x2="300" y2="300" stroke="#94a3b8" strokeOpacity=".45" strokeDasharray="5 6" />
            <g transform={`rotate(${-angle} 350 145)`}>
              <path d="M135 126 H465 V164 H135 Z" fill="url(#hyperbola-plane-fill)" stroke="#fbbf24" strokeWidth="2" />
              <line x1="135" y1="145" x2="465" y2="145" stroke="#fde68a" strokeWidth="2.5" />
            </g>
            <path d="M300 156 C282 139 270 119 257 98 C245 74 229 53 210 38" fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" strokeDasharray="7 5" />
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
          <label htmlFor="hyperbola-cut-angle" className="block text-sm font-bold text-slate-200">{copy.angleLabel} · <InlineMath math={`\\theta=${angle}^\\circ`} /></label>
          <input id="hyperbola-cut-angle" type="range" min="0" max="80" step="1" value={angle} onChange={(event) => { setPlaying(false); setAngle(Number(event.target.value)); }} className="w-full accent-pink-400" />
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
            <p><InlineMath math="0^\circ" /> · {copy.cutCircle}</p><p><InlineMath math="1^\circ\!-\!64^\circ" /> · {copy.cutEllipse}</p>
            <p><InlineMath math="65^\circ" /> · {copy.cutParabola}</p><p><InlineMath math="66^\circ\!-\!80^\circ" /> · {copy.cutHyperbola}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { playPopSound(); setPlaying((current) => !current); }} disabled={shouldReduceMotion} className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/20 bg-cyan-300/[.08] px-4 py-2 text-xs font-bold text-cyan-50 disabled:cursor-not-allowed disabled:opacity-50">
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{playing ? copy.pause : copy.play}
            </button>
            <button type="button" onClick={() => { setPlaying(false); setAngle(75); }} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.05] px-4 py-2 text-xs font-bold text-white"><RotateCcw className="h-4 w-4" aria-hidden="true" />{copy.reset}</button>
          </div>
          {shouldReduceMotion && <p className="text-xs leading-5 text-slate-400">{copy.motionNote}</p>}
        </div>
      </div>
    </section>
  );
};

const HyperbolaGraphLab = ({ copy }: { copy: Copy }) => {
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);
  const [a, setA] = useState(3);
  const [b, setB] = useState(2);
  const [horizontalTransverse, setHorizontalTransverse] = useState(true);
  const c = Math.sqrt(a * a + b * b);
  const e = c / a;
  const width = 560;
  const height = 320;
  const originX = width / 2;
  const originY = height / 2;
  const scale = 23;
  const xSvg = (x: number) => originX + x * scale;
  const ySvg = (y: number) => originY - y * scale;
  const parameterSamples = Array.from({ length: 81 }, (_, index) => -0.9 + (index / 80) * 1.8);
  const branchPath = (sign: number) => parameterSamples.map((t, index) => {
    const x = horizontalTransverse ? h + sign * a * Math.cosh(t) : h + sign * b * Math.sinh(t);
    const y = horizontalTransverse ? k + b * Math.sinh(t) : k + sign * a * Math.cosh(t);
    return `${index === 0 ? "M" : "L"}${xSvg(x).toFixed(2)},${ySvg(y).toFixed(2)}`;
  }).join(" ");
  const focusOne = horizontalTransverse ? { x: h - c, y: k } : { x: h, y: k - c };
  const focusTwo = horizontalTransverse ? { x: h + c, y: k } : { x: h, y: k + c };
  const directrixOne = horizontalTransverse ? h - a / e : k - a / e;
  const directrixTwo = horizontalTransverse ? h + a / e : k + a / e;
  const asymptoteSlope = horizontalTransverse ? b / a : a / b;
  const asymptoteLines = [1, -1].map((sign) => ({
    y1: ySvg(k + sign * asymptoteSlope * (-originX / scale - h)),
    y2: ySvg(k + sign * asymptoteSlope * ((width - originX) / scale - h)),
  }));
  const shift = (value: number) => value < 0 ? `+${Math.abs(value)}` : value > 0 ? `-${value}` : "";
  const equation = horizontalTransverse
    ? String.raw`\frac{(x${shift(h)})^2}{${a ** 2}}-\frac{(y${shift(k)})^2}{${b ** 2}}=1`
    : String.raw`\frac{(y${shift(k)})^2}{${a ** 2}}-\frac{(x${shift(h)})^2}{${b ** 2}}=1`;
  const foci = horizontalTransverse
    ? String.raw`F_{1,2}\left(${h}\pm\sqrt{${a ** 2}+${b ** 2}},${k}\right)`
    : String.raw`F_{1,2}\left(${h},${k}\pm\sqrt{${a ** 2}+${b ** 2}}\right)`;
  const asymptotes = horizontalTransverse
    ? String.raw`y-${k}=\pm\frac{${b}}{${a}}(x-${h})`
    : String.raw`y-${k}=\pm\frac{${a}}{${b}}(x-${h})`;
  const directrices = horizontalTransverse
    ? String.raw`x=${h}\pm\frac{${a ** 2}}{\sqrt{${a ** 2}+${b ** 2}}}`
    : String.raw`y=${k}\pm\frac{${a ** 2}}{\sqrt{${a ** 2}+${b ** 2}}}`;
  const vertices = horizontalTransverse
    ? String.raw`V_{1,2}(${h}\pm${a},${k})`
    : String.raw`V_{1,2}(${h},${k}\pm${a})`;
  const coVertices = horizontalTransverse
    ? String.raw`U_{1,2}(${h},${k}\pm${b})`
    : String.raw`U_{1,2}(${h}\pm${b},${k})`;

  return (
    <section className="overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[linear-gradient(145deg,rgba(46,16,101,.36),rgba(12,18,39,.97))]">
      <header className="border-b border-white/10 px-5 py-5 sm:px-7">
        <h2 className="font-display text-xl font-black text-white sm:text-2xl">{copy.graphTitle}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">{copy.graphIntro}</p>
      </header>
      <div className="grid gap-4 p-3 sm:p-6 lg:grid-cols-[1.1fr_.9fr]">
        <div className="rounded-2xl border border-white/10 bg-[#07101f]/80 p-2">
          <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={copy.graphSvgLabel} className="h-auto w-full">
            <defs><pattern id="hyperbola-graph-grid" width="23" height="23" patternUnits="userSpaceOnUse"><path d="M23 0H0V23" fill="none" stroke="#64748b" strokeOpacity=".23" /></pattern><clipPath id="hyperbola-graph-clip"><rect x="1" y="1" width={width - 2} height={height - 2} /></clipPath></defs>
            <rect width={width} height={height} rx="16" fill="url(#hyperbola-graph-grid)" />
            <line x1="0" y1={originY} x2={width} y2={originY} stroke="#cbd5e1" strokeOpacity=".65" />
            <line x1={originX} y1="0" x2={originX} y2={height} stroke="#cbd5e1" strokeOpacity=".65" />
            <g clipPath="url(#hyperbola-graph-clip)">
              {asymptoteLines.map((line, index) => <line key={index} x1="0" y1={line.y1} x2={width} y2={line.y2} stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="6 5" />)}
              <path d={branchPath(-1)} fill="none" stroke="#67e8f9" strokeWidth="3.5" />
              <path d={branchPath(1)} fill="none" stroke="#67e8f9" strokeWidth="3.5" />
              {horizontalTransverse
                ? <line x1={xSvg(directrixOne)} y1="0" x2={xSvg(directrixOne)} y2={height} stroke="#f472b6" strokeWidth="1.5" strokeDasharray="4 5" />
                : <line x1="0" y1={ySvg(directrixOne)} x2={width} y2={ySvg(directrixOne)} stroke="#f472b6" strokeWidth="1.5" strokeDasharray="4 5" />}
              {horizontalTransverse
                ? <line x1={xSvg(directrixTwo)} y1="0" x2={xSvg(directrixTwo)} y2={height} stroke="#f472b6" strokeWidth="1.5" strokeDasharray="4 5" />
                : <line x1="0" y1={ySvg(directrixTwo)} x2={width} y2={ySvg(directrixTwo)} stroke="#f472b6" strokeWidth="1.5" strokeDasharray="4 5" />}
              <circle cx={xSvg(focusOne.x)} cy={ySvg(focusOne.y)} r="5" fill="#fbbf24" stroke="white" strokeWidth="1.5" />
              <circle cx={xSvg(focusTwo.x)} cy={ySvg(focusTwo.y)} r="5" fill="#fbbf24" stroke="white" strokeWidth="1.5" />
              <circle cx={xSvg(h)} cy={ySvg(k)} r="4" fill="#f472b6" />
            </g>
            <text x={xSvg(h) + 7} y={ySvg(k) - 7} fill="#f9a8d4" fontSize="12">C</text>
            <text x={xSvg(focusOne.x) + 7} y={ySvg(focusOne.y) - 7} fill="#fde68a" fontSize="11">F₁</text>
            <text x={xSvg(focusTwo.x) + 7} y={ySvg(focusTwo.y) - 7} fill="#fde68a" fontSize="11">F₂</text>
          </svg>
        </div>
        <div className="space-y-4">
          <Formula math={equation} tone="cyan" />
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-pink-200/15 bg-pink-300/[.06] p-3 text-xs text-slate-200">{copy.vertexLabel} <InlineMath math={vertices} /></div>
            <div className="rounded-xl border border-amber-200/15 bg-amber-300/[.06] p-3 text-xs text-slate-200">{copy.focusLabel} <InlineMath math={foci} /></div>
            <div className="col-span-2 rounded-xl border border-cyan-200/15 bg-cyan-300/[.06] p-3 text-xs text-slate-200">{copy.coVertexLabel} <InlineMath math={coVertices} /></div>
            <div className="col-span-2 rounded-xl border border-cyan-200/15 bg-cyan-300/[.06] p-3 text-xs text-slate-200">{copy.asymptoteLabel} <InlineMath math={asymptotes} /></div>
            <div className="col-span-2 rounded-xl border border-rose-200/15 bg-rose-300/[.06] p-3 text-xs text-slate-200">{copy.directrixLabel} <InlineMath math={directrices} /></div>
          </div>
          <label className="block text-xs font-bold text-slate-200" htmlFor="hyperbola-h">{copy.horizontalShift} · <InlineMath math={`h=${h}`} /></label>
          <input id="hyperbola-h" type="range" min="-2" max="2" step="1" value={h} onChange={(event) => setH(Number(event.target.value))} className="w-full accent-cyan-400" />
          <label className="block text-xs font-bold text-slate-200" htmlFor="hyperbola-k">{copy.verticalShift} · <InlineMath math={`k=${k}`} /></label>
          <input id="hyperbola-k" type="range" min="-2" max="2" step="1" value={k} onChange={(event) => setK(Number(event.target.value))} className="w-full accent-pink-400" />
          <label className="block text-xs font-bold text-slate-200" htmlFor="hyperbola-a">{copy.transverseAxis} · <InlineMath math={`a=${a}`} /></label>
          <input id="hyperbola-a" type="range" min="2" max="4" step="1" value={a} onChange={(event) => setA(Number(event.target.value))} className="w-full accent-amber-400" />
          <label className="block text-xs font-bold text-slate-200" htmlFor="hyperbola-b">{copy.conjugateAxis} · <InlineMath math={`b=${b}`} /></label>
          <input id="hyperbola-b" type="range" min="1" max="4" step="1" value={b} onChange={(event) => setB(Number(event.target.value))} className="w-full accent-violet-400" />
          <button type="button" onClick={() => setHorizontalTransverse((current) => !current)} className="w-full rounded-xl border border-violet-200/20 bg-violet-300/[.08] px-4 py-2.5 text-sm font-bold text-violet-50">{horizontalTransverse ? copy.vertical : copy.horizontal}</button>
        </div>
      </div>
    </section>
  );
};

const SmaHiperbolaIrisanKerucutPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes hyperbola-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        .hyperbola-bob{animation:hyperbola-bob 4s ease-in-out infinite}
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
                <BlockMath math="c^2=a^2+b^2,\quad e=\frac ca,\quad |PF_1-PF_2|=2a" />
              </div>
              <div className="hyperbola-bob rounded-2xl border border-cyan-200/20 bg-slate-950/35 p-4">
                <p className="mb-2 text-xs font-black uppercase tracking-wider text-cyan-100">{copy.formulaTitle}</p>
                <p className="text-[11px] text-slate-300">{copy.horizontal}</p>
                <BlockMath math="\frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1" />
                <p className="text-[11px] text-slate-300">{copy.vertical}</p>
                <BlockMath math="\frac{(y-k)^2}{a^2}-\frac{(x-h)^2}{b^2}=1" />
              </div>
            </div>
            <p className="mt-4 max-w-4xl rounded-xl border border-violet-200/15 bg-violet-300/[.06] px-4 py-3 text-sm leading-6 text-violet-50"><strong>{copy.goal}</strong></p>
          </div>
        </header>

        <ConicCutLab copy={copy} />
        <HyperbolaGraphLab copy={copy} />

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

export default SmaHiperbolaIrisanKerucutPage;
