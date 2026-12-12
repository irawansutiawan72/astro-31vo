import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

type ExampleCopy = {
  title: string;
  prompt: string;
  questionMath: string;
  steps: string[];
  math: string[];
  answerMath: string;
  conclusion: string;
};

const id = {
  title: "Bilangan Imajiner dan Pengertian Bilangan Kompleks",
  eyebrow: "BILANGAN KOMPLEKS · PEMINATAN MIPA · BUKU ANIMASI SMA",
  intro:
    "Pernah bertemu persamaan yang tidak punya jawaban di bilangan real? Tenang, matematika punya perluasan yang keren: bilangan imajiner dan bilangan kompleks. Yuk, kenalan dan jelajahi posisinya di bidang kompleks!",
  back: "Kembali ke Bilangan Kompleks",
  summaryTitle: "Ringkasan Intisari",
  summary:
    "Bilangan kompleks memperluas bilangan real dengan satuan imajiner i, yang memenuhi i² = −1. Setiap bilangan kompleks dapat ditulis z = a + bi, dengan a dan b real. Nilai a disebut bagian real, sedangkan b adalah koefisien bagian imajiner.",
  whyTitle: "Mengapa perlu bilangan imajiner?",
  whyText:
    "Dalam bilangan real, kuadrat bilangan tidak pernah negatif. Karena itu, persamaan x² = −1 tidak punya solusi real. Kita memperluas sistem bilangan dengan i sehingga persamaan tersebut memiliki solusi dan persamaan lain bisa dibahas lebih lengkap.",
  definitionTitle: "Bentuk standar bilangan kompleks",
  definitionText:
    "Tulisan z = a + bi memuat dua komponen. Bagian realnya adalah a, bukan seluruh suku a + bi. Bagian imajinernya adalah bi, sedangkan koefisien bagian imajiner adalah b.",
  realPartTitle: "Bagian real",
  realPartText: "Komponen pada sumbu real; untuk z = a + bi, nilainya adalah a.",
  imaginaryPartTitle: "Bagian imajiner",
  imaginaryPartText:
    "Komponen pada sumbu imajiner adalah bi. Koefisiennya, yaitu Im(z), bernilai b.",
  numberKindsTitle: "Nyata atau imajiner murni?",
  realNumberText:
    "Bilangan real dapat dipandang sebagai bilangan kompleks dengan koefisien imajiner nol.",
  pureImaginaryText:
    "Bilangan imajiner murni memiliki bagian real nol. Bilangan nol termasuk bilangan real sekaligus imajiner murni.",
  equalityTitle: "Kapan dua bilangan kompleks sama?",
  equalityText:
    "Samakan komponen real dengan komponen real dan koefisien imajiner dengan koefisien imajiner. Kedua bilangan sama hanya jika kedua pasang komponennya sama.",
  powerCycleTitle: "Pola pangkat i berulang",
  powerCycleText:
    "Pangkat i berputar dalam siklus empat nilai. Setelah i⁴ kembali menjadi 1, pola yang sama berulang. Sisa pembagian pangkat dengan 4 membantu menemukan nilainya.",
  formulaTitle: "Rumus inti",
  visualTitle: "Penjelajah Bidang Kompleks",
  visualInstructions:
    "Atur koefisien a dan b untuk menggeser titik z = a + bi. Perhatikan bagian real, bagian imajiner, dan lokasinya. Tekan Putar untuk melihat siklus iⁿ bergerak seperempat putaran setiap langkah.",
  chartAria:
    "Bidang kompleks interaktif yang menampilkan titik z dan titik i pangkat n yang bergerak.",
  realAxis: "Sumbu real",
  imaginaryAxis: "Sumbu imajiner",
  selectedNumberTitle: "Bilangan pilihan",
  coefficientA: "Koefisien a",
  coefficientB: "Koefisien b",
  realPartOutput: "Bagian real",
  imaginaryPartOutput: "Koefisien bagian imajiner",
  pointLocationTitle: "Lokasi titik",
  origin: "Titik asal",
  realAxisLocation: "Berada pada sumbu real",
  imaginaryAxisLocation: "Berada pada sumbu imajiner",
  quadrantOne: "Kuadran I",
  quadrantTwo: "Kuadran II",
  quadrantThree: "Kuadran III",
  quadrantFour: "Kuadran IV",
  phaseTitle: "Siklus pangkat i",
  play: "Putar siklus",
  pause: "Jeda siklus",
  reset: "Atur ulang",
  examplesTitle: "Contoh Soal dan Pembahasan",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  questionLabel: "Soal",
  discussionLabel: "Pembahasan langkah demi langkah",
  answerLabel: "Jawaban dan makna",
  examples: [
    {
      title: "Mengenali bagian real dan imajiner",
      prompt:
        "Tuliskan bagian real dan koefisien bagian imajiner dari bilangan kompleks berikut.",
      questionMath: "z=4-3i",
      steps: [
        "Cocokkan dengan bentuk standar z = a + bi.",
        "Baca bilangan tanpa i sebagai bagian real.",
        "Baca koefisien yang menempel pada i sebagai koefisien bagian imajiner.",
      ],
      math: [
        "z=a+bi",
        "a=4",
        "b=-3",
      ],
      answerMath: "\\operatorname{Re}(z)=4,\\quad\\operatorname{Im}(z)=-3",
      conclusion:
        "Bagian realnya 4 dan koefisien bagian imajinernya −3. Perhatikan: bagian imajiner sebagai suku adalah −3i.",
    },
    {
      title: "Menyamakan dua bilangan kompleks",
      prompt:
        "Dua bilangan kompleks berikut sama. Tentukan nilai m dan n dengan menyamakan komponen yang bersesuaian.",
      questionMath: "(m+2)+(3-n)i=5-2i",
      steps: [
        "Samakan komponen real pada kedua ruas.",
        "Selesaikan persamaan untuk m.",
        "Samakan koefisien i pada kedua ruas.",
        "Selesaikan persamaan kedua untuk n.",
      ],
      math: [
        "m+2=5",
        "m=3",
        "3-n=-2",
        "n=5",
      ],
      answerMath: "m=3,\\quad n=5",
      conclusion:
        "Kedua komponen cocok saat m = 3 dan n = 5. Cara ini berlaku karena bilangan kompleks yang sama memiliki bagian real dan koefisien imajiner yang sama.",
    },
    {
      title: "Menyelesaikan persamaan kuadrat yang berakar kompleks",
      prompt:
        "Persamaan kuadrat ini tidak memiliki akar real. Tentukan semua akarnya dalam bilangan kompleks.",
      questionMath: "x^2+4x+13=0",
      steps: [
        "Hitung diskriminan dari koefisien persamaan.",
        "Karena diskriminan negatif, tulis akar kuadratnya menggunakan i.",
        "Substitusikan ke rumus kuadrat.",
        "Sederhanakan setiap akar.",
        "Cek salah satu akar dengan substitusi untuk memastikan hasilnya.",
      ],
      math: [
        "\\Delta=4^2-4(1)(13)=-36",
        "\\sqrt{-36}=6i",
        "x=\\frac{-4\\pm6i}{2}",
        "x=-2\\pm3i",
        "(-2+3i)^2+4(-2+3i)+13=0",
      ],
      answerMath: "x=-2\\pm3i",
      conclusion:
        "Akar-akarnya adalah −2 + 3i dan −2 − 3i. Keduanya berpasangan sebagai akar kompleks konjugat, dan tidak ada akar real untuk persamaan ini.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Trik jitu",
  tip:
    "Jangan tertukar antara bagian imajiner dan koefisiennya: untuk z = 4 − 3i, bagian imajinernya adalah −3i, sedangkan Im(z) = −3.",
  outroTitle: "Siap menjelajah lebih jauh?",
  outro:
    "Ubah nilai a dan b di Penjelajah Bidang Kompleks. Lihat bagaimana z berpindah, lalu ikuti empat posisi iⁿ. Di materi berikutnya, kita akan mengolah bilangan kompleks dengan operasi aljabar!",
};

type LessonCopy = typeof id;

const en: LessonCopy = {
  title: "Imaginary Numbers and the Meaning of Complex Numbers",
  eyebrow: "COMPLEX NUMBERS · MATHEMATICS SPECIALIZATION · HIGH SCHOOL ANIMATED BOOK",
  intro:
    "Have you met an equation with no real-number answer? No worries—mathematics has a clever extension: imaginary and complex numbers. Let’s meet them and explore their positions on the complex plane!",
  back: "Back to Complex Numbers",
  summaryTitle: "Key Takeaways",
  summary:
    "Complex numbers extend the real numbers with the imaginary unit i, which satisfies i² = −1. Every complex number can be written z = a + bi, where a and b are real. The value a is the real part, while b is the coefficient of the imaginary part.",
  whyTitle: "Why do we need imaginary numbers?",
  whyText:
    "In the real numbers, the square of a number is never negative. So the equation x² = −1 has no real solution. We extend the number system with i so this equation—and many others—can be handled.",
  definitionTitle: "Standard form of a complex number",
  definitionText:
    "The expression z = a + bi has two components. Its real part is a, not the entire term a + bi. The imaginary part is bi, and its coefficient is b.",
  realPartTitle: "Real part",
  realPartText: "The component on the real axis; for z = a + bi, its value is a.",
  imaginaryPartTitle: "Imaginary part",
  imaginaryPartText:
    "The component on the imaginary axis is bi. Its coefficient, Im(z), is b.",
  numberKindsTitle: "Real or purely imaginary?",
  realNumberText:
    "A real number can be viewed as a complex number whose imaginary coefficient is zero.",
  pureImaginaryText:
    "A purely imaginary number has a real part of zero. Zero is both real and purely imaginary.",
  equalityTitle: "When are two complex numbers equal?",
  equalityText:
    "Match real components with real components and imaginary coefficients with imaginary coefficients. The numbers are equal only when both pairs of components match.",
  powerCycleTitle: "The repeating powers of i",
  powerCycleText:
    "Powers of i cycle through four values. After i⁴ returns to 1, the pattern repeats. The remainder after dividing an exponent by 4 helps identify the value.",
  formulaTitle: "Core formulas",
  visualTitle: "Complex Plane Explorer",
  visualInstructions:
    "Adjust coefficients a and b to move the point z = a + bi. Watch its real part, imaginary part, and location. Press Play to see the cycle iⁿ move a quarter-turn at each step.",
  chartAria:
    "Interactive complex plane showing the point z and a moving point for i to the power n.",
  realAxis: "Real axis",
  imaginaryAxis: "Imaginary axis",
  selectedNumberTitle: "Selected number",
  coefficientA: "Coefficient a",
  coefficientB: "Coefficient b",
  realPartOutput: "Real part",
  imaginaryPartOutput: "Imaginary-part coefficient",
  pointLocationTitle: "Point location",
  origin: "Origin",
  realAxisLocation: "On the real axis",
  imaginaryAxisLocation: "On the imaginary axis",
  quadrantOne: "Quadrant I",
  quadrantTwo: "Quadrant II",
  quadrantThree: "Quadrant III",
  quadrantFour: "Quadrant IV",
  phaseTitle: "Powers of i cycle",
  play: "Play cycle",
  pause: "Pause cycle",
  reset: "Reset",
  examplesTitle: "Worked Examples",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  questionLabel: "Question",
  discussionLabel: "Step-by-step discussion",
  answerLabel: "Answer and meaning",
  examples: [
    {
      title: "Identifying real and imaginary parts",
      prompt:
        "State the real part and the coefficient of the imaginary part of the following complex number.",
      questionMath: "z=4-3i",
      steps: [
        "Match the number to standard form z = a + bi.",
        "Read the number without i as the real part.",
        "Read the coefficient attached to i as the imaginary-part coefficient.",
      ],
      math: [
        "z=a+bi",
        "a=4",
        "b=-3",
      ],
      answerMath: "\\operatorname{Re}(z)=4,\\quad\\operatorname{Im}(z)=-3",
      conclusion:
        "The real part is 4 and the imaginary-part coefficient is −3. Notice that the imaginary part as a term is −3i.",
    },
    {
      title: "Equating two complex numbers",
      prompt:
        "The two complex numbers below are equal. Find m and n by matching corresponding components.",
      questionMath: "(m+2)+(3-n)i=5-2i",
      steps: [
        "Match the real components on both sides.",
        "Solve the equation for m.",
        "Match the coefficients of i on both sides.",
        "Solve the second equation for n.",
      ],
      math: [
        "m+2=5",
        "m=3",
        "3-n=-2",
        "n=5",
      ],
      answerMath: "m=3,\\quad n=5",
      conclusion:
        "The components match when m = 3 and n = 5. This works because equal complex numbers have equal real parts and equal imaginary-part coefficients.",
    },
    {
      title: "Solving a quadratic with complex roots",
      prompt:
        "This quadratic has no real roots. Find all of its roots in the complex numbers.",
      questionMath: "x^2+4x+13=0",
      steps: [
        "Calculate the discriminant from the equation's coefficients.",
        "Because the discriminant is negative, write its square root using i.",
        "Substitute into the quadratic formula.",
        "Simplify each root.",
        "Check one root by substitution to confirm the result.",
      ],
      math: [
        "\\Delta=4^2-4(1)(13)=-36",
        "\\sqrt{-36}=6i",
        "x=\\frac{-4\\pm6i}{2}",
        "x=-2\\pm3i",
        "(-2+3i)^2+4(-2+3i)+13=0",
      ],
      answerMath: "x=-2\\pm3i",
      conclusion:
        "The roots are −2 + 3i and −2 − 3i. They form a conjugate pair, and this equation has no real roots.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Quick tip",
  tip:
    "Do not confuse the imaginary part with its coefficient: for z = 4 − 3i, the imaginary part is −3i, while Im(z) = −3.",
  outroTitle: "Ready to explore further?",
  outro:
    "Change a and b in the Complex Plane Explorer. Watch z move, then follow the four positions of iⁿ. In the next lesson, we’ll work with complex numbers using algebraic operations!",
};

const msMY: LessonCopy = {
  title: "Nombor Imajiner dan Maksud Nombor Kompleks",
  eyebrow: "NOMBOR KOMPLEKS · PENGKHUSUSAN MATEMATIK · BUKU ANIMASI SEKOLAH MENENGAH",
  intro:
    "Pernah menemui persamaan yang tiada jawapan dalam nombor nyata? Jangan risau—matematik mempunyai peluasan yang menarik: nombor imajiner dan nombor kompleks. Jom kenali dan teroka kedudukannya pada satah kompleks!",
  back: "Kembali ke Nombor Kompleks",
  summaryTitle: "Inti Pati",
  summary:
    "Nombor kompleks meluaskan nombor nyata dengan unit imajiner i yang memenuhi i² = −1. Setiap nombor kompleks boleh ditulis sebagai z = a + bi, dengan a dan b nombor nyata. Nilai a ialah bahagian nyata, manakala b ialah pekali bahagian imajiner.",
  whyTitle: "Mengapa perlukan nombor imajiner?",
  whyText:
    "Dalam nombor nyata, kuasa dua sesuatu nombor tidak pernah negatif. Oleh itu, persamaan x² = −1 tiada penyelesaian nyata. Kita meluaskan sistem nombor dengan i supaya persamaan ini dan banyak persamaan lain dapat diselesaikan.",
  definitionTitle: "Bentuk piawai nombor kompleks",
  definitionText:
    "Ungkapan z = a + bi mempunyai dua komponen. Bahagian nyatanya ialah a, bukan keseluruhan sebutan a + bi. Bahagian imajiner ialah bi, manakala pekalinya ialah b.",
  realPartTitle: "Bahagian nyata",
  realPartText: "Komponen pada paksi nyata; bagi z = a + bi, nilainya ialah a.",
  imaginaryPartTitle: "Bahagian imajiner",
  imaginaryPartText:
    "Komponen pada paksi imajiner ialah bi. Pekalinya, Im(z), bernilai b.",
  numberKindsTitle: "Nyata atau imajiner tulen?",
  realNumberText:
    "Nombor nyata boleh dianggap sebagai nombor kompleks yang pekali imajinernya sifar.",
  pureImaginaryText:
    "Nombor imajiner tulen mempunyai bahagian nyata sifar. Sifar ialah nombor nyata dan juga imajiner tulen.",
  equalityTitle: "Bilakah dua nombor kompleks sama?",
  equalityText:
    "Padankan komponen nyata dengan komponen nyata dan pekali imajiner dengan pekali imajiner. Kedua-dua nombor sama hanya apabila kedua-dua pasangan komponennya sama.",
  powerCycleTitle: "Pola kuasa i yang berulang",
  powerCycleText:
    "Kuasa i berulang dalam kitaran empat nilai. Selepas i⁴ kembali menjadi 1, pola itu berulang semula. Baki pembahagian kuasa dengan 4 membantu menentukan nilainya.",
  formulaTitle: "Rumus utama",
  visualTitle: "Penjelajah Satah Kompleks",
  visualInstructions:
    "Laraskan pekali a dan b untuk menggerakkan titik z = a + bi. Perhatikan bahagian nyata, bahagian imajiner dan kedudukannya. Tekan Main untuk melihat kitaran iⁿ bergerak suku pusingan pada setiap langkah.",
  chartAria:
    "Satah kompleks interaktif yang menunjukkan titik z dan titik i kuasa n yang bergerak.",
  realAxis: "Paksi nyata",
  imaginaryAxis: "Paksi imajiner",
  selectedNumberTitle: "Nombor pilihan",
  coefficientA: "Pekali a",
  coefficientB: "Pekali b",
  realPartOutput: "Bahagian nyata",
  imaginaryPartOutput: "Pekali bahagian imajiner",
  pointLocationTitle: "Kedudukan titik",
  origin: "Asal",
  realAxisLocation: "Pada paksi nyata",
  imaginaryAxisLocation: "Pada paksi imajiner",
  quadrantOne: "Kuadran I",
  quadrantTwo: "Kuadran II",
  quadrantThree: "Kuadran III",
  quadrantFour: "Kuadran IV",
  phaseTitle: "Kitaran kuasa i",
  play: "Mainkan kitaran",
  pause: "Jeda kitaran",
  reset: "Tetapkan semula",
  examplesTitle: "Contoh dan Perbincangan",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  questionLabel: "Soalan",
  discussionLabel: "Perbincangan langkah demi langkah",
  answerLabel: "Jawapan dan makna",
  examples: [
    {
      title: "Mengenal bahagian nyata dan imajiner",
      prompt:
        "Nyatakan bahagian nyata dan pekali bahagian imajiner bagi nombor kompleks berikut.",
      questionMath: "z=4-3i",
      steps: [
        "Padankan nombor itu dengan bentuk piawai z = a + bi.",
        "Baca nombor tanpa i sebagai bahagian nyata.",
        "Baca pekali yang didarab dengan i sebagai pekali bahagian imajiner.",
      ],
      math: [
        "z=a+bi",
        "a=4",
        "b=-3",
      ],
      answerMath: "\\operatorname{Re}(z)=4,\\quad\\operatorname{Im}(z)=-3",
      conclusion:
        "Bahagian nyatanya 4 dan pekali bahagian imajinernya −3. Perhatikan bahawa bahagian imajiner sebagai sebutan ialah −3i.",
    },
    {
      title: "Menyamakan dua nombor kompleks",
      prompt:
        "Dua nombor kompleks di bawah adalah sama. Cari nilai m dan n dengan memadankan komponen yang sepadan.",
      questionMath: "(m+2)+(3-n)i=5-2i",
      steps: [
        "Samakan komponen nyata pada kedua-dua belah.",
        "Selesaikan persamaan untuk m.",
        "Samakan pekali i pada kedua-dua belah.",
        "Selesaikan persamaan kedua untuk n.",
      ],
      math: [
        "m+2=5",
        "m=3",
        "3-n=-2",
        "n=5",
      ],
      answerMath: "m=3,\\quad n=5",
      conclusion:
        "Komponen sepadan apabila m = 3 dan n = 5. Kaedah ini berfungsi kerana nombor kompleks yang sama mempunyai bahagian nyata dan pekali imajiner yang sama.",
    },
    {
      title: "Menyelesaikan persamaan kuadratik dengan punca kompleks",
      prompt:
        "Persamaan kuadratik ini tiada punca nyata. Cari semua puncanya dalam nombor kompleks.",
      questionMath: "x^2+4x+13=0",
      steps: [
        "Hitung diskriminan daripada pekali persamaan.",
        "Oleh sebab diskriminan negatif, tulis punca kuasanya menggunakan i.",
        "Gantikan ke dalam rumus kuadratik.",
        "Permudahkan setiap punca.",
        "Semak satu punca melalui penggantian untuk mengesahkan jawapan.",
      ],
      math: [
        "\\Delta=4^2-4(1)(13)=-36",
        "\\sqrt{-36}=6i",
        "x=\\frac{-4\\pm6i}{2}",
        "x=-2\\pm3i",
        "(-2+3i)^2+4(-2+3i)+13=0",
      ],
      answerMath: "x=-2\\pm3i",
      conclusion:
        "Puncanya ialah −2 + 3i dan −2 − 3i. Kedua-duanya membentuk pasangan konjugat, dan persamaan ini tiada punca nyata.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Petua pantas",
  tip:
    "Jangan keliru antara bahagian imajiner dengan pekalinya: bagi z = 4 − 3i, bahagian imajinernya ialah −3i, manakala Im(z) = −3.",
  outroTitle: "Sedia untuk meneroka lebih jauh?",
  outro:
    "Ubah nilai a dan b dalam Penjelajah Satah Kompleks. Lihat z bergerak, kemudian ikuti empat kedudukan iⁿ. Dalam pelajaran seterusnya, kita akan mengira nombor kompleks menggunakan operasi algebra!",
};

const ja: LessonCopy = {
  title: "虚数と複素数の基本",
  eyebrow: "複素数 · 数学専攻 · 高校アニメーション教材",
  intro:
    "実数では答えが見つからない方程式に出会ったことはありますか？大丈夫。数学には虚数と複素数という便利な拡張があります。まずは出会って、複素平面での位置を探検しましょう！",
  back: "複素数に戻る",
  summaryTitle: "要点まとめ",
  summary:
    "複素数は、i² = −1 を満たす虚数単位 i によって実数を拡張した数です。複素数は z = a + bi と表せ、a と b は実数です。a は実部、b は虚部の係数です。",
  whyTitle: "なぜ虚数が必要なの？",
  whyText:
    "実数の平方は負になりません。そのため、方程式 x² = −1 には実数の解がありません。数の体系を i まで広げると、この方程式やほかの多くの方程式を扱えるようになります。",
  definitionTitle: "複素数の標準形",
  definitionText:
    "z = a + bi は2つの成分からできています。実部は a であり、a + bi 全体ではありません。虚部は bi、その係数は b です。",
  realPartTitle: "実部",
  realPartText: "実軸上の成分です。z = a + bi の実部は a です。",
  imaginaryPartTitle: "虚部",
  imaginaryPartText:
    "虚軸上の成分は bi です。その係数 Im(z) は b です。",
  numberKindsTitle: "実数と純虚数",
  realNumberText:
    "実数は、虚部の係数が0である複素数と考えることができます。",
  pureImaginaryText:
    "純虚数の実部は0です。0は実数でもあり、純虚数でもあります。",
  equalityTitle: "2つの複素数が等しい条件",
  equalityText:
    "実部どうし、虚部の係数どうしをそれぞれ比べます。両方の成分が一致するとき、2つの複素数は等しくなります。",
  powerCycleTitle: "iの累乗はくり返す",
  powerCycleText:
    "iの累乗は4つの値を順にくり返します。i⁴ が1に戻ると、同じパターンが再び始まります。指数を4で割った余りを使うと値を見つけやすくなります。",
  formulaTitle: "基本の式",
  visualTitle: "複素平面エクスプローラー",
  visualInstructions:
    "係数 a と b を調整して、点 z = a + bi を動かしましょう。実部、虚部、点の位置を確認できます。「再生」を押すと、iⁿ のサイクルが一段階ごとに4分の1回転します。",
  chartAria:
    "点 z と動く i の n 乗の点を表示するインタラクティブな複素平面。",
  realAxis: "実軸",
  imaginaryAxis: "虚軸",
  selectedNumberTitle: "選んだ複素数",
  coefficientA: "係数 a",
  coefficientB: "係数 b",
  realPartOutput: "実部",
  imaginaryPartOutput: "虚部の係数",
  pointLocationTitle: "点の位置",
  origin: "原点",
  realAxisLocation: "実軸上",
  imaginaryAxisLocation: "虚軸上",
  quadrantOne: "第1象限",
  quadrantTwo: "第2象限",
  quadrantThree: "第3象限",
  quadrantFour: "第4象限",
  phaseTitle: "iの累乗サイクル",
  play: "サイクル再生",
  pause: "一時停止",
  reset: "リセット",
  examplesTitle: "例題と解説",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  questionLabel: "問題",
  discussionLabel: "段階ごとの解説",
  answerLabel: "答えと意味",
  examples: [
    {
      title: "実部と虚部の係数を見つける",
      prompt:
        "次の複素数の実部と虚部の係数を答えましょう。",
      questionMath: "z=4-3i",
      steps: [
        "標準形 z = a + bi と照らし合わせます。",
        "i のない数を実部として読み取ります。",
        "i に掛かっている数を虚部の係数として読み取ります。",
      ],
      math: [
        "z=a+bi",
        "a=4",
        "b=-3",
      ],
      answerMath: "\\operatorname{Re}(z)=4,\\quad\\operatorname{Im}(z)=-3",
      conclusion:
        "実部は4、虚部の係数は−3です。虚部そのものは−3iであることに注意しましょう。",
    },
    {
      title: "2つの複素数を等しいとする",
      prompt:
        "次の2つの複素数は等しいものとします。対応する成分を比べて m と n を求めましょう。",
      questionMath: "(m+2)+(3-n)i=5-2i",
      steps: [
        "両辺の実部を等しくします。",
        "方程式を解いて m を求めます。",
        "両辺の i の係数を等しくします。",
        "2つ目の方程式を解いて n を求めます。",
      ],
      math: [
        "m+2=5",
        "m=3",
        "3-n=-2",
        "n=5",
      ],
      answerMath: "m=3,\\quad n=5",
      conclusion:
        "m = 3、n = 5 のとき成分が一致します。等しい複素数は実部と虚部の係数がそれぞれ等しいためです。",
    },
    {
      title: "複素数を解にもつ二次方程式",
      prompt:
        "この二次方程式には実数解がありません。複素数の範囲ですべての解を求めましょう。",
      questionMath: "x^2+4x+13=0",
      steps: [
        "方程式の係数から判別式を計算します。",
        "判別式が負なので、平方根を i を使って表します。",
        "二次方程式の解の公式に代入します。",
        "それぞれの解を簡単にします。",
        "一方の解を代入して、答えを確認します。",
      ],
      math: [
        "\\Delta=4^2-4(1)(13)=-36",
        "\\sqrt{-36}=6i",
        "x=\\frac{-4\\pm6i}{2}",
        "x=-2\\pm3i",
        "(-2+3i)^2+4(-2+3i)+13=0",
      ],
      answerMath: "x=-2\\pm3i",
      conclusion:
        "解は−2 + 3i と−2 − 3iです。2つは共役な複素数の組で、この方程式には実数解がありません。",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "コツ",
  tip:
    "虚部とその係数を混同しないようにしましょう。z = 4 − 3i の虚部は−3i、Im(z) は−3です。",
  outroTitle: "さらに探検してみよう！",
  outro:
    "複素平面エクスプローラーで a と b を変えて、z の動きを見てみましょう。次に iⁿ の4つの位置を追います。次の教材では複素数の四則演算を学びます！",
};

const zhCN: LessonCopy = {
  title: "虚数与复数的基本概念",
  eyebrow: "复数 · 数学专题 · 高中动画教材",
  intro:
    "遇到过在实数范围内没有答案的方程吗？别担心，数学可以扩展到虚数和复数。让我们先认识它们，再到复平面上探索位置！",
  back: "返回复数专题",
  summaryTitle: "核心要点",
  summary:
    "复数通过满足 i² = −1 的虚数单位 i 扩展了实数。每个复数都可以写成 z = a + bi，其中 a、b 都是实数。a 称为实部，b 是虚部的系数。",
  whyTitle: "为什么需要虚数？",
  whyText:
    "在实数范围内，任何实数的平方都不会是负数。因此，方程 x² = −1 没有实数解。把数系扩展到 i 后，这个方程以及许多其他方程就能得到处理。",
  definitionTitle: "复数的标准形式",
  definitionText:
    "z = a + bi 包含两个分量。实部是 a，而不是整个 a + bi。虚部是 bi，它的系数是 b。",
  realPartTitle: "实部",
  realPartText: "位于实轴方向的分量；对于 z = a + bi，它的值是 a。",
  imaginaryPartTitle: "虚部",
  imaginaryPartText:
    "虚轴方向的分量是 bi。它的系数 Im(z) 等于 b。",
  numberKindsTitle: "实数还是纯虚数？",
  realNumberText:
    "实数可以看作虚部系数为0的复数。",
  pureImaginaryText:
    "纯虚数的实部为0。0既是实数，也是纯虚数。",
  equalityTitle: "两个复数相等的条件",
  equalityText:
    "分别比较实部和虚部系数。只有两组对应分量都相同时，两个复数才相等。",
  powerCycleTitle: "i的幂会循环",
  powerCycleText:
    "i的幂按四个值循环。i⁴ 回到1后，相同模式重新开始。用指数除以4的余数可以快速确定结果。",
  formulaTitle: "核心公式",
  visualTitle: "复平面探索器",
  visualInstructions:
    "调整系数 a 和 b，让点 z = a + bi 移动。观察实部、虚部和点的位置。点击“播放”，查看 iⁿ 每一步转过四分之一圈。",
  chartAria:
    "交互式复平面，显示点 z 和移动中的 i 的 n 次幂对应点。",
  realAxis: "实轴",
  imaginaryAxis: "虚轴",
  selectedNumberTitle: "当前复数",
  coefficientA: "系数 a",
  coefficientB: "系数 b",
  realPartOutput: "实部",
  imaginaryPartOutput: "虚部系数",
  pointLocationTitle: "点的位置",
  origin: "原点",
  realAxisLocation: "位于实轴上",
  imaginaryAxisLocation: "位于虚轴上",
  quadrantOne: "第一象限",
  quadrantTwo: "第二象限",
  quadrantThree: "第三象限",
  quadrantFour: "第四象限",
  phaseTitle: "i的幂循环",
  play: "播放循环",
  pause: "暂停循环",
  reset: "重置",
  examplesTitle: "例题与解析",
  easyLabel: "简单",
  mediumLabel: "中等",
  hardLabel: "困难",
  questionLabel: "题目",
  discussionLabel: "分步解析",
  answerLabel: "答案与含义",
  examples: [
    {
      title: "识别实部和虚部系数",
      prompt:
        "写出下列复数的实部和虚部系数。",
      questionMath: "z=4-3i",
      steps: [
        "与标准形式 z = a + bi 对照。",
        "把不含 i 的数读作实部。",
        "把乘在 i 前面的系数读作虚部系数。",
      ],
      math: [
        "z=a+bi",
        "a=4",
        "b=-3",
      ],
      answerMath: "\\operatorname{Re}(z)=4,\\quad\\operatorname{Im}(z)=-3",
      conclusion:
        "实部是4，虚部系数是−3。注意，虚部本身是−3i。",
    },
    {
      title: "利用对应分量求相等复数",
      prompt:
        "下面两个复数相等。通过比较对应分量求出 m 和 n。",
      questionMath: "(m+2)+(3-n)i=5-2i",
      steps: [
        "令等式两边的实部相等。",
        "解方程求 m。",
        "令等式两边 i 的系数相等。",
        "解第二个方程求 n。",
      ],
      math: [
        "m+2=5",
        "m=3",
        "3-n=-2",
        "n=5",
      ],
      answerMath: "m=3,\\quad n=5",
      conclusion:
        "当 m = 3、n = 5 时，两边分量相同。这是因为相等的复数具有相同的实部和虚部系数。",
    },
    {
      title: "求解具有复数根的二次方程",
      prompt:
        "这个二次方程没有实数根。请在复数范围内求出所有根。",
      questionMath: "x^2+4x+13=0",
      steps: [
        "根据方程系数计算判别式。",
        "判别式为负数，因此用 i 表示它的平方根。",
        "代入求根公式。",
        "化简每个根。",
        "代入其中一个根进行检验。",
      ],
      math: [
        "\\Delta=4^2-4(1)(13)=-36",
        "\\sqrt{-36}=6i",
        "x=\\frac{-4\\pm6i}{2}",
        "x=-2\\pm3i",
        "(-2+3i)^2+4(-2+3i)+13=0",
      ],
      answerMath: "x=-2\\pm3i",
      conclusion:
        "两个根是−2 + 3i 和−2 − 3i，它们是一对共轭复数；这个方程没有实数根。",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "小窍门",
  tip:
    "不要把虚部和虚部系数弄混：对于 z = 4 − 3i，虚部是−3i，而 Im(z) = −3。",
  outroTitle: "准备继续探索了吗？",
  outro:
    "在复平面探索器中调整 a 和 b，观察 z 的移动，再跟随 iⁿ 的四个位置。下一课我们将学习复数的代数运算！",
};

const ru: LessonCopy = {
  title: "Мнимые числа и понятие комплексного числа",
  eyebrow: "КОМПЛЕКСНЫЕ ЧИСЛА · УГЛУБЛЁННАЯ МАТЕМАТИКА · АНИМИРОВАННЫЙ УЧЕБНИК",
  intro:
    "Встречалось ли вам уравнение без ответа среди действительных чисел? Не беда: математика расширяется с помощью мнимых и комплексных чисел. Давайте познакомимся с ними и найдём их место на комплексной плоскости!",
  back: "Назад к комплексным числам",
  summaryTitle: "Главное",
  summary:
    "Комплексные числа расширяют действительные числа с помощью мнимой единицы i, для которой i² = −1. Любое комплексное число можно записать как z = a + bi, где a и b — действительные числа. Число a называется действительной частью, а b — коэффициентом мнимой части.",
  whyTitle: "Зачем нужны мнимые числа?",
  whyText:
    "Квадрат действительного числа не бывает отрицательным. Поэтому уравнение x² = −1 не имеет действительных решений. Расширив систему чисел с помощью i, мы можем решать это и многие другие уравнения.",
  definitionTitle: "Стандартная форма комплексного числа",
  definitionText:
    "Запись z = a + bi состоит из двух компонентов. Действительная часть — это a, а не всё выражение a + bi. Мнимая часть равна bi, её коэффициент — b.",
  realPartTitle: "Действительная часть",
  realPartText: "Компонент на действительной оси; для z = a + bi это значение a.",
  imaginaryPartTitle: "Мнимая часть",
  imaginaryPartText:
    "Компонент на мнимой оси равен bi. Его коэффициент Im(z) равен b.",
  numberKindsTitle: "Действительное или чисто мнимое?",
  realNumberText:
    "Действительное число можно рассматривать как комплексное число с нулевым коэффициентом мнимой части.",
  pureImaginaryText:
    "У чисто мнимого числа действительная часть равна нулю. Ноль является и действительным, и чисто мнимым числом.",
  equalityTitle: "Когда комплексные числа равны?",
  equalityText:
    "Приравняйте действительные части и отдельно коэффициенты мнимых частей. Числа равны, только если совпадают обе пары компонентов.",
  powerCycleTitle: "Степени i повторяются циклом",
  powerCycleText:
    "Степени i проходят цикл из четырёх значений. После i⁴ снова получается 1, и последовательность повторяется. Остаток от деления показателя на 4 помогает найти нужное значение.",
  formulaTitle: "Основные формулы",
  visualTitle: "Исследователь комплексной плоскости",
  visualInstructions:
    "Изменяйте коэффициенты a и b, чтобы перемещать точку z = a + bi. Следите за действительной и мнимой частями и положением точки. Нажмите «Пуск», чтобы цикл iⁿ поворачивался на четверть оборота за шаг.",
  chartAria:
    "Интерактивная комплексная плоскость с точкой z и движущейся точкой для i в степени n.",
  realAxis: "Действительная ось",
  imaginaryAxis: "Мнимая ось",
  selectedNumberTitle: "Выбранное число",
  coefficientA: "Коэффициент a",
  coefficientB: "Коэффициент b",
  realPartOutput: "Действительная часть",
  imaginaryPartOutput: "Коэффициент мнимой части",
  pointLocationTitle: "Положение точки",
  origin: "Начало координат",
  realAxisLocation: "На действительной оси",
  imaginaryAxisLocation: "На мнимой оси",
  quadrantOne: "I четверть",
  quadrantTwo: "II четверть",
  quadrantThree: "III четверть",
  quadrantFour: "IV четверть",
  phaseTitle: "Цикл степеней i",
  play: "Запустить цикл",
  pause: "Приостановить",
  reset: "Сбросить",
  examplesTitle: "Примеры с решениями",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  questionLabel: "Задание",
  discussionLabel: "Решение по шагам",
  answerLabel: "Ответ и смысл",
  examples: [
    {
      title: "Определение действительной части и коэффициента мнимой части",
      prompt:
        "Укажите действительную часть и коэффициент мнимой части следующего комплексного числа.",
      questionMath: "z=4-3i",
      steps: [
        "Сопоставьте число со стандартной формой z = a + bi.",
        "Число без i является действительной частью.",
        "Коэффициент при i является коэффициентом мнимой части.",
      ],
      math: [
        "z=a+bi",
        "a=4",
        "b=-3",
      ],
      answerMath: "\\operatorname{Re}(z)=4,\\quad\\operatorname{Im}(z)=-3",
      conclusion:
        "Действительная часть равна 4, коэффициент мнимой части равен −3. Сама мнимая часть — это −3i.",
    },
    {
      title: "Приравнивание двух комплексных чисел",
      prompt:
        "Два комплексных числа ниже равны. Найдите m и n, приравняв соответствующие компоненты.",
      questionMath: "(m+2)+(3-n)i=5-2i",
      steps: [
        "Приравняйте действительные части слева и справа.",
        "Решите уравнение относительно m.",
        "Приравняйте коэффициенты при i.",
        "Решите второе уравнение относительно n.",
      ],
      math: [
        "m+2=5",
        "m=3",
        "3-n=-2",
        "n=5",
      ],
      answerMath: "m=3,\\quad n=5",
      conclusion:
        "Компоненты совпадают при m = 3 и n = 5. Это работает, потому что у равных комплексных чисел совпадают действительные части и коэффициенты мнимых частей.",
    },
    {
      title: "Решение квадратного уравнения с комплексными корнями",
      prompt:
        "У этого квадратного уравнения нет действительных корней. Найдите все корни в комплексных числах.",
      questionMath: "x^2+4x+13=0",
      steps: [
        "Вычислите дискриминант по коэффициентам уравнения.",
        "Дискриминант отрицателен, поэтому выразите его корень через i.",
        "Подставьте значения в формулу корней квадратного уравнения.",
        "Упростите каждый корень.",
        "Проверьте подстановкой один из корней.",
      ],
      math: [
        "\\Delta=4^2-4(1)(13)=-36",
        "\\sqrt{-36}=6i",
        "x=\\frac{-4\\pm6i}{2}",
        "x=-2\\pm3i",
        "(-2+3i)^2+4(-2+3i)+13=0",
      ],
      answerMath: "x=-2\\pm3i",
      conclusion:
        "Корни равны −2 + 3i и −2 − 3i. Они образуют сопряжённую пару, а действительных корней уравнение не имеет.",
    },
  ] satisfies [ExampleCopy, ExampleCopy, ExampleCopy],
  tipTitle: "Полезный совет",
  tip:
    "Не путайте мнимую часть и её коэффициент: для z = 4 − 3i мнимая часть равна −3i, а Im(z) = −3.",
  outroTitle: "Готовы исследовать дальше?",
  outro:
    "Меняйте a и b в исследователе комплексной плоскости и наблюдайте за точкой z, затем проследите четыре положения iⁿ. В следующем уроке изучим алгебраические операции с комплексными числами!",
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, LessonCopy>;

const localizeFormula = (formula: string, language: Language) =>
  language === "id" || language === "ru"
    ? formula.replace(/(\d)\.(\d)/g, "$1{,}")
    : formula;

const difficultyStyles = [
  "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
  "border-amber-300/25 bg-amber-300/10 text-amber-100",
  "border-rose-300/25 bg-rose-300/10 text-rose-100",
];

const imaginaryPowers = ["1", "i", "-1", "-i"] as const;

const getPointLocation = (a: number, b: number, copy: LessonCopy) => {
  if (a === 0 && b === 0) return copy.origin;
  if (b === 0) return copy.realAxisLocation;
  if (a === 0) return copy.imaginaryAxisLocation;
  if (a > 0 && b > 0) return copy.quadrantOne;
  if (a < 0 && b > 0) return copy.quadrantTwo;
  if (a < 0 && b < 0) return copy.quadrantThree;
  return copy.quadrantFour;
};

const ComplexPlaneExplorer = ({
  copy,
  language,
}: {
  copy: LessonCopy;
  language: Language;
}) => {
  const [a, setA] = useState(3);
  const [b, setB] = useState(2);
  const [powerIndex, setPowerIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setInterval(() => {
      setPowerIndex((current) => (current + 1) % imaginaryPowers.length);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const formatMathNumber = (value: number) =>
    localizeFormula(String(value), language);
  const complexNumber =
    b < 0
      ? `z=${formatMathNumber(a)}${formatMathNumber(b)}i`
      : `z=${formatMathNumber(a)}+${formatMathNumber(b)}i`;
  const realX = 180 + a * 27;
  const realY = 145 - b * 24;
  const powerCoordinates = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
  ] as const;
  const [powerReal, powerImaginary] = powerCoordinates[powerIndex];
  const powerX = 180 + powerReal * 27;
  const powerY = 145 - powerImaginary * 24;
  const location = getPointLocation(a, b, copy);

  const reset = () => {
    setA(3);
    setB(2);
    setPowerIndex(0);
    setIsPlaying(false);
  };

  return (
    <section className="overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-900 shadow-xl">
      <div className="border-b border-white/10 p-5 sm:p-6">
        <div className="mb-2 flex items-center gap-2 text-cyan-100">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-display text-xl font-black sm:text-2xl">{copy.visualTitle}</h2>
        </div>
        <p className="max-w-3xl text-sm leading-6 text-slate-300">{copy.visualInstructions}</p>
      </div>

      <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#07101f] p-2 sm:p-4">
          <svg
            viewBox="0 0 360 300"
            role="img"
            aria-label={copy.chartAria}
            className="mx-auto w-full min-w-[320px] max-w-lg"
          >
            <rect x="1" y="1" width="358" height="298" rx="18" fill="#0b1730" />
            {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((tick) => (
              <g key={tick}>
                <path d={`M${180 + tick * 27} 25 V265`} stroke="#25344d" strokeDasharray="3 5" />
                <path d={`M45 ${145 - tick * 24} H315`} stroke="#25344d" strokeDasharray="3 5" />
                <text x={180 + tick * 27} y="160" textAnchor="middle" fill="#94a3b8" fontSize="10">
                  {tick}
                </text>
                <text x="169" y={149 - tick * 24} textAnchor="end" fill="#94a3b8" fontSize="10">
                  {tick}
                </text>
              </g>
            ))}
            <path d="M45 145 H315" stroke="#67e8f9" strokeWidth="2.5" />
            <path d="M180 265 V25" stroke="#c4b5fd" strokeWidth="2.5" />
            <path d={`M180 145 L${realX} ${realY}`} stroke="#22d3ee" strokeWidth="3" strokeDasharray="6 5" />
            <circle cx={realX} cy={realY} r="11" fill="#22d3ee" stroke="#ecfeff" strokeWidth="2" />
            <circle cx={realX - 3} cy={realY - 2} r="1.5" fill="#082f49" />
            <circle cx={realX + 3} cy={realY - 2} r="1.5" fill="#082f49" />
            <path d={`M${realX - 3} ${realY + 3} Q${realX} ${realY + 6} ${realX + 3} ${realY + 3}`} fill="none" stroke="#082f49" strokeWidth="1.5" strokeLinecap="round" />
            <path d={`M180 145 L${powerX} ${powerY}`} stroke="#facc15" strokeWidth="4" />
            <g className={isPlaying ? "animate-pulse" : ""}>
              <circle cx={powerX} cy={powerY} r="8" fill="#facc15" stroke="#fff7ed" strokeWidth="2" />
            </g>
            <circle cx="180" cy="145" r="4" fill="#f8fafc" />
            <text x="315" y="137" textAnchor="end" fill="#a5f3fc" fontSize="12" fontWeight="700">
              {copy.realAxis}
            </text>
            <text x="190" y="30" fill="#ddd6fe" fontSize="12" fontWeight="700">
              {copy.imaginaryAxis}
            </text>
            <text x="42" y="284" fill="#cbd5e1" fontSize="11">
              {copy.realPartOutput}
            </text>
            <text x="270" y="284" textAnchor="end" fill="#cbd5e1" fontSize="11">
              {copy.imaginaryPartOutput}
            </text>
            <text x={Math.min(realX + 12, 307)} y={Math.max(realY - 12, 40)} fill="#cffafe" fontSize="11" fontWeight="700">
              z
            </text>
            <text x={Math.min(powerX + 12, 307)} y={Math.max(powerY + 17, 40)} fill="#fde68a" fontSize="11" fontWeight="700">
              iⁿ
            </text>
          </svg>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-fuchsia-300/20 bg-fuchsia-400/10 p-4">
            <h3 className="mb-2 font-bold text-fuchsia-100">{copy.selectedNumberTitle}</h3>
            <div className="overflow-x-auto rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
              <BlockMath math={complexNumber} />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <label className="space-y-1 text-xs font-bold text-cyan-100">
                <span>{copy.coefficientA}</span>
                <input
                  type="number"
                  min="-5"
                  max="5"
                  step="0.1"
                  value={a}
                  onChange={(event) => {
                    const value = Number(event.currentTarget.value);
                    setA(Math.max(-5, Math.min(5, Number.isFinite(value) ? value : 0)));
                  }}
                  className="w-full rounded-lg border border-cyan-300/20 bg-slate-900 px-2 py-2 text-center text-white outline-none focus:border-cyan-300"
                />
              </label>
              <label className="space-y-1 text-xs font-bold text-violet-100">
                <span>{copy.coefficientB}</span>
                <input
                  type="number"
                  min="-5"
                  max="5"
                  step="0.1"
                  value={b}
                  onChange={(event) => {
                    const value = Number(event.currentTarget.value);
                    setB(Math.max(-5, Math.min(5, Number.isFinite(value) ? value : 0)));
                  }}
                  className="w-full rounded-lg border border-violet-300/20 bg-slate-900 px-2 py-2 text-center text-white outline-none focus:border-violet-300"
                />
              </label>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-slate-950/40 p-3">
                <p className="text-xs text-slate-400">{copy.realPartOutput}</p>
                <BlockMath math={`\\operatorname{Re}(z)=${formatMathNumber(a)}`} />
              </div>
              <div className="rounded-xl bg-slate-950/40 p-3">
                <p className="text-xs text-slate-400">{copy.imaginaryPartOutput}</p>
                <BlockMath math={`\\operatorname{Im}(z)=${formatMathNumber(b)}`} />
              </div>
            </div>
            <p className="mt-2 text-sm text-cyan-50">
              {copy.pointLocationTitle}: <strong>{location}</strong>
            </p>
          </div>

          <div className="rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4">
            <h3 className="mb-2 font-bold text-amber-100">{copy.phaseTitle}</h3>
            <div className="rounded-xl bg-slate-950/40 px-2 py-1 text-center text-amber-50">
              <BlockMath math={`i^{${powerIndex}}=${imaginaryPowers[powerIndex]}`} />
            </div>
            <div className="mt-2 grid grid-cols-4 gap-1">
              {imaginaryPowers.map((value, index) => (
                <button
                  key={index}
                  type="button"
                  aria-pressed={powerIndex === index}
                  onClick={() => {
                    setPowerIndex(index);
                    setIsPlaying(false);
                  }}
                  className={`rounded-lg px-1 py-2 text-sm font-bold transition ${
                    powerIndex === index
                      ? "bg-amber-300/25 text-amber-50 ring-1 ring-amber-200/30"
                      : "bg-slate-950/30 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  <BlockMath math={`i^{${index}}=${value}`} />
                </button>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                aria-label={isPlaying ? copy.pause : copy.play}
                aria-pressed={isPlaying}
                onClick={() => setIsPlaying((playing) => !playing)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500/20 px-2 py-2.5 text-xs font-bold text-cyan-100 ring-1 ring-cyan-300/25 transition hover:bg-cyan-500/30 sm:text-sm"
              >
                {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
                {isPlaying ? copy.pause : copy.play}
              </button>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-2 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 sm:text-sm"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {copy.reset}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ExampleCard = ({
  copy,
  index,
  level,
  language,
}: {
  copy: LessonCopy;
  index: number;
  level: string;
  language: Language;
}) => {
  const example = copy.examples[index];
  return (
    <article className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 shadow-lg">
      <div className="border-b border-white/10 bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 p-4 sm:p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-3 py-1 text-xs font-black ${difficultyStyles[index]}`}>
            {level}
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
            {copy.examplesTitle} {index + 1}
          </span>
        </div>
        <h3 className="text-lg font-black text-white sm:text-xl">{example.title}</h3>
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <div className="rounded-2xl border border-blue-300/15 bg-blue-400/5 p-4">
          <p className="mb-2 text-xs font-black uppercase tracking-wider text-blue-200">
            {copy.questionLabel}
          </p>
          <p className="text-sm leading-6 text-slate-200">{example.prompt}</p>
          <div className="mt-3 overflow-x-auto rounded-xl border border-blue-300/15 bg-blue-400/5 px-2 py-1 text-center text-blue-50">
            <BlockMath math={localizeFormula(example.questionMath, language)} />
          </div>
        </div>
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-wider text-cyan-200">
            {copy.discussionLabel}
          </p>
          <ol className="space-y-3">
            {example.steps.map((step, stepIndex) => (
              <li key={`${example.title}-${stepIndex}`} className="flex gap-3 text-sm leading-6 text-slate-300">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-300/15 text-xs font-black text-cyan-100">
                  {stepIndex + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p>{step}</p>
                  <div className="mt-2 overflow-x-auto rounded-xl border border-cyan-300/15 bg-cyan-300/5 px-2 py-1 text-center text-slate-100">
                    <BlockMath math={localizeFormula(example.math[stepIndex], language)} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4">
          <p className="mb-1 text-xs font-black uppercase tracking-wider text-emerald-200">
            {copy.answerLabel}
          </p>
          <div className="mb-2 overflow-x-auto text-emerald-50">
            <BlockMath math={localizeFormula(example.answerMath, language)} />
          </div>
          <p className="text-sm leading-6 text-emerald-50">{example.conclusion}</p>
        </div>
      </div>
    </article>
  );
};

const SmaBilanganKompleksDasarPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);
  const levels = [copy.easyLabel, copy.mediumLabel, copy.hardLabel];

  return (
    <div className="animation-submaterial-route sma-statistika-route relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/bilangan-kompleks" />
      <main className="relative z-10 mx-auto w-full max-w-5xl space-y-6 px-4 pb-14 pt-20 sm:px-6">
        <header className="relative overflow-hidden rounded-3xl border border-indigo-300/20 bg-gradient-to-br from-indigo-950/90 via-slate-900/90 to-cyan-950/80 p-5 shadow-2xl shadow-indigo-950/30 sm:p-8">
          <div className="absolute -right-8 -top-10 opacity-20" aria-hidden="true">
            <svg viewBox="0 0 180 140" className="w-44">
              <path d="M15 70 H165 M90 18 V122" stroke="#67e8f9" strokeWidth="3" />
              <path d="M90 70 L134 35" stroke="#a78bfa" strokeWidth="5" strokeLinecap="round" />
              <circle cx="134" cy="35" r="7" fill="#facc15" />
              <circle cx="90" cy="26" r="12" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
              <circle cx="86" cy="24" r="1.5" fill="#0f172a" />
              <circle cx="94" cy="24" r="1.5" fill="#0f172a" />
              <path d="M86 30 Q90 34 94 30" fill="none" stroke="#0f172a" strokeWidth="1.5" />
              <text x="149" y="30" fill="#f0abfc" fontSize="17" fontWeight="700">i</text>
            </svg>
          </div>
          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-300/10 px-3 py-1.5 text-[10px] font-black tracking-[0.16em] text-cyan-100 sm:text-xs">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.eyebrow}
            </div>
            <h1 className="max-w-3xl font-display text-2xl font-black leading-tight text-white sm:text-4xl">
              {copy.title}
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
              {copy.intro}
            </p>
          </div>
        </header>

        <section className="rounded-3xl border border-violet-300/20 bg-violet-500/10 p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-200" aria-hidden="true" />
            <h2 className="font-display text-xl font-black text-violet-100">{copy.summaryTitle}</h2>
          </div>
          <p className="text-sm leading-7 text-slate-200">{copy.summary}</p>
          <div className="my-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-center text-cyan-50">
              <h3 className="mb-2 text-xs font-black uppercase tracking-wider text-cyan-200">{copy.whyTitle}</h3>
              <BlockMath math="i^2=-1,\\quad i=\\sqrt{-1}" />
              <p className="text-sm leading-6 text-slate-200">{copy.whyText}</p>
            </div>
            <div className="rounded-2xl border border-fuchsia-300/20 bg-fuchsia-400/10 p-4 text-center text-fuchsia-50">
              <h3 className="mb-2 text-xs font-black uppercase tracking-wider text-fuchsia-200">{copy.definitionTitle}</h3>
              <BlockMath math="z=a+bi,\\quad a,b\\in\\mathbb{R}" />
              <BlockMath math="\\operatorname{Re}(z)=a,\\quad\\operatorname{Im}(z)=b" />
              <p className="text-sm leading-6 text-slate-200">{copy.definitionText}</p>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <article className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4">
              <h3 className="mb-2 font-bold text-emerald-100">{copy.realPartTitle}</h3>
              <p className="text-sm leading-6 text-slate-200">{copy.realPartText}</p>
              <div className="mt-2 rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
                <BlockMath math="z=a+0i=a" />
              </div>
            </article>
            <article className="rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4">
              <h3 className="mb-2 font-bold text-amber-100">{copy.imaginaryPartTitle}</h3>
              <p className="text-sm leading-6 text-slate-200">{copy.imaginaryPartText}</p>
              <div className="mt-2 rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
                <BlockMath math="z=0+bi=bi" />
              </div>
            </article>
            <article className="rounded-2xl border border-indigo-300/20 bg-indigo-400/10 p-4">
              <h3 className="mb-2 font-bold text-indigo-100">{copy.numberKindsTitle}</h3>
              <p className="text-sm leading-6 text-slate-200">{copy.realNumberText}</p>
              <p className="mt-2 text-sm leading-6 text-slate-200">{copy.pureImaginaryText}</p>
            </article>
            <article className="rounded-2xl border border-rose-300/20 bg-rose-400/10 p-4">
              <h3 className="mb-2 font-bold text-rose-100">{copy.equalityTitle}</h3>
              <p className="mb-2 text-sm leading-6 text-slate-200">{copy.equalityText}</p>
              <div className="rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
                <BlockMath math="a+bi=c+di\\iff a=c,\\quad b=d" />
              </div>
            </article>
          </div>
          <div className="mt-4 rounded-2xl border border-violet-300/20 bg-violet-400/10 p-4">
            <h3 className="mb-2 font-bold text-violet-100">{copy.powerCycleTitle}</h3>
            <p className="mb-2 text-sm leading-6 text-slate-200">{copy.powerCycleText}</p>
            <div className="overflow-x-auto rounded-xl bg-slate-950/40 px-2 py-1 text-center text-white">
              <BlockMath math="i^0=1,\\quad i^1=i,\\quad i^2=-1,\\quad i^3=-i,\\quad i^4=1" />
            </div>
          </div>
        </section>

        <ComplexPlaneExplorer copy={copy} language={language} />

        <section>
          <div className="mb-4">
            <h2 className="font-display text-2xl font-black text-white">{copy.examplesTitle}</h2>
          </div>
          <div className="grid gap-4">
            {levels.map((level, index) => (
              <ExampleCard
                key={`${level}-${index}`}
                copy={copy}
                index={index}
                level={level}
                language={language}
              />
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-amber-300/20 bg-gradient-to-r from-amber-500/10 to-orange-500/10 p-5 sm:p-6">
          <h2 className="mb-2 font-display text-xl font-black text-amber-100">{copy.tipTitle}</h2>
          <p className="text-sm leading-7 text-amber-50">{copy.tip}</p>
        </section>

        <section className="rounded-3xl border border-fuchsia-300/20 bg-gradient-to-r from-fuchsia-500/10 to-indigo-500/10 p-5 sm:p-6">
          <h2 className="mb-2 font-display text-xl font-black text-fuchsia-100">{copy.outroTitle}</h2>
          <p className="text-sm leading-7 text-slate-200">{copy.outro}</p>
        </section>
      </main>
      <div className="pointer-events-none fixed bottom-5 left-5 z-20 hidden md:block">
        <a
          href="/ruang-untuk-guru/sma/buku-animasi/bilangan-kompleks"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-sm font-bold text-slate-200 shadow-lg backdrop-blur transition hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {copy.back}
        </a>
      </div>
    </div>
  );
};

export default SmaBilanganKompleksDasarPage;
