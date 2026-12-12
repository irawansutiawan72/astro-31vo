import { useState } from "react";
import {
  ArrowLeft,
  BookOpen,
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
  steps: { text: string; math: string }[];
  answerMath: string;
  conclusion: string;
};

type SectionCopy = {
  title: string;
  summary: string;
  examples: ExampleCopy[];
};

const id = {
  title: "Konjugat dan Pembagian Bilangan Kompleks",
  eyebrow: "BILANGAN KOMPLEKS · PEMINATAN MIPA · BUKU ANIMASI SMA",
  intro:
    "Ada pasangan istimewa yang membantu merapikan bilangan kompleks: konjugat! Dengan pasangan ini, pembagian yang tampak rumit bisa berubah jadi langkah yang teratur. Yuk, kita bedah bersama!",
  back: "Kembali ke Bilangan Kompleks",
  summaryTitle: "Ringkasan Intisari",
  summary:
    "Konjugat mengubah tanda komponen imajiner tanpa mengubah komponen real. Saat membagi, kalikan pembilang dan penyebut dengan konjugat penyebut. Penyebut kemudian menjadi bilangan real, selama bilangan pembagi bukan nol.",
  conceptTitle: "Apa gunanya konjugat?",
  conceptText:
    "Konjugat membuat pasangan bilangan kompleks menghasilkan bilangan real ketika dikalikan. Sifat ini menjadi kunci untuk mengubah pecahan kompleks menjadi bentuk yang lebih mudah dibaca.",
  divisionTitle: "Peta pembagian",
  divisionText:
    "Kalikan pembilang dan penyebut dengan konjugat penyebut. Nilai pecahan tidak berubah karena kita mengalikan dengan satu, tetapi penyebutnya menjadi jumlah kuadrat komponen.",
  formulaLabel: "Rumus inti",
  examplesTitle: "Contoh dan Pembahasan",
  questionLabel: "Soal",
  solutionLabel: "Langkah demi langkah",
  answerLabel: "Jawaban",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  visualTitle: "Penjelajah Konjugat dan Pembagian",
  visualIntro:
    "Ubah komponen bilangan pertama dan pembagi. Pilih mode konjugat untuk melihat pencerminan terhadap sumbu real, atau mode bagi untuk mengamati hasil pembagian.",
  chartAria:
    "Bidang kompleks interaktif yang menampilkan bilangan, konjugatnya, dan hasil pembagian.",
  realAxis: "Sumbu real",
  imaginaryAxis: "Sumbu imajiner",
  firstNumber: "Bilangan pertama",
  divisor: "Bilangan pembagi",
  realCoefficient: "Komponen real",
  imaginaryCoefficient: "Koefisien imajiner",
  conjugateMode: "Lihat konjugat",
  divisionMode: "Bagi bilangan",
  resultLabel: "Hasil",
  originalLegend: "Bilangan awal",
  conjugateLegend: "Konjugat",
  quotientLegend: "Hasil bagi",
  denominatorWarning:
    "Pembagi tidak boleh sama dengan nol. Ubah salah satu komponennya agar hasil bagi dapat dihitung.",
  reset: "Atur ulang",
  tipTitle: "Trik jitu",
  tip:
    "Konjugat pembagi memiliki komponen real yang sama dan tanda komponen imajiner yang berlawanan. Sesudah mengalikan, pastikan penyebutnya menjadi jumlah kuadrat, bukan masih memuat satuan imajiner.",
  outroTitle: "Siap lanjut ke bidang kompleks?",
  outro:
    "Coba ubah komponen pada penjelajah dan amati pasangan titik yang saling bercermin. Setelah pembagian, kita bisa melihat operasi bilangan kompleks melalui diagram Argand.",
  sections: [
    {
      title: "Mengenali Konjugat",
      summary:
        "Konjugat diperoleh dengan mempertahankan komponen real dan membalik tanda koefisien imajiner. Pasangan ini saling mencerminkan pada bidang kompleks.",
      examples: [
        {
          title: "Menentukan konjugat langsung",
          prompt: "Tuliskan konjugat dari bilangan kompleks berikut.",
          questionMath: "z=4-3i",
          steps: [
            { text: "Pertahankan komponen realnya.", math: "\\operatorname{Re}(z)=4" },
            { text: "Balik tanda koefisien imajinernya.", math: "\\overline{z}=4+3i" },
          ],
          answerMath: "\\overline{z}=4+3i",
          conclusion: "Konjugatnya adalah 4+3i. Tanda komponen imajiner berubah, sedangkan komponen real tetap.",
        },
        {
          title: "Memeriksa sifat jumlah dan hasil kali",
          prompt: "Untuk bilangan berikut, tentukan konjugat, jumlah dengan konjugat, dan hasil kalinya.",
          questionMath: "z=-2+5i",
          steps: [
            { text: "Balik tanda koefisien imajiner untuk memperoleh pasangan konjugat.", math: "\\overline{z}=-2-5i" },
            { text: "Jumlahkan pasangan tersebut.", math: "z+\\overline{z}=(-2+5i)+(-2-5i)=-4" },
            { text: "Kalikan; suku imajiner saling menghilangkan.", math: "z\\overline{z}=(-2)^2+5^2=29" },
          ],
          answerMath: "\\overline{z}=-2-5i,\\quad z+\\overline{z}=-4,\\quad z\\overline{z}=29",
          conclusion: "Jumlah suatu bilangan dengan konjugatnya bernilai real, begitu juga hasil kalinya.",
        },
        {
          title: "Menemukan komponen dari konjugat",
          prompt: "Bilangan z berbentuk seperti di bawah. Jika konjugatnya sama dengan bilangan di ruas kanan, cari x dan y.",
          questionMath: "z=(x+2)+(3y-1)i,\\quad\\overline{z}=5-8i",
          steps: [
            { text: "Cocokkan komponen real pada z dan konjugatnya.", math: "x+2=5\\quad\\Rightarrow\\quad x=3" },
            { text: "Ingat bahwa konjugat membalik tanda koefisien imajiner.", math: "-(3y-1)=-8" },
            { text: "Selesaikan persamaan untuk y.", math: "3y-1=8\\quad\\Rightarrow\\quad y=3" },
          ],
          answerMath: "x=3,\\quad y=3",
          conclusion: "Nilai x=3 dan y=3 membuat bentuk z sesuai dengan informasi konjugat.",
        },
      ],
    },
    {
      title: "Membagi dengan Bantuan Konjugat",
      summary:
        "Agar penyebut tidak memuat satuan imajiner, kalikan pembilang dan penyebut dengan konjugat penyebut. Penyebut berubah menjadi jumlah kuadrat kedua komponennya.",
      examples: [
        {
          title: "Pembagian sederhana",
          prompt: "Nyatakan hasil pembagian berikut dalam bentuk standar.",
          questionMath: "\\frac{6+2i}{2+i}",
          steps: [
            { text: "Kalikan pembilang dan penyebut dengan konjugat penyebut.", math: "\\frac{(6+2i)(2-i)}{(2+i)(2-i)}" },
            { text: "Sederhanakan pembilang dan penyebutnya.", math: "\\frac{14-2i}{2^2+1^2}" },
            { text: "Bagi setiap komponen dengan penyebut real.", math: "\\frac{14}{5}-\\frac{2}{5}i" },
          ],
          answerMath: "\\frac{14}{5}-\\frac{2}{5}i",
          conclusion: "Hasil bagi sudah berbentuk standar dan penyebutnya tidak lagi memuat i.",
        },
        {
          title: "Membagi dengan koefisien bertanda",
          prompt: "Hitung hasil bagi berikut menggunakan konjugat penyebut.",
          questionMath: "\\frac{3-4i}{1+2i}",
          steps: [
            { text: "Gunakan pasangan konjugat dari penyebut.", math: "\\frac{(3-4i)(1-2i)}{(1+2i)(1-2i)}" },
            { text: "Kembangkan pembilang dan sederhanakan penyebut.", math: "\\frac{-5-10i}{1^2+2^2}" },
            { text: "Bagi pembilang dengan bilangan real pada penyebut.", math: "-1-2i" },
          ],
          answerMath: "-1-2i",
          conclusion: "Hasil pembagiannya adalah −1−2i.",
        },
        {
          title: "Menentukan variabel dari hasil bagi",
          prompt: "Tentukan x jika hasil pembagian bilangan kompleks ini adalah 3+i.",
          questionMath: "\\frac{x+2i}{1-i}=3+i",
          steps: [
            { text: "Kalikan kedua ruas dengan penyebut.", math: "x+2i=(3+i)(1-i)" },
            { text: "Kembangkan ruas kanan dan gunakan kuadrat satuan imajiner.", math: "x+2i=4-2i" },
            { text: "Samakan komponen real pada kedua ruas.", math: "x=4" },
          ],
          answerMath: "x=4",
          conclusion: "Komponen imajiner juga cocok, sehingga x=4 memenuhi persamaan.",
        },
      ],
    },
    {
      title: "Memeriksa dan Menerapkan Hasil Bagi",
      summary:
        "Setelah memperoleh hasil bagi, kalikan kembali dengan pembaginya. Jika hasilnya sama dengan bilangan awal, perhitunganmu konsisten. Cara ini juga membantu menyelesaikan persamaan yang memuat pembagian kompleks.",
      examples: [
        {
          title: "Memeriksa hasil pembagian",
          prompt: "Hitung hasil bagi, lalu periksa dengan mengalikannya kembali dengan pembagi.",
          questionMath: "\\frac{4+2i}{1-i}",
          steps: [
            { text: "Kalikan dengan konjugat penyebut dan sederhanakan.", math: "\\frac{(4+2i)(1+i)}{(1-i)(1+i)}=1+3i" },
            { text: "Kalikan hasil bagi dengan bilangan pembagi.", math: "(1-i)(1+3i)" },
            { text: "Pastikan hasil perkalian kembali sama dengan bilangan awal.", math: "(1-i)(1+3i)=4+2i" },
          ],
          answerMath: "\\frac{4+2i}{1-i}=1+3i",
          conclusion: "Pemeriksaan berhasil: hasil bagi dikalikan pembagi menghasilkan 4+2i.",
        },
        {
          title: "Menyederhanakan hasil bagi pecahan",
          prompt: "Tentukan bentuk standar dari hasil bagi ini.",
          questionMath: "\\frac{1+4i}{2-i}",
          steps: [
            { text: "Kalikan pembilang dan penyebut dengan konjugat penyebut.", math: "\\frac{(1+4i)(2+i)}{(2-i)(2+i)}" },
            { text: "Sederhanakan bagian atas dan bawah.", math: "\\frac{-2+9i}{2^2+1^2}" },
            { text: "Tuliskan setiap komponen dengan penyebut real.", math: "-\\frac{2}{5}+\\frac{9}{5}i" },
          ],
          answerMath: "-\\frac{2}{5}+\\frac{9}{5}i",
          conclusion: "Hasilnya −2/5+9/5i. Kedua koefisien real tersebut membentuk bentuk standar kompleks.",
        },
        {
          title: "Mencari variabel pada persamaan pembagian",
          prompt: "Cari x agar hasil pembagian berikut bernilai 5.",
          questionMath: "\\frac{(2x+1)+(3x-1)i}{1+i}=5",
          steps: [
            { text: "Kalikan kedua ruas dengan penyebut.", math: "(2x+1)+(3x-1)i=5(1+i)" },
            { text: "Samakan komponen real.", math: "2x+1=5\\quad\\Rightarrow\\quad x=2" },
            { text: "Periksa koefisien imajiner dengan nilai yang ditemukan.", math: "3(2)-1=5" },
          ],
          answerMath: "x=2",
          conclusion: "Nilai x=2 cocok pada bagian real dan koefisien imajiner, sehingga persamaan terpenuhi.",
        },
      ],
    },
  ],
} satisfies {
  title: string;
  eyebrow: string;
  intro: string;
  back: string;
  summaryTitle: string;
  summary: string;
  conceptTitle: string;
  conceptText: string;
  divisionTitle: string;
  divisionText: string;
  formulaLabel: string;
  examplesTitle: string;
  questionLabel: string;
  solutionLabel: string;
  answerLabel: string;
  easyLabel: string;
  mediumLabel: string;
  hardLabel: string;
  visualTitle: string;
  visualIntro: string;
  chartAria: string;
  realAxis: string;
  imaginaryAxis: string;
  firstNumber: string;
  divisor: string;
  realCoefficient: string;
  imaginaryCoefficient: string;
  conjugateMode: string;
  divisionMode: string;
  resultLabel: string;
  originalLegend: string;
  conjugateLegend: string;
  quotientLegend: string;
  denominatorWarning: string;
  reset: string;
  tipTitle: string;
  tip: string;
  outroTitle: string;
  outro: string;
  sections: SectionCopy[];
};

type LessonCopy = typeof id;

const en: LessonCopy = {
  title: "Complex Conjugates and Division",
  eyebrow: "COMPLEX NUMBERS · MATHEMATICS SPECIALIZATION · HIGH SCHOOL ANIMATED BOOK",
  intro:
    "A special partner can make complex numbers easier to work with: the conjugate! It turns a tricky-looking division into a neat sequence of steps. Let’s explore how it works!",
  back: "Back to Complex Numbers",
  summaryTitle: "Key Takeaways",
  summary:
    "A conjugate keeps the real component and reverses the sign of the imaginary component. To divide, multiply the numerator and denominator by the denominator’s conjugate. The denominator then becomes real, provided the divisor is nonzero.",
  conceptTitle: "What is a conjugate for?",
  conceptText:
    "Multiplying a complex number by its conjugate gives a real number. This useful property helps rewrite a complex fraction in a simpler form.",
  divisionTitle: "Division roadmap",
  divisionText:
    "Multiply the numerator and denominator by the denominator’s conjugate. The fraction’s value stays the same because we multiply by one, while the denominator becomes a sum of squares.",
  formulaLabel: "Core formulas",
  examplesTitle: "Examples and Solutions",
  questionLabel: "Question",
  solutionLabel: "Step-by-step solution",
  answerLabel: "Answer",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  visualTitle: "Conjugate and Division Explorer",
  visualIntro:
    "Change the components of the first number and the divisor. Choose conjugate mode to see reflection across the real axis, or division mode to explore the quotient.",
  chartAria:
    "Interactive complex plane showing a number, its conjugate, and the quotient.",
  realAxis: "Real axis",
  imaginaryAxis: "Imaginary axis",
  firstNumber: "First number",
  divisor: "Divisor",
  realCoefficient: "Real component",
  imaginaryCoefficient: "Imaginary coefficient",
  conjugateMode: "Show conjugate",
  divisionMode: "Divide numbers",
  resultLabel: "Result",
  originalLegend: "Original number",
  conjugateLegend: "Conjugate",
  quotientLegend: "Quotient",
  denominatorWarning:
    "The divisor cannot be zero. Change one of its components to calculate a quotient.",
  reset: "Reset",
  tipTitle: "Quick tip",
  tip:
    "A divisor’s conjugate keeps its real component and reverses the sign of its imaginary component. After multiplying, check that the denominator is a sum of squares with no imaginary unit left.",
  outroTitle: "Ready to explore the complex plane?",
  outro:
    "Change the components in the explorer and watch the pair of reflected points. After division, we can visualize complex-number operations with an Argand diagram.",
  sections: [
    {
      title: "Understanding the Conjugate",
      summary:
        "To find a conjugate, keep the real component and reverse the sign of the imaginary coefficient. The pair appears as a reflection across the real axis on the complex plane.",
      examples: [
        {
          title: "Finding a conjugate",
          prompt: "Write the conjugate of this complex number.",
          questionMath: "z=4-3i",
          steps: [
            { text: "Keep its real component unchanged.", math: "\\operatorname{Re}(z)=4" },
            { text: "Reverse the sign of its imaginary coefficient.", math: "\\overline{z}=4+3i" },
          ],
          answerMath: "\\overline{z}=4+3i",
          conclusion: "The conjugate is 4+3i. The imaginary sign changes, while the real component stays the same.",
        },
        {
          title: "Checking the sum and product properties",
          prompt: "For this number, find its conjugate, its sum with the conjugate, and their product.",
          questionMath: "z=-2+5i",
          steps: [
            { text: "Reverse the sign of the imaginary coefficient to get the conjugate.", math: "\\overline{z}=-2-5i" },
            { text: "Add the conjugate pair.", math: "z+\\overline{z}=(-2+5i)+(-2-5i)=-4" },
            { text: "Multiply the pair; the imaginary terms cancel.", math: "z\\overline{z}=(-2)^2+5^2=29" },
          ],
          answerMath: "\\overline{z}=-2-5i,\\quad z+\\overline{z}=-4,\\quad z\\overline{z}=29",
          conclusion: "The sum of a number and its conjugate is real, and their product is real too.",
        },
        {
          title: "Finding components from a conjugate",
          prompt: "The number z has the form below. If its conjugate equals the expression on the right, find x and y.",
          questionMath: "z=(x+2)+(3y-1)i,\\quad\\overline{z}=5-8i",
          steps: [
            { text: "Match the real components of the number and its conjugate.", math: "x+2=5\\quad\\Rightarrow\\quad x=3" },
            { text: "Remember that conjugation reverses the imaginary coefficient’s sign.", math: "-(3y-1)=-8" },
            { text: "Solve the equation for y.", math: "3y-1=8\\quad\\Rightarrow\\quad y=3" },
          ],
          answerMath: "x=3,\\quad y=3",
          conclusion: "The values x=3 and y=3 make z consistent with the given conjugate.",
        },
      ],
    },
    {
      title: "Dividing with a Conjugate",
      summary:
        "To remove the imaginary unit from the denominator, multiply both numerator and denominator by the denominator’s conjugate. The denominator becomes the sum of the squares of its components.",
      examples: [
        {
          title: "A simple division",
          prompt: "Write this quotient in standard form.",
          questionMath: "\\frac{6+2i}{2+i}",
          steps: [
            { text: "Multiply the numerator and denominator by the denominator’s conjugate.", math: "\\frac{(6+2i)(2-i)}{(2+i)(2-i)}" },
            { text: "Simplify the numerator and denominator.", math: "\\frac{14-2i}{2^2+1^2}" },
            { text: "Divide each component by the real denominator.", math: "\\frac{14}{5}-\\frac{2}{5}i" },
          ],
          answerMath: "\\frac{14}{5}-\\frac{2}{5}i",
          conclusion: "The quotient is now in standard form, with no imaginary unit in the denominator.",
        },
        {
          title: "Dividing with signed coefficients",
          prompt: "Use the denominator’s conjugate to find this quotient.",
          questionMath: "\\frac{3-4i}{1+2i}",
          steps: [
            { text: "Use the conjugate pair of the denominator.", math: "\\frac{(3-4i)(1-2i)}{(1+2i)(1-2i)}" },
            { text: "Expand the numerator and simplify the denominator.", math: "\\frac{-5-10i}{1^2+2^2}" },
            { text: "Divide the numerator by the real denominator.", math: "-1-2i" },
          ],
          answerMath: "-1-2i",
          conclusion: "The quotient is −1−2i.",
        },
        {
          title: "Finding a variable from a quotient",
          prompt: "Find x if this complex-number quotient equals 3+i.",
          questionMath: "\\frac{x+2i}{1-i}=3+i",
          steps: [
            { text: "Multiply both sides by the denominator.", math: "x+2i=(3+i)(1-i)" },
            { text: "Expand the right-hand side and use the square of the imaginary unit.", math: "x+2i=4-2i" },
            { text: "Match the real components.", math: "x=4" },
          ],
          answerMath: "x=4",
          conclusion: "The imaginary components also match, so x=4 satisfies the equation.",
        },
      ],
    },
    {
      title: "Checking and Applying a Quotient",
      summary:
        "After finding a quotient, multiply it by the divisor. If the product matches the original number, the calculation is consistent. This check also helps solve equations involving complex division.",
      examples: [
        {
          title: "Checking a quotient",
          prompt: "Find the quotient, then check it by multiplying by the divisor.",
          questionMath: "\\frac{4+2i}{1-i}",
          steps: [
            { text: "Multiply by the denominator’s conjugate and simplify.", math: "\\frac{(4+2i)(1+i)}{(1-i)(1+i)}=1+3i" },
            { text: "Multiply the quotient by the divisor.", math: "(1-i)(1+3i)" },
            { text: "Confirm that the product returns the original number.", math: "(1-i)(1+3i)=4+2i" },
          ],
          answerMath: "\\frac{4+2i}{1-i}=1+3i",
          conclusion: "The check works: multiplying the quotient by 1−i gives 4+2i.",
        },
        {
          title: "Simplifying a fractional quotient",
          prompt: "Write this quotient in standard form.",
          questionMath: "\\frac{1+4i}{2-i}",
          steps: [
            { text: "Multiply the numerator and denominator by the denominator’s conjugate.", math: "\\frac{(1+4i)(2+i)}{(2-i)(2+i)}" },
            { text: "Simplify the top and bottom.", math: "\\frac{-2+9i}{2^2+1^2}" },
            { text: "Write each component over the real denominator.", math: "-\\frac{2}{5}+\\frac{9}{5}i" },
          ],
          answerMath: "-\\frac{2}{5}+\\frac{9}{5}i",
          conclusion: "The result is −2/5+9/5i, which is in standard complex-number form.",
        },
        {
          title: "Finding a variable in a division equation",
          prompt: "Find x so that this quotient equals 5.",
          questionMath: "\\frac{(2x+1)+(3x-1)i}{1+i}=5",
          steps: [
            { text: "Multiply both sides by the denominator.", math: "(2x+1)+(3x-1)i=5(1+i)" },
            { text: "Match the real components.", math: "2x+1=5\\quad\\Rightarrow\\quad x=2" },
            { text: "Check the imaginary coefficient using this value.", math: "3(2)-1=5" },
          ],
          answerMath: "x=2",
          conclusion: "The value x=2 works for both components, so the equation is satisfied.",
        },
      ],
    },
  ],
};

const msMY: LessonCopy = {
  title: "Konjugat dan Pembahagian Nombor Kompleks",
  eyebrow: "NOMBOR KOMPLEKS · PENGKHUSUSAN MATEMATIK · BUKU ANIMASI SEKOLAH MENENGAH",
  intro:
    "Ada pasangan istimewa yang membantu mengendalikan nombor kompleks: konjugat! Dengan pasangan ini, pembahagian yang nampak rumit boleh disusun menjadi langkah yang kemas. Jom terokai bersama!",
  back: "Kembali ke Nombor Kompleks",
  summaryTitle: "Inti Pati",
  summary:
    "Konjugat mengekalkan komponen nyata dan menukar tanda komponen imajiner. Untuk membahagi, darabkan pengangka dan penyebut dengan konjugat penyebut. Penyebut akan menjadi nyata jika pembahaginya bukan sifar.",
  conceptTitle: "Apakah kegunaan konjugat?",
  conceptText:
    "Hasil darab nombor kompleks dengan konjugatnya ialah nombor nyata. Sifat ini membantu menulis pecahan kompleks dalam bentuk yang lebih mudah.",
  divisionTitle: "Peta pembahagian",
  divisionText:
    "Darabkan pengangka dan penyebut dengan konjugat penyebut. Nilai pecahan tidak berubah kerana kita mendarab dengan satu, manakala penyebut menjadi jumlah kuasa dua.",
  formulaLabel: "Rumus utama",
  examplesTitle: "Contoh dan Penyelesaian",
  questionLabel: "Soalan",
  solutionLabel: "Penyelesaian langkah demi langkah",
  answerLabel: "Jawapan",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  visualTitle: "Penjelajah Konjugat dan Pembahagian",
  visualIntro:
    "Ubah komponen nombor pertama dan pembahagi. Pilih mod konjugat untuk melihat pantulan pada paksi nyata, atau mod bahagi untuk meneroka hasil bahagi.",
  chartAria:
    "Satah kompleks interaktif yang memaparkan nombor, konjugatnya dan hasil bahagi.",
  realAxis: "Paksi nyata",
  imaginaryAxis: "Paksi imajiner",
  firstNumber: "Nombor pertama",
  divisor: "Pembahagi",
  realCoefficient: "Komponen nyata",
  imaginaryCoefficient: "Pekali imajiner",
  conjugateMode: "Lihat konjugat",
  divisionMode: "Bahagi nombor",
  resultLabel: "Hasil",
  originalLegend: "Nombor asal",
  conjugateLegend: "Konjugat",
  quotientLegend: "Hasil bahagi",
  denominatorWarning:
    "Pembahagi tidak boleh sifar. Ubah salah satu komponennya untuk mengira hasil bahagi.",
  reset: "Tetapkan semula",
  tipTitle: "Petua pantas",
  tip:
    "Konjugat pembahagi mempunyai komponen nyata yang sama tetapi tanda komponen imajinernya berlawanan. Selepas mendarab, pastikan penyebut menjadi jumlah kuasa dua dan tidak lagi mengandungi unit imajiner.",
  outroTitle: "Bersedia meneroka satah kompleks?",
  outro:
    "Cuba ubah komponen dalam penjelajah dan perhatikan pasangan titik yang saling memantul. Selepas pembahagian, kita boleh melihat operasi nombor kompleks melalui rajah Argand.",
  sections: [
    {
      title: "Mengenali Konjugat",
      summary:
        "Untuk mencari konjugat, kekalkan komponen nyata dan tukar tanda pekali imajiner. Pasangan ini kelihatan seperti pantulan pada paksi nyata dalam satah kompleks.",
      examples: [
        {
          title: "Mencari konjugat",
          prompt: "Tuliskan konjugat bagi nombor kompleks ini.",
          questionMath: "z=4-3i",
          steps: [
            { text: "Kekalkan komponen nyatanya.", math: "\\operatorname{Re}(z)=4" },
            { text: "Tukar tanda pekali imajinernya.", math: "\\overline{z}=4+3i" },
          ],
          answerMath: "\\overline{z}=4+3i",
          conclusion: "Konjugatnya ialah 4+3i. Tanda komponen imajiner berubah, tetapi komponen nyata kekal.",
        },
        {
          title: "Menyemak sifat jumlah dan hasil darab",
          prompt: "Bagi nombor ini, cari konjugat, jumlah dengan konjugat dan hasil darab kedua-duanya.",
          questionMath: "z=-2+5i",
          steps: [
            { text: "Tukar tanda pekali imajiner untuk mendapatkan konjugat.", math: "\\overline{z}=-2-5i" },
            { text: "Tambah pasangan konjugat.", math: "z+\\overline{z}=(-2+5i)+(-2-5i)=-4" },
            { text: "Darabkan pasangan itu; sebutan imajiner saling menghapuskan.", math: "z\\overline{z}=(-2)^2+5^2=29" },
          ],
          answerMath: "\\overline{z}=-2-5i,\\quad z+\\overline{z}=-4,\\quad z\\overline{z}=29",
          conclusion: "Jumlah nombor dengan konjugatnya ialah nombor nyata, begitu juga hasil darabnya.",
        },
        {
          title: "Mencari komponen daripada konjugat",
          prompt: "Nombor z mempunyai bentuk di bawah. Jika konjugatnya sama dengan ungkapan di sebelah kanan, cari x dan y.",
          questionMath: "z=(x+2)+(3y-1)i,\\quad\\overline{z}=5-8i",
          steps: [
            { text: "Padankan komponen nyata nombor dengan konjugatnya.", math: "x+2=5\\quad\\Rightarrow\\quad x=3" },
            { text: "Ingat bahawa konjugat menukar tanda pekali imajiner.", math: "-(3y-1)=-8" },
            { text: "Selesaikan persamaan untuk y.", math: "3y-1=8\\quad\\Rightarrow\\quad y=3" },
          ],
          answerMath: "x=3,\\quad y=3",
          conclusion: "Nilai x=3 dan y=3 menjadikan z sepadan dengan konjugat yang diberi.",
        },
      ],
    },
    {
      title: "Membahagi dengan Bantuan Konjugat",
      summary:
        "Untuk menghilangkan unit imajiner daripada penyebut, darabkan pengangka dan penyebut dengan konjugat penyebut. Penyebut akan menjadi jumlah kuasa dua komponennya.",
      examples: [
        {
          title: "Pembahagian mudah",
          prompt: "Tuliskan hasil bahagi ini dalam bentuk piawai.",
          questionMath: "\\frac{6+2i}{2+i}",
          steps: [
            { text: "Darabkan pengangka dan penyebut dengan konjugat penyebut.", math: "\\frac{(6+2i)(2-i)}{(2+i)(2-i)}" },
            { text: "Ringkaskan pengangka dan penyebut.", math: "\\frac{14-2i}{2^2+1^2}" },
            { text: "Bahagikan setiap komponen dengan penyebut nyata.", math: "\\frac{14}{5}-\\frac{2}{5}i" },
          ],
          answerMath: "\\frac{14}{5}-\\frac{2}{5}i",
          conclusion: "Hasil bahagi kini dalam bentuk piawai tanpa unit imajiner pada penyebut.",
        },
        {
          title: "Membahagi dengan pekali bertanda",
          prompt: "Gunakan konjugat penyebut untuk mencari hasil bahagi ini.",
          questionMath: "\\frac{3-4i}{1+2i}",
          steps: [
            { text: "Gunakan pasangan konjugat bagi penyebut.", math: "\\frac{(3-4i)(1-2i)}{(1+2i)(1-2i)}" },
            { text: "Kembangkan pengangka dan ringkaskan penyebut.", math: "\\frac{-5-10i}{1^2+2^2}" },
            { text: "Bahagikan pengangka dengan penyebut nyata.", math: "-1-2i" },
          ],
          answerMath: "-1-2i",
          conclusion: "Hasil bahaginya ialah −1−2i.",
        },
        {
          title: "Mencari pemboleh ubah daripada hasil bahagi",
          prompt: "Cari x jika hasil bahagi nombor kompleks ini ialah 3+i.",
          questionMath: "\\frac{x+2i}{1-i}=3+i",
          steps: [
            { text: "Darabkan kedua-dua belah dengan penyebut.", math: "x+2i=(3+i)(1-i)" },
            { text: "Kembangkan sebelah kanan dan gunakan kuasa dua unit imajiner.", math: "x+2i=4-2i" },
            { text: "Padankan komponen nyata.", math: "x=4" },
          ],
          answerMath: "x=4",
          conclusion: "Komponen imajiner juga sepadan, maka x=4 memenuhi persamaan.",
        },
      ],
    },
    {
      title: "Menyemak dan Menggunakan Hasil Bahagi",
      summary:
        "Selepas mendapat hasil bahagi, darabkannya semula dengan pembahagi. Jika hasilnya sama dengan nombor asal, pengiraan itu konsisten. Semakan ini juga membantu menyelesaikan persamaan yang melibatkan pembahagian kompleks.",
      examples: [
        {
          title: "Menyemak hasil bahagi",
          prompt: "Cari hasil bahagi, kemudian semak dengan mendarabnya semula dengan pembahagi.",
          questionMath: "\\frac{4+2i}{1-i}",
          steps: [
            { text: "Darabkan dengan konjugat penyebut dan ringkaskan.", math: "\\frac{(4+2i)(1+i)}{(1-i)(1+i)}=1+3i" },
            { text: "Darabkan hasil bahagi dengan pembahagi.", math: "(1-i)(1+3i)" },
            { text: "Pastikan hasil darab kembali kepada nombor asal.", math: "(1-i)(1+3i)=4+2i" },
          ],
          answerMath: "\\frac{4+2i}{1-i}=1+3i",
          conclusion: "Semakan berjaya: hasil bahagi didarab dengan 1−i menghasilkan 4+2i.",
        },
        {
          title: "Memudahkan hasil bahagi pecahan",
          prompt: "Tuliskan hasil bahagi ini dalam bentuk piawai.",
          questionMath: "\\frac{1+4i}{2-i}",
          steps: [
            { text: "Darabkan pengangka dan penyebut dengan konjugat penyebut.", math: "\\frac{(1+4i)(2+i)}{(2-i)(2+i)}" },
            { text: "Ringkaskan bahagian atas dan bawah.", math: "\\frac{-2+9i}{2^2+1^2}" },
            { text: "Tuliskan setiap komponen dengan penyebut nyata.", math: "-\\frac{2}{5}+\\frac{9}{5}i" },
          ],
          answerMath: "-\\frac{2}{5}+\\frac{9}{5}i",
          conclusion: "Hasilnya −2/5+9/5i, iaitu dalam bentuk piawai nombor kompleks.",
        },
        {
          title: "Mencari pemboleh ubah dalam persamaan bahagi",
          prompt: "Cari x supaya hasil bahagi berikut sama dengan 5.",
          questionMath: "\\frac{(2x+1)+(3x-1)i}{1+i}=5",
          steps: [
            { text: "Darabkan kedua-dua belah dengan penyebut.", math: "(2x+1)+(3x-1)i=5(1+i)" },
            { text: "Padankan komponen nyata.", math: "2x+1=5\\quad\\Rightarrow\\quad x=2" },
            { text: "Semak pekali imajiner dengan nilai ini.", math: "3(2)-1=5" },
          ],
          answerMath: "x=2",
          conclusion: "Nilai x=2 sepadan pada kedua-dua komponen, maka persamaan dipenuhi.",
        },
      ],
    },
  ],
};

const ja: LessonCopy = {
  title: "複素共役と複素数の割り算",
  eyebrow: "複素数 · 数学発展 · 高校アニメーション教材",
  intro:
    "複素数の計算を助けてくれる特別なペアが、共役複素数です。このペアを使うと、難しそうな割り算を順序よく整理できます。一緒に確かめましょう！",
  back: "複素数に戻る",
  summaryTitle: "要点まとめ",
  summary:
    "共役複素数は実部をそのままにして、虚部の係数の符号を反転させます。割り算では分母の共役を分子と分母に掛けます。除数がゼロでなければ、分母は実数になります。",
  conceptTitle: "共役複素数の役割",
  conceptText:
    "複素数とその共役を掛けると実数になります。この性質を使うと、複素数の分数を見やすい形に直せます。",
  divisionTitle: "割り算の手順",
  divisionText:
    "分子と分母に、分母の共役を掛けます。1を掛けているので分数の値は変わらず、分母は成分の平方和になります。",
  formulaLabel: "基本公式",
  examplesTitle: "例題と解説",
  questionLabel: "問題",
  solutionLabel: "手順を追った解説",
  answerLabel: "答え",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  visualTitle: "共役と割り算の探検",
  visualIntro:
    "最初の複素数と除数の成分を変えてみましょう。共役モードでは実軸に関する反射を、割り算モードでは商を観察できます。",
  chartAria: "複素数、その共役、割り算の商を表示する操作可能な複素平面。",
  realAxis: "実軸",
  imaginaryAxis: "虚軸",
  firstNumber: "最初の数",
  divisor: "除数",
  realCoefficient: "実部",
  imaginaryCoefficient: "虚部の係数",
  conjugateMode: "共役を見る",
  divisionMode: "割り算をする",
  resultLabel: "結果",
  originalLegend: "元の数",
  conjugateLegend: "共役",
  quotientLegend: "商",
  denominatorWarning:
    "除数はゼロにできません。商を計算するには、成分のどちらかを変更してください。",
  reset: "リセット",
  tipTitle: "計算のコツ",
  tip:
    "除数の共役は、実部をそのままにして虚部の係数の符号を反転させた数です。掛け算の後、分母が虚数単位を含まない平方和になっているか確認しましょう。",
  outroTitle: "複素平面へ進みましょう！",
  outro:
    "探検ツールの成分を変え、互いに鏡映する点を観察してみましょう。割り算の次は、アルガン図で複素数の演算を見ていきます。",
  sections: [
    {
      title: "共役複素数を知る",
      summary:
        "共役を求めるには、実部を保ち、虚部の係数の符号を反転させます。複素平面では、二つの点は実軸に関して対称になります。",
      examples: [
        {
          title: "共役を求める",
          prompt: "次の複素数の共役を求めましょう。",
          questionMath: "z=4-3i",
          steps: [
            { text: "実部はそのままにします。", math: "\\operatorname{Re}(z)=4" },
            { text: "虚部の係数の符号を反転します。", math: "\\overline{z}=4+3i" },
          ],
          answerMath: "\\overline{z}=4+3i",
          conclusion: "共役は 4+3i です。虚部の符号だけが変わり、実部はそのままです。",
        },
        {
          title: "和と積の性質を確かめる",
          prompt: "この数の共役、共役との和、そして積を求めましょう。",
          questionMath: "z=-2+5i",
          steps: [
            { text: "虚部の係数の符号を反転して共役を求めます。", math: "\\overline{z}=-2-5i" },
            { text: "共役どうしを足します。", math: "z+\\overline{z}=(-2+5i)+(-2-5i)=-4" },
            { text: "掛け算をします。虚部の項は打ち消し合います。", math: "z\\overline{z}=(-2)^2+5^2=29" },
          ],
          answerMath: "\\overline{z}=-2-5i,\\quad z+\\overline{z}=-4,\\quad z\\overline{z}=29",
          conclusion: "数とその共役の和も積も、実数になります。",
        },
        {
          title: "共役から成分を求める",
          prompt: "z が次の形で、共役が右辺と等しいとき、x と y を求めましょう。",
          questionMath: "z=(x+2)+(3y-1)i,\\quad\\overline{z}=5-8i",
          steps: [
            { text: "数と共役の実部を等しくします。", math: "x+2=5\\quad\\Rightarrow\\quad x=3" },
            { text: "共役では虚部の係数の符号が反転することを使います。", math: "-(3y-1)=-8" },
            { text: "y について解きます。", math: "3y-1=8\\quad\\Rightarrow\\quad y=3" },
          ],
          answerMath: "x=3,\\quad y=3",
          conclusion: "x=3、y=3 なら、z は与えられた共役の条件を満たします。",
        },
      ],
    },
    {
      title: "共役を使った割り算",
      summary:
        "分母から虚数単位をなくすため、分子と分母に分母の共役を掛けます。分母は二つの成分の平方和になります。",
      examples: [
        {
          title: "基本の割り算",
          prompt: "次の商を標準形で表しましょう。",
          questionMath: "\\frac{6+2i}{2+i}",
          steps: [
            { text: "分子と分母に分母の共役を掛けます。", math: "\\frac{(6+2i)(2-i)}{(2+i)(2-i)}" },
            { text: "分子と分母を整理します。", math: "\\frac{14-2i}{2^2+1^2}" },
            { text: "各成分を実数の分母で割ります。", math: "\\frac{14}{5}-\\frac{2}{5}i" },
          ],
          answerMath: "\\frac{14}{5}-\\frac{2}{5}i",
          conclusion: "商は標準形になり、分母に虚数単位は残りません。",
        },
        {
          title: "符号のある係数で割る",
          prompt: "分母の共役を使って商を求めましょう。",
          questionMath: "\\frac{3-4i}{1+2i}",
          steps: [
            { text: "分母の共役を使います。", math: "\\frac{(3-4i)(1-2i)}{(1+2i)(1-2i)}" },
            { text: "分子を展開し、分母を整理します。", math: "\\frac{-5-10i}{1^2+2^2}" },
            { text: "分子を実数の分母で割ります。", math: "-1-2i" },
          ],
          answerMath: "-1-2i",
          conclusion: "商は −1−2i です。",
        },
        {
          title: "商から変数を求める",
          prompt: "次の複素数の商が 3+i になるとき、x を求めましょう。",
          questionMath: "\\frac{x+2i}{1-i}=3+i",
          steps: [
            { text: "両辺に分母を掛けます。", math: "x+2i=(3+i)(1-i)" },
            { text: "右辺を展開し、虚数単位の平方を使います。", math: "x+2i=4-2i" },
            { text: "実部を等しくします。", math: "x=4" },
          ],
          answerMath: "x=4",
          conclusion: "虚部も一致するため、x=4 は等式を満たします。",
        },
      ],
    },
    {
      title: "商の確認と応用",
      summary:
        "商が求まったら、除数を掛け戻します。積が元の数と一致すれば計算は整合しています。この確認方法は複素数の割り算を含む方程式にも役立ちます。",
      examples: [
        {
          title: "商を確かめる",
          prompt: "商を求め、除数を掛けて確認しましょう。",
          questionMath: "\\frac{4+2i}{1-i}",
          steps: [
            { text: "分母の共役を掛けて整理します。", math: "\\frac{(4+2i)(1+i)}{(1-i)(1+i)}=1+3i" },
            { text: "商に除数を掛けます。", math: "(1-i)(1+3i)" },
            { text: "積が元の数に戻ることを確認します。", math: "(1-i)(1+3i)=4+2i" },
          ],
          answerMath: "\\frac{4+2i}{1-i}=1+3i",
          conclusion: "確認できました。商に 1−i を掛けると 4+2i になります。",
        },
        {
          title: "分数の商を整理する",
          prompt: "次の商を標準形で表しましょう。",
          questionMath: "\\frac{1+4i}{2-i}",
          steps: [
            { text: "分子と分母に分母の共役を掛けます。", math: "\\frac{(1+4i)(2+i)}{(2-i)(2+i)}" },
            { text: "分子と分母を整理します。", math: "\\frac{-2+9i}{2^2+1^2}" },
            { text: "各成分を実数の分母で表します。", math: "-\\frac{2}{5}+\\frac{9}{5}i" },
          ],
          answerMath: "-\\frac{2}{5}+\\frac{9}{5}i",
          conclusion: "答えは −2/5+9/5i で、複素数の標準形です。",
        },
        {
          title: "割り算の方程式から変数を求める",
          prompt: "次の商が 5 になるように x を求めましょう。",
          questionMath: "\\frac{(2x+1)+(3x-1)i}{1+i}=5",
          steps: [
            { text: "両辺に分母を掛けます。", math: "(2x+1)+(3x-1)i=5(1+i)" },
            { text: "実部を等しくします。", math: "2x+1=5\\quad\\Rightarrow\\quad x=2" },
            { text: "求めた値で虚部の係数を確認します。", math: "3(2)-1=5" },
          ],
          answerMath: "x=2",
          conclusion: "x=2 は両方の成分に合うため、方程式を満たします。",
        },
      ],
    },
  ],
};

const zhCN: LessonCopy = {
  title: "复共轭与复数除法",
  eyebrow: "复数 · 数学拓展 · 高中动画教材",
  intro:
    "有一种特殊的搭档能让复数运算更整齐：共轭复数！借助它，看起来复杂的除法也能拆成清楚的步骤。让我们一起探索吧！",
  back: "返回复数专题",
  summaryTitle: "要点总结",
  summary:
    "共轭复数保留实部，并改变虚部系数的符号。进行除法时，用分母的共轭同时乘分子和分母。只要除数不为零，分母就会变成实数。",
  conceptTitle: "共轭有什么用？",
  conceptText:
    "复数与它的共轭相乘会得到实数。利用这个性质，可以把复数分式改写成更简洁的形式。",
  divisionTitle: "除法步骤图",
  divisionText:
    "用分母的共轭同时乘分子和分母。因为乘的是 1，分式的值不变，而分母会变成两个分量的平方和。",
  formulaLabel: "核心公式",
  examplesTitle: "例题与解析",
  questionLabel: "题目",
  solutionLabel: "逐步解析",
  answerLabel: "答案",
  easyLabel: "简单",
  mediumLabel: "中等",
  hardLabel: "困难",
  visualTitle: "共轭与除法探索器",
  visualIntro:
    "调整第一个复数和除数的分量。选择共轭模式，观察关于实轴的对称；选择除法模式，探索商的位置。",
  chartAria: "显示复数、它的共轭以及除法结果的交互式复平面图。",
  realAxis: "实轴",
  imaginaryAxis: "虚轴",
  firstNumber: "第一个复数",
  divisor: "除数",
  realCoefficient: "实部分量",
  imaginaryCoefficient: "虚部系数",
  conjugateMode: "查看共轭",
  divisionMode: "计算除法",
  resultLabel: "结果",
  originalLegend: "原复数",
  conjugateLegend: "共轭",
  quotientLegend: "商",
  denominatorWarning: "除数不能为零。请调整其中一个分量，再计算商。",
  reset: "重置",
  tipTitle: "计算小窍门",
  tip:
    "除数的共轭保留实部分量，并改变虚部系数的符号。相乘之后，检查分母是否变成了不含虚数单位的平方和。",
  outroTitle: "准备探索复平面了吗？",
  outro:
    "调整探索器中的分量，观察一对关于实轴对称的点。学完除法后，我们还可以用阿尔冈图观察复数运算。",
  sections: [
    {
      title: "认识共轭复数",
      summary:
        "求共轭时，保留实部并改变虚部系数的符号。在复平面上，这两个点关于实轴对称。",
      examples: [
        {
          title: "求共轭",
          prompt: "写出下面这个复数的共轭。",
          questionMath: "z=4-3i",
          steps: [
            { text: "保留它的实部分量。", math: "\\operatorname{Re}(z)=4" },
            { text: "改变虚部系数的符号。", math: "\\overline{z}=4+3i" },
          ],
          answerMath: "\\overline{z}=4+3i",
          conclusion: "共轭是 4+3i。虚部符号改变，实部分量保持不变。",
        },
        {
          title: "验证和与积的性质",
          prompt: "求这个复数的共轭、它与共轭的和，以及两者的乘积。",
          questionMath: "z=-2+5i",
          steps: [
            { text: "改变虚部系数的符号，得到共轭。", math: "\\overline{z}=-2-5i" },
            { text: "将这对共轭相加。", math: "z+\\overline{z}=(-2+5i)+(-2-5i)=-4" },
            { text: "将它们相乘，虚数项会抵消。", math: "z\\overline{z}=(-2)^2+5^2=29" },
          ],
          answerMath: "\\overline{z}=-2-5i,\\quad z+\\overline{z}=-4,\\quad z\\overline{z}=29",
          conclusion: "一个复数与其共轭的和是实数，它们的积也是实数。",
        },
        {
          title: "由共轭求分量",
          prompt: "复数 z 具有下面的形式。如果它的共轭等于右边的式子，求 x 和 y。",
          questionMath: "z=(x+2)+(3y-1)i,\\quad\\overline{z}=5-8i",
          steps: [
            { text: "令复数与共轭的实部分量相等。", math: "x+2=5\\quad\\Rightarrow\\quad x=3" },
            { text: "利用共轭会改变虚部系数符号的性质。", math: "-(3y-1)=-8" },
            { text: "解出 y。", math: "3y-1=8\\quad\\Rightarrow\\quad y=3" },
          ],
          answerMath: "x=3,\\quad y=3",
          conclusion: "当 x=3、y=3 时，复数 z 与给定的共轭条件一致。",
        },
      ],
    },
    {
      title: "借助共轭进行除法",
      summary:
        "为了去掉分母中的虚数单位，用分母的共轭同时乘分子和分母。分母就会变成两个分量的平方和。",
      examples: [
        {
          title: "简单的复数除法",
          prompt: "把下面的商写成标准形式。",
          questionMath: "\\frac{6+2i}{2+i}",
          steps: [
            { text: "用分母的共轭同时乘分子和分母。", math: "\\frac{(6+2i)(2-i)}{(2+i)(2-i)}" },
            { text: "化简分子和分母。", math: "\\frac{14-2i}{2^2+1^2}" },
            { text: "用实数分母分别除两个分量。", math: "\\frac{14}{5}-\\frac{2}{5}i" },
          ],
          answerMath: "\\frac{14}{5}-\\frac{2}{5}i",
          conclusion: "商已经写成标准形式，分母中不再含有虚数单位。",
        },
        {
          title: "处理带符号的系数",
          prompt: "使用分母的共轭求出这个商。",
          questionMath: "\\frac{3-4i}{1+2i}",
          steps: [
            { text: "使用分母的共轭。", math: "\\frac{(3-4i)(1-2i)}{(1+2i)(1-2i)}" },
            { text: "展开分子并化简分母。", math: "\\frac{-5-10i}{1^2+2^2}" },
            { text: "用实数分母除分子。", math: "-1-2i" },
          ],
          answerMath: "-1-2i",
          conclusion: "商是 −1−2i。",
        },
        {
          title: "根据商求变量",
          prompt: "如果下面的复数商等于 3+i，求 x。",
          questionMath: "\\frac{x+2i}{1-i}=3+i",
          steps: [
            { text: "等式两边同时乘以分母。", math: "x+2i=(3+i)(1-i)" },
            { text: "展开右边，并使用虚数单位的平方关系。", math: "x+2i=4-2i" },
            { text: "令实部分量相等。", math: "x=4" },
          ],
          answerMath: "x=4",
          conclusion: "虚部分量也相等，所以 x=4 满足等式。",
        },
      ],
    },
    {
      title: "检验并应用商",
      summary:
        "求出商后，再乘以除数。如果乘积等于原来的复数，计算就一致。这个检验方法也能帮助解决含有复数除法的方程。",
      examples: [
        {
          title: "检验除法结果",
          prompt: "先求商，再乘以除数进行检验。",
          questionMath: "\\frac{4+2i}{1-i}",
          steps: [
            { text: "乘以分母的共轭并化简。", math: "\\frac{(4+2i)(1+i)}{(1-i)(1+i)}=1+3i" },
            { text: "用除数乘以商。", math: "(1-i)(1+3i)" },
            { text: "确认乘积回到原来的复数。", math: "(1-i)(1+3i)=4+2i" },
          ],
          answerMath: "\\frac{4+2i}{1-i}=1+3i",
          conclusion: "检验通过：商乘以 1−i 得到 4+2i。",
        },
        {
          title: "化简分数形式的商",
          prompt: "把下面的商写成标准形式。",
          questionMath: "\\frac{1+4i}{2-i}",
          steps: [
            { text: "用分母的共轭同时乘分子和分母。", math: "\\frac{(1+4i)(2+i)}{(2-i)(2+i)}" },
            { text: "化简分子和分母。", math: "\\frac{-2+9i}{2^2+1^2}" },
            { text: "分别写出实数分母下的两个分量。", math: "-\\frac{2}{5}+\\frac{9}{5}i" },
          ],
          answerMath: "-\\frac{2}{5}+\\frac{9}{5}i",
          conclusion: "结果是 −2/5+9/5i，符合复数的标准形式。",
        },
        {
          title: "求除法方程中的变量",
          prompt: "求 x，使下面的商等于 5。",
          questionMath: "\\frac{(2x+1)+(3x-1)i}{1+i}=5",
          steps: [
            { text: "等式两边同时乘以分母。", math: "(2x+1)+(3x-1)i=5(1+i)" },
            { text: "令实部分量相等。", math: "2x+1=5\\quad\\Rightarrow\\quad x=2" },
            { text: "代入该值，检查虚部系数。", math: "3(2)-1=5" },
          ],
          answerMath: "x=2",
          conclusion: "x=2 同时符合两个分量的条件，因此方程成立。",
        },
      ],
    },
  ],
};

const ru: LessonCopy = {
  title: "Сопряжение и деление комплексных чисел",
  eyebrow: "КОМПЛЕКСНЫЕ ЧИСЛА · УГЛУБЛЁННАЯ МАТЕМАТИКА · АНИМИРОВАННЫЙ УЧЕБНИК",
  intro:
    "Есть особая пара, которая упрощает работу с комплексными числами, — сопряжённые числа! С её помощью даже сложное на вид деление превращается в понятную последовательность шагов. Давайте разберёмся!",
  back: "Назад к комплексным числам",
  summaryTitle: "Ключевые идеи",
  summary:
    "Сопряжённое число сохраняет действительную часть и меняет знак коэффициента мнимой части. Для деления умножьте числитель и знаменатель на число, сопряжённое знаменателю. Знаменатель станет действительным, если делитель не равен нулю.",
  conceptTitle: "Зачем нужно сопряжение?",
  conceptText:
    "Произведение комплексного числа на сопряжённое ему число является действительным. Это свойство помогает упростить дробь с комплексными числами.",
  divisionTitle: "План деления",
  divisionText:
    "Умножьте числитель и знаменатель на число, сопряжённое знаменателю. Значение дроби не изменится, поскольку мы умножаем на единицу, а знаменатель станет суммой квадратов.",
  formulaLabel: "Основные формулы",
  examplesTitle: "Примеры с решениями",
  questionLabel: "Задача",
  solutionLabel: "Решение по шагам",
  answerLabel: "Ответ",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  visualTitle: "Исследователь сопряжения и деления",
  visualIntro:
    "Изменяйте компоненты первого числа и делителя. В режиме сопряжения можно увидеть отражение относительно действительной оси, а в режиме деления — положение частного.",
  chartAria:
    "Интерактивная комплексная плоскость с числом, сопряжённым числом и частным.",
  realAxis: "Действительная ось",
  imaginaryAxis: "Мнимая ось",
  firstNumber: "Первое число",
  divisor: "Делитель",
  realCoefficient: "Действительная часть",
  imaginaryCoefficient: "Коэффициент мнимой части",
  conjugateMode: "Показать сопряжённое",
  divisionMode: "Разделить числа",
  resultLabel: "Результат",
  originalLegend: "Исходное число",
  conjugateLegend: "Сопряжённое",
  quotientLegend: "Частное",
  denominatorWarning:
    "Делитель не может быть равен нулю. Измените одну из его компонент, чтобы вычислить частное.",
  reset: "Сбросить",
  tipTitle: "Полезный совет",
  tip:
    "У числа, сопряжённого делителю, действительная часть такая же, а знак коэффициента мнимой части противоположный. После умножения проверьте, что в знаменателе осталась сумма квадратов без мнимой единицы.",
  outroTitle: "Готовы изучать комплексную плоскость?",
  outro:
    "Измените компоненты в исследователе и посмотрите на симметричные точки. Далее мы рассмотрим операции с комплексными числами на диаграмме Аргана.",
  sections: [
    {
      title: "Знакомство с сопряжённым числом",
      summary:
        "Чтобы получить сопряжённое число, оставьте действительную часть и поменяйте знак коэффициента мнимой части. На комплексной плоскости точки будут симметричны относительно действительной оси.",
      examples: [
        {
          title: "Нахождение сопряжённого числа",
          prompt: "Запишите число, сопряжённое данному комплексному числу.",
          questionMath: "z=4-3i",
          steps: [
            { text: "Оставьте действительную часть без изменений.", math: "\\operatorname{Re}(z)=4" },
            { text: "Измените знак коэффициента мнимой части.", math: "\\overline{z}=4+3i" },
          ],
          answerMath: "\\overline{z}=4+3i",
          conclusion: "Сопряжённое число — 4+3i. Знак мнимой части меняется, а действительная часть остаётся прежней.",
        },
        {
          title: "Проверка свойств суммы и произведения",
          prompt: "Найдите сопряжённое число, сумму пары и их произведение.",
          questionMath: "z=-2+5i",
          steps: [
            { text: "Измените знак коэффициента мнимой части.", math: "\\overline{z}=-2-5i" },
            { text: "Сложите сопряжённую пару.", math: "z+\\overline{z}=(-2+5i)+(-2-5i)=-4" },
            { text: "Перемножьте числа: мнимые слагаемые взаимно уничтожаются.", math: "z\\overline{z}=(-2)^2+5^2=29" },
          ],
          answerMath: "\\overline{z}=-2-5i,\\quad z+\\overline{z}=-4,\\quad z\\overline{z}=29",
          conclusion: "Сумма числа с сопряжённым ему числом действительная, и их произведение тоже действительное.",
        },
        {
          title: "Нахождение компонент по сопряжённому числу",
          prompt: "Число z имеет указанный вид. Если сопряжённое ему число равно правой части, найдите x и y.",
          questionMath: "z=(x+2)+(3y-1)i,\\quad\\overline{z}=5-8i",
          steps: [
            { text: "Приравняйте действительные части исходного и сопряжённого чисел.", math: "x+2=5\\quad\\Rightarrow\\quad x=3" },
            { text: "Учтите, что при сопряжении знак коэффициента мнимой части меняется.", math: "-(3y-1)=-8" },
            { text: "Решите уравнение относительно y.", math: "3y-1=8\\quad\\Rightarrow\\quad y=3" },
          ],
          answerMath: "x=3,\\quad y=3",
          conclusion: "При x=3 и y=3 число z соответствует заданному сопряжённому числу.",
        },
      ],
    },
    {
      title: "Деление с помощью сопряжённого числа",
      summary:
        "Чтобы убрать мнимую единицу из знаменателя, умножьте числитель и знаменатель на число, сопряжённое знаменателю. Знаменатель станет суммой квадратов его компонент.",
      examples: [
        {
          title: "Простое деление",
          prompt: "Запишите частное в стандартном виде.",
          questionMath: "\\frac{6+2i}{2+i}",
          steps: [
            { text: "Умножьте числитель и знаменатель на число, сопряжённое знаменателю.", math: "\\frac{(6+2i)(2-i)}{(2+i)(2-i)}" },
            { text: "Упростите числитель и знаменатель.", math: "\\frac{14-2i}{2^2+1^2}" },
            { text: "Разделите каждую компоненту на действительный знаменатель.", math: "\\frac{14}{5}-\\frac{2}{5}i" },
          ],
          answerMath: "\\frac{14}{5}-\\frac{2}{5}i",
          conclusion: "Частное записано в стандартном виде, в знаменателе больше нет мнимой единицы.",
        },
        {
          title: "Деление с отрицательными коэффициентами",
          prompt: "Найдите частное, используя сопряжённое знаменателю число.",
          questionMath: "\\frac{3-4i}{1+2i}",
          steps: [
            { text: "Используйте число, сопряжённое знаменателю.", math: "\\frac{(3-4i)(1-2i)}{(1+2i)(1-2i)}" },
            { text: "Раскройте скобки в числителе и упростите знаменатель.", math: "\\frac{-5-10i}{1^2+2^2}" },
            { text: "Разделите числитель на действительный знаменатель.", math: "-1-2i" },
          ],
          answerMath: "-1-2i",
          conclusion: "Частное равно −1−2i.",
        },
        {
          title: "Нахождение переменной по частному",
          prompt: "Найдите x, если частное комплексных чисел равно 3+i.",
          questionMath: "\\frac{x+2i}{1-i}=3+i",
          steps: [
            { text: "Умножьте обе части на знаменатель.", math: "x+2i=(3+i)(1-i)" },
            { text: "Раскройте скобки и используйте квадрат мнимой единицы.", math: "x+2i=4-2i" },
            { text: "Приравняйте действительные части.", math: "x=4" },
          ],
          answerMath: "x=4",
          conclusion: "Мнимые части также совпадают, поэтому x=4 удовлетворяет уравнению.",
        },
      ],
    },
    {
      title: "Проверка и применение частного",
      summary:
        "После нахождения частного умножьте его на делитель. Если произведение совпадает с исходным числом, вычисление верно. Такая проверка помогает решать уравнения с делением комплексных чисел.",
      examples: [
        {
          title: "Проверка частного",
          prompt: "Найдите частное и проверьте его, умножив на делитель.",
          questionMath: "\\frac{4+2i}{1-i}",
          steps: [
            { text: "Умножьте на сопряжённое знаменателю число и упростите.", math: "\\frac{(4+2i)(1+i)}{(1-i)(1+i)}=1+3i" },
            { text: "Умножьте частное на делитель.", math: "(1-i)(1+3i)" },
            { text: "Убедитесь, что произведение возвращает исходное число.", math: "(1-i)(1+3i)=4+2i" },
          ],
          answerMath: "\\frac{4+2i}{1-i}=1+3i",
          conclusion: "Проверка прошла: произведение частного на 1−i равно 4+2i.",
        },
        {
          title: "Упрощение дробного частного",
          prompt: "Запишите частное в стандартном виде.",
          questionMath: "\\frac{1+4i}{2-i}",
          steps: [
            { text: "Умножьте числитель и знаменатель на сопряжённое знаменателю число.", math: "\\frac{(1+4i)(2+i)}{(2-i)(2+i)}" },
            { text: "Упростите числитель и знаменатель.", math: "\\frac{-2+9i}{2^2+1^2}" },
            { text: "Запишите каждую компоненту с действительным знаменателем.", math: "-\\frac{2}{5}+\\frac{9}{5}i" },
          ],
          answerMath: "-\\frac{2}{5}+\\frac{9}{5}i",
          conclusion: "Результат −2/5+9/5i записан в стандартном виде комплексного числа.",
        },
        {
          title: "Нахождение переменной в уравнении с делением",
          prompt: "Найдите x, чтобы частное было равно 5.",
          questionMath: "\\frac{(2x+1)+(3x-1)i}{1+i}=5",
          steps: [
            { text: "Умножьте обе части на знаменатель.", math: "(2x+1)+(3x-1)i=5(1+i)" },
            { text: "Приравняйте действительные части.", math: "2x+1=5\\quad\\Rightarrow\\quad x=2" },
            { text: "Проверьте коэффициент мнимой части с этим значением.", math: "3(2)-1=5" },
          ],
          answerMath: "x=2",
          conclusion: "Значение x=2 подходит для обеих компонент, поэтому уравнение верно.",
        },
      ],
    },
  ],
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, LessonCopy>;

type Mode = "conjugate" | "divide";
type Components = { a: number; b: number; c: number; d: number };

const sectionFormulas = [
  "\\overline{z}=a-bi,\\quad z+\\overline{z}=2a,\\quad z\\overline{z}=a^2+b^2",
  "\\frac{a+bi}{c+di}=\\frac{(a+bi)(c-di)}{c^2+d^2}",
  "\\frac{z}{w}=q\\quad\\Longleftrightarrow\\quad z=wq,\\quad w\\ne0",
];

const difficultyStyles = [
  "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
  "border-amber-300/25 bg-amber-300/10 text-amber-100",
  "border-rose-300/25 bg-rose-300/10 text-rose-100",
];

const localizeFormula = (formula: string, language: Language) =>
  language === "id" || language === "ru"
    ? formula.replace(/(\d)\.(\d)/g, "$1{,}")
    : formula;

const gcd = (left: number, right: number): number => {
  let a = Math.abs(left);
  let b = Math.abs(right);
  while (b !== 0) [a, b] = [b, a % b];
  return a || 1;
};

const rationalLatex = (numerator: number, denominator: number) => {
  const divisor = gcd(numerator, denominator);
  const reducedNumerator = numerator / divisor;
  const reducedDenominator = denominator / divisor;
  return reducedDenominator === 1
    ? String(reducedNumerator)
    : `\\frac{${reducedNumerator}}{${reducedDenominator}}`;
};

const formatIntegerComplex = (real: number, imaginary: number) =>
  `${real}${imaginary < 0 ? "" : "+"}${imaginary}i`;

const OperationExplorer = ({
  copy,
  language,
}: {
  copy: LessonCopy;
  language: Language;
}) => {
  const [mode, setMode] = useState<Mode>("conjugate");
  const [values, setValues] = useState<Components>({ a: 3, b: 2, c: 1, d: -1 });
  const denominator = values.c * values.c + values.d * values.d;
  const canDivide = denominator !== 0;
  const quotient = canDivide
    ? {
        realNumerator: values.a * values.c + values.b * values.d,
        imaginaryNumerator: values.b * values.c - values.a * values.d,
      }
    : null;
  const conjugate = { real: values.a, imaginary: -values.b };
  const quotientPoint = quotient && canDivide
    ? {
        real: quotient.realNumerator / denominator,
        imaginary: quotient.imaginaryNumerator / denominator,
      }
    : null;
  const resultPoint = mode === "conjugate" ? conjugate : quotientPoint;
  const maxMagnitude = Math.max(
    4,
    Math.abs(values.a),
    Math.abs(values.b),
    Math.abs(conjugate.real),
    Math.abs(conjugate.imaginary),
    Math.abs(values.c),
    Math.abs(values.d),
    resultPoint ? Math.abs(resultPoint.real) : 0,
    resultPoint ? Math.abs(resultPoint.imaginary) : 0,
  );
  const scale = 116 / (maxMagnitude * 1.15);
  const centerX = 174;
  const centerY = 138;
  const point = (real: number, imaginary: number) => ({
    x: centerX + real * scale,
    y: centerY - imaginary * scale,
  });
  const originalPoint = point(values.a, values.b);
  const conjugatePoint = point(conjugate.real, conjugate.imaginary);
  const resultSvgPoint = resultPoint
    ? point(resultPoint.real, resultPoint.imaginary)
    : null;
  const conjugateOutput = `\\overline{z}=${formatIntegerComplex(values.a, -values.b)}`;
  const quotientOutput =
    quotient && canDivide
      ? `\\frac{${formatIntegerComplex(values.a, values.b)}}{${formatIntegerComplex(values.c, values.d)}}=${rationalLatex(quotient.realNumerator, denominator)}${quotient.imaginaryNumerator < 0 ? "" : "+"}${rationalLatex(quotient.imaginaryNumerator, denominator)}i`
      : "";

  const updateValue = (key: keyof Components, rawValue: string) => {
    const parsed = Number(rawValue);
    const nextValue = Number.isFinite(parsed)
      ? Math.max(-4, Math.min(4, Math.trunc(parsed)))
      : 0;
    setValues((current) => ({ ...current, [key]: nextValue }));
  };

  const reset = () => {
    setMode("conjugate");
    setValues({ a: 3, b: 2, c: 1, d: -1 });
  };

  const controls = [
    { key: "a" as const, label: copy.realCoefficient, color: "text-cyan-100" },
    { key: "b" as const, label: copy.imaginaryCoefficient, color: "text-cyan-100" },
    { key: "c" as const, label: copy.realCoefficient, color: "text-violet-100" },
    { key: "d" as const, label: copy.imaginaryCoefficient, color: "text-violet-100" },
  ];

  return (
    <section className="overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-900 shadow-xl">
      <div className="border-b border-white/10 p-5 sm:p-6">
        <div className="mb-2 flex items-center gap-2 text-cyan-100">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-display text-xl font-black sm:text-2xl">{copy.visualTitle}</h2>
        </div>
        <p className="max-w-3xl text-sm leading-6 text-slate-300">{copy.visualIntro}</p>
      </div>

      <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#07101f] p-2 sm:p-4">
          <svg
            viewBox="0 0 350 280"
            role="img"
            aria-label={copy.chartAria}
            className="mx-auto w-full min-w-[300px] max-w-lg"
          >
            <rect x="1" y="1" width="348" height="278" rx="18" fill="#0b1730" />
            {[35, 75, 115, 155, 195, 235].map((position) => (
              <g key={position}>
                <path d={`M${position} 22 V248`} stroke="#25344d" strokeDasharray="3 5" />
                <path d={`M26 ${position} H324`} stroke="#25344d" strokeDasharray="3 5" />
              </g>
            ))}
            <path d="M26 138 H324" stroke="#67e8f9" strokeWidth="2.5" />
            <path d="M174 248 V22" stroke="#c4b5fd" strokeWidth="2.5" />
            <path
              d={`M${centerX} ${centerY} L${originalPoint.x} ${originalPoint.y}`}
              stroke="#22d3ee"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d={`M${centerX} ${centerY} L${conjugatePoint.x} ${conjugatePoint.y}`}
              stroke="#a78bfa"
              strokeWidth="3"
              strokeDasharray="7 5"
              strokeLinecap="round"
            />
            {resultSvgPoint && (
              <path
                d={`M${centerX} ${centerY} L${resultSvgPoint.x} ${resultSvgPoint.y}`}
                stroke="#facc15"
                strokeWidth="4"
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            )}
            <circle cx={originalPoint.x} cy={originalPoint.y} r="7" fill="#22d3ee" stroke="#ecfeff" strokeWidth="2" />
            <circle cx={conjugatePoint.x} cy={conjugatePoint.y} r="7" fill="#a78bfa" stroke="#f5f3ff" strokeWidth="2" />
            {resultSvgPoint && (
              <g className="transition-all duration-500">
                <circle cx={resultSvgPoint.x} cy={resultSvgPoint.y} r="10" fill="#facc15" stroke="#fff7ed" strokeWidth="2" />
                <circle cx={resultSvgPoint.x - 3} cy={resultSvgPoint.y - 2} r="1.4" fill="#713f12" />
                <circle cx={resultSvgPoint.x + 3} cy={resultSvgPoint.y - 2} r="1.4" fill="#713f12" />
                <path d={`M${resultSvgPoint.x - 3} ${resultSvgPoint.y + 2} Q${resultSvgPoint.x} ${resultSvgPoint.y + 5} ${resultSvgPoint.x + 3} ${resultSvgPoint.y + 2}`} fill="none" stroke="#713f12" strokeWidth="1.2" strokeLinecap="round" />
              </g>
            )}
            <circle cx={centerX} cy={centerY} r="3.5" fill="#f8fafc" />
            <text x="321" y="129" textAnchor="end" fill="#a5f3fc" fontSize="11" fontWeight="700">{copy.realAxis}</text>
            <text x="183" y="31" fill="#ddd6fe" fontSize="11" fontWeight="700">{copy.imaginaryAxis}</text>
            <text x={Math.min(originalPoint.x + 10, 308)} y={Math.max(originalPoint.y - 10, 42)} fill="#a5f3fc" fontSize="12" fontWeight="700">z</text>
            <text x={Math.min(conjugatePoint.x + 10, 308)} y={Math.min(conjugatePoint.y + 18, 238)} fill="#ddd6fe" fontSize="12" fontWeight="700">z̄</text>
            {resultSvgPoint && (
              <text x={Math.min(resultSvgPoint.x + 12, 309)} y={Math.max(resultSvgPoint.y - 12, 44)} fill="#fef3c7" fontSize="12" fontWeight="700">
                {mode === "conjugate" ? "z̄" : "z/w"}
              </text>
            )}
            <g transform="translate(282 244)">
              <circle cx="18" cy="12" r="13" fill="#fb7185" />
              <circle cx="13" cy="10" r="1.5" fill="#4c0519" />
              <circle cx="23" cy="10" r="1.5" fill="#4c0519" />
              <path d="M13 16 Q18 21 23 16" fill="none" stroke="#4c0519" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M7 3 Q3 -3 1 2 M28 3 Q33 -3 35 2" fill="none" stroke="#fda4af" strokeWidth="2" strokeLinecap="round" />
              <text x="38" y="16" fill="#fda4af" fontSize="13" fontWeight="700">i</text>
            </g>
          </svg>
          <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-bold">
            <span className="inline-flex items-center gap-2 text-cyan-100"><span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />{copy.originalLegend}</span>
            <span className="inline-flex items-center gap-2 text-violet-100"><span className="h-2.5 w-2.5 rounded-full bg-violet-400" />{copy.conjugateLegend}</span>
            <span className="inline-flex items-center gap-2 text-amber-100"><span className="h-2.5 w-2.5 rounded-full bg-amber-300" />{copy.quotientLegend}</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {([
              ["conjugate", copy.conjugateMode],
              ["divide", copy.divisionMode],
            ] as const).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={mode === value}
                onClick={() => setMode(value)}
                className={`rounded-xl px-2 py-2.5 text-xs font-black transition sm:text-sm ${
                  mode === value
                    ? "bg-cyan-300/20 text-cyan-50 ring-1 ring-cyan-200/40"
                    : "bg-slate-950/40 text-slate-300 hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[copy.firstNumber, copy.divisor].map((heading, numberIndex) => (
              <fieldset
                key={heading}
                className={`rounded-2xl border p-3 ${
                  numberIndex === 0
                    ? "border-cyan-300/20 bg-cyan-400/10"
                    : "border-violet-300/20 bg-violet-400/10"
                }`}
              >
                <legend className={`px-1 text-xs font-black ${numberIndex === 0 ? "text-cyan-100" : "text-violet-100"}`}>
                  {heading}
                </legend>
                <div className="space-y-2">
                  {controls.slice(numberIndex * 2, numberIndex * 2 + 2).map(({ key, label, color }) => (
                    <label key={key} className={`block space-y-1 text-[11px] font-bold ${color}`}>
                      <span>{label}</span>
                      <input
                        type="number"
                        min="-4"
                        max="4"
                        step="1"
                        value={values[key]}
                        onChange={(event) => updateValue(key, event.currentTarget.value)}
                        className="w-full rounded-lg border border-white/10 bg-slate-950/70 px-2 py-1.5 text-center text-sm text-white outline-none focus:border-cyan-300"
                      />
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>

          <div className="rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4">
            <p className="mb-1 text-xs font-black uppercase tracking-wider text-amber-200">{copy.resultLabel}</p>
            {mode === "divide" && !canDivide ? (
              <p role="alert" className="rounded-xl bg-rose-500/10 p-3 text-sm leading-6 text-rose-100">
                {copy.denominatorWarning}
              </p>
            ) : (
              <div className="overflow-x-auto rounded-xl bg-slate-950/40 px-2 py-1 text-center text-amber-50">
                <BlockMath
                  math={localizeFormula(
                    mode === "conjugate" ? conjugateOutput : quotientOutput,
                    language,
                  )}
                />
              </div>
            )}
            <div className="mt-2 grid grid-cols-2 gap-2 text-center">
              <div className="rounded-xl bg-slate-950/30 p-2">
                <p className="text-[11px] text-slate-400">{copy.conjugateLegend}</p>
                <BlockMath math={localizeFormula(conjugateOutput, language)} />
              </div>
              <div className="rounded-xl bg-slate-950/30 p-2">
                <p className="text-[11px] text-slate-400">{copy.quotientLegend}</p>
                {canDivide ? (
                  <BlockMath math={localizeFormula(quotientOutput, language)} />
                ) : (
                  <span className="text-xs text-rose-100">{copy.denominatorWarning}</span>
                )}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-3 py-2.5 text-sm font-bold text-slate-300 transition hover:bg-white/10"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {copy.reset}
          </button>
        </div>
      </div>
    </section>
  );
};

const ExampleCard = ({
  copy,
  example,
  level,
  difficultyIndex,
  language,
}: {
  copy: LessonCopy;
  example: ExampleCopy;
  level: string;
  difficultyIndex: number;
  language: Language;
}) => (
  <article className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 shadow-lg">
    <div className="border-b border-white/10 bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 p-4 sm:p-5">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className={`rounded-full border px-3 py-1 text-xs font-black ${difficultyStyles[difficultyIndex]}`}>
          {level}
        </span>
        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{copy.examplesTitle}</span>
      </div>
      <h3 className="text-lg font-black text-white sm:text-xl">{example.title}</h3>
    </div>
    <div className="space-y-4 p-4 sm:p-5">
      <div className="rounded-2xl border border-blue-300/15 bg-blue-400/5 p-4">
        <p className="mb-2 text-xs font-black uppercase tracking-wider text-blue-200">{copy.questionLabel}</p>
        <p className="text-sm leading-6 text-slate-200">{example.prompt}</p>
        <div className="mt-3 overflow-x-auto rounded-xl border border-blue-300/15 bg-blue-400/5 px-2 py-1 text-center text-blue-50">
          <BlockMath math={localizeFormula(example.questionMath, language)} />
        </div>
      </div>
      <div>
        <p className="mb-3 text-xs font-black uppercase tracking-wider text-cyan-200">{copy.solutionLabel}</p>
        <ol className="space-y-3">
          {example.steps.map((step, index) => (
            <li key={`${example.title}-${index}`} className="flex gap-3 text-sm leading-6 text-slate-300">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-300/15 text-xs font-black text-cyan-100">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p>{step.text}</p>
                <div className="mt-2 overflow-x-auto rounded-xl border border-cyan-300/15 bg-cyan-300/5 px-2 py-1 text-center text-slate-100">
                  <BlockMath math={localizeFormula(step.math, language)} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4">
        <p className="mb-1 text-xs font-black uppercase tracking-wider text-emerald-200">{copy.answerLabel}</p>
        <div className="mb-2 overflow-x-auto text-emerald-50">
          <BlockMath math={localizeFormula(example.answerMath, language)} />
        </div>
        <p className="text-sm leading-6 text-emerald-50">{example.conclusion}</p>
      </div>
    </div>
  </article>
);

const SmaBilanganKompleksKonjugatPembagianPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);
  const levels = [copy.easyLabel, copy.mediumLabel, copy.hardLabel];

  return (
    <div className="animation-submaterial-route sma-statistika-route relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/bilangan-kompleks" />
      <main className="relative z-10 mx-auto w-full max-w-5xl space-y-6 px-4 pb-14 pt-20 sm:px-6">
        <header className="relative overflow-hidden rounded-3xl border border-indigo-300/20 bg-gradient-to-br from-indigo-950/90 via-slate-900/90 to-cyan-950/80 p-5 shadow-2xl shadow-indigo-950/30 sm:p-8">
          <div className="absolute -right-7 -top-8 opacity-25" aria-hidden="true">
            <svg viewBox="0 0 180 140" className="w-44">
              <path d="M18 72 H155 M86 22 V122" stroke="#67e8f9" strokeWidth="3" />
              <path d="M86 72 L127 38 M86 72 L127 103" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" />
              <circle cx="127" cy="38" r="8" fill="#22d3ee" />
              <circle cx="127" cy="103" r="8" fill="#a78bfa" />
              <circle cx="86" cy="72" r="12" fill="#facc15" />
              <circle cx="83" cy="70" r="1.5" fill="#713f12" />
              <circle cx="89" cy="70" r="1.5" fill="#713f12" />
              <path d="M83 76 Q86 79 89 76" fill="none" stroke="#713f12" strokeWidth="1.5" />
              <text x="140" y="35" fill="#a5f3fc" fontSize="14" fontWeight="700">z</text>
              <text x="140" y="108" fill="#ddd6fe" fontSize="14" fontWeight="700">z̄</text>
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
          <p className="mb-4 text-sm leading-7 text-slate-200">{copy.summary}</p>
          <div className="grid gap-3 md:grid-cols-2">
            <article className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-center text-cyan-50">
              <h3 className="mb-2 font-bold">{copy.conceptTitle}</h3>
              <BlockMath math="z=a+bi,\\quad\\overline{z}=a-bi" />
              <BlockMath math="z+\\overline{z}=2a,\\quad z\\overline{z}=a^2+b^2" />
              <p className="text-sm leading-6 text-slate-200">{copy.conceptText}</p>
            </article>
            <article className="rounded-2xl border border-fuchsia-300/20 bg-fuchsia-400/10 p-4 text-center text-fuchsia-50">
              <h3 className="mb-2 font-bold">{copy.divisionTitle}</h3>
              <BlockMath math="\\frac{a+bi}{c+di}=\\frac{(a+bi)(c-di)}{(c+di)(c-di)}" />
              <BlockMath math="=\\frac{(ac+bd)+(bc-ad)i}{c^2+d^2},\\quad c^2+d^2\\ne0" />
              <p className="text-sm leading-6 text-slate-200">{copy.divisionText}</p>
            </article>
          </div>
        </section>

        <OperationExplorer copy={copy} language={language} />

        {copy.sections.map((section, sectionIndex) => (
          <section key={section.title} className="space-y-4">
            <div className={`rounded-3xl border p-5 sm:p-6 ${
              sectionIndex === 0
                ? "border-cyan-300/20 bg-cyan-500/10"
                : sectionIndex === 1
                  ? "border-violet-300/20 bg-violet-500/10"
                  : "border-amber-300/20 bg-amber-500/10"
            }`}>
              <h2 className="mb-2 font-display text-xl font-black text-white sm:text-2xl">{section.title}</h2>
              <p className="mb-3 text-sm leading-7 text-slate-200">{section.summary}</p>
              <p className="mb-1 text-xs font-black uppercase tracking-wider text-slate-300">{copy.formulaLabel}</p>
              <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950/40 px-2 py-2 text-center text-white">
                <BlockMath math={sectionFormulas[sectionIndex]} />
              </div>
            </div>
            <div className="grid gap-4">
              {section.examples.map((example, index) => (
                <ExampleCard
                  key={`${section.title}-${example.title}`}
                  copy={copy}
                  example={example}
                  level={levels[index]}
                  difficultyIndex={index}
                  language={language}
                />
              ))}
            </div>
          </section>
        ))}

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

export default SmaBilanganKompleksKonjugatPembagianPage;
