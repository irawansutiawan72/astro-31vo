import { useEffect, useState } from "react";
import { Activity, Check, Lightbulb, Pause, Play, Sparkles } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

const id = {
  title: "Penerapan Turunan Fungsi",
  subtitle: "SMA · Turunan Fungsi · Aplikasi dalam Berbagai Situasi",
  greeting: "Hai, Sobat Numatik!",
  intro: "Turunan bukan hanya rumus di papan tulis. Ia membantu kita menentukan arah dan kemiringan kurva, mencari nilai terbaik, serta membaca perubahan gerak. Di halaman ini, kita akan menjelajahi enam penerapannya dengan contoh bertahap dan simulasi yang bisa dimainkan.",
  topicTitles: [
    "Persamaan Garis Singgung dan Normal Kurva",
    "Fungsi Naik dan Turun",
    "Nilai Stasioner",
    "Masalah Optimasi",
    "Kecepatan dan Percepatan",
    "Menggambar Sketsa Grafik Fungsi",
  ],
  summaries: [
    "Turunan di suatu titik adalah gradien garis singgung. Garis normal tegak lurus pada garis singgung, sehingga gradiennya merupakan negatif kebalikan jika gradien singgung tidak nol.",
    "Tanda turunan menunjukkan arah perubahan fungsi: turunan positif berarti fungsi naik, sedangkan turunan negatif berarti fungsi turun.",
    "Titik stasioner terjadi saat turunan pertama bernilai nol. Perubahan tanda turunan atau turunan kedua membantu mengklasifikasikan maksimum dan minimum lokal.",
    "Optimasi mengubah situasi menjadi fungsi tujuan, memakai kendala untuk menyederhanakannya, lalu mencari nilai ekstrem dengan turunan.",
    "Jika posisi dinyatakan sebagai fungsi waktu, turunan pertama adalah kecepatan dan turunan kedua adalah percepatan.",
    "Sketsa grafik dibangun dari informasi penting: titik potong, interval naik/turun, titik stasioner, dan perilaku ujung atau asimtot.",
  ],
  tipTexts: [
    "Substitusikan koordinat titik ke fungsi sebelum menghitung gradien singgung.",
    "Jangan lupa memisahkan interval di titik saat turunan tidak terdefinisi.",
    "Periksa perubahan tanda f' di sekitar titik agar jenis stasionernya jelas.",
    "Tuliskan kendala terlebih dahulu, lalu pastikan solusi berada di domain yang masuk akal.",
    "Perhatikan satuan waktu; jika posisi meter dan waktu sekon, kecepatan dalam m/s.",
    "Tandai titik potong dan titik kritis dahulu, baru hubungkan bentuk kurva dengan halus.",
  ],
  question: "Tentukan",
  solution: "Langkah penyelesaian",
  result: "Kesimpulan",
  easy: "Mudah",
  medium: "Sedang",
  hard: "Sulit",
  levels: ["Mudah", "Sedang", "Sulit"],
  practiceTitle: "Coba Simulasi",
  practiceText: "Pilih penerapan, lalu geser pengatur atau tekan mainkan. Lihat bagaimana titik, kemiringan, luas, atau gerak berubah.",
  selectTopic: "Pilih penerapan turunan",
  play: "Mainkan",
  pause: "Jeda",
  parameter: "Pengatur",
  liveValue: "Nilai saat ini",
  interactiveLabels: ["Posisi titik x", "Posisi x", "Posisi x", "Lebar persegi panjang", "Waktu t", "Posisi x"],
  interactiveValues: ["Gradien singgung", "Tanda turunan", "Nilai fungsi", "Luas", "Kecepatan", "Nilai fungsi"],
  diagramLabels: [
    "Grafik parabola dengan garis singgung dan garis normal pada titik yang dapat digeser.",
    "Grafik fungsi dengan bagian naik dan bagian turun yang diberi warna berbeda.",
    "Grafik parabola dengan titik stasioner yang dapat digeser.",
    "Persegi panjang interaktif dengan keliling tetap dan ukuran sisi yang berubah.",
    "Animasi posisi sebuah benda yang bergerak sepanjang garis waktu.",
    "Sketsa parabola yang menunjukkan titik-titik penting.",
  ],
  visualText: ["garis singgung", "garis normal", "naik", "turun", "stasioner", "keliling tetap", "posisi", "waktu", "titik potong"],
  tipTitle: "Tips & trik",
  closing: "Mantap! Kamu sudah melihat bagaimana turunan menghubungkan kemiringan, perubahan, gerak, dan nilai terbaik. Terus berlatih membaca informasi sebelum memilih rumus.",
  tipPrefix: "Catatan penting",
  tangentPrompt: "Cari persamaan garis singgung dan garis normal kurva pada titik yang ditentukan.",
  monotonicPrompt: "Tentukan interval fungsi naik dan turun.",
  stationaryPrompt: "Tentukan titik stasioner dan jenisnya.",
  optimizePrompt: "Tentukan ukuran yang menghasilkan nilai optimum.",
  motionPrompt: "Tentukan kecepatan dan percepatan pada waktu yang diminta.",
  sketchPrompt: "Tentukan ciri penting, lalu gunakan untuk membuat sketsa grafik.",
};

type T = typeof id;
const en: T = {
  title: "Applications of Derivatives",
  subtitle: "High School · Derivatives · Applications in Context",
  greeting: "Hi, Numatik friends!",
  intro: "A derivative is more than a formula on the board. It helps determine a curve's direction and slope, find best values, and describe motion. Explore six applications with worked examples and a playable simulation.",
  topicTitles: ["Tangent and Normal Lines to a Curve", "Increasing and Decreasing Functions", "Stationary Values", "Optimization Problems", "Velocity and Acceleration", "Sketching Function Graphs"],
  summaries: [
    "The derivative at a point is the tangent slope. A normal is perpendicular to the tangent, so its slope is the negative reciprocal when the tangent slope is non-zero.",
    "The derivative's sign describes direction: positive means increasing and negative means decreasing.",
    "A stationary point occurs when the first derivative is zero. A sign change or the second derivative helps classify a local maximum or minimum.",
    "Optimization translates a situation into an objective function, uses constraints to simplify it, then finds extrema with derivatives.",
    "When position is a function of time, its first derivative is velocity and its second derivative is acceleration.",
    "A graph sketch uses key information: intercepts, increasing/decreasing intervals, stationary points, and end behaviour or asymptotes.",
  ],
  tipTexts: [
    "Substitute the point's coordinates into the function before finding the tangent slope.",
    "Split intervals at points where the derivative is undefined.",
    "Check the sign change of f' around a point to classify it.",
    "Write the constraint first and check that the solution is in a meaningful domain.",
    "Track units: position in metres and time in seconds gives velocity in m/s.",
    "Mark intercepts and critical points first, then connect the curve smoothly.",
  ],
  question: "Find",
  solution: "Working",
  result: "Conclusion",
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  levels: ["Easy", "Medium", "Hard"],
  practiceTitle: "Try the Simulation",
  practiceText: "Choose an application, then move the slider or press play. Watch the point, slope, area, or motion change.",
  selectTopic: "Choose a derivative application",
  play: "Play",
  pause: "Pause",
  parameter: "Control",
  liveValue: "Current value",
  interactiveLabels: ["Point position x", "Position x", "Position x", "Rectangle width", "Time t", "Position x"],
  interactiveValues: ["Tangent slope", "Derivative sign", "Function value", "Area", "Velocity", "Function value"],
  diagramLabels: [
    "A parabola with tangent and normal lines at a movable point.",
    "A function graph with increasing and decreasing parts in different colours.",
    "A parabola with a movable stationary point.",
    "An interactive rectangle with fixed perimeter and changing side lengths.",
    "An animated object moving along a time line.",
    "A parabola sketch showing important points.",
  ],
  visualText: ["tangent", "normal", "increasing", "decreasing", "stationary", "fixed perimeter", "position", "time", "intercept"],
  tipTitle: "Tips & tricks",
  closing: "Great work! You have seen how derivatives connect slope, change, motion, and optimal values. Keep practising how to read a situation before choosing a rule.",
  tipPrefix: "Remember",
  tangentPrompt: "Find the tangent and normal equations to the curve at the given point.",
  monotonicPrompt: "Find the intervals where the function increases and decreases.",
  stationaryPrompt: "Find the stationary points and classify them.",
  optimizePrompt: "Find the dimensions that give the optimum value.",
  motionPrompt: "Find velocity and acceleration at the given time.",
  sketchPrompt: "Identify key features, then use them to sketch the graph.",
};

const msMY: T = {
  title: "Penerapan Turunan Fungsi",
  subtitle: "Sekolah Menengah · Turunan Fungsi · Aplikasi dalam Konteks",
  greeting: "Hai, Sobat Numatik!",
  intro: "Turunan bukan sekadar rumus. Ia membantu menentukan arah dan kecerunan lengkung, mencari nilai terbaik serta menerangkan gerakan. Terokai enam penerapan dengan contoh dan simulasi interaktif.",
  topicTitles: ["Persamaan Garis Tangen dan Normal Lengkung", "Fungsi Menaik dan Menurun", "Nilai Pegun", "Masalah Pengoptimuman", "Halaju dan Pecutan", "Melakar Graf Fungsi"],
  summaries: [
    "Turunan pada sesuatu titik ialah kecerunan tangen. Garis normal berserenjang dengan tangen, maka kecerunannya ialah negatif songsang jika kecerunan tangen bukan sifar.",
    "Tanda turunan menunjukkan arah perubahan: positif bermaksud fungsi menaik, manakala negatif bermaksud menurun.",
    "Titik pegun berlaku apabila turunan pertama sifar. Perubahan tanda atau turunan kedua membantu menentukan maksimum atau minimum setempat.",
    "Pengoptimuman menukarkan situasi kepada fungsi sasaran, menggunakan kekangan untuk memudahkannya, kemudian mencari nilai ekstrem dengan turunan.",
    "Jika kedudukan ialah fungsi masa, turunan pertama ialah halaju dan turunan kedua ialah pecutan.",
    "Lakaran graf menggunakan maklumat penting: pintasan, selang menaik/menurun, titik pegun dan kelakuan hujung atau asimptot.",
  ],
  tipTexts: [
    "Gantikan koordinat titik ke dalam fungsi sebelum mencari kecerunan tangen.",
    "Asingkan selang pada titik apabila turunan tidak tertakrif.",
    "Periksa perubahan tanda f' di sekitar titik untuk menentukan jenisnya.",
    "Tuliskan kekangan dahulu dan pastikan jawapan berada dalam domain yang munasabah.",
    "Perhatikan unit masa; kedudukan dalam meter dan masa dalam saat memberi halaju m/s.",
    "Tandakan pintasan dan titik kritikal dahulu, kemudian sambungkan lengkung dengan lancar.",
  ],
  question: "Tentukan",
  solution: "Langkah penyelesaian",
  result: "Kesimpulan",
  easy: "Mudah",
  medium: "Sederhana",
  hard: "Sukar",
  levels: ["Mudah", "Sederhana", "Sukar"],
  practiceTitle: "Cuba Simulasi",
  practiceText: "Pilih penerapan, kemudian gerakkan peluncur atau tekan main. Lihat perubahan titik, kecerunan, luas atau gerakan.",
  selectTopic: "Pilih penerapan turunan",
  play: "Main",
  pause: "Jeda",
  parameter: "Kawalan",
  liveValue: "Nilai semasa",
  interactiveLabels: ["Kedudukan titik x", "Kedudukan x", "Kedudukan x", "Lebar segi empat tepat", "Masa t", "Kedudukan x"],
  interactiveValues: ["Kecerunan tangen", "Tanda turunan", "Nilai fungsi", "Luas", "Halaju", "Nilai fungsi"],
  diagramLabels: ["Graf parabola dengan garis tangen dan normal pada titik yang boleh digerakkan.", "Graf fungsi dengan bahagian menaik dan menurun berwarna berbeza.", "Graf parabola dengan titik pegun yang boleh digerakkan.", "Segi empat tepat interaktif dengan perimeter tetap dan sisi yang berubah.", "Animasi objek bergerak sepanjang garis masa.", "Lakaran parabola yang menunjukkan titik penting."],
  visualText: ["tangen", "normal", "menaik", "menurun", "pegun", "perimeter tetap", "kedudukan", "masa", "pintasan"],
  tipTitle: "Petua & helah",
  closing: "Bagus! Kamu telah melihat hubungan turunan dengan kecerunan, perubahan, gerakan dan nilai optimum. Terus berlatih membaca maklumat sebelum memilih rumus.",
  tipPrefix: "Ingat",
  tangentPrompt: "Tentukan persamaan tangen dan normal lengkung pada titik yang diberi.",
  monotonicPrompt: "Tentukan selang fungsi menaik dan menurun.",
  stationaryPrompt: "Tentukan titik pegun dan jenisnya.",
  optimizePrompt: "Tentukan ukuran yang menghasilkan nilai optimum.",
  motionPrompt: "Tentukan halaju dan pecutan pada masa yang diberi.",
  sketchPrompt: "Tentukan ciri penting, kemudian lakarkan graf.",
};

const ja: T = {
  title: "微分の応用",
  subtitle: "高校 · 微分 · 身近な応用",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "微分は公式を計算するだけではありません。曲線の向きや傾き、最適な値、運動の変化を調べるのに役立ちます。例題と操作できるシミュレーションで六つの応用を見てみましょう。",
  topicTitles: ["曲線の接線と法線の方程式", "増加関数と減少関数", "停留値", "最適化問題", "速度と加速度", "関数グラフの概形"],
  summaries: [
    "点での微分係数は接線の傾きです。法線は接線と垂直なので、接線の傾きが0でないとき法線の傾きは負の逆数です。",
    "導関数の符号は関数の変化を示します。正なら増加、負なら減少します。",
    "停留点では1階導関数が0です。符号変化や2階導関数を使って極大・極小を分類します。",
    "最適化では状況を目的関数にし、条件で簡単にしてから微分で極値を求めます。",
    "位置が時間の関数なら、1階導関数は速度、2階導関数は加速度です。",
    "グラフの概形には切片、増減区間、停留点、端での様子や漸近線を使います。",
  ],
  tipTexts: [
    "接線の傾きを求める前に点の座標を関数へ代入します。",
    "導関数が定義されない点では区間を分けます。",
    "点の前後でf'の符号が変わるか調べます。",
    "条件を先に式にし、答えが現実的な範囲にあるか確認します。",
    "位置がm、時間が秒なら速度の単位はm/sです。",
    "切片と臨界点を先に打ち、曲線を滑らかにつなぎます。",
  ],
  question: "求めましょう",
  solution: "解き方",
  result: "結論",
  easy: "基本",
  medium: "標準",
  hard: "発展",
  levels: ["基本", "標準", "発展"],
  practiceTitle: "シミュレーション",
  practiceText: "応用を選び、スライダーか再生ボタンを操作しましょう。点、傾き、面積、運動の変化を確認できます。",
  selectTopic: "微分の応用を選択",
  play: "再生",
  pause: "一時停止",
  parameter: "操作",
  liveValue: "現在の値",
  interactiveLabels: ["点の位置x", "位置x", "位置x", "長方形の幅", "時間t", "位置x"],
  interactiveValues: ["接線の傾き", "導関数の符号", "関数値", "面積", "速度", "関数値"],
  diagramLabels: ["動かせる点での接線と法線を示す放物線。", "増加部分と減少部分を色分けしたグラフ。", "動かせる停留点がある放物線。", "周の長さが一定で辺が変化する長方形。", "時間軸上を動く物体のアニメーション。", "重要な点を示した放物線の概形。"],
  visualText: ["接線", "法線", "増加", "減少", "停留", "周長一定", "位置", "時間", "切片"],
  tipTitle: "ヒント",
  closing: "よくできました！傾き、変化、運動、最適値と微分のつながりが見えてきました。式を選ぶ前に条件を読み取りましょう。",
  tipPrefix: "注意",
  tangentPrompt: "指定された点での接線と法線の方程式を求めます。",
  monotonicPrompt: "関数の増加区間と減少区間を求めます。",
  stationaryPrompt: "停留点とその種類を求めます。",
  optimizePrompt: "最適値を与える大きさを求めます。",
  motionPrompt: "指定時刻での速度と加速度を求めます。",
  sketchPrompt: "重要な特徴を見つけてグラフの概形を描きます。",
};

const zhCN: T = {
  title: "导数的应用",
  subtitle: "高中 · 导数 · 情境应用",
  greeting: "嗨，Numatik伙伴们！",
  intro: "导数不只是黑板上的公式。它能帮助我们判断曲线方向和斜率、寻找最优值并描述运动变化。通过分步例题和可操作模拟，一起探索六种应用。",
  topicTitles: ["曲线切线与法线方程", "函数的增减性", "驻点值", "优化问题", "速度与加速度", "绘制函数图像草图"],
  summaries: [
    "某点的导数是切线斜率。法线与切线垂直，因此切线斜率非零时，法线斜率为其负倒数。",
    "导数符号表示函数变化方向：导数为正时递增，为负时递减。",
    "一阶导数为零的位置是驻点。观察导数符号变化或二阶导数可判断局部极大、极小。",
    "优化先把情境写成目标函数，用约束化简，再通过导数寻找极值。",
    "若位置是时间的函数，一阶导数表示速度，二阶导数表示加速度。",
    "图像草图需要截距、增减区间、驻点以及端点趋势或渐近线等信息。",
  ],
  tipTexts: [
    "求切线斜率前，先把点的坐标代入函数。",
    "导数无定义的点要把区间分开。",
    "检查点两侧f'的符号是否改变。",
    "先写约束条件，并确认答案在合理范围内。",
    "位置用米、时间用秒时，速度单位是m/s。",
    "先标出截距和临界点，再平滑连接曲线。",
  ],
  question: "求",
  solution: "解题步骤",
  result: "结论",
  easy: "简单",
  medium: "中等",
  hard: "困难",
  levels: ["简单", "中等", "困难"],
  practiceTitle: "试试模拟器",
  practiceText: "选择一种应用，拖动滑块或点击播放，观察点、斜率、面积或运动如何变化。",
  selectTopic: "选择导数应用",
  play: "播放",
  pause: "暂停",
  parameter: "控制",
  liveValue: "当前值",
  interactiveLabels: ["点的位置x", "位置x", "位置x", "矩形宽度", "时间t", "位置x"],
  interactiveValues: ["切线斜率", "导数符号", "函数值", "面积", "速度", "函数值"],
  diagramLabels: ["可移动点处带切线和法线的抛物线。", "用不同颜色显示递增和递减部分的图像。", "驻点可以移动的抛物线。", "周长固定、边长可变化的交互矩形。", "物体沿时间轴运动的动画。", "标出重要点的抛物线草图。"],
  visualText: ["切线", "法线", "递增", "递减", "驻点", "周长固定", "位置", "时间", "截距"],
  tipTitle: "技巧提示",
  closing: "做得好！你已经看到了导数与斜率、变化、运动和最优值的联系。选公式前，先读懂条件。",
  tipPrefix: "注意",
  tangentPrompt: "求曲线上指定点的切线和法线方程。",
  monotonicPrompt: "求函数递增和递减的区间。",
  stationaryPrompt: "求驻点并判断其类型。",
  optimizePrompt: "求使目标值达到最优的尺寸。",
  motionPrompt: "求指定时刻的速度和加速度。",
  sketchPrompt: "找出关键特征并据此绘制图像草图。",
};

const ru: T = {
  title: "Применение производной",
  subtitle: "Старшая школа · Производные · Практические применения",
  greeting: "Привет, друзья Numatik!",
  intro: "Производная — не просто формула. Она помогает определять наклон и направление кривой, находить оптимальные значения и описывать движение. Изучим шесть применений на примерах и в интерактивной симуляции.",
  topicTitles: ["Уравнения касательной и нормали к кривой", "Возрастание и убывание функции", "Стационарные значения", "Задачи на оптимизацию", "Скорость и ускорение", "Построение эскиза графика"],
  summaries: [
    "Производная в точке — наклон касательной. Нормаль перпендикулярна касательной, поэтому её наклон равен отрицательному обратному, если наклон касательной не равен нулю.",
    "Знак производной показывает направление изменения: положительный — функция возрастает, отрицательный — убывает.",
    "Стационарная точка соответствует нулю первой производной. Смена знака или вторая производная помогают определить локальный максимум или минимум.",
    "В оптимизации ситуацию записывают как целевую функцию, упрощают с помощью ограничений и находят экстремум производной.",
    "Если положение задано функцией времени, первая производная — скорость, вторая — ускорение.",
    "Для эскиза используют пересечения с осями, интервалы монотонности, стационарные точки, поведение на концах и асимптоты.",
  ],
  tipTexts: [
    "Подставьте координаты точки в функцию до вычисления наклона касательной.",
    "Разделяйте интервалы в точках, где производная не определена.",
    "Проверьте смену знака f' по обе стороны точки.",
    "Сначала запишите ограничение и проверьте разумность ответа.",
    "Если положение измеряется в метрах, а время в секундах, скорость измеряется в м/с.",
    "Сначала отметьте пересечения и критические точки, затем плавно соедините кривую.",
  ],
  question: "Найдите",
  solution: "Решение",
  result: "Вывод",
  easy: "Лёгкий",
  medium: "Средний",
  hard: "Сложный",
  levels: ["Лёгкий", "Средний", "Сложный"],
  practiceTitle: "Интерактивная модель",
  practiceText: "Выберите применение, передвиньте ползунок или нажмите запуск. Наблюдайте за точкой, наклоном, площадью или движением.",
  selectTopic: "Выберите применение производной",
  play: "Запуск",
  pause: "Пауза",
  parameter: "Параметр",
  liveValue: "Текущее значение",
  interactiveLabels: ["Положение точки x", "Положение x", "Положение x", "Ширина прямоугольника", "Время t", "Положение x"],
  interactiveValues: ["Наклон касательной", "Знак производной", "Значение функции", "Площадь", "Скорость", "Значение функции"],
  diagramLabels: ["Парабола с касательной и нормалью в перемещаемой точке.", "График с окрашенными участками возрастания и убывания.", "Парабола с перемещаемой стационарной точкой.", "Интерактивный прямоугольник с постоянным периметром и меняющимися сторонами.", "Анимация движения объекта вдоль временной оси.", "Эскиз параболы с отмеченными важными точками."],
  visualText: ["касательная", "нормаль", "возрастает", "убывает", "стационарная", "периметр постоянен", "положение", "время", "пересечение"],
  tipTitle: "Советы и приёмы",
  closing: "Отлично! Вы увидели связь производной с наклоном, изменением, движением и оптимальными значениями. Перед выбором формулы внимательно прочитайте условие.",
  tipPrefix: "Важно",
  tangentPrompt: "Найдите уравнения касательной и нормали в заданной точке кривой.",
  monotonicPrompt: "Найдите интервалы возрастания и убывания функции.",
  stationaryPrompt: "Найдите стационарные точки и определите их тип.",
  optimizePrompt: "Найдите размеры, при которых значение оптимально.",
  motionPrompt: "Найдите скорость и ускорение в заданный момент.",
  sketchPrompt: "Определите важные особенности и постройте эскиз графика.",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const examples: Array<Array<{ formula: string; steps: string[] }>> = [
  [
    { formula: String.raw`f(x)=x^2,\quad P(1,1)`, steps: [String.raw`f'(x)=2x,\quad m_t=f'(1)=2`, String.raw`y-1=2(x-1)\Rightarrow y=2x-1`, String.raw`m_n=-\frac12,\quad y-1=-\frac12(x-1)`] },
    { formula: String.raw`f(x)=x^3-2x,\quad x=1`, steps: [String.raw`P=(1,-1),\quad f'(x)=3x^2-2,\quad f'(1)=1`, String.raw`y+1=x-1\Rightarrow y=x-2`, String.raw`m_n=-1,\quad y+1=-(x-1)\Rightarrow y=-x`] },
    { formula: String.raw`f(x)=\frac{x^2+1}{x-1},\quad x=2`, steps: [String.raw`P=(2,5),\quad f'(x)=\frac{x^2-2x-1}{(x-1)^2},\quad f'(2)=-1`, String.raw`y-5=-(x-2)\Rightarrow y=-x+7`, String.raw`m_n=1,\quad y-5=x-2\Rightarrow y=x+3`] },
  ],
  [
    { formula: String.raw`f(x)=x^2-4x`, steps: [String.raw`f'(x)=2x-4`, String.raw`f'(x)<0\quad(x<2),\qquad f'(x)>0\quad(x>2)`, String.raw`(-\infty,2):f'<0,\qquad(2,\infty):f'>0`] },
    { formula: String.raw`f(x)=x^3-3x`, steps: [String.raw`f'(x)=3(x-1)(x+1)`, String.raw`f'(x)>0\quad x\in(-\infty,-1)\cup(1,\infty)`, String.raw`f'(x)<0\quad x\in(-1,1)`] },
    { formula: String.raw`f(x)=\frac{x+1}{x-1}`, steps: [String.raw`f'(x)=\frac{-2}{(x-1)^2}<0\quad(x\ne1)`, String.raw`f'<0:\quad(-\infty,1)\cup(1,\infty)`] },
  ],
  [
    { formula: String.raw`f(x)=x^2-6x+5`, steps: [String.raw`f'(x)=2x-6=0\Rightarrow x=3`, String.raw`f(3)=-4,\quad f''(x)=2>0`, String.raw`(3,-4),\quad f''(3)>0`] },
    { formula: String.raw`f(x)=-x^2+4x+1`, steps: [String.raw`f'(x)=-2x+4=0\Rightarrow x=2`, String.raw`f(2)=5,\quad f''(x)=-2<0`, String.raw`(2,5),\quad f''(2)<0`] },
    { formula: String.raw`f(x)=x^3-3x^2+2`, steps: [String.raw`f'(x)=3x(x-2)=0\Rightarrow x=0,2`, String.raw`f(0)=2,\quad f(2)=-2`, String.raw`f'(0^-)>0,\ f'(0^+)<0;\quad f'(2^-)<0,\ f'(2^+)>0`] },
  ],
  [
    { formula: String.raw`K=20\,\mathrm{m}`, steps: [String.raw`2x+2y=20\Rightarrow y=10-x`, String.raw`A(x)=x(10-x),\quad A'(x)=10-2x=0\Rightarrow x=5`, String.raw`y=5,\quad A_{\max}=25\,\mathrm{m}^2`] },
    { formula: String.raw`K=32\,\mathrm{m}`, steps: [String.raw`2x+2y=32\Rightarrow y=16-x`, String.raw`A(x)=x(16-x),\quad A'(x)=16-2x=0\Rightarrow x=8`, String.raw`y=8,\quad A_{\max}=64\,\mathrm{m}^2`] },
    { formula: String.raw`p(x)=100-2x,\quad R(x)=xp(x)`, steps: [String.raw`R(x)=100x-2x^2,\quad R'(x)=100-4x=0\Rightarrow x=25`, String.raw`R''(x)=-4<0`, String.raw`p(25)=50,\quad R_{\max}=25(50)=1250`] },
  ],
  [
    { formula: String.raw`s(t)=5t^2+2t\,\mathrm{m},\quad t=3\,\mathrm{s}`, steps: [String.raw`v(t)=s'(t)=10t+2`, String.raw`a(t)=v'(t)=10`, String.raw`v(3)=32\,\mathrm{m/s},\quad a(3)=10\,\mathrm{m/s}^2`] },
    { formula: String.raw`s(t)=t^3-6t^2+9t\,\mathrm{m},\quad t=2\,\mathrm{s}`, steps: [String.raw`v(t)=3t^2-12t+9`, String.raw`a(t)=6t-12`, String.raw`v(2)=-3\,\mathrm{m/s},\quad a(2)=0\,\mathrm{m/s}^2`] },
    { formula: String.raw`s(t)=2t^3-9t^2+12t+1\,\mathrm{m}`, steps: [String.raw`v(t)=6t^2-18t+12=6(t-1)(t-2)`, String.raw`v(t)=0\Rightarrow t\in\{1,2\}\,\mathrm{s}`, String.raw`a(t)=12t-18,\quad a(1)=-6,\quad a(2)=6\,\mathrm{m/s}^2`] },
  ],
  [
    { formula: String.raw`f(x)=x^2-4`, steps: [String.raw`f(x)=0\Rightarrow x=\pm2,\quad f(0)=-4`, String.raw`f'(x)=2x:\quad x<0\Rightarrow f'<0,\quad x>0\Rightarrow f'>0`, String.raw`(0,-4),\quad f''(x)=2>0`] },
    { formula: String.raw`f(x)=x^3-3x`, steps: [String.raw`f'(x)=3(x^2-1)=0\Rightarrow x=\pm1`, String.raw`f(-1)=2,\quad f(1)=-2,\quad f(0)=0`, String.raw`f(x)=0\Rightarrow x=-\sqrt3,0,\sqrt3`] },
    { formula: String.raw`f(x)=\frac1{x-1}`, steps: [String.raw`x\ne1,\quad x=1,\ y=0`, String.raw`f'(x)=-\frac1{(x-1)^2}<0`, String.raw`x<1\Rightarrow f(x)<0,\quad x>1\Rightarrow f(x)>0`] },
  ],
];

const prompts = (t: T) => [
  t.tangentPrompt,
  t.monotonicPrompt,
  t.stationaryPrompt,
  t.optimizePrompt,
  t.motionPrompt,
  t.sketchPrompt,
];

const Formula = ({ math, tone = "cyan" }: { math: string; tone?: "cyan" | "violet" | "amber" | "pink" | "emerald" }) => {
  const tones = {
    cyan: "border-cyan-300/20 bg-cyan-300/[.07] text-cyan-50",
    violet: "border-violet-300/20 bg-violet-300/[.07] text-violet-50",
    amber: "border-amber-300/20 bg-amber-300/[.07] text-amber-50",
    pink: "border-pink-300/20 bg-pink-300/[.07] text-pink-50",
    emerald: "border-emerald-300/20 bg-emerald-300/[.07] text-emerald-50",
  };
  return <div className={`overflow-x-auto rounded-2xl border px-3 py-3 text-center ${tones[tone]} sm:px-5`}><BlockMath math={math} /></div>;
};

const LessonSection = ({ index, title, summary, tip, prompt, examples, t }: {
  index: number;
  title: string;
  summary: string;
  tip: string;
  prompt: string;
  examples: Array<{ formula: string; steps: string[] }>;
  t: T;
}) => (
  <section id={`derivative-application-${index}`} className="scroll-mt-6 space-y-4">
    <div className="grid items-center gap-4 lg:grid-cols-[1fr_280px]">
      <div className="flex items-start gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/[.07] font-display text-sm font-black text-white">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <h2 className="font-display text-2xl font-black text-white sm:text-3xl">{t.topicTitles[index]}</h2>
          <p className="mt-2 text-sm leading-7 text-slate-300">{summary}</p>
        </div>
      </div>
      <LessonIllustration index={index} t={t} />
    </div>
    <div className={`rounded-2xl border p-4 ${["border-cyan-300/20 bg-cyan-300/[.05]", "border-violet-300/20 bg-violet-300/[.05]", "border-pink-300/20 bg-pink-300/[.05]", "border-amber-300/20 bg-amber-300/[.05]", "border-emerald-300/20 bg-emerald-300/[.05]", "border-orange-300/20 bg-orange-300/[.05]"][index]}`}>
      <p className="text-sm font-bold text-white">{prompt}</p>
      <blockquote className="mt-3 border-l-4 border-amber-300/70 bg-slate-950/40 px-4 py-3 text-sm leading-6 text-amber-50"><strong>{t.tipPrefix}:</strong> {tip}</blockquote>
    </div>
    <div className="grid gap-4 lg:grid-cols-3">
      {examples.map((example, exampleIndex) => (
        <article key={`${index}-${exampleIndex}`} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-orange-300/15 font-black text-orange-200">{exampleIndex + 1}</span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black text-white">{t.levels[exampleIndex]}</span>
          </div>
          <div className="space-y-3 p-4">
            <p className="text-xs font-black uppercase tracking-wider text-amber-200">{t.question}</p>
            <Formula math={example.formula} tone="amber" />
            <p className="text-xs font-black uppercase tracking-wider text-cyan-200">{t.solution}</p>
            {example.steps.map((step, stepIndex) => <Formula key={stepIndex} math={step} tone={stepIndex === example.steps.length - 1 ? "emerald" : "cyan"} />)}
            <p className="flex items-center gap-2 text-xs font-bold text-emerald-100"><Check className="h-4 w-4" />{t.result}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);

const LessonIllustration = ({ index, t }: { index: number; t: T }) => {
  const labels = t.visualText;
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/75 p-2 shadow-lg shadow-cyan-950/20">
      <svg viewBox="0 0 340 190" role="img" aria-label={t.diagramLabels[index]} className="block h-auto w-full">
        <defs>
          <linearGradient id={`lesson-gradient-${index}`} x1="0" x2="1">
            <stop stopColor="#22d3ee" />
            <stop offset="1" stopColor="#c084fc" />
          </linearGradient>
          <pattern id={`lesson-grid-${index}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="#64748b" strokeOpacity=".2" />
          </pattern>
        </defs>
        <rect x="5" y="5" width="330" height="180" rx="16" fill={`url(#lesson-grid-${index})`} />
        {index === 0 && (
          <>
            <line x1="35" y1="150" x2="310" y2="150" stroke="#94a3b8" />
            <line x1="70" y1="165" x2="70" y2="24" stroke="#94a3b8" />
            <path d="M75 143Q175 4 290 143" fill="none" stroke={`url(#lesson-gradient-${index})`} strokeWidth="4" />
            <line className="lesson-dash" x1="115" y1="75" x2="235" y2="75" stroke="#fb7185" strokeWidth="3" strokeDasharray="9 5" />
            <line className="lesson-dash" x1="175" y1="24" x2="175" y2="126" stroke="#c084fc" strokeWidth="3" strokeDasharray="5 5" />
            <circle className="lesson-pulse" cx="175" cy="75" r="7" fill="#fde68a" stroke="#fff" strokeWidth="2" />
            <text x="237" y="70" fill="#fda4af" fontSize="11">{labels[0]}</text>
            <text x="183" y="35" fill="#d8b4fe" fontSize="11">{labels[1]}</text>
          </>
        )}
        {index === 1 && (
          <>
            <line x1="35" y1="145" x2="310" y2="145" stroke="#94a3b8" />
            <path d="M38 126C95 126 116 49 175 43C232 48 256 124 308 124" fill="none" stroke="#34d399" strokeWidth="6" strokeDasharray="120 170" />
            <path d="M38 126C95 126 116 49 175 43C232 48 256 124 308 124" fill="none" stroke="#fb7185" strokeWidth="6" strokeDasharray="170 120" strokeDashoffset="-120" />
            <circle className="lesson-pulse" cx="175" cy="43" r="7" fill="#fde68a" />
            <text x="74" y="160" fill="#6ee7b7" fontSize="12">{labels[2]}</text>
            <text x="222" y="160" fill="#fda4af" fontSize="12">{labels[3]}</text>
            <path className="lesson-dash" d="M44 133H307" fill="none" stroke="#64748b" strokeDasharray="4 5" />
          </>
        )}
        {index === 2 && (
          <>
            <line x1="35" y1="145" x2="310" y2="145" stroke="#94a3b8" />
            <line x1="64" y1="165" x2="64" y2="25" stroke="#94a3b8" />
            <path d="M70 45Q180 172 295 45" fill="none" stroke={`url(#lesson-gradient-${index})`} strokeWidth="4" />
            <line className="lesson-dash" x1="180" y1="108" x2="180" y2="145" stroke="#f9a8d4" strokeDasharray="5 4" />
            <circle className="lesson-pulse" cx="180" cy="108" r="8" fill="#f9a8d4" stroke="#fff" strokeWidth="2" />
            <text x="194" y="103" fill="#f9a8d4" fontSize="12">{labels[4]}</text>
          </>
        )}
        {index === 3 && (
          <>
            <rect className="lesson-dash" x="85" y="48" width="170" height="92" rx="9" fill="#22d3ee" fillOpacity=".14" stroke="#67e8f9" strokeWidth="3" strokeDasharray="12 6" />
            <line x1="85" y1="151" x2="255" y2="151" stroke="#fbbf24" strokeWidth="2" />
            <path d="M85 148l8-5v10zM255 148l-8-5v10z" fill="#fbbf24" />
            <text x="166" y="168" textAnchor="middle" fill="#fde68a" fontSize="13">10 − x</text>
            <text x="266" y="100" fill="#67e8f9" fontSize="13">x</text>
            <text x="170" y="34" textAnchor="middle" fill="#f0abfc" fontSize="12">{labels[5]}</text>
          </>
        )}
        {index === 4 && (
          <>
            <line x1="38" y1="132" x2="305" y2="132" stroke="#94a3b8" strokeWidth="3" />
            <path d="M305 132l-12-7v14z" fill="#94a3b8" />
            <circle className="lesson-travel" cx="70" cy="112" r="15" fill="#fbbf24" stroke="#fff" strokeWidth="2" />
            <path d="M64 112h12M70 106v12" stroke="#7c2d12" strokeWidth="2" />
            <text x="43" y="160" fill="#67e8f9" fontSize="12">{labels[6]}</text>
            <text x="270" y="160" fill="#c4b5fd" fontSize="12">{labels[7]}</text>
            <circle className="lesson-pulse" cx="70" cy="132" r="5" fill="#fb7185" />
          </>
        )}
        {index === 5 && (
          <>
            <line x1="35" y1="122" x2="310" y2="122" stroke="#94a3b8" />
            <line x1="70" y1="165" x2="70" y2="24" stroke="#94a3b8" />
            <path d="M38 145C78 145 82 44 135 44S190 151 228 151S272 44 308 44" fill="none" stroke={`url(#lesson-gradient-${index})`} strokeWidth="4" />
            <circle className="lesson-pulse" cx="135" cy="44" r="6" fill="#fbbf24" />
            <circle className="lesson-pulse lesson-pulse-delay" cx="228" cy="151" r="6" fill="#fbbf24" />
            <circle cx="92" cy="122" r="4" fill="#34d399" />
            <circle cx="265" cy="122" r="4" fill="#34d399" />
            <text x="267" y="111" fill="#6ee7b7" fontSize="11">{labels[8]}</text>
          </>
        )}
      </svg>
    </div>
  );
};

const InteractiveSvg = ({ index, value, t }: { index: number; value: number; t: T }) => {
  const x = value;
  const y = index === 1 ? x * (4 - x) : index === 3 ? x * (10 - x) : index === 5 ? x * x - 1 : (x - 1) ** 2 + 1;
  const slope = index === 1 ? 4 - 2 * x : 2 * (x - 1);
  const px = 55 + ((x + 1) / 4) * 250;
  const py = 220 - Math.min(7, y) * 25;
  const tangentShift = Math.max(-65, Math.min(65, slope * 26));
  const normalShift = slope === 0 ? 0 : Math.max(-65, Math.min(65, 14 / slope));
  const labels = t.visualText;
  return (
    <svg viewBox="0 0 420 290" role="img" aria-label={t.diagramLabels[index]} className="mx-auto block h-auto w-full max-w-lg">
      <defs>
        <pattern id="application-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#64748b" strokeOpacity=".2" /></pattern>
        <linearGradient id="application-curve" x1="0" x2="1"><stop stopColor="#22d3ee" /><stop offset="1" stopColor="#c084fc" /></linearGradient>
      </defs>
      <rect x="22" y="18" width="376" height="238" rx="18" fill="url(#application-grid)" />
      {index === 3 ? (
        <>
          <rect x="85" y="78" width={Math.max(58, Math.min(210, 12 + value * 25))} height="110" rx="8" fill="#22d3ee" fillOpacity=".18" stroke="#67e8f9" strokeWidth="3" />
          <text x="210" y="220" textAnchor="middle" fill="#fde68a" fontSize="13">{labels[5]}</text>
          <text x="190" y="70" textAnchor="middle" fill="#f0abfc" fontSize="14" fontWeight="700">A = x(10−x)</text>
        </>
      ) : index === 4 ? (
        <>
          <line x1="54" y1="196" x2="368" y2="196" stroke="#94a3b8" strokeWidth="3" />
          <path d={`M${Math.max(60, Math.min(345, 60 + value * 40))} 196l-15-20h30z`} fill="#fb7185" />
          <circle cx={Math.max(60, Math.min(345, 60 + value * 40))} cy="164" r="13" fill="#fbbf24" />
          <text x="210" y="230" textAnchor="middle" fill="#67e8f9" fontSize="13">{labels[6]} → {labels[7]}</text>
        </>
      ) : (
        <>
          <line x1="45" y1="220" x2="380" y2="220" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="55" y1="245" x2="55" y2="35" stroke="#cbd5e1" strokeWidth="1.5" />
          <path d={index === 1 ? "M60 200 Q225 35 390 200" : "M60 190 Q225 35 390 190"} fill="none" stroke="url(#application-curve)" strokeWidth="5" />
          {index === 1 && <path d="M65 190Q180 80 245 82" fill="none" stroke="#34d399" strokeWidth="11" strokeOpacity=".32" />}
          {index === 1 && <path d="M245 82Q320 95 390 190" fill="none" stroke="#fb7185" strokeWidth="11" strokeOpacity=".3" />}
          {index === 0 && <line x1={px - 60} y1={py + tangentShift} x2={px + 60} y2={py - tangentShift} stroke="#fb7185" strokeWidth="3" />}
          {index === 0 && (slope === 0
            ? <line x1={px} y1={py - 55} x2={px} y2={py + 55} stroke="#c084fc" strokeWidth="2" strokeDasharray="5 4" />
            : <line x1={px - 35} y1={py - normalShift} x2={px + 35} y2={py + normalShift} stroke="#c084fc" strokeWidth="2" strokeDasharray="5 4" />)}
          <circle cx={px} cy={py} r="7" fill="#fde68a" stroke="#fff" strokeWidth="2" />
          <text x="210" y="248" textAnchor="middle" fill="#cbd5e1" fontSize="12">{index === 0 ? `${labels[0]} · ${labels[1]}` : index === 1 ? `${labels[2]} · ${labels[3]}` : index === 2 ? labels[4] : labels[8]}</text>
        </>
      )}
      <text x="367" y="276" fill="#cbd5e1" fontSize="12">x</text>
      <text x="39" y="34" fill="#cbd5e1" fontSize="12">y</text>
    </svg>
  );
};

const SmaPenerapanTurunanPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [selected, setSelected] = useState(0);
  const [value, setValue] = useState(1);
  const [playing, setPlaying] = useState(false);
  const promptsBySection = prompts(t);
  const sliderRange = selected === 4
    ? { min: 0, max: 5, step: 0.1 }
    : selected === 3
      ? { min: 1, max: 9, step: 0.1 }
      : selected === 1
        ? { min: 0, max: 4, step: 0.1 }
        : { min: -1, max: 3, step: 0.1 };
  const dynamicValue = selected === 0
    ? 2 * (value - 1)
    : selected === 1
      ? 4 - 2 * value
      : selected === 2
        ? (value - 1) ** 2 + 1
        : selected === 3
          ? value * (10 - value)
          : selected === 4
            ? 2 * value
            : value * value - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const next = Number((value + sliderRange.step).toFixed(1));
      if (next >= sliderRange.max) {
        setValue(sliderRange.min);
        setPlaying(false);
      } else {
        setValue(next);
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [playing, sliderRange.max, sliderRange.min, sliderRange.step, value]);

  const selectTopic = (index: number) => {
    playPopSound();
    setSelected(index);
    setPlaying(false);
    setValue(1);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes application-drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        @keyframes lesson-pulse{0%,100%{opacity:.7;transform:scale(.88)}50%{opacity:1;transform:scale(1.14)}}
        @keyframes lesson-dash{to{stroke-dashoffset:-28}}
        @keyframes lesson-travel{0%,100%{transform:translateX(0)}50%{transform:translateX(180px)}}
        .application-drift{animation:application-drift 4s ease-in-out infinite}
        .lesson-pulse{transform-box:fill-box;transform-origin:center;animation:lesson-pulse 2.2s ease-in-out infinite}
        .lesson-pulse-delay{animation-delay:.7s}
        .lesson-dash{animation:lesson-dash 5s linear infinite}
        .lesson-travel{transform-box:fill-box;transform-origin:center;animation:lesson-travel 4s ease-in-out infinite}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important}}
      `}</style>
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/turunan-fungsi" />
      <main className="relative z-10 mx-auto w-full max-w-6xl space-y-9 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
        <header className="relative overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(125deg,#08243a,#181735_55%,#4b1e48)] px-5 py-8 shadow-2xl sm:px-9 sm:py-11">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-cyan-100/10" />
          <div className="relative">
            <div className="mb-5 inline-flex rounded-full border border-cyan-200/25 bg-cyan-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">{t.subtitle}</div>
            <p className="mb-2 text-sm font-black text-amber-200">{t.greeting}</p>
            <h1 className="max-w-4xl font-display text-3xl font-black leading-tight text-white sm:text-5xl">{t.title}</h1>
            <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-200 sm:text-base">{t.intro}</p>
          </div>
        </header>

        <section className="rounded-[2rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5 sm:p-7">
          <div className="grid items-center gap-5 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[.18em] text-fuchsia-200">{t.practiceTitle}</p>
              <h2 className="mt-2 font-display text-2xl font-black text-white">{t.selectTopic}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">{t.practiceText}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {t.topicTitles.map((topic, index) => (
                  <button key={topic} type="button" onClick={() => selectTopic(index)} aria-pressed={selected === index} className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${selected === index ? "border-cyan-200/40 bg-cyan-300/20 text-cyan-50" : "border-white/10 bg-white/[.04] text-slate-300 hover:bg-white/10"}`}>
                    {String(index + 1).padStart(2, "0")} · {topic}
                  </button>
                ))}
              </div>
              <label className="mt-5 block text-sm text-slate-200" htmlFor="application-parameter">
                {t.interactiveLabels[selected]}: <strong className="text-fuchsia-200">{value.toFixed(1)}</strong>
                <input id="application-parameter" type="range" min={sliderRange.min} max={sliderRange.max} step={sliderRange.step} value={value} onChange={(event) => { setPlaying(false); setValue(Number(event.target.value)); }} aria-label={t.interactiveLabels[selected]} className="mt-2 w-full accent-fuchsia-300" />
              </label>
              <button type="button" onClick={() => { playPopSound(); setPlaying((current) => !current); }} className="mt-3 rounded-xl border border-amber-300/30 bg-amber-300/10 px-3 py-2 text-sm font-bold text-amber-100">
                {playing ? <Pause className="mr-1 inline h-4 w-4" /> : <Play className="mr-1 inline h-4 w-4" />}{playing ? t.pause : t.play}
              </button>
            </div>
            <div className="application-drift rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <InteractiveSvg index={selected} value={value} t={t} />
              <p className="mt-2 flex items-center justify-center gap-2 text-sm font-bold text-cyan-100"><Activity className="h-4 w-4" />{t.liveValue}: {t.interactiveValues[selected]} <InlineMath math={String.raw`=${dynamicValue.toFixed(2)}`} /></p>
            </div>
          </div>
        </section>

        <div className="space-y-12">
          {t.topicTitles.map((title, index) => (
            <LessonSection
              key={title}
              index={index}
              title={title}
              summary={t.summaries[index]}
              tip={t.tipTexts[index]}
              prompt={promptsBySection[index]}
              examples={examples[index]}
              t={t}
            />
          ))}
        </div>

        <section className="rounded-[2rem] border border-amber-300/20 bg-[linear-gradient(120deg,rgba(245,158,11,.09),rgba(244,114,182,.07),rgba(34,211,238,.08))] p-5 sm:p-7">
          <h2 className="flex items-center gap-2 font-display text-xl font-black text-amber-100"><Lightbulb className="h-5 w-5" />{t.tipTitle}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {t.tipTexts.map((tip, index) => (
              <div key={tip} className="rounded-2xl border border-white/10 bg-slate-950/45 p-4">
                <p className="mb-2 text-xs font-black text-cyan-200">{String(index + 1).padStart(2, "0")} · {t.topicTitles[index]}</p>
                <p className="text-sm leading-6 text-slate-200">{tip}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm font-bold text-fuchsia-100"><Sparkles className="h-4 w-4" />{t.closing}</p>
        </section>
      </main>
    </div>
  );
};

export default SmaPenerapanTurunanPage;
