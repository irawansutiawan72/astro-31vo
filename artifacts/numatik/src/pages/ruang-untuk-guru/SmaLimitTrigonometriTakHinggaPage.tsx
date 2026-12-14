import { useEffect, useMemo, useState } from "react";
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
  title: "Limit Trigonometri Tak Hingga",
  subtitle: "Buku Animasi Matematika · SMA · Limit Fungsi Trigonometri (Peminatan MIPA)",
  greeting: "Mari ikuti gelombang limit sampai jauh! 🌊",
  intro: "Apa yang terjadi pada fungsi trigonometri saat variabel terus membesar? Sinus dan cosinus tetap berayun, tetapi beberapa bentuknya justru mendekati nilai pasti. Kita akan memakai keterbatasan nilai trigonometri, limit istimewa, dan barisan untuk membedakannya.",
  radiansTitle: "Bekal sebelum mulai",
  radiansNote: "Semua sudut pada materi ini menggunakan radian. Ingat juga bahwa nilai sinus dan cosinus selalu berada di antara −1 dan 1.",
  goalsTitle: "Setelah menjelajah, kamu bisa",
  goals: [
    "Menggunakan teorema apit untuk limit fungsi trigonometri.",
    "Mengubah argumen yang mengecil saat variabel membesar.",
    "Membedakan fungsi yang punya limit dari fungsi yang terus berayun.",
  ],
  sectionNav: "Pilih subbab",
  sections: [
    {
      title: "1. Fungsi berayun yang terjepit",
      summary: "Sinus dan cosinus terus berayun, tetapi nilainya tidak pernah keluar dari interval −1 sampai 1. Jika dibagi besaran yang makin besar, ayunannya menyusut menuju nol.",
      body: "Kita tahu bahwa −1 ≤ sin x ≤ 1 dan −1 ≤ cos x ≤ 1. Membagi pertidaksamaan dengan x yang menuju tak hingga membuat batas atas dan bawah menuju nol. Menurut teorema apit, bentuk sinus atau cosinus yang dibagi x juga menuju nol. Prinsip serupa membantu membandingkan suku berayun dengan suku utama yang membesar.",
      examples: [
        {
          prompt: "Mudah — ayunan sinus dibagi variabel yang membesar.",
          explanation: "Nilai sinus selalu diapit oleh −1 dan 1. Setelah dibagi x positif yang menuju tak hingga, kedua batas menuju nol.",
        },
        {
          prompt: "Sedang — konstanta ditambah cosinus lalu dibagi x.",
          explanation: "Karena cosinus berada di antara −1 dan 1, pembilang berada di antara 1 dan 3. Kedua batas setelah dibagi x menuju nol.",
        },
        {
          prompt: "Sulit — suku berayun dibandingkan suku linear.",
          explanation: "Bagi pembilang dan penyebut dengan x. Suku sinus per x dan cosinus per x menuju nol, sehingga yang tersisa adalah perbandingan koefisien x.",
        },
      ],
    },
    {
      title: "2. Argumen trigonometri mengecil",
      summary: "Saat x membesar, bentuk 1/x mendekati nol. Limit istimewa di sekitar nol kemudian mengubah ekspresi yang tampak rumit menjadi hitungan sederhana.",
      body: "Gunakan variabel baru u = 1/x. Ketika x menuju tak hingga, u menuju nol. Setelah itu, susun ekspresi agar muncul sin u/u atau (1 − cos u)/u². Perhatikan faktor pengali dan pangkatnya agar hasil akhirnya tepat.",
      examples: [
        {
          prompt: "Mudah — gunakan limit sinus per sudut kecil.",
          explanation: "Ambil u = 2/x. Saat x menuju tak hingga, u menuju nol dan ekspresi menjadi sin u/u.",
        },
        {
          prompt: "Sedang — cocokkan faktor x dengan sudut sinus.",
          explanation: "Kalikan dan bagi dengan 5/x. Bentuk sin(5/x)/(5/x) menuju satu, sementara faktor yang tersisa menuju lima.",
        },
        {
          prompt: "Sulit — gunakan limit satu dikurangi cosinus.",
          explanation: "Tuliskan x² sebagai 9/(3/x)². Bentuk (1 − cos u)/u² menuju 1/2, sehingga hasilnya 9/2.",
        },
      ],
    },
    {
      title: "3. Kapan limit tidak ada?",
      summary: "Fungsi sin x sendiri terus berayun dan tidak mendekati satu nilai. Namun, jika ayunan dibagi x, pengaruhnya dapat lenyap. Uji beberapa barisan untuk membedakan keduanya.",
      body: "Untuk menunjukkan bahwa limit tidak ada, kita bisa mencari dua barisan x yang sama-sama menuju tak hingga tetapi menghasilkan nilai fungsi yang berbeda. Sebaliknya, fungsi berayun yang dikalikan faktor menuju nol mungkin tetap memiliki limit; gunakan teorema apit untuk memastikannya.",
      examples: [
        {
          prompt: "Mudah — periksa apakah sin x punya limit.",
          explanation: "Pilih dua barisan yang menuju tak hingga. Pada barisan pertama sinus selalu satu, sedangkan pada barisan kedua selalu negatif satu. Karena hasilnya berbeda, limit tidak ada.",
        },
        {
          prompt: "Sedang — jumlah sinus dan cosinus dibagi x.",
          explanation: "Jumlah sinus dan cosinus berada di antara −2 dan 2. Setelah dibagi x positif, kedua batas menuju nol sehingga teorema apit berlaku.",
        },
        {
          prompt: "Sulit — faktor yang mendekati satu dikali sinus.",
          explanation: "Gunakan barisan x = π/2 + 2πn dan x = 3π/2 + 2πn. Faktor x/(x+1) menuju satu, tetapi sinus berturut-turut bernilai satu dan negatif satu. Dua hasil berbeda membuktikan limit tidak ada.",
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
  interactiveTitle: "Laboratorium gelombang yang mereda",
  interactiveIntro: "Geser x atau mainkan animasi. Kurva sin x/x makin dekat ke nol, sedangkan garis putus-putus 1/x dan −1/x menjadi pagar yang semakin rapat.",
  xLabel: "Nilai x",
  functionLabel: "Nilai sin x/x",
  sliderLabel: "Atur nilai x dari satu sampai delapan belas",
  playLabel: "Mainkan animasi",
  pauseLabel: "Jeda animasi",
  resetLabel: "Atur ulang",
  reducedMotionNote: "Animasi otomatis dinonaktifkan sesuai preferensi gerakan perangkat. Kamu tetap bisa menggeser x secara manual.",
  chartLabel: "Grafik fungsi sinus x dibagi x yang berayun dengan amplitudo mengecil, diapit kurva satu per x dan negatif satu per x.",
  curveLegend: "sin x/x",
  upperBoundLegend: "batas 1/x",
  lowerBoundLegend: "batas −1/x",
  tipsTitle: "Tips & trik cepat",
  tips: [
    "Untuk x menuju tak hingga, cek apakah argumen trigonometri justru menuju nol, seperti 1/x.",
    "Jika sinus atau cosinus berargumen x dibagi x, mulai dari teorema apit karena nilainya selalu terbatas.",
    "Untuk membuktikan limit tidak ada, cari dua barisan menuju tak hingga yang memberi hasil berbeda.",
    "Saat membagi dengan x, pastikan x positif di sekitar tak hingga dan hitung semua faktor dengan teliti.",
  ],
  recapTitle: "Inti perjalanan",
  recap: "Fungsi trigonometri dapat terus berayun, tetapi pembagi yang membesar dapat meredam ayunannya. Argumen yang mengecil membuka limit istimewa, sedangkan dua barisan dengan hasil berbeda menjadi bukti kuat bahwa limit tidak ada.",
};

type T = typeof id;

const en: T = {
  title: "Trigonometric Limits at Infinity",
  subtitle: "Animated Mathematics Book · High School · Limits and Continuity",
  greeting: "Let's follow the waves of limits far ahead! 🌊",
  intro: "What happens to trigonometric functions as the variable grows without bound? Sine and cosine keep oscillating, yet some expressions still approach a definite value. We will use boundedness, special limits, and sequences to tell the difference.",
  radiansTitle: "Before we begin",
  radiansNote: "All angles in this lesson are measured in radians. Also remember that sine and cosine always stay between −1 and 1.",
  goalsTitle: "By the end, you can",
  goals: [
    "Use the squeeze theorem for trigonometric limits.",
    "Transform arguments that shrink as the variable grows.",
    "Tell whether a function has a limit or keeps oscillating.",
  ],
  sectionNav: "Choose a section",
  sections: [
    {
      title: "1. Oscillating functions squeezed",
      summary: "Sine and cosine keep oscillating, but never leave the interval from −1 to 1. Divide them by a quantity that grows without bound, and their oscillations shrink toward zero.",
      body: "We know −1 ≤ sin x ≤ 1 and −1 ≤ cos x ≤ 1. Dividing by a positive x that tends to infinity makes both bounds tend to zero. The squeeze theorem then shows that sine or cosine divided by x also tends to zero. The same idea compares an oscillating term with a growing leading term.",
      examples: [
        {
          prompt: "Easy — an oscillating sine divided by a growing variable.",
          explanation: "Sine is always between −1 and 1. After dividing by positive x tending to infinity, both bounds tend to zero.",
        },
        {
          prompt: "Medium — a constant plus cosine, divided by x.",
          explanation: "Since cosine stays between −1 and 1, the numerator stays between 1 and 3. Both bounds divided by x tend to zero.",
        },
        {
          prompt: "Hard — compare an oscillating term with a linear term.",
          explanation: "Divide numerator and denominator by x. Sine over x and cosine over x tend to zero, leaving the ratio of the coefficients of x.",
        },
      ],
    },
    {
      title: "2. The trigonometric argument shrinks",
      summary: "As x grows, 1/x approaches zero. Special limits near zero can turn a complicated-looking expression into a simple calculation.",
      body: "Set a new variable u = 1/x. As x tends to infinity, u tends to zero. Then arrange the expression to reveal sin u/u or (1 − cos u)/u². Track multipliers and powers carefully.",
      examples: [
        {
          prompt: "Easy — use the sine-over-small-angle limit.",
          explanation: "Set u = 2/x. As x tends to infinity, u tends to zero and the expression becomes sin u/u.",
        },
        {
          prompt: "Medium — match the x factor to the sine angle.",
          explanation: "Multiply and divide by 5/x. The ratio sin(5/x)/(5/x) tends to one, while the remaining factor tends to five.",
        },
        {
          prompt: "Hard — use the one-minus-cosine limit.",
          explanation: "Rewrite x² as 9/(3/x)². The expression (1 − cos u)/u² tends to 1/2, so the result is 9/2.",
        },
      ],
    },
    {
      title: "3. When does a limit fail to exist?",
      summary: "The function sin x keeps oscillating and does not approach one value. But dividing the oscillation by x can make its effect vanish. Use sequences to tell these cases apart.",
      body: "To show a limit does not exist, find two sequences x that both tend to infinity but produce different function values. On the other hand, an oscillating function multiplied by a factor tending to zero may still have a limit; use the squeeze theorem to check.",
      examples: [
        {
          prompt: "Easy — check whether sin x has a limit.",
          explanation: "Choose two sequences tending to infinity. Along the first, sine is always one; along the second, it is always negative one. Since the outcomes differ, the limit does not exist.",
        },
        {
          prompt: "Medium — the sum of sine and cosine divided by x.",
          explanation: "The sum of sine and cosine stays between −2 and 2. After division by positive x, both bounds tend to zero, so the squeeze theorem applies.",
        },
        {
          prompt: "Hard — a factor tending to one times sine.",
          explanation: "Use x = π/2 + 2πn and x = 3π/2 + 2πn. The factor x/(x+1) tends to one, while sine is respectively one and negative one. The different outcomes prove the limit does not exist.",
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
  interactiveTitle: "The fading-wave lab",
  interactiveIntro: "Move x or play the animation. The curve sin x/x gets closer to zero, while the dashed lines 1/x and −1/x form a narrowing squeeze.",
  xLabel: "Value of x",
  functionLabel: "Value of sin x/x",
  sliderLabel: "Set x from one to eighteen",
  playLabel: "Play animation",
  pauseLabel: "Pause animation",
  resetLabel: "Reset",
  reducedMotionNote: "Automatic animation is off to respect your device's motion preference. You can still adjust x manually.",
  chartLabel: "Graph of sine x divided by x oscillating with decreasing amplitude, squeezed between one over x and negative one over x.",
  curveLegend: "sin x/x",
  upperBoundLegend: "upper bound 1/x",
  lowerBoundLegend: "lower bound −1/x",
  tipsTitle: "Quick tips",
  tips: [
    "When x tends to infinity, check whether the trigonometric argument instead tends to zero, as 1/x does.",
    "For sine or cosine of x divided by x, start with the squeeze theorem because the trigonometric values are bounded.",
    "To prove a limit does not exist, find two sequences tending to infinity that give different outcomes.",
    "When dividing by x, remember x is positive near positive infinity and track every factor carefully.",
  ],
  recapTitle: "The big idea",
  recap: "A trigonometric function can keep oscillating, but a growing denominator can damp those oscillations. A shrinking argument reveals special limits, while two sequences with different outcomes prove that a limit does not exist.",
};

const msMY: T = {
  title: "Had Trigonometri Tak Terhingga",
  subtitle: "Buku Animasi Matematik · Sekolah Menengah · Had dan Keselanjaran",
  greeting: "Mari ikuti gelombang had semakin jauh! 🌊",
  intro: "Apakah yang berlaku pada fungsi trigonometri apabila pemboleh ubah semakin besar tanpa had? Sinus dan kosinus terus berayun, tetapi sesetengah ungkapannya tetap menghampiri nilai tertentu. Kita akan menggunakan nilai terbatas, had istimewa dan jujukan untuk membezakannya.",
  radiansTitle: "Persediaan sebelum bermula",
  radiansNote: "Semua sudut dalam pelajaran ini menggunakan radian. Ingat juga bahawa nilai sinus dan kosinus sentiasa antara −1 dengan 1.",
  goalsTitle: "Selepas belajar, kamu boleh",
  goals: [
    "Menggunakan teorem apit untuk had trigonometri.",
    "Mengubah argumen yang mengecil apabila pemboleh ubah membesar.",
    "Membezakan fungsi yang mempunyai had daripada fungsi yang terus berayun.",
  ],
  sectionNav: "Pilih subbab",
  sections: [
    {
      title: "1. Fungsi berayun yang diapit",
      summary: "Sinus dan kosinus terus berayun, tetapi nilainya tidak pernah keluar daripada julat −1 hingga 1. Apabila dibahagi dengan kuantiti yang semakin besar, ayunannya mengecil menuju sifar.",
      body: "Kita tahu −1 ≤ sin x ≤ 1 dan −1 ≤ cos x ≤ 1. Membahagikan dengan x positif yang menuju tak terhingga menyebabkan kedua-dua batas menuju sifar. Teorem apit menunjukkan bahawa sinus atau kosinus bahagi x juga menuju sifar. Prinsip yang sama membantu kita membandingkan sebutan berayun dengan sebutan utama yang membesar.",
      examples: [
        {
          prompt: "Mudah — sinus yang berayun dibahagi pemboleh ubah yang membesar.",
          explanation: "Nilai sinus sentiasa antara −1 dengan 1. Selepas dibahagi dengan x positif yang menuju tak terhingga, kedua-dua batas menuju sifar.",
        },
        {
          prompt: "Sederhana — pemalar ditambah kosinus, kemudian dibahagi x.",
          explanation: "Oleh sebab kosinus antara −1 dengan 1, pembilang antara 1 dengan 3. Kedua-dua batas selepas dibahagi x menuju sifar.",
        },
        {
          prompt: "Sukar — bandingkan sebutan berayun dengan sebutan linear.",
          explanation: "Bahagikan pembilang dan penyebut dengan x. Sinus bahagi x dan kosinus bahagi x menuju sifar, lalu tinggal nisbah pekali x.",
        },
      ],
    },
    {
      title: "2. Argumen trigonometri semakin kecil",
      summary: "Apabila x membesar, 1/x menghampiri sifar. Had istimewa berhampiran sifar mengubah ungkapan yang kelihatan rumit menjadi pengiraan mudah.",
      body: "Ambil pemboleh ubah baharu u = 1/x. Apabila x menuju tak terhingga, u menuju sifar. Susun ungkapan supaya muncul sin u/u atau (1 − cos u)/u². Teliti pengganda dan kuasanya.",
      examples: [
        {
          prompt: "Mudah — gunakan had sinus bahagi sudut kecil.",
          explanation: "Ambil u = 2/x. Apabila x menuju tak terhingga, u menuju sifar dan ungkapan menjadi sin u/u.",
        },
        {
          prompt: "Sederhana — padankan faktor x dengan sudut sinus.",
          explanation: "Darab dan bahagi dengan 5/x. Nisbah sin(5/x)/(5/x) menuju satu, manakala faktor yang tinggal menuju lima.",
        },
        {
          prompt: "Sukar — gunakan had satu tolak kosinus.",
          explanation: "Tulis semula x² sebagai 9/(3/x)². Ungkapan (1 − cos u)/u² menuju 1/2, maka hasilnya 9/2.",
        },
      ],
    },
    {
      title: "3. Bilakah had tidak wujud?",
      summary: "Fungsi sin x terus berayun dan tidak menghampiri satu nilai. Namun, ayunan yang dibahagi dengan x boleh lenyap. Gunakan jujukan untuk membezakan kedua-dua keadaan.",
      body: "Untuk menunjukkan had tidak wujud, cari dua jujukan x yang kedua-duanya menuju tak terhingga tetapi menghasilkan nilai fungsi yang berbeza. Sebaliknya, fungsi berayun yang didarab dengan faktor menuju sifar mungkin tetap mempunyai had; semak dengan teorem apit.",
      examples: [
        {
          prompt: "Mudah — tentukan sama ada sin x mempunyai had.",
          explanation: "Pilih dua jujukan yang menuju tak terhingga. Pada jujukan pertama, sinus sentiasa satu; pada jujukan kedua, sinus sentiasa negatif satu. Oleh sebab hasilnya berbeza, had tidak wujud.",
        },
        {
          prompt: "Sederhana — jumlah sinus dan kosinus dibahagi x.",
          explanation: "Jumlah sinus dan kosinus berada antara −2 dengan 2. Selepas dibahagi dengan x positif, kedua-dua batas menuju sifar lalu teorem apit boleh digunakan.",
        },
        {
          prompt: "Sukar — faktor yang menghampiri satu didarab dengan sinus.",
          explanation: "Gunakan x = π/2 + 2πn dan x = 3π/2 + 2πn. Faktor x/(x+1) menuju satu, manakala sinus berturut-turut bernilai satu dan negatif satu. Hasil berbeza membuktikan had tidak wujud.",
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
  interactiveTitle: "Makmal gelombang yang semakin reda",
  interactiveIntro: "Gerakkan x atau mainkan animasi. Lengkung sin x/x semakin menghampiri sifar, manakala garis putus-putus 1/x dan −1/x menjadi apitan yang semakin rapat.",
  xLabel: "Nilai x",
  functionLabel: "Nilai sin x/x",
  sliderLabel: "Tetapkan x dari satu hingga lapan belas",
  playLabel: "Mainkan animasi",
  pauseLabel: "Jeda animasi",
  resetLabel: "Tetapkan semula",
  reducedMotionNote: "Animasi automatik dimatikan mengikut pilihan gerakan peranti kamu. Kamu masih boleh melaraskan x secara manual.",
  chartLabel: "Graf sinus x bahagi x berayun dengan amplitud yang mengecil, diapit oleh satu bahagi x dan negatif satu bahagi x.",
  curveLegend: "sin x/x",
  upperBoundLegend: "batas atas 1/x",
  lowerBoundLegend: "batas bawah −1/x",
  tipsTitle: "Petua pantas",
  tips: [
    "Apabila x menuju tak terhingga, semak sama ada argumen trigonometri pula menuju sifar, seperti 1/x.",
    "Untuk sinus atau kosinus x bahagi x, mulakan dengan teorem apit kerana nilai trigonometri sentiasa terbatas.",
    "Untuk membuktikan had tidak wujud, cari dua jujukan menuju tak terhingga yang memberikan hasil berbeza.",
    "Apabila membahagi dengan x, ingat bahawa x positif berhampiran infiniti positif dan teliti setiap faktor.",
  ],
  recapTitle: "Inti pembelajaran",
  recap: "Fungsi trigonometri boleh terus berayun, tetapi penyebut yang membesar boleh meredakan ayunannya. Argumen yang mengecil membuka had istimewa, manakala dua jujukan dengan hasil berbeza membuktikan bahawa had tidak wujud.",
};

const ja: T = {
  title: "三角関数の無限大極限",
  subtitle: "アニメーション数学 · 高校 · 極限と連続性",
  greeting: "波のような極限を遠くまで追いかけよう！ 🌊",
  intro: "変数が限りなく大きくなると、三角関数はどうなるでしょう？正弦や余弦は振動し続けますが、式によっては決まった値に近づきます。有界性、特別な極限、数列を使って見分けましょう。",
  radiansTitle: "始める前の確認",
  radiansNote: "この教材の角度はすべてラジアンです。また、正弦と余弦の値は常に−1から1の間にあります。",
  goalsTitle: "学習後にできること",
  goals: [
    "はさみうちの原理を三角関数の極限に使う。",
    "変数が大きくなると小さくなる角度の式を変形する。",
    "極限が存在する関数と振動し続ける関数を見分ける。",
  ],
  sectionNav: "小単元を選ぶ",
  sections: [
    {
      title: "1. はさみうちにする振動関数",
      summary: "正弦と余弦は振動し続けますが、値は−1から1の範囲を出ません。大きくなる量で割ると、振動の幅はゼロへ縮みます。",
      body: "−1 ≤ sin x ≤ 1、−1 ≤ cos x ≤ 1 です。正のxが無限大に近づくときに割ると、上下の境界はどちらもゼロに近づきます。はさみうちの原理から、正弦や余弦をxで割った式もゼロに近づきます。同じ考え方で、振動する項と大きくなる主項を比べられます。",
      examples: [
        {
          prompt: "基本 — 振動する正弦を大きくなる変数で割る。",
          explanation: "正弦の値は常に−1から1です。無限大に向かう正のxで割ると、上下の境界はどちらもゼロに近づきます。",
        },
        {
          prompt: "標準 — 定数と余弦の和をxで割る。",
          explanation: "余弦は−1から1なので、分子は1から3の間です。両方の境界をxで割るとゼロに近づきます。",
        },
        {
          prompt: "発展 — 振動項を一次の項と比較する。",
          explanation: "分子と分母をxで割ります。正弦/xと余弦/xはゼロに近づき、xの係数の比が残ります。",
        },
      ],
    },
    {
      title: "2. 三角関数の角度が小さくなる",
      summary: "xが大きくなると1/xはゼロに近づきます。ゼロ付近の特別な極限を使えば、複雑そうな式を簡単に計算できます。",
      body: "新しい変数u = 1/xを置きます。xが無限大に近づくとuはゼロに近づきます。式を変形してsin u/uまたは(1 − cos u)/u²を作りましょう。係数と累乗を丁寧に確認します。",
      examples: [
        {
          prompt: "基本 — 小さい角度の正弦比の極限を使う。",
          explanation: "u = 2/xと置きます。xが無限大に近づくとuはゼロに近づき、式はsin u/uになります。",
        },
        {
          prompt: "標準 — xの係数を正弦の角度に合わせる。",
          explanation: "5/xを掛けて割ります。sin(5/x)/(5/x)は一に近づき、残る因子は五に近づきます。",
        },
        {
          prompt: "発展 — 一引く余弦の極限を使う。",
          explanation: "x²を9/(3/x)²と書き換えます。(1 − cos u)/u²は1/2に近づくので、答えは9/2です。",
        },
      ],
    },
    {
      title: "3. 極限が存在しないのはいつ？",
      summary: "sin xは振動し続け、一つの値に近づきません。一方、xで割ると振動の影響が消えることがあります。数列を使って見分けましょう。",
      body: "極限が存在しないことを示すには、どちらも無限大に向かうのに関数値が異なる二つの数列を探します。逆に、ゼロに近づく因子を掛けた振動関数は極限を持つ場合があります。はさみうちの原理で確認しましょう。",
      examples: [
        {
          prompt: "基本 — sin xに極限があるか調べる。",
          explanation: "無限大に向かう二つの数列を選びます。一方では正弦は常に一、もう一方では常に−一です。結果が異なるため極限は存在しません。",
        },
        {
          prompt: "標準 — 正弦と余弦の和をxで割る。",
          explanation: "正弦と余弦の和は−2から2の間です。正のxで割ると上下の境界はゼロに近づくため、はさみうちの原理が使えます。",
        },
        {
          prompt: "発展 — 一に近づく因子と正弦の積。",
          explanation: "x = π/2 + 2πn と x = 3π/2 + 2πn を使います。x/(x+1)は一に近づきますが、正弦はそれぞれ一と−一です。結果が異なるので極限は存在しません。",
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
  interactiveTitle: "小さくなる波の実験室",
  interactiveIntro: "xを動かすか、アニメーションを再生しましょう。sin x/xの曲線はゼロに近づき、破線の1/xと−1/xが狭い範囲を作ります。",
  xLabel: "xの値",
  functionLabel: "sin x/xの値",
  sliderLabel: "xを1から18の範囲で調整",
  playLabel: "アニメーションを再生",
  pauseLabel: "アニメーションを一時停止",
  resetLabel: "リセット",
  reducedMotionNote: "端末の動きに関する設定に合わせ、自動アニメーションを停止しています。xは手動で調整できます。",
  chartLabel: "振幅が小さくなる正弦x割るxのグラフ。1割るxと負の1割るxにはさまれています。",
  curveLegend: "sin x/x",
  upperBoundLegend: "上側の境界 1/x",
  lowerBoundLegend: "下側の境界 −1/x",
  tipsTitle: "すばやく解くコツ",
  tips: [
    "xが無限大に向かうとき、1/xのように三角関数の角度がゼロに近づくか確認しましょう。",
    "sin xやcos xをxで割る形では、値が有界なので、はさみうちの原理から考えましょう。",
    "極限が存在しないことを示すには、異なる結果になる二つの数列を探します。",
    "xで割るとき、正の無限大付近ではxが正であることと、係数を確認しましょう。",
  ],
  recapTitle: "学習のまとめ",
  recap: "三角関数は振動し続けても、大きくなる分母が振動を弱めます。角度が小さくなれば特別な極限が使えます。異なる結果を与える二つの数列は、極限が存在しない証拠になります。",
};

const zhCN: T = {
  title: "无穷远处的三角函数极限",
  subtitle: "动画数学书 · 高中 · 极限与连续性",
  greeting: "一起追踪极限的波动吧！🌊",
  intro: "当变量不断增大时，三角函数会怎样？正弦和余弦持续振荡，但某些表达式仍会趋近一个确定值。我们将利用有界性、特殊极限和数列来判断。",
  radiansTitle: "开始前的准备",
  radiansNote: "本课中的角度均使用弧度。还要记住，正弦和余弦的值始终介于−1和1之间。",
  goalsTitle: "学完后，你可以",
  goals: [
    "用夹逼定理求三角函数极限。",
    "变形变量增大时趋于零的角度表达式。",
    "判断函数有极限还是持续振荡。",
  ],
  sectionNav: "选择小节",
  sections: [
    {
      title: "1. 被夹住的振荡函数",
      summary: "正弦和余弦持续振荡，但不会超出−1到1的范围。除以不断增大的量后，振荡幅度就会缩小并趋近于零。",
      body: "我们知道−1 ≤ sin x ≤ 1，−1 ≤ cos x ≤ 1。当趋于无穷大的正数x作为除数时，上下界都会趋近于零。根据夹逼定理，正弦或余弦除以x也趋近于零。类似思路还能比较振荡项与不断增大的主项。",
      examples: [
        {
          prompt: "简单 — 振荡的正弦除以不断增大的变量。",
          explanation: "正弦值始终在−1和1之间。除以趋于无穷大的正数x后，上下界都趋近于零。",
        },
        {
          prompt: "中等 — 常数加余弦，再除以x。",
          explanation: "余弦在−1和1之间，因此分子在1和3之间。上下界除以x后都趋近于零。",
        },
        {
          prompt: "困难 — 将振荡项与一次项比较。",
          explanation: "分子和分母同时除以x。sin x/x和cos x/x趋近于零，最后只剩x的系数之比。",
        },
      ],
    },
    {
      title: "2. 三角函数的角度不断缩小",
      summary: "当x增大时，1/x趋近于零。使用零附近的特殊极限，可以把看似复杂的表达式变成简单计算。",
      body: "设新变量u = 1/x。当x趋于无穷大时，u趋于零。整理表达式，让其中出现sin u/u或(1 − cos u)/u²。注意检查系数和幂次。",
      examples: [
        {
          prompt: "简单 — 使用正弦除以小角度的极限。",
          explanation: "令u = 2/x。当x趋于无穷大时，u趋于零，表达式就变成sin u/u。",
        },
        {
          prompt: "中等 — 让x的因子与正弦角度匹配。",
          explanation: "乘以并除以5/x。sin(5/x)/(5/x)趋近于一，剩余因子趋近于五。",
        },
        {
          prompt: "困难 — 使用一减余弦的极限。",
          explanation: "把x²改写为9/(3/x)²。表达式(1 − cos u)/u²趋近于1/2，所以结果是9/2。",
        },
      ],
    },
    {
      title: "3. 什么时候极限不存在？",
      summary: "sin x持续振荡，不会趋近某一个值。但除以x后，振荡的影响可能消失。我们可以用数列来区分这两种情况。",
      body: "要证明极限不存在，可以找出两个都趋于无穷大的x数列，却让函数得到不同的值。反过来，振荡函数乘上趋于零的因子仍可能有极限，可以用夹逼定理检验。",
      examples: [
        {
          prompt: "简单 — 判断sin x是否有极限。",
          explanation: "选取两个趋于无穷大的数列。第一个数列上正弦恒为一，第二个数列上恒为−一。结果不同，因此极限不存在。",
        },
        {
          prompt: "中等 — 正弦与余弦之和除以x。",
          explanation: "正弦与余弦之和介于−2和2之间。除以正数x后，上下界都趋近于零，因此可以使用夹逼定理。",
        },
        {
          prompt: "困难 — 趋近于一的因子乘以正弦。",
          explanation: "取x = π/2 + 2πn和x = 3π/2 + 2πn。因子x/(x+1)趋近于一，但正弦值分别为一和−一。结果不同，说明极限不存在。",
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
  interactiveTitle: "逐渐平息的波动实验室",
  interactiveIntro: "拖动x或播放动画。曲线sin x/x逐渐趋近于零，虚线1/x和−1/x则形成越来越窄的夹逼范围。",
  xLabel: "x的值",
  functionLabel: "sin x/x的值",
  sliderLabel: "将x设置为1到18之间",
  playLabel: "播放动画",
  pauseLabel: "暂停动画",
  resetLabel: "重置",
  reducedMotionNote: "已根据设备的动态效果偏好关闭自动动画。你仍然可以手动调整x。",
  chartLabel: "正弦x除以x的图像，振幅逐渐减小，并被一除以x和负一除以x夹住。",
  curveLegend: "sin x/x",
  upperBoundLegend: "上界 1/x",
  lowerBoundLegend: "下界 −1/x",
  tipsTitle: "快速技巧",
  tips: [
    "当x趋于无穷大时，检查三角函数的角度是否反而趋于零，例如1/x。",
    "对于sin x或cos x除以x，先考虑夹逼定理，因为三角函数值有界。",
    "要证明极限不存在，找出两个趋于无穷大却得到不同结果的数列。",
    "除以x时，正无穷附近的x为正，并仔细检查每个系数。",
  ],
  recapTitle: "学习要点",
  recap: "三角函数可以持续振荡，但不断增大的分母会削弱振荡。角度缩小后可以使用特殊极限；两个数列产生不同结果，则能证明极限不存在。",
};

const ru: T = {
  title: "Тригонометрические пределы на бесконечности",
  subtitle: "Анимированный учебник математики · Старшая школа · Пределы и непрерывность",
  greeting: "Проследим за волнами пределов вдаль! 🌊",
  intro: "Что происходит с тригонометрическими функциями, когда переменная неограниченно растёт? Синус и косинус продолжают колебаться, но некоторые выражения всё же стремятся к определённому числу. Разберёмся с помощью ограниченности, особых пределов и последовательностей.",
  radiansTitle: "Подготовка к уроку",
  radiansNote: "Все углы в этом уроке измеряются в радианах. Помните также, что значения синуса и косинуса всегда находятся между −1 и 1.",
  goalsTitle: "После изучения вы сможете",
  goals: [
    "Применять теорему о зажатой функции к тригонометрическим пределам.",
    "Преобразовывать аргумент, который уменьшается при росте переменной.",
    "Различать функции с пределом и функции, продолжающие колебаться.",
  ],
  sectionNav: "Выберите раздел",
  sections: [
    {
      title: "1. Зажатые колеблющиеся функции",
      summary: "Синус и косинус колеблются, но их значения не выходят за пределы от −1 до 1. При делении на неограниченно растущую величину колебания сжимаются к нулю.",
      body: "Известно, что −1 ≤ sin x ≤ 1 и −1 ≤ cos x ≤ 1. При делении на положительный x, стремящийся к бесконечности, обе границы стремятся к нулю. По теореме о зажатой функции синус или косинус, делённые на x, тоже стремятся к нулю. Так же можно сравнить колеблющееся слагаемое с растущим главным членом.",
      examples: [
        {
          prompt: "Лёгкий — колеблющийся синус делится на растущую переменную.",
          explanation: "Синус всегда находится между −1 и 1. После деления на положительный x, стремящийся к бесконечности, обе границы стремятся к нулю.",
        },
        {
          prompt: "Средний — константа плюс косинус, делённые на x.",
          explanation: "Косинус находится между −1 и 1, поэтому числитель — между 1 и 3. Обе границы после деления на x стремятся к нулю.",
        },
        {
          prompt: "Сложный — сравним колеблющееся слагаемое с линейным.",
          explanation: "Разделите числитель и знаменатель на x. Синус/x и косинус/x стремятся к нулю, и остаётся отношение коэффициентов при x.",
        },
      ],
    },
    {
      title: "2. Аргумент тригонометрической функции уменьшается",
      summary: "При росте x выражение 1/x стремится к нулю. Особые пределы около нуля превращают сложные на вид выражения в простые вычисления.",
      body: "Введём новую переменную u = 1/x. Когда x стремится к бесконечности, u стремится к нулю. Преобразуйте выражение так, чтобы появились sin u/u или (1 − cos u)/u². Внимательно следите за множителями и степенями.",
      examples: [
        {
          prompt: "Лёгкий — используем предел синуса малого угла.",
          explanation: "Положим u = 2/x. При стремлении x к бесконечности u стремится к нулю, и выражение принимает вид sin u/u.",
        },
        {
          prompt: "Средний — согласуем множитель x с аргументом синуса.",
          explanation: "Домножим и разделим на 5/x. Отношение sin(5/x)/(5/x) стремится к единице, а оставшийся множитель — к пяти.",
        },
        {
          prompt: "Сложный — используем предел для одного минус косинус.",
          explanation: "Перепишем x² как 9/(3/x)². Выражение (1 − cos u)/u² стремится к 1/2, поэтому ответ равен 9/2.",
        },
      ],
    },
    {
      title: "3. Когда предела не существует?",
      summary: "Функция sin x продолжает колебаться и не стремится к одному значению. Но деление на x может устранить влияние колебаний. Различить эти случаи помогут последовательности.",
      body: "Чтобы показать, что предела нет, найдите две последовательности x, обе стремящиеся к бесконечности, но дающие разные значения функции. И наоборот, колеблющаяся функция с множителем, стремящимся к нулю, может иметь предел — проверьте это теоремой о зажатой функции.",
      examples: [
        {
          prompt: "Лёгкий — проверим, есть ли предел у sin x.",
          explanation: "Выберем две последовательности, стремящиеся к бесконечности. На первой синус всегда равен единице, на второй — минус единице. Результаты различаются, значит предела нет.",
        },
        {
          prompt: "Средний — сумма синуса и косинуса, делённая на x.",
          explanation: "Сумма синуса и косинуса находится между −2 и 2. После деления на положительный x обе границы стремятся к нулю, поэтому применима теорема о зажатой функции.",
        },
        {
          prompt: "Сложный — множитель, стремящийся к единице, умножается на синус.",
          explanation: "Возьмём x = π/2 + 2πn и x = 3π/2 + 2πn. Множитель x/(x+1) стремится к единице, а синус равен соответственно единице и минус единице. Разные результаты доказывают, что предела нет.",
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
  interactiveTitle: "Лаборатория затихающих волн",
  interactiveIntro: "Передвигайте x или запустите анимацию. График sin x/x приближается к нулю, а пунктирные линии 1/x и −1/x образуют всё более узкие границы.",
  xLabel: "Значение x",
  functionLabel: "Значение sin x/x",
  sliderLabel: "Задайте x от одного до восемнадцати",
  playLabel: "Запустить анимацию",
  pauseLabel: "Приостановить анимацию",
  resetLabel: "Сбросить",
  reducedMotionNote: "Автоматическая анимация отключена согласно настройкам движения устройства. x можно менять вручную.",
  chartLabel: "График синуса x, делённого на x, с уменьшающейся амплитудой, зажатый между один делить на x и минус один делить на x.",
  curveLegend: "sin x/x",
  upperBoundLegend: "верхняя граница 1/x",
  lowerBoundLegend: "нижняя граница −1/x",
  tipsTitle: "Быстрые подсказки",
  tips: [
    "Когда x стремится к бесконечности, проверьте, не стремится ли аргумент тригонометрической функции к нулю, как 1/x.",
    "Для sin x или cos x, делённых на x, начните с теоремы о зажатой функции: тригонометрические значения ограничены.",
    "Чтобы доказать отсутствие предела, найдите две последовательности, стремящиеся к бесконечности и дающие разные результаты.",
    "Деля на x, помните, что около положительной бесконечности x положителен, и внимательно учитывайте множители.",
  ],
  recapTitle: "Главное",
  recap: "Тригонометрическая функция может продолжать колебаться, но растущий знаменатель ослабляет эти колебания. Уменьшающийся аргумент позволяет применить особые пределы, а две последовательности с разными результатами доказывают отсутствие предела.",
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
    String.raw`-1\leq\sin x\leq1,\quad -1\leq\cos x\leq1`,
    String.raw`\lim_{x\to\infty}\frac{\sin x}{x}=0`,
    String.raw`\lim_{x\to\infty}\frac{\cos x}{x}=0`,
  ],
  [
    String.raw`\lim_{u\to0}\frac{\sin u}{u}=1`,
    String.raw`\lim_{u\to0}\frac{1-\cos u}{u^2}=\frac12`,
    String.raw`u=\frac1x\quad\Longrightarrow\quad x\to\infty,\ u\to0`,
  ],
  [
    String.raw`\nexists L\in\mathbb{R}:\ \lim_{x\to\infty}\sin x=L`,
    String.raw`\left|\frac{\sin x+\cos x}{x}\right|\leq\frac2x`,
    String.raw`x_n=\frac{\pi}{2}+2\pi n,\quad y_n=\frac{3\pi}{2}+2\pi n`,
  ],
];

const EXAMPLE_MATH = [
  {
    question: String.raw`\lim_{x\to\infty}\frac{\sin x}{x}`,
    steps: [
      String.raw`-1\leq\sin x\leq1`,
      String.raw`-\frac1x\leq\frac{\sin x}{x}\leq\frac1x\quad (x>0)`,
      String.raw`\lim_{x\to\infty}-\frac1x=\lim_{x\to\infty}\frac1x=0`,
    ],
    answer: String.raw`0`,
  },
  {
    question: String.raw`\lim_{x\to\infty}\frac{2+\cos x}{x}`,
    steps: [
      String.raw`-1\leq\cos x\leq1\quad\Longrightarrow\quad1\leq2+\cos x\leq3`,
      String.raw`\frac1x\leq\frac{2+\cos x}{x}\leq\frac3x\quad (x>0)`,
      String.raw`\lim_{x\to\infty}\frac1x=\lim_{x\to\infty}\frac3x=0`,
    ],
    answer: String.raw`0`,
  },
  {
    question: String.raw`\lim_{x\to\infty}\frac{3x+\sin x}{2x-\cos x}`,
    steps: [
      String.raw`\frac{3x+\sin x}{2x-\cos x}
        =\frac{3+\frac{\sin x}{x}}{2-\frac{\cos x}{x}}`,
      String.raw`\lim_{x\to\infty}\frac{\sin x}{x}
        =\lim_{x\to\infty}\frac{\cos x}{x}=0`,
    ],
    answer: String.raw`\frac32`,
  },
  {
    question: String.raw`\lim_{x\to\infty}\frac{\sin(2/x)}{2/x}`,
    steps: [
      String.raw`u=\frac2x`,
      String.raw`x\to\infty\quad\Longrightarrow\quad u\to0`,
      String.raw`\lim_{u\to0}\frac{\sin u}{u}=1`,
    ],
    answer: String.raw`1`,
  },
  {
    question: String.raw`\lim_{x\to\infty}x\sin\left(\frac5x\right)`,
    steps: [
      String.raw`x\sin\left(\frac5x\right)
        =5\cdot\frac{\sin(5/x)}{5/x}`,
      String.raw`u=\frac5x\to0,\qquad
        \lim_{u\to0}\frac{\sin u}{u}=1`,
    ],
    answer: String.raw`5`,
  },
  {
    question: String.raw`\lim_{x\to\infty}x^2\left(1-\cos\frac3x\right)`,
    steps: [
      String.raw`u=\frac3x,\qquad x^2=\frac9{u^2}`,
      String.raw`x^2\left(1-\cos\frac3x\right)
        =9\cdot\frac{1-\cos u}{u^2}`,
      String.raw`9\cdot\lim_{u\to0}\frac{1-\cos u}{u^2}
        =9\cdot\frac12`,
    ],
    answer: String.raw`\frac92`,
  },
  {
    question: String.raw`\lim_{x\to\infty}\sin x`,
    steps: [
      String.raw`x_n=\frac\pi2+2\pi n\to\infty,\qquad \sin x_n=1`,
      String.raw`y_n=\frac{3\pi}2+2\pi n\to\infty,\qquad \sin y_n=-1`,
      String.raw`\lim_{n\to\infty}\sin x_n\neq
        \lim_{n\to\infty}\sin y_n`,
    ],
    answer: String.raw`\nexists L\in\mathbb{R}`,
  },
  {
    question: String.raw`\lim_{x\to\infty}\frac{\sin x+\cos x}{x}`,
    steps: [
      String.raw`-2\leq\sin x+\cos x\leq2`,
      String.raw`-\frac2x\leq\frac{\sin x+\cos x}{x}\leq\frac2x\quad (x>0)`,
      String.raw`\lim_{x\to\infty}-\frac2x=\lim_{x\to\infty}\frac2x=0`,
    ],
    answer: String.raw`0`,
  },
  {
    question: String.raw`\lim_{x\to\infty}\frac{x}{x+1}\sin x`,
    steps: [
      String.raw`x_n=\frac\pi2+2\pi n:\quad
        \frac{x_n}{x_n+1}\sin x_n\to1`,
      String.raw`y_n=\frac{3\pi}2+2\pi n:\quad
        \frac{y_n}{y_n+1}\sin y_n\to-1`,
      String.raw`1\neq-1`,
    ],
    answer: String.raw`\nexists L\in\mathbb{R}`,
  },
];

const DIFFICULTIES = ["easy", "medium", "hard"] as const;
const X_MIN = 1;
const X_MAX = 18;
const CHART = { left: 44, right: 350, top: 24, bottom: 214 };
const Y_MIN = -0.5;
const Y_MAX = 1;

const SmaLimitTrigonometriTakHinggaPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const prefersReducedMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState(0);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [xValue, setXValue] = useState(X_MIN);
  const [playing, setPlaying] = useState(false);
  const section = t.sections[activeSection];
  const numberFormat = new Intl.NumberFormat(language, { maximumFractionDigits: 4 });
  const functionValue = Math.sin(xValue) / xValue;
  const pointX = CHART.left + ((xValue - X_MIN) / (X_MAX - X_MIN)) * (CHART.right - CHART.left);
  const mapY = (value: number) =>
    CHART.bottom - ((value - Y_MIN) / (Y_MAX - Y_MIN)) * (CHART.bottom - CHART.top);
  const chartCurves = useMemo(() => {
    const points = Array.from({ length: 240 }, (_, index) => {
      const x = X_MIN + (index / 239) * (X_MAX - X_MIN);
      return { x, sine: Math.sin(x) / x, upper: 1 / x, lower: -1 / x };
    });
    const toPath = (key: "sine" | "upper" | "lower") =>
      points
        .map((point, index) => {
          const value = Math.max(Y_MIN, Math.min(Y_MAX, point[key]));
          const px = CHART.left + ((point.x - X_MIN) / (X_MAX - X_MIN)) * (CHART.right - CHART.left);
          return `${index === 0 ? "M" : "L"} ${px.toFixed(2)} ${mapY(value).toFixed(2)}`;
        })
        .join(" ");
    return {
      sine: toPath("sine"),
      upper: toPath("upper"),
      lower: toPath("lower"),
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setXValue((current) => {
        if (current >= X_MAX) {
          setPlaying(false);
          return X_MAX;
        }
        return Math.min(X_MAX, current + 0.35);
      });
    }, 90);
    return () => window.clearInterval(timer);
  }, [playing]);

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
    if (!playing && xValue >= X_MAX) setXValue(X_MIN);
    setPlaying((current) => !current);
  };

  const reset = () => {
    setPlaying(false);
    setXValue(X_MIN);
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

        <section aria-labelledby={`infinite-limit-section-${activeSection}`} className="space-y-5">
          <article className="rounded-3xl border border-cyan-300/30 bg-card/85 p-5 sm:p-7">
            <h2 id={`infinite-limit-section-${activeSection}`} className="font-display text-2xl font-black text-cyan-200 sm:text-3xl">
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
                <article key={`${globalIndex}-${math.question}`} className="rounded-3xl border border-border bg-card/85 p-5 shadow-lg sm:p-6">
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
            <section aria-labelledby="fading-wave-lab-title" className="rounded-3xl border border-fuchsia-300/30 bg-card/85 p-5 shadow-lg sm:p-7">
              <h2 id="fading-wave-lab-title" className="font-display text-2xl font-black text-fuchsia-200">{t.interactiveTitle}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-200">{t.interactiveIntro}</p>
              <div className="mt-5 grid items-center gap-5 lg:grid-cols-[1.1fr_0.9fr]">
                <svg
                  viewBox="0 0 380 250"
                  role="img"
                  aria-label={t.chartLabel}
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 shadow-inner"
                >
                  <rect x="1" y="1" width="378" height="248" rx="18" fill="#f8fafc" />
                  <line x1={CHART.left} y1={CHART.top} x2={CHART.left} y2={CHART.bottom} stroke="#64748b" strokeWidth="2" />
                  <line x1={CHART.left} y1={mapY(0)} x2={CHART.right} y2={mapY(0)} stroke="#94a3b8" strokeWidth="2" />
                  <path d={chartCurves.upper} fill="none" stroke="#f97316" strokeWidth="2.5" strokeDasharray="7 6" />
                  <path d={chartCurves.lower} fill="none" stroke="#8b5cf6" strokeWidth="2.5" strokeDasharray="7 6" />
                  <path d={chartCurves.sine} fill="none" stroke="#0891b2" strokeWidth="4" strokeLinecap="round" />
                  <line x1={pointX} y1={CHART.top} x2={pointX} y2={CHART.bottom} stroke="#334155" strokeWidth="1.5" strokeDasharray="4 5" />
                  <circle cx={pointX} cy={mapY(functionValue)} r="8" fill="#fb923c" stroke="#c2410c" strokeWidth="3" />
                  <circle cx={CHART.left} cy={mapY(0)} r="3" fill="#334155" />
                </svg>
                <div className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-orange-300/35 bg-orange-300/10 p-4">
                      <p className="text-xs font-bold text-orange-200">{t.xLabel}</p>
                      <p className="mt-1 text-2xl font-black text-orange-100">{numberFormat.format(xValue)}</p>
                    </div>
                    <div className="rounded-2xl border border-cyan-300/35 bg-cyan-300/10 p-4">
                      <p className="text-xs font-bold text-cyan-200">{t.functionLabel}</p>
                      <p className="mt-1 text-2xl font-black text-cyan-100">{numberFormat.format(functionValue)}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-slate-200">
                    <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />{t.curveLegend}</span>
                    <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-orange-400" />{t.upperBoundLegend}</span>
                    <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-violet-400" />{t.lowerBoundLegend}</span>
                  </div>
                  <label htmlFor="infinite-limit-x-slider" className="block text-sm font-bold text-slate-100">{t.sliderLabel}</label>
                  <input
                    id="infinite-limit-x-slider"
                    type="range"
                    min={X_MIN}
                    max={X_MAX}
                    step="0.1"
                    value={xValue}
                    aria-label={t.sliderLabel}
                    onChange={(event) => {
                      setPlaying(false);
                      setXValue(Number(event.target.value));
                    }}
                    className="w-full accent-fuchsia-400"
                  />
                  <p className="rounded-xl border border-border bg-card/70 p-3 text-sm text-slate-100">
                    <InlineMath math={String.raw`\left|\frac{\sin x}{x}\right|\leq\frac1x`} />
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
                        reset();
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
          .sma-trigonometry-route button,
          .sma-trigonometry-route input {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default SmaLimitTrigonometriTakHinggaPage;
