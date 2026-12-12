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
  title: "Operasi Aljabar Bilangan Kompleks",
  eyebrow: "BILANGAN KOMPLEKS · PEMINATAN MIPA · BUKU ANIMASI SMA",
  intro:
    "Saat dua bilangan kompleks bertemu, bagian real dan imajinernya bisa diolah dengan aturan yang rapi. Ayo gabungkan, kurangkan, lalu kalikan—dengan teliti dan tetap seru!",
  back: "Kembali ke Bilangan Kompleks",
  overviewTitle: "Peta Operasi",
  overview:
    "Ingat bentuk umum z=a+bi. Untuk penjumlahan dan pengurangan, kelompokkan bagian real dengan real serta koefisien i dengan koefisien i. Untuk perkalian, gunakan sifat distributif dan ganti i² dengan −1.",
  additionTitle: "1. Penjumlahan",
  subtractionTitle: "2. Pengurangan",
  multiplicationTitle: "3. Perkalian",
  additionSummary:
    "Jumlahkan bagian real secara terpisah, lalu jumlahkan koefisien i. Jangan menjumlahkan suku real dengan suku imajiner karena keduanya berada pada komponen yang berbeda.",
  subtractionSummary:
    "Kurangkan bagian real dan koefisien i secara berpasangan. Saat ada tanda kurung, sebarkan tanda minus ke setiap suku di dalamnya.",
  multiplicationSummary:
    "Kalikan setiap suku dengan sifat distributif. Setelah itu, gabungkan suku sejenis dan gunakan i²=−1 agar hasil kembali ke bentuk a+bi.",
  formulaLabel: "Aturan inti",
  exampleTitle: "Contoh dan Pembahasan",
  questionLabel: "Soal",
  solutionLabel: "Langkah demi langkah",
  answerLabel: "Jawaban",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  visualTitle: "Laboratorium Operasi Kompleks",
  visualIntro:
    "Pilih operasi, lalu ubah koefisien kedua bilangan. Vektor berwarna memperlihatkan z₁, z₂ (atau −z₂ saat pengurangan), dan hasilnya di bidang kompleks.",
  chartAria:
    "Diagram bidang kompleks interaktif yang menampilkan dua bilangan kompleks dan hasil operasinya.",
  realAxis: "Sumbu real",
  imaginaryAxis: "Sumbu imajiner",
  firstNumber: "Bilangan pertama",
  secondNumber: "Bilangan kedua",
  realCoefficient: "Koefisien real",
  imaginaryCoefficient: "Koefisien i",
  additionButton: "Jumlahkan",
  subtractionButton: "Kurangkan",
  multiplicationButton: "Kalikan",
  resultLabel: "Hasil operasi",
  graphLegendFirst: "z₁",
  graphLegendSecond: "z₂ / −z₂",
  graphLegendResult: "Hasil",
  reset: "Atur ulang",
  tipTitle: "Trik jitu",
  tip:
    "Untuk penjumlahan dan pengurangan, tulis dulu kelompok real dan kelompok i pada baris terpisah. Untuk perkalian, lingkari suku i²—di situlah tanda negatif sering terlewat!",
  outroTitle: "Operasi makin lancar!",
  outro:
    "Coba ubah angka di Laboratorium Operasi Kompleks dan cocokkan diagramnya dengan perhitungan. Berikutnya, kita akan memakai konjugat untuk membagi bilangan kompleks.",
  sections: [
    {
      title: "Penjumlahan Bilangan Kompleks",
      summary:
        "Jumlahkan bagian real secara terpisah, lalu jumlahkan koefisien i. Jangan menjumlahkan suku real dengan suku imajiner karena keduanya berada pada komponen yang berbeda.",
      examples: [
        {
          title: "Menggabungkan dua komponen",
          prompt: "Hitung jumlah dua bilangan kompleks berikut.",
          questionMath: "(2+3i)+(4+i)",
          steps: [
            { text: "Kelompokkan bagian real dan suku yang memuat i.", math: "(2+4)+(3i+i)" },
            { text: "Jumlahkan setiap kelompok.", math: "6+4i" },
          ],
          answerMath: "6+4i",
          conclusion: "Hasilnya adalah 6+4i. Bagian real bernilai 6 dan koefisien imajinernya 4.",
        },
        {
          title: "Menjumlahkan tanda yang berbeda",
          prompt: "Hitung hasil penjumlahan berikut dengan cermat pada tanda negatif.",
          questionMath: "(-5+2i)+(3-7i)",
          steps: [
            { text: "Satukan bilangan real, lalu satukan koefisien i.", math: "(-5+3)+(2-7)i" },
            { text: "Sederhanakan kedua komponen.", math: "-2-5i" },
          ],
          answerMath: "-2-5i",
          conclusion: "Jumlahnya −2−5i. Tanda negatif pada koefisien i tetap ikut dihitung.",
        },
        {
          title: "Menentukan dua parameter",
          prompt: "Tentukan m dan n agar persamaan bilangan kompleks ini benar.",
          questionMath: "(2m-1)+(n+3)i+(m+4)+(2n-5)i=12+10i",
          steps: [
            { text: "Gabungkan komponen real dan koefisien i di ruas kiri.", math: "(3m+3)+(3n-2)i=12+10i" },
            { text: "Samakan bagian real pada kedua ruas.", math: "3m+3=12\\quad\\Rightarrow\\quad m=3" },
            { text: "Samakan koefisien i pada kedua ruas.", math: "3n-2=10\\quad\\Rightarrow\\quad n=4" },
          ],
          answerMath: "m=3,\\quad n=4",
          conclusion: "Nilai m=3 dan n=4 membuat kedua komponen bilangan kompleks sama.",
        },
      ],
    },
    {
      title: "Pengurangan Bilangan Kompleks",
      summary:
        "Kurangkan bagian real dan koefisien i secara berpasangan. Saat ada tanda kurung, sebarkan tanda minus ke setiap suku di dalamnya.",
      examples: [
        {
          title: "Mengurangkan komponen sejenis",
          prompt: "Tentukan selisih bilangan kompleks berikut.",
          questionMath: "(7+4i)-(2+i)",
          steps: [
            { text: "Kurangkan bagian real dan suku imajiner secara berpasangan.", math: "(7-2)+(4-1)i" },
            { text: "Sederhanakan hasilnya.", math: "5+3i" },
          ],
          answerMath: "5+3i",
          conclusion: "Selisihnya adalah 5+3i.",
        },
        {
          title: "Mengurangi bilangan bertanda negatif",
          prompt: "Hati-hati saat mengurangkan koefisien negatif.",
          questionMath: "(-3-5i)-(4-2i)",
          steps: [
            { text: "Sebarkan tanda pengurangan ke kedua suku dalam kurung.", math: "-3-5i-4+2i" },
            { text: "Gabungkan bagian real dan suku imajiner.", math: "(-3-4)+(-5+2)i" },
          ],
          answerMath: "-7-3i",
          conclusion: "Hasilnya −7−3i. Mengurangkan −2i sama dengan menambahkan 2i.",
        },
        {
          title: "Mencari nilai variabel dari selisih",
          prompt: "Jika hasil pengurangan berikut 9−10i, tentukan x.",
          questionMath: "(2x+5)+(3-x)i-\\left[(x-1)+(2x+4)i\\right]=9-10i",
          steps: [
            { text: "Sebarkan tanda minus, lalu kelompokkan kedua komponen.", math: "(x+6)+(-3x-1)i=9-10i" },
            { text: "Samakan bagian real dan selesaikan.", math: "x+6=9\\quad\\Rightarrow\\quad x=3" },
            { text: "Periksa koefisien i dengan nilai x tersebut.", math: "-3(3)-1=-10" },
          ],
          answerMath: "x=3",
          conclusion: "Nilai x=3 memenuhi komponen real dan imajiner sekaligus.",
        },
      ],
    },
    {
      title: "Perkalian Bilangan Kompleks",
      summary:
        "Kalikan setiap suku seperti perkalian aljabar biasa. Gabungkan suku real dengan real dan suku i dengan i, lalu ubah i² menjadi −1.",
      examples: [
        {
          title: "Perkalian dasar",
          prompt: "Kalikan pasangan bilangan kompleks ini.",
          questionMath: "(2+i)(3+2i)",
          steps: [
            { text: "Gunakan sifat distributif untuk mengalikan setiap suku.", math: "6+4i+3i+2i^2" },
            { text: "Ganti i² dengan −1, lalu gabungkan suku sejenis.", math: "6+7i-2=4+7i" },
          ],
          answerMath: "4+7i",
          conclusion: "Hasilnya 4+7i. Perhatikan bahwa suku 2i² menyumbang −2 pada bagian real.",
        },
        {
          title: "Perkalian dengan koefisien negatif",
          prompt: "Kembangkan hasil kali berikut dan sederhanakan.",
          questionMath: "(-1+3i)(2-4i)",
          steps: [
            { text: "Kalikan setiap pasangan suku.", math: "-2+4i+6i-12i^2" },
            { text: "Ubah −12i² menjadi 12 karena i²=−1.", math: "-2+10i+12" },
            { text: "Gabungkan bagian real.", math: "10+10i" },
          ],
          answerMath: "10+10i",
          conclusion: "Hasil akhirnya 10+10i. Dua tanda negatif pada −12i² menghasilkan bagian real positif.",
        },
        {
          title: "Mengalikan dan memeriksa komponen",
          prompt: "Hitung hasil kali ini dengan mengelompokkan suku real dan imajiner.",
          questionMath: "(3-2i)(-4+5i)",
          steps: [
            { text: "Kembangkan menggunakan sifat distributif.", math: "-12+15i+8i-10i^2" },
            { text: "Gunakan i²=−1, sehingga suku −10i² menjadi 10.", math: "-12+23i+10" },
            { text: "Gabungkan bagian real dan bagian imajiner.", math: "-2+23i" },
          ],
          answerMath: "-2+23i",
          conclusion: "Hasilnya −2+23i: bagian realnya −2 dan koefisien imajinernya 23.",
        },
      ],
    },
  ],
} satisfies {
  title: string;
  eyebrow: string;
  intro: string;
  back: string;
  overviewTitle: string;
  overview: string;
  additionTitle: string;
  subtractionTitle: string;
  multiplicationTitle: string;
  additionSummary: string;
  subtractionSummary: string;
  multiplicationSummary: string;
  formulaLabel: string;
  exampleTitle: string;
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
  secondNumber: string;
  realCoefficient: string;
  imaginaryCoefficient: string;
  additionButton: string;
  subtractionButton: string;
  multiplicationButton: string;
  resultLabel: string;
  graphLegendFirst: string;
  graphLegendSecond: string;
  graphLegendResult: string;
  reset: string;
  tipTitle: string;
  tip: string;
  outroTitle: string;
  outro: string;
  sections: SectionCopy[];
};

type LessonCopy = typeof id;

const en: LessonCopy = {
  title: "Complex Number Operations",
  eyebrow: "COMPLEX NUMBERS · MATHEMATICS SPECIALIZATION · HIGH SCHOOL ANIMATED BOOK",
  intro:
    "When two complex numbers meet, their real and imaginary parts follow tidy rules. Let’s add, subtract, and multiply them carefully—and have fun along the way!",
  back: "Back to Complex Numbers",
  overviewTitle: "Operation Map",
  overview:
    "Recall the standard form z=a+bi. For addition and subtraction, pair real parts with real parts and coefficients of i with coefficients of i. For multiplication, use the distributive property and replace i² with −1.",
  additionTitle: "1. Addition",
  subtractionTitle: "2. Subtraction",
  multiplicationTitle: "3. Multiplication",
  additionSummary:
    "Add the real parts separately, then add the coefficients of i. Do not combine a real term with an imaginary term: they belong to different components.",
  subtractionSummary:
    "Subtract real parts and coefficients of i in matching pairs. If there are parentheses, distribute the minus sign to every term inside them.",
  multiplicationSummary:
    "Multiply each term using the distributive property. Then combine like terms and use i²=−1 to return the result to the form a+bi.",
  formulaLabel: "Core rule",
  exampleTitle: "Examples and Solutions",
  questionLabel: "Question",
  solutionLabel: "Step-by-step solution",
  answerLabel: "Answer",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  visualTitle: "Complex Operations Lab",
  visualIntro:
    "Choose an operation, then change the coefficients of both numbers. The colored vectors show z₁, z₂ (or −z₂ for subtraction), and the result on the complex plane.",
  chartAria:
    "Interactive complex-plane diagram showing two complex numbers and the result of their operation.",
  realAxis: "Real axis",
  imaginaryAxis: "Imaginary axis",
  firstNumber: "First number",
  secondNumber: "Second number",
  realCoefficient: "Real coefficient",
  imaginaryCoefficient: "Coefficient of i",
  additionButton: "Add",
  subtractionButton: "Subtract",
  multiplicationButton: "Multiply",
  resultLabel: "Operation result",
  graphLegendFirst: "z₁",
  graphLegendSecond: "z₂ / −z₂",
  graphLegendResult: "Result",
  reset: "Reset",
  tipTitle: "Quick tip",
  tip:
    "For addition and subtraction, write the real terms and i-terms in separate groups first. For multiplication, circle every i² term—that is where a minus sign is easy to miss!",
  outroTitle: "You’re getting the hang of it!",
  outro:
    "Change the numbers in the Complex Operations Lab and compare the diagram with your calculation. Next, we’ll use conjugates to divide complex numbers.",
  sections: [
    {
      title: "Adding Complex Numbers",
      summary:
        "Add the real parts separately, then add the coefficients of i. Do not combine a real term with an imaginary term: they belong to different components.",
      examples: [
        {
          title: "Combining both components",
          prompt: "Find the sum of these two complex numbers.",
          questionMath: "(2+3i)+(4+i)",
          steps: [
            { text: "Group the real parts and the terms containing i.", math: "(2+4)+(3i+i)" },
            { text: "Add each group.", math: "6+4i" },
          ],
          answerMath: "6+4i",
          conclusion: "The result is 6+4i. Its real part is 6 and its imaginary coefficient is 4.",
        },
        {
          title: "Adding numbers with different signs",
          prompt: "Find the sum, taking care with the negative signs.",
          questionMath: "(-5+2i)+(3-7i)",
          steps: [
            { text: "Combine the real numbers, then the coefficients of i.", math: "(-5+3)+(2-7)i" },
            { text: "Simplify both components.", math: "-2-5i" },
          ],
          answerMath: "-2-5i",
          conclusion: "The sum is −2−5i. Keep the negative sign when combining the coefficients of i.",
        },
        {
          title: "Finding two parameters",
          prompt: "Find m and n so that this complex-number equation is true.",
          questionMath: "(2m-1)+(n+3)i+(m+4)+(2n-5)i=12+10i",
          steps: [
            { text: "Combine the real components and the coefficients of i on the left.", math: "(3m+3)+(3n-2)i=12+10i" },
            { text: "Match the real parts and solve.", math: "3m+3=12\\quad\\Rightarrow\\quad m=3" },
            { text: "Match the coefficients of i and solve.", math: "3n-2=10\\quad\\Rightarrow\\quad n=4" },
          ],
          answerMath: "m=3,\\quad n=4",
          conclusion: "The values m=3 and n=4 make both components of the complex numbers equal.",
        },
      ],
    },
    {
      title: "Subtracting Complex Numbers",
      summary:
        "Subtract real parts and coefficients of i in matching pairs. If there are parentheses, distribute the minus sign to every term inside them.",
      examples: [
        {
          title: "Subtracting like components",
          prompt: "Find the difference between these complex numbers.",
          questionMath: "(7+4i)-(2+i)",
          steps: [
            { text: "Subtract the real parts and imaginary terms in matching pairs.", math: "(7-2)+(4-1)i" },
            { text: "Simplify the result.", math: "5+3i" },
          ],
          answerMath: "5+3i",
          conclusion: "The difference is 5+3i.",
        },
        {
          title: "Subtracting a number with negative terms",
          prompt: "Be careful when subtracting a negative coefficient.",
          questionMath: "(-3-5i)-(4-2i)",
          steps: [
            { text: "Distribute the subtraction sign to both terms in the parentheses.", math: "-3-5i-4+2i" },
            { text: "Combine the real parts and imaginary terms.", math: "(-3-4)+(-5+2)i" },
          ],
          answerMath: "-7-3i",
          conclusion: "The result is −7−3i. Subtracting −2i is the same as adding 2i.",
        },
        {
          title: "Finding a variable from a difference",
          prompt: "If the following difference is 9−10i, find x.",
          questionMath: "(2x+5)+(3-x)i-\\left[(x-1)+(2x+4)i\\right]=9-10i",
          steps: [
            { text: "Distribute the minus sign, then group both components.", math: "(x+6)+(-3x-1)i=9-10i" },
            { text: "Match the real parts and solve.", math: "x+6=9\\quad\\Rightarrow\\quad x=3" },
            { text: "Check the coefficient of i using this value of x.", math: "-3(3)-1=-10" },
          ],
          answerMath: "x=3",
          conclusion: "The value x=3 satisfies both the real and imaginary components.",
        },
      ],
    },
    {
      title: "Multiplying Complex Numbers",
      summary:
        "Multiply each term as in ordinary algebra. Combine real terms with real terms and i-terms with i-terms, then replace i² with −1.",
      examples: [
        {
          title: "A first product",
          prompt: "Multiply this pair of complex numbers.",
          questionMath: "(2+i)(3+2i)",
          steps: [
            { text: "Use the distributive property to multiply each term.", math: "6+4i+3i+2i^2" },
            { text: "Replace i² with −1, then combine like terms.", math: "6+7i-2=4+7i" },
          ],
          answerMath: "4+7i",
          conclusion: "The result is 4+7i. Notice that 2i² contributes −2 to the real part.",
        },
        {
          title: "Multiplying with negative coefficients",
          prompt: "Expand this product and simplify.",
          questionMath: "(-1+3i)(2-4i)",
          steps: [
            { text: "Multiply every pair of terms.", math: "-2+4i+6i-12i^2" },
            { text: "Replace i² with −1, so −12i² becomes 12.", math: "-2+10i+12" },
            { text: "Combine the real parts.", math: "10+10i" },
          ],
          answerMath: "10+10i",
          conclusion: "The result is 10+10i. The two negative signs in −12i² make a positive real term.",
        },
        {
          title: "Multiplying and checking components",
          prompt: "Find this product by grouping its real and imaginary terms.",
          questionMath: "(3-2i)(-4+5i)",
          steps: [
            { text: "Expand using the distributive property.", math: "-12+15i+8i-10i^2" },
            { text: "Use i²=−1, so −10i² becomes 10.", math: "-12+23i+10" },
            { text: "Combine the real and imaginary parts.", math: "-2+23i" },
          ],
          answerMath: "-2+23i",
          conclusion: "The result is −2+23i: its real part is −2 and its imaginary coefficient is 23.",
        },
      ],
    },
  ],
};

const msMY: LessonCopy = {
  title: "Operasi Algebra Nombor Kompleks",
  eyebrow: "NOMBOR KOMPLEKS · PENGKHUSUSAN MATEMATIK · BUKU ANIMASI SEKOLAH MENENGAH",
  intro:
    "Apabila dua nombor kompleks bertemu, bahagian nyata dan imajinernya boleh diolah mengikut peraturan yang kemas. Jom tambah, tolak dan darab dengan teliti sambil belajar dengan ceria!",
  back: "Kembali ke Nombor Kompleks",
  overviewTitle: "Peta Operasi",
  overview:
    "Ingat bentuk piawai z=a+bi. Untuk penambahan dan penolakan, padankan bahagian nyata dengan bahagian nyata serta pekali i dengan pekali i. Untuk pendaraban, gunakan hukum taburan dan gantikan i² dengan −1.",
  additionTitle: "1. Penambahan",
  subtractionTitle: "2. Penolakan",
  multiplicationTitle: "3. Pendaraban",
  additionSummary:
    "Tambah bahagian nyata secara berasingan, kemudian tambah pekali i. Jangan gabungkan sebutan nyata dengan sebutan imajiner kerana kedua-duanya ialah komponen yang berlainan.",
  subtractionSummary:
    "Tolak bahagian nyata dan pekali i secara berpasangan. Jika ada kurungan, edarkan tanda tolak kepada setiap sebutan di dalamnya.",
  multiplicationSummary:
    "Darabkan setiap sebutan menggunakan hukum taburan. Kemudian gabungkan sebutan sejenis dan gunakan i²=−1 supaya jawapan kembali kepada bentuk a+bi.",
  formulaLabel: "Peraturan utama",
  exampleTitle: "Contoh dan Penyelesaian",
  questionLabel: "Soalan",
  solutionLabel: "Penyelesaian langkah demi langkah",
  answerLabel: "Jawapan",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  visualTitle: "Makmal Operasi Kompleks",
  visualIntro:
    "Pilih operasi, kemudian ubah pekali bagi kedua-dua nombor. Vektor berwarna menunjukkan z₁, z₂ (atau −z₂ untuk penolakan), serta hasilnya pada satah kompleks.",
  chartAria:
    "Rajah satah kompleks interaktif yang menunjukkan dua nombor kompleks dan hasil operasinya.",
  realAxis: "Paksi nyata",
  imaginaryAxis: "Paksi imajiner",
  firstNumber: "Nombor pertama",
  secondNumber: "Nombor kedua",
  realCoefficient: "Pekali nyata",
  imaginaryCoefficient: "Pekali i",
  additionButton: "Tambah",
  subtractionButton: "Tolak",
  multiplicationButton: "Darab",
  resultLabel: "Hasil operasi",
  graphLegendFirst: "z₁",
  graphLegendSecond: "z₂ / −z₂",
  graphLegendResult: "Hasil",
  reset: "Tetapkan semula",
  tipTitle: "Petua pantas",
  tip:
    "Untuk penambahan dan penolakan, tulis dahulu kumpulan sebutan nyata dan sebutan i secara berasingan. Untuk pendaraban, tandakan setiap sebutan i²—tanda negatif mudah terlepas di situ!",
  outroTitle: "Operasi semakin lancar!",
  outro:
    "Cuba ubah nombor di Makmal Operasi Kompleks dan padankan rajah dengan pengiraan anda. Seterusnya, kita akan menggunakan konjugat untuk membahagi nombor kompleks.",
  sections: [
    {
      title: "Menambah Nombor Kompleks",
      summary:
        "Tambah bahagian nyata secara berasingan, kemudian tambah pekali i. Jangan gabungkan sebutan nyata dengan sebutan imajiner kerana kedua-duanya ialah komponen yang berlainan.",
      examples: [
        {
          title: "Menggabungkan dua komponen",
          prompt: "Cari hasil tambah dua nombor kompleks berikut.",
          questionMath: "(2+3i)+(4+i)",
          steps: [
            { text: "Kumpulkan bahagian nyata dan sebutan yang mengandungi i.", math: "(2+4)+(3i+i)" },
            { text: "Tambah setiap kumpulan.", math: "6+4i" },
          ],
          answerMath: "6+4i",
          conclusion: "Hasilnya ialah 6+4i. Bahagian nyatanya 6 dan pekali imajinernya 4.",
        },
        {
          title: "Menambah nombor dengan tanda berlainan",
          prompt: "Cari hasil tambah ini dengan teliti pada tanda negatif.",
          questionMath: "(-5+2i)+(3-7i)",
          steps: [
            { text: "Gabungkan nombor nyata, kemudian pekali i.", math: "(-5+3)+(2-7)i" },
            { text: "Ringkaskan kedua-dua komponen.", math: "-2-5i" },
          ],
          answerMath: "-2-5i",
          conclusion: "Jumlahnya −2−5i. Kekalkan tanda negatif ketika menggabungkan pekali i.",
        },
        {
          title: "Menentukan dua parameter",
          prompt: "Cari m dan n supaya persamaan nombor kompleks ini benar.",
          questionMath: "(2m-1)+(n+3)i+(m+4)+(2n-5)i=12+10i",
          steps: [
            { text: "Gabungkan komponen nyata dan pekali i di sebelah kiri.", math: "(3m+3)+(3n-2)i=12+10i" },
            { text: "Padankan bahagian nyata dan selesaikan.", math: "3m+3=12\\quad\\Rightarrow\\quad m=3" },
            { text: "Padankan pekali i dan selesaikan.", math: "3n-2=10\\quad\\Rightarrow\\quad n=4" },
          ],
          answerMath: "m=3,\\quad n=4",
          conclusion: "Nilai m=3 dan n=4 menjadikan kedua-dua komponen nombor kompleks sama.",
        },
      ],
    },
    {
      title: "Menolak Nombor Kompleks",
      summary:
        "Tolak bahagian nyata dan pekali i secara berpasangan. Jika ada kurungan, edarkan tanda tolak kepada setiap sebutan di dalamnya.",
      examples: [
        {
          title: "Menolak komponen sejenis",
          prompt: "Cari beza antara nombor kompleks berikut.",
          questionMath: "(7+4i)-(2+i)",
          steps: [
            { text: "Tolak bahagian nyata dan sebutan imajiner secara berpasangan.", math: "(7-2)+(4-1)i" },
            { text: "Ringkaskan hasilnya.", math: "5+3i" },
          ],
          answerMath: "5+3i",
          conclusion: "Bezanya ialah 5+3i.",
        },
        {
          title: "Menolak nombor dengan sebutan negatif",
          prompt: "Berhati-hati apabila menolak pekali negatif.",
          questionMath: "(-3-5i)-(4-2i)",
          steps: [
            { text: "Edarkan tanda penolakan kepada kedua-dua sebutan dalam kurungan.", math: "-3-5i-4+2i" },
            { text: "Gabungkan bahagian nyata dan sebutan imajiner.", math: "(-3-4)+(-5+2)i" },
          ],
          answerMath: "-7-3i",
          conclusion: "Hasilnya −7−3i. Menolak −2i sama seperti menambah 2i.",
        },
        {
          title: "Mencari pemboleh ubah daripada beza",
          prompt: "Jika hasil penolakan berikut ialah 9−10i, cari x.",
          questionMath: "(2x+5)+(3-x)i-\\left[(x-1)+(2x+4)i\\right]=9-10i",
          steps: [
            { text: "Edarkan tanda tolak, kemudian kumpulkan kedua-dua komponen.", math: "(x+6)+(-3x-1)i=9-10i" },
            { text: "Padankan bahagian nyata dan selesaikan.", math: "x+6=9\\quad\\Rightarrow\\quad x=3" },
            { text: "Semak pekali i menggunakan nilai x ini.", math: "-3(3)-1=-10" },
          ],
          answerMath: "x=3",
          conclusion: "Nilai x=3 memenuhi kedua-dua komponen nyata dan imajiner.",
        },
      ],
    },
    {
      title: "Mendarab Nombor Kompleks",
      summary:
        "Darabkan setiap sebutan seperti dalam algebra biasa. Gabungkan sebutan nyata dengan sebutan nyata dan sebutan i dengan sebutan i, kemudian gantikan i² dengan −1.",
      examples: [
        {
          title: "Hasil darab pertama",
          prompt: "Darabkan pasangan nombor kompleks ini.",
          questionMath: "(2+i)(3+2i)",
          steps: [
            { text: "Gunakan hukum taburan untuk mendarabkan setiap sebutan.", math: "6+4i+3i+2i^2" },
            { text: "Gantikan i² dengan −1, kemudian gabungkan sebutan sejenis.", math: "6+7i-2=4+7i" },
          ],
          answerMath: "4+7i",
          conclusion: "Hasilnya 4+7i. Perhatikan bahawa 2i² menyumbang −2 kepada bahagian nyata.",
        },
        {
          title: "Pendaraban dengan pekali negatif",
          prompt: "Kembangkan hasil darab ini dan ringkaskan.",
          questionMath: "(-1+3i)(2-4i)",
          steps: [
            { text: "Darabkan setiap pasangan sebutan.", math: "-2+4i+6i-12i^2" },
            { text: "Gantikan i² dengan −1, maka −12i² menjadi 12.", math: "-2+10i+12" },
            { text: "Gabungkan bahagian nyata.", math: "10+10i" },
          ],
          answerMath: "10+10i",
          conclusion: "Hasilnya 10+10i. Dua tanda negatif dalam −12i² menghasilkan sebutan nyata positif.",
        },
        {
          title: "Mendarab dan menyemak komponen",
          prompt: "Cari hasil darab ini dengan mengumpulkan sebutan nyata dan imajiner.",
          questionMath: "(3-2i)(-4+5i)",
          steps: [
            { text: "Kembangkan menggunakan hukum taburan.", math: "-12+15i+8i-10i^2" },
            { text: "Gunakan i²=−1, maka −10i² menjadi 10.", math: "-12+23i+10" },
            { text: "Gabungkan bahagian nyata dan imajiner.", math: "-2+23i" },
          ],
          answerMath: "-2+23i",
          conclusion: "Hasilnya −2+23i: bahagian nyatanya −2 dan pekali imajinernya 23.",
        },
      ],
    },
  ],
};

const ja: LessonCopy = {
  title: "複素数の代数演算",
  eyebrow: "複素数 · 数学発展 · 高校アニメーション教材",
  intro:
    "二つの複素数を計算するときは、実部と虚部の係数をそれぞれ決まった方法で扱います。足し算、引き算、掛け算を、楽しく丁寧に練習しましょう！",
  back: "複素数に戻る",
  overviewTitle: "演算のポイント",
  overview:
    "標準形 z=a+bi を確認しましょう。加法と減法では実部どうし、i の係数どうしを計算します。乗法では分配法則を使い、i² を −1 に置き換えます。",
  additionTitle: "1. 加法",
  subtractionTitle: "2. 減法",
  multiplicationTitle: "3. 乗法",
  additionSummary:
    "実部どうしを計算し、次に i の係数どうしを計算します。実数の項と虚数の項は別の成分なので、まとめてはいけません。",
  subtractionSummary:
    "実部どうし、i の係数どうしをそれぞれ引きます。括弧があるときは、マイナスの符号を括弧内の各項に分配します。",
  multiplicationSummary:
    "分配法則で各項を掛け合わせます。同類項をまとめ、i²=−1 を使って a+bi の形に整理します。",
  formulaLabel: "基本ルール",
  exampleTitle: "例題と解説",
  questionLabel: "問題",
  solutionLabel: "手順を追った解説",
  answerLabel: "答え",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  visualTitle: "複素数演算ラボ",
  visualIntro:
    "演算を選び、二つの複素数の係数を変えてみましょう。色付きのベクトルで z₁、z₂（減法では −z₂）、そして結果を複素平面上で確認できます。",
  chartAria: "二つの複素数と演算結果を表示する、操作可能な複素平面の図。",
  realAxis: "実軸",
  imaginaryAxis: "虚軸",
  firstNumber: "1つ目の数",
  secondNumber: "2つ目の数",
  realCoefficient: "実部の係数",
  imaginaryCoefficient: "i の係数",
  additionButton: "足す",
  subtractionButton: "引く",
  multiplicationButton: "掛ける",
  resultLabel: "演算結果",
  graphLegendFirst: "z₁",
  graphLegendSecond: "z₂ / −z₂",
  graphLegendResult: "結果",
  reset: "リセット",
  tipTitle: "計算のコツ",
  tip:
    "加法と減法では、まず実数の項と i の項を別々に書き出しましょう。乗法では i² の項に印を付けると、マイナスの符号を見落としにくくなります。",
  outroTitle: "演算に慣れてきましたね！",
  outro:
    "複素数演算ラボの数を変えて、図と計算結果を比べてみましょう。次は共役複素数を使った割り算を学びます。",
  sections: [
    {
      title: "複素数の加法",
      summary:
        "実部どうしを計算し、次に i の係数どうしを計算します。実数の項と虚数の項は別の成分なので、まとめてはいけません。",
      examples: [
        {
          title: "二つの成分をまとめる",
          prompt: "次の二つの複素数の和を求めましょう。",
          questionMath: "(2+3i)+(4+i)",
          steps: [
            { text: "実部と i を含む項をそれぞれまとめます。", math: "(2+4)+(3i+i)" },
            { text: "各グループを計算します。", math: "6+4i" },
          ],
          answerMath: "6+4i",
          conclusion: "答えは 6+4i です。実部は 6、虚部の係数は 4 です。",
        },
        {
          title: "符号の異なる数の加法",
          prompt: "負の符号に気を付けて和を求めましょう。",
          questionMath: "(-5+2i)+(3-7i)",
          steps: [
            { text: "実数部分をまとめ、次に i の係数をまとめます。", math: "(-5+3)+(2-7)i" },
            { text: "二つの成分をそれぞれ整理します。", math: "-2-5i" },
          ],
          answerMath: "-2-5i",
          conclusion: "和は −2−5i です。i の係数を計算するときも負の符号を保ちます。",
        },
        {
          title: "二つのパラメーターを求める",
          prompt: "次の複素数の等式が成り立つように、m と n を求めましょう。",
          questionMath: "(2m-1)+(n+3)i+(m+4)+(2n-5)i=12+10i",
          steps: [
            { text: "左辺の実部と i の係数をまとめます。", math: "(3m+3)+(3n-2)i=12+10i" },
            { text: "実部を等しくして解きます。", math: "3m+3=12\\quad\\Rightarrow\\quad m=3" },
            { text: "i の係数を等しくして解きます。", math: "3n-2=10\\quad\\Rightarrow\\quad n=4" },
          ],
          answerMath: "m=3,\\quad n=4",
          conclusion: "m=3、n=4 のとき、複素数の両方の成分が一致します。",
        },
      ],
    },
    {
      title: "複素数の減法",
      summary:
        "実部どうし、i の係数どうしをそれぞれ引きます。括弧があるときは、マイナスの符号を括弧内の各項に分配します。",
      examples: [
        {
          title: "同じ成分どうしを引く",
          prompt: "次の複素数の差を求めましょう。",
          questionMath: "(7+4i)-(2+i)",
          steps: [
            { text: "実部と虚数項をそれぞれ引きます。", math: "(7-2)+(4-1)i" },
            { text: "計算結果を整理します。", math: "5+3i" },
          ],
          answerMath: "5+3i",
          conclusion: "差は 5+3i です。",
        },
        {
          title: "負の項を含む数の減法",
          prompt: "負の係数を引くときに注意しましょう。",
          questionMath: "(-3-5i)-(4-2i)",
          steps: [
            { text: "括弧内の二つの項にマイナスを分配します。", math: "-3-5i-4+2i" },
            { text: "実部と虚数項をまとめます。", math: "(-3-4)+(-5+2)i" },
          ],
          answerMath: "-7-3i",
          conclusion: "答えは −7−3i です。−2i を引くことは 2i を足すことと同じです。",
        },
        {
          title: "差から変数を求める",
          prompt: "次の差が 9−10i になるとき、x を求めましょう。",
          questionMath: "(2x+5)+(3-x)i-\\left[(x-1)+(2x+4)i\\right]=9-10i",
          steps: [
            { text: "マイナスを分配し、二つの成分をまとめます。", math: "(x+6)+(-3x-1)i=9-10i" },
            { text: "実部を等しくして解きます。", math: "x+6=9\\quad\\Rightarrow\\quad x=3" },
            { text: "この x を i の係数に代入して確かめます。", math: "-3(3)-1=-10" },
          ],
          answerMath: "x=3",
          conclusion: "x=3 は実部と虚部の両方の条件を満たします。",
        },
      ],
    },
    {
      title: "複素数の乗法",
      summary:
        "通常の代数と同じように各項を掛けます。実数項と i の項をまとめ、最後に i² を −1 に置き換えます。",
      examples: [
        {
          title: "基本の積",
          prompt: "次の複素数の積を求めましょう。",
          questionMath: "(2+i)(3+2i)",
          steps: [
            { text: "分配法則で各項を掛けます。", math: "6+4i+3i+2i^2" },
            { text: "i² を −1 に置き換え、同類項をまとめます。", math: "6+7i-2=4+7i" },
          ],
          answerMath: "4+7i",
          conclusion: "答えは 4+7i です。2i² が実部に −2 を加える点に注意しましょう。",
        },
        {
          title: "負の係数を含む乗法",
          prompt: "次の積を展開して整理しましょう。",
          questionMath: "(-1+3i)(2-4i)",
          steps: [
            { text: "各項の組み合わせを掛けます。", math: "-2+4i+6i-12i^2" },
            { text: "i²=−1 より、−12i² は 12 になります。", math: "-2+10i+12" },
            { text: "実部をまとめます。", math: "10+10i" },
          ],
          answerMath: "10+10i",
          conclusion: "答えは 10+10i です。−12i² では二つの負号から正の実数項が生まれます。",
        },
        {
          title: "積を計算して成分を確認する",
          prompt: "実数項と虚数項をまとめながら、次の積を求めましょう。",
          questionMath: "(3-2i)(-4+5i)",
          steps: [
            { text: "分配法則で展開します。", math: "-12+15i+8i-10i^2" },
            { text: "i²=−1 より、−10i² は 10 になります。", math: "-12+23i+10" },
            { text: "実部と虚部をまとめます。", math: "-2+23i" },
          ],
          answerMath: "-2+23i",
          conclusion: "答えは −2+23i です。実部は −2、虚部の係数は 23 です。",
        },
      ],
    },
  ],
};

const zhCN: LessonCopy = {
  title: "复数的代数运算",
  eyebrow: "复数 · 数学拓展 · 高中动画教材",
  intro:
    "两个复数相遇时，实部和虚部系数都有清晰的运算方法。让我们一起练习加法、减法和乘法，细心计算，也快乐学习！",
  back: "返回复数专题",
  overviewTitle: "运算导航",
  overview:
    "先回忆标准形式 z=a+bi。加法和减法中，实部与实部配对，i 的系数与 i 的系数配对。乘法使用分配律，并把 i² 替换为 −1。",
  additionTitle: "1. 加法",
  subtractionTitle: "2. 减法",
  multiplicationTitle: "3. 乘法",
  additionSummary:
    "分别相加实部，再相加 i 的系数。实数项和虚数项属于不同的部分，不能合并在一起。",
  subtractionSummary:
    "分别相减实部和 i 的系数。如果有括号，要把负号分配给括号里的每一项。",
  multiplicationSummary:
    "用分配律逐项相乘，再合并同类项，并利用 i²=−1 把结果整理成 a+bi 的形式。",
  formulaLabel: "核心规则",
  exampleTitle: "例题与解析",
  questionLabel: "题目",
  solutionLabel: "逐步解析",
  answerLabel: "答案",
  easyLabel: "简单",
  mediumLabel: "中等",
  hardLabel: "困难",
  visualTitle: "复数运算实验室",
  visualIntro:
    "选择一种运算，再调整两个复数的系数。彩色向量会在复平面上显示 z₁、z₂（减法时显示 −z₂）以及运算结果。",
  chartAria: "显示两个复数及其运算结果的交互式复平面图。",
  realAxis: "实轴",
  imaginaryAxis: "虚轴",
  firstNumber: "第一个复数",
  secondNumber: "第二个复数",
  realCoefficient: "实部系数",
  imaginaryCoefficient: "i 的系数",
  additionButton: "相加",
  subtractionButton: "相减",
  multiplicationButton: "相乘",
  resultLabel: "运算结果",
  graphLegendFirst: "z₁",
  graphLegendSecond: "z₂ / −z₂",
  graphLegendResult: "结果",
  reset: "重置",
  tipTitle: "计算小窍门",
  tip:
    "加减运算时，先把实数项和 i 项分开书写。乘法中可以圈出所有 i² 项，因为这里最容易漏掉负号！",
  outroTitle: "运算越来越熟练啦！",
  outro:
    "试着调整复数运算实验室中的数字，并将图形与计算结果对照。下一课我们会用共轭复数进行除法。",
  sections: [
    {
      title: "复数加法",
      summary:
        "分别相加实部，再相加 i 的系数。实数项和虚数项属于不同的部分，不能合并在一起。",
      examples: [
        {
          title: "合并两个部分",
          prompt: "求下面两个复数的和。",
          questionMath: "(2+3i)+(4+i)",
          steps: [
            { text: "分别归类实部和含 i 的项。", math: "(2+4)+(3i+i)" },
            { text: "计算每一组。", math: "6+4i" },
          ],
          answerMath: "6+4i",
          conclusion: "结果是 6+4i。实部是 6，虚部系数是 4。",
        },
        {
          title: "相加时注意正负号",
          prompt: "计算下面的和，留意负号。",
          questionMath: "(-5+2i)+(3-7i)",
          steps: [
            { text: "先合并实数，再合并 i 的系数。", math: "(-5+3)+(2-7)i" },
            { text: "分别化简两个部分。", math: "-2-5i" },
          ],
          answerMath: "-2-5i",
          conclusion: "和是 −2−5i。合并 i 的系数时要保留负号。",
        },
        {
          title: "求两个参数",
          prompt: "求 m 和 n，使下面的复数等式成立。",
          questionMath: "(2m-1)+(n+3)i+(m+4)+(2n-5)i=12+10i",
          steps: [
            { text: "合并左边的实部和 i 的系数。", math: "(3m+3)+(3n-2)i=12+10i" },
            { text: "令实部相等并求解。", math: "3m+3=12\\quad\\Rightarrow\\quad m=3" },
            { text: "令 i 的系数相等并求解。", math: "3n-2=10\\quad\\Rightarrow\\quad n=4" },
          ],
          answerMath: "m=3,\\quad n=4",
          conclusion: "当 m=3、n=4 时，两个复数的对应部分都相等。",
        },
      ],
    },
    {
      title: "复数减法",
      summary:
        "分别相减实部和 i 的系数。如果有括号，要把负号分配给括号里的每一项。",
      examples: [
        {
          title: "对应部分相减",
          prompt: "求下面两个复数的差。",
          questionMath: "(7+4i)-(2+i)",
          steps: [
            { text: "分别相减实部和虚数项。", math: "(7-2)+(4-1)i" },
            { text: "化简结果。", math: "5+3i" },
          ],
          answerMath: "5+3i",
          conclusion: "差是 5+3i。",
        },
        {
          title: "减去含负项的复数",
          prompt: "减去负系数时要特别小心。",
          questionMath: "(-3-5i)-(4-2i)",
          steps: [
            { text: "把减号分配到括号中的两项。", math: "-3-5i-4+2i" },
            { text: "合并实部和虚数项。", math: "(-3-4)+(-5+2)i" },
          ],
          answerMath: "-7-3i",
          conclusion: "结果是 −7−3i。减去 −2i 等于加上 2i。",
        },
        {
          title: "根据差求变量",
          prompt: "如果下面的差等于 9−10i，求 x。",
          questionMath: "(2x+5)+(3-x)i-\\left[(x-1)+(2x+4)i\\right]=9-10i",
          steps: [
            { text: "分配负号，然后分别合并两部分。", math: "(x+6)+(-3x-1)i=9-10i" },
            { text: "令实部相等并求解。", math: "x+6=9\\quad\\Rightarrow\\quad x=3" },
            { text: "代入该 x 值，检查 i 的系数。", math: "-3(3)-1=-10" },
          ],
          answerMath: "x=3",
          conclusion: "x=3 同时满足实部和虚部的条件。",
        },
      ],
    },
    {
      title: "复数乘法",
      summary:
        "像普通代数一样逐项相乘。合并实数项和 i 项，最后把 i² 替换为 −1。",
      examples: [
        {
          title: "基础乘积",
          prompt: "计算这两个复数的乘积。",
          questionMath: "(2+i)(3+2i)",
          steps: [
            { text: "使用分配律逐项相乘。", math: "6+4i+3i+2i^2" },
            { text: "把 i² 替换为 −1，再合并同类项。", math: "6+7i-2=4+7i" },
          ],
          answerMath: "4+7i",
          conclusion: "结果是 4+7i。注意 2i² 会给实部贡献 −2。",
        },
        {
          title: "含负系数的乘法",
          prompt: "展开并化简下面的乘积。",
          questionMath: "(-1+3i)(2-4i)",
          steps: [
            { text: "逐项相乘。", math: "-2+4i+6i-12i^2" },
            { text: "由 i²=−1，−12i² 变成 12。", math: "-2+10i+12" },
            { text: "合并实部。", math: "10+10i" },
          ],
          answerMath: "10+10i",
          conclusion: "结果是 10+10i。−12i² 中的两个负号让实数项变为正数。",
        },
        {
          title: "计算乘积并检查各部分",
          prompt: "分别整理实数项和虚数项，求下面的乘积。",
          questionMath: "(3-2i)(-4+5i)",
          steps: [
            { text: "利用分配律展开。", math: "-12+15i+8i-10i^2" },
            { text: "由 i²=−1，−10i² 变成 10。", math: "-12+23i+10" },
            { text: "合并实部和虚部。", math: "-2+23i" },
          ],
          answerMath: "-2+23i",
          conclusion: "结果是 −2+23i：实部为 −2，虚部系数为 23。",
        },
      ],
    },
  ],
};

const ru: LessonCopy = {
  title: "Алгебраические операции с комплексными числами",
  eyebrow: "КОМПЛЕКСНЫЕ ЧИСЛА · УГЛУБЛЁННАЯ МАТЕМАТИКА · АНИМИРОВАННЫЙ УЧЕБНИК",
  intro:
    "У сложения, вычитания и умножения комплексных чисел есть понятные правила для действительной и мнимой частей. Давайте разберём их внимательно и с интересом!",
  back: "Назад к комплексным числам",
  overviewTitle: "Карта операций",
  overview:
    "Вспомним стандартную форму z=a+bi. При сложении и вычитании отдельно работаем с действительными частями и коэффициентами при i. При умножении применяем распределительный закон и заменяем i² на −1.",
  additionTitle: "1. Сложение",
  subtractionTitle: "2. Вычитание",
  multiplicationTitle: "3. Умножение",
  additionSummary:
    "Складывайте действительные части отдельно, затем складывайте коэффициенты при i. Действительное и мнимое слагаемые относятся к разным компонентам, поэтому их нельзя объединять.",
  subtractionSummary:
    "Вычитайте действительные части и коэффициенты при i попарно. Если есть скобки, распределите знак минус на каждое слагаемое внутри.",
  multiplicationSummary:
    "Перемножьте каждое слагаемое по распределительному закону. Затем приведите подобные и используйте i²=−1, чтобы записать результат в виде a+bi.",
  formulaLabel: "Основное правило",
  exampleTitle: "Примеры с решениями",
  questionLabel: "Задача",
  solutionLabel: "Решение по шагам",
  answerLabel: "Ответ",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  visualTitle: "Лаборатория операций с комплексными числами",
  visualIntro:
    "Выберите операцию и измените коэффициенты обоих чисел. Цветные векторы показывают z₁, z₂ (или −z₂ при вычитании) и результат на комплексной плоскости.",
  chartAria:
    "Интерактивная диаграмма комплексной плоскости с двумя комплексными числами и результатом операции.",
  realAxis: "Действительная ось",
  imaginaryAxis: "Мнимая ось",
  firstNumber: "Первое число",
  secondNumber: "Второе число",
  realCoefficient: "Действительный коэффициент",
  imaginaryCoefficient: "Коэффициент при i",
  additionButton: "Сложить",
  subtractionButton: "Вычесть",
  multiplicationButton: "Умножить",
  resultLabel: "Результат операции",
  graphLegendFirst: "z₁",
  graphLegendSecond: "z₂ / −z₂",
  graphLegendResult: "Результат",
  reset: "Сбросить",
  tipTitle: "Полезный совет",
  tip:
    "При сложении и вычитании сначала запишите отдельно действительные слагаемые и слагаемые с i. При умножении отметьте все члены с i² — именно здесь легко потерять минус!",
  outroTitle: "Операции уже получаются!",
  outro:
    "Измените числа в лаборатории и сопоставьте диаграмму с вычислениями. В следующем уроке мы будем делить комплексные числа с помощью сопряжения.",
  sections: [
    {
      title: "Сложение комплексных чисел",
      summary:
        "Складывайте действительные части отдельно, затем складывайте коэффициенты при i. Действительное и мнимое слагаемые относятся к разным компонентам, поэтому их нельзя объединять.",
      examples: [
        {
          title: "Сложение двух компонентов",
          prompt: "Найдите сумму двух комплексных чисел.",
          questionMath: "(2+3i)+(4+i)",
          steps: [
            { text: "Сгруппируйте действительные части и слагаемые с i.", math: "(2+4)+(3i+i)" },
            { text: "Вычислите каждую группу.", math: "6+4i" },
          ],
          answerMath: "6+4i",
          conclusion: "Ответ: 6+4i. Действительная часть равна 6, коэффициент мнимой части — 4.",
        },
        {
          title: "Сложение чисел с разными знаками",
          prompt: "Найдите сумму, внимательно следя за знаками.",
          questionMath: "(-5+2i)+(3-7i)",
          steps: [
            { text: "Сложите действительные числа, затем коэффициенты при i.", math: "(-5+3)+(2-7)i" },
            { text: "Упростите обе компоненты.", math: "-2-5i" },
          ],
          answerMath: "-2-5i",
          conclusion: "Сумма равна −2−5i. При сложении коэффициентов при i сохраните знак минус.",
        },
        {
          title: "Нахождение двух параметров",
          prompt: "Найдите m и n, при которых это равенство комплексных чисел верно.",
          questionMath: "(2m-1)+(n+3)i+(m+4)+(2n-5)i=12+10i",
          steps: [
            { text: "Сгруппируйте действительные части и коэффициенты при i слева.", math: "(3m+3)+(3n-2)i=12+10i" },
            { text: "Приравняйте действительные части и решите уравнение.", math: "3m+3=12\\quad\\Rightarrow\\quad m=3" },
            { text: "Приравняйте коэффициенты при i и решите уравнение.", math: "3n-2=10\\quad\\Rightarrow\\quad n=4" },
          ],
          answerMath: "m=3,\\quad n=4",
          conclusion: "При m=3 и n=4 обе компоненты комплексных чисел совпадают.",
        },
      ],
    },
    {
      title: "Вычитание комплексных чисел",
      summary:
        "Вычитайте действительные части и коэффициенты при i попарно. Если есть скобки, распределите знак минус на каждое слагаемое внутри.",
      examples: [
        {
          title: "Вычитание соответствующих компонентов",
          prompt: "Найдите разность комплексных чисел.",
          questionMath: "(7+4i)-(2+i)",
          steps: [
            { text: "Вычтите действительные части и мнимые слагаемые попарно.", math: "(7-2)+(4-1)i" },
            { text: "Упростите результат.", math: "5+3i" },
          ],
          answerMath: "5+3i",
          conclusion: "Разность равна 5+3i.",
        },
        {
          title: "Вычитание числа с отрицательными слагаемыми",
          prompt: "Будьте внимательны при вычитании отрицательного коэффициента.",
          questionMath: "(-3-5i)-(4-2i)",
          steps: [
            { text: "Распределите знак вычитания на оба слагаемых в скобках.", math: "-3-5i-4+2i" },
            { text: "Сгруппируйте действительные и мнимые слагаемые.", math: "(-3-4)+(-5+2)i" },
          ],
          answerMath: "-7-3i",
          conclusion: "Ответ: −7−3i. Вычитание −2i равносильно прибавлению 2i.",
        },
        {
          title: "Нахождение переменной по разности",
          prompt: "Найдите x, если указанная разность равна 9−10i.",
          questionMath: "(2x+5)+(3-x)i-\\left[(x-1)+(2x+4)i\\right]=9-10i",
          steps: [
            { text: "Раскройте скобки, распределив минус, и сгруппируйте компоненты.", math: "(x+6)+(-3x-1)i=9-10i" },
            { text: "Приравняйте действительные части и решите уравнение.", math: "x+6=9\\quad\\Rightarrow\\quad x=3" },
            { text: "Проверьте коэффициент при i с найденным значением x.", math: "-3(3)-1=-10" },
          ],
          answerMath: "x=3",
          conclusion: "Значение x=3 удовлетворяет условиям для обеих частей.",
        },
      ],
    },
    {
      title: "Умножение комплексных чисел",
      summary:
        "Перемножайте слагаемые как в обычной алгебре. Сгруппируйте действительные и мнимые члены, затем замените i² на −1.",
      examples: [
        {
          title: "Первое произведение",
          prompt: "Перемножьте эту пару комплексных чисел.",
          questionMath: "(2+i)(3+2i)",
          steps: [
            { text: "Примените распределительный закон к каждому слагаемому.", math: "6+4i+3i+2i^2" },
            { text: "Замените i² на −1 и приведите подобные слагаемые.", math: "6+7i-2=4+7i" },
          ],
          answerMath: "4+7i",
          conclusion: "Ответ: 4+7i. Обратите внимание: 2i² вносит −2 в действительную часть.",
        },
        {
          title: "Умножение с отрицательными коэффициентами",
          prompt: "Раскройте скобки и упростите произведение.",
          questionMath: "(-1+3i)(2-4i)",
          steps: [
            { text: "Перемножьте каждую пару слагаемых.", math: "-2+4i+6i-12i^2" },
            { text: "Так как i²=−1, выражение −12i² равно 12.", math: "-2+10i+12" },
            { text: "Сложите действительные части.", math: "10+10i" },
          ],
          answerMath: "10+10i",
          conclusion: "Ответ: 10+10i. Два минуса в −12i² дают положительное действительное слагаемое.",
        },
        {
          title: "Умножение и проверка компонентов",
          prompt: "Найдите произведение, отдельно группируя действительные и мнимые члены.",
          questionMath: "(3-2i)(-4+5i)",
          steps: [
            { text: "Раскройте скобки по распределительному закону.", math: "-12+15i+8i-10i^2" },
            { text: "Так как i²=−1, выражение −10i² равно 10.", math: "-12+23i+10" },
            { text: "Сгруппируйте действительную и мнимую части.", math: "-2+23i" },
          ],
          answerMath: "-2+23i",
          conclusion: "Ответ: −2+23i. Действительная часть равна −2, коэффициент мнимой части — 23.",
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

type Operation = "add" | "subtract" | "multiply";
type Coefficients = { a: number; b: number; c: number; d: number };

const sectionFormulas = [
  "z_1+z_2=(a+c)+(b+d)i",
  "z_1-z_2=(a-c)+(b-d)i",
  "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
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

const formatComplex = (real: number, imaginary: number) =>
  `${real}${imaginary < 0 ? "" : "+"}${imaginary}i`;

const OperationExplorer = ({
  copy,
  language,
}: {
  copy: LessonCopy;
  language: Language;
}) => {
  const [operation, setOperation] = useState<Operation>("add");
  const [values, setValues] = useState<Coefficients>({ a: 2, b: 1, c: 1, d: 2 });
  const first = { real: values.a, imaginary: values.b };
  const second = { real: values.c, imaginary: values.d };
  const result =
    operation === "add"
      ? { real: values.a + values.c, imaginary: values.b + values.d }
      : operation === "subtract"
        ? { real: values.a - values.c, imaginary: values.b - values.d }
        : {
            real: values.a * values.c - values.b * values.d,
            imaginary: values.a * values.d + values.b * values.c,
          };
  const graphSecond =
    operation === "subtract"
      ? { real: -second.real, imaginary: -second.imaginary }
      : second;
  const extent = Math.max(
    4,
    Math.abs(first.real),
    Math.abs(first.imaginary),
    Math.abs(graphSecond.real),
    Math.abs(graphSecond.imaginary),
    Math.abs(result.real),
    Math.abs(result.imaginary),
  ) * 1.12;
  const scale = 118 / extent;
  const centerX = 175;
  const centerY = 138;
  const point = (real: number, imaginary: number) => ({
    x: centerX + real * scale,
    y: centerY - imaginary * scale,
  });
  const firstPoint = point(first.real, first.imaginary);
  const secondPoint = point(graphSecond.real, graphSecond.imaginary);
  const resultPoint = point(result.real, result.imaginary);
  const expression = `\\left(${formatComplex(values.a, values.b)}\\right)${
    operation === "add" ? "+" : operation === "subtract" ? "-" : "\\times"
  }\\left(${formatComplex(values.c, values.d)}\\right)`;
  const resultMath = formatComplex(result.real, result.imaginary);

  const updateValue = (key: keyof Coefficients, rawValue: string) => {
    const parsed = Number(rawValue);
    const nextValue = Number.isFinite(parsed)
      ? Math.max(-4, Math.min(4, Math.trunc(parsed)))
      : 0;
    setValues((current) => ({ ...current, [key]: nextValue }));
  };

  const reset = () => {
    setOperation("add");
    setValues({ a: 2, b: 1, c: 1, d: 2 });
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
            <path d="M175 248 V22" stroke="#c4b5fd" strokeWidth="2.5" />
            <path
              d={`M${centerX} ${centerY} L${firstPoint.x} ${firstPoint.y}`}
              stroke="#22d3ee"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d={`M${centerX} ${centerY} L${secondPoint.x} ${secondPoint.y}`}
              stroke="#a78bfa"
              strokeWidth="3"
              strokeDasharray="7 5"
              strokeLinecap="round"
            />
            <path
              d={`M${centerX} ${centerY} L${resultPoint.x} ${resultPoint.y}`}
              stroke="#facc15"
              strokeWidth="4"
              strokeLinecap="round"
              className="transition-all duration-500"
            />
            <circle cx={firstPoint.x} cy={firstPoint.y} r="7" fill="#22d3ee" stroke="#ecfeff" strokeWidth="2" />
            <circle cx={secondPoint.x} cy={secondPoint.y} r="7" fill="#a78bfa" stroke="#f5f3ff" strokeWidth="2" />
            <g className="transition-all duration-500">
              <circle cx={resultPoint.x} cy={resultPoint.y} r="10" fill="#facc15" stroke="#fff7ed" strokeWidth="2" />
              <circle cx={resultPoint.x - 3} cy={resultPoint.y - 2} r="1.4" fill="#713f12" />
              <circle cx={resultPoint.x + 3} cy={resultPoint.y - 2} r="1.4" fill="#713f12" />
              <path d={`M${resultPoint.x - 3} ${resultPoint.y + 2} Q${resultPoint.x} ${resultPoint.y + 5} ${resultPoint.x + 3} ${resultPoint.y + 2}`} fill="none" stroke="#713f12" strokeWidth="1.2" strokeLinecap="round" />
            </g>
            <circle cx={centerX} cy={centerY} r="3.5" fill="#f8fafc" />
            <text x="321" y="129" textAnchor="end" fill="#a5f3fc" fontSize="11" fontWeight="700">
              {copy.realAxis}
            </text>
            <text x="184" y="31" fill="#ddd6fe" fontSize="11" fontWeight="700">
              {copy.imaginaryAxis}
            </text>
            <text x={Math.min(firstPoint.x + 10, 309)} y={Math.max(firstPoint.y - 10, 42)} fill="#a5f3fc" fontSize="12" fontWeight="700">
              z₁
            </text>
            <text x={Math.min(secondPoint.x + 10, 309)} y={Math.min(secondPoint.y + 18, 238)} fill="#ddd6fe" fontSize="12" fontWeight="700">
              {operation === "subtract" ? "−z₂" : "z₂"}
            </text>
            <text x={Math.min(resultPoint.x + 12, 309)} y={Math.max(resultPoint.y - 12, 44)} fill="#fef3c7" fontSize="12" fontWeight="700">
              z₁ {operation === "add" ? "+" : operation === "subtract" ? "−" : "·"} z₂
            </text>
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
            <span className="inline-flex items-center gap-2 text-cyan-100"><span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />{copy.graphLegendFirst}</span>
            <span className="inline-flex items-center gap-2 text-violet-100"><span className="h-2.5 w-2.5 rounded-full bg-violet-400" />{copy.graphLegendSecond}</span>
            <span className="inline-flex items-center gap-2 text-amber-100"><span className="h-2.5 w-2.5 rounded-full bg-amber-300" />{copy.graphLegendResult}</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {([
              ["add", copy.additionButton],
              ["subtract", copy.subtractionButton],
              ["multiply", copy.multiplicationButton],
            ] as const).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={operation === value}
                onClick={() => setOperation(value)}
                className={`rounded-xl px-2 py-2.5 text-xs font-black transition sm:text-sm ${
                  operation === value
                    ? "bg-cyan-300/20 text-cyan-50 ring-1 ring-cyan-200/40"
                    : "bg-slate-950/40 text-slate-300 hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[copy.firstNumber, copy.secondNumber].map((heading, numberIndex) => (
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
            <div className="overflow-x-auto rounded-xl bg-slate-950/40 px-2 py-1 text-center text-amber-50">
              <BlockMath math={localizeFormula(`${expression}=${resultMath}`, language)} />
            </div>
            <p className="mt-2 text-center text-xs text-slate-300">
              {copy.graphLegendFirst}: ({values.a}, {values.b}) · {copy.graphLegendSecond}: ({graphSecond.real}, {graphSecond.imaginary})
            </p>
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
        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{copy.exampleTitle}</span>
      </div>
      <h4 className="text-lg font-black text-white sm:text-xl">{example.title}</h4>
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

const SmaBilanganKompleksOperasiPage = () => {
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
              <path d="M86 72 L127 38 M86 72 L45 40 M86 72 L127 103" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" />
              <circle cx="127" cy="38" r="7" fill="#22d3ee" />
              <circle cx="45" cy="40" r="7" fill="#c4b5fd" />
              <circle cx="127" cy="103" r="9" fill="#facc15" />
              <circle cx="124" cy="101" r="1.5" fill="#713f12" />
              <circle cx="130" cy="101" r="1.5" fill="#713f12" />
              <path d="M124 106 Q127 109 130 106" fill="none" stroke="#713f12" strokeWidth="1.5" />
              <text x="143" y="33" fill="#a5f3fc" fontSize="14" fontWeight="700">z₁</text>
              <text x="23" y="34" fill="#ddd6fe" fontSize="14" fontWeight="700">z₂</text>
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
            <h2 className="font-display text-xl font-black text-violet-100">{copy.overviewTitle}</h2>
          </div>
          <p className="mb-4 text-sm leading-7 text-slate-200">{copy.overview}</p>
          <div className="grid gap-3 md:grid-cols-3">
            {[
              { title: copy.additionTitle, formula: sectionFormulas[0], style: "border-cyan-300/20 bg-cyan-400/10 text-cyan-100" },
              { title: copy.subtractionTitle, formula: sectionFormulas[1], style: "border-violet-300/20 bg-violet-400/10 text-violet-100" },
              { title: copy.multiplicationTitle, formula: sectionFormulas[2], style: "border-amber-300/20 bg-amber-400/10 text-amber-100" },
            ].map(({ title, formula, style }) => (
              <article key={title} className={`rounded-2xl border p-4 ${style}`}>
                <h3 className="mb-2 font-bold">{title}</h3>
                <div className="overflow-x-auto rounded-xl bg-slate-950/40 px-1 py-2 text-center text-white">
                  <BlockMath math={formula} />
                </div>
              </article>
            ))}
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

export default SmaBilanganKompleksOperasiPage;
