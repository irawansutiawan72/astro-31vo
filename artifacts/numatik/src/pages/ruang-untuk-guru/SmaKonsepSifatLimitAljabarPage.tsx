import { useEffect, useState, type ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, BookOpen, Lightbulb, Pause, Play, Sparkles } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

const id = {
  title: "Konsep dan Sifat-Sifat Limit Fungsi Aljabar",
  subtitle: "Buku Animasi Matematika · SMA · Limit Fungsi",
  greeting: "Hai, Sobat Numatik!",
  contextTitle: "Apa manfaat belajar limit?",
  contextBody: "Limit membantu kita memahami nilai yang didekati suatu besaran ketika keadaan berubah sedikit demi sedikit. Gagasan ini dipakai untuk membaca perilaku grafik dekat titik tertentu dan menjadi dasar untuk mempelajari laju perubahan, gerak, serta berbagai model sains.",
  goalsTitle: "Setelah belajar, kamu dapat",
  goals: ["Menafsirkan limit dari nilai fungsi, tabel, dan grafik.", "Membedakan nilai fungsi di titik dengan nilai yang didekati.", "Menyatakan definisi limit secara intuitif dan formal.", "Menggunakan sifat-sifat operasi limit untuk menghitung limit aljabar."],
  sectionIntuitive: "7.1 Pengertian Limit Fungsi Aljabar secara Intuitif",
  functionKinds: "7.1.1 Fungsi Aljabar",
  functionIntro: "Limit dapat dibahas untuk berbagai fungsi aljabar. Tiga bentuk yang sering dijumpai adalah:",
  polynomial: "Polinomial: penjumlahan suku berpangkat bulat tak negatif, misalnya",
  rational: "Rasional: perbandingan dua polinomial, dengan penyebut tidak nol, misalnya",
  radical: "Irasional: memuat variabel di dalam tanda akar, misalnya",
  functionNote: "Untuk polinomial, limit dapat dihitung dengan substitusi langsung. Pada fungsi rasional atau irasional, periksa dahulu apakah substitusi menghasilkan bentuk yang terdefinisi.",
  example: "Contoh",
  question: "Pertanyaan",
  solution: "Pembahasan",
  example1Lead: "Amati nilai di sekitar titik yang dituju.",
  tableX: "x",
  tableF: "f(x)",
  example1Tail: "Ketika x mendekati 4 dari kedua sisi, nilai fungsi mendekati 8. Nilai f(4) sendiri tidak terdefinisi, tetapi limitnya tetap ada.",
  example2Lead: "Untuk polinomial, substitusi langsung dapat digunakan.",
  example3Lead: "Tabel dan grafik sama-sama memperlihatkan nilai yang didekati.",
  example4Lead: "Fungsi berikut tidak terdefinisi di x=1, tetapi penyederhanaan membantu melihat perilakunya di sekitar titik itu.",
  example4Tail: "Di x=1, fungsi tidak terdefinisi; nilai dari kedua sisi tetap mendekati 2.",
  intuitiveDefinition: "7.1.2 Limit Fungsi Aljabar di Suatu Titik secara Intuitif",
  intuitiveText: "Kita menulis limit f(x) saat x mendekati a sama dengan L jika nilai f(x) dapat dibuat sedekat mungkin dengan L dengan memilih x cukup dekat ke a, dari sisi kiri maupun kanan. Nilai f(a) tidak menentukan limit tersebut.",
  interactiveTitle: "Jelajahi grafik: mendekati titik berlubang",
  interactiveText: "Grafik menunjukkan f(x)=x+1 untuk x≠1. Pilih sisi lalu geser pengatur atau tekan mainkan untuk mengamati nilai fungsi mendekati 2 saat x mendekati 1.",
  left: "Dari kiri",
  right: "Dari kanan",
  play: "Mainkan",
  pause: "Jeda",
  slider: "Jarak x dari 1",
  liveValue: "Nilai saat ini",
  graphDescription: "Grafik garis y sama dengan x tambah satu, dengan titik kosong di satu koma dua dan titik bergerak yang mendekati titik kosong.",
  example5Lead: "Nilai fungsi di titik dan perilaku limit satu sisi perlu dibedakan.",
  example5Tail: "Pada x=2, nilai fungsi tidak terdefinisi.",
  example6Lead: "Saat x mendekati nol dari kanan, suku satu per x bertambah tanpa batas.",
  example7Lead: "Bentuk 0/0 belum memberikan nilai limit; faktorkan lalu sederhanakan.",
  epsilonTitle: "Definisi limit secara formal",
  epsilonText: "Pernyataan “f(x) mendekati L saat x mendekati a” berarti kita dapat membuat f(x) berjarak kurang dari ε dari L dengan memastikan x berjarak kurang dari δ dari a, tetapi x tidak sama dengan a.",
  epsilonFormalLabel: "Definisi ε–δ",
  epsilonCaption: "Pita mendatar berjarak ε dari L; pita tegak berjarak δ dari a. Untuk setiap x di pita tegak (kecuali a), grafik berada di dalam pita mendatar.",
  example8Lead: "Buktikan pernyataan limit berikut dengan definisi ε–δ.",
  example9Lead: "Untuk fungsi linear, selisih terhadap nilai limit dapat ditulis sebagai kelipatan |x−a|.",
  example10Lead: "Faktorkan pembilang terlebih dahulu, lalu pilih δ berdasarkan ε.",
  sectionOperations: "7.2 Pengertian Limit Fungsi Aljabar secara Operasi Limit",
  operationsIntro: "Jika limit-limit pada titik yang sama tersedia, limit operasi dapat dihitung melalui teorema berikut.",
  theoremTitle: "7.2.1 Teorema Dasar Limit",
  theoremLead: "Misalkan lim f(x)=A dan lim g(x)=B saat x mendekati a, serta k konstanta. Maka berlaku:",
  limitConditions: "Pembagian mensyaratkan B≠0; untuk akar berorde genap, A harus tidak negatif.",
  proofBasicsTitle: "Dua sifat dasar",
  constantProofText: "Fungsi konstanta selalu bernilai k; jaraknya dari k adalah nol, jadi setiap δ positif memenuhi syarat.",
  identityProofText: "Untuk fungsi identitas, jarak f(x) dari a sama dengan jarak x dari a. Pilih δ=ε.",
  lawConstant: "Limit konstanta",
  lawIdentity: "Limit fungsi identitas",
  lawSum: "Jumlah dan selisih",
  lawProduct: "Perkalian",
  lawQuotient: "Pembagian, jika B≠0",
  lawPower: "Pangkat bulat positif",
  lawRoot: "Akar berorde n; untuk n genap, nilai di dalam akar harus tidak negatif.",
  proofTitle: "Mengapa sifat penjumlahan berlaku?",
  proofText: "Ambil ε>0. Karena f(x) mendekati A dan g(x) mendekati B, kita dapat memilih δ₁ dan δ₂ agar masing-masing selisih kurang dari ε/2. Pilih δ terkecil; dengan ketaksamaan segitiga, jumlah selisih kurang dari ε.",
  proofConclusion: "Jadi, limit jumlah adalah jumlah limitnya.",
  example11Lead: "Gunakan beberapa sifat limit secara berurutan.",
  example12Lead: "Substitusi langsung berlaku jika hasilnya terdefinisi. Untuk bentuk tak tentu 0/0, sederhanakan dahulu; penyebut nol dengan pembilang tak nol perlu diperiksa dari sisi yang dituju.",
  memoTitle: "Ingat!",
  memoText: "Bentuk 0/0 bukan jawaban limit. Bentuk ini menandakan bahwa kita perlu menyelidiki lebih lanjut, misalnya dengan pemfaktoran. Pembagian oleh nol tidak terdefinisi.",
  example13Lead: "Pada fungsi potongan, pilih rumus yang sesuai dengan sisi pendekatan.",
  example14Lead: "Limit dua sisi ada jika limit kiri dan kanan sama, meskipun nilai fungsi di titik itu tidak didefinisikan.",
  example15Lead: "Diketahui limit f(x) adalah 9 dan limit g(x) adalah 4. Tentukan limit gabungan berikut.",
  summaryTitle: "Ringkasan perjalanan",
  summary: "Limit menjelaskan nilai yang didekati, bukan harus nilai fungsi tepat di titik. Tabel dan grafik membantu melihat pendekatan; definisi ε–δ menyatakannya secara presisi. Teorema dasar memungkinkan kita menghitung limit jumlah, selisih, hasil kali, hasil bagi, pangkat, dan akar dengan memperhatikan syaratnya.",
  practiceTitle: "Tantangan penutup",
  easy: "Mudah",
  medium: "Sedang",
  hard: "Sulit",
  reveal: "Lihat pembahasan",
  hide: "Tutup pembahasan",
  practice1: "Hitung limit berikut dengan substitusi langsung.",
  practice2: "Tentukan limit dengan memfaktorkan pembilang.",
  practice3: "Buktikan dengan definisi ε–δ.",
  tipTitle: "Tips & trik limit",
  tips: [
    "Coba substitusi langsung terlebih dahulu; cara ini berhasil bila operasi terdefinisi.",
    "Jika muncul 0/0, jangan berhenti: faktorkan atau sederhanakan sebelum mengambil limit.",
    "Jika penyebut mendekati nol sementara pembilang tidak, periksa tanda dari kiri dan kanan.",
    "Untuk limit dua sisi, pastikan perilaku dari kiri dan kanan menuju nilai yang sama.",
  ],
  leftLimit: "limit kiri",
  rightLimit: "limit kanan",
  answer: "Hasil",
};

type T = typeof id;

const en: T = {
  title: "Concepts and Properties of Algebraic Function Limits",
  subtitle: "Animated Mathematics Book · High School · Limits",
  greeting: "Hi, Numatik friends!",
  contextTitle: "Why learn about limits?",
  contextBody: "A limit helps us understand the value a quantity approaches as conditions change little by little. This idea helps us read a graph near a point and prepares us to study rates of change, motion, and scientific models.",
  goalsTitle: "By the end, you can",
  goals: ["Interpret limits from function values, tables, and graphs.", "Distinguish a function's value at a point from the value it approaches.", "State the intuitive and formal definitions of a limit.", "Use limit laws to evaluate algebraic limits."],
  sectionIntuitive: "7.1 The Intuitive Meaning of Algebraic Limits",
  functionKinds: "7.1.1 Algebraic Functions",
  functionIntro: "Limits can be studied for many algebraic functions. Three common forms are:",
  polynomial: "Polynomial: a sum of terms with non-negative integer powers, for example",
  rational: "Rational: a ratio of two polynomials, with a non-zero denominator, for example",
  radical: "Irrational: a variable appears inside a radical, for example",
  functionNote: "For polynomials, direct substitution evaluates the limit. For rational or radical functions, first check whether substitution gives a defined expression.",
  example: "Example",
  question: "Question",
  solution: "Worked solution",
  example1Lead: "Inspect values near the target point.",
  tableX: "x",
  tableF: "f(x)",
  example1Tail: "As x approaches 4 from either side, the function values approach 8. f(4) is undefined, but the limit still exists.",
  example2Lead: "For a polynomial, direct substitution works.",
  example3Lead: "Both the table and graph show the value being approached.",
  example4Lead: "This function is undefined at x=1, but simplification reveals its nearby behaviour.",
  example4Tail: "At x=1 the function is undefined; values from both sides still approach 2.",
  intuitiveDefinition: "7.1.2 The Intuitive Limit at a Point",
  intuitiveText: "We write the limit of f(x) as x approaches a as L when f(x) can be made as close as desired to L by taking x sufficiently close to a from either side. The value f(a) does not determine the limit.",
  interactiveTitle: "Explore the graph: approach a hole",
  interactiveText: "The graph shows f(x)=x+1 for x≠1. Choose a side, then move the slider or press play to see the function values approach 2 as x approaches 1.",
  left: "From the left",
  right: "From the right",
  play: "Play",
  pause: "Pause",
  slider: "Distance of x from 1",
  liveValue: "Current value",
  graphDescription: "A graph of y equals x plus one, with a hollow point at one, two, and a moving point approaching it.",
  example5Lead: "A function's value at a point and its one-sided limit are different ideas.",
  example5Tail: "At x=2, the function value is undefined.",
  example6Lead: "As x approaches zero from the right, one over x grows without bound.",
  example7Lead: "The form 0/0 does not give a limit; factor and simplify first.",
  epsilonTitle: "The formal definition of a limit",
  epsilonText: "Saying that f(x) approaches L as x approaches a means we can make f(x) less than ε away from L by keeping x less than δ away from a, while requiring x≠a.",
  epsilonFormalLabel: "The ε–δ definition",
  epsilonCaption: "The horizontal band is ε from L; the vertical band is δ from a. For every x in the vertical band except a, the graph lies inside the horizontal band.",
  example8Lead: "Prove the following limit using the ε–δ definition.",
  example9Lead: "For a linear function, the difference from its limit is a multiple of |x−a|.",
  example10Lead: "Factor the numerator first, then choose δ in terms of ε.",
  sectionOperations: "7.2 Algebraic Limits Using Limit Laws",
  operationsIntro: "If the limits at the same point exist, limits of operations follow from these theorems.",
  theoremTitle: "7.2.1 Fundamental Limit Theorem",
  theoremLead: "Suppose lim f(x)=A and lim g(x)=B as x approaches a, and k is a constant. Then:",
  limitConditions: "The quotient requires B≠0; for an even root, A must be non-negative.",
  proofBasicsTitle: "Two basic laws",
  constantProofText: "A constant function always equals k; its distance from k is zero, so any positive δ works.",
  identityProofText: "For the identity function, the distance of f(x) from a equals the distance of x from a. Choose δ=ε.",
  lawConstant: "Constant law",
  lawIdentity: "Identity function",
  lawSum: "Sum and difference",
  lawProduct: "Product",
  lawQuotient: "Quotient, if B≠0",
  lawPower: "Positive integer power",
  lawRoot: "n-th root; for even n, the radicand must be non-negative.",
  proofTitle: "Why does the sum law work?",
  proofText: "Take ε>0. Since f(x) approaches A and g(x) approaches B, choose δ₁ and δ₂ so each difference is less than ε/2. Choose the smaller δ; the triangle inequality makes the sum of the differences less than ε.",
  proofConclusion: "Therefore, the limit of a sum is the sum of the limits.",
  example11Lead: "Apply several limit laws in sequence.",
  example12Lead: "Direct substitution works when the result is defined. For the indeterminate form 0/0, simplify first; when the denominator is zero but the numerator is not, inspect the side of approach.",
  memoTitle: "Remember!",
  memoText: "The form 0/0 is not a limit answer. It tells us to investigate further, for example by factoring. Division by zero is undefined.",
  example13Lead: "For a piecewise function, use the rule matching the side of approach.",
  example14Lead: "A two-sided limit exists when the left and right limits agree, even if the function is undefined at that point.",
  example15Lead: "Suppose the limit of f(x) is 9 and the limit of g(x) is 4. Find the following combined limits.",
  summaryTitle: "Journey recap",
  summary: "A limit describes an approached value, which need not equal the function's value at the point. Tables and graphs show the approach; ε–δ states it precisely. Limit laws evaluate sums, differences, products, quotients, powers, and roots when their conditions hold.",
  practiceTitle: "Final challenge",
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  reveal: "Show solution",
  hide: "Hide solution",
  practice1: "Evaluate this limit by direct substitution.",
  practice2: "Evaluate this limit by factoring the numerator.",
  practice3: "Prove this using the ε–δ definition.",
  tipTitle: "Limit tips & tricks",
  tips: [
    "Try direct substitution first; it works when the operations are defined.",
    "If 0/0 appears, do not stop: factor or simplify before taking the limit.",
    "If the denominator approaches zero while the numerator does not, check signs on both sides.",
    "For a two-sided limit, make sure both sides approach the same value.",
  ],
  leftLimit: "left limit",
  rightLimit: "right limit",
  answer: "Result",
};

const msMY: T = {
  title: "Konsep dan Sifat Had Fungsi Algebra",
  subtitle: "Buku Animasi Matematik · Sekolah Menengah · Had Fungsi",
  greeting: "Hai, Sobat Numatik!",
  contextTitle: "Mengapa kita belajar had?",
  contextBody: "Had membantu kita memahami nilai yang dihampiri sesuatu kuantiti apabila keadaan berubah sedikit demi sedikit. Idea ini berguna untuk membaca graf berhampiran sesuatu titik dan menjadi asas untuk mengkaji kadar perubahan, gerakan serta model sains.",
  goalsTitle: "Selepas belajar, kamu dapat",
  goals: ["Mentafsir had daripada nilai fungsi, jadual dan graf.", "Membezakan nilai fungsi pada titik dengan nilai yang dihampiri.", "Menyatakan takrif had secara intuitif dan formal.", "Menggunakan hukum had untuk menghitung had algebra."],
  sectionIntuitive: "7.1 Pengertian Had Fungsi Algebra secara Intuitif",
  functionKinds: "7.1.1 Fungsi Algebra",
  functionIntro: "Had boleh dikaji bagi pelbagai fungsi algebra. Tiga bentuk yang lazim ialah:",
  polynomial: "Polinomial: jumlah sebutan dengan kuasa integer bukan negatif, contohnya",
  rational: "Rasional: nisbah dua polinomial, dengan penyebut bukan sifar, contohnya",
  radical: "Irasional: pemboleh ubah berada di dalam tanda punca, contohnya",
  functionNote: "Bagi polinomial, had boleh dihitung dengan penggantian terus. Bagi fungsi rasional atau punca, semak dahulu sama ada penggantian menghasilkan ungkapan yang tertakrif.",
  example: "Contoh",
  question: "Soalan",
  solution: "Penyelesaian",
  example1Lead: "Perhatikan nilai di sekitar titik yang dituju.",
  tableX: "x",
  tableF: "f(x)",
  example1Tail: "Apabila x menghampiri 4 dari kedua-dua arah, nilai fungsi menghampiri 8. f(4) tidak tertakrif, tetapi hadnya tetap wujud.",
  example2Lead: "Bagi polinomial, penggantian terus boleh digunakan.",
  example3Lead: "Jadual dan graf menunjukkan nilai yang dihampiri.",
  example4Lead: "Fungsi ini tidak tertakrif pada x=1, tetapi pemudahan menunjukkan kelakuannya berhampiran titik itu.",
  example4Tail: "Pada x=1 fungsi tidak tertakrif; nilai dari kedua-dua arah tetap menghampiri 2.",
  intuitiveDefinition: "7.1.2 Had Fungsi Algebra pada Suatu Titik secara Intuitif",
  intuitiveText: "Had f(x) apabila x menghampiri a ialah L jika f(x) boleh dibuat sehampir mungkin dengan L dengan memilih x yang cukup hampir dengan a dari kedua-dua arah. Nilai f(a) tidak menentukan had itu.",
  interactiveTitle: "Teroka graf: menghampiri titik berlubang",
  interactiveText: "Graf menunjukkan f(x)=x+1 bagi x≠1. Pilih arah, kemudian gerakkan peluncur atau tekan main untuk melihat nilai fungsi menghampiri 2 apabila x menghampiri 1.",
  left: "Dari kiri",
  right: "Dari kanan",
  play: "Main",
  pause: "Jeda",
  slider: "Jarak x daripada 1",
  liveValue: "Nilai semasa",
  graphDescription: "Graf y bersamaan x tambah satu, dengan titik kosong pada satu koma dua dan titik bergerak yang menghampirinya.",
  example5Lead: "Nilai fungsi pada sesuatu titik dan had sebelahnya ialah perkara yang berbeza.",
  example5Tail: "Pada x=2, nilai fungsi tidak tertakrif.",
  example6Lead: "Apabila x menghampiri sifar dari kanan, satu per x meningkat tanpa had.",
  example7Lead: "Bentuk 0/0 belum memberikan nilai had; faktorkan dan mudahkan dahulu.",
  epsilonTitle: "Takrif formal had",
  epsilonText: "Pernyataan f(x) menghampiri L apabila x menghampiri a bermaksud f(x) boleh dibuat kurang daripada ε jauhnya daripada L dengan memastikan x kurang daripada δ jauhnya daripada a, dengan x tidak sama dengan a.",
  epsilonFormalLabel: "Takrif ε–δ",
  epsilonCaption: "Jalur mengufuk berjarak ε daripada L; jalur menegak berjarak δ daripada a. Bagi setiap x dalam jalur menegak kecuali a, graf berada dalam jalur mengufuk.",
  example8Lead: "Buktikan had berikut menggunakan takrif ε–δ.",
  example9Lead: "Bagi fungsi linear, beza daripada nilai had ialah gandaan |x−a|.",
  example10Lead: "Faktorkan pembilang dahulu, kemudian pilih δ berdasarkan ε.",
  sectionOperations: "7.2 Pengertian Had Fungsi Algebra melalui Operasi Had",
  operationsIntro: "Jika had pada titik yang sama wujud, operasi had boleh dihitung menggunakan teorem berikut.",
  theoremTitle: "7.2.1 Teorem Asas Had",
  theoremLead: "Katakan lim f(x)=A dan lim g(x)=B apabila x menghampiri a, serta k ialah pemalar. Maka:",
  limitConditions: "Hasil bahagi memerlukan B≠0; bagi punca berorde genap, A mestilah tidak negatif.",
  proofBasicsTitle: "Dua hukum asas",
  constantProofText: "Fungsi pemalar sentiasa bernilai k; jaraknya daripada k ialah sifar, maka sebarang δ positif memenuhi syarat.",
  identityProofText: "Bagi fungsi identiti, jarak f(x) daripada a sama dengan jarak x daripada a. Pilih δ=ε.",
  lawConstant: "Hukum pemalar",
  lawIdentity: "Fungsi identiti",
  lawSum: "Jumlah dan beza",
  lawProduct: "Hasil darab",
  lawQuotient: "Hasil bahagi, jika B≠0",
  lawPower: "Kuasa integer positif",
  lawRoot: "Punca ke-n; bagi n genap, nilai di dalam punca mestilah tidak negatif.",
  proofTitle: "Mengapa hukum jumlah berfungsi?",
  proofText: "Ambil ε>0. Oleh sebab f(x) menghampiri A dan g(x) menghampiri B, pilih δ₁ dan δ₂ supaya setiap beza kurang daripada ε/2. Pilih δ yang lebih kecil; ketaksamaan segi tiga menjadikan jumlah beza kurang daripada ε.",
  proofConclusion: "Oleh itu, had jumlah ialah jumlah had.",
  example11Lead: "Gunakan beberapa hukum had secara berturutan.",
  example12Lead: "Penggantian terus berfungsi apabila hasilnya tertakrif. Bagi bentuk tak tentu 0/0, mudahkan dahulu; jika penyebut sifar tetapi pembilang bukan sifar, periksa arah penghampiran.",
  memoTitle: "Ingat!",
  memoText: "Bentuk 0/0 bukan jawapan had. Bentuk ini menandakan kita perlu menyiasat lagi, contohnya dengan pemfaktoran. Pembahagian dengan sifar tidak tertakrif.",
  example13Lead: "Bagi fungsi cebis, pilih rumus yang sepadan dengan arah penghampiran.",
  example14Lead: "Had dua hala wujud jika had kiri dan kanan sama, walaupun fungsi tidak tertakrif pada titik tersebut.",
  example15Lead: "Diberi had f(x) ialah 9 dan had g(x) ialah 4. Tentukan had gabungan berikut.",
  summaryTitle: "Imbas kembali",
  summary: "Had menerangkan nilai yang dihampiri, bukan semestinya nilai fungsi tepat pada titik. Jadual dan graf menunjukkan penghampiran; ε–δ menerangkannya dengan tepat. Hukum had membolehkan kita menghitung jumlah, beza, hasil darab, hasil bahagi, kuasa dan punca apabila syaratnya dipenuhi.",
  practiceTitle: "Cabaran penutup",
  easy: "Mudah",
  medium: "Sederhana",
  hard: "Sukar",
  reveal: "Lihat penyelesaian",
  hide: "Tutup penyelesaian",
  practice1: "Hitung had ini dengan penggantian terus.",
  practice2: "Hitung had ini dengan memfaktorkan pembilang.",
  practice3: "Buktikan dengan takrif ε–δ.",
  tipTitle: "Petua & helah had",
  tips: [
    "Cuba penggantian terus dahulu; cara ini berfungsi apabila operasi tertakrif.",
    "Jika muncul 0/0, jangan berhenti: faktorkan atau mudahkan sebelum menghitung had.",
    "Jika penyebut menghampiri sifar tetapi pembilang tidak, semak tanda dari kedua-dua arah.",
    "Bagi had dua hala, pastikan kedua-dua arah menghampiri nilai yang sama.",
  ],
  leftLimit: "had kiri",
  rightLimit: "had kanan",
  answer: "Hasil",
};

const ja: T = {
  title: "代数関数の極限の考え方と性質",
  subtitle: "アニメーション数学書 · 高校 · 関数の極限",
  greeting: "こんにちは、Numatikの仲間たち！",
  contextTitle: "極限を学ぶと何に役立つ？",
  contextBody: "極限を使うと、状況が少しずつ変化するときに量が近づく値を考えられます。点の近くでのグラフの様子を読み取るほか、変化率や運動、科学的なモデルを学ぶ土台にもなります。",
  goalsTitle: "学習後にできること",
  goals: ["関数の値・表・グラフから極限を読み取る。", "点での関数値と近づく値を区別する。", "極限の直感的な定義と形式的な定義を述べる。", "極限の性質を使って代数関数の極限を求める。"],
  sectionIntuitive: "7.1 代数関数の極限を直感的に捉える",
  functionKinds: "7.1.1 代数関数",
  functionIntro: "さまざまな代数関数について極限を考えられます。よく使う形は次の三つです。",
  polynomial: "多項式：0以上の整数乗の項の和。例：",
  rational: "有理関数：二つの多項式の比（分母は0ではない）。例：",
  radical: "無理関数：変数が根号の中にある関数。例：",
  functionNote: "多項式の極限は直接代入で求められます。有理関数や根号を含む関数では、代入した式が定義されるか先に確認します。",
  example: "例",
  question: "問題",
  solution: "解き方",
  example1Lead: "目標の点の近くで関数値を調べます。",
  tableX: "x",
  tableF: "f(x)",
  example1Tail: "xが左右から4に近づくと、関数値は8に近づきます。f(4)は定義されませんが、極限は存在します。",
  example2Lead: "多項式では直接代入できます。",
  example3Lead: "表とグラフの両方から近づく値を確かめられます。",
  example4Lead: "この関数はx=1で定義されませんが、式を簡単にすると近くでの様子が分かります。",
  example4Tail: "x=1では関数は定義されませんが、左右からの値は2に近づきます。",
  intuitiveDefinition: "7.1.2 点における関数の極限を直感的に捉える",
  intuitiveText: "xがaに近づくときf(x)がLに近づくとは、aの左右からxを十分近く選ぶことで、f(x)をLにいくらでも近づけられることです。f(a)の値は極限を決めません。",
  interactiveTitle: "グラフを操作：穴に近づく",
  interactiveText: "グラフはx≠1でf(x)=x+1を表します。左右を選び、スライダーを動かすか再生ボタンを押して、xが1に近づくと関数値が2に近づく様子を見ましょう。",
  left: "左から",
  right: "右から",
  play: "再生",
  pause: "一時停止",
  slider: "xと1の距離",
  liveValue: "現在の値",
  graphDescription: "y=x+1のグラフ。座標(1,2)は白丸で、動く点がそこへ近づいています。",
  example5Lead: "点での関数値と片側極限は別の考え方です。",
  example5Tail: "x=2では関数値は定義されません。",
  example6Lead: "xが右から0に近づくと、1/xは限りなく大きくなります。",
  example7Lead: "0/0は極限の答えではありません。因数分解して簡単にします。",
  epsilonTitle: "極限の形式的な定義",
  epsilonText: "xがaに近づくときf(x)がLに近づくとは、xをaからδより近く（ただしx≠a）にすれば、f(x)をLからεより近くできることです。",
  epsilonFormalLabel: "ε–δによる定義",
  epsilonCaption: "横の帯はLからε、縦の帯はaからδの範囲です。a以外の縦帯内のxに対し、グラフは横帯に入ります。",
  example8Lead: "ε–δの定義を使って次の極限を証明します。",
  example9Lead: "一次関数では、極限との差を|x−a|の定数倍で表せます。",
  example10Lead: "分子を因数分解してから、εに応じてδを選びます。",
  sectionOperations: "7.2 極限の演算法則",
  operationsIntro: "同じ点での極限が存在するとき、次の定理に従って演算の極限を求められます。",
  theoremTitle: "7.2.1 極限の基本定理",
  theoremLead: "xがaに近づくときlim f(x)=A、lim g(x)=Bとし、kを定数とします。このとき：",
  limitConditions: "商ではB≠0が必要です。偶数乗根ではAが0以上である必要があります。",
  proofBasicsTitle: "二つの基本性質",
  constantProofText: "定数関数は常にkです。kとの差は0なので、任意の正のδで条件を満たします。",
  identityProofText: "恒等関数ではf(x)とaの距離はxとaの距離に等しくなります。δ=εと選びます。",
  lawConstant: "定数の極限",
  lawIdentity: "恒等関数",
  lawSum: "和と差",
  lawProduct: "積",
  lawQuotient: "商（B≠0）",
  lawPower: "正の整数乗",
  lawRoot: "n乗根。nが偶数なら根号内は0以上。",
  proofTitle: "和の法則が成り立つ理由",
  proofText: "ε>0とします。f(x)がAに、g(x)がBに近づくので、それぞれの差をε/2未満にするδ₁、δ₂を選べます。小さい方のδを選ぶと、三角不等式から和の差はε未満になります。",
  proofConclusion: "したがって、和の極限は極限の和です。",
  example11Lead: "複数の極限法則を順に使います。",
  example12Lead: "代入後に式が定義される場合は直接代入できます。0/0では先に簡単にし、分母が0で分子が0でない場合は近づく側を調べます。",
  memoTitle: "覚えておこう！",
  memoText: "0/0は極限の答えではなく、因数分解などでさらに調べる合図です。0で割ることは定義されません。",
  example13Lead: "区分関数では、近づく側に対応する式を使います。",
  example14Lead: "左右の極限が一致すれば、点で関数が定義されなくても両側極限は存在します。",
  example15Lead: "f(x)の極限が9、g(x)の極限が4とします。次の極限を求めましょう。",
  summaryTitle: "学習のまとめ",
  summary: "極限は点での関数値ではなく、近づく値を表します。表やグラフで様子を捉え、ε–δで正確に定義します。条件に注意すれば和・差・積・商・べき・根の極限を法則で計算できます。",
  practiceTitle: "最後のチャレンジ",
  easy: "基本",
  medium: "標準",
  hard: "発展",
  reveal: "解説を見る",
  hide: "解説を閉じる",
  practice1: "直接代入して極限を求めましょう。",
  practice2: "分子を因数分解して極限を求めましょう。",
  practice3: "ε–δの定義で証明しましょう。",
  tipTitle: "極限のコツ",
  tips: [
    "まず直接代入を試します。演算が定義されるときに使えます。",
    "0/0が出てもそこで終わりません。因数分解などで簡単にします。",
    "分子は0でないのに分母が0へ近づくときは、左右の符号を調べます。",
    "両側極限では、左右から同じ値に近づくか確かめます。",
  ],
  leftLimit: "左極限",
  rightLimit: "右極限",
  answer: "答え",
};

const zhCN: T = {
  title: "代数函数极限的概念与性质",
  subtitle: "数学动画书 · 高中 · 函数极限",
  greeting: "嗨，Numatik伙伴们！",
  contextTitle: "学习极限有什么用？",
  contextBody: "极限帮助我们理解一个量在条件逐渐变化时所趋近的值。它能帮助我们观察图像在某点附近的变化，也是学习变化率、运动和科学模型的基础。",
  goalsTitle: "学完后，你将能够",
  goals: ["从函数值、表格和图像理解极限。", "区分函数在某点的值与它趋近的值。", "用直观和形式化方式表述极限定义。", "使用极限运算法则计算代数函数的极限。"],
  sectionIntuitive: "7.1 直观理解代数函数的极限",
  functionKinds: "7.1.1 代数函数",
  functionIntro: "可以研究各种代数函数的极限，常见形式有：",
  polynomial: "多项式：非负整数次幂项的和，例如",
  rational: "有理函数：两个多项式的比，且分母不为零，例如",
  radical: "无理函数：变量出现在根号内，例如",
  functionNote: "多项式的极限可以直接代入。对于有理函数或含根式的函数，应先检查代入后表达式是否有定义。",
  example: "例",
  question: "问题",
  solution: "解答",
  example1Lead: "观察目标点附近的函数值。",
  tableX: "x",
  tableF: "f(x)",
  example1Tail: "当x从两侧趋近4时，函数值趋近8。f(4)没有定义，但极限仍然存在。",
  example2Lead: "多项式可以直接代入。",
  example3Lead: "表格和图像都能显示函数趋近的值。",
  example4Lead: "该函数在x=1处没有定义，但化简后可以看出附近的变化。",
  example4Tail: "x=1处函数无定义，但两侧的函数值仍趋近2。",
  intuitiveDefinition: "7.1.2 直观理解某一点处的函数极限",
  intuitiveText: "当x从左右两侧充分接近a时，f(x)可以任意接近L，就称x趋近a时f(x)的极限为L。极限不由f(a)的值决定。",
  interactiveTitle: "探索图像：趋近空点",
  interactiveText: "图像表示x≠1时f(x)=x+1。选择趋近方向，再拖动滑块或点击播放，观察x趋近1时函数值趋近2。",
  left: "从左侧",
  right: "从右侧",
  play: "播放",
  pause: "暂停",
  slider: "x与1的距离",
  liveValue: "当前值",
  graphDescription: "y等于x加1的图像，在坐标一、二处有空心点，移动点正趋近该位置。",
  example5Lead: "函数在某点的值与单侧极限是不同的概念。",
  example5Tail: "当x=2时，函数值无定义。",
  example6Lead: "当x从右侧趋近0时，1除以x会无限增大。",
  example7Lead: "0/0不是极限值；先因式分解并化简。",
  epsilonTitle: "极限的形式化定义",
  epsilonText: "x趋近a时f(x)趋近L，表示只要让x与a的距离小于δ（且x≠a），就能让f(x)与L的距离小于ε。",
  epsilonFormalLabel: "ε–δ定义",
  epsilonCaption: "水平带与L相距ε，竖直带与a相距δ。竖直带内除a以外的x对应的图像都在水平带内。",
  example8Lead: "用ε–δ定义证明以下极限。",
  example9Lead: "对于一次函数，与极限值的差是|x−a|的倍数。",
  example10Lead: "先分解分子，再根据ε选择δ。",
  sectionOperations: "7.2 用极限运算理解代数函数极限",
  operationsIntro: "若同一点处的极限存在，可以用以下定理计算运算后的极限。",
  theoremTitle: "7.2.1 极限基本定理",
  theoremLead: "设x趋近a时lim f(x)=A、lim g(x)=B，且k为常数，则：",
  limitConditions: "商要求B≠0；偶次根要求A非负。",
  proofBasicsTitle: "两个基本性质",
  constantProofText: "常函数始终等于k，与k的距离为0，因此任意正δ都满足条件。",
  identityProofText: "恒等函数中f(x)与a的距离等于x与a的距离，取δ=ε即可。",
  lawConstant: "常数的极限",
  lawIdentity: "恒等函数",
  lawSum: "和与差",
  lawProduct: "乘积",
  lawQuotient: "商（B≠0）",
  lawPower: "正整数次幂",
  lawRoot: "n次根；n为偶数时，被开方数必须非负。",
  proofTitle: "为什么和法则成立？",
  proofText: "取ε>0。由于f(x)趋近A、g(x)趋近B，可以选取δ₁和δ₂，使各自的差小于ε/2。取较小的δ，再由三角不等式可知差的和小于ε。",
  proofConclusion: "因此，和的极限等于极限的和。",
  example11Lead: "依次使用多个极限法则。",
  example12Lead: "代入结果有定义时可直接代入。若出现0/0，应先化简；若分母为0而分子不为0，则要检查趋近方向。",
  memoTitle: "请记住！",
  memoText: "0/0不是极限答案，而是需要进一步研究的信号，例如进行因式分解。除以0没有定义。",
  example13Lead: "分段函数要根据趋近方向选择对应的表达式。",
  example14Lead: "左右极限相同时，双侧极限存在，即使函数在该点没有定义。",
  example15Lead: "已知f(x)的极限为9，g(x)的极限为4。求以下组合极限。",
  summaryTitle: "学习回顾",
  summary: "极限描述趋近的值，不一定是函数在该点的值。表格和图像展示趋近过程，ε–δ给出精确定义。满足条件时，可以用法则计算和、差、积、商、幂和根的极限。",
  practiceTitle: "最后挑战",
  easy: "简单",
  medium: "中等",
  hard: "困难",
  reveal: "查看解答",
  hide: "收起解答",
  practice1: "直接代入计算这个极限。",
  practice2: "因式分解分子后计算极限。",
  practice3: "用ε–δ定义证明。",
  tipTitle: "极限小技巧",
  tips: [
    "先尝试直接代入；当运算有定义时可以使用。",
    "出现0/0时不要停下，先因式分解或化简。",
    "分子不为0而分母趋近0时，检查左右两侧的符号。",
    "双侧极限要求左右两侧趋近同一个值。",
  ],
  leftLimit: "左极限",
  rightLimit: "右极限",
  answer: "结果",
};

const ru: T = {
  title: "Понятие и свойства пределов алгебраических функций",
  subtitle: "Анимированный учебник математики · Старшая школа · Пределы",
  greeting: "Привет, друзья Numatik!",
  contextTitle: "Зачем изучать пределы?",
  contextBody: "Предел помогает понять, к какому значению приближается величина при постепенном изменении условий. Это помогает исследовать график около точки и служит основой для изучения скорости изменения, движения и научных моделей.",
  goalsTitle: "После изучения вы сможете",
  goals: ["Находить предел по значениям функции, таблице и графику.", "Отличать значение функции в точке от значения, к которому она стремится.", "Формулировать интуитивное и строгое определения предела.", "Применять свойства пределов для алгебраических функций."],
  sectionIntuitive: "7.1 Интуитивное понятие предела алгебраической функции",
  functionKinds: "7.1.1 Алгебраические функции",
  functionIntro: "Пределы можно изучать для разных алгебраических функций. Часто встречаются три вида:",
  polynomial: "Многочлен: сумма членов с неотрицательными целыми степенями, например",
  rational: "Рациональная функция: отношение многочленов при ненулевом знаменателе, например",
  radical: "Иррациональная функция: переменная находится под знаком корня, например",
  functionNote: "Предел многочлена находится прямой подстановкой. Для рациональных функций и выражений с корнем сначала проверьте, определено ли значение после подстановки.",
  example: "Пример",
  question: "Задание",
  solution: "Решение",
  example1Lead: "Рассмотрим значения функции около нужной точки.",
  tableX: "x",
  tableF: "f(x)",
  example1Tail: "При приближении x к 4 с обеих сторон значения функции стремятся к 8. Значение f(4) не определено, но предел существует.",
  example2Lead: "Для многочлена подходит прямая подстановка.",
  example3Lead: "Таблица и график показывают значение, к которому стремится функция.",
  example4Lead: "Функция не определена при x=1, но упрощение показывает её поведение рядом с этой точкой.",
  example4Tail: "При x=1 функция не определена, но значения с обеих сторон стремятся к 2.",
  intuitiveDefinition: "7.1.2 Интуитивное понятие предела в точке",
  intuitiveText: "Предел f(x) при x, стремящемся к a, равен L, если значения f(x) можно сделать сколь угодно близкими к L, выбрав x достаточно близким к a с обеих сторон. Значение f(a) не определяет этот предел.",
  interactiveTitle: "Исследуйте график: приближение к выколотой точке",
  interactiveText: "График показывает f(x)=x+1 при x≠1. Выберите сторону, затем передвиньте ползунок или нажмите «Пуск», чтобы увидеть, как значения функции стремятся к 2 при x→1.",
  left: "Слева",
  right: "Справа",
  play: "Пуск",
  pause: "Пауза",
  slider: "Расстояние от x до 1",
  liveValue: "Текущее значение",
  graphDescription: "График y=x+1 с выколотой точкой в координатах один, два и движущейся точкой, которая к ней приближается.",
  example5Lead: "Значение функции в точке и односторонний предел — разные понятия.",
  example5Tail: "При x=2 значение функции не определено.",
  example6Lead: "При приближении x к нулю справа величина 1/x неограниченно возрастает.",
  example7Lead: "Форма 0/0 не является значением предела; сначала разложите и упростите выражение.",
  epsilonTitle: "Строгое определение предела",
  epsilonText: "Утверждение, что f(x) стремится к L при x→a, означает: можно добиться расстояния от f(x) до L меньше ε, если расстояние от x до a меньше δ, при x≠a.",
  epsilonFormalLabel: "Определение ε–δ",
  epsilonCaption: "Горизонтальная полоса находится на расстоянии ε от L, вертикальная — на расстоянии δ от a. Для всех x в вертикальной полосе, кроме a, график лежит в горизонтальной полосе.",
  example8Lead: "Докажите предел по определению ε–δ.",
  example9Lead: "Для линейной функции разность со значением предела пропорциональна |x−a|.",
  example10Lead: "Сначала разложите числитель на множители, затем выберите δ через ε.",
  sectionOperations: "7.2 Алгебраические пределы и операции над ними",
  operationsIntro: "Если пределы в одной точке существуют, пределы операций вычисляются по следующим теоремам.",
  theoremTitle: "7.2.1 Основная теорема о пределах",
  theoremLead: "Пусть при x→a пределы f(x) и g(x) равны A и B, а k — константа. Тогда:",
  limitConditions: "Для частного требуется B≠0; для корня чётной степени необходимо A≥0.",
  proofBasicsTitle: "Два основных свойства",
  constantProofText: "Постоянная функция всегда равна k; расстояние до k равно нулю, поэтому подходит любое δ>0.",
  identityProofText: "Для тождественной функции расстояние от f(x) до a равно расстоянию от x до a. Выберем δ=ε.",
  lawConstant: "Предел константы",
  lawIdentity: "Тождественная функция",
  lawSum: "Сумма и разность",
  lawProduct: "Произведение",
  lawQuotient: "Частное, если B≠0",
  lawPower: "Положительная целая степень",
  lawRoot: "Корень n-й степени; при чётном n подкоренное выражение неотрицательно.",
  proofTitle: "Почему работает правило суммы?",
  proofText: "Возьмём ε>0. Так как f(x) стремится к A, а g(x) — к B, выберем δ₁ и δ₂, чтобы каждая разность была меньше ε/2. Возьмём меньшее δ; неравенство треугольника даёт сумму разностей меньше ε.",
  proofConclusion: "Следовательно, предел суммы равен сумме пределов.",
  example11Lead: "Последовательно применим несколько свойств пределов.",
  example12Lead: "Прямая подстановка подходит, если результат определён. При неопределённости 0/0 сначала упростите выражение; если знаменатель равен нулю, а числитель нет, исследуйте сторону приближения.",
  memoTitle: "Запомните!",
  memoText: "Форма 0/0 — не ответ, а знак, что нужно продолжить исследование, например разложить выражение на множители. Деление на ноль не определено.",
  example13Lead: "Для кусочной функции выбирайте формулу по направлению приближения.",
  example14Lead: "Двусторонний предел существует, если левый и правый пределы равны, даже когда функция в точке не определена.",
  example15Lead: "Известно, что пределы f(x) и g(x) равны 9 и 4. Найдите следующие пределы выражений.",
  summaryTitle: "Итоги занятия",
  summary: "Предел описывает значение, к которому стремится функция, а не обязательно её значение в самой точке. Таблицы и графики показывают приближение, определение ε–δ задаёт его точно. При выполнении условий свойства позволяют находить пределы суммы, разности, произведения, частного, степени и корня.",
  practiceTitle: "Финальное задание",
  easy: "Лёгкий",
  medium: "Средний",
  hard: "Сложный",
  reveal: "Показать решение",
  hide: "Скрыть решение",
  practice1: "Найдите предел прямой подстановкой.",
  practice2: "Найдите предел, разложив числитель на множители.",
  practice3: "Докажите по определению ε–δ.",
  tipTitle: "Советы и приёмы",
  tips: [
    "Сначала попробуйте прямую подстановку: она подходит, если выражение определено.",
    "Если получилось 0/0, не останавливайтесь: разложите выражение или упростите его.",
    "Если числитель не равен нулю, а знаменатель стремится к нулю, проверьте знаки с обеих сторон.",
    "Для двустороннего предела значения слева и справа должны стремиться к одному числу.",
  ],
  leftLimit: "левый предел",
  rightLimit: "правый предел",
  answer: "Результат",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const formatMathNumber = (value: number, language: Language) =>
  new Intl.NumberFormat(language, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    .format(value)
    .replace(/\u00a0|\u202f/g, "\\,")
    .replace(",", "{,}");

const Panel = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <section className={`rounded-3xl border border-white/10 bg-slate-950/75 p-5 shadow-xl shadow-black/15 backdrop-blur sm:p-7 ${className}`}>
    {children}
  </section>
);

const Formula = ({ math, className = "" }: { math: string; className?: string }) => (
  <div className={`overflow-x-auto rounded-2xl border border-cyan-200/15 bg-[#071326]/90 px-3 py-3 text-center text-cyan-50 sm:px-5 ${className}`}>
    <BlockMath math={math} />
  </div>
);

const ExampleCard = ({
  number,
  part,
  lead,
  question,
  solution,
  formula,
  children,
}: {
  number: number;
  part?: string;
  lead: string;
  question: string;
  solution: string;
  formula: string;
  children: string;
}) => (
  <article className="rounded-2xl border border-orange-200/15 bg-gradient-to-br from-orange-300/[.07] to-fuchsia-400/[.04] p-4 sm:p-5">
    <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-300/10 px-3 py-1 text-xs font-black uppercase tracking-wider text-orange-200">
      <Sparkles className="h-3.5 w-3.5" /> {number}{part ?? ""}. {lead}
    </p>
    <p className="mb-2 text-xs font-bold uppercase tracking-widest text-cyan-200/65">{question}</p>
    <Formula math={formula} />
    <p className="mb-2 mt-4 text-xs font-bold uppercase tracking-widest text-emerald-200/70">{solution}</p>
    <div className="overflow-x-auto rounded-xl bg-slate-950/70 px-3 py-2 text-slate-100"><BlockMath math={children} /></div>
  </article>
);

const LimitGraph = ({
  t,
  x,
  language,
}: {
  t: T;
  x: number;
  language: Language;
}) => {
  const y = x + 1;
  const px = 72 + x * 178;
  const py = 231 - y * 62;
  return (
    <svg viewBox="0 0 460 290" role="img" aria-label={t.graphDescription} className="mx-auto block h-auto w-full max-w-xl">
      <defs>
        <pattern id="limit-grid" width="36" height="31" patternUnits="userSpaceOnUse">
          <path d="M36 0H0V31" fill="none" stroke="#64748b" strokeOpacity=".24" strokeWidth="1" />
        </pattern>
        <linearGradient id="limit-line" x1="0" x2="1">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#c084fc" />
        </linearGradient>
      </defs>
      <rect x="45" y="23" width="370" height="219" rx="16" fill="url(#limit-grid)" />
      <line x1="58" y1="231" x2="423" y2="231" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="72" y1="250" x2="72" y2="35" stroke="#cbd5e1" strokeWidth="1.5" />
      <path d="M72 169L250 107" fill="none" stroke="url(#limit-line)" strokeWidth="5" strokeLinecap="round" />
      <path d="M250 107L428 45" fill="none" stroke="url(#limit-line)" strokeWidth="5" strokeLinecap="round" />
      <line x1="250" y1="107" x2="250" y2="231" stroke="#fbbf24" strokeOpacity=".55" strokeDasharray="5 6" />
      <line x1="72" y1="107" x2="250" y2="107" stroke="#fbbf24" strokeOpacity=".45" strokeDasharray="5 6" />
      <circle cx="250" cy="107" r="8" fill="#071326" stroke="#fde68a" strokeWidth="3" />
      <circle cx={px} cy={py} r="7" fill="#fb7185" stroke="white" strokeWidth="2" />
      <text x="417" y="254" fill="#cbd5e1" fontSize="14" fontWeight="700">x</text>
      <text x="57" y="38" fill="#cbd5e1" fontSize="14" fontWeight="700">y</text>
      <text x="243" y="255" fill="#fde68a" fontSize="13">a=1</text>
      <text x="260" y="99" fill="#fde68a" fontSize="13">L=2</text>
      <text x="61" y="252" fill="#94a3b8" fontSize="11">0</text>
      <text x="420" y="273" fill="#94a3b8" fontSize="11" textAnchor="end">{new Intl.NumberFormat(language).format(x)} → 1</text>
    </svg>
  );
};

const EpsilonDeltaDiagram = ({ caption }: { caption: string }) => (
  <svg viewBox="0 0 480 280" role="img" aria-label={caption} className="mx-auto block h-auto w-full max-w-xl">
    <defs>
      <pattern id="epsilon-grid" width="38" height="34" patternUnits="userSpaceOnUse">
        <path d="M38 0H0V34" fill="none" stroke="#64748b" strokeOpacity=".2" strokeWidth="1" />
      </pattern>
    </defs>
    <rect x="52" y="24" width="385" height="211" rx="14" fill="url(#epsilon-grid)" />
    <line x1="71" y1="217" x2="425" y2="217" stroke="#cbd5e1" strokeWidth="1.5" />
    <line x1="245" y1="246" x2="245" y2="38" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="172" y="75" width="146" height="96" rx="7" fill="#22d3ee" fillOpacity=".08" stroke="#22d3ee" strokeOpacity=".7" strokeDasharray="5 5" />
    <rect x="105" y="103" width="280" height="40" rx="7" fill="#c084fc" fillOpacity=".1" stroke="#c084fc" strokeOpacity=".8" strokeDasharray="5 5" />
    <path d="M121 190L365 57" fill="none" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
    <circle cx="245" cy="122" r="5" fill="#fb7185" stroke="white" strokeWidth="1.5" />
    <text x="191" y="67" fill="#67e8f9" fontSize="14" fontWeight="700">2δ</text>
    <text x="393" y="128" fill="#d8b4fe" fontSize="14" fontWeight="700">2ε</text>
    <text x="255" y="235" fill="#cbd5e1" fontSize="13">a</text>
    <text x="251" y="116" fill="#fda4af" fontSize="13">L</text>
  </svg>
);

const SmaKonsepSifatLimitAljabarPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [side, setSide] = useState<-1 | 1>(-1);
  const [gap, setGap] = useState(0.58);
  const [playing, setPlaying] = useState(false);
  const [revealed, setRevealed] = useState<number[]>([]);
  const x = 1 + side * gap;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setGap((current) => {
        if (current <= 0.035) {
          setPlaying(false);
          return 0.58;
        }
        return Math.max(0.02, current * 0.76);
      });
    }, 420);
    return () => window.clearInterval(timer);
  }, [playing]);

  const toggleReveal = (index: number) => {
    playPopSound();
    setRevealed((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  };
  const selectSide = (nextSide: -1 | 1) => {
    setSide(nextSide);
    setGap(0.58);
    setPlaying(false);
    playPopSound();
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/limit-fungsi" />
      <main className="relative z-10 mx-auto w-full max-w-5xl space-y-6 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
        <header className="relative overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-gradient-to-br from-cyan-950 via-indigo-950 to-fuchsia-950 px-5 py-8 shadow-2xl shadow-cyan-950/30 sm:px-9 sm:py-11">
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border border-cyan-200/10" />
          <div className="relative">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-100/20 bg-cyan-100/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">
              <BookOpen className="h-3.5 w-3.5" /> {t.subtitle}
            </div>
            <h1 className="max-w-3xl font-display text-3xl font-black leading-tight text-white sm:text-5xl">{t.title}</h1>
            <p className="mt-5 max-w-3xl text-lg font-bold text-amber-200">{t.greeting}</p>
            <div className="mt-4 max-w-3xl rounded-2xl border border-amber-200/15 bg-amber-200/[.07] p-4 text-sm leading-7 text-slate-200">
              <h2 className="mb-1 font-bold text-amber-100">{t.contextTitle}</h2>
              <p>{t.contextBody}</p>
            </div>
            <div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-100/70">
              <Sparkles className="h-4 w-4 text-fuchsia-300" /> {t.goalsTitle}
            </div>
            <ul className="mt-2 grid gap-2 text-sm text-slate-200 sm:grid-cols-2">
              {t.goals.map((goal) => <li key={goal} className="rounded-xl border border-white/10 bg-white/[.04] px-3 py-2">{goal}</li>)}
            </ul>
          </div>
        </header>

        <Panel>
          <h2 className="mb-5 font-display text-2xl font-black text-cyan-100">{t.sectionIntuitive}</h2>
          <h3 className="mb-2 text-lg font-bold text-violet-200">{t.functionKinds}</h3>
          <p className="mb-4 text-sm leading-7 text-slate-300">{t.functionIntro}</p>
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-cyan-300/15 bg-cyan-300/[.06] p-4"><p className="mb-2 text-sm text-cyan-100">{t.polynomial}</p><BlockMath math={String.raw`\begin{aligned}
f_1(x)&=a_1x+a_0\\
f_2(x)&=a_2x^2+a_1x+a_0\\
f_3(x)&=a_3x^3+a_2x^2+a_1x+a_0\\
p_n(x)&=a_nx^n+\cdots+a_1x+a_0
\end{aligned}`} /></div>
            <div className="rounded-2xl border border-violet-300/15 bg-violet-300/[.06] p-4"><p className="mb-2 text-sm text-violet-100">{t.rational}</p><BlockMath math="r(x)=\frac{p(x)}{q(x)},\quad q(x)\ne0" /></div>
            <div className="rounded-2xl border border-pink-300/15 bg-pink-300/[.06] p-4"><p className="mb-2 text-sm text-pink-100">{t.radical}</p><BlockMath math="h(x)=\sqrt{x+5}" /></div>
          </div>
          <p className="mt-4 rounded-xl border border-yellow-200/15 bg-yellow-200/[.06] p-4 text-sm leading-7 text-yellow-50/85">{t.functionNote}</p>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <ExampleCard number={1} lead={t.example1Lead} question={t.question} solution={t.solution} formula="\lim_{x\to4}\frac{x^2-16}{x-4}">
              {String.raw`\lim_{x\to4}\frac{x^2-16}{x-4}
=\lim_{x\to4}(x+4)=8`}
            </ExampleCard>
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <table className="w-full min-w-[250px] border-collapse text-center text-sm">
                <thead><tr className="text-cyan-100"><th className="border-b border-white/15 p-2">{t.tableX}</th><th className="border-b border-white/15 p-2">{t.tableF}</th></tr></thead>
                <tbody className="text-slate-200">
                  {[[3.9, 7.9], [3.99, 7.99], [4.01, 8.01], [4.1, 8.1]].map(([a, b]) => <tr key={a}><td className="border-b border-white/5 p-2">{new Intl.NumberFormat(language, { maximumFractionDigits: 2 }).format(a)}</td><td className="border-b border-white/5 p-2">{new Intl.NumberFormat(language, { maximumFractionDigits: 2 }).format(b)}</td></tr>)}
                </tbody>
              </table>
              <p className="mt-3 text-sm leading-6 text-slate-300">{t.example1Tail}</p>
            </div>
            <ExampleCard number={2} lead={t.example2Lead} question={t.question} solution={t.solution} formula="f(x)=x^2+3x+1">
              {String.raw`\begin{aligned}
f(-1)&=1-3+1=-1\\
f(0)&=1\\
f(1)&=1+3+1=5
\end{aligned}`}
            </ExampleCard>
            <ExampleCard number={3} lead={t.example3Lead} question={t.question} solution={t.solution} formula="\lim_{x\to3}(2x+3)">
              {String.raw`\begin{aligned}
x=3-\frac1{10},\;3-\frac1{100},\;3,\;3+\frac1{100},\;3+\frac1{10}\\
f(x)=9-\frac2{10},\;9-\frac2{100},\;9,\;9+\frac2{100},\;9+\frac2{10}\\
\therefore\lim_{x\to3}(2x+3)=9
\end{aligned}`}
            </ExampleCard>
          </div>

          <div className="mt-6 rounded-2xl border border-fuchsia-200/15 bg-fuchsia-300/[.05] p-4 sm:p-6">
            <div className="grid items-center gap-4 md:grid-cols-[.8fr_1.2fr]">
              <div>
                <h3 className="font-display text-xl font-black text-fuchsia-100">{t.interactiveTitle}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{t.interactiveText}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button type="button" onClick={() => selectSide(-1)} aria-pressed={side === -1} className={`rounded-xl px-3 py-2 text-sm font-bold transition ${side === -1 ? "bg-cyan-300 text-slate-950" : "border border-white/15 bg-white/5 text-white"}`}><ArrowLeft className="mr-1 inline h-4 w-4" />{t.left}</button>
                  <button type="button" onClick={() => selectSide(1)} aria-pressed={side === 1} className={`rounded-xl px-3 py-2 text-sm font-bold transition ${side === 1 ? "bg-violet-300 text-slate-950" : "border border-white/15 bg-white/5 text-white"}`}><ArrowRight className="mr-1 inline h-4 w-4" />{t.right}</button>
                  <button type="button" onClick={() => { setPlaying((current) => !current); playPopSound(); }} className="rounded-xl border border-amber-200/20 bg-amber-200/10 px-3 py-2 text-sm font-bold text-amber-100">
                    {playing ? <Pause className="mr-1 inline h-4 w-4" /> : <Play className="mr-1 inline h-4 w-4" />}{playing ? t.pause : t.play}
                  </button>
                </div>
                <label className="mt-5 block text-xs font-bold text-slate-300" htmlFor="limit-gap">{t.slider}</label>
                <input id="limit-gap" aria-label={t.slider} className="mt-2 w-full accent-fuchsia-300" type="range" min="2" max="80" value={Math.round(gap * 100)} onChange={(event) => { setPlaying(false); setGap(Number(event.target.value) / 100); }} />
                <p className="mt-2 text-xs text-cyan-100/75">{t.liveValue}: <InlineMath math={`x=${formatMathNumber(x, language)},\\quad f(x)=${formatMathNumber(x + 1, language)}`} /></p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#071326]/80 p-2"><LimitGraph t={t} x={x} language={language} /></div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-cyan-200/15 bg-cyan-300/[.04] p-4">
              <h3 className="mb-2 font-bold text-cyan-100">{t.intuitiveDefinition}</h3>
              <p className="text-sm leading-7 text-slate-300">{t.intuitiveText}</p>
              <Formula math="\lim_{x\to a}f(x)=L" className="mt-3" />
            </div>
            <div className="space-y-3">
              <ExampleCard number={4} lead={t.example4Lead} question={t.question} solution={t.solution} formula="f(x)=\frac{x^2-1}{x-1},\quad x\ne1">
                {String.raw`\begin{aligned}
f(x)&=\frac{(x-1)(x+1)}{x-1}=x+1\\
\lim_{x\to1}f(x)&=2
\end{aligned}`}
              </ExampleCard>
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/70 p-3">
                <table className="w-full min-w-[220px] border-collapse text-center text-xs">
                  <thead><tr className="text-cyan-100"><th className="border-b border-white/15 p-2">{t.tableX}</th><th className="border-b border-white/15 p-2">{t.tableF}</th></tr></thead>
                  <tbody className="text-slate-200">
                    {([[1.25, 2.25], [1.1, 2.1], [1.01, 2.01], [1.001, 2.001], [1, null], [0.999, 1.999], [0.99, 1.99], [0.9, 1.9]] as [number, number | null][]).map(([nearX, nearY]) => (
                      <tr key={nearX}>
                        <td className="border-b border-white/5 p-1.5">{new Intl.NumberFormat(language, { maximumFractionDigits: 3 }).format(nearX)}</td>
                        <td className="border-b border-white/5 p-1.5">{nearY === null ? "—" : new Intl.NumberFormat(language, { maximumFractionDigits: 3 }).format(nearY)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-2 text-xs leading-5 text-slate-300">{t.example4Tail}</p>
              </div>
            </div>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <ExampleCard number={5} lead={t.example5Lead} question={t.question} solution={t.solution} formula="f(x)=\frac{x}{x-2}">
              {String.raw`x=2\Rightarrow x-2=0,\qquad
\lim_{x\to2^+}\frac{x}{x-2}=+\infty`}
            </ExampleCard>
            <p className="text-sm leading-6 text-slate-300">{t.example5Tail}</p>
            <ExampleCard number={6} lead={t.example6Lead} question={t.question} solution={t.solution} formula="\lim_{x\to0^+}\left(2+\frac1x\right)">
              {String.raw`\begin{array}{c|cccc}
x&1&\frac12&\frac1{10}&\frac1{100}\\
2+\frac1x&3&4&12&102
\end{array}
\qquad \lim_{x\to0^+}\left(2+\frac1x\right)=+\infty`}
            </ExampleCard>
          </div>
          <div className="mt-4">
            <ExampleCard number={7} lead={t.example7Lead} question={t.question} solution={t.solution} formula="\lim_{x\to3}\frac{x^2-9}{x-3}">
              {String.raw`\begin{aligned}
\frac{x^2-9}{x-3}&=\frac{(x-3)(x+3)}{x-3}=x+3\quad(x\ne3)\\
\therefore\lim_{x\to3}\frac{x^2-9}{x-3}&=6
\end{aligned}`}
            </ExampleCard>
          </div>
        </Panel>

        <Panel>
          <h2 className="font-display text-2xl font-black text-violet-100">{t.epsilonTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">{t.epsilonText}</p>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-violet-200">{t.epsilonFormalLabel}</p>
          <Formula math="\lim_{x\to a}f(x)=L\iff\forall\varepsilon>0\;\exists\delta>0:\;0<|x-a|<\delta\Rightarrow|f(x)-L|<\varepsilon" className="mt-2 border-violet-200/20 text-violet-50" />
          <div className="mt-4 grid items-center gap-4 lg:grid-cols-[1fr_.95fr]">
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4"><EpsilonDeltaDiagram caption={t.epsilonCaption} /></div>
            <p className="text-sm leading-7 text-slate-300">{t.epsilonCaption}</p>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <ExampleCard number={8} lead={t.example8Lead} question={t.question} solution={t.solution} formula="\lim_{x\to4}(3x-7)=5">
              {String.raw`\begin{aligned}
|(3x-7)-5|&=3|x-4|\\
\delta&=\frac{\varepsilon}{3}\\
0<|x-4|<\delta&\Rightarrow |(3x-7)-5|<3\delta=\varepsilon
\end{aligned}`}
            </ExampleCard>
            <ExampleCard number={9} lead={t.example9Lead} question={t.question} solution={t.solution} formula="\lim_{x\to a}(mx+b)=ma+b,\quad m\ne0">
              {String.raw`\begin{aligned}
|(mx+b)-(ma+b)|&=|m||x-a|\\
\delta&=\frac{\varepsilon}{|m|}\\
0<|x-a|<\delta&\Rightarrow |(mx+b)-(ma+b)|<\varepsilon
\end{aligned}`}
            </ExampleCard>
            <div className="lg:col-span-2">
              <ExampleCard number={10} lead={t.example10Lead} question={t.question} solution={t.solution} formula="\lim_{x\to2}\frac{2x^2-3x-2}{x-2}=5">
                {String.raw`\begin{aligned}
\frac{2x^2-3x-2}{x-2}&=2x+1\quad(x\ne2)\\
|(2x+1)-5|&=2|x-2|\\
\delta&=\frac{\varepsilon}{2}\\
0<|x-2|<\delta&\Rightarrow\left|\frac{2x^2-3x-2}{x-2}-5\right|<\varepsilon
\end{aligned}`}
              </ExampleCard>
            </div>
          </div>
        </Panel>

        <Panel>
          <h2 className="font-display text-2xl font-black text-emerald-100">{t.sectionOperations}</h2>
          <p className="mt-2 text-sm leading-7 text-slate-300">{t.operationsIntro}</p>
          <div className="mt-5 rounded-2xl border border-emerald-200/15 bg-emerald-300/[.04] p-4 sm:p-6">
            <h3 className="font-display text-xl font-black text-emerald-100">{t.theoremTitle}</h3>
            <p className="mt-2 text-sm text-slate-300">{t.theoremLead}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                [t.lawConstant, String.raw`\lim_{x\to a}k=k`],
                [t.lawIdentity, String.raw`\lim_{x\to a}x=a`],
                [t.lawSum, String.raw`\lim_{x\to a}(f(x)\pm g(x))=A\pm B`],
                [t.lawProduct, String.raw`\lim_{x\to a}(f(x)g(x))=AB`],
                [t.lawQuotient, String.raw`\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{A}{B}`],
                [t.lawPower, String.raw`\lim_{x\to a}[f(x)]^n=A^n,\quad n\in\mathbb{N}`],
                [t.lawRoot, String.raw`\lim_{x\to a}\sqrt[n]{f(x)}=\sqrt[n]{A}`],
              ].map(([label, formula]) => (
                <div key={label} className="rounded-xl border border-white/10 bg-slate-950/60 p-3">
                  <p className="text-xs font-bold text-emerald-100">{label}</p><BlockMath math={formula} />
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs leading-6 text-amber-100/75">{t.limitConditions}</p>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-2xl border border-cyan-200/15 bg-cyan-300/[.04] p-4">
              <h3 className="font-bold text-cyan-100">{t.proofBasicsTitle}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{t.constantProofText}</p>
              <Formula className="mt-2" math="\lim_{x\to a}k=k,\qquad |k-k|=0<\varepsilon" />
              <p className="mt-3 text-sm leading-6 text-slate-300">{t.identityProofText}</p>
              <Formula className="mt-2" math="\lim_{x\to a}x=a,\qquad \delta=\varepsilon" />
            </div>
            <div className="rounded-2xl border border-violet-200/15 bg-violet-300/[.05] p-4">
              <h3 className="font-bold text-violet-100">{t.proofTitle}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{t.proofText}</p>
              <Formula className="mt-3" math={String.raw`\begin{aligned}
|f(x)+g(x)-(A+B)|
&\le |f(x)-A|+|g(x)-B|\\
&<\frac{\varepsilon}{2}+\frac{\varepsilon}{2}
=\varepsilon
\end{aligned}`} />
              <p className="mt-2 text-sm font-semibold text-violet-100">{t.proofConclusion}</p>
            </div>
            <div className="rounded-2xl border border-orange-200/15 bg-orange-300/[.05] p-4">
              <h3 className="font-bold text-orange-100">{t.memoTitle}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{t.memoText}</p>
              <Formula math="\frac{0}{0},\qquad \frac{c}{0}\;(c\ne0)" className="mt-3 border-orange-200/15 text-orange-50" />
            </div>
          </div>

          <div className="mt-5">
            <p className="mb-3 text-sm leading-7 text-slate-300">{t.example11Lead}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <ExampleCard number={11} part="a" lead={t.example11Lead} question={t.question} solution={t.solution} formula="\lim_{x\to2}(3x+2)">
                {String.raw`3\lim_{x\to2}x+\lim_{x\to2}2=3(2)+2=8`}
              </ExampleCard>
              <ExampleCard number={11} part="b" lead={t.example11Lead} question={t.question} solution={t.solution} formula="\lim_{x\to3}(x^2+7x-5)">
                {String.raw`3^2+7(3)-5=9+21-5=25`}
              </ExampleCard>
              <ExampleCard number={11} part="c" lead={t.example11Lead} question={t.question} solution={t.solution} formula="\lim_{x\to0}(x+2)(x+1)">
                {String.raw`(0+2)(0+1)=2`}
              </ExampleCard>
              <ExampleCard number={11} part="d" lead={t.example11Lead} question={t.question} solution={t.solution} formula="\lim_{x\to1}(1-2x)^2">
                {String.raw`(1-2\cdot1)^2=(-1)^2=1`}
              </ExampleCard>
            </div>
          </div>
          <div className="mt-5">
            <p className="mb-3 text-sm leading-7 text-slate-300">{t.example12Lead}</p>
            <div className="grid gap-3 md:grid-cols-2">
              <ExampleCard number={12} part="a" lead={t.example12Lead} question={t.question} solution={t.solution} formula="\lim_{x\to-1}\frac{x^3-3x+7}{5x^2+9x+6}">
                {String.raw`\frac{-1+3+7}{5-9+6}=\frac92`}
              </ExampleCard>
              <ExampleCard number={12} part="b" lead={t.example12Lead} question={t.question} solution={t.solution} formula="\lim_{x\to3}\sqrt{x^2-3x+6}">
                {String.raw`\sqrt{9-9+6}=\sqrt6`}
              </ExampleCard>
              <ExampleCard number={12} part="c" lead={t.example12Lead} question={t.question} solution={t.solution} formula="\lim_{x\to2}\sqrt[3]{\frac{x^2+2x+3}{x^2+5}}">
                {String.raw`\sqrt[3]{\frac{4+4+3}{4+5}}=\sqrt[3]{\frac{11}{9}}`}
              </ExampleCard>
              <ExampleCard number={12} part="d" lead={t.example12Lead} question={t.question} solution={t.solution} formula="\lim_{x\to3}\frac{x^2+2x-15}{x-3}">
                {String.raw`\frac{(x+5)(x-3)}{x-3}=x+5\quad\Longrightarrow\quad 8`}
              </ExampleCard>
              <ExampleCard number={12} part="e" lead={t.example12Lead} question={t.question} solution={t.solution} formula="\lim_{x\to2}\frac{x^2+3x+2}{x+1}">
                {String.raw`\frac{4+6+2}{3}=4`}
              </ExampleCard>
              <ExampleCard number={12} part="f" lead={t.example12Lead} question={t.question} solution={t.solution} formula="\lim_{x\to2^+}\frac{x+3}{x-2}">
                {String.raw`x+3\to5>0,\quad x-2\to0^+\quad\Longrightarrow\quad+\infty`}
              </ExampleCard>
            </div>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <p className="text-xs font-semibold text-cyan-100/70">{t.leftLimit}: <InlineMath math="x\to4^-" /> · {t.rightLimit}: <InlineMath math="x\to4^+" /></p>
            <ExampleCard number={13} lead={t.example13Lead} question={t.question} solution={t.solution} formula={String.raw`f(x)=\begin{cases}x-3,&x<4\\5,&x\ge4\end{cases}`}>
              {String.raw`\lim_{x\to4^-}f(x)=4-3=1,\qquad
\lim_{x\to4^+}f(x)=5`}
            </ExampleCard>
            <ExampleCard number={14} lead={t.example14Lead} question={t.question} solution={t.solution} formula={String.raw`g(x)=\begin{cases}x+1,&x>0\\x^2+1,&x<0\end{cases}`}>
              {String.raw`\lim_{x\to0^-}g(x)=1,\quad
\lim_{x\to0^+}g(x)=1,\quad
\therefore\lim_{x\to0}g(x)=1`}
            </ExampleCard>
          </div>
          <div className="mt-4">
            <p className="mb-3 text-sm leading-7 text-slate-300">{t.example15Lead}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <ExampleCard number={15} part="a" lead={t.example15Lead} question={t.question} solution={t.solution} formula="\lim_{x\to a}(f(x)-g(x))">
                {String.raw`9-4=5`}
              </ExampleCard>
              <ExampleCard number={15} part="b" lead={t.example15Lead} question={t.question} solution={t.solution} formula="\lim_{x\to a}\frac{\sqrt{g(x)}}{\sqrt{f(x)}}">
                {String.raw`\frac{\sqrt4}{\sqrt9}=\frac23`}
              </ExampleCard>
              <ExampleCard number={15} part="c" lead={t.example15Lead} question={t.question} solution={t.solution} formula="\lim_{x\to a}\frac{f(x)-g(x)}{g(x)+1}">
                {String.raw`\frac{9-4}{4+1}=1`}
              </ExampleCard>
              <ExampleCard number={15} part="d" lead={t.example15Lead} question={t.question} solution={t.solution} formula="\lim_{x\to a}\left(2f(x)+\frac12g(x)\right)">
                {String.raw`2(9)+\frac12(4)=18+2=20`}
              </ExampleCard>
            </div>
          </div>
        </Panel>

        <Panel className="border-cyan-200/15">
          <h2 className="font-display text-2xl font-black text-cyan-100">{t.summaryTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">{t.summary}</p>
          <h2 className="mt-7 font-display text-2xl font-black text-amber-100">{t.practiceTitle}</h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {[
              { level: t.easy, prompt: t.practice1, formula: String.raw`\lim_{x\to2}(3x+1)`, answer: String.raw`3(2)+1=7` },
              { level: t.medium, prompt: t.practice2, formula: String.raw`\lim_{x\to3}\frac{x^2-9}{x-3}`, answer: String.raw`\frac{(x-3)(x+3)}{x-3}=x+3\quad\Longrightarrow\quad6` },
              { level: t.hard, prompt: t.practice3, formula: String.raw`\lim_{x\to2}(x^2+1)=5`, answer: String.raw`\begin{aligned}
|f(x)-5|&=|x-2||x+2|\\
|x-2|<1&\Rightarrow|x+2|<5\\
\delta&=\min\left(1,\frac{\varepsilon}{5}\right)\\
0<|x-2|<\delta&\Rightarrow |f(x)-5|<\varepsilon
\end{aligned}`}
            ].map((item, index) => {
              const isOpen = revealed.includes(index);
              return (
                <article key={item.level} className={`rounded-2xl border p-4 ${index === 0 ? "border-emerald-200/20 bg-emerald-300/[.06]" : index === 1 ? "border-amber-200/20 bg-amber-300/[.06]" : "border-rose-200/20 bg-rose-300/[.06]"}`}>
                  <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-black uppercase tracking-wider text-white">{item.level}</span>
                  <p className="mt-3 text-sm leading-6 text-slate-200">{item.prompt}</p>
                  <div className="mt-3 overflow-x-auto rounded-xl bg-slate-950/70 px-2 py-2"><BlockMath math={item.formula} /></div>
                  <button type="button" onClick={() => toggleReveal(index)} aria-expanded={isOpen} className="mt-3 w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-sm font-bold text-white hover:bg-white/15">
                    {isOpen ? t.hide : t.reveal} <ArrowDown className={`ml-1 inline h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && <div className="mt-3 rounded-xl border border-white/10 bg-slate-950/70 p-3 text-sm text-emerald-100"><p className="mb-1 font-bold">{t.answer}</p><BlockMath math={item.answer} /></div>}
                </article>
              );
            })}
          </div>
          <div className="mt-6 rounded-2xl border border-amber-200/20 bg-gradient-to-r from-amber-300/[.1] via-fuchsia-300/[.08] to-cyan-300/[.1] p-5">
            <h3 className="flex items-center gap-2 font-display text-lg font-black text-amber-100"><Lightbulb className="h-5 w-5" />{t.tipTitle}</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {t.tips.map((tip, index) => <li key={tip} className="rounded-xl border border-white/10 bg-slate-950/40 p-3 text-sm leading-6 text-slate-200"><span className="mr-2 font-black text-fuchsia-200">0{index + 1}</span>{tip}</li>)}
            </ul>
          </div>
        </Panel>
      </main>
    </div>
  );
};

export default SmaKonsepSifatLimitAljabarPage;
