import { useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Calculator, CheckCircle2, Lightbulb, Play, RotateCcw, Sparkles, Target } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

const id = {
  badge: "Ruang untuk Guru · SMA",
  title: "Teknik Pengintegralan: Integral Substitusi",
  subtitle: "Yuk, sederhanakan integral dengan mengganti bentuk yang rumit menjadi variabel baru!",
  greeting: "Mari pelajari cara substitusi membantu menyederhanakan integral.",
  contextTitle: "Apa manfaat substitusi?",
  context: "Teknik substitusi membantu kita membalik aturan rantai. Teknik ini berguna ketika sebuah fungsi tersusun berada di dalam fungsi lain—misalnya saat menghitung perubahan gerak, mengolah model pertumbuhan, atau mencari besaran dari laju perubahannya. Kita mengganti bagian dalam dengan variabel baru agar integral menjadi lebih sederhana.",
  openingTitle: "10.2 Teknik integral tak tentu",
  openingEyebrow: "Dari aturan dasar ke strategi baru",
  opening: "Pada materi sebelumnya, kita telah mengintegralkan fungsi aljabar secara langsung. Sekarang, kita akan berlatih memilih teknik yang cocok. Bagian ini membahas substitusi: kenali bentuk di dalam, ubah variabel, lalu integralkan dengan lebih mudah.",
  sectionTitle: "10.2.1 Menentukan integral tak tentu secara substitusi",
  sectionEyebrow: "Mulai dari bentuk yang paling mudah dikenali",
  specialTitle: "Kasus khusus: fungsi linear berpangkat",
  specialText: "Untuk bentuk ax + b, perubahan di bagian dalamnya adalah a. Karena itu, hasil integral perlu menyesuaikan faktor a tersebut.",
  specialPowerCaption: "Jika n bukan −1:",
  specialLogCaption: "Untuk pangkat −1:",
  derivationTitle: "Mengapa faktor pembagi muncul?",
  derivationBody: "Aturan rantai memberi turunan fungsi berpangkat yang bagian dalamnya linear. Kita balik hubungan itu: agar turunannya kembali menjadi bentuk semula, hasil integral dibagi dengan laju perubahan bagian dalam.",
  reverseRule: "Kita dapat memeriksa rumus ini dengan menurunkan kembali hasilnya.",
  mapTitle: "Peta perubahan variabel",
  mapAria: "Diagram alur substitusi dari fungsi dalam ke variabel u dan kembali ke hasil integral",
  mapStart: "Bentuk semula",
  mapChoose: "Pilih bagian dalam",
  mapReplace: "Ganti variabel",
  mapIntegrate: "Integralkan dalam u",
  mapReturn: "Kembalikan variabel",
  mapOutput: "Hasil",
  guideTitle: "Petunjuk guru",
  guideEyebrow: "Kenali pasangan fungsi dan turunannya",
  guideBody: "Sebelum mengintegralkan, tanyakan: “Apakah ada fungsi bagian dalam yang turunannya juga muncul di luar?” Contohnya, pada (2x + 1)^6, bagian dalamnya 2x + 1 dan turunannya 2. Jika faktor 2 belum tampak, kita dapat mengatur konstanta di depan integral.",
  guideFormulaLabel: "Contoh pola:",
  exerciseTitle: "Coba cepat",
  exerciseBody: "Tentukan integral berikut dengan mengingat faktor turunan fungsi bagian dalam.",
  exerciseQuestion: "Hitung integral berikut.",
  exerciseHint: "Petunjuk: turunan 4x − 3 adalah 4.",
  exerciseAnswerLabel: "Cek jawaban:",
  ex11Title: "Contoh 11 · Substitusi pada bentuk linear",
  ex11Eyebrow: "Empat bentuk, satu gagasan",
  solveLabel: "Penyelesaian",
  ex11Intro: "Perhatikan bentuk linear yang dipangkatkan atau berada di penyebut. Kita sesuaikan hasil integral dengan turunan bagian dalamnya.",
  ex11A: "Pangkat positif",
  ex11B: "Pangkat −1",
  ex11C: "Koefisien fungsi dalam berbeda",
  ex11D: "Bentuk pecahan berpangkat",
  selfPractice: "Tugas mandiri: coba kerjakan kembali keempat soal dengan menyebutkan fungsi dalam dan turunannya sebelum menulis hasil.",
  ex12Title: "Contoh 12 · Substitusi pada bentuk akar",
  ex12Eyebrow: "Ubah akar menjadi pangkat",
  ex12Intro: "Akar dapat ditulis sebagai pangkat pecahan. Setelah bentuk di dalam akar dijadikan u, aturan pangkat dapat digunakan seperti biasa.",
  rootA: "Akar berpangkat positif",
  rootB: "Bagian dalam menurun",
  rootC: "Akar berada di penyebut",
  rootD: "Ada koefisien di depan integral",
  theoremTitle: "Aturan substitusi umum",
  theoremEyebrow: "Membalik aturan rantai",
  theoremBody: "Misalkan u = g(x), sehingga du = g'(x) dx. Jika F'(u) = f(u), maka integral fungsi luar f terhadap fungsi dalam g dapat ditulis sebagai berikut.",
  proofTitle: "Gagasan pembuktian",
  proofBody: "Dari aturan rantai, turunan F(g(x)) adalah F'(g(x))g'(x). Karena F' = f, turunan tersebut sama dengan f(g(x))g'(x). Jadi, F(g(x)) memang antiturunan dari hasil kali itu.",
  theoremNote: "Kuncinya: faktor turunan g'(x) dx harus cocok dengan bagian yang tersisa setelah substitusi.",
  ex13Title: "Contoh 13 · Menemukan fungsi dalam",
  ex13Eyebrow: "Tiga cara melihat pola yang sama",
  ex13Question: "Tentukan integral berikut dengan substitusi.",
  method1Title: "Cara 1 · Kenali langsung",
  method1Body: "Turunan x² + 2x + 5 adalah 2x + 2, yaitu dua kali faktor x + 1. Maka koefisien pengali yang sesuai adalah 1/2.",
  method2Title: "Cara 2 · Gunakan u",
  method2Body: "Ambil u = x² + 2x + 5. Maka du = 2(x + 1) dx, sehingga faktor (x + 1) dx sama dengan du/2.",
  method3Title: "Cara 3 · Lengkapi faktor",
  method3Body: "Kalikan dan bagi dengan 2 agar faktor turunan bagian dalam terlihat. Setelah itu, integral berubah menjadi integral pangkat sederhana.",
  ex13Result: "Ketiga cara memberi hasil yang sama:",
  interactiveTitle: "Animasi interaktif · ikuti perubahan u",
  interactiveEyebrow: "Klik tombol untuk melihat tiap langkah",
  interactiveIntro: "Tekan “Langkah berikutnya” dan lihat bagaimana bentuk yang rumit berubah menjadi integral pangkat yang akrab.",
  stepLabel: "Langkah",
  step1Title: "Tentukan fungsi bagian dalam",
  step1Text: "Pilih u = x² + 3. Bagian luar dipangkatkan empat, dan faktor 2x tampak seperti turunan bagian dalam.",
  step2Title: "Turunkan substitusi",
  step2Text: "Dari u = x² + 3, diperoleh du = 2x dx. Jadi, 2x dx dapat diganti seluruhnya dengan du.",
  step3Title: "Ganti semua bagian",
  step3Text: "Integral berubah menjadi ∫u⁴ du. Sekarang gunakan aturan pangkat dan jangan lupakan konstanta integrasi.",
  step4Title: "Kembalikan ke x",
  step4Text: "Ganti u dengan x² + 3. Selesai—kita telah memperoleh antiturunan dalam variabel semula!",
  nextStep: "Langkah berikutnya",
  previousStep: "Langkah sebelumnya",
  restart: "Ulangi animasi",
  diagramTitle: "Alur substitusi dalam satu pandangan",
  diagramInput: "Integral awal",
  diagramInner: "Tetapkan u = g(x)",
  diagramDifferential: "Tulis du = g′(x) dx",
  diagramNewIntegral: "Ubah menjadi integral terhadap u",
  diagramAntiderivative: "Cari antiturunan",
  diagramBack: "Substitusikan kembali u = g(x)",
  ex14Title: "Contoh 14 · Akar dan faktor turunannya",
  ex14Eyebrow: "Substitusi langsung",
  ex14Question: "Tentukan integral berikut.",
  ex14Step: "Ambil u = x² + 9, sehingga du = 2x dx. Maka x dx = du/2 dan akar menjadi u^(1/2).",
  ex14Result: "Integralnya menjadi 1/2 ∫u^(−1/2) du, lalu kembalikan u ke bentuk semula.",
  ex15Title: "Contoh 15 · Ubah x ke variabel u",
  ex15Eyebrow: "Ketika faktor x tidak sama dengan du",
  ex15Question: "Hitung integral berikut.",
  ex15Step1: "Ambil u = 3x − 2, sehingga x = (u + 2)/3 dan dx = du/3.",
  ex15Step2: "Ganti x dan dx sekaligus. Setelah itu, kalikan polinom dalam u dan integralkan tiap suku.",
  ex15Result: "Terakhir, ganti u kembali dengan 3x − 2.",
  ex16Title: "Contoh 16 · Pangkat pecahan dan penyebut",
  ex16Eyebrow: "Samakan penyebut pangkat lebih dulu",
  ex16Question: "Tentukan integral berikut untuk x > 0.",
  ex16Step1: "Penyebut pangkat pecahannya 2 dan 3. KPK-nya 6, jadi gunakan x = u^6; dengan demikian dx = 6u^5 du.",
  ex16Step2: "Ganti semua pangkat x dengan pangkat u, sederhanakan pecahan, lalu bagi polinom terhadap u + 1.",
  ex16Step3: "Integralkan suku polinom dan suku 1/(u + 1), kemudian kembalikan u = x^(1/6).",
  ex16Result: "Hasil akhirnya:",
  challengeTitle: "Tiga tantangan untuk Sobat Numatik",
  challengeEyebrow: "Mudah · Sedang · Sulit",
  challengeIntro: "Coba selesaikan sendiri dulu, ya! Setelah itu, buka pembahasan untuk memeriksa strategi dan jawabanmu.",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  showSolution: "Lihat pembahasan",
  hideSolution: "Tutup pembahasan",
  easyQuestion: "Hitung integral berikut.",
  easyTip: "Bagian dalamnya linear. Bagi hasil pangkat baru dengan 5.",
  mediumQuestion: "Hitung integral berikut.",
  mediumTip: "Pilih u = 2x² + 1. Faktor x dx hampir sama dengan du.",
  hardQuestion: "Tentukan integral berikut.",
  hardTip: "Pembilang adalah turunan penyebut. Pola ini mengarah ke ln|u|.",
  tipsTitle: "Tips dan trik substitusi",
  tipsEyebrow: "Bekal warna-warni sebelum beraksi",
  tip1Title: "Cari fungsi di dalam",
  tip1: "Periksa kurung, akar, atau penyebut. Bagian yang berulang biasanya calon u yang bagus.",
  tip2Title: "Cari turunannya",
  tip2: "Turunkan calon u dan cocokkan dengan faktor yang tersisa. Perhatikan konstanta pengalinya.",
  tip3Title: "Jangan campur variabel",
  tip3: "Setelah memakai u, ubah semua x dan dx dalam integral. Kembalikan ke x setelah selesai.",
  tip4Title: "Cek dengan turunan",
  tip4: "Turunkan jawaban akhir. Jika hasilnya sama dengan integran, strategi substitusimu berhasil!",
  summaryTitle: "Rangkuman cepat",
  summary1: "Substitusi u = g(x) mengubah du menjadi g′(x) dx.",
  summary2: "Integral ∫f(g(x))g′(x) dx sama dengan F(g(x)) + C jika F′ = f.",
  summary3: "Untuk (ax + b)^n, sesuaikan hasil dengan faktor a; bentuk pangkat −1 menghasilkan logaritma.",
  summary4: "Jika pangkat pecahan menyulitkan, pilih substitusi yang mengubahnya menjadi pangkat bulat.",
  closing: "Hebat, Sobat Numatik! Kamu sudah berlatih menemukan fungsi dalam, mengganti variabel, dan memeriksa hasil dengan turunan. Terus semangat—setiap soal baru adalah kesempatan menemukan pola!",
  back: "Kembali ke daftar Integral Fungsi",
};

type T = typeof id;

const en: T = {
  badge: "Teacher Resources · High School",
  title: "Integration Techniques: u-Substitution",
  subtitle: "Let's turn a complicated expression into a new variable and make the integral easier!",
  greeting: "Let's see how substitution can simplify integrals.",
  contextTitle: "Why use substitution?",
  context: "Substitution helps us reverse the chain rule. It is useful when one function is nested inside another—for example, when modelling motion, describing growth, or finding a quantity from its rate of change. We replace the inner expression with a new variable to simplify the integral.",
  openingTitle: "10.2 Techniques for indefinite integration",
  openingEyebrow: "From basic rules to a new strategy",
  opening: "In the previous lesson, we integrated algebraic functions directly. Now let's choose a technique that fits the expression. This section explores substitution: identify the inner function, change variables, and integrate the simpler result.",
  sectionTitle: "10.2.1 Finding indefinite integrals by substitution",
  sectionEyebrow: "Start with a pattern you can recognize",
  specialTitle: "A special case: powers of a linear function",
  specialText: "For an expression ax + b, the inner function changes at a rate of a. The integral must account for that factor.",
  specialPowerCaption: "When n is not −1:",
  specialLogCaption: "For exponent −1:",
  derivationTitle: "Where does the dividing factor come from?",
  derivationBody: "The chain rule gives the derivative of a power of a linear inner function. Reversing this relationship shows why the antiderivative must be divided by the rate of change of the inner function.",
  reverseRule: "We can check the formula by differentiating the result.",
  mapTitle: "A change-of-variable map",
  mapAria: "Flow diagram showing substitution from the inner function to u and back to the integral result",
  mapStart: "Original form",
  mapChoose: "Choose the inner part",
  mapReplace: "Substitute",
  mapIntegrate: "Integrate in u",
  mapReturn: "Return to x",
  mapOutput: "Result",
  guideTitle: "Teacher's tip",
  guideEyebrow: "Look for a function and its derivative",
  guideBody: "Before integrating, ask: “Is there an inner function whose derivative also appears outside?” For example, in (2x + 1)^6, the inner part is 2x + 1 and its derivative is 2. If the factor 2 is missing, adjust the constant in front of the integral.",
  guideFormulaLabel: "Pattern example:",
  exerciseTitle: "Quick try",
  exerciseBody: "Find the integral, keeping the derivative of the inner function in mind.",
  exerciseQuestion: "Evaluate the following integral.",
  exerciseHint: "Hint: the derivative of 4x − 3 is 4.",
  exerciseAnswerLabel: "Check:",
  ex11Title: "Example 11 · Substitution with linear expressions",
  ex11Eyebrow: "Four forms, one idea",
  solveLabel: "Solution",
  ex11Intro: "Look for a linear expression raised to a power or appearing in a denominator. Account for the derivative of its inner part.",
  ex11A: "Positive power",
  ex11B: "Exponent −1",
  ex11C: "Different inner coefficient",
  ex11D: "A fraction with a power",
  selfPractice: "Independent practice: redo each problem by naming the inner function and its derivative before writing the result.",
  ex12Title: "Example 12 · Substitution with radicals",
  ex12Eyebrow: "Rewrite roots as powers",
  ex12Intro: "A radical can be written as a fractional power. Once the expression under the root is replaced by u, the power rule works as usual.",
  rootA: "A positive radical power",
  rootB: "A decreasing inner function",
  rootC: "A radical in the denominator",
  rootD: "A coefficient before the integral",
  theoremTitle: "The general substitution rule",
  theoremEyebrow: "Reversing the chain rule",
  theoremBody: "Let u = g(x), so du = g'(x) dx. If F'(u) = f(u), then the integral of the outer function f applied to the inner function g can be written as follows.",
  proofTitle: "Proof idea",
  proofBody: "By the chain rule, the derivative of F(g(x)) is F'(g(x))g'(x). Since F' = f, this is f(g(x))g'(x). Therefore F(g(x)) is an antiderivative of that product.",
  theoremNote: "Key idea: the factor g'(x) dx must match what remains after substitution.",
  ex13Title: "Example 13 · Finding the inner function",
  ex13Eyebrow: "Three views of the same pattern",
  ex13Question: "Use substitution to find the following integral.",
  method1Title: "Method 1 · Spot it directly",
  method1Body: "The derivative of x² + 2x + 5 is 2x + 2, which is twice the factor x + 1. So the matching multiplier is 1/2.",
  method2Title: "Method 2 · Use u",
  method2Body: "Let u = x² + 2x + 5. Then du = 2(x + 1) dx, so (x + 1) dx = du/2.",
  method3Title: "Method 3 · Complete the factor",
  method3Body: "Multiply and divide by 2 to reveal the derivative of the inner function. The integral then becomes a simple power integral.",
  ex13Result: "All three methods give the same result:",
  interactiveTitle: "Interactive animation · follow the change to u",
  interactiveEyebrow: "Click through each step",
  interactiveIntro: "Select “Next step” to see how a complicated expression becomes a familiar power integral.",
  stepLabel: "Step",
  step1Title: "Choose the inner function",
  step1Text: "Set u = x² + 3. The outer expression is raised to the fourth power, and 2x looks like the derivative of the inner function.",
  step2Title: "Differentiate the substitution",
  step2Text: "From u = x² + 3, we get du = 2x dx. Thus the whole factor 2x dx can be replaced by du.",
  step3Title: "Substitute every part",
  step3Text: "The integral becomes ∫u⁴ du. Now use the power rule and remember the constant of integration.",
  step4Title: "Return to x",
  step4Text: "Replace u with x² + 3. Done—we have an antiderivative in the original variable!",
  nextStep: "Next step",
  previousStep: "Previous step",
  restart: "Replay animation",
  diagramTitle: "The substitution process at a glance",
  diagramInput: "Original integral",
  diagramInner: "Set u = g(x)",
  diagramDifferential: "Write du = g′(x) dx",
  diagramNewIntegral: "Rewrite as an integral in u",
  diagramAntiderivative: "Find an antiderivative",
  diagramBack: "Substitute u = g(x) back",
  ex14Title: "Example 14 · A radical and its derivative factor",
  ex14Eyebrow: "Direct substitution",
  ex14Question: "Find the following integral.",
  ex14Step: "Let u = x² + 9, so du = 2x dx. Then x dx = du/2 and the radical becomes u^(1/2).",
  ex14Result: "The integral becomes 1/2 ∫u^(−1/2) du; then substitute the original expression for u.",
  ex15Title: "Example 15 · Rewrite x in terms of u",
  ex15Eyebrow: "When the factor x is not du",
  ex15Question: "Evaluate the following integral.",
  ex15Step1: "Let u = 3x − 2. Then x = (u + 2)/3 and dx = du/3.",
  ex15Step2: "Replace both x and dx. Expand the polynomial in u and integrate term by term.",
  ex15Result: "Finally, replace u with 3x − 2.",
  ex16Title: "Example 16 · Fractional powers in a denominator",
  ex16Eyebrow: "Choose a common denominator for the exponents",
  ex16Question: "Find the following integral, for x > 0.",
  ex16Step1: "The fractional exponents have denominators 2 and 3. Their least common multiple is 6, so set x = u^6 and dx = 6u^5 du.",
  ex16Step2: "Rewrite all powers of x using u, simplify the fraction, then divide the polynomial by u + 1.",
  ex16Step3: "Integrate the polynomial terms and the 1/(u + 1) term, then substitute u = x^(1/6) back.",
  ex16Result: "The result is:",
  challengeTitle: "Three challenges for Numatik learners",
  challengeEyebrow: "Easy · Medium · Hard",
  challengeIntro: "Try each one before opening the solution. Then check your strategy and answer.",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  showSolution: "Show solution",
  hideSolution: "Hide solution",
  easyQuestion: "Evaluate the following integral.",
  easyTip: "The inner function is linear. Divide by 5 when you raise the power.",
  mediumQuestion: "Evaluate the following integral.",
  mediumTip: "Choose u = 2x² + 1. The factor x dx is almost du.",
  hardQuestion: "Find the following integral.",
  hardTip: "The numerator is the derivative of the denominator. This pattern leads to ln|u|.",
  tipsTitle: "Substitution tips and tricks",
  tipsEyebrow: "A colourful toolkit before you begin",
  tip1Title: "Find the inner function",
  tip1: "Look inside parentheses, radicals, or denominators. A repeated inner expression is often a good choice for u.",
  tip2Title: "Look for its derivative",
  tip2: "Differentiate your candidate u and compare it with the remaining factor. Watch for constant multipliers.",
  tip3Title: "Keep variables consistent",
  tip3: "Once you use u, replace every x and dx in the integral. Return to x after integrating.",
  tip4Title: "Check by differentiating",
  tip4: "Differentiate your final answer. If you recover the integrand, your substitution worked!",
  summaryTitle: "Quick recap",
  summary1: "With u = g(x), du = g′(x) dx.",
  summary2: "∫f(g(x))g′(x) dx = F(g(x)) + C when F′ = f.",
  summary3: "For (ax + b)^n, account for the factor a; exponent −1 gives a logarithm.",
  summary4: "If fractional exponents are awkward, choose a substitution that turns them into integer powers.",
  closing: "Fantastic work, Numatik friends! You practised spotting inner functions, changing variables, and checking with derivatives. Keep going—every new problem is a chance to discover a pattern!",
  back: "Back to Integral Functions",
};

const msMY: T = {
  badge: "Ruang Guru · Sekolah Menengah Atas",
  title: "Teknik Pengamiran: Kamiran Penggantian",
  subtitle: "Jom gantikan bentuk yang rumit dengan pemboleh ubah baharu supaya kamiran lebih mudah!",
  greeting: "Mari lihat bagaimana penggantian dapat memudahkan kamiran.",
  contextTitle: "Mengapa menggunakan penggantian?",
  context: "Kaedah penggantian membantu kita membalikkan petua rantai. Kaedah ini berguna apabila satu fungsi berada di dalam fungsi lain—contohnya untuk mengira perubahan gerakan, memodelkan pertumbuhan atau mencari kuantiti daripada kadar perubahannya. Kita gantikan bahagian dalam dengan pemboleh ubah baharu supaya kamiran menjadi lebih ringkas.",
  openingTitle: "10.2 Teknik kamiran tak tentu",
  openingEyebrow: "Daripada rumus asas kepada strategi baharu",
  opening: "Dalam pelajaran sebelumnya, kita mengamirkan fungsi algebra secara langsung. Sekarang kita pilih teknik yang sesuai dengan bentuk soalan. Bahagian ini menerangkan penggantian: kenal pasti fungsi dalam, tukar pemboleh ubah dan kamirkan bentuk yang lebih mudah.",
  sectionTitle: "10.2.1 Menentukan kamiran tak tentu secara penggantian",
  sectionEyebrow: "Mulakan dengan pola yang mudah dikenal pasti",
  specialTitle: "Kes khas: kuasa fungsi linear",
  specialText: "Bagi bentuk ax + b, kadar perubahan fungsi dalam ialah a. Oleh itu, faktor ini perlu diambil kira dalam hasil kamiran.",
  specialPowerCaption: "Jika n bukan −1:",
  specialLogCaption: "Untuk kuasa −1:",
  derivationTitle: "Dari manakah datangnya faktor pembahagi?",
  derivationBody: "Petua rantai memberikan terbitan bagi kuasa fungsi dalam linear. Dengan membalikkan hubungan ini, kita melihat sebab antiterbitan perlu dibahagi dengan kadar perubahan fungsi dalam.",
  reverseRule: "Semak rumus dengan menerbitkan semula hasilnya.",
  mapTitle: "Peta pertukaran pemboleh ubah",
  mapAria: "Rajah aliran penggantian daripada fungsi dalam kepada u dan kembali kepada hasil kamiran",
  mapStart: "Bentuk asal",
  mapChoose: "Pilih bahagian dalam",
  mapReplace: "Gantikan",
  mapIntegrate: "Kamirkan dalam u",
  mapReturn: "Kembali kepada x",
  mapOutput: "Hasil",
  guideTitle: "Petua guru",
  guideEyebrow: "Cari pasangan fungsi dan terbitannya",
  guideBody: "Sebelum mengamirkan, tanya: “Adakah terdapat fungsi dalam yang terbitannya turut muncul di luar?” Contohnya, bagi (2x + 1)^6, fungsi dalam ialah 2x + 1 dan terbitannya 2. Jika faktor 2 tiada, laraskan pemalar di hadapan kamiran.",
  guideFormulaLabel: "Contoh pola:",
  exerciseTitle: "Cuba cepat",
  exerciseBody: "Cari kamiran berikut dan ingat faktor terbitan fungsi dalam.",
  exerciseQuestion: "Cari kamiran berikut.",
  exerciseHint: "Petunjuk: terbitan 4x − 3 ialah 4.",
  exerciseAnswerLabel: "Semak:",
  ex11Title: "Contoh 11 · Penggantian pada bentuk linear",
  ex11Eyebrow: "Empat bentuk, satu idea",
  solveLabel: "Penyelesaian",
  ex11Intro: "Perhatikan ungkapan linear yang dikuasakan atau berada pada penyebut. Sesuaikan jawapan dengan terbitan fungsi dalam.",
  ex11A: "Kuasa positif",
  ex11B: "Kuasa −1",
  ex11C: "Pekali fungsi dalam berbeza",
  ex11D: "Pecahan dengan kuasa",
  selfPractice: "Latihan kendiri: cuba semula setiap soalan dengan menyatakan fungsi dalam dan terbitannya sebelum menulis jawapan.",
  ex12Title: "Contoh 12 · Penggantian pada bentuk punca",
  ex12Eyebrow: "Tulis punca sebagai kuasa",
  ex12Intro: "Punca boleh ditulis sebagai kuasa pecahan. Selepas ungkapan di dalam punca digantikan dengan u, petua kuasa boleh digunakan seperti biasa.",
  rootA: "Kuasa punca positif",
  rootB: "Fungsi dalam menurun",
  rootC: "Punca pada penyebut",
  rootD: "Terdapat pekali di hadapan kamiran",
  theoremTitle: "Petua penggantian umum",
  theoremEyebrow: "Membalikkan petua rantai",
  theoremBody: "Ambil u = g(x), maka du = g'(x) dx. Jika F'(u) = f(u), kamiran fungsi luar f yang dikenakan pada fungsi dalam g boleh ditulis seperti berikut.",
  proofTitle: "Idea pembuktian",
  proofBody: "Menurut petua rantai, terbitan F(g(x)) ialah F'(g(x))g'(x). Oleh sebab F' = f, terbitannya sama dengan f(g(x))g'(x). Maka F(g(x)) ialah antiterbitan bagi hasil darab tersebut.",
  theoremNote: "Kuncinya: faktor g'(x) dx perlu sepadan dengan baki ungkapan selepas penggantian.",
  ex13Title: "Contoh 13 · Mencari fungsi dalam",
  ex13Eyebrow: "Tiga cara melihat pola yang sama",
  ex13Question: "Cari kamiran berikut dengan kaedah penggantian.",
  method1Title: "Cara 1 · Kenal pasti terus",
  method1Body: "Terbitan x² + 2x + 5 ialah 2x + 2, iaitu dua kali faktor x + 1. Oleh itu, pekali yang sepadan ialah 1/2.",
  method2Title: "Cara 2 · Gunakan u",
  method2Body: "Ambil u = x² + 2x + 5. Maka du = 2(x + 1) dx, jadi (x + 1) dx = du/2.",
  method3Title: "Cara 3 · Lengkapkan faktor",
  method3Body: "Darab dan bahagi dengan 2 untuk menunjukkan terbitan fungsi dalam. Kamiran kemudian menjadi kamiran kuasa yang mudah.",
  ex13Result: "Ketiga-tiga cara memberikan hasil yang sama:",
  interactiveTitle: "Animasi interaktif · ikuti perubahan kepada u",
  interactiveEyebrow: "Klik untuk melihat setiap langkah",
  interactiveIntro: "Tekan “Langkah seterusnya” untuk melihat bentuk rumit berubah menjadi kamiran kuasa yang biasa.",
  stepLabel: "Langkah",
  step1Title: "Pilih fungsi dalam",
  step1Text: "Ambil u = x² + 3. Ungkapan luar berkuasa empat, manakala 2x kelihatan seperti terbitan fungsi dalam.",
  step2Title: "Terbitkan penggantian",
  step2Text: "Daripada u = x² + 3, kita memperoleh du = 2x dx. Maka seluruh faktor 2x dx boleh digantikan dengan du.",
  step3Title: "Gantikan semua bahagian",
  step3Text: "Kamiran berubah menjadi ∫u⁴ du. Gunakan petua kuasa dan jangan lupa pemalar kamiran.",
  step4Title: "Kembali kepada x",
  step4Text: "Gantikan u dengan x² + 3. Selesai—antiterbitan dalam pemboleh ubah asal telah diperoleh!",
  nextStep: "Langkah seterusnya",
  previousStep: "Langkah sebelumnya",
  restart: "Ulang animasi",
  diagramTitle: "Proses penggantian sepintas lalu",
  diagramInput: "Kamiran asal",
  diagramInner: "Tetapkan u = g(x)",
  diagramDifferential: "Tulis du = g′(x) dx",
  diagramNewIntegral: "Tulis semula dalam u",
  diagramAntiderivative: "Cari antiterbitan",
  diagramBack: "Gantikan semula u = g(x)",
  ex14Title: "Contoh 14 · Punca dan faktor terbitannya",
  ex14Eyebrow: "Penggantian terus",
  ex14Question: "Cari kamiran berikut.",
  ex14Step: "Ambil u = x² + 9, maka du = 2x dx. Jadi x dx = du/2 dan punca menjadi u^(1/2).",
  ex14Result: "Kamiran menjadi 1/2 ∫u^(−1/2) du, kemudian gantikan semula ungkapan asal bagi u.",
  ex15Title: "Contoh 15 · Tulis x dalam sebutan u",
  ex15Eyebrow: "Apabila faktor x bukan du",
  ex15Question: "Hitung kamiran berikut.",
  ex15Step1: "Ambil u = 3x − 2. Maka x = (u + 2)/3 dan dx = du/3.",
  ex15Step2: "Gantikan x dan dx. Kembangkan polinomial dalam u dan kamirkan setiap sebutan.",
  ex15Result: "Akhir sekali, gantikan u dengan 3x − 2.",
  ex16Title: "Contoh 16 · Kuasa pecahan pada penyebut",
  ex16Eyebrow: "Samakan penyebut kuasa dahulu",
  ex16Question: "Cari kamiran berikut dengan x > 0.",
  ex16Step1: "Penyebut kuasa pecahan ialah 2 dan 3. KPK-nya 6, maka ambil x = u^6 dan dx = 6u^5 du.",
  ex16Step2: "Tulis semua kuasa x dalam sebutan u, ringkaskan pecahan, kemudian bahagikan polinomial dengan u + 1.",
  ex16Step3: "Kamirkan sebutan polinomial dan sebutan 1/(u + 1), kemudian gantikan semula u = x^(1/6).",
  ex16Result: "Hasil akhirnya:",
  challengeTitle: "Tiga cabaran untuk rakan Numatik",
  challengeEyebrow: "Mudah · Sederhana · Sukar",
  challengeIntro: "Cuba selesaikan dahulu sebelum membuka jawapan. Kemudian semak strategi dan hasil anda.",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  showSolution: "Lihat penyelesaian",
  hideSolution: "Tutup penyelesaian",
  easyQuestion: "Hitung kamiran berikut.",
  easyTip: "Fungsi dalamnya linear. Bahagikan dengan 5 selepas menaikkan kuasa.",
  mediumQuestion: "Hitung kamiran berikut.",
  mediumTip: "Pilih u = 2x² + 1. Faktor x dx hampir sama dengan du.",
  hardQuestion: "Cari kamiran berikut.",
  hardTip: "Pembilang ialah terbitan penyebut. Pola ini menghasilkan ln|u|.",
  tipsTitle: "Petua dan helah penggantian",
  tipsEyebrow: "Bekalan berwarna-warni sebelum bermula",
  tip1Title: "Cari fungsi dalam",
  tip1: "Periksa kurungan, punca atau penyebut. Ungkapan dalam yang berulang biasanya sesuai dipilih sebagai u.",
  tip2Title: "Cari terbitannya",
  tip2: "Terbitkan calon u dan bandingkan dengan faktor yang tinggal. Perhatikan pemalar pengali.",
  tip3Title: "Kekalkan pemboleh ubah yang sama",
  tip3: "Selepas menggunakan u, gantikan semua x dan dx dalam kamiran. Kembali kepada x selepas selesai.",
  tip4Title: "Semak dengan pembezaan",
  tip4: "Terbitkan jawapan akhir. Jika hasilnya sama dengan integran, penggantian anda berjaya!",
  summaryTitle: "Imbas kembali",
  summary1: "Dengan u = g(x), du = g′(x) dx.",
  summary2: "∫f(g(x))g′(x) dx = F(g(x)) + C apabila F′ = f.",
  summary3: "Bagi (ax + b)^n, ambil kira faktor a; kuasa −1 menghasilkan logaritma.",
  summary4: "Jika kuasa pecahan menyukarkan, pilih penggantian yang menghasilkan kuasa integer.",
  closing: "Hebat, rakan Numatik! Anda telah berlatih mengenal pasti fungsi dalam, menukar pemboleh ubah dan menyemak hasil dengan terbitan. Teruskan usaha—setiap soalan baharu membawa pola yang menarik!",
  back: "Kembali ke senarai Fungsi Kamiran",
};

const ja: T = {
  badge: "教師向け · 高校",
  title: "積分の工夫：置換積分",
  subtitle: "複雑な式を新しい変数に置き換えて、積分をすっきり解きましょう！",
  greeting: "置換積分で積分を簡単にする方法を見ていきましょう。",
  contextTitle: "置換積分は何に役立つ？",
  context: "置換積分は合成関数の微分、つまり連鎖律を逆向きに使う方法です。運動の変化や成長のモデルなど、変化率から量を求める場面で役立ちます。内側の式を新しい変数に置き換え、積分を簡単にします。",
  openingTitle: "10.2 不定積分の計算方法",
  openingEyebrow: "基本公式から新しい工夫へ",
  opening: "前の学習では代数関数を直接積分しました。ここでは式に合った方法を選びます。内側の関数を見つけ、変数を置き換えて、より簡単な形を積分してみましょう。",
  sectionTitle: "10.2.1 置換による不定積分",
  sectionEyebrow: "まずは見つけやすい形から",
  specialTitle: "特別な形：一次式のべき乗",
  specialText: "ax + bの変化率はaです。そのため、積分結果ではこの係数を考慮します。",
  specialPowerCaption: "nが−1でないとき：",
  specialLogCaption: "指数が−1のとき：",
  derivationTitle: "なぜ割る数が現れるの？",
  derivationBody: "連鎖律を使うと、一次式を内側にもつべき関数の導関数が分かります。この関係を逆にたどると、原始関数を内側の変化率で割る理由が見えてきます。",
  reverseRule: "結果を微分すれば、公式を確認できます。",
  mapTitle: "変数置換の流れ",
  mapAria: "内側の関数からuへ置き換え、積分結果から元へ戻す流れ図",
  mapStart: "元の形",
  mapChoose: "内側を選ぶ",
  mapReplace: "置き換える",
  mapIntegrate: "uで積分",
  mapReturn: "xに戻す",
  mapOutput: "結果",
  guideTitle: "先生のヒント",
  guideEyebrow: "関数とその導関数を探そう",
  guideBody: "積分の前に「内側の関数と、その導関数が外にも現れているかな？」と考えましょう。(2x + 1)^6なら内側は2x + 1、その導関数は2です。2が見当たらない場合は、積分の前の定数を調整します。",
  guideFormulaLabel: "パターン例：",
  exerciseTitle: "すぐに挑戦",
  exerciseBody: "内側の導関数を意識して、次の積分を求めましょう。",
  exerciseQuestion: "次の積分を計算しなさい。",
  exerciseHint: "ヒント：4x − 3の導関数は4です。",
  exerciseAnswerLabel: "答え：",
  ex11Title: "例11 · 一次式の置換",
  ex11Eyebrow: "4つの形を1つの考え方で",
  solveLabel: "解答",
  ex11Intro: "べき乗された一次式や分母にある一次式を見つけ、その内側の導関数を考慮します。",
  ex11A: "正のべき乗",
  ex11B: "指数−1",
  ex11C: "内側の係数が異なる場合",
  ex11D: "べき乗を含む分数",
  selfPractice: "自主練習：答えを書く前に、内側の関数とその導関数を言葉にしてから、4問を解き直しましょう。",
  ex12Title: "例12 · 根号の置換",
  ex12Eyebrow: "根号をべき乗で表す",
  ex12Intro: "根号は分数の指数で表せます。根号の中身をuに置き換えれば、通常のべき乗の公式を使えます。",
  rootA: "正の指数の根号",
  rootB: "内側が減少する形",
  rootC: "分母にある根号",
  rootD: "積分の前に係数がある形",
  theoremTitle: "置換積分の一般公式",
  theoremEyebrow: "連鎖律を逆に使う",
  theoremBody: "u = g(x)とおくと、du = g'(x) dxです。F'(u) = f(u)なら、内側の関数gに外側の関数fを合成した積分は次のように表せます。",
  proofTitle: "証明の考え方",
  proofBody: "連鎖律より、F(g(x))の導関数はF'(g(x))g'(x)です。F' = fなので、これはf(g(x))g'(x)です。したがってF(g(x))はその積の原始関数です。",
  theoremNote: "ポイント：置換後に残る因子がg'(x) dxと一致することを確かめましょう。",
  ex13Title: "例13 · 内側の関数を見つける",
  ex13Eyebrow: "同じパターンを3通りで見る",
  ex13Question: "置換積分を使って、次の積分を求めなさい。",
  method1Title: "方法1 · 形を見抜く",
  method1Body: "x² + 2x + 5の導関数は2x + 2で、x + 1の2倍です。したがって係数1/2を補います。",
  method2Title: "方法2 · uを使う",
  method2Body: "u = x² + 2x + 5とおくと、du = 2(x + 1) dxです。したがって(x + 1) dx = du/2です。",
  method3Title: "方法3 · 因子をそろえる",
  method3Body: "2を掛けて割り、内側の導関数を作ります。すると簡単なべき乗の積分になります。",
  ex13Result: "どの方法でも同じ答えになります。",
  interactiveTitle: "動く教材 · uへの置き換えを見よう",
  interactiveEyebrow: "ボタンを押して手順を確認",
  interactiveIntro: "「次のステップ」を押して、複雑な式が見慣れたべき乗の積分に変わる様子を見ましょう。",
  stepLabel: "ステップ",
  step1Title: "内側の関数を選ぶ",
  step1Text: "u = x² + 3とおきます。外側は4乗で、2xは内側の導関数に見えます。",
  step2Title: "置換を微分する",
  step2Text: "u = x² + 3よりdu = 2x dxです。したがって2x dx全体をduに置き換えられます。",
  step3Title: "すべて置き換える",
  step3Text: "積分は∫u⁴ duになります。べき乗の公式を使い、積分定数も忘れずに。",
  step4Title: "xに戻す",
  step4Text: "uをx² + 3に戻します。これで元の変数で原始関数が得られました！",
  nextStep: "次のステップ",
  previousStep: "前のステップ",
  restart: "アニメーションを再生",
  diagramTitle: "置換積分の流れを一目で",
  diagramInput: "元の積分",
  diagramInner: "u = g(x)とおく",
  diagramDifferential: "du = g′(x) dxとする",
  diagramNewIntegral: "uについて積分する",
  diagramAntiderivative: "原始関数を求める",
  diagramBack: "u = g(x)を戻す",
  ex14Title: "例14 · 根号と導関数の因子",
  ex14Eyebrow: "直接置換",
  ex14Question: "次の積分を求めなさい。",
  ex14Step: "u = x² + 9とおくとdu = 2x dxです。よってx dx = du/2、根号はu^(1/2)です。",
  ex14Result: "積分は1/2 ∫u^(−1/2) duとなります。最後にuを元の式に戻します。",
  ex15Title: "例15 · xをuで表す",
  ex15Eyebrow: "xの因子がduと一致しない場合",
  ex15Question: "次の積分を計算しなさい。",
  ex15Step1: "u = 3x − 2とおくと、x = (u + 2)/3、dx = du/3です。",
  ex15Step2: "xとdxを置き換え、uの多項式を展開して各項を積分します。",
  ex15Result: "最後にuを3x − 2に戻します。",
  ex16Title: "例16 · 分母の分数指数",
  ex16Eyebrow: "指数の分母をそろえる",
  ex16Question: "x > 0として、次の積分を求めなさい。",
  ex16Step1: "指数の分母は2と3で、最小公倍数は6です。x = u^6とおくとdx = 6u^5 duです。",
  ex16Step2: "xのべき乗をすべてuで表し、分数を整理してからu + 1で多項式を割ります。",
  ex16Step3: "多項式の項と1/(u + 1)を積分し、最後にu = x^(1/6)を戻します。",
  ex16Result: "答えは次のとおりです。",
  challengeTitle: "Numatikの仲間への3つの挑戦",
  challengeEyebrow: "基本 · 標準 · 発展",
  challengeIntro: "まず自分で解いてから解答を開き、考え方と答えを確認しましょう。",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  showSolution: "解答を見る",
  hideSolution: "解答を閉じる",
  easyQuestion: "次の積分を計算しなさい。",
  easyTip: "内側は一次式です。新しい指数で割るとき、5も考慮しましょう。",
  mediumQuestion: "次の積分を計算しなさい。",
  mediumTip: "u = 2x² + 1とおきます。x dxはduに近い形です。",
  hardQuestion: "次の積分を求めなさい。",
  hardTip: "分子は分母の導関数です。この形はln|u|につながります。",
  tipsTitle: "置換積分のコツ",
  tipsEyebrow: "色とりどりのヒントを使おう",
  tip1Title: "内側を探す",
  tip1: "かっこ、根号、分母の中を見ましょう。繰り返し現れる式はuの候補です。",
  tip2Title: "その導関数を探す",
  tip2: "候補uを微分し、残った因子と比べます。定数倍にも注意しましょう。",
  tip3Title: "変数を混ぜない",
  tip3: "uを使ったら、積分内のxとdxをすべて置き換えます。積分後にxへ戻します。",
  tip4Title: "微分して確かめる",
  tip4: "最後の答えを微分して被積分関数に戻れば、置換は成功です！",
  summaryTitle: "ポイントのおさらい",
  summary1: "u = g(x)とおくとdu = g′(x) dxです。",
  summary2: "F′ = fなら∫f(g(x))g′(x) dx = F(g(x)) + Cです。",
  summary3: "(ax + b)^nでは係数aを考慮します。指数−1の場合は対数です。",
  summary4: "分数指数が扱いにくいときは、整数指数に変わる置換を選びます。",
  closing: "よくできました、Numatikの仲間たち！内側の関数を見つけ、変数を置き換え、導関数で答えを確かめる練習ができました。次の問題にも元気に挑戦しましょう！",
  back: "積分関数の一覧に戻る",
};

const zhCN: T = {
  badge: "教师空间 · 高中",
  title: "积分技巧：换元积分",
  subtitle: "把复杂的表达式换成新变量，让积分计算变简单！",
  greeting: "一起来看看如何用换元法简化积分。",
  contextTitle: "换元法有什么用？",
  context: "换元法帮助我们反向使用复合函数求导的链式法则。当一个函数嵌套在另一个函数中时，这种方法很有用，例如研究运动变化、描述增长模型，或根据变化率求出某个量。把内层表达式换成新变量，积分就会更简洁。",
  openingTitle: "10.2 不定积分的计算技巧",
  openingEyebrow: "从基本公式走向新策略",
  opening: "上一节我们直接计算了代数函数的积分。现在要根据表达式选择合适的方法。本节学习换元法：找出内层函数，更换变量，再对更简单的形式积分。",
  sectionTitle: "10.2.1 用换元法求不定积分",
  sectionEyebrow: "先从容易识别的形式开始",
  specialTitle: "特殊形式：一次函数的幂",
  specialText: "对于ax + b，内层函数的变化率是a，所以积分结果要考虑这个因子。",
  specialPowerCaption: "当n不等于−1时：",
  specialLogCaption: "指数为−1时：",
  derivationTitle: "为什么要除以这个因子？",
  derivationBody: "链式法则可以求出一次内层函数的幂的导数。反过来观察这个关系，就能明白原函数为什么要除以内层函数的变化率。",
  reverseRule: "对结果求导，就能检查公式是否正确。",
  mapTitle: "变量替换流程图",
  mapAria: "换元流程图：从内层函数换成u，再回到积分结果",
  mapStart: "原来的形式",
  mapChoose: "选出内层部分",
  mapReplace: "进行替换",
  mapIntegrate: "对u积分",
  mapReturn: "换回x",
  mapOutput: "结果",
  guideTitle: "教师提示",
  guideEyebrow: "寻找函数与它的导数",
  guideBody: "积分前先问：“内层函数的导数是否也出现在外面？”例如(2x + 1)^6中，内层是2x + 1，导数为2。如果缺少因子2，可以调整积分前的常数。",
  guideFormulaLabel: "规律示例：",
  exerciseTitle: "快速试一试",
  exerciseBody: "计算下面的积分，注意内层函数的导数因子。",
  exerciseQuestion: "计算下面的不定积分。",
  exerciseHint: "提示：4x − 3的导数是4。",
  exerciseAnswerLabel: "核对：",
  ex11Title: "例11 · 一次式的换元",
  ex11Eyebrow: "四种形式，一个思路",
  solveLabel: "解答",
  ex11Intro: "观察被乘方的一次式或分母中的一次式，并考虑内层函数的导数。",
  ex11A: "正整数幂",
  ex11B: "指数−1",
  ex11C: "内层系数不同",
  ex11D: "含幂次的分式",
  selfPractice: "自主练习：重新完成四题，先说出内层函数及其导数，再写出结果。",
  ex12Title: "例12 · 根式的换元",
  ex12Eyebrow: "把根号改写为幂",
  ex12Intro: "根式可以写成分数指数。把根号内的表达式换成u后，就能照常使用幂函数积分公式。",
  rootA: "正指数根式",
  rootB: "内层函数递减",
  rootC: "根式在分母",
  rootD: "积分前有系数",
  theoremTitle: "换元法的一般公式",
  theoremEyebrow: "反向使用链式法则",
  theoremBody: "令u = g(x)，则du = g'(x) dx。若F'(u) = f(u)，则外层函数f作用于内层函数g的积分可写成下面的形式。",
  proofTitle: "证明思路",
  proofBody: "根据链式法则，F(g(x))的导数是F'(g(x))g'(x)。因为F' = f，所以它等于f(g(x))g'(x)。因此，F(g(x))就是该乘积的一个原函数。",
  theoremNote: "关键：换元后剩下的因子要与g'(x) dx匹配。",
  ex13Title: "例13 · 找出内层函数",
  ex13Eyebrow: "从三个角度观察同一规律",
  ex13Question: "用换元法计算下面的积分。",
  method1Title: "方法1 · 直接识别",
  method1Body: "x² + 2x + 5的导数是2x + 2，也就是x + 1的两倍。因此需要补上系数1/2。",
  method2Title: "方法2 · 设u",
  method2Body: "令u = x² + 2x + 5，则du = 2(x + 1) dx，所以(x + 1) dx = du/2。",
  method3Title: "方法3 · 补齐因子",
  method3Body: "乘以并除以2，让内层函数的导数显现出来。积分便变成简单的幂函数积分。",
  ex13Result: "三种方法得到相同结果：",
  interactiveTitle: "互动动画 · 跟着u一起变换",
  interactiveEyebrow: "点击按钮逐步观察",
  interactiveIntro: "点击“下一步”，观察复杂形式如何变成熟悉的幂函数积分。",
  stepLabel: "步骤",
  step1Title: "确定内层函数",
  step1Text: "令u = x² + 3。外层是四次幂，而2x看起来正是内层函数的导数。",
  step2Title: "求出替换后的微分",
  step2Text: "由u = x² + 3，得到du = 2x dx。因此可以把整个因子2x dx替换为du。",
  step3Title: "完成所有替换",
  step3Text: "积分变成∫u⁴ du。现在使用幂函数积分公式，并别忘了积分常数。",
  step4Title: "换回x",
  step4Text: "把u换回x² + 3。完成了——我们得到了原变量下的原函数！",
  nextStep: "下一步",
  previousStep: "上一步",
  restart: "重新播放动画",
  diagramTitle: "一图看懂换元过程",
  diagramInput: "原积分",
  diagramInner: "设u = g(x)",
  diagramDifferential: "写出du = g′(x) dx",
  diagramNewIntegral: "改写成关于u的积分",
  diagramAntiderivative: "求原函数",
  diagramBack: "代回u = g(x)",
  ex14Title: "例14 · 根式与导数因子",
  ex14Eyebrow: "直接换元",
  ex14Question: "求下面的不定积分。",
  ex14Step: "令u = x² + 9，则du = 2x dx。因此x dx = du/2，根式可写成u^(1/2)。",
  ex14Result: "积分变为1/2 ∫u^(−1/2) du，最后把u换回原来的表达式。",
  ex15Title: "例15 · 用u表示x",
  ex15Eyebrow: "当因子x不等于du时",
  ex15Question: "计算下面的不定积分。",
  ex15Step1: "令u = 3x − 2，则x = (u + 2)/3，dx = du/3。",
  ex15Step2: "同时替换x和dx，将关于u的多项式展开后逐项积分。",
  ex15Result: "最后把u换回3x − 2。",
  ex16Title: "例16 · 分母中的分数指数",
  ex16Eyebrow: "先统一指数的分母",
  ex16Question: "当x > 0时，求下面的不定积分。",
  ex16Step1: "分数指数的分母是2和3，最小公倍数为6。令x = u^6，于是dx = 6u^5 du。",
  ex16Step2: "把所有x的幂改写为u的幂，化简分式，再用u + 1除多项式。",
  ex16Step3: "积分多项式项和1/(u + 1)，最后代回u = x^(1/6)。",
  ex16Result: "最终结果：",
  challengeTitle: "给Numatik同学的三个挑战",
  challengeEyebrow: "简单 · 中等 · 困难",
  challengeIntro: "先自己尝试，再打开解答检查思路和结果。",
  easyLabel: "简单",
  mediumLabel: "中等",
  hardLabel: "困难",
  showSolution: "查看解答",
  hideSolution: "收起解答",
  easyQuestion: "计算下面的不定积分。",
  easyTip: "内层是一次式。乘方后要除以5。",
  mediumQuestion: "计算下面的不定积分。",
  mediumTip: "令u = 2x² + 1。因子x dx与du只差一个常数。",
  hardQuestion: "求下面的不定积分。",
  hardTip: "分子是分母的导数，这种形式会得到ln|u|。",
  tipsTitle: "换元法的小技巧",
  tipsEyebrow: "开始前收好这份彩色工具包",
  tip1Title: "寻找内层函数",
  tip1: "观察括号、根号或分母内部。重复出现的内层表达式通常适合作为u。",
  tip2Title: "寻找它的导数",
  tip2: "对候选u求导，并与剩余因子比较。别忘了检查常数倍。",
  tip3Title: "不要混用变量",
  tip3: "换成u后，把积分中的所有x和dx都替换。积分完成后再换回x。",
  tip4Title: "求导检查",
  tip4: "对最终答案求导。如果得到原来的被积函数，换元就成功了！",
  summaryTitle: "快速回顾",
  summary1: "令u = g(x)，则du = g′(x) dx。",
  summary2: "若F′ = f，则∫f(g(x))g′(x) dx = F(g(x)) + C。",
  summary3: "对于(ax + b)^n，要考虑系数a；指数为−1时使用对数。",
  summary4: "分数指数不方便时，选择能把它们变成整数指数的换元。",
  closing: "太棒了，Numatik的同学们！你们练习了寻找内层函数、替换变量和用导数检查答案。继续加油，每道新题都藏着一个规律！",
  back: "返回积分函数列表",
};

const ru: T = {
  badge: "Для учителей · Старшая школа",
  title: "Методы интегрирования: замена переменной",
  subtitle: "Заменим сложное выражение новой переменной и упростим интеграл!",
  greeting: "Посмотрим, как замена переменной упрощает интегралы.",
  contextTitle: "Зачем нужна замена переменной?",
  context: "Замена переменной помогает обратить правило цепочки. Она полезна, когда одна функция входит в другую: например, при описании движения, моделировании роста или нахождении величины по скорости её изменения. Заменим внутреннее выражение новой переменной — и интеграл станет проще.",
  openingTitle: "10.2 Методы неопределённого интегрирования",
  openingEyebrow: "От основных правил к новой стратегии",
  opening: "В предыдущем разделе мы интегрировали алгебраические функции напрямую. Теперь выберем метод, подходящий к выражению. Здесь изучается замена переменной: найдём внутреннюю функцию, заменим переменную и проинтегрируем более простую форму.",
  sectionTitle: "10.2.1 Нахождение неопределённого интеграла заменой",
  sectionEyebrow: "Начнём с легко узнаваемой формы",
  specialTitle: "Особый случай: степень линейной функции",
  specialText: "Для выражения ax + b скорость изменения внутренней функции равна a. Поэтому этот множитель нужно учесть в результате интегрирования.",
  specialPowerCaption: "Если n не равно −1:",
  specialLogCaption: "При показателе −1:",
  derivationTitle: "Откуда берётся делитель?",
  derivationBody: "Правило цепочки позволяет найти производную степени линейной внутренней функции. Если обратить эту связь, становится понятно, почему первообразную нужно разделить на скорость изменения внутренней функции.",
  reverseRule: "Формулу можно проверить, продифференцировав результат.",
  mapTitle: "Схема замены переменной",
  mapAria: "Схема перехода от внутренней функции к u и обратно к результату интегрирования",
  mapStart: "Исходная форма",
  mapChoose: "Выбрать внутреннюю часть",
  mapReplace: "Заменить",
  mapIntegrate: "По u",
  mapReturn: "Вернуться к x",
  mapOutput: "Результат",
  guideTitle: "Подсказка учителю",
  guideEyebrow: "Ищем функцию и её производную",
  guideBody: "Перед интегрированием спросите себя: «Есть ли внутренняя функция, производная которой тоже присутствует снаружи?» Например, в (2x + 1)^6 внутренняя функция — 2x + 1, её производная равна 2. Если множителя 2 нет, скорректируйте коэффициент перед интегралом.",
  guideFormulaLabel: "Пример закономерности:",
  exerciseTitle: "Быстрая задача",
  exerciseBody: "Найдите интеграл, учитывая производную внутренней функции.",
  exerciseQuestion: "Вычислите следующий неопределённый интеграл.",
  exerciseHint: "Подсказка: производная 4x − 3 равна 4.",
  exerciseAnswerLabel: "Проверьте:",
  ex11Title: "Пример 11 · Замена в линейных выражениях",
  ex11Eyebrow: "Четыре формы — одна идея",
  solveLabel: "Решение",
  ex11Intro: "Обратите внимание на линейное выражение в степени или в знаменателе. Учтите производную внутренней функции.",
  ex11A: "Положительная степень",
  ex11B: "Показатель −1",
  ex11C: "Другой коэффициент внутри",
  ex11D: "Дробь со степенью",
  selfPractice: "Самостоятельная работа: решите задания ещё раз, сначала назвав внутреннюю функцию и её производную.",
  ex12Title: "Пример 12 · Замена в выражениях с корнями",
  ex12Eyebrow: "Запишем корни как степени",
  ex12Intro: "Корень можно записать дробной степенью. Заменив выражение под корнем на u, применяем обычное степенное правило.",
  rootA: "Корень с положительной степенью",
  rootB: "Убывающая внутренняя функция",
  rootC: "Корень в знаменателе",
  rootD: "Коэффициент перед интегралом",
  theoremTitle: "Общее правило замены переменной",
  theoremEyebrow: "Обращаем правило цепочки",
  theoremBody: "Пусть u = g(x), тогда du = g'(x) dx. Если F'(u) = f(u), интеграл внешней функции f от внутренней функции g записывается так.",
  proofTitle: "Идея доказательства",
  proofBody: "По правилу цепочки производная F(g(x)) равна F'(g(x))g'(x). Поскольку F' = f, получаем f(g(x))g'(x). Значит, F(g(x)) — первообразная этого произведения.",
  theoremNote: "Главное: множитель g'(x) dx должен совпасть с оставшейся частью после замены.",
  ex13Title: "Пример 13 · Находим внутреннюю функцию",
  ex13Eyebrow: "Три взгляда на одну закономерность",
  ex13Question: "Найдите следующий интеграл методом замены переменной.",
  method1Title: "Способ 1 · Сразу увидеть",
  method1Body: "Производная x² + 2x + 5 равна 2x + 2, то есть вдвое больше множителя x + 1. Значит, нужен коэффициент 1/2.",
  method2Title: "Способ 2 · Ввести u",
  method2Body: "Пусть u = x² + 2x + 5. Тогда du = 2(x + 1) dx, следовательно (x + 1) dx = du/2.",
  method3Title: "Способ 3 · Дополнить множитель",
  method3Body: "Домножим и разделим на 2, чтобы выделить производную внутренней функции. Интеграл станет простым степенным.",
  ex13Result: "Все три способа дают один ответ:",
  interactiveTitle: "Интерактивная анимация · следим за заменой на u",
  interactiveEyebrow: "Нажимайте кнопку для перехода по шагам",
  interactiveIntro: "Нажмите «Следующий шаг» и проследите, как сложное выражение превращается в знакомый степенной интеграл.",
  stepLabel: "Шаг",
  step1Title: "Выберем внутреннюю функцию",
  step1Text: "Положим u = x² + 3. Внешняя степень равна четырём, а 2x похоже на производную внутренней функции.",
  step2Title: "Найдём дифференциал замены",
  step2Text: "Из u = x² + 3 получаем du = 2x dx. Значит, весь множитель 2x dx можно заменить на du.",
  step3Title: "Заменим все части",
  step3Text: "Интеграл становится ∫u⁴ du. Примените степенное правило и не забудьте константу интегрирования.",
  step4Title: "Вернёмся к x",
  step4Text: "Заменим u на x² + 3. Готово — первообразная записана через исходную переменную!",
  nextStep: "Следующий шаг",
  previousStep: "Предыдущий шаг",
  restart: "Повторить анимацию",
  diagramTitle: "Весь процесс замены одним взглядом",
  diagramInput: "Исходный интеграл",
  diagramInner: "Положить u = g(x)",
  diagramDifferential: "Записать du = g′(x) dx",
  diagramNewIntegral: "Перейти к интегралу по u",
  diagramAntiderivative: "Найти первообразную",
  diagramBack: "Вернуть u = g(x)",
  ex14Title: "Пример 14 · Корень и множитель-производная",
  ex14Eyebrow: "Прямая замена",
  ex14Question: "Найдите следующий неопределённый интеграл.",
  ex14Step: "Пусть u = x² + 9, тогда du = 2x dx. Следовательно, x dx = du/2, а корень равен u^(1/2).",
  ex14Result: "Получаем 1/2 ∫u^(−1/2) du, затем возвращаем исходное выражение вместо u.",
  ex15Title: "Пример 15 · Выражаем x через u",
  ex15Eyebrow: "Когда множитель x не совпадает с du",
  ex15Question: "Вычислите следующий неопределённый интеграл.",
  ex15Step1: "Пусть u = 3x − 2. Тогда x = (u + 2)/3 и dx = du/3.",
  ex15Step2: "Замените x и dx, раскройте многочлен по u и проинтегрируйте каждое слагаемое.",
  ex15Result: "В конце замените u обратно на 3x − 2.",
  ex16Title: "Пример 16 · Дробные степени в знаменателе",
  ex16Eyebrow: "Сначала уравняем знаменатели показателей",
  ex16Question: "Найдите следующий неопределённый интеграл, если x > 0.",
  ex16Step1: "Знаменатели дробных показателей — 2 и 3, их НОК равен 6. Положим x = u^6, тогда dx = 6u^5 du.",
  ex16Step2: "Выразите все степени x через u, упростите дробь и разделите многочлен на u + 1.",
  ex16Step3: "Проинтегрируйте многочлен и 1/(u + 1), затем верните u = x^(1/6).",
  ex16Result: "Ответ:",
  challengeTitle: "Три задания для друзей Numatik",
  challengeEyebrow: "Лёгкий · Средний · Сложный",
  challengeIntro: "Сначала попробуйте решить сами, затем откройте решение и проверьте ход мыслей.",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  showSolution: "Показать решение",
  hideSolution: "Скрыть решение",
  easyQuestion: "Вычислите следующий неопределённый интеграл.",
  easyTip: "Внутри линейное выражение. После увеличения степени разделите также на 5.",
  mediumQuestion: "Вычислите следующий неопределённый интеграл.",
  mediumTip: "Положите u = 2x² + 1. Множитель x dx почти совпадает с du.",
  hardQuestion: "Найдите следующий неопределённый интеграл.",
  hardTip: "Числитель — производная знаменателя. Такой вид приводит к ln|u|.",
  tipsTitle: "Советы и приёмы замены",
  tipsEyebrow: "Яркие подсказки перед началом",
  tip1Title: "Найдите внутреннюю функцию",
  tip1: "Посмотрите на скобки, корни и знаменатели. Повторяющееся внутреннее выражение часто удобно выбрать за u.",
  tip2Title: "Найдите её производную",
  tip2: "Найдите производную выбранного u и сравните её с оставшимся множителем. Учитывайте постоянные коэффициенты.",
  tip3Title: "Не смешивайте переменные",
  tip3: "После введения u замените все x и dx в интеграле. Вернитесь к x после интегрирования.",
  tip4Title: "Проверьте производной",
  tip4: "Найдите производную итогового ответа. Если получили подынтегральную функцию, замена выполнена верно!",
  summaryTitle: "Краткое повторение",
  summary1: "Если u = g(x), то du = g′(x) dx.",
  summary2: "При F′ = f: ∫f(g(x))g′(x) dx = F(g(x)) + C.",
  summary3: "Для (ax + b)^n учитывайте коэффициент a; при показателе −1 получается логарифм.",
  summary4: "Если дробные показатели неудобны, выберите замену, превращающую их в целые степени.",
  closing: "Отличная работа, друзья Numatik! Вы потренировались находить внутреннюю функцию, менять переменную и проверять ответ производной. Продолжайте — в каждой новой задаче можно найти закономерность!",
  back: "Назад к списку интегралов",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const Panel = ({ title, eyebrow, icon, children }: { title: string; eyebrow: string; icon: React.ReactNode; children: React.ReactNode }) => (
  <section className="overflow-hidden rounded-3xl border border-cyan-200/20 bg-slate-950/65 shadow-xl shadow-cyan-950/15 backdrop-blur">
    <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-cyan-300/[.06] via-violet-300/[.04] to-amber-300/[.06] px-5 py-4">
      <span className="rounded-xl bg-cyan-300/10 p-2 text-cyan-100">{icon}</span>
      <div>
        <p className="text-[10px] font-black uppercase tracking-[.18em] text-cyan-200/60">{eyebrow}</p>
        <h2 className="font-display text-lg font-bold text-white">{title}</h2>
      </div>
    </div>
    <div className="space-y-4 p-5 text-sm leading-7 text-slate-200">{children}</div>
  </section>
);

const Formula = ({ math }: { math: string }) => (
  <div className="overflow-x-auto rounded-2xl border border-cyan-200/20 bg-gradient-to-r from-cyan-300/[.055] to-violet-300/[.055] px-3 py-2 text-center text-cyan-100">
    <BlockMath math={math} />
  </div>
);

const ExampleCard = ({ title, question, children, tone = "violet" }: { title: string; question: React.ReactNode; children: React.ReactNode; tone?: "violet" | "emerald" | "amber" | "rose" }) => {
  const tones = {
    violet: "border-violet-200/20 from-violet-200/[.06] to-cyan-200/[.025]",
    emerald: "border-emerald-200/20 from-emerald-200/[.06] to-cyan-200/[.025]",
    amber: "border-amber-200/20 from-amber-200/[.07] to-orange-200/[.025]",
    rose: "border-rose-200/20 from-rose-200/[.06] to-violet-200/[.025]",
  };
  return (
    <article className={`space-y-3 rounded-2xl border bg-gradient-to-br p-4 ${tones[tone]}`}>
      <h3 className="font-display text-sm font-bold text-white">{title}</h3>
      <p className="rounded-xl bg-black/25 p-3 text-white">{question}</p>
      <div className="space-y-3 text-slate-200">{children}</div>
    </article>
  );
};

const FlowDiagram = ({ t, id }: { t: T; id: string }) => (
  <div className="overflow-x-auto rounded-2xl border border-emerald-200/20 bg-emerald-200/[.035] p-3">
    <svg viewBox="0 0 900 290" role="img" aria-label={t.mapAria} className="mx-auto min-w-[720px] max-w-full">
      <defs>
        <linearGradient id={`substitution-gradient-${id}`} x1="0" x2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
        <marker id={`substitution-arrow-${id}`} markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth">
          <path d="M0,0 L0,6 L9,3 z" fill="#67e8f9" />
        </marker>
      </defs>
      <text x="450" y="30" textAnchor="middle" fill="#a5f3fc" fontSize="18" fontWeight="700">{t.mapTitle}</text>
      <g fill="#111b35" stroke={`url(#substitution-gradient-${id})`} strokeWidth="2">
        <rect x="25" y="90" width="145" height="74" rx="14" />
        <rect x="205" y="90" width="145" height="74" rx="14" />
        <rect x="385" y="90" width="145" height="74" rx="14" />
        <rect x="565" y="90" width="145" height="74" rx="14" />
        <rect x="745" y="90" width="130" height="74" rx="14" />
      </g>
      <g fill="#f8fafc" fontSize="14" fontWeight="600" textAnchor="middle">
        <text x="97" y="120"><tspan x="97">{t.mapStart}</tspan><tspan x="97" dy="22">∫f(g(x))g′(x)dx</tspan></text>
        <text x="277" y="120"><tspan x="277">{t.mapChoose}</tspan><tspan x="277" dy="22">u = g(x)</tspan></text>
        <text x="457" y="120"><tspan x="457">{t.mapReplace}</tspan><tspan x="457" dy="22">du = g′(x)dx</tspan></text>
        <text x="637" y="120"><tspan x="637">{t.mapIntegrate}</tspan><tspan x="637" dy="22">∫f(u)du</tspan></text>
        <text x="810" y="120"><tspan x="810">{t.mapOutput}</tspan><tspan x="810" dy="22">F(g(x))+C</tspan></text>
      </g>
      <g fill="none" stroke="#67e8f9" strokeWidth="3" markerEnd={`url(#substitution-arrow-${id})`}>
        <path d="M172 127 H195" />
        <path d="M352 127 H375" />
        <path d="M532 127 H555" />
        <path d="M712 127 H735" />
      </g>
      <path d="M810 176 C810 250 95 250 95 176" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="7 7" markerEnd={`url(#substitution-arrow-${id})`} />
      <text x="450" y="239" textAnchor="middle" fill="#fde68a" fontSize="14" fontWeight="600">{t.mapReturn}</text>
    </svg>
  </div>
);

const InteractiveSubstitution = ({ t }: { t: T }) => {
  const [step, setStep] = useState(0);
  const stepTitles = [t.step1Title, t.step2Title, t.step3Title, t.step4Title];
  const stepTexts = [t.step1Text, t.step2Text, t.step3Text, t.step4Text];
  const stepMath = [
    "\\int 2x(x^2+3)^4\\,dx",
    "u=x^2+3,\\qquad du=2x\\,dx",
    "\\int 2x(x^2+3)^4\\,dx=\\int u^4\\,du",
    "\\frac{u^5}{5}+C=\\frac{(x^2+3)^5}{5}+C",
  ];

  return (
    <div className="rounded-3xl border border-fuchsia-200/20 bg-gradient-to-br from-fuchsia-400/[.08] via-violet-400/[.06] to-cyan-400/[.08] p-5">
      <div className="mb-4 flex items-center gap-3">
        <span className="rounded-xl bg-fuchsia-300/15 p-2 text-fuchsia-100"><Play className="h-5 w-5" aria-hidden="true" /></span>
        <div>
          <p className="text-[10px] font-black uppercase tracking-[.18em] text-fuchsia-200/65">{t.interactiveEyebrow}</p>
          <h3 className="font-display text-lg font-bold text-white">{t.interactiveTitle}</h3>
        </div>
      </div>
      <p className="mb-4 text-sm leading-relaxed text-white/75">{t.interactiveIntro}</p>
      <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-100">{t.stepLabel} {step + 1} / 4</span>
          <div className="flex gap-1.5" aria-hidden="true">
            {stepTitles.map((label, index) => <span key={label} className={`h-2 w-7 rounded-full transition-colors ${index <= step ? "bg-gradient-to-r from-cyan-300 to-fuchsia-300" : "bg-white/15"}`} />)}
          </div>
        </div>
        <h4 className="font-display text-base font-bold text-amber-100">{stepTitles[step]}</h4>
        <p className="mt-1 text-sm leading-relaxed text-slate-300">{stepTexts[step]}</p>
        <div className="mt-3 overflow-x-auto rounded-xl border border-cyan-200/15 bg-cyan-200/[.04] px-3 py-1 text-center text-cyan-100" aria-live="polite">
          <BlockMath math={stepMath[step]} />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap justify-between gap-2">
        <button type="button" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0} className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[.04] px-4 py-2 text-sm text-white/80 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t.previousStep}
        </button>
        {step < 3 ? (
          <button type="button" onClick={() => setStep((current) => Math.min(3, current + 1))} className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-50 transition hover:bg-cyan-300/20">
            {t.nextStep} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button type="button" onClick={() => setStep(0)} className="inline-flex items-center gap-2 rounded-xl border border-fuchsia-200/30 bg-fuchsia-300/10 px-4 py-2 text-sm font-semibold text-fuchsia-50 transition hover:bg-fuchsia-300/20">
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> {t.restart}
          </button>
        )}
      </div>
    </div>
  );
};

const Challenge = ({ label, question, questionMath, hint, solution, tone, t }: { label: string; question: string; questionMath: string; hint: string; solution: string; tone: "emerald" | "amber" | "rose"; t: T }) => {
  const [open, setOpen] = useState(false);
  const tones = {
    emerald: "border-emerald-300/25 bg-emerald-300/[.055] text-emerald-100",
    amber: "border-amber-300/25 bg-amber-300/[.055] text-amber-100",
    rose: "border-rose-300/25 bg-rose-300/[.055] text-rose-100",
  };
  return (
    <article className={`rounded-2xl border p-4 ${tones[tone]}`}>
      <h3 className="font-display text-sm font-black uppercase tracking-wider">{label}</h3>
      <p className="mt-2 text-sm text-white">{question} <InlineMath math={questionMath} /></p>
      <p className="mt-2 text-xs leading-relaxed text-white/65">{hint}</p>
      <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)} className="mt-3 rounded-lg border border-white/15 bg-black/15 px-3 py-2 text-xs font-semibold text-white transition hover:bg-black/25">
        {open ? t.hideSolution : t.showSolution}
      </button>
      {open && <div className="mt-3 rounded-xl bg-slate-950/50 p-2 text-cyan-100"><BlockMath math={solution} /></div>}
    </article>
  );
};

const SmaIntegralSubstitusiPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const examples11 = [
    { label: t.ex11A, question: "(3x+2)^5", math: "\\int(3x+2)^5\\,dx=\\frac{(3x+2)^6}{18}+C" },
    { label: t.ex11B, question: "\\frac{4}{2x-1}", math: "\\int\\frac{4}{2x-1}\\,dx=2\\ln|2x-1|+C" },
    { label: t.ex11C, question: "5(2-3x)^4", math: "\\int 5(2-3x)^4\\,dx=-\\frac{1}{3}(2-3x)^5+C" },
    { label: t.ex11D, question: "\\frac{8}{(4x+3)^2}", math: "\\int\\frac{8}{(4x+3)^2}\\,dx=-\\frac{2}{4x+3}+C" },
  ];
  const examples12 = [
    { label: t.rootA, question: "\\sqrt{2x+5}", math: "\\int\\sqrt{2x+5}\\,dx=\\frac{1}{3}(2x+5)^{3/2}+C" },
    { label: t.rootB, question: "\\sqrt{7-2x}", math: "\\int\\sqrt{7-2x}\\,dx=-\\frac{1}{3}(7-2x)^{3/2}+C" },
    { label: t.rootC, question: "\\frac{1}{\\sqrt{3x+4}}", math: "\\int\\frac{dx}{\\sqrt{3x+4}}=\\frac{2}{3}\\sqrt{3x+4}+C" },
    { label: t.rootD, question: "\\frac{4}{\\sqrt{2x+3}}", math: "\\int\\frac{4\\,dx}{\\sqrt{2x+3}}=4\\sqrt{2x+3}+C" },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#070b23] text-white">
      <Starfield />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[540px] bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.2),_transparent_65%)]" />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/integral-fungsi" />
      <main className="relative z-10 mx-auto w-full max-w-5xl space-y-5 px-4 pb-20 pt-16">
        <header className="rounded-[2rem] border border-cyan-200/30 bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-violet-600/20 p-6 text-center shadow-2xl shadow-cyan-950/30 md:p-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-cyan-200/10 px-4 py-2 text-[10px] font-black uppercase tracking-[.18em] text-cyan-100">
            <Sparkles className="h-4 w-4 text-amber-200" aria-hidden="true" /> {t.badge}
          </div>
          <h1 className="font-display text-3xl font-black leading-tight text-cyan-100 md:text-5xl">{t.title}</h1>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-white/70 md:text-base">{t.subtitle}</p>
          <p className="mx-auto mt-5 max-w-3xl rounded-2xl border border-amber-200/20 bg-amber-300/[.07] p-4 font-display text-base font-semibold leading-relaxed text-amber-50 md:text-lg">{t.greeting}</p>
        </header>

        <Panel title={t.contextTitle} eyebrow={t.openingEyebrow} icon={<Lightbulb className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.context}</p>
        </Panel>

        <Panel title={t.openingTitle} eyebrow={t.openingEyebrow} icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.opening}</p>
        </Panel>

        <Panel title={t.sectionTitle} eyebrow={t.sectionEyebrow} icon={<Target className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.specialText}</p>
          <p className="font-semibold text-cyan-100">{t.specialPowerCaption}</p>
          <Formula math="\int(ax+b)^n\,dx=\frac{(ax+b)^{n+1}}{a(n+1)}+C,\qquad a\ne0,\ n\ne-1" />
          <p className="font-semibold text-cyan-100">{t.specialLogCaption}</p>
          <Formula math="\int\frac{dx}{ax+b}=\frac{1}{a}\ln|ax+b|+C,\qquad a\ne0" />
          <p>{t.derivationBody}</p>
          <Formula math="\frac{d}{dx}\left(\frac{(ax+b)^{n+1}}{a(n+1)}\right)=(ax+b)^n" />
          <p>{t.reverseRule}</p>
          <FlowDiagram t={t} id="linear-case" />
        </Panel>

        <Panel title={t.guideTitle} eyebrow={t.guideEyebrow} icon={<Lightbulb className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.guideBody}</p>
          <p className="font-semibold text-amber-100">{t.guideFormulaLabel}</p>
          <Formula math="\int(2x+1)^6\,dx=\frac{(2x+1)^7}{14}+C" />
          <p>{t.exerciseBody}</p>
          <p>{t.exerciseQuestion}</p>
          <Formula math="\int(4x-3)^5\,dx" />
          <p className="text-white/70">{t.exerciseHint}</p>
          <p className="font-semibold text-emerald-100">{t.exerciseAnswerLabel}</p>
          <Formula math="\int(4x-3)^5\,dx=\frac{(4x-3)^6}{24}+C" />
        </Panel>

        <Panel title={t.ex11Title} eyebrow={t.ex11Eyebrow} icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.ex11Intro}</p>
          <div className="grid gap-3 md:grid-cols-2">
            {examples11.map((item, index) => (
              <ExampleCard key={item.label} title={`${t.solveLabel} ${index + 1} · ${item.label}`} question={<InlineMath math={`\\int ${item.question}\\,dx`} />}>
                <Formula math={item.math} />
              </ExampleCard>
            ))}
          </div>
          <p className="rounded-xl border border-amber-200/15 bg-amber-200/[.045] p-3 text-amber-50/85">{t.selfPractice}</p>
        </Panel>

        <Panel title={t.ex12Title} eyebrow={t.ex12Eyebrow} icon={<Target className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.ex12Intro}</p>
          <div className="grid gap-3 md:grid-cols-2">
            {examples12.map((item, index) => (
              <ExampleCard key={item.label} title={`${t.solveLabel} ${index + 1} · ${item.label}`} question={<InlineMath math={`\\int ${item.question}\\,dx`} />} tone="emerald">
                <Formula math={item.math} />
              </ExampleCard>
            ))}
          </div>
        </Panel>

        <Panel title={t.theoremTitle} eyebrow={t.theoremEyebrow} icon={<CheckCircle2 className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.theoremBody}</p>
          <Formula math="\int f(g(x))g'(x)\,dx=F(g(x))+C,\qquad F'(u)=f(u)" />
          <p className="font-semibold text-violet-100">{t.proofTitle}</p>
          <p>{t.proofBody}</p>
          <Formula math="\frac{d}{dx}F(g(x))=F'(g(x))g'(x)=f(g(x))g'(x)" />
          <p className="rounded-xl border border-amber-200/15 bg-amber-200/[.045] p-3 text-amber-50/85">{t.theoremNote}</p>
          <FlowDiagram t={t} id="general-rule" />
        </Panel>

        <Panel title={t.ex13Title} eyebrow={t.ex13Eyebrow} icon={<Sparkles className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.ex13Question}</p>
          <Formula math="\int(x^2+2x+5)^6(x+1)\,dx" />
          <div className="grid gap-3 md:grid-cols-3">
            <ExampleCard title={t.method1Title} question={t.method1Body} tone="violet">
              <Formula math="\frac{d}{dx}(x^2+2x+5)=2(x+1)" />
            </ExampleCard>
            <ExampleCard title={t.method2Title} question={t.method2Body} tone="emerald">
              <Formula math="u=x^2+2x+5,\qquad du=2(x+1)dx" />
            </ExampleCard>
            <ExampleCard title={t.method3Title} question={t.method3Body} tone="amber">
              <Formula math="\int\frac{1}{2}(2x+2)(x^2+2x+5)^6dx" />
            </ExampleCard>
          </div>
          <p>{t.ex13Result}</p>
          <Formula math="\int(x^2+2x+5)^6(x+1)dx=\frac{(x^2+2x+5)^7}{14}+C" />
        </Panel>

        <InteractiveSubstitution t={t} />

        <Panel title={t.diagramTitle} eyebrow={t.theoremEyebrow} icon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}>
          <FlowDiagram t={t} id="overview" />
        </Panel>

        <Panel title={t.ex14Title} eyebrow={t.ex14Eyebrow} icon={<Target className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.ex14Question}</p>
          <Formula math="\int\frac{x}{\sqrt{x^2+9}}\,dx" />
          <p>{t.ex14Step}</p>
          <p>{t.ex14Result}</p>
          <Formula math="\int\frac{x\,dx}{\sqrt{x^2+9}}=\frac12\int u^{-1/2}du=\sqrt{x^2+9}+C" />
        </Panel>

        <Panel title={t.ex15Title} eyebrow={t.ex15Eyebrow} icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.ex15Question}</p>
          <Formula math="\int x(3x-2)^4\,dx" />
          <p>{t.ex15Step1}</p>
          <Formula math="\int x(3x-2)^4dx=\frac19\int(u+2)u^4du" />
          <p>{t.ex15Step2}</p>
          <Formula math="\frac19\int(u^5+2u^4)du=\frac{u^6}{54}+\frac{2u^5}{45}+C" />
          <p>{t.ex15Result}</p>
          <Formula math="\int x(3x-2)^4dx=\frac{(3x-2)^6}{54}+\frac{2(3x-2)^5}{45}+C" />
        </Panel>

        <Panel title={t.ex16Title} eyebrow={t.ex16Eyebrow} icon={<Calculator className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.ex16Question}</p>
          <Formula math="2\int\frac{dx}{x^{1/2}+x^{1/3}}" />
          <p>{t.ex16Step1}</p>
          <Formula math="x=u^6,\quad dx=6u^5du,\quad x^{1/2}=u^3,\quad x^{1/3}=u^2" />
          <p>{t.ex16Step2}</p>
          <Formula math="2\int\frac{dx}{x^{1/2}+x^{1/3}}=12\int\frac{u^3}{u+1}du" />
          <Formula math="\frac{u^3}{u+1}=u^2-u+1-\frac{1}{u+1}" />
          <p>{t.ex16Step3}</p>
          <Formula math="12\int\left(u^2-u+1-\frac{1}{u+1}\right)du=4u^3-6u^2+12u-12\ln|u+1|+C" />
          <p className="font-semibold text-emerald-100">{t.ex16Result}</p>
          <Formula math="4x^{1/2}-6x^{1/3}+12x^{1/6}-12\ln(x^{1/6}+1)+C" />
        </Panel>

        <Panel title={t.challengeTitle} eyebrow={t.challengeEyebrow} icon={<Target className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.challengeIntro}</p>
          <div className="grid gap-3 md:grid-cols-3">
            <Challenge label={t.easyLabel} question={t.easyQuestion} questionMath="\int(5x+1)^3\,dx" hint={t.easyTip} solution="\frac{(5x+1)^4}{20}+C" tone="emerald" t={t} />
            <Challenge label={t.mediumLabel} question={t.mediumQuestion} questionMath="\int\frac{x}{(2x^2+1)^3}\,dx" hint={t.mediumTip} solution="-\frac{1}{8(2x^2+1)^2}+C" tone="amber" t={t} />
            <Challenge label={t.hardLabel} question={t.hardQuestion} questionMath="\int\frac{3x^2+2x}{x^3+x^2+7}\,dx" hint={t.hardTip} solution="\ln|x^3+x^2+7|+C" tone="rose" t={t} />
          </div>
        </Panel>

        <Panel title={t.tipsTitle} eyebrow={t.tipsEyebrow} icon={<Lightbulb className="h-5 w-5" aria-hidden="true" />}>
          <div className="grid gap-3 sm:grid-cols-2">
            <article className="rounded-2xl border border-cyan-200/25 bg-gradient-to-br from-cyan-400/15 to-blue-400/[.04] p-4">
              <h3 className="font-display font-bold text-cyan-100">01 · {t.tip1Title}</h3><p className="mt-2 text-sm text-white/75">{t.tip1}</p>
            </article>
            <article className="rounded-2xl border border-violet-200/25 bg-gradient-to-br from-violet-400/15 to-fuchsia-400/[.04] p-4">
              <h3 className="font-display font-bold text-violet-100">02 · {t.tip2Title}</h3><p className="mt-2 text-sm text-white/75">{t.tip2}</p>
            </article>
            <article className="rounded-2xl border border-amber-200/25 bg-gradient-to-br from-amber-400/15 to-orange-400/[.04] p-4">
              <h3 className="font-display font-bold text-amber-100">03 · {t.tip3Title}</h3><p className="mt-2 text-sm text-white/75">{t.tip3}</p>
            </article>
            <article className="rounded-2xl border border-emerald-200/25 bg-gradient-to-br from-emerald-400/15 to-teal-400/[.04] p-4">
              <h3 className="font-display font-bold text-emerald-100">04 · {t.tip4Title}</h3><p className="mt-2 text-sm text-white/75">{t.tip4}</p>
            </article>
          </div>
        </Panel>

        <Panel title={t.summaryTitle} eyebrow={t.ex11Eyebrow} icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}>
          <ol className="list-decimal space-y-2 pl-5 marker:text-cyan-200">
            <li>{t.summary1}</li><li>{t.summary2}</li><li>{t.summary3}</li><li>{t.summary4}</li>
          </ol>
          <p className="rounded-xl border border-emerald-200/15 bg-emerald-200/[.045] p-3 text-emerald-50/90">{t.closing}</p>
        </Panel>

        <div className="flex flex-col items-center justify-center gap-3 pt-3 text-center">
          <p className="text-xs text-white/45">{t.title} · Numatik</p>
          <a className="rounded-xl border border-cyan-200/20 bg-cyan-200/[.06] px-4 py-2 text-sm text-cyan-100 transition hover:bg-cyan-200/10" href="/ruang-untuk-guru/sma/buku-animasi/integral-fungsi">
            {t.back}
          </a>
        </div>
      </main>
    </div>
  );
};

export default SmaIntegralSubstitusiPage;
