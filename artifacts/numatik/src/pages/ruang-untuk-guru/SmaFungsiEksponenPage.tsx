import { useState, type ReactNode } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  CircleDot,
  Lightbulb,
  Sparkles,
  Target,
  TrendingDown,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { BlockMath, InlineMath as KaTeXInlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { pickLang } from "@/lib/pickLang";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";

type Tone = "cyan" | "emerald" | "amber" | "violet" | "rose" | "blue";

const graphTranslations: Record<Language, {
  graphAriaLabel: string;
  growthCurve: string;
  decayCurve: string;
  scaleNote: string;
  magnifierTitle: string;
  zoomIn: string;
  zoomOut: string;
  zoomReset: string;
  zoomLevel: string;
  graphQuestion: string;
  graphQuestionDetails: string;
  asymptoteAnswer: string;
  referencePointAnswer: string;
  secondPointAnswer: string;
  graphAnswer: string;
  exampleLabel: string;
  workedSolution: string;
  examplesTitle: string;
  examplesEyebrow: string;
  exampleOneTitle: string;
  exampleOneQuestion: string;
  exampleOneStepOne: string;
  exampleOneStepTwo: string;
  exampleOneStepThree: string;
  exampleTwoTitle: string;
  exampleTwoQuestion: string;
  exampleTwoStepOne: string;
  exampleTwoStepTwo: string;
  exampleTwoStepThree: string;
  exampleThreeTitle: string;
  exampleThreeQuestion: string;
  exampleThreeStepOne: string;
  exampleThreeStepTwo: string;
  exampleThreeStepThree: string;
  exampleFourTitle: string;
  summaryTitle: string;
  summaryDefinition: string;
  summaryConditions: string;
  summaryBehavior: string;
  summaryIncrease: string;
  summaryDecrease: string;
  summaryModels: string;
  summaryShift: string;
  tipsTitle: string;
  tipVariable: string;
  tipRates: string;
  tipHorizontal: string;
  tipBase: string;
  tipVerify: string;
  goodDeedsAriaLabel: string;
  goodDeedsScenario: string;
  goodDeedsGrowth: string;
  weekFormat: string;
  peopleLabel: string;
  goodDeedsInterpretation: string;
}> = {
  id: {
    graphAriaLabel: "Grafik fungsi eksponen",
    growthCurve: "kurva naik",
    decayCurve: "kurva turun",
    scaleNote: "Skala y tetap −30 sampai 30 agar sumbu x tidak bergeser.",
    magnifierTitle: "Kaca pembesar grafik dan grid",
    zoomIn: "Perbesar grafik",
    zoomOut: "Perkecil grafik",
    zoomReset: "Atur ulang perbesaran",
    zoomLevel: "Perbesaran",
    graphQuestion: "Tentukan bentuk fungsi eksponennya, nilai basisnya, serta besar dan arah pergeseran horizontal dan vertikal.",
    graphQuestionDetails: "Gunakan skala dan kurva pada grafik sebagai petunjuk.",
    asymptoteAnswer: "Asimtot horizontal menunjukkan pergeseran vertikal:",
    referencePointAnswer: "Titik acuan berada satu satuan di atas asimtot, sehingga pergeseran horizontalnya:",
    secondPointAnswer: "Titik berikutnya menunjukkan bahwa selisih terhadap asimtot sama dengan basis:",
    graphAnswer: "Jadi, fungsi ini bergeser 1 satuan ke kanan dan 2 satuan ke atas:",
    exampleLabel: "Contoh",
    workedSolution: "Penyelesaian",
    examplesTitle: "Contoh dan pembahasan",
    examplesEyebrow: "Bagian 5 · amati setiap langkah",
    exampleOneTitle: "Menentukan basis dan faktor awal",
    exampleOneQuestion: "Kurva y=b·aˣ melalui titik (0,5) dan (3,40). Tentukan b, a, dan persamaan fungsi.",
    exampleOneStepOne: "Substitusikan titik (0,5):",
    exampleOneStepTwo: "Substitusikan titik (3,40), lalu tentukan nilai a:",
    exampleOneStepThree: "Karena basis eksponen positif, ambil akar pangkat tiga yang positif:",
    exampleTwoTitle: "Peluruhan dengan waktu paruh",
    exampleTwoQuestion: "Aktivitas Iodium-131 mula-mula 16 mCi dan waktu paruhnya 8 hari. Berapa aktivitas setelah 32 hari?",
    exampleTwoStepOne: "Hitung banyaknya waktu paruh yang berlalu:",
    exampleTwoStepTwo: "Masukkan banyak waktu paruh ke model peluruhan:",
    exampleTwoStepThree: "Sederhanakan hasilnya:",
    exampleThreeTitle: "Memahami asimtot horizontal",
    exampleThreeQuestion: "Mengapa grafik y=2ˣ tidak pernah memotong garis y=0?",
    exampleThreeStepOne: "Untuk setiap x real, nilai perpangkatan ini selalu positif:",
    exampleThreeStepTwo: "Jadi, persamaan 2ˣ=0 tidak memiliki penyelesaian:",
    exampleThreeStepThree: "Saat x menuju negatif tak hingga, nilainya mendekati nol tanpa pernah mencapainya:",
    exampleFourTitle: "Menentukan fungsi dari grafik",
    summaryTitle: "Rangkuman materi",
    summaryDefinition: "Fungsi eksponen menempatkan variabel pada pangkat:",
    summaryConditions: "Syarat fungsi dasar:",
    summaryBehavior: "Untuk kurva dasar f(x)=aˣ, basis menentukan arah:",
    summaryIncrease: "naik",
    summaryDecrease: "turun",
    summaryModels: "Pertumbuhan dan peluruhan dengan persentase tetap:",
    summaryShift: "Pergeseran horizontal dan vertikal mengikuti bentuk umum ini:",
    tipsTitle: "Tips dan trik",
    tipVariable: "Pastikan variabel berada di pangkat, bukan di basis.",
    tipRates: "Ubah persen menjadi desimal sebelum menentukan faktor pertumbuhan atau peluruhan:",
    tipHorizontal: "Tanda di dalam pangkat berlawanan dengan arah geser: x−h ke kanan, x+h ke kiri.",
    tipBase: "Jika x bertambah satu, bandingkan jarak dua nilai y dari asimtot; rasionya adalah basis:",
    tipVerify: "Periksa asimtot, titik acuan, dan beberapa titik lain untuk memastikan persamaan cocok dengan grafik.",
    goodDeedsAriaLabel: "Ilustrasi jumlah orang yang berlipat ganda setiap minggu",
    goodDeedsScenario: "Rantai dimulai dari 1 orang pada minggu ke-0. Setiap orang mengajak 2 orang baru untuk minggu berikutnya.",
    goodDeedsGrowth: "Jumlah orang pada generasi berikutnya menjadi dua kali lipat",
    weekFormat: "Minggu {n}",
    peopleLabel: "orang",
    goodDeedsInterpretation: "N(n) menyatakan jumlah orang pada generasi ke-n; basis 2 adalah faktor pengalinya.",
  },
  en: {
    graphAriaLabel: "Graph of an exponential function",
    growthCurve: "increasing curve",
    decayCurve: "decreasing curve",
    scaleNote: "The y scale stays from −30 to 30 so the x-axis does not shift.",
    magnifierTitle: "Graph and grid magnifier",
    zoomIn: "Magnify graph",
    zoomOut: "Reduce magnification",
    zoomReset: "Reset magnification",
    zoomLevel: "Magnification",
    graphQuestion: "Find the exponential function, its base, and the magnitude and direction of its horizontal and vertical shifts.",
    graphQuestionDetails: "Use the graph's scale and curve as clues.",
    asymptoteAnswer: "The horizontal asymptote gives the vertical shift:",
    referencePointAnswer: "The reference point is one unit above the asymptote, so the horizontal shift is:",
    secondPointAnswer: "At the next point, the difference from the asymptote gives the base:",
    graphAnswer: "Therefore, the function is shifted 1 unit right and 2 units up:",
    exampleLabel: "Example",
    workedSolution: "Solution",
    examplesTitle: "Worked examples",
    examplesEyebrow: "Part 5 · follow each step",
    exampleOneTitle: "Finding the base and initial factor",
    exampleOneQuestion: "The curve y=b·aˣ passes through (0,5) and (3,40). Find b, a, and the function.",
    exampleOneStepOne: "Substitute the point (0,5):",
    exampleOneStepTwo: "Substitute (3,40), then solve for a:",
    exampleOneStepThree: "An exponential base is positive, so take the positive cube root:",
    exampleTwoTitle: "Decay with a half-life",
    exampleTwoQuestion: "Iodine-131 has an initial activity of 16 mCi and a half-life of 8 days. What is its activity after 32 days?",
    exampleTwoStepOne: "Find how many half-lives have elapsed:",
    exampleTwoStepTwo: "Substitute the number of half-lives into the decay model:",
    exampleTwoStepThree: "Simplify the result:",
    exampleThreeTitle: "Understanding the horizontal asymptote",
    exampleThreeQuestion: "Why does the graph y=2ˣ never cross the line y=0?",
    exampleThreeStepOne: "For every real x, this exponential value is positive:",
    exampleThreeStepTwo: "Therefore, the equation 2ˣ=0 has no solution:",
    exampleThreeStepThree: "As x approaches negative infinity, the value approaches zero without reaching it:",
    exampleFourTitle: "Finding a function from its graph",
    summaryTitle: "Summary",
    summaryDefinition: "An exponential function has its variable in the exponent:",
    summaryConditions: "Conditions for the basic function:",
    summaryBehavior: "For the basic curve f(x)=aˣ, the base determines its direction:",
    summaryIncrease: "increasing",
    summaryDecrease: "decreasing",
    summaryModels: "Growth and decay at a constant percentage rate:",
    summaryShift: "Horizontal and vertical shifts follow this general form:",
    tipsTitle: "Tips and tricks",
    tipVariable: "Check that the variable is in the exponent, not the base.",
    tipRates: "Convert percentages to decimals before choosing the growth or decay factor:",
    tipHorizontal: "The sign inside the exponent points opposite the shift: x−h moves right, x+h moves left.",
    tipBase: "When x increases by one, compare two y-values' distances from the asymptote; their ratio is the base:",
    tipVerify: "Check the asymptote, reference point, and a few other points to verify the equation matches the graph.",
    goodDeedsAriaLabel: "Illustration of the number of people doubling each week",
    goodDeedsScenario: "The chain starts with one person in week 0. Each person invites two new people for the following week.",
    goodDeedsGrowth: "The number of people in each new generation doubles",
    weekFormat: "Week {n}",
    peopleLabel: "people",
    goodDeedsInterpretation: "N(n) is the number of people in generation n; the base 2 is its multiplying factor.",
  },
  "ms-MY": {
    graphAriaLabel: "Graf fungsi eksponen",
    growthCurve: "lengkung menaik",
    decayCurve: "lengkung menurun",
    scaleNote: "Skala y kekal dari −30 hingga 30 supaya paksi x tidak beralih.",
    magnifierTitle: "Kanta pembesar graf dan grid",
    zoomIn: "Besarkan graf",
    zoomOut: "Kecilkan pembesaran",
    zoomReset: "Tetapkan semula pembesaran",
    zoomLevel: "Pembesaran",
    graphQuestion: "Tentukan fungsi eksponen, nilai tapaknya, serta magnitud dan arah anjakan mengufuk dan menegak.",
    graphQuestionDetails: "Gunakan skala dan lengkung pada graf sebagai petunjuk.",
    asymptoteAnswer: "Asimptot mengufuk menunjukkan anjakan menegak:",
    referencePointAnswer: "Titik rujukan terletak satu unit di atas asimptot, maka anjakan mengufuk ialah:",
    secondPointAnswer: "Titik seterusnya menunjukkan bahawa beza daripada asimptot memberikan tapak:",
    graphAnswer: "Maka fungsi ini dianjak 1 unit ke kanan dan 2 unit ke atas:",
    exampleLabel: "Contoh",
    workedSolution: "Penyelesaian",
    examplesTitle: "Contoh dan huraian",
    examplesEyebrow: "Bahagian 5 · ikuti setiap langkah",
    exampleOneTitle: "Menentukan tapak dan faktor awal",
    exampleOneQuestion: "Graf y=b·aˣ melalui titik (0,5) dan (3,40). Tentukan b, a dan fungsinya.",
    exampleOneStepOne: "Gantikan titik (0,5):",
    exampleOneStepTwo: "Gantikan (3,40), kemudian cari nilai a:",
    exampleOneStepThree: "Tapak eksponen mestilah positif, jadi ambil punca kuasa tiga positif:",
    exampleTwoTitle: "Pereputan dengan separuh hayat",
    exampleTwoQuestion: "Aktiviti Iodin-131 pada mulanya 16 mCi dan separuh hayatnya 8 hari. Berapakah aktivitinya selepas 32 hari?",
    exampleTwoStepOne: "Cari bilangan separuh hayat yang telah berlalu:",
    exampleTwoStepTwo: "Gantikan bilangan separuh hayat ke dalam model pereputan:",
    exampleTwoStepThree: "Permudahkan hasilnya:",
    exampleThreeTitle: "Memahami asimptot mengufuk",
    exampleThreeQuestion: "Mengapakah graf y=2ˣ tidak pernah memotong garis y=0?",
    exampleThreeStepOne: "Bagi setiap x nyata, nilai eksponen ini sentiasa positif:",
    exampleThreeStepTwo: "Oleh itu, persamaan 2ˣ=0 tidak mempunyai penyelesaian:",
    exampleThreeStepThree: "Apabila x menghampiri negatif infiniti, nilainya menghampiri sifar tetapi tidak mencapainya:",
    exampleFourTitle: "Menentukan fungsi daripada graf",
    summaryTitle: "Ringkasan",
    summaryDefinition: "Fungsi eksponen meletakkan pemboleh ubah pada kuasa:",
    summaryConditions: "Syarat bagi fungsi asas:",
    summaryBehavior: "Bagi lengkung asas f(x)=aˣ, tapak menentukan arahnya:",
    summaryIncrease: "menaik",
    summaryDecrease: "menurun",
    summaryModels: "Pertumbuhan dan pereputan pada kadar peratusan tetap:",
    summaryShift: "Anjakan mengufuk dan menegak mengikut bentuk umum ini:",
    tipsTitle: "Petua dan helah",
    tipVariable: "Pastikan pemboleh ubah berada pada kuasa, bukannya pada tapak.",
    tipRates: "Tukarkan peratus kepada perpuluhan sebelum memilih faktor pertumbuhan atau pereputan:",
    tipHorizontal: "Tanda dalam kuasa bertentangan dengan arah anjakan: x−h ke kanan, x+h ke kiri.",
    tipBase: "Apabila x bertambah satu, bandingkan jarak dua nilai y daripada asimptot; nisbahnya ialah tapak:",
    tipVerify: "Semak asimptot, titik rujukan dan beberapa titik lain untuk memastikan persamaan sepadan dengan graf.",
    goodDeedsAriaLabel: "Ilustrasi bilangan orang yang berganda setiap minggu",
    goodDeedsScenario: "Rantaian bermula dengan seorang pada minggu ke-0. Setiap orang mengajak dua orang baharu untuk minggu seterusnya.",
    goodDeedsGrowth: "Bilangan orang dalam setiap generasi baharu berganda",
    weekFormat: "Minggu {n}",
    peopleLabel: "orang",
    goodDeedsInterpretation: "N(n) ialah bilangan orang dalam generasi ke-n; tapak 2 ialah faktor gandanya.",
  },
  ja: {
    graphAriaLabel: "指数関数のグラフ",
    growthCurve: "増加する曲線",
    decayCurve: "減少する曲線",
    scaleNote: "x軸が動かないよう、y軸の目盛りは−30から30に固定しています。",
    magnifierTitle: "グラフとグリッドの拡大",
    zoomIn: "グラフを拡大",
    zoomOut: "拡大率を下げる",
    zoomReset: "拡大率をリセット",
    zoomLevel: "拡大率",
    graphQuestion: "指数関数の式、底、左右および上下の平行移動の大きさと向きを求めましょう。",
    graphQuestionDetails: "グラフの目盛りと曲線を手がかりにしましょう。",
    asymptoteAnswer: "水平漸近線から上下の移動量が分かります：",
    referencePointAnswer: "基準点は漸近線より1だけ上にあるため、左右の移動量は次のとおりです：",
    secondPointAnswer: "次の点から、漸近線との差が底になることが分かります：",
    graphAnswer: "したがって、右に1、上に2だけ移動した関数です：",
    exampleLabel: "例",
    workedSolution: "解答",
    examplesTitle: "例題と解説",
    examplesEyebrow: "第5部 · 手順を追って確認",
    exampleOneTitle: "底と初期係数を求める",
    exampleOneQuestion: "曲線 y=b·aˣ は点 (0,5)、(3,40) を通ります。b、a、および関数の式を求めましょう。",
    exampleOneStepOne: "点 (0,5) を代入します：",
    exampleOneStepTwo: "点 (3,40) を代入して a を求めます：",
    exampleOneStepThree: "指数関数の底は正なので、正の3乗根を取ります：",
    exampleTwoTitle: "半減期による減衰",
    exampleTwoQuestion: "ヨウ素131の初期放射能は16 mCi、半減期は8日です。32日後の放射能を求めましょう。",
    exampleTwoStepOne: "経過した半減期の回数を求めます：",
    exampleTwoStepTwo: "半減期の回数を減衰モデルに代入します：",
    exampleTwoStepThree: "計算を簡単にします：",
    exampleThreeTitle: "水平漸近線を理解する",
    exampleThreeQuestion: "グラフ y=2ˣ が直線 y=0 と交わらないのはなぜですか。",
    exampleThreeStepOne: "すべての実数 x に対して、この指数の値は常に正です：",
    exampleThreeStepTwo: "したがって、方程式 2ˣ=0 に解はありません：",
    exampleThreeStepThree: "x が負の無限大に近づくと値は0に近づきますが、0にはなりません：",
    exampleFourTitle: "グラフから関数を求める",
    summaryTitle: "学習のまとめ",
    summaryDefinition: "指数関数では、変数が指数にあります：",
    summaryConditions: "基本関数の条件：",
    summaryBehavior: "基本曲線 f(x)=aˣ の増減は底で決まります：",
    summaryIncrease: "増加",
    summaryDecrease: "減少",
    summaryModels: "一定の割合で増加・減少するモデル：",
    summaryShift: "左右・上下の平行移動は次の一般形で表せます：",
    tipsTitle: "考え方のコツ",
    tipVariable: "変数が底ではなく指数にあることを確認しましょう。",
    tipRates: "百分率を小数に直してから、増加・減少の倍率を決めましょう：",
    tipHorizontal: "指数内の符号と移動方向は逆です。x−hは右、x+hは左に移動します。",
    tipBase: "xが1増えるとき、漸近線からのyの距離を比べると、その比が底になります。",
    tipVerify: "漸近線、基準点、ほかの点も確認し、式がグラフに合うか確かめましょう。",
    goodDeedsAriaLabel: "毎週人数が倍になる様子の図",
    goodDeedsScenario: "第0週の1人から始めます。それぞれの人が次の週に新しい2人を誘います。",
    goodDeedsGrowth: "世代ごとの人数は2倍になります",
    weekFormat: "第{n}週",
    peopleLabel: "人",
    goodDeedsInterpretation: "N(n)は第n世代の人数を表し、底の2はその倍率です。",
  },
  "zh-CN": {
    graphAriaLabel: "指数函数图像",
    growthCurve: "递增曲线",
    decayCurve: "递减曲线",
    scaleNote: "y轴范围固定为−30至30，使x轴保持不变。",
    magnifierTitle: "放大图像和网格",
    zoomIn: "放大图像",
    zoomOut: "缩小倍率",
    zoomReset: "重置倍率",
    zoomLevel: "放大倍率",
    graphQuestion: "求出指数函数的表达式、底数，以及水平和竖直平移的大小与方向。",
    graphQuestionDetails: "请根据图像的刻度和曲线作答。",
    asymptoteAnswer: "水平渐近线表示竖直平移量为：",
    referencePointAnswer: "参考点比渐近线高1，因此水平平移量为：",
    secondPointAnswer: "由下一个点可知，图像与渐近线的差值就是底数：",
    graphAnswer: "因此，图像向右平移1个单位、向上平移2个单位：",
    exampleLabel: "例题",
    workedSolution: "解答",
    examplesTitle: "例题与解析",
    examplesEyebrow: "第5部分 · 一步步分析",
    exampleOneTitle: "求底数和初始系数",
    exampleOneQuestion: "曲线 y=b·aˣ 经过点 (0,5) 和 (3,40)。求 b、a 及函数表达式。",
    exampleOneStepOne: "代入点 (0,5)：",
    exampleOneStepTwo: "代入点 (3,40)，再求 a：",
    exampleOneStepThree: "指数函数的底数为正，因此取正的立方根：",
    exampleTwoTitle: "利用半衰期计算衰减",
    exampleTwoQuestion: "碘-131的初始活度为16 mCi，半衰期为8天。32天后活度是多少？",
    exampleTwoStepOne: "计算经过了几个半衰期：",
    exampleTwoStepTwo: "将半衰期数量代入衰减模型：",
    exampleTwoStepThree: "化简结果：",
    exampleThreeTitle: "理解水平渐近线",
    exampleThreeQuestion: "为什么图像 y=2ˣ 不会与直线 y=0 相交？",
    exampleThreeStepOne: "对于任意实数 x，这个指数值始终为正：",
    exampleThreeStepTwo: "因此，方程 2ˣ=0 没有解：",
    exampleThreeStepThree: "当 x 趋向负无穷时，函数值趋近于0，但不会达到0：",
    exampleFourTitle: "由图像求函数表达式",
    summaryTitle: "知识总结",
    summaryDefinition: "指数函数的变量位于指数位置：",
    summaryConditions: "基本函数的条件：",
    summaryBehavior: "对于基本图像 f(x)=aˣ，底数决定变化方向：",
    summaryIncrease: "递增",
    summaryDecrease: "递减",
    summaryModels: "固定百分比变化的增长与衰减模型：",
    summaryShift: "水平和竖直平移可用下面的一般形式表示：",
    tipsTitle: "解题技巧",
    tipVariable: "确认变量在指数位置，而不是底数位置。",
    tipRates: "先将百分数化为小数，再选择增长或衰减的倍率：",
    tipHorizontal: "指数内的符号与平移方向相反：x−h向右，x+h向左。",
    tipBase: "当x增加1时，比较两个函数值到渐近线的距离；它们的比值就是底数。",
    tipVerify: "检查渐近线、参考点和其他点，确认函数表达式与图像一致。",
    goodDeedsAriaLabel: "每周人数翻倍的示意图",
    goodDeedsScenario: "链条从第0周的1个人开始。每个人都会邀请2位新人加入下一周。",
    goodDeedsGrowth: "每一代的人数都会翻一倍",
    weekFormat: "第{n}周",
    peopleLabel: "人",
    goodDeedsInterpretation: "N(n)表示第n代的人数；底数2表示每代的倍数。",
  },
  ru: {
    graphAriaLabel: "График показательной функции",
    growthCurve: "возрастающая кривая",
    decayCurve: "убывающая кривая",
    scaleNote: "Шкала y остаётся от −30 до 30, поэтому ось x не смещается.",
    magnifierTitle: "Увеличение графика и сетки",
    zoomIn: "Увеличить график",
    zoomOut: "Уменьшить масштаб",
    zoomReset: "Сбросить увеличение",
    zoomLevel: "Масштаб",
    graphQuestion: "Найдите формулу показательной функции, её основание, а также величину и направление горизонтального и вертикального сдвигов.",
    graphQuestionDetails: "Используйте шкалу и кривую на графике как подсказки.",
    asymptoteAnswer: "Горизонтальная асимптота задаёт вертикальный сдвиг:",
    referencePointAnswer: "Опорная точка на 1 выше асимптоты, поэтому горизонтальный сдвиг равен:",
    secondPointAnswer: "Следующая точка показывает, что разность с асимптотой равна основанию:",
    graphAnswer: "Итак, график сдвинут на 1 вправо и на 2 вверх:",
    exampleLabel: "Пример",
    workedSolution: "Решение",
    examplesTitle: "Примеры с решениями",
    examplesEyebrow: "Часть 5 · разбор по шагам",
    exampleOneTitle: "Находим основание и начальный множитель",
    exampleOneQuestion: "График y=b·aˣ проходит через точки (0,5) и (3,40). Найдите b, a и формулу функции.",
    exampleOneStepOne: "Подставим точку (0,5):",
    exampleOneStepTwo: "Подставим (3,40) и найдём a:",
    exampleOneStepThree: "Основание показательной функции положительно, поэтому берём положительный кубический корень:",
    exampleTwoTitle: "Распад с периодом полураспада",
    exampleTwoQuestion: "Начальная активность йода-131 равна 16 mCi, период полураспада — 8 дней. Какова активность через 32 дня?",
    exampleTwoStepOne: "Найдём число прошедших периодов полураспада:",
    exampleTwoStepTwo: "Подставим число периодов в модель распада:",
    exampleTwoStepThree: "Упростим результат:",
    exampleThreeTitle: "Понимаем горизонтальную асимптоту",
    exampleThreeQuestion: "Почему график y=2ˣ никогда не пересекает прямую y=0?",
    exampleThreeStepOne: "Для любого действительного x значение этой степени положительно:",
    exampleThreeStepTwo: "Значит, уравнение 2ˣ=0 не имеет решений:",
    exampleThreeStepThree: "При стремлении x к минус бесконечности значение приближается к нулю, но не достигает его:",
    exampleFourTitle: "Находим функцию по графику",
    summaryTitle: "Краткий итог",
    summaryDefinition: "В показательной функции переменная находится в показателе степени:",
    summaryConditions: "Условия для базовой функции:",
    summaryBehavior: "Для базового графика f(x)=aˣ основание определяет направление:",
    summaryIncrease: "возрастает",
    summaryDecrease: "убывает",
    summaryModels: "Модели роста и распада с постоянным процентом:",
    summaryShift: "Горизонтальный и вертикальный сдвиги задаются общей формой:",
    tipsTitle: "Полезные приёмы",
    tipVariable: "Убедитесь, что переменная стоит в показателе, а не является основанием.",
    tipRates: "Переведите проценты в десятичную дробь, затем выберите множитель роста или распада:",
    tipHorizontal: "Знак в показателе противоположен направлению сдвига: x−h — вправо, x+h — влево.",
    tipBase: "Если x увеличивается на 1, сравните расстояния значений y до асимптоты; их отношение равно основанию:",
    tipVerify: "Проверьте асимптоту, опорную точку и другие точки, чтобы убедиться, что формула соответствует графику.",
    goodDeedsAriaLabel: "Иллюстрация удвоения числа людей каждую неделю",
    goodDeedsScenario: "В начале, на неделе 0, есть один человек. Каждый приглашает двух новых участников на следующую неделю.",
    goodDeedsGrowth: "Число людей в каждом следующем поколении удваивается",
    weekFormat: "Неделя {n}",
    peopleLabel: "чел.",
    goodDeedsInterpretation: "N(n) — число людей в поколении n; основание 2 задаёт множитель роста.",
  },
};

const exponentGraphSectionId = {
  title: "Tabel, Grafik, dan Sifat Fungsi Eksponen",
  eyebrow: "Nilai dan bentuk grafik",
  growthTable: "Nilai fungsi eksponen dengan basis 2",
  decayTable: "Nilai fungsi eksponen dengan basis 1/2",
  xHeader: "x",
  pointHeader: "Titik (x, y)",
  growthGraphAria: "Grafik fungsi y sama dengan dua pangkat x beserta titik-titik tabel dan asimtot mendatar y sama dengan nol",
  decayGraphAria: "Grafik fungsi y sama dengan satu per dua pangkat x beserta titik-titik tabel dan asimtot mendatar y sama dengan nol",
  propertiesTitle: "Sifat-sifat grafik fungsi eksponen",
  domain: "Domain kedua fungsi adalah semua bilangan real.",
  range: "Range kedua fungsi adalah bilangan real positif.",
  intercept: "Kedua grafik melalui titik (0, 1) dan tidak memotong sumbu-X.",
  asymptote: "Kedua grafik memiliki asimtot mendatar y = 0.",
  growth: "Jika basis lebih dari 1, grafik naik dari kiri ke kanan.",
  decay: "Jika basis di antara 0 dan 1, grafik turun dari kiri ke kanan.",
};
type ExponentGraphSectionCopy = typeof exponentGraphSectionId;

const exponentGraphSectionTranslations = {
  id: exponentGraphSectionId,
  en: {
    title: "Exponential Function Tables, Graphs, and Properties",
    eyebrow: "Values and graph shapes",
    growthTable: "Values of the exponential function with base 2",
    decayTable: "Values of the exponential function with base 1/2",
    xHeader: "x",
    pointHeader: "Point (x, y)",
    growthGraphAria: "Graph of y equals two to the power of x, with table points and horizontal asymptote y equals zero",
    decayGraphAria: "Graph of y equals one half to the power of x, with table points and horizontal asymptote y equals zero",
    propertiesTitle: "Properties of exponential function graphs",
    domain: "The domain of both functions is the set of all real numbers.",
    range: "The range of both functions is the set of positive real numbers.",
    intercept: "Both graphs pass through (0, 1) and do not cross the x-axis.",
    asymptote: "Both graphs have the horizontal asymptote y = 0.",
    growth: "When the base is greater than 1, the graph increases from left to right.",
    decay: "When the base is between 0 and 1, the graph decreases from left to right.",
  },
  "ms-MY": {
    title: "Jadual, Graf dan Sifat Fungsi Eksponen",
    eyebrow: "Nilai dan bentuk graf",
    growthTable: "Nilai fungsi eksponen dengan tapak 2",
    decayTable: "Nilai fungsi eksponen dengan tapak 1/2",
    xHeader: "x",
    pointHeader: "Titik (x, y)",
    growthGraphAria: "Graf y bersamaan dua kuasa x dengan titik jadual dan asimptot mengufuk y bersamaan sifar",
    decayGraphAria: "Graf y bersamaan satu per dua kuasa x dengan titik jadual dan asimptot mengufuk y bersamaan sifar",
    propertiesTitle: "Sifat graf fungsi eksponen",
    domain: "Domain kedua-dua fungsi ialah semua nombor nyata.",
    range: "Julat kedua-dua fungsi ialah nombor nyata positif.",
    intercept: "Kedua-dua graf melalui titik (0, 1) dan tidak memotong paksi-x.",
    asymptote: "Kedua-dua graf mempunyai asimptot mengufuk y = 0.",
    growth: "Jika tapak lebih besar daripada 1, graf menaik dari kiri ke kanan.",
    decay: "Jika tapak antara 0 dengan 1, graf menurun dari kiri ke kanan.",
  },
  ja: {
    title: "指数関数の表・グラフ・性質",
    eyebrow: "値とグラフの形",
    growthTable: "底が2の指数関数の値",
    decayTable: "底が1/2の指数関数の値",
    xHeader: "x",
    pointHeader: "点 (x, y)",
    growthGraphAria: "yが2のx乗である関数のグラフ、表の点、および水平漸近線y=0",
    decayGraphAria: "yが2分の1のx乗である関数のグラフ、表の点、および水平漸近線y=0",
    propertiesTitle: "指数関数のグラフの性質",
    domain: "どちらの関数の定義域もすべての実数です。",
    range: "どちらの関数の値域も正の実数です。",
    intercept: "どちらのグラフも点 (0, 1) を通り、x軸とは交わりません。",
    asymptote: "どちらのグラフも水平漸近線 y = 0 をもちます。",
    growth: "底が1より大きいと、グラフは左から右へ増加します。",
    decay: "底が0より大きく1より小さいと、グラフは左から右へ減少します。",
  },
  "zh-CN": {
    title: "指数函数的数值表、图像与性质",
    eyebrow: "函数值与图像形状",
    growthTable: "底数为2的指数函数的函数值",
    decayTable: "底数为1/2的指数函数的函数值",
    xHeader: "x",
    pointHeader: "点 (x, y)",
    growthGraphAria: "y等于2的x次方的图像、表格中的点及水平渐近线y等于0",
    decayGraphAria: "y等于二分之一的x次方的图像、表格中的点及水平渐近线y等于0",
    propertiesTitle: "指数函数图像的性质",
    domain: "两个函数的定义域都是全体实数。",
    range: "两个函数的值域都是正实数。",
    intercept: "两个图像都经过点 (0, 1)，且不与x轴相交。",
    asymptote: "两个图像的水平渐近线都是 y = 0。",
    growth: "底数大于1时，图像从左向右递增。",
    decay: "底数在0和1之间时，图像从左向右递减。",
  },
  ru: {
    title: "Таблицы, графики и свойства показательных функций",
    eyebrow: "Значения и форма графика",
    growthTable: "Значения показательной функции с основанием 2",
    decayTable: "Значения показательной функции с основанием 1/2",
    xHeader: "x",
    pointHeader: "Точка (x, y)",
    growthGraphAria: "График функции y равно двум в степени x, точки из таблицы и горизонтальная асимптота y равна нулю",
    decayGraphAria: "График функции y равно одной второй в степени x, точки из таблицы и горизонтальная асимптота y равна нулю",
    propertiesTitle: "Свойства графиков показательных функций",
    domain: "Область определения обеих функций — все действительные числа.",
    range: "Область значений обеих функций — положительные действительные числа.",
    intercept: "Оба графика проходят через точку (0, 1) и не пересекают ось x.",
    asymptote: "Горизонтальная асимптота обоих графиков — y = 0.",
    growth: "Если основание больше 1, график возрастает слева направо.",
    decay: "Если основание находится между 0 и 1, график убывает слева направо.",
  },
} satisfies Record<Language, ExponentGraphSectionCopy>;

const baseCases = [
  { id: "growth", title: "a > 1", description: "Pertumbuhan", initial: 2, min: 2, max: 10 },
  { id: "decay", title: "0 < a < 1", description: "Peluruhan", initial: 0.5, min: 2, max: 10 },
] as const;
type BaseCaseId = (typeof baseCases)[number]["id"];

const formatBaseMath = (base: number) =>
  base < 1 ? `\\frac{1}{${Math.round(1 / base)}}` : String(base);

const toneClasses: Record<Tone, string> = {
  cyan: "border-cyan-300/35 bg-cyan-400/10",
  emerald: "border-emerald-300/35 bg-emerald-400/10",
  amber: "border-amber-300/35 bg-amber-400/10",
  violet: "border-violet-300/35 bg-violet-400/10",
  rose: "border-rose-300/35 bg-rose-400/10",
  blue: "border-blue-300/35 bg-blue-400/10",
};

const InlineMath = ({ math }: { math: string }) => <KaTeXInlineMath math={math} />;

const Formula = ({ children, tone = "cyan" }: { children: string; tone?: Tone }) => (
  <div className={`function-exponent-color-surface function-exponent-tone-${tone} my-3 overflow-x-auto rounded-xl border px-4 py-3 text-center text-cyan-100 ${toneClasses[tone]}`}>
    <BlockMath math={children} />
  </div>
);

const ColorCard = ({
  tone = "cyan",
  children,
  className = "",
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) => (
  <div className={`function-exponent-color-surface function-exponent-tone-${tone} rounded-2xl border p-4 shadow-lg shadow-black/10 ${toneClasses[tone]} ${className}`}>
    {children}
  </div>
);

const Accordion = ({
  title,
  eyebrow,
  icon,
  tone,
  children,
  allowOverflowContent = false,
}: {
  title: string;
  eyebrow: string;
  icon: ReactNode;
  tone: Tone;
  children: ReactNode;
  allowOverflowContent?: boolean;
}) => (
  <section className={`function-exponent-color-surface function-exponent-tone-${tone} ${allowOverflowContent ? "overflow-visible" : "overflow-hidden"} rounded-3xl border shadow-xl shadow-black/15 ${toneClasses[tone]}`}>
    <div className="flex items-center gap-4 px-5 py-5 text-left">
      <span className="flex min-w-0 items-center gap-3">
        <span className="shrink-0 rounded-xl bg-white/10 p-2 text-white">{icon}</span>
        <span>
          <span className="mb-1 block text-[10px] font-black uppercase tracking-[0.2em] text-white/45">{eyebrow}</span>
          <h2 className="font-display text-base font-bold text-white md:text-lg">{title}</h2>
        </span>
      </span>
    </div>
    <div className="space-y-4 px-5 pb-6">{children}</div>
  </section>
);

const BounceIllustration = () => (
  <div className="overflow-hidden rounded-2xl border border-amber-300/20 bg-gradient-to-b from-indigo-950/70 to-slate-950/60 p-4">
    <svg viewBox="0 0 540 250" role="img" aria-label="Ilustrasi tinggi pantulan bola yang menyusut" className="block h-auto w-full">
      <defs>
        <linearGradient id="bounceSky" x1="0" x2="0" y1="0" y2="1">
          <stop className="function-exponent-bounce-sky-stop" offset="0%" stopColor="#312e81" stopOpacity=".8" />
          <stop className="function-exponent-bounce-sky-stop" offset="100%" stopColor="#020617" stopOpacity=".2" />
        </linearGradient>
        <radialGradient id="ballGlow">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="70%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#ea580c" />
        </radialGradient>
      </defs>
      <rect width="540" height="235" rx="16" fill="url(#bounceSky)" />
      <path d="M44 196 H500" stroke="#fbbf24" strokeOpacity=".55" strokeWidth="3" />
      <path className="function-exponent-bounce-guides" d="M82 44 V196 M202 92 V196 M322 126 V196 M442 151 V196" stroke="#f8fafc" strokeOpacity=".13" strokeDasharray="4 5" />
      <path d="M82 61 Q140 180 202 110 Q260 174 322 143 Q382 183 442 162" fill="none" stroke="#fb923c" strokeWidth="3" strokeDasharray="7 5" />
      {[{ x: 82, y: 52, r: 14, label: "8 m", step: "t = 0" }, { x: 202, y: 102, r: 11, label: "4 m", step: "pantulan 1" }, { x: 322, y: 136, r: 9, label: "2 m", step: "pantulan 2" }, { x: 442, y: 153, r: 7, label: "2(½)ˣ", step: "pantulan x" }].map((ball) => (
        <g key={ball.step}>
          <circle cx={ball.x} cy={ball.y} r={ball.r + 8} fill="#fb923c" fillOpacity=".12" />
          <circle cx={ball.x} cy={ball.y} r={ball.r} fill="url(#ballGlow)" stroke="#fef3c7" strokeWidth="2" />
          <text className="function-exponent-bounce-label" x={ball.x} y="230" textAnchor="middle" fill="#fef3c7" fontSize="16" fontWeight="700">{ball.label}</text>
          <text className="function-exponent-bounce-step" x={ball.x} y="27" textAnchor="middle" fill="#cbd5e1" fontSize="15" fontWeight="600">{ball.step}</text>
        </g>
      ))}
    </svg>
  </div>
);

type GraphCopy = (typeof graphTranslations)["id"];

const ExponentialGraph = ({
  base,
  horizontalShift,
  verticalShift,
  idPrefix,
  copy,
  enableMagnifier = false,
  showEquation = true,
  showScaleNote = true,
  large = false,
  showReferenceAnnotations = true,
  xDomain,
  yDomain,
}: {
  base: number;
  horizontalShift: number;
  verticalShift: number;
  idPrefix: string;
  copy: GraphCopy;
  enableMagnifier?: boolean;
  showEquation?: boolean;
  showScaleNote?: boolean;
  large?: boolean;
  showReferenceAnnotations?: boolean;
  xDomain?: [number, number];
  yDomain?: [number, number];
}) => {
  const [magnification, setMagnification] = useState(1);
  const exponentMin = -4;
  const exponentMax = 4;
  const [xMin, xMax] = xDomain ?? [-8, 8];
  const [yMin, yMax] = yDomain ?? [-30, 30];
  const plotLeft = 68;
  const plotTop = 24;
  const plotWidth = 474;
  const plotHeight = 288;
  const plotBottom = plotTop + plotHeight;
  const exponents = Array.from({ length: 161 }, (_, index) => exponentMin + ((exponentMax - exponentMin) * index) / 160);
  const xTicks = Array.from(
    { length: Math.floor(xMax) - Math.ceil(xMin) + 1 },
    (_, index) => Math.ceil(xMin) + index,
  );
  const toSvgX = (x: number) => plotLeft + ((x - xMin) / (xMax - xMin)) * plotWidth;
  const toSvgY = (y: number) => plotTop + ((yMax - y) / (yMax - yMin)) * plotHeight;
  const points = exponents
    .map((exponent) => `${toSvgX(exponent + horizontalShift).toFixed(1)},${toSvgY(Math.pow(base, exponent) + verticalShift).toFixed(1)}`)
    .join(" ");
  const exponentExpression =
    horizontalShift > 0 ? `x-${horizontalShift}` : horizontalShift < 0 ? `x+${Math.abs(horizontalShift)}` : "x";
  const verticalExpression = verticalShift > 0 ? `+${verticalShift}` : verticalShift < 0 ? `-${Math.abs(verticalShift)}` : "";
  const viewBoxWidth = 560 / magnification;
  const viewBoxHeight = 360 / magnification;
  const viewBoxX = (560 - viewBoxWidth) / 2;
  const viewBoxY = (360 - viewBoxHeight) / 2;
  const gradientId = `${idPrefix}-curve-gradient`;
  const clipId = `${idPrefix}-plot-clip`;
  const formatTick = (value: number) =>
    Number.isInteger(value) ? String(value) : Number(value.toPrecision(2)).toString();

  return (
    <div className="function-exponent-graph-panel rounded-2xl border border-cyan-300/20 bg-slate-950/50 p-3 shadow-lg">
      {enableMagnifier && (
        <div className="mb-3 flex flex-wrap items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
          <span className="font-body text-xs font-semibold text-white/80">{copy.magnifierTitle}</span>
          <button type="button" aria-label={copy.zoomOut} title={copy.zoomOut} disabled={magnification <= 1} onClick={() => setMagnification((value) => Math.max(1, value - 0.5))} className="rounded-lg border border-white/15 bg-white/10 p-2 text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40">
            <ZoomOut className="h-4 w-4" />
          </button>
          <input type="range" min="1" max="4" step="0.5" value={magnification} aria-label={copy.magnifierTitle} onChange={(event) => setMagnification(Number(event.currentTarget.value))} className="w-28 accent-cyan-400" />
          <span className="min-w-16 text-center text-xs text-white/70">{copy.zoomLevel} {magnification.toFixed(1)}×</span>
          <button type="button" aria-label={copy.zoomIn} title={copy.zoomIn} disabled={magnification >= 4} onClick={() => setMagnification((value) => Math.min(4, value + 0.5))} className="rounded-lg border border-white/15 bg-white/10 p-2 text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40">
            <ZoomIn className="h-4 w-4" />
          </button>
          <button type="button" aria-label={copy.zoomReset} title={copy.zoomReset} disabled={magnification === 1} onClick={() => setMagnification(1)} className="rounded-lg border border-white/15 bg-white/10 p-2 text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40">
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      )}
      <svg viewBox={`${viewBoxX} ${viewBoxY} ${viewBoxWidth} ${viewBoxHeight}`} role="img" aria-label={copy.graphAriaLabel} className={`h-auto w-full ${large ? "max-h-[55vh]" : "max-h-[34vh]"}`}>
        <defs>
          <linearGradient id={gradientId} x1="0" x2="1">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="100%" stopColor="#facc15" />
          </linearGradient>
          <clipPath id={clipId}>
            <rect x={plotLeft} y={plotTop} width={plotWidth} height={plotHeight} />
          </clipPath>
        </defs>
        <rect width="560" height="360" rx="14" fill="#020617" fillOpacity=".45" />
        {Array.from({ length: 17 }, (_, index) => {
          const value = yMin + (index / 16) * (yMax - yMin);
          const y = toSvgY(value);
          return (
            <g key={index}>
              <line x1={plotLeft} x2={plotLeft + plotWidth} y1={y} y2={y} stroke="#94a3b8" strokeOpacity=".2" />
              {index % 4 === 0 && <text x={plotLeft - 8} y={y + 4} textAnchor="end" fill="#94a3b8" fontSize="10">{formatTick(value)}</text>}
            </g>
          );
        })}
        {xTicks.map((tick) => {
          const x = toSvgX(tick);
          return (
            <g key={tick}>
              <line x1={x} x2={x} y1={plotTop} y2={plotBottom} stroke="#94a3b8" strokeOpacity=".14" />
              <text x={x} y={plotBottom + 18} textAnchor="middle" fill="#94a3b8" fontSize="10">{formatTick(tick)}</text>
            </g>
          );
        })}
        <line x1={plotLeft} x2={plotLeft + plotWidth} y1={toSvgY(0)} y2={toSvgY(0)} stroke="#cbd5e1" strokeOpacity=".65" />
        <line x1={toSvgX(0)} x2={toSvgX(0)} y1={plotTop} y2={plotBottom} stroke="#cbd5e1" strokeOpacity=".55" />
        <line x1={plotLeft} x2={plotLeft + plotWidth} y1={toSvgY(verticalShift)} y2={toSvgY(verticalShift)} stroke="#facc15" strokeOpacity=".55" strokeDasharray="5 5" />
        <g clipPath={`url(#${clipId})`}>
          <polyline points={points} fill="none" stroke={`url(#${gradientId})`} strokeWidth={large ? "4" : "3"} strokeLinecap="round" />
          {showReferenceAnnotations && (
            <>
              <circle cx={toSvgX(horizontalShift)} cy={toSvgY(1 + verticalShift)} r="5" fill="#fef08a" />
              <text x={toSvgX(horizontalShift) + 8} y={toSvgY(1 + verticalShift) - 7} fill="#fef08a" fontSize="11">
                (h, 1 + k)
              </text>
            </>
          )}
        </g>
        <text x="548" y={plotBottom + 38} textAnchor="end" fill="#cbd5e1" fontSize="11">x</text>
        <text x="30" y={plotTop + 4} fill="#cbd5e1" fontSize="11">y</text>
        {showReferenceAnnotations && (
          <text x={plotLeft + plotWidth - 4} y={toSvgY(verticalShift) - 6} textAnchor="end" fill="#facc15" fontSize="10">
            y = k
          </text>
        )}
      </svg>
      {showEquation && (
        <div className="mt-2 rounded-xl px-3 py-2 text-center font-display text-sm font-bold">
          <InlineMath math={`f(x) = (${formatBaseMath(base)})^{${exponentExpression}}${verticalExpression}`} /> · {base > 1 ? copy.growthCurve : copy.decayCurve}
        </div>
      )}
      {showScaleNote && <p className="text-center text-[10px] text-slate-400">{copy.scaleNote}</p>}
    </div>
  );
};

type ExponentialTableKind = "growth" | "decay";

const ExponentialTableGraph = ({
  kind,
  copy,
}: {
  kind: ExponentialTableKind;
  copy: ExponentGraphSectionCopy;
}) => {
  const isGrowth = kind === "growth";
  const rows: [string, string, string, number, number][] = isGrowth
    ? [
        ["−2", "\\frac{1}{4}", "\\left(-2,\\frac{1}{4}\\right)", -2, 1 / 4],
        ["−1", "\\frac{1}{2}", "\\left(-1,\\frac{1}{2}\\right)", -1, 1 / 2],
        ["0", "1", "(0,1)", 0, 1],
        ["1", "2", "(1,2)", 1, 2],
        ["2", "4", "(2,4)", 2, 4],
      ]
    : [
        ["−2", "4", "(-2,4)", -2, 4],
        ["−1", "2", "(-1,2)", -1, 2],
        ["0", "1", "(0,1)", 0, 1],
        ["1", "\\frac{1}{2}", "\\left(1,\\frac{1}{2}\\right)", 1, 1 / 2],
        ["2", "\\frac{1}{4}", "\\left(2,\\frac{1}{4}\\right)", 2, 1 / 4],
      ];
  const plot = { left: 56, top: 16, width: 420, height: 220 };
  const xBounds = { min: -2.5, max: 2.5 };
  const yBounds = { min: -0.5, max: 4.5 };
  const toSvgX = (x: number) => plot.left + ((x - xBounds.min) / (xBounds.max - xBounds.min)) * plot.width;
  const toSvgY = (y: number) => plot.top + ((yBounds.max - y) / (yBounds.max - yBounds.min)) * plot.height;
  const base = isGrowth ? 2 : 1 / 2;
  const points = Array.from({ length: 241 }, (_, index) => {
    const x = xBounds.min + ((xBounds.max - xBounds.min) * index) / 240;
    return `${toSvgX(x).toFixed(1)},${toSvgY(base ** x).toFixed(1)}`;
  }).join(" ");
  const clipId = `exponential-table-${kind}-clip`;
  const stroke = isGrowth ? "#7c3aed" : "#d97706";
  const graphAriaLabel = isGrowth ? copy.growthGraphAria : copy.decayGraphAria;
  const tableCaption = isGrowth ? copy.growthTable : copy.decayTable;
  const formula = isGrowth ? "2^x" : "\\left(\\frac{1}{2}\\right)^x";

  return (
    <ColorCard tone={isGrowth ? "cyan" : "amber"}>
      <div className="space-y-3">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[360px] border-collapse text-center font-body text-sm">
            <caption className="mb-2 text-left font-bold text-cyan-100">{tableCaption}</caption>
            <thead className="bg-white/10 text-cyan-100">
              <tr>
                <th className="border border-white/15 px-3 py-2">{copy.xHeader}</th>
                <th className="border border-white/15 px-3 py-2"><InlineMath math={`y=${formula}`} /></th>
                <th className="border border-white/15 px-3 py-2">{copy.pointHeader}</th>
              </tr>
            </thead>
            <tbody className="bg-slate-950/50 text-white">
              {rows.map(([x, y, point]) => (
                <tr key={x}>
                  <td className="border border-white/10 px-3 py-2">{x}</td>
                  <td className="border border-white/10 px-3 py-2"><InlineMath math={y} /></td>
                  <td className="border border-white/10 px-3 py-2"><InlineMath math={point} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <figure className="space-y-2">
          <figcaption className="text-center font-display text-sm font-bold text-white"><InlineMath math={`y=${formula}`} /></figcaption>
          <svg viewBox="0 0 510 280" role="img" aria-label={graphAriaLabel} className="h-auto w-full rounded-xl bg-white">
            <defs>
              <clipPath id={clipId}>
                <rect x={plot.left} y={plot.top} width={plot.width} height={plot.height} />
              </clipPath>
            </defs>
            <rect width="510" height="280" rx="12" fill="#fff" />
            {[0, 1, 2, 3, 4].map((value) => (
              <g key={`y-${value}`}>
                <line x1={plot.left} x2={plot.left + plot.width} y1={toSvgY(value)} y2={toSvgY(value)} stroke="#dbe4ee" />
                <text x={plot.left - 10} y={toSvgY(value) + 4} textAnchor="end" fill="#334155" fontSize="11">{value}</text>
              </g>
            ))}
            {[-2, -1, 0, 1, 2].map((value) => (
              <g key={`x-${value}`}>
                <line x1={toSvgX(value)} x2={toSvgX(value)} y1={plot.top} y2={plot.top + plot.height} stroke="#e2e8f0" />
                <text x={toSvgX(value)} y={plot.top + plot.height + 18} textAnchor="middle" fill="#334155" fontSize="11">{value}</text>
              </g>
            ))}
            <line x1={plot.left} x2={plot.left + plot.width} y1={toSvgY(0)} y2={toSvgY(0)} stroke="#be123c" strokeWidth="1.5" strokeDasharray="6 4" />
            <line x1={toSvgX(0)} x2={toSvgX(0)} y1={plot.top} y2={plot.top + plot.height} stroke="#334155" strokeWidth="1.5" />
            <g clipPath={`url(#${clipId})`}>
              <polyline points={points} fill="none" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
              {rows.map(([, , , x, y]) => <circle key={`${x}-${y}`} cx={toSvgX(x)} cy={toSvgY(y)} r="4" fill={stroke} stroke="#fff" strokeWidth="1.5" />)}
            </g>
            <text x={plot.left + plot.width - 4} y={toSvgY(0) - 6} textAnchor="end" fill="#be123c" fontSize="10">y = 0</text>
            <text x={plot.left + plot.width - 2} y={plot.top + plot.height + 38} textAnchor="end" fill="#334155" fontSize="12">x</text>
            <text x={plot.left - 30} y={plot.top + 6} fill="#334155" fontSize="12">y</text>
          </svg>
        </figure>
      </div>
    </ColorCard>
  );
};

const GoodDeedsIllustration = ({ copy }: { copy: GraphCopy }) => {
  const milestones = [
    { week: 0, count: 1, x: 58, y: 198, radius: 18 },
    { week: 1, count: 2, x: 169, y: 177, radius: 21 },
    { week: 2, count: 4, x: 280, y: 143, radius: 24 },
    { week: 3, count: 8, x: 390, y: 99, radius: 28 },
    { week: 4, count: 16, x: 500, y: 48, radius: 32 },
  ];

  return (
    <div className="my-4 overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950/70 via-cyan-950/45 to-indigo-950/60 p-3 sm:p-5">
      <p className="mb-1 text-center font-display text-sm font-bold text-cyan-100">{copy.goodDeedsGrowth}</p>
      <svg
        viewBox="0 0 560 270"
        role="img"
        aria-label={`${copy.goodDeedsAriaLabel}: ${milestones.map(({ week, count }) => `${copy.weekFormat.replace("{n}", String(week))}: ${count} ${copy.peopleLabel}`).join(", ")}`}
        className="block h-auto w-full"
      >
        <defs>
          <linearGradient id="good-deeds-growth" x1="0" x2="1">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#a3e635" />
          </linearGradient>
        </defs>
        <path d="M58 198 C112 193 137 183 169 177 C211 168 246 151 280 143 C320 133 353 111 390 99 C431 85 470 58 500 48" fill="none" stroke="#22d3ee" strokeOpacity=".16" strokeWidth="18" strokeLinecap="round" />
        <path d="M58 198 C112 193 137 183 169 177 C211 168 246 151 280 143 C320 133 353 111 390 99 C431 85 470 58 500 48" fill="none" stroke="url(#good-deeds-growth)" strokeWidth="4" strokeLinecap="round" />
        {milestones.map(({ week, count, x, y, radius }) => (
          <g key={week}>
            <circle cx={x} cy={y} r={radius + 8} fill="#22d3ee" fillOpacity=".12" />
            <circle className="function-exponent-chain-node" cx={x} cy={y} r={radius} fill="#0f172a" stroke="url(#good-deeds-growth)" strokeWidth="3" />
            <text className="function-exponent-chain-value" x={x} y={y + 6} textAnchor="middle" fill="#f8fafc" fontSize="18" fontWeight="800">{count}</text>
            <text className="function-exponent-chain-week" x={x} y="250" textAnchor="middle" fill="#cbd5e1" fontSize="11">
              {copy.weekFormat.replace("{n}", String(week))}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

const WorkedExample = ({
  number,
  label,
  title,
  question,
  solutionLabel,
  children,
}: {
  number: number;
  label: string;
  title: string;
  question: ReactNode;
  solutionLabel: string;
  children: ReactNode;
}) => (
  <article className="border-b border-white/10 pb-6 last:border-b-0">
    <h3 className="font-display text-base font-bold text-cyan-100">
      <span className="mr-2 text-sm font-black text-cyan-300">{label} {number} ·</span>
      {title}
    </h3>
    <div className="mt-3 font-body text-sm leading-relaxed text-white/85">{question}</div>
    <div className="mt-4">
      <p className="font-display text-sm font-bold text-white/70">{solutionLabel}</p>
      {children}
    </div>
  </article>
);

const SmaFungsiEksponenPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(graphTranslations, language);
  const exponentGraphCopy = pickLang(exponentGraphSectionTranslations, language);
  const [base, setBase] = useState(2);
  const [baseCaseId, setBaseCaseId] = useState<BaseCaseId>("growth");
  const [horizontalShift, setHorizontalShift] = useState(0);
  const [verticalShift, setVerticalShift] = useState(0);
  const activeBaseCase = baseCases.find(({ id }) => id === baseCaseId) ?? baseCases[0];

  return (
    <div className="animation-submaterial-route sma-exponent-logarithm-route sma-function-exponent-page relative min-h-screen overflow-x-clip gradient-space text-white">
      <Starfield />
      <PageNavigation prevPath="/sma/buku-animasi/eksponen-dan-logaritma" />

      <main className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-16 pt-12 md:px-6">
        <header className="relative mb-5 overflow-hidden rounded-3xl border border-cyan-300/25 bg-gradient-to-br from-cyan-950/90 via-indigo-950/80 to-fuchsia-950/70 p-4 shadow-[0_0_60px_rgba(34,211,238,0.14)] md:p-5">
          <div className="absolute -right-20 -top-24 h-48 w-48 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-fuchsia-500/15 blur-3xl" />
          <div className="relative grid items-center gap-4 md:grid-cols-[1.15fr_.85fr]">
            <div>
              <div className="function-exponent-color-surface function-exponent-tone-cyan mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-200/35 bg-cyan-300/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-cyan-100">
                <BookOpen className="h-3.5 w-3.5" />
                Buku Animasi Matematika SMA
              </div>
              <p className="mb-1 font-body text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-200/70">Bab · Fungsi dan Pemodelan</p>
              <h1 className="font-display text-2xl font-black leading-tight text-white md:text-4xl">
                Fungsi <span className="text-cyan-300 text-glow-cyan">Eksponen</span>
              </h1>
              <p className="mt-2 max-w-2xl font-body text-sm leading-6 text-white/75">
                Membaca perubahan yang berlipat ganda: dari rantai perbuatan baik, pantulan bola, bunga majemuk, hingga peluruhan radioaktif.
              </p>
            </div>
            <div className="relative mx-auto w-full max-w-sm">
              <ExponentialGraph base={2} horizontalShift={0} verticalShift={0} idPrefix="hero" copy={copy} showEquation={false} showScaleNote={false} />
            </div>
          </div>
        </header>

        <div className="space-y-4">
          <Accordion title="Saat perubahan kecil menjadi besar" eyebrow="Fenomena pembuka · amati polanya" icon={<Sparkles className="h-5 w-5" />} tone="amber">
            <ColorCard tone="amber">
              <div className="flex gap-3">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-yellow-200" />
                <p className="font-body text-sm leading-relaxed text-amber-50/90">
                  Banyak fenomena tidak bertambah dengan selisih tetap. Nilainya justru <strong className="text-yellow-200">dikalikan oleh faktor yang sama</strong> pada setiap langkah. Pola inilah yang menjadi pintu masuk fungsi eksponen.
                </p>
              </div>
            </ColorCard>
            <div className="grid gap-4">
              <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/5 p-4">
                <div className="mb-3 flex items-center gap-2">
                  <CircleDot className="h-5 w-5 text-cyan-200" />
                  <h2 className="font-display text-base font-bold text-cyan-100">Fenomena A · rantai perbuatan baik</h2>
                </div>
                <p className="font-body text-sm leading-relaxed text-white/75">{copy.goodDeedsScenario}</p>
                <GoodDeedsIllustration copy={copy} />
                <div className="text-center text-cyan-100">
                  <BlockMath math="N(n)=2^n" />
                  <p className="font-body text-xs leading-relaxed text-white/60">{copy.goodDeedsInterpretation}</p>
                </div>
              </div>
              <div className="rounded-2xl border border-amber-300/20 bg-amber-400/5 p-4">
                <div className="mb-3 flex items-center gap-2">
                  <Activity className="h-5 w-5 text-amber-200" />
                  <h2 className="font-display text-base font-bold text-amber-100">Fenomena B · pantulan bola</h2>
                </div>
                <p className="font-body text-sm leading-relaxed text-white/75">Bola dijatuhkan dari ketinggian 8 m. Setiap pantulan mencapai setengah tinggi sebelumnya.</p>
                <BounceIllustration />
                <Formula tone="amber">h(x)=8\left(\frac12\right)^x</Formula>
                <p className="font-body text-xs leading-relaxed text-white/60">Karena faktor pengali <InlineMath math="\frac12" /> lebih kecil dari 1, tinggi bola semakin mendekati nol.</p>
              </div>
            </div>
          </Accordion>

          <Accordion title="Apa yang dimaksud fungsi eksponen?" eyebrow="Bagian 1 · definisi dan syarat" icon={<Target className="h-5 w-5" />} tone="cyan">
            <ColorCard tone="cyan">
              <p className="font-body text-sm leading-relaxed text-cyan-50/85">
                Fungsi eksponen adalah fungsi yang <strong className="text-cyan-100">variabel bebasnya berada pada posisi pangkat</strong>. Bentuk umumnya:
              </p>
              <Formula>{"f(x)=b\\cdot a^x\\qquad\\text{atau}\\qquad y=b\\cdot a^x"}</Formula>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["a", "basis", "a > 0 dan a \\ne 1"],
                  ["x", "eksponen", "variabel bebas"],
                  ["b", "faktor awal", "b \\ne 0"],
                ].map(([symbol, label, note]) => (
                  <div key={symbol} className="rounded-xl bg-slate-950/35 p-3 text-center">
                    <p className="font-display text-2xl font-black text-cyan-200">{symbol}</p>
                    <p className="text-xs font-bold text-white">{label}</p>
                    <p className="mt-1 text-xs text-white/55"><InlineMath math={note} /></p>
                  </div>
                ))}
              </div>
            </ColorCard>
            <div className="grid gap-4 md:grid-cols-2">
              <ColorCard tone="violet">
                <h2 className="mb-2 font-display text-base font-bold text-violet-100">Bedakan posisi variabelnya</h2>
                <div className="space-y-2 font-body text-sm leading-relaxed text-white/75">
                  <p><InlineMath math="f(x)=x^2" /> adalah fungsi kuadrat: <InlineMath math="x" /> menjadi basis.</p>
                  <p><InlineMath math="f(x)=2^x" /> adalah fungsi eksponen: <InlineMath math="x" /> menjadi pangkat.</p>
                </div>
              </ColorCard>
              <ColorCard tone="rose">
                <h2 className="mb-2 font-display text-base font-bold text-rose-100">Tiga syarat penting</h2>
                <ul className="space-y-2 font-body text-sm leading-relaxed text-white/75">
                  <li><CheckCircle2 className="mr-2 inline h-4 w-4 text-rose-200" /><InlineMath math="a>0" /> agar pangkat pecahan tetap real.</li>
                  <li><CheckCircle2 className="mr-2 inline h-4 w-4 text-rose-200" /><InlineMath math="a\ne1" /> agar fungsi tidak konstan.</li>
                  <li><CheckCircle2 className="mr-2 inline h-4 w-4 text-rose-200" /><InlineMath math="b\ne0" /> agar nilai awal tidak selalu nol.</li>
                </ul>
              </ColorCard>
            </div>
          </Accordion>

          <Accordion title={exponentGraphCopy.title} eyebrow={exponentGraphCopy.eyebrow} icon={<BarChart3 className="h-5 w-5" />} tone="blue">
            <div className="space-y-4">
              <div className="grid gap-4 lg:grid-cols-2">
                <ExponentialTableGraph kind="growth" copy={exponentGraphCopy} />
                <ExponentialTableGraph kind="decay" copy={exponentGraphCopy} />
              </div>
              <ColorCard tone="violet">
                <h3 className="mb-2 font-display text-base font-extrabold text-violet-100">{exponentGraphCopy.propertiesTitle}</h3>
                <ul className="list-disc space-y-2 pl-5 font-body text-sm leading-relaxed text-white/85">
                  <li>{exponentGraphCopy.domain}</li>
                  <li>{exponentGraphCopy.range}</li>
                  <li>{exponentGraphCopy.intercept}</li>
                  <li>{exponentGraphCopy.asymptote}</li>
                  <li>{exponentGraphCopy.growth}</li>
                  <li>{exponentGraphCopy.decay}</li>
                </ul>
              </ColorCard>
            </div>
          </Accordion>

          <Accordion title="Laboratorium grafik: ubah basisnya!" eyebrow="Bagian 2 · visualisasi interaktif" icon={<BarChart3 className="h-5 w-5" />} tone="blue" allowOverflowContent>
            <div className="function-exponent-lab-frame">
              <ExponentialGraph base={base} horizontalShift={horizontalShift} verticalShift={verticalShift} idPrefix="lab" copy={copy} enableMagnifier />
              <div className="function-exponent-lab-scroll" role="region" aria-label="Kontrol laboratorium grafik" tabIndex={0}>
                <div className="space-y-4">
                  <div className="rounded-2xl border border-blue-300/20 bg-blue-400/5 p-4">
                    <ColorCard tone="blue" className="!px-6 !pb-9 !pt-6 shadow-none sm:!px-8 sm:!pb-10 sm:!pt-8">
                      <div className="space-y-6">
                        <h3 className="font-display text-sm font-bold">Rumus umum dan pergeseran grafik</h3>
                        <div className="rounded-xl bg-slate-950/25 py-5 text-center text-lg sm:py-7">
                          <InlineMath math="f(x)=a^{x-h}+k" />
                        </div>
                        <div className="grid gap-4 font-body text-sm leading-7 sm:grid-cols-2 sm:gap-6">
                          <p><strong>h &gt; 0</strong>: geser ke kanan; <strong>h &lt; 0</strong>: geser ke kiri.</p>
                          <p><strong>k &gt; 0</strong>: geser ke atas; <strong>k &lt; 0</strong>: geser ke bawah.</p>
                        </div>
                      </div>
                    </ColorCard>

                    <fieldset className="mt-5">
                      <legend className="mb-2 font-display text-sm font-bold">Pilih kasus basis a</legend>
                      <div className="grid grid-cols-2 gap-2">
                        {baseCases.map((baseCase) => (
                          <button
                            key={baseCase.id}
                            type="button"
                            aria-pressed={baseCase.id === baseCaseId}
                            onClick={() => {
                              setBaseCaseId(baseCase.id);
                              setBase(baseCase.initial);
                            }}
                            className={`rounded-xl border p-3 text-left transition ${baseCase.id === baseCaseId ? "border-blue-500 bg-blue-100" : "border-slate-200 bg-white hover:bg-blue-50"}`}
                          >
                            <span className="block font-display font-bold">{baseCase.title}</span>
                            <span className="mt-1 block text-xs">{baseCase.description}</span>
                          </button>
                        ))}
                      </div>
                    </fieldset>

                    <label htmlFor="basis-range" className="mt-5 block font-display text-sm font-bold">
                      Basis a <span className="text-2xl text-blue-700"><InlineMath math={formatBaseMath(base)} /></span>
                    </label>
                    <input
                      id="basis-range"
                      type="range"
                      min={activeBaseCase.min}
                      max={activeBaseCase.max}
                      step="1"
                      value={baseCaseId === "decay" ? Math.round(1 / base) : base}
                      onChange={(event) => {
                        const value = Number(event.currentTarget.value);
                        setBase(baseCaseId === "decay" ? 1 / value : value);
                      }}
                      className="mt-3 w-full accent-cyan-500"
                    />
                    <div className="mt-2 flex justify-between text-xs">
                      <span>{baseCaseId === "decay" ? "1/2" : activeBaseCase.min}</span>
                      <span>{baseCaseId === "decay" ? "penyebut n" : "bilangan bulat"}</span>
                      <span>{baseCaseId === "decay" ? `1/${activeBaseCase.max}` : activeBaseCase.max}</span>
                    </div>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="horizontal-shift" className="block font-display text-sm font-bold">
                          Geser kiri / kanan (h): <span className="text-blue-700">{horizontalShift > 0 ? `+${horizontalShift}` : horizontalShift}</span>
                        </label>
                        <input id="horizontal-shift" type="range" min="-4" max="4" step="1" value={horizontalShift} onChange={(event) => setHorizontalShift(Number(event.currentTarget.value))} className="mt-3 w-full accent-cyan-500" />
                        <div className="flex justify-between text-xs"><span>−4 kiri</span><span>0</span><span>+4 kanan</span></div>
                      </div>
                      <div>
                        <label htmlFor="vertical-shift" className="block font-display text-sm font-bold">
                          Geser atas / bawah (k): <span className="text-blue-700">{verticalShift > 0 ? `+${verticalShift}` : verticalShift}</span>
                        </label>
                        <input id="vertical-shift" type="range" min="-5" max="5" step="1" value={verticalShift} onChange={(event) => setVerticalShift(Number(event.currentTarget.value))} className="mt-3 w-full accent-cyan-500" />
                        <div className="flex justify-between text-xs"><span>−5 bawah</span><span>0</span><span>+5 atas</span></div>
                      </div>
                    </div>
                  </div>
                  <div className="grid gap-3 desktop:grid-cols-3 phone-land:grid-cols-2">
                    {[
                      ["Titik acuan", "(h,1+k)", "Saat x=h, nilai fungsi adalah 1+k."],
                      ["Asimtot horizontal", "y=k", "Grafik mendekati garis y=k."],
                      ["Domain", "\\mathbb{R}", "Semua bilangan real."],
                    ].map(([title, formula, description]) => (
                      <div key={title} className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                        <p className="text-xs font-bold text-white/55">{title}</p>
                        <p className="my-2 font-display text-xl font-black text-cyan-100"><InlineMath math={formula} /></p>
                        <p className="text-xs leading-relaxed text-white/55">{description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Accordion>

          <Accordion title="Aplikasi 1 · pertumbuhan eksponensial" eyebrow="Bagian 3 · faktor lebih besar dari satu" icon={<ArrowUpRight className="h-5 w-5" />} tone="emerald">
            <ColorCard tone="emerald">
              <p className="font-body text-sm leading-relaxed text-emerald-50/85">Gunakan model ini ketika kuantitas bertambah dengan persentase tetap dari nilai sebelumnya: populasi, pembiakan sel, atau bunga majemuk.</p>
              <Formula tone="emerald">y=b\cdot(1+r)^t</Formula>
              <div className="grid gap-3 sm:grid-cols-3 font-body text-xs text-white/70">
                <span><strong className="text-emerald-100">b</strong> = jumlah awal</span>
                <span><strong className="text-emerald-100">r</strong> = laju pertumbuhan</span>
                <span><strong className="text-emerald-100">t</strong> = banyak periode</span>
              </div>
            </ColorCard>
            <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/5 p-5">
              <div className="mb-3 flex items-center gap-2"><CircleDot className="h-5 w-5 text-emerald-200" /><h2 className="font-display text-lg font-bold text-emerald-100">Contoh · bunga majemuk</h2></div>
              <p className="font-body text-sm leading-relaxed text-white/80">Tabungan awal <strong className="text-white">Rp1.000.000.000,00</strong> mendapat bunga majemuk 6% per tahun. Berapa saldo setelah 10 tahun?</p>
              <Formula tone="emerald">{"y=1.000.000.000\\cdot(1+0{,}06)^{10}=1.000.000.000\\cdot1{,}06^{10}"}</Formula>
              <div className="flex flex-wrap items-center gap-3 font-body text-sm text-white/75"><ArrowUpRight className="h-5 w-5 text-emerald-200" /><span><InlineMath math="1{,}06^{10}\approx1{,}7908477" />, sehingga saldo akhir ≈</span><strong className="rounded-xl bg-emerald-300/15 px-3 py-2 text-emerald-100">Rp1.790.847.700,00</strong></div>
            </div>
          </Accordion>

          <Accordion title="Aplikasi 2 · peluruhan eksponensial" eyebrow="Bagian 4 · faktor antara nol dan satu" icon={<ArrowDownRight className="h-5 w-5" />} tone="violet">
            <ColorCard tone="violet">
              <p className="font-body text-sm leading-relaxed text-violet-50/85">Gunakan model ini ketika kuantitas berkurang secara proporsional: depresiasi kendaraan, efektivitas obat, atau peluruhan radioaktif.</p>
              <Formula tone="violet">{"y=b\\cdot(1-r)^t\\qquad\\text{atau}\\qquad m=m_0\\left(\\frac12\\right)^n"}</Formula>
              <p className="font-body text-xs leading-relaxed text-white/60"><InlineMath math="n=\frac{t}{T}" /> adalah banyaknya waktu paruh. Setiap satu waktu paruh, massa atau aktivitas menjadi setengahnya.</p>
            </ColorCard>
            <div className="rounded-2xl border border-violet-300/20 bg-violet-400/5 p-5">
              <div className="mb-3 flex items-center gap-2"><TrendingDown className="h-5 w-5 text-violet-200" /><h2 className="font-display text-lg font-bold text-violet-100">Contoh · depresiasi mobil</h2></div>
              <p className="font-body text-sm leading-relaxed text-white/80">Harga mobil Rp400.000.000,00 menyusut 12% per tahun. Estimasi harga lima tahun mendatang:</p>
              <Formula tone="violet">{"y=400.000.000\\cdot(1-0{,}12)^5=400.000.000\\cdot0{,}88^5"}</Formula>
              <p className="font-body text-sm text-white/75"><InlineMath math="0{,}88^5\approx0{,}52773" />, sehingga harga ≈ <strong className="text-violet-100">Rp211.092.000,00</strong> atau sekitar <strong className="text-violet-100">Rp211,09 juta</strong>.</p>
            </div>
          </Accordion>

          <Accordion title={copy.examplesTitle} eyebrow={copy.examplesEyebrow} icon={<BookOpen className="h-5 w-5" />} tone="rose">
            <div className="space-y-7">
              <WorkedExample number={1} label={copy.exampleLabel} title={copy.exampleFourTitle} question={(
                <>
                  <p>{copy.graphQuestion}</p>
                  <div className="my-2"><BlockMath math="f(x)=a^{x-h}+k" /></div>
                  <p>{copy.graphQuestionDetails}</p>
                  <ExponentialGraph
                    base={2}
                    horizontalShift={1}
                    verticalShift={2}
                    idPrefix="challenge"
                    copy={copy}
                    showEquation={false}
                    showScaleNote={false}
                    large
                    showReferenceAnnotations={false}
                    xDomain={[-2, 6]}
                    yDomain={[-2, 14]}
                  />
                </>
              )} solutionLabel={copy.workedSolution}>
                <p className="font-body text-sm leading-relaxed text-white/75">{copy.asymptoteAnswer}</p>
                <BlockMath math="y=2\Longrightarrow k=2" />
                <p className="font-body text-sm leading-relaxed text-white/75">{copy.referencePointAnswer}</p>
                <BlockMath math="h=1" />
                <p className="font-body text-sm leading-relaxed text-white/75">{copy.secondPointAnswer}</p>
                <BlockMath math="4=a^{2-1}+2\Longrightarrow a=2" />
                <p className="font-body text-sm leading-relaxed text-white/75">{copy.graphAnswer}</p>
                <BlockMath math="f(x)=2^{x-1}+2" />
              </WorkedExample>
              <WorkedExample number={2} label={copy.exampleLabel} title={copy.exampleOneTitle} question={<p>{copy.exampleOneQuestion}</p>} solutionLabel={copy.workedSolution}>
                <p className="font-body text-sm leading-relaxed text-white/75">{copy.exampleOneStepOne}</p>
                <BlockMath math="5=b\cdot a^0=b\Longrightarrow b=5" />
                <p className="font-body text-sm leading-relaxed text-white/75">{copy.exampleOneStepTwo}</p>
                <BlockMath math="40=5a^3\Longrightarrow a^3=8" />
                <p className="font-body text-sm leading-relaxed text-white/75">{copy.exampleOneStepThree}</p>
                <BlockMath math="a=\sqrt[3]{8}=2" />
                <BlockMath math="y=5\cdot2^x" />
              </WorkedExample>
              <WorkedExample number={3} label={copy.exampleLabel} title={copy.exampleTwoTitle} question={<p>{copy.exampleTwoQuestion}</p>} solutionLabel={copy.workedSolution}>
                <p className="font-body text-sm leading-relaxed text-white/75">{copy.exampleTwoStepOne}</p>
                <BlockMath math="n=\frac{32}{8}=4" />
                <p className="font-body text-sm leading-relaxed text-white/75">{copy.exampleTwoStepTwo}</p>
                <BlockMath math="m=16\left(\frac12\right)^4" />
                <p className="font-body text-sm leading-relaxed text-white/75">{copy.exampleTwoStepThree}</p>
                <BlockMath math="m=16\cdot\frac{1}{16}=1\,\mathrm{mCi}" />
              </WorkedExample>
              <WorkedExample number={4} label={copy.exampleLabel} title={copy.exampleThreeTitle} question={<p>{copy.exampleThreeQuestion}</p>} solutionLabel={copy.workedSolution}>
                <p className="font-body text-sm leading-relaxed text-white/75">{copy.exampleThreeStepOne}</p>
                <BlockMath math="2^x>0,\quad x\in\mathbb{R}" />
                <p className="font-body text-sm leading-relaxed text-white/75">{copy.exampleThreeStepTwo}</p>
                <BlockMath math="2^x\ne0" />
                <p className="font-body text-sm leading-relaxed text-white/75">{copy.exampleThreeStepThree}</p>
                <BlockMath math="\lim_{x\to-\infty}2^x=0" />
              </WorkedExample>
            </div>
          </Accordion>
        </div>

        <div className="mt-12 grid gap-10 border-t border-white/10 pt-8 lg:grid-cols-2">
          <section aria-labelledby="exponential-summary-heading">
            <h2 id="exponential-summary-heading" className="mb-4 flex items-center gap-2 font-display text-lg font-bold text-cyan-100">
              <BookOpen className="h-5 w-5" />{copy.summaryTitle}
            </h2>
            <ul className="space-y-4 font-body text-sm leading-relaxed text-white/75">
              <li>{copy.summaryDefinition} <InlineMath math="f(x)=b\cdot a^x" /></li>
              <li>{copy.summaryConditions} <InlineMath math="a>0,\ a\ne1,\ b\ne0" /></li>
              <li>{copy.summaryBehavior} <InlineMath math="a>1" />: {copy.summaryIncrease}; <InlineMath math="0<a<1" />: {copy.summaryDecrease}.</li>
              <li>{copy.summaryModels} <InlineMath math="y=b(1+r)^t" />; <InlineMath math="y=b(1-r)^t" />.</li>
              <li>{copy.summaryShift} <InlineMath math="f(x)=a^{x-h}+k,\quad y=k,\quad(h,1+k)" />.</li>
            </ul>
          </section>
          <section aria-labelledby="exponential-tips-heading">
            <h2 id="exponential-tips-heading" className="mb-4 flex items-center gap-2 font-display text-lg font-bold text-amber-100">
              <Lightbulb className="h-5 w-5" />{copy.tipsTitle}
            </h2>
            <ul className="space-y-4 font-body text-sm leading-relaxed text-white/75">
              <li>{copy.tipVariable}</li>
              <li>{copy.tipRates} <InlineMath math="1+r" /> / <InlineMath math="1-r" />.</li>
              <li>{copy.tipHorizontal}</li>
              <li>{copy.tipBase} <InlineMath math="\frac{y_2-k}{y_1-k}" />.</li>
              <li>{copy.tipVerify}</li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
};

export default SmaFungsiEksponenPage;