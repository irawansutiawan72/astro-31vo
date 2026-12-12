import { useState } from "react";
import { ArrowLeft, BookOpen, RotateCcw, Sparkles } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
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
  formula: string;
  examples: ExampleCopy[];
};

const id = {
  title: "Polinomial Berderajat Lebih Tinggi: Akar Kompleks dan Identitas",
  eyebrow: "BILANGAN KOMPLEKS · PEMINATAN MIPA · BUKU ANIMASI SMA",
  intro:
    "Polinomial berderajat tinggi punya cerita seru: akar-akarnya bisa berupa bilangan kompleks, muncul berpasangan, dan menyimpan pola dari koefisiennya. Yuk, bongkar akar, faktor, dan identitasnya satu per satu!",
  back: "Kembali ke Bilangan Kompleks",
  summaryTitle: "Ringkasan Intisari",
  summary:
    "Polinomial berderajat $n$ memiliki tepat $n$ akar kompleks jika multiplicitas dihitung. Untuk koefisien real, akar nonreal muncul sebagai pasangan konjugat. Jumlah dan hasil kali akar terhubung dengan koefisien melalui rumus Vieta.",
  sections: [
    {
      title: "Akar Kompleks dan Pasangan Konjugat",
      summary:
        "Teorema pasangan konjugat mengatakan: jika polinomial berkoefisien real memiliki akar nonreal $a+bi$, maka $a-bi$ juga akar. Pasangan ini membuat faktor kuadratnya tetap berkoefisien real.",
      formula: "P\\in\\mathbb{R}[x],\\quad P(a+bi)=0\\;\\Longrightarrow\\;P(a-bi)=0",
      examples: [
        {
          title: "Mencari akar kuadrat yang nonreal",
          prompt: "Temukan akar-akar kompleks polinomial berikut.",
          questionMath: "x^2+4x+13=0",
          steps: [
            { text: "Gunakan rumus kuadrat dengan $a=1$, $b=4$, dan $c=13$.", math: "x=\\frac{-4\\pm\\sqrt{4^2-4(1)(13)}}{2}" },
            { text: "Sederhanakan diskriminan yang bernilai negatif.", math: "x=\\frac{-4\\pm\\sqrt{-36}}{2}" },
            { text: "Gunakan $\\sqrt{-36}=6i$ dan sederhanakan.", math: "x=\\frac{-4\\pm6i}{2}=-2\\pm3i" },
          ],
          answerMath: "x\\in\\{-2+3i,-2-3i\\}",
          conclusion: "Koefisiennya real, jadi dua akar nonreal tersebut saling berkonjugat.",
        },
        {
          title: "Memakai satu akar untuk menemukan pasangannya",
          prompt: "Salah satu akar polinomial real ini adalah $2$. Temukan semua akarnya.",
          questionMath: "P(x)=x^3-2x^2+5x-10",
          steps: [
            { text: "Faktorkan polinomial dengan mengelompokkan suku.", math: "x^3-2x^2+5x-10=x^2(x-2)+5(x-2)" },
            { text: "Keluarkan faktor bersama $x-2$.", math: "P(x)=(x-2)(x^2+5)" },
            { text: "Selesaikan faktor kuadrat dan kumpulkan semua akar.", math: "x=2,\\quad x^2=-5\\Rightarrow x=\\pm i\\sqrt{5}" },
          ],
          answerMath: "x\\in\\left\\{2,\\,i\\sqrt{5},\\,-i\\sqrt{5}\\right\\}",
          conclusion: "Akar yang diketahui menghasilkan faktor linear; pasangan imajiner datang dari faktor kuadrat.",
        },
        {
          title: "Menyusun polinomial dari akar konjugat",
          prompt: "Buat polinomial monik berkoefisien real yang berakar $2$, $1+2i$, dan $1-2i$.",
          questionMath: "r_1=2,\\quad r_2=1+2i,\\quad r_3=1-2i",
          steps: [
            { text: "Pasangkan dua akar konjugat menjadi satu faktor kuadrat.", math: "(x-(1+2i))(x-(1-2i))=(x-1)^2+4=x^2-2x+5" },
            { text: "Kalikan dengan faktor untuk akar real $2$.", math: "P(x)=(x-2)(x^2-2x+5)" },
            { text: "Kembangkan hasil kali untuk memperoleh polinomialnya.", math: "P(x)=x^3-4x^2+9x-10" },
          ],
          answerMath: "P(x)=x^3-4x^2+9x-10",
          conclusion: "Memasangkan akar konjugat memastikan setiap koefisien polinomial tetap real.",
        },
      ],
    },
    {
      title: "Teorema Dasar Aljabar dan Multiplicitas Akar",
      summary:
        "Setiap polinomial nonkonstan berderajat $n$ mempunyai tepat $n$ akar kompleks jika akar berulang dihitung sesuai multiplicitasnya. Di atas bilangan kompleks, polinomial dapat diuraikan menjadi faktor-faktor linear.",
      formula: "P(x)=a_n\\prod_{j=1}^{n}(x-r_j),\\quad a_n\\ne0",
      examples: [
        {
          title: "Memfaktorkan polinomial derajat empat",
          prompt: "Faktorkan polinomial ini dan cari semua akar kompleksnya.",
          questionMath: "x^4+4=0",
          steps: [
            { text: "Gunakan identitas Sophie Germain untuk memfaktorkan.", math: "x^4+4=(x^2+2)^2-(2x)^2" },
            { text: "Terapkan selisih dua kuadrat.", math: "x^4+4=(x^2-2x+2)(x^2+2x+2)" },
            { text: "Selesaikan kedua persamaan kuadrat.", math: "x^2-2x+2=0\\Rightarrow x=1\\pm i;\\quad x^2+2x+2=0\\Rightarrow x=-1\\pm i" },
          ],
          answerMath: "x\\in\\{1+i,\\,1-i,\\,-1+i,\\,-1-i\\}",
          conclusion: "Polinomial derajat empat ini memiliki empat akar kompleks.",
        },
        {
          title: "Mengurai polinomial kubik",
          prompt: "Faktorkan polinomial dan nyatakan semua akarnya.",
          questionMath: "P(x)=x^3-3x^2+4x-2",
          steps: [
            { text: "Uji akar sederhana $x=1$ dengan teorema faktor.", math: "P(1)=1-3+4-2=0" },
            { text: "Karena $P(1)=0$, faktor $x-1$ membagi $P(x)$.", math: "P(x)=(x-1)(x^2-2x+2)" },
            { text: "Selesaikan faktor kuadrat.", math: "x^2-2x+2=0\\Rightarrow x=1\\pm i" },
          ],
          answerMath: "x\\in\\{1,\\,1+i,\\,1-i\\}",
          conclusion: "Tiga akar berbeda muncul: satu akar real dan satu pasangan konjugat.",
        },
        {
          title: "Menghitung akar berulang",
          prompt: "Kembangkan polinomial, lalu sebutkan setiap akar beserta multiplicitasnya.",
          questionMath: "P(x)=(x-2)^2(x^2+1)",
          steps: [
            { text: "Kembangkan kuadrat faktor linear dan kalikan dengan $x^2+1$.", math: "P(x)=(x^2-4x+4)(x^2+1)" },
            { text: "Susun suku-suku sejenis.", math: "P(x)=x^4-4x^3+5x^2-4x+4" },
            { text: "Baca akar langsung dari bentuk faktor awal.", math: "r_1=r_2=2,\\quad r_3=i,\\quad r_4=-i" },
          ],
          answerMath: "P(x)=x^4-4x^3+5x^2-4x+4;\\quad 2,2,i,-i",
          conclusion: "Jumlah akar dengan multiplicitas adalah empat, sama dengan derajat polinomial.",
        },
      ],
    },
    {
      title: "Identitas Polinomial dan Rumus Vieta",
      summary:
        "Rumus Vieta menghubungkan koefisien dengan jumlah dan hasil kali akar, tanpa harus mencari setiap akar. Identitas aljabar juga memberi jalan cepat untuk menghitung ekspresi simetris dari akar-akar kompleks.",
      formula:
        "x^3-s_1x^2+s_2x-s_3=0\\;\\Longrightarrow\\;\\sum r_j=s_1,\\quad\\sum_{j<k}r_jr_k=s_2,\\quad\\prod r_j=s_3",
      examples: [
        {
          title: "Jumlah dan hasil kali pasangan akar",
          prompt: "Jika akar-akar $x^2+4x+13=0$ adalah $\\alpha$ dan $\\beta$, tentukan jumlah dan hasil kalinya.",
          questionMath: "x^2+4x+13=0",
          steps: [
            { text: "Cocokkan koefisien dengan bentuk $x^2-(\\alpha+\\beta)x+\\alpha\\beta$.", math: "x^2+4x+13=x^2-(-4)x+13" },
            { text: "Baca jumlah akar dari koefisien $x$.", math: "\\alpha+\\beta=-4" },
            { text: "Baca hasil kali akar dari konstanta.", math: "\\alpha\\beta=13" },
          ],
          answerMath: "\\alpha+\\beta=-4,\\quad\\alpha\\beta=13",
          conclusion: "Relasi Vieta tetap berlaku meskipun kedua akar berupa bilangan kompleks.",
        },
        {
          title: "Menghitung jumlah kuadrat akar kubik",
          prompt: "Akar-akar persamaan kubik adalah $\\alpha$, $\\beta$, dan $\\gamma$. Hitung $\\alpha^2+\\beta^2+\\gamma^2$ tanpa mencari akar satu per satu.",
          questionMath: "x^3-3x^2+4x-2=0",
          steps: [
            { text: "Gunakan Vieta untuk mendapatkan jumlah akar dan jumlah hasil kali berpasangan.", math: "\\alpha+\\beta+\\gamma=3,\\quad\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=4" },
            { text: "Kembangkan kuadrat jumlah akar.", math: "(\\alpha+\\beta+\\gamma)^2=\\alpha^2+\\beta^2+\\gamma^2+2(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)" },
            { text: "Isolasi jumlah kuadrat dan substitusikan nilainya.", math: "\\alpha^2+\\beta^2+\\gamma^2=3^2-2(4)=1" },
          ],
          answerMath: "\\alpha^2+\\beta^2+\\gamma^2=1",
          conclusion: "Identitas kuadrat jumlah membuat kita tidak perlu menyelesaikan persamaan kubiknya.",
        },
        {
          title: "Memakai identitas jumlah kubus",
          prompt: "Untuk $x=1+i$, $y=1-i$, dan $z=-2$, buktikan identitas ini benar dengan menghitung kedua ruas.",
          questionMath: "x^3+y^3+z^3-3xyz=(x+y+z)(x^2+y^2+z^2-xy-yz-zx)",
          steps: [
            { text: "Hitung jumlah ketiga bilangan.", math: "x+y+z=(1+i)+(1-i)-2=0" },
            { text: "Karena faktor pertama di ruas kanan nol, seluruh ruas kanan bernilai nol.", math: "(x+y+z)(x^2+y^2+z^2-xy-yz-zx)=0" },
            { text: "Periksa ruas kiri dengan hasil kali $xyz=-4$.", math: "x^3+y^3+z^3=-12,\\quad -12-3(-4)=0" },
          ],
          answerMath: "x^3+y^3+z^3-3xyz=0",
          conclusion: "Identitas ini berlaku untuk bilangan real maupun kompleks.",
        },
      ],
    },
  ],
  examplesTitle: "Contoh dan Pembahasan",
  questionLabel: "Soal",
  solutionLabel: "Langkah demi langkah",
  answerLabel: "Jawaban",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  formulaLabel: "Rumus inti",
  visualTitle: "Studio Pasangan Akar",
  visualIntro:
    "Geser akar real dan bagian real-imajiner dari pasangan konjugat. Titik akar bergerak di bidang kompleks, sementara koefisien polinomial kubik ikut berubah secara langsung.",
  chartAria: "Diagram Argand interaktif yang menampilkan satu akar real dan sepasang akar kompleks konjugat.",
  realAxis: "Sumbu real",
  imaginaryAxis: "Sumbu imajiner",
  realRootLabel: "Akar real",
  pairRealLabel: "Bagian real pasangan",
  pairImaginaryLabel: "Besar bagian imajiner",
  rootsOutput: "Akar-akar polinomial",
  polynomialOutput: "Polinomial monik hasil",
  reset: "Atur ulang",
  tipTitle: "Trik jitu",
  tip:
    "Jika semua koefisien polinomial real, setiap akar nonreal harus ditemani konjugatnya. Saat menghitung dengan Vieta, perhatikan tanda pada koefisien tengah: polinomial monik kubik berbentuk $x^3-s_1x^2+s_2x-s_3$.",
  outroTitle: "Akar dan koefisien ternyata saling berkirim pesan!",
  outro:
    "Coba ubah posisi akar di Studio. Perhatikan bagaimana pasangan konjugat menjaga koefisien tetap real dan perubahan akar mengubah koefisien dengan pola Vieta.",
};

type LessonCopy = typeof id;

const en: LessonCopy = {
  title: "Higher-Degree Polynomials: Complex Roots and Identities",
  eyebrow: "COMPLEX NUMBERS · MATHEMATICS SPECIALIZATION · HIGH SCHOOL ANIMATED BOOK",
  intro:
    "Higher-degree polynomials have a fun story: their roots can be complex, appear in pairs, and reveal patterns hidden in their coefficients. Let’s unpack roots, factors, and identities one step at a time!",
  back: "Back to Complex Numbers",
  summaryTitle: "Key Takeaways",
  summary:
    "A degree-$n$ polynomial has exactly $n$ complex roots when multiplicities are counted. With real coefficients, nonreal roots occur in conjugate pairs. Vieta’s formulas connect root sums and products to the coefficients.",
  sections: [
    {
      title: "Complex Roots and Conjugate Pairs",
      summary:
        "The conjugate-root theorem says that if a polynomial with real coefficients has a nonreal root $a+bi$, then $a-bi$ is also a root. The pair combines into a quadratic factor with real coefficients.",
      formula: "P\\in\\mathbb{R}[x],\\quad P(a+bi)=0\\;\\Longrightarrow\\;P(a-bi)=0",
      examples: [
        {
          title: "Finding nonreal quadratic roots",
          prompt: "Find the complex roots of this polynomial.",
          questionMath: "x^2+4x+13=0",
          steps: [
            { text: "Use the quadratic formula with $a=1$, $b=4$, and $c=13$.", math: "x=\\frac{-4\\pm\\sqrt{4^2-4(1)(13)}}{2}" },
            { text: "Simplify the negative discriminant.", math: "x=\\frac{-4\\pm\\sqrt{-36}}{2}" },
            { text: "Use $\\sqrt{-36}=6i$ and simplify.", math: "x=\\frac{-4\\pm6i}{2}=-2\\pm3i" },
          ],
          answerMath: "x\\in\\{-2+3i,-2-3i\\}",
          conclusion: "The coefficients are real, so the two nonreal roots are conjugates.",
        },
        {
          title: "Using one root to find its companions",
          prompt: "One root of this real polynomial is $2$. Find all its roots.",
          questionMath: "P(x)=x^3-2x^2+5x-10",
          steps: [
            { text: "Factor by grouping the polynomial’s terms.", math: "x^3-2x^2+5x-10=x^2(x-2)+5(x-2)" },
            { text: "Factor out the common term $x-2$.", math: "P(x)=(x-2)(x^2+5)" },
            { text: "Solve the quadratic factor and list every root.", math: "x=2,\\quad x^2=-5\\Rightarrow x=\\pm i\\sqrt{5}" },
          ],
          answerMath: "x\\in\\left\\{2,\\,i\\sqrt{5},\\,-i\\sqrt{5}\\right\\}",
          conclusion: "The known root gives a linear factor; the imaginary pair comes from the quadratic factor.",
        },
        {
          title: "Building a polynomial from conjugate roots",
          prompt: "Create a monic real polynomial with roots $2$, $1+2i$, and $1-2i$.",
          questionMath: "r_1=2,\\quad r_2=1+2i,\\quad r_3=1-2i",
          steps: [
            { text: "Pair the conjugate roots to make one quadratic factor.", math: "(x-(1+2i))(x-(1-2i))=(x-1)^2+4=x^2-2x+5" },
            { text: "Multiply by the factor for the real root $2$.", math: "P(x)=(x-2)(x^2-2x+5)" },
            { text: "Expand the product to obtain the polynomial.", math: "P(x)=x^3-4x^2+9x-10" },
          ],
          answerMath: "P(x)=x^3-4x^2+9x-10",
          conclusion: "Pairing conjugate roots keeps every polynomial coefficient real.",
        },
      ],
    },
    {
      title: "The Fundamental Theorem of Algebra and Multiplicity",
      summary:
        "Every nonconstant degree-$n$ polynomial has exactly $n$ complex roots when repeated roots are counted according to multiplicity. Over the complex numbers, it can be factored into linear factors.",
      formula: "P(x)=a_n\\prod_{j=1}^{n}(x-r_j),\\quad a_n\\ne0",
      examples: [
        {
          title: "Factoring a fourth-degree polynomial",
          prompt: "Factor this polynomial and find all its complex roots.",
          questionMath: "x^4+4=0",
          steps: [
            { text: "Use the Sophie Germain identity to rewrite the expression.", math: "x^4+4=(x^2+2)^2-(2x)^2" },
            { text: "Apply the difference-of-squares rule.", math: "x^4+4=(x^2-2x+2)(x^2+2x+2)" },
            { text: "Solve both quadratic equations.", math: "x^2-2x+2=0\\Rightarrow x=1\\pm i;\\quad x^2+2x+2=0\\Rightarrow x=-1\\pm i" },
          ],
          answerMath: "x\\in\\{1+i,\\,1-i,\\,-1+i,\\,-1-i\\}",
          conclusion: "This degree-four polynomial has four complex roots.",
        },
        {
          title: "Factoring a cubic polynomial",
          prompt: "Factor the polynomial and state all its roots.",
          questionMath: "P(x)=x^3-3x^2+4x-2",
          steps: [
            { text: "Test the simple candidate $x=1$ using the factor theorem.", math: "P(1)=1-3+4-2=0" },
            { text: "Since $P(1)=0$, the factor $x-1$ divides $P(x)$.", math: "P(x)=(x-1)(x^2-2x+2)" },
            { text: "Solve the quadratic factor.", math: "x^2-2x+2=0\\Rightarrow x=1\\pm i" },
          ],
          answerMath: "x\\in\\{1,\\,1+i,\\,1-i\\}",
          conclusion: "There are three distinct roots: one real root and one conjugate pair.",
        },
        {
          title: "Counting a repeated root",
          prompt: "Expand the polynomial, then list each root with its multiplicity.",
          questionMath: "P(x)=(x-2)^2(x^2+1)",
          steps: [
            { text: "Expand the squared linear factor and multiply by $x^2+1$.", math: "P(x)=(x^2-4x+4)(x^2+1)" },
            { text: "Combine like terms.", math: "P(x)=x^4-4x^3+5x^2-4x+4" },
            { text: "Read the roots from the original factored form.", math: "r_1=r_2=2,\\quad r_3=i,\\quad r_4=-i" },
          ],
          answerMath: "P(x)=x^4-4x^3+5x^2-4x+4;\\quad 2,2,i,-i",
          conclusion: "Counting multiplicity gives four roots, matching the polynomial’s degree.",
        },
      ],
    },
    {
      title: "Polynomial Identities and Vieta’s Formulas",
      summary:
        "Vieta’s formulas connect coefficients to sums and products of roots without requiring every root to be solved. Algebraic identities also provide shortcuts for symmetric expressions involving complex roots.",
      formula:
        "x^3-s_1x^2+s_2x-s_3=0\\;\\Longrightarrow\\;\\sum r_j=s_1,\\quad\\sum_{j<k}r_jr_k=s_2,\\quad\\prod r_j=s_3",
      examples: [
        {
          title: "The sum and product of a pair of roots",
          prompt: "If $\\alpha$ and $\\beta$ are roots of $x^2+4x+13=0$, find their sum and product.",
          questionMath: "x^2+4x+13=0",
          steps: [
            { text: "Match the coefficients to $x^2-(\\alpha+\\beta)x+\\alpha\\beta$.", math: "x^2+4x+13=x^2-(-4)x+13" },
            { text: "Read the root sum from the coefficient of $x$.", math: "\\alpha+\\beta=-4" },
            { text: "Read the root product from the constant term.", math: "\\alpha\\beta=13" },
          ],
          answerMath: "\\alpha+\\beta=-4,\\quad\\alpha\\beta=13",
          conclusion: "Vieta’s relationships still apply when both roots are complex.",
        },
        {
          title: "Finding the sum of squares of cubic roots",
          prompt: "The roots are $\\alpha$, $\\beta$, and $\\gamma$. Find $\\alpha^2+\\beta^2+\\gamma^2$ without solving for the roots individually.",
          questionMath: "x^3-3x^2+4x-2=0",
          steps: [
            { text: "Use Vieta to find the root sum and the sum of pairwise products.", math: "\\alpha+\\beta+\\gamma=3,\\quad\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=4" },
            { text: "Expand the square of the root sum.", math: "(\\alpha+\\beta+\\gamma)^2=\\alpha^2+\\beta^2+\\gamma^2+2(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)" },
            { text: "Isolate the sum of squares and substitute.", math: "\\alpha^2+\\beta^2+\\gamma^2=3^2-2(4)=1" },
          ],
          answerMath: "\\alpha^2+\\beta^2+\\gamma^2=1",
          conclusion: "An identity for the square of a sum avoids solving the cubic equation.",
        },
        {
          title: "Using the sum-of-cubes identity",
          prompt: "For $x=1+i$, $y=1-i$, and $z=-2$, verify this identity by evaluating both sides.",
          questionMath: "x^3+y^3+z^3-3xyz=(x+y+z)(x^2+y^2+z^2-xy-yz-zx)",
          steps: [
            { text: "Find the sum of the three numbers.", math: "x+y+z=(1+i)+(1-i)-2=0" },
            { text: "The first factor on the right is zero, so the entire right side is zero.", math: "(x+y+z)(x^2+y^2+z^2-xy-yz-zx)=0" },
            { text: "Check the left side using the product $xyz=-4$.", math: "x^3+y^3+z^3=-12,\\quad -12-3(-4)=0" },
          ],
          answerMath: "x^3+y^3+z^3-3xyz=0",
          conclusion: "This identity holds for real as well as complex numbers.",
        },
      ],
    },
  ],
  examplesTitle: "Examples and Solutions",
  questionLabel: "Question",
  solutionLabel: "Step-by-step solution",
  answerLabel: "Answer",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  formulaLabel: "Core formula",
  visualTitle: "Conjugate Roots Studio",
  visualIntro:
    "Move the real root and the real and imaginary parts of a conjugate pair. The roots move on the complex plane while the cubic polynomial’s coefficients update live.",
  chartAria: "Interactive Argand diagram showing one real root and a conjugate pair of complex roots.",
  realAxis: "Real axis",
  imaginaryAxis: "Imaginary axis",
  realRootLabel: "Real root",
  pairRealLabel: "Conjugate pair’s real part",
  pairImaginaryLabel: "Imaginary-part magnitude",
  rootsOutput: "Polynomial roots",
  polynomialOutput: "Resulting monic polynomial",
  reset: "Reset",
  tipTitle: "Quick tip",
  tip:
    "If every polynomial coefficient is real, each nonreal root must come with its conjugate. When using Vieta, watch the signs: a monic cubic has the form $x^3-s_1x^2+s_2x-s_3$.",
  outroTitle: "Roots and coefficients are sending each other clues!",
  outro:
    "Move the roots in the studio. Notice how the conjugate pair keeps the coefficients real, and how changing a root changes the coefficients according to Vieta’s patterns.",
};

const msMY: LessonCopy = {
  title: "Polinomial Berperingkat Tinggi: Akar Kompleks dan Identiti",
  eyebrow: "NOMBOR KOMPLEKS · PENGKHUSUSAN MATEMATIK · BUKU ANIMASI SEKOLAH MENENGAH",
  intro:
    "Polinomial berperingkat tinggi ada kisah yang menarik: akarnya boleh jadi nombor kompleks, muncul berpasangan dan menyimpan corak pada pekalinya. Jom bongkar akar, faktor dan identitinya satu demi satu!",
  back: "Kembali ke Nombor Kompleks",
  summaryTitle: "Inti Pati",
  summary:
    "Polinomial berperingkat $n$ mempunyai tepat $n$ akar kompleks apabila gandaan akar diambil kira. Bagi pekali nyata, akar bukan nyata muncul sebagai pasangan konjugat. Rumus Vieta menghubungkan jumlah dan hasil darab akar dengan pekali.",
  sections: [
    {
      title: "Akar Kompleks dan Pasangan Konjugat",
      summary:
        "Teorem pasangan konjugat menyatakan bahawa jika polinomial berpekali nyata mempunyai akar bukan nyata $a+bi$, maka $a-bi$ juga akar. Pasangan ini membentuk faktor kuadratik yang pekalinya nyata.",
      formula: "P\\in\\mathbb{R}[x],\\quad P(a+bi)=0\\;\\Longrightarrow\\;P(a-bi)=0",
      examples: [
        {
          title: "Mencari akar kuadratik bukan nyata",
          prompt: "Cari akar kompleks polinomial ini.",
          questionMath: "x^2+4x+13=0",
          steps: [
            { text: "Gunakan rumus kuadratik dengan $a=1$, $b=4$ dan $c=13$.", math: "x=\\frac{-4\\pm\\sqrt{4^2-4(1)(13)}}{2}" },
            { text: "Ringkaskan diskriminan yang negatif.", math: "x=\\frac{-4\\pm\\sqrt{-36}}{2}" },
            { text: "Gunakan $\\sqrt{-36}=6i$ dan ringkaskan.", math: "x=\\frac{-4\\pm6i}{2}=-2\\pm3i" },
          ],
          answerMath: "x\\in\\{-2+3i,-2-3i\\}",
          conclusion: "Pekalinya nyata, jadi dua akar bukan nyata itu saling berkonjugat.",
        },
        {
          title: "Menggunakan satu akar untuk mencari pasangannya",
          prompt: "Salah satu akar polinomial nyata ini ialah $2$. Cari semua akarnya.",
          questionMath: "P(x)=x^3-2x^2+5x-10",
          steps: [
            { text: "Faktorkan polinomial dengan mengumpulkan sebutannya.", math: "x^3-2x^2+5x-10=x^2(x-2)+5(x-2)" },
            { text: "Keluarkan faktor sepunya $x-2$.", math: "P(x)=(x-2)(x^2+5)" },
            { text: "Selesaikan faktor kuadratik dan senaraikan setiap akar.", math: "x=2,\\quad x^2=-5\\Rightarrow x=\\pm i\\sqrt{5}" },
          ],
          answerMath: "x\\in\\left\\{2,\\,i\\sqrt{5},\\,-i\\sqrt{5}\\right\\}",
          conclusion: "Akar yang diketahui memberikan faktor linear; pasangan imajiner datang daripada faktor kuadratik.",
        },
        {
          title: "Membina polinomial daripada akar konjugat",
          prompt: "Bina polinomial monik berpekali nyata dengan akar $2$, $1+2i$ dan $1-2i$.",
          questionMath: "r_1=2,\\quad r_2=1+2i,\\quad r_3=1-2i",
          steps: [
            { text: "Pasangkan akar konjugat untuk membentuk satu faktor kuadratik.", math: "(x-(1+2i))(x-(1-2i))=(x-1)^2+4=x^2-2x+5" },
            { text: "Darabkan dengan faktor bagi akar nyata $2$.", math: "P(x)=(x-2)(x^2-2x+5)" },
            { text: "Kembangkan hasil darab untuk mendapatkan polinomial.", math: "P(x)=x^3-4x^2+9x-10" },
          ],
          answerMath: "P(x)=x^3-4x^2+9x-10",
          conclusion: "Memasangkan akar konjugat memastikan semua pekali polinomial kekal nyata.",
        },
      ],
    },
    {
      title: "Teorem Asas Algebra dan Gandaan Akar",
      summary:
        "Setiap polinomial bukan pemalar berperingkat $n$ mempunyai tepat $n$ akar kompleks apabila akar berulang dikira mengikut gandaan masing-masing. Dalam nombor kompleks, polinomial boleh difaktorkan kepada faktor linear.",
      formula: "P(x)=a_n\\prod_{j=1}^{n}(x-r_j),\\quad a_n\\ne0",
      examples: [
        {
          title: "Memfaktorkan polinomial darjah empat",
          prompt: "Faktorkan polinomial ini dan cari semua akar kompleksnya.",
          questionMath: "x^4+4=0",
          steps: [
            { text: "Gunakan identiti Sophie Germain untuk menulis semula ungkapan.", math: "x^4+4=(x^2+2)^2-(2x)^2" },
            { text: "Gunakan kaedah beza dua kuasa dua.", math: "x^4+4=(x^2-2x+2)(x^2+2x+2)" },
            { text: "Selesaikan kedua-dua persamaan kuadratik.", math: "x^2-2x+2=0\\Rightarrow x=1\\pm i;\\quad x^2+2x+2=0\\Rightarrow x=-1\\pm i" },
          ],
          answerMath: "x\\in\\{1+i,\\,1-i,\\,-1+i,\\,-1-i\\}",
          conclusion: "Polinomial darjah empat ini mempunyai empat akar kompleks.",
        },
        {
          title: "Memfaktorkan polinomial kubik",
          prompt: "Faktorkan polinomial dan nyatakan semua akarnya.",
          questionMath: "P(x)=x^3-3x^2+4x-2",
          steps: [
            { text: "Uji calon akar mudah $x=1$ dengan teorem faktor.", math: "P(1)=1-3+4-2=0" },
            { text: "Oleh sebab $P(1)=0$, faktor $x-1$ membahagi $P(x)$.", math: "P(x)=(x-1)(x^2-2x+2)" },
            { text: "Selesaikan faktor kuadratik.", math: "x^2-2x+2=0\\Rightarrow x=1\\pm i" },
          ],
          answerMath: "x\\in\\{1,\\,1+i,\\,1-i\\}",
          conclusion: "Terdapat tiga akar berbeza: satu akar nyata dan satu pasangan konjugat.",
        },
        {
          title: "Mengira akar berulang",
          prompt: "Kembangkan polinomial dan senaraikan setiap akar berserta gandaan masing-masing.",
          questionMath: "P(x)=(x-2)^2(x^2+1)",
          steps: [
            { text: "Kembangkan faktor linear kuasa dua dan darabkan dengan $x^2+1$.", math: "P(x)=(x^2-4x+4)(x^2+1)" },
            { text: "Gabungkan sebutan sejenis.", math: "P(x)=x^4-4x^3+5x^2-4x+4" },
            { text: "Baca akar daripada bentuk faktor asal.", math: "r_1=r_2=2,\\quad r_3=i,\\quad r_4=-i" },
          ],
          answerMath: "P(x)=x^4-4x^3+5x^2-4x+4;\\quad 2,2,i,-i",
          conclusion: "Mengira gandaan akar memberikan empat akar, sama dengan darjah polinomial.",
        },
      ],
    },
    {
      title: "Identiti Polinomial dan Rumus Vieta",
      summary:
        "Rumus Vieta menghubungkan pekali dengan jumlah dan hasil darab akar tanpa perlu mencari semua akar. Identiti algebra juga memberikan cara pantas untuk mengira ungkapan simetri daripada akar kompleks.",
      formula:
        "x^3-s_1x^2+s_2x-s_3=0\\;\\Longrightarrow\\;\\sum r_j=s_1,\\quad\\sum_{j<k}r_jr_k=s_2,\\quad\\prod r_j=s_3",
      examples: [
        {
          title: "Jumlah dan hasil darab sepasang akar",
          prompt: "Jika $\\alpha$ dan $\\beta$ ialah akar $x^2+4x+13=0$, cari jumlah dan hasil darabnya.",
          questionMath: "x^2+4x+13=0",
          steps: [
            { text: "Padankan pekali dengan $x^2-(\\alpha+\\beta)x+\\alpha\\beta$.", math: "x^2+4x+13=x^2-(-4)x+13" },
            { text: "Baca jumlah akar daripada pekali $x$.", math: "\\alpha+\\beta=-4" },
            { text: "Baca hasil darab akar daripada sebutan pemalar.", math: "\\alpha\\beta=13" },
          ],
          answerMath: "\\alpha+\\beta=-4,\\quad\\alpha\\beta=13",
          conclusion: "Hubungan Vieta tetap terpakai walaupun kedua-dua akar ialah nombor kompleks.",
        },
        {
          title: "Mencari jumlah kuasa dua akar kubik",
          prompt: "Akar persamaan kubik ialah $\\alpha$, $\\beta$ dan $\\gamma$. Cari $\\alpha^2+\\beta^2+\\gamma^2$ tanpa mencari akar satu demi satu.",
          questionMath: "x^3-3x^2+4x-2=0",
          steps: [
            { text: "Gunakan Vieta untuk mencari jumlah akar dan jumlah hasil darab berpasangan.", math: "\\alpha+\\beta+\\gamma=3,\\quad\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=4" },
            { text: "Kembangkan kuasa dua jumlah akar.", math: "(\\alpha+\\beta+\\gamma)^2=\\alpha^2+\\beta^2+\\gamma^2+2(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)" },
            { text: "Asingkan jumlah kuasa dua dan gantikan nilainya.", math: "\\alpha^2+\\beta^2+\\gamma^2=3^2-2(4)=1" },
          ],
          answerMath: "\\alpha^2+\\beta^2+\\gamma^2=1",
          conclusion: "Identiti kuasa dua jumlah membolehkan kita mengelakkan penyelesaian persamaan kubik.",
        },
        {
          title: "Menggunakan identiti jumlah kubus",
          prompt: "Bagi $x=1+i$, $y=1-i$ dan $z=-2$, sahkan identiti ini dengan mengira kedua-dua belah.",
          questionMath: "x^3+y^3+z^3-3xyz=(x+y+z)(x^2+y^2+z^2-xy-yz-zx)",
          steps: [
            { text: "Cari jumlah ketiga-tiga nombor.", math: "x+y+z=(1+i)+(1-i)-2=0" },
            { text: "Faktor pertama di sebelah kanan ialah sifar, maka seluruh sebelah kanan bernilai sifar.", math: "(x+y+z)(x^2+y^2+z^2-xy-yz-zx)=0" },
            { text: "Semak sebelah kiri menggunakan hasil darab $xyz=-4$.", math: "x^3+y^3+z^3=-12,\\quad -12-3(-4)=0" },
          ],
          answerMath: "x^3+y^3+z^3-3xyz=0",
          conclusion: "Identiti ini terpakai untuk nombor nyata dan juga nombor kompleks.",
        },
      ],
    },
  ],
  examplesTitle: "Contoh dan Penyelesaian",
  questionLabel: "Soalan",
  solutionLabel: "Penyelesaian langkah demi langkah",
  answerLabel: "Jawapan",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  formulaLabel: "Rumus utama",
  visualTitle: "Studio Pasangan Akar",
  visualIntro:
    "Gerakkan akar nyata serta bahagian nyata dan imajiner pasangan konjugat. Akar bergerak pada satah kompleks, manakala pekali polinomial kubik dikemas kini serta-merta.",
  chartAria: "Rajah Argand interaktif yang menunjukkan satu akar nyata dan sepasang akar kompleks konjugat.",
  realAxis: "Paksi nyata",
  imaginaryAxis: "Paksi imajiner",
  realRootLabel: "Akar nyata",
  pairRealLabel: "Bahagian nyata pasangan",
  pairImaginaryLabel: "Magnitud bahagian imajiner",
  rootsOutput: "Akar polinomial",
  polynomialOutput: "Polinomial monik yang terhasil",
  reset: "Tetapkan semula",
  tipTitle: "Petua pantas",
  tip:
    "Jika semua pekali polinomial nyata, setiap akar bukan nyata mesti mempunyai pasangan konjugat. Semasa menggunakan Vieta, perhatikan tanda: polinomial kubik monik berbentuk $x^3-s_1x^2+s_2x-s_3$.",
  outroTitle: "Akar dan pekali saling memberikan petunjuk!",
  outro:
    "Gerakkan akar di Studio. Perhatikan pasangan konjugat mengekalkan pekali nyata, dan perubahan akar mengubah pekali mengikut corak Vieta.",
};

const ja: LessonCopy = {
  title: "高次多項式：複素数の根と恒等式",
  eyebrow: "複素数 · 数学発展 · 高校アニメーション教材",
  intro:
    "高次多項式には面白い特徴があります。根が複素数になったり、共役のペアで現れたり、係数に隠れた規則を示したりします。根・因数・恒等式を順に見ていきましょう！",
  back: "複素数に戻る",
  summaryTitle: "要点まとめ",
  summary:
    "次数 $n$ の多項式は重複度を含めてちょうど $n$ 個の複素数の根をもちます。実係数なら、非実根は共役のペアで現れます。根の和や積はヴィエタの公式で係数と結び付きます。",
  sections: [
    {
      title: "複素数の根と共役ペア",
      summary:
        "共役根の定理によると、実係数多項式が非実根 $a+bi$ をもつなら、$a-bi$ も根です。このペアは実係数の二次因子になります。",
      formula: "P\\in\\mathbb{R}[x],\\quad P(a+bi)=0\\;\\Longrightarrow\\;P(a-bi)=0",
      examples: [
        {
          title: "非実数の二次方程式の根",
          prompt: "次の多項式の複素数の根を求めましょう。",
          questionMath: "x^2+4x+13=0",
          steps: [
            { text: "$a=1$、$b=4$、$c=13$ として解の公式を使います。", math: "x=\\frac{-4\\pm\\sqrt{4^2-4(1)(13)}}{2}" },
            { text: "負の判別式を簡単にします。", math: "x=\\frac{-4\\pm\\sqrt{-36}}{2}" },
            { text: "$\\sqrt{-36}=6i$ を使って計算します。", math: "x=\\frac{-4\\pm6i}{2}=-2\\pm3i" },
          ],
          answerMath: "x\\in\\{-2+3i,-2-3i\\}",
          conclusion: "係数が実数なので、二つの非実根は互いに共役です。",
        },
        {
          title: "一つの根から共役な根を見つける",
          prompt: "実係数多項式の根の一つは $2$ です。すべての根を求めましょう。",
          questionMath: "P(x)=x^3-2x^2+5x-10",
          steps: [
            { text: "項をまとめて因数分解します。", math: "x^3-2x^2+5x-10=x^2(x-2)+5(x-2)" },
            { text: "共通因数 $x-2$ をくくり出します。", math: "P(x)=(x-2)(x^2+5)" },
            { text: "二次因子を解いて、すべての根を並べます。", math: "x=2,\\quad x^2=-5\\Rightarrow x=\\pm i\\sqrt{5}" },
          ],
          answerMath: "x\\in\\left\\{2,\\,i\\sqrt{5},\\,-i\\sqrt{5}\\right\\}",
          conclusion: "既知の根から一次因子ができ、虚数のペアは二次因子から得られます。",
        },
        {
          title: "共役根から多項式をつくる",
          prompt: "根が $2$、$1+2i$、$1-2i$ である、実係数のモニック多項式をつくりましょう。",
          questionMath: "r_1=2,\\quad r_2=1+2i,\\quad r_3=1-2i",
          steps: [
            { text: "共役根を組み合わせて二次因子をつくります。", math: "(x-(1+2i))(x-(1-2i))=(x-1)^2+4=x^2-2x+5" },
            { text: "実根 $2$ に対応する因子を掛けます。", math: "P(x)=(x-2)(x^2-2x+5)" },
            { text: "積を展開して多項式を得ます。", math: "P(x)=x^3-4x^2+9x-10" },
          ],
          answerMath: "P(x)=x^3-4x^2+9x-10",
          conclusion: "共役根を組にすると、多項式の係数はすべて実数になります。",
        },
      ],
    },
    {
      title: "代数学の基本定理と重複度",
      summary:
        "定数でない次数 $n$ の多項式は、重根を重複度だけ数えるとちょうど $n$ 個の複素根をもちます。複素数の範囲では、多項式を一次因子の積に分解できます。",
      formula: "P(x)=a_n\\prod_{j=1}^{n}(x-r_j),\\quad a_n\\ne0",
      examples: [
        {
          title: "4 次多項式を因数分解する",
          prompt: "多項式を因数分解し、複素数の根をすべて求めましょう。",
          questionMath: "x^4+4=0",
          steps: [
            { text: "ソフィー・ジェルマンの恒等式で書き換えます。", math: "x^4+4=(x^2+2)^2-(2x)^2" },
            { text: "平方差の公式を使います。", math: "x^4+4=(x^2-2x+2)(x^2+2x+2)" },
            { text: "二つの二次方程式をそれぞれ解きます。", math: "x^2-2x+2=0\\Rightarrow x=1\\pm i;\\quad x^2+2x+2=0\\Rightarrow x=-1\\pm i" },
          ],
          answerMath: "x\\in\\{1+i,\\,1-i,\\,-1+i,\\,-1-i\\}",
          conclusion: "この 4 次多項式は四つの複素根をもちます。",
        },
        {
          title: "三次多項式を因数分解する",
          prompt: "多項式を因数分解し、すべての根を答えましょう。",
          questionMath: "P(x)=x^3-3x^2+4x-2",
          steps: [
            { text: "因数定理を使い、簡単な候補 $x=1$ を調べます。", math: "P(1)=1-3+4-2=0" },
            { text: "$P(1)=0$ なので、$x-1$ は $P(x)$ の因数です。", math: "P(x)=(x-1)(x^2-2x+2)" },
            { text: "二次因子を解きます。", math: "x^2-2x+2=0\\Rightarrow x=1\\pm i" },
          ],
          answerMath: "x\\in\\{1,\\,1+i,\\,1-i\\}",
          conclusion: "異なる根は三つで、実根一つと共役ペア一組です。",
        },
        {
          title: "重根を数える",
          prompt: "多項式を展開し、それぞれの根と重複度を答えましょう。",
          questionMath: "P(x)=(x-2)^2(x^2+1)",
          steps: [
            { text: "一次因子の平方を展開し、$x^2+1$ を掛けます。", math: "P(x)=(x^2-4x+4)(x^2+1)" },
            { text: "同類項をまとめます。", math: "P(x)=x^4-4x^3+5x^2-4x+4" },
            { text: "最初の因数分解形から根を読み取ります。", math: "r_1=r_2=2,\\quad r_3=i,\\quad r_4=-i" },
          ],
          answerMath: "P(x)=x^4-4x^3+5x^2-4x+4;\\quad 2,2,i,-i",
          conclusion: "重複度も数えると根は四つで、多項式の次数と一致します。",
        },
      ],
    },
    {
      title: "多項式の恒等式とヴィエタの公式",
      summary:
        "ヴィエタの公式を使うと、根を一つずつ求めなくても係数から根の和や積が分かります。代数恒等式も、複素根の対称式をすばやく計算する助けになります。",
      formula:
        "x^3-s_1x^2+s_2x-s_3=0\\;\\Longrightarrow\\;\\sum r_j=s_1,\\quad\\sum_{j<k}r_jr_k=s_2,\\quad\\prod r_j=s_3",
      examples: [
        {
          title: "二つの根の和と積",
          prompt: "$x^2+4x+13=0$ の根を $\\alpha$、$\\beta$ とします。和と積を求めましょう。",
          questionMath: "x^2+4x+13=0",
          steps: [
            { text: "係数を $x^2-(\\alpha+\\beta)x+\\alpha\\beta$ と比べます。", math: "x^2+4x+13=x^2-(-4)x+13" },
            { text: "$x$ の係数から根の和を読み取ります。", math: "\\alpha+\\beta=-4" },
            { text: "定数項から根の積を読み取ります。", math: "\\alpha\\beta=13" },
          ],
          answerMath: "\\alpha+\\beta=-4,\\quad\\alpha\\beta=13",
          conclusion: "根が複素数でもヴィエタの関係はそのまま成り立ちます。",
        },
        {
          title: "三次方程式の根の平方和",
          prompt: "根を $\\alpha$、$\\beta$、$\\gamma$ とします。根を一つずつ解かずに $\\alpha^2+\\beta^2+\\gamma^2$ を求めましょう。",
          questionMath: "x^3-3x^2+4x-2=0",
          steps: [
            { text: "ヴィエタの公式で根の和と、二つずつ掛けた和を求めます。", math: "\\alpha+\\beta+\\gamma=3,\\quad\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=4" },
            { text: "根の和の二乗を展開します。", math: "(\\alpha+\\beta+\\gamma)^2=\\alpha^2+\\beta^2+\\gamma^2+2(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)" },
            { text: "平方和を取り出して値を代入します。", math: "\\alpha^2+\\beta^2+\\gamma^2=3^2-2(4)=1" },
          ],
          answerMath: "\\alpha^2+\\beta^2+\\gamma^2=1",
          conclusion: "和の二乗の恒等式を使えば、三次方程式を解く必要はありません。",
        },
        {
          title: "立方和の恒等式を使う",
          prompt: "$x=1+i$、$y=1-i$、$z=-2$ のとき、両辺を計算して恒等式を確かめましょう。",
          questionMath: "x^3+y^3+z^3-3xyz=(x+y+z)(x^2+y^2+z^2-xy-yz-zx)",
          steps: [
            { text: "三つの数の和を求めます。", math: "x+y+z=(1+i)+(1-i)-2=0" },
            { text: "右辺の最初の因子が 0 なので、右辺全体も 0 です。", math: "(x+y+z)(x^2+y^2+z^2-xy-yz-zx)=0" },
            { text: "積 $xyz=-4$ を使って左辺を確かめます。", math: "x^3+y^3+z^3=-12,\\quad -12-3(-4)=0" },
          ],
          answerMath: "x^3+y^3+z^3-3xyz=0",
          conclusion: "この恒等式は実数にも複素数にも成り立ちます。",
        },
      ],
    },
  ],
  examplesTitle: "例題と解説",
  questionLabel: "問題",
  solutionLabel: "解き方",
  answerLabel: "答え",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  formulaLabel: "基本公式",
  visualTitle: "共役根スタジオ",
  visualIntro:
    "実根と、共役ペアの実部・虚部を動かしましょう。根が複素平面上を移動し、三次モニック多項式の係数もその場で変化します。",
  chartAria: "一つの実根と複素共役根のペアを表示するインタラクティブなアルガン図。",
  realAxis: "実軸",
  imaginaryAxis: "虚軸",
  realRootLabel: "実根",
  pairRealLabel: "共役ペアの実部",
  pairImaginaryLabel: "虚部の大きさ",
  rootsOutput: "多項式の根",
  polynomialOutput: "できあがるモニック多項式",
  reset: "リセット",
  tipTitle: "コツ",
  tip:
    "多項式の係数がすべて実数なら、非実根には必ず共役根があります。ヴィエタの公式では符号に注意しましょう。モニック三次多項式は $x^3-s_1x^2+s_2x-s_3$ の形です。",
  outroTitle: "根と係数はヒントを送り合う！",
  outro:
    "スタジオで根を動かしてみましょう。共役ペアによって係数が実数に保たれ、根の変化に応じてヴィエタの規則どおり係数が変わる様子を観察できます。",
};

const zhCN: LessonCopy = {
  title: "高次多项式：复数根与恒等式",
  eyebrow: "复数 · 数学拓展 · 高中动画教材",
  intro:
    "高次多项式有不少有趣规律：根可能是复数，会成对出现，还能揭示系数中隐藏的信息。让我们一步步探索根、因式和恒等式！",
  back: "返回复数",
  summaryTitle: "要点总结",
  summary:
    "一个 $n$ 次多项式在按重数计根时恰有 $n$ 个复数根。实系数多项式的非实根成共轭对出现。韦达定理把根的和、积与系数联系起来。",
  sections: [
    {
      title: "复数根与共轭根",
      summary:
        "共轭根定理指出：如果实系数多项式有一个非实根 $a+bi$，那么 $a-bi$ 也必定是根。这一对根可以组成系数为实数的二次因式。",
      formula: "P\\in\\mathbb{R}[x],\\quad P(a+bi)=0\\;\\Longrightarrow\\;P(a-bi)=0",
      examples: [
        {
          title: "求非实数二次方程的根",
          prompt: "求出这个多项式的复数根。",
          questionMath: "x^2+4x+13=0",
          steps: [
            { text: "取 $a=1$、$b=4$、$c=13$，使用求根公式。", math: "x=\\frac{-4\\pm\\sqrt{4^2-4(1)(13)}}{2}" },
            { text: "化简负判别式。", math: "x=\\frac{-4\\pm\\sqrt{-36}}{2}" },
            { text: "使用 $\\sqrt{-36}=6i$ 并继续化简。", math: "x=\\frac{-4\\pm6i}{2}=-2\\pm3i" },
          ],
          answerMath: "x\\in\\{-2+3i,-2-3i\\}",
          conclusion: "系数都是实数，所以这两个非实根互为共轭。",
        },
        {
          title: "由一个根找到它的伙伴",
          prompt: "这个实系数多项式的一个根是 $2$。求出所有根。",
          questionMath: "P(x)=x^3-2x^2+5x-10",
          steps: [
            { text: "把多项式的项分组后因式分解。", math: "x^3-2x^2+5x-10=x^2(x-2)+5(x-2)" },
            { text: "提出公因式 $x-2$。", math: "P(x)=(x-2)(x^2+5)" },
            { text: "解二次因式并列出全部根。", math: "x=2,\\quad x^2=-5\\Rightarrow x=\\pm i\\sqrt{5}" },
          ],
          answerMath: "x\\in\\left\\{2,\\,i\\sqrt{5},\\,-i\\sqrt{5}\\right\\}",
          conclusion: "已知根给出一次因式，虚数根对来自二次因式。",
        },
        {
          title: "由共轭根构造多项式",
          prompt: "构造一个首一实系数多项式，使它的根为 $2$、$1+2i$ 和 $1-2i$。",
          questionMath: "r_1=2,\\quad r_2=1+2i,\\quad r_3=1-2i",
          steps: [
            { text: "把共轭根配成一个二次因式。", math: "(x-(1+2i))(x-(1-2i))=(x-1)^2+4=x^2-2x+5" },
            { text: "乘上对应实根 $2$ 的因式。", math: "P(x)=(x-2)(x^2-2x+5)" },
            { text: "展开乘积，得到多项式。", math: "P(x)=x^3-4x^2+9x-10" },
          ],
          answerMath: "P(x)=x^3-4x^2+9x-10",
          conclusion: "把共轭根配对，能保证多项式的系数都是实数。",
        },
      ],
    },
    {
      title: "代数基本定理与重数",
      summary:
        "每个非常数的 $n$ 次多项式按重数计算时恰有 $n$ 个复数根。在复数范围内，多项式可以分解为一次因式的乘积。",
      formula: "P(x)=a_n\\prod_{j=1}^{n}(x-r_j),\\quad a_n\\ne0",
      examples: [
        {
          title: "分解四次多项式",
          prompt: "分解这个多项式，并求出所有复数根。",
          questionMath: "x^4+4=0",
          steps: [
            { text: "使用 Sophie Germain 恒等式改写表达式。", math: "x^4+4=(x^2+2)^2-(2x)^2" },
            { text: "使用平方差公式。", math: "x^4+4=(x^2-2x+2)(x^2+2x+2)" },
            { text: "分别解两个二次方程。", math: "x^2-2x+2=0\\Rightarrow x=1\\pm i;\\quad x^2+2x+2=0\\Rightarrow x=-1\\pm i" },
          ],
          answerMath: "x\\in\\{1+i,\\,1-i,\\,-1+i,\\,-1-i\\}",
          conclusion: "这个四次多项式有四个复数根。",
        },
        {
          title: "分解三次多项式",
          prompt: "分解多项式并写出所有根。",
          questionMath: "P(x)=x^3-3x^2+4x-2",
          steps: [
            { text: "用因式定理检验简单候选 $x=1$。", math: "P(1)=1-3+4-2=0" },
            { text: "因为 $P(1)=0$，所以 $x-1$ 是 $P(x)$ 的因式。", math: "P(x)=(x-1)(x^2-2x+2)" },
            { text: "解二次因式。", math: "x^2-2x+2=0\\Rightarrow x=1\\pm i" },
          ],
          answerMath: "x\\in\\{1,\\,1+i,\\,1-i\\}",
          conclusion: "共有三个不同的根：一个实根和一对共轭根。",
        },
        {
          title: "计算重根",
          prompt: "展开多项式，并列出每个根及其重数。",
          questionMath: "P(x)=(x-2)^2(x^2+1)",
          steps: [
            { text: "展开一次因式的平方，再乘以 $x^2+1$。", math: "P(x)=(x^2-4x+4)(x^2+1)" },
            { text: "合并同类项。", math: "P(x)=x^4-4x^3+5x^2-4x+4" },
            { text: "从原来的因式分解式读取根。", math: "r_1=r_2=2,\\quad r_3=i,\\quad r_4=-i" },
          ],
          answerMath: "P(x)=x^4-4x^3+5x^2-4x+4;\\quad 2,2,i,-i",
          conclusion: "按重数计算共有四个根，与多项式的次数一致。",
        },
      ],
    },
    {
      title: "多项式恒等式与韦达定理",
      summary:
        "韦达定理能直接把系数与根的和、积联系起来，不必先求出每个根。代数恒等式也能快速计算复数根的对称表达式。",
      formula:
        "x^3-s_1x^2+s_2x-s_3=0\\;\\Longrightarrow\\;\\sum r_j=s_1,\\quad\\sum_{j<k}r_jr_k=s_2,\\quad\\prod r_j=s_3",
      examples: [
        {
          title: "一对根的和与积",
          prompt: "设 $\\alpha$ 和 $\\beta$ 是 $x^2+4x+13=0$ 的根，求它们的和与积。",
          questionMath: "x^2+4x+13=0",
          steps: [
            { text: "将系数与 $x^2-(\\alpha+\\beta)x+\\alpha\\beta$ 对照。", math: "x^2+4x+13=x^2-(-4)x+13" },
            { text: "从 $x$ 的系数读出根的和。", math: "\\alpha+\\beta=-4" },
            { text: "从常数项读出根的积。", math: "\\alpha\\beta=13" },
          ],
          answerMath: "\\alpha+\\beta=-4,\\quad\\alpha\\beta=13",
          conclusion: "即使根是复数，韦达关系仍然成立。",
        },
        {
          title: "求三次方程根的平方和",
          prompt: "设方程的根为 $\\alpha$、$\\beta$、$\\gamma$。不逐个求根，计算 $\\alpha^2+\\beta^2+\\gamma^2$。",
          questionMath: "x^3-3x^2+4x-2=0",
          steps: [
            { text: "用韦达定理求根的和以及两两乘积之和。", math: "\\alpha+\\beta+\\gamma=3,\\quad\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=4" },
            { text: "展开根的和的平方。", math: "(\\alpha+\\beta+\\gamma)^2=\\alpha^2+\\beta^2+\\gamma^2+2(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)" },
            { text: "单独留下平方和并代入数值。", math: "\\alpha^2+\\beta^2+\\gamma^2=3^2-2(4)=1" },
          ],
          answerMath: "\\alpha^2+\\beta^2+\\gamma^2=1",
          conclusion: "利用和的平方恒等式，就不必解出三次方程的根。",
        },
        {
          title: "应用立方和恒等式",
          prompt: "取 $x=1+i$、$y=1-i$、$z=-2$，分别计算等式两边进行验证。",
          questionMath: "x^3+y^3+z^3-3xyz=(x+y+z)(x^2+y^2+z^2-xy-yz-zx)",
          steps: [
            { text: "先求三个数的和。", math: "x+y+z=(1+i)+(1-i)-2=0" },
            { text: "右边第一个因子为 0，所以右边整体为 0。", math: "(x+y+z)(x^2+y^2+z^2-xy-yz-zx)=0" },
            { text: "利用乘积 $xyz=-4$ 检查左边。", math: "x^3+y^3+z^3=-12,\\quad -12-3(-4)=0" },
          ],
          answerMath: "x^3+y^3+z^3-3xyz=0",
          conclusion: "这个恒等式对实数和复数都成立。",
        },
      ],
    },
  ],
  examplesTitle: "例题与解析",
  questionLabel: "题目",
  solutionLabel: "逐步解答",
  answerLabel: "答案",
  easyLabel: "简单",
  mediumLabel: "中等",
  hardLabel: "困难",
  formulaLabel: "核心公式",
  visualTitle: "共轭根探索室",
  visualIntro:
    "拖动实根以及共轭根对的实部、虚部。根会在复平面上移动，首一三次多项式的系数也会实时变化。",
  chartAria: "显示一个实根和一对复共轭根的交互式阿尔冈图。",
  realAxis: "实轴",
  imaginaryAxis: "虚轴",
  realRootLabel: "实根",
  pairRealLabel: "共轭根对的实部",
  pairImaginaryLabel: "虚部的大小",
  rootsOutput: "多项式的根",
  polynomialOutput: "生成的首一多项式",
  reset: "重置",
  tipTitle: "小提示",
  tip:
    "如果多项式系数全为实数，每个非实根都必须有共轭根。使用韦达定理时注意符号：首一三次多项式可写成 $x^3-s_1x^2+s_2x-s_3$。",
  outroTitle: "根和系数会互相透露线索！",
  outro:
    "在探索室里移动根的位置。观察共轭根对如何保证系数为实数，以及根的变化如何按照韦达规律改变系数。",
};

const ru: LessonCopy = {
  title: "Многочлены высокой степени: комплексные корни и тождества",
  eyebrow: "КОМПЛЕКСНЫЕ ЧИСЛА · УГЛУБЛЁННАЯ МАТЕМАТИКА · АНИМИРОВАННЫЙ УЧЕБНИК ДЛЯ СТАРШЕЙ ШКОЛЫ",
  intro:
    "У многочленов высокой степени есть интересные особенности: их корни могут быть комплексными, появляться парами и раскрывать закономерности в коэффициентах. Давайте разберём корни, множители и тождества шаг за шагом!",
  back: "Назад к комплексным числам",
  summaryTitle: "Кратко о главном",
  summary:
    "Многочлен степени $n$ имеет ровно $n$ комплексных корней с учётом кратности. У многочлена с действительными коэффициентами невещественные корни появляются сопряжёнными парами. Формулы Виета связывают суммы и произведения корней с коэффициентами.",
  sections: [
    {
      title: "Комплексные корни и сопряжённые пары",
      summary:
        "Теорема о сопряжённых корнях гласит: если у многочлена с действительными коэффициентами есть невещественный корень $a+bi$, то $a-bi$ тоже является корнем. Эта пара образует квадратичный множитель с действительными коэффициентами.",
      formula: "P\\in\\mathbb{R}[x],\\quad P(a+bi)=0\\;\\Longrightarrow\\;P(a-bi)=0",
      examples: [
        {
          title: "Находим невещественные корни квадратного уравнения",
          prompt: "Найдите комплексные корни многочлена.",
          questionMath: "x^2+4x+13=0",
          steps: [
            { text: "Примените формулу корней при $a=1$, $b=4$ и $c=13$.", math: "x=\\frac{-4\\pm\\sqrt{4^2-4(1)(13)}}{2}" },
            { text: "Упростите отрицательный дискриминант.", math: "x=\\frac{-4\\pm\\sqrt{-36}}{2}" },
            { text: "Используйте $\\sqrt{-36}=6i$ и упростите выражение.", math: "x=\\frac{-4\\pm6i}{2}=-2\\pm3i" },
          ],
          answerMath: "x\\in\\{-2+3i,-2-3i\\}",
          conclusion: "Коэффициенты действительные, поэтому два невещественных корня сопряжены.",
        },
        {
          title: "Находим пару по одному известному корню",
          prompt: "Один из корней этого многочлена с действительными коэффициентами равен $2$. Найдите все корни.",
          questionMath: "P(x)=x^3-2x^2+5x-10",
          steps: [
            { text: "Сгруппируйте слагаемые и разложите многочлен на множители.", math: "x^3-2x^2+5x-10=x^2(x-2)+5(x-2)" },
            { text: "Вынесите общий множитель $x-2$.", math: "P(x)=(x-2)(x^2+5)" },
            { text: "Решите квадратное уравнение и перечислите корни.", math: "x=2,\\quad x^2=-5\\Rightarrow x=\\pm i\\sqrt{5}" },
          ],
          answerMath: "x\\in\\left\\{2,\\,i\\sqrt{5},\\,-i\\sqrt{5}\\right\\}",
          conclusion: "Известный корень даёт линейный множитель, а мнимая пара получается из квадратного.",
        },
        {
          title: "Составляем многочлен по сопряжённым корням",
          prompt: "Составьте приведённый многочлен с действительными коэффициентами и корнями $2$, $1+2i$, $1-2i$.",
          questionMath: "r_1=2,\\quad r_2=1+2i,\\quad r_3=1-2i",
          steps: [
            { text: "Объедините сопряжённые корни в один квадратный множитель.", math: "(x-(1+2i))(x-(1-2i))=(x-1)^2+4=x^2-2x+5" },
            { text: "Умножьте на множитель для действительного корня $2$.", math: "P(x)=(x-2)(x^2-2x+5)" },
            { text: "Раскройте скобки и получите многочлен.", math: "P(x)=x^3-4x^2+9x-10" },
          ],
          answerMath: "P(x)=x^3-4x^2+9x-10",
          conclusion: "Сопряжённые корни в паре обеспечивают действительность всех коэффициентов.",
        },
      ],
    },
    {
      title: "Основная теорема алгебры и кратность",
      summary:
        "Каждый неконстантный многочлен степени $n$ имеет ровно $n$ комплексных корней, если учитывать кратность повторяющихся корней. Над комплексными числами многочлен раскладывается на линейные множители.",
      formula: "P(x)=a_n\\prod_{j=1}^{n}(x-r_j),\\quad a_n\\ne0",
      examples: [
        {
          title: "Раскладываем многочлен четвёртой степени",
          prompt: "Разложите многочлен на множители и найдите все комплексные корни.",
          questionMath: "x^4+4=0",
          steps: [
            { text: "Преобразуйте выражение с помощью тождества Софи Жермен.", math: "x^4+4=(x^2+2)^2-(2x)^2" },
            { text: "Примените формулу разности квадратов.", math: "x^4+4=(x^2-2x+2)(x^2+2x+2)" },
            { text: "Решите оба квадратных уравнения.", math: "x^2-2x+2=0\\Rightarrow x=1\\pm i;\\quad x^2+2x+2=0\\Rightarrow x=-1\\pm i" },
          ],
          answerMath: "x\\in\\{1+i,\\,1-i,\\,-1+i,\\,-1-i\\}",
          conclusion: "У этого многочлена четвёртой степени четыре комплексных корня.",
        },
        {
          title: "Разлагаем кубический многочлен",
          prompt: "Разложите многочлен на множители и укажите все корни.",
          questionMath: "P(x)=x^3-3x^2+4x-2",
          steps: [
            { text: "Проверьте простой кандидат $x=1$ по теореме о множителе.", math: "P(1)=1-3+4-2=0" },
            { text: "Так как $P(1)=0$, множитель $x-1$ делит $P(x)$.", math: "P(x)=(x-1)(x^2-2x+2)" },
            { text: "Решите квадратный множитель.", math: "x^2-2x+2=0\\Rightarrow x=1\\pm i" },
          ],
          answerMath: "x\\in\\{1,\\,1+i,\\,1-i\\}",
          conclusion: "Есть три различных корня: один действительный и одна сопряжённая пара.",
        },
        {
          title: "Считаем кратный корень",
          prompt: "Раскройте скобки и укажите каждый корень с его кратностью.",
          questionMath: "P(x)=(x-2)^2(x^2+1)",
          steps: [
            { text: "Раскройте квадрат линейного множителя и умножьте на $x^2+1$.", math: "P(x)=(x^2-4x+4)(x^2+1)" },
            { text: "Приведите подобные слагаемые.", math: "P(x)=x^4-4x^3+5x^2-4x+4" },
            { text: "Прочитайте корни из исходного разложения на множители.", math: "r_1=r_2=2,\\quad r_3=i,\\quad r_4=-i" },
          ],
          answerMath: "P(x)=x^4-4x^3+5x^2-4x+4;\\quad 2,2,i,-i",
          conclusion: "С учётом кратности всего четыре корня — столько же, какова степень многочлена.",
        },
      ],
    },
    {
      title: "Тождества многочленов и формулы Виета",
      summary:
        "Формулы Виета связывают коэффициенты с суммами и произведениями корней, поэтому не всегда нужно находить корни по отдельности. Алгебраические тождества помогают быстро вычислять симметричные выражения от комплексных корней.",
      formula:
        "x^3-s_1x^2+s_2x-s_3=0\\;\\Longrightarrow\\;\\sum r_j=s_1,\\quad\\sum_{j<k}r_jr_k=s_2,\\quad\\prod r_j=s_3",
      examples: [
        {
          title: "Сумма и произведение пары корней",
          prompt: "Пусть $\\alpha$ и $\\beta$ — корни $x^2+4x+13=0$. Найдите их сумму и произведение.",
          questionMath: "x^2+4x+13=0",
          steps: [
            { text: "Сравните коэффициенты с $x^2-(\\alpha+\\beta)x+\\alpha\\beta$.", math: "x^2+4x+13=x^2-(-4)x+13" },
            { text: "Найдите сумму корней по коэффициенту при $x$.", math: "\\alpha+\\beta=-4" },
            { text: "Найдите произведение корней по свободному члену.", math: "\\alpha\\beta=13" },
          ],
          answerMath: "\\alpha+\\beta=-4,\\quad\\alpha\\beta=13",
          conclusion: "Соотношения Виета действуют и тогда, когда корни комплексные.",
        },
        {
          title: "Сумма квадратов корней кубического уравнения",
          prompt: "Пусть корни — $\\alpha$, $\\beta$, $\\gamma$. Найдите $\\alpha^2+\\beta^2+\\gamma^2$, не вычисляя корни по отдельности.",
          questionMath: "x^3-3x^2+4x-2=0",
          steps: [
            { text: "По Виету найдите сумму корней и сумму попарных произведений.", math: "\\alpha+\\beta+\\gamma=3,\\quad\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=4" },
            { text: "Раскройте квадрат суммы корней.", math: "(\\alpha+\\beta+\\gamma)^2=\\alpha^2+\\beta^2+\\gamma^2+2(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)" },
            { text: "Выразите сумму квадратов и подставьте значения.", math: "\\alpha^2+\\beta^2+\\gamma^2=3^2-2(4)=1" },
          ],
          answerMath: "\\alpha^2+\\beta^2+\\gamma^2=1",
          conclusion: "Тождество для квадрата суммы позволяет не решать кубическое уравнение.",
        },
        {
          title: "Применяем тождество суммы кубов",
          prompt: "При $x=1+i$, $y=1-i$, $z=-2$ проверьте равенство, вычислив обе его части.",
          questionMath: "x^3+y^3+z^3-3xyz=(x+y+z)(x^2+y^2+z^2-xy-yz-zx)",
          steps: [
            { text: "Найдите сумму трёх чисел.", math: "x+y+z=(1+i)+(1-i)-2=0" },
            { text: "Первый множитель справа равен нулю, значит вся правая часть равна нулю.", math: "(x+y+z)(x^2+y^2+z^2-xy-yz-zx)=0" },
            { text: "Проверьте левую часть, используя произведение $xyz=-4$.", math: "x^3+y^3+z^3=-12,\\quad -12-3(-4)=0" },
          ],
          answerMath: "x^3+y^3+z^3-3xyz=0",
          conclusion: "Это тождество верно и для действительных, и для комплексных чисел.",
        },
      ],
    },
  ],
  examplesTitle: "Примеры с решениями",
  questionLabel: "Задача",
  solutionLabel: "Решение по шагам",
  answerLabel: "Ответ",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  formulaLabel: "Основная формула",
  visualTitle: "Студия сопряжённых корней",
  visualIntro:
    "Перемещайте действительный корень, а также действительную и мнимую части сопряжённой пары. Корни движутся на комплексной плоскости, а коэффициенты приведённого кубического многочлена обновляются.",
  chartAria: "Интерактивная диаграмма Аргана с одним действительным корнем и парой комплексных сопряжённых корней.",
  realAxis: "Действительная ось",
  imaginaryAxis: "Мнимая ось",
  realRootLabel: "Действительный корень",
  pairRealLabel: "Действительная часть пары",
  pairImaginaryLabel: "Модуль мнимой части",
  rootsOutput: "Корни многочлена",
  polynomialOutput: "Полученный приведённый многочлен",
  reset: "Сбросить",
  tipTitle: "Полезный совет",
  tip:
    "Если все коэффициенты многочлена действительные, у каждого невещественного корня есть сопряжённый. В формулах Виета следите за знаками: приведённый кубический многочлен имеет вид $x^3-s_1x^2+s_2x-s_3$.",
  outroTitle: "Корни и коэффициенты подсказывают друг другу!",
  outro:
    "Перемещайте корни в студии. Посмотрите, как сопряжённая пара сохраняет действительность коэффициентов, а изменение корней меняет коэффициенты по формулам Виета.",
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, LessonCopy>;

const InlineMathText = ({ text }: { text: string }) => (
  <>
    {text.split(/(\$[^$]+\$)/g).map((part, index) =>
      part.startsWith("$") && part.endsWith("$")
        ? <InlineMath key={index} math={part.slice(1, -1)} />
        : part,
    )}
  </>
);

const localizeFormula = (formula: string, language: Language) =>
  language === "id" || language === "ru"
    ? formula.replace(/(\d)\.(\d)/g, "$1{,}")
    : formula;

const rounded = (value: number) =>
  Math.abs(value) < 0.005 ? 0 : Number(value.toFixed(2));

const formulaNumber = (value: number, language: Language) => {
  const text = String(rounded(value));
  return language === "id" || language === "ru"
    ? text.replace(".", "{,}")
    : text;
};

const formatComplex = (real: number, imaginary: number, language: Language) => {
  const a = rounded(real);
  const b = rounded(imaginary);
  const aText = formulaNumber(a, language);
  const bText = formulaNumber(Math.abs(b), language);
  if (b === 0) return aText;
  const imaginaryPart = `${Math.abs(b) === 1 ? "" : bText}i`;
  if (a === 0) return `${b < 0 ? "-" : ""}${imaginaryPart}`;
  return `${aText}${b < 0 ? "-" : "+"}${imaginaryPart}`;
};

const signedTerm = (coefficient: number, variable: string, language: Language) => {
  const value = rounded(coefficient);
  if (value === 0) return "";
  const sign = value < 0 ? "-" : "+";
  const magnitude = Math.abs(value);
  const coefficientText = variable && magnitude === 1
    ? ""
    : formulaNumber(magnitude, language);
  return `${sign}${coefficientText}${variable}`;
};

const ComplexPolynomialExplorer = ({
  copy,
  language,
}: {
  copy: LessonCopy;
  language: Language;
}) => {
  const [realRoot, setRealRoot] = useState(2);
  const [pairReal, setPairReal] = useState(1);
  const [pairImaginary, setPairImaginary] = useState(2);
  const pairModulusSquared = pairReal ** 2 + pairImaginary ** 2;
  const coefficient2 = -2 * pairReal - realRoot;
  const coefficient1 = pairModulusSquared + 2 * realRoot * pairReal;
  const coefficient0 = -realRoot * pairModulusSquared;
  const polynomialMath =
    `P(x)=x^3${signedTerm(coefficient2, "x^2", language)}${signedTerm(coefficient1, "x", language)}${signedTerm(coefficient0, "", language)}`;
  const rootsMath =
    `\\{${formulaNumber(realRoot, language)},\\;${formatComplex(pairReal, pairImaginary, language)},\\;${formatComplex(pairReal, -pairImaginary, language)}\\}`;
  const extent = Math.max(3, Math.ceil(Math.max(Math.abs(realRoot), Math.abs(pairReal), pairImaginary)));
  const scale = 112 / extent;
  const origin = { x: 180, y: 145 };
  const endpoint = (real: number, imaginary: number) => ({
    x: origin.x + real * scale,
    y: origin.y - imaginary * scale,
  });
  const realPoint = endpoint(realRoot, 0);
  const upperPoint = endpoint(pairReal, pairImaginary);
  const lowerPoint = endpoint(pairReal, -pairImaginary);
  const ticks = Array.from({ length: extent * 2 + 1 }, (_, index) => index - extent);
  const sliders = [
    { key: "realRoot" as const, label: copy.realRootLabel, value: realRoot, setValue: setRealRoot },
    { key: "pairReal" as const, label: copy.pairRealLabel, value: pairReal, setValue: setPairReal },
    { key: "pairImaginary" as const, label: copy.pairImaginaryLabel, value: pairImaginary, setValue: setPairImaginary },
  ];

  return (
    <section className="overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-slate-900/95 via-indigo-950/80 to-slate-900/95 p-5 shadow-xl shadow-indigo-950/30 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-cyan-200" aria-hidden="true" />
        <h2 className="font-display text-xl font-black text-white sm:text-2xl">{copy.visualTitle}</h2>
      </div>
      <p className="mb-5 text-sm leading-6 text-slate-300">{copy.visualIntro}</p>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(270px,0.85fr)]">
        <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-2 sm:p-4">
          <svg
            viewBox="0 0 360 290"
            role="img"
            aria-label={copy.chartAria}
            className="h-auto w-full"
          >
            <defs>
              <radialGradient id="poly-root-real">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="100%" stopColor="#f59e0b" />
              </radialGradient>
              <radialGradient id="poly-root-upper">
                <stop offset="0%" stopColor="#a5f3fc" />
                <stop offset="100%" stopColor="#06b6d4" />
              </radialGradient>
              <radialGradient id="poly-root-lower">
                <stop offset="0%" stopColor="#fbcfe8" />
                <stop offset="100%" stopColor="#ec4899" />
              </radialGradient>
            </defs>
            <rect x="12" y="12" width="336" height="266" rx="18" fill="#0b1220" />
            {ticks.map((tick) => {
              const x = origin.x + tick * scale;
              const y = origin.y - tick * scale;
              return (
                <g key={tick}>
                  <line x1={x} y1="28" x2={x} y2="260" stroke="#334155" strokeWidth="1" />
                  <line x1="25" y1={y} x2="335" y2={y} stroke="#334155" strokeWidth="1" />
                </g>
              );
            })}
            <line x1="25" y1={origin.y} x2="335" y2={origin.y} stroke="#e2e8f0" strokeWidth="1.5" />
            <line x1={origin.x} y1="260" x2={origin.x} y2="28" stroke="#e2e8f0" strokeWidth="1.5" />
            <text x="329" y={origin.y - 9} textAnchor="end" fill="#e2e8f0" fontSize="10">{copy.realAxis}</text>
            <text x={origin.x + 8} y="25" fill="#e2e8f0" fontSize="10">{copy.imaginaryAxis}</text>
            {([
              { point: realPoint, gradient: "url(#poly-root-real)", color: "#f59e0b" },
              { point: upperPoint, gradient: "url(#poly-root-upper)", color: "#06b6d4" },
              { point: lowerPoint, gradient: "url(#poly-root-lower)", color: "#ec4899" },
            ]).map(({ point, gradient, color }, index) => (
              <g key={index}>
                <line
                  x1={origin.x}
                  y1={origin.y}
                  x2={point.x}
                  y2={point.y}
                  stroke={color}
                  strokeWidth="2.5"
                  strokeDasharray={index === 0 ? undefined : "5 4"}
                  style={{ transition: "x2 350ms ease, y2 350ms ease" }}
                />
                <circle cx={point.x} cy={point.y} r="8" fill={gradient} stroke="#fff" strokeWidth="1.5">
                  <animate attributeName="r" values="6;9;6" dur={`${1.2 + index * 0.25}s`} repeatCount="indefinite" />
                </circle>
              </g>
            ))}
            <circle cx={origin.x} cy={origin.y} r="4" fill="#f8fafc" />
          </svg>
          <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-slate-200">
            <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-amber-400" />{copy.realRootLabel}</span>
            <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-cyan-400" />{copy.pairRealLabel}</span>
            <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-pink-400" />{copy.pairImaginaryLabel}</span>
          </div>
        </div>
        <div className="space-y-3">
          {sliders.map(({ key, label, value, setValue }) => {
            const min = key === "pairImaginary" ? 0.5 : -3;
            const max = 3;
            return (
              <label key={key} className="block rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-slate-300">
                <span className="mb-2 flex justify-between gap-2">
                  <span>{label}</span>
                  <output className="font-bold text-white">
                    <InlineMath math={formulaNumber(value, language)} />
                  </output>
                </span>
                <input
                  type="range"
                  min={min}
                  max={max}
                  step="0.5"
                  value={value}
                  onChange={(event) => setValue(Number(event.currentTarget.value))}
                  aria-label={label}
                  className="w-full accent-cyan-300"
                />
              </label>
            );
          })}
          <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-cyan-100">{copy.rootsOutput}</p>
            <div className="overflow-x-auto text-cyan-50">
              <BlockMath math={localizeFormula(rootsMath, language)} />
            </div>
            <p className="mb-2 mt-4 text-xs font-black uppercase tracking-wider text-amber-100">{copy.polynomialOutput}</p>
            <div className="overflow-x-auto text-amber-50">
              <BlockMath math={localizeFormula(polynomialMath, language)} />
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setRealRoot(2);
              setPairReal(1);
              setPairImaginary(2);
            }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-slate-200 transition-colors hover:bg-white/10"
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
  example,
  index,
  copy,
  language,
}: {
  example: ExampleCopy;
  index: number;
  copy: LessonCopy;
  language: Language;
}) => {
  const levels = [copy.easyLabel, copy.mediumLabel, copy.hardLabel];
  const difficultyStyles = [
    "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
    "border-amber-300/25 bg-amber-300/10 text-amber-100",
    "border-rose-300/25 bg-rose-300/10 text-rose-100",
  ];

  return (
    <article className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-lg shadow-black/10 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-lg font-black text-white">{example.title}</h3>
        <span className={`rounded-full border px-3 py-1 text-xs font-black ${difficultyStyles[index]}`}>
          {levels[index]}
        </span>
      </div>
      <p className="mb-2 text-sm leading-6 text-slate-300">
        {copy.questionLabel}: <InlineMathText text={example.prompt} />
      </p>
      <div className="mb-4 overflow-x-auto rounded-2xl border border-sky-300/15 bg-sky-300/5 px-2 py-1 text-sky-50">
        <BlockMath math={localizeFormula(example.questionMath, language)} />
      </div>
      <div className="mb-4 rounded-2xl border border-violet-300/15 bg-violet-300/5 p-4">
        <p className="mb-3 text-xs font-black uppercase tracking-wider text-violet-200">{copy.solutionLabel}</p>
        <ol className="space-y-3">
          {example.steps.map((step, stepIndex) => (
            <li key={`${example.title}-${stepIndex}`} className="rounded-xl bg-slate-950/50 p-3">
              <p className="mb-1 text-sm leading-6 text-slate-200">
                {stepIndex + 1}. <InlineMathText text={step.text} />
              </p>
              <div className="overflow-x-auto text-violet-50">
                <BlockMath math={localizeFormula(step.math, language)} />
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
        <p className="text-sm leading-6 text-slate-200"><InlineMathText text={example.conclusion} /></p>
      </div>
    </article>
  );
};

const SmaKompleksPolinomialAkarPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);

  return (
    <div className="animation-submaterial-route sma-statistika-route relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/bilangan-kompleks" />
      <main className="relative z-10 mx-auto w-full max-w-5xl space-y-6 px-4 pb-14 pt-20 sm:px-6">
        <header className="relative overflow-hidden rounded-3xl border border-indigo-300/20 bg-gradient-to-br from-indigo-950/90 via-slate-900/90 to-cyan-950/80 p-5 shadow-2xl shadow-indigo-950/30 sm:p-8">
          <div className="absolute -right-7 -top-8 opacity-35" aria-hidden="true">
            <svg viewBox="0 0 180 140" className="w-44">
              <path d="M28 72 H152 M90 20 V124" stroke="#475569" strokeWidth="2" />
              <path d="M90 72 L122 42 M90 72 L122 102" stroke="#67e8f9" strokeWidth="3" strokeDasharray="5 4" />
              <circle cx="122" cy="42" r="9" fill="#22d3ee">
                <animate attributeName="r" values="7;10;7" dur="1.3s" repeatCount="indefinite" />
              </circle>
              <circle cx="122" cy="102" r="9" fill="#ec4899">
                <animate attributeName="r" values="10;7;10" dur="1.3s" repeatCount="indefinite" />
              </circle>
              <circle cx="90" cy="72" r="9" fill="#facc15" />
              <circle cx="87" cy="70" r="1.4" fill="#713f12" />
              <circle cx="93" cy="70" r="1.4" fill="#713f12" />
              <path d="M86 76 Q90 80 94 76" fill="none" stroke="#713f12" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-300/10 px-3 py-1.5 text-[10px] font-black tracking-[0.16em] text-cyan-100 sm:text-xs">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.eyebrow}
            </div>
            <h1 className="max-w-3xl font-display text-2xl font-black leading-tight text-white sm:text-4xl">{copy.title}</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">{copy.intro}</p>
          </div>
        </header>

        <section className="rounded-3xl border border-violet-300/20 bg-violet-500/10 p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-200" aria-hidden="true" />
            <h2 className="font-display text-xl font-black text-violet-100">{copy.summaryTitle}</h2>
          </div>
          <p className="text-sm leading-7 text-slate-200"><InlineMathText text={copy.summary} /></p>
        </section>

        <ComplexPolynomialExplorer copy={copy} language={language} />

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
              <p className="mb-4 text-sm leading-7 text-slate-200"><InlineMathText text={section.summary} /></p>
              <p className="mb-2 text-xs font-black uppercase tracking-wider text-cyan-100">{copy.formulaLabel}</p>
              <div className="overflow-x-auto text-white">
                <BlockMath math={localizeFormula(section.formula, language)} />
              </div>
            </div>
            <h3 className="font-display text-lg font-black text-white">{copy.examplesTitle}</h3>
            <div className="grid gap-4">
              {section.examples.map((example, exampleIndex) => (
                <ExampleCard
                  key={example.title}
                  example={example}
                  index={exampleIndex}
                  copy={copy}
                  language={language}
                />
              ))}
            </div>
          </section>
        ))}

        <aside className="rounded-3xl border border-amber-300/20 bg-amber-400/10 p-5 sm:p-6">
          <h2 className="mb-2 font-display text-lg font-black text-amber-100">{copy.tipTitle}</h2>
          <blockquote className="text-sm leading-7 text-amber-50"><InlineMathText text={copy.tip} /></blockquote>
        </aside>
        <footer className="rounded-3xl border border-pink-300/20 bg-gradient-to-r from-pink-500/10 to-violet-500/10 p-5 sm:p-6">
          <h2 className="mb-2 font-display text-lg font-black text-white">{copy.outroTitle}</h2>
          <p className="text-sm leading-7 text-slate-200">{copy.outro}</p>
        </footer>
        <div className="flex justify-start">
          <a
            href="/ruang-untuk-guru/sma/buku-animasi/bilangan-kompleks"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-slate-200 transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {copy.back}
          </a>
        </div>
      </main>
    </div>
  );
};

export default SmaKompleksPolinomialAkarPage;
