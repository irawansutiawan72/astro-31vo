import { useEffect, useState } from "react";
import { BookOpen, Lightbulb, Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

const id = {
  title: "Limit Trigonometri",
  subtitle: "Buku Animasi Matematika · SMA · Limit Fungsi Trigonometri (Peminatan MIPA)",
  greeting: "Siap menjinakkan limit? Kita mulai! ✨",
  intro: "Limit trigonometri membantu kita membaca nilai yang didekati fungsi sinus, cosinus, dan tangen. Kuncinya bukan menghafal banyak rumus, melainkan mengenali pola sudut kecil lalu memilih identitas yang pas.",
  radiansTitle: "Catatan penting: gunakan radian",
  radiansNote: "Rumus limit istimewa di bawah berlaku saat sudut dinyatakan dalam radian. Jadi, sebelum menghitung, pastikan pengaturan kalkulator atau satuan sudutnya sudah benar.",
  goalsTitle: "Setelah menjelajah, kamu bisa",
  goals: [
    "Mengenali tiga limit trigonometri istimewa.",
    "Mengubah bentuk soal dengan identitas trigonometri.",
    "Menyelesaikan limit di sekitar nol maupun sudut tertentu.",
  ],
  sectionNav: "Pilih subbab",
  sections: [
    {
      title: "1. Limit istimewa di sekitar nol",
      summary: "Saat sudut mendekati nol, perbandingan sinus terhadap sudut mendekati satu. Dua pola turunannya membantu kita menghitung banyak soal dengan cepat.",
      body: "Bayangkan sudut makin kecil dan makin dekat ke nol. Nilai sinusnya ikut mengecil, tetapi perbandingan sinus dengan sudutnya semakin dekat ke satu. Dari pola ini, kita memperoleh tiga limit dasar yang jadi bekal utama.",
      examples: [
        {
          prompt: "Mudah — gunakan pola sinus dibagi sudut.",
          explanation: "Sudut pada sinus sama persis dengan penyebut. Setelah sudut baru diperkenalkan, bentuknya langsung menjadi limit dasar sinus.",
        },
        {
          prompt: "Sedang — perhatikan pengali pada sudut.",
          explanation: "Pisahkan faktor agar sinus dan sudut di dalamnya memiliki bentuk yang sama. Faktor yang tertinggal menjadi nilai limit.",
        },
        {
          prompt: "Sulit — gunakan limit istimewa cosinus.",
          explanation: "Sudut di dalam cosinus memiliki pengali lima. Kuadrat pengali itu muncul saat penyebut diubah menjadi kuadrat sudut baru.",
        },
      ],
    },
    {
      title: "2. Ubah bentuk dengan identitas",
      summary: "Soal tidak selalu menampilkan pola dasar secara langsung. Identitas sinus, tangen, dan cosinus bisa membuka bentuknya.",
      body: "Jika sudut-sudutnya memiliki pengali berbeda, buat setiap bagian menjadi perbandingan terhadap sudutnya sendiri. Untuk bentuk satu dikurangi cosinus, identitas setengah sudut sering menjadi jalan pintas yang rapi.",
      examples: [
        {
          prompt: "Mudah — bandingkan dua sinus.",
          explanation: "Bentuk pembilang dan penyebut sebagai limit dasar masing-masing. Rasio pengali sudut menjadi hasil akhirnya.",
        },
        {
          prompt: "Sedang — ubah tangen menjadi sinus dan cosinus.",
          explanation: "Pisahkan tangen terhadap sudutnya, lalu pisahkan sinus terhadap sudutnya. Kedua limit istimewa bernilai satu.",
        },
        {
          prompt: "Sulit — manfaatkan identitas satu dikurangi cosinus.",
          explanation: "Ubah pembilang menjadi dua kali kuadrat sinus setengah sudut. Setelah itu, soal menjadi kuadrat rasio dua limit sinus.",
        },
      ],
    },
    {
      title: "3. Limit di sekitar sudut tertentu",
      summary: "Limit istimewa tetap bisa dipakai saat nilai pendekatan bukan nol. Kita cukup menggeser sudut ke bentuk baru yang mendekati nol.",
      body: "Misalkan sudut mendekati nilai tertentu. Kurangkan nilai pendekatannya untuk membentuk sudut kecil baru. Untuk bentuk selisih sinus atau satu dikurangi sinus, identitas jumlah-ke-hasil-kali dan rasionalisasi membantu mengurai bentuk.",
      examples: [
        {
          prompt: "Mudah — buat sudut baru yang mendekati nol.",
          explanation: "Sudut pada sinus dan penyebut sama-sama menjadi nol ketika nilai pendekatan dimasukkan. Ganti bagian itu dengan variabel baru, lalu pakai limit dasar.",
        },
        {
          prompt: "Sedang — ubah selisih sinus dengan identitas.",
          explanation: "Identitas jumlah-ke-hasil-kali memisahkan bagian yang menuju cosinus sudut tetap dan bagian yang berbentuk sinus sudut kecil.",
        },
        {
          prompt: "Sulit — rapikan satu dikurangi sinus.",
          explanation: "Kalikan dengan bentuk sekawan agar pembilang berubah menjadi kuadrat cosinus. Dengan pergeseran sudut, cosinus tersebut menjadi sinus sudut kecil.",
        },
      ],
    },
  ],
  formulaTitle: "Bekal rumus",
  examplesTitle: "Ayo pecahkan contoh",
  questionLabel: "Soal",
  solutionLabel: "Lihat pembahasan",
  hideSolutionLabel: "Tutup pembahasan",
  stepsLabel: "Langkah penyelesaian",
  conclusionLabel: "Kesimpulan",
  easy: "Mudah",
  medium: "Sedang",
  hard: "Sulit",
  interactiveTitle: "Laboratorium sudut kecil",
  interactiveIntro: "Geser sudut atau mainkan animasi. Perhatikan bagaimana nilai perbandingan sinus terhadap sudut makin mendekati satu.",
  angleLabel: "Sudut saat ini",
  ratioLabel: "Perbandingan sinus dan sudut",
  sliderLabel: "Atur besar sudut dalam radian",
  playLabel: "Mainkan animasi",
  pauseLabel: "Jeda animasi",
  resetLabel: "Atur ulang sudut",
  reducedMotionNote: "Animasi otomatis dinonaktifkan sesuai preferensi gerakan perangkat. Kamu tetap bisa menggeser sudut secara manual.",
  diagramLabel: "Lingkaran satuan dengan sudut yang dapat diubah, garis proyeksi sinus, dan penanda bergerak.",
  approachesOne: "mendekati satu",
  tipsTitle: "Tips & trik cepat",
  tips: [
    "Coba substitusi langsung lebih dulu. Jika muncul bentuk tak tentu, ubah bentuknya sebelum menyimpulkan.",
    "Untuk sinus atau tangen dengan sudut berpola, samakan sudut di pembilang dan penyebut; faktor pengalinya jangan sampai hilang.",
    "Ingat pasangan penting: satu dikurangi cosinus bisa diubah menjadi dua kali kuadrat sinus setengah sudut.",
    "Periksa radian. Limit istimewa ini tidak berlaku dengan cara yang sama jika sudut masih dalam derajat.",
  ],
  recapTitle: "Inti perjalanan",
  recap: "Kenali limit dasar, ubah soal dengan identitas yang sesuai, lalu geser sudut pendekatan ke nol. Dengan tiga langkah itu, limit trigonometri terasa jauh lebih bersahabat.",
};

type T = typeof id;

const en: T = {
  title: "Trigonometric Limits",
  subtitle: "Animated Mathematics Book · High School · Limits and Continuity",
  greeting: "Ready to tame limits? Let's go! ✨",
  intro: "Trigonometric limits help us read the values approached by sine, cosine, and tangent functions. The key is not memorizing a pile of formulas: spot a small-angle pattern and choose the right identity.",
  radiansTitle: "Important note: use radians",
  radiansNote: "The special limit formulas below apply when angles are measured in radians. Before calculating, make sure your calculator and angle unit are set correctly.",
  goalsTitle: "By the end, you can",
  goals: [
    "Recognize three special trigonometric limits.",
    "Transform expressions with trigonometric identities.",
    "Evaluate limits near zero and near a chosen angle.",
  ],
  sectionNav: "Choose a section",
  sections: [
    {
      title: "1. Special limits near zero",
      summary: "As an angle approaches zero, the ratio of its sine to the angle approaches one. Two related patterns help us solve many limits quickly.",
      body: "Imagine an angle shrinking closer and closer to zero. Its sine shrinks too, but the ratio of the sine to the angle gets closer to one. This gives us three basic limits to build on.",
      examples: [
        {
          prompt: "Easy — use the sine-over-angle pattern.",
          explanation: "The angle inside the sine matches the denominator. After naming that angle with a new variable, the expression is exactly the basic sine limit.",
        },
        {
          prompt: "Medium — watch the angle multiplier.",
          explanation: "Separate the factors so the sine and its angle have the same form. The remaining multiplier becomes the limit.",
        },
        {
          prompt: "Hard — use the special cosine limit.",
          explanation: "The angle inside the cosine is multiplied by five. Squaring that multiplier appears when the denominator is rewritten using the new angle.",
        },
      ],
    },
    {
      title: "2. Transform expressions with identities",
      summary: "A problem may not show a basic limit directly. Sine, tangent, and cosine identities can reveal its structure.",
      body: "When angles have different multipliers, turn each part into a ratio with its own angle. For one minus cosine, the half-angle identity is often a neat shortcut.",
      examples: [
        {
          prompt: "Easy — compare two sine terms.",
          explanation: "Rewrite the numerator and denominator as basic limits. The ratio of their angle multipliers gives the result.",
        },
        {
          prompt: "Medium — rewrite tangent using sine and cosine.",
          explanation: "Separate tangent over its angle, then sine over its angle. Both special limits equal one.",
        },
        {
          prompt: "Hard — use the one-minus-cosine identity.",
          explanation: "Rewrite the numerator as twice the square of a half-angle sine. The problem then becomes the square of a ratio of two sine limits.",
        },
      ],
    },
    {
      title: "3. Limits near a chosen angle",
      summary: "Special limits still work when the approach value is not zero. Shift the angle into a new form that approaches zero.",
      body: "Suppose an angle approaches a fixed value. Subtract that value to make a new small angle. For a difference of sines or one minus sine, sum-to-product and rationalization help simplify the expression.",
      examples: [
        {
          prompt: "Easy — create a new angle approaching zero.",
          explanation: "The sine angle and denominator both become zero at the approach value. Replace that part with a new variable, then use the basic limit.",
        },
        {
          prompt: "Medium — transform the sine difference with an identity.",
          explanation: "The sum-to-product identity separates a factor approaching the cosine of a fixed angle from a small-angle sine ratio.",
        },
        {
          prompt: "Hard — simplify one minus sine.",
          explanation: "Multiply by the conjugate so the numerator becomes cosine squared. After shifting the angle, that cosine becomes a small-angle sine.",
        },
      ],
    },
  ],
  formulaTitle: "Formula toolkit",
  examplesTitle: "Let's solve some examples",
  questionLabel: "Problem",
  solutionLabel: "Show solution",
  hideSolutionLabel: "Hide solution",
  stepsLabel: "Solution steps",
  conclusionLabel: "Conclusion",
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  interactiveTitle: "Small-angle lab",
  interactiveIntro: "Move the angle slider or play the animation. Watch the sine-to-angle ratio get closer to one.",
  angleLabel: "Current angle",
  ratioLabel: "Sine-to-angle ratio",
  sliderLabel: "Adjust the angle in radians",
  playLabel: "Play animation",
  pauseLabel: "Pause animation",
  resetLabel: "Reset angle",
  reducedMotionNote: "Automatic animation is off to respect your device's motion preference. You can still adjust the angle manually.",
  diagramLabel: "Unit circle with an adjustable angle, a sine projection, and a moving marker.",
  approachesOne: "approaches one",
  tipsTitle: "Quick tips",
  tips: [
    "Try direct substitution first. If you get an indeterminate form, transform it before drawing a conclusion.",
    "For sine or tangent patterns, match the angle in the numerator and denominator; do not lose the multiplier.",
    "Remember this key pair: one minus cosine becomes twice the square of the half-angle sine.",
    "Check radians. These special limits do not work the same way when angles are still in degrees.",
  ],
  recapTitle: "The big idea",
  recap: "Recognize a basic limit, transform the expression with a useful identity, then shift the approaching angle toward zero. Those three moves make trigonometric limits much friendlier.",
};

const msMY: T = {
  title: "Had Trigonometri",
  subtitle: "Buku Animasi Matematik · Sekolah Menengah · Had dan Keselanjaran",
  greeting: "Bersedia menakluki had? Jom mula! ✨",
  intro: "Had trigonometri membantu kita memahami nilai yang dihampiri fungsi sinus, kosinus dan tangen. Kuncinya bukan menghafal banyak rumus, tetapi mengenal pasti corak sudut kecil dan memilih identiti yang sesuai.",
  radiansTitle: "Nota penting: gunakan radian",
  radiansNote: "Rumus had istimewa di bawah digunakan apabila sudut diukur dalam radian. Sebelum mengira, pastikan kalkulator dan unit sudut ditetapkan dengan betul.",
  goalsTitle: "Selepas belajar, kamu boleh",
  goals: [
    "Mengenali tiga had trigonometri istimewa.",
    "Mengubah bentuk ungkapan menggunakan identiti trigonometri.",
    "Mengira had berhampiran sifar dan sudut tertentu.",
  ],
  sectionNav: "Pilih subbab",
  sections: [
    {
      title: "1. Had istimewa berhampiran sifar",
      summary: "Apabila sudut menghampiri sifar, nisbah sinus kepada sudut menghampiri satu. Dua corak berkaitan membantu kita menyelesaikan banyak soalan dengan cepat.",
      body: "Bayangkan sudut semakin kecil dan menghampiri sifar. Nilai sinus turut mengecil, tetapi nisbah sinus kepada sudut semakin dekat kepada satu. Daripada corak ini, kita memperoleh tiga had asas.",
      examples: [
        {
          prompt: "Mudah — gunakan corak sinus bahagi sudut.",
          explanation: "Sudut di dalam sinus sama dengan penyebut. Selepas menamakan sudut itu dengan pemboleh ubah baharu, bentuknya menjadi had sinus asas.",
        },
        {
          prompt: "Sederhana — perhatikan pengganda sudut.",
          explanation: "Pisahkan faktor supaya sinus dan sudutnya mempunyai bentuk yang sama. Pengganda yang tertinggal menjadi nilai had.",
        },
        {
          prompt: "Sukar — gunakan had kosinus istimewa.",
          explanation: "Sudut di dalam kosinus mempunyai pengganda lima. Kuasa dua pengganda itu muncul apabila penyebut ditulis semula menggunakan sudut baharu.",
        },
      ],
    },
    {
      title: "2. Ubah bentuk dengan identiti",
      summary: "Soalan tidak semestinya menunjukkan bentuk had asas secara terus. Identiti sinus, tangen dan kosinus boleh mendedahkan coraknya.",
      body: "Apabila sudut mempunyai pengganda berbeza, jadikan setiap bahagian sebagai nisbah terhadap sudutnya sendiri. Untuk satu tolak kosinus, identiti sudut separuh sering menjadi jalan pintas.",
      examples: [
        {
          prompt: "Mudah — bandingkan dua sebutan sinus.",
          explanation: "Tulis semula pembilang dan penyebut sebagai had asas. Nisbah pengganda sudut memberikan jawapannya.",
        },
        {
          prompt: "Sederhana — tulis tangen menggunakan sinus dan kosinus.",
          explanation: "Asingkan tangen bahagi sudutnya, kemudian sinus bahagi sudutnya. Kedua-dua had istimewa bernilai satu.",
        },
        {
          prompt: "Sukar — gunakan identiti satu tolak kosinus.",
          explanation: "Tulis pembilang sebagai dua kali kuasa dua sinus sudut separuh. Soalan itu kemudian menjadi kuasa dua nisbah dua had sinus.",
        },
      ],
    },
    {
      title: "3. Had berhampiran sudut tertentu",
      summary: "Had istimewa juga boleh digunakan apabila nilai penghampiran bukan sifar. Anjak sudut supaya bentuk baharu menghampiri sifar.",
      body: "Jika sudut menghampiri suatu nilai tetap, tolak nilai itu untuk membentuk sudut kecil baharu. Untuk beza sinus atau satu tolak sinus, identiti jumlah kepada hasil darab dan rasionalisasi membantu memudahkan ungkapan.",
      examples: [
        {
          prompt: "Mudah — bina sudut baharu yang menghampiri sifar.",
          explanation: "Sudut sinus dan penyebut kedua-duanya menjadi sifar pada nilai penghampiran. Gantikan bahagian itu dengan pemboleh ubah baharu, kemudian gunakan had asas.",
        },
        {
          prompt: "Sederhana — ubah beza sinus menggunakan identiti.",
          explanation: "Identiti jumlah kepada hasil darab memisahkan faktor yang menghampiri kosinus sudut tetap daripada nisbah sinus sudut kecil.",
        },
        {
          prompt: "Sukar — ringkaskan satu tolak sinus.",
          explanation: "Darab dengan bentuk sekawan supaya pembilang menjadi kosinus kuasa dua. Selepas menganjakkan sudut, kosinus itu menjadi sinus sudut kecil.",
        },
      ],
    },
  ],
  formulaTitle: "Bekalan rumus",
  examplesTitle: "Jom selesaikan contoh",
  questionLabel: "Soalan",
  solutionLabel: "Lihat penyelesaian",
  hideSolutionLabel: "Tutup penyelesaian",
  stepsLabel: "Langkah penyelesaian",
  conclusionLabel: "Kesimpulan",
  easy: "Mudah",
  medium: "Sederhana",
  hard: "Sukar",
  interactiveTitle: "Makmal sudut kecil",
  interactiveIntro: "Gerakkan peluncur sudut atau mainkan animasi. Perhatikan nisbah sinus kepada sudut semakin menghampiri satu.",
  angleLabel: "Sudut semasa",
  ratioLabel: "Nisbah sinus kepada sudut",
  sliderLabel: "Laraskan sudut dalam radian",
  playLabel: "Mainkan animasi",
  pauseLabel: "Jeda animasi",
  resetLabel: "Tetapkan semula sudut",
  reducedMotionNote: "Animasi automatik dimatikan mengikut pilihan gerakan peranti kamu. Kamu masih boleh melaraskan sudut secara manual.",
  diagramLabel: "Bulatan unit dengan sudut boleh laras, unjuran sinus dan penanda bergerak.",
  approachesOne: "menghampiri satu",
  tipsTitle: "Petua pantas",
  tips: [
    "Cuba gantian terus dahulu. Jika muncul bentuk tak tentu, ubah bentuknya sebelum membuat kesimpulan.",
    "Untuk corak sinus atau tangen, samakan sudut di pembilang dan penyebut; jangan hilangkan penggandanya.",
    "Ingat pasangan penting ini: satu tolak kosinus boleh ditulis sebagai dua kali kuasa dua sinus sudut separuh.",
    "Semak radian. Had istimewa ini tidak berfungsi dengan cara yang sama jika sudut masih dalam darjah.",
  ],
  recapTitle: "Inti pembelajaran",
  recap: "Kenali had asas, ubah ungkapan dengan identiti yang sesuai, kemudian anjak sudut penghampiran ke sifar. Tiga langkah ini menjadikan had trigonometri lebih mudah difahami.",
};

const ja: T = {
  title: "三角関数の極限",
  subtitle: "アニメーション数学 · 高校 · 極限と連続性",
  greeting: "極限を楽しく攻略しよう！ ✨",
  intro: "三角関数の極限を使うと、正弦・余弦・正接が近づく値を調べられます。公式をたくさん暗記するより、小さい角の形を見つけて適切な恒等式を選ぶことがポイントです。",
  radiansTitle: "大切な注意：ラジアンを使う",
  radiansNote: "以下の特別な極限公式は、角度をラジアンで表したときに成り立ちます。計算する前に、電卓の角度単位を確認しましょう。",
  goalsTitle: "学習後にできること",
  goals: [
    "三つの特別な三角関数の極限を見分ける。",
    "三角関数の恒等式で式を変形する。",
    "ゼロ付近や特定の角度付近の極限を求める。",
  ],
  sectionNav: "小単元を選ぶ",
  sections: [
    {
      title: "1. ゼロ付近の特別な極限",
      summary: "角度がゼロに近づくと、正弦と角度の比は一に近づきます。この性質から、多くの極限をすばやく計算できます。",
      body: "角度が少しずつゼロに近づく様子を考えましょう。正弦の値も小さくなりますが、正弦を角度で割った比は一に近づきます。ここから三つの基本公式が得られます。",
      examples: [
        {
          prompt: "基本 — 正弦を角度で割る形を使う。",
          explanation: "正弦の中の角度と分母が一致しています。その角度を新しい変数で置き換えると、基本の正弦極限になります。",
        },
        {
          prompt: "標準 — 角度の係数に注目する。",
          explanation: "正弦とその角度が同じ形になるように因数を分けます。残った係数が極限の値になります。",
        },
        {
          prompt: "発展 — 余弦の特別な極限を使う。",
          explanation: "余弦の角度には五倍の係数があります。新しい角度で分母を書き換えると、その係数の二乗が現れます。",
        },
      ],
    },
    {
      title: "2. 恒等式で式を変形する",
      summary: "問題に基本公式がそのまま現れるとは限りません。正弦・正接・余弦の恒等式で形を整えましょう。",
      body: "角度の係数が異なるときは、それぞれを自分の角度で割った形にします。一引く余弦の形では、半角の恒等式が便利です。",
      examples: [
        {
          prompt: "基本 — 二つの正弦の比を比べる。",
          explanation: "分子と分母をそれぞれ基本極限の形にします。角度の係数の比が答えになります。",
        },
        {
          prompt: "標準 — 正接を正弦と余弦で表す。",
          explanation: "正接を角度で割った形と、正弦を角度で割った形に分けます。どちらの極限も一です。",
        },
        {
          prompt: "発展 — 一引く余弦の恒等式を使う。",
          explanation: "分子を半角の正弦の二乗の二倍に変形します。すると二つの正弦極限の比の二乗になります。",
        },
      ],
    },
    {
      title: "3. 特定の角度付近の極限",
      summary: "近づく値がゼロでなくても、特別な極限を使えます。角度をずらして、ゼロに近づく新しい形を作ります。",
      body: "角度が一定の値に近づくとき、その値を引いて新しい小さな角度を作ります。正弦の差や一引く正弦には、和積公式や有理化が役立ちます。",
      examples: [
        {
          prompt: "基本 — ゼロに近づく角度を作る。",
          explanation: "近づく値を代入すると、正弦の角度も分母もゼロになります。新しい変数で置き換え、基本極限を使います。",
        },
        {
          prompt: "標準 — 恒等式で正弦の差を変形する。",
          explanation: "和積公式を使うと、一方は一定角の余弦に近づき、もう一方は小角の正弦比になります。",
        },
        {
          prompt: "発展 — 一引く正弦を整理する。",
          explanation: "共役な式を掛け、分子を余弦の二乗にします。角度をずらすと、その余弦は小角の正弦に変わります。",
        },
      ],
    },
  ],
  formulaTitle: "公式の道具箱",
  examplesTitle: "例題を解いてみよう",
  questionLabel: "問題",
  solutionLabel: "解説を見る",
  hideSolutionLabel: "解説を閉じる",
  stepsLabel: "解き方",
  conclusionLabel: "結論",
  easy: "基本",
  medium: "標準",
  hard: "発展",
  interactiveTitle: "小角ラボ",
  interactiveIntro: "角度を動かすか、アニメーションを再生しましょう。正弦と角度の比が一に近づく様子を観察できます。",
  angleLabel: "現在の角度",
  ratioLabel: "正弦と角度の比",
  sliderLabel: "ラジアンで角度を調整",
  playLabel: "アニメーションを再生",
  pauseLabel: "アニメーションを一時停止",
  resetLabel: "角度をリセット",
  reducedMotionNote: "端末の動きに関する設定に合わせ、自動アニメーションを停止しています。角度は手動で調整できます。",
  diagramLabel: "角度を調整できる単位円、正弦の射影、動くマーカー。",
  approachesOne: "一に近づく",
  tipsTitle: "すばやく解くコツ",
  tips: [
    "まず直接代入を試します。不定形になったら、結論を出す前に式を変形しましょう。",
    "正弦や正接では、分子と分母の角度をそろえます。係数を忘れないようにしましょう。",
    "一引く余弦は、半角の正弦の二乗の二倍に変形できます。",
    "角度の単位を確認しましょう。度のままでは特別な極限公式は同じように使えません。",
  ],
  recapTitle: "学習のまとめ",
  recap: "基本極限を見つけ、恒等式で式を整え、近づく角度をゼロへずらします。この三つの手順で三角関数の極限がぐっと分かりやすくなります。",
};

const zhCN: T = {
  title: "三角函数极限",
  subtitle: "动画数学书 · 高中 · 极限与连续性",
  greeting: "一起轻松拿下极限吧！ ✨",
  intro: "三角函数极限帮助我们判断正弦、余弦和正切函数所趋近的值。关键不是死记许多公式，而是识别小角度形式并选用合适的恒等式。",
  radiansTitle: "重要提示：使用弧度",
  radiansNote: "下面的特殊极限公式适用于弧度制。计算前，请确认计算器的角度单位设置正确。",
  goalsTitle: "学完后，你可以",
  goals: [
    "识别三个特殊三角函数极限。",
    "利用三角恒等式变形表达式。",
    "求零点附近以及指定角度附近的极限。",
  ],
  sectionNav: "选择小节",
  sections: [
    {
      title: "1. 零点附近的特殊极限",
      summary: "当角度趋近于零时，正弦与角度的比值趋近于一。由此得到的相关形式能帮助我们快速计算许多极限。",
      body: "想象角度逐渐缩小并趋近于零。正弦值也会变小，但正弦与角度的比值会越来越接近一。由此可以得到三个重要的基本极限。",
      examples: [
        {
          prompt: "简单 — 使用正弦除以角度的形式。",
          explanation: "正弦里面的角度与分母相同。把这个角度换成新变量后，就得到基本正弦极限。",
        },
        {
          prompt: "中等 — 留意角度前的系数。",
          explanation: "拆分因子，让正弦与它的角度具有相同形式。剩下的系数就是极限值。",
        },
        {
          prompt: "困难 — 使用余弦特殊极限。",
          explanation: "余弦里面的角度带有五倍系数。用新角度改写分母后，这个系数会以平方的形式出现。",
        },
      ],
    },
    {
      title: "2. 利用恒等式变形",
      summary: "题目不一定直接呈现基本极限。正弦、正切和余弦恒等式可以帮助我们看清结构。",
      body: "如果角度系数不同，就把每一部分改写成相对于自身角度的比值。遇到一减余弦时，半角恒等式常常是简洁的捷径。",
      examples: [
        {
          prompt: "简单 — 比较两个正弦项。",
          explanation: "将分子和分母分别改写成基本极限。角度系数之比就是结果。",
        },
        {
          prompt: "中等 — 把正切写成正弦和余弦。",
          explanation: "先拆出正切与角度的比，再拆出正弦与角度的比。两个特殊极限都等于一。",
        },
        {
          prompt: "困难 — 使用一减余弦恒等式。",
          explanation: "把分子改写成半角正弦平方的两倍，问题就变成两个正弦极限之比的平方。",
        },
      ],
    },
    {
      title: "3. 指定角度附近的极限",
      summary: "趋近值不是零时，也能使用特殊极限。只要平移角度，构造一个趋近于零的新角度。",
      body: "当角度趋近某个固定值时，减去这个值就能得到新的小角度。对于正弦差或一减正弦，可以使用和差化积恒等式或有理化。",
      examples: [
        {
          prompt: "简单 — 构造趋近于零的新角度。",
          explanation: "代入趋近值后，正弦角度和分母都会变成零。用新变量替换后，再使用基本极限。",
        },
        {
          prompt: "中等 — 用恒等式变形正弦差。",
          explanation: "和差化积恒等式把表达式拆成两部分：一部分趋近固定角的余弦，另一部分是小角度正弦比。",
        },
        {
          prompt: "困难 — 化简一减正弦。",
          explanation: "乘以共轭式，使分子变成余弦平方。平移角度后，这个余弦就变成小角度正弦。",
        },
      ],
    },
  ],
  formulaTitle: "公式工具箱",
  examplesTitle: "一起解例题",
  questionLabel: "题目",
  solutionLabel: "查看解答",
  hideSolutionLabel: "收起解答",
  stepsLabel: "解题步骤",
  conclusionLabel: "结论",
  easy: "简单",
  medium: "中等",
  hard: "困难",
  interactiveTitle: "小角度实验室",
  interactiveIntro: "拖动角度滑块或播放动画，观察正弦与角度的比值逐渐趋近于一。",
  angleLabel: "当前角度",
  ratioLabel: "正弦与角度之比",
  sliderLabel: "调整弧度制角度",
  playLabel: "播放动画",
  pauseLabel: "暂停动画",
  resetLabel: "重置角度",
  reducedMotionNote: "已根据设备的动态效果偏好关闭自动动画。你仍然可以手动调整角度。",
  diagramLabel: "可调角度的单位圆、正弦投影和移动标记。",
  approachesOne: "趋近于一",
  tipsTitle: "快速技巧",
  tips: [
    "先尝试直接代入。如果出现未定式，先变形再下结论。",
    "处理正弦或正切时，让分子和分母的角度形式一致，并保留系数。",
    "记住：一减余弦可以变成半角正弦平方的两倍。",
    "确认角度使用弧度。角度仍以度数表示时，特殊极限公式不能直接照用。",
  ],
  recapTitle: "学习要点",
  recap: "先识别基本极限，再用恒等式整理表达式，最后把趋近角度平移到零。掌握这三步，三角函数极限就容易多了。",
};

const ru: T = {
  title: "Тригонометрические пределы",
  subtitle: "Анимированный учебник математики · Старшая школа · Пределы и непрерывность",
  greeting: "Давайте дружно покорим пределы! ✨",
  intro: "Тригонометрические пределы помогают определить значения, к которым стремятся синус, косинус и тангенс. Главное — не заучивать множество формул, а распознавать малый угол и выбирать подходящее тождество.",
  radiansTitle: "Важно: используйте радианы",
  radiansNote: "Приведённые особые пределы верны, когда углы измеряются в радианах. Перед вычислениями проверьте единицы угла в калькуляторе.",
  goalsTitle: "После изучения вы сможете",
  goals: [
    "Распознавать три особых тригонометрических предела.",
    "Преобразовывать выражения с помощью тригонометрических тождеств.",
    "Находить пределы около нуля и заданного угла.",
  ],
  sectionNav: "Выберите раздел",
  sections: [
    {
      title: "1. Особые пределы около нуля",
      summary: "Когда угол стремится к нулю, отношение его синуса к углу стремится к единице. Связанные с ним формы помогают быстро вычислять многие пределы.",
      body: "Представьте, что угол становится всё меньше и приближается к нулю. Значение синуса тоже уменьшается, но отношение синуса к углу всё ближе к единице. Так получаются три основных предела.",
      examples: [
        {
          prompt: "Лёгкий — используйте отношение синуса к углу.",
          explanation: "Угол в синусе совпадает со знаменателем. Если обозначить его новой переменной, получится основной предел синуса.",
        },
        {
          prompt: "Средний — следите за множителем угла.",
          explanation: "Разделите множители так, чтобы синус и его угол имели одинаковый вид. Оставшийся множитель станет значением предела.",
        },
        {
          prompt: "Сложный — используйте особый предел косинуса.",
          explanation: "Угол косинуса умножен на пять. После замены знаменателя квадратом нового угла появляется квадрат этого множителя.",
        },
      ],
    },
    {
      title: "2. Преобразование с помощью тождеств",
      summary: "В условии не всегда сразу виден основной предел. Тождества для синуса, тангенса и косинуса помогают раскрыть нужную форму.",
      body: "Если у углов разные множители, представьте каждую часть как отношение к собственному углу. Для выражения один минус косинус часто удобно тождество половинного угла.",
      examples: [
        {
          prompt: "Лёгкий — сравните два синуса.",
          explanation: "Преобразуйте числитель и знаменатель в основные пределы. Их отношение множителей угла даст ответ.",
        },
        {
          prompt: "Средний — выразите тангенс через синус и косинус.",
          explanation: "Выделите отношение тангенса к углу, а затем отношение синуса к углу. Оба особых предела равны единице.",
        },
        {
          prompt: "Сложный — используйте тождество для одного минус косинуса.",
          explanation: "Замените числитель удвоенным квадратом синуса половинного угла. Получится квадрат отношения двух пределов синуса.",
        },
      ],
    },
    {
      title: "3. Пределы около заданного угла",
      summary: "Особые пределы применимы и тогда, когда точка стремления не равна нулю. Сдвиньте угол, чтобы получить новую переменную, стремящуюся к нулю.",
      body: "Если угол стремится к фиксированному значению, вычтите его и получите новый малый угол. Для разности синусов и выражения один минус синус помогут формулы преобразования суммы в произведение и рационализация.",
      examples: [
        {
          prompt: "Лёгкий — создайте новый угол, стремящийся к нулю.",
          explanation: "При подстановке угла стремления и аргумент синуса, и знаменатель обращаются в ноль. Введите новую переменную и используйте основной предел.",
        },
        {
          prompt: "Средний — преобразуйте разность синусов.",
          explanation: "Формула суммы в произведение разделяет выражение на множитель, стремящийся к косинусу фиксированного угла, и отношение синуса малого угла.",
        },
        {
          prompt: "Сложный — упростите один минус синус.",
          explanation: "Умножьте на сопряжённое выражение, чтобы получить квадрат косинуса в числителе. После сдвига угла он превращается в синус малого угла.",
        },
      ],
    },
  ],
  formulaTitle: "Набор формул",
  examplesTitle: "Решим примеры",
  questionLabel: "Задача",
  solutionLabel: "Показать решение",
  hideSolutionLabel: "Скрыть решение",
  stepsLabel: "Ход решения",
  conclusionLabel: "Вывод",
  easy: "Лёгкий",
  medium: "Средний",
  hard: "Сложный",
  interactiveTitle: "Лаборатория малых углов",
  interactiveIntro: "Передвигайте ползунок или запустите анимацию. Наблюдайте, как отношение синуса к углу приближается к единице.",
  angleLabel: "Текущий угол",
  ratioLabel: "Отношение синуса к углу",
  sliderLabel: "Изменить угол в радианах",
  playLabel: "Запустить анимацию",
  pauseLabel: "Приостановить анимацию",
  resetLabel: "Сбросить угол",
  reducedMotionNote: "Автоматическая анимация отключена согласно настройкам движения устройства. Угол можно менять вручную.",
  diagramLabel: "Единичная окружность с изменяемым углом, проекцией синуса и движущейся отметкой.",
  approachesOne: "стремится к единице",
  tipsTitle: "Быстрые подсказки",
  tips: [
    "Сначала попробуйте прямую подстановку. Если получается неопределённость, преобразуйте выражение.",
    "В выражениях с синусом или тангенсом согласуйте углы в числителе и знаменателе и не теряйте множители.",
    "Запомните важное тождество: один минус косинус равен удвоенному квадрату синуса половинного угла.",
    "Проверьте, что углы заданы в радианах. В градусах особые пределы нельзя применять так же.",
  ],
  recapTitle: "Главное",
  recap: "Найдите основной предел, преобразуйте выражение подходящим тождеством, затем сдвиньте угол к нулю. Эти три шага делают тригонометрические пределы понятнее.",
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, T>;

const SECTION_FORMULAS: string[][] = [
  [
    String.raw`\lim_{u\to0}\frac{\sin u}{u}=1`,
    String.raw`\lim_{u\to0}\frac{\tan u}{u}=1`,
    String.raw`\lim_{u\to0}\frac{1-\cos u}{u^2}=\frac12`,
  ],
  [
    String.raw`\tan u=\frac{\sin u}{\cos u}`,
    String.raw`1-\cos u=2\sin^2\left(\frac{u}{2}\right)`,
    String.raw`\sin A-\sin B=2\cos\left(\frac{A+B}{2}\right)\sin\left(\frac{A-B}{2}\right)`,
  ],
  [
    String.raw`u=x-a\quad\Longrightarrow\quad u\to0\ (x\to a)`,
    String.raw`\lim_{u\to0}\frac{\sin u}{u}=1`,
    String.raw`1-\sin x=\frac{\cos^2x}{1+\sin x}`,
  ],
];

const EXAMPLE_MATH = [
  {
    question: String.raw`\lim_{x\to0}\frac{\sin(6x)}{6x}`,
    steps: [
      String.raw`u=6x\quad\Longrightarrow\quad x\to0,\ u\to0`,
      String.raw`\lim_{u\to0}\frac{\sin u}{u}=1`,
    ],
    answer: String.raw`1`,
  },
  {
    question: String.raw`\lim_{x\to0}\frac{\sin(4x)}{3x}`,
    steps: [
      String.raw`\frac{\sin(4x)}{3x}=\frac{4}{3}\cdot\frac{\sin(4x)}{4x}`,
      String.raw`\frac{4}{3}\cdot\lim_{x\to0}\frac{\sin(4x)}{4x}=\frac{4}{3}`,
    ],
    answer: String.raw`\frac{4}{3}`,
  },
  {
    question: String.raw`\lim_{x\to0}\frac{1-\cos(5x)}{x^2}`,
    steps: [
      String.raw`u=5x,\quad x^2=\frac{u^2}{25}`,
      String.raw`25\cdot\lim_{u\to0}\frac{1-\cos u}{u^2}=25\cdot\frac12`,
    ],
    answer: String.raw`\frac{25}{2}`,
  },
  {
    question: String.raw`\lim_{x\to0}\frac{\sin(3x)}{\sin(8x)}`,
    steps: [
      String.raw`\frac{\sin(3x)}{\sin(8x)}=\frac{3}{8}\cdot\frac{\sin(3x)}{3x}\cdot\frac{8x}{\sin(8x)}`,
      String.raw`\frac{3}{8}\cdot1\cdot1=\frac{3}{8}`,
    ],
    answer: String.raw`\frac{3}{8}`,
  },
  {
    question: String.raw`\lim_{x\to0}\frac{\tan(2x)}{\sin(5x)}`,
    steps: [
      String.raw`\frac{\tan(2x)}{\sin(5x)}=\frac{2}{5}\cdot\frac{\tan(2x)}{2x}\cdot\frac{5x}{\sin(5x)}`,
      String.raw`\frac{2}{5}\cdot1\cdot1=\frac{2}{5}`,
    ],
    answer: String.raw`\frac{2}{5}`,
  },
  {
    question: String.raw`\lim_{x\to0}\frac{1-\cos(4x)}{\sin^2(3x)}`,
    steps: [
      String.raw`1-\cos(4x)=2\sin^2(2x)`,
      String.raw`2\left(\lim_{x\to0}\frac{\sin(2x)}{\sin(3x)}\right)^2
        =2\left(\frac{2}{3}\right)^2`,
    ],
    answer: String.raw`\frac{8}{9}`,
  },
  {
    question: String.raw`\lim_{x\to\frac{\pi}{3}}\frac{\sin\left(2x-\frac{2\pi}{3}\right)}{2x-\frac{2\pi}{3}}`,
    steps: [
      String.raw`u=2x-\frac{2\pi}{3}\quad\Longrightarrow\quad u\to0`,
      String.raw`\lim_{u\to0}\frac{\sin u}{u}=1`,
    ],
    answer: String.raw`1`,
  },
  {
    question: String.raw`\lim_{x\to\frac{\pi}{4}}\frac{\sin x-\sin\frac{\pi}{4}}{x-\frac{\pi}{4}}`,
    steps: [
      String.raw`\sin x-\sin\frac{\pi}{4}
        =2\cos\left(\frac{x+\frac{\pi}{4}}{2}\right)
          \sin\left(\frac{x-\frac{\pi}{4}}{2}\right)`,
      String.raw`2\cos\frac{\pi}{4}\cdot\frac12
        =\cos\frac{\pi}{4}=\frac{\sqrt2}{2}`,
    ],
    answer: String.raw`\frac{\sqrt2}{2}`,
  },
  {
    question: String.raw`\lim_{x\to\frac{\pi}{2}}\frac{1-\sin x}{\left(x-\frac{\pi}{2}\right)^2}`,
    steps: [
      String.raw`1-\sin x=\frac{\cos^2x}{1+\sin x}`,
      String.raw`u=x-\frac{\pi}{2}:\quad
        \frac{\cos^2x}{u^2(1+\sin x)}
        =\frac{\sin^2u}{u^2(1+\sin x)}`,
      String.raw`\frac{1}{1+1}=\frac12`,
    ],
    answer: String.raw`\frac12`,
  },
];

const DIFFICULTIES = ["easy", "medium", "hard"] as const;

const SmaLimitTrigonometriPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const prefersReducedMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState(0);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [angle, setAngle] = useState(1.2);
  const [playing, setPlaying] = useState(false);
  const section = t.sections[activeSection];
  const ratio = Math.sin(angle) / angle;
  const numberFormat = new Intl.NumberFormat(language, { maximumFractionDigits: 4 });
  const centerX = 174;
  const centerY = 138;
  const radius = 86;
  const pointX = centerX + radius * Math.cos(angle);
  const pointY = centerY - radius * Math.sin(angle);
  const angleLabel = numberFormat.format(angle);
  const ratioLabel = numberFormat.format(ratio);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setAngle((current) => Math.max(0.03, current * 0.84));
    }, 360);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (playing && angle <= 0.031) setPlaying(false);
  }, [angle, playing]);

  const toggleSolution = (exampleIndex: number) => {
    playPopSound();
    setRevealed((current) =>
      current.includes(exampleIndex)
        ? current.filter((index) => index !== exampleIndex)
        : [...current, exampleIndex],
    );
  };

  const toggleAnimation = () => {
    playPopSound();
    if (!playing && angle <= 0.031) setAngle(1.2);
    setPlaying((current) => !current);
  };

  const resetAngle = () => {
    setPlaying(false);
    setAngle(1.2);
  };

  return (
    <div className="animation-submaterial-route sma-trigonometry-route relative min-h-[100dvh] overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/limit-dan-kontinuitas" />

      <main className="relative z-10 mx-auto w-full max-w-5xl space-y-6 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
        <header className="rounded-[2rem] border border-cyan-300/30 bg-card/85 p-5 shadow-xl shadow-cyan-950/20 sm:p-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-400/10 px-3 py-1.5 text-xs font-bold text-cyan-200">
            <BookOpen aria-hidden="true" className="h-4 w-4" />
            {t.subtitle}
          </div>
          <h1 className="font-display text-3xl font-black leading-tight text-primary sm:text-5xl">{t.title}</h1>
          <p className="mt-4 text-lg font-bold text-amber-300">{t.greeting}</p>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-200 sm:text-base">{t.intro}</p>

          <aside className="mt-5 rounded-2xl border border-amber-300/40 bg-amber-300/10 p-4">
            <h2 className="font-bold text-amber-200">{t.radiansTitle}</h2>
            <p className="mt-1 text-sm leading-6 text-slate-100">{t.radiansNote}</p>
          </aside>

          <div className="mt-5 flex items-center gap-2 text-sm font-bold text-cyan-200">
            <Sparkles aria-hidden="true" className="h-4 w-4 text-amber-300" />
            {t.goalsTitle}
          </div>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
            {t.goals.map((goal) => (
              <li key={goal} className="rounded-xl border border-border bg-card/70 p-3 text-slate-100">
                {goal}
              </li>
            ))}
          </ul>
        </header>

        <nav aria-label={t.sectionNav} className="grid gap-2 sm:grid-cols-3">
          {t.sections.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-pressed={activeSection === index}
              onClick={() => {
                playPopSound();
                setActiveSection(index);
              }}
              className={`min-h-12 rounded-xl border px-3 py-2 text-left text-sm font-bold transition-colors ${
                activeSection === index
                  ? "border-cyan-300 bg-cyan-400/20 text-cyan-100"
                  : "border-border bg-card/75 text-slate-200 hover:border-primary/60"
              }`}
            >
              {item.title}
            </button>
          ))}
        </nav>

        <section aria-labelledby={`limit-section-${activeSection}`} className="space-y-5">
          <article className="rounded-3xl border border-cyan-300/30 bg-card/85 p-5 sm:p-7">
            <h2 id={`limit-section-${activeSection}`} className="font-display text-2xl font-black text-cyan-200 sm:text-3xl">
              {section.title}
            </h2>
            <div className="mt-4 rounded-2xl border border-amber-300/30 bg-amber-300/10 p-4">
              <h3 className="font-bold text-amber-200">{t.recapTitle}</h3>
              <p className="mt-1 text-sm leading-7 text-slate-100">{section.summary}</p>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-200 sm:text-base">{section.body}</p>

            <h3 className="mt-6 font-bold text-violet-200">{t.formulaTitle}</h3>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {SECTION_FORMULAS[activeSection].map((formula) => (
                <div key={formula} className="overflow-x-auto rounded-xl border border-violet-300/25 bg-slate-950/45 p-3 text-slate-50">
                  <BlockMath math={formula} />
                </div>
              ))}
            </div>
          </article>

          <div className="space-y-4">
            <h2 className="px-1 font-display text-2xl font-black text-primary">{t.examplesTitle}</h2>
            {section.examples.map((example, exampleIndex) => {
              const globalIndex = activeSection * 3 + exampleIndex;
              const math = EXAMPLE_MATH[globalIndex];
              const isRevealed = revealed.includes(globalIndex);
              const difficulty = t[DIFFICULTIES[exampleIndex]];

              return (
                <article key={math.question} className="rounded-3xl border border-border bg-card/85 p-5 shadow-lg sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full border border-cyan-300/35 bg-cyan-300/10 px-3 py-1 text-xs font-black text-cyan-200">
                      {difficulty}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{t.questionLabel}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-100">{example.prompt}</p>
                  <div className="mt-3 overflow-x-auto rounded-xl border border-border bg-slate-950/55 p-3 text-slate-50">
                    <BlockMath math={math.question} />
                  </div>

                  <button
                    type="button"
                    aria-expanded={isRevealed}
                    onClick={() => toggleSolution(globalIndex)}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-emerald-300/40 bg-emerald-400/10 px-4 text-sm font-bold text-emerald-200 hover:bg-emerald-400/20"
                  >
                    <Lightbulb aria-hidden="true" className="h-4 w-4" />
                    {isRevealed ? t.hideSolutionLabel : t.solutionLabel}
                  </button>

                  {isRevealed && (
                    <div className="mt-4 rounded-2xl border border-emerald-300/25 bg-emerald-300/[.07] p-4">
                      <h3 className="font-bold text-emerald-200">{t.stepsLabel}</h3>
                      <ol className="mt-3 space-y-2">
                        {math.steps.map((step, stepIndex) => (
                          <li key={`${stepIndex}-${step}`} className="rounded-xl border border-white/10 bg-slate-950/50 p-3">
                            <span className="mb-1 block text-xs font-bold text-slate-300">{stepIndex + 1}</span>
                            <div className="overflow-x-auto text-slate-50"><BlockMath math={step} /></div>
                          </li>
                        ))}
                      </ol>
                      <p className="mt-3 text-sm leading-7 text-emerald-50">{example.explanation}</p>
                      <div className="mt-3 rounded-xl border border-emerald-200/30 bg-emerald-400/10 p-3">
                        <p className="text-xs font-black uppercase tracking-wider text-emerald-200">{t.conclusionLabel}</p>
                        <div className="mt-1 overflow-x-auto text-emerald-50"><BlockMath math={math.answer} /></div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {activeSection === 0 && (
            <section aria-labelledby="small-angle-lab-title" className="rounded-3xl border border-fuchsia-300/30 bg-card/85 p-5 shadow-lg sm:p-7">
              <h2 id="small-angle-lab-title" className="font-display text-2xl font-black text-fuchsia-200">{t.interactiveTitle}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-200">{t.interactiveIntro}</p>

              <div className="mt-5 grid items-center gap-5 lg:grid-cols-[1.1fr_0.9fr]">
                <svg
                  viewBox="0 0 360 270"
                  role="img"
                  aria-label={t.diagramLabel}
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 shadow-inner"
                >
                  <rect x="1" y="1" width="358" height="268" rx="18" fill="#f8fafc" />
                  <circle cx={centerX} cy={centerY} r={radius} fill="#ede9fe" stroke="#7c3aed" strokeWidth="4" />
                  <line x1="52" y1={centerY} x2="300" y2={centerY} stroke="#64748b" strokeWidth="2" />
                  <line x1={centerX} y1="35" x2={centerX} y2="236" stroke="#94a3b8" strokeWidth="2" />
                  <line x1={centerX} y1={centerY} x2={pointX} y2={pointY} stroke="#0891b2" strokeWidth="4" />
                  <line x1={pointX} y1={pointY} x2={pointX} y2={centerY} stroke="#16a34a" strokeWidth="3" strokeDasharray="7 5" />
                  <path
                    d={`M ${centerX + 34} ${centerY} A 34 34 0 0 0 ${centerX + 34 * Math.cos(angle)} ${centerY - 34 * Math.sin(angle)}`}
                    fill="none"
                    stroke="#f97316"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <circle cx={centerX} cy={centerY} r="5" fill="#334155" />
                  <circle cx={pointX} cy={pointY} r="14" fill="#fb923c" stroke="#c2410c" strokeWidth="3" style={{ transition: "all 300ms ease" }} />
                  <circle cx={pointX - 4} cy={pointY - 2} r="1.7" fill="#431407" />
                  <circle cx={pointX + 4} cy={pointY - 2} r="1.7" fill="#431407" />
                  <path d={`M ${pointX - 4} ${pointY + 3} Q ${pointX} ${pointY + 7} ${pointX + 4} ${pointY + 3}`} fill="none" stroke="#431407" strokeWidth="1.5" strokeLinecap="round" />
                </svg>

                <div className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-orange-300/35 bg-orange-300/10 p-4">
                      <p className="text-xs font-bold text-orange-200">{t.angleLabel}</p>
                      <p className="mt-1 text-2xl font-black text-orange-100">
                        {angleLabel}<InlineMath math={String.raw`\,\mathrm{rad}`} />
                      </p>
                    </div>
                    <div className="rounded-2xl border border-cyan-300/35 bg-cyan-300/10 p-4">
                      <p className="text-xs font-bold text-cyan-200">{t.ratioLabel}</p>
                      <p className="mt-1 text-2xl font-black text-cyan-100">{ratioLabel}</p>
                    </div>
                  </div>

                  <label htmlFor="limit-angle-slider" className="block text-sm font-bold text-slate-100">
                    {t.sliderLabel}
                  </label>
                  <input
                    id="limit-angle-slider"
                    type="range"
                    min="0.03"
                    max="1.2"
                    step="0.01"
                    value={angle}
                    aria-label={t.sliderLabel}
                    onChange={(event) => {
                      setPlaying(false);
                      setAngle(Number(event.target.value));
                    }}
                    className="w-full accent-fuchsia-400"
                  />
                  <p className="rounded-xl border border-border bg-card/70 p-3 text-sm text-slate-100">
                    <InlineMath math={String.raw`\frac{\sin u}{u}`} /> {t.approachesOne} · <InlineMath math={String.raw`1`} />
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {prefersReducedMotion ? (
                      <p className="max-w-md text-xs leading-5 text-slate-300">{t.reducedMotionNote}</p>
                    ) : (
                      <button
                        type="button"
                        onClick={toggleAnimation}
                        aria-label={playing ? t.pauseLabel : t.playLabel}
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground hover:brightness-110"
                      >
                        {playing ? <Pause aria-hidden="true" className="h-4 w-4" /> : <Play aria-hidden="true" className="h-4 w-4" />}
                        {playing ? t.pauseLabel : t.playLabel}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        playPopSound();
                        resetAngle();
                      }}
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card/75 px-4 text-sm font-bold text-slate-100 hover:border-primary/60"
                    >
                      <RotateCcw aria-hidden="true" className="h-4 w-4" />
                      {t.resetLabel}
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}

          <aside className="rounded-3xl border border-amber-300/30 bg-card/85 p-5 sm:p-7">
            <h2 className="flex items-center gap-2 font-display text-xl font-black text-amber-200">
              <Lightbulb aria-hidden="true" className="h-5 w-5" />
              {t.tipsTitle}
            </h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {t.tips.map((tip, index) => (
                <li key={tip} className="rounded-xl border border-amber-200/20 bg-amber-300/[.07] p-3 text-sm leading-6 text-slate-100">
                  <span className="mr-2 font-black text-amber-300">{index + 1}.</span>
                  {tip}
                </li>
              ))}
            </ul>
          </aside>

          <aside className="rounded-3xl border border-emerald-300/30 bg-emerald-400/10 p-5">
            <h2 className="font-bold text-emerald-200">{t.recapTitle}</h2>
            <p className="mt-2 text-sm leading-7 text-slate-100">{t.recap}</p>
          </aside>
        </section>
      </main>
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .sma-trigonometry-route svg circle,
          .sma-trigonometry-route button,
          .sma-trigonometry-route input {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default SmaLimitTrigonometriPage;
