import { pickLang } from "@/lib/pickLang";
import type { ReactNode } from "react";
import { BookOpen, Calculator, Lightbulb, Target } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";

const translations: Record<Language, {
  title: string;
  subtitle: string;
  intro: string;
  introBody: string;
  note: string;
  meaning: string;
  fractional: string;
  simplify: string;
  operations: string;
  rationalize: string;
  nested: string;
  examples: string;
  step: string;
  result: string;
  tip: string;
  back: string;
}> = {
  id: {
    title: "BENTUK AKAR DAN MERASIONALKAN PENYEBUT",
    subtitle: "SMA · Bilangan Berpangkat · Materi Matematika",
    intro: "🌟 Kenapa kita perlu belajar bentuk akar?",
    introBody: "Pernahkah kamu menghitung panjang sisi persegi yang luasnya 5 cm²? Jawabannya adalah √5 cm — bukan bilangan bulat dan bukan pecahan biasa. Inilah yang disebut bentuk akar. Bentuk akar muncul saat menghitung diagonal, jarak, dan banyak masalah matematika lainnya.",
    note: "Materi ini erat kaitannya dengan pangkat. Pastikan kamu sudah memahami konsep bilangan berpangkat sebelum melanjutkan.",
    meaning: "📘 Pengertian Bentuk Akar",
    fractional: "📘 Hubungan Bentuk Akar dengan Pangkat Pecahan",
    simplify: "📘 Penyederhanaan Bentuk Akar",
    operations: "📘 Operasi pada Bentuk Akar",
    rationalize: "📘 Merasionalkan Penyebut",
    nested: "📘 Menyederhanakan Bentuk Akar Bertingkat",
    examples: "📝 Contoh Soal",
    step: "Langkah",
    result: "Hasil",
    tip: "Tips",
    back: "Kembali ke Eksponen dan Logaritma",
  },
  en: {
    title: "RADICAL EXPRESSIONS AND RATIONALISING DENOMINATORS",
    subtitle: "High School · Exponents · Mathematics Material",
    intro: "🌟 Why do we need to learn radical expressions?",
    introBody: "Have you ever found the side of a square with area 5 cm²? The answer is √5 cm — neither an integer nor an ordinary fraction. This is a radical expression. Radicals appear when calculating diagonals, distances, and many other mathematical problems.",
    note: "This material is closely related to exponents. Make sure you understand powers before continuing.",
    meaning: "📘 What Are Radical Expressions?",
    fractional: "📘 Radicals and Fractional Exponents",
    simplify: "📘 Simplifying Radical Expressions",
    operations: "📘 Operations with Radicals",
    rationalize: "📘 Rationalising the Denominator",
    nested: "📘 Simplifying Nested Radicals",
    examples: "📝 Worked Examples",
    step: "Step",
    result: "Result",
    tip: "Tip",
    back: "Back to Exponents and Logarithms",
  },
  ja: {
    title: "根号の表現と分母の有理化",
    subtitle: "高校 · 累乗 · 数学教材",
    intro: "🌟 なぜ根号の表現を学ぶのか？",
    introBody: "面積5 cm²の正方形の一辺は√5 cm。整数でも普通の分数でもない、この形が根号の表現です。根号は対角線や距離など、さまざまな数学の問題に現れます。",
    note: "この内容は累乗と深く関係しています。先に累乗の概念を理解してから進みましょう。",
    meaning: "📘 根号の表現とは？",
    fractional: "📘 根号と分数指数の関係",
    simplify: "📘 根号の簡略化",
    operations: "📘 根号の演算",
    rationalize: "📘 分母の有理化",
    nested: "📘 二重根号の簡略化",
    examples: "📝 例題",
    step: "ステップ",
    result: "結果",
    tip: "ヒント",
    back: "指数と対数に戻る",
  },
};

const fractionalExponentExplanation: Record<Language, string> = {
  id: "Aturan pangkat menunjukkan bahwa menaikkan nilai berpangkat 1/n dengan pangkat n mengembalikan nilai semula. Karena akar adalah operasi kebalikannya, pangkat 1/n menyatakan akar ke-n. Jadi, pangkat m/n berarti mengambil akar ke-n lalu memangkatkannya dengan m. Untuk akar berindeks genap, radikannya harus nonnegatif.",
  en: "The laws of exponents show that raising a value with exponent 1/n to the nth power returns the original value. Since a root is the inverse operation, exponent 1/n represents the nth root. Thus, exponent m/n means taking the nth root and then raising it to m. For an even-indexed root, the radicand must be nonnegative.",
  "ms-MY": "Hukum indeks menunjukkan bahawa menaikkan nilai berkuasa 1/n kepada kuasa n mengembalikan nilai asal. Oleh sebab punca ialah operasi songsang, kuasa 1/n mewakili punca ke-n. Maka, kuasa m/n bermaksud mengambil punca ke-n kemudian menaikkannya kepada kuasa m. Bagi punca berindeks genap, radikannya mestilah bukan negatif.",
  ja: "累乗の法則では、指数 1/n の値を n 乗すると元の値に戻ります。根号は累乗の逆演算なので、指数 1/n は n 乗根を表します。したがって、指数 m/n は n 乗根を取ってから m 乗することを表します。偶数乗根では、根号の中身は 0 以上でなければなりません。",
  "zh-CN": "幂的运算法则表明，将一个数的 1/n 次幂再取 n 次幂会得到原数。开方是乘方的逆运算，因此 1/n 次幂表示 n 次方根。由此，m/n 次幂表示先开 n 次方根，再取 m 次方。偶数次根的被开方数必须非负。",
  ru: "Свойства степеней показывают, что возведение значения со степенью 1/n в степень n возвращает исходное значение. Извлечение корня — обратная операция возведению в степень, поэтому степень 1/n обозначает корень n-й степени. Значит, степень m/n означает сначала извлечь корень n-й степени, затем возвести результат в степень m. Подкоренное выражение для корня чётной степени должно быть неотрицательным.",
};

const fractionalRootDefinition: Record<Language, string> = {
  id: "Bentuk akar merupakan cara menuliskan pangkat pecahan: pangkat 1/n berarti akar ke-n, sedangkan pangkat m/n berarti akar ke-n dari a^m. Untuk n genap, a harus nonnegatif.",
  en: "A radical is a way to write a fractional exponent: exponent 1/n means the nth root, while m/n means the nth root of a^m. For even n, a must be nonnegative.",
  "ms-MY": "Bentuk punca ialah cara menulis kuasa pecahan: kuasa 1/n bermaksud punca ke-n, manakala m/n bermaksud punca ke-n bagi a^m. Jika n genap, a mestilah bukan negatif.",
  ja: "根号は分数指数を表す書き方です。指数 1/n は n 乗根、指数 m/n は a^m の n 乗根を表します。n が偶数のとき、a は 0 以上でなければなりません。",
  "zh-CN": "根式是分数指数的一种写法：指数 1/n 表示 n 次方根，指数 m/n 表示 a^m 的 n 次方根。n 为偶数时，a 必须非负。",
  ru: "Радикал — это способ записать дробную степень: степень 1/n означает корень n-й степени, а m/n — корень n-й степени из a^m. При чётном n число a должно быть неотрицательным.",
};

const variableExampleLabels: Record<Language, string> = {
  id: "Contoh dengan variabel",
  en: "Variable example",
  "ms-MY": "Contoh dengan pemboleh ubah",
  ja: "文字を含む例",
  "zh-CN": "含变量的例子",
  ru: "Пример с переменными",
};

const additionalMathTranslations = {
  id: {
    exampleLabel: "Contoh",
    rationalizePrompt: "Rasionalkan penyebut",
    simplifyPrompt: "Sederhanakan",
    andWord: "dan",
    thenWord: "sehingga",
    rationalizeDifferenceNote:
      "Jika penyebut berupa pengurangan, kalikan dengan konjugat berupa penjumlahan. Penyebutnya menjadi selisih kuadrat.",
    multiplyByConjugate: "Kalikan pembilang dan penyebut dengan konjugatnya",
    nestedDerivationTitle: "Asal-usul rumus akar bertingkat",
    nestedDerivationIntro:
      "Rumus ini diperoleh dengan mengkuadratkan jumlah dan selisih dua akar. Perhatikan perhitungannya berikut:",
    nestedNoTwoNote:
      "Jika tidak ada angka 2 di depan akar dalam, samakan 2√ab dengan koefisien akar tersebut, lalu kuadratkan kedua sisi untuk mencari ab.",
  },
  en: {
    exampleLabel: "Example",
    rationalizePrompt: "Rationalise the denominator",
    simplifyPrompt: "Simplify",
    andWord: "and",
    thenWord: "so",
    rationalizeDifferenceNote:
      "If the denominator is a difference, multiply by its sum conjugate. The denominator becomes a difference of squares.",
    multiplyByConjugate: "Multiply the numerator and denominator by the conjugate",
    nestedDerivationTitle: "Where the nested-radical formula comes from",
    nestedDerivationIntro:
      "The formulas come from squaring the sum and difference of two radicals. Follow the expansion below:",
    nestedNoTwoNote:
      "If there is no 2 before the inner radical, match 2√ab with its radical coefficient, then square both sides to find ab.",
  },
  "ms-MY": {
    exampleLabel: "Contoh",
    rationalizePrompt: "Rasionalkan penyebut",
    simplifyPrompt: "Permudahkan",
    andWord: "dan",
    thenWord: "maka",
    rationalizeDifferenceNote:
      "Jika penyebut ialah beza, darab dengan konjugat berbentuk tambah. Penyebut akan menjadi beza kuasa dua.",
    multiplyByConjugate: "Darabkan pengangka dan penyebut dengan konjugatnya",
    nestedDerivationTitle: "Asal-usul rumus punca kuasa bersarang",
    nestedDerivationIntro:
      "Rumus ini diperoleh dengan mengkuasa duakan jumlah dan beza dua punca kuasa. Ikuti pengiraan berikut:",
    nestedNoTwoNote:
      "Jika tiada angka 2 di hadapan punca kuasa dalam, samakan 2√ab dengan pekali punca kuasa itu, kemudian kuasa duakan kedua-dua belah untuk mencari ab.",
  },
  ja: {
    exampleLabel: "例題",
    rationalizePrompt: "分母を有理化せよ",
    simplifyPrompt: "簡単にせよ",
    andWord: "と",
    thenWord: "したがって",
    rationalizeDifferenceNote:
      "分母が差の場合は、和の共役を掛けます。分母は平方差になります。",
    multiplyByConjugate: "分子と分母に共役を掛けます",
    nestedDerivationTitle: "二重根号の公式の導き方",
    nestedDerivationIntro:
      "この公式は、2つの根号の和と差をそれぞれ2乗して導きます。次の展開を見てみましょう：",
    nestedNoTwoNote:
      "内側の根号の前に 2 がない場合は、2√ab をその根号の係数と一致させ、両辺を2乗して ab を求めます。",
  },
  "zh-CN": {
    exampleLabel: "例题",
    rationalizePrompt: "有理化分母",
    simplifyPrompt: "化简",
    andWord: "和",
    thenWord: "因此",
    rationalizeDifferenceNote:
      "如果分母是两个根式之差，就乘以对应的和共轭式。分母会变成平方差。",
    multiplyByConjugate: "分子和分母同时乘以共轭式",
    nestedDerivationTitle: "套根式公式的推导",
    nestedDerivationIntro:
      "这些公式来自对两个根式的和与差分别平方。请看下面的展开过程：",
    nestedNoTwoNote:
      "如果内层根号前没有系数 2，就令 2√ab 等于该根号项的系数，再将两边平方求 ab。",
  },
  ru: {
    exampleLabel: "Пример",
    rationalizePrompt: "Рационализируйте знаменатель",
    simplifyPrompt: "Упростите",
    andWord: "и",
    thenWord: "поэтому",
    rationalizeDifferenceNote:
      "Если знаменатель является разностью, умножьте на сопряжённую сумму. Знаменатель станет разностью квадратов.",
    multiplyByConjugate: "Умножьте числитель и знаменатель на сопряжённое выражение",
    nestedDerivationTitle: "Вывод формулы для вложенного корня",
    nestedDerivationIntro:
      "Формулы выводятся возведением в квадрат суммы и разности двух корней. Рассмотрим раскрытие скобок:",
    nestedNoTwoNote:
      "Если перед внутренним корнем нет коэффициента 2, приравняйте 2√ab коэффициенту корня и возведите обе части в квадрат, чтобы найти ab.",
  },
} satisfies Record<Language, {
  exampleLabel: string;
  rationalizePrompt: string;
  simplifyPrompt: string;
  andWord: string;
  thenWord: string;
  rationalizeDifferenceNote: string;
  multiplyByConjugate: string;
  nestedDerivationTitle: string;
  nestedDerivationIntro: string;
  nestedNoTwoNote: string;
}>;

const rationalizationTranslations: Record<Language, {
  intro: string;
  singleTitle: string;
  singleExplanation: string;
  binomialTitle: string;
  binomialExplanation: string;
}> = {
  id: {
    intro: "Tujuannya adalah membuat penyebut rasional tanpa mengubah nilai pecahan. Kalikan pembilang dan penyebut dengan faktor yang sama.",
    singleTitle: "Penyebut tunggal",
    singleExplanation: "Kalikan dengan √b/√b, yang nilainya 1. Nilai pecahan tetap, sedangkan penyebut menjadi (√b)² = b.",
    binomialTitle: "Penyebut binomial",
    binomialExplanation: "Kalikan dengan bentuk sekawan, yaitu bentuk yang tandanya dibalik. Hasil kali jumlah dan selisih menghilangkan suku tengah, sehingga penyebut menjadi selisih kuadrat.",
  },
  en: {
    intro: "The goal is to make the denominator rational without changing the fraction's value. Multiply the numerator and denominator by the same factor.",
    singleTitle: "Single-term denominator",
    singleExplanation: "Multiply by √b/√b, which equals 1. The fraction's value stays the same, while the denominator becomes (√b)² = b.",
    binomialTitle: "Binomial denominator",
    binomialExplanation: "Multiply by the conjugate, which reverses the sign between the terms. The product cancels the middle terms, leaving a difference of squares in the denominator.",
  },
  "ms-MY": {
    intro: "Tujuannya adalah menjadikan penyebut rasional tanpa mengubah nilai pecahan. Darabkan pengangka dan penyebut dengan faktor yang sama.",
    singleTitle: "Penyebut tunggal",
    singleExplanation: "Darab dengan √b/√b, yang nilainya 1. Nilai pecahan kekal, manakala penyebut menjadi (√b)² = b.",
    binomialTitle: "Penyebut binomial",
    binomialExplanation: "Darab dengan bentuk sekawan yang menukar tanda antara sebutan. Hasil darab ini menghapuskan sebutan tengah, lalu penyebut menjadi beza kuasa dua.",
  },
  ja: {
    intro: "分数の値を変えずに分母を有理数にするのが目的です。同じ因数を分子と分母に掛けます。",
    singleTitle: "単項式の分母",
    singleExplanation: "√b/√b（値は1）を掛けます。分数の値は変わらず、分母は (√b)² = b になります。",
    binomialTitle: "二項式の分母",
    binomialExplanation: "符号を反対にした共役を掛けます。積では中間項が消え、分母は平方差になります。",
  },
  "zh-CN": {
    intro: "目标是在不改变分数值的前提下使分母有理化。将分子和分母同时乘以同一个因式。",
    singleTitle: "单项式分母",
    singleExplanation: "乘以 √b/√b（其值为1）。分数值不变，分母变为 (√b)² = b。",
    binomialTitle: "二项式分母",
    binomialExplanation: "乘以符号相反的共轭式。相乘后中间项抵消，分母化为平方差。",
  },
  ru: {
    intro: "Цель — сделать знаменатель рациональным, не меняя значение дроби. Для этого умножьте числитель и знаменатель на один и тот же множитель.",
    singleTitle: "Одночленный знаменатель",
    singleExplanation: "Умножьте на √b/√b, равное 1. Значение дроби не изменится, а знаменатель станет (√b)² = b.",
    binomialTitle: "Двухчленный знаменатель",
    binomialExplanation: "Умножьте на сопряжённое выражение с противоположным знаком. Средние члены сократятся, и знаменатель станет разностью квадратов.",
  },
};

const pageClosingTranslations: Record<Language, {
  summaryTitle: string;
  summaryItems: string[];
  tipsTitle: string;
  tipsItems: string[];
}> = {
  id: {
    summaryTitle: "Rangkuman materi",
    summaryItems: [
      "Bentuk akar menyatakan akar suatu bilangan dan dapat ditulis sebagai pangkat pecahan. Untuk akar berindeks genap, bilangan di dalam akar harus tidak negatif.",
      "Sederhanakan akar dengan memfaktorkan bilangan kuadrat sempurna. Penjumlahan dan pengurangan hanya dapat dilakukan pada bentuk akar sejenis.",
      "Gunakan sifat perkalian dan pembagian akar untuk mengolah koefisien serta bilangan di dalam akar.",
      "Rasionalkan penyebut tunggal dengan mengalikan akar yang sama; untuk penyebut binomial, gunakan bentuk sekawan dan selisih kuadrat.",
      "Untuk akar bertingkat, cocokkan jumlah dan hasil kali dua bilangan dengan identitas kuadrat jumlah atau selisih, lalu periksa tanda dan nilainya.",
    ],
    tipsTitle: "Tips dan trik",
    tipsItems: [
      "Sebelum mengoperasikan bentuk akar, sederhanakan setiap akar terlebih dahulu.",
      "Gabungkan suku akar hanya jika bilangan di dalam akarnya sama, seperti menggabungkan suku sejenis.",
      "Saat memakai sekawan, balik tanda di antara suku dan kalikan seluruh pembilang serta penyebut.",
      "Periksa hasil rasionalisasi dengan mengalikan kembali penyebutnya; untuk binomial, gunakan (p+q)(p−q)=p²−q².",
      "Pada akar bertingkat, cari pasangan yang jumlah dan hasil kalinya sesuai, kemudian pastikan hasil akar memenuhi syarat tanda.",
    ],
  },
  en: {
    summaryTitle: "Topic summary",
    summaryItems: [
      "A radical represents a root and can be written as a fractional exponent. For an even-indexed root, the radicand must be nonnegative.",
      "Simplify radicals by factoring out perfect squares. Add or subtract only like radicals.",
      "Use the product and quotient rules for radicals to work with coefficients and radicands.",
      "Rationalise a single-term denominator by multiplying by the same radical; for a binomial, use its conjugate and the difference-of-squares identity.",
      "For nested radicals, match the sum and product of two numbers to a squared-sum or squared-difference identity, then check signs and values.",
    ],
    tipsTitle: "Tips and tricks",
    tipsItems: [
      "Simplify each radical before carrying out operations.",
      "Combine radical terms only when their radicands match, just as with like terms.",
      "When using a conjugate, reverse the sign between the terms and multiply the entire numerator and denominator.",
      "Check rationalisation by multiplying the denominator back out; for a binomial, use (p+q)(p−q)=p²−q².",
      "For a nested radical, find a pair with the required sum and product, then verify the signs satisfy the root conditions.",
    ],
  },
  "ms-MY": {
    summaryTitle: "Ringkasan topik",
    summaryItems: [
      "Bentuk punca mewakili punca kuasa dan boleh ditulis sebagai kuasa pecahan. Bagi punca berindeks genap, nilai di dalam punca mestilah bukan negatif.",
      "Permudahkan punca dengan memfaktorkan kuasa dua sempurna. Tambah atau tolak hanya punca sejenis.",
      "Gunakan hukum darab dan bahagi punca kuasa untuk mengolah pekali serta nilai di dalam punca.",
      "Rasionalkan penyebut tunggal dengan mendarabkan punca yang sama; bagi penyebut binomial, gunakan bentuk sekawan dan beza kuasa dua.",
      "Bagi punca kuasa bersarang, padankan jumlah dan hasil darab dua nombor dengan identiti kuasa dua jumlah atau beza, kemudian semak tanda dan nilainya.",
    ],
    tipsTitle: "Petua dan trik",
    tipsItems: [
      "Permudahkan setiap punca sebelum melakukan operasi.",
      "Gabungkan sebutan punca hanya apabila nilai di dalam puncanya sama, seperti sebutan sejenis.",
      "Apabila menggunakan bentuk sekawan, tukar tanda antara sebutan dan darabkan seluruh pengangka serta penyebut.",
      "Semak hasil rasionalisasi dengan mendarabkan penyebut semula; bagi binomial, gunakan (p+q)(p−q)=p²−q².",
      "Bagi punca bersarang, cari pasangan dengan jumlah dan hasil darab yang sesuai, kemudian pastikan tandanya memenuhi syarat punca.",
    ],
  },
  ja: {
    summaryTitle: "学習内容のまとめ",
    summaryItems: [
      "根号は数の根を表し、分数指数でも表せます。偶数乗根では、根号の中身は0以上です。",
      "平方数を因数として取り出すと根号を簡単にできます。加減できるのは同じ根号を持つ項だけです。",
      "根号の積と商の性質を使って、係数と根号の中身を計算します。",
      "単項式の分母には同じ根号を掛け、二項式の分母には共役を掛けて平方差にします。",
      "二重根号では、2数の和と積を平方の和・差の公式に合わせ、符号と値を確認します。",
    ],
    tipsTitle: "学習のコツ",
    tipsItems: [
      "計算を始める前に、それぞれの根号を簡単にしましょう。",
      "根号の中身が同じ項だけを、同類項のようにまとめます。",
      "共役を使うときは項の間の符号を反対にし、分子と分母全体に掛けます。",
      "分母を展開して有理化を確認します。二項式には (p+q)(p−q)=p²−q² を使います。",
      "二重根号では和と積が合う数の組を探し、根号の符号条件も確認します。",
    ],
  },
  "zh-CN": {
    summaryTitle: "内容总结",
    summaryItems: [
      "根式表示一个数的方根，也可以写成分数指数。偶数次根号内的数必须非负。",
      "通过提出完全平方因数来化简根式。只有被开方数相同的根式项才能相加或相减。",
      "使用根式乘法和除法性质计算系数及被开方数。",
      "单项式分母乘以相同根式；二项式分母乘以共轭式，利用平方差有理化。",
      "化简套根式时，将两个数的和与积对应到和、差的平方公式，并检查符号和数值。",
    ],
    tipsTitle: "技巧与提示",
    tipsItems: [
      "进行运算前，先分别化简每个根式。",
      "只有被开方数相同的根式项才能合并，类似于合并同类项。",
      "使用共轭式时，改变两项之间的符号，并将整个分子和分母同时相乘。",
      "展开分母以检查有理化结果；二项式可用 (p+q)(p−q)=p²−q²。",
      "套根式要寻找和与积都符合条件的一对数，并检查根号的符号条件。",
    ],
  },
  ru: {
    summaryTitle: "Краткое содержание",
    summaryItems: [
      "Корень можно записать как дробную степень. Подкоренное выражение для корня чётной степени должно быть неотрицательным.",
      "Упрощайте корни, вынося полные квадраты. Складывать и вычитать можно только подобные радикалы.",
      "Используйте свойства произведения и частного корней для вычисления коэффициентов и подкоренных выражений.",
      "Для одночленного знаменателя умножайте на тот же корень; для двучленного используйте сопряжённое выражение и разность квадратов.",
      "Во вложенном корне сопоставьте сумму и произведение двух чисел с формулой квадрата суммы или разности и проверьте знаки и значения.",
    ],
    tipsTitle: "Полезные советы",
    tipsItems: [
      "Перед вычислениями сначала упростите каждый корень.",
      "Объединяйте только радикалы с одинаковыми подкоренными выражениями.",
      "При умножении на сопряжённое меняйте знак между слагаемыми и умножайте весь числитель и знаменатель.",
      "Проверьте результат, раскрыв знаменатель; для двучлена используйте (p+q)(p−q)=p²−q².",
      "Для вложенного корня подберите числа с нужными суммой и произведением и проверьте условия для знаков.",
    ],
  },
};

const Section = ({
  title,
  icon,
  color,
  children,
}: {
  title: string;
  icon: ReactNode;
  color: string;
  children: ReactNode;
}) => (
  <section className={`overflow-hidden rounded-2xl border border-${color}-400/30 bg-card/80 backdrop-blur`}>
    <div className="flex w-full items-center gap-3 px-5 py-4 text-left">
      <span className="flex items-center gap-3">
        <span className={`text-${color}-400`}>{icon}</span>
        <span className="font-body text-sm font-semibold text-white md:text-base">{title}</span>
      </span>
    </div>
    <div className="space-y-4 px-5 pb-5">{children}</div>
  </section>
);

const Example = ({
  number,
  color,
  question,
  children,
  label = "Contoh",
}: {
  number: number;
  color: string;
  question: ReactNode;
  children: ReactNode;
  label?: string;
}) => (
  <div className={`rounded-xl border border-${color}-400/25 bg-${color}-500/5 p-4`}>
    <div className={`mb-3 text-xs font-bold uppercase tracking-wider text-${color}-400`}>{label} {number}</div>
    <div className="rounded-lg bg-slate-900/60 p-3 text-sm text-white">{question}</div>
    <div className="mt-3 space-y-2 text-sm leading-relaxed text-white/80">{children}</div>
  </div>
);

const VariableExample = ({
  language,
  color,
  children,
}: {
  language: Language;
  color: string;
  children: ReactNode;
}) => (
  <div className={`rounded-xl border border-${color}-400/25 bg-${color}-500/5 p-4`}>
    <div className={`mb-3 text-xs font-bold uppercase tracking-wider text-${color}-400`}>{variableExampleLabels[language]}</div>
    <div className="space-y-2 text-sm leading-relaxed text-white/80">{children}</div>
  </div>
);

const SmaBentukAkarPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const additional = pickLang(additionalMathTranslations, language);
  const rationalization = rationalizationTranslations[language];
  const pageClosing = pageClosingTranslations[language];

  return (
    <div className="animation-submaterial-route sma-exponent-logarithm-route relative min-h-screen overflow-x-hidden gradient-space text-white">
      <Starfield />
      <PageNavigation prevPath="/sma/buku-animasi/eksponen-dan-logaritma" />
      <main className="relative z-10 mx-auto w-full max-w-4xl px-4 pb-20 pt-12">
        <header className="mb-8 rounded-[2rem] border border-cyan-300/25 bg-gradient-to-br from-cyan-950/90 via-indigo-950/80 to-fuchsia-950/70 p-6 text-center shadow-2xl shadow-cyan-950/30 md:p-10">
          <BookOpen className="mx-auto mb-4 h-10 w-10 text-cyan-300" />
          <h1 className="font-display text-2xl font-black leading-tight text-cyan-100 md:text-4xl">{t.title}</h1>
          <p className="mt-3 font-body text-sm text-white/65 md:text-base">{t.subtitle}</p>
        </header>

        <div className="mb-5 flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-white/55">
            <Lightbulb className="h-4 w-4 text-yellow-300" />
            Materi visual · contoh bertahap · siap dipakai mengajar
          </div>
        </div>

        <div className="space-y-4">
          <Section title={t.intro} icon={<Lightbulb className="h-5 w-5" />} color="yellow">
            <p className="font-body text-sm leading-relaxed text-white/80">{t.introBody}</p>
            <div className="rounded-xl border border-yellow-400/30 bg-yellow-500/10 p-4 text-sm leading-relaxed text-yellow-100">
              <strong>{t.tip}:</strong> {t.note}
            </div>
          </Section>

          <Section title={t.meaning} icon={<Target className="h-5 w-5" />} color="green">
            <div className="rounded-xl border border-green-400/25 bg-green-500/10 p-4">
              <p className="text-sm leading-relaxed text-white/80">{fractionalRootDefinition[language]}</p>
              <BlockMath math="a^{\frac{1}{n}}=\sqrt[n]{a},\quad a^{\frac{m}{n}}=\sqrt[n]{a^m}=\left(\sqrt[n]{a}\right)^m" />
              <p className="text-sm leading-relaxed text-white/80">
                Bentuk akar adalah akar dari suatu bilangan yang tidak dapat disederhanakan menjadi bilangan rasional. Secara umum:
              </p>
              <BlockMath math="\sqrt[n]{a}=b \Longleftrightarrow b^n=a,\quad a\ge 0,\;b\ge 0" />
              <p className="text-sm leading-relaxed text-white/75">
                Jika <InlineMath math="n=2" />, tanda akar ditulis <InlineMath math="\sqrt{\;}" />. Bilangan di dalam tanda akar disebut radicand.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-900/60 p-4 text-center text-sm">
                <p className="mb-2 text-xs text-white/55">Bukan bentuk akar (rasional)</p>
                <InlineMath math="\sqrt{9}=3,\quad \sqrt{49}=7" />
              </div>
              <div className="rounded-xl bg-slate-900/60 p-4 text-center text-sm text-cyan-200">
                <p className="mb-2 text-xs text-white/55">Bentuk akar (irasional)</p>
                <InlineMath math="\sqrt{2},\quad \sqrt{3},\quad \sqrt{5}" />
              </div>
            </div>
            <Example number={1} color="green" question={<>Tentukan apakah <InlineMath math="\sqrt{16},\sqrt{20},\sqrt{36},\sqrt{50}" /> merupakan bentuk akar.</>}>
              <p><strong>{t.step}:</strong> cek apakah radicand merupakan bilangan kuadrat sempurna.</p>
              <p><InlineMath math="\sqrt{16}=4" /> dan <InlineMath math="\sqrt{36}=6" /> bukan bentuk akar, sedangkan <InlineMath math="\sqrt{20}" /> dan <InlineMath math="\sqrt{50}" /> merupakan bentuk akar.</p>
            </Example>
            <VariableExample language={language} color="green">
              <BlockMath math="\sqrt{x^2}=|x|,\quad x=2\Longrightarrow \sqrt{x^2+1}=\sqrt{5}" />
            </VariableExample>
          </Section>

          <Section title={t.fractional} icon={<Target className="h-5 w-5" />} color="purple">
            <p className="text-sm leading-relaxed text-white/80">{fractionalExponentExplanation[language]}</p>
            <div className="rounded-xl border border-purple-400/25 bg-purple-500/10 p-4 text-center">
              <BlockMath math="\left(a^{\frac{1}{n}}\right)^n=a\quad\Longrightarrow\quad a^{\frac{1}{n}}=\sqrt[n]{a}" />
              <BlockMath math="a^{\frac{m}{n}}=\sqrt[n]{a^m}=\left(\sqrt[n]{a}\right)^m" />
            </div>
            <Example number={2} color="purple" question={<>Hitung <InlineMath math="8^{\frac{2}{3}}" />.</>}>
              <p><strong>{t.step} 1:</strong> ubah ke bentuk akar: <InlineMath math="8^{\frac{2}{3}}=\sqrt[3]{8^2}" />.</p>
              <p><strong>{t.result}:</strong> <InlineMath math="\sqrt[3]{64}=4" />.</p>
            </Example>
            <VariableExample language={language} color="purple">
              <BlockMath math="x>0,\quad x^{\frac{5}{2}}=\sqrt{x^5}=\left(\sqrt{x}\right)^5=x^2\sqrt{x}" />
            </VariableExample>
          </Section>

          <Section title={t.simplify} icon={<Target className="h-5 w-5" />} color="cyan">
            <p className="text-sm leading-relaxed text-white/80">Faktorkan radicand, keluarkan faktor yang merupakan kuadrat sempurna, lalu tulis bentuk paling sederhana.</p>
            <div className="rounded-xl border border-cyan-400/25 bg-cyan-500/10 p-4">
              <BlockMath math="\sqrt{a\cdot b}=\sqrt{a}\cdot\sqrt{b}" />
              <BlockMath math="\sqrt{m^2\cdot k}=m\sqrt{k},\quad m>0" />
            </div>
            <Example number={3} color="cyan" question={<>Sederhanakan <InlineMath math="\sqrt{48}" />.</>}>
              <p><strong>{t.step} 1:</strong> <InlineMath math="48=16\cdot3" />.</p>
              <p><strong>{t.result}:</strong> <InlineMath math="\sqrt{48}=\sqrt{16\cdot3}=4\sqrt{3}" />.</p>
            </Example>
            <VariableExample language={language} color="cyan">
              <BlockMath math="x,y\ge0,\quad \sqrt{72x^4y^3}=\sqrt{36x^4y^2\cdot2y}=6x^2y\sqrt{2y}" />
            </VariableExample>
          </Section>

          <Section title={t.operations} icon={<Calculator className="h-5 w-5" />} color="orange">
            <div className="grid gap-3 desktop:grid-cols-3 phone-land:grid-cols-2">
              <div className="rounded-xl bg-slate-900/60 p-4 text-sm">
                <p className="mb-2 font-semibold text-orange-300">Penjumlahan/Pengurangan</p>
                <BlockMath math="a\sqrt{b}\pm c\sqrt{b}=(a\pm c)\sqrt{b}" />
                <p className="text-white/65">Hanya bentuk akar sejenis yang dapat dijumlahkan.</p>
              </div>
              <div className="rounded-xl bg-slate-900/60 p-4 text-sm">
                <p className="mb-2 font-semibold text-orange-300">Perkalian</p>
                <BlockMath math="\sqrt{a}\cdot\sqrt{b}=\sqrt{ab}" />
                <BlockMath math="p\sqrt{a}\cdot q\sqrt{b}=pq\sqrt{ab}" />
              </div>
              <div className="rounded-xl bg-slate-900/60 p-4 text-sm">
                <p className="mb-2 font-semibold text-orange-300">Pembagian</p>
                <BlockMath math="\frac{\sqrt{a}}{\sqrt{b}}=\sqrt{\frac{a}{b}}" />
              </div>
            </div>
            <Example number={4} color="orange" question={<>Hitung <InlineMath math="\sqrt{12}+\sqrt{27}-\sqrt{48}" />.</>}>
              <p><InlineMath math="\sqrt{12}=2\sqrt{3}" />, <InlineMath math="\sqrt{27}=3\sqrt{3}" />, dan <InlineMath math="\sqrt{48}=4\sqrt{3}" />.</p>
              <p><strong>{t.result}:</strong> <InlineMath math="2\sqrt{3}+3\sqrt{3}-4\sqrt{3}=\sqrt{3}" />.</p>
            </Example>
            <VariableExample language={language} color="orange">
              <BlockMath math="x\ge0,\quad 2x\sqrt{3}+5x\sqrt{3}-\sqrt{12x^2}=7x\sqrt{3}-2x\sqrt{3}=5x\sqrt{3}" />
            </VariableExample>
          </Section>

          <Section title={t.rationalize} icon={<Target className="h-5 w-5" />} color="pink">
            <p className="text-sm leading-relaxed text-white/80">{rationalization.intro}</p>
            <div className="space-y-3">
              <div className="rounded-xl bg-slate-900/60 p-4">
                <p className="mb-2 text-sm font-semibold text-pink-300">{rationalization.singleTitle}</p>
                <p className="mb-2 text-sm leading-relaxed text-white/65">{rationalization.singleExplanation}</p>
                <BlockMath math="\frac{a}{\sqrt{b}}=\frac{a}{\sqrt{b}}\cdot\frac{\sqrt{b}}{\sqrt{b}}" />
                <BlockMath math="=\frac{a\sqrt{b}}{(\sqrt{b})(\sqrt{b})}" />
                <BlockMath math="=\frac{a\sqrt{b}}{(\sqrt{b})^2}=\frac{a\sqrt{b}}{b},\quad b>0" />
              </div>
              <div className="rounded-xl bg-slate-900/60 p-4">
                <p className="mb-2 text-sm font-semibold text-pink-300">{rationalization.binomialTitle}</p>
                <p className="mb-2 text-sm leading-relaxed text-white/65">{rationalization.binomialExplanation}</p>
                <BlockMath math="\frac{c}{\sqrt{a}+\sqrt{b}}=\frac{c}{\sqrt{a}+\sqrt{b}}\cdot\frac{\sqrt{a}-\sqrt{b}}{\sqrt{a}-\sqrt{b}}" />
                <BlockMath math="=\frac{c(\sqrt{a}-\sqrt{b})}{(\sqrt{a})^2-(\sqrt{b})^2}=\frac{c(\sqrt{a}-\sqrt{b})}{a-b},\quad a,b\ge0,\ a\ne b" />
                <BlockMath math="\frac{c}{\sqrt{a}-\sqrt{b}}=\frac{c}{\sqrt{a}-\sqrt{b}}\cdot\frac{\sqrt{a}+\sqrt{b}}{\sqrt{a}+\sqrt{b}}" />
                <BlockMath math="=\frac{c(\sqrt{a}+\sqrt{b})}{(\sqrt{a})^2-(\sqrt{b})^2}=\frac{c(\sqrt{a}+\sqrt{b})}{a-b},\quad a,b\ge0,\ a\ne b" />
                <p className="text-sm leading-relaxed text-white/65">{additional.rationalizeDifferenceNote}</p>
              </div>
            </div>
            <Example number={5} color="pink" label={additional.exampleLabel} question={<>{additional.rationalizePrompt} <InlineMath math="\dfrac{8}{\sqrt{6}-\sqrt{2}}" />.</>}>
              <p>{additional.multiplyByConjugate} <InlineMath math="\sqrt{6}+\sqrt{2}" />.</p>
              <BlockMath math="\frac{8}{\sqrt{6}-\sqrt{2}}=\frac{8}{\sqrt{6}-\sqrt{2}}\cdot\frac{\sqrt{6}+\sqrt{2}}{\sqrt{6}+\sqrt{2}}" />
              <BlockMath math="=\frac{8(\sqrt{6}+\sqrt{2})}{(\sqrt{6})^2-(\sqrt{2})^2}=\frac{8(\sqrt{6}+\sqrt{2})}{6-2}" />
              <BlockMath math="=\frac{8(\sqrt{6}+\sqrt{2})}{4}=2(\sqrt{6}+\sqrt{2})=2\sqrt{6}+2\sqrt{2}" />
              <p><strong>{t.result}:</strong> <InlineMath math="2\sqrt{6}+2\sqrt{2}" />.</p>
            </Example>
            <Example number={6} color="pink" label={additional.exampleLabel} question={<>{additional.rationalizePrompt} <InlineMath math="\dfrac{5}{3+\sqrt{5}}" />.</>}>
              <p>{additional.multiplyByConjugate} <InlineMath math="3-\sqrt{5}" />.</p>
              <BlockMath math="\frac{5}{3+\sqrt{5}}=\frac{5}{3+\sqrt{5}}\cdot\frac{3-\sqrt{5}}{3-\sqrt{5}}" />
              <BlockMath math="=\frac{5(3-\sqrt{5})}{3^2-(\sqrt{5})^2}=\frac{5(3-\sqrt{5})}{9-5}" />
              <BlockMath math="=\frac{5(3-\sqrt{5})}{4}=\frac{15-5\sqrt{5}}{4}" />
              <p><strong>{t.result}:</strong> <InlineMath math="\dfrac{15-5\sqrt{5}}{4}" />.</p>
            </Example>
            <VariableExample language={language} color="pink">
              <p>{additional.multiplyByConjugate} <InlineMath math="\sqrt{x}-\sqrt{y}" />.</p>
              <BlockMath math="x,y\ge0,\ x\ne y,\quad \frac{3}{\sqrt{x}+\sqrt{y}}=\frac{3}{\sqrt{x}+\sqrt{y}}\cdot\frac{\sqrt{x}-\sqrt{y}}{\sqrt{x}-\sqrt{y}}" />
              <BlockMath math="=\frac{3(\sqrt{x}-\sqrt{y})}{(\sqrt{x}+\sqrt{y})(\sqrt{x}-\sqrt{y})}" />
              <BlockMath math="=\frac{3(\sqrt{x}-\sqrt{y})}{(\sqrt{x})^2-(\sqrt{y})^2}" />
              <BlockMath math="=\frac{3(\sqrt{x}-\sqrt{y})}{x-y}" />
            </VariableExample>
          </Section>

          <Section title={t.nested} icon={<Target className="h-5 w-5" />} color="violet">
            <p className="text-sm leading-relaxed text-white/80">Akar bertingkat memiliki bentuk akar di dalam akar. Gunakan hubungan jumlah dan hasil kali untuk menemukan dua bilangan yang sesuai.</p>
            <div className="rounded-xl border border-violet-400/25 bg-violet-500/10 p-4">
              <BlockMath math="\sqrt{a+b+2\sqrt{ab}}=\sqrt{a}+\sqrt{b}" />
              <BlockMath math="\sqrt{a+b-2\sqrt{ab}}=\sqrt{a}-\sqrt{b},\quad a\ge b\ge0" />
            </div>
            <div className="rounded-xl border border-violet-400/25 bg-violet-500/10 p-4">
              <p className="mb-2 text-sm font-semibold text-violet-200">{additional.nestedDerivationTitle}</p>
              <p className="mb-3 text-sm leading-relaxed text-white/80">{additional.nestedDerivationIntro}</p>
              <BlockMath math="(\sqrt{a}+\sqrt{b})^2=(\sqrt{a})^2+2\sqrt{a}\sqrt{b}+(\sqrt{b})^2" />
              <BlockMath math="=a+2\sqrt{ab}+b" />
              <BlockMath math="=a+b+2\sqrt{ab}" />
              <BlockMath math="(\sqrt{a}-\sqrt{b})^2=(\sqrt{a})^2-2\sqrt{a}\sqrt{b}+(\sqrt{b})^2" />
              <BlockMath math="=a-2\sqrt{ab}+b" />
              <BlockMath math="=a+b-2\sqrt{ab},\quad a\ge b\ge0" />
            </div>
            <Example number={7} color="violet" question={<>Sederhanakan <InlineMath math="\sqrt{5+2\sqrt{6}}" />.</>}>
              <p>Cari <InlineMath math="a+b=5" /> dan <InlineMath math="ab=6" />, yaitu <InlineMath math="a=3,b=2" />.</p>
              <p><strong>{t.result}:</strong> <InlineMath math="\sqrt{5+2\sqrt{6}}=\sqrt{3}+\sqrt{2}" />.</p>
            </Example>
            <Example number={8} color="violet" label={additional.exampleLabel} question={<>{additional.simplifyPrompt} <InlineMath math="\sqrt{7-2\sqrt{12}}" />.</>}>
              <p><InlineMath math="a+b=7,\quad ab=12" />, {additional.thenWord} <InlineMath math="a=4,\ b=3" />.</p>
              <p><strong>{t.result}:</strong> <InlineMath math="\sqrt{7-2\sqrt{12}}=\sqrt{4}-\sqrt{3}=2-\sqrt{3}" />.</p>
            </Example>
            <Example number={9} color="violet" label={additional.exampleLabel} question={<>{additional.simplifyPrompt} <InlineMath math="\sqrt{13+4\sqrt{10}}" />.</>}>
              <p><InlineMath math="a+b=13,\quad ab=40" />, {additional.thenWord} <InlineMath math="a=5,\ b=8" />.</p>
              <p><InlineMath math="2\sqrt{ab}=2\sqrt{40}=4\sqrt{10}" />.</p>
              <p><strong>{t.result}:</strong> <InlineMath math="\sqrt{13+4\sqrt{10}}=\sqrt{5}+\sqrt{8}=\sqrt{5}+2\sqrt{2}" />.</p>
            </Example>
            <Example number={10} color="violet" label={additional.exampleLabel} question={<>{additional.simplifyPrompt} <InlineMath math="\sqrt{16-6\sqrt{7}}" />.</>}>
              <p><InlineMath math="a+b=16,\quad ab=63" />, {additional.thenWord} <InlineMath math="a=9,\ b=7" /> {additional.andWord} <InlineMath math="a>b" />.</p>
              <p><InlineMath math="2\sqrt{ab}=2\sqrt{63}=6\sqrt{7}" />.</p>
              <p><strong>{t.result}:</strong> <InlineMath math="\sqrt{16-6\sqrt{7}}=\sqrt{9}-\sqrt{7}=3-\sqrt{7}" />.</p>
            </Example>
            <div className="rounded-xl border border-violet-400/25 bg-violet-500/10 p-4">
              <p className="mb-2 text-sm leading-relaxed text-white/80">{additional.nestedNoTwoNote}</p>
              <BlockMath math="\sqrt{m+k\sqrt{n}}=\sqrt{a}+\sqrt{b},\quad a+b=m,\quad 2\sqrt{ab}=k\sqrt{n}\Longrightarrow ab=\frac{k^2n}{4},\quad m,n,k\ge0" />
            </div>
            <Example number={11} color="violet" label={additional.exampleLabel} question={<>{additional.simplifyPrompt} <InlineMath math="\sqrt{7+\sqrt{24}}" />.</>}>
              <BlockMath math="\sqrt{24}=2\sqrt{6},\quad a+b=7,\quad 2\sqrt{ab}=2\sqrt{6}" />
              <BlockMath math="ab=6,\quad u^2-7u+6=(u-1)(u-6)=0\Longrightarrow a=1,\ b=6" />
              <p><strong>{t.result}:</strong> <InlineMath math="\sqrt{7+\sqrt{24}}=\sqrt{1}+\sqrt{6}=1+\sqrt{6}" />.</p>
            </Example>
            <VariableExample language={language} color="violet">
              <BlockMath math="x,y\ge0,\quad \sqrt{x^2+y^2+2\sqrt{x^2y^2}}=x+y" />
            </VariableExample>
          </Section>
        </div>

        <div className="mt-8 space-y-4">
          <section className="rounded-2xl border border-cyan-300/20 bg-cyan-500/10 p-5">
            <h2 className="font-display text-sm font-bold text-cyan-200">{pageClosing.summaryTitle}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/75">
              {pageClosing.summaryItems.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
          <section className="rounded-2xl border border-yellow-300/20 bg-yellow-500/10 p-5">
            <h2 className="font-display text-sm font-bold text-yellow-200">{pageClosing.tipsTitle}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/75">
              {pageClosing.tipsItems.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
};

export default SmaBentukAkarPage;