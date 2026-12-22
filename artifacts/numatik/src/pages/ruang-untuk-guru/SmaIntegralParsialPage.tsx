import { useState } from "react";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Calculator, CheckCircle2, Lightbulb, RotateCcw, Sparkles, Target } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

const id = {
  badge: "Ruang untuk Guru · SMA",
  title: "Teknik Pengintegralan: Integral Parsial",
  subtitle: "Yuk, uraikan hasil kali dua fungsi dengan memilih bagian yang diturunkan dan diintegralkan!",
  greeting: "Hai, Sobat Numatik! Integral parsial membantu kita mengurai hasil kali fungsi selangkah demi selangkah.",
  contextTitle: "Kapan integral parsial berguna?",
  context: "Teknik ini cocok saat integran berupa hasil kali dua fungsi dan aturan dasar atau substitusi belum langsung menyederhanakannya. Kita memilih satu bagian untuk diturunkan dan bagian lain untuk diintegralkan. Strategi ini juga muncul saat menghitung besaran yang melibatkan hasil kali, seperti posisi terhadap waktu atau model aljabar.",
  conceptTitle: "10.2.2 Menentukan integral tak tentu secara parsial",
  conceptEyebrow: "Membalik aturan turunan hasil kali",
  conceptIntro: "Turunan hasil kali dua fungsi memberi hubungan yang menjadi dasar teknik ini. Dengan mengintegralkan hubungan tersebut, kita mendapatkan rumus integral parsial.",
  ruleLabel: "Aturan hasil kali:",
  integrateLabel: "Integralkan kedua ruas:",
  rearrangeLabel: "Susun ulang untuk memperoleh rumus:",
  ruleMeaning: "Di sini, u dan v adalah fungsi yang dapat diturunkan, sedangkan du dan dv menyatakan diferensialnya. Kita memilih u dan dv agar integral yang tersisa lebih mudah dihitung.",
  formulaTitle: "Rumus utama",
  algebraTitle: "B. Integral parsial pada fungsi aljabar",
  algebraIntro: "Pada fungsi aljabar, pilih faktor yang turunannya menjadi lebih sederhana sebagai u. Pilih faktor lainnya sebagai dv, lalu tentukan v dengan mengintegralkannya.",
  guideTitle: "Petunjuk memilih u dan dv",
  guideBody: "Tandai kedua faktor pada integran. Coba jadikan faktor yang kompleks atau berpangkat sebagai u jika turunannya menyederhana; faktor yang lebih mudah diintegralkan dapat menjadi dv. Setelah itu, cek apakah integral baru benar-benar lebih sederhana.",
  guideDifferentiate: "Turunkan u",
  guideIntegrate: "Integralkan dv",
  guideResult: "Gunakan ∫u\,dv = uv − ∫v\,du",
  ex17Title: "Contoh 17 · Menghayati prosedur integral parsial",
  ex17Intro: "Tentukan integral berikut dengan rumus integral parsial. Untuk melihat hasil dengan cara lain, kita juga akan memakai substitusi setelah menyusun ulang integralnya.",
  ex17Choose: "Ambil u = √(4x − 1) dan dv = dx. Maka du = 2/√(4x − 1) dx serta v = x.",
  ex17Step2: "Masukkan pilihan itu ke dalam rumus. Karena x = ((4x − 1) + 1)/4, integral yang tersisa dapat dinyatakan kembali menggunakan integral awal dan integral sederhana.",
  ex17Step3: "Misalkan I = ∫√(4x − 1) dx. Setelah menyusun ulang, diperoleh persamaan berikut.",
  ex17Conclusion: "Jadi, hasil integralnya adalah:",
  ex17Check: "Cek dengan menurunkan hasil: turunannya kembali menjadi √(4x − 1).",
  tableTitle: "Cara tabel: turunkan satu faktor, integralkan faktor lainnya",
  tableIntro: "Tabel ini merangkum pilihan u dan dv pada Contoh 17. Baris pertama kemudian dimasukkan ke rumus parsial.",
  differentiateHead: "Turunkan",
  integrateHead: "Integralkan",
  tableU: "u=\\sqrt{4x-1}",
  tableDu: "du=\\frac{2}{\\sqrt{4x-1}}\\,dx",
  tableDv: "dv=dx",
  tableV: "v=x",
  taskTitle: "Tugas mandiri",
  task17: "Tunjukkan kembali hasil Contoh 17 dengan substitusi t = 4x − 1. Bandingkan langkahnya dengan cara integral parsial.",
  task18: "Selesaikan kembali Contoh 19 menggunakan substitusi t = 2x + 7, lalu cocokkan hasilnya dengan metode parsial berulang.",
  ex18Title: "Contoh 18 · Integral parsial pada fungsi aljabar",
  ex18Intro: "Hitung ∫x√(4x − 1) dx. Kita gunakan faktor x sebagai u, sedangkan akar menjadi bagian yang diintegralkan.",
  ex18Choose: "Pilih u = x dan dv = √(4x − 1) dx. Dari Contoh 17, v = (4x − 1)^(3/2)/6, sementara du = dx.",
  ex18Simplify: "Integral sisanya adalah ∫(4x − 1)^(3/2) dx. Gunakan t = 4x − 1, sehingga dx = dt/4.",
  ex18Conclusion: "Masukkan kembali ke rumus parsial dan rapikan hasilnya:",
  ex19Title: "Contoh 19 · Teknik parsial berulang",
  ex19Intro: "Tentukan ∫x²(2x + 7)³ dx. Karena faktor x² menyederhana ketika diturunkan, kita menerapkan integral parsial dua kali.",
  ex19First: "Langkah pertama: pilih u = x² dan dv = (2x + 7)³ dx. Maka du = 2x dx dan v = (2x + 7)⁴/8.",
  ex19Second: "Langkah kedua: terapkan integral parsial pada ∫x(2x + 7)⁴ dx, dengan u = x dan dv = (2x + 7)⁴ dx.",
  ex19Finish: "Integralkan suku yang tersisa dan gabungkan semua bagian:",
  ex19DerivedNote: "Kelanjutan perhitungan di bawah ini diturunkan dari bentuk integral yang terlihat pada sumber; bagian teks setelahnya tidak tampak pada gambar.",
  ex19Check: "Pemeriksaan: turunan bentuk akhir menyederhana kembali menjadi x²(2x + 7)³.",
  interactiveTitle: "Animasi interaktif · ikuti proses parsial",
  interactiveIntro: "Tekan tombol untuk mengikuti pilihan u dan dv hingga integral Contoh 18 terselesaikan.",
  steps: [
    { title: "Pilih bagian", body: "Ambil u = x agar turunannya menjadi 1; bagian akar dipilih sebagai dv karena integralnya sudah ditemukan pada Contoh 17.", math: "u=x,\\quad dv=\\sqrt{4x-1}\\,dx" },
    { title: "Turunkan dan integralkan", body: "Hitung du dan v. Ingat, v adalah antiturunan dari dv.", math: "du=dx,\\quad v=\\frac{(4x-1)^{3/2}}{6}" },
    { title: "Terapkan rumus", body: "Gunakan uv − ∫v du. Satu integral yang lebih sederhana masih perlu dihitung.", math: "\\int x\\sqrt{4x-1}\\,dx=\\frac{x(4x-1)^{3/2}}{6}-\\frac16\\int(4x-1)^{3/2}\\,dx" },
    { title: "Selesaikan", body: "Substitusi t = 4x − 1 pada integral sisa, lalu sederhanakan.", math: "\\int x\\sqrt{4x-1}\\,dx=\\frac{(4x-1)^{5/2}}{40}+\\frac{(4x-1)^{3/2}}{24}+C" },
  ],
  previous: "Langkah sebelumnya",
  next: "Langkah berikutnya",
  restart: "Ulangi animasi",
  diagramTitle: "Alur kerja integral parsial",
  diagramStart: "Pilih u dan dv",
  diagramDifferentiate: "Turunkan u → du",
  diagramIntegrate: "Integralkan dv → v",
  diagramApply: "Susun uv − ∫v du",
  diagramFinish: "Hitung integral sisa",
  challengesTitle: "Tantangan untuk Sobat Numatik",
  challengeIntro: "Pilih strategi yang pas, lalu buka pembahasan untuk memeriksa langkah dan jawabanmu.",
  easy: "Mudah",
  medium: "Sedang",
  hard: "Sulit",
  easyQuestion: "Hitung integral berikut.",
  easyHint: "Pakai rumus parsial dengan u = 1 dan dv = √(3x + 2) dx, atau gunakan substitusi untuk memeriksa hasil.",
  easySolution: "\\int\\sqrt{3x+2}\\,dx=\\frac{2}{9}(3x+2)^{3/2}+C",
  mediumQuestion: "Hitung integral berikut.",
  mediumHint: "Mulai dengan u = x dan dv = √(3x + 2) dx. Integralkan kembali bagian yang tersisa.",
  mediumSolution: "\\int x\\sqrt{3x+2}\\,dx=\\frac{2}{45}(3x+2)^{5/2}-\\frac{4}{27}(3x+2)^{3/2}+C",
  hardQuestion: "Tentukan integral berikut dengan parsial berulang.",
  hardHint: "Mulai dengan u = x² dan dv = √(3x + 2) dx; terapkan lagi rumus pada integral sisa yang masih memuat x.",
  hardSolution: "\\int x^2\\sqrt{3x+2}\\,dx=\\frac{2}{189}(3x+2)^{7/2}-\\frac{8}{135}(3x+2)^{5/2}+\\frac{8}{81}(3x+2)^{3/2}+C",
  show: "Lihat pembahasan",
  hide: "Tutup pembahasan",
  tipsTitle: "Tips dan trik integral parsial",
  tip1Title: "Pilih u dengan cermat",
  tip1: "Utamakan faktor yang turunannya lebih sederhana, sehingga integral sisa lebih mudah ditangani.",
  tip2Title: "Hitung v dengan teliti",
  tip2: "Pastikan v benar-benar antiturunan dari dv. Periksa koefisien fungsi dalam, terutama pada bentuk ax + b.",
  tip3Title: "Jangan lupakan tanda minus",
  tip3: "Rumusnya uv − ∫v du. Tulis tanda minus sebelum menyederhanakan integral sisa.",
  tip4Title: "Ulangi bila perlu",
  tip4: "Jika integral sisa masih berupa hasil kali, gunakan rumus lagi. Berhenti saat bentuknya mudah dihitung.",
  summaryTitle: "Rangkuman: kamu makin jago!",
  summary1: "Rumus integral parsial: ∫u dv = uv − ∫v du.",
  summary2: "Tentukan du dengan menurunkan u dan tentukan v dengan mengintegralkan dv.",
  summary3: "Untuk Contoh 18, satu kali parsial menyisakan integral pangkat yang mudah disubstitusi.",
  summary4: "Untuk Contoh 19, ulangi parsial sampai integral sisanya sederhana dan selalu sertakan + C.",
  closing: "Mantap, Sobat Numatik! Kamu sudah berlatih memilih u dan dv, menggunakan rumus parsial, serta mengulang langkahnya dengan rapi. Terus semangat—cek hasil dengan turunan, ya!",
  back: "Kembali ke daftar Integral Fungsi",
};

type T = typeof id;

const en: T = {
  badge: "Teacher Resources · High School",
  title: "Integration Techniques: Integration by Parts",
  subtitle: "Let's break a product of functions into steps by choosing what to differentiate and integrate!",
  greeting: "Hi, Numatik friends! Integration by parts helps us unpack a product one step at a time.",
  contextTitle: "When is integration by parts useful?",
  context: "This technique is useful when the integrand is a product of functions and basic rules or substitution do not simplify it directly. We choose one part to differentiate and another to integrate. The method also appears when calculating quantities involving products, such as position over time or algebraic models.",
  conceptTitle: "10.2.2 Finding indefinite integrals by parts",
  conceptEyebrow: "Reverse the product rule",
  conceptIntro: "The derivative of a product of two functions gives the relationship behind this technique. Integrating that relationship leads to the integration-by-parts formula.",
  ruleLabel: "Product rule:",
  integrateLabel: "Integrate both sides:",
  rearrangeLabel: "Rearrange to obtain the formula:",
  ruleMeaning: "Here, u and v are differentiable functions, while du and dv denote their differentials. Choose u and dv so the remaining integral is easier to evaluate.",
  formulaTitle: "Main formula",
  algebraTitle: "B. Integration by parts for algebraic functions",
  algebraIntro: "For algebraic functions, choose the factor whose derivative becomes simpler as u. Choose the other factor as dv, then find v by integrating it.",
  guideTitle: "Choosing u and dv",
  guideBody: "Identify the two factors in the integrand. Try using a complex or powered factor as u if differentiation simplifies it; the factor that is easier to integrate can be dv. Then check whether the remaining integral is genuinely simpler.",
  guideDifferentiate: "Differentiate u",
  guideIntegrate: "Integrate dv",
  guideResult: "Use ∫u\,dv = uv − ∫v\,du",
  ex17Title: "Example 17 · Understanding the integration-by-parts procedure",
  ex17Intro: "Evaluate the following integral using integration by parts. To see another route, we will also use substitution after rearranging the integral.",
  ex17Choose: "Let u = √(4x − 1) and dv = dx. Then du = 2/√(4x − 1) dx and v = x.",
  ex17Step2: "Substitute these choices into the formula. Since x = ((4x − 1) + 1)/4, rewrite the remaining integral using the original integral and a simpler one.",
  ex17Step3: "Let I = ∫√(4x − 1) dx. Rearranging gives the following equation.",
  ex17Conclusion: "Therefore, the integral is:",
  ex17Check: "Check by differentiating the result: its derivative is √(4x − 1).",
  tableTitle: "Tabular method: differentiate one factor and integrate the other",
  tableIntro: "This table summarizes the choices of u and dv in Example 17. Substitute the first row into the parts formula.",
  differentiateHead: "Differentiate",
  integrateHead: "Integrate",
  tableU: "u=\\sqrt{4x-1}",
  tableDu: "du=\\frac{2}{\\sqrt{4x-1}}\\,dx",
  tableDv: "dv=dx",
  tableV: "v=x",
  taskTitle: "Independent practice",
  task17: "Reproduce Example 17 using the substitution t = 4x − 1. Compare your steps with integration by parts.",
  task18: "Solve Example 19 again using t = 2x + 7, then compare the result with repeated integration by parts.",
  ex18Title: "Example 18 · Integration by parts with an algebraic function",
  ex18Intro: "Evaluate ∫x√(4x − 1) dx. Use x as u and take the square-root expression as the part to integrate.",
  ex18Choose: "Let u = x and dv = √(4x − 1) dx. From Example 17, v = (4x − 1)^(3/2)/6, while du = dx.",
  ex18Simplify: "The remaining integral is ∫(4x − 1)^(3/2) dx. Use t = 4x − 1, so dx = dt/4.",
  ex18Conclusion: "Substitute into the parts formula and simplify:",
  ex19Title: "Example 19 · Repeated integration by parts",
  ex19Intro: "Evaluate ∫x²(2x + 7)³ dx. Since differentiating x² simplifies it, apply integration by parts twice.",
  ex19First: "First step: let u = x² and dv = (2x + 7)³ dx. Then du = 2x dx and v = (2x + 7)⁴/8.",
  ex19Second: "Second step: apply integration by parts to ∫x(2x + 7)⁴ dx, using u = x and dv = (2x + 7)⁴ dx.",
  ex19Finish: "Integrate the remaining term and combine the parts:",
  ex19DerivedNote: "The continuation below is derived from the integral visible in the source; the text that follows is not visible in the image.",
  ex19Check: "Check: differentiating the final expression simplifies back to x²(2x + 7)³.",
  interactiveTitle: "Interactive animation · follow the parts method",
  interactiveIntro: "Use the buttons to follow the choice of u and dv until Example 18 is solved.",
  steps: [
    { title: "Choose the parts", body: "Take u = x so its derivative is 1; choose the square-root expression as dv because its integral was found in Example 17.", math: "u=x,\\quad dv=\\sqrt{4x-1}\\,dx" },
    { title: "Differentiate and integrate", body: "Find du and v. Remember, v is an antiderivative of dv.", math: "du=dx,\\quad v=\\frac{(4x-1)^{3/2}}{6}" },
    { title: "Apply the formula", body: "Use uv − ∫v du. One simpler integral remains to be evaluated.", math: "\\int x\\sqrt{4x-1}\\,dx=\\frac{x(4x-1)^{3/2}}{6}-\\frac16\\int(4x-1)^{3/2}\\,dx" },
    { title: "Finish", body: "Substitute t = 4x − 1 into the remaining integral, then simplify.", math: "\\int x\\sqrt{4x-1}\\,dx=\\frac{(4x-1)^{5/2}}{40}+\\frac{(4x-1)^{3/2}}{24}+C" },
  ],
  previous: "Previous step",
  next: "Next step",
  restart: "Replay animation",
  diagramTitle: "Integration-by-parts workflow",
  diagramStart: "Choose u and dv",
  diagramDifferentiate: "Differentiate u → du",
  diagramIntegrate: "Integrate dv → v",
  diagramApply: "Form uv − ∫v du",
  diagramFinish: "Evaluate the remainder",
  challengesTitle: "Challenges for Numatik friends",
  challengeIntro: "Choose a suitable strategy, then reveal the worked solution to check your steps and answer.",
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  easyQuestion: "Evaluate the integral.",
  easyHint: "Use parts with u = 1 and dv = √(3x + 2) dx, or use substitution to check the result.",
  easySolution: "\\int\\sqrt{3x+2}\\,dx=\\frac{2}{9}(3x+2)^{3/2}+C",
  mediumQuestion: "Evaluate the integral.",
  mediumHint: "Start with u = x and dv = √(3x + 2) dx. Integrate the remaining part.",
  mediumSolution: "\\int x\\sqrt{3x+2}\\,dx=\\frac{2}{45}(3x+2)^{5/2}-\\frac{4}{27}(3x+2)^{3/2}+C",
  hardQuestion: "Evaluate the integral using repeated parts.",
  hardHint: "Start with u = x² and dv = √(3x + 2) dx; apply the formula again to the remaining integral containing x.",
  hardSolution: "\\int x^2\\sqrt{3x+2}\\,dx=\\frac{2}{189}(3x+2)^{7/2}-\\frac{8}{135}(3x+2)^{5/2}+\\frac{8}{81}(3x+2)^{3/2}+C",
  show: "Show solution",
  hide: "Hide solution",
  tipsTitle: "Integration-by-parts tips and tricks",
  tip1Title: "Choose u thoughtfully",
  tip1: "Prefer the factor whose derivative becomes simpler, making the remaining integral easier to handle.",
  tip2Title: "Find v carefully",
  tip2: "Make sure v is an antiderivative of dv. Check coefficients, especially for expressions ax + b.",
  tip3Title: "Keep the minus sign",
  tip3: "The formula is uv − ∫v du. Write the minus sign before simplifying the remaining integral.",
  tip4Title: "Repeat when needed",
  tip4: "If the remaining integral is still a product, apply the formula again. Stop when it is easy to evaluate.",
  summaryTitle: "Summary: you're getting the hang of it!",
  summary1: "Integration by parts: ∫u dv = uv − ∫v du.",
  summary2: "Find du by differentiating u and find v by integrating dv.",
  summary3: "For Example 18, one application leaves a power integral that is easy to handle by substitution.",
  summary4: "For Example 19, repeat the method until the remaining integral is simple, and always include + C.",
  closing: "Great work, Numatik friends! You practised choosing u and dv, applying the parts formula, and repeating the steps carefully. Keep going—and check your result by differentiating!",
  back: "Back to Integral Functions",
};

const msMY: T = {
  badge: "Sumber Guru · Sekolah Menengah Atas",
  title: "Teknik Pengamiran: Pengamiran Bahagian",
  subtitle: "Jom uraikan hasil darab dua fungsi dengan memilih bahagian yang diterbitkan dan yang disepadukan!",
  greeting: "Hai, Sahabat Numatik! Pengamiran bahagian membantu kita menghuraikan hasil darab fungsi langkah demi langkah.",
  contextTitle: "Bilakah pengamiran bahagian berguna?",
  context: "Teknik ini sesuai apabila integran ialah hasil darab fungsi dan peraturan asas atau penggantian belum memudahkannya secara langsung. Kita memilih satu bahagian untuk diterbitkan dan satu lagi untuk disepadukan. Kaedah ini juga muncul dalam pengiraan kuantiti yang melibatkan hasil darab, seperti kedudukan mengikut masa atau model algebra.",
  conceptTitle: "10.2.2 Menentukan kamiran tak tentu secara bahagian",
  conceptEyebrow: "Songsangkan peraturan hasil darab",
  conceptIntro: "Terbitan hasil darab dua fungsi memberikan hubungan asas teknik ini. Dengan mengkamirkan hubungan tersebut, kita memperoleh rumus pengamiran bahagian.",
  ruleLabel: "Peraturan hasil darab:",
  integrateLabel: "Kamirkan kedua-dua belah:",
  rearrangeLabel: "Susun semula untuk memperoleh rumus:",
  ruleMeaning: "Di sini, u dan v ialah fungsi yang boleh diterbitkan, manakala du dan dv mewakili pembezaannya. Pilih u dan dv supaya kamiran yang tinggal lebih mudah dihitung.",
  formulaTitle: "Rumus utama",
  algebraTitle: "B. Pengamiran bahagian bagi fungsi algebra",
  algebraIntro: "Bagi fungsi algebra, pilih faktor yang terbitannya menjadi lebih ringkas sebagai u. Pilih faktor yang satu lagi sebagai dv, kemudian tentukan v dengan mengkamirkannya.",
  guideTitle: "Panduan memilih u dan dv",
  guideBody: "Kenal pasti dua faktor dalam integran. Cuba jadikan faktor yang kompleks atau berpangkat sebagai u jika penerbitannya memudahkannya; faktor yang lebih mudah dikamirkan boleh menjadi dv. Kemudian semak sama ada kamiran yang tinggal benar-benar lebih mudah.",
  guideDifferentiate: "Terbitkan u",
  guideIntegrate: "Kamirkan dv",
  guideResult: "Gunakan ∫u\\,dv = uv − ∫v\\,du",
  ex17Title: "Contoh 17 · Memahami prosedur pengamiran bahagian",
  ex17Intro: "Hitung kamiran berikut menggunakan rumus pengamiran bahagian. Untuk melihat cara lain, kita juga akan menggunakan penggantian selepas menyusun semula kamiran.",
  ex17Choose: "Ambil u = √(4x − 1) dan dv = dx. Maka du = 2/√(4x − 1) dx serta v = x.",
  ex17Step2: "Gantikan pilihan ini ke dalam rumus. Oleh sebab x = ((4x − 1) + 1)/4, kamiran yang tinggal boleh ditulis semula menggunakan kamiran asal dan satu kamiran yang lebih mudah.",
  ex17Step3: "Katakan I = ∫√(4x − 1) dx. Selepas disusun semula, kita memperoleh persamaan berikut.",
  ex17Conclusion: "Jadi, hasil kamirannya ialah:",
  ex17Check: "Semak dengan menerbitkan hasilnya: terbitannya kembali menjadi √(4x − 1).",
  tableTitle: "Kaedah jadual: terbitkan satu faktor dan kamirkan faktor yang lain",
  tableIntro: "Jadual ini merumuskan pilihan u dan dv dalam Contoh 17. Gantikan baris pertama ke dalam rumus bahagian.",
  differentiateHead: "Terbitkan",
  integrateHead: "Kamirkan",
  tableU: "u=\\sqrt{4x-1}",
  tableDu: "du=\\frac{2}{\\sqrt{4x-1}}\\,dx",
  tableDv: "dv=dx",
  tableV: "v=x",
  taskTitle: "Latihan kendiri",
  task17: "Tunjukkan semula hasil Contoh 17 menggunakan penggantian t = 4x − 1. Bandingkan langkahnya dengan cara pengamiran bahagian.",
  task18: "Selesaikan semula Contoh 19 menggunakan penggantian t = 2x + 7, kemudian bandingkan hasilnya dengan pengamiran bahagian berulang.",
  ex18Title: "Contoh 18 · Pengamiran bahagian bagi fungsi algebra",
  ex18Intro: "Hitung ∫x√(4x − 1) dx. Gunakan x sebagai u, manakala bentuk punca kuasa dua menjadi bahagian yang dikamirkan.",
  ex18Choose: "Pilih u = x dan dv = √(4x − 1) dx. Daripada Contoh 17, v = (4x − 1)^(3/2)/6, manakala du = dx.",
  ex18Simplify: "Kamiran yang tinggal ialah ∫(4x − 1)^(3/2) dx. Gunakan t = 4x − 1, maka dx = dt/4.",
  ex18Conclusion: "Gantikan ke dalam rumus bahagian dan ringkaskan:",
  ex19Title: "Contoh 19 · Pengamiran bahagian berulang",
  ex19Intro: "Tentukan ∫x²(2x + 7)³ dx. Oleh sebab menerbitkan faktor x² menjadikannya lebih ringkas, gunakan pengamiran bahagian dua kali.",
  ex19First: "Langkah pertama: pilih u = x² dan dv = (2x + 7)³ dx. Maka du = 2x dx dan v = (2x + 7)⁴/8.",
  ex19Second: "Langkah kedua: gunakan pengamiran bahagian pada ∫x(2x + 7)⁴ dx, dengan u = x dan dv = (2x + 7)⁴ dx.",
  ex19Finish: "Kamirkan sebutan yang tinggal dan gabungkan semua bahagian:",
  ex19DerivedNote: "Sambungan pengiraan di bawah diterbitkan daripada bentuk kamiran yang kelihatan dalam sumber; teks selepasnya tidak kelihatan pada imej.",
  ex19Check: "Semakan: terbitan ungkapan akhir kembali menjadi x²(2x + 7)³.",
  interactiveTitle: "Animasi interaktif · ikuti proses bahagian",
  interactiveIntro: "Tekan butang untuk mengikuti pilihan u dan dv sehingga Contoh 18 diselesaikan.",
  steps: [
    { title: "Pilih bahagian", body: "Ambil u = x supaya terbitannya ialah 1; pilih ungkapan punca kuasa dua sebagai dv kerana kamirannya telah diperoleh dalam Contoh 17.", math: "u=x,\\quad dv=\\sqrt{4x-1}\\,dx" },
    { title: "Terbitkan dan kamirkan", body: "Cari du dan v. Ingat, v ialah antiterbitan bagi dv.", math: "du=dx,\\quad v=\\frac{(4x-1)^{3/2}}{6}" },
    { title: "Gunakan rumus", body: "Gunakan uv − ∫v du. Satu kamiran yang lebih mudah masih perlu dihitung.", math: "\\int x\\sqrt{4x-1}\\,dx=\\frac{x(4x-1)^{3/2}}{6}-\\frac16\\int(4x-1)^{3/2}\\,dx" },
    { title: "Selesaikan", body: "Gantikan t = 4x − 1 ke dalam kamiran yang tinggal, kemudian ringkaskan.", math: "\\int x\\sqrt{4x-1}\\,dx=\\frac{(4x-1)^{5/2}}{40}+\\frac{(4x-1)^{3/2}}{24}+C" },
  ],
  previous: "Langkah sebelumnya",
  next: "Langkah seterusnya",
  restart: "Ulang animasi",
  diagramTitle: "Aliran kerja pengamiran bahagian",
  diagramStart: "Pilih u dan dv",
  diagramDifferentiate: "Terbitkan u → du",
  diagramIntegrate: "Kamirkan dv → v",
  diagramApply: "Bentuk uv − ∫v du",
  diagramFinish: "Hitung kamiran yang tinggal",
  challengesTitle: "Cabaran untuk Sahabat Numatik",
  challengeIntro: "Pilih strategi yang sesuai, kemudian buka jalan kerja untuk menyemak langkah dan jawapan.",
  easy: "Mudah",
  medium: "Sederhana",
  hard: "Sukar",
  easyQuestion: "Hitung kamiran berikut.",
  easyHint: "Gunakan bahagian dengan u = 1 dan dv = √(3x + 2) dx, atau gunakan penggantian untuk menyemak hasilnya.",
  easySolution: "\\int\\sqrt{3x+2}\\,dx=\\frac{2}{9}(3x+2)^{3/2}+C",
  mediumQuestion: "Hitung kamiran berikut.",
  mediumHint: "Mulakan dengan u = x dan dv = √(3x + 2) dx. Kamirkan bahagian yang tinggal.",
  mediumSolution: "\\int x\\sqrt{3x+2}\\,dx=\\frac{2}{45}(3x+2)^{5/2}-\\frac{4}{27}(3x+2)^{3/2}+C",
  hardQuestion: "Tentukan kamiran berikut menggunakan bahagian berulang.",
  hardHint: "Mulakan dengan u = x² dan dv = √(3x + 2) dx; gunakan rumus itu sekali lagi pada kamiran yang tinggal dan masih mengandungi x.",
  hardSolution: "\\int x^2\\sqrt{3x+2}\\,dx=\\frac{2}{189}(3x+2)^{7/2}-\\frac{8}{135}(3x+2)^{5/2}+\\frac{8}{81}(3x+2)^{3/2}+C",
  show: "Lihat jalan kerja",
  hide: "Tutup jalan kerja",
  tipsTitle: "Petua dan trik pengamiran bahagian",
  tip1Title: "Pilih u dengan teliti",
  tip1: "Utamakan faktor yang terbitannya lebih ringkas supaya kamiran yang tinggal lebih mudah diurus.",
  tip2Title: "Hitung v dengan cermat",
  tip2: "Pastikan v ialah antiterbitan bagi dv. Semak pekali, terutamanya bagi bentuk ax + b.",
  tip3Title: "Jangan lupa tanda tolak",
  tip3: "Rumusnya ialah uv − ∫v du. Tulis tanda tolak sebelum meringkaskan kamiran yang tinggal.",
  tip4Title: "Ulang jika perlu",
  tip4: "Jika kamiran yang tinggal masih berupa hasil darab, gunakan rumus sekali lagi. Berhenti apabila bentuknya mudah dihitung.",
  summaryTitle: "Rumusan: semakin mahir!",
  summary1: "Rumus pengamiran bahagian: ∫u dv = uv − ∫v du.",
  summary2: "Tentukan du dengan menerbitkan u dan tentukan v dengan mengkamirkan dv.",
  summary3: "Bagi Contoh 18, satu langkah bahagian meninggalkan kamiran kuasa yang mudah diselesaikan dengan penggantian.",
  summary4: "Bagi Contoh 19, ulangi kaedah itu sehingga kamiran yang tinggal mudah, dan sentiasa sertakan + C.",
  closing: "Bagus, Sahabat Numatik! Kamu sudah berlatih memilih u dan dv, menggunakan rumus bahagian, dan mengulang langkah dengan teratur. Teruskan usaha—semak hasil dengan menerbitkannya!",
  back: "Kembali ke senarai Fungsi Kamiran",
};

const ja: T = {
  badge: "教師向け · 高校",
  title: "積分の技法：部分積分",
  subtitle: "微分する部分と積分する部分を選び、関数の積を順番に整理しましょう！",
  greeting: "こんにちは、Numatikの仲間たち！部分積分で関数の積を一歩ずつほどいていきましょう。",
  contextTitle: "部分積分はいつ役立つ？",
  context: "被積分関数が関数の積で、基本公式や置換だけではすぐに簡単にならないときに役立つ方法です。一方を微分し、もう一方を積分するように選びます。時間に対する位置や代数モデルなど、積の形を含む量の計算にも使われます。",
  conceptTitle: "10.2.2 部分積分による不定積分",
  conceptEyebrow: "積の微分法則を逆にたどる",
  conceptIntro: "二つの関数の積の微分から、この方法の基礎となる関係が得られます。その関係を積分すると、部分積分の公式になります。",
  ruleLabel: "積の微分法則：",
  integrateLabel: "両辺を積分する：",
  rearrangeLabel: "整理して公式を得る：",
  ruleMeaning: "ここでuとvは微分可能な関数で、duとdvはそれぞれの微分を表します。残る積分が簡単になるようにuとdvを選びます。",
  formulaTitle: "基本公式",
  algebraTitle: "B. 代数関数の部分積分",
  algebraIntro: "代数関数では、微分すると簡単になる因子をuに選びます。もう一方をdvとし、それを積分してvを求めます。",
  guideTitle: "uとdvの選び方",
  guideBody: "被積分関数の二つの因子を見分けましょう。複雑な形やべきの因子を微分して簡単になるならuにし、積分しやすい因子をdvにします。残った積分が本当に簡単になったか確認しましょう。",
  guideDifferentiate: "uを微分",
  guideIntegrate: "dvを積分",
  guideResult: "∫u\\,dv = uv − ∫v\\,du を使う",
  ex17Title: "例17 · 部分積分の手順を理解する",
  ex17Intro: "部分積分の公式を使って次の積分を求めます。積分を整理した後、置換を使う別の見方も確認しましょう。",
  ex17Choose: "u = √(4x − 1)、dv = dx とします。すると du = 2/√(4x − 1) dx、v = x です。",
  ex17Step2: "この選択を公式に代入します。x = ((4x − 1) + 1)/4 なので、残る積分を元の積分と簡単な積分で表し直せます。",
  ex17Step3: "I = ∫√(4x − 1) dx とおきます。整理すると次の式になります。",
  ex17Conclusion: "したがって、積分の結果は次のとおりです。",
  ex17Check: "微分して確認すると、結果の導関数は √(4x − 1) に戻ります。",
  tableTitle: "表を使う方法：一方を微分し、もう一方を積分",
  tableIntro: "この表は例17のuとdvの選択をまとめたものです。最初の行を部分積分の公式に代入します。",
  differentiateHead: "微分",
  integrateHead: "積分",
  tableU: "u=\\sqrt{4x-1}",
  tableDu: "du=\\frac{2}{\\sqrt{4x-1}}\\,dx",
  tableDv: "dv=dx",
  tableV: "v=x",
  taskTitle: "自分で練習",
  task17: "例17の結果を t = 4x − 1 と置換して導き直し、部分積分の手順と比べましょう。",
  task18: "例19を t = 2x + 7 と置換して解き直し、繰り返し部分積分した結果と比べましょう。",
  ex18Title: "例18 · 代数関数の部分積分",
  ex18Intro: "∫x√(4x − 1) dx を求めます。xをuにし、根号の部分を積分する側に選びます。",
  ex18Choose: "u = x、dv = √(4x − 1) dx とします。例17よりv = (4x − 1)^(3/2)/6、du = dx です。",
  ex18Simplify: "残る積分は ∫(4x − 1)^(3/2) dx です。t = 4x − 1 と置くと、dx = dt/4 です。",
  ex18Conclusion: "部分積分の公式に代入して整理します。",
  ex19Title: "例19 · 部分積分を繰り返す",
  ex19Intro: "∫x²(2x + 7)³ dx を求めます。x²を微分すると簡単になるため、部分積分を2回行います。",
  ex19First: "1回目：u = x²、dv = (2x + 7)³ dx とします。すると du = 2x dx、v = (2x + 7)⁴/8 です。",
  ex19Second: "2回目：∫x(2x + 7)⁴ dx に部分積分を使い、u = x、dv = (2x + 7)⁴ dx とします。",
  ex19Finish: "残った項を積分し、すべてをまとめます。",
  ex19DerivedNote: "以下の続きは、資料画像で確認できる積分式から導いたものです。その先の文章は画像に写っていません。",
  ex19Check: "確認：最終式を微分すると、x²(2x + 7)³ に戻ります。",
  interactiveTitle: "インタラクティブアニメーション · 部分積分の手順",
  interactiveIntro: "ボタンを押して、uとdvの選択から例18の解答まで順に確認しましょう。",
  steps: [
    { title: "部分を選ぶ", body: "u = x とすれば微分は1です。根号の積分は例17で求めたので、それをdvにします。", math: "u=x,\\quad dv=\\sqrt{4x-1}\\,dx" },
    { title: "微分と積分", body: "duとvを求めます。vはdvの原始関数です。", math: "du=dx,\\quad v=\\frac{(4x-1)^{3/2}}{6}" },
    { title: "公式を使う", body: "uv − ∫v du を使います。簡単になった積分が一つ残ります。", math: "\\int x\\sqrt{4x-1}\\,dx=\\frac{x(4x-1)^{3/2}}{6}-\\frac16\\int(4x-1)^{3/2}\\,dx" },
    { title: "仕上げる", body: "残った積分に t = 4x − 1 を代入し、整理します。", math: "\\int x\\sqrt{4x-1}\\,dx=\\frac{(4x-1)^{5/2}}{40}+\\frac{(4x-1)^{3/2}}{24}+C" },
  ],
  previous: "前のステップ",
  next: "次のステップ",
  restart: "アニメーションを再生",
  diagramTitle: "部分積分の流れ",
  diagramStart: "uとdvを選ぶ",
  diagramDifferentiate: "uを微分 → du",
  diagramIntegrate: "dvを積分 → v",
  diagramApply: "uv − ∫v du を作る",
  diagramFinish: "残りの積分を計算",
  challengesTitle: "Numatikの仲間へのチャレンジ",
  challengeIntro: "適切な方法を選び、解答を開いて手順と答えを確認しましょう。",
  easy: "基本",
  medium: "標準",
  hard: "発展",
  easyQuestion: "次の積分を求めましょう。",
  easyHint: "u = 1、dv = √(3x + 2) dx として部分積分するか、置換で答えを確認します。",
  easySolution: "\\int\\sqrt{3x+2}\\,dx=\\frac{2}{9}(3x+2)^{3/2}+C",
  mediumQuestion: "次の積分を求めましょう。",
  mediumHint: "u = x、dv = √(3x + 2) dx として始め、残った部分を積分します。",
  mediumSolution: "\\int x\\sqrt{3x+2}\\,dx=\\frac{2}{45}(3x+2)^{5/2}-\\frac{4}{27}(3x+2)^{3/2}+C",
  hardQuestion: "部分積分を繰り返して求めましょう。",
  hardHint: "u = x²、dv = √(3x + 2) dx とし、xが残る積分にも公式を使います。",
  hardSolution: "\\int x^2\\sqrt{3x+2}\\,dx=\\frac{2}{189}(3x+2)^{7/2}-\\frac{8}{135}(3x+2)^{5/2}+\\frac{8}{81}(3x+2)^{3/2}+C",
  show: "解答を見る",
  hide: "解答を閉じる",
  tipsTitle: "部分積分のヒント",
  tip1Title: "uを丁寧に選ぶ",
  tip1: "微分すると簡単になる因子を選ぶと、残る積分を扱いやすくできます。",
  tip2Title: "vを正確に求める",
  tip2: "vがdvの原始関数であることを確認します。ax + bの形では係数にも注意しましょう。",
  tip3Title: "マイナスを忘れない",
  tip3: "公式は uv − ∫v du です。残りを整理する前にマイナスを書きましょう。",
  tip4Title: "必要なら繰り返す",
  tip4: "残る積分がまだ積の形なら、もう一度公式を使います。計算しやすくなったら止めます。",
  summaryTitle: "まとめ：どんどん上達！",
  summary1: "部分積分の公式：∫u dv = uv − ∫v du。",
  summary2: "uを微分してduを求め、dvを積分してvを求めます。",
  summary3: "例18では、1回の部分積分で置換しやすいべき乗の積分が残ります。",
  summary4: "例19では、残りが簡単になるまで繰り返し、最後に + C を付けます。",
  closing: "よくできました、Numatikの仲間たち！uとdvの選び方、公式の使い方、繰り返し計算を練習しました。これからも頑張りましょう—微分して答えを確かめてください！",
  back: "積分関数の一覧に戻る",
};

const zhCN: T = {
  badge: "教师资源 · 高中",
  title: "积分技巧：分部积分",
  subtitle: "选择要微分和积分的部分，一步步拆解两个函数的乘积！",
  greeting: "嗨，Numatik伙伴们！分部积分能帮助我们逐步拆解函数乘积。",
  contextTitle: "什么时候适合使用分部积分？",
  context: "当被积函数是两个函数的乘积，且基本公式或换元法不能直接简化它时，可以使用这种方法。我们选择一部分求导，另一部分积分。计算含乘积的量时也会用到它，例如位置随时间的变化或代数模型。",
  conceptTitle: "10.2.2 用分部积分求不定积分",
  conceptEyebrow: "反向运用乘积求导法则",
  conceptIntro: "两个函数乘积的导数给出了这一技巧的基础关系。对这个关系积分，就能得到分部积分公式。",
  ruleLabel: "乘积求导法则：",
  integrateLabel: "两边积分：",
  rearrangeLabel: "整理得到公式：",
  ruleMeaning: "这里u和v是可导函数，du和dv表示它们的微分。选择u和dv时，要让剩下的积分更容易计算。",
  formulaTitle: "主要公式",
  algebraTitle: "B. 代数函数的分部积分",
  algebraIntro: "对于代数函数，把求导后会更简单的因子选作u。另一个因子选作dv，再通过积分求出v。",
  guideTitle: "如何选择u和dv",
  guideBody: "先找出被积式中的两个因子。如果复杂或带幂的因子求导后会简化，可将它选作u；较容易积分的因子可选作dv。然后检查剩余积分是否真的更简单。",
  guideDifferentiate: "对u求导",
  guideIntegrate: "对dv积分",
  guideResult: "使用 ∫u\\,dv = uv − ∫v\\,du",
  ex17Title: "例17 · 理解分部积分的步骤",
  ex17Intro: "用分部积分公式计算下面的积分。整理之后，我们也用换元法看看另一种思路。",
  ex17Choose: "令u = √(4x − 1)，dv = dx，则du = 2/√(4x − 1) dx，v = x。",
  ex17Step2: "将选择代入公式。因为x = ((4x − 1) + 1)/4，可以用原积分和一个较简单的积分重写剩余部分。",
  ex17Step3: "设I = ∫√(4x − 1) dx。整理后得到下面的等式。",
  ex17Conclusion: "因此，积分结果为：",
  ex17Check: "求导检查：结果的导数重新得到√(4x − 1)。",
  tableTitle: "列表法：对一个因子求导，对另一个因子积分",
  tableIntro: "下表总结了例17中u和dv的选择。将第一行代入分部积分公式。",
  differentiateHead: "求导",
  integrateHead: "积分",
  tableU: "u=\\sqrt{4x-1}",
  tableDu: "du=\\frac{2}{\\sqrt{4x-1}}\\,dx",
  tableDv: "dv=dx",
  tableV: "v=x",
  taskTitle: "自主练习",
  task17: "用换元t = 4x − 1重新推导例17的结果，并与分部积分步骤进行比较。",
  task18: "用换元t = 2x + 7重新计算例19，并将结果与重复分部积分的方法进行比较。",
  ex18Title: "例18 · 代数函数的分部积分",
  ex18Intro: "计算∫x√(4x − 1) dx。令x为u，根式部分作为要积分的部分。",
  ex18Choose: "令u = x，dv = √(4x − 1) dx。由例17得v = (4x − 1)^(3/2)/6，且du = dx。",
  ex18Simplify: "剩余积分为∫(4x − 1)^(3/2) dx。令t = 4x − 1，则dx = dt/4。",
  ex18Conclusion: "代入分部积分公式并化简：",
  ex19Title: "例19 · 重复使用分部积分",
  ex19Intro: "计算∫x²(2x + 7)³ dx。对x²求导会使表达式简化，因此连续使用两次分部积分。",
  ex19First: "第一步：令u = x²，dv = (2x + 7)³ dx，则du = 2x dx，v = (2x + 7)⁴/8。",
  ex19Second: "第二步：对∫x(2x + 7)⁴ dx使用分部积分，令u = x，dv = (2x + 7)⁴ dx。",
  ex19Finish: "积分剩余项，并合并各部分：",
  ex19DerivedNote: "下面的计算续写是根据来源图片中可见的积分式推导的；图片未显示后续文字。",
  ex19Check: "检查：对最终表达式求导，化简后得到x²(2x + 7)³。",
  interactiveTitle: "互动动画 · 跟着分部积分一步步做",
  interactiveIntro: "点击按钮，跟随u和dv的选择，直到完成例18。",
  steps: [
    { title: "选择部分", body: "令u = x，这样它的导数为1；根式的积分已在例17求出，所以将它选作dv。", math: "u=x,\\quad dv=\\sqrt{4x-1}\\,dx" },
    { title: "求导并积分", body: "求出du和v。记住，v是dv的一个原函数。", math: "du=dx,\\quad v=\\frac{(4x-1)^{3/2}}{6}" },
    { title: "应用公式", body: "使用uv − ∫v du。还需要计算一个更简单的积分。", math: "\\int x\\sqrt{4x-1}\\,dx=\\frac{x(4x-1)^{3/2}}{6}-\\frac16\\int(4x-1)^{3/2}\\,dx" },
    { title: "完成计算", body: "对剩余积分使用t = 4x − 1换元，再整理结果。", math: "\\int x\\sqrt{4x-1}\\,dx=\\frac{(4x-1)^{5/2}}{40}+\\frac{(4x-1)^{3/2}}{24}+C" },
  ],
  previous: "上一步",
  next: "下一步",
  restart: "重新播放动画",
  diagramTitle: "分部积分流程",
  diagramStart: "选择u和dv",
  diagramDifferentiate: "对u求导 → du",
  diagramIntegrate: "对dv积分 → v",
  diagramApply: "组成uv − ∫v du",
  diagramFinish: "计算剩余积分",
  challengesTitle: "给Numatik伙伴们的挑战",
  challengeIntro: "选择合适的策略，再展开解答，检查步骤和答案。",
  easy: "简单",
  medium: "中等",
  hard: "困难",
  easyQuestion: "计算下面的积分。",
  easyHint: "令u = 1、dv = √(3x + 2) dx使用分部积分，也可以用换元法检查结果。",
  easySolution: "\\int\\sqrt{3x+2}\\,dx=\\frac{2}{9}(3x+2)^{3/2}+C",
  mediumQuestion: "计算下面的积分。",
  mediumHint: "从u = x、dv = √(3x + 2) dx开始，再积分剩余部分。",
  mediumSolution: "\\int x\\sqrt{3x+2}\\,dx=\\frac{2}{45}(3x+2)^{5/2}-\\frac{4}{27}(3x+2)^{3/2}+C",
  hardQuestion: "用重复分部积分计算下面的积分。",
  hardHint: "从u = x²、dv = √(3x + 2) dx开始；对仍含x的剩余积分再次使用公式。",
  hardSolution: "\\int x^2\\sqrt{3x+2}\\,dx=\\frac{2}{189}(3x+2)^{7/2}-\\frac{8}{135}(3x+2)^{5/2}+\\frac{8}{81}(3x+2)^{3/2}+C",
  show: "查看解答",
  hide: "收起解答",
  tipsTitle: "分部积分小技巧",
  tip1Title: "认真选择u",
  tip1: "优先选择求导后更简单的因子，这样剩余积分会更容易处理。",
  tip2Title: "仔细求v",
  tip2: "确认v确实是dv的原函数。对于ax + b这样的形式，留意系数。",
  tip3Title: "别忘了负号",
  tip3: "公式是uv − ∫v du。化简剩余积分前，先写好负号。",
  tip4Title: "需要时重复",
  tip4: "如果剩余积分仍是乘积形式，就再次使用公式；直到积分容易计算为止。",
  summaryTitle: "小结：越来越熟练了！",
  summary1: "分部积分公式：∫u dv = uv − ∫v du。",
  summary2: "对u求导得到du，对dv积分得到v。",
  summary3: "例18使用一次分部积分后，会留下容易换元处理的幂函数积分。",
  summary4: "例19要重复使用该方法，直到剩余积分简单，并始终写上+C。",
  closing: "做得好，Numatik伙伴们！你已经练习了选择u和dv、使用分部积分公式以及有条理地重复步骤。继续加油，并用求导检查结果！",
  back: "返回积分函数列表",
};

const ru: T = {
  badge: "Материалы для учителя · старшая школа",
  title: "Методы интегрирования: интегрирование по частям",
  subtitle: "Разложим произведение функций на шаги, выбрав, что дифференцировать, а что интегрировать!",
  greeting: "Привет, друзья Numatik! Интегрирование по частям помогает шаг за шагом преобразовать произведение функций.",
  contextTitle: "Когда полезно интегрирование по частям?",
  context: "Этот метод подходит, когда подынтегральное выражение является произведением функций, а основные правила или замена переменной не упрощают его сразу. Одну часть выбирают для дифференцирования, другую — для интегрирования. Метод также используется при вычислении величин, содержащих произведения, например положения во времени или алгебраических моделей.",
  conceptTitle: "10.2.2 Нахождение неопределённых интегралов по частям",
  conceptEyebrow: "Обратное применение правила произведения",
  conceptIntro: "Производная произведения двух функций даёт соотношение, лежащее в основе этого метода. Интегрирование соотношения приводит к формуле интегрирования по частям.",
  ruleLabel: "Правило произведения:",
  integrateLabel: "Проинтегрируем обе части:",
  rearrangeLabel: "Преобразуем и получим формулу:",
  ruleMeaning: "Здесь u и v — дифференцируемые функции, а du и dv обозначают их дифференциалы. Выбирайте u и dv так, чтобы оставшийся интеграл было проще вычислить.",
  formulaTitle: "Основная формула",
  algebraTitle: "Б. Интегрирование по частям для алгебраических функций",
  algebraIntro: "Для алгебраических функций выберите в качестве u множитель, производная которого становится проще. Другой множитель обозначьте dv, а v найдите интегрированием.",
  guideTitle: "Как выбрать u и dv",
  guideBody: "Найдите два множителя подынтегрального выражения. Если сложный множитель или множитель со степенью упрощается при дифференцировании, попробуйте выбрать его как u; более простой для интегрирования множитель возьмите за dv. Затем проверьте, стал ли оставшийся интеграл действительно проще.",
  guideDifferentiate: "Дифференцируйте u",
  guideIntegrate: "Интегрируйте dv",
  guideResult: "Используйте ∫u\\,dv = uv − ∫v\\,du",
  ex17Title: "Пример 17 · Разбираем алгоритм интегрирования по частям",
  ex17Intro: "Вычислите интеграл по формуле интегрирования по частям. После преобразования также рассмотрим другой ход решения с заменой переменной.",
  ex17Choose: "Пусть u = √(4x − 1), dv = dx. Тогда du = 2/√(4x − 1) dx и v = x.",
  ex17Step2: "Подставьте этот выбор в формулу. Так как x = ((4x − 1) + 1)/4, оставшийся интеграл можно выразить через исходный и более простой интеграл.",
  ex17Step3: "Обозначим I = ∫√(4x − 1) dx. После преобразования получаем равенство ниже.",
  ex17Conclusion: "Следовательно, интеграл равен:",
  ex17Check: "Проверка дифференцированием: производная результата снова равна √(4x − 1).",
  tableTitle: "Табличный способ: дифференцируем один множитель, интегрируем другой",
  tableIntro: "В таблице показан выбор u и dv для примера 17. Подставьте первую строку в формулу.",
  differentiateHead: "Дифференцировать",
  integrateHead: "Интегрировать",
  tableU: "u=\\sqrt{4x-1}",
  tableDu: "du=\\frac{2}{\\sqrt{4x-1}}\\,dx",
  tableDv: "dv=dx",
  tableV: "v=x",
  taskTitle: "Самостоятельная работа",
  task17: "Получите результат примера 17 с помощью замены t = 4x − 1. Сравните шаги с интегрированием по частям.",
  task18: "Решите пример 19 ещё раз с заменой t = 2x + 7 и сравните результат с повторным интегрированием по частям.",
  ex18Title: "Пример 18 · Интегрирование по частям для алгебраической функции",
  ex18Intro: "Вычислите ∫x√(4x − 1) dx. Возьмём x за u, а корень — за интегрируемую часть.",
  ex18Choose: "Пусть u = x и dv = √(4x − 1) dx. Из примера 17 следует v = (4x − 1)^(3/2)/6, а du = dx.",
  ex18Simplify: "Оставшийся интеграл: ∫(4x − 1)^(3/2) dx. Положим t = 4x − 1, тогда dx = dt/4.",
  ex18Conclusion: "Подставим в формулу и упростим:",
  ex19Title: "Пример 19 · Повторное интегрирование по частям",
  ex19Intro: "Вычислите ∫x²(2x + 7)³ dx. Дифференцирование множителя x² упрощает выражение, поэтому применим интегрирование по частям дважды.",
  ex19First: "Первый шаг: u = x², dv = (2x + 7)³ dx. Тогда du = 2x dx и v = (2x + 7)⁴/8.",
  ex19Second: "Второй шаг: применим интегрирование по частям к ∫x(2x + 7)⁴ dx, взяв u = x и dv = (2x + 7)⁴ dx.",
  ex19Finish: "Проинтегрируем оставшееся слагаемое и объединим части:",
  ex19DerivedNote: "Продолжение вычислений ниже выведено из интеграла, видимого на источнике; последующий текст на изображении отсутствует.",
  ex19Check: "Проверка: производная окончательного выражения упрощается до x²(2x + 7)³.",
  interactiveTitle: "Интерактивная анимация · следуем шагам",
  interactiveIntro: "Нажимайте кнопки и следите за выбором u и dv до решения примера 18.",
  steps: [
    { title: "Выберите части", body: "Пусть u = x, тогда его производная равна 1. Интеграл от корня уже найден в примере 17, поэтому возьмём его за dv.", math: "u=x,\\quad dv=\\sqrt{4x-1}\\,dx" },
    { title: "Дифференцируйте и интегрируйте", body: "Найдите du и v. Помните, что v — первообразная для dv.", math: "du=dx,\\quad v=\\frac{(4x-1)^{3/2}}{6}" },
    { title: "Примените формулу", body: "Используйте uv − ∫v du. Осталось вычислить один более простой интеграл.", math: "\\int x\\sqrt{4x-1}\\,dx=\\frac{x(4x-1)^{3/2}}{6}-\\frac16\\int(4x-1)^{3/2}\\,dx" },
    { title: "Завершите", body: "Замените переменную в оставшемся интеграле: t = 4x − 1, затем упростите.", math: "\\int x\\sqrt{4x-1}\\,dx=\\frac{(4x-1)^{5/2}}{40}+\\frac{(4x-1)^{3/2}}{24}+C" },
  ],
  previous: "Предыдущий шаг",
  next: "Следующий шаг",
  restart: "Повторить анимацию",
  diagramTitle: "Порядок действий при интегрировании по частям",
  diagramStart: "Выберите u и dv",
  diagramDifferentiate: "Дифференцируйте u → du",
  diagramIntegrate: "Интегрируйте dv → v",
  diagramApply: "Составьте uv − ∫v du",
  diagramFinish: "Вычислите остаток",
  challengesTitle: "Задания для друзей Numatik",
  challengeIntro: "Выберите подходящую стратегию, затем откройте решение и проверьте ход рассуждений и ответ.",
  easy: "Лёгкий",
  medium: "Средний",
  hard: "Сложный",
  easyQuestion: "Вычислите интеграл.",
  easyHint: "Возьмите u = 1 и dv = √(3x + 2) dx или проверьте результат заменой переменной.",
  easySolution: "\\int\\sqrt{3x+2}\\,dx=\\frac{2}{9}(3x+2)^{3/2}+C",
  mediumQuestion: "Вычислите интеграл.",
  mediumHint: "Начните с u = x и dv = √(3x + 2) dx. Затем проинтегрируйте оставшуюся часть.",
  mediumSolution: "\\int x\\sqrt{3x+2}\\,dx=\\frac{2}{45}(3x+2)^{5/2}-\\frac{4}{27}(3x+2)^{3/2}+C",
  hardQuestion: "Вычислите интеграл повторным применением метода.",
  hardHint: "Начните с u = x² и dv = √(3x + 2) dx; повторите формулу для оставшегося интеграла с x.",
  hardSolution: "\\int x^2\\sqrt{3x+2}\\,dx=\\frac{2}{189}(3x+2)^{7/2}-\\frac{8}{135}(3x+2)^{5/2}+\\frac{8}{81}(3x+2)^{3/2}+C",
  show: "Показать решение",
  hide: "Скрыть решение",
  tipsTitle: "Советы по интегрированию по частям",
  tip1Title: "Продуманно выбирайте u",
  tip1: "Предпочитайте множитель, производная которого проще: тогда оставшийся интеграл будет легче вычислить.",
  tip2Title: "Аккуратно найдите v",
  tip2: "Убедитесь, что v — первообразная для dv. Проверяйте коэффициенты, особенно в выражении ax + b.",
  tip3Title: "Не забудьте минус",
  tip3: "Формула имеет вид uv − ∫v du. Запишите знак минус перед упрощением остатка.",
  tip4Title: "Повторяйте при необходимости",
  tip4: "Если оставшийся интеграл всё ещё является произведением, примените формулу ещё раз. Остановитесь, когда интеграл станет простым.",
  summaryTitle: "Итог: получается всё лучше!",
  summary1: "Формула интегрирования по частям: ∫u dv = uv − ∫v du.",
  summary2: "Найдите du дифференцированием u, а v — интегрированием dv.",
  summary3: "В примере 18 один шаг оставляет степенной интеграл, который удобно решить заменой переменной.",
  summary4: "В примере 19 повторяйте метод, пока остаток не станет простым, и не забывайте + C.",
  closing: "Отличная работа, друзья Numatik! Вы потренировались выбирать u и dv, применять формулу и повторять шаги. Продолжайте в том же духе и проверяйте ответы дифференцированием!",
  back: "Назад к разделу «Интегральные функции»",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;
type Step = T["steps"][number];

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

const InteractiveSteps = ({ steps, t }: { steps: readonly Step[]; t: T }) => {
  const [step, setStep] = useState(0);
  const current = steps[step];
  return (
    <Panel title={t.interactiveTitle} eyebrow={t.conceptEyebrow} icon={<Sparkles className="h-5 w-5" aria-hidden="true" />}>
      <p>{t.interactiveIntro}</p>
      <div className="rounded-2xl border border-violet-200/20 bg-gradient-to-br from-violet-400/10 to-cyan-400/[.04] p-4">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-violet-100">{step + 1} / {steps.length}</span>
          <div className="flex gap-1.5" aria-hidden="true">{steps.map((item, index) => <span key={item.title} className={`h-2 w-8 rounded-full transition-colors ${index <= step ? "bg-gradient-to-r from-cyan-300 to-fuchsia-300" : "bg-white/15"}`} />)}</div>
        </div>
        <h3 className="font-display font-bold text-amber-100">{current.title}</h3>
        <p className="mt-1 text-sm text-slate-300">{current.body}</p>
        <div className="mt-3 overflow-x-auto rounded-xl border border-cyan-200/15 bg-cyan-200/[.04] px-3 py-1 text-center text-cyan-100" aria-live="polite"><BlockMath math={current.math} /></div>
      </div>
      <div className="flex flex-wrap justify-between gap-2">
        <button type="button" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0} className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[.04] px-4 py-2 text-sm text-white/80 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"><ArrowLeft className="h-4 w-4" aria-hidden="true" />{t.previous}</button>
        {step < steps.length - 1 ? <button type="button" onClick={() => setStep((value) => Math.min(steps.length - 1, value + 1))} className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-50 transition hover:bg-cyan-300/20">{t.next}<ArrowRight className="h-4 w-4" aria-hidden="true" /></button> : <button type="button" onClick={() => setStep(0)} className="inline-flex items-center gap-2 rounded-xl border border-fuchsia-200/30 bg-fuchsia-300/10 px-4 py-2 text-sm font-semibold text-fuchsia-50 transition hover:bg-fuchsia-300/20"><RotateCcw className="h-4 w-4" aria-hidden="true" />{t.restart}</button>}
      </div>
    </Panel>
  );
};

const Workflow = ({ t }: { t: T }) => {
  const labels = [t.diagramStart, t.diagramDifferentiate, t.diagramIntegrate, t.diagramApply, t.diagramFinish];
  const colors = ["#22d3ee", "#a78bfa", "#34d399", "#fbbf24", "#fb7185"];
  return (
    <div className="overflow-x-auto rounded-2xl border border-violet-200/15 bg-slate-950/40 p-3">
      <svg viewBox="0 0 920 180" role="img" aria-label={t.diagramTitle} className="mx-auto min-w-[700px] w-full">
        <defs><marker id="parts-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#c4b5fd" /></marker></defs>
        {labels.map((label, index) => {
          const x = 10 + index * 182;
          return <g key={label}>
            {index < labels.length - 1 && <path d={`M ${x + 150} 88 H ${x + 174}`} stroke="#c4b5fd" strokeWidth="2" markerEnd="url(#parts-arrow)" />}
            <rect x={x} y="43" width="148" height="90" rx="18" fill={colors[index]} fillOpacity=".12" stroke={colors[index]} strokeOpacity=".65" />
            <circle cx={x + 22} cy="65" r="13" fill={colors[index]} fillOpacity=".25" />
            <text x={x + 22} y="70" textAnchor="middle" fill={colors[index]} fontSize="13" fontWeight="700">{index + 1}</text>
            <foreignObject x={x + 9} y="78" width="130" height="48"><div style={{ color: "#f8fafc", fontSize: "12px", lineHeight: "16px", textAlign: "center", fontFamily: "sans-serif" }}>{label}</div></foreignObject>
          </g>;
        })}
      </svg>
    </div>
  );
};

const SmaIntegralParsialPage = () => {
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

        <Panel title={t.contextTitle} eyebrow={t.conceptEyebrow} icon={<Lightbulb className="h-5 w-5" aria-hidden="true" />}><p>{t.context}</p></Panel>

        <Panel title={t.conceptTitle} eyebrow={t.conceptEyebrow} icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.conceptIntro}</p>
          <p className="font-semibold text-cyan-100">{t.ruleLabel}</p>
          <Formula math="d(uv)=u\,dv+v\,du" />
          <p className="font-semibold text-cyan-100">{t.integrateLabel}</p>
          <Formula math="uv=\int u\,dv+\int v\,du" />
          <p className="font-semibold text-cyan-100">{t.rearrangeLabel}</p>
          <Formula math="\boxed{\int u\,dv=uv-\int v\,du}" />
          <p className="rounded-xl border border-amber-200/15 bg-amber-200/[.045] p-3 text-amber-50/90">{t.ruleMeaning}</p>
        </Panel>

        <Panel title={t.algebraTitle} eyebrow={t.formulaTitle} icon={<Target className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.algebraIntro}</p>
          <p className="font-semibold text-cyan-100">{t.formulaTitle}</p>
          <Formula math="\int u\,dv=uv-\int v\,du" />
          <p>{t.guideBody}</p>
          <Workflow t={t} />
          <div className="grid gap-3 md:grid-cols-3">
            {[t.guideDifferentiate, t.guideIntegrate, t.guideResult].map((label, index) => <div key={label} className={`rounded-xl border p-3 text-center font-semibold ${["border-cyan-200/20 bg-cyan-300/10 text-cyan-100", "border-violet-200/20 bg-violet-300/10 text-violet-100", "border-emerald-200/20 bg-emerald-300/10 text-emerald-100"][index]}`}>{label}</div>)}
          </div>
        </Panel>

        <Panel title={t.ex17Title} eyebrow={t.algebraTitle} icon={<Calculator className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.ex17Intro}</p>
          <Formula math="\int\sqrt{4x-1}\,dx" label={t.ex17Title} />
          <p>{t.ex17Choose}</p>
          <Formula math="\int\sqrt{4x-1}\,dx=x\sqrt{4x-1}-2\int\frac{x}{\sqrt{4x-1}}\,dx" />
          <p>{t.ex17Step2}</p>
          <Formula math="x=\frac{(4x-1)+1}{4},\qquad \int\frac{x}{\sqrt{4x-1}}\,dx=\frac14\int\sqrt{4x-1}\,dx+\frac14\int\frac{dx}{\sqrt{4x-1}}" />
          <Formula math="\int\frac{dx}{\sqrt{4x-1}}=\frac12\sqrt{4x-1}+C" />
          <p>{t.ex17Step3}</p>
          <Formula math="I=x\sqrt{4x-1}-\frac12 I-\frac14\sqrt{4x-1}" />
          <p className="font-semibold text-emerald-100">{t.ex17Conclusion}</p>
          <Formula math="I=\frac23x\sqrt{4x-1}-\frac16\sqrt{4x-1}=\frac16(4x-1)^{3/2}+C" />
          <p className="rounded-xl border border-emerald-200/15 bg-emerald-200/[.045] p-3 text-emerald-50/90">{t.ex17Check}</p>
        </Panel>

        <Panel title={t.tableTitle} eyebrow={t.ex17Title} icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.tableIntro}</p>
          <div className="overflow-x-auto rounded-xl border border-orange-200/30">
            <table className="w-full min-w-[420px] border-collapse text-center text-sm">
              <thead><tr className="bg-gradient-to-r from-orange-400/20 to-rose-400/15"><th className="border-b border-orange-200/20 p-3 text-orange-100">{t.differentiateHead}</th><th className="border-b border-orange-200/20 p-3 text-orange-100">{t.integrateHead}</th></tr></thead>
              <tbody><tr><td className="border-r border-orange-200/15 p-3"><InlineMath math={t.tableU} /><br /><InlineMath math={t.tableDu} /></td><td className="p-3"><InlineMath math={t.tableDv} /><br /><InlineMath math={t.tableV} /></td></tr></tbody>
            </table>
          </div>
          <p className="font-semibold text-cyan-100">{t.formulaTitle}</p>
          <Formula math="uv-\int v\,du=x\sqrt{4x-1}-\int\frac{2x}{\sqrt{4x-1}}\,dx" />
          <aside className="rounded-2xl border border-amber-200/20 bg-gradient-to-br from-amber-300/10 to-orange-400/[.04] p-4"><h3 className="font-display font-bold text-amber-100">{t.taskTitle}</h3><ol className="mt-2 list-decimal space-y-2 pl-5 text-white/80"><li>{t.task17}</li><li>{t.task18}</li></ol></aside>
        </Panel>

        <Panel title={t.ex18Title} eyebrow={t.algebraTitle} icon={<Target className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.ex18Intro}</p>
          <Formula math="\int x\sqrt{4x-1}\,dx" />
          <p>{t.ex18Choose}</p>
          <Formula math="\int x\sqrt{4x-1}\,dx=\frac{x(4x-1)^{3/2}}{6}-\frac16\int(4x-1)^{3/2}\,dx" />
          <p>{t.ex18Simplify}</p>
          <Formula math="\int(4x-1)^{3/2}\,dx=\frac1{10}(4x-1)^{5/2}+C" />
          <p className="font-semibold text-emerald-100">{t.ex18Conclusion}</p>
          <Formula math="\int x\sqrt{4x-1}\,dx=\frac{x(4x-1)^{3/2}}6-\frac{(4x-1)^{5/2}}{60}+C=\frac{(4x-1)^{5/2}}{40}+\frac{(4x-1)^{3/2}}{24}+C" />
        </Panel>

        <InteractiveSteps steps={t.steps} t={t} />

        <Panel title={t.diagramTitle} eyebrow={t.conceptEyebrow} icon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}><Workflow t={t} /></Panel>

        <Panel title={t.ex19Title} eyebrow={t.algebraTitle} icon={<Calculator className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.ex19Intro}</p>
          <Formula math="\int x^2(2x+7)^3\,dx" />
          <p>{t.ex19First}</p>
          <Formula math="\int x^2(2x+7)^3\,dx=\frac{x^2(2x+7)^4}{8}-\frac14\int x(2x+7)^4\,dx" />
          <p>{t.ex19Second}</p>
          <Formula math="\int x(2x+7)^4\,dx=\frac{x(2x+7)^5}{10}-\frac1{10}\int(2x+7)^5\,dx=\frac{x(2x+7)^5}{10}-\frac{(2x+7)^6}{120}" />
          <p className="font-semibold text-emerald-100">{t.ex19Finish}</p>
          <p className="rounded-xl border border-amber-200/20 bg-amber-200/[.045] p-3 text-amber-50/90">{t.ex19DerivedNote}</p>
          <Formula math="\int x^2(2x+7)^3\,dx=\frac{x^2(2x+7)^4}{8}-\frac{x(2x+7)^5}{40}+\frac{(2x+7)^6}{480}+C" />
          <p className="rounded-xl border border-emerald-200/15 bg-emerald-200/[.045] p-3 text-emerald-50/90">{t.ex19Check}</p>
        </Panel>

        <Panel title={t.challengesTitle} eyebrow={`${t.easy} · ${t.medium} · ${t.hard}`} icon={<Target className="h-5 w-5" aria-hidden="true" />}>
          <p>{t.challengeIntro}</p>
          <div className="grid gap-3 md:grid-cols-3">
            <Challenge label={t.easy} question={t.easyQuestion} math="\\int\\sqrt{3x+2}\\,dx" hint={t.easyHint} solution={t.easySolution} tone="emerald" t={t} />
            <Challenge label={t.medium} question={t.mediumQuestion} math="\\int x\\sqrt{3x+2}\\,dx" hint={t.mediumHint} solution={t.mediumSolution} tone="amber" t={t} />
            <Challenge label={t.hard} question={t.hardQuestion} math="\\int x^2\\sqrt{3x+2}\\,dx" hint={t.hardHint} solution={t.hardSolution} tone="rose" t={t} />
          </div>
        </Panel>

        <Panel title={t.tipsTitle} eyebrow={t.formulaTitle} icon={<Lightbulb className="h-5 w-5" aria-hidden="true" />}>
          <div className="grid gap-3 sm:grid-cols-2">
            {[t.tip1Title, t.tip2Title, t.tip3Title, t.tip4Title].map((title, index) => <article key={title} className={`rounded-2xl border p-4 ${["border-cyan-200/25 bg-gradient-to-br from-cyan-400/15 to-blue-400/[.04]", "border-violet-200/25 bg-gradient-to-br from-violet-400/15 to-fuchsia-400/[.04]", "border-amber-200/25 bg-gradient-to-br from-amber-400/15 to-orange-400/[.04]", "border-emerald-200/25 bg-gradient-to-br from-emerald-400/15 to-teal-400/[.04]"][index]}`}><h3 className={`font-display font-bold ${["text-cyan-100", "text-violet-100", "text-amber-100", "text-emerald-100"][index]}`}>0{index + 1} · {title}</h3><p className="mt-2 text-sm text-white/75">{[t.tip1, t.tip2, t.tip3, t.tip4][index]}</p></article>)}
          </div>
        </Panel>

        <Panel title={t.summaryTitle} eyebrow={t.conceptEyebrow} icon={<CheckCircle2 className="h-5 w-5" aria-hidden="true" />}>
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

export default SmaIntegralParsialPage;
