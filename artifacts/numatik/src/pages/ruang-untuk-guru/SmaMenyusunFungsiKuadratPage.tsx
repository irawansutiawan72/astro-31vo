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
  title: "Menyusun Fungsi Kuadrat",
  subtitle: "SMA · Fungsi Kuadrat · Menyusun Fungsi Kuadrat",
  greeting: "Hai, Sobat Numatik!",
  intro: "Persamaan kuadrat bisa disusun dari informasi yang berbeda: akar-akarnya, titik puncak dan satu titik lain, atau tiga titik pada grafik. Memilih bentuk yang cocok membuat kita lebih cepat membangun model, misalnya saat mengetahui titik potong dan bentuk suatu lintasan.",
  summaryTitle: "Ringkasan Intisari",
  summary: "Pilih bentuk fungsi berdasarkan data yang diketahui. Gunakan bentuk faktor jika akar diketahui, bentuk puncak jika titik puncak tersedia, atau bentuk umum jika ada tiga titik yang dilalui grafik. Setelah itu, sederhanakan dan cek kembali dengan memasukkan data awal.",
  generalTitle: "Tiga bentuk untuk menyusun fungsi",
  rootsTitle: "Diketahui akar-akar",
  rootsDescription: "Jika akar-akar dan satu nilai pengali diketahui, masukkan setiap akar sebagai faktor. Nilai pengali menentukan lebar dan arah buka parabola.",
  vertexTitle: "Diketahui titik puncak dan satu titik",
  vertexDescription: "Mulai dari bentuk puncak, lalu gunakan titik lain untuk menentukan nilai pengali. Titik tersebut tidak boleh memiliki absis yang sama dengan puncak.",
  pointsTitle: "Diketahui tiga titik",
  pointsDescription: "Gunakan bentuk umum. Substitusikan setiap titik untuk membentuk tiga persamaan, lalu selesaikan sistemnya untuk mendapatkan semua koefisien.",
  methodTitle: "Pilih informasi yang paling sesuai",
  methodSteps: [
    "Catat data yang diketahui: akar, titik puncak, atau titik-titik pada grafik.",
    "Pilih bentuk faktor, bentuk puncak, atau bentuk umum sesuai informasi tersebut.",
    "Substitusikan data ke bentuk pilihan untuk menentukan koefisien yang belum diketahui.",
    "Sederhanakan jika diminta bentuk umum.",
    "Cek hasil dengan memasukkan kembali data awal ke fungsi yang diperoleh.",
  ],
  interactiveTitle: "Perakit Fungsi dari Akar",
  interactiveIntro: "Pilih dua akar berbeda dan ubah pengalinya. Amati bagaimana bentuk faktor berkembang menjadi bentuk umum serta bagaimana parabola berubah.",
  rootOneLabel: "Akar pertama",
  rootTwoLabel: "Akar kedua",
  scaleLabel: "Pengali",
  factoredLabel: "Bentuk faktor",
  expandedLabel: "Bentuk umum",
  vertexOutputLabel: "Titik puncak",
  yInterceptLabel: "Potongan sumbu tegak",
  graphAria: "Grafik parabola interaktif yang dibangun dari dua akar pilihan.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Bertahap",
  question: "Soal",
  solution: "Pembahasan",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  prompts: [
    "Susun fungsi kuadrat yang memiliki akar-akar berikut dan koefisien kuadrat yang diberikan.",
    "Susun fungsi kuadrat yang memiliki titik puncak dan melalui titik berikut.",
    "Tentukan fungsi kuadrat yang melalui ketiga titik berikut dengan menggunakan bentuk umum.",
  ],
  stepTexts: [
    ["Gunakan bentuk faktor karena kedua akar diketahui.", "Masukkan nilai akar dan pengali ke dalam bentuk faktor.", "Kalikan kedua faktor untuk mendapatkan bentuk umum.", "Periksa bahwa kedua akar membuat fungsi bernilai nol."],
    ["Mulai dari bentuk puncak karena koordinat puncak diketahui.", "Substitusikan titik lain untuk menentukan pengali.", "Masukkan pengali yang ditemukan ke bentuk puncak.", "Kembangkan bentuk tersebut untuk memperoleh bentuk umum.", "Cek fungsi pada titik puncak dan titik yang diberikan."],
    ["Tuliskan bentuk umum fungsi kuadrat.", "Gunakan titik pertama untuk menentukan konstanta.", "Substitusikan titik kedua dan ketiga untuk membentuk dua persamaan.", "Selesaikan sistem persamaan untuk menemukan koefisien kuadrat dan linear.", "Susun fungsi lengkap dari semua koefisien.", "Substitusikan ketiga titik untuk memeriksa hasil."],
  ],
  conclusions: [
    "Fungsi yang diperoleh memiliki akar sesuai data dan koefisien kuadrat yang diminta.",
    "Bentuk puncak langsung memperlihatkan titik puncak, sedangkan pengali diperoleh dari titik tambahan.",
    "Sistem tiga persamaan menentukan tepat satu fungsi kuadrat yang melalui ketiga titik tersebut.",
  ],
  tipsTitle: "Tips & trik",
  tips: [
    "Akar r menjadi faktor x−r; teliti tanda ketika akarnya negatif.",
    "Bentuk puncak paling praktis jika koordinat puncak sudah diketahui.",
    "Saat memakai bentuk umum, substitusikan titik dengan rapi agar tanda tidak tertukar.",
    "Tiga titik harus memiliki absis berbeda supaya koefisien dapat ditentukan secara tunggal.",
    "Selalu uji fungsi akhir dengan seluruh informasi soal.",
  ],
  closing: "Sip! Sekarang kamu bisa merakit fungsi dari akar, puncak, maupun beberapa titik. Kenali dulu data yang tersedia—lalu pilih bentuk yang paling memudahkan!",
};

type T = typeof id;

const en: T = {
  title: "Constructing a Quadratic Function",
  subtitle: "High School · Quadratic Functions · Constructing a Quadratic Function",
  greeting: "Hi, Numatik friends!",
  intro: "A quadratic function can be built from different information: its roots, its vertex and another point, or three points on its graph. Choosing a suitable form makes the construction quicker—for example, when modelling a path from its intercepts and shape.",
  summaryTitle: "Key Idea",
  summary: "Choose the function form that matches the information you know. Use factored form when the roots are given, vertex form when the vertex is known, or general form when the graph passes through three points. Then simplify and check by substituting the original data.",
  generalTitle: "Three forms for constructing a function",
  rootsTitle: "Given the roots",
  rootsDescription: "If the roots and a leading multiplier are known, write each root as a factor. The multiplier controls the parabola's width and opening direction.",
  vertexTitle: "Given a vertex and another point",
  vertexDescription: "Start with vertex form, then use the other point to determine the multiplier. Its horizontal coordinate must differ from that of the vertex.",
  pointsTitle: "Given three points",
  pointsDescription: "Use general form. Substitute each point to create three equations, then solve the system for all coefficients.",
  methodTitle: "Choose the information that fits",
  methodSteps: [
    "List the given data: roots, a vertex, or points on the graph.",
    "Choose factored, vertex, or general form to match the information.",
    "Substitute the data into that form to find any unknown coefficients.",
    "Expand if general form is requested.",
    "Check the result by substituting the original data into the function.",
  ],
  interactiveTitle: "Build a Function from Its Roots",
  interactiveIntro: "Choose two distinct roots and change the multiplier. Watch the factored form expand into general form and see how the parabola changes.",
  rootOneLabel: "First root",
  rootTwoLabel: "Second root",
  scaleLabel: "Multiplier",
  factoredLabel: "Factored form",
  expandedLabel: "General form",
  vertexOutputLabel: "Vertex",
  yInterceptLabel: "Vertical-axis intercept",
  graphAria: "An interactive parabola constructed from two selected roots.",
  animate: "Play animation",
  pause: "Pause animation",
  examplesTitle: "Worked Examples",
  question: "Question",
  solution: "Working",
  result: "Conclusion",
  difficulty: ["Easy", "Medium", "Hard"],
  prompts: [
    "Construct a quadratic function with the following roots and quadratic coefficient.",
    "Construct a quadratic function with the given vertex that also passes through the following point.",
    "Find the quadratic function through the three given points using general form.",
  ],
  stepTexts: [
    ["Use factored form because both roots are known.", "Insert the roots and multiplier into factored form.", "Multiply the factors to obtain general form.", "Check that both roots make the function equal to zero."],
    ["Start with vertex form because the vertex is known.", "Substitute the other point to determine the multiplier.", "Insert the multiplier into vertex form.", "Expand to obtain general form.", "Check the function at the vertex and the given point."],
    ["Write the general form of a quadratic function.", "Use the first point to determine the constant.", "Substitute the second and third points to form two equations.", "Solve the system to find the quadratic and linear coefficients.", "Assemble the complete function from its coefficients.", "Substitute all three points to verify the result."],
  ],
  conclusions: [
    "The resulting function has the specified roots and quadratic coefficient.",
    "Vertex form shows the vertex directly, and the additional point determines the multiplier.",
    "The three equations determine exactly one quadratic function through the given points.",
  ],
  tipsTitle: "Tips & tricks",
  tips: [
    "A root r gives the factor x−r; take care with the sign when the root is negative.",
    "Vertex form is most convenient when the vertex coordinates are known.",
    "When using general form, substitute each point carefully to avoid sign errors.",
    "The three points need distinct horizontal coordinates to determine the coefficients uniquely.",
    "Always test the final function against all the information in the question.",
  ],
  closing: "Great! You can now build a function from roots, a vertex, or several points. First identify the available information, then choose the form that makes the work easiest!",
};

const msMY: T = {
  title: "Membina Fungsi Kuadratik",
  subtitle: "Sekolah Menengah · Fungsi Kuadratik · Membina Fungsi Kuadratik",
  greeting: "Hai, Sobat Numatik!",
  intro: "Fungsi kuadratik boleh dibina daripada maklumat yang berbeza: punca-puncanya, titik puncak bersama satu titik lain, atau tiga titik pada graf. Bentuk yang sesuai memudahkan kita membina model, contohnya apabila mengetahui pintasan dan bentuk sesuatu lintasan.",
  summaryTitle: "Inti Pati",
  summary: "Pilih bentuk fungsi yang sepadan dengan maklumat yang diketahui. Gunakan bentuk faktor apabila punca diberi, bentuk puncak apabila titik puncak diketahui, atau bentuk umum apabila graf melalui tiga titik. Kemudian ringkaskan dan semak dengan menggantikan semula data asal.",
  generalTitle: "Tiga bentuk untuk membina fungsi",
  rootsTitle: "Diberi punca-punca",
  rootsDescription: "Jika punca dan pengali utama diketahui, tulis setiap punca sebagai faktor. Pengali menentukan kelebaran dan arah buka parabola.",
  vertexTitle: "Diberi titik puncak dan satu titik lain",
  vertexDescription: "Mulakan dengan bentuk puncak, kemudian gunakan titik lain untuk menentukan pengali. Koordinat mengufuk titik itu mestilah berbeza daripada titik puncak.",
  pointsTitle: "Diberi tiga titik",
  pointsDescription: "Gunakan bentuk umum. Gantikan setiap titik untuk membina tiga persamaan, kemudian selesaikan sistemnya bagi mendapatkan semua pekali.",
  methodTitle: "Pilih maklumat yang paling sesuai",
  methodSteps: [
    "Catat data yang diketahui: punca, titik puncak atau titik pada graf.",
    "Pilih bentuk faktor, bentuk puncak atau bentuk umum mengikut maklumat tersebut.",
    "Gantikan data ke dalam bentuk pilihan untuk menentukan pekali yang belum diketahui.",
    "Kembangkan jika bentuk umum diminta.",
    "Semak hasil dengan menggantikan semula data asal ke dalam fungsi.",
  ],
  interactiveTitle: "Bina Fungsi daripada Puncanya",
  interactiveIntro: "Pilih dua punca yang berbeza dan ubah pengali. Perhatikan bentuk faktor dikembangkan menjadi bentuk umum dan lihat perubahan parabola.",
  rootOneLabel: "Punca pertama",
  rootTwoLabel: "Punca kedua",
  scaleLabel: "Pengali",
  factoredLabel: "Bentuk faktor",
  expandedLabel: "Bentuk umum",
  vertexOutputLabel: "Titik puncak",
  yInterceptLabel: "Pintasan paksi tegak",
  graphAria: "Graf parabola interaktif yang dibina daripada dua punca pilihan.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Berperingkat",
  question: "Soalan",
  solution: "Langkah penyelesaian",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  prompts: [
    "Bina fungsi kuadratik yang mempunyai punca-punca dan pekali kuadratik berikut.",
    "Bina fungsi kuadratik yang mempunyai titik puncak berikut dan melalui titik yang diberi.",
    "Cari fungsi kuadratik yang melalui ketiga-tiga titik yang diberi dengan menggunakan bentuk umum.",
  ],
  stepTexts: [
    ["Gunakan bentuk faktor kerana kedua-dua punca diketahui.", "Masukkan punca dan pengali ke dalam bentuk faktor.", "Darabkan faktor untuk memperoleh bentuk umum.", "Semak bahawa kedua-dua punca menjadikan nilai fungsi sifar."],
    ["Mulakan dengan bentuk puncak kerana titik puncak diketahui.", "Gantikan titik lain untuk menentukan pengali.", "Masukkan pengali yang diperoleh ke dalam bentuk puncak.", "Kembangkan bentuk itu untuk mendapatkan bentuk umum.", "Semak fungsi pada titik puncak dan titik yang diberi."],
    ["Tulis bentuk umum fungsi kuadratik.", "Gunakan titik pertama untuk menentukan pemalar.", "Gantikan titik kedua dan ketiga untuk membentuk dua persamaan.", "Selesaikan sistem untuk mendapatkan pekali kuadratik dan linear.", "Bina fungsi lengkap daripada pekalinya.", "Gantikan ketiga-tiga titik untuk menyemak hasil."],
  ],
  conclusions: [
    "Fungsi yang diperoleh mempunyai punca dan pekali kuadratik seperti yang diminta.",
    "Bentuk puncak terus menunjukkan titik puncak, manakala titik tambahan menentukan pengali.",
    "Tiga persamaan menentukan tepat satu fungsi kuadratik yang melalui ketiga-tiga titik.",
  ],
  tipsTitle: "Petua & helah",
  tips: [
    "Punca r memberikan faktor x−r; teliti tanda apabila puncanya negatif.",
    "Bentuk puncak paling mudah digunakan jika koordinat titik puncak diketahui.",
    "Apabila menggunakan bentuk umum, gantikan setiap titik dengan cermat supaya tanda tidak tersilap.",
    "Tiga titik perlu mempunyai koordinat mengufuk yang berbeza supaya pekali dapat ditentukan secara tunggal.",
    "Sentiasa uji fungsi akhir dengan semua maklumat dalam soalan.",
  ],
  closing: "Bagus! Kini kamu boleh membina fungsi daripada punca, titik puncak atau beberapa titik. Kenal pasti dahulu maklumat yang ada, kemudian pilih bentuk yang paling memudahkan!",
};

const ja: T = {
  title: "二次関数を決める",
  subtitle: "高校 · 二次関数 · 二次関数の決定",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "二次関数は、解、頂点ともう一点、またはグラフ上の三点など、さまざまな情報から決められます。情報に合う形を選べば、交点や軌道の形が分かっているときも効率よく式を作れます。",
  summaryTitle: "要点",
  summary: "分かっている情報に合わせて関数の形を選びます。解が分かるときは因数分解形、頂点が分かるときは頂点形式、三点を通るときは一般形を使います。最後に整理し、与えられた情報を代入して確かめましょう。",
  generalTitle: "関数を決める三つの形",
  rootsTitle: "解が分かっている場合",
  rootsDescription: "解と先頭の係数が分かれば、それぞれの解を因数として表します。係数は放物線の幅と開く向きを決めます。",
  vertexTitle: "頂点ともう一点が分かっている場合",
  vertexDescription: "頂点形式から始め、もう一点を使って係数を決めます。その点のx座標は頂点のx座標と異なる必要があります。",
  pointsTitle: "三点が分かっている場合",
  pointsDescription: "一般形を使います。各点を代入して三つの方程式を作り、連立方程式を解いてすべての係数を求めます。",
  methodTitle: "使いやすい情報を選ぼう",
  methodSteps: [
    "与えられた情報が解、頂点、グラフ上の点のどれかを書き出します。",
    "情報に合わせて因数分解形、頂点形式、一般形を選びます。",
    "情報を選んだ形に代入し、未知の係数を求めます。",
    "一般形が必要なら展開します。",
    "元の情報を関数に代入して、答えを確認します。",
  ],
  interactiveTitle: "解から関数を組み立てる",
  interactiveIntro: "異なる二つの解を選び、係数を変えてみましょう。因数分解形が一般形へ展開され、放物線がどう変わるか観察できます。",
  rootOneLabel: "一つ目の解",
  rootTwoLabel: "二つ目の解",
  scaleLabel: "係数",
  factoredLabel: "因数分解形",
  expandedLabel: "一般形",
  vertexOutputLabel: "頂点",
  yInterceptLabel: "縦軸との交点",
  graphAria: "選んだ二つの解から作られたインタラクティブな放物線グラフです。",
  animate: "アニメーション再生",
  pause: "アニメーション一時停止",
  examplesTitle: "段階別の例題",
  question: "問題",
  solution: "解き方",
  result: "結論",
  difficulty: ["基本", "標準", "発展"],
  prompts: [
    "次の解と二次の係数をもつ二次関数を作りましょう。",
    "次の頂点をもち、指定された点を通る二次関数を作りましょう。",
    "一般形を使って、指定された三点を通る二次関数を求めましょう。",
  ],
  stepTexts: [
    ["二つの解が分かっているので因数分解形を使います。", "解と係数を因数分解形に代入します。", "二つの因数を展開して一般形にします。", "二つの解で関数値が0になることを確かめます。"],
    ["頂点が分かっているので頂点形式から始めます。", "もう一点を代入して係数を決めます。", "求めた係数を頂点形式に入れます。", "展開して一般形を求めます。", "頂点と指定された点で関数値を確認します。"],
    ["二次関数の一般形を書きます。", "最初の点を使って定数項を求めます。", "二つ目と三つ目の点を代入し、二つの方程式を作ります。", "連立方程式を解き、二次と一次の係数を求めます。", "すべての係数から関数を完成させます。", "三点を代入して結果を確認します。"],
  ],
  conclusions: [
    "求めた関数は指定された解と二次の係数をもちます。",
    "頂点形式から頂点が分かり、もう一点から係数が決まります。",
    "三つの方程式から、三点を通る二次関数が一つに決まります。",
  ],
  tipsTitle: "ヒント",
  tips: [
    "解がrなら因数はx−rです。解が負のときは符号に注意しましょう。",
    "頂点の座標が分かっている場合は頂点形式が便利です。",
    "一般形を使うときは、符号を間違えないよう点を丁寧に代入します。",
    "係数を一意に決めるには、三点のx座標が異なる必要があります。",
    "最後に、問題で与えられたすべての情報を使って確認しましょう。",
  ],
  closing: "よくできました！解、頂点、複数の点から関数を組み立てられるようになりましたね。まず情報を整理し、最も使いやすい形を選びましょう！",
};

const zhCN: T = {
  title: "构造二次函数",
  subtitle: "高中 · 二次函数 · 构造二次函数",
  greeting: "嗨，Numatik伙伴们！",
  intro: "我们可以根据不同信息构造二次函数：已知根、顶点和另一个点，或图像上的三个点。选择合适的形式能更快地建立模型，例如已知轨迹的交点和形状时。",
  summaryTitle: "核心要点",
  summary: "根据已知信息选择函数形式。已知根时用因式形式，已知顶点时用顶点式，图像经过三个点时用一般式。整理后，再代入原始信息进行检验。",
  generalTitle: "构造函数的三种形式",
  rootsTitle: "已知根",
  rootsDescription: "已知两个根和二次项系数时，把每个根写成一个因式。系数决定抛物线的宽窄和开口方向。",
  vertexTitle: "已知顶点和另一个点",
  vertexDescription: "先写顶点式，再用另一个点确定系数。该点的横坐标不能与顶点的横坐标相同。",
  pointsTitle: "已知三个点",
  pointsDescription: "使用一般式。分别代入三个点，建立三个方程，再解方程组求出所有系数。",
  methodTitle: "选择最合适的已知信息",
  methodSteps: [
    "整理已知条件：根、顶点或图像上的点。",
    "根据条件选择因式形式、顶点式或一般式。",
    "把已知条件代入所选形式，求出未知系数。",
    "如果需要一般式，就展开并整理。",
    "把原始条件重新代入函数，检查结果。",
  ],
  interactiveTitle: "从根构造函数",
  interactiveIntro: "选择两个不同的根并调整系数。观察因式形式如何展开为一般式，以及抛物线如何变化。",
  rootOneLabel: "第一个根",
  rootTwoLabel: "第二个根",
  scaleLabel: "系数",
  factoredLabel: "因式形式",
  expandedLabel: "一般式",
  vertexOutputLabel: "顶点",
  yInterceptLabel: "与竖轴的交点",
  graphAria: "根据所选两个根构造的交互式抛物线图。",
  animate: "播放动画",
  pause: "暂停动画",
  examplesTitle: "分级例题",
  question: "题目",
  solution: "解题过程",
  result: "结论",
  difficulty: ["简单", "中等", "困难"],
  prompts: [
    "构造一个具有下列根和二次项系数的二次函数。",
    "构造一个具有指定顶点并经过所给点的二次函数。",
    "使用一般式求经过所给三个点的二次函数。",
  ],
  stepTexts: [
    ["已知两个根，因此使用因式形式。", "把根和系数代入因式形式。", "展开两个因式，得到一般式。", "检查两个根代入后函数值都为零。"],
    ["已知顶点，因此从顶点式开始。", "代入另一个点，求出系数。", "将求得的系数写入顶点式。", "展开得到一般式。", "检查函数在顶点和给定点处的值。"],
    ["写出二次函数的一般式。", "用第一个点确定常数项。", "代入第二、第三个点，建立两个方程。", "解方程组，求出二次项和一次项系数。", "根据所有系数写出完整函数。", "代入三个点检验结果。"],
  ],
  conclusions: [
    "所得函数具有题目要求的根和二次项系数。",
    "顶点式直接体现顶点，另一个点则帮助确定系数。",
    "三个方程唯一确定了经过这三个点的二次函数。",
  ],
  tipsTitle: "技巧提示",
  tips: [
    "根为r时，对应因式是x−r；根为负数时要特别注意符号。",
    "已知顶点坐标时，顶点式最方便。",
    "使用一般式时，逐点仔细代入，避免符号错误。",
    "三个点的横坐标必须互不相同，才能唯一确定系数。",
    "最后用题目给出的所有信息检验函数。",
  ],
  closing: "做得好！现在你能根据根、顶点或多个点构造函数了。先整理已知条件，再选择最方便的形式吧！",
};

const ru: T = {
  title: "Составление квадратичной функции",
  subtitle: "Старшая школа · Квадратичная функция · Составление функции",
  greeting: "Привет, друзья Numatik!",
  intro: "Квадратичную функцию можно составить по разным данным: корням, вершине и ещё одной точке или трём точкам графика. Подходящая форма упрощает работу, например при моделировании траектории по её пересечениям и форме.",
  summaryTitle: "Главная идея",
  summary: "Выберите форму функции по известным данным. Если известны корни, используйте разложение на множители; если вершина — форму с вершиной; если график проходит через три точки — общий вид. Затем упростите выражение и проверьте его по исходным данным.",
  generalTitle: "Три формы для составления функции",
  rootsTitle: "Известны корни",
  rootsDescription: "Если известны корни и старший коэффициент, запишите каждый корень как множитель. Коэффициент задаёт ширину и направление ветвей параболы.",
  vertexTitle: "Известны вершина и ещё одна точка",
  vertexDescription: "Начните с формы с вершиной, а коэффициент найдите по другой точке. Её абсцисса должна отличаться от абсциссы вершины.",
  pointsTitle: "Известны три точки",
  pointsDescription: "Используйте общий вид. Подставьте каждую точку, составьте три уравнения и решите систему, чтобы найти все коэффициенты.",
  methodTitle: "Выберите подходящие исходные данные",
  methodSteps: [
    "Запишите, что дано: корни, вершина или точки графика.",
    "Выберите форму с множителями, с вершиной или общий вид.",
    "Подставьте данные в выбранную форму и найдите неизвестные коэффициенты.",
    "Раскройте скобки, если требуется общий вид.",
    "Проверьте результат, подставив исходные данные в функцию.",
  ],
  interactiveTitle: "Составление функции по корням",
  interactiveIntro: "Выберите два различных корня и измените коэффициент. Наблюдайте, как форма с множителями раскрывается в общий вид и как меняется парабола.",
  rootOneLabel: "Первый корень",
  rootTwoLabel: "Второй корень",
  scaleLabel: "Коэффициент",
  factoredLabel: "Форма с множителями",
  expandedLabel: "Общий вид",
  vertexOutputLabel: "Вершина",
  yInterceptLabel: "Пересечение с вертикальной осью",
  graphAria: "Интерактивная парабола, построенная по двум выбранным корням.",
  animate: "Запустить анимацию",
  pause: "Приостановить анимацию",
  examplesTitle: "Примеры по шагам",
  question: "Задача",
  solution: "Решение",
  result: "Вывод",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  prompts: [
    "Составьте квадратичную функцию с указанными корнями и квадратичным коэффициентом.",
    "Составьте квадратичную функцию с данной вершиной, проходящую через указанную точку.",
    "Найдите квадратичную функцию, проходящую через три заданные точки, используя общий вид.",
  ],
  stepTexts: [
    ["Используйте форму с множителями, так как оба корня известны.", "Подставьте корни и коэффициент в эту форму.", "Перемножьте скобки и получите общий вид.", "Убедитесь, что оба корня обращают функцию в ноль."],
    ["Начните с формы с вершиной, так как вершина известна.", "Подставьте другую точку и найдите коэффициент.", "Вставьте найденный коэффициент в форму с вершиной.", "Раскройте скобки и получите общий вид.", "Проверьте функцию в вершине и заданной точке."],
    ["Запишите общий вид квадратичной функции.", "Используйте первую точку, чтобы найти свободный член.", "Подставьте вторую и третью точки и составьте два уравнения.", "Решите систему и найдите квадратичный и линейный коэффициенты.", "Составьте функцию по всем коэффициентам.", "Подставьте три точки и проверьте результат."],
  ],
  conclusions: [
    "Полученная функция имеет заданные корни и квадратичный коэффициент.",
    "Форма с вершиной сразу задаёт вершину, а дополнительная точка помогает найти коэффициент.",
    "Три уравнения однозначно задают квадратичную функцию, проходящую через эти точки.",
  ],
  tipsTitle: "Советы и приёмы",
  tips: [
    "Корню r соответствует множитель x−r; особенно внимательно следите за знаком отрицательного корня.",
    "Форма с вершиной удобнее всего, когда известны координаты вершины.",
    "При использовании общего вида подставляйте точки внимательно, чтобы не ошибиться со знаками.",
    "Для однозначного определения коэффициентов абсциссы трёх точек должны различаться.",
    "Всегда проверяйте итоговую функцию по всем данным задачи.",
  ],
  closing: "Отлично! Теперь вы умеете составлять функцию по корням, вершине или нескольким точкам. Сначала определите, что известно, а затем выберите наиболее удобную форму!",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const problemMath = [
  String.raw`r_1=-1,\quad r_2=3,\quad a=2`,
  String.raw`V=(2,-3),\quad P=(0,5)`,
  String.raw`P_1=(0,2),\quad P_2=(1,1),\quad P_3=(2,4)`,
];

const workedMath = [
  [
    String.raw`f(x)=a(x-r_1)(x-r_2)`,
    String.raw`f(x)=2(x+1)(x-3)`,
    String.raw`f(x)=2(x^2-2x-3)`,
    String.raw`f(x)=2x^2-4x-6`,
  ],
  [
    String.raw`f(x)=a(x-h)^2+k`,
    String.raw`5=a(0-2)^2-3\Rightarrow 8=4a\Rightarrow a=2`,
    String.raw`f(x)=2(x-2)^2-3`,
    String.raw`f(x)=2x^2-8x+5`,
    String.raw`f(2)=-3,\qquad f(0)=5`,
  ],
  [
    String.raw`f(x)=ax^2+bx+c`,
    String.raw`f(0)=2\Rightarrow c=2`,
    String.raw`f(1)=1\Rightarrow a+b+2=1\Rightarrow a+b=-1`,
    String.raw`f(2)=4\Rightarrow 4a+2b+2=4\Rightarrow 2a+b=1`,
    String.raw`\begin{cases}a+b=-1\\2a+b=1\end{cases}\Rightarrow a=2,\ b=-3`,
    String.raw`f(x)=2x^2-3x+2`,
  ],
];

const signedTerm = (coefficient: number, variable: string, language: Language) => {
  if (coefficient === 0) return "";
  const sign = coefficient < 0 ? "-" : "+";
  const magnitude = Math.abs(coefficient);
  const formatted = formatValue(magnitude, language);
  return `${sign}${variable && magnitude === 1 ? variable : `${formatted}${variable}`}`;
};

const formatValue = (value: number, language: Language) => {
  const rounded = Number(value.toFixed(2)).toString();
  return ["id", "ru"].includes(language) ? rounded.replace(".", "{,}") : rounded;
};

const formatFunction = (a: number, b: number, c: number, language: Language) => {
  const leading = a === 1 ? "" : a === -1 ? "-" : formatValue(a, language);
  return `f(x)=${leading}x^2${signedTerm(b, "x", language)}${signedTerm(c, "", language)}`;
};

const formatFactor = (root: number, language: Language) => {
  if (root === 0) return "x";
  return root < 0 ? `x+${formatValue(Math.abs(root), language)}` : `x-${formatValue(root, language)}`;
};

const formatFactoredFunction = (a: number, r1: number, r2: number, language: Language) => {
  const leading = a === 1 ? "" : a === -1 ? "-" : formatValue(a, language);
  return `f(x)=${leading}\\left(${formatFactor(r1, language)}\\right)\\left(${formatFactor(r2, language)}\\right)`;
};

const EquationCard = ({ math, tone = "cyan" }: { math: string; tone?: "cyan" | "amber" | "green" }) => {
  const tones = {
    cyan: "border-cyan-300/20 bg-cyan-300/[.07] text-cyan-50",
    amber: "border-amber-300/20 bg-amber-300/[.07] text-amber-50",
    green: "border-emerald-300/20 bg-emerald-300/[.07] text-emerald-50",
  };
  return <div className={`overflow-x-auto rounded-2xl border px-3 py-3 text-center sm:px-5 ${tones[tone]}`}><BlockMath math={math} /></div>;
};

const RootFunctionGraph = ({ a, roots, t, playing }: { a: number; roots: number[]; t: T; playing: boolean }) => {
  const [leftRoot, rightRoot] = roots;
  const b = -a * (leftRoot + rightRoot);
  const c = a * leftRoot * rightRoot;
  const vertexX = (leftRoot + rightRoot) / 2;
  const vertexY = a * vertexX * vertexX + b * vertexX + c;
  const xMin = Math.min(-5, leftRoot - 1, vertexX - 4);
  const xMax = Math.max(5, rightRoot + 1, vertexX + 4);
  const samples = Array.from({ length: 71 }, (_, index) => xMin + index * (xMax - xMin) / 70);
  const values = samples.map((x) => a * x * x + b * x + c);
  const scale = Math.max(4, ...values.map(Math.abs), Math.abs(c), Math.abs(vertexY)) * 1.12;
  const xPosition = (x: number) => 42 + ((x - xMin) / (xMax - xMin)) * 444;
  const yPosition = (y: number) => 94 - (y / scale) * 70;
  const path = samples.map((x, index) => `${index === 0 ? "M" : "L"}${xPosition(x).toFixed(1)} ${yPosition(values[index]).toFixed(1)}`).join(" ");

  return (
    <svg viewBox="0 0 520 190" role="img" aria-label={t.graphAria} className={`mx-auto block h-auto w-full max-w-2xl ${playing ? "root-builder-playing" : ""}`}>
      <defs><linearGradient id="root-builder-curve" x1="0" x2="1"><stop stopColor="#22d3ee" /><stop offset=".52" stopColor="#a78bfa" /><stop offset="1" stopColor="#f472b6" /></linearGradient></defs>
      <line x1="32" y1={yPosition(0)} x2="490" y2={yPosition(0)} stroke="#94a3b8" strokeWidth="2" />
      <line x1={xPosition(0)} y1="18" x2={xPosition(0)} y2="168" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 5" />
      <line className="builder-axis" x1={xPosition(vertexX)} y1="18" x2={xPosition(vertexX)} y2="168" stroke="#f0abfc" strokeWidth="2" strokeDasharray="5 5" />
      <path d={path} fill="none" stroke="url(#root-builder-curve)" strokeWidth="4" strokeLinecap="round" />
      {roots.map((root, index) => (
        <g key={`${root}-${index}`} className={`builder-root builder-root-${index}`}>
          <circle cx={xPosition(root)} cy={yPosition(0)} r="7" fill={index === 0 ? "#22d3ee" : "#38bdf8"} stroke="#fff" strokeWidth="2" />
        </g>
      ))}
      <g className="builder-vertex">
        <path d={`M${xPosition(vertexX)} ${yPosition(vertexY) - 9}l2.5 5.2 5.7.8-4.1 4 .9 5.7-5-2.7-5 2.7.9-5.7-4.1-4 5.7-.8z`} fill="#fde68a" stroke="#fff" strokeWidth="1" />
      </g>
      <circle cx={xPosition(0)} cy={yPosition(c)} r="6" fill="#fbbf24" stroke="#fff" strokeWidth="2" />
      <text x="480" y={yPosition(0) + 20} fill="#cbd5e1" fontSize="12">x</text>
      <text x={xPosition(0) + 7} y="28" fill="#cbd5e1" fontSize="12">y</text>
    </svg>
  );
};

const SmaMenyusunFungsiKuadratPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [parameters, setParameters] = useState({ a: 2, r1: -1, r2: 3 });
  const [playing, setPlaying] = useState(false);
  const { a, r1, r2 } = parameters;
  const roots = [r1, r2].sort((first, second) => first - second);
  const b = -a * (r1 + r2);
  const c = a * r1 * r2;
  const vertexX = (r1 + r2) / 2;
  const vertexY = a * vertexX * vertexX + b * vertexX + c;
  const updateParameter = (key: "a" | "r1" | "r2", value: number) => {
    setParameters((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes builder-point-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        @keyframes builder-axis-glow{0%,100%{filter:drop-shadow(0 0 2px rgba(240,171,252,.15))}50%{filter:drop-shadow(0 0 10px rgba(240,171,252,.8))}}
        .root-builder-playing .builder-root{transform-box:fill-box;transform-origin:center;animation:builder-point-bounce 1.1s ease-in-out infinite}
        .root-builder-playing .builder-root-1{animation-delay:.2s}
        .root-builder-playing .builder-vertex{transform-box:fill-box;transform-origin:center;animation:builder-point-bounce 1.1s ease-in-out infinite,builder-axis-glow 1.8s ease-in-out infinite}
        .root-builder-playing .builder-axis{animation:builder-axis-glow 1.8s ease-in-out infinite}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;scroll-behavior:auto!important}}
      `}</style>
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/fungsi-kuadrat" />
      <main className="relative z-10 mx-auto w-full max-w-6xl space-y-8 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
        <header className="relative overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[linear-gradient(125deg,#08243a,#29143b_55%,#4b1e48)] px-5 py-8 shadow-2xl sm:px-9 sm:py-11">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-violet-100/10" />
          <div className="relative">
            <div className="mb-5 inline-flex rounded-full border border-violet-200/25 bg-violet-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-violet-100">{t.subtitle}</div>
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
              <EquationCard math={String.raw`f(x)=a(x-r_1)(x-r_2)`} tone="amber" />
              <EquationCard math={String.raw`f(x)=a(x-h)^2+k`} tone="green" />
            </div>
          </article>
          <article className="rounded-[2rem] border border-violet-300/20 bg-violet-300/[.055] p-5 sm:p-7">
            <h2 className="font-display text-xl font-black text-violet-100">{t.methodTitle}</h2>
            <ol className="mt-3 space-y-2">
              {t.methodSteps.map((step, index) => (
                <li key={step} className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/45 p-3 text-sm leading-6 text-slate-200">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-violet-300/15 font-black text-violet-100">{index + 1}</span>{step}
                </li>
              ))}
            </ol>
          </article>
        </section>

        <section className="grid gap-5 lg:grid-cols-3">
          <article className="rounded-[1.5rem] border border-cyan-300/20 bg-cyan-300/[.055] p-5">
            <h2 className="font-display text-lg font-black text-cyan-100">{t.rootsTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-200">{t.rootsDescription}</p>
            <div className="mt-3"><EquationCard math={String.raw`f(x)=a(x-r_1)(x-r_2),\qquad a\ne0`} /></div>
          </article>
          <article className="rounded-[1.5rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5">
            <h2 className="font-display text-lg font-black text-fuchsia-100">{t.vertexTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-200">{t.vertexDescription}</p>
            <div className="mt-3 space-y-2">
              <EquationCard math={String.raw`f(x)=a(x-h)^2+k`} tone="amber" />
              <EquationCard math={String.raw`a=\frac{y_1-k}{(x_1-h)^2}`} tone="green" />
            </div>
          </article>
          <article className="rounded-[1.5rem] border border-amber-300/20 bg-amber-300/[.055] p-5">
            <h2 className="font-display text-lg font-black text-amber-100">{t.pointsTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-200">{t.pointsDescription}</p>
            <div className="mt-3"><EquationCard math={String.raw`f(x)=ax^2+bx+c`} tone="amber" /></div>
          </article>
        </section>

        <section className="rounded-[2rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5 sm:p-7">
          <div className="grid items-center gap-6 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[.18em] text-fuchsia-200">{t.interactiveTitle}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{t.interactiveIntro}</p>
              <div className="mt-5 space-y-4">
                {([
                  ["r1", t.rootOneLabel, r1],
                  ["r2", t.rootTwoLabel, r2],
                ] as const).map(([key, label, value]) => (
                  <label key={key} className="block text-sm font-semibold text-slate-100">
                    {label}: <strong className="text-fuchsia-200">{value}</strong>
                    <select value={value} onChange={(event) => updateParameter(key, Number(event.target.value))} aria-label={label} className="mt-2 w-full rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-slate-100 accent-fuchsia-300">
                      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].filter((option) => option !== (key === "r1" ? r2 : r1)).map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  </label>
                ))}
                <label className="block text-sm font-semibold text-slate-100">
                  {t.scaleLabel}: <strong className="text-fuchsia-200">{a}</strong>
                  <select value={a} onChange={(event) => updateParameter("a", Number(event.target.value))} aria-label={t.scaleLabel} className="mt-2 w-full rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-slate-100 accent-fuchsia-300">
                    {[-3, -2, -1, 1, 2, 3].map((value) => <option key={value} value={value}>{value}</option>)}
                  </select>
                </label>
              </div>
              <button type="button" onClick={() => { playPopSound(); setPlaying((current) => !current); }} aria-pressed={playing} className="mt-5 rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-bold text-amber-100">
                {playing ? <Pause className="mr-2 inline h-4 w-4" /> : <Play className="mr-2 inline h-4 w-4" />}{playing ? t.pause : t.animate}
              </button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <RootFunctionGraph a={a} roots={roots} t={t} playing={playing} />
              <p className="mt-2 text-xs font-black uppercase tracking-wider text-cyan-100">{t.factoredLabel}</p>
              <EquationCard math={formatFactoredFunction(a, r1, r2, language)} tone="amber" />
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.expandedLabel}</p><EquationCard math={formatFunction(a, b, c, language)} /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.vertexOutputLabel}</p><EquationCard math={String.raw`V=\left(${formatValue(vertexX, language)},${formatValue(vertexY, language)}\right)`} tone="green" /></div>
                <div className="sm:col-span-2"><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.yInterceptLabel}</p><EquationCard math={String.raw`\left(0,${formatValue(c, language)}\right)`} tone="amber" /></div>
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

export default SmaMenyusunFungsiKuadratPage;
