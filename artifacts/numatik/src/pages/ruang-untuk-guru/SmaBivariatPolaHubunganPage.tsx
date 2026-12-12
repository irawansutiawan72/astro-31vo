import { useState } from "react";
import { ArrowLeft, BookOpen, ChartNoAxesCombined, RotateCcw, Sparkles } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

type Pattern = "positive" | "negative" | "none";
type Point = { x: number; y: number };

const id = {
  title: "Membaca Pola Hubungan Dua Variabel",
  eyebrow: "STATISTIKA BIVARIAT · BUKU ANIMASI SMA",
  intro: "Dua kolom data bisa bercerita. Yuk, belajar membaca arah, kekuatan, dan keanehan polanya tanpa buru-buru menarik kesimpulan.",
  back: "Kembali ke Statistika Bivariat",
  summaryTitle: "Ringkasan Intisari",
  summary: "Data bivariat mencatat dua hal dari objek yang sama. Pada diagram pencar, setiap objek menjadi satu titik. Sebaran titik membantu kita melihat arah hubungan, seberapa rapat polanya, dan apakah ada titik yang menyimpang.",
  positiveTitle: "Pola positif",
  positiveText: "Saat nilai variabel pertama cenderung naik, nilai variabel kedua juga cenderung naik.",
  negativeTitle: "Pola negatif",
  negativeText: "Saat nilai variabel pertama cenderung naik, nilai variabel kedua justru cenderung turun.",
  noneTitle: "Tidak tampak pola",
  noneText: "Titik-titik menyebar tanpa arah yang jelas. Belum ada bukti hubungan yang kuat dari diagram.",
  strengthTitle: "Kekuatan pola",
  strengthText: "Titik yang rapat di sekitar arah tertentu menunjukkan hubungan yang lebih kuat. Titik yang menyebar lebar menunjukkan hubungan yang lebih lemah.",
  cautionTitle: "Baca dengan hati-hati",
  cautionText: "Satu titik yang jauh dari kelompok disebut pencilan. Periksa datanya, tetapi jangan menghapusnya tanpa alasan. Hubungan juga tidak otomatis membuktikan sebab-akibat.",
  visualTitle: "Lab Diagram Pencar",
  visualInstructions: "Pilih pola, ubah tingkat sebaran, lalu coba tambahkan satu titik pencilan. Amati bagaimana bentuk kumpulan titik berubah.",
  plotAria: "Diagram pencar interaktif dengan titik data berwarna.",
  xAxis: "Variabel pertama",
  yAxis: "Variabel kedua",
  patternLabel: "Pilih pola",
  spreadLabel: "Sebaran titik",
  outlierOn: "Tambahkan titik pencilan",
  outlierOff: "Hapus titik pencilan",
  reset: "Atur ulang",
  pointLabel: "Titik data",
  positivePattern: "Arah naik: kedua variabel cenderung meningkat bersama.",
  negativePattern: "Arah turun: satu variabel cenderung meningkat saat yang lain menurun.",
  nonePattern: "Tidak ada arah yang konsisten; jangan memaksakan kesimpulan.",
  examplesTitle: "Contoh Soal dan Pembahasan",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  questionLabel: "Soal",
  discussionLabel: "Pembahasan langkah demi langkah",
  conclusionLabel: "Kesimpulan",
  examples: [
    {
      title: "Membaca arah yang sejalan",
      prompt: "Guru mencatat lama belajar dan nilai kuis beberapa siswa. Data berikut menunjukkan jam belajar dan nilai kuis.",
      steps: [
        "Urutkan pengamatan menurut nilai pada variabel pertama. Nilainya bertambah satu per satu.",
        "Periksa nilai pasangannya. Nilai kuis juga meningkat dari pengamatan ke pengamatan.",
        "Karena kedua ukuran cenderung meningkat bersama, pola pada diagram bergerak ke arah atas.",
      ],
      math: ["1<2<3<4<5", "52<57<61<66<69"],
      conclusion: "Hubungannya positif. Ini menggambarkan kecenderungan pada data, bukan jaminan bahwa setiap siswa dengan waktu belajar lebih lama pasti mendapat nilai lebih tinggi.",
    },
    {
      title: "Mengenali arah yang berlawanan",
      prompt: "Sebuah kelompok mengamati jarak tempuh kendaraan listrik dan sisa daya baterainya. Apakah kedua variabel bergerak searah?",
      steps: [
        "Susun jarak tempuh dari yang paling pendek ke yang paling jauh.",
        "Baca sisa daya pada pasangan masing-masing. Angkanya cenderung makin kecil.",
        "Saat variabel pertama meningkat dan variabel kedua menurun, kumpulan titik membentuk arah turun.",
      ],
      math: ["1<2<3<4<5<6", "95>84>75>63>54>43"],
      conclusion: "Hubungannya negatif: jarak tempuh yang lebih jauh berpasangan dengan sisa daya yang lebih rendah pada data ini.",
    },
    {
      title: "Menangani titik yang menyimpang",
      prompt: "Data latihan dan nilai kuis biasanya meningkat bersama, tetapi satu catatan tampak jauh lebih rendah: jam latihan 6 dengan nilai 18. Bagaimana sebaiknya membaca diagramnya?",
      steps: [
        "Periksa lima pasangan awal. Nilai kuisnya cenderung meningkat saat waktu latihan bertambah.",
        "Bandingkan catatan terakhir dengan kumpulan utama. Titik itu jauh dari arah yang diikuti titik-titik lain, sehingga patut diperiksa sebagai pencilan.",
        "Cek sumber data atau konteksnya. Pertahankan bila valid, koreksi bila terbukti salah, dan jelaskan keputusanmu.",
      ],
      math: ["(1,54),(2,58),(3,63),(4,65),(5,68)", "(6,18)"],
      conclusion: "Kelompok utama menunjukkan pola positif, tetapi pencilan dapat mengubah kesan keseluruhan. Jangan menghapus data hanya agar pola terlihat rapi; hubungan pada grafik juga bukan bukti sebab-akibat.",
    },
  ],
  tipTitle: "Tips cepat",
  tip: "Mulai dari arah sebaran, lalu nilai kerapatannya, terakhir cari titik yang menyimpang. Periksa judul, satuan, dan konteks sebelum membuat klaim.",
  outroTitle: "Giliranmu mengamati!",
  outro: "Coba ubah pola dan sebarannya di lab. Jelaskan dengan kata-katamu sendiri: arahnya ke mana, seberapa jelas, dan adakah titik yang perlu diperiksa?",
} satisfies LessonCopy;

type LessonCopy = {
  title: string;
  eyebrow: string;
  intro: string;
  back: string;
  summaryTitle: string;
  summary: string;
  positiveTitle: string;
  positiveText: string;
  negativeTitle: string;
  negativeText: string;
  noneTitle: string;
  noneText: string;
  strengthTitle: string;
  strengthText: string;
  cautionTitle: string;
  cautionText: string;
  visualTitle: string;
  visualInstructions: string;
  plotAria: string;
  xAxis: string;
  yAxis: string;
  patternLabel: string;
  spreadLabel: string;
  outlierOn: string;
  outlierOff: string;
  reset: string;
  pointLabel: string;
  positivePattern: string;
  negativePattern: string;
  nonePattern: string;
  examplesTitle: string;
  easyLabel: string;
  mediumLabel: string;
  hardLabel: string;
  questionLabel: string;
  discussionLabel: string;
  conclusionLabel: string;
  examples: {
    title: string;
    prompt: string;
    steps: [string, string, string];
    math: [string, string];
    conclusion: string;
  }[];
  tipTitle: string;
  tip: string;
  outroTitle: string;
  outro: string;
};

const en: LessonCopy = {
  title: "Reading Relationships Between Two Variables",
  eyebrow: "BIVARIATE STATISTICS · HIGH SCHOOL ANIMATED BOOK",
  intro: "Two columns of data can tell a story. Learn to read a pattern's direction, strength, and unusual points without jumping to conclusions.",
  back: "Back to Bivariate Statistics",
  summaryTitle: "Key Takeaways",
  summary: "Bivariate data records two measurements for the same object. In a scatter plot, each object becomes one point. The point cloud helps us see the direction and strength of a relationship and whether any point stands apart.",
  positiveTitle: "Positive pattern",
  positiveText: "As the first variable tends to increase, the second variable tends to increase too.",
  negativeTitle: "Negative pattern",
  negativeText: "As the first variable tends to increase, the second variable tends to decrease.",
  noneTitle: "No clear pattern",
  noneText: "Points are scattered without a clear direction. The plot does not show strong evidence of a relationship.",
  strengthTitle: "Pattern strength",
  strengthText: "Points close to a shared direction suggest a stronger relationship. Widely scattered points suggest a weaker one.",
  cautionTitle: "Read with care",
  cautionText: "A point far from the group is an outlier. Check it, but do not remove it without a reason. A relationship does not automatically prove cause and effect.",
  visualTitle: "Scatter Plot Lab",
  visualInstructions: "Choose a pattern, adjust the spread, then add an outlier. Watch how the point cloud changes.",
  plotAria: "Interactive scatter plot with colored data points.",
  xAxis: "First variable",
  yAxis: "Second variable",
  patternLabel: "Choose a pattern",
  spreadLabel: "Point spread",
  outlierOn: "Add an outlier",
  outlierOff: "Remove the outlier",
  reset: "Reset",
  pointLabel: "Data point",
  positivePattern: "Upward direction: both variables tend to increase together.",
  negativePattern: "Downward direction: one variable tends to increase as the other decreases.",
  nonePattern: "There is no consistent direction; do not force a conclusion.",
  examplesTitle: "Worked Examples",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  questionLabel: "Question",
  discussionLabel: "Step-by-step solution",
  conclusionLabel: "Conclusion",
  examples: [
    {
      title: "Reading a shared direction",
      prompt: "A teacher records study time and quiz scores for several students. The data below show study hours and quiz scores.",
      steps: [
        "Order the observations by the first variable. Its values increase one at a time.",
        "Check the paired values. The quiz scores also rise from one observation to the next.",
        "Because both measurements tend to rise together, the scatter plot trends upward.",
      ],
      math: ["1<2<3<4<5", "52<57<61<66<69"],
      conclusion: "The relationship is positive. This describes a tendency in the data; it does not guarantee that every student who studies longer will score higher.",
    },
    {
      title: "Spotting opposite directions",
      prompt: "A group records the distance travelled by an electric vehicle and its remaining battery charge. Do the two variables move in the same direction?",
      steps: [
        "Arrange the travel distances from shortest to longest.",
        "Read the paired battery levels. They tend to get smaller.",
        "When the first variable increases while the second decreases, the point cloud trends downward.",
      ],
      math: ["1<2<3<4<5<6", "95>84>75>63>54>43"],
      conclusion: "The relationship is negative: in this data, longer distances pair with lower remaining battery levels.",
    },
    {
      title: "Handling a point that stands apart",
      prompt: "Practice time and quiz scores usually rise together, but one record is much lower: 6 hours of practice with a score of 18. How should the plot be read?",
      steps: [
        "Check the first five pairs. Scores tend to rise as practice time increases.",
        "Compare the last record with the main group. It sits far from the direction followed by the other points, so it should be checked as an outlier.",
        "Check the source or context. Keep it if valid, correct it if proven wrong, and explain your decision.",
      ],
      math: ["(1,54),(2,58),(3,63),(4,65),(5,68)", "(6,18)"],
      conclusion: "The main group has a positive pattern, but an outlier can change the overall impression. Do not remove data just to make a neat pattern; a graph also does not prove cause and effect.",
    },
  ],
  tipTitle: "Quick tip",
  tip: "Start with direction, then judge how tightly the points cluster, and finally look for unusual points. Check the title, units, and context before making a claim.",
  outroTitle: "Your turn to investigate!",
  outro: "Change the pattern and spread in the lab. Explain in your own words: which way does it go, how clear is it, and is there a point to check?",
};

const msMY: LessonCopy = {
  title: "Membaca Pola Hubungan Dua Pemboleh Ubah",
  eyebrow: "STATISTIK BIVARIAT · BUKU ANIMASI SEKOLAH MENENGAH",
  intro: "Dua lajur data boleh menceritakan sesuatu. Mari belajar membaca arah, kekuatan dan titik luar biasa tanpa terburu-buru membuat kesimpulan.",
  back: "Kembali ke Statistik Bivariat",
  summaryTitle: "Inti Pati",
  summary: "Data bivariat merekodkan dua ukuran bagi objek yang sama. Dalam plot serakan, setiap objek menjadi satu titik. Taburan titik membantu kita melihat arah dan kekuatan hubungan serta titik yang menyimpang.",
  positiveTitle: "Pola positif",
  positiveText: "Apabila nilai pemboleh ubah pertama cenderung meningkat, nilai pemboleh ubah kedua juga cenderung meningkat.",
  negativeTitle: "Pola negatif",
  negativeText: "Apabila nilai pemboleh ubah pertama cenderung meningkat, nilai pemboleh ubah kedua pula cenderung menurun.",
  noneTitle: "Tiada pola yang jelas",
  noneText: "Titik-titik berselerak tanpa arah yang jelas. Plot belum menunjukkan bukti hubungan yang kuat.",
  strengthTitle: "Kekuatan pola",
  strengthText: "Titik yang rapat mengikut arah tertentu menunjukkan hubungan yang lebih kuat. Taburan yang luas menunjukkan hubungan yang lebih lemah.",
  cautionTitle: "Tafsir dengan teliti",
  cautionText: "Titik yang jauh daripada kumpulan disebut pencilan. Semak titik itu, tetapi jangan buangnya tanpa sebab. Hubungan tidak semestinya membuktikan sebab dan akibat.",
  visualTitle: "Makmal Plot Serakan",
  visualInstructions: "Pilih pola, ubah tahap serakan, kemudian tambahkan satu pencilan. Perhatikan perubahan pada taburan titik.",
  plotAria: "Plot serakan interaktif dengan titik data berwarna.",
  xAxis: "Pemboleh ubah pertama",
  yAxis: "Pemboleh ubah kedua",
  patternLabel: "Pilih pola",
  spreadLabel: "Serakan titik",
  outlierOn: "Tambah pencilan",
  outlierOff: "Buang pencilan",
  reset: "Tetapkan semula",
  pointLabel: "Titik data",
  positivePattern: "Arah menaik: kedua-dua pemboleh ubah cenderung meningkat bersama.",
  negativePattern: "Arah menurun: satu pemboleh ubah cenderung meningkat apabila satu lagi menurun.",
  nonePattern: "Tiada arah yang konsisten; jangan memaksa kesimpulan.",
  examplesTitle: "Contoh Soalan dan Penyelesaian",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  questionLabel: "Soalan",
  discussionLabel: "Penyelesaian langkah demi langkah",
  conclusionLabel: "Kesimpulan",
  examples: [
    {
      title: "Membaca arah yang seiring",
      prompt: "Seorang guru merekodkan tempoh belajar dan markah kuiz beberapa murid. Data berikut menunjukkan jam belajar dan markah kuiz.",
      steps: [
        "Susun pemerhatian mengikut nilai pemboleh ubah pertama. Nilainya bertambah satu demi satu.",
        "Periksa nilai pasangannya. Markah kuiz juga meningkat dari satu pemerhatian ke pemerhatian seterusnya.",
        "Oleh sebab kedua-dua ukuran cenderung meningkat bersama, plot serakan menunjukkan arah menaik.",
      ],
      math: ["1<2<3<4<5", "52<57<61<66<69"],
      conclusion: "Hubungannya positif. Ini menunjukkan kecenderungan dalam data, bukannya jaminan setiap murid yang belajar lebih lama pasti mendapat markah lebih tinggi.",
    },
    {
      title: "Mengenal pasti arah yang bertentangan",
      prompt: "Sebuah kumpulan merekodkan jarak perjalanan kenderaan elektrik dan baki cas baterinya. Adakah kedua-dua pemboleh ubah bergerak searah?",
      steps: [
        "Susun jarak perjalanan daripada yang paling pendek kepada yang paling jauh.",
        "Baca baki cas yang berpadanan. Nilainya cenderung semakin kecil.",
        "Apabila pemboleh ubah pertama meningkat dan yang kedua menurun, taburan titik menunjukkan arah menurun.",
      ],
      math: ["1<2<3<4<5<6", "95>84>75>63>54>43"],
      conclusion: "Hubungannya negatif: dalam data ini, jarak yang lebih jauh berpasangan dengan baki cas yang lebih rendah.",
    },
    {
      title: "Mengendalikan titik yang menyimpang",
      prompt: "Tempoh latihan dan markah kuiz biasanya meningkat bersama, tetapi satu rekod jauh lebih rendah: 6 jam latihan dengan markah 18. Bagaimanakah plot itu patut dibaca?",
      steps: [
        "Periksa lima pasangan pertama. Markah cenderung meningkat apabila tempoh latihan bertambah.",
        "Bandingkan rekod terakhir dengan kumpulan utama. Titik itu jauh daripada arah titik lain, jadi semak sama ada ia pencilan.",
        "Semak sumber atau konteks. Kekalkan jika sah, betulkan jika terbukti salah, dan jelaskan keputusan anda.",
      ],
      math: ["(1,54),(2,58),(3,63),(4,65),(5,68)", "(6,18)"],
      conclusion: "Kumpulan utama menunjukkan pola positif, tetapi pencilan boleh mengubah gambaran keseluruhan. Jangan membuang data hanya untuk mencantikkan pola; graf juga tidak membuktikan sebab dan akibat.",
    },
  ],
  tipTitle: "Petua ringkas",
  tip: "Mulakan dengan arah, kemudian lihat kerapatan titik, akhirnya cari titik yang menyimpang. Semak tajuk, unit dan konteks sebelum membuat dakwaan.",
  outroTitle: "Sekarang giliran anda!",
  outro: "Ubah pola dan serakan dalam makmal. Huraikan dengan kata-kata sendiri: apakah arahnya, sejelas manakah pola itu, dan adakah titik yang perlu disemak?",
};

const ja: LessonCopy = {
  title: "2つの変数の関係パターンを読み取る",
  eyebrow: "二変量統計 · 高校アニメーション教材",
  intro: "2列のデータから関係が見えてきます。結論を急がず、方向・強さ・外れた点を読み取ってみましょう。",
  back: "二変量統計に戻る",
  summaryTitle: "要点まとめ",
  summary: "二変量データは、同じ対象について2つの値を記録したものです。散布図では、対象1つを1つの点で表します。点の集まりから関係の方向や強さ、離れた点があるかを読み取れます。",
  positiveTitle: "正の傾向",
  positiveText: "一方の変数が大きくなるにつれて、もう一方も大きくなる傾向があります。",
  negativeTitle: "負の傾向",
  negativeText: "一方の変数が大きくなるにつれて、もう一方は小さくなる傾向があります。",
  noneTitle: "明確な傾向なし",
  noneText: "点が一定の方向を示さずに散らばっています。強い関係を示す証拠は見られません。",
  strengthTitle: "関係の強さ",
  strengthText: "点が一定の方向に沿って密集しているほど、関係は強い傾向です。広く散らばるほど弱い傾向です。",
  cautionTitle: "慎重に読み取ろう",
  cautionText: "集団から離れた点を外れ値と呼びます。確認は必要ですが、理由なく削除してはいけません。関係があることは、原因と結果の証明にはなりません。",
  visualTitle: "散布図ラボ",
  visualInstructions: "傾向を選び、点の散らばりを変えて、外れ値を追加してみましょう。点の集まりの変化を観察してください。",
  plotAria: "色付きのデータ点を表示するインタラクティブな散布図。",
  xAxis: "第1の変数",
  yAxis: "第2の変数",
  patternLabel: "傾向を選ぶ",
  spreadLabel: "点の散らばり",
  outlierOn: "外れ値を追加",
  outlierOff: "外れ値を削除",
  reset: "リセット",
  pointLabel: "データ点",
  positivePattern: "右上がり：2つの変数はともに増える傾向です。",
  negativePattern: "右下がり：一方が増えると、もう一方は減る傾向です。",
  nonePattern: "一貫した方向はありません。無理に結論を出さないでください。",
  examplesTitle: "例題と詳しい解説",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  questionLabel: "問題",
  discussionLabel: "段階的な解き方",
  conclusionLabel: "結論",
  examples: [
    {
      title: "同じ方向の傾向を読む",
      prompt: "先生が生徒の学習時間と小テストの点数を記録しました。次のデータは学習時間と点数を表します。",
      steps: [
        "第1の変数の値で観測を並べます。値は少しずつ大きくなっています。",
        "対応する点数を確認します。点数も観測ごとに上がっています。",
        "2つの値がともに増える傾向なので、散布図は右上がりになります。",
      ],
      math: ["1<2<3<4<5", "52<57<61<66<69"],
      conclusion: "正の関係です。これはデータの傾向を示すもので、学習時間が長い生徒全員の点数が必ず高くなるという保証ではありません。",
    },
    {
      title: "反対方向の傾向を見つける",
      prompt: "ある班が電気自動車の走行距離とバッテリー残量を記録しました。2つの変数は同じ方向に動くでしょうか。",
      steps: [
        "走行距離を短い順から長い順に並べます。",
        "対応するバッテリー残量を読みます。値は小さくなる傾向です。",
        "一方が増え、もう一方が減るため、点の集まりは右下がりになります。",
      ],
      math: ["1<2<3<4<5<6", "95>84>75>63>54>43"],
      conclusion: "負の関係です。このデータでは、走行距離が長いほどバッテリー残量が少なくなっています。",
    },
    {
      title: "離れた点を確かめる",
      prompt: "練習時間と小テストの点数は通常ともに上がりますが、「練習6時間、点数18」という記録だけが大きく低くなっています。散布図をどう読みますか。",
      steps: [
        "最初の5組を確認します。練習時間が増えると点数も上がる傾向です。",
        "最後の記録を主な集まりと比べます。他の点の方向から離れているため、外れ値として確認します。",
        "出典や状況を調べます。正しければ残し、誤りと分かった場合は修正し、判断の理由を説明します。",
      ],
      math: ["(1,54),(2,58),(3,63),(4,65),(5,68)", "(6,18)"],
      conclusion: "主な集まりは正の傾向ですが、外れ値で全体の印象が変わる場合があります。見た目を整えるためだけにデータを消してはいけません。また、グラフは因果関係の証明ではありません。",
    },
  ],
  tipTitle: "すばやく読むコツ",
  tip: "まず方向、次に点の密集度、最後に離れた点を確認します。主張する前に、タイトル・単位・状況を確認しましょう。",
  outroTitle: "今度は自分で観察しよう！",
  outro: "ラボで傾向や散らばりを変えてみましょう。方向はどちらか、どれほど明確か、確認すべき点があるかを自分の言葉で説明してください。",
};

const zhCN: LessonCopy = {
  title: "读懂两个变量之间的关系模式",
  eyebrow: "双变量统计 · 高中动画教材",
  intro: "两列数据也能讲出规律。一起学习判断关系方向、强弱和异常点，别急着下结论。",
  back: "返回双变量统计",
  summaryTitle: "核心要点",
  summary: "双变量数据记录同一对象的两个数值。在散点图中，一个对象对应一个点。点的分布可以帮助我们观察关系的方向、强弱，以及是否有偏离的点。",
  positiveTitle: "正向模式",
  positiveText: "第一个变量趋于增大时，第二个变量也趋于增大。",
  negativeTitle: "负向模式",
  negativeText: "第一个变量趋于增大时，第二个变量反而趋于减小。",
  noneTitle: "没有明显模式",
  noneText: "各点没有明显方向地分散开来，图中没有显示出强关系的证据。",
  strengthTitle: "关系强弱",
  strengthText: "点越紧密地沿某个方向分布，关系通常越强；分布越散，关系通常越弱。",
  cautionTitle: "谨慎解读",
  cautionText: "远离点群的点称为离群点。要检查它，但不能无理由删除。变量有关联，也不代表已经证明因果关系。",
  visualTitle: "散点图实验室",
  visualInstructions: "选择一种模式，调整点的分散程度，再添加一个离群点。观察点群如何变化。",
  plotAria: "显示彩色数据点的交互式散点图。",
  xAxis: "第一个变量",
  yAxis: "第二个变量",
  patternLabel: "选择模式",
  spreadLabel: "点的分散程度",
  outlierOn: "添加离群点",
  outlierOff: "移除离群点",
  reset: "重置",
  pointLabel: "数据点",
  positivePattern: "向上趋势：两个变量通常一起增大。",
  negativePattern: "向下趋势：一个变量增大时，另一个通常减小。",
  nonePattern: "没有一致的方向，不要强行得出结论。",
  examplesTitle: "例题与详细解析",
  easyLabel: "简单",
  mediumLabel: "中等",
  hardLabel: "困难",
  questionLabel: "题目",
  discussionLabel: "分步解答",
  conclusionLabel: "结论",
  examples: [
    {
      title: "观察同向变化",
      prompt: "老师记录了几位学生的学习时间和小测成绩。下列数据表示学习小时数和小测分数。",
      steps: [
        "按第一个变量的数值排列观测值。数值逐步增大。",
        "查看对应的分数。小测分数也随着观测值逐步提高。",
        "两个数值都趋于增大，因此散点图整体向右上方延伸。",
      ],
      math: ["1<2<3<4<5", "52<57<61<66<69"],
      conclusion: "这是正向关系，表示数据中的一种趋势；并不保证每位学习时间更长的学生都一定得分更高。",
    },
    {
      title: "识别相反方向",
      prompt: "一个小组记录了电动车行驶距离和剩余电量。两个变量的变化方向相同吗？",
      steps: [
        "把行驶距离从短到长排列。",
        "读取每个距离对应的剩余电量。电量趋于减少。",
        "第一个变量增大、第二个变量减小，因此点群呈向下趋势。",
      ],
      math: ["1<2<3<4<5<6", "95>84>75>63>54>43"],
      conclusion: "这是负向关系：在这组数据中，行驶距离越长，剩余电量越低。",
    },
    {
      title: "检查偏离点",
      prompt: "练习时间和小测成绩通常一起上升，但有一条记录明显偏低：练习6小时，成绩18分。应该怎样读图？",
      steps: [
        "先检查前五组数据。练习时间增加时，成绩总体趋于提高。",
        "把最后一条记录与主要点群比较。它远离其他点的方向，应作为离群点检查。",
        "核查数据来源和背景。数据有效就保留，确认有误再修正，并说明理由。",
      ],
      math: ["(1,54),(2,58),(3,63),(4,65),(5,68)", "(6,18)"],
      conclusion: "主要点群呈正向模式，但离群点会改变整体印象。不要为了让图形整齐就删除数据；图表也不能证明因果关系。",
    },
  ],
  tipTitle: "快速提示",
  tip: "先看方向，再看点群是否紧密，最后寻找偏离点。作出判断前先检查标题、单位和背景。",
  outroTitle: "轮到你来观察！",
  outro: "在实验室里改变模式和分散程度。用自己的话说明：方向是什么、趋势有多明显、有没有需要检查的点？",
};

const ru: LessonCopy = {
  title: "Как читать связь между двумя переменными",
  eyebrow: "ДВУМЕРНАЯ СТАТИСТИКА · ШКОЛЬНЫЙ ИНТЕРАКТИВНЫЙ УРОК",
  intro: "Даже две колонки данных могут рассказать историю. Научимся определять направление и силу связи, а также замечать необычные точки.",
  back: "К двумерной статистике",
  summaryTitle: "Главное",
  summary: "Двумерные данные содержат два значения для одного объекта. На диаграмме рассеяния каждый объект — отдельная точка. По их расположению можно увидеть направление и силу связи, а также заметить точки, выбивающиеся из общей картины.",
  positiveTitle: "Положительная связь",
  positiveText: "Когда первая переменная обычно растёт, вторая тоже имеет тенденцию расти.",
  negativeTitle: "Отрицательная связь",
  negativeText: "Когда первая переменная обычно растёт, вторая имеет тенденцию уменьшаться.",
  noneTitle: "Явной связи нет",
  noneText: "Точки расположены без заметного направления. Диаграмма не даёт убедительных оснований говорить о сильной связи.",
  strengthTitle: "Сила связи",
  strengthText: "Чем плотнее точки следуют общему направлению, тем сильнее связь. Широкий разброс обычно указывает на более слабую связь.",
  cautionTitle: "Интерпретируйте осторожно",
  cautionText: "Точка далеко от основной группы называется выбросом. Проверьте её, но не удаляйте без причины. Связь между переменными сама по себе не доказывает причинно-следственную зависимость.",
  visualTitle: "Лаборатория диаграмм",
  visualInstructions: "Выберите характер связи, измените разброс и добавьте выброс. Посмотрите, как меняется облако точек.",
  plotAria: "Интерактивная диаграмма рассеяния с цветными точками данных.",
  xAxis: "Первая переменная",
  yAxis: "Вторая переменная",
  patternLabel: "Выберите характер",
  spreadLabel: "Разброс точек",
  outlierOn: "Добавить выброс",
  outlierOff: "Убрать выброс",
  reset: "Сбросить",
  pointLabel: "Точка данных",
  positivePattern: "Направление вверх: обе переменные обычно растут вместе.",
  negativePattern: "Направление вниз: одна переменная растёт, пока другая уменьшается.",
  nonePattern: "Постоянного направления нет — не делайте вывод силой.",
  examplesTitle: "Примеры с решениями",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  questionLabel: "Задача",
  discussionLabel: "Решение по шагам",
  conclusionLabel: "Вывод",
  examples: [
    {
      title: "Определяем общее направление",
      prompt: "Учитель записал время подготовки и результаты теста нескольких учеников. Данные показывают часы подготовки и баллы.",
      steps: [
        "Расположите наблюдения по значению первой переменной. Значения постепенно увеличиваются.",
        "Проверьте соответствующие баллы. Результаты теста тоже растут от наблюдения к наблюдению.",
        "Обе величины обычно увеличиваются, поэтому диаграмма имеет восходящее направление.",
      ],
      math: ["1<2<3<4<5", "52<57<61<66<69"],
      conclusion: "Связь положительная. Это тенденция в данных, а не гарантия, что каждый ученик с большим временем подготовки получит больше баллов.",
    },
    {
      title: "Находим противоположное направление",
      prompt: "Группа записала пройденное электромобилем расстояние и оставшийся заряд аккумулятора. Меняются ли переменные в одном направлении?",
      steps: [
        "Расположите расстояния от меньшего к большему.",
        "Прочитайте соответствующий заряд. Он обычно становится меньше.",
        "Первая переменная растёт, а вторая уменьшается — облако точек направлено вниз.",
      ],
      math: ["1<2<3<4<5<6", "95>84>75>63>54>43"],
      conclusion: "Связь отрицательная: в этих данных большему расстоянию соответствует меньший остаток заряда.",
    },
    {
      title: "Проверяем точку, выбивающуюся из группы",
      prompt: "Время тренировки и баллы теста обычно растут вместе, но одна запись заметно ниже: 6 часов тренировки и 18 баллов. Как читать диаграмму?",
      steps: [
        "Проверьте первые пять пар. При увеличении времени тренировки баллы обычно растут.",
        "Сравните последнюю запись с основной группой. Она далеко от общего направления, поэтому её стоит проверить как выброс.",
        "Проверьте источник и контекст. Оставьте запись, если она верна; исправьте, если ошибка подтверждена, и объясните решение.",
      ],
      math: ["(1,54),(2,58),(3,63),(4,65),(5,68)", "(6,18)"],
      conclusion: "Основная группа показывает положительную тенденцию, но выброс может изменить общее впечатление. Не удаляйте данные ради красивой диаграммы: график также не доказывает причинно-следственную связь.",
    },
  ],
  tipTitle: "Короткий совет",
  tip: "Сначала определите направление, затем оцените плотность точек и найдите отклонения. Перед выводом проверьте название, единицы измерения и контекст.",
  outroTitle: "Теперь исследуй сам!",
  outro: "Меняй характер связи и разброс в лаборатории. Объясни своими словами: куда направлены точки, насколько это заметно и есть ли точка для проверки?",
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, LessonCopy>;

const BASE_POINTS: Record<Pattern, Point[]> = {
  positive: [
    { x: 1, y: 2 }, { x: 2, y: 3 }, { x: 3, y: 4 }, { x: 4, y: 5 },
    { x: 5, y: 6 }, { x: 6, y: 7 }, { x: 7, y: 8 }, { x: 8, y: 9 },
  ],
  negative: [
    { x: 1, y: 9 }, { x: 2, y: 8 }, { x: 3, y: 7 }, { x: 4, y: 6 },
    { x: 5, y: 5 }, { x: 6, y: 4 }, { x: 7, y: 3 }, { x: 8, y: 2 },
  ],
  none: [
    { x: 1, y: 7 }, { x: 2, y: 2 }, { x: 3, y: 8 }, { x: 4, y: 4 },
    { x: 5, y: 9 }, { x: 6, y: 3 }, { x: 7, y: 6 }, { x: 8, y: 1 },
  ],
};

const PATTERN_LABELS: Record<Pattern, keyof LessonCopy> = {
  positive: "positiveTitle",
  negative: "negativeTitle",
  none: "noneTitle",
};

const PATTERN_HELP: Record<Pattern, keyof LessonCopy> = {
  positive: "positivePattern",
  negative: "negativePattern",
  none: "nonePattern",
};

const ScatterPlotLab = ({ copy }: { copy: LessonCopy }) => {
  const [pattern, setPattern] = useState<Pattern>("positive");
  const [spread, setSpread] = useState(0);
  const [showOutlier, setShowOutlier] = useState(false);
  const noise = [0, -1, 1, 0, -1, 1, 0, 1];
  const points = BASE_POINTS[pattern].map((point, index) => ({
    x: point.x,
    y: Math.min(10, Math.max(0, point.y + noise[index] * spread)),
  }));
  if (showOutlier) {
    points.push({ x: 9, y: pattern === "positive" ? 1 : pattern === "negative" ? 9 : 0 });
  }

  const xPosition = (value: number) => 62 + value * 34;
  const yPosition = (value: number) => 250 - value * 22;
  const patternTitle = copy[PATTERN_LABELS[pattern]] as string;
  const patternHelp = copy[PATTERN_HELP[pattern]] as string;

  const reset = () => {
    setPattern("positive");
    setSpread(0);
    setShowOutlier(false);
  };

  return (
    <section className="rounded-3xl border border-cyan-300/20 bg-slate-900/80 p-4 shadow-xl shadow-cyan-950/30 sm:p-6">
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-200">
          <ChartNoAxesCombined aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-xl font-black text-cyan-100">{copy.visualTitle}</h2>
          <p className="mt-1 text-sm leading-6 text-slate-300">{copy.visualInstructions}</p>
        </div>
        <div className="hidden motion-safe:animate-bounce sm:block" aria-hidden="true">
          <svg viewBox="0 0 64 64" className="h-14 w-14">
            <circle cx="32" cy="32" r="27" fill="#fde68a" stroke="#f59e0b" strokeWidth="3" />
            <circle cx="23" cy="28" r="3" fill="#713f12" />
            <circle cx="41" cy="28" r="3" fill="#713f12" />
            <path d="M22 38 Q32 48 42 38" fill="none" stroke="#713f12" strokeLinecap="round" strokeWidth="3" />
            <path d="M8 16 L12 10 M52 10 L56 16" stroke="#fb7185" strokeLinecap="round" strokeWidth="4" />
          </svg>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(230px,0.8fr)]">
        <div className="overflow-hidden rounded-2xl border border-sky-200 bg-slate-50 p-2 sm:p-3">
          <svg
            viewBox="0 0 440 310"
            className="h-auto w-full"
            role="img"
            aria-label={copy.plotAria}
          >
            <rect x="0" y="0" width="440" height="310" rx="14" fill="#f8fafc" />
            <rect x="57" y="24" width="350" height="226" rx="8" fill="#ffffff" stroke="#cbd5e1" />
            {[0, 2, 4, 6, 8, 10].map((tick) => (
              <g key={tick}>
                <line x1="62" y1={yPosition(tick)} x2="402" y2={yPosition(tick)} stroke="#dbeafe" strokeDasharray="4 5" />
                <line x1={xPosition(tick)} y1="30" x2={xPosition(tick)} y2="250" stroke="#e2e8f0" strokeDasharray="4 5" />
                <text x="49" y={yPosition(tick) + 4} textAnchor="end" fontSize="10" fill="#475569">{tick}</text>
                <text x={xPosition(tick)} y="267" textAnchor="middle" fontSize="10" fill="#475569">{tick}</text>
              </g>
            ))}
            <line x1="62" y1="250" x2="402" y2="250" stroke="#334155" strokeWidth="2" />
            <line x1="62" y1="250" x2="62" y2="30" stroke="#334155" strokeWidth="2" />
            <text x="232" y="296" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">{copy.xAxis}</text>
            <text x="16" y="140" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a" transform="rotate(-90 16 140)">{copy.yAxis}</text>
            {points.map((point, index) => (
              <circle
                key={`${pattern}-${index}-${point.x}-${point.y}`}
                cx={xPosition(point.x)}
                cy={yPosition(point.y)}
                r={showOutlier && index === points.length - 1 ? 7 : 5.5}
                fill={showOutlier && index === points.length - 1 ? "#f43f5e" : "#2563eb"}
                stroke="#ffffff"
                strokeWidth="2"
                style={{ transition: "cx 250ms ease, cy 250ms ease" }}
              >
                <title>{copy.pointLabel} {index + 1}</title>
              </circle>
            ))}
            <g transform="translate(345 10)">
              <circle cx="6" cy="6" r="5" fill="#2563eb" />
              <text x="16" y="10" fontSize="10" fill="#334155">{copy.pointLabel}</text>
            </g>
          </svg>
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-slate-300">{copy.patternLabel}</p>
            <div className="grid grid-cols-3 gap-2">
              {(["positive", "negative", "none"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={pattern === option}
                  onClick={() => setPattern(option)}
                  className={`rounded-xl border px-2 py-2 text-xs font-bold transition-colors ${
                    pattern === option
                      ? "border-cyan-300 bg-cyan-300/20 text-cyan-100"
                      : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {copy[PATTERN_LABELS[option]] as string}
                </button>
              ))}
            </div>
          </div>
          <p aria-live="polite" className="min-h-12 rounded-xl border border-indigo-300/20 bg-indigo-400/10 p-3 text-sm leading-5 text-indigo-100">
            <strong>{patternTitle}:</strong> {patternHelp}
          </p>
          <label className="block rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-slate-200">
            <span className="mb-2 flex justify-between gap-2 font-semibold">
              <span>{copy.spreadLabel}</span>
              <InlineMath math={`${spread}`} />
            </span>
            <input
              type="range"
              min="0"
              max="2"
              step="1"
              value={spread}
              onChange={(event) => setSpread(Number(event.target.value))}
              className="w-full accent-cyan-400"
              aria-label={copy.spreadLabel}
            />
          </label>
          <button
            type="button"
            aria-pressed={showOutlier}
            onClick={() => setShowOutlier((current) => !current)}
            className="rounded-xl border border-rose-300/30 bg-rose-400/10 px-3 py-2.5 text-sm font-bold text-rose-100 transition-colors hover:bg-rose-400/20"
          >
            {showOutlier ? copy.outlierOff : copy.outlierOn}
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {copy.reset}
          </button>
        </div>
      </div>
    </section>
  );
};

const EXAMPLE_DATA: Point[][] = [
  [{ x: 1, y: 52 }, { x: 2, y: 57 }, { x: 3, y: 61 }, { x: 4, y: 66 }, { x: 5, y: 69 }],
  [{ x: 1, y: 95 }, { x: 2, y: 84 }, { x: 3, y: 75 }, { x: 4, y: 63 }, { x: 5, y: 54 }, { x: 6, y: 43 }],
  [{ x: 1, y: 54 }, { x: 2, y: 58 }, { x: 3, y: 63 }, { x: 4, y: 65 }, { x: 5, y: 68 }, { x: 6, y: 18 }],
];

const difficultyStyles = [
  "border-emerald-300/20 bg-emerald-400/10 text-emerald-200",
  "border-amber-300/20 bg-amber-400/10 text-amber-200",
  "border-rose-300/20 bg-rose-400/10 text-rose-200",
];

const ExampleCard = ({ copy, index, level }: { copy: LessonCopy; index: number; level: string }) => {
  const example = copy.examples[index];
  return (
    <article className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 shadow-lg">
      <div className="border-b border-white/10 bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 p-4 sm:p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-3 py-1 text-xs font-black ${difficultyStyles[index]}`}>{level}</span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{copy.examplesTitle} {index + 1}</span>
        </div>
        <h3 className="text-lg font-black text-white sm:text-xl">{example.title}</h3>
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <div className="rounded-2xl border border-blue-300/15 bg-blue-400/5 p-4">
          <p className="mb-2 text-xs font-black uppercase tracking-wider text-blue-200">{copy.questionLabel}</p>
          <p className="text-sm leading-6 text-slate-200">{example.prompt}</p>
          <div className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-white/5">
            <table className="w-full min-w-[220px] text-center text-sm">
              <thead className="bg-white/5 text-slate-200">
                <tr>
                  <th scope="col" className="px-3 py-2 font-semibold"><InlineMath math="x" /></th>
                  <th scope="col" className="px-3 py-2 font-semibold"><InlineMath math="y" /></th>
                </tr>
              </thead>
              <tbody>
                {EXAMPLE_DATA[index].map((point) => (
                  <tr key={`${point.x}-${point.y}`} className="border-t border-white/10">
                    <td className="px-3 py-1.5"><InlineMath math={`${point.x}`} /></td>
                    <td className="px-3 py-1.5"><InlineMath math={`${point.y}`} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-wider text-cyan-200">{copy.discussionLabel}</p>
          <ol className="space-y-3">
            {example.steps.map((step, stepIndex) => (
              <li key={step} className="flex gap-3 text-sm leading-6 text-slate-300">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-300/15 text-xs font-black text-cyan-100">{stepIndex + 1}</span>
                <div className="min-w-0 flex-1">
                  <p>{step}</p>
                  {example.math[stepIndex < 2 ? stepIndex : 0] && stepIndex < 2 && (
                    <div className="mt-2 overflow-x-auto rounded-xl border border-cyan-300/15 bg-cyan-300/5 px-2 py-1 text-center text-slate-100">
                      <BlockMath math={example.math[stepIndex]} />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4">
          <p className="mb-1 text-xs font-black uppercase tracking-wider text-emerald-200">{copy.conclusionLabel}</p>
          <p className="text-sm leading-6 text-emerald-50">{example.conclusion}</p>
        </div>
      </div>
    </article>
  );
};

const SmaBivariatPolaHubunganPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);
  const levels = [copy.easyLabel, copy.mediumLabel, copy.hardLabel];

  return (
    <div className="animation-submaterial-route sma-statistika-route relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/statistika-data-bivariat" />
      <main className="relative z-10 mx-auto w-full max-w-5xl space-y-6 px-4 pb-14 pt-20 sm:px-6">
        <header className="relative overflow-hidden rounded-3xl border border-indigo-300/20 bg-gradient-to-br from-indigo-950/90 via-slate-900/90 to-cyan-950/80 p-5 shadow-2xl shadow-indigo-950/30 sm:p-8">
          <div className="absolute -right-8 -top-10 opacity-20" aria-hidden="true">
            <svg viewBox="0 0 180 140" className="w-44">
              <path d="M15 120 L15 18 M15 120 L165 120" stroke="#67e8f9" strokeWidth="3" />
              <path d="M28 105 Q65 83 92 66 T153 25" fill="none" stroke="#a78bfa" strokeWidth="5" strokeLinecap="round" />
              {[[30, 104], [56, 88], [87, 67], [118, 52], [151, 26]].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#facc15" />
              ))}
            </svg>
          </div>
          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-300/10 px-3 py-1.5 text-[10px] font-black tracking-[0.16em] text-cyan-100 sm:text-xs">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.eyebrow}
            </div>
            <h1 className="max-w-3xl font-display text-2xl font-black leading-tight text-white sm:text-4xl">{copy.title}</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">{copy.intro}</p>
          </div>
        </header>

        <section className="rounded-3xl border border-violet-300/20 bg-violet-500/10 p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-200" aria-hidden="true" />
            <h2 className="font-display text-xl font-black text-violet-100">{copy.summaryTitle}</h2>
          </div>
          <p className="text-sm leading-7 text-slate-200">{copy.summary}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              { title: copy.positiveTitle, text: copy.positiveText, color: "border-emerald-300/25 bg-emerald-400/10 text-emerald-100" },
              { title: copy.negativeTitle, text: copy.negativeText, color: "border-orange-300/25 bg-orange-400/10 text-orange-100" },
              { title: copy.noneTitle, text: copy.noneText, color: "border-sky-300/25 bg-sky-400/10 text-sky-100" },
              { title: copy.strengthTitle, text: copy.strengthText, color: "border-fuchsia-300/25 bg-fuchsia-400/10 text-fuchsia-100" },
            ].map((item) => (
              <div key={item.title} className={`rounded-2xl border p-4 ${item.color}`}>
                <h3 className="mb-1 font-bold">{item.title}</h3>
                <p className="text-sm leading-6 text-slate-200">{item.text}</p>
              </div>
            ))}
          </div>
          <blockquote className="mt-4 rounded-2xl border-l-4 border-amber-300 bg-amber-300/10 p-4">
            <p className="mb-1 text-xs font-black uppercase tracking-wider text-amber-200">{copy.cautionTitle}</p>
            <p className="text-sm leading-6 text-amber-50">{copy.cautionText}</p>
          </blockquote>
        </section>

        <ScatterPlotLab copy={copy} />

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-black text-white">{copy.examplesTitle}</h2>
          {copy.examples.map((example, index) => (
            <ExampleCard key={example.title} copy={copy} index={index} level={levels[index]} />
          ))}
        </section>

        <aside className="rounded-3xl border border-amber-300/25 bg-gradient-to-r from-amber-400/10 to-orange-400/10 p-5 sm:p-6">
          <h2 className="mb-2 font-display text-lg font-black text-amber-100">{copy.tipTitle}</h2>
          <p className="text-sm leading-7 text-amber-50">{copy.tip}</p>
        </aside>

        <section className="rounded-3xl border border-cyan-300/20 bg-cyan-400/10 p-5 text-center sm:p-6">
          <h2 className="font-display text-xl font-black text-cyan-100">{copy.outroTitle}</h2>
          <p className="mx-auto mt-2 max-w-3xl text-sm leading-7 text-slate-200">{copy.outro}</p>
        </section>

        <div className="pb-2 text-center">
          <a
            href="/ruang-untuk-guru/sma/buku-animasi/statistika-data-bivariat"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {copy.back}
          </a>
        </div>
      </main>
    </div>
  );
};

export default SmaBivariatPolaHubunganPage;
