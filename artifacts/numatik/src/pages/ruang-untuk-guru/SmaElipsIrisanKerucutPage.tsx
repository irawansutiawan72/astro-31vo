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
  title: "Elips",
  badge: "Buku Animasi Matematika · SMA · Irisan Kerucut",
  greeting: "Hai, penjelajah lintasan!",
  intro: "Elips adalah kurva tertutup yang rapi dan penuh pola. Setiap titik pada elips memiliki jumlah jarak yang tetap ke dua titik istimewa bernama fokus. Yuk, kenali sumbu, fokus, persamaan, dan cara elips muncul dari sebuah kerucut!",
  goal: "Setelah belajar, kamu dapat menulis persamaan elips, menentukan fokus dan eksentrisitas, melengkapkan kuadrat, serta menyusun garis singgung.",
  keyIdeaTitle: "Ringkasan intisari",
  keyIdea: "Elips merupakan himpunan titik yang jumlah jaraknya ke dua fokus selalu tetap. Perbandingan panjang kedua sumbunya menentukan bentuk elips; jarak pusat ke fokus diperoleh dari hubungan Pythagoras.",
  formulaTitle: "Bentuk baku berdasarkan pusat",
  focusLabel: "Fokus",
  vertexLabel: "Titik puncak",
  coVertexLabel: "Titik ujung sumbu minor",
  directrixLabel: "Direktriks",
  lessonTitle: "Jelajahi konsep dan contoh",
  problem: "Soal",
  solution: "Pembahasan langkah demi langkah",
  answer: "Kesimpulan",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  lessons: [
    { title: "Persamaan baku dan sumbu-sumbu elips", summary: "Pusat elips berada di tengah kurva. Sumbu mayor adalah arah yang lebih panjang, sedangkan sumbu minor adalah arah yang lebih pendek. Penyebut terbesar pada persamaan baku menunjukkan arah sumbu mayor dan nilainya adalah kuadrat setengah sumbu panjang.", task: "Tuliskan persamaan dari pusat dan panjang sumbu, atau bacalah pusat serta arah sumbu dari persamaan baku." },
    { title: "Fokus, eksentrisitas, dan direktriks", summary: "Fokus terletak pada sumbu mayor. Hubungan antara setengah sumbu dan jarak fokus mengikuti Teorema Pythagoras. Eksentrisitas menyatakan seberapa lonjong elips: nilainya makin dekat ke nol saat bentuknya makin menyerupai lingkaran.", task: "Tentukan fokus, eksentrisitas, panjang latus rectum, dan direktriks berdasarkan ukuran elips." },
    { title: "Melengkapkan kuadrat dari bentuk umum", summary: "Jika persamaan elips masih dikembangkan, kelompokkan suku kuadrat berdasarkan variabel, lalu lengkapi setiap kuadrat sempurna. Setelah konstanta dipindahkan, bagi kedua ruas agar sisi kanan bernilai satu.", task: "Ubah persamaan umum menjadi bentuk baku, kemudian tentukan pusat dan ukuran sumbu-sumbunya." },
    { title: "Garis singgung, luas, dan orbit", summary: "Garis singgung menyentuh elips pada satu titik. Luas elips bergantung pada kedua setengah sumbunya. Dalam model orbit, jumlah jarak dari benda ke dua fokus tetap, sehingga lintasannya dapat berbentuk elips.", task: "Hitung garis singgung atau gunakan ukuran dan fokus elips untuk menyelesaikan masalah geometri." },
  ],
  labTitle: "Studio potong kerucut",
  labIntro: "Atur kemiringan bidang potong. Jika bidang memotong satu bagian kerucut tanpa sejajar dengan garis pembentuknya, irisan yang terbentuk adalah elips.",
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
  graphTitle: "Bengkel grafik elips",
  graphIntro: "Geser pusat dan ubah kedua setengah sumbu untuk melihat puncak, fokus, dan bentuk elips berubah.",
  horizontalShift: "Pergeseran mendatar h",
  verticalShift: "Pergeseran tegak k",
  majorAxis: "Setengah sumbu mayor a",
  minorAxis: "Setengah sumbu minor b",
  horizontal: "Sumbu mayor horizontal",
  vertical: "Sumbu mayor vertikal",
  graphSvgLabel: "Grafik elips yang menunjukkan pusat, puncak, fokus, dan direktriks.",
  tipsTitle: "Tips dan trik cepat",
  tips: [
    "Penyebut terbesar menunjukkan arah sumbu mayor; jangan tertukar antara a dan b.",
    "Pada elips nyata, jarak pusat ke fokus selalu lebih kecil daripada setengah sumbu mayor.",
    "Fokus selalu berada di dalam elips. Jika a = b, kedua fokus berimpit dan elips menjadi lingkaran.",
    "Eksentrisitas kecil menghasilkan elips yang lebih bulat; nilai yang mendekati satu menghasilkan elips yang lebih lonjong.",
    "Garis singgung: masukkan titik singgung pada bentuk baku dengan mengganti kuadrat menjadi hasil kali koordinat.",
  ],
  closing: "Keren! Sekarang kamu bisa membaca elips dari persamaan, ukuran sumbu, fokus, maupun lintasan orbit.",
  motionNote: "Animasi otomatis dijeda sesuai preferensi perangkat; kemiringan tetap bisa diubah dengan penggeser.",
};
type Copy = typeof id;

const en: Copy = {
  title: "Ellipses",
  badge: "Animated Mathematics Book · High School · Conic Sections",
  greeting: "Hello, orbit explorers!",
  intro: "An ellipse is a smooth, closed curve full of patterns. At every point on it, the sum of the distances to two special points called foci stays constant. Let’s explore its axes, foci, equations, and how a cone can produce an ellipse!",
  goal: "By the end, you can write an ellipse equation, find its foci and eccentricity, complete the square, and construct a tangent line.",
  keyIdeaTitle: "Key idea",
  keyIdea: "An ellipse is the set of points whose distances to two foci have a constant sum. The ratio between its two axis lengths determines its shape; the center-to-focus distance follows from the Pythagorean relationship.",
  formulaTitle: "Standard forms by center",
  focusLabel: "Focus",
  vertexLabel: "Vertex",
  coVertexLabel: "Co-vertex",
  directrixLabel: "Directrix",
  lessonTitle: "Explore the ideas and examples",
  problem: "Problem",
  solution: "Step-by-step solution",
  answer: "Conclusion",
  difficulty: ["Easy", "Medium", "Hard"],
  lessons: [
    { title: "Standard equation and ellipse axes", summary: "The center lies in the middle of the ellipse. The major axis is the longer direction, and the minor axis is the shorter one. In standard form, the larger denominator shows the major-axis direction and is the square of the semi-major axis.", task: "Write an equation from the center and axis lengths, or read the center and axis direction from a standard equation." },
    { title: "Foci, eccentricity, and directrices", summary: "The foci lie along the major axis. The semi-axes and focal distance are related by the Pythagorean theorem. Eccentricity measures how stretched the ellipse is: it approaches zero as the shape becomes more circular.", task: "Find the foci, eccentricity, latus rectum length, and directrices from the ellipse dimensions." },
    { title: "Completing the square from general form", summary: "When an ellipse equation is expanded, group squared terms by variable and complete each square. Move the constant, then divide both sides so the right-hand side equals one.", task: "Convert a general equation to standard form, then identify its center and axis lengths." },
    { title: "Tangents, area, and orbits", summary: "A tangent touches an ellipse at one point. Its area depends on both semi-axes. In an orbit model, the sum of distances from an object to the two foci stays constant, so its path can be an ellipse.", task: "Find a tangent line or use an ellipse’s dimensions and foci to solve a geometry problem." },
  ],
  labTitle: "Cone-cutting studio",
  labIntro: "Adjust the cutting plane. When it intersects one cone nappe without running parallel to a generator, the cross-section is an ellipse.",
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
  graphTitle: "Ellipse graph workshop",
  graphIntro: "Move the center and change both semi-axes to see the vertices, foci, and ellipse shape respond.",
  horizontalShift: "Horizontal shift h",
  verticalShift: "Vertical shift k",
  majorAxis: "Semi-major axis a",
  minorAxis: "Semi-minor axis b",
  graphSvgLabel: "An ellipse graph showing its center, vertices, foci, and directrices.",
  tipsTitle: "Quick tips and tricks",
  tips: [
    "The larger denominator points along the major axis; do not mix up a and b.",
    "For a real ellipse, the center-to-focus distance is always less than the semi-major axis.",
    "The foci stay inside the ellipse. When a = b, the foci coincide and the ellipse is a circle.",
    "A small eccentricity gives a rounder ellipse; a value close to one gives a more elongated shape.",
    "Tangent shortcut: substitute the tangency point into the standard form, replacing each square with a coordinate product.",
  ],
  closing: "Great work! You can now read an ellipse from its equation, axes, foci, or orbital path.",
  motionNote: "Automatic animation is paused to respect your device preference; you can still adjust the plane tilt.",
};
const msMY: Copy = {
  title: "Elips",
  badge: "Buku Animasi Matematik · Sekolah Menengah · Keratan Kon",
  greeting: "Hai, peneroka orbit!",
  intro: "Elips ialah lengkung tertutup yang licin dan penuh pola. Pada setiap titiknya, jumlah jarak ke dua titik istimewa yang dipanggil fokus sentiasa tetap. Mari kenali paksi, fokus, persamaan dan cara kon menghasilkan elips!",
  goal: "Selepas belajar, kamu boleh menulis persamaan elips, menentukan fokus dan kesipian, melengkapkan kuasa dua serta membina garis tangen.",
  keyIdeaTitle: "Inti pati",
  keyIdea: "Elips ialah himpunan titik yang jumlah jaraknya kepada dua fokus sentiasa tetap. Nisbah panjang kedua-dua paksi menentukan bentuknya; jarak pusat ke fokus boleh diperoleh daripada hubungan Pythagoras.",
  formulaTitle: "Bentuk piawai berdasarkan pusat",
  focusLabel: "Fokus",
  vertexLabel: "Puncak",
  coVertexLabel: "Hujung paksi minor",
  directrixLabel: "Direktriks",
  lessonTitle: "Terokai konsep dan contoh",
  problem: "Soalan",
  solution: "Penyelesaian langkah demi langkah",
  answer: "Kesimpulan",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  lessons: [
    { title: "Persamaan piawai dan paksi elips", summary: "Pusat berada di tengah-tengah elips. Paksi major ialah arah yang lebih panjang, manakala paksi minor lebih pendek. Dalam bentuk piawai, penyebut yang lebih besar menunjukkan arah paksi major dan merupakan kuasa dua separuh paksi major.", task: "Tulis persamaan daripada pusat dan panjang paksi, atau kenal pasti pusat serta arah paksi daripada persamaan piawai." },
    { title: "Fokus, kesipian dan direktriks", summary: "Fokus terletak pada paksi major. Hubungan antara separuh paksi dan jarak fokus mengikuti Teorem Pythagoras. Kesipian menunjukkan kelonjongan elips: nilainya menghampiri sifar apabila bentuknya semakin menyerupai bulatan.", task: "Tentukan fokus, kesipian, panjang latus rectum dan direktriks daripada ukuran elips." },
    { title: "Melengkapkan kuasa dua daripada bentuk umum", summary: "Apabila persamaan elips dikembangkan, kumpulkan sebutan kuasa dua mengikut pemboleh ubah dan lengkapkan setiap kuasa dua. Pindahkan pemalar, kemudian bahagi kedua-dua belah supaya sebelah kanan bernilai satu.", task: "Tukarkan persamaan umum kepada bentuk piawai, kemudian tentukan pusat dan panjang paksi." },
    { title: "Garis tangen, luas dan orbit", summary: "Garis tangen menyentuh elips pada satu titik. Luasnya bergantung pada kedua-dua separuh paksi. Dalam model orbit, jumlah jarak objek kepada dua fokus sentiasa tetap, maka lintasannya boleh berbentuk elips.", task: "Cari garis tangen atau gunakan ukuran dan fokus elips untuk menyelesaikan masalah geometri." },
  ],
  labTitle: "Studio potongan kon",
  labIntro: "Laraskan kecondongan satah pemotong. Jika satah memotong satu bahagian kon tanpa selari dengan garis pembentuk, keratannya ialah elips.",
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
  graphTitle: "Bengkel graf elips",
  graphIntro: "Gerakkan pusat dan ubah kedua-dua separuh paksi untuk melihat perubahan pada bucu, fokus dan bentuk elips.",
  horizontalShift: "Anjakan mengufuk h",
  verticalShift: "Anjakan menegak k",
  majorAxis: "Separuh paksi major a",
  minorAxis: "Separuh paksi minor b",
  graphSvgLabel: "Graf elips yang menunjukkan pusat, bucu, fokus dan direktriks.",
  tipsTitle: "Petua dan helah pantas",
  tips: [
    "Penyebut yang lebih besar menunjukkan arah paksi major; jangan tertukar antara a dengan b.",
    "Bagi elips sebenar, jarak pusat ke fokus sentiasa lebih kecil daripada separuh paksi major.",
    "Fokus sentiasa di dalam elips. Jika a = b, kedua-dua fokus bertindih dan elips menjadi bulatan.",
    "Kesipian yang kecil menghasilkan elips yang lebih bulat; nilai yang hampir satu menghasilkan bentuk yang lebih lonjong.",
    "Petua tangen: gantikan kuasa dua dengan hasil darab koordinat titik sentuhan dalam bentuk piawai.",
  ],
  closing: "Syabas! Kini kamu boleh memahami elips melalui persamaan, paksi, fokus atau lintasan orbit.",
  motionNote: "Animasi automatik dijeda mengikut keutamaan peranti; kecondongan masih boleh diubah menggunakan peluncur.",
};
const ja: Copy = {
  title: "楕円",
  badge: "アニメーション数学 · 高校 · 円錐曲線",
  greeting: "軌道を探検しよう！",
  intro: "楕円は、なめらかで閉じた美しい曲線です。曲線上のどの点でも、二つの特別な点である焦点までの距離の和は一定です。軸や焦点、方程式、円錐から楕円ができる仕組みを見てみましょう！",
  goal: "学習後は、楕円の方程式を作り、焦点と離心率を求め、平方完成し、接線の式を作れるようになります。",
  keyIdeaTitle: "大切な考え方",
  keyIdea: "楕円は、二つの焦点までの距離の和が一定となる点の集まりです。二つの軸の長さの比が形を決め、中心から焦点までの距離は三平方の定理で求められます。",
  formulaTitle: "中心に基づく標準形",
  focusLabel: "焦点",
  vertexLabel: "頂点",
  coVertexLabel: "短軸端点",
  directrixLabel: "準線",
  lessonTitle: "概念と例題を見てみよう",
  problem: "問題",
  solution: "解き方",
  answer: "結論",
  difficulty: ["基本", "標準", "発展"],
  lessons: [
    { title: "標準方程式と楕円の軸", summary: "楕円の中心は曲線の中央にあります。長軸は長い方向、短軸は短い方向です。標準形では、大きい分母が長軸の向きを示し、その値は長半径の二乗です。", task: "中心と軸の長さから方程式を作るか、標準方程式から中心と軸の向きを読み取りましょう。" },
    { title: "焦点・離心率・準線", summary: "焦点は長軸上にあります。半径と焦点までの距離には三平方の定理の関係があります。離心率は楕円の細長さを表し、円に近づくほどゼロに近くなります。", task: "楕円の大きさから焦点、離心率、通径の長さ、準線を求めましょう。" },
    { title: "一般形から平方完成", summary: "展開された楕円の式では、変数ごとに二乗項をまとめ、それぞれ平方完成します。定数を移項し、右辺が一になるよう両辺を割ります。", task: "一般形を標準形に変換し、中心と軸の長さを求めましょう。" },
    { title: "接線・面積・軌道", summary: "接線は楕円に一点で接します。面積は二つの半径で決まります。軌道モデルでは、物体から二つの焦点までの距離の和が一定となり、楕円形の軌道になります。", task: "接線を求めるか、楕円の大きさと焦点を使って幾何の問題を解きましょう。" },
  ],
  labTitle: "円錐カットスタジオ",
  labIntro: "切断面の傾きを調整しよう。円錐の一方を切り、母線と平行でなければ、切り口は楕円になります。",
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
  graphTitle: "楕円グラフ工房",
  graphIntro: "中心を動かし、二つの半径を変えて、頂点・焦点・楕円の形を観察しましょう。",
  horizontalShift: "水平方向の移動 h",
  verticalShift: "垂直方向の移動 k",
  majorAxis: "長半径 a",
  minorAxis: "短半径 b",
  graphSvgLabel: "中心・頂点・焦点・準線を示す楕円のグラフ。",
  tipsTitle: "すばやく解くコツ",
  tips: [
    "大きい分母が長軸の向きを示します。a と b を取り違えないようにしましょう。",
    "楕円では、中心から焦点までの距離は長半径より必ず短くなります。",
    "焦点は楕円の内側にあります。a = b なら焦点が重なり、楕円は円になります。",
    "離心率が小さいほど円に近く、1 に近いほど細長い楕円になります。",
    "接線のコツ：標準形の二乗を接点の座標の積に置き換えます。",
  ],
  closing: "よくできました！方程式や軸、焦点、軌道から楕円を読み取れるようになりましたね。",
  motionNote: "端末の設定に合わせて自動アニメーションを停止しています。スライダーで傾きを調整できます。",
};
const zhCN: Copy = {
  title: "椭圆",
  badge: "数学动画书 · 高中 · 圆锥曲线",
  greeting: "轨道探索开始啦！",
  intro: "椭圆是一条平滑、封闭且充满规律的曲线。椭圆上任意一点到两个特殊点（焦点）的距离之和始终不变。一起认识它的轴、焦点、方程，以及圆锥如何切出椭圆吧！",
  goal: "学完后，你将能够写出椭圆方程、求焦点和离心率、配方，并写出切线方程。",
  keyIdeaTitle: "核心概念",
  keyIdea: "椭圆是到两个焦点的距离之和为定值的点的集合。两条轴的长度比例决定椭圆形状；中心到焦点的距离可由勾股关系求出。",
  formulaTitle: "按中心表示的标准形式",
  focusLabel: "焦点",
  vertexLabel: "顶点",
  coVertexLabel: "短轴端点",
  directrixLabel: "准线",
  lessonTitle: "探索概念与例题",
  problem: "题目",
  solution: "逐步解答",
  answer: "结论",
  difficulty: ["简单", "中等", "困难"],
  lessons: [
    { title: "标准方程与椭圆的轴", summary: "椭圆中心位于曲线中间。较长方向是长轴，较短方向是短轴。在标准形式中，较大的分母表示长轴方向，并等于长半轴的平方。", task: "根据中心和轴长写出方程，或从标准方程读出中心和轴的方向。" },
    { title: "焦点、离心率与准线", summary: "焦点位于长轴上。半轴与焦点距离满足勾股定理关系。离心率表示椭圆的扁长程度；形状越接近圆，离心率越接近零。", task: "根据椭圆尺寸求焦点、离心率、通径长度和准线。" },
    { title: "一般形式配方", summary: "若椭圆方程已展开，先按变量归类平方项，再分别配方。移项常数后，两边同时除以适当的数，使右边等于一。", task: "把一般方程化为标准形式，再确定中心和半轴长度。" },
    { title: "切线、面积与轨道", summary: "切线在一点处与椭圆相切。椭圆面积由两条半轴决定。在轨道模型中，物体到两个焦点的距离之和保持不变，因此轨迹可以是椭圆。", task: "求切线方程，或利用椭圆尺寸和焦点解决几何问题。" },
  ],
  labTitle: "圆锥切割实验室",
  labIntro: "调整切割平面的倾角。平面切过圆锥的一部分且不平行于母线时，截线为椭圆。",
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
  graphTitle: "椭圆图像实验台",
  graphIntro: "移动中心并改变两条半轴，观察顶点、焦点和椭圆形状的变化。",
  horizontalShift: "水平移动 h",
  verticalShift: "竖直移动 k",
  majorAxis: "长半轴 a",
  minorAxis: "短半轴 b",
  graphSvgLabel: "显示中心、顶点、焦点和准线的椭圆图像。",
  tipsTitle: "快速技巧",
  tips: [
    "较大的分母表示长轴方向；不要混淆 a 和 b。",
    "真实椭圆的中心到焦点距离始终小于长半轴。",
    "焦点始终在椭圆内部。若 a = b，两个焦点重合，椭圆就变成圆。",
    "离心率越小，椭圆越接近圆；离心率越接近一，椭圆越狭长。",
    "切线技巧：在标准方程中，把平方项替换为切点坐标的乘积。",
  ],
  closing: "太棒了！现在你能从方程、轴、焦点和轨道中认识椭圆了。",
  motionNote: "已根据设备偏好暂停自动动画；仍可使用滑块调整倾角。",
};
const ru: Copy = {
  title: "Эллипс",
  badge: "Анимированный учебник математики · Старшая школа · Конические сечения",
  greeting: "Привет, исследователи орбит!",
  intro: "Эллипс — плавная замкнутая кривая с красивыми закономерностями. Для любой её точки сумма расстояний до двух особых точек, фокусов, постоянна. Давайте изучим оси, фокусы, уравнения и сечение конуса!",
  goal: "После занятия вы научитесь составлять уравнение эллипса, находить фокусы и эксцентриситет, выделять полный квадрат и записывать уравнение касательной.",
  keyIdeaTitle: "Главная идея",
  keyIdea: "Эллипс — это множество точек, для которых сумма расстояний до двух фокусов постоянна. Соотношение длин осей задаёт его форму; расстояние от центра до фокуса находится по теореме Пифагора.",
  formulaTitle: "Канонические формы по центру",
  focusLabel: "Фокус",
  vertexLabel: "Вершина",
  coVertexLabel: "Конец малой оси",
  directrixLabel: "Директриса",
  lessonTitle: "Изучаем понятия и примеры",
  problem: "Задача",
  solution: "Решение по шагам",
  answer: "Вывод",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  lessons: [
    { title: "Каноническое уравнение и оси эллипса", summary: "Центр находится посередине эллипса. Большая ось задаёт длинное направление, малая — короткое. В каноническом уравнении больший знаменатель указывает направление большой оси и равен квадрату большой полуоси.", task: "Составьте уравнение по центру и длинам осей или определите центр и направление осей по каноническому уравнению." },
    { title: "Фокусы, эксцентриситет и директрисы", summary: "Фокусы лежат на большой оси. Полуоси и расстояние до фокуса связаны теоремой Пифагора. Эксцентриситет показывает вытянутость эллипса: чем ближе форма к окружности, тем ближе он к нулю.", task: "Найдите фокусы, эксцентриситет, длину фокальной хорды и директрисы по размерам эллипса." },
    { title: "Выделение полного квадрата", summary: "В раскрытом уравнении эллипса сгруппируйте квадратичные члены по переменным и выделите полный квадрат в каждой группе. Перенесите константу и разделите обе части так, чтобы справа получилась единица.", task: "Преобразуйте общее уравнение к канонической форме и определите центр и полуоси." },
    { title: "Касательные, площадь и орбиты", summary: "Касательная касается эллипса в одной точке. Площадь определяется обеими полуосями. В модели орбиты сумма расстояний от объекта до двух фокусов постоянна, поэтому траектория может быть эллиптической.", task: "Найдите касательную или решите геометрическую задачу по размерам и фокусам эллипса." },
  ],
  labTitle: "Студия сечения конуса",
  labIntro: "Меняйте наклон секущей плоскости. Если плоскость пересекает одну часть конуса и не параллельна образующей, сечение будет эллипсом.",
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
  graphTitle: "Мастерская графиков эллипса",
  graphIntro: "Перемещайте центр и меняйте обе полуоси, чтобы наблюдать за вершинами, фокусами и формой эллипса.",
  horizontalShift: "Горизонтальный сдвиг h",
  verticalShift: "Вертикальный сдвиг k",
  majorAxis: "Большая полуось a",
  minorAxis: "Малая полуось b",
  graphSvgLabel: "График эллипса с центром, вершинами, фокусами и директрисами.",
  tipsTitle: "Быстрые подсказки",
  tips: [
    "Больший знаменатель указывает направление большой оси; не путайте a и b.",
    "У действительного эллипса расстояние от центра до фокуса всегда меньше большой полуоси.",
    "Фокусы всегда внутри эллипса. При a = b они совпадают, и эллипс становится окружностью.",
    "Чем меньше эксцентриситет, тем ближе эллипс к окружности; значение около единицы означает более вытянутую форму.",
    "Подсказка для касательной: в каноническом уравнении замените квадрат произведением координат точки касания.",
  ],
  closing: "Отлично! Теперь вы умеете распознавать эллипс по уравнению, осям, фокусам и орбите.",
  motionNote: "Автоматическая анимация приостановлена согласно настройкам устройства; наклон можно менять ползунком.",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, Copy>;

const examples = [
  [
    { question: String.raw`C(1,-2),\quad a=5,\quad b=3`, steps: [String.raw`a^2=25,\quad b^2=9`, String.raw`\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1`, String.raw`\frac{(x-1)^2}{25}+\frac{(y+2)^2}{9}=1`], result: String.raw`\frac{(x-1)^2}{25}+\frac{(y+2)^2}{9}=1` },
    { question: String.raw`\frac{(x+2)^2}{16}+\frac{(y-1)^2}{9}=1`, steps: [String.raw`C(-2,1)`, String.raw`a^2=16>b^2=9`, String.raw`a=4,\quad b=3`], result: String.raw`C(-2,1),\quad a=4>b=3,\quad V_1(-6,1),\quad V_2(2,1)` },
    { question: String.raw`C(1,-2),\quad \vec a\parallel y,\quad a=5,\quad b=2`, steps: [String.raw`a^2=25,\quad b^2=4`, String.raw`\frac{(x-h)^2}{b^2}+\frac{(y-k)^2}{a^2}=1`, String.raw`\frac{(x-1)^2}{4}+\frac{(y+2)^2}{25}=1`], result: String.raw`\frac{(x-1)^2}{4}+\frac{(y+2)^2}{25}=1` },
  ],
  [
    { question: String.raw`\frac{x^2}{25}+\frac{y^2}{9}=1`, steps: [String.raw`a=5,\quad b=3`, String.raw`c^2=a^2-b^2=25-9=16\Rightarrow c=4`, String.raw`e=\frac ca=\frac45,\quad \ell=\frac{2b^2}{a}=\frac{18}{5}`], result: String.raw`F(\pm4,0),\quad x=\pm\frac{25}{4},\quad e=\frac45,\quad \ell=\frac{18}{5}` },
    { question: String.raw`\frac{(x-3)^2}{36}+\frac{(y+2)^2}{20}=1`, steps: [String.raw`C(3,-2),\quad a=6,\quad b=2\sqrt5`, String.raw`c=\sqrt{36-20}=4,\quad e=\frac46=\frac23`, String.raw`\ell=\frac{2(20)}6=\frac{20}{3}`], result: String.raw`F(-1,-2),(7,-2),\quad x=-6,12,\quad \ell=\frac{20}{3}` },
    { question: String.raw`C(-1,2),\quad F(-1,6),\quad a=5,\quad \vec a\parallel y`, steps: [String.raw`c=6-2=4`, String.raw`b^2=a^2-c^2=25-16=9\Rightarrow b=3`, String.raw`e=\frac45,\quad y=2\pm\frac{a}{e}`], result: String.raw`\frac{(x+1)^2}{9}+\frac{(y-2)^2}{25}=1,\quad y=\frac{33}{4},-\frac{17}{4}` },
  ],
  [
    { question: String.raw`9x^2+16y^2-144=0`, steps: [String.raw`9x^2+16y^2=144`, String.raw`\frac{x^2}{16}+\frac{y^2}{9}=1`, String.raw`a=4,\quad b=3`], result: String.raw`C(0,0),\quad a\parallel x` },
    { question: String.raw`9x^2+4y^2-54x+16y+61=0`, steps: [String.raw`9(x^2-6x)+4(y^2+4y)=-61`, String.raw`9\bigl((x-3)^2-9\bigr)+4\bigl((y+2)^2-4\bigr)=-61`, String.raw`9(x-3)^2+4(y+2)^2=36`], result: String.raw`\frac{(x-3)^2}{4}+\frac{(y+2)^2}{9}=1,\quad C(3,-2)` },
    { question: String.raw`4x^2+9y^2+16x-36y+16=0`, steps: [String.raw`4(x^2+4x)+9(y^2-4y)=-16`, String.raw`4\bigl((x+2)^2-4\bigr)+9\bigl((y-2)^2-4\bigr)=-16`, String.raw`4(x+2)^2+9(y-2)^2=36`], result: String.raw`\frac{(x+2)^2}{9}+\frac{(y-2)^2}{4}=1,\quad C(-2,2)` },
  ],
  [
    { question: String.raw`\frac{x^2}{25}+\frac{y^2}{9}=1,\quad P\left(3,\frac{12}{5}\right)`, steps: [String.raw`\frac{xx_1}{25}+\frac{yy_1}{9}=1`, String.raw`\frac{3x}{25}+\frac{4y}{15}=1`, String.raw`9x+20y=75`], result: String.raw`9x+20y=75` },
    { question: String.raw`\frac{(x-1)^2}{9}+\frac{(y+2)^2}{4}=1,\quad P\left(1+\frac{3}{\sqrt2},-2+\sqrt2\right)`, steps: [String.raw`\frac{(x_1-h)(x-h)}{a^2}+\frac{(y_1-k)(y-k)}{b^2}=1`, String.raw`\frac{x-1}{3\sqrt2}+\frac{y+2}{2\sqrt2}=1`, String.raw`2x+3y+4=6\sqrt2`], result: String.raw`2x+3y+4=6\sqrt2` },
    { question: String.raw`2a=20,\quad 2c=12`, steps: [String.raw`a=10,\quad c=6`, String.raw`b^2=a^2-c^2=100-36=64\Rightarrow b=8`, String.raw`A=\pi ab=\pi(10)(8)`], result: String.raw`b=8,\quad e=\frac35,\quad A=80\pi` },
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
  <section id={`ellipse-lesson-${index + 1}`} className="scroll-mt-8 space-y-5">
    <header className="flex items-start gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-cyan-200/20 bg-cyan-300/[.08] font-display text-sm font-black text-cyan-100">{String(index + 1).padStart(2, "0")}</span>
      <div>
        <h2 className="font-display text-2xl font-black text-white sm:text-3xl">{lesson.title}</h2>
        <p className="mt-2 text-sm leading-7 text-slate-300"><strong className="text-cyan-100">{copy.keyIdeaTitle}:</strong> {lesson.summary}</p>
      </div>
    </header>
    <div className="rounded-2xl border border-amber-200/15 bg-amber-200/[.045] p-4 text-sm leading-6 text-amber-50"><strong>{copy.problem}:</strong> {lesson.task}</div>
    {index === 1 && <div className="grid gap-3 md:grid-cols-2"><Formula math="c^2=a^2-b^2,\quad e=\frac ca,\quad \ell=\frac{2b^2}{a},\quad PF_1+PF_2=2a" tone="violet" /><Formula math="x=h\pm\frac ae,\quad y=k\pm\frac ae" tone="amber" /></div>}
    {index === 3 && <div className="grid gap-3 md:grid-cols-2"><Formula math="\frac{(x_1-h)(x-h)}{a^2}+\frac{(y_1-k)(y-k)}{b^2}=1" tone="cyan" /><Formula math="A=\pi ab" tone="emerald" /></div>}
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
  const [angle, setAngle] = useState(35);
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
              <linearGradient id="ellipse-cone-fill" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#22d3ee" stopOpacity=".26" /><stop offset="1" stopColor="#8b5cf6" stopOpacity=".12" /></linearGradient>
              <linearGradient id="ellipse-plane-fill"><stop stopColor="#fbbf24" stopOpacity=".03" /><stop offset=".5" stopColor="#fbbf24" stopOpacity=".32" /><stop offset="1" stopColor="#fb7185" stopOpacity=".12" /></linearGradient>
              <pattern id="ellipse-cone-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#64748b" strokeOpacity=".15" /></pattern>
            </defs>
            <rect width="600" height="330" rx="20" fill="url(#ellipse-cone-grid)" />
            <path d="M300 156 L245 38 A65 15 0 0 0 355 38 Z" fill="url(#ellipse-cone-fill)" stroke="#67e8f9" strokeOpacity=".8" strokeWidth="2" />
            <path d="M300 156 L245 274 A65 15 0 0 1 355 274 Z" fill="url(#ellipse-cone-fill)" stroke="#67e8f9" strokeOpacity=".55" strokeWidth="2" />
            <ellipse cx="300" cy="38" rx="55" ry="15" fill="none" stroke="#67e8f9" strokeOpacity=".55" strokeWidth="1.5" />
            <ellipse cx="300" cy="274" rx="55" ry="15" fill="none" stroke="#67e8f9" strokeOpacity=".45" strokeWidth="1.5" />
            <line x1="300" y1="19" x2="300" y2="300" stroke="#94a3b8" strokeOpacity=".45" strokeDasharray="5 6" />
            <g transform={`rotate(${-angle} 350 145)`}>
              <path d="M135 126 H465 V164 H135 Z" fill="url(#ellipse-plane-fill)" stroke="#fbbf24" strokeWidth="2" />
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
          <label htmlFor="ellipse-cut-angle" className="block text-sm font-bold text-slate-200">{copy.angleLabel} · <InlineMath math={`\\theta=${angle}^\\circ`} /></label>
          <input id="ellipse-cut-angle" type="range" min="0" max="80" step="1" value={angle} onChange={(event) => { setPlaying(false); setAngle(Number(event.target.value)); }} className="w-full accent-pink-400" />
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
            <p><InlineMath math="0^\circ" /> · {copy.cutCircle}</p><p><InlineMath math="1^\circ\!-\!64^\circ" /> · {copy.cutEllipse}</p>
            <p><InlineMath math="65^\circ" /> · {copy.cutParabola}</p><p><InlineMath math="66^\circ\!-\!80^\circ" /> · {copy.cutHyperbola}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { playPopSound(); setPlaying((current) => !current); }} disabled={shouldReduceMotion} className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/20 bg-cyan-300/[.08] px-4 py-2 text-xs font-bold text-cyan-50 disabled:cursor-not-allowed disabled:opacity-50">
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{playing ? copy.pause : copy.play}
            </button>
            <button type="button" onClick={() => { setPlaying(false); setAngle(35); }} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.05] px-4 py-2 text-xs font-bold text-white"><RotateCcw className="h-4 w-4" aria-hidden="true" />{copy.reset}</button>
          </div>
          {shouldReduceMotion && <p className="text-xs leading-5 text-slate-400">{copy.motionNote}</p>}
        </div>
      </div>
    </section>
  );
};

const EllipseGraphLab = ({ copy }: { copy: Copy }) => {
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);
  const [a, setA] = useState(4);
  const [minorAxisValue, setMinorAxisValue] = useState(2);
  const [horizontalMajor, setHorizontalMajor] = useState(true);
  const b = Math.min(a, minorAxisValue);
  const c = Math.sqrt(a * a - b * b);
  const eccentricity = c / a;
  const width = 560;
  const height = 320;
  const originX = width / 2;
  const originY = height / 2;
  const scale = 23;
  const xSvg = (x: number) => originX + x * scale;
  const ySvg = (y: number) => originY - y * scale;
  const rx = (horizontalMajor ? a : b) * scale;
  const ry = (horizontalMajor ? b : a) * scale;
  const focusOne = horizontalMajor ? { x: h - c, y: k } : { x: h, y: k - c };
  const focusTwo = horizontalMajor ? { x: h + c, y: k } : { x: h, y: k + c };
  const directrixOne = horizontalMajor ? h - (c === 0 ? 0 : a / eccentricity) : k - (c === 0 ? 0 : a / eccentricity);
  const directrixTwo = horizontalMajor ? h + (c === 0 ? 0 : a / eccentricity) : k + (c === 0 ? 0 : a / eccentricity);
  const shift = (value: number) => value < 0 ? `+${Math.abs(value)}` : value > 0 ? `-${value}` : "";
  const ellipseEquation = horizontalMajor
    ? String.raw`\frac{(x${shift(h)})^2}{${a ** 2}}+\frac{(y${shift(k)})^2}{${b ** 2}}=1`
    : String.raw`\frac{(x${shift(h)})^2}{${b ** 2}}+\frac{(y${shift(k)})^2}{${a ** 2}}=1`;
  const vertices = horizontalMajor
    ? String.raw`V_{1,2}(${h}\pm${a},${k})`
    : String.raw`V_{1,2}(${h},${k}\pm${a})`;
  const coVertices = horizontalMajor
    ? String.raw`U_{1,2}(${h},${k}\pm${b})`
    : String.raw`U_{1,2}(${h}\pm${b},${k})`;
  const focusEquation = horizontalMajor
    ? String.raw`F_{1,2}\left(${h}\pm\sqrt{${a ** 2}-${b ** 2}},${k}\right)`
    : String.raw`F_{1,2}\left(${h},${k}\pm\sqrt{${a ** 2}-${b ** 2}}\right)`;
  const directrixEquation = horizontalMajor
    ? String.raw`x=${h}\pm\frac{${a ** 2}}{\sqrt{${a ** 2}-${b ** 2}}}`
    : String.raw`y=${k}\pm\frac{${a ** 2}}{\sqrt{${a ** 2}-${b ** 2}}}`;

  return (
    <section className="overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[linear-gradient(145deg,rgba(46,16,101,.36),rgba(12,18,39,.97))]">
      <header className="border-b border-white/10 px-5 py-5 sm:px-7">
        <h2 className="font-display text-xl font-black text-white sm:text-2xl">{copy.graphTitle}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">{copy.graphIntro}</p>
      </header>
      <div className="grid gap-4 p-3 sm:p-6 lg:grid-cols-[1.1fr_.9fr]">
        <div className="rounded-2xl border border-white/10 bg-[#07101f]/80 p-2">
          <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={copy.graphSvgLabel} className="h-auto w-full">
            <defs>
              <pattern id="ellipse-graph-grid" width="23" height="23" patternUnits="userSpaceOnUse"><path d="M23 0H0V23" fill="none" stroke="#64748b" strokeOpacity=".23" /></pattern>
              <clipPath id="ellipse-graph-clip"><rect x="1" y="1" width={width - 2} height={height - 2} /></clipPath>
            </defs>
            <rect width={width} height={height} rx="16" fill="url(#ellipse-graph-grid)" />
            <line x1="0" y1={originY} x2={width} y2={originY} stroke="#cbd5e1" strokeOpacity=".65" />
            <line x1={originX} y1="0" x2={originX} y2={height} stroke="#cbd5e1" strokeOpacity=".65" />
            <g clipPath="url(#ellipse-graph-clip)">
              {c > 0 && (horizontalMajor
                ? <><line x1={xSvg(directrixOne)} y1="0" x2={xSvg(directrixOne)} y2={height} stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="6 5" /><line x1={xSvg(directrixTwo)} y1="0" x2={xSvg(directrixTwo)} y2={height} stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="6 5" /></>
                : <><line x1="0" y1={ySvg(directrixOne)} x2={width} y2={ySvg(directrixOne)} stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="6 5" /><line x1="0" y1={ySvg(directrixTwo)} x2={width} y2={ySvg(directrixTwo)} stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="6 5" /></>)}
              <ellipse cx={xSvg(h)} cy={ySvg(k)} rx={rx} ry={ry} fill="#22d3ee" fillOpacity=".08" stroke="#67e8f9" strokeWidth="3.5" />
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
          <Formula math={ellipseEquation} tone="cyan" />
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-pink-200/15 bg-pink-300/[.06] p-3 text-xs text-slate-200">{copy.vertexLabel} <InlineMath math={vertices} /></div>
            <div className="rounded-xl border border-amber-200/15 bg-amber-300/[.06] p-3 text-xs text-slate-200">{copy.focusLabel} <InlineMath math={focusEquation} /></div>
            <div className="rounded-xl border border-cyan-200/15 bg-cyan-300/[.06] p-3 text-xs text-slate-200">{copy.coVertexLabel} <InlineMath math={coVertices} /></div>
            <div className="rounded-xl border border-violet-200/15 bg-violet-300/[.06] p-3 text-xs text-slate-200">e <InlineMath math={`e=\\frac{\\sqrt{${a ** 2}-${b ** 2}}}{${a}}`} /></div>
          </div>
          {c > 0 && <div className="rounded-xl border border-amber-200/15 bg-amber-300/[.06] p-3 text-xs text-slate-200">{copy.directrixLabel} <InlineMath math={directrixEquation} /></div>}
          <label className="block text-xs font-bold text-slate-200" htmlFor="ellipse-h">{copy.horizontalShift} · <InlineMath math={`h=${h}`} /></label>
          <input id="ellipse-h" type="range" min="-2" max="2" step="1" value={h} onChange={(event) => setH(Number(event.target.value))} className="w-full accent-cyan-400" />
          <label className="block text-xs font-bold text-slate-200" htmlFor="ellipse-k">{copy.verticalShift} · <InlineMath math={`k=${k}`} /></label>
          <input id="ellipse-k" type="range" min="-2" max="2" step="1" value={k} onChange={(event) => setK(Number(event.target.value))} className="w-full accent-pink-400" />
          <label className="block text-xs font-bold text-slate-200" htmlFor="ellipse-a">{copy.majorAxis} · <InlineMath math={`a=${a}`} /></label>
          <input id="ellipse-a" type="range" min="2" max="5" step="1" value={a} onChange={(event) => setA(Number(event.target.value))} className="w-full accent-amber-400" />
          <label className="block text-xs font-bold text-slate-200" htmlFor="ellipse-b">{copy.minorAxis} · <InlineMath math={`b=${b}`} /></label>
          <input id="ellipse-b" type="range" min="1" max={a} step="1" value={b} onChange={(event) => setMinorAxisValue(Number(event.target.value))} className="w-full accent-violet-400" />
          <button type="button" onClick={() => setHorizontalMajor((current) => !current)} className="w-full rounded-xl border border-violet-200/20 bg-violet-300/[.08] px-4 py-2.5 text-sm font-bold text-violet-50">{horizontalMajor ? copy.vertical : copy.horizontal}</button>
        </div>
      </div>
    </section>
  );
};

const SmaElipsIrisanKerucutPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes ellipse-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        .ellipse-bob{animation:ellipse-bob 4s ease-in-out infinite}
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
                <BlockMath math="c^2=a^2-b^2,\quad e=\frac ca,\quad A=\pi ab" />
              </div>
              <div className="ellipse-bob rounded-2xl border border-cyan-200/20 bg-slate-950/35 p-4">
                <p className="mb-2 text-xs font-black uppercase tracking-wider text-cyan-100">{copy.formulaTitle}</p>
                <p className="text-[11px] text-slate-300">{copy.horizontal}</p>
                <BlockMath math="\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1" />
                <p className="text-[11px] text-slate-300">{copy.vertical}</p>
                <BlockMath math="\frac{(x-h)^2}{b^2}+\frac{(y-k)^2}{a^2}=1" />
              </div>
            </div>
            <p className="mt-4 max-w-4xl rounded-xl border border-violet-200/15 bg-violet-300/[.06] px-4 py-3 text-sm leading-6 text-violet-50"><strong>{copy.goal}</strong></p>
          </div>
        </header>

        <ConicCutLab copy={copy} />
        <EllipseGraphLab copy={copy} />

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

export default SmaElipsIrisanKerucutPage;
