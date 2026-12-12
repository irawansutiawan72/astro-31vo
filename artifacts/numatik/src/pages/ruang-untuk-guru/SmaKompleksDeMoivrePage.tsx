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
  title: "Teorema De Moivre: Pemangkatan Bilangan Kompleks",
  eyebrow: "BILANGAN KOMPLEKS · PEMINATAN MIPA · BUKU ANIMASI SMA",
  intro:
    "Pangkat bilangan kompleks kelihatannya bisa bikin hitungan melebar. Kabar baiknya, bentuk polar punya jalan pintas yang asyik: pangkatkan modulus, lalu kalikan argumennya. Yuk, putar sudutnya dan temukan hasilnya!",
  back: "Kembali ke Bilangan Kompleks",
  summaryTitle: "Ringkasan Intisari",
  summary:
    "Jika $z=r(\\cos\\theta+i\\sin\\theta)$, maka untuk pangkat bulat $n$, $z^n=r^n(\\cos n\\theta+i\\sin n\\theta)$. Modulus dipangkatkan, sedangkan argumen dikalikan dengan pangkat.",
  sections: [
    {
      title: "Mengenal Teorema De Moivre",
      summary:
        "Teorema De Moivre merangkum perkalian berulang dalam bentuk polar. Untuk bilangan tak nol, pangkat bulat membuat modulus berpangkat dan sudut berputar sebanyak $n$ kali. Jika pangkat negatif, bilangan dasarnya harus tak nol.",
      formula:
        "\\left[r(\\cos\\theta+i\\sin\\theta)\\right]^n=r^n\\left(\\cos(n\\theta)+i\\sin(n\\theta)\\right),\\quad n\\in\\mathbb{Z}",
      examples: [
        {
          title: "Pangkat dua pada lingkaran satuan",
          prompt: "Gunakan Teorema De Moivre untuk menghitung kuadrat bilangan berikut.",
          questionMath: "z=\\cos 30^\\circ+i\\sin 30^\\circ",
          steps: [
            { text: "Modulusnya satu, jadi modulus kuadrat tetap satu.", math: "|z^2|=1^2=1" },
            { text: "Kalikan argumen dengan pangkat dua.", math: "2\\cdot30^\\circ=60^\\circ" },
            { text: "Masukkan modulus dan sudut baru.", math: "z^2=\\cos60^\\circ+i\\sin60^\\circ" },
          ],
          answerMath: "z^2=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i",
          conclusion: "Pangkat dua menggandakan sudut dari $30^\\circ$ menjadi $60^\\circ$.",
        },
        {
          title: "Modulus ikut dipangkatkan",
          prompt: "Hitung pangkat tiga bilangan kompleks dalam bentuk polar ini.",
          questionMath: "z=2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right)",
          steps: [
            { text: "Pangkatkan modulusnya.", math: "2^3=8" },
            { text: "Kalikan argumennya dengan tiga.", math: "3\\cdot\\frac{\\pi}{6}=\\frac{\\pi}{2}" },
            { text: "Evaluasi sinus dan kosinus pada sudut baru.", math: "z^3=8\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
          ],
          answerMath: "z^3=8i",
          conclusion: "Hasilnya bermodulus $8$ dan menunjuk ke arah sumbu imajiner positif.",
        },
        {
          title: "Menangani kuadran dan sudut berulang",
          prompt: "Tentukan nilai $(-1+i)^5$ dengan bentuk polar.",
          questionMath: "z=-1+i",
          steps: [
            { text: "Tentukan modulus dan argumen bilangan pada kuadran II.", math: "|z|=\\sqrt{2},\\quad\\arg(z)=\\frac{3\\pi}{4}" },
            { text: "Pangkatkan modulus dan kalikan argumen dengan lima.", math: "|z^5|=(\\sqrt{2})^5=4\\sqrt{2},\\quad5\\cdot\\frac{3\\pi}{4}=\\frac{15\\pi}{4}" },
            { text: "Kurangi satu putaran penuh $2\\pi$ untuk memperoleh sudut searah yang lebih sederhana.", math: "\\frac{15\\pi}{4}-4\\pi=-\\frac{\\pi}{4}" },
            { text: "Ubah kembali ke bentuk aljabar.", math: "z^5=4\\sqrt{2}\\left(\\cos\\left(-\\frac{\\pi}{4}\\right)+i\\sin\\left(-\\frac{\\pi}{4}\\right)\\right)" },
          ],
          answerMath: "(-1+i)^5=4-4i",
          conclusion: "Mengurangi argumen dengan kelipatan $2\\pi$ mengubah penulisannya, bukan arahnya.",
        },
      ],
    },
    {
      title: "Menghitung Pangkat dalam Bentuk Polar",
      summary:
        "Untuk menghitung $z^n$, pisahkan dua pekerjaan: hitung $r^n$, lalu cari sudut $n\\theta$. Sudut hasil boleh lebih dari satu putaran; sederhanakan dengan menambah atau mengurangi kelipatan $2\\pi$.",
      formula:
        "|z^n|=|z|^n,\\quad\\arg(z^n)=n\\arg(z)\\pmod{2\\pi}",
      examples: [
        {
          title: "Pangkat empat dari bentuk aljabar",
          prompt: "Hitung $(1+i)^4$ tanpa mengalikan berulang kali.",
          questionMath: "z=1+i",
          steps: [
            { text: "Ubah ke bentuk polar: modulusnya $\\sqrt{2}$ dan argumennya $\\pi/4$.", math: "z=\\sqrt{2}\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)" },
            { text: "Pangkatkan modulus dan kalikan argumen dengan empat.", math: "|z^4|=(\\sqrt{2})^4=4,\\quad4\\cdot\\frac{\\pi}{4}=\\pi" },
            { text: "Evaluasi bentuk polar pada sudut $\\pi$.", math: "z^4=4(\\cos\\pi+i\\sin\\pi)" },
          ],
          answerMath: "(1+i)^4=-4",
          conclusion: "Satu langkah De Moivre menggantikan empat kali perkalian aljabar.",
        },
        {
          title: "Menyederhanakan sudut lebih dari satu putaran",
          prompt: "Tentukan bentuk aljabar dari pangkat empat bilangan polar berikut.",
          questionMath: "z=3\\left(\\cos\\frac{2\\pi}{3}+i\\sin\\frac{2\\pi}{3}\\right)",
          steps: [
            { text: "Pangkatkan modulus dan kalikan argumen dengan empat.", math: "3^4=81,\\quad4\\cdot\\frac{2\\pi}{3}=\\frac{8\\pi}{3}" },
            { text: "Kurangi satu putaran $2\\pi$ agar sudutnya lebih sederhana.", math: "\\frac{8\\pi}{3}-2\\pi=\\frac{2\\pi}{3}" },
            { text: "Gunakan nilai sinus dan kosinus sudut $2\\pi/3$.", math: "z^4=81\\left(-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i\\right)" },
          ],
          answerMath: "z^4=-\\frac{81}{2}+\\frac{81\\sqrt{3}}{2}i",
          conclusion: "Modulus hasilnya $81$, sedangkan arah akhirnya sama dengan sudut $2\\pi/3$.",
        },
        {
          title: "Pangkat besar dengan sudut negatif",
          prompt: "Hitung $(\\sqrt{3}-i)^9$ menggunakan modulus dan argumen.",
          questionMath: "z=\\sqrt{3}-i",
          steps: [
            { text: "Bilangan berada di kuadran IV dengan modulus dua dan argumen $-\\pi/6$.", math: "z=2\\left(\\cos\\left(-\\frac{\\pi}{6}\\right)+i\\sin\\left(-\\frac{\\pi}{6}\\right)\\right)" },
            { text: "Pangkatkan modulus dan kalikan argumennya dengan sembilan.", math: "|z^9|=2^9=512,\\quad9\\left(-\\frac{\\pi}{6}\\right)=-\\frac{3\\pi}{2}" },
            { text: "Sudut $-3\\pi/2$ searah dengan $\\pi/2$.", math: "z^9=512\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
          ],
          answerMath: "(\\sqrt{3}-i)^9=512i",
          conclusion: "Sudut negatif juga boleh langsung dipangkatkan; pastikan kuadran awalnya tepat.",
        },
      ],
    },
    {
      title: "Membuka Identitas Trigonometri dengan De Moivre",
      summary:
        "Saat bentuk De Moivre dikembangkan dengan aljabar, bagian real dan imajinernya menghasilkan identitas sudut ganda dan sudut rangkap tiga. Ini cara seru menghubungkan bilangan kompleks dengan trigonometri.",
      formula:
        "\\cos(n\\theta)+i\\sin(n\\theta)=(\\cos\\theta+i\\sin\\theta)^n",
      examples: [
        {
          title: "Menemukan identitas sudut ganda",
          prompt: "Turunkan rumus $\\cos2\\theta$ dan $\\sin2\\theta$ dari pangkat dua.",
          questionMath: "(\\cos\\theta+i\\sin\\theta)^2=\\cos2\\theta+i\\sin2\\theta",
          steps: [
            { text: "Kembangkan ruas kiri seperti kuadrat binom.", math: "\\cos^2\\theta+2i\\sin\\theta\\cos\\theta+i^2\\sin^2\\theta" },
            { text: "Gunakan $i^2=-1$ lalu kelompokkan bagian real dan imajiner.", math: "(\\cos^2\\theta-\\sin^2\\theta)+i(2\\sin\\theta\\cos\\theta)" },
            { text: "Cocokkan bagian real dan imajiner kedua ruas.", math: "\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta,\\quad\\sin2\\theta=2\\sin\\theta\\cos\\theta" },
          ],
          answerMath: "\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta,\\quad\\sin2\\theta=2\\sin\\theta\\cos\\theta",
          conclusion: "Satu pengembangan kompleks memberi dua identitas trigonometri sekaligus.",
        },
        {
          title: "Menemukan identitas sudut rangkap tiga",
          prompt: "Gunakan pangkat tiga untuk memperoleh rumus $\\cos3\\theta$ dan $\\sin3\\theta$.",
          questionMath: "(\\cos\\theta+i\\sin\\theta)^3=\\cos3\\theta+i\\sin3\\theta",
          steps: [
            { text: "Kembangkan kubus dan pisahkan suku real serta imajiner.", math: "\\cos^3\\theta-3\\cos\\theta\\sin^2\\theta+i(3\\cos^2\\theta\\sin\\theta-\\sin^3\\theta)" },
            { text: "Samakan bagian real dengan bagian real ruas kanan.", math: "\\cos3\\theta=\\cos^3\\theta-3\\cos\\theta\\sin^2\\theta" },
            { text: "Samakan bagian imajiner dan gunakan $\\sin^2\\theta=1-\\cos^2\\theta$ atau $\\cos^2\\theta=1-\\sin^2\\theta$.", math: "\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta" },
          ],
          answerMath: "\\cos3\\theta=4\\cos^3\\theta-3\\cos\\theta,\\quad\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta",
          conclusion: "Bentuk-bentuk setara dapat dipilih sesuai fungsi yang ingin disederhanakan.",
        },
        {
          title: "Pangkat besar dan bentuk aljabar",
          prompt: "Tentukan $(-\\sqrt{3}+i)^8$ dalam bentuk $a+bi$.",
          questionMath: "z=-\\sqrt{3}+i",
          steps: [
            { text: "Tentukan bentuk polar di kuadran II.", math: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
            { text: "Pangkatkan modulus dan kalikan sudut dengan delapan.", math: "|z^8|=2^8=256,\\quad8\\cdot\\frac{5\\pi}{6}=\\frac{20\\pi}{3}" },
            { text: "Kurangi tiga putaran penuh $6\\pi$ lalu ubah ke bentuk aljabar.", math: "\\frac{20\\pi}{3}-6\\pi=\\frac{2\\pi}{3},\\quad z^8=256\\left(-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i\\right)" },
          ],
          answerMath: "(-\\sqrt{3}+i)^8=-128+128\\sqrt{3}i",
          conclusion: "Bentuk polar menjaga hitungan pangkat besar tetap ringkas dan mudah diperiksa.",
        },
      ],
    },
  ] satisfies SectionCopy[],
  examplesTitle: "Contoh dan Pembahasan",
  questionLabel: "Soal",
  solutionLabel: "Langkah demi langkah",
  answerLabel: "Jawaban",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  formulaLabel: "Rumus inti",
  visualTitle: "Studio Putar De Moivre",
  visualIntro:
    "Atur modulus, sudut, dan pangkatnya. Lihat titik bilangan asal dan titik hasil berpindah pada bidang kompleks saat sudut diputar sebanyak pangkatnya.",
  chartAria: "Diagram Argand interaktif yang membandingkan bilangan kompleks dengan hasil pangkatnya.",
  realAxis: "Sumbu real",
  imaginaryAxis: "Sumbu imajiner",
  modulusLabel: "Modulus bilangan asal",
  angleLabel: "Argumen bilangan asal (derajat)",
  exponentLabel: "Pangkat bulat positif",
  polarOutput: "Hasil bentuk polar",
  rectangularOutput: "Hasil bentuk aljabar",
  originalLegend: "Bilangan asal",
  powerLegend: "Hasil pangkat",
  reset: "Atur ulang",
  tipTitle: "Trik jitu",
  tip:
    "Jangan lupa dua aturan yang berjalan bersamaan: modulus dipangkatkan, argumen dikalikan pangkat. Setelah itu, sederhanakan sudut dengan kelipatan $2\\pi$ jika diperlukan. Untuk pangkat negatif, pastikan bilangan asal bukan nol.",
  outroTitle: "Sudutnya berputar, hitungannya makin ringkas!",
  outro:
    "Coba beberapa nilai pangkat di Studio. Perhatikan bagaimana panjang berubah menjadi $r^n$ dan arah berputar menjadi $n\\theta$. Kamu juga bisa memakai ide yang sama untuk menemukan identitas trigonometri.",
};

type LessonCopy = typeof id;

const en: LessonCopy = {
  title: "De Moivre’s Theorem: Powers of Complex Numbers",
  eyebrow: "COMPLEX NUMBERS · MATHEMATICS SPECIALIZATION · HIGH SCHOOL ANIMATED BOOK",
  intro:
    "Raising a complex number to a power can look like a lot of expanding. Good news: polar form gives us a neat shortcut—raise the modulus and multiply the argument. Let’s spin the angle and find the result!",
  back: "Back to Complex Numbers",
  summaryTitle: "Key Takeaways",
  summary:
    "If $z=r(\\cos\\theta+i\\sin\\theta)$, then for an integer power $n$, $z^n=r^n(\\cos n\\theta+i\\sin n\\theta)$. Raise the modulus to the power and multiply the argument by the exponent.",
  sections: [
    {
      title: "Meet De Moivre’s Theorem",
      summary:
        "De Moivre’s theorem compresses repeated multiplication in polar form. For a nonzero number, an integer power raises its modulus and rotates its angle $n$ times. A negative exponent requires a nonzero base.",
      formula:
        "\\left[r(\\cos\\theta+i\\sin\\theta)\\right]^n=r^n\\left(\\cos(n\\theta)+i\\sin(n\\theta)\\right),\\quad n\\in\\mathbb{Z}",
      examples: [
        {
          title: "Squaring a point on the unit circle",
          prompt: "Use De Moivre’s theorem to square this number.",
          questionMath: "z=\\cos 30^\\circ+i\\sin 30^\\circ",
          steps: [
            { text: "Its modulus is one, so the squared modulus is still one.", math: "|z^2|=1^2=1" },
            { text: "Multiply the argument by the exponent two.", math: "2\\cdot30^\\circ=60^\\circ" },
            { text: "Combine the modulus and new angle.", math: "z^2=\\cos60^\\circ+i\\sin60^\\circ" },
          ],
          answerMath: "z^2=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i",
          conclusion: "Squaring doubles the angle from $30^\\circ$ to $60^\\circ$.",
        },
        {
          title: "The modulus is powered too",
          prompt: "Find the cube of this complex number in polar form.",
          questionMath: "z=2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right)",
          steps: [
            { text: "Raise the modulus to the third power.", math: "2^3=8" },
            { text: "Multiply the argument by three.", math: "3\\cdot\\frac{\\pi}{6}=\\frac{\\pi}{2}" },
            { text: "Evaluate sine and cosine at the new angle.", math: "z^3=8\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
          ],
          answerMath: "z^3=8i",
          conclusion: "The result has modulus $8$ and points along the positive imaginary axis.",
        },
        {
          title: "Tracking the quadrant and repeated angles",
          prompt: "Find $(-1+i)^5$ using polar form.",
          questionMath: "z=-1+i",
          steps: [
            { text: "Find the modulus and argument of this quadrant-II number.", math: "|z|=\\sqrt{2},\\quad\\arg(z)=\\frac{3\\pi}{4}" },
            { text: "Raise the modulus and multiply the argument by five.", math: "|z^5|=(\\sqrt{2})^5=4\\sqrt{2},\\quad5\\cdot\\frac{3\\pi}{4}=\\frac{15\\pi}{4}" },
            { text: "Subtract one full turn $2\\pi$ to write a simpler coterminal angle.", math: "\\frac{15\\pi}{4}-4\\pi=-\\frac{\\pi}{4}" },
            { text: "Convert back to rectangular form.", math: "z^5=4\\sqrt{2}\\left(\\cos\\left(-\\frac{\\pi}{4}\\right)+i\\sin\\left(-\\frac{\\pi}{4}\\right)\\right)" },
          ],
          answerMath: "(-1+i)^5=4-4i",
          conclusion: "Subtracting a multiple of $2\\pi$ changes the angle’s notation, not its direction.",
        },
      ],
    },
    {
      title: "Calculating Powers in Polar Form",
      summary:
        "To calculate $z^n$, split the work in two: find $r^n$, then find the angle $n\\theta$. The resulting angle may pass several turns; add or subtract multiples of $2\\pi$ to simplify it.",
      formula:
        "|z^n|=|z|^n,\\quad\\arg(z^n)=n\\arg(z)\\pmod{2\\pi}",
      examples: [
        {
          title: "The fourth power from rectangular form",
          prompt: "Find $(1+i)^4$ without multiplying repeatedly.",
          questionMath: "z=1+i",
          steps: [
            { text: "Convert to polar form: the modulus is $\\sqrt{2}$ and the argument is $\\pi/4$.", math: "z=\\sqrt{2}\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)" },
            { text: "Raise the modulus and multiply the argument by four.", math: "|z^4|=(\\sqrt{2})^4=4,\\quad4\\cdot\\frac{\\pi}{4}=\\pi" },
            { text: "Evaluate the polar form at angle $\\pi$.", math: "z^4=4(\\cos\\pi+i\\sin\\pi)" },
          ],
          answerMath: "(1+i)^4=-4",
          conclusion: "One De Moivre calculation replaces four rounds of algebraic multiplication.",
        },
        {
          title: "Simplifying an angle beyond one turn",
          prompt: "Write the fourth power of this polar number in rectangular form.",
          questionMath: "z=3\\left(\\cos\\frac{2\\pi}{3}+i\\sin\\frac{2\\pi}{3}\\right)",
          steps: [
            { text: "Raise the modulus and multiply the argument by four.", math: "3^4=81,\\quad4\\cdot\\frac{2\\pi}{3}=\\frac{8\\pi}{3}" },
            { text: "Subtract one full turn $2\\pi$ to simplify the angle.", math: "\\frac{8\\pi}{3}-2\\pi=\\frac{2\\pi}{3}" },
            { text: "Use the sine and cosine values for angle $2\\pi/3$.", math: "z^4=81\\left(-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i\\right)" },
          ],
          answerMath: "z^4=-\\frac{81}{2}+\\frac{81\\sqrt{3}}{2}i",
          conclusion: "The result has modulus $81$, and its final direction matches angle $2\\pi/3$.",
        },
        {
          title: "A high power with a negative angle",
          prompt: "Find $(\\sqrt{3}-i)^9$ using modulus and argument.",
          questionMath: "z=\\sqrt{3}-i",
          steps: [
            { text: "The number is in quadrant IV, with modulus two and argument $-\\pi/6$.", math: "z=2\\left(\\cos\\left(-\\frac{\\pi}{6}\\right)+i\\sin\\left(-\\frac{\\pi}{6}\\right)\\right)" },
            { text: "Raise the modulus and multiply the argument by nine.", math: "|z^9|=2^9=512,\\quad9\\left(-\\frac{\\pi}{6}\\right)=-\\frac{3\\pi}{2}" },
            { text: "Angle $-3\\pi/2$ points in the same direction as $\\pi/2$.", math: "z^9=512\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
          ],
          answerMath: "(\\sqrt{3}-i)^9=512i",
          conclusion: "Negative angles work just as well—just identify the original quadrant correctly.",
        },
      ],
    },
    {
      title: "Unlocking Trigonometric Identities with De Moivre",
      summary:
        "Expanding De Moivre’s form algebraically produces double-angle and triple-angle identities from its real and imaginary parts. It’s a fun bridge between complex numbers and trigonometry.",
      formula:
        "\\cos(n\\theta)+i\\sin(n\\theta)=(\\cos\\theta+i\\sin\\theta)^n",
      examples: [
        {
          title: "Finding the double-angle identities",
          prompt: "Derive the formulas for $\\cos2\\theta$ and $\\sin2\\theta$ by squaring.",
          questionMath: "(\\cos\\theta+i\\sin\\theta)^2=\\cos2\\theta+i\\sin2\\theta",
          steps: [
            { text: "Expand the left side as a binomial square.", math: "\\cos^2\\theta+2i\\sin\\theta\\cos\\theta+i^2\\sin^2\\theta" },
            { text: "Use $i^2=-1$ and group real and imaginary parts.", math: "(\\cos^2\\theta-\\sin^2\\theta)+i(2\\sin\\theta\\cos\\theta)" },
            { text: "Match the real and imaginary parts on both sides.", math: "\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta,\\quad\\sin2\\theta=2\\sin\\theta\\cos\\theta" },
          ],
          answerMath: "\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta,\\quad\\sin2\\theta=2\\sin\\theta\\cos\\theta",
          conclusion: "One complex expansion gives us two trigonometric identities at once.",
        },
        {
          title: "Finding the triple-angle identities",
          prompt: "Use the cube to obtain formulas for $\\cos3\\theta$ and $\\sin3\\theta$.",
          questionMath: "(\\cos\\theta+i\\sin\\theta)^3=\\cos3\\theta+i\\sin3\\theta",
          steps: [
            { text: "Expand the cube and separate its real and imaginary terms.", math: "\\cos^3\\theta-3\\cos\\theta\\sin^2\\theta+i(3\\cos^2\\theta\\sin\\theta-\\sin^3\\theta)" },
            { text: "Match the real part with the real part on the right.", math: "\\cos3\\theta=\\cos^3\\theta-3\\cos\\theta\\sin^2\\theta" },
            { text: "Match imaginary parts and use $\\sin^2\\theta=1-\\cos^2\\theta$ or $\\cos^2\\theta=1-\\sin^2\\theta$.", math: "\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta" },
          ],
          answerMath: "\\cos3\\theta=4\\cos^3\\theta-3\\cos\\theta,\\quad\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta",
          conclusion: "Equivalent forms let you choose the expression that is easiest to use.",
        },
        {
          title: "A high power in rectangular form",
          prompt: "Write $(-\\sqrt{3}+i)^8$ in the form $a+bi$.",
          questionMath: "z=-\\sqrt{3}+i",
          steps: [
            { text: "Convert the quadrant-II number to polar form.", math: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
            { text: "Raise the modulus and multiply the angle by eight.", math: "|z^8|=2^8=256,\\quad8\\cdot\\frac{5\\pi}{6}=\\frac{20\\pi}{3}" },
            { text: "Subtract three full turns $6\\pi$ and convert to rectangular form.", math: "\\frac{20\\pi}{3}-6\\pi=\\frac{2\\pi}{3},\\quad z^8=256\\left(-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i\\right)" },
          ],
          answerMath: "(-\\sqrt{3}+i)^8=-128+128\\sqrt{3}i",
          conclusion: "Polar form keeps high powers compact and easy to check.",
        },
      ],
    },
  ] satisfies SectionCopy[],
  examplesTitle: "Examples and Solutions",
  questionLabel: "Question",
  solutionLabel: "Step-by-step solution",
  answerLabel: "Answer",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  formulaLabel: "Core formula",
  visualTitle: "De Moivre Spin Studio",
  visualIntro:
    "Adjust the modulus, angle, and exponent. Watch the original number and its power move on the complex plane as the angle turns by the exponent.",
  chartAria: "Interactive Argand diagram comparing a complex number with its power.",
  realAxis: "Real axis",
  imaginaryAxis: "Imaginary axis",
  modulusLabel: "Original number’s modulus",
  angleLabel: "Original argument (degrees)",
  exponentLabel: "Positive integer exponent",
  polarOutput: "Polar-form result",
  rectangularOutput: "Rectangular-form result",
  originalLegend: "Original number",
  powerLegend: "Power result",
  reset: "Reset",
  tipTitle: "Quick tip",
  tip:
    "Remember the two rules working together: raise the modulus to the power and multiply the argument by the exponent. Then simplify the angle by multiples of $2\\pi$ if needed. For a negative exponent, the original number must be nonzero.",
  outroTitle: "The angle spins while the arithmetic gets shorter!",
  outro:
    "Try a few exponents in the studio. Notice how the length becomes $r^n$ and the direction turns to $n\\theta$. You can use the same idea to discover trigonometric identities, too.",
};

const msMY: LessonCopy = {
  title: "Teorem De Moivre: Kuasa Nombor Kompleks",
  eyebrow: "NOMBOR KOMPLEKS · PENGKHUSUSAN MATEMATIK · BUKU ANIMASI SEKOLAH MENENGAH",
  intro:
    "Menaikkan nombor kompleks kepada kuasa boleh nampak seperti pengembangan yang panjang. Berita baik: bentuk kutub memberikan jalan pintas yang menarik—kuasakan modulus dan darabkan argumen. Jom putarkan sudut dan cari hasilnya!",
  back: "Kembali ke Nombor Kompleks",
  summaryTitle: "Inti Pati",
  summary:
    "Jika $z=r(\\cos\\theta+i\\sin\\theta)$, maka bagi kuasa integer $n$, $z^n=r^n(\\cos n\\theta+i\\sin n\\theta)$. Kuasakan modulus dan darabkan argumen dengan eksponen.",
  sections: [
    {
      title: "Kenali Teorem De Moivre",
      summary:
        "Teorem De Moivre meringkaskan pendaraban berulang dalam bentuk kutub. Bagi nombor bukan sifar, kuasa integer menaikkan modulus dan memutarkan sudut sebanyak $n$ kali. Kuasa negatif memerlukan asas bukan sifar.",
      formula:
        "\\left[r(\\cos\\theta+i\\sin\\theta)\\right]^n=r^n\\left(\\cos(n\\theta)+i\\sin(n\\theta)\\right),\\quad n\\in\\mathbb{Z}",
      examples: [
        {
          title: "Kuasa dua pada bulatan unit",
          prompt: "Gunakan Teorem De Moivre untuk mengira kuasa dua nombor ini.",
          questionMath: "z=\\cos 30^\\circ+i\\sin 30^\\circ",
          steps: [
            { text: "Modulusnya satu, jadi modulus kuasa duanya juga satu.", math: "|z^2|=1^2=1" },
            { text: "Darabkan argumen dengan eksponen dua.", math: "2\\cdot30^\\circ=60^\\circ" },
            { text: "Gabungkan modulus dengan sudut baharu.", math: "z^2=\\cos60^\\circ+i\\sin60^\\circ" },
          ],
          answerMath: "z^2=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i",
          conclusion: "Kuasa dua menggandakan sudut daripada $30^\\circ$ kepada $60^\\circ$.",
        },
        {
          title: "Modulus turut dikuasakan",
          prompt: "Cari kuasa tiga nombor kompleks dalam bentuk kutub ini.",
          questionMath: "z=2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right)",
          steps: [
            { text: "Kuasakan modulus dengan kuasa tiga.", math: "2^3=8" },
            { text: "Darabkan argumen dengan tiga.", math: "3\\cdot\\frac{\\pi}{6}=\\frac{\\pi}{2}" },
            { text: "Nilai sinus dan kosinus pada sudut baharu.", math: "z^3=8\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
          ],
          answerMath: "z^3=8i",
          conclusion: "Hasilnya bermodulus $8$ dan menghala ke paksi imajiner positif.",
        },
        {
          title: "Menjejaki kuadran dan sudut berulang",
          prompt: "Cari nilai $(-1+i)^5$ menggunakan bentuk kutub.",
          questionMath: "z=-1+i",
          steps: [
            { text: "Cari modulus dan argumen nombor di kuadran II.", math: "|z|=\\sqrt{2},\\quad\\arg(z)=\\frac{3\\pi}{4}" },
            { text: "Kuasakan modulus dan darabkan argumen dengan lima.", math: "|z^5|=(\\sqrt{2})^5=4\\sqrt{2},\\quad5\\cdot\\frac{3\\pi}{4}=\\frac{15\\pi}{4}" },
            { text: "Tolak satu putaran penuh $2\\pi$ untuk mendapatkan sudut sehala yang lebih ringkas.", math: "\\frac{15\\pi}{4}-4\\pi=-\\frac{\\pi}{4}" },
            { text: "Tukarkan semula kepada bentuk algebra.", math: "z^5=4\\sqrt{2}\\left(\\cos\\left(-\\frac{\\pi}{4}\\right)+i\\sin\\left(-\\frac{\\pi}{4}\\right)\\right)" },
          ],
          answerMath: "(-1+i)^5=4-4i",
          conclusion: "Menolak gandaan $2\\pi$ mengubah cara sudut ditulis, bukan arahnya.",
        },
      ],
    },
    {
      title: "Mengira Kuasa dalam Bentuk Kutub",
      summary:
        "Untuk mengira $z^n$, bahagikan kerja kepada dua: cari $r^n$, kemudian sudut $n\\theta$. Sudut hasil boleh melebihi satu putaran; tambah atau tolak gandaan $2\\pi$ untuk meringkaskannya.",
      formula:
        "|z^n|=|z|^n,\\quad\\arg(z^n)=n\\arg(z)\\pmod{2\\pi}",
      examples: [
        {
          title: "Kuasa empat daripada bentuk algebra",
          prompt: "Cari $(1+i)^4$ tanpa mendarab berulang kali.",
          questionMath: "z=1+i",
          steps: [
            { text: "Tukarkan kepada bentuk kutub: modulusnya $\\sqrt{2}$ dan argumennya $\\pi/4$.", math: "z=\\sqrt{2}\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)" },
            { text: "Kuasakan modulus dan darabkan argumen dengan empat.", math: "|z^4|=(\\sqrt{2})^4=4,\\quad4\\cdot\\frac{\\pi}{4}=\\pi" },
            { text: "Nilai bentuk kutub pada sudut $\\pi$.", math: "z^4=4(\\cos\\pi+i\\sin\\pi)" },
          ],
          answerMath: "(1+i)^4=-4",
          conclusion: "Satu pengiraan De Moivre menggantikan empat pusingan pendaraban algebra.",
        },
        {
          title: "Memudahkan sudut melebihi satu putaran",
          prompt: "Tulis kuasa empat nombor kutub ini dalam bentuk algebra.",
          questionMath: "z=3\\left(\\cos\\frac{2\\pi}{3}+i\\sin\\frac{2\\pi}{3}\\right)",
          steps: [
            { text: "Kuasakan modulus dan darabkan argumen dengan empat.", math: "3^4=81,\\quad4\\cdot\\frac{2\\pi}{3}=\\frac{8\\pi}{3}" },
            { text: "Tolak satu putaran penuh $2\\pi$ untuk meringkaskan sudut.", math: "\\frac{8\\pi}{3}-2\\pi=\\frac{2\\pi}{3}" },
            { text: "Gunakan nilai sinus dan kosinus bagi sudut $2\\pi/3$.", math: "z^4=81\\left(-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i\\right)" },
          ],
          answerMath: "z^4=-\\frac{81}{2}+\\frac{81\\sqrt{3}}{2}i",
          conclusion: "Modulus hasilnya ialah $81$ dan arah akhirnya sepadan dengan sudut $2\\pi/3$.",
        },
        {
          title: "Kuasa besar dengan sudut negatif",
          prompt: "Cari $(\\sqrt{3}-i)^9$ menggunakan modulus dan argumen.",
          questionMath: "z=\\sqrt{3}-i",
          steps: [
            { text: "Nombor berada di kuadran IV dengan modulus dua dan argumen $-\\pi/6$.", math: "z=2\\left(\\cos\\left(-\\frac{\\pi}{6}\\right)+i\\sin\\left(-\\frac{\\pi}{6}\\right)\\right)" },
            { text: "Kuasakan modulus dan darabkan argumen dengan sembilan.", math: "|z^9|=2^9=512,\\quad9\\left(-\\frac{\\pi}{6}\\right)=-\\frac{3\\pi}{2}" },
            { text: "Sudut $-3\\pi/2$ menghala ke arah yang sama dengan $\\pi/2$.", math: "z^9=512\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
          ],
          answerMath: "(\\sqrt{3}-i)^9=512i",
          conclusion: "Sudut negatif juga boleh digunakan—pastikan kuadran asal dikenal pasti dengan betul.",
        },
      ],
    },
    {
      title: "Menerbitkan Identiti Trigonometri dengan De Moivre",
      summary:
        "Apabila bentuk De Moivre dikembangkan secara algebra, bahagian nyata dan imajinernya menghasilkan identiti sudut ganda dan sudut tiga. Inilah jambatan menarik antara nombor kompleks dengan trigonometri.",
      formula:
        "\\cos(n\\theta)+i\\sin(n\\theta)=(\\cos\\theta+i\\sin\\theta)^n",
      examples: [
        {
          title: "Mencari identiti sudut ganda",
          prompt: "Terbitkan rumus $\\cos2\\theta$ dan $\\sin2\\theta$ daripada kuasa dua.",
          questionMath: "(\\cos\\theta+i\\sin\\theta)^2=\\cos2\\theta+i\\sin2\\theta",
          steps: [
            { text: "Kembangkan sebelah kiri seperti kuasa dua binomial.", math: "\\cos^2\\theta+2i\\sin\\theta\\cos\\theta+i^2\\sin^2\\theta" },
            { text: "Gunakan $i^2=-1$ dan kumpulkan bahagian nyata serta imajiner.", math: "(\\cos^2\\theta-\\sin^2\\theta)+i(2\\sin\\theta\\cos\\theta)" },
            { text: "Padankan bahagian nyata dan imajiner pada kedua-dua belah.", math: "\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta,\\quad\\sin2\\theta=2\\sin\\theta\\cos\\theta" },
          ],
          answerMath: "\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta,\\quad\\sin2\\theta=2\\sin\\theta\\cos\\theta",
          conclusion: "Satu pengembangan kompleks memberikan dua identiti trigonometri serentak.",
        },
        {
          title: "Mencari identiti sudut tiga",
          prompt: "Gunakan kuasa tiga untuk mendapatkan rumus $\\cos3\\theta$ dan $\\sin3\\theta$.",
          questionMath: "(\\cos\\theta+i\\sin\\theta)^3=\\cos3\\theta+i\\sin3\\theta",
          steps: [
            { text: "Kembangkan kuasa tiga dan asingkan sebutan nyata serta imajiner.", math: "\\cos^3\\theta-3\\cos\\theta\\sin^2\\theta+i(3\\cos^2\\theta\\sin\\theta-\\sin^3\\theta)" },
            { text: "Padankan bahagian nyata dengan bahagian nyata di sebelah kanan.", math: "\\cos3\\theta=\\cos^3\\theta-3\\cos\\theta\\sin^2\\theta" },
            { text: "Padankan bahagian imajiner dan gunakan $\\sin^2\\theta=1-\\cos^2\\theta$ atau $\\cos^2\\theta=1-\\sin^2\\theta$.", math: "\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta" },
          ],
          answerMath: "\\cos3\\theta=4\\cos^3\\theta-3\\cos\\theta,\\quad\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta",
          conclusion: "Bentuk yang setara membolehkan kita memilih ungkapan yang paling mudah digunakan.",
        },
        {
          title: "Kuasa besar dalam bentuk algebra",
          prompt: "Tulis $(-\\sqrt{3}+i)^8$ dalam bentuk $a+bi$.",
          questionMath: "z=-\\sqrt{3}+i",
          steps: [
            { text: "Tukarkan nombor di kuadran II kepada bentuk kutub.", math: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
            { text: "Kuasakan modulus dan darabkan sudut dengan lapan.", math: "|z^8|=2^8=256,\\quad8\\cdot\\frac{5\\pi}{6}=\\frac{20\\pi}{3}" },
            { text: "Tolak tiga putaran penuh $6\\pi$ dan tukarkan kepada bentuk algebra.", math: "\\frac{20\\pi}{3}-6\\pi=\\frac{2\\pi}{3},\\quad z^8=256\\left(-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i\\right)" },
          ],
          answerMath: "(-\\sqrt{3}+i)^8=-128+128\\sqrt{3}i",
          conclusion: "Bentuk kutub memastikan pengiraan kuasa besar ringkas dan mudah disemak.",
        },
      ],
    },
  ] satisfies SectionCopy[],
  examplesTitle: "Contoh dan Penyelesaian",
  questionLabel: "Soalan",
  solutionLabel: "Penyelesaian langkah demi langkah",
  answerLabel: "Jawapan",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  formulaLabel: "Rumus utama",
  visualTitle: "Studio Putaran De Moivre",
  visualIntro:
    "Laraskan modulus, sudut dan kuasa. Lihat nombor asal serta hasil kuasanya bergerak pada satah kompleks apabila sudut diputar sebanyak nilai kuasa.",
  chartAria: "Rajah Argand interaktif yang membandingkan nombor kompleks dengan hasil kuasanya.",
  realAxis: "Paksi nyata",
  imaginaryAxis: "Paksi imajiner",
  modulusLabel: "Modulus nombor asal",
  angleLabel: "Argumen nombor asal (darjah)",
  exponentLabel: "Kuasa integer positif",
  polarOutput: "Hasil bentuk kutub",
  rectangularOutput: "Hasil bentuk algebra",
  originalLegend: "Nombor asal",
  powerLegend: "Hasil kuasa",
  reset: "Tetapkan semula",
  tipTitle: "Petua pantas",
  tip:
    "Ingat dua peraturan yang bergerak serentak: kuasakan modulus dan darabkan argumen dengan eksponen. Kemudian ringkaskan sudut menggunakan gandaan $2\\pi$ jika perlu. Untuk kuasa negatif, nombor asal mestilah bukan sifar.",
  outroTitle: "Sudut berputar, pengiraan menjadi lebih ringkas!",
  outro:
    "Cuba beberapa nilai kuasa dalam Studio. Perhatikan panjang berubah menjadi $r^n$ dan arah berputar menjadi $n\\theta$. Idea yang sama juga membantu kita menemui identiti trigonometri.",
};

const ja: LessonCopy = {
  title: "ド・モアブルの定理：複素数の累乗",
  eyebrow: "複素数 · 数学発展 · 高校アニメーション教材",
  intro:
    "複素数の累乗は、展開すると大変そうに見えます。でも極形式なら、絶対値を累乗し、偏角に指数を掛けるだけ。角度を回しながら答えを見つけましょう！",
  back: "複素数に戻る",
  summaryTitle: "要点まとめ",
  summary:
    "$z=r(\\cos\\theta+i\\sin\\theta)$ のとき、整数 $n$ に対して $z^n=r^n(\\cos n\\theta+i\\sin n\\theta)$ です。絶対値を累乗し、偏角に指数を掛けます。",
  sections: [
    {
      title: "ド・モアブルの定理を知ろう",
      summary:
        "ド・モアブルの定理は、極形式での繰り返しの積を簡潔に表します。0 でない複素数では、整数乗により絶対値が累乗され、偏角が $n$ 回分回転します。負の指数では底が 0 でないことが必要です。",
      formula:
        "\\left[r(\\cos\\theta+i\\sin\\theta)\\right]^n=r^n\\left(\\cos(n\\theta)+i\\sin(n\\theta)\\right),\\quad n\\in\\mathbb{Z}",
      examples: [
        {
          title: "単位円上の点を二乗する",
          prompt: "ド・モアブルの定理を使って、次の複素数を二乗しましょう。",
          questionMath: "z=\\cos 30^\\circ+i\\sin 30^\\circ",
          steps: [
            { text: "絶対値は 1 なので、二乗後も 1 です。", math: "|z^2|=1^2=1" },
            { text: "偏角に指数 2 を掛けます。", math: "2\\cdot30^\\circ=60^\\circ" },
            { text: "絶対値と新しい角度を合わせます。", math: "z^2=\\cos60^\\circ+i\\sin60^\\circ" },
          ],
          answerMath: "z^2=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i",
          conclusion: "二乗すると角度は $30^\\circ$ から $60^\\circ$ に倍になります。",
        },
        {
          title: "絶対値も累乗する",
          prompt: "極形式で表された複素数の三乗を求めましょう。",
          questionMath: "z=2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right)",
          steps: [
            { text: "絶対値を三乗します。", math: "2^3=8" },
            { text: "偏角に 3 を掛けます。", math: "3\\cdot\\frac{\\pi}{6}=\\frac{\\pi}{2}" },
            { text: "新しい角度で正弦と余弦を評価します。", math: "z^3=8\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
          ],
          answerMath: "z^3=8i",
          conclusion: "答えの絶対値は $8$ で、正の虚軸の方向を向きます。",
        },
        {
          title: "象限と繰り返す角度を確認する",
          prompt: "極形式を使って $(-1+i)^5$ を求めましょう。",
          questionMath: "z=-1+i",
          steps: [
            { text: "第 2 象限にある複素数の絶対値と偏角を求めます。", math: "|z|=\\sqrt{2},\\quad\\arg(z)=\\frac{3\\pi}{4}" },
            { text: "絶対値を累乗し、偏角に 5 を掛けます。", math: "|z^5|=(\\sqrt{2})^5=4\\sqrt{2},\\quad5\\cdot\\frac{3\\pi}{4}=\\frac{15\\pi}{4}" },
            { text: "同じ向きのより簡単な角度にするため、$2\\pi$ を 1 回引きます。", math: "\\frac{15\\pi}{4}-4\\pi=-\\frac{\\pi}{4}" },
            { text: "代数形式に戻します。", math: "z^5=4\\sqrt{2}\\left(\\cos\\left(-\\frac{\\pi}{4}\\right)+i\\sin\\left(-\\frac{\\pi}{4}\\right)\\right)" },
          ],
          answerMath: "(-1+i)^5=4-4i",
          conclusion: "$2\\pi$ の整数倍を引いても、角度の表し方が変わるだけで向きは同じです。",
        },
      ],
    },
    {
      title: "極形式で累乗を計算する",
      summary:
        "$z^n$ を計算するときは、まず $r^n$ を求め、次に角度 $n\\theta$ を求めます。角度が何周かしても、$2\\pi$ の整数倍を足し引きして簡単にできます。",
      formula:
        "|z^n|=|z|^n,\\quad\\arg(z^n)=n\\arg(z)\\pmod{2\\pi}",
      examples: [
        {
          title: "代数形式から 4 乗を求める",
          prompt: "繰り返し掛け算をせずに $(1+i)^4$ を求めましょう。",
          questionMath: "z=1+i",
          steps: [
            { text: "絶対値は $\\sqrt{2}$、偏角は $\\pi/4$ なので極形式に直します。", math: "z=\\sqrt{2}\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)" },
            { text: "絶対値を累乗し、偏角に 4 を掛けます。", math: "|z^4|=(\\sqrt{2})^4=4,\\quad4\\cdot\\frac{\\pi}{4}=\\pi" },
            { text: "角度 $\\pi$ で極形式を評価します。", math: "z^4=4(\\cos\\pi+i\\sin\\pi)" },
          ],
          answerMath: "(1+i)^4=-4",
          conclusion: "ド・モアブルの定理なら、4 回の代数計算を一度にまとめられます。",
        },
        {
          title: "1 周を超える角度を簡単にする",
          prompt: "次の極形式の複素数の 4 乗を代数形式で表しましょう。",
          questionMath: "z=3\\left(\\cos\\frac{2\\pi}{3}+i\\sin\\frac{2\\pi}{3}\\right)",
          steps: [
            { text: "絶対値を累乗し、偏角に 4 を掛けます。", math: "3^4=81,\\quad4\\cdot\\frac{2\\pi}{3}=\\frac{8\\pi}{3}" },
            { text: "角度を簡単にするため、1 周 $2\\pi$ を引きます。", math: "\\frac{8\\pi}{3}-2\\pi=\\frac{2\\pi}{3}" },
            { text: "角度 $2\\pi/3$ の正弦と余弦を使います。", math: "z^4=81\\left(-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i\\right)" },
          ],
          answerMath: "z^4=-\\frac{81}{2}+\\frac{81\\sqrt{3}}{2}i",
          conclusion: "答えの絶対値は $81$、向きは $2\\pi/3$ と同じです。",
        },
        {
          title: "負の角度をもつ大きな累乗",
          prompt: "絶対値と偏角を使って $(\\sqrt{3}-i)^9$ を求めましょう。",
          questionMath: "z=\\sqrt{3}-i",
          steps: [
            { text: "第 4 象限にあり、絶対値は 2、偏角は $-\\pi/6$ です。", math: "z=2\\left(\\cos\\left(-\\frac{\\pi}{6}\\right)+i\\sin\\left(-\\frac{\\pi}{6}\\right)\\right)" },
            { text: "絶対値を累乗し、偏角に 9 を掛けます。", math: "|z^9|=2^9=512,\\quad9\\left(-\\frac{\\pi}{6}\\right)=-\\frac{3\\pi}{2}" },
            { text: "$-3\\pi/2$ は $\\pi/2$ と同じ向きです。", math: "z^9=512\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
          ],
          answerMath: "(\\sqrt{3}-i)^9=512i",
          conclusion: "負の角度でも同じように計算できます。最初の象限を正しく確認しましょう。",
        },
      ],
    },
    {
      title: "ド・モアブルの定理で三角関数の公式を導く",
      summary:
        "ド・モアブルの式を代数的に展開すると、実部と虚部から 2 倍角や 3 倍角の公式が得られます。複素数と三角関数をつなぐ楽しい方法です。",
      formula:
        "\\cos(n\\theta)+i\\sin(n\\theta)=(\\cos\\theta+i\\sin\\theta)^n",
      examples: [
        {
          title: "2 倍角の公式を見つける",
          prompt: "二乗して $\\cos2\\theta$ と $\\sin2\\theta$ の公式を導きましょう。",
          questionMath: "(\\cos\\theta+i\\sin\\theta)^2=\\cos2\\theta+i\\sin2\\theta",
          steps: [
            { text: "左辺を二項式の平方として展開します。", math: "\\cos^2\\theta+2i\\sin\\theta\\cos\\theta+i^2\\sin^2\\theta" },
            { text: "$i^2=-1$ を使い、実部と虚部をまとめます。", math: "(\\cos^2\\theta-\\sin^2\\theta)+i(2\\sin\\theta\\cos\\theta)" },
            { text: "両辺の実部と虚部をそれぞれ比べます。", math: "\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta,\\quad\\sin2\\theta=2\\sin\\theta\\cos\\theta" },
          ],
          answerMath: "\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta,\\quad\\sin2\\theta=2\\sin\\theta\\cos\\theta",
          conclusion: "複素数の展開ひとつから、三角関数の公式を二つ得られます。",
        },
        {
          title: "3 倍角の公式を見つける",
          prompt: "3 乗して $\\cos3\\theta$ と $\\sin3\\theta$ の公式を導きましょう。",
          questionMath: "(\\cos\\theta+i\\sin\\theta)^3=\\cos3\\theta+i\\sin3\\theta",
          steps: [
            { text: "3 乗を展開し、実数項と虚数項に分けます。", math: "\\cos^3\\theta-3\\cos\\theta\\sin^2\\theta+i(3\\cos^2\\theta\\sin\\theta-\\sin^3\\theta)" },
            { text: "実部を右辺の実部と等しくします。", math: "\\cos3\\theta=\\cos^3\\theta-3\\cos\\theta\\sin^2\\theta" },
            { text: "虚部を等しくし、$\\sin^2\\theta=1-\\cos^2\\theta$ または $\\cos^2\\theta=1-\\sin^2\\theta$ を使います。", math: "\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta" },
          ],
          answerMath: "\\cos3\\theta=4\\cos^3\\theta-3\\cos\\theta,\\quad\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta",
          conclusion: "同じ公式でも、使いやすい形を選べます。",
        },
        {
          title: "大きな累乗を代数形式で表す",
          prompt: "$(-\\sqrt{3}+i)^8$ を $a+bi$ の形で表しましょう。",
          questionMath: "z=-\\sqrt{3}+i",
          steps: [
            { text: "第 2 象限の複素数を極形式に直します。", math: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
            { text: "絶対値を累乗し、角度に 8 を掛けます。", math: "|z^8|=2^8=256,\\quad8\\cdot\\frac{5\\pi}{6}=\\frac{20\\pi}{3}" },
            { text: "1 周 $6\\pi$ を 3 回引き、代数形式に変換します。", math: "\\frac{20\\pi}{3}-6\\pi=\\frac{2\\pi}{3},\\quad z^8=256\\left(-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i\\right)" },
          ],
          answerMath: "(-\\sqrt{3}+i)^8=-128+128\\sqrt{3}i",
          conclusion: "極形式を使えば、大きな累乗も短く、確認しやすく計算できます。",
        },
      ],
    },
  ] satisfies SectionCopy[],
  examplesTitle: "例題と解説",
  questionLabel: "問題",
  solutionLabel: "解き方",
  answerLabel: "答え",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  formulaLabel: "基本公式",
  visualTitle: "ド・モアブル回転スタジオ",
  visualIntro:
    "絶対値、角度、指数を調整しましょう。複素平面上で、元の数と累乗の結果が指数の回数だけ角度を変えて動きます。",
  chartAria: "複素数とその累乗を比べるインタラクティブなアルガン図。",
  realAxis: "実軸",
  imaginaryAxis: "虚軸",
  modulusLabel: "元の複素数の絶対値",
  angleLabel: "元の偏角（度）",
  exponentLabel: "正の整数の指数",
  polarOutput: "極形式の結果",
  rectangularOutput: "代数形式の結果",
  originalLegend: "元の複素数",
  powerLegend: "累乗の結果",
  reset: "リセット",
  tipTitle: "コツ",
  tip:
    "二つのルールを忘れずに：絶対値を累乗し、偏角に指数を掛けます。必要なら $2\\pi$ の整数倍で角度を簡単にしましょう。負の指数では、元の数は 0 以外です。",
  outroTitle: "角度は回って、計算はすっきり！",
  outro:
    "スタジオでいろいろな指数を試しましょう。長さが $r^n$ に、向きが $n\\theta$ に変わる様子を観察できます。同じ考え方で三角関数の公式も導けます。",
};

const zhCN: LessonCopy = {
  title: "德·莫弗定理：复数的乘方",
  eyebrow: "复数 · 数学拓展 · 高中动画教材",
  intro:
    "复数乘方看起来可能要展开很多项。好消息是，极形式提供了一个简洁方法：模取相应次方，辐角乘以指数。让我们转动角度，找出结果吧！",
  back: "返回复数",
  summaryTitle: "要点总结",
  summary:
    "若 $z=r(\\cos\\theta+i\\sin\\theta)$，则对整数指数 $n$，有 $z^n=r^n(\\cos n\\theta+i\\sin n\\theta)$。模取 $n$ 次方，辐角乘以 $n$。",
  sections: [
    {
      title: "认识德·莫弗定理",
      summary:
        "德·莫弗定理把极形式中的重复乘法压缩成简洁规则。对于非零复数，整数次幂会让模取幂，并使辐角转动 $n$ 倍。指数为负时，底数必须非零。",
      formula:
        "\\left[r(\\cos\\theta+i\\sin\\theta)\\right]^n=r^n\\left(\\cos(n\\theta)+i\\sin(n\\theta)\\right),\\quad n\\in\\mathbb{Z}",
      examples: [
        {
          title: "平方单位圆上的复数",
          prompt: "使用德·莫弗定理计算下面复数的平方。",
          questionMath: "z=\\cos 30^\\circ+i\\sin 30^\\circ",
          steps: [
            { text: "它的模是 1，因此平方后的模仍为 1。", math: "|z^2|=1^2=1" },
            { text: "将辐角乘以指数 2。", math: "2\\cdot30^\\circ=60^\\circ" },
            { text: "合并模与新的角度。", math: "z^2=\\cos60^\\circ+i\\sin60^\\circ" },
          ],
          answerMath: "z^2=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i",
          conclusion: "平方后，角度从 $30^\\circ$ 加倍为 $60^\\circ$。",
        },
        {
          title: "模也要取幂",
          prompt: "求这个极形式复数的三次方。",
          questionMath: "z=2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right)",
          steps: [
            { text: "将模取三次方。", math: "2^3=8" },
            { text: "将辐角乘以 3。", math: "3\\cdot\\frac{\\pi}{6}=\\frac{\\pi}{2}" },
            { text: "计算新角度的正弦和余弦。", math: "z^3=8\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
          ],
          answerMath: "z^3=8i",
          conclusion: "结果的模为 $8$，方向指向虚轴正方向。",
        },
        {
          title: "留意象限和重复角度",
          prompt: "使用极形式求 $(-1+i)^5$。",
          questionMath: "z=-1+i",
          steps: [
            { text: "求第二象限复数的模和辐角。", math: "|z|=\\sqrt{2},\\quad\\arg(z)=\\frac{3\\pi}{4}" },
            { text: "将模取五次方，并把辐角乘以 5。", math: "|z^5|=(\\sqrt{2})^5=4\\sqrt{2},\\quad5\\cdot\\frac{3\\pi}{4}=\\frac{15\\pi}{4}" },
            { text: "减去一整圈 $2\\pi$，得到更简洁的同向角。", math: "\\frac{15\\pi}{4}-4\\pi=-\\frac{\\pi}{4}" },
            { text: "转换回代数形式。", math: "z^5=4\\sqrt{2}\\left(\\cos\\left(-\\frac{\\pi}{4}\\right)+i\\sin\\left(-\\frac{\\pi}{4}\\right)\\right)" },
          ],
          answerMath: "(-1+i)^5=4-4i",
          conclusion: "减去 $2\\pi$ 的整数倍只会改变角度的写法，不会改变方向。",
        },
      ],
    },
    {
      title: "用极形式计算乘方",
      summary:
        "计算 $z^n$ 时分成两步：先求 $r^n$，再求角度 $n\\theta$。结果角度可能超过一圈，可以加减 $2\\pi$ 的整数倍来化简。",
      formula:
        "|z^n|=|z|^n,\\quad\\arg(z^n)=n\\arg(z)\\pmod{2\\pi}",
      examples: [
        {
          title: "从代数形式求四次方",
          prompt: "不重复展开相乘，求 $(1+i)^4$。",
          questionMath: "z=1+i",
          steps: [
            { text: "转换为极形式：模为 $\\sqrt{2}$，辐角为 $\\pi/4$。", math: "z=\\sqrt{2}\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)" },
            { text: "将模取四次方，并把辐角乘以 4。", math: "|z^4|=(\\sqrt{2})^4=4,\\quad4\\cdot\\frac{\\pi}{4}=\\pi" },
            { text: "计算角度 $\\pi$ 对应的极形式。", math: "z^4=4(\\cos\\pi+i\\sin\\pi)" },
          ],
          answerMath: "(1+i)^4=-4",
          conclusion: "一次德·莫弗计算就能替代四轮代数乘法。",
        },
        {
          title: "化简超过一圈的角度",
          prompt: "把下面极形式复数的四次方写成代数形式。",
          questionMath: "z=3\\left(\\cos\\frac{2\\pi}{3}+i\\sin\\frac{2\\pi}{3}\\right)",
          steps: [
            { text: "将模取四次方，并把辐角乘以 4。", math: "3^4=81,\\quad4\\cdot\\frac{2\\pi}{3}=\\frac{8\\pi}{3}" },
            { text: "减去一整圈 $2\\pi$ 来化简角度。", math: "\\frac{8\\pi}{3}-2\\pi=\\frac{2\\pi}{3}" },
            { text: "使用角度 $2\\pi/3$ 的正弦和余弦值。", math: "z^4=81\\left(-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i\\right)" },
          ],
          answerMath: "z^4=-\\frac{81}{2}+\\frac{81\\sqrt{3}}{2}i",
          conclusion: "结果的模为 $81$，最终方向与角度 $2\\pi/3$ 相同。",
        },
        {
          title: "带负角度的高次幂",
          prompt: "使用模和辐角求 $(\\sqrt{3}-i)^9$。",
          questionMath: "z=\\sqrt{3}-i",
          steps: [
            { text: "该复数位于第四象限，模为 2，辐角为 $-\\pi/6$。", math: "z=2\\left(\\cos\\left(-\\frac{\\pi}{6}\\right)+i\\sin\\left(-\\frac{\\pi}{6}\\right)\\right)" },
            { text: "将模取九次方，并把辐角乘以 9。", math: "|z^9|=2^9=512,\\quad9\\left(-\\frac{\\pi}{6}\\right)=-\\frac{3\\pi}{2}" },
            { text: "角度 $-3\\pi/2$ 与 $\\pi/2$ 方向相同。", math: "z^9=512\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
          ],
          answerMath: "(\\sqrt{3}-i)^9=512i",
          conclusion: "负角度也可以直接计算，记得先正确判断原来的象限。",
        },
      ],
    },
    {
      title: "用德·莫弗定理推导三角恒等式",
      summary:
        "将德·莫弗形式展开后，比较实部和虚部，就能得到二倍角和三倍角公式。这是连接复数与三角函数的有趣方法。",
      formula:
        "\\cos(n\\theta)+i\\sin(n\\theta)=(\\cos\\theta+i\\sin\\theta)^n",
      examples: [
        {
          title: "推导二倍角公式",
          prompt: "通过平方推导 $\\cos2\\theta$ 和 $\\sin2\\theta$ 的公式。",
          questionMath: "(\\cos\\theta+i\\sin\\theta)^2=\\cos2\\theta+i\\sin2\\theta",
          steps: [
            { text: "将左边按二项式平方展开。", math: "\\cos^2\\theta+2i\\sin\\theta\\cos\\theta+i^2\\sin^2\\theta" },
            { text: "使用 $i^2=-1$，并整理实部和虚部。", math: "(\\cos^2\\theta-\\sin^2\\theta)+i(2\\sin\\theta\\cos\\theta)" },
            { text: "分别比较两边的实部和虚部。", math: "\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta,\\quad\\sin2\\theta=2\\sin\\theta\\cos\\theta" },
          ],
          answerMath: "\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta,\\quad\\sin2\\theta=2\\sin\\theta\\cos\\theta",
          conclusion: "一次复数展开就能同时得到两个三角恒等式。",
        },
        {
          title: "推导三倍角公式",
          prompt: "利用三次方得到 $\\cos3\\theta$ 和 $\\sin3\\theta$ 的公式。",
          questionMath: "(\\cos\\theta+i\\sin\\theta)^3=\\cos3\\theta+i\\sin3\\theta",
          steps: [
            { text: "展开三次方，并分离实数项和虚数项。", math: "\\cos^3\\theta-3\\cos\\theta\\sin^2\\theta+i(3\\cos^2\\theta\\sin\\theta-\\sin^3\\theta)" },
            { text: "将实部与右边的实部相等。", math: "\\cos3\\theta=\\cos^3\\theta-3\\cos\\theta\\sin^2\\theta" },
            { text: "比较虚部，并使用 $\\sin^2\\theta=1-\\cos^2\\theta$ 或 $\\cos^2\\theta=1-\\sin^2\\theta$。", math: "\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta" },
          ],
          answerMath: "\\cos3\\theta=4\\cos^3\\theta-3\\cos\\theta,\\quad\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta",
          conclusion: "等价形式不止一种，可以选择最方便使用的表达式。",
        },
        {
          title: "用代数形式表示高次幂",
          prompt: "把 $(-\\sqrt{3}+i)^8$ 写成 $a+bi$ 的形式。",
          questionMath: "z=-\\sqrt{3}+i",
          steps: [
            { text: "把第二象限的复数转换为极形式。", math: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
            { text: "将模取八次方，并把角度乘以 8。", math: "|z^8|=2^8=256,\\quad8\\cdot\\frac{5\\pi}{6}=\\frac{20\\pi}{3}" },
            { text: "减去三整圈 $6\\pi$，再转换为代数形式。", math: "\\frac{20\\pi}{3}-6\\pi=\\frac{2\\pi}{3},\\quad z^8=256\\left(-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i\\right)" },
          ],
          answerMath: "(-\\sqrt{3}+i)^8=-128+128\\sqrt{3}i",
          conclusion: "极形式让高次幂的计算更简洁，也更容易检查。",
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
  visualTitle: "德·莫弗旋转实验室",
  visualIntro:
    "调整模、角度和指数。观察原复数与乘方结果在复平面上移动，角度会按照指数倍数旋转。",
  chartAria: "比较复数及其乘方结果的交互式阿尔冈图。",
  realAxis: "实轴",
  imaginaryAxis: "虚轴",
  modulusLabel: "原复数的模",
  angleLabel: "原复数的辐角（度）",
  exponentLabel: "正整数指数",
  polarOutput: "极形式结果",
  rectangularOutput: "代数形式结果",
  originalLegend: "原复数",
  powerLegend: "乘方结果",
  reset: "重置",
  tipTitle: "小提示",
  tip:
    "记住同时进行的两条规则：模取幂，辐角乘以指数。需要时用 $2\\pi$ 的整数倍化简角度。指数为负时，原复数不能为零。",
  outroTitle: "角度旋转，计算变简洁！",
  outro:
    "在实验室里试试不同的指数。观察长度变为 $r^n$，方向转为 $n\\theta$。同样的思路还可以帮助你发现三角恒等式。",
};

const ru: LessonCopy = {
  title: "Теорема Муавра: возведение комплексных чисел в степень",
  eyebrow: "КОМПЛЕКСНЫЕ ЧИСЛА · УГЛУБЛЁННАЯ МАТЕМАТИКА · АНИМИРОВАННЫЙ УЧЕБНИК ДЛЯ СТАРШЕЙ ШКОЛЫ",
  intro:
    "Возведение комплексного числа в степень может показаться громоздким. Но тригонометрическая форма даёт удобный способ: возвести модуль в степень и умножить аргумент на показатель. Повернём угол и найдём результат!",
  back: "Назад к комплексным числам",
  summaryTitle: "Кратко о главном",
  summary:
    "Если $z=r(\\cos\\theta+i\\sin\\theta)$, то для целого показателя $n$ выполняется $z^n=r^n(\\cos n\\theta+i\\sin n\\theta)$. Модуль возводится в степень, а аргумент умножается на показатель.",
  sections: [
    {
      title: "Знакомимся с теоремой Муавра",
      summary:
        "Теорема Муавра сокращает повторное умножение в тригонометрической форме. Для ненулевого числа целая степень возводит модуль в степень и поворачивает аргумент $n$ раз. При отрицательном показателе основание должно быть ненулевым.",
      formula:
        "\\left[r(\\cos\\theta+i\\sin\\theta)\\right]^n=r^n\\left(\\cos(n\\theta)+i\\sin(n\\theta)\\right),\\quad n\\in\\mathbb{Z}",
      examples: [
        {
          title: "Квадрат точки на единичной окружности",
          prompt: "Вычислите квадрат числа с помощью теоремы Муавра.",
          questionMath: "z=\\cos 30^\\circ+i\\sin 30^\\circ",
          steps: [
            { text: "Модуль равен единице, поэтому модуль квадрата тоже равен единице.", math: "|z^2|=1^2=1" },
            { text: "Умножьте аргумент на показатель 2.", math: "2\\cdot30^\\circ=60^\\circ" },
            { text: "Объедините модуль и новый угол.", math: "z^2=\\cos60^\\circ+i\\sin60^\\circ" },
          ],
          answerMath: "z^2=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i",
          conclusion: "При возведении в квадрат угол удваивается: с $30^\\circ$ до $60^\\circ$.",
        },
        {
          title: "В степень возводится и модуль",
          prompt: "Найдите куб комплексного числа в тригонометрической форме.",
          questionMath: "z=2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right)",
          steps: [
            { text: "Возведите модуль в третью степень.", math: "2^3=8" },
            { text: "Умножьте аргумент на три.", math: "3\\cdot\\frac{\\pi}{6}=\\frac{\\pi}{2}" },
            { text: "Вычислите синус и косинус нового угла.", math: "z^3=8\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
          ],
          answerMath: "z^3=8i",
          conclusion: "Модуль результата равен $8$, а направление совпадает с положительной мнимой осью.",
        },
        {
          title: "Учитываем четверть и повторяющиеся углы",
          prompt: "Найдите $(-1+i)^5$ с помощью тригонометрической формы.",
          questionMath: "z=-1+i",
          steps: [
            { text: "Найдите модуль и аргумент числа из второй четверти.", math: "|z|=\\sqrt{2},\\quad\\arg(z)=\\frac{3\\pi}{4}" },
            { text: "Возведите модуль в пятую степень и умножьте аргумент на пять.", math: "|z^5|=(\\sqrt{2})^5=4\\sqrt{2},\\quad5\\cdot\\frac{3\\pi}{4}=\\frac{15\\pi}{4}" },
            { text: "Вычтите полный оборот $2\\pi$, чтобы получить более простой сонаправленный угол.", math: "\\frac{15\\pi}{4}-4\\pi=-\\frac{\\pi}{4}" },
            { text: "Вернитесь к алгебраической форме.", math: "z^5=4\\sqrt{2}\\left(\\cos\\left(-\\frac{\\pi}{4}\\right)+i\\sin\\left(-\\frac{\\pi}{4}\\right)\\right)" },
          ],
          answerMath: "(-1+i)^5=4-4i",
          conclusion: "Вычитание кратного $2\\pi$ меняет запись угла, но не его направление.",
        },
      ],
    },
    {
      title: "Вычисляем степени в тригонометрической форме",
      summary:
        "Чтобы найти $z^n$, выполните два действия: вычислите $r^n$, затем найдите угол $n\\theta$. Угол может выйти за пределы одного оборота; упростите его, прибавляя или вычитая кратные $2\\pi$.",
      formula:
        "|z^n|=|z|^n,\\quad\\arg(z^n)=n\\arg(z)\\pmod{2\\pi}",
      examples: [
        {
          title: "Четвёртая степень из алгебраической формы",
          prompt: "Найдите $(1+i)^4$, не выполняя повторное умножение.",
          questionMath: "z=1+i",
          steps: [
            { text: "Перейдите к тригонометрической форме: модуль равен $\\sqrt{2}$, аргумент — $\\pi/4$.", math: "z=\\sqrt{2}\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)" },
            { text: "Возведите модуль в степень и умножьте аргумент на четыре.", math: "|z^4|=(\\sqrt{2})^4=4,\\quad4\\cdot\\frac{\\pi}{4}=\\pi" },
            { text: "Вычислите тригонометрическую форму при угле $\\pi$.", math: "z^4=4(\\cos\\pi+i\\sin\\pi)" },
          ],
          answerMath: "(1+i)^4=-4",
          conclusion: "Одно применение теоремы Муавра заменяет четыре алгебраических умножения.",
        },
        {
          title: "Упрощаем угол больше одного оборота",
          prompt: "Запишите четвёртую степень числа в алгебраической форме.",
          questionMath: "z=3\\left(\\cos\\frac{2\\pi}{3}+i\\sin\\frac{2\\pi}{3}\\right)",
          steps: [
            { text: "Возведите модуль в степень и умножьте аргумент на четыре.", math: "3^4=81,\\quad4\\cdot\\frac{2\\pi}{3}=\\frac{8\\pi}{3}" },
            { text: "Вычтите полный оборот $2\\pi$, чтобы упростить угол.", math: "\\frac{8\\pi}{3}-2\\pi=\\frac{2\\pi}{3}" },
            { text: "Используйте значения синуса и косинуса угла $2\\pi/3$.", math: "z^4=81\\left(-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i\\right)" },
          ],
          answerMath: "z^4=-\\frac{81}{2}+\\frac{81\\sqrt{3}}{2}i",
          conclusion: "Модуль результата равен $81$, а направление совпадает с углом $2\\pi/3$.",
        },
        {
          title: "Большая степень с отрицательным углом",
          prompt: "Найдите $(\\sqrt{3}-i)^9$ через модуль и аргумент.",
          questionMath: "z=\\sqrt{3}-i",
          steps: [
            { text: "Число находится в четвёртой четверти, его модуль равен 2, аргумент — $-\\pi/6$.", math: "z=2\\left(\\cos\\left(-\\frac{\\pi}{6}\\right)+i\\sin\\left(-\\frac{\\pi}{6}\\right)\\right)" },
            { text: "Возведите модуль в девятую степень и умножьте аргумент на девять.", math: "|z^9|=2^9=512,\\quad9\\left(-\\frac{\\pi}{6}\\right)=-\\frac{3\\pi}{2}" },
            { text: "Угол $-3\\pi/2$ задаёт то же направление, что и $\\pi/2$.", math: "z^9=512\\left(\\cos\\frac{\\pi}{2}+i\\sin\\frac{\\pi}{2}\\right)" },
          ],
          answerMath: "(\\sqrt{3}-i)^9=512i",
          conclusion: "С отрицательными углами можно работать так же — важно верно определить исходную четверть.",
        },
      ],
    },
    {
      title: "Выводим тригонометрические тождества",
      summary:
        "Если раскрыть выражение Муавра алгебраически, сравнение действительной и мнимой частей даст формулы двойного и тройного угла. Так комплексные числа связываются с тригонометрией.",
      formula:
        "\\cos(n\\theta)+i\\sin(n\\theta)=(\\cos\\theta+i\\sin\\theta)^n",
      examples: [
        {
          title: "Получаем формулы двойного угла",
          prompt: "Выведите формулы для $\\cos2\\theta$ и $\\sin2\\theta$ возведением в квадрат.",
          questionMath: "(\\cos\\theta+i\\sin\\theta)^2=\\cos2\\theta+i\\sin2\\theta",
          steps: [
            { text: "Раскройте левую часть как квадрат двучлена.", math: "\\cos^2\\theta+2i\\sin\\theta\\cos\\theta+i^2\\sin^2\\theta" },
            { text: "Используйте $i^2=-1$ и сгруппируйте действительную и мнимую части.", math: "(\\cos^2\\theta-\\sin^2\\theta)+i(2\\sin\\theta\\cos\\theta)" },
            { text: "Приравняйте действительные и мнимые части обеих сторон.", math: "\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta,\\quad\\sin2\\theta=2\\sin\\theta\\cos\\theta" },
          ],
          answerMath: "\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta,\\quad\\sin2\\theta=2\\sin\\theta\\cos\\theta",
          conclusion: "Одно комплексное раскрытие даёт сразу два тригонометрических тождества.",
        },
        {
          title: "Получаем формулы тройного угла",
          prompt: "Используйте третью степень, чтобы получить формулы для $\\cos3\\theta$ и $\\sin3\\theta$.",
          questionMath: "(\\cos\\theta+i\\sin\\theta)^3=\\cos3\\theta+i\\sin3\\theta",
          steps: [
            { text: "Раскройте куб и разделите действительные и мнимые слагаемые.", math: "\\cos^3\\theta-3\\cos\\theta\\sin^2\\theta+i(3\\cos^2\\theta\\sin\\theta-\\sin^3\\theta)" },
            { text: "Приравняйте действительные части.", math: "\\cos3\\theta=\\cos^3\\theta-3\\cos\\theta\\sin^2\\theta" },
            { text: "Приравняйте мнимые части и используйте $\\sin^2\\theta=1-\\cos^2\\theta$ или $\\cos^2\\theta=1-\\sin^2\\theta$.", math: "\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta" },
          ],
          answerMath: "\\cos3\\theta=4\\cos^3\\theta-3\\cos\\theta,\\quad\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta",
          conclusion: "Для одного тождества могут существовать равносильные формы — выбирайте удобную.",
        },
        {
          title: "Большая степень в алгебраической форме",
          prompt: "Представьте $(-\\sqrt{3}+i)^8$ в виде $a+bi$.",
          questionMath: "z=-\\sqrt{3}+i",
          steps: [
            { text: "Запишите число из второй четверти в тригонометрической форме.", math: "z=2\\left(\\cos\\frac{5\\pi}{6}+i\\sin\\frac{5\\pi}{6}\\right)" },
            { text: "Возведите модуль в степень и умножьте угол на восемь.", math: "|z^8|=2^8=256,\\quad8\\cdot\\frac{5\\pi}{6}=\\frac{20\\pi}{3}" },
            { text: "Вычтите три полных оборота $6\\pi$ и перейдите к алгебраической форме.", math: "\\frac{20\\pi}{3}-6\\pi=\\frac{2\\pi}{3},\\quad z^8=256\\left(-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i\\right)" },
          ],
          answerMath: "(-\\sqrt{3}+i)^8=-128+128\\sqrt{3}i",
          conclusion: "Тригонометрическая форма делает вычисления больших степеней короткими и понятными.",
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
  visualTitle: "Студия вращения Муавра",
  visualIntro:
    "Настройте модуль, угол и показатель. На комплексной плоскости исходное число и результат степени будут двигаться, а угол повернётся в соответствии с показателем.",
  chartAria: "Интерактивная диаграмма Аргана, сравнивающая комплексное число и его степень.",
  realAxis: "Действительная ось",
  imaginaryAxis: "Мнимая ось",
  modulusLabel: "Модуль исходного числа",
  angleLabel: "Аргумент исходного числа (градусы)",
  exponentLabel: "Положительный целый показатель",
  polarOutput: "Результат в тригонометрической форме",
  rectangularOutput: "Результат в алгебраической форме",
  originalLegend: "Исходное число",
  powerLegend: "Результат степени",
  reset: "Сбросить",
  tipTitle: "Полезный совет",
  tip:
    "Помните о двух правилах: возведите модуль в степень и умножьте аргумент на показатель. При необходимости упростите угол, используя кратные $2\\pi$. Для отрицательного показателя исходное число должно быть ненулевым.",
  outroTitle: "Угол вращается, а вычисления становятся короче!",
  outro:
    "Попробуйте разные показатели в студии. Проследите, как длина становится $r^n$, а направление — $n\\theta$. Этот же приём помогает выводить тригонометрические тождества.",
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

const DeMoivreExplorer = ({
  copy,
  language,
}: {
  copy: LessonCopy;
  language: Language;
}) => {
  const [modulus, setModulus] = useState(2);
  const [angleDegrees, setAngleDegrees] = useState(30);
  const [exponent, setExponent] = useState(3);
  const powerModulus = modulus ** exponent;
  const powerAngleDegrees = angleDegrees * exponent;
  const angleRadians = (angleDegrees * Math.PI) / 180;
  const powerAngleRadians = (powerAngleDegrees * Math.PI) / 180;
  const original = {
    real: modulus * Math.cos(angleRadians),
    imaginary: modulus * Math.sin(angleRadians),
  };
  const result = {
    real: powerModulus * Math.cos(powerAngleRadians),
    imaginary: powerModulus * Math.sin(powerAngleRadians),
  };
  const extent = Math.max(1, powerModulus);
  const scale = 112 / extent;
  const origin = { x: 180, y: 145 };
  const endpoint = (real: number, imaginary: number) => ({
    x: origin.x + real * scale,
    y: origin.y - imaginary * scale,
  });
  const originalPoint = endpoint(original.real, original.imaginary);
  const resultPoint = endpoint(result.real, result.imaginary);
  const ticks = Array.from({ length: 5 }, (_, index) => (index + 1) * extent / 5);
  const polarMath =
    `z^{${exponent}}=${formulaNumber(powerModulus, language)}\\left(\\cos\\left(${formulaNumber(powerAngleDegrees, language)}^\\circ\\right)+i\\sin\\left(${formulaNumber(powerAngleDegrees, language)}^\\circ\\right)\\right)`;
  const rectangularMath =
    `z^{${exponent}}=${formatComplex(result.real, result.imaginary, language)}`;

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
              <marker id="de-moivre-arrow-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#22d3ee" />
              </marker>
              <marker id="de-moivre-arrow-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#fb7185" />
              </marker>
            </defs>
            <rect x="12" y="12" width="336" height="266" rx="18" fill="#0b1220" />
            {ticks.map((radius) => (
              <circle
                key={radius}
                cx={origin.x}
                cy={origin.y}
                r={radius * scale}
                fill="none"
                stroke="#334155"
                strokeWidth="1"
              />
            ))}
            <line x1="25" y1={origin.y} x2="335" y2={origin.y} stroke="#e2e8f0" strokeWidth="1.5" />
            <line x1={origin.x} y1="260" x2={origin.x} y2="28" stroke="#e2e8f0" strokeWidth="1.5" />
            <text x="329" y={origin.y - 9} textAnchor="end" fill="#e2e8f0" fontSize="10">{copy.realAxis}</text>
            <text x={origin.x + 8} y="25" fill="#e2e8f0" fontSize="10">{copy.imaginaryAxis}</text>
            <line
              x1={origin.x}
              y1={origin.y}
              x2={originalPoint.x}
              y2={originalPoint.y}
              stroke="#22d3ee"
              strokeWidth="3"
              markerEnd="url(#de-moivre-arrow-cyan)"
              style={{ transition: "x2 350ms ease, y2 350ms ease" }}
            />
            <line
              x1={origin.x}
              y1={origin.y}
              x2={resultPoint.x}
              y2={resultPoint.y}
              stroke="#fb7185"
              strokeWidth="3.5"
              strokeDasharray="6 4"
              markerEnd="url(#de-moivre-arrow-rose)"
              style={{ transition: "x2 350ms ease, y2 350ms ease" }}
            />
            <circle cx={originalPoint.x} cy={originalPoint.y} r="6" fill="#22d3ee" />
            <circle cx={resultPoint.x} cy={resultPoint.y} r="8" fill="#fb7185" stroke="#fff1f2" strokeWidth="2">
              <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
            </circle>
            <circle cx={origin.x} cy={origin.y} r="4" fill="#f8fafc" />
          </svg>
          <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-slate-200">
            <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-cyan-400" />{copy.originalLegend}</span>
            <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-400" />{copy.powerLegend}</span>
          </div>
        </div>

        <div className="space-y-3">
          {([
            { key: "modulus" as const, label: copy.modulusLabel, min: 0.5, max: 2, step: 0.25, value: modulus, setValue: setModulus },
            { key: "angle" as const, label: copy.angleLabel, min: -180, max: 180, step: 15, value: angleDegrees, setValue: setAngleDegrees },
            { key: "exponent" as const, label: copy.exponentLabel, min: 1, max: 6, step: 1, value: exponent, setValue: setExponent },
          ]).map(({ key, label, min, max, step, value, setValue }) => (
            <label key={key} className="block rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-slate-300">
              <span className="mb-2 flex justify-between gap-2">
                <span>{label}</span>
                <output className="font-bold text-white">
                  <InlineMath
                    math={key === "angle"
                      ? `${formulaNumber(value, language)}^\\circ`
                      : formulaNumber(value, language)}
                  />
                </output>
              </span>
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(event) => setValue(Number(event.currentTarget.value))}
                aria-label={label}
                className="w-full accent-cyan-300"
              />
            </label>
          ))}
          <div className="rounded-2xl border border-rose-300/20 bg-rose-400/10 p-4">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-rose-100">{copy.polarOutput}</p>
            <div className="overflow-x-auto text-rose-50">
              <BlockMath math={localizeFormula(polarMath, language)} />
            </div>
            <p className="mb-2 mt-4 text-xs font-black uppercase tracking-wider text-cyan-100">{copy.rectangularOutput}</p>
            <div className="overflow-x-auto text-cyan-50">
              <BlockMath math={localizeFormula(rectangularMath, language)} />
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setModulus(2);
              setAngleDegrees(30);
              setExponent(3);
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

const SmaKompleksDeMoivrePage = () => {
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
              <circle cx="92" cy="72" r="44" fill="none" stroke="#67e8f9" strokeWidth="2" strokeDasharray="5 6" />
              <path d="M30 72 H150 M90 20 V124" stroke="#475569" strokeWidth="2" />
              <path d="M92 72 L122 42 M92 72 L108 114" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" />
              <circle cx="122" cy="42" r="8" fill="#22d3ee" />
              <circle cx="108" cy="114" r="9" fill="#fb7185">
                <animate attributeName="r" values="7;10;7" dur="1.5s" repeatCount="indefinite" />
              </circle>
              <circle cx="92" cy="72" r="8" fill="#facc15" />
              <circle cx="89" cy="70" r="1.3" fill="#713f12" />
              <circle cx="95" cy="70" r="1.3" fill="#713f12" />
              <path d="M88 75 Q92 79 96 75" fill="none" stroke="#713f12" strokeWidth="1.5" />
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

        <DeMoivreExplorer copy={copy} language={language} />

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

export default SmaKompleksDeMoivrePage;
