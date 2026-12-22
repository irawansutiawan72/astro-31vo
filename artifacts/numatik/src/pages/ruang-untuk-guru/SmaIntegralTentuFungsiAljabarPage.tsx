import { useState } from "react";
import type { ReactNode } from "react";
import { BookOpen, Calculator, CheckCircle2, Lightbulb, Sparkles, Target } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

const id = {
  badge: "Ruang untuk Guru · SMA",
  title: "Integral Tertentu Fungsi Aljabar",
  subtitle: "Yuk, hubungkan antiturunan dengan batas integral untuk menghitung nilai integral secara tepat!",
  greeting: "Hai, Sobat Numatik! Integral tertentu membantu kita menghitung akumulasi suatu fungsi pada selang yang dipilih—bekal penting untuk memahami luas bertanda dan perubahan total.",
  definitionTitle: "10.3.1 Pengertian Dasar Integral Tertentu",
  definitionEyebrow: "Dari antiturunan ke nilai pada batas",
  definitionBody: "Misalkan f(x) kontinu pada interval [a,b], dan F(x) merupakan antiturunan f(x), sehingga F′(x)=f(x). Integral tertentu f dari a sampai b didefinisikan sebagai selisih nilai antiturunan pada batas atas dan batas bawah.",
  definitionFormulaLabel: "Definisi integral tertentu",
  definitionNote: "Nilai integral tertentu tidak lagi memuat konstanta + C, sebab konstanta yang sama akan saling menghapus saat F(b) dikurangi F(a).",
  propertiesTitle: "10.3.2 Sifat-Sifat Umum Integral Tentu",
  propertiesEyebrow: "Enam sifat penting",
  propertiesIntro: "Jika f(x) dan g(x) kontinu pada interval tertutup [a,b], integral tertentu memenuhi sifat-sifat berikut.",
  propertyLabels: [
    "Jika kedua batas sama, nilai integralnya nol.",
    "Menukar urutan batas mengubah tanda integral.",
    "Konstanta pengali dapat dikeluarkan dari integral.",
    "Integral penjumlahan fungsi dapat dipisah menjadi jumlah integral.",
    "Interval dapat dipecah di titik c yang berada di antara a dan b.",
    "Jika F(x) adalah integral akumulasi dari a sampai x, turunannya adalah f(x).",
  ],
  ex20Title: "Contoh 20 · Menghitung integral tertentu dengan sifat-sifatnya",
  ex20Intro: "Gunakan antiturunan dan sifat integral tentu untuk menghitung tiap integral berikut.",
  ex20A: "Pada fungsi x, gunakan antiturunan F(x)=x²/2. Nilai di batas atas dan bawah sama.",
  ex20B: "Pisahkan suku-sukunya dan gunakan antiturunan 2x²−2x³.",
  ex20C: "Pisahkan integral menjadi dua bagian. Untuk bagian kedua, gunakan u=x²+1 sehingga du=2x dx.",
  ex20Conclusion: "Jadi, ketiga nilai integral tertentu tersebut adalah:",
  ex21Title: "Contoh 21 · Memahami perhitungan integral tertentu fungsi aljabar",
  ex21Intro: "Evaluasi setiap integral dengan mencari antiturunan terlebih dahulu, kemudian masukkan batas atas dan batas bawah.",
  ex21A: "Antiturunan x³ adalah x⁴/4. Evaluasi pada 1 dan 3.",
  ex21B: "Integralkan x dan konstanta 4 secara terpisah, lalu evaluasi pada batas 1 dan 4.",
  ex22Title: "Contoh 22 · Memantapkan perhitungan integral tertentu fungsi aljabar",
  ex22Intro: "Hitung integral berikut dengan substitusi. Perhatikan bahwa batas integral juga dapat diubah menjadi batas u.",
  ex22Step1: "Ambil u=1−x², sehingga du=−2x dx atau x dx=−du/2.",
  ex22Step2: "Saat x=0, u=1; saat x=1, u=0. Ganti integran sekaligus batasnya.",
  ex22Step3: "Integralkan pangkat u, lalu evaluasi dari u=1 sampai u=0.",
  ex23Title: "Contoh 23 · Memahirkan perhitungan integral tertentu fungsi aljabar",
  ex23Intro: "Tentukan nilai integral berikut dengan substitusi yang mengubah penyebut menjadi variabel baru.",
  ex23Step1: "Misalkan u=x²+2x−4. Maka du=2(x+1)dx, sehingga (x+1)dx=du/2.",
  ex23Step2: "Ubah batas: saat x=0, u=−4; saat x=3, u=11. Integral berubah menjadi setengah integral u pangkat −3.",
  ex23Step3: "Gunakan antiturunan u pangkat −3, lalu masukkan batas −4 dan 11.",
  ex23Conclusion: "Nilai eksaknya adalah 105/7744, atau sekitar 0,01356.",
  ex23Check: "Karena penyebut tidak melewati nol pada interval asal, substitusi dan evaluasi batas ini sah.",
  interactiveTitle: "Animasi interaktif · geser batas integral",
  interactiveIntro: "Amati grafik y=x. Geser batas bawah a dan batas atas b untuk melihat bagaimana nilai integral berubah menurut F(b)−F(a). Daerah di bawah sumbu-x dihitung bernilai negatif.",
  lowerBoundLabel: "Batas bawah a",
  upperBoundLabel: "Batas atas b",
  chartAria: "Grafik garis y sama dengan x dengan daerah integral bertanda yang berubah saat batas digeser",
  chartTitle: "Grafik y=x dan daerah integral dari a sampai b",
  currentIntegral: "Nilai integral saat ini",
  challengeTitle: "Tiga tantangan untuk Sobat Numatik",
  challengeIntro: "Coba hitung sendiri dahulu, lalu buka pembahasan untuk memeriksa langkah dan jawaban.",
  easy: "Mudah",
  medium: "Sedang",
  hard: "Sulit",
  easyQuestion: "Hitung integral berikut.",
  easyHint: "Cari antiturunan x², lalu hitung F(2)−F(0).",
  easySolution: "\\int_0^2 x\\,dx=\\left[\\frac{x^2}{2}\\right]_0^2=2",
  mediumQuestion: "Hitung integral berikut.",
  mediumHint: "Gunakan antiturunan 2x−x² dan evaluasi pada −1 serta 2.",
  mediumSolution: "\\int_{-1}^{2}(2-2x)\\,dx=\\left[2x-x^2\\right]_{-1}^{2}=0-(-3)=3",
  hardQuestion: "Tentukan nilai integral dengan substitusi.",
  hardHint: "Pilih u=x²+1, ubah batas x=0 dan x=1 menjadi batas u, lalu integralkan u³.",
  hardSolution: "\\int_0^1 2x(x^2+1)^3\\,dx=\\int_1^2u^3\\,du=\\left[\\frac{u^4}{4}\\right]_1^2=\\frac{15}{4}",
  show: "Lihat pembahasan",
  hide: "Tutup pembahasan",
  tipsTitle: "Tips dan trik integral tertentu",
  tip1Title: "Tulis antiturunannya",
  tip1: "Gunakan notasi [F(x)]ₐᵇ=F(b)−F(a). Urutan batas atas dikurangi batas bawah tidak boleh tertukar.",
  tip2Title: "Jaga tanda",
  tip2: "Integral dapat bernilai negatif. Saat menukar batas, tandanya berubah; saat memecah interval, jumlah integral tetap sama.",
  tip3Title: "Ubah batas saat substitusi",
  tip3: "Jika mengganti x dengan u, ubah batas x menjadi batas u agar tidak perlu kembali ke x.",
  tip4Title: "Periksa dengan sifat",
  tip4: "Cek apakah hasil masuk akal: batas sama memberi nol, dan membalik batas memberi negatif dari nilai semula.",
  summaryTitle: "Rangkuman: batasnya jelas, hasilnya tepat!",
  summary1: "Untuk F′(x)=f(x), berlaku ∫ₐᵇ f(x)dx=F(b)−F(a).",
  summary2: "Integral tentu memenuhi sifat batas, konstanta, penjumlahan, pemecahan interval, dan hubungan turunan akumulasi.",
  summary3: "Substitusi pada integral tentu dapat dilakukan dengan mengubah batas ke variabel baru.",
  summary4: "Hasil integral tentu adalah bilangan dan tidak memuat +C.",
  closing: "Hebat, Sobat Numatik! Kamu sudah berlatih memakai batas, sifat integral, dan substitusi. Terus semangat—cek kembali tanda dan batasmu sebelum menyimpulkan!",
  back: "Kembali ke daftar Integral Fungsi",
};

type T = typeof id;

const en: T = {
  badge: "Teacher Resources · High School",
  title: "Definite Integrals of Algebraic Functions",
  subtitle: "Let's connect antiderivatives to integral bounds and evaluate definite integrals precisely!",
  greeting: "Hi, Numatik friends! Definite integrals measure an accumulation over a chosen interval—a useful idea for understanding signed area and total change.",
  definitionTitle: "10.3.1 Basic definition of a definite integral",
  definitionEyebrow: "From antiderivatives to endpoint values",
  definitionBody: "Suppose f(x) is continuous on [a,b], and F(x) is an antiderivative of f(x), so F′(x)=f(x). The definite integral of f from a to b is defined as the antiderivative's value at the upper endpoint minus its value at the lower endpoint.",
  definitionFormulaLabel: "Definition of a definite integral",
  definitionNote: "A definite integral has no + C: the same constant cancels when F(b)−F(a) is evaluated.",
  propertiesTitle: "10.3.2 General properties of definite integrals",
  propertiesEyebrow: "Six useful properties",
  propertiesIntro: "If f(x) and g(x) are continuous on the closed interval [a,b], definite integrals satisfy these properties.",
  propertyLabels: [
    "If the two endpoints are equal, the integral is zero.",
    "Reversing the endpoints changes the sign.",
    "A constant factor can be taken outside the integral.",
    "The integral of a sum can be separated into a sum of integrals.",
    "An interval can be split at a point c between a and b.",
    "If F(x) accumulates the integral from a to x, its derivative is f(x).",
  ],
  ex20Title: "Example 20 · Using definite-integral properties",
  ex20Intro: "Use antiderivatives and definite-integral properties to evaluate each integral.",
  ex20A: "For x, use the antiderivative F(x)=x²/2. Its values at the endpoints are equal.",
  ex20B: "Separate the terms and use the antiderivative 2x²−2x³.",
  ex20C: "Split the integral into two parts. For the second part, use u=x²+1, so du=2x dx.",
  ex20Conclusion: "Therefore, the three definite-integral values are:",
  ex21Title: "Example 21 · Understanding definite integrals of algebraic functions",
  ex21Intro: "Evaluate each integral by first finding an antiderivative, then substituting the upper and lower bounds.",
  ex21A: "An antiderivative of x³ is x⁴/4. Evaluate it at 1 and 3.",
  ex21B: "Integrate x and the constant 4 separately, then evaluate at 1 and 4.",
  ex22Title: "Example 22 · Strengthening definite-integral calculations",
  ex22Intro: "Evaluate the integral by substitution. Notice that the bounds can also be converted to bounds in u.",
  ex22Step1: "Let u=1−x². Then du=−2x dx, so x dx=−du/2.",
  ex22Step2: "When x=0, u=1; when x=1, u=0. Substitute in both the integrand and the bounds.",
  ex22Step3: "Integrate the power of u, then evaluate from u=1 to u=0.",
  ex23Title: "Example 23 · Mastering definite integrals of algebraic functions",
  ex23Intro: "Evaluate the integral using a substitution that turns the denominator into a new variable.",
  ex23Step1: "Let u=x²+2x−4. Then du=2(x+1)dx, so (x+1)dx=du/2.",
  ex23Step2: "Change the bounds: x=0 gives u=−4; x=3 gives u=11. The integral becomes one half of an integral of u to the power −3.",
  ex23Step3: "Use the antiderivative of u to the power −3, then substitute −4 and 11.",
  ex23Conclusion: "The exact value is 105/7744, or approximately 0.01356.",
  ex23Check: "The denominator does not cross zero on the original interval, so this substitution and endpoint evaluation are valid.",
  interactiveTitle: "Interactive animation · move the integral bounds",
  interactiveIntro: "Explore the graph y=x. Move the lower bound a and upper bound b to see how the integral changes according to F(b)−F(a). The region below the x-axis contributes negatively.",
  lowerBoundLabel: "Lower bound a",
  upperBoundLabel: "Upper bound b",
  chartAria: "Graph of y equals x with the signed integral region changing as the bounds move",
  chartTitle: "Graph of y=x and the integral region from a to b",
  currentIntegral: "Current integral value",
  challengeTitle: "Three challenges for Numatik friends",
  challengeIntro: "Try each one first, then reveal the solution to check your steps and answer.",
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  easyQuestion: "Evaluate the integral.",
  easyHint: "Find an antiderivative of x², then calculate F(2)−F(0).",
  easySolution: "\\int_0^2 x\\,dx=\\left[\\frac{x^2}{2}\\right]_0^2=2",
  mediumQuestion: "Evaluate the integral.",
  mediumHint: "Use the antiderivative 2x−x² and evaluate at −1 and 2.",
  mediumSolution: "\\int_{-1}^{2}(2-2x)\\,dx=\\left[2x-x^2\\right]_{-1}^{2}=0-(-3)=3",
  hardQuestion: "Evaluate the integral using substitution.",
  hardHint: "Choose u=x²+1, change the x-bounds 0 and 1 to u-bounds, then integrate u³.",
  hardSolution: "\\int_0^1 2x(x^2+1)^3\\,dx=\\int_1^2u^3\\,du=\\left[\\frac{u^4}{4}\\right]_1^2=\\frac{15}{4}",
  show: "Show solution",
  hide: "Hide solution",
  tipsTitle: "Definite-integral tips and tricks",
  tip1Title: "Write the antiderivative",
  tip1: "Use [F(x)]ₐᵇ=F(b)−F(a). Do not reverse upper endpoint minus lower endpoint.",
  tip2Title: "Watch the signs",
  tip2: "A definite integral can be negative. Reversing bounds changes its sign; splitting an interval preserves the sum.",
  tip3Title: "Change bounds when substituting",
  tip3: "When replacing x by u, convert the x-bounds to u-bounds so you do not need to substitute back.",
  tip4Title: "Check with the properties",
  tip4: "Check whether the result makes sense: equal bounds give zero, and reversing bounds gives the negative of the original value.",
  summaryTitle: "Summary: clear bounds, accurate results!",
  summary1: "If F′(x)=f(x), then ∫ₐᵇ f(x)dx=F(b)−F(a).",
  summary2: "Definite integrals follow endpoint, constant, sum, interval-splitting, and accumulation-derivative properties.",
  summary3: "For substitution in a definite integral, the bounds can be changed to the new variable.",
  summary4: "A definite integral is a number and does not include +C.",
  closing: "Great work, Numatik friends! You practised endpoint evaluation, integral properties, and substitution. Keep it up—and check your signs and bounds before finishing!",
  back: "Back to Integral Functions",
};

const msMY: T = {
  badge: "Sumber Guru · Sekolah Menengah Atas",
  title: "Kamiran Tentu Fungsi Algebra",
  subtitle: "Jom hubungkan antiterbitan dengan had kamiran untuk menghitung nilai kamiran tentu dengan tepat!",
  greeting: "Hai, Sahabat Numatik! Kamiran tentu membantu kita mengukur pengumpulan pada selang yang dipilih—idea penting untuk memahami luas bertanda dan perubahan jumlah.",
  definitionTitle: "10.3.1 Pengertian asas kamiran tentu",
  definitionEyebrow: "Daripada antiterbitan kepada nilai pada had",
  definitionBody: "Andaikan f(x) selanjar pada [a,b], dan F(x) ialah antiterbitan f(x), maka F′(x)=f(x). Kamiran tentu f dari a hingga b ditakrifkan sebagai nilai antiterbitan pada had atas ditolak nilainya pada had bawah.",
  definitionFormulaLabel: "Takrif kamiran tentu",
  definitionNote: "Kamiran tentu tidak mengandungi + C kerana pemalar yang sama terhapus apabila F(b)−F(a) dihitung.",
  propertiesTitle: "10.3.2 Sifat umum kamiran tentu",
  propertiesEyebrow: "Enam sifat berguna",
  propertiesIntro: "Jika f(x) dan g(x) selanjar pada selang tertutup [a,b], kamiran tentu memenuhi sifat-sifat berikut.",
  propertyLabels: [
    "Jika kedua-dua had sama, nilai kamiran ialah sifar.",
    "Menukar susunan had menukar tanda kamiran.",
    "Pemalar pengali boleh dikeluarkan daripada kamiran.",
    "Kamiran bagi hasil tambah fungsi boleh dipisahkan menjadi jumlah kamiran.",
    "Selang boleh dipecahkan pada titik c di antara a dengan b.",
    "Jika F(x) mengumpulkan kamiran dari a hingga x, terbitannya ialah f(x).",
  ],
  ex20Title: "Contoh 20 · Menghitung kamiran tentu menggunakan sifat-sifatnya",
  ex20Intro: "Gunakan antiterbitan dan sifat kamiran tentu untuk menghitung setiap kamiran berikut.",
  ex20A: "Bagi fungsi x, gunakan antiterbitan F(x)=x²/2. Nilainya pada kedua-dua had adalah sama.",
  ex20B: "Pisahkan sebutan dan gunakan antiterbitan 2x²−2x³.",
  ex20C: "Pisahkan kamiran kepada dua bahagian. Untuk bahagian kedua, gunakan u=x²+1 supaya du=2x dx.",
  ex20Conclusion: "Jadi, tiga nilai kamiran tentu itu ialah:",
  ex21Title: "Contoh 21 · Memahami pengiraan kamiran tentu fungsi algebra",
  ex21Intro: "Hitung setiap kamiran dengan mencari antiterbitan dahulu, kemudian gantikan had atas dan had bawah.",
  ex21A: "Antiterbitan x³ ialah x⁴/4. Hitung nilainya pada 1 dan 3.",
  ex21B: "Kamirkan x dan pemalar 4 secara berasingan, kemudian hitung pada had 1 dan 4.",
  ex22Title: "Contoh 22 · Memantapkan pengiraan kamiran tentu",
  ex22Intro: "Hitung kamiran berikut dengan penggantian. Perhatikan bahawa had kamiran juga boleh ditukar kepada had u.",
  ex22Step1: "Ambil u=1−x². Maka du=−2x dx, jadi x dx=−du/2.",
  ex22Step2: "Apabila x=0, u=1; apabila x=1, u=0. Gantikan integran dan hadnya.",
  ex22Step3: "Kamirkan kuasa u, kemudian hitung dari u=1 hingga u=0.",
  ex23Title: "Contoh 23 · Menguasai pengiraan kamiran tentu fungsi algebra",
  ex23Intro: "Tentukan nilai kamiran dengan penggantian yang menukar penyebut menjadi pemboleh ubah baharu.",
  ex23Step1: "Ambil u=x²+2x−4. Maka du=2(x+1)dx, jadi (x+1)dx=du/2.",
  ex23Step2: "Tukar had: apabila x=0, u=−4; apabila x=3, u=11. Kamiran menjadi separuh kamiran u berpangkat −3.",
  ex23Step3: "Gunakan antiterbitan u berpangkat −3, kemudian gantikan had −4 dan 11.",
  ex23Conclusion: "Nilai tepatnya ialah 105/7744, atau kira-kira 0.01356.",
  ex23Check: "Penyebut tidak melalui sifar pada selang asal, maka penggantian dan pengiraan had ini sah.",
  interactiveTitle: "Animasi interaktif · gerakkan had kamiran",
  interactiveIntro: "Perhatikan graf y=x. Gerakkan had bawah a dan had atas b untuk melihat perubahan nilai kamiran mengikut F(b)−F(a). Kawasan di bawah paksi-x dikira negatif.",
  lowerBoundLabel: "Had bawah a",
  upperBoundLabel: "Had atas b",
  chartAria: "Graf y bersamaan x dengan kawasan kamiran bertanda yang berubah apabila had digerakkan",
  chartTitle: "Graf y=x dan kawasan kamiran dari a hingga b",
  currentIntegral: "Nilai kamiran semasa",
  challengeTitle: "Tiga cabaran untuk Sahabat Numatik",
  challengeIntro: "Cuba hitung dahulu, kemudian buka jalan kerja untuk menyemak langkah dan jawapan.",
  easy: "Mudah",
  medium: "Sederhana",
  hard: "Sukar",
  easyQuestion: "Hitung kamiran berikut.",
  easyHint: "Cari antiterbitan x², kemudian hitung F(2)−F(0).",
  easySolution: "\\int_0^2 x\\,dx=\\left[\\frac{x^2}{2}\\right]_0^2=2",
  mediumQuestion: "Hitung kamiran berikut.",
  mediumHint: "Gunakan antiterbitan 2x−x² dan hitung pada −1 serta 2.",
  mediumSolution: "\\int_{-1}^{2}(2-2x)\\,dx=\\left[2x-x^2\\right]_{-1}^{2}=0-(-3)=3",
  hardQuestion: "Tentukan nilai kamiran dengan penggantian.",
  hardHint: "Pilih u=x²+1, tukar had x=0 dan x=1 kepada had u, kemudian kamirkan u³.",
  hardSolution: "\\int_0^1 2x(x^2+1)^3\\,dx=\\int_1^2u^3\\,du=\\left[\\frac{u^4}{4}\\right]_1^2=\\frac{15}{4}",
  show: "Lihat jalan kerja",
  hide: "Tutup jalan kerja",
  tipsTitle: "Petua dan trik kamiran tentu",
  tip1Title: "Tulis antiterbitan",
  tip1: "Gunakan [F(x)]ₐᵇ=F(b)−F(a). Jangan terbalikkan had atas tolak had bawah.",
  tip2Title: "Perhatikan tanda",
  tip2: "Kamiran tentu boleh bernilai negatif. Menukar had menukar tandanya; memecahkan selang mengekalkan jumlah kamiran.",
  tip3Title: "Tukar had semasa penggantian",
  tip3: "Apabila x diganti dengan u, tukar had x kepada had u supaya tidak perlu menggantikan semula.",
  tip4Title: "Semak menggunakan sifat",
  tip4: "Pastikan hasil munasabah: had yang sama memberikan sifar, manakala had terbalik memberikan nilai negatif.",
  summaryTitle: "Rumusan: had jelas, hasil tepat!",
  summary1: "Jika F′(x)=f(x), maka ∫ₐᵇ f(x)dx=F(b)−F(a).",
  summary2: "Kamiran tentu memenuhi sifat had, pemalar, jumlah, pemecahan selang dan terbitan pengumpulan.",
  summary3: "Bagi penggantian dalam kamiran tentu, had boleh ditukar kepada pemboleh ubah baharu.",
  summary4: "Kamiran tentu bernilai nombor dan tidak mengandungi +C.",
  closing: "Bagus, Sahabat Numatik! Kamu sudah berlatih menggunakan had, sifat kamiran dan penggantian. Teruskan usaha—semak tanda dan had sebelum membuat kesimpulan!",
  back: "Kembali ke senarai Fungsi Kamiran",
};

const ja: T = {
  badge: "教師向け · 高校",
  title: "代数関数の定積分",
  subtitle: "原始関数と積分区間を結び付け、定積分の値を正確に求めましょう！",
  greeting: "こんにちは、Numatikの仲間たち！定積分は選んだ区間での累積を表します。符号付き面積や全体の変化を理解するための大切な考え方です。",
  definitionTitle: "10.3.1 定積分の基本的な定義",
  definitionEyebrow: "原始関数から端点の値へ",
  definitionBody: "f(x)が区間[a,b]で連続で、F(x)がF′(x)=f(x)を満たすf(x)の原始関数とします。aからbまでのfの定積分は、原始関数の上端での値から下端での値を引いたものとして定義されます。",
  definitionFormulaLabel: "定積分の定義",
  definitionNote: "定積分には+Cを付けません。F(b)−F(a)を計算すると、同じ積分定数が打ち消し合います。",
  propertiesTitle: "10.3.2 定積分の一般的な性質",
  propertiesEyebrow: "覚えておきたい6つの性質",
  propertiesIntro: "f(x)とg(x)が閉区間[a,b]で連続なら、定積分は次の性質を満たします。",
  propertyLabels: [
    "上下の端点が同じなら、積分値は0です。",
    "端点の順序を逆にすると積分の符号が変わります。",
    "定数倍は積分の外に出せます。",
    "和の積分は、それぞれの積分の和に分けられます。",
    "aとbの間にある点cで区間を分割できます。",
    "F(x)がaからxまでの積分を表すとき、その導関数はf(x)です。",
  ],
  ex20Title: "例20 · 定積分の性質を使って計算する",
  ex20Intro: "原始関数と定積分の性質を使い、次の積分をそれぞれ求めましょう。",
  ex20A: "関数xの原始関数F(x)=x²/2を使います。上下の端点での値は等しくなります。",
  ex20B: "各項に分け、原始関数2x²−2x³を使います。",
  ex20C: "積分を二つに分けます。後半ではu=x²+1とおくと、du=2x dxです。",
  ex20Conclusion: "したがって、三つの定積分の値は次のとおりです。",
  ex21Title: "例21 · 代数関数の定積分の計算を理解する",
  ex21Intro: "まず原始関数を求め、上端と下端を代入して各積分を計算します。",
  ex21A: "x³の原始関数はx⁴/4です。1と3での値を計算します。",
  ex21B: "xと定数4を別々に積分し、1と4を代入します。",
  ex22Title: "例22 · 代数関数の定積分を練習する",
  ex22Intro: "置換を使って次の積分を求めます。積分区間もuの区間に変えられることに注目しましょう。",
  ex22Step1: "u=1−x²とおくと、du=−2x dx、したがってx dx=−du/2です。",
  ex22Step2: "x=0のときu=1、x=1のときu=0です。被積分関数と積分区間の両方を置き換えます。",
  ex22Step3: "uのべき乗を積分し、u=1からu=0まで計算します。",
  ex23Title: "例23 · 代数関数の定積分を使いこなす",
  ex23Intro: "分母を新しい変数に置き換える置換を使い、積分の値を求めます。",
  ex23Step1: "u=x²+2x−4とおきます。du=2(x+1)dxなので、(x+1)dx=du/2です。",
  ex23Step2: "積分区間を変えます。x=0ではu=−4、x=3ではu=11です。積分はuの−3乗の積分の半分になります。",
  ex23Step3: "uの−3乗の原始関数を使い、−4と11を代入します。",
  ex23Conclusion: "正確な値は105/7744、約0.01356です。",
  ex23Check: "元の区間で分母は0を通らないため、この置換と端点の計算は有効です。",
  interactiveTitle: "インタラクティブアニメーション · 積分区間を動かす",
  interactiveIntro: "y=xのグラフを見てみましょう。下端aと上端bを動かすと、F(b)−F(a)に従って積分値が変わります。x軸より下の領域は負として数えます。",
  lowerBoundLabel: "下端 a",
  upperBoundLabel: "上端 b",
  chartAria: "端点の移動に合わせて符号付き積分領域が変わるy=xのグラフ",
  chartTitle: "y=xのグラフとaからbまでの積分領域",
  currentIntegral: "現在の積分値",
  challengeTitle: "Numatikの仲間への3つのチャレンジ",
  challengeIntro: "まず自分で解いてから、解答を開いて手順と答えを確認しましょう。",
  easy: "基本",
  medium: "標準",
  hard: "発展",
  easyQuestion: "次の積分を求めましょう。",
  easyHint: "x²の原始関数を求め、F(2)−F(0)を計算します。",
  easySolution: "\\int_0^2 x\\,dx=\\left[\\frac{x^2}{2}\\right]_0^2=2",
  mediumQuestion: "次の積分を求めましょう。",
  mediumHint: "原始関数2x−x²を使い、−1と2で計算します。",
  mediumSolution: "\\int_{-1}^{2}(2-2x)\\,dx=\\left[2x-x^2\\right]_{-1}^{2}=0-(-3)=3",
  hardQuestion: "置換を使って積分の値を求めましょう。",
  hardHint: "u=x²+1とおき、xの区間0から1をuの区間に変えてu³を積分します。",
  hardSolution: "\\int_0^1 2x(x^2+1)^3\\,dx=\\int_1^2u^3\\,du=\\left[\\frac{u^4}{4}\\right]_1^2=\\frac{15}{4}",
  show: "解答を見る",
  hide: "解答を閉じる",
  tipsTitle: "定積分のヒント",
  tip1Title: "原始関数を書く",
  tip1: "[F(x)]ₐᵇ=F(b)−F(a)を使います。上端から下端を引く順序を逆にしないようにしましょう。",
  tip2Title: "符号に注意",
  tip2: "定積分は負になることもあります。端点を逆にすると符号が変わり、区間を分けても積分の和は保たれます。",
  tip3Title: "置換したら区間も変える",
  tip3: "xをuに置き換えるとき、積分区間もuの区間に変えると、最後にxへ戻す必要がありません。",
  tip4Title: "性質で確認する",
  tip4: "端点が同じなら0、端点を逆にすれば元の値の負になることを使って確認しましょう。",
  summaryTitle: "まとめ：区間を確認して正確に計算！",
  summary1: "F′(x)=f(x)なら、∫ₐᵇ f(x)dx=F(b)−F(a)です。",
  summary2: "定積分には端点、定数、和、区間分割、累積関数の微分に関する性質があります。",
  summary3: "定積分の置換では、積分区間を新しい変数の区間に変えられます。",
  summary4: "定積分の値は数であり、+Cは含みません。",
  closing: "よくできました、Numatikの仲間たち！端点の計算、積分の性質、置換を練習しました。これからも頑張りましょう—最後に符号と区間を確認してください！",
  back: "積分関数の一覧に戻る",
};

const zhCN: T = {
  badge: "教师资源 · 高中",
  title: "代数函数的定积分",
  subtitle: "把原函数与积分上下限联系起来，准确计算定积分！",
  greeting: "嗨，Numatik伙伴们！定积分能计算函数在选定区间上的累积量，是理解带符号面积和总变化的重要基础。",
  definitionTitle: "10.3.1 定积分的基本定义",
  definitionEyebrow: "从原函数到端点函数值",
  definitionBody: "设f(x)在区间[a,b]上连续，F(x)是f(x)的一个原函数，即F′(x)=f(x)。f从a到b的定积分定义为原函数在上限处的值减去它在下限处的值。",
  definitionFormulaLabel: "定积分的定义",
  definitionNote: "定积分不写+C，因为计算F(b)−F(a)时，相同的积分常数会相互抵消。",
  propertiesTitle: "10.3.2 定积分的一般性质",
  propertiesEyebrow: "六条有用的性质",
  propertiesIntro: "如果f(x)和g(x)在闭区间[a,b]上连续，定积分满足以下性质。",
  propertyLabels: [
    "上下限相同时，积分值为零。",
    "交换上下限，积分符号改变。",
    "常数因子可以提出积分号外。",
    "和的积分可以拆成各项积分之和。",
    "可以在a与b之间的点c处分割区间。",
    "若F(x)表示从a到x的累积积分，则它的导数为f(x)。",
  ],
  ex20Title: "例20 · 运用定积分性质进行计算",
  ex20Intro: "结合原函数和定积分的性质，计算下面各个积分。",
  ex20A: "对于函数x，使用原函数F(x)=x²/2。它在上下限处的函数值相同。",
  ex20B: "拆分各项，并使用原函数2x²−2x³。",
  ex20C: "把积分拆成两部分。对第二部分令u=x²+1，则du=2x dx。",
  ex20Conclusion: "因此，这三个定积分的值为：",
  ex21Title: "例21 · 理解代数函数定积分的计算",
  ex21Intro: "先求原函数，再代入上限和下限，计算每个积分。",
  ex21A: "x³的一个原函数是x⁴/4。在1和3处计算函数值。",
  ex21B: "分别对x和常数4积分，再代入上下限1和4。",
  ex22Title: "例22 · 巩固定积分的计算",
  ex22Intro: "用换元法计算下面的积分。注意，积分上下限也可以改写成u的上下限。",
  ex22Step1: "令u=1−x²，则du=−2x dx，因此x dx=−du/2。",
  ex22Step2: "当x=0时u=1；当x=1时u=0。被积式和上下限都要替换。",
  ex22Step3: "对u的幂积分，再从u=1计算到u=0。",
  ex23Title: "例23 · 熟练计算代数函数的定积分",
  ex23Intro: "选择能把分母变成新变量的换元方法，求出下面的积分。",
  ex23Step1: "令u=x²+2x−4，则du=2(x+1)dx，所以(x+1)dx=du/2。",
  ex23Step2: "更换上下限：x=0时u=−4；x=3时u=11。积分变成u的−3次幂积分的一半。",
  ex23Step3: "使用u的−3次幂的原函数，再代入−4和11。",
  ex23Conclusion: "精确值为105/7744，约为0.01356。",
  ex23Check: "原区间内分母不会经过零，因此这个换元和上下限计算有效。",
  interactiveTitle: "互动动画 · 移动积分上下限",
  interactiveIntro: "观察y=x的图像。移动下限a和上限b，看看积分值如何按照F(b)−F(a)变化。x轴下方的区域按负值计算。",
  lowerBoundLabel: "下限 a",
  upperBoundLabel: "上限 b",
  chartAria: "y等于x的图像，带符号积分区域会随上下限移动而变化",
  chartTitle: "y=x的图像以及从a到b的积分区域",
  currentIntegral: "当前积分值",
  challengeTitle: "给Numatik伙伴们的三个挑战",
  challengeIntro: "先自己尝试，再展开解答，检查步骤和答案。",
  easy: "简单",
  medium: "中等",
  hard: "困难",
  easyQuestion: "计算下面的积分。",
  easyHint: "求x²的原函数，再计算F(2)−F(0)。",
  easySolution: "\\int_0^2 x\\,dx=\\left[\\frac{x^2}{2}\\right]_0^2=2",
  mediumQuestion: "计算下面的积分。",
  mediumHint: "使用原函数2x−x²，在−1和2处计算。",
  mediumSolution: "\\int_{-1}^{2}(2-2x)\\,dx=\\left[2x-x^2\\right]_{-1}^{2}=0-(-3)=3",
  hardQuestion: "用换元法求积分值。",
  hardHint: "令u=x²+1，把x的上下限0和1换成u的上下限，再积分u³。",
  hardSolution: "\\int_0^1 2x(x^2+1)^3\\,dx=\\int_1^2u^3\\,du=\\left[\\frac{u^4}{4}\\right]_1^2=\\frac{15}{4}",
  show: "查看解答",
  hide: "收起解答",
  tipsTitle: "定积分小技巧",
  tip1Title: "写出原函数",
  tip1: "使用[F(x)]ₐᵇ=F(b)−F(a)。不要把上限减下限的顺序弄反。",
  tip2Title: "留意符号",
  tip2: "定积分可能为负。交换上下限会改变符号；分割区间后，积分之和保持不变。",
  tip3Title: "换元时更换上下限",
  tip3: "把x换成u时，也把x的上下限换成u的上下限，这样最后不用换回x。",
  tip4Title: "用性质检查",
  tip4: "检查结果是否合理：上下限相同得零，交换上下限后得到原值的相反数。",
  summaryTitle: "小结：上下限清楚，计算更准确！",
  summary1: "若F′(x)=f(x)，则∫ₐᵇ f(x)dx=F(b)−F(a)。",
  summary2: "定积分满足端点、常数、求和、区间分割和累积函数求导等性质。",
  summary3: "定积分换元时，可以把上下限改成新变量的范围。",
  summary4: "定积分的结果是一个数，不含+C。",
  closing: "做得好，Numatik伙伴们！你已经练习了代入上下限、使用积分性质和换元。继续加油，完成前再检查符号和上下限！",
  back: "返回积分函数列表",
};

const ru: T = {
  badge: "Материалы для учителя · старшая школа",
  title: "Определённый интеграл алгебраических функций",
  subtitle: "Свяжем первообразную с пределами интегрирования и научимся точно вычислять определённые интегралы!",
  greeting: "Привет, друзья Numatik! Определённый интеграл измеряет накопление функции на выбранном промежутке — это важно для понимания знаковой площади и общего изменения.",
  definitionTitle: "10.3.1 Основное определение определённого интеграла",
  definitionEyebrow: "От первообразной к значениям на концах",
  definitionBody: "Пусть f(x) непрерывна на [a,b], а F(x) — первообразная f(x), то есть F′(x)=f(x). Определённый интеграл f от a до b определяется как значение первообразной на верхнем пределе минус её значение на нижнем пределе.",
  definitionFormulaLabel: "Определение определённого интеграла",
  definitionNote: "В определённом интеграле не пишут +C: одинаковая постоянная сокращается при вычислении F(b)−F(a).",
  propertiesTitle: "10.3.2 Общие свойства определённого интеграла",
  propertiesEyebrow: "Шесть полезных свойств",
  propertiesIntro: "Если f(x) и g(x) непрерывны на отрезке [a,b], определённый интеграл обладает следующими свойствами.",
  propertyLabels: [
    "При одинаковых пределах значение интеграла равно нулю.",
    "При перестановке пределов знак интеграла меняется.",
    "Постоянный множитель можно вынести за знак интеграла.",
    "Интеграл суммы можно разделить на сумму интегралов.",
    "Отрезок можно разделить в точке c между a и b.",
    "Если F(x) — накопленный интеграл от a до x, то её производная равна f(x).",
  ],
  ex20Title: "Пример 20 · Используем свойства определённого интеграла",
  ex20Intro: "Вычислите интегралы с помощью первообразных и свойств определённого интеграла.",
  ex20A: "Для функции x возьмём первообразную F(x)=x²/2. Её значения на концах отрезка совпадают.",
  ex20B: "Разделите слагаемые и используйте первообразную 2x²−2x³.",
  ex20C: "Разделите интеграл на две части. Во второй части положите u=x²+1, тогда du=2x dx.",
  ex20Conclusion: "Итак, значения трёх определённых интегралов равны:",
  ex21Title: "Пример 21 · Учимся вычислять определённые интегралы алгебраических функций",
  ex21Intro: "Сначала найдите первообразную, затем подставьте верхний и нижний пределы.",
  ex21A: "Первообразная для x³ — x⁴/4. Вычислите её значения при 1 и 3.",
  ex21B: "Проинтегрируйте x и постоянную 4 отдельно, затем подставьте пределы 1 и 4.",
  ex22Title: "Пример 22 · Закрепляем вычисление определённых интегралов",
  ex22Intro: "Вычислите интеграл заменой переменной. Обратите внимание: пределы тоже можно перевести в переменную u.",
  ex22Step1: "Положим u=1−x². Тогда du=−2x dx, следовательно, x dx=−du/2.",
  ex22Step2: "При x=0 получаем u=1, а при x=1 — u=0. Замените и подынтегральное выражение, и пределы.",
  ex22Step3: "Проинтегрируйте степень u и подставьте пределы от u=1 до u=0.",
  ex23Title: "Пример 23 · Осваиваем вычисление определённых интегралов алгебраических функций",
  ex23Intro: "Найдите значение интеграла заменой, которая превращает знаменатель в новую переменную.",
  ex23Step1: "Пусть u=x²+2x−4. Тогда du=2(x+1)dx, поэтому (x+1)dx=du/2.",
  ex23Step2: "Изменим пределы: при x=0 имеем u=−4, при x=3 — u=11. Получается половина интеграла от u в степени −3.",
  ex23Step3: "Используйте первообразную для u в степени −3 и подставьте −4 и 11.",
  ex23Conclusion: "Точное значение равно 105/7744, приблизительно 0,01356.",
  ex23Check: "Знаменатель не обращается в ноль на исходном отрезке, поэтому замена и вычисление пределов допустимы.",
  interactiveTitle: "Интерактивная анимация · двигайте пределы интеграла",
  interactiveIntro: "Исследуйте график y=x. Двигайте нижний предел a и верхний предел b, чтобы увидеть изменение интеграла по формуле F(b)−F(a). Область ниже оси x учитывается со знаком минус.",
  lowerBoundLabel: "Нижний предел a",
  upperBoundLabel: "Верхний предел b",
  chartAria: "График y равно x с изменяющейся знаковой областью интегрирования при перемещении пределов",
  chartTitle: "График y=x и область интегрирования от a до b",
  currentIntegral: "Текущее значение интеграла",
  challengeTitle: "Три задания для друзей Numatik",
  challengeIntro: "Сначала попробуйте решить сами, затем откройте решение и проверьте ход вычислений.",
  easy: "Лёгкий",
  medium: "Средний",
  hard: "Сложный",
  easyQuestion: "Вычислите интеграл.",
  easyHint: "Найдите первообразную для x², затем вычислите F(2)−F(0).",
  easySolution: "\\int_0^2 x\\,dx=\\left[\\frac{x^2}{2}\\right]_0^2=2",
  mediumQuestion: "Вычислите интеграл.",
  mediumHint: "Используйте первообразную 2x−x² и подставьте −1 и 2.",
  mediumSolution: "\\int_{-1}^{2}(2-2x)\\,dx=\\left[2x-x^2\\right]_{-1}^{2}=0-(-3)=3",
  hardQuestion: "Найдите значение интеграла заменой переменной.",
  hardHint: "Положите u=x²+1, замените пределы x=0 и x=1 пределами u, затем проинтегрируйте u³.",
  hardSolution: "\\int_0^1 2x(x^2+1)^3\\,dx=\\int_1^2u^3\\,du=\\left[\\frac{u^4}{4}\\right]_1^2=\\frac{15}{4}",
  show: "Показать решение",
  hide: "Скрыть решение",
  tipsTitle: "Советы по определённым интегралам",
  tip1Title: "Запишите первообразную",
  tip1: "Используйте [F(x)]ₐᵇ=F(b)−F(a). Не перепутайте: верхний предел минус нижний.",
  tip2Title: "Следите за знаками",
  tip2: "Определённый интеграл может быть отрицательным. Перестановка пределов меняет знак, а разбиение отрезка сохраняет сумму.",
  tip3Title: "При замене измените пределы",
  tip3: "Заменяя x на u, переведите пределы x в пределы u — тогда не придётся возвращаться к x.",
  tip4Title: "Проверьте свойства",
  tip4: "Проверьте здравый смысл ответа: одинаковые пределы дают ноль, а перестановка пределов меняет знак на противоположный.",
  summaryTitle: "Итог: пределы ясны, результат точен!",
  summary1: "Если F′(x)=f(x), то ∫ₐᵇ f(x)dx=F(b)−F(a).",
  summary2: "Определённый интеграл обладает свойствами пределов, множителя, суммы, разбиения отрезка и производной накопленного интеграла.",
  summary3: "При замене в определённом интеграле пределы можно выразить через новую переменную.",
  summary4: "Значение определённого интеграла — число, поэтому +C не добавляют.",
  closing: "Отличная работа, друзья Numatik! Вы потренировались подставлять пределы, применять свойства и делать замену. Продолжайте в том же духе и проверяйте знаки и пределы!",
  back: "Назад к разделу «Интегральные функции»",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const Panel = ({ title, eyebrow, icon, children }: { title: string; eyebrow: string; icon: ReactNode; children: ReactNode }) => (
  <section className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-xl shadow-black/20 backdrop-blur">
    <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-cyan-400/[.08] to-violet-400/[.06] px-5 py-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-200/20 bg-cyan-300/10 text-cyan-100">{icon}</span>
      <div><p className="text-[10px] font-black uppercase tracking-[.18em] text-cyan-200/70">{eyebrow}</p><h2 className="font-display text-lg font-bold text-white md:text-xl">{title}</h2></div>
    </div>
    <div className="space-y-4 p-5 text-sm leading-relaxed text-slate-200 md:p-6">{children}</div>
  </section>
);

const Formula = ({ math, label }: { math: string; label?: string }) => (
  <div className="overflow-x-auto rounded-2xl border border-cyan-200/15 bg-cyan-200/[.045] px-3 py-1 text-center text-cyan-50">
    {label && <p className="pt-2 text-xs font-semibold text-cyan-100/80">{label}</p>}
    <BlockMath math={math} />
  </div>
);

const Challenge = ({ label, question, math, hint, solution, tone, t }: { label: string; question: string; math: string; hint: string; solution: string; tone: "emerald" | "amber" | "rose"; t: T }) => {
  const [open, setOpen] = useState(false);
  const toneClass = {
    emerald: "border-emerald-300/30 bg-gradient-to-br from-emerald-400/15 to-teal-400/[.04] text-emerald-100",
    amber: "border-amber-300/30 bg-gradient-to-br from-amber-400/15 to-orange-400/[.04] text-amber-100",
    rose: "border-rose-300/30 bg-gradient-to-br from-rose-400/15 to-fuchsia-400/[.04] text-rose-100",
  }[tone];
  return (
    <article className={`rounded-2xl border p-4 ${toneClass}`}>
      <h3 className="font-display text-sm font-black uppercase tracking-wider">{label}</h3>
      <p className="mt-2 text-sm text-white">{question} <InlineMath math={math} /></p>
      <p className="mt-2 text-xs leading-relaxed text-white/70">{hint}</p>
      <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)} className="mt-3 rounded-lg border border-white/15 bg-black/15 px-3 py-2 text-xs font-semibold text-white transition hover:bg-black/25">
        {open ? t.hide : t.show}
      </button>
      {open && <div className="mt-3 rounded-xl bg-slate-950/50 p-2 text-cyan-100"><BlockMath math={solution} /></div>}
    </article>
  );
};

const InteractiveBounds = ({ t, language }: { t: T; language: Language }) => {
  const [a, setA] = useState(-2);
  const [b, setB] = useState(2);
  const integral = (b * b - a * a) / 2;
  const format = (value: number, maximumFractionDigits = 1) => new Intl.NumberFormat(language, { maximumFractionDigits }).format(value);
  const formatMath = (value: number, maximumFractionDigits = 1) => format(value, maximumFractionDigits).replace(",", "{,}");
  const x = (value: number) => 30 + ((value + 2.5) / 5) * 400;
  const y = (value: number) => 115 - value * 40;
  const polygon = `${x(a)},${y(0)} ${x(a)},${y(a)} ${x(b)},${y(b)} ${x(b)},${y(0)}`;
  const line = `M ${x(-2.5)} ${y(-2.5)} L ${x(2.5)} ${y(2.5)}`;
  const integralLabel = `\\int_{${formatMath(a)}}^{${formatMath(b)}}x\\,dx=${formatMath(integral, 2)}`;
  return (
    <Panel title={t.interactiveTitle} eyebrow={t.definitionEyebrow} icon={<Sparkles className="h-5 w-5" aria-hidden="true" />}>
      <p>{t.interactiveIntro}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="rounded-xl border border-cyan-200/20 bg-cyan-300/[.06] p-3 text-sm text-cyan-50">
          <span className="flex justify-between gap-2"><span>{t.lowerBoundLabel}</span><strong>{format(a)}</strong></span>
          <input aria-label={t.lowerBoundLabel} type="range" min="-2" max="0" step="0.5" value={a} onChange={(event) => setA(Number(event.currentTarget.value))} className="mt-3 w-full accent-cyan-300" />
        </label>
        <label className="rounded-xl border border-fuchsia-200/20 bg-fuchsia-300/[.06] p-3 text-sm text-fuchsia-50">
          <span className="flex justify-between gap-2"><span>{t.upperBoundLabel}</span><strong>{format(b)}</strong></span>
          <input aria-label={t.upperBoundLabel} type="range" min="0" max="2" step="0.5" value={b} onChange={(event) => setB(Number(event.currentTarget.value))} className="mt-3 w-full accent-fuchsia-300" />
        </label>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-violet-200/15 bg-slate-950/40 p-3">
        <svg viewBox="0 0 460 230" role="img" aria-label={t.chartAria} className="mx-auto w-full max-w-2xl">
          <title>{t.chartTitle}</title>
          <defs><linearGradient id="integral-positive" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#22d3ee" stopOpacity=".55" /><stop offset="100%" stopColor="#8b5cf6" stopOpacity=".2" /></linearGradient></defs>
          {[-2, -1, 0, 1, 2].map((tick) => <g key={tick}><line x1={x(tick)} y1="15" x2={x(tick)} y2="215" stroke="white" strokeOpacity=".08" /><line x1="30" y1={y(tick)} x2="430" y2={y(tick)} stroke="white" strokeOpacity=".08" /><text x={x(tick)} y="229" textAnchor="middle" fill="#cbd5e1" fontSize="11">{tick}</text><text x="18" y={y(tick) + 4} textAnchor="middle" fill="#cbd5e1" fontSize="11">{tick}</text></g>)}
          <line x1="30" y1={y(0)} x2="430" y2={y(0)} stroke="#cbd5e1" strokeOpacity=".65" />
          <line x1={x(0)} y1="15" x2={x(0)} y2="215" stroke="#cbd5e1" strokeOpacity=".65" />
          <polygon points={polygon} fill="url(#integral-positive)" stroke="#67e8f9" strokeOpacity=".55" />
          <path d={line} fill="none" stroke="#f0abfc" strokeWidth="3" strokeLinecap="round" />
          <circle cx={x(a)} cy={y(a)} r="5" fill="#22d3ee" /><circle cx={x(b)} cy={y(b)} r="5" fill="#f0abfc" />
          <text x="422" y={y(2.3)} fill="#f0abfc" fontSize="13" fontWeight="700">y=x</text>
        </svg>
      </div>
      <div className="rounded-xl border border-emerald-200/20 bg-emerald-300/[.06] p-3 text-center">
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-100/80">{t.currentIntegral}</p>
        <div className="mt-1 text-emerald-50"><BlockMath math={integralLabel} /></div>
        <p className="text-xs text-white/60"><InlineMath math="F(x)=\frac{x^2}{2}" /> → <InlineMath math="F(b)-F(a)" /></p>
      </div>
    </Panel>
  );
};

const SmaIntegralTentuFungsiAljabarPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#070b23] text-white">
      <Starfield />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[540px] bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.2),_transparent_65%)]" />
      <PageNavigation prevPath="/sma/buku-animasi/integral-fungsi" />
      <main className="relative z-10 mx-auto w-full max-w-5xl space-y-5 px-4 pb-20 pt-16">
        <header className="rounded-[2rem] border border-cyan-200/30 bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-violet-600/20 p-6 text-center shadow-2xl shadow-cyan-950/30 md:p-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-cyan-200/10 px-4 py-2 text-[10px] font-black uppercase tracking-[.18em] text-cyan-100"><Sparkles className="h-4 w-4 text-amber-200" aria-hidden="true" />{t.badge}</div>
          <h1 className="font-display text-3xl font-black leading-tight text-cyan-100 md:text-5xl">{t.title}</h1>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-white/70 md:text-base">{t.subtitle}</p>
          <p className="mx-auto mt-5 max-w-3xl rounded-2xl border border-amber-200/20 bg-amber-300/[.07] p-4 font-display text-base font-semibold leading-relaxed text-amber-50 md:text-lg">{t.greeting}</p>
        </header>

        <Panel title={t.definitionTitle} eyebrow={t.definitionEyebrow} icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.definitionBody}</p>
          <Formula math="\int_a^b f(x)\,dx=\left[F(x)\right]_a^b=F(b)-F(a),\qquad F'(x)=f(x)" label={t.definitionFormulaLabel} />
          <p className="rounded-xl border border-amber-200/15 bg-amber-200/[.045] p-3 text-amber-50/90">{t.definitionNote}</p>
        </Panel>

        <Panel title={t.propertiesTitle} eyebrow={t.propertiesEyebrow} icon={<CheckCircle2 className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.propertiesIntro}</p>
          <ol className="space-y-3">
            {[
              "\\int_a^a f(x)\\,dx=0",
              "\\int_a^b f(x)\\,dx=-\\int_b^a f(x)\\,dx",
              "\\int_a^b c f(x)\\,dx=c\\int_a^b f(x)\\,dx,\\quad c\\in\\mathbb{R}",
              "\\int_a^b\\bigl(f(x)+g(x)\\bigr)\\,dx=\\int_a^b f(x)\\,dx+\\int_a^b g(x)\\,dx",
              "\\int_a^b f(x)\\,dx=\\int_a^c f(x)\\,dx+\\int_c^b f(x)\\,dx,\\quad a<c<b",
              "F(x)=\\int_a^x f(t)\\,dt\\quad\\Longrightarrow\\quad F'(x)=f(x)",
            ].map((formula, index) => (
              <li key={formula} className="rounded-xl border border-white/10 bg-white/[.025] p-3">
                <p className="font-semibold text-cyan-100">{index + 1}. {t.propertyLabels[index]}</p>
                <Formula math={formula} />
              </li>
            ))}
          </ol>
        </Panel>

        <Panel title={t.ex20Title} eyebrow={t.propertiesEyebrow} icon={<Calculator className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.ex20Intro}</p>
          <div className="rounded-2xl border border-cyan-200/15 bg-cyan-200/[.035] p-4">
            <p className="font-semibold text-cyan-100">a.</p>
            <Formula math="\int_{-2}^{2}x\,dx" />
            <p>{t.ex20A}</p>
            <Formula math="\int_{-2}^{2}x\,dx=\left[\frac{x^2}{2}\right]_{-2}^{2}=\frac{2^2}{2}-\frac{(-2)^2}{2}=0" />
          </div>
          <div className="rounded-2xl border border-violet-200/15 bg-violet-200/[.035] p-4">
            <p className="font-semibold text-violet-100">b.</p>
            <Formula math="\int_{-1}^{1}(4x-6x^2)\,dx" />
            <p>{t.ex20B}</p>
            <Formula math="\int_{-1}^{1}(4x-6x^2)\,dx=\left[2x^2-2x^3\right]_{-1}^{1}=0-4=-4" />
          </div>
          <div className="rounded-2xl border border-amber-200/15 bg-amber-200/[.035] p-4">
            <p className="font-semibold text-amber-100">c.</p>
            <Formula math="\int_0^1\left[x^2+(x^2+1)^4x\right]\,dx" />
            <p>{t.ex20C}</p>
            <Formula math="\int_0^1x^2\,dx+\int_0^1(x^2+1)^4x\,dx=\left[\frac{x^3}{3}\right]_0^1+\left[\frac{(x^2+1)^5}{10}\right]_0^1=\frac13+\frac{31}{10}=\frac{103}{30}" />
          </div>
          <p className="font-semibold text-emerald-100">{t.ex20Conclusion}</p>
          <Formula math="0,\qquad -4,\qquad \frac{103}{30}" />
        </Panel>

        <Panel title={t.ex21Title} eyebrow={t.definitionEyebrow} icon={<Target className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.ex21Intro}</p>
          <p className="font-semibold text-cyan-100">a.</p>
          <Formula math="\int_1^3x^3\,dx" />
          <p>{t.ex21A}</p>
          <Formula math="\int_1^3x^3\,dx=\left[\frac{x^4}{4}\right]_1^3=\frac{3^4-1^4}{4}=20" />
          <p className="font-semibold text-violet-100">b.</p>
          <Formula math="\int_1^4(x+4)\,dx" />
          <p>{t.ex21B}</p>
          <Formula math="\int_1^4(x+4)\,dx=\left[\frac{x^2}{2}+4x\right]_1^4=\left(8+16\right)-\left(\frac12+4\right)=\frac{39}{2}" />
        </Panel>

        <Panel title={t.ex22Title} eyebrow={t.definitionEyebrow} icon={<Sparkles className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.ex22Intro}</p>
          <Formula math="\int_0^1x(1-x^2)^4\,dx" />
          <p>{t.ex22Step1}</p>
          <p>{t.ex22Step2}</p>
          <Formula math="\int_0^1x(1-x^2)^4\,dx=-\frac12\int_1^0u^4\,du" />
          <p>{t.ex22Step3}</p>
          <Formula math="-\frac12\left[\frac{u^5}{5}\right]_1^0=-\frac1{10}(0-1)=\frac1{10}" />
        </Panel>

        <Panel title={t.ex23Title} eyebrow={t.definitionEyebrow} icon={<Calculator className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.ex23Intro}</p>
          <Formula math="\int_0^3\frac{x+1}{(x^2+2x-4)^3}\,dx" />
          <p>{t.ex23Step1}</p>
          <Formula math="u=x^2+2x-4,\quad du=2(x+1)\,dx" />
          <p>{t.ex23Step2}</p>
          <Formula math="\int_0^3\frac{x+1}{(x^2+2x-4)^3}\,dx=\frac12\int_{-4}^{11}u^{-3}\,du" />
          <p>{t.ex23Step3}</p>
          <Formula math="\frac12\left[-\frac1{2u^2}\right]_{-4}^{11}=\left[-\frac1{4(x^2+2x-4)^2}\right]_0^3=\frac{105}{7744}" />
          <p className="font-semibold text-emerald-100">{t.ex23Conclusion}</p>
          <p className="rounded-xl border border-amber-200/15 bg-amber-200/[.045] p-3 text-amber-50/90">{t.ex23Check}</p>
        </Panel>

        <InteractiveBounds t={t} language={language} />

        <Panel title={t.challengeTitle} eyebrow={`${t.easy} · ${t.medium} · ${t.hard}`} icon={<Target className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.challengeIntro}</p>
          <div className="grid gap-3 md:grid-cols-3">
            <Challenge label={t.easy} question={t.easyQuestion} math="\int_0^2x\,dx" hint={t.easyHint} solution={t.easySolution} tone="emerald" t={t} />
            <Challenge label={t.medium} question={t.mediumQuestion} math="\int_{-1}^{2}(2-2x)\,dx" hint={t.mediumHint} solution={t.mediumSolution} tone="amber" t={t} />
            <Challenge label={t.hard} question={t.hardQuestion} math="\int_0^1 2x(x^2+1)^3\,dx" hint={t.hardHint} solution={t.hardSolution} tone="rose" t={t} />
          </div>
        </Panel>

        <Panel title={t.tipsTitle} eyebrow={t.propertiesEyebrow} icon={<Lightbulb className="h-5 w-5" aria-hidden="true" />}>
          <div className="grid gap-3 sm:grid-cols-2">
            {[t.tip1Title, t.tip2Title, t.tip3Title, t.tip4Title].map((title, index) => (
              <article key={title} className={`rounded-2xl border p-4 ${["border-cyan-200/25 bg-gradient-to-br from-cyan-400/15 to-blue-400/[.04]", "border-violet-200/25 bg-gradient-to-br from-violet-400/15 to-fuchsia-400/[.04]", "border-amber-200/25 bg-gradient-to-br from-amber-400/15 to-orange-400/[.04]", "border-emerald-200/25 bg-gradient-to-br from-emerald-400/15 to-teal-400/[.04]"][index]}`}>
                <h3 className={`font-display font-bold ${["text-cyan-100", "text-violet-100", "text-amber-100", "text-emerald-100"][index]}`}>0{index + 1} · {title}</h3>
                <p className="mt-2 text-sm text-white/75">{[t.tip1, t.tip2, t.tip3, t.tip4][index]}</p>
              </article>
            ))}
          </div>
        </Panel>

        <Panel title={t.summaryTitle} eyebrow={t.definitionEyebrow} icon={<CheckCircle2 className="h-5 w-5" aria-hidden="true" />}>
          <ol className="list-decimal space-y-2 pl-5 marker:text-cyan-200"><li>{t.summary1}</li><li>{t.summary2}</li><li>{t.summary3}</li><li>{t.summary4}</li></ol>
          <p className="rounded-xl border border-emerald-200/15 bg-emerald-200/[.045] p-3 text-emerald-50/90">{t.closing}</p>
        </Panel>

        <div className="flex flex-col items-center justify-center gap-3 pt-3 text-center">
          <p className="text-xs text-white/45">{t.title} · Numatik</p>
          <a className="rounded-xl border border-cyan-200/20 bg-cyan-200/[.06] px-4 py-2 text-sm text-cyan-100 transition hover:bg-cyan-200/10" href="/sma/buku-animasi/integral-fungsi">{t.back}</a>
        </div>
      </main>
    </div>
  );
};

export default SmaIntegralTentuFungsiAljabarPage;
