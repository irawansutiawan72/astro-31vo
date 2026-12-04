import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, Sparkles, Target } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

type LabMode = "lines" | "line-plane" | "planes";

const id = {
  subject: "Matematika · SMA",
  topic: "Geometri Ruang",
  heroKicker: "Sudut dan proyeksi dalam ruang",
  greeting: "Hai, Sobat Numatik!",
  heroDescription: "Konsep sudut ruang membantu membaca kemiringan atap, rangka, jalur kabel, dan pertemuan dua permukaan. Kita akan belajar mengubah objek ruang menjadi sudut yang dapat dihitung.",
  itinerary: ["Proyeksi garis", "Sudut antargaris", "Sudut garis-bidang", "Sudut antarbidang"],
  projection: {
    title: "Proyeksi garis pada bidang",
    description: "Bayangkan cahaya jatuh tegak lurus pada sebuah bidang. Bayangan sebuah garis pada bidang itu disebut proyeksi ortogonal garis.",
    statements: [
      "Dari setiap titik pada garis di luar bidang, tarik garis tegak lurus menuju bidang.",
      "Kaki-kaki tegak lurus tersebut membentuk proyeksi garis pada bidang.",
      "Sudut garis dengan bidang diukur antara garis dan proyeksinya.",
    ],
    formulaLabel: "Definisi sudut garis dan bidang",
    noteTitle: "Perhatikan proyeksinya",
    note: "Jika garis tegak lurus bidang, proyeksinya menyusut menjadi satu titik. Jika garis sejajar bidang, proyeksinya sejajar dan sudutnya 0°.",
  },
  lines: {
    title: "Sudut antara dua garis",
    description: "Untuk dua garis yang berpotongan, sudutnya berada pada titik potong. Untuk garis bersilangan, geser salah satu garis sejajar tanpa mengubah arahnya sampai bertemu dengan garis lainnya.",
    casesTitle: "Dua kemungkinan kedudukan",
    intersectTitle: "Berpotongan",
    intersect: "Kedua garis berada dalam satu bidang dan mempunyai satu titik persekutuan. Pilih sudut terkecil di titik potong.",
    skewTitle: "Bersilangan",
    skew: "Keduanya tidak berada dalam satu bidang. Buat garis bantu yang sejajar salah satu garis melalui titik pada garis lainnya; sudut antara garis bantu dan garis kedua menjadi sudut antargaris.",
    formulaLabel: "Sudut antara arah dua garis",
    noteTitle: "Sudut terkecil",
    note: "Sudut antara dua garis biasanya dinyatakan antara 0° dan 90°. Bila sudut yang terlihat tumpul, gunakan sudut pelurusnya.",
  },
  linePlane: {
    title: "Sudut antara garis dan bidang",
    description: "Sudut garis terhadap bidang adalah sudut antara garis itu dengan proyeksi ortogonalnya pada bidang. Sudut ini berada dalam rentang 0° sampai 90°.",
    steps: [
      "Tentukan titik potong garis dengan bidang, atau kaki proyeksi titik pada bidang.",
      "Gambar proyeksi garis pada bidang.",
      "Ukur sudut antara garis asli dan proyeksinya.",
    ],
    formulaLabel: "Hubungan pada segitiga siku-siku",
    noteTitle: "Sisi yang berhadapan",
    note: "Pada segitiga yang dibentuk garis, proyeksi, dan jarak tegak lurus, sinus sudut garis-bidang adalah tinggi dibagi panjang garis miring.",
  },
  planes: {
    title: "Sudut antara dua bidang",
    description: "Dua bidang yang berpotongan membentuk garis persekutuan. Untuk mengukur sudutnya, ambil satu garis pada tiap bidang yang tegak lurus terhadap garis persekutuan, lalu ukur sudut antara kedua garis itu.",
    steps: [
      "Cari garis perpotongan kedua bidang.",
      "Pada satu titik di garis itu, buat garis yang tegak lurus garis perpotongan pada masing-masing bidang.",
      "Sudut terkecil antara dua garis tersebut adalah sudut antara bidang.",
    ],
    formulaLabel: "Representasi sudut bidang",
    noteTitle: "Penampang tegak lurus",
    note: "Bayangkan memotong kedua bidang dengan satu bidang yang tegak lurus garis perpotongannya. Sudut pada penampang itulah sudut antara dua bidang.",
  },
  lab: {
    title: "Studio sudut interaktif",
    description: "Pilih pasangan objek, lalu gerakkan penggeser untuk melihat bagaimana perubahan kemiringan mengubah besar sudut.",
    lines: "Dua garis",
    linePlane: "Garis dan bidang",
    planes: "Dua bidang",
    slider: "Besar sudut",
    play: "Putar perubahan",
    pause: "Jeda",
    current: "Sudut saat ini",
    aria: "Diagram interaktif sudut pada bangun ruang",
  },
  examples: {
    title: "Contoh bertahap",
    description: "Gunakan definisi dan diagram bantu untuk mengubah sudut ruang menjadi perhitungan yang lebih sederhana.",
    easy: {
      title: "Sudut antara arah dua garis",
      question: "Dua garis berpotongan mempunyai vektor arah u = (1, 0) dan v = (1, 1). Tentukan sudut terkecilnya.",
      steps: [
        "Gunakan nilai mutlak hasil kali titik agar sudut yang diperoleh adalah sudut terkecil.",
        "Hasil kali titiknya 1, sedangkan panjang kedua vektor adalah 1 dan √2.",
        "Maka cos θ = 1/√2.",
      ],
      answer: "Sudut terkecil antara kedua garis adalah 45°.",
      result: "\\cos\\theta=\\frac{|\\mathbf u\\cdot\\mathbf v|}{\\|\\mathbf u\\|\\,\\|\\mathbf v\\|}=\\frac{1}{\\sqrt2}\\quad\\Longrightarrow\\quad\\theta=45^\\circ",
    },
    medium: {
      title: "Sudut garis terhadap bidang",
      question: "Sebuah ruas garis memiliki panjang 5 satuan. Komponen tegak lurusnya terhadap bidang adalah 4 satuan. Berapa sudut garis dengan bidang?",
      steps: [
        "Bayangan garis pada bidang menjadi sisi mendatar segitiga siku-siku.",
        "Sudut garis-bidang memiliki sisi depan 4 dan hipotenusa 5.",
        "Gunakan sinus, lalu cari sudutnya.",
      ],
      answer: "Sudut garis terhadap bidang kira-kira 53,1°.",
      result: "\\sin\\theta=\\frac{4}{5}\\quad\\Longrightarrow\\quad\\theta=\\sin^{-1}\\left(\\frac45\\right)\\approx53.1^\\circ",
    },
    hard: {
      title: "Sudut antara dua bidang",
      question: "Dua bidang berpotongan. Vektor normalnya adalah n₁ = (0, 0, 1) dan n₂ = (√3, 0, −1). Tentukan sudut terkecil antara bidang.",
      steps: [
        "Sudut antara bidang sama dengan sudut terkecil antara vektor normalnya.",
        "Hasil kali titik normal bernilai −1, sehingga nilai mutlaknya 1.",
        "Panjang kedua normal adalah 1 dan 2.",
        "Dengan demikian cos θ = 1/2.",
      ],
      answer: "Sudut terkecil antara kedua bidang adalah 60°.",
      result: "\\cos\\theta=\\frac{|\\mathbf n_1\\cdot\\mathbf n_2|}{\\|\\mathbf n_1\\|\\,\\|\\mathbf n_2\\|}=\\frac12\\quad\\Longrightarrow\\quad\\theta=60^\\circ",
    },
  },
  tips: {
    title: "Tips dan trik",
    heading: "Ubah sudut ruang menjadi sudut datar",
    items: [
      ["1. Tandai objeknya", "Pisahkan mana garis, bidang, dan garis perpotongan."],
      ["2. Cari proyeksi", "Untuk sudut garis-bidang, garis proyeksi selalu menjadi sisi pembanding."],
      ["3. Buat garis bantu", "Untuk garis bersilangan, pindahkan satu garis secara sejajar agar keduanya berpotongan."],
      ["4. Potong tegak lurus", "Untuk dua bidang, gunakan penampang yang tegak lurus garis perpotongannya."],
    ],
    closing: "Urutannya sederhana: tandai objek, buat proyeksi atau garis bantu, lalu ukur sudut terkecil.",
  },
};

type Lesson = typeof id;

const en: Lesson = {
  subject: "Mathematics · Senior High",
  topic: "Solid Geometry",
  heroKicker: "Angles and projections in space",
  greeting: "Hi, Numatik friends!",
  heroDescription: "Spatial angles help us understand roof slopes, frames, cable paths, and how surfaces meet. We will turn objects in space into angles we can measure.",
  itinerary: ["Line projection", "Angle between lines", "Line-plane angle", "Angle between planes"],
  projection: {
    title: "Projecting a line onto a plane",
    description: "Imagine light falling perpendicularly onto a plane. The line's shadow on that plane is its orthogonal projection.",
    statements: [
      "From each point on a line outside the plane, draw a perpendicular to the plane.",
      "The feet of these perpendiculars form the line's projection on the plane.",
      "The angle between a line and a plane is measured between the line and its projection.",
    ],
    formulaLabel: "Definition of a line-plane angle",
    noteTitle: "Notice the projection",
    note: "If a line is perpendicular to a plane, its projection is a single point. If it is parallel to the plane, its projection is parallel and the angle is 0°.",
  },
  lines: {
    title: "Angle between two lines",
    description: "Intersecting lines form an angle at their intersection. For skew lines, translate one line parallel to itself until it meets the other; their angle is the angle between the lines.",
    casesTitle: "Two possible positions",
    intersectTitle: "Intersecting",
    intersect: "The lines lie in one plane and share one point. Choose the smaller angle at the intersection.",
    skewTitle: "Skew",
    skew: "The lines do not lie in one plane. Through a point on one line, draw an auxiliary line parallel to the other; the angle with the second line is the angle between them.",
    formulaLabel: "Angle between line directions",
    noteTitle: "Smaller angle",
    note: "The angle between two lines is usually stated between 0° and 90°. If the visible angle is obtuse, use its supplementary angle.",
  },
  linePlane: {
    title: "Angle between a line and a plane",
    description: "The angle between a line and a plane is the angle between the line and its orthogonal projection onto the plane. It lies between 0° and 90°.",
    steps: [
      "Find where the line meets the plane, or the foot of the point's projection.",
      "Draw the line's projection on the plane.",
      "Measure the angle between the original line and its projection.",
    ],
    formulaLabel: "Right-triangle relationship",
    noteTitle: "Opposite side",
    note: "In the right triangle formed by the line, its projection, and the perpendicular distance, the sine of the line-plane angle is height divided by the hypotenuse.",
  },
  planes: {
    title: "Angle between two planes",
    description: "Intersecting planes share a line. To measure their angle, draw in each plane a line perpendicular to the shared line at the same point, then measure the angle between those two lines.",
    steps: [
      "Find the line where the planes intersect.",
      "At one point on it, draw a line in each plane perpendicular to the intersection line.",
      "The smaller angle between these lines is the angle between the planes.",
    ],
    formulaLabel: "Representing a plane angle",
    noteTitle: "Perpendicular cross-section",
    note: "Imagine slicing both planes with a plane perpendicular to their intersection. The angle in that cross-section is the angle between the planes.",
  },
  lab: {
    title: "Interactive angle studio",
    description: "Choose a pair of objects, then move the slider to see how changing the inclination changes the angle.",
    lines: "Two lines",
    linePlane: "Line and plane",
    planes: "Two planes",
    slider: "Angle size",
    play: "Animate",
    pause: "Pause",
    current: "Current angle",
    aria: "Interactive solid-geometry angle diagram",
  },
  examples: {
    title: "Worked examples",
    description: "Use definitions and helper diagrams to turn spatial angles into simpler calculations.",
    easy: {
      title: "Angle between two line directions",
      question: "Intersecting lines have direction vectors u = (1, 0) and v = (1, 1). Find their smaller angle.",
      steps: [
        "Use the absolute dot product so the result is the smaller angle.",
        "The dot product is 1, and the vector lengths are 1 and √2.",
        "Therefore cos θ = 1/√2.",
      ],
      answer: "The smaller angle between the lines is 45°.",
      result: "\\cos\\theta=\\frac{|\\mathbf u\\cdot\\mathbf v|}{\\|\\mathbf u\\|\\,\\|\\mathbf v\\|}=\\frac{1}{\\sqrt2}\\quad\\Longrightarrow\\quad\\theta=45^\\circ",
    },
    medium: {
      title: "Angle between a line and a plane",
      question: "A segment is 5 units long. Its component perpendicular to a plane is 4 units. Find the angle between the line and the plane.",
      steps: [
        "The projection of the line on the plane is the horizontal leg of a right triangle.",
        "The line-plane angle has opposite side 4 and hypotenuse 5.",
        "Use sine, then find the angle.",
      ],
      answer: "The line-plane angle is about 53.1°.",
      result: "\\sin\\theta=\\frac{4}{5}\\quad\\Longrightarrow\\quad\\theta=\\sin^{-1}\\left(\\frac45\\right)\\approx53.1^\\circ",
    },
    hard: {
      title: "Angle between two planes",
      question: "Two planes intersect. Their normal vectors are n₁ = (0, 0, 1) and n₂ = (√3, 0, −1). Find the smaller angle between the planes.",
      steps: [
        "The angle between planes equals the smaller angle between their normal vectors.",
        "The dot product of the normals is −1, so its absolute value is 1.",
        "The two normal lengths are 1 and 2.",
        "Thus cos θ = 1/2.",
      ],
      answer: "The smaller angle between the planes is 60°.",
      result: "\\cos\\theta=\\frac{|\\mathbf n_1\\cdot\\mathbf n_2|}{\\|\\mathbf n_1\\|\\,\\|\\mathbf n_2\\|}=\\frac12\\quad\\Longrightarrow\\quad\\theta=60^\\circ",
    },
  },
  tips: {
    title: "Tips and tricks",
    heading: "Turn a spatial angle into a plane angle",
    items: [
      ["1. Identify the objects", "Separate the lines, planes, and intersection line."],
      ["2. Find the projection", "For a line-plane angle, the projected line is the comparison side."],
      ["3. Add a helper line", "For skew lines, translate one line parallel to itself so they intersect."],
      ["4. Take a perpendicular section", "For two planes, use a section perpendicular to their intersection."],
    ],
    closing: "A simple sequence: identify the objects, construct a projection or helper line, then measure the smaller angle.",
  },
};

const msMY: Lesson = {
  subject: "Matematik · Sekolah Menengah Atas",
  topic: "Geometri Pepejal",
  heroKicker: "Sudut dan unjuran dalam ruang",
  greeting: "Hai, Sobat Numatik!",
  heroDescription: "Konsep sudut ruang membantu memahami kecondongan bumbung, rangka, laluan kabel dan pertemuan dua permukaan. Kita akan menukarkan objek ruang kepada sudut yang boleh diukur.",
  itinerary: ["Unjuran garis", "Sudut antara garis", "Sudut garis-satah", "Sudut antara satah"],
  projection: {
    title: "Unjuran garis pada satah",
    description: "Bayangkan cahaya jatuh serenjang pada satah. Bayang-bayang garis pada satah itu disebut unjuran ortogon garis.",
    statements: [
      "Daripada setiap titik pada garis di luar satah, lukis garis serenjang ke satah.",
      "Kaki-kaki garis serenjang itu membentuk unjuran garis pada satah.",
      "Sudut garis dengan satah diukur antara garis dengan unjurannya.",
    ],
    formulaLabel: "Takrif sudut garis-satah",
    noteTitle: "Perhatikan unjuran",
    note: "Jika garis serenjang dengan satah, unjurannya menjadi satu titik. Jika garis selari dengan satah, unjurannya selari dan sudutnya 0°.",
  },
  lines: {
    title: "Sudut antara dua garis",
    description: "Dua garis yang bersilang pada satu titik membentuk sudut di titik itu. Bagi garis bersilangan, anjak satu garis secara selari sehingga bertemu dengan garis yang satu lagi.",
    casesTitle: "Dua kemungkinan kedudukan",
    intersectTitle: "Bersilang",
    intersect: "Kedua-dua garis terletak pada satu satah dan berkongsi satu titik. Pilih sudut yang lebih kecil pada titik persilangan.",
    skewTitle: "Bersilangan ruang",
    skew: "Kedua-duanya tidak terletak pada satu satah. Lukis garis bantuan yang selari dengan satu garis melalui titik pada garis yang lain; sudut antara garis bantuan dengan garis kedua ialah sudut antara garis.",
    formulaLabel: "Sudut antara arah dua garis",
    noteTitle: "Sudut terkecil",
    note: "Sudut antara dua garis biasanya dinyatakan antara 0° hingga 90°. Jika sudut yang kelihatan tumpul, gunakan sudut pelurusnya.",
  },
  linePlane: {
    title: "Sudut antara garis dengan satah",
    description: "Sudut garis dengan satah ialah sudut antara garis itu dengan unjuran ortogonnya pada satah. Julatnya daripada 0° hingga 90°.",
    steps: [
      "Tentukan titik persilangan garis dengan satah, atau kaki unjuran titik pada satah.",
      "Lukis unjuran garis pada satah.",
      "Ukur sudut antara garis asal dengan unjurannya.",
    ],
    formulaLabel: "Hubungan dalam segi tiga bersudut tegak",
    noteTitle: "Sisi bertentangan",
    note: "Dalam segi tiga yang dibentuk oleh garis, unjuran dan jarak serenjang, sinus sudut garis-satah ialah tinggi dibahagi panjang hipotenus.",
  },
  planes: {
    title: "Sudut antara dua satah",
    description: "Dua satah yang bersilang berkongsi satu garis. Untuk mengukur sudutnya, lukis pada setiap satah satu garis serenjang kepada garis persekutuan pada titik yang sama, kemudian ukur sudut antara kedua-duanya.",
    steps: [
      "Cari garis persilangan kedua-dua satah.",
      "Pada satu titik di garis itu, bina satu garis dalam setiap satah yang serenjang dengan garis persilangan.",
      "Sudut terkecil antara kedua-dua garis itu ialah sudut antara satah.",
    ],
    formulaLabel: "Perwakilan sudut satah",
    noteTitle: "Keratan rentas serenjang",
    note: "Bayangkan memotong kedua-dua satah dengan satu satah yang serenjang kepada garis persilangannya. Sudut pada keratan rentas itu ialah sudut antara satah.",
  },
  lab: {
    title: "Studio sudut interaktif",
    description: "Pilih pasangan objek, kemudian gerakkan peluncur untuk melihat perubahan kecondongan dan saiz sudut.",
    lines: "Dua garis",
    linePlane: "Garis dan satah",
    planes: "Dua satah",
    slider: "Saiz sudut",
    play: "Mainkan animasi",
    pause: "Jeda",
    current: "Sudut semasa",
    aria: "Rajah sudut geometri pepejal interaktif",
  },
  examples: {
    title: "Contoh berlangkah",
    description: "Gunakan takrif dan rajah bantuan untuk menukarkan sudut ruang kepada pengiraan yang lebih mudah.",
    easy: {
      title: "Sudut antara arah dua garis",
      question: "Dua garis bersilang mempunyai vektor arah u = (1, 0) dan v = (1, 1). Cari sudut terkecilnya.",
      steps: [
        "Gunakan nilai mutlak hasil darab titik supaya jawapannya sudut terkecil.",
        "Hasil darab titik ialah 1, manakala panjang vektor ialah 1 dan √2.",
        "Maka cos θ = 1/√2.",
      ],
      answer: "Sudut terkecil antara garis itu ialah 45°.",
      result: "\\cos\\theta=\\frac{|\\mathbf u\\cdot\\mathbf v|}{\\|\\mathbf u\\|\\,\\|\\mathbf v\\|}=\\frac{1}{\\sqrt2}\\quad\\Longrightarrow\\quad\\theta=45^\\circ",
    },
    medium: {
      title: "Sudut garis dengan satah",
      question: "Satu ruas garis panjangnya 5 unit. Komponen serenjangnya terhadap satah ialah 4 unit. Cari sudut garis dengan satah.",
      steps: [
        "Unjuran garis pada satah menjadi sisi mendatar segi tiga bersudut tegak.",
        "Sudut garis-satah mempunyai sisi bertentangan 4 dan hipotenus 5.",
        "Gunakan sinus, kemudian cari sudutnya.",
      ],
      answer: "Sudut garis dengan satah kira-kira 53.1°.",
      result: "\\sin\\theta=\\frac{4}{5}\\quad\\Longrightarrow\\quad\\theta=\\sin^{-1}\\left(\\frac45\\right)\\approx53.1^\\circ",
    },
    hard: {
      title: "Sudut antara dua satah",
      question: "Dua satah bersilang. Vektor normalnya ialah n₁ = (0, 0, 1) dan n₂ = (√3, 0, −1). Cari sudut terkecil antara satah.",
      steps: [
        "Sudut antara satah sama dengan sudut terkecil antara vektor normalnya.",
        "Hasil darab titik normal ialah −1, jadi nilai mutlaknya 1.",
        "Panjang kedua-dua normal ialah 1 dan 2.",
        "Oleh itu cos θ = 1/2.",
      ],
      answer: "Sudut terkecil antara dua satah itu ialah 60°.",
      result: "\\cos\\theta=\\frac{|\\mathbf n_1\\cdot\\mathbf n_2|}{\\|\\mathbf n_1\\|\\,\\|\\mathbf n_2\\|}=\\frac12\\quad\\Longrightarrow\\quad\\theta=60^\\circ",
    },
  },
  tips: {
    title: "Petua dan helah",
    heading: "Tukarkan sudut ruang kepada sudut satah",
    items: [
      ["1. Kenal pasti objek", "Asingkan garis, satah dan garis persilangan."],
      ["2. Cari unjuran", "Untuk sudut garis-satah, garis unjuran menjadi sisi perbandingan."],
      ["3. Bina garis bantuan", "Untuk garis bersilangan, anjak satu garis selari supaya kedua-duanya bertemu."],
      ["4. Ambil keratan serenjang", "Untuk dua satah, gunakan keratan yang serenjang dengan garis persilangannya."],
    ],
    closing: "Susunannya mudah: kenal pasti objek, bina unjuran atau garis bantuan, kemudian ukur sudut terkecil.",
  },
};

const ja: Lesson = {
  subject: "数学・高校",
  topic: "空間図形",
  heroKicker: "空間における角と射影",
  greeting: "こんにちは、Numatikの仲間たち！",
  heroDescription: "空間の角度を学ぶと、屋根の傾き、骨組み、ケーブルの経路、面どうしの交わりを読み取れます。立体の関係を測定できる角に置き換えて考えましょう。",
  itinerary: ["直線の射影", "直線どうしの角", "直線と平面の角", "平面どうしの角"],
  projection: {
    title: "平面への直線の射影",
    description: "平面に垂直な光を当てたとき、その平面に映る直線の影を直線の正射影といいます。",
    statements: [
      "平面の外にある直線上の各点から、平面へ垂線を引きます。",
      "垂線の足を結んだものが、平面上への直線の射影です。",
      "直線と平面の角は、直線とその射影との角で測ります。",
    ],
    formulaLabel: "直線と平面の角の定義",
    noteTitle: "射影を確認",
    note: "直線が平面に垂直なら、射影は1点になります。直線が平面に平行なら射影も平行で、角は0°です。",
  },
  lines: {
    title: "2直線のなす角",
    description: "交わる2直線の角は交点にできます。ねじれの位置にある場合は、一方の直線を平行移動してもう一方と交わらせます。",
    casesTitle: "2つの位置関係",
    intersectTitle: "交わる",
    intersect: "2直線は同一平面上にあり、交点を1つ共有します。交点にできる小さい方の角を選びます。",
    skewTitle: "ねじれの位置",
    skew: "2直線は同一平面上にありません。一方の直線上の点を通り、もう一方に平行な補助線を引き、その補助線と他方の直線の角を求めます。",
    formulaLabel: "2直線の方向のなす角",
    noteTitle: "小さい方の角",
    note: "2直線の角は通常0°から90°で表します。見えている角が鈍角なら、その補角を使います。",
  },
  linePlane: {
    title: "直線と平面のなす角",
    description: "直線と平面の角は、直線と平面上への正射影との角です。範囲は0°から90°です。",
    steps: [
      "直線と平面の交点、または点から平面に下ろした垂線の足を見つけます。",
      "平面上への直線の射影を描きます。",
      "元の直線と射影との角を測ります。",
    ],
    formulaLabel: "直角三角形の関係",
    noteTitle: "向かい側の辺",
    note: "直線、射影、垂直距離でできる直角三角形では、直線と平面の角の正弦は高さを斜辺で割った値です。",
  },
  planes: {
    title: "2平面のなす角",
    description: "交わる2平面には共有する直線があります。その直線上の同じ点から、各平面内に共有直線と垂直な直線を引き、その2直線の角を測ります。",
    steps: [
      "2平面の交線を見つけます。",
      "交線上の点から、各平面内に交線と垂直な直線を1本ずつ引きます。",
      "その2直線の小さい方の角が、2平面のなす角です。",
    ],
    formulaLabel: "平面の角の表し方",
    noteTitle: "垂直な断面",
    note: "交線に垂直な平面で2つの平面を切ると、その断面に現れる角が2平面のなす角です。",
  },
  lab: {
    title: "インタラクティブ角度スタジオ",
    description: "対象の組を選び、スライダーを動かして傾きと角度の変化を見ましょう。",
    lines: "2直線",
    linePlane: "直線と平面",
    planes: "2平面",
    slider: "角度",
    play: "アニメーション再生",
    pause: "一時停止",
    current: "現在の角度",
    aria: "空間図形のインタラクティブ角度図",
  },
  examples: {
    title: "解き方の例",
    description: "定義と補助図を使い、空間の角を計算しやすい形にします。",
    easy: {
      title: "2直線の方向のなす角",
      question: "交わる2直線の方向ベクトルは u = (1, 0)、v = (1, 1) です。小さい方の角を求めます。",
      steps: [
        "小さい方の角を得るため、内積の絶対値を使います。",
        "内積は1、ベクトルの長さは1と√2です。",
        "したがって cos θ = 1/√2 です。",
      ],
      answer: "2直線の小さい方の角は45°です。",
      result: "\\cos\\theta=\\frac{|\\mathbf u\\cdot\\mathbf v|}{\\|\\mathbf u\\|\\,\\|\\mathbf v\\|}=\\frac{1}{\\sqrt2}\\quad\\Longrightarrow\\quad\\theta=45^\\circ",
    },
    medium: {
      title: "直線と平面のなす角",
      question: "長さ5の線分があり、平面に垂直な成分の長さは4です。直線と平面の角を求めます。",
      steps: [
        "平面上への射影は直角三角形の水平な辺になります。",
        "直線と平面の角に対し、対辺は4、斜辺は5です。",
        "正弦を用いて角を求めます。",
      ],
      answer: "直線と平面の角は約53.1°です。",
      result: "\\sin\\theta=\\frac{4}{5}\\quad\\Longrightarrow\\quad\\theta=\\sin^{-1}\\left(\\frac45\\right)\\approx53.1^\\circ",
    },
    hard: {
      title: "2平面のなす角",
      question: "交わる2平面の法線ベクトルは n₁ = (0, 0, 1)、n₂ = (√3, 0, −1) です。小さい方の角を求めます。",
      steps: [
        "平面の角は法線ベクトルどうしの小さい方の角に等しいです。",
        "法線の内積は−1なので、絶対値は1です。",
        "法線の長さはそれぞれ1と2です。",
        "よって cos θ = 1/2 です。",
      ],
      answer: "2平面の小さい方の角は60°です。",
      result: "\\cos\\theta=\\frac{|\\mathbf n_1\\cdot\\mathbf n_2|}{\\|\\mathbf n_1\\|\\,\\|\\mathbf n_2\\|}=\\frac12\\quad\\Longrightarrow\\quad\\theta=60^\\circ",
    },
  },
  tips: {
    title: "コツとポイント",
    heading: "空間の角を平面の角にする",
    items: [
      ["1. 対象を確認", "直線、平面、交線を区別します。"],
      ["2. 射影を探す", "直線と平面の角では、射影が比較する辺です。"],
      ["3. 補助線を引く", "ねじれの位置の直線は、一方を平行移動して交わらせます。"],
      ["4. 垂直に切る", "2平面では交線に垂直な断面を使います。"],
    ],
    closing: "手順は簡単です。対象を確認し、射影または補助線を作り、小さい方の角を測ります。",
  },
};

const zhCN: Lesson = {
  subject: "数学 · 高中",
  topic: "立体几何",
  heroKicker: "空间中的角与投影",
  greeting: "嗨，Numatik伙伴！",
  heroDescription: "学习空间角有助于理解屋顶倾斜、框架、线缆路径以及两个面的交会。我们将把空间关系转化为可测量的角。",
  itinerary: ["直线投影", "两直线夹角", "线面角", "二面角"],
  projection: {
    title: "直线在平面上的投影",
    description: "想象光线垂直照射平面，直线在平面上的影子称为它的正投影。",
    statements: [
      "从平面外直线上的每个点向平面作垂线。",
      "这些垂线的垂足构成直线在平面上的投影。",
      "直线与平面的角由直线和它的投影之间的角确定。",
    ],
    formulaLabel: "线面角的定义",
    noteTitle: "观察投影",
    note: "若直线垂直于平面，投影缩成一个点；若直线平行于平面，投影也平行，夹角为0°。",
  },
  lines: {
    title: "两直线的夹角",
    description: "相交直线的角位于交点处。对于异面直线，将其中一条平移且保持平行，直到它与另一条相交。",
    casesTitle: "两种位置关系",
    intersectTitle: "相交",
    intersect: "两条直线共面并有一个公共点，取交点处较小的角。",
    skewTitle: "异面",
    skew: "两条直线不共面。过一条直线上的点作另一条直线的平行线，辅助线与另一条直线的夹角就是两直线的夹角。",
    formulaLabel: "两直线方向的夹角",
    noteTitle: "较小的角",
    note: "两直线的夹角通常取0°到90°。若图中所示为钝角，则使用它的补角。",
  },
  linePlane: {
    title: "直线与平面的夹角",
    description: "线面角是直线与它在平面上的正投影之间的角，范围为0°到90°。",
    steps: [
      "找出直线与平面的交点，或点在平面上的垂足。",
      "画出直线在平面上的投影。",
      "测量原直线与投影之间的角。",
    ],
    formulaLabel: "直角三角形关系",
    noteTitle: "对边",
    note: "由直线、投影和垂直距离构成的直角三角形中，线面角的正弦等于高除以斜边。",
  },
  planes: {
    title: "两个平面的夹角",
    description: "相交平面有一条公共直线。在这条直线的同一点，分别在两个平面内作垂直于公共直线的直线，再测量它们的夹角。",
    steps: [
      "找出两个平面的交线。",
      "在交线上取一点，分别在两个平面内作交线的垂线。",
      "两条垂线的较小夹角就是二面角。",
    ],
    formulaLabel: "二面角的表示",
    noteTitle: "垂直截面",
    note: "用一个垂直于交线的平面截两个平面，截面中的角就是两个平面的夹角。",
  },
  lab: {
    title: "互动角度实验室",
    description: "选择对象类型，再移动滑块观察倾斜变化如何改变角度。",
    lines: "两条直线",
    linePlane: "直线与平面",
    planes: "两个平面",
    slider: "角度大小",
    play: "播放变化",
    pause: "暂停",
    current: "当前角度",
    aria: "立体几何互动角度图",
  },
  examples: {
    title: "分步例题",
    description: "利用定义和辅助图，把空间角转化为较简单的计算。",
    easy: {
      title: "两直线方向的夹角",
      question: "相交直线的方向向量为 u = (1, 0) 和 v = (1, 1)。求较小的夹角。",
      steps: [
        "使用点积的绝对值，得到较小的角。",
        "点积为1，两个向量的长度分别为1和√2。",
        "因此 cos θ = 1/√2。",
      ],
      answer: "两直线的较小夹角为45°。",
      result: "\\cos\\theta=\\frac{|\\mathbf u\\cdot\\mathbf v|}{\\|\\mathbf u\\|\\,\\|\\mathbf v\\|}=\\frac{1}{\\sqrt2}\\quad\\Longrightarrow\\quad\\theta=45^\\circ",
    },
    medium: {
      title: "直线与平面的夹角",
      question: "一条线段长5个单位，它垂直于平面的分量长4个单位。求线面角。",
      steps: [
        "直线在平面上的投影是直角三角形的水平直角边。",
        "线面角的对边为4，斜边为5。",
        "利用正弦求角。",
      ],
      answer: "线面角约为53.1°。",
      result: "\\sin\\theta=\\frac{4}{5}\\quad\\Longrightarrow\\quad\\theta=\\sin^{-1}\\left(\\frac45\\right)\\approx53.1^\\circ",
    },
    hard: {
      title: "两个平面的夹角",
      question: "两个相交平面的法向量为 n₁ = (0, 0, 1) 和 n₂ = (√3, 0, −1)。求较小的夹角。",
      steps: [
        "平面夹角等于两个法向量的较小夹角。",
        "法向量点积为−1，其绝对值为1。",
        "两个法向量的长度为1和2。",
        "因此 cos θ = 1/2。",
      ],
      answer: "两个平面的较小夹角为60°。",
      result: "\\cos\\theta=\\frac{|\\mathbf n_1\\cdot\\mathbf n_2|}{\\|\\mathbf n_1\\|\\,\\|\\mathbf n_2\\|}=\\frac12\\quad\\Longrightarrow\\quad\\theta=60^\\circ",
    },
  },
  tips: {
    title: "技巧与提示",
    heading: "把空间角转化为平面角",
    items: [
      ["1. 标出对象", "区分直线、平面和交线。"],
      ["2. 找投影", "在线面角中，投影直线是比较对象。"],
      ["3. 作辅助线", "异面直线可将其中一条平移且保持平行，使其相交。"],
      ["4. 作垂直截面", "二面角要使用垂直于交线的截面。"],
    ],
    closing: "步骤很清楚：识别对象，作投影或辅助线，再测量较小的角。",
  },
};

const ru: Lesson = {
  subject: "Математика · старшая школа",
  topic: "Стереометрия",
  heroKicker: "Углы и проекции в пространстве",
  greeting: "Привет, друзья Numatik!",
  heroDescription: "Пространственные углы помогают понимать наклон крыши, каркасы, трассы кабелей и пересечение поверхностей. Научимся преобразовывать пространственные отношения в измеримые углы.",
  itinerary: ["Проекция прямой", "Угол между прямыми", "Угол прямой и плоскости", "Угол между плоскостями"],
  projection: {
    title: "Проекция прямой на плоскость",
    description: "Представьте, что свет падает на плоскость перпендикулярно. Тень прямой на этой плоскости называется её ортогональной проекцией.",
    statements: [
      "Из каждой точки прямой вне плоскости опустите перпендикуляр на плоскость.",
      "Основания перпендикуляров образуют проекцию прямой на плоскость.",
      "Угол прямой с плоскостью измеряется между прямой и её проекцией.",
    ],
    formulaLabel: "Определение угла прямой и плоскости",
    noteTitle: "Следите за проекцией",
    note: "Если прямая перпендикулярна плоскости, её проекция — точка. Если прямая параллельна плоскости, проекция параллельна ей, а угол равен 0°.",
  },
  lines: {
    title: "Угол между двумя прямыми",
    description: "Пересекающиеся прямые образуют угол в точке пересечения. Для скрещивающихся прямых перенесите одну из них параллельно самой себе до пересечения с другой.",
    casesTitle: "Два возможных положения",
    intersectTitle: "Пересекаются",
    intersect: "Прямые лежат в одной плоскости и имеют одну общую точку. Выберите меньший угол при пересечении.",
    skewTitle: "Скрещиваются",
    skew: "Прямые не лежат в одной плоскости. Через точку одной прямой проведите вспомогательную прямую, параллельную другой; угол между ней и второй прямой будет искомым.",
    formulaLabel: "Угол между направлениями прямых",
    noteTitle: "Меньший угол",
    note: "Угол между прямыми обычно берут от 0° до 90°. Если на рисунке виден тупой угол, используйте смежный с ним.",
  },
  linePlane: {
    title: "Угол между прямой и плоскостью",
    description: "Угол прямой с плоскостью — это угол между прямой и её ортогональной проекцией на плоскость. Он лежит от 0° до 90°.",
    steps: [
      "Найдите пересечение прямой с плоскостью или основание перпендикуляра из точки на плоскость.",
      "Постройте проекцию прямой на плоскость.",
      "Измерьте угол между исходной прямой и её проекцией.",
    ],
    formulaLabel: "Соотношение в прямоугольном треугольнике",
    noteTitle: "Противолежащий катет",
    note: "В прямоугольном треугольнике, образованном прямой, её проекцией и перпендикулярным расстоянием, синус угла равен высоте, делённой на гипотенузу.",
  },
  planes: {
    title: "Угол между двумя плоскостями",
    description: "Пересекающиеся плоскости имеют общую прямую. В одной точке этой прямой проведите в каждой плоскости прямую, перпендикулярную общей, и измерьте угол между ними.",
    steps: [
      "Найдите линию пересечения плоскостей.",
      "В одной её точке проведите в каждой плоскости прямую, перпендикулярную линии пересечения.",
      "Меньший угол между этими прямыми и есть угол между плоскостями.",
    ],
    formulaLabel: "Представление угла плоскостей",
    noteTitle: "Перпендикулярное сечение",
    note: "Если пересечь обе плоскости плоскостью, перпендикулярной их линии пересечения, угол в сечении будет углом между плоскостями.",
  },
  lab: {
    title: "Интерактивная лаборатория углов",
    description: "Выберите пару объектов и перемещайте ползунок, чтобы увидеть, как наклон меняет величину угла.",
    lines: "Две прямые",
    linePlane: "Прямая и плоскость",
    planes: "Две плоскости",
    slider: "Величина угла",
    play: "Запустить анимацию",
    pause: "Пауза",
    current: "Текущий угол",
    aria: "Интерактивная схема углов стереометрии",
  },
  examples: {
    title: "Примеры с решениями",
    description: "Используйте определения и вспомогательные рисунки, чтобы свести пространственные углы к простым вычислениям.",
    easy: {
      title: "Угол между направлениями прямых",
      question: "Направляющие векторы пересекающихся прямых: u = (1, 0) и v = (1, 1). Найдите меньший угол.",
      steps: [
        "Возьмите модуль скалярного произведения, чтобы получить меньший угол.",
        "Скалярное произведение равно 1, длины векторов равны 1 и √2.",
        "Значит, cos θ = 1/√2.",
      ],
      answer: "Меньший угол между прямыми равен 45°.",
      result: "\\cos\\theta=\\frac{|\\mathbf u\\cdot\\mathbf v|}{\\|\\mathbf u\\|\\,\\|\\mathbf v\\|}=\\frac{1}{\\sqrt2}\\quad\\Longrightarrow\\quad\\theta=45^\\circ",
    },
    medium: {
      title: "Угол между прямой и плоскостью",
      question: "Длина отрезка равна 5 единицам, а его составляющая, перпендикулярная плоскости, равна 4. Найдите угол прямой с плоскостью.",
      steps: [
        "Проекция прямой на плоскость — горизонтальный катет прямоугольного треугольника.",
        "Противолежащий катет равен 4, гипотенуза равна 5.",
        "Найдите угол по синусу.",
      ],
      answer: "Угол прямой с плоскостью примерно равен 53,1°.",
      result: "\\sin\\theta=\\frac{4}{5}\\quad\\Longrightarrow\\quad\\theta=\\sin^{-1}\\left(\\frac45\\right)\\approx53.1^\\circ",
    },
    hard: {
      title: "Угол между двумя плоскостями",
      question: "Две плоскости пересекаются. Их нормали: n₁ = (0, 0, 1) и n₂ = (√3, 0, −1). Найдите меньший угол.",
      steps: [
        "Угол плоскостей равен меньшему углу между их нормалями.",
        "Скалярное произведение нормалей равно −1, модуль равен 1.",
        "Длины нормалей равны 1 и 2.",
        "Следовательно, cos θ = 1/2.",
      ],
      answer: "Меньший угол между плоскостями равен 60°.",
      result: "\\cos\\theta=\\frac{|\\mathbf n_1\\cdot\\mathbf n_2|}{\\|\\mathbf n_1\\|\\,\\|\\mathbf n_2\\|}=\\frac12\\quad\\Longrightarrow\\quad\\theta=60^\\circ",
    },
  },
  tips: {
    title: "Советы и приёмы",
    heading: "Сведите пространственный угол к плоскому",
    items: [
      ["1. Отметьте объекты", "Различайте прямые, плоскости и линию пересечения."],
      ["2. Найдите проекцию", "Для угла прямой с плоскостью проекция служит стороной сравнения."],
      ["3. Проведите вспомогательную прямую", "Для скрещивающихся прямых параллельно перенесите одну из них до пересечения."],
      ["4. Сделайте перпендикулярное сечение", "Для двух плоскостей используйте сечение, перпендикулярное линии пересечения."],
    ],
    closing: "Порядок прост: определите объекты, постройте проекцию или вспомогательную прямую и измерьте меньший угол.",
  },
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, Lesson>;

function SectionHeading({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="mb-5 flex gap-4">
      <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan-200/20 bg-cyan-300/[.08] font-display text-xs font-black text-cyan-100">
        {number}
      </span>
      <div>
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{title}</h2>
        <p className="mt-2 max-w-3xl font-body text-sm leading-relaxed text-slate-300">{description}</p>
      </div>
    </div>
  );
}

function AngleDiagram({ mode, angle, label }: { mode: LabMode; angle: number; label: string }) {
  const radians = (angle * Math.PI) / 180;
  const cx = 210;
  const cy = 190;
  const radius = 105;
  const ex = cx + Math.cos(radians) * radius;
  const ey = cy - Math.sin(radians) * radius;
  const arcX = cx + Math.cos(radians / 2) * 34;
  const arcY = cy - Math.sin(radians / 2) * 34;

  return (
    <svg viewBox="0 0 420 300" role="img" aria-label={label} className="h-auto w-full">
      <defs>
        <linearGradient id="angle-plane" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#22d3ee" stopOpacity=".34" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity=".12" />
        </linearGradient>
        <filter id="angle-glow"><feGaussianBlur stdDeviation="3" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      {mode === "lines" && (
        <>
          <path d="M70 190H350" stroke="#67e8f9" strokeWidth="8" strokeLinecap="round" />
          <path d={`M${cx} ${cy}L${ex} ${ey}`} stroke="#fbbf24" strokeWidth="8" strokeLinecap="round" filter="url(#angle-glow)" />
          <path d={`M${cx + 34} ${cy} A34 34 0 0 0 ${arcX} ${arcY}`} fill="none" stroke="#fb7185" strokeWidth="4" />
        </>
      )}
      {mode === "line-plane" && (
        <>
          <path d="M65 220L210 265L355 220L210 175Z" fill="url(#angle-plane)" stroke="#67e8f9" strokeWidth="3" />
          <path d={`M${cx} ${cy}L${ex} ${ey}`} stroke="#fbbf24" strokeWidth="8" strokeLinecap="round" filter="url(#angle-glow)" />
          <path d={`M${cx} ${cy}L${ex} ${cy}`} stroke="#67e8f9" strokeWidth="7" strokeLinecap="round" strokeDasharray="9 6" />
          <path d={`M${ex} ${cy}L${ex} ${ey}`} stroke="#fb7185" strokeWidth="5" strokeDasharray="7 5" />
          <path d={`M${cx + 38} ${cy} A38 38 0 0 0 ${cx + 38 * Math.cos(radians)} ${cy - 38 * Math.sin(radians)}`} fill="none" stroke="#fb7185" strokeWidth="4" />
        </>
      )}
      {mode === "planes" && (
        <>
          <path d="M55 220L210 267L365 220L210 173Z" fill="url(#angle-plane)" stroke="#67e8f9" strokeWidth="3" />
          <path d="M210 40L330 98L210 154L90 98Z" fill="#fb7185" fillOpacity=".18" stroke="#fb7185" strokeWidth="3" />
          <path d="M90 98L210 154L330 98" fill="none" stroke="#fbbf24" strokeWidth="7" strokeLinecap="round" />
          <path d={`M${cx} ${cy}L${cx + Math.cos(radians) * 95} ${cy - Math.sin(radians) * 95}`} stroke="#a78bfa" strokeWidth="8" strokeLinecap="round" filter="url(#angle-glow)" />
          <path d={`M${cx} ${cy}L${cx + 95} ${cy}`} stroke="#fbbf24" strokeWidth="8" strokeLinecap="round" />
          <path d={`M${cx + 34} ${cy} A34 34 0 0 0 ${cx + 34 * Math.cos(radians)} ${cy - 34 * Math.sin(radians)}`} fill="none" stroke="#fb7185" strokeWidth="4" />
        </>
      )}
      <circle cx={cx} cy={cy} r="7" fill="#fff" />
      <text x="60" y="35" fill="#e2e8f0" fontSize="12" fontWeight="800">{mode === "lines" ? "ℓ" : mode === "line-plane" ? "g" : "α"}</text>
      <text x={Math.min(ex + 12, 370)} y={Math.max(ey - 10, 25)} fill="#fbbf24" fontSize="14" fontWeight="900">{angle}°</text>
      <text x="210" y="292" textAnchor="middle" fill="#94a3b8" fontSize="11">{mode === "lines" ? "dua arah garis" : mode === "line-plane" ? "garis, proyeksi, dan bidang" : "penampang tegak lurus garis perpotongan"}</text>
    </svg>
  );
}

function Callout({ title, children, tone = "cyan" }: { title: string; children: ReactNode; tone?: "cyan" | "amber" | "violet" }) {
  const styles = {
    cyan: "border-cyan-200/20 bg-cyan-300/[.06]",
    amber: "border-amber-200/20 bg-amber-300/[.07]",
    violet: "border-violet-200/20 bg-violet-300/[.07]",
  };
  return (
    <aside className={`rounded-2xl border p-4 ${styles[tone]}`}>
      <h3 className="font-display text-sm font-extrabold text-white">{title}</h3>
      <div className="mt-2 font-body text-sm leading-relaxed text-slate-200">{children}</div>
    </aside>
  );
}

const SmaSudutBangunRuangPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [mode, setMode] = useState<LabMode>("lines");
  const [angle, setAngle] = useState(45);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      setAngle((current) => (current >= 90 ? 15 : current + 5));
    }, 450);
    return () => window.clearInterval(interval);
  }, [playing]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes angle-enter { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        .angle-enter { animation:angle-enter .55s cubic-bezier(.2,.7,.2,1) both; }
        @media (prefers-reduced-motion: reduce) { *,*::before,*::after { animation-duration:.01ms !important; } }
      `}</style>
      <PageNavigation />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-7 sm:pt-12 lg:px-10">
        <header className="angle-enter relative mb-10 overflow-hidden rounded-[2rem] border border-cyan-100/15 bg-[linear-gradient(125deg,rgba(15,36,63,.97),rgba(16,22,43,.96)_58%,rgba(54,37,71,.9))] px-5 py-7 shadow-2xl shadow-black/25 sm:px-9 sm:py-10">
          <div className="relative grid items-center gap-7 md:grid-cols-[1.08fr_.92fr]">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-cyan-200/25 bg-cyan-200/[.08] px-3 py-1.5 font-body text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">{t.subject}</span>
                <span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 font-body text-[10px] font-bold uppercase tracking-[.16em] text-slate-200">{t.topic}</span>
              </div>
              <p className="mb-2 font-body text-xs font-bold uppercase tracking-[.24em] text-amber-200">{t.heroKicker}</p>
              <h1 className="max-w-2xl font-display text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">{t.greeting}</h1>
              <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-slate-200 sm:text-lg">{t.heroDescription}</p>
            </div>
            <div className="mx-auto w-full max-w-md rounded-[1.75rem] border border-white/10 bg-[#091528]/75 p-3">
              <AngleDiagram mode="line-plane" angle={angle} label={t.lab.aria} />
            </div>
          </div>
        </header>

        <nav className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label={t.topic}>
          {t.itinerary.map((item, index) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-[#101b2d]/75 px-3 py-3 text-center">
              <span className="mr-2 font-mono text-xs text-cyan-200">{String(index + 1).padStart(2, "0")}</span>
              <span className="font-body text-xs font-bold text-slate-200">{item}</span>
            </div>
          ))}
        </nav>

        <div className="space-y-14">
          <section>
            <SectionHeading number="01" title={t.projection.title} description={t.projection.description} />
            <div className="grid gap-4 md:grid-cols-[1.05fr_.95fr]">
              <div className="rounded-3xl border border-cyan-200/15 bg-[#091528]/90 p-3">
                <AngleDiagram mode="line-plane" angle={angle} label={t.lab.aria} />
              </div>
              <div className="space-y-3">
                <ol className="space-y-3">
                  {t.projection.statements.map((item, index) => (
                    <li key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-[#101b2d]/90 p-4 font-body text-sm leading-relaxed text-slate-200">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-cyan-300/15 font-display text-xs font-black text-cyan-100">{index + 1}</span>{item}
                    </li>
                  ))}
                </ol>
                <Formula math="\theta=\angle(g,\operatorname{proj}_{\alpha}g)" label={t.projection.formulaLabel} />
                <Callout title={t.projection.noteTitle}>{t.projection.note}</Callout>
              </div>
            </div>
          </section>

          <section>
            <SectionHeading number="02" title={t.lines.title} description={t.lines.description} />
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5">
                <AngleDiagram mode="lines" angle={angle} label={t.lab.aria} />
                <h3 className="font-display text-lg font-extrabold text-cyan-100">{t.lines.intersectTitle}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-slate-200">{t.lines.intersect}</p>
              </article>
              <article className="rounded-3xl border border-violet-200/20 bg-violet-300/[.06] p-5">
                <svg viewBox="0 0 420 280" role="img" aria-label={t.lab.aria} className="h-auto w-full">
                  <path d="M55 205L200 250L365 205L220 160Z" fill="#22d3ee" fillOpacity=".12" stroke="#67e8f9" strokeWidth="3" />
                  <path d="M80 195L295 70" stroke="#fbbf24" strokeWidth="8" strokeLinecap="round" />
                  <path d="M215 170L340 235" stroke="#c4b5fd" strokeWidth="8" strokeLinecap="round" />
                  <path d="M80 195L215 170" stroke="#fb7185" strokeWidth="5" strokeDasharray="8 6" />
                  <circle cx="215" cy="170" r="7" fill="#fff" />
                  <text x="82" y="185" fill="#fbbf24" fontSize="14" fontWeight="800">ℓ</text>
                  <text x="335" y="254" fill="#c4b5fd" fontSize="14" fontWeight="800">m</text>
                  <text x="205" y="157" fill="#fff" fontSize="12" fontWeight="800">O</text>
                </svg>
                <h3 className="font-display text-lg font-extrabold text-violet-100">{t.lines.skewTitle}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-slate-200">{t.lines.skew}</p>
              </article>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto]">
              <Formula math="\cos\theta=\frac{|\mathbf u\cdot\mathbf v|}{\|\mathbf u\|\,\|\mathbf v\|}" label={t.lines.formulaLabel} />
              <Callout title={t.lines.noteTitle} tone="amber">{t.lines.note}</Callout>
            </div>
          </section>

          <section>
            <SectionHeading number="03" title={t.linePlane.title} description={t.linePlane.description} />
            <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
              <div className="rounded-3xl border border-amber-200/15 bg-amber-300/[.05] p-3">
                <AngleDiagram mode="line-plane" angle={angle} label={t.lab.aria} />
              </div>
              <div className="space-y-3">
                <ol className="space-y-3">
                  {t.linePlane.steps.map((item, index) => (
                    <li key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-[#101b2d]/90 p-4 font-body text-sm leading-relaxed text-slate-200">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-amber-300/15 font-display text-xs font-black text-amber-100">{index + 1}</span>{item}
                    </li>
                  ))}
                </ol>
                <Formula math="\sin\theta=\frac{h}{L}" label={t.linePlane.formulaLabel} />
                <Callout title={t.linePlane.noteTitle} tone="amber">{t.linePlane.note}</Callout>
              </div>
            </div>
          </section>

          <section>
            <SectionHeading number="04" title={t.planes.title} description={t.planes.description} />
            <div className="grid gap-4 md:grid-cols-[1.05fr_.95fr]">
              <div className="rounded-3xl border border-violet-200/15 bg-[#091528]/90 p-3">
                <AngleDiagram mode="planes" angle={angle} label={t.lab.aria} />
              </div>
              <div className="space-y-3">
                <ol className="space-y-3">
                  {t.planes.steps.map((item, index) => (
                    <li key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-[#101b2d]/90 p-4 font-body text-sm leading-relaxed text-slate-200">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-violet-300/15 font-display text-xs font-black text-violet-100">{index + 1}</span>{item}
                    </li>
                  ))}
                </ol>
                <Formula math="\theta=\angle(\ell,m),\quad \ell\subset U,\ m\subset V,\ \ell,m\perp(U\cap V)" label={t.planes.formulaLabel} />
                <Callout title={t.planes.noteTitle} tone="violet">{t.planes.note}</Callout>
              </div>
            </div>
          </section>

          <section>
            <SectionHeading number="05" title={t.lab.title} description={t.lab.description} />
            <div className="grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
              <div className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
                <div className="flex flex-wrap gap-2">
                  {([
                    ["lines", t.lab.lines],
                    ["line-plane", t.lab.linePlane],
                    ["planes", t.lab.planes],
                  ] as const).map(([key, label]) => (
                    <button
                      type="button"
                      key={key}
                      onClick={() => { playPopSound(); setMode(key); }}
                      aria-pressed={mode === key}
                      className={`rounded-full border px-3 py-2 font-body text-xs font-bold transition ${mode === key ? "border-cyan-200 bg-cyan-300/20 text-cyan-100" : "border-white/10 bg-white/[.04] text-slate-300 hover:border-cyan-200/40"}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <label className="mt-6 block">
                  <span className="font-body text-xs font-bold uppercase tracking-[.16em] text-slate-300">{t.lab.slider}: {angle}°</span>
                  <input type="range" min="0" max="90" value={angle} onChange={(event) => setAngle(Number(event.target.value))} className="mt-3 w-full accent-cyan-300" />
                </label>
                <button
                  type="button"
                  onClick={() => setPlaying((current) => !current)}
                  aria-pressed={playing}
                  className="mt-5 rounded-xl border border-amber-200/25 bg-amber-300/10 px-4 py-2 font-body text-xs font-black text-amber-100 transition hover:bg-amber-300/20"
                >
                  {playing ? t.lab.pause : t.lab.play}
                </button>
                <div className="mt-5 rounded-2xl border border-amber-200/15 bg-amber-300/[.07] p-4">
                  <p className="text-[10px] font-black uppercase tracking-[.18em] text-amber-200">{t.lab.current}</p>
                  <p className="mt-2 font-display text-3xl font-black text-white">{angle}°</p>
                </div>
              </div>
              <div className="rounded-3xl border border-cyan-200/15 bg-[#091528]/90 p-3">
                <AngleDiagram mode={mode} angle={angle} label={t.lab.aria} />
              </div>
            </div>
          </section>

          <section>
            <SectionHeading number="06" title={t.examples.title} description={t.examples.description} />
            <div className="grid gap-4 desktop:grid-cols-3 phone-land:grid-cols-2">
              {([
                ["easy", "emerald"],
                ["medium", "cyan"],
                ["hard", "rose"],
              ] as const).map(([key, tone], index) => {
                const example = t.examples[key];
                const colors = {
                  emerald: "border-emerald-200/20 bg-emerald-300/[.06]",
                  cyan: "border-cyan-200/20 bg-cyan-300/[.06]",
                  rose: "border-rose-200/20 bg-rose-300/[.06]",
                };
                return (
                  <article key={key} className={`overflow-hidden rounded-3xl border ${colors[tone]}`}>
                    <div className="border-b border-white/10 px-5 py-4">
                      <p className="text-[10px] font-black uppercase tracking-[.18em] text-slate-400">{index === 0 ? "01" : index === 1 ? "02" : "03"} · {example.title}</p>
                    </div>
                    <div className="space-y-4 p-5">
                      <p className="font-body text-sm leading-relaxed text-slate-100">{example.question}</p>
                      <ol className="space-y-2">
                        {example.steps.map((step, stepIndex) => (
                          <li key={step} className="flex gap-3 font-body text-sm leading-relaxed text-slate-200">
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[.05] text-[10px] font-black">{stepIndex + 1}</span>{step}
                          </li>
                        ))}
                      </ol>
                      <Formula math={example.result} />
                      <p className="rounded-xl border border-emerald-200/15 bg-emerald-300/[.07] p-3 font-body text-sm font-bold text-emerald-100">{example.answer}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="rounded-[2rem] border border-cyan-200/15 bg-[linear-gradient(135deg,rgba(9,79,100,.2),rgba(16,24,43,.94))] p-5 sm:p-7">
            <div className="mb-4 flex items-center gap-2 text-amber-200">
              <Sparkles className="h-4 w-4" /><p className="font-body text-xs font-black uppercase tracking-[.2em]">{t.tips.title}</p>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">{t.tips.heading}</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {t.tips.items.map(([title, detail]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-[#0b1424]/75 p-4">
                  <p className="font-display text-sm font-extrabold text-cyan-100">{title}</p>
                  <p className="mt-1 font-body text-xs leading-relaxed text-slate-300">{detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-amber-200/15 bg-amber-300/[.07] p-4">
              <Target className="h-5 w-5 shrink-0 text-amber-200" />
              <p className="font-body text-sm leading-relaxed text-amber-50">{t.tips.closing}</p>
              <ArrowRight className="ml-auto hidden h-5 w-5 text-amber-200 sm:block" />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

function Formula({ math, label }: { math: string; label?: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-cyan-200/15 bg-[#071326]/90 px-4 py-3 text-center text-cyan-100">
      {label && <p className="mb-2 text-left font-body text-[10px] font-black uppercase tracking-[.2em] text-cyan-100/60">{label}</p>}
      <BlockMath math={math} />
    </div>
  );
}

export default SmaSudutBangunRuangPage;
