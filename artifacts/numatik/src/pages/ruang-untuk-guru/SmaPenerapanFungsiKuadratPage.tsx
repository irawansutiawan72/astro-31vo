import { useState } from "react";
import { Check, Lightbulb, Pause, Play, Sparkles } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

const id = {
  title: "Penerapan Fungsi Kuadrat",
  subtitle: "SMA · Fungsi Kuadrat · Penerapan Fungsi Kuadrat",
  greeting: "Hai, Sobat Numatik!",
  intro: "Fungsi kuadrat bukan cuma persamaan di buku—parabola bisa membantu kita memperkirakan tinggi lintasan, merancang luas maksimum, dan memodelkan bentuk lengkung. Kuncinya: ubah informasi cerita menjadi fungsi, lalu tafsirkan hasilnya sesuai situasi.",
  summaryTitle: "Ringkasan Intisari",
  summary: "Dalam masalah kontekstual, tentukan variabel dan batasnya, bentuk fungsi kuadrat dari hubungan yang diberikan, kemudian cari titik yang dibutuhkan. Titik puncak memberi nilai maksimum atau minimum, sementara akar dan nilai fungsi membantu menjawab pertanyaan tentang waktu, ukuran, atau posisi.",
  modelTitle: "Dari cerita ke model matematika",
  modelSteps: [
    "Tentukan besaran yang berubah dan nyatakan variabel beserta satuannya.",
    "Ubah hubungan dalam cerita menjadi persamaan atau fungsi kuadrat.",
    "Perhatikan batas yang masuk akal dalam konteks, seperti waktu tidak negatif atau ukuran yang masih mungkin dibuat.",
    "Gunakan akar, titik puncak, atau nilai fungsi sesuai pertanyaan.",
    "Tulis kesimpulan dengan satuan dan makna yang sesuai cerita, lalu periksa kewajarannya.",
  ],
  contextsTitle: "Parabola di sekitar kita",
  motionTitle: "Lintasan benda",
  motionText: "Ketinggian benda yang dilempar ke atas sering dimodelkan dengan fungsi kuadrat terhadap waktu. Titik puncak menyatakan ketinggian tertinggi dan kapan benda mencapainya.",
  areaTitle: "Luas dengan bahan terbatas",
  areaText: "Jika bahan hanya dipakai untuk beberapa sisi, hubungan panjang dan lebar membentuk kendala. Fungsi luasnya dapat memiliki nilai maksimum.",
  archTitle: "Bentuk lengkung",
  archText: "Tiga titik pengukuran pada lengkungan dapat digunakan untuk menentukan fungsi kuadrat, kemudian titik puncaknya memberi tinggi maksimum.",
  interactiveTitle: "Simulator Kebun Berpagar",
  interactiveIntro: "Bayangkan satu sisi kebun menempel pada dinding, jadi pagar hanya dibutuhkan untuk tiga sisi. Atur panjang pagar dan lebar kebun; diagram, luas, dan grafik akan ikut berubah.",
  fenceLabel: "Panjang pagar untuk tiga sisi",
  widthLabel: "Lebar kebun",
  lengthLabel: "Panjang kebun",
  currentAreaLabel: "Luas saat ini",
  bestWidthLabel: "Lebar untuk luas maksimum",
  maxAreaLabel: "Luas maksimum",
  wallLabel: "Dinding",
  gardenAria: "Diagram kebun persegi panjang yang menempel pada dinding dan memakai pagar di tiga sisi.",
  graphAria: "Grafik luas kebun sebagai fungsi lebar, dengan titik lebar saat ini dan luas maksimum.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Bertahap",
  question: "Soal",
  solution: "Pembahasan",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  prompts: [
    "Ketinggian bola dalam meter setelah waktu dalam detik dimodelkan oleh fungsi berikut. Tentukan waktu saat bola mencapai ketinggian maksimum dan tinggi tersebut.",
    "Sebanyak empat puluh meter pagar akan membatasi kebun persegi panjang pada tiga sisi; sisi keempat menempel pada dinding. Tentukan ukuran agar luas kebun maksimum.",
    "Posisi mendatar dan ketinggian lengkungan jembatan diukur dalam meter. Lengkungan melewati tiga titik berikut; tentukan model fungsi kuadrat serta posisi dan tinggi maksimumnya.",
  ],
  stepTexts: [
    ["Gunakan waktu sebagai variabel dan baca model ketinggian.", "Tentukan waktu di titik puncak dengan rumus absis puncak.", "Substitusikan waktu tersebut ke fungsi untuk menemukan ketinggian.", "Periksa arah buka agar nilai di puncak memang maksimum."],
    ["Misalkan lebar kebun sebagai variabel.", "Gunakan seluruh pagar untuk menulis hubungan panjang dan lebar.", "Bentuk fungsi luas dan tentukan batas lebar yang mungkin.", "Cari lebar pada titik puncak fungsi luas.", "Temukan panjang dan luas maksimum, lalu cek kembali jumlah pagar."],
    ["Misalkan ketinggian lengkungan sebagai fungsi posisi mendatar.", "Substitusikan titik pertama untuk menentukan konstanta.", "Gunakan dua titik lainnya untuk membentuk persamaan koefisien.", "Selesaikan sistem persamaan untuk memperoleh model.", "Cari absis dan ordinat titik puncak.", "Tafsirkan titik puncak sebagai posisi dan tinggi maksimum lengkungan."],
  ],
  conclusions: [
    "Bola mencapai tinggi maksimum dua puluh satu meter setelah dua detik.",
    "Ukuran optimalnya adalah lebar sepuluh meter dan panjang dua puluh meter, dengan luas maksimum dua ratus meter persegi.",
    "Lengkungan mencapai tinggi maksimum sembilan setengah meter pada posisi mendatar tiga meter.",
  ],
  tipsTitle: "Tips & trik",
  tips: [
    "Tentukan arti variabel dan satuannya sebelum membuat persamaan.",
    "Batas konteks tetap berlaku; jangan mengambil akar atau titik puncak di luar situasi soal.",
    "Untuk masalah maksimum atau minimum, cek tanda koefisien kuadrat dan posisi titik puncak.",
    "Gunakan satuan yang konsisten, terutama saat mengalikan panjang dan luas.",
    "Akhiri dengan kalimat yang menjawab pertanyaan, bukan hanya menuliskan angka.",
  ],
  closing: "Asyik! Kamu sudah melihat bagaimana fungsi kuadrat membantu mengambil keputusan nyata. Selalu hubungkan hasil hitung dengan cerita dan batas yang berlaku, ya!",
};

type T = typeof id;

const en: T = {
  title: "Applications of Quadratic Functions",
  subtitle: "High School · Quadratic Functions · Applications",
  greeting: "Hi, Numatik friends!",
  intro: "Quadratic functions are more than equations on a page—a parabola can help estimate a trajectory's height, design a maximum area, or model a curved shape. The key is to turn the story into a function, then interpret the result in context.",
  summaryTitle: "Key Idea",
  summary: "For a contextual problem, define the variable and its limits, build a quadratic function from the given relationships, and find the required point. The vertex gives a maximum or minimum, while roots and function values can answer questions about time, size, or position.",
  modelTitle: "From a situation to a mathematical model",
  modelSteps: [
    "Identify the changing quantity and state the variable with its units.",
    "Translate the relationships in the situation into a quadratic equation or function.",
    "Respect realistic limits, such as nonnegative time or dimensions that can actually be built.",
    "Use roots, the vertex, or a function value according to the question.",
    "State the conclusion with suitable units and meaning, then check whether it makes sense.",
  ],
  contextsTitle: "Parabolas around us",
  motionTitle: "An object's path",
  motionText: "The height of an object thrown upward is often modelled by a quadratic function of time. Its vertex gives the greatest height and when it is reached.",
  areaTitle: "Area with limited material",
  areaText: "When material is used for only some sides, the relationship between length and width creates a constraint. The resulting area function may have a maximum.",
  archTitle: "A curved structure",
  archText: "Three measured points on a curved arch can determine a quadratic function; its vertex then gives the maximum height.",
  interactiveTitle: "Fenced Garden Simulator",
  interactiveIntro: "Imagine one side of a garden against a wall, so fencing is needed on only three sides. Adjust the fence length and garden width; the diagram, area, and graph update together.",
  fenceLabel: "Fence length for three sides",
  widthLabel: "Garden width",
  lengthLabel: "Garden length",
  currentAreaLabel: "Current area",
  bestWidthLabel: "Width for maximum area",
  maxAreaLabel: "Maximum area",
  wallLabel: "Wall",
  gardenAria: "A rectangular garden against a wall, fenced along three sides.",
  graphAria: "A graph of garden area against width, showing the current width and the maximum area.",
  animate: "Play animation",
  pause: "Pause animation",
  examplesTitle: "Worked Examples",
  question: "Question",
  solution: "Working",
  result: "Conclusion",
  difficulty: ["Easy", "Medium", "Hard"],
  prompts: [
    "A ball's height in metres after a time in seconds is modelled by the following function. Find when it reaches its maximum height and determine that height.",
    "Forty metres of fencing will enclose three sides of a rectangular garden; the fourth side lies against a wall. Find the dimensions that maximize the area.",
    "The horizontal position and height of a bridge arch are measured in metres. The arch passes through the following three points; find its quadratic model and maximum position and height.",
  ],
  stepTexts: [
    ["Use time as the variable and read the height model.", "Find the time at the vertex using its horizontal-coordinate formula.", "Substitute that time into the function to find the height.", "Check the opening direction to confirm the vertex is a maximum."],
    ["Let the garden's width be the variable.", "Use all the fencing to relate the length and width.", "Form the area function and determine the feasible width range.", "Find the width at the vertex of the area function.", "Calculate the length and maximum area, then verify the fencing total."],
    ["Represent the arch's height as a function of its horizontal position.", "Substitute the first point to determine the constant.", "Use the other two points to form equations for the coefficients.", "Solve the system to obtain the model.", "Find the vertex's horizontal and vertical coordinates.", "Interpret the vertex as the arch's position and maximum height."],
  ],
  conclusions: [
    "The ball reaches a maximum height of twenty-one metres after two seconds.",
    "The optimal dimensions are a width of ten metres and a length of twenty metres, giving a maximum area of two hundred square metres.",
    "The arch reaches a maximum height of nine and a half metres at a horizontal position of three metres.",
  ],
  tipsTitle: "Tips & tricks",
  tips: [
    "Define what the variable means and include its units before forming an equation.",
    "Context limits still apply; do not use a root or vertex outside the situation's domain.",
    "For a maximum or minimum, check the quadratic coefficient's sign and the vertex.",
    "Keep units consistent, especially when multiplying lengths to find area.",
    "Finish with a sentence that answers the question, not just a number.",
  ],
  closing: "Great! You have seen how quadratic functions can support real decisions. Always connect your calculation to the story and its constraints!",
};

const msMY: T = {
  title: "Aplikasi Fungsi Kuadratik",
  subtitle: "Sekolah Menengah · Fungsi Kuadratik · Aplikasi",
  greeting: "Hai, Sobat Numatik!",
  intro: "Fungsi kuadratik bukan sekadar persamaan dalam buku—parabola boleh membantu menganggarkan ketinggian lintasan, mereka bentuk luas maksimum atau memodelkan bentuk melengkung. Kuncinya ialah menukar cerita kepada fungsi, kemudian mentafsir hasil mengikut situasi.",
  summaryTitle: "Inti Pati",
  summary: "Dalam masalah kontekstual, tentukan pemboleh ubah dan hadnya, bina fungsi kuadratik daripada hubungan yang diberi, kemudian cari nilai yang diperlukan. Titik puncak memberikan nilai maksimum atau minimum, manakala punca dan nilai fungsi membantu menjawab soalan tentang masa, saiz atau kedudukan.",
  modelTitle: "Daripada situasi kepada model matematik",
  modelSteps: [
    "Kenal pasti kuantiti yang berubah dan nyatakan pemboleh ubah berserta unitnya.",
    "Tukarkan hubungan dalam situasi kepada persamaan atau fungsi kuadratik.",
    "Perhatikan had yang munasabah, seperti masa tidak negatif atau ukuran yang boleh dibina.",
    "Gunakan punca, titik puncak atau nilai fungsi mengikut soalan.",
    "Nyatakan kesimpulan dengan unit dan makna yang sesuai, kemudian semak kewajarannya.",
  ],
  contextsTitle: "Parabola di sekeliling kita",
  motionTitle: "Lintasan objek",
  motionText: "Ketinggian objek yang dilontar ke atas sering dimodelkan dengan fungsi kuadratik terhadap masa. Titik puncaknya menunjukkan ketinggian maksimum dan masa objek mencapainya.",
  areaTitle: "Luas dengan bahan terhad",
  areaText: "Jika bahan hanya digunakan untuk beberapa sisi, hubungan antara panjang dan lebar membentuk kekangan. Fungsi luas yang terhasil mungkin mempunyai nilai maksimum.",
  archTitle: "Bentuk lengkungan",
  archText: "Tiga titik ukuran pada lengkungan boleh digunakan untuk menentukan fungsi kuadratik; titik puncaknya memberikan ketinggian maksimum.",
  interactiveTitle: "Simulator Kebun Berpagar",
  interactiveIntro: "Bayangkan satu sisi kebun bersandar pada dinding, jadi pagar hanya diperlukan pada tiga sisi. Ubah panjang pagar dan lebar kebun; rajah, luas dan graf akan berubah bersama.",
  fenceLabel: "Panjang pagar untuk tiga sisi",
  widthLabel: "Lebar kebun",
  lengthLabel: "Panjang kebun",
  currentAreaLabel: "Luas semasa",
  bestWidthLabel: "Lebar untuk luas maksimum",
  maxAreaLabel: "Luas maksimum",
  wallLabel: "Dinding",
  gardenAria: "Rajah kebun segi empat tepat bersandar pada dinding dan berpagar pada tiga sisi.",
  graphAria: "Graf luas kebun mengikut lebar, dengan tanda lebar semasa dan luas maksimum.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Berperingkat",
  question: "Soalan",
  solution: "Langkah penyelesaian",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  prompts: [
    "Ketinggian bola dalam meter selepas masa dalam saat dimodelkan oleh fungsi berikut. Cari masa bola mencapai ketinggian maksimum dan tentukan ketinggian itu.",
    "Empat puluh meter pagar digunakan untuk mengelilingi tiga sisi kebun segi empat tepat; sisi keempat bersandar pada dinding. Cari ukuran yang memaksimumkan luas.",
    "Kedudukan mengufuk dan ketinggian lengkungan jambatan diukur dalam meter. Lengkungan melalui tiga titik berikut; cari model fungsi kuadratik serta kedudukan dan ketinggian maksimumnya.",
  ],
  stepTexts: [
    ["Gunakan masa sebagai pemboleh ubah dan baca model ketinggian.", "Cari masa pada titik puncak menggunakan rumus koordinat mengufuk.", "Gantikan masa itu ke dalam fungsi untuk mendapatkan ketinggian.", "Semak arah buka untuk memastikan titik puncak ialah maksimum."],
    ["Jadikan lebar kebun sebagai pemboleh ubah.", "Gunakan semua pagar untuk menghubungkan panjang dengan lebar.", "Bina fungsi luas dan tentukan julat lebar yang mungkin.", "Cari lebar pada titik puncak fungsi luas.", "Hitung panjang dan luas maksimum, kemudian semak jumlah pagar."],
    ["Wakilkan ketinggian lengkungan sebagai fungsi kedudukan mengufuk.", "Gantikan titik pertama untuk menentukan pemalar.", "Gunakan dua titik lain untuk membentuk persamaan pekali.", "Selesaikan sistem untuk mendapatkan model.", "Cari koordinat mengufuk dan tegak titik puncak.", "Tafsir titik puncak sebagai kedudukan dan ketinggian maksimum lengkungan."],
  ],
  conclusions: [
    "Bola mencapai ketinggian maksimum dua puluh satu meter selepas dua saat.",
    "Ukuran optimum ialah lebar sepuluh meter dan panjang dua puluh meter, dengan luas maksimum dua ratus meter persegi.",
    "Lengkungan mencapai ketinggian maksimum sembilan setengah meter pada kedudukan mengufuk tiga meter.",
  ],
  tipsTitle: "Petua & helah",
  tips: [
    "Tentukan maksud pemboleh ubah dan unitnya sebelum membina persamaan.",
    "Had konteks tetap terpakai; jangan gunakan punca atau titik puncak di luar situasi.",
    "Untuk maksimum atau minimum, semak tanda pekali kuadratik dan kedudukan titik puncak.",
    "Gunakan unit yang konsisten, terutamanya apabila mendarab panjang untuk mendapatkan luas.",
    "Akhiri dengan ayat yang menjawab soalan, bukan sekadar menulis nombor.",
  ],
  closing: "Hebat! Kamu sudah melihat bagaimana fungsi kuadratik membantu membuat keputusan dalam kehidupan sebenar. Sentiasa kaitkan pengiraan dengan cerita dan batas yang terlibat!",
};

const ja: T = {
  title: "二次関数の活用",
  subtitle: "高校 · 二次関数 · 二次関数の活用",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "二次関数は教科書の式だけではありません。放物線を使うと、物体の高さ、最大の面積、曲線の形などを調べられます。状況を関数に表し、答えを場面に合わせて解釈することが大切です。",
  summaryTitle: "要点",
  summary: "文章題では、変数とその範囲を決め、与えられた関係から二次関数を作り、必要な値を求めます。頂点から最大値または最小値が分かり、解や関数値から時間・大きさ・位置に関する問いに答えられます。",
  modelTitle: "状況から数学モデルへ",
  modelSteps: [
    "変化する量を見つけ、変数と単位を定めます。",
    "状況にある関係を二次方程式または二次関数に表します。",
    "時間が負にならない、実際に作れる大きさに限るなど、現実的な範囲を考えます。",
    "問いに合わせて解、頂点、関数値を使います。",
    "単位と意味を添えて答え、状況に合うか確認します。",
  ],
  contextsTitle: "身近な放物線",
  motionTitle: "物体の軌道",
  motionText: "上に投げた物体の高さは、時間の二次関数で表せることがあります。頂点から最高点の高さと到達時刻が分かります。",
  areaTitle: "限られた材料で作る面積",
  areaText: "一部の辺だけに材料を使うと、長さと幅の間に条件ができます。その面積を表す関数には最大値がある場合があります。",
  archTitle: "曲線の形",
  archText: "曲線上の三点を測れば二次関数を決められ、頂点から最高の位置と高さが分かります。",
  interactiveTitle: "囲い庭シミュレーター",
  interactiveIntro: "庭の一辺が壁に沿い、残り三辺だけに柵を使う場面を考えます。柵の長さと庭の幅を調整すると、図、面積、グラフが連動します。",
  fenceLabel: "三辺分の柵の長さ",
  widthLabel: "庭の幅",
  lengthLabel: "庭の長さ",
  currentAreaLabel: "現在の面積",
  bestWidthLabel: "最大面積となる幅",
  maxAreaLabel: "最大面積",
  wallLabel: "壁",
  gardenAria: "壁に沿った長方形の庭と、三辺を囲う柵の図です。",
  graphAria: "庭の面積と幅の関係を示すグラフで、現在の幅と最大面積の位置を示します。",
  animate: "アニメーション再生",
  pause: "アニメーション一時停止",
  examplesTitle: "段階別の例題",
  question: "問題",
  solution: "解き方",
  result: "結論",
  difficulty: ["基本", "標準", "発展"],
  prompts: [
    "ボールの高さ（メートル）は、時間（秒）の次の関数で表されます。最高点に達する時刻とその高さを求めましょう。",
    "40メートルの柵で長方形の庭の三辺を囲み、残りの一辺は壁に沿わせます。面積が最大になる寸法を求めましょう。",
    "橋のアーチの水平位置と高さはメートルで測ります。次の三点を通る二次関数のモデルと、最高点の位置・高さを求めましょう。",
  ],
  stepTexts: [
    ["時間を変数とし、高さのモデルを読み取ります。", "頂点の横座標の公式で時刻を求めます。", "その時刻を関数に代入して高さを求めます。", "開く向きを確認し、頂点が最大値であることを確かめます。"],
    ["庭の幅を変数にします。", "柵をすべて使う条件から長さと幅の関係を作ります。", "面積関数を作り、幅の範囲を決めます。", "面積関数の頂点から最適な幅を求めます。", "長さと最大面積を求め、柵の合計を確認します。"],
    ["アーチの高さを横位置の関数として表します。", "最初の点を代入して定数項を求めます。", "残り二点を使って係数の方程式を作ります。", "連立方程式を解いてモデルを決めます。", "頂点の横座標と縦座標を求めます。", "頂点をアーチの最高位置と最高の高さとして解釈します。"],
  ],
  conclusions: [
    "ボールは2秒後に最高点の高さ21メートルに達します。",
    "幅10メートル、長さ20メートルのとき面積が最大となり、200平方メートルです。",
    "アーチは横位置3メートルで最高点に達し、その高さは9.5メートルです。",
  ],
  tipsTitle: "ヒント",
  tips: [
    "式を作る前に、変数の意味と単位を決めましょう。",
    "状況の範囲を守り、問題の場面から外れた解や頂点を使わないようにします。",
    "最大・最小を求めるときは、二次の係数の符号と頂点を確認します。",
    "特に長さを掛けて面積を求めるときは、単位をそろえます。",
    "数値だけでなく、問いに答える文章で結論をまとめましょう。",
  ],
  closing: "よくできました！二次関数が現実の判断にも役立つことが分かりましたね。計算結果を状況や条件と結び付けて考えましょう！",
};

const zhCN: T = {
  title: "二次函数的应用",
  subtitle: "高中 · 二次函数 · 二次函数的应用",
  greeting: "嗨，Numatik伙伴们！",
  intro: "二次函数不只是课本上的式子。抛物线可以帮助我们估计运动高度、设计最大面积，或描述弯曲的形状。关键是把情境转化为函数，再结合实际解释结果。",
  summaryTitle: "核心要点",
  summary: "解决实际问题时，先定义变量及其范围，再根据已知关系建立二次函数，并求出问题所需的量。顶点给出最大值或最小值，根和函数值则能回答时间、尺寸或位置等问题。",
  modelTitle: "从情境建立数学模型",
  modelSteps: [
    "找出变化的量，并说明变量及其单位。",
    "把情境中的关系转化为二次方程或二次函数。",
    "考虑合理范围，例如时间不能为负，尺寸必须能够实际建造。",
    "根据问题使用根、顶点或函数值。",
    "用合适的单位和含义写出结论，并检查结果是否合理。",
  ],
  contextsTitle: "生活中的抛物线",
  motionTitle: "物体的运动轨迹",
  motionText: "向上抛出的物体，其高度常用时间的二次函数来描述。顶点表示最高高度以及到达的时刻。",
  areaTitle: "材料有限时的面积",
  areaText: "如果材料只用于部分边，长和宽之间会形成限制条件。由此得到的面积函数可能存在最大值。",
  archTitle: "弧形结构",
  archText: "测量弧形上的三个点可以确定二次函数，顶点则给出最高位置和高度。",
  interactiveTitle: "围栏花园模拟器",
  interactiveIntro: "设想花园的一边靠墙，因此只需围三边。调整围栏总长和花园宽度，示意图、面积和图像会同步变化。",
  fenceLabel: "三边围栏总长",
  widthLabel: "花园宽度",
  lengthLabel: "花园长度",
  currentAreaLabel: "当前面积",
  bestWidthLabel: "面积最大时的宽度",
  maxAreaLabel: "最大面积",
  wallLabel: "墙",
  gardenAria: "长方形花园靠墙的一侧不设围栏，另外三侧设有围栏。",
  graphAria: "花园面积随宽度变化的图像，并标出当前宽度和最大面积位置。",
  animate: "播放动画",
  pause: "暂停动画",
  examplesTitle: "分级例题",
  question: "题目",
  solution: "解题过程",
  result: "结论",
  difficulty: ["简单", "中等", "困难"],
  prompts: [
    "球的高度以米为单位，随时间（秒）的变化由下列函数表示。求它达到最高点的时刻和最高高度。",
    "用40米围栏围成长方形花园的三边，第四边靠墙。求使面积最大的尺寸。",
    "桥拱的水平位置和高度均以米为单位。桥拱经过以下三个点，求二次函数模型以及最高点的位置和高度。",
  ],
  stepTexts: [
    ["把时间作为变量，读出高度模型。", "用顶点横坐标公式求到达最高点的时间。", "把该时间代入函数求出高度。", "检查开口方向，确认顶点确实是最大值。"],
    ["设花园宽度为变量。", "利用围栏总长写出长和宽的关系。", "建立面积函数并确定宽度的可行范围。", "求面积函数顶点对应的宽度。", "求出长度和最大面积，并核对围栏总长。"],
    ["把桥拱高度表示为水平位置的函数。", "代入第一个点确定常数项。", "利用另外两个点建立系数方程。", "解方程组得到函数模型。", "求出顶点的横坐标和纵坐标。", "把顶点解释为桥拱最高点的位置和高度。"],
  ],
  conclusions: [
    "球在2秒后达到最高点，最高高度为21米。",
    "宽度为10米、长度为20米时面积最大，最大面积为200平方米。",
    "桥拱在水平位置3米处达到最高点，高度为9.5米。",
  ],
  tipsTitle: "技巧提示",
  tips: [
    "列式前先说明变量表示什么，并写出单位。",
    "实际范围始终有效；不要采用超出情境范围的根或顶点。",
    "求最大值或最小值时，检查二次项系数的符号和顶点位置。",
    "长度相乘求面积时，注意单位的一致性。",
    "最后用完整句子回答问题，不要只写一个数。",
  ],
  closing: "做得好！你已经看到二次函数如何帮助解决实际问题。记得把计算结果与情境和限制条件联系起来！",
};

const ru: T = {
  title: "Применение квадратичной функции",
  subtitle: "Старшая школа · Квадратичная функция · Применение",
  greeting: "Привет, друзья Numatik!",
  intro: "Квадратичная функция — это не только формула из учебника. Парабола помогает оценивать высоту траектории, находить наибольшую площадь и описывать изогнутые формы. Главное — составить функцию по условию и истолковать результат с учётом ситуации.",
  summaryTitle: "Главная идея",
  summary: "В практической задаче определите переменную и её допустимые значения, составьте квадратичную функцию по данным условиям и найдите нужную величину. Вершина задаёт максимум или минимум, а корни и значения функции помогают отвечать на вопросы о времени, размере или положении.",
  modelTitle: "От ситуации к математической модели",
  modelSteps: [
    "Определите изменяющуюся величину, переменную и её единицы.",
    "Запишите связи из условия в виде квадратного уравнения или функции.",
    "Учтите разумные ограничения: время неотрицательно, а размеры должны быть осуществимыми.",
    "Используйте корни, вершину или значение функции в зависимости от вопроса.",
    "Сформулируйте ответ с подходящими единицами и смыслом, затем проверьте его разумность.",
  ],
  contextsTitle: "Параболы вокруг нас",
  motionTitle: "Траектория предмета",
  motionText: "Высоту предмета, брошенного вверх, часто описывают квадратичной функцией времени. Вершина показывает наибольшую высоту и момент её достижения.",
  areaTitle: "Площадь при ограниченном количестве материала",
  areaText: "Если материал используется только для нескольких сторон, между длиной и шириной возникает ограничение. Функция площади может иметь максимум.",
  archTitle: "Изогнутая конструкция",
  archText: "По трём измеренным точкам дуги можно определить квадратичную функцию, а её вершина задаёт наибольшую высоту.",
  interactiveTitle: "Симулятор сада с ограждением",
  interactiveIntro: "Представьте сад, одна сторона которого примыкает к стене, поэтому ограждение нужно только для трёх сторон. Меняйте длину ограждения и ширину сада — схема, площадь и график обновятся.",
  fenceLabel: "Длина ограждения для трёх сторон",
  widthLabel: "Ширина сада",
  lengthLabel: "Длина сада",
  currentAreaLabel: "Текущая площадь",
  bestWidthLabel: "Ширина для наибольшей площади",
  maxAreaLabel: "Наибольшая площадь",
  wallLabel: "Стена",
  gardenAria: "Прямоугольный сад у стены с ограждением по трём сторонам.",
  graphAria: "График площади сада в зависимости от ширины с отметками текущей ширины и максимальной площади.",
  animate: "Запустить анимацию",
  pause: "Приостановить анимацию",
  examplesTitle: "Примеры по шагам",
  question: "Задача",
  solution: "Решение",
  result: "Вывод",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  prompts: [
    "Высота мяча в метрах после времени в секундах задаётся следующей функцией. Найдите момент достижения максимальной высоты и саму высоту.",
    "Из 40 метров ограждения нужно огородить три стороны прямоугольного сада; четвёртая сторона примыкает к стене. Найдите размеры, при которых площадь максимальна.",
    "Горизонтальное положение и высота арки моста измеряются в метрах. Арка проходит через три заданные точки; найдите квадратичную модель, положение и высоту наивысшей точки.",
  ],
  stepTexts: [
    ["Используйте время как переменную и запишите модель высоты.", "Найдите время вершины по формуле её абсциссы.", "Подставьте это время в функцию и вычислите высоту.", "Проверьте направление ветвей, чтобы убедиться, что в вершине максимум."],
    ["Обозначьте ширину сада переменной.", "По всей длине ограждения выразите связь длины и ширины.", "Составьте функцию площади и определите допустимый диапазон ширины.", "Найдите ширину в вершине функции площади.", "Вычислите длину и максимальную площадь, затем проверьте расход ограждения."],
    ["Представьте высоту арки как функцию горизонтального положения.", "Подставьте первую точку, чтобы найти свободный член.", "Используйте две другие точки и составьте уравнения для коэффициентов.", "Решите систему и получите модель.", "Найдите абсциссу и ординату вершины.", "Интерпретируйте вершину как положение и высоту наивысшей точки арки."],
  ],
  conclusions: [
    "Мяч достигает максимальной высоты 21 метр через 2 секунды.",
    "Оптимальные размеры — ширина 10 метров и длина 20 метров; максимальная площадь равна 200 квадратным метрам.",
    "Арка достигает высоты 9,5 метра в точке с горизонтальным положением 3 метра.",
  ],
  tipsTitle: "Советы и приёмы",
  tips: [
    "Перед составлением уравнения определите смысл переменной и укажите единицы.",
    "Ограничения ситуации важны: не используйте корень или вершину за пределами допустимой области.",
    "Для поиска максимума или минимума проверьте знак квадратичного коэффициента и положение вершины.",
    "Соблюдайте единицы измерения, особенно при умножении длин для вычисления площади.",
    "Завершите решение фразой, которая отвечает на вопрос, а не только числом.",
  ],
  closing: "Отлично! Вы увидели, как квадратичная функция помогает принимать практические решения. Всегда связывайте вычисления с условием и его ограничениями!",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const problemMath = [
  String.raw`h(t)=-5t^2+20t+1`,
  String.raw`L=40\,\mathrm{m},\quad 2x+y=40`,
  String.raw`P_1=(0,5),\quad P_2=(2,9),\quad P_3=(6,5)`,
];

const workedMath = [
  [
    String.raw`h(t)=-5t^2+20t+1,\qquad t\ge0`,
    String.raw`t_v=-\frac{20}{2(-5)}=2\,\mathrm{s}`,
    String.raw`h(2)=-5(2)^2+20(2)+1=21\,\mathrm{m}`,
    String.raw`a=-5<0`,
  ],
  [
    String.raw`2x+y=40\Rightarrow y=40-2x,\qquad 0<x<20`,
    String.raw`A(x)=xy=x(40-2x)=-2x^2+40x`,
    String.raw`x_v=-\frac{40}{2(-2)}=10\,\mathrm{m}`,
    String.raw`y=40-2(10)=20\,\mathrm{m},\quad A(10)=10(20)=200\,\mathrm{m}^2`,
    String.raw`2(10)+20=40\,\mathrm{m}`,
  ],
  [
    String.raw`h(x)=ax^2+bx+c`,
    String.raw`h(0)=5\Rightarrow c=5`,
    String.raw`h(2)=9\Rightarrow 4a+2b+5=9\Rightarrow 2a+b=2`,
    String.raw`h(6)=5\Rightarrow 36a+6b+5=5\Rightarrow 6a+b=0`,
    String.raw`\begin{aligned}2a+b&=2\\6a+b&=0\end{aligned}\Rightarrow a=-\frac12,\ b=3\Rightarrow h(x)=-\frac12x^2+3x+5`,
    String.raw`x_v=-\frac{3}{2(-\frac12)}=3\,\mathrm{m},\quad h(3)=\frac{19}{2}\,\mathrm{m}`,
  ],
];

const gardenLength = (fence: number, width: number) => fence - 2 * width;

const formatValue = (value: number, language: Language, digits = 2) => {
  const rounded = Number(value.toFixed(digits)).toString();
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

const GardenDiagram = ({ fence, width, length, t, playing }: { fence: number; width: number; length: number; t: T; playing: boolean }) => {
  const scale = 260 / fence;
  const rectWidth = length * scale;
  const rectHeight = width * scale;
  const x = 80;
  const y = 66;
  return (
    <svg viewBox="0 0 480 210" role="img" aria-label={t.gardenAria} className={`mx-auto block h-auto w-full max-w-xl ${playing ? "garden-playing" : ""}`}>
      <defs><linearGradient id="garden-area-fill" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#34d399" stopOpacity=".78" /><stop offset="1" stopColor="#22d3ee" stopOpacity=".5" /></linearGradient></defs>
      <text x="220" y="35" textAnchor="middle" fill="#fde68a" fontSize="14" fontWeight="700">{t.wallLabel}</text>
      <line x1={x} y1="48" x2={x + 320} y2="48" stroke="#fbbf24" strokeWidth="9" strokeLinecap="round" />
      <rect x={x} y={y} width={rectWidth} height={rectHeight} rx="4" fill="url(#garden-area-fill)" stroke="#67e8f9" strokeWidth="1.5" />
      <line className="garden-fence" x1={x} y1={y} x2={x} y2={y + rectHeight} stroke="#f472b6" strokeWidth="7" strokeLinecap="round" />
      <line className="garden-fence" x1={x} y1={y + rectHeight} x2={x + rectWidth} y2={y + rectHeight} stroke="#f472b6" strokeWidth="7" strokeLinecap="round" />
      <line className="garden-fence" x1={x + rectWidth} y1={y} x2={x + rectWidth} y2={y + rectHeight} stroke="#f472b6" strokeWidth="7" strokeLinecap="round" />
      <text x={x - 18} y={y + rectHeight / 2 + 5} fill="#fbcfe8" fontSize="14" fontWeight="700">x</text>
      <text x={x + rectWidth / 2} y={y + rectHeight + 22} textAnchor="middle" fill="#fbcfe8" fontSize="14" fontWeight="700">y</text>
    </svg>
  );
};

const GardenAreaGraph = ({ fence, width, t, playing }: { fence: number; width: number; t: T; playing: boolean }) => {
  const maxWidth = fence / 2;
  const optimalWidth = fence / 4;
  const maxArea = (fence * fence) / 8;
  const area = width * gardenLength(fence, width);
  const samples = Array.from({ length: 41 }, (_, index) => (maxWidth * index) / 40);
  const values = samples.map((x) => x * gardenLength(fence, x));
  const xPosition = (x: number) => 44 + (x / maxWidth) * 430;
  const yPosition = (y: number) => 154 - (y / maxArea) * 116;
  const path = samples.map((x, index) => `${index === 0 ? "M" : "L"}${xPosition(x).toFixed(1)} ${yPosition(values[index]).toFixed(1)}`).join(" ");

  return (
    <svg viewBox="0 0 520 190" role="img" aria-label={t.graphAria} className={`mx-auto block h-auto w-full max-w-xl ${playing ? "area-graph-playing" : ""}`}>
      <defs><linearGradient id="garden-area-curve" x1="0" x2="1"><stop stopColor="#22d3ee" /><stop offset=".55" stopColor="#a78bfa" /><stop offset="1" stopColor="#f472b6" /></linearGradient></defs>
      {[38, 96, 154].map((y) => <line key={y} x1="40" y1={y} x2="480" y2={y} stroke={y === 154 ? "#94a3b8" : "#334155"} strokeWidth={y === 154 ? "2" : "1"} strokeDasharray={y === 154 ? undefined : "3 6"} />)}
      <line x1="44" y1="24" x2="44" y2="160" stroke="#64748b" strokeWidth="1.5" />
      <path d={path} fill="none" stroke="url(#garden-area-curve)" strokeWidth="4" strokeLinecap="round" />
      <line x1={xPosition(optimalWidth)} y1={yPosition(maxArea)} x2={xPosition(optimalWidth)} y2="154" stroke="#f0abfc" strokeWidth="2" strokeDasharray="4 5" />
      <circle cx={xPosition(optimalWidth)} cy={yPosition(maxArea)} r="7" fill="#fde68a" stroke="#fff" strokeWidth="2" />
      <circle className="area-current-point" cx={xPosition(width)} cy={yPosition(area)} r="7" fill="#34d399" stroke="#fff" strokeWidth="2" />
      <text x="476" y="173" fill="#cbd5e1" fontSize="12">x</text>
      <text x="51" y="32" fill="#cbd5e1" fontSize="12">A</text>
    </svg>
  );
};

const SmaPenerapanFungsiKuadratPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [fence, setFence] = useState(40);
  const [width, setWidth] = useState(10);
  const [playing, setPlaying] = useState(false);
  const length = gardenLength(fence, width);
  const area = width * length;
  const optimalWidth = fence / 4;
  const maxArea = (fence * fence) / 8;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes garden-fence-glow{0%,100%{filter:drop-shadow(0 0 1px rgba(244,114,182,.15))}50%{filter:drop-shadow(0 0 8px rgba(244,114,182,.8))}}
        @keyframes area-current-pulse{0%,100%{r:7}50%{r:10}}
        .garden-playing .garden-fence{animation:garden-fence-glow 1.4s ease-in-out infinite}
        .area-graph-playing .area-current-point{transform-box:fill-box;transform-origin:center;animation:area-current-pulse 1.1s ease-in-out infinite}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;scroll-behavior:auto!important}}
      `}</style>
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/fungsi-kuadrat" />
      <main className="relative z-10 mx-auto w-full max-w-6xl space-y-8 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
        <header className="relative overflow-hidden rounded-[2rem] border border-emerald-200/20 bg-[linear-gradient(125deg,#08243a,#12352f_55%,#3b1d50)] px-5 py-8 shadow-2xl sm:px-9 sm:py-11">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-emerald-100/10" />
          <div className="relative">
            <div className="mb-5 inline-flex rounded-full border border-emerald-200/25 bg-emerald-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-emerald-100">{t.subtitle}</div>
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
              <EquationCard math={String.raw`x_v=-\frac{b}{2a},\qquad a<0\Rightarrow f_{\max}=f(x_v)`} tone="amber" />
            </div>
          </article>
          <article className="rounded-[2rem] border border-violet-300/20 bg-violet-300/[.055] p-5 sm:p-7">
            <h2 className="font-display text-xl font-black text-violet-100">{t.modelTitle}</h2>
            <ol className="mt-3 space-y-2">
              {t.modelSteps.map((step, index) => (
                <li key={step} className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/45 p-3 text-sm leading-6 text-slate-200">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-violet-300/15 font-black text-violet-100">{index + 1}</span>{step}
                </li>
              ))}
            </ol>
          </article>
        </section>

        <section className="grid gap-5 lg:grid-cols-3">
          <article className="rounded-[1.5rem] border border-sky-300/20 bg-sky-300/[.055] p-5">
            <h2 className="font-display text-lg font-black text-sky-100">{t.motionTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-200">{t.motionText}</p>
            <div className="mt-3"><EquationCard math={String.raw`h(t)=at^2+bt+c`} /></div>
          </article>
          <article className="rounded-[1.5rem] border border-emerald-300/20 bg-emerald-300/[.055] p-5">
            <h2 className="font-display text-lg font-black text-emerald-100">{t.areaTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-200">{t.areaText}</p>
            <div className="mt-3"><EquationCard math={String.raw`A(x)=x(L-2x)`} tone="green" /></div>
          </article>
          <article className="rounded-[1.5rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5">
            <h2 className="font-display text-lg font-black text-fuchsia-100">{t.archTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-200">{t.archText}</p>
            <div className="mt-3"><EquationCard math={String.raw`y=ax^2+bx+c`} tone="amber" /></div>
          </article>
        </section>

        <section className="rounded-[2rem] border border-emerald-300/20 bg-emerald-300/[.055] p-5 sm:p-7">
          <div className="grid items-center gap-6 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[.18em] text-emerald-200">{t.interactiveTitle}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{t.interactiveIntro}</p>
              <div className="mt-5 space-y-4">
                <label className="block text-sm font-semibold text-slate-100">
                  {t.fenceLabel}: <strong className="text-emerald-200"><InlineMath math={String.raw`${fence}\,\mathrm{m}`} /></strong>
                  <input type="range" min="20" max="60" step="5" value={fence} onChange={(event) => {
                    const nextFence = Number(event.target.value);
                    setFence(nextFence);
                    setWidth((current) => Math.min(current, nextFence / 2));
                  }} aria-label={t.fenceLabel} className="mt-2 w-full accent-emerald-300" />
                </label>
                <label className="block text-sm font-semibold text-slate-100">
                  {t.widthLabel}: <strong className="text-emerald-200"><InlineMath math={String.raw`${formatValue(width, language)}\,\mathrm{m}`} /></strong>
                  <input type="range" min="0" max={fence / 2} step="0.5" value={width} onChange={(event) => setWidth(Number(event.target.value))} aria-label={t.widthLabel} className="mt-2 w-full accent-emerald-300" />
                </label>
              </div>
              <button type="button" onClick={() => { playPopSound(); setPlaying((current) => !current); }} aria-pressed={playing} className="mt-5 rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-bold text-amber-100">
                {playing ? <Pause className="mr-2 inline h-4 w-4" /> : <Play className="mr-2 inline h-4 w-4" />}{playing ? t.pause : t.animate}
              </button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <div className="grid gap-3 md:grid-cols-2">
                <GardenDiagram fence={fence} width={width} length={length} t={t} playing={playing} />
                <GardenAreaGraph fence={fence} width={width} t={t} playing={playing} />
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.currentAreaLabel}</p><EquationCard math={String.raw`A(${formatValue(width, language)})=${formatValue(area, language)}\,\mathrm{m}^2`} /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.lengthLabel}</p><EquationCard math={String.raw`y=L-2x=${formatValue(length, language)}\,\mathrm{m}`} /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.bestWidthLabel}</p><EquationCard math={String.raw`x=\frac{L}{4}=${formatValue(optimalWidth, language)}\,\mathrm{m}`} tone="green" /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.maxAreaLabel}</p><EquationCard math={String.raw`A_{\max}=\frac{L^2}{8}=${formatValue(maxArea, language)}\,\mathrm{m}^2`} tone="amber" /></div>
              </div>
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

export default SmaPenerapanFungsiKuadratPage;
