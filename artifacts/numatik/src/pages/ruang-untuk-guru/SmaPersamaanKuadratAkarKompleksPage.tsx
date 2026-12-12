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
  title: "Persamaan Kuadrat Berakar Kompleks",
  eyebrow: "BILANGAN KOMPLEKS · PEMINATAN MIPA · BUKU ANIMASI SMA",
  intro:
    "Saat diskriminan sebuah persamaan kuadrat bernilai negatif, akar-akarnya tidak hilang—mereka menjelajah ke bilangan kompleks! Yuk, temukan cara membaca, menghitung, dan memeriksa akar-akar unik ini.",
  back: "Kembali ke Bilangan Kompleks",
  summaryTitle: "Ringkasan Intisari",
  summary:
    "Diskriminan menentukan jenis akar persamaan kuadrat. Jika nilainya negatif dan koefisien persamaan real, akar-akarnya berupa pasangan kompleks konjugat. Rumus kuadrat tetap berlaku dengan menuliskan akar negatif menggunakan satuan imajiner.",
  discriminantTitle: "Baca diskriminannya",
  discriminantText:
    "Hitung diskriminan dari koefisien persamaan. Tanda diskriminan memberi petunjuk apakah akarnya real berbeda, real kembar, atau berupa pasangan kompleks.",
  rootsTitle: "Rumus kuadrat tetap bekerja",
  rootsText:
    "Gunakan rumus kuadrat seperti biasa. Ketika diskriminan negatif, ubah akar bilangan negatif menjadi satuan imajiner, lalu sederhanakan hasilnya.",
  formulaLabel: "Rumus inti",
  examplesTitle: "Contoh dan Pembahasan",
  questionLabel: "Soal",
  solutionLabel: "Langkah demi langkah",
  answerLabel: "Jawaban",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  visualTitle: "Penjelajah Akar Persamaan Kuadrat",
  visualIntro:
    "Ubah koefisien persamaan. Lihat diskriminan berubah dan amati posisi akar pada bidang kompleks. Jika diskriminan negatif, sepasang akar muncul saling bercermin terhadap sumbu real.",
  chartAria:
    "Grafik bidang kompleks interaktif yang menampilkan akar-akar persamaan kuadrat.",
  realAxis: "Sumbu real",
  imaginaryAxis: "Sumbu imajiner",
  coefficientA: "Koefisien pertama",
  coefficientB: "Koefisien kedua",
  coefficientC: "Konstanta",
  discriminantOutput: "Diskriminan",
  rootOutput: "Akar persamaan",
  twoRealStatus: "Dua akar real berbeda",
  repeatedStatus: "Satu akar real kembar",
  complexStatus: "Sepasang akar kompleks konjugat",
  invalidA:
    "Koefisien pertama tidak boleh nol. Persamaan ini harus tetap berderajat dua.",
  reset: "Atur ulang",
  tipTitle: "Trik jitu",
  tip:
    "Jangan berhenti setelah menemukan diskriminan negatif. Lanjutkan dengan rumus kuadrat, tulis akar negatif sebagai kelipatan satuan imajiner, lalu cek kembali dengan substitusi.",
  outroTitle: "Akar kompleks sudah tidak misterius!",
  outro:
    "Coba geser koefisien di penjelajah dan amati perubahan diskriminan serta posisi akar. Selanjutnya, kita akan melihat representasi operasi bilangan kompleks di bidang Argand.",
  sections: [
    {
      title: "Mengenali Akar dari Diskriminan",
      summary:
        "Diskriminan adalah bagian di dalam akar pada rumus kuadrat. Nilai negatif menghasilkan akar kompleks; untuk persamaan berkoefisien real, kedua akar itu saling berkonjugat.",
      examples: [
        {
          title: "Mendeteksi akar kompleks",
          prompt: "Tentukan jenis akar persamaan, lalu cari nilai akarnya.",
          questionMath: "x^2+4=0",
          steps: [
            { text: "Kenali koefisien persamaan kuadrat.", math: "a=1,\\quad b=0,\\quad c=4" },
            { text: "Hitung diskriminan dan periksa tandanya.", math: "\\Delta=b^2-4ac=0-16=-16<0" },
            { text: "Gunakan rumus kuadrat dan sederhanakan akar negatif.", math: "x=\\frac{\\pm\\sqrt{-16}}{2}=\\pm2i" },
          ],
          answerMath: "x_1=2i,\\quad x_2=-2i",
          conclusion: "Persamaan mempunyai dua akar kompleks konjugat, yaitu 2i dan −2i.",
        },
        {
          title: "Menentukan akar dengan bagian real",
          prompt: "Cari kedua akar persamaan kuadrat berikut.",
          questionMath: "x^2-6x+13=0",
          steps: [
            { text: "Hitung diskriminan untuk memastikan jenis akarnya.", math: "\\Delta=(-6)^2-4(1)(13)=-16" },
            { text: "Masukkan koefisien ke rumus kuadrat.", math: "x=\\frac{6\\pm\\sqrt{-16}}{2}" },
            { text: "Gunakan satuan imajiner lalu sederhanakan.", math: "x=\\frac{6\\pm4i}{2}=3\\pm2i" },
          ],
          answerMath: "x_1=3+2i,\\quad x_2=3-2i",
          conclusion: "Kedua akar memiliki bagian real yang sama dan koefisien imajiner berlawanan tanda.",
        },
        {
          title: "Menentukan parameter dari akar yang diinginkan",
          prompt: "Gunakan hubungan antara akar dan koefisien untuk menentukan parameter yang belum diketahui.",
          questionMath: "x^2-2x+k=0,\\quad x_1=1+2i,\\quad x_2=1-2i",
          steps: [
            { text: "Kalikan pasangan akar konjugat untuk memperoleh hasil kali akar.", math: "(1+2i)(1-2i)=1^2+2^2=5" },
            { text: "Gunakan hubungan hasil kali akar dengan konstanta persamaan.", math: "x_1x_2=\\frac{k}{1}=k" },
            { text: "Samakan kedua hasil kali.", math: "k=5" },
          ],
          answerMath: "k=5",
          conclusion: "Konstanta yang sesuai adalah 5. Pasangan akar tersebut memang menghasilkan persamaan berkoefisien real.",
        },
      ],
    },
    {
      title: "Menyelesaikan Persamaan dengan Rumus Kuadrat",
      summary:
        "Jika diskriminan negatif, rumus kuadrat tetap digunakan. Bedanya hanya pada penyederhanaan akar diskriminan menjadi bilangan imajiner.",
      examples: [
        {
          title: "Persamaan sederhana tanpa suku linear",
          prompt: "Selesaikan persamaan dan tuliskan kedua akar kompleksnya.",
          questionMath: "x^2+9=0",
          steps: [
            { text: "Tentukan diskriminannya.", math: "\\Delta=0^2-4(1)(9)=-36" },
            { text: "Substitusikan ke rumus kuadrat.", math: "x=\\frac{0\\pm\\sqrt{-36}}{2}" },
            { text: "Sederhanakan akar negatif.", math: "x=\\pm3i" },
          ],
          answerMath: "x_1=3i,\\quad x_2=-3i",
          conclusion: "Akar-akarnya adalah 3i dan −3i, yang merupakan pasangan konjugat.",
        },
        {
          title: "Menyelesaikan persamaan dengan koefisien genap",
          prompt: "Gunakan diskriminan dan rumus kuadrat untuk mencari akar-akar persamaan.",
          questionMath: "2x^2+4x+10=0",
          steps: [
            { text: "Hitung diskriminannya.", math: "\\Delta=4^2-4(2)(10)=-64" },
            { text: "Masukkan nilai koefisien ke rumus kuadrat.", math: "x=\\frac{-4\\pm\\sqrt{-64}}{4}" },
            { text: "Ubah akar negatif dan sederhanakan pecahan.", math: "x=\\frac{-4\\pm8i}{4}=-1\\pm2i" },
          ],
          answerMath: "x_1=-1+2i,\\quad x_2=-1-2i",
          conclusion: "Persamaan memiliki pasangan akar kompleks dengan bagian real −1.",
        },
        {
          title: "Menangani koefisien utama negatif atau lebih besar",
          prompt: "Selesaikan persamaan berikut dan periksa bentuk pasangan akarnya.",
          questionMath: "3x^2-6x+15=0",
          steps: [
            { text: "Hitung diskriminan dari ketiga koefisien.", math: "\\Delta=(-6)^2-4(3)(15)=-144" },
            { text: "Gunakan rumus kuadrat dengan penyebut yang sesuai.", math: "x=\\frac{6\\pm\\sqrt{-144}}{6}" },
            { text: "Sederhanakan akar imajiner dan pecahannya.", math: "x=\\frac{6\\pm12i}{6}=1\\pm2i" },
          ],
          answerMath: "x_1=1+2i,\\quad x_2=1-2i",
          conclusion: "Akar-akarnya berpasangan sebagai konjugat, dengan bagian real 1.",
        },
      ],
    },
    {
      title: "Pasangan Konjugat dan Koefisien Real",
      summary:
        "Persamaan kuadrat dengan koefisien real yang mempunyai akar kompleks tak real selalu memiliki akar pasangannya sebagai konjugat. Jumlah dan hasil kali pasangan itu tetap real.",
      examples: [
        {
          title: "Menghubungkan akar dengan jumlah dan hasil kali",
          prompt: "Gunakan hubungan akar untuk menentukan pasangan akar persamaan ini.",
          questionMath: "x^2-4x+13=0",
          steps: [
            { text: "Hitung diskriminan untuk memastikan akar bukan bilangan real.", math: "\\Delta=(-4)^2-4(1)(13)=-36" },
            { text: "Gunakan rumus kuadrat untuk memperoleh bagian real dan imajiner.", math: "x=\\frac{4\\pm6i}{2}=2\\pm3i" },
            { text: "Periksa jumlah dan hasil kali kedua akar.", math: "x_1+x_2=4,\\quad x_1x_2=13" },
          ],
          answerMath: "x_1=2+3i,\\quad x_2=2-3i",
          conclusion: "Akar-akarnya saling konjugat; jumlahnya 4 dan hasil kalinya 13, keduanya bilangan real.",
        },
        {
          title: "Menyusun persamaan dari akar konjugat",
          prompt: "Bentuk persamaan kuadrat monik yang memiliki akar seperti ditunjukkan.",
          questionMath: "x_1=-1+3i,\\quad x_2=-1-3i",
          steps: [
            { text: "Hitung jumlah kedua akar.", math: "x_1+x_2=-2" },
            { text: "Hitung hasil kali kedua akar.", math: "x_1x_2=(-1)^2+3^2=10" },
            { text: "Gunakan bentuk persamaan monik dari jumlah dan hasil kali akar.", math: "x^2-(x_1+x_2)x+x_1x_2=0" },
          ],
          answerMath: "x^2+2x+10=0",
          conclusion: "Persamaan yang dicari berkoefisien real karena akar-akarnya merupakan pasangan konjugat.",
        },
        {
          title: "Menemukan koefisien dari satu akar kompleks",
          prompt: "Persamaan kuadrat berkoefisien real mempunyai akar kompleks seperti ditunjukkan. Tentukan dua koefisien yang belum diketahui.",
          questionMath: "x^2+px+q=0,\\quad x_1=2+3i",
          steps: [
            { text: "Karena koefisiennya real, akar lainnya adalah konjugatnya.", math: "x_2=2-3i" },
            { text: "Gunakan jumlah akar untuk menemukan koefisien linear.", math: "x_1+x_2=4=-p\\quad\\Rightarrow\\quad p=-4" },
            { text: "Gunakan hasil kali akar untuk menemukan konstanta.", math: "x_1x_2=2^2+3^2=13=q" },
          ],
          answerMath: "p=-4,\\quad q=13",
          conclusion: "Persamaan yang terbentuk berkoefisien real karena akarnya merupakan pasangan konjugat.",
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
  discriminantTitle: string;
  discriminantText: string;
  rootsTitle: string;
  rootsText: string;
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
  coefficientA: string;
  coefficientB: string;
  coefficientC: string;
  discriminantOutput: string;
  rootOutput: string;
  twoRealStatus: string;
  repeatedStatus: string;
  complexStatus: string;
  invalidA: string;
  reset: string;
  tipTitle: string;
  tip: string;
  outroTitle: string;
  outro: string;
  sections: SectionCopy[];
};

type LessonCopy = typeof id;

const en: LessonCopy = {
  title: "Quadratic Equations with Complex Roots",
  eyebrow: "COMPLEX NUMBERS · MATHEMATICS SPECIALIZATION · HIGH SCHOOL ANIMATED BOOK",
  intro:
    "When a quadratic’s discriminant is negative, its roots haven’t disappeared—they’ve ventured into the complex numbers! Let’s learn how to recognize, calculate, and check these special roots.",
  back: "Back to Complex Numbers",
  summaryTitle: "Key Takeaways",
  summary:
    "The discriminant determines the type of roots a quadratic equation has. If it is negative and the coefficients are real, the roots form a pair of complex conjugates. The quadratic formula still works when a negative square root is written using the imaginary unit.",
  discriminantTitle: "Read the discriminant",
  discriminantText:
    "Calculate the discriminant from the equation’s coefficients. Its sign tells you whether the roots are distinct real numbers, a repeated real root, or a complex pair.",
  rootsTitle: "The quadratic formula still works",
  rootsText:
    "Use the quadratic formula as usual. When the discriminant is negative, express its square root with the imaginary unit and simplify.",
  formulaLabel: "Core formulas",
  examplesTitle: "Examples and Solutions",
  questionLabel: "Question",
  solutionLabel: "Step-by-step solution",
  answerLabel: "Answer",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  visualTitle: "Quadratic Root Explorer",
  visualIntro:
    "Change the equation’s coefficients. Watch the discriminant update and see where the roots sit on the complex plane. A negative discriminant creates a pair reflected across the real axis.",
  chartAria: "Interactive complex-plane graph showing the roots of a quadratic equation.",
  realAxis: "Real axis",
  imaginaryAxis: "Imaginary axis",
  coefficientA: "First coefficient",
  coefficientB: "Second coefficient",
  coefficientC: "Constant",
  discriminantOutput: "Discriminant",
  rootOutput: "Equation roots",
  twoRealStatus: "Two distinct real roots",
  repeatedStatus: "One repeated real root",
  complexStatus: "A pair of complex conjugate roots",
  invalidA: "The first coefficient cannot be zero. The equation must remain quadratic.",
  reset: "Reset",
  tipTitle: "Quick tip",
  tip:
    "Don’t stop after finding a negative discriminant. Continue with the quadratic formula, express the negative square root using the imaginary unit, then check by substitution.",
  outroTitle: "Complex roots are less mysterious now!",
  outro:
    "Adjust the coefficients in the explorer and watch the discriminant and root positions change. Next, we’ll view complex-number operations on an Argand diagram.",
  sections: [
    {
      title: "Recognizing Roots from the Discriminant",
      summary:
        "The discriminant is the expression under the square root in the quadratic formula. A negative value gives complex roots; for a real-coefficient equation, the roots are conjugates.",
      examples: [
        {
          title: "Spotting complex roots",
          prompt: "Determine the type of roots, then find their values.",
          questionMath: "x^2+4=0",
          steps: [
            { text: "Identify the equation’s coefficients.", math: "a=1,\\quad b=0,\\quad c=4" },
            { text: "Calculate the discriminant and check its sign.", math: "\\Delta=b^2-4ac=0-16=-16<0" },
            { text: "Use the quadratic formula and simplify the negative square root.", math: "x=\\frac{\\pm\\sqrt{-16}}{2}=\\pm2i" },
          ],
          answerMath: "x_1=2i,\\quad x_2=-2i",
          conclusion: "The equation has two complex-conjugate roots: 2i and −2i.",
        },
        {
          title: "Finding roots with a real part",
          prompt: "Find both roots of this quadratic equation.",
          questionMath: "x^2-6x+13=0",
          steps: [
            { text: "Calculate the discriminant to identify the root type.", math: "\\Delta=(-6)^2-4(1)(13)=-16" },
            { text: "Substitute the coefficients into the quadratic formula.", math: "x=\\frac{6\\pm\\sqrt{-16}}{2}" },
            { text: "Use the imaginary unit and simplify.", math: "x=\\frac{6\\pm4i}{2}=3\\pm2i" },
          ],
          answerMath: "x_1=3+2i,\\quad x_2=3-2i",
          conclusion: "The roots share a real part and have imaginary coefficients with opposite signs.",
        },
        {
          title: "Finding a parameter from desired roots",
          prompt: "Use the relationship between roots and coefficients to find the unknown parameter.",
          questionMath: "x^2-2x+k=0,\\quad x_1=1+2i,\\quad x_2=1-2i",
          steps: [
            { text: "Multiply the conjugate roots to find their product.", math: "(1+2i)(1-2i)=1^2+2^2=5" },
            { text: "Use the relationship between the product of the roots and the constant term.", math: "x_1x_2=\\frac{k}{1}=k" },
            { text: "Set the two products equal.", math: "k=5" },
          ],
          answerMath: "k=5",
          conclusion: "The required constant is 5. This conjugate pair does produce a real-coefficient equation.",
        },
      ],
    },
    {
      title: "Solving with the Quadratic Formula",
      summary:
        "When the discriminant is negative, the quadratic formula still applies. The only change is simplifying the negative square root into an imaginary number.",
      examples: [
        {
          title: "A simple equation without a linear term",
          prompt: "Solve the equation and write both complex roots.",
          questionMath: "x^2+9=0",
          steps: [
            { text: "Find the discriminant.", math: "\\Delta=0^2-4(1)(9)=-36" },
            { text: "Substitute into the quadratic formula.", math: "x=\\frac{0\\pm\\sqrt{-36}}{2}" },
            { text: "Simplify the negative square root.", math: "x=\\pm3i" },
          ],
          answerMath: "x_1=3i,\\quad x_2=-3i",
          conclusion: "The roots are 3i and −3i, a conjugate pair.",
        },
        {
          title: "Solving with even coefficients",
          prompt: "Use the discriminant and quadratic formula to find the roots.",
          questionMath: "2x^2+4x+10=0",
          steps: [
            { text: "Calculate the discriminant.", math: "\\Delta=4^2-4(2)(10)=-64" },
            { text: "Substitute the coefficients into the formula.", math: "x=\\frac{-4\\pm\\sqrt{-64}}{4}" },
            { text: "Rewrite the negative square root and simplify the fraction.", math: "x=\\frac{-4\\pm8i}{4}=-1\\pm2i" },
          ],
          answerMath: "x_1=-1+2i,\\quad x_2=-1-2i",
          conclusion: "The equation has a complex-conjugate pair with real part −1.",
        },
        {
          title: "Handling a leading coefficient other than one",
          prompt: "Solve this equation and check the form of its root pair.",
          questionMath: "3x^2-6x+15=0",
          steps: [
            { text: "Calculate the discriminant from all three coefficients.", math: "\\Delta=(-6)^2-4(3)(15)=-144" },
            { text: "Apply the quadratic formula with the correct denominator.", math: "x=\\frac{6\\pm\\sqrt{-144}}{6}" },
            { text: "Simplify the imaginary square root and fraction.", math: "x=\\frac{6\\pm12i}{6}=1\\pm2i" },
          ],
          answerMath: "x_1=1+2i,\\quad x_2=1-2i",
          conclusion: "The roots form a conjugate pair with real part 1.",
        },
      ],
    },
    {
      title: "Conjugate Pairs and Real Coefficients",
      summary:
        "A quadratic with real coefficients and non-real complex roots always has the conjugate of each root as its partner. The sum and product of the pair are real.",
      examples: [
        {
          title: "Connecting roots to their sum and product",
          prompt: "Use root relationships to find the root pair of this equation.",
          questionMath: "x^2-4x+13=0",
          steps: [
            { text: "Calculate the discriminant to confirm the roots are not real.", math: "\\Delta=(-4)^2-4(1)(13)=-36" },
            { text: "Use the quadratic formula to find the real and imaginary parts.", math: "x=\\frac{4\\pm6i}{2}=2\\pm3i" },
            { text: "Check the sum and product of the roots.", math: "x_1+x_2=4,\\quad x_1x_2=13" },
          ],
          answerMath: "x_1=2+3i,\\quad x_2=2-3i",
          conclusion: "The roots are conjugates; their sum is 4 and their product is 13, both real numbers.",
        },
        {
          title: "Building an equation from conjugate roots",
          prompt: "Form the monic quadratic equation with the roots shown.",
          questionMath: "x_1=-1+3i,\\quad x_2=-1-3i",
          steps: [
            { text: "Find the sum of the roots.", math: "x_1+x_2=-2" },
            { text: "Find the product of the roots.", math: "x_1x_2=(-1)^2+3^2=10" },
            { text: "Use the monic equation formed from the root sum and product.", math: "x^2-(x_1+x_2)x+x_1x_2=0" },
          ],
          answerMath: "x^2+2x+10=0",
          conclusion: "The equation has real coefficients because its roots form a conjugate pair.",
        },
        {
          title: "Finding coefficients from one complex root",
          prompt: "A real-coefficient quadratic has the complex root shown. Find its two unknown coefficients.",
          questionMath: "x^2+px+q=0,\\quad x_1=2+3i",
          steps: [
            { text: "Since the coefficients are real, the other root is its conjugate.", math: "x_2=2-3i" },
            { text: "Use the sum of the roots to find the linear coefficient.", math: "x_1+x_2=4=-p\\quad\\Rightarrow\\quad p=-4" },
            { text: "Use the product of the roots to find the constant term.", math: "x_1x_2=2^2+3^2=13=q" },
          ],
          answerMath: "p=-4,\\quad q=13",
          conclusion: "The resulting equation has real coefficients because its roots form a conjugate pair.",
        },
      ],
    },
  ],
};

const msMY: LessonCopy = {
  title: "Persamaan Kuadratik Berakar Kompleks",
  eyebrow: "NOMBOR KOMPLEKS · PENGKHUSUSAN MATEMATIK · BUKU ANIMASI SEKOLAH MENENGAH",
  intro:
    "Apabila diskriminan persamaan kuadratik bernilai negatif, akarnya bukan hilang—sebaliknya meneroka nombor kompleks! Jom belajar mengenal, mengira dan menyemak akar yang istimewa ini.",
  back: "Kembali ke Nombor Kompleks",
  summaryTitle: "Inti Pati",
  summary:
    "Diskriminan menentukan jenis akar persamaan kuadratik. Jika nilainya negatif dan pekali persamaan nyata, akarnya ialah pasangan nombor kompleks konjugat. Rumus kuadratik masih boleh digunakan dengan menulis punca negatif menggunakan unit imajiner.",
  discriminantTitle: "Baca diskriminan",
  discriminantText:
    "Hitung diskriminan daripada pekali persamaan. Tandanya menunjukkan sama ada akarnya dua nombor nyata berlainan, satu akar nyata berganda, atau pasangan kompleks.",
  rootsTitle: "Rumus kuadratik tetap berfungsi",
  rootsText:
    "Gunakan rumus kuadratik seperti biasa. Jika diskriminan negatif, nyatakan punca kuasa duanya menggunakan unit imajiner dan ringkaskan.",
  formulaLabel: "Rumus utama",
  examplesTitle: "Contoh dan Penyelesaian",
  questionLabel: "Soalan",
  solutionLabel: "Penyelesaian langkah demi langkah",
  answerLabel: "Jawapan",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  visualTitle: "Penjelajah Akar Persamaan Kuadratik",
  visualIntro:
    "Ubah pekali persamaan. Lihat diskriminan berubah dan perhatikan kedudukan akar pada satah kompleks. Jika diskriminan negatif, sepasang akar muncul sebagai pantulan pada paksi nyata.",
  chartAria: "Graf satah kompleks interaktif yang memaparkan akar persamaan kuadratik.",
  realAxis: "Paksi nyata",
  imaginaryAxis: "Paksi imajiner",
  coefficientA: "Pekali pertama",
  coefficientB: "Pekali kedua",
  coefficientC: "Pemalar",
  discriminantOutput: "Diskriminan",
  rootOutput: "Akar persamaan",
  twoRealStatus: "Dua akar nyata berlainan",
  repeatedStatus: "Satu akar nyata berganda",
  complexStatus: "Sepasang akar kompleks konjugat",
  invalidA: "Pekali pertama tidak boleh sifar. Persamaan ini perlu kekal berkuasa dua.",
  reset: "Tetapkan semula",
  tipTitle: "Petua pantas",
  tip:
    "Jangan berhenti selepas mendapat diskriminan negatif. Teruskan dengan rumus kuadratik, tulis punca negatif menggunakan unit imajiner, kemudian semak semula melalui penggantian.",
  outroTitle: "Akar kompleks tidak lagi misteri!",
  outro:
    "Cuba ubah pekali dalam penjelajah dan perhatikan perubahan diskriminan serta kedudukan akar. Seterusnya, kita akan melihat operasi nombor kompleks pada rajah Argand.",
  sections: [
    {
      title: "Mengenal Akar melalui Diskriminan",
      summary:
        "Diskriminan ialah ungkapan di dalam punca kuasa dua pada rumus kuadratik. Nilai negatif menghasilkan akar kompleks; bagi persamaan berpekali nyata, akarnya ialah pasangan konjugat.",
      examples: [
        {
          title: "Mengesan akar kompleks",
          prompt: "Tentukan jenis akar, kemudian cari nilainya.",
          questionMath: "x^2+4=0",
          steps: [
            { text: "Kenal pasti pekali persamaan kuadratik.", math: "a=1,\\quad b=0,\\quad c=4" },
            { text: "Hitung diskriminan dan periksa tandanya.", math: "\\Delta=b^2-4ac=0-16=-16<0" },
            { text: "Gunakan rumus kuadratik dan ringkaskan punca negatif.", math: "x=\\frac{\\pm\\sqrt{-16}}{2}=\\pm2i" },
          ],
          answerMath: "x_1=2i,\\quad x_2=-2i",
          conclusion: "Persamaan mempunyai dua akar kompleks konjugat, iaitu 2i dan −2i.",
        },
        {
          title: "Mencari akar dengan bahagian nyata",
          prompt: "Cari kedua-dua akar persamaan kuadratik ini.",
          questionMath: "x^2-6x+13=0",
          steps: [
            { text: "Hitung diskriminan untuk mengenal jenis akarnya.", math: "\\Delta=(-6)^2-4(1)(13)=-16" },
            { text: "Masukkan pekali ke dalam rumus kuadratik.", math: "x=\\frac{6\\pm\\sqrt{-16}}{2}" },
            { text: "Gunakan unit imajiner dan ringkaskan.", math: "x=\\frac{6\\pm4i}{2}=3\\pm2i" },
          ],
          answerMath: "x_1=3+2i,\\quad x_2=3-2i",
          conclusion: "Kedua-dua akar mempunyai bahagian nyata yang sama dan pekali imajiner yang berlainan tanda.",
        },
        {
          title: "Mencari parameter daripada akar sasaran",
          prompt: "Gunakan hubungan antara akar dan pekali untuk menentukan parameter yang belum diketahui.",
          questionMath: "x^2-2x+k=0,\\quad x_1=1+2i,\\quad x_2=1-2i",
          steps: [
            { text: "Darabkan pasangan akar konjugat untuk mendapatkan hasil darabnya.", math: "(1+2i)(1-2i)=1^2+2^2=5" },
            { text: "Gunakan hubungan hasil darab akar dengan pemalar persamaan.", math: "x_1x_2=\\frac{k}{1}=k" },
            { text: "Samakan kedua-dua hasil darab.", math: "k=5" },
          ],
          answerMath: "k=5",
          conclusion: "Pemalar yang diperlukan ialah 5. Pasangan akar konjugat ini menghasilkan persamaan berpekali nyata.",
        },
      ],
    },
    {
      title: "Menyelesaikan dengan Rumus Kuadratik",
      summary:
        "Rumus kuadratik masih digunakan apabila diskriminan negatif. Perbezaannya hanya pada punca negatif yang ditulis menggunakan nombor imajiner.",
      examples: [
        {
          title: "Persamaan mudah tanpa sebutan linear",
          prompt: "Selesaikan persamaan dan tuliskan kedua-dua akar kompleks.",
          questionMath: "x^2+9=0",
          steps: [
            { text: "Cari nilai diskriminan.", math: "\\Delta=0^2-4(1)(9)=-36" },
            { text: "Gantikan nilainya ke dalam rumus kuadratik.", math: "x=\\frac{0\\pm\\sqrt{-36}}{2}" },
            { text: "Ringkaskan punca negatif.", math: "x=\\pm3i" },
          ],
          answerMath: "x_1=3i,\\quad x_2=-3i",
          conclusion: "Akarnya ialah 3i dan −3i, iaitu pasangan konjugat.",
        },
        {
          title: "Menyelesaikan dengan pekali genap",
          prompt: "Gunakan diskriminan dan rumus kuadratik untuk mencari akar.",
          questionMath: "2x^2+4x+10=0",
          steps: [
            { text: "Hitung diskriminan.", math: "\\Delta=4^2-4(2)(10)=-64" },
            { text: "Gantikan pekali ke dalam rumus.", math: "x=\\frac{-4\\pm\\sqrt{-64}}{4}" },
            { text: "Tulis semula punca negatif dan ringkaskan pecahan.", math: "x=\\frac{-4\\pm8i}{4}=-1\\pm2i" },
          ],
          answerMath: "x_1=-1+2i,\\quad x_2=-1-2i",
          conclusion: "Persamaan mempunyai pasangan akar kompleks dengan bahagian nyata −1.",
        },
        {
          title: "Mengendalikan pekali utama bukan satu",
          prompt: "Selesaikan persamaan ini dan semak bentuk pasangan akarnya.",
          questionMath: "3x^2-6x+15=0",
          steps: [
            { text: "Hitung diskriminan daripada ketiga-tiga pekali.", math: "\\Delta=(-6)^2-4(3)(15)=-144" },
            { text: "Gunakan rumus kuadratik dengan penyebut yang betul.", math: "x=\\frac{6\\pm\\sqrt{-144}}{6}" },
            { text: "Ringkaskan punca imajiner dan pecahannya.", math: "x=\\frac{6\\pm12i}{6}=1\\pm2i" },
          ],
          answerMath: "x_1=1+2i,\\quad x_2=1-2i",
          conclusion: "Akar-akarnya ialah pasangan konjugat dengan bahagian nyata 1.",
        },
      ],
    },
    {
      title: "Pasangan Konjugat dan Pekali Nyata",
      summary:
        "Persamaan kuadratik berpekali nyata yang mempunyai akar kompleks bukan nyata sentiasa mempunyai konjugat akar itu sebagai pasangan. Jumlah dan hasil darab pasangan tersebut ialah nombor nyata.",
      examples: [
        {
          title: "Menghubungkan akar dengan jumlah dan hasil darab",
          prompt: "Gunakan hubungan akar untuk mencari pasangan akar persamaan ini.",
          questionMath: "x^2-4x+13=0",
          steps: [
            { text: "Hitung diskriminan untuk mengesahkan akar bukan nombor nyata.", math: "\\Delta=(-4)^2-4(1)(13)=-36" },
            { text: "Gunakan rumus kuadratik untuk mencari bahagian nyata dan imajiner.", math: "x=\\frac{4\\pm6i}{2}=2\\pm3i" },
            { text: "Semak jumlah dan hasil darab kedua-dua akar.", math: "x_1+x_2=4,\\quad x_1x_2=13" },
          ],
          answerMath: "x_1=2+3i,\\quad x_2=2-3i",
          conclusion: "Akarnya saling berkonjugat; jumlahnya 4 dan hasil darabnya 13, kedua-duanya nombor nyata.",
        },
        {
          title: "Membina persamaan daripada akar konjugat",
          prompt: "Bina persamaan kuadratik monik yang mempunyai akar seperti ditunjukkan.",
          questionMath: "x_1=-1+3i,\\quad x_2=-1-3i",
          steps: [
            { text: "Cari jumlah kedua-dua akar.", math: "x_1+x_2=-2" },
            { text: "Cari hasil darab kedua-dua akar.", math: "x_1x_2=(-1)^2+3^2=10" },
            { text: "Gunakan bentuk persamaan monik daripada jumlah dan hasil darab akar.", math: "x^2-(x_1+x_2)x+x_1x_2=0" },
          ],
          answerMath: "x^2+2x+10=0",
          conclusion: "Persamaan ini berpekali nyata kerana akarnya membentuk pasangan konjugat.",
        },
        {
          title: "Mencari pekali daripada satu akar kompleks",
          prompt: "Persamaan kuadratik berpekali nyata mempunyai akar kompleks seperti ditunjukkan. Cari dua pekali yang belum diketahui.",
          questionMath: "x^2+px+q=0,\\quad x_1=2+3i",
          steps: [
            { text: "Oleh sebab pekalinya nyata, akar yang satu lagi ialah konjugatnya.", math: "x_2=2-3i" },
            { text: "Gunakan jumlah akar untuk mencari pekali linear.", math: "x_1+x_2=4=-p\\quad\\Rightarrow\\quad p=-4" },
            { text: "Gunakan hasil darab akar untuk mencari pemalar.", math: "x_1x_2=2^2+3^2=13=q" },
          ],
          answerMath: "p=-4,\\quad q=13",
          conclusion: "Persamaan yang terhasil berpekali nyata kerana akarnya membentuk pasangan konjugat.",
        },
      ],
    },
  ],
};

const ja: LessonCopy = {
  title: "複素数を解にもつ二次方程式",
  eyebrow: "複素数 · 数学発展 · 高校アニメーション教材",
  intro:
    "二次方程式の判別式が負でも、解がなくなるわけではありません。解は複素数の世界へ広がります！複素数解の見分け方、求め方、確かめ方を一緒に学びましょう。",
  back: "複素数に戻る",
  summaryTitle: "要点まとめ",
  summary:
    "判別式は二次方程式の解の種類を決めます。実数係数で判別式が負なら、解は互いに共役な複素数のペアです。負の平方根を虚数単位で表せば、二次方程式の解の公式はそのまま使えます。",
  discriminantTitle: "判別式を読み取る",
  discriminantText:
    "方程式の係数から判別式を計算します。その符号から、異なる二つの実数解、重解、複素数のペアのどれかが分かります。",
  rootsTitle: "解の公式はそのまま使える",
  rootsText:
    "いつも通り解の公式を使います。判別式が負のときは、その平方根を虚数単位で表して整理します。",
  formulaLabel: "基本公式",
  examplesTitle: "例題と解説",
  questionLabel: "問題",
  solutionLabel: "手順を追った解説",
  answerLabel: "答え",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  visualTitle: "二次方程式の解を探検",
  visualIntro:
    "方程式の係数を変えてみましょう。判別式の変化と複素平面上の解の位置を観察できます。判別式が負なら、実軸に関して対称な解のペアが現れます。",
  chartAria: "二次方程式の解を表示する操作可能な複素平面のグラフ。",
  realAxis: "実軸",
  imaginaryAxis: "虚軸",
  coefficientA: "第1係数",
  coefficientB: "第2係数",
  coefficientC: "定数項",
  discriminantOutput: "判別式",
  rootOutput: "方程式の解",
  twoRealStatus: "異なる二つの実数解",
  repeatedStatus: "重解となる実数解",
  complexStatus: "互いに共役な複素数解",
  invalidA: "第1係数をゼロにはできません。二次方程式のままにしてください。",
  reset: "リセット",
  tipTitle: "計算のコツ",
  tip:
    "判別式が負だと分かったところで終わりにしないで、解の公式まで進みましょう。負の平方根を虚数単位で表したら、代入して確かめます。",
  outroTitle: "複素数解が分かってきましたね！",
  outro:
    "探検ツールの係数を動かし、判別式と解の位置の変化を観察しましょう。次はアルガン図で複素数の演算を見ていきます。",
  sections: [
    {
      title: "判別式から解を見分ける",
      summary:
        "判別式は二次方程式の解の公式で平方根の下にある式です。値が負なら複素数解となり、実数係数の場合は互いに共役になります。",
      examples: [
        {
          title: "複素数解を見つける",
          prompt: "解の種類を判定し、値を求めましょう。",
          questionMath: "x^2+4=0",
          steps: [
            { text: "二次方程式の係数を確認します。", math: "a=1,\\quad b=0,\\quad c=4" },
            { text: "判別式を計算し、符号を調べます。", math: "\\Delta=b^2-4ac=0-16=-16<0" },
            { text: "解の公式を使い、負の平方根を整理します。", math: "x=\\frac{\\pm\\sqrt{-16}}{2}=\\pm2i" },
          ],
          answerMath: "x_1=2i,\\quad x_2=-2i",
          conclusion: "解は 2i と −2i で、互いに共役な複素数です。",
        },
        {
          title: "実部をもつ解を求める",
          prompt: "次の二次方程式の二つの解を求めましょう。",
          questionMath: "x^2-6x+13=0",
          steps: [
            { text: "判別式を計算して解の種類を確認します。", math: "\\Delta=(-6)^2-4(1)(13)=-16" },
            { text: "係数を解の公式に代入します。", math: "x=\\frac{6\\pm\\sqrt{-16}}{2}" },
            { text: "虚数単位を使って整理します。", math: "x=\\frac{6\\pm4i}{2}=3\\pm2i" },
          ],
          answerMath: "x_1=3+2i,\\quad x_2=3-2i",
          conclusion: "二つの解の実部は同じで、虚部の係数は符号が反対です。",
        },
        {
          title: "希望する解からパラメーターを求める",
          prompt: "解と係数の関係を使って、未知のパラメーターを求めましょう。",
          questionMath: "x^2-2x+k=0,\\quad x_1=1+2i,\\quad x_2=1-2i",
          steps: [
            { text: "共役な二つの解を掛け、積を求めます。", math: "(1+2i)(1-2i)=1^2+2^2=5" },
            { text: "解の積と方程式の定数項の関係を使います。", math: "x_1x_2=\\frac{k}{1}=k" },
            { text: "二つの積を等しくします。", math: "k=5" },
          ],
          answerMath: "k=5",
          conclusion: "必要な定数は 5 です。この共役な解のペアから実数係数の方程式ができます。",
        },
      ],
    },
    {
      title: "解の公式で方程式を解く",
      summary:
        "判別式が負でも、解の公式は使えます。違いは、負の平方根を虚数で表して整理する点だけです。",
      examples: [
        {
          title: "一次の項がない簡単な方程式",
          prompt: "方程式を解き、二つの複素数解を書きましょう。",
          questionMath: "x^2+9=0",
          steps: [
            { text: "判別式を求めます。", math: "\\Delta=0^2-4(1)(9)=-36" },
            { text: "解の公式に代入します。", math: "x=\\frac{0\\pm\\sqrt{-36}}{2}" },
            { text: "負の平方根を整理します。", math: "x=\\pm3i" },
          ],
          answerMath: "x_1=3i,\\quad x_2=-3i",
          conclusion: "解は 3i と −3i で、共役なペアです。",
        },
        {
          title: "偶数の係数をもつ方程式",
          prompt: "判別式と解の公式を使って解を求めましょう。",
          questionMath: "2x^2+4x+10=0",
          steps: [
            { text: "判別式を計算します。", math: "\\Delta=4^2-4(2)(10)=-64" },
            { text: "係数を公式に代入します。", math: "x=\\frac{-4\\pm\\sqrt{-64}}{4}" },
            { text: "負の平方根を表し、分数を整理します。", math: "x=\\frac{-4\\pm8i}{4}=-1\\pm2i" },
          ],
          answerMath: "x_1=-1+2i,\\quad x_2=-1-2i",
          conclusion: "実部が −1 の共役な複素数解が得られます。",
        },
        {
          title: "最高次係数が1ではない場合",
          prompt: "次の方程式を解き、解がどのようなペアになるか確認しましょう。",
          questionMath: "3x^2-6x+15=0",
          steps: [
            { text: "三つの係数から判別式を求めます。", math: "\\Delta=(-6)^2-4(3)(15)=-144" },
            { text: "適切な分母で解の公式を使います。", math: "x=\\frac{6\\pm\\sqrt{-144}}{6}" },
            { text: "虚数の平方根と分数を整理します。", math: "x=\\frac{6\\pm12i}{6}=1\\pm2i" },
          ],
          answerMath: "x_1=1+2i,\\quad x_2=1-2i",
          conclusion: "実部が 1 の共役な解のペアになります。",
        },
      ],
    },
    {
      title: "共役な解と実数係数",
      summary:
        "実数係数の二次方程式に実数でない複素数解があると、その共役も解になります。このペアの和と積は実数です。",
      examples: [
        {
          title: "解と和・積の関係",
          prompt: "解と係数の関係を使って、この方程式の解のペアを求めましょう。",
          questionMath: "x^2-4x+13=0",
          steps: [
            { text: "判別式を求め、解が実数ではないことを確認します。", math: "\\Delta=(-4)^2-4(1)(13)=-36" },
            { text: "解の公式で実部と虚部を求めます。", math: "x=\\frac{4\\pm6i}{2}=2\\pm3i" },
            { text: "二つの解の和と積を確認します。", math: "x_1+x_2=4,\\quad x_1x_2=13" },
          ],
          answerMath: "x_1=2+3i,\\quad x_2=2-3i",
          conclusion: "解は互いに共役で、和は 4、積は 13 と、どちらも実数です。",
        },
        {
          title: "共役な解から方程式を作る",
          prompt: "表示された二つの解をもつ、最高次係数が1の二次方程式を作りましょう。",
          questionMath: "x_1=-1+3i,\\quad x_2=-1-3i",
          steps: [
            { text: "二つの解の和を求めます。", math: "x_1+x_2=-2" },
            { text: "二つの解の積を求めます。", math: "x_1x_2=(-1)^2+3^2=10" },
            { text: "解の和と積を使った方程式の形に代入します。", math: "x^2-(x_1+x_2)x+x_1x_2=0" },
          ],
          answerMath: "x^2+2x+10=0",
          conclusion: "解が共役なペアなので、できる方程式の係数は実数です。",
        },
        {
          title: "一つの複素数解から係数を求める",
          prompt: "実数係数の二次方程式に表示された複素数解があります。未知の二つの係数を求めましょう。",
          questionMath: "x^2+px+q=0,\\quad x_1=2+3i",
          steps: [
            { text: "係数が実数なので、もう一つの解は共役です。", math: "x_2=2-3i" },
            { text: "解の和を使って一次の係数を求めます。", math: "x_1+x_2=4=-p\\quad\\Rightarrow\\quad p=-4" },
            { text: "解の積を使って定数項を求めます。", math: "x_1x_2=2^2+3^2=13=q" },
          ],
          answerMath: "p=-4,\\quad q=13",
          conclusion: "得られる方程式は実数係数で、解は共役なペアになります。",
        },
      ],
    },
  ],
};

const zhCN: LessonCopy = {
  title: "复数根的二次方程",
  eyebrow: "复数 · 数学拓展 · 高中动画教材",
  intro:
    "当二次方程的判别式小于零时，根并没有消失，而是进入了复数的世界！让我们学习如何判断、计算并检验这些特别的根。",
  back: "返回复数专题",
  summaryTitle: "要点总结",
  summary:
    "判别式决定二次方程根的类型。若判别式为负且方程系数为实数，两个根互为共轭复数。使用虚数单位表示负数的平方根后，仍可使用求根公式。",
  discriminantTitle: "读懂判别式",
  discriminantText:
    "根据方程系数计算判别式。它的正负可以判断方程有两个不同的实根、一个重实根，还是一对复数根。",
  rootsTitle: "求根公式依然适用",
  rootsText:
    "照常使用求根公式。判别式为负时，用虚数单位表示它的平方根，再进行化简。",
  formulaLabel: "核心公式",
  examplesTitle: "例题与解析",
  questionLabel: "题目",
  solutionLabel: "逐步解析",
  answerLabel: "答案",
  easyLabel: "简单",
  mediumLabel: "中等",
  hardLabel: "困难",
  visualTitle: "二次方程根探索器",
  visualIntro:
    "调整方程系数，观察判别式和复平面上的根如何变化。判别式为负时，会出现关于实轴对称的一对根。",
  chartAria: "显示二次方程各根的交互式复平面图。",
  realAxis: "实轴",
  imaginaryAxis: "虚轴",
  coefficientA: "第一项系数",
  coefficientB: "第二项系数",
  coefficientC: "常数项",
  discriminantOutput: "判别式",
  rootOutput: "方程的根",
  twoRealStatus: "两个不同的实根",
  repeatedStatus: "一个重实根",
  complexStatus: "一对共轭复数根",
  invalidA: "第一项系数不能为零，否则方程不再是二次方程。",
  reset: "重置",
  tipTitle: "计算小窍门",
  tip:
    "求出负判别式后不要停下来。继续使用求根公式，用虚数单位表示负数的平方根，最后代入方程检查。",
  outroTitle: "复数根不再神秘！",
  outro:
    "试着调整探索器中的系数，观察判别式和根的位置变化。下一课我们会用阿尔冈图观察复数运算。",
  sections: [
    {
      title: "根据判别式判断根",
      summary:
        "判别式是求根公式平方根下方的表达式。判别式为负时会得到复数根；若方程系数为实数，这两个根互为共轭。",
      examples: [
        {
          title: "发现复数根",
          prompt: "判断根的类型，再求出根的值。",
          questionMath: "x^2+4=0",
          steps: [
            { text: "读出二次方程的系数。", math: "a=1,\\quad b=0,\\quad c=4" },
            { text: "计算判别式并判断它的符号。", math: "\\Delta=b^2-4ac=0-16=-16<0" },
            { text: "使用求根公式并化简负数的平方根。", math: "x=\\frac{\\pm\\sqrt{-16}}{2}=\\pm2i" },
          ],
          answerMath: "x_1=2i,\\quad x_2=-2i",
          conclusion: "方程有两个共轭复数根：2i 和 −2i。",
        },
        {
          title: "求出带实部的根",
          prompt: "求出下面二次方程的两个根。",
          questionMath: "x^2-6x+13=0",
          steps: [
            { text: "计算判别式，判断根的类型。", math: "\\Delta=(-6)^2-4(1)(13)=-16" },
            { text: "将系数代入求根公式。", math: "x=\\frac{6\\pm\\sqrt{-16}}{2}" },
            { text: "使用虚数单位并化简。", math: "x=\\frac{6\\pm4i}{2}=3\\pm2i" },
          ],
          answerMath: "x_1=3+2i,\\quad x_2=3-2i",
          conclusion: "两个根的实部相同，虚部系数的符号相反。",
        },
        {
          title: "根据目标根求参数",
          prompt: "利用根与系数的关系，求出未知参数。",
          questionMath: "x^2-2x+k=0,\\quad x_1=1+2i,\\quad x_2=1-2i",
          steps: [
            { text: "将共轭根相乘，求出根的乘积。", math: "(1+2i)(1-2i)=1^2+2^2=5" },
            { text: "使用根的乘积与常数项之间的关系。", math: "x_1x_2=\\frac{k}{1}=k" },
            { text: "令两个乘积相等。", math: "k=5" },
          ],
          answerMath: "k=5",
          conclusion: "所需常数为 5。这对共轭根确实对应一个实系数方程。",
        },
      ],
    },
    {
      title: "使用求根公式解方程",
      summary:
        "判别式为负时仍然可以使用求根公式。不同之处在于，要用虚数表示负数的平方根。",
      examples: [
        {
          title: "没有一次项的简单方程",
          prompt: "解方程，并写出两个复数根。",
          questionMath: "x^2+9=0",
          steps: [
            { text: "计算判别式。", math: "\\Delta=0^2-4(1)(9)=-36" },
            { text: "代入求根公式。", math: "x=\\frac{0\\pm\\sqrt{-36}}{2}" },
            { text: "化简负数的平方根。", math: "x=\\pm3i" },
          ],
          answerMath: "x_1=3i,\\quad x_2=-3i",
          conclusion: "两个根是 3i 和 −3i，互为共轭。",
        },
        {
          title: "求解偶数系数的方程",
          prompt: "使用判别式和求根公式求出方程的根。",
          questionMath: "2x^2+4x+10=0",
          steps: [
            { text: "计算判别式。", math: "\\Delta=4^2-4(2)(10)=-64" },
            { text: "将系数代入求根公式。", math: "x=\\frac{-4\\pm\\sqrt{-64}}{4}" },
            { text: "改写负数的平方根并化简分数。", math: "x=\\frac{-4\\pm8i}{4}=-1\\pm2i" },
          ],
          answerMath: "x_1=-1+2i,\\quad x_2=-1-2i",
          conclusion: "方程有一对实部为 −1 的共轭复数根。",
        },
        {
          title: "处理首项系数不为一的情况",
          prompt: "解下面的方程，并检查两个根的关系。",
          questionMath: "3x^2-6x+15=0",
          steps: [
            { text: "根据三个系数计算判别式。", math: "\\Delta=(-6)^2-4(3)(15)=-144" },
            { text: "使用正确的分母代入求根公式。", math: "x=\\frac{6\\pm\\sqrt{-144}}{6}" },
            { text: "化简虚数平方根和分数。", math: "x=\\frac{6\\pm12i}{6}=1\\pm2i" },
          ],
          answerMath: "x_1=1+2i,\\quad x_2=1-2i",
          conclusion: "两个根互为共轭，实部都为 1。",
        },
      ],
    },
    {
      title: "共轭根与实系数",
      summary:
        "实系数二次方程若有非实复数根，它的共轭也一定是根。这一对根的和与积都是实数。",
      examples: [
        {
          title: "根与和、积的关系",
          prompt: "利用根与系数的关系求出这个方程的一对根。",
          questionMath: "x^2-4x+13=0",
          steps: [
            { text: "计算判别式，确认根不是实数。", math: "\\Delta=(-4)^2-4(1)(13)=-36" },
            { text: "使用求根公式求实部和虚部。", math: "x=\\frac{4\\pm6i}{2}=2\\pm3i" },
            { text: "检查两个根的和与积。", math: "x_1+x_2=4,\\quad x_1x_2=13" },
          ],
          answerMath: "x_1=2+3i,\\quad x_2=2-3i",
          conclusion: "两个根互为共轭，根的和为 4、积为 13，都是实数。",
        },
        {
          title: "由共轭根构造方程",
          prompt: "构造首项系数为一、并且根如式子所示的二次方程。",
          questionMath: "x_1=-1+3i,\\quad x_2=-1-3i",
          steps: [
            { text: "求两个根的和。", math: "x_1+x_2=-2" },
            { text: "求两个根的积。", math: "x_1x_2=(-1)^2+3^2=10" },
            { text: "代入由根的和与积构成的首一方程形式。", math: "x^2-(x_1+x_2)x+x_1x_2=0" },
          ],
          answerMath: "x^2+2x+10=0",
          conclusion: "根互为共轭，因此构成的方程系数都是实数。",
        },
        {
          title: "由一个复数根求系数",
          prompt: "一个实系数二次方程有如式子所示的复数根。求出两个未知系数。",
          questionMath: "x^2+px+q=0,\\quad x_1=2+3i",
          steps: [
            { text: "因为系数为实数，另一个根是它的共轭。", math: "x_2=2-3i" },
            { text: "利用根的和求一次项系数。", math: "x_1+x_2=4=-p\\quad\\Rightarrow\\quad p=-4" },
            { text: "利用根的积求常数项。", math: "x_1x_2=2^2+3^2=13=q" },
          ],
          answerMath: "p=-4,\\quad q=13",
          conclusion: "得到的方程系数为实数，且两个根互为共轭。",
        },
      ],
    },
  ],
};

const ru: LessonCopy = {
  title: "Квадратные уравнения с комплексными корнями",
  eyebrow: "КОМПЛЕКСНЫЕ ЧИСЛА · УГЛУБЛЁННАЯ МАТЕМАТИКА · АНИМИРОВАННЫЙ УЧЕБНИК",
  intro:
    "Если дискриминант квадратного уравнения отрицателен, корни не исчезают — они переходят в мир комплексных чисел! Давайте научимся распознавать, находить и проверять такие корни.",
  back: "Назад к комплексным числам",
  summaryTitle: "Ключевые идеи",
  summary:
    "Дискриминант определяет тип корней квадратного уравнения. Если он отрицателен, а коэффициенты уравнения действительные, корни образуют пару сопряжённых комплексных чисел. Формула корней продолжает работать, если представить корень из отрицательного числа с помощью мнимой единицы.",
  discriminantTitle: "Читаем дискриминант",
  discriminantText:
    "Вычислите дискриминант по коэффициентам уравнения. Его знак покажет, будут ли корни различными действительными, совпадающими или комплексными.",
  rootsTitle: "Формула корней по-прежнему работает",
  rootsText:
    "Используйте обычную формулу корней. Если дискриминант отрицателен, выразите его квадратный корень через мнимую единицу и упростите результат.",
  formulaLabel: "Основные формулы",
  examplesTitle: "Примеры с решениями",
  questionLabel: "Задача",
  solutionLabel: "Решение по шагам",
  answerLabel: "Ответ",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  visualTitle: "Исследователь корней квадратного уравнения",
  visualIntro:
    "Изменяйте коэффициенты уравнения. Наблюдайте за дискриминантом и положением корней на комплексной плоскости. При отрицательном дискриминанте появляется пара точек, симметричных относительно действительной оси.",
  chartAria:
    "Интерактивный график комплексной плоскости с корнями квадратного уравнения.",
  realAxis: "Действительная ось",
  imaginaryAxis: "Мнимая ось",
  coefficientA: "Первый коэффициент",
  coefficientB: "Второй коэффициент",
  coefficientC: "Свободный член",
  discriminantOutput: "Дискриминант",
  rootOutput: "Корни уравнения",
  twoRealStatus: "Два различных действительных корня",
  repeatedStatus: "Один кратный действительный корень",
  complexStatus: "Пара сопряжённых комплексных корней",
  invalidA: "Первый коэффициент не может быть нулём: уравнение должно оставаться квадратным.",
  reset: "Сбросить",
  tipTitle: "Полезный совет",
  tip:
    "Не останавливайтесь после того, как получили отрицательный дискриминант. Продолжите решение по формуле корней, выразите корень из отрицательного числа через мнимую единицу и проверьте подстановкой.",
  outroTitle: "Комплексные корни уже не загадка!",
  outro:
    "Измените коэффициенты в исследователе и проследите за дискриминантом и расположением корней. Далее мы рассмотрим операции с комплексными числами на диаграмме Аргана.",
  sections: [
    {
      title: "Определение корней по дискриминанту",
      summary:
        "Дискриминант — выражение под квадратным корнем в формуле корней. Отрицательное значение даёт комплексные корни; если коэффициенты действительные, эти корни сопряжены.",
      examples: [
        {
          title: "Распознаём комплексные корни",
          prompt: "Определите тип корней и найдите их значения.",
          questionMath: "x^2+4=0",
          steps: [
            { text: "Определите коэффициенты квадратного уравнения.", math: "a=1,\\quad b=0,\\quad c=4" },
            { text: "Вычислите дискриминант и определите его знак.", math: "\\Delta=b^2-4ac=0-16=-16<0" },
            { text: "Примените формулу корней и упростите корень из отрицательного числа.", math: "x=\\frac{\\pm\\sqrt{-16}}{2}=\\pm2i" },
          ],
          answerMath: "x_1=2i,\\quad x_2=-2i",
          conclusion: "Уравнение имеет два сопряжённых комплексных корня: 2i и −2i.",
        },
        {
          title: "Корни с действительной частью",
          prompt: "Найдите оба корня квадратного уравнения.",
          questionMath: "x^2-6x+13=0",
          steps: [
            { text: "Вычислите дискриминант, чтобы определить тип корней.", math: "\\Delta=(-6)^2-4(1)(13)=-16" },
            { text: "Подставьте коэффициенты в формулу корней.", math: "x=\\frac{6\\pm\\sqrt{-16}}{2}" },
            { text: "Используйте мнимую единицу и упростите выражение.", math: "x=\\frac{6\\pm4i}{2}=3\\pm2i" },
          ],
          answerMath: "x_1=3+2i,\\quad x_2=3-2i",
          conclusion: "У корней одинаковая действительная часть и противоположные знаки коэффициентов мнимой части.",
        },
        {
          title: "Параметр по заданным корням",
          prompt: "Используйте связь между корнями и коэффициентами, чтобы найти неизвестный параметр.",
          questionMath: "x^2-2x+k=0,\\quad x_1=1+2i,\\quad x_2=1-2i",
          steps: [
            { text: "Перемножьте сопряжённые корни.", math: "(1+2i)(1-2i)=1^2+2^2=5" },
            { text: "Используйте связь произведения корней со свободным членом.", math: "x_1x_2=\\frac{k}{1}=k" },
            { text: "Приравняйте произведения.", math: "k=5" },
          ],
          answerMath: "k=5",
          conclusion: "Подходящее значение свободного члена — 5. Сопряжённая пара действительно даёт уравнение с действительными коэффициентами.",
        },
      ],
    },
    {
      title: "Решение по формуле корней",
      summary:
        "При отрицательном дискриминанте формула корней остаётся прежней. Нужно лишь представить корень из отрицательного числа через мнимую единицу.",
      examples: [
        {
          title: "Простое уравнение без линейного члена",
          prompt: "Решите уравнение и запишите оба комплексных корня.",
          questionMath: "x^2+9=0",
          steps: [
            { text: "Вычислите дискриминант.", math: "\\Delta=0^2-4(1)(9)=-36" },
            { text: "Подставьте значение в формулу корней.", math: "x=\\frac{0\\pm\\sqrt{-36}}{2}" },
            { text: "Упростите корень из отрицательного числа.", math: "x=\\pm3i" },
          ],
          answerMath: "x_1=3i,\\quad x_2=-3i",
          conclusion: "Корни 3i и −3i образуют сопряжённую пару.",
        },
        {
          title: "Уравнение с чётными коэффициентами",
          prompt: "Найдите корни уравнения с помощью дискриминанта и формулы корней.",
          questionMath: "2x^2+4x+10=0",
          steps: [
            { text: "Вычислите дискриминант.", math: "\\Delta=4^2-4(2)(10)=-64" },
            { text: "Подставьте коэффициенты в формулу.", math: "x=\\frac{-4\\pm\\sqrt{-64}}{4}" },
            { text: "Запишите корень из отрицательного числа и упростите дробь.", math: "x=\\frac{-4\\pm8i}{4}=-1\\pm2i" },
          ],
          answerMath: "x_1=-1+2i,\\quad x_2=-1-2i",
          conclusion: "Уравнение имеет сопряжённую пару комплексных корней с действительной частью −1.",
        },
        {
          title: "Старший коэффициент не равен единице",
          prompt: "Решите уравнение и проверьте, как связаны его корни.",
          questionMath: "3x^2-6x+15=0",
          steps: [
            { text: "Вычислите дискриминант по всем трём коэффициентам.", math: "\\Delta=(-6)^2-4(3)(15)=-144" },
            { text: "Примените формулу корней с правильным знаменателем.", math: "x=\\frac{6\\pm\\sqrt{-144}}{6}" },
            { text: "Упростите мнимый корень и дробь.", math: "x=\\frac{6\\pm12i}{6}=1\\pm2i" },
          ],
          answerMath: "x_1=1+2i,\\quad x_2=1-2i",
          conclusion: "Корни сопряжены и имеют действительную часть 1.",
        },
      ],
    },
    {
      title: "Сопряжённые корни и действительные коэффициенты",
      summary:
        "Если у квадратного уравнения с действительными коэффициентами есть недействительный комплексный корень, сопряжённое ему число тоже является корнем. Сумма и произведение такой пары действительны.",
      examples: [
        {
          title: "Связь корней с их суммой и произведением",
          prompt: "Используйте связи между корнями и коэффициентами, чтобы найти пару корней.",
          questionMath: "x^2-4x+13=0",
          steps: [
            { text: "Вычислите дискриминант и убедитесь, что корни не действительные.", math: "\\Delta=(-4)^2-4(1)(13)=-36" },
            { text: "По формуле корней найдите действительную и мнимую части.", math: "x=\\frac{4\\pm6i}{2}=2\\pm3i" },
            { text: "Проверьте сумму и произведение корней.", math: "x_1+x_2=4,\\quad x_1x_2=13" },
          ],
          answerMath: "x_1=2+3i,\\quad x_2=2-3i",
          conclusion: "Корни сопряжены, их сумма равна 4, а произведение — 13; оба числа действительные.",
        },
        {
          title: "Составление уравнения по сопряжённым корням",
          prompt: "Составьте приведённое квадратное уравнение с указанными корнями.",
          questionMath: "x_1=-1+3i,\\quad x_2=-1-3i",
          steps: [
            { text: "Найдите сумму двух корней.", math: "x_1+x_2=-2" },
            { text: "Найдите произведение двух корней.", math: "x_1x_2=(-1)^2+3^2=10" },
            { text: "Подставьте значения в форму уравнения через сумму и произведение корней.", math: "x^2-(x_1+x_2)x+x_1x_2=0" },
          ],
          answerMath: "x^2+2x+10=0",
          conclusion: "Коэффициенты уравнения действительные, поскольку корни образуют сопряжённую пару.",
        },
        {
          title: "Коэффициенты по одному комплексному корню",
          prompt: "У квадратного уравнения с действительными коэффициентами есть указанный комплексный корень. Найдите два неизвестных коэффициента.",
          questionMath: "x^2+px+q=0,\\quad x_1=2+3i",
          steps: [
            { text: "Так как коэффициенты действительные, второй корень сопряжён первому.", math: "x_2=2-3i" },
            { text: "Используйте сумму корней, чтобы найти линейный коэффициент.", math: "x_1+x_2=4=-p\\quad\\Rightarrow\\quad p=-4" },
            { text: "Используйте произведение корней, чтобы найти свободный член.", math: "x_1x_2=2^2+3^2=13=q" },
          ],
          answerMath: "p=-4,\\quad q=13",
          conclusion: "Полученное уравнение имеет действительные коэффициенты, а его корни образуют сопряжённую пару.",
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

const sectionFormulas = [
  "\\Delta=b^2-4ac",
  "x=\\frac{-b\\pm\\sqrt{\\Delta}}{2a},\\quad a\\ne0",
  "x_1+x_2=-\\frac{b}{a},\\quad x_1x_2=\\frac{c}{a}",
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

const QuadraticRootExplorer = ({
  copy,
  language,
}: {
  copy: LessonCopy;
  language: Language;
}) => {
  const [values, setValues] = useState({ a: 1, b: 2, c: 5 });
  const validQuadratic = values.a !== 0;
  const discriminant = values.b * values.b - 4 * values.a * values.c;
  const roots = !validQuadratic
    ? []
    : discriminant > 0
      ? [
          { real: (-values.b + Math.sqrt(discriminant)) / (2 * values.a), imaginary: 0 },
          { real: (-values.b - Math.sqrt(discriminant)) / (2 * values.a), imaginary: 0 },
        ]
      : discriminant === 0
        ? [{ real: -values.b / (2 * values.a), imaginary: 0 }]
        : [
            { real: -values.b / (2 * values.a), imaginary: Math.sqrt(-discriminant) / Math.abs(2 * values.a) },
            { real: -values.b / (2 * values.a), imaginary: -Math.sqrt(-discriminant) / Math.abs(2 * values.a) },
          ];
  const rootMath = !validQuadratic
    ? ""
    : discriminant > 0
      ? `x_{1,2}=\\frac{${-values.b}\\pm\\sqrt{${discriminant}}}{${2 * values.a}}`
      : discriminant === 0
        ? `x_1=x_2=\\frac{${-values.b}}{${2 * values.a}}`
        : `x_{1,2}=\\frac{${-values.b}\\pm i\\sqrt{${-discriminant}}}{${2 * values.a}}`;
  const status = discriminant < 0
    ? copy.complexStatus
    : discriminant === 0
      ? copy.repeatedStatus
      : copy.twoRealStatus;
  const maxMagnitude = Math.max(
    3,
    ...roots.flatMap((root) => [Math.abs(root.real), Math.abs(root.imaginary)]),
  );
  const scale = 116 / (maxMagnitude * 1.15);
  const centerX = 174;
  const centerY = 138;
  const plotPoint = (real: number, imaginary: number) => ({
    x: centerX + real * scale,
    y: centerY - imaginary * scale,
  });
  const updateValue = (key: keyof typeof values, rawValue: string) => {
    const parsed = Number(rawValue);
    const nextValue = Number.isFinite(parsed)
      ? Math.max(-6, Math.min(6, Math.trunc(parsed)))
      : 0;
    setValues((current) => ({ ...current, [key]: nextValue }));
  };
  const reset = () => setValues({ a: 1, b: 2, c: 5 });
  const coefficientLabels = [
    { key: "a" as const, label: copy.coefficientA, color: "text-cyan-100" },
    { key: "b" as const, label: copy.coefficientB, color: "text-violet-100" },
    { key: "c" as const, label: copy.coefficientC, color: "text-amber-100" },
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
            {roots.map((root, index) => {
              const plotted = plotPoint(root.real, root.imaginary);
              return (
                <g key={`${root.real}-${root.imaginary}`}>
                  <path
                    d={`M${centerX} ${centerY} L${plotted.x} ${plotted.y}`}
                    stroke={index === 0 ? "#facc15" : "#fb7185"}
                    strokeWidth="3"
                    strokeDasharray={index === 0 ? undefined : "6 4"}
                    strokeLinecap="round"
                    className="transition-all duration-500"
                  />
                  <circle
                    cx={plotted.x}
                    cy={plotted.y}
                    r="9"
                    fill={index === 0 ? "#facc15" : "#fb7185"}
                    stroke="#fff7ed"
                    strokeWidth="2"
                    className="transition-all duration-500"
                  />
                  <circle cx={plotted.x - 2.5} cy={plotted.y - 2} r="1.2" fill="#713f12" />
                  <circle cx={plotted.x + 2.5} cy={plotted.y - 2} r="1.2" fill="#713f12" />
                  <path d={`M${plotted.x - 2.5} ${plotted.y + 2} Q${plotted.x} ${plotted.y + 4.5} ${plotted.x + 2.5} ${plotted.y + 2}`} fill="none" stroke="#713f12" strokeWidth="1" strokeLinecap="round" />
                  <text
                    x={Math.min(plotted.x + 11, 307)}
                    y={Math.max(Math.min(plotted.y - 10, 238), 40)}
                    fill={index === 0 ? "#fef3c7" : "#fecdd3"}
                    fontSize="12"
                    fontWeight="700"
                  >
                    {roots.length === 1 ? "x₁ = x₂" : index === 0 ? "x₁" : "x₂"}
                  </text>
                </g>
              );
            })}
            <circle cx={centerX} cy={centerY} r="3.5" fill="#f8fafc" />
            <text x="321" y="129" textAnchor="end" fill="#a5f3fc" fontSize="11" fontWeight="700">{copy.realAxis}</text>
            <text x="183" y="31" fill="#ddd6fe" fontSize="11" fontWeight="700">{copy.imaginaryAxis}</text>
            <g transform="translate(282 244)">
              <circle cx="18" cy="12" r="13" fill="#fb7185" />
              <circle cx="13" cy="10" r="1.5" fill="#4c0519" />
              <circle cx="23" cy="10" r="1.5" fill="#4c0519" />
              <path d="M13 16 Q18 21 23 16" fill="none" stroke="#4c0519" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M7 3 Q3 -3 1 2 M28 3 Q33 -3 35 2" fill="none" stroke="#fda4af" strokeWidth="2" strokeLinecap="round" />
              <text x="38" y="16" fill="#fda4af" fontSize="13" fontWeight="700">i</text>
            </g>
          </svg>
          <div className="mt-2 flex justify-center gap-4 text-xs font-bold">
            <span className="inline-flex items-center gap-2 text-amber-100"><span className="h-2.5 w-2.5 rounded-full bg-amber-300" />x₁</span>
            <span className="inline-flex items-center gap-2 text-rose-100"><span className="h-2.5 w-2.5 rounded-full bg-rose-400" />x₂</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {coefficientLabels.map(({ key, label, color }) => (
              <label key={key} className={`space-y-1 text-xs font-bold ${color}`}>
                <span>{label}</span>
                <input
                  type="number"
                  min="-6"
                  max="6"
                  step="1"
                  value={values[key]}
                  onChange={(event) => updateValue(key, event.currentTarget.value)}
                  className="w-full rounded-lg border border-white/10 bg-slate-950/70 px-2 py-2 text-center text-sm text-white outline-none focus:border-cyan-300"
                />
              </label>
            ))}
          </div>

          <div className="rounded-2xl border border-violet-300/20 bg-violet-400/10 p-4">
            <p className="mb-1 text-xs font-black uppercase tracking-wider text-violet-200">{copy.discriminantOutput}</p>
            {validQuadratic ? (
              <div className="overflow-x-auto rounded-xl bg-slate-950/40 px-2 py-1 text-center text-violet-50">
                <BlockMath
                  math={localizeFormula(
                    `\\Delta=(${values.b})^2-4(${values.a})(${values.c})=${discriminant}`,
                    language,
                  )}
                />
              </div>
            ) : (
              <p role="alert" className="rounded-xl bg-rose-500/10 p-3 text-sm leading-6 text-rose-100">
                {copy.invalidA}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4">
            <p className="mb-1 text-xs font-black uppercase tracking-wider text-amber-200">{copy.rootOutput}</p>
            {validQuadratic ? (
              <>
                <div className="overflow-x-auto rounded-xl bg-slate-950/40 px-2 py-1 text-center text-amber-50">
                  <BlockMath math={localizeFormula(rootMath, language)} />
                </div>
                <p className="mt-2 text-center text-sm font-bold text-amber-100">{status}</p>
              </>
            ) : (
              <p className="text-sm leading-6 text-rose-100">{copy.invalidA}</p>
            )}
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

const SmaPersamaanKuadratAkarKompleksPage = () => {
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
              <text x="140" y="35" fill="#a5f3fc" fontSize="14" fontWeight="700">x₁</text>
              <text x="140" y="108" fill="#ddd6fe" fontSize="14" fontWeight="700">x₂</text>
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
              <h3 className="mb-2 font-bold">{copy.discriminantTitle}</h3>
              <BlockMath math="\\Delta=b^2-4ac" />
              <p className="text-sm leading-6 text-slate-200">{copy.discriminantText}</p>
            </article>
            <article className="rounded-2xl border border-fuchsia-300/20 bg-fuchsia-400/10 p-4 text-center text-fuchsia-50">
              <h3 className="mb-2 font-bold">{copy.rootsTitle}</h3>
              <BlockMath math="x=\\frac{-b\\pm\\sqrt{\\Delta}}{2a},\\quad a\\ne0" />
              <p className="text-sm leading-6 text-slate-200">{copy.rootsText}</p>
            </article>
          </div>
          <div className="mt-3 rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4 text-center text-amber-50">
            <p className="mb-1 text-xs font-black uppercase tracking-wider text-amber-200">{copy.formulaLabel}</p>
            <BlockMath math="\\Delta<0\\quad\\Longrightarrow\\quad x_{1,2}=\\frac{-b\\pm i\\sqrt{-\\Delta}}{2a}" />
          </div>
        </section>

        <QuadraticRootExplorer copy={copy} language={language} />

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

export default SmaPersamaanKuadratAkarKompleksPage;
