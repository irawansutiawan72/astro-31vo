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
  title: "Akar ke-n dan Bentuk Eksponen Euler",
  eyebrow: "BILANGAN KOMPLEKS · PEMINATAN MIPA · BUKU ANIMASI SMA",
  intro:
    "Bilangan kompleks bisa bersembunyi di dalam eksponen, dan akar-akarnya ternyata membentuk pola yang rapi di bidang kompleks. Kita kenalan dengan rumus Euler, mencari akar ke-n, lalu melihat titik-titiknya membentuk lingkaran!",
  back: "Kembali ke Bilangan Kompleks",
  summaryTitle: "Ringkasan Intisari",
  summary:
    "Rumus Euler menyatakan $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$. Jika $w=R e^{i\\phi}$ dan $z^n=w$, semua akarnya adalah $z_k=R^{1/n}e^{i(\\phi+2k\\pi)/n}$ untuk $k=0,1,\\ldots,n-1$. Akar-akar berbeda berjarak sudut sama.",
  sections: [
    {
      title: "Rumus Euler dan Bentuk Eksponen",
      summary:
        "Rumus Euler menghubungkan eksponen kompleks dengan sinus dan kosinus. Bentuk $r e^{i\\theta}$ memuat informasi yang sama dengan $r(\\cos\\theta+i\\sin\\theta)$: modulusnya $r$ dan argumennya $\\theta$. Untuk eksponen umum, $e^{a+bi}=e^a e^{ib}$.",
      formula: "e^{i\\theta}=\\cos\\theta+i\\sin\\theta,\\quad re^{i\\theta}=r(\\cos\\theta+i\\sin\\theta)",
      examples: [
        {
          title: "Identitas Euler yang terkenal",
          prompt: "Gunakan rumus Euler untuk menyederhanakan bilangan ini.",
          questionMath: "e^{i\\pi}",
          steps: [
            { text: "Terapkan rumus Euler pada sudut $\\pi$.", math: "e^{i\\pi}=\\cos\\pi+i\\sin\\pi" },
            { text: "Masukkan nilai khusus kosinus dan sinus.", math: "\\cos\\pi=-1,\\quad\\sin\\pi=0" },
            { text: "Gabungkan bagian real dan imajiner.", math: "e^{i\\pi}=-1+0i" },
          ],
          answerMath: "e^{i\\pi}=-1",
          conclusion: "Satu persamaan ringkas menghubungkan $e$, $i$, $\\pi$, dan bilangan $-1$.",
        },
        {
          title: "Mengubah eksponen menjadi bentuk aljabar",
          prompt: "Tuliskan $e^{i\\pi/3}$ dalam bentuk $a+bi$.",
          questionMath: "e^{i\\pi/3}",
          steps: [
            { text: "Gunakan rumus Euler untuk memisahkan kosinus dan sinus.", math: "e^{i\\pi/3}=\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}" },
            { text: "Tentukan nilai kedua fungsi pada sudut istimewa.", math: "\\cos\\frac{\\pi}{3}=\\frac{1}{2},\\quad\\sin\\frac{\\pi}{3}=\\frac{\\sqrt{3}}{2}" },
            { text: "Susun kembali sebagai bilangan kompleks.", math: "e^{i\\pi/3}=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i" },
          ],
          answerMath: "e^{i\\pi/3}=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i",
          conclusion: "Bilangan ini berada pada lingkaran satuan dengan argumen $\\pi/3$.",
        },
        {
          title: "Eksponen kompleks dengan bagian real",
          prompt: "Ubah $e^{2+i\\pi/6}$ ke bentuk trigonometri lalu bentuk $a+bi$.",
          questionMath: "e^{2+i\\pi/6}",
          steps: [
            { text: "Pisahkan eksponen real dan imajiner.", math: "e^{2+i\\pi/6}=e^2e^{i\\pi/6}" },
            { text: "Terapkan rumus Euler pada faktor kedua.", math: "e^2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right)" },
            { text: "Gunakan nilai sudut istimewa.", math: "e^2\\left(\\frac{\\sqrt{3}}{2}+\\frac{1}{2}i\\right)" },
          ],
          answerMath: "e^{2+i\\pi/6}=\\frac{\\sqrt{3}e^2}{2}+\\frac{e^2}{2}i",
          conclusion: "Bagian real $2$ menentukan modulus $e^2$, sedangkan $\\pi/6$ menentukan arah.",
        },
      ],
    },
    {
      title: "Menentukan Semua Akar ke-n",
      summary:
        "Untuk mencari akar ke-$n$ dari bilangan tak nol, ambil akar pangkat $n$ dari modulus dan bagi sudut setelah menambahkan putaran-putaran penuh. Indeks $k$ menghasilkan tepat $n$ arah yang berbeda, masing-masing berjarak $2\\pi/n$.",
      formula:
        "w=R e^{i\\phi},\\quad z_k=R^{1/n}e^{i(\\phi+2k\\pi)/n},\\quad k=0,1,\\ldots,n-1",
      examples: [
        {
          title: "Akar kuadrat dari satu",
          prompt: "Temukan semua bilangan kompleks $z$ yang memenuhi persamaan ini.",
          questionMath: "z^2=1",
          steps: [
            { text: "Tuliskan $1$ dalam bentuk polar: modulusnya satu dan argumennya nol.", math: "1=e^{i(0+2k\\pi)}" },
            { text: "Ambil akar kuadrat modulus dan bagi sudut dengan dua.", math: "z_k=e^{i(0+2k\\pi)/2},\\quad k=0,1" },
            { text: "Masukkan kedua nilai indeks.", math: "z_0=e^0=1,\\quad z_1=e^{i\\pi}=-1" },
          ],
          answerMath: "z\\in\\{-1,1\\}",
          conclusion: "Persamaan kuadrat ini memiliki dua akar kompleks yang terletak berseberangan.",
        },
        {
          title: "Akar pangkat tiga dari bilangan positif",
          prompt: "Tentukan ketiga akar kompleks dari persamaan berikut.",
          questionMath: "z^3=8",
          steps: [
            { text: "Tuliskan ruas kanan sebagai $8e^{i0}$.", math: "R=8,\\quad\\phi=0,\\quad n=3" },
            { text: "Modulus setiap akar adalah akar pangkat tiga dari delapan.", math: "R^{1/3}=2" },
            { text: "Gunakan $k=0,1,2$ untuk mendapatkan sudut-sudutnya.", math: "\\theta_k=\\frac{2k\\pi}{3}=0,\\frac{2\\pi}{3},\\frac{4\\pi}{3}" },
          ],
          answerMath: "z\\in\\left\\{2,\\,-1+\\sqrt{3}i,\\,-1-\\sqrt{3}i\\right\\}",
          conclusion: "Ketiga akar terletak pada lingkaran berjari-jari $2$ dengan jarak sudut yang sama.",
        },
        {
          title: "Akar pangkat empat dari bilangan negatif",
          prompt: "Cari seluruh solusi kompleks persamaan ini dalam bentuk aljabar.",
          questionMath: "z^4=-16",
          steps: [
            { text: "Bilangan $-16$ memiliki modulus $16$ dan argumen utama $\\pi$.", math: "-16=16e^{i\\pi}" },
            { text: "Modulus setiap akar adalah $16^{1/4}=2$.", math: "|z_k|=2" },
            { text: "Hitung empat sudut dengan indeks $k=0,1,2,3$.", math: "\\theta_k=\\frac{\\pi+2k\\pi}{4}=\\frac{\\pi}{4},\\frac{3\\pi}{4},\\frac{5\\pi}{4},\\frac{7\\pi}{4}" },
            { text: "Ubah tiap titik pada lingkaran ke bentuk aljabar.", math: "z_k\\in\\left\\{\\sqrt{2}(1+i),\\sqrt{2}(-1+i),\\sqrt{2}(-1-i),\\sqrt{2}(1-i)\\right\\}" },
          ],
          answerMath: "z=\\sqrt{2}(1+i),\\;\\sqrt{2}(-1+i),\\;\\sqrt{2}(-1-i),\\;\\sqrt{2}(1-i)",
          conclusion: "Empat akar membentuk titik-titik yang berjarak sama di lingkaran berjari-jari $2$.",
        },
      ],
    },
    {
      title: "Akar Satuan dan Pola Geometris",
      summary:
        "Akar-akar dari $1$ disebut akar satuan. Semuanya berada pada lingkaran satuan dan membentuk poligon beraturan. Pola ini membantu menyelesaikan persamaan pangkat tinggi serta memahami jumlah akar-akar kompleks.",
      formula:
        "z_k=e^{2k\\pi i/n},\\quad k=0,1,\\ldots,n-1,\\qquad\\sum_{k=0}^{n-1}z_k=0\\;(n>1)",
      examples: [
        {
          title: "Akar-akar pangkat tiga dari satu",
          prompt: "Tuliskan semua akar pangkat tiga dari satu dalam bentuk aljabar.",
          questionMath: "z^3=1",
          steps: [
            { text: "Gunakan modulus $1$, argumen $0$, dan indeks $k=0,1,2$.", math: "z_k=e^{2k\\pi i/3}" },
            { text: "Hitung tiga arah yang berbeda.", math: "\\theta_0=0,\\quad\\theta_1=\\frac{2\\pi}{3},\\quad\\theta_2=\\frac{4\\pi}{3}" },
            { text: "Evaluasi eksponensial pada tiap sudut.", math: "z_0=1,\\quad z_1=-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i,\\quad z_2=-\\frac{1}{2}-\\frac{\\sqrt{3}}{2}i" },
          ],
          answerMath: "z\\in\\left\\{1,\\,-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i,\\,-\\frac{1}{2}-\\frac{\\sqrt{3}}{2}i\\right\\}",
          conclusion: "Ketiga titik membentuk segitiga sama sisi pada lingkaran satuan.",
        },
        {
          title: "Jumlah akar pangkat lima",
          prompt: "Tanpa menjumlahkan koordinat satu per satu, tentukan jumlah semua solusi persamaan ini.",
          questionMath: "z^5=32",
          steps: [
            { text: "Semua akar mempunyai modulus $32^{1/5}=2$ dan sudut $2k\\pi/5$.", math: "z_k=2e^{2k\\pi i/5},\\quad k=0,1,2,3,4" },
            { text: "Faktorkan panjang $2$ dan gunakan deret geometri dengan $q=e^{2\\pi i/5}$.", math: "\\sum_{k=0}^{4}z_k=2(1+q+q^2+q^3+q^4)" },
            { text: "Karena $q^5=1$ dan $q\\ne1$, jumlah deretnya nol.", math: "1+q+q^2+q^3+q^4=\\frac{q^5-1}{q-1}=0" },
          ],
          answerMath: "\\sum_{k=0}^{4}z_k=0",
          conclusion: "Lima akar tersusun merata mengelilingi lingkaran, sehingga jumlah vektornya saling meniadakan.",
        },
        {
          title: "Menyelesaikan persamaan dengan tiga akar",
          prompt: "Tentukan semua solusi kompleks persamaan $z^3=-8$.",
          questionMath: "z^3=-8",
          steps: [
            { text: "Tulis $-8$ dengan modulus $8$ dan argumen $\\pi$.", math: "-8=8e^{i\\pi}" },
            { text: "Modulus setiap akar adalah $\\sqrt[3]{8}=2$; sudutnya memakai $k=0,1,2$.", math: "\\theta_k=\\frac{\\pi+2k\\pi}{3}=\\frac{\\pi}{3},\\pi,\\frac{5\\pi}{3}" },
            { text: "Evaluasi tiga titik tersebut.", math: "z_0=1+\\sqrt{3}i,\\quad z_1=-2,\\quad z_2=1-\\sqrt{3}i" },
          ],
          answerMath: "z\\in\\left\\{1+\\sqrt{3}i,\\,-2,\\,1-\\sqrt{3}i\\right\\}",
          conclusion: "Ketiga akar berada pada lingkaran berjari-jari $2$ dan membentuk segitiga sama sisi.",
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
  visualTitle: "Studio Akar Kompleks",
  visualIntro:
    "Atur modulus dan argumen bilangan target, lalu pilih pangkat akarnya. Semua akar muncul mengelilingi lingkaran; pilih indeks untuk menyorot satu akar dan melihat bentuk Euler serta koordinatnya.",
  chartAria: "Diagram Argand interaktif yang menampilkan bilangan target dan semua akar kompleksnya.",
  realAxis: "Sumbu real",
  imaginaryAxis: "Sumbu imajiner",
  targetModulus: "Modulus bilangan target",
  targetArgument: "Argumen bilangan target (derajat)",
  rootDegree: "Indeks akar",
  rootIndex: "Pilih indeks akar",
  targetLegend: "Bilangan target",
  allRootsLegend: "Akar lainnya",
  selectedRootLegend: "Akar terpilih",
  polarOutput: "Akar dalam bentuk trigonometri",
  eulerOutput: "Akar dalam bentuk Euler",
  rectangularOutput: "Akar dalam bentuk aljabar",
  reset: "Atur ulang",
  tipTitle: "Trik jitu",
  tip:
    "Jangan berhenti setelah menemukan akar utama dengan $k=0$. Lanjutkan indeks sampai $k=n-1$ agar semua akar didapat. Jika bilangan target nol, satu-satunya akar ke-$n$ adalah nol.",
  outroTitle: "Akar-akar kompleks membentuk pola yang seru!",
  outro:
    "Coba ubah indeks akar di Studio. Perhatikan semua titik tetap berada pada satu lingkaran dan terbagi dengan jarak sudut yang sama. Rumus Euler membuat pola itu mudah dihitung sekaligus divisualisasikan.",
};

type LessonCopy = typeof id;

const en: LessonCopy = {
  title: "Nth Roots and Exponential or Euler Form",
  eyebrow: "COMPLEX NUMBERS · MATHEMATICS SPECIALIZATION · HIGH SCHOOL ANIMATED BOOK",
  intro:
    "Complex numbers can hide inside exponents, and their roots form a neat pattern on the complex plane. Let’s meet Euler’s formula, find nth roots, and watch the points form a circle!",
  back: "Back to Complex Numbers",
  summaryTitle: "Key Takeaways",
  summary:
    "Euler’s formula is $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$. If $w=R e^{i\\phi}$ and $z^n=w$, all roots are $z_k=R^{1/n}e^{i(\\phi+2k\\pi)/n}$ for $k=0,1,\\ldots,n-1$. The distinct roots are equally spaced in angle.",
  sections: [
    {
      title: "Euler’s Formula and Exponential Form",
      summary:
        "Euler’s formula connects complex exponentials with sine and cosine. The form $r e^{i\\theta}$ contains the same information as $r(\\cos\\theta+i\\sin\\theta)$: modulus $r$ and argument $\\theta$. More generally, $e^{a+bi}=e^a e^{ib}$.",
      formula: "e^{i\\theta}=\\cos\\theta+i\\sin\\theta,\\quad re^{i\\theta}=r(\\cos\\theta+i\\sin\\theta)",
      examples: [
        {
          title: "The famous Euler identity",
          prompt: "Use Euler’s formula to simplify this number.",
          questionMath: "e^{i\\pi}",
          steps: [
            { text: "Apply Euler’s formula at angle $\\pi$.", math: "e^{i\\pi}=\\cos\\pi+i\\sin\\pi" },
            { text: "Substitute the special cosine and sine values.", math: "\\cos\\pi=-1,\\quad\\sin\\pi=0" },
            { text: "Combine the real and imaginary parts.", math: "e^{i\\pi}=-1+0i" },
          ],
          answerMath: "e^{i\\pi}=-1",
          conclusion: "One compact equation connects $e$, $i$, $\\pi$, and $-1$.",
        },
        {
          title: "Converting an exponential to rectangular form",
          prompt: "Write $e^{i\\pi/3}$ in the form $a+bi$.",
          questionMath: "e^{i\\pi/3}",
          steps: [
            { text: "Use Euler’s formula to split cosine and sine.", math: "e^{i\\pi/3}=\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}" },
            { text: "Evaluate both functions at the special angle.", math: "\\cos\\frac{\\pi}{3}=\\frac{1}{2},\\quad\\sin\\frac{\\pi}{3}=\\frac{\\sqrt{3}}{2}" },
            { text: "Write the result as a complex number.", math: "e^{i\\pi/3}=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i" },
          ],
          answerMath: "e^{i\\pi/3}=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i",
          conclusion: "This number lies on the unit circle at argument $\\pi/3$.",
        },
        {
          title: "A complex exponent with a real part",
          prompt: "Convert $e^{2+i\\pi/6}$ to trigonometric form and then to $a+bi$.",
          questionMath: "e^{2+i\\pi/6}",
          steps: [
            { text: "Separate the real and imaginary parts of the exponent.", math: "e^{2+i\\pi/6}=e^2e^{i\\pi/6}" },
            { text: "Apply Euler’s formula to the second factor.", math: "e^2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right)" },
            { text: "Use the special-angle values.", math: "e^2\\left(\\frac{\\sqrt{3}}{2}+\\frac{1}{2}i\\right)" },
          ],
          answerMath: "e^{2+i\\pi/6}=\\frac{\\sqrt{3}e^2}{2}+\\frac{e^2}{2}i",
          conclusion: "The real part $2$ sets the modulus $e^2$, while $\\pi/6$ sets the direction.",
        },
      ],
    },
    {
      title: "Finding All Nth Roots",
      summary:
        "To find the nth roots of a nonzero number, take the nth root of its modulus and divide the angle after adding full turns. The index $k$ gives exactly $n$ different directions, each separated by $2\\pi/n$.",
      formula:
        "w=R e^{i\\phi},\\quad z_k=R^{1/n}e^{i(\\phi+2k\\pi)/n},\\quad k=0,1,\\ldots,n-1",
      examples: [
        {
          title: "Square roots of one",
          prompt: "Find every complex number $z$ that satisfies this equation.",
          questionMath: "z^2=1",
          steps: [
            { text: "Write $1$ in polar form: its modulus is one and its argument is zero.", math: "1=e^{i(0+2k\\pi)}" },
            { text: "Take the square root of the modulus and divide the angle by two.", math: "z_k=e^{i(0+2k\\pi)/2},\\quad k=0,1" },
            { text: "Substitute both index values.", math: "z_0=e^0=1,\\quad z_1=e^{i\\pi}=-1" },
          ],
          answerMath: "z\\in\\{-1,1\\}",
          conclusion: "This quadratic has two complex roots on opposite sides of the origin.",
        },
        {
          title: "Cube roots of a positive number",
          prompt: "Find all three complex roots of this equation.",
          questionMath: "z^3=8",
          steps: [
            { text: "Write the right side as $8e^{i0}$.", math: "R=8,\\quad\\phi=0,\\quad n=3" },
            { text: "Each root has modulus equal to the cube root of eight.", math: "R^{1/3}=2" },
            { text: "Use $k=0,1,2$ to get the three angles.", math: "\\theta_k=\\frac{2k\\pi}{3}=0,\\frac{2\\pi}{3},\\frac{4\\pi}{3}" },
          ],
          answerMath: "z\\in\\left\\{2,\\,-1+\\sqrt{3}i,\\,-1-\\sqrt{3}i\\right\\}",
          conclusion: "The three roots lie on a circle of radius $2$, equally spaced by angle.",
        },
        {
          title: "Fourth roots of a negative number",
          prompt: "Find every complex solution in rectangular form.",
          questionMath: "z^4=-16",
          steps: [
            { text: "The number $-16$ has modulus $16$ and principal argument $\\pi$.", math: "-16=16e^{i\\pi}" },
            { text: "Each root has modulus $16^{1/4}=2$.", math: "|z_k|=2" },
            { text: "Find the four angles using indices $k=0,1,2,3$.", math: "\\theta_k=\\frac{\\pi+2k\\pi}{4}=\\frac{\\pi}{4},\\frac{3\\pi}{4},\\frac{5\\pi}{4},\\frac{7\\pi}{4}" },
            { text: "Convert each point on the circle to rectangular form.", math: "z_k\\in\\left\\{\\sqrt{2}(1+i),\\sqrt{2}(-1+i),\\sqrt{2}(-1-i),\\sqrt{2}(1-i)\\right\\}" },
          ],
          answerMath: "z=\\sqrt{2}(1+i),\\;\\sqrt{2}(-1+i),\\;\\sqrt{2}(-1-i),\\;\\sqrt{2}(1-i)",
          conclusion: "The four roots are equally spaced on a circle of radius $2$.",
        },
      ],
    },
    {
      title: "Roots of Unity and Their Geometry",
      summary:
        "The roots of $1$ are called roots of unity. They lie on the unit circle and form a regular polygon. This pattern helps solve higher-power equations and understand sums of complex roots.",
      formula:
        "z_k=e^{2k\\pi i/n},\\quad k=0,1,\\ldots,n-1,\\qquad\\sum_{k=0}^{n-1}z_k=0\\;(n>1)",
      examples: [
        {
          title: "Cube roots of unity",
          prompt: "Write all cube roots of unity in rectangular form.",
          questionMath: "z^3=1",
          steps: [
            { text: "Use modulus $1$, argument $0$, and indices $k=0,1,2$.", math: "z_k=e^{2k\\pi i/3}" },
            { text: "Find the three different directions.", math: "\\theta_0=0,\\quad\\theta_1=\\frac{2\\pi}{3},\\quad\\theta_2=\\frac{4\\pi}{3}" },
            { text: "Evaluate the exponential at each angle.", math: "z_0=1,\\quad z_1=-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i,\\quad z_2=-\\frac{1}{2}-\\frac{\\sqrt{3}}{2}i" },
          ],
          answerMath: "z\\in\\left\\{1,\\,-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i,\\,-\\frac{1}{2}-\\frac{\\sqrt{3}}{2}i\\right\\}",
          conclusion: "The three points form an equilateral triangle on the unit circle.",
        },
        {
          title: "The sum of five roots",
          prompt: "Without adding coordinates one by one, find the sum of all solutions to this equation.",
          questionMath: "z^5=32",
          steps: [
            { text: "Every root has modulus $32^{1/5}=2$ and angle $2k\\pi/5$.", math: "z_k=2e^{2k\\pi i/5},\\quad k=0,1,2,3,4" },
            { text: "Factor out $2$ and use a geometric series with $q=e^{2\\pi i/5}$.", math: "\\sum_{k=0}^{4}z_k=2(1+q+q^2+q^3+q^4)" },
            { text: "Since $q^5=1$ and $q\\ne1$, the geometric sum is zero.", math: "1+q+q^2+q^3+q^4=\\frac{q^5-1}{q-1}=0" },
          ],
          answerMath: "\\sum_{k=0}^{4}z_k=0",
          conclusion: "The five roots are evenly arranged around a circle, so their vectors cancel.",
        },
        {
          title: "Solving an equation with three roots",
          prompt: "Find every complex solution of $z^3=-8$.",
          questionMath: "z^3=-8",
          steps: [
            { text: "Write $-8$ with modulus $8$ and argument $\\pi$.", math: "-8=8e^{i\\pi}" },
            { text: "Each root has modulus $\\sqrt[3]{8}=2$; use indices $k=0,1,2$ for the angles.", math: "\\theta_k=\\frac{\\pi+2k\\pi}{3}=\\frac{\\pi}{3},\\pi,\\frac{5\\pi}{3}" },
            { text: "Evaluate the three points.", math: "z_0=1+\\sqrt{3}i,\\quad z_1=-2,\\quad z_2=1-\\sqrt{3}i" },
          ],
          answerMath: "z\\in\\left\\{1+\\sqrt{3}i,\\,-2,\\,1-\\sqrt{3}i\\right\\}",
          conclusion: "The three roots lie on a circle of radius $2$ and form an equilateral triangle.",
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
  visualTitle: "Complex Roots Studio",
  visualIntro:
    "Adjust the target’s modulus and argument, then choose the root degree. All roots appear around a circle; select an index to highlight one root and see its Euler form and coordinates.",
  chartAria: "Interactive Argand diagram showing the target number and all of its complex roots.",
  realAxis: "Real axis",
  imaginaryAxis: "Imaginary axis",
  targetModulus: "Target number’s modulus",
  targetArgument: "Target number’s argument (degrees)",
  rootDegree: "Root degree",
  rootIndex: "Select root index",
  targetLegend: "Target number",
  allRootsLegend: "Other roots",
  selectedRootLegend: "Selected root",
  polarOutput: "Root in trigonometric form",
  eulerOutput: "Root in Euler form",
  rectangularOutput: "Root in rectangular form",
  reset: "Reset",
  tipTitle: "Quick tip",
  tip:
    "Don’t stop after finding the principal root with $k=0$. Continue through $k=n-1$ to get every root. If the target is zero, its only nth root is zero.",
  outroTitle: "Complex roots make a fun pattern!",
  outro:
    "Change the root index in the studio. Notice how every point stays on one circle and shares the same angular spacing. Euler’s formula makes the pattern easy to calculate and visualize.",
};

const msMY: LessonCopy = {
  title: "Akar ke-n dan Bentuk Eksponen Euler",
  eyebrow: "NOMBOR KOMPLEKS · PENGKHUSUSAN MATEMATIK · BUKU ANIMASI SEKOLAH MENENGAH",
  intro:
    "Nombor kompleks boleh tersembunyi dalam eksponen, dan akar-akarnya membentuk corak yang tersusun pada satah kompleks. Jom kenali rumus Euler, cari akar ke-n, kemudian lihat titik-titiknya membentuk bulatan!",
  back: "Kembali ke Nombor Kompleks",
  summaryTitle: "Inti Pati",
  summary:
    "Rumus Euler menyatakan $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$. Jika $w=R e^{i\\phi}$ dan $z^n=w$, semua akarnya ialah $z_k=R^{1/n}e^{i(\\phi+2k\\pi)/n}$ bagi $k=0,1,\\ldots,n-1$. Akar yang berbeza mempunyai jarak sudut yang sama.",
  sections: [
    {
      title: "Rumus Euler dan Bentuk Eksponen",
      summary:
        "Rumus Euler menghubungkan eksponen kompleks dengan sinus dan kosinus. Bentuk $r e^{i\\theta}$ membawa maklumat yang sama seperti $r(\\cos\\theta+i\\sin\\theta)$: modulus $r$ dan argumen $\\theta$. Secara umum, $e^{a+bi}=e^a e^{ib}$.",
      formula: "e^{i\\theta}=\\cos\\theta+i\\sin\\theta,\\quad re^{i\\theta}=r(\\cos\\theta+i\\sin\\theta)",
      examples: [
        {
          title: "Identiti Euler yang terkenal",
          prompt: "Gunakan rumus Euler untuk memudahkan nombor ini.",
          questionMath: "e^{i\\pi}",
          steps: [
            { text: "Gunakan rumus Euler pada sudut $\\pi$.", math: "e^{i\\pi}=\\cos\\pi+i\\sin\\pi" },
            { text: "Masukkan nilai khas kosinus dan sinus.", math: "\\cos\\pi=-1,\\quad\\sin\\pi=0" },
            { text: "Gabungkan bahagian nyata dan imajiner.", math: "e^{i\\pi}=-1+0i" },
          ],
          answerMath: "e^{i\\pi}=-1",
          conclusion: "Satu persamaan ringkas menghubungkan $e$, $i$, $\\pi$ dan $-1$.",
        },
        {
          title: "Menukar eksponen kepada bentuk algebra",
          prompt: "Tuliskan $e^{i\\pi/3}$ dalam bentuk $a+bi$.",
          questionMath: "e^{i\\pi/3}",
          steps: [
            { text: "Gunakan rumus Euler untuk memisahkan kosinus dan sinus.", math: "e^{i\\pi/3}=\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}" },
            { text: "Nilai kedua-dua fungsi pada sudut istimewa.", math: "\\cos\\frac{\\pi}{3}=\\frac{1}{2},\\quad\\sin\\frac{\\pi}{3}=\\frac{\\sqrt{3}}{2}" },
            { text: "Susun semula sebagai nombor kompleks.", math: "e^{i\\pi/3}=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i" },
          ],
          answerMath: "e^{i\\pi/3}=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i",
          conclusion: "Nombor ini terletak pada bulatan unit dengan argumen $\\pi/3$.",
        },
        {
          title: "Eksponen kompleks dengan bahagian nyata",
          prompt: "Tukarkan $e^{2+i\\pi/6}$ kepada bentuk trigonometri, kemudian bentuk $a+bi$.",
          questionMath: "e^{2+i\\pi/6}",
          steps: [
            { text: "Pisahkan bahagian nyata dan imajiner pada eksponen.", math: "e^{2+i\\pi/6}=e^2e^{i\\pi/6}" },
            { text: "Gunakan rumus Euler pada faktor kedua.", math: "e^2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right)" },
            { text: "Gunakan nilai sudut istimewa.", math: "e^2\\left(\\frac{\\sqrt{3}}{2}+\\frac{1}{2}i\\right)" },
          ],
          answerMath: "e^{2+i\\pi/6}=\\frac{\\sqrt{3}e^2}{2}+\\frac{e^2}{2}i",
          conclusion: "Bahagian nyata $2$ menentukan modulus $e^2$, manakala $\\pi/6$ menentukan arah.",
        },
      ],
    },
    {
      title: "Menentukan Semua Akar ke-n",
      summary:
        "Untuk mencari akar ke-n bagi nombor bukan sifar, ambil akar kuasa $n$ bagi modulus dan bahagikan sudut selepas menambah putaran penuh. Indeks $k$ menghasilkan tepat $n$ arah berbeza, setiap satunya dipisahkan oleh $2\\pi/n$.",
      formula:
        "w=R e^{i\\phi},\\quad z_k=R^{1/n}e^{i(\\phi+2k\\pi)/n},\\quad k=0,1,\\ldots,n-1",
      examples: [
        {
          title: "Punca kuasa dua bagi satu",
          prompt: "Cari semua nombor kompleks $z$ yang memenuhi persamaan ini.",
          questionMath: "z^2=1",
          steps: [
            { text: "Tulis $1$ dalam bentuk kutub: modulusnya satu dan argumennya sifar.", math: "1=e^{i(0+2k\\pi)}" },
            { text: "Ambil punca kuasa dua modulus dan bahagikan sudut dengan dua.", math: "z_k=e^{i(0+2k\\pi)/2},\\quad k=0,1" },
            { text: "Masukkan kedua-dua nilai indeks.", math: "z_0=e^0=1,\\quad z_1=e^{i\\pi}=-1" },
          ],
          answerMath: "z\\in\\{-1,1\\}",
          conclusion: "Persamaan kuadratik ini mempunyai dua akar kompleks yang bertentangan arah.",
        },
        {
          title: "Punca kuasa tiga bagi nombor positif",
          prompt: "Cari ketiga-tiga akar kompleks bagi persamaan ini.",
          questionMath: "z^3=8",
          steps: [
            { text: "Tulis sebelah kanan sebagai $8e^{i0}$.", math: "R=8,\\quad\\phi=0,\\quad n=3" },
            { text: "Modulus setiap akar ialah punca kuasa tiga bagi lapan.", math: "R^{1/3}=2" },
            { text: "Gunakan $k=0,1,2$ untuk mendapatkan tiga sudut.", math: "\\theta_k=\\frac{2k\\pi}{3}=0,\\frac{2\\pi}{3},\\frac{4\\pi}{3}" },
          ],
          answerMath: "z\\in\\left\\{2,\\,-1+\\sqrt{3}i,\\,-1-\\sqrt{3}i\\right\\}",
          conclusion: "Ketiga-tiga akar berada pada bulatan berjari-jari $2$ dengan jarak sudut yang sama.",
        },
        {
          title: "Punca kuasa empat bagi nombor negatif",
          prompt: "Cari semua penyelesaian kompleks dalam bentuk algebra.",
          questionMath: "z^4=-16",
          steps: [
            { text: "Nombor $-16$ mempunyai modulus $16$ dan argumen utama $\\pi$.", math: "-16=16e^{i\\pi}" },
            { text: "Modulus setiap akar ialah $16^{1/4}=2$.", math: "|z_k|=2" },
            { text: "Cari empat sudut menggunakan indeks $k=0,1,2,3$.", math: "\\theta_k=\\frac{\\pi+2k\\pi}{4}=\\frac{\\pi}{4},\\frac{3\\pi}{4},\\frac{5\\pi}{4},\\frac{7\\pi}{4}" },
            { text: "Tukarkan setiap titik pada bulatan kepada bentuk algebra.", math: "z_k\\in\\left\\{\\sqrt{2}(1+i),\\sqrt{2}(-1+i),\\sqrt{2}(-1-i),\\sqrt{2}(1-i)\\right\\}" },
          ],
          answerMath: "z=\\sqrt{2}(1+i),\\;\\sqrt{2}(-1+i),\\;\\sqrt{2}(-1-i),\\;\\sqrt{2}(1-i)",
          conclusion: "Keempat-empat akar terpisah sama rata pada bulatan berjari-jari $2$.",
        },
      ],
    },
    {
      title: "Akar Unit dan Corak Geometri",
      summary:
        "Akar bagi $1$ dipanggil akar unit. Semuanya terletak pada bulatan unit dan membentuk poligon sekata. Corak ini membantu menyelesaikan persamaan berpangkat tinggi serta memahami jumlah akar kompleks.",
      formula:
        "z_k=e^{2k\\pi i/n},\\quad k=0,1,\\ldots,n-1,\\qquad\\sum_{k=0}^{n-1}z_k=0\\;(n>1)",
      examples: [
        {
          title: "Akar kuasa tiga bagi unit",
          prompt: "Tuliskan semua akar kuasa tiga bagi satu dalam bentuk algebra.",
          questionMath: "z^3=1",
          steps: [
            { text: "Gunakan modulus $1$, argumen $0$ dan indeks $k=0,1,2$.", math: "z_k=e^{2k\\pi i/3}" },
            { text: "Cari tiga arah yang berbeza.", math: "\\theta_0=0,\\quad\\theta_1=\\frac{2\\pi}{3},\\quad\\theta_2=\\frac{4\\pi}{3}" },
            { text: "Nilai eksponen pada setiap sudut.", math: "z_0=1,\\quad z_1=-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i,\\quad z_2=-\\frac{1}{2}-\\frac{\\sqrt{3}}{2}i" },
          ],
          answerMath: "z\\in\\left\\{1,\\,-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i,\\,-\\frac{1}{2}-\\frac{\\sqrt{3}}{2}i\\right\\}",
          conclusion: "Ketiga-tiga titik membentuk segi tiga sama sisi pada bulatan unit.",
        },
        {
          title: "Jumlah lima akar",
          prompt: "Tanpa menjumlahkan koordinat satu demi satu, cari jumlah semua penyelesaian persamaan ini.",
          questionMath: "z^5=32",
          steps: [
            { text: "Setiap akar bermodulus $32^{1/5}=2$ dan bersudut $2k\\pi/5$.", math: "z_k=2e^{2k\\pi i/5},\\quad k=0,1,2,3,4" },
            { text: "Faktorkan $2$ dan gunakan janjang geometri dengan $q=e^{2\\pi i/5}$.", math: "\\sum_{k=0}^{4}z_k=2(1+q+q^2+q^3+q^4)" },
            { text: "Oleh sebab $q^5=1$ dan $q\\ne1$, jumlah janjang itu sifar.", math: "1+q+q^2+q^3+q^4=\\frac{q^5-1}{q-1}=0" },
          ],
          answerMath: "\\sum_{k=0}^{4}z_k=0",
          conclusion: "Lima akar tersusun sekata mengelilingi bulatan, jadi jumlah vektornya saling menghapuskan.",
        },
        {
          title: "Menyelesaikan persamaan dengan tiga akar",
          prompt: "Cari semua penyelesaian kompleks bagi $z^3=-8$.",
          questionMath: "z^3=-8",
          steps: [
            { text: "Tulis $-8$ dengan modulus $8$ dan argumen $\\pi$.", math: "-8=8e^{i\\pi}" },
            { text: "Modulus setiap akar ialah $\\sqrt[3]{8}=2$; gunakan indeks $k=0,1,2$ untuk sudutnya.", math: "\\theta_k=\\frac{\\pi+2k\\pi}{3}=\\frac{\\pi}{3},\\pi,\\frac{5\\pi}{3}" },
            { text: "Nilai ketiga-tiga titik tersebut.", math: "z_0=1+\\sqrt{3}i,\\quad z_1=-2,\\quad z_2=1-\\sqrt{3}i" },
          ],
          answerMath: "z\\in\\left\\{1+\\sqrt{3}i,\\,-2,\\,1-\\sqrt{3}i\\right\\}",
          conclusion: "Ketiga-tiga akar berada pada bulatan berjari-jari $2$ dan membentuk segi tiga sama sisi.",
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
  visualTitle: "Studio Akar Kompleks",
  visualIntro:
    "Laraskan modulus dan argumen nombor sasaran, kemudian pilih indeks akar. Semua akar muncul mengelilingi bulatan; pilih indeks untuk menyerlahkan satu akar dan melihat bentuk Euler serta koordinatnya.",
  chartAria: "Rajah Argand interaktif yang menunjukkan nombor sasaran dan semua akar kompleksnya.",
  realAxis: "Paksi nyata",
  imaginaryAxis: "Paksi imajiner",
  targetModulus: "Modulus nombor sasaran",
  targetArgument: "Argumen nombor sasaran (darjah)",
  rootDegree: "Indeks akar",
  rootIndex: "Pilih indeks akar",
  targetLegend: "Nombor sasaran",
  allRootsLegend: "Akar lain",
  selectedRootLegend: "Akar pilihan",
  polarOutput: "Akar dalam bentuk trigonometri",
  eulerOutput: "Akar dalam bentuk Euler",
  rectangularOutput: "Akar dalam bentuk algebra",
  reset: "Tetapkan semula",
  tipTitle: "Petua pantas",
  tip:
    "Jangan berhenti selepas mendapat akar utama dengan $k=0$. Teruskan sehingga $k=n-1$ untuk memperoleh semua akar. Jika nombor sasaran sifar, satu-satunya akar ke-n ialah sifar.",
  outroTitle: "Akar kompleks membentuk corak yang menarik!",
  outro:
    "Cuba ubah indeks akar dalam Studio. Perhatikan semua titik kekal pada bulatan yang sama dan mempunyai jarak sudut seragam. Rumus Euler memudahkan corak ini dikira dan divisualisasikan.",
};

const ja: LessonCopy = {
  title: "n乗根と指数形式・オイラーの公式",
  eyebrow: "複素数 · 数学発展 · 高校アニメーション教材",
  intro:
    "複素数は指数の中にも現れ、その根は複素平面上にきれいな模様をつくります。オイラーの公式を学び、n乗根を求め、点が円をつくる様子を見てみましょう！",
  back: "複素数に戻る",
  summaryTitle: "要点まとめ",
  summary:
    "オイラーの公式は $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$ です。$w=R e^{i\\phi}$ かつ $z^n=w$ のとき、すべての根は $z_k=R^{1/n}e^{i(\\phi+2k\\pi)/n}$（$k=0,1,\\ldots,n-1$）です。異なる根の偏角は等間隔です。",
  sections: [
    {
      title: "オイラーの公式と指数形式",
      summary:
        "オイラーの公式は複素指数関数と正弦・余弦を結び付けます。$r e^{i\\theta}$ は $r(\\cos\\theta+i\\sin\\theta)$ と同じ情報、つまり絶対値 $r$ と偏角 $\\theta$ を表します。一般に $e^{a+bi}=e^a e^{ib}$ です。",
      formula: "e^{i\\theta}=\\cos\\theta+i\\sin\\theta,\\quad re^{i\\theta}=r(\\cos\\theta+i\\sin\\theta)",
      examples: [
        {
          title: "有名なオイラーの等式",
          prompt: "オイラーの公式を使って、次の数を簡単にしましょう。",
          questionMath: "e^{i\\pi}",
          steps: [
            { text: "角度 $\\pi$ にオイラーの公式を適用します。", math: "e^{i\\pi}=\\cos\\pi+i\\sin\\pi" },
            { text: "余弦と正弦の特別な値を代入します。", math: "\\cos\\pi=-1,\\quad\\sin\\pi=0" },
            { text: "実部と虚部をまとめます。", math: "e^{i\\pi}=-1+0i" },
          ],
          answerMath: "e^{i\\pi}=-1",
          conclusion: "一つの式で $e$、$i$、$\\pi$、$-1$ が結び付きます。",
        },
        {
          title: "指数形式を代数形式に直す",
          prompt: "$e^{i\\pi/3}$ を $a+bi$ の形で表しましょう。",
          questionMath: "e^{i\\pi/3}",
          steps: [
            { text: "オイラーの公式で余弦と正弦に分けます。", math: "e^{i\\pi/3}=\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}" },
            { text: "特別な角度で二つの値を求めます。", math: "\\cos\\frac{\\pi}{3}=\\frac{1}{2},\\quad\\sin\\frac{\\pi}{3}=\\frac{\\sqrt{3}}{2}" },
            { text: "複素数の形にまとめます。", math: "e^{i\\pi/3}=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i" },
          ],
          answerMath: "e^{i\\pi/3}=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i",
          conclusion: "この数は絶対値 1、偏角 $\\pi/3$ で単位円上にあります。",
        },
        {
          title: "実部を含む複素指数",
          prompt: "$e^{2+i\\pi/6}$ を三角形式から $a+bi$ の形に直しましょう。",
          questionMath: "e^{2+i\\pi/6}",
          steps: [
            { text: "指数の実部と虚部を分けます。", math: "e^{2+i\\pi/6}=e^2e^{i\\pi/6}" },
            { text: "後ろの因子にオイラーの公式を使います。", math: "e^2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right)" },
            { text: "特別な角度の値を使います。", math: "e^2\\left(\\frac{\\sqrt{3}}{2}+\\frac{1}{2}i\\right)" },
          ],
          answerMath: "e^{2+i\\pi/6}=\\frac{\\sqrt{3}e^2}{2}+\\frac{e^2}{2}i",
          conclusion: "実部 $2$ が絶対値 $e^2$ を決め、$\\pi/6$ が向きを決めます。",
        },
      ],
    },
    {
      title: "すべての n 乗根を求める",
      summary:
        "0 でない複素数の n 乗根は、絶対値の n 乗根を求め、偏角に一周分ずつ加えてから $n$ で割ります。$k$ を変えると異なる $n$ 個の方向が得られ、偏角の間隔は $2\\pi/n$ です。",
      formula:
        "w=R e^{i\\phi},\\quad z_k=R^{1/n}e^{i(\\phi+2k\\pi)/n},\\quad k=0,1,\\ldots,n-1",
      examples: [
        {
          title: "1 の平方根",
          prompt: "次の方程式を満たす複素数 $z$ をすべて求めましょう。",
          questionMath: "z^2=1",
          steps: [
            { text: "$1$ を極形式で表します。絶対値は 1、偏角は 0 です。", math: "1=e^{i(0+2k\\pi)}" },
            { text: "絶対値の平方根を取り、角度を 2 で割ります。", math: "z_k=e^{i(0+2k\\pi)/2},\\quad k=0,1" },
            { text: "二つの指数を代入します。", math: "z_0=e^0=1,\\quad z_1=e^{i\\pi}=-1" },
          ],
          answerMath: "z\\in\\{-1,1\\}",
          conclusion: "この二次方程式の二つの複素根は、原点をはさんで反対側にあります。",
        },
        {
          title: "正の数の立方根",
          prompt: "次の方程式の複素数解を三つすべて求めましょう。",
          questionMath: "z^3=8",
          steps: [
            { text: "右辺を $8e^{i0}$ と表します。", math: "R=8,\\quad\\phi=0,\\quad n=3" },
            { text: "各根の絶対値は 8 の立方根です。", math: "R^{1/3}=2" },
            { text: "$k=0,1,2$ を使って三つの角度を求めます。", math: "\\theta_k=\\frac{2k\\pi}{3}=0,\\frac{2\\pi}{3},\\frac{4\\pi}{3}" },
          ],
          answerMath: "z\\in\\left\\{2,\\,-1+\\sqrt{3}i,\\,-1-\\sqrt{3}i\\right\\}",
          conclusion: "三つの根は半径 2 の円上に等しい角度間隔で並びます。",
        },
        {
          title: "負の数の 4 乗根",
          prompt: "方程式の複素数解をすべて代数形式で求めましょう。",
          questionMath: "z^4=-16",
          steps: [
            { text: "$-16$ の絶対値は $16$、主偏角は $\\pi$ です。", math: "-16=16e^{i\\pi}" },
            { text: "各根の絶対値は $16^{1/4}=2$ です。", math: "|z_k|=2" },
            { text: "$k=0,1,2,3$ で四つの角度を計算します。", math: "\\theta_k=\\frac{\\pi+2k\\pi}{4}=\\frac{\\pi}{4},\\frac{3\\pi}{4},\\frac{5\\pi}{4},\\frac{7\\pi}{4}" },
            { text: "円上の各点を代数形式に直します。", math: "z_k\\in\\left\\{\\sqrt{2}(1+i),\\sqrt{2}(-1+i),\\sqrt{2}(-1-i),\\sqrt{2}(1-i)\\right\\}" },
          ],
          answerMath: "z=\\sqrt{2}(1+i),\\;\\sqrt{2}(-1+i),\\;\\sqrt{2}(-1-i),\\;\\sqrt{2}(1-i)",
          conclusion: "四つの根は半径 2 の円上に等間隔で並びます。",
        },
      ],
    },
    {
      title: "1 の n 乗根と幾何学的な規則",
      summary:
        "$1$ の根は 1 の冪根と呼ばれます。すべて単位円上にあり、正多角形をつくります。この規則は高次方程式を解いたり、複素数の根の和を考えたりするときに役立ちます。",
      formula:
        "z_k=e^{2k\\pi i/n},\\quad k=0,1,\\ldots,n-1,\\qquad\\sum_{k=0}^{n-1}z_k=0\\;(n>1)",
      examples: [
        {
          title: "1 の立方根",
          prompt: "1 の立方根をすべて代数形式で表しましょう。",
          questionMath: "z^3=1",
          steps: [
            { text: "絶対値 $1$、偏角 $0$ とし、$k=0,1,2$ を使います。", math: "z_k=e^{2k\\pi i/3}" },
            { text: "三つの異なる方向を求めます。", math: "\\theta_0=0,\\quad\\theta_1=\\frac{2\\pi}{3},\\quad\\theta_2=\\frac{4\\pi}{3}" },
            { text: "各角度で指数を計算します。", math: "z_0=1,\\quad z_1=-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i,\\quad z_2=-\\frac{1}{2}-\\frac{\\sqrt{3}}{2}i" },
          ],
          answerMath: "z\\in\\left\\{1,\\,-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i,\\,-\\frac{1}{2}-\\frac{\\sqrt{3}}{2}i\\right\\}",
          conclusion: "三つの点は単位円上に正三角形をつくります。",
        },
        {
          title: "五つの根の和",
          prompt: "座標を一つずつ足さずに、次の方程式の解の和を求めましょう。",
          questionMath: "z^5=32",
          steps: [
            { text: "すべての根の絶対値は $32^{1/5}=2$、偏角は $2k\\pi/5$ です。", math: "z_k=2e^{2k\\pi i/5},\\quad k=0,1,2,3,4" },
            { text: "$2$ をくくり出し、$q=e^{2\\pi i/5}$ とする等比数列を使います。", math: "\\sum_{k=0}^{4}z_k=2(1+q+q^2+q^3+q^4)" },
            { text: "$q^5=1$ かつ $q\\ne1$ なので、等比数列の和は 0 です。", math: "1+q+q^2+q^3+q^4=\\frac{q^5-1}{q-1}=0" },
          ],
          answerMath: "\\sum_{k=0}^{4}z_k=0",
          conclusion: "五つの根は円周上に均等に並ぶので、ベクトルの和は打ち消し合います。",
        },
        {
          title: "三つの根をもつ方程式を解く",
          prompt: "$z^3=-8$ の複素数解をすべて求めましょう。",
          questionMath: "z^3=-8",
          steps: [
            { text: "$-8$ の絶対値を $8$、偏角を $\\pi$ とします。", math: "-8=8e^{i\\pi}" },
            { text: "各根の絶対値は $\\sqrt[3]{8}=2$ です。$k=0,1,2$ を使って角度を求めます。", math: "\\theta_k=\\frac{\\pi+2k\\pi}{3}=\\frac{\\pi}{3},\\pi,\\frac{5\\pi}{3}" },
            { text: "三つの点を計算します。", math: "z_0=1+\\sqrt{3}i,\\quad z_1=-2,\\quad z_2=1-\\sqrt{3}i" },
          ],
          answerMath: "z\\in\\left\\{1+\\sqrt{3}i,\\,-2,\\,1-\\sqrt{3}i\\right\\}",
          conclusion: "三つの根は半径 2 の円上に正三角形をつくります。",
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
  visualTitle: "複素数の根スタジオ",
  visualIntro:
    "元の数の絶対値と偏角、根の次数を調整しましょう。すべての根が円周上に表示されます。番号を選ぶと、その根のオイラー形式と座標を確認できます。",
  chartAria: "元の複素数とすべての複素数の根を表示するインタラクティブなアルガン図。",
  realAxis: "実軸",
  imaginaryAxis: "虚軸",
  targetModulus: "元の数の絶対値",
  targetArgument: "元の数の偏角（度）",
  rootDegree: "根の次数",
  rootIndex: "根の番号を選択",
  targetLegend: "元の数",
  allRootsLegend: "ほかの根",
  selectedRootLegend: "選択中の根",
  polarOutput: "三角形式の根",
  eulerOutput: "オイラー形式の根",
  rectangularOutput: "代数形式の根",
  reset: "リセット",
  tipTitle: "コツ",
  tip:
    "$k=0$ の主根だけで終わらないようにしましょう。$k=n-1$ まで調べるとすべての根が見つかります。元の数が 0 の場合、n 乗根は 0 だけです。",
  outroTitle: "複素数の根が楽しい模様をつくる！",
  outro:
    "スタジオで根の番号を変えてみましょう。すべての点が同じ円上にあり、角度が等間隔になっていることを確認できます。オイラーの公式を使えば計算も図示も簡単です。",
};

const zhCN: LessonCopy = {
  title: "复数的 n 次根与指数形式、欧拉公式",
  eyebrow: "复数 · 数学拓展 · 高中动画教材",
  intro:
    "复数可以藏在指数中，它的各个根还会在复平面上排成整齐的图案。让我们认识欧拉公式，求出 n 次根，再看看这些点如何组成一个圆！",
  back: "返回复数",
  summaryTitle: "要点总结",
  summary:
    "欧拉公式为 $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$。若 $w=R e^{i\\phi}$ 且 $z^n=w$，所有根为 $z_k=R^{1/n}e^{i(\\phi+2k\\pi)/n}$，其中 $k=0,1,\\ldots,n-1$。不同根的辐角间隔相等。",
  sections: [
    {
      title: "欧拉公式与指数形式",
      summary:
        "欧拉公式把复指数与正弦、余弦联系起来。$r e^{i\\theta}$ 和 $r(\\cos\\theta+i\\sin\\theta)$ 表示相同的信息：模为 $r$，辐角为 $\\theta$。一般地，$e^{a+bi}=e^a e^{ib}$。",
      formula: "e^{i\\theta}=\\cos\\theta+i\\sin\\theta,\\quad re^{i\\theta}=r(\\cos\\theta+i\\sin\\theta)",
      examples: [
        {
          title: "著名的欧拉恒等式",
          prompt: "使用欧拉公式化简这个数。",
          questionMath: "e^{i\\pi}",
          steps: [
            { text: "在角度 $\\pi$ 处应用欧拉公式。", math: "e^{i\\pi}=\\cos\\pi+i\\sin\\pi" },
            { text: "代入余弦和正弦的特殊值。", math: "\\cos\\pi=-1,\\quad\\sin\\pi=0" },
            { text: "合并实部和虚部。", math: "e^{i\\pi}=-1+0i" },
          ],
          answerMath: "e^{i\\pi}=-1",
          conclusion: "一个简洁的等式连接了 $e$、$i$、$\\pi$ 和 $-1$。",
        },
        {
          title: "把指数形式转换为代数形式",
          prompt: "把 $e^{i\\pi/3}$ 写成 $a+bi$ 的形式。",
          questionMath: "e^{i\\pi/3}",
          steps: [
            { text: "用欧拉公式将余弦和正弦分开。", math: "e^{i\\pi/3}=\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}" },
            { text: "计算特殊角处两个三角函数的值。", math: "\\cos\\frac{\\pi}{3}=\\frac{1}{2},\\quad\\sin\\frac{\\pi}{3}=\\frac{\\sqrt{3}}{2}" },
            { text: "重新组合成复数。", math: "e^{i\\pi/3}=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i" },
          ],
          answerMath: "e^{i\\pi/3}=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i",
          conclusion: "这个复数位于单位圆上，辐角为 $\\pi/3$。",
        },
        {
          title: "带实部的复指数",
          prompt: "先把 $e^{2+i\\pi/6}$ 化为三角形式，再写成 $a+bi$。",
          questionMath: "e^{2+i\\pi/6}",
          steps: [
            { text: "分离指数中的实部和虚部。", math: "e^{2+i\\pi/6}=e^2e^{i\\pi/6}" },
            { text: "对第二个因子应用欧拉公式。", math: "e^2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right)" },
            { text: "代入特殊角的函数值。", math: "e^2\\left(\\frac{\\sqrt{3}}{2}+\\frac{1}{2}i\\right)" },
          ],
          answerMath: "e^{2+i\\pi/6}=\\frac{\\sqrt{3}e^2}{2}+\\frac{e^2}{2}i",
          conclusion: "实部 $2$ 决定模 $e^2$，而 $\\pi/6$ 决定方向。",
        },
      ],
    },
    {
      title: "求出所有 n 次根",
      summary:
        "求非零复数的 n 次根时，先求模的 n 次方根，再把加上整圈后的辐角除以 $n$。改变指标 $k$ 会得到恰好 $n$ 个不同方向，相邻辐角相差 $2\\pi/n$。",
      formula:
        "w=R e^{i\\phi},\\quad z_k=R^{1/n}e^{i(\\phi+2k\\pi)/n},\\quad k=0,1,\\ldots,n-1",
      examples: [
        {
          title: "1 的平方根",
          prompt: "求出满足这个方程的所有复数 $z$。",
          questionMath: "z^2=1",
          steps: [
            { text: "把 $1$ 写成极形式：模为 1，辐角为 0。", math: "1=e^{i(0+2k\\pi)}" },
            { text: "对模开平方，并把角度除以 2。", math: "z_k=e^{i(0+2k\\pi)/2},\\quad k=0,1" },
            { text: "分别代入两个指标值。", math: "z_0=e^0=1,\\quad z_1=e^{i\\pi}=-1" },
          ],
          answerMath: "z\\in\\{-1,1\\}",
          conclusion: "这个二次方程的两个复根位于原点两侧。",
        },
        {
          title: "正数的立方根",
          prompt: "求出这个方程的三个复数根。",
          questionMath: "z^3=8",
          steps: [
            { text: "把右边写成 $8e^{i0}$。", math: "R=8,\\quad\\phi=0,\\quad n=3" },
            { text: "每个根的模都是 8 的立方根。", math: "R^{1/3}=2" },
            { text: "使用 $k=0,1,2$ 得到三个角度。", math: "\\theta_k=\\frac{2k\\pi}{3}=0,\\frac{2\\pi}{3},\\frac{4\\pi}{3}" },
          ],
          answerMath: "z\\in\\left\\{2,\\,-1+\\sqrt{3}i,\\,-1-\\sqrt{3}i\\right\\}",
          conclusion: "三个根位于半径为 $2$ 的圆上，角度间隔相等。",
        },
        {
          title: "负数的四次根",
          prompt: "用代数形式求出这个方程的所有复数解。",
          questionMath: "z^4=-16",
          steps: [
            { text: "$-16$ 的模为 $16$，主辐角为 $\\pi$。", math: "-16=16e^{i\\pi}" },
            { text: "每个根的模为 $16^{1/4}=2$。", math: "|z_k|=2" },
            { text: "代入 $k=0,1,2,3$，求出四个角度。", math: "\\theta_k=\\frac{\\pi+2k\\pi}{4}=\\frac{\\pi}{4},\\frac{3\\pi}{4},\\frac{5\\pi}{4},\\frac{7\\pi}{4}" },
            { text: "把圆上的每个点转换为代数形式。", math: "z_k\\in\\left\\{\\sqrt{2}(1+i),\\sqrt{2}(-1+i),\\sqrt{2}(-1-i),\\sqrt{2}(1-i)\\right\\}" },
          ],
          answerMath: "z=\\sqrt{2}(1+i),\\;\\sqrt{2}(-1+i),\\;\\sqrt{2}(-1-i),\\;\\sqrt{2}(1-i)",
          conclusion: "四个根在半径为 $2$ 的圆上等间距排列。",
        },
      ],
    },
    {
      title: "单位根与几何规律",
      summary:
        "$1$ 的各个根称为单位根。它们都位于单位圆上，并组成正多边形。这个规律有助于求解高次方程和理解复数根的和。",
      formula:
        "z_k=e^{2k\\pi i/n},\\quad k=0,1,\\ldots,n-1,\\qquad\\sum_{k=0}^{n-1}z_k=0\\;(n>1)",
      examples: [
        {
          title: "1 的立方根",
          prompt: "用代数形式写出 1 的所有立方根。",
          questionMath: "z^3=1",
          steps: [
            { text: "取模 $1$、辐角 $0$，并使用指标 $k=0,1,2$。", math: "z_k=e^{2k\\pi i/3}" },
            { text: "求出三个不同的方向。", math: "\\theta_0=0,\\quad\\theta_1=\\frac{2\\pi}{3},\\quad\\theta_2=\\frac{4\\pi}{3}" },
            { text: "计算每个角度对应的指数形式。", math: "z_0=1,\\quad z_1=-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i,\\quad z_2=-\\frac{1}{2}-\\frac{\\sqrt{3}}{2}i" },
          ],
          answerMath: "z\\in\\left\\{1,\\,-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i,\\,-\\frac{1}{2}-\\frac{\\sqrt{3}}{2}i\\right\\}",
          conclusion: "三个点在单位圆上组成一个等边三角形。",
        },
        {
          title: "五个根的和",
          prompt: "不逐个相加坐标，求这个方程所有解的和。",
          questionMath: "z^5=32",
          steps: [
            { text: "每个根的模为 $32^{1/5}=2$，辐角为 $2k\\pi/5$。", math: "z_k=2e^{2k\\pi i/5},\\quad k=0,1,2,3,4" },
            { text: "提出 $2$，并令 $q=e^{2\\pi i/5}$，使用等比数列求和。", math: "\\sum_{k=0}^{4}z_k=2(1+q+q^2+q^3+q^4)" },
            { text: "因为 $q^5=1$ 且 $q\\ne1$，所以等比数列的和为零。", math: "1+q+q^2+q^3+q^4=\\frac{q^5-1}{q-1}=0" },
          ],
          answerMath: "\\sum_{k=0}^{4}z_k=0",
          conclusion: "五个根沿圆周均匀排列，因此它们的向量和相互抵消。",
        },
        {
          title: "求解有三个根的方程",
          prompt: "求出 $z^3=-8$ 的所有复数解。",
          questionMath: "z^3=-8",
          steps: [
            { text: "把 $-8$ 写成模为 $8$、辐角为 $\\pi$ 的形式。", math: "-8=8e^{i\\pi}" },
            { text: "每个根的模为 $\\sqrt[3]{8}=2$；用 $k=0,1,2$ 求角度。", math: "\\theta_k=\\frac{\\pi+2k\\pi}{3}=\\frac{\\pi}{3},\\pi,\\frac{5\\pi}{3}" },
            { text: "计算这三个点。", math: "z_0=1+\\sqrt{3}i,\\quad z_1=-2,\\quad z_2=1-\\sqrt{3}i" },
          ],
          answerMath: "z\\in\\left\\{1+\\sqrt{3}i,\\,-2,\\,1-\\sqrt{3}i\\right\\}",
          conclusion: "三个根位于半径为 $2$ 的圆上，并组成等边三角形。",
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
  visualTitle: "复数根探索室",
  visualIntro:
    "调整目标复数的模和辐角，再选择根的次数。所有根会显示在圆周上；选择一个指标即可突出显示对应的根，并查看它的欧拉形式和坐标。",
  chartAria: "显示目标复数及其所有复数根的交互式阿尔冈图。",
  realAxis: "实轴",
  imaginaryAxis: "虚轴",
  targetModulus: "目标复数的模",
  targetArgument: "目标复数的辐角（度）",
  rootDegree: "根的次数",
  rootIndex: "选择根的指标",
  targetLegend: "目标复数",
  allRootsLegend: "其他根",
  selectedRootLegend: "选中的根",
  polarOutput: "三角形式的根",
  eulerOutput: "欧拉形式的根",
  rectangularOutput: "代数形式的根",
  reset: "重置",
  tipTitle: "小提示",
  tip:
    "找到 $k=0$ 的主根后不要停下来。继续取到 $k=n-1$，才能得到所有根。如果目标数为零，它唯一的 n 次根也是零。",
  outroTitle: "复数根也能排出有趣图案！",
  outro:
    "在探索室里改变根的指标。观察所有点都位于同一个圆上，而且角度间隔相等。欧拉公式让这种规律更容易计算和观察。",
};

const ru: LessonCopy = {
  title: "Корни n-й степени и показательная форма Эйлера",
  eyebrow: "КОМПЛЕКСНЫЕ ЧИСЛА · УГЛУБЛЁННАЯ МАТЕМАТИКА · АНИМИРОВАННЫЙ УЧЕБНИК ДЛЯ СТАРШЕЙ ШКОЛЫ",
  intro:
    "Комплексные числа могут скрываться в показателе, а их корни образуют красивый узор на комплексной плоскости. Познакомимся с формулой Эйлера, найдём корни n-й степени и увидим, как точки складываются в окружность!",
  back: "Назад к комплексным числам",
  summaryTitle: "Кратко о главном",
  summary:
    "Формула Эйлера: $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$. Если $w=R e^{i\\phi}$ и $z^n=w$, все корни имеют вид $z_k=R^{1/n}e^{i(\\phi+2k\\pi)/n}$ при $k=0,1,\\ldots,n-1$. Аргументы различных корней расположены на одинаковом расстоянии.",
  sections: [
    {
      title: "Формула Эйлера и показательная форма",
      summary:
        "Формула Эйлера связывает комплексную экспоненту с синусом и косинусом. Записи $r e^{i\\theta}$ и $r(\\cos\\theta+i\\sin\\theta)$ содержат одинаковую информацию: модуль $r$ и аргумент $\\theta$. В общем случае $e^{a+bi}=e^a e^{ib}$.",
      formula: "e^{i\\theta}=\\cos\\theta+i\\sin\\theta,\\quad re^{i\\theta}=r(\\cos\\theta+i\\sin\\theta)",
      examples: [
        {
          title: "Знаменитое тождество Эйлера",
          prompt: "Упростите число с помощью формулы Эйлера.",
          questionMath: "e^{i\\pi}",
          steps: [
            { text: "Примените формулу Эйлера к углу $\\pi$.", math: "e^{i\\pi}=\\cos\\pi+i\\sin\\pi" },
            { text: "Подставьте специальные значения косинуса и синуса.", math: "\\cos\\pi=-1,\\quad\\sin\\pi=0" },
            { text: "Объедините действительную и мнимую части.", math: "e^{i\\pi}=-1+0i" },
          ],
          answerMath: "e^{i\\pi}=-1",
          conclusion: "Одно короткое равенство связывает $e$, $i$, $\\pi$ и $-1$.",
        },
        {
          title: "Переход от показательной формы к алгебраической",
          prompt: "Представьте $e^{i\\pi/3}$ в виде $a+bi$.",
          questionMath: "e^{i\\pi/3}",
          steps: [
            { text: "Используйте формулу Эйлера, чтобы разделить косинус и синус.", math: "e^{i\\pi/3}=\\cos\\frac{\\pi}{3}+i\\sin\\frac{\\pi}{3}" },
            { text: "Вычислите значения функций для специального угла.", math: "\\cos\\frac{\\pi}{3}=\\frac{1}{2},\\quad\\sin\\frac{\\pi}{3}=\\frac{\\sqrt{3}}{2}" },
            { text: "Запишите результат как комплексное число.", math: "e^{i\\pi/3}=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i" },
          ],
          answerMath: "e^{i\\pi/3}=\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i",
          conclusion: "Это число лежит на единичной окружности и имеет аргумент $\\pi/3$.",
        },
        {
          title: "Комплексный показатель с действительной частью",
          prompt: "Преобразуйте $e^{2+i\\pi/6}$ сначала в тригонометрическую, затем в алгебраическую форму.",
          questionMath: "e^{2+i\\pi/6}",
          steps: [
            { text: "Разделите действительную и мнимую части показателя.", math: "e^{2+i\\pi/6}=e^2e^{i\\pi/6}" },
            { text: "Примените формулу Эйлера ко второму множителю.", math: "e^2\\left(\\cos\\frac{\\pi}{6}+i\\sin\\frac{\\pi}{6}\\right)" },
            { text: "Подставьте значения для специального угла.", math: "e^2\\left(\\frac{\\sqrt{3}}{2}+\\frac{1}{2}i\\right)" },
          ],
          answerMath: "e^{2+i\\pi/6}=\\frac{\\sqrt{3}e^2}{2}+\\frac{e^2}{2}i",
          conclusion: "Действительная часть $2$ задаёт модуль $e^2$, а $\\pi/6$ определяет направление.",
        },
      ],
    },
    {
      title: "Находим все корни n-й степени",
      summary:
        "Чтобы найти корни n-й степени ненулевого числа, извлеките корень n-й степени из модуля и разделите аргумент после прибавления полных оборотов. Индекс $k$ даёт ровно $n$ различных направлений с шагом $2\\pi/n$.",
      formula:
        "w=R e^{i\\phi},\\quad z_k=R^{1/n}e^{i(\\phi+2k\\pi)/n},\\quad k=0,1,\\ldots,n-1",
      examples: [
        {
          title: "Квадратные корни из единицы",
          prompt: "Найдите все комплексные числа $z$, удовлетворяющие уравнению.",
          questionMath: "z^2=1",
          steps: [
            { text: "Запишите $1$ в тригонометрической форме: модуль равен единице, аргумент — нулю.", math: "1=e^{i(0+2k\\pi)}" },
            { text: "Извлеките квадратный корень из модуля и разделите угол на два.", math: "z_k=e^{i(0+2k\\pi)/2},\\quad k=0,1" },
            { text: "Подставьте оба значения индекса.", math: "z_0=e^0=1,\\quad z_1=e^{i\\pi}=-1" },
          ],
          answerMath: "z\\in\\{-1,1\\}",
          conclusion: "Два комплексных корня этого квадратного уравнения лежат по разные стороны от начала координат.",
        },
        {
          title: "Кубические корни положительного числа",
          prompt: "Найдите все три комплексных корня уравнения.",
          questionMath: "z^3=8",
          steps: [
            { text: "Представьте правую часть как $8e^{i0}$.", math: "R=8,\\quad\\phi=0,\\quad n=3" },
            { text: "Модуль каждого корня равен кубическому корню из восьми.", math: "R^{1/3}=2" },
            { text: "Подставьте $k=0,1,2$, чтобы получить три угла.", math: "\\theta_k=\\frac{2k\\pi}{3}=0,\\frac{2\\pi}{3},\\frac{4\\pi}{3}" },
          ],
          answerMath: "z\\in\\left\\{2,\\,-1+\\sqrt{3}i,\\,-1-\\sqrt{3}i\\right\\}",
          conclusion: "Все три корня лежат на окружности радиуса $2$ и равномерно распределены по углу.",
        },
        {
          title: "Четвёртые корни отрицательного числа",
          prompt: "Найдите все комплексные решения уравнения в алгебраической форме.",
          questionMath: "z^4=-16",
          steps: [
            { text: "Модуль числа $-16$ равен $16$, а главный аргумент — $\\pi$.", math: "-16=16e^{i\\pi}" },
            { text: "Модуль каждого корня равен $16^{1/4}=2$.", math: "|z_k|=2" },
            { text: "Найдите четыре угла при $k=0,1,2,3$.", math: "\\theta_k=\\frac{\\pi+2k\\pi}{4}=\\frac{\\pi}{4},\\frac{3\\pi}{4},\\frac{5\\pi}{4},\\frac{7\\pi}{4}" },
            { text: "Переведите точки окружности в алгебраическую форму.", math: "z_k\\in\\left\\{\\sqrt{2}(1+i),\\sqrt{2}(-1+i),\\sqrt{2}(-1-i),\\sqrt{2}(1-i)\\right\\}" },
          ],
          answerMath: "z=\\sqrt{2}(1+i),\\;\\sqrt{2}(-1+i),\\;\\sqrt{2}(-1-i),\\;\\sqrt{2}(1-i)",
          conclusion: "Четыре корня равномерно расположены на окружности радиуса $2$.",
        },
      ],
    },
    {
      title: "Корни из единицы и геометрические закономерности",
      summary:
        "Корни числа $1$ называют корнями из единицы. Они лежат на единичной окружности и образуют правильный многоугольник. Эта закономерность помогает решать уравнения высоких степеней и изучать суммы комплексных корней.",
      formula:
        "z_k=e^{2k\\pi i/n},\\quad k=0,1,\\ldots,n-1,\\qquad\\sum_{k=0}^{n-1}z_k=0\\;(n>1)",
      examples: [
        {
          title: "Кубические корни из единицы",
          prompt: "Запишите все кубические корни из единицы в алгебраической форме.",
          questionMath: "z^3=1",
          steps: [
            { text: "Возьмите модуль $1$, аргумент $0$ и индексы $k=0,1,2$.", math: "z_k=e^{2k\\pi i/3}" },
            { text: "Найдите три различных направления.", math: "\\theta_0=0,\\quad\\theta_1=\\frac{2\\pi}{3},\\quad\\theta_2=\\frac{4\\pi}{3}" },
            { text: "Вычислите экспоненту для каждого угла.", math: "z_0=1,\\quad z_1=-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i,\\quad z_2=-\\frac{1}{2}-\\frac{\\sqrt{3}}{2}i" },
          ],
          answerMath: "z\\in\\left\\{1,\\,-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}i,\\,-\\frac{1}{2}-\\frac{\\sqrt{3}}{2}i\\right\\}",
          conclusion: "Три точки образуют равносторонний треугольник на единичной окружности.",
        },
        {
          title: "Сумма пяти корней",
          prompt: "Найдите сумму всех решений уравнения, не складывая координаты по отдельности.",
          questionMath: "z^5=32",
          steps: [
            { text: "Модуль каждого корня равен $32^{1/5}=2$, а аргументы равны $2k\\pi/5$.", math: "z_k=2e^{2k\\pi i/5},\\quad k=0,1,2,3,4" },
            { text: "Вынесите $2$ и используйте геометрическую прогрессию с $q=e^{2\\pi i/5}$.", math: "\\sum_{k=0}^{4}z_k=2(1+q+q^2+q^3+q^4)" },
            { text: "Так как $q^5=1$ и $q\\ne1$, сумма прогрессии равна нулю.", math: "1+q+q^2+q^3+q^4=\\frac{q^5-1}{q-1}=0" },
          ],
          answerMath: "\\sum_{k=0}^{4}z_k=0",
          conclusion: "Пять корней равномерно расположены на окружности, поэтому их векторы взаимно компенсируются.",
        },
        {
          title: "Решаем уравнение с тремя корнями",
          prompt: "Найдите все комплексные решения уравнения $z^3=-8$.",
          questionMath: "z^3=-8",
          steps: [
            { text: "Запишите $-8$ с модулем $8$ и аргументом $\\pi$.", math: "-8=8e^{i\\pi}" },
            { text: "Модуль каждого корня равен $\\sqrt[3]{8}=2$; используйте $k=0,1,2$ для углов.", math: "\\theta_k=\\frac{\\pi+2k\\pi}{3}=\\frac{\\pi}{3},\\pi,\\frac{5\\pi}{3}" },
            { text: "Вычислите три точки.", math: "z_0=1+\\sqrt{3}i,\\quad z_1=-2,\\quad z_2=1-\\sqrt{3}i" },
          ],
          answerMath: "z\\in\\left\\{1+\\sqrt{3}i,\\,-2,\\,1-\\sqrt{3}i\\right\\}",
          conclusion: "Три корня лежат на окружности радиуса $2$ и образуют равносторонний треугольник.",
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
  visualTitle: "Студия комплексных корней",
  visualIntro:
    "Настройте модуль и аргумент исходного числа, затем выберите степень корня. Все корни появятся на окружности; выберите индекс, чтобы выделить корень и увидеть его форму Эйлера и координаты.",
  chartAria: "Интерактивная диаграмма Аргана с исходным числом и всеми его комплексными корнями.",
  realAxis: "Действительная ось",
  imaginaryAxis: "Мнимая ось",
  targetModulus: "Модуль исходного числа",
  targetArgument: "Аргумент исходного числа (градусы)",
  rootDegree: "Степень корня",
  rootIndex: "Выберите индекс корня",
  targetLegend: "Исходное число",
  allRootsLegend: "Другие корни",
  selectedRootLegend: "Выбранный корень",
  polarOutput: "Корень в тригонометрической форме",
  eulerOutput: "Корень в форме Эйлера",
  rectangularOutput: "Корень в алгебраической форме",
  reset: "Сбросить",
  tipTitle: "Полезный совет",
  tip:
    "Не останавливайтесь на главном корне при $k=0$. Переберите значения до $k=n-1$, чтобы найти все корни. Если исходное число равно нулю, его единственный корень n-й степени — ноль.",
  outroTitle: "Комплексные корни складываются в красивый узор!",
  outro:
    "Изменяйте индекс корня в студии. Все точки остаются на одной окружности и имеют одинаковый угловой шаг. Формула Эйлера помогает легко вычислить и увидеть этот узор.",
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

const ComplexRootsExplorer = ({
  copy,
  language,
}: {
  copy: LessonCopy;
  language: Language;
}) => {
  const [targetModulus, setTargetModulus] = useState(4);
  const [targetAngleDegrees, setTargetAngleDegrees] = useState(60);
  const [degree, setDegree] = useState(3);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const rootModulus = targetModulus ** (1 / degree);
  const selectedAngleDegrees = (targetAngleDegrees + 360 * selectedIndex) / degree;
  const selectedAngleRadians = (selectedAngleDegrees * Math.PI) / 180;
  const targetAngleRadians = (targetAngleDegrees * Math.PI) / 180;
  const target = {
    real: targetModulus * Math.cos(targetAngleRadians),
    imaginary: targetModulus * Math.sin(targetAngleRadians),
  };
  const selectedRoot = {
    real: rootModulus * Math.cos(selectedAngleRadians),
    imaginary: rootModulus * Math.sin(selectedAngleRadians),
  };
  const roots = Array.from({ length: degree }, (_, index) => {
    const angle = ((targetAngleDegrees + 360 * index) / degree) * Math.PI / 180;
    return {
      index,
      real: rootModulus * Math.cos(angle),
      imaginary: rootModulus * Math.sin(angle),
    };
  });
  const extent = Math.max(2, targetModulus);
  const scale = 112 / extent;
  const origin = { x: 180, y: 145 };
  const endpoint = (real: number, imaginary: number) => ({
    x: origin.x + real * scale,
    y: origin.y - imaginary * scale,
  });
  const targetPoint = endpoint(target.real, target.imaginary);
  const rootPoint = endpoint(selectedRoot.real, selectedRoot.imaginary);
  const rootPoints = roots.map((root) => ({ ...root, point: endpoint(root.real, root.imaginary) }));
  const ticks = Array.from({ length: 5 }, (_, index) => (index + 1) * extent / 5);
  const selectedAngleRadiansMath = formulaNumber(selectedAngleRadians, language);
  const selectedAngleDegreesMath = formulaNumber(selectedAngleDegrees, language);
  const rootModulusMath = formulaNumber(rootModulus, language);
  const polarMath =
    `z_{${selectedIndex}}=${rootModulusMath}\\left(\\cos\\left(${selectedAngleDegreesMath}^\\circ\\right)+i\\sin\\left(${selectedAngleDegreesMath}^\\circ\\right)\\right)`;
  const eulerMath =
    `z_{${selectedIndex}}=${rootModulusMath}e^{i\\left(${selectedAngleRadiansMath}\\right)}`;
  const rectangularMath =
    `z_{${selectedIndex}}=${formatComplex(selectedRoot.real, selectedRoot.imaginary, language)}`;

  const updateDegree = (value: number) => {
    setDegree(value);
    setSelectedIndex((current) => Math.min(current, value - 1));
  };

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
              <marker id="complex-roots-arrow-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#fb7185" />
              </marker>
              <marker id="complex-roots-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#facc15" />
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
            <circle
              cx={origin.x}
              cy={origin.y}
              r={rootModulus * scale}
              fill="none"
              stroke="#67e8f9"
              strokeWidth="1.5"
              strokeDasharray="4 5"
              style={{ transition: "r 350ms ease" }}
            />
            {rootPoints.map(({ index, point }) => (
              <circle
                key={index}
                cx={point.x}
                cy={point.y}
                r={index === selectedIndex ? 8 : 5}
                fill={index === selectedIndex ? "#facc15" : "#22d3ee"}
                stroke={index === selectedIndex ? "#fef3c7" : "#cffafe"}
                strokeWidth={index === selectedIndex ? 2 : 1}
                style={{ transition: "cx 350ms ease, cy 350ms ease, r 200ms ease" }}
              >
                {index === selectedIndex && (
                  <animate attributeName="r" values="6;9;6" dur="1.5s" repeatCount="indefinite" />
                )}
              </circle>
            ))}
            <line
              x1={origin.x}
              y1={origin.y}
              x2={targetPoint.x}
              y2={targetPoint.y}
              stroke="#fb7185"
              strokeWidth="3"
              strokeDasharray="6 4"
              markerEnd="url(#complex-roots-arrow-rose)"
              style={{ transition: "x2 350ms ease, y2 350ms ease" }}
            />
            <line
              x1={origin.x}
              y1={origin.y}
              x2={rootPoint.x}
              y2={rootPoint.y}
              stroke="#facc15"
              strokeWidth="3"
              markerEnd="url(#complex-roots-arrow-amber)"
              style={{ transition: "x2 350ms ease, y2 350ms ease" }}
            />
            <circle cx={targetPoint.x} cy={targetPoint.y} r="5" fill="#fb7185" />
            <circle cx={origin.x} cy={origin.y} r="4" fill="#f8fafc" />
          </svg>
          <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-slate-200">
            <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-400" />{copy.targetLegend}</span>
            <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-cyan-400" />{copy.allRootsLegend}</span>
            <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-amber-300" />{copy.selectedRootLegend}</span>
          </div>
        </div>

        <div className="space-y-3">
          {([
            { key: "modulus" as const, label: copy.targetModulus, min: 0.5, max: 4, step: 0.5, value: targetModulus, setValue: setTargetModulus },
            { key: "angle" as const, label: copy.targetArgument, min: -180, max: 180, step: 15, value: targetAngleDegrees, setValue: setTargetAngleDegrees },
            { key: "degree" as const, label: copy.rootDegree, min: 2, max: 8, step: 1, value: degree, setValue: updateDegree },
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
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-amber-100">{copy.rootIndex}</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label={copy.rootIndex}>
              {roots.map(({ index }) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-pressed={selectedIndex === index}
                  aria-label={`${copy.rootIndex} ${index}`}
                  className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                    selectedIndex === index
                      ? "border-amber-200 bg-amber-200 text-slate-950"
                      : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
                  }`}
                >
                  {index}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-amber-300/20 bg-amber-400/10 p-4">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-amber-100">{copy.polarOutput}</p>
            <div className="overflow-x-auto text-amber-50">
              <BlockMath math={localizeFormula(polarMath, language)} />
            </div>
            <p className="mb-2 mt-3 text-xs font-black uppercase tracking-wider text-violet-100">{copy.eulerOutput}</p>
            <div className="overflow-x-auto text-violet-50">
              <BlockMath math={localizeFormula(eulerMath, language)} />
            </div>
            <p className="mb-2 mt-3 text-xs font-black uppercase tracking-wider text-cyan-100">{copy.rectangularOutput}</p>
            <div className="overflow-x-auto text-cyan-50">
              <BlockMath math={localizeFormula(rectangularMath, language)} />
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setTargetModulus(4);
              setTargetAngleDegrees(60);
              setDegree(3);
              setSelectedIndex(0);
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

const SmaKompleksAkarEulerPage = () => {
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

        <ComplexRootsExplorer copy={copy} language={language} />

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

export default SmaKompleksAkarEulerPage;
