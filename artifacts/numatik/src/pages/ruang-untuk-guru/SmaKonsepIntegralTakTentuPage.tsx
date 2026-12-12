import { BookOpen, Calculator, CheckCircle2, Lightbulb, Sigma, Sparkles, Target } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

const id = {
  badge: "Ruang untuk Guru · SMA",
  title: "Konsep Integral Tak Tentu dan Sifat-Sifatnya",
  subtitle: "Yuk, pahami antiturunan, keluarga fungsi, dan aturan integral, lalu gunakan konsepnya untuk menyelesaikan soal.",
  openingTitle: "Yuk, hubungkan integral dengan turunan!",
  openingEyebrow: "Gagasan utama · langkah demi langkah",
  opening: "Turunan mengukur perubahan suatu fungsi. Nah, integral tak tentu mengajak kita berjalan ke arah sebaliknya: dari fungsi turunan, kita mencari fungsi yang jika diturunkan kembali menghasilkan fungsi tersebut. Fungsi itu disebut antiturunan. Siap mencoba? Kita mulai dari contoh sederhana!",
  derivativePrompt: "Sebagai contoh, turunan dari",
  derivativeConclusion: "adalah",
  familyNote: "Namun, fungsi itu bukan satu-satunya. Turunan konstanta selalu nol, sehingga menambahkan konstanta apa pun tidak mengubah turunannya:",
  familyMeaning: "Artinya, semua fungsi berbentuk",
  familyMeaningEnd: "merupakan antiturunan dari",
  tableTitle: "Beberapa pasangan fungsi dan turunannya",
  functionLabel: "Fungsi",
  derivativeLabel: "Turunan",
  notationTitle: "Kenalan dengan notasi integral tak tentu",
  notationEyebrow: "Simbol · makna · mudah diingat",
  notationBody: "Jika F'(x) = f(x), integral tak tentu f terhadap x ditulis sebagai berikut. Simbol ∫ disebut tanda integral, f(x) adalah integran, dan dx menunjukkan bahwa pengintegralan dilakukan terhadap variabel x.",
  notationNote: "Konstanta C tidak boleh dihilangkan: satu fungsi turunan biasanya memiliki banyak antiturunan yang berbeda hanya pada konstanta.",
  rulesTitle: "Rumus dasar dan sifat linear",
  rulesEyebrow: "Bekal jitu untuk menghitung",
  powerRule: "Aturan pangkat berlaku selama pangkat x bukan −1.",
  exceptionLabel: "Kasus khusus saat pangkatnya −1",
  exceptionBody: "Untuk bentuk 1/x, hasilnya adalah logaritma natural nilai mutlak x. Rumus ini berlaku pada interval yang tidak melewati x = 0.",
  linearityBody: "Integral bersifat linear: penjumlahan atau pengurangan fungsi dapat diintegralkan per suku, dan konstanta pengali dapat dikeluarkan.",
  constantRule: "Integral dari konstanta k adalah kx + C.",
  examplesTitle: "Ayo, kerjakan contoh bertahap!",
  examplesEyebrow: "Kenali pola · periksa hasilnya",
  exampleLabel: "Contoh",
  discussionTitle: "Latihan bersama: tentukan antiturunannya",
  discussionEyebrow: "Coba pikirkan · diskusikan · jelaskan",
  discussionIntro: "Bentuk kelompok kecil atau kerjakan berpasangan. Untuk setiap fungsi, tentukan satu antiturunan, lalu cek jawaban dengan menurunkannya kembali.",
  discussion1: "Carilah antiturunan dari 4x³.",
  discussion2: "Carilah antiturunan dari 6x² − 5.",
  discussion3: "Carilah antiturunan dari 3/x.",
  discussionHint: "Ingat untuk menuliskan + C dan perhatikan suku berbentuk 1/x. Periksa jawaban dengan menurunkannya kembali.",
  ex1Question: "Hitung integral dari 7x³ − 4x + 6 terhadap x.",
  ex1Step1: "Pisahkan menjadi tiga suku, lalu terapkan aturan pangkat pada suku yang memuat x.",
  ex1Check: "Jika hasil ini diturunkan, kita memperoleh kembali 7x³ − 4x + 6.",
  ex2Question: "Tentukan integral dari 3√x + 2/x² terhadap x.",
  ex2Step1: "Ubah akar dan pecahan menjadi pangkat: 3x^(1/2) + 2x^(−2).",
  ex2Step2: "Gunakan aturan pangkat pada kedua suku.",
  ex2Note: "Bentuk x^(3/2) setara dengan x√x.",
  ex3Question: "Tentukan integral dari 5/x terhadap x.",
  ex3Step1: "Kenali bahwa 5/x = 5x^(−1), sehingga aturan pangkat biasa tidak digunakan.",
  ex3Check: "Turunan 5 ln|x| adalah 5/x untuk x ≠ 0.",
  ex4Question: "Integralkan 5x⁴ − 3x² + 2 − 7/x.",
  ex4Step1: "Gunakan aturan linearitas dan tangani suku −7/x dengan rumus logaritma.",
  ex4Check: "Pengecekan cepat dengan menurunkan hasil memberi kembali setiap suku integran.",
  ex5Question: "Hitung integral dari 2x^(−1/2) + 3x^(−4).",
  ex5Step1: "Pangkatnya bukan −1, jadi aturan pangkat dapat diterapkan pada kedua suku.",
  ex5Note: "Rumus pangkat dapat dipakai untuk pangkat negatif selama penyebut hasil tidak nol.",
  verifyTitle: "Misteri + C: mengapa selalu ikut?",
  verifyEyebrow: "Periksa antiturunanmu",
  verifyBody: "Dua antiturunan dari fungsi yang sama dapat terlihat berbeda, tetapi selisihnya hanya konstanta. Misalnya, kedua fungsi berikut mempunyai turunan yang sama:",
  verifyConclusion: "Karena itu, jawaban integral tak tentu ditulis sebagai satu keluarga fungsi dengan konstanta C.",
  constantTitle: "Temukan nilai C dari satu informasi!",
  constantEyebrow: "Syarat awal · satu petunjuk cukup",
  constantBody: "Jika diketahui turunan suatu fungsi dan satu nilai fungsi tersebut, konstanta integrasi dapat ditentukan dengan substitusi.",
  constantQuestion: "Diketahui F'(x) = 6x − 4 dan F(2) = 9. Tentukan F(x).",
  constantStep1: "Integralkan turunan untuk memperoleh keluarga fungsi.",
  constantStep2: "Masukkan x = 2 dan F(2) = 9 untuk menentukan C.",
  constantResult: "Setelah C diketahui, tuliskan fungsi yang memenuhi kedua informasi.",
  secondTitle: "Bangun kembali fungsi dari turunan kedua",
  secondEyebrow: "Integralkan dua kali · gunakan dua petunjuk",
  secondBody: "Untuk kembali dari turunan kedua ke fungsi asal, integralkan dua kali. Setiap pengintegralan menambahkan konstanta baru, sehingga diperlukan dua informasi untuk menentukannya.",
  secondQuestion: "Misalkan f''(x) = 12x − 8, f'(0) = 5, dan f(0) = 3. Tentukan f(x).",
  secondStep1: "Integralkan f'' untuk memperoleh f', lalu gunakan nilai f'(0).",
  secondStep2: "Integralkan f' untuk memperoleh f, lalu gunakan nilai f(0).",
  secondResult: "Fungsi yang memenuhi semua syarat adalah",
  curveTitle: "Aplikasi geometri: bentuk kurva dari gradien",
  curveEyebrow: "Dari kemiringan menuju persamaan kurva",
  curveBody: "Gradien kurva dapat berubah dari satu titik ke titik lain. Jika fungsi gradien diketahui, kita dapat mengintegralkannya untuk menemukan keluarga persamaan kurva. Satu titik yang dilalui kurva membantu memilih fungsi yang tepat.",
  curveQuestion: "Suatu kurva memiliki gradien dy/dx = 4x − 3 dan melalui titik (1, 2). Tentukan persamaan kurva serta garis singgungnya saat x = 1.",
  curveStep1: "Integralkan gradien untuk memperoleh keluarga persamaan kurva, lalu gunakan titik (1, 2) untuk menemukan C.",
  curveStep2: "Hitung gradien di x = 1. Gunakan titik (1, 2) dan gradien tersebut untuk menulis persamaan garis singgung.",
  curveResult: "Keren, kita memperoleh persamaan kurva dan garis singgungnya:",
  curveLabel: "Persamaan kurva:",
  tangentLabel: "Persamaan garis singgung:",
  costTitle: "Aplikasi ekonomi: menyusun fungsi biaya",
  costEyebrow: "Biaya marginal dan biaya tetap",
  costBody: "Biaya marginal menyatakan laju perubahan biaya terhadap banyaknya barang. Dengan mengintegralkan biaya marginal, kita mendapatkan fungsi biaya total; informasi biaya tetap menentukan konstanta integrasinya.",
  costQuestion: "Biaya marginal untuk memproduksi x barang adalah C'(x) = x/2 + 2 satuan biaya per barang. Biaya tetapnya 10 satuan biaya. Tentukan fungsi biaya total dan biaya untuk 4 barang.",
  costStep1: "Integralkan biaya marginal, lalu gunakan C(0) = 10 untuk mencari biaya tetap.",
  costStep2: "Substitusikan x = 4 ke fungsi biaya yang diperoleh.",
  costResult: "Mantap! Fungsi biaya total dan biaya untuk 4 barang adalah:",
  costUnitLabel: "satuan biaya",
  applicationTitle: "Aplikasi gerak: posisi dari kecepatan",
  applicationEyebrow: "Integral hadir di dunia nyata!",
  applicationBody: "Kecepatan merupakan turunan posisi terhadap waktu. Jika kecepatan dan posisi awal diketahui, integral membantu menentukan posisi pada waktu berikutnya.",
  applicationQuestion: "Sebuah benda bergerak dengan kecepatan v(t) = 6t − 2 meter per detik. Pada t = 0, posisinya 5 meter. Tentukan fungsi posisinya.",
  applicationStep1: "Integralkan kecepatan untuk memperoleh posisi umum, dengan satu konstanta.",
  applicationStep2: "Gunakan posisi awal s(0) = 5 untuk menentukan konstanta.",
  applicationResult: "Jadi, posisi benda setelah t detik dinyatakan oleh",
  summaryTitle: "Rangkuman konsep",
  summaryEyebrow: "Simpan bekal penting ini",
  summary1: "Antiturunan F dari f memenuhi F'(x) = f(x).",
  summary2: "Integral tak tentu memuat konstanta integrasi: ∫f(x) dx = F(x) + C.",
  summary3: "Aturan pangkat: naikkan pangkat satu tingkat, lalu bagi dengan pangkat baru; syaratnya n ≠ −1.",
  summary4: "Untuk suku 1/x, gunakan ln|x|; untuk penjumlahan, pengurangan, dan konstanta pengali, gunakan sifat linear.",
  summary5: "Turunkan hasil integral sebagai cara memeriksa jawaban.",
  practiceTitle: "Latihan mandiri",
  practiceEyebrow: "Kerjakan dengan cermat",
  practiceIntro: "Kerjakan dahulu tanpa melihat catatan. Setelah selesai, turunkan hasil yang kamu peroleh untuk mengecek kebenarannya.",
  practice1: "Tentukan ∫(8x³ − 6x + 1) dx.",
  practice2: "Tentukan ∫(4x^(−2) + 3/x) dx.",
  practice3: "Jika G'(x) = 4x + 1 dan G(−1) = 6, tentukan G(x).",
  practiceHint: "Petunjuk: ingat konstanta integrasi dan bedakan kasus x^(−1) dari pangkat lainnya. Periksa jawaban dengan menurunkannya kembali.",
  footer: "Pahami konsep · periksa hasil · terus berlatih",
  back: "Kembali ke Integral Fungsi",
};

type T = typeof id;

const en: T = {
  badge: "Teacher Resources · High School",
  title: "Indefinite Integrals: Concepts and Properties",
  subtitle: "Let's explore antiderivatives, families of functions, and integral rules, then use them to solve problems.",
  openingTitle: "Let's connect integrals and derivatives!",
  openingEyebrow: "The big idea · step by step",
  opening: "A derivative measures how a function changes. An indefinite integral invites us to go the other way: given a derivative, we find functions whose derivatives produce it. Such a function is called an antiderivative. Ready to give it a try? Let's start with a simple example!",
  derivativePrompt: "For example, the derivative of",
  derivativeConclusion: "is",
  familyNote: "But this is not the only one. The derivative of any constant is zero, so adding any constant does not change the derivative:",
  familyMeaning: "Therefore, every function of the form",
  familyMeaningEnd: "is an antiderivative of",
  tableTitle: "Some functions and their derivatives",
  functionLabel: "Function",
  derivativeLabel: "Derivative",
  notationTitle: "Meet indefinite-integral notation",
  notationEyebrow: "Symbols · meaning · easy to remember",
  notationBody: "If F'(x) = f(x), the indefinite integral of f with respect to x is written as follows. The symbol ∫ is the integral sign, f(x) is the integrand, and dx indicates integration with respect to x.",
  notationNote: "Do not omit the constant C: a function generally has many antiderivatives that differ only by a constant.",
  rulesTitle: "Basic formulas and linearity",
  rulesEyebrow: "Your toolkit for calculating",
  powerRule: "The power rule applies as long as the exponent of x is not −1.",
  exceptionLabel: "The special case when the exponent is −1",
  exceptionBody: "For 1/x, the antiderivative is the natural logarithm of the absolute value of x. This formula applies on intervals that do not cross x = 0.",
  linearityBody: "Integration is linear: integrate sums or differences term by term, and take constant factors outside the integral.",
  constantRule: "The integral of a constant k is kx + C.",
  examplesTitle: "Let's work through some examples!",
  examplesEyebrow: "Spot the pattern · check your work",
  exampleLabel: "Example",
  discussionTitle: "Work together: find the antiderivatives",
  discussionEyebrow: "Think it through · discuss · explain",
  discussionIntro: "Work in a small group or with a partner. Find one antiderivative for each function, then differentiate it to check your answer.",
  discussion1: "Find an antiderivative of 4x³.",
  discussion2: "Find an antiderivative of 6x² − 5.",
  discussion3: "Find an antiderivative of 3/x.",
  discussionHint: "Remember to include + C and watch for a term of the form 1/x. Check your answer by differentiating it.",
  ex1Question: "Find the integral of 7x³ − 4x + 6 with respect to x.",
  ex1Step1: "Separate the three terms, then apply the power rule to the terms containing x.",
  ex1Check: "Differentiating this result gives 7x³ − 4x + 6 again.",
  ex2Question: "Find the integral of 3√x + 2/x² with respect to x.",
  ex2Step1: "Rewrite the radical and fraction using exponents: 3x^(1/2) + 2x^(−2).",
  ex2Step2: "Apply the power rule to both terms.",
  ex2Note: "The expression x^(3/2) is equivalent to x√x.",
  ex3Question: "Find the integral of 5/x with respect to x.",
  ex3Step1: "Recognize that 5/x = 5x^(−1), so the ordinary power rule does not apply.",
  ex3Check: "The derivative of 5 ln|x| is 5/x for x ≠ 0.",
  ex4Question: "Integrate 5x⁴ − 3x² + 2 − 7/x.",
  ex4Step1: "Use linearity and handle the −7/x term with the logarithm formula.",
  ex4Check: "A quick differentiation check recovers each term of the integrand.",
  ex5Question: "Find the integral of 2x^(−1/2) + 3x^(−4).",
  ex5Step1: "Neither exponent is −1, so apply the power rule to both terms.",
  ex5Note: "The power rule also works for negative exponents provided the new denominator is not zero.",
  verifyTitle: "The + C mystery: why is it always there?",
  verifyEyebrow: "Check your antiderivative",
  verifyBody: "Two antiderivatives of the same function may look different, but their difference is only a constant. For example, both functions below have the same derivative:",
  verifyConclusion: "That is why an indefinite integral represents a family of functions with an arbitrary constant C.",
  constantTitle: "Find C from one function value!",
  constantEyebrow: "Initial condition · one clue is enough",
  constantBody: "If a derivative and one value of the original function are known, substitution determines the integration constant.",
  constantQuestion: "Given F'(x) = 6x − 4 and F(2) = 9, find F(x).",
  constantStep1: "Integrate the derivative to obtain the family of functions.",
  constantStep2: "Substitute x = 2 and F(2) = 9 to find C.",
  constantResult: "Once C is known, write the function that satisfies both pieces of information.",
  secondTitle: "Rebuild a function from its second derivative",
  secondEyebrow: "Integrate twice · use two clues",
  secondBody: "To recover a function from its second derivative, integrate twice. Each integration introduces a new constant, so two conditions are needed to determine them.",
  secondQuestion: "Suppose f''(x) = 12x − 8, f'(0) = 5, and f(0) = 3. Find f(x).",
  secondStep1: "Integrate f'' to obtain f', then use the value of f'(0).",
  secondStep2: "Integrate f' to obtain f, then use the value of f(0).",
  secondResult: "The function satisfying all conditions is",
  curveTitle: "Geometry in action: build a curve from its slope",
  curveEyebrow: "From gradient to curve equation",
  curveBody: "A curve's gradient can change from point to point. If its gradient function is known, integrate it to find a family of curve equations. A point on the curve helps us choose the right function.",
  curveQuestion: "A curve has gradient dy/dx = 4x − 3 and passes through (1, 2). Find its equation and the tangent line when x = 1.",
  curveStep1: "Integrate the gradient to get a family of curve equations, then use (1, 2) to find C.",
  curveStep2: "Find the gradient at x = 1. Use that gradient and the point (1, 2) to write the tangent line.",
  curveResult: "Brilliant! We have the curve and its tangent:",
  curveLabel: "Curve equation:",
  tangentLabel: "Tangent-line equation:",
  costTitle: "Economics in action: build a cost function",
  costEyebrow: "Marginal cost and fixed cost",
  costBody: "Marginal cost describes how total cost changes as the number of items changes. Integrating marginal cost gives the total-cost function; the fixed cost determines its integration constant.",
  costQuestion: "The marginal cost of producing x items is C'(x) = x/2 + 2 cost units per item. The fixed cost is 10 cost units. Find the total-cost function and the cost of 4 items.",
  costStep1: "Integrate marginal cost, then use C(0) = 10 to find the fixed cost.",
  costStep2: "Substitute x = 4 into the cost function.",
  costResult: "Great work! The total-cost function and the cost of 4 items are:",
  costUnitLabel: "cost units",
  applicationTitle: "Motion in action: position from velocity",
  applicationEyebrow: "Integrals at work in the real world!",
  applicationBody: "Velocity is the derivative of position with respect to time. If velocity and initial position are known, integration gives the position at a later time.",
  applicationQuestion: "An object moves with velocity v(t) = 6t − 2 metres per second. At t = 0, its position is 5 metres. Find its position function.",
  applicationStep1: "Integrate velocity to obtain the general position, including one constant.",
  applicationStep2: "Use the initial position s(0) = 5 to find the constant.",
  applicationResult: "Thus the object's position after t seconds is",
  summaryTitle: "Key ideas",
  summaryEyebrow: "Keep these handy",
  summary1: "An antiderivative F of f satisfies F'(x) = f(x).",
  summary2: "An indefinite integral includes a constant of integration: ∫f(x) dx = F(x) + C.",
  summary3: "Power rule: increase the exponent by one, then divide by the new exponent; n must not equal −1.",
  summary4: "For 1/x, use ln|x|; use linearity for sums, differences, and constant factors.",
  summary5: "Differentiate the result to check an integral.",
  practiceTitle: "Independent practice",
  practiceEyebrow: "Work carefully",
  practiceIntro: "Work through each problem before checking your notes. Then differentiate your result to verify it.",
  practice1: "Find ∫(8x³ − 6x + 1) dx.",
  practice2: "Find ∫(4x^(−2) + 3/x) dx.",
  practice3: "If G'(x) = 4x + 1 and G(−1) = 6, find G(x).",
  practiceHint: "Hint: remember the constant of integration and distinguish x^(−1) from other powers. Differentiate your answer to check it.",
  footer: "Understand the ideas · check your work · keep practising",
  back: "Back to Integral Functions",
};

const msMY: T = {
  badge: "Ruang Guru · Sekolah Menengah Atas",
  title: "Konsep Kamiran Tak Tentu dan Sifat-sifatnya",
  subtitle: "Jom kenali antiterbitan, keluarga fungsi dan peraturan kamiran, kemudian gunakan konsep ini untuk menyelesaikan soalan.",
  openingTitle: "Jom hubungkan kamiran dengan terbitan!",
  openingEyebrow: "Idea utama · langkah demi langkah",
  opening: "Terbitan mengukur perubahan sesuatu fungsi. Kamiran tak tentu mengajak kita bergerak ke arah sebaliknya: daripada terbitan, kita mencari fungsi yang apabila diterbitkan semula menghasilkan fungsi tersebut. Fungsi itu dinamakan antiterbitan. Bersedia untuk mencuba? Kita mulakan dengan contoh mudah!",
  derivativePrompt: "Sebagai contoh, terbitan bagi",
  derivativeConclusion: "ialah",
  familyNote: "Namun, fungsi itu bukan satu-satunya. Terbitan pemalar sentiasa sifar, maka penambahan sebarang pemalar tidak mengubah terbitannya:",
  familyMeaning: "Oleh itu, semua fungsi berbentuk",
  familyMeaningEnd: "ialah antiterbitan bagi",
  tableTitle: "Beberapa pasangan fungsi dan terbitannya",
  functionLabel: "Fungsi",
  derivativeLabel: "Terbitan",
  notationTitle: "Kenali notasi kamiran tak tentu",
  notationEyebrow: "Simbol · maksud · mudah diingati",
  notationBody: "Jika F'(x) = f(x), kamiran tak tentu f terhadap x ditulis seperti berikut. Simbol ∫ ialah tanda kamiran, f(x) ialah integran, dan dx menunjukkan kamiran dilakukan terhadap pemboleh ubah x.",
  notationNote: "Pemalar C tidak boleh ditinggalkan: sesuatu fungsi biasanya mempunyai banyak antiterbitan yang berbeza hanya pada pemalar.",
  rulesTitle: "Rumus asas dan sifat linear",
  rulesEyebrow: "Bekalan penting untuk mengira",
  powerRule: "Peraturan kuasa digunakan selagi kuasa x bukan −1.",
  exceptionLabel: "Kes khas apabila kuasanya −1",
  exceptionBody: "Bagi bentuk 1/x, hasilnya ialah logaritma semula jadi nilai mutlak x. Rumus ini digunakan pada selang yang tidak merentasi x = 0.",
  linearityBody: "Kamiran bersifat linear: jumlah atau beza fungsi boleh dikamirkan sebutan demi sebutan, manakala pemalar pengali boleh dikeluarkan.",
  constantRule: "Kamiran bagi pemalar k ialah kx + C.",
  examplesTitle: "Jom selesaikan contoh langkah demi langkah!",
  examplesEyebrow: "Kenali pola · semak jawapan",
  exampleLabel: "Contoh",
  discussionTitle: "Latihan bersama: cari antiterbitannya",
  discussionEyebrow: "Fikirkan · bincang · terangkan",
  discussionIntro: "Bentuk kumpulan kecil atau bekerjasama dengan rakan. Cari satu antiterbitan bagi setiap fungsi, kemudian terbitkan semula untuk menyemak jawapan.",
  discussion1: "Cari antiterbitan bagi 4x³.",
  discussion2: "Cari antiterbitan bagi 6x² − 5.",
  discussion3: "Cari antiterbitan bagi 3/x.",
  discussionHint: "Ingat untuk menulis + C dan perhatikan sebutan berbentuk 1/x. Semak jawapan dengan menerbitkannya semula.",
  ex1Question: "Cari kamiran 7x³ − 4x + 6 terhadap x.",
  ex1Step1: "Pisahkan kepada tiga sebutan, kemudian gunakan peraturan kuasa pada sebutan yang mengandungi x.",
  ex1Check: "Apabila hasil ini diterbitkan, kita memperoleh semula 7x³ − 4x + 6.",
  ex2Question: "Cari kamiran 3√x + 2/x² terhadap x.",
  ex2Step1: "Tulis semula bentuk punca dan pecahan sebagai kuasa: 3x^(1/2) + 2x^(−2).",
  ex2Step2: "Gunakan peraturan kuasa pada kedua-dua sebutan.",
  ex2Note: "Bentuk x^(3/2) bersamaan dengan x√x.",
  ex3Question: "Cari kamiran 5/x terhadap x.",
  ex3Step1: "Kenal pasti bahawa 5/x = 5x^(−1), jadi peraturan kuasa biasa tidak digunakan.",
  ex3Check: "Terbitan 5 ln|x| ialah 5/x bagi x ≠ 0.",
  ex4Question: "Kamirkan 5x⁴ − 3x² + 2 − 7/x.",
  ex4Step1: "Gunakan sifat linear dan gunakan rumus logaritma untuk sebutan −7/x.",
  ex4Check: "Semakan pantas dengan menerbitkan hasil memberikan semula setiap sebutan integran.",
  ex5Question: "Cari kamiran 2x^(−1/2) + 3x^(−4).",
  ex5Step1: "Kedua-dua kuasa bukan −1, maka peraturan kuasa boleh digunakan.",
  ex5Note: "Peraturan kuasa juga boleh digunakan untuk kuasa negatif jika penyebut baharu bukan sifar.",
  verifyTitle: "Misteri + C: mengapa sentiasa ada?",
  verifyEyebrow: "Semak antiterbitan anda",
  verifyBody: "Dua antiterbitan bagi fungsi yang sama mungkin kelihatan berlainan, tetapi bezanya hanyalah satu pemalar. Contohnya, kedua-dua fungsi berikut mempunyai terbitan yang sama:",
  verifyConclusion: "Oleh itu, jawapan kamiran tak tentu ditulis sebagai keluarga fungsi dengan pemalar C.",
  constantTitle: "Cari nilai C daripada satu nilai fungsi!",
  constantEyebrow: "Syarat awal · satu petunjuk sudah cukup",
  constantBody: "Jika terbitan dan satu nilai fungsi asal diketahui, penggantian nilai boleh menentukan pemalar kamiran.",
  constantQuestion: "Diberi F'(x) = 6x − 4 dan F(2) = 9. Cari F(x).",
  constantStep1: "Kamirkan terbitan untuk mendapatkan keluarga fungsi.",
  constantStep2: "Gantikan x = 2 dan F(2) = 9 untuk mencari C.",
  constantResult: "Selepas memperoleh C, tulis fungsi yang memenuhi kedua-dua maklumat.",
  secondTitle: "Bina semula fungsi daripada terbitan kedua",
  secondEyebrow: "Kamir dua kali · gunakan dua petunjuk",
  secondBody: "Untuk kembali daripada terbitan kedua kepada fungsi asal, kamirkan dua kali. Setiap kamiran menambah pemalar baharu, maka dua maklumat diperlukan untuk menentukannya.",
  secondQuestion: "Andaikan f''(x) = 12x − 8, f'(0) = 5 dan f(0) = 3. Cari f(x).",
  secondStep1: "Kamirkan f'' untuk mendapatkan f', kemudian gunakan nilai f'(0).",
  secondStep2: "Kamirkan f' untuk mendapatkan f, kemudian gunakan nilai f(0).",
  secondResult: "Fungsi yang memenuhi semua syarat ialah",
  curveTitle: "Aplikasi geometri: bina lengkung daripada kecerunan",
  curveEyebrow: "Daripada kecerunan kepada persamaan lengkung",
  curveBody: "Kecerunan lengkung boleh berubah dari satu titik ke titik yang lain. Jika fungsi kecerunannya diketahui, kita boleh mengamirkannya untuk memperoleh keluarga persamaan lengkung. Satu titik pada lengkung membantu kita memilih fungsi yang betul.",
  curveQuestion: "Sebuah lengkung mempunyai kecerunan dy/dx = 4x − 3 dan melalui titik (1, 2). Cari persamaan lengkung dan garis tangen apabila x = 1.",
  curveStep1: "Kamirkan kecerunan untuk mendapatkan keluarga persamaan lengkung, kemudian gunakan titik (1, 2) untuk mencari C.",
  curveStep2: "Cari kecerunan apabila x = 1. Gunakan kecerunan itu dan titik (1, 2) untuk menulis persamaan garis tangen.",
  curveResult: "Hebat! Kita telah memperoleh persamaan lengkung dan garis tangennya:",
  curveLabel: "Persamaan lengkung:",
  tangentLabel: "Persamaan garis tangen:",
  costTitle: "Aplikasi ekonomi: bina fungsi kos",
  costEyebrow: "Kos sut dan kos tetap",
  costBody: "Kos sut menerangkan perubahan jumlah kos apabila bilangan barang berubah. Kamiran kos sut memberikan fungsi jumlah kos; kos tetap menentukan pemalar kamirannya.",
  costQuestion: "Kos sut untuk menghasilkan x barang ialah C'(x) = x/2 + 2 unit kos bagi setiap barang. Kos tetap ialah 10 unit kos. Cari fungsi jumlah kos dan kos bagi 4 barang.",
  costStep1: "Kamirkan kos sut, kemudian gunakan C(0) = 10 untuk mencari kos tetap.",
  costStep2: "Gantikan x = 4 ke dalam fungsi kos.",
  costResult: "Bagus sekali! Fungsi jumlah kos dan kos bagi 4 barang ialah:",
  costUnitLabel: "unit kos",
  applicationTitle: "Aplikasi gerakan: kedudukan daripada halaju",
  applicationEyebrow: "Kamiran dalam kehidupan sebenar!",
  applicationBody: "Halaju ialah terbitan kedudukan terhadap masa. Jika halaju dan kedudukan awal diketahui, kamiran membantu menentukan kedudukan pada masa seterusnya.",
  applicationQuestion: "Sebuah objek bergerak dengan halaju v(t) = 6t − 2 meter sesaat. Pada t = 0, kedudukannya 5 meter. Cari fungsi kedudukannya.",
  applicationStep1: "Kamirkan halaju untuk mendapatkan kedudukan umum dengan satu pemalar.",
  applicationStep2: "Gunakan kedudukan awal s(0) = 5 untuk mencari pemalar.",
  applicationResult: "Maka, kedudukan objek selepas t saat ialah",
  summaryTitle: "Ringkasan konsep",
  summaryEyebrow: "Simpan perkara penting ini",
  summary1: "Antiterbitan F bagi f memenuhi F'(x) = f(x).",
  summary2: "Kamiran tak tentu mengandungi pemalar kamiran: ∫f(x) dx = F(x) + C.",
  summary3: "Peraturan kuasa: tambah kuasa satu, kemudian bahagi dengan kuasa baharu; n mestilah bukan −1.",
  summary4: "Bagi 1/x, gunakan ln|x|; gunakan sifat linear untuk jumlah, beza dan pemalar pengali.",
  summary5: "Terbitkan hasil kamiran untuk menyemak jawapan.",
  practiceTitle: "Latihan kendiri",
  practiceEyebrow: "Selesaikan dengan teliti",
  practiceIntro: "Cuba selesaikan setiap soalan sebelum merujuk nota. Kemudian terbitkan hasil untuk menyemak jawapan.",
  practice1: "Cari ∫(8x³ − 6x + 1) dx.",
  practice2: "Cari ∫(4x^(−2) + 3/x) dx.",
  practice3: "Jika G'(x) = 4x + 1 dan G(−1) = 6, cari G(x).",
  practiceHint: "Petunjuk: ingat pemalar kamiran dan bezakan x^(−1) daripada kuasa yang lain. Semak jawapan dengan menerbitkannya semula.",
  footer: "Fahami konsep · semak jawapan · terus berlatih",
  back: "Kembali ke Fungsi Kamiran",
};

const ja: T = {
  badge: "教師向け · 高校",
  title: "不定積分の概念と性質",
  subtitle: "原始関数や関数族、積分の公式を学び、問題を解く力につなげましょう。",
  openingTitle: "さあ、積分と微分をつなげよう！",
  openingEyebrow: "大切な考え方 · 一歩ずつ",
  opening: "導関数は関数の変化を表します。不定積分では逆向きに考え、ある導関数から、それを微分すると元に戻る関数を探します。この関数を原始関数といいます。準備はいいですか？まずは簡単な例から始めましょう！",
  derivativePrompt: "例えば、",
  derivativeConclusion: "の導関数は",
  familyNote: "ただし、これだけが原始関数ではありません。定数の導関数は常に0なので、任意の定数を加えても導関数は変わりません。",
  familyMeaning: "したがって、次の形のすべての関数は",
  familyMeaningEnd: "の原始関数です。",
  tableTitle: "関数と導関数の例",
  functionLabel: "関数",
  derivativeLabel: "導関数",
  notationTitle: "不定積分の記号を見てみよう",
  notationEyebrow: "記号 · 意味 · 覚え方",
  notationBody: "F'(x) = f(x) のとき、fをxについて不定積分したものを次のように表します。∫は積分記号、f(x)は被積分関数、dxはxについて積分することを示します。",
  notationNote: "積分定数Cを省略してはいけません。関数の原始関数は、定数だけ異なる複数の関数からなるためです。",
  rulesTitle: "基本公式と線形性",
  rulesEyebrow: "計算に役立つ公式",
  powerRule: "xの指数が−1でないとき、べき乗の公式を使えます。",
  exceptionLabel: "指数が−1の場合",
  exceptionBody: "1/xの原始関数は、xの絶対値の自然対数です。この公式はx = 0をまたがない区間で使います。",
  linearityBody: "積分には線形性があります。和や差は項ごとに積分でき、定数倍は積分の外に出せます。",
  constantRule: "定数kの積分はkx + Cです。",
  examplesTitle: "例題を一緒に解いてみよう！",
  examplesEyebrow: "パターンをつかむ · 答えを確認",
  exampleLabel: "例",
  discussionTitle: "一緒に練習：原始関数を見つけよう",
  discussionEyebrow: "考える · 話し合う · 説明する",
  discussionIntro: "小さなグループやペアで取り組みましょう。それぞれの関数の原始関数を1つ求め、微分して答えを確認します。",
  discussion1: "4x³の原始関数を求めなさい。",
  discussion2: "6x² − 5の原始関数を求めなさい。",
  discussion3: "3/xの原始関数を求めなさい。",
  discussionHint: "+ Cを忘れず、1/xの形の項に注意しましょう。微分して答えを確認します。",
  ex1Question: "7x³ − 4x + 6をxについて積分しなさい。",
  ex1Step1: "3つの項に分け、xを含む項にはべき乗の公式を使います。",
  ex1Check: "得られた式を微分すると、7x³ − 4x + 6に戻ります。",
  ex2Question: "3√x + 2/x²をxについて積分しなさい。",
  ex2Step1: "根号と分数を指数で表すと、3x^(1/2) + 2x^(−2)です。",
  ex2Step2: "2つの項にべき乗の公式を適用します。",
  ex2Note: "x^(3/2)はx√xと同じです。",
  ex3Question: "5/xをxについて積分しなさい。",
  ex3Step1: "5/x = 5x^(−1)なので、通常のべき乗の公式は使えません。",
  ex3Check: "x ≠ 0では、5 ln|x|の導関数は5/xです。",
  ex4Question: "5x⁴ − 3x² + 2 − 7/xを積分しなさい。",
  ex4Step1: "線形性を使い、−7/xの項には対数の公式を使います。",
  ex4Check: "答えを微分すると、被積分関数の各項が得られます。",
  ex5Question: "2x^(−1/2) + 3x^(−4)を積分しなさい。",
  ex5Step1: "どちらの指数も−1ではないため、両方にべき乗の公式を使えます。",
  ex5Note: "新しい分母が0でなければ、負の指数にもべき乗の公式を使えます。",
  verifyTitle: "不思議な + C：どうして必要なの？",
  verifyEyebrow: "原始関数を確かめよう",
  verifyBody: "同じ関数の2つの原始関数は見た目が違っても、その差は定数だけです。例えば、次の2つの関数の導関数は同じです。",
  verifyConclusion: "そのため、不定積分の答えは任意定数Cを含む関数族として表します。",
  constantTitle: "関数の値からCを見つけよう！",
  constantEyebrow: "初期条件 · 1つの手がかりで十分",
  constantBody: "導関数と元の関数の値が1つ分かれば、値を代入して積分定数を決められます。",
  constantQuestion: "F'(x) = 6x − 4、F(2) = 9のとき、F(x)を求めなさい。",
  constantStep1: "導関数を積分し、関数族を求めます。",
  constantStep2: "x = 2とF(2) = 9を代入してCを求めます。",
  constantResult: "Cを決めたら、2つの条件を満たす関数を書きます。",
  secondTitle: "2階導関数から関数を組み立てよう",
  secondEyebrow: "2回積分 · 2つの手がかり",
  secondBody: "2階導関数から元の関数に戻るには、2回積分します。積分のたびに新しい定数が加わるので、定数を決めるには2つの条件が必要です。",
  secondQuestion: "f''(x) = 12x − 8、f'(0) = 5、f(0) = 3のとき、f(x)を求めなさい。",
  secondStep1: "f''を積分してf'を求め、f'(0)の値を使います。",
  secondStep2: "f'を積分してfを求め、f(0)の値を使います。",
  secondResult: "すべての条件を満たす関数は",
  curveTitle: "図形への応用：傾きから曲線を求める",
  curveEyebrow: "傾きから曲線の式へ",
  curveBody: "曲線の傾きは点ごとに変わることがあります。傾きの関数が分かれば、それを積分して曲線の式の集まりを求められます。曲線が通る点を使って、正しい式を選びます。",
  curveQuestion: "傾きがdy/dx = 4x − 3で、点(1, 2)を通る曲線があります。曲線の式と、x = 1での接線の式を求めなさい。",
  curveStep1: "傾きを積分して曲線の式の集まりを求め、点(1, 2)を使ってCを決めます。",
  curveStep2: "x = 1での傾きを求めます。その傾きと点(1, 2)から接線の式を書きます。",
  curveResult: "できました！曲線と接線の式は次のとおりです。",
  curveLabel: "曲線の式：",
  tangentLabel: "接線の式：",
  costTitle: "経済への応用：費用関数を作ろう",
  costEyebrow: "限界費用と固定費",
  costBody: "限界費用は、製品数に対する費用の変化を表します。限界費用を積分すると総費用の関数が得られ、固定費から積分定数を決められます。",
  costQuestion: "製品x個を作る限界費用はC'(x) = x/2 + 2（個あたり費用単位）で、固定費は10費用単位です。総費用の関数と、4個作る費用を求めなさい。",
  costStep1: "限界費用を積分し、C(0) = 10を使って固定費を反映します。",
  costStep2: "求めた費用関数にx = 4を代入します。",
  costResult: "すばらしい！総費用の関数と4個分の費用は次のとおりです。",
  costUnitLabel: "費用単位",
  applicationTitle: "運動への応用：速度から位置を求める",
  applicationEyebrow: "積分は現実の世界でも活躍！",
  applicationBody: "速度は位置を時間で微分したものです。速度と初期位置が分かれば、積分によって後の時刻の位置を求められます。",
  applicationQuestion: "物体の速度はv(t) = 6t − 2 m/sで、t = 0の位置は5 mです。位置を表す関数を求めなさい。",
  applicationStep1: "速度を積分し、定数を含む位置の一般式を求めます。",
  applicationStep2: "初期位置s(0) = 5を使って定数を求めます。",
  applicationResult: "したがって、t秒後の位置は",
  summaryTitle: "要点まとめ",
  summaryEyebrow: "大切なポイントをおさらい",
  summary1: "fの原始関数FはF'(x) = f(x)を満たします。",
  summary2: "不定積分には積分定数が含まれます：∫f(x) dx = F(x) + C。",
  summary3: "べき乗の公式では指数を1増やして新しい指数で割ります。ただしn ≠ −1です。",
  summary4: "1/xにはln|x|を使い、和・差・定数倍には線形性を使います。",
  summary5: "積分の答えを微分して確認しましょう。",
  practiceTitle: "自分で練習",
  practiceEyebrow: "一つずつ丁寧に",
  practiceIntro: "まずノートを見ずに解き、最後に答えを微分して確かめましょう。",
  practice1: "∫(8x³ − 6x + 1) dxを求めなさい。",
  practice2: "∫(4x^(−2) + 3/x) dxを求めなさい。",
  practice3: "G'(x) = 4x + 1、G(−1) = 6のとき、G(x)を求めなさい。",
  practiceHint: "ヒント：積分定数を忘れず、x^(−1)とそれ以外の指数を区別します。答えを微分して確認しましょう。",
  footer: "考え方を理解する · 答えを確認する · 練習を続ける",
  back: "積分関数に戻る",
};

const zhCN: T = {
  badge: "教师空间 · 高中",
  title: "不定积分的概念与性质",
  subtitle: "一起认识原函数、函数族和积分法则，再运用这些概念解决问题。",
  openingTitle: "一起来联系积分与导数！",
  openingEyebrow: "核心思路 · 一步一步来",
  opening: "导数描述函数的变化。不定积分则带我们反向思考：已知一个导函数，寻找求导后能得到它的函数。这样的函数称为原函数。准备好了吗？我们先从简单的例子开始！",
  derivativePrompt: "例如，",
  derivativeConclusion: "的导数是",
  familyNote: "不过它并不是唯一的原函数。常数的导数恒为零，因此加上任意常数都不会改变导数：",
  familyMeaning: "因此，所有形如",
  familyMeaningEnd: "的函数都是",
  tableTitle: "函数及其导数示例",
  functionLabel: "函数",
  derivativeLabel: "导数",
  notationTitle: "认识不定积分的记号",
  notationEyebrow: "符号 · 含义 · 轻松记住",
  notationBody: "若F'(x) = f(x)，则f关于x的不定积分写作如下形式。符号∫表示积分号，f(x)是被积函数，dx表示对变量x积分。",
  notationNote: "不能省略常数C：一个函数通常有多个只相差一个常数的原函数。",
  rulesTitle: "基本公式与线性性质",
  rulesEyebrow: "计算小工具",
  powerRule: "当x的指数不是−1时，可以使用幂函数积分公式。",
  exceptionLabel: "指数为−1的特殊情况",
  exceptionBody: "对于1/x，其原函数是x绝对值的自然对数。该公式适用于不经过x = 0的区间。",
  linearityBody: "积分具有线性性质：和或差可以逐项积分，常数因子可以提到积分号外。",
  constantRule: "常数k的不定积分为kx + C。",
  examplesTitle: "一起来分步解题！",
  examplesEyebrow: "发现规律 · 检查答案",
  exampleLabel: "示例",
  discussionTitle: "一起练习：找出原函数",
  discussionEyebrow: "思考 · 讨论 · 讲解",
  discussionIntro: "和小组伙伴或同桌一起完成。为每个函数找出一个原函数，再求导检查答案。",
  discussion1: "求4x³的一个原函数。",
  discussion2: "求6x² − 5的一个原函数。",
  discussion3: "求3/x的一个原函数。",
  discussionHint: "记得写上+C，并留意1/x形式的项。对答案求导即可检查是否正确。",
  ex1Question: "求7x³ − 4x + 6关于x的不定积分。",
  ex1Step1: "拆成三项，对含x的项使用幂函数积分公式。",
  ex1Check: "对结果求导，会得到原来的7x³ − 4x + 6。",
  ex2Question: "求3√x + 2/x²关于x的不定积分。",
  ex2Step1: "把根式和分式改写成幂：3x^(1/2) + 2x^(−2)。",
  ex2Step2: "对两项分别使用幂函数积分公式。",
  ex2Note: "x^(3/2)也可以写成x√x。",
  ex3Question: "求5/x关于x的不定积分。",
  ex3Step1: "注意5/x = 5x^(−1)，因此不能使用通常的幂函数积分公式。",
  ex3Check: "当x ≠ 0时，5 ln|x|的导数为5/x。",
  ex4Question: "计算5x⁴ − 3x² + 2 − 7/x的不定积分。",
  ex4Step1: "使用线性性质，并用对数公式处理−7/x这一项。",
  ex4Check: "对答案求导即可逐项还原被积函数。",
  ex5Question: "求2x^(−1/2) + 3x^(−4)的不定积分。",
  ex5Step1: "两个指数都不是−1，所以可以分别使用幂函数积分公式。",
  ex5Note: "只要新的分母不为零，负指数也可以使用幂函数积分公式。",
  verifyTitle: "揭开+C的秘密：为什么不能少？",
  verifyEyebrow: "检查原函数",
  verifyBody: "同一个函数的两个原函数看起来可能不同，但它们只相差一个常数。例如，下面两个函数的导数相同：",
  verifyConclusion: "因此，不定积分的答案表示为含任意常数C的函数族。",
  constantTitle: "用一个函数值找到C！",
  constantEyebrow: "初始条件 · 一个线索就够",
  constantBody: "已知导数和原函数的一个函数值时，可以代入该值求出积分常数。",
  constantQuestion: "已知F'(x) = 6x − 4且F(2) = 9，求F(x)。",
  constantStep1: "对导数积分，得到一族函数。",
  constantStep2: "代入x = 2和F(2) = 9，求出C。",
  constantResult: "求出C后，写出同时满足两条信息的函数。",
  secondTitle: "从二阶导数重建函数",
  secondEyebrow: "连续积分两次 · 用好两个线索",
  secondBody: "从二阶导数还原原函数需要积分两次。每次积分都会产生一个新常数，因此需要两个条件确定它们。",
  secondQuestion: "设f''(x) = 12x − 8，f'(0) = 5，f(0) = 3，求f(x)。",
  secondStep1: "对f''积分得到f'，再利用f'(0)的值。",
  secondStep2: "对f'积分得到f，再利用f(0)的值。",
  secondResult: "满足全部条件的函数为",
  curveTitle: "几何应用：从斜率找到曲线",
  curveEyebrow: "从斜率到曲线方程",
  curveBody: "曲线的斜率可能随位置变化。已知斜率函数后，可以通过积分得到一族曲线方程，再利用曲线经过的一个点选出正确的方程。",
  curveQuestion: "一条曲线的斜率为dy/dx = 4x − 3，并经过点(1, 2)。求曲线方程，以及x = 1时的切线方程。",
  curveStep1: "对斜率积分得到曲线方程族，再利用点(1, 2)求出C。",
  curveStep2: "计算x = 1时的斜率，再利用这个斜率和点(1, 2)写出切线方程。",
  curveResult: "太棒了！曲线和切线方程都求出来了：",
  curveLabel: "曲线方程：",
  tangentLabel: "切线方程：",
  costTitle: "经济应用：建立成本函数",
  costEyebrow: "边际成本与固定成本",
  costBody: "边际成本描述商品数量变化时总成本的变化率。对边际成本积分可得到总成本函数，固定成本则帮助确定积分常数。",
  costQuestion: "生产x件商品的边际成本为C'(x) = x/2 + 2（每件成本单位），固定成本为10个成本单位。求总成本函数和生产4件商品的成本。",
  costStep1: "对边际成本积分，再利用C(0) = 10确定固定成本。",
  costStep2: "将x = 4代入成本函数。",
  costResult: "做得好！总成本函数和生产4件商品的成本为：",
  costUnitLabel: "个成本单位",
  applicationTitle: "运动应用：由速度求位置",
  applicationEyebrow: "积分就在真实生活中！",
  applicationBody: "速度是位置对时间的导数。已知速度和初始位置后，可以通过积分求出之后时刻的位置。",
  applicationQuestion: "一个物体的速度为v(t) = 6t − 2米/秒，t = 0时的位置为5米。求位置函数。",
  applicationStep1: "对速度积分，得到含一个常数的位置通式。",
  applicationStep2: "利用初始位置s(0) = 5求出常数。",
  applicationResult: "因此，物体经过t秒后的位置为",
  summaryTitle: "知识小结",
  summaryEyebrow: "记住这些关键点",
  summary1: "f的原函数F满足F'(x) = f(x)。",
  summary2: "不定积分包含积分常数：∫f(x) dx = F(x) + C。",
  summary3: "幂函数积分公式：指数加1，再除以新指数；要求n ≠ −1。",
  summary4: "对于1/x使用ln|x|；和、差及常数倍使用线性性质。",
  summary5: "对积分结果求导，可以检查答案。",
  practiceTitle: "自主练习",
  practiceEyebrow: "认真完成",
  practiceIntro: "先独立完成，再查看笔记。最后对结果求导，检查是否正确。",
  practice1: "求∫(8x³ − 6x + 1) dx。",
  practice2: "求∫(4x^(−2) + 3/x) dx。",
  practice3: "若G'(x) = 4x + 1且G(−1) = 6，求G(x)。",
  practiceHint: "提示：别忘记积分常数，并区分x^(−1)与其他幂次。对答案求导，检查结果。",
  footer: "理解方法 · 检查答案 · 坚持练习",
  back: "返回积分函数",
};

const ru: T = {
  badge: "Для учителей · Старшая школа",
  title: "Понятие и свойства неопределённого интеграла",
  subtitle: "Давайте разберём первообразные, семейства функций и правила интегрирования, а затем применим эти понятия при решении задач.",
  openingTitle: "Давайте свяжем интеграл и производную!",
  openingEyebrow: "Главная идея · шаг за шагом",
  opening: "Производная показывает, как изменяется функция. Неопределённый интеграл предлагает пройти обратный путь: по производной найти функции, производная которых равна заданной. Такая функция называется первообразной. Готовы попробовать? Начнём с простого примера!",
  derivativePrompt: "Например, производная функции",
  derivativeConclusion: "равна",
  familyNote: "Но это не единственная первообразная. Производная любой константы равна нулю, поэтому добавление произвольной константы не меняет производную:",
  familyMeaning: "Значит, любая функция вида",
  familyMeaningEnd: "является первообразной для",
  tableTitle: "Примеры функций и их производных",
  functionLabel: "Функция",
  derivativeLabel: "Производная",
  notationTitle: "Знакомимся с обозначением интеграла",
  notationEyebrow: "Символы · смысл · легко запомнить",
  notationBody: "Если F'(x) = f(x), неопределённый интеграл f по x записывают так. Символ ∫ — знак интеграла, f(x) — подынтегральная функция, а dx указывает переменную интегрирования.",
  notationNote: "Константу C нельзя опускать: у функции обычно много первообразных, отличающихся только константой.",
  rulesTitle: "Основные формулы и линейность",
  rulesEyebrow: "Полезные формулы для вычислений",
  powerRule: "Степенное правило применимо, если показатель степени x не равен −1.",
  exceptionLabel: "Особый случай при показателе −1",
  exceptionBody: "Для 1/x первообразная — натуральный логарифм модуля x. Формула применяется на промежутках, не пересекающих x = 0.",
  linearityBody: "Интегрирование линейно: сумму и разность интегрируют почленно, а постоянный множитель выносят за знак интеграла.",
  constantRule: "Интеграл от константы k равен kx + C.",
  examplesTitle: "Решим примеры шаг за шагом!",
  examplesEyebrow: "Найдите закономерность · проверьте ответ",
  exampleLabel: "Пример",
  discussionTitle: "Работаем вместе: найдите первообразные",
  discussionEyebrow: "Подумайте · обсудите · объясните",
  discussionIntro: "Работайте в небольшой группе или в паре. Найдите по одной первообразной для каждой функции, а затем проверьте ответ дифференцированием.",
  discussion1: "Найдите первообразную функции 4x³.",
  discussion2: "Найдите первообразную функции 6x² − 5.",
  discussion3: "Найдите первообразную функции 3/x.",
  discussionHint: "Не забудьте записать + C и обратите внимание на слагаемое вида 1/x. Проверьте ответ дифференцированием.",
  ex1Question: "Найдите интеграл 7x³ − 4x + 6 по x.",
  ex1Step1: "Разделите выражение на три слагаемых и примените степенное правило к слагаемым с x.",
  ex1Check: "Если продифференцировать результат, получится 7x³ − 4x + 6.",
  ex2Question: "Найдите интеграл 3√x + 2/x² по x.",
  ex2Step1: "Запишите корень и дробь через степени: 3x^(1/2) + 2x^(−2).",
  ex2Step2: "Примените степенное правило к обоим слагаемым.",
  ex2Note: "Выражение x^(3/2) равносильно x√x.",
  ex3Question: "Найдите интеграл 5/x по x.",
  ex3Step1: "Поскольку 5/x = 5x^(−1), обычное степенное правило неприменимо.",
  ex3Check: "При x ≠ 0 производная 5 ln|x| равна 5/x.",
  ex4Question: "Проинтегрируйте 5x⁴ − 3x² + 2 − 7/x.",
  ex4Step1: "Используйте линейность и логарифмическую формулу для слагаемого −7/x.",
  ex4Check: "Дифференцирование ответа возвращает каждое слагаемое подынтегральной функции.",
  ex5Question: "Найдите интеграл 2x^(−1/2) + 3x^(−4).",
  ex5Step1: "Оба показателя отличаются от −1, поэтому можно применить степенное правило.",
  ex5Note: "Степенное правило работает и для отрицательных показателей, если новый знаменатель не равен нулю.",
  verifyTitle: "Загадка + C: зачем она нужна?",
  verifyEyebrow: "Проверьте первообразную",
  verifyBody: "Две первообразные одной функции могут выглядеть по-разному, но отличаются только константой. Например, производные следующих функций совпадают:",
  verifyConclusion: "Поэтому неопределённый интеграл записывают как семейство функций с произвольной константой C.",
  constantTitle: "Найдите C по одному значению функции!",
  constantEyebrow: "Начальное условие · одной подсказки достаточно",
  constantBody: "Если известны производная и одно значение исходной функции, подстановка этого значения позволяет найти константу интегрирования.",
  constantQuestion: "Дано F'(x) = 6x − 4 и F(2) = 9. Найдите F(x).",
  constantStep1: "Проинтегрируйте производную и получите семейство функций.",
  constantStep2: "Подставьте x = 2 и F(2) = 9, чтобы найти C.",
  constantResult: "После нахождения C запишите функцию, удовлетворяющую обоим условиям.",
  secondTitle: "Восстановим функцию по второй производной",
  secondEyebrow: "Два интегрирования · две подсказки",
  secondBody: "Чтобы восстановить функцию по второй производной, нужно интегрировать дважды. При каждом интегрировании появляется новая константа, поэтому нужны два условия.",
  secondQuestion: "Пусть f''(x) = 12x − 8, f'(0) = 5 и f(0) = 3. Найдите f(x).",
  secondStep1: "Проинтегрируйте f'' и найдите f', затем используйте значение f'(0).",
  secondStep2: "Проинтегрируйте f' и найдите f, затем используйте значение f(0).",
  secondResult: "Функция, удовлетворяющая всем условиям:",
  curveTitle: "Геометрия: найдём кривую по наклону",
  curveEyebrow: "От наклона к уравнению кривой",
  curveBody: "Наклон кривой может меняться от точки к точке. Если известна функция наклона, её можно проинтегрировать и получить семейство уравнений кривых. Точка, через которую проходит кривая, помогает выбрать нужное уравнение.",
  curveQuestion: "Кривая имеет наклон dy/dx = 4x − 3 и проходит через точку (1, 2). Найдите уравнение кривой и касательной при x = 1.",
  curveStep1: "Проинтегрируйте наклон, получите семейство уравнений и найдите C по точке (1, 2).",
  curveStep2: "Найдите наклон при x = 1. По нему и точке (1, 2) составьте уравнение касательной.",
  curveResult: "Отлично! Уравнения кривой и касательной найдены:",
  curveLabel: "Уравнение кривой:",
  tangentLabel: "Уравнение касательной:",
  costTitle: "Экономика: составим функцию затрат",
  costEyebrow: "Предельные и постоянные затраты",
  costBody: "Предельные затраты описывают изменение общих затрат при изменении количества изделий. Интегрирование предельных затрат даёт функцию общих затрат, а постоянные затраты помогают определить константу.",
  costQuestion: "Предельные затраты на выпуск x изделий равны C'(x) = x/2 + 2 единицы затрат на изделие. Постоянные затраты составляют 10 единиц. Найдите функцию общих затрат и затраты на 4 изделия.",
  costStep1: "Проинтегрируйте предельные затраты и используйте C(0) = 10.",
  costStep2: "Подставьте x = 4 в полученную функцию затрат.",
  costResult: "Здорово! Функция общих затрат и затраты на 4 изделия равны:",
  costUnitLabel: "единиц затрат",
  applicationTitle: "Движение: найдём положение по скорости",
  applicationEyebrow: "Интегралы работают в реальной жизни!",
  applicationBody: "Скорость — это производная положения по времени. Если известны скорость и начальное положение, интегрирование позволяет найти положение в более поздний момент.",
  applicationQuestion: "Тело движется со скоростью v(t) = 6t − 2 м/с. При t = 0 его положение равно 5 м. Найдите функцию положения.",
  applicationStep1: "Проинтегрируйте скорость и получите общее выражение положения с константой.",
  applicationStep2: "Используйте начальное положение s(0) = 5, чтобы найти константу.",
  applicationResult: "Следовательно, положение тела через t секунд равно",
  summaryTitle: "Краткий итог",
  summaryEyebrow: "Запомните важные идеи",
  summary1: "Первообразная F для f удовлетворяет равенству F'(x) = f(x).",
  summary2: "Неопределённый интеграл содержит константу: ∫f(x) dx = F(x) + C.",
  summary3: "Степенное правило: увеличить показатель на единицу и разделить на новый показатель; n ≠ −1.",
  summary4: "Для 1/x используйте ln|x|; для сумм, разностей и множителей — линейность.",
  summary5: "Проверьте интеграл, продифференцировав результат.",
  practiceTitle: "Самостоятельная работа",
  practiceEyebrow: "Решайте внимательно",
  practiceIntro: "Сначала решите задания без подсказок, затем продифференцируйте результат для проверки.",
  practice1: "Найдите ∫(8x³ − 6x + 1) dx.",
  practice2: "Найдите ∫(4x^(−2) + 3/x) dx.",
  practice3: "Если G'(x) = 4x + 1 и G(−1) = 6, найдите G(x).",
  practiceHint: "Подсказка: не забудьте константу интегрирования и отличайте x^(−1) от других степеней. Проверьте ответ дифференцированием.",
  footer: "Понимайте идеи · проверяйте ответы · продолжайте практиковаться",
  back: "Назад к интегралам",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const Panel = ({ title, eyebrow, icon, children }: { title: string; eyebrow: string; icon: React.ReactNode; children: React.ReactNode }) => (
  <section className="overflow-hidden rounded-3xl border border-cyan-200/25 bg-slate-950/65 shadow-xl shadow-cyan-950/15 backdrop-blur">
    <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-cyan-300/[.06] via-violet-300/[.04] to-amber-300/[.06] px-5 py-4">
      <span className="rounded-xl bg-gradient-to-br from-cyan-300/15 to-violet-300/15 p-2 text-cyan-100">{icon}</span>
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

const Example = ({ number, label, question, children }: { number: number; label: string; question: string; children: React.ReactNode }) => (
  <article className="space-y-3 rounded-2xl border border-violet-200/20 bg-gradient-to-br from-violet-200/[.055] to-cyan-200/[.025] p-4">
    <h3 className="text-xs font-black uppercase tracking-wider text-violet-200">{label} {number}</h3>
    <p className="rounded-xl bg-black/25 p-3 text-white">{question}</p>
    <div className="space-y-3 text-slate-200">{children}</div>
  </article>
);

const SmaKonsepIntegralTakTentuPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#070b23] text-white">
      <Starfield />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.2),_transparent_65%)]" />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/integral-fungsi" />
      <main className="relative z-10 mx-auto w-full max-w-5xl space-y-5 px-4 pb-20 pt-16">
        <header className="rounded-[2rem] border border-cyan-200/30 bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-violet-600/20 p-6 text-center shadow-2xl shadow-cyan-950/30 md:p-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-cyan-200/10 px-4 py-2 text-[10px] font-black uppercase tracking-[.18em] text-cyan-100">
            <Sparkles className="h-4 w-4 text-amber-200" aria-hidden="true" /> {t.badge}
          </div>
          <h1 className="font-display text-3xl font-black leading-tight text-cyan-100 md:text-5xl">{t.title}</h1>
          <p className="mx-auto mt-4 max-w-3xl font-body text-sm leading-relaxed text-white/70 md:text-base">{t.subtitle}</p>
          <div className="mx-auto mt-6 flex max-w-2xl items-start gap-3 rounded-2xl border border-amber-200/20 bg-amber-300/[.07] p-4 text-left">
            <Lightbulb className="mt-1 h-5 w-5 shrink-0 text-amber-200" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-amber-50/85">{t.opening}</p>
          </div>
        </header>

        <Panel title={t.openingTitle} eyebrow={t.openingEyebrow} icon={<Target className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.derivativePrompt} <InlineMath math="x^3" /> {t.derivativeConclusion} <InlineMath math="3x^2" />.</p>
          <Formula math="\frac{d}{dx}(x^3)=3x^2" />
          <p>{t.familyNote}</p>
          <Formula math="\frac{d}{dx}(x^3+C)=3x^2" />
          <p>{t.familyMeaning} <InlineMath math="x^3+C" /> {t.familyMeaningEnd} <InlineMath math="3x^2" />.</p>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <h3 className="bg-white/[.04] px-4 py-3 font-semibold text-cyan-100">{t.tableTitle}</h3>
            <table className="w-full min-w-[400px] text-left">
              <thead className="text-xs uppercase tracking-wide text-white/50"><tr><th className="px-4 py-2">{t.functionLabel}</th><th className="px-4 py-2">{t.derivativeLabel}</th></tr></thead>
              <tbody className="divide-y divide-white/5">
                <tr><td className="px-4 py-3"><InlineMath math="x^4" /></td><td className="px-4 py-3"><InlineMath math="4x^3" /></td></tr>
                <tr><td className="px-4 py-3"><InlineMath math="2x^2" /></td><td className="px-4 py-3"><InlineMath math="4x" /></td></tr>
                <tr><td className="px-4 py-3"><InlineMath math="5x" /></td><td className="px-4 py-3"><InlineMath math="5" /></td></tr>
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title={t.notationTitle} eyebrow={t.notationEyebrow} icon={<Sigma className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.notationBody}</p>
          <Formula math="\int f(x)\,dx=F(x)+C,\qquad F'(x)=f(x)" />
          <p className="rounded-xl border border-amber-200/15 bg-amber-200/[.05] p-3 text-amber-50/85">{t.notationNote}</p>
        </Panel>

        <Panel title={t.rulesTitle} eyebrow={t.rulesEyebrow} icon={<Calculator className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.powerRule}</p>
          <Formula math="\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\qquad(n\ne-1)" />
          <p className="font-semibold text-rose-100">{t.exceptionLabel}</p>
          <Formula math="\int\frac{1}{x}\,dx=\ln|x|+C\qquad(x\ne0)" />
          <p>{t.linearityBody}</p>
          <Formula math="\int\bigl(af(x)+bg(x)\bigr)\,dx=a\int f(x)\,dx+b\int g(x)\,dx" />
          <p>{t.constantRule}</p>
        </Panel>

        <Panel title={t.discussionTitle} eyebrow={t.discussionEyebrow} icon={<Sparkles className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.discussionIntro}</p>
          <ol className="list-decimal space-y-2 pl-5 marker:font-bold marker:text-amber-200">
            <li>{t.discussion1}</li>
            <li>{t.discussion2}</li>
            <li>{t.discussion3}</li>
          </ol>
          <p className="rounded-xl border border-amber-200/20 bg-amber-200/[.06] p-3 text-amber-50/90">{t.discussionHint}</p>
        </Panel>

        <Panel title={t.examplesTitle} eyebrow={t.examplesEyebrow} icon={<Calculator className="h-5 w-5" aria-hidden="true" />}>
          <Example number={1} label={t.exampleLabel} question={t.ex1Question}>
            <p>{t.ex1Step1}</p>
            <Formula math="\begin{aligned}\int(7x^3-4x+6)\,dx&=\frac{7}{4}x^4-2x^2+6x+C\end{aligned}" />
            <p>{t.ex1Check}</p>
          </Example>
          <Example number={2} label={t.exampleLabel} question={t.ex2Question}>
            <p>{t.ex2Step1}</p>
            <p>{t.ex2Step2}</p>
            <Formula math="\int(3x^{1/2}+2x^{-2})\,dx=2x^{3/2}-2x^{-1}+C" />
            <p>{t.ex2Note}</p>
          </Example>
          <Example number={3} label={t.exampleLabel} question={t.ex3Question}>
            <p>{t.ex3Step1}</p>
            <Formula math="\int\frac{5}{x}\,dx=5\ln|x|+C" />
            <p>{t.ex3Check}</p>
          </Example>
          <Example number={4} label={t.exampleLabel} question={t.ex4Question}>
            <p>{t.ex4Step1}</p>
            <Formula math="\int\left(5x^4-3x^2+2-\frac7x\right)dx=x^5-x^3+2x-7\ln|x|+C" />
            <p>{t.ex4Check}</p>
          </Example>
          <Example number={5} label={t.exampleLabel} question={t.ex5Question}>
            <p>{t.ex5Step1}</p>
            <Formula math="\int(2x^{-1/2}+3x^{-4})\,dx=4x^{1/2}-x^{-3}+C" />
            <p>{t.ex5Note}</p>
          </Example>
        </Panel>

        <Panel title={t.verifyTitle} eyebrow={t.verifyEyebrow} icon={<CheckCircle2 className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.verifyBody}</p>
          <Formula math="F_1(x)=x^2+4,\qquad F_2(x)=x^2-9,\qquad F_1'(x)=F_2'(x)=2x" />
          <p>{t.verifyConclusion}</p>
        </Panel>

        <Panel title={t.constantTitle} eyebrow={t.constantEyebrow} icon={<Target className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.constantBody}</p>
          <p className="rounded-xl bg-black/25 p-3 text-white">{t.constantQuestion}</p>
          <p>{t.constantStep1}</p>
          <Formula math="F(x)=\int(6x-4)\,dx=3x^2-4x+C" />
          <p>{t.constantStep2}</p>
          <Formula math="9=3(2)^2-4(2)+C=4+C\quad\Longrightarrow\quad C=5" />
          <p>{t.constantResult}</p>
          <Formula math="F(x)=3x^2-4x+5" />
        </Panel>

        <Panel title={t.secondTitle} eyebrow={t.secondEyebrow} icon={<Sigma className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.secondBody}</p>
          <p className="rounded-xl bg-black/25 p-3 text-white">{t.secondQuestion}</p>
          <p>{t.secondStep1}</p>
          <Formula math="f'(x)=\int(12x-8)\,dx=6x^2-8x+C_1,\quad f'(0)=5\Rightarrow C_1=5" />
          <p>{t.secondStep2}</p>
          <Formula math="f(x)=\int(6x^2-8x+5)\,dx=2x^3-4x^2+5x+C_2,\quad f(0)=3\Rightarrow C_2=3" />
          <p>{t.secondResult}</p>
          <Formula math="f(x)=2x^3-4x^2+5x+3" />
        </Panel>

        <Panel title={t.curveTitle} eyebrow={t.curveEyebrow} icon={<Target className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.curveBody}</p>
          <p className="rounded-xl bg-black/25 p-3 text-white">{t.curveQuestion}</p>
          <p>{t.curveStep1}</p>
          <Formula math="\frac{dy}{dx}=4x-3\quad\Longrightarrow\quad y=2x^2-3x+C,\qquad 2=2-3+C\Longrightarrow C=3" />
          <p>{t.curveStep2}</p>
          <Formula math="\left.\frac{dy}{dx}\right|_{x=1}=1,\qquad y-2=1(x-1)\Longrightarrow y=x+1" />
          <p className="font-semibold text-emerald-100">{t.curveResult}</p>
          <div className="grid gap-2 rounded-xl border border-emerald-200/15 bg-emerald-200/[.04] p-3 sm:grid-cols-2">
            <p>{t.curveLabel} <InlineMath math="y=2x^2-3x+3" /></p>
            <p>{t.tangentLabel} <InlineMath math="y=x+1" /></p>
          </div>
        </Panel>

        <Panel title={t.costTitle} eyebrow={t.costEyebrow} icon={<Calculator className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.costBody}</p>
          <p className="rounded-xl bg-black/25 p-3 text-white">{t.costQuestion}</p>
          <p>{t.costStep1}</p>
          <Formula math="C(x)=\int\left(\frac{x}{2}+2\right)dx=\frac{x^2}{4}+2x+K,\qquad C(0)=10\Longrightarrow K=10" />
          <p>{t.costStep2}</p>
          <Formula math="C(4)=\frac{4^2}{4}+2(4)+10=22" />
          <p className="font-semibold text-emerald-100">{t.costResult}</p>
          <Formula math="C(x)=\frac{x^2}{4}+2x+10,\qquad C(4)=22" />
          <p className="text-center text-xs text-white/55">{t.costUnitLabel}</p>
        </Panel>

        <Panel title={t.applicationTitle} eyebrow={t.applicationEyebrow} icon={<Lightbulb className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.applicationBody}</p>
          <p className="rounded-xl bg-black/25 p-3 text-white">{t.applicationQuestion}</p>
          <p>{t.applicationStep1}</p>
          <Formula math="s(t)=\int(6t-2)\,dt=3t^2-2t+C" />
          <p>{t.applicationStep2}</p>
          <Formula math="s(0)=5\Rightarrow C=5" />
          <p>{t.applicationResult}</p>
          <Formula math="s(t)=3t^2-2t+5\quad(\mathrm{m})" />
        </Panel>

        <Panel title={t.summaryTitle} eyebrow={t.summaryEyebrow} icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}>
          <ol className="list-decimal space-y-2 pl-5 marker:text-cyan-200">
            <li>{t.summary1}</li>
            <li>{t.summary2}</li>
            <li>{t.summary3}</li>
            <li>{t.summary4}</li>
            <li>{t.summary5}</li>
          </ol>
        </Panel>

        <Panel title={t.practiceTitle} eyebrow={t.practiceEyebrow} icon={<Target className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.practiceIntro}</p>
          <ol className="list-decimal space-y-2 pl-5 marker:text-cyan-200">
            <li>{t.practice1}</li>
            <li>{t.practice2}</li>
            <li>{t.practice3}</li>
          </ol>
          <p className="rounded-xl border border-amber-200/15 bg-amber-200/[.05] p-3 text-amber-50/85">{t.practiceHint}</p>
        </Panel>

        <div className="flex flex-col items-center justify-center gap-3 pt-3 text-center">
          <p className="text-xs text-white/45">{t.footer}</p>
          <a className="rounded-xl border border-cyan-200/20 bg-cyan-200/[.06] px-4 py-2 text-sm text-cyan-100 transition hover:bg-cyan-200/10" href="/ruang-untuk-guru/sma/buku-animasi/integral-fungsi">
            {t.back}
          </a>
        </div>
      </main>
    </div>
  );
};

export default SmaKonsepIntegralTakTentuPage;
